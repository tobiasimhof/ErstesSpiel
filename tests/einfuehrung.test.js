// v0.52.0: Einführung mit Bürgermeisterin Hilde (Tobias, Chat 29: „man die
// Schritte überspringen kann oder ganz beenden … oder man macht sie und durch
// das erledigen, springt der Schritt zum nächsten Schritt, quasi als
// interaktive Anleitung“). Hier: die Schritte als Daten, wann ein Schritt
// erledigt ist, Überspringen, Beenden, Ansehen und das Spielstand-Format 20.
// v0.72.0 „Der neue Anfang“: Vorspann als Gespräch, altes Sägewerk, Jakob,
// Jakobs Lektion „Stäbe“ (Führungen) und Format 24.

import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES, TUTORIAL, TUTORIAL_FIRST_CUSTOMER_SECONDS } from '../src/core/data/tutorial.js';
import { PEOPLE } from '../src/core/data/story.js';
import { BUILDINGS } from '../src/core/data/buildings.js';
import { ITEMS } from '../src/core/data/items.js';
import {
  TUTORIAL_STEPS,
  advanceTutorial,
  endTutorial,
  isValidTutorial,
  nextStockedCustomerIn,
  noteTutorial,
  skipTutorialStep,
  startGuide,
  startTutorial,
  tutorialStep,
} from '../src/core/tutorial.js';
import { OLD_SAWMILL, createNewGame, findBuilding } from '../src/core/state.js';
import { SAVE_VERSION, deserializeGame, isValidState, serializeGame } from '../src/core/save.js';
import { createStressFactory } from '../src/core/belastungstest.js';
import { fillCounter, setCounterAmount, setCounterItem } from '../src/core/market.js';
import { loadInput } from '../src/core/production.js';
import { buildBeltPath, applyBeltPath, extendTrace } from '../src/core/belts.js';
import { moveBuilding } from '../src/core/buildings.js';
import { simulate } from '../src/core/sim.js';
import { setRecipe } from '../src/core/production.js';

const ids = () => TUTORIAL.map((s) => s.id);

