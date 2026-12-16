// v0.63.0: Level 20 „Der Zauberturm“ (Entwurf v0.61.1, Tobias, Chat 34: „Neue
// Maschinen passen“, „Aufträge und Aufsteig passen“, „Neuer Bereich Zauberei
// wäre gut, dann können wir den Hexenkessel auch dort hinschieben“) – zwei neue
// Maschinen (Kunstschreinerei im Bereich „Holz“, Elixierküche im neuen Bereich
// „Zauberei“) und sieben neue Produkte: Endprodukte verlängert (Standuhr,
// Landkarte), das Uhrwerk weiterverarbeitet (Spieluhr), zwei Endprodukte
// verbunden (Trank der Jugend, Gute-Nacht-Korb, Reiseapotheke), ein neues
// Zwischenprodukt (Tinte).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { applyBeltPath, buildBeltPath, extendTrace } from '../src/core/belts.js';
import { placeBuilding } from '../src/core/buildings.js';
import { BUILDINGS, BUILD_TABS, TAB_COLORS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { RECIPES } from '../src/core/data/recipes.js';
import { SHOP_LEVELS } from '../src/core/data/shop.js';
import { buyLand, fitWorldToLevel, landOffers, stripPrice, stripsPerSide, worldForLevel } from '../src/core/land.js';
import { LAND_MORE } from '../src/core/data/land.js';
import { moreLandNote, newsLetter } from '../src/ui/letters.js';
import { isBuildingUnlocked, isRecipeUnlocked, levelUp, levelUpBlocker, recipeLevel, unlocksOf } from '../src/core/levels.js';
import { applyTestPack } from '../src/core/market.js';
import { buildingStatus, setRecipe } from '../src/core/production.js';
import { levelQuests, questReward, xpOfLevel } from '../src/core/quests.js';
import { deserializeGame, serializeGame } from '../src/core/save.js';
import { storageCount } from '../src/core/shop.js';
import { simulate } from '../src/core/sim.js';
import { createNewGame } from '../src/core/state.js';
// v0.77.1: Inhalte bis Level 25 wörtlich, neue Level ändern das nicht (tests/bis25.js)
import { tab25 } from './bis25.js';

function levelGame(level, gold = 0) {
  const state = createNewGame(20);
  state.buildings = [];
  state.belts = {};
  state.storage = {};
  state.shopLevel = level;
  state.gold = gold;
  fitWorldToLevel(state);
  return state;
}

function drag(state, points) {
  let trace = [];
  for (const [x, y] of points) trace = extendTrace(trace, { x, y });
  applyBeltPath(state, buildBeltPath(state, trace));
}

const worth = (items) => Object.entries(items).reduce((sum, [t, n]) => sum + ITEMS[t].price * n, 0);

const NEW = ['standuhr', 'spieluhr', 'gutenachtkorb', 'jugendtrank', 'reiseapotheke', 'tinte', 'landkarte'];

// ---------- Datentabellen ----------

test('Level 20 „Der Zauberturm“: Geschichte mit Ambrosius (Lehrmeister) und Jakob, Laden wie auf Level 19, Aufstieg 27.500 Gold ohne Geschenk, mehr Fläche (v0.64.0)', () => {
  assert.ok(MAX_LEVEL >= 20); // v0.68.0: Level 21 kommt dazu
  const def = LEVELS[20];
  assert.equal(def.name, 'Der Zauberturm');
  // v0.71.0: neu erzählt – Ambrosius' Turm, Jakobs Kunstschreinerei
  for (const word of ['Ambrosius', 'Turm', 'verzaubern', 'Jakob', 'Kunstschreinerei']) assert.ok(def.story.includes(word), word);
  assert.equal(def.teacher.from, 'Magier Ambrosius');
  assert.equal(def.cost, 27500, 'die Reihe 22.500 → 25.000 → 27.500');
  assert.equal(def.gift, undefined, 'kein Geschenk');
  assert.deepEqual(SHOP_LEVELS[20], SHOP_LEVELS[19]);
  // v0.64.0: je Seite ein 5. Streifen (Tobias, Chat 34: „ziemlich eng in der Produktion“)
  const w19 = worldForLevel(19);
  assert.deepEqual(worldForLevel(20), { x: w19.x - 4, y: w19.y - 4, width: w19.width + 8, height: w19.height + 8 }, 'je Seite 4 Felder mehr');
  assert.deepEqual(unlocksOf(20), { buildings: ['kunstschreinerei', 'elixierkueche'], raws: [], recipes: ['tinte', 'landkarte'] });
});

test('Kunstschreinerei: Bereich „Holz“, 2 × 2 mit 2 Eingängen, 3 Verstärkte Holzplatten + 1 Uhrwerk (907 Gold), ab Level 20', () => {
  const def = BUILDINGS.kunstschreinerei;
  assert.deepEqual([def.level, def.size, def.color, def.name], [20, [2, 2], TAB_COLORS.holz, 'Kunstschreinerei']);
  assert.deepEqual(def.cost, { verstaerkteholzplatte: 3, uhrwerk: 1 });
  assert.equal(worth(def.cost), 907);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2, 'höchstens 2 Eingänge');
  // v0.70.0: ab Level 22 dazu Hobel (tests/schleiferei.test.js)
  // v0.73.0: ab Level 23 dazu Werkzeugkisten (tests/badehaus.test.js)
  assert.deepEqual(def.production, { kind: 'workshop', recipes: ['standuhr', 'spieluhr', 'hobel', 'werkzeugkiste'] });
  assert.ok(BUILD_TABS.find((t) => t.id === 'holz').buildings.includes('kunstschreinerei'));
  assert.equal(isBuildingUnlocked(levelGame(19), 'kunstschreinerei'), false);
  assert.equal(isBuildingUnlocked(levelGame(20), 'kunstschreinerei'), true);
});

