// v0.68.0: Level 21 „Die Töpferei“ (Entwurf v0.67.2 und v0.68.0, Tobias,
// Chat 38: „Stufe 21 kann gerne erstmal so flach bleiben. Wir können das
// aufsteigen mit den aufträgen etwas drosseln.“; Chat 39: „können wir die
// aufträge auch gerne auf 4 lassen. der faktor von 1,4 gefällt mir“). Ton als
// neuer Rohstoff, so teuer wie Eisenerz; alles auf Stufe 1–3: Lehmgrube
// (Tonklumpen), Ofen (Ziegel), Töpferei (Tontopf, Kachel, Öllampe),
// Elixierküche (Räucherwerk). Ziegel sind das neue Baumaterial.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { applyBeltPath, buildBeltPath, extendTrace } from '../src/core/belts.js';
import { placeBuilding } from '../src/core/buildings.js';
import { BUILDINGS, BUILD_TABS, TAB_COLORS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { MAGIC_ELEMENTS } from '../src/core/data/magic.js';
import { RECIPES } from '../src/core/data/recipes.js';
import { SHOP_LEVELS } from '../src/core/data/shop.js';
import { fitWorldToLevel, worldForLevel } from '../src/core/land.js';
import { enchant, magicPlan, magicStage } from '../src/core/magic.js';
import { isBuildingUnlocked, isRecipeUnlocked, itemLevel, levelUp, levelUpBlocker, recipeLevel, unlocksOf } from '../src/core/levels.js';
import { applyTestPack, buyRaw } from '../src/core/market.js';
import { buildingStatus, loadInput, setRecipe, sourceCapacity, sourceCount } from '../src/core/production.js';
import { levelQuests, questReward, xpOfLevel } from '../src/core/quests.js';
import { deserializeGame, serializeGame } from '../src/core/save.js';
import { storageCount } from '../src/core/shop.js';
import { simulate } from '../src/core/sim.js';
import { createNewGame } from '../src/core/state.js';
import { unlockText } from '../src/ui/levels.js';
import { itemTier } from '../tools/zahlen.mjs';

function levelGame(level, gold = 0) {
  const state = createNewGame(21);
  state.buildings = [];
  state.belts = {};
  state.storage = {};
  state.shopLevel = level;
  state.gold = gold;
  fitWorldToLevel(state);
  state.plot = { ...state.world }; // alles gekauft – Platz für die Straßen
  return state;
}

function drag(state, points) {
  let trace = [];
  for (const [x, y] of points) trace = extendTrace(trace, { x, y });
  applyBeltPath(state, buildBeltPath(state, trace));
}

function enchantTo(state, id, stage) {
  while (magicStage(state, id) < stage) {
    const plan = magicPlan(state, id);
    for (const [t, n] of Object.entries(plan.cost)) state.storage[t] = (state.storage[t] ?? 0) + n;
    assert.equal(enchant(state, id).result, 'ok');
  }
}

const worth = (items) => Object.entries(items).reduce((sum, [t, n]) => sum + ITEMS[t].price * n, 0);

const NEW = ['tonklumpen', 'ziegel', 'tontopf', 'kachel', 'oellampe', 'raeucherwerk'];

// ---------- Datentabellen ----------

test('Level 21 „Die Töpferei“: Geschichte mit Frieda, Lehm und Ziegeldächern, Laden wie auf Level 20, Aufstieg 30.000 Gold ohne Geschenk, keine neue Fläche', () => {
  assert.equal(MAX_LEVEL, 21);
  const def = LEVELS[21];
  assert.equal(def.name, 'Die Töpferei');
  for (const word of ['Frieda', 'Lehm', 'Ziegeldächer', 'Drehscheibe', 'Ambrosius']) assert.ok(def.story.includes(word), word);
  assert.equal(def.cost, 30000, 'die Reihe 25.000 → 27.500 → 30.000');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[21], SHOP_LEVELS[20]);
  assert.deepEqual(worldForLevel(21), worldForLevel(20), 'keine neue Fläche (der 6. Streifen kommt als eigene Version)');
  assert.deepEqual(unlocksOf(21), { buildings: ['lehmgrube', 'toepferei'], raws: ['tonerde'], recipes: ['raeucherwerk'] });
  assert.equal(unlockText(21), '🪣 Lehmgrube, 🏺 Töpferei · 🧪 Elixierküche: Räucherwerk · ♨️ Ofen: Ziegel aus Tonerde · Tonerde beim Händler');
});

