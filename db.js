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
      { name: 'Einfallsreich', description: 'Du erhältst Heldische Inspiration, wann immer du eine lange Rast beendest.' },
      { name: 'Geschickt', description: 'Du bist in einer Fertigkeit deiner Wahl geübt.' },
      { name: 'Vielseitig', description: 'Du erhältst ein Herkunftstalent deiner Wahl (z. B. Begabt (Skilled) oder Zähigkeit (Tough)).' }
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
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 18 Meter (60 Fuß) weit sehen.' },
      { name: 'Feenblut', description: 'Du hast Vorteil bei Rettungswürfen, um den Zustand Bezaubert zu vermeiden oder zu beenden. Magie kann dich nicht einschläfern.' },
      { name: 'Scharfe Sinne', description: 'Du bist in einer der folgenden Fertigkeiten geübt: Motiv erkennen (Insight), Überlebenskunst (Survival) oder Wahrnehmung (Perception).' },
      { name: 'Trance', description: 'Du musst nicht schlafen und kannst nicht magisch zum Einschlafen gebracht werden. Eine lange Rast dauert für dich nur 4 Stunden, wenn du in tranceartiger Meditation verbleibst.' }
    ],
    subraces: [
      {
        id: 'high_elf',
        name: 'Hochelf',
        description: 'Besitzt die arkan-feenhafte Magie der Wildnis.',
        traits: [
          { name: 'Hochelfen-Magie', description: 'Du kennst den Zaubertrick Taschenspielerei (Prestidigitation). Nach einer langen Rast kannst du diesen durch einen anderen Magier-Zaubertrick ersetzen. Ab Stufe 3 kannst du Magie entdecken (Detect Magic) und ab Stufe 5 Nebelschritt (Misty Step) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'int',
        grantedSpells: [
          { spellId: 'prestidigitation', levelReq: 1 },
          { spellId: 'detect_magic', levelReq: 3 },
          { spellId: 'misty_step', levelReq: 5 }
        ]
      },
      {
        id: 'wood_elf',
        name: 'Waldelf',
        speed: 35,
        description: 'Schnell und heimlich, getragen von der Magie urtümlicher Wälder.',
        traits: [
          { name: 'Waldelfen-Magie', description: 'Deine Bewegungsrate erhöht sich auf 35 Fuß (10 Meter). Du kennst den Zaubertrick Druidenkunst (Druidcraft). Ab Stufe 3 kannst du Lange Schritte (Longstrider) und ab Stufe 5 Spurloses Gehen (Pass Without Trace) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'wis',
        grantedSpells: [
          { spellId: 'druidcraft', levelReq: 1 },
          { spellId: 'longstrider', levelReq: 3 },
          { spellId: 'pass_without_trace', levelReq: 5 }
        ]
      },
      {
        id: 'drow',
        name: 'Drow (Dunkelelf)',
        description: 'Trägt die Schattenmagie der Tiefen des Unterreichs in sich.',
        traits: [
          { name: 'Drow-Magie', description: 'Deine Dunkelsicht erhöht sich auf 36 Meter (120 Fuß). Du kennst den Zaubertrick Tanzende Lichter (Dancing Lights). Ab Stufe 3 kannst du Feenfeuer (Faerie Fire) und ab Stufe 5 Dunkelheit (Darkness) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'cha',
        grantedSpells: [
          { spellId: 'dancing_lights', levelReq: 1 },
          { spellId: 'faerie_fire', levelReq: 3 },
          { spellId: 'darkness', levelReq: 5 }
        ]
      }
    ],
    isDefault: true
  },
  {
    id: 'dwarf',
    name: 'Zwerg',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Zwergisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 36 Meter (120 Fuß) weit sehen.' },
      { name: 'Zwergische Unverwüstlichkeit', description: 'Du hast Resistenz gegen Giftschaden und Vorteil bei Rettungswürfen gegen den Zustand Vergiftet.' },
      { name: 'Zwergische Zähigkeit', description: 'Dein Trefferpunktmaximum erhöht sich auf Stufe 1 um 1 und danach bei jedem Stufenaufstieg um weitere 1.' },
      { name: 'Steingespür', description: 'Als Bonusaktion kannst du für 10 Minuten Erschütterungssinn (Tremorsense) mit einer Reichweite von 18 Metern (60 Fuß) erhalten, solange du eine Steinoberfläche berührst. Nutzung entspricht deinem Übungsbonus pro lange Rast.' }
    ],
    isDefault: true
  },
  {
    id: 'halfling',
    name: 'Halbling',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Halblingisch'],
    traits: [
      { name: 'Angeborene Verstohlenheit', description: 'Du kannst die Verstecken-Aktion auch dann ausführen, wenn du nur von einer Kreatur verdeckt wirst, die mindestens eine Kategorie größer ist als du.' },
      { name: 'Halblingsgewandheit', description: 'Du kannst dich durch den Bereich jeder Kreatur bewegen, die mindestens eine Kategorie größer ist als du (nicht anhalten).' },
      { name: 'Halblingsglück', description: 'Wenn du eine 1 bei einem W20-Wurf würfelst, darfst du noch einmal würfeln (musst das neue Ergebnis verwenden).' },
      { name: 'Tapferkeit', description: 'Du hast Vorteil bei Rettungswürfen gegen den Zustand Verängstigt.' }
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
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 18 Meter (60 Fuß) weit sehen.' },
      { name: 'Celestische Resistenz', description: 'Du hast Resistenz gegen gleißenden Schaden und nekrotischen Schaden.' },
      { name: 'Heilende Hände', description: 'Als magische Aktion kannst du eine Kreatur berühren und mit einer Anzahl von W4 in Höhe deines Übungsbonus würfeln, um sie in Höhe der Summe zu heilen (1x pro lange Rast).' },
      { name: 'Lichtträger', description: 'Du kennst den Zaubertrick Licht (Light).' },
      { name: 'Celestische Offenbarung', description: 'Ab Stufe 3 kannst du dich als Bonusaktion für 1 Minute verwandeln (1x pro lange Rast) und einmal pro Zug zusätzlichem Schaden in Höhe deines Übungsbonus zufügen. Wähle eine Form: **Himmlische Flügel** (Fliegen, gleißender Schaden), **Inneres Strahlen** (Licht ausstrahlen, gleißender Schaden für umstehende Kreaturen) oder **Nekrotische Spukgestalt** (Gegner verängstigen, nekrotischer Schaden).' }
    ],
    spellcastingAbility: 'cha',
    grantedSpells: ['light'],
    isDefault: true
  },
  {
    id: 'dragonborn',
    name: 'Drachenblütiger',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Drachisch'],
    traits: [
      { name: 'Drakonische Abstammung', description: 'Wähle einen drakonischen Vorfahren aus der Drachen-Tabelle. Dies bestimmt deine Odemwaffen-Schadensart und deine Schadensresistenz.' },
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 18 Meter (60 Fuß) weit sehen.' },
      { name: 'Odemwaffe', description: 'Ersetze einen Angriff deiner Angriffsaktion durch das Ausatmen magischer Energie (4,5m Kegel oder 9m lange, 1,5m breite Linie). Rettungswurf Geschicklichkeit (SG 8 + CON-Mod + Übungsbonus) oder 1W10 Schaden der entsprechenden Art (halbierter Schaden bei Erfolg). Steigt auf 2W10 (Stufe 5), 3W10 (Stufe 11), 4W10 (Stufe 17). Häufigkeit gleich Übungsbonus pro lange Rast.' },
      { name: 'Schadensresistenz', description: 'Resistenz gegen die Schadensart deines Vorfahren.' },
      { name: 'Drakonischer Flug', description: 'Ab Stufe 5 kannst du dir als Bonusaktion für 10 Minuten geisterhafte Flügel wachsen lassen und erhältst eine Flugbewegungsrate in Höhe deiner Bewegungsrate (1x pro lange Rast).' }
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
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 18 Meter (60 Fuß) weit sehen.' },
      { name: 'Außerweltliche Präsenz', description: 'Du kennst den Zaubertrick Thaumaturgie (Thaumaturgy).' }
    ],
    subraces: [
      {
        id: 'infernal_tiefling',
        name: 'Infernalischer Tiefling',
        description: 'Verbunden mit den Neun Höllen und teuflischem Feuer.',
        traits: [
          { name: 'Infernalisches Erbe', description: 'Du hast Resistenz gegen Feuerschaden und kennst den Zaubertrick Feuerpfeil (Fire Bolt). Ab Stufe 3 kannst du Höllischer Tadel (Hellish Rebuke) und ab Stufe 5 Dunkelheit (Darkness) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'cha',
        grantedSpells: [
          { spellId: 'firebolt', levelReq: 1 },
          { spellId: 'hellish_rebuke', levelReq: 3 },
          { spellId: 'darkness', levelReq: 5 }
        ]
      },
      {
        id: 'abyssal_tiefling',
        name: 'Abyssischer Tiefling',
        description: 'Verbunden mit dem endlosen Chaos des Abyss und dämonischem Gift.',
        traits: [
          { name: 'Abyssisches Erbe', description: 'Du hast Resistenz gegen Giftschaden und kennst den Zaubertrick Gift versprühen (Poison Spray). Ab Stufe 3 kannst du Strahl der Übelkeit (Ray of Sickness) und ab Stufe 5 Person festhalten (Hold Person) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'cha',
        grantedSpells: [
          { spellId: 'poison_spray', levelReq: 1 },
          { spellId: 'ray_of_sickness', levelReq: 3 },
          { spellId: 'hold_person', levelReq: 5 }
        ]
      },
      {
        id: 'chthonic_tiefling',
        name: 'Chthonischer Tiefling',
        description: 'Verbunden mit der Finsternis des Hades und unholdischer Nekromantie.',
        traits: [
          { name: 'Chthonisches Erbe', description: 'Du hast Resistenz gegen nekrotischen Schaden und kennst den Zaubertrick Kalte Hand (Chill Touch). Ab Stufe 3 kannst du Falsches Leben (False Life) und ab Stufe 5 Schwächestrahl (Ray of Enfeeblement) jeweils einmal pro lange Rast wirken.' }
        ],
        spellcastingAbility: 'cha',
        grantedSpells: [
          { spellId: 'chill_touch', levelReq: 1 },
          { spellId: 'false_life', levelReq: 3 },
          { spellId: 'ray_of_enfeeblement', levelReq: 5 }
        ]
      }
    ],
    isDefault: true
  },
  {
    id: 'gnome',
    name: 'Gnom',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Gnomisch'],
    traits: [
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 18 Meter (60 Fuß) weit sehen.' },
      { name: 'Gnomische Gerissenheit', description: 'Du hast Vorteil bei allen Rettungswürfen auf Intelligenz, Weisheit und Charisma.' }
    ],
    subraces: [
      {
        id: 'forest_gnome',
        name: 'Waldgnom',
        description: 'Verbindung zu Naturgeistern und angeborenen Illusionen.',
        traits: [
          { name: 'Waldgnom-Erbe', description: 'Du kennst den Zaubertrick Einfache Illusion (Minor Illusion) und hast stets Mit Tieren sprechen (Speak with Animals) vorbereitet. Du kannst Mit Tieren sprechen so oft ohne Zauberplatz wirken, wie dein Übungsbonus pro lange Rast beträgt.' }
        ],
        spellcastingAbility: 'int',
        grantedSpells: [
          { spellId: 'minor_illusion', levelReq: 1 },
          { spellId: 'speak_with_animals', levelReq: 1 }
        ]
      },
      {
        id: 'rock_gnome',
        name: 'Felsengnom',
        description: 'Magische Erfinder und begabte Uhrwerk-Tüftler.',
        traits: [
          { name: 'Felsengnom-Erbe', description: 'Du kennst die Zaubertricks Tricks/Taschenspielerei (Prestidigitation) und Ausbessern (Mending). Du kannst 10 Minuten lang Tricks wirken, um einen winzigen Uhrwerk-Apparat zu erschaffen (z. B. Spielzeug, Feuermacher oder Musikbox). Der Apparat erzeugt den von dir gewählten Zaubereffekt, wenn er per Bonusaktion berührt wird. Du kannst bis zu 3 Apparate zeitgleich besitzen, die nach 8 Stunden zerfallen.' }
        ],
        spellcastingAbility: 'int',
        grantedSpells: [
          { spellId: 'prestidigitation', levelReq: 1 },
          { spellId: 'mending', levelReq: 1 }
        ]
      }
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
      { name: 'Dunkelsicht', description: 'Du kannst im Dunkeln 36 Meter (120 Fuß) weit sehen.' },
      { name: 'Adrenalinrausch', description: 'Als Bonusaktion kannst du die Spurt-Aktion ausführen und erhältst temporäre Trefferpunkte in Höhe deines Übungsbonus. Diese Fähigkeit kannst du so oft wie dein Übungsbonus pro kurze oder lange Rast nutzen.' },
      { name: 'Durchhaltevermögen', description: 'Wenn du auf 0 Trefferpunkte reduziert wirst (ohne direkt zu sterben), verbleibst du bei 1 Trefferpunkt (1x pro lange Rast).' }
    ],
    isDefault: true
  },
  {
    id: 'goliath',
    name: 'Goliath',
    speed: 35,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', 'Riesisch'],
    traits: [
      { name: 'Kräftiger Körperbau', description: 'Du hast Vorteil bei allen Attributswürfen zum Beenden des Zustands Gepackt (Grappled). Zudem zählt deine Traglast für die nächsthöhere Größenkategorie.' },
      { name: 'Große Gestalt', description: 'Ab Stufe 5 kannst du deine Größe als Bonusaktion für 10 Minuten auf Groß ändern (sofern Platz vorhanden). Währenddessen hast du Vorteil bei Stärkewürfen und deine Bewegungsrate ist um 3 Meter (10 Fuß) erhöht (1x pro lange Rast).' }
    ],
    subraces: [
      {
        id: 'frost_giant',
        name: 'Frostriese (Abstammung)',
        description: 'Gabe des Frostriesen: Kälteschaden und Verlangsamung.',
        traits: [
          { name: 'Eiseskälte', description: 'Wenn du ein Ziel triffst, kannst du ihm zusätzlich 1W6 Kälteschaden zufügen und seine Bewegungsrate bis zu deinem nächsten Zug um 3 Meter (10 Fuß) verringern. Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      },
      {
        id: 'stone_giant',
        name: 'Steinriese (Abstammung)',
        description: 'Gabe des Steinriesen: Schadensreduktion.',
        traits: [
          { name: 'Felsenfestigkeit', description: 'Wenn du Schaden erleidest, kannst du per Reaktion mit 1W12 würfeln, deinen Konstitutionsmodifikator addieren und den Schaden um diese Summe reduzieren. Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      },
      {
        id: 'fire_giant',
        name: 'Feuerriese (Abstammung)',
        description: 'Gabe des Feuerriesen: Zusätzlicher Feuerschaden.',
        traits: [
          { name: 'Feuersbrunst', description: 'Wenn du ein Ziel triffst, kannst du ihm zusätzlich 1W10 Feuerschaden zufügen. Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      },
      {
        id: 'hill_giant',
        name: 'Hügelriese (Abstammung)',
        description: 'Gabe des Hügelriesen: Gegner umwerfen.',
        traits: [
          { name: 'Hügelsturz', description: 'Wenn du eine Kreatur (max. Größe Groß) triffst, kannst du sie zusätzlich zu Boden werfen (Prone). Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      },
      {
        id: 'storm_giant',
        name: 'Sturmriese (Abstammung)',
        description: 'Gabe des Sturmriesen: Blitzender Gegenangriff.',
        traits: [
          { name: 'Sturmdonner', description: 'Wenn dir eine Kreatur in 18m Reichweite Schaden zufügt, kannst du per Reaktion 1W8 Schallschaden an ihr verursachen. Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      },
      {
        id: 'cloud_giant',
        name: 'Wolkenriese (Abstammung)',
        description: 'Gabe des Wolkenriesen: Teleportation.',
        traits: [
          { name: 'Wolkensprung', description: 'Als Bonusaktion kannst du dich bis zu 9 Meter (30 Fuß) weit an einen sichtbaren freien Ort teleportieren. Häufigkeit entspricht deinem Übungsbonus pro lange Rast.' }
        ]
      }
    ],
    isDefault: true
  }
];

const DEFAULT_CLASSES = [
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
      options: ['athletics', 'acrobatics', 'animal_handling', 'history', 'insight', 'intimidation', 'perception', 'survival']
    },
    features: [
      { level: 1, name: 'Kampfrausch (Rage)', description: 'Gehe als Bonusaktion in einen Kampfrausch. Erhalte Vorteil auf Stärke-Würfe/-Rettungswürfe, +2 Schadensbonus auf Stärke-Nahkampfangriffe und Resistenz gegen Hieb-, Stich- und Wuchtschaden.' },
      { level: 1, name: 'Ungerüstete Verteidigung', description: 'Wenn du keine Rüstung trägst, entspricht deine Rüstungsklasse (AC) 10 + DEX-Mod + CON-Mod.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Deine Vertrautheit mit Waffen gestattet dir, die Meisterschaftseigenschaften zweier Waffenarten zu verwenden (z. B. Zweihandaxt, Beil).' },
      { level: 2, name: 'Gefahrengespür', description: 'Du bist bei Geschicklichkeitsrettungswürfen im Vorteil, sofern du nicht kampfunfähig bist.' },
      { level: 2, name: 'Rücksichtsloser Angriff', description: 'Erhalte Vorteil auf deine stärkebasierten Nahkampfangriffe, aber Angriffe gegen dich sind ebenfalls im Vorteil.' },
      { level: 3, name: 'Urwissen', description: 'Du erhältst Übung in einer weiteren Fertigkeit. Im Kampfrausch kannst du Stärke für Akrobatik, Einschüchtern, Heimlichkeit, Überlebenskunst oder Wahrnehmung nutzen.' }
    ],
    subclasses: [
      {
        id: 'berserker',
        name: 'Pfad des Berserkers',
        description: 'Nutze ungezügelte Wut, um brutale Gewalt auf dem Schlachtfeld auszuüben.',
        features: [
          { level: 3, name: 'Raserei (Frenzy)', description: 'Im Kampfrausch fügt dein Rücksichtsloser Angriff dem ersten getroffenen Ziel zusätzlichen Schaden in Höhe deines Kampfrausch-Schadensbonus in W6 zu.' }
        ]
      },
      {
        id: 'eiferer',
        name: 'Pfad des Eiferers',
        description: 'Verbinde deinen Kampfrausch mit der Macht und dem Zorn einer Gottheit.',
        features: [
          { level: 3, name: 'Göttliche Wut (Divine Fury)', description: 'Einmal pro Zug im Kampfrausch verursacht dein erster Treffer zusätzlich 1W6 + halbe Barbarenstufe gleißenden oder nekrotischen Schaden.' },
          { level: 3, name: 'Krieger der Götter (Warrior of the Gods)', description: 'Du hast einen heilenden Vorrat von 4W12, den du als Bonusaktion nutzen kannst, um dich selbst zu heilen.' }
        ]
      },
      {
        id: 'weltenbaum',
        name: 'Pfad des Weltenbaums',
        description: 'Verbinde dich im Kampfrausch mit dem kosmischen Baum Yggdrasil für Lebenskraft und Dimensionsreisen.',
        features: [
          { level: 3, name: 'Lebenskraft des Baums (Vitality of the Tree)', description: 'Wenn du in den Kampfrausch gehst, erhältst du temporäre TP in Höhe deiner Barbarenstufe. Zu Beginn deines Zuges kannst du einem Verbündeten in 3 m temporäre TP gewähren.' }
        ]
      },
      {
        id: 'wildes_herz',
        name: 'Pfad des Wilden Herzens',
        description: 'Schreite in enger Verbundenheit mit der Tierwelt und nutze deren Urmächte.',
        features: [
          { level: 3, name: 'Kampfrausch der Wildnis (Rage of the Wilds)', description: 'Wähle beim Kampfrausch: Adler (Bonusaktion Spurt/Rückzug), Bär (Resistenz gegen fast allen Schaden) oder Wolf (Verbündete haben Vorteil auf Angriffe gegen nahe Gegner).' },
          { level: 3, name: 'Tierflüsterer (Spirit Speaker)', description: 'Du kannst die Zauber Tiersinn und Mit Tieren sprechen als Rituale wirken (Weisheit).' }
        ]
      }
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
      { level: 1, name: 'Bardische Inspiration', description: 'Vergib als Bonusaktion einem Verbündeten in 18 m einen Inspirationswürfel (W6), den er auf Würfe addieren kann (CHA-Mod-mal pro lange Rast).' },
      { level: 2, name: 'Alleskönner (Jack of all Trades)', description: 'Füge die Hälfte deines Übungsbonus auf alle Fertigkeitswürfe hinzu, in denen du nicht geübt bist.' },
      { level: 2, name: 'Expertise', description: 'Wähle zwei deiner gelernten Fertigkeiten. Dein Übungsbonus wird dafür verdoppelt.' }
    ],
    subclasses: [
      {
        id: 'tanz',
        name: 'Schule des Tanzes',
        description: 'Setze Rhythmus, Eleganz und geschmeidige Beweglichkeit als Waffe und Schutz im Kampf ein.',
        features: [
          { level: 3, name: 'Blendende Beinarbeit (Dazzling Footwork)', description: 'Ohne Rüstung/Schild hast du Vorteil auf Auftreten (Tanz), deine AC ist 10 + DEX-Mod + CHA-Mod, und du kannst dich bewegen, wenn du deine Inspiration einsetzt.' }
        ]
      },
      {
        id: 'wagemut',
        name: 'Schule des Wagemuts',
        description: 'Verschmelze bardische Inspiration und Kampfgeschick an vorderster Front.',
        features: [
          { level: 3, name: 'Kampfinspiration', description: 'Bardische Inspiration kann für Waffenschadenswürfe verwendet oder zur Rüstungsklasse gegen einen Angriff addiert werden.' },
          { level: 3, name: 'Zusätzliche Übungen', description: 'Du erhältst Übung mit mittelschweren Rüstungen, Schilden und Kriegswaffen.' }
        ]
      },
      {
        id: 'wissen',
        name: 'Schule des Wissens',
        description: 'Sammle Wissen aus allen Bereichen und verwende Geisteskraft, um Feinde zu verwirren.',
        features: [
          { level: 3, name: 'Schneidende Worte (Cutting Words)', description: 'Als Reaktion kannst du eine Bardische Inspiration verbrauchen, um das Angriffs-, Schadens- oder Attributsergebnis eines Feindes in 18 m zu verringern.' },
          { level: 3, name: 'Zusätzliches Wissen', description: 'Du erhältst Übung in drei Fertigkeiten deiner Wahl.' }
        ]
      },
      {
        id: 'zauberbann',
        name: 'Schule des Zauberbanns',
        description: 'Nutze die zauberhafte, betörende Wildheit der Feenmagie, um Verbündete zu stärken.',
        features: [
          { level: 3, name: 'Mantel der Inspiration (Mantle of Inspiration)', description: 'Als Bonusaktion gibst du Verbündeten in 18 m temporäre HP (2x Inspirationswürfel) und erlaubst ihnen eine freie Bewegung als Reaktion.' },
          { level: 3, name: 'Betörende Magie (Beguiling Magic)', description: 'Du hast Person bezaubern und Spiegelbilder stets vorbereitet. Wenn du einen Verzauberungs-/Illusionszauber wirkst, kannst du eine Kreatur bezaubern oder verängstigen.' }
        ]
      }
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
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Klerikerzauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Göttliche Ordnung (Primal Order)', description: 'Wähle: Beschützer (Übung mit Kriegswaffen und schweren Rüstungen) oder Gelehrter (Expertise in zwei Klerikerfertigkeiten).' },
      { level: 2, name: 'Göttliche Macht fokussieren (Channel Divinity)', description: 'Kanalisiere göttliche Energie für: Göttlicher Funke (Heilen/Schaden) und Untote vertreiben (2-mal pro kurze/lange Rast).' }
    ],
    subclasses: [
      {
        id: 'leben',
        name: 'Domäne des Lebens',
        description: 'Meistere die Heilkunst und stärke die Lebenskräfte deiner Verbündeten.',
        features: [
          { level: 3, name: 'Jünger des Lebens', description: 'Heilzauber heilen zusätzliche Trefferpunkte in Höhe von 2 + Zaubergrad.' },
          { level: 3, name: 'Leben erhalten (Preserve Life)', description: 'Nutze Göttliche Macht fokussieren, um Kreaturen in 9 m um das 5-Fache deiner Klerikerstufe an TP zu heilen (bis max. halbe TP).' }
        ]
      },
      {
        id: 'licht',
        name: 'Domäne des Lichts',
        description: 'Kanalisiere sengendes Sonnenlicht und feurigen Schutz deines Gottes.',
        features: [
          { level: 3, name: 'Gleißendes Flackern (Warding Flare)', description: 'Als Reaktion kannst du einen Angreifer im Nachteil angreifen lassen (Weisheitsmodifikator-mal pro lange Rast).' },
          { level: 3, name: 'Lichtstrahlung (Radiance of the Dawn)', description: 'Nutze Göttliche Macht fokussieren, um Gegnern in 9 m 2d10 + Klerikerstufe gleißenden Schaden zuzufügen.' }
        ]
      },
      {
        id: 'list',
        name: 'Domäne der List',
        description: 'Täusche Gegner mit Tücke, Illusionen und lautlosen Segnungen.',
        features: [
          { level: 3, name: 'Segen der List', description: 'Gewähre einer Kreatur in 9 m Vorteil auf Heimlichkeitswürfe.' },
          { level: 3, name: 'Abbild beschwören (Invoke Duplicity)', description: 'Nutze Göttliche Macht fokussieren als Bonusaktion, um ein perfektes Trugbild von dir zu erschaffen, von dem aus du Zauber wirken kannst.' }
        ]
      },
      {
        id: 'krieg',
        name: 'Domäne des Krieges',
        description: 'Führe deine Verbündeten mit Heldenmut und züchtige Feinde im Kampf.',
        features: [
          { level: 3, name: 'Kriegspriester', description: 'Du kannst als Bonusaktion einen zusätzlichen Waffenangriff ausführen (Weisheitsmodifikator-mal pro lange Rast).' },
          { level: 3, name: 'Geführter Schlag (Guided Strike)', description: 'Nutze Göttliche Macht fokussieren für einen Bonus von +10 auf deinen Angriffswurf.' }
        ]
      }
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
      { level: 1, name: 'Druidisch (Druidic)', description: 'Du beherrschst die Geheimsprache der Druiden und hast den Zauber Mit Tieren sprechen stets vorbereitet.' },
      { level: 1, name: 'Urtümliche Ordnung (Primal Order)', description: 'Wähle eine heilige Rolle: Magier (zusätzlicher Cantrip, WIS auf Naturkunde/Arkane Kunde) oder Beschützer (Übung mit Kriegswaffen & schweren Rüstungen).' },
      { level: 2, name: 'Tiergestalt (Wild Shape)', description: 'Nimm als Bonusaktion die Gestalt eines Tieres an, das du erlernt hast (2 Anwendungen pro kurze/lange Rast).' },
      { level: 2, name: 'Wilder Gefährte', description: 'Verbrauche eine Tiergestalt/Zauberslot, um Vertrauten finden ohne Materialkomponenten als magische Aktion zu wirken.' }
    ],
    subclasses: [
      {
        id: 'land',
        name: 'Zirkel des Landes',
        description: 'Feiere die tiefe Verbindung mit der Natur und kanalisiere die Magie bestimmter Landschaften.',
        features: [
          { level: 3, name: 'Beistand des Landes (Land\'s Aid)', description: 'Verbrauche Tiergestalt für eine Kugel in 18 m: Gegner erleiden 2d6 Schaden, Verbündete heilen 2d6 HP.' },
          { level: 3, name: 'Zirkelzauber des Landes', description: 'Wähle nach Rasten ein Land (polar, gemäßigt, trocken, tropisch) für vorbereitete Bonuszauber.' }
        ]
      },
      {
        id: 'meer',
        name: 'Zirkel des Meeres',
        description: 'Kanalisiere die stürmischen Gezeiten, salzige Gischt und die Macht des Ozeans.',
        features: [
          { level: 3, name: 'Grimm der See (Wrath of the Sea)', description: 'Verbrauche Tiergestalt für eine Gischt-Ausströmung (1,5 m). Du kannst Feinde wegschubsen und ihnen 1d6 Kälteschaden zufügen.' },
          { level: 3, name: 'Zirkelzauber des Meeres', description: 'Du hast Meereszauber wie Gischt, Nebelwolke und Windböe stets vorbereitet.' }
        ]
      },
      {
        id: 'mond',
        name: 'Zirkel des Mondes',
        description: 'Nimm mächtige Tiergestalten an und heile deine Wunden mit Mondmagie.',
        features: [
          { level: 3, name: 'Tiergestalten des Zirkels (Circle Forms)', description: 'Du kannst dich als Bonusaktion verwandeln, deine AC in Tiergestalt beträgt mindestens 13 + DEX-Mod, und du kannst Slots für Mondschein-Heilung verbrauchen.' },
          { level: 3, name: 'Zirkelzauber des Mondes', description: 'Du hast Zauber wie Wunden heilen, Mondfeuer und Nebelschritt stets vorbereitet.' }
        ]
      },
      {
        id: 'sterne',
        name: 'Zirkel der Sterne',
        description: 'Nutze die Mächte der Sternbilder und des Kosmos mittels einer Sternenkarte.',
        features: [
          { level: 3, name: 'Sterngestalt (Starry Form)', description: 'Nimm als Bonusaktion eine Sternen-Gestalt (Kelch, Bär, Drache) an, die deine Zauber oder Rettungswürfe verstärkt.' },
          { level: 3, name: 'Sternkarte (Star Map)', description: 'Du besitzt eine Sternkarte, die als Fokus dient, dir Führung gewährt und dir freie Anwendungen von Guiding Bolt schenkt.' }
        ]
      }
    ],
    isDefault: true
  },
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
      { level: 1, name: 'Kampfstil', description: 'Wähle ein Kampfstil-Talent (z.B. Zweihändiger Kampf, Verteidigung, Bogenschießen).' },
      { level: 1, name: 'Durchschnaufen (Second Wind)', description: 'Nutze eine Bonusaktion, um 1d10 + Kämpferstufe HP zu regenerieren (2 Anwendungen ab Stufe 1).' },
      { level: 1, name: 'Waffenmeisterung', description: 'Du kannst die Meisterschaftseigenschaften von drei Arten von Waffen verwenden.' },
      { level: 2, name: 'Action Surge (Aktionsschub)', description: 'Erhalte eine zusätzliche Aktion in deinem Zug (1x pro kurze/lange Rast).' },
      { level: 2, name: 'Taktisches Verständnis (Tactical Mind)', description: 'Bei einem Fehlschlag bei einem Attributswurf kannst du eine Anwendung von Durchschnaufen verbrauchen, um 1d10 zum Wurf zu addieren.' }
    ],
    subclasses: [
      {
        id: 'champion',
        name: 'Champion',
        description: 'Strebe nach roher physischer Perfektion und verheerenden kritischen Treffern.',
        features: [
          { level: 3, name: 'Verbesserter Kritischer Treffer', description: 'Deine Waffenangriffe erzielen bereits bei einer 19 oder 20 einen kritischen Treffer.' },
          { level: 3, name: 'Bemerkenswerter Athlet', description: 'Du hast Vorteil auf Stärkewürfe (Athletik) und deine Sprungweite erhöht sich.' }
        ]
      },
      {
        id: 'kampfmeister',
        name: 'Kampfmeister',
        description: 'Meistere taktische Kampfmanöver und studiere deine Feinde.',
        features: [
          { level: 3, name: 'Kampfmanöver (Combat Maneuvers)', description: 'Du erlernst 3 Manöver (z. B. Ablenkung, Entwaffnen) und erhältst 4 Überlegenheitswürfe (W8) pro Rast.' },
          { level: 3, name: 'Schüler des Krieges', description: 'Du erhältst Übung mit einem Handwerkszeug deiner Wahl.' }
        ]
      },
      {
        id: 'ritter',
        name: 'Mystischer Ritter',
        description: 'Verbinde Kampfkunst mit arkanen Magierzaubern.',
        features: [
          { level: 3, name: 'Zauberwirken', description: 'Du erlernst Magier-Zaubertricks und -Zauber (vor allem Hervorrufung und Abwehr, Intelligenz).' },
          { level: 3, name: 'Kriegsbindung', description: 'Du kannst bis zu zwei Waffen magisch an dich binden, um sie nicht zu verlieren und in deine Hand teleportieren zu können.' }
        ]
      },
      {
        id: 'psi_krieger',
        name: 'Psi-Krieger',
        description: 'Verstärke deine Angriffe und schütze dich mit psionischer Energie.',
        features: [
          { level: 3, name: 'Psionische Kraft', description: 'Du besitzt Psi-Energie-Würfel (W6) in Höhe deines doppelten Übungsbonus, um Schilde zu erzeugen, Angriffe zu verstärken oder Objekte telekinetisch zu bewegen.' }
        ]
      }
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
      { level: 1, name: 'Kampfkünste (Martial Arts)', description: 'Deine unbewaffneten Angriffe richten mehr Schaden an (1W6), nutzen Geschicklichkeit und erlauben einen Bonusangriff als Bonusaktion.' },
      { level: 1, name: 'Ungerüstete Verteidigung', description: 'Wenn du keine Rüstung und keinen Schild trägst, entspricht deine Rüstungsklasse (AC) 10 + DEX-Mod + WIS-Mod.' },
      { level: 2, name: 'Mönchsfokus (Focus Points)', description: 'Nutze Fokuspunkte (Mönchsstufe) für Kampftechniken: Flinke Schritte (Spurt/Rückzug), Geduldige Verteidigung (Ausweichen) und Schlaghagel (zwei Bonusangriffe).' },
      { level: 2, name: 'Ungerüstete Bewegung', description: 'Deine Bewegungsrate erhöht sich um 3 m, wenn du keine Rüstung trägst.' },
      { level: 2, name: 'Unglaublicher Stoffwechsel (Uncanny Metabolism)', description: 'Bei Initiative kannst du Fokuspunkte regenerieren und HP heilen (1x pro lange Rast).' },
      { level: 3, name: 'Angriffe umleiten (Deflect Attacks)', description: 'Reduziere erlittenen Waffenschaden als Reaktion um 1d10 + DEX-Mod + Mönchsstufe. Sinkt er auf 0, kannst du das Projektil zurückwerfen (1 Fokuspunkt).' }
    ],
    subclasses: [
      {
        id: 'elemente',
        name: 'Krieger der Elemente',
        description: 'Beherrsche die Macht der Elemente Säure, Kälte, Feuer und Blitz im waffenlosen Kampf.',
        features: [
          { level: 3, name: 'Elementare Einstimmung', description: 'Verbrauche 1 Fokuspunkt: Deine Angriffe haben 3 m Reichweite und verursachen Kälte-, Feuer-, Blitz- oder Säureschaden.' },
          { level: 3, name: 'Elemente manipulieren', description: 'Du lernst den Elementalismus-Zaubertrick (Intelligenz).' }
        ]
      },
      {
        id: 'gnade',
        name: 'Krieger der Gnade',
        description: 'Heile Verbündete oder bringe Feinden leidvollen Verderben durch deinen Fokus.',
        features: [
          { level: 3, name: 'Heilende Hand', description: 'Verbrauche 1 Fokuspunkt, um eine Kreatur um Kampfkünste-Würfel + Weisheitsmodifikator zu heilen.' },
          { level: 3, name: 'Verletzende Hand', description: 'Verbrauche 1 Fokuspunkt bei einem Treffer, um zusätzlichen nekrotischen Schaden zuzufügen.' }
        ]
      },
      {
        id: 'hand',
        name: 'Krieger der Offenen Hand',
        description: 'Optimiere deine waffenlosen Schläge, um Feinde umzuwerfen oder zurückzustoßen.',
        features: [
          { level: 3, name: 'Technik der Offenen Hand', description: 'Wann immer du eine Kreatur mit Schlaghagel triffst, kannst du sie umwerfen, wegschubsen oder Reaktionen rauben.' }
        ]
      },
      {
        id: 'schatten',
        name: 'Krieger der Schatten',
        description: 'Verschmelze mit der Dunkelheit und führe Angriffe aus dem Verborgenen.',
        features: [
          { level: 3, name: 'Schattengespür (Shadow Arts)', description: 'Verbrauche 1 Fokuspunkt, um Dunkelheit zu wirken (hindurchsehbar). Du erhältst Dunkelsicht (18 m) und Minor Illusion.' }
        ]
      }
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
      { level: 1, name: 'Waffenmeisterung', description: 'Du kannst die Meisterschaftseigenschaften von zwei Arten von Waffen verwenden.' },
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Paladin-Zauber wirken. Basiert auf Charisma.' },
      { level: 2, name: 'Paladin-Niederstrecken (Paladin\'s Smite)', description: 'Du hast Göttliches Niederstrecken stets vorbereitet und kannst es einmal pro Tag ohne Slot-Verbrauch wirken.' },
      { level: 2, name: 'Kampfstil', description: 'Du erhältst ein Kampfstil-Talent deiner Wahl.' },
      { level: 3, name: 'Göttliche Macht fokussieren (Channel Divinity)', description: 'Nutze eine Paladin-Göttliche-Macht-Aktion (z.B. Eid der Feindschaft, Heilige Waffe) pro kurze/lange Rast.' }
    ],
    subclasses: [
      {
        id: 'alten',
        name: 'Schwur der Alten',
        description: 'Beschütze das Licht, die Natur und das Schöne in der Welt vor der Dunkelheit.',
        features: [
          { level: 3, name: 'Zorn der Natur', description: 'Nutze Göttliche Macht fokussieren, um feindliche Kreaturen in 3 m mit geisterhaften Ranken festzusetzen.' },
          { level: 3, name: 'Schwurzauber der Alten', description: 'Du hast Natur- und Pflanzenzauber stets vorbereitet.' }
        ]
      },
      {
        id: 'hingabe',
        name: 'Schwur der Hingabe',
        description: 'Folge den Pfaden der Gerechtigkeit, Ehre und des Schutzes der Schwachen.',
        features: [
          { level: 3, name: 'Heilige Waffe', description: 'Nutze Göttliche Macht fokussieren, um deine Waffe mit Licht zu erfüllen. Du addierst deinen Charisma-Modifikator auf Angriffswürfe.' },
          { level: 3, name: 'Schwurzauber der Hingabe', description: 'Du hast Schutzzauber stets vorbereitet.' }
        ]
      },
      {
        id: 'rache',
        name: 'Schwur der Rache',
        description: 'Bestrafe Feinde, die Unrecht tun, mit erbarmungsloser Entschlossenheit.',
        features: [
          { level: 3, name: 'Eid der Feindschaft', description: 'Als Bonusaktion nutzt du Göttliche Macht fokussieren, um Vorteil auf alle Angriffe gegen ein Ziel in 9 m für 1 Minute zu erhalten.' },
          { level: 3, name: 'Schwurzauber der Rache', description: 'Du hast Verfolgungs- und Angriffszauber stets vorbereitet.' }
        ]
      },
      {
        id: 'ruhm',
        name: 'Schwur des Ruhmes',
        description: 'Strebe nach heroischen Taten, athletischer Perfektion und legendärem Ruhm.',
        features: [
          { level: 3, name: 'Beispielloser Athlet', description: 'Nutze Göttliche Macht fokussieren, um deine Athletik zu steigern (Vorteil auf Athletik/Akrobatik, doppelte Sprungweite).' },
          { level: 3, name: 'Inspirierendes Zerschmettern', description: 'Verteile temporäre TP an Verbündete, nachdem du ein Paladin-Niederstrecken gewirkt hast.' }
        ]
      }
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
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Waldläuferzauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Erzfeind (Favored Enemy)', description: 'Du hast Zeichen des Jägers (Hunter\'s Mark) stets vorbereitet und kannst es gratis (ohne Konzentration) wirken.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Du kannst die Meisterschaftseigenschaften von zwei Arten von Waffen verwenden.' },
      { level: 2, name: 'Geschickte Erkundung (Deft Explorer)', description: 'Erhalte Expertise in einer deiner Fertigkeiten sowie zwei zusätzliche Sprachen.' },
      { level: 2, name: 'Kampfstil', description: 'Du erhältst ein Kampfstil-Talent deiner Wahl.' }
    ],
    subclasses: [
      {
        id: 'duesterpirscher',
        name: 'Düsterpirscher',
        description: 'Jage deine Feinde aus dem Verborgenen und meistere die Dunkelheit.',
        features: [
          { level: 3, name: 'Grässliche Schläge (Dread Ambusher)', description: 'Erhöhte Bewegungsrate zu Kampfbeginn, fügt beim ersten Treffer 1d8 Zusatzschaden zu und kann Feinde verängstigen.' },
          { level: 3, name: 'Schattensicht (Umbral Sight)', description: 'Du erhältst Dunkelsicht (+18 m) und bist für Kreaturen, die im Dunkeln auf Dunkelsicht angewiesen sind, unsichtbar.' }
        ]
      },
      {
        id: 'feenwanderer',
        name: 'Feenwanderer',
        description: 'Nutze Heiterkeit, Zorn und Magie aus den feuchten Senken der Feenwildnis.',
        features: [
          { level: 3, name: 'Außerweltlicher Glanz', description: 'Addiere deinen Weisheitsmodifikator auf alle Charismawürfe und erhalte Übung in einer sozialen Fertigkeit.' },
          { level: 3, name: 'Grässliche Schläge', description: 'Waffenschläge verursachen zusätzlich 1d4 psychischen Schaden (einmal pro Zug pro Kreatur).' }
        ]
      },
      {
        id: 'tier',
        name: 'Herr der Tiere',
        description: 'Schmiede eine tiefe magische Bindung zu einem Urtier der Wildnis.',
        features: [
          { level: 3, name: 'Urbegleiter (Primal Companion)', description: 'Rufe ein Urtier (Land, Wasser oder Luft) herbei, das mit dir kämpft und auf Befehl angreift.' }
        ]
      },
      {
        id: 'jaeger',
        name: 'Jäger',
        description: 'Schütze die Natur mit kriegerischer Vielseitigkeit gegen feindliche Horden.',
        features: [
          { level: 3, name: 'Beute des Jägers', description: 'Wähle nach Rasten: Kolosstöter (Zusatzschaden bei verletzten Gegnern) oder Hordenbrecher (freier Angriffswurf gegen zweiten Feind in 1,5 m).' },
          { level: 3, name: 'Jägerkunde', description: 'Bei Zeichen des Jägers erfährst du sofort die Schadensresistenzen und Immunitäten des Ziels.' }
        ]
      }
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
      { level: 1, name: 'Hinterhältiger Angriff (Sneak Attack)', description: 'Füge einmal pro Zug 1d6 zusätzlichen Schaden zu, wenn du im Vorteil bist oder ein Verbündeter in 1,5 m steht.' },
      { level: 1, name: 'Expertise', description: 'Wähle zwei deiner gelernten Fertigkeiten. Dein Übungsbonus wird dafür verdoppelt.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Du kannst die Meisterschaftseigenschaften von zwei Arten von Waffen verwenden.' },
      { level: 2, name: 'Raffinierte Aktion (Cunning Action)', description: 'Du kannst in jedem Zug eine Bonusaktion ausführen, um zu spurten, dich zurückzuziehen oder zu verstecken.' },
      { level: 3, name: 'Zielsicher (Steady Aim)', description: 'Als Bonusaktion erhältst du Vorteil auf deinen nächsten Angriffswurf, wenn du dich in diesem Zug nicht bewegst.' }
    ],
    subclasses: [
      {
        id: 'arkaner_betrueger',
        name: 'Arkaner Betrüger',
        description: 'Kombiniere schurkische Fingerfertigkeit mit arkanen Illusions- und Verzauberungszaubern.',
        features: [
          { level: 3, name: 'Zauberwirken', description: 'Du erlernst Magier-Zauber (vor allem Verzauberung/Illusion, Intelligenz).' },
          { level: 3, name: 'Magierhand-Kniff', description: 'Steuere eine unsichtbare Magierhand als Bonusaktion, um Schlösser zu knacken oder Gegenstände zu stehlen.' }
        ]
      },
      {
        id: 'assassine',
        name: 'Assassine',
        description: 'Eliminiere deine Feinde mit tödlicher Präzision, Verkleidungen und tödlichen Giften.',
        features: [
          { level: 3, name: 'Assassinenwerkzeug', description: 'Du erhältst Übung mit der Giftmischerausrüstung und Verkleidungsausrüstung.' },
          { level: 3, name: 'Attentat (Assassinate)', description: 'Vorteil auf Initiative; erhöhter Schaden gegen Kreaturen, die im Kampf noch nicht am Zug waren.' }
        ]
      },
      {
        id: 'dieb',
        name: 'Dieb',
        description: 'Perfektioniere Infiltration, Klettern und das rasche Einsetzen von Werkzeugen und Gegenständen.',
        features: [
          { level: 3, name: 'Flinke Finger', description: 'Bonusaktion zum Nutzen von Diebeswerkzeugen, Entschärfen von Fallen, Knacken von Schlössern oder Verwenden von Gegenständen.' },
          { level: 3, name: 'Kletteraffe', description: 'Klettern mit voller Geschwindigkeit und erhöhte Sprungweite.' }
        ]
      },
      {
        id: 'seelenmesser',
        name: 'Seelenmesser',
        description: 'Schneide deine Feinde mit manifestierten psychischen Klingen und psionischer Macht.',
        features: [
          { level: 3, name: 'Psychische Klingen', description: 'Beschwöre energetische Wurfmesser (Hauptangriff 1d6, Bonusangriff 1d4 psychischer Schaden).' },
          { level: 3, name: 'Psionische Kraft', description: 'Nutze Psi-Energie-Würfel für Fertigkeiten und telepathische Kommunikation.' }
        ]
      }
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
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Zaubererzauber wirken. Basiert auf Charisma.' },
      { level: 1, name: 'Intuitive Zauberei (Innate Sorcery)', description: 'Entfessle deine Magie für 1 Min. als Bonusaktion: Deine Rettungswurf-SGs steigen um 1 und du hast Vorteil auf deine Zauber-Angriffswürfe.' },
      { level: 2, name: 'Quelle der Magie (Font of Magic)', description: 'Nutze Zaubereipunkte, um Slots zu erzeugen oder Metamagie-Optionen zu aktivieren.' },
      { level: 2, name: 'Metamagie', description: 'Du erhältst zwei Metamagie-Optionen deiner Wahl, um deine Zauberkraft zu verändern.' }
    ],
    subclasses: [
      {
        id: 'aberrant',
        name: 'Aberrante Zauberei',
        description: 'Bediene dich fremdartiger, psionischer Tentakelmagie und telepathischer Kräfte.',
        features: [
          { level: 3, name: 'Telepathische Sprache', description: 'Als Bonusaktion erstellst du eine telepathische Verbindung zu einer Kreatur in 9 m.' },
          { level: 3, name: 'Psionische Zauber', description: 'Du hast Zauber wie Dissonante Flüstertöne und Detektieren von Gedanken stets vorbereitet.' }
        ]
      },
      {
        id: 'drache',
        name: 'Drakonische Zauberei',
        description: 'Trage das Erbe der Drachen in dir für erhöhten Schutz und elementare Macht.',
        features: [
          { level: 3, name: 'Drakonische Widerstandskraft', description: 'Deine Rüstungsklasse ohne Rüstung beträgt 10 + DEX-Mod + CHA-Mod. Dein HP-Maximum steigt um 3 und um +1 pro Folgestufe.' },
          { level: 3, name: 'Drakonische Zauber', description: 'Du hast Zauber wie Schild und Sengender Strahl stets vorbereitet.' }
        ]
      },
      {
        id: 'uhrwerk',
        name: 'Uhrwerk-Zauberei',
        description: 'Verbinde dich mit der Ebene der absoluten Ordnung, um Chaos auszugleichen.',
        features: [
          { level: 3, name: 'Gleichgewicht wiederherstellen', description: 'Als Reaktion neutralisierst du Vorteil oder Nachteil bei einer Kreatur in 18 m.' },
          { level: 3, name: 'Uhrwerkzauber', description: 'Du hast Schutz- und Ordnungszauber stets vorbereitet.' }
        ]
      },
      {
        id: 'wilde_magie',
        name: 'Wilde-Magie-Zauberei',
        description: 'Nutze das absolute Chaos der Magie für Wogen unberechenbarer Mächte.',
        features: [
          { level: 3, name: 'Woge der Wilden Magie', description: 'Beim Wirken von Zaubererzauben besteht eine Chance auf eine ungezähmte magische Woge.' },
          { level: 3, name: 'Flut des Chaos (Tides of Chaos)', description: 'Erhalte Vorteil auf einen Wurf deiner Wahl. Regeneriert sich durch Woge Wilder Magie.' }
        ]
      }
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
      { level: 1, name: 'Paktmagie', description: 'Du kannst Hexenmeisterzauber wirken. Deine Slots regenerieren sich bei kurzen Rasten und haben immer den maximalen Grad.' },
      { level: 1, name: 'Schauerliche Anrufungen (Eldritch Invocations)', description: 'Du erlernst okkulte Segnungen. Du wählst auf Stufe 1 eine Anrufung aus.' },
      { level: 1, name: 'Pakt-Gabe', description: 'Du wählst eine Gabe (Paktspion für Vertraute, Paktschwert für Nahkampf, Paktschreiber für Ritualbuch).' },
      { level: 2, name: 'Magische Raffinesse', description: 'Führe ein 1-Minuten-Ritual aus, um die Hälfte deiner verbrauchten Zauberplätze zurückzuerhalten (1x pro lange Rast).' }
    ],
    subclasses: [
      {
        id: 'erzfee',
        name: 'Erzfee-Schutzherr',
        description: 'Schließe einen Pakt mit Feenwesen für Teleportation, Täuschungen und Naturzauber.',
        features: [
          { level: 3, name: 'Schritte der Feenwesen (Fey Step)', description: 'Nutze Nebelschritt (Teleportation 9 m) als Bonusaktion CHA-Mod-mal pro lange Rast.' },
          { level: 3, name: 'Erzfee-Zauber', description: 'Du hast Feenwildnis-Zauber stets vorbereitet.' }
        ]
      },
      {
        id: 'celestisch',
        name: 'Celestischer Schutzherr',
        description: 'Binde dich an himmlische Wesenheiten, um heilendes Licht zu wirken.',
        features: [
          { level: 3, name: 'Heilendes Licht (Healing Light)', description: 'Ein W6-Heilungs-Pool (Hexenmeisterstufe + 1) für Heilung als Bonusaktion.' },
          { level: 3, name: 'Celestische Zauber', description: 'Du hast Licht- und Heilzauber stets vorbereitet.' }
        ]
      },
      {
        id: 'unhold',
        name: 'Unhold-Schutzherr',
        description: 'Rufe finstere Mächte an, um Feinde zu besiegen und temporäre TP zu rauben.',
        features: [
          { level: 3, name: 'Segen des Dunklen Meisters', description: 'Erhalte temporäre TP beim Besiegen eines Gegners (Charisma-Mod + Hexenmeisterstufe).' },
          { level: 3, name: 'Unhold-Zauber', description: 'Du hast Angriffs- und Feuerzauber stets vorbereitet.' }
        ]
      },
      {
        id: 'alter',
        name: 'Großer-Alter-Schutzherr',
        description: 'Schöpfe okkultes Wissen aus dem Fernen Reich und manipuliere den Verstand.',
        features: [
          { level: 3, name: 'Erwachter Geist (Awakened Mind)', description: 'Du kannst telepathisch mit einer Kreatur in 9 m communizieren.' },
          { level: 3, name: 'Psychische Zauber', description: 'Ändere Zauberschaden in Psychoschaden; keine verbalen Komponenten für Illusions-/Verzauberungszauber.' }
        ]
      }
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
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Magierzauber wirken. Basiert auf Intelligenz.' },
      { level: 1, name: 'Ritual-Adept', description: 'Du kannst jeden Magierzauber in deinem Zauberbuch als Ritual wirken, wenn er dieses Tag besitzt.' },
      { level: 1, name: 'Arkane Erholung (Arcane Recovery)', description: 'Stellt bei einer kurzen Rast Zauberslots im Wert der halben Magierstufe wieder her.' },
      { level: 2, name: 'Gelehrter (Scholar)', description: 'Wähle eine deiner geübten Fertigkeiten. Du erhältst Expertise dafür.' }
    ],
    subclasses: [
      {
        id: 'abwehr',
        name: 'Bannmagier',
        description: 'Optimiere deine Schutzzauber, um Schaden abzufangen und deine Verbündeten zu retten.',
        features: [
          { level: 3, name: 'Arkaner Schutz (Arcane Ward)', description: 'Erzeuge einen magischen Schutzschild, der Schaden absorbiert, wenn du einen Bannzauber wirkst.' },
          { level: 3, name: 'Gelehrter der Bannmagie', description: 'Bannzauber abzuschreiben kostet dich nur die Hälfte an Gold und Zeit.' }
        ]
      },
      {
        id: 'hervorrufung',
        name: 'Hervorrufer',
        description: 'Lenke zerstörerische Flächenzauber präzise um deine Freunde herum.',
        features: [
          { level: 3, name: 'Zauber formen (Sculpt Spells)', description: 'Erstelle sichere Zonen für Verbündete in deinen Flächenzaubern (z.B. Feuerball).' },
          { level: 3, name: 'Gelehrter der Hervorrufungsmagie', description: 'Hervorrufungszauber abzuschreiben kostet dich nur die Hälfte.' }
        ]
      },
      {
        id: 'illusion',
        name: 'Illusionist',
        description: 'Täusche die Sinne deiner Feinde mit geräuschlosen und reichweitenstarken Illusionen.',
        features: [
          { level: 3, name: 'Verbesserte Illusionen', description: 'Illusionszauber benötigen keine verbalen Komponenten und haben +18 m Reichweite.' },
          { level: 3, name: 'Gelehrter der Illusionsmagie', description: 'Illusionszauber abzuschreiben kostet dich nur die Hälfte.' }
        ]
      },
      {
        id: 'erkenntnis',
        name: 'Seher',
        description: 'Blicke in die Zukunft und setze Omen-Würfe ein, um das Schicksal zu beherrschen.',
        features: [
          { level: 3, name: 'Omen (Portent)', description: 'Erwürfle nach langen Rasten zwei W20-Omen-Würfel, um Würfe am Tag zu ersetzen.' },
          { level: 3, name: 'Gelehrter der Erkenntnismagie', description: 'Erkenntniszauber abzuschreiben kostet dich nur die Hälfte.' }
        ]
      }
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
    featName: 'Begabt (Skilled)',
    featDesc: 'Du bist in drei Fertigkeiten deiner Wahl geübt.',
    description: 'Du stammst aus einer wohlhabenden Familie mit Einfluss, Titeln und Privilegien.',
    isDefault: true
  },
  {
    id: 'acolyte',
    name: 'Akolyth',
    eligibleStats: ['int', 'wis', 'cha'],
    skills: ['insight', 'religion'],
    featName: 'Eingeweihter der Magie (Kleriker - Magic Initiate)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Kleriker-Zauberliste sowie einen Zauber des 1. Grads.',
    description: 'Du bist im Tempel aufgewachsen und hast den Göttern gedient.',
    isDefault: true
  },
  {
    id: 'farmer',
    name: 'Bauer',
    eligibleStats: ['str', 'con', 'wis'],
    skills: ['animal_handling', 'nature'],
    featName: 'Zäh (Tough)',
    featDesc: 'Dein Trefferpunktmaximum erhöht sich um 2 pro Charakterstufe.',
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
    skills: ['investigation', 'persuasion'],
    featName: 'Handwerker (Crafter)',
    featDesc: 'Du bist geübt mit 3 Handwerkszeugen deiner Wahl und erhältst 20% Rabatt beim Kauf von nichtmagischen Gegenständen.',
    description: 'Du bist Mitglied einer Gilde und meisterst die Herstellung von nützlichen oder schönen Gütern.',
    isDefault: true
  },
  {
    id: 'criminal',
    name: 'Krimineller',
    eligibleStats: ['dex', 'con', 'int'],
    skills: ['sleight_of_hand', 'stealth'],
    featName: 'Wachsam (Alert)',
    featDesc: 'Du erhältst einen Bonus auf Initiativewürfe und kannst deine Initiative im Kampf mit Gefährten tauschen.',
    description: 'Du hast auf der Straße überlebt, kennst die Schattenseiten des Gesetzes und hast Kontakte zur Unterwelt.',
    isDefault: true
  },
  {
    id: 'traveler',
    name: 'Reisender',
    eligibleStats: ['dex', 'wis', 'cha'],
    skills: ['insight', 'stealth'],
    featName: 'Glückspilz (Lucky)',
    featDesc: 'Du erhältst Glückspunkte, mit denen du Würfe wiederholen oder Angriffe gegen dich erschweren kannst.',
    description: 'Du hast ferne Länder bereist, bist auf Straßen und Pfaden zu Hause und hast fremde Kulturen kennengelernt.',
    isDefault: true
  },
  {
    id: 'charlatan',
    name: 'Scharlatan',
    eligibleStats: ['dex', 'con', 'cha'],
    skills: ['deception', 'sleight_of_hand'],
    featName: 'Begabt (Skilled)',
    featDesc: 'Du bist in drei Fertigkeiten deiner Wahl geübt.',
    description: 'Du bist ein Meister der Täuschung, der mit Tricks, Gerüchten und falschen Identitäten seinen Lebensunterhalt verdient.',
    isDefault: true
  },
  {
    id: 'scribe',
    name: 'Schreiber',
    eligibleStats: ['dex', 'int', 'wis'],
    skills: ['investigation', 'perception'],
    featName: 'Begabt (Skilled)',
    featDesc: 'Du bist in drei Fertigkeiten deiner Wahl geübt.',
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
    featName: 'Wilder Angreifer (Savage Attacker)',
    featDesc: 'Einmal pro Zug kannst du beim Treffen mit einer Waffe den Schaden zweimal würfeln und das höhere Ergebnis wählen.',
    description: 'Du hast in einem organisierten Heer gedient und gelernt, im Team zu kämpfen.',
    isDefault: true
  },
  {
    id: 'entertainer',
    name: 'Unterhaltungskünstler',
    eligibleStats: ['str', 'dex', 'cha'],
    skills: ['acrobatics', 'performance'],
    featName: 'Musiker (Musician)',
    featDesc: 'Nach einer Rast kannst du deinen Gefährten inspirierende Lieder vorspielen, um ihnen temporäre Trefferpunkte zu verleihen.',
    description: 'Du lebst vom Applaus, spielst Instrumente, erzählst Geschichten oder führst Kunststücke auf.',
    isDefault: true
  },
  {
    id: 'guard',
    name: 'Wache',
    eligibleStats: ['str', 'int', 'wis'],
    skills: ['athletics', 'perception'],
    featName: 'Wachsam (Alert)',
    featDesc: 'Du erhältst einen Bonus auf Initiativewürfe und kannst deine Initiative im Kampf mit Gefährten tauschen.',
    description: 'Du hast Stadttore bewacht, Patrouillen geleitet und für Recht, Ordnung und Sicherheit gesorgt.',
    isDefault: true
  },
  {
    id: 'wayfinder',
    name: 'Wegfinder',
    eligibleStats: ['dex', 'con', 'wis'],
    skills: ['stealth', 'survival'],
    featName: 'Eingeweihter der Magie (Druide - Magic Initiate)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Druiden-Zauberliste sowie einen Zauber des 1. Grads.',
    description: 'Du führst Reisende sicher durch unwegsames Gelände, kennst geheime Pfade und jagst in der Wildnis.',
    isDefault: true
  },
  {
    id: 'sage',
    name: 'Weiser',
    eligibleStats: ['con', 'int', 'wis'],
    skills: ['arcana', 'history'],
    featName: 'Eingeweihter der Magie (Magier - Magic Initiate)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Magier-Zauberliste sowie einen Zauber des 1. Grads.',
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
  { id: 'minor_illusion', name: 'Einfache Illusion (Minor Illusion)', level: 0, school: 'Illusion', details: 'Erschafft ein Bild oder ein Geräusch in einem Bereich bis zu 5 Fuß Kantenlänge.', classes: ['bard', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'dancing_lights', name: 'Tanzende Lichter (Dancing Lights)', level: 0, school: 'Illusion', details: 'Erschafft bis zu 4 lichtergroße Leuchtkugeln, die sich bewegen lassen.', classes: ['bard', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'prestidigitation', name: 'Tricks (Prestidigitation)', level: 0, school: 'Transmutation', details: 'Führt einfache magische Effekte aus (Säubern, Erwärmen, Geruch, etc.) für 1 Stunde.', classes: ['bard', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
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
  { id: 'absorb_elements', name: 'Elemente absorbieren (Absorb Elements)', level: 1, school: 'Abwehr', details: 'Reaktion auf erlittenen Elementschaden. Gewährt Resistenz und fügt +1d6 des Schadens beim nächsten Nahkampfangriff zu.', classes: ['druid', 'ranger', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'detect_magic', name: 'Magie entdecken (Detect Magic)', level: 1, school: 'Erkenntnis', details: 'Erkennt die Gegenwart von Magie und ihre Schule in 30 Fuß für bis zu 10 Minuten (Konzentration).', classes: ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'longstrider', name: 'Langer Schritt (Longstrider)', level: 1, school: 'Transmutation', details: 'Erhöht die Bewegungsrate einer Kreatur für 1 Stunde um 10 Fuß.', classes: ['bard', 'druid', 'ranger', 'wizard'], isDefault: true },
  { id: 'speak_with_animals', name: 'Mit Tieren sprechen (Speak with Animals)', level: 1, school: 'Erkenntnis', details: 'Ermöglicht verbale Kommunikation mit Tieren für 10 Minuten.', classes: ['bard', 'druid', 'ranger'], isDefault: true },
  { id: 'misty_step', name: 'Nebelschritt (Misty Step)', level: 2, school: 'Beschwörung', details: 'Bonusaktion. Teleportiert dich bis zu 30 Fuß an einen sichtbaren Ort.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'darkness', name: 'Dunkelheit (Darkness)', level: 2, school: 'Hervorrufung', details: 'Erschafft eine Kugel aus magischer Dunkelheit im Radius von 15 Fuß für bis zu 10 Minuten (Konzentration).', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'pass_without_trace', name: 'Spurloses Gehen (Pass Without Trace)', level: 2, school: 'Abwehr', details: 'Gewährt Verbündeten in 30 Fuß +10 auf Heimlichkeitswürfe für bis zu 1 Stunde (Konzentration).', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'chill_touch', name: 'Kalte Hand (Chill Touch)', level: 0, school: 'Nekromantie', details: 'Fernkampf-Zauberangriff. Verursacht 1d8 nekrotischen Schaden; Ziel kann bis zu deinem nächsten Zug nicht geheilt werden.', classes: ['sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'ray_of_sickness', name: 'Strahl der Übelkeit (Ray of Sickness)', level: 1, school: 'Nekromantie', details: 'Fernkampf-Zauberangriff. Verursacht 2d8 Giftschaden. Bei Misserfolg (CON-Rettungswurf) ist das Ziel vergiftet.', classes: ['sorcerer', 'wizard'], isDefault: true },
  { id: 'hold_person', name: 'Person festhalten (Hold Person)', level: 2, school: 'Verzauberung', details: 'Ein Humanoider in 60 Fuß muss einen WIS-Rettungswurf bestehen oder ist für bis zu 1 minute gelähmt (Konzentration).', classes: ['bard', 'cleric', 'druid', 'sorcerer', 'warlock', 'wizard'], isDefault: true },
  { id: 'ray_of_enfeeblement', name: 'Schwächestrahl (Ray of Enfeeblement)', level: 2, school: 'Nekromantie', details: 'Strahl schwächt Angriffe. Ziel verursacht mit Stärkewaffen nur noch halben Schaden (1 Min, Konzentration).', classes: ['warlock', 'wizard'], isDefault: true }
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
  // --- VERSIONED ONE-TIME MIGRATION TO D&D 2024 RULES ---
  const dbVersion = localStorage.getItem('dnd_db_version_2024');
  const CURRENT_VERSION = '3';

  if (dbVersion !== CURRENT_VERSION) {
    // 1. Migrate Races
    const racesData = localStorage.getItem(STORAGE_KEYS.RACES);
    if (racesData !== null) {
      try {
        const parsedRaces = JSON.parse(racesData);
        const customRaces = parsedRaces.filter(r => !r.isDefault);
        localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify([...DEFAULT_RACES, ...customRaces]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify(DEFAULT_RACES));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify(DEFAULT_RACES));
    }

    // 2. Migrate Spells
    const spellsData = localStorage.getItem(STORAGE_KEYS.SPELLS);
    if (spellsData !== null) {
      try {
        const parsedSpells = JSON.parse(spellsData);
        const customSpells = parsedSpells.filter(s => !s.isDefault);
        localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify([...DEFAULT_SPELLS, ...customSpells]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(DEFAULT_SPELLS));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(DEFAULT_SPELLS));
    }

    // 3. Migrate Backgrounds
    const backgroundsData = localStorage.getItem(STORAGE_KEYS.BACKGROUNDS);
    if (backgroundsData !== null) {
      try {
        const parsedBackgrounds = JSON.parse(backgroundsData);
        const customBackgrounds = parsedBackgrounds.filter(bg => !bg.isDefault);
        localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify([...DEFAULT_BACKGROUNDS, ...customBackgrounds]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(DEFAULT_BACKGROUNDS));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(DEFAULT_BACKGROUNDS));
    }

    // 4. Migrate Classes
    const classesData = localStorage.getItem(STORAGE_KEYS.CLASSES);
    if (classesData !== null) {
      try {
        const parsedClasses = JSON.parse(classesData);
        const customClasses = parsedClasses.filter(c => !c.isDefault);
        localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify([...DEFAULT_CLASSES, ...customClasses]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(DEFAULT_CLASSES));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(DEFAULT_CLASSES));
    }

    // Set migration version
    localStorage.setItem('dnd_db_version_2024', CURRENT_VERSION);
  }

  const racesData = localStorage.getItem(STORAGE_KEYS.RACES);
  if (racesData === null) {
    localStorage.setItem(STORAGE_KEYS.RACES, JSON.stringify(DEFAULT_RACES));
  } else {
    try {
      const parsedRaces = JSON.parse(racesData);
      let updated = false;
      DEFAULT_RACES.forEach(defRace => {
        const existing = parsedRaces.find(r => r.id === defRace.id);
        if (!existing) {
          parsedRaces.push(defRace);
          updated = true;
        } else {
          // If the default race exists, merge missing subraces or spells if they are not defined
          if (defRace.subraces && !existing.subraces) {
            existing.subraces = defRace.subraces;
            updated = true;
          }
          if (defRace.spellcastingAbility && !existing.spellcastingAbility) {
            existing.spellcastingAbility = defRace.spellcastingAbility;
            updated = true;
          }
          if (defRace.grantedSpells && !existing.grantedSpells) {
            existing.grantedSpells = defRace.grantedSpells;
            updated = true;
          }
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
        const existingIndex = parsedClasses.findIndex(c => c.id === defClass.id);
        if (existingIndex === -1) {
          parsedClasses.push(defClass);
          updated = true;
        } else if (parsedClasses[existingIndex].isDefault) {
          parsedClasses[existingIndex] = defClass;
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
      let updated = false;
      DEFAULT_BACKGROUNDS.forEach(defBg => {
        if (!parsedBackgrounds.some(bg => bg.id === defBg.id)) {
          parsedBackgrounds.push(defBg);
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(STORAGE_KEYS.BACKGROUNDS, JSON.stringify(parsedBackgrounds));
      }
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
      let updated = false;
      DEFAULT_SPELLS.forEach(defSpell => {
        if (!parsedSpells.some(s => s.id === defSpell.id)) {
          parsedSpells.push(defSpell);
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(STORAGE_KEYS.SPELLS, JSON.stringify(parsedSpells));
      }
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
