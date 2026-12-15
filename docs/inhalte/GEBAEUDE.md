# Gebäude

> Gehört zu `docs/SPIEL.md`. Nur lesen, wenn wir an Inhalten arbeiten (neues Level, Preise, Baukosten, Rezepte). Alle Zahlen sind Platzhalter – maßgeblich sind die Datentabellen in `src/core/data/`. Bei jeder Änderung den Text **ersetzen**, nicht ergänzen.

| Gebäude | Bereich | Größe | Was es tut | ab Level | Baukosten |
|---|---|---|---|---|---|
| 🪓 Holzfällerlager | Holz | 2 × 2 | 1 Holzstamm → 200 Holzblöcke (15 min), Vorrat 3 | 1 | 10 Holzplatten + 10 Holzstäbe |
| 🪚 Sägewerk | Holz | 2 × 2 | „Platten“ oder „Stäbe“: 5 Holzblöcke → 1 Holzplatte bzw. Holzstab | 1 | 40 Holzblöcke |
| 🛠️ Zimmerei | Holz | 2 × 2, 2 Eingänge | Zahnradwelle · Räderwerk · Verstärkte Holzplatte · „Mörser“ (erst ab Level 14 wählbar) | 4 | 20 Holzplatten + 10 Eisenstangen |
| ⛏️ Steinbruch | Stein | 2 × 2 | 1 Felsbrocken → 200 Steinblöcke (15 min), Vorrat 3 | 2 | 10 Holzplatten + 5 Holzstäbe |
| ⚒️ Steinmetz | Stein | 2 × 2 | „Platten“ oder „Zahnräder“: 5 Steinblöcke → 1; ab Level 17 „Linsen“ (10 Glas → 1, 30 s) und „Kristallsand“ (5 Glas → 1, 10 s) | 2 | 30 Steinblöcke + 5 Holzstäbe |
| 🔮 Zauberkessel | Zauberei (bis v0.62.0 Stein; Turmdach violett) | 2 × 2, 2 Eingänge, **Feuerfach** | „Traumtränke“: 1 Tinktur + 5 Kamillenblüten → 1 (60 s); „Heiltränke“ (erst ab Level 16): 1 Tinktur + 2 Heilpuder → 1 (60 s); „Lebenstränke“ (ab Level 18): 1 Heiltrank + 5 Farnwedel → 1 (90 s); „Manatränke“ (ab Level 18): 1 Traumtrank + 2 Kristallsand → 1 (90 s); das Feuer verbrennt 5 Holzkohle je Trank – das Fach fasst 100, nachlegen von Hand mit „🔥 Auffüllen“ aus dem Laden-Lager; ohne Feuer wartet der Kessel („Feuer aus“) | 15 | 30 Steinplatten + 10 Eisenbleche (gemauerter Herd, Kessel aus Eisenblech) |
| 🌼 Kräutermühle | Stein | 2 × 2 | „Heilpuder“: 5 Ringelblüten → 1 (15 s) | 16 | 10 Mörser + 4 Räderwerke (Mahlschalen und Antrieb; 862 Gold Warenwert) |
| 🪣 Lehmgrube | Stein | 2 × 2 | 1 Tonerde → 200 Tonklumpen (15 min), Vorrat 3; in 3D eine offene Grube mit nassem Lehm, darüber ein Dach mit Seilwinde (dreht sich beim Arbeiten), Karren und Spaten | 21 | 20 Holzplatten + 2 Zahnradwellen (Verschalung und Seilwinde; 336 Gold) |
| 🏺 Töpferei | Stein | 2 × 2, 2 Eingänge | „Töpfe“ (5 Tonklumpen → 1, 10 s) · „Kacheln“ (5 Tonklumpen + 2 Glas, 20 s) · „Öllampen“ (1 Tontopf + 5 Flachsfasern, 20 s); 4. Einstellung frei; in 3D ein Steinhaus mit Schornstein, davor eine Drehscheibe mit Topf (dreht sich), ein Regal mit Töpfen und ein Brennofen, dessen Luke glüht | 21 | 50 Ziegel + 2 Räderwerke (das neue Baumaterial und die Drehscheibe; 616 Gold) |
| 🔥 Schmelzhütte | Eisen | 2 × 2 | 1 Eisenerz → 200 Eisenbarren, ab Level 22 1 Stahlerz → 200 Stahlbarren (je 15 min), Vorrat 3, auch gemischt | 3 | 20 Steinplatten + 10 Holzplatten |
| 🔨 Schmiede | Eisen | 2 × 2 | „Bleche“ oder „Stangen“: 5 Eisenbarren → 1; „Fläschchen“: 5 Glas → 1 (erst ab Level 13 wählbar); „Stahldraht“: 5 Stahlbarren → 1 (20 s, ab Level 22) | 3 | 10 Steinplatten + 30 Eisenbarren |
| ⚙️ Feinschmiede | Eisen | 2 × 2, 2 Eingänge | Scharnier · Schlüssel · Zirkel · ab Level 19 „Laternen“ (5 Eisenbleche + 5 Glas, 20 s) | 5 | 10 Eisenbleche + 2 Räderwerke |
| 🔪 Schleiferei | Eisen | 2 × 2, 2 Eingänge | „Klingen“ (5 Stahlbarren → 1, 30 s) · „Messer“ (1 Klinge + 2 Holzstäbe, 30 s) · „Nähnadeln“ (1 Stahldraht → 5, 15 s) · „Scheren“ (2 Klingen + 1 Scharnier, 60 s); in 3D ein Steinhaus mit Esse (raucht), davor ein Bach mit Wasserrad und ein großer Schleifstein im Holzgestell über einem Trog – beim Arbeiten drehen sich Rad und Stein, an der Klinge leuchten Funken; eine Bank mit Messern, Stahlbarren am Eingang | 22 | 50 Ziegel + 2 Zahnradwellen (Mauern und Antrieb des Schleifsteins; 616 Gold) |
| 🔐 Schlosserei | Eisen | 2 × 2, 2 Eingänge | Gewichtstein · Uhrwerk · Vorhängeschloss · ab Level 19 „Schatztruhen“ (1 Kastenschloss + 5 Verstärkte Holzplatten, 60 s) | 6 | 1 Scharnier + 2 Verstärkte Holzplatten |
| 🌱 Beet | Erde | 2 × 2, kein Band | 1 Samen → 1 Pflanze (30 min), säen und ernten von Hand; in 3D wachsen 3 × 3 Pflanzen sichtbar. **✨ Zauberbeet** (Pflanzen-Zauber ab Stufe 1): Ausgang rechts oben wie die Erntebank; liegt dort ein Band (oder eine Maschine mit Eingang), erntet es die reife Pflanze selbst und macht 50 Stück in 10 min aufs Band, sonst von Hand ernten; ab Stufe 2 fasst es 2, ab Stufe 3 drei Samen | 7 | 10 Holzplatten + 10 Steinplatten |
| 🪢 Erntebank | Erde | 2 × 2 | 1 Pflanze → 50 Flachsfasern, Ringelblüten, Schafgarbenblüten, Kamillenblüten bzw. Farnwedel (10 min), Vorrat 3, auch gemischt | 7 | 10 Holzplatten + 2 Zahnradwellen |
| 🧵 Webstube | Erde | 2 × 2 | „Verbände“: 5 Flachsfasern → 1 Verband (10 s) · ab Level 23 „Zwirn“: 5 Flachsfasern → 1 Zwirn (10 s) | 7 | 20 Holzstäbe + 2 Räderwerke |
| 🌿 Kräuterstube | Erde | 2 × 2, 2 Eingänge | „Heilverbände“ · „Kompressen“ · „Wundverbände“ (erst ab Level 10 wählbar) · „Heilertaschen“ (ab Level 19: 1 Heilpäckchen + 2 Mörser, 30 s) | 8 | 10 Holzplatten + 5 Eisenbleche + 2 Zahnradwellen |
| ⚗️ Apotheke | Erde | 2 × 2, 2 Eingänge | „Kräutermischungen“ · „Kamillenkissen“ · „Heilpäckchen“ · „Tinkturen“ (erst ab Level 14 wählbar) | 12 | 1 Verstärkte Holzplatte + 1 Gewichtstein (Regal und Apothekerwaage) |
| 🛁 Badestube | Erde | 2 × 2, 2 Eingänge | „Salben“ (1 Tontopf + 1 Heilpuder, 20 s) · „Rasierzeug“ (1 Messer + 1 Salbe, 45 s) · „Nähzeug“ (5 Nähnadeln + 2 Zwirn, 30 s) · „Badertaschen“ (1 Schere + 1 Nähzeug, 60 s); in 3D ein Steinhaus mit grünem Dach und Schornstein (raucht), davor ein Holzzuber, aus dem beim Arbeiten Dampf steigt, ein Kupferkessel über dem Feuer (glüht), eine Leine mit Tüchern (schwingen) und über der Tür eine Messingschüssel, das alte Zeichen der Bader; Klang: Blubbern | 23 | 30 Ziegel + 4 Kacheln (Mauern und gekacheltes Becken; 452 Gold) |
| ♨️ Ofen (früher Kohlenmeiler) | Holz | 2 × 2 | 1 Holzstamm → 100 Holzkohle, ab Level 13 auch 1 Sand → 100 Glas, ab Level 21 1 Tonerde → 100 Ziegel (je 15 min), Vorrat 3, auch gemischt | 9 | 20 Steinplatten + 2 Verstärkte Holzplatten |
| 📐 Schreibstube | Werkstatt | 2 × 2, 2 Eingänge | „Zeichenbretter“ · „Reißzeuge“ · „Reißbretter“ (erst ab Level 12 wählbar) · ab Level 20 „Tinte“ (1 Fläschchen + 10 Holzkohle, 20 s) | 9 | 1 Verstärkte Holzplatte + 1 Zirkel |
| 🕰️ Uhrmacherei | Werkstatt | 2 × 2, 2 Eingänge | „Räderuhren“ · „Kastenschlösser“ · „Sternenuhren“ · ab Level 17 „Fernrohre“ (2 Linsen + 10 Eisenbleche, 60 s) | 11 | 1 Zirkel + 1 Uhrwerk |
| 🧭 Instrumentenbau | Werkstatt | 2 × 2, 2 Eingänge | „Astrolabien“ (1 Sternenuhr + 1 Fernrohr, 90 s) · „Messtische“ (1 Reißbrett + 1 Fernrohr, 90 s) · „Lupen“ (1 Linse + 5 Eisenstangen, 30 s) · ab Level 20 „Landkarten“ (1 Messtisch + 2 Tinte, 90 s); in 3D ein Steinhaus mit Armillarsphäre aus Messingringen, die sich beim Arbeiten dreht, und einem Messtisch mit leuchtender Linse | 19 | 1 Zirkel + 2 Linsen (950 Gold Warenwert) |
| 🪑 Kunstschreinerei | Holz | 2 × 2, 2 Eingänge | „Standuhren“ (1 Räderuhr + 3 Verstärkte Holzplatten, 90 s) · „Spieluhren“ (1 Uhrwerk + 5 Holzplatten, 45 s) · ab Level 22 „Hobel“ (1 Klinge + 2 Holzplatten, 45 s) · ab Level 23 „Werkzeugkisten“ (1 Hobel + 1 Messer, 45 s); in 3D ein Holzhaus mit Drechselbank (das Werkstück dreht sich beim Arbeiten) und einer Standuhr, deren Zifferblatt leuchtet | 20 | 3 Verstärkte Holzplatten + 1 Uhrwerk (907 Gold) |
| 🧪 Elixierküche | Zauberei | 2 × 2, 2 Eingänge, ohne Feuer | „Tränke der Jugend“ (1 Lebenstrank + 1 Manatrank, 90 s) · „Gute-Nacht-Körbe“ (1 Kamillenkissen + 1 Traumtrank, 60 s) · „Reiseapotheken“ (1 Heilertasche + 1 Lebenstrank, 60 s) · ab Level 21 „Räucherwerk“ (1 Tontopf + 1 Kräutermischung, 30 s); in 3D ein violetter Turm mit Tisch, Kupferschale (der Rührstab kreist) und leuchtenden Fläschchen | 20 | 10 Steinplatten + 20 Glas + 2 Linsen (588 Gold) |
| 📦 Lagerhaus | immer sichtbar | 2 × 1 | Zwischenlager 3 × 50, von Hand befüllen | 1 | 8 Holzplatten |
| 🌀 Versandportal | immer sichtbar | 1 × 1 | schickt Waren ins Laden-Lager | 1 | 10 Holzblöcke |
| ➡️ Förderband | immer sichtbar | 1 × 1 | transportiert | 1 | 1 Holzblock je Feld |

