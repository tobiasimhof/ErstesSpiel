// v0.70.0: Level 22 „Die Schleiferei“ (Entwurf v0.69.1, Tobias, Chat 41:
// „Schleiferei passt“, „75K passen auch, können gerne bis level 25 auf jeder
// Stufe mit 25k+ steigen“, „Ansonsten kannst du gerne anfangen“). Stahl als
// neuer Rohstoff, dreimal so teuer wie Eisenerz; alles auf Stufe 1–4:
// Schmelzhütte (Stahlbarren), Schmiede (Stahldraht), Schleiferei (Klinge,
// Messer, Nähnadeln, Schere), Kunstschreinerei (Hobel). Kein neuer Bewohner –
// Schmied Konrad bringt den Stahl (Tobias: weniger Personen, je eine für einen
// Bereich). Je Seite ein 7. Flächenstreifen für 75.000 Gold.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { applyBeltPath, buildBeltPath, extendTrace } from '../src/core/belts.js';
import { placeBuilding } from '../src/core/buildings.js';
import { BUILDINGS, BUILD_TABS, TAB_COLORS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LAND_MORE } from '../src/core/data/land.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { MAGIC_ELEMENTS } from '../src/core/data/magic.js';
import { RECIPES } from '../src/core/data/recipes.js';
import { SHOP_LEVELS } from '../src/core/data/shop.js';
import { buyLand, fitWorldToLevel, landOffers, stripPrice, stripsPerSide, worldForLevel } from '../src/core/land.js';
import { enchant, magicPlan, magicStage } from '../src/core/magic.js';
import { isBuildingUnlocked, isRecipeUnlocked, itemLevel, levelUp, levelUpBlocker, recipeLevel, unlocksOf } from '../src/core/levels.js';
import { applyTestPack, buyRaw, refillInput } from '../src/core/market.js';
import { buildingStatus, loadInput, setRecipe, sourceCapacity, sourceCount } from '../src/core/production.js';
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
import { tab25 } from './bis25.js';

function levelGame(level, gold = 0) {
  const state = createNewGame(22);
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

const NEW = ['stahlbarren', 'stahldraht', 'klinge', 'messer', 'naehnadeln', 'schere', 'hobel'];

// ---------- Datentabellen ----------

test('Level 22 „Die Schleiferei“: Konrad bringt den Stahl, Laden wie auf Level 21, Aufstieg 32.500 Gold ohne Geschenk, mehr Fläche', () => {
  assert.ok(MAX_LEVEL >= 22); // v0.73.0: Level 23 kommt dazu
  const def = LEVELS[22];
  assert.equal(def.name, 'Die Schleiferei');
  // v0.71.0: neu erzählt, kürzer
  for (const word of ['Stahlerz', 'Konrad', 'Schleiferei', 'Schleifstein']) assert.ok(def.story.includes(word), word);
  assert.equal(def.teacher.from, 'Schmied Konrad');
  assert.equal(def.cost, 32500, 'die Reihe 27.500 → 30.000 → 32.500');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[22], SHOP_LEVELS[21]);
  assert.deepEqual(worldForLevel(22), { x: -20, y: -23, width: 78, height: 70 });
  assert.deepEqual(unlocksOf(22), { buildings: ['schleiferei'], raws: ['stahlerz'], recipes: ['stahldraht', 'hobel'] });
  assert.equal(
    unlockText(22),
    '🔪 Schleiferei · 🔨 Schmiede: Stahldraht · 🪑 Kunstschreinerei: Hobel · 🔥 Schmelzhütte: Stahlbarren aus Stahlerz · Stahlerz beim Händler · 🗺️ Mehr Fläche: jede Seite noch einmal erweitern (je 75.000 Gold)',
  );
});

test('Kein neuer Bewohner (Tobias, Chat 41: weniger Personen, je eine für einen Bereich): Konrad, Jakob und Agnes gibt es schon', () => {
  const earlier = new Set();
  for (let level = 1; level < 22; level++) for (const q of levelQuests(level)) earlier.add(q.from);
  for (const q of levelQuests(22)) assert.ok(earlier.has(q.from), `${q.from} kennt man schon`);
});