test('Tonerde: Rohstoff beim Händler ab Level 21, so teuer wie Eisenerz (Tobias); 200 Tonklumpen à 4 bzw. 100 Ziegel à 8 = 800 (+9 %)', () => {
  assert.deepEqual([ITEMS.tonerde.raw, ITEMS.tonerde.level, ITEMS.tonerde.buyPrice], [true, 21, 732]);
  assert.equal(ITEMS.tonerde.buyPrice, ITEMS.eisenerz.buyPrice);
  assert.equal(200 * ITEMS.tonklumpen.price, 800);
  assert.equal(100 * ITEMS.ziegel.price, 800);
  assert.equal(buyRaw(levelGame(20, 1000), 'tonerde'), 'locked');
  const state = levelGame(21, 1000);
  assert.equal(buyRaw(state, 'tonerde'), 'ok');
  assert.deepEqual([state.gold, storageCount(state, 'tonerde')], [268, 1]);
});

test('Lehmgrube: Bereich „Stein“, Rohstoff-Gebäude wie der Steinbruch – 1 Tonerde → 200 Tonklumpen in 15 Minuten, Vorrat 3; 20 Holzplatten + 2 Zahnradwellen (336 Gold)', () => {
  const def = BUILDINGS.lehmgrube;
  assert.deepEqual([def.level, def.size, def.color, def.name], [21, [2, 2], TAB_COLORS.stein, 'Lehmgrube']);
  assert.deepEqual(def.production, { kind: 'source', input: 'tonerde', output: 'tonklumpen', amount: 200, duration: 900, capacity: 3 });
  assert.deepEqual(def.ports, BUILDINGS.steinbruch.ports, 'Ausgang wie beim Steinbruch');
  assert.deepEqual(def.cost, { holzplatte: 20, zahnradwelle: 2 });
  assert.equal(worth(def.cost), 336);
  for (const item of Object.keys(def.cost)) assert.ok(itemLevel(item) < 21, `${item}: alte Ware (es gibt noch keine Ziegel)`);
  assert.equal(isBuildingUnlocked(levelGame(20), 'lehmgrube'), false);
  assert.equal(isBuildingUnlocked(levelGame(21), 'lehmgrube'), true);
});

test('Töpferei: Bereich „Stein“ (jetzt 5 Gebäude), 2 × 2 mit 2 Eingängen, Töpfe, Kacheln, Öllampen (4. Einstellung frei); gebaut aus 50 Ziegeln + 2 Räderwerken (616 Gold)', () => {
  const def = BUILDINGS.toepferei;
  assert.deepEqual([def.level, def.size, def.color, def.name], [21, [2, 2], TAB_COLORS.stein, 'Töpferei']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual(def.production, { kind: 'workshop', recipes: ['tontopf', 'kachel', 'oellampe'] });
  assert.deepEqual(def.cost, { ziegel: 50, raederwerk: 2 });
  assert.equal(worth(def.cost), 616);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'stein').buildings, ['steinbruch', 'steinmetz', 'kraeutermuehle', 'lehmgrube', 'toepferei']);
  assert.equal(isBuildingUnlocked(levelGame(20), 'toepferei'), false);
  assert.equal(isBuildingUnlocked(levelGame(21), 'toepferei'), true);
});

