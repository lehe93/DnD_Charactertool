/**
 * DnD Charactertool – localStorage Export Script
 * 
 * Anleitung:
 * 1. Öffne die DnD Charactertool Seite in Chrome/Brave
 * 2. Drücke F12 um die DevTools zu öffnen
 * 3. Gehe zum "Console" Tab
 * 4. Kopiere dieses Script und füge es ein, dann drücke Enter
 * 5. Eine JSON-Datei wird automatisch heruntergeladen
 * 
 * Datum: 2026-08-07
 */

(function exportLocalStorage() {
  const data = {};
  
  // Alle localStorage-Einträge sammeln
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    try {
      // Versuche JSON zu parsen (für strukturierte Daten)
      data[key] = JSON.parse(localStorage.getItem(key));
    } catch (e) {
      // Falls kein JSON, als String speichern
      data[key] = localStorage.getItem(key);
    }
  }
  
  const exportData = {
    exportDate: new Date().toISOString(),
    url: window.location.href,
    totalKeys: Object.keys(data).length,
    data: data
  };
  
  console.log(`✅ ${Object.keys(data).length} localStorage-Einträge gefunden`);
  console.log('Schlüssel:', Object.keys(data));
  
  // Als JSON-Datei herunterladen
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dnd_localStorage_backup_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log('📁 Backup-Datei wurde heruntergeladen!');
  return exportData;
})();
