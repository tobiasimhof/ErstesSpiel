// v0.52.0: Einführung mit Bürgermeisterin Hilde – wie weit man ist und wann
// ein Schritt erledigt ist. Die Schritte stehen in data/tutorial.js; zeigen
// tut sie src/ui/tutorial.js.
//
// state.tutorial (Spielstand, Format 20; guide seit Format 24):
//   null                         keine Führung (beendet, fertig, alter Spielstand)
//   { step, seen, review, guide? }
//                                step = Nummer des aktuellen Schritts (ab 0),
//                                seen = Ereignisse, die schon passiert sind
//                                (wer vorauseilt, wird nicht aufgehalten),
//                                review = „🎓 Einführung ansehen“ in einer
//                                laufenden Fabrik: Ereignisse aus der Fabrik
//                                zählen dann nicht (sie liefert ja schon),
//                                guide = v0.72.0: welche Führung (fehlt bei
//                                der Einführung mit Hilde; 'staebe' = Jakobs
//                                Lektion, data/tutorial.js; v0.75.0 die
//                                Lehrstunden 'berta', 'konrad', 'agnes',
//                                'kaspar', 'ambrosius')

import { GUIDES, TUTORIAL, TUTORIAL_FACTORY_EVENTS, TUTORIAL_FACTORY_KINDS, TUTORIAL_FIRST_CUSTOMER_SECONDS } from './data/tutorial.js';
import { gardenCrop, isRipe, productionOf } from './production.js';

export const TUTORIAL_STEPS = TUTORIAL.length;
// v0.75.0: Ein Schritt kann mehrere Ereignisse haben – eines genügt
export const doneEvents = (step) => (Array.isArray(step.done) ? step.done : [step.done]);
const EVENTS = new Set(Object.values(GUIDES).flatMap((g) => g.steps.flatMap(doneEvents)));
const isFactoryEvent = (event) => TUTORIAL_FACTORY_EVENTS.includes(event) || TUTORIAL_FACTORY_KINDS.includes(event.split(':')[0]);

export function createTutorial({ review = false, guide = 'einfuehrung' } = {}) {
  const t = { step: 0, seen: [], review: Boolean(review) };
  if (guide !== 'einfuehrung') t.guide = guide;
  return t;
}

export const isTutorialActive = (state) => Boolean(state.tutorial);

// v0.72.0: Die laufende Führung (aus GUIDES) oder null
export function tutorialGuide(state) {
  return state.tutorial ? (GUIDES[state.tutorial.guide ?? 'einfuehrung'] ?? null) : null;
}

// Der aktuelle Schritt (aus der Tabelle) oder null
export function tutorialStep(state) {
  return tutorialGuide(state)?.steps[state.tutorial.step] ?? null;
}

// Ereignisse aus der Fabrik: Ist etwas im Laden-Lager angekommen, hat ein
// Kunde gekauft? Nur bei einem neuen Spiel (dort fängt alles bei null an).
function factoryEvent(state, event) {
  if (event === 'angekommen') {
    return state.buildings.some((b) => productionOf(b.type)?.kind === 'shipping' && b.prod?.shipped > 0);
  }
  if (event === 'verkauft') return state.market.nextSaleId > 1;
  // v0.72.0: das erste Brett aus dem (alten) Sägewerk; ein Sägewerk auf „Stäbe“
  if (event === 'brett') return (state.produced?.holzplatte ?? 0) > 0;
  if (event === 'staebe') return state.buildings.some((b) => b.type === 'saegewerk' && b.prod?.recipe === 'holzstab');
  // v0.75.0: Lehrstunden
  const [kind, arg, n] = event.split(':');
  const some = (test) => state.buildings.some((b) => b.type === arg && test(b));
  if (kind === 'steht') return some(() => true);
  if (kind === 'geladen') return some((b) => Boolean(b.prod?.loaded) || (b.prod?.queued ?? 0) > 0);
  if (kind === 'lager') return (state.storage[arg] ?? 0) >= Number(n);
  if (kind === 'ware') return (state.produced?.[arg] ?? 0) > 0;
  if (kind === 'waechst') return some((b) => Boolean(gardenCrop(b)) || isRipe(b));
  if (kind === 'brennt') return some((b) => (b.prod?.fuel ?? 0) > 0);
  return false;
}

function isDone(state, step) {
  const t = state.tutorial;
  return doneEvents(step).some((event) => t.seen.includes(event) || (!t.review && isFactoryEvent(event) && factoryEvent(state, event)));
}

// Geht weiter, solange der aktuelle Schritt schon erledigt ist. Ergebnis:
// 'finished' (alle erledigt – state.tutorial ist danach null), 'next'
// (mindestens einen Schritt weiter) oder null (nichts geändert).
export function advanceTutorial(state) {
  const t = state.tutorial;
  if (!t) return null;
  const steps = tutorialGuide(state).steps;
  const before = t.step;
  while (t.step < steps.length && isDone(state, steps[t.step])) t.step++;
  if (t.step >= steps.length) {
    state.tutorial = null;
    return 'finished';
  }
  return t.step > before ? 'next' : null;
}

