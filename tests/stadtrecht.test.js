// v0.77.0: Level 25 „Das Stadtrecht“ (Entwurf v0.76.1, Tobias, Chat 46: „Ja,
// passt alles so“). Ende von Kapitel 4: Der Herzog verleiht das Stadtrecht.
// Papier in der Webstube (5 Flachsfasern → 10), Kaspars Buchbinderei (Buch,
// Kettenbuch, Stadtchronik auf Stufe 9), Konrads Gießerei (Ratsglocke), die
// Rathausuhr in der Meisterwerkstatt. Kette, Schmelztiegel, Räderuhr und
// Landkarte bekommen neue Abnehmer – die Landkarten-Straße hängt damit an
// Stahl und Ton. Je Seite ein 10. Flächenstreifen für 150.000 Gold.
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
import { CHAPTERS, chapterEndedBefore, chapterOf, teacherTalk } from '../src/core/data/story.js';
import { buyLand, fitWorldToLevel, landOffers, stripPrice, stripsPerSide, worldForLevel } from '../src/core/land.js';
import { isBuildingUnlocked, isRecipeUnlocked, levelUp, levelUpBlocker, recipeLevel, unlocksOf } from '../src/core/levels.js';
import { applyTestPack } from '../src/core/market.js';
import { setRecipe } from '../src/core/production.js';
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
import { BIS, items25, recipes25, tab25, uses25 } from './bis25.js';

function levelGame(level, gold = 0) {
  const state = createNewGame(25);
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
const uses = uses25; // die Abnehmer bis Level 25

const NEW = ['papier', 'buch', 'ratsglocke', 'kettenbuch', 'rathausuhr', 'stadtchronik'];

// ---------- Datentabellen ----------

test('Level 25 „Das Stadtrecht“: der Herzog kommt, Kaspar bindet Bücher; Laden wie auf Level 24, Aufstieg 40.000 Gold ohne Geschenk, mehr Fläche', () => {
  assert.ok(MAX_LEVEL >= 25);
  const def = LEVELS[25];
  assert.equal(def.name, 'Das Stadtrecht');
  for (const word of ['Herzog', 'Stadtrecht', 'Chronik', 'Papier', 'Kaspar']) assert.ok(def.story.includes(word), word);
  assert.equal(def.teacher.from, 'Uhrmacher Kaspar');
  assert.deepEqual(teacherTalk(25), [{ who: 'kaspar', text: 'Papier aus Flachs, zwischen zwei Holzdeckel gebunden. So hält eine Chronik hundert Jahre.' }]);
  assert.equal(def.cost, 40000, 'die Reihe 35.000 → 37.500 → 40.000');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[25], SHOP_LEVELS[24]);
  assert.deepEqual(worldForLevel(25), { x: -32, y: -35, width: 102, height: 94 });
  assert.deepEqual(unlocksOf(25), { buildings: ['giesserei', 'buchbinderei'], raws: [], recipes: ['papier', 'rathausuhr'] });
  assert.equal(
    unlockText(25),
    '🔔 Gießerei, 📚 Buchbinderei · 🧵 Webstube: Papier · ⌚ Meisterwerkstatt: Rathausuhr · 🗺️ Mehr Fläche: jede Seite noch einmal erweitern (je 150.000 Gold)',
  );
});

test('Kapitel 4 „Die Stadt“ endet mit Level 25: Hildes Satz zum Stadtrecht steht bereit für den Brief zu Level 26', () => {
  assert.equal(chapterOf(25).number, 4);
  assert.equal(chapterOf(25).to, 25);
  const ended = chapterEndedBefore(26);
  assert.equal(ended.milestone, 'Stadtrecht');
  assert.equal(ended.text, 'Der Herzog hat die Urkunde gesiegelt: Wir sind eine Stadt. Ich habe die Chronik gleich um ein Kapitel verlängert.');
  assert.ok(CHAPTERS.filter((c) => c.from <= BIS).every((c) => c.text), 'jedes Kapitel bis Level 25 hat seinen Meilenstein-Satz'); // abgeschlossene Kapitel allgemein: tests/regeln.test.js
  // die Urkunde gibt es nur in der Geschichte, nicht als Ware (Tobias, Chat 46)
  assert.equal(ITEMS.urkunde, undefined);
});

