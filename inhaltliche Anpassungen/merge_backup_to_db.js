#!/usr/bin/env node
/**
 * DnD Charactertool – Backup → db.js Merge Script
 *
 * Liest eine exportierte localStorage-JSON-Datei ein,
 * vergleicht die Spells mit den DEFAULT_SPELLS in db.js
 * und überschreibt veränderte Einträge direkt im Quellcode.
 * Anschließend wird CURRENT_VERSION in db.js automatisch erhöht.
 *
 * Aufruf:
 *   node merge_backup_to_db.js <pfad-zur-backup.json>
 *
 * Beispiel:
 *   node Backup-Script/merge_backup_to_db.js backups/dnd_localStorage_backup_2026-08-07.json
 *
 * Datum: 2026-08-07
 */

const fs = require('fs');
const path = require('path');

// ─── Konfiguration ───────────────────────────────────────────────────────────

// Pfad zu db.js (relativ zum Projekt-Root, von dem aus du das Script startest)
const DB_JS_PATH = path.resolve(__dirname, '..', 'db.js');

// localStorage-Schlüssel für Spells (muss mit STORAGE_KEYS.SPELLS in db.js übereinstimmen)
const SPELLS_STORAGE_KEY = 'dnd_custom_spells';

// ─── Hilfsfunktionen ─────────────────────────────────────────────────────────

function readBackup(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const parsed = JSON.parse(raw);
  // Kompatibel mit dem Export-Format (mit .data wrapper)
  return parsed.data ?? parsed;
}

function extractSpellsFromBackup(backupData) {
  const raw = backupData[SPELLS_STORAGE_KEY];
  if (!raw) {
    console.error(`❌ Schlüssel "${SPELLS_STORAGE_KEY}" nicht im Backup gefunden.`);
    console.log('   Verfügbare Schlüssel:', Object.keys(backupData).join(', '));
    process.exit(1);
  }
  const spells = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!Array.isArray(spells)) {
    console.error('❌ Spell-Daten sind kein Array.');
    process.exit(1);
  }
  return spells;
}

function extractCurrentVersion(dbContent) {
  const match = dbContent.match(/const CURRENT_VERSION = '(\d+)';/);
  if (!match) {
    console.error("❌ CURRENT_VERSION nicht in db.js gefunden.");
    process.exit(1);
  }
  return parseInt(match[1], 10);
}

function escapeForRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ─── Hauptlogik ──────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('❌ Kein Backup-Pfad angegeben.');
  console.error('   Aufruf: node merge_backup_to_db.js <pfad-zur-backup.json>');
  process.exit(1);
}

const backupPath = path.resolve(args[0]);
if (!fs.existsSync(backupPath)) {
  console.error(`❌ Datei nicht gefunden: ${backupPath}`);
  process.exit(1);
}

console.log(`\n📂 Lese Backup: ${backupPath}`);
const backupData = readBackup(backupPath);
const backupSpells = extractSpellsFromBackup(backupData);
console.log(`✅ ${backupSpells.length} Zauber im Backup gefunden.`);

// Nur Default-Spells aus dem Backup (isDefault: true)
const backupDefaultSpells = backupSpells.filter(s => s.isDefault === true);
console.log(`   davon ${backupDefaultSpells.length} mit isDefault: true (werden geprüft)`);

// db.js einlesen
console.log(`\n📄 Lese db.js: ${DB_JS_PATH}`);
let dbContent = fs.readFileSync(DB_JS_PATH, 'utf-8');

// Aktuelle Version ermitteln
const currentVersion = extractCurrentVersion(dbContent);
console.log(`   Aktuelle CURRENT_VERSION: ${currentVersion}`);

// ─── DEFAULT_SPELLS aus db.js extrahieren ────────────────────────────────────
// Wir lesen den Array-Block heraus und parsen ihn als JS-ähnliches JSON
const spellsStartMarker = 'const DEFAULT_SPELLS = [';
const spellsStartIdx = dbContent.indexOf(spellsStartMarker);
if (spellsStartIdx === -1) {
  console.error('❌ "const DEFAULT_SPELLS = [" nicht in db.js gefunden.');
  process.exit(1);
}

// Klammer-Zählung um das Ende des Arrays zu finden
let depth = 0;
let inString = false;
let stringChar = '';
let escape = false;
let searchStart = spellsStartIdx + spellsStartMarker.length - 1; // zeigt auf '['
let arrayEndIdx = -1;

for (let i = searchStart; i < dbContent.length; i++) {
  const ch = dbContent[i];
  if (escape) { escape = false; continue; }
  if (ch === '\\' && inString) { escape = true; continue; }
  if (!inString && (ch === '"' || ch === "'" || ch === '`')) {
    inString = true; stringChar = ch; continue;
  }
  if (inString && ch === stringChar) { inString = false; continue; }
  if (!inString) {
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) { arrayEndIdx = i; break; }
    }
  }
}

if (arrayEndIdx === -1) {
  console.error('❌ Ende von DEFAULT_SPELLS-Array nicht gefunden.');
  process.exit(1);
}

// Wir arbeiten mit String-Ersetzung auf Ebene einzelner Spell-Objekte
// Jeder Spell in db.js beginnt mit "{ id: 'xyz'" und geht bis zum schließenden "},"
// Statt vollständiges Parse: Wir suchen per ID den jeweiligen Block und vergleichen das `details`-Feld

