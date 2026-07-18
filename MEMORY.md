# DnD Charactertool - Antigravity Memory

Diese Datei dient als Gedächtnisstütze für die KI-Assistenten von Antigravity auf Ihren verschiedenen Geräten. Sie dokumentiert die Systemeinrichtung, die Git-Konfiguration sowie alle vorgenommenen Code-Änderungen.

---

## 🛠️ Umgebung & Git-Konfiguration

### Multi-Account SSH-Setup
Um Kollisionen mit dem beruflichen GitHub-Account auf diesem Rechner zu vermeiden:
* **Generierter SSH-Schlüssel:** `~/.ssh/id_ed25519_personal`
* **SSH-Konfiguration (`~/.ssh/config`):**
  ```text
  # Default / Professional GitHub Account
  Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519

  # Personal GitHub Account
  Host github-personal
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_personal
  ```
* **Klon-URL:** Das Repo wurde über den Alias `git@github-personal:lehe93/DnD_Charactertool.git` geklont.

### Lokale Git-Identität (für dieses Repository)
* **Name:** `lehe93`
* **E-Mail:** `mail.heinemann@posteo.de`

### Lokaler Server
* **Framework:** Vite
* **Startbefehl:** `npm run dev`
* **URL:** `http://localhost:5173/`

---

## 📝 Änderungshistorie

### 18. Juli 2026

#### 24. Klassen-Entscheidungen (Thaumaturg & Magier) & Profizienzen (D&D 2024)
- **Reaktives Update der Zaubertrick-Auswahl**: Die Klassen-Entscheidungen (Wahl von Magier/Hüter beim Druiden, Thaumaturg/Beschützer beim Kleriker) aktualisieren nun reaktiv die Zauberauswahl und die Cantrip-Counter in Schritt 4.
- **Datenbank-Version (v31)**: Die Standard-Klassenbeschreibungen in `db.js` wurden an die 2024-Regeln angepasst und die DB-Version `CURRENT_VERSION` auf `'31'` erhöht, um die Änderungen reibungslos im Browserspeicher zu seeden.
- **Thaumaturg / Magier Zauber- & Fertigkeiten-Boni**:
  - Thaumaturg (Kleriker) erhöht die maximalen Cantrips (`cantripsMax`) um 1.
  - Eine neue Funktion `calculateSkillModifier` addiert den Weisheits-Modifikator (min. +1) auf *Arkane Kunde* / *Naturkunde* (Druide Magier) sowie *Arkane Kunde* / *Religion* (Kleriker Thaumaturg).
- **Hüter / Beschützer Profizienzen**:
  - Beschützer (Kleriker) gewährt Übung mit schweren Rüstungen und Kriegswaffen.
  - Hüter (Druide) gewährt Übung mit mittelschweren Rüstungen und Kriegswaffen.
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`MEMORY.md`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/MEMORY.md).

---

### 25. Juni 2026

#### 23. Standard-Unterklassen-Zauber vollständig in Datenbank migriert
- **Datenbank-Migration**: Alle standardmäßigen Unterklassen-Zauber (z. B. Cleric-Domänenzauber, Paladin-Schwurzauber etc.) wurden aus dem Quellcode in die Spells-Datenbank (`db.js`) überführt.
- **Datenbank-Version**: Erhöhung von `CURRENT_VERSION` auf `'30'`, um das automatische Seeding der Unterklassen-Zuweisungen (`subclassAssignments`) bei App-Reloads im Browser anzustoßen.
- **Bereinigung (app.js)**: Das hartkodierte static-Objekt `mappings` in `getSubclassSpells()` wurde vollständig gelöscht. Die Funktion fragt jetzt reaktiv und dynamisch die Spells-Datenbank ab.
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`MEMORY.md`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/MEMORY.md).

### 21. Juni 2026