// Ein Ereignis aus der Oberfläche („einlegen:holzfaeller“ …). Gemerkt wird
// nur, was zu einem Schritt gehört; Ergebnis wie advanceTutorial.
export function noteTutorial(state, event) {
  const t = state.tutorial;
  if (!t || !EVENTS.has(event)) return null;
  if (!t.seen.includes(event)) t.seen.push(event);
  return advanceTutorial(state);
}

// „Weiter ›“: diesen Schritt überspringen. Ergebnis wie advanceTutorial
// ('next' oder 'finished').
export function skipTutorialStep(state) {
  const t = state.tutorial;
  if (!t) return null;
  t.step++;
  if (t.step >= tutorialGuide(state).steps.length) {
    state.tutorial = null;
    return 'finished';
  }
  return advanceTutorial(state) ?? 'next';
}

// v0.53.0: In der Einführung eines neuen Spiels kommt der Kunde einer Theke
// genau so viele Sekunden nach dem Hinlegen – bis zum ersten Verkauf (sonst
// käme er irgendwann in seinem Takt, bei Tobias nach 1 Sekunde). Ergebnis:
// Sekunden oder null (keine Einführung, nur Ansehen, schon verkauft).
export function tutorialFirstCustomer(state) {
  const t = state.tutorial;
  if (!t || t.review || state.market.nextSaleId > 1) return null;
  return TUTORIAL_FIRST_CUSTOMER_SECONDS;
}

// v0.53.0: Für Hildes „{sekunden}“: so viele Sekunden (aufgerundet, mindestens
// 1), bis an einer Theke, auf der etwas liegt, der nächste Kunde kommt – oder
// null, wenn auf keiner Theke etwas liegt.
export function nextStockedCustomerIn(state) {
  let best = null;
  state.counters.forEach((counter, index) => {
    if (!counter.type || counter.count <= 0) return;
    const wait = state.market.timers[index] ?? 0;
    if (best === null || wait < best) best = wait;
  });
  return best === null ? null : Math.max(1, Math.ceil(best));
}

// „Einführung beenden“
export function endTutorial(state) {
  state.tutorial = null;
}

// „🎓 Einführung ansehen“ (Level-Fenster): von vorn. Hat die Fabrik schon
// geliefert oder verkauft, ist es ein Ansehen – dann zählen Lieferungen und
// Verkäufe nicht (sonst wären diese Schritte sofort vorbei).
export function startTutorial(state) {
  const review = factoryEvent(state, 'angekommen') || factoryEvent(state, 'verkauft');
  state.tutorial = createTutorial({ review });
}

// v0.72.0: Eine Lektion beginnen (z. B. Jakobs „Stäbe“). Ist sie schon
// erledigt (das Sägewerk steht schon auf „Stäbe“), bleibt alles, wie es ist.
// Ergebnis: true, wenn sie läuft.
export function startGuide(state, guide) {
  if (state.tutorial || !GUIDES[guide]) return false;
  state.tutorial = createTutorial({ guide });
  if (advanceTutorial(state) === 'finished') return false;
  return true;
}

// v0.75.0: Die Lehrstunde des Meisters, der auf diesem Level ankommt
// (Schlüssel aus GUIDES, z. B. 'berta') – oder null. Jakobs Lektion (Level 1)
// kommt mit seinem Auftrag, nicht beim Aufstieg.
export function lessonAt(level) {
  return Object.keys(GUIDES).find((key) => GUIDES[key].offer && GUIDES[key].level === level) ?? null;
}

// v0.75.0: Eine Lehrstunde aus „📖 Chronik“ wiederholen – eine laufende
// Führung endet dafür. Hat die Fabrik die Ware der Lehrstunde schon gemacht,
// ist es ein Ansehen: Ereignisse aus der Fabrik zählen dann nicht, weiter geht
// es mit dem, was man tut, oder mit „Weiter ›“. Ergebnis: true, wenn sie läuft.
export function startLesson(state, guide) {
  if (!GUIDES[guide] || guide === 'einfuehrung') return false;
  const last = GUIDES[guide].steps.at(-1);
  const review = doneEvents(last).some((event) => isFactoryEvent(event) && factoryEvent(state, event));
  state.tutorial = createTutorial({ guide, review });
  advanceTutorial(state);
  return Boolean(state.tutorial);
}

// Für die Prüfung des Spielstands
export function isValidTutorial(t) {
  if (t === null) return true;
  if (!t || typeof t !== 'object' || Array.isArray(t)) return false;
  if ('guide' in t && (t.guide === 'einfuehrung' || !Object.hasOwn(GUIDES, t.guide))) return false;
  const steps = GUIDES[t.guide ?? 'einfuehrung'].steps.length;
  if (!Number.isInteger(t.step) || t.step < 0 || t.step >= steps) return false;
  if (typeof t.review !== 'boolean') return false;
  if (!Array.isArray(t.seen) || !t.seen.every((e) => EVENTS.has(e)) || new Set(t.seen).size !== t.seen.length) return false;
  return Object.keys(t).every((key) => key === 'step' || key === 'seen' || key === 'review' || key === 'guide');
}