test('Stahlerz: Rohstoff beim Händler ab Level 22, dreimal so teuer wie Eisenerz (Tobias); 200 Stahlbarren à 12 = 2.400 (+9 %)', () => {
  assert.deepEqual([ITEMS.stahlerz.raw, ITEMS.stahlerz.level, ITEMS.stahlerz.buyPrice], [true, 22, 2200]);
  assert.ok(Math.abs(ITEMS.stahlerz.buyPrice / ITEMS.eisenerz.buyPrice - 3) < 0.01);
  assert.equal(200 * ITEMS.stahlbarren.price, 2400);
  assert.equal(Math.round(ITEMS.stahlerz.buyPrice * 1.09 / 200), ITEMS.stahlbarren.price);
  assert.equal(buyRaw(levelGame(21, 3000), 'stahlerz'), 'locked');
  const state = levelGame(22, 3000);
  assert.equal(buyRaw(state, 'stahlerz'), 'ok');
  assert.deepEqual([state.gold, storageCount(state, 'stahlerz')], [800, 1]);
});

test('Schmelzhütte: nimmt ab Level 22 auch Stahlerz – 1 → 200 Stahlbarren in 15 Minuten, Vorrat auch gemischt', () => {
  const p = BUILDINGS.schmelzhuette.production;
  assert.deepEqual(p, { kind: 'source', inputs: { eisenerz: 'eisenbarren', stahlerz: 'stahlbarren' }, amount: 200, duration: 900, capacity: 3 });
  assert.equal(itemLevel('eisenbarren'), 3, 'Eisenbarren bleiben Level 3');
  assert.equal(itemLevel('stahlbarren'), 22);
});

