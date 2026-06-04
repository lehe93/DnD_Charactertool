// app.js - D&D Character Creator and Vault Coordinator (6-Step Creator Order)

import { db } from './db.js';
import { initDatabaseEditor, renderEditorLists } from './editor.js';

// --- APPLICATION STATE ---
let state = {
  currentTab: 'tab-library',
  wizardStep: 1,
  character: {
    id: null,
    name: '',
    raceId: '',
    subraceId: '',
    classId: '',
    backgroundId: '',
    level: 1,
    alignment: '',
    background: '', // Custom notes field (e.g. deity)
    appearance: '',
    backstory: '',
    // Stats (Base values before background bonuses)
    baseStats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    // D&D 2024 Stat bonus assignments
    backgroundBonusChoice: { plusTwo: '', plusOne: '' },
    // Array of chosen skill keys
    proficientSkills: [],
    // Array of chosen spell IDs
    selectedSpells: [],
    // Array of inventory items
    inventory: [],
    platinum: 0,
    gold: 0,
    electrum: 0,
    silver: 0,
    copper: 0
  },
  // Temporary wizard state
  statMethod: 'standard', // standard, pointbuy, roll
  pointBuyRemaining: 27,
  rolledStats: [], 
  selectedArrayValues: { str: '', dex: '', con: '', int: '', wis: '', cha: '' }
};

// Point Buy cost table
const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };

// --- DOM ELEMENTS CACHE ---
const dom = {
  // Navigation
  navButtons: document.querySelectorAll('.main-nav button'),
  panes: document.querySelectorAll('.tab-pane'),
  
  // Library Pane
  libraryGrid: document.getElementById('library-grid'),
  btnNewCharTrigger: document.getElementById('btn-new-character-trigger'),
  importJsonFile: document.getElementById('import-json-file'),
  
  // Creator Workspace
  wizardPrev: document.getElementById('btn-wizard-prev'),
  wizardNext: document.getElementById('btn-wizard-next'),
  arrowPrev: document.getElementById('btn-arrow-prev'),
  arrowNext: document.getElementById('btn-arrow-next'),
  creatorCharLevel: document.getElementById('creator-char-level'),
  stepIndicators: document.querySelectorAll('.step-indicator'),
  stepPanels: document.querySelectorAll('.step-panel'),
  
  // Stats (Step 4) Method selectors
  methodStandardBtn: document.getElementById('method-standard'),
  methodPointBuyBtn: document.getElementById('method-pointbuy'),
  methodRollBtn: document.getElementById('method-roll'),
  panelsStats: document.querySelectorAll('.stat-method-content'),
  pbRemainingDisplay: document.getElementById('pointbuy-remaining'),
  btnRollDice: document.getElementById('btn-roll-dice'),
  rollResultsDisplay: document.getElementById('roll-results-display'),

  // Stats (Step 4) Background Boni Selectors
  selectBgBonusPlus2: document.getElementById('select-bg-bonus-plus2'),
  selectBgBonusPlus1: document.getElementById('select-bg-bonus-plus1'),
  bgBonusEligibleText: document.getElementById('bg-bonus-eligible-text'),
  
  // Equipment (Step 5)
  eqSearchInput: document.getElementById('eq-search-input'),
  eqCategoryFilters: document.getElementById('eq-category-filters'),
  eqCatalogList: document.getElementById('eq-catalog-list'),
  eqInventoryList: document.getElementById('eq-inventory-list'),
  invTotalWeight: document.getElementById('inv-total-weight'),
  coinPlatinum: document.getElementById('coin-platinum'),
  coinGold: document.getElementById('coin-gold'),
  coinElectrum: document.getElementById('coin-electrum'),
  coinSilver: document.getElementById('coin-silver'),
  coinCopper: document.getElementById('coin-copper'),
  
  // Details & Export (Step 6)
  charName: document.getElementById('char-name'),
  charLevel: document.getElementById('char-level'),
  charAlignment: document.getElementById('char-alignment'),
  charBackground: document.getElementById('char-background'),
  charAppearance: document.getElementById('char-appearance'),
  charBackstory: document.getElementById('char-backstory'),
  charGender: document.getElementById('char-gender'),
  charHeight: document.getElementById('char-height'),
  charSizeCategory: document.getElementById('char-size-category'),
  btnExportPdf: document.getElementById('btn-export-pdf'),
  btnExportJson: document.getElementById('btn-export-json'),
  btnSaveToVault: document.getElementById('btn-save-to-vault'),
  
  // Sidebar Live Preview
  prevCharName: document.getElementById('prev-char-name'),
  prevCharLevel: document.getElementById('prev-char-level'),
  prevCharClass: document.getElementById('prev-char-class'),
  prevCharRace: document.getElementById('prev-char-race'),
  prevCharBackground: document.getElementById('prev-char-background'),
  prevAc: document.getElementById('prev-ac'),
  prevInit: document.getElementById('prev-init'),
  prevHp: document.getElementById('prev-hp'),
  prevProf: document.getElementById('prev-prof'),
  prevSkillsList: document.getElementById('prev-skills-list'),
  prevSpellsList: document.getElementById('prev-spells-list'),
  prevFeaturesList: document.getElementById('prev-features-list'),
  prevItemsList: document.getElementById('prev-items-list')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initLibrary();
  initWizardStepNavigation();
  initStatsStep();
  initEquipmentStep();
  initExports();
  
  initDatabaseEditor(() => {
    renderRaceCards();
    renderClassCards();
    renderBackgroundCards();
    renderEquipmentCatalog();
    updateLivePreview();
  });

  renderLibrary();
});

// --- TABS NAVIGATION ---
function initNavigation() {
  dom.navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-target');
      switchTab(targetTab);
    });
  });
}

function switchTab(tabId) {
  state.currentTab = tabId;
  
  dom.navButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-target') === tabId);
  });

  dom.panes.forEach(pane => {
    pane.classList.toggle('active', pane.id === tabId);
  });

  if (tabId === 'tab-library') {
    renderLibrary();
  } else if (tabId === 'tab-creator') {
    renderRaceCards();
    renderClassCards();
    renderBackgroundCards();
    renderEquipmentCatalog();
    updateLivePreview();
  } else if (tabId === 'tab-editor') {
    renderEditorLists();
  }
}

// --- LIBRARY ---
function initLibrary() {
  dom.btnNewCharTrigger.addEventListener('click', () => {
    startNewCharacter();
  });

  dom.importJsonFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const importedChar = JSON.parse(evt.target.result);
        if (!importedChar.name || !importedChar.raceId || !importedChar.classId || !importedChar.backgroundId) {
          throw new Error('Ungültiges Charakter-Format (Name, Volk, Klasse und Hintergrund werden benötigt).');
        }

        importedChar.id = 'char_' + Date.now();
        db.saveCharacter(importedChar);
        renderLibrary();
        alert(`Charakter "${importedChar.name}" erfolgreich importiert!`);
      } catch (err) {
        alert('Fehler beim Importieren: ' + err.message);
      }
      dom.importJsonFile.value = '';
    };
    reader.readAsText(file);
  });
}

function startNewCharacter() {
  state.character = {
    id: null,
    name: '',
    raceId: '',
    subraceId: '',
    classId: '',
    backgroundId: '',
    level: 1,
    alignment: '',
    background: '', // Custom notes field
    appearance: '',
    backstory: '',
    baseStats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    backgroundBonusChoice: { plusTwo: '', plusOne: '' },
    proficientSkills: [],
    selectedSpells: [],
    inventory: [],
    platinum: 0,
    gold: 0,
    electrum: 0,
    silver: 0,
    copper: 0,
    gender: '',
    height: ''
  };

  state.wizardStep = 1;
  updateWizardProgress();
  
  dom.charName.value = '';
  dom.charLevel.value = 1;
  if (dom.creatorCharLevel) dom.creatorCharLevel.value = 1;
  if (dom.coinPlatinum) dom.coinPlatinum.value = 0;
  if (dom.coinGold) dom.coinGold.value = 0;
  if (dom.coinElectrum) dom.coinElectrum.value = 0;
  if (dom.coinSilver) dom.coinSilver.value = 0;
  if (dom.coinCopper) dom.coinCopper.value = 0;
  dom.charAlignment.value = '';
  dom.charBackground.value = '';
  dom.charAppearance.value = '';
  dom.charBackstory.value = '';
  if (dom.charGender) dom.charGender.value = '';
  if (dom.charHeight) dom.charHeight.value = '';
  if (dom.charSizeCategory) dom.charSizeCategory.innerText = '-';

  changeStatMethod('standard');
  switchTab('tab-creator');
}

