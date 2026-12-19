// Prüfwerkzeug für Level-Entwürfe (M5, v0.77.5): einen Entwurf in eine Kopie
// der Datentabellen eintragen.
//
// Tobias (Chat 47): „Fehlende Werte dürfen niemals automatisch ergänzt
// werden.“ Fehlt eine Angabe, bleibt sie leer und wird als ❌ gemeldet; was
// davon abhängt, wird nicht gerechnet. Einzige Ausnahme, und nur wenn Tobias es
// ausdrücklich so schreibt: wert: 'nach Regel' – dann rechnet das Werkzeug den
// Wert nach der bestehenden Regel aus und zeigt Rechnung und Regel im Bericht.
//
// Aufbau eines Entwurfs (Beispiel: entwuerfe/level25-probe.mjs, Beschreibung
// in entwuerfe/README.md). Alle Namen links sind die Schlüssel der Datentabellen.
//   level, name                     Nummer und Bauabschnitt
//   waren: { id: { name, wert } }   wert: Zahl oder 'nach Regel'
//          { id: { name, rohstoff: { kaufpreis } } }  beim Händler (Samen: waechst: Pflanze)
//          { id: { name, pflanze: true } }            wächst im Beet
//   rezepte: { id: { maschine, zutaten: { ware: n }, menge, zeit, einstellung?, ware? } }
//          (ware: was herauskommt, wenn es nicht die id ist)
//   gebaeude: { id: { name, bereich, baukosten: { ware: n }, eingaenge, groesse? } }
//          Rohstoff-Gebäude: art: 'rohstoff', menge, dauer (Sekunden)
//   quellen: { ware: { gebaeude, aus } }      Rohstoff-Gebäude macht aus `aus` die Ware
//   beete: { pflanze: { gebaeude, samen, zeit } }
//   aenderungen: { rezepte: { id: { zeit?, menge?, zutaten? } }, waren: { id: { wert } },
//                  gebaeude: { id: { baukosten } } }   Änderungen an alten Inhalten
//   auftraege: [ { von, waren: { ware: n }, text? } ]
//   aufstieg: Gold, geschenk: { rohstoff: 1 } oder null, flaeche: { streifen, preis } oder null
//   lehrmeister?, kapitelende?: { meilenstein } oder false

// Die Preisregel, so wie sie in der Doku und in den Tests steht
export const WERT_REGEL = {
  faktor: 1.2,
  text: 'Wert = Wert der Zutaten + 20 %, je Stück, gerundet',
  quelle: '`docs/inhalte/WAREN.md` („jede weitere Stufe rund 20 % mehr als ihre Zutaten“), `tests/combo.test.js`',
};

export const NACH_REGEL = 'nach Regel';

const isPositiveNumber = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0;
const isCount = (n) => Number.isInteger(n) && n > 0;
const isTable = (x) => x != null && typeof x === 'object' && !Array.isArray(x);

