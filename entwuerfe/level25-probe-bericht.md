# Prüfbericht: Level 25 „Das Stadtrecht“

Entwurf `entwuerfe/level25-probe.mjs` · geprüft gegen den Stand bis Level 24 · erzeugt mit `node tools/entwurf.mjs entwuerfe/level25-probe.mjs`

*Probe:* Level 25 gibt es schon im Spiel. Geprüft wird gegen die echten Datentabellen ohne alles, was Level 25 und spätere Level neu gebracht haben (`tools/entwurf/stand.mjs`).

> Das Werkzeug rechnet und prüft nur: Es ergänzt keine fehlenden Angaben, schlägt nichts vor und ändert keine Spieldaten. Ins Spiel kommt ein Level erst nach Tobias' OK, von Hand.
> ❌ so würde das Spiel nicht laufen · ⚠️ weicht von einer bestehenden Regel oder Konvention ab (Tobias entscheidet) · 🔗 Abhängigkeit oder Hinweis · ✅ passt

**Ergebnis:** ❌ 0 Fehler · ⚠️ 0 Abweichungen · 🔗 0 Hinweise, 9 alte Waren mit neuen Abnehmern

## 1. Übernommen – so steht der Entwurf in der Datei

| Angabe | Entwurf |
|---|---|
| Level | 25 |
| Name | Das Stadtrecht |
| Lehrmeister | Uhrmacher Kaspar |
| Kapitelende | ja – Meilenstein-Satz: „Der Herzog hat die Urkunde gesiegelt: Wir sind eine Stadt. Ich habe die Chronik gleich um ein Kapitel verlängert.“ |
| Aufstieg | 40.000 Gold |
| Geschenk | keins |
| Fläche | 1 Streifen je Seite, 150.000 Gold je Streifen |

**Neue Waren**

| Ware | Wert |
|---|---|
| Papier | 5 |
| Buch | 96 |
| Ratsglocke | 1.598 |
| Kettenbuch | 1.325 |
| Rathausuhr | 2.602 |
| Stadtchronik | 5.435 |

**Neue Gebäude**

| Gebäude | Bereich | Baukosten | Eingänge | Größe |
|---|---|---|---|---|
| Gießerei | Eisen | 30 Ziegel + 2 Schmelztiegel | 2 | – (nicht angegeben) |
| Buchbinderei | Werkstatt | 2 Hobel + 1 Zeichenbrett | 2 | – (nicht angegeben) |

**Rezepte**

| Ware | Maschine (Einstellung) | Zutaten | Menge | Zeit |
|---|---|---|---|---|
| Papier | Webstube (Papier) | 5 Flachsfasern | 10 | 10 s |
| Buch | Buchbinderei (Bücher) | 10 Papier + 5 Holzplatten | 1 | 20 s |
| Ratsglocke | Gießerei (Ratsglocken) | 1 Schmelztiegel + 1 Kette | 1 | 60 s |
| Kettenbuch | Buchbinderei (Kettenbücher) | 1 Buch + 1 Kette | 1 | 30 s |
| Rathausuhr | Meisterwerkstatt (Rathausuhren) | 1 Ratsglocke + 1 Räderuhr | 1 | 60 s |
| Stadtchronik | Buchbinderei (Stadtchroniken) | 1 Landkarte + 1 Kettenbuch | 1 | 90 s |

**Aufträge**

| Nr. | von | Waren | Text |
|---|---|---|---|
| 1 | Uhrmacher Kaspar | 50 Bücher + 10 Kettenbücher | – (nicht angegeben) |
| 2 | Schmied Konrad | 15 Ratsglocken | – (nicht angegeben) |
| 3 | Bürgermeisterin Hilde | 6 Rathausuhren | – (nicht angegeben) |
| 4 | Bürgermeisterin Hilde | 6 Stadtchroniken | – (nicht angegeben) |

## 2. ❌ Fehler – so würde das Spiel nicht laufen

Keine.

## 3. ⚠️ Regeln und Konventionen

Jede Regel mit ihrer Quelle. Eine Abweichung ist kein Fehler – Tobias entscheidet, eine begründete Ausnahme bleibt möglich. ❌ steht hier bei festen Grenzen des Spiels.

