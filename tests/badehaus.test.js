// v0.73.0: Level 23 „Das Badehaus“ (Entwurf v0.72.1, Tobias, Chat 43:
// „1. gerne die längeren. 2. passt so 3. gerne so wie du planst“). Längere
// Straßen aus Waren, die es schon gibt (Tobias, Chat 42): Agnes' Badestube
// (Salbe, Rasierzeug, Nähzeug, Badertasche), Zwirn in der Webstube,
// Werkzeugkisten in der Kunstschreinerei; alles auf Stufe 2–5. Kein neuer
// Bewohner – Agnes (Erde) führt das Badehaus. Je Seite ein 8. Flächenstreifen
// für 100.000 Gold.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { applyBeltPath, buildBeltPath, extendTrace } from '../src/core/belts.js';
import { placeBuilding } from '../src/core/buildings.js';
import { BUILDINGS, BUILD_TABS, TAB_COLORS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LAND_MORE } from '../src/core/data/land.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { RECIPES } from '../src/core/data/recipes.js';
import { SHOP_LEVELS } from '../src/core/data/shop.js';
import { teacherTalk } from '../src/core/data/story.js';
import { buyLand, fitWorldToLevel, landOffers, stripPrice, stripsPerSide, worldForLevel } from '../src/core/land.js';
import { isBuildingUnlocked, isRecipeUnlocked, levelUp, recipeLevel, unlocksOf } from '../src/core/levels.js';
import { applyTestPack } from '../src/core/market.js';
import { setRecipe } from '../src/core/production.js';
import { levelQuests, questReward, xpOfLevel } from '../src/core/quests.js';
import { deserializeGame, serializeGame } from '../src/core/save.js';
import { storageCount } from '../src/core/shop.js';
import { simulate } from '../src/core/sim.js';
import { createNewGame } from '../src/core/state.js';
import { FACTORY_SOUNDS } from '../src/ui/factorySound.js';
import { unlockText } from '../src/ui/levels.js';
import { moreLandNote } from '../src/ui/letters.js';
import { ITEM_FORMS } from '../src/view3d/itemForms.js';
import { itemTier } from '../tools/zahlen.mjs';
// v0.77.1: Inhalte bis Level 25 wörtlich, neue Level ändern das nicht (tests/bis25.js)
import { recipes25, tab25, uses25 } from './bis25.js';

function levelGame(level, gold = 0) {
  const state = createNewGame(23);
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

const worth = (items) => Object.entries(items).reduce((sum, [t, n]) => sum + ITEMS[t].price * n, 0);

const NEW = ['zwirn', 'salbe', 'naehzeug', 'rasierzeug', 'werkzeugkiste', 'badertasche'];

// ---------- Datentabellen ----------

test('Level 23 „Das Badehaus“: Agnes baut am Fluss ein Badehaus, Laden wie auf Level 22, Aufstieg 35.000 Gold ohne Geschenk, mehr Fläche', () => {
  assert.ok(MAX_LEVEL >= 23); // v0.76.0: Level 24 kommt dazu
  const def = LEVELS[23];
  assert.equal(def.name, 'Das Badehaus');
  for (const word of ['Agnes', 'Badehaus', 'Fluss']) assert.ok(def.story.includes(word), word);
  assert.equal(def.teacher.from, 'Heilerin Agnes');
  assert.deepEqual(teacherTalk(23), [{ who: 'agnes', text: 'Am Fluss baue ich ein Badehaus, zum Baden, Rasieren und Wundenversorgen.' }]);
  assert.equal(def.cost, 35000, 'die Reihe 30.000 → 32.500 → 35.000');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[23], SHOP_LEVELS[22]);
  assert.deepEqual(worldForLevel(23), { x: -24, y: -27, width: 86, height: 78 });
  assert.deepEqual(unlocksOf(23), { buildings: ['badestube'], raws: [], recipes: ['zwirn', 'werkzeugkiste'] });
  assert.equal(
    unlockText(23),
    '🛁 Badestube · 🧵 Webstube: Zwirn · 🪑 Kunstschreinerei: Werkzeugkiste · 🗺️ Mehr Fläche: jede Seite noch einmal erweitern (je 100.000 Gold)',
  );
});

