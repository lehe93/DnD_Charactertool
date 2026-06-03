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
* **Synchronisation:** Der linke Pfeil ist auf Schritt 1 deaktiviert, und der rechte Pfeil blendet sich auf dem finalen Schritt 6 automatisch aus.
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
* Testen der neuen Levelauswahl und des Geld-Trackers im UI.
* Testen der fixierten schwebenden Navigationspfeile im UI.
* Testen der neuen Drag-and-Drop- und Klick-Zuweisungs-Features im UI unter `Fähigkeiten`.
* Testen der neuen Hintergründe, Klassen, Völker und des erweiterten Zauber-Angebots im UI.
* Testen der neuen Geschlechts- und Körpergrößen-Features (inkl. dynamischer Größenkategorie und Ausdruck) im UI.
* Hinzufügen weiterer Rassen/Klassen/Zaubersprüche bei Bedarf.

