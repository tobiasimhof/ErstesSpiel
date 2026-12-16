# Zahlen

> **Automatisch erzeugt** mit `node tools/zahlen.mjs` aus den Datentabellen (`src/core/data/`) – nicht von Hand ändern. Ein Test prüft, dass diese Seite zu den Tabellen passt. Gehört zu `docs/inhalte/`; nur lesen, wenn wir Zahlen festlegen (neue Level, Preise, Mengen, Baukosten).

**So wird gerechnet:** alles je Stück und ohne Wege auf den Bändern. *Rohstoffe darin:* rückwärts bis zu dem, was man beim Händler kauft (Samen für Pflanzen). *Maschinenzeit:* alle Sekunden, die Rohstoff-Gebäude und Maschinen arbeiten (die Zeit im Beet zählt nicht, sie steht unter *Pflanzen*: je 30 Minuten). *Engpass:* Steht für jeden Schritt genau ein Gebäude bereit (eine Straße, je Pflanze ein Beet), bestimmt der langsamste Schritt das Tempo – mehr Gebäude für diesen Schritt machen die Straße schneller. *Theken:* Jeder Kunde kauft 1 Stück.

## Je Level: die Aufträge

| Level | Aufträge: Waren | Gold beim Abgeben | Erfahrung | Rohstoffe darin | Rohstoffe kosten | Pflanzen | Maschinenzeit | Engpass (eine Straße) | Sprung zum Level davor |
|---|---|---|---|---|---|---|---|---|---|
| 1 Die ersten Hütten | 15 Holzplatten + 30 Holzstäbe | 270 | 81 | 1,1 Holzstämme | 206 | – | 21 min | 17 min (Holzfällerlager: Holzstamm) | – |
| 2 Wege und Brunnen | 30 Steinplatten + 10 Stein-Zahnräder + 10 Holzstäbe | 300 | 90 | 0,25 Holzstämme, 1 Felsbrocken | 229 | – | 23 min | 15 min (Steinbruch: Felsbrocken) | Gold ×1,1, Zeit ×1,1 |
| 3 Die Dorfschmiede | 15 Eisenstangen + 5 Eisenbleche + 10 Holzplatten | 540 | 162 | 0,25 Holzstämme, 0,5 Eisenerz | 412 | – | 14 min | 7,5 min (Schmelzhütte: Eisenerz) | Gold ×1,8, Zeit ×0,6 |
| 4 Die Mühle am Fluss | 6 Zahnradwellen + 12 Räderwerke + 2 Verstärkte Holzplatten | 2.376 | 714 | 3,5 Holzstämme, 3,8 Felsbrocken, 0,25 Eisenerz | 1.510 | – | 2,4 h | 56 min (Steinbruch: Felsbrocken) | Gold ×4,4, Zeit ×10,5 |
| 5 Die ersten Händler | 5 Scharniere + 5 Schlüssel + 1 Zirkel | 4.982 | 1.495 | 4,3 Eisenerz | 3.111 | – | 1,4 h | 1,1 h (Schmelzhütte: Eisenerz) | Gold ×2,1, Zeit ×0,6 |
| 6 Das Dorftor | 8 Gewichtsteine + 6 Vorhängeschlösser + 2 Uhrwerke | 6.134 | 1.840 | 1,5 Holzstämme, 4,3 Felsbrocken, 3,3 Eisenerz | 3.431 | – | 3 h | 1,1 h (Steinbruch: Felsbrocken) | Gold ×1,2, Zeit ×2,2 |
| 7 Die Heilstube | 40 Verbände + 100 Flachsfasern | 2.720 | 816 | 6 Leinsamen | 1.920 | 6 | 1,1 h | 3 h (Beet: Flachspflanze) | Gold ×0,4, Zeit ×0,4 |
| 8 Der Kräutergarten | 50 Ringelblüten + 15 Heilverbände + 5 Kräuterkompressen + 20 Verbände | 4.350 | 1.305 | 4,5 Leinsamen, 3 Ringelblumensamen | 2.940 | 7,5 | 1,5 h | 2,3 h (Beet: Flachspflanze) | Gold ×1,6, Zeit ×1,3 |
| 9 Die Schreibstube | 50 Holzkohle + 7 Zeichenbretter + 2 Reißzeuge + 10 Heilverbände | 5.521 | 1.657 | 2,5 Holzstämme, 1,9 Eisenerz, 2,4 Leinsamen, 1 Ringelblumensamen | 3.089 | 3,4 | 2,1 h | 1,2 h (Beet: Flachspflanze) | Gold ×1,3, Zeit ×1,4 |
| 10 Das Spital | 50 Schafgarbenblüten + 13 Wundverbände + 2 Vorhängeschlösser + 10 Kräuterkompressen | 7.052 | 2.116 | 0,25 Holzstämme, 0,5 Felsbrocken, 0,75 Eisenerz, 3,3 Leinsamen, 2,3 Ringelblumensamen, 2,3 Schafgarbensamen | 4.410 | 7,9 | 2,1 h | 1,7 h (Beet: Flachspflanze) | Gold ×1,3, Zeit ×1 |
| 11 Die Uhrmacherei | 4 Räderuhren + 2 Kastenschlösser + 1 Sternenuhr + 10 Wundverbände | 8.497 | 2.550 | 2,1 Holzstämme, 3,4 Felsbrocken, 2,5 Eisenerz, 1 Leinsamen, 1 Ringelblumensamen, 1 Schafgarbensamen | 4.317 | 3 | 3,4 h | 51 min (Steinbruch: Felsbrocken) | Gold ×1,2, Zeit ×1,7 |
| 12 Die Apotheke | 50 Kamillenblüten + 10 Kräutermischungen + 5 Kamillenkissen + 4 Heilpäckchen + 2 Reißbretter | 9.072 | 2.722 | 0,7 Holzstämme, 1,3 Eisenerz, 2,6 Leinsamen, 0,8 Ringelblumensamen, 1,4 Schafgarbensamen, 2,5 Kamillensamen | 5.274 | 7,3 | 2,1 h | 1,3 h (Beet: Flachspflanze) | Gold ×1,1, Zeit ×0,6 |
| 13 Die Glashütte | 150 Glas + 45 Fläschchen + 2 Sternenuhren + 15 Kräutermischungen | 10.490 | 3.147 | 0,75 Holzstämme, 0,75 Felsbrocken, 1 Eisenerz, 1,5 Schafgarbensamen, 1,5 Kamillensamen, 3,8 Sand | 7.367 | 3 | 2,8 h | 56 min (Ofen: Sand) | Gold ×1,2, Zeit ×1,3 |
| 14 Die Tinktur | 35 Mörser + 25 Tinkturen + 10 Räderwerke + 8 Wundverbände | 13.251 | 3.976 | 5,6 Holzstämme, 3,4 Felsbrocken, 0,8 Leinsamen, 0,8 Ringelblumensamen, 3,3 Schafgarbensamen, 2,5 Kamillensamen, 1,3 Sand | 7.931 | 7,4 | 5,1 h | 1,7 h (Beet: Schafgarbe) | Gold ×1,3, Zeit ×1,9 |
| 15 Der alte Magier | 300 Holzkohle + 18 Traumtränke + 10 Kamillenkissen + 10 Tinkturen | 16.066 | 4.820 | 3 Holzstämme, 2 Leinsamen, 2,8 Schafgarbensamen, 5,6 Kamillensamen, 1,4 Sand | 9.225 | 10,4 | 3,8 h | 2,8 h (Beet: Kamille) | Gold ×1,2, Zeit ×0,7 |
| 16 Die Kräutermühle | 70 Heilpuder + 8 Wundverbände + 16 Heiltränke + 5 Traumtränke | 19.391 | 5.818 | 0,8 Leinsamen, 11 Ringelblumensamen, 2,9 Schafgarbensamen, 2,6 Kamillensamen, 1,1 Sand | 10.983 | 17,3 | 4,5 h | 5,5 h (Beet: Ringelblume) | Gold ×1,2, Zeit ×1,2 |
| 17 Die Sternwarte | 20 Linsen + 13 Fernrohre + 300 Steinplatten + 3 Sternenuhren + 50 Kristallsand + 6 Heiltränke | 23.437 | 7.031 | 1,1 Holzstämme, 8,6 Felsbrocken, 4,8 Eisenerz, 1,2 Ringelblumensamen, 0,6 Schafgarbensamen, 0,6 Kamillensamen, 7,4 Sand | 14.895 | 2,4 | 7,9 h | 2,2 h (Steinbruch: Felsbrocken) | Gold ×1,2, Zeit ×1,7 |
| 18 Die Zauberei | 100 Farnwedel + 13 Lebenstränke + 13 Manatränke + 5 Fernrohre | 27.891 | 8.367 | 1,3 Eisenerz, 2,6 Ringelblumensamen, 2,6 Schafgarbensamen, 3,9 Kamillensamen, 3,6 Sand, 3,3 Farnsporen | 14.428 | 12,4 | 5,4 h | 2 h (Beet: Kamille) | Gold ×1,2, Zeit ×0,7 |
| 19 Die Landvermessung | 3 Astrolabien + 10 Lupen + 4 Messtische + 20 Laternen + 6 Heilertaschen + 2 Schatztruhen | 33.501 | 10.050 | 6,8 Holzstämme, 1,9 Felsbrocken, 12,3 Eisenerz, 2,6 Leinsamen, 1,2 Ringelblumensamen, 0,6 Schafgarbensamen, 3,4 Sand | 16.127 | 4,4 | 9,4 h | 3,1 h (Schmelzhütte: Eisenerz) | Gold ×1,2, Zeit ×1,8 |
| 20 Der Zauberturm | 2 Standuhren + 6 Spieluhren + 5 Gute-Nacht-Körbe + 3 Tränke der Jugend + 3 Reiseapotheken + 3 Landkarten + 20 Tinte | 33.281 | 9.985 | 9,7 Holzstämme, 3,7 Felsbrocken, 3,6 Eisenerz, 2,5 Leinsamen, 1,8 Ringelblumensamen, 1,7 Schafgarbensamen, 2,7 Kamillensamen, 2,9 Sand, 0,6 Farnsporen | 13.940 | 9,3 | 9,6 h | 1,7 h (Holzfällerlager: Holzstamm) | Gold ×1, Zeit ×1 |
| 21 Die Töpferei | 1.200 Ziegel + 300 Tontöpfe + 150 Kacheln + 100 Öllampen + 30 Räucherwerk | 41.090 | 12.327 | 10 Leinsamen, 3 Schafgarbensamen, 3 Kamillensamen, 3 Sand, 26,5 Tonerde | 30.368 | 16 | 12,4 h | 5 h (Beet: Flachspflanze) | Gold ×1,2, Zeit ×1,3 |
| 22 Die Schleiferei | 200 Stahlbarren + 50 Stahldraht + 200 Messer + 150 Hobel + 150 Nähnadeln + 10 Scheren | 50.810 | 15.243 | 17,5 Holzstämme, 3,8 Eisenerz, 12,3 Stahlerz | 32.898 | – | 14,1 h | 4,4 h (Holzfällerlager: Holzstamm) | Gold ×1,2, Zeit ×1,1 |
| 23 Das Badehaus | 100 Salben + 50 Rasierzeug + 100 Kacheln + 80 Werkzeugkisten + 8 Badertaschen + 20 Nähzeug | 62.170 | 18.651 | 10,5 Holzstämme, 3 Eisenerz, 5,6 Leinsamen, 15 Ringelblumensamen, 2 Sand, 6,3 Tonerde, 6,4 Stahlerz | 34.155 | 20,6 | 18,3 h | 7,5 h (Beet: Ringelblume) | Gold ×1,2, Zeit ×1,3 |
| 24 Die Drahtzieherei | 80 Schmelztiegel + 10 Taschenuhren + 12 Ketten + 7 Halsuhren | 74.454 | 22.336 | 6,4 Holzstämme, 16,4 Felsbrocken, 4,5 Eisenerz, 20 Tonerde, 9 Stahlerz | 41.897 | – | 18,5 h | 5 h (Lehmgrube: Tonerde) | Gold ×1,2, Zeit ×1 |
| 25 Das Stadtrecht | 50 Bücher + 10 Kettenbücher + 15 Ratsglocken + 6 Rathausuhren + 6 Stadtchroniken | 90.242 | 27.073 | 13,8 Holzstämme, 6,4 Felsbrocken, 10,6 Eisenerz, 7,8 Leinsamen, 1,8 Sand, 5,3 Tonerde, 9,3 Stahlerz | 40.139 | 7,8 | 18,3 h | 3,9 h (Beet: Flachspflanze) | Gold ×1,2, Zeit ×1 |