test('Schleiferei: Bereich „Eisen“ (auf Level 22 das 5. Gebäude), 2 × 2 mit 2 Eingängen, Klingen, Messer, Nähnadeln, Scheren (voll); gebaut aus 50 Ziegeln + 2 Zahnradwellen (616 Gold)', () => {
  const def = BUILDINGS.schleiferei;
  assert.deepEqual([def.level, def.size, def.color, def.name], [22, [2, 2], TAB_COLORS.eisen, 'Schleiferei']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual(def.production, { kind: 'workshop', recipes: ['klinge', 'messer', 'naehnadeln', 'schere'] });
  assert.deepEqual(def.cost, { ziegel: 50, zahnradwelle: 2 });
  assert.equal(worth(def.cost), 616);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.ok(itemLevel('ziegel') === 21, 'Ziegel – das Baumaterial von Level 21');
  assert.deepEqual(tab25('eisen'), ['schmelzhuette', 'schmiede', 'feinschmiede', 'schlosserei', 'schleiferei', 'drahtzieherei', 'giesserei']); // v0.76.0: Drahtzieherei, v0.77.0: Gießerei
  assert.equal(isBuildingUnlocked(levelGame(21), 'schleiferei'), false);
  assert.equal(isBuildingUnlocked(levelGame(22), 'schleiferei'), true);
});

test('Sechs neue Rezepte: Zutaten, Maschine, Zeit, Menge, Wert = Zutaten × 1,2', () => {
  const want = {
    // v0.76.0: Weg A – Stahldraht und Klinge in 5 s statt 20 und 30 s (tests/drahtzieherei.test.js)
    stahldraht: ['schmiede', { stahlbarren: 5 }, 5, 1, 72],
    klinge: ['schleiferei', { stahlbarren: 5 }, 5, 1, 72],
    messer: ['schleiferei', { klinge: 1, holzstab: 2 }, 30, 1, 101],
    naehnadeln: ['schleiferei', { stahldraht: 1 }, 15, 5, 17],
    schere: ['schleiferei', { klinge: 2, scharnier: 1 }, 60, 1, 691],
    hobel: ['kunstschreinerei', { klinge: 1, holzplatte: 2 }, 45, 1, 101],
  };
  for (const [key, [building, inputs, time, amount, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, amount], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round((worth(inputs) * 1.2) / amount), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 22, key);
    assert.equal(isRecipeUnlocked(levelGame(21), key), false, `${key} nicht auf Level 21`);
    assert.equal(isRecipeUnlocked(levelGame(22), key), true, key);
  }
  // Die Klinge geht in drei Rezepte (Netz statt Fäden); alte Waren werden wieder gebraucht
  assert.equal(Object.values(RECIPES).filter((r) => r.inputs.klinge).length, 3);
  for (const old of ['holzstab', 'holzplatte', 'scharnier']) assert.ok(NEW.some((t) => RECIPES[t]?.inputs[old]), `${old} wird gebraucht`);
});

test('Raute (Tobias, Chat 38): alle neuen Waren auf Stufe 1–4 – Stahlbarren 1, Stahldraht und Klinge 2, Messer, Nähnadeln, Hobel 3, Schere 4', () => {
  assert.deepEqual(
    NEW.map((t) => [t, itemTier(t)]),
    [
      ['stahlbarren', 1],
      ['stahldraht', 2],
      ['klinge', 2],
      ['messer', 3],
      ['naehnadeln', 3],
      ['schere', 4],
      ['hobel', 3],
    ],
  );
  assert.equal(itemTier('stahlerz'), 0);
  assert.equal(itemTier('landkarte'), 8, 'die Spitze bleibt bei Stufe 8');
});

test('Schmiede bekommt Stahldraht als 4. Einstellung – damit voll; die Kunstschreinerei Hobel als 3. (ein Platz frei)', () => {
  assert.deepEqual(BUILDINGS.schmiede.production.recipes, ['eisenblech', 'eisenstange', 'flaeschchen', 'stahldraht']);
  // v0.73.0: ab Level 23 dazu Werkzeugkisten (tests/badehaus.test.js)
  assert.deepEqual(BUILDINGS.kunstschreinerei.production.recipes, ['standuhr', 'spieluhr', 'hobel', 'werkzeugkiste']);
});

test('Eisen-Zauber: gilt auch für Stahl, weil die Schmelzhütte ihn schmilzt (Vorrat 4 / 5 / 6)', () => {
  assert.deepEqual(MAGIC_ELEMENTS.find((e) => e.id === 'eisen').buildings, ['schmelzhuette']);
  const state = levelGame(22);
  const huette = placeBuilding(state, 'schmelzhuette', 4, 4, 0);
  assert.equal(sourceCapacity(huette), 3);
  enchantTo(state, 'eisen', 3);
  assert.equal(sourceCapacity(huette), 6);
  state.storage.stahlerz = 6;
  for (let i = 0; i < 6; i++) assert.ok(loadInput(state, huette, 'stahlerz'), `Stahlerz ${i + 1}`);
  assert.equal(sourceCount(huette), 6);
});

test('Waren: eigene Bilder (2D und 3D), die Schleiferei hämmert wie die Schmiede', () => {
  const shapes = { stahlerz: 'rock', stahlbarren: 'ingot', stahldraht: 'wirecoil', klinge: 'blade', messer: 'knife', naehnadeln: 'needles', schere: 'scissors', hobel: 'plane' };
  for (const [type, shape] of Object.entries(shapes)) assert.equal(ITEMS[type].shape, shape, type);
  assert.equal(typeof ITEMS.stahlerz.ore, 'string', 'Stahlerz glitzert hell');
  for (const type of NEW) assert.ok(ITEM_FORMS[type], `${type}: 3D-Form`);
  assert.notDeepEqual(ITEM_FORMS.stahlbarren, ITEM_FORMS.eisenbarren);
  assert.deepEqual(FACTORY_SOUNDS.schleiferei, FACTORY_SOUNDS.schmiede);
});

test('Aufträge auf Level 22: vier Aufträge mit viel Masse auf Stufe 3 – zusammen 50.810 Gold', () => {
  const quests = levelQuests(22);
  assert.deepEqual(
    quests.map((q) => [q.from, q.items]),
    [
      ['Schmied Konrad', { stahlbarren: 200, stahldraht: 50 }],
      ['Schmied Konrad', { messer: 200 }],
      ['Zimmermann Jakob', { hobel: 150 }],
      ['Heilerin Agnes', { naehnadeln: 150, schere: 10 }],
    ],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [6000, 20200, 15150, 9460]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 50810);
  assert.equal(xpOfLevel(22), 15243);
  for (const type of NEW) assert.ok(quests.some((q) => q.items[type]) || type === 'klinge', type);
});

test('Aufstieg auf Level 22: 32.500 Gold, die Welt rückt an jeder Seite 4 Felder nach außen (bis 78 × 70)', () => {
  const state = levelGame(21, 33500);
  const before = { ...state.world };
  assert.deepEqual([before.width, before.height], [70, 62]);
  state.quest.index = levelQuests(21).length;
  assert.deepEqual(levelUp(state), { level: 22, gift: {}, cost: 32500, moreLand: true });
  assert.equal(state.gold, 1000);
  assert.deepEqual(state.world, { x: before.x - 4, y: before.y - 4, width: 78, height: 70 });
  // v0.73.0: danach geht es weiter auf Level 23 (tests/badehaus.test.js)
});

// ---------- Mehr Fläche ab Level 22 ----------

test('Mehr Fläche ab Level 22: je Seite ein 7. Streifen für 75.000 Gold (Reihe 25.000 → 50.000 → 75.000)', () => {
  assert.deepEqual(LAND_MORE.find((row) => row.level === 22), { level: 22, strips: 1, price: 75000 });
  assert.deepEqual([21, 22].map(stripsPerSide), [6, 7]);
  assert.deepEqual([4, 5, 6].map(stripPrice), [25000, 50000, 75000]);
});

test('Level 22 mit allem gekauft bis Level 21: an jeder Seite ein Streifen für 75.000 Gold, alle vier zusammen 300.000 – dann 78 × 70', () => {
  const state = levelGame(22, 300000);
  state.plot = { ...worldForLevel(21) };
  const offers = landOffers(state);
  assert.deepEqual(
    offers.map((o) => [o.side, o.depth, o.price]),
    [
      ['N', 4, 75000],
      ['E', 4, 75000],
      ['S', 4, 75000],
      ['W', 4, 75000],
    ],
  );
  for (const side of ['N', 'E', 'S', 'W']) assert.equal(buyLand(state, side), 'ok');
  assert.equal(state.gold, 0);
  assert.deepEqual([state.plot.width, state.plot.height], [78, 70]);
  assert.deepEqual(landOffers(state), [], 'danach ist die Welt ganz gekauft');
});

test('Schriftrolle „Neuigkeiten“ auf Level 22: mehr Fläche je 75.000 Gold', () => {
  assert.ok(moreLandNote(22).includes('je 75.000 Gold'));
  assert.ok(moreLandNote(21).includes('je 50.000 Gold'));
});

// ---------- In der Fabrik ----------

test('Schmelzhütte auf Level 22: 1 Stahlerz → 200 Stahlbarren in 15 Minuten, ins Laden-Lager; Auffüllen nimmt den laufenden Rohstoff', () => {
  const state = levelGame(22);
  const huette = placeBuilding(state, 'schmelzhuette', 10, 6, 0);
  placeBuilding(state, 'versandportal', 12, 6, 0);
  state.storage.stahlerz = 1;
  assert.ok(loadInput(state, huette, 'stahlerz'));
  assert.equal(buildingStatus(state, huette).text, 'Arbeitet Stahlerz: noch 200 von 200.');
  assert.equal(refillInput(state, huette), 'stahlerz');
  simulate(state, 905);
  assert.equal(storageCount(state, 'stahlbarren'), 200);
  assert.equal(storageCount(state, 'eisenbarren'), 0);
  assert.equal(sourceCount(huette), 0);
});

test('Eine Straße: Schmelzhütte → Schleiferei (Klingen) → Portal – aus 1 Stahlerz werden 40 Klingen', () => {
  const state = levelGame(22);
  const huette = placeBuilding(state, 'schmelzhuette', 4, 6, 0);
  const s = placeBuilding(state, 'schleiferei', 9, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  drag(state, [
    [6, 6],
    [8, 6],
  ]);
  drag(state, [
    [11, 6],
    [13, 6],
  ]);
  assert.equal(s.prod.recipe, 'klinge');
  state.storage.stahlerz = 1;
  assert.ok(loadInput(state, huette, 'stahlerz'));
  // 200 Barren in 15 Minuten (v0.76.0: Klingen in 5 s – die Schmelzhütte ist der Engpass)
  simulate(state, 1260);
  assert.equal(storageCount(state, 'klinge'), 40, '200 Stahlbarren = 40 Klingen');
});

test('Jede neue Einstellung braucht ihre Zeit und liefert ihre Menge', () => {
  const cases = [
    // v0.76.0: Weg A – 5 s statt 20 und 30 s
    ['schmiede', 'stahldraht', { stahlbarren: 5 }, 5, 1],
    ['schleiferei', 'klinge', { stahlbarren: 5 }, 5, 1],
    ['schleiferei', 'messer', { klinge: 1, holzstab: 2 }, 30, 1],
    ['schleiferei', 'naehnadeln', { stahldraht: 1 }, 15, 5],
    ['schleiferei', 'schere', { klinge: 2, scharnier: 1 }, 60, 1],
    ['kunstschreinerei', 'hobel', { klinge: 1, holzplatte: 2 }, 45, 1],
  ];
  for (const [type, key, stock, time, count] of cases) {
    const state = levelGame(22);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count }, key);
  }
});

