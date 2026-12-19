// Prüfwerkzeug für Level-Entwürfe (M5, v0.77.5): der Bericht als Markdown.
//
// Fünf Teile (Tobias, Chat 47: „Alle fünf Berichtsteile sollen enthalten
// sein“): 1. Übernommen (so hat Claude den Entwurf übertragen, mit den Werten
// „nach Regel“ samt Rechnung und Regel), 2. ❌ Fehler, 3. ⚠️ Regeln und
// Konventionen (je Regel mit Quelle), 4. 🔗 Abhängigkeiten, 5. 📊 Zahlen.
// Der Bericht zeigt nur, was der Entwurf enthält und was daraus folgt – er
// schlägt nichts vor.

import { num, smart, minutes } from '../zahlen.mjs';
import { REGELN } from './pruefen.mjs';
import { NACH_REGEL } from './einlesen.mjs';

export function berichtSchreiben({ basis, ergebnis, pruefung, quelle, probe }) {
  const d = ergebnis.daten;
  const e = ergebnis.entwurf ?? {};
  const L = ergebnis.level;
  const z = pruefung.zahlen;
  const m = pruefung.meldungen;
  const name = (id, n = 1) => {
    const def = d.ITEMS[id] ?? basis.ITEMS[id];
    if (!def) return `„${id}“`;
    return n === 1 ? def.name : def.plural ?? def.name;
  };
  const waren = (items) =>
    Object.entries(items ?? {})
      .map(([id, n]) => `${typeof n === 'number' ? num(n) : '❌'} ${name(id, n)}`)
      .join(' + ') || '–';
  const gebaeude = (id) => d.BUILDINGS[id]?.name ?? basis.BUILDINGS[id]?.name ?? `„${id}“`;
  const fehlt = '❌ fehlt';
  const zahl = (n, einheit = '') => (typeof n === 'number' && Number.isFinite(n) ? `${num(n)}${einheit}` : fehlt);
  const sek = (n) => (typeof n === 'number' && n > 0 ? `${num(n, 1)} s` : fehlt);
  const fehler = m.filter((x) => x.art === 'fehler');
  const abweichungen = m.filter((x) => x.art === 'abweichung' || x.art === 'konvention');
  const hinweise = m.filter((x) => x.art === 'abhaengigkeit');
  const out = [];
  const add = (...lines) => out.push(...lines);

  // ---------- Kopf ----------
  add(`# Prüfbericht: Level ${L ?? '?'}${e.name ? ` „${e.name}“` : ''}`, '');
  add(`Entwurf \`${quelle}\` · geprüft gegen den Stand bis Level ${L ? L - 1 : '?'} · erzeugt mit \`node tools/entwurf.mjs ${quelle}\``, '');
  if (probe) add(`*Probe:* Level ${L} gibt es schon im Spiel. Geprüft wird gegen die echten Datentabellen ohne alles, was Level ${L} und spätere Level neu gebracht haben (\`tools/entwurf/stand.mjs\`).`, '');
  add(
    '> Das Werkzeug rechnet und prüft nur: Es ergänzt keine fehlenden Angaben, schlägt nichts vor und ändert keine Spieldaten. Ins Spiel kommt ein Level erst nach Tobias\' OK, von Hand.',
    '> ❌ so würde das Spiel nicht laufen · ⚠️ weicht von einer bestehenden Regel oder Konvention ab (Tobias entscheidet) · 🔗 Abhängigkeit oder Hinweis · ✅ passt',
    '',
    `**Ergebnis:** ❌ ${fehler.length} Fehler · ⚠️ ${abweichungen.length} ${abweichungen.length === 1 ? 'Abweichung' : 'Abweichungen'} · 🔗 ${hinweise.length} ${hinweise.length === 1 ? 'Hinweis' : 'Hinweise'}${z ? `, ${z.abnehmer.length} alte ${z.abnehmer.length === 1 ? 'Ware' : 'Waren'} mit neuen Abnehmern` : ''}`,
    '',
  );

  // ---------- 1. Übernommen ----------
  add('## 1. Übernommen – so steht der Entwurf in der Datei', '');
  const kapitel = e.kapitelende === undefined ? '– (nicht angegeben)' : !e.kapitelende ? 'nein' : `ja – Meilenstein-Satz: ${e.kapitelende.meilenstein ? `„${e.kapitelende.meilenstein}“` : fehlt}`;
  const geschenk = e.geschenk === undefined ? fehlt : e.geschenk === null ? 'keins' : waren(e.geschenk);
  const flaeche = e.flaeche === undefined ? fehlt : e.flaeche === null ? 'keine neue Fläche' : `${zahl(e.flaeche.streifen)} Streifen je Seite, ${zahl(e.flaeche.preis, ' Gold')} je Streifen`;
  add(
    '| Angabe | Entwurf |',
    '|---|---|',
    `| Level | ${L ?? fehlt} |`,
    `| Name | ${e.name || fehlt} |`,
    `| Lehrmeister | ${e.lehrmeister ?? '– (nicht angegeben)'} |`,
    `| Kapitelende | ${kapitel} |`,
    `| Aufstieg | ${zahl(e.aufstieg, ' Gold')} |`,
    `| Geschenk | ${geschenk} |`,
    `| Fläche | ${flaeche} |`,
    '',
  );
  const wEntries = Object.entries(e.waren ?? {});
  if (wEntries.length) {
    add('**Neue Waren**', '', '| Ware | Wert |', '|---|---|');
    for (const [id, w] of wEntries) {
      let wert;
      if (w?.rohstoff) wert = `Rohstoff, Kaufpreis ${zahl(w.rohstoff.kaufpreis, ' Gold')}${w.rohstoff.waechst ? ` (wächst zu ${name(w.rohstoff.waechst)})` : ''}`;
      else if (w?.pflanze) wert = 'Pflanze (wächst im Beet)';
      else if (w?.wert === NACH_REGEL) {
        const r = ergebnis.nachRegel.find((x) => x.ware === id);
        wert = r ? `„${NACH_REGEL}“ → ${num(r.wert)}` : `„${NACH_REGEL}“ → ❌ nicht berechenbar`;
      } else wert = zahl(w?.wert);
      add(`| ${w?.name ?? `❌ „${id}“ ohne Name`} | ${wert} |`);
    }
    add('');
  }
  if (ergebnis.nachRegel.length) {
    add('**Nach Regel berechnet** (nur, weil im Entwurf ausdrücklich „nach Regel“ steht)', '');
    add('| Ware | Wert | Rechnung | Regel | Quelle |', '|---|---|---|---|---|');
    for (const r of ergebnis.nachRegel) add(`| ${name(r.ware)} | ${num(r.wert)} | ${r.rechnung} | ${r.regel} | ${r.quelle} |`);
    add('');
  }
  const gEntries = Object.entries(e.gebaeude ?? {});
  if (gEntries.length) {
    add('**Neue Gebäude**', '', '| Gebäude | Bereich | Baukosten | Eingänge | Größe |', '|---|---|---|---|---|');
    for (const [id, g] of gEntries) {
      const art = g?.art === 'rohstoff' ? ` (Rohstoff-Gebäude: ${zahl(g.menge)} Stück je Rohstoff in ${sek(g.dauer)})` : '';
      add(`| ${g?.name ?? `❌ „${id}“ ohne Name`}${art} | ${g?.bereich ?? fehlt} | ${g?.baukosten ? waren(g.baukosten) : fehlt} | ${g?.art === 'rohstoff' ? '–' : zahl(g?.eingaenge)} | ${Array.isArray(g?.groesse) ? g.groesse.join(' × ') : '– (nicht angegeben)'} |`);
    }
    add('');
  }
  const rEntries = Object.entries(e.rezepte ?? {});
  if (rEntries.length) {
    add('**Rezepte**', '', '| Ware | Maschine (Einstellung) | Zutaten | Menge | Zeit |', '|---|---|---|---|---|');
    for (const [id, r] of rEntries) {
      add(`| ${name(r?.ware ?? id)} | ${r?.maschine ? gebaeude(r.maschine) : fehlt}${r?.einstellung ? ` (${r.einstellung})` : ''} | ${r?.zutaten ? waren(r.zutaten) : fehlt} | ${zahl(r?.menge)} | ${sek(r?.zeit)} |`);
    }
    add('');
  }
  for (const [ware, q] of Object.entries(e.quellen ?? {})) add(`- Rohstoff-Gebäude: ${gebaeude(q?.gebaeude)} macht aus ${name(q?.aus)} ${name(ware)}`);
  for (const [pflanze, b] of Object.entries(e.beete ?? {})) add(`- Beet: ${gebaeude(b?.gebaeude)} – aus ${name(b?.samen)} wächst ${name(pflanze)} in ${sek(b?.zeit)}`);
  if (Object.keys(e.quellen ?? {}).length || Object.keys(e.beete ?? {}).length) add('');
  if (ergebnis.aenderungen.length) {
    add('**Änderungen an alten Inhalten**', '', '| Was | Angabe | bisher | neu |', '|---|---|---|---|');
    const wert = (feld, v) => (feld === 'zutaten' || feld === 'baukosten' ? waren(v) : feld === 'zeit' ? sek(v) : num(v));
    for (const a of ergebnis.aenderungen) add(`| ${a.art} ${a.name} | ${a.feld} | ${wert(a.feld, a.alt)} | ${wert(a.feld, a.neu)} |`);
    add('');
  }
  const aEntries = Array.isArray(e.auftraege) ? e.auftraege : [];
  add('**Aufträge**', '');
  if (aEntries.length) {
    add('| Nr. | von | Waren | Text |', '|---|---|---|---|');
    aEntries.forEach((a, i) => add(`| ${i + 1} | ${a?.von ?? fehlt} | ${waren(a?.waren)} | ${a?.text ? `„${a.text}“` : '– (nicht angegeben)'} |`));
  } else add(fehlt);
  add('');

  // ---------- 2. Fehler ----------
  add('## 2. ❌ Fehler – so würde das Spiel nicht laufen', '');
  if (fehler.length) {
    for (const f of fehler) add(`- **${f.thema}:** ${f.text}${f.quelle ? ` *(Quelle: ${f.quelle})*` : ''}`);
    add('', 'Was von einer fehlenden oder falschen Angabe abhängt, ist unten nicht gerechnet (leer bzw. „nicht berechenbar“) – es wird nichts angenommen.');
  } else add('Keine.');
  add('');

  // ---------- 3. Regeln ----------
  add('## 3. ⚠️ Regeln und Konventionen', '');
  add('Jede Regel mit ihrer Quelle. Eine Abweichung ist kein Fehler – Tobias entscheidet, eine begründete Ausnahme bleibt möglich. ❌ steht hier bei festen Grenzen des Spiels.', '');
  add('| Regel | Quelle | Ergebnis |', '|---|---|---|');
  const offen = {
    groesse: z?.groesseOffen.length ? `offen: Größe steht nicht im Entwurf (${z.groesseOffen.join(', ')})` : null,
    meilenstein: e.kapitelende ? null : 'nicht betroffen (kein Kapitelende)',
    geschenk: L < 11 ? 'nicht betroffen (vor Level 11)' : null,
  };
  for (const [key, regel] of Object.entries(REGELN)) {
    const hits = m.filter((x) => x.regel === key);
    let ergebnisText;
    if (hits.length) ergebnisText = hits.map((x) => `${x.art === 'fehler' ? '❌' : '⚠️'} ${x.text}`).join('<br>');
    else if (pruefung.regelOk.includes(key)) ergebnisText = '✅ passt';
    else ergebnisText = offen[key] ?? 'nicht betroffen';
    add(`| ${regel.text} | ${regel.quelle} | ${ergebnisText} |`);
  }
  add('');
  add(
    '*Nicht automatisch geprüft* (Grenzen des Werkzeugs): ob Gebäude im Bereich Erde nur Werkzeug-Waren kosten (die Doku sagt „Werkzeug-Waren“, die Tests prüfen „Waren bis Level 6“, die Badestube kostet Ton-Waren); eine Wert-Regel für Waren aus Rohstoff-Gebäuden und Beeten (es gibt keine); Texte, Geschichte und Aussehen.',
    '',
  );

  // ---------- 4. Abhängigkeiten ----------
  add('## 4. 🔗 Abhängigkeiten', '');
  if (hinweise.length) {
    for (const h of hinweise) add(`- 🔗 **${h.thema}:** ${h.text}`);
    add('');
  }
  if (!z) {
    add('Nicht berechenbar (siehe Fehler).', '');
    return out.join('\n');
  }
  add('**Alte Waren mit neuen Abnehmern**', '');
  if (z.abnehmer.length) {
    add('| Ware | bisher gebraucht für | neu dazu |', '|---|---|---|');
    for (const a of z.abnehmer) add(`| ${a.name} | ${a.vorher.length ? `${a.vorher.length}: ${a.vorher.join(', ')}` : 'nichts'} | ${a.dazu.join(', ')} |`);
  } else add('Keine.');
  add('');
  add('**Änderungen an alten Inhalten**', '');
  if (ergebnis.aenderungen.length) add(`${ergebnis.aenderungen.length} Änderung(en) (Tabelle in Teil 1). Sie betreffen Tobias' laufende Fabrik und die eingefrorenen Tests (alte Inhalte wörtlich bis Level 25, \`tests/bis25.js\`) – beim Einbau nach der Regel „drei Plätze für eine Prüfung“.`);
  else add('Keine – der Entwurf ändert nichts an alten Waren, Rezepten oder Gebäuden.');
  add('');
  if (z.plaetze.length) {
    add('**Einstellungen je Maschine danach** (höchstens 4)', '', '| Maschine | belegt | frei |', '|---|---|---|');
    for (const p of z.plaetze) add(`| ${p.name} | ${p.belegt} | ${p.frei} |`);
    add('');
  }
  const stufen = [...new Set([...Object.keys(z.raute.vorher), ...Object.keys(z.raute.nachher)])].map(Number).sort((a, b) => a - b);
  const summe = (t) => Object.values(t).reduce((a, b) => a + b, 0);
  add('**Stufen („Raute“): Waren je Stufe**', '');
  add(`| | ${stufen.map((s) => `Stufe ${s}`).join(' | ')} | zusammen |`, `|---|${stufen.map(() => '---|').join('')}---|`);
  add(`| bis Level ${L - 1} | ${stufen.map((s) => z.raute.vorher[s] ?? 0).join(' | ')} | ${summe(z.raute.vorher)} |`);
  add(`| mit Level ${L} | ${stufen.map((s) => z.raute.nachher[s] ?? 0).join(' | ')} | ${summe(z.raute.nachher)} |`);
  add('');
  const longest = z.waren.filter((w) => w.stufe != null).sort((a, b) => b.stufe - a.stufe)[0];
  if (longest) add(`Längste Kette der neuen Waren: ${longest.name} (Stufe ${longest.stufe}); höchste Stufe bisher: ${Math.max(...Object.keys(z.raute.vorher).map(Number))}.`);
  if (z.ohneStufe.length) add(`Ohne Stufe (Kreislauf oder fehlende Herstellung): ${z.ohneStufe.map((id) => name(id)).join(', ')}.`);
  add('');
  add('**Für den Einbau noch nötig** (steht nicht im Entwurf; entscheidet Tobias beim Einbau, das Werkzeug prüft es nicht)', '');
  const noText = aEntries.map((a, i) => (a?.text ? null : i + 1)).filter(Boolean);
  const neueWaren = z.waren.map((w) => w.name);
  add(
    `- Laden-Daten für Level ${L}: Lagerplätze, Thekengröße, Kundentakt (\`data/shop.js\`)`,
    ...(noText.length ? [`- Texte der Aufträge ${noText.join(', ')}`] : []),
    ...(z.groesseOffen.length ? [`- Größe der Gebäude: ${z.groesseOffen.join(', ')}`] : []),
    ...(z.gebaeude.length ? [`- 3D-Aussehen, Zeichen und Farbe der neuen Gebäude: ${z.gebaeude.map((g) => g.name).join(', ')}`] : []),
    ...(neueWaren.length ? [`- Form auf dem Band, Bild und Farbe der neuen Waren: ${neueWaren.join(', ')}`] : []),
    '- Geschichte: Brief zum Level, Sprechblasen, Lehrmeister',
    `- Tests für Level ${L} (drei Plätze: eigener Level-Test, eingefrorene Tests, zentrale Regeln)`,
    '',
  );

  // ---------- 5. Zahlen ----------
  add('## 5. 📊 Zahlen', '');
  add('Nur gerechnet, nicht bewertet. Alles je Stück und ohne Wege auf den Bändern (wie `docs/inhalte/ZAHLEN.md`).', '');
  const lz = z.level;
  const v = z.vorher;
  const factor = (a, b) => (typeof a === 'number' && b > 0 ? `×${num(a / b, 1)}` : '–');
  const leer = 'nicht berechenbar';
  const rawText = (cost) => {
    const order = Object.keys(d.ITEMS);
    return Object.entries(cost.raws)
      .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
      .map(([raw, n]) => `${smart(n)} ${name(raw, n)}`)
      .join(', ');
  };
  add(`**Level ${L}: die Aufträge** (${waren(lz.waren)})`, '');
  if (lz.offen.length) add(`Nicht berechenbar wegen fehlender Angaben: ${lz.offen.map((id) => name(id)).join(', ')} – die Summen unten bleiben leer.`, '');
  add('| | Level ' + v.level + ' | Level ' + L + ' (Entwurf) | Vergleich |', '|---|---|---|---|');
  add(`| Gold beim Abgeben | ${num(v.gold)} | ${lz.gold != null ? num(lz.gold) : leer} | ${factor(lz.gold, v.gold)} |`);
  add(`| Erfahrung | ${num(v.xp)} | ${lz.xp != null ? num(lz.xp) : leer} | ${factor(lz.xp, v.xp)} |`);
  add(`| Rohstoffe kosten | ${num(v.rawGold)} Gold | ${lz.cost ? `${num(lz.rawGold)} Gold` : leer} | ${factor(lz.rawGold, v.rawGold)} |`);
  add(`| Pflanzen | ${v.plants ? smart(v.plants) : '–'} | ${lz.cost ? (lz.plants ? smart(lz.plants) : '–') : leer} | ${lz.plants && v.plants ? factor(lz.plants, v.plants) : '–'} |`);
  add(`| Maschinenzeit | ${minutes(v.machineSeconds)} | ${lz.cost ? minutes(lz.machineSeconds) : leer} | ${factor(lz.machineSeconds, v.machineSeconds)} |`);
  add(`| Engpass (eine Straße) | ${minutes(v.bottleneck.seconds)} (${v.bottleneck.station}) | ${lz.cost ? `${minutes(lz.bottleneck.seconds)} (${lz.bottleneck.station})` : leer} | ${factor(lz.bottleneck?.seconds, v.bottleneck.seconds)} |`);
  add('');
  if (lz.cost) add(`Rohstoffe darin: ${rawText(lz.cost)}.`, '');
  if (z.aufstieg != null) add(`**Aufstieg** auf Level ${L}: ${num(z.aufstieg)} Gold = ${num((z.aufstieg / v.gold) * 100)} % vom Gold aus den Aufträgen von Level ${v.level} (${num(v.gold)}).`, '');

  add('**Je neue Ware**', '');
  add('| Ware | ab Level | Stufe | Wert | nach der Regel | Rohstoffe darin | Rohstoffe kosten | Aufschlag | Maschinenzeit je Stück | Engpass je Stück | eine Straße: Gold/h |', '|---|---|---|---|---|---|---|---|---|---|---|');
  for (const w of z.waren) {
    const wert = w.wert ? `${num(w.wert)}${w.nachRegel ? ' (nach Regel)' : ''}` : fehlt;
    const regel = w.regelWert != null ? num(w.regelWert) : '–';
    if (!w.berechenbar) add(`| ${w.name} | ${w.level ?? '–'} | ${w.stufe ?? '–'} | ${wert} | ${regel} | ${leer} | | | | | |`);
    else
      add(
        `| ${w.name} | ${w.level} | ${w.stufe} | ${wert} | ${regel} | ${rawText(w.cost)} | ${smart(w.rawGold)} | ${w.wert && w.rawGold ? `+${num((w.wert / w.rawGold - 1) * 100)} %` : '–'} | ${num(w.machineSeconds, 1)} s | ${num(w.bottleneck.seconds, 1)} s (${w.bottleneck.station}) | ${w.goldProStunde != null ? num(w.goldProStunde) : '–'} |`,
      );
  }
  add('');

  add('**Straßen:** so viele Gebäude je Schritt, dass die letzte Maschine nie wartet (je Schritt: Sekunden je Stück ÷ Sekunden der letzten Maschine, aufgerundet).', '');
  for (const w of z.waren) {
    if (!w.strasse) {
      add(`- ${w.name}: ${leer}`);
      continue;
    }
    const s = w.strasse;
    const schritte = s.schritte.map((x) => `${x.station} ${x.anzahl}`).join(' · ');
    const beete = s.beete.map((x) => `${x.station} ${x.anzahl}`).join(' · ');
    add(`- **${w.name}:** ${s.gebaeude} Gebäude${s.beeteAnzahl ? ` + ${s.beeteAnzahl} Beete` : ''} (letzte Maschine ${num(s.sekunden, 1)} s je Stück) – ${schritte}${beete ? ` · ${beete}` : ''}`);
  }
  add('');

  if (z.gebaeude.length) {
    add('**Neue Gebäude**', '', '| Gebäude | Bereich | Baukosten | Wert der Waren | Grenze | Rohstoffe darin |', '|---|---|---|---|---|---|');
    for (const g of z.gebaeude) add(`| ${g.name} | ${g.bereich ?? '–'} | ${waren(g.baukosten)} | ${num(g.wert)} | ${num(g.grenze)} | ${g.raws ? `${rawText(g.raws)} (${num(g.rawGold)} Gold)` : leer} |`);
    add('');
  }

  const f = z.flaeche;
  add('**Fläche und Kamera**', '');
  add(`Welt bis Level ${L - 1}: ${f.vorher.join(' × ')} Felder; mit Level ${L}: ${f.nachher.join(' × ')}${f.streifen ? ` (+${f.streifen.strips} Streifen je Seite, ${num(f.streifen.price)} Gold je Streifen)` : ' (keine neue Fläche)'}.`);
  add(`Ganz herausgezoomt braucht die Kamera ${num(f.kamera.zoom, 2)} × ${Math.max(...f.nachher)} = ${num(f.kamera.noetig, 1)}; sie geht heute bis ${f.kamera.max} (\`src/view3d/camera3d.js\`) – ${f.kamera.noetig <= f.kamera.max ? 'reicht' : 'reicht nicht (siehe 🔗)'}.`, '');
  const groesster = aEntries.map((a, i) => ({ i: i + 1, n: Object.values(a?.waren ?? {}).filter((x) => typeof x === 'number').reduce((s, x) => s + x, 0) })).sort((a, b) => b.n - a.n)[0];
  add(`**Laden-Lager:** höchstens ${num(z.lager.plaetze)} Plätze (${z.lager.text})${groesster ? `; größter Auftrag: Nr. ${groesster.i} mit ${num(groesster.n)} Stück` : ''}.`, '');
  return out.join('\n');
}
