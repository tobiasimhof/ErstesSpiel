// Fenster „Laden-Level“ (v0.9.0, seit v0.13.0 mit Aufträgen):
// - Reiter „📜 Aufträge“: Geschichte des Bauabschnitts, Leiste „Aufträge für
//   Level 15 · 1 von 4“ (v0.56.0, vorher Erfahrung), der aktuelle Auftrag mit „✓ Abgeben“ und der Aufstieg (kostet Gold).
// - Reiter „📖 Chronik“ (v0.71.0, Story „Bewohner je Bereich“, Tobias,
//   Chat 42): Hildes Chronik zum Nachlesen – wer im Ort wohnt, je Kapitel die
//   erreichten Level mit Geschichte und Lehrmeister, die Meilensteine.
// - Reiter „🏘️ Ort & Level“: alle Bauabschnitte des Ortes nach Kapiteln und
//   was sie freischalten.
//
// Wie das Laden-Fenster wird es regelmäßig aktualisiert (die Fabrik läuft
// weiter). Knöpfe werden dabei nicht neu erzeugt, nur geändert – neu
// aufgebaut wird erst, wenn sich Level, Reiter oder Auftrag ändern.

import { BUILDINGS } from '../core/data/buildings.js';
import { ITEMS } from '../core/data/items.js';
import { RECIPES } from '../core/data/recipes.js';
import { landMoreAt } from '../core/land.js';
import { LEVELS, MAX_LEVEL, levelUp, levelUpBlocker, nextLevelCost, unlocksOf } from '../core/levels.js';
import { COUNTERS, COUNTER_SIZE_NAMES, SHOP_LEVELS } from '../core/data/shop.js';
import { CHAPTERS, PEOPLE, personOf } from '../core/data/story.js';
import { GUIDES } from '../core/data/tutorial.js';
import {
  canDeliver,
  canSkipQuest,
  currentQuest,
  deliverQuest,
  questNeeds,
  questNumber,
  questReward,
  questsDone,
  skipQuest,
} from '../core/quests.js';
import { costText, fillName, itemCount, numberFormat } from './format.js';
import { createItemIcon } from './itemArt.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// „🪓 Holzfällerlager, 🪚 Sägewerk · Holzstamm beim Händler“
// v0.10.0/v0.10.1: dazu der Laden-Ausbau, z. B.
// „mittlere Theken (25 Plätze) · 📦 Laden-Lager 1.000 Plätze“ (Theken gibt es
// seit v0.24.0 nicht mehr mit dem Level, man kauft sie im Laden)
export function unlockText(level) {
  const { buildings, raws, recipes } = unlocksOf(level);
  const parts = buildings.map((type) => `${BUILDINGS[type].icon} ${BUILDINGS[type].name}`);
  const rawText = raws.map((type) => `${ITEMS[type].name} beim Händler`);
  // v0.27.0: neue Einstellung einer älteren Maschine, z. B. „🌿 Kräuterstube: Wundverband“
  const recipeText = recipes.map((key) => {
    const b = BUILDINGS[RECIPES[key].building];
    return `${b.icon} ${b.name}: ${ITEMS[RECIPES[key].output].name}`;
  });
  // v0.31.0: ein älteres Rohstoff-Gebäude nimmt einen neuen Rohstoff, z. B.
  // „♨️ Ofen: Glas aus Sand“ (neue Pflanzen der Erntebank stehen schon als Samen da)
  const sourceText = [];
  for (const [type, def] of Object.entries(BUILDINGS)) {
    const p = def.production;
    if (p?.kind !== 'source' || !p.inputs || (def.level ?? 1) >= level) continue;
    for (const [input, output] of Object.entries(p.inputs)) {
      if (!ITEMS[input].grown && (ITEMS[input].level ?? 1) === level) sourceText.push(`${def.icon} ${def.name}: ${ITEMS[output].name} aus ${ITEMS[input].name}`);
    }
  }
  // v0.27.0 (Tobias): ab Level 10 mehr Fläche
  const more = landMoreAt(level);
  const landText = more
    ? [`🗺️ Mehr Fläche: jede Seite noch ${more.strips === 1 ? 'einmal' : `${more.strips}×`} erweitern (je ${numberFormat.format(more.price)} Gold)`]
    : [];
  const shop = [];
  const now = SHOP_LEVELS[level];
  const before = SHOP_LEVELS[level - 1];
  if (now && before) {
    if (now.counterSize > before.counterSize) {
      const name = COUNTER_SIZE_NAMES[now.counterSize];
      shop.push(`${name ? `${name} Theken` : 'größere Theken'} (${now.counterSize} Plätze)`);
    }
    if (now.storage > before.storage) shop.push(`📦 Laden-Lager ${numberFormat.format(now.storage)} Plätze`);
  }
  // v0.31.0: Theken, die es erst ab diesem Level zu kaufen gibt (die 6. ab Level 13)
  COUNTERS.prices.forEach((price, i) => {
    if (price !== null && COUNTERS.levels?.[i] === level && level > 1) {
      shop.push(`⚖️ Theke ${COUNTERS.start + i + 1} kaufen (${numberFormat.format(price)} Gold)`);
    }
  });
  return [parts.join(', '), ...recipeText, ...sourceText, ...rawText, ...landText, ...shop].filter(Boolean).join(' · ');
}

