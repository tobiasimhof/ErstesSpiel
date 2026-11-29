// v0.18.0: Bauleiste mit Reitern (Holz, Stein, Eisen, Kräuter). Den Platz unter
// der Karte für die Bauleiste (2D-Kamera) gibt es seit v0.54.0 nur noch in 3D.
// v0.61.0: Die Reiter sind die Bereiche im Katalog „🏭 Gebäude“.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILDINGS, BUILD_ALWAYS, BUILD_MENU, BUILD_TABS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { unlocksOf } from '../src/core/levels.js';
import { createNewGame } from '../src/core/state.js';
import { RECENT_COUNT, buildingProducts, recentBuildTypes, rememberBuild } from '../src/ui/buildbar.js';

// v0.19.0 (Tobias): Der Reiter „Kräuter“ heißt „Erde“.
// v0.26.0: dazu „Werkstatt“ für die Werkzeug-Maschinen ab Level 9.
test('Reiter: Holz, Stein, Eisen, Erde, Werkstatt – in dieser Reihenfolge', () => {
  assert.deepEqual(
    BUILD_TABS.map((t) => t.name),
    ['Holz', 'Stein', 'Eisen', 'Erde', 'Werkstatt'],
  );
  assert.equal(new Set(BUILD_TABS.map((t) => t.id)).size, BUILD_TABS.length, 'Reiter-Kennungen sind eindeutig');
  for (const tab of BUILD_TABS) assert.ok(ITEMS[tab.item], `Warenbild ${tab.item} des Reiters ${tab.name} gibt es`);
});

test('Jedes Gebäude steht genau einmal in der Bauleiste (Reiter oder immer sichtbar)', () => {
  const all = [...BUILD_TABS.flatMap((t) => t.buildings), ...BUILD_ALWAYS];
  assert.equal(new Set(all).size, all.length, 'kein Gebäude doppelt');
  assert.deepEqual([...all].sort(), Object.keys(BUILDINGS).sort(), 'alle Gebäude sind erreichbar');
  assert.deepEqual([...BUILD_MENU].sort(), [...all].sort(), 'BUILD_MENU enthält dieselben Gebäude');
});

test('Immer sichtbar: Lagerhaus und Versandportal', () => {
  assert.deepEqual(BUILD_ALWAYS, ['lagerhaus', 'versandportal']);
});

test('Einteilung der Reiter (Tobias): Kombi-Maschinen beim Stoff, zu dem sie passen', () => {
  const tabOf = Object.fromEntries(BUILD_TABS.flatMap((t) => t.buildings.map((b) => [b, t.id])));
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'holz').buildings, ['holzfaeller', 'saegewerk', 'zimmerei', 'kohlenmeiler']);
  // v0.55.0: der Zauberkessel (Level 15) im Reiter „Stein“ (Tobias, Chat 27: „mehr mit stein arbeiten“)
  // v0.57.0: dazu die Kräutermühle (Level 16, Mahlstein) – damit ist der Reiter voll (4)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'stein').buildings, ['steinbruch', 'steinmetz', 'zauberkessel', 'kraeutermuehle']);
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'eisen').buildings, ['schmelzhuette', 'schmiede', 'feinschmiede', 'schlosserei']);
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'kraeuter').buildings, ['beet', 'flachsbreche', 'webstube', 'kraeuterstube']);
  // v0.60.0: dazu der Instrumentenbau (Level 19) – der Reiter ist voll
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'werkstatt').buildings, ['schreibstube', 'uhrmacherei', 'apotheke', 'instrumentenbau']);
  assert.equal(tabOf.zimmerei, 'holz');
  assert.equal(tabOf.schlosserei, 'eisen');
});

