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
    weaponProficiencies: ['Einfache Waffen', 'Handarmbrüste', 'Langschwerter', 'Rapier', 'Kurzschwerter'],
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
          { level: 3, name: 'Sterngestalt (Starry Form)', description: 'Nimm als Bonusaktion eine Sternen-Gestalt (Kelch, Bär, Drache) an, die deine Zauber oder Rettungswürfe verstärkt.' },
          { level: 3, name: 'Sternkarte (Star Map)', description: 'Du besitzt eine Sternkarte, die als Fokus dient, dir Führung gewährt und dir freie Anwendungen von Guiding Bolt schenkt.' },
          { level: 6, name: 'Kosmisches Omen', description: 'Wenn du nach einer langen Rast deine Sternkarte konsultierst, würfelst du einen W6. Bei einer geraden Zahl erhältst du eine Segen-Reaktion; bei einer ungeraden Zahl eine Unheil-Reaktion. Einmal pro Runde verwendbar.' },
          { level: 10, name: 'Erleuchtetes Geist (Twinkling Constellations)', description: 'Deine Sterngestalt erhält zusätzliche Effekte: Kelch heilt beim Zaubern auch dich, Bär gewährt dir 2W8 TP, Drache gewährt Flugbewegung 18 m (keine Konzentration nötig).' },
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
    weaponProficiencies: ['Einfache Waffen', 'Kurzschwerter'],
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
    weaponProficiencies: ['Einfache Waffen', 'Handarmbrüste', 'Langschwerter', 'Rapier', 'Kurzschwerter'],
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
    weaponProficiencies: ['Dolche', 'Darts', 'Schleudern', 'Viertelstäbe', 'Leichte Armbrüste'],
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
    weaponProficiencies: ['Dolche', 'Darts', 'Schleudern', 'Viertelstäbe', 'Leichte Armbrüste'],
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
  { id: 'ablenkung', name: 'Ablenkung', level: 5, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: S | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Du wirst unsichtbar, und gleichzeitig erscheint in deinem Bereich ein illusionärer Doppelgänger von dir.', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'alarm', name: 'Alarm', level: 1, school: 'Abwehr', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: 9 Meter | Komponenten: V, G, M (Glocke und Silberdraht) | Wirkungsdauer: 8 Stunden - ', classes: ['wizard', 'ranger'], isDefault: true },
  { id: 'antimagisches_feld', name: 'Antimagisches Feld', level: 8, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (Eisenspäne) | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Du wirst von einer antimagischen Aura mit einer Aus- sofern sie nicht von Artefakten oder ...', classes: ['cleric', 'wizard'], isDefault: true },
  { id: 'arkane_vitalitaet', name: 'Arkane Vitalität', level: 2, school: 'Abwehr', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: Unmittelbar - Du zapfst deine Lebenskraft an, um dich zu heilen. Wäürfle mit einem oder zwei deiner unverbrauchten Trefferpunktewürfel,...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'arkanes_schloss', name: 'Arkanes Schloss', level: 2, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (Goldstaub im Wert von mindestens | Wirkungsdauer: Bis der Zauber gebannt wird - 25 GM, den der Zauber verbraucht) Du berührst eine geschlossene Tür, ...', classes: ['wizard'], isDefault: true },
  { id: 'arkanes_tor', name: 'Arkanes Tor', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 150 Meter | Komponenten: V, G | Wirkungsdauer: - Konzentration, bis zu 10 Minuten Du erzeugst miteinander verbundene Teleportationsportale, Wähle zwei große freie Bereiche auf dem Bod...', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'arkanes_auge', name: 'Arkanes Auge', level: 4, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Stück Fledermausfell) | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Du erschaffst ein unsichtbares und unverwundbares Auge in Reichweite, das f...', classes: ['wizard'], isDefault: true },
  { id: 'arme_von_hadar', name: 'Arme Von Hadar', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: Unmittelbar - Aktion Du beschwörst Hadar und lässt Tentakel aus dir hervorbrechen.', classes: ['warlock'], isDefault: true },
  { id: 'auferstehung', name: 'Auferstehung', level: 7, school: 'Nekromantie', details: 'Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (ein Diamant im Wert von | Wirkungsdauer: Unmittelbar - mindestens 1.000 GM, den der Zauber verbraucht) Du erweckst mit einer Berührung eine tote Kr...', classes: ['bard', 'cleric'], isDefault: true },
  { id: 'aura_der_gesundheit', name: 'Aura Der Gesundheit', level: 3, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - Für die Wirkungsdauer geht eine Aura mit Ausströmung neun Metern von dir aus.', classes: ['druid', 'cleric', 'paladin'], isDefault: true },
  { id: 'aeusserlichkeiten', name: 'Äusserlichkeiten', level: 5, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: 8 Stunden - Du verleihst jeder Kreatur deiner Wahl in Reichweite, die du sehen kannst, ein illusionäres Erscheinun gsbild.', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'baumwandeln', name: 'Baumwandeln', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du erhältst die Fähigkeit, einen Baum zu betreten und aus einem anderen Baum derselben Art im Abstand von ...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'bewegungsfreiheit', name: 'Bewegungsfreiheit', level: 4, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Lederriemen) | Wirkungsdauer: 1 Stunde - Du berührst eine bereitwillige Kreatur. Für die Wirkungs- dauer ist die Bewegungsrate des Ziels auf schw...', classes: ['bard', 'druid', 'cleric', 'ranger'], isDefault: true },
  { id: 'befehl', name: 'Befehl', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar - Du gibst einer Kreatur in Reichweite, die du sehen kannst, einen ein Wort langen Befehl.', classes: ['bard', 'cleric', 'paladin'], isDefault: true },
  { id: 'blitzpfeil', name: 'Blitzpfeil', level: 3, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: Unmittelbar - du eine Kreatur mit einer Fernkampfwaffe getroffen oder verfehlt hast Wenn dein Angriffdas...', classes: ['ranger'], isDefault: true },
  { id: 'wesen_beschwoeren', name: 'Wesen Beschwören', level: 7, school: 'Beschwörung', details: 'Komponenten: V, G - Für om Eine Kreatur deiner Wahl im Abstand von bis zu 18 Metern von dir, die du sehen kannst, muss einen Weisheitsrettungswurf bestehen, oder sie erleidet für die Wirkungsdauer einen der folgenden ...', classes: ['cleric'], isDefault: true },
  { id: 'brennende_haende', name: 'Brennende Hände', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Selbst Du verschießt ein dünnes Flammenband. Jede Kreatur in einem Kegel von 4,5 Metern führt einen Geschicklichkeitsrettungswurf aus.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'kapitel_7_zauber_249_chromatische_kugel', name: 'Kapitel 7 | Zauber 249 Chromatische Kugel', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein Diamant im Wert von | Wirkungsdauer: Unmittelbar - mindestens 50 GM) Du schleuderst eine Energiekugel auf ein Ziel in Reichweite, Wähle für die Ar...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'dauerhafte_flamme', name: 'Dauerhafte Flamme', level: 2, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (Rubinstaub im Wert von - neutral RK 11 + Zaubergrad + 2 (nur Verteidiger) TP 40 + 10 für jeden Zaubergrad ab dem 6.', classes: ['druid', 'cleric', 'wizard'], isDefault: true },
  { id: 'donnerndes_niederstrecken', name: 'Donnerndes Niederstrecken', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn du | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar - ein Ziel mit einer Nahkampfwaffe oder einem waffenlosen Angriff getroffen hast Dein Hieb ...', classes: ['paladin'], isDefault: true },
  { id: 'dornenhagel', name: 'Dornenhagel', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar - du eine Kreatur mit einer Fernkampfwaffe getroffen hast Wenn du die Kreatur triffst, lässt d...', classes: ['ranger'], isDefault: true },
  { id: 'dornenwand', name: 'Dornenwand', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Handvoll Dornen) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du erschaffst eine Wand aus verworrenem Gestrüpp mit nadelspitzen Dornen.', classes: ['druid'], isDefault: true },
  { id: 'drachen_herbeirufen', name: 'Drachen Herbeirufen', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Gegenstand mit eingraviertem | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Drachenbildnis im Wert von mindestens 500 GM) Du rufst einen Drache...', classes: ['wizard'], isDefault: true },
  { id: 'zauber_253_drachenodem', name: 'Zauber 253 Drachenodem', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion | Reichweite: Berührung | Komponenten: V, G, M (eine scharfe Pfefferschote) | Wirkungsdauer: Konzentration, bis zu 1 Minute | Reichweite: Berührung - Du berührst eine bereitwillige Kreatur und...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'dunkelheit_drawmijs_sofortige_herbeizauberung', name: 'Dunkelheit Drawmijs Sofortige Herbeizauberung', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: 1 Minute oder Ritual | Komponenten: V, G, M (ein Saphir im Wert von mindestens | Zeitaufwand: Aktion | Komponenten: V, M (Fledermausfell und ein Kohlenstück) | Wirkungsdauer: Konzentration, bis zu 10 Minu...', classes: ['wizard'], isDefault: true },
  { id: 'einkerkerung', name: 'Einkerkerung', level: 9, school: 'Abwehr', details: '', classes: ['warlock', 'wizard'], isDefault: true },
  { id: 'einswerden_mit_der_natur', name: 'Einswerden Mit Der Natur', level: 5, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Du kommunizierst mit Naturgeistern und erlangst Wissen über deine Umgebung.', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'eismesser', name: 'Eismesser', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: G, M (ein Tropfen Wasser oder ein Stück Eis) | Wirkungsdauer: Unmittelbar - Du erzeugst eine Eisscherbe und schleuderst sie auf eine Kreatur in Reichweite.', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'eiswand', name: 'Eiswand', level: 6, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (ein Stück Quarz) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du erschaffst auf einer festen Oberfläche in Reichweite eine Eiswand.', classes: ['wizard'], isDefault: true },
  { id: 'elementar_beschwoeren', name: 'Elementar Beschwören', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Aktion Du beschwörst einen großen immateriellen Geist von den Elementarebenen, der in einem freien Bereich in...', classes: ['druid', 'wizard'], isDefault: true },
  { id: 'energiekaefig', name: 'Energiekäfig', level: 7, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 30 Meter | Wirkungsdauer: Konzentration, bis zu ] Stunde - Stichschaden und Hiebschaden (nur Erde) Immunitäten Feuer (nur Feuer), Gift; Erschöpft, Gelähmt, Sinne Dunkelsicht 18 m, Pas...', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'elementare_waffe_energiewand', name: 'Elementare Waffe Energiewand', level: 5, school: 'Hervorrufung', details: 'Verwenden von Zauberplätzen höheren Grades: Wertekasten.', classes: ['wizard'], isDefault: true },
  { id: 'erde_bewegen', name: 'Erde Bewegen', level: 6, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Miniaturschaufel) | Wirkungsdauer: Konzentration, bis zu 2 Stunden | Wirkungsdauer: Konzentration, bis zu 1 Minute | Komponenten: V, G, M (ein ge...', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'erinnerung_veraendern', name: 'Erinnerung Verändern', level: 5, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du versuchst, die Erinnerungen einer anderen Kreatur umzuformen.', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'erwecken', name: 'Erwecken', level: 5, school: 'Transmutation', details: 'Zeitaufwand: 8 Stunden | Reichweite: Berührung | Komponenten: V, G, M (ein Achat im Wert von mindestens | Wirkungsdauer: Unmittelbar - 1.000 GM, den der Zauber verbraucht) Du verbringst den Zeitaufwand damit, magische...', classes: ['bard', 'druid'], isDefault: true },
  { id: 'explosion_der_zauberei', name: 'Explosion Der Zauberei', level: 0, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G | Wirkungsdauer: Unmittelbar - 36 Meter Du wirkst zauberische Energie auf eine Kreatur oder einen Gegenstand in Reichweite.', classes: ['sorcerer'], isDefault: true },
  { id: 'erzwungenes_duell', name: 'Erzwungenes Duell', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - Bonusaktion Attributsmodifikator. Zaubertrick-Aufwertung: Der Schaden wird um jeweils 1W8 erhöht, wenn du die 5.', classes: ['paladin'], isDefault: true },
  { id: 'feengeist', name: 'Feengeist', level: 1, school: 'Hervorrufung', details: 'Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - Gegenstände innerhalb eines Würfels mit sechs Metern Kantenlänge in Reichweite werden von blauem, grünem ‚oder violettem Licht (n...', classes: ['bard', 'druid'], isDefault: true },
  { id: 'feenwesen_beschwoeren', name: 'Feenwesen Beschwören', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Angriffen aus, die der Hälfte des Zaubergrads entspricht (abgerundet), Feenklinge: Nahkampfangriffswur...', classes: ['druid'], isDefault: true },
  { id: 'fesselnder_schlag', name: 'Fesselnder Schlag', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - wenn du eine Kreatur mit einer Waffe getroffen hast Wenn du das Ziel triffst, ...', classes: ['ranger'], isDefault: true },
  { id: 'elfenmagierin_demonstriert_das_problemloesepotenlial_des_zaubers_feuerball_feuerpfeil', name: 'Elfenmagierin Demonstriert Das Problemlösepotenlial Des Zaubers Feuerball. Feuerpfeil', level: 0, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar - Du schleuderst einen Feuerfunken auf eine Kreatur oder einen Gegenstand in Reichweite.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'feuersturm', name: 'Feuersturm', level: 7, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar - Ein Feuersturm erscheint in Reichweite. Der Bereich des Sturms besteht aus bis zu zehn Würfeln mit drei Metern Kantenlänge, ...', classes: ['druid', 'cleric', 'sorcerer'], isDefault: true },
  { id: 'finger_des_todes', name: 'Finger Des Todes', level: 7, school: 'Nekromantie', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar - einmal pro Zug ausführen. Zu Beginn jedes deiner Züge bewegt sich die Wolke um drei Meter in einer Richtung deiner Wahl von ...', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'flammen_erzeugen', name: 'Flammen Erzeugen', level: 0, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 10 Minuten - In deiner Hand erscheint für die Wirkungsdauer eine flackernde Flamme.', classes: ['druid'], isDefault: true },
  { id: 'flammenklinge', name: 'Flammenklinge', level: 2, school: 'Hervorrufung', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (ein Sumach-Blatt) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du erschaffst eine feurige Klinge in deiner freien Hand. Die Klinge ähnelt ei...', classes: ['druid', 'sorcerer'], isDefault: true },
  { id: 'flammenkugel', name: 'Flammenkugel', level: 2, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Kugel aus Wachs) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du erzeugst in einem freien Bereich in Reichweite auf dem Boden eine flammende...', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'iw6_flammenschlag', name: 'Iw6 Flammenschlag', level: 5, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Prise Schwefel) | Wirkungsdauer: Unmittelbar - Eine vertikale Säule aus strahlendem Feuer fährt von oben herab.', classes: ['cleric'], isDefault: true },
  { id: 'fleisch_zu_stein', name: 'Fleisch Zu Stein', level: 6, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: | Wirkungsdauer: Konzentration, bis zu 1 Minute - V, G, M (eine Schreckhahn-Feder) Du versuchst, eine Kreatur in Reichweite, die du sehen kannst, in Stein zu v...', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'flimmern', name: 'Flimmern', level: 3, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Minute - Würfle während der Wirkungsdauer am Ende jedes deiner Züge mit 1W6.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'fluch_brechen', name: 'Fluch Brechen', level: 3, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G - sichersten Weg von dir, sofern möglich. Beendet eine Kreatur ihren Zug in einem Bereich, in dem du nicht in ihrer Sichtlinie bist, führt sie einen Weish...', classes: ['warlock', 'cleric', 'wizard', 'paladin'], isDefault: true },
  { id: 'gedankendorn', name: 'Gedankendorn', level: 2, school: 'Erkenntnis', details: 'Wirkungsdauer: Konzentration, bis zu 1 Stunde - Bannzauber2. Grades (Kleriker, Paladin)', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'gedankensplitter', name: 'Gedankensplitter', level: 0, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: 1 Runde - Du versuchst, den Verstand einer Kreatur in Reichweite, die du sehen kannst, vorübergehend zu zersplittern.', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'beleben_wirkt_gefuehle_besaenftigen', name: 'Beleben Wirkt. Gefühle Besänftigen', level: 2, school: 'Verzauberung', details: '', classes: ['bard', 'cleric'], isDefault: true },
  { id: 'gegenstaende_beleben', name: 'Gegenstände Beleben', level: 5, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Auf deinen Befehl hin werden Gegenstände belebt. Wähle eine Anzahl nichtmagischer Gegenstände in Reichwe...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'gehaessiger_spott', name: 'Gehässiger Spott', level: 0, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar - Du entfesselst eine Reihe von Beleidigungen mit subtilen Verzauberungen auf eine Kreatur in Reichweite, die du hören oder sehe...', classes: ['bard'], isDefault: true },
  { id: 'gegenzauber', name: 'Gegenzauber', level: 3, school: 'Abwehr', details: 'Zeitaufwand: Reaktion, die du ausführst, wenn du siehst, wie | Reichweite: 18 Meter - eine Kreatur im Abstand von bis zu 18 Metern von dir einen Zaubertrick-Aufwertung: Der Schaden wird um jeweils 1W6 erhöht, wenn du ...', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'gestaltwandel', name: 'Gestaltwandel', level: 9, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Jadediadem im Wert von | Wirkungsdauer: Konzentration, bis zu 1 Stunde - In einem freien Bereich deiner Wahl in Reichweite, den du schen kannst, ers...', classes: ['druid', 'wizard'], isDefault: true },
  { id: 'glyphe_des_schutzes', name: 'Glyphe Des Schutzes', level: 3, school: 'Abwehr', details: 'Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (Diamantpulver im Wert von | Wirkungsdauer: Bis der Zauber gebannt oder die Glyphe - mindestens 200 GM, das der Zauber verbraucht) ausgelöst wird Du...', classes: ['bard', 'cleric', 'wizard'], isDefault: true },
  { id: 'goettliche_gunst', name: 'Göttliche Gunst', level: 1, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V,G | Wirkungsdauer: 1 Minute - Für die Wirkungsdauer bewirkst du mit Angriffen, die du mit Waffen ausführst, bei jedem Treffer zusätzlich IW4 gleißenden Sc...', classes: ['paladin'], isDefault: true },
  { id: 'goettliche_fuehrung', name: 'Göttliche Führung', level: 0, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du berührst eine bereitwillige Kreatur und wählst eine Fertigkeit aus.', classes: ['druid', 'cleric'], isDefault: true },
  { id: 'goettliches_wort', name: 'Göttliches Wort', level: 7, school: 'Hervorrufung', details: 'Zeitaufwand: Bonusaktion | Reichweite: 9 Meter | Komponenten: | Wirkungsdauer: - V Unmittelbar Du sprichst ein Wort, das von der Macht der Oberen Ebenen erfüllt ist.', classes: ['cleric'], isDefault: true },
  { id: 'gute_beeren', name: 'Gute Beeren', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: | Wirkungsdauer: 24 Stunden - V, G, M (ein Mistelzweig) In deiner Hand erscheinen zehn Beeren, die für die Wirkungsdauer von Magie erfüllt sind.', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'gutes_und_boeses_entdecken', name: 'Gutes Und Böses Entdecken', level: 1, school: 'Erkenntnis', details: '', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'gutes_und_boeses_bannen', name: 'Gutes Und Böses Bannen', level: 5, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (Silber- und Eisenpulver) | Wirkungsdauer: Konzentration, bis zu 1 Minute | Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer:...', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'en_geist_auszutreibeng_halbebene', name: 'En Geist Auszutreibeng Halbebene', level: 8, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: S | Wirkungsdauer: 1 Stunde | Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G, M (ein Span Süßholzwurzel) | Wirkungsdauer: Konzentration, bis zu 1 Minute...', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'heilendes_wort', name: 'Heilendes Wort', level: 1, school: 'Abwehr', details: 'Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar - Eine Kreatur deiner Wahl in Reichweite, die du sehen kannst, erhält Trefferpunkte in Höhe von 2WA plus deinem Zauberwirke...', classes: ['bard', 'druid', 'cleric'], isDefault: true },
  { id: 'heilige_flamme', name: 'Heilige Flamme', level: 0, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Auf eine Kreatur in Reichweite, die du sehen kannst, schießt ein Strahl aus gleißenden Flammen herab.', classes: ['cleric'], isDefault: true },
  { id: 'heiliges_gespraech', name: 'Heiliges Gespräch', level: 5, school: 'Erkenntnis', details: 'Zeitaufwand: ] Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (Weihrauch) | Wirkungsdauer: ] Minute - Du nimmst mit einer Gottheit oder dem Stellvertreter einer Gottheit Kontakt auf und stellst bis zu ...', classes: ['cleric'], isDefault: true },
  { id: 'heilung', name: 'Heilung', level: 6, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Wähle eine Kreatur in Reichweite aus, die du sehen kannst. Positive Energie durchströmt das Ziel, das 70 Trefferpunkte zurü...', classes: ['druid', 'cleric'], isDefault: true },
  { id: 'heldenmahl', name: 'Heldenmahl', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: 10 Minuten | Reichweite: Selbst | Komponenten: V, G, M (eine mit Edelsteinen verzierte | Wirkungsdauer: Unmittelbar - Schale im Wert von mindestens 1.000 GM, die der Zauber verbraucht) Du beschwörst ein F...', classes: ['bard', 'druid', 'cleric'], isDefault: true },
  { id: 'heldenmut', name: 'Heldenmut', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du berührst eine bereitwillige Kreatur und erfüllst sie mit Tapferkeit.', classes: ['bard', 'paladin'], isDefault: true },
  { id: 'hellsehen', name: 'Hellsehen', level: 3, school: 'Erkenntnis', details: 'Zeitaufwand: 10 Minuten | Reichweite: 1,6 Kilometer | Komponenten: V, G, M (ein Fokus im Wert von mindestens | Wirkungsdauer: Konzentration, bis zu 10 Minuten - 100 GM - entweder ein juwelenbesetztes Horn zum Hören od...', classes: ['bard', 'cleric', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'hoellischer_tadel', name: 'Höllischer Tadel', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Reaktion, die du ausführst, wenn du Schaden | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - durch eine Kreatur im Abstand von bis zu 18 Metern von dir erlitten hast, die du sehen...', classes: ['warlock'], isDefault: true },
  { id: 'identif', name: 'Identif', level: 1, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: Berührung | Komponenten: V, G, M (eine Perle im Wert von mindestens - ', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'illusionsschrift', name: 'Illusionsschrift', level: 1, school: 'Illusion', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: Berührung | Komponenten: G, M (Tinte im Wert von mindestens 10 GM, | Wirkungsdauer: 10 Tage - die der Zauber verbraucht) Du schreibst auf Pergament, Papier oder ein ande...', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'insektenplage', name: 'Insektenplage', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 90 Meter | Komponenten: V, G, M (eine Heuschrecke) | Wirkungsdauer: - ji Konzentration, bis zu 10 Minuten In einer Kugel mit einem Radius von sechs Metern um einen Punkt deiner Wahl i...', classes: ['druid', 'cleric', 'sorcerer'], isDefault: true },
  { id: 'irrgarten', name: 'Irrgarten', level: 8, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du verbannst eine Kreatur in Reichweite, die du sehen kannst, auf eine labyrinthartige Halbebene.', classes: ['wizard'], isDefault: true },
  { id: 'jallarzis_sturm_des_strahlens', name: 'Jallarzis Sturm Des Strahlens', level: 5, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (eine Prise Phosphor) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du entfesselst in einem zwölf Meter hohen Zylinder mit einem Radius von sechs M...', classes: ['warlock', 'wizard'], isDefault: true },
  { id: 'kettenblitz', name: 'Kettenblitz', level: 6, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: | Wirkungsdauer: Unmittelbar - V, G, M (drei Silbernadeln) sie zu einer gefrorenen Statue, bis sie auftaut.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'klopfen', name: 'Klopfen', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V - ', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'klingenbarriere', name: 'Klingenbarriere', level: 6, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Wähle einen Gegenstand in Reichweite aus, den du sehen kannst.', classes: ['cleric'], isDefault: true },
  { id: 'konstrukt_herbeirufen', name: 'Konstrukt Herbeirufen', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (eine Schatulle im Wert von - Jede Kreatur führt den Rettungswurf nur einmal pro Zug aus iel ein lautes Klopfgeräusch von sich, welches bis zu 90 Meter...', classes: ['wizard'], isDefault: true },
  { id: 'kreuzfahrermantel', name: 'Kreuzfahrermantel', level: 3, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute | Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 1 Minute...', classes: ['paladin'], isDefault: true },
  { id: 'lenkendes_geschoss', name: 'Lenkendes Geschoss', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter - Oses TRuGBıLo Kann Itiu', classes: ['cleric'], isDefault: true },
  { id: 'lautloses_trugbild', name: 'Lautloses Trugbild', level: 1, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Vlies) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du erschaffst das Abbild eines Gegenstands, einer Kreatur ‚oder eines anderen sic...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'leomunds_geheime_truhe', name: 'Leomunds Geheime Truhe', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Truhe in den Abmessungen | Wirkungsdauer: Bis der Zauber gebannt wird - 90 mal 60 mal 60 Zentimeter aus seltenen Materialien im Wert von mindest...', classes: ['wizard'], isDefault: true },
  { id: 'leomunds_winzige_huette', name: 'Leomunds Winzige Hütte', level: 3, school: 'Hervorrufung', details: 'abgedeckt, so wird das Licht blockiert. Der Zauber endet vorzeitig, wenn du ihn erneut wirkst.', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'maechtige_unsichtbarkeit', name: 'Mächtige Unsichtbarkeit', level: 4, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Eine Kreatur, die du berührs Zauber endet, ‚wird unsichtbar, bis der Du berührst einen Gegenstand von h...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'magischer_mund', name: 'Magischer Mund', level: 2, school: 'Illusion', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: 9 Meter | Komponenten: V, G, M (Jadestaub im Wert von mindestens | Wirkungsdauer: Bis der Zauber gebannt wird - 10 GM, den der Zauber verbraucht) Du implantierst eine Bo...', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'zauber_289_magisches_gefaess', name: 'Zauber 289 Magisches Gefäss', level: 6, school: 'Nekromantie', details: 'Zeitaufwand: 1 Minute | Reichweite: Selbst | Komponenten: V, G, M (ein Edelstein, ein Kristall oder eine | Wirkungsdauer: Bis der Zauber gebannt wird - Reliquie im Wert von mindestens 500 GM) Dein Körper verfällt in e...', classes: ['wizard'], isDefault: true },
  { id: 'zauber_magisches_geschoss', name: 'Zauber Magisches Geschoss', level: 1, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G | Wirkungsdauer: Unmittelbar - 36 Meter Du erschaffst drei leuchtende Wurfpfeile aus magischer Energie.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'magierhand', name: 'Magierhand (Mage Hand)', level: 0, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: 1 Minute - Eine spektrale, schwebende Hand erscheint an einem Punkt deiner Wahl in Reichweite. Du kannst sie steuern, um Gegenstände zu verändern, Behälter zu öffnen oder zu schließen.', classes: ['bard', 'warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'massen_einfluesterung', name: 'Massen-Einflüsterung', level: 6, school: 'Verzauberung', details: 'Zeitaufwand: | Reichweite: 18 Meter | Komponenten: V, M (eine Schlangenzunge) | Wirkungsdauer: 24 Stunden - Aktion Du schlägst - mit höchstens 25 Worten - bis zu zwölf Kreaturen in Reichweite, die du sehen kannst und ...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'massen_heilendes_wort', name: 'Massen-Heilendes Wort', level: 3, school: 'Abwehr', details: 'Zeitaufwand: | Reichweite: 18 Meter | Komponenten: V | Wirkungsdauer: Unmittelbar - Bonusaktion Bis zu sechs Kreaturen deiner Wahl in Reichweite, die du Von einem Punkt deiner Wahl in Reichweite geht eine Woge heilend...', classes: ['bard', 'cleric'], isDefault: true },
  { id: 'heilen', name: 'Heilen', level: 5, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G - zurück. Verwenden von Zauberplätzen höheren Grades: Für jeden', classes: ['bard', 'druid', 'cleric'], isDefault: true },
  { id: 'melfs_saeurepfeil', name: 'Melfs Säurepfeil', level: 2, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein zerstoßenes Rhabarberblatt) | Wirkungsdauer: - Unmittelbar Auf ein Ziel in Reichweite schießt ein schimmernder grüner Pfeil, der in einem Sprühreg...', classes: ['wizard'], isDefault: true },
  { id: 'meteoritenschwarm', name: 'Meteoritenschwarm', level: 9, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 1,6 Kilometer | Komponenten: V, G | Wirkungsdauer: Unmittelbar - An vier verschiedenen Punkten in Reichweite, die du sehen kannst, stürzen lodernde Feuerkugeln zu Boden.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 't_pflanzen_sprechen', name: 'T Pflanzen Sprechen', level: 3, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 10 Minuten - In einer unbeweglichen Ausströmung von bis zu neun Metern um dich erfüllst du Pflanzen mit begrenztem Bewusstsein, sodass sie ...', classes: ['bard', 'druid', 'ranger'], isDefault: true },
  { id: 'mordenkainens_herrliches_herrenhaus', name: 'Mordenkainens Herrliches Herrenhaus', level: 7, school: 'Beschwörung', details: 'Zeitaufwand: 1 Minute | Reichweite: 90 Meter | Komponenten: V, G, M (eine Miniatur-Tür im Wert von | Wirkungsdauer: 24 Stunden - mindestens 15 GM) Du beschwörst in Reichweite eine schimmernde Tür, die für die Wirkungs...', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'mordenkainens_privates', name: 'Mordenkainens Privates', level: 4, school: 'Abwehr', details: '', classes: ['wizard'], isDefault: true },
  { id: 'mordenkainens_treuer_hund', name: 'Mordenkainens Treuer Hund', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Silberpfeife) | Wirkungsdauer: 8 Stunden - Du beschwörst in einem freien Bereich in Reichweite, den du schen kannst, einen geisterhaften Wachhund.', classes: ['wizard'], isDefault: true },
  { id: 'zauber_295_nahrung_und_wasser_erschaffen_netz', name: 'Zauber 295 Nahrung Und Wasser Erschaffen Netz', level: 2, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar | Zeitaufwand: Aktion - ', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'nebelschritt', name: 'Nebelschritt (Misty Step)', level: 2, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar - Umgeben von silbrigem Nebel teleportierst du dich bis zu 9 Meter weit an einen freien Ort, den du sehen kannst.', classes: ['bard', 'warlock', 'wizard', 'sorcerer', 'druid'], isDefault: true },
  { id: 'nahrung_und_wasser_reinigen', name: 'Nahrung Und Wasser Reinigen', level: 1, school: 'Transmutation', details: 'Zeitaufwand: Aktion oder Ritual | Reichweite: 3 Meter | Komponenten: V,G | Wirkungsdauer: - Unmittelbar Du entfernst Gifte und Verderbnis aus nichtmagischen Speisen und Getränken in einer Kugel mit einem Radius von 1,...', classes: ['druid', 'cleric', 'paladin'], isDefault: true },
  { id: 'notfall', name: 'Notfall', level: 6, school: 'Abwehr', details: 'Zeitaufwand: 10 Minuten | Reichweite: Selbst - ', classes: ['wizard'], isDefault: true },
  { id: 'otilukes_frostsphaere', name: 'Otilukes Frostsphäre', level: 6, school: 'Hervorrufung', details: 'Zeitaufwand: | Reichweite: 90 Meter | Komponenten: V, G, M (eine Miniatur-Kristallkugel) | Wirkungsdauer: Unmittelbar - Aktion Du verschießt eine eisige Kugel an einen Punkt deiner Wahl in Reichweite, wo sie zu einer ...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'otilukes_unverwuestliche_sphaere', name: 'Otilukes Unverwüstliche Sphäre', level: 4, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Glaskugel) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Eine schimmernde Kugel umschließt eine Kreatur oder einen Gegenstand von jeweils höch...', classes: ['wizard'], isDefault: true },
  { id: 'ottos_unwiderstehlicher_tanz', name: 'Ottos Unwiderstehlicher Tanz', level: 6, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - Eine Kreatur in Reichweite, die du sehen kannst, muss einen Weisheitsrettungswurf ausführen.', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'person_beherrschen', name: 'Person Beherrschen', level: 5, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 1 Minute - ', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'pfeilsalve_beschwoeren', name: 'Pfeilsalve Beschwören', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Aktion - Das Ziel gehorcht in seinem Zug, so gut es kann. Wenn es (keine Aktion erforderlich), beispielsweise „Greife diese Kreatur an“, „Laufe dorthin“ oder „Hole diesen Gegenstand“.', classes: ['ranger'], isDefault: true },
  { id: 'pfeilspalier', name: 'Pfeilspalier', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Ziergeflecht) | Wirkungsdauer: 8 Stunden - Du berührst bis zu vier nichtmagische Pfeile oder Armbrustbolzen und steckst sie in deinem Bereich in ...', classes: ['ranger'], isDefault: true },
  { id: 'pflanzentor', name: 'Pflanzentor', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 3 Meter | Komponenten: V,G | Wirkungsdauer: 1 Minute - PFLANZENTOR uno BAUMWANDELN MACHEN Aus BÄUMEN Ein TRANSBORTNETZWERK.', classes: ['druid'], isDefault: true },
  { id: 'quell_des_mondlichts', name: 'Quell Des Mondlichts', level: 4, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Licht und in einem Radius von weiteren sechs Metern dämmriges Licht, Für die Wirkungsdauer bist du gegen...', classes: ['bard', 'druid'], isDefault: true },
  { id: 'rarys_telepathisches_band', name: 'Rarys Telepathisches Band', level: 5, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion oder Ritual | Reichweite: 9 Meter | Komponenten: V, G, M (zwei Eier) | Wirkungsdauer: 1 Stunde - Du erschaffst zwischen bis zu acht bereitwilligen Kreaturen deiner Wahl in Reichweite eine telepathi...', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'rascher_rueckzug', name: 'Rascher Rückzug', level: 1, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du führst die Spurt-Aktion aus, und bis der Zauber endet, | kannst du sie erneut als Bonusaktion au...', classes: ['warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'regenbogenspiel', name: 'Regenbogenspiel', level: 7, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Du verschießt in einem Kegel von 18 Metern acht Lichtstrahlen.', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'reittier_finden', name: 'Reittier Finden', level: 2, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V,G | Wirkungsdauer: Unmittelbar - | Du beschwörst ein außerweltliches Wesen , das sich als treues Reittier in einem freien Bereich deiner Wahl in Reichweite ma...', classes: ['paladin'], isDefault: true },
  { id: 'rieseninsekt', name: 'Rieseninsekt', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Wirkungsdauer: Konzentration, bis zu 10 Minuten | Reichweite: 18 Meter | Komponenten: V, G - -4 Spinnenklettern: Das Insekt kann ohne Attributswürfe schwierige Oberflächen erklimmen und sich an D...', classes: ['druid'], isDefault: true },
  { id: 'rindenhaut', name: 'Rindenhaut', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion | Reichweite: Berührung | Komponenten: V, G, M (eine Handvoll Rinde) | Wirkungsdauer: 1 Stunde - Du berührst eine bereitwillige Kreatur. F Wirkungsdauer nimmt die Haut de: rindenartiges Ersche...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'sagenkunde', name: 'Sagenkunde', level: 5, school: 'Erkenntnis', details: 'Zeitaufwand: 10 Minuten | Reichweite: Selbst | Komponenten: V, G, M (Weihrauch im Wert von mindestens | Wirkungsdauer: Unmittelbar - 250 GM, den der Zauber verbraucht, und vier Stücke Elfenbein im Wert von jeweils min...', classes: ['bard', 'cleric', 'wizard'], isDefault: true },
  { id: 'schauriger_strahl', name: 'Schauriger Strahl', level: 0, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V,G | Wirkungsdauer: Unmittelbar - 36 Meter Du schleuderst einen Strahl aus knisternder Energie Führe einen ernkampf-Zauberangrigegen ff eine Kreatur ‚oder einen Gegens...', classes: ['warlock'], isDefault: true },
  { id: 'scheingelaende', name: 'Scheingelände', level: 4, school: 'Illusion', details: 'Zeitaufwand: 10 Minuten | Reichweite: 90 Meter | Komponenten: V, G, M (ein Pilz) | Wirkungsdauer: 24 Stunden - Du lässt natürliches Gelände innerhalb eines Würfel s', classes: ['bard', 'druid', 'warlock', 'wizard'], isDefault: true },
  { id: 'schild', name: 'Schild', level: 1, school: 'Abwehr', details: 'Zeitaufwand: Reaktion, die du ausführst, wenn du von | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Runde - einem Angriffswurf getroffen oder als Ziel des Zaubers Magisches Geschoss ausgewählt wirst Eine ...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'schild_des_glaubens', name: 'Schild Des Glaubens', level: 1, school: 'Abwehr', details: 'Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V, G, M (eine Gebetsschriftrolle) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Ein schimmerndes Feld umgibt eine Kreatur deiner Wahl in Reichweite ...', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'rk_schlaf', name: 'Rk. Schlaf', level: 1, school: 'Verzauberung', details: '', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'schlingranke', name: 'Schlingranke', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du beschwörst eine Ranke, die in einem freien Bereich in Reichweite, den du schen kannst, aus einer...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'schmieren', name: 'Schmieren', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G, M (ein Stück Schweineschwarte oder | Zeitaufwand: Aktion | Reichweite: 18 Meter | Wirkungsdauer: 1 Minute | Wirkungsdauer: Konzentration, bis zu 1 Minute...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'schneesturm', name: 'Schneesturm', level: 3, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (ein Miniaturregenschirm) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Für die Wirkungsdauer fallen in einem zwölf Meter hohen Zylinder mit einem ...', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'schneller_koecher', name: 'Schneller Köcher', level: 5, school: 'Transmutation', details: 'Zeitaufwand: Bonusaktion | Reichweite: Selbst | Komponenten: V, G, M (ein Köcher im Wert von mindestens - ', classes: ['ranger'], isDefault: true },
  { id: 'schockgriff', name: 'Schockgriff', level: 0, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: Unmittelbar - Von dir springt ein Blitz auf eine Kreatur über, die du zu berühren versuchst.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'schutz_vor_gift', name: 'Schutz Vor Gift', level: 2, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V,G | Wirkungsdauer: 1 Stunde | Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Flasche Weihwasser im Wert | Wirkungsdauer: Konzentra...', classes: ['druid', 'cleric', 'paladin', 'ranger'], isDefault: true },
  { id: 'schuetzendes_band', name: 'Schützendes Band', level: 2, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Paar Platinringe im Wert von | Wirkungsdauer: 1 Stunde - jeweils mindestens 50 GM, die du und das Ziel für die Wirkungsdauer tragen müsst) Du ber...', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'schutzgeister', name: 'Schutzgeister', level: 3, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Gebetsschriftrolle) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Beschützende Naturgeister umschwirren dich für die Wirkungsdauer in einer A...', classes: ['cleric'], isDefault: true },
  { id: 'schutzkreis', name: 'Schutzkreis', level: 3, school: 'Abwehr', details: 'Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: | Wirkungsdauer: 1 Stunde - V, G, M (Salz und Silberpulver im Wert von mindestens 100 GM, das der Zauber verbraucht) Du erschaffst einen sechs Meter hohen Zyl...', classes: ['warlock', 'cleric', 'wizard', 'paladin'], isDefault: true },
  { id: 'schutzhuelle_gegen_lebendes', name: 'Schutzhülle Gegen Lebendes', level: 5, school: 'Abwehr', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Für die Wirkungsdauer geht eine Aura mit einer Ausströ mung von drei Metern von dir aus.', classes: ['druid'], isDefault: true },
  { id: 'zauber_schwache_elementare_beschwoeren', name: 'Zauber Schwache Elementare Beschwören', level: 4, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Du beschwörst Geister von den Elementarebenen, die dich für die Wirkungsdauer in einer Ausströmung von 4...', classes: ['druid', 'wizard'], isDefault: true },
  { id: 'schwerkraft_umkehren', name: 'Schwerkraft Umkehren', level: 7, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 30 Meter | Komponenten: V, G, M (ein Magnetstein und Eisenspäne) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Dieser Zauber kehrt in einem 30 Meter hohen Zylinder mit einem Radiu...', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'segnen', name: 'Segnen', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein heiliges Symbol im Wert von | Wirkungsdauer: Konzentration, bis zu 1 Minute - mindestens 5 GM) Du segnest bis zu drei Kreaturen in Reichweite.', classes: ['cleric', 'paladin'], isDefault: true },
  { id: 'selbstverkleidung', name: 'Selbstverkleidung', level: 1, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: 1 Stunde - Du veränderst dein Aussehen einschließlich Kleidung, Rüstung, Waffen und anderer Habseligkeiten, bis der Zauber endet oder du ih...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'sengender_strahl', name: 'Sengender Strahl', level: 2, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - ', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'seiltrick', name: 'Seiltrick', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (ein Stück Seil) | Wirkungsdauer: 1 Stunde - Du berührst ein Seil. Ein Seilende erhebt sich in die Luft, bis das gesamte Seil senkrecht zum Boden in d...', classes: ['wizard'], isDefault: true },
  { id: 'spaetzuendender_feuerball', name: 'Spätzündender Feuerball', level: 7, school: 'Hervorrufung', details: 'Zeitaufwand: Aktion | Reichweite: 45 Meter | Komponenten: V, G, M (eine Kugel aus Fledermaus-Guano | Wirkungsdauer: Konzentration, bis zu 1 Minute - und Schwefel) stelltem Trefferpunkt aufwenden musst. Bei der Reparat...', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'stahlwindsch_steinwand', name: 'Stahlwindsch Steinwand', level: 5, school: 'Hervorrufung', details: 'LAG', classes: ['druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'lag', name: 'Lag', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Zeitaufwand: Aktion | Reichweite: 36 Meter | Reichweite: 9 Meter | Komponenten:G, M (eine Nahkampfwaffe im Wert von | Wirkungsdauer: Unmittelbar - mindestens 1 SM) Du schwingst die Waffe, die du ...', classes: ['wizard', 'ranger'], isDefault: true },
  { id: 'strahlendes_niederstrecken', name: 'Strahlendes Niederstrecken', level: 2, school: 'Transmutation', details: '', classes: ['paladin'], isDefault: true },
  { id: 'stille', name: 'Stille', level: 2, school: 'Illusion', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn | Zeitaufwand: Aktion oder Ritual | Reichweite: 36 Meter | Reichweite: Selbst | Wirkungsdauer: Konzentration, bis zu 10 Minuten | Wirkungsdauer: Konzentration, b...', classes: ['bard', 'cleric', 'ranger'], isDefault: true },
  { id: 'stinkende_wolke', name: 'Stinkende Wolke', level: 3, school: 'Beschwörung', details: '', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'sturm_der_vergeltung', name: 'Sturm Der Vergeltung', level: 9, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 1,6 Kilometer | Komponenten: V, G | Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (ein faules Ei) | Wirkungsdauer: Konzentration, bis zu 1 Minute | Wirkungsdauer: ...', classes: ['druid'], isDefault: true },
  { id: 'tanzende_lichter', name: 'Tanzende Lichter', level: 0, school: 'Illusion', details: 'Zeitaufwand: Aktion - ', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'l_um_einen_magischen_trank_herzustellen_fuerchterlicher_lachanfali', name: 'L, Um Einen Magischen Trank Herzustellen. Fürchterlicher Lachanfali', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Torte und eine Feder) | Wirkungsdauer: Konzentration, bis zu ] Minute - Eine Kreatur deiner Wahl in Reichweite, die du sehen kannst, führt einen W...', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'tier_herbeirufen', name: 'Tier Herbeirufen', level: 2, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G, M (eine Feder, ein Fellbüschel und ein | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Fischschwanz in einer vergoldeten Eichel im Wert von mindestens ...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'tiere_beschwoeren', name: 'Tiere Beschwören', level: 3, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - 18 Meter Du beschwörst Naturgeister. Diese nehmen die Form eines großen Rudels geisterhafter, immaterieller Tie...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'tierform', name: 'Tierform', level: 8, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G | Wirkungsdauer: 24 Stunden - Wähle eine beliebige Anzahl bereitwilliger Kreaturen in Reichweite aus, die du sehen kannst.', classes: ['druid'], isDefault: true },
  { id: 'tierfreundschaft', name: 'Tierfreundschaft', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Happen Nahrung) | Wirkungsdauer: 24 Stunden - Ziele auf ein Tier in Reichweite, das du sehen kannst. Das Ziel muss einen Weisheitsrettungswurf best...', classes: ['bard', 'druid', 'ranger'], isDefault: true },
  { id: 'zauber_319_tiersinn', name: 'Zauber 319 Tiersinn', level: 2, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion oder Ritual | Reichweite: Berührung | Komponenten: S | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Du berührst ein bereitwilliges Tier. Für die Wirkungsdauer kannst du nicht nur mit deinen eige...', classes: ['druid', 'ranger'], isDefault: true },
  { id: '320_toedliches_phantom', name: '320 Tödliches Phantom', level: 4, school: 'Illusion', details: '', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'b_ben', name: 'B Ben', level: 3, school: 'Nekromantie', details: 'Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: V, G, M (ein Tropfen Blut, ein Stück Fleisch | Wirkungsdauer: Unmittelbar - und eine Prise Knochenstaub) Wähle einen Knochenhaufen oder die Leiche eines klein...', classes: ['cleric', 'wizard'], isDefault: true },
  { id: 'totenlaeuten', name: 'Totenläuten', level: 0, school: 'Nekromantie', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Du deutest auf eine Kreatur in Reichweite, die du schen kannst.', classes: ['warlock', 'cleric', 'wizard'], isDefault: true },
  { id: 'traum', name: 'Traum', level: 5, school: 'Illusion', details: 'Zeitaufwand: ] Minute | Reichweite: Besonders | Komponenten: V, G, M (eine Handvoll Sand) | Wirkungsdauer: 8 Stunden - Du zielst auf eine Kreatur, die du kennst und die sich auf derselben Existenzebene befindet wie du.', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'trugbild_projizieren', name: 'Trugbild Projizieren', level: 7, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: 800 km | Komponenten: - mindestens 5 GM) Du erschaffst ein illusionäres Abbild von dir selbst, das für die Wirkungsdauer bestehen bleibt.', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'tsunami', name: 'Tsunami', level: 8, school: 'Beschwörung', details: 'Zeitaufwand: 1 Minute | Reichweite: 1,6 Kilometer | Komponenten: V,G | Wirkungsdauer: Konzentration, bis zu 6 Runden - so erleidet die Kreatur IOWIO psychischen Schaden und ist für die Wirkungsdauer verängstigt.', classes: ['druid'], isDefault: true },
  { id: 'unsichtbares_sehen', name: 'Unsichtbares Sehen', level: 2, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Prise Talk) | Wirkungsdauer: 1 Stunde - Für die Wirkungsdauer siehst du unsichtbare Kreaturen und Gegenstände, als wären sie sichtbar.', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'unsichtbarkeit', name: 'Unsichtbarkeit (Invisibility)', level: 2, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: Berührung | Komponenten: V, G, M (eine Prise Talk) | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Eine Kreatur, die du berührst, wird unsichtbar. Die Unsichtbarkeit endet vorzeitig, wenn das Ziel angreift oder einen Zauber wirkt.', classes: ['bard', 'warlock', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'untote_erschaffen', name: 'Untote Erschaffen', level: 6, school: 'Nekromantie', details: 'Zeitaufwand: 1 Minute | Reichweite: 3 Meter | Komponenten: V, G, M (je ein schwarzer Onyx im Wert von | Wirkungsdauer: Unmittelbar - mindestens 150 GM für jeden Leichnam) | Du kannst diesen Zauber nur nachts wirken.', classes: ['warlock', 'cleric', 'wizard'], isDefault: true },
  { id: 'zauber_325_untoten_herbeirufen', name: 'Zauber 325 Untoten Herbeirufen', level: 3, school: 'Nekromantie', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G, M (ein vergoldeter Schädel im Wert | Wirkungsdauer: Konzentration, bis zu 1 Stunde - 27 Meter von mindestens 300 GM) Du rufst einen untoten Geist herbei.', classes: ['warlock', 'wizard'], isDefault: true },
  { id: 'verarbeitung', name: 'Verarbeitung', level: 4, school: 'Transmutation', details: 'Zeitaufwand: 10 Minuten | Reichweite: 36 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Du wandelst Rohmaterial in Erzeugnisse aus dem gleichen Material um.', classes: ['wizard'], isDefault: true },
  { id: 'verbannendes_niederstrecken', name: 'Verbannendes Niederstrecken', level: 5, school: 'Beschwörung', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, wenn | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - du eine Kreatur mit einer Nahkampfwaffe oder einem waffenlosen Angriff ge...', classes: ['paladin'], isDefault: true },
  { id: 'verbergen', name: 'Verbergen', level: 7, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G, M (Edelsteinpulver im Wert von | Wirkungsdauer: Bis der Zauber gebannt wird - Berührung mindestens 5.000 GM, das der Zauber verbraucht) Du verbirgst einen Gegenst...', classes: ['wizard'], isDefault: true },
  { id: 'verbuendeter_aus_den_ebenen', name: 'Verbündeter Aus Den Ebenen', level: 6, school: 'Beschwörung', details: 'Zeitaufwand: 10 Minuten | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Du erflehst den Beistand eines außerweltlichen Wesens. Dieses Wesen muss dir bekannt sein - eine Gottheit, ein Dämonenp...', classes: ['cleric'], isDefault: true },
  { id: 'vergroessernverkleinern', name: 'Vergrössern/Verkleinern', level: 2, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: | Wirkungsdauer: - V, G, M (eine Prise Eisenpulver) Konzentration, bis zu 1 Minute Wenn die Kreatur erscheint, ist sie nicht gezwungen, Für die Wirkungsdauer ve...', classes: ['bard', 'druid', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'verderben', name: 'Verderben', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Tropfen Blut) | Wirkungsdauer: Konzentration, bis zu 1 Minute - 328 schen kannst, führen jeweils einen Charismarettungswurf aus.', classes: ['bard', 'warlock', 'cleric'], isDefault: true },
  { id: 'verlangsamen', name: 'Verlangsamen', level: 3, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 36 Meter | Komponenten: V, G, M (ein Tropfen Melasse) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du verlangsamst um bis zu sechs Kreaturen deiner Wahl in einem Würfel mit zwölf...', classes: ['bard', 'wizard', 'sorcerer'], isDefault: true },
  { id: 'verschonung_der_sterbenden', name: 'Verschonung Der Sterbenden', level: 0, school: 'Nekromantie', details: 'Zeitaufwand: Aktion | Reichweite: 4,5 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Wähle eine Kreatur in Reichweite aus, deren T punkte auf O gesunken sind, die jedoch noch nicht tot ist.', classes: ['druid', 'cleric'], isDefault: true },
  { id: 'u_verstricken', name: 'U Verstricken', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: 27 Meter | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 1 Minute - In einem quadratischen Bereich mit sechs Metern Kantenlänge in Reichweite wachsen greifende Pflanzen aus...', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'vertrauten_verschwimmen', name: 'Vertrauten Verschwimmen', level: 2, school: 'Illusion', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Minute - Dein Körper wird unscharf. Für die Wirkungsdauer Kreaturen bei Angriffswürfen gegen dich im Nachteil.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'verstaendigung', name: 'Verständigung', level: 3, school: 'Erkenntnis', details: 'Zeitaufwand: Aktion | Reichweite: Unbegrenzt | Komponenten: V, G, M (ein Stück Kupferdraht) | Wirkungsdauer: Unmittelbar - Du sendest eine kurze Botschaft von höchstens 25 Worten an eine Kreatur, der du begegnet bist ...', classes: ['bard', 'cleric', 'wizard'], isDefault: true },
  { id: 'finden', name: 'Finden', level: 1, school: 'Beschwörung', details: 'Zeitaufwand: ] Stunde oder Ritual | Reichweite: 3 Meter | Komponenten: V, G, M (brennender Weihrauch im Wert | Wirkungsdauer: Unmittelbar - von mindestens 10 GM, den der Zauber verbraucht) Du erhältst die Dienste eine...', classes: ['wizard'], isDefault: true },
  { id: 'verwuenschen', name: 'Verwünschen', level: 1, school: 'Verzauberung', details: 'Zeitaufwand: Bonusaktion | Reichweite: | Komponenten: V, G, M (versteinertes Auge eines Molchs) | Wirkungsdauer: Konzentration, bis zu 1 Stunde - 27 Meter Wenn die Trefferpunkte des Ziels auf O sinken, bevor der Zaube...', classes: ['warlock'], isDefault: true },
  { id: 'vorbestimmtes_trugbild', name: 'Vorbestimmtes Trugbild', level: 6, school: 'Illusion', details: 'Zeitaufwand: | Reichweite: | Komponenten: V, G, M (Jadestaub im Wert von mindestens - Aktion 36 Meter', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'vorahnung', name: 'Vorahnung', level: 2, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Minute oder Ritual | Reichweite: Selbst | Komponenten: V, G, M (besonders markierte Stöcke, | Wirkungsdauer: Unmittelbar - Knochen, Karten oder andere Weissagungsgegenstände im Wert von mindestens 25 GM...', classes: ['druid', 'cleric', 'wizard'], isDefault: true },
  { id: 'waechter_und_hueter', name: 'Wächter Und Hüter', level: 6, school: 'Abwehr', details: 'Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (ein Silberstab im Wert von | Wirkungsdauer: 24 Stunden - mindestens 10 GM) Du erschaffst einen Schutz, der einen Bereich von bis zu 232 Quadratmete...', classes: ['bard', 'wizard'], isDefault: true },
  { id: 'wahre_auferstehung', name: 'Wahre Auferstehung', level: 9, school: 'Nekromantie', details: 'Zeitaufwand: 1 Stunde | Reichweite: Berührung | Komponenten: V, G, M (Diamanten im Wert von 25.000 GM, | Wirkungsdauer: Unmittelbar - sprechen noch Zauber wirken. Die Ausrüstung des Ziels verschmilzt mit seiner neuen ...', classes: ['druid', 'cleric'], isDefault: true },
  { id: 'wahre_verwandlung', name: 'Wahre Verwandlung', level: 9, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (ein Tropfen Quecksilber, ein Stück | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Gummiarabikum und eine Rauchschwade) Wähle ein Ziel - eine Kreatur...', classes: ['bard', 'warlock', 'wizard'], isDefault: true },
  { id: 'waende_passieren', name: 'Wände Passieren', level: 5, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: V, G, M (eine Prise Sesamkörner) | Wirkungsdauer: 1 Stunde - An einem Punkt in Reichweite auf einer Oberfläche aus Holz, Gips oder Stein (beispielsweise eine Ma...', classes: ['wizard'], isDefault: true },
  { id: 'wankendmachendes_niederstrecken', name: 'Wankendmachendes Niederstrecken', level: 4, school: 'Verzauberung', details: 'Zeitaufwand: Bonusaktion, die du sofort ausführst, | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar - wenn du eine Kreatur mit einer Nahkampfwaffe oder einem waffenlosen Angriff getroffen hast Das Zi...', classes: ['paladin'], isDefault: true },
  { id: 'wasser_erschaffen_oder_zerstoeren', name: 'Wasser Erschaffen Oder Zerstören', level: 1, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: 9 Meter | Komponenten: | Wirkungsdauer: Unmittelbar - V, G, M (eine Mischung aus Wasser und Sand) Du führst eine der folgenden Handlungen aus: Wasser erschaffen: Du erschaffst bis zu ...', classes: ['druid', 'cleric'], isDefault: true },
  { id: 'atmen_und_wasserwandeln_sind_bei_abstechern_in_aquatische_gegenden_nuetzlich_wasser_kontrollieren', name: 'Atmen Und Wasserwandeln Sind Bei Abstechern In Aquatische Gegenden Nützlich Wasser Kontrollieren', level: 4, school: 'Transmutation', details: 'Zeitaufwand: Aktion | Reichweite: | Komponenten: V, G, M (eine Mischung aus Wasser und Staub) | Wirkungsdauer: Konzentration, bis zu 10 Minuten - 90 Meter Für die Wirkungsdauer kontrollierst du jedes Gewässer in einem...', classes: ['druid', 'cleric', 'wizard'], isDefault: true },
  { id: 'weg_finden', name: 'Weg Finden', level: 6, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Minute | Reichweite: Selbst | Komponenten: V, G, M (ein Satz Weissagungsgegenstände | Wirkungsdauer: Konzentration, bis zu 1 Tag - wie Karten oder Runen im Wert von mindestens 100 GM) 336 Du spürst auf ...', classes: ['bard', 'druid', 'cleric'], isDefault: true },
  { id: 'zauber', name: 'Zauber', level: 5, school: 'Abwehr', details: 'Zeitaufwand: 24 Stunden | Reichweite: Berührung | Komponenten: V, G, M (Weihrauch im Wert von mindestens | Wirkungsdauer: Bis der Zauber gebannt wird - 1.000 GM, den der Zauber verbraucht) Du berührst einen Punkt und ...', classes: ['cleric'], isDefault: true },
  { id: 'des_waldes', name: 'Des Waldes', level: 4, school: 'Beschwörung', details: 'Du beschwörst Naturgeister, die dich für die Wirkungs-', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'windwandeln', name: 'Windwandeln', level: 6, school: 'Transmutation', details: 'Zeitaufwand: 1 Minute | Reichweite: 9 Meter | Komponenten: V, G, M (eine Kerze) | Wirkungsdauer: 8 Stunden - Dieser Zauber verwandelt dich und bis zu zehn bereitwillige Kreaturen deiner Wahl in Reichweite für die Wirk...', classes: ['druid'], isDefault: true },
  { id: 'windwall', name: 'Windwall', level: 3, school: 'Hervorrufung', details: '', classes: ['druid', 'ranger'], isDefault: true },
  { id: 'wort_der_macht_heilung', name: 'Wort Der Macht: Heilung', level: 9, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V - | | Du sprichst ein Wort der Macht, um eine Kreatur in Reichweite, die du sehen kannst, mit einer Welle heilender Energie zu umhüllen.', classes: ['bard', 'cleric'], isDefault: true },
  { id: 'staerken', name: 'Stärken', level: 7, school: 'Verzauberung', details: 'Zeitaufwand: Aktion - ', classes: ['bard', 'cleric'], isDefault: true },
  { id: 'wunsch', name: 'Wunsch', level: 9, school: 'Beschwörung', details: 'Zeitaufwand: Aktion | Reichweite: Selbst | Komponenten: V | Wirkungsdauer: Unmittelbar - Wunsch ist der mächtigste Zauber, den ein Sterblicher wirken kann.', classes: ['wizard', 'sorcerer'], isDefault: true },
  { id: 'zerstoererische_woge_zeichen_des_jaegers', name: 'Zerstörerische Woge Zeichen Des Jägers', level: 1, school: 'Erkenntnis', details: 'Zeitaufwand: Bonusaktion | Zeitaufwand: Aktion | Reichweite: Selbst | Reichweite: 27 Meter | Komponenten: V | Wirkungsdauer: Konzentration, bis zu 1 Stunde - Hervorrufung: zauber 5. Grades (Paladin) Du markierst Kreat...', classes: ['ranger'], isDefault: true },
  { id: 'u_u_ce_zone_der_wahrheit', name: 'U U Ce Zone Der Wahrheit', level: 2, school: 'Verzauberung', details: 'Zeitaufwand: Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: 10 Minuten - Du erschaffst in einer Kugel mit einem Radius von 4,5 Metern um einen Punkt in Reichweite eine magische Zone, die vor Täusch...', classes: ['bard', 'cleric', 'paladin'], isDefault: true },
  { id: 'zutritt_verwehren', name: 'Zutritt Verwehren', level: 6, school: 'Abwehr', details: 'Zeitaufwand: | Reichweite: Berührung | Komponenten: V, G, M (Rubinstaub im Wert von | Wirkungsdauer: 1 Tag - 10 Minuten oder Ritual mindestens 1.000 GM) Du erschaffst einen Schutz gegen magische Reisen, der einen Bere...', classes: ['cleric'], isDefault: true },
  { id: 'magie_entdecken', name: 'Magie entdecken (Detect Magic)', level: 1, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Aktion oder Ritual | Reichweite: Selbst | Komponenten: V, G | Wirkungsdauer: Konzentration, bis zu 10 Minuten - Für die Wirkungsdauer spürst du die Gegenwart von Magie in einem Umkreis von 9 Metern.', classes: ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'wizard'], isDefault: true },
  { id: 'strahl_der_uebelkeit', name: 'Strahl der Übelkeit (Ray of Sickness)', level: 1, school: 'Nekromantie', details: 'Zeitaufwand: 1 Aktion | Reichweite: 18 Meter | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Ein Strahl grünlicher Energie schnellt auf ein Ziel zu. Bei Treffer erleidet es 2W8 Giftschaden und muss einen Konstitutionsrettungswurf ablegen oder ist bis zum Ende deines nächsten Zugs vergiftet.', classes: ['sorcerer', 'wizard'], isDefault: true },
  { id: 'falsches_leben', name: 'Falsches Leben (False Life)', level: 1, school: 'Nekromantie', details: 'Zeitaufwand: 1 Aktion | Reichweite: Selbst | Komponenten: V, G, M (eine Prise Alkohol oder destilliertes Wasser) | Wirkungsdauer: 1 Stunde - Du stärkst dich mit einer nekromantischen Nachahmung des Lebens. Du erhältst 1W4 + 4 temporäre Trefferpunkte.', classes: ['sorcerer', 'wizard'], isDefault: true },
  { id: 'wunden_verursachen', name: 'Wunden verursachen (Inflict Wounds)', level: 1, school: 'Nekromantie', details: 'Zeitaufwand: 1 Aktion | Reichweite: Berührung | Komponenten: V, G | Wirkungsdauer: Unmittelbar - Führe einen Nahkampf-Zauberangriff gegen eine Kreatur aus, die du berühren kannst. Bei einem Treffer erleidet das Ziel 3W10 nekrotischen Schaden.', classes: ['cleric'], isDefault: true },
  { id: 'gedanken_wahrnehmen', name: 'Gedanken wahrnehmen (Detect Thoughts)', level: 2, school: 'Erkenntnis', details: 'Zeitaufwand: 1 Aktion | Reichweite: Selbst | Komponenten: V, G, M (ein Kupferstück) | Wirkungsdauer: Konzentration, bis zu 1 Minute - Du kannst die Gedanken bestimmter Kreaturen lesen. Du kannst dich auf eine Kreatur konzentrieren, um ihre Gedanken zu erfahren.', classes: ['bard', 'sorcerer', 'wizard'], isDefault: true }
];

const DEFAULT_EQUIPMENT = [
  // --- EINFADE NAHKAMPFWAFFEN (Simple Melee Weapons) ---
  { id: 'club', name: 'Knüppel', category: 'Waffe', weight: 1.0, mastery: 'Verlangsamen', details: '1W4 Wucht, leicht', isDefault: true },
  { id: 'dagger', name: 'Dolch', category: 'Waffe', weight: 0.5, mastery: 'Einkerben', details: '1W4 Stich, Finesse, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'greatclub', name: 'Zweihandknüppel', category: 'Waffe', weight: 5.0, mastery: 'Stoßen', details: '1W8 Wucht, zweihändig', isDefault: true },
  { id: 'handaxe', name: 'Beil', category: 'Waffe', weight: 1.0, mastery: 'Plagen', details: '1W6 Hieb, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'javelin', name: 'Wurfspeer', category: 'Waffe', weight: 1.0, mastery: 'Verlangsamen', details: '1W6 Stich, Wurfwaffe (9/36)', isDefault: true },
  { id: 'light_hammer', name: 'Leichter Hammer', category: 'Waffe', weight: 1.0, mastery: 'Einkerben', details: '1W4 Wucht, leicht, Wurfwaffe (6/18)', isDefault: true },
  { id: 'mace', name: 'Streitkolben', category: 'Waffe', weight: 2.0, mastery: 'Auslaugen', details: '1W6 Wucht', isDefault: true },
  { id: 'quarterstaff', name: 'Kampfstab', category: 'Waffe', weight: 2.0, mastery: 'Umstoßen', details: '1W6 Wucht, vielseitig (1W8)', isDefault: true },
  { id: 'sickle', name: 'Sichel', category: 'Waffe', weight: 1.0, mastery: 'Einkerben', details: '1W4 Hieb, leicht', isDefault: true },
  { id: 'spear', name: 'Speer', category: 'Waffe', weight: 1.5, mastery: 'Auslaugen', details: '1W6 Stich, vielseitig (1W8), Wurfwaffe (6/18)', isDefault: true },

  // --- EINFACHE FERNKAMPFWAFFEN (Simple Ranged Weapons) ---
  { id: 'light_crossbow', name: 'Leichte Armbrust', category: 'Waffe', weight: 2.5, mastery: 'Verlangsamen', details: '1W8 Stich, zweihändig, Ladeeigenschaft, Reichweite 24/96', isDefault: true },
  { id: 'dart', name: 'Wurfpfeil', category: 'Waffe', weight: 0.1, mastery: 'Plagen', details: '1W4 Stich, Finesse, Wurfwaffe (6/18)', isDefault: true },
  { id: 'shortbow', name: 'Kurzbogen', category: 'Waffe', weight: 1.0, mastery: 'Plagen', details: '1W6 Stich, zweihändig, Reichweite 24/96', isDefault: true },
  { id: 'sling', name: 'Schleuder', category: 'Waffe', weight: 0.0, mastery: 'Verlangsamen', details: '1W4 Wucht, Reichweite 9/36', isDefault: true },

  // --- NAHKAMPF-KRIEGSWAFFEN (Martial Melee Weapons) ---
  { id: 'battleaxe', name: 'Streitaxt', category: 'Waffe', weight: 2.0, mastery: 'Umstoßen', details: '1W8 Hieb, vielseitig (1W10)', isDefault: true },
  { id: 'flail', name: 'Flegel', category: 'Waffe', weight: 1.0, mastery: 'Auslaugen', details: '1W8 Wucht', isDefault: true },
  { id: 'glaive', name: 'Glefe', category: 'Waffe', weight: 3.0, mastery: 'Streifen', details: '1W10 Hieb, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'greataxe', name: 'Zweihandaxt', category: 'Waffe', weight: 3.5, mastery: 'Spalten', details: '1W12 Hieb, schwer, zweihändig', isDefault: true },
  { id: 'greatsword', name: 'Zweihandschwert', category: 'Waffe', weight: 3.0, mastery: 'Streifen', details: '2W6 Hieb, schwer, zweihändig', isDefault: true },
  { id: 'halberd', name: 'Hellebarde', category: 'Waffe', weight: 3.0, mastery: 'Spalten', details: '1W10 Hieb, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'lance', name: 'Lanze', category: 'Waffe', weight: 3.0, mastery: 'Umstoßen', details: '1W10 Stich, schwer, weitreichend, zweihändig (sofern nicht beritten)', isDefault: true },
  { id: 'longsword', name: 'Langschwert', category: 'Waffe', weight: 1.5, mastery: 'Auslaugen', details: '1W8 Hieb, vielseitig (1W10)', isDefault: true },
  { id: 'maul', name: 'Zweihandhammer', category: 'Waffe', weight: 5.0, mastery: 'Umstoßen', details: '2W6 Wucht, schwer, zweihändig', isDefault: true },
  { id: 'morningstar', name: 'Morgenstern', category: 'Waffe', weight: 2.0, mastery: 'Auslaugen', details: '1W8 Stich', isDefault: true },
  { id: 'pike', name: 'Pike', category: 'Waffe', weight: 9.0, mastery: 'Stoßen', details: '1W10 Stich, schwer, weitreichend, zweihändig', isDefault: true },
  { id: 'rapier', name: 'Rapier', category: 'Waffe', weight: 1.0, mastery: 'Plagen', details: '1W8 Stich, Finesse', isDefault: true },
  { id: 'scimitar', name: 'Krummsäbel', category: 'Waffe', weight: 1.5, mastery: 'Einkerben', details: '1W6 Hieb, Finesse, leicht', isDefault: true },
  { id: 'shortsword', name: 'Kurzschwert', category: 'Waffe', weight: 1.0, mastery: 'Plagen', details: '1W6 Stich, Finesse, leicht', isDefault: true },
  { id: 'trident', name: 'Dreizack', category: 'Waffe', weight: 2.0, mastery: 'Umstoßen', details: '1W8 Stich, vielseitig (1W10), Wurfwaffe (6/18)', isDefault: true },
  { id: 'war_pick', name: 'Kriegspicke', category: 'Waffe', weight: 1.0, mastery: 'Auslaugen', details: '1W8 Stich', isDefault: true },
  { id: 'warhammer', name: 'Kriegshammer', category: 'Waffe', weight: 2.0, mastery: 'Stoßen', details: '1W8 Wucht, vielseitig (1W10)', isDefault: true },
  { id: 'whip', name: 'Peitsche', category: 'Waffe', weight: 1.5, mastery: 'Verlangsamen', details: '1W4 Hieb, Finesse, weitreichend', isDefault: true },

  // --- FERNKAMPF-KRIEGSWAFFEN (Martial Ranged Weapons) ---
  { id: 'blowgun', name: 'Blasrohr', category: 'Waffe', weight: 0.5, mastery: 'Plagen', details: '1 Stich, Geschosse (Reichweite 7,5/30), Laden', isDefault: true },
  { id: 'hand_crossbow', name: 'Handarmbrust', category: 'Waffe', weight: 1.5, mastery: 'Plagen', details: '1W6 Stich, Geschosse (Reichweite 9/36), leicht, Laden', isDefault: true },
  { id: 'heavy_crossbow', name: 'Schwere Armbrust', category: 'Waffe', weight: 9.0, mastery: 'Stoßen', details: '1W10 Stich, Geschosse (Reichweite 30/120), Laden, schwer, zweihändig', isDefault: true },
  { id: 'longbow', name: 'Langbogen', category: 'Waffe', weight: 1.0, mastery: 'Verlangsamen', details: '1W8 Stich, Geschosse (Reichweite 45/180), schwer, zweihändig', isDefault: true },
  { id: 'musket', name: 'Muskete', category: 'Waffe', weight: 5.0, mastery: 'Verlangsamen', details: '1W12 Stich, Geschosse (Reichweite 12/36), Laden, zweihändig', isDefault: true },
  { id: 'pistol', name: 'Pistole', category: 'Waffe', weight: 1.5, mastery: 'Plagen', details: '1W10 Stich, Geschosse (Reichweite 9/27), Laden', isDefault: true },

  // --- LEICHTE RÜSTUNG (Light Armor) ---
  { id: 'padded_armor', name: 'Gepolsterte Rüstung', category: 'Rüstung', weight: 4.0, details: 'RK = 11 + GES-Modifikator, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'leather_armor', name: 'Lederrüstung', category: 'Rüstung', weight: 5.0, details: 'RK = 11 + GES-Modifikator', isDefault: true },
  { id: 'studded_leather_armor', name: 'Beschlagene Lederrüstung', category: 'Rüstung', weight: 6.5, details: 'RK = 12 + GES-Modifikator', isDefault: true },

  // --- MITTELSCHWERE RÜSTUNG (Medium Armor) ---
  { id: 'hide_armor', name: 'Fellrüstung', category: 'Rüstung', weight: 6.0, details: 'RK = 12 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'chain_shirt', name: 'Kettenhemd', category: 'Rüstung', weight: 10.0, details: 'RK = 13 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'scale_mail', name: 'Schuppenpanzer', category: 'Rüstung', weight: 20.0, details: 'RK = 14 + GES-Modifikator (max. +2), Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'breastplate', name: 'Brustplatte', category: 'Rüstung', weight: 10.0, details: 'RK = 14 + GES-Modifikator (max. +2)', isDefault: true },
  { id: 'half_plate', name: 'Plattenpanzer', category: 'Rüstung', weight: 20.0, details: 'RK = 15 + GES-Modifikator (max. +2), Nachteil auf Heimlichkeit', isDefault: true },

  // --- SCHWERE RÜSTUNG (Heavy Armor) ---
  { id: 'ring_mail', name: 'Ringpanzer', category: 'Rüstung', weight: 20.0, details: 'RK = 14, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'chain_mail', name: 'Kettenpanzer', category: 'Rüstung', weight: 27.5, details: 'RK = 16, STR min. 13 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'splint_armor', name: 'Schienenpanzer', category: 'Rüstung', weight: 30.0, details: 'RK = 17, STR min. 15 benötigt, Nachteil auf Heimlichkeit', isDefault: true },
  { id: 'plate_armor', name: 'Ritterrüstung', category: 'Rüstung', weight: 32.5, details: 'RK = 18, STR min. 15 benötigt, Nachteil auf Heimlichkeit', isDefault: true },

  // --- SCHILDE (Shields) ---
  { id: 'shield', name: 'Schild', category: 'Rüstung', weight: 3.0, details: 'RK +2', isDefault: true },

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
  { id: 'diplomat_pack', name: 'Diplomatenausrüstung', category: 'Ausrüstung', weight: 12.0, details: 'Truhe, Schriftrollenmappen, feine Kleidung, Tinte, Tintenfeder, Lampe, Öl, Papier, Parfüm, Siegellack, Seife.', isDefault: true }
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
  const CURRENT_VERSION = '11';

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
    if (equipmentData !== null) {
      try {
        const parsedEquipment = JSON.parse(equipmentData);
        const customEquipment = parsedEquipment.filter(item => !item.isDefault);
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify([...DEFAULT_EQUIPMENT, ...customEquipment]));
      } catch (e) {
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT));
      }
    } else {
      localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT));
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
  if (equipmentDataCheck === null) {
    localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT));
  } else {
    try {
      const parsedEquipment = JSON.parse(equipmentDataCheck);
      let updated = false;
      DEFAULT_EQUIPMENT.forEach(defEq => {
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