## Aufstieg und Theken

*Davon geht in den Aufstieg:* welcher Teil des Golds aus den Aufträgen des Levels für den nächsten Aufstieg gebraucht wird (unter 100 % bezahlen die Aufträge ihn allein). *Theken verkaufen höchstens:* so viel Gold pro Stunde bringen 2 bzw. alle möglichen Theken, wenn sie nur die wertvollste Ware verkaufen und sie nie ausgeht. *Eine Straße:* so viele Stück schafft je ein Gebäude pro Schritt in einer Stunde.

| Level | Aufstieg danach | Aufträge bringen | davon geht in den Aufstieg | Kunden je Theke und Stunde | wertvollste Ware | Theken verkaufen davon höchstens (2 / alle) | eine Straße dieser Ware schafft |
|---|---|---|---|---|---|---|---|
| 1 | 30 | 270 | 11 % | 240 | Holzplatte (6) | 2.880 / 7.200 Gold/h (5 Theken) | 160 Stück/h = 960 Gold/h |
| 2 | 80 | 300 | 27 % | 240 | Holzplatte (6) | 2.880 / 7.200 Gold/h (5 Theken) | 160 Stück/h = 960 Gold/h |
| 3 | 170 | 540 | 31 % | 240 | Eisenblech (24) | 11.520 / 28.800 Gold/h (5 Theken) | 160 Stück/h = 3.840 Gold/h |
| 4 | 330 | 2.376 | 14 % | 103 | Verstärkte Holzplatte (216) | 44.434 / 111.086 Gold/h (5 Theken) | 16 Stück/h = 3.456 Gold/h |
| 5 | 670 | 4.982 | 13 % | 103 | Zirkel (662) | 136.183 / 340.457 Gold/h (5 Theken) | 8 Stück/h = 5.296 Gold/h |
| 6 | 1.000 | 6.134 | 16 % | 103 | Zirkel (662) | 136.183 / 340.457 Gold/h (5 Theken) | 8 Stück/h = 5.296 Gold/h |
| 7 | 1.330 | 2.720 | 49 % | 69 | Zirkel (662) | 90.789 / 226.971 Gold/h (5 Theken) | 8 Stück/h = 5.296 Gold/h |
| 8 | 1.670 | 4.350 | 38 % | 69 | Zirkel (662) | 90.789 / 226.971 Gold/h (5 Theken) | 8 Stück/h = 5.296 Gold/h |
| 9 | 2.000 | 5.521 | 36 % | 69 | Reißzeug (818) | 112.183 / 280.457 Gold/h (5 Theken) | 8 Stück/h = 6.544 Gold/h |
| 10 | 5.000 | 7.052 | 71 % | 69 | Reißzeug (818) | 112.183 / 280.457 Gold/h (5 Theken) | 8 Stück/h = 6.544 Gold/h |
| 11 | 7.500 | 8.497 | 88 % | 69 | Kastenschloss (1.296) | 177.737 / 444.343 Gold/h (5 Theken) | 5,3 Stück/h = 6.912 Gold/h |
| 12 | 10.000 | 9.072 | 110 % | 69 | Reißbrett (1.408) | 193.097 / 482.743 Gold/h (5 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 13 | 12.500 | 10.490 | 119 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 14 | 15.000 | 13.251 | 113 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 15 | 17.500 | 16.066 | 109 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 16 | 20.000 | 19.391 | 103 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 17 | 22.500 | 23.437 | 96 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 18 | 25.000 | 27.891 | 90 % | 69 | Reißbrett (1.408) | 193.097 / 579.291 Gold/h (6 Theken) | 6,4 Stück/h = 9.011 Gold/h |
| 19 | 27.500 | 33.501 | 82 % | 69 | Schatztruhe (2.851) | 390.994 / 1.172.983 Gold/h (6 Theken) | 2,9 Stück/h = 8.294 Gold/h |
| 20 | 30.000 | 33.281 | 90 % | 69 | Landkarte (3.204) | 439.406 / 1.318.217 Gold/h (6 Theken) | 4,6 Stück/h = 14.647 Gold/h |
| 21 | 32.500 | 41.090 | 79 % | 69 | Landkarte (3.204) | 439.406 / 1.318.217 Gold/h (6 Theken) | 4,6 Stück/h = 14.647 Gold/h |
| 22 | 35.000 | 50.810 | 69 % | 69 | Landkarte (3.204) | 439.406 / 1.318.217 Gold/h (6 Theken) | 4,6 Stück/h = 14.647 Gold/h |
| 23 | 37.500 | 62.170 | 60 % | 69 | Landkarte (3.204) | 439.406 / 1.318.217 Gold/h (6 Theken) | 4,6 Stück/h = 14.647 Gold/h |
| 24 | 40.000 | 74.454 | 54 % | 69 | Landkarte (3.204) | 439.406 / 1.318.217 Gold/h (6 Theken) | 4,6 Stück/h = 14.647 Gold/h |
| 25 | – (letztes Level) | 90.242 | – | 69 | Stadtchronik (5.435) | 745.371 / 2.236.114 Gold/h (6 Theken) | 4 Stück/h = 21.740 Gold/h |

## Wofür man Gold ausgibt

Neben Rohstoffen und Aufstiegen (Preise aus `data/shop.js` und `data/land.js`):

| Wofür | ab Level | Preise | zusammen |
|---|---|---|---|
| Theken 3–6 | 1, 13 | 15.000 / 35.000 / 70.000 / 150.000 | 270.000 |
| Laden-Lager vergrößern (10 × 100 Plätze) | 7 | 5.000 bis 27.500 | 162.500 |
| Laden-Lager weiter vergrößern (4 × 250 Plätze, nach den ersten 10) | 7 | 30.000 / 40.000 / 50.000 / 60.000 | 180.000 |
| Fläche (je Seite 2 Streifen, 4 Seiten) | 1 | 170 / 500 je Streifen | 2.680 |
| mehr Fläche (je Seite 1 Streifen) | 10 | 2.000 je Streifen | 8.000 |
| mehr Fläche (je Seite 1 Streifen) | 15 | 10.000 je Streifen | 40.000 |
| mehr Fläche (je Seite 1 Streifen) | 20 | 25.000 je Streifen | 100.000 |
| mehr Fläche (je Seite 1 Streifen) | 21 | 50.000 je Streifen | 200.000 |
| mehr Fläche (je Seite 1 Streifen) | 22 | 75.000 je Streifen | 300.000 |
| mehr Fläche (je Seite 1 Streifen) | 23 | 100.000 je Streifen | 400.000 |
| mehr Fläche (je Seite 1 Streifen) | 24 | 125.000 je Streifen | 500.000 |
| mehr Fläche (je Seite 1 Streifen) | 25 | 150.000 je Streifen | 600.000 |

## Neue Gebäude je Level

| Level | Gebäude | Baukosten | Wert der Waren | Rohstoffe darin |
|---|---|---|---|---|
| 1 | Holzfällerlager | 10 Holzplatten + 10 Holzstäbe | 120 | 0,5 Holzstämme (92 Gold) |
| 1 | Sägewerk | 40 Holzblöcke | 40 | 0,2 Holzstämme (37 Gold) |
| 1 | Lagerhaus | 8 Holzplatten | 48 | 0,2 Holzstämme (37 Gold) |
| 1 | Versandportal | 10 Holzblöcke | 10 | 0,05 Holzstämme (9 Gold) |
| 2 | Steinbruch | 10 Holzplatten + 5 Holzstäbe | 90 | 0,38 Holzstämme (69 Gold) |
| 2 | Steinmetz | 30 Steinblöcke + 5 Holzstäbe | 60 | 0,13 Holzstämme, 0,15 Felsbrocken (50 Gold) |
| 3 | Schmelzhütte | 20 Steinplatten + 10 Holzplatten | 180 | 0,25 Holzstämme, 0,5 Felsbrocken (137 Gold) |
| 3 | Schmiede | 10 Steinplatten + 30 Eisenbarren | 180 | 0,25 Felsbrocken, 0,15 Eisenerz (156 Gold) |
| 4 | Zimmerei | 20 Holzplatten + 10 Eisenstangen | 360 | 0,5 Holzstämme, 0,25 Eisenerz (275 Gold) |
| 5 | Feinschmiede | 10 Eisenbleche + 2 Räderwerke | 456 | 0,25 Holzstämme, 0,5 Felsbrocken, 0,25 Eisenerz (320 Gold) |
| 6 | Schlosserei | 1 Scharnier + 2 Verstärkte Holzplatten | 864 | 0,5 Holzstämme, 0,63 Eisenerz (549 Gold) |
| 7 | Beet | 10 Holzplatten + 10 Steinplatten | 120 | 0,25 Holzstämme, 0,25 Felsbrocken (92 Gold) |
| 7 | Erntebank | 10 Holzplatten + 2 Zahnradwellen | 276 | 0,75 Holzstämme, 0,25 Felsbrocken (183 Gold) |
| 7 | Webstube | 20 Holzstäbe + 2 Räderwerke | 336 | 0,75 Holzstämme, 0,5 Felsbrocken (229 Gold) |
| 8 | Kräuterstube | 10 Holzplatten + 5 Eisenbleche + 2 Zahnradwellen | 396 | 0,75 Holzstämme, 0,25 Felsbrocken, 0,13 Eisenerz (275 Gold) |
| 9 | Ofen | 20 Steinplatten + 2 Verstärkte Holzplatten | 552 | 0,5 Holzstämme, 0,5 Felsbrocken, 0,25 Eisenerz (366 Gold) |
| 9 | Schreibstube | 1 Verstärkte Holzplatte + 1 Zirkel | 878 | 0,25 Holzstämme, 0,63 Eisenerz (503 Gold) |
| 11 | Uhrmacherei | 1 Zirkel + 1 Uhrwerk | 921 | 0,38 Holzstämme, 0,38 Felsbrocken, 0,5 Eisenerz (503 Gold) |
| 12 | Apotheke | 1 Verstärkte Holzplatte + 1 Gewichtstein | 432 | 0,25 Holzstämme, 0,25 Felsbrocken, 0,25 Eisenerz (275 Gold) |
| 15 | Zauberkessel | 30 Steinplatten + 10 Eisenbleche | 420 | 0,75 Felsbrocken, 0,25 Eisenerz (320 Gold) |
| 16 | Kräutermühle | 10 Mörser + 4 Räderwerke | 862 | 1,8 Holzstämme, 1,3 Felsbrocken (549 Gold) |
| 19 | Instrumentenbau | 1 Zirkel + 2 Linsen | 950 | 0,5 Eisenerz, 0,2 Sand (586 Gold) |
| 20 | Kunstschreinerei | 3 Verstärkte Holzplatten + 1 Uhrwerk | 907 | 1,1 Holzstämme, 0,38 Felsbrocken, 0,38 Eisenerz (549 Gold) |
| 20 | Elixierküche | 10 Steinplatten + 20 Glas + 2 Linsen | 588 | 0,25 Felsbrocken, 0,4 Sand (486 Gold) |
| 21 | Lehmgrube | 20 Holzplatten + 2 Zahnradwellen | 336 | 1 Holzstamm, 0,25 Felsbrocken (229 Gold) |
| 21 | Töpferei | 50 Ziegel + 2 Räderwerke | 616 | 0,25 Holzstämme, 0,5 Felsbrocken, 0,5 Tonerde (503 Gold) |
| 22 | Schleiferei | 50 Ziegel + 2 Zahnradwellen | 616 | 0,5 Holzstämme, 0,25 Felsbrocken, 0,5 Tonerde (503 Gold) |
| 23 | Badestube | 30 Ziegel + 4 Kacheln | 452 | 0,08 Sand, 0,4 Tonerde (381 Gold) |
| 24 | Drahtzieherei | 40 Ziegel + 2 Zahnradwellen | 536 | 0,5 Holzstämme, 0,25 Felsbrocken, 0,4 Tonerde (430 Gold) |
| 24 | Meisterwerkstatt | 8 Kacheln + 2 Werkzeugkisten | 908 | 0,2 Holzstämme, 0,16 Sand, 0,2 Tonerde, 0,1 Stahlerz (579 Gold) |
| 25 | Gießerei | 30 Ziegel + 2 Schmelztiegel | 888 | 0,25 Felsbrocken, 0,8 Tonerde (631 Gold) |
| 25 | Buchbinderei | 2 Hobel + 1 Zeichenbrett | 557 | 0,35 Holzstämme, 0,13 Eisenerz, 0,2 Leinsamen, 0,05 Stahlerz (330 Gold) |

## Je Ware

*Stufe:* Rohstoffe und Pflanzen sind Stufe 0, was ein Rohstoff-Gebäude macht Stufe 1, jede andere Ware eine Stufe höher als ihre höchste Zutat. *Aufschlag:* wie viel mehr die Ware bringt, als ihre Rohstoffe beim Händler kosten.

**Waren je Stufe:** Stufe 1: 13 · Stufe 2: 20 · Stufe 3: 23 · Stufe 4: 13 · Stufe 5: 11 · Stufe 6: 8 · Stufe 7: 2 · Stufe 8: 1 · Stufe 9: 1 (zusammen 92)

| Ware | ab Level | Stufe | Wert | Rohstoffe darin | Rohstoffe kosten | Aufschlag | Maschinenzeit je Stück | Engpass je Stück | eine Straße: Gold/h |
|---|---|---|---|---|---|---|---|---|---|
| Holzblock | 1 | 1 | 1 | 0,01 Holzstämme | 0,92 | +9 % | 4,5 s | 4,5 s | 800 |
| Holzplatte | 1 | 2 | 6 | 0,03 Holzstämme | 4,6 | +31 % | 27,5 s | 22,5 s | 960 |
| Holzstab | 1 | 2 | 6 | 0,03 Holzstämme | 4,6 | +31 % | 27,5 s | 22,5 s | 960 |
| Steinblock | 2 | 1 | 1 | 0,01 Felsbrocken | 0,92 | +9 % | 4,5 s | 4,5 s | 800 |
| Steinplatte | 2 | 2 | 6 | 0,03 Felsbrocken | 4,6 | +31 % | 27,5 s | 22,5 s | 960 |
| Stein-Zahnrad | 2 | 2 | 6 | 0,03 Felsbrocken | 4,6 | +31 % | 27,5 s | 22,5 s | 960 |
| Eisenbarren | 3 | 1 | 4 | 0,01 Eisenerz | 3,7 | +9 % | 4,5 s | 4,5 s | 3.200 |
| Eisenblech | 3 | 2 | 24 | 0,03 Eisenerz | 18,3 | +31 % | 27,5 s | 22,5 s | 3.840 |
| Eisenstange | 3 | 2 | 24 | 0,03 Eisenerz | 18,3 | +31 % | 27,5 s | 22,5 s | 3.840 |
| Zahnradwelle | 4 | 3 | 108 | 0,25 Holzstämme, 0,13 Felsbrocken | 68,6 | +57 % | 432,5 s | 225 s | 1.728 |
| Räderwerk | 4 | 3 | 108 | 0,13 Holzstämme, 0,25 Felsbrocken | 68,6 | +57 % | 432,5 s | 225 s | 1.728 |
| Verstärkte Holzplatte | 4 | 3 | 216 | 0,25 Holzstämme, 0,13 Eisenerz | 137 | +57 % | 432,5 s | 225 s | 3.456 |
| Scharnier | 5 | 3 | 432 | 0,38 Eisenerz | 275 | +57 % | 432,5 s | 337,5 s | 4.608 |
| Schlüssel | 5 | 3 | 432 | 0,38 Eisenerz | 275 | +57 % | 432,5 s | 337,5 s | 4.608 |
| Zirkel | 5 | 4 | 662 | 0,5 Eisenerz | 366 | +81 % | 600 s | 450 s | 5.296 |
| Gewichtstein | 6 | 3 | 216 | 0,25 Felsbrocken, 0,13 Eisenerz | 137 | +57 % | 432,5 s | 225 s | 3.456 |
| Uhrwerk | 6 | 4 | 259 | 0,38 Holzstämme, 0,38 Felsbrocken | 137 | +89 % | 895 s | 337,5 s | 2.763 |
| Vorhängeschloss | 6 | 4 | 648 | 0,13 Holzstämme, 0,25 Felsbrocken, 0,38 Eisenerz | 343 | +89 % | 895 s | 337,5 s | 6.912 |
| Flachsfaser | 7 | 1 | 8 | 0,02 Leinsamen | 6,4 | +25 % | 12 s | 36 s | 800 |
| Verband | 7 | 2 | 48 | 0,1 Leinsamen | 32 | +50 % | 70 s | 180 s | 960 |
| Ringelblüte | 8 | 1 | 12 | 0,02 Ringelblumensamen | 10 | +20 % | 12 s | 36 s | 1.200 |
| Heilverband | 8 | 3 | 130 | 0,1 Leinsamen, 0,1 Ringelblumensamen | 82 | +59 % | 150 s | 180 s | 2.600 |
| Kräuterkompresse | 8 | 2 | 168 | 0,2 Leinsamen, 0,1 Ringelblumensamen | 114 | +47 % | 200 s | 360 s | 1.680 |
| Holzkohle | 9 | 1 | 2 | 0,01 Holzstämme | 1,8 | +9 % | 9 s | 9 s | 800 |
| Zeichenbrett | 9 | 4 | 355 | 0,25 Holzstämme, 0,13 Eisenerz, 0,2 Leinsamen | 201 | +76 % | 572,5 s | 360 s | 3.550 |
| Reißzeug | 9 | 5 | 818 | 0,1 Holzstämme, 0,5 Eisenerz | 384 | +113 % | 720 s | 450 s | 6.544 |
| Schafgarbenblüte | 10 | 1 | 16 | 0,02 Schafgarbensamen | 13,2 | +21 % | 12 s | 36 s | 1.600 |
| Wundverband | 10 | 4 | 252 | 0,1 Leinsamen, 0,1 Ringelblumensamen, 0,1 Schafgarbensamen | 148 | +70 % | 230 s | 180 s | 5.040 |
| Räderuhr | 11 | 5 | 570 | 0,38 Holzstämme, 0,63 Felsbrocken, 0,13 Eisenerz | 275 | +108 % | 1.387,5 s | 562,5 s | 3.648 |
| Sternenuhr | 11 | 5 | 1.105 | 0,38 Holzstämme, 0,38 Felsbrocken, 0,5 Eisenerz | 503 | +120 % | 1.555 s | 450 s | 8.840 |
| Kastenschloss | 11 | 5 | 1.296 | 0,13 Holzstämme, 0,25 Felsbrocken, 0,75 Eisenerz | 618 | +110 % | 1.387,5 s | 675 s | 6.912 |
| Kamillenblüte | 12 | 1 | 20 | 0,02 Kamillensamen | 16,6 | +20 % | 12 s | 36 s | 2.000 |
| Kräutermischung | 12 | 2 | 216 | 0,1 Schafgarbensamen, 0,1 Kamillensamen | 149 | +45 % | 140 s | 180 s | 4.320 |
| Kamillenkissen | 12 | 2 | 216 | 0,2 Leinsamen, 0,1 Kamillensamen | 147 | +47 % | 200 s | 360 s | 2.160 |
| Heilpäckchen | 12 | 5 | 504 | 0,3 Leinsamen, 0,2 Ringelblumensamen, 0,1 Schafgarbensamen | 262 | +92 % | 460 s | 540 s | 3.360 |
| Reißbrett | 12 | 6 | 1.408 | 0,35 Holzstämme, 0,63 Eisenerz, 0,2 Leinsamen | 586 | +140 % | 1.352,5 s | 562,5 s | 9.011 |
| Glas | 13 | 1 | 12 | 0,01 Sand | 11 | +9 % | 9 s | 9 s | 4.800 |
| Fläschchen | 13 | 2 | 72 | 0,05 Sand | 55 | +31 % | 75 s | 45 s | 5.760 |
| Mörser | 14 | 3 | 43 | 0,13 Holzstämme, 0,03 Felsbrocken | 27,5 | +57 % | 175 s | 112,5 s | 1.376 |
| Tinktur | 14 | 3 | 346 | 0,1 Schafgarbensamen, 0,1 Kamillensamen, 0,05 Sand | 204 | +70 % | 245 s | 180 s | 6.920 |
| Traumtrank | 15 | 4 | 547 | 0,1 Schafgarbensamen, 0,2 Kamillensamen, 0,05 Sand | 287 | +91 % | 365 s | 360 s | 5.470 |
| Heilpuder | 16 | 2 | 72 | 0,1 Ringelblumensamen | 50 | +44 % | 75 s | 180 s | 1.440 |
| Heiltrank | 16 | 4 | 600 | 0,2 Ringelblumensamen, 0,1 Schafgarbensamen, 0,1 Kamillensamen, 0,05 Sand | 304 | +97 % | 455 s | 360 s | 6.000 |
| Kristallsand | 17 | 2 | 72 | 0,05 Sand | 55 | +31 % | 55 s | 45 s | 5.760 |
| Linse | 17 | 2 | 144 | 0,1 Sand | 110 | +31 % | 120 s | 90 s | 5.760 |
| Fernrohr | 17 | 3 | 634 | 0,25 Eisenerz, 0,2 Sand | 403 | +57 % | 575 s | 225 s | 10.144 |
| Farnwedel | 18 | 1 | 24 | 0,02 Farnsporen | 20 | +20 % | 12 s | 36 s | 2.400 |
| Manatrank | 18 | 5 | 841 | 0,1 Schafgarbensamen, 0,2 Kamillensamen, 0,15 Sand | 397 | +112 % | 565 s | 360 s | 8.410 |
| Lebenstrank | 18 | 5 | 876 | 0,2 Ringelblumensamen, 0,1 Schafgarbensamen, 0,1 Kamillensamen, 0,05 Sand, 0,1 Farnsporen | 404 | +117 % | 605 s | 360 s | 8.760 |
| Laterne | 19 | 3 | 216 | 0,13 Eisenerz, 0,05 Sand | 147 | +47 % | 202,5 s | 112,5 s | 6.912 |
| Lupe | 19 | 3 | 317 | 0,13 Eisenerz, 0,1 Sand | 202 | +57 % | 287,5 s | 112,5 s | 10.144 |
| Heilertasche | 19 | 6 | 708 | 0,25 Holzstämme, 0,05 Felsbrocken, 0,3 Leinsamen, 0,2 Ringelblumensamen, 0,1 Schafgarbensamen | 317 | +123 % | 840 s | 540 s | 4.720 |
| Astrolabium | 19 | 6 | 2.087 | 0,38 Holzstämme, 0,38 Felsbrocken, 0,75 Eisenerz, 0,2 Sand | 906 | +130 % | 2.220 s | 675 s | 11.131 |
| Messtisch | 19 | 7 | 2.450 | 0,35 Holzstämme, 0,88 Eisenerz, 0,2 Leinsamen, 0,2 Sand | 989 | +148 % | 2.017,5 s | 787,5 s | 11.200 |
| Schatztruhe | 19 | 6 | 2.851 | 1,4 Holzstämme, 0,25 Felsbrocken, 1,4 Eisenerz | 1.304 | +119 % | 3.610 s | 1.237,5 s | 8.294 |
| Tinte | 20 | 3 | 110 | 0,1 Holzstämme, 0,05 Sand | 73,3 | +50 % | 185 s | 90 s | 4.400 |
| Spieluhr | 20 | 5 | 347 | 0,5 Holzstämme, 0,38 Felsbrocken | 160 | +117 % | 1.077,5 s | 450 s | 2.776 |
| Gute-Nacht-Korb | 20 | 5 | 916 | 0,2 Leinsamen, 0,1 Schafgarbensamen, 0,3 Kamillensamen, 0,05 Sand | 434 | +111 % | 625 s | 540 s | 6.107 |
| Standuhr | 20 | 6 | 1.462 | 1,1 Holzstämme, 0,63 Felsbrocken, 0,5 Eisenerz | 686 | +113 % | 2.775 s | 1.012,5 s | 5.198 |
| Reiseapotheke | 20 | 7 | 1.901 | 0,25 Holzstämme, 0,05 Felsbrocken, 0,3 Leinsamen, 0,4 Ringelblumensamen, 0,2 Schafgarbensamen, 0,1 Kamillensamen, 0,05 Sand, 0,1 Farnsporen | 721 | +164 % | 1.505 s | 720 s | 9.505 |
| Trank der Jugend | 20 | 6 | 2.060 | 0,2 Ringelblumensamen, 0,2 Schafgarbensamen, 0,3 Kamillensamen, 0,2 Sand, 0,1 Farnsporen | 801 | +157 % | 1.260 s | 540 s | 13.733 |
| Landkarte | 20 | 8 | 3.204 | 0,55 Holzstämme, 0,88 Eisenerz, 0,2 Leinsamen, 0,3 Sand | 1.135 | +182 % | 2.477,5 s | 787,5 s | 14.647 |
| Tonklumpen | 21 | 1 | 4 | 0,01 Tonerde | 3,7 | +9 % | 4,5 s | 4,5 s | 3.200 |
| Ziegel | 21 | 1 | 8 | 0,01 Tonerde | 7,3 | +9 % | 9 s | 9 s | 3.200 |
| Tontopf | 21 | 2 | 24 | 0,03 Tonerde | 18,3 | +31 % | 27,5 s | 22,5 s | 3.840 |
| Kachel | 21 | 2 | 53 | 0,02 Sand, 0,03 Tonerde | 40,3 | +32 % | 60,5 s | 22,5 s | 8.480 |
| Öllampe | 21 | 3 | 77 | 0,1 Leinsamen, 0,03 Tonerde | 50,3 | +53 % | 107,5 s | 180 s | 1.540 |
| Räucherwerk | 21 | 3 | 288 | 0,1 Schafgarbensamen, 0,1 Kamillensamen, 0,03 Tonerde | 167 | +72 % | 197,5 s | 180 s | 5.760 |
| Stahlbarren | 22 | 1 | 12 | 0,01 Stahlerz | 11 | +9 % | 4,5 s | 4,5 s | 9.600 |
| Nähnadeln | 22 | 3 | 17 | 0,01 Stahlerz | 11 | +55 % | 8,5 s | 4,5 s | 13.600 |
| Stahldraht | 22 | 2 | 72 | 0,03 Stahlerz | 55 | +31 % | 27,5 s | 22,5 s | 11.520 |
| Klinge | 22 | 2 | 72 | 0,03 Stahlerz | 55 | +31 % | 27,5 s | 22,5 s | 11.520 |
| Messer | 22 | 3 | 101 | 0,05 Holzstämme, 0,03 Stahlerz | 64,2 | +57 % | 112,5 s | 45 s | 8.080 |
| Hobel | 22 | 3 | 101 | 0,05 Holzstämme, 0,03 Stahlerz | 64,2 | +57 % | 127,5 s | 45 s | 8.080 |
| Schere | 22 | 4 | 691 | 0,38 Eisenerz, 0,05 Stahlerz | 385 | +80 % | 547,5 s | 337,5 s | 7.371 |
| Zwirn | 23 | 2 | 48 | 0,1 Leinsamen | 32 | +50 % | 70 s | 180 s | 960 |
| Salbe | 23 | 3 | 115 | 0,1 Ringelblumensamen, 0,03 Tonerde | 68,3 | +68 % | 122,5 s | 180 s | 2.300 |
| Nähzeug | 23 | 4 | 217 | 0,2 Leinsamen, 0,03 Stahlerz | 119 | +82 % | 212,5 s | 360 s | 2.170 |
| Werkzeugkiste | 23 | 4 | 242 | 0,1 Holzstämme, 0,05 Stahlerz | 128 | +89 % | 285 s | 90 s | 9.680 |
| Rasierzeug | 23 | 4 | 259 | 0,05 Holzstämme, 0,1 Ringelblumensamen, 0,03 Tonerde, 0,03 Stahlerz | 132 | +96 % | 280 s | 180 s | 5.180 |
| Badertasche | 23 | 5 | 1.090 | 0,38 Eisenerz, 0,2 Leinsamen, 0,08 Stahlerz | 504 | +116 % | 820 s | 360 s | 10.900 |
| Schmelztiegel | 24 | 3 | 324 | 0,13 Felsbrocken, 0,25 Tonerde | 206 | +57 % | 432,5 s | 225 s | 5.184 |
| Federwerk | 24 | 3 | 1.008 | 0,13 Eisenerz, 0,25 Stahlerz | 642 | +57 % | 432,5 s | 225 s | 16.128 |
| Kette | 24 | 3 | 1.008 | 0,13 Eisenerz, 0,25 Stahlerz | 642 | +57 % | 432,5 s | 225 s | 16.128 |
| Taschenuhr | 24 | 5 | 1.520 | 0,38 Holzstämme, 0,38 Felsbrocken, 0,13 Eisenerz, 0,25 Stahlerz | 779 | +95 % | 1.387,5 s | 337,5 s | 16.213 |
| Halsuhr | 24 | 6 | 3.034 | 0,38 Holzstämme, 0,38 Felsbrocken, 0,25 Eisenerz, 0,5 Stahlerz | 1.420 | +114 % | 1.865 s | 450 s | 24.272 |
| Papier | 25 | 2 | 5 | 0,01 Leinsamen | 3,2 | +56 % | 7 s | 18 s | 1.000 |
| Buch | 25 | 3 | 96 | 0,13 Holzstämme, 0,1 Leinsamen | 54,9 | +75 % | 227,5 s | 180 s | 1.920 |
| Kettenbuch | 25 | 4 | 1.325 | 0,13 Holzstämme, 0,13 Eisenerz, 0,1 Leinsamen, 0,25 Stahlerz | 696 | +90 % | 690 s | 225 s | 21.200 |
| Ratsglocke | 25 | 4 | 1.598 | 0,13 Felsbrocken, 0,13 Eisenerz, 0,25 Tonerde, 0,25 Stahlerz | 847 | +89 % | 925 s | 225 s | 25.568 |
| Rathausuhr | 25 | 6 | 2.602 | 0,38 Holzstämme, 0,75 Felsbrocken, 0,25 Eisenerz, 0,25 Tonerde, 0,25 Stahlerz | 1.122 | +132 % | 2.372,5 s | 675 s | 13.877 |
| Stadtchronik | 25 | 9 | 5.435 | 0,68 Holzstämme, 1 Eisenerz, 0,3 Leinsamen, 0,3 Sand, 0,25 Stahlerz | 1.832 | +197 % | 3.257,5 s | 900 s | 21.740 |
