// v0.76.0: Level 24 „Die Drahtzieherei“ (Entwurf v0.75.2, Leitlinie
// „Hauptstraße“, Tobias, Chat 45: „Die neuen Level gefallen mir deutlich
// besser. So werden die Straßen länger“; Chat 46: „Ja, setz Level 24 so um“).
// Stahl und Ton hängen an den alten Grundteilen: Konrads Drahtzieherei
// (Federwerk, Kette), Schmelztiegel in der Töpferei, Kaspars Meisterwerkstatt
// (Taschenuhr, Halsuhr); Stufe 3–6. Dazu Weg A, für alle sofort (Chat 46: „wir
// können das gerne ab sofort machen“): Tontopf, Stahldraht und Klinge in 5 s
// statt 10, 20 und 30 s. Je Seite ein 9. Flächenstreifen für 125.000 Gold.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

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
import { loadInput, setRecipe } from '../src/core/production.js';
import { levelQuests, questReward, xpOfLevel } from '../src/core/quests.js';
import { SAVE_VERSION, deserializeGame, serializeGame } from '../src/core/save.js';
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
  const state = createNewGame(24);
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

const NEW = ['federwerk', 'kette', 'schmelztiegel', 'taschenuhr', 'halsuhr'];

// ---------- Datentabellen ----------

test('Level 24 „Die Drahtzieherei“: Kaspar will Taschenuhren, Konrad zieht Draht; Laden wie auf Level 23, Aufstieg 37.500 Gold ohne Geschenk, mehr Fläche', () => {
  assert.ok(MAX_LEVEL >= 24); // v0.77.0: danach Level 25 (tests/stadtrecht.test.js)
  const def = LEVELS[24];
  assert.equal(def.name, 'Die Drahtzieherei');
  for (const word of ['Kaspar', 'Konrad', 'Drahtzieherei', 'Stahldraht']) assert.ok(def.story.includes(word), word);
  assert.equal(def.teacher.from, 'Schmied Konrad');
  assert.deepEqual(teacherTalk(24), [{ who: 'konrad', text: 'Durch immer engere Löcher gezogen, wird Stahl zu feinem Draht. Daraus winde ich Federn und biege Ketten.' }]);
  assert.equal(def.cost, 37500, 'die Reihe 32.500 → 35.000 → 37.500');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[24], SHOP_LEVELS[23]);
  assert.deepEqual(worldForLevel(24), { x: -28, y: -31, width: 94, height: 86 });
  assert.deepEqual(unlocksOf(24), { buildings: ['drahtzieherei', 'meisterwerkstatt'], raws: [], recipes: ['schmelztiegel'] });
  assert.equal(
    unlockText(24),
    '🔗 Drahtzieherei, ⌚ Meisterwerkstatt · 🏺 Töpferei: Schmelztiegel · 🗺️ Mehr Fläche: jede Seite noch einmal erweitern (je 125.000 Gold)',
  );
});

test('Kein neuer Bewohner (eine Person je Bereich): Konrad gibt zwei Aufträge, Kaspar und Hilde je einen', () => {
  const earlier = new Set();
  for (let level = 1; level < 24; level++) for (const q of levelQuests(level)) earlier.add(q.from);
  for (const q of levelQuests(24)) assert.ok(earlier.has(q.from), `${q.from} kennt man schon`);
  assert.equal(levelQuests(24).filter((q) => q.from === 'Schmied Konrad').length, 2);
});

