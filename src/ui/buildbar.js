// Untere Leisten: Grundleiste (Laden, Bauen), Bauleiste und Werkzeugleiste
// (während man baut).
//
// Bauleiste (seit v0.18.0, Tobias): links immer sichtbar, was man oft braucht
// (Förderband, Lagerhaus, Versandportal, Verschieben, Abreißen).
// v0.61.0 (Tobias, Chat 33, Möglichkeit A): rechts daneben die 3 zuletzt
// gebauten Gebäude und der Knopf „🏭 Gebäude“; er öffnet den Katalog – links
// die Bereiche (Holz, Stein, Eisen, Erde, Werkstatt), rechts die Gebäude als
// große Kacheln mit Kosten und dem, was sie herstellen. Damit passen beliebig
// viele Bereiche und Gebäude auch aufs Handy.

import { BELT_COST, BUILDINGS, BUILD_ALWAYS, BUILD_TABS } from '../core/data/buildings.js';
import { RECIPES } from '../core/data/recipes.js';
import { buildingLevel, isBuildingUnlocked, itemLevel, recipeLevel } from '../core/levels.js';
import { canAfford } from '../core/shop.js';
import { costText } from './format.js';
import { createItemIcon, redrawItemIcons } from './itemArt.js';
import { onPress } from './press.js';

// Kurze Namen für die schmalen Knöpfe links.
const SHORT_NAMES = { versandportal: 'Portal' };

const TOOLS_BEFORE = [{ tool: 'belt', icon: '➡️', name: 'Förderband', cost: BELT_COST, suffix: 'je Feld' }];
const TOOLS_AFTER = [
  // v0.11.0: Bereich markieren und verschieben, drehen oder abreißen
  { tool: 'area', icon: '✥', name: 'Verschieben', meta: 'Bereich markieren' },
  { tool: 'erase', icon: '🧹', name: 'Abreißen', meta: 'Bänder & Gebäude' },
];

const TOOL_MODES = ['place', 'belt', 'erase', 'area', 'areaMove', 'areaCopy'];

// v0.61.0: so viele Gebäude stehen als „Zuletzt gebaut“ in der Leiste
export const RECENT_COUNT = 3;
const MENU_BUILDINGS = BUILD_TABS.flatMap((tab) => tab.buildings);

// Die Gebäude für „Zuletzt gebaut“ (neuestes zuerst): erst die gemerkten
// (remembered, neuestes zuerst), dann die zuletzt gesetzten der Fabrik (höchste
// Nummer zuerst), dann – solange noch Platz ist, z. B. am Anfang – die zuletzt
// freigeschalteten. Nur freigeschaltete Gebäude aus dem Katalog, jedes einmal.
export function recentBuildTypes(state, remembered = [], count = RECENT_COUNT) {
  const placed = [...state.buildings].sort((a, b) => b.id - a.id).map((b) => b.type);
  const newest = MENU_BUILDINGS.map((type, i) => ({ type, i }))
    .sort((a, b) => buildingLevel(b.type) - buildingLevel(a.type) || a.i - b.i)
    .map((e) => e.type);
  const result = [];
  for (const type of [...remembered, ...placed, ...newest]) {
    if (result.length >= count) break;
    if (result.includes(type) || !MENU_BUILDINGS.includes(type) || !isBuildingUnlocked(state, type)) continue;
    result.push(type);
  }
  return result;
}

// Merkt ein neu gebautes Gebäude vorn in der Liste (höchstens 6 Einträge).
export function rememberBuild(remembered = [], type) {
  return [type, ...remembered.filter((t) => t !== type)].slice(0, 6);
}

