// editor.js - Handles the Database Editor Tab forms, listings, editing, and deleting (D&D 2024 updated)

import { db } from './db.js';

let changeCallback = null;

export function initDatabaseEditor(onDbChange) {
  changeCallback = onDbChange;

  // Sub-navigation within Editor
  const tabButtons = document.querySelectorAll('.editor-tab-btn');
  const subPanes = document.querySelectorAll('.editor-sub-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-editor-target');
      
      tabButtons.forEach(b => b.classList.remove('active'));
      subPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const pane = document.getElementById(targetId);
      if (pane) pane.classList.add('active');
    });
  });

  // Setup Class Spellcasting checkbox toggle
  const spellcasterCb = document.getElementById('class-is-spellcaster');
  const spellcastingGroup = document.getElementById('spellcasting-ability-group');
  if (spellcasterCb && spellcastingGroup) {
    spellcasterCb.addEventListener('change', () => {
      spellcastingGroup.style.display = spellcasterCb.checked ? 'block' : 'none';
    });
  }

  // Generate dynamic checkboxes needed in forms
  renderDynamicFormCheckboxes();

  // Setup form submission listeners
  setupRaceForm();
  setupClassForm();
  setupBackgroundForm();
  setupSpellForm();
  setupItemForm();
  setupFeatForm();
  setupSubclassAssignmentBtn();

  // Setup DB Backup / Restore & Reset
  setupDbBackupRestoreAndReset();

  // Setup search input listeners
  const spellsSearch = document.getElementById('editor-spells-search');
  if (spellsSearch) {
    spellsSearch.addEventListener('input', () => {
      renderSpellsList();
    });
  }

  const itemsSearch = document.getElementById('editor-items-search');
  if (itemsSearch) {
    itemsSearch.addEventListener('input', () => {
      renderItemsList();
    });
  }

  // Initial lists rendering
  renderEditorLists();
}

export function renderEditorLists() {
  renderRacesList();
  renderClassesList();
  renderBackgroundsList();
  renderFeatsList();
  renderSpellsList();
  renderItemsList();
}

function notifyDbChange() {
  if (changeCallback) changeCallback();
}

// RENDER DYNAMIC FORM CHECKBOXES (Skills, Spell classes, etc.)
function renderDynamicFormCheckboxes() {
  // 1. Background Skills Checkboxes
  const bgSkillsContainer = document.getElementById('bg-skills-checkboxes');
  if (bgSkillsContainer) {
    bgSkillsContainer.innerHTML = '';
    const skills = db.getSkills();
    Object.entries(skills).forEach(([key, info]) => {
      bgSkillsContainer.innerHTML += `
        <label><input type="checkbox" name="bg-skill" value="${key}"> ${info.name}</label>
      `;
    });
  }

  // 2. Spell Classes Checkboxes
  const spellClassesContainer = document.getElementById('spell-classes-checkboxes');
  if (spellClassesContainer) {
    spellClassesContainer.innerHTML = '';
    const classes = db.getClasses().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
    classes.forEach(cls => {
      spellClassesContainer.innerHTML += `
        <label><input type="checkbox" name="spell-class" value="${cls.id}"> ${cls.name}</label>
      `;
    });
  }

  // 4. Background Feat Dropdown Select
  const bgFeatSelect = document.getElementById('bg-feat-select');
  if (bgFeatSelect) {
    const currentVal = bgFeatSelect.value;
    bgFeatSelect.innerHTML = '<option value="">- Benutzerdefiniertes Talent (Freitext unten) -</option>';
    const feats = db.getFeats().filter(f => f.category === 'Herkunft').sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
    feats.forEach(feat => {
      bgFeatSelect.innerHTML += `<option value="${feat.id}">${feat.name}</option>`;
    });
    bgFeatSelect.value = currentVal;
    
    // Setup autofill on change
    if (!bgFeatSelect.dataset.listenerAttached) {
      bgFeatSelect.dataset.listenerAttached = 'true';
      bgFeatSelect.addEventListener('change', () => {
        const featId = bgFeatSelect.value;
        if (featId) {
          const feat = db.getFeats().find(f => f.id === featId);
          if (feat) {
            document.getElementById('bg-feat-name-input').value = feat.name;
            document.getElementById('bg-feat-desc-input').value = feat.description;
          }
        }
      });
    }
  }

  // 3. Race Spells Checkboxes
  const raceSpellsContainer = document.getElementById('race-spells-checkboxes');
  if (raceSpellsContainer) {
    raceSpellsContainer.innerHTML = '';
    const spells = db.getSpells().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
    spells.forEach(spell => {
      const lvlText = spell.level === 0 ? 'Trick' : `Grad ${spell.level}`;
      raceSpellsContainer.innerHTML += `
        <label style="display: flex; align-items: center; gap: 6px; font-weight: normal;" title="${spell.details}">
          <input type="checkbox" name="race-granted-spell" value="${spell.id}"> ${spell.name} (${lvlText})
        </label>
      `;
    });
  }
}

// HELPERS FOR EDIT MODES
function enterEditMode(type, item) {
  const title = document.getElementById(`form-${type}-title`);
  const submitBtn = document.getElementById(`btn-submit-${type}`);
  const cancelBtn = document.getElementById(`btn-cancel-${type}`);
  const hiddenId = document.getElementById(`edit-${type}-id`);

  if (hiddenId) hiddenId.value = item.id;
  if (title) title.innerText = `${item.name} bearbeiten`;
  if (submitBtn) submitBtn.innerText = 'Änderungen speichern';
  if (cancelBtn) {
    cancelBtn.style.display = 'inline-flex';
    cancelBtn.onclick = () => exitEditMode(type);
  }
}