// „Level 4 · Die Mühle am Fluss“
export function levelTitle(level) {
  return `Level ${level} · ${LEVELS[level]?.name ?? ''}`;
}

// v0.71.0 (Tobias, Chat 42: „Die überbringen eventuell die meister als
// dank“): wer das Geschenk eines Levels bringt – „mitgebracht von Berta“,
// „von Konrad als Dank“ oder ''
export function giftFromText(level) {
  const by = LEVELS[level]?.giftBy;
  const person = personOf(by?.from);
  if (!person) return '';
  return by.thanks ? `von ${person.name} als Dank` : `mitgebracht von ${person.name}`;
}

// v0.71.0: das Zeichen der Figur vor ihrem Namen („⚒️ Schmied Konrad“)
export function personIcon(from) {
  return personOf(from)?.icon ?? '🧑';
}

// v0.71.0: Satz des Lehrmeisters eines Levels mit Zeichen und Namen –
// { icon, name, text } oder null
export function teacherOf(level, playerName = '') {
  const teacher = LEVELS[level]?.teacher;
  const person = personOf(teacher?.from);
  if (!person) return null;
  return { icon: person.icon, name: person.name, text: fillName(teacher.text, playerName) };
}

const TABS = [
  { key: 'quests', label: '📜 Aufträge' },
  { key: 'chronik', label: '📖 Chronik' },
  { key: 'town', label: '🏘️ Ort & Level' },
];

