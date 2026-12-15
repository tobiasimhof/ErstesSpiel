// v0.75.0: Die Lehrstunden der Meister (Tobias, Chat 42: „ich zeig dir wie man
// das macht“; Chat 44: „Du kannst gerne anfangen mit v74 und v75“). Berta,
// Konrad, Agnes, Kaspar und Ambrosius führen beim ersten Gebäude ihres
// Bereichs mit Pfeil durch den Bau; angeboten nach dem Aufstieg, in der
// Chronik wiederholbar. Geprüft wird hier, was ohne Browser geht.
import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES } from '../src/core/data/tutorial.js';
import { BUILDINGS } from '../src/core/data/buildings.js';
import { LEVELS } from '../src/core/data/levels.js';
import { PEOPLE, personKeyOf } from '../src/core/data/story.js';
import { advanceTutorial, doneEvents, isValidTutorial, lessonAt, noteTutorial, skipTutorialStep, startGuide, startLesson, tutorialStep } from '../src/core/tutorial.js';
import { createNewGame } from '../src/core/state.js';
import { findFreeSpot, placeBuilding } from '../src/core/buildings.js';
import { deserializeGame, isValidState, serializeGame } from '../src/core/save.js';
import { addRawToSource } from '../src/core/production.js';

const LESSONS = ['berta', 'konrad', 'agnes', 'kaspar', 'ambrosius'];

// Ein Gebäude auf einen freien Platz setzen
function build(state, type) {
  const spot = findFreeSpot(state, type, 0, 20, 12);
  return placeBuilding(state, type, spot.x, spot.y, 0);
}

// Ein Spiel auf dem Level, in dem der Meister ankommt, ohne laufende Führung
function gameAt(level) {
  const state = createNewGame(7);
  state.shopLevel = level;
  state.tutorial = null;
  return state;
}

test('Fünf Lehrstunden: je ein Meister auf seinem Ankunftslevel, er ist dort der Lehrer', () => {
  for (const key of LESSONS) {
    const lesson = GUIDES[key];
    assert.equal(lesson.who, key);
    assert.equal(lesson.level, PEOPLE[key].arrives, `${key}: Ankunft`);
    assert.equal(personKeyOf(LEVELS[lesson.level].teacher.from), key, `${key}: Lehrer auf Level ${lesson.level}`);
    assert.equal(lessonAt(lesson.level), key);
    assert.equal(lesson.title, 'Lehrstunde');
    for (const text of [lesson.offer, lesson.decline, ...lesson.end.map((l) => l.text)]) assert.ok(text.length > 10 && text.length < 200, text);
    assert.ok(lesson.offer.startsWith('Soll ich dir'), lesson.offer);
    assert.ok(lesson.decline.includes('Chronik'), `${key}: sagt, wo man die Lehrstunde wiederfindet`);
    // Das erste Gebäude ist auf diesem Level neu
    const first = doneEvents(lesson.steps[0]).find((e) => e.startsWith('steht:')).slice(6);
    assert.equal(BUILDINGS[first].level, lesson.level, `${key}: ${first}`);
  }
  assert.deepEqual([2, 3, 7, 9, 15].map(lessonAt), LESSONS);
  assert.equal(lessonAt(1), null, 'Jakobs Lektion kommt mit seinem Auftrag');
  assert.equal(lessonAt(4), null);
  assert.equal(GUIDES.staebe.level, 1, 'in der Chronik bei Level 1');
});

test('Die Geschenke der Meister werden in der Lehrstunde eingelegt bzw. gesät', () => {
  const uses = (key, event) => GUIDES[key].steps.some((s) => doneEvents(s).includes(event));
  assert.ok(uses('berta', 'einlegen:steinbruch') && LEVELS[2].gift.felsbrocken === 1);
  assert.ok(uses('konrad', 'einlegen:schmelzhuette') && LEVELS[3].gift.eisenerz === 1);
  assert.ok(uses('agnes', 'saeen:leinsamen') && LEVELS[7].gift.leinsamen === 1);
});

test('Bertas Lehrstunde: Steinbruch, Felsbrocken, Steinblöcke, Steinmetz bis zur ersten Steinplatte', () => {
  const state = gameAt(2);
  assert.equal(startGuide(state, 'berta'), true);
  assert.deepEqual(state.tutorial, { step: 0, seen: [], review: false, guide: 'berta' });
  assert.ok(isValidState(state));
  assert.deepEqual(deserializeGame(serializeGame(state)).state.tutorial, state.tutorial);
  assert.equal(tutorialStep(state).id, 'steinbruch');
  assert.equal(tutorialStep(state).hints.at(-1).target, '#btn-build', 'erst „🔨 Bauen“');
  assert.ok(build(state, 'steinbruch'));
  assert.equal(advanceTutorial(state), 'next');
  assert.equal(tutorialStep(state).id, 'felsbrocken');
  assert.equal(advanceTutorial(state), null, 'wartet aufs Einlegen');
  assert.equal(noteTutorial(state, 'einlegen:steinbruch'), 'next');
  assert.equal(tutorialStep(state).id, 'steinbloecke');
  state.storage.steinblock = 29;
  assert.equal(advanceTutorial(state), null);
  state.storage.steinblock = 30;
  assert.equal(advanceTutorial(state), 'next', '30 Steinblöcke reichen für einen Steinmetz');
  assert.equal(tutorialStep(state).id, 'steinmetz');
  assert.ok(build(state, 'steinmetz'));
  assert.equal(advanceTutorial(state), null, 'gebaut ist noch nicht verbunden');
  state.produced.steinplatte = 1;
  assert.equal(advanceTutorial(state), 'finished');
  assert.equal(state.tutorial, null);
});

