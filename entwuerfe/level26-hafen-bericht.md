# Prüfbericht: Level 26 „Der Hafen“

Entwurf `entwuerfe/level26-hafen.mjs` · geprüft gegen den Stand bis Level 25 · erzeugt mit `node tools/entwurf.mjs entwuerfe/level26-hafen.mjs`

> Das Werkzeug rechnet und prüft nur: Es ergänzt keine fehlenden Angaben, schlägt nichts vor und ändert keine Spieldaten. Ins Spiel kommt ein Level erst nach Tobias' OK, von Hand.
> ❌ so würde das Spiel nicht laufen · ⚠️ weicht von einer bestehenden Regel oder Konvention ab (Tobias entscheidet) · 🔗 Abhängigkeit oder Hinweis · ✅ passt

**Ergebnis:** ❌ 24 Fehler · ⚠️ 1 Abweichung · 🔗 3 Hinweise, 4 alte Waren mit neuen Abnehmern

## 1. Übernommen – so steht der Entwurf in der Datei

| Angabe | Entwurf |
|---|---|
| Level | 26 |
| Name | Der Hafen |
| Lehrmeister | – (nicht angegeben) |
| Kapitelende | nein |
| Aufstieg | ❌ fehlt |
| Geschenk | ❌ fehlt |
| Fläche | ❌ fehlt |

**Neue Waren**

| Ware | Wert |
|---|---|
| Hanfsamen | Rohstoff, Kaufpreis ❌ fehlt (wächst zu Hanf) |
| Hanf | Pflanze (wächst im Beet) |
| Hanffaser | ❌ fehlt |
| Seil | ❌ fehlt |
| Lot | ❌ fehlt |
| Schiffslaterne | ❌ fehlt |
| Kompass | ❌ fehlt |
| Seekarte | ❌ fehlt |

**Neue Gebäude**

| Gebäude | Bereich | Baukosten | Eingänge | Größe |
|---|---|---|---|---|
| Seilerei | ❌ fehlt | ❌ fehlt | ❌ fehlt | – (nicht angegeben) |

**Rezepte**

| Ware | Maschine (Einstellung) | Zutaten | Menge | Zeit |
|---|---|---|---|---|
| Seil | Seilerei (Seile) | 5 Hanffasern | 1 | ❌ fehlt |
| Lot | Seilerei (Lote) | 1 Gewichtstein + 1 Seil | 1 | ❌ fehlt |
| Schiffslaterne | Gießerei (Schiffslaternen) | 1 Laterne + ❌ Kette | 1 | ❌ fehlt |
| Kompass | Meisterwerkstatt (Kompasse) | 1 Lupe + 1 Nähnadeln | 1 | ❌ fehlt |
| Seekarte | Buchbinderei (Seekarten) | 1 Landkarte + 1 Kompass | 1 | ❌ fehlt |

- Rohstoff-Gebäude: Erntebank macht aus Hanf Hanffaser
- Beet: Beet – aus Hanfsamen wächst Hanf in ❌ fehlt

**Aufträge**

❌ fehlt

## 2. ❌ Fehler – so würde das Spiel nicht laufen

- **Waren:** Hanfsamen: Kaufpreis beim Händler fehlt.
- **Waren:** Hanffaser: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Waren:** Seil: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Waren:** Lot: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Waren:** Schiffslaterne: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Waren:** Kompass: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Waren:** Seekarte: Wert fehlt (Zahl oder ausdrücklich „nach Regel“).
- **Gebäude:** Seilerei: Bereich im Katalog fehlt.
- **Gebäude:** Seilerei: Baukosten fehlen.
- **Gebäude:** Seilerei: Zahl der Eingänge fehlt.
- **Rezepte:** Seil: Zeit fehlt.
- **Rezepte:** Lot: Zeit fehlt.
- **Rezepte:** Schiffslaterne: Menge für Zutat Kette fehlt oder ist keine ganze Zahl.
- **Rezepte:** Schiffslaterne: Zeit fehlt.
- **Rezepte:** Kompass: Zeit fehlt.
- **Rezepte:** Seekarte: Zeit fehlt.
- **Beete:** Hanf: Zeit im Beet fehlt.
- **Aufträge:** Aufträge fehlen.
- **Aufstieg:** Preis für den Aufstieg fehlt.
- **Aufstieg:** Geschenk nicht angegeben (kein Geschenk: geschenk: null).
- **Fläche:** Fläche nicht angegeben (keine neue Fläche: flaeche: null).
- **Waren:** Schiffslaterne: Keine Maschine stellt diese Ware her.
- **Rezepte:** Seil: 1 verschiedene Zutaten – Seilerei hat 0 Eingänge, höchstens 2 Zutaten je Rezept. *(Quelle: Tobias, Chat 19; `tests/schreibstube.test.js`)*
- **Rezepte:** Lot: 2 verschiedene Zutaten – Seilerei hat 0 Eingänge, höchstens 2 Zutaten je Rezept. *(Quelle: Tobias, Chat 19; `tests/schreibstube.test.js`)*

