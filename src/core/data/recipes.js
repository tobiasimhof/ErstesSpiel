// Rezepte der Werkstätten: Neue Rezepte sind neue Einträge.
//
// building: in welcher Werkstatt es läuft
// label:    Name der Einstellung im Infofenster
// inputs:   benötigte Waren je Durchgang
// output/amount: was herauskommt
// time:     Sekunden je Durchgang
// Festgelegter Techbaum (docs/SPIEL.md, Abschnitt 7). Mengen und Zeiten sind Platzhalter.

export const RECIPES = {
  holzplatte: { building: 'saegewerk', label: 'Platten', inputs: { holzblock: 5 }, output: 'holzplatte', amount: 1, time: 5 },
  holzstab: { building: 'saegewerk', label: 'Stäbe', inputs: { holzblock: 5 }, output: 'holzstab', amount: 1, time: 5 },
  steinplatte: { building: 'steinmetz', label: 'Platten', inputs: { steinblock: 5 }, output: 'steinplatte', amount: 1, time: 5 },
  steinzahnrad: { building: 'steinmetz', label: 'Zahnräder', inputs: { steinblock: 5 }, output: 'steinzahnrad', amount: 1, time: 5 },
  eisenblech: { building: 'schmiede', label: 'Bleche', inputs: { eisenbarren: 5 }, output: 'eisenblech', amount: 1, time: 5 },
  // v0.8.0: Eisenstange statt Eisennägel – wie alle Grundmaschinen 5 : 1 (Tobias).
  eisenstange: { building: 'schmiede', label: 'Stangen', inputs: { eisenbarren: 5 }, output: 'eisenstange', amount: 1, time: 5 },

  // v0.10.0: Techbaum, Teil 2 (Tobias): 3 Maschinen mit je 2 Eingängen und
  // 3 Einstellungen. Jedes Produkt hat ein eigenes Rezept; aus Grundteilen
  // meist 10 + 5 Stück, damit alle Rohstoffe etwa gleich viel gebraucht werden.
  // Die erste Zutat ist die Hauptzutat.
  // v0.13.0: neue Namen, die zu den Zutaten passen – Mengen und Zeiten wie bisher.
  // Zimmerei: Zahnräder auf einer Holzachse; viele ineinandergreifende Räder; Holz mit Eisen
  zahnradwelle: { building: 'zimmerei', label: 'Wellen', inputs: { holzstab: 10, steinzahnrad: 5 }, output: 'zahnradwelle', amount: 1, time: 20 },
  raederwerk: { building: 'zimmerei', label: 'Räderwerke', inputs: { steinzahnrad: 10, holzstab: 5 }, output: 'raederwerk', amount: 1, time: 20 },
  verstaerkteholzplatte: { building: 'zimmerei', label: 'Verst. Platten', inputs: { holzplatte: 10, eisenstange: 5 }, output: 'verstaerkteholzplatte', amount: 1, time: 20 },
  // Feinschmiede: zwei Bleche und ein Stift; Schaft aus der Stange, Bart aus dem Blech; zwei Schenkel am Gelenk
  scharnier: { building: 'feinschmiede', label: 'Scharniere', inputs: { eisenblech: 10, eisenstange: 5 }, output: 'scharnier', amount: 1, time: 20 },
  schluessel: { building: 'feinschmiede', label: 'Schlüssel', inputs: { eisenstange: 10, eisenblech: 5 }, output: 'schluessel', amount: 1, time: 20 },
  zirkel: { building: 'feinschmiede', label: 'Zirkel', inputs: { scharnier: 1, eisenstange: 5 }, output: 'zirkel', amount: 1, time: 30 },
  // Schlosserei: Stein mit Eisenhaken; Wellen und Räder; Bügel am Gelenk und Schließwerk
  gewichtstein: { building: 'schlosserei', label: 'Gewichte', inputs: { steinplatte: 10, eisenstange: 5 }, output: 'gewichtstein', amount: 1, time: 20 },
  uhrwerk: { building: 'schlosserei', label: 'Uhrwerke', inputs: { zahnradwelle: 1, raederwerk: 1 }, output: 'uhrwerk', amount: 1, time: 30 },
  vorhaengeschloss: { building: 'schlosserei', label: 'Schlösser', inputs: { scharnier: 1, raederwerk: 1 }, output: 'vorhaengeschloss', amount: 1, time: 30 },

  // v0.16.0: Webstube (Level 7) – aus Flachsfasern werden Verbände (Leinenbinden).
  // Vorerst nur diese eine Einstellung (Tobias); mehr kommt mit Level 8.
  verband: { building: 'webstube', label: 'Verbände', inputs: { flachsfaser: 5 }, output: 'verband', amount: 1, time: 10 },

  // v0.17.0: Kräuterstube (Level 8) – die erste Maschine des Kräuter-Kapitels
  // mit zwei Eingängen (Tobias: Faser bzw. Verband + Kraut). Der Verband kommt
  // auf Wunden, die Kompresse auf Prellungen und Schwellungen.
  heilverband: { building: 'kraeuterstube', label: 'Heilverbände', inputs: { verband: 1, ringelbluete: 5 }, output: 'heilverband', amount: 1, time: 20 },
  kraeuterkompresse: { building: 'kraeuterstube', label: 'Kompressen', inputs: { flachsfaser: 10, ringelbluete: 5 }, output: 'kraeuterkompresse', amount: 1, time: 20 },
  // v0.27.0: Level 10 „Das Spital“ – Heilverband mit Schafgarbe, die Blut stillt
  wundverband: { building: 'kraeuterstube', label: 'Wundverbände', inputs: { heilverband: 1, schafgarbenbluete: 5 }, output: 'wundverband', amount: 1, time: 20, level: 10 },

  // v0.26.0: Schreibstube (Level 9, Tobias: „Fasern und die Verstärkte
  // Holzplatte zu etwas, worauf man zeichnen kann“, den Zirkel „für die
  // Wissenschaft“). Zeichenbrett: Holzplatte mit Leinen bespannt; Reißzeug:
  // Zirkel und Zeichenkohle im Etui.
  zeichenbrett: { building: 'schreibstube', label: 'Zeichenbretter', inputs: { verstaerkteholzplatte: 1, flachsfaser: 10 }, output: 'zeichenbrett', amount: 1, time: 20 },
  reisszeug: { building: 'schreibstube', label: 'Reißzeuge', inputs: { zirkel: 1, holzkohle: 10 }, output: 'reisszeug', amount: 1, time: 30 },

  // v0.28.0: Uhrmacherei (Level 11). Räderuhr: Uhrwerk mit Gewichtsantrieb;
  // Kastenschloss: Vorhängeschloss mit passendem Schlüssel (Tobias' Idee);
  // Sternenuhr: Uhrwerk mit Zirkel, zeigt Sonne, Mond und Sterne. Tobias:
  // „etwas mit der Zeit skalieren, weil man mit diesen Produkten auch gutes
  // Geld verdienen kann. Evtl. die Zeit auf 1 min. pro Stück“ – je 60 s.
  raederuhr: { building: 'uhrmacherei', label: 'Räderuhren', inputs: { uhrwerk: 1, gewichtstein: 1 }, output: 'raederuhr', amount: 1, time: 60 },
  kastenschloss: { building: 'uhrmacherei', label: 'Kastenschlösser', inputs: { vorhaengeschloss: 1, schluessel: 1 }, output: 'kastenschloss', amount: 1, time: 60 },
  sternenuhr: { building: 'uhrmacherei', label: 'Sternenuhren', inputs: { uhrwerk: 1, zirkel: 1 }, output: 'sternenuhr', amount: 1, time: 60 },

  // v0.29.0: Level 12 „Die Apotheke“ (Tobias, Chat 21). Kräutermischung aus
  // Schafgarbe und Kamille – die Grundlage für die Tränke (ab Level 13);
  // Kamillenkissen zum Schlafen fürs Spital; Heilpäckchen aus Wundverband und
  // Kompresse für Wege übers Land.
  kraeutermischung: { building: 'apotheke', label: 'Kräutermischungen', inputs: { schafgarbenbluete: 5, kamillenbluete: 5 }, output: 'kraeutermischung', amount: 1, time: 20 },
  kamillenkissen: { building: 'apotheke', label: 'Kamillenkissen', inputs: { flachsfaser: 10, kamillenbluete: 5 }, output: 'kamillenkissen', amount: 1, time: 20 },
  heilpaeckchen: { building: 'apotheke', label: 'Heilpäckchen', inputs: { wundverband: 1, kraeuterkompresse: 1 }, output: 'heilpaeckchen', amount: 1, time: 30 },
  // Schreibstube, 3. Einstellung ab Level 12: das fertige Arbeitsbrett des
  // Baumeisters. Tobias' Regel für teure Waren (Chat 20: „etwas mit der Zeit
  // skalieren“) – 60 s wie die Uhrmacherei; Tobias (Chat 21): „Das mit dem
  // Reißbrett können wir gerne erstmal versuchen um zu sehen, wie es wirkt.“
  reissbrett: { building: 'schreibstube', label: 'Reißbretter', inputs: { zeichenbrett: 1, reisszeug: 1 }, output: 'reissbrett', amount: 1, time: 60, level: 12 },

  // v0.31.0: Level 13 „Die Glashütte“ – die Schmiede bläst aus 5 Glas ein
  // Fläschchen, das Gefäß für alle späteren Tränke (Tobias, Chat 22). Zeit
  // 30 s: „ich würde gerne die Zeit für die Fläschen von 10s auf 30s erhöhen“.
  // v0.45.0: Level 14 „Die Tinktur“ – die Zimmerei macht Mörser (Schale aus
  // Stein, Stößel aus Holz; Tobias: kein Verhältnis 1 : 1), die Apotheke füllt
  // Kräutermischung in Fläschchen zur Tinktur, der Grundzutat aller Tränke.
  // v0.55.0: 5 statt 3 Holzstäbe (Tobias, Chat 31: „den Mörser auch nochmal auf
  // 5 Stäbe umstellen, damit wir irgendwo dieses Gleichgewicht behalten“)
  moerser: { building: 'zimmerei', label: 'Mörser', inputs: { steinplatte: 1, holzstab: 5 }, output: 'moerser', amount: 1, time: 10, level: 14 },
  tinktur: { building: 'apotheke', label: 'Tinkturen', inputs: { flaeschchen: 1, kraeutermischung: 1 }, output: 'tinktur', amount: 1, time: 30, level: 14 },
  flaeschchen: { building: 'schmiede', label: 'Fläschchen', inputs: { glas: 5 }, output: 'flaeschchen', amount: 1, time: 30, level: 13 },
  // v0.55.0: Level 15 „Der alte Magier“ – der Zauberkessel braut aus Tinktur und
  // Kamillenblüten den Traumtrank (Tobias, Chat 31: „1 Trinktur und 5 Blüten“).
  // fuel: so viel Holzkohle verbrennt das Feuer je Trank (Feuerfach des Kessels,
  // von Hand nachgelegt – Feuer A, Chat 27).
  // v0.57.0: Level 16 „Die Kräutermühle“ – die Mühle mahlt Ringelblüten zu
  // Heilpuder, der Kessel braut daraus mit Tinktur den Heiltrank (Tobias, Chat 32:
  // „das passt alles so“; 2 Heilpuder je Trank, kein Verhältnis 1 : 1).
  heilpuder: { building: 'kraeutermuehle', label: 'Heilpuder', inputs: { ringelbluete: 5 }, output: 'heilpuder', amount: 1, time: 15 },
  heiltrank: { building: 'zauberkessel', label: 'Heiltränke', inputs: { tinktur: 1, heilpuder: 2 }, fuel: 5, output: 'heiltrank', amount: 1, time: 60, level: 16 },
  // v0.58.0: Level 17 „Die Sternwarte“ – der Steinmetz schleift Linsen und
  // mahlt Kristallsand aus Glas, die Uhrmacherei baut Fernrohre (Tobias, Chat 32).
  // Damit haben Steinmetz und Uhrmacherei je 4 Einstellungen – mehr bekommt
  // keine Maschine (Tobias, Chat 32).
  linse: { building: 'steinmetz', label: 'Linsen', inputs: { glas: 10 }, output: 'linse', amount: 1, time: 30, level: 17 },
  kristallsand: { building: 'steinmetz', label: 'Kristallsand', inputs: { glas: 5 }, output: 'kristallsand', amount: 1, time: 10, level: 17 },
  fernrohr: { building: 'uhrmacherei', label: 'Fernrohre', inputs: { linse: 2, eisenblech: 10 }, output: 'fernrohr', amount: 1, time: 60, level: 17 },
  // v0.59.0: Level 18 „Die Zauberei“ – der Zauberkessel braut die zwei stärksten
  // Tränke (Tobias, Chat 33: „Gerne A“): Lebenstrank aus Heiltrank und Farnwedeln,
  // Manatrank aus Traumtrank und Kristallsand, je 90 s. Damit hat der Kessel
  // 4 Einstellungen und ist voll (Tobias, Chat 32).
  lebenstrank: { building: 'zauberkessel', label: 'Lebenstränke', inputs: { heiltrank: 1, farnwedel: 5 }, fuel: 5, output: 'lebenstrank', amount: 1, time: 90, level: 18 },
  manatrank: { building: 'zauberkessel', label: 'Manatränke', inputs: { traumtrank: 1, kristallsand: 2 }, fuel: 5, output: 'manatrank', amount: 1, time: 90, level: 18 },
  // v0.60.0: Level 19 „Die Landvermessung“ (Tobias, Chat 33: „alles mit allem
  // mischen“, „Die neuen Produkte passen“) – sechs neue Produkte in drei Arten:
  // Endprodukte verbinden (Astrolabium, Messtisch, Heilertasche), Endprodukt +
  // Zwischenprodukt (Schatztruhe), nur Zwischenprodukte (Laterne, Lupe – dafür
  // baut man neue Fertigungsstätten).
  astrolabium: { building: 'instrumentenbau', label: 'Astrolabien', inputs: { sternenuhr: 1, fernrohr: 1 }, output: 'astrolabium', amount: 1, time: 90 },
  messtisch: { building: 'instrumentenbau', label: 'Messtische', inputs: { reissbrett: 1, fernrohr: 1 }, output: 'messtisch', amount: 1, time: 90 },
  lupe: { building: 'instrumentenbau', label: 'Lupen', inputs: { linse: 1, eisenstange: 5 }, output: 'lupe', amount: 1, time: 30 },
  heilertasche: { building: 'kraeuterstube', label: 'Heilertaschen', inputs: { heilpaeckchen: 1, moerser: 2 }, output: 'heilertasche', amount: 1, time: 30, level: 19 },
  schatztruhe: { building: 'schlosserei', label: 'Schatztruhen', inputs: { kastenschloss: 1, verstaerkteholzplatte: 5 }, output: 'schatztruhe', amount: 1, time: 60, level: 19 },
  laterne: { building: 'feinschmiede', label: 'Laternen', inputs: { eisenblech: 5, glas: 5 }, output: 'laterne', amount: 1, time: 20, level: 19 },
  // v0.63.0: Level 20 „Der Zauberturm“ (Entwurf v0.61.1, Tobias, Chat 34) –
  // sieben neue Produkte: Endprodukte verlängert (Standuhr, Landkarte), das
  // Uhrwerk weiterverarbeitet (Spieluhr, Tobias' Hinweis), zwei Endprodukte
  // verbunden (Trank der Jugend, Gute-Nacht-Korb, Reiseapotheke), ein neues
  // Zwischenprodukt (Tinte).
  standuhr: { building: 'kunstschreinerei', label: 'Standuhren', inputs: { raederuhr: 1, verstaerkteholzplatte: 3 }, output: 'standuhr', amount: 1, time: 90 },
  spieluhr: { building: 'kunstschreinerei', label: 'Spieluhren', inputs: { uhrwerk: 1, holzplatte: 5 }, output: 'spieluhr', amount: 1, time: 45 },
  jugendtrank: { building: 'elixierkueche', label: 'Tränke der Jugend', inputs: { lebenstrank: 1, manatrank: 1 }, output: 'jugendtrank', amount: 1, time: 90 },
  gutenachtkorb: { building: 'elixierkueche', label: 'Gute-Nacht-Körbe', inputs: { kamillenkissen: 1, traumtrank: 1 }, output: 'gutenachtkorb', amount: 1, time: 60 },
  reiseapotheke: { building: 'elixierkueche', label: 'Reiseapotheken', inputs: { heilertasche: 1, lebenstrank: 1 }, output: 'reiseapotheke', amount: 1, time: 60 },
  tinte: { building: 'schreibstube', label: 'Tinte', inputs: { flaeschchen: 1, holzkohle: 10 }, output: 'tinte', amount: 1, time: 20, level: 20 },
  landkarte: { building: 'instrumentenbau', label: 'Landkarten', inputs: { messtisch: 1, tinte: 2 }, output: 'landkarte', amount: 1, time: 90, level: 20 },
  traumtrank: { building: 'zauberkessel', label: 'Traumtränke', inputs: { tinktur: 1, kamillenbluete: 5 }, fuel: 5, output: 'traumtrank', amount: 1, time: 60, level: 15 },
  // v0.68.0: Level 21 „Die Töpferei“ (Entwurf v0.67.2/v0.68.0, Tobias, Chat 38)
  // – flach, Stufe 2–3: Tontopf und Kachel aus Tonklumpen (die Kachel mit Glas
  // als Glasur), die Öllampe aus Tontopf und Flachsfasern (der Docht). Die 4.
  // Einstellung der Töpferei bleibt frei. Räucherwerk in der Elixierküche
  // (damit voll): Tontopf + Kräutermischung, eine Räucherschale für Ambrosius.
  // v0.76.0: Weg A der Leitlinie „Hauptstraße“ (Tobias, Chat 45: „Weg A klingt
  // gut“; Chat 46: „wir können das gerne ab sofort machen“) – Tontopf,
  // Stahldraht und Klinge sind Grundteile wie Platten und Bleche: 5 s statt
  // 10, 20 und 30 s, für alle sofort.
  tontopf: { building: 'toepferei', label: 'Töpfe', inputs: { tonklumpen: 5 }, output: 'tontopf', amount: 1, time: 5 },
  kachel: { building: 'toepferei', label: 'Kacheln', inputs: { tonklumpen: 5, glas: 2 }, output: 'kachel', amount: 1, time: 20 },
  oellampe: { building: 'toepferei', label: 'Öllampen', inputs: { tontopf: 1, flachsfaser: 5 }, output: 'oellampe', amount: 1, time: 20 },
  raeucherwerk: { building: 'elixierkueche', label: 'Räucherwerk', inputs: { tontopf: 1, kraeutermischung: 1 }, output: 'raeucherwerk', amount: 1, time: 30, level: 21 },

  // v0.70.0: Level 22 „Die Schleiferei“ (Entwurf v0.69.1). Stahl ist härter als
  // Eisen – die Rezepte brauchten länger als Bleche und Stangen (5 s).
  // v0.76.0: Weg A – Stahldraht und Klinge in 5 s wie Bleche und Stangen.
  // Schmiede (alt, 4. Einstellung): Draht ziehen
  stahldraht: { building: 'schmiede', label: 'Stahldraht', inputs: { stahlbarren: 5 }, output: 'stahldraht', amount: 1, time: 5, level: 22 },
  // Schleiferei (neu): Klinge geschmiedet und am Schleifstein scharf
  // geschliffen; Messer mit Holzgriff; Nadeln aus Draht, die Spitzen
  // geschliffen; Schere aus zwei Klingen mit einem Scharnier als Gelenk
  klinge: { building: 'schleiferei', label: 'Klingen', inputs: { stahlbarren: 5 }, output: 'klinge', amount: 1, time: 5 },
  messer: { building: 'schleiferei', label: 'Messer', inputs: { klinge: 1, holzstab: 2 }, output: 'messer', amount: 1, time: 30 },
  naehnadeln: { building: 'schleiferei', label: 'Nähnadeln', inputs: { stahldraht: 1 }, output: 'naehnadeln', amount: 5, time: 15 },
  schere: { building: 'schleiferei', label: 'Scheren', inputs: { klinge: 2, scharnier: 1 }, output: 'schere', amount: 1, time: 60 },
  // Kunstschreinerei (alt, 3. Einstellung): Hobel – Holzklotz mit Klinge
  hobel: { building: 'kunstschreinerei', label: 'Hobel', inputs: { klinge: 1, holzplatte: 2 }, output: 'hobel', amount: 1, time: 45, level: 22 },

  // v0.73.0: Level 23 „Das Badehaus“ (Entwurf v0.72.1, Tobias, Chat 43:
  // „gerne die längeren“). Jede neue Ware verbindet Waren, die es schon gibt.
  // Webstube (alt, 2. Einstellung): Flachsfasern zu Zwirn gedreht
  zwirn: { building: 'webstube', label: 'Zwirn', inputs: { flachsfaser: 5 }, output: 'zwirn', amount: 1, time: 10, level: 23 },
  // Badestube (neu): Ringelblumensalbe im Tontopf, Rasierzeug (Messer und
  // Salbe), Nähzeug für Wunden (Nadeln und Zwirn), die Tasche des Baders
  // (Schere und Nähzeug)
  salbe: { building: 'badestube', label: 'Salben', inputs: { tontopf: 1, heilpuder: 1 }, output: 'salbe', amount: 1, time: 20 },
  rasierzeug: { building: 'badestube', label: 'Rasierzeug', inputs: { messer: 1, salbe: 1 }, output: 'rasierzeug', amount: 1, time: 45 },
  naehzeug: { building: 'badestube', label: 'Nähzeug', inputs: { naehnadeln: 5, zwirn: 2 }, output: 'naehzeug', amount: 1, time: 30 },
  badertasche: { building: 'badestube', label: 'Badertaschen', inputs: { schere: 1, naehzeug: 1 }, output: 'badertasche', amount: 1, time: 60 },
  // Kunstschreinerei (alt, 4. Einstellung – dann voll): eine Kiste für Hobel
  // und Messer, die Kiste baut die Schreinerei selbst
  werkzeugkiste: { building: 'kunstschreinerei', label: 'Werkzeugkisten', inputs: { hobel: 1, messer: 1 }, output: 'werkzeugkiste', amount: 1, time: 45, level: 23 },

  // v0.76.0: Level 24 „Die Drahtzieherei“ (Entwurf v0.75.2, Leitlinie
  // „Hauptstraße“, Tobias, Chat 45). Kombi-Teile aus 10 + 5 wie Wellen und
  // Scharniere: Stahl und Ton mit den alten Grundteilen, damit die alte Reihe
  // am Zaun mitwächst.
  // Drahtzieherei (neu): Federwerk – Stahldraht zur Feder gewunden, im Federhaus
  // aus Eisenblech; Kette – Glieder aus Stahldraht, an Eisenstangen gebogen
  federwerk: { building: 'drahtzieherei', label: 'Federwerke', inputs: { stahldraht: 10, eisenblech: 5 }, output: 'federwerk', amount: 1, time: 20 },
  kette: { building: 'drahtzieherei', label: 'Ketten', inputs: { stahldraht: 10, eisenstange: 5 }, output: 'kette', amount: 1, time: 20 },
  // Töpferei (alt, 4. Einstellung – dann voll): Schmelztiegel aus Ton, mit
  // Steinmehl gemagert, damit er die Hitze aushält
  schmelztiegel: { building: 'toepferei', label: 'Schmelztiegel', inputs: { tontopf: 10, steinplatte: 5 }, output: 'schmelztiegel', amount: 1, time: 20, level: 24 },
  // Meisterwerkstatt (neu): Taschenuhr – Uhrwerk mit Federwerk statt Gewicht;
  // Halsuhr – Taschenuhr an einer Kette
  taschenuhr: { building: 'meisterwerkstatt', label: 'Taschenuhren', inputs: { uhrwerk: 1, federwerk: 1 }, output: 'taschenuhr', amount: 1, time: 60 },
  halsuhr: { building: 'meisterwerkstatt', label: 'Halsuhren', inputs: { taschenuhr: 1, kette: 1 }, output: 'halsuhr', amount: 1, time: 45 },

  // v0.77.0: Level 25 „Das Stadtrecht“ (Entwurf v0.76.1, Tobias, Chat 46: „Ja,
  // passt alles so“). Papier ist ein schnelles Grundteil aus Flachs (5 Fasern
  // → 10 Bogen, sonst bräuchte es zu viele Beete), das Buch ein Kombi-Teil
  // aus 10 + 5, dann 1 + 1 wie in Level 24.
  // Webstube (alt, 3. Einstellung): Flachsfasern zu Brei geschlagen und
  // geschöpft (Tobias, Chat 45: „Webstuhl … da könnten wir evtl. Papier rein
  // machen und später dann einstellungen für Stoffe“)
  papier: { building: 'webstube', label: 'Papier', inputs: { flachsfaser: 5 }, output: 'papier', amount: 10, time: 10, level: 25 },
  // Buchbinderei (neu): Buch – Papier zwischen zwei Holzdeckeln; Kettenbuch –
  // wertvolle Bücher lagen an der Kette; Stadtchronik – die Karte des Tals
  // in einem Kettenbuch, die erste Ware auf Stufe 9
  buch: { building: 'buchbinderei', label: 'Bücher', inputs: { papier: 10, holzplatte: 5 }, output: 'buch', amount: 1, time: 20 },
  kettenbuch: { building: 'buchbinderei', label: 'Kettenbücher', inputs: { buch: 1, kette: 1 }, output: 'kettenbuch', amount: 1, time: 30 },
  stadtchronik: { building: 'buchbinderei', label: 'Stadtchroniken', inputs: { landkarte: 1, kettenbuch: 1 }, output: 'stadtchronik', amount: 1, time: 90 },
  // Gießerei (neu): Ratsglocke – Tiegelstahl in die Form gegossen, an einer
  // Kette aufgehängt
  ratsglocke: { building: 'giesserei', label: 'Ratsglocken', inputs: { schmelztiegel: 1, kette: 1 }, output: 'ratsglocke', amount: 1, time: 60 },
  // Meisterwerkstatt (alt, 3. Einstellung): Rathausuhr – die Räderuhr mit
  // Gewicht treibt das Uhrwerk, die Ratsglocke schlägt die Stunden
  rathausuhr: { building: 'meisterwerkstatt', label: 'Rathausuhren', inputs: { ratsglocke: 1, raederuhr: 1 }, output: 'rathausuhr', amount: 1, time: 60, level: 25 },
};
