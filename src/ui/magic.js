// v0.65.0: Fenster „✨ Zauberturm“ – der Techbaum des Magiers (Tobias, Chat 34:
// „der "Zauberturm" sollte ein Button sein und kein Gebäude, damit die Fläche
// für die Produktion frei bleibt“). Oben neben dem Laden-Level ab Level 20.
//
// Je Element (Holz, Stein, Eisen, Pflanzen) eine Karte: welche Gebäude es
// verzaubert, was sie jetzt können, die nächste Stufe mit den Waren (✅ was im
// Laden-Lager reicht, ⬜ was fehlt) und „✨ Verzaubern“ mit Rückfrage. Die
// Regeln stehen in src/core/magic.js, die Zahlen in src/core/data/magic.js.

import { BUILDINGS } from '../core/data/buildings.js';
import { MAGIC_ELEMENTS, MAGIC_LEVEL } from '../core/data/magic.js';
import { enchant, magicPlan, magicStage, maxStage } from '../core/magic.js';
import { storageCount } from '../core/shop.js';
import { costText, itemCount, numberFormat } from './format.js';
import { createItemIcon } from './itemArt.js';
import { playSound } from './sound.js';

export function createMagicView({ state, panels, onChange, onEvent = () => {} }) {
  let open = false;
  let refs = null;
  let sig = '';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const names = (element) => element.buildings.map((type) => `${BUILDINGS[type].icon} ${BUILDINGS[type].name}`).join(', ');
  const nowText = (element, stage) => (stage > 0 ? element.stages[stage - 1].text : element.base);

  // Ändert sich etwas Sichtbares? (Stufen und die Waren, die gebraucht werden)
  function signature() {
    const parts = [state.shopLevel];
    for (const element of MAGIC_ELEMENTS) {
      const plan = magicPlan(state, element.id);
      parts.push(element.id, plan.stage, ...Object.keys(plan.cost).map((type) => storageCount(state, type)));
    }
    return parts.join('|');
  }

  async function ask(element) {
    const plan = magicPlan(state, element.id);
    if (plan.result === 'missing') {
      panels.toast(`Dir fehlen noch ${costText(plan.missing)}.`, 3500);
      return;
    }
    if (plan.result !== 'ok') return;
    const ok = await panels.confirm({
      title: `${element.name} verzaubern?`,
      text: `Magier Ambrosius nimmt dafür ${costText(plan.cost)} aus deinem Laden-Lager.\nDanach (Stufe ${plan.stage + 1} von ${maxStage(element.id)}): ${plan.next.text} – für alle ${element.buildings.map((t) => BUILDINGS[t].name).join(' und ')}, auch die, die du später baust.`,
      okLabel: '✨ Verzaubern',
    });
    if (!ok) return;
    const done = enchant(state, element.id);
    if (done.result === 'ok') {
      onChange();
      playSound('verzaubern'); // v0.66.0: bing
      panels.toast(`✨ ${element.name} verzaubert – Stufe ${done.stage}: ${done.next.text}.`, 4000);
      onEvent(`zauber:${element.id}`);
    } else if (done.result === 'missing') panels.toast(`Dir fehlen noch ${costText(done.missing)}.`, 3500);
    refresh(true);
  }

  function card(element, makeButton) {
    const stage = magicStage(state, element.id);
    const max = maxStage(element.id);
    const plan = magicPlan(state, element.id);
    const box = el('div', 'counter-card magic-card');
    box.dataset.magic = element.id;
    box.append(
      el('div', 'counter-head', `${element.icon} ${element.name} · Stufe ${stage} von ${max}`),
      el('div', 'magic-what', names(element)),
      el('div', 'magic-now', `Jetzt: ${nowText(element, stage)}`),
    );
    if (!plan.next) {
      box.classList.add('magic-done');
      box.append(el('div', 'counter-next', '✨ Ganz verzaubert.'));
      return box;
    }
    box.append(el('div', 'magic-next', `Stufe ${stage + 1}: ${plan.next.text}`));
    const list = el('div', 'goal-list');
    for (const [type, need] of Object.entries(plan.cost)) {
      const have = storageCount(state, type);
      const row = el('div', 'goal-row');
      row.classList.toggle('done', have >= need);
      row.append(
        el('span', 'goal-mark', have >= need ? '✅' : '⬜'),
        createItemIcon(type, 26),
        el('span', 'goal-name', itemCount(type, need)),
        el('span', 'goal-count', `${numberFormat.format(Math.min(have, need))} / ${numberFormat.format(need)}`),
      );
      list.append(row);
    }
    box.append(list);
    const button = makeButton({ label: '✨ Verzaubern', primary: true, onClick: () => ask(element) });
    button.dataset.magicAction = element.id;
    button.disabled = plan.result !== 'ok';
    box.append(button);
    if (plan.result === 'missing') box.append(el('div', 'counter-missing', `Es fehlen noch ${costText(plan.missing)}.`));
    return box;
  }

  function render() {
    if (!refs) return;
    sig = signature();
    const grid = el('div', 'counters magic-cards');
    for (const element of MAGIC_ELEMENTS) grid.append(card(element, refs.helpers.makeButton));
    refs.body.replaceChildren(grid);
  }

  function refresh(force = false) {
    if (!open) return;
    if (!panels.isModalOpen() || !refs.body.isConnected) {
      open = false;
      return;
    }
    if (force || signature() !== sig) render();
  }

  return {
    open() {
      const intro =
        state.shopLevel >= MAGIC_LEVEL
          ? 'Magier Ambrosius verzaubert alle Gebäude eines Elements – auch die, die du später baust. Er nimmt dafür Waren aus deinem Laden-Lager.'
          : `🔒 Ab Level ${MAGIC_LEVEL}.`;
      const build = (box, helpers) => {
        const body = el('div', 'magic-body');
        box.append(el('h2', null, '✨ Zauberturm'), el('p', 'modal-meta', intro), body);
        refs = { body, helpers };
      };
      panels.showModal(build, { className: 'magic-box' });
      open = true;
      render();
      onEvent('zauberturm');
    },
    refresh,
    isOpen: () => open,
  };
}