**Voll (4 Einstellungen):** Zimmerei, Steinmetz, Schmiede, Feinschmiede, Schlosserei, Schleiferei, Kräuterstube, Schreibstube, Uhrmacherei, Apotheke, Instrumentenbau, Zauberkessel, Elixierküche, Kunstschreinerei, Badestube. Freie Plätze: Sägewerk 2, Webstube 2, Kräutermühle 3, Töpferei 1.

**Regeln für Baukosten:** Das Sägewerk kostet nur Holzblöcke (erste Maschine ohne Platten). Jedes Gebäude kostet Waren früherer Stufen, damit sie ihren Wert behalten. Kein Gebäude kostet mehr, als ein Rohstoff seines Levels als Teile einbringt (Holz und Stein 240 Gold, ab Eisen 960; Kräuter-Gebäude höchstens 480, so viel wie ein Leinsamen als Verbände). Kräuter-Gebäude kosten nur Werkzeug-Waren (Tobias: aus Verbänden wird keine Maschine). Ein Test prüft die Grenze.

Intern heißen die Erntebank `flachsbreche` und der Ofen `kohlenmeiler` (alte Namen, damit Spielstände passen).

**Techbaum des Magiers „✨ Zauberturm“ (ab Level 20, `data/magic.js`):** Jede Stufe gilt für alle Gebäude des Elements, auch später gebaute. Warenwert in Klammern.