test('Die Einführung hat die 10 besprochenen Schritte, jeder mit Ereignis und Hinweisen oder Gespräch', () => {
  assert.equal(TUTORIAL_STEPS, 10);
  assert.deepEqual(ids(), ['vorspann', 'einlegen', 'verschieben', 'band', 'lager', 'theke', 'haendler', 'saegewerk', 'jakob', 'auftrag']);
  assert.equal(GUIDES.einfuehrung.steps, TUTORIAL);
  // v0.75.0: dazu no, in, out, ripe, has, catalog, catalogtab (Lehrstunden) bzw. catalog:, area:
  const when = /^!?(info:[a-z]+|place:[a-z]+|mode:[a-z]+|tool|shop(:[a-z]+)?|picker|amount|modal|stocked|belts|nosaw|sawin|sawout|(no|in|out|ripe|has):[a-z]+|catalog|catalogtab:[a-z]+)$/;
  const targets = /^(building:[a-z]+|port:[a-z]+:(in|out)|#[a-z-]+|info:[a-z:]+|recipe:[a-z]+|tool:[a-z]+|tab:[a-z]+|counter:(ware|stocked)|pick:[a-z]+|amount:ok|buy:[a-z]+|catalog:[a-z]+|area:[a-z]+)$/;
  for (const [name, guide] of Object.entries(GUIDES)) {
    assert.ok(PEOPLE[guide.who], `${name}: führt eine Person aus story.js`);
    assert.ok(guide.end.length > 0 && guide.end.every((l) => PEOPLE[l.who]), `${name}: Schlusssatz`);
    for (const step of guide.steps) {
      // v0.75.0: ein Ereignis oder eine Liste (eines genügt)
      const done = Array.isArray(step.done) ? step.done : [step.done];
      assert.ok(done.length > 0 && done.every((e) => typeof e === 'string' && e.length > 0), step.id);
      if (step.talk) {
        assert.ok(step.talk.every((l) => (l.who === null || PEOPLE[l.who]) && l.text.length > 5 && l.text.length < 200), `${step.id}: Gespräch`);
        continue;
      }
      assert.ok(step.hints.length > 0, step.id);
      assert.equal(step.hints.at(-1).when, undefined, `${step.id}: die letzte Zeile gilt immer`);
      for (const hint of step.hints) {
        assert.ok(hint.text.length > 10 && hint.text.length < 200, `${step.id}: kurzer Text (${hint.text})`);
        if (hint.when) for (const part of hint.when.split('&')) assert.match(part, when, step.id);
        if (hint.target) assert.match(hint.target, targets, step.id);
        const [kind, type] = (hint.target ?? '').split(':');
        if (kind === 'building' || kind === 'port' || kind === 'catalog') assert.ok(BUILDINGS[type], `${step.id}: Gebäude ${type}`);
        if (kind === 'pick' || kind === 'buy') assert.ok(ITEMS[type], `${step.id}: Ware ${type}`);
      }
    }
  }
  // Zahlen kommen aus den Tabellen
  const einlegen = TUTORIAL[1].hints.at(-1).text;
  assert.ok(einlegen.includes(String(BUILDINGS.holzfaeller.production.amount)), einlegen);
});

test('Neues Spiel: die Einführung beginnt mit dem Vorspann, alte Spielstände bekommen keine (Format 20)', () => {
  assert.ok(SAVE_VERSION >= 20); // v0.55.0: Format 21 (Feuerfach)
  const state = createNewGame(1);
  assert.deepEqual(state.tutorial, { step: 0, seen: [], review: false });
  assert.equal(tutorialStep(state).id, 'vorspann');
  // v0.72.0: Im echten Spiel steht das alte Sägewerk schon da (die Regeltests starten ohne es)
  assert.ok(!state.buildings.some((b) => b.type === 'saegewerk'));
  const story = createNewGame(1, { oldSawmill: true });
  const saw = story.buildings.find((b) => b.type === 'saegewerk');
  assert.ok(saw && saw.x === OLD_SAWMILL.x && saw.y === OLD_SAWMILL.y && saw.rot === 0 && saw.prod.recipe === 'holzplatte', JSON.stringify(saw));
  assert.equal(story.buildings.length, 3);
  assert.ok(isValidState(story));
  const loaded = deserializeGame(serializeGame(state));
  assert.deepEqual(loaded.state.tutorial, state.tutorial);
  // Tobias' Fabrik (Format 19) startet sie nicht von selbst
  const old = createNewGame(2);
  old.shopLevel = 13;
  delete old.tutorial;
  const migrated = deserializeGame(JSON.stringify({ saveVersion: 19, savedAt: 1, state: old }));
  assert.ok(migrated);
  assert.equal(migrated.migratedFrom, 19);
  assert.equal(migrated.state.tutorial, null);
  assert.equal(migrated.state.shopLevel, 13);
  // Der Belastungstest hat keine
  assert.equal(createStressFactory().tutorial, null);
});

test('Spielstand prüft die Einführung', () => {
  assert.ok(isValidTutorial(null));
  assert.ok(isValidTutorial({ step: 3, seen: ['vorspann', 'kaufen:holzstamm'], review: true }));
  assert.ok(isValidTutorial({ step: 9, seen: [], review: false }));
  assert.ok(!isValidTutorial({ step: 10, seen: [], review: false }), 'Schritt zu groß');
  assert.ok(isValidTutorial({ step: 0, seen: [], review: false, guide: 'staebe' }), 'Jakobs Lektion');
  assert.ok(!isValidTutorial({ step: 1, seen: [], review: false, guide: 'staebe' }), 'Lektion hat nur einen Schritt');
  assert.ok(!isValidTutorial({ step: 0, seen: [], review: false, guide: 'quatsch' }), 'unbekannte Führung');
  assert.ok(!isValidTutorial({ step: 0, seen: [], review: false, guide: 'einfuehrung' }), 'die Einführung steht ohne guide');
  assert.ok(!isValidTutorial({ step: 1, seen: ['brief'], review: false }), 'den Brief gibt es nicht mehr');
  assert.ok(!isValidTutorial({ step: -1, seen: [], review: false }));
  assert.ok(!isValidTutorial({ step: 1, seen: ['quatsch'], review: false }), 'unbekanntes Ereignis');
  assert.ok(!isValidTutorial({ step: 1, seen: ['vorspann', 'vorspann'], review: false }), 'doppelt');
  assert.ok(!isValidTutorial({ step: 1, seen: [] }), 'ohne review');
  assert.ok(!isValidTutorial(undefined));
  const state = createNewGame(1);
  state.tutorial = { step: 'zwei', seen: [], review: false };
  assert.ok(!isValidState(state));
});

test('Schritte erledigen: durchs Tun geht es weiter, am Ende ist die Einführung fertig', () => {
  const state = createNewGame(4, { oldSawmill: true });
  const wood = state.buildings.find((b) => b.type === 'holzfaeller');
  const portal = state.buildings.find((b) => b.type === 'versandportal');
  const saw = state.buildings.find((b) => b.type === 'saegewerk');
  assert.equal(noteTutorial(state, 'vorspann'), 'next');
  assert.equal(tutorialStep(state).id, 'einlegen');
  // falsches Gebäude zählt nicht
  assert.equal(noteTutorial(state, 'einlegen:steinbruch'), null);
  assert.ok(loadInput(state, wood));
  assert.equal(noteTutorial(state, 'einlegen:holzfaeller'), 'next');
  assert.equal(tutorialStep(state).id, 'verschieben');
  // Portal neben das Holzfällerlager (2 Felder Platz) und ein Band dazwischen
  assert.ok(moveBuilding(state, portal.id, wood.x + 4, wood.y, 0));
  assert.equal(noteTutorial(state, 'verschieben:versandportal'), 'next');
  assert.equal(tutorialStep(state).id, 'band');
  assert.equal(advanceTutorial(state), null, 'noch nichts angekommen');
  let trace = [];
  for (const x of [wood.x + 2, wood.x + 3]) trace = extendTrace(trace, { x, y: wood.y });
  applyBeltPath(state, buildBeltPath(state, trace));
  simulate(state, 20);
  assert.ok(findBuilding(state, portal.id).prod.shipped > 0, 'Holzblöcke sind angekommen');
  assert.equal(advanceTutorial(state), 'next');
  assert.equal(tutorialStep(state).id, 'lager');
  assert.equal(noteTutorial(state, 'laden:theken'), null, 'nur der Reiter Lager zählt');
  assert.equal(noteTutorial(state, 'laden:lager'), 'next');
  assert.equal(tutorialStep(state).id, 'theke');
  setCounterItem(state, 0, 'holzblock');
  assert.ok(fillCounter(state, 0, 5) > 0);
  assert.equal(advanceTutorial(state), null, 'noch kein Kunde');
  simulate(state, 20);
  assert.ok(state.market.nextSaleId > 1, 'ein Kunde hat gekauft');
  assert.equal(advanceTutorial(state), 'next');
  assert.equal(tutorialStep(state).id, 'haendler');
  assert.equal(noteTutorial(state, 'kaufen:holzstamm'), 'next');
  // v0.72.0: das alte Sägewerk – ein Abzweig vom Band am Holzfällerlager in
  // seinen Eingang, von seinem Ausgang zurück aufs Band vor dem Portal
  assert.equal(tutorialStep(state).id, 'saegewerk');
  assert.equal(advanceTutorial(state), null, 'noch kein Brett');
  const lay = (points) => {
    let t = [];
    for (const [x, y] of points) t = extendTrace(t, { x, y });
    applyBeltPath(state, buildBeltPath(state, t));
  };
  lay([[12, 6], [12, 7], [12, 8], [12, 9], [12, 10], [12, 11], [13, 11]]);
  lay([[15, 11], [15, 10], [15, 9], [15, 8], [15, 7], [14, 7], [13, 7], [13, 6]]);
  assert.deepEqual(state.belts['12,6'].outs.sort(), ['E', 'S'], 'das Band teilt sich');
  assert.deepEqual(state.belts['12,11'].outs, ['E'], 'in den Eingang des Sägewerks');
  wood.prod.loaded = true; // Nachschub, falls der Holzstamm aufgebraucht ist
  simulate(state, 90);
  assert.ok((state.produced.holzplatte ?? 0) > 0, `das alte Sägewerk hat Bretter gemacht (${JSON.stringify(saw.prod)})`);
  assert.equal(advanceTutorial(state), 'next');
  assert.equal(tutorialStep(state).id, 'jakob');
  assert.equal(noteTutorial(state, 'jakob'), 'next', 'Jakobs Gespräch ist zu Ende');
  assert.equal(tutorialStep(state).id, 'auftrag');
  assert.equal(noteTutorial(state, 'level'), 'finished');
  assert.equal(state.tutorial, null);
  assert.equal(noteTutorial(state, 'level'), null, 'danach passiert nichts mehr');
});

test('Wer vorauseilt, wird nicht aufgehalten: Erledigtes wird übersprungen', () => {
  const state = createNewGame(5);
  noteTutorial(state, 'vorspann');
  // schon beim Händler gekauft und den Laden geöffnet, bevor der Schritt dran ist
  noteTutorial(state, 'kaufen:holzstamm');
  noteTutorial(state, 'laden:lager');
  assert.equal(tutorialStep(state).id, 'einlegen');
  noteTutorial(state, 'einlegen:holzfaeller');
  noteTutorial(state, 'verschieben:versandportal');
  assert.equal(tutorialStep(state).id, 'band');
  // Portal direkt am Ausgang: es kommt ohne Band etwas an → „band“ und „lager“ fallen weg
  state.buildings.find((b) => b.type === 'versandportal').prod.shipped = 3;
  assert.equal(advanceTutorial(state), 'next');
  assert.equal(tutorialStep(state).id, 'theke');
});

test('„Weiter ›“ überspringt, „Einführung beenden“ beendet', () => {
  const state = createNewGame(6);
  for (let i = 1; i < TUTORIAL_STEPS; i++) {
    assert.equal(skipTutorialStep(state), 'next');
    assert.equal(state.tutorial.step, i);
  }
  assert.equal(skipTutorialStep(state), 'finished');
  assert.equal(state.tutorial, null);
  assert.equal(skipTutorialStep(state), null);
  const other = createNewGame(7);
  skipTutorialStep(other);
  endTutorial(other);
  assert.equal(other.tutorial, null);
  assert.equal(tutorialStep(other), null);
});

test('„🎓 Einführung ansehen“: in einer laufenden Fabrik zählen Lieferungen und Verkäufe nicht', () => {
  const state = createNewGame(8);
  endTutorial(state);
  // eine Fabrik, die schon liefert und verkauft
  state.buildings.find((b) => b.type === 'versandportal').prod.shipped = 500;
  state.market.nextSaleId = 300;
  startTutorial(state);
  assert.deepEqual(state.tutorial, { step: 0, seen: [], review: true });
  // in einem frischen Spiel ist es kein Ansehen – dort zählt das Tun
  const fresh = createNewGame(10);
  endTutorial(fresh);
  startTutorial(fresh);
  assert.equal(fresh.tutorial.review, false);
  noteTutorial(state, 'vorspann');
  noteTutorial(state, 'einlegen:holzfaeller');
  noteTutorial(state, 'verschieben:versandportal');
  assert.equal(tutorialStep(state).id, 'band');
  assert.equal(advanceTutorial(state), null, 'beim Ansehen nicht von selbst weiter');
  assert.equal(skipTutorialStep(state), 'next');
  assert.equal(tutorialStep(state).id, 'lager');
  noteTutorial(state, 'laden:lager');
  assert.equal(tutorialStep(state).id, 'theke');
  assert.equal(advanceTutorial(state), null);
  // im neuen Spiel wäre „theke“ jetzt erledigt
  state.tutorial.review = false;
  assert.equal(advanceTutorial(state), 'next');
});

test('Vorspann, Jakob und Abschluss sind Gespräche (v0.72.0): Erzähler, Namensfrage, Kamera zum Sägewerk', () => {
  const prologue = TUTORIAL[0].talk;
  assert.deepEqual(
    prologue.map((l) => l.who),
    [null, null, 'hilde', 'hilde', 'hilde'],
  );
  assert.ok(prologue[0].text.startsWith('Du träumst von einer großen Stadt am Fluss'));
  assert.equal(prologue[1].focus, 'saegewerk', 'die Kamera gleitet zum alten Sägewerk');
  assert.equal(prologue.filter((l) => l.ask === 'name').length, 1, 'Hilde fragt einmal nach dem Namen');
  assert.ok(prologue.at(-1).text.startsWith('{name}.'), 'danach spricht sie dich mit Namen an');
  const jakob = TUTORIAL.find((s) => s.id === 'jakob').talk;
  assert.ok(jakob[0].text.includes('ihr benutzt ja mein Sägewerk'));
  assert.ok(GUIDES.einfuehrung.end[0].text.includes('Ort & Level'), 'wo man sie wieder ansieht');
  // Hildes Hinweis zum Sägewerk zählt die Blöcke aus der Tabelle
  assert.ok(TUTORIAL.find((s) => s.id === 'saegewerk').hints.some((h) => h.text.includes(ITEMS.holzblock.name)));
});

test('Jakobs Lektion „Stäbe“: beginnt nur ohne andere Führung, erledigt, sobald ein Sägewerk auf Stäbe steht', () => {
  const state = createNewGame(30, { oldSawmill: true });
  assert.equal(startGuide(state, 'staebe'), false, 'während der Einführung nicht');
  endTutorial(state);
  assert.equal(startGuide(state, 'quatsch'), false);
  assert.equal(startGuide(state, 'staebe'), true);
  assert.deepEqual(state.tutorial, { step: 0, seen: [], review: false, guide: 'staebe' });
  assert.equal(tutorialStep(state).id, 'staebe');
  assert.ok(isValidState(state));
  assert.deepEqual(deserializeGame(serializeGame(state)).state.tutorial, state.tutorial);
  assert.equal(advanceTutorial(state), null);
  const saw = state.buildings.find((b) => b.type === 'saegewerk');
  assert.ok(setRecipe(saw, 'holzstab'));
  assert.equal(advanceTutorial(state), 'finished');
  assert.equal(state.tutorial, null);
  // steht schon eins auf Stäbe, beginnt sie gar nicht erst
  assert.equal(startGuide(state, 'staebe'), false);
  assert.equal(state.tutorial, null);
});

test('Spielstand-Format 24: wer mitten in der Einführung ist, bleibt an seiner Stelle', () => {
  assert.ok(SAVE_VERSION >= 24); // v0.76.0: Format 25 (Weg A, tests/drahtzieherei.test.js)
  for (const [before, after] of [
    [{ step: 7, seen: ['brief', 'einlegen:holzfaeller'], review: false }, { step: 9, seen: ['vorspann', 'einlegen:holzfaeller'], review: false }],
    [{ step: 0, seen: [], review: false }, { step: 0, seen: [], review: false }],
    [{ step: 4, seen: ['brief'], review: true }, { step: 4, seen: ['vorspann'], review: true }],
  ]) {
    const old = createNewGame(31);
    old.tutorial = before;
    const migrated = deserializeGame(JSON.stringify({ saveVersion: 23, savedAt: 1, state: old }));
    assert.ok(migrated, JSON.stringify(before));
    assert.equal(migrated.migratedFrom, 23);
    assert.deepEqual(migrated.state.tutorial, after);
    assert.equal(tutorialStep(migrated.state).id, TUTORIAL[after.step].id);
  }
});

// v0.53.0 (Tobias, Chat 31: „dass man sobald man einen Block in die Theke legt,
// es 5 sekunden dauert bis der Block verkauft wird, damit man das ganze auch sieht“)
test('Theke in der Einführung: der erste Kunde kommt genau 5 Sekunden nach dem Hinlegen', () => {
  assert.equal(TUTORIAL_FIRST_CUSTOMER_SECONDS, 5);
  const theke = TUTORIAL.find((s) => s.id === 'theke');
  assert.ok(theke.hints.find((h) => h.when === 'stocked').text.includes('{sekunden}'), 'Hilde zählt herunter');
  for (const wasLeft of [0.3, 14]) {
    const state = createNewGame(21);
    state.market.timers[0] = wasLeft; // Kunden-Takt der leeren Theke fast um bzw. noch lang
    assert.equal(nextStockedCustomerIn(state), null, 'noch liegt nichts auf einer Theke');
    setCounterItem(state, 0, 'holzblock');
    assert.ok(fillCounter(state, 0, 5) > 0);
    assert.equal(state.market.timers[0], 5, `Takt ${wasLeft} s → genau 5 s`);
    assert.equal(nextStockedCustomerIn(state), 5);
    // Nachlegen auf eine Theke, auf der schon etwas liegt, ändert den Takt nicht
    simulate(state, 2);
    fillCounter(state, 0, 3);
    assert.ok(Math.abs(state.market.timers[0] - 3) < 0.01, `noch etwa 3 s (${state.market.timers[0]})`);
    simulate(state, 2.8);
    assert.equal(state.market.nextSaleId, 1, 'nach 4,8 s noch kein Verkauf');
    simulate(state, 0.4);
    assert.equal(state.market.nextSaleId, 2, 'nach 5 s hat der erste Kunde gekauft');
    // danach wie immer: eine zweite Theke bekommt keine 5 Sekunden
    state.market.timers[1] = 12;
    setCounterItem(state, 1, 'holzblock');
    setCounterAmount(state, 1, 4);
    assert.equal(state.market.timers[1], 12, 'nach dem ersten Verkauf normaler Kunden-Takt');
  }
});

test('Theke: die 5 Sekunden gelten nur in der Einführung eines neuen Spiels', () => {
  // ohne Einführung (beendet)
  const ended = createNewGame(22);
  endTutorial(ended);
  ended.market.timers[0] = 0.3;
  setCounterItem(ended, 0, 'holzblock');
  setCounterAmount(ended, 0, 5);
  assert.equal(ended.market.timers[0], 0.3);
  // beim Ansehen in einer laufenden Fabrik
  const review = createNewGame(23);
  review.market.nextSaleId = 300;
  startTutorial(review);
  assert.equal(review.tutorial.review, true);
  review.market.timers[0] = 9;
  setCounterItem(review, 0, 'holzblock');
  fillCounter(review, 0, 5);
  assert.equal(review.market.timers[0], 9);
  // Abräumen und neu hinlegen vor dem ersten Verkauf: wieder 5 Sekunden
  const again = createNewGame(24);
  setCounterItem(again, 0, 'holzblock');
  fillCounter(again, 0, 5);
  simulate(again, 3);
  setCounterAmount(again, 0, 0);
  setCounterAmount(again, 0, 2);
  assert.equal(again.market.timers[0], 5);
  assert.equal(again.market.nextSaleId, 1);
});
