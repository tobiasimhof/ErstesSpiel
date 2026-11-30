// v0.65.0: Techbaum des Magiers „✨ Zauberturm“ (Tobias, Chat 34/35) – die
// Regeln, ohne Grafik. Inhalte (Elemente, Kosten, Gebäude) in data/magic.js.
//
// Der Spielstand merkt sich je Element die Stufe (state.magic, 0–3). Jedes
// Gebäude eines verzauberten Elements trägt die Stufe zusätzlich bei sich
// (building.magic) – so wissen Vorrat und Anschlüsse ohne den ganzen
// Spielstand, wie es verzaubert ist (production.js, geometry.js). syncMagic
// hält beides gleich: nach dem Verzaubern, beim Laden und beim Bauen.

import { MAGIC_ELEMENTS, MAGIC_LEVEL } from './data/magic.js';
import { storageCount, takeFromStorage } from './shop.js';

export const MAGIC_IDS = MAGIC_ELEMENTS.map((e) => e.id);

// Neuer Spielstand: nichts verzaubert
export function createMagicState() {
  return Object.fromEntries(MAGIC_IDS.map((id) => [id, 0]));
}

export function magicElement(id) {
  return MAGIC_ELEMENTS.find((e) => e.id === id) ?? null;
}

// Zu welchem Element gehört ein Gebäude? (z. B. Ofen → 'holz', Beet → 'pflanzen')
export function elementOfBuilding(type) {
  return MAGIC_ELEMENTS.find((e) => e.buildings.includes(type))?.id ?? null;
}

export function magicStage(state, id) {
  return state.magic?.[id] ?? 0;
}

export function maxStage(id) {
  return magicElement(id)?.stages.length ?? 0;
}

// Wie stark ein Gebäude dieses Typs gerade verzaubert ist (0 = gar nicht)
export function magicOfType(state, type) {
  const id = elementOfBuilding(type);
  return id ? magicStage(state, id) : 0;
}

// Ab Level 20 gibt es den Zauberturm (Knopf „✨“)
export function isMagicOpen(state) {
  return state.shopLevel >= MAGIC_LEVEL;
}

// Trägt die Stufe in jedes Gebäude ein (building.magic, nur wenn > 0).
export function syncMagic(state) {
  for (const b of state.buildings ?? []) applyMagic(state, b);
}

export function applyMagic(state, building) {
  const stage = magicOfType(state, building.type);
  if (stage > 0) building.magic = stage;
  else delete building.magic;
  return building;
}

// Was die nächste Stufe eines Elements bräuchte:
// { id, stage, next, cost, missing, result } – result: 'ok' | 'locked'
// (unter Level 20) | 'max' (alle Stufen) | 'missing' (Waren fehlen) |
// 'invalid'. missing: { Ware: so viele fehlen im Laden-Lager }.
export function magicPlan(state, id) {
  const element = magicElement(id);
  if (!element) return { id, stage: 0, next: null, cost: {}, missing: {}, result: 'invalid' };
  const stage = magicStage(state, id);
  const next = element.stages[stage] ?? null;
  const plan = { id, stage, next, cost: next?.cost ?? {}, missing: {}, result: 'ok' };
  if (!next) return { ...plan, result: 'max' };
  for (const [type, n] of Object.entries(next.cost)) {
    const lack = n - storageCount(state, type);
    if (lack > 0) plan.missing[type] = lack;
  }
  if (!isMagicOpen(state)) return { ...plan, result: 'locked' };
  if (Object.keys(plan.missing).length > 0) return { ...plan, result: 'missing' };
  return plan;
}

// Verzaubert ein Element um eine Stufe: die Waren kommen aus dem Laden-Lager,
// alle Gebäude des Elements wirken sofort stärker. Gibt den Plan zurück.
export function enchant(state, id) {
  const plan = magicPlan(state, id);
  if (plan.result !== 'ok') return plan;
  for (const [type, n] of Object.entries(plan.cost)) takeFromStorage(state, type, n);
  state.magic = { ...createMagicState(), ...state.magic, [id]: plan.stage + 1 };
  syncMagic(state);
  return { ...plan, stage: plan.stage + 1 };
}