test('Kein neuer Bewohner (eine Person je Bereich): Agnes, Hilde und Jakob gibt es schon, Agnes gibt zwei Aufträge', () => {
  const earlier = new Set();
  for (let level = 1; level < 23; level++) for (const q of levelQuests(level)) earlier.add(q.from);
  for (const q of levelQuests(23)) assert.ok(earlier.has(q.from), `${q.from} kennt man schon`);
  assert.equal(levelQuests(23).filter((q) => q.from === 'Heilerin Agnes').length, 2);
});

test('Badestube: Bereich „Erde“ (bis Level 25: 6 Gebäude), 2 × 2 mit 2 Eingängen, Salben, Rasierzeug, Nähzeug, Badertaschen (voll); gebaut aus 30 Ziegeln + 4 Kacheln (452 Gold)', () => {
  const def = BUILDINGS.badestube;
  assert.deepEqual([def.level, def.size, def.color, def.name], [23, [2, 2], TAB_COLORS.kraeuter, 'Badestube']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual(def.production, { kind: 'workshop', recipes: ['salbe', 'rasierzeug', 'naehzeug', 'badertasche'] });
  assert.deepEqual(def.cost, { ziegel: 30, kachel: 4 });
  assert.equal(worth(def.cost), 452);
  assert.ok(worth(def.cost) <= 480, 'Gebäude der Erde höchstens so viel wie ein Leinsamen als Verbände');
  assert.deepEqual(tab25('kraeuter'), ['beet', 'flachsbreche', 'webstube', 'kraeuterstube', 'apotheke', 'badestube']);
  assert.equal(isBuildingUnlocked(levelGame(22), 'badestube'), false);
  assert.equal(isBuildingUnlocked(levelGame(23), 'badestube'), true);
});

test('Sechs neue Rezepte: Zutaten, Maschine, Zeit, Wert = Zutaten × 1,2', () => {
  const want = {
    zwirn: ['webstube', { flachsfaser: 5 }, 10, 48],
    salbe: ['badestube', { tontopf: 1, heilpuder: 1 }, 20, 115],
    naehzeug: ['badestube', { naehnadeln: 5, zwirn: 2 }, 30, 217],
    rasierzeug: ['badestube', { messer: 1, salbe: 1 }, 45, 259],
    werkzeugkiste: ['kunstschreinerei', { hobel: 1, messer: 1 }, 45, 242],
    badertasche: ['badestube', { schere: 1, naehzeug: 1 }, 60, 1090],
  };
  for (const [key, [building, inputs, time, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, 1], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round(worth(inputs) * 1.2), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 23, key);
    assert.equal(isRecipeUnlocked(levelGame(22), key), false, `${key} nicht auf Level 22`);
    assert.equal(isRecipeUnlocked(levelGame(23), key), true, key);
  }
});

test('Längere Straßen aus vorhandenen Waren (Tobias, Chat 42 und 43): jede neue Ware verbindet Waren, die es schon gibt', () => {
  // die Salbe aus Heilpuder (Kräutermühle), das Nähzeug mit Zwirn (Webstube)
  assert.ok(RECIPES.salbe.inputs.heilpuder && !RECIPES.salbe.inputs.ringelbluete);
  assert.ok(RECIPES.naehzeug.inputs.zwirn && !RECIPES.naehzeug.inputs.flachsfaser);
  for (const old of ['tontopf', 'heilpuder', 'messer', 'hobel', 'naehnadeln', 'schere', 'flachsfaser']) {
    assert.ok(NEW.some((t) => RECIPES[t].inputs[old]), `${old} wird gebraucht`);
  }
  // Heilpuder und Tontopf gehen jetzt in mehr Rezepte (Netz statt Fäden)
  const uses = (type) => uses25(type).length;
  assert.equal(uses('heilpuder'), 2, 'Heiltrank und Salbe');
  assert.equal(uses('tontopf'), 4, 'Öllampe, Räucherwerk, Salbe; v0.76.0 dazu der Schmelztiegel');
  assert.equal(uses('messer'), 2, 'Rasierzeug und Werkzeugkiste');
});

test('Raute (Tobias, Chat 38): Zwirn auf Stufe 2, Salbe 3, Nähzeug, Rasierzeug und Werkzeugkiste 4, nur die Badertasche auf 5', () => {
  assert.deepEqual(
    NEW.map((t) => [t, itemTier(t)]),
    [
      ['zwirn', 2],
      ['salbe', 3],
      ['naehzeug', 4],
      ['rasierzeug', 4],
      ['werkzeugkiste', 4],
      ['badertasche', 5],
    ],
  );
  assert.equal(itemTier('landkarte'), 8, 'die Spitze bleibt bei Stufe 8');
});

test('Webstube bekommt Zwirn als 2. Einstellung (2 Plätze frei); die Kunstschreinerei Werkzeugkisten als 4. – damit voll', () => {
  // v0.77.0: dazu Papier (Level 25, tests/stadtrecht.test.js)
  assert.deepEqual(recipes25('webstube'), ['verband', 'zwirn', 'papier']);
  assert.deepEqual(BUILDINGS.kunstschreinerei.production.recipes, ['standuhr', 'spieluhr', 'hobel', 'werkzeugkiste']);
});

test('Waren: eigene Bilder (2D und 3D), in der Badestube blubbert der Zuber wie Kessel und Elixierküche', () => {
  const shapes = { zwirn: 'spool', salbe: 'salve', naehzeug: 'sewingkit', rasierzeug: 'razor', werkzeugkiste: 'toolbox', badertasche: 'barberbag' };
  for (const [type, shape] of Object.entries(shapes)) assert.equal(ITEMS[type].shape, shape, type);
  for (const type of NEW) assert.ok(ITEM_FORMS[type], `${type}: 3D-Form`);
  assert.notDeepEqual(ITEM_FORMS.badertasche, ITEM_FORMS.heilertasche);
  assert.deepEqual(FACTORY_SOUNDS.badestube, FACTORY_SOUNDS.zauberkessel);
});

test('Aufträge auf Level 23: Agnes, Hilde, Jakob, Agnes – zusammen 62.170 Gold', () => {
  const quests = levelQuests(23);
  assert.deepEqual(
    quests.map((q) => [q.from, q.items]),
    [
      ['Heilerin Agnes', { salbe: 100 }],
      ['Bürgermeisterin Hilde', { rasierzeug: 50, kachel: 100 }],
      ['Zimmermann Jakob', { werkzeugkiste: 80 }],
      ['Heilerin Agnes', { badertasche: 8, naehzeug: 20 }],
    ],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [11500, 18250, 19360, 13060]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 62170);
  assert.equal(xpOfLevel(23), 18651);
  for (const type of NEW) assert.ok(quests.some((q) => q.items[type]) || type === 'zwirn', type);
});

test('Aufstieg auf Level 23: 35.000 Gold, die Welt rückt an jeder Seite 4 Felder nach außen (bis 86 × 78)', () => {
  const state = levelGame(22, 36000);
  const before = { ...state.world };
  assert.deepEqual([before.width, before.height], [78, 70]);
  state.quest.index = levelQuests(22).length;
  assert.deepEqual(levelUp(state), { level: 23, gift: {}, cost: 35000, moreLand: true });
  assert.equal(state.gold, 1000);
  assert.deepEqual(state.world, { x: before.x - 4, y: before.y - 4, width: 86, height: 78 });
  // v0.76.0: danach geht es weiter auf Level 24 (tests/drahtzieherei.test.js)
});

// ---------- Mehr Fläche ab Level 23 ----------

test('Mehr Fläche ab Level 23: je Seite ein 8. Streifen für 100.000 Gold (Reihe 50.000 → 75.000 → 100.000)', () => {
  assert.deepEqual(LAND_MORE.find((row) => row.level === 23), { level: 23, strips: 1, price: 100000 });
  assert.deepEqual([22, 23].map(stripsPerSide), [7, 8]);
  assert.deepEqual([5, 6, 7].map(stripPrice), [50000, 75000, 100000]);
});

test('Level 23 mit allem gekauft bis Level 22: an jeder Seite ein Streifen für 100.000 Gold, alle vier zusammen 400.000 – dann 86 × 78', () => {
  const state = levelGame(23, 400000);
  state.plot = { ...worldForLevel(22) };
  assert.deepEqual(
    landOffers(state).map((o) => [o.side, o.depth, o.price]),
    [
      ['N', 4, 100000],
      ['E', 4, 100000],
      ['S', 4, 100000],
      ['W', 4, 100000],
    ],
  );
  for (const side of ['N', 'E', 'S', 'W']) assert.equal(buyLand(state, side), 'ok');
  assert.equal(state.gold, 0);
  assert.deepEqual([state.plot.width, state.plot.height], [86, 78]);
  assert.deepEqual(landOffers(state), [], 'danach ist die Welt ganz gekauft');
});

test('Schriftrolle „Neuigkeiten“ auf Level 23: mehr Fläche je 100.000 Gold', () => {
  assert.ok(moreLandNote(23).includes('je 100.000 Gold'));
  assert.ok(moreLandNote(22).includes('je 75.000 Gold'));
});

// ---------- In der Fabrik ----------

test('Eine lange Straße: Tontopf und Heilpuder → Badestube (Salben) → Badestube (Rasierzeug) mit Messern → Portal', () => {
  const state = levelGame(23);
  const salben = placeBuilding(state, 'badestube', 4, 6, 0);
  const rasur = placeBuilding(state, 'badestube', 9, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  // Ausgang der Salben-Badestube (5, 6) → oberer Eingang der Rasur-Badestube (9, 6)
  drag(state, [
    [6, 6],
    [8, 6],
  ]);
  drag(state, [
    [11, 6],
    [13, 6],
  ]);
  assert.ok(setRecipe(salben, 'salbe'));
  assert.ok(setRecipe(rasur, 'rasierzeug'));
  salben.prod.stock = { tontopf: 4, heilpuder: 4 };
  rasur.prod.stock = { messer: 4 };
  // 4 Salben à 20 s, dann je 45 s für ein Rasierzeug
  simulate(state, 4 * 20 + 4 * 45 + 20);
  assert.equal(storageCount(state, 'rasierzeug'), 4, '4 Salben + 4 Messer = 4 Rasierzeug');
});

test('Jede neue Einstellung braucht ihre Zeit und liefert ihre Ware', () => {
  const cases = [
    ['webstube', 'zwirn', { flachsfaser: 5 }, 10],
    ['badestube', 'salbe', { tontopf: 1, heilpuder: 1 }, 20],
    ['badestube', 'naehzeug', { naehnadeln: 5, zwirn: 2 }, 30],
    ['badestube', 'rasierzeug', { messer: 1, salbe: 1 }, 45],
    ['badestube', 'badertasche', { schere: 1, naehzeug: 1 }, 60],
    ['kunstschreinerei', 'werkzeugkiste', { hobel: 1, messer: 1 }, 45],
  ];
  for (const [type, key, stock, time] of cases) {
    const state = levelGame(23);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count: 1 }, key);
  }
});

