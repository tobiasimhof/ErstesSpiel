// v0.65.0: Techbaum des Magiers „✨ Zauberturm“ (Tobias, Chat 34/35).
//
// Ab Level 20 verzaubert Magier Ambrosius die Gebäude eines Elements – bezahlt
// mit Waren aus dem Laden-Lager, nicht mit Gold („so kann man den Fokus dann
// wieder auf Produkte legen“). Ein Zauber gilt für alle Gebäude des Elements,
// auch für die, die man später baut („das gilt dann für alle Holzfällerlager“).
// Zuerst nur mehr Vorrat: „Standard 3, dann 4 dann 5 dann 6“. Die Pflanzen
// bekommen Zauberbeete: „dass die Beete nachdem wachsen, wie eine Erntebank
// fungieren. So kann man Platz sparen“. Verzauberte Gebäude schimmern nicht.
//
// Je Element:
//   buildings – welche Gebäude es verzaubert (der Ofen gehört zum Holz)
//   base      – wie die Gebäude ohne Zauber sind (Text für das Fenster)
//   stages    – je Stufe die Waren, die Ambrosius dafür nimmt, und was sie
//               bewirkt (text, für das Fenster). Alle Zahlen sind Platzhalter
//               (Entwurf v0.63.1, Tobias: „Die waren passen erstmal“).
//
// Wirkung (production.js, geometry.js):
//   Rohstoff-Gebäude: Vorrat + 1 je Stufe (3 → 4 → 5 → 6), auch die Erntebank.
//   Beet: ab Stufe 1 ein Zauberbeet mit Ausgang (siehe BUILDINGS.beet.magic),
//         ab Stufe 2 fasst es so viele Samen, wie die Stufe sagt (2, 3).

export const MAGIC_LEVEL = 20;

export const MAGIC_ELEMENTS = [
  {
    id: 'holz',
    base: 'Vorrat 3',
    name: 'Holz',
    icon: '🪵',
    buildings: ['holzfaeller', 'kohlenmeiler'],
    stages: [
      { cost: { verstaerkteholzplatte: 10, raederwerk: 20 }, text: 'Vorrat 4' },
      { cost: { moerser: 150, verstaerkteholzplatte: 25 }, text: 'Vorrat 5' },
      { cost: { standuhr: 10, spieluhr: 30 }, text: 'Vorrat 6' },
    ],
  },
  {
    id: 'stein',
    base: 'Vorrat 3',
    name: 'Stein',
    icon: '🪨',
    // v0.68.0: die Lehmgrube (Level 21) gehört zum Stein
    buildings: ['steinbruch', 'lehmgrube'],
    stages: [
      { cost: { steinplatte: 300, linse: 20 }, text: 'Vorrat 4' },
      { cost: { kristallsand: 100, linse: 30 }, text: 'Vorrat 5' },
      { cost: { fernrohr: 40 }, text: 'Vorrat 6' },
    ],
  },
  {
    id: 'eisen',
    base: 'Vorrat 3',
    name: 'Eisen',
    icon: '⛓️',
    buildings: ['schmelzhuette'],
    stages: [
      { cost: { scharnier: 5, schluessel: 5 }, text: 'Vorrat 4' },
      { cost: { zirkel: 10, laterne: 25 }, text: 'Vorrat 5' },
      { cost: { schatztruhe: 5, kastenschloss: 8 }, text: 'Vorrat 6' },
    ],
  },
  {
    id: 'pflanzen',
    base: 'Beete ohne Band · Erntebank Vorrat 3',
    name: 'Pflanzen',
    icon: '🌿',
    buildings: ['beet', 'flachsbreche'],
    stages: [
      { cost: { verband: 50, heilverband: 20 }, text: 'Zauberbeete: ernten selbst aufs Band · Erntebank Vorrat 4' },
      { cost: { kamillenkissen: 20, heilertasche: 10 }, text: 'Zauberbeet fasst 2 Samen · Erntebank Vorrat 5' },
      { cost: { reiseapotheke: 6, gutenachtkorb: 15 }, text: 'Zauberbeet fasst 3 Samen · Erntebank Vorrat 6' },
    ],
  },
];