| Regel | Quelle | Ergebnis |
|---|---|---|
| höchstens 4 Einstellungen je Maschine | Tobias, Chat 32; `tests/sternwarte.test.js` | ✅ passt |
| höchstens 2 Eingänge je Maschine und höchstens 2 verschiedene Zutaten je Rezept | Tobias, Chat 19; `tests/schreibstube.test.js` | ✅ passt |
| Wert = Wert der Zutaten + 20 %, je Stück, gerundet | `docs/inhalte/WAREN.md` („jede weitere Stufe rund 20 % mehr als ihre Zutaten“), `tests/combo.test.js` | ✅ passt |
| Baukosten höchstens so viel, wie ein Rohstoff seiner Stufe als Teile einbringt (Level 1: 40 Holzplatten, Level 2: 40 Steinplatten, ab Level 3: 40 Eisenstangen); bis Level 2 außerdem höchstens ein Holzstamm | `docs/inhalte/GEBAEUDE.md`, `tests/market.test.js` | ✅ passt |
| Gebäude im Bereich Erde höchstens so viel, wie ein Leinsamen als Verbände einbringt | `docs/inhalte/GEBAEUDE.md`, `tests/apotheke.test.js`, `tests/badehaus.test.js` | nicht betroffen |
| 2–5 Aufträge je Level | Tobias; `docs/inhalte/LEVEL.md`, `tests/levels.test.js` | ✅ passt |
| jeder Aufstieg kostet mehr als der vorige | `tests/levels.test.js` | ✅ passt |
| ab Level 11 kein Geschenk mehr | Tobias, Chat 28 („Das sollte mit Level 10 enden“); `tests/levels.test.js` | ✅ passt |
| Gebäude mit Herstellung sind 2 × 2 groß (bisher alle; kein allgemeiner Test) | `src/core/data/buildings.js`; je Gebäude geprüft, z. B. `tests/stadtrecht.test.js` | offen: Größe steht nicht im Entwurf (Gießerei, Buchbinderei) |
| Katalog-Reihenfolge: ein neues Gebäude kommt hinter die alten seines Bereichs (Konvention) | Tobias, Chat 47; `docs/inhalte/GEBAEUDE.md`, `tests/regeln.test.js` (R1) | ✅ passt |
| Meilenstein-Satz von Hilde am Ende eines Kapitels (Konvention) | Tobias, Chat 47; `docs/inhalte/LEVEL.md`, `tests/regeln.test.js` (R4) | ✅ passt |

*Nicht automatisch geprüft* (Grenzen des Werkzeugs): ob Gebäude im Bereich Erde nur Werkzeug-Waren kosten (die Doku sagt „Werkzeug-Waren“, die Tests prüfen „Waren bis Level 6“, die Badestube kostet Ton-Waren); eine Wert-Regel für Waren aus Rohstoff-Gebäuden und Beeten (es gibt keine); Texte, Geschichte und Aussehen.

## 4. 🔗 Abhängigkeiten

**Alte Waren mit neuen Abnehmern**

| Ware | bisher gebraucht für | neu dazu |
|---|---|---|
| Holzplatte | 12: Verstärkte Holzplatte, Spieluhr, Hobel, Baukosten Holzfällerlager, Baukosten Steinbruch, Baukosten Schmelzhütte, Baukosten Zimmerei, Baukosten Beet, Baukosten Erntebank, Baukosten Kräuterstube, Baukosten Lehmgrube, Baukosten Lagerhaus | Buch |
| Flachsfaser | 6: Verband, Kräuterkompresse, Zeichenbrett, Kamillenkissen, Öllampe, Zwirn | Papier |
| Zeichenbrett | 1: Reißbrett | Baukosten Buchbinderei |
| Räderuhr | 1: Standuhr | Rathausuhr |
| Landkarte | nichts | Stadtchronik |
| Ziegel | 4: Baukosten Töpferei, Baukosten Schleiferei, Baukosten Badestube, Baukosten Drahtzieherei | Baukosten Gießerei |
| Hobel | 1: Werkzeugkiste | Baukosten Buchbinderei |
| Kette | 1: Halsuhr | Ratsglocke, Kettenbuch |
| Schmelztiegel | nichts | Ratsglocke, Baukosten Gießerei |

**Änderungen an alten Inhalten**

Keine – der Entwurf ändert nichts an alten Waren, Rezepten oder Gebäuden.

**Einstellungen je Maschine danach** (höchstens 4)

| Maschine | belegt | frei |
|---|---|---|
| Gießerei | 1 | 3 |
| Buchbinderei | 3 | 1 |
| Webstube | 3 | 1 |
| Meisterwerkstatt | 3 | 1 |

**Stufen („Raute“): Waren je Stufe**

| | Stufe 1 | Stufe 2 | Stufe 3 | Stufe 4 | Stufe 5 | Stufe 6 | Stufe 7 | Stufe 8 | Stufe 9 | zusammen |
|---|---|---|---|---|---|---|---|---|---|---|
| bis Level 24 | 13 | 19 | 22 | 11 | 11 | 7 | 2 | 1 | 0 | 86 |
| mit Level 25 | 13 | 20 | 23 | 13 | 11 | 8 | 2 | 1 | 1 | 92 |

Längste Kette der neuen Waren: Stadtchronik (Stufe 9); höchste Stufe bisher: 8.