test('Kein neuer Bewohner: Hilde gibt zwei Aufträge, Kaspar und Konrad je einen', () => {
  const earlier = new Set();
  for (let level = 1; level < 25; level++) for (const q of levelQuests(level)) earlier.add(q.from);
  for (const q of levelQuests(25)) assert.ok(earlier.has(q.from), `${q.from} kennt man schon`);
  assert.deepEqual(
    levelQuests(25).map((q) => q.from),
    ['Uhrmacher Kaspar', 'Schmied Konrad', 'Bürgermeisterin Hilde', 'Bürgermeisterin Hilde'],
  );
});

test('Gießerei: Bereich „Eisen“ (bis Level 25: 7 Gebäude), 2 × 2 mit 2 Eingängen, Ratsglocken (3 Plätze frei); gebaut aus 30 Ziegeln + 2 Schmelztiegeln (888 Gold)', () => {
  const def = BUILDINGS.giesserei;
  assert.deepEqual([def.level, def.size, def.color, def.name, def.icon], [25, [2, 2], TAB_COLORS.eisen, 'Gießerei', '🔔']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual({ ...def.production, recipes: recipes25('giesserei') }, { kind: 'workshop', recipes: ['ratsglocke'] });
  assert.deepEqual(def.cost, { ziegel: 30, schmelztiegel: 2 });
  assert.equal(worth(def.cost), 888);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.deepEqual(tab25('eisen').at(-1), 'giesserei');
  assert.equal(tab25('eisen').length, 7);
  assert.equal(isBuildingUnlocked(levelGame(24), 'giesserei'), false);
  assert.equal(isBuildingUnlocked(levelGame(25), 'giesserei'), true);
});

test('Buchbinderei: Bereich „Werkstatt“ (bis Level 25: 5 Gebäude), 2 × 2 mit 2 Eingängen, Bücher, Kettenbücher, Stadtchroniken (1 Platz frei); gebaut aus 2 Hobeln + 1 Zeichenbrett (557 Gold)', () => {
  const def = BUILDINGS.buchbinderei;
  assert.deepEqual([def.level, def.size, def.color, def.name, def.icon], [25, [2, 2], TAB_COLORS.werkstatt, 'Buchbinderei', '📚']);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  assert.deepEqual({ ...def.production, recipes: recipes25('buchbinderei') }, { kind: 'workshop', recipes: ['buch', 'kettenbuch', 'stadtchronik'] });
  assert.deepEqual(def.cost, { hobel: 2, zeichenbrett: 1 });
  assert.equal(worth(def.cost), 557);
  assert.ok(worth(def.cost) <= 960, 'Grenze für Baukosten ab Eisen');
  assert.deepEqual(tab25('werkstatt'), ['schreibstube', 'uhrmacherei', 'instrumentenbau', 'meisterwerkstatt', 'buchbinderei']);
  assert.equal(isBuildingUnlocked(levelGame(24), 'buchbinderei'), false);
  assert.equal(isBuildingUnlocked(levelGame(25), 'buchbinderei'), true);
});

test('Sechs neue Rezepte: Zutaten, Maschine, Zeit, Menge, Wert = Zutaten × 1,2', () => {
  const want = {
    papier: ['webstube', { flachsfaser: 5 }, 10, 10, 5],
    buch: ['buchbinderei', { papier: 10, holzplatte: 5 }, 20, 1, 96],
    ratsglocke: ['giesserei', { schmelztiegel: 1, kette: 1 }, 60, 1, 1598],
    kettenbuch: ['buchbinderei', { buch: 1, kette: 1 }, 30, 1, 1325],
    rathausuhr: ['meisterwerkstatt', { ratsglocke: 1, raederuhr: 1 }, 60, 1, 2602],
    stadtchronik: ['buchbinderei', { landkarte: 1, kettenbuch: 1 }, 90, 1, 5435],
  };
  for (const [key, [building, inputs, time, amount, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, amount], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round((worth(inputs) * 1.2) / amount), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 25, key);
    assert.equal(isRecipeUnlocked(levelGame(24), key), false, `${key} nicht auf Level 24`);
    assert.equal(isRecipeUnlocked(levelGame(25), key), true, key);
  }
});

test('Leitlinie „Hauptstraße“: Papier schnell aus Flachs, das Buch als 10 + 5, dann 1 + 1 – alte Teile bekommen neue Abnehmer', () => {
  // Papier 5 → 10 (Tobias, Chat 45: Papier in die Webstube), sonst bräuchte es zu viele Beete
  assert.equal(RECIPES.papier.amount / Object.values(RECIPES.papier.inputs)[0], 2, '1 Flachsfaser = 2 Bogen');
  // das Buch wie ein Kombi-Teil: 10 neue + 5 alte Grundteile
  assert.deepEqual(RECIPES.buch.inputs, { papier: 10, holzplatte: 5 });
  // die neuen Waren aus 1 + 1
  for (const key of ['ratsglocke', 'kettenbuch', 'rathausuhr', 'stadtchronik']) assert.deepEqual(Object.values(RECIPES[key].inputs), [1, 1], key);
  // Kette und Schmelztiegel aus Level 24, Räderuhr aus Level 11 und Landkarte aus Level 20 bekommen neue Abnehmer
  assert.deepEqual(uses('kette').sort(), ['halsuhr', 'kettenbuch', 'ratsglocke']);
  assert.deepEqual(uses('schmelztiegel'), ['ratsglocke']);
  assert.deepEqual(uses('raederuhr'), ['standuhr', 'rathausuhr'], 'die Räderuhr hatte bisher nur die Standuhr');
  assert.deepEqual(uses('landkarte'), ['stadtchronik'], 'die Landkarte war bisher eine Endware');
  assert.ok(uses('holzplatte').includes('buch'));
  assert.ok(uses('flachsfaser').includes('papier'));
});

test('Raute (Tobias, Chat 38): Papier Stufe 2, Buch 3, Ratsglocke und Kettenbuch 4, Rathausuhr 6, Stadtchronik als erste Ware auf Stufe 9', () => {
  assert.deepEqual(
    NEW.map((t) => [t, itemTier(t)]),
    [
      ['papier', 2],
      ['buch', 3],
      ['ratsglocke', 4],
      ['kettenbuch', 4],
      ['rathausuhr', 6],
      ['stadtchronik', 9],
    ],
  );
  const goods = Object.keys(ITEMS).filter((t) => !ITEMS[t].raw && ITEMS[t].price);
  assert.equal(items25(goods).length, 92);
  assert.deepEqual(items25(goods).filter((t) => itemTier(t) >= 8).sort(), ['landkarte', 'stadtchronik']);
});

test('Einstellungen: Webstube und Meisterwerkstatt bekommen die 3., die Buchbinderei hat 3 – je 1 Platz frei; die Gießerei 3 Plätze frei', () => {
  assert.deepEqual(recipes25('webstube'), ['verband', 'zwirn', 'papier']);
  assert.deepEqual(recipes25('meisterwerkstatt'), ['taschenuhr', 'halsuhr', 'rathausuhr']);
  for (const type of ['webstube', 'meisterwerkstatt', 'buchbinderei', 'giesserei']) assert.ok(BUILDINGS[type].production.recipes.length <= 4, `${type}: höchstens 4`);
  assert.equal(recipes25('giesserei').length, 1);
});

test('Waren: eigene Bilder (2D und 3D); in der Gießerei hämmert es wie in der Schmiede, die Buchbinderei ist leise', () => {
  const shapes = { papier: 'paper', buch: 'book', ratsglocke: 'bell', kettenbuch: 'chainbook', rathausuhr: 'towerclock', stadtchronik: 'chronicle' };
  for (const [type, shape] of Object.entries(shapes)) assert.equal(ITEMS[type].shape, shape, type);
  for (const type of NEW) assert.ok(ITEM_FORMS[type], `${type}: 3D-Form`);
  assert.notDeepEqual(ITEM_FORMS.buch, ITEM_FORMS.kettenbuch);
  assert.notDeepEqual(ITEM_FORMS.kettenbuch, ITEM_FORMS.stadtchronik);
  assert.deepEqual(FACTORY_SOUNDS.giesserei, FACTORY_SOUNDS.schmiede);
  assert.equal(FACTORY_SOUNDS.buchbinderei, undefined);
});

test('Aufträge auf Level 25: Kaspar, Konrad, Hilde, Hilde – zusammen 90.242 Gold', () => {
  const quests = levelQuests(25);
  assert.deepEqual(
    quests.map((q) => q.items),
    [{ buch: 50, kettenbuch: 10 }, { ratsglocke: 15 }, { rathausuhr: 6 }, { stadtchronik: 6 }],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [18050, 23970, 15612, 32610]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 90242);
  assert.equal(xpOfLevel(25), 27073);
  for (const type of NEW) assert.ok(quests.some((q) => q.items[type]) || type === 'papier', type);
});

test('Aufstieg auf Level 25: 40.000 Gold, die Welt rückt an jeder Seite 4 Felder nach außen (bis 102 × 94)', () => {
  const state = levelGame(24, 41000);
  const before = { ...state.world };
  assert.deepEqual([before.width, before.height], [94, 86]);
  state.quest.index = levelQuests(24).length;
  assert.deepEqual(levelUp(state), { level: 25, gift: {}, cost: 40000, moreLand: true });
  assert.equal(state.gold, 1000);
  assert.deepEqual(state.world, { x: before.x - 4, y: before.y - 4, width: 102, height: 94 });
  // v0.77.1: dass nach dem höchsten Level Schluss ist, prüft tests/regeln.test.js
});

// ---------- Mehr Fläche ab Level 25 ----------

test('Mehr Fläche ab Level 25: je Seite ein 10. Streifen für 150.000 Gold (Reihe 100.000 → 125.000 → 150.000)', () => {
  assert.deepEqual(LAND_MORE.find((row) => row.level === 25), { level: 25, strips: 1, price: 150000 });
  assert.deepEqual([24, 25].map(stripsPerSide), [9, 10]);
  assert.deepEqual([7, 8, 9].map(stripPrice), [100000, 125000, 150000]);
});

test('Level 25 mit allem gekauft bis Level 24: an jeder Seite ein Streifen für 150.000 Gold, alle vier zusammen 600.000 – dann 102 × 94', () => {
  const state = levelGame(25, 600000);
  state.plot = { ...worldForLevel(24) };
  assert.deepEqual(
    landOffers(state).map((o) => [o.side, o.depth, o.price]),
    [
      ['N', 4, 150000],
      ['E', 4, 150000],
      ['S', 4, 150000],
      ['W', 4, 150000],
    ],
  );
  for (const side of ['N', 'E', 'S', 'W']) assert.equal(buyLand(state, side), 'ok');
  assert.equal(state.gold, 0);
  assert.deepEqual([state.plot.width, state.plot.height], [102, 94]);
  assert.deepEqual(landOffers(state), [], 'danach ist die Welt ganz gekauft');
});

test('Schriftrolle „Neuigkeiten“ auf Level 25: mehr Fläche je 150.000 Gold', () => {
  assert.ok(moreLandNote(25).includes('je 150.000 Gold'));
  assert.ok(moreLandNote(24).includes('je 125.000 Gold'));
});

// ---------- In der Fabrik ----------

test('Eine Straße: Webstube (Papier) → Buchbinderei mit Holzplatten (Bücher) → Portal', () => {
  const state = levelGame(25);
  const web = placeBuilding(state, 'webstube', 4, 6, 0);
  const binder = placeBuilding(state, 'buchbinderei', 9, 6, 0);
  placeBuilding(state, 'versandportal', 14, 6, 0);
  // Ausgang der Webstube (5, 6) → oberer Eingang der Buchbinderei (9, 6)
  drag(state, [
    [6, 6],
    [8, 6],
  ]);
  drag(state, [
    [11, 6],
    [13, 6],
  ]);
  assert.ok(setRecipe(web, 'papier'));
  assert.ok(setRecipe(binder, 'buch'));
  web.prod.stock = { flachsfaser: 10 };
  binder.prod.stock = { holzplatte: 10 };
  // 2 × 10 Bogen à 10 s, dann je 20 s für ein Buch
  simulate(state, 2 * 10 + 2 * 20 + 30);
  assert.equal(storageCount(state, 'buch'), 2, '10 Flachsfasern = 20 Bogen = 2 Bücher');
});

test('Jede neue Einstellung braucht ihre Zeit und liefert ihre Ware', () => {
  const cases = [
    ['webstube', 'papier', { flachsfaser: 5 }, 10, 10],
    ['buchbinderei', 'buch', { papier: 10, holzplatte: 5 }, 20, 1],
    ['giesserei', 'ratsglocke', { schmelztiegel: 1, kette: 1 }, 60, 1],
    ['buchbinderei', 'kettenbuch', { buch: 1, kette: 1 }, 30, 1],
    ['meisterwerkstatt', 'rathausuhr', { ratsglocke: 1, raederuhr: 1 }, 60, 1],
    ['buchbinderei', 'stadtchronik', { landkarte: 1, kettenbuch: 1 }, 90, 1],
  ];
  for (const [type, key, stock, time, count] of cases) {
    const state = levelGame(25);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count }, key);
  }
});