#### 22. Unterklassen-Zuordnung für Zauber im Einstellungs-Editor
- **Neue Funktion**: Zauber können im Editor-Tab „Zauber verwalten" nun direkt einer oder mehreren Unterklassen als Pflicht-/Bonus-Zauber zugewiesen werden – ohne Code-Änderungen in `app.js`.
- **Datenbankfeld**: Jeder Zauber bekommt ein neues optionales Feld `subclassAssignments: [{ classId, subclassId, levelReq }]`.
- **UI**: Im Zauber-Formular erscheint unterhalb der Klassen-Checkboxen ein neuer Bereich „Unterklassen-Zuordnungen" mit dynamischen Zeilen (Klassen-Dropdown → Unterklassen-Dropdown → Mindest-Level → Löschen-Button).
- **Logik (app.js)**: `getSubclassSpells()` liest zunächst alle Zauber mit `subclassAssignments` aus der Datenbank; die bisherigen statisch hart-kodierten `mappings` bleiben vollständig als Fallback erhalten, sodass bestehende Unterklassen-Konfigurationen weiterhin funktionieren.
- **Kein DB-Versionssprung nötig**: Da das neue Feld optional ist und nur addiert wird, ist keine Migration erforderlich.
- **Betroffene Dateien**: [`index.html`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html), [`editor.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/editor.js), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js).

### 13. Juni 2026

#### 21. Korrektur von Wiederbeleben & Gift und Krankheit entdecken
- **Problem gelöst**: Der Zauber *Wiederbeleben* (`wiederbeleben`) war fälschlicherweise als Grad-1-Zauber deklariert, weshalb ein Paladin auf Stufe 3 ihn erlernen konnte. Zudem fehlte im Namen von *Gift und Krankheit entdecken* (`gift_und_krankheit`) das Wort „entdecken“.
- **Korrektur**: Der Grad von *Wiederbeleben* wurde auf 3 korrigiert und der Name von *Gift und Krankheit* zu *Gift und Krankheit entdecken* vervollständigt.
- **Migration v22**: Die DB-Version `CURRENT_VERSION` wurde auf `'22'` angehoben, um die automatische Datenbereinigung und -aktualisierung bei Seiten-Reloads anzustoßen.
- **Betroffene Datei**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js).

#### 20. Korrektur der Namen von Paladin-Niederstrecken-Zaubern
- **Problem gelöst**: Die Zauber *Sengendes Niederstrecken* (`sengendes`) und *Blendendes Niederstrecken* (`blendendes`) wurden in der Zauberauswahl fälschlicherweise nur mit ihren Adjektiven ("Sengendes" bzw. "Blendendes") angezeigt.
- **Korrektur**: Die Namen der Zauber wurden in der `DEFAULT_SPELLS`-Liste in `db.js` zu ihren vollständigen Bezeichnungen abgeändert. Die IDs wurden zur Rückwärtskompatibilität mit bestehenden Charakterprofilen beibehalten.
- **Migration v21**: Die DB-Version `CURRENT_VERSION` wurde auf `'21'` angehoben, um die reibungslose automatische Datenbereinigung und -aktualisierung bei Seiten-Reloads anzustoßen.
- **Betroffene Datei**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js).

#### 19. Korrektur der Zaubergrade (Wunden heilen & andere)
- **Problem gelöst**: Die Zauber *Wunden heilen* (`wunden_heilen`), *Wunden verursachen* (`wunden_verursachen`), *Wasser erschaffen oder zerstören* (`wasser_erschaffen_oder_zerstoeren`), *Vampirgriff* (`vampirgriff`) und *Untote herbeirufen* (`untote_herbeirufen`) waren fälschlicherweise als Grad 0 (Zaubertricks/Cantrips) in der Datenbank eingetragen. Dadurch konnte ein Paladin auf Stufe 3 *Wunden heilen* nicht als Grad 1-Zauber auswählen.
- **Korrektur**: Die Grade in `DEFAULT_SPELLS` wurden auf die offiziellen D&D-Regeln angepasst (*Wunden heilen*, *Wunden verursachen*, *Wasser erschaffen oder zerstören* -> Grad 1; *Vampirgriff*, *Untote herbeirufen* -> Grad 3).
- **Migration v20**: Die DB-Version `CURRENT_VERSION` in `db.js` wurde auf `'20'` angehoben, um die automatische Bereinigung und Aktualisierung der Standard-Zauber im Browserspeicher (`localStorage`) bei Page-Reloads anzustoßen.
- **Betroffene Datei**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js).

### 12. Juni 2026

#### 18. Zauberwerte (Attribut, Angriffsbonus & Rettungswurf-SG) in PDF-Export
- **Problem gelöst**: Bei Klassen oder Völkern mit Zaubermerkmalen fehlten auf dem gedruckten PDF-Bogen die Angaben zum Hauptzauberattribut, dem Zauberangriffsbonus sowie dem Zauber-Rettungswurf-SG (Spell Save DC).
- **Berechnung & Layout**:
  - Eine Berechnung in `prepareAndPrintPdf` ermittelt das Zauberattribut basierend auf der Klasse, Unterklasse, dem Volk oder gewählten Talenten.
  - Berechnet dynamisch den Zauberangriffsbonus (Übungsbonus + Zauber-Modifikator) und den Rettungswurf-SG (8 + Übungsbonus + Zauber-Modifikator).
  - Zeigt diese Werte in einer ansprechenden, tabellarischen Spalten-Übersicht direkt über der Zauberliste auf der PDF-Zauberseite an.
- **Betroffene Datei**: [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js).

### 11. Juni 2026


#### 17. Korrektur der Volkszauber & Zauberbeschreibungen (D&D 2024 Regeln)
- **Problem gelöst**: Die in `DEFAULT_RACES` definierten Volks- und Untervolkszauber nutzten englische Schlüssel (z. B. `detect_magic`, `misty_step`), wodurch sie nicht in der Live-Vorschau und im PDF-Export aufgeführt wurden. Alle IDs wurden auf die entsprechenden deutschen Pendants (z. B. `magie_entdecken`, `nebelschritt`) umgestellt.
- **Basis-Tiefling**: Dem Basis-Tiefling wurde `spellcastingAbility: 'cha'` und `grantedSpells: ['thaumaturgie']` zugewiesen, damit *Thaumaturgie* als Volkszauber gelernt wird.
- **Fehlerhafte Zauberbeschreibungen behoben**:
  - *Licht* (`licht`): Hatte die Beschreibung von *Quell des Mondlichts*. Wurde durch den korrekten Text des Licht-Cantrips ersetzt.
  - *Leuchtfeuer der Hoffnung* (`leuchtfeuer_der_hoffnung`): Hatte einen redundanten/corrupten Licht-Zaubertext am Ende angehängt, dieser wurde gelöscht.
- **Migration v18**: Die DB-Version `CURRENT_VERSION` wurde auf `'18'` angehoben, um die Migration der Seed-Daten im Browserspeicher (`localStorage`) bei Page-Reloads automatisch und zerstörungsfrei anzustoßen.
- **Betroffene Datei**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js).


### 04. Juni 2026

#### 1. Volkszauber & Bewegungsrate-Label in den Völker-Einstellungen
- **Label umbenannt**: In den Völker-Einstellungen wurde die Beschriftung der Bewegungsrate von "Speed in Fuß" zu "Bewegungsrate" geändert.
- **Volkszauber & Zauberattribut**: Völker können nun direkt im Editor mit einem Zauberattribut (`spellcastingAbility`) und gewährten Volkszaubern (`grantedSpells`) ausgestattet werden.
  - Standardmäßig wurden **Aasimar** (*Licht* über Charisma) und **Tiefling** (*Thaumaturgie* & *Höllischer Tadel* über Charisma) vorkonfiguriert.
- **Echtzeit-Synchronisierung & Anzeige**: Die vom Volk gewährten Zauber werden im Creator-Live-Preview und auf dem PDF-Ausdruck unter "Bekannte Zauber (Spells)" mitsamt ihrer Quelle und dem Attribut angezeigt.
- **Datenbank-Migration**: `db.js` aktualisiert die Völker-Seeddaten automatisch im `localStorage` bei bestehenden Profilen, ohne selbsterstellte Völker zu löschen.

#### 2. Dynamische Verwaltung mehrerer Volksmerkmale im Editor
- **Einführung einer dynamischen Liste**: Das Völker-Formular im Editor wurde so umgebaut, dass über einen Button „Merkmal hinzufügen“ beliebig viele Merkmale mit Name und Beschreibung angelegt werden können.
- **Löschen von Einträgen**: Jeder Merkmals-Block besitzt ein Schließen-Symbol (`xmark`), um ihn bei Bedarf aus dem Formular zu löschen.
- **Vollständige Bearbeitung**: Beim Klick auf „Bearbeiten“ bei einem bestehenden Volk (wie z. B. Aasimar) werden alle hinterlegten Merkmale (Dunkelsicht, Himmlischer Widerstand, Heilende Hände, Lichtbringer) als editierbare Blöcke in das Formular geladen und beim Speichern vollständig übernommen.

#### 3. Abstammungen (Sub-Völker) & levelabhängige Zauberfreischaltung
- **Sub-Völker-Auswahl**: Im Creator Schritt 3 (Volkswahl) wird für Elfen, Tieflinge und Gnome ein zusätzliches Auswahlraster geladen. Das Auswählen einer Abstammung ist Pflicht und wird validiert.
- **Neue Zauber-Assets**: 8 neue Zauber (wie *Nebelschritt*, *Dunkelheit*, *Tricks*, *Mit Tieren sprechen*) wurden der Standard-Datenbank hinzugefügt.
- **Levelabhängige Volkszauber**: Volks- und Abstammungszauber werden nun anhand der Charakterstufe freigeschaltet (z. B. Waldelf: *Druidenkunst* ab Stufe 1, *Langer Schritt* ab Stufe 3, *Spurloses Gehen* ab Stufe 5).
- **Formatierte Ausgabe**: Diese Zauber werden in der Live-Vorschau und auf dem PDF-Ausdruck mit Angabe der Quelle, der Mindeststufe und des Zauberattributs aufgeführt. Das Sub-Volk wird im Vault und im PDF-Header mitsamt dem Hauptvolk ausgewiesen (z. B. `Elf (Hochelf)`).
- **Gnom / Felsengnom-Korrektur**: Die Schreibweise von *Felsgnom* wurde zu *Felsengnom* korrigiert. Das Merkmal *Felsengnom-Erbe* wurde detailliert nach D&D 2024-Regeln beschrieben (Erstellen eines Uhrwerk-Apparats per 10-Minuten-Wirken von *Tricks/Taschenspielerei*, max. 3 Apparate zeitgleich, Aktivierung per Bonusaktion, automatisches Zerfallen nach 8 Stunden).

#### 4. Abstammungs-Editor & Nichteingreifendes Seeding
- **Abstammungs-Verwaltung**: Im Völker-Editor (Formular) können nun direkt Abstammungen (Sub-Völker) angelegt, editiert oder gelöscht werden. 
  - Jede Abstammung unterstützt Felder für Name, Beschreibung, ein spezifisches Merkmal (Name + Beschreibung) und das Zauberattribut.
  - Gewährte Zauber können mit einer Levelstufe (`levelReq`) belegt werden und sind über Zeilen-Inputs voll editierbar.
- **Sicheres Seeding**: Die Seeding-Logik in `db.js` wurde von einem vollständigen Überschreiben bei jedem Page-Reload auf ein nichteingreifendes Seeding umgestellt.
  - Bereits geänderte Standard-Völker, -Klassen, -Hintergründe und -Zauber werden bei Page-Reloads nicht mehr überschrieben.
  - Fehlende strukturelle Standard-Felder (wie `subraces` für bestehende Völker) werden per Smart Merge eingepflegt, ohne benutzerdefinierte Anpassungen der Kernwerte zu verwerfen.

#### 5. Komplettes D&D 2024 Völker- & Zauber-Update (Deutsche Version)
- **Spezies-Update**: Alle 10 Standard-Völker wurden vollständig auf die Regeln der deutschen 2024-Edition angepasst (Mensch mit heldischer Inspiration; Elf mit anpassbarem Zauberattribut; Zwerg mit +1 HP/Stufe, 36m Dunkelsicht und aktivem Erschütterungssinn-Steingespür; Halbling-Geschwindigkeit auf 30 Fuß; Goliath-Geschwindigkeit auf 35 Fuß, Vergrößern ab Stufe 5 und 6 Riesenabstammungen; Tiefling mit Thaumaturgie-Basis und Chthonischem Erbe; Gnom-Gerissenheit auf alle mentalen Saves; Ork mit Adrenalinrausch und 36m Dunkelsicht).
- **Zauber-Aktualisierung**: Zauber wurden auf offizielle deutsche Begriffe angepasst (z. B. *Prestidigitation* -> *Tricks/Taschenspielerei*, *Minor Illusion* -> *Einfache Illusion*). 4 neue Standard-Zauber (*Kalte Hand*, *Strahl der Übelkeit*, *Person festhalten*, *Schwächestrahl*) wurden hinzugefügt.
- **Datenbank-Migration**: Eine versionierte Einmal-Migration (`dnd_db_version_2024 = '1'`) überschreibt die Standard-Völker und Zauber in `localStorage` einmalig beim Laden der App mit den neuen Werten, um bestehenden Benutzern das sofortige Update bereitzustellen, ohne benutzerdefinierte Einträge zu verwerfen.

#### 6. Komplettes D&D 2024 Hintergrund-Update (Deutsche Version)
- **Hintergrund-Update**: Alle 16 Standard-Hintergründe wurden an die deutsche 2024-Edition angepasst (darunter *Krimineller* mit DEX/CON/INT-Pool und *Wachsam (Alert)*; *Reisender* mit DEX/WIS/CHA-Pool, *Glückspilz (Lucky)* und den Fertigkeiten Motiv erkennen/Heimlichkeit; *Soldat* mit *Wilder Angreifer*; *Bauer* mit *Zäh*; *Adeliger*/*Scharlatan*/*Schreiber* mit *Begabt*).
- **Migration v2**: Der Seeding-Versionsschlüssel wurde auf `dnd_db_version_2024 = '2'` erhöht, um die 16 Hintergründe im Browser-Speicher beim ersten Laden automatisch auf die neuen Boni, Fertigkeiten und Talente zu aktualisieren, ohne benutzerdefinierte Daten zu löschen.

#### 7. Klassen- und Unterklassen-Update (D&D 2024 Regeln)
- **Datenbank-Update & Migration v3**: Die 12 Standardklassen wurden mit ihren D&D 2024-Fähigkeiten und jeweils 4 Unterklassen (insgesamt 48 Unterklassen, z. B. *Pfad des Weltenbaums* für Barbar, *Champion* für Kämpfer etc.) ausgestattet. Die Datenbankversion wurde auf `'3'` angehoben, um diese Daten beim ersten App-Laden automatisch einzupflegen, während Custom-Klassen erhalten bleiben.
- **Dynamische Unterklassen-Auswahl**: Im Creator (Schritt 1) wird die Unterklassenauswahl ab Stufe 3 reaktiv eingeblendet und die entsprechenden Auswahlkarten mit Beschreibungen und Stufe-3-Fähigkeiten generiert.
- **Echtzeit-Synchronisierung & PDF-Druck**: Die Unterklasse wird in der Bibliothek, in der Live-Vorschau und im PDF-Header angezeigt. Unterklassen-Features werden dynamisch in die Live-Vorschau und auf Seite 2 des gedruckten PDF-Druckbogens geladen.
- **Schutz vor Datenverlust**: Im DB-Editor wurde das Absenden des Klassen-Formulars so überarbeitet, dass beim Speichern einer existierenden Klasse die zugehörigen Unterklassen sowie alle Features ab Stufe 2 und benutzerdefinierte Ausrüstungseinstellungen nicht überschrieben werden.

#### 8. Talente- und Feats-System Integration (D&D 2024 Regeln)
- **Datenbank-Erweiterung & Migration v5**: Wir haben alle 73 deutschen Talente (Feats) aus Kapitel 5 (Kapitel 5, S. 199–211) der D&D 2024-Edition in `db.js` als Seed-Array `DEFAULT_FEATS` hinterlegt. Die Version wurde auf `'5'` angehoben (aufgrund fehlender `name`-Felder in den Standard-Hintergründen der Version 4, was zur Anzeige von „Unbekannt“ geführt hatte), um diese automatisch in `localStorage` einzupflegen. Die 16 Hintergründe wurden über `featId` mit ihren jeweiligen Standard-Talenten verknüpft und deren Namen vollständig wiederhergestellt.
- **CRUD für Talente**: CRUD-Methoden (`getFeats`, `addFeat`, `updateFeat`, `deleteFeat`) wurden in `db` ergänzt. Ein neuer Tab „Talente verwalten“ wurde im Einstellungs-Editor hinzugefügt, und der Hintergrund-Editor befüllt Name/Beschreibung nun über ein Dropdown der verfügbaren Herkunftstalente aus der DB.
- **Dynamische Talent-Auswahl (Schritt 4)**: Schritt 4 im Charakter-Creator wurde um den Abschnitt „Talente (Feats) wählen“ erweitert, der alle berechtigten Talent-Slots dynamisch berechnet (Start-Talent des Hintergrunds, freies Herkunftstalent für Menschen, Kampfstil-Talente für Kämpfer/Paladine/Waldläufer ab bestimmten Stufen, sowie Stufenaufstiegs-Slots auf den Stufen 4, 8, 12, 16, 19 und klassenspezifische Zusatz-Slots für Kämpfer/Schurken).
- **Attribute- und HP-Boni (ASI, Half-Feats, Zäh)**: Wenn ein gewähltes Talent Attributboni gewährt (z. B. ASI oder Halb-Talente wie *Athlet*), wird reaktiv ein Dropdown für die Verteilung des +1 Bausatzes (+2 bzw. +1/+1 für ASI) angezeigt. Diese Werte fließen dynamisch in `calculateTotalStats()` ein. Trefferpunkte-Boni durch das Talent *Zäh* (+2 HP pro Level) und Zwergische Zähigkeit (+1 HP pro Level) werden in `calculateHP()` verrechnet, und eine `cleanupFeats()` Bereinigung wirft abgelaufene Talente bei Level-Downs oder Klassenwechseln automatisch ab. Zudem wurden die Hintergrund-Attributsboni um die D&D 2024-Alternative erweitert: Der Benutzer kann nun wählen, ob er zwei Attribute um +2 und +1 erhöhen will, oder drei verschiedene Attribute um jeweils +1. Die Benutzeroberfläche passt sich reaktiv an und validiert die Eingaben (Eindeutigkeit).
- **PDF-Export & Live-Preview**: Erlernte Talente werden mit Name, Quelle und Details formatiert in der Live-Vorschau-Sidebar sowie auf dem PDF-Druckbogen ausgegeben. Die neue Hintergrund-Boni-Auswahl (+1/+1/+1) fließt nahtlos in die Live-Werte und den PDF-Export ein.
- **Fehlerbehebung für Legacy-Profile (Absturzsicherung)**: Wir haben Sicherheitsprüfungen (`|| []`, `(bg && bg.skills)` und robustere Sortierungen mit Fallback `a.name || ''`) in alle rendering-, editierungs- und sortierungsbezogenen Aufrufe in `app.js` und `editor.js` eingebaut (behebt den Fehler, dass Schritt 2 blockiert, da unvollständige Hintergründe/Objekte beim Aufruf von `localeCompare` im `.sort()` die JS-Ausführung zum Absturz brachten).
- **Behebung des Schritt 5 & 6 Layout-Bugs**: Ein nicht geschlossener `div`-Tag in der Zauberauswahl (`#spellcasting-section`) wurde behoben. Dieser führte dazu, dass die Ausrüstungsauswahl (Schritt 5), die Abschlussdaten (Schritt 6) und die Live-Vorschau fälschlicherweise in Schritt 4 verschachtelt wurden. Da Schritt 4 bei Nicht-Zauberkundigen ausgeblendet wird, wurden auch alle nachfolgenden Schritte verdeckt und nur noch die Live-Vorschau im Workspace angezeigt. Dies wurde durch das Einfügen des schließenden Tags vollständig behoben.
- **Bereinigung von doppelten Talenten**: Da den vordefinierten Talenten (`DEFAULT_FEATS`) das Attribut `isDefault: true` fehlte, wurden sie beim Migrieren als benutzerdefinierte Einträge eingestuft und verdoppelt im `localStorage` gespeichert. Dies wurde gelöst, indem `isDefault: true` in der Migration gemappt wird und eine automatische Bereinigungsroutine (Deduplizierung nach IDs) in `initializeDb()` integriert wurde, die beim App-Laden Duplikate selbsttätig filtert und den Speicher bereinigt.

#### 9. Deutsche Attribut-Abkürzungen durchgängig (STR, GES, KON, INT, WEI, CHA)
- **Ziel:** Alle sichtbaren Attribut-Kürzel wurden von englisch (DEX, CON, WIS) auf die deutschen Pendants (GES, KON, WEI) umgestellt. STR, INT und CHA bleiben identisch.
- **Globale Übersetzungstabelle:** In `app.js` wurde `const ABILITY_ABBREVIATIONS = { str: 'STR', dex: 'GES', con: 'KON', int: 'INT', wis: 'WEI', cha: 'CHA' }` als einzige Wahrheitsquelle angelegt.
- **PDF-Ausgabe:** Die Attribut-Score-Karten, Rettungswurf-Labels, Fertigkeits-Tags und Zauberer-Attribute im PDF-Druckbogen nutzen `ABILITY_ABBREVIATIONS[key]`.
- **Live-Vorschau (Sidebar):** Die 6 Stat-Boxen im Preview-Grid zeigen nun GES, KON, WEI statt DEX, CON, WIS.
- **Charakter-Bibliothek:** Charakterkarten in der Bibliothek (Vault) zeigen GES und KON statt DEX und CON.
- **Creator (Schritt 3 – Attribute):** Die Zeilenbeschriftungen der Attributs-Eingabefelder wurden zu „Geschicklichkeit (GES)", „Konstitution (KON)" und „Weisheit (WEI)" geändert.
- **Datenbank-Editor:** Alle sichtbaren Abkürzungen in Checkboxen (Rettungswürfe, Boni-Attribute), Dropdowns (Zauberattribut, Feat-Attributserhöhung) und Mapping-Tabellen wurden ebenfalls angepasst.
- **Interne Keys unverändert:** Die internen Schlüssel (`value="dex"`, `data-ability="dex"`, `id="stat-base-dex"` etc.) bleiben auf Englisch – nur der sichtbare Text wurde lokalisiert.
- **Betroffene Dateien:** [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`index.html`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html).






### 06. Juni 2026

#### 16. D&D 2024 Spellcasting Pool Limit Integration
- **Ziel:** Umstellung der Zauberauswahl-Limitierung von starren Slots pro Grad auf ein dynamisches, klassenspezifisches Gesamtpool-Limit (Spells Prepared Pool) nach den offiziellen D&D 5e 2024 Regeln.
- **D&D 2024 Regelkonforme Tabellenwerte (`maxPreparedSpells`):**
  - Voll-Zauberwirker (Barde, Kleriker, Druide, Zauberer, Magier) nutzen feste Tabellenwerte (z. B. 6 vorbereitete Zauber auf Stufe 3).
  - Warlock, Paladin, Waldläufer, Arkaner Betrüger und Mystischer Ritter wurden ebenfalls mit ihren offiziellen 2024er Poolgrößen belegt.
- **Spells Cleanup-Logik (`cleanupSpells`):**
  - Eine neue Bereinigungsroutine stutzt die Zauberanzahl und entfernt nicht mehr erreichbare Zaubergrade reaktiv, wenn die Charakterstufe sinkt oder die Klasse/Unterklasse gewechselt wird.
- **Dynamisches UI-Feedback (`renderSpellcastingSelection`):**
  - Die Benutzeroberfläche zeigt nun das Gesamtpool-Limit sowie die aktuelle Verteilung der vorbereiteten Zauber an.
  - Die Counter-Banners der einzelnen Grade zeigen die relative Gesamtpool-Auslastung (z. B. `Pool-Gesamt: X von Y Zaubern`).
- **Validierung (`validateCurrentStep`):**
  - Die Validierung beim Wechsel zu Schritt 5 erzwingt die Einhaltung des Gesamtpools anstelle gradweiser Obergrenzen.
- **Betroffene Datei:** [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js).


### 05. Juni 2026

#### 10. Vollständige Unterklassen-Features für alle 12 Klassen (Level 4+)

- **Datenbank-Erweiterung (db.js)**: Alle 48 Unterklassen wurden mit vollständigen Stufenaufstiegen ausgestattet. Bisher hatten viele Unterklassen nur Level-3-Features; nun sind alle Unterklassen-Progressionen lückenlos nach D&D 2024-Regeln befüllt:
  - **Kämpfer**: Champion (+Lvl 7/10/15/18), Kampfmeister (+Lvl 7/10/15/18), Mystischer Ritter (+Lvl 7/10/15/18), Psi-Krieger (+Lvl 7/10/15/18)
  - **Mönch**: Krieger der Elemente (+Lvl 6/11/17), Krieger der Gnade (+Lvl 6/11/17), Krieger der Offenen Hand (+Lvl 6/11/17), Krieger der Schatten (+Lvl 6/11/17)
  - **Paladin**: Schwur der Alten (+Lvl 7/15/20), Schwur der Hingabe (+Lvl 7/15/20), Schwur der Rache (+Lvl 7/15/20), Schwur des Ruhmes (+Lvl 7/15/20)
  - **Waldläufer**: Düsterpirscher (+Lvl 7/11/15), Feenwanderer (+Lvl 7/11/15), Herr der Tiere (+Lvl 7/11/15), Jäger (+Lvl 7/11/15)
  - **Schurke**: Arkaner Betrüger (+Lvl 9/13/17), Assassine (+Lvl 9/13/17), Dieb (+Lvl 9/13/17), Seelenmesser (+Lvl 9/13/17)
  - **Zauberer**: Aberrante Zauberei (+Lvl 6/14/18), Drakonische Zauberei (+Lvl 6/14/18), Uhrwerk-Zauberei (+Lvl 6/14/18), Wilde-Magie-Zauberei (+Lvl 6/14/18)
  - **Hexenmeister**: Erzfee (+Lvl 6/10/14), Celestisch (+Lvl 6/10/14), Unhold (+Lvl 6/10/14), Großer Alter (+Lvl 6/10/14)
  - **Magier**: Bannmagier (+Lvl 6/10/14), Hervorrufer (+Lvl 6/10/14), Illusionist (+Lvl 6/10/14), Seher (+Lvl 6/10/14)
  - Kleriker hatte bereits vollständige Features (Lvl 6/10/14)
  - Barbar und Barde hatten bereits vollständige Features

- **Duplikate bereinigt**: In `db.js` existierten fehlerhafte doppelte Einträge (Kleriker: `Domäne des Krieges` mit korruptem Text-Fragment, Druide: `Zirkel der Sterne`). Beide wurden entfernt und die Datenbankstruktur bereinigt.
- **Datenbank-Migration v6**: `CURRENT_VERSION` wurde auf `'6'` angehoben, sodass alle Standard-Klassen beim nächsten App-Laden automatisch mit den vollständigen Unterklassen-Features aktualisiert werden.
- **Level-Badges in Unterklassen-Karten (app.js)**: In `renderSubclassCards()` werden Unterklassen-Features nun mit farbigen Level-Badges (z. B. `Lvl 6`) angezeigt:
  - Features sind nach Level aufsteigend sortiert
  - Bereits erreichbare Features (Charakterlevel ≥ Feature-Level) leuchten in der Akzentfarbe auf
  - Noch nicht erreichbare Features sind grau und transparent dargestellt (opacity 0.45)
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js) und [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js)