test('Konrad endet mit dem ersten Eisen aus der Schmiede, Agnes mit dem ersten Verband, Ambrosius braucht Feuer', () => {
  // Konrad: Bleche (die Schmiede macht sie zuerst) oder Stangen
  const k = gameAt(3);
  startGuide(k, 'konrad');
  k.tutorial.step = 3;
  k.produced.eisenblech = 1;
  assert.equal(advanceTutorial(k), 'finished');
  // Agnes: Säen erledigt den Schritt auch über die Fabrik (es wächst etwas)
  const a = gameAt(7);
  startGuide(a, 'agnes');
  const beet = build(a, 'beet');
  assert.equal(advanceTutorial(a), 'next');
  assert.equal(tutorialStep(a).id, 'saeen');
  beet.prod.crop = 'leinsamen';
  assert.equal(advanceTutorial(a), 'next');
  assert.equal(tutorialStep(a).id, 'erntebank');
  assert.ok(tutorialStep(a).hints.at(-1).text.includes('30 Minuten'));
  assert.equal(noteTutorial(a, 'bauen:flachsbreche'), 'next');
  assert.equal(tutorialStep(a).id, 'ernten');
  assert.ok(tutorialStep(a).hints.some((h) => h.when === 'ripe:beet' && h.target === 'building:beet'));
  assert.equal(noteTutorial(a, 'einlegen:flachsbreche'), 'next');
  a.produced.verband = 1;
  assert.equal(advanceTutorial(a), 'finished');
  // Ambrosius: ohne Holzkohle im Feuerfach geht es nicht weiter
  const m = gameAt(15);
  startGuide(m, 'ambrosius');
  const kessel = build(m, 'zauberkessel');
  assert.equal(advanceTutorial(m), 'next');
  assert.equal(tutorialStep(m).id, 'feuer');
  assert.equal(advanceTutorial(m), null);
  kessel.prod.fuel = 20;
  assert.equal(advanceTutorial(m), 'next');
  assert.equal(tutorialStep(m).id, 'traumtrank');
  // Kaspar: zwei Eingänge – der Pfeil zeigt auf den ersten ohne Band (src/ui/tutorial.js)
  const kaspar = GUIDES.kaspar.steps.at(-1);
  assert.ok(kaspar.hints.some((h) => h.target === 'port:schreibstube:in' && h.text.includes('zwei blaue Pfeile')));
});

test('Lehrstunde aus der Chronik: schon gemacht → Ansehen (Fabrik zählt nicht), sonst wie neu', () => {
  // Wer schon Steinplatten macht, sieht sie sich an
  const done = gameAt(5);
  build(done, 'steinbruch');
  done.produced.steinplatte = 40;
  done.tutorial = { step: 2, seen: [], review: false, guide: 'staebe' };
  assert.equal(startLesson(done, 'berta'), true, 'eine laufende Führung endet dafür');
  assert.deepEqual(done.tutorial, { step: 0, seen: [], review: true, guide: 'berta' });
  assert.equal(advanceTutorial(done), null, 'der Steinbruch steht schon – beim Ansehen zählt das nicht');
  assert.equal(noteTutorial(done, 'bauen:steinbruch'), 'next', 'aber selbst gebaut zählt');
  assert.equal(skipTutorialStep(done), 'next');
  assert.equal(tutorialStep(done).id, 'steinbloecke');
  // Wer sie abgelehnt hat und noch keine Platte hat, macht sie richtig
  const fresh = gameAt(2);
  assert.equal(startLesson(fresh, 'berta'), true);
  assert.equal(fresh.tutorial.review, false);
  // … und fängt bei dem an, was noch fehlt: Steinbruch steht und arbeitet schon
  const half = gameAt(2);
  addRawToSource(build(half, 'steinbruch'), 'felsbrocken');
  assert.equal(startLesson(half, 'berta'), true);
  assert.equal(tutorialStep(half).id, 'steinbloecke');
  // Jakobs Lektion: beim Ansehen zählt das Umstellen selbst
  const jakob = gameAt(4);
  build(jakob, 'saegewerk').prod.recipe = 'holzstab';
  jakob.produced.holzplatte = 5;
  assert.equal(startLesson(jakob, 'staebe'), true);
  assert.equal(jakob.tutorial.review, true);
  assert.equal(noteTutorial(jakob, 'rezept:holzstab'), 'finished');
  // Unbekanntes und die Einführung gehen hier nicht
  assert.equal(startLesson(gameAt(2), 'quatsch'), false);
  assert.equal(startLesson(gameAt(2), 'einfuehrung'), false);
});

test('Spielstand prüft die Lehrstunden', () => {
  assert.ok(isValidTutorial({ step: 3, seen: ['einlegen:steinbruch'], review: false, guide: 'berta' }));
  assert.ok(!isValidTutorial({ step: 4, seen: [], review: false, guide: 'berta' }), 'Berta hat 4 Schritte');
  assert.ok(isValidTutorial({ step: 4, seen: ['saeen:leinsamen', 'bauen:flachsbreche'], review: true, guide: 'agnes' }));
  assert.ok(!isValidTutorial({ step: 0, seen: ['bauen:quatsch'], review: false, guide: 'agnes' }), 'unbekanntes Ereignis');
});
