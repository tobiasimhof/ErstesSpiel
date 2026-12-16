// Gebäude-Tabelle: Neue Gebäude sind neue Einträge.
//
// size:  [Breite, Höhe] in Feldern (ungedreht).
// ports: Ein- und Ausgänge. x/y = Feld innerhalb des Gebäudes (ungedreht),
//        side = Seite, an der das Förderband andockt (N, E, S, W).
//        kind 'in' = Eingang (blauer Pfeil), 'out' = Ausgang (oranger Pfeil).
// cost:  Baukosten in Waren aus dem Laden-Lager (v0.7.0). Abreißen gibt sie zurück.
// level: ab diesem Laden-Level baubar (v0.9.0, siehe data/levels.js).
// tip:   kurzer Tipp ganz unten im Infofenster (v0.19.0, Tobias: das Fenster
//        soll übersichtlich sein; was ein Gebäude herstellt, zeigen dort die
//        Warenbilder, deshalb gibt es keinen langen Beschreibungstext mehr).
// production: was das Gebäude tut
//   source   – verarbeitet eingelegte Rohstoffe nach und nach
//              (je Rohstoff amount Stück in duration Sekunden). v0.17.0: Statt
//              input/output kann inputs mehrere Rohstoffe nennen ({ Rohstoff:
//              Ware }) – die Erntebank verarbeitet so alle Pflanzen. v0.14.0
//              (Tobias): Bis zu capacity Rohstoffe passen hinein; sie werden
//              nacheinander verarbeitet – so läuft die Fabrik länger, auch
//              wenn das Spiel geschlossen ist.
//   workshop – verarbeitet Waren vom Band nach einem einstellbaren Rezept
//   storage  – Zwischenlager mit Fächern (slots × slotSize). v0.12.0: lässt
//              sich aus dem Laden-Lager befüllen (src/core/warehouse.js);
//              den Nachschub von dort gibt es seit v0.14.0 nicht mehr.
//   shipping – schickt alles ins Laden-Lager
//   garden   – v0.16.0 (Tobias): Beet. Man sät einen Samen; nach der
//              Wachszeit ist daraus 1 Pflanze geworden, die man erntet (sie
//              kommt ins Laden-Lager). Säen und Ernten sind zwei Schritte.
//              Kein Anschluss ans Band. Im Beet wächst jede Pflanze: crops
//              sagt, welcher Samen welche Pflanze in welcher Zeit ergibt.
//              v0.65.0: magic – das Zauberbeet (Pflanzen-Zauber, data/magic.js)
//              bekommt die Anschlüsse magicPorts und verarbeitet die reife
//              Pflanze selbst wie die Erntebank (outputs, amount, duration).
// Alle Zahlen sind Platzhalter. Maschinen sind 2 × 2 (docs/SPIEL.md, Abschnitt 6).
// color: Farbe auf der Karte. v0.21.0 (Tobias, Chat 16): Seit die Karte statt
//        des Gebäudebildes das Produkt zeigt, haben alle Gebäude eines Reiters
//        dieselbe Farbe – Holz braun, Stein steingrau, Eisen stahlblau, Erde
//        grün (ein Test prüft das). Lagerhaus und Versandportal haben eigene.

export const TAB_COLORS = {
  holz: '#8a5a2e',
  stein: '#8d8a82',
  eisen: '#4a5c7c',
  kraeuter: '#2f6b4f',
  // v0.26.0: Reiter „Werkstatt“ (ziegelrot) für die Werkzeug-Maschinen ab Level 9
  werkstatt: '#8a3d34',
  // v0.63.0: Bereich „Zauberei“ (violett) für die Maschinen des Magiers
  zauberei: '#6a4c93',
};

// v0.65.0: Was aus einer Pflanze wird – in der Erntebank und im Zauberbeet
const HARVEST = { flachspflanze: 'flachsfaser', ringelblume: 'ringelbluete', schafgarbe: 'schafgarbenbluete', kamille: 'kamillenbluete', farn: 'farnwedel' };

