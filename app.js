// app.js - D&D Character Creator and Vault Coordinator (6-Step Creator Order)

window.addEventListener('error', (event) => {
  alert(`JS-Fehler: ${event.message} in ${event.filename} bei Zeile ${event.lineno}`);
});

import { db } from './db.js';
import { initDatabaseEditor, renderEditorLists } from './editor.js';

// --- APPLICATION STATE ---
let state = {
  currentTab: 'tab-library',
  wizardStep: 1,
  character: {
    id: null,
    name: '',
    playerName: '',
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
    backgroundBonusChoice: { mode: 'two_one', plusTwo: '', plusOne: '', plusOneA: '', plusOneB: '', plusOneC: '' },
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
    copper: 0,
    feats: [],
    chosenLanguages: [],
    hitDice: '',
    startingClassGearChoice: '',
    startingBgGearChoice: '',
    startingClassGearItemsAdded: [],
    startingBgGearItemsAdded: [],
    startingClassGoldAdded: 0,
    startingBgGoldAdded: 0,
    startingClassChoiceSelections: {},
    startingBgChoiceSelections: {},
    classChoices: {}
  },
  // Temporary wizard state
  statMethod: 'standard', // standard, pointbuy, roll
  pointBuyRemaining: 27,
  rolledStats: [], 
  selectedArrayValues: { str: '', dex: '', con: '', int: '', wis: '', cha: '' }
};

// Point Buy cost table
const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };

// German attribute abbreviations
const ABILITY_ABBREVIATIONS = { str: 'STR', dex: 'GES', con: 'KON', int: 'INT', wis: 'WEI', cha: 'CHA' };

/**
 * Calculates the total number of skill proficiency slots a character has,
 * including base class choices and any bonus slots from class features / subclass features.
 * Also returns the merged pool of allowed skill keys.
 * @param {object} cls  - The class object from the DB
 * @param {number} level - Character level
 * @param {string} subclassId - Chosen subclass id (may be null)
 * @returns {{ count: number, options: string[] }}  'any' options expand to all skill keys
 */
