// Prüfwerkzeug für Level-Entwürfe (M5, v0.77.5): prüfen und rechnen.
//
// Bekommt den Stand vor dem Entwurf (basis) und das Ergebnis von
// entwurfEinlesen. Meldet:
//   fehler        ❌ passt so nicht ins Spiel (Fehler oder feste Grenze)
//   abweichung    ⚠️ weicht von einer bestehenden Regel ab (mit Quelle)
//   konvention    ⚠️ weicht von einer bewussten Konvention ab
//   abhaengigkeit 🔗 Abhängigkeiten und Änderungen
// und rechnet die Zahlen (nur rechnen, nicht bewerten). Es schlägt nichts vor
// und ergänzt nichts: Was sich wegen fehlender Angaben nicht rechnen lässt,
// bleibt leer.

import { readFileSync } from 'node:fs';

import { START_PLOT } from '../../src/core/state.js';
import { rechner } from '../zahlen.mjs';
import { WERT_REGEL } from './einlesen.mjs';

// Die Regeln, die das Werkzeug prüft – jede mit ihrer Quelle
export const REGELN = {
  einstellungen: { text: 'höchstens 4 Einstellungen je Maschine', quelle: 'Tobias, Chat 32; `tests/sternwarte.test.js`' },
  eingaenge: { text: 'höchstens 2 Eingänge je Maschine und höchstens 2 verschiedene Zutaten je Rezept', quelle: 'Tobias, Chat 19; `tests/schreibstube.test.js`' },
  wert: { text: WERT_REGEL.text, quelle: WERT_REGEL.quelle },
  baukosten: { text: 'Baukosten höchstens so viel, wie ein Rohstoff seiner Stufe als Teile einbringt (Level 1: 40 Holzplatten, Level 2: 40 Steinplatten, ab Level 3: 40 Eisenstangen); bis Level 2 außerdem höchstens ein Holzstamm', quelle: '`docs/inhalte/GEBAEUDE.md`, `tests/market.test.js`' },
  baukostenErde: { text: 'Gebäude im Bereich Erde höchstens so viel, wie ein Leinsamen als Verbände einbringt', quelle: '`docs/inhalte/GEBAEUDE.md`, `tests/apotheke.test.js`, `tests/badehaus.test.js`' },
  auftraege: { text: '2–5 Aufträge je Level', quelle: 'Tobias; `docs/inhalte/LEVEL.md`, `tests/levels.test.js`' },
  aufstieg: { text: 'jeder Aufstieg kostet mehr als der vorige', quelle: '`tests/levels.test.js`' },
  geschenk: { text: 'ab Level 11 kein Geschenk mehr', quelle: 'Tobias, Chat 28 („Das sollte mit Level 10 enden“); `tests/levels.test.js`' },
  groesse: { text: 'Gebäude mit Herstellung sind 2 × 2 groß (bisher alle; kein allgemeiner Test)', quelle: '`src/core/data/buildings.js`; je Gebäude geprüft, z. B. `tests/stadtrecht.test.js`' },
  katalog: { text: 'Katalog-Reihenfolge: ein neues Gebäude kommt hinter die alten seines Bereichs (Konvention)', quelle: 'Tobias, Chat 47; `docs/inhalte/GEBAEUDE.md`, `tests/regeln.test.js` (R1)' },
  meilenstein: { text: 'Meilenstein-Satz von Hilde am Ende eines Kapitels (Konvention)', quelle: 'Tobias, Chat 47; `docs/inhalte/LEVEL.md`, `tests/regeln.test.js` (R4)' },
};

const MAX_SETTINGS = 4;
const MAX_INPUTS = 2;

// Kamera: so weit lässt sich höchstens herauszoomen (src/view3d/camera3d.js).
// Die Datei lädt three.js und lässt sich hier nicht importieren; deshalb wird
// die Zahl aus dem Text gelesen (ein Test prüft, dass das gelingt).
export function kameraGrenze() {
  const text = readFileSync(new URL('../../src/view3d/camera3d.js', import.meta.url), 'utf8');
  const max = Number(/export const MAX_DISTANCE = (\d+(?:\.\d+)?);/.exec(text)?.[1]);
  const zoom = Number(/const ZOOM_OUT = (\d+(?:\.\d+)?);/.exec(text)?.[1]);
  if (!(max > 0) || !(zoom > 0)) throw new Error('Kamera-Grenze in src/view3d/camera3d.js nicht gefunden');
  return { max, zoom };
}