function exitEditMode(type) {
  const form = document.getElementById(`form-add-${type}`);
  if (form) form.reset();

  const title = document.getElementById(`form-${type}-title`);
  const submitBtn = document.getElementById(`btn-submit-${type}`);
  const cancelBtn = document.getElementById(`btn-cancel-${type}`);
  const hiddenId = document.getElementById(`edit-${type}-id`);

  if (hiddenId) hiddenId.value = '';
  if (title) {
    const titles = {
      race: 'Neues Volk anlegen',
      class: 'Neue Klasse anlegen',
      background: 'Neuen Hintergrund anlegen',
      feat: 'Neues Talent anlegen',
      spell: 'Neuen Zauberspruch anlegen',
      item: 'Neuen Ausrüstungsgegenstand anlegen'
    };
    title.innerText = titles[type] || 'Neues Element anlegen';
  }
  if (submitBtn) {
    const btnTexts = {
      race: 'Volk hinzufügen',
      class: 'Klasse hinzufügen',
      background: 'Hintergrund hinzufügen',
      feat: 'Talent hinzufügen',
      spell: 'Zauber hinzufügen',
      item: 'Gegenstand hinzufügen'
    };
    submitBtn.innerText = btnTexts[type] || 'Hinzufügen';
  }
  if (cancelBtn) cancelBtn.style.display = 'none';

  if (type === 'class') {
    const spellcastingGroup = document.getElementById('spellcasting-ability-group');
    if (spellcastingGroup) spellcastingGroup.style.display = 'none';
  }
  if (type === 'race') {
    const traitsContainer = document.getElementById('race-traits-container');
    if (traitsContainer) {
      traitsContainer.innerHTML = '';
      createTraitInputField('', '');
    }
    const subracesContainer = document.getElementById('race-subraces-container');
    if (subracesContainer) {
      subracesContainer.innerHTML = '';
    }
  }
  if (type === 'item') {
    const masteryGroup = document.getElementById('item-mastery-group');
    if (masteryGroup) masteryGroup.style.display = 'none';
  }
  if (type === 'spell') {
    const assignContainer = document.getElementById('spell-subclass-assignments-container');
    if (assignContainer) assignContainer.innerHTML = '';
  }
}

// Helper to create a trait input field in race form
function createTraitInputField(traitNameVal = '', traitDescVal = '') {
  const container = document.getElementById('race-traits-container');
  if (!container) return;

  const entry = document.createElement('div');
  entry.className = 'race-trait-entry';
  entry.style.cssText = 'border-left: 2px solid var(--color-accent); padding-left: 14px; margin-bottom: 15px; position: relative; display: flex; flex-direction: column; gap: 8px;';

  entry.innerHTML = `
    <button type="button" class="btn-remove-trait" style="position: absolute; right: 0; top: 0; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.1rem; transition: color var(--transition-fast);" title="Merkmal entfernen">
      <i class="fa-solid fa-xmark"></i>
    </button>
    <div style="display: flex; flex-direction: column; gap: 4px; padding-right: 25px;">
      <label style="font-size: 0.75rem; text-transform: uppercase; font-weight: 600; color: var(--color-text-muted);">Merkmal Name</label>
      <input type="text" class="race-trait-name-input" placeholder="z.B. Dunkelsicht" value="${traitNameVal}" style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white;" required>
    </div>
    <div style="display: flex; flex-direction: column; gap: 4px; padding-right: 25px;">
      <label style="font-size: 0.75rem; text-transform: uppercase; font-weight: 600; color: var(--color-text-muted);">Beschreibung</label>
      <textarea class="race-trait-desc-input" rows="2" placeholder="z.B. Du kannst im Dunkeln 60 Fuß weit sehen." style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white; resize: vertical;" required>${traitDescVal}</textarea>
    </div>
  `;

  const btnRemove = entry.querySelector('.btn-remove-trait');
  btnRemove.addEventListener('mouseenter', () => {
    btnRemove.style.color = 'var(--color-primary)';
  });
  btnRemove.addEventListener('mouseleave', () => {
    btnRemove.style.color = 'var(--color-text-muted)';
  });

  btnRemove.addEventListener('click', () => {
    entry.remove();
  });

  container.appendChild(entry);
}