export function entwurfEinlesen(basis, entwurf) {
  const d = structuredClone(basis);
  const meldungen = [];
  const melde = (art, thema, text, quelle) => meldungen.push({ art, thema, text, ...(quelle ? { quelle } : {}) });
  const fehler = (thema, text, quelle) => melde('fehler', thema, text, quelle);
  const ergebnis = { entwurf, daten: d, level: entwurf?.level, meldungen, nachRegel: [], neu: { waren: [], rezepte: [], gebaeude: [], einstellungen: [], quellen: [], beete: [] }, aenderungen: [], ungueltig: new Set() };

  // ---------- Level ----------
  const L = entwurf?.level;
  if (!Number.isInteger(L)) {
    fehler('Level', 'Die Nummer des Levels fehlt.');
    return ergebnis;
  }
  if (L !== d.MAX_LEVEL + 1) {
    fehler('Level', `Der Entwurf ist für Level ${L}, der Stand reicht bis Level ${d.MAX_LEVEL} – geprüft wird nur das nächste Level (${d.MAX_LEVEL + 1}).`);
    return ergebnis;
  }
  if (!entwurf.name) fehler('Level', 'Der Name des Bauabschnitts fehlt.');

  const nameOf = (type) => d.ITEMS[type]?.name ?? type;

  // ---------- Waren ----------
  for (const [id, w] of Object.entries(entwurf.waren ?? {})) {
    if (id in d.ITEMS) {
      fehler('Waren', `„${id}“ gibt es schon (${nameOf(id)}). Alte Waren ändern: unter aenderungen.`);
      continue;
    }
    if (!isTable(w) || !w.name) fehler('Waren', `${id}: Name fehlt.`);
    const name = w?.name ?? id;
    const same = Object.entries(d.ITEMS).find(([, def]) => def.name === name);
    if (same) melde('abhaengigkeit', 'Waren', `${name}: Diesen Namen trägt schon eine Ware (${same[0]}).`);
    if (w?.rohstoff) {
      const kaufpreis = w.rohstoff.kaufpreis;
      if (!isPositiveNumber(kaufpreis)) fehler('Waren', `${name}: Kaufpreis beim Händler fehlt.`);
      d.ITEMS[id] = { name, raw: true, level: L, ...(isPositiveNumber(kaufpreis) ? { buyPrice: kaufpreis } : {}), ...(w.rohstoff.waechst ? { grows: w.rohstoff.waechst } : {}) };
    } else if (w?.pflanze) {
      d.ITEMS[id] = { name, raw: true, grown: true, level: L };
    } else {
      const def = { name };
      if (w?.plural) def.plural = w.plural;
      if (isPositiveNumber(w?.wert)) def.price = w.wert;
      else if (w?.wert === NACH_REGEL) def.nachRegel = true;
      else if (w?.wert === undefined) fehler('Waren', `${name}: Wert fehlt (Zahl oder ausdrücklich „${NACH_REGEL}“).`);
      else fehler('Waren', `${name}: Wert „${w.wert}“ ist weder eine Zahl noch „${NACH_REGEL}“.`);
      d.ITEMS[id] = def;
    }
    ergebnis.neu.waren.push(id);
  }

  // ---------- Gebäude ----------
  for (const [id, g] of Object.entries(entwurf.gebaeude ?? {})) {
    if (id in d.BUILDINGS) {
      fehler('Gebäude', `„${id}“ gibt es schon (${d.BUILDINGS[id].name}).`);
      continue;
    }
    const name = g?.name ?? id;
    if (!g?.name) fehler('Gebäude', `${id}: Name fehlt.`);
    const tab = d.BUILD_TABS.find((t) => t.id === g?.bereich || t.name.toLowerCase() === String(g?.bereich ?? '').toLowerCase());
    if (!g?.bereich) fehler('Gebäude', `${name}: Bereich im Katalog fehlt.`);
    else if (!tab) fehler('Gebäude', `${name}: Bereich „${g.bereich}“ gibt es nicht (${d.BUILD_TABS.map((t) => t.name).join(', ')}).`);
    if (!isTable(g?.baukosten) || Object.keys(g.baukosten).length === 0) fehler('Gebäude', `${name}: Baukosten fehlen.`);
    else {
      for (const [item, n] of Object.entries(g.baukosten)) {
        if (!(item in d.ITEMS)) fehler('Gebäude', `${name}: Baukosten „${item}“ gibt es nicht.`);
        else if (d.ITEMS[item].raw) fehler('Gebäude', `${name}: Baukosten aus einem Rohstoff (${nameOf(item)}) – Gebäude kosten Waren aus dem Laden-Lager.`);
        if (!isCount(n)) fehler('Gebäude', `${name}: Menge für ${nameOf(item)} fehlt oder ist keine ganze Zahl.`);
      }
    }
    const source = g?.art === 'rohstoff';
    if (!source && !Number.isInteger(g?.eingaenge)) fehler('Gebäude', `${name}: Zahl der Eingänge fehlt.`);
    if (source && !isPositiveNumber(g?.menge)) fehler('Gebäude', `${name}: Menge je Rohstoff fehlt.`);
    if (source && !isPositiveNumber(g?.dauer)) fehler('Gebäude', `${name}: Dauer fehlt.`);
    const cost = isTable(g?.baukosten) ? Object.fromEntries(Object.entries(g.baukosten).filter(([item, n]) => item in d.ITEMS && !d.ITEMS[item].raw && isCount(n))) : {};
    d.BUILDINGS[id] = {
      level: L,
      name,
      cost,
      ...(Array.isArray(g?.groesse) ? { size: g.groesse } : {}),
      // nur zum Zählen der Eingänge (wie sie liegen, entscheidet erst der Einbau)
      ports: [...Array(Number.isInteger(g?.eingaenge) ? g.eingaenge : 0)].map(() => ({ kind: 'in' })).concat(source ? [] : [{ kind: 'out' }]),
      production: source ? { kind: 'source', inputs: {}, ...(isPositiveNumber(g?.menge) ? { amount: g.menge } : {}), ...(isPositiveNumber(g?.dauer) ? { duration: g.dauer } : {}) } : { kind: 'workshop', recipes: [] },
      entwurf: { eingaenge: g?.eingaenge, bereich: tab?.name },
    };
    if (tab) tab.buildings.push(id);
    ergebnis.neu.gebaeude.push(id);
  }

  // ---------- Rezepte ----------
  for (const [id, r] of Object.entries(entwurf.rezepte ?? {})) {
    if (id in d.RECIPES) {
      fehler('Rezepte', `„${id}“ gibt es schon (${d.RECIPES[id].label} in ${d.BUILDINGS[d.RECIPES[id].building]?.name}). Alte Rezepte ändern: unter aenderungen.`);
      continue;
    }
    const output = r?.ware ?? id;
    const label = `${nameOf(output)}`;
    let ok = true;
    const building = d.BUILDINGS[r?.maschine];
    if (!r?.maschine) {
      fehler('Rezepte', `${label}: Maschine fehlt.`);
      ok = false;
    } else if (!building) {
      fehler('Rezepte', `${label}: Maschine „${r.maschine}“ gibt es nicht.`);
      ok = false;
    } else if (building.production?.kind !== 'workshop') {
      fehler('Rezepte', `${label}: ${building.name} hat keine Einstellungen für Rezepte.`);
      ok = false;
    }
    if (!(output in d.ITEMS)) {
      fehler('Rezepte', `${label}: Die Ware „${output}“ gibt es nicht.`);
      ok = false;
    } else if (d.ITEMS[output].raw) {
      fehler('Rezepte', `${label}: Ein Rezept kann keinen Rohstoff herstellen.`);
      ok = false;
    }
    if (!isTable(r?.zutaten) || Object.keys(r.zutaten).length === 0) {
      fehler('Rezepte', `${label}: Zutaten fehlen.`);
      ok = false;
    } else {
      for (const [item, n] of Object.entries(r.zutaten)) {
        if (!(item in d.ITEMS)) {
          fehler('Rezepte', `${label}: Zutat „${item}“ gibt es nicht.`);
          ok = false;
        } else if (d.ITEMS[item].raw) {
          fehler('Rezepte', `${label}: Zutat ${nameOf(item)} ist ein Rohstoff – Rohstoffe kommen nicht aufs Band.`);
          ok = false;
        }
        if (!isCount(n)) {
          fehler('Rezepte', `${label}: Menge für Zutat ${nameOf(item)} fehlt oder ist keine ganze Zahl.`);
          ok = false;
        }
      }
    }
    if (!isCount(r?.menge)) fehler('Rezepte', `${label}: Menge (wie viele Stück herauskommen) fehlt.`);
    if (!isPositiveNumber(r?.zeit)) fehler('Rezepte', `${label}: Zeit fehlt.`);
    if (!ok) {
      ergebnis.ungueltig.add(output);
      continue;
    }
    d.RECIPES[id] = {
      building: r.maschine,
      label: r.einstellung ?? label,
      inputs: { ...r.zutaten },
      output,
      ...(isCount(r.menge) ? { amount: r.menge } : {}),
      ...(isPositiveNumber(r.zeit) ? { time: r.zeit } : {}),
      level: L,
    };
    building.production.recipes.push(id);
    ergebnis.neu.rezepte.push(id);
    if (!ergebnis.neu.gebaeude.includes(r.maschine)) ergebnis.neu.einstellungen.push({ maschine: r.maschine, rezept: id });
  }

  // ---------- Rohstoff-Gebäude und Beete ----------
  for (const [output, q] of Object.entries(entwurf.quellen ?? {})) {
    const b = d.BUILDINGS[q?.gebaeude];
    const label = nameOf(output);
    if (!b || b.production?.kind !== 'source') fehler('Rohstoff-Gebäude', `${label}: „${q?.gebaeude}“ ist kein Rohstoff-Gebäude.`);
    else if (!(q?.aus in d.ITEMS) || !d.ITEMS[q.aus].raw) fehler('Rohstoff-Gebäude', `${label}: „${q?.aus}“ ist kein Rohstoff.`);
    else if (!(output in d.ITEMS) || d.ITEMS[output].raw) fehler('Rohstoff-Gebäude', `${label}: Die Ware „${output}“ gibt es nicht.`);
    else {
      const p = b.production;
      if (!p.inputs) {
        p.inputs = { [p.input]: p.output };
        delete p.input;
        delete p.output;
      }
      if (q.aus in p.inputs) fehler('Rohstoff-Gebäude', `${label}: ${b.name} verarbeitet ${nameOf(q.aus)} schon zu ${nameOf(p.inputs[q.aus])}.`);
      else {
        p.inputs[q.aus] = output;
        ergebnis.neu.quellen.push({ ware: output, gebaeude: q.gebaeude, aus: q.aus });
        continue;
      }
    }
    ergebnis.ungueltig.add(output);
  }
  for (const [plant, beet] of Object.entries(entwurf.beete ?? {})) {
    const b = d.BUILDINGS[beet?.gebaeude];
    const label = nameOf(plant);
    if (!b || b.production?.kind !== 'garden') fehler('Beete', `${label}: „${beet?.gebaeude}“ ist kein Beet.`);
    else if (!d.ITEMS[plant]?.grown) fehler('Beete', `${label}: „${plant}“ ist keine Pflanze.`);
    else if (!d.ITEMS[beet?.samen]?.raw || d.ITEMS[beet.samen].grown) fehler('Beete', `${label}: Samen „${beet?.samen}“ gibt es nicht beim Händler.`);
    else if (!isPositiveNumber(beet?.zeit)) fehler('Beete', `${label}: Zeit im Beet fehlt.`);
    else {
      b.production.crops[beet.samen] = { plant, time: beet.zeit };
      ergebnis.neu.beete.push({ pflanze: plant, gebaeude: beet.gebaeude, samen: beet.samen });
      continue;
    }
    ergebnis.ungueltig.add(plant);
  }

  // ---------- Änderungen an alten Inhalten ----------
  const changes = entwurf.aenderungen ?? {};
  for (const [id, c] of Object.entries(changes.rezepte ?? {})) {
    const r = d.RECIPES[id];
    if (!r || ergebnis.neu.rezepte.includes(id)) {
      fehler('Änderungen', `Rezept „${id}“ gibt es nicht im Spiel.`);
      continue;
    }
    for (const [feld, key] of [['zeit', 'time'], ['menge', 'amount'], ['zutaten', 'inputs']]) {
      if (c?.[feld] === undefined) continue;
      ergebnis.aenderungen.push({ art: 'Rezept', id, name: `${r.label} (${d.BUILDINGS[r.building]?.name})`, feld, alt: r[key], neu: c[feld] });
      r[key] = feld === 'zutaten' ? { ...c[feld] } : c[feld];
    }
  }
  for (const [id, c] of Object.entries(changes.waren ?? {})) {
    const w = d.ITEMS[id];
    if (!w || ergebnis.neu.waren.includes(id)) {
      fehler('Änderungen', `Ware „${id}“ gibt es nicht im Spiel.`);
      continue;
    }
    if (c?.wert === undefined) continue;
    if (!isPositiveNumber(c.wert)) fehler('Änderungen', `${w.name}: neuer Wert „${c.wert}“ ist keine Zahl.`);
    else {
      ergebnis.aenderungen.push({ art: 'Ware', id, name: w.name, feld: 'wert', alt: w.price, neu: c.wert });
      w.price = c.wert;
    }
  }
  for (const [id, c] of Object.entries(changes.gebaeude ?? {})) {
    const b = d.BUILDINGS[id];
    if (!b || ergebnis.neu.gebaeude.includes(id)) {
      fehler('Änderungen', `Gebäude „${id}“ gibt es nicht im Spiel.`);
      continue;
    }
    if (c?.baukosten === undefined) continue;
    ergebnis.aenderungen.push({ art: 'Gebäude', id, name: b.name, feld: 'baukosten', alt: b.cost, neu: c.baukosten });
    b.cost = { ...c.baukosten };
  }

  // ---------- Aufträge, Aufstieg, Geschenk, Fläche ----------
  const quests = [];
  if (!Array.isArray(entwurf.auftraege) || entwurf.auftraege.length === 0) fehler('Aufträge', 'Aufträge fehlen.');
  for (const [i, a] of (Array.isArray(entwurf.auftraege) ? entwurf.auftraege : []).entries()) {
    const nr = `Auftrag ${i + 1}`;
    if (!a?.von) fehler('Aufträge', `${nr}: Wer bestellt, fehlt.`);
    if (!isTable(a?.waren) || Object.keys(a.waren).length === 0) {
      fehler('Aufträge', `${nr}: Waren fehlen.`);
      continue;
    }
    const items = {};
    for (const [item, n] of Object.entries(a.waren)) {
      if (!(item in d.ITEMS)) fehler('Aufträge', `${nr}: Die Ware „${item}“ gibt es nicht.`);
      else if (d.ITEMS[item].raw) fehler('Aufträge', `${nr}: ${nameOf(item)} ist ein Rohstoff – abgegeben werden nur Waren.`);
      else if (!isCount(n)) fehler('Aufträge', `${nr}: Menge für ${nameOf(item)} fehlt oder ist keine ganze Zahl.`);
      else {
        items[item] = n;
        continue;
      }
      items[item] = null; // ungültig, wird nicht gerechnet
    }
    quests.push({ from: a.von, ...(a.text ? { text: a.text } : {}), items: Object.fromEntries(Object.entries(items).filter(([, n]) => n !== null)), ungueltig: Object.values(items).includes(null) });
  }
  if (!isPositiveNumber(entwurf.aufstieg)) fehler('Aufstieg', 'Preis für den Aufstieg fehlt.');
  if (entwurf.geschenk === undefined) fehler('Aufstieg', 'Geschenk nicht angegeben (kein Geschenk: geschenk: null).');
  else if (entwurf.geschenk !== null) {
    for (const [item, n] of Object.entries(entwurf.geschenk)) {
      if (!d.ITEMS[item]?.raw) fehler('Aufstieg', `Geschenk „${item}“ ist kein Rohstoff.`);
      if (!isCount(n)) fehler('Aufstieg', `Geschenk: Menge für ${nameOf(item)} fehlt.`);
    }
  }
  d.LEVELS[L] = {
    name: entwurf.name ?? '',
    ...(isPositiveNumber(entwurf.aufstieg) ? { cost: entwurf.aufstieg } : {}),
    ...(entwurf.geschenk ? { gift: { ...entwurf.geschenk } } : {}),
    quests,
  };
  d.MAX_LEVEL = L;
  if (entwurf.flaeche === undefined) fehler('Fläche', 'Fläche nicht angegeben (keine neue Fläche: flaeche: null).');
  else if (entwurf.flaeche !== null) {
    const { streifen, preis } = entwurf.flaeche;
    if (!isCount(streifen)) fehler('Fläche', 'Zahl der Streifen je Seite fehlt.');
    if (!isPositiveNumber(preis)) fehler('Fläche', 'Preis je Streifen fehlt.');
    if (isCount(streifen) && isPositiveNumber(preis)) d.LAND_MORE.push({ level: L, strips: streifen, price: preis });
  }

  // ---------- Werte „nach Regel“ ----------
  rechneNachRegel(d, ergebnis, fehler);
  return ergebnis;
}

