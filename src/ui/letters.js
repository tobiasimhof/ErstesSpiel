// v0.51.0 (Tobias, Chat 29): Was in den Schriftrollen steht – „quasi als Brief
// oder Nachricht zum aufrollen, wie man das aus dem Mittelalter kennt“. Nur
// Inhalte (ohne Bildschirm, in node testbar); zeigen tut sie letter.js.
//
// Ein Brief: { banner, from, seal, title?, text?, rows: [{ icon, label?, text }],
//             okLabel? (sonst „✓ Gelesen“) }
// icon: { item: 'holzstamm' } (Warenbild) oder { emoji: '🔓' }.

import { BAILOUT_ITEM } from '../core/data/shop.js';
import { LAND_MORE } from '../core/data/land.js';
import { BUILDINGS, BUILD_TABS } from '../core/data/buildings.js';
import { ITEMS } from '../core/data/items.js';
import { RECIPES } from '../core/data/recipes.js';
import { TUTORIAL_STEPS } from '../core/tutorial.js';
import { LEVELS } from '../core/levels.js';
import { currentQuest } from '../core/quests.js';
import { chapterEndedBefore, chapterOf } from '../core/data/story.js';
import { costText, fillName, itemCount, numberFormat } from './format.js';
import { giftFromText, teacherOf, unlockText } from './levels.js';

const HILDE = { from: 'Bürgermeisterin Hilde', seal: 'H' };
const GAME = { from: 'Neues im Spiel', seal: '★' };

// Aufstieg: Bauabschnitt mit Geschichte, was neu ist, Geschenk, Fläche, erster Auftrag.
// v0.71.0 (Story „Bewohner je Bereich“, Tobias, Chat 42): dazu der
// Lehrmeister mit seinem Satz, am Anfang eines Kapitels Hildes Meilenstein,
// und wer das Geschenk bringt.
export function levelUpLetter(state, { level, gift, moreLand }) {
  const def = LEVELS[level] ?? {};
  const rows = [];
  const ended = chapterEndedBefore(level);
  if (ended) {
    const next = chapterOf(level);
    const begins = next ? ` Jetzt beginnt Kapitel ${next.number}: „${next.name}“.` : '';
    rows.push({ icon: { emoji: '🏁' }, label: ended.milestone, text: `„${ended.text}“${begins}` });
  }
  const teacher = teacherOf(level, state.playerName);
  if (teacher) rows.push({ icon: { emoji: teacher.icon }, label: teacher.name, text: `„${teacher.text}“` });
  for (const text of unlockText(level).split(' · ').filter(Boolean)) rows.push({ icon: { emoji: '🔓' }, label: 'Neu', text });
  const giftFrom = giftFromText(level);
  for (const [type, n] of Object.entries(gift ?? {})) {
    rows.push({
      icon: { item: type },
      label: 'Geschenk',
      text: `${itemCount(type, n)} ${n === 1 ? 'liegt' : 'liegen'} im Laden-Lager${giftFrom ? ` – ${giftFrom}` : ''}`,
    });
  }
  if (moreLand) rows.push({ icon: { emoji: '🗺️' }, label: 'Mehr Fläche', text: 'Tippe auf die ＋-Schilder am Rand.' });
  const quest = currentQuest(state);
  if (quest) rows.push({ icon: { emoji: '📜' }, label: 'Erster Auftrag', text: `${quest.from}: ${costText(quest.items)}` });
  return {
    ...HILDE,
    banner: `Laden-Level ${level}!`,
    title: def.name ? `„${def.name}“` : '',
    text: fillName(def.story ?? '', state.playerName),
    rows,
  };
}

// Neues nach einem Update (Spielstand in neuem Format übernommen) und andere
// Hinweise beim Öffnen. notes: Texte („Neu: …“); loadedFile: gerade aus einer
// Datei geladen.
export function newsLetter({ notes = [], loadedFile = null, migrated = false }) {
  const intro = [loadedFile ? `Spielstand „${loadedFile}“ geladen.` : '', migrated ? 'Dein Spielstand ist übernommen – alles bleibt erhalten.' : '']
    .filter(Boolean)
    .join(' ');
  return {
    ...GAME,
    banner: 'Neuigkeiten',
    text: intro,
    rows: notes.map((note) => {
      const isNew = note.startsWith('Neu: ');
      return { icon: { emoji: isNew ? '✨' : '📌' }, label: isNew ? 'Neu' : '', text: isNew ? note.slice(5) : note };
    }),
  };
}

// v0.64.0: Neue Fläche für ein Level, das man schon hat (Tobias war schon auf
// Level 20, als dort der 5. Streifen dazukam) – eine Zeile für newsLetter.
export function moreLandNote(level) {
  const more = LAND_MORE.filter((m) => m.level <= level).at(-1);
  const price = more ? ` (je ${numberFormat.format(more.price)} Gold)` : '';
  return `Neu: Mehr Fläche – jede Seite deines Grundstücks lässt sich noch einmal erweitern${price}. Tippe auf die ＋-Schilder am Rand.`;
}

