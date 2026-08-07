# DnD Charactertool – localStorage Backup & Restore

Diese Anleitung beschreibt, wie du die lokalen Spieldaten (Zauberbeschreibungen, Charaktere etc.)
aus dem Browser exportieren und wieder einspielen kannst. Außerdem beschreibt sie, wie du Änderungen dauerhaft in db.js speichern kannst, um inhaltlich aktuell zu bleiben. 

> **Hintergrund:** Der DnD Charactertool speichert alle Daten im `localStorage` des Browsers.
> Diese sind **browser- und domain-gebunden** – d.h. sie existieren nur in dem Browser
> und unter der genauen URL, unter der sie gespeichert wurden.

---

## 📦 Schritt 1: Export (Backup erstellen)

### Wann sinnvoll?
- Bevor du größere Änderungen am Code machst
- Wenn du Daten auf einen anderen Browser oder PC übertragen willst
- Als regelmäßige Sicherheitskopie

### Voraussetzungen
- Die DnD Charactertool Seite ist im Browser geöffnet
- Die Seite läuft unter der URL, von der die Daten stammen (z.B. `localhost:5173` oder als lokale Datei)

### Schritte

1. Öffne die DnD Charactertool Seite in Chrome oder Brave
2. Drücke **`F12`** um die DevTools zu öffnen
3. Wechsle zum **„Console"**-Tab
4. Öffne die Datei [`export_localStorage.js`](./export_localStorage.js), kopiere den **gesamten Inhalt**
5. Füge ihn in die Konsole ein und drücke **Enter**
6. Eine Datei wird automatisch heruntergeladen:
   ```
   dnd_localStorage_backup_YYYY-MM-DD.json
   ```
7. Speichere diese `.json`-Datei an einem sicheren Ort

### Was wird exportiert?
Alle `localStorage`-Einträge der aktuellen Seite, inklusive:
- Zauberbeschreibungen
- Charakterdaten
- App-Einstellungen

---

## 🔄 Schritt 2: Import (Backup einspielen)

### Wann sinnvoll?
- Nach einem Browser-Reset oder Datenverlust
- Wenn du Daten von einem anderen Gerät übernehmen willst
- Um einen früheren Stand wiederherzustellen

### ⚠️ Wichtige Hinweise
- Führe das Script auf **genau derselben URL** aus, auf der das Backup erstellt wurde
  (z.B. `localhost:5173` → `localhost:5173`, nicht `localhost:3000`)
- Der aktuell im Browser gespeicherte `localStorage` wird **vollständig überschrieben**
- Falls du den aktuellen Stand behalten willst: **erst exportieren, dann importieren**

### Schritte

1. Öffne die DnD Charactertool Seite im Browser (gleiche URL wie beim Backup)
2. Drücke **`F12`** → **„Console"**-Tab
3. Öffne die Datei [`import_localStorage.js`](./import_localStorage.js), kopiere den **gesamten Inhalt**
4. Füge ihn in die Konsole ein und drücke **Enter**
5. Ein **Datei-Dialog** öffnet sich → wähle deine `.json` Backup-Datei aus
6. Die Konsole zeigt den Fortschritt:
   ```
   📦 42 Einträge gefunden aus Backup vom 2026-08-07T...
   ✅ Import abgeschlossen: 42 Einträge wiederhergestellt, 0 Fehler.
   🔄 Seite wird neu geladen...
   ```
7. Die Seite lädt sich automatisch neu – die Daten sind wiederhergestellt

---

## 🔧 Schritt 3: Global einbinden (Backup → db.js)

Wenn du deine lokalen Änderungen **dauerhaft im Quellcode** verankern willst, sodass
sie beim nächsten Start auf jedem Browser und Gerät automatisch geladen werden,
nutze das Merge-Script.

### Wann sinnvoll?
- Du hast Zauberbeschreibungen im Browser bearbeitet und willst sie dauerhaft im Code speichern
- Du willst Änderungen per Git versionieren und teilen
- Nach einem Browser-Reset sollen die Daten automatisch da sein, ohne manuellen Import

### Was passiert im Hintergrund?
Das Script liest deine `.json`-Backup-Datei ein, vergleicht **jeden Zauber** mit dem
entsprechenden Eintrag in `DEFAULT_SPELLS` in [`db.js`](../db.js) und überschreibt
das `details`-Feld, wenn es sich geändert hat. Danach erhöht es `CURRENT_VERSION`
automatisch um 1, damit der Migrations-Code beim nächsten App-Start greift.

> **Nur `isDefault: true` Einträge werden verarbeitet.** Custom-Zauber (ohne `isDefault`)
> bleiben unberührt – sie werden weiterhin im localStorage verwaltet.

### Voraussetzungen
- **Node.js** muss installiert sein (prüfen mit `node --version`)
- Du hast ein aktuelles Backup als `.json`-Datei (Schritt 1)
- Das Terminal ist im **Projekt-Root-Ordner** geöffnet (`DnD Charactertool/`)

### Schritte

1. Öffne ein Terminal und wechsle in den Projekt-Root-Ordner:
   ```bash
   cd "~/Schreibtisch/CODING/DnD Charactertool"
   ```