// Helper to create a subrace input block in race form
function createSubraceInputField(subraceObj = null) {
  const container = document.getElementById('race-subraces-container');
  if (!container) return;

  const entry = document.createElement('div');
  entry.className = 'race-subrace-entry';
  entry.style.cssText = 'border-left: 2px solid var(--color-accent); padding-left: 14px; margin-top: 15px; margin-bottom: 25px; position: relative; display: flex; flex-direction: column; gap: 8px; background: rgba(255,255,255,0.01); padding: 15px; border-radius: var(--border-radius); border: 1px solid var(--color-border);';

  // Get values or defaults
  const name = subraceObj ? subraceObj.name : '';
  const desc = subraceObj ? subraceObj.description : '';
  const traitName = (subraceObj && subraceObj.traits && subraceObj.traits[0]) ? subraceObj.traits[0].name : '';
  const traitDesc = (subraceObj && subraceObj.traits && subraceObj.traits[0]) ? subraceObj.traits[0].description : '';
  const ability = subraceObj ? (subraceObj.spellcastingAbility || '') : '';
  const spells = subraceObj ? (subraceObj.grantedSpells || []) : [];

  entry.setAttribute('data-subrace-id', subraceObj ? subraceObj.id : '');

  entry.innerHTML = `
    <button type="button" class="btn-remove-subrace" style="position: absolute; right: 10px; top: 10px; background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; font-size: 1.2rem; transition: color var(--transition-fast);" title="Abstammung entfernen">
      <i class="fa-solid fa-trash"></i>
    </button>
    <h4 style="color: var(--color-accent); font-size: 0.95rem; text-transform: uppercase; margin-bottom: 5px;">Abstammung</h4>
    
    <div class="form-group">
      <label>Name der Abstammung</label>
      <input type="text" class="subrace-name-input" placeholder="z.B. Waldelf" value="${name}" required style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white;">
    </div>
    
    <div class="form-group">
      <label>Beschreibung</label>
      <textarea class="subrace-desc-input" rows="2" placeholder="Die Geschichte dieser Abstammung..." style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white; resize: vertical;">${desc}</textarea>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
      <div class="form-group">
        <label>Merkmal Name</label>
        <input type="text" class="subrace-trait-name-input" placeholder="z.B. Waldelfen-Magie" value="${traitName}" style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white;">
      </div>
      <div class="form-group">
        <label>Zauberattribut</label>
        <select class="subrace-spellcasting-ability-input" style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white;">
          <option value="" ${ability === '' ? 'selected' : ''}>Keines</option>
          <option value="str" ${ability === 'str' ? 'selected' : ''}>Stärke (STR)</option>
          <option value="dex" ${ability === 'dex' ? 'selected' : ''}>Geschicklichkeit (DEX)</option>
          <option value="con" ${ability === 'con' ? 'selected' : ''}>Konstitution (CON)</option>
          <option value="int" ${ability === 'int' ? 'selected' : ''}>Intelligenz (INT)</option>
          <option value="wis" ${ability === 'wis' ? 'selected' : ''}>Weisheit (WIS)</option>
          <option value="cha" ${ability === 'cha' ? 'selected' : ''}>Charisma (CHA)</option>
        </select>
      </div>
    </div>

    <div class="form-group">
      <label>Merkmal Beschreibung</label>
      <textarea class="subrace-trait-desc-input" rows="2" placeholder="Was bewirkt dieses Merkmal?" style="background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 12px; color: white; resize: vertical;">${traitDesc}</textarea>
    </div>

    <div class="form-group" style="margin-top: 5px;">
      <label>Gewährte Zauber</label>
      <div class="subrace-spells-container" style="display: flex; flex-direction: column; gap: 8px;">
        <!-- Dynamic spell rows -->
      </div>
      <button type="button" class="btn-add-subrace-spell btn btn-secondary btn-sm" style="margin-top: 5px; width: fit-content; align-self: flex-start; display: flex; align-items: center; gap: 4px;">
        <i class="fa-solid fa-plus"></i> Zauber hinzufügen
      </button>
    </div>
  `;

  // Setup subrace delete button
  const btnRemove = entry.querySelector('.btn-remove-subrace');
  btnRemove.addEventListener('mouseenter', () => btnRemove.style.color = 'var(--color-primary)');
  btnRemove.addEventListener('mouseleave', () => btnRemove.style.color = 'var(--color-text-muted)');
  btnRemove.addEventListener('click', () => entry.remove());

  // Setup subrace spells container and add button
  const spellsContainer = entry.querySelector('.subrace-spells-container');
  const btnAddSpell = entry.querySelector('.btn-add-subrace-spell');

  const addSpellRow = (spellId = '', levelReq = 1) => {
    const spellRow = document.createElement('div');
    spellRow.className = 'subrace-spell-row';
    spellRow.style.cssText = 'display: flex; gap: 10px; align-items: center;';

    const allSpells = db.getSpells().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
    const optionsHtml = allSpells.map(s => `
      <option value="${s.id}" ${s.id === spellId ? 'selected' : ''}>${s.name} (Grad ${s.level})</option>
    `).join('');

    spellRow.innerHTML = `
      <select class="subrace-spell-select" style="flex: 1; background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 6px 10px; color: white;">
        <option value="">- Zauber wählen -</option>
        ${optionsHtml}
      </select>
      <div style="display: flex; align-items: center; gap: 5px;">
        <span style="font-size: 0.75rem; color: var(--color-text-muted); white-space: nowrap;">Stufe:</span>
        <input type="number" class="subrace-spell-level-input" min="1" max="20" value="${levelReq}" style="width: 50px; text-align: center; background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 6px; color: white;">
      </div>
      <button type="button" class="btn-remove-subrace-spell" style="background: transparent; border: none; color: var(--color-text-muted); cursor: pointer; transition: color var(--transition-fast);" title="Zauber entfernen">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;

    const btnRemoveSpell = spellRow.querySelector('.btn-remove-subrace-spell');
    btnRemoveSpell.addEventListener('mouseenter', () => btnRemoveSpell.style.color = 'var(--color-primary)');
    btnRemoveSpell.addEventListener('mouseleave', () => btnRemoveSpell.style.color = 'var(--color-text-muted)');
    btnRemoveSpell.addEventListener('click', () => spellRow.remove());

    spellsContainer.appendChild(spellRow);
  };

  // Populate existing spells
  spells.forEach(s => {
    const sId = typeof s === 'string' ? s : s.spellId;
    const lReq = typeof s === 'string' ? 1 : (s.levelReq || 1);
    addSpellRow(sId, lReq);
  });

  // Spell add button listener
  btnAddSpell.addEventListener('click', (e) => {
    e.preventDefault();
    addSpellRow('', 1);
  });

  container.appendChild(entry);
}

// --- RACES SECTION ---
function setupRaceForm() {
  const form = document.getElementById('form-add-race');
  if (!form) return;

  // Initialize with one empty trait field if container is empty
  const traitsContainer = document.getElementById('race-traits-container');
  if (traitsContainer && traitsContainer.children.length === 0) {
    createTraitInputField('', '');
  }

  const addTraitBtn = document.getElementById('btn-add-race-trait');
  if (addTraitBtn) {
    addTraitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      createTraitInputField('', '');
    });
  }

  const addSubraceBtn = document.getElementById('btn-add-race-subrace');
  if (addSubraceBtn) {
    addSubraceBtn.addEventListener('click', (e) => {
      e.preventDefault();
      createSubraceInputField();
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-race-id').value;
    const name = document.getElementById('race-name-input').value.trim();
    const speed = parseInt(document.getElementById('race-speed-input').value) || 30;

    const languagesRaw = document.getElementById('race-languages-input').value;
    const languages = languagesRaw ? languagesRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Gemeinsprache'];

    const spellcastingAbility = document.getElementById('race-spellcasting-ability-input').value;
    const grantedSpells = Array.from(document.querySelectorAll('input[name="race-granted-spell"]:checked')).map(cb => cb.value);

    const traits = [];
    document.querySelectorAll('.race-trait-entry').forEach(entry => {
      const tName = entry.querySelector('.race-trait-name-input').value.trim();
      const tDesc = entry.querySelector('.race-trait-desc-input').value.trim();
      if (tName && tDesc) {
        traits.push({ name: tName, description: tDesc });
      }
    });

    const subraces = [];
    document.querySelectorAll('.race-subrace-entry').forEach(entry => {
      const subName = entry.querySelector('.subrace-name-input').value.trim();
      const subDesc = entry.querySelector('.subrace-desc-input').value.trim();
      const subTraitName = entry.querySelector('.subrace-trait-name-input').value.trim();
      const subTraitDesc = entry.querySelector('.subrace-trait-desc-input').value.trim();
      const subAbility = entry.querySelector('.subrace-spellcasting-ability-input').value;

      const subSpells = [];
      entry.querySelectorAll('.subrace-spell-row').forEach(row => {
        const spellId = row.querySelector('.subrace-spell-select').value;
        const levelReq = parseInt(row.querySelector('.subrace-spell-level-input').value) || 1;
        if (spellId) {
          subSpells.push({ spellId, levelReq });
        }
      });

      if (subName) {
        const subId = entry.getAttribute('data-subrace-id') || ('subrace_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9));
        const subTraits = [];
        if (subTraitName && subTraitDesc) {
          subTraits.push({ name: subTraitName, description: subTraitDesc });
        }
        subraces.push({
          id: subId,
          name: subName,
          description: subDesc,
          traits: subTraits,
          spellcastingAbility: subAbility,
          grantedSpells: subSpells
        });
      }
    });

    const raceData = {
      name,
      speed,
      abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
      languages,
      traits,
      spellcastingAbility,
      grantedSpells,
      subraces
    };

    if (editId) {
      raceData.id = editId;
      db.updateRace(raceData);
      exitEditMode('race');
      alert(`Volk "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addRace(raceData);
      form.reset();
      if (traitsContainer) {
        traitsContainer.innerHTML = '';
        createTraitInputField('', '');
      }
      const subracesContainer = document.getElementById('race-subraces-container');
      if (subracesContainer) {
        subracesContainer.innerHTML = '';
      }
    }

    renderRacesList();
    notifyDbChange();
  });
}