#### 11. Ausrüstungs-Erweiterung, Waffenmeisterung & Metrisches System (D&D 2024 Regeln)
- **Umstellung auf Kilogramm (kg):** Alle Gewichtsangaben im Creator (Schritt 5), in den live berechneten Gesamtgewichten des Rucksacks, im Datenbank-Editor und im gedruckten PDF-Bogen wurden von Pfund (`lbs`) auf Kilogramm (`kg`) umgestellt.
- **D&D 2024 Ausrüstungs-Bibliothek:** Die Standard-Ausrüstung (`DEFAULT_EQUIPMENT` in `db.js`) wurde vollständig auf die deutsche 2024er Edition aktualisiert und umfasst nun alle einfachen und martialischen Nah-/Fernkampfwaffen, Rüstungen, Schilde, alle Handwerkszeuge, Spielsets, Musikinstrumente, Navigationswerkzeuge sowie die wichtigsten Abenteuerausrüstungen (Gewichte an offizielle Buchwerte angepasst).
- **Eigenständiges Feld für Waffenmeisterung (`mastery`):**
  - Jede Standard-Waffe enthält nun ihr offizielles Waffenmeisterungs-Attribut (z. B. *Plagen*, *Verlangsamen*, *Umstoßen*, *Einkerben*, *Stoßen*, *Streifen*, *Spalten*, *Auslaugen*).
  - Im Item-Editor wurde ein dynamisches Auswahlfeld „Waffenmeisterung" hinzugefügt, das sich nur einblendet, wenn die Gegenstandskategorie = „Waffe" ist.
  - Beim Erstellen oder Aktualisieren eines Gegenstands wird dieses Feld in der Datenbank hinterlegt.
  - Das Waffenmeisterungs-Attribut wird in der Inventar-Übersicht, der Live-Vorschau-Sidebar sowie auf dem PDF-Druckbogen als `[Waffenmeisterung: X]` ausgewiesen.