2. Führe das Merge-Script aus und übergib den Pfad zu deiner Backup-Datei:
   ```bash
   node Backup-Script/merge_backup_to_db.js backups/dnd_localStorage_backup_2026-08-07.json
   ```

3. Das Script gibt dir eine Übersicht der Änderungen:
   ```
   📂 Lese Backup: .../dnd_localStorage_backup_2026-08-07.json
   ✅ 312 Zauber im Backup gefunden.
      davon 312 mit isDefault: true (werden geprüft)

   📄 Lese db.js: .../db.js
      Aktuelle CURRENT_VERSION: 31

   📊 Ergebnis:
      ✅ Geändert:     5
      ⏭️  Unverändert:  307
      ❓ Nicht gefunden in db.js: 0

   📝 Geänderte Zauber:
      • Feuerball (feuerball)
      • Magisches Geschoss (magisches_geschoss)
      ...

   🔢 CURRENT_VERSION: 31 → 32
   💾 Sicherungskopie von db.js: db.js.bak_v31
   ✅ db.js erfolgreich aktualisiert!
   ```

4. Starte die App neu:
   ```bash
   npm run dev
   ```

5. Öffne die App im Browser – der Versions-Check erkennt die neue Version `32`
   und schreibt die aktualisierten Zauberbeschreibungen automatisch in den localStorage.

### ⚠️ Wichtige Hinweise

- Vor dem Schreiben legt das Script automatisch eine **Sicherungskopie** an:
  `db.js.bak_v31` (Versionsnummer entspricht der alten Version)
- Diese `.bak`-Datei kann gelöscht werden, sobald alles funktioniert
- Das Script verändert **nur** das `details`-Feld der Zauber, alle anderen Felder bleiben unberührt
- Committe die geänderte `db.js` in Git, um die Änderungen dauerhaft zu sichern

---

## 🗂️ Dateiübersicht

| Datei | Zweck |
|---|---|
| `export_localStorage.js` | In der Browser-Konsole ausführen → lädt Backup als `.json` herunter |
| `import_localStorage.js` | In der Browser-Konsole ausführen → liest `.json` ein und stellt Daten wieder her |
| `merge_backup_to_db.js` | Node.js-Script → schreibt Backup-Änderungen dauerhaft in `db.js` |
| `README.md` | Diese Anleitung |

---

## 🔀 Welchen Weg soll ich nehmen?

| Situation | Empfohlener Weg |
|---|---|
| Schnell Daten auf gleichem Gerät/Browser sichern | Schritt 1 (Export) |
| Daten nach Browser-Reset oder auf neuem Gerät wiederherstellen | Schritt 2 (Import) |
| Ich weiß genau, welchen Zauber ich ändern will | **Direkt in `db.js`** bearbeiten (s. unten) |
| Viele Änderungen im Browser gemacht, alle auf einmal übertragen | Schritt 3 (Merge → db.js) |
| Änderungen dauerhaft im Quellcode verankern und per Git versionieren | Schritt 3 (Merge → db.js) oder direkt in `db.js` |

### ✏️ Direkt in db.js bearbeiten

Der schnellste Weg für gezielte Änderungen – kein Script nötig:

1. Öffne [`db.js`](../db.js) im Editor
2. Suche den Zauber mit `Ctrl+F` (Name oder `id`)
3. Bearbeite das `details`-Feld direkt
4. Erhöhe `CURRENT_VERSION` (ca. Zeile 2701) um 1:
   ```js
   // vorher:
   const CURRENT_VERSION = '31';
   // nachher:
   const CURRENT_VERSION = '32';
   ```
5. Starte die App neu (`npm run dev`) – der Versions-Check schreibt die
   aktualisierten Daten automatisch in den localStorage

> **Wann lieber das Merge-Script (Schritt 3)?**
> Wenn du viele Zauber gleichzeitig im Browser bearbeitet hast und nicht
> jeden einzeln in `db.js` suchen willst – dann übernimmt das Script den
> automatischen Abgleich.

---

## ❓ Häufige Probleme

**„Die Daten sind nach dem Import nicht da"**
→ Prüfe, ob du auf exakt derselben URL bist wie beim Backup (Protokoll, Port und Pfad müssen übereinstimmen).

**„Der Datei-Dialog öffnet sich nicht"**
→ Manche Browser blockieren automatisch ausgelöste Dialoge. Klicke einmal irgendwo auf die Seite und führe das Script nochmal aus.

**„Ich sehe einen Fehler in der Konsole"**
→ Prüfe, ob die `.json`-Datei vollständig und nicht beschädigt ist. Öffne sie in einem Texteditor zur Kontrolle.

**„Das Merge-Script findet einen Zauber nicht"**
→ Der Zauber hat wahrscheinlich eine andere `id` im Backup als in `db.js`. Prüfe beide Dateien manuell.

**„Nach dem Neustart sind die Änderungen nicht sichtbar"**
→ Lösche den localStorage einmalig (`F12` → Application → Local Storage → Clear) und lade neu.
Dann greift der Versions-Check und schreibt die neuen Daten aus `db.js`.
