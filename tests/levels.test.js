import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILDINGS, BUILD_MENU } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { SHOP_LEVELS } from '../src/core/data/shop.js';
import { buyBuilding, placeBuilding } from '../src/core/buildings.js';
import {
  canLevelUp,
  isBuildingUnlocked,
  itemLevel,
  levelUp,
  levelUpBlocker,
  nextLevelCost,
  producedCount,
  unlocksOf,
} from '../src/core/levels.js';
import { canDeliver, currentQuest, deliverQuest, levelQuests, xpOfLevel } from '../src/core/quests.js';
import { buyRaw } from '../src/core/market.js';
import { loadInput, setRecipe } from '../src/core/production.js';
import { deserializeGame, serializeGame } from '../src/core/save.js';
import { simulate } from '../src/core/sim.js';
import { storageCount } from '../src/core/shop.js';
import { createNewGame } from '../src/core/state.js';

// ---------- Datentabellen ----------

test('Level-Tabelle: jedes Level ein Bauabschnitt mit 2–5 Aufträgen; ab Level 2 Preis, Level 2–10 Gratis-Rohstoff (v0.13.0)', () => {
  assert.equal(MAX_LEVEL, 25); // v0.55.0: Level 15 „Der alte Magier“, v0.57.0: Level 16 „Die Kräutermühle“, v0.58.0: Level 17 „Die Sternwarte“, v0.59.0: Level 18 „Die Zauberei“, v0.60.0: Level 19 „Die Landvermessung“, v0.63.0: Level 20 „Der Zauberturm“, v0.68.0: Level 21 „Die Töpferei“, v0.70.0: Level 22 „Die Schleiferei“, v0.73.0: Level 23 „Das Badehaus“, v0.76.0: Level 24 „Die Drahtzieherei“, v0.77.0: Level 25 „Das Stadtrecht“
  let lastCost = 0;
  for (let level = 1; level <= MAX_LEVEL; level++) {
    const def = LEVELS[level];
    assert.ok(def?.name && def.story, `Level ${level} hat einen Bauabschnitt und eine Geschichte`);
    assert.ok(SHOP_LEVELS[level], `Laden-Daten für Level ${level}`);
    // Tobias: pro Level 2–5 Aufträge
    assert.ok(def.quests.length >= 2 && def.quests.length <= 5, `Level ${level}: ${def.quests.length} Aufträge`);
    for (const quest of def.quests) {
      assert.ok(quest.from && quest.text, 'Auftrag mit Bewohner und Text');
      for (const [type, n] of Object.entries(quest.items)) {
        assert.ok(ITEMS[type] && !ITEMS[type].raw, `Auftrags-Ware ${type}`);
        assert.ok(Number.isInteger(n) && n > 0);
        assert.ok(itemLevel(type) <= level, `${type} lässt sich auf Level ${level} herstellen`);
      }
    }
    if (level === 1) continue;
    assert.ok(def.cost > lastCost, `Level ${level} kostet mehr als das vorige (${def.cost})`);
    lastCost = def.cost;
    // Zu Beginn jedes Levels genau ein Rohstoff gratis (Tobias): bis Level 3
    // der neue Rohstoff, Level 4–6 Eisenerz (einen vierten Rohstoff gibt es
    // nicht), v0.16.0: Level 7 der erste Samen des Kräuter-Kapitels.
    // v0.26.0: Level 9 bringt keinen neuen Rohstoff – 1 Holzstamm für den Kohlenmeiler.
    // v0.28.0 (Tobias): „Das sollte mit Level 10 enden, dass wir Geschenke bekommen.“
    if (level >= 11) {
      assert.deepEqual(def.gift ?? {}, {}, `Level ${level}: kein Geschenk mehr`);
      continue;
    }
    assert.deepEqual(Object.values(def.gift), [1]);
    const [raw] = Object.keys(def.gift);
    const giftLevel = level <= 3 ? level : level <= 6 ? 3 : level === 9 ? 1 : level;
    assert.ok(ITEMS[raw].raw && ITEMS[raw].buyPrice > 0 && itemLevel(raw) === giftLevel, `Geschenk ${raw} passt zu Level ${level}`);
  }
});

