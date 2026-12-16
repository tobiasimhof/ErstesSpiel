// Waren-Tabelle: Neue Waren sind neue Einträge.
//
// raw:      Rohstoff, wird gekauft und in ein Gebäude eingelegt (nicht aufs Band)
// buyPrice: Kaufpreis beim Händler (ab v0.7.0). Ohne buyPrice gibt es den
//           Rohstoff nicht beim Händler.
// grown:    v0.16.0: wächst im Beet (Flachspflanze) – ein Rohstoff, den man
//           erntet und dann einlegt; kaufen kann man ihn nicht
// level:    Rohstoff: ab diesem Laden-Level beim Händler (v0.9.0)
// price:    fester Wert/Verkaufspreis im Laden
// shape/color: Aussehen auf dem Band und in Listen
// bloom:    v0.47.0 (Tobias, Chat 28): Wuchsform einer Pflanze, damit sich die
//           Kräuter nicht nur in der Farbe unterscheiden – 'stars' (Flachs: Halme
//           mit kleinen Sternblüten), 'disc' (Ringelblume: eine große Blüte),
//           'umbel' (Schafgarbe: flacher Schirm), 'daisies' (Kamille),
//           v0.59.0 'fronds' (Farn: gefiederte Wedel, ohne Blüte)
// grows:    v0.47.0: Samen – welche Pflanze daraus wächst (Bild auf der Samentüte)
//
// Preise nach dem festgelegten Techbaum (docs/SPIEL.md, Abschnitt 7):
// Blöcke bringen knapp mehr als der Rohstoff kostet (+9 %), jedes weitere Teil
// rund 20 % mehr als seine Zutaten. Eisen kostet viermal so viel wie Holz und Stein.
// v0.23.0 (Tobias, Chat 18): alle Preise durch 3, damit die Beträge zum
// Mittelalter passen – ein Holzblock kostet 1 Gold, ein Zirkel 662 statt 1.987.
// Das Gleichgewicht bleibt; Startgold, Fläche und Aufstiege sind mit geteilt.

