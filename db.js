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
    id: 'noble',
    name: 'Adeliger',
    eligibleStats: ['str', 'int', 'cha'],
    skills: ['history', 'persuasion'],
    featName: 'Geschickt (Skilled)',
    featDesc: 'Du erhältst Übung in 3 beliebigen Fertigkeiten deiner Wahl.',
    description: 'Du stammst aus einer wohlhabenden Familie mit Einfluss, Titeln und Privilegien.',
    isDefault: true
  },
  {
    id: 'acolyte',
    name: 'Akolyth',
    eligibleStats: ['int', 'wis', 'cha'],
    skills: ['insight', 'religion'],
    featName: 'Magie-Initiant (Magic Initiate - Kleriker)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Kleriker-Zauberliste.',
    description: 'Du bist im Tempel aufgewachsen und hast den Göttern gedient.',
    isDefault: true
  },
  {
    id: 'farmer',
    name: 'Bauer',
    eligibleStats: ['str', 'con', 'wis'],
    skills: ['animal_handling', 'nature'],
    featName: 'Zähigkeit (Tough)',
    featDesc: 'Deine Trefferpunkt-Maximalwerte steigen auf Stufe 1 um 2 und danach um weitere 2 pro Stufe.',
    description: 'Du hast das Land bestellt, Vieh gezüchtet und ein einfaches Leben in Einklang mit der Natur geführt.',
    isDefault: true
  },
  {
    id: 'hermit',
    name: 'Einsiedler',
    eligibleStats: ['con', 'wis', 'cha'],
    skills: ['medicine', 'religion'],
    featName: 'Heiler (Healer)',
    featDesc: 'Du kannst Wunden fachgerecht versorgen, um Verbündeten zusätzliche Heilung zu ermöglichen.',
    description: 'Du hast lange Zeit in Abgeschiedenheit verbracht, um Weisheit, Stille oder Erleuchtung zu suchen.',
    isDefault: true
  },
  {
    id: 'merchant',
    name: 'Händler',
    eligibleStats: ['con', 'int', 'cha'],
    skills: ['animal_handling', 'persuasion'],
    featName: 'Glückspilz (Lucky)',
    featDesc: 'Du erhältst Glückspunkte, mit denen du Würfe wiederholen oder Angriffe gegen dich erschweren kannst.',
    description: 'Du hast Waren getauscht, Verträge verhandelt, Karawanen geleitet und Märkte bereist.',
    isDefault: true
  },
  {
    id: 'artisan',
    name: 'Handwerker',
    eligibleStats: ['str', 'dex', 'int'],
    skills: ['athletics', 'insight'],
    featName: 'Handwerker (Crafter)',
    featDesc: 'Du bist geübt mit 3 Werkzeugen deiner Wahl und erhältst 20% Rabatt beim Kauf von nichtmagischen Gegenständen.',
    description: 'Du bist Mitglied einer Gilde und meisterst die Herstellung von nützlichen oder schönen Gütern.',
    isDefault: true
  },
  {
    id: 'criminal',
    name: 'Krimineller',
    eligibleStats: ['dex', 'int', 'cha'],
    skills: ['sleight_of_hand', 'stealth'],
    featName: 'Aufmerksam (Alert)',
    featDesc: 'Du erhältst +2 auf deine Initiativewürfe und kannst im Kampf deine Initiative mit Verbündeten tauschen.',
    description: 'Du hast auf der Straße überlebt, kennst die Schattenseiten des Gesetzes und hast Kontakte zur Unterwelt.',
    isDefault: true
  },
  {
    id: 'traveler',
    name: 'Reisender',
    eligibleStats: ['dex', 'con', 'wis'],
    skills: ['insight', 'perception'],
    featName: 'Aufmerksam (Alert)',
    featDesc: 'Du erhältst +2 auf deine Initiativewürfe und kannst im Kampf deine Initiative mit Verbündeten tauschen.',
    description: 'Du hast ferne Länder bereist, bist auf Straßen und Pfaden zu Hause und hast fremde Kulturen kennengelernt.',
    isDefault: true
  },
  {
    id: 'charlatan',
    name: 'Scharlatan',
    eligibleStats: ['dex', 'int', 'cha'],
    skills: ['deception', 'sleight_of_hand'],
    featName: 'Geschickt (Skilled)',
    featDesc: 'Du erhältst Übung in 3 beliebigen Fertigkeiten deiner Wahl.',
    description: 'Du bist ein Meister der Täuschung, der mit Tricks, Gerüchten und falschen Identitäten seinen Lebensunterhalt verdient.',
    isDefault: true
  },
  {
    id: 'scribe',
    name: 'Schreiber',
    eligibleStats: ['dex', 'int', 'wis'],
    skills: ['history', 'investigation'],
    featName: 'Geschickt (Skilled)',
    featDesc: 'Du erhältst Übung in 3 beliebigen Fertigkeiten deiner Wahl.',
    description: 'Du hast Dokumente kopiert, Verträge aufgesetzt, Archive verwaltet und dein Leben dem geschriebenen Wort gewidmet.',
    isDefault: true
  },
  {
    id: 'sailor',
    name: 'Seemann',
    eligibleStats: ['str', 'dex', 'wis'],
    skills: ['athletics', 'perception'],
    featName: 'Kneipenschläger (Tavern Brawler)',
    featDesc: 'Deine waffenlosen Schläge richten mehr Schaden aus und du kannst getroffene Ziele wegschubsen.',
    description: 'Du hast auf Schiffen gedient, die Meere befahren, Stürmen getrotzt und raue Häfen besucht.',
    isDefault: true
  },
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
    id: 'entertainer',
    name: 'Unterhaltungskünstler',
    eligibleStats: ['dex', 'con', 'cha'],
    skills: ['acrobatics', 'performance'],
    featName: 'Musiker (Musician)',
    featDesc: 'Nach einer Rast kannst du deinen Gefährten inspirierende Lieder vorspielen, um ihnen temporäre Trefferpunkte zu verleihen.',
    description: 'Du lebst vom Applaus, spielst Instrumente, erzählst Geschichten oder führst Kunststücke auf.',
    isDefault: true
  },
  {
    id: 'guard',
    name: 'Wache',
    eligibleStats: ['str', 'dex', 'wis'],
    skills: ['athletics', 'perception'],
    featName: 'Aufmerksam (Alert)',
    featDesc: 'Du erhältst +2 auf deine Initiativewürfe und kannst im Kampf deine Initiative mit Verbündeten tauschen.',
    description: 'Du hast Stadttore bewacht, Patrouillen geleitet und für Recht, Ordnung und Sicherheit gesorgt.',
    isDefault: true
  },
  {
    id: 'wayfinder',
    name: 'Wegfinder',
    eligibleStats: ['dex', 'con', 'wis'],
    skills: ['stealth', 'survival'],
    featName: 'Zähigkeit (Tough)',
    featDesc: 'Deine Trefferpunkt-Maximalwerte steigen auf Stufe 1 um 2 und danach um weitere 2 pro Stufe.',
    description: 'Du führst Reisende sicher durch unwegsames Gelände, kennst geheime Pfade und jagst in der Wildnis.',
    isDefault: true
  },
  {
    id: 'sage',
    name: 'Weiser',
    eligibleStats: ['con', 'int', 'wis'],
    skills: ['arcana', 'history'],
    featName: 'Magie-Initiant (Magic Initiate - Magier)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Magier-Zauberliste.',
    description: 'Du hast dein Leben dem Studium von Büchern, Bibliotheken und altem, verborgenem Wissen gewidmet.',
    isDefault: true
  }
];