test('Jedes Kombi-Produkt wird in mindestens einem Auftrag gebraucht', () => {
  const asked = new Set(Object.values(LEVELS).flatMap((def) => def.quests.flatMap((q) => Object.keys(q.items))));
  for (const type of ['zahnradwelle', 'raederwerk', 'verstaerkteholzplatte', 'scharnier', 'schluessel', 'zirkel', 'gewichtstein', 'uhrwerk', 'vorhaengeschloss']) {
    assert.ok(asked.has(type), `${type} kommt in einem Auftrag vor`);
  }
});

test('Jedes Gebäude und jede Ware gehört zu einem Level', () => {
  for (const type of Object.keys(BUILDINGS)) {
    const level = BUILDINGS[type].level;
    assert.ok(Number.isInteger(level) && level >= 1 && level <= MAX_LEVEL, `${type}: Level ${level}`);
  }
  for (const type of Object.keys(ITEMS)) {
    const level = itemLevel(type);
    assert.ok(level >= 1 && level <= MAX_LEVEL, `${type}: Level ${level}`);
  }
});

test('Holz ab Level 1, Stein ab Level 2, Eisen ab Level 3', () => {
  assert.deepEqual(unlocksOf(1), { buildings: ['holzfaeller', 'saegewerk', 'lagerhaus', 'versandportal'], raws: ['holzstamm'], recipes: [] });
  assert.deepEqual(unlocksOf(2), { buildings: ['steinbruch', 'steinmetz'], raws: ['felsbrocken'], recipes: [] });
  assert.deepEqual(unlocksOf(3), { buildings: ['schmelzhuette', 'schmiede'], raws: ['eisenerz'], recipes: [] });
  assert.equal(itemLevel('holzblock'), 1);
  assert.equal(itemLevel('holzstab'), 1);
  assert.equal(itemLevel('steinblock'), 2);
  assert.equal(itemLevel('steinzahnrad'), 2);
  assert.equal(itemLevel('eisenbarren'), 3);
  assert.equal(itemLevel('eisenstange'), 3);
  assert.equal(BUILD_MENU.filter((t) => BUILDINGS[t].level === 1).length, 4);
});

test('Level 4 bis 6 schalten je eine Kombi-Maschine frei (v0.10.0)', () => {
  assert.deepEqual(unlocksOf(4), { buildings: ['zimmerei'], raws: [], recipes: [] });
  assert.deepEqual(unlocksOf(5), { buildings: ['feinschmiede'], raws: [], recipes: [] });
  assert.deepEqual(unlocksOf(6), { buildings: ['schlosserei'], raws: [], recipes: [] });
  for (const type of ['zahnradwelle', 'raederwerk', 'verstaerkteholzplatte']) assert.equal(itemLevel(type), 4, type);
  for (const type of ['scharnier', 'schluessel', 'zirkel']) assert.equal(itemLevel(type), 5, type);
  for (const type of ['gewichtstein', 'uhrwerk', 'vorhaengeschloss']) assert.equal(itemLevel(type), 6, type);
  // Baukosten bestehen nur aus Waren, die man vorher herstellen kann
  for (const type of ['zimmerei', 'feinschmiede', 'schlosserei']) {
    for (const item of Object.keys(BUILDINGS[type].cost)) {
      assert.ok(itemLevel(item) < BUILDINGS[type].level, `${type}: ${item} vorher herstellbar`);
    }
  }
});

// ---------- Sperren ----------

test('Level 1: Stein- und Eisen-Gebäude lassen sich nicht bauen, auch mit genug Waren', () => {
  const state = createNewGame(1);
  state.storage = { holzplatte: 100, holzstab: 100, steinplatte: 100, steinblock: 100, eisenbarren: 100 };
  assert.equal(isBuildingUnlocked(state, 'saegewerk'), true);
  assert.equal(isBuildingUnlocked(state, 'steinbruch'), false);
  assert.equal(buyBuilding(state, 'steinbruch', 20, 12), 'locked');
  assert.equal(buyBuilding(state, 'schmiede', 20, 12), 'locked');
  assert.equal(storageCount(state, 'holzplatte'), 100, 'nichts bezahlt');
  assert.equal(state.buildings.length, 2);
  state.shopLevel = 2;
  assert.ok(typeof buyBuilding(state, 'steinbruch', 20, 12) === 'object', 'ab Level 2 baubar');
  assert.equal(buyBuilding(state, 'schmiede', 24, 12), 'locked', 'Eisen erst ab Level 3');
});