// v0.52.0: onTutorial – „🎓 Einführung ansehen“ im Reiter „Ort & Level“
// v0.75.0: onLesson(key) – eine Lehrstunde aus der Chronik wiederholen
export function createLevelView({ state, panels, onLevelUp, onQuestDone, onTutorial = null, onLesson = null }) {
  let open = false;
  let tab = 'quests';
  let refs = null;
  let section = null; // { sig, update } des sichtbaren Reiters
  let lastResult = null; // letzter Aufstieg – wird oben im Fenster gefeiert
  let lastDelivery = null; // zuletzt abgegebener Auftrag – kurze Bestätigung

  // ---------- Reiter „Aufträge“ ----------

  function buildQuests(body, { makeButton }) {
    const level = state.shopLevel;
    const next = LEVELS[level + 1] ? level + 1 : null;
    body.append(el('p', 'level-story', fillName(LEVELS[level].story, state.playerName)));

    // Leiste der Aufträge (v0.56.0, Tobias: „einfach 1 von 4“ statt Erfahrung)
    const xpBox = el('div', 'xp-box');
    const xpLabel = el('div', 'xp-label');
    const xpTitle = el('span', null, next ? `Aufträge für Level ${next}` : 'Aufträge in diesem Bauabschnitt');
    const xpCount = el('span', 'xp-count');
    xpLabel.append(xpTitle, xpCount);
    const xpBar = el('div', 'xp-bar');
    const xpFill = el('div', 'xp-fill');
    xpBar.append(xpFill);
    xpBox.append(xpLabel, xpBar);
    body.append(xpBox);

    if (lastDelivery) {
      body.append(
        el(
          'div',
          'level-banner',
          lastDelivery.skipped
            ? '🧪 Auftrag als erledigt gewertet (Test): keine Waren, kein Gold.'
            : `✅ Auftrag erledigt: +${numberFormat.format(lastDelivery.gold)} Gold.`,
        ),
      );
    }

    // Der aktuelle Auftrag
    const quest = currentQuest(state);
    const rows = [];
    let deliver = null;
    if (quest) {
      const { number, total } = questNumber(state);
      const reward = questReward(quest);
      const card = el('div', 'quest-card');
      const head = el('div', 'quest-head');
      head.append(el('span', 'quest-from', `${personIcon(quest.from)} ${quest.from}`), el('span', 'quest-number', `Auftrag ${number} von ${total}`));
      card.append(head, el('p', 'quest-text', `„${fillName(quest.text, state.playerName)}“`));
      const list = el('div', 'goal-list');
      for (const [type, need] of Object.entries(quest.items)) {
        const row = el('div', 'goal-row');
        const mark = el('span', 'goal-mark');
        const count = el('span', 'goal-count');
        row.append(mark, createItemIcon(type, 26), el('span', 'goal-name', itemCount(type, need)), count);
        list.append(row);
        rows.push({ type, row, mark, count });
      }
      const foot = el('div', 'quest-foot');
      foot.append(
        el('span', 'quest-reward', `Belohnung: +${numberFormat.format(reward.gold)} 🪙`),
      );
      deliver = makeButton({
        label: '✓ Abgeben',
        primary: true,
        onClick: () => {
          const result = deliverQuest(state);
          if (result) {
            lastDelivery = result;
            onQuestDone(result);
          }
          refresh();
        },
      });
      deliver.classList.add('quest-deliver');
      foot.append(deliver);
      card.append(list, foot, el('p', 'modal-meta quest-note', 'Die Waren kommen aus dem Laden-Lager. Stehen sie auf einer Theke, räum sie vorher ab.'));
      body.append(card);
      // v0.15.0: Test-Knopf für den Prototyp (Tobias) – zählt wie abgegeben,
      // ohne Waren und ohne Gold, damit man die Spielmechanik testen kann.
      if (canSkipQuest(state)) {
        const testBox = el('div', 'quest-test');
        const skip = makeButton({
          label: '🧪 Test: Auftrag erledigen',
          onClick: () => {
            const result = skipQuest(state);
            if (result) {
              lastDelivery = result;
              onQuestDone(result);
            }
            refresh();
          },
        });
        skip.classList.add('quest-skip');
        testBox.append(
          skip,
          el('span', 'quest-test-note', 'Nur zum Testen: zählt als abgegeben, ohne Waren und ohne Gold.'),
        );
        body.append(testBox);
      }
    } else {
      body.append(
        el(
          'p',
          'empty-note',
          next
            ? `✅ Alle Aufträge dieses Bauabschnitts sind erledigt. Jetzt kannst du auf Level ${next} aufsteigen.`
            : '✅ Alle Aufträge dieses Bauabschnitts sind erledigt.',
        ),
      );
    }
    if (!next) {
      body.append(
        el(
          'p',
          'level-reward',
          `Du hast das höchste Level (${MAX_LEVEL}) erreicht. Level ${MAX_LEVEL + 1} kommt mit dem nächsten Techbaum.`,
        ),
      );
    }

    // Aufstieg
    let button = null;
    let hint = null;
    if (next) {
      const box = el('div', 'level-reward');
      const gift = costText(LEVELS[next].gift);
      const giftFrom = giftFromText(next);
      box.append(
        el('div', 'level-next', `Nächstes Level: ${levelTitle(next)}`),
        el('div', null, `Neu: ${unlockText(next)}`),
        gift ? el('div', null, `🎁 Gratis: ${gift}${giftFrom ? `, ${giftFrom}` : ''}`) : '',
      );
      button = makeButton({
        label: `⬆ Aufsteigen auf Level ${next} · ${numberFormat.format(nextLevelCost(state))} 🪙`,
        primary: true,
        onClick: () => {
          const result = levelUp(state);
          if (result) {
            lastResult = result;
            lastDelivery = null;
            onLevelUp(result);
          }
          refresh();
        },
      });
      button.classList.add('level-up');
      hint = el('p', 'modal-meta level-hint');
      const actions = el('div', 'panel-actions');
      actions.append(button);
      box.append(actions, hint);
      body.append(box);
    }

    return () => {
      const total = questNumber(state).total;
      const done = questsDone(state);
      xpCount.textContent = `${done} von ${total}`;
      xpFill.style.width = `${total > 0 ? (done / total) * 100 : 100}%`;
      const needs = quest ? questNeeds(state, quest) : [];
      for (const r of rows) {
        const n = needs.find((item) => item.type === r.type);
        if (!n) continue;
        r.mark.textContent = n.done ? '✅' : '⬜';
        r.count.textContent = `im Laden-Lager ${n.have} / ${n.need}`;
        r.row.classList.toggle('done', n.done);
      }
      if (deliver) deliver.disabled = !canDeliver(state);
      if (button) {
        const blocker = levelUpBlocker(state);
        button.disabled = blocker !== null;
        hint.textContent =
          blocker === 'quests'
            ? `Noch ${total - done} ${total - done === 1 ? 'Auftrag' : 'Aufträge'} – gib die Aufträge der Bewohner ab.`
            : blocker === 'gold'
              ? `Alle Aufträge erledigt! Dir fehlen noch ${numberFormat.format(nextLevelCost(state) - state.gold)} Gold für den Aufstieg.`
              : 'Alle Aufträge erledigt und genug Gold – du kannst aufsteigen.';
      }
    };
  }

  // ---------- Reiter „Chronik“ (v0.71.0) ----------

  // v0.75.0: die Lehrstunde, die zu einem Level gehört (Jakob 1, Berta 2 …)
  const lessonOf = (level) => Object.keys(GUIDES).find((key) => key !== 'einfuehrung' && GUIDES[key].level === level) ?? null;

  function buildChronicle(body, { makeButton }) {
    const level = state.shopLevel;
    const people = Object.values(PEOPLE).filter((p) => p.arrives <= level);
    body.append(
      el(
        'p',
        'chronicle-people',
        `Im Ort wohnen: ${people.map((p) => `${p.icon} ${p.name}`).join(' · ')}${state.playerName ? ` und du, ${state.playerName}` : ' und du'}.`,
      ),
    );
    const list = el('div', 'chronicle');
    CHAPTERS.forEach((chapter, i) => {
      if (chapter.from > level) return;
      const head = el('div', 'chronicle-chapter', `Kapitel ${i + 1} · ${chapter.name}`);
      head.append(el('span', 'chronicle-topic', chapter.topic));
      list.append(head);
      for (let l = chapter.from; l <= Math.min(chapter.to, level); l++) {
        const entry = el('div', 'chronicle-entry');
        entry.classList.toggle('current', l === level);
        entry.append(el('div', 'chronicle-title', levelTitle(l)), el('p', 'chronicle-story', fillName(LEVELS[l].story, state.playerName)));
        const teacher = teacherOf(l, state.playerName);
        if (teacher) entry.append(el('p', 'chronicle-teacher', `${teacher.icon} ${teacher.name}: „${teacher.text}“`));
        // v0.75.0: „🎓 Lehrstunde mit Berta“ – noch einmal ansehen
        const lesson = onLesson ? lessonOf(l) : null;
        if (lesson) {
          const guide = GUIDES[lesson];
          const button = makeButton({ label: `🎓 ${guide.title} mit ${PEOPLE[guide.who].name}`, onClick: () => onLesson(lesson) });
          button.classList.add('chronicle-lesson');
          button.id = `lesson-${lesson}`;
          entry.append(button);
        }
        list.append(entry);
      }
      if (level > chapter.to && chapter.text) {
        list.append(el('div', 'chronicle-milestone', `🏁 ${chapter.milestone} – Hilde: „${chapter.text}“`));
      }
    });
    body.append(list);
    return () => {};
  }

  // ---------- Reiter „Ort & Level“ ----------

  function buildTown(body, { makeButton }) {
    // v0.52.0 (Tobias, Chat 29): Hildes Einführung noch einmal ansehen – jeder
    // Schritt lässt sich mit „Weiter ›“ überspringen, an der Fabrik muss also
    // nichts umgebaut werden
    if (onTutorial) {
      const box = el('div', 'tutorial-again');
      const button = makeButton({ label: '🎓 Einführung ansehen', onClick: onTutorial });
      button.id = 'level-tutorial';
      box.append(button, el('span', 'modal-meta', 'Hilde zeigt dir die Grundlagen noch einmal – jeden Schritt kannst du mit „Weiter ›“ überspringen.'));
      body.append(box);
    }
    body.append(
      el(
        'p',
        'modal-meta',
        'Dein Laden liegt in einem Ort am Fluss, der fast verlassen war und jetzt wieder wächst. Jedes Level ist ein Bauabschnitt: Hilde und die Meister geben Aufträge; sind alle erledigt, kannst du das nächste Level freischalten – kaufen musst du es mit Gold. Jedes Level bringt neue Gebäude, Rezepte oder mehr Platz – bis Level 10 auch einen Rohstoff, den ein Meister mitbringt.',
      ),
    );
    const list = el('div', 'level-list');
    for (let level = 1; level <= MAX_LEVEL; level++) {
      // v0.71.0: die Kapitel als Überschriften
      const chapterIndex = CHAPTERS.findIndex((c) => c.from === level);
      if (chapterIndex >= 0) list.append(el('div', 'chronicle-chapter', `Kapitel ${chapterIndex + 1} · ${CHAPTERS[chapterIndex].name}`));
      const row = el('div', 'level-row');
      const status = level < state.shopLevel ? '✅' : level === state.shopLevel ? '▶' : '🔒';
      row.classList.toggle('current', level === state.shopLevel);
      row.classList.toggle('future', level > state.shopLevel);
      const text = el('div', 'level-text');
      text.append(el('div', 'level-badge', `${status} ${levelTitle(level)}`), el('div', null, unlockText(level)));
      row.append(text);
      list.append(row);
    }
    list.append(el('div', 'level-row future', `🔒 Level ${MAX_LEVEL + 1} und weiter: kommen mit dem nächsten Techbaum`));
    body.append(list);
    return () => {};
  }

  // ---------- Aufbau ----------

  function sig() {
    return `${tab}|${state.shopLevel}|${state.quest?.index ?? 0}`;
  }

  function renderSection(force = false) {
    const s = sig();
    if (force || !section || section.sig !== s) {
      refs.body.replaceChildren();
      const build = tab === 'quests' ? buildQuests : tab === 'chronik' ? buildChronicle : buildTown;
      section = { sig: s, update: build(refs.body, refs.helpers) };
    }
    section.update();
  }

  function updateHeader() {
    refs.title.textContent = `⚖️ Laden-Level ${state.shopLevel} · ${LEVELS[state.shopLevel].name}`;
    refs.banner.hidden = lastResult?.level !== state.shopLevel;
    if (!refs.banner.hidden) {
      const gift = costText(lastResult.gift);
      refs.banner.textContent = `🎉 Level ${state.shopLevel} erreicht!${gift ? ` Gratis im Laden-Lager: ${gift}.` : ''}`;
    }
    for (const [key, button] of refs.tabs) button.classList.toggle('active', key === tab);
  }

  function showTab(key) {
    tab = key;
    updateHeader();
    renderSection(true);
  }

  function show() {
    section = null;
    panels.showModal((container, helpers) => {
      const box = el('div', 'level-view');
      const banner = el('div', 'level-banner');
      const title = el('h2');
      const tabsRow = el('div', 'tabs');
      const tabs = new Map();
      for (const t of TABS) {
        const button = helpers.makeButton({ label: t.label, onClick: () => showTab(t.key) });
        button.classList.add('tab');
        button.dataset.tab = t.key;
        tabs.set(t.key, button);
        tabsRow.append(button);
      }
      const body = el('div', 'tab-body');
      box.append(banner, title, tabsRow, body);
      container.append(box);
      refs = { box, banner, title, tabs, body, helpers };
    });
    open = true;
    updateHeader();
    renderSection(true);
  }

  function refresh() {
    if (!open) return;
    if (!panels.isModalOpen() || !refs?.box?.isConnected) {
      open = false;
      return;
    }
    updateHeader();
    renderSection();
  }

  return {
    open(startTab = 'quests') {
      tab = startTab;
      lastResult = null;
      lastDelivery = null;
      show();
    },
    refresh,
    isOpen: () => open,
  };
}