test('Vier neue Produkte: Zutaten, Maschine, Zeit, Wert = Zutaten × 1,2', () => {
  const want = {
    tontopf: ['toepferei', { tonklumpen: 5 }, 10, 24],
    kachel: ['toepferei', { tonklumpen: 5, glas: 2 }, 20, 53],
    oellampe: ['toepferei', { tontopf: 1, flachsfaser: 5 }, 20, 77],
    raeucherwerk: ['elixierkueche', { tontopf: 1, kraeutermischung: 1 }, 30, 288],
  };
  for (const [key, [building, inputs, time, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, 1], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round(worth(inputs) * 1.2), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 21, key);
    assert.equal(isRecipeUnlocked(levelGame(20), key), false, `${key} nicht auf Level 20`);
    assert.equal(isRecipeUnlocked(levelGame(21), key), true, key);
  }
  // Der Tontopf geht in zwei Rezepte (Netz statt Fäden); alte Waren werden wieder gebraucht
  assert.equal(Object.values(RECIPES).filter((r) => r.inputs.tontopf).length, 2);
  for (const old of ['glas', 'flachsfaser', 'kraeutermischung']) assert.ok(NEW.some((t) => RECIPES[t]?.inputs[old]), `${old} wird gebraucht`);
});

test('Flach (Tobias): alle neuen Waren auf Stufe 1–3 – Tonklumpen und Ziegel 1, Tontopf und Kachel 2, Öllampe und Räucherwerk 3', () => {
  assert.deepEqual(
    NEW.map((t) => [t, itemTier(t)]),
    [
      ['tonklumpen', 1],
      ['ziegel', 1],
      ['tontopf', 2],
      ['kachel', 2],
      ['oellampe', 3],
      ['raeucherwerk', 3],
    ],
  );
  assert.equal(itemTier('tonerde'), 0);
  assert.equal(itemTier('holzstab'), 2, 'Tobias: „Holzstab ist Tier2“');
  assert.equal(itemTier('landkarte'), 8, 'die Spitze bleibt bei Stufe 8');
});

test('Die Elixierküche bekommt Räucherwerk als 4. Einstellung – damit voll; der Ofen brennt Ziegel', () => {
  assert.deepEqual(BUILDINGS.elixierkueche.production.recipes, ['jugendtrank', 'gutenachtkorb', 'reiseapotheke', 'raeucherwerk']);
  assert.equal(BUILDINGS.kohlenmeiler.production.inputs.tonerde, 'ziegel');
});

test('Stein-Zauber: gilt auch für die Lehmgrube (Vorrat 4 / 5 / 6)', () => {
  assert.deepEqual(MAGIC_ELEMENTS.find((e) => e.id === 'stein').buildings, ['steinbruch', 'lehmgrube']);
  const state = levelGame(21);
  const grube = placeBuilding(state, 'lehmgrube', 4, 4, 0);
  const bruch = placeBuilding(state, 'steinbruch', 8, 4, 0);
  assert.deepEqual([grube, bruch].map(sourceCapacity), [3, 3]);
  enchantTo(state, 'stein', 1);
  assert.deepEqual([grube, bruch].map(sourceCapacity), [4, 4]);
  enchantTo(state, 'stein', 3);
  const later = placeBuilding(state, 'lehmgrube', 12, 4, 0);
  assert.deepEqual([grube, later].map(sourceCapacity), [6, 6]);
});

test('Aufträge auf Level 21: vier Aufträge in großen Mengen – zusammen 41.090 Gold', () => {
  const quests = levelQuests(21);
  assert.deepEqual(
    quests.map((q) => [q.from, q.items]),
    [
      ['Bürgermeisterin Hilde', { ziegel: 800 }],
      ['Töpferin Frieda', { tontopf: 300 }],
      ['Baumeister Anton', { kachel: 150, ziegel: 400 }],
      ['Magier Ambrosius', { oellampe: 100, raeucherwerk: 30 }],
    ],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [6400, 7200, 11150, 16340]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 41090);
  assert.equal(xpOfLevel(21), 12327);
  for (const type of ['ziegel', 'tontopf', 'kachel', 'oellampe', 'raeucherwerk']) assert.ok(quests.some((q) => q.items[type]), type);
});