function renderLibrary() {
  if (!dom.libraryGrid) return;

  const characters = db.getCharacters();
  dom.libraryGrid.innerHTML = '';

  if (characters.length === 0) {
    dom.libraryGrid.innerHTML = `
      <div class="no-chars-placeholder">
        <i class="fa-solid fa-scroll placeholder-icon"></i>
        <p>Noch keine Helden in deinem Tresor. Erstelle jetzt deinen ersten D&D Charakter!</p>
        <button class="btn btn-primary mt-2" onclick="document.getElementById('btn-new-character-trigger').click()">
          <i class="fa-solid fa-plus"></i> Helden erstellen
        </button>
      </div>
    `;
    return;
  }

  characters.forEach(char => {
    const race = db.getRaces().find(r => r.id === char.raceId) || { name: char.raceId };
    const cls = db.getClasses().find(c => c.id === char.classId) || { name: char.classId };
    const bg = db.getBackgrounds().find(b => b.id === char.backgroundId) || { name: char.backgroundId };
    
    let subrace = null;
    if (race && race.subraces && char.subraceId) {
      subrace = race.subraces.find(s => s.id === char.subraceId);
    }
    const raceNameText = subrace ? `${race.name} (${subrace.name})` : race.name;
    
    const totalStats = calculateTotalStats(char);
    const modStr = getModSign(calculateMod(totalStats.str));
    const modDex = getModSign(calculateMod(totalStats.dex));
    const modCon = getModSign(calculateMod(totalStats.con));
    
    let classDisplayName = cls.name;
    if (char.level >= 3 && char.subclassId && cls.subclasses) {
      const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
      if (subclassObj) {
        classDisplayName += ` (${subclassObj.name})`;
      }
    }
    let detailsMeta = `Stufe ${char.level} ${classDisplayName} | ${bg.name} (${raceNameText})`;
    let sizeDetails = [];
    if (char.gender) sizeDetails.push(char.gender);
    if (char.height) {
      const h = parseInt(char.height, 10);
      let sc = '';
      if (!isNaN(h) && h > 0) {
        if (h < 120) sc = 'Klein';
        else if (h <= 240) sc = 'Mittel';
        else sc = 'Groß';
        sizeDetails.push(`${char.height} cm (${sc})`);
      }
    }
    if (sizeDetails.length > 0) {
      detailsMeta += ` | ${sizeDetails.join(', ')}`;
    }

    const card = document.createElement('div');
    card.className = 'char-card';
    card.innerHTML = `
      <div class="char-card-header">
        <div class="char-card-name">${char.name}</div>
        <div class="char-card-meta">${detailsMeta}</div>
      </div>
      <div class="char-card-stats">
        <div class="char-card-stat">
          <span class="char-card-stat-lbl">STR</span>
          <span class="char-card-stat-val">${totalStats.str} (${modStr})</span>
        </div>
        <div class="char-card-stat">
          <span class="char-card-stat-lbl">DEX</span>
          <span class="char-card-stat-val">${totalStats.dex} (${modDex})</span>
        </div>
        <div class="char-card-stat">
          <span class="char-card-stat-lbl">CON</span>
          <span class="char-card-stat-val">${totalStats.con} (${modCon})</span>
        </div>
      </div>
      <div class="char-card-actions">
        <button class="btn btn-sm btn-secondary btn-load-char" data-id="${char.id}">
          <i class="fa-solid fa-folder-open"></i> Laden
        </button>
        <button class="btn btn-sm btn-danger-outline btn-delete-char" data-id="${char.id}">
          <i class="fa-solid fa-trash"></i> Löschen
        </button>
      </div>
    `;

    dom.libraryGrid.appendChild(card);
  });

  dom.libraryGrid.querySelectorAll('.btn-load-char').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      loadCharacterIntoCreator(id);
    });
  });

  dom.libraryGrid.querySelectorAll('.btn-delete-char').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du diesen Charakter wirklich dauerhaft löschen?')) {
        db.deleteCharacter(id);
        renderLibrary();
      }
    });
  });
}

function loadCharacterIntoCreator(charId) {
  const chars = db.getCharacters();
  const char = chars.find(c => c.id === charId);
  if (!char) return;

  state.character = JSON.parse(JSON.stringify(char));
  if (state.character.platinum === undefined) state.character.platinum = 0;
  if (state.character.gold === undefined) state.character.gold = 0;
  if (state.character.electrum === undefined) state.character.electrum = 0;
  if (state.character.silver === undefined) state.character.silver = 0;
  if (state.character.copper === undefined) state.character.copper = 0;

  // Populate UI
  dom.charName.value = state.character.name || '';
  dom.charLevel.value = state.character.level || 1;
  if (dom.creatorCharLevel) dom.creatorCharLevel.value = state.character.level || 1;
  if (dom.coinPlatinum) dom.coinPlatinum.value = state.character.platinum;
  if (dom.coinGold) dom.coinGold.value = state.character.gold;
  if (dom.coinElectrum) dom.coinElectrum.value = state.character.electrum;
  if (dom.coinSilver) dom.coinSilver.value = state.character.silver;
  if (dom.coinCopper) dom.coinCopper.value = state.character.copper;
  dom.charAlignment.value = state.character.alignment || '';
  dom.charBackground.value = state.character.background || '';
  dom.charAppearance.value = state.character.appearance || '';
  dom.charBackstory.value = state.character.backstory || '';
  if (dom.charGender) dom.charGender.value = state.character.gender || '';
  if (dom.charHeight) dom.charHeight.value = state.character.height || '';
  updateHeightSizeCategory();

  syncStatsInputsFromState();

  // Jump to step 6 (Abschluss)
  state.wizardStep = 6;
  switchTab('tab-creator');
  updateWizardProgress();
}

// --- WIZARD FLOW MANAGEMENT ---
function initWizardStepNavigation() {
  const handlePrev = () => {
    if (state.wizardStep > 1) {
      state.wizardStep--;
      updateWizardProgress();
    }
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (state.wizardStep < 6) {
        state.wizardStep++;
        updateWizardProgress();
      }
    }
  };

  dom.wizardPrev.addEventListener('click', handlePrev);
  if (dom.arrowPrev) dom.arrowPrev.addEventListener('click', handlePrev);

  dom.wizardNext.addEventListener('click', handleNext);
  if (dom.arrowNext) dom.arrowNext.addEventListener('click', handleNext);

  dom.stepIndicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
      const clickedStep = parseInt(indicator.getAttribute('data-step'));
      if (clickedStep < state.wizardStep) {
        state.wizardStep = clickedStep;
        updateWizardProgress();
      } else if (clickedStep > state.wizardStep) {
        let valid = true;
        const targetStep = state.wizardStep;
        for (let s = targetStep; s < clickedStep; s++) {
          state.wizardStep = s;
          updateWizardProgress();
          if (!validateCurrentStep()) {
            valid = false;
            break;
          }
        }
        if (valid) {
          state.wizardStep = clickedStep;
          updateWizardProgress();
        }
      }
    });
  });

  if (dom.creatorCharLevel) {
    dom.creatorCharLevel.addEventListener('change', (e) => {
      const lvl = Math.max(1, Math.min(20, parseInt(e.target.value) || 1));
      state.character.level = lvl;
      if (dom.charLevel) dom.charLevel.value = lvl;
      renderClassCards();
      updateLivePreview();
    });
  }

  if (dom.charLevel) {
    dom.charLevel.addEventListener('input', (e) => {
      const lvl = Math.max(1, Math.min(20, parseInt(e.target.value) || 1));
      state.character.level = lvl;
      if (dom.creatorCharLevel) dom.creatorCharLevel.value = lvl;
      renderClassCards();
      updateLivePreview();
    });
    dom.charLevel.addEventListener('change', (e) => {
      const lvl = Math.max(1, Math.min(20, parseInt(e.target.value) || 1));
      state.character.level = lvl;
      if (dom.creatorCharLevel) dom.creatorCharLevel.value = lvl;
      renderClassCards();
      updateLivePreview();
    });
  }

  if (dom.charGender) {
    dom.charGender.addEventListener('change', (e) => {
      state.character.gender = e.target.value;
      updateLivePreview();
    });
  }

  if (dom.charHeight) {
    const handleHeight = (e) => {
      state.character.height = e.target.value;
      updateHeightSizeCategory();
      updateLivePreview();
    };
    dom.charHeight.addEventListener('input', handleHeight);
    dom.charHeight.addEventListener('change', handleHeight);
  }
}

function updateWizardProgress() {
  dom.stepIndicators.forEach(indicator => {
    const step = parseInt(indicator.getAttribute('data-step'));
    indicator.classList.remove('active', 'completed');
    if (step === state.wizardStep) {
      indicator.classList.add('active');
    } else if (step < state.wizardStep) {
      indicator.classList.add('completed');
    }
  });

  dom.stepPanels.forEach(panel => {
    panel.classList.toggle('active', panel.id === `step-${state.wizardStep}`);
  });

  dom.wizardPrev.disabled = (state.wizardStep === 1);
  if (dom.arrowPrev) dom.arrowPrev.disabled = (state.wizardStep === 1);

  dom.wizardNext.style.display = (state.wizardStep === 6) ? 'none' : 'inline-flex';
  if (dom.arrowNext) dom.arrowNext.style.display = (state.wizardStep === 6) ? 'none' : 'flex';

  // 6-step transition logic
  if (state.wizardStep === 4) {
    setupBackgroundBonusSelectors();
    renderSkillsAndSpells();
    syncStatsInputsFromState();
  } else if (state.wizardStep === 5) {
    renderEquipmentCatalog();
    renderInventory();
  }

  updateLivePreview();
}