test('Elixierküche: neuer Bereich „Zauberei“ (mit dem Zauberkessel), 2 × 2 mit 2 Eingängen, ohne Feuer, 10 Steinplatten + 20 Glas + 2 Linsen (588 Gold), ab Level 20', () => {
  const def = BUILDINGS.elixierkueche;
  assert.deepEqual([def.level, def.size, def.color, def.name], [20, [2, 2], TAB_COLORS.zauberei, 'Elixierküche']);
  assert.deepEqual(def.cost, { steinplatte: 10, glas: 20, linse: 2 });
  assert.equal(worth(def.cost), 588);
  assert.equal(def.ports.filter((p) => p.kind === 'in').length, 2);
  // v0.68.0: ab Level 21 dazu Räucherwerk (tests/toepferei.test.js)
  assert.deepEqual(def.production, { kind: 'workshop', recipes: ['jugendtrank', 'gutenachtkorb', 'reiseapotheke', 'raeucherwerk'] });
  const zauberei = BUILD_TABS.find((t) => t.id === 'zauberei');
  assert.deepEqual([zauberei.name, tab25('zauberei')], ['Zauberei', ['zauberkessel', 'elixierkueche']]);
  assert.equal(BUILDINGS.zauberkessel.color, TAB_COLORS.zauberei, 'der Zauberkessel bekommt das violette Dach');
  assert.equal(isBuildingUnlocked(levelGame(19), 'elixierkueche'), false);
  assert.equal(isBuildingUnlocked(levelGame(20), 'elixierkueche'), true);
});

test('Sieben neue Produkte: Zutaten, Maschine, Zeit, Wert = Zutaten × 1,2', () => {
  const want = {
    standuhr: ['kunstschreinerei', { raederuhr: 1, verstaerkteholzplatte: 3 }, 90, 1462],
    spieluhr: ['kunstschreinerei', { uhrwerk: 1, holzplatte: 5 }, 45, 347],
    jugendtrank: ['elixierkueche', { lebenstrank: 1, manatrank: 1 }, 90, 2060],
    gutenachtkorb: ['elixierkueche', { kamillenkissen: 1, traumtrank: 1 }, 60, 916],
    reiseapotheke: ['elixierkueche', { heilertasche: 1, lebenstrank: 1 }, 60, 1901],
    tinte: ['schreibstube', { flaeschchen: 1, holzkohle: 10 }, 20, 110],
    landkarte: ['instrumentenbau', { messtisch: 1, tinte: 2 }, 90, 3204],
  };
  for (const [key, [building, inputs, time, price]] of Object.entries(want)) {
    const r = RECIPES[key];
    assert.deepEqual([r.building, r.inputs, r.time, r.output, r.amount], [building, inputs, time, key, 1], key);
    assert.equal(ITEMS[key].price, price, key);
    assert.equal(price, Math.round(worth(inputs) * 1.2), `${key}: +20 %`);
    assert.equal(recipeLevel(key), 20, key);
    assert.equal(isRecipeUnlocked(levelGame(19), key), false, `${key} nicht auf Level 19`);
    assert.equal(isRecipeUnlocked(levelGame(20), key), true, key);
    assert.ok(Object.keys(inputs).length <= 2, `${key}: höchstens 2 Zutaten`);
  }
  // Tobias (Chat 34): „Ich glaube Uhrwerke sind das einzige Produkt, welches wir jetzt noch nicht weiter verarbeiten“
  assert.ok(RECIPES.spieluhr.inputs.uhrwerk, 'die Spieluhr verarbeitet das Uhrwerk weiter');
  // vorher nicht weiterverarbeitete Endprodukte bekommen eine Aufgabe
  for (const end of ['raederuhr', 'kamillenkissen', 'lebenstrank', 'manatrank', 'messtisch', 'heilertasche']) {
    assert.ok(NEW.some((key) => RECIPES[key].inputs[end]), `${end} wird weiterverarbeitet`);
  }
});

