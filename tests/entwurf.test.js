// v0.77.5 (M5): Prüfwerkzeug für Level-Entwürfe (tools/entwurf.mjs, Tobias, Chat 47).
//
// Was hier geprüft wird – und wie unabhängig es ist (Tobias: „Ein Vergleich mit
// selbst erzeugten Spieldaten allein reicht nicht als Nachweis korrekter
// Berechnungen.“):
// 1. Handrechnungen: Die erwarteten Zahlen stehen als feste Zahlen im Test und
//    sind in den Kommentaren Schritt für Schritt hergeleitet – aus den Zeiten,
//    Mengen und Preisen der Datentabellen, ohne eine Rechenfunktion des
//    Werkzeugs (tools/zahlen.mjs, tools/entwurf/). Dazu ein künstliches
//    Beispiel mit eigenen Waren, dessen Zahlen nur von den Angaben im Test
//    abhängen.
// 2. Level-25-Probe: der in Chat 46 angenommene Entwurf, gerechnet gegen den
//    Stand bis Level 24. Die Straßen und Stufen stammen aus Chat 46 (vor dem
//    Werkzeug mit eigenen Skripten gerechnet); Gold, Rohstoffe und Zeiten aus
//    docs/inhalte/ZAHLEN.md – diese Seite entsteht mit denselben Rechenteilen,
//    der Vergleich zeigt dort nur „Entwurf im Speicher = Level in den echten
//    Daten“, nicht, dass die Formeln stimmen (das zeigen die Handrechnungen).
// 3. Die sieben Fehlerproben aus dem Plan: Jede erscheint, richtig eingeordnet.
// 4. Die echten Spieldaten bleiben unverändert (im Speicher und als Dateien),
//    und das Werkzeug schreibt nur nach entwuerfe/.
// 5. Das Werkzeug rechnet die Level der Waren und die Belohnungen wie das Spiel.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ITEMS } from '../src/core/data/items.js';
import { BUILD_TABS, BUILD_ALWAYS } from '../src/core/data/buildings.js';
import { itemLevel, recipeLevel } from '../src/core/levels.js';
import { questReward, xpOfLevel } from '../src/core/quests.js';
import { ECHTE_DATEN, rechner } from '../tools/zahlen.mjs';
import { standBis } from '../tools/entwurf/stand.mjs';
import { kameraGrenze } from '../tools/entwurf/pruefen.mjs';
import { entwurfAuswerten, berichtPfad, ENTWURF_ORDNER } from '../tools/entwurf.mjs';
import PROBE from '../entwuerfe/level25-probe.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const close = (a, b, what, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${what}: ${a} statt ${b}`);
const probe = (change = () => {}) => {
  const entwurf = structuredClone(PROBE);
  change(entwurf);
  return entwurfAuswerten(entwurf, 'entwuerfe/level25-probe.mjs');
};
const arten = (p, art) => p.pruefung.meldungen.filter((m) => m.art === art);
const ware = (p, id) => p.pruefung.zahlen.waren.find((w) => w.id === id);

// ---------- 1. Handrechnungen ----------