test('Händler: Felsbrocken erst ab Level 2, Eisenerz ab Level 3', () => {
  const state = createNewGame(1);
  state.gold = 10000;
  assert.equal(buyRaw(state, 'felsbrocken'), 'locked');
  assert.equal(buyRaw(state, 'eisenerz'), 'locked');
  assert.equal(state.gold, 10000, 'nichts bezahlt');
  assert.equal(buyRaw(state, 'holzstamm'), 'ok');
  state.shopLevel = 2;
  assert.equal(buyRaw(state, 'felsbrocken'), 'ok');
  assert.equal(buyRaw(state, 'eisenerz'), 'locked');
  state.shopLevel = 3;
  assert.equal(buyRaw(state, 'eisenerz'), 'ok');
});

// ---------- Hergestellte Waren zählen ----------

// Neues Spiel: Holzfäller (10,6) gibt bei (12,6) direkt ins Sägewerk (12,6),
// das gibt bei (14,6) direkt in ein Versandportal.
function woodLine(seed = 5) {
  const state = createNewGame(seed);
  const saw = placeBuilding(state, 'saegewerk', 12, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  assert.ok(loadInput(state, state.buildings[0]));
  return { state, saw };
}

test('Hergestellte Waren werden gezählt – Blöcke und Teile', () => {
  const { state } = woodLine();
  simulate(state, 60);
  assert.ok(producedCount(state, 'holzblock') >= 12, `Blöcke: ${producedCount(state, 'holzblock')}`);
  assert.ok(producedCount(state, 'holzplatte') >= 1, `Platten: ${producedCount(state, 'holzplatte')}`);
  assert.equal(producedCount(state, 'holzstab'), 0);
  // Die Zähler werden mitgespeichert
  const loaded = deserializeGame(serializeGame(state));
  assert.deepEqual(loaded.state.produced, state.produced);
});

// ---------- Aufsteigen (v0.13.0: Aufträge, dann Gold; seit v0.56.0 zählen die Aufträge statt der Erfahrung) ----------

// Gibt die Waren des aktuellen Auftrags ins Laden-Lager und gibt ihn ab.
function deliverWithGoods(state) {
  const quest = currentQuest(state);
  for (const [type, n] of Object.entries(quest.items)) state.storage[type] = (state.storage[type] ?? 0) + n;
  return deliverQuest(state);
}

test('Aufstieg auf Level 2: erst alle Aufträge, dann kostet er Gold; dafür gibt es einen Felsbrocken', () => {
  const state = createNewGame(5);
  assert.equal(levelUpBlocker(state), 'quests');
  assert.equal(levelUp(state), null, 'noch kein Auftrag abgegeben');
  assert.equal(nextLevelCost(state), 30, 'v0.23.0: durch 3 (vorher 100)');
  deliverWithGoods(state);
  deliverWithGoods(state);
  assert.equal(levelUpBlocker(state), 'quests', 'ein Auftrag fehlt noch');
  deliverWithGoods(state);
  assert.equal(state.quest.xp, xpOfLevel(1));
  assert.equal(currentQuest(state), null, 'alle Aufträge von Level 1 erledigt');
  state.gold = 29;
  assert.equal(levelUpBlocker(state), 'gold');
  assert.equal(levelUp(state), null);
  state.gold = 450;
  assert.equal(canLevelUp(state), true);
  assert.deepEqual(levelUp(state), { level: 2, gift: { felsbrocken: 1 }, cost: 30, moreLand: false });
  assert.equal(state.gold, 420, '30 Gold bezahlt');
  assert.equal(storageCount(state, 'felsbrocken'), 1, 'Gratis-Felsbrocken im Laden-Lager');
  assert.deepEqual(state.quest, { index: 0, xp: 0 }, 'Aufträge von Level 2 beginnen');
  assert.equal(currentQuest(state), levelQuests(2)[0]);
  assert.equal(levelUpBlocker(state), 'quests');
});

test('Level 4 bis 6: Eisenerz als Geschenk (keine Theke mehr, v0.24.0); Level 7 und 8 mit Samen, Level 9 mit Holzstamm, Level 10 mit Schafgarbensamen und mehr Fläche, Level 11 ohne Geschenk für 5.000 Gold, Level 12 für 7.500, Level 13 für 10.000, Level 14 für 12.500, Level 15 für 15.000 mit mehr Fläche, Level 16 für 17.500, Level 17 für 20.000, Level 18 für 22.500, Level 19 für 25.000, Level 20 für 27.500 mit mehr Fläche, Level 21 für 30.000 mit mehr Fläche, Level 22 für 32.500 mit mehr Fläche, Level 23 für 35.000 mit mehr Fläche, Level 24 für 37.500 mit mehr Fläche, Level 25 für 40.000 mit mehr Fläche; danach ist Schluss', () => {
  const state = createNewGame(3);
  state.shopLevel = 3;
  state.gold = 380000; // v0.59.0/v0.60.0/v0.63.0/v0.68.0/v0.70.0/v0.73.0/v0.76.0: mehr Startgold, damit es bis zum höchsten Level reicht
  const results = [];
  for (let i = 0; i < 22; i++) {
    state.quest.index = levelQuests(state.shopLevel).length; // v0.56.0: alle Aufträge abgegeben
    results.push(levelUp(state));
  }
  assert.deepEqual(results, [
    // v0.23.0: Aufstiege durch 3 (vorher 500, 1.000, 2.000, 3.000, 4.000)
    { level: 4, gift: { eisenerz: 1 }, cost: 170, moreLand: false },
    { level: 5, gift: { eisenerz: 1 }, cost: 330, moreLand: false },
    { level: 6, gift: { eisenerz: 1 }, cost: 670, moreLand: false },
    // v0.16.0: Kräuter-Kapitel – der Laden bleibt wie auf Level 6
    { level: 7, gift: { leinsamen: 1 }, cost: 1000, moreLand: false },
    // v0.17.0: Level 8 „Der Kräutergarten“
    { level: 8, gift: { ringelblumensamen: 1 }, cost: 1330, moreLand: false },
    // v0.26.0: Level 9 „Die Schreibstube“
    { level: 9, gift: { holzstamm: 1 }, cost: 1670, moreLand: false },
    // v0.27.0: Level 10 „Das Spital“ – mit mehr Fläche
    { level: 10, gift: { schafgarbensamen: 1 }, cost: 2000, moreLand: true },
    // v0.28.0: Level 11 „Die Uhrmacherei“ – kein Geschenk mehr, Aufstieg 5.000 Gold
    { level: 11, gift: {}, cost: 5000, moreLand: false },
    // v0.29.0: Level 12 „Die Apotheke“ – Aufstieg 7.500 Gold (Tobias, Chat 21)
    { level: 12, gift: {}, cost: 7500, moreLand: false },
    // v0.31.0: Level 13 „Die Glashütte“ – Aufstieg 10.000 Gold (Tobias, Chat 22)
    { level: 13, gift: {}, cost: 10000, moreLand: false },
    // v0.45.0: Level 14 „Die Tinktur“ – Aufstieg 12.500 Gold (Tobias, Chat 27)
    { level: 14, gift: {}, cost: 12500, moreLand: false },
    // v0.55.0: Level 15 „Der alte Magier“ – Aufstieg 15.000 Gold, mehr Fläche (Tobias, Chat 31)
    { level: 15, gift: {}, cost: 15000, moreLand: true },
    // v0.57.0: Level 16 „Die Kräutermühle“ – Aufstieg 17.500 Gold (Tobias, Chat 32)
    { level: 16, gift: {}, cost: 17500, moreLand: false },
    // v0.58.0: Level 17 „Die Sternwarte“ – Aufstieg 20.000 Gold (Tobias, Chat 32)
    { level: 17, gift: {}, cost: 20000, moreLand: false },
    // v0.59.0: Level 18 „Die Zauberei“ – Aufstieg 22.500 Gold (Tobias, Chat 33)
    { level: 18, gift: {}, cost: 22500, moreLand: false },
    // v0.60.0: Level 19 „Die Landvermessung“ – Aufstieg 25.000 Gold (Tobias, Chat 33)
    { level: 19, gift: {}, cost: 25000, moreLand: false },
    // v0.63.0: Level 20 „Der Zauberturm“ – Aufstieg 27.500 Gold (Tobias, Chat 34)
    // v0.64.0: mit mehr Fläche (Tobias, Chat 35)
    { level: 20, gift: {}, cost: 27500, moreLand: true },
    // v0.68.0: Level 21 „Die Töpferei“ – Aufstieg 30.000 Gold (Entwurf v0.67.2);
    // v0.69.0: mit mehr Fläche (Tobias, Chat 40)
    { level: 21, gift: {}, cost: 30000, moreLand: true },
    // v0.70.0: Level 22 „Die Schleiferei“ – Aufstieg 32.500 Gold, mehr Fläche (Tobias, Chat 41)
    { level: 22, gift: {}, cost: 32500, moreLand: true },
    // v0.73.0: Level 23 „Das Badehaus“ – Aufstieg 35.000 Gold, mehr Fläche
    { level: 23, gift: {}, cost: 35000, moreLand: true },
    // v0.76.0: Level 24 „Die Drahtzieherei“ – Aufstieg 37.500 Gold, mehr Fläche
    { level: 24, gift: {}, cost: 37500, moreLand: true },
    // v0.77.0: Level 25 „Das Stadtrecht“ – Aufstieg 40.000 Gold, mehr Fläche
    { level: 25, gift: {}, cost: 40000, moreLand: true },
  ]);
  assert.equal(state.gold, 380000 - 3500 - 1670 - 2000 - 5000 - 7500 - 10000 - 12500 - 15000 - 17500 - 20000 - 22500 - 25000 - 27500 - 30000 - 32500 - 35000 - 37500 - 40000);
  assert.equal(state.counters.length, 2, 'Theken gibt es nur noch für Gold');
  assert.equal(storageCount(state, 'eisenerz'), 3);
  assert.equal(storageCount(state, 'leinsamen'), 1);
  assert.equal(storageCount(state, 'ringelblumensamen'), 1);
  state.quest.index = levelQuests(25).length;
  assert.equal(levelUpBlocker(state), 'max', 'höchstes Level');
  assert.equal(nextLevelCost(state), null);
  assert.equal(levelUp(state), null);
  assert.equal(state.shopLevel, 25);
});

test('Ein neues Spiel lässt sich von Holz bis Eisen durchspielen', () => {
  const { state, saw } = woodLine(11);
  // Die ersten Aufträge mit echter Produktion: 5 Holzplatten, dann 10 Holzstäbe
  simulate(state, 150);
  assert.ok(storageCount(state, 'holzplatte') >= 5, `Holzplatten: ${storageCount(state, 'holzplatte')}`);
  assert.ok(canDeliver(state));
  assert.equal(deliverQuest(state).gold, 30, '5 Holzplatten à 6 Gold');
  setRecipe(saw, 'holzstab');
  simulate(state, 300);
  assert.ok(deliverQuest(state), 'Holzstäbe abgegeben');
  // Den Zaun liefern wir aus dem Test (sonst dauert es einen zweiten Holzstamm)
  deliverWithGoods(state);
  assert.ok(levelUp(state));
  // Stein: Steinbruch und Steinmetz bauen (Waren aus dem Test), Felsbrocken einlegen
  Object.assign(state.storage, { holzplatte: 10, holzstab: 10, steinblock: 30 });
  const quarry = buyBuilding(state, 'steinbruch', 10, 12, 0);
  const mason = buyBuilding(state, 'steinmetz', 12, 12, 0);
  assert.ok(typeof quarry === 'object' && typeof mason === 'object');
  placeBuilding(state, 'versandportal', 14, 12, 0);
  assert.ok(loadInput(state, quarry), 'Gratis-Felsbrocken eingelegt');
  simulate(state, 300);
  assert.ok(storageCount(state, 'steinplatte') >= 10, `Steinplatten: ${storageCount(state, 'steinplatte')}`);
  assert.ok(deliverQuest(state), 'Pflaster für den Weg abgegeben');
  setRecipe(mason, 'steinzahnrad');
  simulate(state, 300);
  assert.ok(deliverQuest(state), 'Zahnräder für die Brunnenwinde abgegeben');
  deliverWithGoods(state);
  assert.deepEqual(levelUp(state), { level: 3, gift: { eisenerz: 1 }, cost: 80, moreLand: false });
  Object.assign(state.storage, { steinplatte: 30, holzplatte: 10, eisenbarren: 30 });
  assert.equal(typeof buyBuilding(state, 'schmelzhuette', 18, 12, 0), 'object');
  assert.equal(typeof buyBuilding(state, 'schmiede', 20, 12, 0), 'object');
});