function validateCurrentStep() {
  switch (state.wizardStep) {
    case 1: // Klasse
      if (!state.character.classId) {
        alert('Bitte wähle eine Klasse!');
        return false;
      }
      return true;
    case 2: // Hintergrund
      if (!state.character.backgroundId) {
        alert('Bitte wähle einen Hintergrund aus!');
        return false;
      }
      return true;
    case 3: // Volk
      if (!state.character.raceId) {
        alert('Bitte wähle ein Volk!');
        return false;
      }
      const activeRace = db.getRaces().find(r => r.id === state.character.raceId);
      if (activeRace && activeRace.subraces && activeRace.subraces.length > 0 && !state.character.subraceId) {
        alert('Bitte wähle eine Abstammung / ein Untervolk aus!');
        return false;
      }
      return true;
    case 4: // Zauber & Fähigkeiten (Stats, Skills, and Spells validation)
      if (!state.character.backgroundBonusChoice.plusTwo || !state.character.backgroundBonusChoice.plusOne) {
        alert('Bitte wähle deine Hintergrund-Attributsboni (+2 und +1) aus!');
        return false;
      }
      if (state.character.backgroundBonusChoice.plusTwo === state.character.backgroundBonusChoice.plusOne) {
        alert('Der +2 und +1 Boni müssen auf unterschiedliche Attribute verteilt werden!');
        return false;
      }
      if (state.statMethod === 'standard') {
        const baseVals = Object.values(state.character.baseStats);
        if (baseVals.some(v => !v)) {
          alert('Bitte verteile alle Standard-Array-Werte auf deine Attribute.');
          return false;
        }
      }
      if (state.statMethod === 'pointbuy' && state.pointBuyRemaining > 0) {
        if (!confirm('Du hast noch ungenutzte Attributspunkte. Trotzdem fortfahren?')) {
          return false;
        }
      }

      // Validate Skills selection
      const activeClass = db.getClasses().find(c => c.id === state.character.classId);
      const neededCount = activeClass ? activeClass.skillChoices.count : 2;
      const bg = db.getBackgrounds().find(b => b.id === state.character.backgroundId);
      const bgSkills = bg ? bg.skills : [];
      const manualChosenCount = state.character.proficientSkills.filter(s => !bgSkills.includes(s)).length;

      if (manualChosenCount !== neededCount) {
        alert(`Bitte wähle genau ${neededCount} zusätzliche Fertigkeiten aus deiner Klassenliste.`);
        return false;
      }

      // Validate Spells selection if spellcaster
      if (activeClass && activeClass.isSpellcaster) {
        const selectedSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);
        const cantripsCount = selectedSpells.filter(s => s.level === 0).length;
        const level1Count = selectedSpells.filter(s => s.level === 1).length;

        if (cantripsCount !== 3 || level1Count !== 2) {
          alert('Bitte wähle genau 3 Zaubertricks (Level 0) und genau 2 Zauber (Level 1) aus!');
          return false;
        }
      }
      return true;
    case 5: // Ausrüstung
      return true;
    case 6: // Abschluss
      const name = dom.charName.value.trim();
      if (!name) {
        alert('Bitte gib deinem Charakter einen Namen!');
        dom.charName.focus();
        return false;
      }
      state.character.name = name;
      state.character.level = parseInt(dom.charLevel.value) || 1;
      state.character.alignment = dom.charAlignment.value;
      state.character.background = dom.charBackground.value;
      state.character.appearance = dom.charAppearance.value;
      state.character.backstory = dom.charBackstory.value;
      state.character.gender = dom.charGender.value;
      state.character.height = dom.charHeight.value;
      return true;
    default:
      return true;
  }
}

// --- STEP 1: CLASSES ---
function renderClassCards() {
  const container = document.getElementById('class-cards-container');
  if (!container) return;

  const classes = db.getClasses().sort((a, b) => a.name.localeCompare(b.name, 'de'));
  container.innerHTML = '';

  classes.forEach(cls => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.classId === cls.id ? 'selected' : ''}`;
    
    const saves = cls.savingThrows.map(s => s.toUpperCase()).join(', ');
    const spellText = cls.isSpellcaster ? `<br><strong style="color:var(--color-accent)"><i class="fa-solid fa-wand-sparkles"></i> Zauberwirker</strong>` : '';

    card.innerHTML = `
      <h4>${cls.name}</h4>
      <div class="selection-card-bonuses">Trefferwürfel: W${cls.hitDie} ${spellText}</div>
      <div class="selection-card-details">
        <p>Rettungswürfe: ${saves}</p>
        <p>Rüstungen: ${cls.armorProficiencies.join(', ')}</p>
        <p>Waffen: ${cls.weaponProficiencies.join(', ')}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      if (state.character.classId !== cls.id) {
        state.character.proficientSkills = [];
        state.character.selectedSpells = [];
        state.character.subclassId = '';
      }
      state.character.classId = cls.id;
      renderClassCards();
      updateLivePreview();
    });

    container.appendChild(card);
  });

  const selectedClass = classes.find(c => c.id === state.character.classId);
  renderSubclassCards(selectedClass);
}

function renderSubclassCards(classObj) {
  const container = document.getElementById('subclass-selection-container');
  const cardsContainer = document.getElementById('subclass-cards-container');
  if (!container || !cardsContainer) return;

  const level = state.character.level || 1;
  if (!classObj || level < 3 || !classObj.subclasses || classObj.subclasses.length === 0) {
    container.style.display = 'none';
    cardsContainer.innerHTML = '';
    state.character.subclassId = '';
    return;
  }

  container.style.display = 'block';
  cardsContainer.innerHTML = '';

  classObj.subclasses.forEach(sub => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.subclassId === sub.id ? 'selected' : ''}`;
    card.setAttribute('data-subclass-id', sub.id);

    const traitsList = sub.features ? sub.features.map(f => `<li><strong>${f.name}:</strong> ${f.description}</li>`).join('') : '';

    card.innerHTML = `
      <h4>${sub.name}</h4>
      <div class="selection-card-details" style="margin-top: 10px;">
        <p style="font-size:0.75rem; margin-bottom:5px; line-height:1.3; font-style:italic;">${sub.description || ''}</p>
        <ul style="font-size:0.8rem; padding-left:15px; margin-top:5px;">${traitsList}</ul>
      </div>
    `;

    card.addEventListener('click', () => {
      state.character.subclassId = sub.id;
      document.querySelectorAll('#subclass-cards-container .selection-card').forEach(c => {
        c.classList.toggle('selected', c.getAttribute('data-subclass-id') === sub.id);
      });
      updateLivePreview();
    });

    cardsContainer.appendChild(card);
  });
}

// --- STEP 2: BACKGROUNDS ---
function renderBackgroundCards() {
  const container = document.getElementById('background-cards-container');
  if (!container) return;

  const bgs = db.getBackgrounds().sort((a, b) => a.name.localeCompare(b.name, 'de'));
  container.innerHTML = '';

  bgs.forEach(bg => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.backgroundId === bg.id ? 'selected' : ''}`;
    
    const statsStr = bg.eligibleStats.map(s => s.toUpperCase()).join(', ');
    const skillsStr = bg.skills.map(s => db.getSkills()[s] ? db.getSkills()[s].name : s).join(', ');

    card.innerHTML = `
      <h4>${bg.name}</h4>
      <div class="selection-card-bonuses">Boni-Pool: ${statsStr}</div>
      <div class="selection-card-details">
        <p><strong>Fertigkeiten:</strong> ${skillsStr}</p>
        <p><strong>Talent:</strong> ${bg.featName}</p>
        <p style="font-size:0.75rem; margin-top:5px; line-height:1.3; font-style:italic;">${bg.description || ''}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      if (state.character.backgroundId !== bg.id) {
        state.character.backgroundBonusChoice = { plusTwo: '', plusOne: '' };
        state.character.proficientSkills = [...bg.skills];
      }
      state.character.backgroundId = bg.id;
      renderBackgroundCards();
      updateLivePreview();
    });

    container.appendChild(card);
  });
}

// --- STEP 3: RACES ---
function renderRaceCards() {
  const container = document.getElementById('race-cards-container');
  if (!container) return;

  const races = db.getRaces().sort((a, b) => a.name.localeCompare(b.name, 'de'));
  container.innerHTML = '';

  races.forEach(race => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.raceId === race.id ? 'selected' : ''}`;
    card.setAttribute('data-race-id', race.id);

    const traitsList = race.traits.map(t => `<li><strong>${t.name}:</strong> ${t.description}</li>`).join('');

    card.innerHTML = `
      <h4>${race.name}</h4>
      <div class="selection-card-bonuses" style="font-size: 0.75rem; color: var(--color-text-muted);">
        (Boni werden nach den 2024-Regeln durch den Hintergrund bestimmt)
      </div>
      <div class="selection-card-details" style="margin-top: 10px;">
        <p>Geschwindigkeit: ${race.speed} Fuß</p>
        <p>Sprachen: ${race.languages.join(', ')}</p>
        <ul>${traitsList}</ul>
      </div>
    `;

    card.addEventListener('click', () => {
      if (state.character.raceId !== race.id) {
        state.character.raceId = race.id;
        state.character.subraceId = '';
      }
      renderRaceCards();
      updateLivePreview();
    });

    container.appendChild(card);
  });

  const selectedRace = races.find(r => r.id === state.character.raceId);
  renderSubraceCards(selectedRace);
}