test('Testpaket auf Level 25: die neuen Waren; auf Level 24 noch nicht', () => {
  const state = levelGame(25);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const before = levelGame(24);
  applyTestPack(before);
  for (const type of NEW) assert.equal(storageCount(before, type), 0, type);
});

test('Spielstand: Gießerei, Buchbinderei auf Stadtchroniken, Webstube auf Papier und die neuen Waren bleiben erhalten – Format bleibt 25', () => {
  assert.ok(SAVE_VERSION >= 25); // Level 25 brauchte kein neues Format (nichts umzuwandeln)
  const state = levelGame(25);
  const giess = placeBuilding(state, 'giesserei', 4, 6, 0);
  const binder = placeBuilding(state, 'buchbinderei', 9, 6, 0);
  const web = placeBuilding(state, 'webstube', 14, 6, 0);
  giess.prod.stock = { schmelztiegel: 1 };
  setRecipe(binder, 'stadtchronik');
  setRecipe(web, 'papier');
  Object.assign(state.storage, { papier: 30, buch: 5, ratsglocke: 2, kettenbuch: 1, rathausuhr: 1, stadtchronik: 1 });
  const loaded = deserializeGame(serializeGame(state));
  assert.equal(loaded.migratedFrom, undefined);
  const lg = loaded.state.buildings.find((b) => b.type === 'giesserei');
  assert.deepEqual([lg.prod.recipe, lg.prod.stock], ['ratsglocke', { schmelztiegel: 1 }]);
  assert.equal(loaded.state.buildings.find((b) => b.type === 'buchbinderei').prod.recipe, 'stadtchronik');
  assert.equal(loaded.state.buildings.find((b) => b.type === 'webstube').prod.recipe, 'papier');
  for (const type of NEW) assert.equal(loaded.state.storage[type], state.storage[type], type);
});
