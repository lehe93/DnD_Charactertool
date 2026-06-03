// db.js - Manage D&D 2024 and SRD predefined and user-created data (Races, Classes, Backgrounds, Spells, Items, Characters)

const STORAGE_KEYS = {
  RACES: 'dnd_custom_races',
  CLASSES: 'dnd_custom_classes',
  BACKGROUNDS: 'dnd_custom_backgrounds',
  SPELLS: 'dnd_custom_spells',
  EQUIPMENT: 'dnd_custom_equipment',
  CHARACTERS: 'dnd_characters'
};

// --- DEFAULT SEED DATA (D&D 2024 based) ---

const DEFAULT_RACES = [
  {
    id: 'human',
    name: 'Mensch',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Eine weitere Sprache deiner Wahl'],
    traits: [
      { name: 'Vielseitig', description: 'Du erhältst ein zusätzliches Talent auf Stufe 1 (z. B. Zähigkeit oder Aufmerksam).' }
    ],
    isDefault: true
  },
  {
    id: 'elf',
    name: 'Elf',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Elfisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Geschärfte Sinne', description: 'Übung in der Fertigkeit Wahrnehmung.' },
      { name: 'Feenblut', description: 'Vorteil bei Rettungswürfen gegen Bezauberung. Magie kann dich nicht einschläfern.' }
    ],
    isDefault: true
  },
  {
    id: 'dwarf',
    name: 'Zwerg',
    speed: 25,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Zwergisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Zwergen-Zähigkeit', description: 'Vorteil bei Rettungswürfen gegen Gift und Resistenz gegen Giftschaden.' },
      { name: 'Zwergen-Rüstungsvertrautheit', description: 'Du bist geübt im Umgang mit leichter und mittelschwerer Rüstung.' }
    ],
    isDefault: true
  },
  {
    id: 'halfling',
    name: 'Halbling',
    speed: 25,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Halblingisch'],
    traits: [
      { name: 'Glückspilz', description: 'Wenn du eine 1 bei einem Angriffs-, Attributs- oder Rettungswurf würfelst, darfst du noch einmal würfeln.' },
      { name: 'Mutig', description: 'Vorteil bei Rettungswürfen gegen Angst.' },
      { name: 'Halbling-Gewandtheit', description: 'Du kannst dich durch das Feld jeder Kreatur bewegen, die mindestens eine Größenkategorie größer ist als du.' }
    ],
    isDefault: true
  },
  {
    id: 'aasimar',
    name: 'Aasimar',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Eine weitere Sprache deiner Wahl'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Himmlischer Widerstand', description: 'Du hast Resistenz gegen gleißenden Schaden und nekrotischen Schaden.' },
      { name: 'Heilende Hände', description: 'Als Aktion kannst du eine Kreatur berühren und Trefferpunkte in Höhe deiner Stufe heilen (1x pro lange Rast).' },
      { name: 'Lichtbringer', description: 'Du kennst den Zaubertrick Licht.' }
    ],
    isDefault: true
  },
  {
    id: 'dragonborn',
    name: 'Drachenblütige',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Drachisch'],
    traits: [
      { name: 'Drachenahn', description: 'Wähle eine Drachenart. Du erhältst Resistenz gegen die entsprechende Schadensart (z. B. Feuer für Rote Drachen).' },
      { name: 'Odemwaffe', description: 'Du kannst als Aktion eine Odemwaffe einsetzen (Linie oder Kegel). Kreaturen im Bereich müssen einen Rettungswurf machen (Schaden 1d10, skaliert mit Stufe, 1x pro kurze/lange Rast).' }
    ],
    isDefault: true
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Infernalisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Höllischer Widerstand', description: 'Du hast Resistenz gegen Feuerschaden.' },
      { name: 'Zwielichtiges Erbe', description: 'Du kennst den Zaubertrick Thaumaturgie. Ab Stufe 3 kannst du Höllischer Tadel wirken (1x pro lange Rast).' }
    ],
    isDefault: true
  },
  {
    id: 'gnome',
    name: 'Gnom',
    speed: 25,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Gnomisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Gnomische Gerissenheit', description: 'Du hast Vorteil bei allen Rettungswürfen auf Intelligenz, Weisheit und Charisma gegen Magie.' },
      { name: 'Tüftler', description: 'Du bist geübt mit Bastlerwerkzeug und kannst kleine mechanische Geräte bauen (z. B. ein Spielzeug, ein Zündholz oder eine Spieldose).' }
    ],
    isDefault: true
  },
  {
    id: 'orc',
    name: 'Ork',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Orkisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 60 Fuß weit sehen.' },
      { name: 'Aggressiv', description: 'Als Bonusaktion kannst du dich bis zu deiner Bewegungsrate auf eine feindliche Kreatur zubewegen, die du sehen kannst.' },
      { name: 'Zähe Ausdauer', description: 'Wenn du auf 0 Trefferpunkte reduziert wirst, aber nicht direkt stirbst, kannst du stattdessen auf 1 Trefferpunkt verbleiben (1x pro lange Rast).' },
      { name: 'Mächtiger Körperbau', description: 'Du zählst als eine Größenkategorie größer, wenn es um deine Tragfähigkeit geht.' }
    ],
    isDefault: true
  },
  {
    id: 'goliath',
    name: 'Goliath',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Riesisch'],
    traits: [
      { name: 'Steinernes Mitgefühl', description: 'Du kannst deine Reaktion nutzen, um erlittenen Schaden um 1d12 + Konstitutionsmodifikator zu reduzieren (Übungsbonus-mal pro lange Rast).' },
      { name: 'Mächtiger Körperbau', description: 'Du zählst als eine Größenkategorie größer, wenn es um deine Tragfähigkeit geht.' },
      { name: 'Bergsteiger', description: 'Du bist angepasst an große Höhen und hast Resistenz gegen Kälteschaden.' }
    ],
    isDefault: true
  }
];