function calculateTotalSkillSlots(cls, level, subclassId) {
  if (!cls) return { count: 2, options: [] };

  let count = cls.skillChoices ? cls.skillChoices.count : 2;
  let options = cls.skillChoices ? [...cls.skillChoices.options] : [];

  const allSkillKeys = Object.keys(db.getSkills());

  const processFeatureGrant = (feat) => {
    if (!feat.grantSkills || feat.level > level) return;
    count += feat.grantSkills.count;
    if (feat.grantSkills.options === 'any' || feat.grantSkills.options === 'any_class_skill') {
      // 'any_class_skill' = from the class skill list; 'any' = from any skill
      const pool = feat.grantSkills.options === 'any' ? allSkillKeys : options;
      pool.forEach(k => { if (!options.includes(k)) options.push(k); });
    } else if (Array.isArray(feat.grantSkills.options)) {
      feat.grantSkills.options.forEach(k => { if (!options.includes(k)) options.push(k); });
    }
  };

  // Class features
  if (cls.features) cls.features.forEach(processFeatureGrant);

  // Subclass features (only if subclass chosen and level >= 3)
  if (subclassId && cls.subclasses) {
    const sub = cls.subclasses.find(s => s.id === subclassId);
    if (sub && sub.features) sub.features.forEach(processFeatureGrant);
  }

  return { count, options };
}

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
  selectBgBonusMode: document.getElementById('select-bg-bonus-mode'),
  bgBonusModeTwoOne: document.getElementById('bg-bonus-mode-two-one'),
  bgBonusModeThreeOnes: document.getElementById('bg-bonus-mode-three-ones'),
  selectBgBonusPlus2: document.getElementById('select-bg-bonus-plus2'),
  selectBgBonusPlus1: document.getElementById('select-bg-bonus-plus1'),
  selectBgBonusPlus1a: document.getElementById('select-bg-bonus-plus1a'),
  selectBgBonusPlus1b: document.getElementById('select-bg-bonus-plus1b'),
  selectBgBonusPlus1c: document.getElementById('select-bg-bonus-plus1c'),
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
  charPlayer: document.getElementById('char-player'),
  charLevel: document.getElementById('char-level'),
  charAlignment: document.getElementById('char-alignment'),
  charBackground: document.getElementById('char-background'),
  charAppearance: document.getElementById('char-appearance'),
  charBackstory: document.getElementById('char-backstory'),
  charGender: document.getElementById('char-gender'),
  charHeight: document.getElementById('char-height'),
  charLang1: document.getElementById('char-lang-1'),
  charLang2: document.getElementById('char-lang-2'),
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
    playerName: '',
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
    backgroundBonusChoice: { mode: 'two_one', plusTwo: '', plusOne: '', plusOneA: '', plusOneB: '', plusOneC: '' },
    proficientSkills: [],
    selectedSpells: [],
    inventory: [],
    platinum: 0,
    gold: 0,
    electrum: 0,
    silver: 0,
    copper: 0,
    gender: '',
    height: '',
    feats: [],
    chosenLanguages: [],
    hitDice: '',
    startingClassGearChoice: '',
    startingBgGearChoice: '',
    startingClassGearItemsAdded: [],
    startingBgGearItemsAdded: [],
    startingClassGoldAdded: 0,
    startingBgGoldAdded: 0,
    startingClassChoiceSelections: {},
    startingBgChoiceSelections: {},
    classChoices: {}
  };

  state.wizardStep = 1;
  updateWizardProgress();
  
  dom.charName.value = '';
  if (dom.charPlayer) dom.charPlayer.value = '';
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
          <span class="char-card-stat-lbl">GES</span>
          <span class="char-card-stat-val">${totalStats.dex} (${modDex})</span>
        </div>
        <div class="char-card-stat">
          <span class="char-card-stat-lbl">KON</span>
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
  if (state.character.playerName === undefined) state.character.playerName = '';
  if (state.character.platinum === undefined) state.character.platinum = 0;
  if (state.character.feats === undefined) state.character.feats = [];
  if (state.character.gold === undefined) state.character.gold = 0;
  if (state.character.electrum === undefined) state.character.electrum = 0;
  if (state.character.silver === undefined) state.character.silver = 0;
  if (state.character.copper === undefined) state.character.copper = 0;
  if (state.character.chosenLanguages === undefined) state.character.chosenLanguages = [];
  if (state.character.startingClassGearChoice === undefined) state.character.startingClassGearChoice = '';
  if (state.character.startingBgGearChoice === undefined) state.character.startingBgGearChoice = '';
  if (state.character.startingClassGearItemsAdded === undefined) state.character.startingClassGearItemsAdded = [];
  if (state.character.startingBgGearItemsAdded === undefined) state.character.startingBgGearItemsAdded = [];
  if (state.character.startingClassGoldAdded === undefined) state.character.startingClassGoldAdded = 0;
  if (state.character.startingBgGoldAdded === undefined) state.character.startingBgGoldAdded = 0;
  if (state.character.startingClassChoiceSelections === undefined) state.character.startingClassChoiceSelections = {};
  if (state.character.startingBgChoiceSelections === undefined) state.character.startingBgChoiceSelections = {};
  if (state.character.classChoices === undefined) state.character.classChoices = {};

  // Sanitize backgroundBonusChoice for backwards compatibility
  if (!state.character.backgroundBonusChoice) {
    state.character.backgroundBonusChoice = { mode: 'two_one', plusTwo: '', plusOne: '', plusOneA: '', plusOneB: '', plusOneC: '' };
  } else {
    if (!state.character.backgroundBonusChoice.mode) {
      state.character.backgroundBonusChoice.mode = 'two_one';
    }
    if (state.character.backgroundBonusChoice.plusTwo === undefined) state.character.backgroundBonusChoice.plusTwo = '';
    if (state.character.backgroundBonusChoice.plusOne === undefined) state.character.backgroundBonusChoice.plusOne = '';
    if (state.character.backgroundBonusChoice.plusOneA === undefined) state.character.backgroundBonusChoice.plusOneA = '';
    if (state.character.backgroundBonusChoice.plusOneB === undefined) state.character.backgroundBonusChoice.plusOneB = '';
    if (state.character.backgroundBonusChoice.plusOneC === undefined) state.character.backgroundBonusChoice.plusOneC = '';
  }

  // Populate UI
  dom.charName.value = state.character.name || '';
  if (dom.charPlayer) dom.charPlayer.value = state.character.playerName || '';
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
  if (dom.charLang1) dom.charLang1.value = state.character.chosenLanguages[0] || '';
  if (dom.charLang2) dom.charLang2.value = state.character.chosenLanguages[1] || '';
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

  const handleLangs = () => {
    state.character.chosenLanguages = [
      dom.charLang1 ? dom.charLang1.value : '',
      dom.charLang2 ? dom.charLang2.value : ''
    ].filter(Boolean);
    updateLivePreview();
  };
  if (dom.charLang1) dom.charLang1.addEventListener('change', handleLangs);
  if (dom.charLang2) dom.charLang2.addEventListener('change', handleLangs);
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
    renderFeatsSelector();
    renderClassChoices();
    syncStatsInputsFromState();
  } else if (state.wizardStep === 5) {
    renderEquipmentCatalog();
    renderInventory();
    renderStartingEquipmentSelectors();
  } else if (state.wizardStep === 6) {
    renderEquipManager();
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
      const activeCls = db.getClasses().find(c => c.id === state.character.classId);
      const lvl = state.character.level || 1;
      if (activeCls && lvl >= 3 && activeCls.subclasses && activeCls.subclasses.length > 0 && !state.character.subclassId) {
        alert('Bitte wähle eine Unterklasse aus!');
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
    case 4:
      // Validation of background bonus choice depending on mode
      {
        const choice = state.character.backgroundBonusChoice || { mode: 'two_one' };
        const mode = choice.mode || 'two_one';
        if (mode === 'three_ones') {
          if (!choice.plusOneA || !choice.plusOneB || !choice.plusOneC) {
            alert('Bitte wähle alle drei +1 Hintergrund-Attributsboni aus!');
            return false;
          }
          if (choice.plusOneA === choice.plusOneB || choice.plusOneA === choice.plusOneC || choice.plusOneB === choice.plusOneC) {
            alert('Die drei +1 Boni müssen auf unterschiedliche Attribute verteilt werden!');
            return false;
          }
        } else {
          if (!choice.plusTwo || !choice.plusOne) {
            alert('Bitte wähle deine Hintergrund-Attributsboni (+2 und +1) aus!');
            return false;
          }
          if (choice.plusTwo === choice.plusOne) {
            alert('Der +2 und +1 Boni müssen auf unterschiedliche Attribute verteilt werden!');
            return false;
          }
        }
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
      const { count: neededCount } = calculateTotalSkillSlots(activeClass, state.character.level, state.character.subclassId);
      const bg = db.getBackgrounds().find(b => b.id === state.character.backgroundId);
      const bgSkills = (bg && bg.skills) ? bg.skills : [];
      const manualChosenCount = state.character.proficientSkills.filter(s => !bgSkills.includes(s)).length;

      if (manualChosenCount !== neededCount) {
        alert(`Bitte wähle genau ${neededCount} zusätzliche Fertigkeiten aus deiner Klassenliste.`);
        return false;
      }

      // Validate Spells selection if spellcaster (either main class or subclass)
      const spellConfig = getClassSpellcastingConfig(state.character.classId, state.character.level, state.character.subclassId, state.character.classChoices);
      if (spellConfig.isSpellcaster) {
        cleanupSpells(state.character);
        const activeSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);
        const cantripsCount = activeSpells.filter(s => s.level === 0).length;
        if (cantripsCount !== spellConfig.cantripsMax) {
          alert(`Bitte wähle genau ${spellConfig.cantripsMax} Zaubertricks (Grad 0) aus!`);
          return false;
        }

        const leveledPrepared = activeSpells.filter(s => s.level > 0).length;
        if (leveledPrepared !== spellConfig.maxPreparedSpells) {
          alert(`Bitte wähle genau ${spellConfig.maxPreparedSpells} Zauber aus!`);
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
      if (dom.charPlayer) {
        state.character.playerName = dom.charPlayer.value.trim();
      }
      state.character.level = parseInt(dom.charLevel.value) || 1;

      // Validate subclass on final step if level >= 3
      const finalCls = db.getClasses().find(c => c.id === state.character.classId);
      if (finalCls && state.character.level >= 3 && finalCls.subclasses && finalCls.subclasses.length > 0 && !state.character.subclassId) {
        alert('Bitte wähle eine Unterklasse aus! (Gehe dazu zurück zu Schritt 1: Klasse)');
        return false;
      }

      state.character.alignment = dom.charAlignment.value;
      state.character.background = dom.charBackground.value;
      state.character.appearance = dom.charAppearance.value;
      state.character.backstory = dom.charBackstory.value;
      state.character.gender = dom.charGender.value;
      state.character.height = dom.charHeight.value;
      const lang1 = dom.charLang1 ? dom.charLang1.value : '';
      const lang2 = dom.charLang2 ? dom.charLang2.value : '';
      if (!lang1 || !lang2) {
        alert('Bitte wähle zwei Standardsprachen aus!');
        return false;
      }
      if (lang1 === lang2) {
        alert('Bitte wähle zwei unterschiedliche Standardsprachen aus!');
        return false;
      }
      state.character.chosenLanguages = [lang1, lang2];
      return true;
    default:
      return true;
  }
}

// --- STEP 1: CLASSES ---
function renderClassCards() {
  const container = document.getElementById('class-cards-container');
  if (!container) return;

  const classes = db.getClasses().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  classes.forEach(cls => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.classId === cls.id ? 'selected' : ''}`;
    
    const savingThrows = cls.savingThrows || [];
    const saves = savingThrows.map(s => ABILITY_ABBREVIATIONS[s.toLowerCase()] || s.toUpperCase()).join(', ');
    
    const spellText = cls.isSpellcaster ? `<br><strong style="color:var(--color-accent)"><i class="fa-solid fa-wand-sparkles"></i> Zauberwirker</strong>` : '';

    const armorProfs = cls.armorProficiencies || [];
    const weaponProfs = cls.weaponProficiencies || [];

    card.innerHTML = `
      <h4>${cls.name || 'Unbekannt'}</h4>
      <div class="selection-card-bonuses">Trefferwürfel: W${cls.hitDie || 8} ${spellText}</div>
      <div class="selection-card-details">
        <p>Rettungswürfe: ${saves}</p>
        <p>Rüstungen: ${armorProfs.join(', ')}</p>
        <p>Waffen: ${weaponProfs.join(', ')}</p>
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

    const charLevel = state.character.level || 1;
    const sortedFeatures = sub.features ? [...sub.features].sort((a, b) => (a.level || 3) - (b.level || 3)) : [];
    const traitsList = sortedFeatures.map(f => {
      const fLvl = f.level || 3;
      const reached = charLevel >= fLvl;
      const badge = `<span style="display:inline-block;background:${reached ? 'var(--color-accent)' : 'var(--color-border)'};color:${reached ? '#000' : 'var(--color-text-muted)'};border-radius:4px;padding:1px 6px;font-size:0.65rem;font-weight:700;margin-right:5px;vertical-align:middle;">Lvl ${fLvl}</span>`;
      return `<li style="opacity:${reached ? '1' : '0.45'};margin-bottom:4px;">${badge}<strong>${f.name}:</strong> ${f.description}</li>`;
    }).join('');

    card.innerHTML = `
      <h4>${sub.name}</h4>
      <div class="selection-card-details" style="margin-top: 10px;">
        <p style="font-size:0.75rem; margin-bottom:5px; line-height:1.3; font-style:italic;">${sub.description || ''}</p>
        <ul style="font-size:0.8rem; padding-left:15px; margin-top:5px; list-style:none;">${traitsList}</ul>
      </div>
    `;

    card.addEventListener('click', () => {
      if (state.character.subclassId !== sub.id) {
        state.character.selectedSpells = [];
      }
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

  const bgs = db.getBackgrounds().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  bgs.forEach(bg => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.backgroundId === bg.id ? 'selected' : ''}`;
    
    const eligibleStats = bg.eligibleStats || [];
    const statsStr = eligibleStats.map(s => ABILITY_ABBREVIATIONS[s.toLowerCase()] || s.toUpperCase()).join(', ');
    
    const skills = bg.skills || [];
    const skillsStr = skills.map(s => db.getSkills()[s] ? db.getSkills()[s].name : s).join(', ');

    card.innerHTML = `
      <h4>${bg.name || 'Unbekannt'}</h4>
      <div class="selection-card-bonuses">Boni-Pool: ${statsStr}</div>
      <div class="selection-card-details">
        <p><strong>Fertigkeiten:</strong> ${skillsStr}</p>
        <p><strong>Talent:</strong> ${bg.featName || 'Keines'}</p>
        <p style="font-size:0.75rem; margin-top:5px; line-height:1.3; font-style:italic;">${bg.description || ''}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      if (state.character.backgroundId !== bg.id) {
        state.character.backgroundBonusChoice = { mode: 'two_one', plusTwo: '', plusOne: '', plusOneA: '', plusOneB: '', plusOneC: '' };
        state.character.proficientSkills = bg.skills ? [...bg.skills] : [];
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

  const races = db.getRaces().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  races.forEach(race => {
    const card = document.createElement('div');
    card.className = `selection-card ${state.character.raceId === race.id ? 'selected' : ''}`;
    card.setAttribute('data-race-id', race.id);

    const traits = race.traits || [];
    const traitsList = traits.map(t => `<li><strong>${t.name || 'Merkmal'}:</strong> ${t.description || ''}</li>`).join('');

    const languages = race.languages || [];

    card.innerHTML = `
      <h4>${race.name || 'Unbekannt'}</h4>
      <div class="selection-card-bonuses" style="font-size: 0.75rem; color: var(--color-text-muted);">
        (Boni werden nach den 2024-Regeln durch den Hintergrund bestimmt)
      </div>
      <div class="selection-card-details" style="margin-top: 10px;">
        <p>Geschwindigkeit: ${race.speed || 30} Fuß</p>
        <p>Sprachen: ${languages.join(', ')}</p>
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

    const subTraits = sub.traits || [];
    const traitsList = subTraits.map(t => `<li><strong>${t.name || 'Merkmal'}:</strong> ${t.description || ''}</li>`).join('');

    card.innerHTML = `
      <h4>${sub.name || 'Unbekannt'}</h4>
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

  if (dom.selectBgBonusMode) {
    dom.selectBgBonusMode.addEventListener('change', () => {
      const mode = dom.selectBgBonusMode.value;
      state.character.backgroundBonusChoice.mode = mode;
      
      // Clear previous values when switching mode
      state.character.backgroundBonusChoice.plusTwo = '';
      state.character.backgroundBonusChoice.plusOne = '';
      state.character.backgroundBonusChoice.plusOneA = '';
      state.character.backgroundBonusChoice.plusOneB = '';
      state.character.backgroundBonusChoice.plusOneC = '';

      if (dom.selectBgBonusPlus2) dom.selectBgBonusPlus2.value = '';
      if (dom.selectBgBonusPlus1) dom.selectBgBonusPlus1.value = '';
      if (dom.selectBgBonusPlus1a) dom.selectBgBonusPlus1a.value = '';
      if (dom.selectBgBonusPlus1b) dom.selectBgBonusPlus1b.value = '';
      if (dom.selectBgBonusPlus1c) dom.selectBgBonusPlus1c.value = '';

      if (mode === 'three_ones') {
        if (dom.bgBonusModeTwoOne) dom.bgBonusModeTwoOne.style.display = 'none';
        if (dom.bgBonusModeThreeOnes) dom.bgBonusModeThreeOnes.style.display = 'flex';
      } else {
        if (dom.bgBonusModeTwoOne) dom.bgBonusModeTwoOne.style.display = 'flex';
        if (dom.bgBonusModeThreeOnes) dom.bgBonusModeThreeOnes.style.display = 'none';
      }

      syncStatsInputsFromState();
      updateLivePreview();
    });
  }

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

  if (dom.selectBgBonusPlus1a) {
    dom.selectBgBonusPlus1a.addEventListener('change', () => {
      state.character.backgroundBonusChoice.plusOneA = dom.selectBgBonusPlus1a.value;
      syncStatsInputsFromState();
      updateLivePreview();
    });
  }

  if (dom.selectBgBonusPlus1b) {
    dom.selectBgBonusPlus1b.addEventListener('change', () => {
      state.character.backgroundBonusChoice.plusOneB = dom.selectBgBonusPlus1b.value;
      syncStatsInputsFromState();
      updateLivePreview();
    });
  }

  if (dom.selectBgBonusPlus1c) {
    dom.selectBgBonusPlus1c.addEventListener('change', () => {
      state.character.backgroundBonusChoice.plusOneC = dom.selectBgBonusPlus1c.value;
      syncStatsInputsFromState();
      updateLivePreview();
    });
  }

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
    if (dom.selectBgBonusPlus2) dom.selectBgBonusPlus2.innerHTML = '<option value="">- Wählen -</option>';
    if (dom.selectBgBonusPlus1) dom.selectBgBonusPlus1.innerHTML = '<option value="">- Wählen -</option>';
    if (dom.selectBgBonusPlus1a) dom.selectBgBonusPlus1a.innerHTML = '<option value="">- Wählen -</option>';
    if (dom.selectBgBonusPlus1b) dom.selectBgBonusPlus1b.innerHTML = '<option value="">- Wählen -</option>';
    if (dom.selectBgBonusPlus1c) dom.selectBgBonusPlus1c.innerHTML = '<option value="">- Wählen -</option>';
    return;
  }

  const eligible = bg.eligibleStats || [];
  const translation = { str: 'Stärke', dex: 'Geschicklichkeit', con: 'Konstitution', int: 'Intelligenz', wis: 'Weisheit', cha: 'Charisma' };
  
  dom.bgBonusEligibleText.innerHTML = `Wählbare Attribute für ${bg.name || 'Hintergrund'}: <strong>${eligible.map(s => translation[s] || s).join(', ')}</strong>`;

  let options = '<option value="">- Wählen -</option>';
  eligible.forEach(stat => {
    options += `<option value="${stat}">${translation[stat] || stat} (${ABILITY_ABBREVIATIONS[stat.toLowerCase()] || stat.toUpperCase()})</option>`;
  });

  if (dom.selectBgBonusPlus2) dom.selectBgBonusPlus2.innerHTML = options;
  if (dom.selectBgBonusPlus1) dom.selectBgBonusPlus1.innerHTML = options;
  if (dom.selectBgBonusPlus1a) dom.selectBgBonusPlus1a.innerHTML = options;
  if (dom.selectBgBonusPlus1b) dom.selectBgBonusPlus1b.innerHTML = options;
  if (dom.selectBgBonusPlus1c) dom.selectBgBonusPlus1c.innerHTML = options;

  const choice = state.character.backgroundBonusChoice || { mode: 'two_one' };
  const mode = choice.mode || 'two_one';

  if (dom.selectBgBonusMode) dom.selectBgBonusMode.value = mode;

  if (mode === 'three_ones') {
    if (dom.bgBonusModeTwoOne) dom.bgBonusModeTwoOne.style.display = 'none';
    if (dom.bgBonusModeThreeOnes) dom.bgBonusModeThreeOnes.style.display = 'flex';
  } else {
    if (dom.bgBonusModeTwoOne) dom.bgBonusModeTwoOne.style.display = 'flex';
    if (dom.bgBonusModeThreeOnes) dom.bgBonusModeThreeOnes.style.display = 'none';
  }

  if (dom.selectBgBonusPlus2) dom.selectBgBonusPlus2.value = choice.plusTwo || '';
  if (dom.selectBgBonusPlus1) dom.selectBgBonusPlus1.value = choice.plusOne || '';
  if (dom.selectBgBonusPlus1a) dom.selectBgBonusPlus1a.value = choice.plusOneA || '';
  if (dom.selectBgBonusPlus1b) dom.selectBgBonusPlus1b.value = choice.plusOneB || '';
  if (dom.selectBgBonusPlus1c) dom.selectBgBonusPlus1c.value = choice.plusOneC || '';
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
    const mode = choice.mode || 'two_one';
    if (mode === 'three_ones') {
      if (choice.plusOneA === ability) bonus += 1;
      if (choice.plusOneB === ability) bonus += 1;
      if (choice.plusOneC === ability) bonus += 1;
    } else {
      if (choice.plusTwo === ability) bonus = 2;
      else if (choice.plusOne === ability) bonus = 1;
    }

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

  const { count: maxChoiceCount, options: allowedSkills } = calculateTotalSkillSlots(
    selectedClass,
    state.character.level,
    state.character.subclassId
  );
  const bgSkills = (bg && bg.skills) ? bg.skills : [];
  
  bgSkills.forEach(s => {
    if (!state.character.proficientSkills.includes(s)) {
      state.character.proficientSkills.push(s);
    }
  });

  // Find which skills come purely from feature grants (not the base class list)
  const baseClassOptions = selectedClass.skillChoices ? selectedClass.skillChoices.options : [];

  const classChosenSkills = state.character.proficientSkills.filter(s => !bgSkills.includes(s));
  countRemainingDisplay.innerText = Math.max(0, maxChoiceCount - classChosenSkills.length);

  const skills = db.getSkills();
  container.innerHTML = '';

  Object.entries(skills).forEach(([skillKey, skillInfo]) => {
    const isBgSkill = bgSkills.includes(skillKey);
    const isClassSkill = allowedSkills.includes(skillKey);
    const isFeatureGranted = isClassSkill && !baseClassOptions.includes(skillKey);
    
    if (!isBgSkill && !isClassSkill) return;

    const isChecked = state.character.proficientSkills.includes(skillKey);
    const card = document.createElement('div');
    card.className = `skill-checkbox-card ${isChecked ? 'selected' : ''} ${isBgSkill ? 'locked' : ''}`;
    
    const abilityAbbr = ABILITY_ABBREVIATIONS[skillInfo.ability.toLowerCase()] || skillInfo.ability.toUpperCase();
    card.innerHTML = `
      <input type="checkbox" id="skill-cb-${skillKey}" ${isChecked ? 'checked' : ''} ${isBgSkill ? 'disabled' : ''}>
      <span>${skillInfo.name}</span>
      ${isBgSkill ? '<span class="badge-default">Hintergrund</span>' : ''}
      ${isFeatureGranted && !isBgSkill ? '<span class="badge-default" style="background:var(--color-accent-dim,#4a3a7a);">Klassenmerkmal</span>' : ''}
      <span class="skill-ability-tag">${abilityAbbr}</span>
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
            alert(`Deine Klasse erlaubt dir insgesamt ${maxChoiceCount} Fertigkeiten auszuwählen!`);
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

function getFullCasterSlots(lvl) {
  const slots = [
    [0,0,0,0,0,0,0,0,0], // 0
    [2,0,0,0,0,0,0,0,0], // 1
    [3,0,0,0,0,0,0,0,0], // 2
    [4,2,0,0,0,0,0,0,0], // 3
    [4,3,0,0,0,0,0,0,0], // 4
    [4,3,2,0,0,0,0,0,0], // 5
    [4,3,3,0,0,0,0,0,0], // 6
    [4,3,3,1,0,0,0,0,0], // 7
    [4,3,3,2,0,0,0,0,0], // 8
    [4,3,3,3,1,0,0,0,0], // 9
    [4,3,3,3,2,0,0,0,0], // 10
    [4,3,3,3,2,1,0,0,0], // 11
    [4,3,3,3,2,1,0,0,0], // 12
    [4,3,3,3,2,1,1,0,0], // 13
    [4,3,3,3,2,1,1,0,0], // 14
    [4,3,3,3,2,1,1,1,0], // 15
    [4,3,3,3,2,1,1,1,0], // 16
    [4,3,3,3,2,1,1,1,1], // 17
    [4,3,3,3,3,1,1,1,1], // 18
    [4,3,3,3,3,2,1,1,1], // 19
    [4,3,3,3,3,2,2,1,1]  // 20
  ];
  return slots[lvl] || [0,0,0,0,0,0,0,0,0];
}

function getHalfCasterSlots(lvl) {
  const slots = [
    [0,0,0,0,0,0,0,0,0], // 0
    [2,0,0,0,0,0,0,0,0], // 1
    [2,0,0,0,0,0,0,0,0], // 2
    [3,0,0,0,0,0,0,0,0], // 3
    [3,0,0,0,0,0,0,0,0], // 4
    [4,2,0,0,0,0,0,0,0], // 5
    [4,2,0,0,0,0,0,0,0], // 6
    [4,3,0,0,0,0,0,0,0], // 7
    [4,3,0,0,0,0,0,0,0], // 8
    [4,3,2,0,0,0,0,0,0], // 9
    [4,3,2,0,0,0,0,0,0], // 10
    [4,3,3,0,0,0,0,0,0], // 11
    [4,3,3,0,0,0,0,0,0], // 12
    [4,3,3,1,0,0,0,0,0], // 13
    [4,3,3,1,0,0,0,0,0], // 14
    [4,3,3,2,0,0,0,0,0], // 15
    [4,3,3,2,0,0,0,0,0], // 16
    [4,3,3,3,1,0,0,0,0], // 17
    [4,3,3,3,1,0,0,0,0], // 18
    [4,3,3,3,2,0,0,0,0], // 19
    [4,3,3,3,2,0,0,0,0]  // 20
  ];
  return slots[lvl] || [0,0,0,0,0,0,0,0,0];
}

function getThirdCasterSlots(lvl) {
  const slots = [
    [0,0,0,0,0,0,0,0,0], // 0
    [0,0,0,0,0,0,0,0,0], // 1
    [0,0,0,0,0,0,0,0,0], // 2
    [2,0,0,0,0,0,0,0,0], // 3
    [3,0,0,0,0,0,0,0,0], // 4
    [3,0,0,0,0,0,0,0,0], // 5
    [3,0,0,0,0,0,0,0,0], // 6
    [4,2,0,0,0,0,0,0,0], // 7
    [4,2,0,0,0,0,0,0,0], // 8
    [4,2,0,0,0,0,0,0,0], // 9
    [4,3,0,0,0,0,0,0,0], // 10
    [4,3,0,0,0,0,0,0,0], // 11
    [4,3,0,0,0,0,0,0,0], // 12
    [4,3,2,0,0,0,0,0,0], // 13
    [4,3,2,0,0,0,0,0,0], // 14
    [4,3,2,0,0,0,0,0,0], // 15
    [4,3,3,0,0,0,0,0,0], // 16
    [4,3,3,0,0,0,0,0,0], // 17
    [4,3,3,0,0,0,0,0,0], // 18
    [4,3,3,1,0,0,0,0,0], // 19
    [4,3,3,1,0,0,0,0,0]  // 20
  ];
  return slots[lvl] || [0,0,0,0,0,0,0,0,0];
}

function getWarlockKnownSpells(lvl) {
  const known = [
    0,  // 0
    2,  // 1
    3,  // 2
    4,  // 3
    5,  // 4
    6,  // 5
    7,  // 6
    8,  // 7
    9,  // 8
    10, // 9
    11, // 10
    12, // 11
    12, // 12
    13, // 13
    13, // 14
    14, // 15
    14, // 16
    15, // 17
    15, // 18
    16, // 19
    16  // 20
  ];
  return known[lvl] || 0;
}

export function getClassSpellcastingConfig(classId, level, subclassId, classChoices = {}) {
  const config = {
    isSpellcaster: false,
    cantripsMax: 0,
    spellSlots: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // index 0 to 9
    isWarlock: false,
    warlockMaxPrepared: 0,
    warlockMaxLevel: 0,
    maxPreparedSpells: 0
  };

  const isFullCaster = ['bard', 'cleric', 'druid', 'sorcerer', 'wizard'].includes(classId);
  const isHalfCaster = ['paladin', 'ranger'].includes(classId);
  const isWarlock = classId === 'warlock';
  const isThirdCaster = (subclassId === 'arkaner_betrueger' || subclassId === 'ritter') && level >= 3;

  if (isFullCaster) {
    config.isSpellcaster = true;
    config.spellSlots = [0, ...getFullCasterSlots(level)];
    
    // Cantrips
    if (classId === 'bard') {
      config.cantripsMax = level >= 10 ? 4 : (level >= 4 ? 3 : 2);
    } else if (classId === 'cleric') {
      config.cantripsMax = level >= 10 ? 5 : (level >= 4 ? 4 : 3);
    } else if (classId === 'druid') {
      config.cantripsMax = level >= 10 ? 4 : (level >= 4 ? 3 : 2);
      // Primal Order: Magier gives +1 cantrip
      if (classChoices && classChoices.urtuemliche_ordnung && classChoices.urtuemliche_ordnung.startsWith("Magier")) {
        config.cantripsMax += 1;
      }
    } else if (classId === 'sorcerer') {
      config.cantripsMax = level >= 10 ? 6 : (level >= 4 ? 5 : 4);
    } else if (classId === 'wizard') {
      config.cantripsMax = level >= 10 ? 5 : (level >= 4 ? 4 : 3);
    }

    // Spells Prepared
    const fullCasterPrep = [0, 4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 16, 17, 17, 18, 18, 19, 20, 21, 22];
    config.maxPreparedSpells = fullCasterPrep[level] || 0;

  } else if (isHalfCaster) {
    config.isSpellcaster = true;
    config.spellSlots = [0, ...getHalfCasterSlots(level)];
    config.cantripsMax = 0;

    // Spells Prepared
    const halfCasterPrep = [0, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15];
    config.maxPreparedSpells = halfCasterPrep[level] || 0;

  } else if (isWarlock) {
    config.isSpellcaster = true;
    config.isWarlock = true;
    config.cantripsMax = level >= 10 ? 4 : (level >= 4 ? 3 : 2);
    // Pact of the Tome (Pakt des Buches) gives +3 cantrips
    if (classChoices && classChoices.pakt_geschenk && classChoices.pakt_geschenk.startsWith("Pakt des Buches")) {
      config.cantripsMax += 3;
    }
    
    // Spells Prepared
    const warlockPrep = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16];
    config.maxPreparedSpells = warlockPrep[level] || 0;
    config.warlockMaxPrepared = config.maxPreparedSpells;
    
    let maxPactLevel = 1;
    if (level >= 9) maxPactLevel = 5;
    else if (level >= 7) maxPactLevel = 4;
    else if (level >= 5) maxPactLevel = 3;
    else if (level >= 3) maxPactLevel = 2;
    config.warlockMaxLevel = maxPactLevel;

    // Simulate slots up to max pact level
    config.spellSlots = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let i = 1; i <= maxPactLevel; i++) {
      config.spellSlots[i] = 2;
    }
    // Mystic Arcanum simulation
    if (level >= 11) config.spellSlots[6] = 1;
    if (level >= 13) config.spellSlots[7] = 1;
    if (level >= 15) config.spellSlots[8] = 1;
    if (level >= 17) config.spellSlots[9] = 1;

  } else if (isThirdCaster) {
    config.isSpellcaster = true;
    config.spellSlots = [0, ...getThirdCasterSlots(level)];
    if (subclassId === 'arkaner_betrueger') {
      config.cantripsMax = level >= 10 ? 4 : 3;
    } else if (subclassId === 'ritter') {
      config.cantripsMax = level >= 10 ? 3 : 2;
    }

    // Spells Prepared
    const thirdCasterPrep = [0, 0, 0, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11, 12, 13];
    config.maxPreparedSpells = thirdCasterPrep[level] || 0;
  }

  return config;
}

function renderSpellcastingSelection() {
  const section = document.getElementById('spellcasting-section');
  const container = document.getElementById('dynamic-spells-container');
  const instruction = document.getElementById('spellcasting-instruction');

  if (!section || !container || !instruction) return;

  const selectedClass = db.getClasses().find(c => c.id === state.character.classId);
  if (!selectedClass) {
    section.style.display = 'none';
    state.character.selectedSpells = [];
    return;
  }

  const config = getClassSpellcastingConfig(selectedClass.id, state.character.level, state.character.subclassId, state.character.classChoices);

  if (!config.isSpellcaster) {
    section.style.display = 'none';
    state.character.selectedSpells = [];
    return;
  }

  // Cleanup any invalid or excess spells first
  cleanupSpells(state.character);

  const subclassSpells = getSubclassSpells(state.character.classId, state.character.subclassId, state.character.level);

  section.style.display = 'block';
  container.innerHTML = '';

  let classDisplayName = selectedClass.name;
  if (state.character.level >= 3 && state.character.subclassId && selectedClass.subclasses) {
    const subclassObj = selectedClass.subclasses.find(s => s.id === state.character.subclassId);
    if (subclassObj) {
      classDisplayName += ` (${subclassObj.name})`;
    }
  }

  const activeSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);
  const currentCantrips = activeSpells.filter(s => s.level === 0).length;
  const currentPrepared = activeSpells.filter(s => s.level > 0).length;

  let prepDetails = [];
  let slotsDetails = [];
  for (let lvl = 1; lvl <= 9; lvl++) {
    const slots = config.spellSlots[lvl];
    if (slots > 0) {
      const count = activeSpells.filter(s => s.level === lvl).length;
      prepDetails.push(`Grad ${lvl}: <strong>${count}</strong>`);
      slotsDetails.push(`Grad ${lvl}: <strong>${slots}</strong> Plätze`);
    }
  }

  instruction.innerHTML = `
    Als **${classDisplayName}** auf Stufe **${state.character.level}** kannst du **${config.cantripsMax} Zaubertricks** (bereit: <strong>${currentCantrips}</strong>) und insgesamt **${config.maxPreparedSpells} Zauber** (bereit: <strong>${currentPrepared}</strong>) vorbereiten.<br>
    Deine Vorbereitung: <div style="display:inline-block; font-weight:500; margin-left:5px;">${prepDetails.join(' | ') || '-'}</div><br>
    <div style="font-size:0.8rem; color:var(--color-text-muted); margin-top:3px;">Zauberplätze: ${slotsDetails.join(' | ')}</div>
  `;

  let searchClassId = selectedClass.id;
  if (state.character.subclassId === 'arkaner_betrueger' || state.character.subclassId === 'ritter') {
    searchClassId = 'wizard';
  }

  const classSpells = db.getSpells().filter(spell => spell.classes.includes(searchClassId));

  for (let lvl = 0; lvl <= 9; lvl++) {
    const isCantrip = lvl === 0;
    const isLvlActive = isCantrip ? (config.cantripsMax > 0) : (config.spellSlots[lvl] > 0);

    if (!isLvlActive) continue;

    const spellsForLvl = classSpells.filter(s => s.level === lvl).sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

    const tierBox = document.createElement('div');
    tierBox.className = 'spell-tier-box';
    tierBox.style.marginBottom = '25px';

    const header = document.createElement('div');
    header.className = 'spell-tier-header';
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.borderBottom = '1px solid var(--color-border-accent)';
    header.style.paddingBottom = '8px';
    header.style.marginBottom = '12px';

    const title = document.createElement('h4');
    title.style.margin = '0';
    title.style.fontSize = '1.1rem';
    title.style.color = 'var(--color-text-bright)';
    title.innerText = isCantrip ? 'Zaubertricks (Grad 0)' : `Zauber des Grads ${lvl}`;

    const counterSpan = document.createElement('span');
    counterSpan.className = 'badge-default';
    counterSpan.style.fontSize = '0.8rem';

    const currentSelectedCount = activeSpells.filter(s => s.level === lvl).length;
    if (isCantrip) {
      counterSpan.innerHTML = `Vorbereitet: <strong>${currentSelectedCount}</strong> von ${config.cantripsMax}`;
    } else {
      counterSpan.innerHTML = `Vorbereitet: <strong>${currentSelectedCount}</strong> | Pool-Gesamt: <strong>${currentPrepared}</strong> von ${config.maxPreparedSpells}`;
    }

    header.appendChild(title);
    header.appendChild(counterSpan);
    tierBox.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'spells-grid';

    if (spellsForLvl.length === 0) {
      grid.innerHTML = '<p class="info-text">Keine Zaubersprüche für diesen Grad in der Klassenliste.</p>';
    } else {
      spellsForLvl.forEach(spell => {
        const isSubclassSpell = subclassSpells.includes(spell.id);
        const isSelected = state.character.selectedSpells.includes(spell.id) || isSubclassSpell;
        const card = document.createElement('div');
        card.className = `spell-card ${isSelected ? 'selected' : ''} ${isSubclassSpell ? 'locked' : ''}`;
        
        let subclassBadgeHtml = '';
        if (isSubclassSpell) {
          const subclassObj = selectedClass.subclasses?.find(s => s.id === state.character.subclassId);
          const subName = subclassObj ? subclassObj.name : 'Unterklasse';
          subclassBadgeHtml = `<span class="badge-default" style="font-size:0.65rem; padding: 2px 5px; margin-left:5px; vertical-align:middle; background-color:var(--color-accent); color:black;">${subName}</span>`;
        }
        
        card.innerHTML = `
          <h5>${spell.name} <span class="badge-default" style="font-size:0.65rem; padding: 2px 5px; margin-left:5px; vertical-align:middle;">${spell.school}</span>${subclassBadgeHtml}</h5>
          <div class="spell-desc-short">${spell.details}</div>
        `;

        if (isSubclassSpell) {
          card.style.cursor = 'default';
        } else {
          card.addEventListener('click', () => {
            handleSpellToggle(spell, config);
          });
        }

        grid.appendChild(card);
      });
    }

    tierBox.appendChild(grid);
    container.appendChild(tierBox);
  }
}

function handleSpellToggle(spell, config) {
  const isSelected = state.character.selectedSpells.includes(spell.id);

  if (isSelected) {
    state.character.selectedSpells = state.character.selectedSpells.filter(id => id !== spell.id);
  } else {
    const activeSpells = state.character.selectedSpells.map(sid => db.getSpells().find(s => s.id === sid)).filter(Boolean);

    if (spell.level === 0) {
      const count = activeSpells.filter(s => s.level === 0).length;
      if (count >= config.cantripsMax) {
        alert(`Du kannst maximal ${config.cantripsMax} Zaubertricks (Grad 0) vorbereiten!`);
        return;
      }
    } else {
      const totalPrepared = activeSpells.filter(s => s.level > 0).length;
      if (totalPrepared >= config.maxPreparedSpells) {
        alert(`Du kannst maximal ${config.maxPreparedSpells} Zauber vorbereiten!`);
        return;
      }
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
    const nameMatch = (item.name || '').toLowerCase().includes(searchQuery);
    const detailsMatch = (item.details || '').toLowerCase().includes(searchQuery);
    const matchesSearch = nameMatch || detailsMatch;
    const matchesCat = activeCat === 'all' || item.category === activeCat;
    return matchesSearch && matchesCat;
  });

  if (filteredItems.length === 0) {
    container.innerHTML = '<div class="empty-inventory">Keine Gegenstände gefunden.</div>';
    return;
  }

  filteredItems.forEach(item => {
    const isProficient = isCharacterProficientWithItem(state.character, item);
    const card = document.createElement('div');
    card.className = `eq-catalog-card ${isProficient ? '' : 'not-proficient'}`;
    
    let detailsText = item.details || '';
    if (item.category === 'Waffe' && item.mastery) {
      detailsText = `[Waffenmeisterung: ${item.mastery}] ${detailsText}`;
    }

    const warningBadge = isProficient ? '' : `<span style="display:inline-block; background:#dc3545; color:white; border-radius:4px; padding:1px 6px; font-size:0.65rem; font-weight:700; margin-left:5px; vertical-align:middle;">Nicht geübt</span>`;

    card.innerHTML = `
      <div class="eq-info">
        <h5>${item.name || 'Unbekannt'} <span class="badge-default">${item.category || 'Gegenstand'}</span>${warningBadge}</h5>
        <p class="eq-desc">${detailsText}</p>
        <p class="eq-meta">${item.weight || 0} kg</p>
      </div>
      <button class="btn-add-eq" data-id="${item.id}" ${isProficient ? '' : 'disabled'}><i class="fa-solid ${isProficient ? 'fa-plus' : 'fa-ban'}"></i></button>
    `;

    if (isProficient) {
      card.querySelector('.btn-add-eq').addEventListener('click', (e) => {
        e.stopPropagation();
        addItemToInventory(item);
      });
    }

    container.appendChild(card);
  });
}

function addItemToInventory(item) {
  const existing = state.character.inventory.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    // Determine default equipped state
    let equipped = true;
    const nameLower = (item.name || '').toLowerCase();
    const isShield = item.armorType === 'shield' || item.id === 'shield' || nameLower.includes('schild') || nameLower.includes('shield');
    
    if (item.category === 'Rüstung' && !isShield) {
      // Check if we already have an armor
      const otherArmors = state.character.inventory.filter(i => {
        const iNameLower = (i.name || '').toLowerCase();
        const iIsShield = i.armorType === 'shield' || i.id === 'shield' || iNameLower.includes('schild') || iNameLower.includes('shield');
        return i.category === 'Rüstung' && !iIsShield;
      });

      if (otherArmors.length > 0) {
        // Helper to determine base AC
        const getArmorBaseAC = (itm) => {
          const id = itm.id || '';
          const name = (itm.name || '').toLowerCase();
          if (id.startsWith('padded_armor') || name.includes('gepolstert')) return 11;
          if (id.startsWith('studded_leather_armor') || name.includes('beschlagene')) return 12;
          if (id.startsWith('leather_armor') || name.includes('leder')) return 11;
          if (id.startsWith('hide_armor') || name.includes('fell')) return 12;
          if (id.startsWith('chain_shirt') || name.includes('kettenhemd')) return 13;
          if (id.startsWith('scale_mail') || name.includes('schuppen')) return 14;
          if (id.startsWith('breastplate') || name.includes('brustplatte')) return 14;
          if (id.startsWith('half_plate') || name.includes('plattenpanzer')) return 15;
          if (id.startsWith('ring_mail') || name.includes('ringpanzer')) return 14;
          if (id.startsWith('chain_mail') || name.includes('kettenpanzer')) return 16;
          if (id.startsWith('splint_armor') || name.includes('schienenpanzer')) return 17;
          if (id.startsWith('plate_armor') || name.includes('ritter') || name.includes('plate')) return 18;
          if (itm.armorType === 'light') return 11;
          if (itm.armorType === 'medium') return 13;
          if (itm.armorType === 'heavy') return 16;
          return 10;
        };

        const newBase = getArmorBaseAC(item);
        const newBonus = item.bonus || 0;
        const newTotalValue = newBase + newBonus;

        let bestExistingVal = -1;
        otherArmors.forEach(a => {
          if (a.equipped !== false) {
            const aBase = getArmorBaseAC(a);
            const aBonus = a.bonus || 0;
            const aVal = aBase + aBonus;
            if (aVal > bestExistingVal) {
              bestExistingVal = aVal;
            }
          }
        });

        if (newTotalValue > bestExistingVal) {
          // The new one is better! Equip new, unequip all others
          equipped = true;
          otherArmors.forEach(a => { a.equipped = false; });
        } else {
          // The existing one is better. Do not equip new.
          equipped = false;
        }
      }
    }

    const invItem = {
      id: item.id,
      name: item.name,
      category: item.category,
      weight: item.weight,
      details: item.details,
      weaponType: item.weaponType || '',
      armorType: item.armorType || '',
      bonus: item.bonus || 0,
      quantity: 1,
      equipped: equipped
    };
    if (item.mastery) {
      invItem.mastery = item.mastery;
    }
    state.character.inventory.push(invItem);
  }
  
  renderInventory();
  updateLivePreview();
}

function removeItemFromInventory(itemId) {
  state.character.inventory = state.character.inventory.filter(item => item.id !== itemId);
  renderInventory();
  updateLivePreview();
}

function applyStartingEquipment(category, option, subSelections = {}) {
  const isClass = category === 'class';
  
  // 1. Remove previous items of this category
  const previousItemsAdded = isClass ? state.character.startingClassGearItemsAdded : state.character.startingBgGearItemsAdded;
  if (previousItemsAdded && previousItemsAdded.length > 0) {
    previousItemsAdded.forEach(prev => {
      const invIndex = state.character.inventory.findIndex(i => i.id === prev.id);
      if (invIndex > -1) {
        const item = state.character.inventory[invIndex];
        item.quantity = (item.quantity || 1) - prev.quantity;
        if (item.quantity <= 0) {
          state.character.inventory.splice(invIndex, 1);
        }
      }
    });
  }
  
  // 2. Remove previous gold of this category
  const previousGoldAdded = isClass ? state.character.startingClassGoldAdded : state.character.startingBgGoldAdded;
  if (previousGoldAdded) {
    state.character.gold = Math.max(0, (state.character.gold || 0) - previousGoldAdded);
  }
  
  // Clear tracking variables
  if (isClass) {
    state.character.startingClassGearChoice = '';
    state.character.startingClassGearItemsAdded = [];
    state.character.startingClassGoldAdded = 0;
    state.character.startingClassChoiceSelections = subSelections;
  } else {
    state.character.startingBgGearChoice = '';
    state.character.startingBgGearItemsAdded = [];
    state.character.startingBgGoldAdded = 0;
    state.character.startingBgChoiceSelections = subSelections;
  }
  
  if (!option) {
    renderInventory();
    updateLivePreview();
    return;
  }
  
  // 3. Get equipment definition
  const allEq = db.getEquipment();
  let gearDef = null;
  if (isClass) {
    const classStartGear = db.getClassStartingEquipment();
    gearDef = classStartGear[state.character.classId] ? classStartGear[state.character.classId][option] : null;
  } else {
    const bgStartGear = db.getBackgroundStartingEquipment();
    gearDef = bgStartGear[state.character.backgroundId] ? bgStartGear[state.character.backgroundId][option] : null;
  }
  
  if (!gearDef) {
    renderInventory();
    updateLivePreview();
    return;
  }
  
  // 4. Add new gold
  const goldToAdd = gearDef.gold || 0;
  state.character.gold = (state.character.gold || 0) + goldToAdd;
  if (isClass) {
    state.character.startingClassGoldAdded = goldToAdd;
    state.character.startingClassGearChoice = option;
  } else {
    state.character.startingBgGoldAdded = goldToAdd;
    state.character.startingBgGearChoice = option;
  }
  
  // 5. Add new items
  const itemsToAdd = [];
  
  // Copy fixed items
  if (gearDef.items) {
    gearDef.items.forEach(itm => {
      itemsToAdd.push({ id: itm.id, quantity: itm.quantity });
    });
  }
  
  // Copy subSelections
  if (gearDef.choices && subSelections) {
    gearDef.choices.forEach(ch => {
      const selectedId = subSelections[ch.id];
      if (selectedId) {
        itemsToAdd.push({ id: selectedId, quantity: 1 });
      }
    });
  }
  
  const trackingAdded = [];
  itemsToAdd.forEach(itm => {
    const dbItem = allEq.find(i => i.id === itm.id);
    if (dbItem) {
      const existing = state.character.inventory.find(i => i.id === dbItem.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + itm.quantity;
      } else {
        let equipped = true;
        const nameLower = (dbItem.name || '').toLowerCase();
        const isShield = dbItem.armorType === 'shield' || dbItem.id === 'shield' || nameLower.includes('schild') || nameLower.includes('shield');
        
        if (dbItem.category === 'Rüstung' && !isShield) {
          const otherArmors = state.character.inventory.filter(i => {
            const iNameLower = (i.name || '').toLowerCase();
            const iIsShield = i.armorType === 'shield' || i.id === 'shield' || iNameLower.includes('schild') || iNameLower.includes('shield');
            return i.category === 'Rüstung' && !iIsShield;
          });
          if (otherArmors.length > 0) {
            equipped = false;
          }
        }
        
        const invItem = {
          id: dbItem.id,
          name: dbItem.name,
          category: dbItem.category,
          weight: dbItem.weight,
          details: dbItem.details,
          weaponType: dbItem.weaponType || '',
          armorType: dbItem.armorType || '',
          bonus: dbItem.bonus || 0,
          quantity: itm.quantity,
          equipped: equipped
        };
        if (dbItem.mastery) {
          invItem.mastery = dbItem.mastery;
        }
        state.character.inventory.push(invItem);
      }
      trackingAdded.push({ id: dbItem.id, quantity: itm.quantity });
    }
  });
  
  if (isClass) {
    state.character.startingClassGearItemsAdded = trackingAdded;
  } else {
    state.character.startingBgGearItemsAdded = trackingAdded;
  }
  
  renderInventory();
  updateLivePreview();
}

function renderStartingEquipmentSelectors() {
  const container = document.getElementById('starting-equipment-selectors');
  if (!container) return;

  const classId = state.character.classId;
  const backgroundId = state.character.backgroundId;

  if (!classId && !backgroundId) {
    container.innerHTML = `
      <div style="text-align: center; padding: 10px; color: var(--color-text-muted);">
        <i class="fa-solid fa-circle-info"></i> Bitte wähle zuerst eine Klasse und eine Herkunft aus (Schritt 1 & 2), um die Startausrüstungsoptionen zu sehen.
      </div>
    `;
    return;
  }

  const allEq = db.getEquipment();
  const classStartGear = db.getClassStartingEquipment();
  const bgStartGear = db.getBackgroundStartingEquipment();

  const classDef = classStartGear[classId];
  const bgDef = bgStartGear[backgroundId];

  let html = `
    <h4 style="margin-top: 0; color: var(--color-text-bright); border-bottom: 1px solid var(--color-border); padding-bottom: 8px; margin-bottom: 15px;">
      <i class="fa-solid fa-gift" style="color: var(--color-accent);"></i> Startausrüstung (D&D 2024 Regeln)
    </h4>
    <div class="starting-gear-grid">
  `;

  // --- CLASS SECTION ---
  html += `<div class="starting-gear-section">`;
  if (classId && classDef) {
    const className = db.getClasses().find(c => c.id === classId)?.name || classId;
    html += `
      <h4><i class="fa-solid fa-shield-halved"></i> Klasse: ${className}</h4>
      <div class="starting-gear-cards">
    `;
    for (const optKey of Object.keys(classDef)) {
      const opt = classDef[optKey];
      const isActive = state.character.startingClassGearChoice === optKey;
      html += `
        <div class="starting-gear-card ${isActive ? 'active' : ''}" data-cat="class" data-opt="${optKey}">
          <div class="starting-gear-card-header">
            <span class="starting-gear-card-title">Option ${optKey}</span>
            <span class="starting-gear-card-badge">${opt.gold > 0 ? '+' + opt.gold + ' GM' : 'Kein Gold'}</span>
          </div>
          <div class="starting-gear-card-desc">${opt.description}</div>
      `;
      if (isActive && opt.choices) {
        html += `<div class="starting-gear-choice-selects" onclick="event.stopPropagation();">`;
        opt.choices.forEach(ch => {
          html += `
            <div class="form-group" style="margin-bottom: 0;">
              <label>${ch.name}</label>
              <select class="starting-gear-subselect" data-choice-id="${ch.id}" data-cat="class">
          `;
          ch.options.forEach(optId => {
            const itemObj = allEq.find(i => i.id === optId);
            const itemName = itemObj ? itemObj.name : optId;
            const isSel = state.character.startingClassChoiceSelections[ch.id] === optId;
            html += `<option value="${optId}" ${isSel ? 'selected' : ''}>${itemName}</option>`;
          });
          html += `
              </select>
            </div>
          `;
        });
        html += `</div>`;
      }
      html += `</div>`;
    }
    html += `</div>`;
  } else {
    html += `
      <h4><i class="fa-solid fa-shield-halved"></i> Klasse</h4>
      <div style="padding: 15px; text-align: center; color: var(--color-text-muted); background-color: var(--color-bg-darker); border: 1px dashed var(--color-border); border-radius: var(--border-radius);">
        Keine Klasse gewählt.
      </div>
    `;
  }
  html += `</div>`;

  // --- BACKGROUND SECTION ---
  html += `<div class="starting-gear-section">`;
  if (backgroundId && bgDef) {
    const bgName = db.getBackgrounds().find(bg => bg.id === backgroundId)?.name || backgroundId;
    html += `
      <h4><i class="fa-solid fa-compass"></i> Herkunft: ${bgName}</h4>
      <div class="starting-gear-cards">
    `;
    for (const optKey of Object.keys(bgDef)) {
      const opt = bgDef[optKey];
      const isActive = state.character.startingBgGearChoice === optKey;
      html += `
        <div class="starting-gear-card ${isActive ? 'active' : ''}" data-cat="bg" data-opt="${optKey}">
          <div class="starting-gear-card-header">
            <span class="starting-gear-card-title">Option ${optKey}</span>
            <span class="starting-gear-card-badge">${opt.gold > 0 ? '+' + opt.gold + ' GM' : 'Kein Gold'}</span>
          </div>
          <div class="starting-gear-card-desc">${opt.description}</div>
      `;
      if (isActive && opt.choices) {
        html += `<div class="starting-gear-choice-selects" onclick="event.stopPropagation();">`;
        opt.choices.forEach(ch => {
          html += `
            <div class="form-group" style="margin-bottom: 0;">
              <label>${ch.name}</label>
              <select class="starting-gear-subselect" data-choice-id="${ch.id}" data-cat="bg">
          `;
          ch.options.forEach(optId => {
            const itemObj = allEq.find(i => i.id === optId);
            const itemName = itemObj ? itemObj.name : optId;
            const isSel = state.character.startingBgChoiceSelections[ch.id] === optId;
            html += `<option value="${optId}" ${isSel ? 'selected' : ''}>${itemName}</option>`;
          });
          html += `
              </select>
            </div>
          `;
        });
        html += `</div>`;
      }
      html += `</div>`;
    }
    html += `</div>`;
  } else {
    html += `
      <h4><i class="fa-solid fa-compass"></i> Herkunft</h4>
      <div style="padding: 15px; text-align: center; color: var(--color-text-muted); background-color: var(--color-bg-darker); border: 1px dashed var(--color-border); border-radius: var(--border-radius);">
        Keine Herkunft gewählt.
      </div>
    `;
  }
  html += `</div>`;

  html += `
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll('.starting-gear-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-cat');
      const opt = card.getAttribute('data-opt');
      const isClass = cat === 'class';
      
      const def = isClass ? classDef[opt] : bgDef[opt];
      const selections = {};
      if (def && def.choices) {
        def.choices.forEach(ch => {
          selections[ch.id] = ch.options[0];
        });
      }
      
      applyStartingEquipment(cat, opt, selections);
      renderStartingEquipmentSelectors();
    });
  });

  container.querySelectorAll('.starting-gear-subselect').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const cat = sel.getAttribute('data-cat');
      const choiceId = sel.getAttribute('data-choice-id');
      const val = e.target.value;
      const isClass = cat === 'class';
      
      if (isClass) {
        const selections = { ...state.character.startingClassChoiceSelections, [choiceId]: val };
        applyStartingEquipment('class', state.character.startingClassGearChoice, selections);
      } else {
        const selections = { ...state.character.startingBgChoiceSelections, [choiceId]: val };
        applyStartingEquipment('bg', state.character.startingBgGearChoice, selections);
      }
      renderStartingEquipmentSelectors();
    });
  });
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

    let detailsHtml = item.details;
    if (item.category === 'Waffe' && item.mastery) {
      detailsHtml = `[Waffenmeisterung: ${item.mastery}] ${detailsHtml}`;
    }

    const card = document.createElement('div');
    card.className = 'inventory-card';
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong> x${item.quantity}
        <div style="font-size: 0.75rem; color: var(--color-text-muted);">${detailsHtml}</div>
      </div>
      <div style="display:flex; align-items:center; gap: 15px;">
        <span style="font-size:0.85rem; color:var(--color-accent);">${itemWeight} kg</span>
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

function renderEquipManager() {
  const container = document.getElementById('equip-manager-container');
  if (!container) return;

  // Filter weapons, armor, and shields from inventory
  const items = state.character.inventory.filter(item => item.category === 'Waffe' || item.category === 'Rüstung');
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = '<div class="empty-inventory" style="grid-column: 1 / -1; text-align: center; color: var(--color-text-muted);">Keine Waffen oder Rüstungen im Inventar zum Ausrüsten.</div>';
    return;
  }

  items.forEach(item => {
    // Determine equipped state (default to true if not explicitly false)
    if (item.equipped === undefined) {
      item.equipped = true;
    }

    const card = document.createElement('div');
    card.className = `equip-checkbox-card ${item.equipped ? 'selected' : ''}`;
    
    card.innerHTML = `
      <input type="checkbox" data-id="${item.id}" ${item.equipped ? 'checked' : ''}>
      <div class="equip-info">
        <strong style="color: var(--color-text-bright);">${item.name}</strong>
        <span style="font-size: 0.75rem; color: var(--color-text-muted);">${item.details || ''}</span>
      </div>
      <div class="equip-badge badge-default">${item.category}</div>
    `;

    // Click handler to toggle equipped state
    card.addEventListener('click', (e) => {
      const checkbox = card.querySelector('input[type="checkbox"]');
      if (e.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });

    card.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
      const isChecked = e.target.checked;
      
      // If it is an armor (non-shield), we must unequip all other armors!
      const nameLower = (item.name || '').toLowerCase();
      const isShield = item.armorType === 'shield' || item.id === 'shield' || nameLower.includes('schild') || nameLower.includes('shield');
      if (item.category === 'Rüstung' && !isShield && isChecked) {
        state.character.inventory.forEach(invItem => {
          const invNameLower = (invItem.name || '').toLowerCase();
          const invIsShield = invItem.armorType === 'shield' || invItem.id === 'shield' || invNameLower.includes('schild') || invNameLower.includes('shield');
          if (invItem.category === 'Rüstung' && !invIsShield && invItem.id !== item.id) {
            invItem.equipped = false;
          }
        });
      }

      item.equipped = isChecked;
      
      // Re-render and update live preview
      renderEquipManager();
      updateLivePreview();
    });

    container.appendChild(card);
  });
}