| Element | verzaubert | Stufe 1 | Stufe 2 | Stufe 3 |
|---|---|---|---|---|
| 🪵 Holz | Holzfällerlager, Ofen | Vorrat 4: 10 Verstärkte Holzplatten + 20 Räderwerke (4.320) | Vorrat 5: 150 Mörser + 25 Verstärkte Holzplatten (11.850) | Vorrat 6: 10 Standuhren + 30 Spieluhren (25.030) |
| 🪨 Stein | Steinbruch, Lehmgrube | Vorrat 4: 300 Steinplatten + 20 Linsen (4.680) | Vorrat 5: 100 Kristallsand + 30 Linsen (11.520) | Vorrat 6: 40 Fernrohre (25.360) |
| ⛓️ Eisen | Schmelzhütte (Eisen und Stahl) | Vorrat 4: 5 Scharniere + 5 Schlüssel (4.320) | Vorrat 5: 10 Zirkel + 25 Laternen (12.020) | Vorrat 6: 5 Schatztruhen + 8 Kastenschlösser (24.623) |
| 🌿 Pflanzen | Beet, Erntebank | Zauberbeete, Erntebank Vorrat 4: 50 Verbände + 20 Heilverbände (5.000) | 2 Samen, Vorrat 5: 20 Kamillenkissen + 10 Heilertaschen (11.400) | 3 Samen, Vorrat 6: 6 Reiseapotheken + 15 Gute-Nacht-Körbe (25.146) |

Alle 12 Stufen zusammen etwa 165.000 Gold Warenwert.