function renderRacesList() {
  const container = document.getElementById('editor-races-list');
  if (!container) return;

  const races = db.getRaces().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  races.forEach(race => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';

    const editBtnHtml = `<button class="btn-edit-db btn-edit-race" data-id="${race.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-race" data-id="${race.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${race.name} ${race.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>Geschwindigkeit: ${race.speed} Fuß | Sprachen: ${race.languages.join(', ')}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-race').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getRaces().find(r => r.id === id);
      if (item) {
        exitEditMode('race');
        enterEditMode('race', item);
        
        document.getElementById('race-name-input').value = item.name;
        document.getElementById('race-speed-input').value = item.speed;
        document.getElementById('race-languages-input').value = item.languages.join(', ');
        document.getElementById('race-spellcasting-ability-input').value = item.spellcastingAbility || '';
        document.querySelectorAll('input[name="race-granted-spell"]').forEach(cb => {
          cb.checked = item.grantedSpells ? item.grantedSpells.includes(cb.value) : false;
        });

        const traitsContainer = document.getElementById('race-traits-container');
        if (traitsContainer) {
          traitsContainer.innerHTML = '';
          if (item.traits && item.traits.length > 0) {
            item.traits.forEach(t => {
              createTraitInputField(t.name, t.description);
            });
          } else {
            createTraitInputField('', '');
          }
        }

        const subracesContainer = document.getElementById('race-subraces-container');
        if (subracesContainer) {
          subracesContainer.innerHTML = '';
          if (item.subraces && item.subraces.length > 0) {
            item.subraces.forEach(sub => {
              createSubraceInputField(sub);
            });
          }
        }
      }
    });
  });

  container.querySelectorAll('.btn-delete-race').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du dieses Volk wirklich löschen?')) {
        db.deleteRace(id);
        renderRacesList();
        notifyDbChange();
      }
    });
  });
}

// --- CLASSES SECTION ---
function setupClassForm() {
  const form = document.getElementById('form-add-class');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-class-id').value;

    const name = document.getElementById('class-name-input').value.trim();
    const hitDie = parseInt(document.getElementById('class-hitdie-input').value) || 8;
    
    const savesCheckboxes = document.querySelectorAll('input[name="class-save"]:checked');
    const savingThrows = Array.from(savesCheckboxes).map(cb => cb.value);

    if (savingThrows.length !== 2) {
      alert('Bitte wähle genau 2 Rettungswürfe aus!');
      return;
    }

    const skillsCount = parseInt(document.getElementById('class-skills-count').value) || 2;
    const isSpellcaster = document.getElementById('class-is-spellcaster').checked;
    const spellcastingAbility = isSpellcaster ? document.getElementById('class-spellcasting-ability').value : '';

    const existingClass = editId ? db.getClasses().find(c => c.id === editId) : null;

    const features = [];
    const featureName = document.getElementById('class-feature-name').value.trim();
    const featureDesc = document.getElementById('class-feature-desc').value.trim();
    if (featureName && featureDesc) {
      features.push({ level: 1, name: featureName, description: featureDesc });
    }
    if (existingClass && existingClass.features) {
      existingClass.features.forEach(f => {
        if (f.level >= 2) {
          features.push(f);
        }
      });
    }

    const classData = {
      name,
      hitDie,
      savingThrows,
      armorProficiencies: existingClass && existingClass.armorProficiencies ? existingClass.armorProficiencies : (hitDie >= 10 ? ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'] : ['Leichte Rüstung']),
      weaponProficiencies: existingClass && existingClass.weaponProficiencies ? existingClass.weaponProficiencies : (hitDie >= 10 ? ['Einfache Waffen', 'Kriegswaffen'] : ['Einfache Waffen']),
      isSpellcaster,
      spellcastingAbility,
      skillChoices: existingClass && existingClass.skillChoices ? { ...existingClass.skillChoices, count: skillsCount } : {
        count: skillsCount,
        options: ['athletics', 'acrobatics', 'sleight_of_hand', 'stealth', 'arcana', 'history', 'investigation', 'nature', 'religion', 'insight', 'perception', 'survival', 'persuasion']
      },
      features
    };

    if (existingClass && existingClass.subclasses) {
      classData.subclasses = existingClass.subclasses;
    }

    if (editId) {
      classData.id = editId;
      db.updateClass(classData);
      exitEditMode('class');
      alert(`Klasse "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addClass(classData);
      form.reset();
    }

    renderDynamicFormCheckboxes();
    renderClassesList();
    notifyDbChange();
  });
}

