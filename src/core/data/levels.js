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
// story:  ein, zwei Sätze, was im Ort gerade passiert (steht in Hildes
//         Schriftrolle zum Aufstieg und in Hildes Chronik)
// teacher: v0.71.0 – der Lehrmeister des Levels zeigt, was neu ist
//         (from: wer, text: was er dabei sagt; Schriftrolle und Chronik)
// cost:   so viel Gold kostet der Aufstieg auf dieses Level
// gift:   gibt es beim Aufstieg gratis ins Laden-Lager (zu Beginn jedes
//         Levels ein Rohstoff; Level 1: der Holzstamm im Startvorrat)
// giftBy: v0.71.0 (Tobias, Chat 42: „Die überbringen eventuell die meister
//         als dank“) – wer das Geschenk bringt: mitgebracht bei der Ankunft
//         (thanks: false) oder als Dank (thanks: true)
// quests: Aufträge, die man AUF diesem Level erledigt. Sind alle abgegeben,
//         geht der Aufstieg auf das nächste Level.
//         from: wer bestellt, text: wofür, items: was abgegeben wird.
//         „{name}“ im Text wird zum Namen des Spielers (v0.50.0).
//
// v0.71.0: Die Geschichte ist neu erzählt (data/story.js): Hilde und sechs
// Meister geben alle Aufträge, die Texte sind schlichter. Reihenfolge, Waren
// und Mengen sind gleich geblieben, deshalb bleibt ein angefangener Auftrag
// gültig (gespeichert wird nur seine Nummer). Wer früher bestellt hat (Grete,
// Marta, Anton, Ulrich, Klara, Hannes, Frieda), steht in den Kommentaren der
// Level und in docs/archiv/PLAENE.md.
// Mengen sind Platzhalter (Tobias: Man soll für die Stückzahl schon ein wenig
// in die Masse gehen müssen).
// v0.23.0: Aufstiegspreise durch 3 wie alle Preise, auf 10 gerundet
// (vorher 100, 250, 500, 1.000, 2.000, 3.000, 4.000).