test('Handrechnung Buch: Straße 13 Gebäude + 9 Beete, Maschinenzeit 227,5 s, Rohstoffe 54,875 Gold', () => {
  // Zeiten aus den Datentabellen (je Stück):
  //   Holzfällerlager: 900 s für 200 Holzblöcke = 4,5 s je Block
  //   Sägewerk: 1 Holzplatte aus 5 Blöcken in 5 s
  //   Erntebank: 600 s für 50 Flachsfasern = 12 s je Faser; Beet: 1.800 s je Flachspflanze (= 50 Fasern)
  //   Webstube (Entwurf): 10 Papier aus 5 Fasern in 10 s = 1 s je Papier
  //   Buchbinderei (Entwurf): 1 Buch aus 10 Papier + 5 Holzplatten in 20 s
  // Für 1 Buch arbeiten:
  //   Buchbinderei 20 s → 1
  //   Webstube: 10 Papier × 1 s = 10 s → 10/20 → 1
  //   Sägewerk: 5 Platten × 5 s = 25 s → 25/20 = 1,25 → 2
  //   Erntebank: 10 Papier = 5 Fasern × 12 s = 60 s → 3
  //   Holzfällerlager: 5 Platten × 5 Blöcke × 4,5 s = 112,5 s → 5,6 → 6
  //   Beet: 5 Fasern ÷ 50 × 1.800 s = 180 s → 9 Beete
  //   zusammen 1 + 1 + 2 + 3 + 6 = 13 Gebäude + 9 Beete (Chat 46)
  // Maschinenzeit (ohne Beet): 20 + 10 + 25 + 60 + 112,5 = 227,5 s
  // Rohstoffe: 25 Blöcke ÷ 200 = 0,125 Holzstämme × 183 = 22,875 Gold
  //            5 Fasern ÷ 50 = 0,1 Leinsamen × 320 = 32 Gold → 54,875 Gold
  assert.deepEqual([ITEMS.holzstamm.buyPrice, ITEMS.leinsamen.buyPrice], [183, 320], 'Preise der Handrechnung');
  const buch = ware(probe(), 'buch');
  const schritte = Object.fromEntries(buch.strasse.schritte.map((s) => [s.station, s.anzahl]));
  assert.deepEqual(schritte, { 'Buchbinderei: Bücher': 1, 'Webstube: Papier': 1, 'Sägewerk: Platten': 2, 'Erntebank: Flachspflanze': 3, 'Holzfällerlager: Holzstamm': 6 });
  assert.deepEqual(buch.strasse.beete.map((s) => [s.station, s.anzahl]), [['Beet: Flachspflanze', 9]]);
  assert.equal(buch.strasse.gebaeude, 13);
  assert.equal(buch.strasse.beeteAnzahl, 9);
  close(buch.machineSeconds, 227.5, 'Maschinenzeit');
  close(buch.bottleneck.seconds, 180, 'Engpass am Beet');
  close(buch.rawGold, 54.875, 'Rohstoffe');
});

test('Handrechnung Level 25: Gold 90.242, Erfahrung 27.073, Aufstieg 54 %, Baukosten, Ratsglocke nach Regel', () => {
  // Gold = Wert × Anzahl (QUEST_REWARD.goldFactor 1):
  //   50 × 96 + 10 × 1.325 = 4.800 + 13.250 = 18.050 (Kaspar)
  //   15 × 1.598 = 23.970 (Konrad); 6 × 2.602 = 15.612 (Hilde); 6 × 5.435 = 32.610 (Hilde)
  //   zusammen 90.242
  // Erfahrung je Auftrag gerundet (0,3 je Gold): 5.415 + 7.191 + 4.684 (4.683,6) + 9.783 = 27.073
  // Aufstieg: 40.000 ÷ 74.454 (Gold der Aufträge von Level 24) = 53,7 % → 54 %
  // Baukosten: Gießerei 30 Ziegel × 8 + 2 Schmelztiegel × 324 = 240 + 648 = 888
  //            Buchbinderei 2 Hobel × 101 + 1 Zeichenbrett × 355 = 202 + 355 = 557
  // Ratsglocke nach der Regel: (324 Schmelztiegel + 1.008 Kette) × 1,2 = 1.598,4 → 1.598
  assert.deepEqual([ITEMS.ziegel.price, ITEMS.schmelztiegel.price, ITEMS.hobel.price, ITEMS.zeichenbrett.price, ITEMS.kette.price], [8, 324, 101, 355, 1008], 'Preise der Handrechnung');
  const p = probe();
  const z = p.pruefung.zahlen;
  assert.equal(z.level.gold, 90242);
  assert.equal(z.level.xp, 27073);
  assert.equal(z.vorher.gold, 74454);
  assert.equal(Math.round((z.aufstieg / z.vorher.gold) * 100), 54);
  assert.deepEqual(z.gebaeude.map((g) => [g.name, g.wert, g.grenze]), [['Gießerei', 888, 960], ['Buchbinderei', 557, 960]]);
  assert.equal(ware(p, 'ratsglocke').regelWert, 1598);
});