const DEFAULT_CLASSES = [
  {
    id: 'fighter',
    name: 'Kämpfer',
    hitDie: 10,
    savingThrows: ['str', 'con'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen'],
    isSpellcaster: false,
    skillChoices: {
      count: 2,
      options: ['athletics', 'acrobatics', 'animal_handling', 'history', 'insight', 'intimidation', 'perception', 'survival']
    },
    features: [
      { level: 1, name: 'Kampfstil', description: 'Wähle einen Kampfstil (z.B. Zweihändiger Kampf, Verteidigung, Bogenschießen).' },
      { level: 1, name: 'Durchschnaufen', description: 'Nutze eine Bonusaktion, um 1d10 + Kämpferstufe HP zu regenerieren (1x pro kurze/lange Rast).' },
      { level: 2, name: 'Action Surge (Aktionsschub)', description: 'Erhalte eine zusätzliche Aktion in deinem Zug (1x pro kurze/lange Rast).' }
    ],
    isDefault: true
  },
  {
    id: 'wizard',
    name: 'Magier',
    hitDie: 6,
    savingThrows: ['int', 'wis'],
    armorProficiencies: ['Keine Rüstung'],
    weaponProficiencies: ['Dolche', 'Darts', 'Schleudern', 'Viertelstäbe', 'Leichte Armbrüste'],
    isSpellcaster: true,
    spellcastingAbility: 'int',
    skillChoices: {
      count: 2,
      options: ['arcana', 'history', 'insight', 'investigation', 'medicine', 'religion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst arkane Zauber wirken. Basiert auf Intelligenz.' },
      { level: 1, name: 'Arkane Erholung', description: 'Regeneriere Zauberslots im Wert der halben Magierstufe während einer kurzen Rast.' }
    ],
    isDefault: true
  },
  {
    id: 'rogue',
    name: 'Schurke',
    hitDie: 8,
    savingThrows: ['dex', 'int'],
    armorProficiencies: ['Leichte Rüstung'],
    weaponProficiencies: ['Einfache Waffen', 'Handarmbrüste', 'Langschwerter', 'Rapier', 'Kurzschwerter'],
    isSpellcaster: false,
    skillChoices: {
      count: 4,
      options: ['acrobatics', 'athletics', 'deception', 'insight', 'intimidation', 'investigation', 'perception', 'performance', 'persuasion', 'sleight_of_hand', 'stealth']
    },
    features: [
      { level: 1, name: 'Hinterhältiger Angriff (Sneak Attack)', description: 'Füge 1d6 zusätzlichen Schaden zu, wenn du im Vorteil bist oder ein Verbündeter in der Nähe ist.' },
      { level: 1, name: 'Expertise', description: 'Wähle zwei deiner gelernten Fertigkeiten. Dein Übungsbonus wird verdoppelt.' }
    ],
    isDefault: true
  },
  {
    id: 'cleric',
    name: 'Kleriker',
    hitDie: 8,
    savingThrows: ['wis', 'cha'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'wis',
    skillChoices: {
      count: 2,
      options: ['history', 'insight', 'medicine', 'persuasion', 'religion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst göttliche Zauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Göttliche Domäne', description: 'Wähle deine Domäne (z.B. Leben, Licht). Gewährt zusätzliche Zauber.' }
    ],
    isDefault: true
  },
  {
    id: 'barbarian',
    name: 'Barbar',
    hitDie: 12,
    savingThrows: ['str', 'con'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen'],
    isSpellcaster: false,
    skillChoices: {
      count: 2,
      options: ['animal_handling', 'athletics', 'intimidation', 'nature', 'perception', 'survival']
    },
    features: [
      { level: 1, name: 'Kampfrausch (Rage)', description: 'Gehe als Bonusaktion in einen Kampfrausch. Erhalte Vorteil auf Stärke-Würfe/-Rettungswürfe, +2 Schaden auf Stärke-Nahkampfangriffe und Resistenz gegen Hieb-, Stich- und Wuchtschaden.' },
      { level: 1, name: 'Ungestützte Verteidigung', description: 'Wenn du keine Rüstung trägst, entspricht deine Rüstungsklasse (AC) 10 + DEX-Mod + CON-Mod.' }
    ],
    isDefault: true
  },
  {
    id: 'bard',
    name: 'Barde',
    hitDie: 8,
    savingThrows: ['dex', 'cha'],
    armorProficiencies: ['Leichte Rüstung'],
    weaponProficiencies: ['Einfache Waffen', 'Handarmbrüste', 'Langschwerter', 'Rapier', 'Kurzschwerter'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 3,
      options: ['athletics', 'acrobatics', 'sleight_of_hand', 'stealth', 'arcana', 'history', 'investigation', 'nature', 'religion', 'animal_handling', 'insight', 'medicine', 'perception', 'survival', 'deception', 'intimidation', 'performance', 'persuasion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Bardenzauber wirken. Basiert auf Charisma.' },
      { level: 1, name: 'Bardische Inspiration', description: 'Als Bonusaktion kannst du einer Kreatur in 60 Fuß einen Inspirationswürfel (1d6) geben, den sie auf einen Wurf addieren kann.' }
    ],
    isDefault: true
  },
  {
    id: 'druid',
    name: 'Druide',
    hitDie: 8,
    savingThrows: ['int', 'wis'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Keulen', 'Dolche', 'Wurfpfeile', 'Streitkolben', 'Viertelstäbe', 'Krummsäbel', 'Sicheln', 'Schleudern', 'Speere'],
    isSpellcaster: true,
    spellcastingAbility: 'wis',
    skillChoices: {
      count: 2,
      options: ['arcana', 'animal_handling', 'insight', 'medicine', 'nature', 'perception', 'religion', 'survival']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Druidenzauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Wildnisgespür / Druidisch', description: 'Du sprichst Druidisch und kennst den Druidcraft-Zaubertrick.' },
      { level: 2, name: 'Tiergestalt (Wild Shape)', description: 'Als Bonusaktion kannst du die Gestalt eines Tieres annehmen.' }
    ],
    isDefault: true
  },
  {
    id: 'warlock',
    name: 'Hexenmeister',
    hitDie: 8,
    savingThrows: ['wis', 'cha'],
    armorProficiencies: ['Leichte Rüstung'],
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 2,
      options: ['arcana', 'deception', 'history', 'intimidation', 'investigation', 'nature', 'religion']
    },
    features: [
      { level: 1, name: 'Paktmagie', description: 'Du kannst Paktzauber wirken. Deine Zauberslots regenerieren sich bei einer kurzen Rast und haben immer den maximalen Grad.' },
      { level: 1, name: 'Pakt-Patron', description: 'Wähle einen Patron (z. B. der Archfey, der Fiend oder der Great Old One), der dir übernatürliche Mächte verleiht.' }
    ],
    isDefault: true
  },
  {
    id: 'sorcerer',
    name: 'Zauberer',
    hitDie: 6,
    savingThrows: ['con', 'cha'],
    armorProficiencies: ['Keine Rüstung'],
    weaponProficiencies: ['Dolche', 'Darts', 'Schleudern', 'Viertelstäbe', 'Leichte Armbrüste'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 2,
      options: ['arcana', 'deception', 'insight', 'intimidation', 'persuasion', 'religion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Zauberer-Zauber wirken. Basiert auf Charisma.' },
      { level: 1, name: 'Magischer Ursprung', description: 'Wähle die Quelle deiner innewohnenden Magie (z. B. Drachenblutlinie oder Wilde Magie).' }
    ],
    isDefault: true
  },
  {
    id: 'ranger',
    name: 'Waldläufer',
    hitDie: 10,
    savingThrows: ['str', 'dex'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen'],
    isSpellcaster: true,
    spellcastingAbility: 'wis',
    skillChoices: {
      count: 3,
      options: ['animal_handling', 'athletics', 'insight', 'investigation', 'nature', 'perception', 'stealth', 'survival']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Naturzauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Erzfeind (Favored Enemy)', description: 'Du kennst den Zauber Mal des Jägers (Hunter\'s Mark) und kannst ihn wirken, ohne Konzentration aufrechterhalten zu müssen.' }
    ],
    isDefault: true
  },
  {
    id: 'monk',
    name: 'Mönch',
    hitDie: 8,
    savingThrows: ['str', 'dex'],
    armorProficiencies: ['Keine Rüstung'],
    weaponProficiencies: ['Einfache Waffen', 'Kurzschwerter'],
    isSpellcaster: false,
    skillChoices: {
      count: 2,
      options: ['acrobatics', 'athletics', 'history', 'insight', 'religion', 'stealth']
    },
    features: [
      { level: 1, name: 'Kampfkünste (Martial Arts)', description: 'Deine waffenlosen Schläge richten mehr Schaden an (1d6 auf Stufe 1) und du kannst einen unbewaffneten Schlag als Bonusaktion ausführen.' },
      { level: 1, name: 'Ungestützte Verteidigung', description: 'Wenn du keine Rüstung und keinen Schild trägst, entspricht deine AC 10 + DEX-Mod + WIS-Mod.' }
    ],
    isDefault: true
  },
  {
    id: 'paladin',
    name: 'Paladin',
    hitDie: 10,
    savingThrows: ['wis', 'cha'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 2,
      options: ['athletics', 'insight', 'intimidation', 'medicine', 'persuasion', 'religion']
    },
    features: [
      { level: 1, name: 'Handauflegen (Lay on Hands)', description: 'Heile durch Berührung Trefferpunkte aus einem Pool in Höhe von 5 x Paladinstufe.' },
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Paladin-Zauber wirken. Basiert auf Charisma.' },
      { level: 2, name: 'Göttliches Zerschmettern (Divine Smite)', description: 'Wenn du eine Kreatur triffst, kannst du einen Zauberplatz verbrauchen, um zusätzlichen gleißenden Schaden zuzufügen.' }
    ],
    isDefault: true
  }
];

const DEFAULT_BACKGROUNDS = [
  {
    id: 'soldier',
    name: 'Soldat',
    eligibleStats: ['str', 'dex', 'con'],
    skills: ['athletics', 'intimidation'],
    featName: 'Zähigkeit (Tough)',
    featDesc: 'Deine Trefferpunkt-Maximalwerte steigen auf Stufe 1 um 2 und danach um weitere 2 pro Stufe.',
    description: 'Du hast in einem organisierten Heer gedient und gelernt, im Team zu kämpfen.',
    isDefault: true
  },
  {
    id: 'acolyte',
    name: 'Akoluth',
    eligibleStats: ['int', 'wis', 'cha'],
    skills: ['insight', 'religion'],
    featName: 'Magie-Initiant (Magic Initiate)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Kleriker-Zauberliste.',
    description: 'Du bist im Tempel aufgewachsen und hast den Göttern gedient.',
    isDefault: true
  },
  {
    id: 'thief',
    name: 'Dieb / Krimineller',
    eligibleStats: ['dex', 'int', 'cha'],
    skills: ['sleight_of_hand', 'stealth'],
    featName: 'Aufmerksam (Alert)',
    featDesc: 'Du erhältst +2 auf deine Initiativewürfe und kannst im Kampf deine Initiative mit Verbündeten tauschen.',
    description: 'Du hast auf der Straße überlebt und kennst die Schattenseiten des Gesetzes.',
    isDefault: true
  },
  {
    id: 'scholar',
    name: 'Gelehrter',
    eligibleStats: ['int', 'wis', 'cha'],
    skills: ['arcana', 'history'],
    featName: 'Geschickt (Skilled)',
    featDesc: 'Du erhältst Übung in 3 beliebigen Fertigkeiten deiner Wahl.',
    description: 'Du hast dein Leben dem Studium von Büchern und altem Wissen gewidmet.',
    isDefault: true
  }
];

const DEFAULT_SPELLS = [
  { id: 'firebolt', name: 'Feuerpfeil (Fire Bolt)', level: 0, school: 'Evokation', details: 'Fernkampf-Zauberangriff. 1d10 Feuerschaden.', classes: ['wizard'], isDefault: true },
  { id: 'magehand', name: 'Magierhand (Mage Hand)', level: 0, school: 'Beschwörung', details: 'Erschafft eine unsichtbare Hand, die Objekte bis 10 Pfund bewegen kann.', classes: ['wizard'], isDefault: true },
  { id: 'light', name: 'Licht (Light)', level: 0, school: 'Hervorrufung', details: 'Lässt einen Gegenstand für 1 Stunde hell leuchten.', classes: ['wizard', 'cleric'], isDefault: true },
  { id: 'guidance', name: 'Wegweisung (Guidance)', level: 0, school: 'Erkenntnis', details: 'Ziel erhält +1d4 auf den nächsten Attributswurf.', classes: ['cleric'], isDefault: true },
  { id: 'sacred_flame', name: 'Heiliges Flämmchen', level: 0, school: 'Evokation', details: 'Ziel muss DEX Rettungswurf machen oder erleidet 1d8 gleißenden Schaden.', classes: ['cleric'], isDefault: true },
  
  { id: 'magic_missile', name: 'Magisches Geschoss', level: 1, school: 'Evokation', details: 'Erschafft 3 Geschosse, die unfehlbar treffen. Je 1d4 + 1 Kraftschaden.', classes: ['wizard'], isDefault: true },
  { id: 'shield_spell', name: 'Schild (Shield)', level: 1, school: 'Abwehr', details: 'Reaktion bei Angriff. +5 AC bis zum nächsten Zug und immun gegen Magisches Geschoss.', classes: ['wizard'], isDefault: true },
  { id: 'cure_wounds', name: 'Wunden heilen', level: 1, school: 'Beschwörung', details: 'Heilt eine berührte Kreatur um 1d8 + Zauberattribut-Modifikator HP.', classes: ['cleric'], isDefault: true },
  { id: 'healing_word', name: 'Heilendes Wort', level: 1, school: 'Beschwörung', details: 'Bonusaktion. Heilt eine sichtbare Kreatur in 60 Fuß um 1d4 + Zauberattribut-Mod.', classes: ['cleric'], isDefault: true }
];

const DEFAULT_EQUIPMENT = [
  { id: 'dagger', name: 'Dolch', category: 'Waffe', weight: 1, details: '1d4 stechend, leicht, Finesse, Wurfwaffe', isDefault: true },
  { id: 'shortsword', name: 'Kurzschwert', category: 'Waffe', weight: 2, details: '1d6 stechend, leicht, Finesse', isDefault: true },
  { id: 'rapier', name: 'Rapier', category: 'Waffe', weight: 2, details: '1d8 stechend, Finesse', isDefault: true },
  { id: 'longsword', name: 'Langschwert', category: 'Waffe', weight: 3, details: '1d8/1d10 hieb, vielseitig', isDefault: true },
  { id: 'greatsword', name: 'Zweihänder', category: 'Waffe', weight: 6, details: '2d6 hieb, schwer, zweihändig', isDefault: true },
  { id: 'shortbow', name: 'Kurzbogen', category: 'Waffe', weight: 2, details: '1d6 stechend, zweihändig, Reichweite 80/320', isDefault: true },
  { id: 'light_crossbow', name: 'Leichte Armbrust', category: 'Waffe', weight: 5, details: '1d8 stechend, zweihändig, Ladeeigenschaft, Reichweite 80/320', isDefault: true },
  
  { id: 'leather_armor', name: 'Lederrüstung', category: 'Rüstung', weight: 10, details: 'Rüstungsklasse (AC) = 11 + DEX-Modifikator', isDefault: true },
  { id: 'chain_shirt', name: 'Kettenhemd', category: 'Rüstung', weight: 20, details: 'AC = 13 + DEX-Modifikator (max. +2)', isDefault: true },
  { id: 'scale_mail', name: 'Schuppenpanzer', category: 'Rüstung', weight: 45, details: 'AC = 14 + DEX-Modifikator (max. +2), Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'chain_mail', name: 'Kettenpanzer', category: 'Rüstung', weight: 55, details: 'AC = 16, STR min. 13 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'plate_armor', name: 'Ritterrüstung', category: 'Rüstung', weight: 65, details: 'AC = 18, STR min. 15 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'shield', name: 'Schild', category: 'Rüstung', weight: 6, details: 'AC +2', isDefault: true },

  { id: 'backpack', name: 'Rucksack', category: 'Ausrüstung', weight: 5, details: 'Standard-Behälter für Abenteurer', isDefault: true },
  { id: 'rope_hemp', name: 'Hanfseil (15m)', category: 'Ausrüstung', weight: 10, details: 'Strapazierfähiges Seil', isDefault: true },
  { id: 'torch', name: 'Fackel', category: 'Ausrüstung', weight: 1, details: 'Spendet 6m helles Licht für 1 Stunde', isDefault: true },
  { id: 'rations', name: 'Rationen (1 Tag)', category: 'Ausrüstung', weight: 2, details: 'Kompakte Nahrung für unterwegs', isDefault: true },
  { id: 'waterskin', name: 'Schlauch für Wasser', category: 'Ausrüstung', weight: 5, details: 'Hält ca. 2 Liter Flüssigkeit', isDefault: true },
  { id: 'healing_potion', name: 'Heiltrank', category: 'Ausrüstung', weight: 0.5, details: 'Stellt 2d4 + 2 Trefferpunkte wieder her', isDefault: true }
];

const ALL_SKILLS = {
  athletics: { name: 'Athletik', ability: 'str' },
  acrobatics: { name: 'Akrobatik', ability: 'dex' },
  sleight_of_hand: { name: 'Fingerfertigkeit', ability: 'dex' },
  stealth: { name: 'Heimlichkeit', ability: 'dex' },
  arcana: { name: 'Arkane Kunde', ability: 'int' },
  history: { name: 'Geschichte', ability: 'int' },
  investigation: { name: 'Nachforschung', ability: 'int' },
  nature: { name: 'Naturkunde', ability: 'int' },
  religion: { name: 'Religion', ability: 'int' },
  animal_handling: { name: 'Mit Tieren umgehen', ability: 'wis' },
  insight: { name: 'Motiv erkennen', ability: 'wis' },
  medicine: { name: 'Medizin', ability: 'wis' },
  perception: { name: 'Wahrnehmung', ability: 'wis' },
  survival: { name: 'Überlebenskunst', ability: 'wis' },
  deception: { name: 'Täuschen', ability: 'cha' },
  intimidation: { name: 'Einschüchtern', ability: 'cha' },
  performance: { name: 'Auftreten', ability: 'cha' },
  persuasion: { name: 'Überzeugen', ability: 'cha' }
};

// --- DATA SEEDING LOGIC ---
function initializeDb() {
  const racesData = localStorage.getItem(STORAGE_KEYS.RACES);
  if (racesData === null) {
    localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify(DEFAULT_RACES));
  } else {
    try {
      const parsedRaces = JSON.parse(racesData);
      let updated = false;
      DEFAULT_RACES.forEach(defRace => {
        if (!parsedRaces.some(r => r.id === defRace.id)) {
          parsedRaces.push(defRace);
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify(parsedRaces));
      }
    } catch (e) {
      console.error("Error updating races seed", e);
    }
  }
  const classesData = localStorage.getItem(STORAGE_KEYS.CLASSES);
  if (classesData === null) {
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(DEFAULT_CLASSES));
  } else {
    try {
      const parsedClasses = JSON.parse(classesData);
      let updated = false;
      DEFAULT_CLASSES.forEach(defClass => {
        if (!parsedClasses.some(c => c.id === defClass.id)) {
          parsedClasses.push(defClass);
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(parsedClasses));
      }
    } catch (e) {
      console.error("Error updating classes seed", e);
    }
  }
  if (localStorage.getItem(STORAGE_KEYS.BACKGROUNDS) === null) {
    localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(DEFAULT_BACKGROUNDS));
  }
  if (localStorage.getItem(STORAGE_KEYS.SPELLS) === null) {
    localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(DEFAULT_SPELLS));
  }
  if (localStorage.getItem(STORAGE_KEYS.EQUIPMENT) === null) {
    localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT));
  }
}

// Run immediately on import
initializeDb();

function getCustomItems(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error(`Error loading custom items for ${key}`, e);
    return [];
  }
}