// Nur für Waren, bei denen Tobias ausdrücklich „nach Regel“ geschrieben hat.
function rechneNachRegel(d, ergebnis, fehler) {
  const num = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 2 });
  const busy = new Set();
  const resolve = (id) => {
    const def = d.ITEMS[id];
    if (!def.nachRegel) return def.price;
    if (busy.has(id)) return undefined; // Kreislauf – meldet die Prüfung
    const key = ergebnis.neu.rezepte.find((k) => d.RECIPES[k].output === id);
    if (!key) {
      fehler('Waren', `${def.name}: „${NACH_REGEL}“ geht nur für Waren mit einem Rezept im Entwurf – bitte einen Wert angeben.`);
      def.nachRegel = false;
      return undefined;
    }
    const r = d.RECIPES[key];
    busy.add(id);
    const parts = Object.entries(r.inputs).map(([item, n]) => ({ item, n, price: resolve(item) }));
    busy.delete(id);
    const missing = parts.filter((p) => !isPositiveNumber(p.price));
    if (missing.length > 0 || !isCount(r.amount)) {
      const why = missing.length > 0 ? `Wert von ${missing.map((p) => d.ITEMS[p.item].name).join(', ')} fehlt` : 'Menge des Rezepts fehlt';
      fehler('Waren', `${def.name}: Wert „${NACH_REGEL}“ lässt sich nicht rechnen (${why}).`);
      def.nachRegel = false;
      return undefined;
    }
    const zutaten = parts.reduce((s, p) => s + p.n * p.price, 0);
    const price = Math.round((zutaten * WERT_REGEL.faktor) / r.amount);
    def.price = price;
    def.nachRegel = false;
    ergebnis.nachRegel.push({
      ware: id,
      wert: price,
      rechnung: `${parts.map((p) => `${p.n} ${p.n === 1 ? d.ITEMS[p.item].name : d.ITEMS[p.item].plural ?? d.ITEMS[p.item].name} × ${num(p.price)}`).join(' + ')} = ${num(zutaten)}; ${num(zutaten)} × ${num(WERT_REGEL.faktor)}${r.amount !== 1 ? ` ÷ ${r.amount} Stück` : ''} = ${num((zutaten * WERT_REGEL.faktor) / r.amount)} → ${num(price)}`,
      regel: WERT_REGEL.text,
      quelle: WERT_REGEL.quelle,
    });
    return price;
  };
  for (const id of ergebnis.neu.waren) {
    if (d.ITEMS[id].nachRegel) resolve(id);
  }
  for (const def of Object.values(d.ITEMS)) delete def.nachRegel;
}
