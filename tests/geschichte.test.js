// v0.71.0: Die Geschichte des Ortes, neu erzählt (Story „Bewohner je Bereich“,
// Tobias, Chat 42). Hilde und sechs Meister, je einer für einen Bereich des
// Katalogs, geben alle Aufträge; vier Kapitel von der Siedlung zur Stadt;
// die Geschenke bis Level 10 bringen die Meister; die Eigenarten kommen selten
// („Wenn man 5x etwas mit dem Knie liest ist das ein wenig zu viel“).

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BUILDINGS, BUILD_TABS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import { LEVELS, MAX_LEVEL } from '../src/core/data/levels.js';
import { CHAPTERS, PEOPLE, chapterEndedBefore, chapterOf, fullName, personOf, questTalk, teacherTalk } from '../src/core/data/story.js';
import { SAVE_VERSION, deserializeGame, serializeGame } from '../src/core/save.js';
import { createNewGame } from '../src/core/state.js';
import { levelUpLetter } from '../src/ui/letters.js';
import { giftFromText, personIcon, teacherOf } from '../src/ui/levels.js';
// v0.77.1: Inhalte bis Level 25 wörtlich, neue Level ändern das nicht (tests/bis25.js)
import { BIS } from './bis25.js';

const levels = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1);
const quests = levels.flatMap((level) => LEVELS[level].quests.map((q) => ({ ...q, level })));
// alle Texte der Geschichte: Geschichte je Level, Lehrmeister, Aufträge, Meilensteine
const allTexts = [
  ...levels.map((l) => LEVELS[l].story),
  ...levels.map((l) => LEVELS[l].teacher.text),
  ...quests.map((q) => q.text),
  ...CHAPTERS.map((c) => c.text),
];

test('Sieben Figuren: Hilde für den Ort und je ein Meister für jeden Bereich des Katalogs', () => {
  assert.deepEqual(
    Object.values(PEOPLE).map(fullName),
    ['Bürgermeisterin Hilde', 'Zimmermann Jakob', 'Steinmetzin Berta', 'Schmied Konrad', 'Heilerin Agnes', 'Uhrmacher Kaspar', 'Magier Ambrosius'],
  );
  const areas = Object.values(PEOPLE).map((p) => p.area).filter(Boolean);
  assert.deepEqual(areas.sort(), BUILD_TABS.map((t) => t.id).sort(), 'jeder Bereich hat genau einen Meister');
  assert.deepEqual(
    Object.values(PEOPLE).map((p) => p.arrives),
    [1, 1, 2, 3, 7, 9, 15],
    'Hilde und Jakob sind von Anfang an da, dann Berta, Konrad, Agnes, Kaspar, Ambrosius',
  );
  assert.equal(personOf('Schmied Konrad'), PEOPLE.konrad);
  assert.equal(personOf('Torwächter Ulrich'), null);
});

test('Die Zeichen der Figuren sind Gesichter, keine Gebäude-Zeichen', () => {
  const icons = Object.values(PEOPLE).map((p) => p.icon);
  assert.equal(new Set(icons).size, icons.length, 'jede Figur hat ihr eigenes Zeichen');
  const buildingIcons = new Set(Object.values(BUILDINGS).map((b) => b.icon));
  for (const p of Object.values(PEOPLE)) assert.ok(!buildingIcons.has(p.icon), `${p.name}: ${p.icon} ist schon ein Gebäude`);
  assert.equal(personIcon('Heilerin Agnes'), '👩‍⚕️');
  assert.equal(personIcon('Unbekannt'), '🧑');
});

test('Alle Aufträge kommen von den sieben Figuren, und nur von denen, die schon im Ort wohnen', () => {
  for (const q of quests) {
    const person = personOf(q.from);
    assert.ok(person, `Level ${q.level}: ${q.from} gehört nicht zu den Figuren`);
    assert.ok(person.arrives <= q.level, `Level ${q.level}: ${person.name} kommt erst auf Level ${person.arrives}`);
  }
  // Tobias (Chat 42, Runde 2): „5. so lassen“ – Hilde gibt 21 von 87 Aufträgen
  const quests25 = quests.filter((q) => q.level <= BIS); // die Aufträge bis Level 25
  const count = Object.fromEntries(Object.values(PEOPLE).map((p) => [p.name, quests25.filter((q) => personOf(q.from) === p).length]));
  // v0.73.0: Level 23 – Agnes zwei Aufträge, Hilde und Jakob je einen
  // v0.76.0: Level 24 – Konrad zwei Aufträge, Kaspar und Hilde je einen
  // v0.77.0: Level 25 – Hilde zwei Aufträge, Kaspar und Konrad je einen
  assert.deepEqual(count, { Hilde: 25, Jakob: 10, Berta: 8, Konrad: 15, Agnes: 21, Kaspar: 11, Ambrosius: 9 });
  assert.equal(quests25.length, 99);
});

