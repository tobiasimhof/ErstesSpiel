# Waren und Rezepte

> Gehört zu `docs/SPIEL.md`. Nur lesen, wenn wir an Inhalten arbeiten (neues Level, Preise, Baukosten, Rezepte). Alle Zahlen sind Platzhalter – maßgeblich sind die Datentabellen in `src/core/data/`. Bei jeder Änderung den Text **ersetzen**, nicht ergänzen.

- **Feste Preise** in einem Maßstab, der zum Mittelalter passt (Tobias): Ein Holzblock kostet 1 Gold, ein Zirkel 662. Regel: Blöcke bringen etwa 9 % mehr, als der Rohstoff kostet; jede weitere Stufe rund 20 % mehr als ihre Zutaten – so macht man beim Verkaufen nie Minus. Holz und Stein kosten und bringen gleich viel, Eisen viermal so viel. Ein Test prüft die Stufen.

| Ware | Herstellung | Zeit | Wert (Gold) |
|---|---|---|---|
| Holzstamm | Händler (ab Level 1) | – | 183 (Kauf) |
| Felsbrocken | Händler (ab Level 2) | – | 183 (Kauf) |
| Eisenerz | Händler (ab Level 3) | – | 732 (Kauf) |
| Holzblock / Steinblock | Holzfällerlager / Steinbruch | 4,5 s je Stück | 1 |
| Eisenbarren | Schmelzhütte | 4,5 s je Stück | 4 |
| Holzplatte / Holzstab | Sägewerk: 5 Holzblöcke → 1 | 5 s | 6 |
| Steinplatte / Stein-Zahnrad | Steinmetz: 5 Steinblöcke → 1 | 5 s | 6 |
| Eisenblech / Eisenstange | Schmiede: 5 Eisenbarren → 1 | 5 s | 24 |
| Zahnradwelle | Zimmerei: 10 Holzstäbe + 5 Stein-Zahnräder | 20 s | 108 |
| Räderwerk | Zimmerei: 10 Stein-Zahnräder + 5 Holzstäbe | 20 s | 108 |
| Verstärkte Holzplatte | Zimmerei: 10 Holzplatten + 5 Eisenstangen | 20 s | 216 |
| Scharnier | Feinschmiede: 10 Eisenbleche + 5 Eisenstangen | 20 s | 432 |
| Schlüssel | Feinschmiede: 10 Eisenstangen + 5 Eisenbleche | 20 s | 432 |
| Zirkel | Feinschmiede: 1 Scharnier + 5 Eisenstangen | 30 s | 662 |
| Gewichtstein | Schlosserei: 10 Steinplatten + 5 Eisenstangen | 20 s | 216 |
| Uhrwerk | Schlosserei: 1 Zahnradwelle + 1 Räderwerk | 30 s | 259 |
| Vorhängeschloss | Schlosserei: 1 Scharnier + 1 Räderwerk | 30 s | 648 |
| Leinsamen | Händler (ab Level 7) | – | 320 (Kauf) |
| Flachspflanze | Beet: 1 Leinsamen | 30 min | – (nicht verkäuflich, wird eingelegt) |
| Flachsfaser | Erntebank: 1 Flachspflanze → 50 | 12 s je Stück | 8 |
| Verband | Webstube: 5 Flachsfasern → 1 | 10 s | 48 |
| Ringelblumensamen | Händler (ab Level 8) | – | 500 (Kauf) |
| Ringelblume | Beet: 1 Ringelblumensamen | 30 min | – (nicht verkäuflich, wird eingelegt) |
| Ringelblüte (getrocknet) | Erntebank: 1 Ringelblume → 50 | 12 s je Stück | 12 |
| Heilverband | Kräuterstube: 1 Verband + 5 Ringelblüten | 20 s | 130 |
| Kräuterkompresse | Kräuterstube: 10 Flachsfasern + 5 Ringelblüten | 20 s | 168 |
| Holzkohle | Ofen: 1 Holzstamm → 100 | 9 s je Stück | 2 |
| Zeichenbrett | Schreibstube: 1 Verstärkte Holzplatte + 10 Flachsfasern (mit Leinen bespannt) | 20 s | 355 |
| Reißzeug | Schreibstube: 1 Zirkel + 10 Holzkohle (Zirkel und Zeichenkohle im Etui) | 30 s | 818 |
| Schafgarbensamen | Händler (ab Level 10) | – | 660 (Kauf) |
| Schafgarbe | Beet: 1 Schafgarbensamen | 30 min | – (nicht verkäuflich, wird eingelegt) |
| Schafgarbenblüte | Erntebank: 1 Schafgarbe → 50 | 12 s je Stück | 16 |
| Wundverband | Kräuterstube: 1 Heilverband + 5 Schafgarbenblüten (stillt Blut) | 20 s | 252 |
| Räderuhr | Uhrmacherei: 1 Uhrwerk + 1 Gewichtstein (Uhr mit Gewichtsantrieb) | 60 s | 570 |
| Kastenschloss | Uhrmacherei: 1 Vorhängeschloss + 1 Schlüssel (Schloss mit passendem Schlüssel) | 60 s | 1.296 |
| Sternenuhr | Uhrmacherei: 1 Uhrwerk + 1 Zirkel (zeigt Sonne, Mond und Sterne) | 60 s | 1.105 |
| Kamillensamen | Händler (ab Level 12) | – | 830 (Kauf) |
| Kamille | Beet: 1 Kamillensamen | 30 min | – (nicht verkäuflich, wird eingelegt) |
| Kamillenblüte | Erntebank: 1 Kamille → 50 | 12 s je Stück | 20 |
| Kräutermischung | Apotheke: 5 Schafgarbenblüten + 5 Kamillenblüten (Grundlage für die Tränke) | 20 s | 216 |
| Kamillenkissen | Apotheke: 10 Flachsfasern + 5 Kamillenblüten (zum Schlafen) | 20 s | 216 |
| Heilpäckchen | Apotheke: 1 Wundverband + 1 Kräuterkompresse (für Reisende) | 30 s | 504 |
| Reißbrett | Schreibstube: 1 Zeichenbrett + 1 Reißzeug (das Arbeitsbrett des Baumeisters) | 60 s | 1.408 |
| Sand | Händler (ab Level 13), ein Sack feiner Flusssand | – | 1.100 (Kauf) |
| Glas | Ofen: 1 Sand → 100 (Glas gibt es nur dort) | 9 s je Stück | 12 |
| Fläschchen | Schmiede: 5 Glas → 1 (das Gefäß für die Tränke) | 30 s | 72 |
| Mörser | Zimmerei: 1 Steinplatte + 5 Holzstäbe (Schale aus Stein, Stößel aus Holz) | 10 s | 43 |
| Tinktur | Apotheke: 1 Fläschchen + 1 Kräutermischung (die Grundzutat aller Tränke) | 30 s | 346 |
| Traumtrank | Zauberkessel: 1 Tinktur + 5 Kamillenblüten, Feuer 5 Holzkohle (bauchiges Fläschchen mit lila Trank) | 60 s | 547 |
| Heilpuder | Kräutermühle: 5 Ringelblüten (Leinensäckchen mit goldgelbem Pulver) | 15 s | 72 |
| Heiltrank | Zauberkessel: 1 Tinktur + 2 Heilpuder, Feuer 5 Holzkohle (Fläschchen mit rotem Trank) | 60 s | 600 |
| Linse | Steinmetz: 10 Glas, geschliffen (runde, flache Glasscheibe) | 30 s | 144 |
| Kristallsand | Steinmetz: 5 Glas, gemahlen (glitzernde helle Körner; Zutat des Manatranks) | 10 s | 72 |
| Fernrohr | Uhrmacherei: 2 Linsen + 10 Eisenbleche (Eisenrohr mit Messingringen) | 60 s | 634 |
| Farnsporen | Händler (ab Level 18; Farne haben Sporen statt Samen) | – | 1.000 (Kauf) |
| Farn | Beet: 1 Farnsporen | 30 min | – (nicht verkäuflich, wird eingelegt) |
| Farnwedel | Erntebank: 1 Farn → 50 (grüner, gefiederter Wedel) | 12 s je Stück | 24 |
| Lebenstrank | Zauberkessel: 1 Heiltrank + 5 Farnwedel, Feuer 5 Holzkohle (Fläschchen mit grünem Trank) | 90 s | 876 |
| Manatrank | Zauberkessel: 1 Traumtrank + 2 Kristallsand, Feuer 5 Holzkohle (Fläschchen mit blauem Trank) | 90 s | 841 |
| Astrolabium | Instrumentenbau: 1 Sternenuhr + 1 Fernrohr (Messingscheibe mit blauer Sternenscheibe und Zeiger) | 90 s | 2.087 |
| Messtisch | Instrumentenbau: 1 Reißbrett + 1 Fernrohr (Zeichenbrett auf drei Beinen mit Fernrohr) | 90 s | 2.450 |
| Lupe | Instrumentenbau: 1 Linse + 5 Eisenstangen (Linse in Eisenring mit Holzgriff) | 30 s | 317 |
| Heilertasche | Kräuterstube: 1 Heilpäckchen + 2 Mörser (Ledertasche mit grünem Kreuz) | 30 s | 708 |
| Schatztruhe | Schlosserei: 1 Kastenschloss + 5 Verstärkte Holzplatten (Truhe mit Eisenbändern und Schloss) | 60 s | 2.851 |
| Laterne | Feinschmiede: 5 Eisenbleche + 5 Glas (Eisengehäuse mit leuchtendem Glas) | 20 s | 216 |
| Standuhr | Kunstschreinerei: 1 Räderuhr + 3 Verstärkte Holzplatten (hohes Holzgehäuse, Zifferblatt, goldenes Pendel) | 90 s | 1.462 |
| Spieluhr | Kunstschreinerei: 1 Uhrwerk + 5 Holzplatten (Holzkästchen mit goldener Walze und Kurbel) | 45 s | 347 |
| Gute-Nacht-Korb | Elixierküche: 1 Kamillenkissen + 1 Traumtrank (Weidenkorb mit Kissen und lila Trank) | 60 s | 916 |
| Trank der Jugend | Elixierküche: 1 Lebenstrank + 1 Manatrank (Fläschchen mit goldenem Trank) | 90 s | 2.060 |
| Reiseapotheke | Elixierküche: 1 Heilertasche + 1 Lebenstrank (heller Kasten mit rotem Kreuz) | 60 s | 1.901 |
| Tinte | Schreibstube: 1 Fläschchen + 10 Holzkohle (dunkles Tintenfass mit Feder) | 20 s | 110 |
| Landkarte | Instrumentenbau: 1 Messtisch + 2 Tinte (Pergament mit Fluss, Weg und Siegel) | 90 s | 3.204 |
| Tonerde | Händler (ab Level 21), eine Fuhre feuchter Lehm vom Flussufer (Korb mit rotbraunem Lehm) | – | 732 (Kauf, wie Eisenerz) |
| Tonklumpen | Lehmgrube: 1 Tonerde → 200 (weicher, rotbrauner Klumpen) | 4,5 s je Stück | 4 |
| Ziegel | Ofen: 1 Tonerde → 100 (länglicher Backstein in Ziegelrot; das neue Baumaterial) | 9 s je Stück | 8 |
| Tontopf | Töpferei: 5 Tonklumpen (bauchiger Topf aus Terrakotta) | 5 s | 24 |
| Kachel | Töpferei: 5 Tonklumpen + 2 Glas als Glasur (quadratische Ofenkachel, blaugrün glasiert) | 20 s | 53 |
| Öllampe | Töpferei: 1 Tontopf + 5 Flachsfasern als Docht (flache Tonlampe mit Flamme) | 20 s | 77 |
| Räucherwerk | Elixierküche: 1 Tontopf + 1 Kräutermischung (Tonschale mit Kräutern, Glut und Rauch) | 30 s | 288 |
| Stahlerz | Händler (ab Level 22), dunkler Fels mit hellen Glitzerpunkten | – | 2.200 (Kauf, dreimal Eisenerz) |
| Stahlbarren | Schmelzhütte: 1 Stahlerz → 200 (heller und bläulicher als der Eisenbarren) | 4,5 s je Stück | 12 |
| Stahldraht | Schmiede: 5 Stahlbarren (eine Drahtrolle) | 5 s | 72 |
| Klinge | Schleiferei: 5 Stahlbarren, geschmiedet und geschliffen (Klinge ohne Griff) | 5 s | 72 |
| Messer | Schleiferei: 1 Klinge + 2 Holzstäbe als Griff (Holzgriff mit zwei Nieten) | 30 s | 101 |
| Nähnadeln | Schleiferei: 1 Stahldraht → 5, die Spitzen geschliffen (Nadelbrief aus Papier) | 15 s | 17 je Stück |
| Schere | Schleiferei: 2 Klingen + 1 Scharnier als Gelenk (gekreuzte Klingen, runde Griffe) | 60 s | 691 |
| Hobel | Kunstschreinerei: 1 Klinge + 2 Holzplatten (Holzklotz mit Klinge, Knauf und Griff) | 45 s | 101 |
| Zwirn | Webstube: 5 Flachsfasern, gedreht (Holzspule mit hellem Leinenfaden) | 10 s | 48 |
| Salbe | Badestube: 1 Tontopf + 1 Heilpuder (kleiner Tontiegel mit goldgelber Ringelblumensalbe) | 20 s | 115 |
| Nähzeug | Badestube: 5 Nähnadeln + 2 Zwirn, zum Nähen von Wunden (Leinenrolle mit Nadeln und Zwirnspule) | 30 s | 217 |
| Rasierzeug | Badestube: 1 Messer + 1 Salbe (Rasiermesser mit Holzgriff neben einem Salbentiegel) | 45 s | 259 |
| Werkzeugkiste | Kunstschreinerei: 1 Hobel + 1 Messer, die Kiste baut die Schreinerei (offene Holzkiste mit Tragegriff) | 45 s | 242 |
| Badertasche | Badestube: 1 Schere + 1 Nähzeug (brauner Lederbeutel mit Messingschnalle, oben die Griffe einer Schere) | 60 s | 1.090 |
| Federwerk | Drahtzieherei: 10 Stahldraht als Feder + 5 Eisenbleche als Gehäuse (flaches Federhaus aus Eisenblech, darin die aufgewundene Feder) | 20 s | 1.008 |
| Kette | Drahtzieherei: 10 Stahldraht + 5 Eisenstangen (fünf Glieder aus Stahldraht, abwechselnd liegend und stehend) | 20 s | 1.008 |
| Schmelztiegel | Töpferei: 10 Tontöpfe + 5 Steinplatten als Steinmehl, damit er die Hitze aushält (grauer Tiegel mit Ausguss und Glut) | 20 s | 324 |
| Taschenuhr | Meisterwerkstatt: 1 Uhrwerk + 1 Federwerk (liegt flach: goldenes Gehäuse, helles Zifferblatt, Krone und Bügel) | 60 s | 1.520 |
| Halsuhr | Meisterwerkstatt: 1 Taschenuhr + 1 Kette (kleinere Taschenuhr an einer langen Kette, die als Schlaufe daneben liegt) | 45 s | 3.034 |
| Papier | Webstube: 5 Flachsfasern → 10 Blatt, aus Leinenfasern geschöpft (kleiner Stapel heller Blätter mit roter Banderole) | 10 s | 5 |
| Buch | Buchbinderei: 10 Papier + 5 Holzplatten als Deckel (braunes Buch mit hellem Schnitt) | 20 s | 96 |
| Kettenbuch | Buchbinderei: 1 Buch + 1 Kette, damit es im Rathaus bleibt (dunkelrotes Buch mit Kette und Ring) | 30 s | 1.325 |
| Ratsglocke | Gießerei: 1 Schmelztiegel + 1 Kette, aus Tiegelstahl gegossen (Bronzeglocke mit Krone, Klöppel und zwei Kettengliedern) | 60 s | 1.598 |
| Rathausuhr | Meisterwerkstatt: 1 Ratsglocke + 1 Räderuhr (Holzgehäuse mit Zifferblatt, oben die Glocke unter einem Dach) | 60 s | 2.602 |
| Stadtchronik | Buchbinderei: 1 Landkarte + 1 Kettenbuch, Stufe 9 (dickes Buch mit der Karte des Tals vorn, Messingecken und rotem Siegel) | 90 s | 5.435 |