function renderSubraceCards(race) {
  const container = document.getElementById('subrace-selection-container');
  const cardsContainer = document.getElementById('subrace-cards-container');
  if (!container || !cardsContainer) return;

  if (!race || !race.subraces || race.subraces.length === 0) {
    container.style.display = 'none';
    cardsContainer.innerHTML = '';
    return;
  }

  container.style.display = 'block';
  cardsContainer.innerHTML = '';

  race.subraces.forEach(sub => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.subraceId === sub.id ? 'selected' : ''}`;
    card.setAttribute('data-subrace-id', sub.id);

    const traitsList = sub.traits ? sub.traits.map(t => `<li><strong>${t.name}:</strong> ${t.description}</li>`).join('') : '';

    card.innerHTML = `
      <h4>${sub.name}</h4>
      <div class="selection-card-details" style="margin-top: 10px;">
        <p style="font-size: 0.8rem; color: var(--color-text-muted); font-style: italic; margin-bottom: 8px;">${sub.description || ''}</p>
        <ul style="margin-top: 5px; list-style: inside square;">${traitsList}</ul>
      </div>
    `;

    card.addEventListener('click', () => {
      state.character.subraceId = sub.id;
      renderSubraceCards(race);
      updateLivePreview();
    });

    cardsContainer.appendChild(card);
  });
}

// --- STEP 4: ZAUBER & FÄHIGKEITEN LOGIC ---
function initStatsStep() {
  dom.methodStandardBtn.addEventListener('click', () => changeStatMethod('standard'));
  dom.methodPointBuyBtn.addEventListener('click', () => changeStatMethod('pointbuy'));
  dom.methodRollBtn.addEventListener('click', () => changeStatMethod('roll'));

  document.querySelectorAll('.pb-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isPlus = btn.classList.contains('pb-plus');
      const ability = btn.getAttribute('data-ability');
      handlePointBuyAdjust(ability, isPlus);
    });
  });

  dom.btnRollDice.addEventListener('click', () => {
    rollCharacterStats();
  });

  document.querySelectorAll('.base-stat-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const val = parseInt(e.target.value);
      const row = e.target.closest('.ability-row');
      const ability = row.getAttribute('data-ability');
      state.character.baseStats[ability] = Math.min(20, Math.max(1, val));
      updateStatRowTotals();
      updateLivePreview();
    });
  });

  const arraySelects = document.querySelectorAll('.array-select-fallback');
  arraySelects.forEach(select => {
    select.addEventListener('change', (e) => {
      const ability = select.closest('.ability-row').getAttribute('data-ability');
      const val = parseInt(e.target.value) || 0;
      
      if (state.statMethod === 'standard') {
        assignStandardArrayValue(ability, val);
      } else {
        state.selectedArrayValues[ability] = val;
        state.character.baseStats[ability] = val;
        enforceArrayExclusivity(ability, val, select);
        updateStatRowTotals();
        updateLivePreview();
      }
    });
  });

  dom.selectBgBonusPlus2.addEventListener('change', () => {
    state.character.backgroundBonusChoice.plusTwo = dom.selectBgBonusPlus2.value;
    syncStatsInputsFromState();
    updateLivePreview();
  });

  dom.selectBgBonusPlus1.addEventListener('change', () => {
    state.character.backgroundBonusChoice.plusOne = dom.selectBgBonusPlus1.value;
    syncStatsInputsFromState();
    updateLivePreview();
  });

  initDragAndDrop();
}

function changeStatMethod(method) {
  state.statMethod = method;
  document.body.className = `method-${method}`;

  [dom.methodStandardBtn, dom.methodPointBuyBtn, dom.methodRollBtn].forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-method') === method);
  });
  
  dom.panelsStats.forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${method}`);
  });

  if (method === 'pointbuy') {
    state.pointBuyRemaining = 27;
    dom.pbRemainingDisplay.innerText = 27;
    Object.keys(state.character.baseStats).forEach(stat => {
      state.character.baseStats[stat] = 8;
    });
  } else if (method === 'standard') {
    state.selectedArrayValues = { str: '', dex: '', con: '', int: '', wis: '', cha: '' };
    Object.keys(state.character.baseStats).forEach(stat => {
      state.character.baseStats[stat] = 0;
    });
  } else {
    Object.keys(state.character.baseStats).forEach(stat => {
      state.character.baseStats[stat] = 10;
    });
  }

  syncStatsInputsFromState();
}

function setupBackgroundBonusSelectors() {
  const bg = db.getBackgrounds().find(b => b.id === state.character.backgroundId);
  
  if (!bg) {
    dom.bgBonusEligibleText.innerText = 'Bitte wähle im vorherigen Schritt einen Hintergrund aus!';
    dom.selectBgBonusPlus2.innerHTML = '<option value="">- Wählen -</option>';
    dom.selectBgBonusPlus1.innerHTML = '<option value="">- Wählen -</option>';
    return;
  }

  const eligible = bg.eligibleStats;
  const translation = { str: 'Stärke', dex: 'Geschicklichkeit', con: 'Konstitution', int: 'Intelligenz', wis: 'Weisheit', cha: 'Charisma' };
  
  dom.bgBonusEligibleText.innerHTML = `Wählbare Attribute für ${bg.name}: <strong>${eligible.map(s => translation[s]).join(', ')}</strong>`;

  let options = '<option value="">- Wählen -</option>';
  eligible.forEach(stat => {
    options += `<option value="${stat}">${translation[stat]} (${stat.toUpperCase()})</option>`;
  });

  dom.selectBgBonusPlus2.innerHTML = options;
  dom.selectBgBonusPlus1.innerHTML = options;

  dom.selectBgBonusPlus2.value = state.character.backgroundBonusChoice.plusTwo || '';
  dom.selectBgBonusPlus1.value = state.character.backgroundBonusChoice.plusOne || '';
}

function handlePointBuyAdjust(ability, isPlus) {
  const currentVal = state.character.baseStats[ability];
  
  if (isPlus) {
    if (currentVal >= 15) return;
    const nextVal = currentVal + 1;
    const diff = POINT_BUY_COSTS[nextVal] - POINT_BUY_COSTS[currentVal];

    if (state.pointBuyRemaining >= diff) {
      state.character.baseStats[ability] = nextVal;
      state.pointBuyRemaining -= diff;
    }
  } else {
    if (currentVal <= 8) return;
    const nextVal = currentVal - 1;
    const diff = POINT_BUY_COSTS[currentVal] - POINT_BUY_COSTS[nextVal];

    state.character.baseStats[ability] = nextVal;
    state.pointBuyRemaining += diff;
  }

  dom.pbRemainingDisplay.innerText = state.pointBuyRemaining;
  syncStatsInputsFromState();
}

function rollCharacterStats() {
  state.rolledStats = [];
  dom.rollResultsDisplay.innerHTML = '';

  for (let i = 0; i < 6; i++) {
    const rolls = [
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1
    ];
    rolls.sort();
    const sum = rolls[1] + rolls[2] + rolls[3];
    state.rolledStats.push(sum);
  }
  state.rolledStats.sort((a, b) => b - a);

  state.rolledStats.forEach(num => {
    const badge = document.createElement('span');
    badge.className = 'roll-badge';
    badge.innerText = num;
    dom.rollResultsDisplay.appendChild(badge);
  });

  const arraySelects = document.querySelectorAll('.array-select-fallback');
  arraySelects.forEach(select => {
    select.style.display = 'block';
    const baseInput = select.closest('.ability-row').querySelector('.base-stat-input');
    if (baseInput) baseInput.style.display = 'none';

    select.innerHTML = '<option value="">- Wählen -</option>';
    state.rolledStats.forEach(num => {
      select.innerHTML += `<option value="${num}">Gewürfelt: ${num}</option>`;
    });
  });

  alert('Attribute gewürfelt! Weise die Ergebnisse über die Dropdowns deinen Attributen zu.');
}

function enforceArrayExclusivity(ability, value, activeSelect) {
  const selectElements = document.querySelectorAll('.array-select-fallback');
  selectElements.forEach(select => {
    if (select === activeSelect) return;
    if (parseInt(select.value) === value && value !== 0) {
      select.value = '';
      const otherAbility = select.closest('.ability-row').getAttribute('data-ability');
      state.selectedArrayValues[otherAbility] = '';
      state.character.baseStats[otherAbility] = 0;
    }
  });
}

function renderStandardArraySelects() {
  if (state.statMethod !== 'standard') return;

  const standardValues = [15, 14, 13, 12, 10, 8];
  const baseStats = state.character.baseStats;
  const abilities = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

  abilities.forEach(ability => {
    const select = document.getElementById(`select-array-${ability}`);
    if (!select) return;

    const currentVal = baseStats[ability] || 0;

    // Get values used by other abilities
    const usedByOthers = abilities
      .filter(a => a !== ability)
      .map(a => baseStats[a])
      .filter(val => val !== 0);

    // Rebuild options
    let html = '<option value="">- Wählen -</option>';
    standardValues.forEach(v => {
      if (!usedByOthers.includes(v)) {
        const selected = v === currentVal ? 'selected' : '';
        html += `<option value="${v}" ${selected}>${v}</option>`;
      }
    });
    select.innerHTML = html;
  });

  // Update pool items styling
  const poolItems = document.querySelectorAll('#array-pool .pool-item');
  poolItems.forEach(item => {
    const val = parseInt(item.getAttribute('data-val'));
    const isUsed = abilities.some(a => baseStats[a] === val);
    item.classList.toggle('used', isUsed);
  });
}

function initDragAndDrop() {
  const poolItems = document.querySelectorAll('#array-pool .pool-item');
  const abilityRows = document.querySelectorAll('.ability-row');

  poolItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
      if (state.statMethod !== 'standard') return;
      item.classList.add('dragging');
      e.dataTransfer.setData('text/plain', item.getAttribute('data-val'));
      e.dataTransfer.effectAllowed = 'move';
    });

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
    });

    item.addEventListener('click', () => {
      if (state.statMethod !== 'standard') return;
      const wasActive = item.classList.contains('active-select');
      poolItems.forEach(i => i.classList.remove('active-select'));
      if (!wasActive) {
        item.classList.add('active-select');
      }
    });
  });

  abilityRows.forEach(row => {
    row.addEventListener('dragover', (e) => {
      if (state.statMethod !== 'standard') return;
      e.preventDefault();
      row.classList.add('drag-over');
    });

    row.addEventListener('dragleave', () => {
      row.classList.remove('drag-over');
    });

    row.addEventListener('drop', (e) => {
      if (state.statMethod !== 'standard') return;
      e.preventDefault();
      row.classList.remove('drag-over');

      const val = parseInt(e.dataTransfer.getData('text/plain'));
      if (isNaN(val)) return;

      const ability = row.getAttribute('data-ability');
      assignStandardArrayValue(ability, val);
    });

    row.addEventListener('click', () => {
      if (state.statMethod !== 'standard') return;
      const activePoolItem = document.querySelector('#array-pool .pool-item.active-select');
      if (activePoolItem) {
        const val = parseInt(activePoolItem.getAttribute('data-val'));
        const ability = row.getAttribute('data-ability');
        assignStandardArrayValue(ability, val);
        activePoolItem.classList.remove('active-select');
      }
    });
  });
}

function assignStandardArrayValue(ability, val) {
  const abilities = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  
  if (val !== 0) {
    // Exclusivity: Clear this value if assigned elsewhere
    abilities.forEach(a => {
      if (state.character.baseStats[a] === val) {
        state.character.baseStats[a] = 0;
        state.selectedArrayValues[a] = '';
      }
    });
  }

  // Assign
  state.character.baseStats[ability] = val;
  state.selectedArrayValues[ability] = val ? val.toString() : '';

  // Update UI components
  renderStandardArraySelects();
  updateStatRowTotals();
  updateLivePreview();
}