test('Jedes Level hat einen Lehrmeister, der dann schon im Ort wohnt; wer ankommt, ist Lehrmeister seines Levels', () => {
  for (const level of levels) {
    const teacher = personOf(LEVELS[level].teacher?.from);
    assert.ok(teacher && LEVELS[level].teacher.text, `Level ${level} hat einen Lehrmeister mit Satz`);
    assert.ok(teacher.arrives <= level, `Level ${level}: ${teacher.name} wohnt schon im Ort`);
    assert.ok(LEVELS[level].quests.some((q) => personOf(q.from) === teacher), `Level ${level}: ${teacher.name} gibt mindestens einen Auftrag`);
  }
  for (const p of Object.values(PEOPLE)) {
    if (p === PEOPLE.hilde) continue;
    assert.equal(personOf(LEVELS[p.arrives].teacher.from), p, `${p.name} zeigt auf Level ${p.arrives} sein Handwerk`);
  }
  assert.deepEqual(teacherOf(3), { icon: '👨‍🏭', name: 'Konrad', text: LEVELS[3].teacher.text });
  assert.equal(teacherOf(99), null);
});

test('Vier Kapitel ohne Lücke von Level 1 bis 25, je mit Meilenstein; Hilde feiert ihn beim Aufstieg ins nächste Kapitel', () => {
  assert.deepEqual(
    CHAPTERS.filter((c) => c.from <= BIS).map((c) => [c.name, c.from, c.to, c.milestone]),
    [
      ['Die Siedlung', 1, 6, 'Ortsschild'],
      ['Das Dorf', 7, 12, 'Marktrecht'],
      ['Der Marktflecken', 13, 18, 'Fest mit dem Herzog'],
      ['Die Stadt', 19, 25, 'Stadtrecht'],
    ],
  );
  for (let i = 1; i < CHAPTERS.length; i++) assert.equal(CHAPTERS[i].from, CHAPTERS[i - 1].to + 1);
  for (const level of levels) assert.ok(chapterOf(level), `Level ${level} gehört zu einem Kapitel`);
  assert.equal(chapterOf(13).number, 3);
  assert.deepEqual(
    levels.filter((l) => l <= BIS && chapterEndedBefore(l)),
    [7, 13, 19],
    'Ortsschild, Marktrecht und Fest mit dem Herzog; das Stadtrecht kommt nach Level 25',
  );
  // Level 5 und 6 passen zum Dorf (vorher „Der Markt“, „Das Stadttor“)
  assert.equal(LEVELS[5].name, 'Die ersten Händler');
  assert.equal(LEVELS[6].name, 'Das Dorftor');
});

test('Geschenke bis Level 10 bringt der Meister des Rohstoffs mit oder als Dank (Tobias: „Die überbringen eventuell die meister als dank“)', () => {
  // in welchem Bereich ein Rohstoff verarbeitet wird: Samen wachsen im Beet („Erde“)
  const RAW_AREA = { holzstamm: 'holz', felsbrocken: 'stein', eisenerz: 'eisen' };
  const areaOfRaw = (type) => (ITEMS[type].grows ? 'kraeuter' : RAW_AREA[type]);
  for (const level of levels) {
    const { gift, giftBy } = LEVELS[level];
    if (!gift) {
      assert.equal(giftBy, undefined, `Level ${level}: kein Geschenk, also auch kein Überbringer`);
      continue;
    }
    const person = personOf(giftBy?.from);
    assert.ok(person && person.arrives <= level, `Level ${level}: wer das Geschenk bringt, wohnt schon im Ort`);
    const [type] = Object.keys(gift);
    assert.equal(person.area, areaOfRaw(type), `Level ${level}: ${ITEMS[type].name} passt zu ${person.name}`);
    assert.equal(giftBy.thanks, person.arrives !== level, `Level ${level}: bei der Ankunft mitgebracht, danach als Dank`);
  }
  assert.equal(giftFromText(2), 'mitgebracht von Berta');
  assert.equal(giftFromText(4), 'von Konrad als Dank');
  assert.equal(giftFromText(11), '');
});

