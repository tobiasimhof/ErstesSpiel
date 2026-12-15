// v0.72.0 „Der neue Anfang“: die Sprechblase (Tobias, Chat 42: Entwurf A –
// breit unten mit großem Gesicht). Eine Figur sagt 1–2 Sätze; Antippen der
// Blase oder „Weiter ›“ zeigt den nächsten Satz. Mehrere Sätze sind ein
// kleines Gespräch (die Punkte zeigen, wie viele). Die Fabrik läuft weiter.
//
// Zeilen eines Gesprächs: { who, text, ask?, focus? }
//   who:   Person aus src/core/data/story.js ('hilde', 'jakob' …),
//          null = Erzähler (Pergamentstreifen ohne Gesicht, „Überspringen“
//          springt zur ersten Zeile mit Person)
//   text:  „{name}“ wird zum Namen des Spielers
//   ask:   'name' – Namensfeld in der Blase, weiter erst mit „✓ Das bin ich“
//   focus: Gebäude, zu dem die Kamera gleitet (Vorspann: das alte Sägewerk)
//   choices: v0.75.0 – Knöpfe statt „Weiter ›“, z. B. [{ id: 'ja', label:
//          '🎓 Zeig’s mir' }, { id: 'nein', label: 'Kann ich schon' }]; die
//          Wahl bekommt onDone (Lehrstunde anbieten, src/main.js)
// Das Gesicht ist vorerst das Zeichen der Person auf einem Kreis in der Farbe
// ihres Bereichs; echte Bildnisse kommen später mit der Grafik.

import { TAB_COLORS } from '../core/data/buildings.js';
import { PEOPLE, fullName } from '../core/data/story.js';
import { fillName } from './format.js';
import { createNameForm } from './name.js';
import { onPress } from './press.js';

// Hilde gehört zum ganzen Ort: das Rot ihres Siegels
const TOWN_COLOR = '#a8322d';

export function personColor(who) {
  const person = PEOPLE[who];
  return person?.area ? (TAB_COLORS[person.area] ?? TOWN_COLOR) : TOWN_COLOR;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// onName(name): Name aus dem Namensfeld; onFocus(type): Kamera zum Gebäude
export function createTalkView({ state, getInitialName = () => '', onName = () => {}, onFocus = () => {} }) {
  const root = el('div', 'talk');
  root.id = 'talk';
  root.hidden = true;
  const dim = el('div', 'talk-dim');
  const bubble = el('div', 'talk-bubble');
  bubble.id = 'talk-bubble';
  bubble.setAttribute('role', 'dialog');
  bubble.setAttribute('aria-live', 'polite');
  const face = el('div', 'talk-face');
  const disc = el('div', 'talk-disc');
  disc.setAttribute('aria-hidden', 'true');
  const who = el('div', 'talk-name');
  who.id = 'talk-name';
  face.append(disc, who);
  const body = el('div', 'talk-body');
  const text = el('p', 'talk-text');
  text.id = 'talk-text';
  const slot = el('div', 'talk-slot');
  const foot = el('div', 'talk-foot');
  const dots = el('div', 'talk-dots');
  dots.setAttribute('aria-hidden', 'true');
  const skip = el('button', 'talk-skip', 'Überspringen');
  skip.type = 'button';
  skip.id = 'talk-skip';
  const next = el('button', 'talk-next primary', 'Weiter ›');
  next.type = 'button';
  next.id = 'talk-next';
  const choiceBox = el('span', 'talk-choices'); // v0.75.0
  foot.append(dots, skip, choiceBox, next);
  body.append(text, slot);
  bubble.append(face, body, foot);
  root.append(dim, bubble);
  document.body.append(root);

  const queue = []; // wartende Gespräche { lines, dim, onDone }
  let talk = null; // das laufende Gespräch
  let index = 0;

  function render() {
    const line = talk.lines[index];
    const narrator = !line.who;
    root.classList.toggle('dimmed', Boolean(talk.dim));
    bubble.classList.toggle('narrator', narrator);
    root.dataset.who = line.who ?? '';
    if (!narrator) {
      const person = PEOPLE[line.who];
      disc.textContent = person?.icon ?? '🧑';
      disc.style.background = personColor(line.who);
      who.textContent = person ? fullName(person) : '';
    }
    text.textContent = fillName(line.text, state.playerName);
    slot.replaceChildren();
    const asking = line.ask === 'name';
    const choosing = Array.isArray(line.choices);
    next.hidden = asking || choosing;
    // v0.75.0: Knöpfe zur Wahl (der erste ist der Vorschlag)
    choiceBox.replaceChildren(
      ...(choosing ? line.choices : []).map((c, i) => {
        const button = el('button', i === 0 ? 'talk-choice talk-next primary' : 'talk-choice', c.label);
        button.type = 'button';
        button.id = `talk-choice-${c.id}`;
        onPress(button, () => {
          if (!talk) return;
          talk.choice = c.id;
          advance();
        });
        return button;
      }),
    );
    // „Überspringen“ nur bei Erzähltext, wenn danach noch eine Person spricht
    skip.hidden = !(narrator && talk.lines.slice(index + 1).some((l) => l.who));
    dots.replaceChildren(...talk.lines.map((_, i) => el('i', i === index ? 'on' : '')));
    dots.hidden = talk.lines.length < 2;
    if (asking) {
      const { form, focus } = createNameForm({
        initial: state.playerName || getInitialName(),
        okLabel: '✓ Das bin ich',
        onSubmit(name) {
          onName(name);
          advance();
        },
      });
      slot.append(form);
      requestAnimationFrame(focus);
    }
    if (line.focus) onFocus(line.focus);
  }

  function open(item) {
    talk = item;
    index = 0;
    root.hidden = false;
    render();
  }

  function close() {
    const done = talk?.onDone;
    const choice = talk?.choice ?? null;
    talk = null;
    root.hidden = true;
    if (queue.length) open(queue.shift());
    done?.(choice);
  }

  function advance() {
    if (!talk) return;
    if (index + 1 >= talk.lines.length) return close();
    index++;
    render();
  }

  onPress(next, advance);
  onPress(skip, () => {
    if (!talk) return;
    const first = talk.lines.findIndex((l, i) => i > index && l.who);
    if (first < 0) return close();
    index = first;
    render();
  });
  // Antippen der Blase geht weiter – nicht beim Namensfeld und nicht, wenn man wählen soll
  onPress(bubble, (event) => {
    if (!talk || talk.lines[index].ask || talk.lines[index].choices) return;
    if (event?.target?.closest?.('button, input')) return;
    advance();
  });

  return {
    // Ein Gespräch zeigen (oder hinten anstellen). dim: Hintergrund abdunkeln
    // (Vorspann); onDone(choice): wenn die letzte Zeile weg ist – choice ist
    // die id des gewählten Knopfs (v0.75.0) oder null.
    show(lines, { dim = false, onDone } = {}) {
      if (!lines?.length) {
        onDone?.();
        return;
      }
      const item = { lines, dim, onDone };
      if (talk) queue.push(item);
      else open(item);
    },
    isOpen: () => Boolean(talk),
  };
}