function syncStatsInputsFromState() {
  const choice = state.character.backgroundBonusChoice;

  if (state.statMethod === 'standard') {
    renderStandardArraySelects();
  }

  Object.keys(state.character.baseStats).forEach(ability => {
    const baseVal = state.character.baseStats[ability];
    
    const numInput = document.getElementById(`stat-base-${ability}`);
    if (numInput) numInput.value = baseVal || '';

    const select = document.getElementById(`select-array-${ability}`);
    if (select && state.statMethod === 'standard') {
      select.value = baseVal || '';
    }

    let bonus = 0;
    if (choice.plusTwo === ability) bonus = 2;
    else if (choice.plusOne === ability) bonus = 1;

    const bonusDisplay = document.getElementById(`stat-racial-${ability}`);
    if (bonusDisplay) bonusDisplay.innerText = bonus > 0 ? `+${bonus}` : `+0`;
  });

  updateStatRowTotals();
}

function updateStatRowTotals() {
  const totalStats = calculateTotalStats(state.character);

  Object.keys(totalStats).forEach(ability => {
    const total = totalStats[ability];
    const mod = calculateMod(total);
    const modSign = getModSign(mod);

    const totalDisplay = document.getElementById(`stat-total-${ability}`);
    if (totalDisplay) totalDisplay.innerText = total || 0;

    const modDisplay = document.getElementById(`stat-mod-${ability}`);
    if (modDisplay) modDisplay.innerText = total > 0 ? modSign : '+0';
  });
}

function renderSkillsAndSpells() {
  renderSkillsCheckboxes();
  renderSpellcastingSelection();
}

function renderSkillsCheckboxes() {
  const container = document.getElementById('skills-checkboxes-container');
  const countRemainingDisplay = document.getElementById('skill-choices-remaining');
  if (!container) return;

  const selectedClass = db.getClasses().find(c => c.id === state.character.classId);
  const bg = db.getBackgrounds().find(b => b.id === state.character.backgroundId);
  
  if (!selectedClass) {
    container.innerHTML = '<p class="info-text">Bitte wähle zuerst eine Klasse im vorherigen Schritt aus.</p>';
    return;
  }

  const allowedSkills = selectedClass.skillChoices.options;
  const maxChoiceCount = selectedClass.skillChoices.count;
  const bgSkills = bg ? bg.skills : [];
  
  bgSkills.forEach(s => {
    if (!state.character.proficientSkills.includes(s)) {
      state.character.proficientSkills.push(s);
    }
  });

  const classChosenSkills = state.character.proficientSkills.filter(s => !bgSkills.includes(s));
  countRemainingDisplay.innerText = Math.max(0, maxChoiceCount - classChosenSkills.length);

  const skills = db.getSkills();
  container.innerHTML = '';

  Object.entries(skills).forEach(([skillKey, skillInfo]) => {
    const isBgSkill = bgSkills.includes(skillKey);
    const isClassSkill = allowedSkills.includes(skillKey);
    
    if (!isBgSkill && !isClassSkill) return;

    const isChecked = state.character.proficientSkills.includes(skillKey);
    const card = document.createElement('div');
    card.className = `skill-checkbox-card ${isChecked ? 'selected' : ''} ${isBgSkill ? 'locked' : ''}`;
    
    card.innerHTML = `
      <input type="checkbox" id="skill-cb-${skillKey}" ${isChecked ? 'checked' : ''} ${isBgSkill ? 'disabled' : ''}>
      <span>${skillInfo.name}</span>
      ${isBgSkill ? '<span class="badge-default">Hintergrund</span>' : ''}
      <span class="skill-ability-tag">${skillInfo.ability}</span>
    `;

    if (!isBgSkill) {
      card.addEventListener('click', (e) => {
        const checkbox = card.querySelector('input');
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
        }

        if (checkbox.checked) {
          const currentClassChosen = state.character.proficientSkills.filter(s => !bgSkills.includes(s));
          if (currentClassChosen.length >= maxChoiceCount) {
            checkbox.checked = false;
            alert(`Deine Klasse erlaubt dir nur ${maxChoiceCount} Fertigkeiten auszuwählen!`);
            return;
          }
          state.character.proficientSkills.push(skillKey);
        } else {
          state.character.proficientSkills = state.character.proficientSkills.filter(s => s !== skillKey);
        }

        card.classList.toggle('selected', checkbox.checked);
        
        const activeClassChosen = state.character.proficientSkills.filter(s => !bgSkills.includes(s));
        countRemainingDisplay.innerText = Math.max(0, maxChoiceCount - activeClassChosen.length);
        updateLivePreview();
      });
    }

    container.appendChild(card);
  });
}

function renderSpellcastingSelection() {
  const section = document.getElementById('spellcasting-section');
  const cantripsRemaining = document.getElementById('cantrips-remaining');
  const spells1Remaining = document.getElementById('spells-lvl1-remaining');
  const cantripsContainer = document.getElementById('cantrips-container');
  const spellsLvl1Container = document.getElementById('spells-lvl1-container');

  if (!section) return;

  const selectedClass = db.getClasses().find(c => c.id === state.character.classId);
  
  if (!selectedClass || !selectedClass.isSpellcaster) {
    section.style.display = 'none';
    state.character.selectedSpells = [];
    return;
  }

  section.style.display = 'block';

  const maxCantrips = 3;
  const maxLvl1 = 2;

  const activeSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);
  const currentCantrips = activeSpells.filter(s => s.level === 0).length;
  const currentLvl1 = activeSpells.filter(s => s.level === 1).length;

  cantripsRemaining.innerText = Math.max(0, maxCantrips - currentCantrips);
  spells1Remaining.innerText = Math.max(0, maxLvl1 - currentLvl1);

  const allSpells = db.getSpells().filter(spell => spell.classes.includes(selectedClass.id));

  // Cantrips
  cantripsContainer.innerHTML = '';
  const cantrips = allSpells.filter(s => s.level === 0);
  
  if (cantrips.length === 0) {
    cantripsContainer.innerHTML = '<p class="info-text">Keine Zaubertricks registriert.</p>';
  } else {
    cantrips.forEach(spell => {
      const isSelected = state.character.selectedSpells.includes(spell.id);
      const card = document.createElement('div');
      card.className = `spell-card ${isSelected ? 'selected' : ''}`;
      card.innerHTML = `
        <h5>${spell.name} <span class="badge-default">${spell.school}</span></h5>
        <div class="spell-desc-short">${spell.details}</div>
      `;

      card.addEventListener('click', () => {
        handleSpellToggle(spell, maxCantrips, 0);
      });

      cantripsContainer.appendChild(card);
    });
  }

  // Level 1 Spells
  spellsLvl1Container.innerHTML = '';
  const level1Spells = allSpells.filter(s => s.level === 1);

  if (level1Spells.length === 0) {
    spellsLvl1Container.innerHTML = '<p class="info-text">Keine Grad-1 Zauber registriert.</p>';
  } else {
    level1Spells.forEach(spell => {
      const isSelected = state.character.selectedSpells.includes(spell.id);
      const card = document.createElement('div');
      card.className = `spell-card ${isSelected ? 'selected' : ''}`;
      card.innerHTML = `
        <h5>${spell.name} <span class="badge-default">${spell.school}</span></h5>
        <div class="spell-desc-short">${spell.details}</div>
      `;

      card.addEventListener('click', () => {
        handleSpellToggle(spell, maxLvl1, 1);
      });

      spellsLvl1Container.appendChild(card);
    });
  }
}

function handleSpellToggle(spell, limit, targetLvl) {
  const isSelected = state.character.selectedSpells.includes(spell.id);

  if (isSelected) {
    state.character.selectedSpells = state.character.selectedSpells.filter(id => id !== spell.id);
  } else {
    const activeSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);
    const count = activeSpells.filter(s => s.level === targetLvl).length;
    
    if (count >= limit) {
      alert(`Du kannst maximal ${limit} Zauber des Grads ${targetLvl} erlernen!`);
      return;
    }
    state.character.selectedSpells.push(spell.id);
  }

  renderSpellcastingSelection();
  updateLivePreview();
}

// --- STEP 5: EQUIPMENT SELECT ---
function initEquipmentStep() {
  dom.eqSearchInput.addEventListener('input', () => {
    renderEquipmentCatalog();
  });

  dom.eqCategoryFilters.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      dom.eqCategoryFilters.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEquipmentCatalog();
    });
  });

  if (dom.coinPlatinum) {
    dom.coinPlatinum.addEventListener('input', () => {
      state.character.platinum = Math.max(0, parseInt(dom.coinPlatinum.value) || 0);
      updateLivePreview();
    });
  }
  if (dom.coinGold) {
    dom.coinGold.addEventListener('input', () => {
      state.character.gold = Math.max(0, parseInt(dom.coinGold.value) || 0);
      updateLivePreview();
    });
  }
  if (dom.coinElectrum) {
    dom.coinElectrum.addEventListener('input', () => {
      state.character.electrum = Math.max(0, parseInt(dom.coinElectrum.value) || 0);
      updateLivePreview();
    });
  }
  if (dom.coinSilver) {
    dom.coinSilver.addEventListener('input', () => {
      state.character.silver = Math.max(0, parseInt(dom.coinSilver.value) || 0);
      updateLivePreview();
    });
  }
  if (dom.coinCopper) {
    dom.coinCopper.addEventListener('input', () => {
      state.character.copper = Math.max(0, parseInt(dom.coinCopper.value) || 0);
      updateLivePreview();
    });
  }
}

function renderEquipmentCatalog() {
  const container = dom.eqCatalogList;
  if (!container) return;

  const searchQuery = dom.eqSearchInput.value.toLowerCase();
  const selectedCatBtn = dom.eqCategoryFilters.querySelector('button.active');
  const activeCat = selectedCatBtn ? selectedCatBtn.getAttribute('data-cat') : 'all';

  const items = db.getEquipment();
  container.innerHTML = '';

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery) || item.details.toLowerCase().includes(searchQuery);
    const matchesCat = activeCat === 'all' || item.category === activeCat;
    return matchesSearch && matchesCat;
  });

  if (filteredItems.length === 0) {
    container.innerHTML = '<div class="empty-inventory">Keine Gegenstände gefunden.</div>';
    return;
  }

  filteredItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'eq-catalog-card';
    card.innerHTML = `
      <div class="eq-info">
        <h5>${item.name} <span class="badge-default">${item.category}</span></h5>
        <p class="eq-desc">${item.details}</p>
        <p class="eq-meta">${item.weight} lbs</p>
      </div>
      <button class="btn-add-eq" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
    `;

    card.querySelector('.btn-add-eq').addEventListener('click', (e) => {
      e.stopPropagation();
      addItemToInventory(item);
    });

    container.appendChild(card);
  });
}