function saveCustomItems(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (e) {
    console.error(`Error saving custom items for ${key}`, e);
  }
}

export const db = {
  getSkills() {
    return ALL_SKILLS;
  },

  // RACES
  getRaces() {
    return getCustomItems(STORAGE_KEYS.RACES);
  },
  addRace(race) {
    const races = getCustomItems(STORAGE_KEYS.RACES);
    const newRace = {
      ...race,
      id: 'custom_race_' + Date.now(),
      isDefault: false
    };
    races.push(newRace);
    saveCustomItems(STORAGE_KEYS.RACES, races);
    return newRace;
  },
  updateRace(updatedRace) {
    const races = getCustomItems(STORAGE_KEYS.RACES);
    const index = races.findIndex(r => r.id === updatedRace.id);
    if (index > -1) {
      // Retain the isDefault flag if we are updating a default race
      const isDefault = races[index].isDefault;
      races[index] = { ...races[index], ...updatedRace, isDefault };
      saveCustomItems(STORAGE_KEYS.RACES, races);
      return true;
    }
    return false;
  },
  deleteRace(id) {
    let races = getCustomItems(STORAGE_KEYS.RACES);
    races = races.filter(r => r.id !== id);
    saveCustomItems(STORAGE_KEYS.RACES, races);
  },

  // CLASSES
  getClasses() {
    return getCustomItems(STORAGE_KEYS.CLASSES);
  },
  addClass(cls) {
    const classes = getCustomItems(STORAGE_KEYS.CLASSES);
    const newClass = {
      ...cls,
      id: 'custom_class_' + Date.now(),
      isDefault: false
    };
    classes.push(newClass);
    saveCustomItems(STORAGE_KEYS.CLASSES, classes);
    return newClass;
  },
  updateClass(updatedCls) {
    const classes = getCustomItems(STORAGE_KEYS.CLASSES);
    const index = classes.findIndex(c => c.id === updatedCls.id);
    if (index > -1) {
      const isDefault = classes[index].isDefault;
      classes[index] = { ...classes[index], ...updatedCls, isDefault };
      saveCustomItems(STORAGE_KEYS.CLASSES, classes);
      return true;
    }
    return false;
  },
  deleteClass(id) {
    let classes = getCustomItems(STORAGE_KEYS.CLASSES);
    classes = classes.filter(c => c.id !== id);
    saveCustomItems(STORAGE_KEYS.CLASSES, classes);
  },

  // BACKGROUNDS
  getBackgrounds() {
    return getCustomItems(STORAGE_KEYS.BACKGROUNDS);
  },
  addBackground(bg) {
    const custom = getCustomItems(STORAGE_KEYS.BACKGROUNDS);
    const newBg = {
      ...bg,
      id: 'custom_bg_' + Date.now(),
      isDefault: false
    };
    custom.push(newBg);
    saveCustomItems(STORAGE_KEYS.BACKGROUNDS, custom);
    return newBg;
  },
  updateBackground(updatedBg) {
    const custom = getCustomItems(STORAGE_KEYS.BACKGROUNDS);
    const index = custom.findIndex(b => b.id === updatedBg.id);
    if (index > -1) {
      const isDefault = custom[index].isDefault;
      custom[index] = { ...custom[index], ...updatedBg, isDefault };
      saveCustomItems(STORAGE_KEYS.BACKGROUNDS, custom);
      return true;
    }
    return false;
  },
  deleteBackground(id) {
    let custom = getCustomItems(STORAGE_KEYS.BACKGROUNDS);
    custom = custom.filter(b => b.id !== id);
    saveCustomItems(STORAGE_KEYS.BACKGROUNDS, custom);
  },

  // SPELLS
  getSpells() {
    return getCustomItems(STORAGE_KEYS.SPELLS);
  },
  addSpell(spell) {
    const custom = getCustomItems(STORAGE_KEYS.SPELLS);
    const newSpell = {
      ...spell,
      id: 'custom_spell_' + Date.now(),
      isDefault: false
    };
    custom.push(newSpell);
    saveCustomItems(STORAGE_KEYS.SPELLS, custom);
    return newSpell;
  },
  updateSpell(updatedSpell) {
    const custom = getCustomItems(STORAGE_KEYS.SPELLS);
    const index = custom.findIndex(s => s.id === updatedSpell.id);
    if (index > -1) {
      const isDefault = custom[index].isDefault;
      custom[index] = { ...custom[index], ...updatedSpell, isDefault };
      saveCustomItems(STORAGE_KEYS.SPELLS, custom);
      return true;
    }
    return false;
  },
  deleteSpell(id) {
    let custom = getCustomItems(STORAGE_KEYS.SPELLS);
    custom = custom.filter(s => s.id !== id);
    saveCustomItems(STORAGE_KEYS.SPELLS, custom);
  },

  // EQUIPMENT
  getEquipment() {
    return getCustomItems(STORAGE_KEYS.EQUIPMENT);
  },
  addEquipment(item) {
    const custom = getCustomItems(STORAGE_KEYS.EQUIPMENT);
    const newItem = {
      ...item,
      id: 'custom_item_' + Date.now(),
      isDefault: false
    };
    custom.push(newItem);
    saveCustomItems(STORAGE_KEYS.EQUIPMENT, custom);
    return newItem;
  },
  updateEquipment(updatedItem) {
    const custom = getCustomItems(STORAGE_KEYS.EQUIPMENT);
    const index = custom.findIndex(i => i.id === updatedItem.id);
    if (index > -1) {
      const isDefault = custom[index].isDefault;
      custom[index] = { ...custom[index], ...updatedItem, isDefault };
      saveCustomItems(STORAGE_KEYS.EQUIPMENT, custom);
      return true;
    }
    return false;
  },
  deleteEquipment(id) {
    let custom = getCustomItems(STORAGE_KEYS.EQUIPMENT);
    custom = custom.filter(i => i.id !== id);
    saveCustomItems(STORAGE_KEYS.EQUIPMENT, custom);
  },

  // CHARACTERS
  getCharacters() {
    return getCustomItems(STORAGE_KEYS.CHARACTERS);
  },
  saveCharacter(character) {
    const chars = getCustomItems(STORAGE_KEYS.CHARACTERS);
    let index = -1;
    if (character.id) {
      index = chars.findIndex(c => c.id === character.id);
    } else {
      character.id = 'char_' + Date.now();
    }
    
    character.updatedAt = new Date().toISOString();

    if (index > -1) {
      chars[index] = character;
    } else {
      chars.push(character);
    }
    saveCustomItems(STORAGE_KEYS.CHARACTERS, chars);
    return character;
  },
  deleteCharacter(id) {
    let chars = getCustomItems(STORAGE_KEYS.CHARACTERS);
    chars = chars.filter(c => c.id !== id);
    saveCustomItems(STORAGE_KEYS.CHARACTERS, chars);
  },

  // RESET DATABASE TO DEFAULT
  resetDatabase() {
    localStorage.removeItem(STORAGE_KEYS.RACES);
    localStorage.removeItem(STORAGE_KEYS.CLASSES);
    localStorage.removeItem(STORAGE_KEYS.BACKGROUNDS);
    localStorage.removeItem(STORAGE_KEYS.SPELLS);
    localStorage.removeItem(STORAGE_KEYS.EQUIPMENT);
    initializeDb();
  },

  exportFullDatabase() {
    return JSON.stringify({
      races: getCustomItems(STORAGE_KEYS.RACES),
      classes: getCustomItems(STORAGE_KEYS.CLASSES),
      backgrounds: getCustomItems(STORAGE_KEYS.BACKGROUNDS),
      spells: getCustomItems(STORAGE_KEYS.SPELLS),
      equipment: getCustomItems(STORAGE_KEYS.EQUIPMENT)
    }, null, 2);
  },
  importFullDatabase(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (data.races) saveCustomItems(STORAGE_KEYS.RACES, data.races);
      if (data.classes) saveCustomItems(STORAGE_KEYS.CLASSES, data.classes);
      if (data.backgrounds) saveCustomItems(STORAGE_KEYS.BACKGROUNDS, data.backgrounds);
      if (data.spells) saveCustomItems(STORAGE_KEYS.SPELLS, data.spells);
      if (data.equipment) saveCustomItems(STORAGE_KEYS.EQUIPMENT, data.equipment);
      return true;
    } catch (e) {
      console.error("Failed to import database", e);
      return false;
    }
  }
};