function renderClassesList() {
  const container = document.getElementById('editor-classes-list');
  if (!container) return;

  const classes = db.getClasses().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  classes.forEach(cls => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';
    
    const saves = cls.savingThrows.map(s => s.toUpperCase()).join(', ');
    const spellcasterText = cls.isSpellcaster ? `| Zauberwirker (${cls.spellcastingAbility.toUpperCase()})` : '';

    const editBtnHtml = `<button class="btn-edit-db btn-edit-class" data-id="${cls.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-class" data-id="${cls.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${cls.name} ${cls.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>Trefferwürfel: W${cls.hitDie} | Rettungswürfe: ${saves} ${spellcasterText}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-class').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getClasses().find(c => c.id === id);
      if (item) {
        exitEditMode('class');
        enterEditMode('class', item);
        
        document.getElementById('class-name-input').value = item.name;
        document.getElementById('class-hitdie-input').value = item.hitDie;
        document.getElementById('class-skills-count').value = item.skillChoices.count;
        
        document.querySelectorAll('input[name="class-save"]').forEach(cb => {
          cb.checked = item.savingThrows.includes(cb.value);
        });

        const spellcasterCb = document.getElementById('class-is-spellcaster');
        spellcasterCb.checked = item.isSpellcaster;
        const spellcastingGroup = document.getElementById('spellcasting-ability-group');
        
        if (item.isSpellcaster) {
          spellcastingGroup.style.display = 'block';
          document.getElementById('class-spellcasting-ability').value = item.spellcastingAbility || 'int';
        } else {
          spellcastingGroup.style.display = 'none';
        }

        if (item.features && item.features.length > 0) {
          document.getElementById('class-feature-name').value = item.features[0].name;
          document.getElementById('class-feature-desc').value = item.features[0].description;
        } else {
          document.getElementById('class-feature-name').value = '';
          document.getElementById('class-feature-desc').value = '';
        }
      }
    });
  });

  container.querySelectorAll('.btn-delete-class').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du diese Klasse wirklich löschen?')) {
        db.deleteClass(id);
        renderClassesList();
        renderDynamicFormCheckboxes();
        notifyDbChange();
      }
    });
  });
}

// --- BACKGROUNDS SECTION ---
function setupBackgroundForm() {
  const form = document.getElementById('form-add-background');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-background-id').value;

    const name = document.getElementById('bg-name-input').value.trim();
    const description = document.getElementById('bg-desc-input').value.trim();
    
    const statsCheckboxes = document.querySelectorAll('input[name="bg-eligible-stat"]:checked');
    const eligibleStats = Array.from(statsCheckboxes).map(cb => cb.value);

    if (eligibleStats.length === 0 || eligibleStats.length > 3) {
      alert('Bitte wähle mindestens 1 und maximal 3 Attribute für den Boni-Pool aus!');
      return;
    }

    const skillsCheckboxes = document.querySelectorAll('input[name="bg-skill"]:checked');
    const skills = Array.from(skillsCheckboxes).map(cb => cb.value);

    if (skills.length !== 2) {
      alert('Bitte wähle genau 2 Fertigkeiten aus, die der Hintergrund gewährt!');
      return;
    }

    const featName = document.getElementById('bg-feat-name-input').value.trim() || 'Hintergrund-Talent';
    const featDesc = document.getElementById('bg-feat-desc-input').value.trim() || 'Beschreibung des Talents.';
    const featId = document.getElementById('bg-feat-select').value;

    const bgData = {
      name,
      eligibleStats,
      skills,
      featId,
      featName,
      featDesc,
      description
    };

    if (editId) {
      bgData.id = editId;
      db.updateBackground(bgData);
      exitEditMode('background');
      alert(`Hintergrund "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addBackground(bgData);
      form.reset();
    }

    renderBackgroundsList();
    notifyDbChange();
  });
}