function addItemToInventory(item) {
  const existing = state.character.inventory.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    state.character.inventory.push({
      id: item.id,
      name: item.name,
      category: item.category,
      weight: item.weight,
      details: item.details,
      quantity: 1
    });
  }
  
  renderInventory();
  updateLivePreview();
}

function removeItemFromInventory(itemId) {
  state.character.inventory = state.character.inventory.filter(item => item.id !== itemId);
  renderInventory();
  updateLivePreview();
}

function renderInventory() {
  const container = dom.eqInventoryList;
  if (!container) return;

  if (dom.coinPlatinum) dom.coinPlatinum.value = state.character.platinum || 0;
  if (dom.coinGold) dom.coinGold.value = state.character.gold || 0;
  if (dom.coinElectrum) dom.coinElectrum.value = state.character.electrum || 0;
  if (dom.coinSilver) dom.coinSilver.value = state.character.silver || 0;
  if (dom.coinCopper) dom.coinCopper.value = state.character.copper || 0;

  container.innerHTML = '';

  if (state.character.inventory.length === 0) {
    container.innerHTML = '<div class="empty-inventory">Dein Inventar ist leer. Füge Gegenstände hinzu!</div>';
    dom.invTotalWeight.innerText = 0;
    return;
  }

  let totalWeight = 0;

  state.character.inventory.forEach(item => {
    const itemWeight = (item.weight * item.quantity).toFixed(1);
    totalWeight += parseFloat(itemWeight);

    const card = document.createElement('div');
    card.className = 'inventory-card';
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong> x${item.quantity}
        <div style="font-size: 0.75rem; color: var(--color-text-muted);">${item.details}</div>
      </div>
      <div style="display:flex; align-items:center; gap: 15px;">
        <span style="font-size:0.85rem; color:var(--color-accent);">${itemWeight} lbs</span>
        <button class="btn-remove-eq" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    card.querySelector('.btn-remove-eq').addEventListener('click', () => {
      removeItemFromInventory(item.id);
    });

    container.appendChild(card);
  });

  dom.invTotalWeight.innerText = totalWeight.toFixed(1);
}

