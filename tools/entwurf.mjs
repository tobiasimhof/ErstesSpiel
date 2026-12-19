// Prüfwerkzeug für Level-Entwürfe (M5, v0.77.5, Tobias, Chat 47).
//
// Aufruf: node tools/entwurf.mjs entwuerfe/<name>.mjs
//   → schreibt den Bericht nach entwuerfe/<name>-bericht.md
//
// Ablauf: Tobias beschreibt sein Level im Chat; Claude überträgt es wörtlich in
// eine Entwurfsdatei unter entwuerfe/ (Aufbau: entwuerfe/README.md). Das
// Werkzeug legt eine Kopie der Datentabellen im Speicher an, trägt den Entwurf
// dort ein, prüft und rechnet. Es schreibt nur seinen Bericht – nichts unter
// src/, nichts in die echten Tabellen. Ins Spiel kommt ein Level erst nach
// Tobias' OK, von Hand.
//
// Gibt es das Level schon im Spiel (Probe, z. B. Level 25), wird gegen den
// Stand davor geprüft (tools/entwurf/stand.mjs).

import { writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { ECHTE_DATEN } from './zahlen.mjs';
import { echterStand, standBis } from './entwurf/stand.mjs';
import { entwurfEinlesen } from './entwurf/einlesen.mjs';
import { entwurfPruefen } from './entwurf/pruefen.mjs';
import { berichtSchreiben } from './entwurf/bericht.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const ENTWURF_ORDNER = join(ROOT, 'entwuerfe');

// Prüft einen Entwurf (das Objekt aus der Entwurfsdatei) und liefert alles,
// was der Bericht braucht, und den Bericht selbst
export function entwurfAuswerten(entwurf, quelle = 'Entwurf') {
  const probe = Number.isInteger(entwurf?.level) && entwurf.level <= ECHTE_DATEN.MAX_LEVEL;
  const basis = probe ? standBis(entwurf.level - 1) : echterStand();
  const ergebnis = entwurfEinlesen(basis, entwurf);
  const pruefung = entwurfPruefen(basis, ergebnis);
  const bericht = berichtSchreiben({ basis, ergebnis, pruefung, quelle, probe });
  return { basis, ergebnis, pruefung, bericht, probe };
}

// Der Bericht liegt immer neben den Entwürfen in entwuerfe/
export function berichtPfad(entwurfPfad) {
  return join(ENTWURF_ORDNER, `${basename(entwurfPfad).replace(/\.m?js$/, '')}-bericht.md`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const datei = process.argv[2];
  if (!datei) {
    console.log('Aufruf: node tools/entwurf.mjs entwuerfe/<name>.mjs');
    process.exit(1);
  }
  const pfad = resolve(datei);
  const { default: entwurf } = await import(pathToFileURL(pfad).href);
  const quelle = pfad.startsWith(ROOT) ? pfad.slice(ROOT.length) : basename(pfad);
  const { pruefung, bericht } = entwurfAuswerten(entwurf, quelle);
  const ziel = berichtPfad(pfad);
  if (dirname(ziel) !== ENTWURF_ORDNER) throw new Error('Der Bericht gehört nach entwuerfe/');
  writeFileSync(ziel, bericht);
  const zaehle = (...arten) => pruefung.meldungen.filter((m) => arten.includes(m.art)).length;
  console.log(`${ziel.slice(ROOT.length)} geschrieben: ❌ ${zaehle('fehler')} · ⚠️ ${zaehle('abweichung', 'konvention')} · 🔗 ${zaehle('abhaengigkeit')}`);
}