Was von einer fehlenden oder falschen Angabe abhängt, ist unten nicht gerechnet (leer bzw. „nicht berechenbar“) – es wird nichts angenommen.

## 3. ⚠️ Regeln und Konventionen

Jede Regel mit ihrer Quelle. Eine Abweichung ist kein Fehler – Tobias entscheidet, eine begründete Ausnahme bleibt möglich. ❌ steht hier bei festen Grenzen des Spiels.

| Regel | Quelle | Ergebnis |
|---|---|---|
| höchstens 4 Einstellungen je Maschine | Tobias, Chat 32; `tests/sternwarte.test.js` | ✅ passt |
| höchstens 2 Eingänge je Maschine und höchstens 2 verschiedene Zutaten je Rezept | Tobias, Chat 19; `tests/schreibstube.test.js` | ❌ Seil: 1 verschiedene Zutaten – Seilerei hat 0 Eingänge, höchstens 2 Zutaten je Rezept.<br>❌ Lot: 2 verschiedene Zutaten – Seilerei hat 0 Eingänge, höchstens 2 Zutaten je Rezept. |
| Wert = Wert der Zutaten + 20 %, je Stück, gerundet | `docs/inhalte/WAREN.md` („jede weitere Stufe rund 20 % mehr als ihre Zutaten“), `tests/combo.test.js` | nicht betroffen |
| Baukosten höchstens so viel, wie ein Rohstoff seiner Stufe als Teile einbringt (Level 1: 40 Holzplatten, Level 2: 40 Steinplatten, ab Level 3: 40 Eisenstangen); bis Level 2 außerdem höchstens ein Holzstamm | `docs/inhalte/GEBAEUDE.md`, `tests/market.test.js` | ✅ passt |
| Gebäude im Bereich Erde höchstens so viel, wie ein Leinsamen als Verbände einbringt | `docs/inhalte/GEBAEUDE.md`, `tests/apotheke.test.js`, `tests/badehaus.test.js` | nicht betroffen |
| 2–5 Aufträge je Level | Tobias; `docs/inhalte/LEVEL.md`, `tests/levels.test.js` | ⚠️ 0 Aufträge – sonst 2 bis 5 je Level. |
| jeder Aufstieg kostet mehr als der vorige | `tests/levels.test.js` | nicht betroffen |
| ab Level 11 kein Geschenk mehr | Tobias, Chat 28 („Das sollte mit Level 10 enden“); `tests/levels.test.js` | ✅ passt |
| Gebäude mit Herstellung sind 2 × 2 groß (bisher alle; kein allgemeiner Test) | `src/core/data/buildings.js`; je Gebäude geprüft, z. B. `tests/stadtrecht.test.js` | offen: Größe steht nicht im Entwurf (Seilerei) |
| Katalog-Reihenfolge: ein neues Gebäude kommt hinter die alten seines Bereichs (Konvention) | Tobias, Chat 47; `docs/inhalte/GEBAEUDE.md`, `tests/regeln.test.js` (R1) | nicht betroffen |
| Meilenstein-Satz von Hilde am Ende eines Kapitels (Konvention) | Tobias, Chat 47; `docs/inhalte/LEVEL.md`, `tests/regeln.test.js` (R4) | nicht betroffen (kein Kapitelende) |

*Nicht automatisch geprüft* (Grenzen des Werkzeugs): ob Gebäude im Bereich Erde nur Werkzeug-Waren kosten (die Doku sagt „Werkzeug-Waren“, die Tests prüfen „Waren bis Level 6“, die Badestube kostet Ton-Waren); eine Wert-Regel für Waren aus Rohstoff-Gebäuden und Beeten (es gibt keine); Texte, Geschichte und Aussehen.

## 4. 🔗 Abhängigkeiten

- 🔗 **Verwendung:** Lot wird nirgends gebraucht – weder als Zutat noch als Baukosten noch in einem Auftrag (nur für die Theke).
- 🔗 **Verwendung:** Schiffslaterne wird nirgends gebraucht – weder als Zutat noch als Baukosten noch in einem Auftrag (nur für die Theke).
- 🔗 **Verwendung:** Seekarte wird nirgends gebraucht – weder als Zutat noch als Baukosten noch in einem Auftrag (nur für die Theke).

**Alte Waren mit neuen Abnehmern**

| Ware | bisher gebraucht für | neu dazu |
|---|---|---|
| Gewichtstein | 2: Räderuhr, Baukosten Apotheke | Lot |
| Lupe | nichts | Kompass |
| Landkarte | 1: Stadtchronik | Seekarte |
| Nähnadeln | 1: Nähzeug | Kompass |