// v0.66.0 (Tobias, Chat 36): Musik und Geräusche sind neu und für alle einmal
// an – eine Zeile für newsLetter, damit man weiß, wo man sie leiser stellt.
export function soundNewsNote() {
  return 'Neu: Musik und Geräusche, leise im Hintergrund – nah herangezoomt hörst du die Werkstätten, die Knöpfe klicken nicht mehr. Leiser oder aus: Menü ☰ → „🔊 Audio“.';
}

export function brokenSaveLetter() {
  return {
    ...GAME,
    banner: 'Spielstand beschädigt',
    text: 'Dein Spielstand ließ sich nicht mehr lesen. Deshalb hat ein neues Spiel begonnen.',
    rows: [{ icon: { emoji: '💾' }, label: 'Tipp', text: 'Hast du deine Fabrik als Datei gesichert, holst du sie mit ☰ → „📂 Spielstand laden“ zurück.' }],
  };
}

// Pleiteschutz: Der Händler schenkt einen Rohstoff.
export function bailoutLetter() {
  const name = ITEMS[BAILOUT_ITEM].name;
  return {
    from: 'Der Händler',
    seal: '⚖',
    banner: 'Ein Geschenk!',
    text: `Ich sehe, dir ist alles ausgegangen. Hier, nimm einen ${name} – so kommt deine Fabrik wieder in Gang.`,
    rows: [{ icon: { item: BAILOUT_ITEM }, label: 'Geschenk', text: `${itemCount(BAILOUT_ITEM, 1)} liegt im Laden-Lager` }],
  };
}

// ---------- Einführung mit Hilde (v0.52.0) ----------

// Hildes Begrüßungsbrief – Schritt 1 der Einführung
export function tutorialWelcomeLetter(state) {
  return {
    ...HILDE,
    banner: fillName('Willkommen, {name}!', state.playerName) || 'Willkommen!',
    // v0.71.0: Der Ort war verlassen, nur Hilde ist geblieben (Tobias, Chat 42)
    text: 'Schön, dass du da bist! Seit alle fortgezogen sind, wohne ich allein im Ort. Mit deinem Laden kommt wieder Leben her: Aus Rohstoffen machst du Waren, verkaufst sie und baust mit dem Gold deine Fabrik aus.',
    rows: [
      { icon: { emoji: '🎓' }, label: 'Einführung', text: `In ${TUTORIAL_STEPS - 1} kleinen Schritten zeige ich dir, wie alles läuft. Ein gelber Pfeil zeigt dir, wo du tippst.` },
      { icon: { emoji: '⏭️' }, label: 'Dein Tempo', text: 'Mach es selbst, oder lies mit „Weiter ›“ einfach weiter. Mit ✕ klappst du mich weg, „Beenden“ beendet die Einführung.' },
    ],
    okLabel: '▶ Los geht’s',
  };
}

// Das Rezept, das eine Ware macht (oder undefined)
const recipeFor = (type) => Object.values(RECIPES).find((r) => r.output === type);

// Hildes Abschlussbrief: der Auftrag, ein Tipp für die Maschine dazu, wo man
// die Einführung wiederfindet
export function tutorialEndLetter(state) {
  const rows = [];
  const quest = currentQuest(state);
  if (quest) {
    rows.push({ icon: { emoji: '📜' }, label: 'Dein Auftrag', text: `${quest.from}: ${costText(quest.items)}` });
    const item = Object.keys(quest.items)[0];
    const recipe = recipeFor(item);
    const maker = recipe?.building;
    if (maker) {
      const def = BUILDINGS[maker];
      const has = state.buildings.some((b) => b.type === maker);
      const tab = BUILD_TABS.find((t) => t.buildings.includes(maker));
      const where = tab ? `🔨 Bauen → ${tab.name}` : '🔨 Bauen';
      rows.push({
        icon: { emoji: def.icon },
        label: def.name,
        text: has
          ? `macht ${ITEMS[item].plural} (Einstellung „${recipe.label}“).`
          : `macht ${ITEMS[item].plural} und kostet ${costText(def.cost)}. Sobald genug im Laden-Lager ist: ${where}.`,
      });
    }
  }
  rows.push({ icon: { emoji: '🎓' }, label: 'Einführung', text: 'Du findest sie jederzeit wieder im Level-Fenster unter „🏘️ Ort & Level“.' });
  return {
    ...HILDE,
    banner: 'Jetzt bist du dran!',
    text: `${fillName('Gut gemacht, {name}!', state.playerName)} Du kennst die Grundlagen: Rohstoffe einlegen, mit Förderbändern verbinden, im Laden verkaufen und beim Händler einkaufen.`,
    rows,
    okLabel: '✓ Danke, Hilde!',
  };
}