// v0.61.0: Was ein Gebäude herstellt (Waren), für die Kacheln im Katalog – nur,
// was es bis zum aktuellen Level (bzw. bis zu seinem eigenen Level) gibt.
export function buildingProducts(type, state) {
  const p = BUILDINGS[type]?.production;
  if (!p) return [];
  const upTo = Math.max(state.shopLevel, buildingLevel(type));
  let items = [];
  if (p.kind === 'workshop') items = p.recipes.filter((r) => recipeLevel(r) <= upTo).map((r) => RECIPES[r].output);
  else if (p.kind === 'source') items = p.output ? [p.output] : Object.values(p.inputs ?? {});
  else if (p.kind === 'garden') items = Object.values(p.crops).map((c) => c.plant);
  return [...new Set(items)].filter((item) => itemLevel(item) <= upTo);
}

function buildingEntry(type, extra = {}) {
  const def = BUILDINGS[type];
  return { tool: type, building: true, icon: def.icon, name: def.name, cost: def.cost ?? {}, ...extra };
}

// Baukosten als kleine Warenbilder mit Anzahl, z. B. „40 ▣“.
function costNode(cost, suffix) {
  const node = document.createElement('span');
  node.className = 'build-meta build-cost';
  node.title = costText(cost);
  for (const [type, n] of Object.entries(cost)) {
    const part = document.createElement('span');
    part.className = 'cost-part';
    part.append(String(n), createItemIcon(type, 15));
    node.append(part);
  }
  if (suffix) node.append(suffix);
  return node;
}

function entryButton(entry) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'build-item';
  button.dataset.tool = entry.tool;
  if (entry.tab) button.dataset.tab = entry.tab;
  const icon = document.createElement('span');
  icon.className = 'build-icon';
  icon.textContent = entry.icon;
  const name = document.createElement('span');
  name.className = 'build-name';
  name.textContent = entry.shortName ?? entry.name;
  if (entry.shortName) button.title = entry.name;
  let meta;
  if (entry.cost) {
    meta = costNode(entry.cost, entry.suffix);
  } else {
    meta = document.createElement('span');
    meta.className = 'build-meta build-note'; // auf dem Handy ausgeblendet (zu schmal)
    meta.textContent = entry.meta;
  }
  button.append(icon, name, meta);
  entry.metaNode = meta;
  if (entry.building) {
    // Gesperrt (v0.9.0): statt der Kosten steht dort, ab welchem Level es das Gebäude gibt.
    const lock = document.createElement('span');
    lock.className = 'build-meta build-lock';
    lock.textContent = `🔒 Level ${buildingLevel(entry.tool)}`;
    lock.hidden = true;
    button.append(lock);
    entry.lock = lock;
  }
  entry.button = button;
  return button;
}