export const BUILDINGS = {
  holzfaeller: {
    level: 1,
    name: 'Holzfällerlager',
    cost: { holzplatte: 10, holzstab: 10 },
    icon: '🪓',
    size: [2, 2],
    color: TAB_COLORS.holz,
    tip: 'Die Holzblöcke kommen am orangen Pfeil heraus.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    production: { kind: 'source', input: 'holzstamm', output: 'holzblock', amount: 200, duration: 900, capacity: 3 },
  },
  steinbruch: {
    level: 2,
    name: 'Steinbruch',
    cost: { holzplatte: 10, holzstab: 5 },
    icon: '⛏️',
    size: [2, 2],
    color: TAB_COLORS.stein,
    tip: 'Die Steinblöcke kommen am orangen Pfeil heraus.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    production: { kind: 'source', input: 'felsbrocken', output: 'steinblock', amount: 200, duration: 900, capacity: 3 },
  },
  schmelzhuette: {
    level: 3,
    name: 'Schmelzhütte',
    cost: { steinplatte: 20, holzplatte: 10 },
    icon: '🔥',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Eisenerz wird zu Eisenbarren, ab Level 22 Stahlerz zu Stahlbarren. Beides kommt am orangen Pfeil heraus – besser nicht mischen.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    // v0.70.0: Level 22 (Entwurf v0.69.1) – 1 Stahlerz → 200 Stahlbarren in 15
    // Minuten; wie der Ofen nimmt sie jetzt mehrere Rohstoffe (Vorrat auch
    // gemischt). Der Eisen-Zauber (Vorrat 4–6) gilt damit auch für Stahl.
    production: { kind: 'source', inputs: { eisenerz: 'eisenbarren', stahlerz: 'stahlbarren' }, amount: 200, duration: 900, capacity: 3 },
  },
  saegewerk: {
    level: 1,
    name: 'Sägewerk',
    cost: { holzblock: 40 },
    icon: '🪚',
    size: [2, 2],
    color: TAB_COLORS.holz,
    tip: 'Holzblöcke kommen am blauen Pfeil hinein, die Teile am orangen heraus.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['holzplatte', 'holzstab'] },
  },
  steinmetz: {
    level: 2,
    name: 'Steinmetz',
    cost: { steinblock: 30, holzstab: 5 },
    icon: '⚒️',
    size: [2, 2],
    color: TAB_COLORS.stein,
    tip: 'Steinblöcke kommen am blauen Pfeil hinein, die Teile am orangen heraus.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.58.0: ab Level 17 dazu Linsen und Kristallsand aus Glas (4 Einstellungen)
    production: { kind: 'workshop', recipes: ['steinplatte', 'steinzahnrad', 'linse', 'kristallsand'] },
  },
  schmiede: {
    level: 3,
    name: 'Schmiede',
    cost: { steinplatte: 10, eisenbarren: 30 },
    icon: '🔨',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Eisenbarren (ab Level 13 auch Glas, ab Level 22 Stahlbarren) kommen am blauen Pfeil hinein, die Teile am orangen heraus.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.31.0: Level 13 (Tobias, Chat 22: „Gerne in der Schmiede, dann machen
    // wir aus 5x Glas ein Fläschen“) – 3. Einstellung „Fläschchen“ ab Level 13
    // v0.70.0: ab Level 22 dazu Stahldraht aus Stahlbarren (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['eisenblech', 'eisenstange', 'flaeschchen', 'stahldraht'] },
  },
  // v0.10.0: Kombi-Maschinen (Techbaum, Teil 2) – zwei Eingänge links oben und
  // links unten (jeder nimmt jede passende Zutat), Ausgang rechts oben.
  zimmerei: {
    level: 4,
    name: 'Zimmerei',
    cost: { holzplatte: 20, eisenstange: 10 },
    icon: '🛠️',
    size: [2, 2],
    color: TAB_COLORS.holz,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['zahnradwelle', 'raederwerk', 'verstaerkteholzplatte', 'moerser'] },
  },
  feinschmiede: {
    level: 5,
    name: 'Feinschmiede',
    cost: { eisenblech: 10, raederwerk: 2 },
    icon: '⚙️',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.60.0: ab Level 19 dazu Laternen (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['scharnier', 'schluessel', 'zirkel', 'laterne'] },
  },
  schlosserei: {
    level: 6,
    name: 'Schlosserei',
    cost: { scharnier: 1, verstaerkteholzplatte: 2 },
    icon: '🔐',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.60.0: ab Level 19 dazu Schatztruhen (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['gewichtstein', 'uhrwerk', 'vorhaengeschloss', 'schatztruhe'] },
  },
  // v0.16.0: Kräuter-Kapitel, Level 7 „Die Heilstube“ (Tobias, Chat 11) –
  // aufgebaut wie Level 1: Beet (wie der Händler-Rohstoff), Flachsbreche (wie
  // das Holzfällerlager), Webstube (wie das Sägewerk). Die Baukosten kommen aus
  // Waren von Level 1–6, damit diese ihren Wert behalten.
  beet: {
    level: 7,
    name: 'Beet',
    cost: { holzplatte: 10, steinplatte: 10 },
    icon: '🌱',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Säen, warten, bis die Pflanze reif ist (🌾), dann ernten – sie kommt ins Laden-Lager. Kein Anschluss ans Band.',
    ports: [],
    // v0.65.0 (Tobias, Chat 34: „dass die Beete nachdem wachsen, wie eine
    // Erntebank fungieren“): Zauberbeet – Ausgang an derselben Stelle wie bei der Erntebank
    magicPorts: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    magicTip: 'Zauberbeet: Liegt am orangen Pfeil ein Band, verarbeitet es die reife Pflanze selbst (wie die Erntebank) und schickt die Waren aufs Band. Ohne Band erntest du von Hand.',
    // v0.17.0: Ringelblumen wachsen im selben Beet, im gleichen Takt (Tobias)
    production: {
      kind: 'garden',
      crops: {
        leinsamen: { plant: 'flachspflanze', time: 1800 },
        ringelblumensamen: { plant: 'ringelblume', time: 1800 },
        // v0.27.0: Level 10 – die Schafgarbe wächst im selben Takt
        schafgarbensamen: { plant: 'schafgarbe', time: 1800 },
        // v0.29.0: Level 12 – die Kamille auch
        kamillensamen: { plant: 'kamille', time: 1800 },
        // v0.59.0: Level 18 – der Farn auch (Farnsporen statt Samen)
        farnsporen: { plant: 'farn', time: 1800 },
      },
      // v0.65.0: Zauberbeet – 1 Pflanze → 50 Stück in 10 Minuten, wie die Erntebank
      magic: { outputs: HARVEST, amount: 50, duration: 600 },
    },
  },
  // v0.17.0 (Tobias): ein Gerät für alle Pflanzen – deshalb heißt die
  // Flachsbreche jetzt Erntebank (der Schlüssel bleibt, damit Spielstände passen).
  flachsbreche: {
    level: 7,
    name: 'Erntebank',
    cost: { holzplatte: 10, zahnradwelle: 2 },
    icon: '🪢',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Nimmt jede Pflanze, auch gemischt. Die Waren kommen am orangen Pfeil heraus.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    production: {
      kind: 'source',
      // v0.59.0: dazu der Farn (Level 18); v0.65.0: dieselbe Liste wie das Zauberbeet
      inputs: HARVEST,
      amount: 50,
      duration: 600,
      capacity: 3,
    },
  },
  webstube: {
    level: 7,
    name: 'Webstube',
    cost: { holzstab: 20, raederwerk: 2 },
    icon: '🧵',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Flachsfasern kommen am blauen Pfeil hinein, die Verbände (ab Level 23 auch Zwirn, ab Level 25 Papier) am orangen heraus.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.73.0: ab Level 23 dazu Zwirn (5 Flachsfasern → 1); 2 Plätze frei
    // v0.77.0: ab Level 25 dazu Papier (5 Flachsfasern → 10); 1 Platz frei für Stoffe
    production: { kind: 'workshop', recipes: ['verband', 'zwirn', 'papier'] },
  },
  // v0.17.0: Level 8 – Kombi-Maschine des Kräuter-Kapitels (zwei Eingänge wie
  // die Zimmerei). Baukosten nur aus Werkzeug-Waren (Tobias).
  kraeuterstube: {
    level: 8,
    name: 'Kräuterstube',
    cost: { holzplatte: 10, eisenblech: 5, zahnradwelle: 2 },
    icon: '🌿',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.27.0: Level 10 – 3. Einstellung Wundverband
    // v0.60.0: Level 19 – 4. Einstellung Heilertasche (voll)
    production: { kind: 'workshop', recipes: ['heilverband', 'kraeuterkompresse', 'wundverband', 'heilertasche'] },
  },
  // v0.26.0: Level 9 „Die Schreibstube“ (Tobias, Chat 19) – die Werkzeuge
  // wachsen weiter. Der Kohlenmeiler macht wie das Holzfällerlager aus einem
  // Holzstamm Ware (Tobias' Idee: Holzkohle aus Baumstämmen; im Mittelalter
  // brannte der Köhler sie im Meiler). Baukosten aus Werkzeug-Waren bis
  // höchstens 960 Gold (ein Eisenerz als Teile), wie ab Level 3.
  // v0.31.0: Level 13 „Die Glashütte“ (Tobias, Chat 22): „Bisher dient der
  // Kohlenmeiler nur der Verbrennung. Ich würde ihn gerne in Ofen
  // umbenennen und Glas gibt es nur dort, also aus Sand wird dort Glas.“ Er
  // heißt in allen Leveln „Ofen“ („bereits ab Spielbeginn“, gebaut ab Level
  // 9) und nimmt ab Level 13 auch Sand – wie die Erntebank mehrere Rohstoffe,
  // auch gemischt, je 100 Stück in 15 Minuten. Der Schlüssel bleibt, damit
  // Spielstände passen.
  kohlenmeiler: {
    level: 9,
    name: 'Ofen',
    cost: { steinplatte: 20, verstaerkteholzplatte: 2 },
    icon: '♨️',
    size: [2, 2],
    color: TAB_COLORS.holz,
    tip: 'Holzstämme werden zu Holzkohle, ab Level 13 Sand zu Glas, ab Level 21 Tonerde zu Ziegeln. Alles kommt am orangen Pfeil heraus – besser nicht mischen.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    // v0.68.0: Level 21 (Tobias, Chat 38: „außerdem könnte man den Ton auch im
    // Ofen verarbeiten“) – 1 Tonerde → 100 Ziegel in 15 Minuten
    production: { kind: 'source', inputs: { holzstamm: 'holzkohle', sand: 'glas', tonerde: 'ziegel' }, amount: 100, duration: 900, capacity: 3 },
  },
  schreibstube: {
    level: 9,
    name: 'Schreibstube',
    cost: { verstaerkteholzplatte: 1, zirkel: 1 },
    icon: '📐',
    size: [2, 2],
    color: TAB_COLORS.werkstatt,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.29.0: Level 12 – 3. Einstellung Reißbrett (erst ab Level 12 wählbar)
    // v0.63.0: ab Level 20 dazu Tinte (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['zeichenbrett', 'reisszeug', 'reissbrett', 'tinte'] },
  },
  // v0.28.0: Level 11 „Die Uhrmacherei“ – im Reiter „Werkstatt“ neben der
  // Schreibstube (Tobias: „Ja, mach das in den Reiter.“; „Eisen“ hat schon 4
  // Gebäude). Baukosten 1 Zirkel + 1 Uhrwerk (921 Gold, unter 960).
  uhrmacherei: {
    level: 11,
    name: 'Uhrmacherei',
    cost: { zirkel: 1, uhrwerk: 1 },
    icon: '🕰️',
    size: [2, 2],
    color: TAB_COLORS.werkstatt,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.58.0: ab Level 17 dazu Fernrohre (4 Einstellungen)
    production: { kind: 'workshop', recipes: ['raederuhr', 'kastenschloss', 'sternenuhr', 'fernrohr'] },
  },
  // v0.29.0: Level 12 „Die Apotheke“ – Abschluss des Kräuter-Kapitels. Im
  // Reiter „Werkstatt“ (Tobias, Chat 21: „Ja, wir können das gerne unter den
  // Reiter Werkstatt machen, weil die Tränke einen eigenen Reiter bekommen.“;
  // „Erde“ hat schon 4 Gebäude). Baukosten 1 Verstärkte Holzplatte + 1
  // Gewichtstein – Regal und Apothekerwaage (432 Gold, unter den 480 für
  // Kräuter-Gebäude, nur Werkzeug-Waren). v0.71.0: im Bereich „Erde“ bei
  // Heilerin Agnes, in ihrer Farbe (Story „Bewohner je Bereich“, Tobias, Chat 42).
  apotheke: {
    level: 12,
    name: 'Apotheke',
    cost: { verstaerkteholzplatte: 1, gewichtstein: 1 },
    icon: '⚗️',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['kraeutermischung', 'kamillenkissen', 'heilpaeckchen', 'tinktur'] },
  },
  // v0.60.0: Level 19 „Die Landvermessung“ (Entwurf v0.60.0, 2. Fassung, Tobias,
  // Chat 33: „Die neuen Produkte passen“) – Uhrmacher Kaspars Werkstatt für
  // Messinstrumente, weil die Uhrmacherei voll ist (höchstens 4 Einstellungen).
  // Reiter „Werkstatt“ (der letzte freie Platz). Baukosten 1 Zirkel + 2 Linsen
  // (950 Gold, unter 960): Werkzeug zum Einteilen der Skalen und Gläser.
  instrumentenbau: {
    level: 19,
    name: 'Instrumentenbau',
    cost: { zirkel: 1, linse: 2 },
    icon: '🧭',
    size: [2, 2],
    color: TAB_COLORS.werkstatt,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.63.0: ab Level 20 dazu Landkarten (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['astrolabium', 'messtisch', 'lupe', 'landkarte'] },
  },
  // v0.63.0: Level 20 „Der Zauberturm“ (Entwurf v0.61.1, Tobias, Chat 34: „Neue
  // Maschinen passen“). Die Kunstschreinerei baut Gehäuse für Uhren – Zimmerei
  // und Uhrmacherei sind voll. Bereich „Holz“. Baukosten 3 Verstärkte
  // Holzplatten + 1 Uhrwerk (907 Gold).
  kunstschreinerei: {
    level: 20,
    name: 'Kunstschreinerei',
    cost: { verstaerkteholzplatte: 3, uhrwerk: 1 },
    icon: '🪑',
    size: [2, 2],
    color: TAB_COLORS.holz,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.70.0: ab Level 22 dazu Hobel (1 Klinge + 2 Holzplatten); ein Platz frei
    // v0.73.0: ab Level 23 dazu Werkzeugkisten (1 Hobel + 1 Messer) – voll
    production: { kind: 'workshop', recipes: ['standuhr', 'spieluhr', 'hobel', 'werkzeugkiste'] },
  },
  // v0.63.0: Level 20 – Ambrosius' zweite Zaubermaschine (der Zauberkessel ist
  // voll): verbindet fertige Tränke und Kräuterwaren, ohne Feuer. Neuer Bereich
  // „Zauberei“ (Tobias, Chat 34: „Neuer Bereich Zauberei wäre gut“). Baukosten
  // 10 Steinplatten + 20 Glas + 2 Linsen (588 Gold).
  elixierkueche: {
    level: 20,
    name: 'Elixierküche',
    cost: { steinplatte: 10, glas: 20, linse: 2 },
    icon: '🧪',
    size: [2, 2],
    color: TAB_COLORS.zauberei,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.68.0: ab Level 21 dazu Räucherwerk (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['jugendtrank', 'gutenachtkorb', 'reiseapotheke', 'raeucherwerk'] },
  },
  // v0.68.0: Level 21 „Die Töpferei“ (Entwurf v0.67.2, Tobias, Chat 38: „Wir
  // könnten beispielsweise mit einer Lehmgrube starten, die Ton produziert“).
  // Ein Rohstoff-Gebäude wie der Steinbruch, Bereich „Stein“: 1 Tonerde → 200
  // Tonklumpen in 15 Minuten, Vorrat 3 (der Stein-Zauber gilt auch hier).
  // Baukosten aus alten Waren, weil es noch keine Ziegel gibt: 20 Holzplatten
  // für die Verschalung + 2 Zahnradwellen für die Seilwinde (336 Gold).
  lehmgrube: {
    level: 21,
    name: 'Lehmgrube',
    cost: { holzplatte: 20, zahnradwelle: 2 },
    icon: '🪣',
    size: [2, 2],
    color: TAB_COLORS.stein,
    tip: 'Die Tonklumpen kommen am orangen Pfeil heraus.',
    ports: [{ kind: 'out', x: 1, y: 0, side: 'E' }],
    production: { kind: 'source', input: 'tonerde', output: 'tonklumpen', amount: 200, duration: 900, capacity: 3 },
  },
  // v0.68.0: Töpferin Friedas Töpferei, Bereich „Stein“, 2 Eingänge (für die
  // Kachel: Tonklumpen und Glas; für die Öllampe: Tontopf und Flachsfasern).
  // Gebaut aus dem neuen Baumaterial: 50 Ziegel für Haus und Brennofen + 2
  // Räderwerke für die Drehscheibe (616 Gold, unter 960).
  toepferei: {
    level: 21,
    name: 'Töpferei',
    cost: { ziegel: 50, raederwerk: 2 },
    icon: '🏺',
    size: [2, 2],
    color: TAB_COLORS.stein,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.76.0: ab Level 24 dazu Schmelztiegel (10 Tontöpfe + 5 Steinplatten) – voll
    production: { kind: 'workshop', recipes: ['tontopf', 'kachel', 'oellampe', 'schmelztiegel'] },
  },
  // v0.70.0: Level 22 „Die Schleiferei“ (Entwurf v0.69.1, Tobias, Chat 41:
  // „Schleiferei passt“). Bereich „Eisen“, 2 Eingänge (für das Messer: Klinge
  // und Holzstäbe; für die Schere: Klingen und Scharnier). Klingen, Messer,
  // Nähnadeln, Scheren – damit gleich voll. Gebaut aus dem Baumaterial von
  // Level 21: 50 Ziegel für die Mauern + 2 Zahnradwellen für den Antrieb des
  // Schleifsteins (616 Gold, unter 960).
  schleiferei: {
    level: 22,
    name: 'Schleiferei',
    cost: { ziegel: 50, zahnradwelle: 2 },
    icon: '🔪',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['klinge', 'messer', 'naehnadeln', 'schere'] },
  },
  // v0.73.0: Level 23 „Das Badehaus“ (Entwurf v0.72.1, Tobias, Chat 43). Agnes
  // baut am Fluss ein Badehaus – Bereich „Erde“, 2 Eingänge. Salben,
  // Rasierzeug, Nähzeug, Badertaschen – damit gleich voll. Gebaut aus Ziegeln
  // für die Mauern und Kacheln für das Becken (30 Ziegel + 4 Kacheln = 452 Gold,
  // unter 480 wie die anderen Gebäude der Erde).
  badestube: {
    level: 23,
    name: 'Badestube',
    cost: { ziegel: 30, kachel: 4 },
    icon: '🛁',
    size: [2, 2],
    color: TAB_COLORS.kraeuter,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['salbe', 'rasierzeug', 'naehzeug', 'badertasche'] },
  },
  // v0.76.0: Level 24 „Die Drahtzieherei“ (Entwurf v0.75.2, Leitlinie
  // „Hauptstraße“, Tobias, Chat 45). Konrads Drahtzieherei, Bereich „Eisen“,
  // 2 Eingänge: Stahldraht mit Eisenblechen zu Federwerken, mit Eisenstangen zu
  // Ketten (2 Plätze frei für Level 25–26). Gebaut aus 40 Ziegeln + 2
  // Zahnradwellen für die Ziehbank (536 Gold, unter 960).
  drahtzieherei: {
    level: 24,
    name: 'Drahtzieherei',
    cost: { ziegel: 40, zahnradwelle: 2 },
    icon: '🔗',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['federwerk', 'kette'] },
  },
  // v0.76.0: Level 24 – Uhrmacher Kaspars Meisterwerkstatt, Bereich
  // „Werkstatt“, 2 Eingänge (Uhrmacherei und Instrumentenbau sind voll):
  // Taschenuhren aus Uhrwerk und Federwerk, Halsuhren aus Taschenuhr und Kette
  // (2 Plätze frei). Gebaut aus 8 Kacheln für den Boden + 2 Werkzeugkisten
  // (908 Gold, unter 960).
  meisterwerkstatt: {
    level: 24,
    name: 'Meisterwerkstatt',
    cost: { kachel: 8, werkzeugkiste: 2 },
    icon: '⌚',
    size: [2, 2],
    color: TAB_COLORS.werkstatt,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.77.0: ab Level 25 dazu die Rathausuhr; 1 Platz frei (Kompass, Level 26)
    production: { kind: 'workshop', recipes: ['taschenuhr', 'halsuhr', 'rathausuhr'] },
  },
  // v0.77.0: Level 25 „Das Stadtrecht“ (Entwurf v0.76.1, Tobias, Chat 46: „Ja,
  // passt alles so“). Konrads Gießerei, Bereich „Eisen“, 2 Eingänge:
  // Ratsglocken aus Schmelztiegel und Kette (3 Plätze frei: Anker in Level 26,
  // später fürs Militär). Gebaut aus 30 Ziegeln + 2 Schmelztiegeln für die
  // Gießgrube (888 Gold, unter 960).
  giesserei: {
    level: 25,
    name: 'Gießerei',
    cost: { ziegel: 30, schmelztiegel: 2 },
    icon: '🔔',
    size: [2, 2],
    color: TAB_COLORS.eisen,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['ratsglocke'] },
  },
  // v0.77.0: Level 25 – Uhrmacher Kaspars Buchbinderei, Bereich „Werkstatt“,
  // 2 Eingänge: Bücher aus Papier und Holzplatten, Kettenbücher, die
  // Stadtchronik aus Landkarte und Kettenbuch (1 Platz frei). Gebaut aus
  // 2 Hobeln für die Deckel + 1 Zeichenbrett (557 Gold, unter 960).
  buchbinderei: {
    level: 25,
    name: 'Buchbinderei',
    cost: { hobel: 2, zeichenbrett: 1 },
    icon: '📚',
    size: [2, 2],
    color: TAB_COLORS.werkstatt,
    tip: 'Zwei Eingänge links – am besten jede Zutat über ihren eigenen.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['buch', 'kettenbuch', 'stadtchronik'] },
  },
  // v0.55.0: Level 15 „Der alte Magier“ – Magier Ambrosius bringt den
  // Zauberkessel mit (Entwurf v0.55.0, Tobias, Chat 31: „Passt so für mich“).
  // Reiter „Stein“ (Tobias, Chat 27: „mehr mit stein arbeiten“): ein gemauerter
  // Herd (Steinplatten) mit einem Kessel aus Eisenblech. Zwei Eingänge für die
  // Zutaten, dazu ein Feuerfach für Holzkohle, das man von Hand aus dem
  // Laden-Lager nachlegt (Feuer A) – je Trank verbrennt das Rezept `fuel` Stück.
  zauberkessel: {
    level: 15,
    name: 'Zauberkessel',
    cost: { steinplatte: 30, eisenblech: 10 },
    icon: '🔮',
    size: [2, 2],
    // v0.63.0: im Bereich „Zauberei“ (Tobias, Chat 34: „dann können wir den
    // Hexenkessel auch dort hinschieben“) – Turmdach violett
    color: TAB_COLORS.zauberei,
    tip: 'Zwei Eingänge links für die Zutaten. Das Feuer braucht Holzkohle – nachlegen mit „🔥 Auffüllen“.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'in', x: 0, y: 1, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    // v0.57.0: auf Level 16 dazu der Heiltrank (Rezept mit level: 16)
    // v0.59.0: auf Level 18 dazu Lebens- und Manatrank (4 Einstellungen, voll)
    production: { kind: 'workshop', recipes: ['traumtrank', 'heiltrank', 'lebenstrank', 'manatrank'], fuel: { item: 'holzkohle', capacity: 100 } },
  },
  // v0.57.0: Level 16 „Die Kräutermühle“ – Müllerin Gretes Idee aus Level 14
  // („Könnte man Kräuter nicht auch mit Wasserkraft mahlen?“). Reiter „Stein“
  // (Mahlstein): 1 Eingang wie der Steinmetz. Gebaut aus Mörsern (die
  // Mahlschalen) und Räderwerken (der Antrieb) – so haben die Mörser eine
  // Verwendung (Entwurf v0.57.0, Tobias, Chat 32: „das passt alles so“). Im
  // Entwurf 10 Mörser + 5 Räderwerke (970 Gold); 4 Räderwerke (862 Gold), damit
  // die Grenze für Baukosten (960 Gold, `GEBAEUDE.md`) hält.
  kraeutermuehle: {
    level: 16,
    name: 'Kräutermühle',
    cost: { moerser: 10, raederwerk: 4 },
    icon: '🌼',
    size: [2, 2],
    color: TAB_COLORS.stein,
    tip: 'Ringelblüten kommen am blauen Pfeil hinein, der Heilpuder am orangen heraus.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'W' },
      { kind: 'out', x: 1, y: 0, side: 'E' },
    ],
    production: { kind: 'workshop', recipes: ['heilpuder'] },
  },
  lagerhaus: {
    level: 1,
    name: 'Lagerhaus',
    cost: { holzplatte: 8 },
    icon: '📦',
    size: [2, 1],
    color: '#b39a68',
    // v0.20.0 (Tobias, Chat 15): Zwischenlager in der Fabrik – das Gegenstück zum Versandportal
    tip: 'Zwischenlager: Was oben links hineinläuft, geht unten rechts weiter, sobald dort Platz ist. Befüllen holt Waren aus dem Laden-Lager.',
    ports: [
      { kind: 'in', x: 0, y: 0, side: 'N' },
      { kind: 'out', x: 1, y: 0, side: 'S' },
    ],
    production: { kind: 'storage', slots: 3, slotSize: 50 },
  },
  versandportal: {
    level: 1,
    name: 'Versandportal',
    cost: { holzblock: 10 },
    icon: '🌀',
    size: [1, 1],
    color: '#5f4b8b',
    // v0.20.0 (Tobias, Chat 15): bleibt – der Ausgang der Fabrik, liefert von selbst in den Laden
    tip: 'Ausgang der Fabrik: schickt alles, was am blauen Pfeil hineinläuft, von selbst ins Laden-Lager. „Drehen“ dreht den Eingang.',
    ports: [{ kind: 'in', x: 0, y: 0, side: 'W' }],
    production: { kind: 'shipping', recent: 3 },
  },
};