test('Drahtzieherei: Bereich „Eisen“ (bis Level 25: 7 Gebäude), 2 × 2 mit 2 Eingängen, Federwerke und Ketten (2 Plätze frei); gebaut aus 40 Ziegeln + 2 Zahnradwellen (536 Gold)', () => {
  const def = BUILDINGS.drahtzieherei;
  assert.deepEqual([def.level, def.size, def.color, def.name, def.icon], [24, [2, 2], TAB_COLORS.eisen, 'Drahtzieherei', '🔗']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual({ ...def.production, recipes: recipes25('drahtzieherei') }, { kind: 'workshop', recipes: ['federwerk', 'kette'] });
  assert.deepEqual(def.cost, { ziegel: 40, zahnradwelle: 2 });
  assert.equal(worth(def.cost), 536);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.deepEqual(tab25('eisen'), ['schmelzhuette', 'schmiede', 'feinschmiede', 'schlosserei', 'schleiferei', 'drahtzieherei', 'giesserei']);
  assert.equal(isBuildingUnlocked(levelGame(23), 'drahtzieherei'), false);
  assert.equal(isBuildingUnlocked(levelGame(24), 'drahtzieherei'), true);
});

test('Meisterwerkstatt: Bereich „Werkstatt“, 2 × 2 mit 2 Eingängen, Taschenuhren und Halsuhren (ab Level 25 auch Rathausuhren); gebaut aus 8 Kacheln + 2 Werkzeugkisten (908 Gold)', () => {
  const def = BUILDINGS.meisterwerkstatt;
  assert.deepEqual([def.level, def.size, def.color, def.name, def.icon], [24, [2, 2], TAB_COLORS.werkstatt, 'Meisterwerkstatt', '⌚']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  // v0.77.0: dazu die Rathausuhr (Level 25, tests/stadtrecht.test.js)
  assert.deepEqual({ ...def.production, recipes: recipes25('meisterwerkstatt') }, { kind: 'workshop', recipes: ['taschenuhr', 'halsuhr', 'rathausuhr'] });
  assert.deepEqual(def.cost, { kachel: 8, werkzeugkiste: 2 });
  assert.equal(worth(def.cost), 908);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.deepEqual(tab25('werkstatt'), ['schreibstube', 'uhrmacherei', 'instrumentenbau', 'meisterwerkstatt', 'buchbinderei']);
  assert.equal(isBuildingUnlocked(levelGame(23), 'meisterwerkstatt'), false);
  assert.equal(isBuildingUnlocked(levelGame(24), 'meisterwerkstatt'), true);
});

test('Fünf neue Rezepte: Zutaten, Maschine, Zeit, Wert = Zutaten × 1,2', () => {
  const want = {
    federwerk: ['drahtzieherei', { stahldraht: 10, eisenblech: 5 }, 20, 1008],
    kette: ['drahtzieherei', { stahldraht: 10, eisenstange: 5 }, 20, 1008],
    schmelztiegel: ['toepferei', { tontopf: 10, steinplatte: 5 }, 20, 324],
    taschenuhr: ['meisterwerkstatt', { uhrwerk: 1, federwerk: 1 }, 60, 1520],
    halsuhr: ['meisterwerkstatt', { taschenuhr: 1, kette: 1 }, 45, 3034],
  };
  for (const [key, [building, inputs, time, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, 1], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round(worth(inputs) * 1.2), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 24, key);
    assert.equal(isRecipeUnlocked(levelGame(23), key), false, `${key} nicht auf Level 23`);
    assert.equal(isRecipeUnlocked(levelGame(24), key), true, key);
  }
});

test('Leitlinie „Hauptstraße“: Stahl und Ton als 10 + 5 mit den alten Grundteilen, die neuen Uhren hängen am Uhrwerk', () => {
  // Kombi-Teile aus 10 neuen + 5 alten Grundteilen, wie Wellen und Scharniere
  for (const [key, main, old] of [
    ['federwerk', 'stahldraht', 'eisenblech'],
    ['kette', 'stahldraht', 'eisenstange'],
    ['schmelztiegel', 'tontopf', 'steinplatte'],
  ]) {
    assert.deepEqual(RECIPES[key].inputs, { [main]: 10, [old]: 5 }, key);
  }
  // die Taschenuhr nimmt das Uhrwerk aus der großen Fabrik von Level 6
  assert.equal(RECIPES.taschenuhr.inputs.uhrwerk, 1);
  // mehr Abnehmer für dieselben Grundteile
  const uses = (type) => uses25(type).length;
  assert.equal(uses('stahldraht'), 3, 'Nähnadeln, Federwerk, Kette');
  assert.equal(uses('tontopf'), 4, 'Öllampe, Räucherwerk, Salbe, Schmelztiegel');
  assert.equal(uses('uhrwerk'), 4, 'Räderuhr, Sternenuhr, Spieluhr, Taschenuhr');
});

test('Weg A (Tobias, Chat 45 und 46): Tontopf, Stahldraht und Klinge in 5 s wie Platten und Bleche – eine Maschine braucht 4,5 Lehmgruben bzw. Schmelzhütten', () => {
  for (const key of ['tontopf', 'stahldraht', 'klinge']) {
    assert.equal(RECIPES[key].time, RECIPES.eisenblech.time, key);
    assert.equal(RECIPES[key].time, 5, key);
    assert.deepEqual(Object.values(RECIPES[key].inputs), [5], `${key}: 5 → 1`);
  }
  // Preise bleiben gleich
  assert.deepEqual(['tontopf', 'stahldraht', 'klinge'].map((t) => ITEMS[t].price), [24, 72, 72]);
  // So viel braucht eine Maschine je Sekunde, so viel liefert ein Rohstoff-Gebäude
  const supply = (type) => BUILDINGS[type].production.amount / BUILDINGS[type].production.duration;
  assert.equal(1 / supply('lehmgrube'), 4.5, 'eine Töpferei auf Töpfen braucht 4,5 Lehmgruben');
  assert.equal(1 / supply('schmelzhuette'), 4.5, 'eine Schmiede auf Stahldraht braucht 4,5 Schmelzhütten');
});

test('Raute (Tobias, Chat 38): Federwerk, Kette und Schmelztiegel auf Stufe 3, Taschenuhr 5, Halsuhr 6', () => {
  assert.deepEqual(
    NEW.map((t) => [t, itemTier(t)]),
    [
      ['federwerk', 3],
      ['kette', 3],
      ['schmelztiegel', 3],
      ['taschenuhr', 5],
      ['halsuhr', 6],
    ],
  );
  assert.equal(itemTier('landkarte'), 8, 'die Spitze bleibt bei Stufe 8');
});

test('Töpferei bekommt Schmelztiegel als 4. Einstellung – damit voll; Drahtzieherei 2 Plätze frei, Meisterwerkstatt seit Level 25 noch 1', () => {
  assert.deepEqual(BUILDINGS.toepferei.production.recipes, ['tontopf', 'kachel', 'oellampe', 'schmelztiegel']);
  assert.equal(recipes25('drahtzieherei').length, 2);
  assert.equal(recipes25('meisterwerkstatt').length, 3); // v0.77.0: dazu die Rathausuhr
});

test('Waren: eigene Bilder (2D und 3D); in der Drahtzieherei hämmert es wie in der Schmiede, die Meisterwerkstatt ist leise wie die Uhrmacherei', () => {
  const shapes = { federwerk: 'springbox', kette: 'chain', schmelztiegel: 'crucible', taschenuhr: 'pocketwatch', halsuhr: 'neckwatch' };
  for (const [type, shape] of Object.entries(shapes)) assert.equal(ITEMS[type].shape, shape, type);
  for (const type of NEW) assert.ok(ITEM_FORMS[type], `${type}: 3D-Form`);
  assert.notDeepEqual(ITEM_FORMS.taschenuhr, ITEM_FORMS.halsuhr);
  assert.notDeepEqual(ITEM_FORMS.schmelztiegel, ITEM_FORMS.tontopf);
  assert.deepEqual(FACTORY_SOUNDS.drahtzieherei, FACTORY_SOUNDS.schmiede);
  assert.equal(FACTORY_SOUNDS.meisterwerkstatt, undefined);
  assert.equal(FACTORY_SOUNDS.uhrmacherei, undefined);
});

test('Aufträge auf Level 24: Konrad, Kaspar, Konrad, Hilde – zusammen 74.454 Gold', () => {
  const quests = levelQuests(24);
  assert.deepEqual(
    quests.map((q) => [q.from, q.items]),
    [
      ['Schmied Konrad', { schmelztiegel: 80 }],
      ['Uhrmacher Kaspar', { taschenuhr: 10 }],
      ['Schmied Konrad', { kette: 12 }],
      ['Bürgermeisterin Hilde', { halsuhr: 7 }],
    ],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [25920, 15200, 12096, 21238]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 74454);
  assert.equal(xpOfLevel(24), 22336);
  for (const type of NEW) assert.ok(quests.some((q) => q.items[type]) || type === 'federwerk', type);
});

test('Aufstieg auf Level 24: 37.500 Gold, die Welt rückt an jeder Seite 4 Felder nach außen (bis 94 × 86)', () => {
  const state = levelGame(23, 38500);
  const before = { ...state.world };
  assert.deepEqual([before.width, before.height], [86, 78]);
  state.quest.index = levelQuests(23).length;
  assert.deepEqual(levelUp(state), { level: 24, gift: {}, cost: 37500, moreLand: true });
  assert.equal(state.gold, 1000);
  assert.deepEqual(state.world, { x: before.x - 4, y: before.y - 4, width: 94, height: 86 });
  // v0.77.0: danach geht es weiter auf Level 25 (tests/stadtrecht.test.js)
});

// ---------- Mehr Fläche ab Level 24 ----------

test('Mehr Fläche ab Level 24: je Seite ein 9. Streifen für 125.000 Gold (Reihe 75.000 → 100.000 → 125.000)', () => {
  assert.deepEqual(LAND_MORE.find((row) => row.level === 24), { level: 24, strips: 1, price: 125000 });
  assert.deepEqual([23, 24].map(stripsPerSide), [8, 9]);
  assert.deepEqual([6, 7, 8].map(stripPrice), [75000, 100000, 125000]);
});

test('Level 24 mit allem gekauft bis Level 23: an jeder Seite ein Streifen für 125.000 Gold, alle vier zusammen 500.000 – dann 94 × 86', () => {
  const state = levelGame(24, 500000);
  state.plot = { ...worldForLevel(23) };
  assert.deepEqual(
    landOffers(state).map((o) => [o.side, o.depth, o.price]),
    [
      ['N', 4, 125000],
      ['E', 4, 125000],
      ['S', 4, 125000],
      ['W', 4, 125000],
    ],
  );
  for (const side of ['N', 'E', 'S', 'W']) assert.equal(buyLand(state, side), 'ok');
  assert.equal(state.gold, 0);
  assert.deepEqual([state.plot.width, state.plot.height], [94, 86]);
  assert.deepEqual(landOffers(state), [], 'danach ist die Welt ganz gekauft');
});

test('Schriftrolle „Neuigkeiten“ auf Level 24: mehr Fläche je 125.000 Gold', () => {
  assert.ok(moreLandNote(24).includes('je 125.000 Gold'));
  assert.ok(moreLandNote(23).includes('je 100.000 Gold'));
});

// ---------- In der Fabrik ----------

test('Eine lange Straße: Drahtzieherei (Federwerke) → Meisterwerkstatt mit Uhrwerken (Taschenuhren) → Portal', () => {
  const state = levelGame(24);
  const draht = placeBuilding(state, 'drahtzieherei', 4, 6, 0);
  const meister = placeBuilding(state, 'meisterwerkstatt', 9, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  // Ausgang der Drahtzieherei (5, 6) → oberer Eingang der Meisterwerkstatt (9, 6)
  drag(state, [
    [6, 6],
    [8, 6],
  ]);
  drag(state, [
    [11, 6],
    [13, 6],
  ]);
  assert.ok(setRecipe(draht, 'federwerk'));
  assert.ok(setRecipe(meister, 'taschenuhr'));
  draht.prod.stock = { stahldraht: 30, eisenblech: 15 };
  meister.prod.stock = { uhrwerk: 3 };
  // 3 Federwerke à 20 s, dann je 60 s für eine Taschenuhr
  simulate(state, 3 * 20 + 3 * 60 + 20);
  assert.equal(storageCount(state, 'taschenuhr'), 3, '3 Federwerke + 3 Uhrwerke = 3 Taschenuhren');
});

test('Jede neue Einstellung braucht ihre Zeit und liefert ihre Ware', () => {
  const cases = [
    ['drahtzieherei', 'federwerk', { stahldraht: 10, eisenblech: 5 }, 20],
    ['drahtzieherei', 'kette', { stahldraht: 10, eisenstange: 5 }, 20],
    ['toepferei', 'schmelztiegel', { tontopf: 10, steinplatte: 5 }, 20],
    ['meisterwerkstatt', 'taschenuhr', { uhrwerk: 1, federwerk: 1 }, 60],
    ['meisterwerkstatt', 'halsuhr', { taschenuhr: 1, kette: 1 }, 45],
  ];
  for (const [type, key, stock, time] of cases) {
    const state = levelGame(24);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count: 1 }, key);
  }
});

test('Weg A in der Fabrik: Lehmgrube → Töpferei (Töpfe) – die Töpferei ist in 5 s fertig und wartet dann auf Ton', () => {
  const state = levelGame(24);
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
  // 200 Tonklumpen in 15 Minuten – die Lehmgrube ist der Engpass, nicht mehr die Töpferei
  simulate(state, 920);
  assert.equal(storageCount(state, 'tontopf'), 40, '200 Tonklumpen = 40 Töpfe');
});

test('Testpaket auf Level 24: die neuen Waren; auf Level 23 noch nicht', () => {
  const state = levelGame(24);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const before = levelGame(23);
  applyTestPack(before);
  for (const type of NEW) assert.equal(storageCount(before, type), 0, type);
});

test('Spielstand: Drahtzieherei auf Ketten, Meisterwerkstatt auf Halsuhren und die neuen Waren bleiben erhalten', () => {
  const state = levelGame(24);
  const draht = placeBuilding(state, 'drahtzieherei', 4, 6, 0);
  const meister = placeBuilding(state, 'meisterwerkstatt', 9, 6, 0);
  setRecipe(draht, 'kette');
  draht.prod.stock = { stahldraht: 4 };
  setRecipe(meister, 'halsuhr');
  Object.assign(state.storage, { federwerk: 3, kette: 4, schmelztiegel: 20, taschenuhr: 2, halsuhr: 1 });
  const loaded = deserializeGame(serializeGame(state));
  assert.equal(loaded.migratedFrom, undefined);
  const ld = loaded.state.buildings.find((b) => b.type === 'drahtzieherei');
  assert.deepEqual([ld.prod.recipe, ld.prod.stock], ['kette', { stahldraht: 4 }]);
  assert.equal(loaded.state.buildings.find((b) => b.type === 'meisterwerkstatt').prod.recipe, 'halsuhr');
  for (const type of NEW) assert.equal(loaded.state.storage[type], state.storage[type], type);
});

test('Spielstand-Format 25: Tobias’ Fabrik von Level 22 lädt unverändert, zeigt einmal die Neuigkeit zu Weg A, und seine Schmiede zieht Stahldraht in 5 s', () => {
  assert.ok(SAVE_VERSION >= 25); // v0.77.1: wie in den älteren Dateien – ein neues Format ändert den Test nicht
  const state = levelGame(22);
  const schmiede = placeBuilding(state, 'schmiede', 4, 6, 0);
  placeBuilding(state, 'versandportal', 6, 6, 0);
  setRecipe(schmiede, 'stahldraht');
  schmiede.prod.stock = { stahlbarren: 10 };
  state.quest = { index: 2, xp: 0 };
  const old = JSON.parse(serializeGame(state));
  old.saveVersion = 24;
  const loaded = deserializeGame(JSON.stringify(old));
  assert.equal(loaded.migratedFrom, 24, 'main.js zeigt die Neuigkeiten');
  assert.deepEqual(loaded.state.quest, { index: 2, xp: 0 });
  assert.equal(deserializeGame(serializeGame(loaded.state)).migratedFrom, undefined, 'nur einmal');
  simulate(loaded.state, 11);
  assert.equal(storageCount(loaded.state, 'stahldraht'), 2, '10 Stahlbarren = 2 Stahldraht in 10 s');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('from < 25') && main.includes('Neu: Töpfe, Stahldraht und Klingen sind jetzt in 5 Sekunden fertig'));
});