// Künstliches Beispiel: eigene Waren, deren Zahlen nur von den Angaben hier abhängen
const SPIELZEUG = {
  level: 26,
  name: 'Probe-Spielzeug',
  waren: {
    probeerz: { name: 'Probe-Erz', rohstoff: { kaufpreis: 100 } },
    probebarren: { name: 'Probe-Barren', wert: 12 },
    probeteil: { name: 'Probe-Teil', wert: 'nach Regel' },
    probestueck: { name: 'Probe-Stück', wert: 'nach Regel' },
  },
  gebaeude: {
    probemine: { name: 'Probe-Mine', bereich: 'Eisen', baukosten: { eisenstange: 10 }, art: 'rohstoff', menge: 10, dauer: 50 },
    probewerk: { name: 'Probe-Werk', bereich: 'Eisen', baukosten: { eisenstange: 20 }, eingaenge: 2 },
  },
  quellen: { probebarren: { gebaeude: 'probemine', aus: 'probeerz' } },
  rezepte: {
    probeteil: { maschine: 'probewerk', einstellung: 'Teile', zutaten: { probebarren: 2 }, menge: 1, zeit: 4 },
    probestueck: { maschine: 'probewerk', einstellung: 'Stücke', zutaten: { probeteil: 3, probebarren: 1 }, menge: 2, zeit: 6 },
  },
  auftraege: [
    { von: 'Probe', waren: { probestueck: 10 } },
    { von: 'Probe', waren: { probeteil: 5 } },
  ],
  aufstieg: 50000,
  geschenk: null,
  flaeche: null,
};

