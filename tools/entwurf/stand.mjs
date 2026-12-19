// Prüfwerkzeug für Level-Entwürfe (M5, v0.77.5, Tobias, Chat 47): der Stand
// des Spiels als Kopie im Speicher.
//
// echterStand()  – eine Kopie der echten Datentabellen (alle Level)
// standBis(bis)  – eine Kopie, in der nur steht, was es bis Level `bis` gibt
//                  (für die Probe: „Stand bis Level 24“ + Entwurf von Level 25)
//
// Beides sind Kopien (structuredClone): Was das Werkzeug darin ändert, kommt
// nie in die echten Tabellen und nie in eine Datei unter src/. Ein Test prüft,
// dass die echten Tabellen nach einem Lauf unverändert sind.
//
// Grenze: standBis nimmt nur weg, was ein späteres Level NEU gebracht hat.
// Hat ein späteres Level alte Werte geändert (wie Level 24 die Zeiten von
// Tontopf, Stahldraht und Klinge), stehen in der Kopie die neuen Werte – den
// alten Stand kennen die Tabellen nicht mehr.

import { BUILD_TABS, BUILD_ALWAYS } from '../../src/core/data/buildings.js';
import { ECHTE_DATEN, rechner } from '../zahlen.mjs';

export function echterStand() {
  const d = structuredClone({ ...ECHTE_DATEN, BUILD_TABS, BUILD_ALWAYS });
  return d;
}

export function standBis(bis) {
  const voll = echterStand();
  if (!Number.isInteger(bis) || bis < 1 || bis > voll.MAX_LEVEL) throw new Error(`Stand bis Level ${bis} gibt es nicht (1 bis ${voll.MAX_LEVEL})`);
  // Die Level rechnet das Werkzeug mit den vollständigen Tabellen aus
  const r = rechner(voll);
  const d = echterStand();

  d.ITEMS = keep(d.ITEMS, (type) => r.itemLevel(type) <= bis);
  d.RECIPES = keep(d.RECIPES, (key) => r.recipeLevel(key) <= bis);
  d.BUILDINGS = keep(d.BUILDINGS, (type) => r.buildingLevel(type) <= bis);
  for (const b of Object.values(d.BUILDINGS)) {
    const p = b.production;
    if (p?.kind === 'workshop') p.recipes = p.recipes.filter((key) => key in d.RECIPES);
    if (p?.kind === 'source' && p.inputs) p.inputs = keep(p.inputs, (input, output) => input in d.ITEMS && output in d.ITEMS);
    if (p?.kind === 'garden') {
      p.crops = keep(p.crops, (seed, crop) => seed in d.ITEMS && crop.plant in d.ITEMS);
      if (p.magic?.outputs) p.magic.outputs = keep(p.magic.outputs, (plant, output) => plant in d.ITEMS && output in d.ITEMS);
    }
  }
  d.BUILD_TABS = d.BUILD_TABS.map((tab) => ({ ...tab, buildings: tab.buildings.filter((type) => type in d.BUILDINGS) }));
  d.LEVELS = keep(d.LEVELS, (level) => Number(level) <= bis);
  d.MAX_LEVEL = bis;
  d.SHOP_LEVELS = keep(d.SHOP_LEVELS, (level) => Number(level) <= bis);
  d.LAND_MORE = d.LAND_MORE.filter((more) => more.level <= bis);
  return d;
}

// Eine Tabelle {Schlüssel: Wert} ohne die Einträge, die `ok` ablehnt
function keep(table, ok) {
  return Object.fromEntries(Object.entries(table).filter(([key, value]) => ok(key, value)));
}