export function entwurfPruefen(basis, ergebnis) {
  const d = ergebnis.daten;
  const L = ergebnis.level;
  const meldungen = [...ergebnis.meldungen];
  // regel: Schlüssel in REGELN – dann stehen Regel und Quelle mit im Bericht
  const melde = (art, thema, text, regel) => meldungen.push({ art, thema, text, ...(regel ? { regel, quelle: REGELN[regel].quelle } : {}) });
  const gemeldet = (regel) => meldungen.some((m) => m.regel === regel);
  const regelOk = []; // geprüfte Regeln ohne Abweichung
  if (meldungen.some((m) => m.thema === 'Level' && m.art === 'fehler') && !d.LEVELS[L]) return { meldungen, regelOk, zahlen: null };

  const r = rechner(d);
  const rb = rechner(basis);
  const nameOf = (type) => d.ITEMS[type]?.name ?? type;
  const neu = ergebnis.neu;
  const newGoods = new Set(neu.waren);

  // ---------- Kreisläufe ----------
  const ways = r.producers();
  const firstWay = (item) => ways[item]?.[0];
  const inputsOf = (item) => {
    const way = firstWay(item);
    if (!way) return [];
    if (way.kind === 'recipe') return Object.keys(way.inputs);
    if (way.kind === 'source') return [way.input];
    return [way.seed];
  };
  const cycles = [];
  const inCycle = new Set();
  const state = new Map(); // 1 = wird besucht, 2 = fertig
  const visit = (item, path) => {
    if (state.get(item) === 2) return;
    if (state.get(item) === 1) {
      const loop = path.slice(path.indexOf(item));
      loop.forEach((x) => inCycle.add(x));
      cycles.push([...loop, item]);
      return;
    }
    state.set(item, 1);
    for (const input of inputsOf(item)) visit(input, [...path, item]);
    state.set(item, 2);
  };
  for (const item of Object.keys(d.ITEMS)) visit(item, []);
  for (const loop of cycles) melde('fehler', 'Kreislauf', `${loop.map(nameOf).join(' → ')}: Die Ware braucht über Umwege sich selbst.`);

  // ---------- Was lässt sich rechnen? ----------
  const memo = new Map();
  const berechenbar = (item, seen = new Set()) => {
    if (memo.has(item)) return memo.get(item);
    const def = d.ITEMS[item];
    let ok;
    if (!def || inCycle.has(item) || seen.has(item)) ok = false;
    else if (def.raw && !def.grown) ok = def.buyPrice > 0;
    else {
      const way = firstWay(item);
      const next = new Set(seen).add(item);
      if (!way) ok = false;
      else if (way.kind === 'garden') ok = way.seconds > 0 && berechenbar(way.seed, next);
      else if (way.kind === 'source') ok = way.seconds > 0 && Number.isFinite(way.seconds) && berechenbar(way.input, next);
      else ok = d.RECIPES[way.key]?.amount > 0 && d.RECIPES[way.key]?.time > 0 && Object.keys(way.inputs).every((x) => berechenbar(x, next));
    }
    memo.set(item, ok);
    return ok;
  };

  // ---------- ❌ Ab welchem Level gibt es eine Ware? ----------
  const levelOf = (item) => r.itemLevel(item);
  for (const id of neu.waren) {
    if (d.ITEMS[id].raw) continue;
    if (!firstWay(id)) melde('fehler', 'Waren', `${nameOf(id)}: Keine Maschine stellt diese Ware her.`);
  }
  for (const key of neu.rezepte) {
    const rec = d.RECIPES[key];
    for (const input of Object.keys(rec.inputs)) {
      const lv = levelOf(input);
      if (lv > L) melde('fehler', 'Rezepte', `${nameOf(rec.output)}: Zutat ${nameOf(input)} ${Number.isFinite(lv) ? `gibt es erst ab Level ${lv}` : 'stellt keine Maschine her'}.`);
    }
  }
  for (const [i, q] of d.LEVELS[L].quests.entries()) {
    for (const item of Object.keys(q.items)) {
      const lv = levelOf(item);
      if (lv > L) melde('fehler', 'Aufträge', `Auftrag ${i + 1}: ${nameOf(item)} ${Number.isFinite(lv) ? `gibt es erst ab Level ${lv}` : 'stellt keine Maschine her'}.`);
    }
  }
  for (const type of neu.gebaeude) {
    for (const item of Object.keys(d.BUILDINGS[type].cost)) {
      const lv = levelOf(item);
      if (lv > L) melde('fehler', 'Gebäude', `${d.BUILDINGS[type].name}: Baukosten ${nameOf(item)} ${Number.isFinite(lv) ? `gibt es erst ab Level ${lv}` : 'stellt keine Maschine her'}.`);
    }
  }
  for (const item of Object.keys(d.LEVELS[L].gift ?? {})) {
    if (!(d.ITEMS[item]?.buyPrice > 0)) melde('fehler', 'Aufstieg', `Geschenk ${nameOf(item)} gibt es nicht beim Händler.`);
  }

  // ---------- ❌ Feste Grenzen: Einstellungen, Eingänge, Laden-Lager ----------
  const touched = [...new Set([...neu.gebaeude, ...neu.einstellungen.map((e) => e.maschine)])].filter((t) => d.BUILDINGS[t].production?.kind === 'workshop');
  let settingsOk = true;
  for (const type of touched) {
    const n = d.BUILDINGS[type].production.recipes.length;
    if (n > MAX_SETTINGS) {
      settingsOk = false;
      melde('fehler', 'Maschinen', `${d.BUILDINGS[type].name}: ${n} Einstellungen – höchstens ${MAX_SETTINGS}.`, 'einstellungen');
    }
  }
  if (settingsOk && touched.length) regelOk.push('einstellungen');
  let inputsOk = true;
  for (const type of neu.gebaeude) {
    const n = d.BUILDINGS[type].ports.filter((p) => p.kind === 'in').length;
    if (n > MAX_INPUTS) {
      inputsOk = false;
      melde('fehler', 'Maschinen', `${d.BUILDINGS[type].name}: ${n} Eingänge – höchstens ${MAX_INPUTS}.`, 'eingaenge');
    }
  }
  for (const key of neu.rezepte) {
    const rec = d.RECIPES[key];
    const kinds = Object.keys(rec.inputs).length;
    const ports = d.BUILDINGS[rec.building].ports.filter((p) => p.kind === 'in').length;
    if (kinds > MAX_INPUTS || kinds > ports) {
      inputsOk = false;
      melde('fehler', 'Rezepte', `${nameOf(rec.output)}: ${kinds} verschiedene Zutaten – ${d.BUILDINGS[rec.building].name} hat ${ports} Eingänge, höchstens ${MAX_INPUTS} Zutaten je Rezept.`, 'eingaenge');
    }
  }
  if (inputsOk && (neu.gebaeude.length || neu.rezepte.length)) regelOk.push('eingaenge');

  const lager = groesstesLager(d, L);
  for (const [i, q] of d.LEVELS[L].quests.entries()) {
    const pieces = Object.values(q.items).reduce((a, b) => a + b, 0);
    if (pieces > lager.plaetze) melde('fehler', 'Aufträge', `Auftrag ${i + 1}: ${pieces} Stück passen nicht ins Laden-Lager (höchstens ${lager.plaetze} Plätze, ${lager.text}).`);
  }

  // ---------- ⚠️ Regeln ----------
  // Wert = Zutaten + 20 %: für neue Waren mit Rezept, für alte Waren, deren
  // Rezept oder Wert sich ändert, und für alte Waren, die eine solche Ware als
  // Zutat brauchen (bei alten Waren nur, wenn sich ihr Regelwert ändert – alte
  // Ausnahmen wie die Tränke stehen schon so im Spiel)
  const valueChecked = [];
  const changedOutputs = ergebnis.aenderungen.filter((a) => a.art === 'Rezept').map((a) => d.RECIPES[a.id].output);
  const changedValues = ergebnis.aenderungen.filter((a) => a.art === 'Ware').map((a) => a.id);
  const changed = new Set([...changedOutputs, ...changedValues]);
  const consumers = Object.values(d.RECIPES).filter((rec) => Object.keys(rec.inputs).some((x) => changed.has(x))).map((rec) => rec.output);
  const ruleValue = (item, data = d, way = firstWay(item)) => {
    if (way?.kind !== 'recipe') return null;
    const rec = data.RECIPES[way.key];
    const parts = Object.entries(rec.inputs).map(([x, n]) => [n, data.ITEMS[x]?.price]);
    if (!(rec.amount > 0) || parts.some(([, p]) => !(p > 0))) return null;
    const zutaten = parts.reduce((s, [n, p]) => s + n * p, 0);
    return { zutaten, menge: rec.amount, wert: Math.round((zutaten * WERT_REGEL.faktor) / rec.amount) };
  };
  const waysBefore = rb.producers();
  for (const item of [...new Set([...neu.waren, ...changed, ...consumers])]) {
    const def = d.ITEMS[item];
    if (def.raw || !(def.price > 0) || inCycle.has(item)) continue;
    const rule = ruleValue(item);
    if (!rule) continue;
    const old = item in basis.ITEMS ? { price: basis.ITEMS[item].price, rule: ruleValue(item, basis, waysBefore[item]?.[0]) } : null;
    if (old && !changed.has(item) && old.rule?.wert === rule.wert) continue;
    valueChecked.push(item);
    if (def.price !== rule.wert) {
      const pct = (x) => `${x < 0 ? '−' : '+'}${fmt(Math.abs(x * 100), 1)} %`;
      const aufschlag = def.price / (rule.zutaten / rule.menge) - 1;
      const bisher = old ? ` Bisher: Wert ${fmt(old.price)}, nach der Regel ${old.rule ? fmt(old.rule.wert) : '–'}.` : '';
      melde('abweichung', 'Werte', `${def.name}: Wert ${fmt(def.price)}, nach der Regel wären es ${fmt(rule.wert)} (${pct(def.price / rule.wert - 1)}). Zutaten ${fmt(rule.zutaten)} Gold${rule.menge !== 1 ? ` für ${rule.menge} Stück` : ''}, Aufschlag ${pct(aufschlag)} statt +20 %.${bisher}`, 'wert');
    }
  }
  if (valueChecked.length && !gemeldet('wert')) regelOk.push('wert');

  // Baukosten
  const limits = baukostenGrenzen(d);
  const buildingCosts = [...new Set([...neu.gebaeude, ...ergebnis.aenderungen.filter((a) => a.art === 'Gebäude').map((a) => a.id)])];
  for (const type of buildingCosts) {
    const b = d.BUILDINGS[type];
    const worth = r.goodsValue(b.cost);
    const level = b.level ?? 1;
    const limit = limits.stufe[Math.min(level, 3)];
    if (worth > limit) {
      melde('abweichung', 'Baukosten', `${b.name}: Baukosten ${fmt(worth)} Gold an Waren – höchstens ${fmt(limit)}.`, 'baukosten');
    }
    if (level <= 2 && worth > limits.holzstamm) {
      melde('abweichung', 'Baukosten', `${b.name}: Baukosten ${fmt(worth)} – am Anfang höchstens ein Holzstamm (${fmt(limits.holzstamm)}).`, 'baukosten');
    }
    const tab = d.BUILD_TABS.find((t) => t.buildings.includes(type));
    if (tab?.id === 'kraeuter' && worth > limits.erde) {
      melde('abweichung', 'Baukosten', `${b.name}: Gebäude im Bereich Erde kostet ${fmt(worth)} – höchstens ${fmt(limits.erde)}.`, 'baukostenErde');
    }
  }
  if (buildingCosts.length && !gemeldet('baukosten')) regelOk.push('baukosten');
  if (!gemeldet('baukostenErde') && buildingCosts.some((type) => d.BUILD_TABS.find((t) => t.buildings.includes(type))?.id === 'kraeuter')) regelOk.push('baukostenErde');

  // Aufträge, Aufstieg, Geschenk
  const quests = d.LEVELS[L].quests.length;
  if (quests < 2 || quests > 5) melde('abweichung', 'Aufträge', `${quests} Aufträge – sonst 2 bis 5 je Level.`, 'auftraege');
  else regelOk.push('auftraege');
  const before = d.LEVELS[L - 1]?.cost ?? 0;
  if (d.LEVELS[L].cost !== undefined) {
    if (d.LEVELS[L].cost <= before) melde('abweichung', 'Aufstieg', `Aufstieg ${fmt(d.LEVELS[L].cost)} Gold – nicht mehr als Level ${L - 1} (${fmt(before)}).`, 'aufstieg');
    else regelOk.push('aufstieg');
  }
  if (L >= 11) {
    if (d.LEVELS[L].gift && Object.keys(d.LEVELS[L].gift).length) melde('abweichung', 'Aufstieg', `Geschenk beim Aufstieg – ab Level 11 gibt es keine Geschenke mehr.`, 'geschenk');
    else regelOk.push('geschenk');
  }
  // Größe: nur, wenn sie im Entwurf steht
  const sizeUnknown = [];
  for (const type of neu.gebaeude) {
    const size = d.BUILDINGS[type].size;
    if (!size) sizeUnknown.push(d.BUILDINGS[type].name);
    else if (size[0] !== 2 || size[1] !== 2) melde('abweichung', 'Gebäude', `${d.BUILDINGS[type].name}: ${size.join(' × ')} groß – bisher sind alle Maschinen 2 × 2.`, 'groesse');
  }
  if (neu.gebaeude.length && !sizeUnknown.length && !gemeldet('groesse')) regelOk.push('groesse');

  // Konventionen
  const order = [];
  for (const type of neu.gebaeude) {
    const tab = d.BUILD_TABS.find((t) => t.buildings.includes(type));
    if (!tab) continue;
    const list = tab.buildings;
    const pos = list.indexOf(type);
    const later = list.slice(0, pos).filter((t) => r.buildingLevel(t) > r.buildingLevel(type));
    if (later.length) melde('konvention', 'Katalog', `${d.BUILDINGS[type].name} steht vor Gebäuden späterer Level (${later.map((t) => d.BUILDINGS[t].name).join(', ')}).`, 'katalog');
    else order.push(`${d.BUILDINGS[type].name} im Bereich ${tab.name} hinter ${list[pos - 1] ? d.BUILDINGS[list[pos - 1]].name : '–'}`);
  }
  if (order.length && order.length === neu.gebaeude.length) regelOk.push('katalog');
  const kapitel = ergebnis.entwurf?.kapitelende;
  if (kapitel) {
    if (!kapitel.meilenstein) melde('konvention', 'Geschichte', 'Das Kapitel endet, aber der Meilenstein-Satz von Hilde fehlt.', 'meilenstein');
    else regelOk.push('meilenstein');
  }

  // ---------- 🔗 Abhängigkeiten ----------
  const users = (data, item) => {
    const list = [];
    for (const [key, rec] of Object.entries(data.RECIPES)) if (rec.inputs[item]) list.push(data.ITEMS[rec.output]?.name ?? key);
    for (const b of Object.values(data.BUILDINGS)) if (b.cost?.[item]) list.push(`Baukosten ${b.name}`);
    return list;
  };
  const abnehmer = [];
  for (const item of Object.keys(basis.ITEMS)) {
    const vorher = users(basis, item);
    const nachher = users(d, item);
    const dazu = nachher.filter((x) => !vorher.includes(x));
    if (dazu.length) abnehmer.push({ ware: item, name: nameOf(item), vorher, dazu });
  }
  const asked = new Set(d.LEVELS[L].quests.flatMap((q) => Object.keys(q.items)));
  for (const id of neu.waren) {
    if (d.ITEMS[id].raw) continue;
    if (!users(d, id).length && !asked.has(id)) melde('abhaengigkeit', 'Verwendung', `${nameOf(id)} wird nirgends gebraucht – weder als Zutat noch als Baukosten noch in einem Auftrag (nur für die Theke).`);
  }
  const plaetze = touched.map((type) => ({ name: d.BUILDINGS[type].name, belegt: d.BUILDINGS[type].production.recipes.length, frei: MAX_SETTINGS - d.BUILDINGS[type].production.recipes.length }));
  const tiers = (calc, data, ok) => {
    const counts = {};
    for (const type of Object.keys(data.ITEMS)) {
      if (data.ITEMS[type].raw || !(data.ITEMS[type].price > 0) || !ok(type)) continue;
      const t = calc.itemTier(type);
      counts[t] = (counts[t] ?? 0) + 1;
    }
    return counts;
  };
  const hasWay = (type) => !inCycle.has(type) && allWays(type);
  const allWays = (type, seen = new Set()) => {
    const def = d.ITEMS[type];
    if (!def || seen.has(type)) return false;
    if (def.raw) return true;
    if (!firstWay(type)) return false;
    return inputsOf(type).every((x) => allWays(x, new Set(seen).add(type)));
  };
  const raute = { vorher: tiers(rb, basis, () => true), nachher: tiers(r, d, hasWay) };
  const ohneStufe = Object.keys(d.ITEMS).filter((t) => !d.ITEMS[t].raw && d.ITEMS[t].price > 0 && !hasWay(t));

  // ---------- 📊 Zahlen ----------
  const questItems = {};
  for (const q of d.LEVELS[L].quests) for (const [item, n] of Object.entries(q.items)) questItems[item] = (questItems[item] ?? 0) + n;
  const offen = Object.keys(questItems).filter((item) => !berechenbar(item) || !(d.ITEMS[item].price > 0));
  const levelZahlen = { waren: questItems, offen, gold: null, xp: null };
  if (Object.keys(questItems).length && !d.LEVELS[L].quests.some((q) => q.ungueltig) && Object.keys(questItems).every((item) => d.ITEMS[item].price > 0)) {
    levelZahlen.gold = d.LEVELS[L].quests.reduce((s, q) => s + r.questReward(q).gold, 0);
    levelZahlen.xp = r.xpOfLevel(L);
  }
  if (offen.length === 0 && Object.keys(questItems).length) {
    const cost = r.bundleCost(questItems);
    Object.assign(levelZahlen, { cost, rawGold: r.rawGold(cost), plants: r.plantCount(cost), machineSeconds: r.machineSeconds(cost), bottleneck: r.bottleneck(cost) });
  }
  const vorher = rb.levelFigures(L - 1);

  const waren = neu.waren
    .filter((id) => !d.ITEMS[id].raw)
    .map((id) => {
      const def = d.ITEMS[id];
      const row = { id, name: def.name, wert: def.price ?? null, nachRegel: ergebnis.nachRegel.find((x) => x.ware === id) ?? null, regelWert: ruleValue(id)?.wert ?? null, level: Number.isFinite(levelOf(id)) ? levelOf(id) : null, stufe: hasWay(id) ? r.itemTier(id) : null, berechenbar: berechenbar(id) };
      if (row.berechenbar) {
        const cost = r.unitCost(id);
        const neck = r.bottleneck(cost);
        Object.assign(row, { cost, rawGold: r.rawGold(cost), machineSeconds: r.machineSeconds(cost), bottleneck: neck, goldProStunde: def.price > 0 ? (3600 / neck.seconds) * def.price : null, strasse: strasse(r, d, id) });
      }
      return row;
    });
  const gebaeude = neu.gebaeude.map((type) => {
    const b = d.BUILDINGS[type];
    const ok = Object.keys(b.cost).every((x) => berechenbar(x));
    const level = b.level ?? 1;
    const tab = d.BUILD_TABS.find((t) => t.buildings.includes(type));
    return { id: type, name: b.name, bereich: tab?.name ?? null, baukosten: b.cost, wert: r.goodsValue(b.cost), grenze: Math.min(limits.stufe[Math.min(level, 3)], level <= 2 ? limits.holzstamm : Infinity, tab?.id === 'kraeuter' ? limits.erde : Infinity), raws: ok ? r.bundleCost(b.cost) : null, rawGold: ok ? r.rawGold(r.bundleCost(b.cost)) : null };
  });

  const flaeche = flaecheRechnen(basis, d, L);
  if (flaeche.kamera.noetig > flaeche.kamera.max) melde('abhaengigkeit', 'Fläche', `Die ganze Welt (${flaeche.nachher.join(' × ')}) braucht ganz herausgezoomt einen Abstand von ${fmt(flaeche.kamera.noetig, 1)}; die Kamera geht heute bis ${flaeche.kamera.max} (src/view3d/camera3d.js) – beim Einbau anzupassen.`);

  return {
    meldungen,
    regelOk,
    zahlen: {
      level: levelZahlen,
      vorher: { level: L - 1, name: vorher.name, gold: vorher.gold, xp: vorher.xp, cost: vorher.cost, rawGold: vorher.rawGold, plants: vorher.plants, machineSeconds: vorher.machineSeconds, bottleneck: vorher.bottleneck },
      aufstieg: d.LEVELS[L].cost ?? null,
      waren,
      gebaeude,
      katalog: order,
      abnehmer,
      plaetze,
      raute,
      ohneStufe,
      flaeche,
      lager,
      groesseOffen: sizeUnknown,
    },
  };
}