// Reiter der Bauleiste (v0.18.0, Tobias): je Rohstoff ein Reiter mit allen
// Gebäuden seiner „Straße“. Kombi-Maschinen stehen bei dem Stoff, zu dem sie
// vom Namen her passen. `item` ist das Warenbild auf dem Reiter.
export const BUILD_TABS = [
  // v0.26.0: der Kohlenmeiler (Level 9) macht aus Holzstämmen Holzkohle;
  // v0.31.0 heißt er „Ofen“ und bleibt hier (Tobias, Chat 22)
  // v0.63.0: dazu die Kunstschreinerei (Level 20) – seit dem Katalog (v0.61.0)
  // gibt es keine Grenze von 4 Gebäuden je Bereich mehr
  { id: 'holz', name: 'Holz', item: 'holzstamm', color: TAB_COLORS.holz, buildings: ['holzfaeller', 'saegewerk', 'zimmerei', 'kohlenmeiler', 'kunstschreinerei'] },
  // v0.55.0: dazu der Zauberkessel (Level 15), v0.57.0 die Kräutermühle (Level 16)
  // v0.63.0: der Zauberkessel zieht in den Bereich „Zauberei“ um
  // v0.68.0: dazu Lehmgrube und Töpferei (Level 21) – Stein hat damit 5 Gebäude
  { id: 'stein', name: 'Stein', item: 'felsbrocken', color: TAB_COLORS.stein, buildings: ['steinbruch', 'steinmetz', 'kraeutermuehle', 'lehmgrube', 'toepferei'] },
  // v0.70.0: dazu die Schleiferei (Level 22), v0.76.0 die Drahtzieherei (Level 24),
  // v0.77.0 die Gießerei (Level 25)
  { id: 'eisen', name: 'Eisen', item: 'eisenerz', color: TAB_COLORS.eisen, buildings: ['schmelzhuette', 'schmiede', 'feinschmiede', 'schlosserei', 'schleiferei', 'drahtzieherei', 'giesserei'] },
  // v0.19.0 (Tobias): Der Reiter heißt „Erde“ – Holz, Stein, Eisen, Erde. Die
  // id bleibt, damit der gemerkte Reiter in den Einstellungen weiter passt.
  // v0.71.0 (Tobias, Chat 42): dazu die Apotheke – sie gehört Heilerin Agnes,
  // der Meisterin der Erde (data/story.js)
  // v0.73.0: dazu die Badestube (Level 23)
  { id: 'kraeuter', name: 'Erde', item: 'ringelblume', color: TAB_COLORS.kraeuter, buildings: ['beet', 'flachsbreche', 'webstube', 'kraeuterstube', 'apotheke', 'badestube'] },
  // v0.26.0: Die Werkzeuge wachsen ab Level 9 weiter (Tobias, Chat 19). Ihre
  // neuen Maschinen verarbeiten Waren aus mehreren Reitern und passen zu keinem
  // Stoff; je Reiter passen höchstens 4 Gebäude aufs Handy – deshalb ein
  // eigener Reiter (Schreibstube, Uhrmacherei). v0.29.0: dazu die Apotheke
  // (Tobias, Chat 21) – die Tränke bekommen später einen eigenen Reiter.
  // v0.60.0: dazu der Instrumentenbau (Level 19). v0.71.0: Die Apotheke
  // zieht in den Bereich „Erde“ (Uhrmacher Kaspar ist der Meister der Werkstatt).
  // v0.76.0: dazu die Meisterwerkstatt (Level 24), v0.77.0 die Buchbinderei (Level 25)
  { id: 'werkstatt', name: 'Werkstatt', item: 'reisszeug', color: TAB_COLORS.werkstatt, buildings: ['schreibstube', 'uhrmacherei', 'instrumentenbau', 'meisterwerkstatt', 'buchbinderei'] },
  // v0.63.0: Bereich „Zauberei“ (Tobias, Chat 34: „Neuer Bereich Zauberei wäre
  // gut, dann können wir den Hexenkessel auch dort hinschieben“) – Zauberkessel
  // und Elixierküche; später auch weitere Maschinen des Magiers
  { id: 'zauberei', name: 'Zauberei', item: 'traumtrank', color: TAB_COLORS.zauberei, buildings: ['zauberkessel', 'elixierkueche'] },
];

// Gebäude, die man oft braucht: stehen immer sichtbar links in der Bauleiste,
// zusammen mit Förderband, Verschieben und Abreißen.
export const BUILD_ALWAYS = ['lagerhaus', 'versandportal'];

// Alle Gebäude, die man bauen kann (Reiter der Reihe nach, dann die immer sichtbaren).
export const BUILD_MENU = [...BUILD_TABS.flatMap((tab) => tab.buildings), ...BUILD_ALWAYS];

// Ein Feld Förderband kostet so viel (v0.7.0).
export const BELT_COST = { holzblock: 1 };