function renderBackgroundsList() {
  const container = document.getElementById('editor-backgrounds-list');
  if (!container) return;

  const bgs = db.getBackgrounds().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  bgs.forEach(bg => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';
    
    const eligibleStats = bg.eligibleStats || [];
    const stats = eligibleStats.map(s => s.toUpperCase()).join(', ');
    
    const bgSkills = bg.skills || [];
    const skills = bgSkills.map(s => {
      const sk = db.getSkills()[s];
      return sk ? sk.name : s;
    }).join(', ');

    const editBtnHtml = `<button class="btn-edit-db btn-edit-background" data-id="${bg.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-background" data-id="${bg.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${bg.name || 'Unbekannt'} ${bg.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>Boni aus: ${stats} | Skills: ${skills}</p>
        <p style="font-size:0.75rem; color:var(--color-accent)">Talent: ${bg.featName || 'Keines'}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-background').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getBackgrounds().find(b => b.id === id);
      if (item) {
        exitEditMode('background');
        enterEditMode('background', item);
        
        document.getElementById('bg-name-input').value = item.name;
        document.getElementById('bg-desc-input').value = item.description || '';
        document.getElementById('bg-feat-name-input').value = item.featName || '';
        document.getElementById('bg-feat-desc-input').value = item.featDesc || '';
        document.getElementById('bg-feat-select').value = item.featId || '';
        
        const eligibleStats = item.eligibleStats || [];
        document.querySelectorAll('input[name="bg-eligible-stat"]').forEach(cb => {
          cb.checked = eligibleStats.includes(cb.value);
        });

        const bgSkills = item.skills || [];
        document.querySelectorAll('input[name="bg-skill"]').forEach(cb => {
          cb.checked = bgSkills.includes(cb.value);
        });
      }
    });
  });

  container.querySelectorAll('.btn-delete-background').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du diesen Hintergrund wirklich löschen?')) {
        db.deleteBackground(id);
        renderBackgroundsList();
        notifyDbChange();
      }
    });
  });
}

// --- SPELLS SECTION ---

/**
 * Renders one subclass-assignment row inside the spell editor.
 * @param {string} classId   - pre-selected class id (or '')
 * @param {string} subclassId - pre-selected subclass id (or '')
 * @param {number} levelReq  - minimum level (default 1)
 */
function renderSubclassAssignmentRow(classId = '', subclassId = '', levelReq = 1) {
  const container = document.getElementById('spell-subclass-assignments-container');
  if (!container) return;

  const row = document.createElement('div');
  row.className = 'subclass-assignment-row';
  row.style.cssText = 'display: flex; gap: 8px; align-items: center; background: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 8px 10px;';

  const allClasses = db.getClasses().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));

  // --- Class dropdown ---
  const classSelect = document.createElement('select');
  classSelect.className = 'subclass-assignment-class';
  classSelect.style.cssText = 'background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 6px 10px; color: white; flex: 1;';
  classSelect.innerHTML = '<option value="">-- Klasse --</option>' +
    allClasses.map(c => `<option value="${c.id}" ${c.id === classId ? 'selected' : ''}>${c.name}</option>`).join('');

  // --- Subclass dropdown (dynamically populated) ---
  const subclassSelect = document.createElement('select');
  subclassSelect.className = 'subclass-assignment-subclass';
  subclassSelect.style.cssText = 'background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 6px 10px; color: white; flex: 1;';

  const populateSubclasses = (selectedClassId, selectedSubId) => {
    subclassSelect.innerHTML = '<option value="">-- Unterklasse --</option>';
    if (!selectedClassId) return;
    const cls = allClasses.find(c => c.id === selectedClassId);
    if (cls && cls.subclasses && cls.subclasses.length > 0) {
      cls.subclasses.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub.id;
        opt.textContent = sub.name;
        if (sub.id === selectedSubId) opt.selected = true;
        subclassSelect.appendChild(opt);
      });
    }
  };
  populateSubclasses(classId, subclassId);

  classSelect.addEventListener('change', () => {
    populateSubclasses(classSelect.value, '');
  });

  // --- Level requirement input ---
  const levelInput = document.createElement('input');
  levelInput.type = 'number';
  levelInput.className = 'subclass-assignment-level';
  levelInput.min = 1;
  levelInput.max = 20;
  levelInput.value = levelReq;
  levelInput.title = 'Mindest-Stufe (Level)';
  levelInput.placeholder = 'Stufe';
  levelInput.style.cssText = 'background-color: var(--color-bg-dark); border: 1px solid var(--color-border); border-radius: var(--border-radius); padding: 6px 8px; color: white; width: 68px;';

  // --- Delete button ---
  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.innerHTML = '<i class="fa-solid fa-times"></i>';
  deleteBtn.title = 'Zuordnung entfernen';
  deleteBtn.style.cssText = 'background: none; border: 1px solid var(--color-danger, #dc3545); color: var(--color-danger, #dc3545); border-radius: 4px; padding: 4px 8px; cursor: pointer; flex-shrink: 0;';
  deleteBtn.addEventListener('click', () => row.remove());

  row.appendChild(classSelect);
  row.appendChild(subclassSelect);
  row.appendChild(levelInput);
  row.appendChild(deleteBtn);
  container.appendChild(row);
}

/** Sets up the "Add subclass assignment" button listener */
function setupSubclassAssignmentBtn() {
  const btn = document.getElementById('btn-add-subclass-assignment');
  if (btn && !btn.dataset.listenerAttached) {
    btn.dataset.listenerAttached = 'true';
    btn.addEventListener('click', () => renderSubclassAssignmentRow());
  }
}

function setupSpellForm() {
  const form = document.getElementById('form-add-spell');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-spell-id').value;

    const name = document.getElementById('spell-name-input').value.trim();
    const level = parseInt(document.getElementById('spell-level-input').value) || 0;
    const school = document.getElementById('spell-school-input').value.trim() || 'Allgemein';
    const pageVal = document.getElementById('spell-page-input').value;
    const page = pageVal ? parseInt(pageVal) : null;
    const details = document.getElementById('spell-details-input').value.trim();
    
    const classCheckboxes = document.querySelectorAll('input[name="spell-class"]:checked');
    const classes = Array.from(classCheckboxes).map(cb => cb.value);

    if (classes.length === 0) {
      alert('Bitte wähle mindestens eine Klasse aus, die diesen Zauber wirken kann!');
      return;
    }

    // Collect subclass assignments from dynamic rows
    const subclassAssignments = [];
    document.querySelectorAll('.subclass-assignment-row').forEach(row => {
      const cId = row.querySelector('.subclass-assignment-class').value;
      const sId = row.querySelector('.subclass-assignment-subclass').value;
      const lvl = parseInt(row.querySelector('.subclass-assignment-level').value) || 1;
      if (cId && sId) {
        subclassAssignments.push({ classId: cId, subclassId: sId, levelReq: lvl });
      }
    });

    const spellData = {
      name,
      level,
      school,
      page,
      details,
      classes,
      subclassAssignments
    };

    if (editId) {
      spellData.id = editId;
      db.updateSpell(spellData);
      exitEditMode('spell');
      alert(`Zauber "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addSpell(spellData);
      form.reset();
    }

    renderSpellsList();
    renderDynamicFormCheckboxes();
    notifyDbChange();
  });
}

