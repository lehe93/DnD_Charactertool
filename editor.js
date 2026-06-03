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

  // Setup DB Backup / Restore & Reset
  setupDbBackupRestoreAndReset();

  // Initial lists rendering
  renderEditorLists();
}

export function renderEditorLists() {
  renderRacesList();
  renderClassesList();
  renderBackgroundsList();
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
    const classes = db.getClasses().sort((a, b) => a.name.localeCompare(b.name, 'de'));
    classes.forEach(cls => {
      spellClassesContainer.innerHTML += `
        <label><input type="checkbox" name="spell-class" value="${cls.id}"> ${cls.name}</label>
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
}

// --- RACES SECTION ---
function setupRaceForm() {
  const form = document.getElementById('form-add-race');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-race-id').value;

    const name = document.getElementById('race-name-input').value.trim();
    const speed = parseInt(document.getElementById('race-speed-input').value) || 30;

    const languagesRaw = document.getElementById('race-languages-input').value;
    const languages = languagesRaw ? languagesRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Gemeinsprache'];

    const traits = [];
    const traitName = document.getElementById('race-trait-name').value.trim();
    const traitDesc = document.getElementById('race-trait-desc').value.trim();
    if (traitName && traitDesc) {
      traits.push({ name: traitName, description: traitDesc });
    }

    const raceData = {
      name,
      speed,
      abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
      languages,
      traits
    };

    if (editId) {
      raceData.id = editId;
      db.updateRace(raceData);
      exitEditMode('race');
      alert(`Volk "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addRace(raceData);
      form.reset();
    }

    renderRacesList();
    notifyDbChange();
  });
}

function renderRacesList() {
  const container = document.getElementById('editor-races-list');
  if (!container) return;

  const races = db.getRaces().sort((a, b) => a.name.localeCompare(b.name, 'de'));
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
        if (item.traits && item.traits.length > 0) {
          document.getElementById('race-trait-name').value = item.traits[0].name;
          document.getElementById('race-trait-desc').value = item.traits[0].description;
        } else {
          document.getElementById('race-trait-name').value = '';
          document.getElementById('race-trait-desc').value = '';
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

    const features = [];
    const featureName = document.getElementById('class-feature-name').value.trim();
    const featureDesc = document.getElementById('class-feature-desc').value.trim();
    if (featureName && featureDesc) {
      features.push({ level: 1, name: featureName, description: featureDesc });
    }

    const classData = {
      name,
      hitDie,
      savingThrows,
      armorProficiencies: hitDie >= 10 ? ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'] : ['Leichte Rüstung'],
      weaponProficiencies: hitDie >= 10 ? ['Einfache Waffen', 'Kriegswaffen'] : ['Einfache Waffen'],
      isSpellcaster,
      spellcastingAbility,
      skillChoices: {
        count: skillsCount,
        options: ['athletics', 'acrobatics', 'sleight_of_hand', 'stealth', 'arcana', 'history', 'investigation', 'nature', 'religion', 'insight', 'perception', 'survival', 'persuasion']
      },
      features
    };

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

  const classes = db.getClasses().sort((a, b) => a.name.localeCompare(b.name, 'de'));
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

    const bgData = {
      name,
      eligibleStats,
      skills,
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

  const bgs = db.getBackgrounds().sort((a, b) => a.name.localeCompare(b.name, 'de'));
  container.innerHTML = '';

  bgs.forEach(bg => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';
    
    const stats = bg.eligibleStats.map(s => s.toUpperCase()).join(', ');
    const skills = bg.skills.map(s => {
      const sk = db.getSkills()[s];
      return sk ? sk.name : s;
    }).join(', ');

    const editBtnHtml = `<button class="btn-edit-db btn-edit-background" data-id="${bg.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-background" data-id="${bg.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${bg.name} ${bg.isDefault ? '<span class="badge-default">Standard</span>' : ''}</h5>
        <p>Boni aus: ${stats} | Skills: ${skills}</p>
        <p style="font-size:0.75rem; color:var(--color-accent)">Talent: ${bg.featName}</p>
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
        
        document.querySelectorAll('input[name="bg-eligible-stat"]').forEach(cb => {
          cb.checked = item.eligibleStats.includes(cb.value);
        });

        document.querySelectorAll('input[name="bg-skill"]').forEach(cb => {
          cb.checked = item.skills.includes(cb.value);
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
function setupSpellForm() {
  const form = document.getElementById('form-add-spell');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-spell-id').value;

    const name = document.getElementById('spell-name-input').value.trim();
    const level = parseInt(document.getElementById('spell-level-input').value) || 0;
    const school = document.getElementById('spell-school-input').value.trim() || 'Allgemein';
    const details = document.getElementById('spell-details-input').value.trim();
    
    const classCheckboxes = document.querySelectorAll('input[name="spell-class"]:checked');
    const classes = Array.from(classCheckboxes).map(cb => cb.value);

    if (classes.length === 0) {
      alert('Bitte wähle mindestens eine Klasse aus, die diesen Zauber wirken kann!');
      return;
    }

    const spellData = {
      name,
      level,
      school,
      details,
      classes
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
    notifyDbChange();
  });
}

function renderSpellsList() {
  const container = document.getElementById('editor-spells-list');
  if (!container) return;

  const spells = db.getSpells();
  container.innerHTML = '';

  spells.forEach(spell => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';
    
    const classes = spell.classes.map(cid => {
      const c = db.getClasses().find(cls => cls.id === cid);
      return c ? c.name : cid;
    }).join(', ');

    const lvlText = spell.level === 0 ? 'Zaubertrick' : `Grad ${spell.level}`;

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
        document.getElementById('spell-details-input').value = item.details;
        
        document.querySelectorAll('input[name="spell-class"]').forEach(cb => {
          cb.checked = item.classes.includes(cb.value);
        });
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

    if (editId) {
      itemData.id = editId;
      db.updateEquipment(itemData);
      exitEditMode('item');
      alert(`Gegenstand "${name}" erfolgreich aktualisiert!`);
    } else {
      db.addEquipment(itemData);
      form.reset();
    }

    renderItemsList();
    notifyDbChange();
  });
}

function renderItemsList() {
  const container = document.getElementById('editor-items-list');
  if (!container) return;

  const items = db.getEquipment();
  container.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'editor-list-card';

    const editBtnHtml = `<button class="btn-edit-db btn-edit-item" data-id="${item.id}"><i class="fa-solid fa-pen-to-square"></i> Bearbeiten</button>`;
    const deleteBtnHtml = `<button class="btn btn-sm btn-danger-outline btn-delete-item" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>`;

    card.innerHTML = `
      <div class="editor-list-card-details">
        <h5>${item.name} <span class="badge-default">${item.category}</span></h5>
        <p>Gewicht: ${item.weight} lbs | Details: ${item.details}</p>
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