// Straße: so viele Gebäude je Schritt, dass die letzte Maschine nie wartet
// (je Schritt: Sekunden je Stück ÷ Sekunden der letzten Maschine, aufgerundet)
export function strasse(r, d, item) {
  const cost = r.unitCost(item);
  const way = r.producers()[item][0];
  const last = way.seconds; // Sekunden der letzten Maschine je Stück
  const up = (x) => Math.ceil(x / last - 1e-9);
  const schritte = Object.entries(cost.stations).map(([station, seconds]) => ({ station, seconds, anzahl: up(seconds) }));
  const beete = Object.entries(cost.beds).map(([station, seconds]) => ({ station, seconds, anzahl: up(seconds) }));
  return {
    letzte: way.station,
    sekunden: last,
    schritte,
    beete,
    gebaeude: schritte.reduce((s, x) => s + x.anzahl, 0),
    beeteAnzahl: beete.reduce((s, x) => s + x.anzahl, 0),
  };
}

// Grenzen für Baukosten, gerechnet wie in tests/market.test.js und den Erde-Tests
export function baukostenGrenzen(d) {
  const flachs = Object.values(d.BUILDINGS).find((b) => b.production?.kind === 'source' && Object.values(b.production.inputs ?? {}).includes('flachsfaser'));
  return {
    // Ein Rohstoff wird zu 40 Teilen aus der Grundmaschine (1 Holzstamm → 200 Blöcke → 40 Platten)
    stufe: { 1: 40 * d.ITEMS.holzplatte.price, 2: 40 * d.ITEMS.steinplatte.price, 3: 40 * d.ITEMS.eisenstange.price },
    holzstamm: d.ITEMS.holzstamm.buyPrice,
    // 1 Leinsamen → 1 Flachspflanze → 50 Flachsfasern → 10 Verbände
    erde: (flachs.production.amount / d.RECIPES.verband.inputs.flachsfaser) * d.ITEMS.verband.price,
  };
}

