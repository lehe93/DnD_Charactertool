// db.js - Manage D&D 2024 and SRD predefined and user-created data (Races, Classes, Backgrounds, Spells, Items, Characters)

const STORAGE_KEYS = {
  RACES: 'dnd_custom_races',
  CLASSES: 'dnd_custom_classes',
  BACKGROUNDS: 'dnd_custom_backgrounds',
  SPELLS: 'dnd_custom_spells',
  EQUIPMENT: 'dnd_custom_equipment',
  FEATS: 'dnd_custom_feats',
  CHARACTERS: 'dnd_characters'
};

// --- DEFAULT SEED DATA (D&D 2024 based) ---

const DEFAULT_FEATS = [
  {
    "id": "skilled",
    "name": "Begabt (Ausgebildet)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Du bist in drei Fertigkeiten oder Werkzeugen deiner Wahl in beliebiger Kombination geübt. Kann wiederholt gewählt werden."
  },
  {
    "id": "magic_initiate",
    "name": "Eingeweihter der Magie (Magic Initiate)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Du erlernst zwei Cantrips (Zaubertricks) deiner Wahl aus der Zauberliste des Druiden, Klerikers oder Magiers und einen Zauber des 1. Grads aus derselben Liste. Du kannst diesen 1. Grad Zauber einmal pro lange Rast ohne Zauberplatz wirken. Wähle INT, WIS oder CHA als Zauberattribut. Kann wiederholt gewählt werden (für andere Klassenlisten)."
  },
  {
    "id": "lucky",
    "name": "Glückspilz (Lucky)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Du hast Glückspunkte in Höhe deines Übungsbonus. Du kannst 1 Punkt verbrauchen, um Vorteil bei einer W20-Prüfung zu erhalten, oder um einer angreifenden Kreatur Nachteil auf einen W20-Wurf gegen dich aufzuerlegen. Erholt sich bei einer langen Rast."
  },
  {
    "id": "crafter",
    "name": "Handwerker (Crafter)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Du erhältst Übung mit drei verschiedenen Handwerkszeugen deiner Wahl. Du erhältst 20% Rabatt beim Kauf nichtmagischer Gegenstände. Nach einer langen Rast kannst du einen Ausrüstungsgegenstand herstellen, der bis zur nächsten langen Rast hält."
  },
  {
    "id": "healer",
    "name": "Heiler (Healer)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Kampfheiler: Mit einer Heilerausrüstung kannst du eine Kreatur in 1,5m versorgen. Sie kann einen Trefferwürfel verbrauchen, du würfelst diesen und heilst sie um das Ergebnis + Übungsbonus. Bei Heilungswürfen (Zauber/Heiler) darfst du jede 1 neu würfeln (neuer Wurf muss verwendet werden)."
  },
  {
    "id": "tavern_brawler",
    "name": "Kneipenschläger (Tavern Brawler)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Waffenloser Schaden beträgt 1W4 + STR-Mod (Wuchtschaden). Du kannst 1er beim waffenlosen Schadenswurf neu würfeln. Du bist geübt mit improvisierten Waffen. Wenn du eine Kreatur mit waffenlosem Angriff triffst, kannst du sie einmal pro Zug zusätzlich 1,5m wegschubsen."
  },
  {
    "id": "musician",
    "name": "Musiker (Musician)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Übung mit drei Musikinstrumenten. Wenn du eine kurze/lange Rast beendest, kannst du ein Lied spielen, das bis zu (Übungsbonus) Gefährten heldische Inspiration gewährt."
  },
  {
    "id": "alert",
    "name": "Wachsam (Alert)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Du kannst deinen Übungsbonus auf Initiativewürfe addieren. Nach dem Initiativewurf kannst du deine Initiative mit der eines bereitwilligen Verbündeten im selben Kampf tauschen."
  },
  {
    "id": "savage_attacker",
    "name": "Wilder Angreifer (Savage Attacker)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Einmal pro Zug kannst du bei einem Waffenangriff den Schadenswurf zweimal ausführen und das höhere Ergebnis wählen."
  },
  {
    "id": "tough",
    "name": "Zäh (Tough)",
    "category": "Herkunft",
    "prerequisites": "",
    "statIncrease": null,
    "description": "Dein Trefferpunktmaximum erhöht sich um 2 pro Charakterstufe (auch rückwirkend)."
  },
  {
    "id": "ability_score_improvement",
    "name": "Attributswerterhöhung (Ability Score Improvement)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "asi",
    "description": "Erhöhe einen Attributswert deiner Wahl um 2 oder zwei Werte deiner Wahl um je 1. Kein Attribut kann 20 überschreiten. Kann wiederholt gewählt werden."
  },
  {
    "id": "crossbow_expert",
    "name": "Armbrustexperte (Crossbow Expert)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Geschicklichkeit 13+",
    "statIncrease": "dex",
    "description": "Ignoriere das Nachladen von Hand-, leichten oder schweren Armbrüsten. Ermöglicht das Nachladen, wenn keine Hand frei ist. Kein Nachteil bei Fernkampfangriffen mit Armbrüsten im Nahbereich (1,5m). Bei Zwei-Waffen-Kampf mit einer leichten Armbrust addierst du deinen Attributsmodifikator zum Schaden."
  },
  {
    "id": "athlete",
    "name": "Athlet (Athlete)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke oder Geschicklichkeit 13+",
    "statIncrease": "str_or_dex",
    "description": "Kletterbewegungsrate entspricht deiner normalen Bewegungsrate. Aufstehen aus dem Liegen kostet nur 1,5m Bewegung. Weit- und Hochsprung benötigen nur 1,5m Anlauf."
  },
  {
    "id": "observant",
    "name": "Aufmerksam (Observant)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Intelligenz oder Weisheit 13+",
    "statIncrease": "int_or_wis",
    "description": "Erhalte Übung oder Expertise in Motiv erkennen, Nachforschungen oder Wahrnehmung. Du kannst die Suchen-Aktion als Bonusaktion ausführen."
  },
  {
    "id": "resilient",
    "name": "Belastbar (Resilient)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "any",
    "description": "Wähle ein Attribut, in dessen Rettungswürfen du nicht geübt bist. Du erhältst Übung in Rettungswürfen dieses Attributs."
  },
  {
    "id": "mounted_combatant",
    "name": "Berittener Kämpfer (Mounted Combatant)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_dex_or_wis",
    "description": "Vorteil bei Nahkampfangriffen gegen unberittene Kreaturen, die kleiner als dein Reittier sind. Du kannst Angriffe auf dein Reittier auf dich umlenken. Reittier erhält Halbschaden-Ausweichen (Evasion)."
  },
  {
    "id": "defensive_duelist",
    "name": "Defensiver Duellant (Defensive Duelist)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Geschicklichkeit 13+",
    "statIncrease": "dex",
    "description": "Wenn du eine Finesse-Waffe hältst und getroffen wirst, kannst du als Reaktion deinen Übungsbonus auf deine Rüstungsklasse addieren, wodurch der Angriff möglicherweise fehlschlägt."
  },
  {
    "id": "elemental_adept",
    "name": "Elementar-Adept (Elemental Adept)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Zauberwirken/Paktmagie",
    "statIncrease": "int_wis_or_cha",
    "description": "Wähle Säure, Kälte, Feuer, Blitz oder Schall. Deine Zauber ignorieren Resistenz gegen diese Schadensart. Du kannst jede gewürfelte 1 beim Schadenswurf als 2 werten. Kann wiederholt gewählt werden (für andere Schadensarten)."
  },
  {
    "id": "fey_touched",
    "name": "Feenberührt (Fey Touched)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "int_wis_or_cha",
    "description": "Lerne Nebelschritt (Misty Step) und einen Zauber des 1. Grads aus den Schulen Erkenntnis oder Verzauberung. Du kannst beide Zauber einmal pro lange Rast ohne Zauberplatz wirken oder mit normalen Slots."
  },
  {
    "id": "skill_expert",
    "name": "Fertigkeitsexperte (Skill Expert)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "any",
    "description": "Erhalte Übung in einer Fertigkeit deiner Wahl und Expertise in einer geübten Fertigkeit deiner Wahl."
  },
  {
    "id": "mobile",
    "name": "Flink (Mobile)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Geschicklichkeit oder Konstitution 13+",
    "statIncrease": "dex_or_con",
    "description": "Deine Bewegungsrate erhöht sich um 3 Meter. Die Spurt-Aktion lässt dich schwieriges Gelände ohne zusätzliche Bewegung überwinden. Gelegenheitsangriffe gegen dich sind im Nachteil."
  },
  {
    "id": "poisoner",
    "name": "Giftmischer (Poisoner)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "dex_or_int",
    "description": "Deine Gift-Schadenswürfe ignorieren Resistenz. Du bist geübt mit Giftmischerausrüstung. Du kannst in einer Stunde Arbeit und für 50 GM (PB) Dosen Gift herstellen. Als Bonusaktion kannst du Gift auf eine Waffe auftragen. Getroffenes Ziel muss CON-Save machen oder erleidet 2W8 Giftschaden und ist vergiftet."
  },
  {
    "id": "slasher",
    "name": "Hauer (Slasher)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Einmal pro Zug bei Hiebschaden-Treffer verringerst du die Bewegungsrate des Ziels um 3m. Bei einem kritischen Treffer mit Hiebschaden hat das Ziel Nachteil bei allen Angriffen bis zu deinem nächsten Zug."
  },
  {
    "id": "inspiring_leader",
    "name": "Inspirierender Anführer (Inspiring Leader)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Weisheit oder Charisma 13+",
    "statIncrease": "wis_or_cha",
    "description": "Nach einer Rast kannst du bis zu 6 Verbündeten (inkl. dir) temporäre HP in Höhe deiner Charakterstufe + Modifikator des erhöhten Attributs verleihen."
  },
  {
    "id": "war_caster",
    "name": "Kampferprobter Zauberwirker (War Caster)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Zauberwirken/Paktmagie",
    "statIncrease": "int_wis_or_cha",
    "description": "Vorteil bei Rettungswürfen zum Aufrechterhalten der Konzentration. Du kannst die Gestenkomponenten (Somatic) auch mit Waffen/Schild in Händen ausführen. Du kannst einen Zauber als Reaktion auf einen Gelegenheitsangriff wirken."
  },
  {
    "id": "chef",
    "name": "Koch (Chef)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "con_or_wis",
    "description": "Erhalte Übung mit Kochutensilien. Während einer kurzen Rast kannst du Essen zubereiten, das heilungsausgebenden Kreaturen +1W8 HP schenkt. Nach Rasten kannst du (PB) Leckereien herstellen, die als Bonusaktion verzehrt (PB) temporäre HP schenken."
  },
  {
    "id": "weapon_master_general",
    "name": "Kriegswaffenvertrautheit (Weapon Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Du erhältst Übung im Umgang mit Kriegswaffen."
  },
  {
    "id": "lightly_armored",
    "name": "Leicht gerüstet (Lightly Armored)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Du erhältst Vertrautheit mit leichter Rüstung und Schilden."
  },
  {
    "id": "mage_slayer",
    "name": "Magiertöter (Mage Slayer)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Kreaturen, denen du Schaden zufügst, haben Nachteil bei Rettungswürfen zur Konzentration. Einmal pro Rast kannst du einen fehlgeschlagenen INT-, WIS- oder CHA-Rettungswurf stattdessen gelingen lassen."
  },
  {
    "id": "great_weapon_master",
    "name": "Meister der großen Waffen (Great Weapon Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke 13+",
    "statIncrease": "str",
    "description": "Einmal pro Zug bei Treffer mit schwerer Waffe addierst du deinen Übungsbonus zum Schaden. Nach einem kritischen Treffer oder wenn du die HP einer Kreatur auf 0 verringerst, kannst du als Bonusaktion einen Nahkampfangriff ausführen."
  },
  {
    "id": "medium_armor_master",
    "name": "Meister der mittelschweren Rüstungen (Medium Armor Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Vertrautheit mit mittelschwerer Rüstung",
    "statIncrease": "str_or_dex",
    "description": "Wenn du mittelschwere Rüstung trägst, kannst du deiner RK bis zu +3 (statt +2) deines Geschicklichkeitswerts hinzufügen (benötigt DEX >= 16)."
  },
  {
    "id": "heavy_armor_master",
    "name": "Meister der schweren Rüstungen (Heavy Armor Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Vertrautheit mit schwerer Rüstung",
    "statIncrease": "str_or_con",
    "description": "Trägst du schwere Rüstung, wird erlittener Stich-, Hieb- und Wuchtschaden von nichtmagischen und magischen Angriffen um deinen Übungsbonus verringert."
  },
  {
    "id": "piercer",
    "name": "Messerstecher (Piercer)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Einmal pro Zug kannst du bei Stichschaden einen Schadenswürfel neu würfeln (neues Ergebnis gilt). Bei einem kritischen Stichschadens-Treffer würfelst du einen zusätzlichen Schadenswürfel."
  },
  {
    "id": "moderately_armored",
    "name": "Mittelschwer gerüstet (Moderately Armored)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Vertrautheit mit leichter Rüstung",
    "statIncrease": "str_or_dex",
    "description": "Du erhältst Vertrautheit mit mittelschwerer Rüstung und Schilden."
  },
  {
    "id": "grappler",
    "name": "Ringer (Grappler)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke oder Geschicklichkeit 15+",
    "statIncrease": "str_or_dex",
    "description": "Bei waffenlosem Treffer kannst du Schaden zufügen und das Ziel direkt packen (grapple). Vorteil auf Angriffe gegen gepackte Gegner. Keine Bewegungsverlangsamung beim Ziehen gepackter Feinde gleicher Größe."
  },
  {
    "id": "ritual_caster",
    "name": "Ritualwirker (Ritual Caster)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, INT/WIS/CHA 13+",
    "statIncrease": "int_wis_or_cha",
    "description": "Lerne (PB) Ritual-Zauber des 1. Grads. Du kannst ein vorbereitetes Ritual einmal pro lange Rast mit seiner normalen Zauberzeit (ohne die extra 10 Minuten) und ohne Slot-Verbrauch wirken."
  },
  {
    "id": "keen_mind",
    "name": "Scharfer Verstand (Keen Mind)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Intelligenz 13+",
    "statIncrease": "int",
    "description": "Erhalte Übung oder Expertise in Arkaner Kunde, Geschichte, Nachforschungen oder Religion. Du kannst die Studieren-Aktion als Bonusaktion ausführen."
  },
  {
    "id": "sharpshooter",
    "name": "Scharfschütze (Sharpshooter)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Geschicklichkeit 13+",
    "statIncrease": "dex",
    "description": "Fernkampfangriffe ignorieren Halb- und Dreivierteldeckung. Kein Nachteil bei Fernkampfangriffen im Nahbereich (1,5m). Keine Nachteile bei Angriffen auf maximale Reichweite."
  },
  {
    "id": "shadow_touched",
    "name": "Schattenberührt (Shadow Touched)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "int_wis_or_cha",
    "description": "Lerne Unsichtbarkeit (Invisibility) und einen Grad-1-Zauber aus Illusion oder Nekromantie. Du kannst beide Zauber einmal pro lange Rast ohne Slot wirken."
  },
  {
    "id": "actor",
    "name": "Schauspieler (Actor)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Charisma 13+",
    "statIncrease": "cha",
    "description": "Vorteil bei Täuschen- und Auftreten-Würfen zur Nachahmung einer Person. Du kannst Stimmen und Geräusche täuschend echt nachahmen (Insight-SG 8 + CHA-Mod + PB zum Durchschauen)."
  },
  {
    "id": "shield_master",
    "name": "Schildmeister (Shield Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Vertrautheit mit Schilden",
    "statIncrease": "str",
    "description": "Schildstoß: Triffst du im Nahkampf, kannst du das Ziel per Bonusaktion umwerfen oder 1,5m wegstoßen (Stärke-Save SG 8 + STR-Mod + PB). Mit Schild decken: Reaktion bei DEX-Save für Halbschaden: bei Erfolg gar kein Schaden, bei Misserfolg halber Schaden."
  },
  {
    "id": "skulker",
    "name": "Schleicher (Skulker)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Geschicklichkeit 13+",
    "statIncrease": "dex",
    "description": "Erhalte Blindsicht 3m. Vorteil bei Heimlichkeitswürfen im Kampf zum Verstecken. Fehlschüsse mit Fernkampfwaffen verraten deine Position im Verborgenen nicht."
  },
  {
    "id": "heavily_armored",
    "name": "Schwer gerüstet (Heavily Armored)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Vertrautheit mit mittelschwerer Rüstung",
    "statIncrease": "str_or_con",
    "description": "Du erhältst Vertrautheit mit schwerer Rüstung."
  },
  {
    "id": "polearm_master",
    "name": "Stangenwaffenmeister (Polearm Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke oder Geschicklichkeit 13+",
    "statIncrease": "str_or_dex",
    "description": "Bonusangriff per Bonusaktion mit dem anderen Ende der Waffe (1W4 Wuchtschaden) bei Kampfstab, Speer oder schweren Weitreichend-Waffen. Du kannst per Reaktion einen Gelegenheitsangriff ausführen, wenn eine Kreatur in deine Reichweite kommt."
  },
  {
    "id": "charger",
    "name": "Stürmer (Charger)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke oder Geschicklichkeit 13+",
    "statIncrease": "str_or_dex",
    "description": "Die Spurt-Aktion erhöht deine Bewegungsrate zusätzlich um 3m. Sturmangriff: Bewegst du dich mindestens 3m geradeaus und triffst im Nahkampf, erhältst du +1W8 Schaden oder stößt das Ziel bis zu 3m weg."
  },
  {
    "id": "telekinetic",
    "name": "Telekinetiker (Telekinetic)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "int_wis_or_cha",
    "description": "Lerne Magierhand (ohne Komponenten, unsichtbar, +9m Reichweite). Telekinetischer Stoß: Als Bonusaktion kannst du eine Kreatur in 9m wegschubsen oder heranziehen (Stärke-Save SG 8 + Attributsmod + PB)."
  },
  {
    "id": "telepathic",
    "name": "Telepath (Telepathic)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "int_wis_or_cha",
    "description": "Spreche telepathisch mit Kreaturen in 18m. Lerne Gedanken wahrnehmen (Detect Thoughts) und wirke es einmal pro lange Rast ohne Slot."
  },
  {
    "id": "sentinel",
    "name": "Wächter (Sentinel)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+, Stärke oder Geschicklichkeit 13+",
    "statIncrease": "str_or_dex",
    "description": "Gelegenheitsangriffe reduzieren die Bewegungsrate des Ziels für den Zug auf 0. Du kannst Gelegenheitsangriffe auch ausführen, wenn Gegner sich in deiner Reichweite zurückziehen (Disengage). Greift ein Gegner in 1,5m einen Verbündeten an, kannst du als Reaktion einen Nahkampfangriff gegen diesen Gegner ausführen."
  },
  {
    "id": "weapon_master",
    "name": "Waffenmeister (Weapon Master)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_dex",
    "description": "Du kannst die Meisterschaftseigenschaft einer Waffe deiner Wahl verwenden, mit der du geübt bist. Kann nach einer langen Rast getauscht werden."
  },
  {
    "id": "durable",
    "name": "Widerstandsfähig (Durable)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "con",
    "description": "Du hast Vorteil bei Todesrettungswürfen. Als Bonusaktion kannst du einen Trefferwürfel verbrauchen, um dich um das Ergebnis zu heilen."
  },
  {
    "id": "crusher",
    "name": "Zermalmer (Crusher)",
    "category": "Allgemein",
    "prerequisites": "Stufe 4+",
    "statIncrease": "str_or_con",
    "description": "Einmal pro Zug bei Wuchtschaden-Treffer kannst du das Ziel 1,5m in einen freien Bereich stoßen. Bei einem kritischen Treffer mit Wuchtschaden sind alle Angriffe gegen dieses Ziel bis zu deinem nächsten Zug im Vorteil."
  },
  {
    "id": "fighting_style_interception",
    "name": "Kampfstil: Abfangen (Interception)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Trägt eine Kreatur in 1,5m Schaden davon, kannst du als Reaktion den Schaden um 1W10 + Übungsbonus verringern (benötigt Schild oder Waffe)."
  },
  {
    "id": "fighting_style_blind_fighting",
    "name": "Kampfstil: Blinder Kampf (Blind Fighting)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Du erlangst Blindsicht mit einer Reichweite von 3 Metern."
  },
  {
    "id": "fighting_style_archery",
    "name": "Kampfstil: Bogenschießen (Archery)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Du erhältst einen Bonus von +2 auf alle Angriffswürfe mit Fernkampfwaffen."
  },
  {
    "id": "fighting_style_dueling",
    "name": "Kampfstil: Duellieren (Dueling)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Führst du eine Nahkampfwaffe in einer Hand und keine weiteren Waffen, erhältst du +2 auf Schadenswürfe dieser Waffe."
  },
  {
    "id": "fighting_style_great_weapon_fighting",
    "name": "Kampfstil: Kampf mit großen Waffen (Great Weapon Fighting)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Beim Schadenswurf einer zweihändig geführten Nahkampfwaffe kannst du alle 1er und 2er auf den Schadenswürfeln als 3 werten."
  },
  {
    "id": "fighting_style_protection",
    "name": "Kampfstil: Leibwache (Protection)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Greift ein Gegner eine Kreatur in 1,5m an und du trägst einen Schild, kannst du als Reaktion dem Gegner Nachteil auf alle Angriffe gegen dieses Ziel auferlegen."
  },
  {
    "id": "fighting_style_unarmed_fighting",
    "name": "Kampfstil: Unbewaffneter Kampf (Unarmed Fighting)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Waffenloser Schaden beträgt 1W6 + STR (oder 1W8 ohne Waffe/Schild). Füge gepackten Feinden zu Beginn deines Zuges 1W4 Schaden zu."
  },
  {
    "id": "fighting_style_defense",
    "name": "Kampfstil: Verteidigung (Defense)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Trägst du eine Rüstung, erhältst du einen Bonus von +1 auf deine Rüstungsklasse."
  },
  {
    "id": "fighting_style_thrown_weapon_fighting",
    "name": "Kampfstil: Wurfwaffenkampf (Thrown Weapon Fighting)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Du erhältst einen Schadensbonus von +2 auf Fernkampfangriffe mit Wurfwaffen."
  },
  {
    "id": "fighting_style_two_weapon_fighting",
    "name": "Kampfstil: Zwei-Wappen-Kampf (Two-Weapon Fighting)",
    "category": "Kampfstil",
    "prerequisites": "Kampfstil-Merkmal",
    "statIncrease": null,
    "description": "Beim Angriff mit der zweiten Waffe (Leicht) addierst du deinen Attributsmodifikator zum Schaden."
  },
  {
    "id": "boon_of_skill",
    "name": "Gabe der Begabung (Boon of Skill)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Du bist in allen Fertigkeiten geübt. Du erhältst Expertise in einer Fertigkeit deiner Wahl."
  },
  {
    "id": "boon_of_energy_resistance",
    "name": "Gabe der Energieresistenz (Boon of Energy Resistance)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Resistenz gegen 2 Schadensarten deiner Wahl. Als Reaktion kannst du erlittenen Schaden dieser Arten umleiten (2W12 + CON-Mod) auf einen Feind in 18m."
  },
  {
    "id": "boon_of_recovery",
    "name": "Gabe der Erholung (Boon of Recovery)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Wenn du auf 0 HP sinkst, verbleibst du bei 1 HP und heilst die Hälfte deiner maximalen HP (1x pro lange Rast). Du hast einen Vorrat von 10W10, die du per Bonusaktion zum Heilen verbrauchen kannst."
  },
  {
    "id": "boon_of_dimensional_travel",
    "name": "Gabe des Dimensionsreisens (Boon of Dimensional Travel)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Sofort nach einer Angriffs- oder magischen Aktion kannst du dich bis zu 9m weit an einen sichtbaren Ort teleportieren."
  },
  {
    "id": "boon_of_speed",
    "name": "Gabe der Geschwindigkeit (Boon of Speed)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Deine Bewegungsrate erhöht sich um 9 Meter. Du kannst die Rückzug-Aktion (Disengage) als Bonusaktion ausführen und beendest damit auch den Zustand Gepackt."
  },
  {
    "id": "boon_of_combat_prowess",
    "name": "Gabe der Kampffertigkeit (Boon of Combat Prowess)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Einmal pro Zug, wenn ein Angriffswurf fehlschlägt, kannst du diesen in einen Treffer verwandeln."
  },
  {
    "id": "boon_of_the_night_spirit",
    "name": "Gabe des Nachtgeists (Boon of the Night Spirit)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "In dämmrigem Licht/Dunkelheit kannst du dich als Bonusaktion unsichtbar machen. In dämmrigem Licht/Dunkelheit bist du resistent gegen allen Schaden außer gleißendem und psychischem Schaden."
  },
  {
    "id": "boon_of_fate",
    "name": "Gabe des Schicksals (Boon of Fate)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Wenn eine Kreatur in 18m eine W20-Prüfung ablegt, kannst du 2W4 würfeln und das Ergebnis als Bonus oder Malus auf den Wurf addieren (1x pro Initiative/Rast)."
  },
  {
    "id": "boon_of_fortitude",
    "name": "Gabe der Standhaftigkeit (Boon of Fortitude)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Dein Trefferpunktmaximum erhöht sich um 40. Wenn du geheilt wirst, erhältst du zusätzlich HP in Höhe deines Konstitutionsmodifikators."
  },
  {
    "id": "boon_of_irresistible_offense",
    "name": "Gabe des Unwiderstehlichen Angriffs (Boon of Irresistible Offense)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Dein Hieb-, Stich- und Wuchtschaden ignoriert Resistenzen. Wenn du eine 20 auf dem W20 würfelst, fügst du dem Ziel zusätzlichen Schaden in Höhe deines Attributswertes zu."
  },
  {
    "id": "boon_of_truesight",
    "name": "Gabe des Wahren Blicks (Boon of Truesight)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+",
    "statIncrease": "epic",
    "description": "Du erhältst Wahrer Blick (Truesight) mit einer Reichweite von 18 Metern."
  },
  {
    "id": "boon_of_spell_recall",
    "name": "Gabe der Zaubererinnerung (Boon of Spell Recall)",
    "category": "Epische Gabe",
    "prerequisites": "Stufe 19+, Zauberwirken",
    "statIncrease": "epic",
    "description": "Wenn du einen Zauber des 1. bis 4. Grads wirkst, würfle 1W4. Entspricht das Ergebnis dem Zaubergrad, wird der Zauberplatz nicht verbraucht."
  }
];

const DEFAULT_RACES = [
  {
    id: 'human',
    name: 'Mensch',
    speed: 30,
    abilityBonuses: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
    languages: ['Gemeinsprache', '2 Standardsprachen deiner Wahl'],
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
      options: ['athletics', 'animal_handling', 'intimidation', 'nature', 'perception', 'survival']
    },
    features: [
      { level: 1, name: 'Kampfrausch', description: 'Als Bonusaktion: Vorteil auf STR-Würfe/-Rettungswürfe, +2 Schadensbonus auf STR-Nahkampfangriffe, Resistenz gegen Hieb-/Stich-/Wuchtschaden. Endet wenn du kampfunfähig wirst oder schwere Rüstung anlegst.' },
      { level: 1, name: 'Ungerüstete Verteidigung', description: 'Wenn du keine Rüstung trägst, entspricht deine Rüstungsklasse (AC) 10 + GES-Mod + KON-Mod. Gilt auch mit Schild.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Nutze die Meisterschaftseigenschaften von 2 Waffenarten. Änderung möglich nach langer Rast.' },
      { level: 2, name: 'Gefahrengespür', description: 'Vorteil auf GES-Rettungswürfe, sofern du nicht kampfunfähig bist.' },
      { level: 2, name: 'Rücksichtsloser Angriff', description: 'Vorteil auf STR-Angriffswürfe bis Beginn deines nächsten Zugs, aber Angriffe gegen dich sind ebenfalls im Vorteil.' },
      { level: 3, name: 'Urwissen', description: 'Du erhältst Übung in einer weiteren Fertigkeit aus der Barbaren-Fertigkeitsliste. Im Kampfrausch kannst du STR für Akrobatik, Einschüchtern, Heimlichkeit, Überlebenskunst oder Wahrnehmung nutzen.', grantSkills: { count: 1, options: 'any_class_skill' } },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Schnelle Bewegung', description: 'Bewegungsrate +3 m, sofern du keine schwere Rüstung trägst.' },
      { level: 5, name: 'Zusätzlicher Angriff', description: 'Du kannst zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 7, name: 'Instinktiver Sprung', description: 'Als Teil der Bonusaktion in Kampfrausch: Bewege dich bis zur Hälfte deiner Bewegungsrate.' },
      { level: 7, name: 'Wilder Instinkt', description: 'Vorteil auf Initiativewürfe.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Brutaler Hieb', description: 'Beim Rücksichtslosen Angriff kannst du auf den Vorteil bei einem STR-Angriff verzichten: +1W10 Schaden und ein Brutaler-Hieb-Effekt (Wankend-, Kraft- oder Schenkelhieb).' },
      { level: 11, name: 'Unerbittlicher Kampfrausch', description: 'Wenn du bei 0 TP im Kampfrausch sinkst, rettungswurf KON SG 10 statt zu sterben: Bei Erfolg erhältst du TP in doppelter Höhe deiner Barbarenstufe.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 13, name: 'Verbesserter Brutaler Hieb', description: 'Neue Brutaler-Hieb-Effekte: Entzweiender Hieb (+5 auf nächsten Angriffswurf gegen das Ziel). Wählbar neben bestehenden Effekten.' },
      { level: 15, name: 'Anhaltender Kampfrausch', description: 'Bei Initiative alle verbrauchten Kampfrausch-Anwendungen zurückerhalten (1x pro langer Rast). Kampfrausch dauert 10 Minuten ohne aktives Verlängern.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 17, name: 'Verbesserter Brutaler Hieb II', description: 'Schaden des Brutalen Hiebs steigt auf 2W10. Du kannst zwei verschiedene Brutaler-Hieb-Effekte gleichzeitig verwenden.' },
      { level: 18, name: 'Unbändige Stärke', description: 'Liegt dein STR-Wurf unter deinem Stärkewert, kannst du deinen Stärkewert statt des Ergebnisses verwenden.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent (Gabe des Unwiderstehlichen Angriffs empfohlen) oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Meister der Wildnis', description: 'STR- und KON-Werte erhöhen sich um 4 (max. 25).' }
    ],
    subclasses: [
      {
        id: 'berserker',
        name: 'Pfad des Berserkers',
        description: 'Nutze ungezügelte Wut, um brutale Gewalt auf dem Schlachtfeld auszuüben.',
        features: [
          { level: 3, name: 'Raserei (Frenzy)', description: 'Im Kampfrausch fügt dein Rücksichtsloser Angriff dem ersten getroffenen Ziel zusätzlichen Schaden in Höhe deines Kampfrausch-Schadensbonus in W6 zu.' },
          { level: 6, name: 'Geistloser Kampfrausch (Mindless Rage)', description: 'Du kannst im Kampfrausch nicht bezaubert oder verängstigt werden. Bist du es zu Beginn des Kampfrausch-Eintritts, endet der Effekt sofort.' },
          { level: 10, name: 'Vergeltung (Retaliation)', description: 'Wenn du Schaden erleidest, kannst du als Reaktion einen Nahkampfangriff auf den Angreifer ausführen, sofern er sich in Nahkampfreichweite befindet.' },
          { level: 14, name: 'Einschüchternde Präsenz', description: 'Als Aktion: Verängstigung einer Kreatur in 9 m (WEI-Rettungswurf SG 8 + PB + STR-Mod). Wiederholung am Ende jedes Zugs möglich. Bei Erfolg ist die Kreatur für 24 Stunden immun.' }
        ]
      },
      {
        id: 'eiferer',
        name: 'Pfad des Eiferers',
        description: 'Verbinde deinen Kampfrausch mit der Macht und dem Zorn einer Gottheit.',
        features: [
          { level: 3, name: 'Göttliche Wut (Divine Fury)', description: 'Einmal pro Zug im Kampfrausch verursacht dein erster Treffer zusätzlich 1W6 + halbe Barbarenstufe gleißenden oder nekrotischen Schaden.' },
          { level: 3, name: 'Krieger der Götter (Warrior of the Gods)', description: 'Du hast einen heilenden Vorrat von 4W12, den du als Bonusaktion nutzen kannst, um dich selbst zu heilen.' },
          { level: 6, name: 'Fanatischer Fokus', description: 'Wenn du im Kampfrausch einen Rettungswurf nicht bestehst, kannst du ihn wiederholen. Du musst das zweite Ergebnis verwenden. Du kannst dies einmal pro Kampfrausch nutzen.' },
          { level: 10, name: 'Göttlicher Wutschrei', description: 'Dein Kampfrausch-Bonus steigt auf +3. Zudem hast du im Kampfrausch Vorteil auf WEI-Rettungswürfe.' },
          { level: 14, name: 'Eifernde Macht', description: 'Du kannst im Kampfrausch einmal pro Zug deinen Krieger-der-Götter-Vorrat nutzen, um statt Heilung einem Feind in 3 m Schaden in gleicher Höhe zuzufügen.' }
        ]
      },
      {
        id: 'weltenbaum',
        name: 'Pfad des Weltenbaums',
        description: 'Verbinde dich im Kampfrausch mit dem kosmischen Baum Yggdrasil für Lebenskraft und Dimensionsreisen.',
        features: [
          { level: 3, name: 'Lebenskraft des Baums (Vitality of the Tree)', description: 'Wenn du in den Kampfrausch gehst, erhältst du temporäre TP in Höhe deiner Barbarenstufe. Zu Beginn deines Zuges kannst du einem Verbündeten in 3 m temporäre TP gewähren.' },
          { level: 6, name: 'Zweige des Baums (Branches of the Tree)', description: 'Als Reaktion im Kampfrausch: Wenn eine Kreatur sich in deine Reichweite bewegt, kannst du sie verlangsamen (Bewegungsrate auf 0 bis Ende ihres Zugs) oder sie 3 m zur Seite drängen.' },
          { level: 10, name: 'Wandernde Wurzeln (Wandering Roots)', description: 'Du kannst dich als Bonusaktion im Kampfrausch bis zu deiner Bewegungsrate teleportieren. Du erscheinst an einem sichtbaren freien Ort. Außerdem kannst du einen nahen Verbündeten bis zu 3 m mitziehen.' },
          { level: 14, name: 'Vollständige Verbindung (Travel Along the Tree)', description: 'Als Aktion im Kampfrausch: Teleportiere bis zu 150 m an einen sichtbaren Ort (oder einen bekannten) und bringe bis zu 6 Verbündete mit (innerhalb 3 m). 1x pro langer Rast.' }
        ]
      },
      {
        id: 'wildes_herz',
        name: 'Pfad des Wilden Herzens',
        description: 'Schreite in enger Verbundenheit mit der Tierwelt und nutze deren Urmächte.',
        features: [
          { level: 3, name: 'Kampfrausch der Wildnis (Rage of the Wilds)', description: 'Wähle beim Kampfrausch: Adler (Bonusaktion Spurt/Rückzug), Bär (Resistenz gegen fast allen Schaden) oder Wolf (Verbündete haben Vorteil auf Angriffe gegen nahe Gegner).' },
          { level: 3, name: 'Tierflüsterer (Spirit Speaker)', description: 'Du kannst die Zauber Tiersinn und Mit Tieren sprechen als Rituale wirken (Weisheit).' },
          { level: 6, name: 'Bestienform (Bestial Soul)', description: 'Im Kampfrausch kannst du dich an eine tierische Kampfform anpassen: Kletterbewegung, Schwimmbewegung oder Sprungweite verdoppeln. Die Form wechselt bei jedem Kampfrausch.' },
          { level: 10, name: 'Tierstärke (Animal Fury)', description: 'Dein Rücksichtsloser Angriff kann jetzt auch gebissen werden (1W8 + STR-Mod Piercingschaden). Du kannst diesen Biss als Bonusaktion verwenden.' },
          { level: 14, name: 'Blutlinie rufen (Call the Hunt)', description: 'Als Bonusaktion im Kampfrausch: Du rufst bis zu 5 Verbündete, die bereit sind. Diese erhalten temporäre TP (5 pro Stufe) und einmal pro Zug +1W6 Schaden auf ihre Angriffe (gilt eine Minute).' }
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
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 3,
      options: ['athletics', 'acrobatics', 'sleight_of_hand', 'stealth', 'arcana', 'history', 'investigation', 'nature', 'religion', 'animal_handling', 'insight', 'medicine', 'perception', 'survival', 'deception', 'intimidation', 'performance', 'persuasion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Bardenzauber wirken. Basiert auf Charisma.' },
      { level: 1, name: 'Bardische Inspiration', description: 'Als Bonusaktion: Gib einem Verbündeten in 18 m einen W6-Inspirationswürfel, den er auf Würfe addieren kann. CHA-Mod-mal pro lange Rast.' },
      { level: 2, name: 'Alleskönner', description: 'Addiere die Hälfte deines Übungsbonus auf alle Fertigkeitswürfe, in denen du nicht geübt bist.' },
      { level: 2, name: 'Expertise', description: 'Wähle zwei deiner gelernten Fertigkeiten – dein Übungsbonus wird dafür verdoppelt.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Quelle der Inspiration', description: 'Du erhältst deine Bardische Inspiration bei jeder kurzen Rast zurück. Außerdem erhöht sich der Inspirationswürfel auf W8.' },
      { level: 7, name: 'Bannlied', description: 'Als Bonusaktion: Singe ein Bannlied für 1 Min. Verbündete in 18 m erhalten Vorteil auf ihren nächsten Angriff oder ihren nächsten Rettungswurf.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Expertise II', description: 'Wähle zwei weitere deiner gelernten Fertigkeiten – dein Übungsbonus wird dafür verdoppelt.' },
      { level: 10, name: 'Magische Geheimnisse', description: 'Wähle zwei Zauber beliebiger Klasse. Diese gelten als Bardenzauber für dich.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 18, name: 'Überlegene Inspiration', description: 'Wenn du die Initiative auswürfelst und keine Bardische-Inspiration-Würfel mehr hast, erhältst du einen zurück.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Worte der Schöpfung', description: 'Du beherrschst die Worte der Schöpfung und kannst mächtige Zauber (Machtwort Töten, Machtwort Betäuben) ohne Verbrauch von Zauberschlitzen wirken.' }
    ],
    subclasses: [
      {
        id: 'tanz',
        name: 'Schule des Tanzes',
        description: 'Setze Rhythmus, Eleganz und geschmeidige Beweglichkeit als Waffe und Schutz im Kampf ein.',
        features: [
          { level: 3, name: 'Blendende Beinarbeit (Dazzling Footwork)', description: 'Ohne Rüstung/Schild hast du Vorteil auf Auftreten (Tanz), deine AC ist 10 + DEX-Mod + CHA-Mod, und du kannst dich bewegen, wenn du deine Inspiration einsetzt.' },
          { level: 6, name: 'Inspirierender Tanz', description: 'Wenn du dich während deines Zugs mindestens 3 m bewegst, erhältst du als Bonusaktion ein Bardische-Inspiration-Würfel (nur einmal pro Runde).' },
          { level: 10, name: 'Tanzende Abwehr (Tandem Footwork)', description: 'Wenn du die Initiative auswiürfelst, können alle Verbündeten in 18 m, die dich sehen, die Hälfte deines Ergebnisses (abgerundet) zu ihrem eigenen Initiativwurf addieren.' },
          { level: 14, name: 'Meister des Tanzes', description: 'Du hast Immunitat gegen den Zustand Verlangsamt (Slow). Zudem kann deine Beinarbeit-AC nun auch im Zusammenhang mit leichten Rüstungen genutzt werden, solange du sie ohne Schild trägst.' }
        ]
      },
      {
        id: 'wagemut',
        name: 'Schule des Wagemuts',
        description: 'Verschmelze bardische Inspiration und Kampfgeschick an vorderster Front.',
        features: [
          { level: 3, name: 'Kampfinspiration', description: 'Bardische Inspiration kann für Waffenschadenswürfe verwendet oder zur Rüstungsklasse gegen einen Angriff addiert werden.' },
          { level: 3, name: 'Zusätzliche Übungen', description: 'Du erhältst Übung mit mittelschweren Rüstungen, Schilden und Kriegswaffen.' },
          { level: 6, name: 'Kraftvoller Auftritt', description: 'Wenn du jemandem eine Bardische Inspiration gibst, kann diese Person auch auf Angriffs- oder Fähigkeitswürfe addiert werden, nicht nur auf Schadenswürfe und AC.' },
          { level: 10, name: 'Schlachten-Magie', description: 'Wenn du die Zauberwirken-Aktion ausführst, kannst du als Bonusaktion einen Waffenangriff ausführen.' },
          { level: 14, name: 'Machtvollständige Kampfinspiration', description: 'Wenn ein Verbündeter deine Inspiration nutzt und eine natürliche 20 würfelt, oder eine natürliche 1 würfelt und nicht scheitert, erhältst du ein neues Inspirations-Würfel.' }
        ]
      },
      {
        id: 'wissen',
        name: 'Schule des Wissens',
        description: 'Sammle Wissen aus allen Bereichen und verwende Geisteskraft, um Feinde zu verwirren.',
        features: [
          { level: 3, name: 'Schneidende Worte (Cutting Words)', description: 'Als Reaktion kannst du eine Bardische Inspiration verbrauchen, um das Angriffs-, Schadens- oder Attributsergebnis eines Feindes in 18 m zu verringern.' },
          { level: 3, name: 'Zusätzliches Wissen', description: 'Du erhältst Übung in drei Fertigkeiten deiner Wahl.', grantSkills: { count: 3, options: 'any' } },
          { level: 6, name: 'Fähigkeiten stehlen (Peerless Skill)', description: 'Wenn du einen Attributswurf machst, kannst du eine Bardische Inspiration verbrauchen und das Ergebnis zu deinem Wurf addieren.' },
          { level: 10, name: 'Unverbesserliche Fähigkeiten', description: 'Dein Alleskönner-Bonus gilt jetzt nicht mehr nur bei Fertigkeitswürfen, sondern auch bei Initiative-Würfen und Fähigkeitswürfen auf Werkzeuge.' },
          { level: 14, name: 'Wortgewandter Sprecher (Unsettling Words)', description: 'Als Bonusaktion: Du verbrauchst eine Bardische Inspiration. Das nächste Rettungswurf-Ergebnis einer Kreatur in 18 m, die du siehst, wird um den Inspirationswürfel-Wert verringert (vor dem Wurf).' }
        ]
      },
      {
        id: 'zauberbann',
        name: 'Schule des Zauberbanns',
        description: 'Nutze die zauberhafte, betörende Wildheit der Feenmagie, um Verbündete zu stärken.',
        features: [
          { level: 3, name: 'Mantel der Inspiration (Mantle of Inspiration)', description: 'Als Bonusaktion gibst du Verbündeten in 18 m temporäre HP (2x Inspirationswürfel) und erlaubst ihnen eine freie Bewegung als Reaktion.' },
          { level: 3, name: 'Betörende Magie (Beguiling Magic)', description: 'Du hast Person bezaubern und Spiegelbilder stets vorbereitet. Wenn du einen Verzauberungs-/Illusionszauber wirkst, kannst du eine Kreatur bezaubern oder verängstigen.' },
          { level: 6, name: 'Mantel des Entsetzens (Mantle of Majesty)', description: 'Als Bonusaktion: Du aktivierst Herrschäftliche Präsenz für 1 Minute (Konzentration). Du kannst Kreaturen, die du nicht siehst oder die gegen die Zauber immun sind, mit Bonusaktion befehlen (kein Slot nötig).' },
          { level: 10, name: 'Mantel des Schreckens', description: 'Deine Betörende Magie führt nun automatisch zu Bezauberung ohne Rettungswurf bei Kreaturen, die bereits den Zustand bezaubert sind. Die Verstärkung hält 1 Stunde an.' },
          { level: 14, name: 'Unwiderstehliche Feenmagie', description: 'Du hast als Bonusaktion dauerhaften Zugang zu Göttliche Gabe. Wenn du einen Verzauberungs- oder Illusionszauber wirkst, der einen Rettungswurf erlaubt, musst das Ziel mindestens deinen CHA-Mod auf den SG addieren.' }
        ]
      }
    ],
    isDefault: true
  },  {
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
      { level: 1, name: 'Göttliche Ordnung', description: 'Wähle: Beschützer (Übung mit Kriegswaffen und schweren Rüstungen) oder Gelehrter (Expertise in zwei Klerikerfertigkeiten).' },
      { level: 2, name: 'Göttliche Macht fokussieren', description: 'Kanalisiere göttliche Energie 2x pro kurze/lange Rast: Göttlicher Funke (Heilen/Schaden) und Untote vertreiben.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Machtvolle Channelmagie', description: 'Greife auf gestärkte Göttliche Macht fokussieren-Optionen zu.' },
      { level: 7, name: 'Gesegnete Schläge', description: 'Einmal pro Zug: Wenn ein Verbündeter in 9 m ein Ziel trifft, füge 1W8 gleißenden Schaden hinzu (WEI-Mod-mal pro lange Rast).' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Göttliche Intervention', description: 'Als Aktion: Ruf deinen Gott zu Hilfe. Du wirkst einen Klerikerzauber deiner Wahl ohne Slot-Verbrauch (1x pro langer Rast).' },
      { level: 11, name: 'Größere Göttliche Intervention', description: 'Göttliche Intervention wirkt automatisch und wirkt einen Zauber des 5. Grades oder niedriger ohne Slot.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Göttliche Intervention verbessern', description: 'Deine Göttliche Intervention schlägt nie fehl. Du kannst sie einmal pro lange Rast verwenden (oder Wunsch-Zauber ohne Slot wirken, danach 2W4 lange Rasten Abklingzeit).' }
    ],
    subclasses: [
      {
        id: 'leben',
        name: 'Domäne des Lebens',
        description: 'Meistere die Heilkunst und stärke die Lebenskräfte deiner Verbündeten.',
        features: [
          { level: 3, name: 'Jünger des Lebens', description: 'Heilzauber heilen zusätzliche Trefferpunkte in Höhe von 2 + Zaubergrad.' },
          { level: 3, name: "Leben erhalten (Preserve Life)", description: 'Nutze Göttliche Macht fokussieren, um Kreaturen in 9 m um das 5-Fache deiner Klerikerstufe an TP zu heilen (bis max. halbe TP).' },
          { level: 6, name: 'Gesegnete Heilung', description: 'Wenn du für eine Kreatur (nicht dich selbst) mit einem Zauber der 1. Grades oder höher Trefferpunkte regenerierst, erhältst du ebenfalls Trefferpunkte in Höhe von 2 + Zaubergrad.' },
          { level: 10, name: 'Göttlicher Schlag', description: 'Einmal pro Zug: Wenn du ein Ziel triffst, füge 1W8 gleissenden Schaden hinzu. Steigt auf 2W8 ab Stufe 14.' },
          { level: 14, name: "Oberste Heilung (Supreme Healing)", description: 'Wenn du mit einem Zauber Trefferpunkte heilst, werden Würfelergebnisse durch den maximalen Wert ersetzt (kein Würfeln nötig).' }
        ]
      },
      {
        id: 'licht',
        name: 'Domäne des Lichts',
        description: 'Kanalisiere sengendes Sonnenlicht und feurigen Schutz deines Gottes.',
        features: [
          { level: 3, name: 'Gleißendes Flackern (Warding Flare)', description: 'Als Reaktion kannst du einen Angreifer im Nachteil angreifen lassen (Weisheitsmodifikator-mal pro lange Rast).' },
          { level: 3, name: 'Lichtstrahlung (Radiance of the Dawn)', description: 'Nutze Göttliche Macht fokussieren, um Gegnern in 9 m 2d10 + Klerikerstufe gleißenden Schaden zuzufügen.' },
          { level: 6, name: 'Verbessertes Flackern', description: 'Du kannst Gleißendes Flackern jetzt auch anwenden, wenn Verbündete in 9 m angegriffen werden (nicht nur du selbst).' },
          { level: 10, name: 'Göttlicher Schlag', description: 'Einmal pro Zug: Wenn du ein Ziel triffst, füge 1W8 Feuerschaden hinzu. Steigt auf 2W8 ab Stufe 14.' },
          { level: 14, name: 'Kronen-Licht', description: 'Du strahlst helles Licht in einem 9 m-Radius aus. Kreaturen in diesem Bereich, die sich in Finsternis aufhalten, haben Nachteil auf Rettungswürfe. Sonnenempfindliche Kreaturen erleiden +1W8 gleissenden Schaden.' }
        ]
      },
      {
        id: 'list',
        name: 'Domäne der List',
        description: 'Täusche Gegner mit Tücke, Illusionen und lautlosen Segnungen.',
        features: [
          { level: 3, name: 'Segen der List', description: 'Gewähre einer Kreatur in 9 m Vorteil auf Heimlichkeitwürfe.' },
          { level: 3, name: 'Abbild beschwören (Invoke Duplicity)', description: 'Nutze Göttliche Macht fokussieren als Bonusaktion, um ein perfektes Trugbild von dir zu erschaffen, von dem aus du Zauber wirken kannst.' },
          { level: 6, name: 'Cloak of Shadows', description: 'Als Aktion: Du wirst für 1 Stunde unsichtbar (Konzentration). Brich die Unsichtbarkeit mit einem Angriff oder dem Wirken eines Zaubers. 1x pro langer Rast oder durch Slot des 2. Grades.' },
          { level: 10, name: 'Göttlicher Schlag', description: 'Einmal pro Zug: Wenn du ein Ziel triffst, füge 1W8 Giftschaden hinzu. Steigt auf 2W8 ab Stufe 14.' },
          { level: 14, name: 'Verbessertes Abbild', description: 'Dein Abbild kann jetzt bis zu 9 m entfernt erschaffen werden und an bis zu drei Orten gleichzeitig gehalten werden. Du kannst von jedem Abbild aus Zauber wirken.' }
        ]
      },
      {
        id: 'krieg',
        name: 'Domäne des Krieges',
        description: 'Führe deine Verbündeten mit Heldenmut und züchtige Feinde im Kampf.',
        features: [
          { level: 3, name: 'Kriegspriester', description: 'Du kannst als Bonusaktion einen zusätzlichen Waffenangriff ausführen (Weisheitsmodifikator-mal pro lange Rast).' },
          { level: 3, name: 'Geführter Schlag (Guided Strike)', description: 'Nutze Göttliche Macht fokussieren für einen Bonus von +10 auf deinen Angriffswurf.' },
          { level: 6, name: "Göttlicher Angriff (War God's Blessing)", description: 'Als Reaktion: Wenn eine Kreatur in 9 m einen Angriffswurf macht, kannst du Göttliche Macht fokussieren verbrauchen, um ihr +10 auf diesen Wurf zu gewähren.' },
          { level: 10, name: 'Göttlicher Schlag', description: 'Einmal pro Zug: Wenn du ein Ziel triffst, füge 1W8 Schadensschaden der passenden Kriegsgottheit hinzu. Steigt auf 2W8 ab Stufe 14.' },
          { level: 14, name: 'Avatar des Kampfes', description: 'Du und Verbündete in 9 m erhalten Immunität gegen den Zustand Verängstigt. Du kannst als Reaktion einen Waffenangriff ausführen, wenn du einen Angriff erhältst.' }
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
    armorProficiencies: ['Leichte Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'wis',
    skillChoices: {
      count: 2,
      options: ['arcana', 'animal_handling', 'insight', 'medicine', 'nature', 'perception', 'religion', 'survival']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Druidenzauber wirken. Basiert auf Weisheit.' },
      { level: 1, name: 'Druidisch', description: 'Du beherrschst die Geheimsprache der Druiden und hast den Zauber Mit Tieren sprechen stets vorbereitet.' },
      { level: 1, name: 'Urtümliche Ordnung', description: 'Wähle: Magier (Cantrip + WEI auf Naturkunde/Arkane Kunde) oder Beschützer (Übung mit Kriegswaffen und schweren Rüstungen).' },
      { level: 2, name: 'Tiergestalt', description: 'Als Bonusaktion: Nimm die Gestalt eines erlernten Tieres an (2 Anwendungen pro kurze/lange Rast).' },
      { level: 2, name: 'Wilder Gefährte', description: 'Verbrauche eine Tiergestalt/Zauberslot, um den Zauber Vertrauten finden ohne Materialkomponenten zu wirken.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Tiergestalt verbessern', description: 'Deine Tiergestalt-Formen werden mächtiger; du kannst anspruchsvollere Tiere annehmen.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Urtümliche Wildheit', description: 'Deine Tiergestalt-Angriffe gelten als magisch. Zudem erhältst du Immunität gegen die Schlafanfälligkeit in Tiergestalt.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 18, name: 'Tiergeister zaubern (Beast Spells)', description: 'Du kannst in Tiergestalt Zauber wirken, die nur verbale und somatische Komponenten benötigen.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Erzdruide (Archdruid)', description: 'Du kannst Tiergestalt beliebig oft einsetzen. Wenn du keine Anwendungen mehr hast und die Initiative gewürfelt wird, erhältst du eine Anwendung zurück.' }
    ],
    subclasses: [
      {
        id: 'land',
        name: 'Zirkel des Landes',
        description: 'Feiere die tiefe Verbindung mit der Natur und kanalisiere die Magie bestimmter Landschaften.',
        features: [
          { level: 3, name: "Beistand des Landes (Land's Aid)", description: 'Verbrauche Tiergestalt für eine Kugel in 18 m: Gegner erleiden 2d6 Schaden, Verbündete heilen 2d6 HP.' },
          { level: 3, name: 'Zirkelzauber des Landes', description: 'Wähle nach Rasten ein Land (polar, gemäßigt, trocken, tropisch) für vorbereitete Bonuszauber.' },
          { level: 6, name: 'Natürliche Genesungskraft', description: 'Du kannst eine Tiergestalt-Anwendung verbrauchen, um dir oder einem Verbündeten in 3 m 1d6 + WEI-Mod Trefferpunkte zu regenerieren. Einmal pro Zug.' },
          { level: 10, name: "Natur's Schutzwall", description: 'Wenn du Beistand des Landes einsetzt, können Verbündete in der Aura zusätzlich ihre Rettungswürfe mit deinem WEI-Mod stärken.' },
          { level: 14, name: "Verborgene Wege (Nature's Sanctuary)", description: 'Kreaturen des Wildtyps (Tiere und Pflanzen) greifen dich nur an, wenn du angreifst. Du hast Vorteil auf Wahrnehmungs-/Überlebenswürfe in der Wildnis.' }
        ]
      },
      {
        id: 'meer',
        name: 'Zirkel des Meeres',
        description: 'Kanalisiere die stürmischen Gezeiten, salzige Gischt und die Macht des Ozeans.',
        features: [
          { level: 3, name: 'Grimm der See (Wrath of the Sea)', description: 'Verbrauche Tiergestalt für eine Gischt-Auströmung (1,5 m). Du kannst Feinde wegschubsen und ihnen 1d6 Kälteschaden zufügen.' },
          { level: 3, name: 'Zirkelzauber des Meeres', description: 'Du hast Meereszauber wie Gischt, Nebelwolke und Windböe stets vorbereitet.' },
          { level: 6, name: 'Ozean-Schutzwall (Oceanic Gift)', description: 'Du und bis zu 10 Kreaturen in 9 m können unter Wasser atmen und mit normaler Geschwindigkeit schwimmen. Gilt dauerhaft solange du bewusst bist.' },
          { level: 10, name: 'Tiefenruf', description: 'Du kannst Grimm der See jetzt auch ohne Tiergestalt-Verbrauch als Bonusaktion einsetzen. Zudem verursachst du 2d6 Kälteschaden anstelle von 1d6.' },
          { level: 14, name: 'Meister der Gezeiten', description: 'Du kannst eine Kreatur in 9 m 9 m weit wegstößen (Rettungswurf STR SG 8+PB+WEI-Mod) oder 9 m zu dir hinziehen. Zudem erleidet sie dabei zusätzlich 4W8 Kälteschaden.' }
        ]
      },
      {
        id: 'mond',
        name: 'Zirkel des Mondes',
        description: 'Nimm mächtige Tiergestalten an und heile deine Wunden mit Mondmagie.',
        features: [
          { level: 3, name: 'Tiergestalten des Zirkels (Circle Forms)', description: 'Du kannst dich als Bonusaktion verwandeln, deine AC in Tiergestalt beträgt mindestens 13 + DEX-Mod, und du kannst Slots für Mondschein-Heilung verbrauchen.' },
          { level: 3, name: 'Zirkelzauber des Mondes', description: 'Du hast Zauber wie Wunden heilen, Mondfeuer und Nebelschritt stets vorbereitet.' },
          { level: 6, name: 'Kampfformen (Improved Beast Forms)', description: 'In Tiergestalt kannst du einen Zauberplatz ausgeben, um 1d8 pro Grad des Platzes an Trefferpunkten zu regenerieren (Bonusaktion).' },
          { level: 10, name: 'Mond-Elementarform', description: 'Du kannst dich in Feuer-, Wasser-, Erd- oder Luftelementare verwandeln.' },
          { level: 14, name: 'Biest des Mondes', description: 'Wenn du in Tiergestalt bist, kannst du einen Zauber wirken, ohne die Form zu verlieren. Die TP in Tiergestalt steigen auf W10 pro Druidenstufe.' }
        ]
      },
      {
        id: 'sterne',
        name: 'Zirkel der Sterne',
        description: 'Nutze die Mächte der Sternbilder und des Kosmos mittels einer Sternenkarte.',
        features: [
          { level: 3, name: 'Sterngestalt (Starry Form)', description: 'Nimm als Bonusaktion eine Sternengestalt (Kelch, Bogenschütze, Drache) an, die deine Zauber, Angriffe oder Rettungswürfe verstärkt.' },
          { level: 3, name: 'Sternkarte (Star Map)', description: 'Du besitzt eine Sternkarte, die als Fokus dient, dir Führung gewährt und dir freie Anwendungen von Guiding Bolt schenkt.' },
          { level: 6, name: 'Kosmisches Omen', description: 'Wenn du nach einer langen Rast deine Sternkarte konsultierst, würfelst du einen W6. Bei einer geraden Zahl erhältst du eine Segen-Reaktion; bei einer ungeraden Zahl eine Unheil-Reaktion. Einmal pro Runde verwendbar.' },
          { level: 10, name: 'Erleuchteter Geist (Twinkling Constellations)', description: 'Deine Sterngestalt wird verstärkt: Kelch heilt beim Zaubern zusätzlich, Bogenschütze verursacht 2W8 Schaden, Drache gewährt Flugrate 18 m.' },
          { level: 14, name: 'Vollständige Sternform (Full of Stars)', description: 'Während Sterngestalt aktiv ist, bist du halbtransparent: Projektil-/Nahkampfangriffe gegen dich scheitern mit einer Chance von 50 % (Würfel W20 vor jedem Angriff).' }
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
      options: ['acrobatics', 'athletics', 'animal_handling', 'history', 'insight', 'intimidation', 'perception', 'persuasion', 'survival']
    },
    features: [
      { level: 1, name: 'Kampfstil', description: 'Wähle ein Kampfstil-Talent (z.B. Zweihändiger Kampf, Verteidigung, Bogenschießen).' },
      { level: 1, name: 'Durchschnaufen', description: 'Als Bonusaktion: Regeneriere 1W10 + Kämpferstufe TP (2 Anwendungen; regeneriert bei kurzer/langer Rast).' },
      { level: 1, name: 'Waffenmeisterung', description: 'Nutze die Meisterschaftseigenschaften von 3 Waffenarten. Änderung möglich nach langer Rast.' },
      { level: 2, name: 'Tatendrang', description: 'Erhalte eine zusätzliche Aktion in deinem Zug (1 Anwendung; regeneriert bei kurzer Rast). Ab Stufe 17: 2 Anwendungen.' },
      { level: 2, name: 'Taktisches Verständnis', description: 'Bei Fehlschlag eines Attributswurfs: Verbrauche eine Durchschnaufen-Anwendung, um 1W10 zum Wurf zu addieren.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Zusätzlicher Angriff', description: 'Du kannst zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 5, name: 'Taktikwechsel', description: 'Du kannst als Bonusaktion eine Anwendung von Tatendrang verbrauchen, um einem Verbündeten in 9 m eine Reaktion zu ermöglichen.' },
      { level: 6, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Unbeugsamkeit', description: 'Wenn du einen Rettungswurf nicht bestehst, kannst du ihn mit deinem Übungsbonus als Bonus wiederholen (1 Anwendung; regeneriert bei langer Rast).' },
      { level: 9, name: 'Taktischer Meister', description: 'Du erhältst Meisterschaftseigenschaften von 2 weiteren Waffenarten (insgesamt 5).' },
      { level: 11, name: 'Zwei zusätzliche Angriffe', description: 'Du kannst dreimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 13, name: 'Angriffsstudien', description: 'Du kannst die Meisterschaftseigenschaften aller deiner Waffen verwenden, auch solche, für die du keine spezifische Meisterschaft gewählt hast.' },
      { level: 14, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Drei zusätzliche Angriffe', description: 'Du kannst viermal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' }
    ],
    subclasses: [
      {
        id: 'champion',
        name: 'Champion',
        description: 'Strebe nach roher physischer Perfektion und verheerenden kritischen Treffern.',
        features: [
          { level: 3, name: 'Verbesserter Kritischer Treffer', description: 'Deine Waffenangriffe erzielen bereits bei einer 19 oder 20 einen kritischen Treffer.' },
          { level: 3, name: 'Bemerkenswerter Athlet', description: 'Du hast Vorteil auf Stärkewürfe (Athletik) und deine Sprungweite erhöht sich.' },
          { level: 7, name: 'Zusätzlicher Kampfstil', description: 'Du wählst ein weiteres Kampfstil-Talent.' },
          { level: 10, name: 'Heldenkampf', description: 'Wenn du einen kritischen Treffer erzielst, erhältst du sofort eine Reaktion für einen weiteren Waffenangriff.' },
          { level: 15, name: 'Überlegene Kritische Treffer', description: 'Deine Waffenangriffe erzielen nun bereits bei einer 18, 19 oder 20 einen kritischen Treffer.' },
          { level: 18, name: 'Überlebender', description: 'Am Anfang deines Zuges regenerierst du 5 + KON-Mod Trefferpunkte, wenn du 50 % oder weniger deiner maximalen TP hast (1x pro Runde).' }
        ]
      },
      {
        id: 'kampfmeister',
        name: 'Kampfmeister',
        description: 'Meistere taktische Kampfmanöver und studiere deine Feinde.',
        features: [
          { level: 3, name: 'Kampfmanöver (Combat Maneuvers)', description: 'Du erlernst 3 Manöver (z. B. Ablenkung, Entwaffnen) und erhältst 4 Überlegenheitswürfe (W8) pro Rast.' },
          { level: 3, name: 'Schüler des Krieges', description: 'Du erhältst Übung mit einem Handwerkszeug deiner Wahl.' },
          { level: 7, name: 'Bekannte Manöver II', description: 'Du erlernst 2 weitere Manöver und deine Überlegenheitswürfel werden zu W10.' },
          { level: 10, name: 'Verbessertes Manöver', description: 'Du erhältst 2 weitere Manöver. Einmal pro kurzer Rast kannst du einen ausgegebenen Überlegenheitswürfel regenerieren.' },
          { level: 15, name: 'Meistermanöver', description: 'Du erlernst 2 weitere Manöver und deine Überlegenheitswürfel werden zu W12.' },
          { level: 18, name: 'Unerschöpfliche Überlegenheit', description: 'Wenn du die Initiative auswürfelst und keine Überlegenheitswürfel hast, erhältst du einen zurück.' }
        ]
      },
      {
        id: 'ritter',
        name: 'Mystischer Ritter',
        description: 'Verbinde Kampfkunst mit arkanen Magierzaubern.',
        features: [
          { level: 3, name: 'Zauberwirken', description: 'Du erlernst Magier-Zaubertricks und -Zauber (vor allem Hervorrufung und Abwehr, Intelligenz).' },
          { level: 3, name: 'Kriegsbindung', description: 'Du kannst bis zu zwei Waffen magisch an dich binden, um sie nicht zu verlieren und in deine Hand teleportieren zu können.' },
          { level: 7, name: 'Zauberstoß', description: 'Wenn du einen Zauber wirkst, kannst du als Bonusaktion einen Waffenangriff ausführen.' },
          { level: 10, name: 'Waffenmagie', description: 'Du kannst jetzt Zauber der 3. Grades oder niedriger wirken. Deine Kriegsbindung gilt für alle von dir geführten magischen Waffen.' },
          { level: 15, name: 'Verbesserter Zauberstoß', description: 'Du kannst Zauberstoß auch nutzen, wenn du als Bonusaktion einen Zauber wirkst. Du bekommst zwei Angriffe im Rahmen der Zauberstoß-Fähigkeit.' },
          { level: 18, name: 'Zauberkundiger Ritter', description: 'Du kannst jetzt Zauber des 4. Grades wirken. Die Anzahl deiner bekannten Zauber erhöht sich um 2.' }
        ]
      },
      {
        id: 'psi_krieger',
        name: 'Psi-Krieger',
        description: 'Verstärke deine Angriffe und schütze dich mit psionischer Energie.',
        features: [
          { level: 3, name: 'Psionische Kraft', description: 'Du besitzt Psi-Energie-Würfel (W6) in Höhe deines doppelten Übungsbonus, um Schilde zu erzeugen, Angriffe zu verstärken oder Objekte telekinetisch zu bewegen.' },
          { level: 7, name: 'Telekinetisches Stoßen', description: 'Du kannst einen Gegner in 9 m mit Telekinese 4,5 m wegschubsen (STR-Rettungswurf, SG 8 + PB + INT-Mod). Verbraucht 1 Psi-Energie-Würfel.' },
          { level: 10, name: 'Gedankengespräch', description: 'Du kannst telepathisch mit einer Kreatur in 9 m sprechen. Du kannst Psi-Würfel verwenden, um eine Kreatur zu erspüren oder ihre nächste Handlung vorherzusagen (+1W6 auf AC oder Rettungswürfe).' },
          { level: 15, name: 'Verbesserte Psionische Kraft', description: 'Deine Psi-Energie-Würfel werden zu W8 und du erhältst eine neue Option: Psionischer Puls (alle Feinde in 6 m müssen WEI-Rettungswurf gegen Verängstigung bestehen).' },
          { level: 18, name: 'Psionische Meisterschaft', description: 'Du kannst einmal pro langer Rast die Initiative einsetzen, um alle Psi-Energie-Würfel aufzufüllen. Deine Würfel werden zu W10.' }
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
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen mit der Eigenschaft Leicht'],
    isSpellcaster: false,
    skillChoices: {
      count: 2,
      options: ['acrobatics', 'athletics', 'history', 'insight', 'religion', 'stealth']
    },
    features: [
      { level: 1, name: 'Kampfkünste', description: 'Unbewaffnete Angriffe: 1W6 Schaden, nutzen GES, erlauben Bonusangriff als Bonusaktion. Skaliert mit Mönchsstufe.' },
      { level: 1, name: 'Ungerüstete Verteidigung', description: 'Ohne Rüstung und Schild: AC = 10 + GES-Mod + WEI-Mod.' },
      { level: 2, name: 'Mönchsfokus', description: 'Fokuspunkte = Mönchsstufe. Einsatz für: Flinke Schritte, Geduldige Verteidigung, Schlaghagel (2 Bonusangriffe).' },
      { level: 2, name: 'Ungerüstete Bewegung', description: 'Bewegungsrate +3 m ohne Rüstung. Steigt mit höheren Stufen.' },
      { level: 2, name: 'Unglaublicher Stoffwechsel', description: 'Bei Initiative: Fokuspunkte regenerieren und HP heilen (1x pro langer Rast).' },
      { level: 3, name: 'Angriffe umleiten', description: 'Reaktion: Reduziere erlittenen Waffenschaden um 1W10 + GES-Mod + Mönchsstufe. Sinkt auf 0, kannst du Projektil zurückwerfen (1 Fokuspunkt).' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 4, name: 'Langsamer Fall', description: 'Als Reaktion: Reduziere Fallschaden um das 5-Fache deiner Mönchsstufe.' },
      { level: 5, name: 'Zusätzlicher Angriff', description: 'Du kannst zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 5, name: 'Betäubender Angriff', description: 'Verbrauche 1 Fokuspunkt bei einem Treffer: Ziel muss KON-Rettungswurf bestehen oder ist bis Ende deines nächsten Zugs betäubt.' },
      { level: 6, name: 'Ki-Stärkte Schläge', description: 'Deine unbewaffneten Angriffe gelten als magisch.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Akrobatisches Ausweichen', description: 'Als Reaktion: Nimm keinen Schaden von GES-Rettungswürfen, bei denen du Erfolg hast, und nimm halben Schaden bei Fehlschlag.' },
      { level: 10, name: 'Selbstschutz', description: 'Immunität gegen Krankheiten und Gift; Immunität gegen Verzauberungs- und Angsteffekte.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 13, name: 'Seele unbeschädigt', description: 'Verliere keine Fokuspunkte durch Rettungswürfe bei denen du erfolgreich bist.' },
      { level: 14, name: 'Diamanthele', description: 'Als Aktion heile dich für 10 Fokuspunkte (1x pro langer Rast).' },
      { level: 15, name: 'Perfektes Selbst', description: 'Bei Initiative: Erhalte 4 Fokuspunkte zurück, wenn du keine mehr hast.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Selbst-Vollkommenheit', description: 'Deine Kampfkünste skalieren auf W12 und dein Maximum für alle Attributswerte steigt auf 25.' }
    ],
    subclasses: [
      {
        id: 'elemente',
        name: 'Krieger der Elemente',
        description: 'Beherrsche die Macht der Elemente Säure, Kälte, Feuer und Blitz im waffenlosen Kampf.',
        features: [
          { level: 3, name: 'Elementare Einstimmung', description: 'Verbrauche 1 Fokuspunkt: Deine Angriffe haben 3 m Reichweite und verursachen Kälte-, Feuer-, Blitz- oder Säureschaden.' },
          { level: 3, name: 'Elemente manipulieren', description: 'Du lernst den Elementalismus-Zaubertrick (Intelligenz).' },
          { level: 6, name: 'Elementarer Knall', description: 'Wenn du mit Elementarer Einstimmung einen Treffer erzielst, kannst du 1 weiteren Fokuspunkt ausgeben, um das Ziel bis zu 4,5 m wegzuschubsen oder auf dem Boden zu verlangsamen.' },
          { level: 11, name: 'Elementarform', description: 'Du kannst 3 Fokuspunkte ausgeben, um für 10 Minuten elementare Form anzunehmen: Immunität gegen den gewählten Schadenstyp, Flug- oder Schwimmbewegung (9 m) und dein Schadenstyp wechselt.' },
          { level: 17, name: 'Vollständige Elementarmeisterschaft', description: 'Du kannst Elementarform jetzt als Bonusaktion aktivieren und für jedes Element gleichzeitig Resistenz erhalten. Die Reichweite deiner Elementarangriffe erhöht sich auf 9 m.' }
        ]
      },
      {
        id: 'gnade',
        name: 'Krieger der Gnade',
        description: 'Heile Verbündete oder bringe Feinden leidvollen Verderben durch deinen Fokus.',
        features: [
          { level: 3, name: 'Heilende Hand', description: 'Verbrauche 1 Fokuspunkt, um eine Kreatur um Kampfkünste-Würfel + Weisheitsmodifikator zu heilen.' },
          { level: 3, name: 'Verletzende Hand', description: 'Verbrauche 1 Fokuspunkt bei einem Treffer, um zusätzlichen nekrotischen Schaden zuzufügen.' },
          { level: 6, name: 'Arzt des Lebens', description: 'Wenn du mit Heilender Hand eine Kreatur heilst, erhältst du ebenfalls Trefferpunkte in Höhe der Hälfte des geheilten Betrags. Du kannst Verletzende Hand jetzt auch auf Distanz (9 m) anwenden.' },
          { level: 11, name: 'Händler zwischen Leben und Tod', description: 'Du kannst 3 Fokuspunkte ausgeben, um eine Kreatur auf 0 TP zu stabilisieren und ihr Kampfkünste-Würfel × 2 TP zu gewähren. Alternativ: Füge nekrotischen Schaden in Höhe von 3W10 + WEI-Mod zu (KON-Rettungswurf).' },
          { level: 17, name: 'Vollendete Gnade', description: 'Deine Heilende Hand-Würfel sind jetzt doppelt so viele Kampfkünste-Würfel. Deine Verletzende Hand verursacht einen Zustand (Verlangsamt oder Vergiftet) zusätzlich zum Schaden.' }
        ]
      },
      {
        id: 'hand',
        name: 'Krieger der Offenen Hand',
        description: 'Optimiere deine waffenlosen Schläge, um Feinde umzuwerfen oder zurückzustoßen.',
        features: [
          { level: 3, name: 'Technik der Offenen Hand', description: 'Wann immer du eine Kreatur mit Schlaghagel triffst, kannst du sie umwerfen, wegschubsen oder Reaktionen rauben.' },
          { level: 6, name: 'Ganzkörperliche Stille', description: 'Du kannst 1 Fokuspunkt ausgeben, um für 1 Minute Stille um dich zu erschaffen. Kreaturen in 3 m können keine Zauber mit verbalen Komponenten wirken. Du bist immun gegen Verärgerung und Zauber, die Stille benötigen.' },
          { level: 11, name: 'Ruhiger Geist', description: 'Du kannst nicht gezwungen werden, einen Angriff gegen ein anderes Ziel als gewollt zu führen. Du kannst 2 Fokuspunkte ausgeben, um Unsichtbarkeit (1 Minute) zu nutzen.' },
          { level: 17, name: 'Schlaghagel-Meister', description: 'Dein Schlaghagel verursacht jetzt bei beiden Treffern Techniken der Offenen Hand. Außerdem kannst du Schlaghagel einmal pro Zug ohne Fokuspunkte nutzen, wenn du Initiative gewinnst.' }
        ]
      },
      {
        id: 'schatten',
        name: 'Krieger der Schatten',
        description: 'Verschmelze mit der Dunkelheit und führe Angriffe aus dem Verborgenen.',
        features: [
          { level: 3, name: 'Schattengespür (Shadow Arts)', description: 'Verbrauche 1 Fokuspunkt, um Dunkelheit zu wirken (hindurchsehbar). Du erhältst Dunkelsicht (18 m) und Minor Illusion.' },
          { level: 6, name: 'Schattenritt', description: 'Wenn du dich in Dunkelheit befindest, kannst du dich als Bonusaktion zu einem anderen Schattenort in 18 m Sichtweite teleportieren. 1 Fokuspunkt pro Nutzung.' },
          { level: 11, name: 'Schattenkloak', description: 'Du kannst 2 Fokuspunkte ausgeben, um eine Aura der Dunkelheit um dich (3 m Radius) zu erschaffen, die du durchsiehst. Angriffe gegen dich sind im Nachteil. Hält 1 Minute an.' },
          { level: 17, name: 'Schattenselbst', description: 'Du kannst 3 Fokuspunkte ausgeben, um für 1 Minute ein Schattenabbild von dir zu erschaffen (SC: du kannst Angriffe auf das Abbild ablenken) und zwischen dir und dem Abbild in deiner Bonusaktion zu wechseln.' }
        ]
      }
    ],
    isDefault: true
  },
  {
    id: 'paladin',
    name: 'Paladin',
    hitDie: 10,
    savingThrows: ['str', 'cha'],
    armorProficiencies: ['Leichte Rüstung', 'Mittelschwere Rüstung', 'Schwere Rüstung', 'Schilde'],
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 2,
      options: ['athletics', 'insight', 'intimidation', 'medicine', 'persuasion', 'religion']
    },
    features: [
      { level: 1, name: 'Handauflegen', description: 'Heile durch Berührung TP aus einem Pool von 5 × Paladinstufe. Als Bonusaktion.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Nutze die Meisterschaftseigenschaften von 2 Waffenarten.' },
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Paladin-Zauber wirken. Basiert auf Charisma.' },
      { level: 2, name: 'Paladin-Niederstrecken', description: 'Göttliches Niederstrecken ist stets vorbereitet. Du kannst es 1x täglich ohne Slot wirken.' },
      { level: 2, name: 'Kampfstil', description: 'Du erhältst ein Kampfstil-Talent deiner Wahl.' },
      { level: 3, name: 'Göttliche Macht fokussieren', description: 'Nutze eine Paladin-Göttliche-Macht-Aktion pro kurze/lange Rast.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Zusätzlicher Angriff', description: 'Du kannst zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 5, name: 'Treuer Gefährte', description: 'Hast stets den Zauber Vertrauten finden vorbereitet; Vertrauter kann als Reaktion angreifen.' },
      { level: 6, name: 'Heilige Aura', description: 'Du und Verbündete in 3 m erhalten Bonus auf Rettungswürfe = dein CHA-Mod (min. 1).' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Treue Rosse', description: 'Hast Zauber Ross herbeirufen stets vorbereitet; kann als Bonusaktion gewirkt werden.' },
      { level: 10, name: 'Heilige Tapferkeit', description: 'Du und Verbündete in 3 m erhalten Vorteil auf Rettungswürfe gegen Angst- und Bezauberungseffekte.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 14, name: 'Meisterheiliger Strahlen', description: 'Du wirkst Rettende Gnade 1x täglich ohne Slot.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Heilige Vollkommenheit', description: 'Göttliche Macht fokussieren kann jetzt 3x verwendet werden. CHA-Wert steigt um 4 (max. 25).' }
    ],
    subclasses: [
      {
        id: 'alten',
        name: 'Schwur der Alten',
        description: 'Beschütze das Licht, die Natur und das Schöne in der Welt vor der Dunkelheit.',
        features: [
          { level: 3, name: 'Zorn der Natur', description: 'Nutze Göttliche Macht fokussieren, um feindliche Kreaturen in 3 m mit geisterhaften Ranken festzusetzen.' },
          { level: 3, name: 'Schwurzauber der Alten', description: 'Du hast Natur- und Pflanzenzauber stets vorbereitet.' },
          { level: 7, name: 'Naturschutz', description: 'Du und befreundete Kreaturen in 3 m haben Resistenz gegen Schaden von Zaubern. Feenzauber und pflanzliche Magie wirken du mit Vorteil.' },
          { level: 15, name: 'Unvergängliche Hüter', description: 'Du kannst nicht in den Tod gezwungen werden, wenn du 0 TP hast (1x pro langer Rast). Alle befreundeten Kreaturen in 9 m erhalten Vorteil auf Rettungswürfe gegen Tod.' },
          { level: 20, name: 'Heiliger Alter', description: 'Du kannst die Gestalt eines mächtigen Elderfey annehmen: Für 1 Stunde erhältst du Flug (9 m), Immunität gegen Verzauberung, und deine Waffenangriffe verursachen zusätzlich 2W8 gleißenden Schaden.' }
        ]
      },
      {
        id: 'hingabe',
        name: 'Schwur der Hingabe',
        description: 'Folge den Pfaden der Gerechtigkeit, Ehre und des Schutzes der Schwachen.',
        features: [
          { level: 3, name: 'Heilige Waffe', description: 'Nutze Göttliche Macht fokussieren, um deine Waffe mit Licht zu erfüllen. Du addierst deinen Charisma-Modifikator auf Angriffswürfe.' },
          { level: 3, name: 'Schwurzauber der Hingabe', description: 'Du hast Schutzzauber stets vorbereitet.' },
          { level: 7, name: 'Göttliche Gesundheit', description: 'Du bist immun gegen Krankheiten. Wenn du Handauflegen nutzt, kannst du Zustände (Vergiftet, Verängstigt, Verblödet) entfernen.' },
          { level: 15, name: 'Reine Seele', description: 'Du hast Resistenz gegen nekrotischen und gleißenden Schaden. Wenn du Rettungswürfe gegen Bezauberung machst, würfelst du mit Vorteil.' },
          { level: 20, name: 'Heilige Vollendung', description: 'Du verwandelst dich für 1 Stunde in eine heilige Gestalt: Deine Rüstungsklasse steigt um 2, du strahlst helles Licht in 9 m aus, und am Beginn jedes Zugs heilst du dir selbst 10 TP.' }
        ]
      },
      {
        id: 'rache',
        name: 'Schwur der Rache',
        description: 'Bestrafe Feinde, die Unrecht tun, mit erbarmungsloser Entschlossenheit.',
        features: [
          { level: 3, name: 'Eid der Feindschaft', description: 'Als Bonusaktion nutzt du Göttliche Macht fokussieren, um Vorteil auf alle Angriffe gegen ein Ziel in 9 m für 1 Minute zu erhalten.' },
          { level: 3, name: 'Schwurzauber der Rache', description: 'Du hast Verfolgungs- und Angriffszauber stets vorbereitet.' },
          { level: 7, name: 'Unerbittliche Verfolgung', description: 'Kreaturen, die vor dir fliehen, können keine Reaktionen nutzen. Deine Bewegungsrate erhöht sich um 3 m, wenn du dich auf ein Ziel mit deinem Eid der Feindschaft zubewegst.' },
          { level: 15, name: 'Seele des Rächers', description: 'Du erhältst Reaktion: Wenn eine Kreatur in 1,5 m dich trifft, kannst du sofort einen Waffenangriff gegen sie ausführen. Du kannst dies einmal pro Zug.' },
          { level: 20, name: 'Avatar der Rache', description: 'Für 1 Stunde wirst du zum Avatar der Vergeltung: Jede Kreatur in 9 m erleidet zu Beginn deines Zugs 10 nekrotischen Schaden. Deine Angriffe ignorieren Resistenzen.' }
        ]
      },
      {
        id: 'ruhm',
        name: 'Schwur des Ruhmes',
        description: 'Strebe nach heroischen Taten, athletischer Perfektion und legendärem Ruhm.',
        features: [
          { level: 3, name: 'Beispielloser Athlet', description: 'Nutze Göttliche Macht fokussieren, um deine Athletik zu steigern (Vorteil auf Athletik/Akrobatik, doppelte Sprungweite).' },
          { level: 3, name: 'Inspirierendes Zerschmettern', description: 'Verteile temporäre TP an Verbündete, nachdem du ein Paladin-Niederstrecken gewirkt hast.' },
          { level: 7, name: 'Aura der Schnelligkeit', description: 'Du und Verbündete in 3 m erhalten +3 m Bewegungsrate. Du kannst als Bonusaktion Spurt verwenden, ohne einen Angriff zu verlieren.' },
          { level: 15, name: 'Glorioser Verteidiger', description: 'Du kannst deine Reaktion nutzen, um einen Verbündeten in 1,5 m vor einem Angriff zu schützen: Verbrauche Göttliche Macht fokussieren, der Angriff trifft dich statt deinen Verbündeten.' },
          { level: 20, name: 'Legendäre Legende', description: 'Du wirst zur lebenden Legende: Für 1 Stunde verdoppelst du deinen Übungsbonus, deine Angriffe zählen als kritische Treffer bei 19-20, und du bist immun gegen Verängstigung und Betäubung.' }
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
      { level: 1, name: 'Erzfeind', description: 'Zeichen des Jägers stets vorbereitet; 1x täglich gratis wirken (ohne Konzentration).' },
      { level: 1, name: 'Waffenmeisterung', description: 'Nutze die Meisterschaftseigenschaften von 2 Waffenarten.' },
      { level: 2, name: 'Geschickte Erkundung', description: 'Expertise in einer deiner Fertigkeiten + 2 zusätzliche Sprachen.' },
      { level: 2, name: 'Kampfstil', description: 'Du erhältst ein Kampfstil-Talent deiner Wahl.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Zusätzlicher Angriff', description: 'Du kannst zweimal angreifen, wenn du in deinem Zug eine Angriffsaktion ausführst.' },
      { level: 6, name: 'Vagabund', description: 'Du kannst nicht auf magische Weise verfolgt oder in deinen Spuren verfolgt werden. Kein Schaden durch Naturgelände.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Expertise', description: 'Wähle eine deiner geübten Fertigkeiten: Dein Übungsbonus wird dafür verdoppelt.' },
      { level: 10, name: 'Unermüdlichkeit', description: 'Du kannst einen Kurzen Halt nehmen, indem du 1 Minute lang rastest, anstatt 1 Stunde.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 13, name: 'Meisterjäger', description: 'Zeichen des Jägers und Fesselnder Schlag sind für dich kostenlos (ohne Slot); du kannst Zeichen auf 3 Ziele gleichzeitig legen.' },
      { level: 14, name: 'Naturzaubermeister', description: 'Du kannst Tiergestalt-Zauber wirken; Waldläuferzauber mit Bezug auf Tiere kosten dich nur halbe Zauberzeit.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Meister der Natur', description: 'Du hast immer einen Angriff mehr mit Zeichen des Jägers; GES/WEI steigen um 4 (max. 25).' }
    ],
    subclasses: [
      {
        id: 'duesterpirscher',
        name: 'Düsterpirscher',
        description: 'Jage deine Feinde aus dem Verborgenen und meistere die Dunkelheit.',
        features: [
          { level: 3, name: 'Grässliche Schläge (Dread Ambusher)', description: 'Erhöhte Bewegungsrate zu Kampfbeginn, fügt beim ersten Treffer 1d8 Zusatzschaden zu und kann Feinde verängstigen.' },
          { level: 3, name: 'Schattensicht (Umbral Sight)', description: 'Du erhältst Dunkelsicht (+18 m) und bist für Kreaturen, die im Dunkeln auf Dunkelsicht angewiesen sind, unsichtbar.' },
          { level: 7, name: 'Eisener Sinn', description: 'Du kannst unsichtbare und verborgene Kreaturen in 9 m wahrnehmen. Du kannst diese Kreaturen angreifen ohne Nachteil.' },
          { level: 11, name: 'Meisterlicher Hinterhalt', description: 'Dein Grässliche-Schläge-Schaden steigt auf 2W8. Du kannst nach einem Hinterhalt-Angriff eine Kreatur für 1 Runde mit Furcht erfüllen (WEI-Rettungswurf, SG 8 + PB + WEI-Mod).' },
          { level: 15, name: 'Schatten-Stalker', description: 'Du kannst dich in Dunkelheit als Bonusaktion verstecken, auch wenn du direkt beobachtet wirst. In Dunkelheit hast du Vorteil auf Initiative-Würfe.' }
        ]
      },
      {
        id: 'feenwanderer',
        name: 'Feenwanderer',
        description: 'Nutze Heiterkeit, Zorn und Magie aus den feuchten Senken der Feenwildnis.',
        features: [
          { level: 3, name: 'Außerweltlicher Glanz', description: 'Addiere deinen Weisheitsmodifikator auf alle Charismawürfe und erhalte Übung in einer sozialen Fertigkeit.' },
          { level: 3, name: 'Grässliche Schläge', description: 'Waffenschläge verursachen zusätzlich 1d4 psychischen Schaden (einmal pro Zug pro Kreatur).' },
          { level: 7, name: 'Feenzaubermeister', description: 'Du erlernst Nebelschritt und kannst ihn 1x täglich ohne Slot wirken. Zudem hast du Resistenz gegen Psychoschaden.' },
          { level: 11, name: 'Feenursprung', description: 'Dein psychischer Schaden steigt auf 1W6 pro Treffer. Du kannst als Bonusaktion Unsichtbarkeit (wie Feenzauber) aktivieren und dich in der nächsten Runde überraschend enthüllen für Vorteil auf deinen Angriff.' },
          { level: 15, name: 'Meister der Feenwelt', description: 'Du kannst Kreaturen in 9 m bezaubern (CHA-Rettungswurf, SG 8 + PB + WEI-Mod). Bezauberte Kreaturen sehen dich als treuen Freund für 1 Stunde (1x pro langer Rast).' }
        ]
      },
      {
        id: 'tier',
        name: 'Herr der Tiere',
        description: 'Schmiede eine tiefe magische Bindung zu einem Urtier der Wildnis.',
        features: [
          { level: 3, name: 'Urbegleiter (Primal Companion)', description: 'Rufe ein Urtier (Land, Wasser oder Luft) herbei, das mit dir kämpft und auf Befehl angreift.' },
          { level: 7, name: 'Außergewöhnlicher Gefährte', description: 'Dein Urbegleiter erhält einen Trefferbonus in Höhe deines Übungsbonus und sein Schaden steigt auf deinen Kampfstil-Bonus. Es wird nicht aufgelöst, wenn du bewusstlos wirst.' },
          { level: 11, name: 'Bestienstärke', description: 'Dein Urbegleiter kann jetzt zweimal pro Zug angreifen. Seine Trefferpunkte steigen auf 5 × deine Waldläuferstufe.' },
          { level: 15, name: 'Tierische Verbundenheit', description: 'Du kannst durch die Augen und Ohren deines Begleiters wahrnehmen (Bonusaktion). Dein Begleiter hat Resistenz gegen alle nichtmagischen Schadensarten.' }
        ]
      },
      {
        id: 'jaeger',
        name: 'Jäger',
        description: 'Schütze die Natur mit kriegerischer Vielseitigkeit gegen feindliche Horden.',
        features: [
          { level: 3, name: 'Beute des Jägers', description: 'Wähle nach Rasten: Kolosstöter (Zusatzschaden bei verletzten Gegnern) oder Hordenbrecher (freier Angriffswurf gegen zweiten Feind in 1,5 m).' },
          { level: 3, name: 'Jägerkunde', description: 'Bei Zeichen des Jägers erfährst du sofort die Schadensresistenzen und Immunitäten des Ziels.' },
          { level: 7, name: 'Verteidigungstaktiken', description: 'Wähle eine Option: Hordentöter (Angriffe gegen Schwärme haben Vorteil) oder Stählernen Willen (Vorteil auf Rettungswürfe gegen Verängstigung und Paralyse).' },
          { level: 11, name: 'Überlegener Jäger', description: 'Dein Kolosstöter-Schaden steigt auf 2W8. Hordenbrecher erlaubt jetzt einen zusätzlichen Bonus auf den Angriffswurf.' },
          { level: 15, name: 'Unsterbliches Fleisch', description: 'Du kannst 1x pro kurzer Rast auf 0 TP sinken und dich sofort mit WEI-Mod TP + Waldläuferstufe heilen (statt zu fallen). Zudem hast du Resistenz gegen nicht-magischen Schaden.' }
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
    weaponProficiencies: ['Einfache Waffen', 'Kriegswaffen mit der Eigenschaft Finesse oder Leicht'],
    isSpellcaster: false,
    skillChoices: {
      count: 4,
      options: ['acrobatics', 'athletics', 'deception', 'insight', 'intimidation', 'investigation', 'perception', 'persuasion', 'sleight_of_hand', 'stealth']
    },
    features: [
      { level: 1, name: 'Hinterhältiger Angriff', description: 'Einmal pro Zug +1W6 Schaden (skaliert) wenn du im Vorteil bist oder ein Verbündeter in 1,5 m am Ziel steht.' },
      { level: 1, name: 'Expertise', description: 'Wähle zwei deiner Fertigkeiten: Dein Übungsbonus wird dafür verdoppelt. Weitere 2 auf Stufe 6.' },
      { level: 1, name: 'Diebessprache', description: 'Du beherrschst die Diebessprache und eine weitere Sprache deiner Wahl.' },
      { level: 1, name: 'Waffenmeisterung', description: 'Nutze die Meisterschaftseigenschaften von 2 Waffenarten.' },
      { level: 2, name: 'Raffinierte Aktion', description: 'Bonusaktion jede Runde für Spurt, Rückzug oder Verstecken.' },
      { level: 3, name: 'Zielsicher', description: 'Als Bonusaktion: Vorteil auf nächsten Angriff wenn du dich in diesem Zug nicht bewegst.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Raffinierte Raffinement', description: 'Du kannst als Bonusaktion eine Angriff ausführen, wenn du Raffinierte Aktion nutzt.' },
      { level: 7, name: 'Entrinnen', description: 'Du nimmst keinen Schaden bei GES-Rettungswürfen, die du bestehst; halben Schaden bei Fehlschlag.' },
      { level: 7, name: 'Verlässliches Talent', description: 'Wenn du mit einer Fertigkeit, in der du geübt bist, eine 9 oder weniger würfelst, gilt die Rolle als 10.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 10, name: 'Raffiniertes Verstand', description: 'Du kannst auf einen weiteren Rettungswurf deine Raffinierte Aktion anwenden.' },
      { level: 11, name: 'Clevere Aktionen', description: 'Raffinierte Aktion umfasst jetzt auch: Taschen schneiden, Schlösser öffnen, Fallen entschärfen.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 14, name: 'Blind-Gespür', description: 'Du kannst dich in deiner Umgebung auch blind orientieren (Blindsicht 3 m).' },
      { level: 15, name: 'Entschlüpfender Geist', description: 'Wenn du einen Gedankenkontroll-Effekt bekommst, bist du automatisch frei am Ende deines nächsten Zugs.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 18, name: 'Schwer zu fassen', description: 'Angreifer haben keinen Vorteil auf Angriffe gegen dich.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Schurkisches Meisterstück', description: 'Wenn du die Initiative auswürfelst, erhältst du 4 Raffinierte-Aktion-Nutzungen und Hinterhältiger Angriff skaliert um 1W6.' }
    ],
    subclasses: [
      {
        id: 'arkaner_betrueger',
        name: 'Arkaner Betrüger',
        description: 'Kombiniere schurkische Fingerfertigkeit mit arkanen Illusions- und Verzauberungszaubern.',
        features: [
          { level: 3, name: 'Zauberwirken', description: 'Du erlernst Magier-Zauber (vor allem Verzauberung/Illusion, Intelligenz).' },
          { level: 3, name: 'Magierhand-Kniff', description: 'Steuere eine unsichtbare Magierhand als Bonusaktion, um Schlösser zu knacken oder Gegenstände zu stehlen.' },
          { level: 9, name: 'Magisches Gespür', description: 'Du kannst Magie um dich herum erspüren (wie Magischen Sinn). Einmal täglich ohne Slot. Du lernst einen weiteren Zauber.' },
          { level: 13, name: 'Vielseitiger Zauberwirker', description: 'Du kannst jetzt Zauber des 4. Grades wirken. Wenn du einen Zaubertrick wirkst, kann der nächste Schurkische-Angriff zusätzlich 2W6 psychischen Schaden verursachen.' },
          { level: 17, name: 'Zauberspiel-Meister', description: 'Du kannst einmal täglich Gedankenkontrolle wirken (ohne Slot). Deine Zauberei-Angriffe verursachen kritische Treffer bei einem Ergebnis von 19 oder 20.' }
        ]
      },
      {
        id: 'assassine',
        name: 'Assassine',
        description: 'Eliminiere deine Feinde mit tödlicher Präzision, Verkleidungen und tödlichen Giften.',
        features: [
          { level: 3, name: 'Assassinenwerkzeug', description: 'Du erhältst Übung mit der Giftmischerausrüstung und Verkleidungsausrüstung.' },
          { level: 3, name: 'Attentat (Assassinate)', description: 'Vorteil auf Initiative; erhöhter Schaden gegen Kreaturen, die im Kampf noch nicht am Zug waren.' },
          { level: 9, name: 'Infiltrations-Expertise', description: 'Du kannst in 7 Tagen eine perfekte Identität für eine andere Person erstellen (Papiere, Aussehen, Manieren). Das Duplikat hält einem magischen Identitätszauber stand.' },
          { level: 13, name: 'Todesanschlag', description: 'Wenn du das Attentat-Feature nutzt, wird der kritische Schadenswürfel verdreifacht (statt verdoppelt). Einmal pro kurzer Rast.' },
          { level: 17, name: 'Meuchelmörder', description: 'Du kannst einmal pro langer Rast einen Todesschlag versuchen: Wenn ein Ziel unter 25 % seiner maximalen TP hat, muss es einen KON-Rettungswurf bestehen (SG 20) oder stirbt sofort.' }
        ]
      },
      {
        id: 'dieb',
        name: 'Dieb',
        description: 'Perfektioniere Infiltration, Klettern und das rasche Einsetzen von Werkzeugen und Gegenständen.',
        features: [
          { level: 3, name: 'Flinke Finger', description: 'Bonusaktion zum Nutzen von Diebeswerkzeugen, Entschärfen von Fallen, Knacken von Schlössern oder Verwenden von Gegenständen.' },
          { level: 3, name: 'Kletteraffe', description: 'Klettern mit voller Geschwindigkeit und erhöhte Sprungweite.' },
          { level: 9, name: 'Überlegener Dieb', description: 'Mit Flinken Fingern kannst du jetzt magische Gegenstände aktivieren, imitieren oder deaktivieren. Du kannst Verkleidungsausrüstung in 1 Minute anlegen (statt 10).' },
          { level: 13, name: 'Meisterlicher Einbrecher', description: 'Du kannst durch enge Spalten (ab 5 cm) kriehen. Du brauchst kein Werkzeug, um einfache Schlösser zu öffnen. Dein Bonus auf Initiative-Würfe entspricht deinem Übungsbonus.' },
          { level: 17, name: 'Dieb des Schicksals', description: 'Einmal pro kurzer Rast: Wenn dich ein Angriff trifft oder du einen Rettungswurf nicht bestehst, kannst du als Reaktion diesen Angriff oder Wurf für wirkungslos erklären.' }
        ]
      },
      {
        id: 'seelenmesser',
        name: 'Seelenmesser',
        description: 'Schneide deine Feinde mit manifestierten psychischen Klingen und psionischer Macht.',
        features: [
          { level: 3, name: 'Psychische Klingen', description: 'Beschwöre energetische Wurfmesser (Hauptangriff 1d6, Bonusangriff 1d4 psychischer Schaden).' },
          { level: 3, name: 'Psionische Kraft', description: 'Nutze Psi-Energie-Würfel für Fertigkeiten und telepathische Kommunikation.' },
          { level: 9, name: 'Seelenklinge', description: 'Deine Psychischen Klingen verursachen jetzt 2W6 (Hauptangriff) und 1W6 (Bonusangriff) psychischen Schaden. Einmal pro Runde kannst du mit einer Klinge ein Ziel bezaubern (INT-Rettungswurf, SG 8 + PB + INT-Mod).' },
          { level: 13, name: 'Geistesprojektion', description: 'Du kannst eine Geisteskopie von dir erschaffen, die sich bis zu 9 m entfernen kann und durch deine Augen sieht. Einmal pro langer Rast, hält 1 Minute.' },
          { level: 17, name: 'Psionische Klinge der Seele', description: 'Deine Klingen können jetzt durch Rüstungen hindurchgehen (ignoriere 5 Punkte Rüstungsbonus). Beim Töten einer Kreatur erhältst du 1 Psi-Energie-Würfel zurück.' }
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
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'cha',
    skillChoices: {
      count: 2,
      options: ['arcana', 'deception', 'insight', 'intimidation', 'persuasion', 'religion']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Zaubererzauber wirken. Basiert auf Charisma.' },
      { level: 1, name: 'Intuitive Zauberei', description: 'Als Bonusaktion für 1 Min: Rettungswurf-SG +1 und Vorteil auf Zauberwürfe.' },
      { level: 2, name: 'Quelle der Magie', description: 'Zaubereipunkte (Zaubererstufe). Nutze sie für Zauberslots oder Metamagie.' },
      { level: 2, name: 'Metamagie', description: 'Wähle 2 Metamagie-Optionen (z.B. Beschleunigter Zauber, Subtiler Zauber, Doppelzauber).' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Verbesserter Intuitive Zauberei', description: 'Intuitive Zauberei kann jetzt 2x pro langer Rast genutzt werden.' },
      { level: 6, name: 'Unterklassenmerkmal', description: 'Du erhältst ein weiteres Merkmal deiner Zauberer-Unterklasse.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 10, name: 'Metamagie II', description: 'Wähle 2 weitere Metamagie-Optionen.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 14, name: 'Unterklassenmerkmal', description: 'Du erhältst ein weiteres Merkmal deiner Zauberer-Unterklasse.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 17, name: 'Metamagie III', description: 'Wähle 2 weitere Metamagie-Optionen.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Zauberer-Apotheose', description: 'Wähle eine deiner Unterklassen-Merkmale. Dessen Effekte werden verdoppelt oder verbessert. CHA steigt um 4 (max. 25).' }
    ],
    subclasses: [
      {
        id: 'aberrant',
        name: 'Aberrante Zauberei',
        description: 'Bediene dich fremdartiger, psionischer Tentakelmagie und telepathischer Kräfte.',
        features: [
          { level: 3, name: 'Telepathische Sprache', description: 'Als Bonusaktion erstellst du eine telepathische Verbindung zu einer Kreatur in 9 m.' },
          { level: 3, name: 'Psionische Zauber', description: 'Du hast Zauber wie Dissonante Flüstertöne und Detektieren von Gedanken stets vorbereitet.' },
          { level: 6, name: 'Tentakel des Fernen Reiches', description: 'Wenn du einen psychischen Zauber wirkst, erscheinen kurz okkulte Tentakel um dich: Kreaturen in 3 m müssen STR-Rettungswurf bestehen oder werden 3 m zu dir gezogen.' },
          { level: 14, name: 'Gestaltwandler', description: 'Du kannst dein Äußeres anpassen (wie Verwandlung in Humanoid), solange du konzentrierst. Einmal täglich ohne Slot; CHA-basiert.' },
          { level: 18, name: 'Aberrante Apotheose', description: 'Einmal täglich für 10 Minuten: Deine Tentakel-Fähigkeit trifft automatisch. Dein Gesicht verändert sich zu einem Ausblick des Fernen Reiches, was Angst verbreitet (WEI-Rettungswurf gegen Verängstigung).' }
        ]
      },
      {
        id: 'drache',
        name: 'Drakonische Zauberei',
        description: 'Trage das Erbe der Drachen in dir für erhöhten Schutz und elementare Macht.',
        features: [
          { level: 3, name: 'Drakonische Widerstandskraft', description: 'Deine Rüstungsklasse ohne Rüstung beträgt 10 + DEX-Mod + CHA-Mod. Dein HP-Maximum steigt um 3 und um +1 pro Folgestufe.' },
          { level: 3, name: 'Drakonische Zauber', description: 'Du hast Zauber wie Schild und Sengender Strahl stets vorbereitet.' },
          { level: 6, name: 'Drachenflügel', description: 'Als Bonusaktion manifestierst du für 1 Stunde Flügel aus deinem Drachenerbe: Flugbewegung 18 m. 1x pro langer Rast. Du erhältst Resistenz gegen den Schadenstyp deines Drachenahn.' },
          { level: 14, name: 'Elementare Affinität', description: 'Wenn du einen Zauber wirkst, der den Schadenstyp deines Drachenahn verursacht, kannst du einen Zaubereipunkt ausgeben, um deinen CHA-Mod zum Schaden zu addieren.' },
          { level: 18, name: 'Drakonische Inkarnation', description: 'Einmal pro langer Rast, für 1 Minute: Du kannst fliegen (18 m), dein Atemschaden-Angriff (1x pro Zug) verursacht 10W10 des Schadenstyps deines Drachenahn (KON-Rettungswurf).' }
        ]
      },
      {
        id: 'uhrwerk',
        name: 'Uhrwerk-Zauberei',
        description: 'Verbinde dich mit der Ebene der absoluten Ordnung, um Chaos auszugleichen.',
        features: [
          { level: 3, name: 'Gleichgewicht wiederherstellen', description: 'Als Reaktion neutralisierst du Vorteil oder Nachteil bei einer Kreatur in 18 m.' },
          { level: 3, name: 'Uhrwerkzauber', description: 'Du hast Schutz- und Ordnungszauber stets vorbereitet.' },
          { level: 6, name: 'Uhrwerk-Schutzschild', description: 'Als Reaktion, wenn eine Kreatur in 18 m einen Angriff gegen dich oder einen Verbündeten macht: Addiere deinen CHA-Mod auf die Rüstungsklasse des Ziels bis zum Ende des Angriffs.' },
          { level: 14, name: 'Ordnungsaura', description: 'Du strahlst eine Aura von Vorhersagbarkeit aus: Alle Rettungswürfe in 9 m können wiederholt werden (du und Verbündete). Chaotische Zauber in dieser Zone werden um 1 Runde verzögert.' },
          { level: 18, name: 'Uhrwerk-Apotheose', description: 'Du kannst einmal täglich eine Schutzzone (9 m Radius) für 1 Stunde aktivieren: Keine Kreatur in der Zone kann Vorteil oder Nachteil erhalten (außer durch deine Entscheidung).' }
        ]
      },
      {
        id: 'wilde_magie',
        name: 'Wilde-Magie-Zauberei',
        description: 'Nutze das absolute Chaos der Magie für Wogen unberechenbarer Mächte.',
        features: [
          { level: 3, name: 'Woge der Wilden Magie', description: 'Beim Wirken von Zaubererzauben besteht eine Chance auf eine ungezähmte magische Woge.' },
          { level: 3, name: 'Flut des Chaos (Tides of Chaos)', description: 'Erhalte Vorteil auf einen Wurf deiner Wahl. Regeneriert sich durch Woge Wilder Magie.' },
          { level: 6, name: 'Glücksmagnet', description: 'Wenn du eine Woge der Wilden Magie auslöst, erhältst du 1 Zaubereipunkt zurück. Du kannst Wogen nun bewusst auslösen (Bonusaktion, 1x pro Rast).' },
          { level: 14, name: 'Kontrollierte Wogen', description: 'Du kannst den W100-Würfelwurf für Woge der Wilden Magie um ±10 modifizieren. Wenn die Woge einen nachteiligen Effekt hat, erhältst du 3 Zaubereipunkte zurück.' },
          { level: 18, name: 'Woge des Chaosmeisteres', description: 'Du kannst einmal täglich eine „Wilde Woge" erzwingen, die du selbst kontrollierst (Wähle den Effekt). Alle Wogen haben 50 % Chance, doppelte Wirkung zu haben.' }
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
      { level: 1, name: 'Paktmagie', description: 'Hexenmeisterzauber wirken. Slots regenerieren sich bei kurzen Rasten und haben stets den maximalen Grad.' },
      { level: 1, name: 'Schauerliche Anrufungen', description: 'Wähle 1 Anrufung (okkulte Segnungen). Weitere bei höheren Stufen.' },
      { level: 2, name: 'Magische Raffinesse', description: '1-Minuten-Ritual: Erhalte die Hälfte der verbrauchten Zauberplätze zurück (1x pro langer Rast).' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Mystische Halbhaltung', description: 'Du kannst auch 3. Grad-Zauber als Paktmagie wirken.' },
      { level: 7, name: 'Zweiter Pakt', description: 'Schließe einen zweiten Pakt: Erhalte Fertigkeits-Übung oder eine zusätzliche Anrufung.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 9, name: 'Höherer Pakt', description: 'Paktmagie skaliert auf 5. Grad.' },
      { level: 11, name: 'Mystische Arkana', description: 'Du erlernst einen Zauber des 6. Grades, den du einmal täglich ohne Slot wirken kannst.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 13, name: 'Mystische Arkana II', description: 'Du erlernst einen Zauber des 7. Grades, den du einmal täglich ohne Slot wirken kannst.' },
      { level: 15, name: 'Mystische Arkana III', description: 'Du erlernst einen Zauber des 8. Grades, den du einmal täglich ohne Slot wirken kannst.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 17, name: 'Mystische Arkana IV', description: 'Du erlernst einen Zauber des 9. Grades, den du einmal täglich ohne Slot wirken kannst.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Schutzherr-Apotheose', description: 'Du beherrschst die volle Macht deines Schutzherrn: CHA +4 (max. 25); alle Mystische-Arkana-Zauber täglich 2x nutzbar.' }
    ],
    subclasses: [
      {
        id: 'erzfee',
        name: 'Erzfee-Schutzherr',
        description: 'Schließe einen Pakt mit Feenwesen für Teleportation, Täuschungen und Naturzauber.',
        features: [
          { level: 3, name: 'Schritte der Feenwesen (Fey Step)', description: 'Nutze Nebelschritt (Teleportation 9 m) als Bonusaktion CHA-Mod-mal pro lange Rast.' },
          { level: 3, name: 'Erzfee-Zauber', description: 'Du hast Feenwildnis-Zauber stets vorbereitet.' },
          { level: 6, name: 'Bezaubernde Präsenz', description: 'Als Bonusaktion kannst du Kreaturen in 9 m bezaubern (CHA-Rettungswurf, SG 8 + PB + CHA-Mod). Bezauberte Kreaturen sind freundlich gesonnen. 1x pro kurzer Rast.' },
          { level: 10, name: 'Herz der Feenwildnis', description: 'Du erhältst Resistenz gegen psychischen Schaden und bist immun gegen Bezauberungs-Effekte. Wenn du bezaubert wirst, kannst du diese Runde trotzdem normal handeln.' },
          { level: 14, name: 'Portale der Feenwildnis', description: 'Einmal täglich: Du öffnest ein Portal in die Feenwildnis (1 Minute). Verbündete können hindurchgehen und an einem sichtbaren Ort in 90 m erscheinen. Du und deine Verbündeten regenerieren alle Paktmagie-Slots.' }
        ]
      },
      {
        id: 'celestisch',
        name: 'Celestischer Schutzherr',
        description: 'Binde dich an himmlische Wesenheiten, um heilendes Licht zu wirken.',
        features: [
          { level: 3, name: 'Heilendes Licht (Healing Light)', description: 'Ein W6-Heilungs-Pool (Hexenmeisterstufe + 1) für Heilung als Bonusaktion.' },
          { level: 3, name: 'Celestische Zauber', description: 'Du hast Licht- und Heilzauber stets vorbereitet.' },
          { level: 6, name: 'Himmliche Widerstandskraft', description: 'Du erhältst Resistenz gegen Feuerschaden und Immunität gegen die Zustände Verängstigt und Bezaubert. Wenn dein Heilendes Licht auf Maximum würfelt, erhältst du 1W6 temporäre TP.' },
          { level: 10, name: 'Schutz des Himmels', description: 'Als Reaktion: Wenn eine Kreatur in 9 m auf 0 TP sinken würde, kannst du 5 Heilendes-Licht-Würfel ausgeben, um sie vor dem Fallen zu bewahren.' },
          { level: 14, name: 'Himmlicher Körper', description: 'Wenn du die Initiative auswürfelst, regenerierst du CHA-Mod temporäre TP und stellst einen Heilendes-Licht-Würfel wieder her. Du hast permanent Licht (Radius 9 m), das du unterdrücken kannst.' }
        ]
      },
      {
        id: 'unhold',
        name: 'Unhold-Schutzherr',
        description: 'Rufe finstere Mächte an, um Feinde zu besiegen und temporäre TP zu rauben.',
        features: [
          { level: 3, name: 'Segen des Dunklen Meisters', description: 'Erhalte temporäre TP beim Besiegen eines Gegners (Charisma-Mod + Hexenmeisterstufe).' },
          { level: 3, name: 'Unhold-Zauber', description: 'Du hast Angriffs- und Feuerzauber stets vorbereitet.' },
          { level: 6, name: 'Diener des Dunklen Meisters', description: 'Du kannst einen untoten oder teuflischen Diener beschwören (als Familiar), der in Kämpfen kämpft und Befehle ausführt. Der Diener skaliert mit deiner Stufe.' },
          { level: 10, name: 'Feuerteuflischer Schleier', description: 'Du erhältst Immunität gegen Feuerschaden und Resistenz gegen Giftschaden. Als Reaktion kannst du einem Angreifer 2W10 Feuerschaden zufügen.' },
          { level: 14, name: 'Wille des Unholdes', description: 'Einmal täglich: Du verleihst dir und bis zu 5 Verbündeten in 9 m für 1 Minute Immunität gegen Feuer- und Giftschaden sowie gegen Verängstigung.' }
        ]
      },
      {
        id: 'alter',
        name: 'Großer-Alter-Schutzherr',
        description: 'Schöpfe okkultes Wissen aus dem Fernen Reich und manipuliere den Verstand.',
        features: [
          { level: 3, name: 'Erwachter Geist (Awakened Mind)', description: 'Du kannst telepathisch mit einer Kreatur in 9 m communizieren.' },
          { level: 3, name: 'Psychische Zauber', description: 'Ändere Zauberschaden in Psychoschaden; keine verbalen Komponenten für Illusions-/Verzauberungszauber.' },
          { level: 6, name: 'Okkultistisches Gespür', description: 'Du kannst Gedanken lesen (wie Detektieren von Gedanken) ohne Slot 1x täglich. Du erhältst Resistenz gegen psychischen Schaden und Immunität gegen Telepath-Magie.' },
          { level: 10, name: 'Außersinnliches Bewusstsein', description: 'Deine Telepathische Sprache-Reichweite steigt auf 90 m und du kannst mit mehreren Kreaturen gleichzeitig sprechen. Du hast Vorteil auf WEI-Würfe gegen Bezauberungs- und Angsteffekte.' },
          { level: 14, name: 'Flüsterer der Leere', description: 'Du kannst einmal täglich einen Gedankenausbruch entfesseln (6 m Radius, psychischer Schaden 8W10, INT-Rettungswurf zur Hälfte). Bei Fehlschlag sind Betroffene 1 Runde lang betäubt.' }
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
    weaponProficiencies: ['Einfache Waffen'],
    isSpellcaster: true,
    spellcastingAbility: 'int',
    skillChoices: {
      count: 2,
      options: ['arcana', 'history', 'insight', 'investigation', 'medicine', 'nature', 'religion', 'survival']
    },
    features: [
      { level: 1, name: 'Zauberwirken', description: 'Du kannst Magierzauber wirken. Basiert auf Intelligenz.' },
      { level: 1, name: 'Ritual-Adept', description: 'Du kannst jeden Magierzauber in deinem Zauberbuch als Ritual wirken, wenn er dieses Tag besitzt.' },
      { level: 1, name: 'Arkane Erholung', description: 'Bei kurzer Rast: Stelle Zauberslots in Höhe der halben Magierstufe (aufgerundet) wieder her.' },
      { level: 2, name: 'Gelehrter', description: 'Wähle eine deiner geübten Fertigkeiten: Du erhältst Expertise dafür.' },
      { level: 4, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 5, name: 'Denkendenhaftes Gedächtnis', description: 'Du kannst einen Zauber einmal täglich frei erinnern und ohne Slot nachschlagen.' },
      { level: 6, name: 'Unterklassenmerkmal', description: 'Du erhältst ein weiteres Merkmal deiner Magier-Unterklasse.' },
      { level: 8, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 10, name: 'Unterklassenmerkmal', description: 'Du erhältst ein weiteres Merkmal deiner Magier-Unterklasse.' },
      { level: 12, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 14, name: 'Unterklassenmerkmal', description: 'Du erhältst ein weiteres Merkmal deiner Magier-Unterklasse.' },
      { level: 16, name: 'Attributswerterhöhung', description: 'Erhöhe einen Attributswert um 2 oder zwei Werte um je 1 (max. 20), oder wähle ein anderes Talent.' },
      { level: 18, name: 'Begabter Magielehrer', description: 'Du kannst deinen Zauberbuch-Zauber schnell transkribieren: Nur 1 GM pro Grad.' },
      { level: 19, name: 'Epische Gabe', description: 'Du erhältst ein Epische-Gabe-Talent oder ein anderes Talent, für das du qualifiziert bist.' },
      { level: 20, name: 'Meistermagier', description: 'Du kannst 5. Grad oder niedrigere Magierzauber ohne Slot wirken (1x pro langer Rast). INT steigt um 4 (max. 25).' }
    ],
    subclasses: [
      {
        id: 'abwehr',
        name: 'Bannmagier',
        description: 'Optimiere deine Schutzzauber, um Schaden abzufangen und deine Verbündeten zu retten.',
        features: [
          { level: 3, name: 'Arkaner Schutz (Arcane Ward)', description: 'Erzeuge einen magischen Schutzschild, der Schaden absorbiert, wenn du einen Bannzauber wirkst.' },
          { level: 3, name: 'Gelehrter der Bannmagie', description: 'Bannzauber abzuschreiben kostet dich nur die Hälfte an Gold und Zeit.' },
          { level: 6, name: 'Schützende Schirmung', description: 'Als Reaktion: Wenn eine Kreatur in 9 m einen Rettungswurf macht, kannst du deinen Arkanen Schutz-Schild aktivieren und ihr einen Bonus von +1W8 auf den Wurf gewähren.' },
          { level: 10, name: 'Verbesserter Schutz', description: 'Dein Arkaner Schutz regeneriert sich, wenn du einen Bannzauber des 1. Grades oder höher wirkst. Sein Maximum beträgt jetzt 2× deine Magiersstufe.' },
          { level: 14, name: 'Arkane Meisterrüstung', description: 'Du kannst einen permanenten arkanen Schutzschild erschaffen, der wie eine magische schwere Rüstung wirkt (AC 18, ohne Nachteil). Einmal täglich kannst du den Schutz auf einen Verbündeten übertragen (1 Stunde).' }
        ]
      },
      {
        id: 'hervorrufung',
        name: 'Hervorrufer',
        description: 'Lenke zerstörerische Flächenzauber präzise um deine Freunde herum.',
        features: [
          { level: 3, name: 'Zauber formen (Sculpt Spells)', description: 'Erstelle sichere Zonen für Verbündete in deinen Flächenzaubern (z.B. Feuerball).' },
          { level: 3, name: 'Gelehrter der Hervorrufungsmagie', description: 'Hervorrufungszauber abzuschreiben kostet dich nur die Hälfte.' },
          { level: 6, name: 'Potente Zauberei', description: 'Füge deinen INT-Modifikator zum Schaden von Magier-Zaubertricks hinzu (einmal pro Zug).' },
          { level: 10, name: 'Empowered Evocation', description: 'Du kannst einmal pro Runde einen Zaubereipunkt ausgeben: Dein nächster Hervorrufungszauber ignoriert Resistenzen (nicht Immunitäten) des Ziels.' },
          { level: 14, name: 'Überwältigende Hervorrufung', description: 'Einmal pro langer Rast: Dein nächster Hervorrufungszauber des 5. Grades oder höher wird automatisch mit maximalen Schadenwürfeln gewirkt.' }
        ]
      },
      {
        id: 'illusion',
        name: 'Illusionist',
        description: 'Täusche die Sinne deiner Feinde mit geräuschlosen und reichweitenstarken Illusionen.',
        features: [
          { level: 3, name: 'Verbesserte Illusionen', description: 'Illusionszauber benötigen keine verbalen Komponenten und haben +18 m Reichweite.' },
          { level: 3, name: 'Gelehrter der Illusionsmagie', description: 'Illusionszauber abzuschreiben kostet dich nur die Hälfte.' },
          { level: 6, name: 'Formloser Gestalter', description: 'Du kannst eine bestehende Illusion als Bonusaktion verändern. Du kannst Illusionen erschaffen, die für alle Sinne wahrnehmbar sind (nicht nur Sicht).' },
          { level: 10, name: 'Illusorische Realität', description: 'Nach dem Wirken eines Illusionszaubers des 1. Grades oder höher kannst du ein Objekt der Illusion für 1 Minute real machen. Das Objekt kann Schaden anrichten oder tragen.' },
          { level: 14, name: 'Illusionsmeister', description: 'Du kannst Illusionszauber ohne Konzentration wirken (einmal pro langer Rast). Wenn ein Illusionszauber endet, hinterlässt er ein Nachglühen-Phantom für 1 Runde.' }
        ]
      },
      {
        id: 'erkenntnis',
        name: 'Seher',
        description: 'Blicke in die Zukunft und setze Omen-Würfe ein, um das Schicksal zu beherrschen.',
        features: [
          { level: 3, name: 'Omen (Portent)', description: 'Erwürfle nach langen Rasten zwei W20-Omen-Würfel, um Würfe am Tag zu ersetzen.' },
          { level: 3, name: 'Gelehrter der Erkenntnismagie', description: 'Erkenntniszauber abzuschreiben kostet dich nur die Hälfte.' },
          { level: 6, name: 'Experte-Prognose', description: 'Du erhältst nun 3 Omen-Würfel (statt 2) nach langer Rast. Du kannst einen Omen-Würfel ausgeben, um gegen Täuschungs- oder Überraschungseffekte immun zu sein.' },
          { level: 10, name: 'Dritter Blick', description: 'Du erhältst eine unbegrenzte Anwendung von Detektieren von Gedanken (als rituelle Handlung). Du siehst 1 Runde in die Zukunft (PJ-Auge-Fähigkeit, 1 Minute Konzentration).' },
          { level: 14, name: 'Großes Omen', description: 'Du erhältst nun 4 Omen-Würfel. Einmal täglich kannst du ein Ereignis sehen, das in den nächsten 24 Stunden eintreffen wird (narrativer Hinweis nach SL-Ermessen).' }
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
    featId: 'skilled',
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
    featId: 'magic_initiate',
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
    featId: 'tough',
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
    featId: 'healer',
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
    featId: 'lucky',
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
    featId: 'crafter',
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
    featId: 'alert',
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
    featId: 'lucky',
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
    featId: 'skilled',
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
    featId: 'skilled',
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
    featId: 'tavern_brawler',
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
    featId: 'savage_attacker',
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
    featId: 'musician',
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
    featId: 'alert',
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
    featId: 'magic_initiate',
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
    featId: 'magic_initiate',
    eligibleStats: ['con', 'int', 'wis'],
    skills: ['arcana', 'history'],
    featName: 'Eingeweihter der Magie (Magier - Magic Initiate)',
    featDesc: 'Du erlernst zwei Cantrips (Zaubertrickstufe 0) deiner Wahl aus der Magier-Zauberliste sowie einen Zauber des 1. Grads.',
    description: 'Du hast dein Leben dem Studium von Büchern, Bibliotheken und altem, verborgenem Wissen gewidmet.',
    isDefault: true
  }
];

const DEFAULT_SPELLS = [
  { id: 'aberration_herbeirufen', name: 'Aberration herbeirufen', level: 4, school: 'Beschwörung', page: 239, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein eingelegtes Tentakel und\n\nein Augapfel in einer Phiole mit Platinintarsie im\nWert von mindestens 400 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst eine geisterhafte Aberration herbei. Sie\nin einem freien Bereich in Reichweite, den du sehen kannst,\nund verwendet den Wertekasten einer\nAberration. Wenn du den Zauber wii\nBetrachter, Gedankenschinder oder Slaad          Die Kreatur\nsieht aus wie eine Aberration dieser Art. Einige Details\nim Wertekasten werden dadurch bestimmt. Die Kreatur\nverschwindet, wenn ihre Trefferpunkte auf O sinken oder\ndeı ;auber endet.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nSTÄ\nist direkt nach dir am Zug.   Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades:\nden Zauberplatzgrad als Zaubergrad im Wertekasten.", classes: ["warlock"], isDefault: true },
  { id: 'ablenkung', name: 'Ablenkung', level: 5, school: 'Illusion', page: 239, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: S | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu wirst unsichtbar, und gleichzeitig erscheint in deinem\nBereich ein illusionärer Doppelgänger von dir. Dieser\nbleibt für die Wirkungsdauer bestehen, doch deine\nUnsichtbarkeit endet, sobald du einen Angriffswurf\nausführst, Schaden bewirkst oder einen Zauber wirkst\nAls magische Aktion kannst du deinen illusionä\nDoppelgänger bis zu deiner doppelten Bewegungs\nbewegen und ihn gestikulieren, sprechen und auf ei\nbeliebige Art handeln lassen. Er ist immateriell und\nunverwundbar.\nDu kannst durch seine Augen sehen und durch seine\nOhren hören, als befändest du dich am selben Ort.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'aetherische_gestalten', name: 'Ätherische Gestalten', level: 7, school: 'Beschwörung', page: 242, details: "Kleriker,\nen Astralkörper\nKreaturen\nMagier, Zauberer)\nits\nZeitaufwand: Aktion\nReichweite: Selbst\nt).             Komponenten: V,G\nWirkungsdauer:     Bis zu 8 Stunden\nDu betrittst den Grenzber. ich der\nÄtherebene, an dem\nrte und\nsi     h mit deiner aktuellen Ebene übe:\nFür die Wirkungsdauer bleibst du in der chneidet.\nÄthergrenze.\nWährenddessen kannst du di ch in jede Rich\ntung\nbewegen.\nWenn du dich nach oben ode:\nt unten bewegst, kostet dich\njeder Meter Bewegung zw. \'ei Mete\nrn und\nDu kannst die bene, die du verlarssendeiner Bewegungsrate.\nhast, in Graustufen\nähnt-, so sterben\ndes Ziels,\nwahrnehmen. Deine Sichtweite\nbeträgt dabei 18 Meter.\nWährend du dich auf der Ätheı rebene\nbefindest, kannst du\nnur Kreaturen, Objekte und EI\nffekte beeinflussen oder von\nihnen beeinflusst werden, die\nsich ebenfalls dort befinden.\nZiels\nas Ziel\nKreaturen, die sich nicht auf der\nkönnen\nÄtherebene befinden,\ndich weder wahrnehmen noch mit dir\nes sei denn, ein Merkmal erlaubt es          interagieren,\nihnen .\nalgestalt              Wenn der Zauber endet, kehrst du auf\ndie Ebene zurück,\nKörp er keine          die du verlassen hast und eı sche\ninst in dem Bereich, der\ndeinem Bereich in de: r Atherg\nrenze entspricht. Erscheinst\nEine TIEFLING-ZAUBERIN ENTFESSELT.\nÄTzKuGeL Aur Nornics,\ndu in einem besetzten Bereich, so wirst du in den\nnächstliegenden freien Bereich geschoben und erleidest\nergieschaden in sechsfacher Höhe der Anzahl an\nMetern, die du bewegt wurdest.\nDies,     uber endet sofort, wenn du dich beim Wirken\nbereits auf der Ätherebene oder einer     Ebene befindest,\ndie nicht an sie angrenzt (beispielsweise auf den    Äußeren\nEbenen).\nVerwenden von Zauberplätzen höheren Grade\n7 ıberplatz rad über dem 7. kannst du auf bis zu drei\nbereitwillige Kreaturen (dich eingeschlossen) zielen.\nDie Kreaturen müssen sich im Abstand von bis zu drei\nMetern von dir befinden, wenn du diesen Zauber wirkst,\nweitere", classes: ["bard","cleric","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'aetzkugel', name: 'Ätzkugel', level: 4, school: 'Hervorrufung', page: 243, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (ein Tropfen Galle) | Wirkungsdauer: Unmittelbar\n\n“ür jeden\nDu deutest auf einen Ort in Reichweite. Dort schlägt\nein leuchtender Ball aus Säure mit einem Radius von\n15 Zentimetern auf und explodiert in einer Kugel mit einem\nRadius von sechs Metern. Jede Kreatur in diesem Bereich\nführt einen Geschicklichkeitsrettungswurf aus. Scheitert\nder Wurf, so erleidet die Kreatur IOW4 Säureschaden sowie\n5W4 Säureschaden am Ende ihres nächsten Zugs.\nBei einem erfolgreichen Rettungswurf erleidet die Kreatur\nnur die Hälfte des anfänglichen Schadens.\nVerwenden von Zauberplätzen höheren Grades: Für\njeden Zauberplatzgrad über dem 4. wird der anf \'ängliche\nSchaden um 2WA4 erhöht.", classes: ["sorcerer"], isDefault: true },
  { id: 'aeusserlichkeiten', name: 'Äusserlichkeiten', level: 5, school: 'Illusion', page: 244, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter\n\ndie Aura                Komponenten: V, G\nWirkungsdauer: 8 Stunden\nDu verleihst jeder Kreatur deiner Wahl\nin Reichweite, die du\nsehen kannst, ein illusionäres Erscheinun\ngsbild. Ein nicht\nbereitwilliges Ziel kann einen Charismarett\nungswurf\nausführen. Bei einem Erfolg ist es nicht\nvon diesem Effekt\nbetroffen\nDu kannst den Zielen dasselbe Erscheinungsbild oder\nunterschiedliche geben. Der Zauber kann das Erscheinungs-\nbild von Körpern sowie Ausrüstung der Ziele verändern.\nDu kannst jede Kreatur 30 Zentimeter größer oder\nkleiner sowie schwerer oder leichter erscheinen lassen.\nDas neue      Erscheinungsbild eines Ziels muss die gleiche\nGrundanordnung von Gliedmaßen haben. Abgesehen\ndavon sind die Einzelheiten der Illusion dir überlassen.\nDer Zauber bleibt für die Wirkungsdauer bestehen.\nEiner genauen körperlichen Untersuchung halten die\nVeränderungen dieser Illusion nicht stand. Nutzt du\ndiesen Zauber beispielsweise, um einer Kreatur einen Hut\naufzusetzen, so durchdringen Gegenstände diesen einfach.\nEine Kreatur, die die Studieren-Aktion ausführt,\num ein Ziel zu untersuchen, kann einen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-\nSG ausführen. Bei einem Erfolg weiß sie, dass das Ziel\nverkleidet wurde.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'alarm', name: 'Alarm', level: 1, school: 'Abwehr', page: 239, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: 9 Meter | Komponenten: V, G, M (Glocke und Silberdraht) | Wirkungsdauer: 8 Stunden\n\nEEE\nSuse u\nerscheint\nBETRACHTER),\nGeisterhaften\n‚ wähle zwischen\nGEISTERHAFTE ÄBERRATION\nMittelgroße        Aberration,   neutral\nRK 11 + Zaubergrad\nTP 40 + 10 für jeden Zaubergrad ab dem 5.\nBewegungsrate 9 m, Fliegen 9 m (Schweben, nur Betrachter)\n16      #3      +3     Ges    10     +0    +0    Kon 15   +2   +2\nInt   16 43           43     Weı    10     +0    +40   CHA6     -2   -2\nImmunitäten Psychisch\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nVerwende\nSprachen Tiefensprache, versteht die Sprachen, die du kennst\nHG - (EP0, ÜB entspricht deinem Übungsbonus)\nMERKMALE                                                  DE\nFlüsternde Aura (nur Gedankenschinder): Zu Beginn jedes\nseiner Züge strahlt der Geist psionische Energie aus, sofern\ner nicht kampfunfähig ist. Weisheitsrettungswurf: Der SG\nentspricht deinem Zauberrettungswurf-SG, jede Kreatur\n(außer dir) im Abstand von bis zu 1,5 Metern vom Geist.\nMisserfolg: 2W6 psychischer Schaden\nRegeneration (nur Slaad): Der Geist erhält zu Beginn seines\nZugs 5 Trefferpunkte zurück, wenn er über mindestens\n1 Trefferpunkt verfügt\nAKTIONEN\nMehrfachangriff: Der Geist führt eine Anzahl von Angriffen aus,\ndie der Hälfte des Zaubergrads entspricht (abgerundet)\nKlaue (nur Slaad): Nahkampfangriffswurf: Bonus in Höhe\ndeines Angriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: \\W10+3 + Zaubergrad Hiebschaden, und das Ziel\nkann bis zum Beginn des nächsten Zugs des Geists keine\nTrefferpunkte zurückerhalten.\nPsychischer Hieb (nur Gedankenschinder):\nNahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: \\W8+3 + Zaubergrad psychischer Schaden.\n‚Augenstrahl (nur Betrachter): Fernkampfangriffswurf: Bonus in\nHöhe deines Angriffszauber-Modifikators, Reichweite 45 Meter.\nTreffer: \\W8+3 + Zaubergrad psychischer Schaden.\nDu erschaffst einen Alarm gegen      Eindringen. Wähle eine\nTür, ein Fenster oder einen Bereich in Reichweite aus, der\nnicht größer als ein Würfel mit sechs Metern Kantenlänge\nsein darf. Für die Wirkungsdauer warnt dich ein Alarm,\nwann immer eine Kreatur den geschützten Bereich berühr\n‘oder in ihn eindringt. Wenn du den Zauber wirkst, kannst\ndu Kreaturen bestimmen, die den Alarm nicht auslösen.\nAußerdem wählst du aus, ob der Alarm akustisch oder\nmental erfolgt:\nAkustischer Alarm: Der Alarm erzeugt im Abstand von bis\nzu 18 Metern vom geschützten Bereich zehn Sekunden\nlang das Geräusch einer Handglocke.\nMentaler Alarm: Du wirst von einem mentalen\nPing gewarnt, wenn du dich im Abstand von bis zu\n1,6 Kilometern vom geschützten Bereich befindest.\nDieser Ping weckt dich, wenn du schläfst.", classes: ["wizard","ranger"], isDefault: true },
  { id: 'ansteckung', name: 'Ansteckung', level: 5, school: 'Nekromantie', page: 240, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: 7 Tage\n\nDeine Berührung verursacht eine magische Ansteckung.\nDas Ziel muss einen Konstitutionsrettungswurf bestehen,\n‘oder es erleidet 1IW8 nekrotischen Schaden und ist vergiftet.\nWähle außerdem ein Attribut aus, wenn du den Zauber\nwirkst. Das vergiftete Ziel ist bei Rettungswürfen mi\nausgewählten Attribut im Nachteil\nDas Ziel muss den Rettungswurf     am Ende jedes seiner\nZüge wiederholen, bis es insgesamt drei Erfolge oder drei\nMisserfolge hatte. Bei drei Erfolgen endet der Zauber bei\ndem   Ziel. Bei drei Misserfolgen wirkt der Zauber sieben\nTage lang auf das Ziel.\nWann immer das vergiftete Ziel einen Effekt erhält,\nder den Zustand Vergiftet beenden würde, muss es einen\nKonstitutionsrettungswurf bestehen, oder der Zustand\nVergiftet endet nicht.", classes: ["cleric"], isDefault: true },
  { id: 'antimagisches_feld', name: 'Antimagisches Feld', level: 8, school: 'Abwehr', page: 240, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (Eisenspäne) | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu wirst von einer antimagischen Aura mit einer Aus-\nströmung von drei Metern umgeben. Im Bereich der Aura\nkann niemand Zauber wirken, magische Aktionen ausfüh\noder andere magische Effekte erzeugen, und Ziele innerhalb\nder Aura können nicht von Zaubern, magischen Aktionen\nund Effekten betroffen werden. Magische Eigenschaften\nvon magischen Gegenständen funktionieren innerhalb der\nAura nicht und haben auf nichts darin eine Wirkung.\nWirkungsbereiche von Zaubern oder anderer Magie\nkönnen sich nicht in die Aura erstrecken. Niemand kann\nsich in die Aura oder aus ihr heraus teleportieren, und auch\nEbenenreisen sind in der Aura blockiert. Portale schließen\nsich, solange sie sich innerhalb der Aura befinden.\n240     KAPITEL      7 | ZAUBER\nBereits wirksame Zauber werden im Bereich unterdrückt,\nsofern sie nicht von Artefakten oder Gottheiten gewirkt\nwurden. Solange ein Effekt unterdrückt wird, wirkt er\nnicht. Die Zeit, in der er unterdrückt ist, wird dennoch\nvon seiner      Wirkungsdauer abgezogen\nMagie bannen hat innerhalb der Aura keinen Effekt.\nAuren, die durch mehrere Antimagisches Feld-Zauber\nerzeugt wurden, heben einander nicht auf.", classes: ["cleric","wizard"], isDefault: true },
  { id: 'antipathie_sympathie', name: 'Antipathie/Sympathie', level: 7, school: 'Verzauberung', page: 240, details: "Zeitaufwand: 1 Stunde | Reichweite: 18 Meter | Komponenten: V,G, M (eine Mischung aus Essig und Honig) | Wirkungsdauer: 10 Tage\n\nWähle beim Wirken des Zaubers aus, ob er Antipathie oder\nSympathie erzeugen soll, und ziele auf eine Kreatur oder\neinen Gegenstand von höchstens riesiger Größe. Bestimme\ndann einen Kreaturentyp (beispielsweise rote Drachen,\nGoblins oder Vampire). Kreaturen der ausgewählten Art\nführen einen Weisheitsrettungswurf aus, wenn sie sich dem\nZiel auf höchstens 36 Meter nähern. Deine Entscheidung\n(Antipathie oder Sympathie) bestimmt, was mit einer\nKreatur geschieht, wenn der Rettungswurf scheitert:\nAntipathie: Die Kreatur ist verängstigt. Die verängstigte\nKreatur muss in ihren Zügen ihre Bewegung nutzen,\num sich so weit wie möglich vom Ziel zu entfernen.\nDabei nimmt sie die sicherste Route.\nt dem\nSympathie: Die Kreatur ist bezaubert.      Die bezauberte\nKreatur muss in ihren Zügen ihre Bewegung nutzen,\num sich dem Ziel so weit wie möglich zu nähern. Dabei\nnimmt sie die sicherste Route. Befindet sich die Kreatur\nim Abstand von bis zu 1,5 Metern vom Ziel, so kann\nsie sich nicht freiwillig entfernen. Wenn das Ziel der\nbezauberten Kreatur Schaden zufügt, kann diese einen\nWeisheitsrettungswurf ausführen, um den Effekt wie\nunten beschrieben zu beenden.\nDen Effekt beenden: Wenn die verängstigte oder\nbezauberte Kreatur ihren Zug weiter als 56 Meter vom Ziel\nentfernt beendet, führt sie einen Weisheitsrettungswurf\naus. Bei einem erfolgreichen Rettungswurf endet der\nEffekt des Ziels aufdie Kreatur. Nach einem erfolgreichen\nRettungswurf ist eine Kreatur eine Minute lang gegen\nden Effekt immun. Danach kann er erneut auf sie gewirkt\nwerden.", classes: ["bard"], isDefault: true },
  { id: 'arkane_spiegelung', name: 'Arkane Spiegelung', level: 7, school: 'Illusion', page: 240, details: "ren\nZeitaufwand: 10 Minuten\nReichweite: Sicht\nKomponenten: V, G\nWirkungsdauer: 10 Tage\nDu lässt Gelände in einem Bereich von 2,6 Quadrat-\nkilometern wie eine andere Art von Gelände aussehen,\nriechen und sich sogar anfühlen. Weite Felder oder eine\nStraße können somit wie ein Sumpf, ein Hügel, eine\nErdspalte oder anderes unwegsames oder unpassierbares\naaa\n— ou nn\nGelände erscheinen. Ein Tümpel kann wie eine grüne\nWiese wirken, ein Steilhang wie ein sanftes Gefälle,\nein Graben voller Felsbrocken wie eine breite Straße\nDu kannst auch das Aussehen von Gebäuden ändern\noder sie dort platzieren, wo es keine gibt. Der Zauber kann\nkeine Kreaturen verändern, verbergen oder hinzufügen\nDie Illusion umfasst hörbare,       visuelle, berührbare und\nolfaktorische Elemente, sodass sie sicheres Gelände in\nschwieriges verwandeln (und umgekehrt) oder anderweitig\ndie Bewegung durch das Gebiet beeinträchtigen kann.\nJeder Teil des illusionären Geländes wie ein Fels oder ein\nZweig, der aus dem Bereich des Zaubers entfernt wird,\nverschwindet sofort\nKreaturen mit Wahrer Blick können die Illusion\ndurchschauen und sehen das echte Gelände. Alle anderen\nElemente der Illusion bleiben jedoch bestehen. Selbst\nwenn sich eine Kreatur der Illusion bewusst ist, kann sie\nphysisch mit ihr interagieren.", classes: ["wizard","bard"], isDefault: true },
  { id: 'arkane_vitalitaet', name: 'Arkane Vitalität', level: 2, school: 'Abwehr', page: 241, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu zapfst deine Lebenskraft an, um dich zu heilen.\nWäürfle mit einem oder zwei deiner unverbrauchten\nTrefferpunktewürfel, und du erhältst eine Anzahl von\nIrefferpunkten in Höhe des Gesamtergebnisses plus deines\nZauberwirken-Attributsmodifikators zurück. Die Würfel\nwerden dabei verbraucht.\nVerwenden von Zauberplätzen höheren Grades:\nden Zauberplat\nvon unverbrauchten Tre\nkannst, um eins erhöht.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'arkanes_auge', name: 'Arkanes Auge', level: 4, school: 'Erkenntnis', page: 241, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Stück Fledermausfell) | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu erschaffst ein unsichtbares und unverwundbares Auge\nin Reichweite, das für die Wirkungsdauer in der Luft\nschwebt Es kann in jede Richtung blicken und übermittelt\ndir mental seine visuellen Informationen. Außı dem\nverfügt es über Dunkelsicht mit einer Reichweite von\nneun Metern.\nAls Bonusaktion kannst du das Auge bis zu neun Meter\nweit in jede Richtung bewegen. Außerdem kann es nicht\ndurch massive Barrieren gelangen, jedoch Öffnungen mit\nmindestens 2,5 Zentimetern Durchmesser passieren.", classes: ["wizard"], isDefault: true },
  { id: 'arkanes_schloss', name: 'Arkanes Schloss', level: 2, school: 'Abwehr', page: 241, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (Goldstaub im Wert von mindestens\n\n25 GM, den der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu berührst eine geschlossene Tür, ein Fenster, ein Tor,\neinen Behälter oder eine Luke und verschließt diesen\nGegenstand für die Wirkungsdauer auf magische Art.\nDieses Schloss kann mit nichtmagischen Methoden nicht\nentfernt werden. Du und alle Kreaturen, die du beim Wirken\ndes Zaubers bestimmst, könnt den Gegenstand trotz des                 |\nSchlosses normal öffnen und schließen. Du kannst auch\nein Kennwort festlegen, das diesen Gegenstand im Abstand\nvon bis zu 1,5 Metern eine Minute lang öffnet.", classes: ["wizard"], isDefault: true },
  { id: 'arkanes_tor', name: 'Arkanes Tor', level: 6, school: 'Beschwörung', page: 241, details: "Zeitaufwand: Aktion | Reichweite: 150 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erzeugst miteinander verbundene Teleportationsportale,\nWähle zwei große freie Bereiche auf dem Boden aus, die du\nsehen kannst. Einer davon muss sich in Reichweite befinden,\nder andere im Abstand von bis zu drei Metern von dir.\nIn jedem dieser Bereiche öffnet sich je ein rundes Portal\nund bleibt für die Wirkungsdauer bestehen.\nDie Portale sind zweidimensionale leuchtende Ringe, die\nmit Nebel gefüllt sind, der die Sicht blockiert. Sie schweben\nsenkrecht einige Zentimeter über dem Boden.\nEin Portal ist nur auf einer Seite (nach deiner Wahl)\n‚geöffnet. Was immer in die offene Seite eines der Portale\ngelangt, kommt aus der offenen Seite des anderen\nheraus, als stünden die Portale direkt nebeneinander.\nAls Bonusaktion kannst du ändern, in welche Richtung\ndie offenen Seiten zeigen.", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'arme_von_hadar', name: 'Arme Von Hadar', level: 1, school: 'Beschwörung', page: 241, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu beschwörst Hadar und lässt Tentakel aus dir\nhervorbrechen. Jede Kreatur in einer Ausströmung\nvon drei Metern, die von dir ausgeht, führt einen\nStärkerettungswurf   aus. Scheitert der Wurf, so erleidet\ndie Kreatur 2W6 nekrotischen Schaden und kann bis zum\nBeginn seines nächsten Zugs keine Reaktionen ausführen.\nBei einem erfolgreichen Rettungswurf erleidet die\nKreatur nur halb so viel Schaden.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.\nKAPITEL     7 | ZAUBER     241", classes: ["warlock"], isDefault: true },
  { id: 'astrale_projektion', name: 'Astrale Projektion', level: 9, school: 'Nekromantie', page: 242, details: "iste      r, Kleriker, Magier)\nZeitaufwand: 1 Stunde\nReichweite: 3 Meter\nKomponenten: V, G, M (für jedes Ziel des\nZaub\nHyazinth im Wert von mindestens 1.000 GM ers einen\nund einen\nSilberbarren im    Wert von mindestens 100. GM - der Za\nverbraucht jeweils beides)\nWirkungsdauer: Bis der Zauber gebannt wird\nDurch diesen Zauber projizierst\nund die Astralkörper von zu acht duberedein\nitwi lligen\nin Reichweite auf die Astraleb\nene (wenn du dich bere\nauf dies r Ebene befindest, endet der Zauber sofor\nDer physische Körper jedes Ziels\nZustand zurück. Er ist bewusstlos,bleib     t in scheintotem\nNahrung noch Luft und altert nicht benötigt weder\nDie Astralgestalt jedes Ziels\nKörperin fast jeder Hinsicht. Siegleichat\nht dem physische\ndessen Spielwe\nHabseligkeiten. Der Hauptuntersc\nhied ist eine Silberschnur,\ndie zwischen den Schulterblättern der Astralge\nentspringt. Die Schnur verbl\nstalt\nasst nach 30 Zentimeteı\nwird unsichtbar. Wird die Schnur durchtrennt\ngeschicht, wenn ein Effekt dies expli                      - was nur\nsowohl physischer Körper als auch zitAstrerw\nalge stalt\nDie Astralgestalt eines Ziels\nreisen. Sobald eine Astralgestaltkann\ndurch die Astralebene\nwerden physischer Körper und Habs      diese Ebene verlässt\nan der Silberschnur entlangtransportiertelig,\nkeiten des\nsodass d\nauf der neuen Ebene wieder in seinen\nKörp er\nSchaden und sonstige Effekte, die auf die Astrgelangt.\ndes Ziels wirken, haben auf den physischen\nWirkung, sowie umge\nkehrt. Wenn die Trefferpunkte der\nKAPITEL      7 | ZAUBER\nyEIN GoLiaru-Hexenmeister serzr Die ZauBeR\nRüstung von Acarnvys uno ARME von HADAa\n‚SEGEN KREATUREN Aus DER Tiere ein, (0 R\nAstralgestalt oder des physischen\nauf O sinken, endet der Zauber bei Körp\ndies\ners eines Ziels\nem       Ziel. Der Zauber\nendet bei allen Zielen,\nwenn du ihn als magische Aktion\nverwirfst.\nWenn der Zauber bei einem\nZiel endet, d: las nicht\nkehrt das Ziel in sei inen phys                                tot ist,\nisch\nen\nund dessen scheintoter Zustand endetKörp\ner zurück,\nuber", classes: ["cleric","warlock"], isDefault: true },
  { id: 'attribut_verbessern', name: 'Attribut verbessern', level: 2, school: 'Transmutation', page: 243, details: "Magier, Waldläufer, Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (etwas Fell oder eine Feder)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu berührst eine Kreatur und wählst Charisma,\nGeschicklichkeit, Intelligenz, Stärke oder Weisheit aus.\nFür die Wirkungsdauer ist das Ziel bei Attributswürfen\nmit dem ausgewählten Attribut im Vorteil.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf eine weitere\nKreatur zielen. Du kannst für jedes Ziel ein anders Attribut\nbestimmen", classes: ["bard","cleric","druid","ranger","wizard"], isDefault: true },
  { id: 'auferstehung', name: 'Auferstehung', level: 7, school: 'Nekromantie', page: 243, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (ein Diamant im Wert von\n\nmindestens 1.000 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu erweckst mit einer Berührung eine tote Kreatur zum\nLeben, die nicht länger als ein Jahrhundert tot war, nicht\nan Altersschwäche gestorben ist und nicht untot war,\nals sie starb,\nKAPITEL     7 | ZAUBER    243\nDie Kreatur kehrt mit all ihren Treff\npunkten\nLeben zurück. Dieser Zauber neutralisiert zudem ins\nsämtliche Gifte, die zum Zeitpunkt des Todes\nauf das\nZiel gewirkt haben. Dieser Zauber schli\neßt alle tödlich\nWunden und stellt sämtliche abgetrennt\nen Gliedmaßen\nwieder her.\nVon den Toten aufzuerstehen ist eine Tortur. Das\nZiel\nerleidet einen Malus von     -4 auf W20-Prüfungen. Nach\njeder langen Rast wird der Malus um 1 verringert, bis\n0 beträgt.\nWirkst du diesen Zauber, um eine Kreatur\nzu erwecken, die seit mindestens 365 Tagen totzum Leben\nist,\nso belastet dich das stark. Du kannst\nlangen Rast wieder Zauber wirken und\nerst nach einer\nbist bis dahin\nbei W20-Prüfungen im Nachteil,", classes: ["bard","cleric"], isDefault: true },
  { id: 'aufloesung', name: 'Auflösung', level: 6, school: 'Transmutation', page: 244, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Magnetstein und\n\nStaub)\nWirkungsdauer: Unmittelbar\nDu verschießt einen dünnen grünen Strahl\nReichweite, das du sehen kannst. Das Z;\nauf ein Ziel\n| kann eine Kreatur,\nein nichtmagischer Gegenstand oder eine Struktur\nmagischer Energie sein, beispielsweise die\naus\nWand des Zaubers\nEnergiewand.\nEine Kreatur, die zum Ziel dieses Zaubers\neinen Geschicklichkeitsrettungswurf\nwird, führt\n1s. Scheitert d\nWurf, so erleidet das Ziel 1OW6+40 Energ\nieschaden. We\nseine Trefferpunkte durch diesen Schad\nen auf O sinken,\nzerfällt es mitsamt jeder nichtmagischen\nträgt oder hält, zu grauem Staub. Das\nAusrüstung, die\nZiel kann nur durc\ndie Zauber Wahre Auferstehung und Wunsch wiederbele\nwerden.\nbt\nNichtmagische Gegenstände von höchs\ntens großer\nGröße sowie Strukturen aus magischer\nvon diesem Zauber automatisch aufgel\nEnergie werden\nöst. Wenn das Ziel\nvon mindestens riesiger Größe ist, löst dieser\nZauber einen\nWürfel mit drei Metern Kantenlänge davo\nVerwenden von Zauberplätzen höheren Grades: auf. Für\nZauberplatzgrad über dem 6. wird der\nSchaden um 3W6\njeden\nerhöht.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'aura_der_gesundheit', name: 'Aura Der Gesundheit', level: 3, school: 'Abwehr', page: 244, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nFür die Wirkungsdauer geht eine Aura mit\nströmung neun Metern von dir aus. Wenn dueiner  Aus-\nerzeugst,\nsowie zu Beginn jedes deiner Züge, solange sie\nbesteht, kannst du 2W6 Trefferpunkte\nbei einer Kreatur\ninnerhalb der Aura wiederherstellen\nKAPITEL     7 |   ZAUBER", classes: ["druid","cleric","paladin"], isDefault: true },
  { id: 'aura_der_reinheit', name: 'Aura der Reinheit', level: 4, school: 'Abwehr', page: 244, details: "en\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Konzentration, bis zu 10 Minuten\ndie Wirkungsdauer geht eine Aura mit einer\nStrömung von neun Metern von dir aus. In der Aus-\ndu und deine Verbündeten gegen Giftschaden Aura seid\nund bei Rettungswürfen zum Vermeiden oder resistent\nfolge\nBeenden\nnder Zustände im Vorteil: Betäubt, Bezau\nbert, Blind,\nGelähmt, Taub, Verängstigt und Vergi\nftet.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'aura_des_lebens', name: 'Aura des Lebens', level: 4, school: 'Abwehr', page: 244, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 10\n\nMinuten\nFür die Wirkungsdauer geht eine Aura mit einer Ausst\nin\nmung von neun Metern von dir aus.                    rö;\nIn der Aura seid du und\ndeine Verbündeten gegen nekrotischen Schaden\nund eure Trefferpunktemaxima können\nresistent,\nnicht verringert\nwerden. Wenn ein Verbündeter mit 0 Treff\nerpunkten seinen\nZug in der Aura beginnt, erhält er 1 Trefferpunkt\nzurück.\ner\nnn", classes: ["paladin"], isDefault: true },
  { id: 'ausbessern', name: 'Ausbessern', level: 0, school: 'Transmutation', page: 244, details: "es\nZauberer)                                             Magier,\nZeitaufwand: 1 Minute\nReichweite: Berührung\nKomponenten: V, G, M (zwei Magnetsteine)\nWirkungsdauer: Unmittelbar\nDieser Zauber repariert einen Gegenstand, den du berührst\nund der eine Bruchstelle oder einen\nRiss hat, beispielsweise\nein kaputtes Kettenglied, einen zerbrochen\neinen zerrissenen Umhang oder einen lecken enWeinsSchlüss\nchlau\nel,\nch.\nWenn der Riss oder die Bruchstelle in\ngrößer als 30 Zentimeter ist, wird nichtkeine r Abmessung\nmehr zu erkennen\nsein, dass der Gegenstand beschädigt war.\nDieser Zauber kann magische Gegenstä\nreparieren, deren Magie jedoch nicht wiedende   physisch\nrherstellen.", classes: ["bard","cleric","sorcerer"], isDefault: true },
  { id: 'ausspaehung', name: 'Ausspähung', level: 5, school: 'Erkenntnis', page: 245, details: "Kleriker, Magier)\nZeitaufwand: 10 Minuten\nReichweite: Selbst\nKomponenten: V, G, M (ein Fokus im Wert von mindestens\n1.000 GM, beispielsweise eine Kristallkugel, ein Spiegel\noder ein mit Wasser gefülltes Becken)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nDer ZauBer Aus:   HUNG HILFT EINEM GNOMISCHEN BARDEN,\nMIT FREUNDEN UND ANGEHÖRIGEN IN ALLER WELT IN\nVERBINDUNG ZU BLEIBEN.\nDu kannst eine Kreatur deiner Wahl, die sich auf derselben\nExistenzebene wie du befindet, hören und sehen. Das Ziel\nführt einen Weisheitsrettungswurf aus, der dadurch\nmodifiziert wird, wie gut du das Ziel kennst und ob du einen\nGegenstand hast, der dich mit ihm verbindet (siehe Tabellen\nunten).       Ziel weiß nicht, wogegen es den Rettungswurf\nausführt.   Es fühlt sich nur vage unwohl.\nRettungswurf-\nDein Wissen über das Ziel ist ...                 Modifikator\naus zweiter Hand (du hast von dem Ziel gehört)         +5\naus erster Hand (du bist dem Ziel begegnet)            +0\numfassend (du kennst das Ziel gut)                     5\nRettungswurf-\nDu hast etwas vom Ziel, und zwar ..                Modifikator\nein Abbild oder Porträt                                 -2\nein Kleidungsstück oder anderen Besitz                  -4\nein Körperteil, Nagelstück oder eine Haarlocke         -10\nBei einem erfolgreichen Rettungswurf ist das Ziel\nnicht betroffen, und du kannst diesen Zauber erst nach\n24 Stunden erneut auf das Ziel wirken.\nScheitert der Wurf, so erschafft der Zauber einen\nunsichtbaren, immateriellen Sensor im Abstand von bis zu\ndrei Metern vom Ziel. Du kannst durch den Sensor hören\nund sehen, als ob du dich in seinem Bereich befändest.\nDer Sensor bewegt sich mit dem Ziel und bleibt für die\nWirkungsdauer im Abstand von bis zu drei Metern von ihm.\nKAPITEL     7 | ZAUBER      245\nWer den Sensor sehen kann, sieht ihn als leuchtende, etwa\nfaustgroße Kugel.\nAnstelle einer Kreatur kannst du auf einen Ort zielen,\nden du schon einmal gesehen hast. In diesem Fall erscheint\nder Sensor an diesem Ort und bewegt sich nicht.", classes: ["bard","cleric","warlock","wizard"], isDefault: true },
  { id: 'baumwandeln', name: 'Baumwandeln', level: 5, school: 'Beschwörung', page: 246, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu erhältst die Fähigkeit,    einen Baum zu betreten und au\neinem anderen Baum derselben Art im Abstand von bis zu\n150 Metern wieder herauszusteigen. Beide Bäume müssen\nlebendig und mindestens so groß wie du sein. Es kostet\n1,5 Meter Bewegung, den Baum zu betreten. Du erfährst\nsofort die Position aller anderen Bäume derselben Art im\nAbstand von bis zu 150 Metern. Als Teil der Bewegung,\num den Baum zu betreten, kannst du entweder in\neinen dieser Bäume wechseln und oder aus dem Baum\nheraustreten,   in dem du dich befindest. Du erscheinst\nin einem Bereich deiner Wahl im Abstand von bis zu\n1,5 Metern vom Zielbaum, was dich weitere 1,5 Meter\nBewegung kostet. Hast du keine Bewegungsrate übrig,\nso erscheinst du im Abstand von bis zu 1,5 Metern vom\nBaum, den du betreten hast.\nDu kannst diese Transportmöglichkeit nur einmal\nin jedem deiner Züge anwenden. Du musst jeden Zug\naußerhalb eines Baums beenden", classes: ["druid","ranger"], isDefault: true },
  { id: 'befehl', name: 'Befehl', level: 1, school: 'Verzauberung', page: 246, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu gibst einer Kreatur in Reichweite, die du sehen\nkannst, einen ein Wort langen Befehl. Das Ziel muss\neinen Weisheitsrettungswurf bestehen oder den Befehl\nim nächsten Zug ausführen. Wähle den Befehl aus diesen\nOptionen aus:\nAnhalten: Das Ziel bewegt sich in seinem Zug nicht und\nführt weder eine Aktion noch eine Bonusaktion aus\nFliehen: Das Ziel nutzt seinen Zug, um sich so schnell wie\nmöglich von dir wegzubewegen.\nHerkommen: Das Ziel bewegt sich auf dem kürzesten\nWeg in deine Richtung und beendet seinen Zug, sobald\nes sich auf höchstens 1,5 Meter genähert hat\nHinlegen: Das Ziel legt sich nieder und beendet dann\nseinen Zug.\nLoslassen: Das Ziel lässt fallen, was es gerade hält,\nund beendet seinen Zug.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du eine weitere Kreatur\nbeeinflussen.\nKAPITEL      7 | ZAUBER", classes: ["bard","cleric","paladin"], isDefault: true },
  { id: 'beistand', name: 'Beistand', level: 2, school: 'Abwehr', page: 246, details: "Waldläufer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G, M (ein weißer Stoffstreifen)\nWirkungsdauer: 8 Stunden\nWähle bis zu drei Kreaturen in Reichweite aus. Für die\nWirkungsdauer werden Trefferpunktemaximum sowie\naktuelle Trefferpunkte jedes Ziels um 5 erhöht\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. werden die Trefferpunkte\njedes Ziels um jewei", classes: ["bard","cleric","druid","paladin"], isDefault: true },
  { id: 'bewegungsfreiheit', name: 'Bewegungsfreiheit', level: 4, school: 'Abwehr', page: 246, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Lederriemen) | Wirkungsdauer: 1 Stunde\n\nDu berührst eine bereitwillige Kreatur. Für die Wirkungs-\ndauer ist die Bewegungsrate des Ziels auf schwierigem\nGelände nicht eingeschränkt. Zudem können Zauber und\nandere magische Effekte weder seine Bewegungsrate\nverringern noch das         Ziel lähmen oder festsetzen. Das Ziel\nhat ferner eine      Schwimmbewegungsrate in Höhe seiner\nBewegungsrate.\nEs kann außerdem 1,5 Meter seiner Bewegungsrate\nverbrauchen, um nichtmagischen Fesseln (beispielsweise\nHandschellen oder einer Kreatur, die es gepackt hält)\nautomatisch zu entkommen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","druid","cleric","ranger"], isDefault: true },
  { id: 'bigbys_hand', name: 'Bigbys Hand', level: 5, school: 'Hervorrufung', page: 246, details: "Reichweite: 36 Meter | Komponenten: V, G, M (eine Eierschale und ein Handschuh) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu erschaffst eine       große Hand aus schimmernder magischer\nEnergie in einem freien Bereich in Reichweite, den du\nsehen kannst. Die Hand bleibt für die Wirkungsdauer\nbestehen. Sie bewegt sich auf deinen Befehl und imitiert\ndie Bewegungen deiner eigenen Hand\nDie Hand ist ein Gegenstand mit einer RK von 20. Ihre\nTrefferpunkte entsprechen deinem Trefferpunktemaximum.\nWenn ihre Trefferpunkte auf O sinken, endet der Zauber.\nDie Hand besetzt ihren Bereich nicht.\nNach dem Wirken des Zaubers sowie als Bonusaktion\nin deinen folgenden Zügen kannst du die Hand bis zu\n18 Meter weit bewegen und einen der folgenden Effekte\nbewirken:\nausgehen oder ihn durchqueren. Außerdem zählt ihr\nBereich für deine Gegner als schwieı rige\nGeballte Faust: Die Hand schlägt ein\nvon bis zu 1,5 Metern von ihr. Führe einen Nahkampf-\nZauberangriff aus. Bei einem Treffer erleidet das Ziel\n5WB8 Energieschaden.\nGreifende Hand: Die Hand versucht, eine Kreatur\nvon höchstens riesiger Größe im Abstand von bis zu\n1,5 Metern von ihr zu packen. Das Ziel muss einen\nGeschicklichkeitsrettungswurf bestehen, oder es\nwird gepackt (der Rettungswurf-SG entspricht\ndeinem Zauberrettungswurf-SG). Solange die Hand\ndas Ziel gepackt hat, kannst du eine Bonusaktion\nverwenden, damit sie es zerquetscht. Dabei fügt sie\nihm Wuchtschaden in Höhe von 4W6 plus deinem\nZauberwirken-Attributsmodifikator zu.\nKraftvolle Hand: Die Hand versucht, eine Kreatur\nvon höchstens riesiger Größe im Abstand von bis zu\n1,5 Metern von ihr zu stoßen. Das Ziel muss einen\nStärkerettungswurf bestehen,   oder die Hand schiebt es bi\nzu 1,5 Meter plus 1,5-mal dein Zauberwirken-Attributs-\nmodifikator (in Metern) weit   in eine Richtung deiner\nWahl. Die Hand bewegt sich mit dem Ziel und bleibt im\nAbstand von bis zu 1,5 Metern von ihm.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Schaden der geballten\nFaust um 2W8 und der Schaden der greifenden Hand um\n2W6 erhöht.\nDER Maier BıßBv nutzt seinen\n> LieBLinsszauBer Bısavs Hano,\nr         Um UNGESTÖRT FORSCHEN zu KÖNNEN\nIN\ner", classes: ["wizard"], isDefault: true },
  { id: 'bindung_der_ebenen', name: 'Bindung der Ebenen', level: 5, school: 'Abwehr', page: 247, details: "Ziel im Abstand\nMagier)\nZeitaufwand: 1 Stunde\nReichweite:    18 Meter\nKomponenten: V, G, M (ein Juwel im Wert von mindestens\n1.000 GM, das der Zauber verbraucht)\nWirkungsdauer: 24 Stunden\nDu versuchst, ein celestisches Wesen, einen Elementar,\nein Feenwesen oder einen Unhold in deinen Dienst zu\nverpflichten. Die Kreatur muss sich für die gesamte\nWirkungsdauer in Reichweite befinden. (Normalerwei:\nwird die Kreatur zuerst in einen umgekehrten Schutzkreis\nbeschworen, wo sie gefangen bleibt, während du den\nZauber wirkst.) Nach Wirken des Zaubers muss das Ziel\neinen Charismarettungswurf bestehen, oder es muss\ndir für die Wirkungsdauer dienen. Wenn die Kreatur\ndurch einen anderen Zauber beschworen oder erschaffen\nwurde, verlängert sich dessen Wirkungsdauer auf die\nWirkungsdauer von Bindung der Ebenen.\nEine verpflichtete Kreatur muss deine Befehle nach besten\nKräften befolgen. Du kannst der Kreatur befehlen, dich auf\nein Abenteuer zu begleiten, einen Ort zu bewachen oder ne\nBotschaft zu übermitteln. Ist sie dir jedoch feindlich gesinnt,\nso versucht sie, deine Worte zu verdrehen, um ihre eigenen\nZiele zu verfolgen. Wenn die Kreatur deine Anweisungen\nvollständig ausgeführt hat, bevor der Zauber endet, kehrt\nsie zu dir zurück und meldet Vollzug, sofern du dich auf\nKAPITEL     7 | ZAUBER      247\nderselben Existenzebene befindest. Falls nicht, kehrt\nsie an den Ort zurück, an dem du sie verpflichtet hast,\nund verbleibt dort, bis der Zauber endet.\nVerwenden von Zauberplätzen höheren Grades:\nDie Wirkungsdauer wird erhöht: bei einem Zauberplatzgrad\nvon 6 auf zehn Tage, bei einem Zauberplatzgrad von 7 auf\n30 Tage, bei einem Zauberplatzgrad von 8 auf 180 Tage,\nbei einem Zauberplatzgrad von 9 auf 366 Tage.", classes: ["bard","cleric","warlock","wizard"], isDefault: true },
  { id: 'blendendes', name: 'Blendendes', level: 3, school: 'Hervorrufung', page: 248, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Nahkampfwaffe oder einem\nwaffenlosen Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: 1 Minute\nDas Ziel des Schlags erleidet zusätzlich 3W8 gleißenden\nSchaden und ist blind, bis der Zauber endet. Das blinde\nZiel führt am Ende jedes seiner Züge einen Konstitutions-\nrettungswurf   aus. Bei einem Erfolg endet der Effekt.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der zusätzliche Schaden\num IW8 erhöht.", classes: ["paladin"], isDefault: true },
  { id: 'blindheit_taubheit', name: 'Blindheit/Taubheit', level: 2, school: 'Transmutation', page: 248, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V\nWirkungsdauer: 1 Minute\nEine Kreatur in Reichweite, die du schen kannst, muss\neinen Konstitutionsrettungswurf bestehen, oder sie ist für\ndie Wirkungsdauer blind oder taub (nach deiner Wahl).\nDas Ziel wiederholt den Rettungswurf  am Ende jedes\nseiner Züge. Bei einem Erfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","cleric","wizard"], isDefault: true },
  { id: 'blitz', name: 'Blitz', level: 3, school: 'Hervorrufung', page: 248, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Stück Fell und ein Kristallstab) | Wirkungsdauer: Unmittelbar\n\nDu schleuderst in einer 30 Meter langen und 1,5 Meter\nbreiten Linie, die von dir ausgeht, einen Blitz in eine\nRichtung deiner Wahl. Jede Kreatur in der Linie führt einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 8W6 Blitzschaden, anderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW6\nerhöht.\nKAPITEL        7 | ZAUBER", classes: ["wizard"], isDefault: true },
  { id: 'blitze_herbeirufen', name: 'Blitze herbeirufen', level: 3, school: 'Beschwörung', page: 248, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nAn einem Punkt in Reichweite über dir, den du sehen\nkannst, erscheint eine Sturmwolke. Sie hat die Form eines\ndrei Meter hohen Zylinders mit einem Radius von 18 Metern.\nWenn du den Zauber wirkst, wähle einen Punkt unter\nder Wolke aus, den du sehen kannst. Ein Blitz schlägt von\nder Wolke in diesen Punkt ein. Jede Kreatur im Abstand\nvon bis zu 1,5 Metern um diesem Punkt führt einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 3W10 Blitzschaden, anderenfalls die Hälfte.\nFür die Wirkungsdauer kannst du eine magische Aktion\nverwenden, um einen weiteren Blitz dieser Art einschlagen\nzu lassen. Dabei kannst du denselben Punkt oder einen\nanderen als Ziel auswählen.\nWenn du dich beim Wirken des Zaubers draußen aufhältst\nund ein Sturm herrscht, verleiht der Zauber dir Kontrolle\nüber diesen Sturm, anstatt einen neuen zu erschaffen.\nUnter diesen Umständen wird der Schaden des Zaubers\num IW10 erhöht.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW1O\nerhöht.", classes: ["druid"], isDefault: true },
  { id: 'blitzpfeil', name: 'Blitzpfeil', level: 3, school: 'Transmutation', page: 248, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Fernkampfwaffe getroffen oder\nverfehlt hast\nReichweite: Selbst\nKomponenten: V,G\nWirkungsdauer: Unmittelbar\nWenn dein Angriffdas Ziel trifft oder verfehlt, verwandeln\nsich die Waffe oder die Geschosse, die verwendet wurden,\nin einen Blitz. Anstatt Schaden oder andere Effekte\ndurch den Angriff erleidet das Ziel bei einem Treffer 4W8\nBlitzschaden, bei einem Fehlschlag die Hälfte. Jede Kreatur\nim Abstand von bis zu drei Metern vom Ziel führt dann einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 2W8 Blitzschaden, anderenfalls die Hälfte.\nDanach nehmen Waffe oder Geschosse wieder ihre\nnormale Form an.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden beider\nEffekte jeweils um IW8 erhöht.", classes: ["ranger"], isDefault: true },
  { id: 'boeser_blick', name: 'Böser Blick', level: 6, school: 'Nekromantie', page: 249, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Minute\nFür     die Wirkungsdauer werden deine Augen zu einer\ntiefschwarzen Leere.        Eine Kreatur deiner Wahl im Abstand\nvon bis zu 18 Metern von dir, die du sehen kannst, muss\neinen Weisheitsrettungswurf bestehen, oder sie erleidet für\ndie Wirkungsdauer\neinen der folgenden Effekte deiner Wahl.\nFür die Wirkungsdauer kannst du in jedem deine\neine magische Aktion ausführen, um eine andere Kreatur\nals Ziel auszuwählen. Du kannst jedoch keine Kreatur\nerneut als Ziel auswählen, die ihren Rettungswurf gegen\nden Zauber bestanden hat.\nKrank: Das Ziel ist vergiftet.\nPanik: Das Ziel ist verängstigt. Es muss in jedem seiner\nZüge die Spurt-Aktion ausführen und sich auf dem\nsichersten und kürzesten Weg von dir entfernen. Wenn\nsich das Ziel in einen Bereich mindestens 18 Meter von\ndir entfernt bewegt hat, von dem aus es dich nicht sehen\nkann, endet dieser Effekt.\nSchlaf: Das   Ziel ist bewusstlos. Es erwacht, wenn es\nSchaden erleidet oder eine andere Kreatur eine Aktion\nausführt, um es wachzurütteln.", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'botschaft', name: 'Botschaft', level: 0, school: 'Transmutation', page: 249, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: G, M (ein Stück Kupferdraht) | Wirkungsdauer: 1 Runde\n\nDu deutest auf eine Kreatur in Reichweite und flüsterst\neine Botschaft. Das Ziel (und nur dieses) hört die Botschaft\nund kann mit einem Flüstern antworten, das nur du h\nDu kannst diesen Zauber durch massive Gegenstände\nhindurch wirken, wenn du mit dem Ziel vertraut bist und\nweißt, dass es sich hinter der Barriere befindet. Magische\nStille, 30 Zentimeter Stein, Metall oder Holz sowie dünnes\nBleiblech blockieren den Zauber.", classes: ["bard","druid","sorcerer"], isDefault: true },
  { id: 'brennende_haende', name: 'Brennende Hände', level: 1, school: 'Hervorrufung', page: 249, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu verschießt ein dünnes Flammenband.\nJede Kreatur\nin einem Kegel von 4,5 Metern führt einen Geschicklich-\nkeitsrettungswurf aus. Scheitert der Wurf, so erleidet sie\n3W6 Feuerschaden, anderenfalls die Hälfte.\nBrennbare Gegenstände im Kegel, die nicht getragen\n‚oder gehalten werden, beginnen zu brennen.\nom                       ne                         —\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'celestisches_wesen', name: 'Celestisches Wesen', level: 5, school: 'Beschwörung', page: 249, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst einen Geist aus den Oberen Ebenen, der\nsich als Lichtsäule in einem zwölf Meter hohen Zylinder\nmit einem Radius von drei Metern um einen Punkt in\nReichweite manifestiert. Wähle bei jeder Kreatur im\nZylinder, die du sehen kannst, eine der folgenden Arten\nvon Licht aus, von der sie beschienen wird:\nHeilendes Licht: Das Ziel erhält Trefferpunkte in Höhe von\n4WI2 plus deinem Zauberwirken-Attributsmodifikator\nzurück.\nSengendes Licht: Das Ziel führt einen Geschicklichkeits-\nrettungswurf aus. Scheitert der Wurf, so erleidet es\n6W12 gleißenden Schaden, anderenfalls die Hälfte.\ndie Wirkungsdauer ist der Zylinder von strahlendem\nLicht erfüllt. Wenn du dich in deinem Zug bewegst, kannst\ndu auch den Zylinder bis zu neun Meter weit bewegen.\n‚Wann immer der Zylinder sich in den Bereich einer\n‚gt, die du sehen kannst, und wann immer\nt, die du sehen kannst, den Zylinder betritt\n‚oder ihren Zug dort beendet, kannst du sie in einer der\nLichtarten baden. Eine Kreatur kann von diesem Zauber\nnur einmal pro Zug betroffen sein.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 7. werden Heilung und Schaden\num 1W12 erhöht.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'chromatische_kugel', name: 'Chromatische Kugel', level: 1, school: 'Hervorrufung', page: 250, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein Diamant im Wert von\n\nmindestens 50 GM)\nWirkungsdauer: Unmittelbar\nDu schleuderst eine Energiekugel auf ein Ziel in Reichweite,\nWähle für die Art der Kugel Blitz, Feuer, Gift,   Kälte,\nSäure oder Schall aus und führe dann einen Fernkampf-\nZauberangriff gegen das Ziel aus. Bei einem Treffer erleidet\ndas Ziel 3W8 Schaden der ausgewählten Art.\nWenn du mit mindestens zwei der W8 dasselbe Ergebnis\nwürfelst, springtdie Kugel zu einem weiteren Ziel deiner\nWahl im Abstand von bis zu neun Metern vom Ziel. Führe\neinen Angriffswurf gegen das neue Ziel sowie einen neuen\nSchadenswurf aus. Die Kugel kann nicht noch einmal\nspringen, sofern du den Zauber nicht mit einem Zauberplatz\nab dem 2. Grad wirkst.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW8\nerhöht. Die Kugel kann höchstens so oft springen, wie      es\ndem Grad des verbrauchten Zauberplatzes entspricht, und\njede Kreatur kann nur einmal das Ziel dieses Zaubers       sein.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'dauerhafte_flamme', name: 'Dauerhafte Flamme', level: 2, school: 'Hervorrufung', page: 250, details: "Hervorrufungszauber 2. Grades (Druide, Kleriker, Magier)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (Rubinstaub im Wert von\nmindestens 50 GM, den der Zauber verbraucht)\n+2\nWirkungsdauer: Bis der Zauber gebannt wird\n+3   +3\nEine Flamme bricht aus einem Gegenstand hervor,\n16   +3   +3\nden du berührst. Der Effekt spendet in einem Radius\nvon sechs Metern helles Licht und in einem Radius von\nweiteren sechs Metern dämmriges Licht. Er wirkt wie\neine normale Flamme, erzeugt jedoch keine Wärme und\nverbraucht keinen Brennstoff. Die Flamme kann verdeckt\n‚oder verborgen, aber nicht erstickt oder gelöscht werden.", classes: ["druid","cleric","wizard"], isDefault: true },
  { id: 'der_macht_staerken', name: 'Der Macht: Stärken', level: 7, school: 'Verzauberung', page: 340, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu stärkst bis zu sechs Kreaturen in Reichweite,\ndie du sehen kannst. Der Zauber bietet 120 temporäre\nTrefferpunkte, die auf die Ziele des Z\nwerden.", classes: ["cleric"], isDefault: true },
  { id: 'dimensionstuer', name: 'Dimensionstür', level: 4, school: 'Beschwörung', page: 250, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 150 Meter\nKomponenten: V\nWirkungsdauer: Unmittelbar\nDu teleportierst dich an einen Ort in Reichweite. Dabei\ntriffst du genau am gewünschten Punkt ein. Es kann sich\num einen Zielort handeln, den du sehen oder dir vorstellen\nkannst oder den du beschreibst, indem du Entfernung und\nRichtung angibst (beispielsweise „60 Meter senkrecht\nnach unten“ oder „90 Meter nach Nordosten in einem\n45-Grad-Winkel nach oben“).\nück,\nDu kannst zusätzlich eine bereitwillige Kreatur\nteleportieren. Diese muss sich im Abstand von bis z\n1,5 Metern von dir befinden, wenn du dich teleportierst.\nSie gelangt in einen Bereich im Abstand von bis zu\n1,5 Metern von deinem      Zielbereich.\nWenn mindestens einer von euch in einem Bereich\neintreffen würde, der bereits vollständig von Gegenständen\noder   Kreaturen besetzt    ist, erleidet ihr jeweils 4W6\nEnergieschaden, und die Teleportation scheitert.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'dissonantes_fluestern', name: 'Dissonantes Flüstern', level: 1, school: 'Verzauberung', page: 251, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nEine Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, hört im Geiste eine misstönende Melodie. Das Ziel\nführt einen Weisheitsrettungswurf\naus. Scheitert der Wurf,\nso erleidet das Ziel 3W6 psychischen Schaden und muss\nsofort seine Reaktion verwenden, sofern verfügbar, um sich\nso weit wie möglich von dir zu entfernen. Dabei nimmt es\ndie sicherste Route. Bei einem erfolgreichen Rettungswurf\nerleidet das Ziel nur halb so viel Schaden.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.\nPei:        74\n4             NE MENSCHLIEME ZauBerın zUCHTIGT\nGnuuLEMIT DER UNBERECHENBAREN        ww\nNERGIE EINER CHromArIscnen Kuser.\nir     Me       2         \\   Eu", classes: ["bard"], isDefault: true },
  { id: 'dolchwolke', name: 'Dolchwolke', level: 2, school: 'Beschwörung', page: 251, details: "örades (Barde, Hexenmeister, Magier,\nZauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V, G, M (eine Glasscherbe)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu beschwörst wirbelnde Dolche in einem Würfel mit\n1,5 Metern Kantenlänge um einen Punkt in Reichweite.\nJede Kreatur in diesem Bereich erleidet AW4 Hiebschaden.\ntur erleidet diesen Schaden auch dann, wenn der\nch in ihren Bereich bewegt, wenn die Kreatur den\nWürfel betritt oder ihren Zug darin beendet. Eine Kreatur\nerleidet diesen Schaden nur einmal pro Zug.\nIn deinen folgenden Zügen kannst du eine magische\nAktion ausführen, um den Würfel bis zu neun Meter weit\nzu teleportieren.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um 2W4\nerhöht.", classes: ["warlock","wizard"], isDefault: true },
  { id: 'donnerndes_niederstrecken', name: 'Donnerndes Niederstrecken', level: 1, school: 'Hervorrufung', page: 252, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn du\n\nein Ziel mit einer Nahkampfwaffe oder einem waffenlosen\nAngriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Unmittelbar\nDein Hieb donnert auf eine Hörweite von bis zu 90 Metern\nvon dir, und das Ziel erleidet zusätzlich 2W6 Schallschaden\ndurch den Angriff. Wenn das Ziel eine Kreatur ist, muss es\naußerdem einen Stärkerettungswurf bestehen, oder es wird\num bis zu drei Meter von dir weg- und umgestoßen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.", classes: ["paladin"], isDefault: true },
  { id: 'donnerschlag', name: 'Donnerschlag', level: 0, school: 'Hervorrufung', page: 241, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: 5\nWirkungsdauer: Unmittelbar\n‚Jede Kreatur in einer Ausströmung von 1,5 Metern, die von\ndir ausgeht, muss einen Konstitutionsrettungswurf bestehen,\noder sie erleidet 1W6 Schallschaden. Der Donnerhall des\nZaubers ist bis zu 30 Meter weit zu hören.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n16 erhöht, wenn du die 5. (2W6), die 11. (3W6) und die\n17. (4W6) Stufe erreichst.", classes: ["bard","druid","warlock","sorcerer"], isDefault: true },
  { id: 'donnerwoge', name: 'Donnerwoge', level: 1, school: 'Hervorrufung', page: 252, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nDu entfesselst eine Welle aus donnernder Energie. Alle\nKreaturen in einem Würfel mit 4,5 Metern Kantenlänge,\nder von dir ausgeht, führen einen Konstitutionsrettungs\nwurf aus. Scheitert der Wurf, so erleidet eine Kreatur 2W8\nSchallschaden und wird drei Meter von dir weggestoßen.\nBei einem erfolgreichen Rettungswurf erleidet die Kreatur\nnur halb so viel Schaden.\nAußerdem werden Gegenstände, die sich vollständig\ninnerhalb des Würfels befinden und nicht fixiert sind,\ndrei Meter von dir weggestoßen, und der Donnerschlag\nist im Abstand von bis zu 90 Metern zu hören.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW8\nerhöht.\nKAPITEL     7 | ZAUBER", classes: ["bard","sorcerer"], isDefault: true },
  { id: 'dornenhagel', name: 'Dornenhagel', level: 1, school: 'Beschwörung', page: 252, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Fernkampfwaffe getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Unmittelbar\nWenn du die Kreatur triffst, lässt dieser Zauber einen\nDornenhagel auf sie niederprasseln, der von deiner Fern-\nkampfwaffe oder deinen Geschossen ausgeht. Das Ziel des\nAngriffs und jede Kreaturim Abstand von bis zu 1,5 Metern\nvon ihm führen einen Geschicklichkeitsrettungswurf aus.\nScheitert der Wurf, so erleidet die Kreatur IW10 Stic\nschaden, anderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW1O\nerhöht.", classes: ["ranger"], isDefault: true },
  { id: 'dornenpeitsche', name: 'Dornenpeitsche', level: 0, school: 'Transmutation', page: 252, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (Stängel einer Dornenpflanze) | Wirkungsdauer: Unmittelbar\n\nDu erzeugst eine rankenartige Peitsche, die mit Dornen\nbedeckt ist und auf deinen Befehl hin nach einer Kreatur in\nReichweite schlägt.     Führe einen Nahkampf-Zauberangriff\ngegen das Ziel aus. Bei einem Treffer erleidet das Ziel IW6\nStichschaden, und wenn es von höchstens großer Größe\nist, kannst du es bis zu drei Meter weit zu dir   ziehen.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W6 erhöht, wenn du die 5. (2W6), die 11. (3W6) und die\n17. (4W6) Stufe erreichst.", classes: ["druid"], isDefault: true },
  { id: 'dornenwand', name: 'Dornenwand', level: 6, school: 'Beschwörung', page: 252, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Handvoll Dornen) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst eine Wand aus verworrenem Gestrüpp mit\nnadelspitzen Dornen. Die Wand erscheint auf einer festen\nOberfläche in Reichweite und bleibt für die Wirkungsdauer\nbestehen. Die Wand kann bis zu 18 Meter lang, drei Meter\nhoch und 1,5 Meter dick sein. Alternativ kannst du eine\nringförmige Wand mit einem Radius von drei Metern\nerschaffen, die bis zu sechs Meter hoch und 1,5 Meter dick\nist. Die Wand blockiert die Sichtlinie.\nWenn die Wand erscheint, führt jede Kreatur in ihrem\nBereich einen Geschicklichkeitsrettungswurf   aus. Scheitert\nder Wurf, so erleidet die Kreatur 7W8 Stichschaden,\nanderenfalls die Hälfte\nEine Kreatur kann die Dornenwand durchdringen,\njedoch nur langsam und unter Schmerzen. Für jeden\nMeter, den sie sich durch die Wand bewegt, muss sie\nvier Meter ihrer Bewegungsrate verbrauchen. Wenn eine\nKreatur außerdem in einem Zug die Dornenwand erstmals\nbetritt oder ihren Zug darin beendet, führt sie einen\nGeschicklichkeitsrettungswurf    aus. Scheitert der Wurf,\nso erleidet sie 78 Hiebschaden, anderenfalls die Hälfte.\nEine Kreatur kann diesen Rettungswurf\nZug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. werden beide Schadensarten\num IWS erhöht.", classes: ["druid"], isDefault: true },
  { id: 'dornenwuchs', name: 'Dornenwuchs', level: 2, school: 'Transmutation', page: 253, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (sieben Dornen) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nIn einem Radius von sechs Metern um einen Punkt in\nReichweite wird der Boden von harten Stacheln und Dornen\nüberwuchert. Der Bereich wird für die Wirkungsdauer\nzu schwierigem Gelände. Bewegt sich eine Kreatur in\noder durch den Bereich, so erleidet sie pro zurückgelegten\n1,5 Metern 2WA Stichschaden.\nDie      Verwandlung des Bodens ist als natürlich getarnt\nJede Kreatur, die den Bereich beim Wirken des Zaubers nicht\nsehen kann, muss die Suchen-Aktion ausführen und einen\nWeisheitswurf (Überlebenskunst oder Wahrnehmung)\ngegen deinen Zauberrettungswurf‘SG ausführen. Bei einem\nErfolg erkennt sie das Gelände vor dem Betreten als\ngefährlich.", classes: ["druid"], isDefault: true },
  { id: 'drachen_herbeirufen', name: 'Drachen Herbeirufen', level: 5, school: 'Beschwörung', page: 253, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Gegenstand mit eingraviertem\n\nDrachenbildnis im Wert von mindestens 500 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen Drachengeist herbei.   Er     heint in einem\nfreien Bereich in Reichweite, den du sehen kannst, und\nverwendet den Wertekasten eines Drakonischen Geists.\nDie Kreatur verschwindet, wenn ihre Trefferpunkte\nauf O sinken oder der Zauber endet.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nist direkt nach dir am Zug. Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befichlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades: Verwende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.\nnur einmal pro\nDRAKONISCHER GEIST\nGroßer Drache, neutral\nRK 14 + Zaubergrad\nTP 50 + 10 für jeden Zaubergrad ab dem 6\nBewegungsrate 9 m, Fliegen 18 m, Schwimmen 9 m\nSTÄ   19   +4   +4    Ges   14   +2   +2       Kon   17   +3   43\nInt   10   +0   +0    Wei   14   +2   +2       CHal4      +2   +2\nResistenzen Blitz, Feuer, Gift, Kälte, Säure\nImmunitäten Bezaubert, Verängstigt, Vergiftet\nSinne Blindsicht 9 m, Dunkelsicht 18 m, Passive\nWahrnehmung 12\nSprachen Drakonisch, versteht die Sprachen, die du kennst\nHG - (EP0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nGemeinsame Resistenzen: Wenn du den Geist beschwörst,\nwähle eine seiner Resistenzen aus. Du bist gegen die\nausgewählte Schadensart resistent, bis der Zauber endet.\nAKTIONEN\nMehrfachangriff: Der Geist führt eine Anzahl von Zerfetzen-\nAngriffen in Höhe der Hälfte des Zaubergrades (abgerundet)\naus und setzt seine Odemwaffe ein.\nZerfetzen: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite drei Meter.\nTreffer: 1W6+4 + Zaubergrad Stichschaden.\nOdemwaffe: Geschicklichkeitsrettungswurf: Der SG entspricht\ndeinem Zauberrettungswurf-SG, alle Kreaturen in einem\nKegel von neun Metern. Misserfolg: 2W6 Schaden von einer\nArt, gegen die dieser Geist resistent ist (nach deiner Wahl\nbeim Wirken des Zaubers). Erfolg: Halber Schaden.\nKAPITEL\n7 |                 ZAUBER   253", classes: ["wizard"], isDefault: true },
  { id: 'drachenodem', name: 'Drachenodem', level: 2, school: 'Transmutation', page: 246, details: "Zeitaufwand: Bonusaktion | Reichweite: Berührung | Komponenten: V, G, M (eine scharfe Pfefferschote) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu berührst eine bereitwillige Kreatur und wählst Blit\nFeuer, Gift, Kälte oder Säure aus. Bis der Zauber ende\nkann das Ziel eine magische Aktion ausführen, um einen\nKegel von 4,5 Metern auszuatmen. Jede Kreatur in diese\nBereich führt einen Geschicklichkeitsrettungswurf\nScheitert der Wurf, so erleidet sie 3W6 Schaden der\nausgewählten Art, anderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um IW6\nerhöht.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'drawmijs_sofortige_herbeizauberung', name: 'Drawmijs sofortige Herbeizauberung', level: 6, school: 'Beschwörung', page: 254, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Berührung | Komponenten: V, G, M (ein Saphir im Wert von mindesten\n\n1.000. GM)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu berührst den Saphir, den du zum Wirken verwendest,\nsowie einen Gegenstand, der höchstens 4,5 Kilogramm\nwiegt und keine größere Abmessung als 1,8 Meter hat.\nDer Zauber hinterlässt eine unsichtbare Markierung am\nGegenstand und schreibt den Namen des Gegenstands\nunsichtbar in den Saphir ein. Jedes Mal, wenn du diesen\nZauber wirkst, musst du einen anderen Saphir verwenden.\nDanach kannst du eine magische Aktion ausführen,\num den Namen des Gegenstands auszusprechen und den\nSaphir zu zerstören. Der    Gegenstand erscheint unabhängig\nvon seiner physischen oder planaren Entfernung sofort in\ndeiner Hand, und der Zauber endet.\nWenn eine andere Kreatur den Gegenstand hält oder\nträgt, wird er nicht transportiert, wenn der Saphir zerstört\nwird. Stattdessen erfährst du, wer die Kreatur ist, die ihn\nbei sich hat, und wo sie sich aktuell befindet.", classes: ["wizard"], isDefault: true },
  { id: 'druidenkunst', name: 'Druidenkunst', level: 0, school: 'Transmutation', page: 254, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu flüsterst den Geistern der Natur zu und erzeugst\nin Reichweite einen der folgenden magischen Effekte.\nWettersensor: Du erschaffst einen winzigen, harmlosen\nsensorischen Effekt, der das Wetter an deinem Aufent-\nhaltsort in den nächsten 24 Stunden vorhersagt. Der Effekt\nkann sich als goldene Kugel für einen wolkenlosen Himmel,\nals Wolke für Regen, als Schneeflocken für Schnee oder\ndergleichen manifestieren. Dieser Effekt hält eine Run\nlangan.\n254    KAPITEL 7 |       ZAUBER\nEin FEENGEIST WIRKT,\nDRUIDENKUNST,\num BLUMEN ERBLÜHEN\nz,\nt,\naus.\nErblühen: Du bewirkst, dass sofort eine Blume erblüht,\nsich eine Samenkapsel oder eine Blattknospe öffnet.\nSensorischer Effekt: Du erzeugst einen harmlosen senso-\nrischen Effekt, beispielsweise fallende Blätter, geisterhafte\ntanzende Feenwesen, eine sanfte Brise, die Geräusche\neines       Tieres oder leichten Stinktiergeruch. Der Effekt\nmuss in einen Würfel mit 1,5 Metern Kantenlänge passen.\nFeuerspiel: Du entzündest oder löschst eine Kerze,\neine Fackel oder ein Lagerfeuer.", classes: ["druid"], isDefault: true },
  { id: 'duerre', name: 'Dürre', level: 4, school: 'Nekromantie', page: 255, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nEine Kreatur in Reichweite, die du sehen kannst,\nführt einen Konstitutionsrettungswurf aus. Scheitert\nder Wurf, so erleidet sie 8W8 nekrotischen Schaden,\nanderenfalls die Hälfte. Bei Pflanzenkreaturen scheitert\nder Rettungswurf automatisch.\niele alternativ auf eine nichtmagische Pflanze, die keine\nKreatur ist (beispielsweise Baum oder Strauch). Sie    führt\nkeinen Rettungswurf aus, sondern verdorrt und stirbt.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. wird der Schaden um IW8\nerhöht.", classes: ["druid","warlock","sorcerer"], isDefault: true },
  { id: 'dunkelheit', name: 'Dunkelheit', level: 2, school: 'Hervorrufung', page: 254, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, M (Fledermausfell und ein Kohlenstück) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer breitet sich magische Dunkelheit\nvon einem Punkt in Reichweite zu einer Kugel mit einem\nRadius von 4,5 Metern aus. Sie kann weder mit Dunkelsicht\ndurchdrungen noch durch nichtmagische Lichtquellen\nerhellt werden.\nAlternativ kannst du den Zauber auf einen Gegenstand\nwirken, der nicht getragen oder gehalten wird. In diesem\nFall erfüllt die Dunkelheit eine Ausströmung von 4,5 Metern\num den Gegenstand. Wird der Gegenstand mit etwas\nUndurchsichtigem wie einer Schüssel oder einem Helm\nbedeckt, so wird die Dunkelheit blockiert.\nWenn sich der Wirkungsbereich dieses Zaubers mit einem\nBereich hellen oder dämmrigen Lichts überschneidet, das\ndurch einen Zauber des höchstens 2. Grades erzeugt wurde,\nso wird der andere Zauber gebannt.", classes: ["bard","warlock","wizard","sorcerer"], isDefault: true },
  { id: 'dunkelsicht', name: 'Dunkelsicht', level: 2, school: 'Transmutation', page: 254, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine getrocknete Karotte)\nWirkungsdauer: 8 Stunden\nFür die Wirkungsdauer hat eine bereitwillige Kreatur, die du\nberührst, Dunkelsicht mit einer Reichweite von 45 Metern.\nde\na____", classes: ["druid","wizard"], isDefault: true },
  { id: 'ebenenwechsel', name: 'Ebenenwechsel', level: 7, school: 'Beschwörung', page: 255, details: "Kleriker, Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite:    Berührung\nKomponenten: V, G, M (eine gegabelte Metallrute im Wert\nvon mindestens 250 GM, die auf eine Existenzebene\neingestimmt ist)\nWirkungsdauer: Unmittelbar\nDieser Zauber transportiert dich und bis zu acht\nbereitwillige Kreaturen, die sich in einem Kreis an den\nHänden halten, auf eine andere         tenzebene. Du kannst\neinen allgemeinen Zielort bestimmten, beispielsweise die\nMessingstadt auf der Elementarebene des Feuers oder\nden Palast von Dispater auf der zweiten Ebene der Neun\nHöllen. Ihr erscheint am Ziel oder in dessen Nähe nach\nErmessen des SL.\nWenn du die Siegelsequenz eines Kreises der\nTeleportation auf einer anderen Existenzebene kennst,\nkann dich der Zauber zu diesem Kreis bringen.  Ist der\nKreis der Teleportation zu klein für alle transportieren\nKreaturen, so erscheinen sie im nächsten freien Bereich\nneben dem Kreis.", classes: ["cleric","warlock","wizard"], isDefault: true },
  { id: 'einfache_illusion', name: 'Einfache Illusion', level: 0, school: 'Illusion', page: 255, details: "der Illusion (Barde, Hexenmeister, Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: G, M (ein Stück Vlies)\nWirkungsdauer: 1 Minute\nDu erschaffst für die Wirkungsdauer ein Geräusch oder\ndas Abbild eines Gegenstands in Reichweite. Die jeweiligen\nEffekte sind unten beschrieben. Die Illusion endet, wenn\ndu diesen Zauber erneut wirkst.\nEine Kreatur, die das Geräusch oder Abbild mit der\nStudieren-Aktion untersucht, kann die Illusion mit einem\nerfolgreichen Intelligenzwurf (Nachforschungen) gegen\ndeinen Zauberrettungswurf-SG als solche erkennen\nm                    U                            ———\nIn diesem Fall wird die Illusion für sie weniger deutlich\nwahrnehmbar.\nGeräusch: Die Lautstärke des Geräuschs kann so leise\nwie ein Flüstern oder so laut wie ein Schrei sein. Dies\nkann deine Stimme oder die einer anderen Person sein,\naber auch Löwengebrüll, Trommeln oder ein anderes\nbeliebiges Geräusch. Für die Wirkungsdauer kannst du\neinen durchgehenden Laut oder unterschiedliche kurze\nLaute erzeugen.\nBild: Das Abbild eines Gegenstands - beispielsweise ein\nStuhl, schlammige Fußabdrücke oder eine Truhe - darf\nnicht größer als ein Würfel mit 1,5 Metern Kantenlänge sein.\nEs kann weder Geräusche noch Gerüche, Licht oder andere\nsensorische Effekte erzeugen. Physische Interaktionen mit\ndem Abbild enttarnen es als Illusion, da Dinge es einfach\ndurchdringen können.", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'einfluesterung', name: 'Einflüsterung', level: 2, school: 'Verzauberung', page: 255, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, M (ein Tropfen Honig)\nWirkungsdauer: Konzentration, bis zu 8 Stunden\nDu schlägst einer Kreatur in Reichweite, die du schen kannst\nund die dich hören und verstehen kann, mit höchstens\n25 Worten eine Vorgehensweise vor. Der Vorschlag muss\nrealistisch klingen und darf nichts enthalten, was dem\nZiel oder seinen Verbündeten Schaden zufügen würde.\nDu könntest beispielsweise sagen: „Holt den Schlüssel\nzur Schatzkammer des Kults und gebt ihn mir.“ Oder\ndu könntest sagen: „Hört aufzu kämpfen, verlasst diese\nBibliothek friedlich und kehrt nicht zurück.“\nDas Ziel muss einen Weisheitsrettungswurf bestehen,\noder es ist für die Wirkungsdauer — oder bis du oder deine\nVerbündeten ihm Schaden zufügen - bezaubert. Das\nbezauberte Ziel führt den Vorschlag nach besten Kı           ten\naus. Die vorgeschlagene Aktivität kann        während der\ngesamten Wirkungsdauer fortgesetzt werden. Wenn sie\njedoch in kürzerer Zeit abgeschlossen werden kann, endet\nder Zauber beim Ziel, sobald es die Aktivität ausgeführt hat.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'einkerkerung', name: 'Einkerkerung', level: 9, school: 'Abwehr', page: 255, details: "Zeitaufwand: 1 Minute | Reichweite: 9 Meter | Komponenten: V, G, M (eine Statuette in Gestalt des Ziels\n\nim Wert von mindestens 5.000 GM)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu erschaffst magische Fesseln, um eine Kreatur in\nReichweite festzusetzen, die du sehen kannst.     Das Ziel\nmuss einen Weisheitsrettungswurf ausführen. Bei einem\nerfolgreichen Rettungswurf ist das Ziel nicht betroffen,\nund es ist in den nächsten 24 Stunden gegen diesen Zauber\nimmun. Scheitert der Wurf, so wird das Ziel eingesperrt\nEin eingesperrtes Ziel muss nicht atmen, essen und trinken,\nund es altert nicht. Erkenntniszauber können das Ziel weder\norten noch wahrnehmen, und das Ziel kann sich nicht\nteleportieren.\nBis der Zauber endet, ist das Ziel außerdem von ein\nder folgenden Effekte (nach deiner Wahl) betroffen:\nAbgesichertes Gefängnis: Das Ziel ist in einer Halbebe\ngefangen, die gegen Teleportation und Ebenenreisen\ngeschützt ist. Bei der Halbebene kann es\nLabyrinth, einen       Käfig, einen Turm oder Ähnlic\ndeiner Wahl handeln.\nAnketten: Fest im Boden verankerte Ketten halten das\nZiel fest. Das Ziel ist festgesetzt und kann auf kei\nWeise bewegt werden.\nBegräbnis:    Das Ziel wird unter der Erde in einer ho\nKugel aus magischer Energie begraben, die gerade gro\ngenug für das Ziel ist. Nichts kann die Kugel durchd\nSchlummer: Das Ziel ist bewusstlos und kann nicht\n‚geweckt werden.\nWinziges Gefängnis:      Das Ziel nimmt eine Größe von\n2,5 Zentimetern an und wird in einem unzerstörbaren\nEdelstein oder einem ähnlichen Gegenstand eingesperr\nLicht kann den Edelstein durchdringen. So kann das\nnach draußen blicken, und andere Kreaturen können\nhineinsehen. Ansonsten kann den Edelstein jedoch\nnichts durchdringen, auch nicht Teleportation oder\nEbenenreisen.\nDen Zauber beenden: Wenn du den Zauber wirkst, kannst\ndu einen Auslöser festlegen, der ihn beendet. Der Auslöser\nkann so spezifisch oder komplex sein, wie du möchtest\nDer SL muss jedoch bestätigen, dass sein Eintreten innerhalb\nder nächsten zehn Jahre wahrscheinlichist. Es muss sich\num eine beobachtbare Aktion handeln, beispielsweise eine\nbestimmte Opferung im Tempel deiner Gottheit, die Rett\ndeiner großen Liebe oder der Sieg über ein bestimmtes\nMonster.\nDer Zauber Magie bannen kann diesen Zauber nur\nbeenden, wenn er mit einem Zauberplatz des 9. Grades\nentweder auf das Gefängnis oder auf die Komponente\ngewirkt wird, die beim Wirken dieses Zaubers verwendet\nwurde.", classes: ["warlock","wizard"], isDefault: true },
  { id: 'einswerden_mit_der_natur', name: 'Einswerden Mit Der Natur', level: 5, school: 'Erkenntnis', page: 256, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu kommunizierst mit Naturgeistern und erlangst\nWissen über    deine Umgebung. Im Freien gewährt dir der\nZauber Wissen über den Bereich im Abstand von bis zu\n4,8 Kilometern von dir. In Höhlen und anderen natürlic\nunterirdischen Umgebungen beträgt der Radius 90 Meter.\nDer Zauber funktioniert nicht in Gebieten, in denen die\nNatur durch Bauten ersetzt wurde, beispielsweise in Burgen\nund Ansiedlungen.\nWähle drei der folgenden Optionen aus. Du erfährst\ndiese Fakten, sofern sie zum Bereich des Zaubers gehören:\n- Orte von Ansiedlungen\n» Orte von Portalen oder anderen Existenzebenen\n« Ort einer Kreatur mit einem Herausforderungsgrad von\nmindestens 10 (nach Wahl des SL), die ein celestisch\nWesen, ein Elementar, ein Feenwesen, ein Unhold oder\nein Untoter ist\n256   KAPITEL       7 |   ZAUBER\nem\nne\nsich um ein\nhes nach\nne\nhlen\nringen.\n+ Die häufigste Art von Pflanze, Mineral oder Tier\n(nach deiner Wahl)\n« Orte von Gewässern\nZi\nDu könntest beispielsweise den Ort eines mächtigen\nMonsters im Bereich, den Ort von Gewässern sowie den\nOrt von Dörfern erfahren.", classes: ["druid","ranger"], isDefault: true },
  { id: 'eismesser', name: 'Eismesser', level: 1, school: 'Beschwörung', page: 256, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: G, M (ein Tropfen Wasser oder ein Stück Eis) | Wirkungsdauer: Unmittelbar\n\nung\nDu erzeugst eine Eisscherbe und schleuderst sie auf\neine Kreatur in Reichweite. Führe einen Fernkampf\nZauberangriff gegen das Ziel aus. Bei einem Treffer erleidet\ndas Ziel IWIO Stichschaden. Nach dem Wurf explodiert die\nScherbe, ob sie getroffen hat oder nicht. Das Ziel und jede\nKreatur im Abstand von bis zu 1,5 Metern von ihm müssen\neinen Geschicklichkeitsrettungswurf bestehen, oder sie\nerleiden 2W6 Kälteschaden\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Kälteschaden um\n1W6 erhöht.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'eissturm', name: 'Eissturm', level: 4, school: 'Hervorrufung', page: 256, details: "Zeitaufwand: Aktion | Reichweite: 90 Meter | Komponenten: V, G, M (ein Fausthandschuh)\n\nhen\nWirkungsdauer: Unmittelbar\nIn einem zwölf Meter hohen Zylinder mit einem Radius\nvon sechs Metern um einen Punkt in Reichweite\nfällt Hagel. Jede Kreatur im Zylinder führt einen\nGeschicklichkeitsrettungswurf\naus. Scheitert der Wurf,\nso erleidet die Kreatur 2WIO Wuchtschaden und 4W6\nKälteschaden, anderenfalls die Hälfte.\nDie Hagelkörner machen den Boden im Zylinder bis zum\nEnde deines nächsten Zugs zu schwierigem Gelände.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nes\nZauberplatzgrad über dem 4. wird der Wuchtschaden um\n1WI0 erhöht.\n7,           Eee", classes: ["sorcerer"], isDefault: true },
  { id: 'eiswand', name: 'Eiswand', level: 6, school: 'Hervorrufung', page: 257, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (ein Stück Quarz) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst auf einer festen Oberfläche in Reichweite eine\nEiswand. Du kannst sie auch zu einer halbkugelförmigen\nKuppel oder zu einer Kugel mit einem Radius von bis zu\ndrei Metern formen, oder du kannst eine flache Oberfläche\naus zehn Platten mitje drei Metern Kantenlänge erschaffen.\nJede Platte muss an eine andere angrenzen. Die Wand\nist in jeder Form 30 Zentimeter dick und bleibt für die\nWirkungsdauer bestehen.\nErschaffst du die Wand so, dass sie den Bereich einer\nKreatur durchdringt, so wird die Kreatur auf eine Seite\nder Wand (nach deiner Wahl) gestoßen und führt einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 10W6 Kälteschaden, anderenfalls die Hälfte.\nDie Wand ist ein Gegenstand, der beschädigt und somit\ndurchbrochen werden kann. Sie besitzt eine RK von 12\nund 30 Trefferpunkte pro Abschnitt von drei Metern.\nSie ist gegen Giftschaden, Kälteschaden und psychischen\nSchaden immun und anfällig für Feuerschaden. Sinken die\nTrefferpunkte eines Abschnitts von drei Metern der Wand\nauf 0, so wird dieser Abschnitt zerstört und hinterlässt in\nseinem Bereich eine eisige Luftschicht.\nEine Kreatur, die sich erstmals in einem Zug durch\ndie kalte Luftschicht bewegt, führt einen Konstitutions-\nrettungswurf aus. Scheitert der Wurf, so erleidet sie 5W6\nKälteschaden, anderenfalls die Hälfte\nVerwenden von Zauberplätzen höheren Grade:\nZauberplatzgrad über dem 6. wird der Schaden, den die\nWand beim\nSchaden beim Durchqueren      der eisigen Luftschicht wird\num IW6 erhöht.", classes: ["wizard"], isDefault: true },
  { id: 'elementalismus', name: 'Elementalismus', level: 0, school: 'Transmutation', page: 257, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu kontrollierst die    Elemente und erzeugst in Reichweite\neinen der folgenden Effekte.\nElement formen: Du lässt eine Menge von Erde, Sand,\nFeuer, Rauch, Nebel oder Wasser, die in einen Würfel mit\n30 Zentimetern Kantenlänge passt, eine Stunde lang eine\ngrobe Gestalt annehmen (beispielsweise die einer Kreatur).\nErde anlocken: Du erzeugst eine dünne Staub- oder\nSandschicht, die Oberflächen in einem Bereich von\n2,3 Quadratmetern bedeckt, oder du lässt in einem\nFlecken Erde oder Sand ein einzelnes Wort in deiner\nHandschrift erscheinen.\nFeuer anlocken: Du erzeugst in einem Würfel mit\n1,5 Metern   Kantenlänge   eine dünne   Wolke\nFunken und farbigem duftendem Rauch. Du wählst Farbe\nund Duft aus. Die Funken können Kerzen, Fackeln und\n—_             u                          u       _____20C\nLampen im Bereich entzünden. Der Duft des Rauchs bleibt\neine Minute lang erhalten.\nLuft anlocken: Du erzeugst in einem Würfel mit 1,5 Metern\nKantenlänge einen Windstoß, der stark genug ist, um Stoff\nund Laub zu bewegen, Staub aufzuwirbeln und offene Türen\nund Fensterläden zu schließen. Türen und Fensterläden,\ndie von jemandem oder etwas festgehalten werden, sind\nnicht betroffen.\nWasser anlocken: Du erzeugst in einem Würfel mit\n1,5 Metern Kantenlänge kühlen Nebel, der Kreaturen\nund Gegenstände benetzt. Alternativ erzeugstdu eine\nTasse sauberen Wassers entweder in einem Behälter oder\nauf einer Oberfläche. Das Wasser ist nach einer Minute\nverdampft", classes: ["druid","sorcerer","wizard"], isDefault: true },
  { id: 'elementar_beschwoeren', name: 'Elementar Beschwören', level: 5, school: 'Beschwörung', page: 257, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst einen großen immateriellen Geist von\nden Elementarebenen, der in einem freien Bereich in\nReichweite erscheint. Wähle das Element des Geistes aus,\ndurch das seine Schadensart bestimmt wird: Erde (Schall),\nFeuer (Feuer), Luft (Blitz) oder Wasser (Kälte). Der Geist\nbleibt für die Wirkungsdauer bestehen.\nWann immer eine Kreatur, die du sehen kannst, den\nBereich des Geistes betritt oder ihren Zug im Abstand von\nbis zu 1,5 Metern    vom Geist   beginnt, kannst du die Kreatur\nzu einem Geschicklichkeitsrettungswurf zwingen, sofern\nder Geist keine Kreatur festgesetzt hat. Scheitert der Wurf,\nso erleidet das Ziel 8W8 Schadenje nach Art des Geists und\nist festgesetzt, bis der Zauber endet. Das festgesetzte Ziel\nwiederholt den Rettungswurfzu Beginn jedes seiner Züge.\nScheitert der Wurf, so erleidet das Ziel AW8 Schadenje nach\nArt des Geists. Bei einem erfolgreichen Rettungswurf ist\ndas Ziel nicht mehr vom Geist fes gesetzt.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Schaden um 2W8\nerhöht.", classes: ["druid","wizard"], isDefault: true },
  { id: 'elementar_herbeirufen', name: 'Elementar herbeirufen', level: 4, school: 'Beschwörung', page: 257, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (Luft, ein Kiesel, Asche und Wasser\n\nin einer Phiole mit Goldintarsie im Wert von mindestens\n400 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen Elementargeist herbei.      Er erscheint in\neinem freien Bereich in Reichweite, den du sehen kannst,\nund verwendet den Wertekasten eines Elementargeists.\nWenn du den Zauber wirkst, entscheide dich       ein\nElement: Erde, Feuer, Luft oder Wasser. Die Kreatur hat\naus harmlosen\neine zweibeinige, vom ausgewählten Element umhüllte\nErscheinung. Durch das Element werden einige Details im\nKAPITEL     7 |   ZAUBER\nELEMENTARGEIST\nMittelgroßer Elementar, neutral\nRK 11 + Zaubergrad\nTP 50 + 10 für jeden Zaubergrad ab dem 5.\nBewegungsrate 12 m, Graben 12 m (nur Erde), Fliegen 12 m\n(Schweben, nur Luft), Schwimmen 12 m (nur Wasser)\nSTÄ   18   +44   +4   Ges    15   +2   +2   Kon   17   +3\nInT   4    -3    -3   Wei    10   +0   +0   CHA   16   +3\nResistenzen Säure (nur Wasser), Blitz und Schall (nur Luft),\nStichschaden und Hiebschaden (nur Erde)\nImmunitäten Feuer (nur Feuer), Gift; Erschöpft, Gelähmt,\nVergiftet, Versteinert\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Urtümlich, versteht die Sprachen, die du kennst\nG - (EP 0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\n‚Amorphe Gestalt (nur Feuer, Luft und Wasser): Der Geist\nkann sich durch einen engen Bereich mit einer Breite von\nnur 2,5 Zentimetern bewegen, ohne dass dieser für ihn als\nschwieriges Gelände zählt.\nAKTIONEN\nMehrfachangriff: Der Geist führt eine Anzahl von Hiebangriffen\naus, die der Hälfte des Zaubergrads entspricht (abgerundet).\nHieb: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: \\W10+4 + Zaubergrad Wuchtschaden (nur Erde),\nKälteschaden (nur Wasser), Blitzschaden (nur Luft) oder\nFeuerschaden (nur Feuer).\nWertekasten bestimmt. Die Kreatur verschwindet, wenn\nihre Trefferpunkte auf O sinken oder der Zauber endet.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nist direkt nach dir am Zug. Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades:\nVerwende den Zauberplatzgrad als Zaubergrad im\nWertekasten.", classes: ["druid","ranger","wizard"], isDefault: true },
  { id: 'elementare_waffe', name: 'Elementare Waffe', level: 3, school: 'Transmutation', page: 258, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDurch deine Berührung wird eine nichtmagische Waffe\nzu einer magischen Waffe. Wähle eine der folgenden\nSchadensarten aus: Blitz, Feuer, Kälte, Säure oder Schall\nFür die Wirkungsdauer hat die Waffe einen Bonus von +1 auf\nAngriffswürfe und bewirkt bei einem Treffer zusätzlich IWA\nSchaden der ausgewählten Art.\nVerwenden von Zauberplätzen höheren Grades:\nBei einem Zauberplatz des 5.-6. Grades wird der Bonus auf\nAngriffswürfe auf +2 erhöht, und der zusätzliche Schaden\nwird auf 2WA4 erhöht. Bei einem Zauberplatz ab dem\n7. Grad wird der Bonus auf +3 und der zusätzliche Schaden\nauf 3WA erhöht.", classes: ["paladin","druid","ranger"], isDefault: true },
  { id: 'energiekaefig', name: 'Energiekäfig', level: 7, school: 'Hervorrufung', page: 258, details: "Zeitaufwand: Aktion | Reichweite: 30 Meter | Komponenten: V, G, M (Rubinstaub im Wert von\n\nmindestens 1.500 GM, den der Zauber verbraucht)\nWirkungsdauer: Konzentration, bis zu ] Stunde\nUm einen Bereich deiner Wahl in Reichweite entsteht ein\nunbewegliches, unsichtbares würfelförmiges Gefängnis\naus magischer Energie. Dabei kann es sich um einen Käfig\noder um einen soliden Kasten handeln (nach deiner Wahl).\nIn Käfigform kann das Gefängnis eine Seitenlänge\nvon bis zu sechs Metern haben. Es besteht aus Stangen\nund Zwischenräumen von jeweils einem Zentimeter\nDurchmesser. In Kastenform kann das Gefängnis eine\nSeitenlänge von bis zu drei Metern haben. Es handelt sich\num eine solide, für Materie undurchdringliche Barriere,\ndie außerdem in den Bereich hinein oder aus ihm heraus\ngewirkte Zauber blockiert.\nWenn du den Zauber wirkst, ist jede Kreatur gefangen,\ndie sich vollständig im Bereich des Käfigs befindet.\nKreaturen, die sich nur zum Teil im Bereich befinden\n‚oder   zu groß   sind, um komplett hineinzupassen, werden\nvon der Mitte des Bereichs aus weggestoßen, bis sie sich\nvollständig außerhalb befinden.\nEine Kreatur im Energiekäfig kann diesen nur auf\nmagische Art verlassen. Wenn sie versucht, ihn mit\nTeleportation oder Ebenenreisen zu verlassen, muss\nsie einen Charismarettungswurf ausführen. Bei einem\nerfolgreichen Rettungswurf gelingt es ihr, den Käfig mit\ndieser Magie zu verlassen. Scheitert der Wurf, so verlässt\ndie Kreatur den Käfig nicht, und der Zauber oder Effekt ist\nvergeudet. Der Käfig erstreckt\nsich auch auf die Ätherebene\nund blockiert damit Reisen über diese Ebene\nDieser Zauber kann durch Magie bannen nicht aufgehoben\nwerden.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'energiekang', name: 'Energiekang', level: 7, school: 'Transmutation', page: 258, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Glasscherbe) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nAn einem Punkt deiner Wahl in Reichweite erscheint\neine unsichtbare Energiewand. Es kann sich um eine\nsenkrechte, waagerechte oder abgewinkelte Bar iere in einer\nAusrichtung deiner Wahl handeln. Sie kann frei schweben\n‚oder auf einer festen Oberfläche stehen. Du kannst sie auch\nzu einer halbkugelförmigen Kuppel oder zu einer Kugel\nmit einem Radius von bis zu drei Metern formen, oder du\nkannst eine flache Oberfläche aus zehn Platten mit je drei\nMetern Kantenlänge erschaffen. Jede Platte muss an eine\nN        AT             ——a—aRRR\nandere angrenzen. Die Wand ist in jeder Form einen halben\nZentimeter dick und bleibt für die Wirkungsdauer bestehen.\nErschaffst du die Wand so, dass sie den Bereich einer\nKreatur durchdringt, so wird die Kreatur auf eine Seite\nder Wand (nach deiner Wahl) gestoßen.\nNichts kann die Wand physisch durchdringen. Sie ist\ngegen alle Schadensarten immun und kann durch Magie\nbannen nicht aufgehoben werden. Der Zauber Auflösung\nzerstört die    Wand jedoch   sofort. Die Wand erstreckt sich\nauch in die Ätherebene und blockiert damit Reisen über\ndiese Ebene.", classes: ["bard"], isDefault: true },
  { id: 'energiewand', name: 'Energiewand', level: 5, school: 'Hervorrufung', page: 258, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Glasscherbe) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nAn einem Punkt deiner Wahl in Reichweite erscheint\neine unsichtbare Energiewand. Es kann sich um eine\nsenkrechte, waagerechte oder abgewinkelte Bar iere in einer\nAusrichtung deiner Wahl handeln. Sie kann frei schweben\n‚oder auf einer festen Oberfläche stehen. Du kannst sie auch\nzu einer halbkugelförmigen Kuppel oder zu einer Kugel\nmit einem Radius von bis zu drei Metern formen, oder du\nkannst eine flache Oberfläche aus zehn Platten mit je drei\nMetern Kantenlänge erschaffen. Jede Platte muss an eine\nN        AT             ——a—aRRR\nandere angrenzen. Die Wand ist in jeder Form einen halben\nZentimeter dick und bleibt für die Wirkungsdauer bestehen.\nErschaffst du die Wand so, dass sie den Bereich einer\nKreatur durchdringt, so wird die Kreatur auf eine Seite\nder Wand (nach deiner Wahl) gestoßen.\nNichts kann die Wand physisch durchdringen. Sie ist\ngegen alle Schadensarten immun und kann durch Magie\nbannen nicht aufgehoben werden. Der Zauber Auflösung\nzerstört die    Wand jedoch   sofort. Die Wand erstreckt sich\nauch in die Ätherebene und blockiert damit Reisen über\ndiese Ebene.", classes: ["wizard"], isDefault: true },
  { id: 'erdbeben', name: 'Erdbeben', level: 8, school: 'Transmutation', page: 259, details: "Zeitaufwand: Aktion | Reichweite: 150 Meter | Komponenten: V, G, M (ein geborstener Stein) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nWähle einen Punkt in Reichweite auf dem Boden aus, den\ndu schen kannst. Für die Wirkungsdauer erschüttert ein\n‚gewaltiges Beben die Erde in einem Radius von 30 Metern\num diesen Punkt. Der Boden dort ist schwieriges Gelände.\nWenn du diesen Zauber wirkst, sowie am Ende jedes\ndeiner Züge während der Wirkungsdauer,         führt jede\nKreatur auf dem Boden in dem Bereich einen Geschicklich\nkeitsrettungswurf aus. Scheitert der Wurf, so wird\ndie Kreatur umgestoßen, und ihre Konzentration ist\nunterbrochen.\nDu kannst außerdem die folgenden Effekte bewirken\nErdspalten: Am Ende des Zugs, in dem du den Zauber\nwirkst,  öffnen sich insgesamt IW6 Erdspalten im Wirkungs\nbereich. Du wählst die Orte der Erdspalten aus. Sie können\nsich nicht unter Gebäuden öffnen. Jede Erdspalte ist\n1W10 mal drei Meter tief, drei Met\nvon einem Rand des Wirkungsbereichs zu einem anderen.\nEine Kreatur, die sich im Bereich einer Erdspalte befindet,\nmuss einen Geschicklichkeitsrettungswurf bestehen, oder\ne fällt hinein. Ist der Rettungswurf erfolgreich, so bewegt\ndie Kreatur sich mit dem Rand der Erdspalte,\ndiese öffnet.\nGebäude: Wenn du den Zauber wirkst, sowie am Ende\njedes deiner Züge für die Wirkungsdauer, fügt das Beben\nallen Gebäuden, die den Boden im Wirkungsbereich\nberühren, 50 Wuchtschaden zu. Wenn die Trefferpunkte\neines Gebäudes auf O sinken, stürzt das Gebäude ein.\nJede Kreatur im Abstand von bis zur halben Höhe des\nGebäudes führt einen Geschicklichkeitsrettungswurf\naus. Scheitert der Wurf, so erleidet die Kreatur 12W6\nWuchtschaden, wird umgestoßen und ist in den Trümmern\ngefangen. Sie muss einen SG-20-Stärkewurf (Athletik)\nals Aktion bestehen, um sich zu befreien. Bei einem\nerfolgreichen Rettungswurf       erleidet die Kreatur nur halb\nso viel Schaden.", classes: ["cleric"], isDefault: true },
  { id: 'erde_bewegen', name: 'Erde Bewegen', level: 6, school: 'Transmutation', page: 259, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Miniaturschaufel) | Wirkungsdauer: Konzentration, bis zu 2 Stunden\n\nEZ                                      oo GE\nWähle einen viereckigen Bereich des Geländes in Reichweite\nmit einer Seitenlänge von höchstens zwölf Metern au:\nFür die Wirkungsdauer kannst du Erde, Lehm oder Sand\nin dem Bereich beliebig umformen. Du kannst den Bereich\nanheben oder absenken, einen Graben erschaffen oder\nzuschütten, eine Mauer errichten oder niederreißen oder\neine Säule errichten. Das Ausmaß dieser Änderungen\ndarf die Hälfte der größten Abmessung des Bereichs nicht\nüberschreiten. Beeinflusst du beispielsweise einen Bereich\nmit einer Seitenlänge von zwölf Metern, so kannst du eine\nbis zu sechs Meter hohe Säule erschaffen, den Bereich um\nbis zu sechs Meter anheben oder absenken, einen Graben\nmit bis zu sechs Metern Tiefe ausheben und so weiter.\nEs dauert zehn Minuten, diese Änderungen zu bewirken.\nDa die Veränderung des Geländes langsam erfolgt, können\nKreaturen im Bereich normalerweise nicht durch die\nBodenbewegung gefangen oder verletzt werden.\nNach jeweils zehn Minuten Konzentration auf den\nZauber kannst du einen neuen Bereich in Reichweite\nauswählen und beeinflussen.\nDieser Zauber kann weder Naturgestein noch\nSteingebäude beeinflussen. Felsen und Gebäude\nverschieben sich, um sich dem neuen Gelände anzupassen.\nWenn deine Veränderung des Geländes ein Gebäude\ninstabil macht, so stürzt es möglicherweise ein.\nDieser Zauber hat keinen direkten Einfluss auf Pflanzen-\nwachstum. Die bewegte Erde nimmt Pflanzen mit sich.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'erinnerung_veraendern', name: 'Erinnerung Verändern', level: 5, school: 'Verzauberung', page: 259, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nbreit und er: reckt sich\nDu versuchst, die Erinnerungen einer anderen Kreatur\numzuformen. Eine Kreatur in Reichweite, die du schen\nkannst, führt einen Weisheitsrettungswurf aus. Wenn du\ngegen die Kreatur kämpfst, ist sie bei ihrem Rettungswurf\nwährend sich   im Vorteil. Scheitert der Wurf, so ist das Ziel für die\nWirkungsdauer bezaubert. Ein auf diese Art bezaubertes\nZiel ist außerdem   kampfunfähig und sich seiner Umgebung\nnicht bewusst, es kann dich jedoch hören. Erleidet es\nSchaden oder wird es von einem anderen Zauber betroffen,\nso endet dieser Zauber, und die   Erinnerungen bleiben\nunverändert.\nWährend diese Bezauberung anhält, kannst du die\nErinnerungen des Ziels an ein Ereignis der letzten\n24 Stunden verändern, das maximal zehn Minuten\ngedauert hat. Du kannst sämtliche E innerungen an das\nEreignis dauerhaft entfernen, dem Ziel ermöglichen, sich\nmit absoluter Klarheit an das Ereignis zu erinnern, seine\nErinnerungen an die Details des Ereignisses verändern\noder eine andere Erinnerung erschaffen\nDu musst mit dem Ziel sprechen und beschreiben, wie\nseine Erinnerungen beeinflusst werden. Das Ziel muss deine\nSprache sprechen, damit die veränderten Erinnerungen\nFuß fassen können. Sein Verstand füllt etwaige Lücken\nin den von dir beschriebenen Details. Endet der Zauber,\nbevor du die veränderten Erinnerungen beschrieben hast,\nso werden die Erinnerungen der Kreatur nicht modifiziert.\n‚Anderenfalls setzen sich die neuen Erinnerungen fest,\nwenn der Zauber endet.\nKAPITEL      7 | ZAUBER    259\nDer MAGIER/EvARD WIRKT SEINEN BERÜCHTIGTEN\n‚auser EvARos Schwarze TENTAKEL, UMDDRE\\STEN\nBANDITEN Eine Lehre ZWERTEIN:\n—         =}\nVeränderte Erinnerungen beeinflussen nicht\nnotwendigerweise das Verhalten der Kreatur -\ninsbesondere    dann nicht, wenn   sie mit den natürlichen\nNeigungen, der Gesinnung oder dem Glauben der Kreatur\nim Widerspruch stehen.     Eine unlogische veränderte\nErinnerung, beispielsweise daran, wie gerne die Kreatur\nin Säure gebadet hat, wird    als Albtraum abgetan. De:\nkann eine veränderte    Erinnerung als zu unsinni\num die Kreatur zu beeinflussen\nDie Zauber Fluch brechen oder Vollständige Gen\nstellen die wahren Erinnerungen der Kreatur\nVerwenden von Zauberplätzen höheren Grades: Du\ndie Erinnerung des Ziels an ein Ereignis verändern, das\nin den vergangenen sieben Tagen (6. Zauberplatzgrad),\nin den vergangenen 30 Tagen (7. Zauberplatzgrad),\nden vergangenen 365 Tagen (8. Zauberplatzgrad) od\nzu einem beliebigen Zeitpunkt in der Vergangenheit der\nKreatur (9. Zauberplatzgrad) stattgefunden hat,", classes: ["bard","wizard"], isDefault: true },
  { id: 'erschaffung', name: 'Erschaffung', level: 5, school: 'Illusion', page: 260, details: "Zeitaufwand: 1 Minute | Reichweite: 9 Meter | Komponenten: V, G, M (ein Farbpinsel) | Wirkungsdauer: Besonders\n\nDu ziehst Fäden aus Schattenmaterial aus dem Schattensaum\nund erschaffst einen Gegenstand in Reichweite. E\nentweder um einen Gegenstand aus pflanzlichem Ma\n(Textilien, Seil, Holz und dergleichen) oder um\nGegenstand aus mineralischem Material (Stein, Kr\nMetall und dergleichen) handeln. Der Gegenstand\n260      KAPITEL      7 | ZAUBER\n‚größer als ein Würfel mit 1,5 Metern Kantenlänge sein und\nmuss aus einem Material bestehen sowie eine Form besitzen,\ndie du bereits gesehen hast.\nDie Wirkungsdauer des Zaubers hängt vom Material\ndes Gegenstands ab, wie in der Tabelle „Materialien“\ndargestellt. Besteht der Gegenstand aus mehreren\nMaterialien, so verwende die kürzeste Wirkungsdauer.\nWenn ein mit diesem Zauber erschaffener       Gegenstand als\ng erklären,\nMaterialkomponente für einen anderen Zauber verw endet\nwird, scheitert der andere     ber.\nesung\nwieder her.\nMATERIALIEN\nkannst\nMaterial                     Wirkungsdauer\nPflanzliches Material        24 Stunden\nStein oder Kristall          12 Stunden\ner\nEdelmetalle                  1 Stunde\nEdelsteine                   10 Minuten\n‚Adamant oder Mithral         1 Minute\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Würfel um 1,5 Meter\nvergrößert.", classes: ["wizard"], isDefault: true },
  { id: 'erwecken', name: 'Erwecken', level: 5, school: 'Transmutation', page: 244, details: "Zeitaufwand: 8 Stunden\n\ns kann sich\nReichweite: Berührung\nterial\nKomponenten: V, G, M (ein Achat im Wert von mindestens\neinen\n1.000 GM, den der Zauber verbraucht)\nistall,\nWirkungsdauer: Unmittelbar\ndarf nicht\nDu verbringst den Zeitaufwand damit, magische Pfade\nin einen kostbaren Edelstein zu zeichnen, und berührst\nanschließend ein Ziel. Beim Ziel muss es sich um ein Tier,\num eine Pflanzenkreatur mit einem Intelligenzwert von\nhöchstens 3 oder um eine natürliche Pflanze handeln, die\nkeine Kreatur   ist. Das Ziel erhält einen Intelligenzwert\nvon 10 sowie die Fähigkeit, eine dir bekannte Sprache zu\nsprechen. Wenn es sich um eine natürliche Pflanze handelt,\nwird diese zu einer Pflanzenkreatur, die ihre Wurzeln,\nTriebe, Ranken und Ähnliches bewegen kann und Sinne\nähnlich denen eines Menschen hat. Dein SL wählt geeignete\nSpielwerte aus, beispielsweise die des Erwachten Buschs\noder des Erwachten Baums im Monsterhandbuch.\nDie erweckte Kreatur ist bezaubert. Die Bezauberung\nendet nach 30 Tagen, oder wenn du oder deine Verbündeten\nder Kreatur Schaden zufügen. Wenn die Bezauberung\nendet, wählt die Kreatur ihre Haltung dir gegenüber aus.", classes: ["bard","druid"], isDefault: true },
  { id: 'erzwungenes_duell', name: 'Erzwungenes Duell', level: 1, school: 'Verzauberung', page: 261, details: "Zeitaufwand: Bonusaktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu versuchst, eine Kreatur zu einem Duell zu zwingen.\nEine Kreatur in Reichweite, die du sehen kannst, führt einen\nWeisheitsrettungswurf aus. Scheitert der Wurf, so ist das\nZiel bei Angriffswürfen gegen Kreaturen außer dir im\nNachteil und kann sich nicht willentlich in einen Bereich\nbewegen, der weiter als neun Meter von dir entfernt ist.\nDer Zauber endet, wenn du einen Angriffswurf gegen\neine andere Kreatur als das Ziel ausführst, wenn du einen\nZauber auf einen anderen Gegner als das       wirkst,\nwenn ein Verbündeter von dir dem Ziel Schaden zufügt\noder wenn du deinen Zug weiter als neun Meter vom Ziel\nentfernt beendest.", classes: ["paladin"], isDefault: true },
  { id: 'evards_schwarze', name: 'Evards Schwarze', level: 4, school: 'Beschwörung', page: 261, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein Tentakel) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEin quadratischer Bodenbereich mit sechs Metern\nKantenlänge in Reichweite, den du sehen kannst, wird von\ntiefschwarzen zuckenden Tentakeln erfüllt. Die Tentakel\nverwandeln diesen Bereich für die Wirkungsdauer in\nschwieriges Geländ:\nJede Kreatur in diesem Bereich führt einen Stärkeret\ntungswurf aus. Scheitert der Wurf, so erleidet sie 3W6\nWuchtschaden und ist festgesetzt, bis der Zauber endet.\nAuch Kreaturen, die sich in den Bereich begeben oder ihren\nZug darin beenden, führen den Rettungswurf aus. Jede\nKreatur führt den Rettungswurf nur einmal pro Zug aus.\nine festgesetzte Kreatur kann mit einer Aktion einen\nStärkewurf (Athletik) gegen deinen Zauberrettungswurf-SG\nausführen. Bei einem Erfolg endet der Zustand bei ihr.", classes: ["wizard"], isDefault: true },
  { id: 'explosion_der_zauberei', name: 'Explosion Der Zauberei', level: 0, school: 'Hervorrufung', page: 261, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu wirkst zauberische Energie auf eine Kreatur\noder einen Gegenstand in Reichweite. Führe einen\nFernkampfzauberangriff gegen das Ziel aus. Bei einem\nTreffer erleidet das Ziel 1W8 Schaden von einer Art deiner\nWahl: Blitz, Feuer, Gift, Kälte, Psychisch, Säure oder Schall.\nWenn du mit einem W8 eine 8 für diesen Zauber würfelst,\nkannst du mit einem weiteren W8 würfeln und das\ndem Schaden hinzufügen. Wenn du diesen Zauber wirkst,\nentspricht die maximale Anzahl von W8, die du dem\nZauberschaden hinzufügen kannst, deinem Zauberwirken-\nAttributsmodifikator.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2W8), die 11. (3W8) und die\n17. (4W8) Stufe erreichst.", classes: ["sorcerer"], isDefault: true },
  { id: 'fallen_finden', name: 'Fallen finden', level: 2, school: 'Erkenntnis', page: 261, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu erspürst alle Fallen, die sich in Reichweite und in\ndeiner Sichtlinie befinden. Für diesen Zauber zählt jeder\nGegenstand oder Mechanismus als Falle, der geschaffen\nwurde, um Schaden zu bewirken oder eine sonstige Gefahr\ndarzustellen. Dazu zählen Zauber wie Alarm oder Glyphe\ndes Schutzes oder mechanische Fallgruben, jedoch keine\nnatürlichen Schwachstellen im Bode ‚ keine instabilen\nDecken oder verborgene Senklöcher.\nDieser Zauber enthüllt, dass eine    Falle vorhanden ist,\n‚jedoch nicht, wo sie sich befindet. Du erfährst jedoch die\nallgemeine Art der Gefahr der Falle.", classes: ["cleric","druid"], isDefault: true },
  { id: 'falsches_leben', name: 'Falsches Leben', level: 1, school: 'Nekromantie', page: 261, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Tropfen Alkohol) | Wirkungsdauer: Unmittelbar\n\nDu erhältst 2W4+4 temporäre Trefferpunkte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. erhältst du 5 zusätzliche\ntemporäre       Trefferpunkte\nKAPITEL    7 | ZAUBER      261", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'federfall', name: 'Federfall', level: 1, school: 'Transmutation', page: 262, details: "Zeitaufwand: Reaktion, die du ausführst, wenn du oder eine\n\nKreatur im Abstand von bis zu 18 Metern von dir, die du\nsehen kannst, stürzt\nReichweite: 18 Meter\nKomponenten: V, M (eine kleine Feder oder Daune)\nWirkungsdauer: 1 Minute\nWähle bis zu fünf Kreaturen in Reichweite aus, die gerade\nstürzen. Ihre Fallgeschwindigkeit verlangsamt sich für\ndie Wirkungsdauer auf 18 Meter pro Runde. Wenn eine\nKreatur während der Wirkungsdauer landet, erleidet sie\nkeinen Schaden durch den Sturz, und der      Zauber endet\nbei dieser Kreatur.", classes: ["bard","sorcerer"], isDefault: true },
  { id: 'feenfeuer', name: 'Feenfeuer', level: 1, school: 'Hervorrufung', page: 262, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nGegenstände innerhalb eines Würfels mit sechs Metern\nKantenlänge in Reichweite werden von blauem, grünem\n‚oder violettem Licht (nach deiner Wahl) umrahmt. Auch\nKreaturen im Würfel werden umrahmt, es sei denn, sie\nbestehen einen Geschicklichkeitsrettungswurf. Betroffene\nGegenstände und Kreaturen spenden für die Wirkungsdauer\nin einem   Radius von drei Metern dämmriges Licht und\nprofitieren nicht von Unsichtbarkeit.\nAngreifer sind bei Angriffswürfen gegen betroffene\nKreaturen oder Gegenstände im Vorteil, sofern sie ihr Ziel\nsehen können.", classes: ["bard","druid"], isDefault: true },
  { id: 'feenwesen_beschwoeren', name: 'Feenwesen Beschwören', level: 3, school: 'Beschwörung', page: 262, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst einen mittelgroßen Geist aus der Feenwildnis\nin einem freien Bereich in Reichweite, den du sehen kannst.\nDer Geist bleibt für die Wirkungsdauer bestehen und\ngleicht einem Feenwesen deiner Wahl. Wenn der Geist\nerscheint, kannst du einen Nahkampf-Zauberangriff gegen\neine Kreatur im Abstand von bis zu 1,5 Metern vom Geist\nausführen. Bei einem Treffer erleidet das Ziel psychischen\nSchaden in Höhe von 3W12 plus deinem Zauberwirken-\nAttributsmodifikator. Außerdem ist das Ziel bis zum Beginn\ndeines nächsten Zugs verängstigt. Dabei seid sowohl du als\nauch der Geist die Quelle seiner Angst.\nAls Bonusaktion in deinen folgenden Zügen kannst du den\nGeist in einen freien Bereich im Abstand von bis zu neun\nMetern von seinem ursprünglichen Bereich teleportieren,\nden du schen kannst, und den Angriff gegen eine Kreatur\nim Abstand von bis zu 1,5 Metern vom Geist ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. wird der Schaden um 2W12\nerhöht.\nKAPITEL    7 | ZAUBER", classes: ["druid","wizard"], isDefault: true },
  { id: 'feenwesen_herbeirufen', name: 'Feenwesen herbeirufen', level: 3, school: 'Beschwörung', page: 262, details: "Waldläufer)\nZeitaufwand: Aktion\nReichweite: 27 Meter\nKomponenten: V, G, M (eine vergoldete Blume im Wert\nvon mindestens 300 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst den Geist einer Fee herbei. Er erscheint in einem\nfreien Bereich in Reichweite, den du schen kannst, und\nverwendet den Wertekasten eines Feengeists. Wenn du\nden Zauber wirkst, entscheide dich für eine Stimmun\nheiter, trickreich oder wütend. Die Kreatur sieht aus wie ein\nFeenwesen deiner Wahl, das die entsprechende Stimmung\nverkörpert, wodurch einige Details im Wertekasten\nbestimmt werden. Die Kreatur       verschwindet, wenn ihre\nTrefferpunkte auf O sinken oder der Zauber endet.\nFEENGEIST\ns Feenwesen, neutral\nRK 12 + Zaubergrad\nTP 30 + 10 für jeden Zaubergrad ab dem 4                          i\nBewegungsrate 9 m, Fliegen 9m\nSÄ    13   +    +      Ges   16   +3   +3   Kon   14   +2   +2\nInt   14   +2   +2     Wei   11   +0   +0   CHA 16     +3   +3\nImmunitäten Bezaubert\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Sylvanisch, versteht die Sprachen, die du kennst\nHG - (EP 0, ÜB entspricht deinem Übungsbonus)\nAKTIONEN\nMehrfachangriff: Der Geist führt eine Anzahl von Feenklinge-\nAngriffen aus, die der Hälfte des Zaubergrads entspricht\n(abgerundet),\nFeenklinge: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: 2W6+3 + Zaubergrad Energieschaden\nBONUSAKTIONEN\nFeenschritt: Der Geist teleportiert sich auf magische Art bis\nzu neun Meter weit in einen freien Bereich, den er sehen\nkann. Dann tritt einer der folgenden Effekte auf, der auf\nder ausgewählten Stimmung des Geists beruht:\nHeiter: Weisheitsrettungswurf: Der SG entspricht deinem\nZauberrettungswurf-SG, eine Kreatur im Abstand von bis\nzu drei Metern vom Geist, die er sehen kann. Misserfolg:\nDas Ziel ist eine Minute lang - oder bis es Schaden\nerleidet - von dir und dem Geist bezaubert.\nTrickreich: Der Geist füllt im Abstand von bis zu 1,5 Metern\nvon sich einen Würfel von drei Metern Kantenlänge mit\nmagischer Dunkelheit. Diese bleibt bis zum Ende seines\nnächsten Zugs bestehen\nWütend: Der Geist ist bei seinem nächsten Angriffswurf\nvor dem Ende dieses Zugs im Vorteil.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nist direkt nach dir am Zug. Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und nutzt\nihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades: Verwende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.", classes: ["druid","ranger","warlock"], isDefault: true },
  { id: 'fesselnder_schlag', name: 'Fesselnder Schlag', level: 2, school: 'Verzauberung', page: 263, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst,\n\nwenn du eine Kreatur mit einer Waffe getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Konzentration, bis zu 1 Minute\nWenn du das Ziel triffst, erscheinen greifende Ranken an\nihm, und es führt einen Stärkerettungswurf aus. Kreaturen\nvon mindestens großer Größe sind bei diesem Rettungswurf\nim Vorteil. Scheitert der Wurf, so ist das Ziel festgesetzt,\nbis der Zauber endet. Bei einem erfolgreichen Rettungswurf\nverwelken die Ranken, und der Zauber endet.\nWährend das Ziel festgesetzt ist, erleidet es zu Beginn\njedes seiner Züge 1W6 Stichschaden. Das Ziel oder eine\nKreatur in seiner Reichweite kann mit einer Aktion einen\nStärkewurf (Athletik) gegen deinen Zauberrettungswurf-SG\nausführen. Bei einem      Erfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.", classes: ["ranger","bard","warlock"], isDefault: true },
  { id: 'feuerball', name: 'Feuerball', level: 3, school: 'Hervorrufung', page: 263, details: "führen   Zeitaufwand: Aktion\nReichweite: 45 Meter\nKomponenten: V, G, M (eine Kugel aus Fledermaus-Guano\nund Schwefel)\nWirkungsdauer: Unmittelbar\nDu verschießt einen hellen Lichtstrahl auf einen Punkt\ndeiner Wahl in Reichweite, wo er unter dumpfem Grollen\nzu einer Flammenexplosion detoniert. Jede Kreatur in\neiner Kugel mit einem Radius von sechs Metern um diesen\nPunkt führt einen Geschicklichkeitsrettungswurf aus.\nScheitert der Wurf, so erleidet sie 8W6 Feuerschaden,\nanderenfalls die Hälfte.\nBrennbare Gegenstände im Bereich, die nicht getragen\noder gehalten werden, beginnen zu brennen\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW6\nerhöht.", classes: ["wizard"], isDefault: true },
  { id: 'feuerpfeil', name: 'Feuerpfeil', level: 0, school: 'Hervorrufung', page: 264, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu schleuderst einen Feuerfunken auf eine Kreatur oder\neinen Gegenstand in Reichweite. Führe einen Fernkampf-\nZauberangrigegen\nff das Ziel aus. Bei einem Treffer erleidet\ndas Ziel IW10 Feuerschaden. Der Zauber setzt brennbare\nGegenstände in Brand, die er trifft und die nicht getragen\noder gehalten werden\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W10 erhöht, wenn du die 5. (2W10), die 11. (3W10) und\ndie 17. (AW10) Stufe erreichst.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'feuersturm', name: 'Feuersturm', level: 7, school: 'Hervorrufung', page: 264, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nEin Feuersturm erscheint in Reichweite. Der Bereich des\nSturms besteht aus bis zu zehn Würfeln mit drei Metern\nKantenlänge, die du beliebig anordnest. Jeder Würfel muss\nan mindestens einen anderen angrenzen. Jede Kreatur im\nBereich führt einen Geschicklichkeitsrettungswurf aus.\nScheitert der Wurf, so erleidet sie 7W10 Feuerschaden,\nanderenfalls die Hälfte.\nBrennbare Gegenstände im Bereich, die nicht getragen\noder gehalten werden, beginnen zu brennen.", classes: ["druid","cleric","sorcerer"], isDefault: true },
  { id: 'feuerwand', name: 'Feuerwand', level: 4, school: 'Hervorrufung', page: 265, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (ein Stück Kohle) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu erschaffst auf einer festen Oberfläche in Reichweite\neine Feuerwand. Du kannst eine gerade Wand mit bis zu\n18 Metern Länge oder eine ringförmige Wand mit einem\nRadius von bis zu drei Metern erschaffen. In beiden\nFällen ist die Wand sechs Meter hoch und 30 Zentimeter\ndick. Die Wand ist undurchsichtig und bleibt für die\nWirkungsdauer bestehen\nWenn die Wand erscheint, führt jede Kreatur in ihrem\nBereich einen Geschicklichkeitsrettungswurf   aus. Scheitert\nder Wurf, so erleidet die Kreatur 5W8 Feuerschaden,\nanderenfalls die Hälfte.\nEine Seite der Wand, die du beim Wirken des Zaubers\nbestimmt, fügt jeder Kreatur, die ihren Zug im Abstand von\nbis zu drei Metern von der Seite oder in der Wand beendet,\nSWS Feuerschaden zu. Eine Kreatur erleidet den Schaden\nebenfalls, wenn sie die Wand in einem Zug erstmals betritt.\nDie andere Seite der Wand bewirkt keinen Schaden.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. wird der Schaden um IW8\nerhöht.", classes: ["wizard"], isDefault: true },
  { id: 'finger_des_todes', name: 'Finger Des Todes', level: 7, school: 'Nekromantie', page: 265, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu entfesselst negative Energie auf eine Kreatur in\nReichweite, die du sehen kannst. Das Ziel führt einen\nKonstitutionsrettungswurf aus. Scheitert der Wurf,\nso erleidet das Ziel 7W8+30 nekrotischen Schaden,\nanderenfalls die Hälfte.\nWenn ein Humanoide durch diesen Zauber getötet wi\nsteht er zu Beginn deines nächsten Zugs als Zombie (siehe\nAnhang B) wieder auf und folgt deinen verbalen Befehlen.", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'flammen_erzeugen', name: 'Flammen Erzeugen', level: 0, school: 'Beschwörung', page: 265, details: "Bei einem\nZeitaufwand: Bonusaktion\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: 10 Minuten\nIn deiner Hand erscheint für die Wirkungsdauer eine\nflackernde Flamme. Sie strahlt keine Wärme aus und kann\nnichts entzünden, spendet jedoch in einem Radius von sechs\nMetern helles Licht und in einem Radius von weiteren sechs\nMetern dämmriges Licht. Der Zauber endet vorzeitig,\nwenn du ihn erneut wirkst.\nBis der Zauber endet, kannst du eine magische Aktion\nausführen, um Feu r auf eine Kreatur oder einen\nGegenstand im Abstand von bis zu 18 Metern von dir zu\nschleudern. Führe einen Fernkampf-Zauberangriff aus.\nBei einem Treffer erleidet das Ziel IW8 Feuerschaden.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2W8), die 11. (3W8) und die\n17. (AWS8) Stufe erreichst.", classes: ["druid"], isDefault: true },
  { id: 'flammende_wolke', name: 'Flammende Wolke', level: 7, school: 'Beschwörung', page: 265, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEine wirbelnde Wolke aus\nFunken und Rauch erfüllt\neine Kugel mit einem Radius von sechs Metern um einen\nPunkt in Reichweite. Der Bereich der Wolke ist komplett\nverschleiert. Die Wolke bleibt für die Wirkungsdauer\nbestehen, oder bis starker Wind (wie solcher durch\nWindstoß) sie auflöst.\nWenn die Wolke erscheint, führt jede Kreatur darin\neinen Geschicklichkeitsrettungswurf aus. Scheitert der\nWurf, so erleidet sie 10W8 Feuerschaden, anderenfalls die\nHälfte. Eine Kreatur muss den Konstitutionsrettungswu\nauch dann ausführen, wenn die Kugel sich in ihren Bereich\nbewegt, wenn die Kreatur die Kugel betritt oder ihren Zug\ndarin beendet. Eine Kreatur kann diesen Rettungswurf\nnur\neinmal pro Zug ausführen.\nZu Beginn jedes deiner Züge bewegt sich die Wolke um\ndrei Meter in einer Richtung deiner Wahl von dir weg.", classes: ["sorcerer"], isDefault: true },
  { id: 'flammenklinge', name: 'Flammenklinge', level: 2, school: 'Hervorrufung', page: 265, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (ein Sumach-Blatt) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst eine feurige Klinge in deiner freien Hand.\nDie Klinge ähnelt einem Krummsäbel und bleibt für die\nWirkungsdauer bestehen. Wenn du die Klinge loslässt,\nverschwindet sie. Du kannst sie jedoch als Bonusaktion\nerneut beschwören\nDu kannst als magische Aktion einen Nahkampf-\nZauberangriff mit der Flammenklinge ausführen\nTreffer erleidet das Ziel Feuerschaden in Höhe\nvon 3W6 plus deinem Zauberwirken-Attributsmodifikator.\nDie Flammenklinge spendet in einem Radius von\nd ei Metern helles Licht und in einem Radius von weiteren\ndrei Metern dämmriges Licht\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um IW6\nerhöht.", classes: ["druid","sorcerer"], isDefault: true },
  { id: 'flammenkugel', name: 'Flammenkugel', level: 2, school: 'Hervorrufung', page: 265, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Kugel aus Wachs) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu erzeugst in einem freien Bereich in Reichweite auf\ndem Boden eine flammende Kugel mit einem Radius\nvon 1,5 Metern. Die Kugel bleibt für die Wirkungsdauer\nbestehen. Jede Kreatur, die ihren Zug in im Abstand von\nbis zu 1,5 Metern um die Kugel beendet, führt einen\nKAPITEL      7 | ZAUBER\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 2W6 Feuerschaden, anderenfalls die Hälfte.\nAls Bonusaktion kannst du die Kugel bis zu neun Meter\nweit über den Boden rollen lassen. Wenn du die Kugel\nin den Bereich einer Kreatur bewegst, muss diese den\ngegen die Kugel ausführen, und die Kugel\nRettungswurf\nbeendet ihre Bewegung für diesen Zug.\nBewegst du die Kugel, so kannst du sie über bis zu\n1,5 Meter hohe Hindernisse dirigieren und über bis zu\ndrei    Meter breite Gruben springen lassen. Brennbare\nGegenstände, die nicht getragen oder gehalten werden,\nbeginnen zu brennen, wenn sie von der Kugel berührt\nwerden. Die Kugel spendet in einem Radius von\nsechs Metern helles Licht sowie in einem Radius von\nweiteren sechs Metern dämmriges Licht.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad       über dem 2. wird der Schaden um IW6\nerhöht.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'flammenschlag', name: 'Flammenschlag', level: 5, school: 'Hervorrufung', page: 266, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Prise Schwefel) | Wirkungsdauer: Unmittelbar\n\nEine vertikale Säule    aus strahlendem Feuer fährt von obe\nherab. Jede Kreatur in einem zwölf Meter hohen Zylinder\nmit einem Radius von drei Metern um einen Punkt in\nReichweite führt einen Geschicklichkeitsrettungswurf\naus. Scheitert der Wurf, so erleidet die Kreatur 5W6\nFeuerschaden und 5W6 gleißenden Schaden, anderenfalls\ndie Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. werden Feuerschaden und\ngleißender Schaden um IW6 erhöht.", classes: ["cleric"], isDefault: true },
  { id: 'fleisch_zu_stein', name: 'Fleisch Zu Stein', level: 6, school: 'Transmutation', page: 266, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Schreckhahn-Feder) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu versuchst, eine Kreatur in Reichweite, die du sehen\nkannst, in Stein zu verwandeln. Das Ziel führt einen\nKonstitutionsrettungswurf aus. Scheitert der Wurf,\nso ist es für die Wirkungsdauer festgesetzt. Bei einem\nerfolgreichen Rettungswurf beträgt seine Bewegungsrate\nbis zum Beginn deines nächsten Zugs 0. Konstrukte\nbestehen den Rettungswurf automatisch.\nEine festgesetzte Kreatur führt am Ende jedes ihrer\nZüge einen weiteren Konstitutionsrettungswurf   aus.\nBei drei erfolgreichen Rettungswürfen endet dieser Zauber\nBei drei Misserfolgen wird sie zu Stein und hat für die\nWirkungsdauer den Zustand Versteinert. Die Erfolge\nund Misserfolge müssen nicht aufeinanderfolgen.\nNotiere einfach beide, bis das Ziel drei von einem hat\nWenn du dich für die gesamte Wirkungsdauer auf diesen\nZauber konzentrierst, versteinert die Kreatur, bis der Effekt\nKAPITEL      7 | ZAUBER\ndurch den Zauber Vollständige Genesung oder ähnliche\nMagie aufgehoben wird.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'fliegen', name: 'Fliegen', level: 3, school: 'Transmutation', page: 266, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Feder) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu berührst eine bereitwillige Kreatur. Für die Wirkungs\ndauer erhält das Ziel eine Flugbewegungsrate von 18 Metern\nund kann schweben. Wenn der Zauber endet und das Ziel\nnoch fliegt, stürzt es ab, sofern es den Sturz nicht verhindern\nkann.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. kannst du auf eine weitere\nKreatur zielen.", classes: ["warlock","wizard"], isDefault: true },
  { id: 'flimmern', name: 'Flimmern', level: 3, school: 'Transmutation', page: 266, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Minute\n\nWürfle während der Wirkungsdauer am Ende jedes deiner\nZüge mit 1W6. Bei einem Ergebnis von 4-6 verschwindest\ndu von deiner aktuellen Existenzebene und erscheinst auf\nder    Ätherebene (der Zauber endet sofort, wenn du dich\nbereits auf dieser Ebene befindest). Von der Ätherebene aus\nkannst du die Ebene, die du verlassen hast, wahrnehmen,\nDu siehst sie jedoch nur in Graustufen, und deine\nSichtweite beträgt höchstens 18 Meter. Du kannst nur\nandere Kreaturen auf der Ätherebene beeinflussen oder\nvon ihnen beeinflusst werden. Kreaturen auf der anderen\nEbene können dich nicht wahrnehmen, es sei denn, eine\nSpezialfähigkeit erlaubt ihnen, Dinge auf der Ätherebene\nwahrzunehmen.\nDu kehrst zu Beginn deines nächsten Zugs - oder wenn\nder Zauber endet, während du dich auf der Ätherebene\nbefindest - auf die andere Ebene zurück. Du kehrst in\neinen freien Bereich deiner Wahl, den du sehen kannst,\nim Abstand von bis zu drei Metern vom Bereich zurück,\nden du verlassen hast. Ist innerhalb dieser Reichweite\nkein freier Bereich vorhanden, so erscheinst du im\nnächstgelegenen freien Bereich.\nFLucH\nNekromantiezauber 3. Grades (Barde, Kleriker, Magier)\nZeitaufwand: Aktion\nReichweite: Berührung\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu berührst eine Kreatur. Diese muss einen Weisheitsret-\ntungswurf bestehen, oder sie ist für die Wirkungsdauer\nverflucht. Bis der Fluch endet, erleidet das Ziel einen der\nfolgenden Effekte deiner Wahl:\nWähle ein Attribut aus. Das Ziel ist bei allen Attributs-\nund Rettungswürfen mit diesem Attribut im Nachtei\n+ Das Ziel ist bei Angriffswürfen gegen dich im Nachteil.\n+ Im Kampf muss das Ziel zu Beginn jedes seiner Züge\neinen Weisheitsrettungsw\nbestehen, oder\nurf\ngezwungen, die Ausweichaktion auszuführen.\n» Wenn du dem Ziel mit einem Angriffswurf oder einem\nZauber   Schaden zufügst, erleidet es zusätzlich IW8\nnekrotischen Schaden.\nVerwenden von Zauberplätzen höheren Grades:\nBei einem Zauberplatz des 4. Grades kannst du deine\nKonzentration auf diesen Zauber bis zu zehn Minuten\nlang aufrechterhalten. Bei einem Zauberplatz ab dem\n5.      Grad erfordert der Zauber keine Konzentration, und die\nWirkungsdauer beträgt acht Stunden (Zauberplatzgrad 5-6)\noder 24 Stunden (Zauberplatzgrad 7-8). Bei einem Zauber-\nplatz. des 9. Grades hält der Zauber an, bis er gebannt wird", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'fluch', name: 'Fluch', level: 3, school: 'Nekromantie', page: 267, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nAuf deine Berührung hin enden alle Flüche, die auf eine\nKreatur oder einen Gegenstand wirken. Ist ein verfluchter\nGegenstand magisch,so bleibt der Fluch zwar bestehen,   aber\nder Zauber bricht die Einstimmung des Besitzers, sodass der\nGegenstand entfernt oder weggeworfen werden kann.", classes: ["cleric","wizard","bard"], isDefault: true },
  { id: 'fluch_brechen', name: 'Fluch Brechen', level: 3, school: 'Abwehr', page: 267, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nAuf deine Berührung hin enden alle Flüche, die auf eine\nKreatur oder einen Gegenstand wirken. Ist ein verfluchter\nGegenstand magisch,so bleibt der Fluch zwar bestehen,   aber\nder Zauber bricht die Einstimmung des Besitzers, sodass der\nGegenstand entfernt oder weggeworfen werden kann.", classes: ["warlock","cleric","wizard","paladin"], isDefault: true },
  { id: 'freundschaft', name: 'Freundschaft', level: 0, school: 'Verzauberung', page: 267, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 3 Meter\nKomponenten: G, M (etwas Schminke)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu strahlst auf magische Art ein Gefühl der Freundschaft\naufeine Kreatur in Reichweite aus, die du sehen kannst.\nDas Ziel muss einen Weisheitsrettungswurf bestehen,\n‚oder es ist für die Wirkungsdauer bezaubert. Es besteht den\nRettungswurf      automatisch, wenn es kein Humanoide ist,\nwenn du gegen es kämpfst oder diesen Zauber bereits\ninnerhalb der letzten 24 Stunden auf das Ziel gewirkt hast,\nDer Zauber endet vorzeitig, wenn das Ziel Schaden\nerleidet, du einen Angriffswurf ausführst, Schaden be\n‚oder eine Kreatur zu einem Rettungswurf zwingst. Nach\nEnde des Zaubers weiß das Ziel, dass es von dir bezaubert\nwurde.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'furcht', name: 'Furcht', level: 3, school: 'Illusion', page: 267, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine weiße Feder) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nJede Kreatur in einem Kegel von neun Metern muss einen\nWeisheitsrettungswurf bestehen, oder sie lässt fallen,\nwas auch immer sie hält, und ist für die Wirkungsdauer\nverängstigt.\nes ist             Eine verängstigte Kreatur führt in jedem ihrer Züge\ndie Spurt-Aktion aus und entfernt sich auf dem      sichersten\nWeg von dir, sofern möglich. Beendet eine Kreatur ihren\nZug in einem Bereich, in dem du nicht in ihrer Sichtlinie\nbist, führt sie einen Weisheitsrettungswurf aus. Bei einem\nerfolgreichen Rettungswurf endet der Zauber bei der\nKreatur.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'gasfoermige_gestalt', name: 'Gasförmige Gestalt', level: 3, school: 'Transmutation', page: 267, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Stück Gaze) | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nFür die Wirkungsdauer verwandelt sich eine bereitwillige\nKreatur, die du berührst, mitsamt ihrer Au: üstung in\neine Nebelwolke. D.       ıber endet beim Ziel, wenn seine\nTrefferpunkte auf O sinken oder es den Zauber mithilfe\neiner magischen Aktion selbst beendet.\nIn dieser Gestalt verfügt das Ziel als einzige Bewegungsrate\nüber eine Flugbewegungsrate von drei Metern, und es\nkann schweben. Das Ziel kann den Bereich einer anderen\nKreatur betreten und besetzen. Es ist gegen Hieb-,\ntich- und Wuchtschaden resistent,    gegen den Zustand\nLiegend immun und bei Stärke-, Geschicklichkeits- und\nKonstitutionsrettungswürfen im Vorteil. Es kann kleine\nÖffnungen passieren, behandelt jedoch Flüssigkeiten wie\nsolide Oberflächen.\nDas Ziel kann weder sprechen noch mit Gegenständen\ninteragieren. Es kann Gegenstände, die es getragen oder\nschalten hat, nicht fallenlassen, verwenden oder anderweitig\nmit ihnen interagieren. Außerdem kann es weder angreifen\nnoch   Zauber wirken.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. kannst du auf eine weitere\nKreatur zi elen.", classes: ["warlock","sorcerer","wizard"], isDefault: true },
  { id: 'geas', name: 'Geas', level: 5, school: 'Verzauberung', page: 267, details: "Magier, Paladin)\nZeitaufwand: 1 Minute\nReichweite: 18 Meter\nkst   Komponenten: V\nWirkungsdauer: 30 Tage\nDu erteilst einer Kreatur in Reichweite, die du sehen kannst,\nden verbalen Befehl, eine Aufgabe zu erfüllen oder eine\nbestimmte Aktion oder Handlungsrichtung deiner Wahl\nzu unterlassen. Das Ziel muss einen Weisheitsrettungswurf‘\nbestehen, oder esist für die Wirkungsdauer bezaubert.\nEs besteht den Rettungswurf automatisch, wenn es deinen\nBefehl nicht verstehen kann\nDie bezauberte Kreatur erleidet 5W10 psychischen\nSchaden, wenn sie sich deinem Befehl gegensätzlich verhält.\nSie kann diesen Schaden höchstens einmal täglich erleiden.\nKAPITEL    7 | ZAUBER        267\nDu kannst einen beliebigen Befehl erteilen, jedoch keine\nHandlungen, die zum sicheren Tod führen würden. Erteilst\ndu einen selbstmörderischen Befehl, so endet der Zauber.\nAuch die Zauber Fluch brechen, Vollständige Genesung\noder Wunsch beenden den Zauber.\nVerwenden von Zauberplätzen höheren Grades: Bei einem\nZauberplatz des 7. oder 8. Grades beträgt die Wirkungsdauer\n365 Tage. Bei einem Zauberplatz des 9. Grades hält der\nZauber an, bis er durch einen der oben genannten Zauber\ngebannt wird.", classes: ["bard","cleric","paladin"], isDefault: true },
  { id: 'gebet_der_heilung', name: 'Gebet der Heilung', level: 2, school: 'Abwehr', page: 268, details: "Zeitaufwand: 10 Minuten | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nBis zu fünf Kreaturen deiner Wahl, die während des\ngesamten Zeitaufwands in Reichweite verbleiben, erhalten\ndie Vorzüge einer kurzen Rast. Außerdem erhalten sie\njeweils 2W8 Trefferpunkte zurück. Eine Kreatur kann erst\nnach einer langen Rast erneut Ziel dieses Zaubers werden\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird die Heilung um IW8\nTrefferpunkte erhöht.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'gedanken_wahrnehmen', name: 'Gedanken wahrnehmen', level: 2, school: 'Erkenntnis', page: 268, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (1 Kupfermünze) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu aktivierst einen der nachstehenden Effekte. Bis der\nZauber endet, kannst du jeweils einen der Effekte als\nmagische Aktion in deinen folgenden Zügen aktivieren.\nGedanken spüren: Du spürst Gedanken von Kreaturen\nim Abstand von bis zu neun Metern von dir, die Sprachen\n‚oder Telepathie beherrschen. Du kannst die Gedanken\nzwar nicht lesen, weißt aber, dass eine denkende Kreatur\nanwesend ist.\nDer Zauber wird von 30 Zentimetern Stein, Erde oder\nHolz sowie von 2,5 Zentimetern Metall oder einer dünne\nBleischicht blockiert.\nGedanken lesen:     Ziele auf eine Kreatur im Abstand von\nbis zu neun Metern von dir, die du sehen kannst oder mit\nder Option Gedanken spüren entdeckt hast. Du erfährst,\nwas die Kreatur im Augenblick am meisten beschäftigt.\nWenn das Ziel weder Sprachen noch Telepathie beherrscht,\nerfährst du nichts.\nAls magische Aktion im nächsten Zug kannst du\nversuchen, tiefer in den Verstand des Ziels einzudringen.\nIn diesem Fall führt das Ziel einen Weisheitsrettungswurf\naus. Scheitert der Wurf, so erhältst du Einsicht in seine\nBeweggründe und Emotionen sowie in etwas, das seine\nGedanken beherrscht (beispielsweise Sorgen, Liebe oder\nHass) Bei einem erfolgreichen Rettungswurf endet der\nZauber. In jedem Fall merkt das     Ziel, dass du in seinen\nVerstand eindringst. Solange du deine Aufmerksamkeit\nauf seinen Verstand richtest, kann es als Aktion in s\n268    KAPITEL      7 | ZAUBER\nZug einen Intelligenzwurf (Arkane Kunde) gegen deinen\nZauberrettungswurf-SG ausführen. Bei einem Erfolg\nendet der Zauber.", classes: ["bard","sorcerer","wizard"], isDefault: true },
  { id: 'gedankendorn', name: 'Gedankendorn', level: 2, school: 'Erkenntnis', page: 268, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter\n\nKomponenteı\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu treibst einer Kreatur in Reichweite, die du sehen kannst,\neinen desorientierenden Splitter psionischer Energie in\nden Geist. Das Ziel führt einen Weisheitsrettungswurf\naus. Scheitert der Wurf, so erleidet es 3W8 psychischen\nSchaden, anderenfalls die Hälfte. Scheitert der Wurf,\nso kennst du außerdem stets den Aufenthaltsort des Ziels,\nbis der Zauber endet, sofern ihr euch beide auf derselben\nExistenzebene befindet. Solange du über dieses Wissen\nverfügst, kann das Ziel sich nicht vor dir verstecken, und\nwenn es unsichtb:      t, gibt ihm dieser Zustand gegen dich\nkeine Vorzüge\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um IW8\nerhöht.", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'gedankenleere', name: 'Gedankenleere', level: 7, school: 'Abwehr', page: 268, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: 24 Stunden\n\nEine bereitwillige Kreatur, die du berührst, ist für\ndie Wirkungsdauer gegen psychischen Schaden und\nden Zustand Bezaubert immun. Das Ziel ist außerdem\nnicht von Effekten  zum Erkennen seiner Gefühle und\nGedanken, seiner        Gesinnung sowie zum Bestimmen\nseines Aufenthaltsorts auf magische Art betroffen. Kein\nZauber - auch nicht Wunsch - kann Informationen über\ndas Ziel sammeln, es aus der Ferne beobachten oder seinen\nVerstand kontrollieren.", classes: ["bard"], isDefault: true },
  { id: 'gedankensplitter', name: 'Gedankensplitter', level: 0, school: 'Verzauberung', page: 268, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: 1 Runde\n\nDu versuchst, den Verstand einer Kreatur in Reichweite,\ndie du sehen kannst, vorübergehend zu zersplittern.\nDas Ziel muss einen Intelligenzrettungswurf bestehen,\noder es erleidet 1W6 psychischen Schaden und muss\n1WA4 von seinem nächsten Rettungswurf   vor Ende deines\nnächsten Zugs abziehen.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W6 erhöht, wenn du die 5. (2W6), die 11. (3W6) und die\n17. (4W6) Stufe erreichst.\neinem", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'gefuehle_besaenftigen', name: 'Gefühle besänftigen', level: 2, school: 'Verzauberung', page: 269, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nJeder Humanoide innerhalb einer Kugel mit einem\nRadius von sechs Metern um einen Punkt deiner Wahl in\nReichweite muss einen Charismarettungswurf bestehe\noder einer der folgenden Effekte wirkt aufihn (wähle für\njede Kreatur einen Effekt aus):\n+ Die Kreatur ist für die Wirkungsdauer gegen die\nZustände Bezaubert und Verängstigt immun. Wenn die\nKreatur bereits bezaubert oder verängstigt war, werden\ndiese Zustände für die Wirkungsdauer unterdrückt.\n- Die Kreatur wird Kreaturen deiner Wahl gegenüber\ngleichgültig, denen es feindlich gesinnt war. Diese\nGleichgültigkeit endet, wenn das Ziel Schaden erleidet\noder sieht, dass seine Verbündeten Schaden erleiden.\nWenn der Zauber endet, wird die Haltung der Kreatur\nwieder normal.", classes: ["bard","cleric"], isDefault: true },
  { id: 'gegenstaende_beleben', name: 'Gegenstände Beleben', level: 5, school: 'Transmutation', page: 269, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nAuf deinen Befehl hin werden Gegenstände belebt. Wähle\neine Anzahl nichtmagischer Gegenstände in Reichweite\naus, die nicht getragen oder gehalten werden, nicht an\nINE FEUERSCHALE,    AUF DIE\nR ZAUBER GeGE\nBELEBEN WIRKT.\neiner Oberfläche fixiert und kleiner als gigantisch sind.\nDie maximale Anzahl von Gegenständen entspricht\ndeinem Zauberwirken-Attributsmodifikator. Dabei\nzählt ein Ziel von höchstens mittelgroßer Größe als ein\nGegenstand, ein großes Ziel zählt als zwei Gegenstände,\nund ein riesiges Ziel zählt als drei Gegenstände.\nJedes Ziel wird belebt, es erhält Beine und wird zu\neinem Konstrukt, das den Wertekasten eines belebten\nGegenstands verwendet. Diese Kreatur steht unter deiner\nKontrolle, bis der Zauber endet oder seine Trefferpunkte\nauf O sinken. Jede Kreatur, die du mit diesem Zauber\nerzeugst, ist mit dir und deinen Verbündeten verbündet.\nIm Kampf teilt sie deinen Initiativewert und ist unmittelbar\nnach dir am Zug.\nGEGENSTAND\ninnungslc\nRK 15\nTP 10 (höchstens mittelgroß), 20 (groß), 40 (riesig)\nBewegungsrate 9 m\nSTÄ     16   +#3   +3     Ges   10   +0   +0   Kon   10    +0   +0\nInt     3 -4 -4           Wer 3 -4 4           CHI         -5   5\nImmunitäten Gift, Psychisch; Bezaubert, Erschöpft, Gelähmt,\nVerängstigt, Vergiftet\nSinne Blindsicht 9 m, Passive Wahrnehmung 6\nSprachen Versteht die Sprachen, die du sprichst\nIG - (EP 0, ÜB entspricht deinem Übungsbonus)\nAKTIONEN\nHieb: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter. Treffer:\nEnergieschaden in Höhe von 1W4+3 (höchstens mittelgroß),\n2W6+3 + deinem Zauberwirken-Attributsmodifikator\n(groß) oder 2W12+3 + deinem Zauberwirken-\nAttributsmodifikator (riesig)\nKAPITEL    7 | ZAUBER      269\nBis der Zauber endet, kannst du als Bonusaktion    jede\nKreatur, die du mit diesem Zauber erschaffen hast und die\nsich im Abstand von bis zu 150 Metern von dir befindet,\nmental befehligen. Handelt es sich um mehrere Kreaturen,\nso kannst du beliebig viele von ihnen gleichzeitig befehlige\nwobei jeweils der gleiche Befehl erteilt wird. Wenn du keine\nBefehle erteilst, führt die Kreatur die Ausweichaktion aus\nund bewegt sich nur, um Schaden zu vermeiden. Wenn die\nTrefferpunkte der Kreatur auf O sinken, nimmt sie wieder\nihre unbelebte Form an. Überschüssiger Schaden wird auf\ndiese Form übertragen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Hiebschaden der\nKreatur um IW4 (höchstens mittelgroß), IW6 (groß) oder\n1WI2 (riesig) erhöht.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'gegenstand_aufspueren', name: 'Gegenstand aufspüren', level: 2, school: 'Erkenntnis', page: 269, details: "Paladin, Waldläufer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G, M (ein gegabelter Zweig)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nBeschreibe oder nenne einen Gegenstand, mit dem du\nvertraut bist. Sofern der Gegenstand sich im Abstand\nvon bis zu 300 Metern von dir befindet, spürst du,\nin welcher Richtung sein Aufenthaltsort liegt. Wenn sich      BELEBTER\nder Gegenstand in Bewegung befindet, weißt du, in welche\nRichtung er bewegt wird.\nDer Zauber kann einen bestimmtem dir bekannten\nGegenstand aufspüren, sofern du diesen mindestens\neinmal aus der Nähe - aus höchstens neun Metern\nEntfernung - gesehen hast. Alternativ kann der Zauber\nden nächstgelegenen Gegenstand einer bestimmten Art\naufspüren, wie eine bestimmte Art von Kleidung, Möbel,\nSchmuck, Waffe oder Werkzeug,\nDieser Zauber kann den Gegenstand nicht aufspüren,\nwenn Blei den direkten Weg zwischen dir und dem\nGegenstand blockiert - egal, welchen Durchmesser es hat.", classes: ["bard","cleric","druid","paladin","ranger","wizard"], isDefault: true },
  { id: 'gegenzauber', name: 'Gegenzauber', level: 3, school: 'Abwehr', page: 270, details: "Zeitaufwand: Reaktion, die du ausführst, wenn du siehst, wie\n\neine Kreatur im Abstand von bis zu 18 Metern von dir einen\nZauber mit Gesten-, Material- oder Verbalkomponenten wirkt\nReichweite: 18 Meter\nKomponenten: 5\nWirkungsdauer: Unmittelbar\nDu versuchst, eine Kreatur beim Wirken eines\nZaubers zu unterbrechen. Die Kreatur führt einen\nKonstitutionsrettungswurf aus. Scheitert der Wurf,\nso löst der Zauber sich ohne Effekt auf, und die Aktion,\nKAPITEL\n7 |                ZAUBER\nEine GNoMiscHe BARDIN WIRKT GEHÄSSIGER,\n‚Sport, um EINEN KosoLo MIT MAGISCHEN\nBELEIDIGUNGEN ZU TRAKTIEREN.      2\nBonusaktion oder Reaktion, mit der er gewirkt wurde,\nist vergeudet. Wenn der Zauber mit einem Zauberplatz        f}\n‚gewirkt wurde, so wird dieser nicht verbraucht.            %\nn,", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'gehaessiger_spott', name: 'Gehässiger Spott', level: 0, school: 'Verzauberung', page: 270, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu entfesselst eine Reihe von Beleidigungen mit subtilen\nVerzauberungen auf eine Kreatur in Reichweite,\ndie du hören oder sehen kannst. Das Ziel muss einen\nWeisheitsrettungswurf     bestehen, oder es erleidet IW6\npsychischen Schaden und ist beim nächsten Angriffswurf\nvor dem Ende seines nächsten Zugs im Nachteil,\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W6 erhöht, wenn du die 5. (2W6), die 11. (3W6) und die\n17. (AW6) Stufe erreichst.", classes: ["bard"], isDefault: true },
  { id: 'geisterross', name: 'Geisterross', level: 3, school: 'Illusion', page: 271, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: 1 Stunde\n\nIn einem freien Bereich deiner Wahl in Reichweite,\nden du schen kannst, erscheint eine große, quasi reale,\npferdeartige Kreatur. Du bestimmst das Aussehen der\nKreatur. Sie ist stets mit einem Sattel und Zaumzeug\nausgerüstet. Durch diesen Zauber erschaffene Ausrüstung\nlöst sich in Rauch auf, wenn sie weiter als drei Meter vom\nRoss entfernt wird.\nFür die Wirkungsdauer kann eine Kreatur deiner Wahl\n(auch du selbst) auf dem Ross reiten.   Die Kreatur verwendet\nden Wertekasten eines Reitpferds (siche Anhang B),\nverfügt jedoch über eine Bewegungsrate von 30 Metern\nund kann in einer Stunde 20,8 Kilometer zurücklegen.\nWenn der Zauber endet, verblasst das Ross allmählich,\nund der Reiter hat eine Minute zum Absteigen Zeit. Wenn\ndas Ross Schaden erleidet, endet der Zauber vorzeitig.", classes: ["wizard"], isDefault: true },
  { id: 'gestalt_veraendern', name: 'Gestalt verändern', level: 2, school: 'Transmutation', page: 271, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu veränderst deine physische Gestalt. Entscheide dich\nfür eine der folgenden Optionen. Die Effekte bleiben für\ndie Wirkungsdauer bestehen. Währenddessen kannst\ndu eine magische Aktion ausführen, um die ausgewählte\nOption durch eine andere zu ersetzen.\nAquatische Anpassung: Dir wachsen Kiemen und\nSchwimmhäute.     Du kannst unter Wasser atmen\nerhältst eine Schwimmbewegungsrate in Höhe deiner\nBewegungsrate.\nAussehen ändern: Du veränderst dein Aussehen.\nDu bestimmst, wie du aussiehst: Größe, Gewicht,\nGesichtszüge, Stimme, Haarlänge, Haarfarbe und andere\nbesondere Merkmale. Du kannst dich auch als Mitglied\neiner anderen Spezies ausgeben. Deine Spielwerte bleiben\n‚jedoch unverändert. Du kannst nicht als Kreatur einer\nanderen Größenkategorie erscheinen. Deine grundlegende\nGestalt bleibt ebenfalls gleich, beispielsweise kannst du\ndich mit diesem Zauber nicht von einem Zweibeiner in\neinen Vierbeiner verwandeln. Für die Wirkungsdauer\nkannst du eine magische Aktion ausführen, um dein\nErscheinungsbild erneut auf diese Art zu ändern.\nNatürliche Waffen: Dir wachsen Klauen (Hieb), Fangzähne\n(Stich), Hörner (Stich) oder Hufe (Wucht). Verwendest\ndu deinen waffenlosen Angriff, um mit diesen natürlichen\nWaffen Schaden zu bewirken, so bewirkt dieser Angriff\n1W6 Schaden der in Klammern angegebenen Art statt des\nnormalen Schadens deines waffenlosen Angriffs, und du\nverwendest für die Angriffs- und Schadenswürfe deinen\nZauberwirken-Attributsmodifikator statt Stärke.", classes: ["wizard"], isDefault: true },
  { id: 'gestaltwandel', name: 'Gestaltwandel', level: 9, school: 'Transmutation', page: 271, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Jadediadem im Wert von\n\nmindestens 1.500 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu nimmst die Gestalt einer anderen Kreatur an, bis der\nZauber endet oder du eine magische Aktion ausführst,\num eine andere mögliche Gestall     zunehmen. Bei der\nneuen Gestalt muss es sich um eine Kreatur handeln,\nderen Herausforderungsgrad höchstens deiner Stufe oder\ndeinem Herausforderungsgrad entspricht. Du musst diese\nArt von Kreatur mindestens einmal gesehen haben, und es\ndarf sich weder um ein Konstrukt noch um einen Untoten\nhandeln.\nWenn du dich verwandelst, erhältst du eine Anzahl\nvon temporären Trefferpunkten, die der Anzahl von\nTrefferpunkten der ersten neuen Gestalt entspricht.\nWenn nach dem Gestaltwandel von diesen temporären\nTrefferpunkten noch welche übrig sind, verschwinden sie.\nDeine Spielwerte werden durch den Wertekasten der\nausgewählten Gestalt ersetzt. Du behältst jedoch Folgendes\nbei: Kreaturentyp, Gesinnung, Persönlichkeit,    Werte\nfür Intelligenz, Weisheit und Charisma, Trefferpunkte,\nTrefferpunktewürfel, Übungen sowie die Fähigkeit zu\nkommunizieren. Auch das Merkmal Zauberwirken behältst\ndu bei, sofern du darüber verfügst.\nBei der Verwandlung entscheidest du, ob deine\nAusrüstung zu Boden fällt oder ihre Form und Größe\nändert, sodass   sie zu deiner neuen Gestalt passt, solange\ndu diese beibehältst.\nund\nKAPITEL   7 | ZAUBER    271\nRivaLısıerenDe MAGIER NUTZEN GESTALTWANDEL,\nUM SICH ALS BETRACHTER UND BEHIR MAGISCH ZU", classes: ["druid","wizard"], isDefault: true },
  { id: 'gift_und_krankheit', name: 'Gift und Krankheit', level: 1, school: 'Erkenntnis', page: 272, details: "Waldläufer)\nZeitaufwand: Aktion oder Ritual\nReichweite: Selbst\nKomponenten: V, G, M (ein Eibenblatt)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nFür die Wirkungsdauer nimmst du die Position von Giften,\ngiftigen Kreaturen und magischen Ansteckungen im\nAbstand von bis zu neun Metern von dir wahr. Du erkennst\nauch die jeweilige Art des Gifts, der giftigen Kreatur oder\nder Ansteckung.\nDer Zauber wird von 30 Zentimetern Stein, Erde oder\nHolz sowie von 2,5 Zentimetern Metall oder einer dünnen\nBleischicht blockiert.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'gift_verspruehen', name: 'Gift versprühen', level: 0, school: 'Nekromantie', page: 272, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nDu sprühst giftigen Nebel auf eine Kreatur in Reichwei\nFühre einen Fernkampf-Zauberangriff gegen das Ziel aus\nBei einem Treffer erleidet das Ziel IW12 Giftschaden.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W12 erhöht, wenn du die 5. (2W12), die 11. (3W12) und\ndie 17. (4W12) Stufe erreichst.", classes: ["druid","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'giyphe_des_schutzes', name: 'Giyphe.des Schutzes', level: 3, school: 'Abwehr', page: 272, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (Diamantpulver im Wert von\n\nmindestens 200 GM, das der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt oder die Glyphe\nausgelöst wird\nDu erzeugst eine Glyphe, die später einen magischen\nEffekt bewirkt. Diese Glyphe zeichnest du entweder auf\neine Oberfläche (wie einen Tisch oder den Fußboden)\noder in einen Gegenstand (wie ein Buch oder einein Truhe),\nder geschlossen werden kann, um die Glyphe zu verbergen.\nDie Glyphe kann höchstens in einem Radius von 1,5 Metern\nwirken. Wenn die Oberfläche oder der Gegenstand um\nmehr als drei Meter von der Stelle entfernt wird, an der du\nden Zauber gewirkt hast, wird die Glyphe zerstört, und der\nZauber endet, ohne ausgelöst zu werde)\nDie Glyphe ist kaum wahrnehmbar. Es ist ein\nerfolgreicher Weisheitswurf (Wahrnehmung) gegen\ndeinen Zauberrettungswurf-SG erforderlich, um sie zu\nte.\nbemerken.\nWenn du die Glyphe zeichnest, bestimmst du ihren\nAuslöser und legst fest, ob es sich um eine explosive Rune\noder eine Zauberglyphe wie unten beschrieben handelt.\nAuslöser bestimmen: Wenn du den Zauber wirkst,\nbestimmst du einen Auslöser für die Glyphe. Glyphen auf\nOberflächen werden meist dadurch ausgelöst, dass jemand\nsie berührt oder betritt, einen Gegenstand bewegt, der die\nGlyphe verdeckt, oder einen Mindestabstand zur Glyphe\nunterschreitet. Glyphen in Gegenständen werden meist\ndadurch ausgelöst, dass jemand den Gegenstand öffnet\n‚oder die Glyphe sieht. Sobald die Glyphe ausgelöst wurde,\nendet der Zauber.\nDu kannst den Auslöser verfeinern, sodass die Glyphe\nnur von bestimmten Kreaturentypen ausgelöst wird\n(beispielsweise könnte die Glyphe nur auf Aberrationen\nwirken). Du kannst auch Bedingungen festlegen, unter\ndenen die Glyphe nicht ausgelöst wird, beispielsweise\nwenn ein bestimmtes Kennwort ausgesprochen wird.\nExplosive Rune: Wird die Glyphe ausgelöst, so explodiert\nihre magische Energie in einer Kugel mit einem Radius\nvon sechs Metern um sie. Jede Kreatur in diesem Bereich\nführt einen Geschicklichkeitsrettungswurf aus. Scheitert\nder Wurf, so erleidet die    Kreatur 5W8 Blitz-, Feuer-,\nKälte-,  Säure- oder Schallschaden (nach deiner Wahl beim\nSchreiben der Glyphe), anderenfalls die Hälfte.\nZauberglyphe: Beim Erschaffen der Glyphe kannst\ndu einen vorbereiteten Zauber des höchstens 3. Grades\nwirken und in der Glyphe speichern. Der Zauber muss\neine einzelne Kreatur oder einen Bereich zum Ziel haben.\nWenn er auf diese Weise gewirkt wird, hat der\nkeinen unmittelbaren Effekt.\nEr wirkt erst, wenn die Glyphe ausgelöst wird. Wenn.\nder Zauber ein Ziel braucht, wird die Kreatu ausgewählt,\nwelche die    Glyphe auslöst. Wirkt der Zauber auf einen\nBereich, so ist dieser auf die Kreatur   zentriert. Wenn\nder Zauber feindlich gesinnte Kreaturen beschwört oder\nschädliche Gegenstände oder Fallen erschafft, erscheinen\nsie so nahe wie möglich beim Eindringling und greifen ihn\nan. Erfordert der Zauber Konzentration, so hält diese bis\nzum Ende der   vollen Wirkungsdauer an.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden einer\nexplosiven Rune um IW8 erhöht. In einer Zauberglyphe\nkannst du Zauber bis zum Grad des Zauberplatzes\nspeichern, den du zum Wirken der Glyphe des Schutzes\nverwendet hast.", classes: ["wizard"], isDefault: true },
  { id: 'glyphe_des_schutzes', name: 'Glyphe Des Schutzes', level: 3, school: 'Abwehr', page: 272, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (Diamantpulver im Wert von\n\nmindestens 200 GM, das der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt oder die Glyphe\nausgelöst wird\nDu erzeugst eine Glyphe, die später einen magischen\nEffekt bewirkt. Diese Glyphe zeichnest du entweder auf\neine Oberfläche (wie einen Tisch oder den Fußboden)\noder in einen Gegenstand (wie ein Buch oder einein Truhe),\nder geschlossen werden kann, um die Glyphe zu verbergen.\nDie Glyphe kann höchstens in einem Radius von 1,5 Metern\nwirken. Wenn die Oberfläche oder der Gegenstand um\nmehr als drei Meter von der Stelle entfernt wird, an der du\nden Zauber gewirkt hast, wird die Glyphe zerstört, und der\nZauber endet, ohne ausgelöst zu werde)\nDie Glyphe ist kaum wahrnehmbar. Es ist ein\nerfolgreicher Weisheitswurf (Wahrnehmung) gegen\ndeinen Zauberrettungswurf-SG erforderlich, um sie zu\nte.\nbemerken.\nWenn du die Glyphe zeichnest, bestimmst du ihren\nAuslöser und legst fest, ob es sich um eine explosive Rune\noder eine Zauberglyphe wie unten beschrieben handelt.\nAuslöser bestimmen: Wenn du den Zauber wirkst,\nbestimmst du einen Auslöser für die Glyphe. Glyphen auf\nOberflächen werden meist dadurch ausgelöst, dass jemand\nsie berührt oder betritt, einen Gegenstand bewegt, der die\nGlyphe verdeckt, oder einen Mindestabstand zur Glyphe\nunterschreitet. Glyphen in Gegenständen werden meist\ndadurch ausgelöst, dass jemand den Gegenstand öffnet\n‚oder die Glyphe sieht. Sobald die Glyphe ausgelöst wurde,\nendet der Zauber.\nDu kannst den Auslöser verfeinern, sodass die Glyphe\nnur von bestimmten Kreaturentypen ausgelöst wird\n(beispielsweise könnte die Glyphe nur auf Aberrationen\nwirken). Du kannst auch Bedingungen festlegen, unter\ndenen die Glyphe nicht ausgelöst wird, beispielsweise\nwenn ein bestimmtes Kennwort ausgesprochen wird.\nExplosive Rune: Wird die Glyphe ausgelöst, so explodiert\nihre magische Energie in einer Kugel mit einem Radius\nvon sechs Metern um sie. Jede Kreatur in diesem Bereich\nführt einen Geschicklichkeitsrettungswurf aus. Scheitert\nder Wurf, so erleidet die    Kreatur 5W8 Blitz-, Feuer-,\nKälte-,  Säure- oder Schallschaden (nach deiner Wahl beim\nSchreiben der Glyphe), anderenfalls die Hälfte.\nZauberglyphe: Beim Erschaffen der Glyphe kannst\ndu einen vorbereiteten Zauber des höchstens 3. Grades\nwirken und in der Glyphe speichern. Der Zauber muss\neine einzelne Kreatur oder einen Bereich zum Ziel haben.\nWenn er auf diese Weise gewirkt wird, hat der\nkeinen unmittelbaren Effekt.\nEr wirkt erst, wenn die Glyphe ausgelöst wird. Wenn.\nder Zauber ein Ziel braucht, wird die Kreatu ausgewählt,\nwelche die    Glyphe auslöst. Wirkt der Zauber auf einen\nBereich, so ist dieser auf die Kreatur   zentriert. Wenn\nder Zauber feindlich gesinnte Kreaturen beschwört oder\nschädliche Gegenstände oder Fallen erschafft, erscheinen\nsie so nahe wie möglich beim Eindringling und greifen ihn\nan. Erfordert der Zauber Konzentration, so hält diese bis\nzum Ende der   vollen Wirkungsdauer an.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden einer\nexplosiven Rune um IW8 erhöht. In einer Zauberglyphe\nkannst du Zauber bis zum Grad des Zauberplatzes\nspeichern, den du zum Wirken der Glyphe des Schutzes\nverwendet hast.", classes: ["bard","cleric","wizard"], isDefault: true },
  { id: 'goettliche_fuehrung', name: 'Göttliche Führung', level: 0, school: 'Erkenntnis', page: 246, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu berührst eine bereitwillige Kreatur und wählst eine\n21-30\nFertigkeit aus. Bis der Zauber endet, fügt die Kreatur\njedem Attributswurf, der die ausgewählte Fertigkeit\nverwendet, IW4 hinzu.\nnn", classes: ["druid","cleric"], isDefault: true },
  { id: 'goettliche_gunst', name: 'Göttliche Gunst', level: 1, school: 'Transmutation', page: 273, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: 1 Minute\n\nFür die Wirkungsdauer bewirkst du mit Angriffen, die du\nmit Waffen ausführst, bei jedem Treffer zusätzlich IW4\ngleißenden Schaden", classes: ["paladin"], isDefault: true },
  { id: 'goettliches_niederstrecken', name: 'Göttliches Niederstrecken', level: 1, school: 'Hervorrufung', page: 273, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn du\n\nein Ziel mit einer Nahkampfwaffe oder einem waffenlosen\nAngriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Unmittelbar\nDas     erleidet zusätzlich 2W8 gleißenden Schaden\ndurch den Angriff. Der     zusätzliche Schaden wird um IW8\nerhöht, wenn das Ziel ein Unhold oder ein Untoter ist.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW8\nerhöht.\nZauber", classes: ["paladin"], isDefault: true },
  { id: 'goettliches_wort', name: 'Göttliches Wort', level: 7, school: 'Hervorrufung', page: 273, details: "Zeitaufwand: Bonusaktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu sprichst ein Wort, das von der Macht der Oberen\nEbenen erfüllt ist. Jede Kreatur deiner Wahl in Reichweite\nführt einen Charismarettungswurf     aus. Scheitert der Wurf,\nso erleidet ein Ziel mit höchstens 50 Trefferpunkten einen\nEffekt gemäß seiner aktuellen Trefferpunkte wie in der\nTabelle „Effekte von Göttliches Wort“ gezeigt. Unabhängig\nvon ihren    Trefferpunkten werden Ziele, die celestische\nWesen, Elementare, Feenwesen oder Unholde sind und\nderen Rettungswurf scheitert, auf ihre Heimatebene\nverbannt, sofern sie sich nicht bereits dort befinden.\nIn den nächsten 24 Stunden können sie nur mit dem Zauber\nWunsch auf deine aktuelle Ebene zurückkehren.\nEFFEKTE VON           GÖTTLICHES WoRT\nTrefferpunkte\nEffekt\n0-20            Das Ziel stirbt.\nDas Ziel ist eine Stunde lang betäubt,\nblind und taub,\n31-40            Das Ziel ist zehn Minuten lang blind und taub.\n41-50            Das Ziel ist eine Minute lang taub.\nKAPITEL      7 | ZAUBER\nEin WEIBLICHER ZWERGENRALADIN ERMÄCHTIGT SEINE WAFF\nGörtLichem NIEDERSTRECKEN UND ENTFESSELT HEILIGEN Z\nAUF DIABOLISCHE MEZZOLOTHENG", classes: ["cleric"], isDefault: true },
  { id: 'gute_beeren', name: 'Gute Beeren', level: 1, school: 'Beschwörung', page: 274, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Mistelzweig) | Wirkungsdauer: 24 Stunden\n\nIn deiner Hand erscheinen zehn Beeren, die für die\nWirkungsdauer von Magie erfüllt sind. Kreaturen können\neine Bonusaktion ausführen, um eine Bere zu verzehren\nDadurch wird 1 Trefferpunkt wiederhergestellt, und die\nBeere bietet der Kreatur genügend Nahrung für einen Tag\nWenn der Zauber endet, verschwinden Beeren, die nicht\nverzehrt wurden.", classes: ["druid","ranger"], isDefault: true },
  { id: 'gutes_und_boeses_bannen', name: 'Gutes Und Böses Bannen', level: 5, school: 'Abwehr', page: 274, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (Silber- und Eisenpulver) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nFür die Wirkungsdauer sind celestische Wesen, Elementare,\nFeenwesen, Unholde und Untote bei Angriffswürfen\ngegen dich im Nachteil. Du kannst den Zauber vorzeitig\nbeenden, indem du einen der folgenden besonderen Effekte\nverwendest:\nE MIT\nORN\nVertreiben: Als magische Aktion zielst du auf eine          ”\nKreatur im Abstand von bis zu 1,5 Metern von dir, die du      .\nsehen kannst und die einen der genannten Kreaturentypen\nhat. Das Ziel muss einen Charismarettungswurf bestehen,\noder es wird auf\'seine Heimatebene verbannt, sofern es sich\nnicht bereits dort befindet. Untote werden in den Schatten-\nsaum und Feenwesen in die Feenwildnis verbannt, sofern\nsie sich nicht schon auf ihrer Heimatebene befinden.\nVerzauberungsmagie brechen: Als magische Aktion\nberührst du eine Kreatur in Reichweite, die von mindestens\neiner solchen Kreatur bezaubert, verängstigt oder besessen\nist. Das Ziel ist nun nicht mehr von solchen Kreaturen\nbesessen, bezaubert oder verängstigt.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'gutes_und_boeses_entdecken', name: 'Gutes Und Böses Entdecken', level: 1, school: 'Erkenntnis', page: 274, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer spürst du, ob und wo genau sich\n‚Aberrationen, celestische Wesen, Elementare, Feenwesen,\nUnholde oder Untote im Abstand von bis zu neun Metern\nvon dir befinden. Außerdem spürst du, ob und wo genau\nder Zauber Weihen in diesem Bereich aktiv ist\nDer Zauber wird von 30 Zentimetern Stein, Erde oder\nHolz sowie von 2,5 Zentimetern Metall oder einer dünnen\nBleischicht blockiert,", classes: ["cleric","paladin"], isDefault: true },
  { id: 'halbebene', name: 'Halbebene', level: 8, school: 'Beschwörung', page: 275, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: S | Wirkungsdauer: 1 Stunde\n\nDu erschaffst auf einer festen Oberfläche in Reichweite,\ndie du sehen kannst, eine mittelgroße schattenhafte\nDiese Tür kann geöffnet und geschlossen werden. Sie führt\nzu einer Halbeber      em leeren Raum mit neun Metern\nKantenlänge aus Holz oder Stein (nach deiner Wahl).\nWenn der Zauber endet, verschwindet die Tür, und\nalle Gegenstände in der Halbebene verbleiben dort.\nAuch Kreaturen bleiben darin, sofern sie nicht entscheiden,\ndass sie durch die Tür geschoben werden, wenn diese\nverschwindet. In diesem Fall gelangen sie in freie Bereiche,\ndie dem Bereich der verschwundenen Tür am nächsten\nliegen, und sind liegend.\nJedes Mal, wenn du diesen Zauber wirkst, kannst\ndu entweder eine neue Halbebene erschaffen oder die\nschattenhafte Tür mit einer Halbebene verbinden, die du\nbeim vorigen Wirken des Zauber       chaffen hast. Sind\ndir außerdem Natur und Inhalt einer Halbebene bekannt,\ndie von einer anderen Kreatur mit diesem Zauber\nerschaffen wurde, so kannst du die schattenhafte Tür\nstattdessen auch mit dieser Halbebene verbinden.\n5SES BANNEN, UM EINER BESESSENEN EINEN", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'hast', name: 'Hast', level: 3, school: 'Transmutation', page: 235, details: "Zeitaufwand: 1 Aktion | Reichweite: Siehe Spielerhandbuch | Komponenten: V, G | Wirkungsdauer: Siehe Spielerhandbuch - Zauber aus dem Spielerhandbuch 2024.", classes: ["wizard"], isDefault: true },
  { id: 'heilen', name: 'Heilen', level: 5, school: 'Abwehr', page: 275, details: "Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nEine Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, erhält Trefferpunkte in Höhe von 2WA plus\ndeinem Zauberwirken-Attributsmodifikator zurück.\nVerwenden von Zauberplätzen höheren Grades: Für j den\nZauberplatzgrad über dem 1. wird die Heilung um 2W4\nTrefferpunkte er] öht.", classes: ["bard","druid","cleric"], isDefault: true },
  { id: 'heilendes_wort', name: 'Heilendes Wort', level: 1, school: 'Abwehr', page: 275, details: "Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nEine Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, erhält Trefferpunkte in Höhe von 2WA plus\ndeinem Zauberwirken-Attributsmodifikator zurück.\nVerwenden von Zauberplätzen höheren Grades: Für j den\nZauberplatzgrad über dem 1. wird die Heilung um 2W4\nTrefferpunkte er] öht.", classes: ["bard","druid","cleric"], isDefault: true },
  { id: 'heilige_aura', name: 'Heilige Aura', level: 8, school: 'Abwehr', page: 276, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Reliquie im Wert von\n\nmindestens 1.000 GM)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nFür die Wirkungsdauer geht von dir eine Aura mit einer\nAusströmung von neun Metern aus. In der Aura sind\nKreaturen deiner Wahl bei allen Rettungswürfen im\nVorteil, und andere Kreaturen sind bei Angriffswürfen\ngegen sie im Nachteil. Wenn außerdem ein Unhold\n‚oder ein Untoter eine betroffene Kreatur mit einem\nNahkampfangriffswurf\ntrifft, muss der Angreifer einen\nKonstitutionsrettungswurf bestehen, oder er ist bis zum\nEnde seines nächsten Zugs blind.", classes: ["cleric"], isDefault: true },
  { id: 'heilige_flamme', name: 'Heilige Flamme', level: 0, school: 'Hervorrufung', page: 276, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nAuf eine Kreatur in Reichweite, die du sehen kannst,\nschießt ein Strahl aus gleißenden Flammen herab. Das Ziel\nmuss einen Geschicklichkeitsrettungswurf    bestehen, oder\nes erleidet IW8 gleißenden Schaden. Teildeckung sowie\nDreivierteldeckung bieten ihm bei diesem Rettungswurf\nkeine Vorzüge.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2W8), die 11. (3W8) und die\n17. (AWS8) Stufe erreichst.", classes: ["cleric"], isDefault: true },
  { id: 'heiliges_gespraech', name: 'Heiliges Gespräch', level: 5, school: 'Erkenntnis', page: 276, details: "Zeitaufwand: ] Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (Weihrauch) | Wirkungsdauer: ] Minute\n\nDu nimmst mit einer Gottheit oder dem Stellvertreter einer\nGottheit Kontakt auf und stellst bis zu drei Fragen, die mit\n‚Ja oder Nein beantwortet werden können. Du musst deine\nFragen stellen, bevor der Zauber endet. Du erhältst auf\njede Frage eine korrekte Antwort.\nGöttliche Wesen sind nicht unbedingt allwissend.\nBezieht sich die Frage auf Informationen, die das Wissen\nder Gottheit übersteigen, so könntest du „Unklar“ als\nAntwort erhalten. Falls eine Antwort mit nur einem Wort\nirreführend sein oder nicht dem Interesse der Gottheit\nentsprechen könnte, kann der SL stattdessen einen kurzen\nSatz als Antwort geben.\nWenn du den Zauber vor einer langen Rast häufiger als\neinmal wirkst, erhöht dies das Risiko, keine Antwort zu\nerhalten, mit jedem Wirken nach dem ersten um jeweils\n25 Prozent.\nKAPITEL       7 | ZAUBER", classes: ["cleric"], isDefault: true },
  { id: 'heilung', name: 'Heilung', level: 6, school: 'Abwehr', page: 276, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nWähle eine Kreatur in Reichweite aus, die du sehen kannst.\nPositive Energie durchströmt das Ziel, das 70 Trefferpunkte\nzurückerhält. Außerdem beendet dieser Zauber die\nZustände Blind, Taub und Vergiftet beim Ziel.\nVerwenden von Zauberplätzen höheren Grades: Für jeden        n\nZauberplatzgrad über dem 6. wird die Heilung um 10\nTrefferpunkte erhöht.", classes: ["druid","cleric"], isDefault: true },
  { id: 'heldenmahl', name: 'Heldenmahl', level: 6, school: 'Beschwörung', page: 276, details: "Zeitaufwand: 10 Minuten | Reichweite: Selbst | Komponenten: V, G, M (eine mit Edelsteinen verzierte\n\nSchale im Wert von mindestens 1.000 GM, die der\nZauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu beschwörst ein Festmahl, das auf einer Oberfläche\nin einem freien Würfel von drei Metern Kantenlänge\nneben dir erscheint. Der Verzehr des Festmahls dauert\neine Stunde. Nach dieser Dauer verschwindet das Mahl,\nund die positiven Effekte treten in Kraft. Bis zu zwölf\nKreaturen können am Festmahl teilnehmen.\nEine Kreatur, die teilnimmt, erhält mehrere Vorzüge,\ndie 24 Stunden lang anhalten:     Sie ist gegen Giftschaden\nresistent und gegen die Zustände Verängstigt und Vergiftet\nimmun. Zudem wird ihr Trefferpunktemaximum um\n2WI0 erhöht, und sie erhält die gleiche Anzahl von\nTrefferpunkten dazu.\nDer ZauBer HELDENMaHL\nABENTEURER AUF RUHMRE", classes: ["bard","druid","cleric"], isDefault: true },
  { id: 'heldenmut', name: 'Heldenmut', level: 1, school: 'Verzauberung', page: 277, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu berührst eine bereitwillige Kreatur und erfüllst sie mit\nTapferkeit. Für die Wirkungsdauer ist die Kreatur gegen\nden Zustand Verängstigt immun und erhält zu Beginn\njedes ihrer Züge temporäre Trefferpunkte in Höhe deines\nZauberwirken-Attributsmodifikators.\nVerwenden von Zauberplätzen höheren Grades:\nZauberplat ‚rad über dem 1. kannst du auf eine weitere\nKreatur elen.", classes: ["bard","paladin"], isDefault: true },
  { id: 'hellsehen', name: 'Hellsehen', level: 3, school: 'Erkenntnis', page: 277, details: "Zeitaufwand: 10 Minuten | Reichweite: 1,6 Kilometer | Komponenten: V, G, M (ein Fokus im Wert von mindestens\n\n100 GM - entweder ein juwelenbesetztes Horn zum\nHören oder ein Glasauge zum Sehen)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nBEREITET\nICHE TATEN voR.\nDu erschaffst an einem dir bekannten Ort (den du bereits\ngesehen oder besucht hast) oder an einem offensichtlichen\nOrt, der dir unbekannt ist (beispielsweise hinter einer\nTür, einer Ecke oder in einem Hain), einen unsichtbaren\nSensor in Reichweite. Der Sensor ist immateriell und\nunverwundbar. Er bleibt für die Wirkungsdauer bestehen.\nWenn du den Zauber wirkst, wähle Hören oder Sehen\naus. Du nimmst den ausgewählten Sinn durch den Sensor\nwahr, als würdest du dich in dessen Bereich befinden.\nAls Bonusaktion kannst du zwischen Hören und Sehen\nwechseln.\nEine Kreatur, die den Sensor sehen kann (beispielsweise\nmit Wahrer Blick oder Unsichtbares sehen), sieht eine etwa\nr jeden    faustgroße leuchtende Kugel.                                            |", classes: ["bard","cleric","wizard","sorcerer"], isDefault: true },
  { id: 'hexenpfeil', name: 'Hexenpfeil', level: 1, school: 'Hervorrufung', page: 277, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (Zweig von einem Baum, der vom\n\nBlitz getroffen wurde)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nAuf eine Kreatur in Reichweite schießt ein Strahl aus\nknisternder Energie zu und bildet einen beständigen\nLichtbogen zwischen dir und dem Ziel. Führe einen\nFernkampf-Zauberangriff gegen das Ziel aus. Bei einem\nTreffer erleidet das Ziel 2W12 Blitzschaden.\nPITEL 7 |      ZA   BER   277\nEin HaLsLıns-Hexenmeister\nSETIT EINEN ZOMBIE MIT DEN\nSREIFENDEN BLiTzen von\nHEXENPFEIL UNTER STROM,\nDu kannst in jedem deiner folgenden Züge eine\nBonusaktion ausführen, um dem Ziel automatisch IW12\nBlitzschaden zuzufügen, auch dann, wenn der erste\nAngriff gescheitert ist.\nDer Zauber endet, wenn das Ziel sich außer Reichweite\ndes Zaubers oder in vollständige Deckung vor dir begibt.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der anfängliche Schaden\num IWIZ erhöht", classes: ["warlock","sorcerer"], isDefault: true },
  { id: 'hoellischer_tadel', name: 'Höllischer Tadel', level: 1, school: 'Hervorrufung', page: 278, details: "Zeitaufwand: Reaktion, die du ausführst, wenn du Schaden\n\ndurch eine Kreatur im Abstand von bis zu 18 Metern von\ndir erlitten hast, die du sehen kannst\nReichweite: 18 Meter\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\n2W6\nDie Kreatur, die dir Schaden zugefügt hat, ist kurz\nvon grünen Flammen umgeben. Sie führt einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 2W10 Feuerschaden, anderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW10\nerhöht,", classes: ["warlock"], isDefault: true },
  { id: 'hueter_des_glaubens', name: 'Hüter des Glaubens', level: 4, school: 'Beschwörung', page: 279, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: 8 Stunden\n\nIn einem freien Bereich in Reichweite, den du sehen kannst,\nerscheint ein großer geisterhafter Wächter und schwebt\ndort für die Wirkungsdauer. Der Wächter besetzt diesen\nBereich und ist unverwundbar.   Er erscheint in einer Gestal\ndie deiner Gottheit oder deinem Pantheon entspricht.\nEin Gegner, der sich erstmals in seinem Zug in\neinen Bereich im Abstand von bis zu drei Metern vom\nWächter bewegt oder seinen Zug dort beginnt, führt\neinen Geschicklichkeitsrettungswurf aus. Scheitert der\nWurf, so erleidet er 20 gleißenden Schaden, anderenfalls\ndie Hälfte. Wenn der Wächter insgesamt 60 Schaden\nbewirkt hat, verschwindet er.", classes: ["cleric"], isDefault: true },
  { id: 'hunger_von_hadar', name: 'Hunger von Hadar', level: 3, school: 'Beschwörung', page: 278, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (ein eingelegtes Tentakel) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu öffnest ein Tor zum Fernen Reich, einer Region voller\nunaussprechlicher Schrecken. Eine Kugel der Dunkelheit\nmit einem Radius von sechs Metern erscheint um einen\nPunkt in Reichweite und bleibt für die Wirkungsdauer\nbestehen. Die Kugel ist schwieriges Gelände und von\nverstörendem Gewisper und Schlürfgeräuschen erfüllt,\ndie bis zu neun Meter weit zu hören  sind. Weder\nmagisches noch natürliches Licht kann den Bereich\nerhellen, und Kreaturen, die sich vollständig darin\nbefinden, sind blind.\nJede Kreatur, die ihren Zug im Bereich beginnt, erleidet\nKälteschaden.\nJede Kreatur, die ihren Zug dort\nbeendet,\nmuss einen           Geschicklichkeitsrettungswurf\nbestehen, oder sie erleidet 2W6 Säureschaden durch\naußerweltliche Tentakel.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Kälte- oder der\nSäureschaden (nach deiner Wahl) um IW6 erhöht.", classes: ["warlock"], isDefault: true },
  { id: 'hypnotisches_muster', name: 'Hypnotisches Muster', level: 3, school: 'Illusion', page: 279, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V, G, M (eine Prise Konfetti)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nEin AnsımaR-HEXENMEISTER GIBT SEINE\nGEGNER DEM ZERSTÖRERISCHEN ZAUBER\nHUNGER von HADAR PREIS.\nDu erschaffst ein wirbelndes Muster aus Farben in einem\nWürfel mit neun Metern Kantenlänge in Reichweite.\nDas Muster erscheint für einen Moment und verschwindet\ndann. Jede Kreatur im Bereich, die das Muster sehen\nkann, muss einen Wei          ttungswurf bestehen, oder\nsie ist für die Wirkungsdauer bezaubert. Auf diese Art\nbezauberte Kreaturen sind kampfunfähig und haben eine\nBewegungsrate von 0.\nDer Zauber endet bei einer betroffenen Kreatur, wenn\nsie Schaden erleidet oder jemand anders eine Aktion\nverwendet, um die Kreatur aus ihrer Starre zu rütteln.\nt,", classes: ["bard","warlock"], isDefault: true },
  { id: 'identifizieren', name: 'Identifizieren', level: 1, school: 'Erkenntnis', page: 279, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Berührung | Komponenten: V, G, M (eine Perle im Wert von mindestens\n\n100. GM)\nWirkungsdauer: Unmittelbar\nDu berührst einen Gegenstand, solange du den Zauber\nwirkst. Falls es sich um einen magischen Gegenstand\nhandelt, erkennst du seine Eigenschaften und ihre\n‚Anwendung, und du weißt, ob er Einstimmung erfordert\nund wie viele Ladungen er besitzt, falls zutreffend.\nDu erfährst, ob aktuell Zauber auf den Gegenstand wirken,\nund wenn ja, welche. Falls der Gegenstand durch einen\nZauber erzeugt wurde, erfährst du dessen Namen.\nun                      BuaBE 5\nEin HaLBLinG-KLERIKER WIRKT HÜTER DES GLAUBENS,\nUM EINEN WILDEN WORG ABZUWEHREN.\nWenn du stattdessen beim Wirken des Zaubers eine\nKreatur durchgehend berührst, erfährst du, von welchen\nZaubern sie derzeit betroffen ist, falls zutreffend.", classes: ["bard","wizard"], isDefault: true },
  { id: 'illusionsschrift', name: 'Illusionsschrift', level: 1, school: 'Illusion', page: 280, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Berührung | Komponenten: G, M (Tinte im Wert von mindestens 10 GM,\n\ndie der Zauber verbraucht)\nWirkungsdauer: 10 Tage\nDu schreibst auf Pergament, Papier oder ein anderes\n‚geeignetes Material und erfüllst die Schrift mit einer\nIllusion, die für die Wirkungsdauer bestehen bleibt.\nFür dich und alle Kreaturen, die du beim Wirken des\nZaubers bestimmst, erscheint die Schrift ganz normal\nin deiner Handschrift und gibt den Inhalt wieder, den du\nniedergeschrieben hast. Für alle anderen erscheint eine\nunbekannte oder magische Schrift, die unverständlich ist.\nAlternativ kann die Illusion die Bedeutung der Nachricht,\ndie Handschrift oder die Sprache verändern, in der die\nNachricht verfasst ist. Die Sprache muss dir jedoch\nbekannt sein.\nFalls der Zauber gebannt wird, verschwinden sowohl\ndie echte Schrift als auch die Illusion.\nEine Kreatur mit Wahrer Blick kann die versteckte\nNachricht lesen.\n280   KAPITEL     7 | ZAUBER\n2525                         u", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'insektenplage', name: 'Insektenplage', level: 5, school: 'Beschwörung', page: 280, details: "Zeitaufwand: Aktion                                           ji | Reichweite: 90 Meter | Komponenten: V, G, M (eine Heuschrecke) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nIn einer Kugel mit einem Radius von sechs Metern\num einen Punkt deiner Wahl in Reichweite erscheint\nein Heuschreckenschwarm. Die Kugel bleibt für                      \\\ndie Wirkungsdauer bestehen. Ihr Bereich ist leicht\nverschleiert sowie schwieriges Gelände.\nWenn der Schwarm erscheint, führt jede Kreatur darin\neinen Konstitutionsrettungswurf   aus. Scheitert der Wurf,\nso erleidet sie 4W10 Stichschaden, anderenfalls die Hälfte.\nWenn eine Kreatur den Bereich des Zaubers in einem Zug\nerstmals betritt oder ihren Zug darin beendet, führt sie\ndiesen Rettungswurf ebenfalls aus. Eine Kreatur kann\ndiesen Rettungswurf\nnur einmal pro Zug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Schaden um IW10\nerhöht.\nver _\net", classes: ["druid","cleric","sorcerer"], isDefault: true },
  { id: 'irrgarten', name: 'Irrgarten', level: 8, school: 'Beschwörung', page: 281, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu verbannst eine Kreatur in Reichweite, die du sehen\nkannst, auf eine labyrinthartige Halbebene. Sie bleibt für die\nWirkungsdauer dort, oder bis sie dem Irrgarten entkommt.\nDas Ziel kann die Studieren-Aktion ausführen, um zu\nentkommen zu versuchen. Dazu führt es einen SG-20-\nIntelligenzwurf (Nachforschungen) aus. Bei einem Erfolg\nentkommt es, und der Zauber endet.\nWenn der Zauber endet, erscheint das Ziel in dem Bereich,\naus dem es wegteleportiert wurde, oder im nächstgelegenen\nfreien Bereich wieder, falls der ursprüngliche inzwischen\nbesetzt ist.", classes: ["wizard"], isDefault: true },
  { id: 'jallarzis_sturm', name: 'Jallarzis Sturm', level: 5, school: 'Hervorrufung', page: 281, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Prise Phosphor) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu entfesselst in einem zwölf Meter hohen Zylinder\nmit einem Radius von sechs Metern um einen Punkt in\nReichweite, den du sehen kannst, einen Gewittersturm.\nMir IHREM ZAUBER VALLARZIS STURM DES STRAHLENS\nÄssr DIE HEXENMEISTERIN VALLARZI VROCKS BEREUEN,\nDASS SIE DEN ABYS5 VERLASSEN HABEN.\nKreaturen in diesem Bereich sind taub und blind, und sie\nkönnen keine Zauber mit Verbalkomponenten wii\nWenn der Sturm erscheint, führt jede Kreatur darin\neinen Konstitutionsrettungswurf   aus. Scheitert der Wurf,\nso erleidet sie 2W10 gleißenden Schaden und 2WIO\nSchallschaden, anderenfalls die Hälfte. Wenn eine Kreatur\nden Bereich des Zaubers in einem Zug erstmals betritt oder\nihren Zug darin beendet, führt sie diesen Rettungswurf\nebenfalls aus. Eine Kreatur kann diesen Rettungswurf\nnur einmal pro Zug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. werden gleißender Schaden\nund Schallschaden jeweils um IW1O erhöht.", classes: ["wizard"], isDefault: true },
  { id: 'jallarzis_sturm_des_strahlens', name: 'Jallarzis Sturm Des Strahlens', level: 5, school: 'Hervorrufung', page: 281, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Prise Phosphor) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu entfesselst in einem zwölf Meter hohen Zylinder\nmit einem Radius von sechs Metern um einen Punkt in\nReichweite, den du sehen kannst, einen Gewittersturm.\nMir IHREM ZAUBER VALLARZIS STURM DES STRAHLENS\nÄssr DIE HEXENMEISTERIN VALLARZI VROCKS BEREUEN,\nDASS SIE DEN ABYS5 VERLASSEN HABEN.\nKreaturen in diesem Bereich sind taub und blind, und sie\nkönnen keine Zauber mit Verbalkomponenten wii\nWenn der Sturm erscheint, führt jede Kreatur darin\neinen Konstitutionsrettungswurf   aus. Scheitert der Wurf,\nso erleidet sie 2W10 gleißenden Schaden und 2WIO\nSchallschaden, anderenfalls die Hälfte. Wenn eine Kreatur\nden Bereich des Zaubers in einem Zug erstmals betritt oder\nihren Zug darin beendet, führt sie diesen Rettungswurf\nebenfalls aus. Eine Kreatur kann diesen Rettungswurf\nnur einmal pro Zug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. werden gleißender Schaden\nund Schallschaden jeweils um IW1O erhöht.", classes: ["warlock","wizard"], isDefault: true },
  { id: 'k_m_tier_beherrschen', name: 'K,M        Tier beherrschen', level: 4, school: 'Verzauberung', page: 318, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEin Tier in Reichweite, das du sehen kannst, muss\neinen Weisheitsrettungswurf bestehen, oder es ist für\ndie Wirkungsdauer bezaubert.       Wenn du oder deine\nVerbündeten gegen       das Ziel kämpfen, ist es beim\nRettungswurf\nim Vorteil. Wann immer das\nerleidet, wiederholt es den Rettungswurf. Bei einem Erfolg\n‚endet der Zauber bei ihm.\nDu verfügst über eine telepathische Verbindung mit\ndem bezauberten Ziel, solange ihr euch auf derselben\nExistenzebene befindet. Diese Verbindung kannst du in\ndeinem Zug nutzen, um dem Ziel Befehle zu erteilen (keine\nAktion erforderlich), beispielsweise „Greife diese Kreatur\nan“, „Laufe dorthin“ oder „Hole diesen Gegenstand“.\nDas Ziel gehorcht in seinem Zug, so gut es kann. Wenn\nes den Befehl ausgeführt hat und keine weiteren\nAnweisungen von dir erhält, verhält es sich nach seinen\nWünschen und versucht vor allem, sich zu schützen.\nDu kannst dem Ziel befehlen, eine Reaktion auszuführen,\nmusst dazu allerdings selbst eine Reaktion ausführen.\nVerwenden von Zauberplätzen höheren Grades:\nDeine Konzentration kann länger andauern: be\nZauberplatz des 5. Grades bis zu zehn Minuten, bei ein\nZauberplatz des 6. Grades bis zu einer Stunde und bei\neinem Zauberplatz ab dem 7. Grad bis zu acht Stunden.", classes: ["druid"], isDefault: true },
  { id: 'k_m_wahrer_blick', name: 'K,M        Wahrer Blick', level: 6, school: 'Erkenntnis', page: 334, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (Pilzpulver im Wert von mindestens\n25 GM, das der Zauber verbraucht)\nWirkungsdauer: 1 Stunde\nFür die Wirkungsdauer hat eine bereitwillige Kreatur,\ndie du berührst, Wahrer Blick mit einer Reichweite von\n36 Metern.", classes: ["warlock"], isDefault: true },
  { id: 'kaeltekegel', name: 'Kältekegel', level: 5, school: 'Hervorrufung', page: 282, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein kleiner Kegel aus Kristall oder Gl | Wirkungsdauer: Unmittelbar\n\nDu entfesselst einen Stoß eiskalter Luft. Jede Kreatur in\neinem Kegel von 18 Metern, der von dir ausgeht, führt\neinen Konstitutionsrettungswurf    aus. Scheitert der Wurf,\nso erleidet sie 8W8 Kälteschaden, anderenfalls die Hälfte.\nWird eine Kreatur durch diesen Zauber getötet, so wird\nsie zu einer gefrorenen Statue, bis sie auftaut.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Schaden um IW8\nerhöht.", classes: ["wizard"], isDefault: true },
  { id: 'kaeltestrahl', name: 'Kältestrahl', level: 0, school: 'Hervorrufung', page: 282, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nAuf eine Kreatur in Reichweite schießt ein eisiger\nblau-weißer Lichtstrahl zu. Führe einen Fernkampf-\nZauberangriff gegen das Ziel aus. Bei einem Treffer\nKAPITEL       7 | ZAUBER\nDER Eisi6e MAGIER OTILUKE TRIFFT\nMonstER mir Eınem KÄLTEKEGEL\nerleidet es IW8 Kälteschaden, und seine Bewegungsrate\nist bis zum Beginn deines nächsten Zugs um drei Meter\nverringert.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2W8), die 11. (3W8) und die\n17. (AW8) Stufe erreichst.\nas)", classes: ["sorcerer"], isDefault: true },
  { id: 'kalte_hand', name: 'Kalte Hand', level: 0, school: 'Nekromantie', page: 281, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V,G\nWirkungsdauer: Unmittelbar\nDu kanalisierst Grabeskälte und führst einen Nahkampf-\nZauberangriff auf ein Ziel in Reichweite aus. Bei einem\nTreffer erleidet das Ziel IW10 nekrotischen Schaden\nund kann bis zum Ende deines nächsten Zugs keine\nTrefferpunkte zurückerhalten.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W10 erhöht, wenn du die 5. (2W10), die 11. (3W10) und\ndie 17. (4W10) Stufe erreichst.\nKAPITEL       7 |   ZAUBER   281\nu.", classes: ["warlock","sorcerer"], isDefault: true },
  { id: 'kettenblitz', name: 'Kettenblitz', level: 6, school: 'Hervorrufung', page: 282, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (drei Silbernadeln) | Wirkungsdauer: Unmittelbar\n\nDu schleuderst einen Blitz auf ein Ziel in Reichweite,\ndas du sehen kannst. Dann springen drei Blitze von\ndiesem Ziel auf bis zu drei weitere Ziele deiner Wahl über,\ndie sich im Abstand von bis zu neun Metern vom ersten\nZiel befinden müssen. Beim Ziel kann es sich um eine\nKreatur oder einen Gegenstand handeln. Es kann nur von\neinem der Blitze getroffen werden.\nJedes Ziel führt einen Geschicklichkeitsrettungswurf\naus. Scheitert der Wurf, so erleidet es 10W8 Blitzschaden,\nanderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. springt ein zusätzlicher Blitz\nvom ersten Ziel auf ein weiteres über.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'klingenbann', name: 'Klingenbann', level: 0, school: 'Abwehr', page: 283, details: "Zauberer)\nktion\n: Selbst\nKomponenten: V,G\nWirkungsdauer: Konzentration, bis zu 1 Minute\nWann immer eine Kreatur während der Wirkungsdauer\neinen Angriffswurf gegen dich ausführt, zieht sie IW4\nvom Angriffswurfab", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'klingenbarriere', name: 'Klingenbarriere', level: 6, school: 'Hervorrufung', page: 283, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst eine Wand wirbelnder Klingen aus magischer\nEnergie. Sie erscheint in Reichweite und bleibt für die\nWirkungsdauer bestehen. Du erschaffst entweder eine\ngerade Wand, die bis zu 30 Meter lang ist, oder eine\nringförmige Wand mit einem Radius von bis zu neun\nMetern. Sie ist in beiden Fällen sechs Meter hoch und\n1,5 Meter   dick. Die Wand bietet Dreivierteldeckung,\nund ihr Bereich stellt schwieriges Gelände d;\nJede Kreatur im Bereich der Wand führt einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 6W10 Energieschaden, anderenfalls die\nHälfte. Auch Kreaturen, die sich in den Bereich der\nWand begeben oder ihren Zug darin beenden, führen den\nRettungswurf aus.     Jede Kreatur führt den Rettungswurf\nnur einmal pro Zug aus\nKon\nNekromantiezauber 8. Grades (Magier)\nZeitaufwand: 1 Stunde\nReichweite: Berührung\nKomponenten: V, G, M (ein Diamant im Wert von\nmindestens 1.000 GM, den der Zauber verbraucht,\nund ein verschließbares Gefäß im Wert von mindestens\nMaterial:\n2.000 GM, das groß genug ist, um die zu klonende\nKreatur aufzunehmen)\nWirkungsdauer: Unmittelbar\nDu berührst eine Kreatur        oder mindestens 16 Kubikzenti-\nmeter von ihrem Fleisch. Im Gefäß, das du für den Zauber\n=      wendet hast, wächst ein regloses Duplikat der Kreatur.\nEs ist nach 120 Tagen ausgewachsen. Du bestimmst,\nob es so alt wie die Kreatur oder jünger ist. Der Klon\nbleibt reglos und beliebig lange erhalten, sofern das Gefäß\nnicht geöffnet wird\nStirbt die ursprüngliche Kreatur, wenn der Klon\nausgewachsen ist, so wird ihre Seele auf den Klon\nübertragen, sofern sie frei und bereitwillig ist. Der Klon\nist körperlich mit dem Original identisch und besitzt\ndessen Persönlichkeit, seine Erinnerungen und\nFähigkeiten, jedoch nicht seine Ausrüstung. Überreste\nder ursprünglichen Kreatur werden gegebenenfalls    reglos\nund können nicht wiederbelebt werden, da sich die Seele\nder Kreatur anderswo befindet.", classes: ["cleric"], isDefault: true },
  { id: 'klopfen', name: 'Klopfen', level: 2, school: 'Transmutation', page: 283, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nWähle einen Gegenstand in Reichweite aus, den du sehen\nkannst. Es kann sich um eine Tür, eine Kiste, ein Paar\nHandschellen, ein Vorhängeschloss oder einen anderen\nGegenstand handeln, der auf magische oder gewöhnliche\nArt verschlossen ist.                                                  |\nWenn das Ziel mit einem gewöhnlichen Schloss                         |\nverschlossen, verriegelt oder verklemmt ist, wird es\ngeöffnet, entriegelt oder gelöst. Wenn der Gegenstand\nmehrere Schlösser besitzt, wird nur eines davon geöffnet\nIst das Ziel durch den Zauber Arkanes Schloss verriegelt,\nso wird dieser Zauber zehn Minuten lang unterdrückt\nIn dieser Zeit kann das Ziel geöffnet und geschlossen\nwerden.\nWenn du den Zauber wirkst, gibt deii         iel ein lautes\nKlopfgeräusch von sich, welches bis zu 90 Meter weit\nzu hören ist.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'konstrukt_herbeirufen', name: 'Konstrukt Herbeirufen', level: 4, school: 'Beschwörung', page: 283, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (eine Schatulle im Wert von\n\nmindestens 400 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst den Geist eines Konstrukts herbei. Er erscheint\nin einem freien Bereich in Reichweite, den du sehen kannst,\nund verwendet den Wertekasten eines Konstruktgeists.\nWenn du den Zauber wirkst, entscheide dich für ein\nLehm, Eisen oder\nStein. Die Kreatur sieht aus wie\neine belebte Statue (du bestimmst das Erscheinungsbild)\naus dem ausgewählten Material, durch welches einige\nDetails im Wertekasten bestimmt werden. Die Kreatur\nverschwindet, wenn ihr          fferpunkte auf O sinken oder\nder Zauber endet.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nist direkt nach dir am Zug. Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades: Verwende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.\nKAPITEL     7 | ZAUBER      283\nKonsTRuKTGEIsT (Stein)\nKOoNSTRUKTGEIST\nRes Konstrukt,     neutral\nRK 13 + Zaubergrad\nTP 40 + 15 für jeden Zaubergrad ab dem 5,\nBewegungsrate 9 m\n1oD RW\nSTÄ   18   +4    +4         Ges   10    +0   +0    Kon   18\nInt   14   +2    +2         Wei   11    +0   #0    CHA 5\nResistenzen Gift\nImmunitäten Bezaubert, Erschöpft, Gelähmt, Verängstigt,\nVergiftet\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Versteht die Sprachen, die du sprichst\nIG - (EP0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nErhitzter Körper (nur Metall): Eine Kreatur, die den Geist\nmit einem Nahkampfangriff   trifft oder ihren Zug vom Geist\ngepackt beginnt, erleidet 1W10 Feuerschaden.\nSteinerne Lethargie (nur Stein): Wenn eine Kreatur ihren\nZug im Abstand von bis zu drei Metern vom Geist beginnt,\nkann der Geist mit magischer Energie auf sie zielen, sofern\ner sie sehen kann. Weisheitsrettungswurf: Der SG entspricht\ndeinem Zauberrettungswurf-SG, das Ziel. Misserfolg:\nDas Ziel kann bis zum Beginn seines nächsten Zugs keine\nGelegenheitsangriffe ausführen, und seine Bewegungsrate\nist halbiert.\nAKTIONEN\nMehrfachangriff: Der Geist führt eine Anzahl von Hiebangriffen\naus, die der Hälfte des Zaubergrads entspricht (abgerundet)\nHieb: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: W8+4 + Zaubergrad Wuchtschaden\nREAKTIONEN\nBerserkerpeitsche (nur Ton): Auslöser: Der Geist erleidet\nSchaden durch eine Kreatur. Antwort: Der Geist führt einen\n| Hiebangriff gegen die Kreatur aus, sofern möglich, oder er\nnähert sich der Kreatur bis zur Hälfte der Bewegungsrate,\nohne Gelegenheitsangriffe zu provozieren.", classes: ["wizard"], isDefault: true },
  { id: 'kontakt_zu_anderen', name: 'Kontakt zu anderen', level: 5, school: 'Erkenntnis', page: 284, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: 1 Minute\n\nDu trittst mental mit einem Halbgott, dem Geist eines\nlange verstorbenen Weisen oder einem anderen kundigen\nWesen von einer anderen Ebene in Kontakt. Der Kontakt\nzu dieser außerweltlichen Intelligenz kann deinen Verstand\nbrechen. Wenn du diesen Zauber wirkst, führe einen\nSG-15-Intelligenzrettungswurf\naus. Bei einem erfolgreichen\nRettungswurf kannst du dem Wesen bis zu fünf Fragen\n+4   +4\nstellen. Du musst deine Fragen stellen, bevor der Zauber\n-3   -3   endet. Der SL beantwortet    jede Frage mit einem einzelnen\nWort wie „Ja“, „Nein“, „Vielleicht“, „Niemals“,    \'elevar\noder „Unklar“ (wenn das Wesen die Antwort nicht kennt).\nFalls eine Antwort mit nur einem Wort irreführend wäre,\nkann der SL stattdessen einen kurzen Satz als Antwort\ngeben.\nScheitert der Wurf, so erleidest du 6W6 psychischen\nSchaden und bist kampfunfähig, bis du eine lange Rast\nbeendest. Der Zauber Vollständige Genesung beendet diesen\nEffekt", classes: ["warlock"], isDefault: true },
  { id: 'kreatur_aufspueren', name: 'Kreatur aufspüren', level: 4, school: 'Erkenntnis', page: 284, details: "Paladin, Waldläufer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V,G, M (etwas Fell von einem Bluthund)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nBeschreibe oder nenne eine Kreatur, mit der du vertraut\nbist. Sofern die Kreatur sich im Abstand von bis zu\n300 Metern von dir befindet, spürst du, in welcher\nRichtung ihr Aufenthaltsort liegt. Bewegt sich die Kreatur,\nso weißt du, in welche Richtung.\nDer Zauber kann eine bestimmte dir bekannte Kreatur\naufspüren oder die nächste Kreatur einer bestimmten\nArt (wie ein Mensch oder ein Einhorn), sofern du eine\nsolche Kreatur mindestens einmal aus der Nähe gesehen\nhast (aus höchstens neun Metern Entfernung). Hat die\nbeschriebene oder genannte Kreatur        eine andere Gestalt\nangenommen, beispielsweise durch die Zauber Fleisch zu\nStein oder Verwandlung, so kann dieser Zauber die Kreatur\nnicht aufspüren.\nDer Zauber kann die Kreatur auch dann nicht aufspüren,\nwenn Blei den direkten Weg zwischen dir und ihr\nblockiert - egal, welchen Durchmesser es hat.", classes: ["bard","cleric","druid","paladin","ranger","wizard"], isDefault: true },
  { id: 'kreis_der_macht', name: 'Kreis der Macht', level: 5, school: 'Abwehr', page: 285, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer geht eine Aura mit einer Ausströ-\nmung von neun Metern von dir aus. In der Aura seid du\nund deine Verbündeten bei Rettungswürfen gegen Zauber\nund andere magische Effekte im Vorteil. Außerdem\nerleidet eine betroffene Kreatur bei einem erfolgreichen\nRettungswurf gegen Zauber oder magische Effekte, der\nden Schaden halbiert, stattdessen gar keinen Schaden.", classes: ["cleric","paladin","wizard"], isDefault: true },
  { id: 'kreis_der_teleportation', name: 'Kreis der Teleportation', level: 5, school: 'Beschwörung', page: 285, details: "Zauberer)\nZeitaufwand: 1 Minute\nReichweite: 3 Meter\nKomponenten: V, M (seltene Tinten im Wert von\nmindestens 50 GM, die der Zauber verbraucht)\nWirkungsdauer: 1 Runde\nWenn du den Zauber wirkst, zeichnest du einen Kreis mit\neinem Radius von 1,5 Metern auf den Boden. In den Kreis\narbeitest du Siegel ein, die deine aktuelle Position mit\neinem anderen dauerhaften Kreis der Teleportation deiner\nWahl verbinden, dessen       Siegelsequenz du kennst und\nder sich auf derselben Existenzebene befindet. Im Kreis\nöffnet sich ein schimmerndes Portal, das bis zum Ende\ndeines nächsten Zugs offen bleibt. Jede Kreatur, die durch\ndas Portal tritt, erscheint sofort in einem freien Bereich\nim Abstand von bis zu 1,5 Metern um den Zielkreis, falls\nverfügbar, ansonsten im nächsten freien Bereich,\nViele größeren Tempel, Gildenhallen und weitere wichtige\nOrte verfügen über dauerhafte Kreise der Teleportation.\nJeder Kreis besitzt eine einzigartige Siegelsequenz,\neine Reihe von Runen, die in einem bestimmten        Muster\nangeordnet sind.\nWenn du diesen Zauber erlernst, erhältst du die Siegel-\nsequenzen z           Zielorte auf der materiellen Ebene nach\nWahl des                fe deiner Abenteuer könntest du weitere\nSiegelsequenzen erfahren. Um eine neue Siegelsequenz zu\nerlernen, musst du sie eine Minute lang studieren.\nWenn du diesen Zauber 365 Tage lang täglich am selben\nOrt wirkst, erschaffst du einen dauerhaften Kreis der\nTeleportation.", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'kreuzfahrermantel', name: 'Kreuzfahrermantel', level: 3, school: 'Transmutation', page: 285, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nVon dir geht eine magische Aura mit einer Ausströmung\nvon neun Metern aus. In der Aura bewirken du und deine\nVerbündeten jeweils zusätzlich IW4 gleißenden Schaden,\nwenn ihr einen Waffenangrifoder\nf einen waffenlosen\nAngriff ausführt.", classes: ["paladin"], isDefault: true },
  { id: 'krone_des_wahnsinns', name: 'Krone des Wahnsinns', level: 2, school: 'Verzauberung', page: 285, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V,G\nWirkungsdauer: Konzentration, bis zu 1 Minute\nEine Kreatur in Reichweite, die du sehen kannst, muss\neinen Weisheitsrettungswurf bestehen, oder sie ist fü:\ndie Wirkun;     ıer bezaubert. Wenn die Kreatur kein\nHumanoide ist, besteht sie den Rettungswurf automatisch.\nAuf dem Kopf des bezauberten Ziels erscheint eine\ngeisterhafte Krone. Da          iel muss sı   ne Aktion in jedem\nseiner Züge vor seiner Bewegung verwenden, um einen\nNahkampfangriff    gegen eine Kreatur außer sich selbst\nauszuführen, die du mental bestimmst. Das Ziel kann\nin seinem Zug normal handeln, wenn du keine Kreatur.\nauswählst oder sich keine Kreatur in seiner Reichweite\nbefindet. Das Ziel wiederholt den Rettungswurfam Ende\njedes seiner Züge. Bei einem Erfolg endet der Zauber.\nIn deinen folgenden Zügen musst du die magische Aktion\nausführen, um die Kontrolle über das Ziel zu behalten,\noder der Zauber endet.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'kugel_der_unverwundbarkeit', name: 'Kugel der Unverwundbarkeit', level: 6, school: 'Abwehr', page: 285, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Glasperle) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nIn einerAusströmung von drei Metern erscheint für die\nWirkungsdauer eine unbewegliche schimmernde Barriere\num dich herum,\nJeder Zauber des höchstens 5. Grades, der von außerhalb\nder Barriere gewirkt wird, hat keinen Effekt auf Kreaturen\noder Gegenstände im Innern. Ein solcher Zauber kann\nKreaturen und Gegenstände innerhalb der Barriere zum Ziel\nhaben, hat jedoch keinen Effekt auf sie. Gleichermaßen ist\nder Bereich innerhalb der Barriere von Wirkungsbereichen\nsolcher Zauber ausgeschlossen\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. blockiert die Barriere einen\nGrad höhere Zauber.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'lange_schritte', name: 'Lange Schritte', level: 1, school: 'Transmutation', page: 285, details: "Waldläufer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine Prise Erde)\nWirkungsdauer: 1 Stunde\nDu berührst eine Kreatur. Für die Wirkungsdauer ist die\nBewegungsrate des Ziels um drei Meter erhöht.\nKAPITEL      7 | ZAUBER\nOses TRuGBıLo\nKann Itiu\nWELTLICHEN UN!\nWUNDERLICHEN\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","wizard"], isDefault: true },
  { id: 'lautloses_trugbild', name: 'Lautloses Trugbild', level: 1, school: 'Illusion', page: 286, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Vlies) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst das Abbild eines Gegenstands, einer Kreatur\n‚oder eines anderen sichtbaren Phänomens, das nicht\ngrößer als ein Würfel mit 4,5 Metern Kantenlänge sein\ndarf. Das Abbild erscheint an einem Punkt in Reichweite\nund bleibt für die Wirkungsdauer bestehen. Es ist ein rein\nvisueller Eindruck ohne Geräusche, Gerüche oder andere\nSinneseffekte.\nAls magische Aktion kannst du das Abbild an jeden\nbeliebigen Punkt in Reichweite bewegen. Dabei kannst du\ndas Abbild so verändern, dass seine Bewegung natürlich\nerscheint. Beispiel: Wenn du das Abbild einer Kreatur\nerschaffst und bewegst, kannst du es so verändern,\ndass es zu laufen scheint.\nPhysische Interaktionen mit dem Abbild enttarnen es\nals Illusion, da Dinge es einfach durchdringen können.\nEine Kreatur, die das Abbild mit der Studieren-Aktion\nuntersucht, kann mit einem erfolgreichen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-SG\nerkennen, dass es sich um eine Illusion handelt. Erkennt\neine Kreatur die Illusion als solche, so wird das Abbild für\nsie durchscheinend.\nLeid\nNekromantii       ıber 6. Grades (Kleriker)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V,G\nWirkungsdauer: Unmittelbar\n286          KAPITEL        7 | ZAUBER\nDu entfesselst virulente Magie auf eine Kreatur in\nReichweite, die du sehen kannst. Das       Ziel führt einen\nKonstitutionsrettungswurf aus. Scheitert der Wı\nso erleidet es 14W6 nekrotischen Schaden, und sein\nTrefferpunktemaximum wird um den Betrag des erlittenen\nnekrotischen Schadens verringert. Bei einem erfolgreichen\nRettungswurf erleidet das    Ziel nur halb so viel Schaden.\nDieser Zauber kann das Trefferpunktemaximum des Ziels\nnicht unter 1 verringern.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'leid', name: 'Leid', level: 6, school: 'Nekromantie', page: 308, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Stunde\n\nDu veränderst dein Aussehen einschließlich Kleidung,\nRüstung, Waffen und anderer Habseligkeiten, bis der Zauber\nendet oder du ihn mit einer Aktion beendest. Du kannst\n30 Zentimeter größer oder kleiner sowie schwerer oder\nleichter erscheinen. Allerdings musst du eine Gestalt mit\nder gleichen Grundanordnung von Gliedmaßen annehmen.\nAbgesehen davon sind die Einzelheiten der Illusion dir\nüberlassen\nEiner genauen körperlichen Untersuchung halten die\nVeränderungen dieser Illusion nicht stand. Wenn du\ndiesen Zauber beispielsweise nutzt, um dir einen Hut\naufzusetzen, durchdringen Gegenstände diesen einfach.\nWill jemand den Hut berühren, so fühlt er dort nichts.\nUm deine Verkleidung als solche zu erkennen, muss\neine Kreatur die Studieren-Aktion ausführen, um dein\nAussehen zu untersuchen, und einen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-SG\nbestehen.\ns-", classes: ["cleric"], isDefault: true },
  { id: 'lenkendes_geschoss', name: 'Lenkendes Geschoss', level: 1, school: 'Hervorrufung', page: 286, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: 1 Runde\n\nDu schleuderst einen Lichtblitz auf eine Kreatur in\nReichweite. Führe      einen Fernkampf-Zauberangriff\ngegen\ndas Ziel aus. Bei einem Treffer erleidet es 4W6 gleißenden\nSchaden, und der nächste Angriffswurf, der vor dem Ende\ndeines nächsten Zugs gegen es ausgeführt wird, ist im\nVorteil.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.\nrer)", classes: ["cleric"], isDefault: true },
  { id: 'leomunds_geheime_truhe', name: 'Leomunds Geheime Truhe', level: 4, school: 'Beschwörung', page: 286, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Truhe in den Abmessungen\n\n90 mal 60 mal 60 Zentimeter aus seltenen Materialien\nim Wert von mindestens 5.000 GM und eine winzige\nNachbildung der Truhe aus den gleichen Materialien\nim Wert von mindestens 50 GM)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu versteckst eine Truhe mit ihrem gesamten Inhalt auf der\nÄtherebene. Dazu musst du beide Materialkomponenten\nfür den Zauber berühren, die Truhe und die winzige\nNachbildung. Die Truhe fasst bis zu 324 Liter anorganischen\nMaterials (90 mal 60 mal 60 Zentimeter).\nSolange sich die Truhe auf der Ätherebene befindet,\nkannst du mit einer magischen Aktion die Nachbildung\nberühren, um die Truhe herbeizurufen. Sie erscheint\nin einem freien Bereich auf dem Boden im Abstand von\nbis zu 1,5 Metern von dir. Du kannst die Truhe wieder\nauf die Ätherebene zurückschicken, indem du mit einer\nmagischen Aktion die Truhe und ihre Nachbildung\ngleichzeitig berührst.\nNach 60 Tagen besteht am Ende jedes Tages eine\nkumulative Chance von fünf Prozent, dass der Zauber\nendet. Er endet auch dann, wenn du den Zauber erneut\nwirkst oder die kleine Nachbildung zerstört wird. Wenn\nder Zauber endet, während sich die große Truhe auf der\nÄtherebene befindet, bleibt sie dort, bis sie von dir oder\n‚jemand anderem gefunden wird.", classes: ["wizard"], isDefault: true },
  { id: 'leomunds_winzige_huette', name: 'Leomunds Winzige Hütte', level: 3, school: 'Hervorrufung', page: 287, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (eine Kristallperle) | Wirkungsdauer: 8 Stunden\n\nUm dich herum entsteht eine Ausströmung von drei Metern\nund bleibt für die Wirkungsdauer ortsfest. Der Zauber\nscheitert beim Wirken, wenn die Ausströmung nicht groß\ngenug ist, um alle Kreaturen in ihrem Bereich vollständig\naufzunehmen.\nKreaturen und Gegenstände, die sich beim Wirken des\nZaubers innerhalb der Ausströmung befinden, können\nsich frei darin bewegen oder bewegt werden. Andere\nKreaturen und Gegenstände können sie nicht passieren\nZauber des höchstens 3. Grades     können nicht durch die\nAusströmung hindurch gewirkt werden, und ihre Effekte\nkönnen sich nicht bis in die Ausströmung erstrecken.\nDie Atmosphäre innerhalb der Ausströmung ist\nunabhängig vom Wetter außerhalb angenehm und trocken\n\"ür die Wirkungsdauer kannst du befehlen, dass innerhalb.\nder Ausströmung dämmriges        Licht oder Dunkelheit\nherrschen soll (keine Aktion erforderlich). Die Ausströmung\nist von außen undurchsichtig und erscheint in einer\ndeiner Wahl. Von innen ist sie durchsichtig.\nDer Zauber endet vorzeitig, wenn du die Ausströmung\nverlässt oder den Zauber erneut wirkst\nwi", classes: ["bard","wizard"], isDefault: true },
  { id: 'leuchtfeuer_der_hoffnung', name: 'Leuchtfeuer  der Hoffnung', level: 3, school: 'Abwehr', page: 287, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu ] Minute\n\nWähle eine beliebige Anzahl von Kreaturen in Reichweite\naus. Für die Wirkungsdauer         >des Ziel bei Weisheits-\nTodesrettungswürfen im Vorteil und erhält bei jeder Heilung\ndie höchstmögliche Anzahl von Trefferpunkten zurück.\nLicHt\nZaubertrick der Hervorrufung (Barde, Kleriker, Magier,\nZauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, M (ein Glühwürmchen oder\nPhosphoreszierendes Moos)\nWirkungsdauer: 1 Stunde\nDu berührst einen Gegenstand von höchstens großer Größe,\nder nicht von jemand anderem getragen oder gehalten wird.\nFür die Wirkungsdauer spendet dieser Gegenstand in einem\nRadius von sechs Metern helles Licht und in einem Radius\nvon weiteren sechs Metern dämmriges Licht. Du kannst\ndie Farbe des Lichts frei wählen.\nWird der Gegenstand mit etwas Undurchsichtigem\nabgedeckt, so wird das Licht blockiert. Der Zauber endet\nvorzeitig, wenn du ihn erneut wirkst.", classes: ["cleric"], isDefault: true },
  { id: 'licht', name: 'Licht', level: 0, school: 'Hervorrufung', page: 299, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer umgibt kühles Licht deinen\nKörper und spendet in einem Radius von sechs Metern\nhelles   Licht und in einem Radius von weiteren sechs\nMetern dämmriges Licht,\nFür die Wirkungsdauer bist du gegen gleißenden\nSchaden resistent, und deine Nahkampfangriffe bewirken\nbei einem     Treffer zusätzlich 2W6 gleißenden Schaden.\nAußerdem kannst du sofort, nachdem du Schaden durch\neine Kreatur im Abstand von bis zu 18 Metern von dir\nerlitten hast, die du sehen kannst, eine Reaktion ausführen,\num die Kreatur zu einem Konstitutionsrettungswurf zu\nzwingen. Scheitert der Wurf, so ist die Kreatur bis zum\nEnde deines nächsten Zugs blind", classes: ["bard","cleric","sorcerer"], isDefault: true },
  { id: 'macht_der', name: 'Macht der', level: 2, school: 'Illusion', page: 287, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Vlies) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu versuchst, im Verstand einer Kreatur in Reichweite,\ndie du sehen kannst, eine Illusion zu erschaffen. Das Z;\nführt einen Intelligenzrettungswurf\naus. Scheitert der\nWurf, so erzeugst du ein geisterhaft sichtbares Phänomen,\nbeispielsweise einen Gegenstand oder eine Kreatur.\nDas Phänomen kann nicht größer sein als ein Würfel mit\ndrei Metern Kantenlänge. Es ist nur für die Wirkungsdauer\nund nur für das Ziel sichtbar. Das Phänomen umfasst auch\nGeräusche, Temperaturen und andere Stimuli,\nDas Ziel kann die Studieren-Aktion ausführen, um das\nPhänomen mit einem Intelligenzwurf (Nachfors \'hungen)\ngegen deinen Zauberrettungswurf-SG zu untersuchen.\nBei einem Erfolg bemerkt das Ziel, dass es sich um eine\nFarbe   Illusion handelt, und der Zauber endet\nSolange das   Ziel vom Zauber betroffen ist, behandelt es\ndas Phänomen, als wäre dieses real.      Unlogische Ergebnisse\nder Interaktion mit dem Phänomen rationalisiert es.\nBeispiel: Wenn das Ziel eine geisterhafte Brücke betreten\nund den Absturz überlebt, so glaubt es weiterhin,\ndie Brücke würde existieren, und sucht sich eine andere\nErklärung für den Sturz.\nDas betroffene Ziel kann sogar Schaden durch das\nPhänomen erleiden, wenn dieses eine gefährliche\nKreatur oder eine anderweitige Gefahr repräsentiert.\nDas Phänomen kann dem Ziel in jedem deiner Züge\n2WB8 psychischen Schaden zufügen, sofern das Ziel sich\nim Bereich des Phänomens oder im Abstand von bis zu\nund     1,5 Metern von ihm aufhält. Das Ziel erlebt den Schaden\nals von einer Art, die zur Illusion passt.", classes: ["bard","wizard"], isDefault: true },
  { id: 'maechtige_unsichtbarkeit', name: 'Mächtige Unsichtbarkeit', level: 4, school: 'Illusion', page: 287, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEine Kreatur, die du berührs\nZauber endet,\n‚wird unsichtbar,    bis der", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'maechtiges_trugbild', name: 'Mächtiges Trugbild', level: 3, school: 'Illusion', page: 286, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V, G, M (ein Stück Vlies)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nDu erschaffst das Abbild eines Gegenstands, einer Kreatur\noder eines anderen sichtbaren Phänomens, das nicht\ngrößer als ein Würfel mit sechs Metern Kantenlänge sein\ndarf. Das Abbild erscheint an einem Punkt in Reichweite\nund bleibt für die Wirkungsdauer bestehen. Es wirkt\necht, einschließlich passender Geräusche, Gerüche\nund Temperaturen, kann jedoch weder Schaden noch\nZustände bewirken.\n‚Wenn du dich in Reichweite der Illusion befindest,\nkannst du sie mit einer magischen Aktion an einen\nanderen Ort deiner Wahl in Reichweite bewegen. Dabei\nkannst du das Abbild so verändern, dass seine Bewegung\nnatürlich erscheint. Beispiel: Wenn du das Abbild einer\nKreatur erschaffst und bewegst, kannst du es so verändern,\ndass es zu laufen scheint. Außerdem kannst du die Illusion\nverschiedene Geräusche erzeugen oder sogar ein Gespräch\nführen lassen.\nPhysische Interaktionen mit dem Abbild enttarnen es\nals Illusion, da Dinge es einfach durchdringen können.\nEine Kreatur, die das Abbild mit der Studieren-Aktion\nuntersucht, kann mit einem erfolgreichen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-\nSG erkennen, dass es sich um eine Illusion handelt.\nIn diesem Fall sieht sie das Abbild als durchscheinend\nund nimmt auch die anderen sensorischen Eigenschaften\nabgeschwächt wahr,\nVerwenden von Zauberplätzen höheren Grades: Bei einem\nZauberplatz ab dem 4. Grad wirkt der Zauber, bis er gebannt\nwird, ohne dass er Konzentration erfordert.", classes: ["bard","warlock"], isDefault: true },
  { id: 'maeichtige_unsichtbarkeit', name: 'Mäichtige Unsichtbarkeit', level: 4, school: 'Illusion', page: 287, details: "Zauberer)\nZeitaufwand:      Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine Wimper in Gummiarabikum)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nEine Kreatur, die du berührst, wird unsichtbar, bis der\nZauber endet. Der Zauber endet vorzeitig, sobald das Ziel\neinen Angriffswurf ausgeführt, Schaden bewirkt oder\nselbst einen Zauber gewirkt hat\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf eine weitere\nKreatur zielen.", classes: ["wizard"], isDefault: true },
  { id: 'magie_bannen', name: 'Magie bannen', level: 3, school: 'Abwehr', page: 288, details: "Magier, Paladin, Waldläufer, Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V,G\nWirkungsdauer: Unmittelbar\nWähle eine Kreatur, einen Gegenstand oder einen\nmagischen Effekt in Reichweite aus. Jeder Zauber des\nhöchstens 3. Grades, der aktuell auf das Ziel wirkt, wird\nbeendet. Führe für jeden Zauber des mindestens 4. Grades,\nder auf das Ziel wirkt, einen Attributswurf mit deinem\nAttribut zum Zauberwirken (SG 10 plus Grad des Zaubers)\naus. Bei einem Erfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades:\nDu beendest automatisch einen Zauber, der auf das\nZiel wirkt, wenn dessen Grad höchstens dem des\nZauberplatzes entspricht, den du verwendest.\nKAPITEL      7 | ZAUBER", classes: ["bard","cleric","druid","paladin","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'magie_entdecken', name: 'Magie entdecken', level: 1, school: 'Erkenntnis', page: 288, details: "Magier, Paladin, Waldläufer, Zauberer)\nZeitaufwand: Aktion oder Ritual\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nWährend der Wirkungsdauer nimmst du magische Effekte\nim Abstand von bis zu neun Metern von dir wahr. Wenn\ndu magische Effekte wahrnimmst, kannst du die magische\nAktion ausführen, um rund um sichtbare Kreaturen und\nGegenstände im Bereich, auf welche die Magie wirkt, eine\nschwache Aura zu sehen. Wurde der Effekt durch einen\nZauber hervorgerufen, so erkennst du dessen Schule der\nMagie.\nDer Zauber wird von 30 Zentimetern Stein, Erde oder\nHolz sowie von 2,5 Zentimetern Metall oder einer dünnen\nBleischicht blockiert.", classes: ["bard","cleric","druid","paladin","ranger","sorcerer","wizard","warlock"], isDefault: true },
  { id: 'magierhand', name: 'Magierhand', level: 0, school: 'Beschwörung', page: 288, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G\nWirkungsdauer: 1 Minute\nAn einem Punkt deiner Wahl in Reichweite erscheint\neine geisterhafte schwebende Hand. Sie bleibt für die\nWirkungsdauer bestehen. Die Hand verschwindet, wenn\nsie weiter als neun Meter von dir entfernt ist oder du den\nZauber erneut wirkst.\nWenn du den Zauber wirkst, kannst du mithilfe der           .\nHand mit Gegenständen interagieren, unverschlossene\n‘Türen oder Behälter öffnen, Gegenstände in einem\nBehälter verstauen oder daraus hervorholen oder den\nInhalt einer Phiole ausgießen.\nIn deinen folgenden Zügen kannst du die Hand als\nmagische Aktion erneut auf diese Art kontrollieren.\nAls Teil dieser Aktion kannst du die Hand bis zu\nneun Meter weit bewegen.\nDie Hand kann nicht angreifen, keine magischen\nGegenstände aktivieren und nicht mehr als\nfünf Kilogramm Gewicht tragen.", classes: ["bard","warlock","wizard","sorcerer"], isDefault: true },
  { id: 'magierruestung', name: 'Magierrüstung', level: 1, school: 'Abwehr', page: 288, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Stück gehärtetes Leder) | Wirkungsdauer: 8 Stunden\n\nDu berührst eine bereitwillige Kreatur, die keine Rüstung\nträgt. Für die Wirkungsdauer erhält das Ziel eine Basis-RK\nvon 13 plus ihrem Geschicklichkeitsmodifikator. Der Zauber\nendet vorzeitig, wenn das Ziel eine Rüstung anlegt.", classes: ["wizard"], isDefault: true },
  { id: 'magische_waffe', name: 'Magische Waffe', level: 2, school: 'Transmutation', page: 289, details: "Zauberer)\nZeitaufwand: Bonusaktion\nReichweite: Berührung\nKomponenten: V, G\nWirkungsdauer: 1 Stunde\nDu berührst eine nichtmagische Waffe. Für die\nWirkungsdauer ist diese Waffe eine magische Waffe mit\neinem Bonus von +1 auf Angriffs- und Schadenswürfe.\nDer Zauber endet vorzeitig, wenn du ihn erneut wirkst\nVerwenden von Zauberplätzen höheren Grades:\nBei einem Zauberplatz des 3. bis 5. Grades wird der\nBonus auf +2 erhöht. Bei einem Zauberplatz ab dem\n6. Grad wird der Bonus auf +3 erhöht.", classes: ["paladin","ranger","wizard"], isDefault: true },
  { id: 'magischer_mund', name: 'Magischer Mund', level: 2, school: 'Illusion', page: 289, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: 9 Meter | Komponenten: V, G, M (Jadestaub im Wert von mindestens\n\n10 GM, den der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt wird\nEIN MENSCHLICHER MAGIER TROTZT MIT\nMAGIERRÜSTUNG UND DEN TIELSICHEREN BoLzen\nvon MAGISCHES Geschoss DER GEFAHR.\nDu implantierst eine Botschaft in einen Gegenstand in\nReichweite. Diese Botschaft wird bei einer bestimmten\nAuslösebedingung ausgesprochen. Wähle einen Gegenstand\naus, den du sehen kannst und der nicht von einer anderen\nKreatur getragen oder gehalten wird. Sprich dann die\nBotschaft au       kann höchstens 25 Worte enthalten,\n‚jedoch über einen Zeitraum von bis zu zehn Minuten\nübermittelt werden. Bestimme zum Schluss den Umstand,\nunter dem der Zauber ausgelöst und deine Botschaft\nübermittelt wird.\nWenn dieser Auslöser eintritt, erscheint ein magischer\nMund auf dem Gegenstand und spricht die Botschaft mit\ndeiner Stimme und deiner Sprachlautstärke. Verfügt der\nausgewählte Gegenstand über einen Mund oder etwas,\ndas wie ein Mund aussieht, beispielsweise den Mund einer\nStatue, so erscheint der magische Mund dort, sodass\ndie Worte aus dem Mund des Gegenstands zu kommen\nscheinen. Wenn du diesen Zauber wirkst, kannst du\nentscheiden, ob er nach einmaligem Übermitteln der\nBotschaft endet oder aber bestehen bleibt und die Botschaft\n‚jeweils wiederholt wird, wenn die Auslösebedingung erneut\nerfüllt ist.\nDer Auslöser kann beliebig allgemein oder detailliert sein.\nEr muss jedoch auf sichtbaren und hörbaren Umständen\nbasieren, die im Abstand von bis zu neun Metern um\nden Gegenstand auftreten. Beispielweise könntest du\nbestimmen, dass die Botschaft übermittelt wird, sobald eine\nKreatur sich dem Gegenstand auf neun Meter nähert oder\nwenn im Abstand von bis zu neun Metern vom Gegenstand\neine Silberglocke geläutet wird.\nKAPITEL     7 | ZAUBER       289", classes: ["bard","wizard"], isDefault: true },
  { id: 'magisches_gefaess', name: 'Magisches Gefäß', level: 6, school: 'Nekromantie', page: 290, details: "Zeitaufwand: 1 Minute | Reichweite: Selbst | Komponenten: V, G, M (ein Edelstein, ein Kristall oder eine\n\nReliquie im Wert von mindestens 500 GM)\nWirkungsdauer: Bis der Zauber gebannt wird\nDein Körper verfällt in einen katatonischen Zustand,\nwährend deine Seele ihn verlässt und in den Behälter\neindringt, den du als Materialkomponente des Zaubers\nverwendest. Während sich deine Seele im Behälter befindet,\nnimmst du deine Umgebung wahr, als würdest du dich im\nBereich   des Behälters aufhalten. Du kannst dich weder\nbewegen noch Reaktionen ausführen. Als einzige mögliche\nAktion kannst du deine Seele bis zu 30 Meter außerhalb des\nBehälters projizieren und entweder in deinen lebendige\nKörper zurückkehren - und damit den Zauber beenden —\noder versuchen, dich des Körpers eines Humanoiden zu\nbemächtigen.\nDu kannst versuchen, von einem beliebigen Humanoiden\nim Abstand von bis zu 30 Metern von dir, den du\nsehen kannst, Bes          ergreifen. Ausgenommen\nsind Kreaturen, die unter einem der Zauber Schutz vor\nGut und Böse oder Schutzkreis stehen. Das Ziel führt e\nCharismarettungswurf    aus. Scheitert der Wurf, so besetzt\ndeine Seele den Körper des Ziels, und seine Seele wird im\nBehälter gefangen. Bei einem erfolgreichen Rettungswurf\nwidersteht das Ziel dir, und du kannst 24 Stunden lang\nkeinen weiteren Versuch unternehmen.\nSobald du vom Körper einer Kreatur Besitz ergriffen\nhast, kontrollierst du ihn. Deine Trefferpunkte und\nTrefferpunktewürfel, deine Werte für Geschicklichk\nKonstitution und Stärke, deine Bewegungsrate sowie deine\nSinne werden durch die der Kreatur ersetzt. Deine übrigen\nSpielwerte behältst du bei.\nWährenddessen kann die Seele der Kreatur die Umgebung\num den Behälter mit ihren eigenen Sinnen wahrnehmen.\nSie ist jedoch kampfunfähig und kann sich nicht bewegen.\nWährend du von einem Körper Besitz ergriffen hast,\nkannst du als magische Aktion vom Wirtskörper zum\nBehälter zurückkehren, sofern sich dieser im Abstand von\nbis zu 30 Metern von dir befindet. Dadurch wird die Seele\nder Kreatur in ihren Körper zurückbefördert. Wenn der\nWirtskörper stirbt, während du dich darin befindest, stirbt\ndie Kreatur, und du führst einen Charismarettungswurf\ngegen deinen eigenen Zauberrettungswurf-SG aus.\nBei einem Erfolg kehrst du in den Behälter zurück, sofern\ner sich im Abstand von bis zu 30 Metern von dir befindet.\nAnderenfalls stirbst du.\nWenn der Behälter zerstört wird oder der Zauber end\nkehrt deine Seele in deinen Körper zurück. Befindet sich\ndein Körper weiter als 30 Meter von dir entfernt oder ist\ner tot, so stirbst du. Befindet sich die Seele einer a\nKreatur im Behälter, wenn er zerstört wird, so kehrt\nsie in ihren Körper zurück, sofern er lebendig ist und\nsich im Abstand von bis zu 30 Metern von ihr befindet.\nAnderenfalls stirbt die Kreatur.\n‘Wenn der Zauber endet, wird der Behälter zers\n290   KAPITEL       7 | ZAUBER", classes: ["wizard"], isDefault: true },
  { id: 'magisches_geschoss', name: 'Magisches Geschoss', level: 1, school: 'Hervorrufung', page: 290, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu erschaffst drei leuchtende Wurfpfeile aus magischer\nEnergie. Jeder Wurfpfeil trifft eine Kreatur deiner Wahl\nin Reichweite, die du sehen kannst. Ein Wurfpfeil fügt\nseinem Ziel IW4+1 Energieschaden zu. Die Wurfpfeile\ntreffen alle gleichzeitig. Du kannst bestimmen, ob sie\ndieselbe oder verschiedene Kreaturen treffen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. erzeugt der Zauber einen\nweiteren Wurfpfeil.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'massen_einfluesterung', name: 'Massen-Einflüsterung', level: 6, school: 'Verzauberung', page: 290, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, M (eine Schlangenzunge) | Wirkungsdauer: 24 Stunden\n\ninen\nDu schlägst - mit höchstens 25 Worten - bis zu zwölf\nKreaturen in Reichweite, die du sehen kannst und die\ndich hören und verstehen können, eine Vorgehensweise\nvor. Der Vorschlag muss realistisch klingen und darf\nnichts enthalten, was den Zielen oder ihren Verbündeten\nSchaden zufügen würde. Du könntest beispielsweise\nsagen: „Geht ins Dorf an dieser Straße und helft den\nLeuten dort bis zum Sonnenuntergang bei der\nOder du könntest sagen: „Dies ist nicht die Zeit für\nGewalt. Lasst Eure Waffen fallen und tanzt! Hört in einer\nStunde wieder auf damit.“\nJedes Ziel muss einen Weisheitsrettungswurf bestehen,\noder es ist für die Wirkungsdauer - oder bis du oder\ndeine Verbündeten ihm Schaden zufügen - bezaubert.\nJedes bezauberte Ziel führt den Vorschlag nach besten\nKräften aus. Die vorgeschlagene Aktivität kann während\nder gesamten Wirkungsdauer fortgesetzt werden.       Wenn\nsie jedoch in kürzerer Zeit abgeschlossen werden kann,\nendet der  Zauber bei einem Ziel, sobald es die Aktivität\nausgeführt hat.\nVerwenden von Zauberplätzen höheren Grades:\nDie Wirkungsdauer wird erhöht: bei einem Zauberplatzgrad\nvon 7 auf 10 Tage, bei einem Zauberplatzgrad von 8 auf\n30 Tage und bei einem Zauberplatzgrad von 9 auf 366 Tage.\net,", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'massen_heilendes_wort', name: 'Massen-Heilendes Wort', level: 3, school: 'Abwehr', page: 291, details: "nderen\nZeitaufwand:   Bonusaktion\nReichweite: 18 Meter\nKomponenten: V\nWirkungsdauer: Unmittelbar\nBis zu sechs Kreaturen deiner Wahl in Reichweite, die du\nsehen kannst, erhalten Trefferpunkte in Höhe von 2W4\nplus deinem Zauberwirken-Attributsmodifikator zurück.\nVerwenden von Zauberplätzen höheren Grades: “ür jeden\nZauberplatzgrad über dem 3. wird die Heilung um 1W4\nTrefferpunkte erhöht.", classes: ["bard","cleric"], isDefault: true },
  { id: 'massen_heilung', name: 'Massen-Heilung', level: 9, school: 'Abwehr', page: 291, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nVon dir strömt eine Flut aus heilender Energie zu Kreaturen\num dich herum. Du kannst bis zu 700 Trefferpunkte\nwiederherstellen und nach deiner Wahl auf eine beliebige\nAnzahl von Kreaturen in Reichweite verteilen, die du schen\nkannst. Von diesem Zauber geheilte Kreaturen werden\naußerdem von den Zuständen Blind, Taub und Vergiftet\nbefreit.", classes: ["cleric"], isDefault: true },
  { id: 'melfs_saeurepfeil', name: 'Melfs Säurepfeil', level: 2, school: 'Hervorrufung', page: 291, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein zerstoßenes Rhabarberblatt) | Wirkungsdauer: Unmittelbar\n\nAuf ein Ziel in Reichweite schießt ein schimmernder\ngrüner Pfeil, der in einem Sprühregen aus Säure\nexplodiert. Führe einen Fernkampf-Zauberangriff gegen\ndas Ziel aus. Bei einem Treffer erleidet das Ziel AW4\nSäureschaden sowie 2W4 Säureschaden am Ende seines\nnächsten Zugs. Bei einem Fehlschlag spritzt dennoch\ngenügend Säure auf das Ziel, um ihm die Hälfte des\nanfänglichen Schadens zuzufügen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. werden anfänglicher sowie\nspäterer Schaden jeweils um IWA erhöht.\nKAPITEL     7 | ZAUBER       291", classes: ["wizard"], isDefault: true },
  { id: 'metall_erhitzen', name: 'Metall erhitzen', level: 2, school: 'Transmutation', page: 292, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Eisen und eine Flamme) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nWähle einen verarbeiteten Gegenstand aus Metall in\nReichweite aus, den du sehen kannst - beispielsweise e\nmetallene Waffe oder eine schwere oder mittelschwere\nmetallene Rüstung. Du lässt den Gegenstand glühend\nheiß werden. Wenn du den Zauber wirkst, erleiden alle\nKreaturen in physischem Kontakt mit dem Gegenstand\n2W8 Feuerschaden. Für die Wirkungsdauer kannst\ndu in jedem deiner folgenden Züge eine Bonusaktion\nverwenden, um diesen Schaden erneut zu bewirken,\nsofern der Gegenstand sich in Reichweite befindet.\nTrägt eine Kreatur den Gegenstand oder hält ihn in d\nHand, während sie den Schaden erleidet, so muss sie ei\nKonstitutionsrettungswurf bestehen, um den Gegenstand\nfallenzulassen, falls möglich. Wenn sie den Gegenstand\nnicht fallen lässt, ist sie bis zum Beginn deines näch\nZugs bei Angriffs- und Attributswürfen im Nachteil.\nVerwenden von Zauberplätzen höheren Grades: Für jed\nZauberplatzgrad über dem 2. wird der Schaden um IW8\nerhöht.", classes: ["druid"], isDefault: true },
  { id: 'metallerhitzen', name: 'Metallerhitzen', level: 2, school: 'Transmutation', page: 292, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Eisen und eine Flamme) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nWähle einen verarbeiteten Gegenstand aus Metall in\nReichweite aus, den du sehen kannst - beispielsweise e\nmetallene Waffe oder eine schwere oder mittelschwere\nmetallene Rüstung. Du lässt den Gegenstand glühend\nheiß werden. Wenn du den Zauber wirkst, erleiden alle\nKreaturen in physischem Kontakt mit dem Gegenstand\n2W8 Feuerschaden. Für die Wirkungsdauer kannst\ndu in jedem deiner folgenden Züge eine Bonusaktion\nverwenden, um diesen Schaden erneut zu bewirken,\nsofern der Gegenstand sich in Reichweite befindet.\nTrägt eine Kreatur den Gegenstand oder hält ihn in d\nHand, während sie den Schaden erleidet, so muss sie ei\nKonstitutionsrettungswurf bestehen, um den Gegenstand\nfallenzulassen, falls möglich. Wenn sie den Gegenstand\nnicht fallen lässt, ist sie bis zum Beginn deines näch\nZugs bei Angriffs- und Attributswürfen im Nachteil.\nVerwenden von Zauberplätzen höheren Grades: Für jed\nZauberplatzgrad über dem 2. wird der Schaden um IW8\nerhöht.", classes: ["bard"], isDefault: true },
  { id: 'meteoritenschwarm', name: 'Meteoritenschwarm', level: 9, school: 'Hervorrufung', page: 292, details: "Zeitaufwand: Aktion | Reichweite: 1,6 Kilometer | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nAn vier verschiedenen Punkten in Reichweite, die du\nsehen kannst, stürzen lodernde Feuerkugeln zu Boden. Alle\nKreaturen in Kugeln mit einem Radius von zwölf Metern um\ndiese Punkte müssen einen Geschicklichkeitsrettungswurf\nausführen. Scheitert der Wurf, so erleidet die jeweilige\nKreatur 20W6 Feuerschaden und 20W6 Wuchtschaden,\nanderenfalls die Hälfte. Kreaturen im Wirkungsbereich\nvon mehr als einer Feuerkugel sind nur einmal betroffen.\nNichtmagische Gegenstände im Bereich, die nicht\ngetragen oder gehalten werden, erleiden den gleichen\nSchaden und fangen Feuer, sofern sie brennbar sind", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'mit_pflanzen_sprechen', name: 'Mit Pflanzen sprechen', level: 3, school: 'Transmutation', page: 292, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 10 Minuten\n\nIn einer unbeweglichen Ausströmung von bis zu neun\nMetern um dich erfüllst du Pflanzen mit begrenztem\nBewusstsein, sodass sie mit dir kommunizieren und ein\nBefehle befolgen können. Du kannst die Pflanzen über\nEreignisse des letzten Tages im Bereich des Zaubers befragen\n292    KAPITEL     7 | ZAUBER\nEIN MENSCHLICHER DRUIDE\nwirkt Mir TIEREN SPRECHEN,\nINFREUND 7\nine\ner\nnen\nsten\nen\nund so Informationen über vorbeiziehende Kreaturen,\ndas Wetter und andere Umstände erhalten.\nAußerdem kannst du schwieriges Gelände aufgrund\nvon Pflanzenwachstum - beispielsweise Dickicht oder\nUnterholz - für die Wirkungsdauer in normales Gelände\nverwandeln. Umgekehrt kannst du normales Gelände\nfür die Wirkungsdauer zu schwierigem Gelände durch\nPflanzenwachstum machen.\nDer Zauber ermöglicht es ihnen zwar nicht, sich zu\nentwurzeln und umherzulaufen, aber sie sind in der Lage,\nihre Zweige, Ranken und Stiele für dich zu bewegen\nWenn sich eine Pflanzenkreatur in der Umgebung\nbefindet, kannst du mit ihr kommunizieren, als würdet\nihr dieselbe Sprache sprechen.", classes: ["bard","druid","ranger"], isDefault: true },
  { id: 'mit_stein_verschmelzen', name: 'Mit Stein verschmelzen', level: 3, school: 'Transmutation', page: 292, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: 8 Stunden\n\nDu betrittst einen steinernen Gegenstand oder eine\nOberfläche von ausreichender Größe, um deinen Körper\naufzunehmen, und verschmilzt für die Wirkungsdauer\nmitsamt deiner Ausrüstung mit dem Stein. Dazu musst du\nden Stein berühren. Deine Anwesenheit ist nicht erkennbar\nund kann nur auf magische Weise wahrgenommen werden.\nWährend du mit dem Stein verschmolzen bist, kannst du\nnicht sehen, was außerhalb vor sich geht. Du bist zudem\nfache\nbei Weisheitswürfen (Wahrnehmung), um Geräusche von\naußen zu hören, im Nachteil. Du bemerkst, wie die Zeit\nvergeht, und kannst Zauber auf dich selbst wirken. Zudem\nEn        -\nkannst du 1,5 Meter deiner Bewegungsrate verwenden,\num den Stein dort zu verlassen, wo du ihn betreten hast.\nDadurch endet der Zauber. Ansonsten kannst du dich\nnicht bewegen.\nGeringer physischer Schaden am Stein verletzt dich nicht.\nWenn er teilweise zerstört oder seine Form verändert wird,\nsodass du nicht mehr hineinpasst, wirst du ausgestoßen und\nerleidest 6W6 Energieschaden. Wird der Stein vollständig\nzerstört oder in eine andere Substanz verwandelt, so wirst\ndu ausgestoßen und erleidest 50 Energieschaden. Wenn du\nausgestoßen wirst, gelangst du in den freien Bereich, der\ndeinem Eintrittspunkt am nächsten liegt, und bist liegend.", classes: ["cleric","druid","ranger"], isDefault: true },
  { id: 'mit_tieren_sprechen', name: 'Mit Tieren sprechen', level: 1, school: 'Erkenntnis', page: 293, details: "Waldläufer)\nZeitaufwand: Aktion oder Ritual\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: 10 Minuten\nFür die Wirkungsdauer kannst du Tiere verstehen und\nverbal mit ihnen kommunizieren, und du kannst beliebige\nFertigkeitsoptionen der Beeinflussen-Aktion auf sie\nanwenden.\nDie meisten Tiere haben zu Themen abseits von Überleben\noder Gefährtenschaft nicht viel zu sagen. Sie sind jedoch\nzumindest in der Lage, Informationen über nahe Orte und\nMonster sowie über Ereignisse mitzuteilen, die sie innerhalb\ndes letzten Tages erlebt haben.", classes: ["bard","warlock"], isDefault: true },
  { id: 'mit_toten_sprechen', name: 'Mit Toten sprechen', level: 1, school: 'Nekromantie', page: 293, details: "Grades (Barde, Kleriker, Magier)\nZeitaufwand: Aktion\nReichweite: 3 Meter\nKomponenten: V, G, M (brennender Weihrauch)\nWirkungsdauer: 10 Minuten\nDu erfüllst einem Leichnam deiner Wahl in Reichweite\nmit einem Hauch von Leben, damit er Fragen beantworten\nkann, die du ihm stellst.   Der Leichnam muss einen Mund\nbesitzen. Wenn die Kreatur untot war, als sie starb,\nscheitert dieser Zauber. Er scheitert auch dann, wenn die\nLeiche innerhalb der letzten zehn Tage bereits Ziel dieses\nZaubers\nFür die Wirkungsdauer kannst du der Leiche bis zu fünf\nFragen stellen. Die Leiche besitzt nur das Wissen, das sie\nzu Lebzeiten hatte, und spricht nur die ihr zu Lebzeiten\nbekannten Sprachen. Die Antworten sind normalerweise\nkurz, kryptisch oder monoton. Der Leichnam muss dir\nnicht wahrheitsgemäß antworten, wenn du ihm feindselig\ngesinnt bist oder er dich als Feind erkennt. Dieser Zauber\nbringt nicht die Seele der Kreatur in ihren Körper zurück,\nnur ihren belebenden Geist. Daher kann die Leiche keine\nneuen Informationen erhalten, weiß nichts, was nach\nihrem Tod geschehen ist, und kann nicht über zukünftige\nEreignisse mutmaßen.", classes: ["bard","cleric"], isDefault: true },
  { id: 'mondstrahl', name: 'Mondstrahl', level: 2, school: 'Hervorrufung', page: 293, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (Blatt einer Mondsamenpflanze) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nIn einem zwölf Meter hohen Zylinder mit einem Radius\nvon bis zu 1,5 Metern um einen Punkt in Reichweite\nscheint ein silbriger Strahl fahlen Lichts herab. Für die\nWirkungsdauer ist der Zylinder von dämmrigem Licht\nerfüllt, und du kannst in deinen folgenden Zügen eine\nmagische Aktion ausführen, um den Zylinder bis zu\n18 Meter weit zu bewegen\nWenn der Zylinder erscheint, führt jede Kreatur darin\neinen Konstitutionsrettungswurf aus. Scheitert der\nWurf, so erleidet eine Kreatur 2WIO gleißenden Schaden.\nWenn ihre Gestalt gewandelt ist (beispielsweise infolge\ndes Zaubers Verwandlung), nimmt sie außerdem ihre\nwahre Gestalt an und kann sich erst wieder verwandeln,\nwenn sie den Zylinder verlässt. Bei einem erfolgreichen\nRettungswurf erleidet die Kreatur nur halb so viel\nSchaden. Eine Kreatur führt diesen Rettungswurf auch\ndann aus, wenn der Bereich des Zaubers sich in ihre\nBereich bewegt, wenn die Kreatur den Bereich des 7\nbetritt oder ihren Zug darin beendet. Eine Kreatur kann\ndiesen Rettungswurnur\nf einmal pro Zug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2, wird der Schaden um IW10\nerhöht.", classes: ["druid"], isDefault: true },
  { id: 'monster_beherrschen', name: 'Monster beherrschen', level: 7, school: 'Verzauberung', page: 293, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite:   18 Meter\nKomponenten: V,G\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nEine Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, muss einen Weisheitsrettungswurf bestehen,\noder sie ist für die Wirkungsdauer bezaubert. Wenn\ndu oder deine Verbündeten gegen das Ziel kämpfen,\nist es beim Rettungswurf im Vorteil. Wann immer das\nZiel Schaden erleidet, wiederholt es den Rettungswurf.\nBei einem Erfolg endet der Zauber bei ihm.\nDu verfügst über eine telepathische Verbindung mit\ndem bezauberten Ziel, solange ihr euch auf derselben\n:xistenzebene befindet. Diese Verbindung kannst du\nin deinem Zug nutzen, um dem Ziel Befehle zu erteilen\n(keine Aktion erforderlich), beispielsweise „Greife diese\nKreatur          aufe dorthin“ oder „Hole diesen Gegenstand“.\nDas Ziel gehorcht in seinem Zug, so gut es kann. Wenn es\nden Befehl ausgeführt hat und keine weiteren Anweisungen\nvon dir erhält, verhält es sich nach seinen Wünschen und\nversucht vor allem, sich zu schützen.\nKAPITEL     7 | ZAUBER      293\nun                               Bub\nBar,\nSEM\nDer MAGIER MORDENKAINEN BEGRÜSST SEINE\nGäsTE In SEINEM MAGISCHEN ANWESEN:\nMorDenKAINEns HERRLICHEM HERRENNAUS.\nDu kannst dem Ziel befehlen, eine Reaktion auszufü\nmusst dazu allerdings selbst eine Reaktion ausführen.\nVerwenden von Zauberplätzen höheren Grades:\nDeine Konzentration kann länger andauern:      bei einem\nZauberplatz des 9. Grades bis zu acht Stunden.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'monster_festhalten', name: 'Monster festhalten', level: 5, school: 'Verzauberung', page: 276, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 27 Meter\nKomponenten: V, G, M (ein gerades Stück Eisen)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nWähle eine Kreatur in Reichweite aus, die du sehen kannst.\nDas     Ziel muss einen Weisheitsrettungswurf bestehen, oder\nes ist für die Wirkungsdauer gelähmt. Das Ziel wiederholt\nden Rettungswurf am Ende jedes seiner Züge. Bei einem\nfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. kannst du auf eine weitere\nKreatur zielen,", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'monsterbezauben', name: 'Monsterbezauben', level: 4, school: 'Verzauberung', page: 294, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G\nWirkungsdauer: 1 Stunde\nEine Kreatur in Reichweite, die du sehen kannst,\nführt einen Weisheitsrettungswurf\naus. Dabei ist sie\nim Vorteil, wenn du oder deine Verbündeten gegen sie\nkämpfen. Scheitert der Wurf, so ist das Ziel bezaubert,\nbis der Zauber endet oder du oder deine Verbündeten\nihm Schaden zufügen. Die bezauberte Kreatur ist dir\nfreundlich gesinnt. Nach Ende des Zaubers weiß das Ziel,\ndass es von dir bezaubert wurde.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. kannst du auf eine weitere\nKreatur zielen.\n5          225                      aa", classes: ["druid"], isDefault: true },
  { id: 'mordenkainens_herrliches_herrenhaus', name: 'Mordenkainens Herrliches Herrenhaus', level: 7, school: 'Beschwörung', page: 295, details: "Zeitaufwand: 1 Minute | Reichweite: 90 Meter | Komponenten: V, G, M (eine Miniatur-Tür im Wert von\n\nmindestens 15 GM)\nWirkungsdauer: 24 Stunden\nDu beschwörst in Reichweite eine schimmernde Tür, die\nfür die Wirkungsdauer bestehen bleibt. Sie ist 1,5 Meter\nbreit und drei Meter hoch, und sie führt zu einem\nextradimensionalen Anwesen. Du und jede Kreatur,\ndie du beim Wirken des Zaubers bestimmst, könnt das\nimensionale Anwesen betreten, solange die Tür\ngeöffnet ist. Du kannst sie öffnen oder schließen (keine\nAktion erforderlich), wenn du dich im Abstand von bis\nzu neun Metern davon befindest. Ist die Tür geschlossen,\nso ist sie nicht wahrnehmbar.\nHinter der Tür liegt eine herrliche Eingangshalle mit\nzahlreichen Zimmern. Die Atmosphäre des Anwesens ist\nsauber, frisch und warm.\nDu kannst einen beliebigen Grundriss erstellen,\nder allerdings 50 zusammenhängende Würfel mit\ndrei Metern Kantenlänge nicht überschreiten kann.\nDas Anwesen ist nach deinen Wünschen eingerichtet\nund dekoriert. Es gibt ausreichend Nahrung, um bis zu\n100 Personen ein Festmahl mit neun         ängen zu servieren.\nMöbel und andere Gegenstände, die durch diesen Zauber\nerschaffen wurden, lösen sich in Rauch auf, wenn sie aus\ndem Anwesen entfernt werden.\n100 fast transparente Diener nehmen sich der Wünsche\naller Gäste an. Du bestimmst, wie die Diener aussehen und\nwelche Kleidung sie tragen.   Sie sind unverwundbar und\ngehorchen deinen Befehlen. Dabei können sie Aufgaben\nausführen,    die auch Menschen     ausführen könnten.\nSie können jedoch nicht angreifen oder Aktionen ausführen,\ndie anderen Kreaturen direkten Schaden zufügen würden.\nDie Diener können Gegenstände holen und reinigen,\nKleidung zusammenlegen, Feuer entfachen, Essen servieren,\nWein einschenken und dergleichen. Sie können das Anwesen\njedoch nicht verlassen.\nWenn der Zauber        endet, werden alle Kreaturen und\nGegenstände aus dem extradimensionalen\ndie freien Bereiche ausgestoßen, die dem Eingang am\nnächsten liegen.", classes: ["bard","wizard"], isDefault: true },
  { id: 'mordenkainens_privates', name: 'Mordenkainens Privates', level: 4, school: 'Abwehr', page: 295, details: "Zeitaufwand: 10 Minuten | Reichweite: 36 Meter | Komponenten: V, G, M (ein dünnes Bleiblech) | Wirkungsdauer: 24 Stunden\n\nst einen Bereich in Reichweite auf magische\nse. Dabei handelt es sich um einen Würfel mit einer\nKantenlänge zwischen 1,5 und 30 Metern. Der Zauber\nbleibt für die Wirkungsdauer bestehen.\nBeim Wirken des Zaubers entscheidest du, welche\nSicherheit er bietet. Du kannst eine beliebige der\nfolgenden Eigenschaften auswählen:\n* Geräusche können die Barriere am Rand des geschützten\nBereichs nicht durchdringen.\n+ Die Barriere des geschützten Bereichs erscheint\ndunkel und neblig und verhindert jegliche Sicht\n(auch Dunkelsicht)\n+ Sensoren von Erkenntniszaubern können weder im\ngeschützten Bereich erscheinen noch den Rand der\nBarriere durchdringen.\n* Kreaturen in dem Bereich können nicht zum Ziel von\nErkenntniszaubern werden.\n* Nichts kann in den bewachten Bereich hinein- oder aus\nihm herausteleportiert werden.\n+ Ebenenreisen werden innerhalb des geschützten\nBereichs blockiert.\nWenn du diesen Zauber 365 Tage lang täglich am selben\nOrt wirkst, wird der Effekt dauerhaft.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. kannst du die Kantenlänge\ndes Würfels um 30 Meter vergrößern.", classes: ["wizard"], isDefault: true },
  { id: 'mordenkainens_schwert', name: 'Mordenkainens Schwert', level: 7, school: 'Hervorrufung', page: 295, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein Miniaturschwert im Wert von\n\nmindestens 250 GM)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu erschaffst ein geisterhaftes Schwert, das in Reichweite\nschwebt. Die Kugel bleibt für die Wirkungsdauer bestehen.\nWenn das Schwert erscheint, kannst du einen Nahkampf-\nZauberangriff gegen ein Ziel im Abstand von bis zu\n1,5 Metern vom Schwert ausführen. Bei einem Treffer\nerleidet das Ziel Energieschaden in Höhe von AW12 plus\ndeinem Zauberwirken-Attributsmodifikator.\nIn deinen folgenden Zügen kannst du das Schwert mit\neiner Bonusaktion bis zu neun Meter weit an      einen Ort\nbewegen, den du sehen kannst, und den Angriff’   gegen\ndasselbe oder ein anderes Ziel wiederholen.\nBereich in", classes: ["bard","wizard"], isDefault: true },
  { id: 'mordenkainens_treuer_hund', name: 'Mordenkainens Treuer Hund', level: 3, school: 'Beschwörung', page: 295, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Silberpfeife) | Wirkungsdauer: 8 Stunden\n\nDu beschwörst in einem freien Bereich in Reichweite,\nden du schen kannst, einen geisterhaften Wachhund.\nDieser bleibt für die Wirkungsdauer bestehen, oder bis\nihr euch weiter als 90 Meter voneinander entfernt.\nNiemand außer dir kann den Hund sehen, und eri\nimmateriell und unverwundbar. Wenn sich ihm eine\nKreatur von mindestens kleiner Größe auf höchstens\nneun Meter nähert, ohne zuvor das Kennwort zu\nsprechen, das du beim Wirken des Zaubers festgelegt hast,\nbellt der Hund laut. Der Hund hat Wahrer Blick mit einer\nReichweite von neun Metern\nZu Beginn jedes deiner Züge versucht der Hund, einen\nGegner im Abstand von bis zu 1,5 Metern von sich zu beißen.\nDer Gegner muss einen Geschicklichkeitsrettungswurf\nbestehen, oder er erleidet AW8 Energieschaden.\nIn deinen folgenden Zügen kannst du eine magische\nAktion ausführen, um den Hund bis zu neun Meter weit\nzu bewegen.\nKAPITEL7 | ZAUBER          295", classes: ["wizard"], isDefault: true },
  { id: 'nahrung_und_wasser_erschaffen', name: 'Nahrung und Wasser erschaffen', level: 3, school: 'Beschwörung', page: 296, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu erschaffst 22,5 Kilogramm Nahrung und 120 Liter\nWasser auf dem Boden oder in Behältern in Reichweite —\nnützlich, um den Gefahren von Unterernährung und\nDehydrierung vorzubeugen. Die Nahrung sieht aus\nwie Essen deiner Wahl und ist schlicht, aber nahrhaft.\nDas Wasser ist sauber. Die Nahrung verdirbt innerhalb\nvon 24 Stunden, wenn sie nicht gegessen wird", classes: ["cleric","paladin"], isDefault: true },
  { id: 'nahrung_und_wasser_reinigen', name: 'Nahrung Und Wasser Reinigen', level: 1, school: 'Transmutation', page: 296, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: 3 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu entfernst Gifte und Verderbnis aus nichtmagischen\nSpeisen und Getränken in einer Kugel mit einem Radius\nvon 1,5 Metern um einen Punkt deiner Wahl in Reichweite.", classes: ["druid","cleric","paladin"], isDefault: true },
  { id: 'nebelschritt', name: 'Nebelschritt', level: 2, school: 'Beschwörung', page: 296, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu bist kurz von einem silbrigen Nebel umgeben und\nteleportierst dich bis zu neun Meter weit in einen freien\nBereich, den du sehen kannst.", classes: ["bard","warlock","wizard","sorcerer","druid"], isDefault: true },
  { id: 'nebelwolke', name: 'Nebelwolke', level: 1, school: 'Beschwörung', page: 296, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu erschaffst eine Kugel aus Nebel mit einem Radius von\nsechs Metern um einen Punkt in Reichweite. Der Bereich\nin der Kugel ist komplett verschleiert. Die Kugel bleibt\nfür die Wirkungsdauer bestehen, oder bis starker Wind\n(wie solcher durch Windstoß) sie auflöst.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Radius des Nebels\num sechs Meter erhöht.\n296    KAPITEL     7 | ZAUBER", classes: ["sorcerer"], isDefault: true },
  { id: 'netz', name: 'Netz', level: 1, school: 'Beschwörung', page: 296, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (einige Spinnweben) | Wirkungsdauer: Konzentration, bis zu ] Stunde\n\nDu beschwörst an einem Punkt in Reichweite eine Masse\naus klebrigen Netzen. Für die Wirkungsdauer füllen die\nNetze dort einen Würfel mit sechs Metern Kantenlänge,\nDie Netze sind schwieriges Gelände, und ihr Bereich ist\nleicht verschlei\nWenn sich die Netze nicht zwischen zwei festen\nGegenständen wie Mauern oder Bäumen befinden oder\nüber einen Fußboden, eine Wand oder unter einer Decke\ngespannt sind, fallen sie in sich zusammen, und zu Beginn\ndeines nächsten Zugs endet der Zauber. Netze, die über\neine flache Oberfläche ausgebreitet sind, besitzen eine\nDicke von 1,5 Metern.\nWenn eine Kreatur i                       ‚e erstmals\nbetritt oder ihren Zug darin beginnt, mu          einen\nGeschicklichkeitsrettungswurf bestehen, oder sie ist\nfestgesetzt, solange sie sich in den Netzen befindet oder\nbis sie sich befreit.\nEine von den Netzen festgesetzte Kreatur kann\nals Aktion einen Stärkewurf (Athletik) gegen deinen\nZauberrettungswurf-SG ausführen. Bei einem Erfolg ist\nsie nicht länger festgesetzt.\nDie Netze sind brennbar. Alle Netze innerhalb eines\nWürfels mit 1,5 Metern Kantenlänge verbrennen innerhalb\nvon einer Runde, wenn sie mit Feuer in Kontakt kommen,\nund fügen dabei allen Kreaturen, die ihren Zug im Feuer\nbeginnen, 2W4 Feuerschaden zu.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'notfall', name: 'Notfall', level: 6, school: 'Abwehr', page: 296, details: "Zeitaufwand: 10 Minuten | Reichweite: Selbst | Komponenten: V, G, M (eine mit Edelsteinen verzierte\n\nStatuette von dir im Wert von mindestens 1.500 GM)\nWirkungsdauer: 10 Tage\nWähle einen Zauber des höchstens 5. Grades aus, den du\nauf dich selbst wirken kannst und dessen      Zeitaufwand eine\nAktion beträgt. Du wirkst diesen Zauber (auch Notfallzauber\ngenannt) gemeinsam mit Notfall und verbrauchst Zauber\nplätze für beide. Der Notfallzauber tritt allerdings erst auf\neinen bestimmten Auslöser hin in Kraft. Diesen Auslöser\nbeschreibst du, wenn du die beiden Zauber wirkst. Beispiel:\nWirkst du Notfall gemeinsam mit Wasser atmen, so kannst\ndu bestimmen, dass Wasser atmen in Kraft tritt, wenn du\nin Wasser oder einer     ähnlichen Flüssigkeit untertauchst.\nDer Notfallzauber tritt sofort in Kraft, wenn der\nAuslöser das erste Mal auftritt - ob du willst oder nicht.\nDanach endet Notfall.\nDer Zauber wirkt nur auf dich, selbst wenn er normale-\nrweise auch auf andere Ziele gewirkt werden könnte. Du\nkannst immer nur jeweils einen Notfall-Zauber verwenden.\nWirkst du diesen Zauber erneut, so endet der Effekt eines\nanderen Notfall-Zaubers auf dich. Notfall endet auch dann,\nwenn du die Materialkomponente nicht mehr bei dir hast.", classes: ["wizard"], isDefault: true },
  { id: 'nystuls_magische_aura', name: 'Nystuls Magische Aura', level: 2, school: 'Illusion', page: 297, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, C, M (ein kleines Quadrat aus Seide) | Wirkungsdauer: 24 Stunden\n\nDu berührst eine bereitwillige Kreatur oder einen\nGegenstand, der nicht getragen oder gehalten wird, und\nplatzierst eine Illusion auf dem Ziel. Eine Kreatur erhält\nden Effekt Maskierung, ein Gegenstand den Effekt Falsche\nAura (beide Effekte siehe unten). Der Effekt bleibt für\ndie Wirkungsdauer bestehen. Wenn du diesen Zauber\n30 Tage lang täglich auf dasselbe Ziel wirkst, bleibt die\nIllusion bestehen, bis sie gebannt wird\nMaskierung (Kreatur): Wähle einen Kreaturentyp aus,\nder nicht dem tatsächlichen Typ des Ziels entspricht\nAndere Zauber und magische Effekte behandeln das Ziel,\nals wäre es eine Kreatur des ausgewählten Typs.\nFalsche Aura (Gegenstand): Du veränderst die Art, wie das\nZiel für     Zauber und magische Effekte wie Magie entdecken\nerscheint, die magische Auren entdecken. Du kannst einen\nnichtmagischen Gegenstand magisch und einen magischen\nGegenstand nichtmagisch erscheinen lassen, oder die Aura\ndes Gegenstands so manipulieren, dass er einer Schule der\nMagie deiner Wahl anzugehören scheint", classes: ["wizard"], isDefault: true },
  { id: 'otilukes_frostsphaere', name: 'Otilukes Frostsphäre', level: 6, school: 'Hervorrufung', page: 297, details: "Zeitaufwand: Aktion | Reichweite: 90 Meter | Komponenten: V, G, M (eine Miniatur-Kristallkugel) | Wirkungsdauer: Unmittelbar\n\nDu verschießt eine eisige Kugel an einen Punkt deiner\nWahl in Reichweite, wo sie zu einer Kugel mit einem\nRadius von 18 Metern explodiert.\nJede Kreaturin diesem\nBereich führt einen Konstitutionsrettungswurf      aus.\nScheitert der Wurf, so erleidet sie IOW6 Kälteschaden,\nanderenfalls die Hälfte.\nWenn die Kugel ein Gewässer trifft, so gefriert dieses in\neinem quadratischen Bereich von neun Metern Kantenlänge\nbis in eine Tiefe von 15 Zentimetern. Das Eis bleibt eine\nMinute lang bestehen. Kreaturen, die an der Oberfläche\ndes gefrorenen Wassers schwimmen, werden im Eis\ngefangen und sind festgesetzt. Eine gefangene Kreatur\nkann als Aktion einen Stärkewurf (Athletik) gegen deinen\nZauberrettungswurf-SG ausführen, um sich zu befreien\nDu musst die Kugel nach dem Wirken des Zaubers nicht\nsofort verschießen. In diesem Fall erscheint eine kleine\nkühle Kugel von der Größe eines Schleudersteins in deiner\nHand. Du oder eine Kreatur, der du die Kugel gibst, kann\nsie jederzeit bis zu zwölf Meter weit werfen oder mit einer\nSchleuder innerhalb ihrer       Grundreichweite verschießen.\nDie Kugel zerbirst beim Aufprall und bewirkt den gleichen\nEffekt wie das normale Wirken des Zaubers. Du kannst\ndie Kugel auch ablegen, ohne dass sie zerbirst. Ist sie nach\neiner Minute nicht zerborsten, so explodiert si\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. wird der Schaden um IW6\nerhöht.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'otilukes_unverwuestliche_sphaere', name: 'Otilukes Unverwüstliche Sphäre', level: 3, school: 'Abwehr', page: 297, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Glaskugel) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEine schimmernde Kugel umschließt eine Kreatur oder\neinen Gegenstand von jeweils höchstens großer Größe in\nReichweite, Eine nicht bereitwillige Kreatur muss einen\nGeschicklichkeitsrettungswurf bestehen, oder sie wird für\ndie Wirkungsdauer eingeschlossen.\nPhysische Gegenstände, Energien und Zaubereffekte\nkönnen die Barriere weder von außen noch von innen\ndurchdringen. Eine Kreatur in der Kugel kann jedoch\natmen. Die Kugel ist gegen alle Schadensarten immun,\nund eine Kreatur oder ein Gegenstand darin kann weder\ndurch Angriffe noch Effekte von außerhalb Schaden\nerleiden. Gleichermaßen kann eine Kreatur in der Kugel\nkeinen Schaden außerhalb der Kugel bewirken\nDie Kugel ist schwerelos und gerade groß genug für\ndie Kreatur oder den Gegenstand darin. Eine gefangene\nKreatur kann sich als Aktion gegen die Wand der Kugel\nlehnen und die Kugel so bis zur halben Bewegungsrate\nder Kreatur bewegen. Ebenso kann die Kugel von anderen\nKreaturen aufgehoben und bewegt werden.\nWird der Zauber Auflösung auf die Kugel gewirkt,\nso wird die Kugel zerstört, ohne dass etwas im Inneren\nSchaden erleidet.", classes: ["wizard"], isDefault: true },
  { id: 'ottos_unwiderstehlicher_tanz', name: 'Ottos Unwiderstehlicher Tanz', level: 6, school: 'Verzauberung', page: 285, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEine Kreatur in Reichweite, die du sehen kannst, muss\neinen Weisheitsrettungswurf ausführen. Bei einem\nerfolgreichen Rettungswurf tanzt das Ziel bis zum\nEnde seines nächsten Zugs albern an einer   Stelle und\nverbraucht dafür seine gesamte Bewegungsrate.\nScheitert der Wurf, so ist das Ziel für die Wirkungsdauer\nbezaubert. Solange es bezaubert ist, tanzt das Ziel\nalbern an einer Stelle und benötigt dafür seine gesamte\nBewegungsrate. Es ist bei Geschicklichkeitsrettungswürfen\nsowie bei Angriffswürfen im Nachteil, und andere\nKreaturen sind bei Angriffswürfen gegen das Ziel im Vorteil.\nDas Ziel kann in jedem seiner Züge eine Aktion ausführen,\num sich zu sammeln und den Rettungswurfzu wiederholen.\nBei einem Erfolg endet der Zauber.", classes: ["bard","wizard"], isDefault: true },
  { id: 'person_beherrschen', name: 'Person Beherrschen', level: 5, school: 'Verzauberung', page: 297, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nKAPITEL       7 | ZAUBER    297\nEin Humanoide deiner Wahl in Reichweite, den du sehen\nkannst, muss einen Weisheitsrettungswurf bestehen, ode\ner ist für die Wirkungsdauer bezaubert. Wenn du oder\ndeine Verbündeten gegen das Ziel kämpfen, ist es beim\nRettungswurfim Vorteil. Wann immer das Ziel Schaden\nerleidet, wiederholt es den Rettungswurf. Bei einem Er\nendet der Zauber bei ihm.\nDu verfügst über eine telepathische Verbindung mit\ndem bezauberten Ziel, solange ihr euch auf derselben\nExistenzebene befindet. Diese Verbindung kannst du\nin deinem Zug nutzen, um dem Ziel Befehle zu erteilen\n(keine Aktion erforderlich), beispielsweise „Greife diese\nKreatur an“, „Laufe dorthin“ oder „Hole diesen Gegenst\nDas Ziel gehorcht in seinem Zug, so gut es kann. Wenn es\nden Befehl ausgeführt hat und keine weiteren Anweisung\nvon dir erhält, verhält es sich nach seinen Wünschen und\nversucht vor allem, sich zu schützen.\nDu kannst dem Ziel befehlen, eine Reaktion auszuführ\nmusst dazu allerdings selbst eine Reaktion ausführen.\nVerwenden von Zauberplätzen höheren Grades:\nDeine Konzentration kann länger andauern: bei einem\nZauberplatz des 6. Grades bis zu zehn Minuten, bei einem\nZauberplatz des 7. Grades bis zu einer Stunde und bei\neinem Zauberplatz ab dem 8. Grad bis zu acht Stunden.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'person_bezaubern', name: 'Person bezaubern', level: 1, school: 'Verzauberung', page: 298, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G\nWirkungsdauer: 1 Stunde\nEin Humanoide in Reichweite, den du sehen kannst,\nführt einen Weisheitsrettungswurf aus. Dabei ist sie\nim Vorteil, wenn du oder deine Verbündeten gegen sie\nkämpfen. Scheitert der Wurf, so ist das Ziel bezaubert,\nbis der Zauber endet oder du oder deine Verbündeten\nihm Schaden zufügen. Die bezauberte Kreatur ist dir\nfreundlich gesinnt. Nach Ende des Zaubers weiß das Ziel,\ndass es von dir bezaubert wurde.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'person_festhalten', name: 'Person festhalten', level: 2, school: 'Verzauberung', page: 298, details: "Kleriker, Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V, G, M (ein gerades Stück Eisen)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nWähle einen Humanoiden in Reichweite aus, den du\nsehen kannst. Das Ziel muss einen Weisheitsrettungswurf\nbestehen, oder es ist für die Wirkungsdauer gelähmt.\nDas Ziel wiederholt den Rettungswurfam Ende jedes\nseiner Züge. Bei einem Erfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf einen weiteren\nHumanoiden zielen.\n298   KAPITEL     7 | ZAUBER\nfolg", classes: ["bard","cleric","druid","warlock","wizard"], isDefault: true },
  { id: 'pfeilsalve_beschwoeren', name: 'Pfeilsalve Beschwören', level: 5, school: 'Beschwörung', page: 298, details: "and“.\nZeitaufwand: Aktion\nen\nReichweite: 45 Meter\nKomponenten: V, G, M (eine Nah- oder Fernkampfwaffe\nim Wert von mindestens 1 KM)\nWirkungsdauer: Unmittelbar\nen,\nDu führst die Waffe, die du zum Wirken des Zaubers\nverwendet hast, und wählst einen Punkt in Reichweite aus.\nHunderte ähnlicher geisterhafter Waffen (oder Geschosse,\ndie zur Waffe passen) hageln herab und verschwinden\ndann. In einem sechs Meter hohen Zylinder mit einem\nRadius von zwölf Metern um den gewählten Punkt führt\njede Kreatur deiner Wahl, die du sehen kannst, einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso erleidet die Kreatur 8W8 Energieschaden, anderenfalls\ndie Hälfte.", classes: ["ranger"], isDefault: true },
  { id: 'pfeilspalier', name: 'Pfeilspalier', level: 2, school: 'Transmutation', page: 298, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Ziergeflecht) | Wirkungsdauer: 8 Stunden\n\nDu berührst bis zu vier nichtmagische Pfeile oder\nArmbrustbolzen und steckst sie in deinem Bereich\nin den Boden. Die Geschosse können während der\nWirkungsdauer nicht aus dem Boden gezogen werden,\nund wann immer eine Kreatur außer dir       sich dem Bereich\nder Geschosse erstmals in einem Zug bis auf neun Meter\nnähert oder ihren Zug dort beendet, erhebt sich eines\nder Geschosse, um sie zu treffen. Die Kreatur muss einen\nGeschicklichkeitsrettungswurf bestehen, oder sie erleidet\n2WA Stichschaden. Das Geschoss wird dabei zerstört.\nDer Zauber endet, wenn keines der Geschosse mehr im\nBoden steckt.\nWenn du diesen Zauber wirkst, kannst du beliebig viele\nKreaturen bestimmen, die der Zauber ignorieren soll.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du zwei weitere\nGeschosse einsetzen.", classes: ["ranger"], isDefault: true },
  { id: 'pflanzentor', name: 'Pflanzentor', level: 6, school: 'Beschwörung', page: 299, details: "Zeitaufwand: Aktion | Reichweite: 3 Meter | Komponenten: V,G | Wirkungsdauer: 1 Minute\n\nPFLANZENTOR uno BAUMWANDELN MACHEN Aus\nBÄUMEN Ein TRANSBORTNETZWERK.\nDieser Zauber erschafft eine magische Verbindung\nzwischen einer unbelebten Pflanze von mindestens großer\nGröße in Reichweite und einer anderen Pflanze in beliebiger\nEntfernung auf derselben Existenzebene. Du musst die\nZielpflanze mindestens einmal gesehen oder berührt haben.\nFür die Wirkungsdauer kann jede Kreatur die verzauberte\nPflanze betreten und steigt dann aus der Zielpflanze wieder\nheraus. Dafür benötigt sie 1,5 Meter ihrer Bewegungsrate", classes: ["druid"], isDefault: true },
  { id: 'pflanzenwachstum', name: 'Pflanzenwachstum', level: 1, school: 'Transmutation', page: 299, details: "Zeitaufwand: Aktion (Mehr Wachstum) oder 8 Stunden\n\n(Mehr Ertrag)\nReichweite: 45 Meter\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nDieser Zauber kanalisiert Vitalität in Pflanzen. Der\nZeitaufwand, den du verwendest, bestimmt, ob der Zauber\nden Effekt Mehr Wachstum oder den Effekt Mehr\n(beide unten beschrieben) bewirkt.\nMehr Wachstum: Wähle einen Punkt in Reichweite aus.\nAlle normalen Pflanzen in einem Radius von 30 Metern\num diesen Punkt gedeihen und wuchern. Jede Kreatur\nin diesem Bereich muss für jeden Meter, den sie sich\nbewegt, vier   Meter ihrer Bewegungsrate verbrauchen.\nDu kannst mindestens einen Bereich beliebiger Größe\nim Wirkungsbereich vom Effekt ausschließen.\nMehr Ertrag: Alle Pflanzen in einem Radius von\n0,8 Kilometern um einen Punkt in Reichweite werden\n365 Tage lang ertragreich. Bei der Ernte spenden sie\ndoppelt so viel Nahrung wie gewöhnlich. Sie können nur\nvon einem Pflanzenwachstum-Zauber pro Jahr profitieren.", classes: ["bard","druid","ranger"], isDefault: true },
  { id: 'quell_des_mondlichts', name: 'Quell Des Mondlichts', level: 4, school: 'Hervorrufung', page: 299, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer umgibt kühles Licht deinen\nKörper und spendet in einem Radius von sechs Metern\nhelles   Licht und in einem Radius von weiteren sechs\nMetern dämmriges Licht,\nFür die Wirkungsdauer bist du gegen gleißenden\nSchaden resistent, und deine Nahkampfangriffe bewirken\nbei einem     Treffer zusätzlich 2W6 gleißenden Schaden.\nAußerdem kannst du sofort, nachdem du Schaden durch\neine Kreatur im Abstand von bis zu 18 Metern von dir\nerlitten hast, die du sehen kannst, eine Reaktion ausführen,\num die Kreatur zu einem Konstitutionsrettungswurf zu\nzwingen. Scheitert der Wurf, so ist die Kreatur bis zum\nEnde deines nächsten Zugs blind", classes: ["bard","druid"], isDefault: true },
  { id: 'rarys_telepathisches_band', name: 'Rarys Telepathisches Band', level: 5, school: 'Erkenntnis', page: 299, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: 9 Meter\n\nag\nKomponenten: V, G, M (zwei Eier)\nWirkungsdauer: 1 Stunde\nDu erschaffst zwischen bis zu acht bereitwilligen Kreaturen\ndeiner Wahl in Reichweite eine telepathische Verbindung.\nDadurch sind alle Kreaturen für die Wirkungsdauer\npsychisch miteinander verbunden. Kreaturen, die in keiner\nSprache kommunizieren können, sind von diesem Zauber\nnicht betroffen.                                                          |\nBis der Zauber endet, können die Ziele telepathisch                     |\nmiteinander kommunizieren, unabhängig davon, ob sie\neine gemeinsame Sprache sprechen. Die Kommunikation\nist aufjjede Entfernung möglich, reicht allerdings nicht bis\nauf andere Existenzebenen.", classes: ["bard","wizard"], isDefault: true },
  { id: 'rascher_rueckzug', name: 'Rascher Rückzug', level: 1, school: 'Transmutation', page: 299, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu führst die Spurt-Aktion aus, und bis der Zauber endet,             |\nkannst du sie erneut als Bonusaktion ausführen.\nPITEL       ZAUBER      299\n1W8", classes: ["warlock","wizard","sorcerer"], isDefault: true },
  { id: 'redegewandtheit', name: 'Redegewandtheit', level: 7, school: 'Verzauberung', page: 300, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: 1 Stunde\n\nFür die Wirkungsdauer kannst du das Ergebnis deiner\nCharismawürfe durch eine 15 ersetzen. Magie, die ermit\nob du die Wahrheit sagst, zeigt stets an, dass du die\nWahrheit sagst - egal, was du in Wirklichkeit von dir gibst.", classes: ["bard","warlock"], isDefault: true },
  { id: 'regenbogenspiel', name: 'Regenbogenspiel', level: 7, school: 'Hervorrufung', page: 300, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu verschießt in einem Kegel von 18 Metern acht\nLichtstrahlen. Alle Kreaturen im Kegel führen einen\nGeschicklichkeitsrettungswurf aus. Würfle für jedes Ziel\nmit 1W8, um die Farbe des Strahls zu bestimmen, der es\ntrifft (Effekt siehe Tabelle „Regenbogenstrahlen“‘).\nREGENBOGENSTRAHLEN\n1W8    Strahl\n1   Rot: Gescheiterter Rettungswurf: 126 Feuerschaden.\nErfolgreicher Rettungswurf: Halb so viel Schaden.\n2   Orange: Gescheiterter Rettungswurf: 12W6 Säureschaden.\nErfolgreicher Rettungswurf: Halb so viel Schaden.\n3 _ Gelb: Gescheiterter Rettungswurf: 12W6 Blitzschaden.\nErfolgreicher Rettungswurf: Halb so viel Schaden.\n4   Grün: Gescheiterter Rettungswurf: 126 Giftschaden.\nErfolgreicher Rettungswurf: Halb so viel Schaden\n5   Blau: Gescheiterter Rettungswurf: 12W6 Kälteschaden.\nErfolgreicher Rettungswurf: Halb so viel Schaden.\n300   KAPITEL     7 | ZAUBER\nStrahl\nIndigo: Gescheiterter Rettungswurf: Das Ziel ist\nfestgesetzt und führt am Ende jedes seiner Züge\neinen Konstitutionsrettungswurf\naus. Bei drei\nerfolgreichen Rettungswürfen endet der Zustand.\nBei drei gescheiterten Rettungswürfen wird das Ziel\nversteinert, bis es durch einen Effekt wie den des Zaubers\nVollständige Genesung befreit wird. Die Erfolge und\nMisserfolge müssen nicht aufeinanderfolgen. Notiere\neinfach beide, bis das Ziel drei von einem hat.\nViolett: Gescheiterter Rettungswurf: Das Ziel ist blind\nund führt zu Beginn deines nächsten Zugs einen\nWeisheitsrettungswurf aus. Bei einem erfolgreichen\nRettungswurf endet der Zustand. Scheitert der Wurf,\nso endet der Zustand, und die Kreatur wird auf eine\nandere Existenzebene (nach Wahl des SL) teleportiert.\n8 _ Besonders: Das Ziel wird von zwei Strahlen getroffen.\nWürfle zweimal. Bei einem Ergebnis von 8 würfelst\ndu erneut.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'regenbogenwand', name: 'Regenbogenwand', level: 9, school: 'Abwehr', page: 300, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: 10 Minuten\n\ntelt,\nUm einen Punkt in Reichweite entsteht eine undurchsichtige\nvertikale Wand aus bunt schimmerndem Licht. Die Wand ist\nbis zu 27 Meter lang, neun Meter hoch und 2,5 Zentimeter\ndick. Alternativ formst du eine Kugel mit einem Radius von\nbis zu 4,5 Metern um einen Punkt in Reichweite. Wand oder\nKugel bleiben für die Wirkungsdauer bestehen. Platzierst du\ndie Wand in einem Bereich, der von einer Kreatur besetzt ist,\nso endet der Zauber sofort ohne Effekt.\nDie Wand spendet in einem Radius von 30 Metern\nhelles Licht und in einem Radius von weiteren 30 Metern\ndämmriges Licht. Du und Kreaturen, die du beim Wirken\ndes Zaubers bestimmst, könnt die Wand durchqueren\nund sich in ihrer Nähe aufhalten, ohne Schaden zu\nerleiden. Wenn eine andere Kreatur, welche die Wand\nsehen kann, sich ihr auf höchstens sechs Meter nähert\noder ihren Zug in diesem Bereich beginnt, muss sie einen\nKonstitutionsrettungswurf bestehen, oder sie ist eine\nMinute lang blind.\nDie Wand besteht aus sieben Schichten, jede in einer\nanderen Farbe. Wenn eine Kreatur durch die Wand greift\noder geht, geschieht dies Schicht für Schicht durch alle\nsieben Schichten der Wand. Jede Schicht zwingt die Kreatur\nzu einem Geschicklichkeitsrettungswurf. Scheitert der\nWurf, so ist die Kreatur von den Eigenschaften der Schicht\nbetroffen, wie in der Tabelle „Regenbogenschichten“\nbeschrieben.\nDie Wand besitzt eine RK von 10. Sie kann auch Schicht\nfür Schicht von Rot nach Violett auf jeweils spezifische\nWeise zerstört werden. Eine zerstörte Schicht bleibt für die\nWirkungsdauer verschwunden. Der Zauber Antimagisches\nFeld hat keine Wirkung auf die Mauer, und der Zauber\nMagie bannen kann nur auf die violette Schicht wirken.\nREGENBOGENSCHICHTEN\nReihenfolge Effekte\n1     Rot: Gescheiterter Rettungswurf: 12W6 Feuers-\nchaden. Erfolgreicher Rettungs\nSchaden. Zusätzliche Effekte:\nFernkampfangriffe können dies\ndurchdringen. Die Schicht wir\nsie mindestens 25 Kälteschaden erleidet.\n2       Orange: Gescheiterter Rettungs\nChaden. Erfolgreicher Rettungswurf: Halb so\nviel Schaden. Zusätzliche Effekte: Magische\nFernkampfangriffe können diese Schicht nicht\ndurchdringen. Die Schicht wird\nWind (wie solchen durch Windstoß) zerstört.\n3          Gelb: Gescheiterter Rettungswur\n<haden. Erfolgreicher Rettungsw\nSchaden. Zusätzliche Effekte: D\nzerstört, wenn sie mindestens 6\nerleidet.\n4             Grün: Gescheiterter Rettungswurf\nchaden. Erfolgreicher Rettungsw\nSchaden. Zusätzliche Effekte: D\nden Zauber Wände passieren oder\nmindestens gleichen Grades zers\nfesten Oberfläche ein Portal öffnet.\n5             Blau: Gescheiterter Rettungswurf\nchaden. Erfolgreicher Rettungswu\nSchaden. Zusätzliche Effekte: Die Schicht wird\nzerstört, wenn sie mindestens 25\nerleidet.\n6                Indigo: Gescheiterter Rettungswur\nfestgesetzt und führt am Ende jedes seiner Züge\neinen Konstitutionsrettungswurf\nerfolgreichen Rettungswürfen endet der Zustand\nBei drei gescheiterten Rettungswürfen wird das\nZiel versteinert, bis es durch einen Effekt wie\nden des Zaubers Vollständige Genesung befreit\nwird. Die Erfolge und Misserfolge müssen nicht\naufeinanderfolgen. Notiere einfach beide, bis\ndas Ziel drei von einem hat. Zusät\nZauber können diese Schicht nicht durchdringen,\nDie Schicht wird von hellem Licht des Zaubers\nTageslicht zerstört\n7                   Violett: Gescheiterter Rettungswur\nund führt zu Beginn deines nächsten Zugs einen\nWeisheitsrettungswuraus.\nf Bei einem erfolgreichen\nRettungswurf endet der Zustand. Sc\nWurf, so endet der Zustand, und die Kreatur wird\naufeine andere Existenzebene (nach Wahl des SL)\nteleportiert. Zusätzliche Effekte:\ndurch den Zauber Magie bannen zerstört", classes: ["bard"], isDefault: true },
  { id: 'regeneration', name: 'Regeneration', level: 7, school: 'Transmutation', page: 301, details: "Kleriker)\nZeitaufwand: 1 Minute\nReichweite: Berührung\nKomponenten: V, G, M (eine Gebetsmühle)\nWirkungsdauer: 1 Stunde\nEine Kreatur, die du berührst, erhält AW8-15 Trefferpunkte\nzurück.    Für die Wirkungsdauer erhält das\njedes seiner Züge 1 Trefferpunkt zurück, undZielfehlen\nzu Beginn\nde\nwurf: Halb so viel          Gliedmaßen wachsen nach zwei Minuten nach,\nNichtmagische\ne Schicht nicht\nd zerstört, wenn            REITTIER FINDEN\nBeschwörungszauber 2. Grades (Paladin)\nwurf: 12W6 Säures-          Zeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V,G\nWirkungsdauer: Unmittelbar                                                                           |\ndurch einen starken       Du beschwörst ein außerweltliches Wesen\n, das sich als\ntreues Reittier        in einem freien Bereich deiner Wahl in\nf: 12W6 Blitzs-            Reichweite manifestiert. Es verwendet den Werte\nkasten\nurf: Halb so viel          eines Außerweltlichen Reittiers. Wenn du bereit\ns über\nie Schicht wird\n0 Energieschaden           AUSSERWELTLICHES                           REITTIER\ns celestisch                               1 oder Unholc\n: 126 Gifts-\nurf: Halb so viel         RK 10 + 1 pro Zaubergrad\nie Schicht wird durch     TP 5 + 10 pro Zaubergrad (das Reittier verfügt über eine\neinen Zauber des           Anzahl von W10-Trefferwürfeln in Höhe des\ntört, der auf einer       Bewegungsrate 18 m, Fliegen 18 m (erfordert Zauber\neinen\ngrades)\nZauber\ndes mindestens 4. Grades)\n: 12W6 Kältes-\nrf: Halb so viel           STÄ   18   +4     +4       Ges   12   +1     +1        Kon      14    +2      +2\nINT   6    -2     -2       Wei   12   +1     +1        CH       8     -1      -1\nFeuerschaden\nSinne Passive Wahrnehmung 11\nf: Das Ziel ist           Sprachen Telepathie auf 1,6 Kilometer (nur mit dir)\nHG - (EP0, ÜB entspricht deinem Übungsbonus)\naus. Bei drei           MERKMALE\n&        A\nLebensbindung:            Wenn du Trefferpunkte durch einen Zauber\nab dem 1. Grad zurückerhältst, erhält das Reittier\ndie gleich\nAnzahl von Trefferpunkten zurück, sofern du dich im Abstande\nvon bis zu 1,5 Metern von ihm befindest.\nAKTIONEN\nzliche Effekte:\nAußerweltlicher Hieb: Nahkampfangriffswurf: Bonus in Höhe\ndeines Angriffszauber-Modifikators, Reichweite\nTreffer: \\W8 plus Zaubergrad gleißender (celestische1,5s Meter.\nWesen),\nf: Das Ziel ist blind\npsychischer (Feenwesen) oder nekrotischer (Unhold) Schade       n\nBONUSAKTIONEN\nA                N\nBöses Starren (nur Unhold, wird nach langer Rast aufgeladen):\nheitert der\nWeisheitsrettungswurf: Der SG entspricht deine                                                      |\nm Zauber-\nrettungswurf-SG, eine Kreatur im Abstand\nvon bis zu\n18 Metern, die vom Reittier gesehen werden kann. Misserfolg:\nDiese Schicht wird     Das Ziel ist bis zum Ende deines nächsten Zugs veräng                                           |\nstigt.                                |\nFeenschritt (nur Feenwesen, wird nach langer Rast\naufgeladen):\nDas Reittier teleportiert sich samt Reiter bis zu\n18 Meter\nweit in einen freien Bereich deiner Wahl\nHeilende Berührung (nur celestisches Wesen, wird nach\nlanger Rast aufgeladen): Eine Kreatur im Abstand von\nbis zu 1,5 Metern vom Reittier erhält eine Anzahl von\nTrefferpunkten in Höhe von 2W8 plus Zaubergrad zurück.\nKAPITEL        7 |        ZAUBER        301\nein Reittier durch diesen Zauber verfügst, wir\ndurch das neue ersetzt.\nDas Reittier sieht aus wie ein reittaugliche\ndeiner Wahl - beispielsweise ein Pferd, ein Kamel, ein\nSchreckenswolf oder ein Elch. Wann immer du diesen\nZauber wirkst, wählst du den Kreaturentyp des Reittiers\naus: celestisches Wesen, Feenwesen oder Unhold\nbeeinflusst bestimmte Merkmale im Wertekasten.\n‚Kampf: Das Reittier ist mit dir und deinen\nverbündet. Im Kampf nutzt es deinen Initiativewert und\nfungiert als kontrolliertes Reittier, während du es reitest\n(wie in den Regeln zu berittenem Kampf definiert). Wenn\ndu kampfunfähig bist, ist das Reittier unmittelbar nach\ndir am Zug, agiert unabhängig und fokussiert s\ndich zu beschützen.\nVerschwinden des Reittiers: Das Reittier verschwindet,\nN             wenn seine Trefferpunkte auf O sinken oder wenn du stirbst.\nWenn es verschwindet, hinterlässt es alles, was es getragen\noder gehalten hat. Wenn du diesen Zauber erneu\n|         entscheidest du, ob du erneut das verschwundene Reittier\noder ein anderes beschwörst.\nVerwenden von Zauberplätzen höheren Grades: Verwende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.", classes: ["bard","cleric"], isDefault: true },
  { id: 'reittier_finden', name: 'Reittier finden', level: 2, school: 'Beschwörung', page: 301, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar - | Du beschwörst ein außerweltliches Wesen , das sich als treues Reittier in einem freien Bereich deiner Wahl in Reichweite ma...", classes: ["paladin"], isDefault: true },
  { id: 'rieseninsekt', name: 'Rieseninsekt', level: 4, school: 'Beschwörung', page: 302, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst einen Riesentausendfüßler, eine Riesen-\nspinne oder eine Riesenwespe (nach deiner Wahl, wenn du\nden Zauber wirkst). Die Kreatur manifestiert\nfreien Bereich in Reichweite, den du sehen kan\nverwendet den Wertekasten eines Rieseninsekts. Einige\nDetails im Wertekasten werden von der ausgewählten\nGestalt bestimmt. Die Kreatur verschwindet, wenn ihre\nTrefferpunkte auf O sinken oder der Zauber endet.\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativ\nist direkt nach dir am Zug. Sie gehorcht deine\nBefehlen (keine Aktion deinerseits erforderlic\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades: Verwende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.\nd dieses\nRIESENINSEKT\ns Tier\nRK 11 + Zaubergrad\nTP 30 + 10 für jeden Zaubergrad ab dem 5\nBewegungsrate 12 m, Klettern 12 m, Fliegen 12 m (nur Wespe)\n. Der Typ\nSÄı7      +3    #3      Ges   13   +4   +    Kon 15 +2      +2\nVerbündeten\nNT    4-3       -3      Weı   14   +2   +2   CHA   3   -4   -4\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 12\nSprachen Versteht die Sprachen, die du sprichst\nG - (EP 0, ÜB entspricht deinem Übungsbonus)\nich darauf,\nMERKMALE\nSpinnenklettern: Das Insekt kann ohne Attributswürfe\nschwierige Oberflächen erklimmen und sich an Decken\nentlang bewegen\nt wirkst,\nAKTIONEN\nMehrfachangriff: Das Insekt führt eine Anzahl von\nAngriffen aus, die der Hälfte des Zaubergrads entspricht\n(abgerundet).\nGiftstich: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite drei Meter.\nTreffer: \\W6+3 plus Zaubergrad Stichschaden sowie 1W4\nGiftschaden.\nNetzbolzen (nur Spinne): Fernkampfangriffswurf: Bonus\nin Höhe deines Angriffszauber-Modifikators, Reichweite\n18 Meter. Treffer: 1W10+3 plus Zaubergrad Wuchtschaden,\nund die Bewegungsrate des Ziels ist bis zum Beginn seines\nnächsten Zugs auf verringert.\nsich in einem\nBONUSAKTIONEN\nnst, und\nGiftspeien (nur Tausendfüßler): Konstitutionsrettungswurf:\nDein Zauberrettungswurf-SG, eine Kreatur im Abstand von\nbis zu drei Metern, die vom Insekt gesehen werden kann.\nMisserfolg: Das Ziel ist bis zum Beginn des nächsten Zugs\ndes Insekts vergiftet.\newert und\nn mündlichen\nh). Befiehlst", classes: ["druid"], isDefault: true },
  { id: 'rindenhaut', name: 'Rindenhaut', level: 2, school: 'Transmutation', page: 302, details: "Zeitaufwand: Bonusaktion | Reichweite: Berührung | Komponenten: V, G, M (eine Handvoll Rinde) | Wirkungsdauer: 1 Stunde\n\nDu berührst eine bereitwillige Kreatur. F\nWirkungsdauer nimmt die Haut de:\nrindenartiges Erscheinungsbild an, und das Ziel erhält\neine Rüstungsklasse von 17, sofern seine RK niedriger ist.", classes: ["druid","ranger"], isDefault: true },
  { id: 'ruestung_von_agathys', name: 'Rüstung von Agathys', level: 1, school: 'Abwehr', page: 303, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (eine blaue Glasscherbe) | Wirkungsdauer: 1 Stunde\n\nDu wirst von schützendem magischen Frost umgeben.\nDu erhältst 5 temporäre Treff rpunkte. Wenn eine\nKreatur dich während der Wirkungsdauer mit einem\nNahkampfangriffswurf\ntrif, erleidet sie 5 Kälte\nWenn du keine temporären Trefferpunkte mehr hast,\nendet der Zauber vorzeitig.\nVerwenden von Zauberplätzen höheren Grades: Für\njeden Zauberplatzgrad über dem 1. werden die temporäi\nTrefferpunkte und der Kälteschaden jeweils um 5 erhöht.", classes: ["warlock"], isDefault: true },
  { id: 'saeurespritzer', name: 'Säurespritzer', level: 0, school: 'Hervorrufung', page: 303, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu erzeugst an einem Punkt in Reichweite eine\nSäureblase, die in einer Kugel mit einem Radius von\n1,5 Metern explodiert. Jede Kreatur in der Kugel muss\nschaden.\neinen Geschicklichkeitsrettungswurf bestehen, oder sie\nerleidet IW6 Säureschaden\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W6 erhöht, wenn du die 5. (2W6), die 11. (3W6) und die\n17. (4W6) Stufe erreichst", classes: ["sorcerer"], isDefault: true },
  { id: 'sagenkunde', name: 'Sagenkunde', level: 5, school: 'Erkenntnis', page: 303, details: "Zeitaufwand: 10 Minuten | Reichweite: Selbst | Komponenten: V, G, M (Weihrauch im Wert von mindestens\n\n250 GM, den der Zauber verbraucht, und vier Stücke\nElfenbein im Wert von jeweils mindestens 50 GM)\nWirkungsdauer: Unmittelbar\nNenne oder beschreibe eine Person, einen Ort\noder einen\nGegenstand mit Berühmtheit. Der Zauber übermit\ntelt dir\nmental eine Zusammenfassung der wic htigen Legend\nen\nüber das Genannte wie vom SL beschrieben.\nDabei kann es sich um wichtige Det         Is, amüsante\nEnthüllungen oder sogar geheimes Wissen handeln.\nJe mehr Informationen du bereits kennst, desto präzisere\nund detailliertere Informationen erhältst du durch den\nZauber. Die erhaltenen Informationen sind ko, ekt,\nkönnen aber nach Ermessen des SL in bildlicher Sprache\n‚oder in Versform übermittelt werden.\nWenn das Objekt deines Interesses eigentlich nicht\nberühmt ist, hörst du einige traurige Posaunentöne,\nund der Zauber scheitert.", classes: ["bard","cleric","wizard"], isDefault: true },
  { id: 'sanfte_ruhe', name: 'Sanfte Ruhe', level: 2, school: 'Nekromantie', page: 303, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: Berührung | Komponenten: V, G, M (2 Kupfermünzen, die der Zauber\n\nverbraucht)\nWirkungsdauer: 10 Tage\nDu berührst einen Leichnam oder andere sterbliche\nÜberreste. Für die Wirkungsdauer ist das Ziel vor\nVerwesung geschützt und kann nicht untot werden.\nDer Zauber verlängert dadurch auch die Dauer,\nin der\nZiel wiederbelebt werden kann, da die Tage unter dem\nEinfluss dieses Zaubers bei Zaubern wie Tote erwecken\nnicht als verstrichene Zeit zählen.", classes: ["cleric","paladin","wizard"], isDefault: true },
  { id: 'schauriger_strahl', name: 'Schauriger Strahl', level: 0, school: 'Hervorrufung', page: 303, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu schleuderst einen Strahl aus knisternder Energie\nFühre einen     ernkampf-Zauberangrigegen ff eine Kreatur\n‚oder einen Gegenstand in Reichweite aus. Bei einem\nTreffer erleidet das Ziel IW10 Energieschaden.\nZaubertrick-Aufwertung: Der\nZauber zeugt mehr\nStrahlen, wenn du die         ei Strahlen), die 11. (drei\nStrahlen) und die 17. (vier Strahlen) Stufe erreichst\nDu kannst die Strahlen alle auf dasselbe Ziel oder auf\njeweils unterschiedliche Ziele lenken. Führe für jeden\nStrahl einen eigenen Angriffswurf aus.", classes: ["warlock"], isDefault: true },
  { id: 'scheingelaende', name: 'Scheingelände', level: 4, school: 'Illusion', page: 303, details: "Zeitaufwand: 10 Minuten | Reichweite: 90 Meter | Komponenten: V, G, M (ein Pilz) | Wirkungsdauer: 24 Stunden\n\nDu lässt natürliches Gelände innerhalb eines Würfel\nmit 45 Metern Kantenlänge wie ein anderes natürliches\nGelände aussehen, klingen und riechen.       Weite Felder\noder eine Straße können so als Sumpf,         Berg, Erdspalte\noder anderes schwieriges oder unpassierbares Gelände\nerscheinen. Ein Tümpel kann wie eine grüne Wiese\nwirken, ein Steilhang wie ein sanftes Gefällı\nvoller Felsbrocken wie eine breite Straße.          Gebäude,\nAusrüstung und Kreaturen im Bereich verändern          sich nicht,\nDie ertastbaren Eigenschaften des Geländes bleiben\nunverändert, sodass Kreaturen, die den Bereich betreten,\ndie Illusion wahrscheinlich als solche bemer ken. Ist\nUnterschied bei Berühr ung nicht offensichtlich, so\nder\nkann\neine Kreatur, welche die Illusion untersucht, die Studier\nAktion und einen Intelligenzwurf (Nachforschungen)\nen-\nKAPITEL          ZAUE\ngegen deinen Zauberrettungswurf-SG ausführen, um sie\nzu durchschauen. Wenn eine Kreatur die Illusion als solche\nerkennt, sieht sie diese als ein dem eigentlichen Gelände\nüberlagertes vages Bild.", classes: ["bard","druid","warlock","wizard"], isDefault: true },
  { id: 'schild', name: 'Schild', level: 1, school: 'Abwehr', page: 304, details: "Zeitaufwand: Reaktion, die du ausführst, wenn du von\n\neinem Angriffswurf getroffen oder als Ziel des Zaubers\nMagisches Geschoss ausgewählt wirst\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: 1 Runde\nEine nicht wahrnehmbare Barriere aus magischer Energie\nschützt dich. Bis zum Beginn deines nächsten Zugs hast\ndu einen Bonus von +5 auf deine RK (auch gegen den\nauslösenden Angriff), und du erleidest keinen Schaden\ndurch Magisches Geschoss.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'schild_des_glaubens', name: 'Schild Des Glaubens', level: 1, school: 'Abwehr', page: 304, details: "Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Gebetsschriftrolle) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nEin schimmerndes Feld umgibt eine Kreatur deiner Wahl\nin Reichweite und gewährt ihr für die Wirkungsdauer\neinen Bonus von +2 aufihre RK.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'schlaf', name: 'Schlaf', level: 1, school: 'Verzauberung', page: 304, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Prise Sand oder\n\nRosenblütenblätter)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nJede Kreatur deiner Wahl in einer Kugel mit einem\nRadius von 1,5 Metern um einen Punkt in Reichweite\nmuss einen Weisheitsrettungswurf bestehen, oder es ist\nbis zum Ende seines nächsten Zugs kampfunfähig und\nmuss den Rettungswurf dann wiederholen. Wenn das Ziel\nauch beim zweiten Rettungswurf scheitert, ist es für die\nWirkungsdauer bewusstlos. Der Zauber endet bei einem\nZiel, wenn es Schaden erleidet oder jemand im Abstand\nvon bis zu 1,5 Metern von ihm eine Aktion ausführt,\num es zu schütteln,\nKreaturen, die wie Elfen nicht schlafen, oder die\ngegen den Zustand Erschöpft immun sind, bestehen\nRettungswürfe gegen diesen Zauber automatisch.\n304   KAPITEL     7 | ZAUBER", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'schlingranke', name: 'Schlingranke', level: 4, school: 'Beschwörung', page: 304, details: "Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu beschwörst eine Ranke, die in einem freien Bereich\nin Reichweite, den du schen kannst, aus einer Oberfläche\nsprießt. Die Ranke bleibt für die Wirkungsdauer bestehen.\nFühre einen Nahkampf-Zauberangriff gegen eine\nKreatur im Abstand von bis zu neun Metern von der\nRanke aus. Bei einem Treffer erleidet das Ziel AW8\nWuchtschaden und wird um bis zu neun Meteı\ngezogen. Wenn das Ziel von höchstens riesiger\nwird es gepackt (Rettungswurf-SG entspricht deinem\nZauberrettungswurf-SG). Die Ranke kann immer nur\njeweils eine Kreatur gepackt halten, und du kannst die\nRanke veranlassen, eine gepackte Kreatur loszulassen\n(keine Aktion erforderlich).\nAls Bonusaktion in deinen folgenden Zügen kannst du\nden Angriff  auf eine Kreatur im Abstand von bis zu neun\nMetern von der Ranke wiederholen.\nVerwenden von Zauberplätzen höheren Grad\nFür jeden Zauberplatzgrad über dem 4. wird die Anzahl\nvon Kreaturen, die von der Ranke gepackt werden\nkönnen, um eins erhöht.", classes: ["druid","ranger"], isDefault: true },
  { id: 'schmieren', name: 'Schmieren', level: 1, school: 'Beschwörung', page: 304, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Schweineschwarte oder\n\nButter)\nWirkungsdauer: 1 Minute\nIn einem quadratischen Bereich mit drei Metern\nKantenlänge um einen Punkt in Reichweite bedeckt\nnichtbrennbares Fett den Boden und macht ihn für die\nWirkungsdauer zu schwierigem Gelände.\nWenn das Schmierfett erscheint, muss jede Kreatur\nin diesem Bereich einen Geschicklichkeitsrettungswurf\nbestehen, oder sie rutscht aus und stürzt hin, sodass sie\nliegend ist. Auch Kreaturen, die den Bereich betreten oder\nihren Zug darin beginnen, müssen diesen Rettungswurf\nbestehen, um nicht auszurutschen.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'schneesturm', name: 'Schneesturm', level: 1, school: 'Beschwörung', page: 304, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (ein Miniaturregenschirm) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nFür die Wirkungsdauer fallen in einem zwölf Meter hohen\nZylinder mit einem Radius von sechs Metern um einen\nPunkt deiner Wahl in Reichweite Schnee und Graupel.\nDer Bereich ist komplett verschleiert, und offene Flammen\nerlöschen darin.\nDer Boden im Zylinder ist schwieriges Gelände,\nWenn eine Kreatur den Zylinder         erstmals in ihrem Zu\nbetritt oder ihren Zug darin beginnt, muss sie einen\nGeschicklichkeitsrettungswurf bestehen, oder sie stürzt\nhin, sodass sie liegend ist, und verliert ihre Konzentration.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'schneller_koecher', name: 'Schneller Köcher', level: 5, school: 'Transmutation', page: 305, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (ein Köcher im Wert von mindestens\n\n1GM)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu kannst beim Wirken des Zaubers sowie als Bonusaktion\nwährend der Wirkungsdauer zwei Angriffe mit einer Waffe\nausführen, die Pfeile oder Bolzen verschießt, beispielsweise\nmit einem Langbogen oder     einer leichten Armbrust.\nDer Zauber erzeugt di      jeden Angriff benötigten\nGeschosse auf magische Art. Alle vom Zauber        erzeugten\nPfeile oder Bolzen bewirken den gleichen Schaden wie ihre\nnichtmagischen Gegenstücke und lösen sich auf, sobald sie\ngetroffen oder verfehlt haben.", classes: ["ranger"], isDefault: true },
  { id: 'schockgriff', name: 'Schockgriff', level: 0, school: 'Hervorrufung', page: 305, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nVon dir springt ein Blitz auf eine Kreatur über, die du zu\nberühren versuchst. Führe einen Nahkampf-Zauberangriff\ngegen das Ziel aus. Bei einem Treffer erleidet das Ziel 1W8\nBlitzschaden und kann bis zum Beginn seines nächsten\nZugs keine Gelegenheitsangriffe ausführen.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2WB), die 1 . (3W8) und die\n17. (AW8) Stufe erreichst.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'schuetzendes_band', name: 'Schützendes Band', level: 2, school: 'Abwehr', page: 305, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Paar Platinringe im Wert von\n\njeweils mindestens 50 GM, die du und das Ziel für die\nWirkungsdauer tragen müsst)\nWirkungsdauer: 1 Stunde\nDu berührst eine bereitwillige Kreatur und erzeugst eine\nmystische Verbindung zwischen euch, die bestehen bleibt,\nbis der Zauber endet. Solange sich das Ziel im Abstand von\nbis zu 18 Metern von dir befindet, erhält es einen Bonus\nKAPITEL      7 | ZAUBER   305\nam                    Bun me\nvon +1 auf seine RK und auf Rettungswürfe und ist gege\nalle Schadensarten resistent. Allerdings erleidest du jedes\nMal, wenn dem Ziel Schaden zugefügt wird, die gleiche\nMenge von Schaden.\nDer Zauber endet, falls deine Trefferpunkte auf 0 sinken\n‚oder ihr euch weiter als 18 Meter voneinander entfernt.\nDer Zauber endet auch, wenn er auf einen der beiden\nBeteiligten erneut gewirkt wird.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'schusshagel_beschwoeren', name: 'Schusshagel beschwören', level: 3, school: 'Beschwörung', page: 305, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Nah- oder Fernkampfwaffe\n\nim Wert von mindestens 1 KM)\nWirkungsdauer: Unmittelbar\nDu führst die Waffe, die du zum Wirken des Zaubers\nverwendet hast, und beschwörst ähnliche geisterhafte\nWaffen (oder Geschosse, die zur Waffe passen). Diese\nschnellen nach vorne und verschwinden dann. Jede Kreatur\ndeiner Wahl in einem Kegel von 18 Metern,     die du sehen\nkannst, führt einen Geschicklichkeitsrettungswurf aus.\nScheitert der Wurf,  so erleidet sie 5W8 Ener \'gieschaden,\nanderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad üb     dem 3. wird der Schaden um IW8\nerhöht.", classes: ["ranger"], isDefault: true },
  { id: 'schutz_vor_energie', name: 'Schutz vor Energie', level: 3, school: 'Abwehr', page: 305, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nFür die Wirkungsdauer ist eine bereitwillige Kr\ndie du berührst, gegen eine Schadensart deiner Wahl\nresistent:   Blitz,   Feuer, Kälte, Säure oder Schall.", classes: ["cleric","druid","ranger","wizard"], isDefault: true },
  { id: 'schutz_vor_gift', name: 'Schutz Vor Gift', level: 2, school: 'Abwehr', page: 305, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: 1 Stunde\n\nDu berührst eine Kreatur und beendest bei ihr den\nZustand Vergiftet. Für die Wirkungsdauer  ist das Ziel bei\nRettungswürfen zum Vermeiden oder Beenden des Zustands\nVergiftet im Vorteil und gegen Giftschaden resistent.", classes: ["druid","cleric","paladin","ranger"], isDefault: true },
  { id: 'schutz_vor_gut_und', name: 'Schutz vor Gut und', level: 1, school: 'Abwehr', page: 305, details: "Paladin)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine Flasche Weihwasser im Wert\nvon mindestens 25 GM, die der Zauber verbraucht)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nFür die Wirkungsdauer ist eine bereitwillige Kreatur,\ndie du berührst, vor bestimmten Kreaturentypen geschützt:\nvor Aberrationen, celestischen Wesen, Elementaren,\nFeenwesen, Unholden und Untoten. Der Schutz gewährt\nmehrere Vorzüge: Angriffswürfe von Kreaturen dieses\nTyps sind gegen das Ziel im Nachteil. Außerdem kann das\nZiel nicht von Kreaturen dieses Typs besessen, bezaubert\n‚oder verängstigt werden. Wenn das Ziel bereits von einer\nsolchen Kreatur besessen, bezaubert oder verängstigt\nist, so ist es bei jedem neuen Rettungswurf        gegen   den\nentsprechenden Effekt im Vorteil.", classes: ["warlock"], isDefault: true },
  { id: 'schutz_vor_gut_und_boese', name: 'Schutz vor Gut und Böse', level: 1, school: 'Abwehr', page: 305, details: "Paladin)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine Flasche Weihwasser im Wert\nvon mindestens 25 GM, die der Zauber verbraucht)\nWirkungsdauer: Konzentration, bis zu 10 Minuten\nFür die Wirkungsdauer ist eine bereitwillige Kreatur,\ndie du berührst, vor bestimmten Kreaturentypen geschützt:\nvor Aberrationen, celestischen Wesen, Elementaren,\nFeenwesen, Unholden und Untoten. Der Schutz gewährt\nmehrere Vorzüge: Angriffswürfe von Kreaturen dieses\nTyps sind gegen das Ziel im Nachteil. Außerdem kann das\nZiel nicht von Kreaturen dieses Typs besessen, bezaubert\n‚oder verängstigt werden. Wenn das Ziel bereits von einer\nsolchen Kreatur besessen, bezaubert oder verängstigt\nist, so ist es bei jedem neuen Rettungswurf        gegen   den\nentsprechenden Effekt im Vorteil.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'schutzgeister', name: 'Schutzgeister', level: 3, school: 'Beschwörung', page: 306, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Gebetsschriftrolle) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nBeschützende Naturgeister umschwirren dich für die\nWirkungsdauer in einer Ausströmung von 4,5 Metern.\nWenn du guter oder neutraler Gesinnung bist, erscheint\nihre Spektralform engel- oder feenhaft (nach deiner\nWahl). Wenn du böser Gesinnung bist, erscheinen sie\nals Unholde.\nWenn du diesen Zauber wirkst, kannst du Kreaturen\nbestimmen, die vom Zauber nicht betroffen sind.\nDie Bewegungsrate betroffener Kreaturen ist innerhalb\nder Ausströmung halbiert, und wann immer die Aus-\nströmung in den Bereich einer Kreatur gelangt, eine\nKreatur die Ausströmung betritt oder ihren Zug darin\nbeendet, muss die Kreatur einen Weisheitsrettungswurf\nausführen. Scheitert der Wurf, so erleidet die Kreatur\n3WS8 gleißenden Schaden (wenn du guter oder neutraler\nGesinnung bist) oder 3W8 nekrotischen Schaden (wenn\ndu böser Gesinnung bist). Bei einem erfolgreichen\nRettungswurf erleidet die Kreatur halb so viel Schaden\nEine Kreatur kann diesen Rettungswurf nur einmal pro\nZug ausführen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW8\nerhöht.", classes: ["cleric"], isDefault: true },
  { id: 'schutzhuelle_gegen_lebendes', name: 'Schutzhülle Gegen Lebendes', level: 5, school: 'Abwehr', page: 306, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nFür die Wirkungsdauer geht eine Aura mit einer Ausströ\nmung von drei Metern von dir aus. Die Aura verhindert,\ndass Kreaturen außer Konstrukten und Untoten sich\nhineinbewegen oder hineingreifen. Sie können jedoch\nZauber wirken und mit Fernkampfwaffen oder Waffen\nmit Reichweite durch die Barriere angreifen\nWenn du dich so bewegst, dass eine betroffene Kreat\ndie Barriere passieren muss, endet der Zauber.\n306   KAPITEL7 | ZAUBER\nu                            En", classes: ["druid"], isDefault: true },
  { id: 'schutzkreis', name: 'Schutzkreis', level: 3, school: 'Abwehr', page: 306, details: "Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: V, G, M (Salz und Silberpulver im Wert von\n\nmindestens 100 GM, das der Zauber verbraucht)\nWirkungsdauer: 1 Stunde\nDu erschaffst einen sechs Meter hohen Zylinder aus\nmagischer Energie mit einem Radius von drei Metern um\neinen Punkt auf dem Boden in Reichweite, den du schen\nkannst. Wo der Zylinder den Boden oder eine andere\nOberfläche schneidet, erscheinen leuchtende Runen\nWähle mindestens einen der folgenden Kreaturentypen\naus: celestische Wesen, Elementare, Feenwesen, Unholde\noder Untote. Der Kreis beeinflusst eine Kreatur des\nausgewählten Typs wie folgt:\n+ Die Kreatur kann den Zylinder nicht freiwillig auf\nnichtmagische Weise betreten. Versucht die Kreatur,\nTeleportation oder      Ebenenreisen zu verwenden, so muss\nsie zuerst einen Charismarettungswurf bestehen.\n+ Die Kreatur ist bei Angriffswürfen gegen Ziele\ninnerhalb des Zylinders im Nachteil.\niele innerhalb des Zylinders können von der Kreatur\nnicht besessen, bezaubert oder verängstigt werden.\nJedes Mal, wenn du diesen Zauber wirkst, kannst\ndu seine Wirkung umkehren, sodass Kreaturen des\nausgewählten     Typs den Zylinder nicht verlassen können\nund Ziele außerhalb des Zylinders geschützt sind.\nVerwenden von Zauberplätzen höheren Grades: ür jeden\nauberplat       über dem 3. wird die Wirkungsdauer um\neine Stunde e öht.", classes: ["warlock","cleric","wizard","paladin"], isDefault: true },
  { id: 'schuzror_energie', name: 'Schuzror Energie', level: 1, school: 'Abwehr', page: 305, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nFür die Wirkungsdauer ist eine bereitwillige Kr\ndie du berührst, gegen eine Schadensart deiner Wahl\nresistent:   Blitz,   Feuer, Kälte, Säure oder Schall.", classes: ["sorcerer"], isDefault: true },
  { id: 'schwache_elementare_beschwoeren', name: 'Schwache Elementare beschwören', level: 4, school: 'Beschwörung', page: 306, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst Geister von den Elementarebenen, die\ndich für die Wirkungsdauer in einer Ausströmung von\n4,5 Metern umschwirren. Für die Wirkungsdauer\nbewirken all deine Angriffe zusätzlich 2W8 Schaden,\nwenn sie eine Kreatur in der Ausströmung treffen. Diese\nSchaden ist Blitz-, Feuer-, Kälte- oder Säureschaden (nach\ndeiner Wahl, wenn du den Angriff ausführst).\nAußerdem ist der Boden innerhalb der Ausströmung\nschwieriges Gelände für deine Gegner.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. wird der Schaden um 2W8\nerhöht.\nur", classes: ["druid","wizard"], isDefault: true },
  { id: 'schwache_genesung', name: 'Schwache Genesung', level: 2, school: 'Abwehr', page: 305, details: "Waldläufer)\nZeitaufwand: Bonusaktion\nReichweite: Berührung\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nDu berührst eine Kreatur und beendest einen Zustand bei\nihr: Blind, Gelähmt,   Taub oder Vergiftet.", classes: ["bard","cleric","druid","paladin","ranger"], isDefault: true },
  { id: 'schwaechestrahl', name: 'Schwächestrahl', level: 2, school: 'Nekromantie', page: 307, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu verschießt einen Sı     hl aus entkräftender Energie\nauf eine Kreatur in Re    hweite. Das Ziel muss einen\nKonstitutionsrettungswurf               ausführen. Bei einem\nerfolgreichen Rettungswurf ist das      Ziel bei seinem\nnächsten Angriffswurf\nbis zum Beginn deines nächsten\nZugs im Nachteil.\nScheitert der Wurf, so ist das Ziel für die Wirkungsdauer\nbei W20-Prüfungen, die auf Stärkı         sieren, im Nachteil.\nWährend dieser Dauer zieht es außerdem IW8 von all\nseinen Schadenswürfen ab. Das Ziel wiederholt den\nRettungswurf am Ende jedes seiner Züge. Bei einem\nErfolg endet der Zauber.", classes: ["warlock","wizard"], isDefault: true },
  { id: 'schweben', name: 'Schweben', level: 1, school: 'Transmutation', page: 307, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Metallfeder) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nEin Ziel (eine Kreatur oder ein loser Gegenstand) deiner\nWahl in Reichweite, das du sehen kannst, steigt senkrecht\nsechs Meter empor und schwebt für die Wirkungsdauer\nin der Luft. Der Zauber kann Gegenstände mit einem\nMaximalgewicht von 250 Kilogramm anheben.\nBesteht eine nicht bereitwillige Kreatur einen\nKonstitutionsrettungswurf, so ist sie nicht betroffen.\nDas Ziel kann sich nur bewegen, indem es sich von festen\nGegenständen oder Oberflächen wie Wänden oder Decken\nin Reichweite abstößt oder sich daran entlanghangelt.\nDabei gilt die Kletterbewegungsrate. Während deines\nZugs kannst du das Ziel um bis zu sechs Meter anheben\noder absenken. Wenn du selbst das Ziel bist, kannst du\ndich im Rahmen deiner Bewegung anheben oder absenken.\nAnderenfalls kannst du das Ziel mit einer magischen\nAktion bewegen. Dabei musst du die Reichweite des\nZaubers einhalten.\nWenn der Zauber endet und das Ziel noch schwebt,\nsinkt es sanft zu Boden.", classes: ["wizard"], isDefault: true },
  { id: 'schwerkraft_umkehren', name: 'Schwerkraft Umkehren', level: 7, school: 'Transmutation', page: 308, details: "Zeitaufwand: Aktion | Reichweite: 30 Meter | Komponenten: V, G, M (ein Magnetstein und Eisenspäne) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDieser Zauber kehrt in einem 30 Meter hohen Zylinder m\neinem Radius von 15 Metern um einen Punkt in Reichweite\ndie Schwerkraft um. Alle Kreaturen und Gegenstände im\nBereich, die nicht mit dem Boden verbunden sind, stürzen\nnach oben bis zur Oberseite des Zylinders. Eine Kreatur\nkann einen Geschicklichkeitsrettungswurf ausführen,\num sich an einem verankerten Gegenstand in Reichweite\nfestzuhalten und den Sturz nach oben zu vermeiden.\nWenn eine Decke oder ein fixer Gegenstand bei dem\numgekehrten Sturz im Weg ist, kollidieren fallende\nGegenstände und Kreaturen mit ihm wie bei einem\nnormalen Sturz. Erreicht eine betroffene Kreatur oder ein\nGegenstand die Oberseite des Zylinders, ohne mit etwas\nzu kollidieren, so verbleibt das Ziel für die Wirkungsdauer\nschwebend dort. Wenn der Zauber endet, fallen betroffene\nGegenstände und Kreaturen nach unten.", classes: ["druid","wizard","sorcerer"], isDefault: true },
  { id: 'segnen', name: 'Segnen', level: 1, school: 'Verzauberung', page: 308, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein heiliges Symbol im Wert von\n\nmindestens 5 GM)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu segnest bis zu drei Kreaturen in Reichweite. Wann\nimmer ein Ziel während der Wirkungsdauer einen Angriff\noder Rettungswurf ausführt, fügt es dem Ergebnis IW4\nhinzu.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'seiltrick', name: 'Seiltrick', level: 1, school: 'Transmutation', page: 308, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Stück Seil) | Wirkungsdauer: 1 Stunde\n\nDu berührst ein Seil. Ein Seilende erhebt sich in die Luft,\nbis das gesamte Seil senkrecht zum Boden in der Luft\nhängt oder das Seilende eine Decke erreicht. Am oberen\nEnde des Seils öffnet sich ein unsichtbares Portal zu einem\nextradimensionalen Raum. Das Portal ist einen Meter mal\n1,5 Meter groß und bleibt für die Wirkungsdauer bestehen.\nDer Raum kann über das Seil erreicht werden, das in den\nRaum hineingezogen werden oder heraushängen kann\n308   KAPITEL     7 | ZAUBER\nDer Raum fasst bis zu acht Kreaturen von höchstens\nmittelgroßer Größe. Angriffe, Zauber und andere Effekte\nkönnen den extradimensionalen Raum weder von innen\nnoch von außen durchdringen.      Kreaturen im Raum\nkönnen jedoch durch das Portal nach draußen blicken.\nAlles, was im Raum enthalten ist, fällt heraus, wenn der\nZauber endet.\nit", classes: ["wizard"], isDefault: true },
  { id: 'selbstverkleidung', name: 'Selbstverkleidung', level: 1, school: 'Illusion', page: 308, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Stunde\n\nDu veränderst dein Aussehen einschließlich Kleidung,\nRüstung, Waffen und anderer Habseligkeiten, bis der Zauber\nendet oder du ihn mit einer Aktion beendest. Du kannst\n30 Zentimeter größer oder kleiner sowie schwerer oder\nleichter erscheinen. Allerdings musst du eine Gestalt mit\nder gleichen Grundanordnung von Gliedmaßen annehmen.\nAbgesehen davon sind die Einzelheiten der Illusion dir\nüberlassen\nEiner genauen körperlichen Untersuchung halten die\nVeränderungen dieser Illusion nicht stand. Wenn du\ndiesen Zauber beispielsweise nutzt, um dir einen Hut\naufzusetzen, durchdringen Gegenstände diesen einfach.\nWill jemand den Hut berühren, so fühlt er dort nichts.\nUm deine Verkleidung als solche zu erkennen, muss\neine Kreatur die Studieren-Aktion ausführen, um dein\nAussehen zu untersuchen, und einen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-SG\nbestehen.\ns-", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'sengender_strahl', name: 'Sengender Strahl', level: 1, school: 'Hervorrufung', page: 308, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu schleuderst drei feurige Strahlen. Du kannst sie auf\nein Ziel oder auf mehrere Ziele in Reichweite schleudern.\nFühre für jeden Strahl einen Fernkampf-Zauberangriff\naus. Bei einem Treffer erleidet das Ziel 2W6    Feuerschaden\npro Strahl.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du einen zusätzlichen\nStrahl erzeugen.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'sengendes', name: 'Sengendes', level: 1, school: 'Hervorrufung', page: 309, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn du\n\nein Ziel mit einer Nahkampfwaffe oder einem waffenlosen\n‚Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: 1 Minute\nWenn du das Ziel triffst, erleidet es zusätzlich IW6 Feuer-\nschaden durch den Angriff. Für die Wirkungsdauer erleidet\ndas Ziel zu Beginn jedes seiner Züge IW6 Feuerschaden\nund führt dann einen Konstitutionsrettungswurf aus.\nScheitert der Wurf, so wirkt der Zauber    weiter.\nerfolgreichen Rettungswurf endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird jeder Schaden um IW6\nerhöht.", classes: ["paladin"], isDefault: true },
  { id: 'shillelagh', name: 'Shillelagh', level: 0, school: 'Transmutation', page: 309, details: "Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (ein Mistelzweig) | Wirkungsdauer: 1 Minute\n\nDas Holz eines Knüppels oder Kampfstabs, den du in der\nHand hältst, wird von der Macht der Natur erfüllt. Für die\nWirkungsdauer kannst du bei Angriffs- und Schadens-\nwürfen von Nahkampfangriffen mit dieser Waffe dein\nAttribut zum Zauberwirken anstatt Stärke verwenden, und\nder Schadenswürfel der Waffe wird zu einem W8. Wenn der\nAngriff     Schaden bewirkt, kann dies Energieschaden oder die\nnormale Schadensart der Waffe sein (nach deiner Wahl).\nDer Zauber endet vorzeitig, wenn du ihn erneut wirkst\noder die Waffe loslässt.\nZaubertrick-Aufwertung: Der Schadenswürfel ändert\nsich, wenn du die 5. (W10), die 1 . (W12) und die 17. (2W6)\nStufe erreichst.", classes: ["druid"], isDefault: true },
  { id: 'sonnenfeuer', name: 'Sonnenfeuer', level: 8, school: 'Hervorrufung', page: 309, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 45 Meter\nKomponenten: V, G, M (ein Stück Sonnenstein)\nWirkungsdauer: Unmittelbar\nEine Kugel mit einem Radius von 18 Metern um einen\nPunkt deiner Wahl in Reichweite wird von gleißendem\nSonnenlicht erfüllt. Jede Kreatur in der Linie führt einen\nKonstitutionsrettungswuraus.    f Scheitert der Wurf, so\nerleidet die Kreatur 12W6 gleißenden Schaden und ist eine\nMinute lang blind. Bei einem erfolgreichen Rettungswurf\nerleidet das Ziel nur halb so viel Schaden.\nEine von diesem Zauber geblendete Kreatur führt\nam Ende jedes ihrer Züge einen weiteren Konstitutions-\nrettungswurf    aus. Bei einem Erfolg endet der Effekt bei ihr.\nDieser Zauber bannt durch beliebige Zauber erschaffene\nDunkelheit im Bereich.", classes: ["cleric"], isDefault: true },
  { id: 'sonnenstrahl', name: 'Sonnenstrahl', level: 6, school: 'Hervorrufung', page: 309, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite:   Selbst\nKomponenten: V, G, M (eine Lupe)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu verschießt einen Sonnenstrahl in einer 1,5 Meter    breiten\nund 18 Meter langen Linie. Jede Kreatur in der Linie führt\neinen Konstitutionsrettungswurf aus. Scheitert der Wurf,\nso erleidet die Kreatur 6W8 gleißenden Schaden und ist\nbis zum Beginn deines nächsten Zugs blind. Bei einem\nerfolgreichen Rettungswurf erleidet das Ziel nur halb so\nviel Schaden.\nBis der Zauber endet, kannst du eine magische Aktion\nausführen, um eine neue gleißende Linie zu erschaffen.\nFür die Wirkungsdauer erstrahlt ein heller Funke über\nDer Haufen     dir. Er spendet in einem Radius von neun Metern helles\nLicht und in einem Radius von weiteren neun Metern\ndämmriges Licht. Beim Licht handelt es sich um\nSonnenlicht", classes: ["cleric","wizard"], isDefault: true },
  { id: 'spaetzuendender_feuerball', name: 'Spätzündender Feuerball', level: 7, school: 'Hervorrufung', page: 309, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (eine Kugel aus Fledermaus-Guano\n\nund Schwefel)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nKAPITEL     7 | ZAUBER         309\nDu verschießt einen gelben Lichtstrahl, der sich an einem\nPunkt deiner Wahl in Reichweite zu einer leuchtenden Perle\nverdichtet und für die Wirkungsdauer dort verweilt. Wenn\nder Zauber endet, explodiert die Perle, und jede Kreatur in\neiner Kugel mit einem Radius von sechs Metern um diesen\nPunkt führt einen Geschicklichkeitsrettungswurf aus.\nScheitert der Wurf, so erleidet die Kreatur Feuerschaden in\nHöhe des gesamten angesammelten Schadens, anderenfalls\ndie Hälfte.\nDer Grundschaden des Zaubers ist 12W6,\nSchaden wird um 1W6 erhöht, wann immer während der\nWirkungsdauer einer deiner Züge endet.\nWenn eine Kreatur während der Wirkungsdauer\ndie leuchtende Perle berührt, führt die Kreatur einen\nGeschicklichkeitsrettungswurf aus. Scheitert der Wurf,\nso endet der Zauber, und die Perle explodiert. Bei einem\nerfolgreichen Rettungswurf   kann die Kreatur die Perle bis\nzu zwölf Meter weit werfen. Gelangt die geworfene Perl\nin den Bereich einer Kreatur oder kollidiert sie mit einem\nfesten Gegenstand, so endet der Zauber, und die Perle\nexplodiert\nWenn die Perle explodiert, beginnen brennbare\nGegenstände im Explosionsbereich, die nicht getragen\noder gehalten werden, zu brennen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 7. wird der Grundschaden um\n1W6 erhöht.", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'spiegelbilder', name: 'Spiegelbilder', level: 2, school: 'Illusion', page: 310, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: 1 Minute\nIn deinem Bereich erscheinen drei illusionäre Duplikate\ndeiner selbst. Für die Wirkungsdauer bewegen sich die\nDuplikate mit dir und imitieren deine Aktionen sowie\ndeine Position, sodass die reale Version unmöglich zu\nerkennen ist.\nWann immer dich eine Kreatur\ndauer des Zaubers mit einem Angriffswurf trifft, würfl\njedes verbleibende Duplikat mit einem IW6.\njeweils mindestens eine 3, wird statt dir das entsprechende\nDuplikat getroffen und dabei zerstört. Die Duplikate\nignorieren alle anderen Schadensquellen und Effekte.\nWenn alle drei Duplikate zerstört wurden, endet der Za\nEine Kreatur ist von diesem Zauber nicht betroffen,\nwenn sie den Zustand Blind hat oder aber über Blindsic\noder Wahrer Blick verfügt.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'spinnenklettern', name: 'Spinnenklettern', level: 2, school: 'Transmutation', page: 302, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (etwas Pech und eine Spinne)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\ngı0   KAPITEL       7 | ZAUBER\nEine bereitwillige Kreatur, die du berührst, erhält für die\nWirkungsdauer die Fähigkeit, sich in alle Richtungen und\nmit freien Händen über senkrechte Ober‘ lächen sowie\nan Decken zu bewegen. Außerdem erhält das Ziel eine\nKletterbewegungsrate in Höhe seiner Bewegungsrate.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf eine weitere\nKreatur zielen\nnd der", classes: ["warlock","wizard"], isDefault: true },
  { id: 'sprachen_verstehen', name: 'Sprachen verstehen', level: 1, school: 'Erkenntnis', page: 310, details: "Zauberer)\nZeitaufwand: Aktion oder Ritual\nReichweite: Selbst\nKomponenten: V, G, M (je eine Prise Ruß und Salz)\nWirkungsdauer: 1 Stunde\nFür die Wirkungsdauer           tehst du die wörtliche\nBedeutung jeder Sprache, die du hörst oder liest.\nAußerdem verstehst du jede Schriftsprache, die du liest,\nsofern du die Oberfläche berührst, auf der die Worte\ngeschrieben stehen.    Eine Seite Text zu lesen dauert etwa\neine Minute. Dieser     Zauber entschlüsselt weder Symbole\nnoch Geheimbotschaften.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'springen', name: 'Springen', level: 1, school: 'Transmutation', page: 310, details: "Zauberer)\nZeitaufwand: Bonusaktion\nReichweite: Berührung\nKomponenten: V, G, M (Hinterbein einer Heuschrecke)\nWirkungsdauer: 1 Minute\nDu berührst eine bereitwillige Kreatur. Für die Wirkungs-\ndauer kann diese Kreaturin jedem ihrer Züge biszu\nneun Meter weit springen, indem sie drei Meter ihrer\nBewegungsrate verbraucht.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.\nwährend der Wirkungs-\ne für\nWürfelst du    SPRÜHENDE FARBEN\nIllusionszauber I. Grades (Barde, Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nuber.\nKomponenten: V, G, M (eine Prise bunter Sand)\nWirkungsdauer: Unmittelbar\nht\nDu entfesselst schillernde bunte Lichter. Jede Kreatur in\neinem von dir ausgehenden Kegel von 4,5 Metern muss\neinen Konstitutionsrettungswurf bestehen, oder sie ist bis\nzum Ende deines nächsten Zugs blind.", classes: ["sorcerer"], isDefault: true },
  { id: 'spruehende_farben', name: 'Sprühende Farben', level: 1, school: 'Illusion', page: 310, details: "Zeitaufwand: 1 Aktion | Reichweite: Siehe Spielerhandbuch | Komponenten: V, G | Wirkungsdauer: Siehe Spielerhandbuch - Zauber aus dem Spielerhandbuch 2024.", classes: ["bard"], isDefault: true },
  { id: 'spurloses_gehen', name: 'Spurloses Gehen', level: 2, school: 'Abwehr', page: 311, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (Asche eines Mistelzweigs) | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nVon dir geht für die Wirkungsdauer eine verhüllende\nAura mit einer Ausströmung von neun Metern aus.\nDu und jede Kreatur deiner Wahl habt in der Aura einen\nBonus von +10 auf Geschicklichkeitswürfe (Heimlichkeit),\nund ihr hinterlasst keine Spuren.", classes: ["druid","ranger"], isDefault: true },
  { id: 'stahlwindschlag', name: 'Stahlwindschlag', level: 5, school: 'Beschwörung', page: 311, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: G, M (eine Nahkampfwaffe im Wert von\n\nmindestens 1 SM)\nWirkungsdauer: Unmittelbar\nDu schwingst die Waffe, die du zum Wirken des\nZaubers verwendet hast, und verschwindest dann,\num zuzuschlagen wie der Wind. Wähle bis zu fünf\nKreaturen in Reichweite aus, die du sehen kannst. Führe\neinen Nahkampf-7 auber:\ngegen jedes Ziel aus.\nBei einem Treffer erleidet ein Ziel 6WIO Energieschaden.\nDann teleportierst du      ich in einen freien Bereich, den\ndu sehen kannst und der im Abstand von bis zu 1,5 Metern\nvon einem der Ziele liegt\n(oder", classes: ["ranger","wizard"], isDefault: true },
  { id: 'stein_formen', name: 'Stein formen', level: 4, school: 'Transmutation', page: 311, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (weicher Lehm) | Wirkungsdauer: Unmittelbar\n\nDu berührst einen steinernen Gegenstand von höchstens\nmittelgroßer     öße oder einen Abschnitt aus Stein,\nder in keiner Abmessung größer als 1,5 Meter sein darf,\nund verformst ihn nach deinen Wünschen. Du könntest\nbeispielsweise eine Waffe, eine Statue oder eine Truhe aus\neinem Felsbrocken formen oder einen kleinen Durchgang\nin einer Mauer schaffen, die höchstens 1,5 Meter dick\nist. Du könntest auch eine Steintür oder ihren Rahmen\nteilweise umformen, um sie zu versiegeln. Der von dir\nerschaffene Gegenstand kann bis zu zwei Scharniere und\neinen Riegel besitzen, feinere mechanische Details sind\njedoch nicht möglich", classes: ["cleric","druid","wizard"], isDefault: true },
  { id: 'steinhaut', name: 'Steinhaut', level: 4, school: 'Transmutation', page: 311, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (Diamantstaub im Wert von\nmindestens 100 GM, den der Zauber verbraucht)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nBis der Zauber endet, ist eine bereitwillige Kreatur, die du\nberührst, gegen Hieb-, Stich- und Wuchtschaden resistent.", classes: ["druid","ranger","sorcerer","wizard"], isDefault: true },
  { id: 'steinwand', name: 'Steinwand', level: 5, school: 'Hervorrufung', page: 311, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter                                                          | | Komponenten: V, G, M (ein Granitwürfel) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nAn einem    Punkt          deiner Wahl   in Reichweite erscheint\neine nichtmagische Wand aus massivem Stein. Sie ist                      |\n15 Zentimeter dick und           besteht aus zehn quadratischen\nPlatten mit drei Metern Kantenlänge. Jede Platte muss\nan eine andere angrenzen. Alternativ kannst du drei\nMeter mal sechs Meter große Platten erschaffen, die nur                  ||\n7,5 Zentimeter dick sind.\nhaffst du die Wand so, dass sie den Bereich einer\nKreatur durchdringt, so wird die Kreatur auf eine Seite\nder Wand (nach deiner Wahl) gestoßen. Wenn eine\nKreatur auf allen Seiten von der Wand umschlossen\nzwischen der Wand und einer anderen soliden\nOberfläche eingeschlossen) wäre, kann diese Kreatur\neinen Geschicklichkeitsrettungswurf  ausführen. Bei einem\nErfolg kann sie ihre Reaktion verwenden, um sich bis zu\nihrer Bewegungsrate zu bewegen, sodass sie nicht länger\neingeschlossen       ist.\nDie Wand kann jede gewünschte Form annehmen,\njedoch nicht denselben Bereich wie eine Kreatur oder\nein Gegenstand einnehmen. Sie muss nicht senkrecht\nsein oder auf festem Untergrund stehen. Allerdings\nmuss sie mit bestehendem Stein verschmelzen und von\nihm getragen werden. Somit kannst du diesen Zauber\nverwenden,\num eine                Schlucht zu überwinden oder eine\nRampe zu erschaffen.\nWenn du eine Brücke von mehr als sechs Metern Länge\nerschaffen willst, musst du die halbe Größe jeder Platte für\nStützpfeiler verbrauchen. Du kannst die Steinwand grob\nformen, um Wehranlagen und dergleichen zu erschaffen.\nDie Wand ist ein Gegenstand aus Stein, der beschädigt\nund somit durchbrochen werden kann. Jede Platte besitzt\neine RK von 15, 30 Trefferpunkte pro 2,5 Zentimetern\nDicke und ist gegen Giftschaden und psychischen Schaden\nimmun. Wenn die Trefferpunkte einer Platte aufO sinken,\nwird sie zerstört, was angrenzende Platten nach Ermessen\ndes SL zum Einsturz bringen könnte.\nKonzentrierst du dich für die gesamte Wirkungsdauer\nauf diesen Zauber, so wird die Wand dauerhaft und kann\nnicht gebannt werden. Anderenfalls verschwindet sie,\nwenn der Zauber endet.\nKAPITEL        | ZAUBER   3", classes: ["druid","sorcerer","wizard"], isDefault: true },
  { id: 'sternenfunke', name: 'Sternenfunke', level: 0, school: 'Hervorrufung', page: 312, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu schleuderst einen Lichtfunken auf eine Kreatur\noder einen Gegenstand in Reichweite. Führe einen\nFernkampf-Zauberangriff      gegen das Ziel aus. Bei einem\nTreffer erleidet das Ziel IW8 gleißenden Schaden, und\nbis zum Ende deines nächsten Zugs spendet es in einem\nRadius von drei Metern dämmriges Licht und kann nicht\nunsichtbar werden.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W8 erhöht, wenn du die 5. (2W8), die 11. (3W8) und di\n17. (4W8) Stufe erreichst.", classes: ["bard","druid"], isDefault: true },
  { id: 'stille', name: 'Stille', level: 2, school: 'Illusion', page: 312, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer kann in einer Kugel mit einem\nRadius von sechs Metern kein Geräusch erzeugt werden,\nund kein Geräusch kann in die Kugel dringen. Die Kugel\nwird an einem Ort deiner Wahl in Reichweite erzeugt.\nAlle Kreaturen und Gegenstände, die sich vollständig in\nder Kugel befinden, sind taub und gegen Schallschaden\nimmun. In der Kugel können keine Zauber mit\nVerbalkomponenten gewirkt werden.", classes: ["bard","cleric","ranger"], isDefault: true },
  { id: 'stinkende_wolke', name: 'Stinkende Wolke', level: 1, school: 'Beschwörung', page: 312, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein faules Ei) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu erschaffst eine Kugel mit einem Radius von sechs\nMetern um einen Punkt in Reichweite, die mit gelbem,\nübelriechendem Gas gefüllt ist. Die Wolke ist komplett\nverschleiert. Sie bleibt für die Wirkungsdauer in der Luft,\n‚oder bis starker Wind (wie solcher durch Windstoß) sie\nauflöst\nJede Kreatur, die ihren Zug in der Kugel beginnt, muss\neinen Konstitutionsrettungswurf bestehen, oder sie ist\nbis zum Ende des aktuellen Zugs vergiftet.\nArt vergiftete Kreatur kann weder eine Aktion noch eine\nBonusaktion ausführen.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'strahl_der_uebelkeit', name: 'Strahl der Übelkeit', level: 1, school: 'Nekromantie', page: 312, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nDu verschießt einen grünlichen Strahl auf eine Kreatur\nin Reichweite. Führe einen Fernkampf-Zauberangriff\ngegen das Ziel aus. Bei einem Treffer erleidet das Ziel 2W8\nGiftschaden und ist bis zum Ende deines nächsten Zugs\nvergiftet.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW8\nerhöht.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'strahlendes_niederstrecken', name: 'Strahlendes Niederstrecken', level: 2, school: 'Transmutation', page: 312, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Nahkampfwaffe oder einem\nwaffenlosen Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDas Ziel des Schlags erleidet zusätzlich 2W6 gleißenden\nSchaden. Bis der Zauber endet, spendet das Ziel in einem\nRadius von 1,5 Metern helles Licht, Angriffswürfe gegen\nes sind im Vorteil, und es kann nicht unsichtbar werden,\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um IW6\nerhöht.", classes: ["paladin"], isDefault: true },
  { id: 'sturm_der_vergeltung', name: 'Sturm Der Vergeltung', level: 9, school: 'Beschwörung', page: 312, details: "Zeitaufwand: Aktion | Reichweite: 1,6 Kilometer | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nFür die Wirkungsdauer bildet sich um einen Punkt in\nReichweite eine brodelnde Sturmwolke und breitet sich in\neinem Radius von 90 Metern aus. Jede Kreatur unter der\nWolke muss einen Konstitutionsrettungswurf bestehen,\n‚oder sie erleidet 2W6 Schallschaden und ist für die\nWirkungsdauer taub.\nZu Beginn jedes deiner folgenden Züge bringt die\nSturmwolke andere Effekte hervor wie unten ausgeführt.\n‚Runde 2: Es fällt Säureregen. Alle Kreaturen und\nEine auf diese   Gegenstände unter der Wolke erleiden 4W6 Säureschaden.\nRunde 3: Du rufst sechs Blitze aus der Wolke hervor,\ndie sechs verschiedene Kreaturen oder Gegenstände\ndarunter treffen. Die Kreatur muss einen Geschicklich-\nkeitsrettungswurf ausführen. Scheitert der Wurf, so erleidet\nsie 10W6 Blitzschaden, anderenfalls die Hälfte.\nRunde 4: Hagelkörner prasseln herab. Jede Kreatur\nunter der Wolke erleidet 2W6 Wuchtschaden.\nRunden 5-10: Durch den Bereich unter der Wolke\npeitschen Windstöße und Eisregen. Jede Kreatur im\nBereich erleidet IW6 Kälteschaden. Bis der Zauber endet,\nist der Bereich schwieriges Gelände sowie komplett\nverschleiert, Fernkampfwaffenangriffe sind darin nicht\nmöglich, und starke Stürme fegen hindurch.", classes: ["druid"], isDefault: true },
  { id: 'symbol', name: 'Symbol', level: 7, school: 'Abwehr', page: 313, details: "Zeitaufwand: 1 Minute | Reichweite: Berührung | Komponenten: V, G, M (Diamantpulver im Wert von\n\nmindestens 1.000 GM, das der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt oder die Glyphe\nausgelöst wird\nDu zeichnest eine schädliche Glyphe entweder auf eine\nOberfläche (wie den Fußboden oder eine Wand) oder\nin einen Gegenstand (wie ein Buch oder eine Truhe),\nder geschlossen werden kann. Die           Glyphe kann höchstens\nin einem Radius von 1,5 Metern wirken. Wählst du einen\nGegenstand aus, so muss dieser an seinem Standort bleiben.\nWenn er um mehr als drei Meter von der Stelle entfernt\nwird, an der du den Zauber gewirkt hast, wird die Glyphe\nzerstört, und der Zauber endet, ohne ausgelöst zu werden.\nDie Glyphe ist kaum wahrnehmbar. Es ist ein\nerfolgreicher Weisheitswurf (Wahrnehmung) gegen\ndeinen Zauberrettungswurf-SG erforderlich, um sie zu\nbemerken.\nWenn du die Glyphe          zeichnest, bestimmst du ihren\nAuslöser und entscheidest,  welchen Effekt das Symbol\nträgt: Betäubung, Furcht, Schlaf, Schmerz, Tod oder\nZwietracht.     Die Effekte sind unten erläutert.\nAuslöser bestimmen: Wenn du den Zauber\nbestimmst du einen Auslöser für die Glyphe. Glyphen auf\nOberflächen werden meist dadurch ausgelöst, dass jemand\nsie berührt oder betritt, einen Gegenstand bewegt, der die\nGlyphe verdeckt, oder einen Mindestabstand zur Glyphe\nunterschreitet. Glyphen in Gegenständen werden meist\ndadurch ausgelöst, dass jemand den Gegenstand öffnet\noder die      Glyphe sieht.\nDu kannst den Auslöser        verfeinern, sodass die G!\nnur von bestimmten Kreaturentypen ausgelöst wird\n(beispielsweise könnte die Glyphe nur auf Aberrationen\nwirken). Du kannst auch Bedingungen festlegen, unter\ndenen die Glyphe nicht ausgelöst wird, beispi\nwenn ein bestimmtes Kennwort ausgesprochen wird.\nSobald die Glyphe ausgelöst wurde, beginnt sie zu\nleuchten und erfüllt eine Kugel mit einem Radius von\n18 Metern zehn Minuten lang mit dämmrigem Licht.\nDanach endet der Zauber. Jede Kreatur, die sich beim\nAktivieren der Glyphe in der Kugel befindet, diese in\nihrem Zug erstmals betritt oder ihren Zug\nwird zum Ziel des vorher festgelegten Effekts. Eine\nKreatur kann nur einmal pro Zug zum Ziel werden\nBetäubung: Jedes Ziel muss einen Weisheitsrettungswurf\nbestehen, oder es ist eine Minute lang betäubt.\nFurcht: Jedes Ziel muss einen Weisheitsrettungswurf\nbestehen, oder es ist eine Minute lang verängstigt.\nEin verängstigtes Ziel muss sich in jedem seiner Züge um\nmindestens neun Meter von der Glyphe entfernen, sofern\ndies möglich ist.\nSchlaf: Jedes Ziel muss einen Weisheitsrettungswurf\nbestehen, oder es ist zehn Minuten lang bewusstlos.\nEine Kreatur erwacht, wenn sie Schaden erleidet oder\njemand eine Aktion ausführt, um sie wachzurütteln.\nSchmerz: Jedes Ziel muss einen Konstitutionsrettungswurf\nbestehen, oder es ist eine Minute lang kampfunfähig.\nTod: Jedes Ziel führt einen Konstitutionsrettungswurf\naus. Scheitert der Wurf, so erleidet das Ziel 0W10\nnekrotischen Schaden, anderenfalls die Hälfte\nZwietracht: Jedes Ziel führt einen Weisheitsrettungswurf\naus. Scheitert der Wurf, so streitet sich das Ziel eine\nMinute lang mit anderen Kreaturen. Während dieser\nZeit ist es nicht zu sinnvollen Gesprächen in der Lage\nund bei Angriffs- sowie   Attributswürfen im Nachteil.", classes: ["cleric"], isDefault: true },
  { id: 'synaptisches_rauschen', name: 'Synaptisches Rauschen', level: 5, school: 'Verzauberung', page: 313, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nDu lässt psychische Energie    an einem Punkt in Reichweite\nexplodieren. Jede Kreaturin einer Kugel mit einem\nRadius von sechs Metern um diesen Punkt führt einen\nIntelligenzrettungswurf aus. Scheitert der Wurf, so erleidet\nsie 8W6 psychischen Schaden, anderenfalls die Hälfte.\nScheitert der Wurf, so sind außerdem die Gedanken des\nZiels eine Minute lang verwirrt. Während dieser Dauer\nkst,         zieht es IW6 von all seinen Angriffs- und Attributswürfen\nsowie von Konstitutionsrettungswürfen ab, die es ausführt,\num seine Konzentration aufrechtzuerhalten. Das Ziel führt\nam Ende jedes seiner Züge einen Intelligenzrettungswurf\naus. Bei einem Erfolg endet der Effekt.", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'tageslicht', name: 'Tageslicht', level: 3, school: 'Hervorrufung', page: 313, details: "Waldläufer, Zauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V, G\nWirkungsdauer: 1 Stunde\nFür die Wirkungsdauer breitet sich Sonnenlicht von\neinem Punkt in Reichweite zu einer Kugel mit einem\nRadius von 18 Metern aus. Beim Bereich des Sonnenlichts\nhandelt es sich um helles Licht. Er spendet im Radius von\ndarin beendet,   weiteren 18 Metern dämmriges Licht.\nAlternativ kannst du den Zauber auf einen Gegenstand\nwirken, der nicht getragen oder gehalten wird. In diesem\nFall erfüllt das Sonnenlicht eine Ausströmung von\n18 Metern um den Gegenstand. Wird der Gegenstand\nmit etwas Undurchsichtigem wie einer Schüssel oder\neinem Helm bedeckt, so wird das Sonnenlicht blockiert.\nKAPITEL\n7 |                ZAUBER   313\nEin ELFENKLERIKER WIRKT DEN\nZavBeR TAsesLichT, um Das Licht\nDER MoRGENOÄMMERUNG AN EINEN\nVAMPIRHOF ZU BRINGEN\nWenn sich der Wirkungsbereich dieses Zaubers mit\neinem Bereich von Dunkelheit überschneidet, der durch\neinen Zauber des höchstens 3. Grades erzeugt wurde,\nso wird der andere Zauber gebannt.", classes: ["cleric","paladin","ranger","sorcerer"], isDefault: true },
  { id: 'tanzende_lichter', name: 'Tanzende Lichter', level: 0, school: 'Illusion', page: 314, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (etwas Phosphor) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu kannst bis zu vier Lichter in Fackelgröße in Reichweite\nerzeugen und als Fackeln, Laternen oder Leuchtkugeln\nerscheinen lassen, die für die Wirkungsdauer in der Luft\nschweben. Alternativ kannst du die vier Lichter zu einer\nleuchtenden, entfernt humanoiden Gestalt mittlerer Größe\nkombinieren. Unabhängig von der Form spendet jedes\nLicht dämmriges Licht in einem Radius von drei Metern\nAls Bonusaktion kannst du die Lichter bis zu 18 Meter\nweit in einen Bereich in Reichweite bewegen. Jedes Licht\nmuss sich im Abstand von bis zu sechs Metern von einem\nanderen durch diesen Zauber erzeugten Licht befinden.\nWenn ein Licht die Reichweite des Zaubers verlässt,\nerlischt es.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'taschenspielerei', name: 'Taschenspielerei', level: 0, school: 'Transmutation', page: 314, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 3 Meter\nKomponenten: V, G\nWirkungsdauer: Bis zu 1 Stunde\nDu erzeugst einen magischen Effekt in Reichweite.\nWähle den Effekt aus den Optionen unten aus. Wenn du\ndiesen Zauber mehrmals wirkst, können bis zu drei der\nlangfristigen Effekte gleic      ig aktiv sein.\nSensorischer Effekt: Du erzeugst einen unmittelbaren,\nharmlosen sensorischen Effekt, beispielsweise einen\nFunkenregen, einen Windstoß, eine leise Melodie oder\neinen merkwürdigen Geruch.\nFeuerspiel: Du entzündest oder löschst unmittelbar eine\nKerze, eine Fackel oder ein kleines Lagerfeuer.\nSauber oder schmutzig: Du kannst unmittelbar\neinen Gegenstand, der nicht größer als ein Würfel mit\n30 Zentimetern Metern Kantenlänge ist, säubern oder\nverschmutzen.\nEinfache Sinneswahrnehmung: Du kannst unbelebtes\nMaterial, das nicht größer als ein Würfel mit 30 Zentimetern\nMetern Kantenlänge ist, abkühlen, erhitzen oder würzen.\nDies hält eine Stunde lang an.\nMagisches Zeichen: Du lässt eine Stunde lang einen\nFarbfleck, ein Mal oder ein Symbol auf einem Gegenstand\noder einer Oberfläche erscheinen\nEinfache Schöpfung: Du erzeugst ein nichtmagisches\nSchmuckstück oder ein illusionäres Bild, das in deine\nHand passt. Es bleibt bis zum Ende deines nächsten\nZugs bestehen. Diese Schöpfung kann keinen Schaden\nbewirken und hat keinen Geldwert.", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'tashas_brodelnder_kessel', name: 'Tashas Brodelnder Kessel', level: 6, school: 'Beschwörung', page: 315, details: "Zeitaufwand: Aktion | Reichweite: 1,5 Meter | Komponenten: V, G, M (eine vergoldete Schöpfkelle im\n\nWert von mindestens 500 GM)\nWirkungsdauer: 10 Minuten\nDu beschwörst einen klauenfüßigen Kessel, der mit einer\nblubbernden Flüssigkeit gefüllt ist. Der Kessel erscheint in\neinem freien Bereich auf dem Boden im Abstand von bis\nzu 1,5 Metern von dir und bleibt für die Wirkungsdauer\nbestehen. Der Kessel kann nicht bewegt werden, und er\nverschwindet mitsamt seinem Inhalt, wenn der Zauber\nendet.\nDie Flüssigkeit im Kessel hat die Eigenschaften eines\ngewöhnlichen oder eines ungewöhnlichen Tranks\ndeiner Wahl (beispielsweise die von einem Heiltrank).\nAls Bonusaktion kannst du - oder ein Verbündeter\nin den Kessel greifen und einen Trank dieser Art\nherausholen. Der Trank ist in einer Phiole enthalten,\ndie verschwindet, wenn der Trank konsumiert wurde\nDie LEGENDÄRE Hexe Tasın WIRKT IHREN ZAUBER\nTasnas BRODELNDER KesseL, UM EINEN MAGISCHEN\nTRANK HERZUSTELLEN.\nDer Kessel kann eine Anzahl dieser Tränke in Höhe deines\nZauberwirken-Attributsmodifikators (mindestens 1)\nerzeugen. Wenn der letzte dieser Tränke aus dem Kessel\ngeholt wurde, verschwindet der Kessel, und der Zauber\nendet.\nTränke, die aus dem Kessel geholt, aber nicht\nkonsumiert wurden, verschwinden, wenn du diesen\nZauber erneut wirkst", classes: ["warlock","wizard"], isDefault: true },
  { id: 'tashas_fuerchterlicher_lachanfall', name: 'Tashas Fürchterlicher Lachanfall', level: 1, school: 'Verzauberung', page: 315, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Torte und eine Feder) | Wirkungsdauer: Konzentration, bis zu ] Minute\n\nEine Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, führt einen Weisheitsrettungswurf  aus. Scheitert\nder Wurf, so hat sie für die Wirkungsdauer die Zustände\nLiegend sowie Kampfunfähig. Während dieser          Dauer\nlacht sie unkontrollierbar, sofern   sie lachen kann, und\nkann den Zustand Liegend bei sich nicht beenden\nAm Ende jedes ihrer Züge und jedes Mal, wenn sie\nSchaden erleidet, führt die Kreatur einen weiteren\nWeisheitsrettungswurf aus. Dabei ist sie im Vorteil,\nwenn der Rettungswurf durch Schaden ausgelöst wurde.\nBei einem erfolgreichen Rettungswurf endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'telekinese', name: 'Telekinese', level: 5, school: 'Transmutation', page: 316, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erhältst die Fähigkeit, Kreaturen oder Gegenstände mit\ndeinen Gedanken zu bewegen oder zu manipulieren. Wenn\ndu den Zauber wirkst - und als magische Aktion in deinen\nfolgenden Zügen, ehe der Zauber endet -, kannst du deinen\nWillen auf ein Ziel (Kreatur oder Gegenstand) in Reichweite\nrichten, das du sehen kannst, und den entsprechenden\nEffekt auslösen. Du kannst in jeder Runde dasselbe Ziel\nbeeinflussen oder ein neues auswählen. Wenn du das Ziel\nwechselst, ist das vorige nicht mehr vom Zauber betroffen.\nKreatur: Du kannst versuchen, eine Kreatur von\nhöchstens riesiger Größe zu bewegen. Das Ziel muss einen\nStärkerettungswurf bestehen, oder du bewegst es um bis\nzu neun Meter in eine beliebige Richtung in Reichweite\ndes    Zaubers. Die Kreatur ist bis zum Ende deines\nZugs festgesetzt, und wenn du sie     in die Luft hebst,\nschwebt sie und verbleibt dort. Am Ende deines nächsten\nZugs fällt sie herunter, sofern du diese Option nicht erneut\nauf sie anwendest und ihr Rettungswurf scheitert.\nGegenstand: Du kannst versuchen, einen Gegenstand\nvon höchstens riesiger Größe zu bewegen. Wird der\nGegenstand weder getragen noch gehalten, so bewegst\ndu ihn automatisch um bis zu neun Meter in eine beliebige\nRichtung in Reichweite des Zaubers.\nWenn der Gegenstand von einer Kreatur getragen oder\ngehalten wird, muss diese Kreatur einen Stärkerettungs-\nwurf bestehen, oder du entwindest ihr den Gegenstand\nund bewegst ihn um bis zu neun Meter in eine beliebige\nRichtung in Reichweite des Zaubers.\nDu kannst mit deinem telekinetischen Griff Gegenstände\npräzise steuern, beispielsweise ein einfaches Werkzeug\nverwenden, eine Tür oder einen Behälter öffnen, einen\nGegenstand aus einem offenen Behälter holen, einen\nGegenstand in einem offenen Behälter verstauen oder\nden Inhalt einer Phiole ausgießen.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'teleportieren', name: 'Teleportieren', level: 7, school: 'Beschwörung', page: 255, details: "Zeitaufwand: Aktion | Reichweite: 3 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDieser Zauber transportiert dich und bis zu acht\nbereitwillige Kreaturen (oder aber einen Gegenstand) in\nReichweite, die du sehen kannst, sofort zu einem von dir\nausge‘     ten Ort. Ein Gegenstand muss von höchstens\ngroßer Größe sein und darf nicht von einer Kreatur\ngehalten oder getragen werden, die nicht bereitwillig ist.\nDer Zielort muss dir bekannt sein und sich auf derselben\nExistenzebene wie du befinden. Deine Vertrautheit mit\ndem Zielort bestimmt, ob du erfolgreich dort eintriffst.\nDer SL würfelt mit [W100 und konsultiert die Tabelle\n„Ergebnis der Teleportation“ sowie die entsprechenden\nErläuterungen.\nnächsten       ERGEBNIS         DER TELEPORTATION\n‚Abseits\nMissge-      Ähnliches     des       Am\nVertrautheit                  schick    Gebiet     Zielorts Zielort\nDauerhafter     Kreis            -         -              -   1-100\nBezugsgegenstand                 ®         n          -..1-100\nSehr vertraut                  1-5       6-13       14-24     25-100\nMehrfach   gesehen             1-33     34-43      44-53      54-100\nEinmal gesehen oder           1-43      44-53       54-73     74-100\nBeschreibung erhalten                                                  .\nFalscher Zielort              1-50      51-100        -          -\nVertrautheit: Hier werden die Bedeutungen der Begriffe\nin der Spalte „Vertrautheit“ der Tabelle erläute:\n+ Mit       „dauerhafter Kreis“     ist ein dauerhafter Kreis\nder Teleportation gemeint, dessen Siegelsequenz dir\nbekannt ist,\n+ „Bezugsgegenstand“ bedeutet, dass du einen Gegenstand\nbesitzt, der innerhalb der letzten sechs Monate vom\ngewünschten Zielort genommen wurde, beispielsweise\nein Buch aus der Bibliothek eines Magiers.\n+     „Sehr vertraut“ beschreibt einen Ort, den du oft\naufgesucht oder genau studiert hast oder den du beim\nWirken des Zaubers sehen kannst.\n+ „Mehrfach gesehen“ bezeichnet einen Ort, den du mehr\nals einmal gesehen hast, mit dem du jedoch nicht sehr\nvertraut bist.\n+ „Einmal gesehen oder Beschreibung erhalten“ beschreibt\neinen Ort, den du einmal gesehen hast, wahrscheinlich\ndurch Magie, oder der dir beschrieben wurde, vielleicht\nanhand einer Karte.\n+ „Falscher Zielort“ bedeutet, dass ein Ort nicht existiert.\nVielleicht hast du versucht, das Heiligtum eines\nGegners magisch auszuspähen, konntest jedoch nur\neine Illusion sehen. Oder du versuchst, dich ein einen\nOrt zu teleportieren, der nicht mehr existiert.\nEine Rore MAGieRIN von THAv BEFIENL\nSKELETTDIENERN, SCHÄTZE AUF TENSER:\nSCHEIBE ZU HÄUFEN.\nMissgeschick: Die unberechenbare Magie des Zaubers\nführt zu einer holprigen Reise. Jede teleportierte Kreatur\n(oder der Zielgegenstand) erleidet 3W10 Energieschaden.\nZudem würfelt der SL anhand der Tabelle, um zu\nbestimmen, wo ihr landet. Es kann zu mehreren\nUnglücken kommen, die jeweils Schaden bewirken.\nÄhnliches Gebiet: Du    erscheinst mit deiner Gruppe (oder\ndem Gegenstand) in einem anderen Gebiet, das dem Zielort\nvisuell oder thematisch ähnlich ist. Du erscheinst am\nnächstgelegenen ähnlichen Ort. Wenn du beispielsweise\nin dein Labor teleportieren wolltest, könntest du in das\nLabor einer anderen Person in der gleichen Stadt gelangen.\nAbseits des Zielorts: Du erscheinst mit deiner Gruppe\n(oder dem Gegenstand) in 2W12 mal 1,6 Kilometern\nabseits des Zielorts. Würfle mit IW8, um die Richtung zu\nbestimmen: 1: Osten, 2: Südosten, 3: Süden, 4: Südwesten,\n5: Westen, 6: Nordwesten, 7: Norden, 8: Nordosten.\nAm Zielort: Du erscheinst mit deiner Gruppe (oder dem\nGegenstand) dort, wo du hinwolltest.", classes: ["bard","sorcerer"], isDefault: true },
  { id: 'thaumaturgie', name: 'Thaumaturgie', level: 0, school: 'Transmutation', page: 317, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Bis zu 1 Minute\n\nDu manifestierst in Reichweite ein kleines Wunder.\nDu bewirkst in Reichweite einen der Effekte unten.\nWenn du diesen Zauber mehrmals wirkst, können bis zu drei\nseiner einminütigen Effekte gleichzeitig wirken. Du kannst\neinen solchen Effekt verwerfen (keine Aktion erforderlich).\nBeben: Du bewirkst ein harmloses Erdbeben, das eine\nMinute lang andauert.\nDröhnende Stimme: Deine Stimme ertönt eine Minute lang\nbis zu dreimal so laut wie sonst. Für die Wirkungsdauer bist\ndu bei Charismawürfen (Einschüchtern) im Vorteil.\nKAPITEL     7   ZAUBER\n(<}\nFeuerspiel: Du  lässt eine Minute lang Flammen auflo\nstärker oder schwächer leuchten oder ihre Farbe ändern\nPhantomgeräusch:        Du erzeugst ein unmittelbare\nGeräusch, das von einem Punkt deiner Wahl in Reichweite\nausgeht, beispielsweise Donnergrollen, Rabenkrächzen\noder bedrohliches Flüstern.\nUnsichtbare Hand: Du lässt unmittelbar eine unver-\nschlossene Tür oder ein unverschlossenes Fenster\nhlagen.\n: Du veränderst für eine Minute das\nAussehen deiner Augen.", classes: ["cleric"], isDefault: true },
  { id: 'tier_beherrschen', name: 'Tier beherrschen', level: 4, school: 'Verzauberung', page: 318, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nEin Tier in Reichweite, das du sehen kannst, muss\neinen Weisheitsrettungswurf bestehen, oder es ist für\ndie Wirkungsdauer bezaubert.       Wenn du oder deine\nVerbündeten gegen       das Ziel kämpfen, ist es beim\nRettungswurf\nim Vorteil. Wann immer das\nerleidet, wiederholt es den Rettungswurf. Bei einem Erfolg\n‚endet der Zauber bei ihm.\nDu verfügst über eine telepathische Verbindung mit\ndem bezauberten Ziel, solange ihr euch auf derselben\nExistenzebene befindet. Diese Verbindung kannst du in\ndeinem Zug nutzen, um dem Ziel Befehle zu erteilen (keine\nAktion erforderlich), beispielsweise „Greife diese Kreatur\nan“, „Laufe dorthin“ oder „Hole diesen Gegenstand“.\nDas Ziel gehorcht in seinem Zug, so gut es kann. Wenn\nes den Befehl ausgeführt hat und keine weiteren\nAnweisungen von dir erhält, verhält es sich nach seinen\nWünschen und versucht vor allem, sich zu schützen.\nDu kannst dem Ziel befehlen, eine Reaktion auszuführen,\nmusst dazu allerdings selbst eine Reaktion ausführen.\nVerwenden von Zauberplätzen höheren Grades:\nDeine Konzentration kann länger andauern: be\nZauberplatz des 5. Grades bis zu zehn Minuten, bei ein\nZauberplatz des 6. Grades bis zu einer Stunde und bei\neinem Zauberplatz ab dem 7. Grad bis zu acht Stunden.", classes: ["ranger","sorcerer"], isDefault: true },
  { id: 'tier_herbeirufen', name: 'Tier Herbeirufen', level: 2, school: 'Beschwörung', page: 318, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (eine Feder, ein Fellbüschel und\n\nFischschwanz in einer vergoldeten Eichel im Wert von\nmindestens 200 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen Tiergeist herbei. Er erscheint in einem\nBereich in Reichweite, den du sehen kannst, und verwendet\nden Wertekasten eines Tiergeists. Wenn du den Zauber\nwirkst, wähle eine der folgenden Umgebungen aus: Land,\n318   KAPITEL     7 | ZAUBER\ndern,\nTIERGEIST\nRK 11 + Zaubergrad\nTP 20 (nur Luft) oder 30 (nur Land und Wasser) + 5 für jeden\nZaubergrad ab dem 3\nBewegungsrate 9 m, Klettern 9 m (nur Land), Fliegen 18 m\n(nur Luft), Schwimmen 9 m (nur Wasser)\nStÄ   18   +4   +4      Ges    11   +0   +0     Kon   16       +3    +3\nInt   4    -3   -3      Wei    14   +2   +2     CHA   5        -3    -3\nSinne Dunkelsicht 18 m, Passive Wahrnehmung                12\nSprachen Versteht die Sprachen, die du sprichst\nHG - (EP 0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nRudeltaktik (nur Land und Wasser): Der Geist ist beim\nAngriffswurf gegen eine Kreatur im Vorteil, wenn sich\nmindestens einer seiner Verbündeten, der nicht kampfunfähig\nist, im Abstand von bis zu 1,5 Metern von der Kreatur befindet\nVorbeifliegen (nur Luft): Der Geist provoziert keine\nGelegenheitsangriffe, wenn er die Reichweite eines\nZiel   Schaden   Gegners verlässt.\nWasser atmen (nur Wasser): Der Geist kann nur unter\nWasser atmen\nAKTIONEN              zm.                      MT\nMehrfachangriff: Der Geist führt eine Anzahl von Zerfetzen-\nAngriffen aus, die der         Hälfte des Zaubergrads entspricht\n(abgerundet).\nZerfetzen: Nahkampfangriffswurf: Bonus in Höhe deines\nAngriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: 1W8+4 + Zaubergrad-Stichschaden.\nLuft oder Wasser. Die Kr ur icht aus wie ein Tier, das in\ndieser Umgebung zu Hause ist, wodurch einige Details im\nWertekasten bestimmt werden. Die Kreatur verschwindet,\n\'refferpunkte auf O sinken oder der Zauber\nem\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert und\nist direkt nach dir am Zug. Sie gehorcht deinen mündlichen\nBefehlen (keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so führt sie die Ausweichaktion aus und\nnutzt ihre Bewegung, um Gefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades:                        vende\nden Zauberplatzgrad als Zaubergrad im Wertekasten.\nein", classes: ["druid","ranger"], isDefault: true },
  { id: 'tierbote', name: 'Tierbote', level: 2, school: 'Verzauberung', page: 319, details: "freien\nZeitaufwand: Aktion oder Ritual\nReichweite: 9 Meter\nKomponenten: V, G, M (ein Happen Nahrung)\nWirkungsdauer:    24 Stunden\nEin winziges Tier deiner Wahl in Reichweite, das du sehen\nkannst, muss einen Charismarettungswurf bestehen.\nScheitert der Wurf, so muss das Ziel versuchen, in deinem\nNamen eine Botschaft zu überbringen (dies gelingt dem Ziel\nautomatisch, sofern sein Herausforderungsgrad nicht gleich\nnull ist). Bestimme einen Ort, an dem du schon einmal warst,\nund einen Empfänger, der einer allgemeinen Beschreibung\nwie „eine Person in Stadtwachenuniform“ oder „ein\nrothaariger Zwerg mit spitzem Hut“ entspricht. Dann\nkommunizierst du eine Botschaft mit bis zu 25 Worten.\nDas Tier reist für die Wirkungsdauer in Richtung Zielort,\nwobei es in 24 Stunden etwa 40 Kilometer zurücklegt\noder 80 Kilometer, wenn es fliegen kann.\nAm Zielort übermittelt das Tier der Kreatur, die du\nbeschrieben hast, deine Botschaft und imitiert dabei deine\nArt der Kommunikation.        eicht das Tier während der\nWirkungsdauer sein Ziel nicht, so geht die Botschaft\nverloren, und das Tier kehrt an den Ort zurück, an dem\ndu den Zauber gewirkt hast.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird die Wirkungsdauer des\nZaubers um 48 Stunden erhöht,", classes: ["druid","ranger"], isDefault: true },
  { id: 'tiere_beschwoeren', name: 'Tiere Beschwören', level: 3, school: 'Beschwörung', page: 319, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst Naturgeister. Diese nehmen die Form\neines großen Rudels geisterhafter, immaterieller Tiere\nin einem freien Bereich in Reichweite an, den du sehen\nkannst. Das Rudel bleibt für die Wirkungsdauer bestehen.\nDu wählst die Tierform der Geister aus, beispielsweise\nWölfe, Schlangen oder Vögel.\nDu bist bei Stärkerettungswürfen im Vorteil, solange\ndu dich im Abstand von bis zu 1,5 Metern vom Rudel\nbefindest. Wenn du dich in deinem Zug bewegst, kannst\ndu auch das Rudel um bis zu neun Meter in einen fr en\nBereich bewegen, den du sehen kannst.\nWann immer das Rudel sich einer Kreatur, die du schen\nkannst, auf höchstens drei Meter nähert, und wann\nimmer eine Kreatur, die du sehen kannst, einen Bereich\nim Abstand von bis zu drei Metern vom Rudel betritt oder\nihren Zug dort beendet, kannst du die Kreatur zu einem\nGeschicklichkeitsrettungswurf zwingen. Scheitert der\nWurf, so erleidet die Kreatur 3W10 Hiebschaden. Eine\nKreatur kann diesen Rettungswurf nur einmal pro Zug\nausführen\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW10\nerhöht", classes: ["druid","ranger"], isDefault: true },
  { id: 'tiere_oder_pflanzen', name: 'Tiere oder Pflanzen', level: 2, school: 'Erkenntnis', page: 319, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (etwas Fell von einem Bluthund) | Wirkungsdauer: Unmittelbar\n\nBeschreibe oder nenne eine bestimmte Art von Tier,\nPflanzenkreatur oder nichtmagischer Pflanze. Du erfährst,\nin welcher Entfernung und Richtung im Abstand von bi\nzu acht Kilometern sich die nächste Kreatur dieser Art\nbefindet, sofern vorhanden.", classes: ["bard","druid"], isDefault: true },
  { id: 'tierform', name: 'Tierform', level: 8, school: 'Transmutation', page: 319, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: 24 Stunden\n\nWähle eine beliebige Anzahl bereitwilliger Kreaturen in\nReichweite aus, die du sehen kannst. Jedes Ziel verwandelt\nsich in ein Tier deiner Wahl von höchstens großer Größe mit\neinem Herausforderungsgrad von höchstens 4. Du kannst\nfür jedes Ziel eine andere Gestalt bestimmen. In deinen\nfolgenden Zügen kannst du eine magische Aktion ausführen,\num die Ziele erneut zu verwandeln.\nDie Spielwerte eines Ziels werden durch die Werte des\njeweiligen Tieres ersetzt. Das Ziel behält jedoch seinen\nKreaturentyp, seine Trefferpunkte sowie Trefferpunkte-\nwürfel, seine Gesinnung, seine Kommunikationsfähigkeit\nsowie seine Werte für Intelligenz, Weisheit und Charisma\nbei. Die Aktionen des Ziels sind durch die Anatomie di\nTiergestalt begrenzt. Das Ziel kann keine Zauber wirken\nSeine Ausrüstung verschmilzt mit der neuen Gestalt,\nund das Ziel kann seine Ausrüstung in dieser Gestalt nicht\nverwenden.\nDas Ziel erhält eine Anzahl von temporären Treffer\npunkten, die der Anzahl von Trefferpunkten der ersten\nTiergestalt entspricht, in die es sich verwandelt. Wenn\nnach dem Ende der Verwandlung von diesen temporären\nTrefferpunkten noch welche übri;    sind, verschwinden sie\nDie Verwandlung bleibt bei jedem Ziel bestehen, bis der\nZauber endet oder bis es die Tiergestalt als Bonusaktion\naufgibt", classes: ["druid"], isDefault: true },
  { id: 'tierfreundschaft', name: 'Tierfreundschaft', level: 1, school: 'Verzauberung', page: 319, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Happen Nahrung) | Wirkungsdauer: 24 Stunden\n\nZiele auf ein Tier in Reichweite, das du sehen kannst.\nDas Ziel muss einen Weisheitsrettungswurf bestehen,\noder e: st für die Wirkungsdauer bezaubert. Wenn du\noder einer deiner Verbündeten dem Ziel Schaden zufügt,\nendet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf ein weiteres\nTier zielen\nKAPITEL     7 | ZAUBER     319", classes: ["bard","druid","ranger"], isDefault: true },
  { id: 'tiersinn', name: 'Tiersinn', level: 2, school: 'Erkenntnis', page: 320, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: Berührung | Komponenten: S | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu berührst ein bereitwilliges Tier. Für die Wirkungs-\ndauer kannst du nicht nur mit deinen eigenen Sinnen\nwahrnehmen, sondern auch mit denen des Tieres. Dabei\nkannst du auch alle Spezialsinne nutzen, die das Tier\nmöglicherweise hat.\ndi", classes: ["druid","ranger"], isDefault: true },
  { id: 'todeskreis', name: 'Todeskreis', level: 6, school: 'Nekromantie', page: 320, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (Pulver einer zerstoßenen\n\nschwarzen Perle im Wert von mindestens 500 GM)\nWirkungsdauer: Unmittelbar\nVon einem Punkt deiner Wahl in Reichweite breitet sich\nnegative Energie zu einer Kugel mit einem Radius von\n18 Metern aus. Jede Kreaturin diesem Bereich führt\neinen Konstitutionsrettungswurf   aus. Scheitert der Wurf,\nso erleidet sie 8W8 nekrotischen Schaden, anderenfalls\ndie Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 6. wird der Schaden um 2W8\nerhöht.", classes: ["warlock","sorcerer","wizard"], isDefault: true },
  { id: 'todesschutz', name: 'Todesschutz', level: 4, school: 'Abwehr', page: 320, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: 8 Stunden\n\nDu berührst eine Kreatur und verleihst ihr einen gewissen\nSchutz vor dem Tod. Wenn die Trefferpunkte des Ziels\nwährend der Wirkungsdauer erstmals auf O sinken würden\nsinken sie stattdessen auf 1 Trefferpunkt, und der Zau\nendet.\nErleidet das Ziel während der Wirkungsdauer einen\nEffekt, der es sofort töten würde, ohne Schaden zu\nbewirken, so ist das Ziel nicht von diesem Effekt betroffen,\nund der Zauber endet.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'todeswolke', name: 'Todeswolke', level: 5, school: 'Beschwörung', page: 320, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erschaffst eine Kugel aus gelbgrünem Nebel mit einem\nRadius von sechs Metern um einen Punkt in Reichweite.\nDer Nebel bleibt für die Wirkungsdauer bestehen, oder\nbis starker Wind (wie solcher durch Windstoß) ihn auflöst,\nwodurch der Zauber endet.     Der Bereich der Kugel ist\nkomplett verschleiert.\nJede Kreatur in der Kugel führt einen Konstitutions-\nrettungswurf aus. Scheitert der Wurf, so erleidet sie 5W8\nGiftschaden,    anderenfalls die Hälfte. Eine Kreatur muss den\nKonstitutionsrettungswur\nauch\nf dann ausführen, wenn die\nKugel sich in ihren Bereich bewegt, wenn die Kreatur die\nKugel betritt oder wenn sie ihren Zug darin beendet. Eine\nKreatur kann diesen Rettungswurf nur einmal pro Zug\nausführen.\nZu Beginn jedes deiner Züge bewegt sich die Kugel um\nMeter von dir weg.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 5. wird der Schaden um IW8\nerhöht.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'toedliches_phantom', name: 'Tödliches Phantom', level: 4, school: 'Illusion', page: 320, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu zapfst die Alpträume einer Kreatur in Reichweite an,\ndie du sehen kannst, und erschaffst eine Illusion ihrer\ntiefsten Ängste, die nur für diese Kreatur sichtbar ist.\nDas Ziel führt einen Weisheitsrettungswurf aus. Scheitert\nder Wurf, so erleidet das Ziel 4W10 psychischen Schaden\nund ist      für die Wirkungsdauer bei Attributswürfen sowie\nAngriffswürfen im Nachteil. Bei einem erfolgreichen\nRettungswurf erleidet das Ziel halb so viel Schaden,\nund der Zauber endet.\nFür die Wirkungsdauer kann das Ziel am Ende jedes\nseiner Züge einen Weisheitsrettungswurf ausfüh)\nScheitert der Wurf, so erleidet es den psychischen Schaden\nerneut. Bei einem erfolgreichen Rettungswurf endet der\nZauber.\nVerwenden von Zauberplätzen höheren Grades: Für den\nZauberplatzgrad über dem 4. wird der Schaden um IW10\nerhöht.\nber\nTor\nBeschwörungszauber 9. Grades (Hexenmeister, Kleriker,\nMagier, Zauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V, G, M (ein Diamant im Wert von\nmindestens 5.000 GM)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu beschwörst ein Portal, das einen freien Bereich in\nReichweite, den du sehen kannst, mit einem bestimmten\nOrt auf einer anderen Existenzebene verbindet. Bei dem\nPortal handelt es sich um eine kreisrunde Öffnung mit\neinem Radius von 1,5 bis sechs Metern. Du kannst das\nPortal in jede beliebige Richtung ausrichten. Es bleibt für\ndie Wirkungsdauer bestehen, und der Zielort ist durch das\nPortal hindurch sichtbar.\nOrro ver Baroe WIRKT ToR, UM EIN\nPortAllın.DIe AussenLAnDe zu ÖFFNEN,\nDas Portal hat auf beiden Ebenen eine Vorder- und eine\nRückseite. Reisen durch das Portal sind nur durch die\nVorderseite möglich. Alles, was das Portal passiert, wird\nsofort auf die andere Ebene transportiert und erscheint in\neinem freien Bereich, der dem Portal am nächsten liegt.\nGottheiten und andere Herrscher über die Ebenen\nkönnen verhindern, dass sich Portale dieses Zaubers\nin ihrer Gegenwart oder in ihren Domänen öffnen.\nWenn du diesen Zauber wirkst, kannst du den Namen\neiner bestimmten Kreatur aussprechen (Pseudonyme,\nTitel und Spitznamen funktionieren nicht).\ndie Kreatur auf einer anderen Ebene als du, so öffnet\nsich das Portal neben ihr und transportiert sie in den\nnächstgelegenen freien Bereich auf deiner Seite des Portals.\nDu erlangst keine besondere Macht über die Kreatur, und\nsie handelt nach Ermessen des SL. Sie kann verschwinden,\ndich angreifen oder dir helfen.", classes: ["bard","wizard"], isDefault: true },
  { id: 'tor', name: 'Tor', level: 9, school: 'Beschwörung', page: 241, details: "Zeitaufwand: Aktion | Reichweite: 150 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu erzeugst miteinander verbundene Teleportationsportale,\nWähle zwei große freie Bereiche auf dem Boden aus, die du\nsehen kannst. Einer davon muss sich in Reichweite befinden,\nder andere im Abstand von bis zu drei Metern von dir.\nIn jedem dieser Bereiche öffnet sich je ein rundes Portal\nund bleibt für die Wirkungsdauer bestehen.\nDie Portale sind zweidimensionale leuchtende Ringe, die\nmit Nebel gefüllt sind, der die Sicht blockiert. Sie schweben\nsenkrecht einige Zentimeter über dem Boden.\nEin Portal ist nur auf einer Seite (nach deiner Wahl)\n‚geöffnet. Was immer in die offene Seite eines der Portale\ngelangt, kommt aus der offenen Seite des anderen\nheraus, als stünden die Portale direkt nebeneinander.\nAls Bonusaktion kannst du ändern, in welche Richtung\ndie offenen Seiten zeigen.", classes: ["cleric","warlock","sorcerer"], isDefault: true },
  { id: 'tote_beleben', name: 'Tote beleben', level: 3, school: 'Nekromantie', page: 321, details: "Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: V, G, M (ein Tropfen Blut, ein Stück Flei\n\nund eine Prise Knochenstaub)\nWirkungsdauer: Unmittelbar\nWähle einen Knochenhaufen oder die Leiche eines kleinen\noder mittelgroßen Humanoiden in Reichweite aus. Das Ziel\nwird zu einer untoten Kreatur: zu einem Skelett, wenn du\nKnochen ausgewählt hast, oder zu einem Zombie, wenn\ndu eine Leiche ausgewählt hast (jeweilige Wertekästen\nsiehe Anhang B)\nDu kannst in jedem deiner Züge eine Bonusaktion\nausführen, um jede Kreatur, die du mit diesem Zauber\nerschaffen hast und die sich im Abstand von bis zu\n18 Metern von dir befindet, mental zu befehligen. } delt\nes sich um mehrere Kreaturen, so kannst du beliebig viele\nvon ihnen gleichzeitig befehligen, wobei jeweils der gleiche\nBefehl erteilt wird. Du entscheidest über die Aktion und die\nBefindet sich   Bewegung der Kreatur in ihrem nächsten Zug. Alternativ\nkannst du einen allgemeinen Befehl erteilen, beispielsweise\neine bestimmte Kammer oder einen Korridor zu bewachen.\nWenn du keine Befehle erteilst, führt die Kreatur die\nAusweichaktion aus und bewegt sich nur, um Schaden zu\nvermeiden. Sobald die Kreatur einen Befehl erhalten hat,\nführt sie ihn aus, bis die Aufgabe abgeschlossen ist.\nDie Kreatur steht 24 Stunden lang unter deiner Kontrolle.\nDanach folgt sie keinem deiner Befehle mehr. Um für weitere\n24 Stunden die Kontrolle über die Kreatur zu behalten,\nmusst du diesen Zauber erneut auf die Kreatur wirken,\nehe die ersten 24 Stunden abgelaufen sind. In diesem Fall\nverlängerst du die Kontrolle über bis zu vier Kreaturen,\nsch\ndie du mit diesem Zauber erschaffen hast, anstatt eine\nneue Kreatur zu erschaffen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. erschaffst du zwei zusätzliche\nuntote Kreaturen oder verlängerst die Kontrolle über zwei\nzusätzliche untote Kreaturen. Du benötigst für jede Kreatur\neine separate Leiche oder einen separaten Knochenhaufen.\ner\nEINE MENSCHLICHE KLERIKERIN WIRKT Tore\nERWECKEN, UM EINEN TOTEN KAMERADEN\nWIEDER ZUM LEBEN ZU ERWECKEN.", classes: ["cleric"], isDefault: true },
  { id: 'tote_erwecken', name: 'Tote erwecken', level: 5, school: 'Nekromantie', page: 322, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (ein Diamant im Wert von\n\nmindestens 500 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu erweckst eine tote Kreatur durch eine Ber:\nwieder zum Leben, sofern sie höchstens zehn\ntot und nicht untot war, als sie sta\nSie wird mit 1   Trefferpunkt wied\nneutralisiert zudem sämtliche Gifte, die zum Zeitpunkt\ndes Todes auf das Ziel gewirkt haben.\nDer Zauber schließt alle tödlichen Wunden, kann jedoch\nkeine abgetrennten Gliedmaßen wiederherstellen. Fehlen\nder Kreatur lebensnotwendige Körperteile oder Organe,\nbeispielsweise   ihr Kopf,   so scheitert der\nVon den Toten aufzuerstehen ist eine Tortur. Das Ziel\nerleidet einen Malus von -4 auf W20-Prüfungen. Nach\njeder langen Rast wird der Malus um 1 verringert, bis er\n0 beträgt.", classes: ["bard","cleric","paladin"], isDefault: true },
  { id: 'totenlaeuten', name: 'Totenläuten', level: 0, school: 'Nekromantie', page: 322, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu deutest auf eine Kreatur in Reichweite, die du schen\nkannst. Ein einzelnes Läuten einer Totenglocke ist im\nu       |\nAbstand von bis zu drei Metern um das      /iel hörbar. Das Ziel\nmuss einen Weisheitsrettungswurf    bestehen, oder es erleidet\nIW8 nekrotischen Schaden. Wenn dem Ziel Trefferpunkte\nfehlen, erleidet es stattdessen IW12 nekrotischen Schaden\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\neinen Würfel erhöht, wenn du die 5. (2W8 oder 2W12),\ndie 11. (3W8 oder 3W12) und die 17. (4W8 oder 4W12)\nStufe erreichst.", classes: ["warlock","cleric","wizard"], isDefault: true },
  { id: 'totstellen', name: 'Totstellen', level: 1, school: 'Nekromantie', page: 246, details: "Zauber             Zeitaufwand: Aktion oder Ritual\nReichweite: Berührung\nKomponenten: V, G, M (eine Prise Friedhofserde)\nWirkungsdauer: 1 Stunde\nDu berührst eine bereitwillige Kreatur und versetzt\nZauber automati   h.   sie in einen Zustand der Starre, der vom Tod nicht zu\nunterscheiden ist.\nFür die Wirkungsdauer erscheint das Ziel bei äußerlichen\nUntersuchungen sowie bei Zaubern zum Bestimmen seines\nStatus als tot. Das Ziel ist blind und kampfunfähig, und\nseine Bewegungsrate beträgt 0.\nEs ist gegen alle Schadensarten bis auf psychischen\nSchaden resistent und gegen den Zustand Vergiftet immun.\nagier)", classes: ["bard","cleric","druid"], isDefault: true },
  { id: 'traum', name: 'Traum', level: 5, school: 'Illusion', page: 323, details: "Zeitaufwand: ] Minute | Reichweite: Besonders | Komponenten: V, G, M (eine Handvoll Sand) | Wirkungsdauer: 8 Stunden\n\nDu zielst auf eine Kreatur, die du kennst und die sich auf\nderselben Existenzebene befindet wie du. Der Zauber\nversetzt dich selbst oder eine bereitwillige Kreatur, die du\nberührst, in eine Trance, um als Traumbote zu fungieren.\nIn der Trance ist der Bote kampfunfähig und hat eine\nBewegungsrate von 0.\nWenn das Ziel schläft, erscheint der Bote in seinen\nTräumen und kann für die Wirkungsdauer des Zaubers\nmit ihm sprechen. Der Bote kann zudem die Umgebung\ndes Traums gestalten und Landschaften, Gegenstände\noder andere Bilder erschaffen. Der Bote kann die Trance\nund damit den Zauber jederzeit beenden. Das Ziel erinnert\nsich beim Aufwachen genau an den Tr: ım.\nIst das Ziel wach, wenn du den Zauber wirkst, so weiß der\nBote dies und kann entweder die       Trance (und den Zauber)\nbeenden oder warten, bis das Ziel schläft, und dann in\ndessen Träumen erscheinen.\nDu kannst den Boten für das Ziel furchteinflößend\nerscheinen lassen. In diesem Fall kann der Bote eine\nNachricht von höchstens zehn Worten übermitteln. Dann\nführt das Ziel einen Weisheitsrettungswurf aus. Scheitert\nder Wurf, so gewährt die Rast dem Ziel keine Vorzüge,\nund es erleidet beim Erwachen 3W6 psychischen Schaden", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'trugbild_projizieren', name: 'Trugbild Projizieren', level: 7, school: 'Illusion', page: 323, details: "Zeitaufwand: Aktion | Reichweite: 800 km | Komponenten: V, G, M (eine Statuette von dir im Wert von\n\nmindestens 5 GM)\nWirkungsdauer: Konzentration, bis zu 1 Tag\nDu erschaffst ein illusionäres Abbild von dir selbst, das\nfür die Wirkungsdauer bestehen bleibt. Das Abbild kann\nunabhängig von Hindernissen an einem beliebigen Ort in\nReichweite erscheinen, den du schon einmal gesehen hast\nDie Illusion sieht aus und klingt wie du, ist aber immateriell.\nErleidet die Illusion Schaden, so verschwindet sie, und der\nZauber endet.\nDu kannst durch ihre Augen sehen und durch ihre Ohren\nhören, als befändest du dich in    ihrem Bereich. Als magische\nAktion    kannst du die Illusion bis zu 18 Meter weit bewege\nund sie gestikulieren, sprechen und auf eine beliebige Art\nhandeln lassen. Sie ahmt dein Verhalten perfekt nach.\nPhysische Interaktionen mit dem Abbild enttarnen es\nals illusionär, da Dinge es einfach durchdringen können.\nEine Kreatur, die das Abbild mit der Studieren-Aktion\nuntersucht, kann mit einem erfolgreichen Intelligenz:\n(Nachforschungen) gegen deinen Zauberrettungswu\nerkennen, dass es sich um eine Illusion handelt. Erkennt\neine Kreatur die Illusion als solche, so wird das Abbild für\nsie durchscheinend, und sämtliche Geräusche klingen für\nsie hohl.", classes: ["bard","wizard"], isDefault: true },
  { id: 'tsunami', name: 'Tsunami', level: 8, school: 'Beschwörung', page: 323, details: "Zeitaufwand: 1 Minute | Reichweite: 1,6 Kilometer | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 6 Runden\n\nAn einem Punkt deiner Wahl in Reichweite erscheint\neine Wasserwand. Du kannst sie bis zu 90 Meter lang,\n90 Meter hoch und 15 Meter dick sein lassen. Die Wand\nbleibt für die Wirkungsdauer bestehen\nWenn die Wand erscheint, führt jede Kreatur in ihrem\nBereich einen Stärkerettungswurf aus. Scheitert der Wurf,\nso erleidet die Kreatur 6WIO Wuchtschaden, anderenfalls\ndie Hälfte\nZu Beginn jedes deiner Züge nach Erscheinen der Wand\nbewegt diese sich und alle Kreaturen darin 15 Meter von\ndir weg. Alle Kreaturen von höchstens riesiger Größe, die\nsich in der Wand befinden oder in deren Bereiche die Wand\nsich bewegt, müssen einen Stärkerettungswurf bestehen,\noder sie erleiden 5W1O Wuchtschaden. Eine Kreatur kann\ndiesen Schaden nur einmal pro Runde erleiden. Am Ende des\nZugs ist die Höhe der Wand um 15 Meter verringert, und der\nSchaden, den die Wand in späteren Runden bewirkt, ist um\n1WI10 verringert. Wenn die Höhe der Wand auf O sinkt,\nendet der Zauber.\nEine Kreatur in der Wand kann sich schwimmend\nbewegen. Aufgrund der Wucht der Welle muss die\nKreatur jedoch einen Stärkewurf (Athletik) gegen deinen\nZauberrettungswurf-SG bestehen, um sich überhaupt\nbewegen zu können. Scheitert der Wurf, so kann die\nKreatur sich nicht bewegen. Wenn eine Kreatur die Wand\nerlässt, fällt sie zu Boden.", classes: ["druid"], isDefault: true },
  { id: 'unauffindbarkeit', name: 'Unauffindbarkeit', level: 1, school: 'Abwehr', page: 323, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Prise Diamantstaub im Wert\n\nvon mindestens 25 GM, den der Zauber verbraucht)\nWirkungsdauer: 8 Stunden\nDu berührst ein 7 el, um es für die Wirkungsdauer vor\nErkenntniszaubern zu verstecken. Das Ziel kann eine\nbereitwillige Kreatur, ein Ort oder ein Gegenstand sein.\nEs darfin keiner Abmessung größer     als drei Meter sein.\nEs kann weder durch Erkenntniszauber noch durch\nmagische Ausspähungssensoren wahrgenommen werden.", classes: ["bard","wizard"], isDefault: true },
  { id: 'unheimliches_schicksal', name: 'Unheimliches Schicksal', level: 9, school: 'Illusion', page: 323, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter\n\nurf\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu versuchst, illusionäre Schrecken im Geiste anderer zu\nerzeugen. Jede Kreatur deiner Wahl in einer Kugel mit einem\nRadius von neun Metern um einen Punkt in Reichweite\nführt einen Weisheitsrettungswurf aus. Scheitert der Wurf,\nso erleidet die Kreatur IOWIO psychischen Schaden und ist\nfür die Wirkungsdauer verängstigt. Bei einem erfolgreichen\nRettungswurf erleidet die Kreatur nur halb so viel Schaden.\nEin verängstigtes Ziel führt am Ende jedes seiner Züge\neinen Weisheitsrettungswurf aus. Scheitert der Wurf,\nso erleidet es 5W1O psychischen Schaden. Bei einem erfolg-\nreichen Rettungswurf endet der Zauber bei diesem Ziel.", classes: ["warlock"], isDefault: true },
  { id: 'unhold_herbeirufen', name: 'Unhold herbeirufen', level: 6, school: 'Beschwörung', page: 324, details: "(Hexenmeister, Magier)\nZeitaufwand:       Aktion\nReichweite: 27 Meter\nKomponenten: V, G, M (eine blutige Phiole\nim Wert von mindestens 600 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen Unholdgeist herbei. Er erscheint in\neinem freien Bereich in Reichweite, den du sehen\nkannst, und verwendet den Wertekasten eines\nUnholdgeists. Wenn du den Zauber wirkst,\nwähle zwischen Dämon, Teufel und Yugoloth.\nDie Kreatur sieht aus wie ein Unhold des\nausgewählten Typs, wodurch einige Details im\nWertekasten bestimmt werden. Die Kreatur\nverschwindet, wenn ihre Trefferpunkte\nauf O sinken oder der Zauber endet.\nDie Kreatur ist mit dir und deinen\nVerbündeten verbündet. Im Kampf nutzt\ndeinen Initiativewert und ist direkt nach dir am\nZug. Sie gehorcht deinen mündlichen Befehlen\n(keine Aktion deinerseits erforderlich). Befiehlst\ndu ihr nichts, so   führt sie die Ausweichaktion\naus und nutzt ihre Bewegung, um Gefahren zu\nvermeiden.\nVerwenden von Zauberplätzen höheren Grades:\nVerwende den Zauberplatzgrad als Zaubergrad\nim Wertekasten\nUNHOLDGEIST\nGroßer Unhold, neutral\nRK 12 + Zaubergrad\nTP 50 (nur Dämon) oder 40 (nur Teufel) oder 60\n(nur Yugoloth) + 15 für jeden Zaubergrad ab dem 7.\nBewegungsrate 12 m, Klettern 12 m (nur Dämon),\nFliegen 18 m (nur Teufel)\nSÄı3        +     +         Ges   16   +3   +3   Kon\nInt    10   +0    +0        Weı   10   +0   +0   CHA\nResistenzen Feuer\nImmunitäten Gift, Vergiftet\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Abyssisch, Infernalisch, Telepathie auf18 m\nIG - (EP0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nMagieresistenz: Der Geist ist bei Rettungswürfen gegen\nZauber und andere magische Effekte im Vorteil\nTeufelssicht (\"nur Teufel): Magische Dunkelheit beeinträchtigt\ndie Dunkelsicht des Geists nicht.\nTodeszuckungen (nur Dämon): Wenn die Trefferpunkte\ndes Geists auf 0 sinken oder der Zauber endet, explodiert\n324   KAPITEL         7 | ZAUBER\nsie\nder Geist. Geschicklichkeitsrettungswurf: Der SG entspricht\ndeinem Zauberrettungswurf-SG, alle Kreaturen in einer\nAusströmung von drei Metern um den Geist. Misserfolg: 2W10\nplus Zaubergrad Feuerschaden. Erfolg: Halber Schaden.\nAKTIONEN\n15   +2    +2   Mehrfachangriff: Der Geist führt eine Anzahl von Angriffen aus,\n16   +43   +3   die der Hälfte des Zaubergrads entspricht (abgerundet)\nBiss (nur Dämon): Nahkampfangriffswurf: Bonus in Höhe\ndeines Angriffszauber-Modifikators, Reichweite 1,5 Meter.\nTreffer: \\W12+3 + Zaubergrad nekrotischer Schaden.\nKlauen (nur Yugoloth): Nahkampfangriffswurf: Bonus in\nHöhe deines Angriffszauber-Modifikators, Reichweite\n1,5 Meter. Treffer: 1W8+3 + Zaubergrad Hiebschaden.\nSofort, nachdem der Angriff getroffen oder verfehlt hat,\nkann sich der Geist bis zu neun Meter weit in einen freien\nBereich teleportieren, den er sehen kann.\nFeuriger Schlag (nur Teufel): Nahkampf- oder Fernkampf-\nangriffswurf: Bonus in Höhe deines Angriffszauber-\nModifikators, Reichweite 1,5 Meter oder 45 Meter.\nTreffer: 2W6+3 + Zaubergrad Feuerschaden", classes: ["warlock"], isDefault: true },
  { id: 'unsichtbarer_diener', name: 'Unsichtbarer Diener', level: 1, school: 'Beschwörung', page: 325, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Schnur und etwas Holz) | Wirkungsdauer: 1 Stunde\n\nDieser Zauber erschafft eine mittelgroße unsichtbare,\ngeist- und formlose Kraft, die auf deinen Befehl einfache\nAufgaben erfüllt, bis der Zauber endet. Der Diener\nerscheint in Reichweite in einem freien Bereich auf dem\nBoden. Er besitzt      eine RK von 10, einen Stärkewert von 2,\n1 Trefferpunkt und kann nicht angreifen. Wenn seine\nTrefferpunkte auf 0 sinken, endet der Zauber.\nAls Bonusaktion kannst du in jedem deiner Züge dem\nDiener mental befehlen, sich um bis zu 4,5 Meter zu\nbewegen und mit einem Gegenstand zu interagieren.\nDer Diener kann einfache Aufgaben übernehmen, die auch\nein Mensch ausführen könnte: Dinge holen, reinigen und\nreparieren, Kleidung zusammenlegen, Feuer entfachen,\nSpeisen servieren und Getränke einschenken.        Sobald\ndu einen Befehl erteilst, erfüllt der Diener diesen nach\nKräften, bis die Aufgabe erledigt ist. Dann wartet er auf\ndeinen nächsten Befehl.\nWenn du dem Diener befiehlst, sich für eine Aufgabe\nmehr als 18 Meter weit von dir zu entfernen, endet der\nZauber.", classes: ["warlock"], isDefault: true },
  { id: 'unsichtbares_sehen', name: 'Unsichtbares Sehen', level: 2, school: 'Erkenntnis', page: 325, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Prise Talk) | Wirkungsdauer: 1 Stunde\n\nFür die      Wirkungsdauer siehst du unsichtbare Kreaturen\nund Gegenstände, als wären sie sichtbar. Du kannst zudem\nin die Ätherebene blicken. Kreaturen und Gegenstände\ndort erscheinen geisterhaft.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'unsichtbarkeit', name: 'Unsichtbarkeit', level: 2, school: 'Illusion', page: 325, details: "Zauberer)\nZeitaufwand:      Aktion\nReichweite: Berührung\nKomponenten: V, G, M (eine Wimper in Gummiarabikum)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nEine Kreatur, die du berührst, wird unsichtbar, bis der\nZauber endet. Der Zauber endet vorzeitig, sobald das Ziel\neinen Angriffswurf ausgeführt, Schaden bewirkt oder\nselbst einen Zauber gewirkt hat\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","warlock","wizard","sorcerer"], isDefault: true },
  { id: 'untote_erschaffen', name: 'Untote Erschaffen', level: 6, school: 'Nekromantie', page: 325, details: "Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: V, G, M (je ein schwarzer Onyx im Wert von\n\nmindestens 150 GM für jeden Leichnam)                                     |\nWirkungsdauer: Unmittelbar\nDu kannst diesen Zauber nur nachts wirken. Wähle bis zu\ndrei Leichen von Humanoiden kleiner oder mittelgroßer\nGröße in Reichweite aus. Jede Leiche wird zu einem Ghul\nunter deiner Kontrolle (den Wertekasten findest du im\nMonsterhandbuch),                                                       |\nAls Bonusaktion in jedem deiner Züge kannst du jede\nuntote Kreatur, die du mit diesem Zauber erschaffen\nhast und die sich im Abstand von bis zu 36 Metern\nvon dir befindet, mental befehligen. Handelt es sich um\nmehrere Kreaturen, so kannst du beliebig viele von\nihnen gleichzeitig befehligen, wobei jeweils der gleiche\nBefehl erteilt wird. Du entscheidest über die Aktion\nund die Bewegung der Kreatur in ihrem nächsten Zug.\nAlternativ kannst du einen allgemeinen Befehl erteilen,\nbeispielsweise einen bestimmten Ort zu bewachen.\nWenn du keine Befehle erteilst, führt die Kreatur die\nAusweichaktion aus und bewegt sich nur, um Schaden zu\nvermeiden. Sobald die Kreatur einen Befehl erhalten hat,\nführt sie ihn aus, bis die Aufgabe abgeschlossen ist.\nDie Kreatur steht 24 Stunden lang unter deiner\nKontrolle. Danach folgt sie keinem deiner Befehle mehr.\nUm die Kontrolle über die Kreatur für weitere 24 Stunden\nzu behalten, musst du diesen Zauber erneut auf die\nKreatur wirken, ehe die                unden abgelaufen\nsind. In diesem Fall verlängerst du die Kontrolle über bis\nzu drei Kreaturen, die du mit diesem Zauber erschaffen\nhast, anstatt eine neue Kreatur zu erschaffen.\nVerwenden von Zauberplätzen höheren Grades: Bei einem\nZauberplatz des 7. Grades kannst du vier Ghule erschaffen\noder wieder unter deine Kontrolle bringen. Bei einem\n/auberplatz des 8. Grades kannst du fünf Ghule oder zwei\nGrule oder zwei Gruftschrecken           erschaffen oder wieder\nunter deine Kontrolle bringen. Bei einem Zauberplatz des\n9. Grades kannst du sechs Ghule oder drei Grule oder\ndrei Gruftschrecken oder zwei Mumien erschaffen oder\nwieder unter deine Kontrolle bringen. Die jeweiligen\nWertekästen findest du im Monsterhandbuch\nKAPITEL       | ZAUBER       325", classes: ["warlock","cleric","wizard"], isDefault: true },
  { id: 'untote_herbeirufen', name: 'Untote herbeirufen', level: 0, school: 'Nekromantie', page: 326, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein vergoldeter Schädel im Wert\n\nvon mindestens 300 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen untoten Geist herbei. Er erscheint in einem\nfreien Bereich in Reichweite, den du sehen kannst,\nverwendet den Wertekasten eines Untoten Geists. Wenn\ndu den Zauber wirkst, wähle die Gestalt der Kreatur aus:\ngeisterhaft, skelettartig oder verwesend. Der Geist sieht au\nwie ein Untoter der ausgewählten Gestalt, wodurch einige\nDetails im Wertekasten bestimmt werden. Die Kreatur\nverschwindet, wenn ihre Trefferpunkte auf O sinken oder\nder Zauber endet\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert\nund ist direkt nach dir am Zug. Sie gehorcht deinen\nmündlichen Befehlen (keine Aktion deinerseits\nerforderlich), Befiehlst du ihr nichts, so führt sie die\nAusweichaktion aus und nutzt ihre Bewegung, um\nGefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades:\nVerwende den Zauberplatzgrad als Zaubergrad\nim Wertekasten.\nUNTOTER GEIST\nMittelgroßer Untoter, neutral\nRK 11 + Zaubergrad\nTP 30 (nur Geisterhaft und Verwesend) oder 20\n(nur Skelettartig) + 10 für jeden Zaubergrad ab dem 4\nBewegungsrate 9 m, Fliegen 12 m (Schweben, nur Geisterhaft)\nSt     12    +     +        Ges   16   +3   +3   Kon   15   +2\nInT    40303                Wei   10   +0   +0   CHA   9    -1\nImmunitäten Gift, Nekrotisch; Erschöpft, Gelähmt,\nVerängstigt, Vergiftet\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Versteht die Sprachen, die du sprichst\nG - (EP 0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nFaulige Aura (nur Verwesend): Konstitutionsrettungswurf:\nDer SG entspricht deinem Zauberrettungswurf-SG, eine\nKreatur (außer dir), die ihren Zug in einer Ausströmung von\n1,5 Metern beginnt, die vom Geist ausgeht. Misserfolg: Die\nKreatur ist bis zum Beginn ihres nächsten Zugs vergiftet.\nKörperloser Durchgang (nur Geisterhaft): Der Geist kann\nsich durch andere Kreaturen und Gegenstände bewegen,\nals wären sie schwieriges Gelände. Wenn er seinen Zug\nKAPITEL 7           ZAUBER\nund\nUnToTeR Geist (GEisTERH\nin einem Gegenstand beendet, wird er zum nächsten\nfreien Bereich geschoben und erleidet pro zurückgelegten\n1,5 Metern 1W10 Energieschaden.\nAKTIONEN\n+2   Mehrfachangriff: Der Geist führt eine Anzahl von Angriffen aus,\n-1   die der Hälfte des Zaubergrads entspricht (abgerundet).\nTodesberührung (nur Geisterhaft): Nahkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 1,5 Meter. Treffer: 1W8+3 + Zaubergrad\nnekrotischer Schaden, und das Ziel ist bis zum Ende seines\nnächsten Zugs verängstigt.\nVerrottende Klaue (nur Verwesend): Nahkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 1,5 Meter. Treffer: 1W6+3 + Zaubergrad\nHiebschaden. Wenn das Ziel vergiftet ist, so ist es bis\nzum Ende seines nächsten Zugs gelähmt\nGrabesblitz (nur Skelettartig): Fernkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 45 Meter. Treffer: 2W4+3 + Zaubergrad\nnekrotischer Schaden", classes: ["warlock"], isDefault: true },
  { id: 'untoten_herbeirufen', name: 'Untoten herbeirufen', level: 3, school: 'Nekromantie', page: 326, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein vergoldeter Schädel im Wert\n\nvon mindestens 300 GM)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nDu rufst einen untoten Geist herbei. Er erscheint in einem\nfreien Bereich in Reichweite, den du sehen kannst,\nverwendet den Wertekasten eines Untoten Geists. Wenn\ndu den Zauber wirkst, wähle die Gestalt der Kreatur aus:\ngeisterhaft, skelettartig oder verwesend. Der Geist sieht au\nwie ein Untoter der ausgewählten Gestalt, wodurch einige\nDetails im Wertekasten bestimmt werden. Die Kreatur\nverschwindet, wenn ihre Trefferpunkte auf O sinken oder\nder Zauber endet\nDie Kreatur ist mit dir und deinen Verbündeten\nverbündet. Im Kampf nutzt sie deinen Initiativewert\nund ist direkt nach dir am Zug. Sie gehorcht deinen\nmündlichen Befehlen (keine Aktion deinerseits\nerforderlich), Befiehlst du ihr nichts, so führt sie die\nAusweichaktion aus und nutzt ihre Bewegung, um\nGefahren zu vermeiden.\nVerwenden von Zauberplätzen höheren Grades:\nVerwende den Zauberplatzgrad als Zaubergrad\nim Wertekasten.\nUNTOTER GEIST\nMittelgroßer Untoter, neutral\nRK 11 + Zaubergrad\nTP 30 (nur Geisterhaft und Verwesend) oder 20\n(nur Skelettartig) + 10 für jeden Zaubergrad ab dem 4\nBewegungsrate 9 m, Fliegen 12 m (Schweben, nur Geisterhaft)\nSt     12    +     +        Ges   16   +3   +3   Kon   15   +2\nInT    40303                Wei   10   +0   +0   CHA   9    -1\nImmunitäten Gift, Nekrotisch; Erschöpft, Gelähmt,\nVerängstigt, Vergiftet\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10\nSprachen Versteht die Sprachen, die du sprichst\nG - (EP 0, ÜB entspricht deinem Übungsbonus)\nMERKMALE\nFaulige Aura (nur Verwesend): Konstitutionsrettungswurf:\nDer SG entspricht deinem Zauberrettungswurf-SG, eine\nKreatur (außer dir), die ihren Zug in einer Ausströmung von\n1,5 Metern beginnt, die vom Geist ausgeht. Misserfolg: Die\nKreatur ist bis zum Beginn ihres nächsten Zugs vergiftet.\nKörperloser Durchgang (nur Geisterhaft): Der Geist kann\nsich durch andere Kreaturen und Gegenstände bewegen,\nals wären sie schwieriges Gelände. Wenn er seinen Zug\nKAPITEL 7           ZAUBER\nund\nUnToTeR Geist (GEisTERH\nin einem Gegenstand beendet, wird er zum nächsten\nfreien Bereich geschoben und erleidet pro zurückgelegten\n1,5 Metern 1W10 Energieschaden.\nAKTIONEN\n+2   Mehrfachangriff: Der Geist führt eine Anzahl von Angriffen aus,\n-1   die der Hälfte des Zaubergrads entspricht (abgerundet).\nTodesberührung (nur Geisterhaft): Nahkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 1,5 Meter. Treffer: 1W8+3 + Zaubergrad\nnekrotischer Schaden, und das Ziel ist bis zum Ende seines\nnächsten Zugs verängstigt.\nVerrottende Klaue (nur Verwesend): Nahkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 1,5 Meter. Treffer: 1W6+3 + Zaubergrad\nHiebschaden. Wenn das Ziel vergiftet ist, so ist es bis\nzum Ende seines nächsten Zugs gelähmt\nGrabesblitz (nur Skelettartig): Fernkampfangriffswurf:\nBonus in Höhe deines Angriffszauber-Modifikators,\nReichweite 45 Meter. Treffer: 2W4+3 + Zaubergrad\nnekrotischer Schaden", classes: ["warlock","wizard"], isDefault: true },
  { id: 'vampirgriff', name: 'Vampirgriff', level: 0, school: 'Nekromantie', page: 327, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDie Berührung deiner in Schatten gehüllten Hand kann\nanderen Kreaturen Lebenskraft entziehen, um dich zu\nheilen. Führe einen Nahkampf-Zauberangriff\nKreatur in Reichweite aus. Bei einem Treffer erleidet das Ziel\n3W6 nekrotischen Schaden, und du erhältst Trefferpunkte\nin Höhe der Hälfte des nekrotischen Schadens zurück.\nFür die Wirkungsdauer kannst du in jedem deiner Züge\nden Angriff als magische Aktion wiederholen und dabei\nauf dieselbe oder auf eine andere Kreatur zielen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 3. wird der Schaden um IW6\nerhöht", classes: ["warlock"], isDefault: true },
  { id: 'verarbeitung', name: 'Verarbeitung', level: 3, school: 'Transmutation', page: 327, details: "Zeitaufwand: 10 Minuten | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu wandelst Rohmaterial in Erzeugnisse aus dem gleichen\nMaterial um. Du kannst beispielsweise aus einem Stück\nBaum eine Holzbrücke erschaffen, aus etwas Hanf ein\naus Flachs oder Wolle Kleidung.\nWähle Rohmaterial in Reichweite aus, das du sehen\nkannst. Du kannst einen      Gegenstand von höchstens\ngroßer Größe herstellen, der in einen Würfel mit drei\nMetern Kantenlänge oder in acht verbundene Würfe\nmit jeweils 1,5 Metern Kantenlänge passt, sofern du\nüber genügend Material verfügst. Wenn du mit Metall,\nStein oder   einem anderen Mineral arbeitest, kann der\nhergestellte Gegenstand von höchstens mittelgroßer\n‚Größe sein.    Er muss in einen Würfel mit 1,5 Metern\nKantenlänge passen. Die Qualität der mit dem Zauber\nerschaffenen Gegenstände hängt von der Qualität des\nRohmaterials ab.\nMit diesem Zauber können weder       Kreaturen noch\nmagische Gegenstände erschaffen werden. Du kannst\nzudem keine Gegenstände wie Schmuck, Waffen, Glas\noder Rüstung erschaffen, die ein hohes Maß an Können\nerfordern, es     sei denn, du bist im Umgang mit dem\npassenden Handwerkszeug geübt.", classes: ["wizard"], isDefault: true },
  { id: 'verbannendes_niederstrecken', name: 'Verbannendes Niederstrecken', level: 5, school: 'Beschwörung', page: 327, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Nahkampfwaffe oder einem\nwaffenlosen Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDas Ziel des Angriffswurfs erleidet zusätzlich 5W10\nEnergieschaden. Wenn der Angriff die Trefferpunkte\ndes Ziels auf höchstens 50 verringert, muss das Ziel\neinen Charismarettungswurf bestehen, oder es wird\nfür die Wirkungsdauer auf eine harmlose Halbebene\ntransportiert. Solange das Ziel sich dort befindet, ist es\nkampfunfähig. Wenn der Zauber endet, erscheint das\nZiel in dem Bereich, aus dem es wegteleportiert wurde,\noder im nächstgelegenen freien Bereich wieder, falls der\nursprüngliche inzwischen besetzt ist.\ngegen eine", classes: ["paladin"], isDefault: true },
  { id: 'verbannung', name: 'Verbannung', level: 4, school: 'Abwehr', page: 327, details: "Paladin, Zauberer)\nZeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten: V, G, M (ein Pentakel)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nEine Kreatur in Reichweite,    die du sehen kannst, muss\neinen Charismarettungswurf bestehen, oder sie wird\nfür die Wirkungsdauer auf eine harmlose Halbebene\ntransportiert. Solange das Ziel sich dort befindet, ist es\nkampfunfähig. Wenn der Zauber endet, erscheint das\nZiel in dem Bereich, aus dem es wegteleportiert wurde,\node     n nächstgelegenen freien Bereich wieder, falls der\nursprüngliche inzwischen besetzt       ist.\nFalls das Ziel eine Aberration, ein celestisches Wesen,\nein Elementar, ein      Feenwesen oder ein Unhold ist, kehrt\nes nicht zurück, sofern der Zauber eine Minute lang wirkt.\nStattdessen gelangt es an einen zufälligen Ort auf einer\nEbene (nach Wahl des SL), die mit seinem Kreaturentyp\nassoziiert ist.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. kannst du auf eine weite\nKreatur zielen.", classes: ["cleric","paladin","warlock","wizard"], isDefault: true },
  { id: 'verbergen', name: 'Verbergen', level: 7, school: 'Transmutation', page: 327, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (Edelsteinpulver im Wert von\n\nmindestens 5.000 GM, das der Zauber verbraucht)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu verbirgst einen Gegenstand oder eine bereitwillige\nKreatur auf magische Art, indem du das Ziel berührst.\nFür die Wirkungsdauer ist das Ziel unsichtbar und kann\nnicht Ziel von Erkenntniszaubern werden, von Magie\naufgespürt oder magisch aus der Ferne betrachtet werden.\nWenn das Ziel eine Kreatur ist, fällt es in einen\nscheintoten Zustand: Es ist bewusstlos, altert nicht und\nbenötigt weder Nahrung noch Wasser noch Luft.\nDu kannst eine Bedingung festlegen, durch die der\nZauber vorzeitig endet. Dabei hast du freie Wahl, solange\ndie Bedingung im Abstand von bis zu 1,6 Kilometern um\ndas Ziel eintritt oder sichtbar ist. Beispiele dafür wären\n„Nach 1.000 Jahren“ oder „Wenn die Tarraske erwacht“.\nDieser Zauber endet auch dann, wenn das Ziel Schaden\nerleidet.\nKAPITEL      7 | ZAUBER    327", classes: ["wizard"], isDefault: true },
  { id: 'verbuendeter_aus_den_ebenen', name: 'Verbündeter Aus Den Ebenen', level: 6, school: 'Beschwörung', page: 328, details: "Zeitaufwand: 10 Minuten | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nDu erflehst den Beistand eines außerweltlichen Wesens.\nDieses Wesen muss dir bekannt sein - eine Gottheit, ei\nDämonenprinz oder ein anderes Wesen von kosmischer\nMacht. Es     schickt ein ihm treu ergebenes celestisches\nWesen, einen Elementar oder einen Unhold, um dir zu\nhelfen. Diese Kreatur erscheint in einem freien Bereic\nin Reichweite. Kennst du den Namen einer bestimmten\nKreatur, so kannst du ihn beim Wirken des Zaubers auss-\nprechen und so um diese Kreatur bitten. Nach Wahl des SL\nerhältst du möglicherweise trotzdem eine andere Kreatu\nWenn die Kreatur erscheint, ist sie nicht gezwungen,\nsich auf eine bestimmte Weise zu verhalten. Du kannst sie\nbitten, einen Dienst gegen Bezahlung auszuführen. Sie ist\ndazu jedoch nicht verpflichtet. Die Aufgabe kann einfach\n‘oder komplex sein, von „Fliege uns über den Abgrund!“\noder „Hilf uns im Kampf!“ bis zu „Spioniere unsere Feinde\naus!“ oder „Beschütze uns, während wirin das Gewölbe\nvordringen!“. Du musst mit der Kreatur kommunizieren\nkönnen, damit du um ihre Dienste feilschen kannst.\nDie Bezahlung kann auf verschiedene Arten erfolgen.\nEin celestisches Wesen verlangt möglicherweise eine\nbeträchtliche Spende an Gold oder magischen Gegen\nständen, während ein Unhold ein lebendiges Opfer oder\neinen Schatz erwartet. Manche Kreaturen erwarten für ihre\nDienste, dass du im Gegenzug eine Mission für\nEine Aufgabe, die in Minuten gemessen wird, erfordert\neine Bezahlung von 100 GM pro Minute. Eine Aufgabe,\ndie in Stunden gemessen wird, kostet 1.000 GM pro Stunde.\nEine Aufgabe, die in Tagen gemessen wird (höchstens\nzehn Tage), erfordert 10.000 GM pro Tag. Der SL kann\ndie Bezahlung an die Umstände anpassen, unter denen du\nden Zauber wirkst. Entspricht die Aufgabe dem Ethos der\nKreatur, so kann die Bezahlung halbiert werden oder ganz\nentfallen. Ungefährliche Aufgaben erfordern meist nur\ndie Hälfte der genannten Bezahlung, während besonders\ngefährliche Aufgaben eine größere Spende benötigen.\nKreaturen nehmen selten Aufgaben an, die selbstmördeı\nerscheinen.\nWenn die Kreatur den Auftrag   abgeschlossen hat oder\ndie vereinbarte Dauer des Dienstes endet, erstattet die\nKreatur dir Bericht, sofern möglich, und kehrt dann au\nihre Heimatebene zurück. Wenn du dich mit der Kreatur\nnicht auf einen Preis für ihren Dienst einigen kannst,\nkehrt sie sofort auf ihre Heimatebene zurück.", classes: ["cleric"], isDefault: true },
  { id: 'verderben', name: 'Verderben', level: 1, school: 'Verzauberung', page: 328, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Tropfen Blut) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\n328   KAPITEL     7 | ZAUBER\nBis zu drei Kreaturen deiner Wahl in Reichweite, die du\nschen kannst, führen jeweils einen Charismarettungswurf\naus. Wenn ein Ziel, dessen Rettungswurf scheitert, während\nder Wirkungsdauer einen Angriffs- oder Rettungswurf\nausführt, muss es IW4 von seinem Angriffs- oder\nRettungswurf abziehen.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du auf eine weitere\nKreatur zielen.", classes: ["bard","warlock","cleric"], isDefault: true },
  { id: 'vergroessern_verkleinern', name: 'Vergrößern/Verkleinern', level: 2, school: 'Transmutation', page: 328, details: "Zeitaufwand: Aktion\nReichweite: 9 Meter\nKomponenten:     V, G, M (eine Prise Eisenpulver)\nWirkungsdauer:    Konzentration, bis zu 1 Minute\nr.\nFür die Wirkungsdauer vergrößert oder verkleinert der\nZauber ein Ziel (Kreatur oder Gegenstand) in Reichweite,\ndas du sehen kannst (ausgewählter Effekt siehe unten).\nEin Gegenstand als Ziel darf nicht getragen oder gehalten\nwerden. Wenn das Ziel eine nicht bereitwillige Kreatur ist,\nkann es einen Konstitutionsrettungswurf ausführen.\nBei einem erfolgreichen Rettungswurf\nhat der Zauber\nkeine Wirkung.\nAlles, was eine Zielkreatur trägt oder hält, verändert mit\nihr die Größe. Lässt sie einen Gegenstand fallen, so nimmt\ndieser sofort seine normale Größe an. Wurfwaffen und\nGeschosse nehmen ihre normale Größe an, sobald sie ein\nZiel getroffen oder verfehlt haben.\nVergrößern: Die Größe des Ziels steigt um eine Kategorie,\nsie erfüllst.   beispielsweise von Mittelgroß auf        Groß. Das Ziel ist\naußerdem bei Stärkewürfen und Stärkerettungswürfen\nim Vorteil. Die Angriffe des Ziels mit seinen vergrößerten\nWaffen sowie seine waffenlosen Angriffe bewirken bei\neinem Treffer zusätzlich IW4 Schaden.\nVerkleinern: Die Größe des Ziels sinkt um eine Kategorie,\nbeispielsweise von Mittelgroß auf Klein. Das Ziel ist\naußerdem bei Stärkewürfen und Stärkerettungswürfen im\nNachteil. Die Angriffe des Ziels mit seinen verkleinerten\nWaffen sowie seine waffenlosen Angriffe bewirken bei\neinem Treffer IW4 Schaden weniger (der Schaden kann\njedoch nicht unter 1 verringert werden).", classes: ["bard","druid","wizard","sorcerer"], isDefault: true },
  { id: 'verlangsamen', name: 'Verlangsamen', level: 1, school: 'Transmutation', page: 328, details: "Zeitaufwand: Aktion\nReichweite: 36 Meter\nKomponenten: V, G, M (ein Tropfen Melasse)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nDu verlangsamst um bis zu sechs Kreaturen deiner Wahl in\neinem Würfel mit zwölf Metern Kantenlänge in Reichweite\ndie Zeit. Jedes Ziel muss einen Weisheitsrettungswurf\nbestehen, oder es ist für die Wirkungsdauer von diesem\nZauber betroffen.\nDie Bewegungsrate eines betroffenen Ziels wird\nhalbiert, es erleidet einen Malus von -2 auf seine RK und\nauf Geschicklichkeitsrettungswürfe. Außerdem kann\nes keine Reaktionen ausführen. Es kann in seinem Zug\neine Aktion oder eine Bonusaktion verwenden, jedoch\nnicht beides. Wenn es die Angriffsaktion ausführt, kann\nes nur einen Angriff ausführen. Wenn es einen Zauber\nmit Gestenkomponente wirkt, besteht eine Chance von\n25 Prozent, dass der Zauber scheitert, weil das Ziel die\nGesten zu langsam ausführt.\nEin betroffenes Ziel wiederholt den Rettungswurfam\nEnde jedes seiner Züge. Bei einem Erfolg endet der Effekt.", classes: ["bard","wizard","sorcerer"], isDefault: true },
  { id: 'verleihen_dornenwuchs', name: 'Verleihen.         Dornenwuchs', level: 2, school: 'Transmutation', page: 253, details: "Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (sieben Dornen) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nIn einem Radius von sechs Metern um einen Punkt in\nReichweite wird der Boden von harten Stacheln und Dornen\nüberwuchert. Der Bereich wird für die Wirkungsdauer\nzu schwierigem Gelände. Bewegt sich eine Kreatur in\noder durch den Bereich, so erleidet sie pro zurückgelegten\n1,5 Metern 2WA Stichschaden.\nDie      Verwandlung des Bodens ist als natürlich getarnt\nJede Kreatur, die den Bereich beim Wirken des Zaubers nicht\nsehen kann, muss die Suchen-Aktion ausführen und einen\nWeisheitswurf (Überlebenskunst oder Wahrnehmung)\ngegen deinen Zauberrettungswurf‘SG ausführen. Bei einem\nErfolg erkennt sie das Gelände vor dem Betreten als\ngefährlich.", classes: ["ranger"], isDefault: true },
  { id: 'verschonung_der', name: 'Verschonung der', level: 0, school: 'Nekromantie', page: 329, details: "Zeitaufwand: Aktion | Reichweite: 4,5 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nWähle eine Kreatur in Reichweite aus, deren T\npunkte auf O gesunken sind, die jedoch noch nicht tot ist.\nDie Kreatur wird stabil.\nZaubertrick-Aufwertung: Die Reichweite wird jeweils\nverdoppelt, wenn du die 5. (neun Meter), die 11. (18 Meter)\nund die 17. (36 Meter) S ufe erreichst.", classes: ["druid"], isDefault: true },
  { id: 'verschonung_der_sterbenden', name: 'Verschonung Der Sterbenden', level: 0, school: 'Nekromantie', page: 329, details: "Zeitaufwand: Aktion | Reichweite: 4,5 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar\n\nWähle eine Kreatur in Reichweite aus, deren T\npunkte auf O gesunken sind, die jedoch noch nicht tot ist.\nDie Kreatur wird stabil.\nZaubertrick-Aufwertung: Die Reichweite wird jeweils\nverdoppelt, wenn du die 5. (neun Meter), die 11. (18 Meter)\nund die 17. (36 Meter) S ufe erreichst.", classes: ["druid","cleric"], isDefault: true },
  { id: 'verschwimmen', name: 'Verschwimmen', level: 1, school: 'Illusion', page: 329, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDein Körper wird unscharf. Für die Wirkungsdauer\nKreaturen bei Angriffswürfen gegen dich im Nachteil.\nAngreifer, die dich mit Blindsicht oder Wahrer Blick\nwahrnehmen,        sind gegen diesen Effekt immun.", classes: ["sorcerer","wizard"], isDefault: true },
  { id: 'verstaendigung', name: 'Verständigung', level: 3, school: 'Erkenntnis', page: 329, details: "Zeitaufwand: Aktion | Reichweite: Unbegrenzt | Komponenten: V, G, M (ein Stück Kupferdraht) | Wirkungsdauer: Unmittelbar\n\nDu sendest eine kurze Botschaft von höchstens 25 Worten\nan eine Kreatur, der du begegnet bist oder die dir von\n‚jemandem beschrieben wurde, der ihr begegnet ist. Das Ziel\nhört die Botschaft in seinem Kopf, erkennt dich als Absender,\nsofern es dich kennt, und kann auf gleiche Weise sofort\nantworten. Der Zauber ermöglicht dem Ziel, die Bedeutung\ndeiner Botschaft zu verstehen.\nDu kannst die Botschaft über beliebige Entfernungen und\nsogar auf andere Existenzebenen senden. Wenn sich das Ziel\njedoch auf einer anderen Ebene befindet als du, besteht ein\nRisiko von fünf Prozent, dass die Botschaft nicht ankommt.\nIst dies der Fall, so weißt du, dass sie nicht angekommen ist.\nWenn eine Kreatur deine Botschaft erhalten hat, kann\nsie für die nächsten acht Stunden verhindern, dass du sie\nerneut mit diesem Zauber erreichst. Versuchst du in diesem\nFall, ihr eine weitere Botschaft zu senden, so erfährst du,\ndass du blockiert wurdest, und der Zauber scheitert.", classes: ["bard","cleric","wizard"], isDefault: true },
  { id: 'verstricken', name: 'Verstricken', level: 1, school: 'Beschwörung', page: 329, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nIn einem quadratischen Bereich mit sechs Metern\nKantenlänge in Reichweite wachsen greifende Pflanzen\naus dem Boden. Diese Pflanzen verwandeln den Boden im\nBereich für die Wirkungsdauer in schwieriges Gelände.\nWenn der Zauber endet, verschwinden sie.\nJede Kreatur außer dir, die sich in dem Bereich befindet,\nwenn du den Zauber wirkst, muss einen Stärkerettungswurf\nbestehen, oder sie ist festgesetzt, bis der Zauber endet.\nEine festgesetzte Kreatur kann mit einer Aktion einen\nStärkewurf (Athletik) gegen deinen Zauberrettungswurf-\nSG ausführen. Bei einem Erfolg befreit sie sich von\nden greifenden Pflanzen und ist nicht mehr von ihnen\nfestgesetzt.", classes: ["druid","ranger"], isDefault: true },
  { id: 'vertrauten_finden', name: 'Vertrauten finden', level: 1, school: 'Beschwörung', page: 329, details: "Zeitaufwand: ] Stunde oder Ritual | Reichweite: 3 Meter | Komponenten: V, G, M (brennender Weihrauch im Wert\n\nvon mindestens 10 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu erhältst die Dienste eines Vertrauten - eines Geistes,\nder eine Tiergestalt deiner Wahl annimmt: Eidechse,\nEule, Falke, Fledermaus, Frosch, Katze, Oktopus, Rabe,\nRatte, Spinne, Wiesel oder ein anderes Tier mit einem\nHerausforderungsgrad von 0. Der Vertraute erscheint in\neinem freien Bereich in Reichweite. Er hat die Spielwerte der\n‚gewählten Gestalt (siehe Anhang B), ist jedoch tatsächlich\nein celestisches Wesen, ein Feenwesen oder ein Unhold\n(nach deiner Wahl) und kein Tier. Dein Vertrauter agiert\nunabhängig von dir, befolgt aber deine Befehle.\nTelepathische Verbindung: Solange sich dein Vertrauter\nim Abstand von bis zu 30 Metern von dir befindet, kannst\ndu telepathisch mit ihm kommunizieren. Zudem kannst\ndu als Bonusaktion bis zum Beginn deines nächsten Zugs\ndurch die Sinne des Vertrauten hören und sehen. Dabei\nkannst du auch etwaige Spezialsinne des Vertrauten nutzen.\nWenn du einen Zauber mit Berührungsreichweite wirkst,\nkann dein Vertrauter die Berührung ausführen. Dazu muss\ner sich im Abstand von bis zu 30 Metern von dir befinden\nund die Berührung als Reaktion ausführen, wenn du den\nZauber wirkst.\nraute ist mit dir und deinen Verbündeten\nverbündet. Er würfelt seine eigene Initiative aus und handelt\nin seinem eigenen Zug. Ein Vertrauter kann nicht angreifen,\njedoch andere Aktionen normal ausführe:\nVerschwinden des Vertrauten: Sinken die Trefferpunkte\ndes Vertrauten auf0, so verschwindet er. Er erscheint\nwieder, wenn du den Zauber erneut wirkst. Als magische\nAktion kannst du den Vertrauten vorübergehend verwerfen\nund in eine Taschendimension schicken. Alternativ kannst\ndu ihn für immer verwerfen. Wenn du deinen Vertrauten\nKAPITEL     7 | ZAUBER\nvorübergehend verworfen hast, kannst du ihn als magische\nAktion in einem freien Bereich im Abstand von bis zu\nneun Metern von dir wieder erscheinen lassen. Wann\nimmer die Trefferpunkte des Vertrauten auf O sinken oder\nder Vertraute in einer Taschendimension verschwindet,\nbleibt alles,   was er getragen oder gehalten hat, in seinem\nBereich liegen.\nNur ein Vertrauter: Du kannst nur jeweils einen\nVertrauten haben. Wirkst du diesen Zauber, während\ndu einen Vertrauten hast, so lässt du diesen stattdessen\neine neue verfügbare Gestalt annehmen.", classes: ["wizard"], isDefault: true },
  { id: 'verwandlung', name: 'Verwandlung', level: 4, school: 'Transmutation', page: 330, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (Kokon einer Raupe) | Wirkungsdauer: Konzentration, bis zu ] Stunde\n\nDu versuchst, eine Kreatur in Reichweite, die du sehen\nkannst, in ein Tier zu verwandeln. Das Ziel muss einen\nWeisheitsrettungswurf bestehen, oder es nimmt für\ndie Wirkungsdauer eine Tiergestalt an. Dabei kann\nes sich um ein beliebiges Tier deiner Wahl handeln,\ndessen Herausforderungsgrad nicht höher als der des\nZiels ist (wenn das Ziel keinen Herausforderungsgrad\nhat, verwende seine Stufe). Die Spielwerte des Ziels\nwerden vom Wertekasten des Tieres ersetzt. Das Ziel\nbehält jedoch Gesinnung, Persönlichkeit, Kreaturentyp,\n330   KAPITEL         7 | ZAUBER\nEin ORACHENBLÜTIGER DRUIDE\\\' HÄLT\nTOBENDe GNoLLe Mir VERSTRIEKEN    Aur\nTrefferpunkte sowie      Trefferpunktewürfel bei. Beispiele\nfür Wertekästen von Tieren findest du in Anhang B.\nDas Ziel erhält eine Anzahl von temporären Treffer-\npunkten, die der Anzahl von Trefferpunkten der Tiergestalt\nentspricht. Der Zauber     endet beim Ziel vorzeitig, wenn\nes keine temporären Trefferpunkte übrig hat. Wenn\nnach dem Ende der Verwandlung von diesen temporären\nTrefferpunkten noch welche übrig sind, verschwinden sie.\nDas Ziel kann nur Aktionen ausführen, die in seiner\nneuen Gestalt anatomisch möglich sind. Es kann weder\nsprechen noch Zauber wirken.\nDie Ausrüstung des Ziels verschmilzt mit seiner neuen\nGestalt. Die Kreatur kann die Ausrüstung nicht verwenden\noder anderweitig nutzen.\nuberer)", classes: ["bard"], isDefault: true },
  { id: 'verwirrung', name: 'Verwirrung', level: 4, school: 'Verzauberung', page: 263, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 27 Meter\nKomponenten: V, G, M (drei Nussschalen)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nJede Kreatur in einer Kugel mit einem Radius von drei\nMetern um einen Punkt deiner Wahl in Reichweite muss\neinen Weisheitsrettungswurf bestehen, oder sie kann\nweder Bonusaktionen noch Reaktionen ausführen und\nmuss zu Beginn jedes ihrer Züge mit IWIO würfeln,\num anhand der nachstehenden Tabelle ihr Verhalten\nin diesem Zug zu bestimmen.\nVerhalten im Zug\nDas Ziel führt keine Aktion aus und verwendet seine\ngesamte Bewegungsrate, um sich zu bewegen\nWürfle die Richtung mit IW4 aus: 1: Norden, 2: Osten;\n3: Süden, 4: Westen\nDas Ziel bewegt sich nicht und führt keine Aktionen\naus\n7-8 Das Ziel bewegt sich nicht. Es führt die Angriffsaktion\naus, um einen Nahkampfangriff\nKreatur in Reichweite auszuführen. Wenn sich keine\nKreaturen in Reichweite befinden, führt das Ziel keine\nAktionen aus\n9-10   Das Ziel wählt sein Verhalten selbst aus\nEin betroffenes Ziel wiederholt den Rettungswu\nEnde jedes seiner Züge. Bei einem Erfolg endet der\nbei diesem iel\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 4. wird der Radius der Kugel\num 1,5 Meter erhöht", classes: ["bard","wizard"], isDefault: true },
  { id: 'verwuenschen', name: 'Verwünschen', level: 1, school: 'Verzauberung', page: 331, details: "Zeitaufwand: Bonusaktion | Reichweite: 27 Meter | Komponenten: V, G, M (versteinertes Auge eines Molchs) | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu verfluchst eine Kreatur in Reichweite, die du sehen\nkannst. Für die Wirkungsdauer     fügst du dem Ziel, wann\nimmer du es mit einem Angriffswurf triffst,\nnekrotischen Schaden zu.    Wähle außerdem\naus, wenn du den Zauber wirkst. Das Ziel ist bei allen\nentsprechenden Attributswürfen im Nachteil.\nWenn die Trefferpunkte des Ziels auf O sinken, bevor\nder Zauber endet, kannst du in deinen folgenden Zügen\neine Bonusaktion ausführen, um eine andere Kreatur\nzu verfluchen.\nVerwenden von Zauberplätzen höheren Grade:\nDeine Konzentration kann länger andauern: bei einem\nZauberplatz des 2. Grades t           Stunden, bei einem\nZauberplatz des 3. und 4. Grades bis zu acht Stunden und\nbei einem Zauberplatz ab dem 5. Grad bis zu 24 Stunden\ngegen eine zufällige", classes: ["warlock"], isDefault: true },
  { id: 'vollstaendige_genesung', name: 'Vollständige Genesung', level: 5, school: 'Abwehr', page: 331, details: "Waldläufer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (Diamantstaub im Wert von\nmindestens 100 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu berührst eine Kreatur und hebst auf magische Art\neinen der folgenden Effekte bei ihr auf:\n+ 1 Erschöpfungsstufe\ninen der Zustände Bezaubert oder Versteinert\n+ Einen Fluch oder die Einstimmung des Ziels auf einen\nverfluchten magischen Gegenstand\n+ Jegliche Verringerung eines der Attributswerte des Ziels\n+ Jegliche Verringerung des Trefferpunktemaximums des\nZiels\nitzlich IW6\nein Attribut\nKAPITEL      7 | ZAUBER   331\nEin ZAUBERWIRKER KÖNNTE", classes: ["bard","cleric","paladin","ranger"], isDefault: true },
  { id: 'vorahnung', name: 'Vorahnung', level: 2, school: 'Erkenntnis', page: 332, details: "Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (besonders markierte Stöcke,\n\nKnochen, Karten oder andere Weissagungsgegenstände\nim Wert von mindestens 25 GM)\nWirkungsdauer: Unmittelbar\nDu erhältst ein Omen von einem außerweltlichen Wesen\nzum Ergebnis eines Vorhabens, das innerhalb der nächsten\n30 Minuten geplant ist. Der SL wählt das Omen aus der\nTabelle „Omen“ aus.\nOMEN\nOmen                 Ergebnis des Vorhabens\nWohl                 Gut\nWehe                 Schlecht\nWohl und Wehe        Gut und schlecht\nGleichgültig         Weder gut noch schlecht\nWÄCHTER\nDer Zauber berücksichtigt keinerlei Umstände wie andere\nZauber, die das Ergebnis ändern könnten.\nWenn du den Zauber vor einer langen Rast häufiger als\neinmal wirkst, erhöht dies das Risiko, keine Antwort zu\nerhalten, mit jedem Wirken nach dem ersten um jeweils\n25 Prozent.", classes: ["druid","cleric","wizard"], isDefault: true },
  { id: 'voraussicht', name: 'Voraussicht', level: 9, school: 'Erkenntnis', page: 332, details: "Magier)\nZeitaufwand: ] Minute\nReichweite:  Berührung\nKomponenten: V, G, M (eine Kolibrifeder)\nWirkungsdauer: 8 Stunden\nDu berührst eine bereitwillige Kreatur und verleihst ihr\ndie eingeschränkte Fähigkeit, in die unmittelbare Zukunft\nzu blicken. Für die Wirkungsdauer ist das Ziel bei W20-\nPrüfungen im Vorteil, und andere Kreaturen sind bei\n332   KAPITEL         7 | ZAUBER\nAngriffswürfen gegen das Ziel im Nachteil. Der Zauber\nendet vorzeitig, wenn du ihn erneut wirkst.", classes: ["bard","warlock"], isDefault: true },
  { id: 'vorbestimmtes_trugbild', name: 'Vorbestimmtes Trugbild', level: 6, school: 'Illusion', page: 332, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (Jadestaub im Wert von mindestens\n\n25 GM)\nWirkungsdauer: Bis der Zauber gebannt wird\nDu erschaffst die Illusion eines Gegenstands, einer Kreatur\n‚oder eines anderen sichtbaren Phänomens in Reichweite,\ndie von einem bestimmten Auslöser aktiviert wird. Bis dahin\nist die Illusion nicht wahrnehmbar.         darf nicht größer als\nein Würfel mit neun Metern Kantenlänge sein. Beim Wirken\ndes Zaubers bestimmst du, wie sich die Illusion verhält\nund welche Geräusche sie macht. Diese vorbestimmte\nDarbietung kann bis zu fünf Minuten andauern.\nTritt der festgelegte Auslöser auf, so entsteht die Illusion\nund verhält sich auf die von dir beschriebene Weise. Sobald\ndie Illusion ihre Darbietung beendet hat, verschwindet sie\nund ist zehn Minuten lang inaktiv. Danach kann sie erneut\naktiviert werden.\nDer Auslöser kann beliebig allgemein oder detailliert sein.\nEr muss jedoch auf sichtbaren und hörbaren Phänomenen\nbasieren, die im Abstand von bis zu neun Metern um den\nBereich auftreten. Beispielsweise könntest du eine Illusion\ndeiner selbst erschaffen, die andere davor warnt, eine T\nmit einer Falle zu öffnen.\nPhysische Interaktionen mit dem Abbild enttarnen es\nals illusionär, da Dinge es einfach durchdringen können.\nEine Kreatur, die das Abbild mit der Studieren-Aktion\nuntersucht, kann mit einem erfolgreichen Intelligenzwurf\n(Nachforschungen) gegen deinen Zauberrettungswurf-SG\nerkennen, dass es sich um eine Illusion handelt. Erkennt\neine Kreatur die Illusion als solche, so wird das Abbild für\nsie durchscheinend, und sämtliche Geräusche klingen für\nsie hohl.", classes: ["bard","wizard"], isDefault: true },
  { id: 'waechter_und_hueter', name: 'Wächter Und Hüter', level: 6, school: 'Abwehr', page: 332, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (ein Silberstab im Wert von\n\nmindestens 10 GM)\nWirkungsdauer: 24 Stunden\nDu erschaffst einen Schutz, der einen Bereich von bis zu\n232 Quadratmetern auf dem Boden abdeckt. Der geschützte\nBereich kann bis zu sechs Meter hoch sein. Du kannst\nihn als Quadrat mit 15 Metern Kantenlänge, als hundert\naneinandergrenzende Quadrate mit 1,5 Metern Kantenlänge\n‚oder als 25 aneinandergrenzende Quadrate mit drei Metern\nKantenlänge formen.\nWenn du diesen Zauber wirkst, kannst du Individuen\nbestimmen, die von seinen Effekten nicht betroffen sind.\nDu kannst auch ein Kennwort festlegen, das den Sprecher\ngegen die Effekte immunisiert, wenn es im Abstand von bis\nzu 1,5 Metern vom geschützten Bereich ausgesprochen wird.\nDer Zauber erzeugt im geschützten Bereich die unten\n‚genannten Effekte. Magie bannen hat keinen Effekt auf\nWächter und Hüter selbst, aber jeder der folgenden Effekte\nkann gebannt werden. Werden alle vier Effekte gebannt,\nso endet Wächter und Hüter. Wenn du den Zauber 365 Tage\nlang täglich auf denselben Bereich wirkst, bleibt er\nbis     seine Effekte aufgelöst werden.\nKorridore: Alle geschützten Korridore sind mit Nebel\nerfüllt und dadurch komplett verschleiert. Außerdem\nbesteht an jeder Kreuzung oder Abzweigung eine Chance\nvon 50 Prozent, dass eine Kreatur (außer dir selbst) glaubt,\nin die entgegengesetzte Richtung zu gehen.\nTreppen: Alle Treppen im geschützten Bereich werden\nvon der Decke bis zum Boden von Spinnennetzen blockiert,\nso wie beim Zauber Netz. Wenn die Fäden zerstört werden,\nwachsen sie für die Wirkungsdauer von Wächter und Hüter\ninnerhalb von zehn Minuten nach.\nTüren: Alle Türen im geschützten Bereich sind auf\nmagische Art verschlossen, wie durch den Zauber Arkanes\nSchloss. Außerdem kannst du bis zu zehn Türen mit einer\nIllusion verbergen, sodass sie als normale Wand erscheinen.\n‚Andere Zaubereffekte: Platziere einen der folgenden\nmagischen Effekte im geschützten Bereich\n« Einflüsterungin einem Würfel mit 1,5 Metern Kantenlänge.\nJede Kreatur, die den Würfel betritt, erhält die\nEinflüsterung mental\n» Magischer   Mund an zwei Orten\n. Stinkende Wolke an zwei Orten (solange Wächter und Hüter\nwirkt, kehren die Dämpfe nach zehn Minuten zurück,\nwenn sie aufgelöst werden)\nRR\nOLIATH-KLERIKER WIRKT Im KamPr GEGEN\nWArFE.DES GLäunens\n- Tanzende Lichter in vier Korridoren mit einem einfachen\nMuster, das die Lichter für die Wirkungsdauer von\nWächter   und Hüter wiederholen\n« Windstoß in einem Korridor oder Raum (der Wind weht\nfür die Wirkungsdauer kontinuierlich)\nwirksam,", classes: ["bard","wizard"], isDefault: true },
  { id: 'waende_passieren', name: 'Wände Passieren', level: 4, school: 'Transmutation', page: 334, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Prise Sesamkörner) | Wirkungsdauer: 1 Stunde\n\nAn einem Punkt in Reichweite auf einer Oberfläche aus\nHolz, Gips oder Stein (beispielsweise eine Mauer, eine\nDecke oder ein Fußboden), den du sehen kannst, erscheint\nein Durchgang, der für die Wirkungsdauer bestehen bleibt.\nDu bestimmst die Ausmaße des Durchgangs: höchstens\n1,5 Meter breit, 2,4 Meter hoch und sechs Meter tief. Der\nDurchgang macht das umgebende Gebäude nicht instabil.\nWenn der Durchgang verschwindet, gelangen sämtliche\nKreaturen und Gegenstände, die sich noch darin befinden,\nin den freien Bereich, welcher der Oberfläche, auf die der\nZauber gewirkt wurde, am nächsten liegt.", classes: ["wizard"], isDefault: true },
  { id: 'wahre_auferstehung', name: 'Wahre Auferstehung', level: 9, school: 'Nekromantie', page: 334, details: "Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (Diamanten im Wert von 25.000 GM,\n\ndie der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu berührst eine tote Kreatur. Ihr Tod darf höchstens\n200 Jahre zurückliegen, und sie darf nicht an Alters\nschwäche gestorben sein. Die Kreatur wird mit allen\nTrefferpunkten wiederbelebt.\nDieser Zauber schließt alle Wunden, neutralisiert\njedes Gift, heilt alle magischen Ansteckungen und bannt\nsämtliche   Flüche, unter denen die Kreatur zum Zeitpunkt\nihres Todes gelitten hat. Beschädigte oder fehlende Organe\nund Gliedmaßen werden ersetzt. Wenn die Kreatur untot\nwar, wird ihre nichtuntote Gestalt wiederhergestellt.\nDer Zauber kann einen neuen Körper erschaffen, wenn\nder ursprüngliche Körper nicht mehr existiert. In diesem\nFall musst du den Namen der Kreatur aussprechen. Die\nKreatur erscheint dann in einem freien Bereich deiner\nWahl im Abstand von bis zu drei Metern von dir.", classes: ["druid","cleric"], isDefault: true },
  { id: 'wahre_verwandlung', name: 'Wahre Verwandlung', level: 9, school: 'Transmutation', page: 334, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Tropfen Quecksilber, ein Stück\n\nGummiarabikum und eine Rauchschwade)\nWirkungsdauer: Konzentration, bis zu 1 Stunde\nWähle ein Ziel - eine Kreatur oder einen nichtmagischen\nGegenstand - in Reichweite aus, das du sehen kannst\nEine Kreatur verwandelt sich in eine andere Kreatur oder\neinen nichtmagischen Gegenstand. Ein Gegenstand, der\nweder getragen noch gehalten werden darf, verwandelt\nsich in eine Kreatur. Die Verwandlung bleibt für die\nWirkungsdauer bestehen, sofern das Ziel nicht stirbt oder\nzerstört wird. Wenn du allerdings deine Konzentration\nauf diesen Zauber für die gesamte Wirkungsdauer\naufrechterhältst, wirkt der Zauber, bis er gebannt wird.\nine nicht bereitwillige Kreatur kann einen Weisheits\nrettungswurf ausführen. Bei einem Erfolg ist sie nicht von\ndiesem Zauber betroffen.\nKreaturin Kreatur: Verwandelst du eine Kreatur in\neine andere Kreatur, so kannst du eine beliebige Gestalt\nwählen, deren Herausforderungsgrad nicht höher ist\nals der Herausforderungsgrad oder die Stufe des Ziels.\nDie Spielwerte des Ziels werden durch den Wertekasten der\nneuen Gestalt ersetzt. Das Ziel behält jedoch Trefferpunkte,\nTrefferpunktewürfel, Gesinnung und Persönlichkeit bei.\nDas Ziel erhält eine Anzahl von temporären Treffer-\npunkten, die der Anzahl von Trefferpunkten der neuen\nGestalt entspricht. Wenn nach dem Ende der Verwandlung\nvon diesen temporären Trefferpunkten noch welche übrig\nsind, verschwinden sie.\nKAPIT           ZAUBER\nDas Ziel kann nur Aktionen ausführen, die in seiner\nneuen Gestalt anatomisch möglich sind. Es kann weder\nsprechen noch Zauber wirken.\nDie Ausrüstung des Ziels verschmilzt mit seiner\nneuen Gestalt. Die Kreatur kann die Ausrüstung nicht\nverwenden oder anderweitig nutzen.\nGegenstand in Kreatur: Du kannst einen Gegenstand in\neine beliebige Kreatur verwandeln, sofern die Kreatur nicht\ngrößer als der Gegenstand ist und ihr Herausforderungsgrad\nhöchstens 9 beträgt. Die Kreatur ist dir und deinen\nVerbündeten gegenüber freundlich gesinnt. Im Kampf ist\nsie unmittelbar nach dir am Zug, und sie gehorcht deinen\nBefehlen.\nWenn der Zauber länger als eine Stunde andauert,\nkannst du die Kreatur nicht mehr kontrollieren. Sie kann\ndir freundlich gesinnt bleiben,je nachdem, wie du sie\nbehandelt hast.\nKreatur in Gegenstand: Verwandelst du eine Kreatur in\neinen Gegenstand, so verwandelt sie sich mit allem, was\nsie trägt und in der Hand hält. Der Gegenstand darf nicht\ngrößer sein als die Kreatur. Die Spielwerte der Kreatur\nwerden zu denen des Gegenstands. Wenn der Zauber\nendet und das Ziel wieder seine ursprüngliche Gestalt\nannimmt, besitzt es keine Erinnerungen an die Zeit,\ndie es als Gegenstand verbracht hat.", classes: ["bard","warlock","wizard"], isDefault: true },
  { id: 'wahrer_blick', name: 'Wahrer Blick', level: 6, school: 'Erkenntnis', page: 334, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (Pilzpulver im Wert von mindestens\n25 GM, das der Zauber verbraucht)\nWirkungsdauer: 1 Stunde\nFür die Wirkungsdauer hat eine bereitwillige Kreatur,\ndie du berührst, Wahrer Blick mit einer Reichweite von\n36 Metern.", classes: ["bard","cleric","sorcerer","wizard"], isDefault: true },
  { id: 'wankendmachendes_niederstrecken', name: 'Wankendmachendes Niederstrecken', level: 4, school: 'Verzauberung', page: 335, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst,\n\nwenn du eine Kreatur mit einer Nahkampfwaffe\noder einem waffenlosen Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: Unmittelbar\nDas Ziel erleidet durch den Angriff zusätzlich\nAW6 psychischen Schaden und muss einen\nWeisheitsrettungswurf bestehen, oder es ist bis\nzum Ende deines nächsten Zugs betäubt.\nVerwenden von Zauberplätzen höheren Grades:\nFür jeden Zauberplatzgrad über dem 4. wird der\nzusätzliche Schaden um IW6 erhöht.", classes: ["paladin"], isDefault: true },
  { id: 'wasser_atmen', name: 'Wasser atmen', level: 3, school: 'Transmutation', page: 335, details: "Zauberer)\nZeitaufwand: Aktion oder Ritual\nReichweite: 9 Meter\nKomponenten: V, G, M (ein kurzes Schilfrohr)\nWirkungsdauer: 24 Stunden\nBis zu zehn bereitwillige Kreaturen deiner Wahl in\nReichweite können für die Wirkungsdauer unter\nWasser atmen. Betroffene Kreaturen verfügen\nweiterhin über ihre normale Atmung.", classes: ["druid","ranger","sorcerer"], isDefault: true },
  { id: 'wasser_erschaffen_oder_zerstoeren', name: 'Wasser Erschaffen Oder Zerstören', level: 0, school: 'Transmutation', page: 335, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Mischung\n\naus Wasser und Sand)\nWirkungsdauer: Unmittelbar\nDu führst eine der folgenden Handlungen aus:\nWasser erschaffen: Du erschaffst bis zu 40 Liter sauberes\nWasser in einem offenen Behälterin Reichweite.\nAlternativ geht das Wasser als Regen in einem Würfel\nmit neun Metern Kantenlänge in Reichweite nieder und\nlöscht dort offene Flammen.\nWasser zerstören: Du zerstörst bis    zu 40 Liter Wasser\nin einem offenen Behälter in Reichweite. Alternativ\nzerstörst du Nebel in einem Würfel mit neun Metern\nKantenlänge in Reichweite.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. kannst du zusätzliche\n40 Liter Wasser erschaffen oder zerstören oder die\nKantenlänge des Würfels um 1,5 Meter erhöhen.\nZaUBER wıE Wasser ATMEN UND\nWASSERWANDELN SIND BEI ABSTECHERN\nIN AQUATISCHE GEGENDEN NÜTZLICH", classes: ["druid","cleric"], isDefault: true },
  { id: 'wasser_kontrollieren', name: 'Wasser kontrollieren', level: 4, school: 'Transmutation', page: 335, details: "Zeitaufwand: Aktion | Reichweite: 90 Meter | Komponenten: V, G, M (eine Mischung aus Wasser und Staub) | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nFür die Wirkungsdauer kontrollierst du jedes Gewässer\nin einem Bereich deiner Wahl, der einem Würfel mit bis\nzu 30 Metern Kantenlänge entspricht, und nutzt dabei\neinen der folgenden Effekte. Als magische Aktion in\ndeinen folgenden Zügen kannst du den gleichen Effekt\nwiederholen oder einen anderen auswä\nFluss umlenken: Du bewirkst, dass sich fließendes\nWasser im Bereich in eine Richtung deiner Wahl bewegt,\nselbst wenn es dafür    über Hindernisse,   an Wänden   empor\noder in andere unwahrscheinliche Richtungen strömen\nmuss. Das Wasser im Bereich bewegt sich nach deinen\nVorgaben. Sobald es jedoch den Bereich des Zaubers\nverlässt, fließt es wieder je nach Gelände. Das Wasser\nströmt in die Richtung deiner Wahl, bis der Zauber endet\noder du einen anderen Effekt auswählst.\nFlut: Du lässt den Wasserspiegel aller stehenden Gewässer\nim Bereich um bis zu sechs Meter ansteigen. Wenn du einen\nBereich in einem größeren Gewässer auswählst, erschaffst\ndu stattdessen eine sechs Meter hohe Welle, die sich von\neiner Seite des Bereichs zum anderen bewegt und dann\nbricht. Alle Fahrzeuge von höchstens riesiger Größe im\nWeg der Welle werden mit ihr zur anderen Seite bewegt.\nKAPITEL   7 | ZAUBER     335\nWenn ein solches Fahrzeug von der Welle getroffen wird,\nbesteht eine Chance von 25 Prozent, dass es kentert.\nDer Wasserspiegel bleibt erhöht, bis der Zauber endet\n‚oder du einen anderen Effekt auswählst. Wenn dieser\nEffekt eine Welle erzeugt, wiederholt sich diese zu Beginn\ndeines nächsten Zugs, solange der Flut-Effekt anhält.\nWasser teilen: Du teilst das Wasser im Bereich und\nerschaffst einen Graben, der sich durch den Wirkungs-\nbereich zieht. Das Wasser ragt auf beiden Seiten wie eine\nMauer auf. Der Graben bleibt bestehen, bis der Zauber endet\n‚oder du einen anderen Effekt auswählst. Anschließend füllt\ndas Wasser im Verlauf der nächsten Runde langsam den\nGraben, bis der normale Wasserspiegel wiederhergestell\nWasserstrudel: Du erschaffst einen Wasserstrudel in der\nMitte eines Bereichs von mindestens 15 mal 15 Metern und\neiner Tiefe von 7,5 Metern. Der Strudel bleibt bestehe\nbis du einen anderen Effekt auswählst oder der Zauber\nendet. Er ist 7,5 Meter hoch, an der Basis 1,5 Meter b\nund an der Spitze bis zu 15 Meter breit. Alle Kreature\ndie sich im Wasser im Abstand von bis zu 7,5 Metern um\nStrudel befinden, werden drei Meter weit in seine Rich\n‚gezogen. Wenn eine Kreatur in einem Zug erstmals in den\nBereich des Strudels gelangt oder ihren Zug dort beendet,\nführt sie einen Stärkerettungswurf aus. Scheitert der Wurf,\nso erleidet die Kreatur 2W8 Wuchtschaden. Bei einem\nerfolgreichen Rettungswurf erleidet die Kreatur halb so\nviel Schaden. Eine Kreatur kann nur dann vom Strudel\nwegschwimmen, wenn sie zunächst eine Aktion ausführt,\num sich zu entfernen, und einen Stärkewurf (Athletik)\ngegen deinen Zauberrettungswurf-SG besteht.", classes: ["druid","cleric","wizard"], isDefault: true },
  { id: 'wasserwandeln', name: 'Wasserwandeln', level: 3, school: 'Transmutation', page: 336, details: "Zauberer)\nZeitaufwand: Aktion oder Ritual\nReichweite: 9 Meter\nKomponenten: V, G, M (ein Stück Kork)\nWirkungsdauer: 1 Stunde\nDieser Zauber verleiht die Fähigkeit, sich über flüssige\nOberflächen zu bewegen, darunter Wasser, Säure,\nSchlamm, Schnee, Treibsand oder Lava, als handele es\nsich um ungefährlichen, festen Boden (Kreaturen, die\nsich über geschmolzene Lava bewegen, können jedoch\ntrotzdem Hitzeschaden erleiden). Bis zu zehn bereitwillige\nKreaturen deiner Wahl in Reichweite erhalten für die\nWirkungsdauer diese Fähigkeit.\nEin betroffenes Ziel muss eine Bonusaktion ausführen,\num von der Oberfläche der Flüssigkeit in die Flüssigkeit\nzu gelangen und umgekehrt. Wenn das Ziel jedoch in den\nBereich fällt, gelangt es automatisch durch die Oberfläche\nin die Flüssigkeit darunter.", classes: ["cleric","druid","ranger","sorcerer"], isDefault: true },
  { id: 'weg_finden', name: 'Weg Finden', level: 6, school: 'Erkenntnis', page: 336, details: "Zeitaufwand: 1 Minute | Reichweite: Selbst | Komponenten: V, G, M (ein Satz Weissagungsgegenstände\n\nwie Karten oder Runen im Wert von mindestens 100 GM)\nWirkungsdauer: Konzentration, bis zu 1 Tag\n336   KAPITEL     7 | ZAUBER\nDu spürst auf magische Art den direktesten physischen Weg\nzu einem Ort, den du nennst. Der Ort muss dir bekannt sein.\nDer Zauber scheitert, wenn du ein Ziel auf einer anderen\nExistenzebene, ein bewegtes Ziel (beispielsweise eine mobile\nFestung) oder ein unspezifisches Ziel (beispielsweise\n„Hort eines grünen Drachen“) nennst.\nWährend der Wirkungsdauer weißt du, wie weit der\nZielort entfernt ist und in welcher Richtung er liegt, sofern\ndu dich auf derselben Existenzebene befindest. Wann\nimmer du unterwegs eine Wahl zwischen verschiedenen\nWegen hast, weißt du, welcher Weg der direkteste ist.\nt ist.", classes: ["bard","druid","cleric"], isDefault: true },
  { id: 'weihen', name: 'Weihen', level: 5, school: 'Abwehr', page: 336, details: "n,\nZeitaufwand: 24 Stunden\nreit\nReichweite: Berührung\nKomponenten: V, G, M (Weihrauch im Wert von mindestens\nn,\n1.000 GM, den der Zauber verbraucht)\nden\ntung\nWirkungsdauer: Bis der Zauber gebannt wird\nDu berührst einen Punkt und erfüllst den Bereich um ihn\nherum mit heiliger oder unheiliger Macht. Der Bereich\nkann einen Radius von bis zu 18 Metern haben. Wenn\ndazu ein Bereich gehört, der bereits unter dem Effekt von\nWeihen steht, scheitert der Zauber. Im betroffenen Bereich\nwirken folgende Effekte.\nGeheiligter Schutz:     Wähle beliebige der folgenden\nKreaturentypen aus: Aberration, celestisches Wesen,\nElementar, Feenwesen, Unhold oder Untoter. Kreaturen des\nausgewählten Typs können den Bereich nicht willentlich\nbetreten, und Kreaturen innerhalb des Bereichs, die von\nsolchen Wesen besessen, bezaubert oder verängstigt sind,\nsind innerhalb des Bereichs nicht von ihnen besessen,\nbezaubert oder verängstigt.\nZusätzlicher Effekt: Du bindest einen z       lichen Effekt\naus der folgenden Liste an den Bereich:\nAnfälligkeit: Kreaturen der von dir ausgewählten Typen\nsind anfällig für eine Schadensart deiner Wahl, solange\nsie sich im Bereich aufhalten.\nDunkelheit: Dunkelheit erfüllt den Bereich. Weder\nirliches noch magisches Licht durch Zauber eines\nniedrigeren Grades als dem dieses Zaubers kann den\nBereich erhellen.\nExtradimensionale Interferenz: Kreaturen der von dir\nausgewählten Typen können nicht mittels Teleportation\n‚oder auf extradimensionale oder interplanare Art in den\nBereich oder aus ihm heraus gelangen.\nFriedliche Ruhe: Leichen innerhalb des Bereichs können\nnicht in Untote verwandelt werden.\nFurcht: Kreaturen der von dir ausgewählten Typen sind\nverängstigt, solange sie sich im Bereich aufhalten.\nMut: Kreaturen der von dir ausgewählten Typen können\nnicht verängstigt werden, solange sie sich im Bereich\naufhalten.\nResistenz: Kreaturen der von dir ausgewählten Typen\nsind resistent gegen eine Schadensart deiner Wahl,\nsolange sie sich im Bereich aufhalten.\nStille: Geräusche können weder in den Bereich hinein- noch\naus ihm herausdringen.\nTageslicht: Helles Licht erfüllt den Bereich. Magische\nDunkelheit durch Zauber eines niedrigeren Grades als\ndem dieses Zaubers kann den Bereich nicht verdunkeln.\nZungen: Kreaturen der von di                Iten Typen\nkönnen mit allen and\nkommunizieren, auch wenn sie keine gemeinsame\nSprache sprechen.", classes: ["cleric"], isDefault: true },
  { id: 'weissagung', name: 'Weissagung', level: 4, school: 'Erkenntnis', page: 332, details: "Zeitaufwand: Aktion oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (Weihrauch im Wert von mindestens\n\n25 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDieser   Zauber bringt dich mit einem Gott oder dem\nDiener eines Gottes   in Kontakt.   Du stellst eine Frage\nzu einem bestimmten Ziel, einem Ereignis oder einer\nAktivität der kommenden sieben Tage. Der SL antwortet\nwahrheitsgemäß in Form eines kurzen Satzes oder eines\nkryptischen Reims. Der Zauber berücksichtigt keinerlei\nUmstände, die das Ergebnis ändern könnten, beispielsweise\ndas Wirken anderer Zauber.\nWenn du den Zauber vor einer langen Rast häufiger als\neinmal wirkst, erhöht dies das Risiko, keine Antwort zu\nerhalten, mit jedem Wirken nach dem ersten um jeweils\n25 Prozent.\nReichweite:\nWEIN MESSINGDRACHE wıRKT WETTERKONTROLLE,\nUM EINE SIEDLUNG voR EINEM VERNICHTENDEN\nSTURM ZU BEWÄHREN.", classes: ["cleric","druid"], isDefault: true },
  { id: 'wesen_beschwoeren', name: 'Wesen Beschwören', level: 7, school: 'Beschwörung', page: 249, details: "Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 10 Minuten\n\nDu beschwörst einen Geist aus den Oberen Ebenen, der\nsich als Lichtsäule in einem zwölf Meter hohen Zylinder\nmit einem Radius von drei Metern um einen Punkt in\nReichweite manifestiert. Wähle bei jeder Kreatur im\nZylinder, die du sehen kannst, eine der folgenden Arten\nvon Licht aus, von der sie beschienen wird:\nHeilendes Licht: Das Ziel erhält Trefferpunkte in Höhe von\n4WI2 plus deinem Zauberwirken-Attributsmodifikator\nzurück.\nSengendes Licht: Das Ziel führt einen Geschicklichkeits-\nrettungswurf aus. Scheitert der Wurf, so erleidet es\n6W12 gleißenden Schaden, anderenfalls die Hälfte.\ndie Wirkungsdauer ist der Zylinder von strahlendem\nLicht erfüllt. Wenn du dich in deinem Zug bewegst, kannst\ndu auch den Zylinder bis zu neun Meter weit bewegen.\n‚Wann immer der Zylinder sich in den Bereich einer\n‚gt, die du sehen kannst, und wann immer\nt, die du sehen kannst, den Zylinder betritt\n‚oder ihren Zug dort beendet, kannst du sie in einer der\nLichtarten baden. Eine Kreatur kann von diesem Zauber\nnur einmal pro Zug betroffen sein.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 7. werden Heilung und Schaden\num 1W12 erhöht.", classes: ["cleric"], isDefault: true },
  { id: 'wesen_des_waldes_beschwoeren', name: 'Wesen des Waldes beschwören', level: 4, school: 'Beschwörung', page: 337, details: "Zeitaufwand: 1 Aktion | Reichweite: Siehe Spielerhandbuch | Komponenten: V, G | Wirkungsdauer: Siehe Spielerhandbuch - Zauber aus dem Spielerhandbuch 2024.", classes: ["druid","ranger"], isDefault: true },
  { id: 'wetterkontrolle', name: 'Wetterkontrolle', level: 8, school: 'Transmutation', page: 338, details: "Zeitaufwand: 10 Minuten\n\nSelbst\nKomponenten: V, G, M (brennender Weihrauch)\nWirkungsdauer: Konzentration, bis zu 8 Stunden\nFür die Wirkungsdauer kontrollierst du das Wetter im\n‚Abstand von bis zu acht Kilometern. Du musst dich im\nFreien befinden, wenn du diesen Zauber wirkst. Der Zauber\nendet vorzeitig, wenn du nach drinnen gehst.\nWenn du den Zauber wirkst, änderst du die aktuellen\nWetterbedingungen, die vom SL bestimmt werden.\nDu kannst Niederschlag, Temperatur und Wind\nbeeinflussen. Es dauert IW4 mal zehn Minuten, bis die\nneuen Bedingungen in Kraft treten. Danach kannst du\ndie Bedingungen erneut ändern. Wenn der Zauber endet,\nnormalisiert sich das Wetter allmählich.\nFinde zum Ändern des Wetters eine aktuelle\nWetterbedingung in der folgenden Tabelle und ändere\nsie eine Stufe nach oben oder unten. Wenn du den Wind\nänderst, kannst du auch seine Richtung ändern.\nNIEDERSCHLAG\nPhase   Bedingung\n1     Wolkenlos\n2     Leicht bewölkt\n3     Bewölkt oder Bodennebel\n4     Regen, Hagel oder Schnee\n5     Starkregen, Hagelsturm oder Schneesturm\nTEMPERATUR                      WınD\nPhase   Bedingung               Phase    Bedingung\n1     Extrem heiß                1     Flaute\n2     Heiß                      2      Mäßiger Wind\n3     Warm                      3\n4     Kühl                      4      Starke Böen\n5     Kalt                      5      Sturm\n6     Eisig", classes: ["cleric"], isDefault: true },
  { id: 'wiederbeleben', name: 'Wiederbeleben', level: 1, school: 'Nekromantie', page: 338, details: "Waldläufer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, G, M (ein Diamant im Wert von\nmindestens 300 GM, den der Zauber verbraucht)\nWirkungsdauer: Unmittelbar\nDu berührst eine Kreatur, die innerhalb der letzten Minute\ngestorben ist. Diese Kreatur wird mit 1 Trefferpunkt\nwiederbelebt. Dieser Zauber kann keine Kreaturen\nwiederbeleben, die an Altersschwäche gestorben sind,\nund stellt auch keine fehlenden Körperteile wieder her.", classes: ["cleric","druid","paladin"], isDefault: true },
  { id: 'windstoss', name: 'Windstoß', level: 2, school: 'Hervorrufung', page: 339, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: V, G, M (ein Hülsenfruchtsamen)\nWirkungsdauer: Konzentration, bis zu 1 Minute\nFür die Wirkungsdauer weht von dir ausgehend ein starker\nWind in einer Linie mit 18 Metern Länge und drei Metern\nBreite   in eine Richtung deiner Wahl. Jede Kreatur innerhalb\nder Linie muss einen Stäı          ttungswurf   bestehen, oder sie\nwird entlang der    Linie   4,5 Meter weit von dir weggestoßen.\nEine Kreatur, die ihren Zug innerhalb der Linie beendet,\nmuss den Rettungswurf ebenfalls ausführen.\nJede Kreatur innerhalb der Linie muss für jeden Meter,\nden sie sich auf dich zubewegt, zwei Meter ihrer\nBewegungsrate verbrauchen.\nDer Windstoß zerstreut Gas und Dampf und löscht\nKerzen und ähnliche ungesch            ‚te Flammen in seinem\nBereich. Geschützte Flammen wie die von Laternen\nflackern wild. Es   besteht eine      Chance von 50 Prozent,\ndass sie gelöscht werden.\ndie Wirkungsdauer kannst du als Bonusaktion in\ndeinen folgenden Zügen die Richtung ändern, in die der\nWind weht.", classes: ["druid","ranger","wizard"], isDefault: true },
  { id: 'windwall', name: 'Windwall', level: 3, school: 'Hervorrufung', page: 339, details: "Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (ein Fächer und eine Feder) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nAn einem Punkt deiner Wahl in Reichweite erscheint\neine Wand aus starkem Wind. Die Wand kann bis zu\n15 Meter lang, 4,5 Meter hoch und 30 Zentimeter dick\nsein. Du kannst sie beliebig formen, solange sie einem\nununterbrochenen Pfad auf dem Boden folgt. Die Wand\nbleibt für die Wirkungsdauer bestehen.\nWenn die Wand     erscheint, führt jede Kr atur in\nihrem Bereich einen Stärkerettungswurf aus. Scheitert\nder Wurf, so erleidet die Kreatur AW8 Wuchtschaden,\nanderenfallsdie Hälfte.\nDer starke Wind hält Nebel, Rauch und ander Gase\nauf Abstand. Fliegende Kreaturen und Gegenstände\nvon höchstens kleiner        Größe können die Wand nicht\ndurchdringen. Lose, leichte Materialien, die in die Wand\ngebrachtwerden, fliegen nach oben. Pfeile,\nandere gewöhnliche Geschosse,die auf Ziele hinter der\nWand geschossen werden, werden nach oben abgelenkt\nund verfehlen ihr Ziel automatisch. Felsbrocken,\nRiesen oder Belagerungsmaschinen geschleudert werden,\nund ähnliche Geschosse sind           hiervon nicht betroffe\nKreaturen in gasförmiger Gestalt können die Wand nicht\npassieren.", classes: ["druid","ranger"], isDefault: true },
  { id: 'windwandeln', name: 'Windwandeln', level: 6, school: 'Transmutation', page: 339, details: "Zeitaufwand: 1 Minute | Reichweite: 9 Meter | Komponenten: V, G, M (eine Kerze) | Wirkungsdauer: 8 Stunden\n\nDieser Zauber verwandelt dich und bis zu zehn\nbereitwillige Kreaturen deiner Wahl in Reichweite für\ndie Wirkungsdauer in gasförmige Gestalten, die als\nWolkenschwaden erscheinen. In Wolkengestalt verfügt\nein Ziel über eine   Flugbewegungsrate von 90 Metern und\nkann schweben. Es ist gegen den Zustand Liegend immun\nund gegen Hieb-, Stich- und Wuchtschaden resistent.\nDie einzigen Aktionen, die ein Ziel in dieser Gestalt\nausführen kann, sind die Spurt-Aktion oder eine magische\nAktion, um die Rückverwandlung in seine normale Gestalt\nzu beginnen. Die Rückverwandlung dauert eine Minute,\nin der das Ziel betäubt ist. Bis der Zauber endet, kann das\nZiel zur Wolkengestalt zurückkehren. Auch dies erfordert\neine magische Aktion, gefolgt von einer einminütigen\nVerwandlung.\nBefindet sich ein Ziel in Wolkengestalt in der Luft, wenn\nder      Zauber endet, so sinkt es eine Minute lang 18 Meter\npro Runde hinab, bis es sicher landet. Wenn es nach\neiner Minute nicht landen kann, stürzt es die verbleibende\nEntfernung nach unten.", classes: ["druid"], isDefault: true },
  { id: 'wirrnis', name: 'Wirrnis', level: 7, school: 'Verzauberung', page: 339, details: "Magier)\nZeitaufwand: Aktion\nReichweite: 45 Meter\nKomponenten: V, G, M (ein Schlüsselring ohne Schlüssel)\nWirkungsdau«          nmittelbar\nDu attackierst den Verstand einer Kreatur in Reichweite, die\ndu sehen kannst. Das Ziel führt einen Intelligenzrettungs\nwurf aus.\nScheitert der Wurf,                 110W12 psychischen\nSchaden und kann weder Zauber wirken noch die magische\nAktion ausführen. Nach jeweils 30 T          derholt das Ziel\nden Rettungswurf und beendet den Effekt bei einem Erfolg.\nDer Effekt kann auch durch die Zauber Heilung, Vollständige\nGenesung oder Wunsch beendet werden.\nBei einem erfolgreichen Rettungswur f erleidet das Ziel\nnur halb so viel Schaden.\nBolzen und\ndie von\nKAPITEL     7 | ZAUBER     339", classes: ["bard","warlock"], isDefault: true },
  { id: 'wort_der_macht', name: 'Wort der Macht', level: 7, school: 'Verzauberung', page: 340, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V\nWirkungsdauer: Unmittelbar\nDu überwältigst den Verstand einer Kreatur in\n|                     Reichweite, die du sehen kannst. Wenn\n150 Trefferpunkte hat, wird es betäubt. Anderenfalls\n|                     beträgt seine Bewegungsrate bis zum Be\n|         nächsten Zugs 0.\nj           Das betäubte Ziel führt am Ende jede\n\\         Konstitutionsrettungswurf\naus. Bei einem\nder Zustand bei ihm.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'wort_der_macht_heilung', name: 'Wort Der Macht: Heilung', level: 9, school: 'Verzauberung', page: 340, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter\n\n|             Komponenten: V\n|             Wirkungsdauer: Unmittelbar\nDu sprichst ein Wort der Macht, um eine Kreatur\n|                     in Reichweite, die du sehen kannst, mit einer Welle\n|             heilender Energie zu umhüllen.\nTrefferpunkte zurück. Wenn die Kreatur betäubt,\nbezaubert, gelähmt, verängstigt oder v\ndieser Zustand. Wenn die Kreatur\nihre Reaktion verwenden, um aufzustehen.", classes: ["bard","cleric"], isDefault: true },
  { id: 'wort_der_macht_staerken', name: 'Wort der Macht: Stärken', level: 7, school: 'Verzauberung', page: 340, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nDu stärkst bis zu sechs Kreaturen in Reichweite,\ndie du sehen kannst. Der Zauber bietet 120 temporäre\nTrefferpunkte, die auf die Ziele des Z\nwerden.", classes: ["bard","cleric"], isDefault: true },
  { id: 'wort_der_macht_tod', name: 'Wort der Macht: Tod', level: 9, school: 'Verzauberung', page: 340, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: 18 Meter\nKomponenten: V\nWirkungsdauer: Unmittelbar\n340   KAPITEL     7 | ZAUBER\nDu nötigst eine Kreatur in Reichweite, die du sehen kannst,\nzum Sterben. Wenn das Ziel maximal 100 Trefferpunkte\nhat, stirbt es. Anderenfalls erleidet es 12W12 psychischen\nexenmeister, Magier,        Schaden.", classes: ["bard","warlock","sorcerer"], isDefault: true },
  { id: 'wort_des_rueckrufs', name: 'Wort des Rückrufs', level: 6, school: 'Beschwörung', page: 340, details: "Zeitaufwand: Aktion | Reichweite: 1,5 Meter\n\ndas Ziel höchstens          Komponenten: V\nWirkungsdauer: Unmittelbar\nginn deines\nDieser Zauber teleportiert dich und bis zu fünf bereitwillige\ns seiner Züge einen         Kreaturen im Abstand von bis zu 1,5 Metern von dir sofort\nzu einer zuvor festgelegten Zuflucht. Du und alle Kreaturen,\ndie mit dir teleportiert werden, erscheint in einem freien\nBereich, der dem von dir als Zuflucht bestimmten Ort am\nnächsten liegt (siehe unten). Wenn du diesen Zauber wirkst,\n‚ohne eine Zuflucht festgelegt zu haben, hat er keinen Effekt.\nDu musst einen Ort, beispielsweise einen Tempel,        als\nZuflucht benennen, um diesen Zauber dort zu wirken.", classes: ["cleric"], isDefault: true },
  { id: 'wort_des_strahlens', name: 'Wort des Strahlens', level: 0, school: 'Hervorrufung', page: 340, details: "Zeitaufwand: Aktion | Reichweite: Selbst\n\nDas Ziel erhält sämtliche   Komponenten: V, M (ein Sonnenfeuer-Symbol)\nWirkungsdauer: Unmittelbar\nergiftet ist, endet\nliegend ist, kann sie          In einer Ausströmung von 1,5 Metern bricht ein sengendes\nGleißen aus dir hervor. Jede Kreatur deiner Wahl, die du\ndarin sehen kannst, muss einen Konstitutionsrettungswurf\nbestehen, oder sie erleidet IW6 gleißenden Schaden.\nZaubertrick-Aufwertung: Der Schaden wird um jeweils\n1W6 erhöht, wenn du die 5. (2W6), die 11. (3W6) und\ndie 17. (4W6) Stufe erreichst.", classes: ["cleric"], isDefault: true },
  { id: 'wunden_heilen', name: 'Wunden heilen', level: 0, school: 'Abwehr', page: 301, details: "Waldläufer)\nZeitaufwand: Aktion\naubers aufgeteilt           Reichweite: Berührung\nKomponenten: V, G\nWirkungsdauer: Unmittelbar\nEine Kreatur, die du berührst, erhält Trefferpunkte in Höhe\nHexenmeister, Magier,       von 2W8 plus deinem Zauberwirken-Attributsmodifikator\nzurück.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird die Heilung um 2W8\nTrefferpunkte erhöht.", classes: ["cleric","paladin"], isDefault: true },
  { id: 'wunden_verursachen', name: 'Wunden verursachen', level: 0, school: 'Nekromantie', page: 341, details: "Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: Unmittelbar\n\nEine Kreatur, die du berührst, führt einen Konstitutions-\nrettungswurf  aus. Scheitert der Wurf, so erleidet sie\n2WIO nekrotischen Schaden, anderenfalls die Hälfte.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IWIO\nerhöht.", classes: ["cleric"], isDefault: true },
  { id: 'wunsch', name: 'Wunsch', level: 9, school: 'Beschwörung', page: 341, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nWunsch ist der mächtigste Zauber, den ein Sterblicher\nwirken kann. Durch einfaches Aussprechen kann die\nRealität selbst verändert werden.\nDie grundlegende Verwendung dieses Zaubers besteht\ndarin, einen beliebigen anderen Zauber des höchstens\n8. Grades zu kopieren. Auf diese Art musst du weder\ndie Voraussetzungen erfüllen, um den Zauber zu wirken,\nnoch teure Materialkomponenten bezahlen. Der Zauber\ntritt einfach in Kraft\nAlternativ kannst du einen der folgenden Effekte\nerzeugen:\nGegenstand erschaffen: Du erschaffst einen nicht-\nmagischen Gegenstand im Wert von bis zu 25.000 GM.\nDieser darf in keiner Abmessung größer als 90 Meter sein.\nEr erscheint in einem freien Bereich auf dem Boden,\nden du sehen kannst.\nImmunität gegen Zauber: Du verleihst bis zu zehn\nKreaturen, die du sehen kannst, acht Stunden lang\nImmunität gegen einen einzelnen Zauber oder\nmagischen Effekt.\nRealität umformen: Du könntest etwas wünschen, das\nnicht in den anderen Effekten enthalten ist. Beschreibe\ndazu dem SI. dein. n Wunsch so genau wie möglich.\nDer SL hat einigen Spielraum bei der Entscheidung,\nwas in einem solchen Fall geschieht. Je größer der\nWunsch, desto größer auch das Risiko, dass etwas\nschiefgeht. Der Zauber könnte schlicht scheitern, der\ngewünschte Effekt nur zum Teil erfüllt werden, oder\ndu selbst könntest je nach Formulierung des Wunsches\nunvorhergesehene Nebenwirkungen erleiden. Wenn\ndu dir beispielsweise einen Bösewicht tot wünscht,\nkönntest du in eine Zukunft katapultiert werden, in der\ner nicht mehr lebt - wodurch du praktisch aus dem\nSpiel entfernt wirst. Wünschst du dir einen legendären\nmagischen Gegenstand oder ein Artefakt, so könntest\ndu zum aktuellen Besitzer des Gegenstands teleportiert\nwerden. Wenn dein Wunsch gewährt wird und\nKonsequenzen für eine ganze Gemeinschaft, Region\noder Welt haben, ziehst du wahrscheinlich mächtige\nGegner an. Wenn dein Wunsch Auswirkungen auf einen\nGott hätte, könnten dessen Diener sofort eingreifen,\num den Wunsch zu verhindern, oder sie könnten dich\nermuntern, ihn auf eine bestimmte Art zu wirken.\nWenn dein Wunsch das Multiversum gefährden, die\nStadt Sigil bedrohen oder die Fürstin der Schmerzen\nbeeinflussen würde, siehst du kurz deren Antlitz vor\ndem geistigen Auge: Sie schüttelt den Kopf, und dein\nWunsch scheitert.\nResistenz: Du gewährst bis zu zehn Kreaturen, die du\nsehen kannst, Resistenz gegen eine Schadensart deiner\nWahl. Diese Resistenz ist dauerhaft.\nSofortige Gesundheit: Du selbst und bis zu zwanzig\nKreaturen, die du sehen kannst, erhaltet all eure\nTrefferpunkte zurück. Du beendest zudem alle auf euch\nwirkenden Effekte, wie unter dem Zauber Vollständige\nGenesung beschrieben.\nSofortiges Lernen: Du ersetzt eines deiner Talente\ndurch ein anderes Talent, das für dich in Frage kommt.\nDu verlierst alle Vorzüge des bisherigen Talents\nund erhältst die Vorzüge des neuen. Talente, die\nVoraussetzungen für andere Talente oder Merkmale\nsind, kannst du nicht ersetzen.\nWürfelwurf wiederholen: Du machst ein kurz\nzurückliegendes Ereignis ungeschehen, indem du eine\nWiederholung eines beliebigen Würfelwurfs in der\nletzten Runde erzwingst (einschließlich deines letzten\nZugs). Die Realität passt sich an das neue Ergebnis an.\nBeispiel: Der Zauber Wunsch könnte den gescheiterten\nRettungswurf eines Verbündeten oder den kritischen\nTreffer eines Gegners ungeschehen machen. Du kannst\nerzwingen, dass der neue Wurf im Vorteil oder Nachteil\nist. Zudem hast du die Wahl, ob das ursprüngliche oder\ndas neue Ergebnis gilt\nWirkst du Wunsch, um einen anderen Effekt zu erzielen,\nals einen Zauber zu kopieren, so belastet dich das sehr.\nJedes Mal, wenn du nach dieser Belastung einen Zauber\nwirkst, erleidest du IWIO nekrotischen Schaden pro\nZaubergrad. Dieser Effekt verschwindet nach einer\nlangen Rast. Der Schaden kann weder verringert noch\nverhindert werden. Außerdem hast du 2WA4 Tage lang\neinen Stärkewert von 3. In dieser Zeit verringerst du mit\njedem Tag, an dem du dich ausruhst oder nur leichten\nTätigkeiten nachgehst, die verbleibende Erholungszeit\num zwei Tage. Nicht zuletzt besteht ein Risiko von\n33 Prozent, dass du den Zauber Wunsch aufgrund dieser\nBelastung nie wieder wirken kannst.\nKAPITEL     7 |   ZAUBER   341", classes: ["wizard","sorcerer"], isDefault: true },
  { id: 'yolandes_majestaetische', name: 'Yolandes Majestätische', level: 5, school: 'Verzauberung', page: 342, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Miniaturtiara) | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nDu umgibst dich in einer Ausströmung von drei Metern mit\nüberirdischer Erhabenheit. Wann immer die Ausströmung\nin den Bereich einer Kreatur gelangt, die du sehen kannst,\nund wann immer eine Kreatur, die du sehen kannst, die\nAusströmung betritt oder ihren Zug dort beendet, kannst du\ndie Kreatur zu einem Weisheitsrettungswurf zwingen.\nScheitert der Wurf, so erleidet das Ziel AW6 psychischen\nSchaden und ist liegend, und du kannst es bis zu drei Meter\nweit wegschieben. Bei einem erfolgreichen Rettungswurf\nerleidet das Ziel nur halb so viel Schaden. Eine Kreatur\nkann diesen Rettungswurf nur einmal pro Zug ausführen.", classes: ["bard","wizard"], isDefault: true },
  { id: 'zauber', name: 'Zauber', level: 4, school: 'Verzauberung', page: 235, details: "Zeitaufwand: 24 Stunden | Reichweite: Berührung | Komponenten: V, G, M (Weihrauch im Wert von mindestens | Wirkungsdauer: Bis der Zauber gebannt wird - 1.000 GM, den der Zauber verbraucht) Du berührst einen Punkt und ...", classes: ["cleric","bard","warlock","sorcerer"], isDefault: true },
  { id: 'zeichen_des_jaegers', name: 'Zeichen des Jägers', level: 1, school: 'Erkenntnis', page: 342, details: "Zeitaufwand: Bonusaktion | Reichweite: 27 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Stunde\n\nDu markierst Kreatur       in Reichweite, die du sehen kannst,\nauf magische Art als deine Beute. Für die Wirkungsdaue:\nfügst du dem Ziel, wann immer du es mit einem Angriffs\nwurf triffst, zusätzlich IW6 Energieschaden zu. Außerdem\nbist du bei allen Weisheitswürfen (Überlebenskunst oder\nWahrnehmung)         im Vorteil, die du   ausführst, um das Ziel\nzu finden.\nWenn die Trefferpunkte des Ziels auf 0 sinken,\nbevor dieser Zauber endet, kannst du eine Bonusaktion\nverwenden, um das Zeichen auf eine andere Kreatur in\nReichweite, die du sehen kannst, zu übertragen.\nVerwenden von Zauberplätzen höheren Grades:\nDeine Konzentration kann länger andauern: bei einem\nZauberplatz des 3. und 4. Grades bis zu acht Stunden und\nbei einem Zauberplatz ab dem 5. Grad bis zu 24 Stunden.", classes: ["ranger"], isDefault: true },
  { id: 'zeitstopp', name: 'Zeitstopp', level: 9, school: 'Transmutation', page: 342, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Inmittelbar\n\nDu stoppst kurzzeitig für alle außer dir selbst den Fluss der\nZeit. Für andere Kreaturen vergeht keine Zeit, während\ndu 1W4+1 Züge hintereinander bekommst, in denen du wie\ngewohnt Aktionen ausführen und dich bewegen kannst.\nDieser Zauber endet, wenn eine deiner Aktionen oder\nein von dir erschaffener Effekt während dieser Zeitspanne\neine Kreatur außer dir selbst oder einen Gegenstand\nbeeinflusst, den jemand      anders trägt oder hält. Z\nendet der Zauber, wenn du dich um mehr als 300 Meter\nvon dem Ort entfernst, an dem du ihn gewirkt hast.\n342   KAPITEL     7 | ZAUBER", classes: ["sorcerer"], isDefault: true },
  { id: 'zerbersten', name: 'Zerbersten', level: 2, school: 'Hervorrufung', page: 342, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Glimmersplitter) | Wirkungsdauer: Unmittelbar\n\nVon einem Punkt deiner Wahl in Reichweite geht ein\nlautes Geräusch aus. Jede Kreatur in einer Kugel mit\neinem Radius von drei Metern um den Punkt führt einen\nKonstitutionsrettungswurf aus. Scheitert der Wurf,\nso erleidet sie 3W8 Schallschaden, anderenfalls die Hälfte.\nKonstrukte sind beim Rettungswurfim Nachteil.\nNichtmagische Gegenstände im Bereich, die nicht getragen\noder gehalten werden, erleiden den gleichen Schaden.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 2. wird der Schaden um IW8\nerhöht.", classes: ["bard","wizard"], isDefault: true },
  { id: 'zerstoererische_woge', name: 'Zerstörerische Woge', level: 5, school: 'Hervorrufung', page: 342, details: "Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar\n\nIn einer Ausströmung von neun Metern geht zerstörerische\nEnergie von dir aus. Jede Kreatur deiner Wahl in der\nAusströmung    führt    einen Konstitutionsrettungswurf\naus. Scheitert der Wurf, so erleidet die Kreatur 5W6\nhallschaden sowie 5W6 gleißenden oder nekrotischen\nSchaden (nach deiner Wahl) und wird umgestoßen.\nBei einem erfolgreichen Rettungswurf erleidet die Kreatur\nnur halb so viel Schaden.", classes: ["paladin"], isDefault: true },
  { id: 'zielsicherer_schlag', name: 'Zielsicherer Schlag', level: 0, school: 'Erkenntnis', page: 342, details: "Zauberer)\nZeitaufwand: Aktion\nReichweite: Selbst\nKomponenten: G, M (eine Waffe, mit der du Übung hast,\nim Wert von mindestens 1 KM)\nWirkungsdauer: Unmittelbar\nVon einem Blitz magischer Einsicht geleitet führst du\neinen Angriff mit der Waffe aus, die du zum Wirken des\nZaubers verwendet hast. Der Zauber nutzt dein Attribut\nzum Zauberwirken für den Angriff und Schadenswürfe\nstatt Stärke oder Geschicklichkeit. Wenn der Angriff\nSchaden bewirkt, kann dies gleißender Schaden oder die\nnormale Schadensart der Waffe sein (nach deiner Wahl).\nZaubertrick-Aufwertung: Unabhängig davon, ob du\ngleißenden Schaden oder die normale Schadensart der\nWaffe bewirkst, bewirkt der Angriff zusätzlich gleißenden\nSchaden, wenn du die 5. (IW6), die 11. (2W6) und die\n17. (3W6) Stufe erreichst.\nudem\nCEU U", classes: ["bard","warlock","sorcerer","wizard"], isDefault: true },
  { id: 'zone_der_wahrheit', name: 'Zone der Wahrheit', level: 2, school: 'Verzauberung', page: 343, details: "Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: 10 Minuten\n\nDu erschaffst in einer Kugel mit einem Radius von\n4,5 Metern um einen Punkt in Reichweite eine magische\nZone, die vor Täuschung schützt. Für die Wirkungsdauer\nführt jede Kreatur, die den Bereich des Zaubers in einem\nZug erstmals betritt oder ihren Zug darin beginnt, einen\nharismarettungswurf aus. Scheitert der Wurf, so kann\ndie Kreatur innerhalb des Radius nicht lügen. Du weißt,\nob eine Kreatur diesen Rettungswurf bestanden hat.\nEine betroffene Kreatur ist sich des Zaubers bewusst\nund kann Antworten auf Fragen vermeiden, auf die sie\nsonst mit einer Lüge antworten würde. In diesem Fall\nkann sie ausweichend antworten, muss aber bei der\nWahrheit bleiben.", classes: ["bard","cleric","paladin"], isDefault: true },
  { id: 'zorniges_niederstrecken', name: 'Zorniges Niederstrecken', level: 1, school: 'Nekromantie', page: 343, details: "Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn\n\ndu eine Kreatur mit einer Nahkampfwaffe oder einem\nwaffenlosen Angriff getroffen hast\nReichweite: Selbst\nKomponenten: V\nWirkungsdauer: 1 Minute\nDas Ziel erleidet zusätzlich IW6 nekrotischen Schaden\ndurch den Angriff und muss einen Weisheitsrettungswurf\nbestehen, oder es ist verängstigt, bis der Zauber endet\nDas verängstigte Ziel wiederholt den Rettungswurf am\nEnde jedes seiner Züge. Bei einem Erfolg endet der Zauber.\nVerwenden von Zauberplätzen höheren Grades: Für jeden\nZauberplatzgrad über dem 1. wird der Schaden um IW6\nerhöht.", classes: ["paladin"], isDefault: true },
  { id: 'zungen', name: 'Zungen', level: 1, school: 'Erkenntnis', page: 343, details: "Magier, Zauberer)\nZeitaufwand: Aktion\nReichweite: Berührung\nKomponenten: V, M (eine Miniatur-Zikkurat)\nWirkungsdauer: 1 Stunde\nDieser Zauber gewährt einer von dir berührten\nKreatur die Fähigkeit, jede gesprochene Sprache oder\nGebärdensprache zu verstehen, die sie hört oder sieht.\nWenn das Ziel außerdem durch Sprache oder Gebärden\nkommuniziert, wird es von jeder Kreatur verstanden,\ndie mindestens       eine    Sprache versteht und das Ziel hören\noder sehen kann.\nOn", classes: ["bard","cleric","warlock","sorcerer"], isDefault: true },
  { id: 'zutritt_verwehren', name: 'Zutritt Verwehren', level: 6, school: 'Abwehr', page: 343, details: "Zeitaufwand: 10 Minuten oder Ritual | Reichweite: Berührung | Komponenten: V, G, M (Rubinstaub im Wert von\n\nmindestens 1.000 GM)\nWirkungsdauer: 1 Tag\nDu erschaffst einen Schutz gegen magische Reisen, der\neinen Bereich von bis zu 3.700 Quadratmetern mit einer\nHöhe von bis zu neun Metern über dem Boden abdeckt.\nFür die Wirkungsdauer können sich Kreaturen weder\nin den Bereich teleportieren noch Portale wie durch den\nZauber Tor verwenden, um in den Bereich zu gelangen.\nDer Zauber schützt den Bereich gegen Ebenenreisen und\nverhindert damit, dass Kreaturen aus der Astralebene,\nder Ätherebene, der Feenwildnis, dem Schattensaum oder\nmit dem Zauber Ebenenwechsel in den Bereich gelangen.\nAußerdem fügt der Zauber Kreaturentypen,die du\nbeim Wirken bestimmst, Schaden zu. Wähle mindestens\neinen der folgenden Kreaturentypen aus: Aberrationen,\ncelestische Wesen, Feenwesen, Unholde und Untote.\nWenn eine Kreatur eines ausgewählten Typs den Bereich\ndes Zaubers    in einem Zug erstmals betritt oder ihren\nZug darin beendet, erleidet sie 5W10 gleißenden oder\nnekrotischen Schaden (nach deiner Wahl beim Wirken\ndes Zaubers)\nDu kannst ein Kennwort festlegen, wenn du den Zauber\nwirkst. Spricht eine       Kreatur das Kennwort aus, wenn\nsie den Bereich betritt, so erleidet sie durch den Zauber\nkeinen Schaden.\nDer Bereich des Zaubers kann       sich nicht mit dem\nBereich eines anderen Zaubers Zutritt verwehren\nüberschneiden. Wenn du Zutritt verwehren 30 Tage lang.\nam selben Ort wirkst, bleibt der Effekt bestehen, bis er\ngebannt wird. Die Materialkomponenten werden beim\nletzten Wirken verbraucht.", classes: ["cleric"], isDefault: true },
  { id: 'zwang', name: 'Zwang', level: 4, school: 'Verzauberung', page: 343, details: "Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute\n\nJede Kreatur deiner Wahl in Reichweite, die du sehen\nkannst, muss einen Weisheitsrettungswurf bestehen,\noder sie ist bezaubert, bis der Zauber endet.\nFür die Wirkungsdauer kannst du eine Bonusaktion\nverwenden, um eine Richtung zu bestimmen, die horizontal\nvon dir verläuft. Jedes bezauberte Ziel muss in seinem\nnächsten Zug so viel seiner Bewegungsrate wie möglich\nverwenden, um sich in diese Richtungzu bewegen. Dabei\nnimmt es die sicherste Route. Nachdem das Ziel sich auf\ndiese Art bewegt hat, wiederholt es seinen Rettungswurf.\nBei einem Erfolg endet der Zauber bei ihm.\nKAPITEL         ZAUBER   343\nDAS MULTIVERSUM\nDieser Anhang bietet eine Übersicht über das Multiversum,\ndie übergreifende Wirklichkeit der zahllosen Welten und\nAbenteuer in D&D. Die Reiche werden im Spielleiterhandbuch\neingehend behandelt, ebenso andere Ebenen wie das Ferne\nReich, die Negative Ebene und die Positive Ebene.\nMATERIELLE                  REICHE\nDie philosophischen und elementaren Kräfte der Realität\nkonvergieren und erschaffen folgende Existenzebenen:\nMaterielle Ebene: Die meisten D&D-Abenteuer finden auf\nder materiellen Ebene statt - in Kampagnenwelten wie\nDragonlance, Eberron, den Vergessenen Reichen und\nGreyhawk. Dort ist auch Raum für die Welten, die deine\nGruppe möglicherweise erschafft. Die verschiedenen\nWelten dieser Ebene werden von Magie und\nphysikalischen Gesetzen geformt.\nFeenwildnis: Dieses blühende idealisierte Reich brodelt\nvor Lebendigkeit und Emotion, besonders in den\nDomänen der Freude.\nSchattensaum: Dieses finstere Reich ist von tristen Einöden,\nSpukruinen und den berüchtigten Domänen des\nSchreckens geprägt\nTRANSITIVE EBENEN\nDie Transitiven Ebenen dienen als Pfade zwischen den\nEbenen:\nAstralebene: Diese endlose silbrige Weite verbindet\ndie materielle Ebene mit den Äußeren Ebenen. Ganze\nZivilisationen haben sich schon in der schimmernden\nUnermesslichkeit erhoben. Andere navigieren mit\nSpelljammer-Schiffen durch den magischen Kosmos.\nÄtherebene: Dieses geisterhafte Reich verbindet die\nmaterielle Ebene mit den Inneren Ebenen. Der Bereich,\nin dem die Ätherebene sich mit anderen Ebenen schneidet,\nwird Äthergrenze genannt. Dort können Kreaturen in\ndie Ebenen spähen, die jenseits davon liegen.\nINNERE EBENEN\nVon hier stammen die elementaren Kräfte und die Bausteine\nder Realität:\nElementarebene der Erde: Dieses Höhlenlabyrinth\nwindet sich durch Stein und ungeahnte mineralische\nSchätze.\nElementarebene des Feuers: In diesem ewigen Inferno\nbrodelt das Leben auf vulkanischen Inseln.\nElementarebene der Luft: Die Winde treiben Wolken und\nschwebende Inseln über diesen grenzenlosen Himmel.\nElementarebene des Wassers: In diesem bodenlosen\nOzean wimmelt es von geheimnisvollen Meereskreaturen.\n344    ANHANG A       | DAS MULTIVERSUM\nElementares Chaos: Hier, am Rande der Inneren Ebenen,\nstoßen die elementaren Kräfte unberechenbar zusammen.\nPara-Elementarebenen: In diesen Grenzlanden zwischen\nden Elementarebenen finden sich die elementaren Kräfte\nzu den Reichen der Asche, des Eises, des Magmas und\ndes Schlicks zusammen.\nÄUSSERE EBENEN\nDie Äußeren Ebenen sind die Heimat der Unsterblichen.\nDies ist das Jenseits, in dem Geister ihr Nachleben\nverbringen und Ideen Gestalt annehmen. Die Äußeren\nEbenen setzen sich aus folgenden Orten zusammen:\nSigil: Sigil, die Stadt der Türen, ist eher eine Metropole\nals eine Ebene. Sie befindet sich in der Mitte der\nÄußeren Ebenen. Von hier aus führen Portale ins ganze\nMultiversum, und die Herrschaft liegt in den Händen\nder rätselhaften Fürstin der Schmerzen.\nAußenlande: Die Einflüsse der anderen Äußeren Ebenen\nfließen in den Außenlanden zusammen, von wo aus\nPortale auf diese      Ebenen führen. Im Zentrum der\nAußenlande     erhebt sich die sogenannte Spitze, eine Säule,\nil schwebt.\nSonstige Äußere Ebenen: Diese Ebenen sind in der Tabelle\n„Äußere Ebenen“ aufgeführt.          Manche sind paradiesisch,\nandere albtraumhaft, wieder andere einfach bi     „Jede\nwird von Kräften dominiert, die mindestens eine der in\nKapitel 2 beschriebenen Gesinnungen verkörpern.\nÄUSSERE EBENEN\nÄußere Ebene  Gesinnung\n‚Abyss               Chaotisch böse\nRechtschaffen böse, rechtschaffen neutral\n‚Acheron\nArborea             Chaotisch gut\nArcadia              Rechtschaffen gut, rechtschaffen neutral\nAußenlande           Neutral\nBestienlande         Chaotisch gut, neutral gut\nBytopia              Rechtschaffen gut, neutral gut\nCarceri              Chaotisch böse, neutral böse\nCelestia             Rechtschaffen gut\nElysium              Neutral gut\nGehenna              Rechtschaffen böse, neutral böse\nHades               Neutral böse\nLimbus              Chaotisch neutral\nMechanus            Rechtschaffen neutral\nNeun Höllen         Rechtschaffen böse\nChaotisch böse, chaotisch neutral\nPandämonium\nYsgard              Chaotisch gut, chaotisch neutral\nLYSIUM     eBesrientande\nBon                     Eu\n/ARBOREA\nr         Hanoeisron) ESUSE\nrn\nExceusion. „a SıclL             Sram\nGuonım\nKos\nCuas\nPLacue-MoRr.\nKREATUREN-WERTEKÄSTEN\nIn diesem Anhang sind die Wertekästen der Kreaturen\naufgeführt, die in diesem Buch erwähnt werden - vor al\n„Zauber“, Im Regelglossar   erfährst du, wie die Werte\nverwendet werden. Das Monsterhandbuch enthält noch\nweitere        Kreaturen.\nDie Wertekästen sind im Folgenden in alphabetischer\nReihenfolge aufgeführt. Wenn der Spielleiter diese\nWertekästen verwendet, kann er Details darin ändern.\nBRAUN\nGroßes Tie            gesinnungslos\nRK                  Initiative +1 (11)\nTP 22 (3W1046)\nBewegungsrate 12 m, Klettern 9 m\nStÄ   17        43     +3        Ges   12   #1    +1\nInt       2     -4      -4       We    133 4\nFertigkeiten Wahrnehmung +3\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 13\nSprachen -\nHG 1 (EP 200, ÜB +2)\nAKTIONEN\nMehrfachangriff: Der Bär führt einen Bissangriffund einen\nKlauenangriff aus.\nBiss: Nahkampfangriffswurf: +5, Reichweite 1,5 Meter.\nTreffer: 7 (1W8+3) Stichschaden\nKlauen: Nahkampfangriffswurf: +5, Reichweite 1,5 Meter.\nTreffer: 5 (1W4+3) Hiebschaden, und wenn das Ziel von\nhöchstens riesiger Größe ist, wird es umgestoßen.\ninzigesTi            gesinnur\nRK\nTP 5 (1W443)\nBewegungsrate 6 m, Graben 1,5 m\nSTÄ    10       +0      +0        Ges   11   +0   +0\nnT     2        74      -4        Weıl2#\nFertigkeiten Wahrnehmung +3\nResistenzen Gift\nSinne Dunkelsicht 9 m, Passive Wahrnehmung 13\nSprachen -\nHG 0 (EP 10, ÜB +2)\nAKTIONEN\nBiss: Nahkampfangriffswurf: +2, Reichweite 1,5 Meter.\nTreffer: 1 Stichschaden.\n346   ANHANG                B | KREATUREN-WERTEKÄSTEN\nANHANG            B\nlem\nkästen\nDocceE\nMittelgroßes Tier,           gesin\nRK 12              Initiative +2 (12)\nTP 5 (1W8+1)\nBewegungsrate 12 m\nSA      13      +       +        Ges   14    +2   +2   Kon   12   +4   +\nKon    15   +2   +2    INT     3      4       -4       We    12    +4   #3   CH    7    -2   -2\n#4   CHA 7       -2   -2   Fertigkeiten Wahrnehmung +5\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 15\nSprachen -\nHG 1/8 (EP 25, ÜB +2)\nAKTIONEN\nBiss: Nahkampfangriffswurf: +3, Reichweite 1,5 Meter.\nTreffer: 4 (1W6+1) Stichschaden, und wenn das Ziel von\nhöchstens großer Größe ist, wird es umgestoßen.\nEBER\nMMittelgroßes       Tier,    gesinnungslos\nRK                 Initiative +0 (10)\nTP 13 (2W8+4)\nBewegungsrate 12 m\nStÄ 13 #1 #1                    Ges 11 40         40   Kon l4 +2 +2\nInt 2-44                        we 9 A                 cm5 5353\nInitiative +0 (10)\nSinne Passive Wahrnehmung 9\nSprachen -\nHG 1/4 (EP 50, ÜB +2)\nKon 16      #3   +3\nMERKMALE\n+     CHa5        -3   -3\nBlutdurst: Wenn der Eber blutig ist, ist er bei Angriffswürfen\nim Vorteil.\nAKTIONEN\nZerfleischen: Nahkampfangriffswurf: +3, Reichweite 1,5 Meter.\nTreffer: 4 (1W6+1) Stichschaden. Wenn der Eber sich\nunmittelbar vor dem Treffer mindestens sechs Meter weit\nin gerader Linie auf das Ziel zubewegt hat, erleidet das Ziel\nzusätzlich 3 (16) Stichschaden, und wenn es von höchstens\ngroßer Größe ist, wird es umgestoßen.", classes: ["bard"], isDefault: true }
];

const DEFAULT_EQUIPMENT = [
  // --- EINFADE NAHKAMPFWAFFEN (Simple Melee Weapons) ---
  { id: 'club', name: 'Knüppel', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Verlangsamen', details: '1W4 Wucht, leicht', isDefault: true },
  { id: 'dagger', name: 'Dolch', category: 'Waffe', weaponType: 'simple', weight: 0.5, mastery: 'Einkerben', details: '1W4 Stich, Finesse, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'greatclub', name: 'Zweihandknüppel', category: 'Waffe', weaponType: 'simple', weight: 5.0, mastery: 'Stoßen', details: '1W8 Wucht, zweihändig', isDefault: true },
  { id: 'handaxe', name: 'Beil', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Plagen', details: '1W6 Hieb, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'javelin', name: 'Wurfspeer', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Verlangsamen', details: '1W6 Stich, Wurfwaffe (9/36)', isDefault: true },
  { id: 'light_hammer', name: 'Leichter Hammer', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Einkerben', details: '1W4 Wucht, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'mace', name: 'Streitkolben', category: 'Waffe', weaponType: 'simple', weight: 2.0, mastery: 'Auslaugen', details: '1W6 Wucht', isDefault: true },
  { id: 'quarterstaff', name: 'Kampfstab', category: 'Waffe', weaponType: 'simple', weight: 2.0, mastery: 'Umstoßen', details: '1W6 Wucht, vielseitig (1W8)', isDefault: true },
  { id: 'sickle', name: 'Sichel', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Einkerben', details: '1W4 Hieb, leicht', isDefault: true },
  { id: 'spear', name: 'Speer', category: 'Waffe', weaponType: 'simple', weight: 1.5, mastery: 'Auslaugen', details: '1W6 Stich, vielseitig (1W8), Wurfwaffe (6/18)', isDefault: true },

  // --- EINFACHE FERNKAMPFWAFFEN (Simple Ranged Weapons) ---
  { id: 'light_crossbow', name: 'Leichte Armbrust', category: 'Waffe', weaponType: 'simple', weight: 2.5, mastery: 'Verlangsamen', details: '1W8 Stich, zweihändig, Ladeeigenschaft, Reichweite 24/96', isDefault: true },
  { id: 'dart', name: 'Wurfpfeil', category: 'Waffe', weaponType: 'simple', weight: 0.1, mastery: 'Plagen', details: '1W4 Stich, Finesse, Wurfwaffe (6/18)', isDefault: true },
  { id: 'shortbow', name: 'Kurzbogen', category: 'Waffe', weaponType: 'simple', weight: 1.0, mastery: 'Plagen', details: '1W6 Stich, zweihändig, Reichweite 24/96', isDefault: true },
  { id: 'sling', name: 'Schleuder', category: 'Waffe', weaponType: 'simple', weight: 0.0, mastery: 'Verlangsamen', details: '1W4 Wucht, Reichweite 9/36', isDefault: true },

  // --- NAHKAMPF-KRIEGSWAFFEN (Martial Melee Weapons) ---
  { id: 'battleaxe', name: 'Streitaxt', category: 'Waffe', weaponType: 'martial', weight: 2.0, mastery: 'Umstoßen', details: '1W8 Hieb, vielseitig (1W10)', isDefault: true },
  { id: 'flail', name: 'Flegel', category: 'Waffe', weaponType: 'martial', weight: 1.0, mastery: 'Auslaugen', details: '1W8 Wucht', isDefault: true },
  { id: 'glaive', name: 'Glefe', category: 'Waffe', weaponType: 'martial', weight: 3.0, mastery: 'Streifen', details: '1W10 Hieb, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'greataxe', name: 'Zweihandaxt', category: 'Waffe', weaponType: 'martial', weight: 3.5, mastery: 'Spalten', details: '1W12 Hieb, schwer, zweihändig', isDefault: true },
  { id: 'greatsword', name: 'Zweihandschwert', category: 'Waffe', weaponType: 'martial', weight: 3.0, mastery: 'Streifen', details: '2W6 Hieb, schwer, zweihändig', isDefault: true },
  { id: 'halberd', name: 'Hellebarde', category: 'Waffe', weaponType: 'martial', weight: 3.0, mastery: 'Spalten', details: '1W10 Hieb, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'lance', name: 'Lanze', category: 'Waffe', weaponType: 'martial', weight: 3.0, mastery: 'Umstoßen', details: '1W10 Stich, schwer, weitreichend, zweihändig (sofern nicht beritten)', isDefault: true },
  { id: 'longsword', name: 'Langschwert', category: 'Waffe', weaponType: 'martial', weight: 1.5, mastery: 'Auslaugen', details: '1W8 Hieb, vielseitig (1W10)', isDefault: true },
  { id: 'maul', name: 'Zweihandhammer', category: 'Waffe', weaponType: 'martial', weight: 5.0, mastery: 'Umstoßen', details: '2W6 Wucht, schwer, zweihändig', isDefault: true },
  { id: 'morningstar', name: 'Morgenstern', category: 'Waffe', weaponType: 'martial', weight: 2.0, mastery: 'Auslaugen', details: '1W8 Stich', isDefault: true },
  { id: 'pike', name: 'Pike', category: 'Waffe', weaponType: 'martial', weight: 9.0, mastery: 'Stoßen', details: '1W10 Stich, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'rapier', name: 'Rapier', category: 'Waffe', weaponType: 'martial', weight: 1.0, mastery: 'Plagen', details: '1W8 Stich, Finesse', isDefault: true },
  { id: 'scimitar', name: 'Krummsäbel', category: 'Waffe', weaponType: 'martial', weight: 1.5, mastery: 'Einkerben', details: '1W6 Hieb, Finesse, leicht', isDefault: true },
  { id: 'shortsword', name: 'Kurzschwert', category: 'Waffe', weaponType: 'martial', weight: 1.0, mastery: 'Plagen', details: '1W6 Stich, Finesse, leicht', isDefault: true },
  { id: 'trident', name: 'Dreizack', category: 'Waffe', weaponType: 'martial', weight: 2.0, mastery: 'Umstoßen', details: '1W8 Stich, vielseitig (1W10), Wurfwaffe (6/18)', isDefault: true },
  { id: 'war_pick', name: 'Kriegspicke', category: 'Waffe', weaponType: 'martial', weight: 1.0, mastery: 'Auslaugen', details: '1W8 Stich', isDefault: true },
  { id: 'warhammer', name: 'Kriegshammer', category: 'Waffe', weaponType: 'martial', weight: 2.0, mastery: 'Stoßen', details: '1W8 Wucht, vielseitig (1W10)', isDefault: true },
  { id: 'whip', name: 'Peitsche', category: 'Waffe', weaponType: 'martial', weight: 1.5, mastery: 'Verlangsamen', details: '1W4 Hieb, Finesse, weitreichend', isDefault: true },

  // --- FERNKAMPF-KRIEGSWAFFEN (Martial Ranged Weapons) ---
  { id: 'blowgun', name: 'Blasrohr', category: 'Waffe', weaponType: 'martial', weight: 0.5, mastery: 'Plagen', details: '1 Stich, Geschosse (Reichweite 7,5/30), Laden', isDefault: true },
  { id: 'hand_crossbow', name: 'Handarmbrust', category: 'Waffe', weaponType: 'martial', weight: 1.5, mastery: 'Plagen', details: '1W6 Stich, Geschosse (Reichweite 9/36), leicht, Laden', isDefault: true },
  { id: 'heavy_crossbow', name: 'Schwere Armbrust', category: 'Waffe', weaponType: 'martial', weight: 9.0, mastery: 'Stoßen', details: '1W10 Stich, Geschosse (Reichweite 30/120), Laden, schwer, zweihändig', isDefault: true },
  { id: 'longbow', name: 'Langbogen', category: 'Waffe', weaponType: 'martial', weight: 1.0, mastery: 'Verlangsamen', details: '1W8 Stich, Geschosse (Reichweite 45/180), schwer, zweihändig', isDefault: true },
  { id: 'musket', name: 'Muskete', category: 'Waffe', weaponType: 'martial', weight: 5.0, mastery: 'Verlangsamen', details: '1W12 Stich, Geschosse (Reichweite 12/36), Laden, zweihändig', isDefault: true },
  { id: 'pistol', name: 'Pistole', category: 'Waffe', weaponType: 'martial', weight: 1.5, mastery: 'Plagen', details: '1W10 Stich, Geschosse (Reichweite 9/27), Laden', isDefault: true },

  // --- LEICHTE RÜSTUNG (Light Armor) ---
  { id: 'padded_armor', name: 'Gepolsterte Rüstung', category: 'Rüstung', armorType: 'light', weight: 4.0, details: 'RK = 11 + GES-Modifikator, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'leather_armor', name: 'Lederrüstung', category: 'Rüstung', armorType: 'light', weight: 5.0, details: 'RK = 11 + GES-Modifikator', isDefault: true },
  { id: 'studded_leather_armor', name: 'Beschlagene Lederrüstung', category: 'Rüstung', armorType: 'light', weight: 6.5, details: 'RK = 12 + GES-Modifikator', isDefault: true },

  // --- MITTELSCHWERE RÜSTUNG (Medium Armor) ---
  { id: 'hide_armor', name: 'Fellrüstung', category: 'Rüstung', armorType: 'medium', weight: 6.0, details: 'RK = 12 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'chain_shirt', name: 'Kettenhemd', category: 'Rüstung', armorType: 'medium', weight: 10.0, details: 'RK = 13 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'scale_mail', name: 'Schuppenpanzer', category: 'Rüstung', armorType: 'medium', weight: 20.0, details: 'RK = 14 + GES-Modifikator (max. +2), Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'breastplate', name: 'Brustplatte', category: 'Rüstung', armorType: 'medium', weight: 10.0, details: 'RK = 14 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'half_plate', name: 'Plattenpanzer', category: 'Rüstung', armorType: 'medium', weight: 20.0, details: 'RK = 15 + GES-Modifikator (max. +2), Nachteil auf Heimlichkeit', isDefault: true },

  // --- SCHWERE RÜSTUNG (Heavy Armor) ---
  { id: 'ring_mail', name: 'Ringpanzer', category: 'Rüstung', armorType: 'heavy', weight: 20.0, details: 'RK = 14, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'chain_mail', name: 'Kettenpanzer', category: 'Rüstung', armorType: 'heavy', weight: 27.5, details: 'RK = 16, STR min. 13 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'splint_armor', name: 'Schienenpanzer', category: 'Rüstung', armorType: 'heavy', weight: 30.0, details: 'RK = 17, STR min. 15 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'plate_armor', name: 'Ritterrüstung', category: 'Rüstung', armorType: 'heavy', weight: 32.5, details: 'RK = 18, STR min. 15 benötigt, Nachteil auf Heimlichkeit', isDefault: true },

  // --- SCHILDE (Shields) ---
  { id: 'shield', name: 'Schild', category: 'Rüstung', armorType: 'shield', weight: 3.0, details: 'RK +2', isDefault: true },

  // --- WERKZEUGE - HANDWERKSZEUGE (Artisan Tools) ---
  { id: 'tool_alchemist', name: 'Alchemistenausrüstung', category: 'Werkzeug', weight: 4.0, details: 'Attribut: Intelligenz (SG 15). Alchemistenfeuer, Säure etc. herstellen.', isDefault: true },
  { id: 'tool_brewer', name: 'Brauerzubehör', category: 'Werkzeug', weight: 4.5, details: 'Attribut: Intelligenz. Alkohol identifizieren, Gegengift herstellen.', isDefault: true },
  { id: 'tool_woodcarver', name: 'Holzschnitzerwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Holzgegenstände, Pfeile, Bögen herstellen.', isDefault: true },
  { id: 'tool_jeweler', name: 'Juwelierwerkzeug', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Intelligenz. Edelsteine bewerten, heilige Symbole herstellen.', isDefault: true },
  { id: 'tool_calligrapher', name: 'Kalligrafenwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Schöne Texte verfassen, Schriftrollen herstellen.', isDefault: true },
  { id: 'tool_cartographer', name: 'Kartografenwerkzeug', category: 'Werkzeug', weight: 3.0, details: 'Attribut: Weisheit. Karten zeichnen, Orientierung erleichtern.', isDefault: true },
  { id: 'tool_cook', name: 'Kochutensilien', category: 'Werkzeug', weight: 4.0, details: 'Attribut: Weisheit. Nahrung verfeinern, Rationen herstellen.', isDefault: true },
  { id: 'tool_leatherworker', name: 'Ledererwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Lederrüstungen, Beutel, Rucksäcke herstellen.', isDefault: true },
  { id: 'tool_glassblower', name: 'Glasbläserwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Intelligenz. Glasflaschen, Phiolen, Linsen herstellen.', isDefault: true },
  { id: 'tool_painter', name: 'Malutensilien', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Weisheit. Bilder zeichnen, Fokusse herstellen.', isDefault: true },
  { id: 'tool_mason', name: 'Maurerwerkzeug', category: 'Werkzeug', weight: 4.0, details: 'Attribut: Stärke. Stein bearbeiten, Flaschenzug herstellen.', isDefault: true },
  { id: 'tool_thieves', name: 'Diebeswerkzeug', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Geschicklichkeit. Schlösser knacken, Fallen entschärfen.', isDefault: true },
  { id: 'tool_forgery', name: 'Fälscherausrüstung', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Handschriften fälschen, Siegel duplizieren.', isDefault: true },
  { id: 'tool_poisoner', name: 'Giftmischerausrüstung', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Intelligenz. Gifte identifizieren und herstellen.', isDefault: true },
  { id: 'tool_herbalism', name: 'Kräuterkundeausrüstung', category: 'Werkzeug', weight: 1.5, details: 'Attribut: Weisheit. Heiltränke und Gegengifte herstellen.', isDefault: true },
  { id: 'tool_smith', name: 'Schmiedewerkzeug', category: 'Werkzeug', weight: 4.0, details: 'Attribut: Stärke. Metallwaffen und -rüstungen schmieden.', isDefault: true },
  { id: 'tool_carpenter', name: 'Schreinerwerkzeug', category: 'Werkzeug', weight: 3.0, details: 'Attribut: Stärke. Holzkonstruktionen, Fackeln, Truhen herstellen.', isDefault: true },
  { id: 'tool_cobbler', name: 'Schusterwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Schuhe herstellen/anpassen (Vorteil auf Akrobatik).', isDefault: true },
  { id: 'tool_potter', name: 'Töpferwerkzeug', category: 'Werkzeug', weight: 1.5, details: 'Attribut: Intelligenz. Tonkrüge und Keramik herstellen.', isDefault: true },
  { id: 'tool_tinker', name: 'Tüftlerwerkzeug', category: 'Werkzeug', weight: 5.0, details: 'Attribut: Geschicklichkeit. Winzige Apparate, Handschellen, Schlösser bauen.', isDefault: true },
  { id: 'tool_weaver', name: 'Weberwerkzeug', category: 'Werkzeug', weight: 2.5, details: 'Attribut: Geschicklichkeit. Kleidung flicken, Stoffe weben.', isDefault: true },

  // --- WERKZEUGE - SPIELSETS (Gaming Sets) ---
  { id: 'set_dragonchess', name: 'Drachenschach-Set', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Weisheit. Taktikspiel.', isDefault: true },
  { id: 'set_threedragon', name: 'Drei-Drachen-Ante-Set', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Weisheit. Kartenspiel.', isDefault: true },
  { id: 'set_cards', name: 'Spielkartenset', category: 'Werkzeug', weight: 0.1, details: 'Attribut: Weisheit. Klassisches Kartenspiel.', isDefault: true },

  // --- WERKZEUGE - MUSIKINSTRUMENTE (Musical Instruments) ---
  { id: 'inst_bagpipe', name: 'Dudelsack', category: 'Werkzeug', weight: 3.0, details: 'Attribut: Charisma (SG 10-15). Blasinstrument.', isDefault: true },
  { id: 'inst_flute', name: 'Flöte', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Charisma (SG 10-15). Holzblasinstrument.', isDefault: true },
  { id: 'inst_viol', name: 'Gambe', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Charisma (SG 10-15). Streichinstrument.', isDefault: true },
  { id: 'inst_dulcimer', name: 'Hackbrett', category: 'Werkzeug', weight: 5.0, details: 'Attribut: Charisma (SG 10-15). Saiteninstrument.', isDefault: true },
  { id: 'inst_drum', name: 'Trommel', category: 'Werkzeug', weight: 1.5, details: 'Attribut: Charisma (SG 10-15). Rhythmusinstrument.', isDefault: true },
  { id: 'inst_horn', name: 'Horn', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Charisma (SG 10-15). Blasinstrument.', isDefault: true },
  { id: 'inst_lute', name: 'Laute', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Charisma (SG 10-15). Saiteninstrument.', isDefault: true },
  { id: 'inst_lyre', name: 'Leier', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Charisma (SG 10-15). Saiteninstrument.', isDefault: true },
  { id: 'inst_panflute', name: 'Panflöte', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Charisma (SG 10-15). Blasinstrument.', isDefault: true },
  { id: 'inst_shawm', name: 'Schalmei', category: 'Werkzeug', weight: 0.5, details: 'Attribut: Charisma (SG 10-15). Holzblasinstrument.', isDefault: true },

  // --- WERKZEUGE - SONSTIGES ---
  { id: 'tool_navigator', name: 'Navigationswerkzeug', category: 'Werkzeug', weight: 1.0, details: 'Attribut: Weisheit. Kurs festlegen, Position bestimmen.', isDefault: true },

  // --- WEITERE AUSRÜSTUNG (Adventuring Gear) ---
  { id: 'backpack', name: 'Rucksack', category: 'Ausrüstung', weight: 2.0, details: 'Standard-Behälter. Fasst bis zu 15 kg.', isDefault: true },
  { id: 'rope_hemp', name: 'Hanfseil (15m)', category: 'Ausrüstung', weight: 5.0, details: 'Strapazierfähiges Seil.', isDefault: true },
  { id: 'torch', name: 'Fackel', category: 'Ausrüstung', weight: 0.5, details: 'Spendet 6m helles Licht für 1 Stunde.', isDefault: true },
  { id: 'rations', name: 'Rationen (1 Tag)', category: 'Ausrüstung', weight: 1.0, details: 'Kompakte Nahrung für unterwegs.', isDefault: true },
  { id: 'waterskin', name: 'Trinkschlauch', category: 'Ausrüstung', weight: 2.5, details: 'Hält ca. 2 Liter Flüssigkeit.', isDefault: true },
  { id: 'healing_potion', name: 'Heiltrank', category: 'Ausrüstung', weight: 0.2, details: 'Stellt 2d4 + 2 Trefferpunkte wieder her.', isDefault: true },
  { id: 'tent_two_person', name: 'Zelt (2-Personen)', category: 'Ausrüstung', weight: 10.0, details: 'Unterkunft für zwei Personen.', isDefault: true },
  { id: 'sleeping_bag', name: 'Schlafsack', category: 'Ausrüstung', weight: 2.0, details: 'Schutz beim Schlafen.', isDefault: true },
  { id: 'blanket', name: 'Decke', category: 'Ausrüstung', weight: 1.5, details: 'Spendet Wärme (Vorteil auf Kälte-Rettungswürfe).', isDefault: true },
  { id: 'tinderbox', name: 'Zunderkästchen', category: 'Ausrüstung', weight: 0.5, details: 'Zum schnellen Entfachen von Feuern.', isDefault: true },
  { id: 'caltrops', name: 'Krähenfüße (20er Beutel)', category: 'Ausrüstung', weight: 1.0, details: 'Verlangsamt Verfolger in einem 1,5m-Bereich.', isDefault: true },
  { id: 'ball_bearings', name: 'Metallkügelchen (1000er)', category: 'Ausrüstung', weight: 1.0, details: 'Kreaturen stürzen bei Misserfolg (GES-Rettungswurf).', isDefault: true },
  { id: 'handcuffs', name: 'Handschellen', category: 'Ausrüstung', weight: 0.5, details: 'Fesselt humanoide Kreaturen (SG 20 Befreiung).', isDefault: true },
  { id: 'lock', name: 'Schloss', category: 'Ausrüstung', weight: 0.5, details: 'Sichert Truhen/Türen (SG 15 Knacken).', isDefault: true },
  { id: 'mirror_steel', name: 'Spiegel (Stahl)', category: 'Ausrüstung', weight: 0.2, details: 'Handspiegel zum Spähen oder Signalisieren.', isDefault: true },
  { id: 'healers_kit', name: 'Heilerausrüstung', category: 'Ausrüstung', weight: 1.5, details: 'Erforderlich für Erste Hilfe (stabilisiert Sterbende).', isDefault: true },
  { id: 'climbers_kit', name: 'Kletterausrüstung', category: 'Ausrüstung', weight: 6.0, details: 'Gurtzeug, Haken etc. Sichert beim Klettern.', isDefault: true },
  { id: 'crowbar', name: 'Brechstange', category: 'Ausrüstung', weight: 2.5, details: 'Vorteil auf Stärkewürfe mit Hebelwirkung.', isDefault: true },
  { id: 'book_lore', name: 'Buch (Sachbuch)', category: 'Ausrüstung', weight: 2.5, details: 'Sachbuch. Gewährt Vorteil auf INT-Würfe zum Thema.', isDefault: true },
  { id: 'diplomat_pack', name: 'Diplomatenausrüstung', category: 'Ausrüstung', weight: 12.0, details: 'Truhe, Schriftrollenmappen, feine Kleidung, Tinte, Tintenfeder, Lampe, Öl, Papier, Parfüm, Siegellack, Seife.', isDefault: true },
  { id: 'explorer_pack', name: 'Entdeckerausrüstung', category: 'Ausrüstung', weight: 26.5, details: 'Rucksack, Schlafsack, Zunderkästchen, 10 Fackeln, Rationen (10 Tage), Trinkschlauch, 15m Hanfseil.', isDefault: true },
  { id: 'dungeoneer_pack', name: 'Gewölbeforscherausrüstung', category: 'Ausrüstung', weight: 28.0, details: 'Rucksack, Brechstange, Hammer, 10 Heringe, 10 Fackeln, Zunderkästchen, Rationen (10 Tage), Trinkschlauch, 15m Hanfseil.', isDefault: true },
  { id: 'priest_pack', name: 'Priesterausrüstung', category: 'Ausrüstung', weight: 11.5, details: 'Rucksack, Decke, 10 Kerzen, Zunderkästchen, Almosendose, 2 Weihrauchfässer, Weihrauch, Weihwasser, Weste, Rationen (2 Tage), Trinkschlauch.', isDefault: true },
  { id: 'scholar_pack', name: 'Gelehrtenausrüstung', category: 'Ausrüstung', weight: 5.0, details: 'Rucksack, Buch über ein Studiengebiet, Tinte (1 Fläschchen), Tintenfeder, 10 Bögen Pergament, kleine Tasche mit Sand, Messer.', isDefault: true },
  { id: 'entertainer_pack', name: 'Unterhaltungskünstler-Ausrüstung', category: 'Ausrüstung', weight: 17.0, details: 'Rucksack, Schlafsack, 2 Kostüme, 5 Kerzen, Rationen (5 Tage), Trinkschlauch, Verkleidungskit.', isDefault: true },
  { id: 'burglar_pack', name: 'Einbrecherausrüstung', category: 'Ausrüstung', weight: 21.5, details: 'Rucksack, 1000 Metallkügelchen, Bindfaden, Glocke, 5 Kerzen, Brechstange, Hammer, 10 Heringe, Laterne, 2 Flaschen Öl, Rationen (5 Tage), Zunderkästchen, Trinkschlauch, 15m Hanfseil.', isDefault: true },
  { id: 'holy_symbol', name: 'Heiliges Symbol', category: 'Ausrüstung', weight: 0.5, details: 'Fokus für Kleriker und Paladine.', isDefault: true },
  { id: 'druidic_focus', name: 'Druidischer Fokus', category: 'Ausrüstung', weight: 0.5, details: 'Fokus für Druiden (Mistelzweig, Kampfstab oder ähnliches).', isDefault: true },
  { id: 'arcane_focus_crystal', name: 'Arkaner Fokus (Kristall)', category: 'Ausrüstung', weight: 0.5, details: 'Fokus für Magier, Hexenmeister und Zauberer.', isDefault: true },
  { id: 'arcane_focus_orb', name: 'Arkaner Fokus (Kugel)', category: 'Ausrüstung', weight: 1.5, details: 'Fokus für Magier, Hexenmeister und Zauberer.', isDefault: true },
  { id: 'arcane_focus_staff', name: 'Arkaner Fokus (Stab)', category: 'Ausrüstung', weight: 2.0, details: 'Fokus für Magier, Hexenmeister und Zauberer.', isDefault: true },
  { id: 'book_occult', name: 'Buch (okkulte Überlieferungen)', category: 'Ausrüstung', weight: 2.5, details: 'Buch über okkulte Überlieferungen.', isDefault: true },
  { id: 'book_prayers', name: 'Buch (Gebetbuch)', category: 'Ausrüstung', weight: 2.5, details: 'Buch mit Gebeten.', isDefault: true },
  { id: 'book_philosophy', name: 'Buch (Philosophie)', category: 'Ausrüstung', weight: 2.5, details: 'Buch über Philosophie.', isDefault: true },
  { id: 'travelers_clothes', name: 'Reisekleidung', category: 'Ausrüstung', weight: 2.0, details: 'Einfache Kleidung für Reisen.', isDefault: true },
  { id: 'fine_clothes', name: 'Feine Kleidung', category: 'Ausrüstung', weight: 3.0, details: 'Kostbare Kleidung für festliche Anlässe.', isDefault: true },
  { id: 'dark_clothes', name: 'Dunkle Kleidung', category: 'Ausrüstung', weight: 1.5, details: 'Dunkle Kleidung mit Kapuze.', isDefault: true },
  { id: 'costume', name: 'Kostüm', category: 'Ausrüstung', weight: 2.0, details: 'Theater- oder Gauklerkleidung.', isDefault: true },
  { id: 'robe', name: 'Robe', category: 'Ausrüstung', weight: 2.0, details: 'Einfache oder verzierte Robe.', isDefault: true },
  { id: 'arrows_20', name: 'Pfeile (20 Stück)', category: 'Ausrüstung', weight: 0.5, details: '20 Pfeile für Bögen.', isDefault: true },
  { id: 'bolts_20', name: 'Bolzen (20 Stück)', category: 'Ausrüstung', weight: 0.5, details: '20 Bolzen für Armbrüste.', isDefault: true },
  { id: 'quiver', name: 'Köcher', category: 'Ausrüstung', weight: 0.5, details: 'Behälter für bis zu 20 Pfeile oder Bolzen.', isDefault: true },
  { id: 'tool_disguise', name: 'Verkleidungsausrüstung', category: 'Werkzeug', weight: 1.5, details: 'Attribut: Charisma. Ändert das Erscheinungsbild.', isDefault: true },
  { id: 'ink_vial', name: 'Tinte (1 Fläschchen)', category: 'Ausrüstung', weight: 0.0, details: '1 Fläschchen Tinte.', isDefault: true },
  { id: 'ink_pen', name: 'Tintenfeder', category: 'Ausrüstung', weight: 0.0, details: 'Feder zum Schreiben mit Tinte.', isDefault: true },
  { id: 'parchment_10', name: 'Pergament (10 Bögen)', category: 'Ausrüstung', weight: 0.1, details: '10 Bögen Pergament.', isDefault: true },
  { id: 'perfume', name: 'Parfüm', category: 'Ausrüstung', weight: 0.0, details: 'Fläschchen mit Parfüm.', isDefault: true },
  { id: 'lantern_hooded', name: 'Kapuzenlaterne', category: 'Ausrüstung', weight: 1.0, details: 'Kapuzenlaterne (9m Radius helles Licht).', isDefault: true },
  { id: 'iron_pot', name: 'Eisentopf', category: 'Ausrüstung', weight: 5.0, details: 'Eisentopf zum Kochen.', isDefault: true },
  { id: 'shovel', name: 'Schaufel', category: 'Ausrüstung', weight: 2.5, details: 'Schaufel zum Graben.', isDefault: true }
];

function generateMagicItems() {
  const magicItems = [];
  DEFAULT_EQUIPMENT.forEach(item => {
    if (item.category === 'Waffe' || item.category === 'Rüstung') {
      for (let bonus = 1; bonus <= 4; bonus++) {
        const magicItem = {
          ...item,
          id: `${item.id}_plus_${bonus}`,
          name: `${item.name} +${bonus}`,
          bonus: bonus,
          isDefault: true
        };

        if (item.category === 'Waffe') {
          magicItem.details = `${item.details} (+${bonus} auf Angriffs- und Schadenswürfe)`;
        } else if (item.category === 'Rüstung') {
          const nameLower = item.name.toLowerCase();
          const isShield = item.armorType === 'shield' || item.id === 'shield' || nameLower.includes('schild') || nameLower.includes('shield');
          if (isShield) {
            magicItem.details = `RK +${2 + bonus} (+${bonus} magischer Schild)`;
          } else {
            magicItem.details = `${item.details} (+${bonus} Rüstungsklasse-Bonus)`;
          }
        }
        magicItems.push(magicItem);
      }
    }
  });
  return magicItems;
}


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
  const CURRENT_VERSION = '17';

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

    // 5. Migrate Feats
    const featsData = localStorage.getItem(STORAGE_KEYS.FEATS);
    const defaultFeatsWithIsDefault = DEFAULT_FEATS.map(f => ({ ...f, isDefault: true }));
    if (featsData !== null) {
      try {
        const parsedFeats = JSON.parse(featsData);
        const customFeats = parsedFeats.filter(f => !f.isDefault && !DEFAULT_FEATS.some(df => df.id === f.id));
        localStorage.setItem(STORAGE_KEYS.FEATS, JSON.stringify([...defaultFeatsWithIsDefault, ...customFeats]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.FEATS, JSON.stringify(defaultFeatsWithIsDefault));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.FEATS, JSON.stringify(defaultFeatsWithIsDefault));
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

    // 6. Migrate Equipment
    const equipmentData = localStorage.getItem(STORAGE_KEYS.EQUIPMENT);
    const magicEquipment = generateMagicItems();
    const fullEquipmentList = [...DEFAULT_EQUIPMENT, ...magicEquipment];
    if (equipmentData !== null) {
      try {
        const parsedEquipment = JSON.parse(equipmentData);
        const customEquipment = parsedEquipment.filter(item => !item.isDefault);
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify([...fullEquipmentList, ...customEquipment]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(fullEquipmentList));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(fullEquipmentList));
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
        const existingIndex = parsedSpells.findIndex(s => s.id === defSpell.id);
        if (existingIndex === -1) {
          parsedSpells.push(defSpell);
          updated = true;
        } else if (parsedSpells[existingIndex].isDefault) {
          parsedSpells[existingIndex] = defSpell;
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
  const featsData = localStorage.getItem(STORAGE_KEYS.FEATS);
  if (featsData === null) {
    const seeded = DEFAULT_FEATS.map(f => ({ ...f, isDefault: true }));
    localStorage.setItem(STORAGE_KEYS.FEATS, JSON.stringify(seeded));
  } else {
    try {
      const parsedFeats = JSON.parse(featsData);
      const uniqueFeats = [];
      const ids = new Set();
      let updated = false;

      parsedFeats.forEach(feat => {
        const isDef = DEFAULT_FEATS.some(df => df.id === feat.id);
        const cleanFeat = { ...feat };
        if (isDef) {
          cleanFeat.isDefault = true;
        } else if (cleanFeat.isDefault === undefined) {
          cleanFeat.isDefault = false;
        }
        
        if (!ids.has(cleanFeat.id)) {
          ids.add(cleanFeat.id);
          uniqueFeats.push(cleanFeat);
        } else {
          updated = true;
        }
      });

      DEFAULT_FEATS.forEach(defFeat => {
        if (!ids.has(defFeat.id)) {
          uniqueFeats.push({ ...defFeat, isDefault: true });
          ids.add(defFeat.id);
          updated = true;
        }
      });

      if (updated || parsedFeats.length !== uniqueFeats.length) {
        localStorage.setItem(STORAGE_KEYS.FEATS, JSON.stringify(uniqueFeats));
      }
    } catch (e) {
      console.error("Error updating feats seed", e);
    }
  }

  const equipmentDataCheck = localStorage.getItem(STORAGE_KEYS.EQUIPMENT);
  const magicEquipment = generateMagicItems();
  const fullEquipmentList = [...DEFAULT_EQUIPMENT, ...magicEquipment];
  if (equipmentDataCheck === null) {
    localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(fullEquipmentList));
  } else {
    try {
      const parsedEquipment = JSON.parse(equipmentDataCheck);
      let updated = false;
      fullEquipmentList.forEach(defEq => {
        const existingIndex = parsedEquipment.findIndex(eq => eq.id === defEq.id);
        if (existingIndex === -1) {
          parsedEquipment.push(defEq);
          updated = true;
        } else if (parsedEquipment[existingIndex].isDefault) {
          parsedEquipment[existingIndex] = defEq;
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(parsedEquipment));
      }
    } catch (e) {
      console.error("Error updating equipment seed", e);
    }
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

const CLASS_STARTING_EQUIPMENT = {
  barbarian: {
    A: {
      items: [
        { id: 'greataxe', quantity: 1 },
        { id: 'handaxe', quantity: 4 },
        { id: 'explorer_pack', quantity: 1 }
      ],
      gold: 15,
      description: 'Zweihandaxt, 4 Beile, Entdeckerausrüstung und 15 GM'
    },
    B: {
      items: [],
      gold: 75,
      description: '75 GM'
    }
  },
  bard: {
    A: {
      items: [
        { id: 'leather_armor', quantity: 1 },
        { id: 'dagger', quantity: 2 },
        { id: 'entertainer_pack', quantity: 1 }
      ],
      choices: [
        {
          id: 'instrument',
          name: 'Musikinstrument',
          options: ['inst_bagpipe', 'inst_flute', 'inst_viol', 'inst_dulcimer', 'inst_drum', 'inst_horn', 'inst_lute', 'inst_lyre', 'inst_panflute', 'inst_shawm']
        }
      ],
      gold: 19,
      description: 'Lederrüstung, 2 Dolche, Musikinstrument deiner Wahl, Unterhaltungskünstler-Ausrüstung und 19 GM'
    },
    B: {
      items: [],
      gold: 90,
      description: '90 GM'
    }
  },
  cleric: {
    A: {
      items: [
        { id: 'chain_shirt', quantity: 1 },
        { id: 'shield', quantity: 1 },
        { id: 'mace', quantity: 1 },
        { id: 'holy_symbol', quantity: 1 },
        { id: 'priest_pack', quantity: 1 }
      ],
      gold: 7,
      description: 'Kettenhemd, Schild, Streitkolben, Heiliges Symbol, Priesterausrüstung und 7 GM'
    },
    B: {
      items: [],
      gold: 110,
      description: '110 GM'
    }
  },
  druid: {
    A: {
      items: [
        { id: 'leather_armor', quantity: 1 },
        { id: 'shield', quantity: 1 },
        { id: 'sickle', quantity: 1 },
        { id: 'quarterstaff', quantity: 1 },
        { id: 'explorer_pack', quantity: 1 },
        { id: 'tool_herbalism', quantity: 1 }
      ],
      gold: 9,
      description: 'Lederrüstung, Schild, Sichel, Druidischer Fokus (Kampfstab), Entdeckerausrüstung, Kräuterkundeausrüstung und 9 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  fighter: {
    A: {
      items: [
        { id: 'chain_mail', quantity: 1 },
        { id: 'greatsword', quantity: 1 },
        { id: 'flail', quantity: 1 },
        { id: 'javelin', quantity: 8 },
        { id: 'dungeoneer_pack', quantity: 1 }
      ],
      gold: 4,
      description: 'Kettenpanzer, Zweihandschwert, Flegel, 8 Wurfspeere, Gewölbeforscherausrüstung und 4 GM'
    },
    B: {
      items: [
        { id: 'studded_leather_armor', quantity: 1 },
        { id: 'scimitar', quantity: 1 },
        { id: 'shortsword', quantity: 1 },
        { id: 'longbow', quantity: 1 },
        { id: 'quiver', quantity: 1 },
        { id: 'arrows_20', quantity: 1 },
        { id: 'dungeoneer_pack', quantity: 1 }
      ],
      gold: 11,
      description: 'Beschlagene Lederrüstung, Krummsäbel, Kurzschwert, Langbogen, 20 Pfeile, Köcher, Gewölbeforscherausrüstung und 11 GM'
    },
    C: {
      items: [],
      gold: 155,
      description: '155 GM'
    }
  },
  monk: {
    A: {
      items: [
        { id: 'spear', quantity: 1 },
        { id: 'dagger', quantity: 5 },
        { id: 'explorer_pack', quantity: 1 }
      ],
      choices: [
        {
          id: 'tool_or_instrument',
          name: 'Handwerkszeug oder Musikinstrument',
          options: [
            'tool_alchemist', 'tool_brewer', 'tool_woodcarver', 'tool_jeweler', 'tool_calligrapher', 'tool_cartographer', 'tool_cook', 'tool_leatherworker', 'tool_glassblower', 'tool_painter', 'tool_mason', 'tool_thieves', 'tool_forgery', 'tool_poisoner', 'tool_herbalism', 'tool_smith', 'tool_carpenter', 'tool_cobbler', 'tool_potter', 'tool_tinker', 'tool_weaver',
            'inst_bagpipe', 'inst_flute', 'inst_viol', 'inst_dulcimer', 'inst_drum', 'inst_horn', 'inst_lute', 'inst_lyre', 'inst_panflute', 'inst_shawm'
          ]
        }
      ],
      gold: 11,
      description: 'Speer, 5 Dolche, Handwerkszeug oder Musikinstrument deiner Wahl, Entdeckerausrüstung und 11 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  paladin: {
    A: {
      items: [
        { id: 'chain_mail', quantity: 1 },
        { id: 'shield', quantity: 1 },
        { id: 'longsword', quantity: 1 },
        { id: 'javelin', quantity: 6 },
        { id: 'holy_symbol', quantity: 1 },
        { id: 'priest_pack', quantity: 1 }
      ],
      gold: 9,
      description: 'Kettenpanzer, Schild, Langschwert, 6 Wurfspeere, Heiliges Symbol, Priesterausrüstung und 9 GM'
    },
    B: {
      items: [],
      gold: 150,
      description: '150 GM'
    }
  },
  ranger: {
    A: {
      items: [
        { id: 'studded_leather_armor', quantity: 1 },
        { id: 'scimitar', quantity: 1 },
        { id: 'shortsword', quantity: 1 },
        { id: 'longbow', quantity: 1 },
        { id: 'quiver', quantity: 1 },
        { id: 'arrows_20', quantity: 1 },
        { id: 'druidic_focus', quantity: 1 },
        { id: 'explorer_pack', quantity: 1 }
      ],
      gold: 7,
      description: 'Beschlagene Lederrüstung, Krummsäbel, Kurzschwert, Langbogen, 20 Pfeile, Köcher, Druidischer Fokus (Mistelzweig), Entdeckerausrüstung und 7 GM'
    },
    B: {
      items: [],
      gold: 150,
      description: '150 GM'
    }
  },
  rogue: {
    A: {
      items: [
        { id: 'leather_armor', quantity: 1 },
        { id: 'dagger', quantity: 2 },
        { id: 'shortsword', quantity: 1 },
        { id: 'shortbow', quantity: 1 },
        { id: 'quiver', quantity: 1 },
        { id: 'arrows_20', quantity: 1 },
        { id: 'tool_thieves', quantity: 1 },
        { id: 'burglar_pack', quantity: 1 }
      ],
      gold: 8,
      description: 'Lederrüstung, 2 Dolche, Kurzschwert, Kurzbogen, 20 Pfeile, Köcher, Diebeswerkzeug, Einbrecherausrüstung und 8 GM'
    },
    B: {
      items: [],
      gold: 100,
      description: '100 GM'
    }
  },
  sorcerer: {
    A: {
      items: [
        { id: 'spear', quantity: 1 },
        { id: 'dagger', quantity: 2 },
        { id: 'arcane_focus_crystal', quantity: 1 },
        { id: 'dungeoneer_pack', quantity: 1 }
      ],
      gold: 28,
      description: 'Speer, 2 Dolche, Arkaner Fokus (Kristall), Gewölbeforscherausrüstung und 28 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  warlock: {
    A: {
      items: [
        { id: 'leather_armor', quantity: 1 },
        { id: 'sickle', quantity: 1 },
        { id: 'dagger', quantity: 2 },
        { id: 'arcane_focus_orb', quantity: 1 },
        { id: 'book_occult', quantity: 1 },
        { id: 'scholar_pack', quantity: 1 }
      ],
      gold: 15,
      description: 'Lederrüstung, Sichel, 2 Dolche, Arkaner Fokus (Kugel), Buch (okkulte Überlieferungen), Gelehrtenausrüstung und 15 GM'
    },
    B: {
      items: [],
      gold: 100,
      description: '100 GM'
    }
  },
  wizard: {
    A: {
      items: [
        { id: 'dagger', quantity: 2 },
        { id: 'arcane_focus_staff', quantity: 1 },
        { id: 'robe', quantity: 1 },
        { id: 'spellbook', quantity: 1 },
        { id: 'scholar_pack', quantity: 1 }
      ],
      gold: 5,
      description: '2 Dolche, Arkaner Fokus (Stab), Robe (Kleidung), Zauberbuch, Gelehrtenausrüstung und 5 GM'
    },
    B: {
      items: [],
      gold: 55,
      description: '55 GM'
    }
  }
};

const BACKGROUND_STARTING_EQUIPMENT = {
  noble: {
    A: {
      items: [
        { id: 'fine_clothes', quantity: 1 },
        { id: 'perfume', quantity: 1 }
      ],
      choices: [
        {
          id: 'gaming_set',
          name: 'Spielset',
          options: ['set_dragonchess', 'set_threedragon', 'set_cards']
        }
      ],
      gold: 29,
      description: 'Spielset deiner Wahl, feine Kleidung, Parfüm und 29 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  acolyte: {
    A: {
      items: [
        { id: 'tool_calligrapher', quantity: 1 },
        { id: 'book_prayers', quantity: 1 },
        { id: 'holy_symbol', quantity: 1 },
        { id: 'parchment_10', quantity: 1 },
        { id: 'robe', quantity: 1 }
      ],
      gold: 8,
      description: 'Kalligrafenwerkzeug, Gebetbuch, Heiliges Symbol, 10 Pergamentbögen, Robe und 8 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  farmer: {
    A: {
      items: [
        { id: 'sickle', quantity: 1 },
        { id: 'tool_carpenter', quantity: 1 },
        { id: 'healers_kit', quantity: 1 },
        { id: 'iron_pot', quantity: 1 },
        { id: 'shovel', quantity: 1 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      gold: 30,
      description: 'Sichel, Zimmererwerkzeug, Heilerausrüstung, Eisentopf, Schaufel, Reisekleidung und 30 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  hermit: {
    A: {
      items: [
        { id: 'quarterstaff', quantity: 1 },
        { id: 'tool_herbalism', quantity: 1 },
        { id: 'sleeping_bag', quantity: 1 },
        { id: 'book_philosophy', quantity: 1 },
        { id: 'lamp', quantity: 1 },
        { id: 'oil_flask', quantity: 3 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      gold: 16,
      description: 'Kampfstab, Kräuterkundeausrüstung, Schlafsack, Buch (Philosophie), Lampe, 3 Flaschen Öl, Reisekleidung und 16 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  merchant: {
    A: {
      items: [
        { id: 'tool_navigator', quantity: 1 },
        { id: 'pouch', quantity: 2 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      gold: 22,
      description: 'Navigationswerkzeug, 2 Beutel, Reisekleidung und 22 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  artisan: {
    A: {
      items: [
        { id: 'pouch', quantity: 2 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      choices: [
        {
          id: 'artisan_tool',
          name: 'Handwerkszeug',
          options: ['tool_alchemist', 'tool_brewer', 'tool_woodcarver', 'tool_jeweler', 'tool_calligrapher', 'tool_cartographer', 'tool_cook', 'tool_leatherworker', 'tool_glassblower', 'tool_painter', 'tool_mason', 'tool_thieves', 'tool_forgery', 'tool_poisoner', 'tool_herbalism', 'tool_smith', 'tool_carpenter', 'tool_cobbler', 'tool_potter', 'tool_tinker', 'tool_weaver']
        }
      ],
      gold: 32,
      description: 'Handwerkszeug deiner Wahl, 2 Beutel, Reisekleidung und 32 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  criminal: {
    A: {
      items: [
        { id: 'dagger', quantity: 2 },
        { id: 'tool_thieves', quantity: 1 },
        { id: 'crowbar', quantity: 1 },
        { id: 'pouch', quantity: 2 },
        { id: 'dark_clothes', quantity: 1 }
      ],
      gold: 16,
      description: '2 Dolche, Diebeswerkzeug, Brechstange, 2 Beutel, dunkle Kleidung und 16 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  traveler: {
    A: {
      items: [
        { id: 'dagger', quantity: 2 },
        { id: 'tool_thieves', quantity: 1 },
        { id: 'sleeping_bag', quantity: 1 },
        { id: 'pouch', quantity: 2 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      choices: [
        {
          id: 'gaming_set',
          name: 'Spielset',
          options: ['set_dragonchess', 'set_threedragon', 'set_cards']
        }
      ],
      gold: 16,
      description: '2 Dolche, Diebeswerkzeug, ein Spielset deiner Wahl, Schlafsack, 2 Beutel, Reisekleidung und 16 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  charlatan: {
    A: {
      items: [
        { id: 'tool_forgery', quantity: 1 },
        { id: 'costume', quantity: 1 },
        { id: 'fine_clothes', quantity: 1 }
      ],
      gold: 15,
      description: 'Fälscherausrüstung, Kostüm, feine Kleidung und 15 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  scribe: {
    A: {
      items: [
        { id: 'tool_calligrapher', quantity: 1 },
        { id: 'fine_clothes', quantity: 1 }
      ],
      gold: 32,
      description: 'Kalligrafenwerkzeug, feine Kleidung und 32 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  sailor: {
    A: {
      items: [
        { id: 'tool_navigator', quantity: 1 },
        { id: 'dagger', quantity: 1 },
        { id: 'club', quantity: 1 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      gold: 10,
      description: 'Navigationswerkzeug, Dolch, Knüppel (Belegnagel), Reisekleidung und 10 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  soldier: {
    A: {
      items: [
        { id: 'healers_kit', quantity: 1 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      choices: [
        {
          id: 'gaming_set',
          name: 'Spielset',
          options: ['set_dragonchess', 'set_threedragon', 'set_cards']
        }
      ],
      gold: 12,
      description: 'Spielset deiner Wahl, Heilerausrüstung, Reisekleidung und 12 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  entertainer: {
    A: {
      items: [
        { id: 'costume', quantity: 2 },
        { id: 'mirror_steel', quantity: 1 },
        { id: 'perfume', quantity: 1 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      choices: [
        {
          id: 'instrument',
          name: 'Musikinstrument',
          options: ['inst_bagpipe', 'inst_flute', 'inst_viol', 'inst_dulcimer', 'inst_drum', 'inst_horn', 'inst_lute', 'inst_lyre', 'inst_panflute', 'inst_shawm']
        }
      ],
      gold: 11,
      description: 'Musikinstrument deiner Wahl, 2 Kostüme, Handspiegel (Stahl), Parfüm, Reisekleidung und 11 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  guard: {
    A: {
      items: [
        { id: 'spear', quantity: 1 },
        { id: 'light_crossbow', quantity: 1 },
        { id: 'bolts_20', quantity: 1 },
        { id: 'lantern_hooded', quantity: 1 },
        { id: 'handcuffs', quantity: 1 },
        { id: 'quiver', quantity: 1 },
        { id: 'travelers_clothes', quantity: 1 }
      ],
      choices: [
        {
          id: 'gaming_set',
          name: 'Spielset',
          options: ['set_dragonchess', 'set_threedragon', 'set_cards']
        }
      ],
      gold: 12,
      description: 'Speer, leichte Armbrust, 20 Bolzen, ein Spielset deiner Wahl, Kapuzenlaterne, Handschellen, Köcher, Reisekleidung und 12 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  wayfinder: {
    A: {
      items: [
        { id: 'quarterstaff', quantity: 1 },
        { id: 'rope_hemp', quantity: 1 },
        { id: 'explorer_pack', quantity: 1 }
      ],
      gold: 11,
      description: 'Kampfstab, Hanfseil (15m), Entdeckerausrüstung und 11 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  },
  sage: {
    A: {
      items: [
        { id: 'tool_calligrapher', quantity: 1 },
        { id: 'book_lore', quantity: 1 },
        { id: 'parchment_10', quantity: 1 },
        { id: 'ink_vial', quantity: 1 },
        { id: 'ink_pen', quantity: 1 },
        { id: 'robe', quantity: 1 }
      ],
      gold: 8,
      description: 'Kalligrafenwerkzeug, Sachbuch, 10 Pergamentbögen, Tinte, Tintenfeder, Robe und 8 GM'
    },
    B: {
      items: [],
      gold: 50,
      description: '50 GM'
    }
  }
};

export const db = {
  getSkills() {
    return ALL_SKILLS;
  },
  getClassStartingEquipment() {
    return CLASS_STARTING_EQUIPMENT;
  },
  getBackgroundStartingEquipment() {
    return BACKGROUND_STARTING_EQUIPMENT;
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

  // FEATS
  getFeats() {
    return getCustomItems(STORAGE_KEYS.FEATS);
  },
  addFeat(feat) {
    const feats = getCustomItems(STORAGE_KEYS.FEATS);
    const newFeat = {
      ...feat,
      id: 'custom_feat_' + Date.now(),
      isDefault: false
    };
    feats.push(newFeat);
    saveCustomItems(STORAGE_KEYS.FEATS, feats);
    return newFeat;
  },
  updateFeat(updatedFeat) {
    const feats = getCustomItems(STORAGE_KEYS.FEATS);
    const index = feats.findIndex(f => f.id === updatedFeat.id);
    if (index > -1) {
      const isDefault = feats[index].isDefault;
      feats[index] = { ...feats[index], ...updatedFeat, isDefault };
      saveCustomItems(STORAGE_KEYS.FEATS, feats);
      return true;
    }
    return false;
  },
  deleteFeat(id) {
    let feats = getCustomItems(STORAGE_KEYS.FEATS);
    feats = feats.filter(f => f.id !== id);
    saveCustomItems(STORAGE_KEYS.FEATS, feats);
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
    localStorage.removeItem(STORAGE_KEYS.FEATS);
    localStorage.removeItem(STORAGE_KEYS.EQUIPMENT);
    initializeDb();
  },

  exportFullDatabase() {
    return JSON.stringify({
      races: getCustomItems(STORAGE_KEYS.RACES),
      classes: getCustomItems(STORAGE_KEYS.CLASSES),
      backgrounds: getCustomItems(STORAGE_KEYS.BACKGROUNDS),
      spells: getCustomItems(STORAGE_KEYS.SPELLS),
      feats: getCustomItems(STORAGE_KEYS.FEATS),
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
      if (data.feats) saveCustomItems(STORAGE_KEYS.FEATS, data.feats);
      if (data.equipment) saveCustomItems(STORAGE_KEYS.EQUIPMENT, data.equipment);
      return true;
    } catch (e) {
      console.error("Failed to import database", e);
      return false;
    }
  }
};