test('Künstliches Beispiel: Werte nach Regel, Rohstoffe, Zeiten, Engpass, Straße und Level von Hand gerechnet', () => {
  // Probe-Mine: 1 Probe-Erz (100 Gold) → 10 Barren in 50 s = 5 s und 0,1 Erz je Barren
  // Probe-Teil = 2 Barren, 4 s: Wert (2 × 12) × 1,2 = 28,8 → 29
  //   Erz 0,2 = 20 Gold; Mine 2 × 5 = 10 s + Werk 4 s = 14 s; Engpass Mine 10 s
  // Probe-Stück: 2 Stück aus 3 Teilen + 1 Barren in 6 s, je Stück also 1,5 Teile + 0,5 Barren in 3 s
  //   Wert (3 × 29 + 12) × 1,2 ÷ 2 = 99 × 1,2 ÷ 2 = 59,4 → 59
  //   Erz 1,5 × 0,2 + 0,5 × 0,1 = 0,35 = 35 Gold
  //   Mine 1,5 × 10 + 0,5 × 5 = 17,5 s; Werk: Teile 1,5 × 4 = 6 s; Werk: Stücke 3 s → 26,5 s; Engpass Mine 17,5 s
  //   eine Straße: 3.600 ÷ 17,5 × 59 = 12.137,1 Gold/h
  //   Straße (letzte Maschine 3 s): Mine 17,5 ÷ 3 = 5,8 → 6, Teile 6 ÷ 3 → 2, Stücke 1 → 9 Gebäude
  // Stufen: Barren 1 (Rohstoff-Gebäude), Teil 2, Stück 3
  // Level: Gold 10 × 59 + 5 × 29 = 590 + 145 = 735; Erfahrung 177 + 44 (43,5) = 221
  //   Erz 10 × 0,35 + 5 × 0,2 = 4,5 = 450 Gold; Maschinenzeit 10 × 26,5 + 5 × 14 = 335 s
  //   Engpass Mine 10 × 17,5 + 5 × 10 = 225 s
  // Baukosten: 10 bzw. 20 Eisenstangen × 24 = 240 bzw. 480 (Grenze 960)
  assert.equal(ITEMS.eisenstange.price, 24);
  const p = entwurfAuswerten(structuredClone(SPIELZEUG), 'Spielzeug');
  const z = p.pruefung.zahlen;
  assert.deepEqual(arten(p, 'fehler'), []);
  assert.deepEqual(arten(p, 'abweichung'), []);
  assert.deepEqual(p.ergebnis.nachRegel.map((r) => [r.ware, r.wert, r.rechnung]), [
    ['probeteil', 29, '2 Probe-Barren × 12 = 24; 24 × 1,2 = 28,8 → 29'],
    ['probestueck', 59, '3 Probe-Teil × 29 + 1 Probe-Barren × 12 = 99; 99 × 1,2 ÷ 2 Stück = 59,4 → 59'],
  ]);
  const teil = ware(p, 'probeteil');
  const stueck = ware(p, 'probestueck');
  assert.deepEqual([ware(p, 'probebarren').stufe, teil.stufe, stueck.stufe], [1, 2, 3]);
  close(ware(p, 'probebarren').machineSeconds, 5, 'Barren: Maschinenzeit');
  close(teil.rawGold, 20, 'Teil: Rohstoffe');
  close(teil.machineSeconds, 14, 'Teil: Maschinenzeit');
  close(stueck.cost.raws.probeerz, 0.35, 'Stück: Erz');
  close(stueck.rawGold, 35, 'Stück: Rohstoffe');
  close(stueck.machineSeconds, 26.5, 'Stück: Maschinenzeit');
  assert.deepEqual([stueck.bottleneck.station, stueck.bottleneck.seconds], ['Probe-Mine: Probe-Erz', 17.5]);
  close(stueck.goldProStunde, (3600 / 17.5) * 59, 'Gold/h');
  assert.deepEqual(stueck.strasse.schritte.map((s) => [s.station, s.anzahl]), [['Probe-Mine: Probe-Erz', 6], ['Probe-Werk: Teile', 2], ['Probe-Werk: Stücke', 1]]);
  assert.equal(stueck.strasse.gebaeude, 9);
  assert.equal(z.level.gold, 735);
  assert.equal(z.level.xp, 221);
  close(z.level.rawGold, 450, 'Level: Rohstoffe');
  close(z.level.machineSeconds, 335, 'Level: Maschinenzeit');
  close(z.level.bottleneck.seconds, 225, 'Level: Engpass');
  assert.deepEqual(z.gebaeude.map((g) => [g.name, g.wert, g.grenze]), [['Probe-Mine', 240, 960], ['Probe-Werk', 480, 960]]);
  assert.deepEqual(z.plaetze, [{ name: 'Probe-Werk', belegt: 2, frei: 2 }]);
  for (const tier of [1, 2, 3]) assert.equal(z.raute.nachher[tier] - z.raute.vorher[tier], 1, `Stufe ${tier}: eine Ware mehr`);
});

// ---------- 2. Level-25-Probe ----------

test('Level-25-Probe: Stand bis Level 24 hat 86 Waren und nichts aus Level 25', () => {
  const d = standBis(24);
  assert.equal(d.MAX_LEVEL, 24);
  assert.equal(d.LEVELS[25], undefined);
  assert.equal(Object.keys(d.ITEMS).filter((t) => !d.ITEMS[t].raw).length, 86);
  for (const id of ['papier', 'buch', 'ratsglocke', 'kettenbuch', 'rathausuhr', 'stadtchronik']) assert.equal(d.ITEMS[id], undefined, id);
  for (const id of ['giesserei', 'buchbinderei']) assert.equal(d.BUILDINGS[id], undefined, id);
  assert.deepEqual(d.BUILDINGS.webstube.production.recipes, ['verband', 'zwirn']);
  assert.deepEqual(d.BUILDINGS.meisterwerkstatt.production.recipes, ['taschenuhr', 'halsuhr']);
  assert.equal(d.LAND_MORE.at(-1).level, 24);
});