export const LEVELS = {
  1: {
    name: 'Die ersten Hütten',
    story:
      'Am Fluss stehen ein paar leere Hütten, ein altes Sägewerk und Hildes Haus. Mit dir kommt wieder Leben in den Ort.',
    teacher: { from: 'Zimmermann Jakob', text: 'He, ihr benutzt ja mein Sägewerk! Ich war nur ein paar Jahre weg.' },
    quests: [
      { from: 'Zimmermann Jakob', text: 'Meine alte Hütte hat Löcher in den Wänden. Mit Holzplatten mache ich sie wieder dicht.', items: { holzplatte: 5 } },
      { from: 'Zimmermann Jakob', text: 'Das Dach braucht neue Balken, bevor der Regen kommt. Mein Knie sagt, er kommt bald.', items: { holzstab: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Schön, dass du bleibst, {name}! Der Zaun um die alte Weide ist umgefallen. Bauen wir ihn neu, dann können wieder Tiere darauf.', items: { holzstab: 20, holzplatte: 10 } },
    ],
  },
  2: {
    name: 'Wege und Brunnen',
    story:
      'Es spricht sich herum, dass am Fluss wieder gebaut wird. Steinmetzin Berta kommt mit einem Felsbrocken auf dem Karren.',
    teacher: { from: 'Steinmetzin Berta', text: 'Ich bin Berta, Steinmetzin. Ich hab gehört, hier wird wieder gebaut. Mit Holz allein wird das aber nichts.' },
    cost: 30,
    gift: { felsbrocken: 1 },
    giftBy: { from: 'Steinmetzin Berta', thanks: false },
    quests: [
      { from: 'Steinmetzin Berta', text: 'Der Weg zum Fluss ist bei jedem Regen Matsch. Mit Steinplatten bleibt er fest.', items: { steinplatte: 10 } },
      { from: 'Steinmetzin Berta', text: 'Der alte Brunnen bekommt eine neue Winde. Zahnräder aus Stein halten im Wasser am längsten.', items: { steinzahnrad: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Brunnen auf dem Dorfplatz bekommt eine Einfassung und ein kleines Dach. Dann muss niemand mehr Wasser am Fluss holen.', items: { steinplatte: 20, holzstab: 10 } },
    ],
  },
  3: {
    name: 'Die Dorfschmiede',
    story:
      'Wo gebaut wird, braucht man Werkzeug. Schmied Konrad kommt aus dem Nachbartal, mit Eisenerz, Amboss und Hammer.',
    teacher: { from: 'Schmied Konrad', text: 'Ich bin Konrad, Schmied, und das ist Gertrud, mein Hammer. Wir zeigen dir, wie aus Erz Eisen wird.' },
    cost: 80,
    gift: { eisenerz: 1 },
    giftBy: { from: 'Schmied Konrad', thanks: false },
    quests: [
      { from: 'Schmied Konrad', text: 'Für Zangen und Meißel brauche ich Eisenstangen.', items: { eisenstange: 5 } },
      { from: 'Schmied Konrad', text: 'Die Türen im Ort bekommen Beschläge aus Eisenblech, damit sie länger halten.', items: { eisenblech: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Für die Felder brauchen wir Pflüge, Eisen für die Schar und Holz für den Rahmen.', items: { eisenstange: 10, holzplatte: 10 } },
    ],
  },
  // Ab Level 4 schaltet jedes Level eine Kombi-Maschine frei (v0.10.0). Einen
  // vierten Rohstoff gibt es nicht, deshalb gibt es jeweils 1 Eisenerz.
  4: {
    name: 'Die Mühle am Fluss',
    story:
      'Die Felder tragen wieder Korn. Jakob baut eine Mühle am Fluss, das Wasser treibt das Rad.',
    teacher: { from: 'Zimmermann Jakob', text: 'Holz kann mehr als Bretter. In der Zimmerei baust du Wellen und Räder für die Mühle.' },
    cost: 170,
    gift: { eisenerz: 1 },
    giftBy: { from: 'Schmied Konrad', thanks: true },
    quests: [
      { from: 'Zimmermann Jakob', text: 'Das Mühlrad dreht sich schon. Jetzt fehlen die Wellen, die seine Kraft ins Haus tragen.', items: { zahnradwelle: 2 } },
      { from: 'Zimmermann Jakob', text: 'Fürs Mahlwerk brauche ich Räderwerke, viele kleine Räder, die ineinandergreifen.', items: { raederwerk: 4 } },
      { from: 'Zimmermann Jakob', text: 'Die Mühlentür muss Wind und Wetter aushalten.', items: { verstaerkteholzplatte: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Mühle läuft so gut, dass der Ort eine zweite will. Jakob braucht noch einmal alles, nur mehr davon.', items: { raederwerk: 8, zahnradwelle: 4 } },
    ],
  },
  5: {
    name: 'Die ersten Händler',
    story:
      'Ein Ort mit Mühle spricht sich herum. Die ersten Händler kommen und wollen Stände für einen Markttag.',
    teacher: { from: 'Schmied Konrad', text: 'Für feine Arbeit gibt es die Feinschmiede. Dort entstehen Scharniere, Schlüssel und Zirkel.' },
    cost: 330,
    gift: { eisenerz: 1 },
    giftBy: { from: 'Schmied Konrad', thanks: true },
    quests: [
      { from: 'Schmied Konrad', text: 'Die Händler wollen Marktstände mit Klappen, die man hochklappen kann.', items: { scharnier: 2 } },
      { from: 'Schmied Konrad', text: 'Jede Kasse auf dem Markt braucht einen Schlüssel.', items: { schluessel: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Ich vermesse den Platz für den ersten Markttag. Ohne Zirkel wird das schief.', items: { zirkel: 1 } },
      { from: 'Bürgermeisterin Hilde', text: 'Zum ersten Markttag kommen mehr Händler, als wir Einwohner haben. Jeder will einen Stand mit Kasse.', items: { scharnier: 3, schluessel: 3 } },
    ],
  },
  6: {
    name: 'Das Dorftor',
    story:
      'Wo Händler sind, kommen auch Räuber. Der Ort bekommt eine Mauer, ein Tor mit Zugbrücke und eine Uhr darüber.',
    teacher: { from: 'Schmied Konrad', text: 'In der Schlosserei entstehen Schlösser, Gegengewichte und Uhrwerke. Man merkt sie erst, wenn sie fehlen.' },
    cost: 670,
    gift: { eisenerz: 1 },
    giftBy: { from: 'Schmied Konrad', thanks: true },
    quests: [
      { from: 'Schmied Konrad', text: 'Die Zugbrücke hebt sich nur mit Gegengewichten.', items: { gewichtstein: 4 } },
      { from: 'Schmied Konrad', text: 'Nachts wird das Tor verschlossen, am besten doppelt.', items: { vorhaengeschloss: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Über das Tor kommt eine Uhr, damit es pünktlich schließt.', items: { uhrwerk: 2 } },
      { from: 'Steinmetzin Berta', text: 'Die Mauer steht. Jetzt brauchen die Pforten Schlösser und Gegengewichte.', items: { vorhaengeschloss: 4, gewichtstein: 4 } },
    ],
  },
  // v0.16.0: Das Kräuter-Kapitel beginnt (Tobias, Chat 11) – wieder einfach,
  // wie Level 1: Flachs → Fasern → Verbände. Weniger Erfahrung als Level 6,
  // weil das Kapitel von vorn anfängt.
  7: {
    name: 'Die Heilstube',
    story:
      'Vor dem Tor rasten Reisende, und manche kommen verletzt an. Heilerin Agnes zieht in den Ort. Was sie braucht, wächst auf dem Feld.',
    teacher: { from: 'Heilerin Agnes', text: 'Ich bin Agnes, Heilerin. Wo so viel gesägt und gehämmert wird, braucht es jemanden wie mich.' },
    cost: 1000,
    gift: { leinsamen: 1 },
    giftBy: { from: 'Heilerin Agnes', thanks: false },
    quests: [
      { from: 'Heilerin Agnes', text: 'Ich richte eine Heilstube ein. Für den Anfang brauche ich saubere Verbände.', items: { verband: 5 } },
      { from: 'Heilerin Agnes', text: 'Aus Flachsfasern zupfe ich weiche Polster für die Wunden.', items: { flachsfaser: 50 } },
      { from: 'Schmied Konrad', text: 'Beim Schmieden verbrennt man sich schnell. Ein Vorrat Verbände in der Schmiede wäre gut.', items: { verband: 15 } },
      { from: 'Bürgermeisterin Hilde', text: 'Zum Markttag kommen viele Reisende. Agnes braucht einen großen Vorrat.', items: { verband: 20, flachsfaser: 50 } },
    ],
  },
  // v0.17.0: Die Ringelblume kommt dazu und die erste Maschine mit zwei
  // Eingängen (Tobias, Chat 11). Teurer, bringt aber mehr.
  8: {
    name: 'Der Kräutergarten',
    story:
      'Agnes legt hinter der Heilstube einen Kräutergarten an. Die Ringelblume lässt Wunden schneller heilen.',
    teacher: { from: 'Heilerin Agnes', text: 'Ringelblumen lassen Wunden schneller heilen. Ich zeig dir, wie man sie verarbeitet.' },
    cost: 1330,
    gift: { ringelblumensamen: 1 },
    giftBy: { from: 'Heilerin Agnes', thanks: true },
    quests: [
      { from: 'Heilerin Agnes', text: 'Bring mir getrocknete Ringelblüten für meinen Vorrat.', items: { ringelbluete: 50 } },
      { from: 'Heilerin Agnes', text: 'Verband und Ringelblüten zusammen ergeben einen Heilverband.', items: { heilverband: 5 } },
      { from: 'Steinmetzin Berta', text: 'Ein Steinblock ist mir auf den Fuß gefallen. Agnes sagt, Kräuterkompressen helfen.', items: { kraeuterkompresse: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Ort plant ein kleines Spital. Agnes braucht dafür einen Vorrat.', items: { heilverband: 10, verband: 20 } },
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
      'Der Ort wächst schneller, als man bauen kann. Uhrmacher Kaspar kommt und zeichnet Pläne, Jakob baut einen Ofen für Holzkohle.',
    teacher: { from: 'Uhrmacher Kaspar', text: 'Ich bin Kaspar, Uhrmacher. Ich wollte um zwölf hier sein und es ist genau zwölf.' },
    cost: 1670,
    gift: { holzstamm: 1 },
    giftBy: { from: 'Zimmermann Jakob', thanks: true },
    quests: [
      { from: 'Schmied Konrad', text: 'Holzkohle brennt heißer als Holz. Für meine Esse will ich nichts anderes mehr.', items: { holzkohle: 50 } },
      { from: 'Uhrmacher Kaspar', text: 'Bevor ich etwas baue, zeichne ich es. Dafür brauche ich Zeichenbretter.', items: { zeichenbrett: 3 } },
      { from: 'Uhrmacher Kaspar', text: 'Zirkel und Zeichenkohle im Etui, damit jeder Strich sitzt.', items: { reisszeug: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Kaspar zeichnet Pläne für ein Spital. Bis es steht, braucht Agnes Heilverbände.', items: { zeichenbrett: 4, heilverband: 10 } },
    ],
  },
  // v0.27.0: Level 10 (Entwurf v0.25.1, Tobias, Chat 20: „Ja, darfst du.“) –
  // ein Kräuter-Level: Schafgarbe und Wundverband; die Aufträge verlangen auch
  // Werkzeug-Waren. Dazu mehr Fläche (LAND_MORE in data/land.js).
  10: {
    name: 'Das Spital',
    story:
      'Kaspars Pläne sind gebaut, am Tor steht ein Spital. Agnes braucht ein Kraut, das Blut stillt, die Schafgarbe.',
    teacher: { from: 'Heilerin Agnes', text: 'Schafgarbe stillt Blut. Bei euch Handwerkern brauche ich davon einen ganzen Sack.' },
    cost: 2000,
    gift: { schafgarbensamen: 1 },
    giftBy: { from: 'Heilerin Agnes', thanks: true },
    quests: [
      { from: 'Heilerin Agnes', text: 'Für das Spital brauche ich Schafgarbe, getrocknet und gebündelt.', items: { schafgarbenbluete: 50 } },
      { from: 'Heilerin Agnes', text: 'Heilverband und Schafgarbe ergeben einen Wundverband für tiefe Schnitte.', items: { wundverband: 5 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Arzneien im Spital gehören hinter Schloss und Riegel.', items: { vorhaengeschloss: 2 } },
      { from: 'Zimmermann Jakob', text: 'Räuber haben einen Händlerzug überfallen. Ich habe die Verletzten auf meinem Karren hergebracht.', items: { wundverband: 8, kraeuterkompresse: 10 } },
    ],
  },
  // v0.28.0: Level 11 (Entwurf v0.25.1, Tobias, Chat 20) – ein Werkzeug-Level.
  // Tobias: „Eisenerzgeschenke brauchen wir keine mehr. Das sollte mit Level 10
  // enden.“ – kein Geschenk. „Aufstieg können wir jetzt etwas anziehen und bei
  // 5000 Gold starten, damit wir auch etwas mit dem Cash Flow arbeiten können.“
  11: {
    name: 'Die Uhrmacherei',
    story:
      'Das Rathaus ist fertig und soll eine Uhr bekommen. Kaspar richtet seine Uhrmacherei ein.',
    teacher: { from: 'Uhrmacher Kaspar', text: 'In der Uhrmacherei zeig ich dir, wie Räder und Federn die Zeit messen.' },
    cost: 5000,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Für die Ratsuhr baue ich zuerst zwei Räderuhren als Vorlage.', items: { raederuhr: 2 } },
      { from: 'Uhrmacher Kaspar', text: 'Meine Werkstatt bekommt Schlösser mit eigenem Schlüssel.', items: { kastenschloss: 2 } },
      { from: 'Bürgermeisterin Hilde', text: 'Im Rathausturm soll eine Uhr Sonne, Mond und Sterne zeigen.', items: { sternenuhr: 1 } },
      { from: 'Heilerin Agnes', text: 'Im Spital zählt jede Stunde. Ich brauche Uhren und Wundverbände.', items: { raederuhr: 2, wundverband: 10 } },
    ],
  },
  // v0.29.0: Level 12 (Entwurf v0.29.0, Tobias, Chat 21) – Abschluss des
  // Kräuter-Kapitels, dazu das Reißbrett für die Werkzeuge. Tobias:
  // „Aufstieg zu Level 12 können wir gerne mit 7500 Gold bemessen, weil man
  // sehr viel Gold verdient.“ Kein Geschenk (seit Level 11).
  12: {
    name: 'Die Apotheke',
    story:
      'Neben dem Spital eröffnet Agnes eine Apotheke. Sie mischt Kräuter, näht Kissen für die Kranken und packt Päckchen für Reisende.',
    teacher: { from: 'Heilerin Agnes', text: 'Die Apotheke kommt gleich neben das Spital. Dort mische ich Kräuter zu Arznei.' },
    cost: 7500,
    quests: [
      { from: 'Heilerin Agnes', text: 'Für die Apotheke brauche ich zuerst getrocknete Kamille, für Tee, der beruhigt.', items: { kamillenbluete: 50 } },
      { from: 'Heilerin Agnes', text: 'Aus Schafgarbe und Kamille mische ich meine Grundrezepte.', items: { kraeutermischung: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Zum Markt kommen Reisende von weit her. Für unterwegs sollen sie Heilpäckchen und Kissen bekommen.', items: { kamillenkissen: 5, heilpaeckchen: 4 } },
      { from: 'Uhrmacher Kaspar', text: 'Für die Glashütte zeichne ich große Pläne. Dafür brauche ich richtige Reißbretter.', items: { reissbrett: 2 } },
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
      'Konrad heizt seinen Ofen so stark, dass Sand zu Glas schmilzt. Endlich kann Agnes ihre Kräuter in Fläschchen abfüllen.',
    teacher: { from: 'Schmied Konrad', text: 'Wenn das Feuer heiß genug ist, schmilzt Sand zu Glas. Daraus blase ich Fläschchen.' },
    cost: 10000,
    quests: [
      { from: 'Schmied Konrad', text: 'Bring mir Glas aus dem Ofen, damit ich sehe, ob es klar wird.', items: { glas: 50 } },
      { from: 'Heilerin Agnes', text: 'Endlich Fläschchen! Jetzt kann ich Tee und Säfte abfüllen.', items: { flaeschchen: 25 } },
      { from: 'Uhrmacher Kaspar', text: 'Die Sternenuhren im Rathausturm bekommen Glas vor das Zifferblatt.', items: { glas: 100, sternenuhr: 2 } },
      { from: 'Heilerin Agnes', text: 'Ich habe eine Idee für etwas Neues. Dafür brauche ich viele Fläschchen und Kräutermischungen.', items: { flaeschchen: 20, kraeutermischung: 15 } },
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
      'Agnes fängt die Kraft der Kräuter in Fläschchen ein, zerrieben im Mörser und angesetzt im Glas. Der Duft zieht weit über den Ort hinaus.',
    teacher: { from: 'Heilerin Agnes', text: 'Im Mörser zerrieben und im Fläschchen angesetzt wirkt das Kraut doppelt.' },
    cost: 12500,
    quests: [
      { from: 'Heilerin Agnes', text: 'Bevor ich Tinkturen ansetze, muss ich die Kräuter zerreiben. Dafür brauche ich Mörser.', items: { moerser: 15 } },
      { from: 'Heilerin Agnes', text: 'Meine ersten Tinkturen! Bringst du mir welche für das Regal?', items: { tinktur: 10 } },
      { from: 'Steinmetzin Berta', text: 'Kräuter könnte man auch mit Wasserkraft mahlen. Mahlsteine kenne ich, lass es mich versuchen.', items: { moerser: 20, raederwerk: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Tinkturen helfen im ganzen Tal. Agnes braucht einen Vorrat für die Nachbardörfer.', items: { tinktur: 15, wundverband: 8 } },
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
      'Der Duft der Tinkturen lockt einen Fremden an. Ambrosius, ein alter Magier, bezieht den leeren Turm am Fluss.',
    teacher: { from: 'Magier Ambrosius', text: 'Ich bin Ambrosius, Magier. Der Duft eurer Tinkturen hat mich hergeführt, glaube ich.' },
    cost: 15000,
    quests: [
      { from: 'Magier Ambrosius', text: 'Ohne Feuer kein Trank. Mein Kessel braucht einen ordentlichen Vorrat Holzkohle.', items: { holzkohle: 300 } },
      { from: 'Magier Ambrosius', text: 'Tinktur, Kamille und ein gutes Feuer ergeben den Traumtrank. Zeig mir, dass du ihn brauen kannst.', items: { traumtrank: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Seit dem Markt ist das Gasthaus voll und die Gäste schlafen schlecht. Traumtränke und Kissen würden helfen.', items: { traumtrank: 8, kamillenkissen: 10 } },
      { from: 'Heilerin Agnes', text: 'Ambrosius kauft mir alle Tinkturen weg. Ich brauche Nachschub für mein Regal.', items: { tinktur: 10 } },
    ],
  },
  // v0.57.0: Level 16 (Entwurf v0.57.0, Tobias, Chat 32: „Ja, das passt alles
  // so“) – Müllerin Gretes Kräutermühle, Heilpuder und der Heiltrank. Aufträge
  // zusammen 19.391 Gold (×1,2 gegenüber Level 15, Rechenwerkzeug). Aufstieg
  // 17.500 Gold, kein Geschenk, keine neue Fläche.
  16: {
    name: 'Die Kräutermühle',
    story:
      'Bertas Idee hat funktioniert. Neben der Mühle dreht sich jetzt ein Mahlstein nur für Kräuter.',
    teacher: { from: 'Steinmetzin Berta', text: 'Ein Mahlstein nur für Kräuter. Er mahlt Ringelblüten zu feinem Heilpuder.' },
    cost: 17500,
    quests: [
      { from: 'Steinmetzin Berta', text: 'Zeig mir, wie fein dein Heilpuder wird. Ich will ihn im ganzen Tal verkaufen.', items: { heilpuder: 50 } },
      { from: 'Heilerin Agnes', text: 'Heilpuder auf die Wunde, ein Verband darüber, so heilt sie doppelt so schnell.', items: { heilpuder: 20, wundverband: 8 } },
      { from: 'Magier Ambrosius', text: 'Tinktur und Heilpuder, langsam über dem Feuer gerührt, ergeben den Heiltrank.', items: { heiltrank: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Reisenden im Gasthaus wollen Heiltränke für den Weg und Traumtränke für die Nacht.', items: { heiltrank: 6, traumtrank: 5 } },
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
      'Auf dem Hügel über dem Fluss entsteht eine Sternwarte. Berta schleift Linsen, Kaspar baut Fernrohre daraus.',
    teacher: { from: 'Steinmetzin Berta', text: 'Glas schleifen ist feiner als Stein hauen. Für die Sternwarte brauche ich klare Linsen.' },
    cost: 20000,
    quests: [
      { from: 'Steinmetzin Berta', text: 'Zeig mir, dass deine Linsen klar genug für die Sternwarte sind.', items: { linse: 20 } },
      { from: 'Uhrmacher Kaspar', text: 'Mit zwei Linsen in einem Rohr ist der Mond ganz nah.', items: { fernrohr: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Sternwarte steht! Für den Turm fehlen noch Steinplatten, Sternenuhren und Fernrohre.', items: { steinplatte: 300, sternenuhr: 3, fernrohr: 3 } },
      { from: 'Magier Ambrosius', text: 'Der Staub vom Linsenschleifen glitzert wie Sternenlicht. Sammle ihn für mich, ich habe eine Idee.', items: { kristallsand: 50, heiltrank: 6 } },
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
      'Am Waldrand, wo im Schatten der Farn wächst, richtet Ambrosius eine Zauberei ein. Er will die zwei mächtigsten Tränke des Tals brauen.',
    teacher: { from: 'Magier Ambrosius', text: 'Im Schatten des Waldes wächst Farn. Wofür ich ihn brauche, fällt mir gleich wieder ein.' },
    cost: 22500,
    quests: [
      { from: 'Magier Ambrosius', text: 'Säe Farn in deinen Beeten und bring mir die Wedel, frisch geerntet.', items: { farnwedel: 100 } },
      { from: 'Heilerin Agnes', text: 'Ein Lebenstrank gibt den Kranken ihre ganze Kraft zurück.', items: { lebenstrank: 8 } },
      { from: 'Magier Ambrosius', text: 'Traumtrank und Kristallsand ergeben den Manatrank. Er schenkt jedem Zauberer neue Kraft.', items: { manatrank: 8 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Herzog kommt zum Fest der Zauberei. Gefällt ihm, was er sieht, werden wir eine Stadt.', items: { lebenstrank: 5, manatrank: 5, fernrohr: 5 } },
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
      'Der Herzog will eine Karte des ganzen Tals. Kaspar baut eine Werkstatt für Messinstrumente, und überall im Ort wird Neues gebraucht.',
    teacher: { from: 'Uhrmacher Kaspar', text: 'Mit Instrumenten vermessen wir das ganze Tal, Feld für Feld.' },
    cost: 25000,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Zuerst Lupen für die feinen Arbeiten, dann Astrolabien, Sternenuhr und Fernrohr in einem Gerät.', items: { astrolabium: 3, lupe: 10 } },
      { from: 'Bürgermeisterin Hilde', text: 'Der Herzog will eine Karte des Tals, bevor er das Stadtrecht unterschreibt.', items: { messtisch: 4 } },
      { from: 'Schmied Konrad', text: 'Die Gassen sind nachts dunkel. An jede Ecke gehört eine Laterne.', items: { laterne: 20 } },
      { from: 'Heilerin Agnes', text: 'Ich gehe jetzt zu den Kranken nach Hause. In einer Heilertasche habe ich alles dabei.', items: { heilertasche: 6 } },
      { from: 'Magier Ambrosius', text: 'Meine Zauberbücher brauchen eine Truhe mit einem richtigen Schloss.', items: { schatztruhe: 2 } },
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
      'Ambrosius baut am Ortsrand einen Turm und verspricht, die Werkstätten zu verzaubern. Jakob eröffnet eine Kunstschreinerei.',
    teacher: { from: 'Magier Ambrosius', text: 'Ein Turm für meine Zauber und daneben eine Küche für Elixiere. Dann kann ich auch eure Werkstätten verzaubern.' },
    cost: 27500,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Das Rathaus bekommt Standuhren, so hoch wie ein Mann. Aus meinen Uhrwerken werden Spieluhren für den Jahrmarkt.', items: { standuhr: 2, spieluhr: 6 } },
      { from: 'Zimmermann Jakob', text: 'Im Gasthaus sollen die Gäste gut schlafen. Auf jedes Zimmer kommt ein Korb mit Kissen und Traumtrank.', items: { gutenachtkorb: 5 } },
      { from: 'Magier Ambrosius', text: 'Lebenstrank und Manatrank in einem Glas ergeben den Trank der Jugend. Ich brauche ihn für meinen Turm.', items: { jugendtrank: 3 } },
      { from: 'Heilerin Agnes', text: 'Ich reise in die Nachbardörfer. In eine Reiseapotheke passen Heilertasche und Lebenstrank.', items: { reiseapotheke: 3 } },
      { from: 'Bürgermeisterin Hilde', text: 'Aus Kaspars Messungen wird die erste Landkarte des Tals. Der Herzog bekommt ein Exemplar.', items: { landkarte: 3, tinte: 20 } },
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
      'Die neuen Häuser sollen Ziegeldächer bekommen, am Ufer liegt guter Lehm. Berta gräbt eine Lehmgrube und stellt eine Drehscheibe auf.',
    teacher: { from: 'Steinmetzin Berta', text: 'Ton ist weicher Stein. Ich zeig dir die Lehmgrube und die Töpferei.' },
    cost: 30000,
    quests: [
      { from: 'Bürgermeisterin Hilde', text: 'Strohdächer brennen beim kleinsten Funken. Die neuen Häuser bekommen Ziegeldächer.', items: { ziegel: 800 } },
      { from: 'Steinmetzin Berta', text: 'Jeder im Ort braucht Töpfe für Mehl, Wasser und Eingemachtes.', items: { tontopf: 300 } },
      { from: 'Zimmermann Jakob', text: 'Ich will einen Kachelofen in die Werkstatt. Ja, aus Ton. Sag Berta nichts.', items: { kachel: 150, ziegel: 400 } },
      { from: 'Magier Ambrosius', text: 'In meinem Turm ist es dunkel. Öllampen brennen die ganze Nacht und Räucherwerk klärt die Luft.', items: { oellampe: 100, raeucherwerk: 30 } },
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
      'Händler aus den Bergen bringen Stahlerz über den Fluss. Konrad baut am Ufer eine Schleiferei mit einem großen Schleifstein.',
    teacher: { from: 'Schmied Konrad', text: 'Stahl ist härter als Eisen und hält eine Schneide. Gertrud ist übrigens auch aus Stahl.' },
    cost: 32500,
    quests: [
      { from: 'Schmied Konrad', text: 'Schmelz mir Stahlbarren. In der Schmiede ziehen wir dann Draht daraus.', items: { stahlbarren: 200, stahldraht: 50 } },
      { from: 'Schmied Konrad', text: 'Der Schleifstein dreht sich! Jeder im Ort will ein eigenes Messer.', items: { messer: 200 } },
      { from: 'Zimmermann Jakob', text: 'Weißt du noch, meine ersten Bretter, {name}? Mit einem Hobel aus Stahl werden sie endlich glatt.', items: { hobel: 150 } },
      { from: 'Heilerin Agnes', text: 'Mit feinen Nadeln nähe ich Wunden, mit der Schere schneide ich die Verbände zu.', items: { naehnadeln: 150, schere: 10 } },
    ],
  },
  // v0.73.0: Level 23 (Entwurf v0.72.1, Tobias, Chat 43: „1. gerne die
  // längeren. 2. passt so 3. gerne so wie du planst“). Längere Straßen aus
  // Waren, die es schon gibt (Tobias, Chat 42): Agnes' Badestube verbindet Ton,
  // Stahl, Holz und Kräuter – Salbe, Rasierzeug, Nähzeug, Badertasche; dazu
  // Zwirn in der Webstube und Werkzeugkisten in der Kunstschreinerei.
  // Kein neuer Bewohner: Agnes (Erde) führt das Badehaus. Gold und Zeit je ×1,2
  // gegenüber Level 22, dazu rund 21 Pflanzen (vor allem Ringelblumen).
  // Aufstieg 35.000 Gold, kein Geschenk; je Seite ein 8. Flächenstreifen für
  // 100.000 Gold (data/land.js).
  23: {
    name: 'Das Badehaus',
    story:
      'Wer den ganzen Tag an Ofen, Esse und Drehscheibe steht, will abends ins warme Wasser. Agnes baut am Fluss ein Badehaus.',
    teacher: { from: 'Heilerin Agnes', text: 'Am Fluss baue ich ein Badehaus, zum Baden, Rasieren und Wundenversorgen.' },
    cost: 35000,
    quests: [
      { from: 'Heilerin Agnes', text: 'Ringelblumensalbe hilft bei Schrammen, Blasen und rissigen Händen. Im Badehaus brauche ich jeden Tag einen Topf davon.', items: { salbe: 100 } },
      { from: 'Bürgermeisterin Hilde', text: 'Das Becken im Badehaus wird gekachelt. Und bevor der Herzog wiederkommt, ist jeder im Ort ordentlich rasiert.', items: { rasierzeug: 50, kachel: 100 } },
      { from: 'Zimmermann Jakob', text: 'Auf den Baustellen liegt mein Werkzeug überall herum. Jede bekommt eine Kiste mit Hobel und Messer.', items: { werkzeugkiste: 80 } },
      { from: 'Heilerin Agnes', text: 'Wer Wunden näht, braucht Nadel, Zwirn und Schere griffbereit. Eine Tasche für jeden Weg zu den Kranken.', items: { badertasche: 8, naehzeug: 20 } },
    ],
  },
  // v0.76.0: Level 24 (Entwurf v0.75.2, Leitlinie „Hauptstraße“, Tobias,
  // Chat 45: „Die neuen Level gefallen mir deutlich besser. So werden die
  // Straßen länger“; „die 18,5h finde ich ganz gut fürs erste“). Stahl und Ton
  // hängen an den alten Grundteilen: Konrads Drahtzieherei (Federwerk, Kette),
  // Schmelztiegel in der Töpferei, Kaspars Meisterwerkstatt (Taschenuhr aus
  // Uhrwerk und Federwerk, Halsuhr). Stufe 3–6, Aufträge 74.454 Gold, 18,5 h
  // Maschinenzeit (Level 23: 20,2 h). Aufstieg 37.500 Gold, kein Geschenk; je
  // Seite ein 9. Flächenstreifen für 125.000 Gold (data/land.js).
  24: {
    name: 'Die Drahtzieherei',
    story:
      'Kaspar will Uhren bauen, die in jede Tasche passen. Dafür braucht er Federn aus feinem Stahldraht, und Konrad richtet eine Drahtzieherei ein.',
    teacher: { from: 'Schmied Konrad', text: 'Durch immer engere Löcher gezogen, wird Stahl zu feinem Draht. Daraus winde ich Federn und biege Ketten.' },
    cost: 37500,
    quests: [
      { from: 'Schmied Konrad', text: 'Guter Stahl schmilzt im Tiegel. Berta mischt Steinmehl in den Ton, dann halten die Tiegel die Hitze aus.', items: { schmelztiegel: 80 } },
      { from: 'Uhrmacher Kaspar', text: 'Eine Uhr für die Tasche, {name}! Statt eines Gewichts treibt sie ein Federwerk an.', items: { taschenuhr: 10 } },
      { from: 'Schmied Konrad', text: 'Am Brunnen, am Stadttor und an der Fähre reißen die alten Seile. Ketten aus Stahl halten viel länger.', items: { kette: 12 } },
      { from: 'Bürgermeisterin Hilde', text: 'Die Ratsherren bekommen Uhren an einer Kette um den Hals. Dann kommt keiner mehr zu spät zur Sitzung.', items: { halsuhr: 7 } },
    ],
  },
  // v0.77.0: Level 25 (Entwurf v0.76.1, Tobias, Chat 46: „Ja, passt alles
  // so“). Ende von Kapitel 4: Der Herzog verleiht das Stadtrecht. Papier in
  // der Webstube, Kaspars Buchbinderei (Buch, Kettenbuch, Stadtchronik),
  // Konrads Gießerei (Ratsglocke), die Rathausuhr in der Meisterwerkstatt.
  // Die Landkarten-Straße und die Räderuhr hängen damit an Stahl und Ton.
  // Stufe 2–9, Aufträge 90.242 Gold, 18,3 h Maschinenzeit (Level 24: 18,5 h).
  // Aufstieg 40.000 Gold, kein Geschenk; je Seite ein 10. Flächenstreifen für
  // 150.000 Gold (data/land.js).
  25: {
    name: 'Das Stadtrecht',
    story:
      'Der Herzog kommt, um uns das Stadtrecht zu verleihen. Eine Stadt braucht ein Rathaus mit Glocke und Uhr, Ratsbücher und eine Chronik. Agnes macht Papier aus Flachs, Kaspar bindet die Bücher.',
    teacher: { from: 'Uhrmacher Kaspar', text: 'Papier aus Flachs, zwischen zwei Holzdeckel gebunden. So hält eine Chronik hundert Jahre.' },
    cost: 40000,
    quests: [
      { from: 'Uhrmacher Kaspar', text: 'Der Rat braucht Bücher für Gesetze, Steuern und Urteile. Die wichtigen kommen an eine Kette, sonst nimmt sie jemand mit nach Hause.', items: { buch: 50, kettenbuch: 10 } },
      { from: 'Schmied Konrad', text: 'Eine Stadt braucht Glocken: am Rathaus, am Tor und am Hafen. Ich gieße sie aus Tiegelstahl und hänge sie an Ketten.', items: { ratsglocke: 15 } },
      { from: 'Bürgermeisterin Hilde', text: 'Eine Uhr am Rathaus, die die Stunden schlägt. Dann hört jeder, wann die Sitzung anfängt, auch die Ratsherren ohne Halsuhr.', items: { rathausuhr: 6 } },
      { from: 'Bürgermeisterin Hilde', text: 'Ich schreibe die Chronik unserer Stadt, mit der Karte des Tals vorn. Eine für das Rathaus, eine für den Herzog und je eine für die Zünfte.', items: { stadtchronik: 6 } },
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