test('Testpaket auf Level 22: die neuen Waren; auf Level 21 noch nicht', () => {
  const state = levelGame(22);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const before = levelGame(21);
  applyTestPack(before);
  for (const type of NEW) assert.equal(storageCount(before, type), 0, type);
});

test('Spielstand: Schmelzhütte mit Eisen- und Stahlerz, Schleiferei auf Scheren und die neuen Waren bleiben erhalten – ohne neues Format', () => {
  const state = levelGame(22);
  const h = placeBuilding(state, 'schmelzhuette', 4, 6, 0);
  const s = placeBuilding(state, 'schleiferei', 9, 6, 0);
  Object.assign(state.storage, { eisenerz: 1, stahlerz: 1 });
  loadInput(state, h, 'eisenerz');
  loadInput(state, h, 'stahlerz');
  setRecipe(s, 'schere');
  s.prod.stock = { klinge: 2 };
  Object.assign(state.storage, { stahlbarren: 10, stahldraht: 2, klinge: 3, messer: 4, naehnadeln: 5, schere: 1, hobel: 6 });
  const loaded = deserializeGame(serializeGame(state));
  assert.equal(loaded.migratedFrom, undefined, 'kein neues Spielstand-Format');
  const lh = loaded.state.buildings.find((b) => b.type === 'schmelzhuette');
  assert.deepEqual([lh.prod.input, lh.prod.queue], ['eisenerz', ['stahlerz']]);
  const ls = loaded.state.buildings.find((b) => b.type === 'schleiferei');
  assert.deepEqual([ls.prod.recipe, ls.prod.stock], ['schere', { klinge: 2 }]);
  for (const type of NEW) assert.equal(loaded.state.storage[type], state.storage[type], type);
});

test('Tobias’ Fabrik: eine Schmelzhütte von früher (nur Eisenerz) lädt und läuft weiter wie bisher', () => {
  const state = levelGame(21);
  const h = placeBuilding(state, 'schmelzhuette', 4, 6, 0);
  placeBuilding(state, 'versandportal', 6, 6, 0);
  state.storage.eisenerz = 1;
  loadInput(state, h, 'eisenerz');
  const loaded = deserializeGame(serializeGame(state)).state;
  simulate(loaded, 905);
  assert.equal(storageCount(loaded, 'eisenbarren'), 200);
});