test('Aufstieg auf Level 21: 30.000 Gold, keine neue Fläche; danach ist Level 21 das höchste', () => {
  const state = levelGame(20, 31000);
  const world = { ...state.world };
  state.quest.index = levelQuests(20).length;
  assert.deepEqual(levelUp(state), { level: 21, gift: {}, cost: 30000, moreLand: false });
  assert.equal(state.gold, 1000);
  assert.deepEqual(state.world, world);
  state.gold = 100000;
  state.quest.index = levelQuests(21).length;
  assert.equal(levelUpBlocker(state), 'max');
  assert.equal(levelUp(state), null);
});

// ---------- In der Fabrik ----------

test('Ofen auf Level 21: 1 Tonerde → 100 Ziegel in 15 Minuten, ins Laden-Lager', () => {
  const state = levelGame(21);
  const ofen = placeBuilding(state, 'kohlenmeiler', 10, 6, 0);
  placeBuilding(state, 'versandportal', 12, 6, 0);
  state.storage.tonerde = 1;
  assert.ok(loadInput(state, ofen, 'tonerde'));
  assert.equal(buildingStatus(state, ofen).text, 'Arbeitet Tonerde: noch 100 von 100.');
  simulate(state, 905);
  assert.equal(storageCount(state, 'ziegel'), 100);
  assert.equal(sourceCount(ofen), 0);
});

test('Eine Straße: Lehmgrube → Töpferei (Töpfe) → Portal – aus 1 Tonerde werden 40 Tontöpfe', () => {
  const state = levelGame(21);
  const grube = placeBuilding(state, 'lehmgrube', 4, 6, 0);
  const t = placeBuilding(state, 'toepferei', 9, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  drag(state, [
    [6, 6],
    [8, 6],
  ]);
  drag(state, [
    [11, 6],
    [13, 6],
  ]);
  assert.equal(t.prod.recipe, 'tontopf');
  state.storage.tonerde = 1;
  assert.ok(loadInput(state, grube, 'tonerde'));
  simulate(state, 960);
  assert.equal(storageCount(state, 'tontopf'), 40, '200 Tonklumpen = 40 Töpfe');
});

test('Jede neue Einstellung braucht ihre Zeit und liefert 1 Stück', () => {
  const cases = [
    ['toepferei', 'tontopf', { tonklumpen: 5 }, 10],
    ['toepferei', 'kachel', { tonklumpen: 5, glas: 2 }, 20],
    ['toepferei', 'oellampe', { tontopf: 1, flachsfaser: 5 }, 20],
    ['elixierkueche', 'raeucherwerk', { tontopf: 1, kraeutermischung: 1 }, 30],
  ];
  for (const [type, key, stock, time] of cases) {
    const state = levelGame(21);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count: 1 }, key);
  }
});

test('Testpaket auf Level 21: die neuen Waren; auf Level 20 noch nicht', () => {
  const state = levelGame(21);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const twenty = levelGame(20);
  applyTestPack(twenty);
  for (const type of NEW) assert.equal(storageCount(twenty, type), 0, type);
});

test('Spielstand: Lehmgrube mit Tonerde, Töpferei auf Kacheln und die neuen Waren bleiben erhalten – ohne neues Format', () => {
  const state = levelGame(21);
  const g = placeBuilding(state, 'lehmgrube', 4, 6, 0);
  const t = placeBuilding(state, 'toepferei', 9, 6, 0);
  state.storage.tonerde = 2;
  loadInput(state, g, 'tonerde');
  setRecipe(t, 'kachel');
  t.prod.stock = { glas: 2 };
  Object.assign(state.storage, { tonklumpen: 10, ziegel: 20, tontopf: 3, kachel: 4, oellampe: 5, raeucherwerk: 6 });
  const loaded = deserializeGame(serializeGame(state));
  assert.ok(loaded);
  assert.equal(loaded.migratedFrom, undefined);
  const [g2, t2] = loaded.state.buildings;
  assert.deepEqual([g2.type, sourceCount(g2)], ['lehmgrube', 1]);
  assert.deepEqual([t2.type, t2.prod.recipe, t2.prod.stock], ['toepferei', 'kachel', { glas: 2 }]);
  for (const type of NEW) assert.ok(storageCount(loaded.state, type) > 0, type);
  assert.equal(loaded.state.shopLevel, 21);
});