export const ITEMS = {
  // Rohstoffe
  holzstamm: { name: 'Holzstamm', plural: 'Holzstämme', raw: true, level: 1, buyPrice: 183, color: '#8a5a2b', shape: 'log' },
  felsbrocken: { name: 'Felsbrocken', plural: 'Felsbrocken', raw: true, level: 2, buyPrice: 183, color: '#8d939b', shape: 'rock' },
  eisenerz: { name: 'Eisenerz', plural: 'Eisenerz', raw: true, level: 3, buyPrice: 732, color: '#7a4f43', shape: 'rock', ore: true },
  // Blöcke
  holzblock: { name: 'Holzblock', plural: 'Holzblöcke', price: 1, color: '#cf9a5f', shape: 'block', grain: true },
  steinblock: { name: 'Steinblock', plural: 'Steinblöcke', price: 1, color: '#a7adb5', shape: 'block' },
  eisenbarren: { name: 'Eisenbarren', plural: 'Eisenbarren', price: 4, color: '#8e98a6', shape: 'ingot' },
  // Teile aus den Grundmaschinen
  holzplatte: { name: 'Holzplatte', plural: 'Holzplatten', price: 6, color: '#c79459', shape: 'plate', grain: true },
  holzstab: { name: 'Holzstab', plural: 'Holzstäbe', price: 6, color: '#c48d55', shape: 'rod' },
  steinplatte: { name: 'Steinplatte', plural: 'Steinplatten', price: 6, color: '#c3c8ce', shape: 'plate' },
  steinzahnrad: { name: 'Stein-Zahnrad', plural: 'Stein-Zahnräder', price: 6, color: '#9aa1aa', shape: 'gear' },
  // v0.13.0: Mini-Eisenplatte heißt Eisenblech (Tobias: Namen sollen zu den Zutaten passen)
  eisenblech: { name: 'Eisenblech', plural: 'Eisenbleche', price: 24, color: '#a9b4c2', shape: 'smallplate' },
  // v0.8.0: Eisenstange statt Eisennägel (vorher 5 Barren → 5 Nägel, das gab zu viele Nägel)
  eisenstange: { name: 'Eisenstange', plural: 'Eisenstangen', price: 24, color: '#9fa9b7', shape: 'bar' },
  // v0.10.0: Kombi-Teile aus zwei Zutaten (Techbaum, Teil 2). Wert = Zutaten + 20 %.
  // v0.13.0 (Tobias): Jedes Produkt heißt so, wie es logisch aus seinen
  // Zutaten entsteht, und bleibt klein. Rezepte und Werte sind unverändert;
  // die alten Namen stehen dahinter.
  // Zimmerei
  zahnradwelle: { name: 'Zahnradwelle', plural: 'Zahnradwellen', price: 108, color: '#b98a52', shape: 'shaft' }, // Handkurbel
  raederwerk: { name: 'Räderwerk', plural: 'Räderwerke', price: 108, color: '#9aa1aa', shape: 'gears' }, // Mechanischer Schalter
  verstaerkteholzplatte: { name: 'Verstärkte Holzplatte', plural: 'Verstärkte Holzplatten', price: 216, color: '#c79459', shape: 'reinforced', grain: true },
  // Feinschmiede
  scharnier: { name: 'Scharnier', plural: 'Scharniere', price: 432, color: '#a9b4c2', shape: 'hinge' },
  schluessel: { name: 'Schlüssel', plural: 'Schlüssel', price: 432, color: '#c9a24a', shape: 'key' }, // Eisenfeder
  zirkel: { name: 'Zirkel', plural: 'Zirkel', price: 662, color: '#b5bfcc', shape: 'compass' }, // Kugellager
  // Schlosserei
  gewichtstein: { name: 'Gewichtstein', plural: 'Gewichtsteine', price: 216, color: '#a7adb5', shape: 'weight' }, // Steinkette
  uhrwerk: { name: 'Uhrwerk', plural: 'Uhrwerke', price: 259, color: '#b0844f', shape: 'clockwork' }, // Regler
  vorhaengeschloss: { name: 'Vorhängeschloss', plural: 'Vorhängeschlösser', price: 648, color: '#8e98a6', shape: 'lock' }, // Mini-Schloss

  // v0.16.0: Kräuter-Kapitel, Level 7 „Die Heilstube“ (Tobias, Chat 11).
  // Leinsamen kaufen → im Beet wächst 1 Flachspflanze (30 Minuten) → in der
  // Flachsbreche 50 Flachsfasern → in der Webstube je 5 Fasern 1 Verband.
  // Mittlere Preise (Tobias): Samen 1.000, aus einem Samen 1.500 Gold.
  // Jede Stufe bringt mehr: 1.000 → 50 × 25 = 1.250 → 10 × 150 = 1.500.
  // v0.23.0 durch 3: 320 → 50 × 8 = 400 → 10 × 48 = 480 (Leinsamen 320 statt
  // 333, damit eine Faser ganze 8 Gold kostet und das Verhältnis bleibt).
  leinsamen: { name: 'Leinsamen', plural: 'Leinsamen', raw: true, level: 7, buyPrice: 320, color: '#c9a66b', shape: 'seeds', grows: 'flachspflanze' },
  flachspflanze: { name: 'Flachspflanze', plural: 'Flachspflanzen', raw: true, grown: true, level: 7, color: '#6f9a45', flower: '#5b8ff9', shape: 'plant', bloom: 'stars' },
  flachsfaser: { name: 'Flachsfaser', plural: 'Flachsfasern', price: 8, color: '#e3d3a4', shape: 'fiber' },
  verband: { name: 'Verband', plural: 'Verbände', price: 48, color: '#f4f1e8', shape: 'bandage' },

  // v0.17.0: Level 8 „Der Kräutergarten“ (Tobias, Chat 11): Die Ringelblume
  // wächst im selben Beet und kommt in dieselbe Maschine wie Flachs (Erntebank).
  // Teurer, bringt aber mehr: 1.500 → 50 × 36 = 1.800 → Heilverbände
  // (v0.23.0 durch 3: 500 → 50 × 12 = 600).
  ringelblumensamen: { name: 'Ringelblumensamen', plural: 'Ringelblumensamen', raw: true, level: 8, buyPrice: 500, color: '#e8a33c', shape: 'seeds', grows: 'ringelblume' },
  ringelblume: { name: 'Ringelblume', plural: 'Ringelblumen', raw: true, grown: true, level: 8, color: '#5f8f3a', flower: '#f59f00', shape: 'plant', bloom: 'disc' },
  ringelbluete: { name: 'Ringelblüte', plural: 'Ringelblüten', price: 12, color: '#f08c00', shape: 'petals' },
  // Kräuterstube: Verband (bzw. Fasern) + Kraut. Wert = Zutaten + 20 %.
  heilverband: { name: 'Heilverband', plural: 'Heilverbände', price: 130, color: '#f4f1e8', herb: '#f59f00', shape: 'bandage' },
  kraeuterkompresse: { name: 'Kräuterkompresse', plural: 'Kräuterkompressen', price: 168, color: '#efe3c2', herb: '#f08c00', shape: 'compress' },

  // v0.26.0: Level 9 „Die Schreibstube“ (Tobias, Chat 19): Die Werkzeuge
  // wachsen weiter, während das Kräuter-Kapitel läuft. Holzkohle aus dem
  // Kohlenmeiler (1 Holzstamm → 100 Stück, 100 × 2 = 200 Gold wie 200
  // Holzblöcke); Zeichenbrett und Reißzeug aus der Schreibstube.
  // Wert = Zutaten + 20 %.
  holzkohle: { name: 'Holzkohle', plural: 'Holzkohle', price: 2, color: '#34302d', shape: 'charcoal' },
  zeichenbrett: { name: 'Zeichenbrett', plural: 'Zeichenbretter', price: 355, color: '#efe6cf', shape: 'drawingboard' },
  reisszeug: { name: 'Reißzeug', plural: 'Reißzeuge', price: 818, color: '#6b4428', shape: 'drawingset' },

  // v0.27.0: Level 10 „Das Spital“ (Entwurf v0.25.1, Tobias: „Ja, darfst du“):
  // Schafgarbe, das Wundkraut des Mittelalters – wächst im selben Beet und
  // läuft durch dieselbe Erntebank. Teurer, bringt aber mehr: 660 → 50 × 16 =
  // 800 (+21 %). In der Kräuterstube: Heilverband + 5 Blüten = Wundverband
  // (130 + 80 = 210, +20 % = 252), der Blut stillt.
  schafgarbensamen: { name: 'Schafgarbensamen', plural: 'Schafgarbensamen', raw: true, level: 10, buyPrice: 660, color: '#a9bf7a', shape: 'seeds', grows: 'schafgarbe' },
  schafgarbe: { name: 'Schafgarbe', plural: 'Schafgarben', raw: true, grown: true, level: 10, color: '#5c7f3a', flower: '#f8f5ea', shape: 'plant', bloom: 'umbel' },
  schafgarbenbluete: { name: 'Schafgarbenblüte', plural: 'Schafgarbenblüten', price: 16, color: '#f4efdc', center: '#d8c98a', shape: 'petals' },
  wundverband: { name: 'Wundverband', plural: 'Wundverbände', price: 252, color: '#f4f1e8', herb: '#f59f00', sprig: '#f8f5ea', shape: 'bandage' },

  // v0.28.0: Level 11 „Die Uhrmacherei“ (Entwurf v0.25.1, Tobias, Chat 20):
  // Uhrwerk, Gewichtstein, Schlüssel und Vorhängeschloss werden weiter-
  // verarbeitet, der Zirkel bekommt eine zweite Verwendung. Wert = Zutaten +
  // 20 % (475 → 570, 1.080 → 1.296, 921 → 1.105).
  raederuhr: { name: 'Räderuhr', plural: 'Räderuhren', price: 570, color: '#8a5a2b', shape: 'weightclock' },
  kastenschloss: { name: 'Kastenschloss', plural: 'Kastenschlösser', price: 1296, color: '#9aa3ad', shape: 'boxlock' },
  sternenuhr: { name: 'Sternenuhr', plural: 'Sternenuhren', price: 1105, color: '#2b3f73', shape: 'starclock' },

  // v0.29.0: Level 12 „Die Apotheke“ (Entwurf v0.29.0, Tobias, Chat 21: „Von
  // mir aus kannst du nach meinem Feedback alles so umsetzen“) – Abschluss des
  // Kräuter-Kapitels. Kamille (beruhigt, hilft beim Schlafen) wächst im selben
  // Beet und läuft durch dieselbe Erntebank: 830 → 50 × 20 = 1.000 (+20 %).
  // Apotheke: Kräutermischung (80 + 100 = 180 → 216), Kamillenkissen
  // (80 + 100 = 180 → 216), Heilpäckchen (252 + 168 = 420 → 504).
  // Schreibstube: Reißbrett = Zeichenbrett + Reißzeug (355 + 818 = 1.173 → 1.408).
  kamillensamen: { name: 'Kamillensamen', plural: 'Kamillensamen', raw: true, level: 12, buyPrice: 830, color: '#e6cf6a', shape: 'seeds', grows: 'kamille' },
  kamille: { name: 'Kamille', plural: 'Kamillen', raw: true, grown: true, level: 12, color: '#6a9a3c', flower: '#ffffff', center: '#f2b705', shape: 'plant', bloom: 'daisies' },
  kamillenbluete: { name: 'Kamillenblüte', plural: 'Kamillenblüten', price: 20, color: '#ffffff', center: '#f2b705', shape: 'daisies' },
  kraeutermischung: { name: 'Kräutermischung', plural: 'Kräutermischungen', price: 216, color: '#9a6a3c', shape: 'herbmix' },
  kamillenkissen: { name: 'Kamillenkissen', plural: 'Kamillenkissen', price: 216, color: '#e9dcc0', shape: 'pillow' },
  heilpaeckchen: { name: 'Heilpäckchen', plural: 'Heilpäckchen', price: 504, color: '#d6bd8e', shape: 'kit' },
  reissbrett: { name: 'Reißbrett', plural: 'Reißbretter', price: 1408, color: '#efe6cf', shape: 'draftingboard' },

  // v0.31.0: Level 13 „Die Glashütte“ (Entwurf v0.30.3, Tobias, Chat 22: „Ich
  // denke die Preise passen so“) – der Anfang der Tränke. Sand vom Händler
  // brennt im Ofen zu Glas: 1.100 → 100 × 12 = 1.200 (+9 %, wie ein Rohstoff
  // zu Blöcken); teurer als Kamillensamen (830), Glas war im Mittelalter
  // kostbar. In der Schmiede 5 Glas → 1 Fläschchen (60 → 72, +20 %).
  sand: { name: 'Sand', plural: 'Sand', raw: true, level: 13, buyPrice: 1100, color: '#d9c08a', shape: 'sandsack' },
  glas: { name: 'Glas', plural: 'Glas', price: 12, color: '#a8dcd9', shape: 'glass' },
  flaeschchen: { name: 'Fläschchen', plural: 'Fläschchen', price: 72, color: '#bfe6e2', shape: 'vial' },

  // v0.45.0: Level 14 „Die Tinktur“ (Entwurf v0.45.0, Tobias, Chat 27: „Ja,
  // die Rezepte passen so“). Mörser: 1 Steinplatte + 3 Holzstäbe = 24 → 29
  // (+20 %), Schale aus Stein, Stößel aus Holz. Tinktur: 1 Fläschchen + 1
  // Kräutermischung = 288 → 346 (+20 %), die Grundzutat aller Tränke.
  // v0.55.0: Mörser aus 5 statt 3 Holzstäben (Tobias, Chat 31) – Wert 43 statt 29
  moerser: { name: 'Mörser', plural: 'Mörser', price: 43, color: '#a7adb5', shape: 'mortar' },
  tinktur: { name: 'Tinktur', plural: 'Tinkturen', price: 346, color: '#7a4a24', herb: '#5f8f3a', shape: 'tincture' },
  // v0.55.0: Level 15 „Der alte Magier“ – der erste Trank: bauchiges Fläschchen
  // mit lila Trank und Korken. Wert (346 + 5 × 20 + 5 × 2 Holzkohle) × 1,2 = 547.
  // v0.57.0: Level 16 „Die Kräutermühle“ (Entwurf v0.57.0, Tobias, Chat 32: „das
  // passt alles so“). Heilpuder: 5 Ringelblüten in der Kräutermühle gemahlen =
  // 60 → 72 (+20 %), ein Leinensäckchen mit goldgelbem Pulver. Heiltrank: 1 Tinktur
  // + 2 Heilpuder + 5 Holzkohle im Zauberkessel = (346 + 2 × 72 + 5 × 2) × 1,2 = 600,
  // ein Fläschchen mit rotem Trank (dieselbe Form wie der Traumtrank).
  heilpuder: { name: 'Heilpuder', plural: 'Heilpuder', price: 72, color: '#f2b705', herb: '#c2410c', shape: 'powder' },
  heiltrank: { name: 'Heiltrank', plural: 'Heiltränke', price: 600, color: '#c92a2a', glow: '#ff8787', shape: 'potion' },
  // v0.58.0: Level 17 „Die Sternwarte“ (Entwurf v0.58.0, Tobias, Chat 32: „Neue
  // einstellung passen“, „Linse lieber aus 10 Glas“). Linse: 10 Glas im Steinmetz
  // geschliffen = 120 → 144 (+20 %), eine runde, flache Glasscheibe. Kristallsand:
  // 5 Glas gemahlen = 60 → 72, ein Häufchen glitzernder Körner (Zutat des
  // Manatranks auf Level 18). Fernrohr: 2 Linsen + 10 Eisenbleche in der
  // Uhrmacherei = 528 → 634, ein Eisenrohr mit Messingringen und Linse.
  linse: { name: 'Linse', plural: 'Linsen', price: 144, color: '#a8dcd9', shape: 'lens' },
  kristallsand: { name: 'Kristallsand', plural: 'Kristallsand', price: 72, color: '#e3f6f4', glow: '#9fdcf0', shape: 'crystals' },
  fernrohr: { name: 'Fernrohr', plural: 'Fernrohre', price: 634, color: '#5b6169', brass: '#c9a23c', shape: 'telescope' },
  traumtrank: { name: 'Traumtrank', plural: 'Traumtränke', price: 547, color: '#7b4fc9', glow: '#c9a7ff', shape: 'potion' },
  // v0.59.0: Level 18 „Die Zauberei“ (Entwurf v0.59.0, Tobias, Chat 33: „Farn
  // können wir gerne als 5. Pflanze einführen, damit wir auch bei den Pflanzen
  // genug Varität reinbringen können“, „Gerne A“). Farn hat Sporen statt Samen
  // (die Reihe 320 → 500 → 660 → 830 → 1.000); er wächst im selben Beet und läuft
  // durch dieselbe Erntebank: 1.000 → 50 × 24 = 1.200 (+20 %). Er blüht nicht –
  // flower ist das helle Grün der jungen, eingerollten Wedelspitzen.
  // Lebenstrank: 1 Heiltrank + 5 Farnwedel + 5 Holzkohle = (600 + 120 + 10) × 1,2
  // = 876, grün. Manatrank: 1 Traumtrank + 2 Kristallsand + 5 Holzkohle =
  // (547 + 144 + 10) × 1,2 = 841, blau. Beide in der Form des Traumtranks.
  farnsporen: { name: 'Farnsporen', plural: 'Farnsporen', raw: true, level: 18, buyPrice: 1000, color: '#a47148', shape: 'seeds', grows: 'farn' },
  farn: { name: 'Farn', plural: 'Farne', raw: true, grown: true, level: 18, color: '#3d7a35', flower: '#9fcf5a', shape: 'plant', bloom: 'fronds' },
  farnwedel: { name: 'Farnwedel', plural: 'Farnwedel', price: 24, color: '#4f9a3c', shape: 'frond' },
  lebenstrank: { name: 'Lebenstrank', plural: 'Lebenstränke', price: 876, color: '#2b9a48', glow: '#8ce99a', shape: 'potion' },
  manatrank: { name: 'Manatrank', plural: 'Manatränke', price: 841, color: '#1c6fd1', glow: '#74c0fc', shape: 'potion' },
  // v0.60.0: Level 19 „Die Landvermessung“ (Entwurf v0.60.0, 2. Fassung, Tobias,
  // Chat 33). Wert = Zutaten × 1,2:
  // Astrolabium: 1 Sternenuhr + 1 Fernrohr = 1.739 → 2.087 – runde Messingscheibe
  // mit Sternennetz und Zeiger. Messtisch: 1 Reißbrett + 1 Fernrohr = 2.042 →
  // 2.450 – Zeichenbrett auf drei Beinen mit Fernrohr. Lupe: 1 Linse + 5
  // Eisenstangen = 264 → 317. Heilertasche: 1 Heilpäckchen + 2 Mörser = 590 →
  // 708 – Lederumhängetasche. Schatztruhe: 1 Kastenschloss + 5 Verstärkte
  // Holzplatten = 2.376 → 2.851. Laterne: 5 Eisenbleche + 5 Glas = 180 → 216.
  astrolabium: { name: 'Astrolabium', plural: 'Astrolabien', price: 2087, color: '#c9a23c', star: '#2b3f73', shape: 'astrolabe' },
  messtisch: { name: 'Messtisch', plural: 'Messtische', price: 2450, color: '#efe6cf', wood: '#8a5a2b', shape: 'surveytable' },
  lupe: { name: 'Lupe', plural: 'Lupen', price: 317, color: '#a8dcd9', handle: '#5b6169', shape: 'magnifier' },
  heilertasche: { name: 'Heilertasche', plural: 'Heilertaschen', price: 708, color: '#8a5a2b', shape: 'healerbag' },
  schatztruhe: { name: 'Schatztruhe', plural: 'Schatztruhen', price: 2851, color: '#8a5a2b', metal: '#9aa3ad', shape: 'chest' },
  laterne: { name: 'Laterne', plural: 'Laternen', price: 216, color: '#5b6169', glow: '#ffd27a', shape: 'lantern' },
  // v0.63.0: Level 20 „Der Zauberturm“ (Entwurf v0.61.1, Tobias, Chat 34: „Neue
  // Maschinen passen“). Wert = Zutaten × 1,2:
  // Standuhr: 1 Räderuhr + 3 Verstärkte Holzplatten = 1.218 → 1.462 – hohes
  // Holzgehäuse mit Zifferblatt und Pendel. Spieluhr: 1 Uhrwerk + 5 Holzplatten
  // = 289 → 347 – Holzkästchen mit Kurbel. Gute-Nacht-Korb: 1 Kamillenkissen +
  // 1 Traumtrank = 763 → 916. Trank der Jugend: 1 Lebenstrank + 1 Manatrank =
  // 1.717 → 2.060 – goldener Trank. Reiseapotheke: 1 Heilertasche + 1
  // Lebenstrank = 1.584 → 1.901 – Holzkasten mit rotem Kreuz. Tinte: 1
  // Fläschchen + 10 Holzkohle = 92 → 110. Landkarte: 1 Messtisch + 2 Tinte =
  // 2.670 → 3.204 – gerollte Karte mit Siegel.
  standuhr: { name: 'Standuhr', plural: 'Standuhren', price: 1462, color: '#7a4a26', face: '#f3e6c4', shape: 'grandclock' },
  spieluhr: { name: 'Spieluhr', plural: 'Spieluhren', price: 347, color: '#b07a45', shape: 'musicbox' },
  gutenachtkorb: { name: 'Gute-Nacht-Korb', plural: 'Gute-Nacht-Körbe', price: 916, color: '#c49a5a', shape: 'basket' },
  jugendtrank: { name: 'Trank der Jugend', plural: 'Tränke der Jugend', price: 2060, color: '#e0a92e', glow: '#ffe9a3', shape: 'potion' },
  reiseapotheke: { name: 'Reiseapotheke', plural: 'Reiseapotheken', price: 1901, color: '#efe6cf', wood: '#8a5a2b', shape: 'medicinechest' },
  tinte: { name: 'Tinte', plural: 'Tinte', price: 110, color: '#1f2a44', shape: 'inkpot' },
  landkarte: { name: 'Landkarte', plural: 'Landkarten', price: 3204, color: '#efe0b8', seal: '#b3362b', shape: 'map' },

  // v0.68.0: Level 21 „Die Töpferei“ (Entwurf v0.67.2, Tobias, Chat 38: „Die
  // Namen gefallen mir“, „Preise finde ich auch gut“; Level 21 bleibt flach,
  // Stufe 1–3). Tonerde kostet so viel wie Eisenerz (Tobias: „Ton könnte
  // genauso teuer wie Eisen sein“): 732 → in der Lehmgrube 200 Tonklumpen à 4
  // = 800, im Ofen 100 Ziegel à 8 = 800 (+9 %, wie Rohstoff zu Blöcken).
  // Wert = Zutaten × 1,2: Tontopf 5 Tonklumpen = 20 → 24; Kachel 5 Tonklumpen +
  // 2 Glas (Glasur) = 44 → 53; Öllampe 1 Tontopf + 5 Flachsfasern (Docht) = 64
  // → 77; Räucherwerk 1 Tontopf + 1 Kräutermischung = 240 → 288.
  tonerde: { name: 'Tonerde', plural: 'Tonerde', raw: true, level: 21, buyPrice: 732, color: '#9c5a3c', shape: 'clayheap' },
  tonklumpen: { name: 'Tonklumpen', plural: 'Tonklumpen', price: 4, color: '#a8613f', shape: 'claylump' },
  ziegel: { name: 'Ziegel', plural: 'Ziegel', price: 8, color: '#b4492f', shape: 'brick' },
  tontopf: { name: 'Tontopf', plural: 'Tontöpfe', price: 24, color: '#c0703f', shape: 'pot' },
  kachel: { name: 'Kachel', plural: 'Kacheln', price: 53, color: '#2f7f8c', clay: '#c0703f', shape: 'tile' },
  oellampe: { name: 'Öllampe', plural: 'Öllampen', price: 77, color: '#c0703f', glow: '#ffb347', shape: 'oillamp' },
  raeucherwerk: { name: 'Räucherwerk', plural: 'Räucherwerk', price: 288, color: '#a85a35', herb: '#7a8f4a', shape: 'incense' },

  // v0.70.0: Level 22 „Die Schleiferei“ (Entwurf v0.69.1, Tobias, Chat 41:
  // „Schleiferei passt“; Stahl, Stufe 1–4). Stahlerz kostet dreimal so viel wie
  // Eisenerz (Tobias, Chat 38: „Stahl deutlich teurer, um dem Gold entgegen zu
  // wirken“): 2.200 → in der Schmelzhütte 200 Stahlbarren à 12 = 2.400 (+9 %).
  // Wert = Zutaten × 1,2: Stahldraht und Klinge je 5 Stahlbarren = 60 → 72;
  // Messer 1 Klinge + 2 Holzstäbe = 84 → 101; Hobel 1 Klinge + 2 Holzplatten =
  // 84 → 101; Nähnadeln 1 Stahldraht → 5 Stück: 72 × 1,2 ÷ 5 → 17; Schere
  // 2 Klingen + 1 Scharnier = 576 → 691.
  stahlerz: { name: 'Stahlerz', plural: 'Stahlerz', raw: true, level: 22, buyPrice: 2200, color: '#4b5563', shape: 'rock', ore: '#d8e6f3' },
  stahlbarren: { name: 'Stahlbarren', plural: 'Stahlbarren', price: 12, color: '#bcc9d8', shape: 'ingot' },
  stahldraht: { name: 'Stahldraht', plural: 'Stahldraht', price: 72, color: '#b3c0cf', shape: 'wirecoil' },
  klinge: { name: 'Klinge', plural: 'Klingen', price: 72, color: '#d3dce6', shape: 'blade' },
  messer: { name: 'Messer', plural: 'Messer', price: 101, color: '#d3dce6', wood: '#8a5a2b', shape: 'knife' },
  naehnadeln: { name: 'Nähnadeln', plural: 'Nähnadeln', price: 17, color: '#d3dce6', paper: '#e8dcc0', shape: 'needles' },
  schere: { name: 'Schere', plural: 'Scheren', price: 691, color: '#d3dce6', shape: 'scissors' },
  hobel: { name: 'Hobel', plural: 'Hobel', price: 101, color: '#b07a45', blade: '#d3dce6', shape: 'plane' },

  // v0.73.0: Level 23 „Das Badehaus“ (Entwurf v0.72.1, Tobias, Chat 43:
  // „gerne die längeren“, „passt so“; Stufe 2–5). Längere Straßen aus Waren,
  // die es schon gibt (Tobias, Chat 42): die Salbe aus Heilpuder statt direkt
  // aus Ringelblüten, das Nähzeug mit Zwirn aus der Webstube.
  // Wert = Zutaten × 1,2: Zwirn 5 Flachsfasern = 40 → 48; Salbe 1 Tontopf +
  // 1 Heilpuder = 96 → 115; Nähzeug 5 Nähnadeln + 2 Zwirn = 181 → 217;
  // Rasierzeug 1 Messer + 1 Salbe = 216 → 259; Werkzeugkiste 1 Hobel +
  // 1 Messer = 202 → 242; Badertasche 1 Schere + 1 Nähzeug = 908 → 1.090.
  zwirn: { name: 'Zwirn', plural: 'Zwirn', price: 48, color: '#efe6d2', wood: '#a0703f', shape: 'spool' },
  salbe: { name: 'Salbe', plural: 'Salben', price: 115, color: '#f2b13a', clay: '#c0703f', shape: 'salve' },
  naehzeug: { name: 'Nähzeug', plural: 'Nähzeug', price: 217, color: '#d9cba6', thread: '#efe6d2', shape: 'sewingkit' },
  rasierzeug: { name: 'Rasierzeug', plural: 'Rasierzeug', price: 259, color: '#d3dce6', wood: '#8a5a2b', clay: '#c0703f', shape: 'razor' },
  werkzeugkiste: { name: 'Werkzeugkiste', plural: 'Werkzeugkisten', price: 242, color: '#b07a45', blade: '#d3dce6', shape: 'toolbox' },
  badertasche: { name: 'Badertasche', plural: 'Badertaschen', price: 1090, color: '#7a4a2a', metal: '#c9a23c', shape: 'barberbag' },

  // v0.76.0: Level 24 „Die Drahtzieherei“ (Entwurf v0.75.2, Leitlinie
  // „Hauptstraße“, Tobias, Chat 45: „Die neuen Level gefallen mir deutlich
  // besser“; Stufe 3–6). Stahl und Ton hängen an den alten Grundteilen:
  // Wert = Zutaten × 1,2: Federwerk 10 Stahldraht + 5 Eisenbleche = 840 →
  // 1.008; Kette 10 Stahldraht + 5 Eisenstangen = 840 → 1.008; Schmelztiegel
  // 10 Tontöpfe + 5 Steinplatten = 270 → 324; Taschenuhr 1 Uhrwerk +
  // 1 Federwerk = 1.267 → 1.520; Halsuhr 1 Taschenuhr + 1 Kette = 2.528 → 3.034.
  federwerk: { name: 'Federwerk', plural: 'Federwerke', price: 1008, color: '#b3c0cf', metal: '#a9b4c2', shape: 'springbox' },
  kette: { name: 'Kette', plural: 'Ketten', price: 1008, color: '#9fa9b7', shape: 'chain' },
  schmelztiegel: { name: 'Schmelztiegel', plural: 'Schmelztiegel', price: 324, color: '#8f8a84', clay: '#c0703f', shape: 'crucible' },
  taschenuhr: { name: 'Taschenuhr', plural: 'Taschenuhren', price: 1520, color: '#c9a23c', face: '#f3ecd8', shape: 'pocketwatch' },
  halsuhr: { name: 'Halsuhr', plural: 'Halsuhren', price: 3034, color: '#c9a23c', face: '#f3ecd8', metal: '#9fa9b7', shape: 'neckwatch' },

  // v0.77.0: Level 25 „Das Stadtrecht“ (Entwurf v0.76.1, Tobias, Chat 46: „Ja,
  // passt alles so“; Stufe 2–9). Papier aus Flachs, Bücher wie ein Kombi-Teil
  // (10 + 5), dann neue Waren aus 1 + 1; Kette, Schmelztiegel, Räderuhr und
  // Landkarte bekommen neue Abnehmer. Wert = Zutaten × 1,2: Papier 5
  // Flachsfasern = 40 → 48 für 10 Bogen → 5; Buch 10 Papier + 5 Holzplatten =
  // 80 → 96; Ratsglocke 1 Schmelztiegel + 1 Kette = 1.332 → 1.598; Kettenbuch
  // 1 Buch + 1 Kette = 1.104 → 1.325; Rathausuhr 1 Ratsglocke + 1 Räderuhr =
  // 2.168 → 2.602; Stadtchronik 1 Landkarte + 1 Kettenbuch = 4.529 → 5.435.
  papier: { name: 'Papier', plural: 'Papier', price: 5, color: '#f2ead3', shape: 'paper' },
  buch: { name: 'Buch', plural: 'Bücher', price: 96, color: '#8a5a2b', page: '#f2ead3', shape: 'book' },
  ratsglocke: { name: 'Ratsglocke', plural: 'Ratsglocken', price: 1598, color: '#c08a3e', metal: '#9fa9b7', shape: 'bell' },
  kettenbuch: { name: 'Kettenbuch', plural: 'Kettenbücher', price: 1325, color: '#7a3b2a', page: '#f2ead3', metal: '#9fa9b7', shape: 'chainbook' },
  rathausuhr: { name: 'Rathausuhr', plural: 'Rathausuhren', price: 2602, color: '#8a5a2b', face: '#f3ecd8', metal: '#c08a3e', shape: 'towerclock' },
  stadtchronik: { name: 'Stadtchronik', plural: 'Stadtchroniken', price: 5435, color: '#5a2f22', page: '#efe0b8', metal: '#c9a23c', seal: '#b3362b', shape: 'chronicle' },
};
