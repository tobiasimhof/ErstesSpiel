// v0.77.1 (M1): Regeln für alle Level an einer Stelle. Sie gelten automatisch
// auch für jedes neue Level – dafür muss kein alter Test angepasst werden.
// Die Inhalte der alten Level prüfen ihre eigenen Testdateien wörtlich bis
// Level 25 (tests/bis25.js), die Inhalte eines neuen Levels seine eigene Datei.
// Weitere Regeln für alle Level stehen schon länger bei ihrem Thema, z. B.
// höchstens 4 Einstellungen (sternwarte), höchstens 2 Eingänge und passende
// Datentabellen (schreibstube, sim), jede Ware mit Bild und 3D-Form
// (infofenster, waren3d), alle Gebäude im Katalog (bauleiste).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILD_TABS } from '../src/core/data/buildings.js';
import { LAND_MORE } from '../src/core/data/land.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { CHAPTERS } from '../src/core/data/story.js';
import { buildingLevel, levelUp, levelUpBlocker, nextLevelCost } from '../src/core/levels.js';
import { levelQuests } from '../src/core/quests.js';
import { isValidState } from '../src/core/save.js';
import { createNewGame } from '../src/core/state.js';

// R1 – ersetzt die ganzen Listen bzw. „das neue Gebäude ist das letzte“ (.at(-1))
test('Katalog: In jedem Bereich stehen die Gebäude nach ihrem Level – ein neues Gebäude kommt hinter die alten', () => {
  for (const tab of BUILD_TABS) {
    const levels = tab.buildings.map(buildingLevel);
    for (let i = 1; i < levels.length; i++) {
      assert.ok(levels[i] >= levels[i - 1], `${tab.name}: ${tab.buildings[i]} (Level ${levels[i]}) steht hinter ${tab.buildings[i - 1]} (Level ${levels[i - 1]})`);
    }
  }
});

// R2 – ersetzt „danach ist Level 25 das höchste“ (levels.test.js, stadtrecht.test.js)
test('Aufstieg bis zum höchsten Level: jeder Schritt wie in der Level-Tabelle, danach ist Schluss – auch mit viel Gold', () => {
  const state = createNewGame(1);
  state.tutorial = null;
  state.gold = 1e9;
  for (let level = 2; level <= MAX_LEVEL; level++) {
    state.quest.index = levelQuests(state.shopLevel).length;
    assert.deepEqual(
      levelUp(state),
      { level, gift: LEVELS[level].gift ?? {}, cost: LEVELS[level].cost, moreLand: LAND_MORE.some((row) => row.level === level) },
      `Aufstieg auf Level ${level}`,
    );
  }
  assert.equal(state.shopLevel, MAX_LEVEL);
  state.quest.index = levelQuests(MAX_LEVEL).length;
  assert.equal(levelUpBlocker(state), 'max', 'höchstes Level');
  assert.equal(nextLevelCost(state), null);
  assert.equal(levelUp(state), null);
  assert.equal(state.shopLevel, MAX_LEVEL);
});

// R3 – ersetzt „Level 26 ist ungültig“ und die Zeile „Level N gibt es“, die
// bisher jedes neue Level in tests/save.test.js ergänzt hat
test('Spielstand: jedes Level von 1 bis zum höchsten ist gültig, eins darüber nicht', () => {
  const valid = (level) => {
    const state = createNewGame();
    state.shopLevel = level;
    return isValidState(state);
  };
  for (let level = 1; level <= MAX_LEVEL; level++) assert.equal(valid(level), true, `Level ${level}`);
  assert.equal(valid(MAX_LEVEL + 1), false, `Level ${MAX_LEVEL + 1} gibt es nicht`);
});

// R4 – Hildes Satz zum Meilenstein steht im Brief zum ersten Level des nächsten
// Kapitels (v0.77.0); ein Kapitel, das noch läuft, darf ihn noch offen lassen
test('Geschichte: Jedes abgeschlossene Kapitel hat seinen Meilenstein-Satz', () => {
  for (const chapter of CHAPTERS) {
    if (chapter.to < MAX_LEVEL) assert.ok(chapter.text, `${chapter.name}: Meilenstein-Satz`);
  }
});