test('Testpaket auf Level 23: die neuen Waren; auf Level 22 noch nicht', () => {
  const state = levelGame(23);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const before = levelGame(22);
  applyTestPack(before);
  for (const type of NEW) assert.equal(storageCount(before, type), 0, type);
});

test('Spielstand: Badestube auf Rasierzeug, Webstube auf Zwirn und die neuen Waren bleiben erhalten – ohne neues Format', () => {
  const state = levelGame(23);
  const bad = placeBuilding(state, 'badestube', 4, 6, 0);
  const web = placeBuilding(state, 'webstube', 9, 6, 0);
  setRecipe(bad, 'rasierzeug');
  bad.prod.stock = { messer: 2 };
  setRecipe(web, 'zwirn');
  Object.assign(state.storage, { zwirn: 10, salbe: 4, naehzeug: 3, rasierzeug: 2, werkzeugkiste: 5, badertasche: 1 });
  const loaded = deserializeGame(serializeGame(state));
  assert.equal(loaded.migratedFrom, undefined, 'kein neues Spielstand-Format');
  const lb = loaded.state.buildings.find((b) => b.type === 'badestube');
  assert.deepEqual([lb.prod.recipe, lb.prod.stock], ['rasierzeug', { messer: 2 }]);
  assert.equal(loaded.state.buildings.find((b) => b.type === 'webstube').prod.recipe, 'zwirn');
  for (const type of NEW) assert.equal(loaded.state.storage[type], state.storage[type], type);
});

test('Tobias’ Fabrik: eine Webstube von früher (Verbände) lädt und macht weiter Verbände', () => {
  const state = levelGame(22);
  const w = placeBuilding(state, 'webstube', 4, 6, 0);
  placeBuilding(state, 'versandportal', 6, 6, 0);
  w.prod.stock = { flachsfaser: 5 };
  const loaded = deserializeGame(serializeGame(state)).state;
  assert.equal(loaded.buildings.find((b) => b.type === 'webstube').prod.recipe, 'verband');
  simulate(loaded, 12);
  assert.equal(storageCount(loaded, 'verband'), 1);
});