test('Level-25-Probe: Zahlen wie in Chat 46 und ZAHLEN.md, kein ❌ und kein ⚠️', () => {
  const p = probe();
  const z = p.pruefung.zahlen;
  assert.equal(p.probe, true);
  assert.deepEqual(p.pruefung.meldungen, []);
  assert.equal(Math.round(z.level.machineSeconds / 360) / 10, 18.3, 'Maschinenzeit 18,3 h');
  assert.equal(Math.round(z.level.bottleneck.seconds / 360) / 10, 3.9, 'Engpass 3,9 h');
  assert.equal(z.level.bottleneck.station, 'Beet: Flachspflanze');
  assert.equal(Math.round(z.level.rawGold), 40139);
  const raws = Object.fromEntries(Object.entries(z.level.cost.raws).map(([k, n]) => [k, Math.round(n * 10) / 10]));
  assert.deepEqual(raws, { holzstamm: 13.8, felsbrocken: 6.4, eisenerz: 10.6, leinsamen: 7.8, sand: 1.8, tonerde: 5.3, stahlerz: 9.3 });
  assert.equal(Math.round(z.level.plants * 10) / 10, 7.8);
  assert.deepEqual(
    z.waren.map((w) => [w.name, w.wert, w.regelWert, w.stufe, w.level]),
    [['Papier', 5, 5, 2, 25], ['Buch', 96, 96, 3, 25], ['Ratsglocke', 1598, 1598, 4, 25], ['Kettenbuch', 1325, 1325, 4, 25], ['Rathausuhr', 2602, 2602, 6, 25], ['Stadtchronik', 5435, 5435, 9, 25]],
  );
  // Raute aus Chat 46: 1:13 · 2:20 · 3:23 · 4:13 · 5:11 · 6:8 · 7:2 · 8:1 · 9:1 – 92 Waren
  assert.deepEqual(z.raute.nachher, { 1: 13, 2: 20, 3: 23, 4: 13, 5: 11, 6: 8, 7: 2, 8: 1, 9: 1 });
  // Straßen aus Chat 46
  const strasse = Object.fromEntries(z.waren.map((w) => [w.name, [w.strasse.gebaeude, w.strasse.beeteAnzahl]]));
  assert.deepEqual(strasse, { Papier: [7, 18], Buch: [13, 9], Ratsglocke: [19, 0], Kettenbuch: [26, 6], Rathausuhr: [48, 0], Stadtchronik: [48, 6] });
  const anzahl = (w, station) => ware(p, w).strasse.schritte.filter((s) => s.station === station).reduce((a, s) => a + s.anzahl, 0);
  assert.deepEqual([anzahl('ratsglocke', 'Lehmgrube: Tonerde'), anzahl('ratsglocke', 'Schmelzhütte: Stahlerz'), anzahl('ratsglocke', 'Schmelzhütte: Eisenerz')], [4, 4, 2]);
  assert.equal(ware(p, 'stadtchronik').strasse.schritte.filter((s) => s.station.startsWith('Buchbinderei')).length, 3, 'Stadtchronik: 3 Buchbindereien');
  assert.deepEqual([anzahl('stadtchronik', 'Schmelzhütte: Eisenerz'), anzahl('stadtchronik', 'Schmelzhütte: Stahlerz')], [10, 3]);
  // freie Einstellungen danach (Entwurf, GEBAEUDE.md)
  assert.deepEqual(Object.fromEntries(z.plaetze.map((x) => [x.name, x.frei])), { Gießerei: 3, Buchbinderei: 1, Webstube: 1, Meisterwerkstatt: 1 });
  // alte Waren mit neuen Abnehmern: Kette vorher nur Halsuhr, Landkarte und Schmelztiegel vorher nichts
  const kette = z.abnehmer.find((a) => a.ware === 'kette');
  assert.deepEqual([kette.vorher, kette.dazu], [['Halsuhr'], ['Ratsglocke', 'Kettenbuch']]);
  assert.deepEqual(z.abnehmer.find((a) => a.ware === 'landkarte').vorher, []);
  // Fläche: 22 + 2 × 4 × 10 = 102, 14 + 80 = 94
  assert.deepEqual(z.flaeche.nachher, [102, 94]);
  assert.deepEqual(z.flaeche.vorher, [94, 86]);
  close(z.flaeche.kamera.noetig, kameraGrenze().zoom * 102, 'Kamera');
  // Regeln, die greifen, passen
  assert.deepEqual(p.pruefung.regelOk, ['einstellungen', 'eingaenge', 'wert', 'baukosten', 'auftraege', 'aufstieg', 'geschenk', 'katalog', 'meilenstein']);
});