export function createBuildBar({
  panels,
  onShop,
  onOpenMenu,
  onCloseMenu,
  onSelectTool,
  onConfirm,
  onRotate,
  onCancel,
  onAreaMove,
  onAreaCopy,
  onAreaErase,
  initialTab,
  onTabChange,
  // v0.61.0: gemerkte zuletzt gebaute Gebäude (neuestes zuerst)
  getRemembered = () => [],
}) {
  const stage = document.getElementById('stage');
  const bottomBar = document.getElementById('bottom-bar');
  const buildBar = document.getElementById('build-bar');
  const toolBar = document.getElementById('tool-bar');
  const toolsBox = document.getElementById('build-tools');
  const recentBox = document.getElementById('build-recent');
  const recentLabel = document.getElementById('build-recent-label');
  const catalogButton = document.getElementById('build-catalog');
  const toolText = document.getElementById('tool-text');
  const toolRotate = document.getElementById('tool-rotate');
  const toolCancel = document.getElementById('tool-cancel');
  const toolConfirm = document.getElementById('tool-confirm');
  const toolAreaMove = document.getElementById('tool-area-move');
  const toolAreaCopy = document.getElementById('tool-area-copy');
  const toolAreaErase = document.getElementById('tool-area-erase');

  onPress(document.getElementById('btn-shop'), onShop);
  onPress(document.getElementById('btn-build'), onOpenMenu);
  onPress(document.getElementById('build-close'), onCloseMenu);
  onPress(toolRotate, onRotate);
  onPress(toolCancel, onCancel);
  onPress(toolConfirm, onConfirm);
  onPress(toolAreaMove, onAreaMove);
  onPress(toolAreaCopy, onAreaCopy);
  onPress(toolAreaErase, onAreaErase);
  onPress(catalogButton, () => openCatalog());

  // Links: immer sichtbar
  const toolEntries = [
    ...TOOLS_BEFORE,
    ...BUILD_ALWAYS.map((type) => buildingEntry(type, { shortName: SHORT_NAMES[type] })),
    ...TOOLS_AFTER,
  ];
  for (const entry of toolEntries) toolsBox.append(entryButton(entry));

  // Rechts: jedes Gebäude des Katalogs hat einen Knopf in der Leiste; zu sehen
  // sind nur die zuletzt gebauten (v0.61.0).
  const recentEntries = MENU_BUILDINGS.map((type) => {
    const tab = BUILD_TABS.find((t) => t.buildings.includes(type));
    return buildingEntry(type, { tab: tab.id });
  });
  for (const entry of recentEntries) {
    recentBox.append(entryButton(entry));
    entry.button.hidden = true;
  }

  const entries = [...toolEntries, ...recentEntries];
  for (const entry of entries) onPress(entry.button, () => onSelectTool(entry.tool));

  // Gesperrt, zu teuer oder baubar – für Leiste und Katalog gleich
  function applyEntryState(entry, state) {
    const locked = Boolean(entry.building) && !isBuildingUnlocked(state, entry.tool);
    entry.button.classList.toggle('locked', locked);
    if (entry.lock) entry.lock.hidden = !locked;
    entry.metaNode.hidden = locked;
    if (entry.cost) entry.button.classList.toggle('short', !locked && !canAfford(state, entry.cost));
  }

  // Die zuletzt gebauten in der Leiste: umgestellt wird nur, wenn sich etwas
  // ändert. Auf schmalen Handys (unter 820 px) passen nur 2 nebeneinander.
  const narrow = window.matchMedia?.('(max-width: 820px)');
  let recentOrder = null;
  function arrangeRecent(state) {
    const types = recentBuildTypes(state, getRemembered(), narrow?.matches ? 2 : RECENT_COUNT);
    const next = types.join(',');
    if (next === recentOrder) return;
    recentOrder = next;
    for (const entry of recentEntries) entry.button.hidden = !types.includes(entry.tool);
    recentBox.append(...types.map((type) => recentEntries.find((e) => e.tool === type).button));
    recentLabel.hidden = types.length === 0;
    fitNames();
  }

  // Lange Namen („Instrumentenbau“, „Holzfällerlager“) werden in den schmalen
  // Knöpfen etwas kleiner geschrieben, statt herauszuragen.
  function fitNames() {
    if (buildBar.hidden) return;
    for (const entry of entries) {
      if (entry.button.hidden) continue;
      const button = entry.button;
      const name = button.querySelector('.build-name');
      const fits = () => button.scrollWidth <= button.clientWidth + 1;
      name.classList.remove('tight', 'tighter');
      if (fits()) continue;
      name.classList.add('tight');
      if (fits()) continue;
      name.classList.replace('tight', 'tighter');
    }
  }

  // ---------- Katalog „🏭 Gebäude“ (v0.61.0) ----------
  let activeTab = BUILD_TABS.some((t) => t.id === initialTab) ? initialTab : BUILD_TABS[0].id;
  let lastState = null;
  let catalog = null; // { root, areas: Map, grid, entries }

  function catalogOpen() {
    return Boolean(catalog?.root.isConnected) && panels.isModalOpen();
  }

  function fillCatalog() {
    const state = lastState;
    const tab = BUILD_TABS.find((t) => t.id === activeTab);
    for (const [id, button] of catalog.areas) {
      const on = id === activeTab;
      button.classList.toggle('active', on);
      button.setAttribute('aria-selected', String(on));
    }
    catalog.entries = tab.buildings.map((type) => {
      const entry = buildingEntry(type, { tab: tab.id });
      const button = entryButton(entry);
      button.classList.add('catalog-item');
      const products = state ? buildingProducts(type, state) : [];
      if (products.length) {
        const makes = document.createElement('span');
        makes.className = 'catalog-makes';
        makes.title = 'stellt her';
        for (const item of products) makes.append(createItemIcon(item, 20));
        button.append(makes);
      }
      onPress(button, () => {
        panels.hideModal();
        onSelectTool(type);
      });
      return entry;
    });
    if (state) {
      // gesperrte Gebäude hinten, nach Level
      catalog.entries.sort((a, b) => {
        const la = isBuildingUnlocked(state, a.tool) ? 0 : buildingLevel(a.tool);
        const lb = isBuildingUnlocked(state, b.tool) ? 0 : buildingLevel(b.tool);
        return la - lb;
      });
      for (const entry of catalog.entries) applyEntryState(entry, state);
    }
    catalog.grid.replaceChildren(...catalog.entries.map((e) => e.button));
    catalog.grid.scrollTop = 0;
  }

  function updateCatalog(state) {
    if (!catalogOpen()) return;
    for (const entry of catalog.entries) applyEntryState(entry, state);
    for (const tab of BUILD_TABS) {
      const allLocked = tab.buildings.every((type) => !isBuildingUnlocked(state, type));
      const button = catalog.areas.get(tab.id);
      button.classList.toggle('locked', allLocked);
      button.querySelector('.catalog-area-lock').hidden = !allLocked;
    }
  }

  function showTab(id) {
    if (!BUILD_TABS.some((t) => t.id === id)) return;
    const changedTab = id !== activeTab;
    activeTab = id;
    if (catalogOpen()) fillCatalog();
    if (changedTab) onTabChange?.(id);
  }

  function openCatalog(tabId) {
    if (tabId && BUILD_TABS.some((t) => t.id === tabId)) {
      if (tabId !== activeTab) onTabChange?.(tabId);
      activeTab = tabId;
    }
    panels.showModal(
      (box, helpers) => {
        const root = helpers.el('div', 'catalog');
        root.id = 'catalog';
        const title = helpers.el('h2', null, '🏭 Gebäude');
        const body = helpers.el('div', 'catalog-body');
        const areasBox = helpers.el('div', 'catalog-areas');
        areasBox.setAttribute('role', 'tablist');
        const areas = new Map();
        for (const tab of BUILD_TABS) {
          const button = helpers.makeButton({ label: [createItemIcon(tab.item, 24), tab.name], onClick: () => showTab(tab.id) });
          button.classList.add('catalog-area');
          button.dataset.tab = tab.id;
          button.setAttribute('role', 'tab');
          const lock = helpers.el('span', 'catalog-area-lock', '🔒');
          lock.hidden = true;
          button.append(lock);
          areas.set(tab.id, button);
          areasBox.append(button);
        }
        const grid = helpers.el('div', 'catalog-grid');
        body.append(areasBox, grid);
        root.append(title, body);
        box.append(root);
        catalog = { root, areas, grid, entries: [] };
      },
      { className: 'catalog-box' },
    );
    fillCatalog();
    if (lastState) updateCatalog(lastState);
  }

  // Wie hoch die Leisten von unten über die Karte ragen (Bildschirmpixel).
  // Die Bauleiste samt Schild „Zuletzt gebaut“ ist die höchste; um so viel
  // lässt sich die Karte nach oben schieben (v0.18.0), damit nichts dauerhaft
  // verdeckt ist.
  function coverOf(el) {
    const bottom = stage.getBoundingClientRect().bottom;
    let top = el.getBoundingClientRect().top;
    if (el === buildBar && !recentLabel.hidden) top = Math.min(top, recentLabel.getBoundingClientRect().top);
    return Math.max(0, Math.round(bottom - top));
  }
  let buildCover = 0;
  function measure() {
    const wasHidden = buildBar.hidden;
    if (wasHidden) {
      buildBar.style.visibility = 'hidden';
      buildBar.hidden = false;
    }
    buildCover = coverOf(buildBar);
    if (wasHidden) {
      buildBar.hidden = true;
      buildBar.style.visibility = '';
    }
  }
  measure();

  let currentMode = 'normal';
  // Meldungen erscheinen über der gerade sichtbaren Leiste (CSS-Variable).
  function placeOverlays() {
    let cover = coverOf(bottomBar);
    if (currentMode === 'menu') cover = buildCover;
    else if (TOOL_MODES.includes(currentMode)) cover = coverOf(toolBar);
    stage.style.setProperty('--bottom-ui', `${cover}px`);
  }

  return {
    // mode: normal | menu | place | belt | erase | area | areaMove | areaCopy
    // v0.41.0: cancelLabel – beim Kopieren heißt „Abbrechen“ „✕ Fertig“
    setMode(mode, { text = '', confirmLabel = '✓ Fertig', cancelLabel = '✕ Abbrechen' } = {}) {
      currentMode = mode;
      stage.dataset.mode = mode;
      bottomBar.hidden = mode !== 'normal';
      // v0.10.2: Warenbilder bei jedem Öffnen neu zeichnen – der Browser darf
      // sie wegwerfen, wenn die App im Hintergrund war.
      if (mode === 'menu' && buildBar.hidden) redrawItemIcons(buildBar);
      buildBar.hidden = mode !== 'menu';
      if (mode === 'menu') {
        buildCover = coverOf(buildBar);
        fitNames();
      }
      toolBar.hidden = !TOOL_MODES.includes(mode);
      toolText.textContent = text;
      const moving = mode === 'place' || mode === 'areaMove' || mode === 'areaCopy';
      toolRotate.hidden = !moving;
      toolCancel.hidden = !moving;
      toolCancel.textContent = cancelLabel;
      toolAreaMove.hidden = mode !== 'area';
      toolAreaCopy.hidden = mode !== 'area';
      toolAreaErase.hidden = mode !== 'area';
      toolConfirm.textContent = confirmLabel;
      toolConfirm.disabled = false;
      placeOverlays();
    },
    setConfirmEnabled(enabled) {
      toolConfirm.disabled = !enabled;
    },
    setText(text) {
      toolText.textContent = text;
    },
    // Bereich (v0.11.0): Verschieben und Abreißen erst, wenn etwas markiert ist.
    setAreaEnabled(enabled) {
      toolAreaMove.disabled = !enabled;
      toolAreaCopy.disabled = !enabled;
      toolAreaErase.disabled = !enabled;
    },
    // Neu messen, wenn sich die Bildschirmgröße ändert.
    resize() {
      recentOrder = null;
      if (lastState) arrangeRecent(lastState);
      measure();
      placeOverlays();
      fitNames();
    },
    // Platz, den die Karte unten zusätzlich bekommt (Bildschirmpixel), mit
    // etwas Luft, damit der Rand des Grundstücks nicht am Schild klebt.
    bottomCover() {
      return buildCover + 8;
    },
    // v0.61.0: der Bereich, den der Katalog zeigt (gemerkt)
    activeTab() {
      return activeTab;
    },
    showTab,
    openCatalog,
    isCatalogOpen: catalogOpen,
    // Graut Gebäude aus, für die die Waren im Laden-Lager nicht reichen, und
    // zeigt gesperrte Gebäude mit Schloss. Beide bleiben antippbar und sagen
    // dann, was fehlt. Ein Bereich im Katalog, in dem noch alles gesperrt ist,
    // bekommt ebenfalls ein Schloss.
    updateCosts(state) {
      lastState = state;
      arrangeRecent(state);
      for (const entry of entries) applyEntryState(entry, state);
      updateCatalog(state);
    },
  };
}
