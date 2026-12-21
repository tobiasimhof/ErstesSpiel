// Entwurf: Level 26 „Der Hafen“ (in Arbeit, Tobias, Chat 48)
//
// Eingetragen ist nur, was Tobias bisher festgelegt hat. Alles andere ist
// ausgelassen, nichts ist ergänzt: Der Bericht meldet es als ❌ und ist damit
// die Liste der offenen Angaben.
//   node tools/entwurf.mjs entwuerfe/level26-hafen.mjs
//
// Woher die Angaben kommen:
// - Thema, Anfang von Kapitel 5 (Level 26–30), Hanf als Nebenrolle: Tobias.
// - Fünf Waren mit Zutaten und Maschinen: Vorschlag Claude, Tobias hat nur die
//   Schiffsglocke gestrichen („Die schiffsglocke können wir rausnehmen“).
// - Seilerei: Tobias („Ja, klingt auch logisch für den hafen“).
// - Schiffslaterne mit mehreren Ketten: Tobias („Ja, können wir gerne so
//   umsetzen“ zu „2 oder 3 Ketten“); die genaue Zahl ist noch offen.
// - Menge 1 je Durchgang: wie bei den Waren aus 1 + 1 in Level 25.
//
// Offen: Werte, Zeiten, Hanf (Kaufpreis, Zeit im Beet), Bereich, Baukosten und
// Eingänge der Seilerei, Aufträge, Lehrmeister, Aufstieg, Geschenk, Fläche.

export default {
  level: 26,
  name: 'Der Hafen',
  kapitelende: false,

  waren: {
    hanfsamen: { name: 'Hanfsamen', rohstoff: { waechst: 'hanf' } },
    hanf: { name: 'Hanf', pflanze: true },
    hanffaser: { name: 'Hanffaser', plural: 'Hanffasern' },
    seil: { name: 'Seil', plural: 'Seile' },
    lot: { name: 'Lot', plural: 'Lote' },
    schiffslaterne: { name: 'Schiffslaterne', plural: 'Schiffslaternen' },
    kompass: { name: 'Kompass', plural: 'Kompasse' },
    seekarte: { name: 'Seekarte', plural: 'Seekarten' },
  },

  gebaeude: {
    seilerei: { name: 'Seilerei' },
  },

  rezepte: {
    seil: { maschine: 'seilerei', einstellung: 'Seile', zutaten: { hanffaser: 5 }, menge: 1 },
    lot: { maschine: 'seilerei', einstellung: 'Lote', zutaten: { gewichtstein: 1, seil: 1 }, menge: 1 },
    schiffslaterne: { maschine: 'giesserei', einstellung: 'Schiffslaternen', zutaten: { laterne: 1, kette: undefined }, menge: 1 },
    kompass: { maschine: 'meisterwerkstatt', einstellung: 'Kompasse', zutaten: { lupe: 1, naehnadeln: 1 }, menge: 1 },
    seekarte: { maschine: 'buchbinderei', einstellung: 'Seekarten', zutaten: { landkarte: 1, kompass: 1 }, menge: 1 },
  },

  quellen: { hanffaser: { gebaeude: 'flachsbreche', aus: 'hanf' } },
  beete: { hanf: { gebaeude: 'beet', samen: 'hanfsamen' } },
};