test('Level-25-Probe „nach Regel“: alle sechs Werte ergeben die angenommenen Werte, mit Rechnung und Regel', () => {
  const p = probe((e) => {
    for (const w of Object.values(e.waren)) w.wert = 'nach Regel';
  });
  assert.deepEqual(p.pruefung.meldungen, []);
  assert.deepEqual(p.ergebnis.nachRegel.map((r) => [r.ware, r.wert]), [['papier', 5], ['buch', 96], ['ratsglocke', 1598], ['kettenbuch', 1325], ['rathausuhr', 2602], ['stadtchronik', 5435]]);
  const buch = p.ergebnis.nachRegel.find((r) => r.ware === 'buch');
  assert.equal(buch.rechnung, '10 Papier × 5 + 5 Holzplatten × 6 = 80; 80 × 1,2 = 96 → 96');
  assert.match(buch.regel, /Zutaten \+ 20 %/);
  assert.match(p.bericht, /\*\*Nach Regel berechnet\*\*/);
  assert.match(p.bericht, /\| Buch \| 96 \| 10 Papier × 5 \+ 5 Holzplatten × 6 = 80; 80 × 1,2 = 96 → 96 \| Wert = Wert der Zutaten \+ 20 %/);
});

test('Fehlende Werte werden nie ergänzt: ohne Angabe bleibt es leer, „nach Regel“ nur, wenn es dasteht', () => {
  const p = probe((e) => {
    delete e.waren.buch.wert;
    delete e.rezepte.kettenbuch.menge;
  });
  const d = p.ergebnis.daten;
  assert.equal(d.ITEMS.buch.price, undefined, 'kein Wert für Buch');
  assert.equal(d.RECIPES.kettenbuch.amount, undefined, 'keine Menge für Kettenbuch');
  assert.deepEqual(p.ergebnis.nachRegel, []);
  const fehler = arten(p, 'fehler').map((m) => m.text);
  assert.ok(fehler.includes('Buch: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).'), fehler.join(' | '));
  assert.ok(fehler.includes('Kettenbuch: Menge (wie viele Stück herauskommen) fehlt.'), fehler.join(' | '));
  assert.equal(p.pruefung.zahlen.level.gold, null, 'Gold der Aufträge nicht gerechnet');
  assert.equal(ware(p, 'kettenbuch').berechenbar, false);
});

// ---------- 3. Die sieben Fehlerproben ----------

test('Fehlerprobe 1: Ratsglocke mit Wert 1.700 → ⚠️ 6,4 % über der Regel (1.598)', () => {
  const p = probe((e) => (e.waren.ratsglocke.wert = 1700));
  assert.deepEqual(arten(p, 'fehler'), []);
  const w = arten(p, 'abweichung').filter((m) => m.regel === 'wert');
  assert.match(w[0].text, /^Ratsglocke: Wert 1\.700, nach der Regel wären es 1\.598 \(\+6,4 %\)/);
  // Folge: Die Rathausuhr (aus Ratsglocke + Räderuhr) passt mit der teureren Glocke nicht mehr zur Regel
  assert.match(w[1].text, /^Rathausuhr: Wert 2\.602, nach der Regel wären es 2\.724/);
  assert.equal(w.length, 2);
});