test('Schreibstube und Instrumentenbau bekommen ihre 4. Einstellung (Tinte, Landkarte) – damit voll', () => {
  assert.deepEqual(BUILDINGS.schreibstube.production.recipes, ['zeichenbrett', 'reisszeug', 'reissbrett', 'tinte']);
  assert.deepEqual(BUILDINGS.instrumentenbau.production.recipes, ['astrolabium', 'messtisch', 'lupe', 'landkarte']);
});

test('Aufträge auf Level 20: Kaspar, Hannes, Ambrosius, Agnes, Anton – zusammen 33.281 Gold', () => {
  const quests = levelQuests(20);
  assert.deepEqual(
    quests.map((q) => [q.from, q.items]),
    [
      ['Uhrmacher Kaspar', { standuhr: 2, spieluhr: 6 }],
      ['Zimmermann Jakob', { gutenachtkorb: 5 }],
      ['Magier Ambrosius', { jugendtrank: 3 }],
      ['Heilerin Agnes', { reiseapotheke: 3 }],
      ['Bürgermeisterin Hilde', { landkarte: 3, tinte: 20 }],
    ],
  );
  const gold = quests.map((q) => questReward(q).gold);
  assert.deepEqual(gold, [5006, 4580, 6180, 5703, 11812]);
  assert.equal(gold.reduce((a, b) => a + b, 0), 33281);
  assert.equal(xpOfLevel(20), 9985);
  for (const type of NEW) assert.ok(quests.some((q) => q.items[type]), type);
});

test('Aufstieg auf Level 20: 27.500 Gold, die Welt rückt an jeder Seite 4 Felder nach außen (bis 62 × 54, v0.64.0); danach geht es weiter auf Level 21 (v0.68.0)', () => {
  const state = levelGame(19, 30000);
  const before = { ...state.world };
  assert.deepEqual([before.width, before.height], [54, 46]);
  state.quest.index = levelQuests(19).length;
  assert.deepEqual(levelUp(state), { level: 20, gift: {}, cost: 27500, moreLand: true });
  assert.equal(state.gold, 2500);
  assert.deepEqual(state.world, { x: before.x - 4, y: before.y - 4, width: 62, height: 54 });
  state.gold = 100000;
  state.quest.index = levelQuests(20).length;
  // v0.68.0: Level 21 „Die Töpferei“, seit v0.69.0 mit mehr Fläche (tests/toepferei.test.js)
  assert.equal(levelUpBlocker(state), null);
  assert.deepEqual(levelUp(state), { level: 21, gift: {}, cost: 30000, moreLand: true });
});

// ---------- Mehr Fläche ab Level 20 (v0.64.0) ----------
// Tobias, Chat 34: „WIr sollten auch überlegen, ob wir zusätzlich zu level 20
// nochmal neue felder aufmachen, damit das Spielfeld nochmal größer wird, weil
// so langsam wird es ziemlich eng in der Produktion.“ – Chat 35: „die 25.000
// passen so“.

test('Mehr Fläche ab Level 20: je Seite ein 5. Streifen für 25.000 Gold (Reihe 2.000 → 10.000 → 25.000)', () => {
  assert.deepEqual(LAND_MORE.find((m) => m.level === 20), { level: 20, strips: 1, price: 25000 });
  assert.deepEqual([15, 19, 20].map(stripsPerSide), [4, 4, 5]);
  assert.deepEqual([2, 3, 4].map(stripPrice), [2000, 10000, 25000]);
  assert.deepEqual(worldForLevel(20), { x: -12, y: -15, width: 62, height: 54 });
});