// --- LIVE PREVIEW SIDEBAR UPDATES ---
function updateLivePreview() {
  const races = db.getRaces();
  const classes = db.getClasses();
  const bgs = db.getBackgrounds();
  
  const race = races.find(r => r.id === state.character.raceId);
  const cls = classes.find(c => c.id === state.character.classId);
  const bg = bgs.find(b => b.id === state.character.backgroundId);

  dom.prevCharName.innerText = state.character.name || 'Unbenannter Held';
  dom.prevCharLevel.innerText = state.character.level || 1;
  let classText = 'Klasse wählen';
  if (cls) {
    classText = cls.name;
    if (state.character.level >= 3 && state.character.subclassId && cls.subclasses) {
      const subclassObj = cls.subclasses.find(s => s.id === state.character.subclassId);
      if (subclassObj) {
        classText += ` (${subclassObj.name})`;
      }
    }
  }
  dom.prevCharClass.innerText = classText;
  let subrace = null;
  if (race && race.subraces && state.character.subraceId) {
    subrace = race.subraces.find(s => s.id === state.character.subraceId);
  }
  dom.prevCharRace.innerText = race ? (subrace ? `${race.name} (${subrace.name})` : race.name) : 'Volk wählen';
  dom.prevCharBackground.innerText = bg ? bg.name : 'Keiner';

  const totalStats = calculateTotalStats(state.character);
  const dexMod = calculateMod(totalStats.dex);

  Object.keys(totalStats).forEach(stat => {
    const val = totalStats[stat];
    const mod = calculateMod(val);
    
    const displayVal = document.getElementById(`prev-val-${stat}`);
    const displayMod = document.getElementById(`prev-mod-${stat}`);
    
    if (displayVal) displayVal.innerText = val || 10;
    if (displayMod) displayMod.innerText = getModSign(mod);
  });

  const acVal = calculateAC(state.character.inventory, dexMod);
  const hpVal = calculateHP(cls, totalStats.con, state.character.level, bg, race);
  const profVal = calculateProficiency(state.character.level);

  dom.prevAc.innerText = acVal;
  dom.prevInit.innerText = getModSign(dexMod);
  dom.prevHp.innerText = hpVal;
  dom.prevProf.innerText = getModSign(profVal);

  // Skills
  dom.prevSkillsList.innerHTML = '';
  const skills = db.getSkills();
  
  if (state.character.proficientSkills.length === 0) {
    dom.prevSkillsList.innerHTML = '<li class="empty-list-text">Keine geübten Fertigkeiten</li>';
  } else {
    state.character.proficientSkills.forEach(skillKey => {
      const skill = skills[skillKey];
      if (!skill) return;
      const abilityValue = totalStats[skill.ability];
      const abilityMod = calculateMod(abilityValue);
      const totalSkillMod = abilityMod + profVal;
      
      const li = document.createElement('li');
      li.innerHTML = `<strong>${skill.name}</strong> (${skill.ability.toUpperCase()}) <span style="float:right;">${getModSign(totalSkillMod)}</span>`;
      dom.prevSkillsList.appendChild(li);
    });
  }

  // Spells
  dom.prevSpellsList.innerHTML = '';
  
  const spellsToShow = [];
  
  const addSpellsFromList = (list, originName, defaultAbility) => {
    if (!list) return;
    list.forEach(item => {
      const spellId = typeof item === 'string' ? item : item.spellId;
      const levelReq = typeof item === 'string' ? 1 : (item.levelReq || 1);
      
      if (state.character.level >= levelReq) {
        const spell = db.getSpells().find(s => s.id === spellId);
        if (spell) {
          const ability = (typeof item !== 'string' && item.ability) ? item.ability : defaultAbility;
          const lvlText = levelReq > 1 ? ` (ab Stufe ${levelReq})` : '';
          spellsToShow.push({
            name: spell.name,
            level: spell.level,
            origin: `${originName}${lvlText} (Attribut: ${ability.toUpperCase()})`
          });
        }
      }
    });
  };

  // Racial spells
  if (race) {
    const defaultAbility = race.spellcastingAbility || 'cha';
    addSpellsFromList(race.grantedSpells, `Volk: ${race.name}`, defaultAbility);
  }
  
  // Subrace spells
  if (subrace) {
    const defaultAbility = subrace.spellcastingAbility || race.spellcastingAbility || 'cha';
    addSpellsFromList(subrace.grantedSpells, `Untervolk: ${subrace.name}`, defaultAbility);
  }
  
  // Chosen/Class spells
  if (state.character.selectedSpells) {
    state.character.selectedSpells.forEach(sid => {
      const spell = db.getSpells().find(s => s.id === sid);
      if (spell) {
        spellsToShow.push({
          name: spell.name,
          level: spell.level,
          origin: cls ? cls.name : 'Klasse'
        });
      }
    });
  }

  if (spellsToShow.length === 0) {
    dom.prevSpellsList.innerHTML = '<li class="empty-list-text">Keine Zaubersprüche erlernt</li>';
  } else {
    spellsToShow.forEach(item => {
      const li = document.createElement('li');
      const lvlText = item.level === 0 ? 'Trick' : `Grad ${item.level}`;
      li.innerHTML = `<strong>${item.name}</strong> <span style="font-size:0.7rem; color:var(--color-accent)">(${lvlText})</span> <span style="font-size:0.75rem; color:var(--color-text-muted);">(${item.origin})</span>`;
      dom.prevSpellsList.appendChild(li);
    });
  }

  // Features list
  dom.prevFeaturesList.innerHTML = '';
  const features = [];
  
  if (race && race.traits) {
    race.traits.forEach(t => {
      features.push({ origin: race.name, name: t.name, desc: t.description });
    });
  }

  if (subrace && subrace.traits) {
    subrace.traits.forEach(t => {
      features.push({ origin: `Untervolk: ${subrace.name}`, name: t.name, desc: t.description });
    });
  }

  if (bg && bg.featName) {
    features.push({ origin: `Hintergrund: ${bg.name}`, name: bg.featName, desc: bg.featDesc });
  }

  if (cls && cls.features) {
    cls.features.forEach(f => {
      if (state.character.level >= f.level) {
        features.push({ origin: `${cls.name} Lvl ${f.level}`, name: f.name, desc: f.description });
      }
    });
  }

  if (cls && state.character.level >= 3 && state.character.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === state.character.subclassId);
    if (subclassObj && subclassObj.features) {
      subclassObj.features.forEach(f => {
        const fLvl = f.level || 3;
        if (state.character.level >= fLvl) {
          features.push({ origin: `Unterklasse: ${subclassObj.name} Lvl ${fLvl}`, name: f.name, desc: f.description });
        }
      });
    }
  }

  if (features.length === 0) {
    dom.prevFeaturesList.innerHTML = '<li class="empty-list-text">Keine besonderen Merkmale</li>';
  } else {
    features.forEach(f => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${f.name}</strong> <span style="font-size:0.7rem; color:var(--color-accent)">(${f.origin})</span><br>${f.desc}`;
      dom.prevFeaturesList.appendChild(li);
    });
  }

  // Inventory
  dom.prevItemsList.innerHTML = '';
  
  const platinum = state.character.platinum || 0;
  const gold = state.character.gold || 0;
  const electrum = state.character.electrum || 0;
  const silver = state.character.silver || 0;
  const copper = state.character.copper || 0;
  if (platinum > 0 || gold > 0 || electrum > 0 || silver > 0 || copper > 0) {
    const li = document.createElement('li');
    li.style.borderBottom = '1px solid var(--color-border)';
    li.style.paddingBottom = '5px';
    li.style.marginBottom = '5px';
    
    let coinsText = [];
    if (platinum > 0) coinsText.push(`<strong>${platinum} PP</strong>`);
    if (gold > 0) coinsText.push(`<strong>${gold} GP</strong>`);
    if (electrum > 0) coinsText.push(`<strong>${electrum} EM</strong>`);
    if (silver > 0) coinsText.push(`<strong>${silver} SP</strong>`);
    if (copper > 0) coinsText.push(`<strong>${copper} CP</strong>`);
    
    li.innerHTML = `<i class="fa-solid fa-coins" style="color:var(--color-accent); margin-right:5px;"></i> ${coinsText.join(' | ')}`;
    dom.prevItemsList.appendChild(li);
  }

  if (state.character.inventory.length === 0) {
    if (platinum === 0 && gold === 0 && electrum === 0 && silver === 0 && copper === 0) {
      dom.prevItemsList.innerHTML = '<li class="empty-list-text">Leeres Inventar</li>';
    }
  } else {
    state.character.inventory.forEach(item => {
      const li = document.createElement('li');
      li.innerText = `${item.name} (x${item.quantity})`;
      dom.prevItemsList.appendChild(li);
    });
  }
}

// --- D&D FORMULAS HELPERS ---
function calculateTotalStats(char) {
  const choice = char.backgroundBonusChoice;
  const total = {};
  
  Object.keys(char.baseStats).forEach(stat => {
    const base = parseInt(char.baseStats[stat]) || 0;
    let bonus = 0;
    
    if (choice.plusTwo === stat) bonus = 2;
    else if (choice.plusOne === stat) bonus = 1;
    
    total[stat] = base + bonus;
  });
  return total;
}

function calculateMod(val) {
  if (!val) return 0;
  return Math.floor((val - 10) / 2);
}

function getModSign(mod) {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

function calculateProficiency(level) {
  return Math.floor((level - 1) / 4) + 2;
}

function updateHeightSizeCategory() {
  if (!dom.charHeight || !dom.charSizeCategory) return;
  const heightVal = parseInt(dom.charHeight.value, 10);
  if (isNaN(heightVal) || heightVal <= 0) {
    dom.charSizeCategory.innerText = '-';
    return;
  }
  if (heightVal < 120) {
    dom.charSizeCategory.innerText = 'Klein';
  } else if (heightVal <= 240) {
    dom.charSizeCategory.innerText = 'Mittel';
  } else {
    dom.charSizeCategory.innerText = 'Groß';
  }
}

function calculateHP(classObj, conVal, level, backgroundObj, raceObj) {
  const conMod = calculateMod(conVal);
  if (!classObj) return 8 + conMod;
  
  const hitDie = classObj.hitDie;
  const avgRoll = Math.floor(hitDie / 2) + 1;
  let hpTotal = hitDie + conMod + (level - 1) * (avgRoll + conMod);
  
  if (backgroundObj && backgroundObj.featName && backgroundObj.featName.toLowerCase().includes('tough')) {
    hpTotal += (level * 2);
  } else if (backgroundObj && backgroundObj.featName && backgroundObj.featName.toLowerCase().includes('zähigkeit')) {
    hpTotal += (level * 2);
  }

  // Zwergische Zähigkeit (Dwarven Toughness) gewährt +1 HP pro Stufe
  if (raceObj && (raceObj.id === 'dwarf' || (raceObj.name && raceObj.name.toLowerCase().includes('zwerg')))) {
    hpTotal += level;
  }

  return hpTotal;
}

function calculateAC(inventory, dexMod) {
  let armorAC = 10 + dexMod;
  let hasShield = false;

  if (inventory && inventory.length > 0) {
    inventory.forEach(item => {
      if (item.category === 'Rüstung') {
        const name = item.name.toLowerCase();
        if (name.includes('lederrüstung') || name.includes('leather')) {
          armorAC = Math.max(armorAC, 11 + dexMod);
        } else if (name.includes('kettenhemd') || name.includes('shirt')) {
          armorAC = Math.max(armorAC, 13 + Math.min(2, dexMod));
        } else if (name.includes('schuppen') || name.includes('scale')) {
          armorAC = Math.max(armorAC, 14 + Math.min(2, dexMod));
        } else if (name.includes('kettenpanzer') || name.includes('chain mail')) {
          armorAC = Math.max(armorAC, 16);
        } else if (name.includes('ritter') || name.includes('plate')) {
          armorAC = Math.max(armorAC, 18);
        } else if (name.includes('schild') || name.includes('shield')) {
          hasShield = true;
        }
      }
    });
  }

  if (hasShield) armorAC += 2;
  return armorAC;
}

// --- FILE EXPORTS & PRINT PDF LAYOUT GENERATOR ---
function exportCharacterJson() {
  if (!state.character.name) {
    state.character.name = dom.charName.value.trim() || 'D&D_Held';
  }

  const dataStr = JSON.stringify(state.character, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  const fileName = `${state.character.name.replace(/\s+/g, '_')}_CharacterSheet_2024.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', fileName);
  linkElement.click();
}

function saveCharacterToVault() {
  if (!validateCurrentStep()) return;
  
  state.character.name = dom.charName.value.trim() || 'Held';
  state.character.level = parseInt(dom.charLevel.value) || 1;
  state.character.alignment = dom.charAlignment.value;
  state.character.background = dom.charBackground.value;
  state.character.appearance = dom.charAppearance.value;
  state.character.backstory = dom.charBackstory.value;
  state.character.gender = dom.charGender.value;
  state.character.height = dom.charHeight.value;

  db.saveCharacter(state.character);
  alert(`Charakter "${state.character.name}" erfolgreich im Tresor gespeichert!`);
  switchTab('tab-library');
}

function prepareAndPrintPdf() {
  const printSheet = document.getElementById('print-character-sheet');
  if (!printSheet) return;

  const char = state.character;
  const race = db.getRaces().find(r => r.id === char.raceId) || { name: char.raceId };
  const cls = db.getClasses().find(c => c.id === char.classId) || { name: char.classId };
  const bg = db.getBackgrounds().find(b => b.id === char.backgroundId) || { name: char.backgroundId };

  let classDisplayName = cls.name || char.classId;
  if (char.level >= 3 && char.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
    if (subclassObj) {
      classDisplayName += ` (${subclassObj.name})`;
    }
  }
  
  let subrace = null;
  if (race && race.subraces && char.subraceId) {
    subrace = race.subraces.find(s => s.id === char.subraceId);
  }
  const raceDisplayName = race.name ? (subrace ? `${race.name} (${subrace.name})` : race.name) : char.raceId;
  
  const totalStats = calculateTotalStats(char);
  const skills = db.getSkills();
  const profBonus = calculateProficiency(char.level);
  const dexMod = calculateMod(totalStats.dex);

  let appearanceDetails = '';
  if (char.gender) {
    appearanceDetails += `Geschlecht: ${char.gender}\n`;
  }
  if (char.height) {
    const h = parseInt(char.height, 10);
    let sc = '-';
    if (!isNaN(h) && h > 0) {
      if (h < 120) sc = 'Klein';
      else if (h <= 240) sc = 'Mittel';
      else sc = 'Groß';
    }
    appearanceDetails += `Größe: ${char.height} cm (${sc})\n`;
  }
  if (char.appearance) {
    appearanceDetails += char.appearance;
  } else if (!char.gender && !char.height) {
    appearanceDetails = 'Keine Beschreibung vorhanden.';
  }

  // Generate skills list
  let skillsHtml = '';
  Object.entries(skills).forEach(([key, info]) => {
    const isProf = char.proficientSkills.includes(key);
    const mod = calculateMod(totalStats[info.ability]) + (isProf ? profBonus : 0);
    skillsHtml += `
      <div class="print-row-item">
        <span class="print-dot ${isProf ? 'checked' : ''}"></span>
        <span class="print-row-val">${getModSign(mod)}</span>
        <span class="print-row-lbl">${info.name} <span class="print-row-lbl-sub">(${info.ability.toUpperCase()})</span></span>
      </div>
    `;
  });

  // Generate saving throws
  let savesHtml = '';
  const abilitiesFull = { str: 'Stärke', dex: 'Geschicklichkeit', con: 'Konstitution', int: 'Intelligenz', wis: 'Weisheit', cha: 'Charisma' };
  Object.entries(abilitiesFull).forEach(([key, name]) => {
    const isProf = cls.savingThrows ? cls.savingThrows.includes(key) : false;
    const mod = calculateMod(totalStats[key]) + (isProf ? profBonus : 0);
    savesHtml += `
      <div class="print-row-item">
        <span class="print-dot ${isProf ? 'checked' : ''}"></span>
        <span class="print-row-val">${getModSign(mod)}</span>
        <span class="print-row-lbl">${name}</span>
      </div>
    `;
  });

  // Features lists
  let raceAndBgFeaturesHtml = '';
  if (race.traits) {
    race.traits.forEach(t => {
      raceAndBgFeaturesHtml += `<li><strong>${t.name} (Volk):</strong> ${t.description}</li>`;
    });
  }
  if (subrace && subrace.traits) {
    subrace.traits.forEach(t => {
      raceAndBgFeaturesHtml += `<li><strong>${t.name} (Untervolk: ${subrace.name}):</strong> ${t.description}</li>`;
    });
  }
  if (bg.featName) {
    raceAndBgFeaturesHtml += `<li><strong>${bg.featName} (Hintergrund-Talent):</strong> ${bg.featDesc}</li>`;
  }

  let classFeaturesHtml = '';
  if (cls.features) {
    cls.features.forEach(f => {
      if (char.level >= f.level) {
        classFeaturesHtml += `<li><strong>${f.name} (Klasse Lvl ${f.level}):</strong> ${f.description}</li>`;
      }
    });
  }
  if (cls && char.level >= 3 && char.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
    if (subclassObj && subclassObj.features) {
      subclassObj.features.forEach(f => {
        const fLvl = f.level || 3;
        if (char.level >= fLvl) {
          classFeaturesHtml += `<li><strong>${f.name} (Unterklasse: ${subclassObj.name} Lvl ${fLvl}):</strong> ${f.description}</li>`;
        }
      });
    }
  }

  // Spells list
  let spellsHtml = '';
  const spellsToShow = [];
  
  const addSpellsFromListPdf = (list, originName, defaultAbility) => {
    if (!list) return;
    list.forEach(item => {
      const spellId = typeof item === 'string' ? item : item.spellId;
      const levelReq = typeof item === 'string' ? 1 : (item.levelReq || 1);
      
      if (char.level >= levelReq) {
        const spell = db.getSpells().find(s => s.id === spellId);
        if (spell) {
          const ability = (typeof item !== 'string' && item.ability) ? item.ability : defaultAbility;
          const lvlText = levelReq > 1 ? `, ab Stufe ${levelReq}` : '';
          spellsToShow.push({
            name: spell.name,
            level: spell.level,
            school: spell.school,
            details: spell.details,
            origin: `Volkszauber: ${originName}${lvlText}, Attribut: ${ability.toUpperCase()}`
          });
        }
      }
    });
  };

  if (race) {
    const defaultAbility = race.spellcastingAbility || 'cha';
    addSpellsFromListPdf(race.grantedSpells, race.name, defaultAbility);
  }
  if (subrace) {
    const defaultAbility = subrace.spellcastingAbility || race.spellcastingAbility || 'cha';
    addSpellsFromListPdf(subrace.grantedSpells, subrace.name, defaultAbility);
  }
  
  if (char.selectedSpells && char.selectedSpells.length > 0) {
    char.selectedSpells.forEach(sid => {
      const spell = db.getSpells().find(s => s.id === sid);
      if (spell) {
        spellsToShow.push({
          name: spell.name,
          level: spell.level,
          school: spell.school,
          details: spell.details,
          origin: cls ? cls.name : 'Klasse'
        });
      }
    });
  }

  if (spellsToShow.length > 0) {
    spellsToShow.forEach(item => {
      const lvlText = item.level === 0 ? 'Zaubertrick' : `Grad ${item.level}`;
      spellsHtml += `<li><strong>${item.name}</strong> (${lvlText}, ${item.school}) - ${item.details} <span style="font-size: 0.85em; color: #555;">[${item.origin}]</span></li>`;
    });
  } else {
    spellsHtml = '<li>Keine Zaubersprüche bekannt</li>';
  }

  // Equipment list
  let equipmentHtml = '';
  let totalWeight = 0;
  if (char.inventory.length === 0) {
    equipmentHtml = '<li>Keine Ausrüstung</li>';
  } else {
    char.inventory.forEach(item => {
      const weight = item.weight * item.quantity;
      totalWeight += weight;
      equipmentHtml += `<li><strong>${item.name} (x${item.quantity})</strong> - ${item.details} (${weight.toFixed(1)} lbs)</li>`;
    });
  }

  let printHtml = `
    <!-- SEITE 1 -->
    <div class="print-page">
      <div class="print-header">
        <div class="print-char-name-box">
          <h1>${char.name || 'Unbenannter Held'}</h1>
          <label>Charaktername</label>
        </div>
        <div class="print-meta-grid">
          <div class="print-meta-item">
            <span>${classDisplayName} ${char.level}</span>
            <label>Klasse & Stufe</label>
          </div>
          <div class="print-meta-item">
            <span>Hintergrund: ${bg.name || 'Keiner'}</span>
            <label>Hintergrund (2024 Regeln)</label>
          </div>
          <div class="print-meta-item">
            <span>Spieler</span>
            <label>Spielername</label>
          </div>
          <div class="print-meta-item">
            <span>${raceDisplayName || 'Volk'}</span>
            <label>Volk</label>
          </div>
          <div class="print-meta-item">
            <span>${char.alignment || 'Keine Gesinnung'}</span>
            <label>Gesinnung</label>
          </div>
          <div class="print-meta-item">
            <span>${char.background || ''}</span>
            <label>Sonstige Notizen / Glaube</label>
          </div>
        </div>
      </div>

      <div class="print-grid">
        <!-- COLUMN 1: ABILITY SCORES -->
        <div class="print-abilities-col">
          ${Object.entries(abilitiesFull).map(([key, name]) => {
            const score = totalStats[key] || 10;
            const mod = calculateMod(score);
            return `
              <div class="print-ability-card">
                <label>${key.toUpperCase()}</label>
                <div class="print-ability-score">${score}</div>
                <div class="print-ability-mod">${getModSign(mod)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- COLUMN 2: SAVING THROWS & SKILLS -->
        <div class="print-skills-saves-col">
          <div class="print-box-section">
            <h3>Übungsbonus</h3>
            <div style="font-size:12pt; font-weight:bold; text-align:center;">${getModSign(profBonus)}</div>
          </div>

          <div class="print-box-section">
            <h3>Rettungswürfe</h3>
            <div class="print-row-list">
              ${savesHtml}
            </div>
          </div>

          <div class="print-box-section">
            <h3>Fertigkeiten (Skills)</h3>
            <div class="print-row-list">
              ${skillsHtml}
            </div>
          </div>
        </div>

        <!-- COLUMN 3: COMBAT DETAILS, FEATURES, INVENTORY -->
        <div class="print-details-col">
          <div class="print-combat-summary">
            <div class="print-combat-box">
              <label>Rüstungsklasse (AC)</label>
              <span>${calculateAC(char.inventory, dexMod)}</span>
            </div>
            <div class="print-combat-box">
              <label>Initiative</label>
              <span>${getModSign(dexMod)}</span>
            </div>
            <div class="print-combat-box">
              <label>Geschwindigkeit</label>
              <span>${(subrace && subrace.speed) ? subrace.speed : (race.speed || 30)} Fuß</span>
            </div>
          </div>

          <div class="print-combat-summary" style="grid-template-columns: 1fr;">
            <div class="print-combat-box" style="padding: 6px;">
              <label>Maximale Trefferpunkte (HP Max)</label>
              <span>${calculateHP(cls, totalStats.con, char.level, bg, race)}</span>
            </div>
          </div>

          <div class="print-box-section">
            <h3>Volks- & Herkunftsmerkmale (Talente)</h3>
            <ul class="print-bullet-list">
              ${raceAndBgFeaturesHtml || '<li>Keine besonderen Merkmale eingetragen.</li>'}
            </ul>
          </div>

          <div class="print-box-section">
            <h3>Ausrüstung & Inventar</h3>
            <div style="font-size:8pt; padding: 4px 6px; background-color: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; margin-bottom: 8px; font-weight: bold; text-align: center;">
              Vermögen: ${char.platinum || 0} PP | ${char.gold || 0} GP | ${char.electrum || 0} EM | ${char.silver || 0} SP | ${char.copper || 0} CP
            </div>
            <ul class="print-bullet-list">
              ${equipmentHtml}
            </ul>
            <div style="font-size:7.5pt; text-align:right; border-top:1px solid #ccc; margin-top:5px; padding-top:3px;">
              Gesamtgewicht: <strong>${totalWeight.toFixed(1)} lbs</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SEITE 2 -->
    <div class="print-page">
      <div class="print-mini-header">
        <span class="print-mini-char-name">${char.name || 'Unbenannter Held'}</span>
        <span class="print-mini-char-meta">${classDisplayName} (Stufe ${char.level}) | ${raceDisplayName || 'Volk'}</span>
      </div>

      <div class="print-box-section" style="flex-grow: 1;">
        <h3>Klassenmerkmale (Class Features)</h3>
        <ul class="print-bullet-list">
          ${classFeaturesHtml || '<li>Keine Klassenmerkmale eingetragen.</li>'}
        </ul>
      </div>

      <!-- FULL WIDTH BACKGROUND / HISTORY BOX -->
      <div class="print-grid" style="grid-template-columns: 1fr 1.5fr; gap:15px; border-top:1px solid black; padding-top:15px; margin-top: auto;">
        <div class="print-full-width-box">
          <strong style="text-transform:uppercase; font-size:7.5pt; display:block; margin-bottom:5px;">Aussehen & Details</strong>
          <p style="white-space: pre-wrap; font-style: italic; margin: 0;">${appearanceDetails}</p>
        </div>
        <div class="print-full-width-box">
          <strong style="text-transform:uppercase; font-size:7.5pt; display:block; margin-bottom:5px;">Hintergrundgeschichte</strong>
          <p style="white-space: pre-wrap; margin: 0;">${char.backstory || 'Es wurde noch keine Geschichte über diesen Helden verfasst.'}</p>
        </div>
      </div>
    </div>
  `;

  if (spellsToShow.length > 0) {
    printHtml += `
      <!-- SEITE 3 -->
      <div class="print-page">
        <div class="print-mini-header">
          <span class="print-mini-char-name">${char.name || 'Unbenannter Held'}</span>
          <span class="print-mini-char-meta">${classDisplayName} (Stufe ${char.level}) | ${raceDisplayName || 'Volk'} | Bekannte Zauber</span>
        </div>

        <div class="print-box-section" style="flex-grow: 1;">
          <h3>Bekannte Zauber (Spells)</h3>
          <ul class="print-bullet-list">
            ${spellsHtml}
          </ul>
        </div>
      </div>
    `;
  }

  printSheet.innerHTML = printHtml;

  window.print();
}

// Connect exports
function initExports() {
  dom.btnExportJson.addEventListener('click', exportCharacterJson);
  dom.btnExportPdf.addEventListener('click', prepareAndPrintPdf);
  dom.btnSaveToVault.addEventListener('click', saveCharacterToVault);
}
