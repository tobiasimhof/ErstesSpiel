// Untere Leisten: Grundleiste (Laden, Bauen), Bauleiste und Werkzeugleiste
// (während man baut).
//
// Bauleiste (seit v0.18.0, Tobias): links immer sichtbar, was man oft braucht
// (Förderband, Lagerhaus, Versandportal, Verschieben, Abreißen).
// v0.61.0 (Tobias, Chat 33, Möglichkeit A): daneben der Knopf „🏭 Gebäude“; er
// öffnet den Katalog – links die Bereiche (Holz, Stein, Eisen, Erde, Werkstatt),
// rechts die Gebäude als große Kacheln mit Kosten und dem, was sie herstellen.
// Damit passen beliebig viele Bereiche und Gebäude auch aufs Handy.
// v0.62.0 (Tobias, Chat 34): ohne die 3 zuletzt gebauten – „das irgendwie irritiert“.
// v0.67.0 (Tobias, Chat 37): „ich möchte einmal auf bauen drücken und dann direkt
// das menü offen haben“ – „🔨 Bauen“ öffnet sofort den Katalog. Die Werkzeuge
// stehen als Schnellleiste (nur Bilder) immer unten rechts daneben: beim
// Wischen über die Karte verschwinden sie, in Ruhe sind sie halb durchsichtig,
// mit einem Werkzeug in der Hand ganz zu sehen. Beim Bauen gibt es statt der
// breiten Leiste nur ein kurzes Schild und die Knöpfe des Werkzeugs.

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
// Mit einer Vorschau in der Hand (Gebäude, Bereich) ist die Schnellleiste weg.
const PREVIEW_MODES = ['place', 'areaMove', 'areaCopy'];
// Welches Werkzeug der Schnellleiste gerade in der Hand ist
const ACTIVE_TOOL = { belt: 'belt', erase: 'erase', area: 'area' };
// So lange nach dem Loslassen, bis die Schnellleiste wieder erscheint (ms)
const SWIPE_SETTLE_MS = 220;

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
  onSelectTool,
  onConfirm,
  onRotate,
  onCancel,
  onAreaMove,
  onAreaCopy,
  onAreaErase,
  initialTab,
  onTabChange,
}) {
  const stage = document.getElementById('stage');
  const bottomBar = document.getElementById('bottom-bar');
  const quickBar = document.getElementById('build-bar');
  const toolBar = document.getElementById('tool-bar');
  const toolsBox = document.getElementById('build-tools');
  const shopButton = document.getElementById('btn-shop');
  const buildButton = document.getElementById('btn-build');
  const toolText = document.getElementById('tool-text');
  const toolRotate = document.getElementById('tool-rotate');
  const toolCancel = document.getElementById('tool-cancel');
  const toolConfirm = document.getElementById('tool-confirm');
  const toolAreaMove = document.getElementById('tool-area-move');
  const toolAreaCopy = document.getElementById('tool-area-copy');
  const toolAreaErase = document.getElementById('tool-area-erase');

  onPress(shopButton, onShop);
  onPress(buildButton, onOpenMenu);
  onPress(toolRotate, onRotate);
  onPress(toolCancel, onCancel);
  onPress(toolConfirm, onConfirm);
  onPress(toolAreaMove, onAreaMove);
  onPress(toolAreaCopy, onAreaCopy);
  onPress(toolAreaErase, onAreaErase);

  // Schnellleiste: immer sichtbar (nur Bilder, der Name steht im Titel)
  const toolEntries = [
    ...TOOLS_BEFORE,
    ...BUILD_ALWAYS.map((type) => buildingEntry(type, { shortName: SHORT_NAMES[type] })),
    ...TOOLS_AFTER,
  ];
  for (const entry of toolEntries) {
    const button = entryButton(entry);
    button.title = entry.name;
    button.setAttribute('aria-label', entry.name);
    toolsBox.append(button);
  }

  const entries = toolEntries;
  for (const entry of entries) onPress(entry.button, () => onSelectTool(entry.tool));

  // Gesperrt, zu teuer oder baubar – für Leiste und Katalog gleich
  function applyEntryState(entry, state) {
    const locked = Boolean(entry.building) && !isBuildingUnlocked(state, entry.tool);
    entry.button.classList.toggle('locked', locked);
    if (entry.lock) entry.lock.hidden = !locked;
    entry.metaNode.hidden = locked;
    if (entry.cost) entry.button.classList.toggle('short', !locked && !canAfford(state, entry.cost));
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

  // Wie hoch die Knöpfe unten über die Karte ragen (Bildschirmpixel). Um so
  // viel lässt sich die Karte nach oben schieben (v0.18.0), damit nichts
  // dauerhaft verdeckt ist.
  function coverOf(el) {
    const bottom = stage.getBoundingClientRect().bottom;
    return Math.max(0, Math.round(bottom - el.getBoundingClientRect().top));
  }

  let currentMode = 'normal';
  // Meldungen erscheinen über den Knöpfen unten bzw. über dem Schild des
  // Werkzeugs (CSS-Variablen).
  function placeOverlays() {
    const row = coverOf(bottomBar);
    stage.style.setProperty('--bottom-row', `${row}px`);
    const cover = toolText.hidden ? row : coverOf(toolText);
    stage.style.setProperty('--bottom-ui', `${cover}px`);
  }

  // v0.67.0: Wischen über die Karte – die Knöpfe unten verschwinden und kommen
  // erst wieder, wenn die Karte stillsteht (Tobias: „erst wenn man quasi
  // wieder still steht halb durchsichtig erscheinen“).
  let settleTimer = null;
  function setSwiping(on) {
    clearTimeout(settleTimer);
    if (on) {
      if (currentMode === 'normal') stage.classList.add('swiping');
      return;
    }
    settleTimer = setTimeout(() => stage.classList.remove('swiping'), SWIPE_SETTLE_MS);
  }

  return {
    // mode: normal | place | belt | erase | area | areaMove | areaCopy
    // v0.41.0: cancelLabel – beim Kopieren heißt „Abbrechen“ „✕ Fertig“
    setMode(mode, { text = '', confirmLabel = '✓ Fertig', cancelLabel = '✕ Abbrechen' } = {}) {
      currentMode = mode;
      stage.dataset.mode = mode;
      if (mode !== 'normal') {
        clearTimeout(settleTimer);
        stage.classList.remove('swiping');
      }
      const tool = TOOL_MODES.includes(mode);
      const moving = PREVIEW_MODES.includes(mode);
      shopButton.hidden = tool;
      buildButton.hidden = tool;
      quickBar.hidden = moving;
      for (const entry of entries) entry.button.classList.toggle('active', entry.tool === ACTIVE_TOOL[mode]);
      toolBar.hidden = !(moving || mode === 'area');
      toolConfirm.hidden = !tool;
      toolText.textContent = text;
      toolText.hidden = !tool || !text;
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
      toolText.hidden = !TOOL_MODES.includes(currentMode) || !text;
      placeOverlays();
    },
    // Bereich (v0.11.0): Verschieben und Abreißen erst, wenn etwas markiert ist.
    setAreaEnabled(enabled) {
      toolAreaMove.disabled = !enabled;
      toolAreaCopy.disabled = !enabled;
      toolAreaErase.disabled = !enabled;
    },
    // Neu messen, wenn sich die Bildschirmgröße ändert.
    resize() {
      placeOverlays();
    },
    // Platz, den die Karte unten zusätzlich bekommt (Bildschirmpixel), mit
    // etwas Luft, damit der Rand des Grundstücks nicht an den Knöpfen klebt.
    bottomCover() {
      return coverOf(bottomBar) + 8;
    },
    setSwiping,
    // v0.10.2: Warenbilder neu zeichnen (der Browser darf sie wegwerfen, wenn
    // die App im Hintergrund war) – jetzt beim Öffnen des Katalogs
    redrawIcons() {
      redrawItemIcons(quickBar);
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
      for (const entry of entries) applyEntryState(entry, state);
      updateCatalog(state);
    },
  };
}