test('Level 20 mit allem gekauft bis Level 19: an jeder Seite ein Streifen für 25.000 Gold, alle vier zusammen 100.000 – dann 62 × 54', () => {
  const state = levelGame(20, 100000);
  state.plot = { ...worldForLevel(19) };
  const offers = landOffers(state);
  assert.deepEqual(
    offers.map((o) => [o.side, o.depth, o.price]),
    [
      ['N', 4, 25000],
      ['E', 4, 25000],
      ['S', 4, 25000],
      ['W', 4, 25000],
    ],
  );
  assert.equal(offers.find((o) => o.side === 'E').fields, 4 * 46, 'rechts: 4 Reihen über die ganze Seite');
  for (const side of ['N', 'E', 'S', 'W']) assert.equal(buyLand(state, side), 'ok');
  assert.equal(state.gold, 0);
  assert.deepEqual(state.plot, state.world);
  assert.deepEqual([state.plot.width, state.plot.height], [62, 54]);
  assert.deepEqual(landOffers(state), [], 'danach ist die Welt ganz gekauft');
});

test('Tobias’ Fabrik: Spielstand auf Level 20 mit 54 × 46 – beim Laden wächst die Welt auf 62 × 54, das Grundstück und die Gebäude bleiben, die Schriftrolle kommt nur einmal', () => {
  const state = levelGame(20, 60463);
  state.world = { ...worldForLevel(19) };
  state.plot = { ...worldForLevel(19) };
  placeBuilding(state, 'kunstschreinerei', state.plot.x + 2, state.plot.y + 2, 0);
  const buildings = JSON.stringify(state.buildings);
  const loaded = deserializeGame(serializeGame(state));
  assert.equal(loaded.worldGrew, true);
  assert.equal(loaded.migratedFrom, undefined, 'kein neues Spielstand-Format');
  assert.deepEqual(loaded.state.world, worldForLevel(20));
  assert.deepEqual(loaded.state.plot, worldForLevel(19), 'gekauft ist, was gekauft war');
  assert.equal(JSON.stringify(loaded.state.buildings), buildings, 'Gebäude bleiben auf ihren Feldern');
  assert.equal(loaded.state.gold, 60463);
  assert.equal(landOffers(loaded.state).length, 4);
  assert.equal(deserializeGame(serializeGame(loaded.state)).worldGrew, undefined, 'beim nächsten Öffnen nicht noch einmal');
  // Level 19 bekommt nichts Neues
  const l19 = levelGame(19);
  assert.equal(deserializeGame(serializeGame(l19)).worldGrew, undefined);
});

test('Schriftrolle „Neuigkeiten“: mehr Fläche mit Preis und Hinweis auf die ＋-Schilder', () => {
  const note = moreLandNote(20);
  assert.equal(note, 'Neu: Mehr Fläche – jede Seite deines Grundstücks lässt sich noch einmal erweitern (je 25.000 Gold). Tippe auf die ＋-Schilder am Rand.');
  assert.ok(moreLandNote(15).includes('10.000 Gold'));
  const letter = newsLetter({ notes: [note] });
  assert.equal(letter.banner, 'Neuigkeiten');
  assert.equal(letter.rows.length, 1);
  assert.deepEqual([letter.rows[0].icon, letter.rows[0].label], [{ emoji: '✨' }, 'Neu']);
  assert.ok(letter.rows[0].text.startsWith('Mehr Fläche'));
});

// ---------- In der Fabrik ----------

test('Kunstschreinerei: eine neue baut Standuhren; Räderuhr + 3 Verstärkte Holzplatten → 1 Standuhr in 90 s', () => {
  const state = levelGame(20);
  const b = placeBuilding(state, 'kunstschreinerei', 12, 6, 0);
  assert.equal(b.prod.recipe, 'standuhr');
  b.prod.stock = { raederuhr: 1 };
  simulate(state, 5);
  assert.equal(b.prod.out, null);
  assert.equal(buildingStatus(state, b).text, 'Wartet auf Verstärkte Holzplatte (0 / 3).');
  b.prod.stock = { raederuhr: 1, verstaerkteholzplatte: 3 };
  simulate(state, 89);
  assert.equal(b.prod.out, null, 'nach 89 s noch nicht fertig');
  simulate(state, 2);
  assert.deepEqual(b.prod.out, { type: 'standuhr', count: 1 });
});

