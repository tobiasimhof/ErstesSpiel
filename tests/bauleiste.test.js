// v0.18.0: Bauleiste mit Reitern (Holz, Stein, Eisen, Kräuter). Den Platz unter
// der Karte für die Bauleiste (2D-Kamera) gibt es seit v0.54.0 nur noch in 3D.
// v0.61.0: Die Reiter sind die Bereiche im Katalog „🏭 Gebäude“.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILDINGS, BUILD_ALWAYS, BUILD_MENU, BUILD_TABS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { unlocksOf } from '../src/core/levels.js';
import { createNewGame } from '../src/core/state.js';
import { buildingProducts } from '../src/ui/buildbar.js';

// v0.19.0 (Tobias): Der Reiter „Kräuter“ heißt „Erde“.
// v0.26.0: dazu „Werkstatt“ für die Werkzeug-Maschinen ab Level 9.
// v0.63.0: dazu „Zauberei“ (Tobias, Chat 34) für die Maschinen des Magiers.
test('Bereiche: Holz, Stein, Eisen, Erde, Werkstatt, Zauberei – in dieser Reihenfolge', () => {
  assert.deepEqual(
    BUILD_TABS.map((t) => t.name),
    ['Holz', 'Stein', 'Eisen', 'Erde', 'Werkstatt', 'Zauberei'],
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
  // v0.63.0: dazu die Kunstschreinerei (Level 20)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'holz').buildings, ['holzfaeller', 'saegewerk', 'zimmerei', 'kohlenmeiler', 'kunstschreinerei']);
  // v0.55.0: der Zauberkessel (Level 15) im Reiter „Stein“ (Tobias, Chat 27: „mehr mit stein arbeiten“)
  // v0.57.0: dazu die Kräutermühle (Level 16, Mahlstein)
  // v0.63.0: der Zauberkessel zieht in den Bereich „Zauberei“ (Tobias, Chat 34)
  // v0.68.0: dazu Lehmgrube und Töpferei (Level 21)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'stein').buildings, ['steinbruch', 'steinmetz', 'kraeutermuehle', 'lehmgrube', 'toepferei']);
  // v0.70.0: dazu die Schleiferei (Level 22)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'eisen').buildings, ['schmelzhuette', 'schmiede', 'feinschmiede', 'schlosserei', 'schleiferei', 'drahtzieherei', 'giesserei']); // v0.76.0: Drahtzieherei, v0.77.0: Gießerei
  // v0.71.0: die Apotheke zieht von „Werkstatt“ nach „Erde“ (zu Heilerin Agnes)
  // v0.73.0: dazu die Badestube (Level 23)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'kraeuter').buildings, ['beet', 'flachsbreche', 'webstube', 'kraeuterstube', 'apotheke', 'badestube']);
  // v0.60.0: dazu der Instrumentenbau (Level 19)
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'werkstatt').buildings, ['schreibstube', 'uhrmacherei', 'instrumentenbau', 'meisterwerkstatt', 'buchbinderei']); // v0.76.0: Meisterwerkstatt, v0.77.0: Buchbinderei
  // v0.63.0: Bereich „Zauberei“ mit Zauberkessel und Elixierküche
  assert.deepEqual(BUILD_TABS.find((t) => t.id === 'zauberei').buildings, ['zauberkessel', 'elixierkueche']);
  assert.equal(tabOf.zimmerei, 'holz');
  assert.equal(tabOf.schlosserei, 'eisen');
});

// v0.61.0 (Tobias, Chat 33, Möglichkeit A): Die Leiste zeigt nur noch die
// Werkzeuge und „🏭 Gebäude“ (v0.62.0 ohne „Zuletzt gebaut“); alle Gebäude
// stehen im Katalog. Die Grenze von 4 Gebäuden je Reiter fällt damit weg.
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
