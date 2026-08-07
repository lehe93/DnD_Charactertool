/**
 * DnD Charactertool – localStorage Import Script
 *
 * Anleitung:
 * 1. Öffne die DnD Charactertool Seite in Chrome/Brave (DIESELBE URL wie beim Backup!)
 * 2. Drücke F12 → "Console" Tab
 * 3. Kopiere dieses Script, füge es ein und drücke Enter
 * 4. Ein Datei-Dialog öffnet sich → wähle deine .json Backup-Datei aus
 * 5. Die Daten werden automatisch wiederhergestellt
 *
 * ⚠️  WICHTIG: Führe dies auf derselben URL/Domain aus, auf der das Backup erstellt wurde!
 * ⚠️  Der aktuelle localStorage wird dabei ÜBERSCHRIEBEN.
 *
 * Datum: 2026-08-07
 */

(function importLocalStorage() {
  // Datei-Dialog öffnen
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';

  input.onchange = function (event) {
    const file = event.target.files[0];
    if (!file) {
      console.error('❌ Keine Datei ausgewählt.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const backup = JSON.parse(e.target.result);

        // Kompatibel mit dem Export-Format (mit .data wrapper)
        const entries = backup.data ?? backup;

        if (typeof entries !== 'object' || Array.isArray(entries)) {
          throw new Error('Unbekanntes Backup-Format.');
        }

        const keys = Object.keys(entries);
        console.log(`📦 ${keys.length} Einträge gefunden aus Backup vom ${backup.exportDate ?? 'unbekannt'}`);
        console.log('⚠️  Bestehender localStorage wird überschrieben...');

        let importedCount = 0;
        let errorCount = 0;

        for (const key of keys) {
          try {
            const value = typeof entries[key] === 'string'
              ? entries[key]
              : JSON.stringify(entries[key]);
            localStorage.setItem(key, value);
            importedCount++;
          } catch (err) {
            console.warn(`⚠️  Fehler bei Schlüssel "${key}":`, err.message);
            errorCount++;
          }
        }

        console.log(`✅ Import abgeschlossen: ${importedCount} Einträge wiederhergestellt, ${errorCount} Fehler.`);
        console.log('🔄 Seite wird neu geladen...');

        // Kurz warten, dann neu laden damit die App die neuen Daten liest
        setTimeout(() => location.reload(), 1000);

      } catch (err) {
        console.error('❌ Fehler beim Lesen der Backup-Datei:', err.message);
      }
    };

    reader.readAsText(file);
  };

  document.body.appendChild(input);
  input.click();
  document.body.removeChild(input);
})();