test('Fehlerprobe 2: Gießerei mit 5 Einstellungen → ❌', () => {
  const p = probe((e) => {
    for (const i of [1, 2, 3, 4]) {
      e.waren[`glocke${i}`] = { name: `Glocke ${i}`, wert: 'nach Regel' };
      e.rezepte[`glocke${i}`] = { maschine: 'giesserei', zutaten: { kette: 1 }, menge: 1, zeit: 10 };
      e.auftraege[1].waren[`glocke${i}`] = 1;
    }
  });
  assert.deepEqual(arten(p, 'fehler').map((m) => [m.regel, m.text]), [['einstellungen', 'Gießerei: 5 Einstellungen – höchstens 4.']]);
  assert.match(p.bericht, /\| höchstens 4 Einstellungen je Maschine \| .* \| ❌ Gießerei: 5 Einstellungen/);
});

test('Fehlerprobe 3: Auftrag verlangt eine Ware, die es nicht gibt → ❌, Gold des Levels nicht gerechnet', () => {
  const p = probe((e) => (e.auftraege[1].waren.glocke = 3));
  assert.deepEqual(arten(p, 'fehler').map((m) => m.text), ['Auftrag 2: Die Ware „glocke“ gibt es nicht.']);
  assert.equal(p.pruefung.zahlen.level.gold, null);
});

test('Fehlerprobe 4: Buchbinderei kostet 4 Hobel + 2 Zeichenbretter → ⚠️ 1.114 über 960', () => {
  // 2 × 557 (Handrechnung oben) = 1.114
  const p = probe((e) => (e.gebaeude.buchbinderei.baukosten = { hobel: 4, zeichenbrett: 2 }));
  assert.deepEqual(arten(p, 'fehler'), []);
  assert.deepEqual(arten(p, 'abweichung').map((m) => [m.regel, m.text]), [['baukosten', 'Buchbinderei: Baukosten 1.114 Gold an Waren – höchstens 960.']]);
});

test('Fehlerprobe 5: Rezept ohne Zeit → ❌, die Maschinenzeit bleibt leer', () => {
  const p = probe((e) => delete e.rezepte.buch.zeit);
  assert.deepEqual(arten(p, 'fehler').map((m) => m.text), ['Buch: Zeit fehlt.']);
  const z = p.pruefung.zahlen;
  assert.deepEqual(z.level.offen, ['buch', 'kettenbuch', 'stadtchronik']);
  assert.equal(z.level.machineSeconds, undefined);
  for (const id of ['buch', 'kettenbuch', 'stadtchronik']) assert.equal(ware(p, id).machineSeconds, undefined, id);
  assert.equal(ware(p, 'ratsglocke').machineSeconds, 925, 'Ratsglocke braucht kein Buch und bleibt berechenbar');
  assert.match(p.bericht, /\| Maschinenzeit \| 18,5 h \| nicht berechenbar \|/);
});

test('Fehlerprobe 6: Buch braucht Kettenbuch → ❌ Kreislauf', () => {
  const p = probe((e) => (e.rezepte.buch.zutaten = { papier: 10, kettenbuch: 1 }));
  assert.deepEqual(arten(p, 'fehler').map((m) => m.text), ['Buch → Kettenbuch → Buch: Die Ware braucht über Umwege sich selbst.']);
  assert.deepEqual(arten(p, 'abweichung'), []);
  assert.deepEqual(p.pruefung.zahlen.ohneStufe, ['buch', 'kettenbuch', 'stadtchronik']);
});

test('Fehlerprobe 7: neue Ware ohne Verwendung → 🔗', () => {
  const p = probe((e) => {
    e.waren.siegel = { name: 'Siegel', wert: 'nach Regel' };
    e.rezepte.siegel = { maschine: 'giesserei', zutaten: { kette: 1 }, menge: 1, zeit: 20 };
  });
  assert.deepEqual(arten(p, 'fehler'), []);
  assert.deepEqual(arten(p, 'abweichung'), []);
  assert.deepEqual(arten(p, 'abhaengigkeit').map((m) => m.text), ['Siegel wird nirgends gebraucht – weder als Zutat noch als Baukosten noch in einem Auftrag (nur für die Theke).']);
});

