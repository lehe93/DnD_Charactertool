# D&D Charakter-Schmiede & Tresor

Ein interaktives, responsives Web-Tool zum schnellen Erstellen und Verwalten von Dungeons & Dragons (5e) Charakterblättern.

## Features

- **Schritt-für-Schritt-Creator:** Volk, Klasse, Attribute (Standard-Array, Point-Buy, Würfeln), Fertigkeiten, Ausrüstung und Details bestimmen.
- **Live-Vorschau:** Ein dynamisches Heldenblatt an der Seite aktualisiert sich live bei jeder Eingabe.
- **Hintergrund-Datenbank:** Füge im Datenbank-Tab eigene Völker, Klassen, Merkmale oder Gegenstände hinzu, die sofort im Creator verfügbar sind.
- **JSON Export/Import:** Sichere deine Helden als JSON-Datei und lade sie jederzeit wieder in die Bibliothek.
- **PDF-Drucklayout:** Nutze den Drucken-Button, um ein klassisches D&D-Charakterblatt direkt als PDF zu speichern oder zu drucken.
- **Lokal & Sicher:** Alle Daten werden komplett in deinem Browser (LocalStorage) gespeichert. Keine Anmeldung oder Internetverbindung nötig.

## So startest du das Tool

Da dieses Projekt auf modernen JavaScript-Modulen (`ES6 Modules`) basiert, blockieren Browser das direkte Öffnen der `index.html` über den Dateipfad (`file://`) aus Sicherheitsgründen (CORS). Das Tool muss über einen lokalen Webserver laufen.

### Option A: Python (Empfohlen & am schnellsten)

Da du Python auf deinem Linux-System installiert hast, kannst du den Server einfach im Projektordner starten:

```bash
python3 -m http.server 8000
```

Öffne anschließend folgende Adresse in deinem Browser:
👉 **[http://localhost:8000](http://localhost:8000)**

*(Eine genaue Anleitung zum Starten, Beenden und Beheben von Fehlern findest du in der [SERVER_GUIDE.md](file:///home/leolaptop/Schreibtisch/CODING/DnD%20Charactertool/SERVER_GUIDE.md))*

### Option B: VS Code Extension

Falls du VS Code benutzt, kannst du die Extension **"Live Server"** installieren und unten rechts auf **"Go Live"** klicken.