- Rohstoffe und Pflanzen kommen nicht aufs Band und nicht ins Lagerhaus; man legt sie direkt ins Gebäude. Pflanzen kann man nicht kaufen und nicht verkaufen.
- **Aussehen der Kräuter** (`bloom` in `data/items.js`): Flachs hohe Halme mit kleinen blauen Blüten, Ringelblume eine große orange Blüte mit braunem Knopf, Schafgarbe ein flacher weißer Schirm aus Pünktchen über gefiederten Blättern, Kamille Gänseblümchen mit dickem gelbem Knopf, Farn gefiederte grüne Wedel ohne Blüte mit hellgrünen, eingerollten jungen Spitzen. Samen (beim Farn die Sporen) sind eine Tüte in ihrer Farbe mit dem Bild der Pflanze (`grows`).
- **Rechenbeispiele:** 1 Holzstamm (183) → 200 Holzblöcke (200) → 40 Teile (240); im Ofen → 100 Holzkohle (200) → mit 10 Zirkeln 10 Reißzeuge (8.180). 1 Sand (1.100) → im Ofen 100 Glas (1.200) → 20 Fläschchen (1.440); ein Ofen mit Sand reicht für 80 Fläschchen pro Stunde, eine Schmiede (30 s je Fläschchen) verarbeitet das Glas von 1,5 Öfen. 1 Eisenerz (732) → 200 Eisenbarren (800) → 40 Teile (960). 1 Leinsamen (320) → 50 Fasern (400) → 10 Verbände (480). 1 Tonerde (732) → in der Lehmgrube 200 Tonklumpen (800) → 40 Tontöpfe (960); im Ofen 100 Ziegel (800). 1 Stahlerz (2.200) → 200 Stahlbarren (2.400) → 40 Klingen (2.880) → mit 80 Holzstäben 40 Messer (4.040); eine Schleiferei (5 s je Klinge) macht in 15 Minuten 180 Klingen, braucht also das Stahlerz von 4,5 Schmelzhütten (Leitlinie „Hauptstraße“, Weg A: Töpfe, Stahldraht und Klingen so schnell wie Platten und Bleche). 1 Holzstamm + 1 Felsbrocken ergeben etwa 5 Zahnradwellen oder Räderwerke. 1 Beet Flachs + 1 Beet Ringelblumen = genau 10 Heilverbände; 10 Kräuterkompressen brauchen 2 Flachspflanzen und 1 Ringelblume. 3 Beete versorgen eine Erntebank (3 × 10 Minuten = eine Wachszeit). 1 Leinsamen + 1 Ringelblumensamen + 1 Schafgarbensamen (1.480) → 10 Wundverbände (2.520). 1 Schafgarbensamen + 1 Kamillensamen (1.490) → genau 10 Kräutermischungen (2.160). Ein Ofen macht 400 Holzkohle pro Stunde – genug Feuer für 80 Traumtränke; ein Kessel braut 60 pro Stunde, wenn genug Tinktur und Kamille kommen.
- Verwendung: Jedes Grundteil wird von mindestens einem Kombi-Rezept gebraucht (die Steinplatte vom Gewichtstein); Eisen etwas mehr als Holz und Stein, weil es mehr bringt. Der Verband ist für Wunden, die Kräuterkompresse für Prellungen und Schwellungen, der Wundverband (mit Schafgarbe) stillt Blut; die Kamille beruhigt und hilft beim Schlafen.