- **Sichere Migration (v7):** Die Datenbank-Seedversion wurde auf `'7'` erhöht. Beim ersten Aufrufen wird ein intelligenter Abgleich durchgeführt, der alle Standard-Ausrüstungen auf die neuen metrischen Werte inklusive Waffenmeisterungen migriert, während benutzereigene benutzerdefinierte Items erhalten bleiben.
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js), [`index.html`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`editor.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/editor.js).

#### 12. D&D 2024 Zauber-Erweiterung & Dynamische Zaubergrad-Auswahl
- **Deutsche Zauber-Erweiterung (db.js):** 195 offizielle Zaubersprüche der D&D 2024 Edition auf Deutsch im Seed-Array `DEFAULT_SPELLS` hinterlegt. Die Version der Datenbank wurde auf `'8'` erhöht für automatische Migration (Smart Merge).
- **UI-Anpassungen (index.html, editor.js):** Der Datenbank-Editor unterstützt nun Zaubergrade von 0 bis 9. Im Charakter-Creator (Schritt 4) wurden die statischen Zaubergrad-Container durch ein flexibles `#dynamic-spells-container` und ein `#spellcasting-instruction` Element ersetzt.
- **D&D 2024 Progression & Dynamisches Rendering (app.js):**
  - Implementierung von `getClassSpellcastingConfig(classId, level, subclassId)` zur automatischen Slots- und Cantrips-Ermittlung (unterstützt Voll-, Halb-, Drittel-Zauberwirker sowie Hexenmeister mit Paktmagie).
  - `renderSpellcastingSelection()` generiert nun dynamisch `.spell-tier-box` Bereiche für alle freigeschalteten Grade eines Charakters.
  - Warlock-Zaubervorbereitung nutzt einen flexiblen Pool basierend auf "Known Spells", während andere Klassen individualisierte Zuteilungen pro Grad besitzen.
  - `handleSpellToggle()` und die Schritt-4-Validierung wurden an das neue System angepasst.
- **Sortierung & Premium-Look:**
  - Bekannte Zauber werden in der Live-Vorschau und im PDF-Ausdruck nach Zaubergrad (aufsteigend) und dann alphabetisch sortiert ausgegeben.
  - Neue CSS-Styles für `.spell-tier-box` und `.spell-tier-header` in `style.css` sorgen für eine ansprechende Gliederung.
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js), [`index.html`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js), [`editor.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/editor.js) und [`style.css`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/style.css).

#### 13. D&D 2024 Talente-Einschränkung nach Kategorien
- **Zielgerichtete Talentslots (app.js):**
  - Gemäß den offiziellen D&D 2024-Regeln wurde die Talentsuche im Creator für Stufenaufstiege (Stufe 4, 8, 12, 16 sowie fighter- und rogue-spezifische Zusatzslots) so angepasst, dass sie ausschließlich allgemeine Talente (`Allgemein`) zur Auswahl anbietet. Herkunftstalente (`Herkunft`) können auf diesen Stufen nicht mehr gewählt werden.
  - Der Talentslot für Stufe 19 (`level_19`) erlaubt nun die Zuweisung von epischen Gaben (`Epische Gabe`) oder allgemeinen Talenten (`Allgemein`).
  - Hintergrund- (`background`) und Volks-Slots (`human_bonus`) verbleiben bei `Herkunft`, und Kampfstil-Slots (`fighting_style`) verbleiben bei `Kampfstil`.
- **Betroffene Datei**: [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`MEMORY.md`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/MEMORY.md).

#### 14. Talent-Zauber & Zauberauswahl-Integration (D&D 2024 Regeln)
- **Erweiterung der Standardzauber:** Die standardmäßige Zauberdatenbank (`DEFAULT_SPELLS`) wurde um fünf wichtige fehlende Grad-1/2-Zaubersprüche erweitert:
  - *Magie entdecken (Detect Magic)* (Grad 1, Erkenntnis)
  - *Strahl der Übelkeit (Ray of Sickness)* (Grad 1, Nekromantie)
  - *Falsches Leben (False Life)* (Grad 1, Nekromantie)
  - *Wunden verursachen (Inflict Wounds)* (Grad 1, Nekromantie)
  - *Gedanken wahrnehmen (Detect Thoughts)* (Grad 2, Erkenntnis)
- **Versionierte Migration (v10):** Die Datenbankversion wurde auf `'10'` angehoben, um diese Zaubersprüche automatisch in die Custom-Tabelle einzupflegen, ohne die Daten der Nutzer zu beeinträchtigen.
- **Reaktive Talent-Zauber-Auswahl in Schritt 4 (app.js):**
  - **Unterstützung für Attributs-Optionen:** Die Hilfsfunktion `getOptionsForType()` in `app.js` wurde um `int_wis_or_cha` und `wis_or_cha` erweitert, so dass die Halbtalente (wie Feenberührt) ihre Attributs-Dropdowns korrekt rendern.
  - **Dynamische Zauberauswahl pro Talent:**
    - **Schattenberührt (`shadow_touched`):** Schaltet *Unsichtbarkeit* fest frei und stellt ein Dropdown bereit, um einen Grad-1-Zauber aus den Schulen *Illusion* oder *Nekromantie* (z. B. *Strahl der Übelkeit*, *Selbstverkleidung*) zu wählen.
    - **Feenberührt (`fey_touched`):** Schaltet *Nebelschritt* fest frei und stellt ein Dropdown bereit, um einen Grad-1-Zauber aus den Schulen *Erkenntnis* oder *Verzauberung* (z. B. *Befehl*, *Magie entdecken*) zu wählen.
    - **Eingeweihter der Magie (`magic_initiate`):** Ermöglicht die Wahl des Zauberattributs (INT/WIS/CHA), der Klassenliste (Druide/Kleriker/Magier) und rendert basierend darauf reaktiv drei Dropdowns für 2 Cantrips und 1 Grad-1-Zauber dieser Liste.
    - **Ritualwirker (`ritual_caster`):** Generiert dynamisch Übungsbonus-abhängige Dropdowns (2 bis 6 Slots), um Grad-1-Zauber mit dem Ritual-Tag auszuwählen.
    - **Telekinetiker / Telepath (`telekinetic` / `telepathic`):** Schalten fest *Magierhand* bzw. *Gedanken wahrnehmen* frei.
  - **Bereinigung bei Wechsel:** Beim Ändern oder Abwählen eines Talents werden alle mit diesem Talent verknüpften Zauber- und Klassen-Auswahlen auf dem Charakter-Datenobjekt automatisch zurückgesetzt, um Datenmüll zu verhindern.
- **Integration in Live-Vorschau & PDF-Ausdruck (app.js):**
  - **Bypass für Nicht-Zauberkundige:** Zauber, die über ein Talent erlernt wurden, werden nun reaktiv in `spellsToShow` gesammelt und unabhängig davon, ob die Hauptklasse zaubern kann (wie z. B. ein Barbar der Stufe 4), in der Live-Vorschau-Sidebar und auf dem PDF-Charakterbogen unter „Bekannte Zauber (Spells)“ aufgeführt.
  - **Herkunfts-Kennzeichnung:** Talent-Zauber werden mit ihrer Quelle und dem gewählten Zauberattribut gekennzeichnet (z. B. `[Talent: Schattenberührt, Attribut: INT]`).
- **Betroffene Dateien**: [`db.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`MEMORY.md`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/MEMORY.md).