// ---------- 4. Echte Daten unverändert ----------

function dateienPruefsummen() {
  const sums = {};
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      if (name === '.git' || name === 'node_modules') continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else sums[path.slice(ROOT.length)] = createHash('sha256').update(readFileSync(path)).digest('hex');
    }
  };
  walk(ROOT);
  return sums;
}

test('Echte Datentabellen bleiben im Speicher unverändert, auch nach Entwürfen mit Fehlern und Änderungen', () => {
  const vorher = structuredClone({ ...ECHTE_DATEN, BUILD_TABS, BUILD_ALWAYS });
  probe();
  probe((e) => (e.aenderungen = { rezepte: { verband: { zeit: 12 } }, waren: { kette: { wert: 1100 } }, gebaeude: { webstube: { baukosten: { holzplatte: 5 } } } }));
  probe((e) => (e.rezepte.buch.zutaten = { papier: 10, kettenbuch: 1 }));
  entwurfAuswerten(structuredClone(SPIELZEUG), 'Spielzeug');
  assert.deepEqual({ ...ECHTE_DATEN, BUILD_TABS, BUILD_ALWAYS }, vorher);
});

const BERICHT = join(ENTWURF_ORDNER, 'level25-probe-bericht.md');

test('Der Probe-Bericht im Projekt passt zum Werkzeug (sonst: node tools/entwurf.mjs entwuerfe/level25-probe.mjs)', () => {
  assert.equal(readFileSync(BERICHT, 'utf8'), probe().bericht);
});

test('Aufruf node tools/entwurf.mjs: schreibt nur den Bericht nach entwuerfe/, keine andere Datei ändert sich', () => {
  const gespeichert = readFileSync(BERICHT);
  const vorher = dateienPruefsummen();
  try {
    const ausgabe = execFileSync(process.execPath, ['tools/entwurf.mjs', 'entwuerfe/level25-probe.mjs'], { cwd: ROOT, encoding: 'utf8' });
    assert.match(ausgabe, /entwuerfe\/level25-probe-bericht\.md geschrieben: ❌ 0 · ⚠️ 0 · 🔗 0/);
    assert.deepEqual(dateienPruefsummen(), vorher, 'keine Datei neu oder geändert (der Bericht im Projekt war schon aktuell)');
  } finally {
    writeFileSync(BERICHT, gespeichert); // der Test lässt den gespeicherten Bericht, wie er war
  }
  assert.equal(berichtPfad('/irgendwo/level26-test.mjs'), join(ENTWURF_ORDNER, 'level26-test-bericht.md'));
});

// ---------- 5. Wie das Spiel ----------

test('Das Werkzeug rechnet Level der Waren und Rezepte, Belohnungen und Erfahrung wie das Spiel', () => {
  const r = rechner(ECHTE_DATEN);
  for (const type of Object.keys(ECHTE_DATEN.ITEMS)) assert.equal(r.itemLevel(type), itemLevel(type), type);
  for (const key of Object.keys(ECHTE_DATEN.RECIPES)) assert.equal(r.recipeLevel(key), recipeLevel(key), key);
  for (const [level, def] of Object.entries(ECHTE_DATEN.LEVELS)) {
    assert.equal(r.xpOfLevel(Number(level)), xpOfLevel(Number(level)), `Level ${level}`);
    for (const quest of def.quests) assert.deepEqual(r.questReward(quest), questReward(quest), `Level ${level}`);
  }
});

test('Die Kamera-Grenze wird aus src/view3d/camera3d.js gelesen', () => {
  const { max, zoom } = kameraGrenze();
  assert.ok(max > 0 && zoom > 0);
});
