// Probe-Entwurf: Level 25 „Das Stadtrecht“ – abgeschrieben aus dem Entwurf
// v0.76.1 (docs/archiv/PLAENE.md, „Entwurf Level 25 ‚Das Stadtrecht‘“), den
// Tobias in Chat 46 angenommen hat („Ja, passt alles so“). Er dient als Probe
// für das Prüfwerkzeug (Tobias, Chat 47: „Die Ergebnisse sollen anhand eines
// bereits bestehenden Levels überprüfbar sein, idealerweise zunächst Level 25.“).
//
// Gerechnet wird gegen den „Stand bis Level 24“ (alles, was Level 25 neu
// gebracht hat, ist im Speicher weggelassen):
//   node tools/entwurf.mjs entwuerfe/level25-probe.mjs
//
// Übertragen wie im Entwurf: Werte, Zutaten, Zeiten, Gebäude, Aufträge,
// Aufstieg, Fläche. Die Menge 1 je Durchgang steht im Entwurf nur indirekt
// („dann neue Waren aus 1 + 1“, Wert je Stück) – hier ausdrücklich
// eingetragen; nur Papier macht 10 Stück („5 Flachsfasern → 10 Papier“).
// Größe der Gebäude und Texte der Aufträge stehen nicht im Entwurf und
// fehlen hier deshalb auch.

export default {
  level: 25,
  name: 'Das Stadtrecht',
  lehrmeister: 'Uhrmacher Kaspar',
  kapitelende: { meilenstein: 'Der Herzog hat die Urkunde gesiegelt: Wir sind eine Stadt. Ich habe die Chronik gleich um ein Kapitel verlängert.' },

  waren: {
    papier: { name: 'Papier', wert: 5 },
    buch: { name: 'Buch', plural: 'Bücher', wert: 96 },
    ratsglocke: { name: 'Ratsglocke', plural: 'Ratsglocken', wert: 1598 },
    kettenbuch: { name: 'Kettenbuch', plural: 'Kettenbücher', wert: 1325 },
    rathausuhr: { name: 'Rathausuhr', plural: 'Rathausuhren', wert: 2602 },
    stadtchronik: { name: 'Stadtchronik', plural: 'Stadtchroniken', wert: 5435 },
  },

  gebaeude: {
    giesserei: { name: 'Gießerei', bereich: 'Eisen', baukosten: { ziegel: 30, schmelztiegel: 2 }, eingaenge: 2 },
    buchbinderei: { name: 'Buchbinderei', bereich: 'Werkstatt', baukosten: { hobel: 2, zeichenbrett: 1 }, eingaenge: 2 },
  },

  rezepte: {
    papier: { maschine: 'webstube', einstellung: 'Papier', zutaten: { flachsfaser: 5 }, menge: 10, zeit: 10 },
    buch: { maschine: 'buchbinderei', einstellung: 'Bücher', zutaten: { papier: 10, holzplatte: 5 }, menge: 1, zeit: 20 },
    ratsglocke: { maschine: 'giesserei', einstellung: 'Ratsglocken', zutaten: { schmelztiegel: 1, kette: 1 }, menge: 1, zeit: 60 },
    kettenbuch: { maschine: 'buchbinderei', einstellung: 'Kettenbücher', zutaten: { buch: 1, kette: 1 }, menge: 1, zeit: 30 },
    rathausuhr: { maschine: 'meisterwerkstatt', einstellung: 'Rathausuhren', zutaten: { ratsglocke: 1, raederuhr: 1 }, menge: 1, zeit: 60 },
    stadtchronik: { maschine: 'buchbinderei', einstellung: 'Stadtchroniken', zutaten: { landkarte: 1, kettenbuch: 1 }, menge: 1, zeit: 90 },
  },

  auftraege: [
    { von: 'Uhrmacher Kaspar', waren: { buch: 50, kettenbuch: 10 } },
    { von: 'Schmied Konrad', waren: { ratsglocke: 15 } },
    { von: 'Bürgermeisterin Hilde', waren: { rathausuhr: 6 } },
    { von: 'Bürgermeisterin Hilde', waren: { stadtchronik: 6 } },
  ],

  aufstieg: 40000,
  geschenk: null,
  flaeche: { streifen: 1, preis: 150000 },
};