#### 15. Sprachen-Auswahl nach D&D 2024 Regeln (S. 37)
- **Formular-Erweiterung (index.html):** Zwei neue Dropdown-Auswahlfelder für *Standardsprache 1* und *Standardsprache 2* wurden in Schritt 6 (Abschluss) des Creators eingeführt, um dem Charakter bis zu zwei zusätzliche Sprachen der offiziellen D&D 2024 Standardsprachen-Tabelle mitzugeben.
- **Daten-Modell & Synchronisierung (app.js):** `state.character.chosenLanguages` speichert die Auswahlen. Ein neuer Abschnitt „Sprachen“ im Live-Vorschau-Panel (Sidebar) aktualisiert sich reaktiv bei Eingaben.
- **PDF-Ausdruck (app.js):** Die erlernten Sprachen werden im Block „Aussehen & Details“ des gedruckten Charakterblatts übersichtlich als `Sprachen: Gemeinsprache[, Elfisch, ...]` ausgewiesen.
- **Betroffene Dateien**: [`index.html`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html), [`app.js`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [`MEMORY.md`](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/MEMORY.md).

---

### 03. Juni 2026


#### 1. Neue Völker hinzugefügt
* Folgende Völker wurden der Liste der Standard-Völker (`DEFAULT_RACES` in `db.js`) hinzugefügt:
  * **Aasimar:** Mit Dunkelsicht, Himmlischem Widerstand (gleißend/nekrotisch), Heilenden Händen und dem Licht-Cantrip.
  * **Drachenblütige:** Mit Drachenahn (Resistenz) und Odemwaffe.
  * **Tieflinge:** Mit Dunkelsicht, Höllischem Widerstand und Zwielichtigem Erbe (Thaumaturgie/Höllischer Tadel).
  * **Gnome:** Mit Dunkelsicht, Gnomischer Gerissenheit (Vorteil bei mentalen Rettungswürfen gegen Magie) und Tüftler-Eigenschaft.
  * **Orks:** Mit Dunkelsicht, Aggressiv-Bonusaktion, Zäher Ausdauer (1 HP statt 0) und Mächtigem Körperbau.
  * **Goliaths:** Mit Steinernem Mitgefühl (Schadensreduktion), Mächtigem Körperbau und Bergsteiger (Kälteresistenz).
* **Datenbank-Migration:** Die Funktion `initializeDb` in `db.js` wurde so erweitert, dass neu hinzugefügte Standard-Völker automatisch in den `localStorage` migriert werden, wenn der Benutzer die Seite lädt. Eigene Charaktere und benutzerdefinierte Völker bleiben erhalten.

#### 2. Neue Klassen hinzugefügt
* Folgende Klassen wurden der Liste der Standard-Klassen (`DEFAULT_CLASSES` in `db.js`) hinzugefügt:
  * **Barbar:** W12 Hit Die, Rettungswürfe STR/CON, Kampfrausch (Rage) und Ungestützte Verteidigung.
  * **Barde:** W8 Hit Die, Rettungswürfe DEX/CHA, Zauberwirker (CHA), Bardische Inspiration.
  * **Druide:** W8 Hit Die, Rettungswürfe INT/WIS, Zauberwirker (WIS), Wildnisgespür & Tiergestalt (Wild Shape).
  * **Hexenmeister:** W8 Hit Die, Rettungswürfe WIS/CHA, Zauberwirker (Paktmagie CHA) und Pakt-Patron.
  * **Zauberer:** W6 Hit Die, Rettungswürfe CON/CHA, Zauberwirker (CHA) und Magischer Ursprung.
  * **Waldläufer:** W10 Hit Die, Rettungswürfe STR/DEX, Zauberwirker (WIS) und Erzfeind.
  * **Mönch:** W8 Hit Die, Rettungswürfe STR/DEX, Kampfkünste (Martial Arts) und Ungestützte Verteidigung.
  * **Paladin:** W10 Hit Die, Rettungswürfe WIS/CHA, Zauberwirker (CHA), Handauflegen und Göttliches Zerschmettern.
* **Datenbank-Migration:** Ähnlich wie bei den Völkern prüft `initializeDb`, ob diese Standardklassen bereits in `localStorage` existieren, und migriert fehlende Klassen hinein.

#### 3. Alphabetische Sortierung von Völker-, Klassen- und Hintergrundlisten
* In den Einstellungen (Datenbank-Editor) und im Charakter-Creator (Karten-Auswahl) werden Völker, Klassen und nun auch Hintergründe alphabetisch sortiert dargestellt.
* Betroffene Dateien: [editor.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/editor.js) und [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) (`sort((a, b) => a.name.localeCompare(b.name, 'de'))`).

#### 4. Erweiterung der Hintergründe (Herkünfte)
* Die Standard-Hintergründe wurden auf 16 Einträge aktualisiert: Adeliger, Akolyth, Bauer, Einsiedler, Händler, Handwerker, Krimineller, Reisender, Scharlatan, Schreiber, Seemann, Soldat, Unterhaltungskünstler, Wache, Wegfinder, Weiser.
* Alle Einträge wurden mit passenden Attributboni-Pools, Fertigkeiten, Talenten und Beschreibungen nach D&D 2024-Regeln konfiguriert.
* **Datenbank-Migration:** In `db.js` wurde `initializeDb()` so angepasst, dass alte Standard-Hintergründe durch diese neue Liste aus 16 Hintergründen überschrieben werden. Benutzerdefinierte Hintergründe bleiben erhalten.

#### 5. Interaktive Verteilung des Standard-Arrays (Drag & Drop / Klick-Zuweisung)
* **Drag-and-Drop:** Die Standard-Array-Werte oben im Pool (15, 14, 13, 12, 10, 8) können per Drag-and-Drop direkt auf die Attributszeilen gezogen und zugewiesen werden.
* **Klick-Zuweisung:** Als barrierefreie Alternative können Werte im Pool angeklickt und durch anschließenden Klick auf eine Attributszeile zugewiesen werden.
* **Visuelles Feedback & Ausschließen:** Bereits zugewiesene Werte werden im Pool ausgegraut (`.used` in CSS) und dynamisch aus allen anderen Dropdown-Menüs ausgeblendet.
* **Exklusivität:** Das System stellt sicher, dass jeder Wert nur einmal vergeben wird, und hebt eine alte Zuweisung automatisch auf, wenn derselbe Wert neu vergeben wird.
* Betroffene Dateien: [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [style.css](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/style.css).

#### 6. Seitliche, schwebende Navigationspfeile im Creator
* **Ergonomie:** Am linken und rechten Rand des Creator-Arbeitsbereichs (`.creator-workspace`) wurden schwebende, runde Pfeil-Buttons (`<` und `>`) hinzugefügt. Sie erleichtern die Navigation auf längeren Seiten, ohne dass man nach unten scrollen muss.
* **Validierung & Sicherheit:** Die Pfeile teilen sich die Logik der Fußzeilen-Buttons. Ein Klick auf "Weiter" (rechter Pfeil) validiert die aktuellen Pflichtfelder des Schritts.
* **Synchronisation:** Der linke Pfeil is auf Schritt 1 deaktiviert, und der rechte Pfeil blendet sich auf dem finalen Schritt 6 automatisch aus.
* Betroffene Dateien: [index.html](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html), [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js) und [style.css](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/style.css).

#### 7. Kontrasterhöhung für das "2024"-Badge im Header-Logo
* **Fehlerbehebung:** Die Klasse `.rule-badge` ("2024") lag innerhalb des `<h1>`-Tags, das per `-webkit-text-fill-color: transparent` formatiert war. Dies führte dazu, dass der Text im Badge transparent wurde und sich kaum vom Hintergrund abhob.
* **Lösung:** Das `<span class="rule-badge">` wurde aus dem `<h1>`-Tag herausgezogen und direkt daneben platziert. Es ist nun voll sichtbar und lesbar (dunkler Text auf goldener Plakette).
* Betroffene Datei: [index.html](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html).

#### 8. Levelauswahl im ersten Schritt & Geld-Tracker im Creator
* **Levelauswahl in Schritt 1:** Unter Step 1 (Klassenwahl) gibt es nun ein Dropdown-Menü, um die Charakterstufe (1-20) direkt festzulegen. Diese Auswahl wird in Echtzeit mit dem Level-Eingabefeld in Schritt 6 synchronisiert und aktualisiert sofort die HP und den Übungsbonus in der Live-Vorschau.
* **Geld-Tracker in Schritt 5:** In Step 5 (Ausrüstung) wurden Eingabefelder für Platin (PP), Gold (GP), Elektrum (EM), Silber (SP) und Kupfer (CP) hinzugefügt. Das Vermögen wird im Charakter-Datenobjekt gespeichert.
* **Live-Vorschau & PDF-Druck:** Das Vermögen wird in der Live-Vorschau (über dem Inventar) und auch im gedruckten PDF-Charakterblatt (im Block Ausrüstung & Inventar) ansprechend dargestellt (mit allen 5 Münzarten).
* Betroffene Dateien: [index.html](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html) und [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js).

#### 9. Erweiterung der Standard-Zaubersprüche (Spells) & Seeding-Migration
* **Umfangreiche Zauberdatenbank:** `DEFAULT_SPELLS` in `db.js` wurde um 55 gängige Zaubersprüche der D&D 2024 Edition (25 Zaubertricks und 30 Grad-1-Zauber) erweitert. Alle zauberwirkenden Klassen (inkl. Halb-Zauberwirker wie Paladin/Waldläufer) sind mit passenden Zaubern ausgestattet, um den Erstellungsprozess ohne Blocker abzuschließen.
* **Sichere Migration:** Die Funktion `initializeDb()` aktualisiert bestehende Standard-Zaubersprüche (`isDefault: true`) bei jedem Laden auf die neue Version, lässt jedoch benutzereigene Zaubersprüche (`isDefault: false`) unberührt.
* Betroffene Datei: [db.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/db.js).

#### 10. Geschlechts- und Körpergrößen-Auswahl im Creator-Abschluss
* **Formular-Erweiterung:** In Schritt 6 (Abschluss) des Creators wurden Felder für das Geschlecht (Dropdown) und die Körpergröße in Zentimetern (Zahlenfeld) eingeführt.
* **Echtzeit-Klassifizierung:** Basierend auf der eingegebenen Körpergröße in cm wird die Größenkategorie automatisch berechnet und neben dem Feld als Badge angezeigt:
  - `< 120 cm`: "Klein" (Small)
  - `120 - 240 cm`: "Mittel" (Medium)
  - `> 240 cm`: "Groß" (Large)
* **Visualisierung & Ausdruck:** Die neuen Werte werden im Tresor (Library) auf den Charakterkarten visualisiert (z. B. "Männlich, 180 cm (Mittel)") und ansprechend formatiert in das PDF-Drucklayout unter "Aussehen & Details" integriert.
* Betroffene Dateien: [index.html](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html) und [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js).

#### 11. Fixierte Höhe der Creator-Navigationspfeile
* **Positionierung angepasst:** Die schwebenden Navigationspfeile (`.creator-nav-arrow`) wurden von einer relativen Höhe (`top: 50%`) auf eine feste Höhe (`top: 175px`) umgestellt. Dadurch bleiben die Buttons stets auf der Höhe der Überschriften der jeweiligen Creator-Schritte und springen nicht mehr vertikal, wenn sich die Paneel-Höhe verändert.
* Betroffene Datei: [style.css](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/style.css).

#### 12. Übersetzung / Lokalisierung von "Hit Die" zu "Trefferwürfel"
* **Begriffskorrektur:** Der Begriff "Hit Die" (bzw. "d6/d8/d10/d12") wurde in der gesamten Benutzeroberfläche ins Deutsche zu "Trefferwürfel" (bzw. "W6/W8/W10/W12") übersetzt.
* Betroffene Dateien: [app.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/app.js), [editor.js](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/editor.js) und [index.html](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/index.html).

---

## 🚀 Zukünftige Aufgaben / Nächste Schritte
* [x] Hinzufügen aller Unterklassen-Fähigkeiten für Stufen > 3 (vollständig umgesetzt für alle 48 Unterklassen in v6).
* [x] Vollständige Integration der 195 deutschen D&D 2024 Zaubersprüche und des dynamischen Auswahlsystems (vollständig umgesetzt in v8).
* [x] Einschränkung der Talent-Zuweisung nach D&D 2024 Kategorien (vollständig umgesetzt).
* Testen der neuen Geschlechts- und Körpergrößen-Features (inkl. dynamischer Größenkategorie und Ausdruck) im UI.
* Performance-Optimierungen bei sehr großen Charakter-Bibliotheken (bei Bedarf).

