// v0.51.0 (Tobias, Chat 29): Was in den Schriftrollen steht – „quasi als Brief
// oder Nachricht zum aufrollen, wie man das aus dem Mittelalter kennt“. Nur
// Inhalte (ohne Bildschirm, in node testbar); zeigen tut sie letter.js.
//
// Ein Brief: { banner, from, seal, title?, text?, rows: [{ icon, label?, text }],
//             okLabel? (sonst „✓ Gelesen“) }
// icon: { item: 'holzstamm' } (Warenbild) oder { emoji: '🔓' }.

import { BAILOUT_ITEM } from '../core/data/shop.js';
import { LAND_MORE } from '../core/data/land.js';
import { ITEMS } from '../core/data/items.js';
import { LEVELS } from '../core/levels.js';
import { currentQuest } from '../core/quests.js';
import { chapterEndedBefore, chapterOf } from '../core/data/story.js';
import { costText, fillName, itemCount, numberFormat } from './format.js';
import { giftFromText, unlockText } from './levels.js';

const HILDE = { from: 'Bürgermeisterin Hilde', seal: 'H' };
const GAME = { from: 'Neues im Spiel', seal: '★' };

// Aufstieg: Bauabschnitt mit Geschichte, was neu ist, Geschenk, Fläche, erster Auftrag.
// v0.71.0 (Story „Bewohner je Bereich“, Tobias, Chat 42): dazu am Anfang
// eines Kapitels Hildes Meilenstein und wer das Geschenk bringt.
// v0.72.0: Der Satz des Meisters steht nicht mehr im Brief – er spricht nach
// „✓ Gelesen“ selbst in der Sprechblase (story.js, teacherTalk; main.js).
export function levelUpLetter(state, { level, gift, moreLand }) {
  const def = LEVELS[level] ?? {};
  const rows = [];
  const ended = chapterEndedBefore(level);
  if (ended) {
    const next = chapterOf(level);
    const begins = next ? ` Jetzt beginnt Kapitel ${next.number}: „${next.name}“.` : '';
    rows.push({ icon: { emoji: '🏁' }, label: ended.milestone, text: `„${ended.text}“${begins}` });
  }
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