**Für den Einbau noch nötig** (steht nicht im Entwurf; entscheidet Tobias beim Einbau, das Werkzeug prüft es nicht)

- Laden-Daten für Level 25: Lagerplätze, Thekengröße, Kundentakt (`data/shop.js`)
- Texte der Aufträge 1, 2, 3, 4
- Größe der Gebäude: Gießerei, Buchbinderei
- 3D-Aussehen, Zeichen und Farbe der neuen Gebäude: Gießerei, Buchbinderei
- Form auf dem Band, Bild und Farbe der neuen Waren: Papier, Buch, Ratsglocke, Kettenbuch, Rathausuhr, Stadtchronik
- Geschichte: Brief zum Level, Sprechblasen, Lehrmeister
- Tests für Level 25 (drei Plätze: eigener Level-Test, eingefrorene Tests, zentrale Regeln)

## 5. 📊 Zahlen

Nur gerechnet, nicht bewertet. Alles je Stück und ohne Wege auf den Bändern (wie `docs/inhalte/ZAHLEN.md`).

**Level 25: die Aufträge** (50 Bücher + 10 Kettenbücher + 15 Ratsglocken + 6 Rathausuhren + 6 Stadtchroniken)

| | Level 24 | Level 25 (Entwurf) | Vergleich |
|---|---|---|---|
| Gold beim Abgeben | 74.454 | 90.242 | ×1,2 |
| Erfahrung | 22.336 | 27.073 | ×1,2 |
| Rohstoffe kosten | 41.897 Gold | 40.139 Gold | ×1 |
| Pflanzen | – | 7,8 | – |
| Maschinenzeit | 18,5 h | 18,3 h | ×1 |
| Engpass (eine Straße) | 5 h (Lehmgrube: Tonerde) | 3,9 h (Beet: Flachspflanze) | ×0,8 |

Rohstoffe darin: 13,8 Holzstämme, 6,4 Felsbrocken, 10,6 Eisenerz, 7,8 Leinsamen, 1,8 Sand, 5,3 Tonerde, 9,3 Stahlerz.

**Aufstieg** auf Level 25: 40.000 Gold = 54 % vom Gold aus den Aufträgen von Level 24 (74.454).

**Je neue Ware**

| Ware | ab Level | Stufe | Wert | nach der Regel | Rohstoffe darin | Rohstoffe kosten | Aufschlag | Maschinenzeit je Stück | Engpass je Stück | eine Straße: Gold/h |
|---|---|---|---|---|---|---|---|---|---|---|
| Papier | 25 | 2 | 5 | 5 | 0,01 Leinsamen | 3,2 | +56 % | 7 s | 18 s (Beet: Flachspflanze) | 1.000 |
| Buch | 25 | 3 | 96 | 96 | 0,13 Holzstämme, 0,1 Leinsamen | 54,9 | +75 % | 227,5 s | 180 s (Beet: Flachspflanze) | 1.920 |
| Ratsglocke | 25 | 4 | 1.598 | 1.598 | 0,13 Felsbrocken, 0,13 Eisenerz, 0,25 Tonerde, 0,25 Stahlerz | 847 | +89 % | 925 s | 225 s (Lehmgrube: Tonerde) | 25.568 |
| Kettenbuch | 25 | 4 | 1.325 | 1.325 | 0,13 Holzstämme, 0,13 Eisenerz, 0,1 Leinsamen, 0,25 Stahlerz | 696 | +90 % | 690 s | 225 s (Schmelzhütte: Stahlerz) | 21.200 |
| Rathausuhr | 25 | 6 | 2.602 | 2.602 | 0,38 Holzstämme, 0,75 Felsbrocken, 0,25 Eisenerz, 0,25 Tonerde, 0,25 Stahlerz | 1.122 | +132 % | 2.372,5 s | 675 s (Steinbruch: Felsbrocken) | 13.877 |
| Stadtchronik | 25 | 9 | 5.435 | 5.435 | 0,68 Holzstämme, 1 Eisenerz, 0,3 Leinsamen, 0,3 Sand, 0,25 Stahlerz | 1.832 | +197 % | 3.257,5 s | 900 s (Schmelzhütte: Eisenerz) | 21.740 |

**Straßen:** so viele Gebäude je Schritt, dass die letzte Maschine nie wartet (je Schritt: Sekunden je Stück ÷ Sekunden der letzten Maschine, aufgerundet).

