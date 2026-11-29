# D&D Charakter-Schmiede & Tresor

Ein interaktives, responsives Web-Tool zum schnellen Erstellen und Verwalten von Dungeons & Dragons (5.5e) Charakterbögen. Das Tool ist aktuell nur in deutscher Sprache verfügbar. 

## Credits & Rechtliches:
Dungeons and Dragons ist eine Marke und ein Spielsystem von Wizards of the Coast. Ich habe weder die Rechte an dem Spiel noch an den Inhalten. Dieses Tool soll für deutschsprachige Spieler*innen das Erstellen und Entwickeln ihrer Charaktere vereinfachen. 

--- 
## Offene To-Dos: 
- [ ] Zaubersprüche prüfen und anpassen (fehlerhafte OCR-Scan-Übertragungen beseitigen)
- [ ] Ausrüstungsgegenstände prüfen und anpassen 

---

## Features

- **Schritt-für-Schritt-Creator:** Volk, Klasse, Attribute (Standard-Array, Point-Buy, Würfeln), Fertigkeiten, Ausrüstung und Details bestimmen.
- **Live-Vorschau:** Ein dynamisches Heldenblatt an der Seite aktualisiert sich live bei jeder Eingabe.
- **Hintergrund-Datenbank:** Füge im Datenbank-Tab eigene Völker, Klassen, Merkmale oder Gegenstände hinzu, die sofort im Creator verfügbar sind.
- **JSON Export/Import:** Sichere deine Helden als JSON-Datei und lade sie jederzeit wieder in die Bibliothek.
- **PDF-Drucklayout:** Nutze den Drucken-Button, um ein klassisches D&D-Charakterblatt direkt als PDF zu speichern oder zu drucken.
- **Lokal & Sicher:** Alle Daten werden komplett in deinem Browser (LocalStorage) gespeichert. Keine Anmeldung oder Internetverbindung nötig.

## So startest du das Tool

Da dieses Projekt auf modernen JavaScript-Modulen (`ES6 Modules`) basiert, blockieren Browser das direkte Öffnen der `index.html` über den Dateipfad (`file://`) aus Sicherheitsgründen (CORS). Das Tool muss über einen lokalen Webserver laufen.
Lade das Repo auf deinen Computer.  

### Option A: Python (Empfohlen & am schnellsten)

Wenn du Python auf deinem System installiert hast, kannst du den lokalen Server einfach im Projekt- bzw. Programmordner über das Terminal starten:

```bash
python3 -m http.server 8000
```

Öffne anschließend folgende Adresse in deinem Browser:
👉 **[http://localhost:8000](http://localhost:8000)**

*(Eine genaue Anleitung zum Starten, Beenden und Beheben von Fehlern findest du in der [SERVER_GUIDE.md](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/SERVER_GUIDE.md))*

### Option B: VS Code Extension

Falls du VS Code benutzt, kannst du die Extension **"Live Server"** installieren und unten rechts auf **"Go Live"** klicken.

--- 

## Wie das Tool entstanden ist
Das Tool ist maßgeblich mit Gemini entwickelt und gevibecodet worden. Nur vereinzelt habe ich in den Code eingegriffen bzw. mit KI-Support (again: Gemini) verändert. 