**Änderungen an alten Inhalten**

Keine – der Entwurf ändert nichts an alten Waren, Rezepten oder Gebäuden.

**Einstellungen je Maschine danach** (höchstens 4)

| Maschine | belegt | frei |
|---|---|---|
| Seilerei | 2 | 2 |
| Meisterwerkstatt | 4 | 0 |
| Buchbinderei | 4 | 0 |

**Stufen („Raute“): Waren je Stufe**

| | Stufe 1 | Stufe 2 | Stufe 3 | Stufe 4 | Stufe 5 | Stufe 6 | Stufe 7 | Stufe 8 | Stufe 9 | zusammen |
|---|---|---|---|---|---|---|---|---|---|---|
| bis Level 25 | 13 | 20 | 23 | 13 | 11 | 8 | 2 | 1 | 1 | 92 |
| mit Level 26 | 13 | 20 | 23 | 13 | 11 | 8 | 2 | 1 | 1 | 92 |

Längste Kette der neuen Waren: Seekarte (Stufe 9); höchste Stufe bisher: 9.

**Für den Einbau noch nötig** (steht nicht im Entwurf; entscheidet Tobias beim Einbau, das Werkzeug prüft es nicht)

- Laden-Daten für Level 26: Lagerplätze, Thekengröße, Kundentakt (`data/shop.js`)
- Größe der Gebäude: Seilerei
- 3D-Aussehen, Zeichen und Farbe der neuen Gebäude: Seilerei
- Form auf dem Band, Bild und Farbe der neuen Waren: Hanffaser, Seil, Lot, Schiffslaterne, Kompass, Seekarte
- Geschichte: Brief zum Level, Sprechblasen, Lehrmeister
- Tests für Level 26 (drei Plätze: eigener Level-Test, eingefrorene Tests, zentrale Regeln)

## 5. 📊 Zahlen

Nur gerechnet, nicht bewertet. Alles je Stück und ohne Wege auf den Bändern (wie `docs/inhalte/ZAHLEN.md`).

**Level 26: die Aufträge** (–)

| | Level 25 | Level 26 (Entwurf) | Vergleich |
|---|---|---|---|
| Gold beim Abgeben | 90.242 | nicht berechenbar | – |
| Erfahrung | 27.073 | nicht berechenbar | – |
| Rohstoffe kosten | 40.139 Gold | nicht berechenbar | – |
| Pflanzen | 7,8 | nicht berechenbar | – |
| Maschinenzeit | 18,3 h | nicht berechenbar | – |
| Engpass (eine Straße) | 3,9 h (Beet: Flachspflanze) | nicht berechenbar | – |

**Je neue Ware**

| Ware | ab Level | Stufe | Wert | nach der Regel | Rohstoffe darin | Rohstoffe kosten | Aufschlag | Maschinenzeit je Stück | Engpass je Stück | eine Straße: Gold/h |
|---|---|---|---|---|---|---|---|---|---|---|
| Hanffaser | 26 | 1 | ❌ fehlt | – | nicht berechenbar | | | | | |
| Seil | 26 | 2 | ❌ fehlt | – | nicht berechenbar | | | | | |
| Lot | 26 | 4 | ❌ fehlt | – | nicht berechenbar | | | | | |
| Schiffslaterne | – | – | ❌ fehlt | – | nicht berechenbar | | | | | |
| Kompass | 26 | 4 | ❌ fehlt | 401 | nicht berechenbar | | | | | |
| Seekarte | 26 | 9 | ❌ fehlt | – | nicht berechenbar | | | | | |

**Straßen:** so viele Gebäude je Schritt, dass die letzte Maschine nie wartet (je Schritt: Sekunden je Stück ÷ Sekunden der letzten Maschine, aufgerundet).

- Hanffaser: nicht berechenbar
- Seil: nicht berechenbar
- Lot: nicht berechenbar
- Schiffslaterne: nicht berechenbar
- Kompass: nicht berechenbar
- Seekarte: nicht berechenbar

**Neue Gebäude**

| Gebäude | Bereich | Baukosten | Wert der Waren | Grenze | Rohstoffe darin |
|---|---|---|---|---|---|
| Seilerei | – | – | 0 | 960 |  (0 Gold) |

**Fläche und Kamera**

Welt bis Level 25: 102 × 94 Felder; mit Level 26: 102 × 94 (keine neue Fläche).
Ganz herausgezoomt braucht die Kamera 1,85 × 102 = 188,7; sie geht heute bis 190 (`src/view3d/camera3d.js`) – reicht.

**Laden-Lager:** höchstens 3.000 Plätze (Laden wie auf Level 25 mit allen Ausbauten).