- **Papier:** 7 Gebäude + 18 Beete (letzte Maschine 1 s je Stück) – Erntebank: Flachspflanze 6 · Webstube: Papier 1 · Beet: Flachspflanze 18
- **Buch:** 13 Gebäude + 9 Beete (letzte Maschine 20 s je Stück) – Erntebank: Flachspflanze 3 · Webstube: Papier 1 · Holzfällerlager: Holzstamm 6 · Sägewerk: Platten 2 · Buchbinderei: Bücher 1 · Beet: Flachspflanze 9
- **Ratsglocke:** 19 Gebäude (letzte Maschine 60 s je Stück) – Lehmgrube: Tonerde 4 · Töpferei: Töpfe 1 · Steinbruch: Felsbrocken 2 · Steinmetz: Platten 1 · Töpferei: Schmelztiegel 1 · Schmelzhütte: Stahlerz 4 · Schmiede: Stahldraht 1 · Schmelzhütte: Eisenerz 2 · Schmiede: Stangen 1 · Drahtzieherei: Ketten 1 · Gießerei: Ratsglocken 1
- **Kettenbuch:** 26 Gebäude + 6 Beete (letzte Maschine 30 s je Stück) – Erntebank: Flachspflanze 2 · Webstube: Papier 1 · Holzfällerlager: Holzstamm 4 · Sägewerk: Platten 1 · Buchbinderei: Bücher 1 · Schmelzhütte: Stahlerz 8 · Schmiede: Stahldraht 2 · Schmelzhütte: Eisenerz 4 · Schmiede: Stangen 1 · Drahtzieherei: Ketten 1 · Buchbinderei: Kettenbücher 1 · Beet: Flachspflanze 6
- **Rathausuhr:** 48 Gebäude (letzte Maschine 60 s je Stück) – Lehmgrube: Tonerde 4 · Töpferei: Töpfe 1 · Steinbruch: Felsbrocken 12 · Steinmetz: Platten 2 · Töpferei: Schmelztiegel 1 · Schmelzhütte: Stahlerz 4 · Schmiede: Stahldraht 1 · Schmelzhütte: Eisenerz 4 · Schmiede: Stangen 1 · Drahtzieherei: Ketten 1 · Gießerei: Ratsglocken 1 · Holzfällerlager: Holzstamm 6 · Sägewerk: Stäbe 2 · Steinmetz: Zahnräder 2 · Zimmerei: Wellen 1 · Zimmerei: Räderwerke 1 · Schlosserei: Uhrwerke 1 · Schlosserei: Gewichte 1 · Uhrmacherei: Räderuhren 1 · Meisterwerkstatt: Rathausuhren 1
- **Stadtchronik:** 48 Gebäude + 6 Beete (letzte Maschine 90 s je Stück) – Holzfällerlager: Holzstamm 4 · Sägewerk: Platten 1 · Schmelzhütte: Eisenerz 10 · Schmiede: Stangen 2 · Zimmerei: Verst. Platten 1 · Erntebank: Flachspflanze 2 · Schreibstube: Zeichenbretter 1 · Schmiede: Bleche 2 · Feinschmiede: Scharniere 1 · Feinschmiede: Zirkel 1 · Ofen: Holzstamm 3 · Schreibstube: Reißzeuge 1 · Schreibstube: Reißbretter 1 · Ofen: Sand 3 · Steinmetz: Linsen 1 · Uhrmacherei: Fernrohre 1 · Instrumentenbau: Messtische 1 · Schmiede: Fläschchen 1 · Schreibstube: Tinte 1 · Instrumentenbau: Landkarten 1 · Webstube: Papier 1 · Buchbinderei: Bücher 1 · Schmelzhütte: Stahlerz 3 · Schmiede: Stahldraht 1 · Drahtzieherei: Ketten 1 · Buchbinderei: Kettenbücher 1 · Buchbinderei: Stadtchroniken 1 · Beet: Flachspflanze 6

**Neue Gebäude**

| Gebäude | Bereich | Baukosten | Wert der Waren | Grenze | Rohstoffe darin |
|---|---|---|---|---|---|
| Gießerei | Eisen | 30 Ziegel + 2 Schmelztiegel | 888 | 960 | 0,25 Felsbrocken, 0,8 Tonerde (631 Gold) |
| Buchbinderei | Werkstatt | 2 Hobel + 1 Zeichenbrett | 557 | 960 | 0,35 Holzstämme, 0,13 Eisenerz, 0,2 Leinsamen, 0,05 Stahlerz (330 Gold) |

**Fläche und Kamera**

Welt bis Level 24: 94 × 86 Felder; mit Level 25: 102 × 94 (+1 Streifen je Seite, 150.000 Gold je Streifen).
Ganz herausgezoomt braucht die Kamera 1,85 × 102 = 188,7; sie geht heute bis 190 (`src/view3d/camera3d.js`) – reicht.

**Laden-Lager:** höchstens 3.000 Plätze (Laden wie auf Level 24 mit allen Ausbauten); größter Auftrag: Nr. 1 mit 60 Stück.
