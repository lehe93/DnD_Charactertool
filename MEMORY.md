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

#### 3. Alphabetische Sortierung von Völker- und Klassenlisten
* In den Einstellungen (Datenbank-Editor) und im Charakter-Creator (Karten-Auswahl) werden Völker und Klassen nun alphabetisch sortiert dargestellt.
* Betroffene Dateien: [editor.js](file:///Users/lheinemann/DnD%20-%20Charactertool/editor.js) und [app.js](file:///Users/lheinemann/DnD%20-%20Charactertool/app.js) (`sort((a, b) => a.name.localeCompare(b.name, 'de'))`).

---

## 🚀 Zukünftige Aufgaben / Nächste Schritte
* Testen der neuen Klassen und Völker im UI.
* Hinzufügen weiterer Rassen/Klassen bei Bedarf.