function renderSpellsList() {
  const container = document.getElementById('editor-spells-list');
  if (!container) return;

  const searchInput = document.getElementById('editor-spells-search');
  const filterText = searchInput ? searchInput.value.trim().toLowerCase() : '';

  let spells = db.getSpells();
  if (filterText) {
    spells = spells.filter(s => 
      (s.name && s.name.toLowerCase().includes(filterText)) ||
      (s.school && s.school.toLowerCase().includes(filterText)) ||
      (s.details && s.details.toLowerCase().includes(filterText))
    );
  }

  container.innerHTML = '';

  spells.forEach(spell => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';
    
    const classes = spell.classes.map(cid => {
      const c = db.getClasses().find(cls => cls.id === cid);
      return c ? c.name : cid;
    }).join(', ');

    let lvlText = spell.level === 0 ? 'Zaubertrick' : `Grad ${spell.level}`;
    if (spell.page) {
      lvlText += ` | S. ${spell.page}`;
    }

    const editBtnHtml = `<button class="btn-edit-db btn-edit-spell" data-id="${spell.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-spell" data-id="${spell.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${spell.name} ${spell.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>${lvlText} (${spell.school}) | Klassen: ${classes}</p>
        <p style="font-size:0.75rem; color:var(--color-text-muted);">${spell.details}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-spell').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getSpells().find(s => s.id === id);
      if (item) {
        exitEditMode('spell');
        enterEditMode('spell', item);
        
        document.getElementById('spell-name-input').value = item.name;
        document.getElementById('spell-level-input').value = item.level;
        document.getElementById('spell-school-input').value = item.school || '';
        document.getElementById('spell-page-input').value = item.page || '';
        document.getElementById('spell-details-input').value = item.details;
        
        document.querySelectorAll('input[name="spell-class"]').forEach(cb => {
          cb.checked = item.classes.includes(cb.value);
        });

        // Load existing subclass assignments into the UI
        const assignContainer = document.getElementById('spell-subclass-assignments-container');
        if (assignContainer) {
          assignContainer.innerHTML = '';
          const assignments = item.subclassAssignments || [];
          assignments.forEach(a => renderSubclassAssignmentRow(a.classId, a.subclassId, a.levelReq || 1));
        }
      }
    });
  });

  container.querySelectorAll('.btn-delete-spell').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du diesen Zauber wirklich löschen?')) {
        db.deleteSpell(id);
        renderSpellsList();
        notifyDbChange();
      }
    });
  });
}


// --- EQUIPMENT SECTION ---
function setupItemForm() {
  const form = document.getElementById('form-add-item');
  if (!form) return;

  const categorySelect = document.getElementById('item-category-input');
  const masteryGroup = document.getElementById('item-mastery-group');
  const weapontypeGroup = document.getElementById('item-weapontype-group');
  const armortypeGroup = document.getElementById('item-armortype-group');
  
  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      const val = categorySelect.value;
      if (val === 'Waffe') {
        if (masteryGroup) masteryGroup.style.display = 'block';
        if (weapontypeGroup) weapontypeGroup.style.display = 'block';
        if (armortypeGroup) {
          armortypeGroup.style.display = 'none';
          const armortypeInput = document.getElementById('item-armortype-input');
          if (armortypeInput) armortypeInput.value = '';
        }
      } else if (val === 'Rüstung') {
        if (masteryGroup) {
          masteryGroup.style.display = 'none';
          const masteryInput = document.getElementById('item-mastery-input');
          if (masteryInput) masteryInput.value = '';
        }
        if (weapontypeGroup) {
          weapontypeGroup.style.display = 'none';
          const weapontypeInput = document.getElementById('item-weapontype-input');
          if (weapontypeInput) weapontypeInput.value = '';
        }
        if (armortypeGroup) armortypeGroup.style.display = 'block';
      } else {
        if (masteryGroup) {
          masteryGroup.style.display = 'none';
          const masteryInput = document.getElementById('item-mastery-input');
          if (masteryInput) masteryInput.value = '';
        }
        if (weapontypeGroup) {
          weapontypeGroup.style.display = 'none';
          const weapontypeInput = document.getElementById('item-weapontype-input');
          if (weapontypeInput) weapontypeInput.value = '';
        }
        if (armortypeGroup) {
          armortypeGroup.style.display = 'none';
          const armortypeInput = document.getElementById('item-armortype-input');
          if (armortypeInput) armortypeInput.value = '';
        }
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-item-id').value;

    const name = document.getElementById('item-name-input').value.trim();
    const category = document.getElementById('item-category-input').value;
    const weight = parseFloat(document.getElementById('item-weight-input').value) || 0;
    const details = document.getElementById('item-details-input').value.trim();

    const itemData = {
      name,
      category,
      weight,
      details
    };
    if (category === 'Waffe') {
      const masteryInput = document.getElementById('item-mastery-input');
      itemData.mastery = masteryInput ? masteryInput.value : '';
      const weapontypeInput = document.getElementById('item-weapontype-input');
      itemData.weaponType = weapontypeInput ? weapontypeInput.value : '';
    } else if (category === 'Rüstung') {
      const armortypeInput = document.getElementById('item-armortype-input');
      itemData.armorType = armortypeInput ? armortypeInput.value : '';
    }

    if (editId) {
      itemData.id = editId;
      db.updateEquipment(itemData);
      exitEditMode('item');
      alert(`Gegenstand "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addEquipment(itemData);
      form.reset();
      if (masteryGroup) masteryGroup.style.display = 'none';
      if (weapontypeGroup) weapontypeGroup.style.display = 'none';
      if (armortypeGroup) armortypeGroup.style.display = 'none';
    }

    renderItemsList();
    notifyDbChange();
  });
}