test('Jede neue Einstellung braucht ihre Zeit und liefert 1 Stück', () => {
  const cases = [
    ['kunstschreinerei', 'spieluhr', { uhrwerk: 1, holzplatte: 5 }, 45],
    ['elixierkueche', 'jugendtrank', { lebenstrank: 1, manatrank: 1 }, 90],
    ['elixierkueche', 'gutenachtkorb', { kamillenkissen: 1, traumtrank: 1 }, 60],
    ['elixierkueche', 'reiseapotheke', { heilertasche: 1, lebenstrank: 1 }, 60],
    ['schreibstube', 'tinte', { flaeschchen: 1, holzkohle: 10 }, 20],
    ['instrumentenbau', 'landkarte', { messtisch: 1, tinte: 2 }, 90],
  ];
  for (const [type, key, stock, time] of cases) {
    const state = levelGame(20);
    const b = placeBuilding(state, type, 16, 6, 0);
    assert.ok(setRecipe(b, key), key);
    b.prod.stock = { ...stock };
    simulate(state, time - 1);
    assert.equal(b.prod.out, null, `${key}: nach ${time - 1} s noch nicht fertig`);
    simulate(state, 2);
    assert.deepEqual(b.prod.out, { type: key, count: 1 }, key);
  }
});

test('Die Elixierküche braucht kein Feuer (anders als der Zauberkessel)', () => {
  const state = levelGame(20);
  const b = placeBuilding(state, 'elixierkueche', 12, 6, 0);
  assert.equal(BUILDINGS.elixierkueche.production.fuel, undefined);
  b.prod.stock = { lebenstrank: 1, manatrank: 1 };
  simulate(state, 91);
  assert.deepEqual(b.prod.out, { type: 'jugendtrank', count: 1 });
});

test('Eine Straße mit dem neuen Zwischenprodukt: Schreibstube (Tinte) → Instrumentenbau (Messtisch am 2. Eingang) → Portal: Landkarten ins Laden-Lager', () => {
  const state = levelGame(20);
  const s = placeBuilding(state, 'schreibstube', 10, 6, 0);
  const i = placeBuilding(state, 'instrumentenbau', 15, 6, 0);
  placeBuilding(state, 'versandportal', 20, 6, 0);
  drag(state, [
    [12, 6],
    [14, 6],
  ]);
  drag(state, [
    [17, 6],
    [20, 6],
  ]);
  setRecipe(s, 'tinte');
  setRecipe(i, 'landkarte');
  s.prod.stock = { flaeschchen: 4, holzkohle: 40 };
  i.prod.stock = { messtisch: 2 };
  simulate(state, 400);
  assert.equal(storageCount(state, 'landkarte'), 2, 'zwei Landkarten im Laden-Lager');
});

test('Testpaket auf Level 20: die sieben neuen Waren; auf Level 19 noch nicht', () => {
  const state = levelGame(20);
  applyTestPack(state);
  for (const type of NEW) assert.ok(storageCount(state, type) > 0, type);
  const nineteen = levelGame(19);
  applyTestPack(nineteen);
  for (const type of NEW) assert.equal(storageCount(nineteen, type), 0, type);
});

test('Spielstand: Kunstschreinerei auf Spieluhren, Elixierküche auf Gute-Nacht-Körbe und die neuen Waren bleiben erhalten', () => {
  const state = levelGame(20);
  const k = placeBuilding(state, 'kunstschreinerei', 10, 6, 0);
  const e = placeBuilding(state, 'elixierkueche', 15, 6, 0);
  setRecipe(k, 'spieluhr');
  setRecipe(e, 'gutenachtkorb');
  e.prod.stock = { traumtrank: 1 };
  Object.assign(state.storage, { standuhr: 1, spieluhr: 2, gutenachtkorb: 3, jugendtrank: 4, reiseapotheke: 5, tinte: 6, landkarte: 7 });
  const loaded = deserializeGame(serializeGame(state));
  assert.ok(loaded);
  const [k2, e2] = loaded.state.buildings;
  assert.deepEqual([k2.type, k2.prod.recipe], ['kunstschreinerei', 'spieluhr']);
  assert.deepEqual([e2.type, e2.prod.recipe, e2.prod.stock], ['elixierkueche', 'gutenachtkorb', { traumtrank: 1 }]);
  assert.deepEqual(NEW.map((t) => loaded.state.storage[t]), [1, 2, 3, 4, 5, 6, 7]);
});