// v0.61.0 (Tobias, Chat 33, Möglichkeit A): Die Leiste zeigt nur noch die
// Werkzeuge, die 3 zuletzt gebauten Gebäude und „🏭 Gebäude“; alle Gebäude
// stehen im Katalog. Die Grenze von 4 Gebäuden je Reiter fällt damit weg.
test('Zuletzt gebaut: neuestes zuerst, jedes einmal, nur freigeschaltete', () => {
  const state = createNewGame(1);
  state.shopLevel = 19;
  // Startfabrik: Holzfällerlager (und Versandportal, das immer in der Leiste steht)
  assert.deepEqual(recentBuildTypes(state), ['holzfaeller', 'instrumentenbau', 'kraeutermuehle'], 'leer gemerkt: Fabrik, dann die zuletzt freigeschalteten');
  state.buildings.push({ id: 900, type: 'saegewerk' }, { id: 901, type: 'steinmetz' }, { id: 902, type: 'saegewerk' });
  assert.deepEqual(recentBuildTypes(state), ['saegewerk', 'steinmetz', 'holzfaeller'], 'zuletzt gesetzte Gebäude der Fabrik (höchste Nummer zuerst)');
  assert.deepEqual(recentBuildTypes(state, ['apotheke', 'versandportal', 'saegewerk']), ['apotheke', 'saegewerk', 'steinmetz'], 'gemerkte zuerst; Portal und Lagerhaus stehen ohnehin in der Leiste');
  assert.deepEqual(recentBuildTypes(state, ['apotheke'], 2), ['apotheke', 'saegewerk'], 'auf schmalen Handys nur 2');
  state.shopLevel = 1;
  assert.deepEqual(recentBuildTypes(state, ['apotheke']), ['saegewerk', 'holzfaeller'], 'gesperrte Gebäude (z. B. aus einem anderen Spiel) fallen weg');
  assert.equal(RECENT_COUNT, 3);
});

test('Zuletzt gebaut merken: vorn, ohne Doppelte, höchstens 6', () => {
  assert.deepEqual(rememberBuild([], 'saegewerk'), ['saegewerk']);
  assert.deepEqual(rememberBuild(['steinmetz', 'saegewerk'], 'saegewerk'), ['saegewerk', 'steinmetz']);
  assert.deepEqual(rememberBuild(undefined, 'beet'), ['beet']);
  assert.equal(rememberBuild(['a', 'b', 'c', 'd', 'e', 'f'], 'g').length, 6);
});

test('Katalog: Jedes Gebäude zeigt, was es herstellt – bis zum aktuellen Level', () => {
  const state = createNewGame(1);
  state.shopLevel = 19;
  assert.deepEqual(buildingProducts('holzfaeller', state), ['holzblock']);
  assert.deepEqual(buildingProducts('saegewerk', state), ['holzplatte', 'holzstab']);
  assert.deepEqual(buildingProducts('kohlenmeiler', state), ['holzkohle', 'glas']);
  assert.deepEqual(buildingProducts('instrumentenbau', state), ['astrolabium', 'messtisch', 'lupe']);
  assert.deepEqual(buildingProducts('beet', state), ['flachspflanze', 'ringelblume', 'schafgarbe', 'kamille', 'farn']);
  state.shopLevel = 8;
  assert.deepEqual(buildingProducts('beet', state), ['flachspflanze', 'ringelblume'], 'Level 8: noch keine Schafgarbe');
  assert.deepEqual(buildingProducts('kraeuterstube', state), ['heilverband', 'kraeuterkompresse'], 'Level 8: nur die ersten Einstellungen');
  // gesperrtes Gebäude: was es auf seinem eigenen Level herstellt
  assert.deepEqual(buildingProducts('instrumentenbau', state), ['astrolabium', 'messtisch', 'lupe']);
  for (const type of BUILD_TABS.flatMap((t) => t.buildings)) {
    state.shopLevel = 19;
    assert.ok(buildingProducts(type, state).length > 0, `${type} stellt etwas her`);
  }
});

test('Level-Fenster nennt die freigeschalteten Gebäude weiter wie bisher', () => {
  assert.deepEqual(unlocksOf(1).buildings.sort(), ['holzfaeller', 'lagerhaus', 'saegewerk', 'versandportal']);
  assert.deepEqual(unlocksOf(7).buildings, ['beet', 'flachsbreche', 'webstube']);
  assert.deepEqual(unlocksOf(8).buildings, ['kraeuterstube']);
});
