// Laden-Level und Aufträge (v0.13.0, Modell von Tobias).
//
// Der rote Faden: Dein Laden liegt in einem kleinen Ort am Fluss, der wächst.
// Jedes Level ist ein Bauabschnitt des Ortes. Die Bewohner geben Aufträge –
// immer einer nach dem anderen, 2–5 je Level. Wer einen Auftrag abgibt
// (die Waren kommen aus dem Laden-Lager), bekommt Gold (und im Hintergrund
// Erfahrung). Sind alle Aufträge abgegeben, lässt sich das nächste Level
// freischalten (v0.56.0, vorher mit genug Erfahrung); kaufen muss man es mit
// Gold. Danach braucht man Bauteile für die neuen Maschinen.
//
// Was ein Level freischaltet, steht direkt bei den Gebäuden (level in
// data/buildings.js) und bei den Rohstoffen (level in data/items.js).
//
// name:   Bauabschnitt des Ortes (Überschrift des Levels)
// story:  ein, zwei Sätze, was im Ort gerade passiert
// cost:   so viel Gold kostet der Aufstieg auf dieses Level
// gift:   gibt es beim Aufstieg gratis ins Laden-Lager (zu Beginn jedes
//         Levels ein Rohstoff; Level 1: der Holzstamm im Startvorrat)
// quests: Aufträge, die man AUF diesem Level erledigt. Sind alle abgegeben,
//         geht der Aufstieg auf das nächste Level.
//         from: wer bestellt, text: wofür, items: was abgegeben wird.
//         „{name}“ im Text wird zum Namen des Spielers (v0.50.0).
// Mengen sind Platzhalter (Tobias: Man soll für die Stückzahl schon ein wenig
// in die Masse gehen müssen).
// v0.23.0: Aufstiegspreise durch 3 wie alle Preise, auf 10 gerundet
// (vorher 100, 250, 500, 1.000, 2.000, 3.000, 4.000).