function renderItemsList() {
  const container = document.getElementById('editor-items-list');
  if (!container) return;

  const searchInput = document.getElementById('editor-items-search');
  const filterText = searchInput ? searchInput.value.trim().toLowerCase() : '';

  let items = db.getEquipment();
  if (filterText) {
    items = items.filter(item => 
      (item.name && item.name.toLowerCase().includes(filterText)) ||
      (item.category && item.category.toLowerCase().includes(filterText)) ||
      (item.details && item.details.toLowerCase().includes(filterText))
    );
  }

  container.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';

    const editBtnHtml = `<button class="btn-edit-db btn-edit-item" data-id="${item.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-item" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>`;

    let detailsText = `Gewicht: ${item.weight} kg`;
    if (item.category === 'Waffe' && item.mastery) {
      detailsText += ` | Waffenmeisterung: ${item.mastery}`;
    }
    detailsText += ` | Details: ${item.details}`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${item.name} <span class="badge-default">${item.category}</span></h5>
        <p>${detailsText}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getEquipment().find(i => i.id === id);
      if (item) {
        exitEditMode('item');
        enterEditMode('item', item);
        
        document.getElementById('item-name-input').value = item.name;
        document.getElementById('item-category-input').value = item.category;
        document.getElementById('item-weight-input').value = item.weight;
        document.getElementById('item-details-input').value = item.details;

        const masterySelect = document.getElementById('item-mastery-input');
        const masteryGroup = document.getElementById('item-mastery-group');
        const weapontypeSelect = document.getElementById('item-weapontype-input');
        const weapontypeGroup = document.getElementById('item-weapontype-group');
        const armortypeSelect = document.getElementById('item-armortype-input');
        const armortypeGroup = document.getElementById('item-armortype-group');
        
        if (masterySelect) masterySelect.value = item.mastery || '';
        if (weapontypeSelect) weapontypeSelect.value = item.weaponType || '';
        if (armortypeSelect) armortypeSelect.value = item.armorType || '';
        
        if (item.category === 'Waffe') {
          if (masteryGroup) masteryGroup.style.display = 'block';
          if (weapontypeGroup) weapontypeGroup.style.display = 'block';
          if (armortypeGroup) armortypeGroup.style.display = 'none';
        } else if (item.category === 'Rüstung') {
          if (masteryGroup) masteryGroup.style.display = 'none';
          if (weapontypeGroup) weapontypeGroup.style.display = 'none';
          if (armortypeGroup) armortypeGroup.style.display = 'block';
        } else {
          if (masteryGroup) masteryGroup.style.display = 'none';
          if (weapontypeGroup) weapontypeGroup.style.display = 'none';
          if (armortypeGroup) armortypeGroup.style.display = 'none';
        }
      }
    });
  });

  container.querySelectorAll('.btn-delete-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du diesen Gegenstand wirklich löschen?')) {
        db.deleteEquipment(id);
        renderItemsList();
        notifyDbChange();
      }
    });
  });
}

// --- BACKUP & RESTORE & RESET DATABASE ---
function setupDbBackupRestoreAndReset() {
  const exportBtn = document.getElementById('btn-export-db');
  const importFileInput = document.getElementById('import-db-file');
  const resetBtn = document.getElementById('btn-reset-db');

  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const dataStr = db.exportFullDatabase();
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = 'dnd_custom_database_2024.json';
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    });
  }

  if (importFileInput) {
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (evt) => {
        const success = db.importFullDatabase(evt.target.result);
        if (success) {
          renderDynamicFormCheckboxes();
          renderEditorLists();
          notifyDbChange();
          alert('Datenbank erfolgreich importiert!');
        } else {
          alert('Fehler beim Importieren. Bitte lade eine gültige JSON-Datenbank hoch.');
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Möchtest du die gesamte Datenbank wirklich auf die Standard-Werkseinstellungen zurücksetzen? Alle selbsterstellten oder editierten Einträge gehen dabei verloren.')) {
        db.resetDatabase();
        renderDynamicFormCheckboxes();
        renderEditorLists();
        notifyDbChange();
        alert('Datenbank erfolgreich auf Standardwerte zurückgesetzt!');
      }
    });
  }
}

// --- FEATS SECTION ---
function setupFeatForm() {
  const form = document.getElementById('form-add-feat');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-feat-id').value;

    const name = document.getElementById('feat-name-input').value.trim();
    const category = document.getElementById('feat-category-input').value;
    const prerequisites = document.getElementById('feat-prereq-input').value.trim();
    const statIncrease = document.getElementById('feat-stat-input').value || null;
    const description = document.getElementById('feat-desc-input').value.trim();

    const featData = {
      name,
      category,
      prerequisites,
      statIncrease,
      description
    };

    if (editId) {
      featData.id = editId;
      db.updateFeat(featData);
      exitEditMode('feat');
      alert(`Talent "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addFeat(featData);
      form.reset();
    }

    renderDynamicFormCheckboxes();
    renderFeatsList();
    notifyDbChange();
  });
}

function renderFeatsList() {
  const container = document.getElementById('editor-feats-list');
  if (!container) return;

  const feats = db.getFeats().sort((a, b) => (a.name || '').localeCompare(b.name || '', 'de'));
  container.innerHTML = '';

  feats.forEach(feat => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';

    const editBtnHtml = `<button class="btn-edit-db btn-edit-feat" data-id="${feat.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-feat" data-id="${feat.id}"><i class="fa-solid fa-trash"></i></button>`;

    let prereqText = feat.prerequisites ? ` | Vor.: ${feat.prerequisites}` : '';
    let statText = feat.statIncrease ? ` | Bonus: ${feat.statIncrease.toUpperCase()}` : '';

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${feat.name} ${feat.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>Kategorie: ${feat.category}${prereqText}${statText}</p>
        <p style="font-size:0.75rem; color:var(--color-text-muted); line-height:1.2; margin-top:4px;">${feat.description}</p>
      </div>
      <div>
        ${editBtnHtml}
        ${deleteBtnHtml}
      </div>
    `;

    container.appendChild(card);
  });

  // Attach listeners
  container.querySelectorAll('.btn-edit-feat').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = db.getFeats().find(f => f.id === id);
      if (item) {
        exitEditMode('feat');
        enterEditMode('feat', item);

        document.getElementById('feat-name-input').value = item.name;
        document.getElementById('feat-category-input').value = item.category;
        document.getElementById('feat-prereq-input').value = item.prerequisites || '';
        document.getElementById('feat-stat-input').value = item.statIncrease || '';
        document.getElementById('feat-desc-input').value = item.description;
      }
    });
  });

  container.querySelectorAll('.btn-delete-feat').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm('Möchtest du dieses Talent wirklich löschen?')) {
        db.deleteFeat(id);
        renderDynamicFormCheckboxes();
        renderFeatsList();
        notifyDbChange();
      }
    });
  });
}
