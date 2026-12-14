// v0.65.0: Techbaum des Magiers „✨ Zauberturm“ (Entwurf v0.63.1/v0.63.2,
// Tobias, Chat 34/35): ab Level 20 ein Knopf statt eines Gebäudes, vier
// Elemente (Holz mit dem Ofen, Stein, Eisen, Pflanzen), bezahlt mit Waren,
// je Stufe ein Platz mehr Vorrat (3 → 4 → 5 → 6); die Pflanzen bekommen
// Zauberbeete, die nach dem Wachsen wie eine Erntebank arbeiten („So kann man
// Platz sparen“), ab Stufe 2 mit 2, ab Stufe 3 mit 3 Samen. Kein Schimmer.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { copyArea } from '../src/core/area.js';
import { applyBeltPath, buildBeltPath, extendTrace } from '../src/core/belts.js';
import { placeBuilding, removeBuilding } from '../src/core/buildings.js';
import { BUILDINGS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { MAGIC_ELEMENTS, MAGIC_LEVEL } from '../src/core/data/magic.js';
import { buildingPorts } from '../src/core/geometry.js';
import { fitWorldToLevel } from '../src/core/land.js';
import { itemLevel } from '../src/core/levels.js';
import { createMagicState, elementOfBuilding, enchant, isMagicOpen, magicPlan, magicStage } from '../src/core/magic.js';
import { refillSource, sowPlan, sowSeed } from '../src/core/market.js';
import {
  buildingContents,
  buildingStatus,
  harvest,
  isMagicBed,
  loadInput,
  losesWorkOnRemove,
  outputConnected,
  plantSeed,
  seedCapacity,
  seedRoom,
  sourceCapacity,
  sourceCount,
} from '../src/core/production.js';
import { SAVE_VERSION, deserializeGame, isValidState, serializeGame } from '../src/core/save.js';
import { storageCount } from '../src/core/shop.js';
import { simulate } from '../src/core/sim.js';
import { createNewGame } from '../src/core/state.js';

function levelGame(level = 20, storage = {}) {
  const state = createNewGame(20);
  state.buildings = [];
  state.belts = {};
  state.storage = { ...storage };
  state.shopLevel = level;
  state.gold = 100000;
  state.tutorial = null;
  fitWorldToLevel(state);
  state.plot = { ...state.world };
  return state;
}

function drag(state, points) {
  let trace = [];
  for (const [x, y] of points) trace = extendTrace(trace, { x, y });
  applyBeltPath(state, buildBeltPath(state, trace));
}

const worth = (items) => Object.entries(items).reduce((sum, [t, n]) => sum + ITEMS[t].price * n, 0);
const allCosts = () => {
  const all = {};
  for (const e of MAGIC_ELEMENTS) for (const s of e.stages) for (const [t, n] of Object.entries(s.cost)) all[t] = (all[t] ?? 0) + n;
  return all;
};

// Verzaubert ein Element bis zur Stufe (Waren werden dafür ins Laden-Lager gelegt)
function enchantTo(state, id, stage) {
  while (magicStage(state, id) < stage) {
    const plan = magicPlan(state, id);
    for (const [t, n] of Object.entries(plan.cost)) state.storage[t] = (state.storage[t] ?? 0) + n;
    assert.equal(enchant(state, id).result, 'ok');
  }
}

// Ein Beet mit Ausgang nach Osten, dahinter 3 Bänder und ein Versandportal
function bedLine(state, x = 4, y = 4, { belt = true } = {}) {
  const bed = placeBuilding(state, 'beet', x, y, 0);
  if (belt) {
    drag(state, [
      [x + 2, y],
      [x + 4, y],
    ]);
    placeBuilding(state, 'versandportal', x + 5, y, 0);
  }
  return bed;
}

// ---------- Datentabelle ----------

test('Datentabelle: ab Level 20, vier Elemente – Holz (mit dem Ofen), Stein (seit v0.68.0 mit der Lehmgrube), Eisen, Pflanzen (Beet und Erntebank), je 3 Stufen', () => {
  assert.equal(MAGIC_LEVEL, 20);
  assert.deepEqual(
    MAGIC_ELEMENTS.map((e) => [e.id, e.buildings]),
    [
      ['holz', ['holzfaeller', 'kohlenmeiler']],
      ['stein', ['steinbruch', 'lehmgrube']],
      ['eisen', ['schmelzhuette']],
      ['pflanzen', ['beet', 'flachsbreche']],
    ],
  );
  assert.equal(BUILDINGS.kohlenmeiler.name, 'Ofen', 'Tobias: „Der Ofen gehört zum Holz“');
  assert.equal(elementOfBuilding('kohlenmeiler'), 'holz');
  assert.equal(elementOfBuilding('saegewerk'), null, 'Maschinen werden (noch) nicht verzaubert');
  for (const e of MAGIC_ELEMENTS) {
    assert.equal(e.stages.length, 3, e.id);
    for (const type of e.buildings) assert.ok(BUILDINGS[type], type);
    for (const s of e.stages) for (const t of Object.keys(s.cost)) assert.ok(ITEMS[t] && !ITEMS[t].raw, `${t} ist eine Ware`);
  }
});

test('Kosten wie im Entwurf (Tobias: „Die waren passen erstmal“): je Element etwa 41.000 Warenwert, Stufe 3 mit späten Waren (ab Level 17)', () => {
  const holz = MAGIC_ELEMENTS.find((e) => e.id === 'holz');
  assert.deepEqual(
    holz.stages.map((s) => s.cost),
    [{ verstaerkteholzplatte: 10, raederwerk: 20 }, { moerser: 150, verstaerkteholzplatte: 25 }, { standuhr: 10, spieluhr: 30 }],
  );
  const perStage = MAGIC_ELEMENTS.map((e) => e.stages.map((s) => worth(s.cost)));
  assert.deepEqual(perStage, [
    [4320, 11850, 25030],
    [4680, 11520, 25360],
    [4320, 12020, 24623],
    [5000, 11400, 25146],
  ]);
  for (const row of perStage) {
    const sum = row.reduce((a, b) => a + b, 0);
    assert.ok(sum > 40000 && sum < 42000, `${sum}`);
  }
  for (const e of MAGIC_ELEMENTS) assert.ok(Object.keys(e.stages[2].cost).some((t) => itemLevel(t) >= 17), `${e.id}: Stufe 3 braucht späte Waren`);
  assert.equal(worth(allCosts()), 165269);
});

// ---------- Verzaubern ----------

test('Neues Spiel: nichts verzaubert; den Zauberturm gibt es erst ab Level 20', () => {
  const state = createNewGame(1);
  assert.deepEqual(state.magic, { holz: 0, stein: 0, eisen: 0, pflanzen: 0 });
  assert.deepEqual(createMagicState(), state.magic);
  assert.equal(isMagicOpen(levelGame(19)), false);
  assert.equal(isMagicOpen(levelGame(20)), true);
  const l19 = levelGame(19, { verstaerkteholzplatte: 10, raederwerk: 20 });
  assert.equal(magicPlan(l19, 'holz').result, 'locked');
  assert.equal(enchant(l19, 'holz').result, 'locked');
  assert.equal(storageCount(l19, 'raederwerk'), 20, 'nichts bezahlt');
});

test('Verzaubern nimmt die Waren aus dem Laden-Lager; fehlt etwas, sagt der Plan, was – und es passiert nichts', () => {
  const state = levelGame(20, { verstaerkteholzplatte: 8, raederwerk: 25 });
  const plan = magicPlan(state, 'holz');
  assert.equal(plan.result, 'missing');
  assert.deepEqual(plan.missing, { verstaerkteholzplatte: 2 });
  assert.equal(enchant(state, 'holz').result, 'missing');
  assert.equal(magicStage(state, 'holz'), 0);
  state.storage.verstaerkteholzplatte = 10;
  const done = enchant(state, 'holz');
  assert.deepEqual([done.result, done.stage, done.next.text], ['ok', 1, 'Vorrat 4']);
  assert.deepEqual(state.storage, { raederwerk: 5 }, 'genau die Kosten sind weg');
  assert.equal(magicStage(state, 'holz'), 1);
  assert.equal(magicStage(state, 'stein'), 0, 'die anderen Elemente bleiben');
  assert.equal(magicPlan(state, 'holz').next.text, 'Vorrat 5');
  enchantTo(state, 'holz', 3);
  assert.equal(magicPlan(state, 'holz').result, 'max');
  assert.equal(enchant(state, 'holz').result, 'max');
});

// ---------- Mehr Vorrat ----------

test('Holz: alle Holzfällerlager und Öfen fassen 4 / 5 / 6 Rohstoffe – auch die, die man später baut; der Steinbruch bleibt bei 3', () => {
  const state = levelGame(20);
  const hf = placeBuilding(state, 'holzfaeller', 2, 2, 0);
  const ofen = placeBuilding(state, 'kohlenmeiler', 6, 2, 0);
  const stein = placeBuilding(state, 'steinbruch', 10, 2, 0);
  assert.deepEqual([hf, ofen, stein].map(sourceCapacity), [3, 3, 3]);
  enchantTo(state, 'holz', 1);
  assert.deepEqual([hf, ofen, stein].map(sourceCapacity), [4, 4, 3]);
  assert.equal(hf.magic, 1);
  assert.equal(stein.magic, undefined);
  enchantTo(state, 'holz', 3);
  const later = placeBuilding(state, 'holzfaeller', 14, 2, 0);
  assert.deepEqual([hf, ofen, later].map(sourceCapacity), [6, 6, 6]);
  state.storage.holzstamm = 10;
  for (let i = 0; i < 10; i++) loadInput(state, hf, 'holzstamm');
  assert.equal(sourceCount(hf), 6, '6 Holzstämme passen hinein');
  assert.equal(storageCount(state, 'holzstamm'), 4);
});

test('„⏫ Auffüllen“ füllt bis zum größeren Vorrat; mit 6 statt 3 Stämmen läuft das Holzfällerlager 90 statt 45 Minuten', () => {
  const state = levelGame(20);
  enchantTo(state, 'holz', 3);
  const hf = placeBuilding(state, 'holzfaeller', 2, 2, 0);
  state.gold = 10000;
  const plan = refillSource(state, hf);
  assert.equal(plan.room, 6);
  assert.equal(sourceCount(hf), 6);
  drag(state, [
    [4, 2],
    [6, 2],
  ]);
  placeBuilding(state, 'versandportal', 7, 2, 0);
  state.storageUpgrades = 14; // genug Platz im Laden-Lager
  simulate(state, 89 * 60);
  assert.ok(sourceCount(hf) >= 1, 'nach 89 Minuten arbeitet es noch');
  simulate(state, 2 * 60);
  assert.equal(sourceCount(hf), 0, 'nach 91 Minuten ist es leer');
});

test('Stein und Eisen verzaubern ihre Gebäude; die Erntebank wächst mit den Pflanzen (4 / 5 / 6)', () => {
  const state = levelGame(20);
  const stein = placeBuilding(state, 'steinbruch', 2, 2, 0);
  const eisen = placeBuilding(state, 'schmelzhuette', 6, 2, 0);
  const bank = placeBuilding(state, 'flachsbreche', 10, 2, 0);
  enchantTo(state, 'stein', 2);
  enchantTo(state, 'eisen', 1);
  enchantTo(state, 'pflanzen', 3);
  assert.deepEqual([stein, eisen, bank].map(sourceCapacity), [5, 4, 6]);
});

// ---------- Zauberbeet ----------

test('Vor dem Zauber hat das Beet keinen Anschluss; ab Pflanzen-Stufe 1 ist es ein Zauberbeet mit Ausgang (wie die Erntebank, rechts oben)', () => {
  const state = levelGame(20);
  const bed = placeBuilding(state, 'beet', 4, 4, 0);
  assert.deepEqual(buildingPorts(bed), []);
  assert.equal(isMagicBed(bed), false);
  enchantTo(state, 'pflanzen', 1);
  assert.equal(isMagicBed(bed), true);
  assert.deepEqual(buildingPorts(bed), [{ kind: 'out', side: 'E', tile: { x: 5, y: 4 }, outside: { x: 6, y: 4 } }]);
  assert.deepEqual(BUILDINGS.beet.magicPorts, BUILDINGS.flachsbreche.ports);
  assert.equal(seedCapacity(bed), 1, 'auf Stufe 1 noch ein Samen');
  const turned = placeBuilding(state, 'beet', 10, 4, 1);
  assert.equal(buildingPorts(turned)[0].side, 'S', 'gedreht zeigt der Ausgang mit');
});

test('Zauberbeet mit Band: die reife Pflanze wird selbst geerntet und in 10 Minuten zu 50 Flachsfasern, die übers Band ins Laden-Lager laufen', () => {
  const state = levelGame(20);
  enchantTo(state, 'pflanzen', 1);
  const bed = bedLine(state);
  assert.equal(outputConnected(state, bed), true);
  assert.equal(plantSeed(bed, 'leinsamen'), true);
  simulate(state, 1799);
  assert.equal(bed.prod.crop, 'leinsamen', 'wächst noch');
  simulate(state, 2);
  assert.equal(bed.prod.crop, null, 'geerntet');
  assert.equal(bed.prod.making, 'flachsfaser');
  assert.match(buildingStatus(state, bed).text, /^Macht Flachsfasern: noch \d+ von 50\.$/);
  assert.equal(state.produced.flachspflanze, 1, 'die Pflanze zählt als hergestellt');
  simulate(state, 605);
  assert.equal(bed.prod.making, null);
  assert.equal(storageCount(state, 'flachsfaser'), 50);
  assert.equal(state.produced.flachsfaser, 50);
  assert.equal(buildingStatus(state, bed).text, 'Leer – Samen säen.');
});

test('Zauberbeet ohne Band: die reife Pflanze wartet aufs Ernten von Hand (wie bisher); kommt ein Band dazu, geht es los', () => {
  const state = levelGame(20);
  enchantTo(state, 'pflanzen', 1);
  const bed = bedLine(state, 4, 4, { belt: false });
  plantSeed(bed, 'ringelblumensamen');
  simulate(state, 1900);
  assert.equal(bed.prod.making, null);
  assert.equal(bed.prod.crop, 'ringelblumensamen');
  assert.match(buildingStatus(state, bed).text, /von Hand ernten oder ein Band an den orangen Pfeil legen/);
  const byHand = structuredClone(state);
  assert.equal(harvest(byHand, byHand.buildings[0]), 'ok');
  assert.equal(storageCount(byHand, 'ringelblume'), 1);
  drag(state, [
    [6, 4],
    [8, 4],
  ]);
  placeBuilding(state, 'versandportal', 9, 4, 0);
  simulate(state, 1);
  assert.equal(bed.prod.making, 'ringelbluete');
});

test('Zauberbeet direkt an einer Maschine (ohne Band): die Kräuterstube nimmt die Blüten am Eingang', () => {
  const state = levelGame(20);
  enchantTo(state, 'pflanzen', 1);
  const bed = placeBuilding(state, 'beet', 4, 4, 0);
  // Ausgang (6, 4) ist ein Eingangsfeld der Kräuterstube, wenn sie passend steht
  const stube = BUILDINGS.kraeuterstube;
  const port = stube.ports.find((p) => p.kind === 'in' && p.side === 'W');
  assert.ok(port, 'die Kräuterstube hat einen Eingang nach Westen');
  placeBuilding(state, 'kraeuterstube', 6 - port.x, 4 - port.y, 0);
  assert.equal(outputConnected(state, bed), true);
});

test('Ab Pflanzen-Stufe 2 fasst das Zauberbeet 2 Samen, ab Stufe 3 drei – nach der Ernte sät es den nächsten selbst', () => {
  const state = levelGame(20, { leinsamen: 5, kamillensamen: 5 });
  enchantTo(state, 'pflanzen', 2);
  const bed = bedLine(state);
  assert.equal(seedCapacity(bed), 2);
  assert.equal(sowSeed(state, bed, 'leinsamen').result, 'ok');
  assert.equal(seedRoom(bed), 1);
  assert.equal(sowPlan(state, bed, 'kamillensamen').result, 'ok', 'der zweite kommt in den Vorrat');
  sowSeed(state, bed, 'kamillensamen');
  assert.deepEqual([bed.prod.crop, bed.prod.queue], ['leinsamen', ['kamillensamen']]);
  assert.equal(sowPlan(state, bed, 'leinsamen').result, 'busy', 'voll');
  simulate(state, 1801);
  assert.deepEqual([bed.prod.making, bed.prod.crop, bed.prod.queue], ['flachsfaser', 'kamillensamen', []]);
  assert.equal(bed.prod.timer < 2, true, 'die Kamille wächst gleich los');
  enchantTo(state, 'pflanzen', 3);
  assert.equal(seedCapacity(bed), 3);
  assert.equal(seedRoom(bed), 2);
});

test('Von Hand ernten sät im Zauberbeet auch den nächsten Samen aus dem Vorrat', () => {
  const state = levelGame(20);
  enchantTo(state, 'pflanzen', 2);
  const bed = bedLine(state, 4, 4, { belt: false });
  plantSeed(bed, 'leinsamen');
  plantSeed(bed, 'farnsporen');
  simulate(state, 1801);
  assert.equal(harvest(state, bed), 'ok');
  assert.deepEqual([bed.prod.crop, bed.prod.queue, bed.prod.timer], ['farnsporen', [], 0]);
});

test('Abreißen: Samen im Vorrat und die wartende Ware kommen zurück, eine angefangene Pflanze geht verloren', () => {
  const state = levelGame(20);
  enchantTo(state, 'pflanzen', 2);
  const bed = bedLine(state);
  plantSeed(bed, 'leinsamen');
  plantSeed(bed, 'ringelblumensamen');
  simulate(state, 1801);
  assert.equal(losesWorkOnRemove(bed), true);
  bed.prod.out = { type: 'flachsfaser', count: 1 };
  assert.deepEqual(buildingContents(bed), { flachsfaser: 1 }, 'die Ringelblume wächst schon (geht verloren), die Fasern in Arbeit auch');
  const fresh = levelGame(20);
  enchantTo(fresh, 'pflanzen', 3);
  const bed2 = placeBuilding(fresh, 'beet', 4, 4, 0);
  plantSeed(bed2, 'leinsamen');
  plantSeed(bed2, 'kamillensamen');
  plantSeed(bed2, 'kamillensamen');
  assert.deepEqual(buildingContents(bed2), { leinsamen: 1, kamillensamen: 2 });
  assert.ok(removeBuilding(fresh, bed2.id));
  assert.equal(storageCount(fresh, 'kamillensamen'), 2);
});

test('Kopieren: Die Kopie eines Zauberbeets ist auch verzaubert (leer, mit Ausgang)', () => {
  const state = levelGame(20, { holzplatte: 50, steinplatte: 50 });
  enchantTo(state, 'pflanzen', 1);
  const bed = placeBuilding(state, 'beet', 4, 4, 0);
  plantSeed(bed, 'leinsamen');
  const done = copyArea(state, { buildings: [bed.id], belts: [] }, 4, 10);
  assert.equal(done.result, 'ok');
  const copy = state.buildings.find((b) => b.id === done.sel.buildings[0]);
  assert.equal(copy.magic, 1);
  assert.equal(copy.prod.crop, null);
  assert.equal(buildingPorts(copy).length, 1);
});

// ---------- Spielstand ----------

test(`Spielstand-Format ${SAVE_VERSION}: Stufen je Element, Vorrat über 3, Zauberbeet mit Samen und Arbeit bleiben erhalten`, () => {
  assert.ok(SAVE_VERSION >= 22); // v0.71.0: Format 23 (Geschichte neu erzählt, nichts umzuwandeln)
  const state = levelGame(20, { holzstamm: 10 });
  enchantTo(state, 'holz', 2);
  enchantTo(state, 'pflanzen', 2);
  const hf = placeBuilding(state, 'holzfaeller', 12, 2, 0);
  for (let i = 0; i < 5; i++) loadInput(state, hf, 'holzstamm');
  const bed = bedLine(state);
  plantSeed(bed, 'leinsamen');
  plantSeed(bed, 'leinsamen');
  simulate(state, 1810);
  const loaded = deserializeGame(serializeGame(state));
  assert.ok(loaded);
  assert.deepEqual(loaded.state.magic, { holz: 2, stein: 0, eisen: 0, pflanzen: 2 });
  const hf2 = loaded.state.buildings.find((b) => b.id === hf.id);
  assert.equal(sourceCount(hf2), 5);
  assert.equal(sourceCapacity(hf2), 5);
  const bed2 = loaded.state.buildings.find((b) => b.id === bed.id);
  assert.equal(bed2.magic, 2);
  assert.equal(bed2.prod.making, 'flachsfaser');
  assert.equal(bed2.prod.crop, 'leinsamen');
});

test('Spielstand prüfen: Stufe über 3, unbekannte Elemente, zu viel Vorrat oder zu viele Samen sind ungültig; die Stufe am Gebäude wird beim Laden neu eingetragen', () => {
  const state = levelGame(20, { holzstamm: 10 });
  enchantTo(state, 'holz', 1);
  const hf = placeBuilding(state, 'holzfaeller', 12, 2, 0);
  for (let i = 0; i < 4; i++) loadInput(state, hf, 'holzstamm');
  assert.equal(isValidState(state), true);
  const bad = (change) => {
    const copy = structuredClone(state);
    change(copy);
    return !isValidState(copy);
  };
  assert.equal(bad((s) => (s.magic.holz = 4)), true, 'Stufe 4 gibt es nicht');
  assert.equal(bad((s) => (s.magic.wasser = 1)), true, 'unbekanntes Element');
  assert.equal(bad((s) => delete s.magic), true, 'ohne Zauber');
  assert.equal(bad((s) => (s.magic.holz = 0)), true, '4 Stämme ohne Zauber passen nicht');
  assert.equal(bad((s) => (s.buildings[0].magic = 9)), true);
  const stale = structuredClone(state);
  stale.buildings[0].magic = 3; // falsch eingetragen – beim Laden gilt state.magic
  const loaded = deserializeGame(JSON.stringify({ saveVersion: SAVE_VERSION, savedAt: 1, state: stale }));
  assert.equal(loaded.state.buildings[0].magic, 1);
  const beds = levelGame(20);
  enchantTo(beds, 'pflanzen', 1);
  const bed = placeBuilding(beds, 'beet', 4, 4, 0);
  plantSeed(bed, 'leinsamen');
  bed.prod.queue = ['leinsamen'];
  assert.equal(isValidState(beds), false, 'auf Stufe 1 fasst das Beet nur einen Samen');
});

test('Ein Spielstand von v0.64 (Format 21) lädt: nichts verzaubert, Beete bekommen einen leeren Samen-Vorrat – Tobias’ Fabrik bleibt', () => {
  const old = levelGame(20);
  const bed = placeBuilding(old, 'beet', 4, 4, 0);
  plantSeed(bed, 'leinsamen');
  delete old.magic;
  for (const key of ['queue', 'making', 'remaining', 'work', 'out']) delete old.buildings[0].prod[key];
  const loaded = deserializeGame(JSON.stringify({ saveVersion: 21, savedAt: 1, state: old }));
  assert.ok(loaded);
  assert.equal(loaded.migratedFrom, 21);
  assert.deepEqual(loaded.state.magic, { holz: 0, stein: 0, eisen: 0, pflanzen: 0 });
  assert.deepEqual(loaded.state.buildings[0].prod, { crop: 'leinsamen', timer: 0, blocked: false, queue: [], making: null, remaining: 0, work: 0, out: null });
  assert.equal(loaded.state.buildings[0].magic, undefined);
});