let updatedCount = 0;
let unchangedCount = 0;
let notFoundCount = 0;
const changes = [];

for (const backupSpell of backupDefaultSpells) {
  const id = backupSpell.id;
  const newDetails = backupSpell.details;

  if (!id || newDetails === undefined) continue;

  // Finde den Spell-Block in db.js anhand seiner ID
  // Muster: "{ id: 'ID'," oder '{ id: "ID",'
  const idPatternSingle = `{ id: '${id}',`;
  const idPatternDouble = `{ id: "${id}",`;

  let blockStart = dbContent.indexOf(idPatternSingle, spellsStartIdx);
  if (blockStart === -1) blockStart = dbContent.indexOf(idPatternDouble, spellsStartIdx);
  if (blockStart === -1 || blockStart > arrayEndIdx) {
    notFoundCount++;
    continue;
  }

  // Finde das `details`-Feld in diesem Block
  // Suche nach: details: 'value' oder details: "value"
  const detailsSearchFrom = blockStart;

  // Wir brauchen nur den Bereich bis zum nächsten Spell-Eintrag
  const nextSpellIdx = dbContent.indexOf('{ id:', blockStart + 1);
  const blockEnd = (nextSpellIdx !== -1 && nextSpellIdx < arrayEndIdx) ? nextSpellIdx : arrayEndIdx;
  const spellBlock = dbContent.substring(blockStart, blockEnd);

  // Extrahiere aktuelles details aus db.js
  const detailsRegex = /details:\s*'((?:[^'\\]|\\.)*)'/s;
  const detailsRegexDouble = /details:\s*"((?:[^"\\]|\\.)*)"/s;

  let match = spellBlock.match(detailsRegex);
  let quoteChar = "'";
  if (!match) {
    match = spellBlock.match(detailsRegexDouble);
    quoteChar = '"';
  }

  if (!match) {
    // Kein details-Feld gefunden – überspringen
    continue;
  }

  const currentDetails = match[1]
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"');

  // Vergleiche: Hat sich details geändert?
  const normalizedBackup = newDetails
    .replace(/\r\n/g, '\n')
    .trim();
  const normalizedCurrent = currentDetails
    .replace(/\r\n/g, '\n')
    .trim();

  if (normalizedBackup === normalizedCurrent) {
    unchangedCount++;
    continue;
  }

  // Escape für Einbettung als JS-String
  const escapedNewDetails = newDetails
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '');

  // Ersetze den alten details-Wert im db.js-Content
  const oldDetailsLiteral = match[0]; // das komplette "details: 'xyz...'"
  const newDetailsLiteral = `details: '${escapedNewDetails}'`;

  // Nur im Bereich des gefundenen Spell-Blocks ersetzen
  const beforeBlock = dbContent.substring(0, blockStart);
  const withinBlock = dbContent.substring(blockStart, blockEnd).replace(oldDetailsLiteral, newDetailsLiteral);
  const afterBlock = dbContent.substring(blockEnd);
  dbContent = beforeBlock + withinBlock + afterBlock;

  // arrayEndIdx muss neu berechnet werden wenn sich Länge ändert
  arrayEndIdx += (newDetailsLiteral.length - oldDetailsLiteral.length);

  updatedCount++;
  changes.push({ id, name: backupSpell.name });
}

// ─── Ergebnis ausgeben ───────────────────────────────────────────────────────

console.log(`\n📊 Ergebnis:`);
console.log(`   ✅ Geändert:     ${updatedCount}`);
console.log(`   ⏭️  Unverändert:  ${unchangedCount}`);
console.log(`   ❓ Nicht gefunden in db.js: ${notFoundCount}`);

if (updatedCount === 0) {
  console.log('\n✨ Keine Änderungen nötig – db.js ist bereits aktuell.');
  process.exit(0);
}

console.log(`\n📝 Geänderte Zauber:`);
changes.forEach(c => console.log(`   • ${c.name} (${c.id})`));

// ─── CURRENT_VERSION erhöhen ─────────────────────────────────────────────────

const newVersion = currentVersion + 1;
dbContent = dbContent.replace(
  `const CURRENT_VERSION = '${currentVersion}';`,
  `const CURRENT_VERSION = '${newVersion}';`
);
console.log(`\n🔢 CURRENT_VERSION: ${currentVersion} → ${newVersion}`);

// ─── db.js schreiben ─────────────────────────────────────────────────────────

// Vorher: Sicherungs-Kopie von db.js anlegen
const backupDbPath = DB_JS_PATH + `.bak_v${currentVersion}`;
fs.copyFileSync(DB_JS_PATH, backupDbPath);
console.log(`\n💾 Sicherungskopie von db.js: ${path.basename(backupDbPath)}`);

fs.writeFileSync(DB_JS_PATH, dbContent, 'utf-8');
console.log(`✅ db.js erfolgreich aktualisiert!`);

console.log(`
╔══════════════════════════════════════════════════════╗
║  Nächste Schritte:                                   ║
║  1. Starte die App neu (npm run dev)                 ║
║  2. Öffne die App im Browser                         ║
║  3. Der neue Versions-Check lädt die aktualisierten  ║
║     Zauberbeschreibungen automatisch in localStorage ║
╚══════════════════════════════════════════════════════╝
`);