// Das größte Laden-Lager auf Level L: Lager des Levels (steht es nicht im
// Entwurf: wie auf dem Level davor) und alle Ausbauten, die es dann gibt
export function groesstesLager(d, L) {
  const own = d.SHOP_LEVELS[L];
  const base = own ?? d.SHOP_LEVELS[L - 1];
  const steps = L >= d.STORAGE_UPGRADE.level ? d.STORAGE_UPGRADE.max * d.STORAGE_UPGRADE.size + d.STORAGE_UPGRADE_MORE.prices.length * d.STORAGE_UPGRADE_MORE.size : 0;
  return { plaetze: base.storage + steps, text: `${own ? `Laden von Level ${L}` : `Laden wie auf Level ${L - 1}`} mit allen Ausbauten` };
}

// Weltgröße und Kamera (wie src/core/land.js: Startgrundstück + je Seite die Streifen)
export function flaecheRechnen(basis, d, L) {
  const size = (data, level) => {
    let strips = data.LAND.perSide;
    for (const more of data.LAND_MORE) if (level >= more.level) strips += more.strips;
    const reach = data.LAND.depth * strips;
    return [START_PLOT.width + 2 * reach, START_PLOT.height + 2 * reach];
  };
  const kamera = kameraGrenze();
  const nachher = size(d, L);
  const more = d.LAND_MORE.find((m) => m.level === L) ?? null;
  return { vorher: size(basis, L - 1), nachher, streifen: more, kamera: { max: kamera.max, zoom: kamera.zoom, noetig: kamera.zoom * Math.max(...nachher) } };
}

const fmt = (n, digits = 0) => n.toLocaleString('de-DE', { maximumFractionDigits: digits });