export const LEVELS = {
  1: {
    name: 'Die ersten Hütten',
    story: 'Am Fluss entsteht ein kleiner Ort. Die ersten Familien brauchen Hütten – und du hast das Holz.',
    quests: [
      { from: 'Zimmermann Jakob', text: 'Ich baue die erste Hütte am Fluss. Für die Wände brauche ich Holzplatten.', items: { holzplatte: 5 } },
      { from: 'Zimmermann Jakob', text: 'Das Dach ruht auf Holzstäben. Bringst du mir welche?', items: { holzstab: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Willkommen im Ort, {name}! Die Weide braucht einen Zaun, bevor uns die Ziegen davonlaufen.', items: { holzstab: 20, holzplatte: 10 } },
    ],
  },
  2: {
    name: 'Wege und Brunnen',
    story: 'Der Ort wächst. Die Wege versinken im Matsch, und Wasser holt man noch mit Eimern am Fluss.',
    cost: 30,
    gift: { felsbrocken: 1 },
    quests: [
      { from: 'Steinmetzin Berta', text: 'Der Weg zum Fluss wird gepflastert. Dafür brauche ich Steinplatten.', items: { steinplatte: 10 } },
      { from: 'Steinmetzin Berta', text: 'Die Winde für den neuen Brunnen läuft über Zahnräder.', items: { steinzahnrad: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Dorfplatz bekommt einen Brunnen mit einem kleinen Holzdach.', items: { steinplatte: 20, holzstab: 10 } },
    ],
  },
  3: {
    name: 'Die Dorfschmiede',
    story: 'Mit dem Eisen kommt ein Schmied in den Ort. Werkzeug, Beschläge, Pflüge – alle wollen jetzt etwas aus Eisen.',
    cost: 80,
    gift: { eisenerz: 1 },
    quests: [
      { from: 'Schmied Konrad', text: 'Meine Esse brennt! Für Hämmer und Zangen brauche ich Eisenstangen.', items: { eisenstange: 5 } },
      { from: 'Schmied Konrad', text: 'Die Truhen im Rathaus bekommen Beschläge aus Eisenblech.', items: { eisenblech: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Bauern brauchen neue Pflüge – Eisen für die Schar, Holz für den Rahmen.', items: { eisenstange: 10, holzplatte: 10 } },
    ],
  },
  // Ab Level 4 schaltet jedes Level eine Kombi-Maschine frei (v0.10.0). Einen
  // vierten Rohstoff gibt es nicht, deshalb gibt es jeweils 1 Eisenerz.
  4: {
    name: 'Die Mühle am Fluss',
    story: 'Das Korn muss gemahlen werden. Müllerin Grete baut eine Mühle am Fluss – mit Wellen und Räderwerken aus deiner Zimmerei.',
    cost: 170,
    gift: { eisenerz: 1 },
    quests: [
      { from: 'Müllerin Grete', text: 'Das Mühlrad dreht sich schon. Jetzt fehlen die Wellen, die seine Kraft ins Haus tragen.', items: { zahnradwelle: 2 } },
      { from: 'Müllerin Grete', text: 'Für das Mahlwerk brauche ich Räderwerke – viele kleine Räder, die ineinandergreifen.', items: { raederwerk: 4 } },
      { from: 'Müllerin Grete', text: 'Die Mühlentür muss Wind und Wetter aushalten.', items: { verstaerkteholzplatte: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Mühle läuft so gut, dass der Ort eine zweite will. Grete braucht noch einmal alles – in größerer Menge.', items: { raederwerk: 8, zahnradwelle: 4 } },
    ],
  },
  5: {
    name: 'Der Markt',
    story: 'Händler kommen in den Ort, und mit ihnen Marktstände, Kassen und große Pläne.',
    cost: 330,
    gift: { eisenerz: 1 },
    quests: [
      { from: 'Händlerin Marta', text: 'Meine Marktstände bekommen Klappen, die man hochklappen kann.', items: { scharnier: 2 } },
      { from: 'Händlerin Marta', text: 'Jede Kasse auf dem Markt braucht einen Schlüssel.', items: { schluessel: 2 } },
      { from: 'Baumeister Anton', text: 'Ich vermesse den neuen Marktplatz. Ohne Zirkel geht das nicht.', items: { zirkel: 1 } },
      { from: 'Händlerin Marta', text: 'Zum ersten Markttag will jeder Händler einen eigenen Stand mit Kasse.', items: { scharnier: 3, schluessel: 3 } },
    ],
  },
  6: {
    name: 'Das Stadttor',
    story: 'Aus dem Dorf wird eine kleine Stadt. Sie bekommt eine Mauer, ein Tor mit Zugbrücke und einen Torturm mit Uhr.',
    cost: 670,
    gift: { eisenerz: 1 },
    quests: [
      { from: 'Torwächter Ulrich', text: 'Die Zugbrücke hebt sich nur mit Gegengewichten.', items: { gewichtstein: 4 } },
      { from: 'Torwächter Ulrich', text: 'Nachts wird das Tor verschlossen – am besten doppelt.', items: { vorhaengeschloss: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Torturm bekommt eine Uhr, damit das Tor pünktlich schließt.', items: { uhrwerk: 2 } },
      { from: 'Torwächter Ulrich', text: 'Die ganze Stadtmauer bekommt Pforten – jede mit Schloss und Gegengewicht.', items: { vorhaengeschloss: 4, gewichtstein: 4 } },
    ],
  },
  // v0.16.0: Das Kräuter-Kapitel beginnt (Tobias, Chat 11) – wieder einfach,
  // wie Level 1: Flachs → Fasern → Verbände. Weniger Erfahrung als Level 6,
  // weil das Kapitel von vorn anfängt.
  7: {
    name: 'Die Heilstube',
    story:
      'Vor dem neuen Stadttor rasten Reisende, Händler und Wachen – und manche kommen verletzt an. Heilerin Agnes zieht in den Ort und richtet eine Heilstube ein. Was sie braucht, wächst auf dem Feld: Flachs.',
    cost: 1000,
    gift: { leinsamen: 1 },
    quests: [
      { from: 'Heilerin Agnes', text: 'Ich richte am Stadttor eine Heilstube ein. Für den Anfang brauche ich saubere Verbände.', items: { verband: 5 } },
      { from: 'Heilerin Agnes', text: 'Aus Flachsfasern zupfe ich weiche Polster für die Wunden.', items: { flachsfaser: 50 } },
      { from: 'Torwächter Ulrich', text: 'Meine Wachen holen sich beim Üben Schrammen. Die Wachstube soll einen eigenen Vorrat haben.', items: { verband: 15 } },
      { from: 'Bürgermeisterin Hilde', text: 'Zum Markttag kommen viele Reisende. Agnes braucht einen großen Vorrat.', items: { verband: 20, flachsfaser: 50 } },
    ],
  },
  // v0.17.0: Die Ringelblume kommt dazu und die erste Maschine mit zwei
  // Eingängen (Tobias, Chat 11). Teurer, bringt aber mehr.
  8: {
    name: 'Der Kräutergarten',
    story: 'Die Heilstube ist voll. Agnes legt hinter dem Haus einen Kräutergarten an – die Ringelblume heilt Wunden schneller als jeder Verband allein.',
    cost: 1330,
    gift: { ringelblumensamen: 1 },
    quests: [
      { from: 'Heilerin Agnes', text: 'Hinter der Heilstube lege ich einen Kräutergarten an. Bring mir getrocknete Ringelblüten.', items: { ringelbluete: 50 } },
      { from: 'Heilerin Agnes', text: 'Verband und Ringelblüten zusammen ergeben einen Heilverband – damit heilen Wunden schneller.', items: { heilverband: 5 } },
      { from: 'Torwächter Ulrich', text: 'Nach dem Turnier haben meine Wachen Beulen und Prellungen. Kräuterkompressen lindern das.', items: { kraeuterkompresse: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Ort baut ein kleines Spital. Agnes braucht einen Vorrat für die Kranken.', items: { heilverband: 10, verband: 20 } },
    ],
  },
  // v0.26.0: Level 9 (Tobias, Chat 19): Die Werkzeuge wachsen weiter, während
  // das Kräuter-Kapitel läuft – abwechselnd ein Werkzeug-Level (9, 11) und ein
  // Kräuter-Level (10, 12), die Aufträge verlangen Waren aus beiden Bereichen.
  // Einen neuen Rohstoff gibt es nicht: 1 Holzstamm für den Kohlenmeiler
  // (seit v0.31.0 heißt er „Ofen“).
  9: {
    name: 'Die Schreibstube',
    story:
      'Die Stadt wächst schneller, als man bauen kann. Baumeister Anton richtet eine Schreibstube ein und zeichnet Pläne für Spital, Rathaus und eine Ratsuhr – mit Zirkel und Holzkohle aus dem neuen Ofen.',
    cost: 1670,
    gift: { holzstamm: 1 },
    quests: [
      { from: 'Schmied Konrad', text: 'Holzkohle brennt heißer als Holz. Für meine Esse will ich nichts anderes mehr.', items: { holzkohle: 50 } },
      { from: 'Baumeister Anton', text: 'In der Schreibstube fehlen Zeichenbretter – mit Leinen bespannt, damit die Kohle darauf hält.', items: { zeichenbrett: 3 } },
      { from: 'Baumeister Anton', text: 'Meine Gehilfen brauchen eigenes Reißzeug: Zirkel und Zeichenkohle im Etui.', items: { reisszeug: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Anton zeichnet das Spital. Bis es steht, braucht Agnes Heilverbände – und Anton noch mehr Zeichenbretter.', items: { zeichenbrett: 4, heilverband: 10 } },
    ],
  },
  // v0.27.0: Level 10 (Entwurf v0.25.1, Tobias, Chat 20: „Ja, darfst du.“) –
  // ein Kräuter-Level: Schafgarbe und Wundverband; die Aufträge verlangen auch
  // Werkzeug-Waren. Dazu mehr Fläche (LAND_MORE in data/land.js).
  10: {
    name: 'Das Spital',
    story:
      'Antons Pläne sind gebaut: Am Stadttor steht jetzt ein Spital. Agnes pflegt dort Kranke und Verwundete und braucht ein Kraut, das Blut stillt – die Schafgarbe. Der Ort wächst über seine alten Grenzen hinaus.',
    cost: 2000,
    gift: { schafgarbensamen: 1 },
    quests: [
      { from: 'Heilerin Agnes', text: 'Das Spital ist fertig. Ich brauche Schafgarbe – sie stillt Blut wie kein anderes Kraut.', items: { schafgarbenbluete: 50 } },
      { from: 'Heilerin Agnes', text: 'Heilverband und Schafgarbe zusammen ergeben einen Wundverband – für tiefe Schnitte.', items: { wundverband: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Arzneien im Spital gehören hinter Schloss und Riegel.', items: { vorhaengeschloss: 2 } },
      { from: 'Torwächter Ulrich', text: 'Räuber haben einen Händlerzug überfallen. Ich bringe die Verwundeten ins Spital.', items: { wundverband: 8, kraeuterkompresse: 10 } },
    ],
  },
  // v0.28.0: Level 11 (Entwurf v0.25.1, Tobias, Chat 20) – ein Werkzeug-Level.
  // Tobias: „Eisenerzgeschenke brauchen wir keine mehr. Das sollte mit Level 10
  // enden.“ – kein Geschenk. „Aufstieg können wir jetzt etwas anziehen und bei
  // 5000 Gold starten, damit wir auch etwas mit dem Cash Flow arbeiten können.“
  11: {
    name: 'Die Uhrmacherei',
    story:
      'Das Rathaus ist fertig, und Antons Pläne zeigen eine Ratsuhr. Uhrmacher Kaspar zieht in den Ort – er hat bei Ulrichs Schlossern gelernt und baut Uhren, Schlösser und sogar eine Uhr, die Sonne, Mond und Sterne zeigt.',
    cost: 5000,
    quests: [
      { from: 'Bürgermeisterin Hilde', text: 'Das Rathaus bekommt eine Ratsuhr. Uhrmacher Kaspar braucht zwei Räderuhren als Vorlage.', items: { raederuhr: 2 } },
      { from: 'Händlerin Marta', text: 'Meine Tageskasse braucht ein Schloss mit eigenem Schlüssel.', items: { kastenschloss: 2 } },
      { from: 'Baumeister Anton', text: 'Im Rathausturm soll eine Sternenuhr Sonne, Mond und Sterne zeigen.', items: { sternenuhr: 1 } },
      { from: 'Heilerin Agnes', text: 'Im Spital zählt jede Stunde – ich brauche Uhren und Wundverbände.', items: { raederuhr: 2, wundverband: 10 } },
    ],
  },
  // v0.29.0: Level 12 (Entwurf v0.29.0, Tobias, Chat 21) – Abschluss des
  // Kräuter-Kapitels, dazu das Reißbrett für die Werkzeuge. Tobias:
  // „Aufstieg zu Level 12 können wir gerne mit 7500 Gold bemessen, weil man
  // sehr viel Gold verdient.“ Kein Geschenk (seit Level 11).
  12: {
    name: 'Die Apotheke',
    story:
      'Neben dem Spital eröffnet Apothekerin Klara ihre Apotheke. Sie mischt Kräuter, näht Kamillenkissen für die Kranken und packt Heilpäckchen für Reisende. Baumeister Anton plant schon eine Glashütte – Klara braucht Fläschchen.',
    cost: 7500,
    quests: [
      { from: 'Apothekerin Klara', text: 'Meine Apotheke braucht als Erstes getrocknete Kamille – für Tee, der beruhigt.', items: { kamillenbluete: 50 } },
      { from: 'Apothekerin Klara', text: 'Aus Schafgarbe und Kamille mische ich meine Grundrezepte.', items: { kraeutermischung: 10 } },
      { from: 'Heilerin Agnes', text: 'Im Spital schlafen die Kranken schlecht – und für Wege übers Land brauche ich Heilpäckchen.', items: { kamillenkissen: 5, heilpaeckchen: 4 } },
      { from: 'Baumeister Anton', text: 'Für Klaras Fläschchen plane ich eine Glashütte – dafür brauche ich richtige Reißbretter.', items: { reissbrett: 2 } },
    ],
  },
  // v0.31.0: Level 13 (Entwurf v0.30.3, Tobias, Chat 22: „Klingt alles sehr
  // gut“, „Die Aufträge passen auch so“) – der Anfang der Tränke, klein wie
  // Level 7: Sand, Glas aus dem Ofen, Fläschchen aus der Schmiede, keine neue
  // Maschine. Aufstieg 10.000 Gold (Tobias: „Ja, das passt alles so.“), kein
  // Geschenk. Mit Level 13 lässt sich die 6. Theke kaufen (data/shop.js).
  13: {
    name: 'Die Glashütte',
    story:
      'Antons Glashütte am Fluss ist fertig. Schmied Konrad heizt seinen Ofen jetzt so stark, dass Sand zu Glas schmilzt, und bläst in der Schmiede daraus Fläschchen. Endlich kann Apothekerin Klara ihre Kräuter abfüllen – und sie träumt schon von ihrem ersten Trank.',
    cost: 10000,
    quests: [
      { from: 'Schmied Konrad', text: 'Mein Ofen ist heiß genug für Sand! Bring mir Glas, damit ich sehe, ob es klar wird.', items: { glas: 50 } },
      { from: 'Apothekerin Klara', text: 'Endlich Fläschchen! Jetzt kann ich Tee und Säfte abfüllen.', items: { flaeschchen: 25 } },
      { from: 'Baumeister Anton', text: 'Die Sternenuhren im Rathausturm bekommen Glas vor das Zifferblatt.', items: { glas: 100, sternenuhr: 2 } },
      { from: 'Apothekerin Klara', text: 'Für meinen ersten Trank brauche ich viele Fläschchen und Kräutermischungen.', items: { flaeschchen: 20, kraeutermischung: 15 } },
    ],
  },
  // v0.45.0: Level 14 (Entwurf v0.45.0, Tobias, Chat 27: „Ja, die Rezepte
  // passen so und der aufstieg + aufträge auch.“) – keine neue Maschine, kein
  // neuer Rohstoff: Mörser in der Zimmerei, Tinktur in der Apotheke. Aufträge
  // zusammen 12.761 Gold (×1,2 gegenüber Level 13, Rechenwerkzeug). Aufstieg
  // 12.500 Gold, kein Geschenk; die große Ausgabe kommt mit Level 15.
  14: {
    name: 'Die Tinktur',
    story:
      'Klara hat einen Weg gefunden, die Kraft der Kräuter in Fläschchen einzufangen: zerrieben im Mörser, angesetzt im Glas. Der Duft ihrer Tinkturen zieht durch den Ort – und bald weit darüber hinaus.',
    cost: 12500,
    quests: [
      { from: 'Apothekerin Klara', text: 'Bevor ich Tinkturen ansetzen kann, muss ich die Kräuter fein zerreiben. Dafür brauche ich Mörser – Schale aus Stein, Stößel aus Holz.', items: { moerser: 15 } },
      { from: 'Apothekerin Klara', text: 'Fläschchen, Kräutermischung und ein wenig Geduld: meine ersten Tinkturen! Bringst du mir welche für das Regal?', items: { tinktur: 10 } },
      { from: 'Müllerin Grete', text: 'Klaras Mörser bringen mich auf eine Idee: Könnte man Kräuter nicht auch mit Wasserkraft mahlen? Ich will es ausprobieren.', items: { moerser: 20, raederwerk: 10 } },
      { from: 'Heilerin Agnes', text: 'Im Spital wirken die Tinkturen Wunder. Für die Kranken im ganzen Tal brauche ich einen Vorrat – und Wundverbände dazu.', items: { tinktur: 15, wundverband: 8 } },
    ],
  },
  // v0.55.0: Level 15 (Entwurf v0.55.0, Tobias, Chat 31: „Passt so für mich“,
  // „Die Namen passen auch für mich“) – Magier Ambrosius mit dem Zauberkessel,
  // der Traumtrank, Wirt Hannes mit dem Gasthaus. Aufträge zusammen 16.066 Gold
  // (×1,2 gegenüber Level 14, Rechenwerkzeug). Aufstieg 15.000 Gold, kein
  // Geschenk; dazu je Seite ein 4. Flächenstreifen (data/land.js).
  15: {
    name: 'Der alte Magier',
    story:
      'Der Duft von Klaras Tinkturen hat einen Fremden angelockt: Ambrosius, ein alter Magier, bezieht den leeren Turm am Fluss. Er bringt einen Zauberkessel mit – und alte Rezepte, für die man Tinktur, Kräuter und ein gutes Feuer braucht.',
    cost: 15000,
    quests: [
      { from: 'Magier Ambrosius', text: 'Ohne Feuer kein Trank. Mein Kessel frisst Holzkohle – bring mir einen ordentlichen Vorrat, dann zeige ich dir, wie man ihn anheizt.', items: { holzkohle: 300 } },
      { from: 'Magier Ambrosius', text: 'Tinktur, Kamille und ein gutes Feuer: Das ist der Traumtrank. Zeig mir, dass du ihn brauen kannst.', items: { traumtrank: 10 } },
      { from: 'Wirt Hannes', text: 'Seit sich Klaras Tinkturen herumsprechen, ist mein Gasthaus voll – und meine Gäste schlafen schlecht. Traumtränke und Kamillenkissen, bitte!', items: { traumtrank: 8, kamillenkissen: 10 } },
      { from: 'Apothekerin Klara', text: 'Der alte Ambrosius kauft mir alle Tinkturen weg! Ich brauche Nachschub für mein Regal.', items: { tinktur: 10 } },
    ],
  },
  // v0.57.0: Level 16 (Entwurf v0.57.0, Tobias, Chat 32: „Ja, das passt alles
  // so“) – Müllerin Gretes Kräutermühle, Heilpuder und der Heiltrank. Aufträge
  // zusammen 19.391 Gold (×1,2 gegenüber Level 15, Rechenwerkzeug). Aufstieg
  // 17.500 Gold, kein Geschenk, keine neue Fläche.
  16: {
    name: 'Die Kräutermühle',
    story:
      'Gretes Idee hat funktioniert: Neben ihrer Kornmühle am Fluss dreht sich jetzt ein kleiner Mahlstein nur für Kräuter. Er mahlt Ringelblüten zu feinem, goldenem Heilpuder – und Ambrosius weiß sofort, was er daraus braut.',
    cost: 17500,
    quests: [
      { from: 'Müllerin Grete', text: 'Meine Kräutermühle läuft! Zeig mir, wie fein dein Heilpuder wird – ich will ihn im ganzen Tal verkaufen.', items: { heilpuder: 50 } },
      { from: 'Heilerin Agnes', text: 'Heilpuder auf die Wunde, ein Verband darüber: So heilt sie doppelt so schnell. Bringst du mir beides?', items: { heilpuder: 20, wundverband: 8 } },
      { from: 'Magier Ambrosius', text: 'Tinktur und Heilpuder, langsam über dem Feuer gerührt: der Heiltrank. Eines Tages wird er die Grundlage für etwas viel Größeres.', items: { heiltrank: 10 } },
      { from: 'Wirt Hannes', text: 'Die Reisenden in meinem Gasthaus wollen beides: Heiltränke für den Weg und Traumtränke für die Nacht.', items: { heiltrank: 6, traumtrank: 5 } },
    ],
  },
  // v0.58.0: Level 17 (Entwurf v0.58.0, Tobias, Chat 32: „Level 17 sieht bisher
  // aber gut aus“, „Die Aufträge passen alle so“) – Antons Sternwarte, Bertas
  // Linsen, Kaspars Fernrohre, Ambrosius sammelt Kristallsand. Aufträge zusammen
  // 23.437 Gold (×1,2 gegenüber Level 16, Rechenwerkzeug). Aufstieg 20.000 Gold,
  // kein Geschenk, keine neue Fläche, keine neue Maschine.
  17: {
    name: 'Die Sternwarte',
    story:
      'Kaspars Sternenuhr hat den Ort neugierig gemacht: Auf dem Hügel über dem Fluss baut Anton eine Sternwarte. Berta schleift dafür Linsen aus Glas, Kaspar baut Fernrohre daraus – und Ambrosius sammelt den feinen, glitzernden Staub, der beim Schleifen übrig bleibt.',
    cost: 20000,
    quests: [
      { from: 'Steinmetzin Berta', text: 'Glas schleifen ist feiner als Stein hauen. Zeig mir, dass deine Linsen klar genug für die Sternwarte sind.', items: { linse: 20 } },
      { from: 'Uhrmacher Kaspar', text: 'Ein Rohr aus Eisenblech, vorn eine Linse, hinten eine Linse – und plötzlich ist der Mond ganz nah. Ich brauche Fernrohre!', items: { fernrohr: 10 } },
      { from: 'Baumeister Anton', text: 'Die Sternwarte steht! Für den Turm fehlen noch Steinplatten, Sternenuhren und Fernrohre.', items: { steinplatte: 300, sternenuhr: 3, fernrohr: 3 } },
      { from: 'Magier Ambrosius', text: 'Der Staub vom Linsenschleifen glitzert wie Sternenlicht. Sammle ihn für mich – ich habe eine Idee für einen ganz besonderen Trank.', items: { kristallsand: 50, heiltrank: 6 } },
    ],
  },
  // v0.59.0: Level 18 (Entwurf v0.59.0, Tobias, Chat 33: „Ja, können wir auch
  // gerne so machen“) – Ambrosius' Zauberei am Waldrand: Farn als 5. Pflanze,
  // Lebenstrank und Manatrank, zum Schluss Hildes Fest der Zauberei. Aufträge
  // zusammen 27.891 Gold (×1,19 gegenüber Level 17, Rechenwerkzeug). Aufstieg
  // 22.500 Gold, kein Geschenk, keine neue Fläche, keine neue Maschine.
  18: {
    name: 'Die Zauberei',
    story:
      'Ambrosius\' Turm ist zu klein geworden: Am Waldrand, wo im Schatten der Farn wächst, richtet er eine Zauberei ein. Mit Farn und Kristallsand will er die zwei mächtigsten Tränke brauen, die das Tal je gesehen hat – den Lebenstrank und den Manatrank.',
    cost: 22500,
    quests: [
      { from: 'Magier Ambrosius', text: 'Im Schatten des Waldes wächst Farn. Säe ihn in deinen Beeten und bring mir die Wedel, frisch geerntet.', items: { farnwedel: 100 } },
      { from: 'Heilerin Agnes', text: 'Ein Heiltrank schließt Wunden. Ein Lebenstrank gibt den Kranken ihre ganze Kraft zurück.', items: { lebenstrank: 8 } },
      { from: 'Magier Ambrosius', text: 'Traumtrank und Kristallsand, langsam über dem Feuer: der Manatrank. Er schenkt jedem Zauberer neue Kraft.', items: { manatrank: 8 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Ort feiert das große Fest der Zauberei! Auf dem Hügel schauen alle durch Fernrohre in die Sterne, und Ambrosius verteilt seine Tränke.', items: { lebenstrank: 5, manatrank: 5, fernrohr: 5 } },
    ],
  },
  // v0.60.0: Level 19 (Entwurf v0.60.0, 2. Fassung, Tobias, Chat 33: „Die neuen
  // Produkte passen“, „Aufträge passen auch“; die Geschichte ist ein grober
  // Leitfaden, Personen dürfen mehrmals vorkommen – deshalb Uhrmacher Kaspar
  // statt eines neuen Lehrlings). Ab hier: alles mit allem mischen, Abwechslung
  // vor Gold. Aufträge zusammen 33.501 Gold (×1,2 gegenüber Level 18).
  // Aufstieg 25.000 Gold, kein Geschenk, keine neue Fläche.
  19: {
    name: 'Die Landvermessung',
    story:
      'Der Ort ist so gewachsen, dass niemand mehr weiß, wo ein Feld aufhört und das nächste anfängt. Anton vermisst das ganze Tal, und Kaspar baut neben seiner Uhrmacherei eine Werkstatt für Messinstrumente. Überall im Ort braucht man auf einmal Neues: Laternen für die dunklen Gassen, Truhen für die Händler, Taschen für die Heilerin.',
    cost: 25000,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Meine Uhrmacherei ist voll, also baue ich nebenan weiter! Zuerst Lupen für die feinen Arbeiten – und dann Astrolabien: Sternenuhr und Fernrohr in einem Gerät.', items: { astrolabium: 3, lupe: 10 } },
      { from: 'Baumeister Anton', text: 'Ein Reißbrett auf drei Beinen, darauf ein Fernrohr: Mit Messtischen zeichne ich das ganze Tal auf, Feld für Feld.', items: { messtisch: 4 } },
      { from: 'Torwächter Ulrich', text: 'Der Ort ist so groß geworden, dass ich nachts die Gassen nicht mehr überblicke. Laternen aus Eisenblech und Glas, an jede Ecke eine!', items: { laterne: 20 } },
      { from: 'Heilerin Agnes', text: 'Ich wandere jetzt zu den Kranken. In einer Heilertasche habe ich alles dabei: das Heilpäckchen und Mörser für frische Kräuter.', items: { heilertasche: 6 } },
      { from: 'Händlerin Marta', text: 'Seit so viele Reisende kommen, klingelt meine Kasse. Ich brauche Truhen mit einem richtigen Kastenschloss!', items: { schatztruhe: 2 } },
    ],
  },
  // v0.63.0: Level 20 (Entwurf v0.61.1, Tobias, Chat 34: „Neue Maschinen
  // passen“, „Aufträge und Aufsteig passen“). Zwei neue Maschinen
  // (Kunstschreinerei, Elixierküche im neuen Bereich „Zauberei“), sieben neue
  // Produkte. Aufträge zusammen 33.281 Gold. Aufstieg 27.500 Gold, kein
  // Geschenk, keine neue Fläche. Ab hier verzaubert Ambrosius gegen Waren die
  // Werkstätten (Techbaum des Magiers, eigener Schritt).
  20: {
    name: 'Der Zauberturm',
    story:
      'Magier Ambrosius baut am Ortsrand einen Turm, und der ganze Ort feiert mit. Kaspar baut Uhren fürs Rathaus und Spieluhren für den Jahrmarkt, Wirt Hannes will seine Gäste gut schlafen lassen, Heilerin Agnes geht auf Reisen, und Anton zeichnet aus seinen Messungen die erste Landkarte des Tals. Ambrosius selbst sucht den Trank der Jugend – und verspricht, bald eure Werkstätten zu verzaubern.',
    cost: 27500,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Das Rathaus bekommt Standuhren, so hoch wie ein Mann! Und aus meinen Uhrwerken werden Spieluhren für den Jahrmarkt.', items: { standuhr: 2, spieluhr: 6 } },
      { from: 'Wirt Hannes', text: 'Meine Gäste sollen schlafen wie die Murmeltiere: ein Kamillenkissen und ein Traumtrank in einem Korb, auf jedes Zimmer einer.', items: { gutenachtkorb: 5 } },
      { from: 'Magier Ambrosius', text: 'Lebenstrank und Manatrank, in einem Glas vereint – das ist der Trank der Jugend! Ich brauche ihn für meinen Turm.', items: { jugendtrank: 3 } },
      { from: 'Heilerin Agnes', text: 'Ich reise jetzt in die Nachbardörfer. In eine Reiseapotheke passen meine Heilertasche und ein Lebenstrank für den Notfall.', items: { reiseapotheke: 3 } },
      { from: 'Baumeister Anton', text: 'Aus meinen Messungen wird endlich eine Landkarte des ganzen Tals – dafür brauche ich Messtische und viel Tinte.', items: { landkarte: 3, tinte: 20 } },
    ],
  },
  // v0.68.0: Level 21 (Entwurf v0.67.2 und v0.68.0, Tobias, Chat 38: „Stufe 21
  // kann gerne erstmal so flach bleiben. Wir können das aufsteigen mit den
  // aufträgen etwas drosseln.“; Chat 39: „kannst du gerne anfangen level 21 zu
  // programmieren“). Ton als neuer Rohstoff, alles auf Stufe 1–3: Lehmgrube,
  // Ofen mit Ziegeln, Töpferin Friedas Töpferei, Räucherwerk für Ambrosius.
  // Gedrosselt über große Mengen (Tobias, Chat 39: „können wir die aufträge auch
  // gerne auf 4 lassen. der faktor von 1,4 gefällt mir“) – viel Masse, wenig
  // Gold je Stück: 1,4-mal so viel Zeit wie Level 20, Gold ×1,2.
  // Aufstieg 30.000 Gold, kein Geschenk. v0.69.0: dazu je Seite ein 6.
  // Flächenstreifen für 50.000 Gold (data/land.js).
  21: {
    name: 'Die Töpferei',
    story:
      'Der Ort wächst weiter und die neuen Häuser sollen Ziegeldächer statt Stroh bekommen. Am Flussufer liegt guter Lehm. Töpferin Frieda zieht in den Ort, gräbt eine Lehmgrube und stellt ihre Drehscheibe auf. Bald gibt es Töpfe, Kacheln und Öllampen – und Ambrosius hat schon eine Idee für seinen Turm.',
    cost: 30000,
    quests: [
      { from: 'Bürgermeisterin Hilde', text: 'Strohdächer brennen beim kleinsten Funken. Die neuen Häuser bekommen Ziegeldächer – brenn mir Ziegel aus dem Lehm vom Ufer!', items: { ziegel: 800 } },
      { from: 'Töpferin Frieda', text: 'Meine Drehscheibe steht! Jeder im Ort braucht Töpfe für Mehl, Wasser und Eingemachtes. Zeig mir, was deine Töpferei schafft.', items: { tontopf: 300 } },
      { from: 'Baumeister Anton', text: 'Das Rathaus bekommt einen Kachelofen und die Dächer am Markt warten auf Ziegel. Glasierte Kacheln halten die Wärme stundenlang.', items: { kachel: 150, ziegel: 400 } },
      { from: 'Magier Ambrosius', text: 'In meinem Turm ist es dunkel und riecht nach altem Staub. Eine Öllampe aus Ton mit einem Docht aus Flachs brennt die ganze Nacht. Und Kräuter, die in einer Tonschale langsam verglimmen, klären die Luft und die Gedanken.', items: { oellampe: 100, raeucherwerk: 30 } },
    ],
  },
  // v0.70.0: Level 22 (Entwurf v0.69.1, Tobias, Chat 41: „Schleiferei passt“,
  // „Ansonsten kannst du gerne anfangen“). Stahl, alles auf Stufe 1–4:
  // Stahlerz, Schmelzhütte → Stahlbarren, Schmiede → Stahldraht, Schleiferei
  // (Klingen, Messer, Nähnadeln, Scheren), Kunstschreinerei → Hobel.
  // Kein neuer Bewohner: Tobias (Chat 41) möchte weniger Personen, je eine für
  // einen Bereich, die zeigt, wie es geht – Schmied Konrad (Eisen) bringt den
  // Stahl. Viel Masse auf Stufe 3 (Messer, Hobel): Tobias, Chat 41: „ich will,
  // dass man Zeit investiert, um seine Farmen zu optimieren und immer neue
  // Straßen baut“ – Gold ×1,2, Zeit ×1,3 gegenüber Level 21.
  // Aufstieg 32.500 Gold, kein Geschenk; je Seite ein 7. Flächenstreifen für
  // 75.000 Gold (data/land.js).
  22: {
    name: 'Die Schleiferei',
    story:
      'Händler aus den Bergen bringen Stahlerz über den Fluss. Schmied Konrad kennt das harte Metall aus seiner Lehrzeit: Am Ufer baut er eine Schleiferei, in der ein Wasserrad den großen Schleifstein dreht, und zeigt dir, wie man Klingen schmiedet und schärft. Bald will jeder im Ort ein eigenes Messer – und Jakob und Agnes haben auch schon Wünsche.',
    cost: 32500,
    quests: [
      { from: 'Schmied Konrad', text: 'Stahl ist härter als Eisen und hält eine Schneide. Schmelz mir Barren daraus, und in der Schmiede ziehen wir Draht – ich zeige dir, wie es geht.', items: { stahlbarren: 200, stahldraht: 50 } },
      { from: 'Schmied Konrad', text: 'Der Schleifstein dreht sich! Klinge aus Stahl, Griff aus Holz – jeder im Ort will ein eigenes Messer.', items: { messer: 200 } },
      { from: 'Zimmermann Jakob', text: 'Weißt du noch, meine ersten Bretter, {name}? Mit einem Hobel aus Stahl werden sie endlich glatt.', items: { hobel: 150 } },
      { from: 'Heilerin Agnes', text: 'Mit feinen Nadeln nähe ich Wunden, und mit einer Schere schneide ich die Verbände zu.', items: { naehnadeln: 150, schere: 10 } },
    ],
  },
};

export const MAX_LEVEL = Math.max(...Object.keys(LEVELS).map(Number));

// Belohnung eines Auftrags, berechnet aus dem Wert der verlangten Waren:
// Gold genau so viel wie an der Theke (Tobias: nicht mehr – man macht die
// Aufträge wegen der Erfahrung), Erfahrung 3 je 10 Gold Warenwert. Seit
// v0.56.0 zählt die Erfahrung nur noch im Hintergrund (state.xpTotal).
// v0.23.0: Seit die Preise durch 3 geteilt sind, gibt es 3 statt 1 Erfahrung
// je 10 Gold – so bleibt die Erfahrung je Auftrag und Level wie vorher.
export const QUEST_REWARD = { goldFactor: 1, xpPerGold: 0.3 };

// v0.15.0 (Tobias): Test-Knopf „🧪 Test: Auftrag erledigen“ im Level-Fenster,
// solange das Spiel ein Prototyp ist (bis v1.0 immer sichtbar). Er gibt die
// Erfahrung des Auftrags, nimmt keine Waren und gibt kein Gold – so lässt sich
// die Spielmechanik testen, ohne die Wirtschaft zu verfälschen.
// false blendet den Knopf aus.
export const QUEST_TEST_SKIP = true;
