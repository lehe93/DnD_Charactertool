# Anleitung: Lokalen Webserver starten & beenden

Da das Charakter-Tool auf modernen JavaScript-Modulen basiert, muss es über einen lokalen Webserver aufgerufen werden. Hier ist die Anleitung, wie du diesen Server selbstständig startest und beendest.

---

## 1. Terminal im Projektordner öffnen
Öffne dein Terminal und navigiere in das Projektverzeichnis. Auf deinem Linux-System kannst du das z. B. mit folgendem Befehl tun:
```bash
cd "/home/leolaptop/Schreibtisch/CODING/DnD Charactertool"
```

---

## 2. Server starten
Starte den eingebauten Python-Webserver mit folgendem Befehl:
```bash
python3 -m http.server 8000
```
*Hinweis: Du kannst statt `8000` auch jede andere Zahl verwenden (z. B. `8080`), falls der Port 8000 belegt sein sollte.*

Sobald der Server läuft, siehst du eine Meldung wie diese:
`Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...`

Öffne nun deinen Browser und rufe die Seite auf:
👉 **[http://localhost:8000](http://localhost:8000)**

---

## 3. Server beenden
Wenn du fertig bist und den Server stoppen möchtest:
1. Klicke in das Terminalfenster, in dem der Server läuft.
2. Drücke die Tastenkombination **`Strg + C`** (oder `Ctrl + C`).

Der Server stoppt sofort, das Terminal gibt die Eingabezeile wieder frei, und die Webseite unter `localhost:8000` ist nicht mehr erreichbar.

---

## 🔍 Fehlerbehebung: Port belegt?
Falls du beim Starten die Fehlermeldung erhältst, dass die Adresse bereits belegt ist (*"Address already in use"*), läuft vermutlich noch ein Server im Hintergrund.

Du hast zwei Möglichkeiten:
1. **Anderen Port wählen:** Starte den Server einfach auf einem anderen Port (z.B. 8080):
   ```bash
   python3 -m http.server 8080
   ```
   Rufe dann im Browser **[http://localhost:8080](http://localhost:8080)** auf.
   
2. **Hintergrundprozess beenden:** Falls du einen zuvor gestarteten Python-Server killen möchtest, kannst du das mit folgendem Befehl tun:
   ```bash
   pkill -f "python3 -m http.server"
   ```