test('Sachlicher Ton: jede Eigenart höchstens zweimal, die alten Bewohner kommen nicht mehr vor', () => {
  // Tobias (Chat 42): „Wenn man 5x etwas mit dem Knie liest ist das ein wenig zu viel“
  for (const word of ['Knie', 'Gertrud', 'beurkund', 'Brennholz', 'pünktlich', 'vergess']) {
    const n = allTexts.filter((t) => t.includes(word)).length;
    assert.ok(n <= 2, `„${word}“ kommt ${n}× vor`);
  }
  // Tobias (Chat 42, Runde 1): „4. Fallen ganz weg“
  for (const name of ['Grete', 'Marta', 'Anton', 'Ulrich', 'Klara', 'Hannes', 'Frieda']) {
    assert.ok(!allTexts.some((t) => t.includes(name)), `${name} kommt noch vor`);
  }
});

test('Schriftrolle zum Aufstieg auf Level 7: Ortsschild, Leinsamen mitgebracht; danach spricht Agnes selbst', () => {
  const state = createNewGame(1);
  state.shopLevel = 7;
  state.playerName = 'Tobias';
  const letter = levelUpLetter(state, { level: 7, gift: { leinsamen: 1 } });
  const rows = letter.rows.map((r) => `${r.label}: ${r.text}`);
  assert.ok(rows[0].startsWith('Ortsschild: „Wir haben wieder eine Mauer und ein Tor.') && rows[0].endsWith('Jetzt beginnt Kapitel 2: „Das Dorf“.'), rows[0]);
  // v0.72.0: Der Satz des Meisters steht nicht mehr im Brief – er spricht nach „✓ Gelesen“ selbst
  assert.ok(!rows.some((r) => r.startsWith('Agnes:')), rows.join(' | '));
  assert.deepEqual(teacherTalk(7), [{ who: 'agnes', text: LEVELS[7].teacher.text }]);
  assert.ok(teacherTalk(7)[0].text.startsWith('Ich bin Agnes, Heilerin.'));
  for (const level of Object.keys(LEVELS).map(Number)) assert.equal(teacherTalk(level).length, 1, `Level ${level}: ein Meister spricht`);
  assert.ok(rows.includes('Geschenk: 1 Leinsamen liegt im Laden-Lager – mitgebracht von Agnes'), rows.join(' | '));
  const eight = levelUpLetter(state, { level: 8, gift: { ringelblumensamen: 1 } });
  assert.ok(!eight.rows.some((r) => r.icon.emoji === '🏁'), 'Meilensteine nur am Anfang eines Kapitels');
});

test('Spielstand-Format 23: nichts umzuwandeln, ein angefangener Auftrag bleibt gültig', () => {
  assert.ok(SAVE_VERSION >= 23); // v0.72.0: Format 24
  const state = createNewGame(1);
  state.shopLevel = 22;
  state.quest = { index: 2, xp: 0 };
  const old = JSON.parse(serializeGame(state));
  old.saveVersion = 22;
  const loaded = deserializeGame(JSON.stringify(old));
  assert.equal(loaded.migratedFrom, 22, 'main.js zeigt die Neuigkeiten');
  assert.deepEqual(loaded.state.quest, { index: 2, xp: 0 });
  assert.equal(LEVELS[22].quests[2].from, 'Zimmermann Jakob', 'Auftrag 3 von Level 22: Jakobs Hobel wie vorher');
  assert.equal(deserializeGame(serializeGame(loaded.state)).migratedFrom, undefined);
});

// v0.72.0 „Der neue Anfang“ (Tobias, Chat 42)
test('Gespräche zu Aufträgen in Level 1: Jakob zeigt die Stäbe, Hilde fragt „Du bleibst doch?“ vor ihrem Zaun', () => {
  const staebe = questTalk(1, 1);
  assert.equal(staebe.guide, 'staebe');
  assert.ok(LEVELS[1].quests[1].items.holzstab > 0 && personOf(LEVELS[1].quests[1].from) === PEOPLE.jakob, 'der zweite Auftrag sind Jakobs Stäbe');
  assert.ok(staebe.talk[0].text.includes('Stäbe') && staebe.talk.every((l) => l.who === 'jakob'));
  const stay = questTalk(1, 2);
  assert.equal(stay.guide, undefined);
  assert.ok(stay.talk.every((l) => l.who === 'hilde'));
  assert.ok(stay.talk[0].text.includes('neues Dach'), 'der Zaun kommt erst danach');
  assert.ok(stay.talk[1].text.startsWith('Du bleibst doch, {name}?'));
  assert.ok(LEVELS[1].quests[2].text.startsWith('Schön, dass du bleibst'), 'Hildes Zaun-Auftrag antwortet darauf');
  assert.equal(questTalk(1, 0), null);
  assert.equal(questTalk(2, 1), null);
});