// --- LIVE PREVIEW SIDEBAR UPDATES ---
function updateLivePreview() {
  cleanupSpells(state.character);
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
  const hpVal = calculateHP(cls, totalStats.con, state.character.level, bg, race, state.character.feats);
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
      li.innerHTML = `<strong>${skill.name}</strong> (${ABILITY_ABBREVIATIONS[skill.ability.toLowerCase()] || skill.ability.toUpperCase()}) <span style="float:right;">${getModSign(totalSkillMod)}</span>`;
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
            page: spell.page,
            origin: `${originName}${lvlText} (Attribut: ${ABILITY_ABBREVIATIONS[ability.toLowerCase()] || ability.toUpperCase()})`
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
          page: spell.page,
          origin: cls ? cls.name : 'Klasse'
        });
      }
    });
  }

  // Subclass-granted spells
  if (cls && state.character.subclassId) {
    const subclassSpells = getSubclassSpells(state.character.classId, state.character.subclassId, state.character.level);
    const subclassObj = cls.subclasses?.find(s => s.id === state.character.subclassId);
    const originName = subclassObj ? `Unterklasse: ${subclassObj.name}` : 'Unterklasse';
    const defaultAbility = cls.spellcastingAbility || 'cha';
    const abilityAbbr = ABILITY_ABBREVIATIONS[defaultAbility.toLowerCase()] || defaultAbility.toUpperCase();
    subclassSpells.forEach(sid => {
      if (spellsToShow.some(s => s.name && db.getSpells().find(sp => sp.id === sid)?.name === s.name)) return;
      const spell = db.getSpells().find(s => s.id === sid);
      if (spell) {
        spellsToShow.push({
          name: spell.name,
          level: spell.level,
          page: spell.page,
          origin: `${originName} (Attribut: ${abilityAbbr})`
        });
      }
    });
  }

  // Feat-granted spells
  if (state.character.feats) {
    state.character.feats.forEach(f => {
      if (!f.featId) return;
      const featObj = db.getFeats().find(ft => ft.id === f.featId);
      if (!featObj) return;

      const defaultAbility = f.chosenAbility || 'cha';

      const addFeatSpell = (spellId, abilityKey) => {
        if (!spellId) return;
        const spell = db.getSpells().find(s => s.id === spellId);
        if (spell) {
          spellsToShow.push({
            name: spell.name,
            level: spell.level,
            page: spell.page,
            origin: `Talent: ${featObj.name} (Attribut: ${ABILITY_ABBREVIATIONS[abilityKey.toLowerCase()] || abilityKey.toUpperCase()})`
          });
        }
      };

      if (f.featId === 'shadow_touched') {
        addFeatSpell('unsichtbarkeit', defaultAbility);
        if (f.chosenSpellId) addFeatSpell(f.chosenSpellId, defaultAbility);
      } else if (f.featId === 'fey_touched') {
        addFeatSpell('nebelschritt', defaultAbility);
        if (f.chosenSpellId) addFeatSpell(f.chosenSpellId, defaultAbility);
      } else if (f.featId === 'telekinetic') {
        addFeatSpell('magierhand', defaultAbility);
      } else if (f.featId === 'telepathic') {
        addFeatSpell('gedanken_wahrnehmen', defaultAbility);
      } else if (f.featId === 'magic_initiate') {
        const ability = f.chosenAbility || 'cha';
        if (f.chosenSpellId1) addFeatSpell(f.chosenSpellId1, ability);
        if (f.chosenSpellId2) addFeatSpell(f.chosenSpellId2, ability);
        if (f.chosenSpellId3) addFeatSpell(f.chosenSpellId3, ability);
      } else if (f.featId === 'ritual_caster') {
        if (f.chosenRitualSpellIds) {
          f.chosenRitualSpellIds.forEach(rsId => {
            addFeatSpell(rsId, defaultAbility);
          });
        }
      }
    });
  }

  if (spellsToShow.length === 0) {
    dom.prevSpellsList.innerHTML = '<li class="empty-list-text">Keine Zaubersprüche erlernt</li>';
  } else {
    spellsToShow.sort((a, b) => {
      if (a.level !== b.level) {
        return a.level - b.level;
      }
      return (a.name || '').localeCompare(b.name || '', 'de');
    });
    spellsToShow.forEach(item => {
      const li = document.createElement('li');
      const lvlText = item.level === 0 ? 'Trick' : `Grad ${item.level}`;
      const pageText = item.page ? ` (S. ${item.page})` : '';
      li.innerHTML = `<strong>${item.name}</strong>${pageText} <span style="font-size:0.7rem; color:var(--color-accent)">(${lvlText})</span> <span style="font-size:0.75rem; color:var(--color-text-muted);">(${item.origin})</span>`;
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

  // Add Feats from character feats array
  if (state.character.feats && state.character.feats.length > 0) {
    state.character.feats.forEach(f => {
      if (!f.featId) return;
      const feat = db.getFeats().find(item => item.id === f.featId);
      if (feat) {
        if (feat.category === 'Kampfstil' || f.slotId === 'fighting_style') {
          // Skip fighting styles here, they are grouped under class features
          return;
        }
        let details = feat.description;
        if (feat.statIncrease) {
          if (feat.statIncrease === 'asi') {
            const ab1 = f.chosenAbility1 ? (ABILITY_ABBREVIATIONS[f.chosenAbility1.toLowerCase()] || f.chosenAbility1.toUpperCase()) : '';
            const ab2 = f.chosenAbility2 ? (ABILITY_ABBREVIATIONS[f.chosenAbility2.toLowerCase()] || f.chosenAbility2.toUpperCase()) : '';
            const bonusText = ab2 ? `(+1 ${ab1}, +1 ${ab2})` : `(+2 ${ab1})`;
            details = `[${bonusText}] ${details}`;
          } else if (f.chosenAbility) {
            details = `[(+1 ${ABILITY_ABBREVIATIONS[f.chosenAbility.toLowerCase()] || f.chosenAbility.toUpperCase()})] ${details}`;
          }
        }
        features.push({ origin: f.source || 'Talent', name: feat.name, desc: details });
      }
    });
  } else if (bg && bg.featName) {
    // Fallback for old characters
    features.push({ origin: `Hintergrund: ${bg.name}`, name: bg.featName, desc: bg.featDesc });
  }



  if (cls && cls.features) {
    cls.features.forEach(f => {
      if (state.character.level >= f.level) {
        features.push({ origin: `${cls.name} Lvl ${f.level}`, name: f.name, desc: enhanceFeatureDescriptionWithChoices(f.name, f.description, state.character) });
      }
    });
  }

  if (cls && state.character.level >= 3 && state.character.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === state.character.subclassId);
    if (subclassObj && subclassObj.features) {
      subclassObj.features.forEach(f => {
        const fLvl = f.level || 3;
        if (state.character.level >= fLvl) {
          features.push({ origin: `Unterklasse: ${subclassObj.name} Lvl ${fLvl}`, name: f.name, desc: enhanceFeatureDescriptionWithChoices(f.name, f.description, state.character) });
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
      let text = `${item.name} (x${item.quantity})`;
      if (item.category === 'Waffe' && item.mastery) {
        text += ` [${item.mastery}]`;
      }
      li.innerText = text;
      dom.prevItemsList.appendChild(li);
    });
  }

  // Proficiencies preview
  const prevProfsList = document.getElementById('prev-proficiencies-list');
  if (prevProfsList) {
    prevProfsList.innerHTML = '';
    const armorProfs = getCharacterArmorProficiencies(state.character);
    const weaponProfs = getCharacterWeaponProficiencies(state.character);
    
    if (armorProfs.length === 0 && weaponProfs.length === 0) {
      prevProfsList.innerHTML = '<li class="empty-list-text">Keine Vertrautheiten</li>';
    } else {
      if (armorProfs.length > 0) {
        const li = document.createElement('li');
        li.innerHTML = `<strong>Rüstung:</strong> ${armorProfs.join(', ')}`;
        prevProfsList.appendChild(li);
      }
      if (weaponProfs.length > 0) {
        const li = document.createElement('li');
        li.innerHTML = `<strong>Waffen:</strong> ${weaponProfs.join(', ')}`;
        prevProfsList.appendChild(li);
      }
    }
  }

  // Languages preview
  const prevLangsList = document.getElementById('prev-languages-list');
  if (prevLangsList) {
    prevLangsList.innerHTML = '';
    const chosenLangs = state.character.chosenLanguages || [];
    const allLangs = ['Gemeinsprache', ...chosenLangs];
    if (features.some(f => f.name === 'Druidisch') && !allLangs.includes('Druidisch')) {
      allLangs.push('Druidisch');
    }
    if (features.some(f => f.name === 'Diebessprache') && !allLangs.includes('Diebessprache')) {
      allLangs.push('Diebessprache');
    }
    allLangs.forEach(lang => {
      const li = document.createElement('li');
      li.innerText = lang;
      prevLangsList.appendChild(li);
    });
  }
}

// --- D&D FORMULAS HELPERS ---
function getCharacterArmorProficiencies(char) {
  if (!char || !char.classId) return [];
  const cls = db.getClasses().find(c => c.id === char.classId);
  if (!cls) return [];
  
  let profs = [...(cls.armorProficiencies || [])];
  
  // Subclass College of Valor (wagemut) for Bard level >= 3
  if (char.classId === 'bard' && (char.level || 1) >= 3 && char.subclassId === 'wagemut') {
    if (!profs.includes('Mittelschwere Rüstung')) profs.push('Mittelschwere Rüstung');
    if (!profs.includes('Schilde')) profs.push('Schilde');
  }
  
  // Feats
  if (char.feats) {
    char.feats.forEach(f => {
      if (f.featId === 'lightly_armored') {
        if (!profs.includes('Leichte Rüstung')) profs.push('Leichte Rüstung');
        if (!profs.includes('Schilde')) profs.push('Schilde');
      }
      if (f.featId === 'moderately_armored') {
        if (!profs.includes('Mittelschwere Rüstung')) profs.push('Mittelschwere Rüstung');
        if (!profs.includes('Schilde')) profs.push('Schilde');
      }
      if (f.featId === 'heavily_armored') {
        if (!profs.includes('Schwere Rüstung')) profs.push('Schwere Rüstung');
      }
    });
  }
  
  // Clean up 'Keine Rüstung' if any real armor proficiencies were granted
  if (profs.length > 1 && profs.includes('Keine Rüstung')) {
    profs = profs.filter(p => p !== 'Keine Rüstung');
  }
  
  return profs;
}

function getCharacterWeaponProficiencies(char) {
  if (!char || !char.classId) return [];
  const cls = db.getClasses().find(c => c.id === char.classId);
  if (!cls) return [];
  
  let profs = [...(cls.weaponProficiencies || [])];
  
  // Subclass College of Valor (wagemut) for Bard level >= 3
  if (char.classId === 'bard' && (char.level || 1) >= 3 && char.subclassId === 'wagemut') {
    if (!profs.includes('Kriegswaffen')) profs.push('Kriegswaffen');
  }
  
  // Feats
  if (char.feats) {
    char.feats.forEach(f => {
      if (f.featId === 'weapon_master_general') {
        if (!profs.includes('Kriegswaffen')) profs.push('Kriegswaffen');
      }
    });
  }
  
  return profs;
}

function isCharacterProficientWithItem(char, item) {
  if (!item) return true;
  if (!char || !char.classId) return true;
  
  const armorProfs = getCharacterArmorProficiencies(char);
  const weaponProfs = getCharacterWeaponProficiencies(char);
  
  if (item.category === 'Waffe') {
    // If character is proficient with all martial weapons, they are also proficient with simple weapons
    const hasMartial = weaponProfs.includes('Kriegswaffen');
    const hasSimple = weaponProfs.includes('Einfache Waffen');
    
    if (hasMartial) {
      return true;
    }
    
    if (item.weaponType === 'simple' && hasSimple) {
      return true;
    }
    
    if (item.weaponType === 'martial' && hasMartial) {
      return true;
    }
    
    // Check specific name matches (for backward compatibility / legacy list)
    if (weaponProfs.includes(item.name)) {
      return true;
    }
    
    // D&D 2024 Monks: Simple Weapons & Martial weapons with Light property
    if (char.classId === 'monk') {
      const isSimple = item.weaponType === 'simple';
      const isMartial = item.weaponType === 'martial';
      const isLight = (item.details || '').toLowerCase().includes('leicht');
      if (isSimple || (isMartial && isLight)) {
        return true;
      }
    }
    
    // D&D 2024 Rogues: Simple Weapons & Martial weapons with Finesse or Light
    if (char.classId === 'rogue') {
      const isSimple = item.weaponType === 'simple';
      const isMartial = item.weaponType === 'martial';
      const isFinesse = (item.details || '').toLowerCase().includes('finesse');
      const isLight = (item.details || '').toLowerCase().includes('leicht');
      if (isSimple || (isMartial && (isFinesse || isLight))) {
        return true;
      }
    }
    
    return false;
  }
  
  if (item.category === 'Rüstung') {
    // Check shields
    const isShield = item.armorType === 'shield' || item.id === 'shield' || item.name.toLowerCase().includes('schild');
    if (isShield) {
      return armorProfs.includes('Schilde');
    }
    
    // Check armor types
    if (item.armorType === 'light' && armorProfs.includes('Leichte Rüstung')) {
      return true;
    }
    if (item.armorType === 'medium' && armorProfs.includes('Mittelschwere Rüstung')) {
      return true;
    }
    if (item.armorType === 'heavy' && armorProfs.includes('Schwere Rüstung')) {
      return true;
    }
    
    // Specific name match
    if (armorProfs.includes(item.name)) {
      return true;
    }
    
    return false;
  }
  
  return true;
}

function calculateTotalStats(char) {
  const choice = char.backgroundBonusChoice || { mode: 'two_one' };
  const mode = choice.mode || 'two_one';
  const total = {};
  
  Object.keys(char.baseStats).forEach(stat => {
    const base = parseInt(char.baseStats[stat]) || 0;
    let bonus = 0;
    
    if (mode === 'three_ones') {
      if (choice.plusOneA === stat) bonus += 1;
      if (choice.plusOneB === stat) bonus += 1;
      if (choice.plusOneC === stat) bonus += 1;
    } else {
      if (choice.plusTwo === stat) bonus = 2;
      else if (choice.plusOne === stat) bonus = 1;
    }
    
    total[stat] = base + bonus;
  });

  // Add Feat/Talent bonuses
  if (char.feats && char.feats.length > 0) {
    char.feats.forEach(f => {
      if (!f.featId) return;
      const feat = db.getFeats().find(item => item.id === f.featId);
      if (!feat) return;

      if (feat.statIncrease === 'asi') {
        if (f.chosenAbility1) {
          if (f.chosenAbility2) {
            total[f.chosenAbility1] = (total[f.chosenAbility1] || 0) + 1;
            total[f.chosenAbility2] = (total[f.chosenAbility2] || 0) + 1;
          } else {
            total[f.chosenAbility1] = (total[f.chosenAbility1] || 0) + 2;
          }
        }
      } else if (feat.statIncrease) {
        const statToInc = f.chosenAbility;
        if (statToInc && total[statToInc] !== undefined) {
          total[statToInc] += 1;
        }
      }
    });
  }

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

function calculateHP(classObj, conVal, level, backgroundObj, raceObj, feats = null) {
  const conMod = calculateMod(conVal);
  if (!classObj) return 8 + conMod;
  
  const hitDie = classObj.hitDie;
  const avgRoll = Math.floor(hitDie / 2) + 1;
  let hpTotal = hitDie + conMod + (level - 1) * (avgRoll + conMod);
  
  // Check if character has the Tough (Zäh) feat (either background, human bonus, or level-up)
  let hasToughFeat = false;
  const featsList = feats || (state && state.character && state.character.feats);
  if (featsList && featsList.length > 0) {
    hasToughFeat = featsList.some(f => f.featId === 'tough');
  } else if (backgroundObj && backgroundObj.featName && (backgroundObj.featName.toLowerCase().includes('tough') || backgroundObj.featName.toLowerCase().includes('zäh'))) {
    hasToughFeat = true;
  }
  
  if (hasToughFeat) {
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
  let maxShieldBonus = 0;

  if (inventory && inventory.length > 0) {
    inventory.forEach(item => {
      if (item.equipped === false) return;
      if (item.category === 'Rüstung') {
        const id = item.id || '';
        const name = (item.name || '').toLowerCase();
        
        // Check if shield
        if (item.armorType === 'shield' || id.startsWith('shield') || name.includes('schild') || name.includes('shield')) {
          hasShield = true;
          const bonus = item.bonus || parseInt((name.match(/\+(\d+)/) || [0,0])[1]) || 0;
          if (bonus > maxShieldBonus) {
            maxShieldBonus = bonus;
          }
          return;
        }

        let base = 10;
        let maxDex = null;
        let matched = false;

        // Exact match or prefix match for standard armors and their generated magic versions
        if (id.startsWith('padded_armor') || name.includes('gepolstert')) {
          base = 11; maxDex = null; matched = true;
        } else if (id.startsWith('studded_leather_armor') || name.includes('beschlagene')) {
          base = 12; maxDex = null; matched = true;
        } else if (id.startsWith('leather_armor') || name.includes('leder')) {
          base = 11; maxDex = null; matched = true;
        } else if (id.startsWith('hide_armor') || name.includes('fell')) {
          base = 12; maxDex = 2; matched = true;
        } else if (id.startsWith('chain_shirt') || name.includes('kettenhemd')) {
          base = 13; maxDex = 2; matched = true;
        } else if (id.startsWith('scale_mail') || name.includes('schuppen')) {
          base = 14; maxDex = 2; matched = true;
        } else if (id.startsWith('breastplate') || name.includes('brustplatte')) {
          base = 14; maxDex = 2; matched = true;
        } else if (id.startsWith('half_plate') || name.includes('plattenpanzer')) {
          base = 15; maxDex = 2; matched = true;
        } else if (id.startsWith('ring_mail') || name.includes('ringpanzer')) {
          base = 14; maxDex = 0; matched = true;
        } else if (id.startsWith('chain_mail') || name.includes('kettenpanzer')) {
          base = 16; maxDex = 0; matched = true;
        } else if (id.startsWith('splint_armor') || name.includes('schienenpanzer')) {
          base = 17; maxDex = 0; matched = true;
        } else if (id.startsWith('plate_armor') || name.includes('ritter') || name.includes('plate')) {
          base = 18; maxDex = 0; matched = true;
        }

        if (!matched) {
          // Fallback for custom armors without predefined IDs
          if (item.armorType === 'light') {
            base = 11; maxDex = null;
          } else if (item.armorType === 'medium') {
            base = 13; maxDex = 2;
          } else if (item.armorType === 'heavy') {
            base = 16; maxDex = 0;
          } else {
            // Last fallback: parse RK from details or name
            const rkMatch = (item.details || '').match(/(?:RK\s*=\s*|RK\s*\+\s*)(\d+)/i);
            if (rkMatch) {
              base = parseInt(rkMatch[1]);
            }
          }
        }

        const bonus = item.bonus || parseInt((name.match(/\+(\d+)/) || [0,0])[1]) || 0;
        const effectiveDex = maxDex === null ? dexMod : Math.min(maxDex, dexMod);
        const currentAC = base + effectiveDex + bonus;
        if (currentAC > armorAC) {
          armorAC = currentAC;
        }
      }
    });
  }

  if (hasShield) {
    armorAC += 2 + maxShieldBonus;
  }
  return armorAC;
}


// --- FILE EXPORTS & PRINT PDF LAYOUT GENERATOR ---
function exportCharacterJson() {
  if (state.wizardStep === 6) {
    state.character.name = dom.charName.value.trim() || 'Held';
    if (dom.charPlayer) state.character.playerName = dom.charPlayer.value.trim();
    state.character.level = parseInt(dom.charLevel.value) || 1;
    state.character.alignment = dom.charAlignment.value;
    state.character.background = dom.charBackground.value;
    state.character.appearance = dom.charAppearance.value;
    state.character.backstory = dom.charBackstory.value;
    state.character.gender = dom.charGender.value;
    state.character.height = dom.charHeight.value;
    state.character.chosenLanguages = [
      dom.charLang1 ? dom.charLang1.value : '',
      dom.charLang2 ? dom.charLang2.value : ''
    ].filter(Boolean);
  }

  if (!state.character.name) {
    state.character.name = dom.charName.value.trim() || 'D&D_Held';
  }

  const cls = db.getClasses().find(c => c.id === state.character.classId);
  const hitDie = cls ? cls.hitDie : 8;
  state.character.hitDice = `${state.character.level || 1}W${hitDie}`;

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
  if (dom.charPlayer) state.character.playerName = dom.charPlayer.value.trim();
  state.character.level = parseInt(dom.charLevel.value) || 1;
  state.character.alignment = dom.charAlignment.value;
  state.character.background = dom.charBackground.value;
  state.character.appearance = dom.charAppearance.value;
  state.character.backstory = dom.charBackstory.value;
  state.character.gender = dom.charGender.value;
  state.character.height = dom.charHeight.value;
  state.character.chosenLanguages = [
    dom.charLang1 ? dom.charLang1.value : '',
    dom.charLang2 ? dom.charLang2.value : ''
  ].filter(Boolean);

  const cls = db.getClasses().find(c => c.id === state.character.classId);
  const hitDie = cls ? cls.hitDie : 8;
  state.character.hitDice = `${state.character.level || 1}W${hitDie}`;

  db.saveCharacter(state.character);
  alert(`Charakter "${state.character.name}" erfolgreich im Tresor gespeichert!`);
  switchTab('tab-library');
}

function prepareAndPrintPdf() {
  const printSheet = document.getElementById('print-character-sheet');
  if (!printSheet) return;

  if (state.wizardStep === 6) {
    state.character.name = dom.charName.value.trim() || 'Held';
    if (dom.charPlayer) state.character.playerName = dom.charPlayer.value.trim();
    state.character.level = parseInt(dom.charLevel.value) || 1;
    state.character.alignment = dom.charAlignment.value;
    state.character.background = dom.charBackground.value;
    state.character.appearance = dom.charAppearance.value;
    state.character.backstory = dom.charBackstory.value;
    state.character.gender = dom.charGender.value;
    state.character.height = dom.charHeight.value;
    state.character.chosenLanguages = [
      dom.charLang1 ? dom.charLang1.value : '',
      dom.charLang2 ? dom.charLang2.value : ''
    ].filter(Boolean);
  }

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

  const armorProfs = getCharacterArmorProficiencies(char);
  const weaponProfs = getCharacterWeaponProficiencies(char);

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
  
  const chosenLangs = char.chosenLanguages || [];
  const allLangs = ['Gemeinsprache', ...chosenLangs];
  if (cls && cls.features) {
    cls.features.forEach(f => {
      if (char.level >= f.level) {
        if (f.name === 'Druidisch' && !allLangs.includes('Druidisch')) allLangs.push('Druidisch');
        if (f.name === 'Diebessprache' && !allLangs.includes('Diebessprache')) allLangs.push('Diebessprache');
      }
    });
  }
  appearanceDetails += `Sprachen: ${allLangs.join(', ')}\n`;

  if (char.appearance) {
    appearanceDetails += char.appearance;
  } else if (!char.gender && !char.height && chosenLangs.length === 0) {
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
        <span class="print-row-lbl">${info.name} <span class="print-row-lbl-sub">(${ABILITY_ABBREVIATIONS[info.ability.toLowerCase()] || info.ability.toUpperCase()})</span></span>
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
  if (char.feats && char.feats.length > 0) {
    char.feats.forEach(f => {
      if (!f.featId) return;
      const feat = db.getFeats().find(item => item.id === f.featId);
      if (feat) {
        if (feat.category === 'Kampfstil' || f.slotId === 'fighting_style') {
          // Skip fighting styles here, they are grouped under class features
          return;
        }
        let details = feat.description;
        if (feat.statIncrease) {
          if (feat.statIncrease === 'asi') {
            const ab1 = f.chosenAbility1 ? f.chosenAbility1.toUpperCase() : '';
            const ab2 = f.chosenAbility2 ? f.chosenAbility2.toUpperCase() : '';
            const bonusText = ab2 ? `(+1 ${ab1}, +1 ${ab2})` : `(+2 ${ab1})`;
            details = `[${bonusText}] ${details}`;
          } else if (f.chosenAbility) {
            details = `[(+1 ${f.chosenAbility.toUpperCase()})] ${details}`;
          }
        }
        raceAndBgFeaturesHtml += `<li><strong>${feat.name} (${f.source || 'Talent'}):</strong> ${details}</li>`;
      }
    });
  } else if (bg.featName) {
    raceAndBgFeaturesHtml += `<li><strong>${bg.featName} (Hintergrund-Talent):</strong> ${bg.featDesc}</li>`;
  }

  let classFeaturesHtml = '';
  // Append fighting style feats to class features first
  if (char.feats && char.feats.length > 0) {
    char.feats.forEach(f => {
      if (!f.featId) return;
      const feat = db.getFeats().find(item => item.id === f.featId);
      if (feat && (feat.category === 'Kampfstil' || f.slotId === 'fighting_style')) {
        classFeaturesHtml += `<li><strong>${feat.name} (Kampfstil-Talent):</strong> ${feat.description}</li>`;
      }
    });
  }
  if (cls.features) {
    cls.features.forEach(f => {
      if (char.level >= f.level) {
        classFeaturesHtml += `<li><strong>${f.name} (Klasse Lvl ${f.level}):</strong> ${enhanceFeatureDescriptionWithChoices(f.name, f.description, char)}</li>`;
      }
    });
  }
  if (cls && char.level >= 3 && char.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
    if (subclassObj && subclassObj.features) {
      subclassObj.features.forEach(f => {
        const fLvl = f.level || 3;
        if (char.level >= fLvl) {
          classFeaturesHtml += `<li><strong>${f.name} (Unterklasse: ${subclassObj.name} Lvl ${fLvl}):</strong> ${enhanceFeatureDescriptionWithChoices(f.name, f.description, char)}</li>`;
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
            page: spell.page,
            origin: `Volkszauber: ${originName}${lvlText}, Attribut: ${ABILITY_ABBREVIATIONS[ability.toLowerCase()] || ability.toUpperCase()}`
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
          page: spell.page,
          origin: cls ? cls.name : 'Klasse'
        });
      }
    });
  }

  // Subclass-granted spells
  if (cls && char.subclassId) {
    const subclassSpells = getSubclassSpells(char.classId, char.subclassId, char.level);
    const subclassObj = cls.subclasses?.find(s => s.id === char.subclassId);
    const originName = subclassObj ? `Unterklasse: ${subclassObj.name}` : 'Unterklasse';
    const defaultAbility = cls.spellcastingAbility || 'cha';
    const abilityAbbr = ABILITY_ABBREVIATIONS[defaultAbility.toLowerCase()] || defaultAbility.toUpperCase();
    subclassSpells.forEach(sid => {
      if (spellsToShow.some(s => s.name && db.getSpells().find(sp => sp.id === sid)?.name === s.name)) return;
      const spell = db.getSpells().find(s => s.id === sid);
      if (spell) {
        spellsToShow.push({
          name: spell.name,
          level: spell.level,
          school: spell.school,
          details: spell.details,
          page: spell.page,
          origin: `${originName}, Attribut: ${abilityAbbr}`
        });
      }
    });
  }

  // Feat-granted spells
  if (char.feats) {
    char.feats.forEach(f => {
      if (!f.featId) return;
      const featObj = db.getFeats().find(ft => ft.id === f.featId);
      if (!featObj) return;

      const defaultAbility = f.chosenAbility || 'cha';

      const addFeatSpellPdf = (spellId, abilityKey) => {
        if (!spellId) return;
        const spell = db.getSpells().find(s => s.id === spellId);
        if (spell) {
          spellsToShow.push({
            name: spell.name,
            level: spell.level,
            school: spell.school,
            details: spell.details,
            page: spell.page,
            origin: `Talent: ${featObj.name}, Attribut: ${ABILITY_ABBREVIATIONS[abilityKey.toLowerCase()] || abilityKey.toUpperCase()}`
          });
        }
      };

      if (f.featId === 'shadow_touched') {
        addFeatSpellPdf('unsichtbarkeit', defaultAbility);
        if (f.chosenSpellId) addFeatSpellPdf(f.chosenSpellId, defaultAbility);
      } else if (f.featId === 'fey_touched') {
        addFeatSpellPdf('nebelschritt', defaultAbility);
        if (f.chosenSpellId) addFeatSpellPdf(f.chosenSpellId, defaultAbility);
      } else if (f.featId === 'telekinetic') {
        addFeatSpellPdf('magierhand', defaultAbility);
      } else if (f.featId === 'telepathic') {
        addFeatSpellPdf('gedanken_wahrnehmen', defaultAbility);
      } else if (f.featId === 'magic_initiate') {
        const ability = f.chosenAbility || 'cha';
        if (f.chosenSpellId1) addFeatSpellPdf(f.chosenSpellId1, ability);
        if (f.chosenSpellId2) addFeatSpellPdf(f.chosenSpellId2, ability);
        if (f.chosenSpellId3) addFeatSpellPdf(f.chosenSpellId3, ability);
      } else if (f.featId === 'ritual_caster') {
        if (f.chosenRitualSpellIds) {
          f.chosenRitualSpellIds.forEach(rsId => {
            addFeatSpellPdf(rsId, defaultAbility);
          });
        }
      }
    });
  }

  if (spellsToShow.length > 0) {
    spellsToShow.sort((a, b) => {
      if (a.level !== b.level) {
        return a.level - b.level;
      }
      return (a.name || '').localeCompare(b.name || '', 'de');
    });
    spellsToShow.forEach(item => {
      const lvlText = item.level === 0 ? 'Zaubertrick' : `Grad ${item.level}`;
      const detailsForPrint = (item.details || '').replace(/\n/g, '<br>');
      const pageText = item.page ? ` (S. ${item.page})` : '';
      spellsHtml += `<li><strong>${item.name}</strong>${pageText} (${lvlText}, ${item.school})<br><span style="font-weight: normal;">${detailsForPrint}</span> <span style="font-size: 0.85em; color: #555;">[${item.origin}]</span></li>`;
    });
  } else {
    spellsHtml = '<li>Keine Zaubersprüche bekannt</li>';
  }

  // Spellcasting stats calculation
  let spellcastingStatsHtml = '';
  let spellcastingAbility = null;

  // 1. Check class / subclass
  if (cls && cls.spellcastingAbility) {
    spellcastingAbility = cls.spellcastingAbility;
  }
  if (cls && char.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
    if (subclassObj && subclassObj.spellcastingAbility) {
      spellcastingAbility = subclassObj.spellcastingAbility;
    }
  }

  // 2. Fallback to race if class is not a spellcaster
  if (!spellcastingAbility && race && race.spellcastingAbility) {
    spellcastingAbility = race.spellcastingAbility;
  }
  if (!spellcastingAbility && subrace && subrace.spellcastingAbility) {
    spellcastingAbility = subrace.spellcastingAbility;
  }

  // 3. Fallback to first feat with chosenAbility
  if (!spellcastingAbility && char.feats) {
    const featWithAbility = char.feats.find(f => f.chosenAbility);
    if (featWithAbility) {
      spellcastingAbility = featWithAbility.chosenAbility;
    }
  }

  if (spellcastingAbility) {
    const abilityKey = spellcastingAbility.toLowerCase();
    const abilityName = abilitiesFull[abilityKey] || abilityKey.toUpperCase();
    const abilityAbbr = ABILITY_ABBREVIATIONS[abilityKey] || abilityKey.toUpperCase();
    const spellcastingMod = calculateMod(totalStats[abilityKey] || 10);
    const spellAttackBonus = profBonus + spellcastingMod;
    const spellSaveDC = 8 + profBonus + spellcastingMod;

    spellcastingStatsHtml = `
      <div class="print-spellcasting-stats" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 12px; border-bottom: 1px solid black; padding-bottom: 8px;">
        <div style="text-align: center; border: 1px solid black; border-radius: 4px; padding: 5px 2px; background-color: #f9f9f9;">
          <span style="font-size: 6pt; font-weight: bold; text-transform: uppercase; color: #555; display: block; margin-bottom: 2px;">Zauberattribut</span>
          <strong style="font-size: 11pt; color: black;">${abilityName} (${abilityAbbr})</strong>
        </div>
        <div style="text-align: center; border: 1px solid black; border-radius: 4px; padding: 5px 2px; background-color: #f9f9f9;">
          <span style="font-size: 6pt; font-weight: bold; text-transform: uppercase; color: #555; display: block; margin-bottom: 2px;">Zauberangriffsbonus</span>
          <strong style="font-size: 11pt; color: black;">${getModSign(spellAttackBonus)}</strong>
        </div>
        <div style="text-align: center; border: 1px solid black; border-radius: 4px; padding: 5px 2px; background-color: #f9f9f9;">
          <span style="font-size: 6pt; font-weight: bold; text-transform: uppercase; color: #555; display: block; margin-bottom: 2px;">Zauber-Rettungswurf-SG</span>
          <strong style="font-size: 11pt; color: black;">${spellSaveDC}</strong>
        </div>
      </div>
    `;
  }

  const spellcastingConfig = getClassSpellcastingConfig(char.classId, char.level, char.subclassId, char.classChoices);
  let spellcastingSlotsHtml = '';
  if (spellcastingConfig.isSpellcaster) {
    let slotsListHtml = '';
    for (let lvl = 1; lvl <= 9; lvl++) {
      const slots = spellcastingConfig.spellSlots[lvl];
      if (slots > 0) {
        let bubbles = '';
        for (let i = 0; i < slots; i++) {
          bubbles += `<input type="checkbox" class="print-spell-slot-checkbox" style="-webkit-appearance: none; appearance: none; display: inline-block; width: 14px; height: 14px; border: 1.5px solid black; border-radius: 50%; outline: none; margin: 0; background-color: white; cursor: pointer; vertical-align: middle; box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact;" />`;
        }
        slotsListHtml += `
          <div class="print-spell-slot-card" style="display: flex; align-items: center; justify-content: space-between; border: 1px solid black; padding: 4px 10px; border-radius: 4px; background-color: white; break-inside: avoid;">
            <strong style="font-size: 8.5pt; margin-right: 8px;">Grad ${lvl}:</strong>
            <span style="font-size: 8pt; color: #555; margin-right: auto;">${slots} ${slots === 1 ? 'Platz' : 'Plätze'}</span>
            <div style="display: flex; gap: 4px;">
              ${bubbles}
            </div>
          </div>
        `;
      }
    }

    if (slotsListHtml) {
      spellcastingSlotsHtml = `
        <div class="print-spell-slots-section" style="margin-top: 10px; margin-bottom: 15px; break-inside: avoid; page-break-inside: avoid;">
          <h4 style="margin: 0 0 8px 0; font-size: 9pt; text-transform: uppercase; color: black; border-bottom: 1px solid black; padding-bottom: 2px;">Zauberplätze (Spell Slots)</h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 8px;">
            ${slotsListHtml}
          </div>
        </div>
      `;
    }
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
      let detailsHtml = item.details;
      if (item.category === 'Waffe' && item.mastery) {
        detailsHtml = `[Waffenmeisterung: ${item.mastery}] ${detailsHtml}`;
      }
      equipmentHtml += `<li><strong>${item.name} (x${item.quantity})</strong> - ${detailsHtml} (${weight.toFixed(1)} kg)</li>`;
    });
  }

  // Selected (equipped) weapons list for Page 1 print
  let weaponsHtml = '';
  const equippedWeapons = char.inventory.filter(item => item.category === 'Waffe' && item.equipped !== false);
  
  if (equippedWeapons.length === 0) {
    weaponsHtml = `
      <tr>
        <td colspan="4" style="text-align: center; color: #666; padding: 6px; border-bottom: 1px solid #ddd; font-style: italic;">
          Keine Waffen ausgerüstet
        </td>
      </tr>
    `;
  } else {
    equippedWeapons.forEach(item => {
      const detailsLower = (item.details || '').toLowerCase();
      const isFinesse = detailsLower.includes('finesse');
      const isRanged = item.id.includes('bow') || item.id.includes('crossbow') || item.id.includes('dart') || item.id.includes('sling') || item.id.includes('blowgun') || item.id.includes('pistol') || item.id.includes('musket') || detailsLower.includes('reichweite') || detailsLower.includes('geschosse');
      
      const strMod = calculateMod(totalStats.str);
      const dexMod = calculateMod(totalStats.dex);
      
      let abilityMod = strMod;
      if (isRanged) {
        abilityMod = dexMod;
      } else if (isFinesse) {
        abilityMod = Math.max(strMod, dexMod);
      } else if (char.classId === 'monk') {
        const isMonkWeapon = item.weaponType === 'simple' || (item.weaponType === 'martial' && detailsLower.includes('leicht'));
        if (isMonkWeapon) {
          abilityMod = Math.max(strMod, dexMod);
        }
      }
      
      const isProficient = isCharacterProficientWithItem(char, item);
      const magicBonus = item.bonus || 0;
      
      const attackBonus = abilityMod + magicBonus + (isProficient ? profBonus : 0);
      const attackSign = attackBonus >= 0 ? `+${attackBonus}` : `${attackBonus}`;
      
      // Extract damage dice (e.g. 1W4, 1W6, 1W8, 2W6, 1W12, 1W10)
      const diceMatch = (item.details || '').match(/(\d+W\d+)/);
      const baseDice = diceMatch ? diceMatch[1] : '1W4';
      
      let damageType = '';
      if (detailsLower.includes('hieb')) damageType = ' Hieb';
      else if (detailsLower.includes('stich')) damageType = ' Stich';
      else if (detailsLower.includes('wucht')) damageType = ' Wucht';
      
      const damageMod = abilityMod + magicBonus;
      let damageText = baseDice;
      if (damageMod > 0) {
        damageText += ` + ${damageMod}`;
      } else if (damageMod < 0) {
        damageText += ` - ${Math.abs(damageMod)}`;
      }
      damageText += damageType;
      
      let propertiesText = '';
      if (item.mastery) {
        propertiesText += `[${item.mastery}] `;
      }
      let cleanDetails = item.details || '';
      cleanDetails = cleanDetails.replace(/\d+W\d+\s*(?:Hieb|Stich|Wucht)?,?/i, '').trim();
      cleanDetails = cleanDetails.replace(/^,\s*/, '').trim();
      propertiesText += cleanDetails;
      
      weaponsHtml += `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 3px 2px; font-weight: bold; color: #111;">${item.name}</td>
          <td style="padding: 3px 2px; text-align: center; font-weight: bold;">${attackSign}</td>
          <td style="padding: 3px 2px; text-align: center; font-weight: bold; white-space: nowrap;">${damageText}</td>
          <td style="padding: 3px 2px; font-size: 7pt; color: #444; line-height: 1.1;">${propertiesText}</td>
        </tr>
      `;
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
            <span>${char.playerName || ''}</span>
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
                <label>${ABILITY_ABBREVIATIONS[key.toLowerCase()] || key.toUpperCase()}</label>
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

          <div class="print-box-section">
            <h3>Rüstungen & Waffen</h3>
            <div style="font-size: 8pt; line-height: 1.3;">
              <strong>Rüstungen:</strong> ${armorProfs.join(', ') || 'Keine Vertrautheit'}<br>
              <strong>Waffen:</strong> ${weaponProfs.join(', ') || 'Keine Vertrautheit'}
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

          <div class="print-combat-summary" style="grid-template-columns: 1fr 1fr;">
            <div class="print-combat-box" style="padding: 6px;">
              <label>Trefferpunkte (HP Max)</label>
              <span>${calculateHP(cls, totalStats.con, char.level, bg, race, char.feats)}</span>
            </div>
            <div class="print-combat-box" style="padding: 6px;">
              <label>Trefferwürfel (Hit Dice)</label>
              <span>${char.level}W${cls.hitDie || 8}</span>
            </div>
          </div>

          <div class="print-box-section">
            <h3>Waffen & Angriffe</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 7.5pt; margin-top: 5px; line-height: 1.25;">
              <thead>
                <tr style="border-bottom: 1px solid #333; text-align: left; font-weight: bold; color: #111;">
                  <th style="padding: 2px;">Waffe</th>
                  <th style="padding: 2px; text-align: center; width: 45px;">Angriff</th>
                  <th style="padding: 2px; text-align: center; width: 80px;">Schaden</th>
                  <th style="padding: 2px;">Eigenschaften</th>
                </tr>
              </thead>
              <tbody>
                ${weaponsHtml}
              </tbody>
            </table>
          </div>

          <div class="print-box-section">
            <h3>Volks- & Herkunftsmerkmale (Talente)</h3>
            <ul class="print-bullet-list">
              ${raceAndBgFeaturesHtml || '<li>Keine besonderen Merkmale eingetragen.</li>'}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- SEITE 2 -->
    <div class="print-page">
      <div class="print-mini-header">
        <span class="print-mini-char-name">${char.name || 'Unbenannter Held'}</span>
        <span class="print-mini-char-meta">${classDisplayName} (Stufe ${char.level}) | ${raceDisplayName || 'Volk'} | Ausrüstung & Beschreibung</span>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; flex-grow: 1; align-items: start;">
        <!-- Linke Spalte: Ausrüstung & Inventar -->
        <div class="print-box-section" style="display: flex; flex-direction: column;">
          <h3>Ausrüstung & Inventar</h3>
          <div style="font-size:8pt; padding: 4px 6px; background-color: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; margin-bottom: 8px; font-weight: bold; text-align: center;">
            Vermögen: ${char.platinum || 0} PP | ${char.gold || 0} GP | ${char.electrum || 0} EM | ${char.silver || 0} SP | ${char.copper || 0} CP
          </div>
          <ul class="print-bullet-list" style="margin: 0; padding-left: 15px;">
            ${equipmentHtml}
          </ul>
          <div style="font-size:7.5pt; text-align:right; border-top:1px solid #ccc; margin-top: 8px; padding-top:5px;">
            Gesamtgewicht: <strong>${totalWeight.toFixed(1)} kg</strong>
          </div>
        </div>

        <!-- Rechte Spalte: Beschreibung & Hintergrund -->
        <div style="display: flex; flex-direction: column; gap: 15px;">
          <div class="print-box-section">
            <h3>Aussehen & Details</h3>
            <p style="white-space: pre-wrap; font-style: italic; margin: 0; font-size: 8pt;">${appearanceDetails}</p>
          </div>
          <div class="print-box-section">
            <h3>Hintergrundgeschichte</h3>
            <p style="white-space: pre-wrap; margin: 0; font-size: 8pt; line-height: 1.3;">${char.backstory || 'Es wurde noch keine Geschichte über diesen Helden verfasst.'}</p>
          </div>
        </div>
      </div>
    </div>
  `;

  // Build detailed page 3 features content
  let detailedFeaturesContent = '';
  if (cls.features) {
    cls.features.forEach(f => {
      if (char.level >= f.level) {
        detailedFeaturesContent += `<div style="margin-bottom: 12px; line-height: 1.35; break-inside: avoid;">
          <strong style="font-size: 8.5pt; color: #111; display: block; border-bottom: 1px dashed #ddd; padding-bottom: 2px; margin-bottom: 4px;">${f.name} (Stufe ${f.level})</strong>
          <p style="margin: 0; font-size: 8pt; color: #333; text-align: justify;">${enhanceFeatureDescriptionWithChoices(f.name, f.description, char)}</p>
        </div>`;
      }
    });
  }
  if (cls && char.level >= 3 && char.subclassId && cls.subclasses) {
    const subclassObj = cls.subclasses.find(s => s.id === char.subclassId);
    if (subclassObj && subclassObj.features) {
      subclassObj.features.forEach(f => {
        const fLvl = f.level || 3;
        if (char.level >= fLvl) {
          detailedFeaturesContent += `<div style="margin-bottom: 12px; line-height: 1.35; break-inside: avoid;">
            <strong style="font-size: 8.5pt; color: #111; display: block; border-bottom: 1px dashed #ddd; padding-bottom: 2px; margin-bottom: 4px;">${f.name} (Unterklasse: ${subclassObj.name} Stufe ${fLvl})</strong>
            <p style="margin: 0; font-size: 8pt; color: #333; text-align: justify;">${enhanceFeatureDescriptionWithChoices(f.name, f.description, char)}</p>
          </div>`;
        }
      });
    }
  }
  // Class decisions
  const decisionKeys = [
    { id: 'goettliche_ordnung', label: 'Göttliche Ordnung' },
    { id: 'urtuemliche_ordnung', label: 'Urtümliche Ordnung' },
    { id: 'pakt_geschenk', label: 'Pakt-Geschenk' }
  ];
  decisionKeys.forEach(dk => {
    const val = char.classChoices ? char.classChoices[dk.id] : null;
    if (val) {
      const desc = getClassDecisionDescription(val);
      detailedFeaturesContent += `<div style="margin-bottom: 12px; line-height: 1.35; break-inside: avoid;">
        <strong style="font-size: 8.5pt; color: #111; display: block; border-bottom: 1px dashed #ddd; padding-bottom: 2px; margin-bottom: 4px;">Gewählte ${dk.label}: ${val}</strong>
        <p style="margin: 0; font-size: 8pt; color: #333; text-align: justify;">${desc}</p>
      </div>`;
    }
  });

  // Combat maneuvers
  let detailedManeuversContent = '';
  if (char.classChoices) {
    const chosenManeuvers = [];
    for (let i = 1; i <= 9; i++) {
      const m = char.classChoices[`kampfmanoever_${i}`];
      if (m) chosenManeuvers.push(m);
    }
    if (chosenManeuvers.length > 0) {
      detailedManeuversContent += `<div style="margin-top: 15px; border-top: 2px solid #222; padding-top: 10px; break-inside: avoid;">
        <h3 style="margin: 0 0 10px 0; font-size: 10pt; text-transform: uppercase; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">Detaillierte Kampfmanöver (Combat Maneuvers)</h3>`;
      chosenManeuvers.forEach(m => {
        const desc = getManeuverDescription(m);
        detailedManeuversContent += `<div style="margin-bottom: 12px; line-height: 1.35; break-inside: avoid;">
          <strong style="font-size: 8.5pt; color: #111; display: block; border-bottom: 1px dashed #ccc; padding-bottom: 2px; margin-bottom: 4px;">${m}</strong>
          <p style="margin: 0; font-size: 7.5pt; color: #333; text-align: justify;">${desc}</p>
        </div>`;
      });
      detailedManeuversContent += `</div>`;
    }
  }

  // SEITE 3: Detaillierte Klassenmerkmale & Fähigkeiten
  printHtml += `
    <!-- SEITE 3 -->
    <div class="print-page">
      <div class="print-mini-header">
        <span class="print-mini-char-name">${char.name || 'Unbenannter Held'}</span>
        <span class="print-mini-char-meta">${classDisplayName} (Stufe ${char.level}) | ${raceDisplayName || 'Volk'} | Detaillierte Merkmale & Fähigkeiten</span>
      </div>

      <div class="print-box-section" style="flex-grow: 1; display: flex; flex-direction: column; gap: 15px;">
        <h3 style="border-bottom: 2px solid #000; padding-bottom: 4px; margin-top: 0; font-size: 11pt;">Detaillierte Klassenmerkmale & Fähigkeiten</h3>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${detailedFeaturesContent || '<p style="font-style: italic; font-size: 8.5pt;">Keine detaillierten Merkmale verfügbar.</p>'}
        </div>
        ${detailedManeuversContent}
      </div>
    </div>
  `;

  // SEITE 4 (Zuvor 3): Bekannte Zauber & Zauberplätze
  const hasSpellsPage = spellsToShow.length > 0 || spellcastingConfig.isSpellcaster;
  if (hasSpellsPage) {
    printHtml += `
      <!-- SEITE 4 -->
      <div class="print-page">
        <div class="print-mini-header">
          <span class="print-mini-char-name">${char.name || 'Unbenannter Held'}</span>
          <span class="print-mini-char-meta">${classDisplayName} (Stufe ${char.level}) | ${raceDisplayName || 'Volk'} | Zauber & Zauberplätze</span>
        </div>

        <div class="print-box-section" style="flex-grow: 1;">
          <h3>Zauber & Zauberplätze (Spells & Spell Slots)</h3>
          ${spellcastingStatsHtml}
          ${spellcastingSlotsHtml}
          
          <h4 style="margin: 15px 0 8px 0; font-size: 9pt; text-transform: uppercase; color: black; border-bottom: 1px solid black; padding-bottom: 2px;">Vorbereitete & Bekannte Zauber</h4>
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

function cleanupSpells(char) {
  if (!char.selectedSpells) {
    char.selectedSpells = [];
    return;
  }

  const config = getClassSpellcastingConfig(char.classId, char.level, char.subclassId, char.classChoices);
  if (!config.isSpellcaster) {
    char.selectedSpells = [];
    return;
  }

  const subclassSpells = getSubclassSpells(char.classId, char.subclassId, char.level);

  // Get active spell objects from the database
  let spells = char.selectedSpells
    .map(sid => db.getSpells().find(s => s.id === sid))
    .filter(Boolean);

  // Filter out spells that are automatically granted by the subclass
  spells = spells.filter(s => !subclassSpells.includes(s.id));

  // Group into cantrips (level 0) and leveled spells (level > 0)
  let cantrips = spells.filter(s => s.level === 0);
  let leveled = spells.filter(s => s.level > 0);

  // Filter out any leveled spells for which there are no slots available anymore
  leveled = leveled.filter(s => s.level >= 1 && s.level <= 9 && config.spellSlots[s.level] > 0);

  // Trim counts to match the maximum allowed limits
  if (cantrips.length > config.cantripsMax) {
    cantrips = cantrips.slice(0, config.cantripsMax);
  }
  if (leveled.length > config.maxPreparedSpells) {
    leveled = leveled.slice(0, config.maxPreparedSpells);
  }

  // Re-combine spell IDs
  char.selectedSpells = [
    ...cantrips.map(s => s.id),
    ...leveled.map(s => s.id)
  ];
}

// --- D&D 2024 FEAT SELECTORS GENERATOR ---
function cleanupFeats(char) {
  if (!char.feats) {
    char.feats = [];
  }

  // Force seed background feat if missing
  if (char.backgroundId && !char.feats.some(f => f.slotId === 'background')) {
    const bg = db.getBackgrounds().find(b => b.id === char.backgroundId);
    if (bg) {
      char.feats.push({
        slotId: 'background',
        featId: bg.featId || '',
        source: `Hintergrund: ${bg.name}`
      });
    }
  }

  const race = db.getRaces().find(r => r.id === char.raceId);
  const level = char.level || 1;

  const validSlots = new Set();

  if (char.backgroundId) {
    validSlots.add('background');
  }
  if (char.raceId === 'human') {
    validSlots.add('human_bonus');
  }

  const hasFightingStyle = 
    (char.classId === 'fighter' && level >= 1) ||
    (char.classId === 'paladin' && level >= 2) ||
    (char.classId === 'ranger' && level >= 2);
  
  if (hasFightingStyle) {
    validSlots.add('fighting_style');
  }

  if (level >= 4) validSlots.add('level_4');
  if (level >= 8) validSlots.add('level_8');
  if (level >= 12) validSlots.add('level_12');
  if (level >= 16) validSlots.add('level_16');
  if (level >= 19) validSlots.add('level_19');

  if (char.classId === 'fighter') {
    if (level >= 6) validSlots.add('level_6');
    if (level >= 14) validSlots.add('level_14');
  }
  if (char.classId === 'rogue' || char.classId === 'schurke') {
    if (level >= 10) validSlots.add('level_10');
  }

  char.feats = char.feats.filter(f => validSlots.has(f.slotId));
}

function getSlotLabel(slotId) {
  if (slotId === 'background') return 'Hintergrund-Talent';
  if (slotId === 'human_bonus') return 'Mensch Bonus-Talent (Volks-Eigenschaft)';
  if (slotId === 'fighting_style') return 'Kampfstil-Talent (Klasse)';
  const match = slotId.match(/^level_(\d+)$/);
  if (match) {
    if (match[1] === '19') return 'Epische Gabe (Stufe 19)';
    return `Talent (Stufe ${match[1]})`;
  }
  return 'Talent';
}

function getSlotCategoryFilter(slotId) {
  if (slotId === 'background') return 'Herkunft';
  if (slotId === 'human_bonus') return 'Herkunft';
  if (slotId === 'fighting_style') return 'Kampfstil';
  if (slotId === 'level_19') return 'Epische_Gabe_Or_Allgemein';
  return 'Allgemein';
}

function renderFeatsSelector() {
  const container = document.getElementById('feats-selectors-container');
  if (!container) return;

  cleanupFeats(state.character);

  container.innerHTML = '';

  const activeSlots = [];
  
  if (state.character.backgroundId) activeSlots.push('background');
  if (state.character.raceId === 'human') activeSlots.push('human_bonus');
  
  const level = state.character.level || 1;
  const hasFightingStyle = 
    (state.character.classId === 'fighter' && level >= 1) ||
    (state.character.classId === 'paladin' && level >= 2) ||
    (state.character.classId === 'ranger' && level >= 2);
    
  if (hasFightingStyle) activeSlots.push('fighting_style');

  if (level >= 4) activeSlots.push('level_4');
  if (state.character.classId === 'fighter' && level >= 6) activeSlots.push('level_6');
  if (level >= 8) activeSlots.push('level_8');
  if ((state.character.classId === 'rogue' || state.character.classId === 'schurke') && level >= 10) activeSlots.push('level_10');
  if (level >= 12) activeSlots.push('level_12');
  if (state.character.classId === 'fighter' && level >= 14) activeSlots.push('level_14');
  if (level >= 16) activeSlots.push('level_16');
  if (level >= 19) activeSlots.push('level_19');

  if (activeSlots.length === 0) {
    container.innerHTML = '<p class="info-text" style="font-style:italic;">Keine Talentslots verfügbar.</p>';
    return;
  }

  const allFeats = db.getFeats();

  activeSlots.forEach(slotId => {
    const slotCard = document.createElement('div');
    slotCard.className = 'feat-slot-row';
    slotCard.style.cssText = 'background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: var(--border-radius-lg); padding: 15px 20px; display: flex; flex-direction: column; gap: 10px; transition: border var(--transition-fast);';

    let featEntry = state.character.feats.find(f => f.slotId === slotId);
    if (!featEntry) {
      featEntry = { slotId, featId: '', source: getSlotLabel(slotId) };
      state.character.feats.push(featEntry);
    }

    // Filter feats list
    const filterType = getSlotCategoryFilter(slotId);
    let eligibleFeats = [];
    if (filterType === 'Herkunft') {
      eligibleFeats = allFeats.filter(f => f.category === 'Herkunft');
    } else if (filterType === 'Kampfstil') {
      eligibleFeats = allFeats.filter(f => f.category === 'Kampfstil');
    } else if (filterType === 'Epische_Gabe_Or_Allgemein') {
      eligibleFeats = allFeats.filter(f => f.category === 'Epische Gabe' || f.category === 'Allgemein');
    } else {
      eligibleFeats = allFeats.filter(f => f.category === 'Allgemein');
    }

    eligibleFeats.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

    const bg = db.getBackgrounds().find(b => b.id === state.character.backgroundId);
    const bgFeatId = bg ? bg.featId : '';

    // If background slot and it has a fixed featId, we disable selection
    let isLockedBgFeat = (slotId === 'background' && bgFeatId);
    if (isLockedBgFeat && featEntry.featId !== bgFeatId) {
      featEntry.featId = bgFeatId;
    }

    const optionsHtml = eligibleFeats.map(f => `
      <option value="${f.id}" ${f.id === featEntry.featId ? 'selected' : ''}>${f.name} (${f.category})</option>
    `).join('');

    slotCard.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <strong style="color: var(--color-accent); font-family: var(--font-sans); font-size: 0.95rem; text-transform: uppercase;">${getSlotLabel(slotId)}</strong>
        <div style="display: flex; gap: 10px; align-items: center;" class="feat-selectors-row">
          <select class="creator-feat-select" data-slot="${slotId}" ${isLockedBgFeat ? 'disabled' : ''} style="background-color: var(--color-bg-darker); border: 1px solid var(--color-border-accent); color: white; padding: 6px 12px; border-radius: var(--border-radius); font-weight: 500;">
            <option value="">- Talent wählen -</option>
            ${optionsHtml}
          </select>
          <div class="feat-bonus-container" style="display: inline-flex; gap: 10px;"></div>
        </div>
      </div>
      <p class="feat-description-preview" style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0; line-height: 1.3; font-style: italic;">
        Wähle ein Talent, um dessen Beschreibung zu sehen.
      </p>
    `;

    const select = slotCard.querySelector('.creator-feat-select');
    const descPreview = slotCard.querySelector('.feat-description-preview');
    const bonusContainer = slotCard.querySelector('.feat-bonus-container');

    const updateDescriptionAndBonus = (fId) => {
      if (!fId) {
        descPreview.innerText = 'Wähle ein Talent, um dessen Beschreibung zu sehen.';
        bonusContainer.innerHTML = '';
        slotCard.style.borderColor = 'var(--color-border)';
        return;
      }

      const feat = allFeats.find(f => f.id === fId);
      if (feat) {
        descPreview.innerHTML = `<strong>Voraussetzungen:</strong> ${feat.prerequisites || 'Keine'} <br> ${feat.description}`;
        slotCard.style.borderColor = 'var(--color-border-accent)';
        renderFeatBonusControls(feat, featEntry, bonusContainer);
      }
    };

    updateDescriptionAndBonus(featEntry.featId);

    select.addEventListener('change', () => {
      featEntry.featId = select.value;
      // Clear previous bonuses when feat changes
      delete featEntry.chosenAbility;
      delete featEntry.chosenAbility1;
      delete featEntry.chosenAbility2;
      delete featEntry.chosenSpellId;
      delete featEntry.chosenSpellId1;
      delete featEntry.chosenSpellId2;
      delete featEntry.chosenSpellId3;
      delete featEntry.chosenClassId;
      delete featEntry.chosenRitualSpellIds;

      updateDescriptionAndBonus(featEntry.featId);
      updateLivePreview();
    });

    container.appendChild(slotCard);
  });
}

function renderFeatSpellControls(feat, featEntry, container) {
  if (!feat || !container) return;

  const spells = db.getSpells();

  const createSpellSelectHtml = (options, currentVal, className, label = 'Zauber wählen') => {
    const opts = options.map(opt => `
      <option value="${opt.id}" ${opt.id === currentVal ? 'selected' : ''}>${opt.name} (Grad ${opt.level})</option>
    `).join('');
    return `
      <select class="${className}" style="background-color: var(--color-bg-darker); border: 1px solid var(--color-accent); color: var(--color-accent); padding: 5px 10px; border-radius: var(--border-radius); font-size: 0.8rem; font-weight: bold; max-width: 200px;">
        <option value="">- ${label} -</option>
        ${opts}
      </select>
    `;
  };

  if (feat.id === 'fey_touched') {
    const eligibleSpells = spells.filter(s => s.level === 1 && (s.school === 'Erkenntnis' || s.school === 'Verzauberung'));
    eligibleSpells.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

    const wrapper = document.createElement('div');
    wrapper.style.display = 'inline-flex';
    wrapper.style.gap = '10px';
    wrapper.innerHTML = createSpellSelectHtml(eligibleSpells, featEntry.chosenSpellId || '', 'feat-spell-choice-fey', 'Level 1 Zauber');
    
    const sel = wrapper.querySelector('.feat-spell-choice-fey');
    sel.addEventListener('change', () => {
      featEntry.chosenSpellId = sel.value;
      updateLivePreview();
    });
    container.appendChild(wrapper);
  }

  else if (feat.id === 'shadow_touched') {
    const eligibleSpells = spells.filter(s => s.level === 1 && (s.school === 'Illusion' || s.school === 'Nekromantie'));
    eligibleSpells.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

    const wrapper = document.createElement('div');
    wrapper.style.display = 'inline-flex';
    wrapper.style.gap = '10px';
    wrapper.innerHTML = createSpellSelectHtml(eligibleSpells, featEntry.chosenSpellId || '', 'feat-spell-choice-shadow', 'Level 1 Zauber');
    
    const sel = wrapper.querySelector('.feat-spell-choice-shadow');
    sel.addEventListener('change', () => {
      featEntry.chosenSpellId = sel.value;
      updateLivePreview();
    });
    container.appendChild(wrapper);
  }

  else if (feat.id === 'magic_initiate') {
    const classes = [
      { id: 'druid', name: 'Druide' },
      { id: 'cleric', name: 'Kleriker' },
      { id: 'wizard', name: 'Magier' }
    ];
    
    const abilities = [
      { id: 'int', name: 'Intelligenz (INT)' },
      { id: 'wis', name: 'Weisheit (WEI)' },
      { id: 'cha', name: 'Charisma (CHA)' }
    ];

    const abilityOpts = abilities.map(a => `
      <option value="${a.id}" ${a.id === featEntry.chosenAbility ? 'selected' : ''}>${a.name}</option>
    `).join('');

    const classOpts = classes.map(c => `
      <option value="${c.id}" ${c.id === featEntry.chosenClassId ? 'selected' : ''}>${c.name}</option>
    `).join('');

    const wrapper = document.createElement('div');
    wrapper.style.display = 'inline-flex';
    wrapper.style.gap = '10px';
    wrapper.style.flexWrap = 'wrap';
    wrapper.innerHTML = `
      <select class="mi-ability-select" style="background-color: var(--color-bg-darker); border: 1px solid var(--color-accent); color: var(--color-accent); padding: 5px 10px; border-radius: var(--border-radius); font-size: 0.8rem; font-weight: bold;">
        <option value="">- Zauberattribut -</option>
        ${abilityOpts}
      </select>
      <select class="mi-class-select" style="background-color: var(--color-bg-darker); border: 1px solid var(--color-accent); color: var(--color-accent); padding: 5px 10px; border-radius: var(--border-radius); font-size: 0.8rem; font-weight: bold;">
        <option value="">- Klassenliste -</option>
        ${classOpts}
      </select>
      <span class="mi-spells-subcontainer" style="display: inline-flex; gap: 10px; flex-wrap: wrap;"></span>
    `;

    const abilitySel = wrapper.querySelector('.mi-ability-select');
    const classSel = wrapper.querySelector('.mi-class-select');
    const subContainer = wrapper.querySelector('.mi-spells-subcontainer');

    const updateSpellsDropdowns = () => {
      subContainer.innerHTML = '';
      const chosenClass = classSel.value;
      if (!chosenClass) return;

      const classCantrips = spells.filter(s => s.level === 0 && s.classes && s.classes.includes(chosenClass));
      const classLevel1 = spells.filter(s => s.level === 1 && s.classes && s.classes.includes(chosenClass));

      classCantrips.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
      classLevel1.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

      subContainer.innerHTML = `
        ${createSpellSelectHtml(classCantrips, featEntry.chosenSpellId1 || '', 'mi-cantrip-1', 'Trick 1')}
        ${createSpellSelectHtml(classCantrips, featEntry.chosenSpellId2 || '', 'mi-cantrip-2', 'Trick 2')}
        ${createSpellSelectHtml(classLevel1, featEntry.chosenSpellId3 || '', 'mi-spell-1', 'Zauber Grad 1')}
      `;

      const cantrip1Sel = subContainer.querySelector('.mi-cantrip-1');
      const cantrip2Sel = subContainer.querySelector('.mi-cantrip-2');
      const spell1Sel = subContainer.querySelector('.mi-spell-1');

      cantrip1Sel.addEventListener('change', () => {
        featEntry.chosenSpellId1 = cantrip1Sel.value;
        updateLivePreview();
      });
      cantrip2Sel.addEventListener('change', () => {
        featEntry.chosenSpellId2 = cantrip2Sel.value;
        updateLivePreview();
      });
      spell1Sel.addEventListener('change', () => {
        featEntry.chosenSpellId3 = spell1Sel.value;
        updateLivePreview();
      });
    };

    abilitySel.addEventListener('change', () => {
      featEntry.chosenAbility = abilitySel.value;
      updateLivePreview();
    });

    classSel.addEventListener('change', () => {
      featEntry.chosenClassId = classSel.value;
      delete featEntry.chosenSpellId1;
      delete featEntry.chosenSpellId2;
      delete featEntry.chosenSpellId3;
      updateSpellsDropdowns();
      updateLivePreview();
    });

    updateSpellsDropdowns();
    container.appendChild(wrapper);
  }

  else if (feat.id === 'ritual_caster') {
    const level = state.character.level || 1;
    const pb = Math.floor((level - 1) / 4) + 2;

    const eligibleSpells = spells.filter(s => s.level === 1 && s.details && s.details.toLowerCase().includes('ritual'));
    eligibleSpells.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

    if (!featEntry.chosenRitualSpellIds) {
      featEntry.chosenRitualSpellIds = [];
    }

    const wrapper = document.createElement('div');
    wrapper.style.display = 'inline-flex';
    wrapper.style.gap = '10px';
    wrapper.style.flexWrap = 'wrap';

    for (let i = 0; i < pb; i++) {
      const selectHtml = createSpellSelectHtml(eligibleSpells, featEntry.chosenRitualSpellIds[i] || '', `rc-spell-${i}`, `Ritual ${i + 1}`);
      const selectSpan = document.createElement('span');
      selectSpan.innerHTML = selectHtml;
      const selectEl = selectSpan.querySelector('select');
      selectEl.addEventListener('change', () => {
        featEntry.chosenRitualSpellIds[i] = selectEl.value;
        updateLivePreview();
      });
      wrapper.appendChild(selectEl);
    }

    container.appendChild(wrapper);
  }
}

function renderFeatBonusControls(feat, featEntry, container) {
  container.innerHTML = '';
  if (!feat.statIncrease) {
    renderFeatSpellControls(feat, featEntry, container);
    return;
  }

  const mapping = {
    str: 'Stärke (STR)',
    dex: 'Geschicklichkeit (GES)',
    con: 'Konstitution (KON)',
    int: 'Intelligenz (INT)',
    wis: 'Weisheit (WEI)',
    cha: 'Charisma (CHA)'
  };

  const createSelectHtml = (options, currentVal, className, label = 'Bonus-Stat (+1)') => {
    const opts = options.map(opt => `
      <option value="${opt}" ${opt === currentVal ? 'selected' : ''}>${mapping[opt] || opt}</option>
    `).join('');
    return `
      <select class="${className}" style="background-color: var(--color-bg-darker); border: 1px solid var(--color-accent); color: var(--color-accent); padding: 5px 10px; border-radius: var(--border-radius); font-size: 0.8rem; font-weight: bold;">
        <option value="">- ${label} -</option>
        ${opts}
      </select>
    `;
  };

  const getOptionsForType = (type) => {
    if (type === 'any' || type === 'epic') return ['str', 'dex', 'con', 'int', 'wis', 'cha'];
    if (type === 'str_or_dex') return ['str', 'dex'];
    if (type === 'int_or_wis') return ['int', 'wis'];
    if (type === 'str_dex_or_wis') return ['str', 'dex', 'wis'];
    if (type === 'dex_or_con') return ['dex', 'con'];
    if (type === 'dex_or_int') return ['dex', 'int'];
    if (type === 'con_or_wis') return ['con', 'wis'];
    if (type === 'str_or_con') return ['str', 'con'];
    if (type === 'int_wis_or_cha') return ['int', 'wis', 'cha'];
    if (type === 'wis_or_cha') return ['wis', 'cha'];
    return [];
  };

  // 1. ASI (+2 to one, or +1 to two)
  if (feat.statIncrease === 'asi') {
    container.innerHTML = `
      ${createSelectHtml(['str', 'dex', 'con', 'int', 'wis', 'cha'], featEntry.chosenAbility1 || '', 'asi-ability-1', 'Attribut 1')}
      ${createSelectHtml(['str', 'dex', 'con', 'int', 'wis', 'cha'], featEntry.chosenAbility2 || '', 'asi-ability-2', 'Attribut 2 (+1, opt.)')}
    `;
    const sel1 = container.querySelector('.asi-ability-1');
    const sel2 = container.querySelector('.asi-ability-2');

    const handleChange = () => {
      featEntry.chosenAbility1 = sel1.value;
      featEntry.chosenAbility2 = sel2.value || undefined;
      updateLivePreview();
    };

    sel1.addEventListener('change', handleChange);
    sel2.addEventListener('change', handleChange);
  }
  // 2. Specific single stat (e.g. con, str)
  else if (feat.statIncrease in mapping) {
    // Apply automatically
    featEntry.chosenAbility = feat.statIncrease;
  }
  // 3. Selection of stats (+1 to chosen)
  else {
    const options = getOptionsForType(feat.statIncrease);
    if (options.length > 0) {
      container.innerHTML = createSelectHtml(options, featEntry.chosenAbility || '', 'feat-ability-choice');
      const sel = container.querySelector('.feat-ability-choice');
      sel.addEventListener('change', () => {
        featEntry.chosenAbility = sel.value;
        updateLivePreview();
      });
    }
  }

  // Render spell controls
  renderFeatSpellControls(feat, featEntry, container);
}

function getClassChoicesConfig(classId, subclassId, level) {
  const configs = [];
  
  if (classId === 'fighter' && subclassId === 'kampfmeister' && level >= 3) {
    // 1 artisan tool
    configs.push({
      id: 'schueler_des_krieges',
      label: 'Schüler des Krieges (Handwerkszeug)',
      options: [
        "Alchemistenbedarf",
        "Brauereiwerkzeug",
        "Glasbläserwerkzeug",
        "Juwelierwerkzeug",
        "Kartografenwerkzeug",
        "Lederwerkerwerkzeug",
        "Malerbedarf",
        "Maurerwerkzeug",
        "Schmiedewerkzeug",
        "Schnitzwerkzeug",
        "Schreinerwerkzeug",
        "Töpferwerkzeug",
        "Weberwerkzeug"
      ],
      group: 'tool'
    });
    
    // Combat maneuvers count based on level
    let maneuversCount = 3;
    if (level >= 15) maneuversCount = 9;
    else if (level >= 10) maneuversCount = 7;
    else if (level >= 7) maneuversCount = 5;
    
    const maneuversOptions = [
      "Ablenkender Schlag (Distracting Strike)",
      "Ausfall (Lunging Attack)",
      "Bedrohlicher Angriff (Menacing Strike)",
      "Doppelschlag (Sweeping Attack)",
      "Entwaffnender Angriff (Disarming Attack)",
      "Gebieterische Erscheinung (Commanding Presence)",
      "Hinterhalt (Ambush)",
      "Lockvogeltaktik (Bait and Switch)",
      "Manövrierender Angriff (Maneuvering Attack)",
      "Parieren (Parry)",
      "Stolperangriff (Trip Attack)",
      "Stoßangriff (Pushing Attack)",
      "Taktisches Abschätzen (Tactical Assessment)",
      "Tänzelnde Beinarbeit (Evasive Footwork)",
      "Präzisionsangriff (Precision Attack)",
      "Provozierender Angriff (Goading Attack)",
      "Riposte (Riposte)",
      "Schlachtruf (Rally)",
      "Schlag des Befehlshabers (Commander's Strike)",
      "Täuschungsmanöver (Feinting Attack)"
    ];
    
    for (let i = 1; i <= maneuversCount; i++) {
      configs.push({
        id: `kampfmanoever_${i}`,
        label: `Kampfmanöver ${i}`,
        options: maneuversOptions,
        group: 'maneuver'
      });
    }
  }
  
  if (classId === 'cleric' && level >= 1) {
    configs.push({
      id: 'goettliche_ordnung',
      label: 'Göttliche Ordnung',
      options: [
        "Beschützer (Übung mit Kriegswaffen und schweren Rüstungen)",
        "Gelehrter (Expertise in zwei Klerikerfertigkeiten)"
      ],
      group: 'order'
    });
  }
  
  if (classId === 'druid' && level >= 1) {
    configs.push({
      id: 'urtuemliche_ordnung',
      label: 'Urtümliche Ordnung',
      options: [
        "Magier (Zusätzlicher Zaubertrick + WEI auf Naturkunde/Arkane Kunde)",
        "Beschützer (Übung mit Kriegswaffen und schweren Rüstungen)"
      ],
      group: 'order'
    });
  }
  
  if (classId === 'warlock' && level >= 1) {
    configs.push({
      id: 'pakt_geschenk',
      label: 'Pakt-Geschenk',
      options: [
        "Pakt der Klinge (Pact of the Blade)",
        "Pakt des Kettenbundes (Pact of the Chain)",
        "Pakt des Buches (Pact of the Tome)"
      ],
      group: 'pact'
    });
  }
  
  return configs;
}

function renderClassChoices() {
  const section = document.getElementById('class-choices-section');
  const container = document.getElementById('class-choices-container');
  if (!section || !container) return;
  
  const classId = state.character.classId;
  const subclassId = state.character.subclassId;
  const level = state.character.level || 1;
  
  const configs = getClassChoicesConfig(classId, subclassId, level);
  
  // Cleanup character.classChoices so we don't have dangling keys from previous classes/levels
  if (!state.character.classChoices) {
    state.character.classChoices = {};
  }
  const validKeys = configs.map(c => c.id);
  Object.keys(state.character.classChoices).forEach(key => {
    if (!validKeys.includes(key)) {
      delete state.character.classChoices[key];
    }
  });
  
  if (configs.length === 0) {
    section.style.display = 'none';
    container.innerHTML = '';
    return;
  }
  
  section.style.display = 'block';
  container.innerHTML = '';
  
  const grid = document.createElement('div');
  grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;';
  
  configs.forEach(conf => {
    const choiceCard = document.createElement('div');
    choiceCard.style.cssText = 'background: var(--color-bg-card); border: 1px solid var(--color-border); border-radius: var(--border-radius-lg); padding: 15px; display: flex; flex-direction: column; gap: 8px; transition: border var(--transition-fast);';
    
    const label = document.createElement('label');
    label.style.cssText = 'color: var(--color-accent); font-family: var(--font-sans); font-size: 0.85rem; font-weight: bold; text-transform: uppercase;';
    label.innerText = conf.label;
    
    const select = document.createElement('select');
    select.className = 'creator-class-choice-select';
    select.setAttribute('data-id', conf.id);
    select.setAttribute('data-group', conf.group || '');
    select.style.cssText = 'background-color: var(--color-bg-darker); border: 1px solid var(--color-border-accent); color: white; padding: 8px 12px; border-radius: var(--border-radius); font-weight: 500; outline: none; width: 100%;';
    
    const defOpt = document.createElement('option');
    defOpt.value = '';
    defOpt.innerText = `- Wählen -`;
    select.appendChild(defOpt);
    
    conf.options.forEach(opt => {
      const option = document.createElement('option');
      option.value = opt;
      option.innerText = opt;
      select.appendChild(option);
    });
    
    const savedVal = state.character.classChoices[conf.id] || '';
    select.value = savedVal;
    
    choiceCard.appendChild(label);
    choiceCard.appendChild(select);
    grid.appendChild(choiceCard);
  });
  
  container.appendChild(grid);
  
  const updateOptionDisabling = () => {
    const selects = container.querySelectorAll('.creator-class-choice-select');
    const selectedValues = {};
    
    selects.forEach(sel => {
      const group = sel.getAttribute('data-group');
      if (group === 'maneuver') {
        const val = sel.value;
        if (val) {
          selectedValues[group] = selectedValues[group] || [];
          selectedValues[group].push(val);
        }
      }
    });
    
    selects.forEach(sel => {
      const group = sel.getAttribute('data-group');
      if (group === 'maneuver') {
        const currentVal = sel.value;
        const options = sel.querySelectorAll('option');
        options.forEach(opt => {
          if (opt.value && opt.value !== currentVal && selectedValues[group]?.includes(opt.value)) {
            opt.disabled = true;
          } else {
            opt.disabled = false;
          }
        });
      }
    });
  };
  
  const selects = container.querySelectorAll('.creator-class-choice-select');
  selects.forEach(sel => {
    sel.addEventListener('change', () => {
      const id = sel.getAttribute('data-id');
      state.character.classChoices[id] = sel.value;
      updateOptionDisabling();
      updateLivePreview();
    });
  });
  
  updateOptionDisabling();
}

function enhanceFeatureDescriptionWithChoices(featureName, originalDesc, char) {
  if (!char) return originalDesc;
  
  if (featureName.includes("Kampfstil")) {
    const fightingStyles = [];
    if (char.feats && char.feats.length > 0) {
      char.feats.forEach(f => {
        if (!f.featId) return;
        const feat = db.getFeats().find(item => item.id === f.featId);
        if (feat && (feat.category === 'Kampfstil' || f.slotId === 'fighting_style')) {
          fightingStyles.push(`<strong>${feat.name}</strong>: ${feat.description}`);
        }
      });
    }
    if (fightingStyles.length > 0) {
      return `<strong>Gewählte(r) Kampfstil(e):</strong><br>${fightingStyles.join("<br>")}<br><br>${originalDesc}`;
    }
  }

  if (!char.classChoices) return originalDesc;
  const choices = char.classChoices;
  
  if (featureName.includes("Schüler des Krieges") || featureName.includes("Adept des Krieges")) {
    const tool = choices["schueler_des_krieges"];
    if (tool) {
      return `<strong>Gewähltes Werkzeug:</strong> ${tool}<br>${originalDesc}`;
    }
  }
  
  if (featureName.includes("Kampfmanöver") || featureName.includes("Kampfüberlegenheit")) {
    const maneuvers = [];
    for (let i = 1; i <= 9; i++) {
      const m = choices[`kampfmanoever_${i}`];
      if (m) maneuvers.push(m);
    }
    if (maneuvers.length > 0) {
      return `<strong>Gewählte Manöver:</strong> ${maneuvers.join(", ")}<br>${originalDesc}`;
    }
  }
  
  if (featureName.includes("Göttliche Ordnung")) {
    const order = choices["goettliche_ordnung"];
    if (order) {
      return `<strong>Gewählte Ordnung:</strong> ${order}<br>${originalDesc}`;
    }
  }
  
  if (featureName.includes("Urtümliche Ordnung")) {
    const order = choices["urtuemliche_ordnung"];
    if (order) {
      return `<strong>Gewählte Ordnung:</strong> ${order}<br>${originalDesc}`;
    }
  }
  
  if (featureName.includes("Pakt-Geschenk") || featureName.includes("Paktmagie")) {
    const pact = choices["pakt_geschenk"];
    if (pact) {
      return `<strong>Gewähltes Pakt-Geschenk:</strong> ${pact}<br>${originalDesc}`;
    }
  }
  
  return originalDesc;
}

function getSubclassSpells(classId, subclassId, level) {
  const list = [];
  if (!classId || !subclassId) return list;

  // 1. DB-EINTRÄGE: Zuerst aus Zauber-Datenbank lesen (subclassAssignments-Feld)
  //    Diese haben Vorrang und können jederzeit im Editor bearbeitet werden.
  db.getSpells().forEach(spell => {
    const assignments = spell.subclassAssignments;
    if (!assignments || assignments.length === 0) return;
    assignments.forEach(a => {
      if (a.classId === classId && a.subclassId === subclassId && level >= (a.levelReq || 1)) {
        if (!list.includes(spell.id)) list.push(spell.id);
      }
    });
  });

  // 2. FALLBACK: Statische Mappings für Zauber, die noch nicht in der DB erfasst sind.
  //    Diese werden überschrieben, sobald ein Zauber via Editor eine subclassAssignments-Liste erhält.
  const mappings = {
    cleric: {
      leben: [
        { lvl: 1, spells: ['segnen', 'wunden_heilen'] },
        { lvl: 3, spells: ['beistand', 'schwache_genesung'] },
        { lvl: 5, spells: ['leuchtfeuer_der_hoffnung', 'tote_beleben'] },
        { lvl: 7, spells: ['aura_des_lebens', 'todesschutz'] },
        { lvl: 9, spells: ['tote_erwecken', 'vollstaendige_genesung'] }
      ],
      licht: [
        { lvl: 1, spells: ['brennende_haende', 'feenfeuer'] },
        { lvl: 3, spells: ['dunkelheit', 'sengender_strahl'] },
        { lvl: 5, spells: ['feuerball', 'tageslicht'] },
        { lvl: 7, spells: ['feuerwand', 'hueter_des_glaubens'] },
        { lvl: 9, spells: ['flammenschlag', 'ausspaehung'] }
      ],
      list: [
        { lvl: 1, spells: ['selbstverkleidung', 'person_bezaubern'] },
        { lvl: 3, spells: ['spiegelbilder', 'spurloses_gehen'] },
        { lvl: 5, spells: ['flimmern', 'hypnotisches_muster'] },
        { lvl: 7, spells: ['dimensionstuer', 'verwirrung'] },
        { lvl: 9, spells: ['person_beherrschen', 'scheingelaende'] }
      ],
      krieg: [
        { lvl: 1, spells: ['goettliche_gunst', 'schild_des_glaubens'] },
        { lvl: 3, spells: ['magische_waffe', 'schuetzendes_band'] },
        { lvl: 5, spells: ['kreuzfahrermantel', 'schutzgeister'] },
        { lvl: 7, spells: ['bewegungsfreiheit', 'steinhaut'] },
        { lvl: 9, spells: ['flammenschlag', 'zerstoererische_woge'] }
      ]
    },
    druid: {
      meer: [
        { lvl: 3, spells: ['nebelwolke', 'windstoss'] },
        { lvl: 5, spells: ['wasser_atmen', 'windwall'] },
        { lvl: 7, spells: ['wasser_kontrollieren', 'eissturm'] },
        { lvl: 9, spells: ['kaeltekegel'] }
      ],
      mond: [
        { lvl: 3, spells: ['wunden_heilen', 'mondstrahl', 'nebelschritt'] }
      ],
      sterne: [
        { lvl: 3, spells: ['lenkendes_geschoss', 'goettliche_fuehrung'] }
      ]
    },
    sorcerer: {
      aberrant: [
        { lvl: 3, spells: ['dissonantes_fluestern', 'gedanken_wahrnehmen'] },
        { lvl: 5, spells: ['hunger_von_hadar', 'verstaendigung'] },
        { lvl: 7, spells: ['evards_schwarze', 'aberration_herbeirufen'] },
        { lvl: 9, spells: ['rarys_telepathisches_band', 'telekinese'] }
      ],
      drache: [
        { lvl: 3, spells: ['schild', 'sengender_strahl'] }
      ],
      uhrwerk: [
        { lvl: 3, spells: ['alarm', 'schutz_vor_gut_und_boese', 'beistand', 'schuetzendes_band'] },
        { lvl: 5, spells: ['schutzkreis', 'verarbeitung'] },
        { lvl: 7, spells: ['verbannung', 'bewegungsfreiheit'] },
        { lvl: 9, spells: ['vollstaendige_genesung'] }
      ]
    },
    warlock: {
      erzfee: [
        { lvl: 3, spells: ['feenfeuer', 'schlaf', 'gefuehle_besaenftigen', 'nebelschritt'] },
        { lvl: 5, spells: ['flimmern', 'mit_pflanzen_sprechen'] },
        { lvl: 7, spells: ['verwirrung', 'maechtige_unsichtbarkeit'] },
        { lvl: 9, spells: ['person_beherrschen', 'scheingelaende'] }
      ],
      celestisch: [
        { lvl: 3, spells: ['heilendes_wort', 'lenkendes_geschoss', 'beistand', 'schwache_genesung'] },
        { lvl: 5, spells: ['tageslicht', 'wiederbeleben'] },
        { lvl: 7, spells: ['todesschutz', 'hueter_des_glaubens'] },
        { lvl: 9, spells: ['flammenschlag', 'vollstaendige_genesung'] }
      ],
      unhold: [
        { lvl: 3, spells: ['brennende_haende', 'befehl', 'sengender_strahl', 'blindheit_taubheit'] },
        { lvl: 5, spells: ['feuerball', 'stinkende_wolke'] },
        { lvl: 7, spells: ['feuerwand', 'verbannung'] },
        { lvl: 9, spells: ['flammenschlag', 'kaeltekegel'] }
      ],
      alter: [
        { lvl: 3, spells: ['dissonantes_fluestern', 'tashas_fuerchterlicher_lachanfall', 'gedanken_wahrnehmen', 'krone_des_wahnsinns'] },
        { lvl: 5, spells: ['hellsehen', 'hunger_von_hadar'] },
        { lvl: 7, spells: ['evards_schwarze', 'verwirrung'] },
        { lvl: 9, spells: ['person_beherrschen', 'telekinese'] }
      ]
    },
    ranger: {
      feenwanderer: [
        { lvl: 3, spells: ['person_bezaubern'] },
        { lvl: 5, spells: ['nebelschritt'] },
        { lvl: 9, spells: ['magie_bannen'] },
        { lvl: 13, spells: ['dimensionstuer'] },
        { lvl: 17, spells: ['ablenkung'] }
      ]
    },
    paladin: {
      alten: [
        { lvl: 3, spells: ['tierfreundschaft', 'verstricken'] },
        { lvl: 5, spells: ['mondstrahl', 'nebelschritt'] },
        { lvl: 9, spells: ['mit_pflanzen_sprechen', 'schutz_vor_energie'] },
        { lvl: 13, spells: ['eissturm', 'steinhaut'] }
      ],
      hingabe: [
        { lvl: 3, spells: ['schutz_vor_gut_und_boese', 'segnen'] },
        { lvl: 5, spells: ['schwache_genesung', 'zone_der_wahrheit'] },
        { lvl: 9, spells: ['glyphe_des_schutzes', 'leuchtfeuer_der_hoffnung'] },
        { lvl: 13, spells: ['bewegungsfreiheit', 'hueter_des_glaubens'] }
      ],
      rache: [
        { lvl: 3, spells: ['verderben', 'zeichen_des_jaegers'] },
        { lvl: 5, spells: ['person_festhalten', 'nebelschritt'] },
        { lvl: 9, spells: ['hast', 'schutz_vor_energie'] },
        { lvl: 13, spells: ['verbannung', 'kreatur_aufspueren'] }
      ],
      ruhm: [
        { lvl: 3, spells: ['lenkendes_geschoss', 'heldenmut'] },
        { lvl: 5, spells: ['attribut_verbessern', 'magische_waffe'] },
        { lvl: 9, spells: ['hast', 'schutz_vor_energie'] },
        { lvl: 13, spells: ['zwang', 'bewegungsfreiheit'] },
        { lvl: 17, spells: ['flammenschlag'] }
      ]
    }
  };
  
  const classObj = mappings[classId];
  if (classObj) {
    const subObj = classObj[subclassId];
    if (subObj) {
      subObj.forEach(group => {
        if (level >= group.lvl) {
          group.spells.forEach(spellId => {
            if (!list.includes(spellId)) list.push(spellId);
          });
        }
      });
    }
  }
  return list;
}

const MANEUVERS_DESCRIPTIONS = {
  "Ablenkender Schlag (Distracting Strike)": "Wenn du eine Kreatur mit einem Angriffswurf triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, das Ziel abzulenken. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu. Der nächste Angriffswurf einer anderen Kreatur gegen das Ziel ist im Vorteil, sofern der Angriff vor Beginn deines nächsten Zugs ausgeführt wird.",
  "Ausfall (Lunging Attack)": "Als Bonusaktion kannst du einen Überlegenheitswürfel verbrauchen und die Spurt-Aktion ausführen. Wenn du dich unmittelbar bevor du einen Nahkampfangriff ausführst im Rahmen der Angriffsaktion in diesem Zug mindestens 1,5 Meter in gerader Linie bewegst, kannst du dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzufügen.",
  "Bedrohlicher Angriff (Menacing Strike)": "Wenn du eine Kreatur mit einem Angriffswurf triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, das Ziel zu verängstigen. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu. Das Ziel muss einen Weisheitsrettungswurf bestehen, oder es ist bis zum Ende deines nächsten Zugs verängstigt.",
  "Doppelschlag (Sweeping Attack)": "Wenn du eine Kreatur im Nahkampf mit einer Waffe oder einem waffenlosen Angriff triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, einer weiteren Kreatur Schaden zuzufügen. Wähle eine andere Kreatur im Abstand von bis zu 1,5 Metern vom ursprünglichen Ziel und in Reichweite aus. Wenn der ursprüngliche Angriffswurf die zweite Kreatur treffen würde, erleidet diese Schaden in Höhe des Ergebnisses des Überlegenheitswürfels. Der Schaden ist von derselben Art wie der des ursprünglichen Angriffs.",
  "Entwaffnender Angriff (Disarming Attack)": "Wenn du eine Kreatur mit einem Angriffswurf triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, das Ziel zu entwaffnen. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu. Das Ziel muss einen Stärkerettungswurf bestehen, oder es lässt einen Gegenstand deiner Wahl fallen, den es hält. Dieser Gegenstand landet im Bereich des Ziels.",
  "Gebieterische Erscheinung (Commanding Presence)": "Wenn du einen Charismawurf (Auftreten, Einschüchtern oder Überzeugen) ausführst, kannst du einen Überlegenheitswürfel verbrauchen und dem Ergebnis hinzufügen.",
  "Hinterhalt (Ambush)": "Wenn du einen Geschicklichkeitswurf (Heimlichkeit) oder einen Initiativewurf ausführst, kannst du einen Überlegenheitswürfel verbrauchen und dem Ergebnis hinzufügen, sofern du nicht kampfunfähig bist.",
  "Lockvogeltaktik (Bait and Switch)": "Du kannst in deinem Zug einen Überlegenheitswürfel verbrauchen, um mit einer bereitwilligen Kreatur im Abstand von bis zu 1,5 Metern von dir den Platz zu tauschen. Dazu musst du mindestens 1,5 Meter deiner Bewegung verbrauchen, und die Kreatur darf nicht kampfunfähig sein. Diese Bewegung provoziert keine Gelegenheitsangriffe. Würfle mit dem Überlegenheitswürfel. Bis zum Beginn deines nächsten Zugs erhältst du - oder nach deiner Wahl die andere Kreatur - einen Bonus in Höhe des Würfelergebnisses auf die RK.",
  "Manövrierender Angriff (Maneuvering Attack)": "Wenn du eine Kreatur mit einem Angriffswurf triffst, kannst du einen Überlegenheitswürfel verbrauchen, um einen deiner Gefährten an eine andere Position zu manövrieren. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu und wähle eine bereitwillige Kreatur aus, die dich hören oder sehen kann. Diese Kreatur kann ihre Reaktion verwenden, um bis zur Hälfte ihrer Bewegungsrate zurückzulegen, ohne einen Gelegenheitsangriff deines Angriffsziels zu provozieren.",
  "Parieren (Parry)": "Wenn eine andere Kreatur dir mit einem Nahkampfangriffswurf Schaden zufügt, kannst du eine Reaktion ausführen und einen Überlegenheitswürfel verbrauchen, um den Schaden zu verringern. Ziehe das Ergebnis des Überlegenheitswürfels plus deinen Stärke- oder Geschicklichkeitsmodifikator (nach deiner Wahl) vom Schaden ab.",
  "Stolperangriff (Trip Attack)": "Wenn du eine Kreatur mit einer Waffe oder einem waffenlosen Angriff triffst, kannst du einen Überlegenheitswürfel verbrauchen und das Ergebnis dem Schadenswurf des Angriffs hinzufügen. Wenn das Ziel von höchstens großer Größe ist, muss es einen Stärkerettungswurf bestehen, oder es wird umgestoßen.",
  "Stoßangriff (Pushing Attack)": "Wenn du eine Kreatur mit einer Waffe oder einem waffenlosen Angriff triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, das Ziel zurückzustoßen. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu. Wenn das Ziel von höchstens großer Größe ist, muss es einen Stärkerettungswurf bestehen, oder es wird bis zu 4,5 Meter weit in gerader Linie von dir weggestoßen.",
  "Taktisches Abschätzen (Tactical Assessment)": "Bei einem Intelligenzwurf (Geschichte oder Nachforschungen) oder einem Weisheitswurf (Motiv erkennen) kannst du einen Überlegenheitswürfel verbrauchen und das Ergebnis dem Attributswurf hinzufügen.",
  "Tänzelnde Beinarbeit (Evasive Footwork)": "Als Bonusaktion kannst du einen Überlegenheitswürfel verbrauchen und die Rückzug-Aktion ausführen. Außerdem würfelst du mit dem Würfel und fügst das Ergebnis bis zum Beginn deines nächsten Zugs deiner RK hinzu.",
  "Präzisionsangriff (Precision Attack)": "Wenn du mit einem Angriffswurf scheiterst, kannst du einen Überlegenheitswürfel verbrauchen, mit ihm würfeln und das Ergebnis dem Angriffswurf hinzufügen, um diesen möglicherweise zu einem Treffer zu machen.",
  "Provozierender Angriff (Goading Attack)": "Wenn du eine Kreatur mit einem Angriffswurf triffst, kannst du einen Überlegenheitswürfel verbrauchen, um zu versuchen, das Ziel zu einem Angriff auf dich zu provozieren. Füge dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu. Das Ziel muss einen Weisheitsrettungswurf bestehen, oder es ist bis zum Ende deines nächsten Zugs bei Angriffswürfen gegen andere Ziele als dich im Nachteil.",
  "Riposte (Riposte)": "Wenn eine Kreatur dich mit einem Nahkampfangriffswurf verfehlt, kannst du eine Reaktion ausführen und einen Überlegenheitswürfel verbrauchen, um einen Nahkampfangriffswurf mit einer Waffe oder einem waffenlosen Angriff gegen die Kreatur auszuführen. Bei einem Treffer fügst du das Ergebnis des Überlegenheitswürfels dem Angriffsschaden hinzu.",
  "Schlachtruf (Rally)": "Als Bonusaktion kannst du einen Überlegenheitswürfel verbrauchen, um die Entschlossenheit eines Gefährten zu stärken. Wähle einen Verbündeten im Abstand von bis zu neun Metern von dir aus, der dich hören oder sehen kann. Diese Kreatur erhält temporäre Trefferpunkte in Höhe des Überlegenheitswürfelwurfs plus der Hälfte deiner Kämpferstufe (abgerundet).",
  "Schlag des Befehlshabers (Commander's Strike)": "Wenn du in deinem Zug die Angriffsaktion ausführst, kannst du einen deiner Angriffe damit ersetzen, dass du einem deiner Gefährten einen Angriff befiehlst. Wähle in diesem Fall eine bereitwillige Kreatur aus, die dich hören oder sehen kann, und verbrauche einen Überlegenheitswürfel. Die ausgewählte Kreatur kann sofort ihre Reaktion verwenden, um einen Angriff mit einer Waffe oder einen waffenlosen Angriff auszuführen. Bei einem Treffer fügt sie dem Schadenswurf das Ergebnis des Überlegenheitswürfels hinzu.",
  "Täuschungsmanöver (Feinting Attack)": "Als Bonusaktion kannst du einen Überlegenheitswürfel für ein Täuschungsmanöver verbrauchen. Wähle dazu eine Kreatur im Abstand von bis zu 1,5 Metern von dir als Ziel aus. In diesem Zug bist du bei deinem nächsten Angriffswurf gegen dieses Ziel im Vorteil. Wenn dein Angriff trifft, fügst du dem Schadenswurf des Angriffs das Ergebnis des Überlegenheitswürfels hinzu."
};

const CLASS_DECISIONS_DESCRIPTIONS = {
  "Beschützer (Übung mit Kriegswaffen & schwerer Rüstung)": "Du wurdest für den Kampf ausgebildet, daher hast du Übung im Umgang mit Kriegswaffen und Vertrautheit mit schwerer Rüstung.",
  "Thaumaturg (+1 Cantrip, Bonus auf Arkane Kunde/Religion)": "Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Klerikers. Außerdem gibt dir deine mystische Verbindung mit dem Göttlichen einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Religion) in Höhe deines Weisheitsmodifikators (mindestens +1).",
  "Hüter (Übung mit Kriegswaffen & mittelschwerer Rüstung)": "Du hast Übung im Umgang mit Kriegswaffen und Vertrautheit mit mittelschwerer Rüstung.",
  "Magier (+1 Cantrip, Bonus auf Arkane Kunde/Naturkunde)": "Du kennst einen zusätzlichen Zaubertrick aus der Zauberliste des Druiden. Außerdem gibt dir deine mystische Verbindung mit der Natur einen Bonus auf deine Intelligenzwürfe (Arkane Kunde oder Naturkunde) in Höhe deines Weisheitsmodifikators (mindestens +1).",
  "Pakt der Kette (Verbesserter Vertrauter)": "Du erlernst den Zauber Vertrauten finden und kannst ihn als Ritual wirken. Wenn du ihn wirkst, kannst du eine besondere Form für den Vertrauten wählen (z.B. Imp, Pseudodrache, Quasit oder Sphärenleser).",
  "Pakt des Buches (+3 Zaubertricks, Buch der Schatten)": "Dein Patron schenkt dir ein Buch der Schatten. Du erlernst drei zusätzliche Zaubertricks deiner Wahl von einer beliebigen Zauberliste. Wenn du das Buch hältst, kannst du diese Zaubertricks wirken.",
  "Pakt der Klinge (Charisma für Angriffe mit Paktwaffe)": "Du kannst als Bonusaktion eine Paktwaffe in deiner leeren Hand erschaffen oder eine magische Waffe an dich binden. Du hast Übung mit dieser Waffe und kannst dein Charisma anstelle von Stärke oder Geschicklichkeit für Angriffs- und Schadenswürfe verwenden."
};

function getManeuverDescription(name) {
  return MANEUVERS_DESCRIPTIONS[name] || "Keine Beschreibung verfügbar.";
}

function getClassDecisionDescription(name) {
  return CLASS_DECISIONS_DESCRIPTIONS[name] || "Keine Beschreibung verfügbar.";
}