const DEFAULT_SPELLS = [
  // --- ZAUBERTRICKS (LEVEL 0) ---
  { id: 'firebolt', name: 'Feuerpfeil (Fire Bolt)', level: 0, school: 'Evokation', details: 'Fernkampf-Zauberangriff. Verursacht 1d10 Feuerschaden.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'magehand', name: 'Magierhand (Mage Hand)', level: 0, school: 'Beschwörung', details: 'Erschafft eine unsichtbare Hand, die Objekte bis zu 10 Pfund bewegen kann.', classes: ['wizard', 'sorcerer', 'warlock', 'bard'], isDefault: true },
  { id: 'light', name: 'Licht (Light)', level: 0, school: 'Hervorrufung', details: 'Lässt einen Gegenstand für 1 Stunde im Radius von 20 Fuß hell leuchten.', classes: ['wizard', 'cleric', 'bard', 'sorcerer', 'paladin', 'druid'], isDefault: true },
  { id: 'guidance', name: 'Wegweisung (Guidance)', level: 0, school: 'Erkenntnis', details: 'Ziel erhält innerhalb von 1 Min. +1d4 auf einen Attributswurf deiner Wahl.', classes: ['cleric', 'druid', 'ranger', 'paladin'], isDefault: true },
  { id: 'sacred_flame', name: 'Heiliges Flämmchen (Sacred Flame)', level: 0, school: 'Evokation', details: 'Ziel muss Rettungswurf (DEX) bestehen oder erleidet 1d8 gleißenden Schaden. Ignoriert Deckung.', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'mind_sliver', name: 'Gedankensprung (Mind Sliver)', level: 0, school: 'Verzauberung', details: 'Ziel muss Rettungswurf (INT) bestehen oder erleidet 1d6 mentalen Schaden und -1d4 auf den nächsten Rettungswurf.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'blade_ward', name: 'Klingenbann (Blade Ward)', level: 0, school: 'Abwehr', details: 'Du hast bis zum Ende deines nächsten Zuges Resistenz gegen Hieb-, Stich- und Wuchtschaden.', classes: ['bard', 'sorcerer', 'warlock', 'wizard', 'ranger', 'paladin', 'druid', 'cleric'], isDefault: true },
  { id: 'druidcraft', name: 'Druidenkunst (Druidcraft)', level: 0, school: 'Transmutation', details: 'Erschafft kleine Natureffekte (z.B. Wettervorhersage, Knospen öffnen, Harmloses Feuer).', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'thorn_whip', name: 'Dornenpeitsche (Thorn Whip)', level: 0, school: 'Transmutation', details: 'Nahkampf-Zauberangriff (Reichweite 30 Fuß). Verursacht 1d6 Hiebschaden und zieht Ziel 10 Fuß näher.', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'ray_of_frost', name: 'Eiskälte (Ray of Frost)', level: 0, school: 'Evokation', details: 'Fernkampf-Zauberangriff. Verursacht 1d8 Kälteschaden und reduziert die Bewegungsrate des Ziels um 10 Fuß.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'mending', name: 'Ausbessern (Mending)', level: 0, school: 'Transmutation', details: 'Repariert einen einzelnen Riss oder Bruch in einem Gegenstand (bis zu 1 Fuß Kantenlänge).', classes: ['bard', 'cleric', 'druid', 'ranger', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'poison_spray', name: 'Giftspruch (Poison Spray)', level: 0, school: 'Beschwörung', details: 'Ziel in 10 Fuß muss Rettungswurf (CON) bestehen oder erleidet 1d12 Giftschaden.', classes: ['druid', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'shocking_grasp', name: 'Schockgriff (Shocking Grasp)', level: 0, school: 'Evokation', details: 'Nahkampf-Zauberangriff (Vorteil gegen gerüstete Ziele). Verursacht 1d8 Blitzschaden; Ziel kann keine Reaktionen nutzen.', classes: ['sorcerer', 'wizard'], isDefault: true },
  { id: 'shillelagh', name: 'Shillelagh', level: 0, school: 'Transmutation', details: 'Verwandelt eine Keule/Viertelstab in eine magische Waffe (1d8 Schaden, nutzt Weisheit für Angriffe).', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'thaumaturgy', name: 'Thaumaturgie (Thaumaturgy)', level: 0, school: 'Transmutation', details: 'Erschafft kleine Wunder (z.B. donnernde Stimme, Türen knallen, Flammenfarbe ändern) für 1 Minute.', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'minor_illusion', name: 'Kleine Illusion (Minor Illusion)', level: 0, school: 'Illusion', details: 'Erschafft ein Bild oder ein Geräusch in einem Bereich bis zu 5 Fuß Kantenlänge.', classes: ['bard', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'eldritch_blast', name: 'Schauriger Strahl (Eldritch Blast)', level: 0, school: 'Evokation', details: 'Fernkampf-Zauberangriff (Reichweite 120 Fuß). Verursacht 1d10 Kraftschaden. Skaliert mit Stufe.', classes: ['warlock'], isDefault: true },
  { id: 'message', name: 'Gedankenbotschaft (Message)', level: 0, school: 'Transmutation', details: 'Flüstere eine Nachricht an eine Kreatur in 120 Fuß Entfernung. Sie kann flüsternd antworten.', classes: ['bard', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'vicious_mockery', name: 'Grausamer Spott (Vicious Mockery)', level: 0, school: 'Verzauberung', details: 'Ziel muss Rettungswurf (WIS) bestehen oder erleidet 1d4 mentalen Schaden und Nachteil beim nächsten Angriff.', classes: ['bard'], isDefault: true },
  { id: 'frostbite', name: 'Frostbiss (Frostbite)', level: 0, school: 'Evokation', details: 'Ziel muss Rettungswurf (CON) bestehen oder erleidet 1d6 Kälteschaden und Nachteil beim nächsten Waffenangriff.', classes: ['druid', 'sorcerer', 'warlock', 'wizard', 'ranger'], isDefault: true },
  { id: 'produce_flame', name: 'Feuerspucken (Produce Flame)', level: 0, school: 'Beschwörung', details: 'Eine Flamme erscheint in deiner Hand. Spendet Licht oder kann als Fernkampfangriff für 1d8 Feuerschaden geworfen werden.', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'resistance', name: 'Resistenz (Resistance)', level: 0, school: 'Abwehr', details: 'Kreatur erhält innerhalb von 1 Min. +1d4 auf den nächsten Rettungswurf deiner Wahl.', classes: ['cleric', 'druid', 'ranger', 'paladin'], isDefault: true },
  { id: 'acid_splash', name: 'Säurespritzer (Acid Splash)', level: 0, school: 'Beschwörung', details: 'Säureblase verursacht 1d6 Säureschaden bei einer Kreatur oder zwei nebeneinanderstehenden (DEX-Rettungswurf).', classes: ['sorcerer', 'wizard'], isDefault: true },
  { id: 'sword_burst', name: 'Schwertkonfrontation (Sword Burst)', level: 0, school: 'Beschwörung', details: 'Klingenwirbel umgibt dich. Alle Kreaturen in 5 Fuß müssen Rettungswurf (DEX) machen oder erleiden 1d6 Kraftschaden.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'thunderclap', name: 'Donnerknall (Thunderclap)', level: 0, school: 'Evokation', details: 'Erzeugt ein lautes Donnern. Kreaturen in 5 Fuß müssen Rettungswurf (CON) machen oder erleidet 1d6 Donnerschaden.', classes: ['bard', 'druid', 'sorcerer', 'warlock', 'wizard'], isDefault: true },

  // --- ZAUBER 1. GRADS (LEVEL 1) ---
  { id: 'magic_missile', name: 'Magisches Geschoss (Magic Missile)', level: 1, school: 'Evokation', details: 'Erschafft 3 Geschosse, die unfehlbar treffen. Jedes verursacht 1d4 + 1 Kraftschaden.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'shield_spell', name: 'Schild (Shield)', level: 1, school: 'Abwehr', details: 'Reaktion bei Angriff. +5 Rüstungsklasse (AC) bis zum nächsten Zug und immun gegen Magisches Geschoss.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'cure_wounds', name: 'Wunden heilen (Cure Wounds)', level: 1, school: 'Beschwörung', details: 'Heilt eine berührte Kreatur um 1d8 + dein Zauberattribut-Modifikator Trefferpunkte.', classes: ['cleric', 'bard', 'druid', 'ranger', 'paladin'], isDefault: true },
  { id: 'healing_word', name: 'Heilendes Wort (Healing Word)', level: 1, school: 'Beschwörung', details: 'Bonusaktion. Heilt eine sichtbare Kreatur in 60 Fuß um 1d4 + dein Zauberattribut-Modifikator Trefferpunkte.', classes: ['cleric', 'bard', 'druid'], isDefault: true },
  { id: 'bless', name: 'Segen (Bless)', level: 1, school: 'Verzauberung', details: 'Bis zu 3 Kreaturen addieren +1d4 auf ihre Angriffs- und Rettungswürfe für 1 Minute (Konzentration).', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'shield_of_faith', name: 'Bannschild (Shield of Faith)', level: 1, school: 'Abwehr', details: 'Erhöht die Rüstungsklasse (AC) einer Kreatur in 60 Fuß um +2 für bis zu 10 Minuten (Konzentration).', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'thunderwave', name: 'Donnerwoge (Thunderwave)', level: 1, school: 'Evokation', details: 'Verursacht 2d8 Donnerschaden in einem 15-Fuß-Würfel und stößt getroffene Kreaturen 10 Fuß zurück.', classes: ['wizard', 'sorcerer', 'druid', 'bard'], isDefault: true },
  { id: 'sleep', name: 'Schlaf (Sleep)', level: 1, school: 'Verzauberung', details: 'Schläfert Kreaturen in einem Bereich ein (Ziele werden kampfunfähig oder schlafen ein).', classes: ['wizard', 'sorcerer', 'bard'], isDefault: true },
  { id: 'sanctuary', name: 'Heiligtum (Sanctuary)', level: 1, school: 'Abwehr', details: 'Schützt eine Kreatur vor Angriffen. Angreifer müssen Rettungswurf (WIS) bestehen oder neuen Angriff wählen.', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'hellish_rebuke', name: 'Höllischer Tadel (Hellish Rebuke)', level: 1, school: 'Evokation', details: 'Reaktion bei Schaden. Angreifer erleidet 2d10 Feuerschaden (DEX-Rettungswurf für Halbschaden).', classes: ['warlock'], isDefault: true },
  { id: 'witch_bolt', name: 'Hexenpfeil (Witch Bolt)', level: 1, school: 'Evokation', details: 'Fernkampf-Zauberangriff. Verursacht 1d12 Blitzschaden und erlaubt es, jede Runde per Aktion erneut 1d12 Schaden zuzufügen.', classes: ['wizard', 'sorcerer', 'warlock'], isDefault: true },
  { id: 'hex', name: 'Verhexen (Hex)', level: 1, school: 'Erkenntnis', details: 'Bonusaktion. Fügt dem Ziel 1d6 nekrotischen Schaden bei Treffern zu und gibt Nachteil auf ein gewähltes Attribut.', classes: ['warlock'], isDefault: true },
  { id: 'hunters_mark', name: 'Mal des Jägers (Hunter\'s Mark)', level: 1, school: 'Erkenntnis', details: 'Bonusaktion. Fügt markiertem Ziel 1d6 Schaden bei Treffern zu und erleichtert Spurensuchen (Konzentration).', classes: ['ranger'], isDefault: true },
  { id: 'goodberry', name: 'Gutes Beerenkraut (Goodberry)', level: 1, school: 'Transmutation', details: 'Erschafft 10 magische Beeren. Jede Beere heilt 1 Trefferpunkt und sättigt für einen Tag.', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'entangle', name: 'Verstricken (Entangle)', level: 1, school: 'Beschwörung', details: 'Pflanzen halten Kreaturen in einem 20-Fuß-Bereich fest (Rettungswurf STR zum Befreien).', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'animal_friendship', name: 'Tierfreundschaft (Animal Friendship)', level: 1, school: 'Verzauberung', details: 'Überzeugt ein Tier mit INT < 4 in 30 Fuß, dass du ihm nichts Böses willst (24 Std.).', classes: ['bard', 'druid', 'ranger'], isDefault: true },
  { id: 'tashas_laughter', name: 'Hässliches Lachen (Tasha\'s Hideous Laughter)', level: 1, school: 'Verzauberung', details: 'Ziel bricht in hysterisches Lachen aus, stürzt liegend zu Boden und wird kampfunfähig (Konzentration).', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'color_spray', name: 'Farbe sprühen (Color Spray)', level: 1, school: 'Illusion', details: 'Erschafft einen bunten Lichtkegel von 15 Fuß. Blendet Kreaturen darin bis zum Ende deines nächsten Zuges.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'burning_hands', name: 'Brennende Hände (Burning Hands)', level: 1, school: 'Evokation', details: 'Verursacht 3d6 Feuerschaden in einem 15-Fuß-Kegel (DEX-Rettungswurf für Halbschaden).', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'faerie_fire', name: 'Feenfeuer (Faerie Fire)', level: 1, school: 'Evokation', details: 'Umreißt Objekte/Kreaturen im Bereich mit Licht. Angriffe gegen sie haben Vorteil (Konzentration).', classes: ['bard', 'druid'], isDefault: true },
  { id: 'identify', name: 'Identifizieren (Identify)', level: 1, school: 'Erkenntnis', details: 'Erforsche bei Berührung die Eigenschaften, Funktionen und Ladungen eines magischen Gegenstands.', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'silent_image', name: 'Lautlose Täuschung (Silent Image)', level: 1, school: 'Illusion', details: 'Erschafft eine visuelle Illusion (z.B. Kreatur, Objekt) bis zu 15 Fuß Größe (Konzentration).', classes: ['bard', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'command', name: 'Befehl (Command)', level: 1, school: 'Verzauberung', details: 'Zwingt eine Kreatur in 60 Fuß Entfernung, einem einwortigen Befehl wie "Halt" oder "Flieh" zu folgen.', classes: ['cleric', 'paladin', 'warlock', 'bard'], isDefault: true },
  { id: 'expeditious_retreat', name: 'Gleitender Schritt (Expeditious Retreat)', level: 1, school: 'Transmutation', details: 'Bonusaktion. Erlaubt es dir, sofort und als Bonusaktion in jedem deiner Züge zu spurten.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'false_life', name: 'Falsches Leben (False Life)', level: 1, school: 'Nekromantie', details: 'Gewährt dir 1d4 + 4 temporäre Trefferpunkte für eine Stunde.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'alarm_spell', name: 'Wachsame Warnung (Alarm)', level: 1, school: 'Abwehr', details: 'Sichert ein Gebiet von 20 Fuß. Löst mentalen oder hörbaren Alarm bei unbefugtem Betreten aus (8 Std.).', classes: ['ranger', 'wizard'], isDefault: true },
  { id: 'divine_smite', name: 'Göttliches Zerschmettern (Divine Smite)', level: 1, school: 'Evokation', details: 'Bonusaktion nach einem Treffer mit einer Nahkampfwaffe. Fügt +2d8 gleißenden Schaden hinzu.', classes: ['paladin'], isDefault: true },
  { id: 'thunderous_smite', name: 'Donnerndes Zerschmettern (Thunderous Smite)', level: 1, school: 'Evokation', details: 'Bonusaktion. Nächster Nahkampftreffer verursacht +2d6 Donnerschaden und stößt Ziel ggf. um.', classes: ['paladin'], isDefault: true },
  { id: 'fog_cloud', name: 'Nebelwolke (Fog Cloud)', level: 1, school: 'Beschwörung', details: 'Erschafft eine Nebelkugel im Radius von 20 Fuß, die die Sicht vollständig blockiert (Konzentration).', classes: ['druid', 'ranger', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'absorb_elements', name: 'Elemente absorbieren (Absorb Elements)', level: 1, school: 'Abwehr', details: 'Reaktion auf erlittenen Elementschaden. Gewährt Resistenz und fügt +1d6 des Schadens beim nächsten Nahkampfangriff zu.', classes: ['druid', 'ranger', 'sorcerer', 'wizard'], isDefault: true }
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
  const backgroundsData = localStorage.getItem(STORAGE_KEYS.BACKGROUNDS);
  if (backgroundsData === null) {
    localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(DEFAULT_BACKGROUNDS));
  } else {
    try {
      const parsedBackgrounds = JSON.parse(backgroundsData);
      const customBackgrounds = parsedBackgrounds.filter(bg => !bg.isDefault);
      const updatedBackgrounds = [...DEFAULT_BACKGROUNDS, ...customBackgrounds];
      localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(updatedBackgrounds));
    } catch (e) {
      console.error("Error updating backgrounds seed", e);
    }
  }
  const spellsData = localStorage.getItem(STORAGE_KEYS.SPELLS);
  if (spellsData === null) {
    localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(DEFAULT_SPELLS));
  } else {
    try {
      const parsedSpells = JSON.parse(spellsData);
      const customSpells = parsedSpells.filter(s => !s.isDefault);
      const updatedSpells = [...DEFAULT_SPELLS, ...customSpells];
      localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(updatedSpells));
    } catch (e) {
      console.error("Error updating spells seed", e);
    }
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
