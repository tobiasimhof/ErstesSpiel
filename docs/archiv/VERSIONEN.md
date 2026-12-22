# Versionshistorie

> **Archiv.** Wörtlich übernommen aus der README bis v0.18.0 (Abschnitt 9). Hier wird nur gesucht, nicht zu Beginn eines Chats gelesen. Verweise wie „Abschnitt 4.2“ oder „offene Frage 12“ beziehen sich auf die alte README: Abschnitte 3, 4 und 8 stehen in `KONZEPT-VERLAUF.md`, 6 in `PLAENE.md`, 7 in `ENTSCHEIDUNGEN.md`, 9 in `VERSIONEN.md`, 10 in `GESPRAECHE.md`. Den aktuellen Stand beschreiben `docs/SPIEL.md` und `docs/STAND.md`.

Neueste Version oben. Je Version: vorgenommen, Fragen, gemacht, geprüft.

### v0.77.10 – Korrektur zu v0.77.9 (22.12.2026, nur Doku)

`STAND.md` war in v0.77.9 mit 10.004 Byte über der Grenze von 10.000; `npm test` meldete 706 bestanden, 1 fehlgeschlagen, und die Version wurde trotzdem gemergt (Claudes Fehler: die Befehlskette hielt beim roten Test nicht an). `STAND.md` gekürzt, kein Spielcode geändert. Ab jetzt stoppt ein roter Test den Merge.

**Geprüft:** `npm test` ohne Fehler, vor dem Merge abgefragt.

### v0.77.9 – Phase 2 überdenken (22.12.2026, nur Doku)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Tobias' Rückmeldung zu Level 21–23 festhalten und mit den Spieldaten prüfen.

**Fragen:** Umbau nur Level 21–23? Was wird aus den kleinen Waren? Vorher Level 24 mit dem Test-Knopf ausprobieren? (offen, `PLAENE.md`)

**Gemacht:** `PLAENE.md` (Messung Level 1–20 gegen 21–25, Vorschlag), `STAND.md` (v0.77.6 fällt weg), `ENTSCHEIDUNGEN.md`, `GESPRAECHE.md`. Version 0.77.9.

**Geprüft:** `npm test`; kein Spielcode und kein Test geändert.

### v0.77.8 – Entwurf Level 26 begonnen (21.12.2026, nur Doku)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Tobias' Auswahl der Hafenwaren als Entwurf übertragen und seine Entscheidungen festhalten.

**Fragen:** Leitstraße mit Lotsenbesteck? 2 oder 3 Ketten in der Schiffslaterne? Ton erst ab Level 27? (offen, `PLAENE.md`)

**Gemacht:**
- Neu: `entwuerfe/level26-hafen.mjs` mit allem, was feststeht (fünf Waren, Zutaten, Maschinen, Seilerei, Hanf); Offenes ausgelassen. Bericht `entwuerfe/level26-hafen-bericht.md`: Die ❌ sind die offenen Angaben.
- `PLAENE.md`: Vergleich mit der Landkarten-Straße, Varianten, Vorschlag Leitstraße. `STAND.md` (v0.77.5 fällt weg), `AUSBLICK.md`, `ENTSCHEIDUNGEN.md`, `GESPRAECHE.md`. Version 0.77.8.

**Geprüft:** `npm test`; kein Spielcode und kein Test geändert.

### v0.77.7 – Vorbereitung Level 26 (21.12.2026, nur Doku)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Bestandsaufnahme für Level 26 und M2 Teil B (Tobias, Chat 48: „Noch keine Dateien ändern und noch keinen Levelentwurf erstellen.“) und danach seine Antworten festhalten.

**Fragen:** Beginnt mit Level 26 Kapitel 5, und reicht es bis Level 30? → Ja. Welche Rolle bekommt Hanf? → Nebenrolle, später evtl. mehr. Level 24 und 25 schon gespielt? → Nein, Tobias ist auf Level 23 und hat gerade viel für die Uni zu tun.

**Gemacht:**
- `PLAENE.md`: Bestandsaufnahme (was feststeht, was nur Skizze ist, Schwachstellen, Abhängigkeiten) und Vorbereitung M2 Teil B.
- `STAND.md`: „Kapitel-Ende ‚Die Stadt‘“ für Level 26 berichtigt (Kapitel 4 endet mit Level 25), nächster Schritt, Tobias' Fabrik (v0.77.4 fällt weg). `AUSBLICK.md`: Zeile Level 26 trennt Entschiedenes von Skizzen. `ENTSCHEIDUNGEN.md`, `GESPRAECHE.md`. Version 0.77.7.

**Geprüft:** `npm test`; kein Spielcode und kein Test geändert.

### v0.77.6 – Abschluss M5 (19.12.2026, nur Doku)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Tobias' Freigabe von M5 festhalten („Ich habe den vollständigen Bericht geprüft. M5 ist für mich freigegeben. Die drei größeren Abweichungen vom ursprünglichen Plan akzeptiere ich, da sie anhand der bestehenden Tests und Dokumentation nachvollziehbar begründet sind. Die bekannte Einschränkung beim historischen Datenstand ist ausreichend dokumentiert. Die unabhängigen Handrechnungen, Fehlerproben, unveränderten Spieldaten und die identische ZAHLEN.md-Ausgabe überzeugen mich.“) und, wie er es wünscht, „welche Einschränkungen wir bei seiner zukünftigen Verwendung berücksichtigen müssen“.

**Fragen:** keine.

**Gemacht:**
- v0.77.5 gemergt (#193), Pages erfolgreich.
- `LEVEL.md`: „Grenzen bei der Verwendung“ im Abschnitt „Ein neues Level planen“ (zehn Punkte); `entwuerfe/README.md` verweist darauf.
- `ENTSCHEIDUNGEN.md`: M5 abgeschlossen, Abweichungen akzeptiert; Ort der Grenzen. `PLAENE.md`: Abschluss beim Plan v0.77.5. `STAND.md` (v0.77.3 fällt weg), `GESPRAECHE.md`. Version 0.77.6.

**Geprüft:** `npm test` (Größe der Doku, Versionsnummer, Probe-Bericht unverändert); kein Spielcode und kein Werkzeug-Code geändert.

### v0.77.5 – Prüfwerkzeug für Level-Entwürfe (M5) (19.12.2026, nur Werkzeug)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** M5 nach Tobias' Entscheidungen zum Plan v0.77.4: alle fünf Berichtsteile, intern in einzeln getesteten Schritten; Werte „nach Regel“ nur ausdrücklich, mit Rechnung und Regel im Bericht, nie etwas ergänzt; Entwürfe und Berichte in eigenem Ordner; Prüfung mit `npm test`, Level-25-Probe, sieben Fehlerproben, unveränderten Spieldaten und gleichem `ZAHLEN.md`, Handrechnungen unabhängig vom Werkzeug.

**Fragen:** keine neuen; drei Plan-Regeln, die die Quellen nicht als feste Regel hergeben, sind nicht als Regel geprüft (in `PLAENE.md` und `ENTSCHEIDUNGEN.md`, zur Durchsicht).

**Gemacht:**
- `tools/zahlen.mjs`: `rechner(daten)` und `ECHTE_DATEN`; Ausgabe unverändert.
- Neu: `tools/entwurf.mjs` (Aufruf), `tools/entwurf/stand.mjs`, `einlesen.mjs`, `pruefen.mjs`, `bericht.mjs`; Ordner `entwuerfe/` mit `README.md`, `level25-probe.mjs` und `level25-probe-bericht.md`.
- Neu: `tests/entwurf.test.js` (19 Tests: Handrechnungen, künstliches Beispiel, Level-25-Probe, „nach Regel“, nichts ergänzt, sieben Fehlerproben, Daten im Speicher und als Dateien unverändert, Bericht aktuell, Level und Belohnungen wie das Spiel, Kamera-Grenze lesbar).
- Doku: `TECHNIK.md` (neue Dateien und Test; zwei lange Zeilen gekürzt), `LEVEL.md` (Ein neues Level planen), `STAND.md` (v0.77.2 fällt weg), `PLAENE.md`, `ENTSCHEIDUNGEN.md`, `GESPRAECHE.md`. Version 0.77.5.

**Geprüft:**
- `npm test` 707 von 707 (688 + 19 neue in `tests/entwurf.test.js`).
- **Level-25-Probe** (Entwurf v0.76.1 aus Chat 46 als `entwuerfe/level25-probe.mjs`, gegen den Stand bis Level 24): 90.242 Gold, 27.073 Erfahrung, 18,3 h Maschinenzeit, Engpass 3,9 h am Beet (Flachspflanze), Rohstoffe 40.139 Gold (13,8 Holzstämme, 6,4 Felsbrocken, 10,6 Eisenerz, 7,8 Leinsamen, 1,8 Sand, 5,3 Tonerde, 9,3 Stahlerz), 7,8 Pflanzen; Werte und Stufen Papier 5 (2), Buch 96 (3), Ratsglocke 1.598 (4), Kettenbuch 1.325 (4), Rathausuhr 2.602 (6), Stadtchronik 5.435 (9); Baukosten Gießerei 888, Buchbinderei 557; Raute 1:13 · 2:20 · 3:23 · 4:13 · 5:11 · 6:8 · 7:2 · 8:1 · 9:1; Straßen Buch 13 + 9 Beete, Ratsglocke 19 (4 Lehmgruben, 4 Schmelzhütten Stahl, 2 Eisen), Kettenbuch 26 + 6, Rathausuhr 48, Stadtchronik 48 + 6 (3 Buchbindereien, 10 Schmelzhütten Eisen, 3 Stahl); freie Einstellungen Webstube 1, Meisterwerkstatt 1, Buchbinderei 1, Gießerei 3; Aufstieg 54 %; kein ❌, kein ⚠️, kein 🔗-Hinweis. Mit allen sechs Werten „nach Regel“: dieselben Werte, Rechnung im Bericht.
- **Unabhängig von den Rechenfunktionen** (feste Zahlen im Test, Herleitung in den Kommentaren): Buch (Straße 13 + 9 aus den Sekunden je Schritt, Maschinenzeit 20 + 10 + 25 + 60 + 112,5 = 227,5 s, Rohstoffe 54,875 Gold), Level 25 (Gold 4.800 + 13.250 + 23.970 + 15.612 + 32.610 = 90.242, Erfahrung 27.073, Aufstieg 54 %, Baukosten 888 und 557, Ratsglocke (324 + 1.008) × 1,2 → 1.598), künstliches Beispiel mit eigenen Waren (Probe-Erz, Probe-Mine, Probe-Werk: Werte nach Regel 29 und 59, Rohstoffe, Zeiten, Engpass, Straße 9 Gebäude, Level 735 Gold und 221 Erfahrung). Nicht unabhängig, ehrlich so benannt: die Level-25-Zahlen aus `ZAHLEN.md` (dieselben Rechenteile); die Straßen und Stufen aus Chat 46 stammen aus eigenen Skripten vor dem Werkzeug.
- **Sieben Fehlerproben**, jede richtig eingeordnet: Ratsglocke 1.700 → ⚠️ +6,4 % (Folge: Rathausuhr ⚠️ −4,5 %, weil ihre Zutat teurer wird); Gießerei mit 5 Einstellungen → ❌; Auftrag mit unbekannter Ware → ❌, Gold des Levels nicht gerechnet; Buchbinderei 4 Hobel + 2 Zeichenbretter → ⚠️ 1.114 über 960; Rezept ohne Zeit → ❌, Maschinenzeit leer (Ratsglocke bleibt berechenbar); Buch braucht Kettenbuch → ❌ Kreislauf; neue Ware ohne Verwendung → 🔗.
- **Gegenprobe am Werkzeug:** acht absichtliche Fehler (Straße gerundet statt aufgerundet, Preisregel 1,25, keine Kopie der Tabellen, Kreislauf nicht gemeldet, Bericht nach `src/`, 5 Einstellungen erlaubt, Engpass ohne Beete, fehlende Zeit ergänzt) – jeder von mindestens einem Test erkannt.
- **Spieldaten unverändert:** im Speicher (alle Tabellen nach Probe, Änderungs-Entwurf, Kreislauf und künstlichem Beispiel gleich), als Dateien (Prüfsummen aller Projektdateien vor und nach `node tools/entwurf.mjs`: nur der Bericht in `entwuerfe/` wird geschrieben, mit gleichem Inhalt); seit v0.77.4 in `src/` und `index.html` nur die Versionsnummer geändert.
- **`ZAHLEN.md` Zeichen für Zeichen gleich:** Prüfsumme vorher und nachher gleich (d53115cf…), die Ausgabe des Werkzeugs von v0.77.4 und die neue sind gleich (26.237 Zeichen); Level der Waren und Rezepte, Belohnungen und Erfahrung wie die Spielfunktionen (jetzt als Test).
- Kein Browser-Test (Tobias: bei dieser reinen Werkzeugänderung nicht erforderlich).

**Einschränkungen:** Rechnet wie `ZAHLEN.md` ohne Wege auf den Bändern, ohne Theken-Zufall und ohne Bauzeit; eine Straße hat je Schritt so viele Gebäude, dass die letzte Maschine nie wartet (Band-Tempo nicht berücksichtigt). Kennt nur die Regeln, die heute in Tests und Doku stehen. Keine Wert-Regel für Waren aus Rohstoff-Gebäuden und Beeten; „nur Werkzeug-Waren“ bei Erde nicht geprüft. Der „Stand bis Level N“ nimmt nur weg, was spätere Level neu gebracht haben – alte Werte, die ein späteres Level geändert hat (Level 24, Weg A), bleiben die neuen. Die Kamera-Grenze wird als Text aus `camera3d.js` gelesen (three.js lässt sich in node nicht laden); ob Knöpfe die Welt verdecken, prüft es nicht. Die Laden-Daten des neuen Levels stehen nicht im Entwurf: Die Lager-Prüfung nimmt den Laden des Levels davor mit allen Ausbauten. Texte, Geschichte, 3D-Aussehen und Warenformen prüft es nicht (nur als „für den Einbau noch nötig“ gelistet). Ein Entwurf ist eine Programmdatei (`.mjs`), die Claude aus Tobias' Beschreibung schreibt.

### v0.77.4 – Abschluss M2 Teil A, Plan M5 (19.12.2026, nur Doku)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Tobias' Rückmeldung zu v0.77.3 festhalten („M2 Teil A ist für mich erfolgreich abgeschlossen.“) und den Umsetzungsplan für M5 vorlegen („Bitte erstelle zunächst einen konkreten Umsetzungsplan für das Levelplanungs-Werkzeug. Noch keine Umsetzung.“).

**Fragen:** an Tobias, zum Umfang von M5 – vier Fragen am Ende des Entwurfs in `PLAENE.md` (Umfang, Werte „nach Regel“, Ablage der Entwürfe, Prüfung vor dem Merge).

**Gemacht:**
- `PLAENE.md`: Entwurf M5 – Ablauf, Eingaben, Bericht in fünf Teilen, geprüfte Regeln mit Quelle, was das Werkzeug nicht tut, Prüfung gegen Level 25 mit bekannten Werten, Fehlerproben, Umsetzung, Einschränkungen.
- `ENTSCHEIDUNGEN.md`: M2 Teil A abgeschlossen und bleibt unverändert; ob Bedienelemente Teile der Welt verdecken, ist eine mögliche spätere Frage zur mobilen Oberfläche, kein Auftrag.
- `STAND.md` (v0.77.1 fällt weg; Frage 16 um den Hinweis ergänzt), `GESPRAECHE.md`. Version 0.77.4.

**Geprüft:** `npm test` (Größe der Doku, Versionsnummer); kein Spielcode geändert.

### v0.77.3 – Browser-Test eingefroren (M2 Teil A) (17.12.2026, nur Tests)

Am Spiel ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Maßnahme M2 Teil A aus der Analyse der übrigen Maßnahmen (Chat 47, Kurzfassung in `PLAENE.md`): Die Prüfungen im Browser-Test, die ein reines neues Level bisher ändern musste, nach dem Muster von M1 einfrieren. Tobias: „Bitte weiterhin ausschließlich M2 Teil A. Keine datengetriebenen Level-Abschnitte, kein kurzer Browser-Test und keine weiteren Optimierungen nebenbei.“

**Fragen:** Kamera-Abstand? → Die feste 190 wird „höchstens 1,85 × die längere Weltseite“; die eigentliche Prüfung bleibt „die ganze Welt im Bild“ (Tobias: „Die Formel allein darf nicht zum Selbstzweck werden.“ – geprüft: das Bild wird mit der echten Kamera gerechnet, die Formel allein beweist nichts). Reicht die Anzahl der alten Waren? → Nein (Tobias): Liste der 92 Waren statt nur der Zahl; alte Gebäude schützt M1 schon mit Einträgen, Bereichen und Reihenfolge (`bauleiste.test.js`).

**Gemacht:**
- `fabrik.cjs`: 12 Kataloglisten der alten Level-Abschnitte (Holz, Stein und Zauberei je 1, Eisen 4, Werkstatt 3, Erde 2; Zuordnung in `PLAENE.md`) vergleichen bis Level 25 (`catalogTiles25`); „Katalog passt auf den Bildschirm“ zählt weiter alle Kacheln, drei Meldungen nennen die echte Zahl der Kacheln.
- `spiel3d.cjs`: Waren auf dem Band – alle mit Form, darunter genau die 92 aus `WAREN25`; Belastungstest „mindestens“ wie auf Level 25 (102 × 94, 837 Gebäude, 1.600 Bänder); ganz herausgezoomt die ganze Welt im Bild, Abstand höchstens 1,85 × längere Weltseite.
- `helpers.cjs`: `catalogTiles25`, `bis25`; `tests/bis25.js`: Liste `WAREN25`; `waren3d.test.js` vergleicht die Namen (im bestehenden Test, weiter 688 Tests).
- Unverändert: Spielstand-Format 25, 6 Bereiche, alle Abläufe, 3D-Prüfungen, Zeichenaufruf-Grenzen, Level-Abschnitte mit ihren Inhalten.
- Doku: `CLAUDE.md` („drei Plätze“ auch im Browser-Test), `TECHNIK.md`, `STAND.md` (v0.77.0 fällt weg), Archiv mit Tobias' Entscheidungen zur Analyse (`ENTSCHEIDUNGEN.md`: Reihenfolge M2a → M5 → Level 26 mit M2 Teil B und Prüfbildern, danach wieder Spielentwicklung). Version 0.77.3.

**Geprüft:**
- Level-26-Probe (Wegwerf-Kopie, Gebäude in allen sechs Bereichen, Fläche, Kamera; Tablet, Fabrik und 3D): vorher 15 rote Browser-Prüfungen – genau die der Zuordnung –, nachher 0 (705 + 153 bestanden); schnelle Tests in der Kopie 688 grün.
- Austausch-Probe je alter Ware (alle 92 einzeln umbenannt, schnelle Tests): vorher fiel jeder Austausch schon durch 5–73 rote Tests auf, nachher bei jeder Ware genau einer mehr (die neue Liste).
- Fehlerproben im Browser: Apotheke bei „Werkstatt“ 6 rote Prüfungen; Schlosserei/Schleiferei vertauscht 3 (Level 22, 24, 25 – auf Level 1 sortiert der Katalog gesperrte Gebäude selbst); Ware ausgetauscht 1 (Waren auf dem Band); Level 25 ohne Flächenstreifen und Kamera nur bis 120 zusammen 2 (Belastungstest; „ganz herausgezoomt“ mit „Abstand 120 ≤ 173.9“ – die Formel war erfüllt, rot wurde die Prüfung, weil die Welt nicht ganz im Bild lag). Dazu einmal Bertas Sprechblase unter Last (bekannt seit v0.73.0).
- Am echten Stand: `npm test` 688 von 688; voller Browser-Test 1.903 bestanden, keine rote Prüfung (Fabrik Handy 718, Tablet 705; 3D Tablet und Handy je 153; Einführung 174; 33,7 min), Screenshots angesehen.
- Grenzen: Die Proben zeigen, dass die gewählten Fehler auffallen, nicht jede denkbare Fehlerart; die Level-26-Probe lief nur auf dem Tablet; die Kamera prüfen nur die Browser-Tests (vier Bodenecken auf der Zeichenfläche, nicht Nebel oder verdeckende Knöpfe).

### v0.77.2 – Abschluss M1 (16.12.2026, nur Doku)

Nur Doku – am Spiel und an den Tests ändert sich nichts (nur die Versionsnummer in `src/version.js` und `index.html`).

**Vorgenommen:** Gemeinsame Durchsicht von v0.77.1 (Tobias, Chat 47: „Der M1-Umbau sieht für mich grundsätzlich erfolgreich aus.“) und drei Punkte vor dem Abhaken.

**Gemacht:**
- **Testabdeckung genauer:** In `PLAENE.md` und im Eintrag v0.77.1 ersetzt „Abdeckung unverändert“ eine Liste: nachgewiesen sind die Zuordnung aller 64 Prüfstellen, gleiche Werte heute (143 Vergleiche), 6 Fehlerproben mit denselben roten Tests (Stichprobe) und derselbe durchlaufene Spielcode (Messung von Node je Datei in `src/`, misst nicht, ob jedes Ergebnis geprüft wird); nicht nachgewiesen ist eine Aussage über die gesamte Abdeckung; bewusst enger sind Inhalte über Level 25 und die Gesamtzahlen; nicht betrachtet der Browser-Test.
- **Grundsatz „drei Plätze für eine Prüfung“** in `CLAUDE.md` (Technische Regeln), Verweis in `TECHNIK.md`; keine Automatisierung oder Umstrukturierung daraus.
- **Designkonventionen:** Katalog-Reihenfolge (`GEBAEUDE.md`) und Meilenstein-Satz (`LEVEL.md`), begründete Ausnahme möglich.
- `STAND.md` (v0.76.1 fällt weg), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.77.2.

**Geprüft:** `npm test` grün.

### v0.77.1 – Tests entflochten (M1) (16.12.2026, nur Tests)

**Vorgenommen:** Maßnahme M1 aus Claudes Analyse der Arbeitsweise (Tobias, Chat 47: „Bitte setze ausschließlich M1 um. Keine weiteren Optimierungen nebenbei.“). Ein reines neues Level soll keine alten Testdateien mehr ändern, ohne dass Abdeckung oder eine Spielentscheidung verloren geht. Am Spiel ändert sich nichts.

**Fragen:** Wo landet jede betroffene Prüfzeile? → Zuordnung von 64 Stellen vor dem Umbau (`PLAENE.md`): 43 eingefroren (gleiche Datei, gleicher Test, wörtlich bis Level 25), 9 allgemein an gleicher Stelle, 3 zentral, 1 eingefroren und zentral, 8 nur Testtitel. Lieber löschen oder einfrieren? → Einfrieren: Jede alte Liste und Zahl bleibt wörtlich geprüft.

**Gemacht:**
- Neu `tests/bis25.js` (Hilfen: Gebäude, Einstellungen, Abnehmer und Waren bis Level 25) und `tests/regeln.test.js` (4 Tests: Katalog-Bereiche nach Level sortiert; Aufstieg bis zum höchsten Level wie in der Level-Tabelle, danach Schluss auch mit viel Gold; jedes Level 1 bis zum höchsten ist ein gültiger Spielstand, eins darüber nicht; jedes abgeschlossene Kapitel hat seinen Meilenstein-Satz).
- 25 Testdateien angepasst (apotheke, audio, badehaus, bauleiste, belastungstest, drahtzieherei, garden, geschichte, glashuette, infofenster, kraeutermuehle, landvermessung, levels, market, quests, save, schleiferei, schreibstube, spital, stadtrecht, sternwarte, toepferei, uhrmacherei, waren3d, zauberturm): Bereichs- und Rezeptlisten, Abnehmer, 92 Waren, 99 Aufträge, Kapitel, Erfahrung, Landkauf, Geräusche, späte Gebäude, volle Maschinen bis Level 25; „höchstes Level 25“ und Format 25 als `>= 25`; Belastungstest „ab Level 25, mindestens 102 × 94“, 3 Häuser je Straße; 6 Prüfzeilen (levels 3, stadtrecht 2, save 1) nach `regeln`. Kein Test gelöscht.
- Doku: `TECHNIK.md` (Tests; die Dopplung zu `CLAUDE.md` gekürzt), `STAND.md` (v0.76.0 fällt weg), Archiv mit beiden Analysen aus Chat 47 in `PLAENE.md`. Versionsnummer 0.77.1.

**Geprüft:**
- `npm test`: 688 von 688 (684 alte + 4 neue).
- Level-26-Probelauf in einer Wegwerf-Kopie (nur Daten): alter Stand 35 (breit 41) rote Tests, neuer Stand 0.
- Absichtliche Fehler in Wegwerf-Kopien, rote Tests vorher → nachher, Namen einzeln verglichen: Apotheke im Bereich Holz 10 → 11 (+ neue Regel), Kachel roh gelöscht 19 → 19, Lupe sauber entfernt 13 → 13, Erfahrung Level 7 geändert 3 → 3, Webstube Zwirn/Verband vertauscht 5 → 5, Klinge und Stahldraht vertauscht 10 → 10. Die neuen Regeln schlagen an (Gebäude vor die Gießerei: R1; leerer Meilenstein-Satz: R4).
- Heute liefern die eingefrorenen Hilfen genau die vollen Listen (143 Vergleiche); beim Testen läuft derselbe Spielcode wie vorher (Messung von Node je Datei in `src/` gleich – sie misst nicht, ob jedes Ergebnis geprüft wird; genauer gefasst in v0.77.2), Prüfaufrufe 3.423 → 3.428.
- Browser-Test nicht gelaufen: kein Spielcode geändert (nur `src/version.js` und die `?v=` in `index.html`).

### v0.77.0 – Level 25 „Das Stadtrecht“ (16.12.2026)

**Vorgenommen:** Level 25 genau nach dem Entwurf aus v0.76.1 (Tobias, Chat 46: „Ja, passt alles so“ – alle 4 Fragen mit Ja).

**Fragen:** Rezepte, Aufträge (90.242 Gold, 18,3 h), 10. Flächenstreifen für 150.000 und die zwei neuen Gebäude – alles angenommen.

**Gemacht:**
- **Daten:** 6 Waren (`papier`, `buch`, `kettenbuch`, `ratsglocke`, `rathausuhr`, `stadtchronik`; Preise = Zutaten × 1,2), 6 Rezepte (Papier in der Webstube 5 Flachsfasern → 10; Buch, Kettenbuch, Stadtchronik in der neuen Buchbinderei; Ratsglocke in der neuen Gießerei; Rathausuhr in der Meisterwerkstatt), 2 Gebäude (`giesserei` im Bereich Eisen aus 30 Ziegeln + 2 Schmelztiegeln, `buchbinderei` im Bereich Werkstatt aus 2 Hobeln + 1 Zeichenbrett); Level 25 (`data/levels.js`: Geschichte mit dem Herzog, Kaspars Satz, 4 Aufträge, Aufstieg 40.000, `MAX_LEVEL` 25); Hildes Text zum Ende von Kapitel 4 (`data/story.js`, erscheint im ersten Brief von Level 26); `LAND_MORE` + Level 25 (150.000, Welt 102 × 94); Theken wie Level 24 (`data/shop.js`); Gießerei klingt nach Hammer.
- **3D:** Häuser in `kenney3d.js` – Gießerei (Steinhaus, Schornstein raucht, Gießgrube glüht, Glocke im Holzgestell schwingt) und Buchbinderei (Fachwerkhaus mit spitzem Dach, Buchpresse mit drehender Spindel, Lesepult mit Lampe, Bücherstapel); Warenformen in `itemForms.js` (Papierstapel mit Banderole, Buch, Kettenbuch, Glocke, Rathausuhr mit Glocke unterm Dach, dicke Chronik mit Karte, Siegel und Messingecken; Helfer `book`); Warenbilder in `itemArt.js` (`paper`, `book`/`chainbook`/`chronicle`, `bell`, `towerclock`). Kamera bis 190 (statt 175), Nebel 250–530.
- **Belastungstest:** Level 25, 102 × 94 mit 279 Straßen (837 Gebäude, 1.674 Bänder).
- **Tests:** neu `tests/stadtrecht.test.js` (19 Tests: Daten, Kapitelende, Gebäude, Rezepte, Anbindung an Kette, Räderuhr und Landkarte, Stufen 2–9, Aufträge, Aufstieg, Fläche, eine Straße Webstube → Buchbinderei → Portal, jedes Rezept mit Zeit, Testpaket, Spielstand); angepasst u. a. `levels`, `save`, `quests`, `geschichte`, `belastungstest`, `market`, `waren3d` (92 Waren), Katalog-Listen; Browser-Test: Aufstieg auf Level 25 mit Bau beider Gebäude und allen 6 Rezepten (`fabrik.cjs`), bewegte Teile, 92 Waren, Belastungstest (`spiel3d.cjs`).
- **Doku:** `ZAHLEN.md` neu (Level 25: 90.242 Gold, 18,3 h, Engpass 3,9 h Flachs-Beet), `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `SPIEL.md`, `TECHNIK.md`, `STAND.md` (v0.75.4 fällt weg), `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`.

**Geprüft:** `npm test` 684 von 684. Browser-Test: Fabrik (Tablet 705, Handy 718 Prüfungen) und Einführung (174) fehlerfrei; im 3D-Teil 1 Fehler: Ratsglocke (0,44 hoch), Rathausuhr (0,52 hoch) und Kettenbuch (0,68 breit) passten nicht aufs Band (höchstens 0,62 breit, 0,42 hoch) – die Glocke hat jetzt ein Kettenglied, die Rathausuhr ein niedrigeres Gehäuse, die Kette am Kettenbuch ist kürzer (0,36 / 0,38 hoch, 0,58 breit); 3D-Teil wiederholt: Handy 153 bestanden, Tablet 153 bestanden, keine Fehler. Belastungstest mit 837 Gebäuden: weit 37–38, ganz 62, nah 396–427 Zeichenaufrufe (Grenzen 300 / 800); die ganze Welt 102 × 94 passt aufs Tablet (Abstand 178) und knapp aufs Handy (189). Bilder angesehen: Gießerei und Buchbinderei, alle Waren auf dem Band, die sechs neuen Warenbilder, Katalog „Eisen“ mit 7 Gebäuden, Level-25-Fenster und Infofenster.

### v0.76.1 – Entwurf Level 25 „Das Stadtrecht“ (16.12.2026, nur Doku)

Nur Doku – am Spiel ändert sich nichts.

- Tobias testet Level 24 (Chat 46: „Bereite du schon mal den nächsten Schritt vor“); Level 25 mit dem Rechenwerkzeug durchgerechnet (neue Rezepte nur im Speicher): Papier in der Webstube (5 Flachsfasern → 10), Buchbinderei (Buch, Kettenbuch, Stadtchronik auf Stufe 9), Gießerei (Ratsglocke), Rathausuhr in der Meisterwerkstatt; 4 Aufträge 90.242 Gold, 18,3 h, Engpass 3,9 h am Flachs-Beet; Aufstieg 40.000; 10. Streifen 150.000 als Frage.
- `PLAENE.md` (Entwurf mit Tabelle, Straßen, Texten und 4 Fragen), Seite „Level 25 Stadtrecht“ (privat bei Tobias), `STAND.md` (v0.75.3 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`; Version 0.76.1; `npm test` grün.

### v0.76.0 – Level 24 „Die Drahtzieherei“ (16.12.2026)

**Vorgenommen:** Level 24 nach dem angenommenen Plan „Hauptstraße“ (Chat 45) mit Weg A sofort (Tobias, Chat 46: „Ja, setz Level 24 so um“).

**Fragen:** Weg A sofort oder erst ab Level 24 – „ab sofort“; Texte vorab lesen – nein, im Spiel; Zauberturm für Ton und Stahl – später, eigener Schritt.

**Gemacht:**
- **Weg A** (`data/recipes.js`): Tontopf 10 → 5 s, Stahldraht 20 → 5 s, Klinge 30 → 5 s. Spielstand-Format 24 → 25 (nichts umzuwandeln), damit `main.js` einmal die Neuigkeit zeigt („Neu: Töpfe, Stahldraht und Klingen sind jetzt in 5 Sekunden fertig …“).
- **Daten:** 5 Waren (`federwerk`, `kette`, `schmelztiegel`, `taschenuhr`, `halsuhr`; Preise = Zutaten × 1,2), 5 Rezepte, 2 Gebäude (`drahtzieherei` im Bereich Eisen, `meisterwerkstatt` im Bereich Werkstatt), Töpferei + Schmelztiegel; Level 24 (`data/levels.js`: Geschichte, Konrads Satz, 4 Aufträge, Aufstieg 37.500); `LAND_MORE` + Level 24 (125.000, Welt 94 × 86); Theken wie Level 23 (`data/shop.js`); Klang Hammer für die Drahtzieherei.
- **3D:** Häuser in `kenney3d.js` – Drahtzieherei (Steinhaus, Schornstein, Ziehbank mit drehender Trommel, Glühofen glüht, 3 Ketten schwingen) und Meisterwerkstatt (runde Fenster, Taschenuhr am Schild pendelt, Messingrad dreht sich, Lampe leuchtet, Kiste mit Uhren); Warenformen in `itemForms.js` (Federhaus mit Feder, Kette aus 5 Gliedern, Tiegel mit Glut, Taschenuhr, Halsuhr mit Kettenschlaufe) und Bilder in `itemArt.js`. Kamera bis 175 (`MAX_DISTANCE`), Nebel 230–490.
- **Belastungstest:** nimmt von selbst das letzte Flächen-Level – jetzt Level 24, 94 × 86 mit 232 Straßen (696 Gebäude, 1.392 Bänder).
- **Tests:** neu `tests/drahtzieherei.test.js` (21 Tests: Daten, Anbindung ans alte Netz, Weg A, Stufen, Aufträge, Fläche, eine Straße Drahtzieherei → Meisterwerkstatt → Portal, jedes Rezept mit Zeit, Lehmgrube → Töpferei 40 Töpfe in 920 s, Format 25 mit Neuigkeit); angepasst u. a. `levels`, `save`, `toepferei`, `schleiferei`, `badehaus`, `belastungstest`, `geschichte`, `market`, `quests`; Browser: Aufstieg auf Level 24 mit Katalog, beiden Gebäuden und Produktion (`fabrik.cjs`), Häuser mit bewegten Teilen, 86 Waren, Belastungstest 696 Gebäude und ganze Welt 94 × 86 (`spiel3d.cjs`).
- **Doku:** `ZAHLEN.md` neu (Level 24: 74.454 Gold, 18,5 h, Engpass 5 h Lehmgrube; Level 22 jetzt 14,1 h Maschinenzeit wegen Weg A), `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `SPIEL.md`, `TECHNIK.md`, `STAND.md` (v0.75.2 fällt weg), `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`.

**Geprüft:** `npm test` 665 von 665. Browser-Test im ersten Lauf 4 Fehler, behoben: drei neue Warenformen hatten zu viele Dreiecke (Federwerk 956, Kette 960, Halsuhr 2.504; Grenze 900) – Kettenglieder und Federn jetzt als dünne Ringe mit weniger Ecken (`link`, höchstens 824); im Fabrik-Test stand die neue Drahtzieherei zufällig am Ausgang eines alten Zauberbeets, das dann in sie erntete – die neuen Gebäude bekommen im Test ein Feld Abstand; die erwartete Spielstand-Version 24 → 25. Danach alle Teile grün: Fabrik Handy 697, Fabrik Tablet 684, 3D Handy 151, 3D Tablet 151, Einführung 174. Belastungstest mit 696 Gebäuden: weit 50, ganz heraus 65, nah 379 Zeichenaufrufe (Grenzen 300 / 800). Screenshots angesehen: Drahtzieherei und Meisterwerkstatt in 3D, alle 86 Waren auf dem Band, Katalog „Eisen“, Infofenster, ganze Welt 94 × 86 auf dem Handy.

### v0.75.4 – Konzept Militär Runde 2 (15.12.2026, nur Doku)

Nur Doku – am Spiel ändert sich nichts.

- Tobias' Antworten auf die 8 Fragen zum Militär (Chat 45) in `PLAENE.md`; Ton und Stahl bis Level 30, dann Nahrung, am Ende Waffen.
- `STAND.md` (v0.75.1 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.75.4; `npm test` grün.

### v0.75.3 – Antworten zum Plan, Konzept Militär Runde 1 (15.12.2026, nur Doku)

Nur Doku – am Spiel ändert sich nichts.

- Tobias' Antworten (Chat 45): Plan Level 24–26 angenommen, 18,5 h, noch kein Militär, Papier in der Webstube (später Stoffe).
- `PLAENE.md`: Tobias' Militär-Idee (Kaserne wie das Nachtdorf, bis etwa Level 40 erarbeiten, Clankrieg wie „Risiko“ mit 8 Clans, Gelände, Konter) und 8 Fragen.
- `STAND.md` (v0.75.0 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.75.3; `npm test` grün.

### v0.75.2 – Plan Level 24–26 neu: die Hauptstraße (15.12.2026, nur Doku)

Nur Doku – am Spiel ändert sich nichts.

- Tobias' Antworten zur Leitlinie (Chat 45): angenommen, Weg A, Stahl bleibt teuer, am Ende Landkarte mit der Ton-Stahl-Fabrik verbinden, dann Richtung Militär.
- `docs/archiv/PLAENE.md` und Seite „Level 24–26 Hauptstraße“: Level 24 durchgerechnet (Federwerk, Kette, Schmelztiegel, Taschenuhr, Halsuhr; 74.454 Gold, 18,5 h; Halsuhr-Straße 48 Gebäude), Level 25 und 26 als Skizze, 4 Fragen.
- `STAND.md` (v0.74.0 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.75.2.
- `npm test`: 644 von 644.

### v0.75.1 – Tobias' Fabrik in Bildern, Leitlinie „Hauptstraße“ (15.12.2026, nur Doku)

Nur Doku – am Spiel ändert sich nichts.

- Tobias' 7 Bilder seiner Fabrik auf Level 22 (Chat 45), auf 1.200 Pixel Breite verkleinert (zusammen 0,9 MB), in `docs/archiv/bilder/fabrik-level22-chat45/`: Werkzeuge oben links, Uhren und Instrumente, Schlösser und Stahl, Ton und Stahl oben rechts, Kräuter und Tränke, Überblick.
- `docs/archiv/PLAENE.md`: was die Bilder zeigen; nachgerechnet, wie viele Gebäude eine Straße braucht (Zahnradwelle 18 Rohstoff-Gebäude und 24 Gebäude, Uhrwerk 24 / 33, Schatztruhe 46 / 67; Tontopf 3 / 4, Messer 3 / 6, Werkzeugkiste 3 / 10); Leitlinie „Hauptstraße“ für Stahl und Ton ab Level 24, Weg A und B, Gold, 4 Fragen. Der Plan Level 24–26 bleibt in den Themen angenommen, die Rezepte werden nach den Antworten neu entworfen.
- `STAND.md` (v0.73.2 fällt weg; zwei erledigte Angaben gekürzt), `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.75.1.
- `npm test`: 644 von 644.

### v0.75.0 – Die Lehrstunden (15.12.2026)

**Vorgenommen:**
- Die Lehrstunden der Meister aus der Story (Chat 42, 5a) bauen (Tobias, Chat 44: „Du kannst gerne anfangen mit v74 und v75“).

**Fragen, die wir uns gestellt haben:**
- Wann fragt der Meister? → Nach Hildes Aufstiegsbrief und seinem eigenen Satz, als Sprechblase mit zwei Knöpfen; läuft schon eine Führung, nicht (dann steht sie in der Chronik).
- Was, wenn das Baumaterial fürs zweite Gebäude fehlt? → Ein eigener Schritt: die Ware des Rohstoff-Gebäudes per Band ins Laden-Lager, bis es reicht (30 Steinblöcke bzw. Eisenbarren).
- Wie geht das Wiederholen in einer Fabrik, die alles schon hat? → Hat sie die Ware der Lehrstunde schon gemacht, ist es ein Ansehen wie bei Hildes Einführung; sonst beginnt sie bei dem, was noch fehlt (ein Steinbruch, der schon arbeitet, zählt).
- Neues Spielstand-Format? → Nein: neue Führungen und Ereignisse passen in `tutorial` (Format 24).

**Gemacht:**
- `data/tutorial.js`: `LESSONS` (berta, konrad, agnes, kaspar, ambrosius) mit Angebot, Absage, Schritten und Schlusssatz; Bausteine `buildHints` (Katalog), `loadHints`, `shipHints`, `machineHints`; `done` darf eine Liste sein; Jakobs Lektion zählt auch `rezept:holzstab` und steht bei Level 1.
- `core/tutorial.js`: `doneEvents`, Fabrik-Ereignisse `steht`, `geladen`, `lager`, `ware`, `waechst`, `brennt`; `lessonAt`, `startLesson`.
- `ui/tutorial.js`: Bedingungen `no`, `in`, `out`, `ripe`, `has`, `catalog`, `catalogtab`; Ziele `catalog:<Gebäude>`, `area:<Bereich>`, `port:…:in` am ersten Eingang ohne Band; „Lehrstunde beenden?“; `startLesson`.
- `ui/talk.js`: Knöpfe zur Wahl (`choices`); `ui/controller.js`: Ereignisse `bauen`, `rezept`, `saeen`, `ernten`, `feuer`; `main.js`: `offerLesson` nach dem Satz des Meisters; `ui/levels.js`: Knöpfe in der Chronik; `style.css`.
- Tests: `lehrstunden.test.js` (neu), `einfuehrung.test.js` (neue Bedingungen und Ziele), `schriftrolle.test.js`; Browser-Test: Bertas Angebot mit „Kann ich schon“ (Durchspielen), „🎓 Zeig’s mir“ mit Katalog, Bauen, Einlegen, „Beenden“ und Chronik (Einführung); `finishTalk` lehnt Angebote ab.
- Doku: `SPIEL.md`, `BEDIENUNG.md`, `LEVEL.md`, `AUSBLICK.md`, `TECHNIK.md`, `STAND.md` (v0.73.1 fällt weg), Archiv; Version 0.75.0.

**Geprüft:**
- `npm test`: 644 von 644. Browser-Test parallel (29,4 min): 1.811 Prüfungen bestanden (Durchspielen Tablet 663, Handy 676 – je mit Bertas Angebot und „Kann ich schon“; 3D Tablet und Handy je 149; Einführung 174 – mit „🎓 Zeig’s mir“: Bereich „Stein“ im Katalog, Kachel mit Kosten, „✓ Bauen“, Felsbrocken einlegen, Band-Schritt, „Lehrstunde beenden?“, Chronik mit „🎓 Lektion mit Jakob“ und „🎓 Lehrstunde mit Berta“, die bei Schritt 3 weitermacht). Screenshots angesehen: Angebot mit zwei Knöpfen, Katalog mit Pfeil auf dem Steinbruch, Band-Schritt auf dem Handy, Chronik.

### v0.74.0 – Schneller zeichnen (15.12.2026)

**Vorgenommen:**
- Die große Fabrik flüssiger zeichnen, bevor Level 24 und 25 mehr Fläche bringen (Tobias, Chat 44: Belastungstest „wenn ich rauszoome 40 Bilder/s, wenn ich nah reinzoome 60 Bilder/s“; „Du kannst gerne anfangen mit v74 und v75“). Im Spiel ändert sich nichts.

**Fragen, die wir uns gestellt haben:**
- Woher kommen die Zeichenaufrufe? → Gemessen ganz heraus: 1.592 Teile in den Häusern (fast 600 verschiedene Materialien, weil jedes Haus eigene anlegt) und 1.002 im Schatten; dazu je Versandportal zwei für den Schimmer.
- Häuser je Bereich der Karte zusammenfügen oder gleiche Häuser gemeinsam zeichnen? → Gemeinsam (`InstancedMesh` je Art, Drehung und Material): Hüpfen und Verstecken gehen über die Lage jedes Hauses, ohne etwas neu zusammenzufügen; die Zahl der Aufrufe hängt nur von der Zahl der Arten ab, nicht von der Zahl der Häuser.
- Was ist mit Teilen, die sich bewegen oder leuchten? → Bewegte Teile je ein Satz, Lage jedes Bild aus dem eigenen Haus; Leuchtendes in zwei Sätzen („an“, „aus“); bewegte Teile, die selbst leuchten oder ineinander stecken, bleiben im Haus.
- „Von weitem ohne Schatten“ (Vorschlag aus Chat 44)? → Schatten bleiben zu sehen, werden von weitem aber nur nach Änderungen neu berechnet (Bauen, Abreißen, Verschieben, Bänder, Fläche); die Schatten der Wasserräder stehen dann still, was von weitem nicht auffällt. Der Schimmer im Portal fällt von weitem weg (wenige Punkte groß).

**Gemacht:**
- `src/view3d/houseSets.js` (neu): `createHouseSets` mit `add`, `remove`, `note` (sichtbar, arbeitet, hüpft), `flush` (Lagen neu schreiben, bewegte Teile jedes Bild), `setCrop` (Pflanzen je Pflanze und Stufe), `version` (für die Schatten), `stats`.
- `scene3d.js`: Häuser kommen beim Bauen in ihren Satz, beim Abreißen heraus; Pflanzen über `setCrop`; von weitem kein Portal-Schimmer; `isFar`, `shadowVersion`, `houseStats`. `view3d.js`: von weitem `shadowMap.autoUpdate` aus, neu nur bei geänderter `shadowVersion`; `shadows()`.
- Browser-Test: Belastungstest weit und ganz heraus < 300, nah < 800 Zeichenaufrufe (vorher < 3.200), alle Häuser in höchstens 12 Sätzen, Schatten von weitem ohne Änderung nicht neu, nah wieder in jedem Bild; beim Verschieben eines Bereichs fehlt das Original im Satz.
- Doku: `TECHNIK.md`, `STAND.md` (v0.73.0 fällt weg), `AUSBLICK.md`, `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.74.0.

**Geprüft:**
- Zeichenaufrufe im Belastungstest (Tablet-Größe): weit 2.260 → 41, ganz heraus 2.790 → 61, nah 1.320 → 280. Alle 28 Arten in 4 Drehungen (399 Häuser, 112 Sätze): weit 2.230 → 386, nah 1.300 → 710; Bilder nah pixelgleich mit v0.73.2, von weitem fehlt nur der Portal-Schimmer. Verschieben versteckt das Haus im Satz, Abreißen aller Öfen löst ihren Satz auf.
- `npm test`: 638 von 638. Browser-Test parallel (28,3 min): 1.777 Prüfungen bestanden (Durchspielen Tablet 662, Handy 675; 3D Tablet und Handy je 149; Einführung 142). Belastungstest auf dem Handy: weit 45, ganz heraus 64, nah 336 Zeichenaufrufe; alle 546 Häuser in 8 Sätzen. Screenshots angesehen: Beete mit Pflanzen, Bereich verschieben (Original weg), Belastungstest weit.

### v0.73.2 – Antworten zum Plan, Richtung bis Online (15.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zum Plan Level 24–26, den Belastungstest und seine Ideen zur großen Richtung festhalten (Chat 44: „Ich möchte mit dir erstmal besprechen, wo wir gerade stehen und wie sich das Spiel am besten weiterentwickeln kann“). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Reichen 40 Bilder/s von weitem? → Heute ja; mit den Streifen von Level 24 und 25 (rund 840 Gebäude) eher nicht – Vorschlag „Schneller zeichnen“ vor Level 24.
- Wann lohnen die Lehrstunden? → Nur für neue Spieler; Tobias sieht sie in der Chronik. Vorschlag: nach „Schneller zeichnen“, während Tobias Level 23 spielt.
- Wo passt der Online-Teil in die Geschichte? → Mit dem Hafen (Level 26, „Die Handelsstadt“); Clans als „Städtebund“; Nahrung vor dem Militär, weil Truppen Proviant brauchen.

**Gemacht:**
- `PLAENE.md` (Antworten, Lehrstunden erklärt, Gedanken zur Richtung, Fahrplan in 6 Phasen, 4 Fragen; Plan Level 24–26 als angenommen markiert), `STAND.md` (v0.72.1 fällt weg), `AUSBLICK.md`, `LEVEL.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.73.2.

**Geprüft:**
- `npm test`: 638 von 638.

### v0.73.1 – Plan Level 24–26 (14.12.2026, nur Doku)

**Vorgenommen:**
- Den Plan für Level 24–26 zeigen (Tobias, Chat 43: „erstelle schon mal einen Plan für level 24-26, der genauso aufgebaut ist wie dein letzter Plan … auf die längeren Straßen … eventuell nochmal ein höheres tier … über neue Gebäude nachdenken“). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie wird die Spitze höher, ohne den Turm von früher zu wiederholen? → Aus der breiten Mitte (Uhrwerk, Stahldraht, Ton, Flachs) zu Taschenuhr (5) und Halsuhr (6); nur zwei Waren auf der neuen Stufe 9, beide aus der Landkarte, die bisher in keinem Rezept steckte.
- Welche Gebäude bringen Breite? → Drahtzieherei (Stahldraht in 5 Rezepten statt 1), Papiermühle (Flachs), Seilerei (Hanf), dazu zwei Werkstätten für die Spitze (Meisterwerkstatt, Buchbinderei) – alle Kombi-Maschinen sind voll.
- Zu viele Pflanzen? → Erste Rechnung: Seile aus Zwirn hätten auf Level 26 über 100 Beetrunden gebraucht; deshalb Hanf als Seil-Pflanze (stand schon als Idee im Ausblick) und Papier 10 Bogen je 5 Fasern – jetzt 16 (Level 25) und 33 (Level 26).
- Wo endet Kapitel 4? → Mit dem Stadtrecht auf Level 25; Level 26 beginnt Kapitel 5 „Die Handelsstadt“ am Fluss, etwas leichter (Maschinenzeit ×0,8).

**Gemacht:**
- Seite „Level 24–26 Plan“ (Kette nach Stufen, drei Level mit Waren, Gebäuden und Aufträgen, die längsten Straßen, Vergleichsbalken, Raute, Fläche, Schwachstellen, 5 Fragen); Zahlen mit `tools/zahlen.mjs` in einer Kopie. `PLAENE.md` (ganzer Inhalt), `STAND.md` (v0.72.0 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`; Version 0.73.1.

**Geprüft:**
- Seite im Browser (breit und Handy): keine Fehler, kein seitliches Überlaufen. `npm test`: 638 von 638.

### v0.73.0 – Level 23 „Das Badehaus“ (14.12.2026)

**Vorgenommen:**
- Den Entwurf v0.72.1 umsetzen (Tobias, Chat 43: „1. gerne die längeren. 2. passt so 3. gerne so wie du planst“): Level 23 mit den längeren Rezepten, den Aufträgen wie geplant, vor den Lehrstunden.

**Fragen, die wir uns gestellt haben:**
- Welche Farbe und welcher Klang für die Badestube? → Dach in der Farbe der Erde (grün) wie die anderen Gebäude von Agnes; Klang „Blubbern“ wie Kessel und Elixierküche (im Zuber blubbert heißes Wasser).
- Wie zeigt das Haus, dass es arbeitet? → Tücher auf der Leine schwingen, das Feuer unter dem Kupferkessel glüht, der Schornstein raucht und aus dem Zuber steigt Dampf (dieselben Rauchwölkchen wie am Schornstein, `dustSpot`).
- Neues Spielstand-Format? → Nein: nur neue Waren, ein neues Gebäude und neue Einstellungen; Tobias' Webstube bleibt auf Verbänden.
- Wie weit herauszoomen auf 86 × 78? → Bis 160 (1,85 × 86 ≈ 159), Nebel 210–450.

**Gemacht:**
- `data/items.js`: Zwirn (48), Salbe (115), Nähzeug (217), Rasierzeug (259), Werkzeugkiste (242), Badertasche (1.090) mit eigenen Formen (`spool`, `salve`, `sewingkit`, `razor`, `toolbox`, `barberbag`).
- `data/recipes.js`: Zwirn (Webstube, ab Level 23), Salbe, Rasierzeug, Nähzeug, Badertasche (Badestube), Werkzeugkiste (Kunstschreinerei, ab Level 23).
- `data/buildings.js`: Badestube (Level 23, Bereich Erde, 2 Eingänge, 30 Ziegel + 4 Kacheln, gleich voll); Webstube mit 2. Einstellung, Kunstschreinerei damit voll; Katalog „Erde“ mit 6 Gebäuden.
- `data/levels.js`: Level 23 mit Hildes Chronik-Satz, Agnes als Lehrerin, vier Aufträgen (62.170 Gold), Aufstieg 35.000; `data/land.js`: 8. Streifen für 100.000 (bis 86 × 78); `data/shop.js`: Laden wie Level 22.
- 3D: Haus der Badestube (`kenney3d.js`), sechs Warenformen (`itemForms.js`); Warenbilder (`itemArt.js`); Kamera bis 160 (`camera3d.js`), Nebel 210–450 (`scene3d.js`); Klang (`factorySound.js`); Belastungstest jetzt Level 23 mit 182 Straßen und 546 Gebäuden.
- Tests: neu `tests/badehaus.test.js` (18 Prüfungen); angepasst `apotheke`, `audio`, `bauleiste`, `belastungstest`, `garden`, `geschichte` (Aufträge je Figur: Hilde 22, Jakob 10, Agnes 21, zusammen 91), `infofenster`, `levels`, `market`, `quests`, `save`, `schleiferei`, `spital`, `sternwarte`, `toepferei`, `waren3d` (81 Waren), `zauberturm`; `ZAHLEN.md` neu geschrieben. Browser: `fabrik.cjs` (Aufstieg auf Level 23, 86 × 78, Katalog „Erde“ mit der Badestube, Badestube bauen und Infofenster, alle neuen Rezepte; auf Level 12 die gesperrte Badestube im Katalog), `spiel3d.cjs` (Haus der Badestube, 81 Waren, Belastungstest 86 × 78, Grenze 3.200 Zeichenaufrufe).
- Doku: `STAND.md`, `SPIEL.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `TECHNIK.md`, Archiv; Version 0.73.0.

**Geprüft:**
- `npm test`: 638 von 638.
- Browser-Test parallel (30 min): 3D Tablet 145 und Handy 145, Durchspielen Handy 675 – alle bestanden; Durchspielen Tablet 661 von 662 (Bertas Sprechblase nach dem Brief zu Level 2 noch nicht ganz hereingeglitten) und Einführung 12 von 48 (unter Last kam das Antippen des Portals nicht an, danach nur Folgefehler) – beides ohne Bezug zu Level 23.
- Einzeln wiederholt: Einführung 71 von 71, Durchspielen Tablet 662 von 662, 3D Tablet 145 von 145 (nach einer kleinen Korrektur: das Wasser im Zuber lag unter dem Holz und war nicht zu sehen, jetzt knapp darüber).
- Belastungstest 86 × 78 (546 Gebäude, 1.092 Bänder): herausgezoomt 2.256–2.356 Zeichenaufrufe (vorher 2.090–2.170), ganz heraus 2.796–2.799 (vorher 2.470), nah 1.326–1.410; Grenze 2.800 → 3.200. Die ganze Welt passt aufs Tablet (Abstand 148,6) und aufs Handy (159,1).
- Screenshots angesehen: Haus der Badestube (Zuber, Kessel, Tücher, Messingschüssel), Katalog „Erde“ mit sechs Gebäuden auf dem Handy, Infofenster der Badestube, Level 23 mit Agnes' Auftrag, alle 81 Waren.

### v0.72.1 – Entwurf Level 23 „Das Badehaus“ (14.12.2026, nur Doku)

**Vorgenommen:**
- Den Plan für Level 23 zeigen (Tobias, Chat 43: „Bringe dich auf den aktuellen Stand und zeige mir den Plan für lvl 23“). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie werden die Straßen länger, wie Tobias es sich in Chat 42 für Level 23 gewünscht hat? → Jede neue Ware verbindet zwei Waren, die es schon gibt (Ton mit Kräutern, Stahl mit Holz und Kräutern, Stahl mit Eisen und Flachs); dazu zwei Rezepte einen Schritt länger als im Ausblick aus Chat 38: Salbe aus Heilpuder (Kräutermühle) statt Ringelblüten, Nähzeug mit Zwirn (Webstube) statt Flachsfasern.
- Wer gibt die Aufträge? → Agnes ist die Meisterin der Erde und führt das Badehaus (kein neuer Bader, eine Person je Bereich); dazu Hilde und Jakob.
- Warum nur Zeit ×1,2? → Die neuen Waren auf Stufe 4–5 bringen viel Gold je Sekunde; mehr Zeit ginge nur über mehr Masse (100 Werkzeugkisten: ×1,3). Gebremst wird zusätzlich über Pflanzen (rund 21), die in der Maschinenzeit nicht mitzählen.
- Erst Level 23 oder erst die Lehrstunden? → Vorschlag: Level 23 zuerst (v0.73.0), weil Tobias' Fabrik es nach Level 22 braucht; Frage an Tobias.

**Gemacht:**
- Seite „Level 23 Badehaus“ (Aufbau wie „Level 22 Schleiferei“): Kette nach Stufen, Waren, Straßen mit der Zahl der Gebäude je Schritt, Gebäude, Aufträge mit Vergleichsbalken, Chronik und Agnes' Satz, Raute, Fläche, Schwachstellen, 4 Fragen; Zahlen mit `tools/zahlen.mjs` in einer Kopie nachgerechnet. `PLAENE.md` (ganzer Inhalt), `STAND.md` (v0.71.0 fällt weg), `AUSBLICK.md` (Zeile Level 23), `GESPRAECHE.md` (Chat 43); Version 0.72.1.

**Geprüft:**
- Seite im Browser (breit und Handy): keine Fehler, kein seitliches Überlaufen. `npm test`: 620 von 620.

### v0.72.0 – Der neue Anfang (14.12.2026)

**Vorgenommen:**
- Den Entwurf „Die Auftritte“ (v0.71.1), Teil 1, umsetzen: Sprechblase, Vorspann mit Namensfrage, altes Sägewerk mit Jakobs Rückkehr, Jakobs Lektion „Stäbe“, Hildes „Du bleibst doch?“, der Meister spricht nach dem Aufstiegsbrief (Tobias, Chat 42: „1. Ja passt 2. Version A 3. A 4. A 5. Ja passt bei mir alles so … DU kannst gerne anfangen“). Die Lehrstunden der anderen Meister folgen in v0.73.0.

**Fragen, die wir uns gestellt haben:**
- Wo steht das alte Sägewerk? → Feld (13, 11), unterhalb von Holzfällerlager und Portal: Es verdeckt das Portal nicht und lässt den Weg vom Holzfällerlager zum Portal frei, auch wenn man das Portal nicht verschiebt (eine Reihe höher stand es zuerst direkt vor dem Portal).
- Wie kommt das Band ins Sägewerk? → Vom Band am Holzfällerlager ein Abzweig in seinen Eingang (das Band teilt sich), vom Ausgang zurück aufs Band vor dem Portal. Hilde zeigt nacheinander auf das Feld vor dem Eingang und vor dem Ausgang; erledigt beim ersten Brett (wie „angekommen“ zählt es beim Ansehen nicht von selbst).
- Wann spricht Jakob über die Stäbe, wann Hilde „Du bleibst doch?“ → Wenn der jeweilige Auftrag dran ist und kein Brief, kein großes Fenster und keine Führung offen ist; ist man inzwischen weiter (z. B. alles im Level-Fenster abgegeben und aufgestiegen), fallen die Gespräche weg.
- Brauchen die alten Tests das Sägewerk? → Nein: Die Regeltests starten ohne es (`createNewGame` nur mit `oldSawmill: true` im echten Spiel), die Browser-Tests nehmen es nach dem Vorspann weg (`removeOldSawmill`), nur Einführung und erster Start prüfen es.
- Warum wartet der Browser-Test nicht mit `waitForSelector` auf die Sprechblase? → Bei laufender 3D-Grafik prüft Playwright zu selten; die Hilfen sehen selbst nach.

**Gemacht:**
- `src/ui/talk.js` (neu): Sprechblase nach Entwurf A – großes Gesicht (Zeichen auf einem Kreis in der Farbe des Bereichs, Hilde rot) mit Namensschild, 1–2 Sätze, Punkte, „Weiter ›“, Antippen geht weiter; Erzähler als Pergamentstreifen mit „Überspringen“; Namensfeld; abgedunkelter Hintergrund im Vorspann; Gespräche in einer Reihe.
- `src/core/data/tutorial.js`: Vorspann als Gespräch statt Begrüßungsbrief, neuer Schritt „Das alte Sägewerk“ (Bedingungen `nosaw`, `sawin`, `sawout`, mehrere mit „&“, „!“), Jakob als Gespräch, Abschluss als Hildes Satz; `GUIDES` mit Jakobs Lektion „Stäbe“ (Ziel `recipe:holzstab`).
- `src/core/tutorial.js`: Führungen (`state.tutorial.guide`, `tutorialGuide`, `startGuide`), Fabrik-Ereignisse `brett` und `staebe`.
- `src/core/data/story.js`: `teacherTalk` (Meister nach dem Aufstieg), `QUEST_TALKS` und `questTalk` (Jakobs Stäbe, Hildes „Du bleibst doch?“ – „ein neues Dach“ statt „ein neuer Zaun“), `personKeyOf`.
- `src/core/state.js`: `OLD_SAWMILL` (13, 11), `createNewGame(seed, { oldSawmill })`; `src/core/save.js`: Format 24 (Schritt 7 → 9, „brief“ → „vorspann“).
- `src/ui/tutorial.js`: Gesprächsschritte, Schlusssatz statt Brief, Lektion mit Gesicht und Namen des Meisters, „Lektion beenden?“; `src/ui/letters.js`: Begrüßungs- und Abschlussbrief entfernt, kein Meister-Satz mehr im Aufstiegsbrief.
- `src/main.js`: neues Spiel mit altem Sägewerk; Ladebildschirm fragt nur alte Spielstände ohne Namen; nach dem Aufstiegsbrief der Meister in der Sprechblase; Gespräche zu Aufträgen; Kamera gleitet im Vorspann zum Sägewerk und kommt näher (höchstens Abstand 18, ohne Bewegung bei „weniger Bewegung“); zwei Neuigkeiten für Spielstände vor Format 24; `src/style.css` Sprechblase.
- Tests: `einfuehrung.test.js` (10 Schritte, Führungen, echtes Brett aus dem alten Sägewerk in der Simulation, Lektion, Format 24), `geschichte.test.js` (Meister-Satz als Gespräch, Gespräche zu Aufträgen), `schriftrolle.test.js`; Browser: `helpers.cjs` (`passPrologue`, `finishTalk`, `removeOldSawmill`, `readLetter` hört den Meister mit), `einfuehrung.cjs` (Vorspann mit Kamera, altes Sägewerk mit zwei gezogenen Bändern, Jakob, Abschluss, Lektion, „Du bleibst doch?“), `spiel3d.cjs` (erster Start mit Hildes Namensfrage, drei Gebäude), `fabrik.cjs` (Berta nach dem Brief zu Level 2).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md` (Sprechblase, der Anfang), `LEVEL.md`, `AUSBLICK.md`, `TECHNIK.md`, Archiv; Version 0.72.0.

**Geprüft:**
- `npm test`: 620 von 620.
- Eigener Durchlauf im Browser (Tablet und Handy): Vorspann, Namensfrage, Hildes Schritt, altes Sägewerk, Jakob, Abschluss, Jakobs Lektion bis zum Schlusssatz, Berta nach dem Brief – keine Fehler.
- Browser-Test (`npm run test:browser`): erster Lauf: 3D (Tablet, Handy, je 144) und Einführung (142) bestanden, im Fabrik-Teil zwei Prüfungen, die noch Format 23 erwarteten; auf 24 gesetzt und den Fabrik-Teil wiederholt: Handy 658, Tablet 645 bestanden. Screenshots angesehen: Vorspann, Namensfrage, Hildes Schritt zum alten Sägewerk, Jakob, Lektion, Berta nach dem Brief auf Tablet und Handy in Ordnung.

### v0.71.1 – Entwurf v0.72.0 „Die Auftritte“ (14.12.2026, nur Doku)

**Vorgenommen:**
- Den Entwurf für v0.72.0 zeigen: wie Hilde und die Meister im Spiel selbst auftreten (Tobias, Chat 42: „Ja, plane v0.72.0 und zeig mir den Entwurf“). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wo passt das alte Sägewerk in Hildes Einführung? → Nach dem Händler als neuer Schritt 7: Die ersten Schritte (Blöcke ins Portal, verkaufen, Gold, einkaufen) bleiben einfach; das Band vom Holzfällerlager teilt sich dann zum Sägewerk.
- Wann zeigt Jakob die Stäbe? → Wenn sein zweiter Auftrag (10 Holzstäbe) beginnt, nicht schon bei der Ankunft (da braucht er Platten).
- Wann fragt Hilde „Du bleibst doch?“ → Nach Jakobs Stäben, vor ihrem Zaun-Auftrag („Schön, dass du bleibst“); deshalb „ein neues Dach“ statt „ein neuer Zaun“.
- Alles in einer Version? → Vorschlag: zwei (v0.72.0 der Anfang, v0.73.0 die Lehrstunden).

**Gemacht:**
- Seite „Entwurf v0.72.0 Die Auftritte“ mit nachgebauten Spielbildschirmen (Sprechblase A und B, Vorspann, Namensfrage, Brief und Meister-Blase), dem neuen Anfang Szene für Szene, Level 1, Aufstieg, Spielstand, Ausblick Lehrstunden und 5 Fragen; `PLAENE.md` (ganzer Inhalt), `STAND.md` (v0.70.2 fällt weg), `GESPRAECHE.md`; Version 0.71.1.

**Geprüft:**
- Seite im Browser (breit und Handy): keine Fehler, kein seitliches Überlaufen. `npm test`.

### v0.71.0 – Die neue Geschichte, Teil 1: die Texte (14.12.2026)

**Vorgenommen:**
- Die in Chat 42 geplante Geschichte ins Spiel bringen, zunächst nur als Text: neue Auftraggeber, Briefe, Kapitel und eine Chronik (Tobias, Chat 42: „Du kannst gerne anfangen“). Die Auftritte (Sprechblasen, Vorspann, altes Sägewerk, Lehrstunden mit Pfeil) folgen in v0.72.0.

**Fragen, die wir uns gestellt haben:**
- Bleiben laufende Aufträge gültig? → Ja. Der Spielstand merkt sich nur die Nummer des Auftrags; Waren, Mengen und Reihenfolge bleiben gleich, nur Auftraggeber und Text ändern sich (per Skript mit der alten Fassung verglichen).
- Braucht der Spielstand ein neues Format? → Format 23 ohne Umwandlung, nur damit alte Spielstände einmal die Neuigkeiten sehen.
- Welche Gesichter? → Gesichter statt Werkzeug-Bildern (👵 🧔 👷‍♀️ 👨‍🏭 👩‍⚕️ 🧐 🧙), weil 🌿 für Agnes schon das Bild der Kräuterstube war; ein Test prüft, dass kein Gesicht wie ein Gebäude aussieht.
- Wo steht die Apotheke? → Im Bereich „Erde“ bei Heilerin Agnes; „Werkstatt“ gehört Uhrmacher Kaspar (Schreibstube, Uhrmacherei, Instrumentenbau).
- Was ist mit dem alten Sägewerk? → Der Text von Level 1 und Jakobs Satz („He, ihr benutzt ja mein Sägewerk!“) erwähnen es schon; das Sägewerk selbst steht erst ab v0.72.0 gratis auf der Fläche.

**Gemacht:**
- `src/core/data/story.js` (neu): sieben Figuren mit Titel, Gesicht, Bereich und Ankunftslevel (`PEOPLE`), vier Kapitel mit Thema, Meilenstein und Hildes Satz (`CHAPTERS`), `fullName`, `personOf`, `chapterOf`, `chapterEndedBefore`.
- `src/core/data/levels.js`: alle 87 Auftraggeber und Texte und alle Geschichten aus der Seite „Geschichte Runde 2“ (überarbeitet) übernommen; je Level ein Lehrer (`teacher: { from, text }`), Level 2–10 `giftBy` (wer das Geschenk bringt, mitgebracht oder als Dank); Level 5 „Die ersten Händler“, Level 6 „Das Dorftor“. Waren, Mengen, Kosten und Geschenke unverändert.
- `src/core/data/buildings.js`: Apotheke im Bereich „Erde“ (Farbe, `BUILD_TABS`).
- `src/ui/levels.js`: Reiter „📖 Chronik“ (wer im Ort wohnt, je Kapitel die erreichten Level mit Geschichte und Lehrer-Satz, am Kapitelende Hildes Meilenstein); Gesicht im Auftragskopf; Geschenk mit „mitgebracht von …“ bzw. „von … als Dank“; „Ort & Level“ nach Kapiteln.
- `src/ui/letters.js`: Aufstiegsbrief mit Meilenstein-Zeile (🏁) am Kapitelende, Lehrer-Zeile mit Gesicht und Satz, Geschenk mit Überbringer; neuer Begrüßungstext (Hilde wohnt allein im Ort).
- `src/main.js`: drei Neuigkeiten für Spielstände vor Format 23; `src/core/save.js` `SAVE_VERSION = 23`; `src/style.css` Chronik.
- Tests: `tests/geschichte.test.js` (neu, 9 Tests: Figuren und Bereiche, Gesichter, Auftraggeber schon angekommen und Zahl je Figur, Lehrer je Level, Kapitel, Geschenke passend zum Rohstoff, Eigenarten höchstens zweimal, alte Namen nie, Brief Level 7, Format 23); Auftraggeber-Listen, Geschichten und Bereiche in 20 Testdateien angepasst; Browser-Test: Chronik auf Level 3, Brief Level 7, Apotheke im Bereich „Erde“, Neuigkeiten aus Format 22.
- Doku: `STAND.md`, `SPIEL.md` (roter Faden, vier Kapitel), `LEVEL.md` (Auftraggeber, Geschenke, neuer Abschnitt „Die Geschichte“), `BEDIENUNG.md`, `GEBAEUDE.md`, `AUSBLICK.md` (Fläche gestalten statt eigener Figur), `TECHNIK.md`, Archiv; Version 0.71.0.

**Geprüft:**
- `npm test`: 617 von 617.
- Eigener Durchlauf im Browser (Tablet und Handy): Brief Level 7 (Ortsschild, Agnes, Leinsamen, scrollt auf dem Handy), Neuigkeiten eines alten Spielstands, Jakobs Auftrag in Level 22 mit Namen, Chronik, „Ort & Level“ – keine Fehler.
- Browser-Test (`npm run test:browser`): alle 5 Teile bestanden (1.677 Prüfungen, 26 Minuten), darunter die neue Chronik auf Level 3, der Brief zu Level 7, die Apotheke im Bereich „Erde“ und die Neuigkeiten aus Format 22. Screenshots angesehen: Briefe, Chronik und Katalog auf Tablet und Handy in Ordnung.

### v0.70.3 – Story „Bewohner je Bereich“, Runde 2 überarbeitet (14.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf Runde 2 festhalten und die Geschichte überarbeiten: Jakob nicht aus dem Nichts, weniger Witz, alle Texte ausschreiben (Tobias, Chat 42). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie kommt Jakob, ohne dass plötzlich eine dritte Person dasteht? → Tobias' Idee: ein verlassenes Sägewerk, gratis auf der Fläche; Jakob kommt zurück, sobald es läuft („He, ihr benutzt ja mein Sägewerk!“). Ersetzt den Schub mit 39 oder 40 Holzblöcken.
- Warum steht das Sägewerk leer und wohnt Hilde allein? → Claudes Vorschlag: Der Ort war ein Dorf, alle sind fortgezogen, Hilde ist geblieben (Frage 1 in Runde 3).
- Wer bringt die Geschenke bis Level 10? → Der Meister des Rohstoffs (Berta Felsbrocken, Konrad Eisenerz, Agnes Samen, Jakob Holzstamm), bei der Ankunft oder als Dank.
- Wie viel Witz? → Eigenart bei der Ankunft, danach höchstens ein- oder zweimal; 16 von 121 Texten mit Augenzwinkern.

**Gemacht:**
- Seite „Geschichte Runde 2“ ersetzt (überarbeitete Fassung mit allen 87 Auftragstexten, Vorher-nachher der Eigenarten, Fragen Runde 3); `PLAENE.md` (Antworten wörtlich, alle Texte aus der Seite übernommen, Umsetzung, 5 Fragen); `STAND.md` (v0.70.0 fällt weg), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`, `AUSBLICK.md`; Version 0.70.3.

**Geprüft:**
- Waren und Mengen der 87 Aufträge auf der Seite per Skript mit `levels.js` verglichen: alle gleich, Reihenfolge gleich. Seite im Browser (breit und Handy): keine Fehler, 23 Level, 87 Aufträge, kein seitliches Überlaufen.
- `npm test`: 638 von 638.

### v0.70.2 – Story „Bewohner je Bereich“, Runde 2 (14.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf Runde 1 festhalten und Runde 2 machen: jedes Level mit Lehrmeister, Aufträgen und Texten (Tobias, Chat 42). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wer zeigt den ersten Schritt? → Hilde (Tobias: sie wohnt allein dort); Jakob kommt nach der Anleitung als erster Zuzug (Frage 1).
- Reichen 39 Holzblöcke für das Sägewerk direkt nach dem Start? → Nicht sicher: Das Förderband (1 Block je Feld) und die Theke in der Anleitung verbrauchen Blöcke. Vorschlag: Jakob bringt 40 mit (Frage 2).
- Was passiert mit angefangenen Aufträgen? → Reihenfolge, Waren und Mengen bleiben gleich, nur Auftraggeber und Texte ändern sich; ein laufender Auftrag bleibt gültig.
- Wie viele Aufträge je Figur? → Hilde 21, Agnes 19, Konrad 12, Jakob, Kaspar und Ambrosius je 9, Berta 8 (Frage 5).

**Gemacht:**
- Seite „Geschichte Runde 2“ (Artifact, privat) und `PLAENE.md` (Figuren, Vorspann, Kapitel, Tabelle aller Level, Probetexte, Umsetzung, 7 Fragen); `STAND.md` (v0.69.1 fällt weg), `AUSBLICK.md` (Armee), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.70.2. Texte im Schreibmodus des Humanizer-Checks geschrieben (ohne Doppelpunkt-Sätze, Komma vor „und“ nur wo nötig).

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert); die Seite im Browser breit und in Handygröße angesehen (keine Skriptfehler, 23 Level, 87 Aufträge).

### v0.70.1 – Story „Bewohner je Bereich“, Fragen Runde 1 (14.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu Level 21–22 festhalten und die Geschichte „eine Person je Bereich“ als Spieleentwickler mit Rückfragen beginnen (Tobias, Chat 42). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Gleich alle Texte umschreiben? → Nein, erst das Grundgerüst klären (wer der Spieler ist, Ziel, Besetzung, Lehrstunde, Darstellung); Level für Level erst in Runde 2.
- Wie viele Personen? → Vorschlag Hilde und 6 Meister nach den Bereichen des Katalogs; Werkstatt (Kaspar oder Anton) und Apotheke (Werkstatt oder Erde) als Fragen.

**Gemacht:**
- `PLAENE.md` (Vorschlag, Bogen eines Meisters, 11 Fragen, Leitlinie ab Level 23), `STAND.md` (Status, Fabrik, Arbeitsschritt; v0.69.0 fällt weg), `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.70.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.70.0 – Level 22 „Die Schleiferei“ (13.12.2026)

**Vorgenommen:**
- Entwurf v0.69.1 mit Tobias' Antworten (Chat 41): „Schleiferei passt“, „75K passen auch, können gerne bis level 25 auf jeder Stufe mit 25k+ steigen“, „der x,y faktor erstmal egal“, „Ansonsten kannst du gerne anfangen“.

**Fragen, die wir uns gestellt haben:**
- Tobias möchte weniger Bewohner, je einen für einen Bereich – gleich alle Level umbauen? → Nein, erst ein eigener Entwurf (Regel „erst planen“); Level 22 nimmt die Idee schon auf: kein Schleifer Lorenz, Schmied Konrad (Eisen) bringt den Stahl und gibt zwei der vier Aufträge.
- Belastungstest nicht abgelesen – trotzdem mehr Fläche? → Ja (Tobias: „ich davon ausgehe, dass es funktioniert“); gemessen wird im Browser-Test.
- Wie nimmt die Schmelzhütte zwei Rohstoffe? → Wie der Ofen (`inputs`); alte Spielstände mit Eisenerz laden unverändert, kein neues Spielstand-Format.
- Welches Geräusch? → Hammer wie die Schmiede (die Schleiferei schmiedet ihre Klingen selbst).

**Gemacht:**
- Datentabellen: `items.js` (Stahlerz 2.200, Stahlbarren 12, Stahldraht 72, Klinge 72, Messer 101, Nähnadeln 17, Schere 691, Hobel 101), `recipes.js` (6 Rezepte), `buildings.js` (Schleiferei im Bereich „Eisen“, 50 Ziegel + 2 Zahnradwellen; Schmelzhütte mit Stahlerz; Schmiede: Stahldraht; Kunstschreinerei: Hobel), `levels.js` (Level 22, Aufstieg 32.500, Konrad, Jakob, Agnes: 50.810 Gold), `shop.js`, `land.js` (Level 22 / 1 Streifen / 75.000).
- Bilder: Warenbilder (`itemArt.js`: Drahtrolle, Klinge, Messer, Nadelbrief, Schere, Hobel; Stahlerz glitzert hell), 3D-Formen (`itemForms.js`), Haus der Schleiferei (`kenney3d.js`: Esse, Bach mit Wasserrad, Schleifstein über dem Trog, Funken, Bank mit Messern), Geräusch (`factorySound.js`).
- Kamera bis Abstand 145 (`camera3d.js`), Nebel 190–410 (`scene3d.js`); Belastungstest auf Level 22: 78 × 70, 161 Straßen, 483 Gebäude.
- Infofenster (`controller.js`): Bei mehreren Rohstoffen heißt der halbe Kauf-Knopf „kaufen 2.200 🪙“ statt „kaufen · 2.200 🪙“ – sonst war er bei der Schmelzhütte auf dem Tablet 7 Punkte zu breit (vom Browser-Test gefunden).
- Tests: neu `tests/schleiferei.test.js` (21 Prüfungen); angepasst `audio`, `bauleiste`, `belastungstest`, `glashuette`, `karte`, `levels`, `market`, `quests`, `save`, `spital`, `sternwarte`, `toepferei`, `uhrmacherei`, `waren3d`, `zauberturm`; `ZAHLEN.md` neu geschrieben. Browser: `fabrik.cjs` (Aufstieg auf Level 22, 78 × 70, Katalog „Eisen“, Schleiferei bauen und Infofenster, Stahlerz kaufen und einlegen, alle neuen Rezepte), `spiel3d.cjs` (Haus der Schleiferei, 75 Waren, Belastungstest 78 × 70).

**Geprüft:**
- `npm test`: 608 Prüfungen bestanden.
- Browser-Test parallel, 1. Lauf (29,2 min): 1.666 bestanden, 5 fehlgeschlagen – drei vergessene Prüfstellen (Katalog „Eisen“ auf Level 1 mit der gesperrten Schleiferei, 75 statt 68 Waren auf dem Band) und ein echter Fehler: der Kauf-Knopf „kaufen · 2.200 🪙“ der Schmelzhütte auf dem Tablet 7 Punkte zu breit (behoben, siehe oben).
- 2. Lauf (30,6 min): Durchspielen Tablet 640 und Handy 653, 3D Handy 140, Einführung 98 – alle bestanden; 3D Tablet brach unter Last an einer Wartezeit ab (Katalog sichtbar, aber 5 s überschritten), einzeln wiederholt: 140 bestanden. Belastungstest 78 × 70 (483 Gebäude, 966 Bänder): herausgezoomt 2.090–2.170 Zeichenaufrufe (vorher 1.750–1.780), ganz heraus 2.470–2.480 (vorher 1.950), nah 1.200–1.250; Grenze im Browser-Test 2.200 → 2.800. Die ganze Welt passt aufs Tablet (Abstand 134) und aufs Handy (144). Screenshots angesehen: Haus der Schleiferei, Katalog „Eisen“, Infofenster der Schleiferei und der Schmelzhütte mit Stahlerz, Level 22 mit Konrads Auftrag, alle 75 Waren, Belastungstest ganz heraus.

### v0.69.1 – Entwurf Level 22 „Die Schleiferei“ (13.12.2026, nur Doku)

**Vorgenommen:**
- Level 22 mit Stahl planen und als übersichtliche Seite zeigen (Tobias, Chat 41). Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Schleiferei oder Stahlschmiede? → Empfehlung Schleiferei (unverwechselbar neben Schmiede und Feinschmiede, in 3D ein Schleifstein mit Funken); Tobias entscheidet. Rezepte wie im Ausblick v0.67.2.
- Wie stark drosseln? → Mit den Rezeptzeiten des Entwurfs bringen die Waren viel Gold je Sekunde (teures Stahlerz); Masse auf Stufe 3 (Messer, Hobel) ergibt Gold ×1,2 und Zeit ×1,3. Genau ×1,4 ginge nur mit mehr Gold (×1,3).
- Woher die Zahlen? → `tools/zahlen.mjs` in einer Kopie des Spiels im Arbeitsordner mit den Level-22-Daten; im Projekt nichts geändert.

**Gemacht:**
- `PLAENE.md` (Entwurf v0.70.0 mit 4 Fragen), `STAND.md`, `AUSBLICK.md` (Zeile Level 22), `GESPRAECHE.md`; Übersichtsseite als Artifact; Version 0.69.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.69.0 – Mehr Fläche ab Level 21 (12.12.2026)

**Vorgenommen:**
- Entwurf v0.68.1 mit Tobias' Antworten (Chat 40): „50.000 passen“, „Ja, kannst du gerne umsetzen“ – je Seite ein 6. Flächenstreifen ab Level 21.

**Fragen, die wir uns gestellt haben:**
- Bis Level 25 jedes Level mehr Fläche (Tobias) – gleich alle Zeilen anlegen? → Nein, nur Level 21: Die Level 22–25 gibt es noch nicht, und der Belastungstest nimmt immer das Level mit der letzten Fläche. Die Zeilen kommen mit jedem Level, der Preis wird dann festgelegt.
- Neues Spielstand-Format? → Nein; die Welt wächst beim Laden wie in v0.64.0, die Schriftrolle „Neuigkeiten“ sagt es.

**Gemacht:**
- Datentabelle `data/land.js`: Level 21 / 1 Streifen / 50.000 Gold – die Welt wächst auf 70 × 62. Hildes Aufstiegsbrief, das Level-Fenster und die Schriftrolle nennen die Fläche von selbst.
- Kamera höchstens Abstand 130 statt 120 (`camera3d.js`), Nebel 170–370 statt 155–340 (`scene3d.js`).
- Belastungstest auf Level 21: 70 × 62 mit 126 Straßen, 378 Gebäuden und 756 Bändern.
- Tests: neu in `tests/toepferei.test.js` 4 Prüfungen (Preis-Reihe, alle vier Streifen für 200.000, Tobias' Spielstand auf Level 21 mit 62 × 54, Schriftrolle); angepasst Aufstieg auf Level 21 (mehr Fläche), Flächen-Tabelle, Belastungstest; `ZAHLEN.md` neu geschrieben. Browser-Test: Aufstieg auf Level 21 mit „Mehr Fläche … je 50.000 Gold“ und ganzer Welt im Bild, Tobias' Spielstand auf Level 21 (Schriftrolle, Kauf für 50.000), Belastungstest auf 70 × 62.

**Geprüft:**
- `npm test`: 587 Prüfungen bestanden.
- Browser-Test parallel (4 Prozessorkerne, 24,2 min): 1.629 Prüfungen bestanden (Durchspielen Tablet 620, Handy 633; 3D Tablet und Handy je 139; Einführung 98). Belastungstest: herausgezoomt etwa 1.750–1.780 Zeichenaufrufe (vorher 1.340–1.400), ganz heraus 1.950, nah 980–1.040; Grenze im Browser-Test 1.600 → 2.200. Die ganze Welt passt auf Tablet (Abstand 119–128) und Handy (129,5). Screenshots angesehen: Belastungstest ganz herausgezoomt, Schriftrolle „Neuigkeiten – Mehr Fläche … 50.000 Gold“, Fenster „Fläche kaufen“ mit „ab Level 21 der 6. je 50.000 Gold“, Level 21 nach dem Aufstieg.

### v0.68.1 – Entwurf „Mehr Fläche“ (12.12.2026, nur Doku)

**Vorgenommen:**
- Stand nach Level 21 festhalten (Tobias, Chat 40: „Wir haben level 21 jetzt abgeschlossen“) und den nächsten Schritt entwerfen: v0.69.0 „Mehr Fläche“. Spiel unverändert.

**Gemacht:**
- `PLAENE.md` (Entwurf v0.69.0 mit 3 Fragen), `STAND.md`, `GESPRAECHE.md`; Version 0.68.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert); Pages-Lauf von v0.68.0 erfolgreich.

### v0.68.0 – Level 21 „Die Töpferei“ (12.12.2026)

**Vorgenommen:**
- Level 21 mit Ton nach dem Entwurf v0.67.2 und Tobias' Antworten (v0.67.3): flach (Stufe 1–3), Aufstieg über die Aufträge gedrosselt. Tobias (Chat 39): „kannst du gerne anfangen level 21 zu programmieren“.

**Fragen, die wir uns gestellt haben:**
- Wie drosseln? → Über große Mengen: Die Aufträge brauchen 1,4-mal so viel Zeit wie Level 20 (13 statt 9,6 Stunden Maschinenzeit), das Gold wächst nur um den üblichen Faktor 1,2. Erst 6 Aufträge geplant, dann wegen Tobias' Regel „2–5 je Level“ 5, auf Tobias' Wunsch („können wir die aufträge auch gerne auf 4 lassen. der faktor von 1,4 gefällt mir“) 4 mit denselben Gesamtmengen.
- Was kostet die Lehmgrube, wenn es noch keine Ziegel gibt? → Alte Waren (20 Holzplatten + 2 Zahnradwellen); die Töpferei kostet dann schon Ziegel aus dem Ofen.
- Mehr Fläche gleich mit? → Nein, eigene Version v0.69.0: Die Welt wird größer und sollte vorher auf dem Tablet im Belastungstest laufen.
- Geräusche für die neuen Häuser? → Keine (nicht besprochen); sie bleiben still wie alle Gebäude ohne Zuordnung.

**Gemacht:**
- Datentabellen: Tonerde (Händler ab Level 21, 732), Tonklumpen 4, Ziegel 8, Tontopf 24, Kachel 53, Öllampe 77, Räucherwerk 288; Lehmgrube (Rohstoff-Gebäude, Bereich „Stein“), Töpferei (Bereich „Stein“, 2 Eingänge, 3 Einstellungen), Ofen mit Tonerde → Ziegel, Elixierküche mit Räucherwerk (damit voll); Level 21 mit Geschichte, 4 Aufträgen (41.090 Gold) und Aufstieg 30.000; Laden wie Level 20; Stein-Zauber auch für die Lehmgrube.
- 3D: Häuser für Lehmgrube (Grube mit Dach und drehender Seilwinde) und Töpferei (Steinhaus mit Schornstein, Drehscheibe, Regal, glühender Brennofen); Formen für die 6 neuen Waren auf dem Band; Warenbilder für alle 7 neuen Waren.
- Rechenwerkzeug: Spalte „Stufe“ je Ware und eine Zeile „Waren je Stufe“ in `ZAHLEN.md` (Frage 6 aus v0.67.2).
- Tests: neu `tests/toepferei.test.js` (15 Prüfungen); angepasst Reiter, Ofen, Elixierküche, volle Maschinen, Zauber, Level-Tabelle, Aufstiege, Erfahrung, Testpaket, Spielstand, Warenformen (68); Browser-Test: Aufstieg auf Level 21, Katalog „Stein“, Töpferei bauen, Lehmgrube mit Tonerde, alle neuen Einstellungen, Häuser in 3D, 68 Waren auf dem Band.

**Geprüft:**
- `npm test`: 583 Prüfungen bestanden.
- Browser-Test parallel (2 Prozessorkerne, 40,5 min): 1.627 Prüfungen bestanden (Durchspielen Tablet 619, Handy 632; 3D Tablet und Handy je 139; Einführung 98). Screenshots angesehen: Level-Fenster mit Hildes 800 Ziegeln, Katalog „Stein“ mit Lehmgrube und Töpferei, Infofenster der Töpferei und der Lehmgrube, beide Häuser in 3D, alle 68 Waren auf dem Band.

### v0.67.3 – Antworten zum Entwurf Level 21–23 (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die 6 Fragen aus v0.67.2 festhalten (er hatte kaum noch Tokens). Spiel unverändert.

**Gemacht:**
- `PLAENE.md` (Antworten und nächster Schritt), `STAND.md`, `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.67.3.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.67.2 – Stufen im Techbaum, Entwurf Ton und Stahl (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' drei Aufgaben (Chat 38): alle Waren in Stufen einordnen, Level 21 mit Ton planen, Ausblick auf Level 22 und 23 mit Stahl. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie zählt man Stufen? → Rohstoffe und Pflanzen 0, was ein Rohstoff-Gebäude macht 1, sonst eine Stufe über der höchsten Zutat; das Feuer im Zauberkessel zählt nicht (nachgerechnet mit einem kleinen Skript aus den Datentabellen, nicht im Spiel).
- Warum kein Schmelztiegel für Stahl? → Er würde Stahl und alles daraus zwei Stufen tiefer legen; Tobias will die Mitte breiter, nicht den Turm höher.
- Bremst ein teurer Rohstoff das Gold? → Nur kurz, beim Verkauf kommt es mit Aufschlag zurück; der Aufschlag wächst mit der Stufe, deshalb bremst die Arbeit auf Stufe 3–4.

**Gemacht:**
- Entwurf in `PLAENE.md` (Stufen-Tabelle, Leitlinien, Level 21 „Die Töpferei“, Ausblick „Die Messerschmiede“ und „Das Badehaus“, 6 Fragen); `STAND.md`, `AUSBLICK.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.67.2.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.67.1 – Rückmeldung zu Bauen und Menü, Ausblick Ton (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.67.0 festhalten und den neuen Chat vorbereiten. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Was braucht der neue Chat? → `STAND.md` nennt den Einstieg: Level 21 „Ton“, zuerst nachfragen, was Tobias mit „grundlegend die ganze Produktion erneuern“ meint; Ausgangspunkt Idee A (v0.65.1) und die Inhalte-Dateien; Spielstand und Tobias' Fabrik müssen erhalten bleiben.

**Gemacht:**
- `STAND.md`, `AUSBLICK.md`, `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.67.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.67.0 – Bauen und Menü (12.12.2026)

**Vorgenommen:**
- Bauen mit einem Antippen und eine Schnellleiste, die beim Wischen nicht stört; das Menü ☰ als Fenster in der Mitte mit Vollbild-Schalter (Entwurf v0.66.3, Tobias' Antworten in Chat 37).

**Fragen, die wir uns gestellt haben:**
- Woran merkt das Spiel „Wischen“ und „still“? → `input.js` meldet `onGesture(true)`, sobald ein Finger zieht, zwei Finger da sind oder das Mausrad dreht, und `onGesture(false)`, wenn alle Finger weg sind; `buildbar.js` blendet die Knöpfe unten nur in der freien Ansicht aus und 0,22 s nach dem Loslassen wieder ein.
- Wohin mit den Knöpfen der Werkzeuge? → In dieselbe Zeile: links statt „Laden“ die Knöpfe des Werkzeugs (Markieren, Drehen, Abbrechen), rechts die Schnellleiste und statt „Bauen“ „✓ Fertig“; das Schild schwebt darüber. Auf dem schmalen Handy (740 px) passen alle 9 Knöpfe beim Markieren genau nebeneinander.
- Wie wird das Menü ein Fenster? → Ein eigenes Fenster (`#menu` mit `.modal`) statt der Klapptafel in der oberen Leiste; die Regler für Musik und Geräusche stehen direkt darin (`createAudioControls`), das eigene Audio-Fenster fällt weg.

**Gemacht:**
- `index.html` (Knöpfe unten, Schild, Menü-Fenster; Hinweis weg), `ui/buildbar.js` (Schnellleiste, `setSwiping`, Werkzeug markiert), `ui/controller.js` (kein Modus „Bauleiste“ mehr, nach dem Bauen freie Ansicht, Werkzeug noch einmal antippen legt es weg, kurze Schilder), `ui/input.js` (`onGesture`), `ui/hud.js` (Menü-Fenster, Vollbild-Schalter, ✕/daneben/Escape), `ui/audio.js` (`createAudioControls`), `main.js`, `core/data/tutorial.js` (Hilde zeigt aufs Förderband in der Schnellleiste), `style.css`.
- Tests: Browser – Schnellleiste und Katalog mit einem Antippen, Wischen (weg, wieder da, halb durchsichtig), Werkzeug ganz sichtbar und wieder weglegen, nach dem Bauen freie Ansicht, Menü-Fenster in der Mitte mit zwei Reglern und Vollbild-Schalter, schmales Handy beim Markieren, Hildes Schritt 4 und 5; Hilfen `openCatalog`, `tapBuild`.
- Doku: `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, `STAND.md`, Archiv.

**Geprüft:**
- `npm test`: 568 bestanden.
- Ganzer Browser-Test parallel (22,5 min, 1.582 bestanden). Durchspielen auf Tablet (601) und Handy mit schmalem Handy (614) und Hildes Einführung (98) ganz grün. In den 3D-Teilen schlugen anfangs 5 Prüfungen an: (1) **echter Fehler** – nach dem Antippen blieb die Schnellleiste ganz zu sehen, weil auf Touch-Geräten der „Maus darüber“-Zustand hängen bleibt (wäre auch auf Tobias' Tablet so gewesen) → das Aufhellen beim Darüberfahren gilt nur noch für echte Mäuse; (2) die Überblendungen (0,12–0,25 s) und der Vollbild-Schalter wurden auf dem langsamen Testrechner zu früh gemessen → die Prüfungen warten jetzt darauf, und der Schalter zeigt den Zustand gleich nach dem Umschalten. Danach beide 3D-Teile wiederholt: Tablet 137, Handy 137 – alle bestanden.
- Screenshots angesehen (Schnellleiste in Ruhe, mit Werkzeug, beim Markieren auf dem schmalen Handy, Katalog, Menü-Fenster auf Tablet und Handy, Hilde zeigt aufs Förderband). Auf dem Handy brach „Geräusche: an“ im Menü um → Schalter breiter und einzeilig.

### v0.66.3 – Entwurf „Bauen und Menü“ (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' zwei neue Punkte zur Bedienung festhalten und einen Vorschlag machen. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie kommt man mit einem Antippen in den Katalog, ohne die Werkzeuge zu verlieren? → „🔨 Bauen“ öffnet den Katalog direkt, die Werkzeuge stehen als kleine Bildknöpfe immer daneben.
- Was gehört ins Menü-Fenster? → Musik, Geräusche, Vollbild, Spielstand, Mitwirkende, Testmodus, Version – Audio ohne eigenes Fenster.

**Gemacht:**
- `PLAENE.md` (Entwurf v0.67.0 mit Skizze und drei Fragen), `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.66.3.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.66.2 – Welt erst einmal nicht, Übersicht der nächsten Schritte (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antwort zum Entwurf „Welt“ festhalten und seine Frage beantworten, was als Nächstes auf dem Plan steht. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Was steht noch an? → Aus `STAND.md`, `PLAENE.md` (Durchsicht, Pakete 3–7) und `AUSBLICK.md` (Level 21 „Ton“, Tagesauftrag, Zauber) eine Übersicht mit Empfehlung.

**Gemacht:**
- `PLAENE.md` (Antwort und Übersicht), `AUSBLICK.md` (Welt gemerkt), `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.66.2. Die Lautstärke wird damit v0.66.3.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.66.1 – Rückmeldung zum Klang, Entwurf Lautstärke und Welt (12.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.66.0 festhalten (gut, aber zu laut) und prüfen, ob die Dateien für Paket 2 „Welt“ reichen. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie werden die heutigen 30 % / 50 % die neuen 100 %, ohne dass Tobias' Einstellung springt? → Höchstlautstärke je Bereich, gespeicherte Werte umrechnen.
- Reichen die Dateien für Paket 2? → Fürs Bild ja (Kenneys Bäume und Felsen sind da, der Rest wird programmiert); beim Klang nur der Fluss (`water_flowing`), Vögel, Wind und Feuer fehlen.

**Gemacht:**
- `PLAENE.md` (Entwurf v0.66.2 und v0.67.0, Einkaufsliste, zwei Fragen), `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.66.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.66.0 – Klang und Musik (11.12.2026)

**Vorgenommen:**
- Paket 1 der Durchsicht nach der endgültigen Fassung in `PLAENE.md` (v0.65.9): Knöpfe still, vier Musikstücke mit 30–60 s Stille, fünf Ereignis-Klänge, Fabrik-Geräusche beim Heranzoomen, Fenster „🔊 Audio“ mit zwei Bereichen (an, aber leise), einmal „Neuigkeiten“, „📜 Mitwirkende“. Tobias (Chat 37): „OK, Zuordnung passt, mein Name nicht nötig – leg los“.

**Fragen, die wir uns gestellt haben:**
- Wie werden die Dateien klein und gleich laut? → `ffmpeg`: Musik zweistufig auf −18 LUFS, Stereo, 96 kbit/s (zusammen 6,9 MB); Geräusche Mono, Spitze −1 dB, 96 kbit/s, die Mischung über eine Grundlautstärke je Klang (gemessen an der lautesten Stelle). Säge auf das eigentliche Sägen gekürzt (0,5–6,5 s).
- Wie läuft das Blubbern ohne Lücke, obwohl MP3 am Anfang und Ende Stille anhängt? → Die Schleife steht zweimal in der Datei, gespielt wird genau eine Länge (4,49 s) ab 0,2 s.
- Wie hört Tobias die Musik, obwohl er die Klicks ausgeschaltet hatte? → Neuer Speicherplatz `erstesspiel-audio-2`; der alte wird nicht mehr gelesen. Wer schon eine Fabrik hat, bekommt einmal eine Schriftrolle (bei Neuigkeiten zum Spielstand in derselben Rolle); ein neues Spiel nicht.
- Wann ist ein Gebäude „nah“? → Abstand zur Bildmitte kleiner als etwa die halbe Bildbreite (0,55 × Kameraabstand); ganz laut bis 45 % der Fern-Entfernung, still ab der Entfernung, in der nur noch Statuslichter zu sehen sind (`farDistance` aus `scene3d.js`).
- Wo kommen die Klänge her? → Aufstieg und Münzen über die Rückmeldungen in `main.js` (nicht beim Test-Knopf), Schriftrolle in `letter.js`, Bauen in `controller.js` (Bauen und Kopie), Verzaubern in `magic.js`.

**Gemacht:**
- Neu: `assets/klang/` (4 Stücke, 9 Geräusche, `QUELLEN.md`, Kenneys Lizenzen), `src/ui/factorySound.js` (Zuordnung als Daten, `factoryVoices`), `src/ui/credits.js`.
- Umgebaut: `src/ui/sound.js` (Musik über ein `<audio>` mit `createMediaElementSource`, gemischte Runden `musicRound`, Pause `musicPause`, Geräusche als AudioBuffer, Schleife `loopSound`, `startAudio` nach dem ersten Antippen, `visibilitychange` hält an), `src/ui/audio.js` (zwei Zeilen), `press.js` ohne Klang; Klänge in `main.js`, `letter.js`, `controller.js`, `magic.js`; Menü „📜 Mitwirkende“ (`index.html`, `hud.js`); `letters.js` (`soundNewsNote`); `scene3d.js` (`farDistance`).
- Entfernt: `assets/kenney-ui/ui-audio/`, `upload-klang/`, `probe-klang/`.
- Tests: `tests/audio.test.js` neu (11 Tests: Grundeinstellung, Unsinn, Musik und Größe, Reihenfolge, Pause, Geräusche mit Quellen, stille Knöpfe, Zuordnung, Auswahl der Fabrik-Geräusche, Mitwirkende, Neuigkeit); Browser: Audio-Fenster mit zwei Reglern, Musik (läuft, Pause, anderes Stück, aus/an), Mitwirkende, Fabrik-Geräusche nah und fern, Kessel blubbert, Klänge bei Bauen, Aufstieg, Schriftrolle, Abgeben, Verzaubern, Neuigkeiten-Rolle nur einmal.
- Doku: `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md` (gekürzt), `STAND.md`, Archiv.

**Geprüft:**
- `npm test`: 568 bestanden.
- Ganzer Browser-Test parallel (22,7 min, 1.578 Prüfungen bestanden). Dabei zwei zu strenge Prüfungen gefunden und korrigiert: Musik – der Test ist so langsam, dass das erste Stück schon zu Ende sein kann (dann läuft richtig die Pause, danach kam von selbst das nächste); Lager auf Level 12 – ein Kunde kaufte zwischen Setzen und Ablesen ein (3.999 statt 4.000 fehlende Gold), jetzt wie die Prüfung danach mit Spielraum. Die betroffenen Teile wiederholt: 3D Handy (133), 3D Tablet (133), Durchspielen Handy (615) – alle bestanden.
- Screenshots angesehen (Audio-Fenster, Mitwirkende, Neuigkeiten auf Tablet und Handy); die Neuigkeit gekürzt, weil sie auf dem Handy scrollte.
- Unterwegs gefunden: Auf Touch-Geräten erlaubt Chrome Ton erst beim Loslassen des Fingers – deshalb versucht jedes Antippen (`pointerup`, `touchend` …) es wieder, bis Ton erlaubt ist.

### v0.65.9 – Entwurf „Klang und Musik“ fertig für den neuen Chat (11.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' letzte Auswahl und Antworten festhalten und alles so vorbereiten, dass ein neuer Chat nach „Bring dich auf den aktuellen Stand“ nur noch das OK einholt und dann umsetzt. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Was braucht der neue Chat? → Eine endgültige Fassung an einer Stelle: Verhalten, genaue Dateien (Pfade in `upload-klang/` und in den ZIPs), Zuordnung der Gebäude, Mitwirkende, Technik mit den Stellen im Code (`sound.js`, `press.js`, `audio.js`, `levels.js`, `letter.js`, `controller.js`, `magic.js`, `buildingStatus`) und den Tests, die heute die alten Klänge prüfen.
- Musik dekodieren oder streamen? → Als `<audio>`-Element über `createMediaElementSource` – vier Stücke dekodiert wären zu viel Speicher fürs Handy.
- Wer hat „Metal Impact Sounds“ gemacht? → Brian MacIntosh (OpenGameArt, CC0; enthält genau `bing1`, `bong1`, `clink1`–`3`, `thud2`).

**Gemacht:**
- `PLAENE.md` (endgültige Fassung v0.66.0), `STAND.md` (nächster Schritt für den neuen Chat), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`, `probe-klang/` (Auswahl markiert); Version 0.65.9.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.65.8 – Klänge gewählt, Lizenzen geprüft, Runde 2 zum Probehören (11.12.2026, nur Doku und Probehör-Seite)

**Vorgenommen:**
- Tobias' Auswahl festhalten, die nachgeladenen Dateien prüfen und die letzte Auswahl vorbereiten. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Sind die Musikstücke frei nutzbar? → Angaben in den Dateien (Titel, Künstler) und Websuche: alle vier auf OpenGameArt als CC0; die Säge trägt „CC0 / WTFPL / Public domain“ in der Datei.
- Was ist in den ZIPs? → „30 CC0 SFX loops“: u. a. `saw`, `water_boiling`, `water_flowing`, 11 Maschinen-Schleifen (eher modern); „100 CC0 metal and wood SFX“: Hammer, Holz, Metall. Sicher entpackt.
- Wie klingt es zusammen? → Probe „Fabrik von nah mit Musik“ (20 s) gemischt mit `ffmpeg`.

**Gemacht:**
- `probe-klang/` (Runde 2: 7 neue MP3, gewählte Klänge mit ✓; lokal im Browser geprüft: 45 Player, alle mit Länge), `PLAENE.md`, `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.8.

**Geprüft:**
- `npm test`; Probehör-Seite lokal im Browser.

### v0.65.7 – Fehlende Uploads, Probehören auf der Live-Seite (11.12.2026, nur Doku und Probehör-Seite)

**Vorgenommen:**
- Klären, warum nur ein Teil der Dateien ankam, und das Probehören auf das Tablet bringen. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Warum fehlen Dateien? → Auf Tobias' Bildern stehen 12 Dateien mehr, darunter drei WAV mit 74–99 MB und eine mit 28,5 MB; GitHub nimmt im Browser höchstens 25 MB je Datei, vermutlich scheiterte damit der ganze Schwung.
- Wie hört Tobias Probe? → Die HTML-Seite mit eingebetteten Klängen spielte in der Claude-App nichts ab. Neu: `probe-klang/index.html` mit 36 MP3-Dateien auf der Live-Seite (Chrome spielt sie ab); lokal mit Playwright geprüft: 36 Player, alle mit Länge, keine fehlende Datei.

**Gemacht:**
- `probe-klang/` (vorübergehend, `noindex`), `PLAENE.md` (fehlende Dateien, Plan zum Nachladen, Link), `STAND.md`, `GESPRAECHE.md`; Version 0.65.7.

**Geprüft:**
- `npm test`; Probehör-Seite lokal im Browser.

### v0.65.6 – Klänge hochgeladen, Probehören (11.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Uploads ansehen und eine Auswahl zum Probehören vorbereiten; Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Was ist da? → Kenney „Music Jingles“ (85 OGG), Kenney „RPG Audio“ (50 OGG), sechs WAV-Klänge aus Metall (0,3–2,1 s, mono, 44,1 kHz). Die ZIPs wurden in einem eigenen Ordner sicher entpackt.
- Wie hört Tobias Probe? → Eine HTML-Seite mit 36 Playern (MP3, auf gleiche Spitzenlautstärke gebracht; im Browser geprüft: alle 36 laufen), nummeriert; die Zuordnung der Nummern steht in `PLAENE.md`.
- Was fehlt? → Musik, Vögel und Wind, Säge, Feuer, Blubbern. Wasserrad und Meißel fallen weg (Tobias).

**Gemacht:**
- `PLAENE.md` (Uploads, Nummern zum Probehören), `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.6. Der Ordner `upload-klang/` kommt mit nach `main`, bis v0.66.0 die gewählten Klänge nach `assets/` legt und ihn entfernt.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.65.5 – Link zum Hochladen, Quellen für Fabrik-Geräusche ohne Freesound (11.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückfrage festhalten: Er hat alles gefunden außer den Fabrik-Geräuschen, Freesound ließ sich nicht richtig laden. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wo gibt es Säge, Hammer und Co. ohne Freesound? → Websuche (die Seiten selbst sind aus der Arbeitsumgebung nicht erreichbar): BigSoundBank (CC0, ohne Anmeldung), mehrere CC0-Pakete auf OpenGameArt, Kenney „RPG Audio“. Kein Wasserrad als CC0 gefunden.

**Gemacht:**
- `PLAENE.md` (Einkaufsliste: Quellen und Link zum Hochladen), `STAND.md`, `GESPRAECHE.md`; Version 0.65.5.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.65.4 – Zielbild angenommen; Entwurf Paket 1 „Klang und Musik“ mit Einkaufsliste (04.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zur Durchsicht festhalten und den Entwurf für Paket 1 schreiben, damit er gezielt nach Musik und Geräuschen suchen kann. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wo gibt es passende, frei nutzbare Klänge? → Websuche: Kenney „Music Jingles“ (85 Dateien) und „RPG Audio“ (50 Dateien), beide CC0; auf OpenGameArt mittelalterliche CC0-Stücke von RandomMind (z. B. „Medieval: The Bard's Tale“, Laute, friedlich) und die Sammlung „CC0 – Calm / Relaxing Music“ (je Stück die Lizenz prüfen, einige sind CC-BY); Freesound mit CC0-Filter; Pixabay Music (eigene Lizenz: für Spiele erlaubt, ohne Namensnennung, aber kein Weitergeben als Musikdatei); Sonniss-Pakete (lizenzfrei, aber nicht unverändert weitergeben).
- Was heißt das für uns? → Das Projekt auf GitHub ist öffentlich (geprüft), die Dateien liegen dort offen – darum CC0 zuerst, CC-BY mit „Mitwirkende“, nichts mit „NC“.
- Kann Claude die Dateien vorbereiten? → Ja: `ffmpeg` ist in der Arbeitsumgebung vorhanden (kürzen, Lautstärke angleichen, umwandeln); hören kann Claude nicht, darum entscheidet Tobias nach dem Probehören.

**Gemacht:**
- `PLAENE.md` (Entwurf v0.66.0, Einkaufsliste), `STAND.md` (Status, nächster Schritt, Arbeitsschritt; v0.65.0 fällt weg), `AUSBLICK.md` (Bewohner als Lehrmeister), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.4.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.65.3 – Durchsicht Grafik und Oberfläche: IST, SOLL, Weg (04.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch (Chat 36): erst eine Durchsicht von Grafik und Oberfläche, um den IST-Zustand zu kennen und das SOLL festzulegen; der Tagesauftrag kommt später. Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie bekommen wir einen ehrlichen IST-Zustand? → Bilder des echten Spiels mit Playwright (Hilfen aus `tests/browser/helpers.cjs`, Skript nur im Arbeitsordner, nicht im Projekt): Tablet 1280 × 800 und Handy 844 × 390 quer, neues Spiel vom Ladebildschirm bis zum ersten Aufstieg und „Willkommen zurück“, dazu die volle Fabrik auf Level 20 (Belastungstest) von weit bis ganz nah. Die Zimmerei für das Infofenster einer Maschine wurde dafür ohne Kosten gesetzt (`__game.place`).
- Was davon behalten? → 16 Bilder (1280 Pixel breit, zusammen 1,5 MB) in `docs/archiv/bilder/durchsicht-v0.65.3/`, um später vorher und nachher zu vergleichen.
- Was fällt auf? → siehe `PLAENE.md`: Klang, Welt, Oberfläche; Zielbild und 7 Pakete.

**Gemacht:**
- `PLAENE.md` (Durchsicht), Bilder im Archiv, `STAND.md` (Status, Phase, M4 wieder aufgenommen, nächste Schritte, offene Frage 14, Arbeitsschritt; v0.65.1 fällt weg), `AUSBLICK.md` (Tagesauftrag später), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.3.

**Geprüft:**
- `npm test` (nur Doku, Bilder und Versionsnummer geändert).

### v0.65.2 – Antworten zu Tagesauftrag und Ton; Frage: Grafik und Oberfläche aufs nächste Level? (04.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten aus Chat 36 festhalten und seine Frage nach Grafik und Oberfläche beantworten; Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Wie sieht der Tagesauftrag aus? → 2 Waren aus allen, z. B. 20 Mörser + 20 andere; Gold mit Aufschlag; kein Tauschen; ab Level 10. Entwurf v0.66.0 folgt.
- Welcher Stein-Rohstoff? → A Ton (Tobias: „Idee A passt“).
- App jetzt? → Nein, Tobias wollte sich nur informieren; Ziel ist das echte Play-Store-Gefühl, nicht die Web-App.
- Jetzt Grafik und Oberfläche aufs nächste Level? → Claude: ja, im Wechsel mit Inhalten, nach einer Durchsicht mit Bildern; Einschätzung, Reihenfolge und 3 Fragen in `PLAENE.md`.

**Gemacht:**
- `STAND.md` (Status, nächste Schritte, offene Frage 18, Arbeitsschritt; v0.64.0 fällt weg), `AUSBLICK.md` (Level 21 Ton, Tagesauftrag), `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.2.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert).

### v0.65.1 – Rückmeldung zum Techbaum, Vorschläge Tagesauftrag, Stein-Rohstoff und App (04.12.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung aus Chat 36 festhalten (Regel „Nichts darf verloren gehen“) und Vorschläge für die Zeit nach Level 20 aufschreiben; Spiel unverändert.

**Fragen, die wir uns gestellt haben:**
- Was gilt zum Techbaum? → Fenster übersichtlich, Wirkung passt, Kosten noch offen; Tobias hat Level 20 abgeschlossen.
- Ab wann der Tagesauftrag? → Tobias: ab einem bestimmten Level, z. B. 10. Claudes Richtung und 3 Fragen in `PLAENE.md`.
- Welcher neue Rohstoff für „Stein“? → Vorschläge A Ton (Empfehlung), B Kalkstein, C Salz, als Level 21.
- Wie wird das Spiel eine App? → Ohne Neuschreiben in 3 Stufen (Web-App, Android-App mit Capacitor, App-Stores). Geprüft: Das Spiel hat schon eine `manifest.webmanifest` (in `index.html` eingebunden), aber keinen Service Worker. Store-Regeln nachgeschlagen: Google Play 25 $ einmalig und für neue private Konten ein geschlossener Test mit mindestens 12 Testern über 14 Tage; Apple 99 $ im Jahr.

**Gemacht:**
- `STAND.md` (Status, Fabrik, nächste Schritte, offene Fragen 17 und 18, Arbeitsschritt; gekürzt, um unter 10.000 Byte zu bleiben), `SPIEL.md` (Fabrik: Level 20 abgeschlossen), `AUSBLICK.md` (Level 21?, Tagesauftrag ab Level 10), `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`; Version 0.65.1.

**Geprüft:**
- `npm test` (nur Doku und Versionsnummer geändert; kein Browser-Test nötig).

### v0.65.0 – Techbaum des Magiers „✨ Zauberturm“ (30.11.2026)

**Vorgenommen:**
- Entwurf v0.65.0 (2. Fassung, `PLAENE.md`) umsetzen, angenommen in Chat 35 („zauberbeet hast du auch richtig verstanden und reihenfolge passt“); vorher Tobias' Rückmeldung zum Belastungstest (60 Bilder/s, ruckelfrei) festgehalten.

**Fragen, die wir uns gestellt haben:**
- Woher wissen Vorrat und Anschlüsse eines Gebäudes von der Stufe? → Der Spielstand merkt sich die Stufe je Element; jedes Gebäude trägt sie zusätzlich (`building.magic`), eingetragen beim Bauen, Kopieren, Verzaubern und Laden (`syncMagic`). Der Spielstand prüft Vorrat und Samen mit der Stufe aus `state.magic`.
- Wann erntet das Zauberbeet selbst? → Nur mit Band oder Maschine am Ausgang; sonst wie bisher von Hand. Danach sät es den nächsten Samen aus dem Vorrat und macht die 50 Stück nebenher.
- Passt der Knopf „✨“ aufs schmale Handy? → Ja, zwischen Laden-Level und ☰ (Browser-Test 740 × 360).

**Gemacht:**
- Neu: `core/data/magic.js`, `core/magic.js`, `ui/magic.js` (Fenster mit 4 Karten, Rückfrage), Knopf `#btn-magic` in `index.html`/`hud.js`.
- `data/buildings.js`: Beet mit `magicPorts`, `magicTip`, `production.magic` (50 Stück in 600 s, gleiche Liste `HARVEST` wie die Erntebank).
- `production.js`: Vorrat + Stufe, Zauberbeet (`isMagicBed`, `outputConnected`, `seedCapacity`, `seedRoom`, Ausgabe wie Rohstoff-Gebäude), Status, Abreißen; `geometry.js`: Anschlüsse des Zauberbeets; `market.js`: Säen in den Vorrat; `buildings.js`, `area.js`: neue Gebäude und Kopien verzaubert; `state.js`: `magic`.
- `save.js`: Format 22 mit Umwandlung; Prüfung von Stufe, Vorrat und Samen.
- `area.js`: Die Vorschau beim Verschieben und Kopieren zeigt den Ausgang des Zauberbeets.
- Oberfläche: Infofenster „✨ Zauberbeet“ (Macht gerade, Samen-Vorrat), Vorrat der Rohstoff-Gebäude wächst im Infofenster, Schild über dem Zauberbeet; 3D: Pfeil am Zauberbeet (Schlüssel mit Stufe).
- Tests: `techbaum.test.js` (18 Prüfungen), `magier.test.js` (Format), Browser: `fabrik.cjs` (Knopf erst ab Level 20, Fenster, Verzaubern, Vorrat 4, Zauberbeet mit Band, schmales Handy), `__game.ports`/`belt` für den Test. Doku.

**Geprüft:**
- `npm test`: 561 Prüfungen bestanden.
- Browser-Test: 1.548 Prüfungen bestanden (Tablet und Handy quer: Durchspielen 601 + 613 mit Hochformat und schmalem Handy, 3D je 117, Einführung 100). Im ersten Lauf scheiterten auf dem Handy 7 alte Prüfungen, weil der neue Test im Durchspielen das Holz verzaubert (Vorrat 4 statt 3 beim Auffüllen und Nachrechnen) und eine Prüfung noch Format 21 erwartete; der Holz-Zauber wird nach der neuen Prüfung zurückgenommen, die Formatnummer stimmt – beide Durchspiel-Teile danach neu und grün. Screenshots angesehen (Zauberturm auf Tablet, Handy und schmalem Handy, Rückfrage, Zauberbeet mit Pfeil und Schild).

### v0.64.0 – Mehr Fläche ab Level 20 (30.11.2026)

**Vorgenommen:**
- Entwurf v0.64.0 (2. Fassung, `PLAENE.md`) umsetzen, nachdem Tobias alle drei Fragen mit Ja beantwortet hat (Chat 35): je Seite ein 5. Streifen ab Level 20 für 25.000 Gold, weiter herauszoomen, Belastungstest auf der größten Fläche.

**Fragen, die wir uns gestellt haben:**
- Tobias ist schon auf Level 20 – bekommt er die Fläche? → Ja: `fitWorldToLevel` rückt den Rand beim Laden nach außen (kein neues Spielstand-Format). Damit er es merkt, meldet `deserializeGame` `worldGrew`, und `main.js` zeigt eine Schriftrolle „Neuigkeiten – Mehr Fläche“ (nur einmal, danach ist die Welt gespeichert).
- Wie weit muss die Kamera heraus? → Gemessen: die ganze Welt 62 × 54 braucht auf dem Tablet Abstand 104, auf dem Handy 114; erlaubt sind jetzt 1,85 × 62 ≈ 115 (Obergrenze 100 → 120). Der Nebel beginnt später (155 statt 130).
- Bleibt der Belastungstest aussagekräftig? → Er nimmt jetzt das Level mit der letzten Fläche (`STRESS_LEVEL`): 62 × 54, 90 Straßen, 270 Gebäude. Die Zeichenaufrufe wachsen mit (herausgezoomt etwa 1.340–1.400 statt 730, nah 740–820 statt 450); die Grenze im Browser-Test steigt von 1.000 auf 1.600. Wie flüssig es auf dem Tablet läuft, liest Tobias ab.

**Gemacht:**
- `data/land.js`: `LAND_MORE` + `{ level: 20, strips: 1, price: 25000 }`.
- `save.js`: `worldGrew`; `ui/letters.js`: `moreLandNote(level)`; `main.js`: Schriftrolle beim Öffnen (auch zusammen mit „Die Theken fassen jetzt …“ oder nach einer Umwandlung).
- `view3d/camera3d.js`: `MAX_DISTANCE` 120; `view3d/scene3d.js`: Nebel 155–340.
- `core/belastungstest.js`: `STRESS_LEVEL` (Level 20, 62 × 54).
- Tests: `zauberturm.test.js` (Level 20 mit mehr Fläche, Streifen für 25.000, alle vier 100.000, Tobias' Spielstand mit 54 × 46 wächst beim Laden einmal, Schriftrolle), `belastungstest.test.js` (62 × 54, 270 Gebäude), `levels.test.js`, `spital.test.js`; Browser: `fabrik.cjs` (Aufstieg auf Level 20: Welt 62 × 54, ganze Welt im Bild, Ankündigung „je 25.000 Gold“), `spiel3d.cjs` (Belastungstest 62 × 54 mit Grenze 1.600 und ganz herausgezoomt; Spielstand auf Level 20 mit 54 × 46 → Schriftrolle, 4 Schilder, „Kaufen · 25.000“).
- `ZAHLEN.md` neu geschrieben (Fläche ab Level 20: 100.000 Gold), Doku.

**Geprüft:**
- `npm test`: 543 Prüfungen bestanden.
- Browser-Test: 1.510 Prüfungen in 5 Teilen bestanden (Tablet und Handy quer). Abgebrochen war nur das schmale Handy am Ende von „fabrik-handy“: Der Test springt von Level 1 auf 19 und lädt neu – die Welt wächst, und die neue Schriftrolle „Mehr Fläche“ lag über dem Bauen-Knopf (richtiges Verhalten). Der Test erwartet die Schriftrolle jetzt und schließt sie; dieser Teil einzeln wiederholt: 9 Prüfungen bestanden. Gemessen im Belastungstest: 1.341 Zeichenaufrufe herausgezoomt, 1.404 ganz heraus, 739–822 nah; die ganze Welt 62 × 54 passt aufs Tablet (Abstand 104) und aufs Handy (113,6). Screenshots angesehen (Schriftrolle, Fläche kaufen für 25.000, Belastungstest ganz heraus, Level 20).

### v0.63.2 – Entwurf mehr Fläche ab Level 20 und Techbaum mit Zauberbeet, 2. Fassung (30.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zur 1. Fassung festhalten (Chat 34) und den Entwurf anpassen: mehr Fläche, Beete wie eine Erntebank.

**Fragen, die wir uns gestellt haben:**
- Wie wird die Welt größer? → wie auf Level 10 und 15 ein weiterer Streifen je Seite (`LAND_MORE`), ab Level 20: 54 × 46 → 62 × 54; die Welt passt sich beim Laden an (`fitWorldToLevel`), die Kamera muss weiter herauszoomen, der Belastungstest soll die größte Fläche zeigen.
- Wie wird ein Beet zur Erntebank? → mit dem ersten Pflanzen-Zauber bekommen alle Beete einen Ausgang und verarbeiten die reife Pflanze selbst (10 min, 50 Stück); Stufe 2 und 3: 2 bzw. 3 Samen Vorrat; Erntebank-Vorrat steigt mit.

**Gemacht:**
- `PLAENE.md` (2. Fassung mit 3 Fragen), `STAND.md` (Status, Tobias' Fabrik, Arbeitsschritt), `SPIEL.md` (Tobias' Fabrik), `ENTSCHEIDUNGEN.md`, Archiv. Versionsnummer 0.63.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 539 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.63.1 – Entwurf Techbaum des Magiers (30.11.2026, nur Doku)

**Vorgenommen:**
- Nach v0.63.0 (Tobias: „Mach gerne weiter“) den Entwurf für den Techbaum des Magiers schreiben, mit seinen Vorgaben aus Chat 34.

**Fragen, die wir uns gestellt haben:**
- Wo sitzt der Knopf? → Vorschlag A: „✨“ oben neben dem Laden-Level ab Level 20; B: Reiter im Level-Fenster.
- Was kostet eine Stufe? → Waren des Elements, je Stufe etwa 5.000 / 12.000 / 25.000 Gold Warenwert; Stufe 3 mit Waren von Level 19 und 20.
- Was ändert sich am Spielstand? → Format 22 mit der Stufe je Element.

**Gemacht:**
- `PLAENE.md` (Entwurf mit 4 Fragen), `STAND.md`, Archiv. Versionsnummer 0.63.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 539 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.63.0 – Level 20 „Der Zauberturm“: Kunstschreinerei, Elixierküche, Bereich „Zauberei“, sieben neue Produkte (29.11.2026)

**Vorgenommen:**
- Level 20 nach dem Entwurf v0.61.1 (Tobias, Chat 34: „Neue Maschinen passen. Neuer Bereich Zauberei wäre gut, dann können wir den Hexenkessel auch dort hinschieben“, „Aufträge und Aufsteig passen“).

**Fragen, die wir uns gestellt haben:**
- Wohin mit den neuen Maschinen? → Kunstschreinerei in den Bereich „Holz“ (dort jetzt 5 Gebäude – seit dem Katalog geht das), Elixierküche in den neuen Bereich „Zauberei“; der Zauberkessel zieht aus „Stein“ dorthin und bekommt ein violettes Turmdach (`TAB_COLORS.zauberei`). In Tobias' Fabrik ändert sich dadurch nur die Dachfarbe des Kessels.
- Braucht die Elixierküche Feuer? → Nein, sie verbindet fertige Tränke und Kräuterwaren.
- Neues Spielstand-Format? → Nein (Format 21), nur neue Gebäude, Waren und Rezepte.
- Welche alten Prüfungen hängen an „Level 19 ist das letzte“, den 5 Reitern oder den vollen Maschinen? → vor dem langen Lauf gesucht und angepasst (`levels`, `landvermessung`, `quests`, `save`, `bauleiste`, `apotheke`, `glashuette`, `kraeutermuehle`, `magier`, `market`, `schreibstube`, `sternwarte`, `waren3d`; im Browser-Test Bereiche, Holz-Kacheln, Zahl der Waren).

**Gemacht:**
- Daten: Kunstschreinerei (Level 20, 3 Verstärkte Holzplatten + 1 Uhrwerk) mit Standuhr (1 Räderuhr + 3 Verstärkte Holzplatten, 90 s, 1.462) und Spieluhr (1 Uhrwerk + 5 Holzplatten, 45 s, 347); Elixierküche (Level 20, 10 Steinplatten + 20 Glas + 2 Linsen) mit Trank der Jugend (1 Lebenstrank + 1 Manatrank, 90 s, 2.060), Gute-Nacht-Korb (1 Kamillenkissen + 1 Traumtrank, 60 s, 916), Reiseapotheke (1 Heilertasche + 1 Lebenstrank, 60 s, 1.901); Schreibstube: Tinte (1 Fläschchen + 10 Holzkohle, 20 s, 110); Instrumentenbau: Landkarte (1 Messtisch + 2 Tinte, 90 s, 3.204); Bereich „Zauberei“; Level 20 mit Geschichte und 5 Aufträgen (Kaspar, Hannes, Ambrosius, Agnes, Anton – 33.281 Gold), Aufstieg 27.500, Laden wie Level 19.
- Aussehen: sieben Warenbilder (Standuhr, Spieluhr, Korb, goldener Trank, Reiseapotheke, Tintenfass, Landkarte) und sieben 3D-Formen fürs Band; 3D-Häuser: Kunstschreinerei (Holzhaus mit Drechselbank, Werkstück dreht sich; Standuhr mit leuchtendem Zifferblatt), Elixierküche (violetter Turm, Tisch mit Kupferschale – der Rührstab kreist –, drei leuchtende Fläschchen).
- Tests: neue Datei `zauberturm.test.js` (13 Prüfungen: Daten, Werte, Bereich „Zauberei“, Aufträge, Aufstieg, Zeiten, Elixierküche ohne Feuer, Straße Schreibstube → Instrumentenbau → Portal, Testpaket, Spielstand); Browser-Test: Durchspielen bis Level 20 (Aufstieg, Brief, Katalog „Zauberei“, Elixierküche bauen, Infofenster, alle sieben Waren hergestellt), 3D-Häuser mit bewegten Teilen, 62 Waren auf dem Band.
- Doku: `STAND.md`, `SPIEL.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `AUSBLICK.md`, `TECHNIK.md`, `ZAHLEN.md` neu geschrieben; Archiv.

**Geprüft:**
- `npm test`: 539 Prüfungen bestanden.
- Browser-Test (parallel, 27 Minuten): 1.497 Prüfungen bestanden (Durchspielen Handy 593, Tablet 584; 3D je 110; Einführung 100). Screenshots angesehen: Kunstschreinerei (Holzhaus, Drechselbank, Standuhr) und Elixierküche (violetter Turm, Tisch mit Schale und Fläschchen), Zauberkessel mit violettem Dach, Katalog „Zauberei“, Infofenster der Elixierküche, alle 62 Waren auf dem Band.

### v0.62.0 – Leiste ohne „Zuletzt gebaut“, Laden-Lager bis 3.000 (29.11.2026)

**Vorgenommen:**
- Die ersten beiden Wünsche aus dem Entwurf v0.61.1 (Tobias, Chat 34: „Ja, erst Lager und Leiste“, „250+ passt auch“, „Fang gerne an“).

**Fragen, die wir uns gestellt haben:**
- Was bleibt in der Leiste? → Förderband, Lagerhaus, Portal, Verschieben, Abreißen, „🏭 Gebäude“ und ✕ rechts; das Schild „Zuletzt gebaut“ und das Merken auf dem Gerät fallen weg (`recentBuildTypes`, `rememberBuild`, `onBuilt`).
- Wie wachsen die Ausbauten weiter, ohne Tobias' Spielstand umzuwandeln? → Es bleibt die Zahl der Ausbauten (`storageUpgrades`); die Reihe `STORAGE_STEPS` hat jetzt 14 Schritte (10 × 100, dann 4 × 250 mit eigenen Preisen aus `STORAGE_UPGRADE_MORE`). Ein Spielstand mit 10 Ausbauten hat weiter 2.000 Plätze; gültig sind jetzt bis 14.
- Ab wann? → sobald die ersten 10 gekauft sind, ohne eigene Level-Grenze (Tobias braucht sie auf Level 19).

**Gemacht:**
- `data/shop.js` (`STORAGE_UPGRADE_MORE`), `core/shop.js` (`STORAGE_STEPS`, `STORAGE_UPGRADE_COUNT`, Größe und Preis je Schritt), `save.js` (bis 14 Ausbauten gültig), `ui/shop.js` („Ausbau … von 14“), `tools/zahlen.mjs` (neue Zeile „Laden-Lager weiter vergrößern“, `ZAHLEN.md` neu geschrieben); `buildbar.js`, `main.js`, `controller.js`, `index.html`, `style.css` ohne „Zuletzt gebaut“.
- Tests: `lager.test.js` (große Ausbauten, 3.000 Plätze, Tobias mit 10 Ausbauten und 60.463 Gold, Spielstand mit 12 Ausbauten, bis 14 gültig), `bauleiste.test.js`; Browser-Test: Leiste ohne Gebäude, gesperrte und ausgegraute Gebäude im Katalog (`catalogItem`, `closeCatalog`, `tabOf` aus der Datentabelle), Lager „Ausbau 11 von 14: +250 Plätze“, „Ganz ausgebaut (14 von 14)“.
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, `ZAHLEN.md`, Archiv.

**Geprüft:**
- `npm test`: 526 Prüfungen bestanden.
- Browser-Test (parallel, 25 Minuten): 1.466 Prüfungen bestanden (Durchspielen Handy 579, Tablet 571; 3D je 108; Einführung 100). Screenshots angesehen: Leiste nur mit Werkzeugen, grünem „🏭 Gebäude“ und ✕ rechts (Tablet, Handy, schmales Handy); Laden-Lager „Ausbau 11 von 14: +250 Plätze (2.000 → 2.250)“ mit „Vergrößern · 30.000“.

### v0.61.1 – Entwurf Level 20 „Der Zauberturm“, Techbaum des Magiers, größeres Lager, Leiste ohne „Zuletzt gebaut“ (29.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.61.0 und Level 19 festhalten (Chat 34, mit Bild seiner Fabrik) und den Entwurf für Level 20 schreiben.

**Fragen, die wir uns gestellt haben:**
- Was wird noch nicht weiterverarbeitet? → aus den Tabellen: Räderuhr, Kamillenkissen, Lebens- und Manatrank, Astrolabium, Messtisch, Lupe, Heilertasche, Schatztruhe, Laterne; Uhrwerke gehen in Räder- und Sternenuhr.
- Welche Plätze sind frei? → Schreibstube und Instrumentenbau je 1 (2 Eingänge), sonst nur Maschinen mit 1 Eingang – daher zwei neue Maschinen.
- Wie wird das Lager größer? → 4 Ausbauten × 250 Plätze bis 3.000 für 30.000 bis 60.000 Gold.
- Wie sieht der Techbaum aus? → 4 Elemente (Holz, Stein, Eisen, Pflanzen), je 3 Stufen Vorrat 4 / 5 / 6, mit Waren bezahlt; Zauberturm als Gebäude oder nur ein Fenster.

**Gemacht:**
- `PLAENE.md` (Entwurf mit 5 Fragen), `STAND.md`, `SPIEL.md` (Tobias' Fabrik), `ENTSCHEIDUNGEN.md`, Archiv. Versionsnummer 0.61.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 525 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.61.0 – Neues Baumenü: Werkzeuge, zuletzt gebaut, Katalog „🏭 Gebäude“ (29.11.2026)

**Vorgenommen:**
- Das Baumenü nach Möglichkeit A (Tobias, Chat 33: „weil man kann mit verschieben ja bestimmte stätten einfach nachbauen ohne ins menu zu gucken“; Chat 34: „Ich glaube das neue Baumenu ist das wichtigste, weil wir damit viel mehr maschinen und Kombinationen zum produzieren einfügen können“; nach der Skizze: „danach los legen“).

**Fragen, die wir uns gestellt haben:**
- Woher kommen die „3 zuletzt gebauten“? → gemerkt auf dem Gerät (Einstellungen `recentBuilds`, wie der zuletzt offene Reiter), neues Spielstand-Format nicht nötig. Fehlen welche (neues Spiel, Tobias' Fabrik beim ersten Öffnen), füllen die zuletzt gesetzten Gebäude der Fabrik (höchste Nummer) und die zuletzt freigeschalteten auf; nur freigeschaltete, Lagerhaus und Portal stehen ohnehin links.
- Passt das aufs Handy? → Tablet und Handy (844) 3, schmales Handy (740) 2 zuletzt gebaute; lange Namen („Instrumentenbau“, „Holzfällerlager“) werden in den Knöpfen kleiner geschrieben (`fitNames`). Das Schild „Zuletzt gebaut“ ragt oben aus der Leiste wie früher die Reiter – die Karte lässt sich so weit schieben, dass nichts verdeckt bleibt.
- Was zeigt eine Kachel? → Name, Baukosten bzw. „🔒 Level …“ und kleine Bilder dessen, was das Gebäude herstellt – bis zum aktuellen Level, bei gesperrten bis zu ihrem eigenen Level (keine Vorschau auf spätere Einstellungen).
- Was passiert beim Antippen eines gesperrten oder zu teuren Gebäudes im Katalog? → Der Katalog geht zu, die Meldung erscheint wie bisher über der Leiste (die Meldungen liegen unter den Fenstern).
- Bleibt die Grenze von 4 Gebäuden je Reiter? → Nein, der Katalog fasst beliebig viele; die Grenze von 4 Einstellungen je Maschine bleibt.

**Gemacht:**
- `src/ui/buildbar.js`: Leiste mit `#build-recent` und `#build-catalog`, Katalog im großen Fenster (`openCatalog`, Bereiche, Kacheln), reine Hilfen `recentBuildTypes`, `rememberBuild`, `buildingProducts`; `panels.showModal(build, { className })` für das breite Fenster; `controller.js` meldet neu gebaute Gebäude (`onBuilt`), `main.js` merkt sie; `index.html` (Leiste ohne Reiter), `style.css` (Schild, grüner Knopf, Katalog, Handy, schmales Handy; alte Reiter-Regeln entfernt).
- Tests: `bauleiste.test.js` (zuletzt gebaut, merken, „stellt her“ statt „höchstens 4 je Reiter“); Browser-Test: `tapBuild` nimmt die Leiste oder den Katalog (`openCatalog`, `catalogTiles`, `tabOf` in `helpers.cjs`), `fabrik.cjs` (Leiste, Katalog mit Bereichen, „stellt her“, Bereich gemerkt, Level 9/11/12 im Bereich „Werkstatt“, schmales Handy Level 1 und 19), `spiel3d.cjs` (Aussehen von Leiste und Katalog).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `GEBAEUDE.md`, `AUSBLICK.md`, `TECHNIK.md`, `CLAUDE.md`, Archiv.

**Geprüft:**
- `npm test`: 525 Prüfungen bestanden.
- Browser-Test (parallel, 24,6 Minuten): 1.464 Prüfungen bestanden (Durchspielen Handy 578, Tablet 570; 3D je 108; Einführung 100). Screenshots angesehen: Leiste mit Schild „Zuletzt gebaut“ und grünem „🏭 Gebäude“ auf Tablet, Handy und schmalem Handy (dort 2 Gebäude, lange Namen kleiner); Katalog mit Bereichen, gesperrten Kacheln („🔒 Level …“) und „stellt her“; alles passt aufs Bild.

### v0.60.4 – Techbaum des Magiers mit Waren, Skizze Baumenü (29.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten festhalten (Chat 34) und ihm das neue Baumenü zeigen, bevor es programmiert wird.

**Fragen, die wir uns gestellt haben:**
- Was sind die „Slots“? → der Vorrat der Rohstoff-Gebäude, in Stufen 3 → 4 → 5 → 6.
- Womit bezahlt man den Magier? → mit Waren (Fokus auf Produkte).
- Wie zeigt man das Baumenü ohne Programmieren? → Skizze im echten Spiel: Playwright-Skript im Scratchpad baut Leiste und Katalog nur fürs Bild nach (Tablet, Handy); am Spiel ändert sich nichts.

**Gemacht:**
- `PLAENE.md`, `ENTSCHEIDUNGEN.md` (3 Zeilen), `AUSBLICK.md`, `STAND.md`, Archiv. Versionsnummer 0.60.4, Spiel unverändert.

**Geprüft:**
- `npm test`: 523 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.60.3 – Tobias' Antworten zur Recherche Alchemy Factory (29.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die Vorschläge aus v0.60.2 festhalten (Chat 34) und seine Frage beantworten, ob das Baumenü das Wichtigste ist.

**Fragen, die wir uns gestellt haben:**
- Was gilt jetzt? → keine Stockwerke, Katapulte, Schienen; Aufträge am Anfang klein; ab Level 20 Techbaum des Magiers; Tagesauftrag ja; kein Wunschzettel, kein Großhandel; zuerst das Baumenü.
- Was ist mit „5 Slots statt 3“ gemeint? → Claudes Lesart: der Vorrat der Rohstoff-Gebäude (heute 3) oder die Fächer im Lagerhaus – Rückfrage an Tobias.

**Gemacht:**
- `PLAENE.md` (Antworten), `ENTSCHEIDUNGEN.md` (7 Zeilen), `AUSBLICK.md`, `STAND.md`, Archiv. Versionsnummer 0.60.3, Spiel unverändert.

**Geprüft:**
- `npm test`: 523 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.60.2 – Recherche Alchemy Factory (29.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch (Chat 34): kurz zusammenfassen, was für Level 20 vorbereitet und was als Nächstes geplant ist; Alchemy Factory gründlich ansehen (Story, Techbaum, Geld, Missionen, Spielweise), um die Nische als Handy-Spiel zu besetzen – Mechaniken übernehmen, nicht kopieren.

**Fragen, die wir uns gestellt haben:**
- Gibt es Alchemy Factory fürs Handy? → nein, nur PC (Steam) und Cloud; die Handy-Fabrikspiele sind abstrakt, ohne Mittelalter, Laden und Geschichte.
- Wie gut ist die Quellenlage? → Die Seiten selbst sind aus der Arbeitsumgebung gesperrt; die Websuche fasst Fan-Wikis, Guides und Steam zusammen, Zahlen schwanken je Spielversion.
- Was passt zu uns? → 6 Vorschläge, 5 Dinge lieber nicht fürs Handy (siehe `PLAENE.md`).

**Gemacht:**
- `PLAENE.md` (Recherche, Vergleich, Vorschläge, Fragen), `STAND.md` (Status, nächster Schritt, Arbeitsschritt), Archiv. Versionsnummer 0.60.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 523 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.60.1 – Zwischenfazit aus technischer Sicht (29.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch (Chat 34): ein erstes Zwischenfazit aus technischer Sicht – wo wir stehen und welche großen Meilensteine erreicht sind. Tobias spielt gerade Level 18.

**Fragen, die wir uns gestellt haben:**
- Was haben wir gebaut? → gezählt: 135 Versionen in 33 Chats, etwa 19.800 Zeilen Spielcode und 14.400 Zeilen Prüfcode, 19 Level, 22 Gebäude, 69 Waren, 45 Rezepte, Spielstand-Format 21.
- Welche Meilensteine? → 9, von Fundament und Weiterlaufen der Fabrik über Datentabellen, Spielstand, 3D und Leistung bis zu einem Spiel und schnellerem Prüfen (siehe `PLAENE.md`).
- Wo wird es eng? → Bauleiste und Maschinen-Einstellungen voll (beides schon geplant), Belastungstest noch auf der Fläche von Level 13, einige große Dateien, Dauer des Browser-Tests; für später kein Server und kein Start ohne Internet.

**Gemacht:**
- `PLAENE.md` (Zwischenfazit), `STAND.md` (Status, Tobias' Fabrik, Arbeitsschritt), `SPIEL.md` (Tobias' Fabrik), Archiv. Versionsnummer 0.60.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 523 Prüfungen bestanden (nur Doku und Versionsnummer geändert).

### v0.60.0 – Level 19 „Die Landvermessung“: Instrumentenbau, sechs neue Produkte (27.11.2026)

**Vorgenommen:**
- Level 19 nach der 2. Fassung des Entwurfs umsetzen (Tobias, Chat 33: „Die neuen Produkte passen“, „Aufträge passen auch“) – der Anfang von „alles mit allem mischen“.

**Fragen, die wir uns gestellt haben:**
- Ein neuer Bewohner (Lehrling Emil) oder ein bekannter? → Tobias: „Personen können ja mehrmals in der Geschichte auftauchen, dann wird die Geschichte auch schlanker“ – deshalb Uhrmacher Kaspar.
- Passt der Instrumentenbau noch in die heutige Bauleiste? → Ja, als 4. Gebäude im Reiter „Werkstatt“; damit sind alle 5 Reiter voll – das nächste neue Gebäude kommt mit dem neuen Baumenü.
- Welche alten Prüfungen hängen an der Werkstatt mit 3 Gebäuden? → Zwei Stellen im Durchspiel-Test („die letzten 3 Gebäude“) – vor dem langen Lauf angepasst; dazu setzt der Test Feinschmiede und Schlosserei auf eine freie Fläche, weil sie beim Durchspielen sonst nicht gebaut werden.

**Gemacht:**
- Daten: Instrumentenbau (Level 19, Reiter „Werkstatt“, 2 Eingänge, Baukosten 1 Zirkel + 2 Linsen = 950 Gold) mit Astrolabium (1 Sternenuhr + 1 Fernrohr, 90 s, 2.087), Messtisch (1 Reißbrett + 1 Fernrohr, 90 s, 2.450), Lupe (1 Linse + 5 Eisenstangen, 30 s, 317); Kräuterstube: Heilertasche (1 Heilpäckchen + 2 Mörser, 30 s, 708); Schlosserei: Schatztruhe (1 Kastenschloss + 5 Verstärkte Holzplatten, 60 s, 2.851); Feinschmiede: Laterne (5 Eisenbleche + 5 Glas, 20 s, 216). Level 19 mit Geschichte, fünf Aufträgen (Kaspar, Anton, Ulrich, Agnes, Marta; 33.501 Gold), Aufstieg 25.000, Laden wie Level 18.
- Aussehen: sechs Warenbilder (Astrolabium, Messtisch, Lupe, Heilertasche, Schatztruhe, Laterne) und sechs 3D-Formen fürs Band; 3D-Haus des Instrumentenbaus (Steinhaus mit Spitzdach und runden Fenstern, Armillarsphäre aus drei Messingringen, die sich beim Arbeiten dreht, Messtisch mit Fernrohr und leuchtender Linse).
- Tests: neue Datei `landvermessung.test.js` (11 Prüfungen: Daten, Werte, die drei Arten neuer Produkte, Freischalten, Zeiten, eine Straße aus Zwischenprodukten bis ins Laden-Lager, Testpaket, Spielstand); angepasst: höchstes Level 19, Erfahrung je Level, Reiter „Werkstatt“ (4), Rezeptlisten von Kräuterstube, Schlosserei und Feinschmiede, „höchstens 4 Einstellungen“ (jetzt 8 Maschinen voll), 55 Waren. Browser-Test: Durchspielen bis Level 19 (Aufstieg, Brief, Instrumentenbau aus der Bauleiste bauen und umstellen, alle drei Instrument-Einstellungen, die 4. Einstellung der drei alten Maschinen mit „nichts ragt heraus“), in 3D das neue Haus mit drehender Armillarsphäre.
- Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `AUSBLICK.md`, `BEDIENUNG.md`, `ZAHLEN.md` neu geschrieben; Archiv.

**Geprüft:**
- `npm test`: 523 Prüfungen bestanden.
- Browser-Test (parallel, 27 Minuten): 1.446 Prüfungen bestanden (Durchspielen Handy 570, Tablet 562; 3D je 107; Einführung 100). Screenshots angesehen: Instrumentenbau mit goldener Armillarsphäre und Messtisch, alle sechs neuen Waren auf dem Band, Warenbilder im Auftrag und unter „Umstellen auf“ (Kräuterstube, Schlosserei, Feinschmiede mit 4 Einstellungen passen ins Fenster, auch auf dem Handy).

### v0.59.2 – Entwurf Level 19, 2. Fassung, und Entwurf Baumenü (27.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zur 1. Fassung festhalten (Chat 33: Abwechslung vor Gold, alles mit allem mischen, neue Stätten aus Zwischenprodukten, Baumenü anders gestalten) und den Entwurf danach überarbeiten.

**Fragen, die wir uns gestellt haben:**
- Wie viele neue Produkte passen in Level 19, ohne die Regeln zu brechen (höchstens 4 Einstellungen, höchstens 2 Eingänge, jedes Produkt logisch)? → Sechs: drei im neuen Instrumentenbau, je eins als letzte Einstellung von Kräuterstube, Schlosserei und Feinschmiede. Danach sind fast alle Maschinen mit 2 Eingängen voll – Level 20 braucht neue Maschinen.
- Welche Produkte zwingen zu neuen Stätten? → Laterne (Eisenbleche + Glas) und Lupe (Linse + Eisenstangen): ihre Zutaten werden in den bestehenden Straßen schon verbraucht. Rechenwerkzeug: 12,3 Eisenerz, Engpass die Schmelzhütte.
- Wie bekommt das Baumenü Platz für mehr Bereiche und Gebäude? → Drei Möglichkeiten, Empfehlung: Werkzeuge und zuletzt gebaute Gebäude in der Leiste, alle Gebäude in einem Katalog-Fenster.

**Gemacht:**
- `PLAENE.md`: 2. Fassung Level 19 und Entwurf Baumenü (die 1. Fassung bleibt darunter stehen, als überholt markiert); `STAND.md`, `AUSBLICK.md` (neue Leitlinie ab Level 19), `ENTSCHEIDUNGEN.md`, `GESPRAECHE.md`. Versionsnummer 0.59.2. Spiel unverändert.

**Geprüft:**
- `npm test`: 512 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.59.1 – Entwurf Level 19 „Die Landvermessung“ (27.11.2026, nur Doku)

**Vorgenommen:**
- Den Entwurf für Level 19 schreiben und dabei Tobias' Fragen beantworten (Chat 33): Gleichgewicht laut Rechenwerkzeug, Zahl der Straßen und wie sie wachsen können, welche Endprodukte es gibt, welche neuen Produkte aus den vorhandenen Waren entstehen können.

**Fragen, die wir uns gestellt haben:**
- Welche Waren werden nirgends weiterverarbeitet? → Mit einem kleinen Auswertungs-Skript über die Datentabellen: Räderuhr, Kastenschloss, Sternenuhr, Reißbrett, Fernrohr, Kamillenkissen, Heilpäckchen, Lebenstrank, Manatrank; der Mörser nur als Baustoff der Kräutermühle.
- Wo ist noch Platz? → 13 freie Einstellungen in alten Maschinen (Sägewerk 2, Schmiede 1, Feinschmiede 1, Schlosserei 1, Webstube 3, Kräuterstube 1, Schreibstube 1, Kräutermühle 3); voll sind Zimmerei, Steinmetz, Uhrmacherei, Apotheke und Zauberkessel. In den Reitern ist nur noch ein Gebäude-Platz frei (Werkstatt).
- Was verlängert die Straßen am meisten? → Messtisch (Reißbrett + Fernrohr): 7 Stufen, 13 Maschinenarten aus drei Bereichen; Astrolabium (Sternenuhr + Fernrohr): 6 Stufen, 12 Maschinenarten. Beide sind je Stunde besser als das Fernrohr (11.200 bzw. 11.131 statt 10.144 Gold/h).

**Gemacht:**
- Entwurf v0.60.0 in `PLAENE.md` (mit Varianten A–C, Aufträgen, Rechenwerkzeug-Zahlen, Ideen für Level 20+ und 4 Fragen); `STAND.md`, `AUSBLICK.md`, `GESPRAECHE.md`. Versionsnummer 0.59.1. Spiel unverändert.

**Geprüft:**
- `npm test`: 512 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.59.0 – Level 18 „Die Zauberei“: Farn, Lebenstrank, Manatrank (27.11.2026)

**Vorgenommen:**
- Level 18 nach dem Entwurf aus v0.58.1 umsetzen (Tobias, Chat 33: „Farn können wir gerne als 5. Pflanze einführen, damit wir auch bei den Pflanzen genug Varität reinbringen können. 2. Gerne A. 3. Ja, können wir auch gerne so machen.“) – der Abschluss des Tränke-Kapitels.

**Fragen, die wir uns gestellt haben:**
- Der Farn blüht nicht – was zeigt das Beet, wenn er reif ist? → Gefiederte grüne Wedel, die schräg nach außen stehen; in der Mitte ein junger Wedel mit eingerollter, hellgrüner Spitze. In der Datentabelle steht dieses Hellgrün als `flower`, damit die Prüfung „reif: die Blüte ist zu sehen“ für alle Pflanzen gilt.
- Passt die Erntebank mit 5 Pflanzen-Knöpfen noch aufs Handy (Frage aus dem Entwurf)? → Der Browser-Test prüft das Infofenster von Beet (5 Samen) und Erntebank (5 Knöpfe) auf Tablet und Handy („nichts ragt heraus“).
- Neues Spielstand-Format? → Nein: neue Waren, Rezepte und eine neue Saat brauchen keins, Format bleibt 21.

**Gemacht:**
- Daten: Farnsporen (Händler ab Level 18, 1.000), Farn (wächst im Beet in 30 Minuten), Farnwedel (Erntebank: 1 Farn → 50, je 24 Gold), Lebenstrank (Zauberkessel: 1 Heiltrank + 5 Farnwedel, Feuer 5 Holzkohle, 90 s, 876) und Manatrank (1 Traumtrank + 2 Kristallsand, 90 s, 841); der Kessel hat 4 Einstellungen und ist voll. Level 18 mit Geschichte, vier Aufträgen (Ambrosius 100 Farnwedel, Agnes 8 Lebenstränke, Ambrosius 8 Manatränke, Hildes Fest: je 5 Lebens- und Manatränke + 5 Fernrohre; 27.891 Gold), Aufstieg 22.500, Laden wie Level 17.
- Aussehen: Warenbild und Samentüte des Farns (drei gefiederte Wedel und ein eingerollter junger Wedel), Farnwedel (ein Wedel mit braunem Stiel), Lebens- und Manatrank als Fläschchen in Grün und Blau; in 3D eine eigene Wuchsform in 4 Stufen (`plantForms.js`) und Formen auf dem Band (`itemForms.js`).
- Tests: neue Datei `zauberei.test.js` (13 Prüfungen: Daten, Preise, Freischalten, Kette Sporen → Beet → Erntebank → 50 Farnwedel, Kessel auf beide Tränke mit Feuer, Straße bis ins Laden-Lager, Testpaket, Spielstand); angepasst: höchstes Level 18, Erfahrung je Level, Pflanzen und Samen (5), Erntebank, Kessel, „höchstens 4 Einstellungen“ (jetzt auch der Kessel voll), 49 Waren. Browser-Test: Durchspielen bis Level 18 (Aufstieg, Brief, Beet mit 5 Samen, Farn säen und ernten, Erntebank mit Farn-Knopf, Kessel mit 4 Einstellungen per Touch auf Lebenstrank, beide Tränke brauen), in 3D fünf Beete in allen Stufen und die Erntebank mit fünf Knöpfen.
- Meldung nach dem Ernten ohne „sie“: „Farn geerntet und ins Laden-Lager gelegt. Jetzt das Beet neu säen.“ (vorher „… geerntet – sie liegt im Laden-Lager“ – das passte nur zu den weiblichen Pflanzen; auf einem Screenshot aufgefallen).
- Doku: `STAND.md` (die Level-13-Zitate aus Tobias' Fabrik nach `STAND-LANGFASSUNG.md`, damit die Datei kurz bleibt), `SPIEL.md`, `TECHNIK.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `AUSBLICK.md`, `BEDIENUNG.md`, `ZAHLEN.md` neu geschrieben; Archiv.

**Geprüft:**
- `npm test`: 512 Prüfungen bestanden.
- Browser-Test (parallel, 24 Minuten): 1.388 Prüfungen bestanden (Durchspielen Handy 542, Tablet 534; 3D je 106; Einführung 100). Screenshots angesehen: Farn im Beet deutlich anders als die vier blühenden Kräuter, Farnwedel-Bild im Auftrag, Zauberkessel mit Traum-, Heil- und Manatrank zum Umstellen, Erntebank mit fünf Knöpfen (der Farn allein in der letzten Reihe, über die ganze Breite). Nach der Textkorrektur das Durchspielen auf dem Handy wiederholt: 542 bestanden, die neue Meldung im Screenshot geprüft.

### v0.58.1 – Entwurf Level 18 „Die Zauberei“ (26.11.2026, nur Doku)

**Vorgenommen:**
- Den Entwurf für Level 18 schreiben, den Abschluss des Tränke-Kapitels (Tobias, Chat 32).

**Fragen, die wir uns gestellt haben:**
- Wie viel Farn und Kristallsand gehören in die Tränke? → Mit dem Rechenwerkzeug an einer Kopie der Daten drei Varianten gerechnet: 5 Farnwedel und 2 Kristallsand (Empfehlung) machen Lebens- und Manatrank etwa gleich wertvoll (876 und 841 Gold, 8.760 und 8.410 Gold/h); mit 3 Kristallsand wäre der Manatrank teurer als der Lebenstrank, mit 10 Farnwedeln würde der Farn zum Engpass.
- Samen für den Farn? → Farne haben Sporen – „Farnsporen“ beim Händler für 1.000 Gold (die Reihe der Samen 320 → 500 → 660 → 830).
- Was ist mit Tobias' Regel „höchstens 4 Einstellungen“? → Der Kessel hat danach 4 und ist voll; das Anknüpfen an die alten Straßen ab Level 19 braucht deshalb neue Maschinen.

**Gemacht:**
- Entwurf v0.59.0 in `PLAENE.md`; `STAND.md`, `AUSBLICK.md`, `GESPRAECHE.md`. Versionsnummer 0.58.1. Spiel unverändert.

**Geprüft:**
- `npm test`: 499 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.58.0 – Level 17 „Die Sternwarte“: Linse, Fernrohr, Kristallsand (26.11.2026)

**Vorgenommen:**
- Den Entwurf v0.58.0 umsetzen (Tobias, Chat 32: „Neue einstellung passen“, „Linse lieber aus 10 Glas. Die Aufträge passen alle so.“) und seine Regel „höchstens 4 Einstellungen je Maschine“ mit einem Test absichern.

**Fragen, die wir uns gestellt haben:**
- Passt die Linse aus 10 Glas zu den Regeln? → Ein alter Test verlangte bei Grundmaschinen (Sägewerk, Steinmetz, Schmiede) immer 5 → 1. Die Linse ist jetzt die einzige Ausnahme (Tobias' Wahl), der Test nennt sie.
- Welche Maschinen sind mit 4 Einstellungen voll? → Zimmerei, Apotheke, Steinmetz und Uhrmacherei; der neue Test schlägt an, sobald eine Maschine eine 5. bekäme.
- Wie sehen die Waren aus? → Linse: runde, flache Glasscheibe mit Glanz, steht schräg auf dem Band; Kristallsand: Häufchen heller Körner mit blauen Kristallen und Funkeln; Fernrohr: Eisenrohr, vorn breiter, Messingringe, Linse vorn.
- Ändert sich das Spielstand-Format? → Nein (bleibt 21).

**Gemacht:**
- Daten: `items.js` (Linse 144, Kristallsand 72, Fernrohr 634), `recipes.js` (Linsen, Kristallsand, Fernrohre, ab Level 17), `buildings.js` (Steinmetz und Uhrmacherei mit je 4 Einstellungen), `levels.js` (Level 17), `shop.js` (Laden auf Level 17).
- Darstellung: `itemArt.js` (Warenbilder „lens“, „crystals“, „telescope“), `itemForms.js` (3D-Formen).
- Tests: neu `sternwarte.test.js` (10 Tests: höchstens 4 Einstellungen, Daten, Aufträge, Aufstieg, Steinmetz schleift und mahlt, eine Straße Glas → Linsen → Fernrohre → Laden-Lager, Spielstand); angepasst `sim` (Linse 10 → 1), `uhrmacherei`, `kraeutermuehle`, `levels`, `quests`, `save`, `waren3d`; Browser: `fabrik.cjs` bis Level 17 (Aufstieg, einen Steinmetz setzen, Steinmetz und Uhrmacherei per Touch umstellen – 4 Einstellungen passen ins Infofenster –, Kristallsand mahlen; drei Theken-Prüfungen vertragen einen Kunden im selben Augenblick), `spiel3d.cjs` (46 Waren auf dem Band).
- Doku: `SPIEL.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `ZAHLEN.md`, `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.58.0.

**Geprüft:**
- `npm test`: 499 Tests bestanden (10 neue in `sternwarte.test.js`).
- Browser-Test parallel, alle Teile bestanden: 3D Tablet und Handy je 106 (46 Waren auf dem Band, Bild angesehen), Einführung 100; Durchspielen bis Level 17 nach zwei Korrekturen im Test (siehe unten) Tablet 517, Handy 525 (Steinmetz und Uhrmacherei per Touch umgestellt, 4 Einstellungen passen ins Infofenster, Kristallsand gemahlen). Zusammen 1.354 Prüfungen.
- Im ersten Lauf gefunden und im Test behoben: (1) Beim Durchspielen gibt es keinen Steinmetz – der Test setzt jetzt einen auf freie Fläche; (2) „Menge öffnet mit der aktuellen Anzahl“ schwankte unter paralleler Last (ein Kunde kaufte im selben Augenblick) – wie beim Auffüllen in v0.56.2 verträgt die Prüfung das jetzt, ebenso „genau 8 Holzblöcke“ und „„Alle“ füllt auf 20“. Am Spiel lag keins davon.

### v0.57.2 – Tobias' Antworten zu Level 17, Grundsätze für danach (26.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zum Entwurf Level 17 festhalten (Chat 32, mit einem Bild seiner Fabrik auf Level 16): angenommen mit Linse aus 10 Glas; dazu drei Grundsätze für danach.

**Fragen, die wir uns gestellt haben:**
- Was heißt „höchstens 4 Einstellungen je Maschine“ heute? → Zimmerei und Apotheke haben 4, mit Level 17 auch Steinmetz und Uhrmacherei – diese vier sind dann voll; neue Waren für sie brauchen eine neue Maschine.

**Gemacht:**
- `STAND.md` (Status, Tobias' Fabrik, offene Fragen 13 und 17, Arbeitsschritt), `AUSBLICK.md`, `PLAENE.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.57.2. Spiel unverändert.

**Geprüft:**
- `npm test`: 489 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.57.1 – Entwurf Level 17 „Die Sternwarte“ (26.11.2026, nur Doku)

**Vorgenommen:**
- Level 17 schon theoretisch aufschlüsseln, während Tobias Level 15 testet (Chat 32).

**Fragen, die wir uns gestellt haben:**
- Wie viel Glas gehört in eine Linse? → Mit dem Rechenwerkzeug an einer Kopie der Daten zwei Varianten gerechnet: Aus 5 Glas (72 Gold) brächte das Fernrohr nur 7.376 Gold/h je Straße – weniger als die Sternenuhr von Level 11. Aus 10 Glas (144 Gold) wird das Fernrohr (634 Gold) mit 10.144 Gold/h die beste Ware je Stunde – Empfehlung.
- Wer gibt die Aufträge? → Steinmetzin Berta (Level 2) und Uhrmacher Kaspar (bisher nur in der Geschichte von Level 11) kommen zurück, dazu Baumeister Anton und Magier Ambrosius, der den Kristallsand für Level 18 sammelt.

**Gemacht:**
- Entwurf v0.58.0 in `PLAENE.md`; `STAND.md`, `AUSBLICK.md`, `GESPRAECHE.md`. Versionsnummer 0.57.1. Spiel unverändert.

**Geprüft:**
- `npm test`: 489 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.57.0 – Level 16 „Die Kräutermühle“: Heilpuder und Heiltrank (26.11.2026)

**Vorgenommen:**
- Den Entwurf v0.57.0 umsetzen (Tobias, Chat 32: „Ja, das passt alles so“).

**Fragen, die wir uns gestellt haben:**
- Passen die Baukosten 10 Mörser + 5 Räderwerke (970 Gold) zu den Regeln? → Nein, knapp: Kein Gebäude kostet mehr als 960 Gold an Waren (`GEBAEUDE.md`, ein Test prüft das). Deshalb 10 Mörser + **4** Räderwerke (862 Gold) – die 10 Mörser, um die es ging, bleiben. Der Test „Testpaket auf Level 6: alle Gebäude baubar“ prüft jetzt nur Gebäude aus frühen Waren (Mörser gibt es erst ab Level 14).
- Wie sieht die Mühle aus? → Kleines Steinhaus mit Spitzdach, davor ein Kollergang: In einer runden Steinwanne mit goldenem Heilpuder läuft ein aufrecht stehender Mahlstein an einem Holzarm im Kreis (dreht sich nur beim Mahlen), daneben ein Korb mit Ringelblüten, Staub beim Mahlen. Das Wasserrad hat schon das Sägewerk.
- Wie sieht der Heilpuder aus? → Leinensäckchen, oben offen mit goldgelbem Pulver, rotes Band, davor ein Häufchen (Warenbild „powder“ und eigene 3D-Form). Der Heiltrank hat die Form des Traumtranks in Rot.
- Ändert sich das Spielstand-Format? → Nein (bleibt 21): neue Waren, ein neues Gebäude und eine neue Einstellung brauchen keine Umwandlung.

**Gemacht:**
- Daten: `items.js` (Heilpuder 72, Heiltrank 600), `recipes.js` (Heilpuder, Heiltrank mit `fuel: 5`, ab Level 16), `buildings.js` (Kräutermühle im Reiter Stein, Kessel mit Heiltrank), `levels.js` (Level 16), `shop.js` (Laden auf Level 16).
- Darstellung: `itemArt.js` (Warenbild „powder“, Heiltrank über „potion“), `itemForms.js` (Heilpuder, Heiltrank), `kenney3d.js` (Haus der Kräutermühle mit Kollergang).
- Tests: neu `kraeutermuehle.test.js` (10 Tests: Daten, Aufträge, Aufstieg, Mühle mahlt, Kessel auf Heiltrank, eine Straße bis ins Laden-Lager, Spielstand); angepasst `bauleiste`, `levels`, `magier`, `market`, `quests`, `save`, `waren3d`; Browser: `fabrik.cjs` bis Level 16 (Aufstieg, Mühle aus der Bauleiste bauen, mahlen, Kessel per Touch auf Heiltrank umstellen, brauen), `spiel3d.cjs` (Haus der Mühle, 43 Waren auf dem Band).
- Doku: `SPIEL.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `ZAHLEN.md`, `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.57.0.

**Geprüft:**
- `npm test`: 489 Tests bestanden (10 neue in `kraeutermuehle.test.js`).
- Browser-Test parallel (3 gleichzeitig), alle Teile beim ersten Lauf bestanden: **22,3 Minuten, 1.322 Prüfungen** – Durchspielen Tablet 501 (21,4 min) und Handy 509 (11,1 min) bis Level 16 (Aufstieg, Kräutermühle aus der Bauleiste gebaut für 10 Mörser + 4 Räderwerke, Heilpuder nach 15 s, Kessel per Touch auf Heiltrank, Heiltrank nach 60 s, Infofenster passen), 3D Tablet und Handy je 106 (Haus der Mühle: Mahlstein läuft, Staub; 43 Waren auf dem Band), Einführung 100. Screenshots angesehen (Mühle in 3D, Infofenster von Mühle und Kessel auf dem Handy).

### v0.56.2 – Browser-Test parallel (26.11.2026)

**Vorgenommen:**
- Vorschlag A aus v0.56.1 (Tobias, Chat 32: „Ja, das passt alles so. Lass uns A machen deine Empfehlung“): die Teile des Browser-Tests gleichzeitig laufen lassen, damit eine Version schneller live geht. Am Spiel ändert sich nichts.

**Fragen, die wir uns gestellt haben:**
- Wie aufteilen? → 5 Teile: Durchspielen auf dem Handy (mit Hochformat und schmalem Handy), Durchspielen auf dem Tablet, 3D auf dem Tablet, 3D auf dem Handy, Einführung; höchstens so viele gleichzeitig wie Prozessorkerne (hier 4), die längsten zuerst.
- Hält der Test die Last aus? → Eine Prüfung nicht: Beim Auffüllen einer Theke kaufte ein Kunde genau zwischen dem Merken der Verkäufe und dem Antippen (vorher nur selten). Die Prüfung erlaubt das jetzt (höchstens 20 auf der Theke, mit den Verkäufen mindestens 20).
- B (Fehler sofort melden) und D (gezielter prüfen) hat Tobias nicht gewählt; Fehler erscheinen trotzdem sofort mit dem Namen des Teils, weil der Starter jede Zeile liest.

**Gemacht:**
- Neu `tests/browser/parallel.cjs` (Starter, Protokolle je Teil, Dauer je Teil, Zusammenfassung); `smoke.cjs` mit `DEVICE=tablet-quer|handy-quer`; `package.json`: `test:browser` parallel, `test:browser:nacheinander` wie früher; `fabrik.cjs` (Theke auffüllen).
- Doku: `CLAUDE.md` (Prüfen parallel und im Hintergrund, vorher alle betroffenen Prüfstellen suchen), `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.56.2.

**Geprüft:**
- `npm test`: 479 Tests bestanden.
- Browser-Test parallel, erster Lauf: **21,6 Minuten** statt etwa 66 (Durchspielen Tablet 21,6, Handy 11,2, 3D Tablet 15,7, Handy 5,9, Einführung 7,3; 4 gleichzeitig), 1.291 Prüfungen bestanden, 1 fehlgeschlagen (Theke auffüllen, siehe oben – korrigiert). Das Durchspielen auf dem Handy danach allein wiederholt: 495 Prüfungen bestanden, 0 fehlgeschlagen. Das Tablet bremst (doppelte Auflösung, 3D wird ohne Grafikkarte gezeichnet).

### v0.56.1 – Entwurf Level 16 „Die Kräutermühle“ und „schneller live“ (26.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch festhalten (Chat 32): Level 16 schon theoretisch durchgehen, während er Level 15 testet, und überlegen, wie es schneller live geht.

**Fragen, die wir uns gestellt haben:**
- Wie viel Heilpuder gehört in den Heiltrank? → Mit dem Rechenwerkzeug an einer Kopie der Daten drei Varianten gerechnet: 2 Heilpuder (600 Gold, 6.000 Gold/h je Straße) ist die Empfehlung; 3 Heilpuder (686 Gold) brächte wegen der Ringelblume weniger je Stunde als der Traumtrank, 1 Heilpuder aus 10 Blüten wäre ein Verhältnis 1 : 1.
- Wo ging bei v0.56.0 die Zeit hin? → Browser-Test etwa 66 Minuten nacheinander (Durchspielen 34, 3D 25, Einführung 7) bei 4 Prozessorkernen; feste Wartezeiten nur gut 1 Minute je Gerät; dazu etwa 50 Minuten für einen zweiten Lauf (8 übersehene Prüfstellen, ein abgebrochener Lauf).

**Gemacht:**
- Entwurf v0.57.0 (Level 16) und v0.56.2 (Browser-Test parallel) in `PLAENE.md`; `STAND.md`, `GESPRAECHE.md`. Versionsnummer 0.56.1. Spiel unverändert.

**Geprüft:**
- `npm test`: 479 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.56.0 – Aufstieg mit „1 von 4“: Aufträge statt Erfahrung (26.11.2026)

**Vorgenommen:**
- Den Fehler aus v0.55.1 beheben, wie Tobias es vorgeschlagen hat (Chat 32): „Statt Erfahrung könnten wir auch einfach 1 von 4 sagen. Das macht es evtl. einfacher.“ – „Ansonsten setz gerne alles um“. „Strecke leeren kann so bleiben.“

**Fragen, die wir uns gestellt haben:**
- Fehlerkorrektur (v0.55.2) oder neuer Schritt? → v0.56.0: Es ändert sich eine Spielregel und was man sieht, nicht nur ein Fehler.
- Was heißt „statt Erfahrung“? → Claudes Lesart: Der Aufstieg zählt die abgegebenen Aufträge, und die Erfahrung ist im Spiel nicht mehr zu sehen (Belohnung, Bestätigung, Meldung, Test-Knopf nur noch mit Gold). Im Hintergrund zählt sie weiter (`xpTotal`), für die späteren Verbesserungen mit Erfahrung.
- Braucht Tobias' Spielstand eine Umwandlung? → Nein: Er hat auf Level 14 alle 4 Aufträge abgegeben (`quest.index` 4) und kann sofort aufsteigen. Das Spielstand-Format bleibt 21; `quest.xp` zählt nur noch mit, übrige Erfahrung wandert beim Aufstieg nicht mehr ins nächste Level.

**Gemacht:**
- Regeln: `quests.js` (`questsDone`, `allQuestsDone`; `xpNeeded` heißt jetzt `xpOfLevel` – die Erfahrung, die alle Aufträge eines Levels zusammen geben; `levelXp` entfällt), `levels.js` (`levelUpBlocker` meldet `'quests'` statt `'xp'`, `hasEnoughXp` entfällt, Aufstieg ohne übrige Erfahrung), Kommentare in `data/levels.js`.
- Oberfläche: `ui/levels.js` (Leiste „Aufträge für Level 15 · 1 von 4“, Hinweise „Noch 1 Auftrag …“, „Alle Aufträge erledigt! …“, Belohnung nur Gold, Test-Knopf „zählt als abgegeben“, Text im Reiter „Ort & Level“), `hud.js` (kleine Leiste im Knopf zeigt die Aufträge), `main.js` (Meldung unten nur mit Gold; für den Browser-Test `questCount` statt `xpNeeded`), `style.css` (Kommentar). `tools/zahlen.mjs` nutzt `xpOfLevel` (`ZAHLEN.md` unverändert).
- Tests: `quests.test.js` (Aufstieg erst nach allen Aufträgen; Tobias' Fall: Level 14 mit 3.829 Erfahrung steigt auf, auch nach dem Laden; viel Erfahrung ersetzt keinen Auftrag); alle Tests, die zum Aufsteigen Erfahrung setzten, setzen jetzt die Aufträge als abgegeben; Browser-Tests `fabrik.cjs` (Leiste „0 von 3“ … „3 von 3“, „0 von 4“ auf jedem neuen Level, Belohnung ohne Erfahrung) und `spiel3d.cjs`.
- Doku: `SPIEL.md`, `LEVEL.md`, `STAND.md` (offene Fragen 6 und 7), Archiv. Versionsnummer 0.56.0.

**Geprüft:**
- `npm test`: 479 Tests bestanden (3 neue, 1 ersetzt).
- Browser-Test, alle Teile bestanden: Durchspielen 982 Prüfungen (Tablet und Handy bis Level 15; Leiste „0 von 3“ … „3 von 3“, auf jedem neuen Level „0 von 4“, Belohnung ohne Erfahrung), 3D-Ansicht 210, Einführung 100. Der erste Lauf fand 8 vergessene Prüfungen, die nach allen Aufträgen noch die volle Erfahrung („816 / 816“ …) erwarteten – auf „4 von 4“ umgestellt. Screenshots des Level-Fensters angesehen (Tablet und Handy).

### v0.55.1 – Tobias' Rückmeldung zu v0.55.0: Aufstieg auf Level 15 blockiert (26.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung nach dem Update festhalten (Chat 32, mit Bild): Er kann nicht auf Level 15 aufsteigen, obwohl alle Aufträge von Level 14 erledigt sind; das Laden-Lager ist übervoll, weil er Strecken von Hand geleert hat; die dunklen Fenster bleiben vorerst.

**Fragen, die wir uns gestellt haben:**
- Warum fehlen 147 Erfahrung? → Die Erfahrung, die ein Level braucht, steht nirgends fest, sondern wird jedes Mal aus dem heutigen Wert der Auftragswaren berechnet (`xpNeeded` in `quests.js`). v0.55.0 hat den Mörser von 29 auf 43 Gold verteuert (5 statt 3 Holzstäbe). Auf Level 14 verlangen Klara (15 Mörser) und Grete (20 Mörser + 10 Räderwerke) zusammen 35 Mörser; ihre Erfahrung stieg von 131 auf 194 und von 498 auf 582. Tobias hatte beide vor dem Update zum alten Wert abgegeben – die Grenze stieg von 3.829 auf 3.976, genau 147 (mit den Datentabellen nachgerechnet). Neue Spiele betrifft das nicht.
- Warum hat es kein Test gefunden? → Der Browser-Test spielt jedes Level mit den heutigen Preisen durch; einen Spielstand, der Aufträge vor einer Preisänderung abgegeben hat, gab es nicht. In v0.55.0 war nur nachgerechnet, dass Level 14 jetzt 3.976 statt 3.829 Erfahrung gibt.
- Ist das übervolle Laden-Lager ein Fehler? → Nein: „Strecke leeren“ bringt die Waren immer ins Laden-Lager, auch wenn es voll ist (wie Abreißen und Ausräumen, offene Frage 7) – sonst ließe sich ein Stau bei vollem Lager nicht auflösen. Die roten Lichter kommen daher, dass Tobias die Fabrik bewusst angehalten hat.

**Gemacht:**
- Entwurf v0.55.2 (Fehlerkorrektur) in `PLAENE.md`; `STAND.md` (Status, Tobias' Fabrik, offene Frage 7, Frage 18 erledigt, Arbeitsschritt), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.55.1. Spiel unverändert.

**Geprüft:**
- `npm test`: 477 Tests bestanden (nur Doku und Versionsnummer geändert).

### v0.55.0 – Level 15 „Der alte Magier“: Zauberkessel mit Feuerfach, Traumtrank, mehr Fläche (25.11.2026)

**Vorgenommen:**
- Den Entwurf v0.55.0 mit Tobias' Änderungen umsetzen (Chat 31: „Passt so für mich“; Traumtrank aus „1 Trinktur und 5 Blüten“; Mörser „auf 5 Stäbe umstellen“; „10.000 Gold ist super“; „Die ganze Welt sollte auch aufs Tablet passen“).

**Fragen, die wir uns gestellt haben:**
- Wie passt das Feuer in die Werkstatt-Regeln? → Das Rezept nennt, wie viel Holzkohle ein Durchgang verbrennt (`fuel: 5`), das Gebäude sein Feuerfach (`production.fuel: { item: 'holzkohle', capacity: 100 }`); `prod.fuel` zählt die Holzkohle (Spielstand-Format 21). Ein Durchgang beginnt nur mit Zutaten **und** Feuer, die Holzkohle verbrennt beim Anfangen. So bleibt es bei 2 Eingängen (Tobias' Regel).
- Was sieht man, wenn das Feuer aus ist? → gelbes Licht „Feuer aus – Holzkohle nachlegen (2 / 100)“ (vor fehlenden Zutaten, weil man es von Hand tun muss), das Schild zeigt „?“ mit der Holzkohle, das Infofenster einen Kasten „🔥 Feuer“ mit Füllbalken, der Knopf „🔥 Auffüllen“ wird grün; im Bericht „Willkommen zurück“ „🔥 Feuer aus: 1× Zauberkessel“.
- Was passiert beim Abreißen? → Die Holzkohle kommt zurück ins Laden-Lager, auch die eines angefangenen Tranks (wie dessen Zutaten).
- Wie weit muss man für 54 × 46 herauszoomen? → Gemessen: auf dem Tablet (1280 × 800) etwa 97 – Grenze jetzt das 1,85-Fache der längeren Weltseite, höchstens 100 (vorher 1,35 und 70); der Nebel beginnt etwas weiter weg. Auf dem Handy passt die Welt fast (1 Pixel fehlt).
- Was ändert der Mörser aus 5 Holzstäben? → Wert 43 statt 29; die Aufträge auf Level 14 geben 3.976 statt 3.829 Erfahrung und 13.251 statt 12.761 Gold. Mörser, die schon da sind, bleiben; eine Zimmerei auf „Mörser“ wartet nun auf 5 Holzstäbe.

**Gemacht:**
- Daten: `items.js` (Traumtrank, Mörser 43), `recipes.js` (Traumtrank mit `fuel`, Mörser 5 Holzstäbe), `buildings.js` (Zauberkessel im Reiter Stein), `levels.js` (Level 15), `shop.js` (Laden auf Level 15), `land.js` (Level 15: 4. Streifen für 10.000).
- Regeln: `production.js` (Feuerfach: `fuelSlot`, `hasFuel`, `fuelRoom`, `refuel`; Brauen nur mit Feuer; Status; Schild; Abreißen), `save.js` (Format 21), `offline.js` (`fireOut`).
- Oberfläche: `buildingInfo.js` (Kasten „🔥 Feuer“), `controller.js` (Knopf „🔥 Auffüllen“), `offline.js` (Zeile „Feuer aus“), `itemArt.js` (Warenbild „potion“).
- 3D: `kenney3d.js` (Haus des Zauberkessels: sechseckiger Turm, Steinherd, Eisenkessel, Holzkohle; Feuer und Trank leuchten beim Brauen, Dampf), `itemForms.js` (Traumtrank), `camera3d.js` (weiter herauszoomen), `scene3d.js` (Nebel).
- Tests: neu `magier.test.js` (13 Tests: Daten, Aufträge, Aufstieg mit Fläche, Feuerfach, Brauen, Bänder, Abreißen, Spielstand, Willkommen zurück); angepasst `levels`, `quests`, `save`, `spital`, `tinktur`, `bauleiste`, `einfuehrung`, `waren3d`. Browser: `fabrik.cjs` bis Level 15 (Aufstieg, Welt 54 × 46 im Bild, Kessel bauen, Feuer auffüllen, brauen), `spiel3d.cjs` (Haus des Kessels, 41 Waren auf dem Band).
- Doku: `SPIEL.md`, `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`, `ZAHLEN.md`, `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.55.0.

**Geprüft:**
- `npm test`: 477 Tests bestanden (13 neue in `magier.test.js`).
- Browser-Test, alle Teile bestanden: Durchspielen 982 Prüfungen (Tablet und Handy bis Level 15 – Aufstieg, ganze Welt 54 × 46 auf dem Tablet im Bild, auf dem Handy fast; Kessel bauen, Feuer auffüllen, brauen), 3D-Ansicht 210 (Haus des Kessels, 41 Waren auf dem Band, herausgezoomt 825 Zeichenaufrufe je Bild – unter 1.000), Einführung 100. Unterwegs im Test selbst behoben: Theken-Auffüllen und Zeit seit dem Sichern hingen an echter Zeit, die Vorschau des Kessels stand auf dem Handy außerhalb des Grundstücks (der Test zieht sie jetzt wie ein Spieler auf freie Fläche). Screenshots angesehen; danach Glut und Trank ohne Feuer dunkler (kalter und brauender Kessel im Vergleichsbild deutlich verschieden).

### v0.54.2 – Tobias' Antworten zum Entwurf Level 15 (25.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zum Entwurf v0.55.0 festhalten (Chat 31, mit Bildern seiner Fabrik): angenommen, mit 5 Kamillenblüten im Traumtrank und 5 Holzstäben im Mörser; Zauber fürs Gold festhalten.

**Fragen, die wir uns gestellt haben:**
- Was ändern 5 Blüten und 5 Stäbe? → Traumtrank 547 statt 499 Gold, Mörser 43 statt 29 Gold; Aufträge Level 14 13.251 statt 12.761 Gold, Level 15 16.066 Gold (×1,2); Aufstieg 15.000 bleibt (113 %).
- Was zeigen die Bilder? → Level 14, 36.904 Gold, 1 von 10 Lager-Ausbauten; Laden-Lager übervoll und viele rote Lichter (blockiert); dunkle Fenster (vermutlich Dunkelmodus des Browsers).

**Gemacht:**
- `PLAENE.md` (Antworten und neue Zahlen unter dem Entwurf v0.55.0), `AUSBLICK.md` (Level 15, Zauber des Magiers), `STAND.md`, `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.54.2. Das Spiel ist unverändert.

**Geprüft:**
- `npm test` (Versionsnummer, Import-Map, Größe der Doku).

### v0.54.1 – Entwurf Level 15 „Der alte Magier“ (25.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.54.0 festhalten (Herauszoomen „bisher okay“, mit Level 15 wieder prüfen) und, wie vereinbart, Level 15 zuerst als Entwurf mit Zahlen vorlegen („deswegen können wir gerne mit level 15 anfangen“).

**Fragen, die wir uns gestellt haben:**
- Wie viel Holzkohle frisst das Feuer? → 5 je Trank, das Feuerfach fasst 100 (20 Tränke); ein Ofen macht 400 Holzkohle pro Stunde, genug für etwa 80 Tränke.
- Wie viele Kamillenblüten im Traumtrank? → 3: Mit 5 wäre die Kamille ein noch stärkerer Engpass, und eine Straße brächte weniger als die Tinktur.
- Reichen die neuen Ausgaben fürs Gold? → Level 15 bringt 55.000 Gold neue Ausgaben (Fläche, Aufstieg); ob mehr nötig ist, hängt von Tobias' Stand ab – Idee „Zauber des Magiers“ als eigener Schritt.

**Gemacht:**
- `PLAENE.md`: „Entwurf v0.55.0 – Level 15 …“ mit Zahlen aus dem Rechenwerkzeug (an einer Kopie der Daten gerechnet, das Feuer als dritte Zutat). `STAND.md` (Version, nächster Schritt, offene Frage 16, letzte 3 Arbeitsschritte), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.54.1. Das Spiel ist unverändert.

**Geprüft:**
- `npm test` (Versionsnummer, Import-Map, Größe der Doku).

### v0.54.0 – Ein Spiel: die 2D-Welt ist entfernt (25.11.2026)

**Vorgenommen:**
- Die 2D-Welt löschen (Tobias, Chat 31: „weil ich sie gar nicht mehr spiele und das 3D game, das eigentliche Game geworden ist“; kein Andenken nötig; nach v0.53.0: „Du kannst gerne mit dem nächsten Schritt anfangen“).

**Fragen, die wir uns gestellt haben:**
- Wo liegt der Spielstand? → Weiter auf dem Platz des früheren 3D-Tests (`erstesspiel-spielstand-3d-test`, jetzt `GAME_SLOT`) – so bleibt Tobias' Fabrik ohne Umwandlung; Spielstand-Format bleibt 20.
- Was wird aus dem alten 2D-Spielstand? → Er bleibt unberührt unter `erstesspiel-spielstand` liegen und wird nicht mehr geladen. Ginge man auf eine ältere Version zurück, wäre die 2D-Fabrik wieder da.
- Was passiert mit alten Links (`?ansicht=2d`)? → Sie öffnen einfach das Spiel.
- Braucht die 3D-Steuerung noch etwas aus `src/view2d/`? → Nein: Sie fragt die 3D-Kamera (`tileAt`, `panScreen`); `view2d/renderer.js` und `view2d/camera.js` sind gelöscht, ebenso `tests/camera.test.js` und die 2D-Kamera-Prüfungen in `bauleiste.test.js` und `karte.test.js`.
- Wie bleibt geprüft, was nur der 2D-Browser-Test prüfte (Bauleiste, Bauen, Bänder, Fläche, Bereiche, Speichern, Laden, Theken, Aufträge und Aufstiege bis Level 14, Hochformat, schmales Handy)? → Der Test heißt jetzt `fabrik.cjs` und läuft im 3D-Spiel. `tapTile` und `touchDragTiles` (helpers.cjs) tippen über die 3D-Kamera; liegt ein Feld unter einer Leiste, dem Infofenster oder außerhalb, holen sie es erst in die Mitte (`tilesFree`, `showTiles`, `centerOn`). Die 2D-Kamera-Prüfungen sind in 3D nachgebaut (Zoomen = Abstand, Verschieben = Blickpunkt, unterste Reihe über der Bauleiste, rechter Rand neben dem Infofenster). Der Durchspiel-Test läuft in einfacher Pixeldichte – ohne Grafikkarte rechnet der Browser jedes 3D-Bild selbst, in doppelter Auflösung schaffte er etwa 7 Prüfungen pro Minute. Wo der Test von echter Zeit abhing und in 3D länger dauert, legt er nun selbst fest, was er braucht (Holzfällerlager vor dem Testmodus auffüllen, Beet vor den 2 Stunden frisch gesät).
- Was fand der Test in 3D? → Nach dem Aufstieg auf Level 10 (Welt wächst) zoomte die Kamera nur so weit heraus, wie es die alte Welt erlaubte (sie erfuhr die neue Größe erst beim nächsten Bild) – behoben: erst die neue Weltgröße, dann herauszoomen. Und: Die größte Welt (46 × 38) passt in 3D auch ganz herausgezoomt nicht ganz aufs Tablet (oben fehlt ein schmaler Rand; Grenze das 1,35-Fache der Weltgröße) – das ist eine Spielentscheidung, deshalb nicht geändert, sondern offene Frage an Tobias. Geprüft wird stattdessen, wozu das Herauszoomen nach dem Aufstieg da ist: Alle Schilder „＋ Fläche“ sind im Bild.

**Gemacht:**
- `main.js`: immer 3D (`useSaveSlot(GAME_SLOT)`), ohne 2D-Zweige; nach dem Aufstieg mit mehr Fläche erst `setBounds`, dann `fitRect`; `hud.js`: kein Menüpunkt „🗺️ Zur echten Fabrik (2D)“; `controller.js`: nur noch 3D-Kamera; `index.html`: Dreh-Knöpfe immer sichtbar, Hinweis „zoomen und drehen“, ohne `menu-3d`; `style.css`: ohne `.view-3d`; `storage.js`: `GAME_SLOT`; Kommentare ohne „3D-Test“. `src/view2d/` gelöscht, Import-Map neu (62 Dateien).
- Tests: `dreid.test.js` (ein Spiel, alter Spielstand unberührt, kein Wechsel), `belastungstest.test.js`; Browser: `spiel2d.cjs` → `fabrik.cjs` (in 3D), `spiel3d.cjs` (alter 2D-Spielstand unberührt, Menü ohne 2D, `?ansicht=2d` öffnet das Spiel), `einfuehrung.cjs` (ohne 2D-Teil), `smoke.cjs` (`ONLY=fabrik | 3d | einfuehrung`).
- Doku: `CLAUDE.md` (Technische Regeln ohne `src/view2d/`), `README.md`, `SPIEL.md` (Abschnitt 2 „Ein Spiel in 3D“), `BEDIENUNG.md` (Kamera, Schild über jedem Gebäude), `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.54.0.

**Geprüft:**
- `npm test`: 464 Tests bestanden (12 Tests der 2D-Kamera entfallen).
- Browser-Test, alle Teile bestanden: Durchspielen (`fabrik.cjs`) 950 Prüfungen – Tablet und Handy je 471 wie vorher in 2D, Hochformat, schmales Handy; 3D-Ansicht 208; Einführung 100. Unterwegs gefunden und behoben: die Kamera nach dem Aufstieg auf Level 10 (siehe oben); im Test selbst zu kleine Felder auf dem Handy (die Hilfe zoomt jetzt heran), echte Zeit (Holzfällerlager, Beet, Band) und das Speichern beim Verlassen der Seite. Screenshots angesehen: Menü ohne 2D und mit „Version 0.54.0“, nach dem Aufstieg auf Level 10 alle vier Schilder im Bild, Fabrik auf Level 14 nah und weit.

### v0.53.0 – Feinschliff: Theke in der Einführung, Leiste oben (25.11.2026)

**Vorgenommen:**
- Den Feinschliff aus dem Entwurf umsetzen (Tobias, Chat 31: „Für die Einführung reicht es, wenn bei diesem Schritt einfach 5 sekunden herunterlaufen“; „Dann können oben gerne die Buttons weg, die du vorgeschlagen hast“).

**Fragen, die wir uns gestellt haben:**
- Genau 5 Sekunden oder „frühestens nach 5“? → Genau 5 (Tobias: „es 5 sekunden dauert bis der Block verkauft wird“): Der Kunden-Takt der Theke wird beim Hinlegen auf 5 gesetzt, auch wenn er fast um oder noch lang war.
- Wann gilt das? → Nur in der Einführung eines neuen Spiels (nicht beim Ansehen) und nur bis zum ersten Verkauf; nur beim Hinlegen auf eine leere Theke (Nachlegen verzögert nichts); auch wer vorauseilt und schon vor Schritt 6 etwas hinlegt. Danach kommen die Kunden in ihrem Takt.
- Wie sieht man es? → Hilde: „Der nächste Kunde kommt in 4 s …“ (zählt in ihrem Fenster herunter, „{sekunden}“ in der Datentabelle), auf der Theke „🧑 Nächster Kunde in etwa 4 s“; beim Verkauf „+1“ oben, dann „Dein erstes Gold! …“.
- Wohin mit Version und Vollbild? → Ins Menü ☰: „⛶ Vollbild“ (bzw. „⛶ Vollbild beenden“) nach „🔊 Audio“, ganz unten klein „Version 0.53.0“. Damit das Menü im Testmodus auch auf niedrigen Handys passt, lässt es sich wischen, wenn es nicht ganz aufs Bild passt.

**Gemacht:**
- `core/data/tutorial.js`: `TUTORIAL_FIRST_CUSTOMER_SECONDS = 5`, Hildes Satz mit „{sekunden}“. `core/tutorial.js`: `tutorialFirstCustomer` (5 oder null), `nextStockedCustomerIn` (Sekunden bis zum nächsten Kunden einer bestückten Theke). `core/market.js`: `fillCounter` setzt beim Hinlegen auf eine leere Theke den Takt. `ui/tutorial.js`: Hildes Text zählt in jedem Bild mit.
- `index.html`, `ui/hud.js`, `style.css`: „Vollbild“ und die Versionsnummer aus der Leiste ins Menü, Bilder/s nur im Testmodus und im Belastungstest (`main.js`), Menü mit Höchsthöhe und Wischen.
- Tests: `einfuehrung.test.js` (genau 5 s bei Takt 0,3 und 14, Nachlegen ändert nichts, nach dem ersten Verkauf normal, ohne Einführung und beim Ansehen nichts, Abräumen und neu hinlegen wieder 5 s); Browser: Einführung (Hilde und Theke zählen herunter, nach 2 s noch kein Verkauf, dann Schritt 7), 3D-Test (oben nur Gold, Laden-Level, ☰; Vollbild und Version im Menü), 2D (Version im Menü).
- Doku: `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, `STAND.md`, Archiv. Versionsnummer 0.53.0. Spielstand-Format bleibt 20.

**Geprüft:**
- `npm test`: 476 Tests bestanden (2 neue zur Theke).
- Browser-Test (Tablet 1280 × 800, Handy 844 × 390, Hochformat, schmales Handy): 1.262 Prüfungen bestanden. Screenshots angesehen: Leiste oben nur Gold, Laden-Level, ☰; Menü mit „⛶ Vollbild“ und „Version 0.53.0“ passt auch auf dem Handy im Testmodus; Hilde und die Theke zählen herunter („Der nächste Kunde kommt in 1 s …“). Danach „5 s“ mit festem Leerzeichen, damit das „s“ nicht allein in die nächste Zeile rutscht – Einführung noch einmal geprüft.

### v0.52.2 – Antworten zur Beratung, Entwurf v0.53.0 und v0.54.0 (25.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten aus der Beratung festhalten (Chat 31): Weg 1 – zurück zu Logik und Leveln mit dem Feinschliff vorneweg; Theke in der Einführung mit 5 Sekunden; die Anzeigen oben kommen weg; Überlegung, die 2D-Welt ganz zu löschen. Seine 3D-Fabrik steht auf Level 14, alle Aufträge erledigt.

**Fragen, die wir uns gestellt haben:**
- Braucht es neben A (5 Sekunden) noch B (erst zeigen, dann „Weiter ›“)? → Claude empfiehlt jetzt: nein – das Herunterzählen zeigt den Verkauf, Hilde beginnt danach mit „Dein erstes Gold!“. Frage an Tobias.
- 2D-Welt löschen? → Claude: ja, in einer eigenen Version; Tobias' 3D-Fabrik bleibt unverändert, seine 2D-Fabrik bleibt unsichtbar im Browser liegen; was der Browser-Test nur in 2D prüft, zieht ins 3D-Spiel um.

**Gemacht:**
- `PLAENE.md`: „Entwurf v0.53.0 und v0.54.0 …“ mit 3 Fragen; die Beratung darunter als beantwortet markiert. `STAND.md`, `SPIEL.md` (Tobias' Level), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.52.2. Das Spiel ist unverändert.

**Geprüft:**
- `npm test` (Versionsnummer, Import-Map, Größe der Doku).

### v0.52.1 – Tobias' Test von v0.52.0, Durchsicht und Beratung vorbereitet (25.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.52.0 festhalten und seine Bitte erfüllen: „Schau bitte einmal alles durch und lege deine gedanken und antworten in die Doku“ – für eine Beratung im neuen Chat (Design und Grafik oder Logik und Level).

**Fragen, die wir uns gestellt haben:**
- Welcher Schritt war „zu schnell“? → Schritt 6 (Theke): erledigt beim ersten Kauf; der Kunden-Takt jeder Theke (Level 1: 15 Sekunden) läuft auch bei leerer Theke, also kommt der erste Kunde nach 0–15 Sekunden – bei Tobias nach 1. Vorschlag A + B in `PLAENE.md`.
- Was ist noch offen? → Durchsicht von Design (D1–D8), Level (L1–L5) und Aufräumen (A1–A2) mit Aufwand, zwei Wege, Empfehlung, Vorschlag für v1.0, 5 Fragen.

**Gemacht:**
- `PLAENE.md`: „Vorbereitung für den nächsten Chat: Beratung …“. `STAND.md` (Version, Phase, Fahrplan M4, nächster Schritt, letzte 3 Arbeitsschritte), `GESPRAECHE.md`, `ENTSCHEIDUNGEN.md`. Versionsnummer 0.52.1. Das Spiel ist unverändert.

**Geprüft:**
- `npm test` (Versionsnummer, Import-Map, Größe der Doku).

### v0.52.0 – Einführung mit Bürgermeisterin Hilde (24.11.2026)

**Vorgenommen:**
- Den zweiten Teil des Entwurfs aus Chat 29 umsetzen (Tobias, Chat 30: „Bringe dich auf den aktuellen stand und beginne mit v52“): Hildes Einführung in 8 Schritten, jeder überspringbar, ganz beendbar, Erledigen springt weiter.

**Fragen, die wir uns gestellt haben:**
- Woher weiß Hilde, dass ein Schritt erledigt ist? → Handgriffe meldet die Oberfläche als Ereignis („einlegen:holzfaeller“, „verschieben:versandportal“, „laden:lager“, „kaufen:holzstamm“, „level“); was die Fabrik tut, prüft die Logik am Spielstand (ein Portal hat etwas geliefert, ein Kunde hat gekauft). Ereignisse werden gemerkt – wer vorauseilt, wird nicht aufgehalten.
- Was passiert beim Ansehen in Tobias' Fabrik? → Lieferungen und Verkäufe laufen dort ständig; sie zählen beim Ansehen nicht (sonst wären Schritt 4 und 6 sofort vorbei). Ob es ein Ansehen ist, merkt das Spiel daran, dass schon etwas geliefert oder verkauft wurde.
- Worauf zeigt der Pfeil, wenn gerade etwas anderes offen ist? → Je Schritt mehrere Hinweise mit Bedingung („Infofenster des Holzfällerlagers offen“, „Laden mit Reiter Theken“, „Bauleiste offen“ …), der erste passende gilt – alles in der Datentabelle. Ein Browser-Lauf fand dabei: Nach „✓ Fertig“ beim Band ist man in der Bauleiste – Hilde zeigt dann auf ✕.
- Wo steht das Fenster? → In der Ecke, die Ziel und Pfeil nie verdeckt und die Gebäude des Schritts, die Vorschau beim Verschieben und andere Bedienelemente möglichst frei lässt; es gleitet nur weiter, wenn das Ziel darunter rutscht.
- Das Portal direkt an den Ausgang? → Geht (Gebäude geben direkt weiter), dann käme Schritt 4 ohne Band aus. Hilde rät deshalb, 2–3 Felder Platz fürs Band zu lassen; Schritt 4 ist trotzdem erledigt, sobald etwas ankommt.

**Gemacht:**
- Neu: `core/data/tutorial.js` (die Schritte als Daten), `core/tutorial.js` (Stand, Ereignisse, Überspringen, Beenden, von vorn), `ui/tutorial.js` (Fenster, Pfeil als SVG, Ring, Wegklappen), Briefe `tutorialWelcomeLetter` und `tutorialEndLetter` in `ui/letters.js`.
- Spielstand-Format 20 (`state.tutorial`; neue Spiele mit, alte Spielstände ohne, Belastungstest ohne).
- `ui/letter.js`: eigener Knopftext (`okLabel`) und `onRead`. `ui/controller.js`, `ui/shop.js`: `onEvent` (eingelegt, verschoben – auch als Bereich –, Laden-Reiter, gekauft – auch über das Infofenster); Ziele für den Pfeil (`data-item`, `data-buy`, `data-counter-action`). `ui/levels.js`: „🎓 Einführung ansehen“ im Reiter „Ort & Level“. `main.js`: `buildingRect` (2D und 3D), `tutorial.frame()` in jedem Bild, `tutorial.check()` alle 0,4 s, Start nach dem Ladebildschirm. `style.css` (Block v0.52.0; Rückfragen liegen jetzt über Hildes Fenster).
- Tests: neu `tests/einfuehrung.test.js`; Browser: neu `tests/browser/einfuehrung.cjs`, `skipTutorial` in `waitForGame` (beendet die Einführung in allen übrigen Tests), `ONLY=einfuehrung`.
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md` (gekürzt, damit sie unter der Grenze bleibt), Archiv. Versionsnummer 0.52.0.

**Geprüft:**
- `npm test`: 474 von 474 bestanden (neu: `einfuehrung.test.js` mit 8 Prüfungen).
- Browser-Test (Tablet und Handy): 2D 950, 3D mit Einführung 306 – zusammen 1.256 von 1.256 bestanden. Unterwegs gefunden und behoben: Nach „✓ Fertig“ beim Band zeigt Hilde auf ✕ der Bauleiste (der Test erwartete den Laden-Knopf); auf dem Handy lag „➕ 1 einlegen“ unterhalb des sichtbaren Teils des Infofensters – Hilde schiebt das Ziel jetzt ins Bild und zeigt nur auf sichtbare Knöpfe; beim Band-Ziehen zeigen Pfeil und Ring jetzt auf das Feld vor dem orangen Ausgang statt aufs ganze Haus; zwei Stellen im 2D-Test erwarteten noch Format 19.
- Bildschirmfotos angesehen: Begrüßungsbrief, jeder Schritt auf Tablet und Handy (Fenster verdeckt das Ziel nicht), weggeklappte Hilde am Rand, Abschlussbrief, Rückfrage „Einführung beenden?“, 2D mit Ring ums Holzfällerlager; Start und Aufstieg in 3D ohne Einführung unverändert.

### v0.51.0 – Neuigkeiten als Schriftrolle, keine Erinnerungen mehr (24.11.2026)

**Vorgenommen:**
- Den ersten Teil des Entwurfs umsetzen (Tobias: „Ja, mir gefallen beide Musterbilder gut. Schlicht und einfach.“) und die Erinnerungen entfernen („Die würde ich sogar ganz entfernen, weil man in der Regel weiß, ob und wann diese Sachen fertig sind.“).

**Fragen, die wir uns gestellt haben:**
- Wie rollt sie sich auf? → Das Pergament ist ein Raster mit einer Zeile, deren Höhe von 0fr auf 1fr wächst (0,55 s); der untere Stab sitzt darunter und wandert mit. Zum Schließen umgekehrt (0,45 s), dann der nächste Brief.
- Was bleibt unten? → Nur Rückmeldungen auf das eigene Tippen. „Spielstand geladen“ bleibt kurz; „Die Theken fassen jetzt …“ ist eine Neuigkeit und kommt als Rolle.
- Passt sie aufs Handy? → Der erste Browser-Lauf zeigte: Auf dem Handy (390 hoch) lag „✓ Gelesen“ unter dem Text und war erst nach dem Schieben zu sehen. Jetzt steht der Knopf immer unten in der Rolle, nur der Text darüber lässt sich schieben; das Pergament hat auf dem Handy einen schmaleren Rand.
- Über oder unter den Fenstern? → Darüber (z-index 70): Der Aufstieg passiert im Level-Fenster, die Rolle liegt darauf. Unter dem Ladebildschirm (80) – Neuigkeiten beim Öffnen kommen ohnehin erst danach.

**Gemacht:**
- Neu: `ui/letter.js` (Schriftrolle), `ui/letters.js` (Briefe: Aufstieg, Neuigkeiten, beschädigter Spielstand, Geschenk des Händlers), Kenneys `panel_brown_damaged.png` und `banner_classic_curtain.png` (doppelt groß).
- `main.js`: Aufstieg, Start-Meldungen und Pleiteschutz als Schriftrolle; Erinnerungen „Auftrag bereit“, „Genug Erfahrung und Gold“, „Beet reif“ entfernt. `style.css` (Block v0.51.0).
- Tests: neu `tests/schriftrolle.test.js`. Browser-Test: `readLetter`; jeder Aufstieg im 2D-Test liest die Rolle (Level 2 genau: Hilde, Geschenk, erster Auftrag, bleibt offen, passt auf den Bildschirm, „✓ Gelesen“ rollt sie zu; Level 10–14: Inhalte statt der alten Meldungen); „Beet reif“ erscheint nicht mehr; 3D: Aufstieg auf Level 2 mit Rolle und Bildschirmfoto.
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `LEVEL.md`, `TECHNIK.md`, Archiv. Versionsnummer 0.51.0.

**Geprüft:**
- `npm test`: 466 von 466 bestanden (neu: `schriftrolle.test.js`).
- Browser-Test (Tablet und Handy, 2D und 3D): 1.156 von 1.156 bestanden. Vorher fand er drei Dinge: einen Tippfehler im Test, eine zu strenge Prüfung (das Wort „reif“ steht auch in der Säen-Meldung – jetzt „Beet ist reif“) und auf dem Handy den versteckten Knopf „✓ Gelesen“ (behoben, siehe oben).
- Bildschirmfotos angesehen: Schriftrolle zum Aufstieg auf Level 2 im Level-Fenster (2D) und in 3D, Tablet und Handy, auch halb aufgerollt.

### v0.50.1 – Tobias' Test von v0.50.0, Entwurf Schriftrolle und Einführung (24.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.50.0 festhalten und die nächsten zwei Schritte vorschlagen: Neuigkeiten als Schriftrolle und die Einführung mit Hilde.

**Fragen, die wir uns gestellt haben:**
- Welche Meldungen gehen verloren? → Alle erscheinen unten als kurzer Streifen (1–9 Sekunden), auch Aufstieg, Neues nach einem Update und das Geschenk des Händlers. Vorschlag: diese als Schriftrolle ohne Zeit, kurze Rückmeldungen auf das eigene Tippen bleiben unten.
- Wie sieht eine Schriftrolle aus? → Kein fertiges Teil bei Kenney; Musterbild aus `panel_brown_damaged` (Pergament mit ausgefranstem Rand), `banner_classic_curtain` (rotes Band), Holzstäben und Wachssiegel.
- Reihenfolge? → Erst die Schriftrolle (v0.51.0), dann die Einführung (v0.52.0), die Hildes Briefe als Schriftrolle zeigt.

**Gemacht:**
- Entwurf und Musterbilder (A Schriftrolle, B Hildes Fenster) in `PLAENE.md`, `STAND.md`, Archiv. Versionsnummer 0.50.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 461 von 461 bestanden (nur Doku und Versionsnummer geändert).

### v0.50.0 – Ladebildschirm bei jedem Start und Name (24.11.2026)

**Vorgenommen:**
- Den ersten Teil des Entwurfs umsetzen (Tobias: „Ladebildschirm gefällt mir. Immerhin ist es auch Mobile-Game, deswegen sollte man quasi direkt starten können. Erster Start finde ich auch gut.“).

**Fragen, die wir uns gestellt haben:**
- Titel? → Tobias gefallen die Vorschläge noch nicht – Platzhalter „Factory“ (Arbeitstitel) nur auf dem Ladebildschirm; Browser-Reiter und App-Name bleiben, bis es einen Titel gibt.
- Wann erscheint der Ladebildschirm? → Er steht in `index.html`, ist also da, bevor die Programmdateien geladen sind. Der Balken zeigt die Modelle (bis 85 %), dann das Nachholen der verpassten Zeit; danach (beim ersten Start) „Wie heißt du?“, dann blendet er aus – mindestens 2 Sekunden seit dem Öffnen, ohne Antippen. Meldungen beim Start kommen erst danach, „Willkommen zurück“ liegt schon darunter bereit.
- Wo „Name ändern“? → Im Laden-Fenster (✏️ neben „Tobias' Laden“), weil das Menü auf dem Handy im Testmodus keinen neunten Eintrag mehr fasst.
- Spielstand? → Format 19 mit `playerName` (leer = noch nicht gefragt); alte Spielstände bekommen einen leeren Namen und fragen einmal. Das Gerät merkt sich den zuletzt eingegebenen Namen (`settings.lastName`) und schreibt ihn bei „Neues Spiel“ und in der echten Fabrik schon ins Feld.
- Titelbild? → Aufnahme aus dem Belastungstest (1920 × 1080, Schilder ausgeblendet, 193 KB JPEG), darüber ein leichter dunkler Verlauf, damit Schild und Kasten gut lesbar sind.

**Gemacht:**
- Neu: `core/player.js` (Name bereinigen, setzen), `ui/loading.js` (Ladebildschirm, Tipps), `ui/name.js` (Namensfeld, Fenster „✏️ Name ändern“), `assets/titel/ladebild.jpg`.
- Geändert: `index.html` (`#loading`), `style.css` (Block v0.50.0), `main.js` (`boot()`, `applyName`, Start-Meldungen nach dem Ladebildschirm, Nachholen auf dem Balken), `core/save.js` (Format 19), `core/state.js`, `data/levels.js` (Hilde: „Willkommen im Ort, {name}!“), `ui/levels.js`, `ui/shop.js` (Titel, ✏️), `ui/offline.js` („Willkommen zurück, Tobias!“), `ui/backup.js` (Dateiname und Vorschau), `ui/format.js` (`possessive`, `fillName`).
- Tests: neu `tests/spieler.test.js`; Tests, die auf Format 18 festgelegt waren, prüfen „mindestens 18“. Browser-Test: `waitForGame` wartet auf den Ladebildschirm und trägt beim ersten Start „Tester“ ein; 3D: Ladebildschirm, erster Start mit vorausgefülltem Namen, leerer Name geht nicht, ✏️ im Laden mit Enter, neu laden ohne Namensfrage, Belastungstest ohne Frage; 2D: „Willkommen zurück, Tester!“, Dateiname mit Namen, Format 19.
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv. Versionsnummer 0.50.0.

**Geprüft:**
- `npm test`: 461 von 461 bestanden (neu: `spieler.test.js`).
- Browser-Test (Tablet und Handy, 2D und 3D): 3D-Teil 202 von 202 bestanden; der 2D-Teil fand im ersten Lauf 3 Fehler in den Test-Erwartungen (2× „Tester' Laden“ statt richtig „Testers Laden“; „Danach hast du noch 3.000 Gold“, während ein Kunde gerade für 1 Gold kaufte – jetzt 3.0xx erlaubt), danach 944 von 944. Eine Prüfung des Ladebildschirms hing anfangs von der Zeit ab (der Test sah erst nach dem Laden der Seite hin) – jetzt gleich nach dem Seitenwechsel.
- Bildschirmfotos angesehen: Ladebildschirm mit Balken und Tipp, „Wie heißt du?“ (Tablet und Handy), „Annas Laden“ mit ✏️.

### v0.49.2 – Antworten zu Ladebildschirm, Name und Einführung, Entwurf v0.50.0/v0.51.0 (24.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die Fragen der Vorbereitung festhalten und den Entwurf für die nächsten zwei Schritte vorschlagen.

**Fragen, die wir uns gestellt haben:**
- Startbildschirm mit Knöpfen oder Ladebildschirm? → Ladebildschirm bei jedem Start wie bei Clash of Clans (Tobias), mit echtem Ladebalken (Modelle laden, Zeit nachholen) und wechselndem Tipp; nur beim ersten Mal danach „Wie heißt du?“.
- Fenster mit Seiten (A) oder geführte Einführung (B)? → Tobias: „wenn man gezeigt bekommt wie das Spiel funktioniert“ – Claudes Lesart B: Bürgermeisterin Hilde führt in 8 kurzen Schritten (einlegen, umplatzieren, Band bauen, Portal → Laden-Lager, Theke, Händler, erster Auftrag), jeder Schritt wartet aufs Tun.
- Welcher Titel? → Noch keiner, „irgendwas in richtung factory“ (Tobias); Claude schlägt „Flussfactory“, „Zunft-Factory“ und „Medieval Factory“ vor (per Websuche geprüft, „Factory Town“ gibt es schon).

**Gemacht:**
- Entwurf in `PLAENE.md`, `STAND.md`, Archiv. Versionsnummer 0.49.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 453 von 453 bestanden (nur Doku und Versionsnummer geändert).

### v0.49.1 – Oberfläche fertig, nächster Chat vorbereitet (24.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.49.0 festhalten („Ja, gefällt mir alles sehr gut“) und den nächsten Chat so vorbereiten, dass Claude auf „bring dich auf den aktuellen Stand“ direkt eine Richtung für Startbildschirm, Name und Spielregeln vorschlägt.

**Fragen, die wir uns gestellt haben:**
- Was braucht der nächste Chat? → In `PLAENE.md`: wie es heute ist (Start direkt in der Fabrik, kein Titel, kein Name, keine Erklärung; Spielstand-Format 18), Claudes Vorschlag (Startbildschirm, Name im Spielstand mit Format 19, Spielregeln als Fenster mit Seiten oder geführte Einführung, zwei Versionen) und erste Fragen.

**Gemacht:**
- `PLAENE.md`, `STAND.md`, Archiv. Versionsnummer 0.49.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 453 von 453 bestanden (nur Doku und Versionsnummer geändert).

### v0.49.0 – Bauleiste, Leisten, Knöpfe und Schilder im Kenney-Stil (24.11.2026)

**Vorgenommen:**
- Den zweiten Teil des Entwurfs umsetzen (Tobias: „Die Fenster sind gut, die Klänge noch ausbaufähig, aber lass uns gerne weitermachen, damit wir das Design abrunden können“).

**Fragen, die wir uns gestellt haben:**
- Wie werden die Leisten zu Holz? → Mit Kenneys Holzfarben in CSS statt mit einem Bild (ein Bild über die ganze Breite hätte sich verzerrt): dunkles Holz #7a512d, Holzrand #b47b41, Umriss #6d4b27 – oben die Leiste mit Rand unten, die Bauleiste mit Rand oben.
- Welche Knöpfe? → Alle auf den Leisten wie in den Fenstern (`button_brown`, grün, rot): Vollbild, ☰, Laden, Bauen, ⟲ ⟳ (mit 6 statt 5 Bildpunkten Rahmen), Gebäude, Werkzeuge, Werkzeugleiste; der offene Reiter `button_dark` mit heller Schrift; gesperrte Gebäude nur blass (ihr alter Hintergrund schimmerte in den runden Ecken durch).
- Passt alles auf das Handy? → Die Reiter hatten durch den 3 Bildpunkte dickeren Rahmen kaum noch Platz („Werkstatt“ bis an den Rand); ihr Innenabstand ist deshalb überall 3 Bildpunkte kleiner. Die Größen der Handy-Regeln bleiben, der neue Block setzt nur Farben und Rahmen. Auf dem Handy haben die nur 72 Bildpunkte breiten Werkzeug-Kacheln einen 3 statt 5 Bildpunkte dicken Rahmen – sonst passte „Verschieben“ nicht hinein (Browser-Test).
- Schilder „＋ Preis“? → In 3D (`drawLandSign` in `scene3d.js`) als Holzschild: dunkler Umriss, Holzrand, Pergament, dunkle Schrift; reicht das Gold nicht, blasser. Die 2D-Karte bleibt (hinten angestellt).

**Gemacht:**
- `style.css` (Block v0.49.0, Innenabstand der Reiter), `view3d/scene3d.js` (Schild).
- Browser-Test: Bauleiste und Leisten (offener Reiter dunkel, Holzknöpfe, ✕ rot, alle Reiter auf dem Bildschirm, `3d-11g-bauleiste`).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv; Tobias' Rückmeldung zu v0.48.0 schon vorab festgehalten. Versionsnummer 0.49.0.

**Geprüft:**
- `npm test`: 453 von 453 bestanden.
- Browser-Test (Tablet und Handy, 2D und 3D): 1.122 von 1.122 bestanden. Ein erster Lauf fand auf dem Handy „Verschieben“ zu breit für die Werkzeug-Kachel (behoben, dann neu gestartet). Eigenes Prüfskript: alle Reiter und Kacheln auf Tablet und Handy im Bild; auf dem sehr schmalen Handy (740) liegt die 4. Gebäude-Kachel wie schon in v0.48.0 hinter dem Rand und lässt sich wischen – geprüft werden dort wie bisher die Reiter.
- Bildschirmfotos angesehen: Bauleiste (Holz, Erde, Werkstatt), Werkzeugleiste, Leiste oben, Laden/Bauen, ⟲ ⟳, Schilder „＋ 170“ – Tablet, Handy, schmales Handy.

### v0.48.0 – Fenster, Menü und Klänge im Kenney-Stil (24.11.2026)

**Vorgenommen:**
- Den Entwurf v0.48.0 umsetzen (Tobias: „1. Ja, passt so. 2. Die Klänge sollen erstmal aus sein und du kannst die Klänge gerne aussuchen“).

**Fragen, die wir uns gestellt haben:**
- Welche Klänge? → Alle 50 Klänge von Kenneys UI Audio nach Länge, Lautstärke und Klangfarbe gemessen (`ffmpeg`): `click2` (0,06 s, die wärmste Klick-Datei) für Knöpfe, `switch20` (der tiefste, weichste Schalter) für Reiter. Als MP3 (1 und 3 KB) – Ogg spielen nicht alle iPhones.
- Wie klingen alle Knöpfe, ohne jede Stelle anzufassen? → `onPress` (`ui/press.js`) ruft vor jedem Antippen `pressSound` (`ui/sound.js`); Reiter (`.tab`, `.build-tab`) klingen anders. Web Audio, der Ton entsteht erst nach dem ersten Antippen (so verlangen es die Browser); die Dateien laden erst, wenn die Klänge an sind.
- Wo steht die Einstellung? → Im Browser des Geräts (`erstesspiel-audio`: an/aus, Lautstärke), nicht im Spielstand – das Format bleibt gleich. Unsinn oder nichts gespeichert = aus.
- Wie bekommt der gewählte Reiter dunkles Holz? → Das Paket hat keinen dunklen Knopf: `button_dark.png` ist `button_brown.png` nach Helligkeit dunkel umgefärbt; helle Schrift.
- Was ändert sich am Aussehen? → Nur `style.css` (ein Block hinter den Grundregeln): `.modal-box`, `.catchup-box`, `.menu` mit Rahmen B; Knöpfe, Zeilen (`item-row`, `level-row`, `goal-row` …) wie Holzschilder; Kästen (Theken, Aufträge, Lager vergrößern, nächstes Level) mit verziertem Rahmen; der Test-Knopf bleibt lila. Rückfragen 460 statt 400 breit. Auf niedrigen Bildschirmen (Handy) sind die Menüknöpfe flacher (31 statt 36), sonst passten die 8 Einträge im Testmodus nicht (410 statt höchstens 390, Browser-Test).

**Gemacht:**
- `ui/sound.js` und `ui/audio.js` (neu), `ui/press.js` (Klang beim Antippen), `ui/hud.js` und `index.html` (Menüeintrag „🔊 Audio“), `main.js` (Fenster öffnen), `style.css`, `assets/kenney-ui/ui-audio/` (2 Klänge, Lizenz), `assets/kenney-ui/ui-pack-adventure/button_dark.png`.
- Neuer Test `tests/audio.test.js` (beim Start aus, Einstellung prüfen, Dateien und Lizenz, Reiter klingen anders); Browser-Test: Laden mit Holzrahmen und dunklem Reiter, Menü „🔊 Audio“ aus → an, Lautstärke 30 % gemerkt, Fenster passt (`3d-11f-audio`).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv. Versionsnummer 0.48.0.

**Geprüft:**
- `npm test`: 453 von 453 bestanden.
- Browser-Test (Tablet und Handy, 2D und 3D): erster voller Lauf 1.119 von 1.120 – nur das Menü im Testmodus auf dem Handy war zu hoch (410 statt ≤ 390), behoben. Zweiter voller Lauf wurde von außen gestoppt (bis dahin 1.040 von 1.040: der ganze 2D-Teil und 3D auf dem Tablet); danach der 3D-Teil noch einmal: 176 von 176 bestanden (Menü im Testmodus auf dem Handy 348 ≤ 390, Audio aus → an → aus).
- Bildschirmfotos angesehen: Laden (Lager, Theken, Händler), Level-Fenster (Aufträge, Ort & Level), Menü, Audio, Rückfragen (Neues Spiel, Abreißen, Lager vergrößern), Lagerhaus befüllen, Menge wählen, Willkommen zurück, Sichern – Tablet und Handy.

### v0.47.1 – v0.47.0 läuft live, Entwurf Rest der Oberfläche mit Klängen (24.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung festhalten („Perfek, das hat funktioniert. Lass uns weitermachen“) und den nächsten Schritt planen.

**Fragen, die wir uns gestellt haben:**
- Was ist noch im alten Aussehen? → Große Fenster, Rückfragen, Menü, Bauleiste, Leiste oben, Knöpfe unten, ⟲ ⟳, Schilder „＋ Preis“ (Bildschirmfotos aus dem Browser-Test angesehen).
- Wie viel auf einmal? → Zwei Schritte: v0.48.0 Fenster, Menü und Klänge (Tobias wollte die Klänge zusammen mit dem Menü), v0.49.0 Bauleiste und Leisten.
- Wo wird die Audio-Einstellung gespeichert? → Im Browser des Geräts, nicht im Spielstand – das Spielstand-Format bleibt gleich.

**Gemacht:**
- Entwurf in `PLAENE.md`, `STAND.md`, Archiv. Versionsnummer 0.47.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 449 von 449 bestanden (nur Doku und Versionsnummer geändert).

### v0.47.0 – Probefenster: Kräuter klar unterscheidbar, Infofenster im Kenney-Stil (23.11.2026)

**Vorgenommen:**
- Den Entwurf v0.47.0 umsetzen (Tobias: „Mir gefällt B besser und die neuen Kräuterbilder sind auch sehr gut. Die Idee, dass man die Kräuter auch aufwachsen sieht, finde ich auch super. Die Sounds machen wir erst bei dem Menu …“).

**Fragen, die wir uns gestellt haben:**
- Wo steht die Form der Kräuter? → In der Waren-Tabelle: `bloom` je Pflanze (`stars`, `disc`, `umbel`, `daisies`), `grows` je Samen (welche Pflanze auf die Tüte kommt). `ui/itemArt.js` zeichnet daraus die Bilder (Raster aus 40 Einheiten wie im Musterbild; Umriss nur außen herum, damit kleine Bilder klar bleiben); 2D-Karte, Listen und die 3D-Schilder nutzen dieselben Bilder.
- Wie wachsen die Pflanzen in 3D, ohne langsam zu werden? → `view3d/plantForms.js` beschreibt je Kraut und Stufe eine Pflanze aus Grundkörpern (wie die Waren), ein Beet hat 3 × 3 Pflanzen (1,6-mal so groß wie eine Ware, leicht gedreht und verschieden groß). `scene3d.js` prüft die Beete mit den Schildern (8-mal pro Sekunde) und setzt nur bei neuer Pflanze oder Stufe ein neues Teil; die Geometrie je Pflanze und Stufe teilen sich alle Beete (`items3d.formGeometry`, Material `ITEM_MAT`). Ein wachsendes Beet kostet einen Zeichenaufruf.
- Wohin mit den Kenney-Bildern? → `assets/kenney-ui/ui-pack-adventure/` (6 Bilder, 6 KB, mit Lizenz) – `assets/kenney/` prüft ein Test nur auf 3D-Modelle. Doppelt große Bilder, halb so groß gezeigt (scharf auf dem Tablet). Das Paket hat keinen grünen Knopf: `button_green.png` ist der rote, grün umgefärbt.
- Was ändert sich am Infofenster? → Nur das Aussehen (`style.css`, alles unter `#info-panel`): Rahmen `panel_brown_corners_a` (`border-image`, ohne `fill`, damit der Hintergrund wie bisher einen Hauch durchsichtig bleibt – sonst zeichnet Chrome auf dem Handy die 3D-Welt darunter nicht), Knöpfe `button_brown` / grün / `button_red`, Kästen `panel_border_brown_detail`, Vorrat in `round_brown`. Rahmen 16 Bildpunkte, Fenster 340 statt 320 Bildpunkte breit, halbe Knöpfe etwas weniger fett, „Verschieben, Drehen, Abreißen“ etwas kleiner – sonst passten beim Ofen auf Level 13 „kaufen · 1.100 🪙“ und „Auffüllen … 2.200 🪙“ nicht (Browser-Test). Die 2D-Karte lässt sich rechts entsprechend weiter schieben (`main.js`: `min(340, 44 %) + 24`), damit das breitere Fenster kein Gebäude am Rand verdeckt.
- Klänge? → Nach Tobias' Wunsch erst mit dem Menü (Menüpunkt „Audio“), v0.48.0.

**Gemacht:**
- `core/data/items.js` (`bloom`, `grows`), `ui/itemArt.js` (Pflanzen und Samentüte), `ui/controller.js` (Knöpfe „➕ Pflanze“ mit großem Bild; Säen mit größerem Bild), `style.css` (Infofenster), `view3d/plantForms.js` (neu), `view3d/items3d.js` (`formGeometry`), `view3d/scene3d.js` (`updateCrop`, `cropOf`), `main.js` (`view3d.crop` für den Browser-Test, Rand rechts neben dem Infofenster), `assets/kenney-ui/`.
- Neuer Test `tests/pflanzen.test.js` (Wuchsform je Kraut verschieden, Samentüte zeigt die Pflanze aus dem Beet, Stufen, Formen werden größer, Beet mit 9 Pflanzen im Rahmen); Browser-Test: vier Beete wachsen in Stufen (`3d-11d-beete`), Erntebank mit vier Kräuter-Knöpfen, Kenney-Rahmen, nichts ragt heraus (`3d-11e-erntebank`).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `GEBAEUDE.md`, `WAREN.md`, `TECHNIK.md`, Archiv. Versionsnummer 0.47.0.

**Geprüft:**
- `npm test`: 449 von 449 bestanden.
- Browser-Test (Tablet und Handy, 2D und 3D): im vollen Lauf 1.107 von 1.108 bestanden – nur auf dem Handy „Rechter Rand der Fläche lässt sich links neben das Infofenster schieben“: Der Test begann sein Wischen bei 60 % der Breite, wo jetzt das breitere Infofenster liegt; er beginnt jetzt bei 50 %. Danach der 2D-Teil noch einmal: 944 von 944 bestanden. Vorher gefunden und behoben: beim Ofen auf Level 13 passten „kaufen · 1.100 🪙“ und „Auffüllen … 2.200 🪙“ nicht, die Karte ließ sich rechts nicht weit genug schieben.
- Beete: Keimlinge → Knospen (65 %) → reif, je Pflanze die eigene Form. Belastungstest unverändert: herausgezoomt 828, nah 508–558 Zeichenaufrufe.
- Bildschirmfotos angesehen: Beete in allen Stufen, Erntebank (Tablet und Handy), Ofen auf Level 13, Kräuterstube, Lagerhaus, Beet in 2D.

### v0.46.2 – Entwurf Probefenster mit Kenneys UI-Paketen (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung (Kräuter schwer zu unterscheiden, schlichtes Probefenster) und seinen Upload festhalten; Entwurf v0.47.0 schreiben.

**Fragen, die wir uns gestellt haben:**
- Welche Pakete? → kenney.nl ist aus der Arbeitsumgebung nicht erreichbar; Namen über eine Websuche geprüft. Tobias hat fünf ZIP-Dateien hochgeladen (Commit `eeabe8a`); das Adventure-Paket (Holz und Pergament) passt am besten, Pixel Adventure wird nicht gebraucht.
- Wo genau ist die Auswahl schwer? → Bildschirmfotos (Level 13): Erntebank mit vier Knöpfen „➕ 1 [Bild] einlegen“, die Pflanzen dieselbe Zeichnung in anderer Farbe; Samen derselbe Beutel; Beete in 3D ein leerer Kasten.
- Wohin mit den ZIP-Dateien? → Aus dem Projekt genommen (sonst lägen 2,9 MB auf der Live-Seite); sie bleiben in der Versionsgeschichte (`git show eeabe8a:<Datei>`).

**Gemacht:**
- Musterbild (Erntebank in Rahmen A und B, neue Kräuterbilder) an Tobias geschickt; `PLAENE.md` (Entwurf v0.47.0), `STAND.md`, Archiv. Versionsnummer 0.46.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 444 von 444 bestanden (nur Doku und Versionsnummer geändert).

### v0.46.1 – nächste große Schritte festgehalten (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.46.0 und seine nächsten großen Schritte festhalten, damit der nächste Chat mit „bring dich auf den aktuellen stand“ direkt bei den Kenney-UI-Paketen weitermachen kann.

**Fragen, die wir uns gestellt haben:**
- Was braucht der nächste Chat? → In `PLAENE.md`: welche Kenney-UI-Pakete in Frage kommen (Namen dort prüfen), wie sie ins Spiel kommen (Hochladen wie in Chat 23), was sich ändert (Fenster, Knöpfe, Reiter, Ausgewähltes markieren), erste Fragen an Tobias.
- Wo steht die Einführung? → Vorgezogen: nach der Oberfläche Startbildschirm, Name, kurze Spielregeln (vorher „erst, wenn Tobias das Spiel anderen zeigt“).

**Gemacht:**
- `STAND.md` (Status, Nächster Schritt, Nächste Schritte, letzte Arbeitsschritte), `AUSBLICK.md`, `PLAENE.md`, Archiv. Versionsnummer 0.46.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 444 von 444 bestanden (nur Doku und Versionsnummer geändert).

### v0.46.0 – Waren auf dem Band mit eigenem Aussehen (23.11.2026)

**Vorgenommen:**
- Den Entwurf v0.46.0 umsetzen (Tobias: „Die Probebilder haben mir sehr gut gefallen. Die sollen so groß bleiben wie sie sind … Alles gerne auf einmal“).

**Fragen, die wir uns gestellt haben:**
- Wo stehen die Formen? → Als Daten in `view3d/itemForms.js` (Grundkörper `box`, `cyl`, `ball`, `ring`, Gruppen mit Maßstab), ohne three.js – so prüft ein Test in node, dass jede Ware eine eigene Form hat und keine zwei gleich sind.
- Bleibt es schnell? → `items3d.js` fügt jede Form zu einem Teil zusammen (Farben in den Ecken, ein gemeinsames Material `ITEM_MAT`); je Ware bleibt es ein Stapel (Instancing). Belastungstest: herausgezoomt 825–828, nah 508–561 Zeichenaufrufe (vorher 825/508–558). Höchstens 552 Dreiecke je Ware.
- Wie liegen die Verbände? → Erster Lauf: quer zur Laufrichtung, von vorn wie Dosen; jetzt längs mit losem Ende daneben.

**Gemacht:**
- `view3d/itemForms.js` (neu): Formen aller 40 Waren (die 9 bisherigen gleich, das Stein-Zahnrad mit Zähnen; neu: Mechanik, Metall, Uhren, Bretter, Kräuter, Verbände, Glas und Tränke). `view3d/items3d.js` (neu): `itemGeometry`, `ITEM_MAT`. `scene3d.js`: Waren aus `itemGeometry`, die alte `itemTemplate` (Kugeln) entfällt; Abfrage `itemShapes`. `main.js`: `__game.isFree` und `view3d.itemShapes` für den Browser-Test.
- Tests: `tests/waren3d.test.js` (neu, 5 Prüfungen); Browser-Test 3D: alle 40 Waren auf Bändern (Form, Größe höchstens 0,62 × 0,42, Dreiecke), Bild `3d-11c-waren`.
- Doku: `SPIEL.md`, `TECHNIK.md`, `AUSBLICK.md`, `STAND.md`, Archiv.

**Geprüft:**
- `npm test`: 444 von 444 bestanden.
- Browser-Test 2D und 3D (Tablet und Handy): 1.094 Prüfungen bestanden.
- Probebild aller 40 Waren (außerhalb des Spiels) und das Bild im Spiel angesehen und Tobias vor dem Merge geschickt – Tobias: „Ja passt so“.

### v0.45.1 – Entwurf: Waren auf dem Band mit eigenem Aussehen (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Auftrag: Kenneys Modelle und unsere Waren ansehen, damit man besser erkennt, was auf dem Band liegt.

**Fragen, die wir uns gestellt haben:**
- Wie sehen die Waren heute aus? → 9 von 40 haben eine Form, 31 sind Kugeln in ihrer Farbe.
- Was bieten Kenneys Pakete? → Tobias' Upload (Commit `465be0c`, auf einem alten Branch; dafür alle Branches geholt): fast nur Bauteile; als Waren passen Zahnräder, Bretter, Stangen, Felsen.
- Wie sähen eigene Formen aus? → Probebild außerhalb des Spiels (three.js, 10 Waren neben den heutigen Kugeln), an Tobias geschickt.

**Gemacht:**
- `PLAENE.md`: Entwurf v0.46.0. `STAND.md`, `AUSBLICK.md`, Archiv. Versionsnummer 0.45.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 439 von 439 bestanden (nur Doku und Versionsnummer geändert).

### v0.45.0 – Level 14 „Die Tinktur“ (23.11.2026)

**Vorgenommen:**
- Den Entwurf v0.45.0 aus `PLAENE.md` umsetzen (Tobias: „Ja, die Rezepte passen so und der aufstieg + aufträge auch. Aussehen passt auch.“).

**Fragen, die wir uns gestellt haben:**
- Passt das Infofenster mit 4 Einstellungen? → Ja: auf Tablet und Handy ragt nichts heraus; auf dem Handy scrollt das Fenster wie bisher.
- Wie sehen die neuen Waren aus? → Warenbilder `mortar` (graue Steinschale mit Holzstößel) und `tincture` (braune Flasche mit Korken und grünem Kräuter-Etikett); auf den Bändern im 3D-Test wie die anderen besonderen Waren eine Kugel in ihrer Farbe (eigene Formen aus Kenneys Teilen: Tobias' Idee für einen späteren Schritt).
- Muss das Spielstand-Format geändert werden? → Nein, Format 18 bleibt; beide Spielstände können auf Level 14 aufsteigen.

**Gemacht:**
- Daten: `items.js` (Mörser 29, Tinktur 346), `recipes.js` (beide ab Level 14), `buildings.js` (Zimmerei und Apotheke je eine Einstellung mehr), `levels.js` (Level 14 mit Geschichte und 4 Aufträgen, Aufstieg 12.500), `shop.js` (Level 14 wie 13). `ui/itemArt.js`: zwei Warenbilder.
- Tests: `tests/tinktur.test.js` (neu, 12 Prüfungen); Level-Tests auf 14 Level angepasst (`levels`, `quests`, `save`, Kapitel-Tests prüfen nur noch, dass ihr Level da ist, `combo` zählt die Grundeinstellungen); Browser-Test 2D: Aufstieg auf Level 14, Zimmerei und Apotheke mit 4 Einstellungen.
- Doku: `LEVEL.md`, `WAREN.md`, `GEBAEUDE.md`, `BEDIENUNG.md`, `AUSBLICK.md` (Level 14 im Spiel, Idee Waren mit Kenneys Teilen), `SPIEL.md`, `TECHNIK.md`, `ZAHLEN.md` neu geschrieben; `STAND.md`, Archiv.

**Geprüft:**
- `npm test`: 439 von 439 bestanden.
- Browser-Test 2D (`ONLY=2d`): 944 Prüfungen bestanden, Bilder der Infofenster auf Tablet und Handy angesehen.
- Browser-Test 3D (`ONLY=3d`): 142 Prüfungen bestanden, Belastungstest herausgezoomt 825, nah 508 Zeichenaufrufe.

### v0.44.1 – Entwurf Level 14 „Die Tinktur“ (23.11.2026, nur Doku)

**Vorgenommen:**
- Level 14 im Detail planen (Tobias: „Plane gerne alles und stell es mir dann vor“) und seine Rückmeldung festhalten (Level 13 beendet, Platz zu 70 % gefüllt, Gold-Ausgabe erst mit Level 15).

**Fragen, die wir uns gestellt haben:**
- Wie viel soll Level 14 bringen? → Rechenwerkzeug: ab Level 9 je Level ×1,1–1,3; Entwurf an einer Kopie gerechnet: 12.761 Gold (×1,2).
- Was bremste Tobias? → Fehlende Teile für neue Gebäude; Level 14 braucht keins.

**Gemacht:**
- `PLAENE.md`: Entwurf v0.45.0. `STAND.md`, Archiv. Versionsnummer 0.44.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 427 von 427 bestanden (nur Doku und Versionsnummer geändert).

### v0.44.0 – Rechenwerkzeug für die Zahlen (23.11.2026)

**Vorgenommen:**
- Den Entwurf aus `PLAENE.md` umsetzen (Tobias: „das Rechenwerkzeug hat mir noch gefehlt“); am Spiel ändert sich nichts.

**Fragen, die wir uns gestellt haben:**
- Wie rechnet man „Zeit“? → Maschinenzeit (alle Sekunden je Stück, ohne Beet) und Engpass (je Schritt ein Gebäude, je Pflanze ein Beet – der langsamste Schritt bestimmt das Tempo).
- Was sagt der Aufstieg in Theken-Stunden? → Nach dem ersten Lauf: immer nur wenige Minuten, deshalb stattdessen Gold je Stunde der Theken neben dem einer Straße, dazu „Wofür man Gold ausgibt“.
- Bleibt die Seite aktuell? → Ein Test vergleicht sie mit dem, was das Werkzeug aus den Tabellen schreibt.

**Gemacht:**
- `tools/zahlen.mjs` (neu): `unitCost`, `bundleCost`, `levelFigures`, `buildReport`; schreibt `docs/inhalte/ZAHLEN.md`. `tests/zahlen.test.js` (neu): Rechnung an Beispielen (Holzplatte, Wundverband, Level 1), Erfahrung je Level, Seite aktuell.
- Doku: `ZAHLEN.md` in `CLAUDE.md`, `SPIEL.md`, `TECHNIK.md`; Kristallsand in `AUSBLICK.md`; `STAND.md`, Archiv.

**Geprüft:**
- `npm test`: 427 von 427 bestanden.
- Kein Browser-Test: kein Spielcode geändert (nur das Werkzeug, die Doku und die Versionsnummer).

### v0.43.5 – Techbaum Level 14–18 angenommen, Entwurf Rechenwerkzeug (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zur 2. Fassung festhalten und den nächsten Schritt (Rechenwerkzeug) als Entwurf vorstellen.

**Fragen, die wir uns gestellt haben:**
- Was ist mit „Mühle“ gemeint? → Die Kräutermühle aus Level 16; dass sie Glas mahlt, passt nicht ganz → Vorschlag Steinmetz, Name offen.
- Wann mehr Fläche? → Mit Level 15 (Tobias); Preis bei der Planung von Level 15, vorher mit dem Belastungstest prüfen.

**Gemacht:**
- `AUSBLICK.md`: Techbaum Level 14–18 (angenommene 2. Fassung). `PLAENE.md`: Entwurf v0.44.0 Rechenwerkzeug. `STAND.md`, Archiv. Versionsnummer 0.43.5, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.43.4 – Grobplan Tränke-Kapitel, 2. Fassung (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zur 1. Fassung einarbeiten („Verarbeite die Informationen erstmal und schlage mir evtl einen neuen TechBaum mit ähnlicher Struktur vor“).

**Fragen, die wir uns gestellt haben:**
- Wie kommt der Traumtrank auf Level 15? → Ein alter Magier zieht wegen der Tinktur in den Ort und bringt den Zauberkessel mit; alle Tränke entstehen dort.
- Wie wird es weniger Umbau? → Kein bestehendes Rezept ändert sich, 11 statt 16 neue Waren, je Level höchstens 1 neue Maschine.
- Holzkohle als Feuer? → Wäre ein dritter Eingang (Tobias' Regel: höchstens 2) – zwei Wege zur Wahl; der Ofen bleibt unverändert.

**Gemacht:**
- `PLAENE.md`: 2. Fassung. `STAND.md`, `AUSBLICK.md` (Hinweis), Archiv. Versionsnummer 0.43.4, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.43.3 – Grobplan Tränke-Kapitel Level 14–18 (23.11.2026, nur Doku)

**Vorgenommen:**
- Schritt 1 der Reihenfolge aus der Analyse (Tobias: „Okay, lass uns damit anfangen“): das Gerüst des Tränke-Kapitels ohne Zahlen; Tobias' Rückmeldung (Level 12, Gleichgewicht passt) festhalten.

**Fragen, die wir uns gestellt haben:**
- Woraus bauen wir das Gerüst? → Aus Tobias' Entscheidungen (Archiv): Mörser auf 14, Staub-Maschine auf 15, Tinktur und erster Zaubertrank in der Apotheke, Linse → Lupe/Fernrohr, Farn, Lebens-, Mana-, Alterstrank; Bauabschnitte aus dem Gesamtbild v0.30.1.
- Wie viele neue Maschinen? → Eine (Stampfmühle), vielleicht ein Zauberkessel für Level 18 (Frage an Tobias).
- Sand zu Staub? → Rohstoffe kommen nicht aufs Band, deshalb Glas → Glasstaub.

**Gemacht:**
- `PLAENE.md`: Grobplan. `STAND.md`, `AUSBLICK.md` (Hinweis auf den Grobplan), Archiv. Versionsnummer 0.43.3, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.43.2 – Kräuterstube passt, Analyse als Spielentwickler Teil 2 (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Urteil zur Kräuterstube mit 2 Eingängen festhalten (offene Frage 2 erledigt) und seine Frage beantworten, ob wir bis Level 13 warten oder schon am Techbaum weitermachen.

**Fragen, die wir uns gestellt haben:**
- Passt die Kräuterstube mit 2 Eingängen? → Ja: „finde ich auch gut“; man baut anders als bei den Baustoffen (zwei Kräuterstuben für Heil- und Wundverbände, mehrere Erntebänke schieben seitlich ein).
- Warten bis Level 13? → Nein (Analyse in `PLAENE.md`): das Gerüst des Tränke-Kapitels jetzt planen, die Zahlen nach Tobias' Gefühl von Level 13.

**Gemacht:**
- `PLAENE.md`: Analyse als Spielentwickler, Teil 2. `STAND.md` (Status, Nächster Schritt, Tobias' 3D-Test, Nächste Schritte, offene Fragen neu nummeriert, letzte Arbeitsschritte), Archiv. Versionsnummer 0.43.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.43.1 – eigene Häuser getestet (23.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu den eigenen Häusern (v0.42.0 und v0.43.0) festhalten (Regel „Nichts darf verloren gehen“).

**Fragen, die wir uns gestellt haben:**
- Erkennt man die Gebäude? → Ja: „Bis v43 sieht alles sehr gut aus und die einzelnen Gebäude wirken auch unterschiedlich genug, sodass man sie erkennt.“
- Was fehlt? → Von hinten sieht man keine Unterschiede (Erkennungszeichen und bewegte Teile sitzen vorn); wer links und rechts einer Straße baut, sieht eine Seite immer von hinten – „nur eine kleine Anmerkung für später“.
- Wie weiter? → Tobias spielt weiter bis Level 13, dann planen wir Level 14 (wie in Chat 26 vereinbart).

**Gemacht:**
- `STAND.md` (Status, Nächster Schritt, Nächste Schritte Punkt 2, offene Frage 15, letzte Arbeitsschritte), Archiv. Versionsnummer 0.43.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.43.0 – eigene Häuser für Level 7–12 (22.11.2026)

**Vorgenommen:**
- Tobias' Test von v0.42.0 („man erkennt alles … BLeibt auch flüssig auf dem Tablet. Mach gerne weiter“) – den Entwurf aus `PLAENE.md` für Level 7–12 umsetzen.

**Fragen, die wir uns gestellt haben:**
- Passt alles unter 1 MB? → Ja: 11 neue Modelle, zusammen jetzt 872 KB. Hecke und Dach mit Dachfenster flogen nach den Probebildern wieder raus (sahen nicht gut aus).
- Wie schwingen die Stoffbahnen? → Jedes Banner hängt an einem Drehpunkt oben (`hangingBanner`) und schwingt beim Arbeiten (`parts.sway`).
- Wie wird die Erntebank „arbeitend“? → Wie jedes Rohstoff-Gebäude, solange eine Pflanze eingelegt ist.

**Gemacht:**
- `view3d/kenney3d.js`: Häuser für Erntebank, Webstube, Kräuterstube, Schreibstube, Uhrmacherei, Apotheke; Helfer `spinningWheel` und `hangingBanner`. `view3d/scene3d.js`: `parts.sway`. `kenneyParts.js`: 11 Modelle, Farbtafeln Castle Kit `turm` (Stein warm, Dach und Fahne in Reiterfarbe) und Factory Kit `glas`.
- Tests: `modelle3d` erkennt auch das Balkon-Geländer als Wandteil; Browser-Test 3D setzt alle zwölf eigenen Häuser und prüft ihre bewegten bzw. leuchtenden Teile.
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 423 von 423 bestanden.
- Browser-Test: 2D 912 und 3D 142 Prüfungen bestanden (alle zwölf eigenen Häuser mit ihren bewegten bzw. leuchtenden Teilen, Belastungstest unter 1.000 Zeichenaufrufen).
- Probebilder angesehen und verbessert (Hecken, Dach der Kräuterstube, Rad der Erntebank); Nahaufnahmen und Übersicht an Tobias vor dem Merge.

### v0.42.0 – eigene Häuser für Level 2–6, Flächenpreise (22.11.2026)

**Vorgenommen:**
- Den Entwurf aus `PLAENE.md` für Level 2–6 umsetzen (Tobias: „B passt für mich sehr gut“) und die Flächenpreise je Seite auf 170 → 500 → 2.000 setzen („Die Preise sollen bei der dritten Fläche bei 2000 bleiben“).

**Fragen, die wir uns gestellt haben:**
- Woher die Modelle? → Tobias' Upload aus Chat 23 (Commit `465be0c`), dafür die ganze Versionsgeschichte geholt; nur die gebrauchten 13 Modelle kommen ins Projekt (zusammen jetzt 731 KB, Grenze 1 MB – der hohe Karren mit 88 KB blieb draußen).
- Wie werden Zahnrad und Gitter passend gefärbt? → neue Farbtafeln: Factory Kit `messing` und `stahl` (Band 3, Spalten 0/1 und 4/5), Castle Kit `eisen` (Spalten 5 und 7).
- Wie bleibt es schnell? → Erster Lauf: herausgezoomt 1.088 Zeichenaufrufe (Grenze 1.000), weil jede einfache Form (Block, Stein, Balken) ihr eigenes Material hatte. Lösung: ein gemeinsames Material für alle einfachen Formen, die Farbe steckt in den Ecken der Form (`plain` in `kenney3d.js`), dazu Schornstein und Felsen im selben Material wie ihr Haus, der Kranarm als ein Teil. Danach (Belastungstest): herausgezoomt 829, nah 508 Zeichenaufrufe (vor v0.42.0: 730 und 450).
- Ändern sich alte Spielstände? → Nein; schon gekaufte Fläche bleibt, nur künftige zweite Streifen kosten 500. Ein Rest-Streifen aus sehr alten Spielständen kostet anteilig vom 2. Streifen.

**Gemacht:**
- `data/land.js`: `prices: [170, 500]` statt `price`; `core/land.js` (`stripPrice`), Text im Infofenster und im Hinweis für alte Spielstände.
- `view3d/kenney3d.js`: Häuser für Steinbruch, Steinmetz, Schmelzhütte, Zimmerei, Feinschmiede, Schlosserei; Helfer `gear` (Zahnrad senkrecht), `stones` und `plain` (einfache Formen mit gemeinsamem Material, auch für Beet und Amboss der Schmiede); `chimney` nimmt die Farbe des Hauses; `parts.spin`, `swing`, `dustSpot` bleiben beim Zusammenfügen für sich. `view3d/scene3d.js`: Zahnräder drehen sich, der Kran schwenkt, Staub steigt auf – nur beim Arbeiten; Abfrage `motionOf`. `kenneyParts.js`: 13 Modelle und die Farbtafeln. `main.js`: `__game.place` für den Browser-Test.
- Tests: Flächenpreise (`land`, `spital`, `save`), Browser-Test 2D (zweiter Streifen 500) und 3D (sechs Häuser mit ihren bewegten Teilen, Bild `3d-11b-neue-haeuser`; nach dem Belastungstest zählt der Test die eigenen Gebäude statt „weniger als 10“).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 423 von 423 bestanden.
- Browser-Test: 2D (`ONLY=2d`) 912 Prüfungen bestanden, 3D (`ONLY=3d`) 130 Prüfungen bestanden – sechs Häuser mit ihren bewegten Teilen, Belastungstest herausgezoomt 828 und nah 508 Zeichenaufrufe.
- Nahaufnahmen aller sechs Häuser angesehen (Tablet, zweifache Auflösung) und Tobias vor dem Merge geschickt; auf dem Handy zeigt das Schild am zweiten Streifen „＋ 500“.

### v0.41.2 – Entwurf eigene Häuser und Flächenpreise (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zum Plan festhalten (Level 10 erreicht; Sichern nicht nötig; Level 14 erst ab Level 13; Einführung später; Flächenpreise 170 → 500 → 2.500) und die eigenen Häuser entwerfen.

**Fragen, die wir uns gestellt haben:**
- Welche Modelle haben wir? → Tobias' vollständiger Upload aus Chat 23 liegt in der Versionsgeschichte (Commit `465be0c`): Fantasy Town Kit 167, Castle Kit 76, Factory Kit rund 150 Teile. Keine Figuren, keine Uhr, kein Amboss.
- Woran erkennt man ein Gebäude? → Bauart je Reiter, Dachform in Reiterfarbe, Erkennungszeichen davor, ein Teil, das sich beim Arbeiten bewegt oder leuchtet.

**Gemacht:**
- `STAND.md`, `PLAENE.md` (Entwurf v0.42.0/v0.43.0 mit Tabelle je Gebäude), Archiv. Versionsnummer 0.41.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.41.1 – Kopieren getestet, Plan für die nächsten Schritte (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Test von v0.41.0 festhalten und die nächsten Schritte planen.

**Fragen, die wir uns gestellt haben:**
- Passt v0.41.0? → Ja: erste Kopie an sinnvoller Stelle, Stempel hilft, Bauleiste schließen fühlt sich gut an (Tobias).
- Lohnt es, die 2D-Ansicht zu entfernen, um den Browser-Test zu beschleunigen? → Kaum: gemessen braucht der 2D-Teil nur noch etwa 5 Minuten, der 3D-Teil etwa 13.

**Gemacht:**
- `STAND.md`, `PLAENE.md` (Entwurf der nächsten Schritte), Archiv. Versionsnummer 0.41.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 423 von 423 bestanden (nur Doku und Versionsnummer geändert).

### v0.41.0 – Bereich kopieren, Bauleiste schließt beim Antippen (22.11.2026)

**Vorgenommen:**
- Den Entwurf „Bereich kopieren“ aus `PLAENE.md` umsetzen (Tobias: „du kannst das umsetzen“, „alles oder nichts ist sehr gut und dann eine kurze Meldung was fehlt“); dazu Tobias' Anmerkung, dass die Bauleiste nur mit ✕ zugeht.

**Fragen, die wir uns gestellt haben:**
- Wo erscheint die erste Kopie? → direkt neben dem Original: bei einer breiten Gruppe darunter, bei einer hohen rechts daneben (wie parallele Straßen); passt dort nichts, links bzw. oben.
- Wie funktioniert der Stempel? → Nach „✓ Hier bauen“ wartet die nächste Kopie im selben Abstand wie zwischen der vorigen und ihrem Vorgänger (erst Original → erste Kopie).
- Darf „✓ Hier bauen“ bei fehlenden Waren antippbar sein? → Ja: Es baut nichts und sagt, was fehlt; unten steht es schon vorher („⚠ Es fehlen: …“). Ausgegraut nur, wenn kein Platz ist.
- Bauleiste: Was schließt sie? → ein kurzes Antippen der Karte (ein angetipptes Gebäude oder Band zeigt sein Infofenster); Wischen nicht, nach dem Bauen bleibt sie offen (Tobias: „Ja, mit in v0.41.0“).

**Gemacht:**
- `core/area.js`: `planAreaMove` mit `copy` (Original als Hindernis, leere Gebäude mit Einstellung, leere Bänder), `copyCost`, `planAreaCopy` (Kosten, was fehlt, gesperrtes Gebäude), `copyArea` (alles oder nichts; Gebäude merken die Baukosten, Bänder `paid`). Spielstand-Format unverändert.
- `ui/controller.js`: Modus `areaCopy` (Vorschau, Text mit Kosten, Stempel, Meldungen), Antippen der Karte schließt die Bauleiste; `ui/buildbar.js` und `index.html`: Knopf „📋 Kopieren“, „✕ Fertig“ statt „✕ Abbrechen“ beim Kopieren.
- `view3d/scene3d.js` und `view2d/renderer.js`: Beim Kopieren bleibt das Original zu sehen und markiert; Abfrage `buildingVisible` für den Browser-Test.
- Tests: `tests/kopieren.test.js` (Kosten, leer mit Einstellung, alles oder nichts, kein Platz, gesperrt, gedreht, Stempel, Abreißen, Spielstand); Browser-Test 3D (kopieren, Stempel, zu wenig Waren, Fertig; Bauleiste: Wischen lässt offen, Antippen schließt) und 2D (Vorschau, Kosten, nichts gebaut).
- Doku: `STAND.md`, `SPIEL.md`, `BEDIENUNG.md`, `TECHNIK.md`, Archiv. Browser-Test: neuer Schalter `ONLY=2d` (nur die echte Fabrik).

**Geprüft:**
- `npm test`: 423 von 423 bestanden (6 neue in `kopieren.test.js`).
- Browser-Test, ganzer Lauf: alles bestanden bis auf eine falsche Erwartung im 2D-Teil (die markierte Gruppe hat 6 Bänder, die Kopie kostet also 46 statt 40 Holzblöcke – das Spiel zeigte es richtig); korrigiert und den 2D-Teil (`ONLY=2d`) noch einmal laufen lassen: 912 Prüfungen bestanden. 3D: 116 Prüfungen bestanden.
- Screenshots angesehen: Kopie als grüne Vorschau direkt neben dem markierten Original (3D und 2D, Tablet und Handy), unten Kosten und „⚠ Es fehlen: …“; auf dem Handy passen „Abreißen“, „Kopieren“, „Verschieben“, „Fertig“ nebeneinander.

### v0.40.2 – Weiche zurückgestellt, Entwurf Bereich kopieren (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antwort zur Weiche und zum Verschieben festhalten, den nächsten Schritt planen.

**Fragen, die wir uns gestellt haben:**
- Bringt die Weiche etwas? → Tobias: nein, solange jede Ware ihre eigene Straße hat; bei ungleichem Verhältnis (5 hiervon, 10 davon) staut ein gemischtes Band. Im Code bestätigt: Maschinen nehmen jede Zutat an jedem Eingang an (`canAccept`), bei gleichem Verhältnis geht ein gemischtes Band also schon heute ohne Weiche.
- Ist das Verschieben jetzt flüssig? → Ja (Tobias).

**Gemacht:**
- `STAND.md`, `AUSBLICK.md`, `PLAENE.md` (Entwurf v0.41.0 „Bereich kopieren“, Weiche zurückgestellt), Archiv. Versionsnummer 0.40.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 417 von 417 bestanden (nur Doku und Versionsnummer geändert).

### v0.40.1 – 3D gemessen, Entwurf Weiche (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Messung nach v0.40.0 festhalten und den nächsten Schritt (Weiche) planen.

**Fragen, die wir uns gestellt haben:**
- Reicht die 3D-Ansicht jetzt? → Ja: Belastungstest heraus- und hineingezoomt 60–80 Bilder/s (vorher herausgezoomt 40–50).
- Wie passt eine Weiche zu den Bändern? → Ein Band mit mehreren Ausgängen überspringt heute schon Richtungen, die nichts annehmen (`sim.js`); ein Band, das nur eine Ware hineinlässt, macht daraus eine Weiche (Vorschlag A).

**Gemacht:**
- `STAND.md`, `PLAENE.md` (Entwurf v0.41.0 mit Vorschlag A und B und drei Regeln), Archiv. Versionsnummer 0.40.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 417 von 417 bestanden (nur Doku und Versionsnummer geändert).

### v0.40.0 – 3D schneller und lesbarer (22.11.2026)

**Vorgenommen:**
- Tobias' Messung (v0.39.1: herausgezoomt 40–50 Bilder/s, leicht ruckelig; großes Verschieben ruckelt) – den Entwurf aus `PLAENE.md` umsetzen, mit Vorschlag A („von weitem nur Statuslicht“); dazu Tobias' Fund: Bäume ragten aus Häusern, die auf ihnen gebaut wurden.

**Fragen, die wir uns gestellt haben:**
- Was kostet am meisten? → jedes Teil ein eigener Zeichenaufruf (Wände, Dächer, Band-Stücke, Zaunpfähle, Bäume, Pfeile mit eigenem Material je Pfeil, 7 Funken je Tor), Schatten doppelt. Gemessen mit `renderer.info.render.calls` im Belastungstest.
- Warum ruckelt das Verschieben? → die Vorschau wurde bei jedem Wechsel grün ↔ rot neu gebaut, und die Felder darunter bei jedem Fingerschritt als einzelne Teile.
- Handy: Dort steht die Kamera schon beim Start weiter weg → „von weitem“ hängt von der Bildschirmhöhe ab (Tablet ab 32, niedrigere Bildschirme bis doppelt so weit), sonst zeigte das Handy beim Start nur Lichter.

**Gemacht:**
- `src/view3d/merge.js` (neu): `mergeMeshes`, `mergeStatic`, `disposeMerged`, `flatRects`.
- `kenney3d.js`: jedes Haus beim Bauen zusammengefügt (Wasserrad und Schimmer bleiben für sich); Funken als `InstancedMesh`.
- `scene3d.js`: Pfeile mit gemeinsamen Materialien, alle Pfeile aller Gebäude, alle Bänder (mit Laufpfeilen) sowie Zaun, Bäume, Felsen als je ein Teil (neu nur bei Änderungen oder beim Verschieben); Waren als `InstancedMesh` je Sorte ohne Schatten; Statuslichter von weitem als ein `Points`-Teil; Markierungen, Felder und Band-Strecke als `flatRects`; Vorschau beim Verschieben nur einmal gebaut, grün ↔ rot tauscht das Material; Bäume und Felsen nur außerhalb der Welt (Abstand 1,5).
- `view3d.js`/`main.js`: `drawCalls()`, `farSigns()`, `treesInWorld()` für den Browser-Test.
- Browser-Test `spiel3d.cjs`: keine Bäume auf der Welt; Belastungstest herausgezoomt nur Statuslichter und < 1.000 Zeichenaufrufe, nah wieder Schilder (Screenshot `3d-13-belastungstest-weit`).

**Geprüft:**
- Gemessen (volle Fläche, 156 Gebäude, 312 Bänder): herausgezoomt 6.207 → 734 Zeichenaufrufe je Bild, mittel 3.738 → etwa 480, nah etwa 450.
- `npm test`: 417 von 417 bestanden.
- Browser-Test: alle 996 Prüfungen bestanden (im 3D-Teil zeigte das Handy zuerst beim Start nur Lichter – behoben, s. o.); Screenshots vorher/nachher verglichen (gleiches Aussehen, auch die Vorschau beim Verschieben).

### v0.39.1 – Belastungstest gemessen (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Messung festhalten und den nächsten Schritt planen.

**Fragen, die wir uns gestellt haben:**
- Wie flüssig ist eine volle Fläche auf dem Tablet? → herausgezoomt 40–50 Bilder/s (leicht ruckelig), nah etwa 70 (flüssig); größere Bereiche verschieben ruckelt leicht.
- Warum ruckelt das Verschieben? → die Vorschau verdoppelt die Zeichenaufrufe der Gruppe und wird bei jedem Wechsel grün ↔ rot neu gebaut (`syncArea` in `scene3d.js`).

**Gemacht:**
- `STAND.md`, `PLAENE.md` (Entwurf v0.40.0), Archiv. Versionsnummer 0.39.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 417 von 417 bestanden (nur Doku und Versionsnummer geändert).

### v0.39.0 – Belastungstest (22.11.2026)

**Vorgenommen:**
- Tobias (Chat 25): „Lass uns erst sehen, wie der Belastungstest ist“ – auf dem Tablet ablesen, wie flüssig der 3D-Test mit einer voll bebauten Fläche läuft (Analyse v0.38.1: 3.700–6.200 Zeichenaufrufe je Bild).

**Fragen, die wir uns gestellt haben:**
- Wie bleibt Tobias' Spielstand sicher? → eigene Adresse `?belastungstest=1` mit eigenem Speicherplatz (`STRESS_SLOT`); dort wird nie gespeichert, auch „Neues Spiel“ oder „Laden“ träfen nur diesen Platz. Vor dem Wechsel speichert das eigene Spiel.
- Wie realistisch? → die ganze Fläche von Level 13 (46 × 38) mit 52 Straßen aus vier Arten (Holz, Stein, Eisen, Glas), alle mit Waren auf den Bändern.

**Gemacht:**
- `src/core/belastungstest.js` (`createStressFactory`), `main.js` (`STRESS_TEST`, kein Laden, kein Speichern, `onStressTest`), `storage.js` (`STRESS_SLOT`), Menüeintrag „🏭 Belastungstest (volle Fabrik)“ (nur im Testmodus des 3D-Spiels) und Hinweis mit „↩ Beenden“ (`index.html`, `hud.js`, `style.css`).
- Tests: `belastungstest.test.js` (volle Fläche, alle Haus-Arten, läuft, speichert nie), `dreid.test.js` angepasst, Browser-Test `spiel3d.cjs` (Menüeintrag nur im Testmodus, volle Fabrik, Hinweis passt, nichts gespeichert, Beenden; Screenshot `3d-12-belastungstest`).

**Geprüft:**
- `npm test`: 417 von 417 bestanden.
- Browser-Test: alle 990 Prüfungen bestanden. Beim ersten Versuch schlug eine neue Prüfung fehl, weil sie den 3D-Spielstand vor dem gewollten Speichern beim Wechsel verglich – Prüfung korrigiert. Screenshot auf dem Handy angesehen (Hinweis passt, volle Fabrik sichtbar).

### v0.38.1 – Analyse als Spielentwickler (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' zweiter Wunsch aus Chat 25: als Spielentwickler die sinnvollsten nächsten Schritte analysieren und vorschlagen.

**Fragen, die wir uns gestellt haben:**
- Schafft die 3D-Ansicht große Fabriken? → gemessen mit einem Playwright-Skript im Scratchpad (nicht im Projekt): Startfabrik etwa 260 Zeichenaufrufe je Bild, voll bebaute Fläche 46 × 38 (52 Holz-Straßen: 156 Gebäude, 312 Bänder) etwa 3.700 bei normalem Zoom und 6.200 ganz herausgezoomt; ein Tablet schafft flüssig grob 1.000–2.000.
- Was fehlt dem Spiel am meisten? → siehe `PLAENE.md` („Analyse als Spielentwickler“).

**Gemacht:**
- `PLAENE.md` (Analyse mit Befunden und Reihenfolge), `STAND.md`, Archiv. Versionsnummer 0.38.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 414 von 414 bestanden (nur Doku und Versionsnummer geändert).

### v0.38.0 – Start im 3D-Test (22.11.2026)

**Vorgenommen:**
- Tobias (Chat 25): „Ja, jetzt das 3D Spiel fokussieren, weil die Kenny dateien alle funktionen und das Spiel spielbar aussieht und funktioniert.“ – der Link soll direkt den 3D-Test öffnen.

**Fragen, die wir uns gestellt haben:**
- Was passiert mit den Spielständen? → nichts: Der 3D-Test bleibt unter `erstesspiel-spielstand-3d-test`, die echte Fabrik unter `erstesspiel-spielstand`.
- Wie kommt man zur echten Fabrik? → Menü ☰ → „🗺️ Zur echten Fabrik (2D)“ bzw. `?ansicht=2d`; zurück mit „🧊 Zurück zum 3D-Test“. Alte Links mit `?ansicht=3d` öffnen weiter den 3D-Test.

**Gemacht:**
- `main.js`: `VIEW_3D` gilt, solange nicht `?ansicht=2d` dasteht; Wechsel `index.html?ansicht=2d` ↔ `index.html`; die Meldung bei einem Ladefehler nennt `?ansicht=2d`. Menütexte in `index.html` und `hud.js`.
- Tests: `dreid.test.js` (Adresse und Wechsel), Browser-Test – der 2D-Teil öffnet `?ansicht=2d`, der 3D-Teil wechselt aus der echten Fabrik zum Link ohne Zusatz und wieder zurück.
- Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, `BEDIENUNG.md`, `README.md`, Archiv.

**Geprüft:**
- `npm test`: 414 von 414 bestanden.
- Browser-Test (Tablet und Handy im Querformat, Hochformat, schmales Handy, 3D-Test): alle 976 Prüfungen bestanden; Screenshots angesehen (Menü in 2D mit „🧊 Zurück zum 3D-Test“, Start im 3D-Test mit 500 Gold).

### v0.37.0 – neue Ordnung (22.11.2026)

**Vorgenommen:**
- Tobias (Chat 25): „eine neue Ordnerstruktur …, damit wir einfacher und schneller arbeiten können“ und Claude „nicht so viel lesen“ muss; die echte Fabrik ist hinten angestellt, der Fokus liegt auf dem 3D-Test; die Grafik-Probe darf weg.

**Fragen, die wir uns gestellt haben:**
- Was liest Claude wirklich? → zu Beginn etwa 62 KB Doku (jetzt etwa 22 KB), beim Programmieren dazu `TECHNIK.md` (37 KB, jetzt etwa 11 KB); die großen Ordner (three.js, Kenneys Modelle) nie.
- Wohin mit den Einzelheiten? → Tabellen und Bedienung nach `docs/inhalte/` (gelesen nur bei Bedarf), die alten Langfassungen wörtlich ins Archiv (`STAND-LANGFASSUNG.md`, `SPIEL-LANGFASSUNG.md`, `TECHNIK-LANGFASSUNG.md`) – nichts geht verloren.
- Was fällt mit der Grafik-Probe weg? → `grafik-probe.html`, `src/probe/probe.js`, `factory.js`, `world3d.js`, der Menü-Eintrag, der Modern-Stil (Maschinen, Leuchtring, Umgebung mit Laternen und Weg, Abendlicht), die Modelle, die nur sie brauchte (15 aus dem Factory Kit, Zauntor, Laterne, Weg) und `OrbitControls.js`. Der 3D-Test sieht genauso aus wie vorher.

**Gemacht:**
- Doku: `STAND.md` (7,7 KB), `SPIEL.md` (7,3 KB) und `TECHNIK.md` (10,5 KB) neu und kurz; `docs/inhalte/` mit `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md` (die Texte wörtlich aus der alten `SPIEL.md`, ohne die Grafik-Probe); `CLAUDE.md` und `README.md` angepasst (was wann gelesen wird, neue Pfade).
- Code: `src/view/` → `src/ui/` (Oberfläche für 2D und 3D); `renderer.js` und `camera.js` → `src/view2d/`; `kenney3d.js`, `kenneyParts.js`, `models.js` → `src/view3d/` (nur noch Mittelalter in Spiel-Farben, ohne die Parameter für Stil und Farbwahl); `PROBE_IMPORTS` heißt `THREE_IMPORTS`, `set-version.mjs` schreibt nur noch `index.html`. `assets/kenney/` 0,9 → 0,6 MB.
- Tests: `grafikprobe.test.js` → `modelle3d.test.js` (Modelle, Farbtafeln, Band-Stücke mit einer kleinen Test-Fabrik, three.js nur im 3D-Test, Probe entfernt); `version.test.js` prüft strengere Größen (STAND < 10.000, SPIEL < 12.000, TECHNIK < 16.000, CLAUDE < 9.000 Byte) und dass `docs/inhalte/` und die Langfassungen da sind. Browser-Test aufgeteilt: `smoke.cjs` (startet), `helpers.cjs`, `spiel2d.cjs`, `spiel3d.cjs`; der Probe-Durchlauf fällt weg.

**Geprüft:**
- `npm test`: 414 von 414 bestanden.
- Browser-Test (Tablet und Handy im Querformat, Hochformat, schmales Handy, 3D-Test): 2D-Teil alles bestanden; im 3D-Teil erwartete eine Prüfung noch mindestens 40 Modelle (jetzt 33, gewollt) – angepasst, danach `ONLY=3d` alle 72 Prüfungen bestanden. Die Screenshots sind Bild für Bild verglichen: Unterschiede nur bei der Versionsnummer, einer Meldung, die zu einem anderen Zeitpunkt erschien, und im Menü (ohne „🎨 Grafik-Probe“); die 3D-Bilder sind gleich.

### v0.36.2 – neue Ordnung geplant (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch festhalten (Chat 25): echte Fabrik hinten anstellen, im 3D-Test weiterspielen, zuerst eine neue Ordnerstruktur, danach eine Analyse als Spielentwickler.

**Fragen, die wir uns gestellt haben:**
- Was liest Claude wirklich? → zu Beginn etwa 62 KB Doku, beim Programmieren dazu `TECHNIK.md` (37 KB) und die betroffenen Dateien; three.js und Kenneys Modelle (die MB-Ordner) nie, das Archiv nur per Suche.
- Was bringt am meisten? → die Doku schlanker machen, den Code in Bereiche ordnen, den großen Browser-Test aufteilen (Entwurf v0.37.0).

**Gemacht:**
- `STAND.md` (Status, Nächster Schritt, Tobias' 3D-Test, letzte Arbeitsschritte), `PLAENE.md` (Entwurf v0.37.0), Archiv. Versionsnummer 0.36.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 419 von 419 bestanden (nur Doku und Versionsnummer geändert).

### v0.36.1 – schnellerer Start getestet (22.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zum schnelleren Start festhalten (Regel „Nichts darf verloren gehen“).

**Fragen, die wir uns gestellt haben:**
- Passt der neue Start? → Ja: „bisher fühlt er sich sehr gut an“; die 500 Gold „fallen nicht so schwer ins Gewicht und erleichtern die ersten Level erheblich“ (am PC getestet).
- Wie weiter? → Tobias entscheidet: weitere Häuser für Level 2+ im 3D-Test, 3D für die echte Fabrik oder Level 14.

**Gemacht:**
- `STAND.md` (Status, Nächster Schritt, offene Frage 1, letzte Arbeitsschritte), Archiv. Versionsnummer 0.36.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 419 von 419 bestanden (nur Doku und Versionsnummer geändert).

### v0.36.0 – schnellerer Start (21.11.2026)

**Vorgenommen:**
- Den Anfang beschleunigen (Tobias, Chat 24, beim Spielen des 3D-Tests: „am Anfang sehr lange warten … bis man die einzelnen Aufträge erledigt hat“).

**Fragen, die wir uns gestellt haben:**
- Wie viel Startgold? → 500 Gold (Tobias: „sozusagen als "Startkapital" - kann man später vermutlich auch geschichtlich ganz gut einbinden“); damit lassen sich gleich 2 Holzstämme dazukaufen (183 Gold je Stamm). Gilt nur für neue Spielstände; die Umwandlung sehr alter Spielstände (Startkapital vor Format 8) bleibt unberührt.
- Wie schnell verkaufen die Theken am Anfang? → Level 1–3 genau alle 15 Sekunden statt zufällig 15–25 (Tobias' Zahl) – je Theke 4 statt 3 Stück pro Minute, die 2 Start-Theken 480 statt 360 Stück pro Stunde. Im Laden steht dann „alle 15 Sekunden“ statt „alle 15–15“.
- Bilder pro Sekunde → im 3D-Test immer sichtbar (Claudes Vorschlag), im 2D-Spiel weiter nur im Testmodus.

**Gemacht:**
- `data/shop.js`: `START_GOLD` 500, `customerSeconds` Level 1–3 [15, 15]. `view/shop.js`: Text „alle 15 Sekunden“ bzw. „etwa alle 25–45 Sekunden“ (`secondsText`). `hud.js`/`main.js`: Bilder pro Sekunde im 3D-Test. Tests: Startgold, Tempo je Level, Kunden pro Stunde, Browser-Test (Start 500 Gold, Auffüllen kauft 2 Stämme dazu, Bilder pro Sekunde im 3D-Test).

**Geprüft:**
- `npm test`: 419 von 419 bestanden.
- Browser-Test in Tablet- und Handygröße: alle Prüfungen bestanden.

### v0.35.0 – 3D-Test, Teil 2: Tor, Bereich markieren, Fläche kaufen (21.11.2026)

**Vorgenommen:**
- Tobias' Test des 3D-Tests umsetzen: das falsch gedrehte Tor richten und, wie geplant, Bereich markieren und Fläche kaufen in 3D (Tobias: „Können wir Tor drehen und Bereich markieren, die Punkte als nächsten Schritt gemeinsam machen?“).

**Fragen, die wir uns gestellt haben:**
- Warum musste die Ware seitlich ins Tor? → Claude hatte das Burgtor in v0.34.0 um 90° gedreht, weil eine Probe-Ansicht das Modell schon gedreht gezeigt hatte. Kenneys Tor ist von sich aus in x-Richtung offen – genau wie das Band, das von Westen hineinfährt. Jetzt ungedreht (auch in der Grafik-Probe).
- Wie sieht man beim Verschieben, wo der Bereich war? → Er verschwindet an der alten Stelle, dort bleiben blasse Felder; die Vorschau (Häuser und Bänder halbdurchsichtig grün bzw. rot) zeigt die neue Stelle, darunter grüne bzw. rote Felder.
- Wo stehen die Schilder zum Flächenkauf? → Sie schweben vor dem Zaun, mittig zur Seite; sie wachsen mit der Entfernung weniger mit als die Schilder über den Gebäuden.
- Schneller Start (500 Gold, Theken alle 15 Sekunden) → kommt danach (v0.36.0, Tobias).

**Gemacht:**
- `kenney3d.js`: Tor ungedreht. `scene3d.js`: `syncArea` und `syncLand`, Auswahl eines Streifens. Steuerung ohne die Sperren aus v0.34.0 (`areaTool`, `landPurchase` entfernt).

**Geprüft:**
- `npm test`: 419 von 419 bestanden.
- Browser-Test in Tablet- und Handygröße: alle Prüfungen bestanden, neu im 3D-Test Bereich markieren, verschieben, drehen und Fläche kaufen (Screenshots `3d-8` bis `3d-11`) angesehen.

### v0.34.0 – 3D-Test, Teil 1: Level 1 in 3D spielen (21.11.2026)

**Vorgenommen:**
- Level 1 testweise in der neuen Grafik spielbar machen (Tobias, Chat 23: „sodass man evtl. das erste Level in dieser neuen Grafik spielen kann“), mit seinen Entscheidungen aus der Grafik-Probe: frei drehbar, Mittelalter, Spiel-Farben, eigene Häuser je Gebäude.

**Fragen, die wir uns gestellt haben:**
- Eigener Test-Spielstand oder Schalter für die echte Fabrik? → eigener Spielstand ab Level 1 (Tobias: A, „Ich will es erstmal testen, bevor wir die ganze Spielwelt in die "Neue Grafik" holen.“).
- Wie sieht das Versandportal aus? → Tobias wollte es erst herausnehmen; ohne Portal bleibt der Start aber stecken (die ersten Holzblöcke kommen nur übers Portal ins Laden-Lager). Dann: „sehr schlicht … mehr ein Torbogen … mit einem kleinem mythischen Schauer“ → Kenneys kleines Burgtor (Castle Kit, `wall-narrow-gate`) in warmem Steingrau mit violettem Schimmer und Funken. Kenneys Pakete lagen noch im Verlauf des Projekts, Tobias musste nichts neu hochladen.
- Wie kommt die 3D-Ansicht ins Spiel, ohne das 2D-Spiel zu belasten? → dieselbe Seite mit `?ansicht=3d`; `main.js` lädt die 3D-Ansicht (und three.js) nur dann nach. Die Steuerung bleibt dieselbe und fragt im 3D-Test die 3D-Kamera nach dem Feld unter dem Finger.
- Wie dreht man, ohne beim Bauen versehentlich zu drehen? → Ein Finger bleibt wie im 2D-Spiel (verschieben bzw. bauen), zwei Finger zoomen, verschieben und drehen; dazu Knöpfe ⟲ ⟳ und Tasten Q/E (je 45°, weich).

**Gemacht:**
- Neue Dateien `src/view3d/view3d.js`, `camera3d.js`, `scene3d.js`; Menü-Eintrag „🧊 3D-Test (Level 1)“ bzw. „🗺️ Zurück zur echten Fabrik (2D)“; eigener Spielstand (`useSaveSlot`), Anzeige „Lädt die Modelle …“, oben „· 3D-Test“; Kamera mit Neigung je nach Zoom und Startansicht um die Gebäude; Schilder über den Gebäuden (wie die 2D-Karte), Pfeile an den Anschlüssen, Vorschau beim Bauen (halbdurchsichtig grün/rot), Band-Vorschau, Auswahlrahmen, Hüpfen, Wasserrad; Zaun ums Grundstück, Bäume um die Welt; Gebäude ohne eigenes Haus als Steinhaus mit Dach in Reiterfarbe bzw. Beet. „Verschieben“ (Bereich) und Fläche kaufen sind im 3D-Test noch aus.
- Grafik-Probe: Das Portal im Mittelalter ist dort jetzt ebenfalls das Burgtor (der Brunnen `fountain-round` wurde entfernt).

**Geprüft:**
- `npm test`: 418 von 418 bestanden (neu: `tests/dreid.test.js`).
- Browser-Test in Tablet- und Handygröße: alle Prüfungen bestanden, neu der 3D-Test (`run3d`, Screenshots `3d-1-start` bis `3d-7-nah`) angesehen.

### v0.33.1 – Grafik-Probe, Teil 2 getestet (21.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Feedback zur Grafik-Probe, Teil 2 festhalten, damit es im neuen Chat weitergeht.

**Fragen, die wir uns gestellt haben:**
- Welche Richtung? → frei drehbare Kamera, Mittelalter, Spiel-Farben, eigene Häuser je Gebäude; konstant 60 Bilder pro Sekunde. Offen: das Versandportal und ob moderne Teile mittelalterlicher werden (ohne Greifarm).
- Wie weiter? → Level 1 testweise in der neuen Grafik spielbar machen; Plan im neuen Chat.

**Gemacht:**
- `STAND.md` (Status, Nächster Schritt, offene Frage 15, letzte Arbeitsschritte), `PLAENE.md` („Level 1 in der neuen Grafik – vorgemerkt“), Archiv. Versionsnummer 0.33.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 414 von 414 bestanden (nur Doku und Versionsnummer geändert).

### v0.33.0 – Grafik-Probe, Teil 2: Kenneys Modelle (20.11.2026)

**Vorgenommen:**
- Die Platzhalter der Grafik-Probe durch Kenneys 3D-Modelle ersetzen (Mittelalter: Fantasy Town Kit und Castle Kit, Modern: Factory Kit) und einen Schalter „Farben: Kenney ↔ Spiel“ einbauen (Tobias: „Ja lass uns beides probieren, damit ich alles sehen kann“).

**Fragen, die wir uns gestellt haben:**
- Wie kommen die Pakete ins Projekt? → Die eigene Umgebung mit kenney.nl hat Tobias bestätigt, aber kenney.nl lässt keine automatischen Programme zu; Tobias hat die drei Pakete selbst heruntergeladen und auf GitHub hochgeladen. Ins Projekt kommen nur die 51 gebrauchten Modelle (1,1 MB), die ZIP-Dateien nicht.
- Wie bekommen die Modelle andere Farben? → Alle Modelle eines Pakets nutzen eine gemeinsame Farbtafel; für „Farben: Spiel“ und die Holz-Bänder malt die Probe einzelne Felder einer Kopie nach (Helligkeit bleibt).
- Kenneys Kurven- und Abzweigteile passen in Farbe und Breite nicht zu den geraden Bändern → Kurven, Abzweige und Kreuzungen setzen sich aus „Armen“ zusammen.
- Wie bleiben die reinen Daten testbar? → Modell-Liste, Farbtafeln und Band-Stücke stehen in `src/probe/kenneyParts.js` ohne three.js.

**Gemacht:**
- `assets/kenney/` (je Paket Modelle, Farbtafel, Lizenz), `GLTFLoader` mit Hilfsdateien in `vendor/three-0.187.0/`, neue Dateien `src/probe/kenneyParts.js`, `models.js`, `kenney3d.js`; `world3d.js` baut Gebäude, Bänder und Umgebung daraus (bei Stil- oder Farbwechsel neu), `probe.js` lädt zuerst die Modelle („Lädt …“) und hat den Schalter „Farben“; auf dem Handy heißt der Kamera-Knopf nur „📐 Schräg“.
- Tests: Modelle und Lizenz im Projekt, Größe, verbaute Modelle ↔ Liste, Umfärben, Leucht-Tafel, Band-Stücke; Browser-Test mit Modellen, Farben-Schalter und drehendem Wasserrad bzw. Zahnrad.
- Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, `vendor/README.md`, Archiv. Versionsnummer 0.33.0.

**Geprüft:**
- `npm test`: 414 von 414 bestanden.
- Browser-Test (Tablet und Handy quer): 956 von 957 Prüfungen bestanden – rot war „Die Probe zeichnet laufend“ auf dem Tablet (0 Bilder/s): ohne Grafikchip braucht ein Bild mit den Modellen über eine Sekunde, und die Anzeige zählte langsame Bilder nur mit höchstens ¼ Sekunde. Behoben: Die Bilder pro Sekunde zählen jetzt nach der echten Zeit, der Test wartet bis zu 15 Sekunden auf die erste Zählung. Danach den Probe-Teil in Tablet- und Handygröße noch einmal laufen lassen: alle Prüfungen bestanden. Screenshots angesehen (Mittelalter und Modern, beide Farben, Abend, frei drehbar, Handy mit kurzem Kamera-Knopf).

### v0.32.1 – Grafik-Probe getestet, Kenney im nächsten Chat (20.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Test der Grafik-Probe festhalten (60–90 Bilder pro Sekunde auf dem Tablet) und den Ablauf für den nächsten Chat: auf „Bringe dich auf den aktuellen Stand“ nach den Kenney-Sachen fragen, Tobias gibt am PC die Freigabe, sonst lädt er die Pakete hoch.

**Fragen, die wir uns gestellt haben:**
- Warum ging die Freigabe nicht? → Auf dem Tablet zeigte die App, dass die Freigabe nur am PC geht.

**Gemacht:**
- `STAND.md` (Nächster Schritt mit genauem Ablauf), `PLAENE.md` („Grafik-Probe, Teil 2“), Archiv. Versionsnummer 0.32.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 405 von 405 bestanden (nur Doku und Versionsnummer geändert).

### v0.32.0 – Grafik-Probe, Teil 1 (20.11.2026)

**Vorgenommen:**
- Die Grafik-Probe nach dem Entwurf v0.32.0 (Tobias: „Passt alles so, du darfst loslegen.“).

**Fragen, die wir uns gestellt haben:**
- Wie kommen Kenneys Modelle ins Projekt? → kenney.nl ist in der Arbeitsumgebung gesperrt; die vorgeschlagene Freigabe wurde abgelehnt, npm hat nur inoffizielle Kopien. Teil 1 deshalb mit Platzhalter-Gebäuden; Tobias entscheidet den Weg.
- Wie kommt three.js ohne Build-Schritt ins Spiel? → unverändert in `vendor/three-0.187.0/` (Version im Ordnernamen), Import-Map nur in `grafik-probe.html`.
- Wie bleiben Spiel und Probe beim Laden zusammen? → `tools/set-version.mjs` schreibt die Import-Map auch in `grafik-probe.html`.
- Läuft die Probe nach den echten Regeln? → Ja: `src/probe/factory.js` baut die Fabrik mit `src/core` und rechnet in festen Takten; die Waren stehen dort, wo sie auch im 2D-Spiel stehen.
- Auf dem Handy verdeckten Leiste und Hinweis die Fabrik → mehr Welt in der Schräg-Ansicht auf niedrigen Bildschirmen, Hinweis mit ✕.

**Gemacht:**
- `grafik-probe.html`, `src/probe/factory.js`, `src/probe/world3d.js`, `src/probe/probe.js`, `vendor/` mit three.js r187 und Lizenz; Menü-Eintrag „🎨 Grafik-Probe“ (`index.html`, `hud.js`, `main.js`); `tools/set-version.mjs`.
- Tests: neue Datei `tests/grafikprobe.test.js` (7 Tests); Browser-Test `runProbe` in Tablet- und Handygröße.
- Doku: `SPIEL.md`, `STAND.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: alle bestanden. Browser-Test: alle Prüfungen bestanden (auch die Probe in Tablet- und Handygröße), Screenshots angesehen. Im Test ohne Grafikchip zeichnet die Probe nur etwa 5 Bilder pro Sekunde – wie flüssig sie wirklich ist, zeigt erst Tobias' Tablet.

### v0.31.1 – Grafik-Probe geplant (20.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die Grafik-Fragen festhalten (Probe jetzt, sehen „was alles möglich ist“, Mittelalter – notfalls modern, Sound später) und den Plan für die Grafik-Probe schreiben.

**Fragen, die wir uns gestellt haben:**
- A (Bilder in Schrägansicht) oder B (echtes 3D)? → Mit three.js ist der Clash-of-Clans-Look eine Kamera-Einstellung; die Probe zeigt beides zum Umschalten.
- Kommen wir an die Bausteine? → three.js über npm: ja. kenney.nl: in der Arbeitsumgebung gesperrt – Freigabe erst nach Tobias' OK anfragen.

**Gemacht:**
- `PLAENE.md`: Entwurf v0.32.0 „Grafik-Probe“ mit 4 Fragen. `STAND.md`, Archiv. Versionsnummer 0.31.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 398 von 398 bestanden (nur Doku und Versionsnummer geändert).

### v0.31.0 – Level 13 „Die Glashütte“ (20.11.2026)

**Vorgenommen:**
- Level 13 nach dem Entwurf v0.30.3 mit Tobias' Änderungen: Fläschchen 30 s, der Ofen heißt schon ab Spielbeginn „Ofen“. Mörser (Steinplatte + 3 Holzstäbe) für Level 14 festhalten. Danach Tobias' Frage zur 3D-Grafik beantworten.

**Fragen, die wir uns gestellt haben:**
- Wie nimmt der Ofen Sand? → Wie die Erntebank mehrere Pflanzen: `inputs` mit Holzstamm und Sand, je 100 Stück in 15 Minuten. Sand-Knöpfe gibt es erst, wenn Sand freigeschaltet ist; bis Level 12 sieht der Ofen aus wie bisher (auch der Status ohne Rohstoff-Namen).
- Muss das Spielstand-Format steigen? → Nein: Rohstoff-Gebäude speichern ihren Rohstoff schon (seit v0.17.0); ein alter Kohlenmeiler lädt als Ofen.
- Wie kommt die 6. Theke auf Level 13? → `COUNTERS.levels` (ab welchem Level), `buyCounter` antwortet 'level'; die Ansicht zeigt „🔒 Ab Level 13 · 150.000 🪙“.
- Wie erfährt man, dass der Ofen jetzt Glas macht? → Das Level-Fenster und die Aufstiegsmeldung nennen „♨️ Ofen: Glas aus Sand“ und „⚖️ Theke 6 kaufen (150.000 Gold)“.
- Der Browser-Test fand abgeschnittene Knöpfe im Ofen-Fenster („🧺 [Bild] kaufen · 1.100 🪙“) → bei zwei kaufbaren Rohstoffen steht vorne nur das Warenbild.

**Gemacht:**
- Datentabellen: Ofen (`kohlenmeiler`, Name „Ofen“, Tipp), Sand, Glas, Fläschchen (Rezept der Schmiede, `level: 13`, 30 s), Level 13 mit Geschichte und 4 Aufträgen, Laden für Level 13, 6. Theke 150.000 ab Level 13; Level-9-Geschichte „Holzkohle aus dem neuen Ofen“.
- `market.js` (`counterLevel`, Theken-Plätze mit Level), `shop.js` (Ansicht), `controller.js` (Kaufen-Knöpfe), `buildingInfo.js` („je Pflanze“ nur bei Pflanzen), `production.js` (Status), `levels.js` (Ankündigung), `itemArt.js` (Sandsack, Glasklumpen, Fläschchen mit Korken).
- Tests: neue Datei `tests/glashuette.test.js` (20 Tests), angepasst: höchstes Level 13, Theken (6. ab Level 13), Erfahrung je Level, Ofen-Daten; Browser-Test mit Level 13 (Screenshots `24a` bis `24e`).
- Doku: `SPIEL.md`, `STAND.md`, `TECHNIK.md`, Archiv; Überlegung zur Grafik in `PLAENE.md`.

**Geprüft:**
- `npm test`: alle bestanden. Browser-Test in Tablet- und Handygröße: alle Prüfungen bestanden, Screenshots angesehen (Ofen leer mit zwei Rohstoffen, Ofen mit Sand, Schmiede auf Fläschchen, Theken auf Level 13).

### v0.30.3 – Antworten zum Tränke-Kapitel, Entwurf Level 13 (19.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die 6 Fragen aus v0.30.2 festhalten (Ofen, Fläschchen in der Schmiede, Mörser auf Level 14 nicht 1 : 1 und auf Level 15 eine Maschine zum Zerkleinern, Tinktur später, kein Reiter „Tränke“, 10.000 Gold) und den Entwurf für Level 13 schreiben.

**Fragen, die wir uns gestellt haben:**
- Wie viel Glas bringt ein Sack Sand? → Wie der Holzstamm im Ofen 100 Stück in 15 Minuten – dann gelten für beide Rohstoffe dieselbe Menge und Zeit, wie bei der Erntebank.
- Was kostet Sand? → 1.100 Gold (teurer als Kamillensamen mit 830), Glas 12, Fläschchen 72 – die Regeln +9 % und +20 % bleiben.
- „eine Holzplatte und 3 Holzstäbe“ für den Mörser, aber davor „Steinplatte und Holzstab“? → als Frage für Level 14 an Tobias.

**Gemacht:**
- `PLAENE.md`: Tobias' Antworten wörtlich, Entwurf Level 13 „Die Glashütte“ mit 4 Fragen; Plan v0.30.2 als beantwortet markiert. `SPIEL.md`: Ausblick und Leitlinie. `ENTSCHEIDUNGEN.md`, `STAND.md`, Archiv. Versionsnummer 0.30.3, Spiel unverändert.

**Geprüft:**
- `npm test`: 378 von 378 bestanden (nur Doku und Versionsnummer geändert).

### v0.30.2 – Tränke-Kapitel: alte Maschinen statt neuer (19.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zum Entwurf v0.30.1 festhalten: keine neue Maschine je Level, alte Maschinen bekommen neue Funktionen; Kohlenmeiler → „Ofen“ mit Sand → Glas ab Level 13; Fläschchen in einer alten Maschine; Level 14 der Mörser als Ware, Level 15 als Maschine (Kräuter, Kohle, Sand → Staub); Grundzutat aus Fläschchen + Kräutermischung, dann der erste Zaubertrank; Linse → Lupe/Fernrohr gut. Weiter im nächsten Chat.

**Fragen, die wir uns gestellt haben:**
- Lässt sich das so bauen? → Ja: Einstellungen ab einem Level gibt es schon (Wundverband, Reißbrett), Rohstoff-Gebäude mit mehreren Rohstoffen auch (Erntebank).
- Eisenblech und Eisenstangen „in der Feinschmiede“? → Die macht die Schmiede; im Plan als Frage an Tobias.

**Gemacht:**
- `PLAENE.md`: überarbeiteter Plan mit Tobias' Worten, Claudes Einschätzung und 6 Fragen; der Entwurf v0.30.1 ist als überholt markiert. `SPIEL.md`: neue Leitlinie. `ENTSCHEIDUNGEN.md`, `STAND.md` (zeigt wieder 3 Arbeitsschritte – seit v0.30.0 standen dort versehentlich nur 2), Archiv. Versionsnummer 0.30.2, Spiel unverändert.

**Geprüft:**
- `npm test`: 378 von 378 bestanden (nur Doku und Versionsnummer geändert).

### v0.30.1 – Lager getestet, Entwurf Tränke-Kapitel (19.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.30.0 festhalten („Das größere Lager ist getestet und funktioniert“) und den Entwurf für das Tränke-Kapitel ab Level 13 schreiben.

**Fragen, die wir uns gestellt haben:**
- Wie fängt das Kapitel an? → Wieder einfach wie Level 1 und 7: Level 13 nur Sand, Glas und Fläschchen; die ersten Tränke mit Level 14, der Alchemist mit Level 15 (Tobias: „erst um Level 15“).
- Wohin mit den neuen Gebäuden (höchstens 4 je Reiter)? → Sandwäsche und Glashütte in „Stein“ (2 Plätze frei), Glasbläserei, Trankküche, Mörser und Alchemistenlabor in den neuen Reiter „Tränke“ – reicht bis Level 15.
- Passen 6 Reiter auf das Handy? → Mit Namen nicht (5 Reiter reichen auf 844 Bildpunkten schon bis 822). Vorschlag: auf allen Handys nur der Name des geöffneten Reiters.

**Gemacht:**
- Entwurf in `PLAENE.md` (Gesamtbild 13–18, Level 13 im Detail, 5 Fragen). `STAND.md`, Archiv. Versionsnummer 0.30.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 419 von 419 bestanden (nur Doku und Versionsnummer geändert).

### v0.30.0 – Laden-Lager vergrößern (19.11.2026)

**Vorgenommen:**
- Entwurf v0.30.0 mit Tobias' Antworten (Chat 21): +100 Plätze je Ausbau, der erste 5.000 Gold, jeder weitere 2.500 mehr, 10 Ausbauten (das Lager verdoppelt sich auf 2.000), ab Level 7.

**Fragen, die wir uns gestellt haben:**
- Wo steht der Knopf? → Oben im Reiter „Lager“ des Ladens, in einem Kasten mit der Größe des Lagers; darunter wie bisher die Waren.
- Was sieht man unter Level 7 bzw. ganz ausgebaut? → „🔒 Ab Level 7 kannst du es vergrößern: je +100 Plätze, der erste Ausbau kostet 5.000 🪙.“ bzw. „Ganz ausgebaut (10 von 10 Ausbauten).“ – ohne Knopf.
- Zählt der Ausbau auch für das Versandportal, das Ernten und den Händler? → Ja, alles fragt `storageCapacity`, das die Ausbauten mitzählt.
- Spielstand? → Format 18 mit `storageUpgrades`; ältere Spielstände beginnen mit 0, sonst bleibt alles gleich.

**Gemacht:**
- `data/shop.js`: `STORAGE_UPGRADE` (100, 5.000, 2.500, 10, Level 7). `core/shop.js`: `storageCapacity` zählt die Ausbauten mit; `storageUpgrades`, `storageUpgradePrice`, `nextStorageUpgrade`, `storageUpgradeBlocker`, `buyStorageUpgrade`. `core/state.js`: neues Spiel mit 0 Ausbauten. `core/save.js`: Format 18, Umwandlung und Prüfung (0 bis 10).
- `view/shop.js`: Kasten „📦 Laden-Lager: … Plätze“ mit „Ausbau 1 von 10: +100 Plätze (1.000 → 1.100)“, Knopf „📦 Vergrößern · 5.000 🪙“, „Dir fehlen noch …“, Rückfrage („Danach hast du noch … Gold“) und Meldung „Laden-Lager vergrößert – jetzt 1.100 Plätze“. `style.css`: Kasten.
- Tests: neue Datei `lager.test.js` (13 Tests), `theken.test.js` auf Format 18; Browser-Test: Lager auf Level 1 gesperrt, auf Level 12 ein Ausbau per Touch mit Rückfrage. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv. Der älteste Absatz zu Tobias' Fabrik (11.11.2026) ist aus `STAND.md` wörtlich nach `GESPRAECHE.md` gewandert, damit `STAND.md` unter der Größengrenze bleibt.

**Geprüft:**
- `npm test`: 378 von 378 bestanden. Browser-Test in Tablet- und Handygröße und auf dem schmalen Handy: alle 862 Prüfungen bestanden (im ersten Lauf fielen nur die zwei alten Prüfungen durch, die die Spielstand-Formatnummer 17 erwarteten – auf 18 angepasst). Screenshots angesehen: Lager auf Level 1 mit „🔒 Ab Level 7“, Ausbau-Kasten mit Knopf, Rückfrage, danach 1.100 Plätze und „Dir fehlen noch …“ für den nächsten Ausbau (7.500), auf Tablet und Handy.

### v0.29.0 – Level 12 „Die Apotheke“ (18.11.2026)

**Vorgenommen:**
- Entwurf v0.29.0 mit Tobias' Antworten (Chat 21): Apotheke im Reiter „Werkstatt“ (die Tränke bekommen später einen eigenen Reiter), Aufstieg 7.500 Gold, Reißbrett mit 60 s „erstmal versuchen“, die Kleinigkeit mit den Reitern auf schmalen Handys.

**Fragen, die wir uns gestellt haben:**
- Die 6. Theke? → Tobias: erst mit Level 13 für 150.000 Gold – kommt mit Level 13, nicht in dieser Version.
- Das größere Laden-Lager (Tobias' neue Idee)? → Eigener Schritt mit Plan (Entwurf v0.30.0), weil Preis, Anzahl und Spielstand-Format zu klären sind.
- Wie passen 5 Reiter auf ein 740 breites Handy? → Unter 820 Bildpunkten Breite zeigt nur der geöffnete Reiter seinen Namen, die anderen ihr Warenbild (gesperrte blass, ohne Schloss). Die Regel steht am Ende von `style.css`, damit sie die Regeln für niedrige Bildschirme überschreibt (sonst wirkte der kleinere Abstand nicht).

**Gemacht:**
- `data/items.js`: Kamillensamen (830, ab Level 12), Kamille, Kamillenblüte (20), Kräutermischung (216), Kamillenkissen (216), Heilpäckchen (504), Reißbrett (1.408). `data/recipes.js`: drei Rezepte der Apotheke (20 / 20 / 30 s), Reißbrett in der Schreibstube (60 s, `level: 12`). `data/buildings.js`: Kamille im Beet und in der Erntebank, Schreibstube mit 3 Einstellungen, Apotheke (Level 12, Reiter „Werkstatt“, 1 Verstärkte Holzplatte + 1 Gewichtstein). `data/levels.js`: Level 12 (7.500 Gold, ohne Geschenk, Apothekerin Klara). `data/shop.js`: Laden auf Level 12 wie Level 7 bis 11.
- `view/itemArt.js`: Bilder für Kamillenblüte (drei Köpfchen mit gelber Mitte), Kräutermischung (Holzschale mit Blüten), Kamillenkissen (Leinenkissen mit Blüte), Heilpäckchen (verschnürtes Päckchen mit grünem Kreuz und Schafgarbenzweig), Reißbrett (Brett mit Ofenplan, Reißschiene und Zirkel); die Kamille im Beet hat eine kräftig gelbe Mitte. `style.css`: Reiter auf schmalen Handys.
- Tests: neue Datei `apotheke.test.js` (17 Tests), bestehende auf Level 12 umgestellt; Browser-Test mit Level 12 und einem schmalen Handy (740 × 360). Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv (dazu Entwurf v0.30.0 „Laden-Lager vergrößern“).

**Geprüft:**
- `npm test`: 365 von 365 bestanden. Browser-Test in Tablet- und Handygröße und auf einem schmalen Handy (740 × 360): alle 846 Prüfungen bestanden (im ersten Lauf fiel nur die alte Level-11-Prüfung des Reiters „Werkstatt“ durch, weil dort jetzt die gesperrte Apotheke steht – Prüfung angepasst). Screenshots angesehen: Level-12-Fenster mit Klara, Reiter „Werkstatt“ mit drei Gebäuden (Tablet, Handy, schmales Handy nur mit dem Namen des offenen Reiters), Apotheke mit Heilpäckchen, Schreibstube mit Reißbrett, Beet mit vier Samen; die neuen Warenbilder groß und in Bandgröße.

### v0.28.1 – Rückmeldung zu Level 11, Plan für Level 12 (17.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.28.0 festhalten (Level 11 läuft, alle Gebäude gebaut, Platz zu etwa 60 % belegt, etwa 60.000 Gold, Kräuterstraße noch nicht gebaut) und die nächsten Schritte nennen.

**Fragen, die wir uns gestellt haben:**
- Wohin mit der Apotheke? → „Erde“ ist voll, ein 6. Reiter passt auf dem Handy nicht (gemessen: die 5 Reiter reichen bis 812 von 844 Bildpunkten). Vorschlag „Werkstatt“, Alternative eigener Reiter mit schmaleren Reitern – Frage an Tobias.
- Nebenbei gemessen: Auf einem 740 Bildpunkte breiten Handy ragt der Reiter „Werkstatt“ über den Rand → im Entwurf v0.29.0 vorgemerkt.

**Gemacht:**
- Entwurf v0.29.0 – Level 12 „Die Apotheke“ in `PLAENE.md` (Kamille, Apotheke, Reißbrett, Aufstieg 7.500 Gold, 4 Aufträge, 4 Fragen). `STAND.md`, Archiv. Versionsnummer 0.28.1, Spiel unverändert.

**Geprüft:**
- `npm test`: 348 von 348 bestanden (nur Doku und Versionsnummer geändert).

### v0.28.0 – Level 11 „Die Uhrmacherei“ (14.11.2026)

**Vorgenommen:**
- Entwurf v0.28.0 mit Tobias' Änderungen (Chat 20): keine Geschenke mehr ab Level 11, je 1 Minute pro Stück, Aufstieg 5.000 Gold; Uhrmacherei im Reiter „Werkstatt“, Baukosten 1 Zirkel + 1 Uhrwerk.

**Fragen, die wir uns gestellt haben:**
- Was zeigen Level-Fenster und Meldung ohne Geschenk? → Kein „Gratis im Laden-Lager“ und keine Zeile „🎁 Gratis“; „Ort & Level“ sagt „bis Level 10 auch zu Beginn einen Rohstoff gratis“.
- Passt der Reiter „Werkstatt“ mit 2 Gebäuden aufs Handy? → Ja (Browser-Test misst es).

**Gemacht:**
- `data/items.js`: Räderuhr (570), Kastenschloss (1.296), Sternenuhr (1.105). `data/recipes.js`: drei Rezepte der Uhrmacherei, je 60 s. `data/buildings.js`: Uhrmacherei (Level 11, Reiter „Werkstatt“). `data/levels.js`: Level 11 (5.000 Gold, ohne Geschenk). `data/shop.js`: Laden auf Level 11 wie Level 7 bis 10.
- `main.js`: Meldung beim Aufstieg ohne „Gratis“, wenn es kein Geschenk gibt. `view/levels.js`: Text in „Ort & Level“. `view/itemArt.js`: Bilder für Räderuhr (Gehäuse mit Zifferblatt und zwei Gewichten), Kastenschloss (Schlosskasten mit Schlüssel), Sternenuhr (blaues Zifferblatt mit Sonne, Mond und Sternen).
- Tests: neue Datei `uhrmacherei.test.js` (13 Tests), bestehende auf Level 11 umgestellt (Geschenke nur bis Level 10); Browser-Test mit Level 11. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 348 von 348 bestanden. Browser-Test in Tablet- und Handygröße: alle 787 Prüfungen bestanden; Screenshots angesehen (Level-11-Fenster ohne Geschenk, Reiter „Werkstatt“ mit Schreibstube und Uhrmacherei auf dem Handy, Uhrmacherei mit Sternenuhr und den beiden anderen Einstellungen).

### v0.27.1 – Rückmeldung zu Level 10, Plan für Level 11 (14.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.27.0 festhalten („sieht sehr gut aus und fühlt sich auch gut an“, alle vier neuen Streifen gekauft) und seinen Wunsch, Level 11 noch in dieser Session zu bekommen.

**Fragen, die wir uns gestellt haben:**
- Wohin mit der Uhrmacherei? → Reiter „Werkstatt“ neben der Schreibstube; „Eisen“ hat schon 4 Gebäude.
- Was kostet sie? → 1 Zirkel + 1 Uhrwerk (921 Gold, unter der Grenze von 960).

**Gemacht:**
- `docs/archiv/PLAENE.md`: Entwurf v0.28.0 (Level 11 „Die Uhrmacherei“) mit 3 Fragen. `docs/STAND.md`: Status, Tobias' Fabrik (Screenshot 22:49), nächste Schritte, neuer Arbeitsschritt oben (v0.26.0 fällt aus der Liste). `docs/SPIEL.md`: Ausblick Level 11. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt.

### v0.27.0 – Level 10 „Das Spital“ und mehr Fläche (14.11.2026)

**Vorgenommen:**
- Entwurf v0.27.0 (Tobias, Chat 20: „Ein Streifen gerne 2000 Gold … Ja weiter rauszoomen soll gehen … Ja, darfst du … Ja, gerne beides zusammen“): Level 10 mit Schafgarbe und Wundverband, ab Level 10 ein Streifen Fläche mehr je Seite für 2.000 Gold, weiter herauszoomen. Dazu Tobias' Ärger beim Hereinzoomen: Das Infofenster verdeckt Gebäude am rechten Rand.

**Fragen, die wir uns gestellt haben:**
- Wie wächst die Welt, ohne dass Tobias' Fabrik verrutscht? → Die Welt hat seit v0.10.2 ihre eigene Ecke; beim Aufstieg rückt sie an jeder Seite 4 Felder nach außen, Gebäude und Bänder behalten ihre Felder. Kein neues Spielstand-Format: Beim Laden wird die Welt nur nachgezogen, wenn sie für das Level zu klein ist.
- Wie viel herauszoomen? → So weit, dass die ganze Welt mit etwas Rand ins Bild passt, höchstens bis 0,12. Gemessen: Tablet im Browser-Test (Karte 1280 × 756) reicht 0,35, Handy quer (844 × 350) braucht 0,15.
- Was genau stört am Hereinzoomen? → Rückfrage an Tobias: „Infofenster verdeckt“. Deshalb lässt sich die Karte rechts so weit über den Rand schieben, wie das Infofenster breit ist.
- Soll die Kräuterstube den Wundverband schon auf Level 8 und 9 anbieten? → Nein, ohne Schafgarbe wäre das verwirrend: Rezepte bekommen ein eigenes Level.

**Gemacht:**
- `data/land.js`: `LAND_MORE` (Level 10: 1 Streifen, 2.000 Gold). `land.js`: `stripsPerSide`, `worldForLevel`, `fitWorldToLevel`, `landMoreAt`, `stripPrice` (Preis nach der Nummer des Streifens an der Seite). `levels.js`: Aufstieg lässt die Welt wachsen (`moreLand`), `recipeLevel` / `isRecipeUnlocked`, `unlocksOf` mit neuen Rezepten, `itemLevel` nach Rezept- und Pflanzen-Level. `save.js`: Welt beim Laden nachziehen.
- `data/items.js`: Schafgarbensamen (660), Schafgarbe, Schafgarbenblüte (16), Wundverband (252). `data/buildings.js`: Beet und Erntebank mit Schafgarbe, Kräuterstube mit 3. Einstellung. `data/recipes.js`: Wundverband (ab Level 10). `data/levels.js`: Level 10. `data/shop.js`: Laden auf Level 10 wie Level 7 bis 9.
- `view/camera.js`: `minZoom`, `FLOOR_ZOOM`, `padRight`. `main.js`: Platz rechts für das Infofenster, nach dem Aufstieg mit mehr Fläche die ganze Welt zeigen, Meldung mit Hinweis auf die Schilder. `view/levels.js`: „Neu“ nennt neue Rezepte und mehr Fläche. `view/controller.js`: Infofenster „Fläche kaufen“ nennt die Preise. `view/buildingInfo.js`: gesperrte Rezepte nicht unter „Umstellen auf“. `view/itemArt.js`, `view/renderer.js`: Bilder für Schafgarbe, Blüten, Wundverband.
- Tests: neue Datei `spital.test.js` (16 Tests), Kamera-Tests (herauszoomen bis die Welt passt, `padRight`), bestehende Tests auf Level 10 umgestellt; Browser-Test mit Level 10, neuer Fläche, Zoom und Infofenster. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 335 von 335 bestanden. Browser-Test in Tablet- und Handygröße: alle 755 Prüfungen bestanden; Screenshots angesehen (Level-10-Fenster mit Agnes' Auftrag, ganze Welt nach dem Aufstieg mit dem Schild „＋ 2.000“, ganz herausgezoomt auf dem Handy, 3. Streifen rechts gekauft, Beet mit drei Samen, Kräuterstube mit Wundverband, rechter Rand neben dem Infofenster).

### v0.26.1 – Rückmeldung zu Level 9, Plan für Level 10 mit mehr Fläche (14.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu Level 9 festhalten (Chat 20: „sehr gut gelungen mit dem neuen Reiter“, Techbaum „sehr gut“) und seinen Wunsch, ab Level 10 neue Fläche kaufen zu können („Aktuell wird es mit dem Platz ein wenig eng“).

**Fragen, die wir uns gestellt haben:**
- Wie viel Fläche mehr? → Wie bisher in Streifen von 4 Reihen: ab Level 10 je Seite einer mehr, bis 46 × 38 (gut 50 % mehr). Preis 1.000 Gold je Streifen (bisher 170), Platzhalter.
- Passt die größere Fläche aufs Tablet? → Ohne Vollbild steht die Karte schon bei 38 × 30 fast an der Zoom-Grenze; deshalb soll man weiter herauszoomen dürfen.
- Was bringt Level 10 sonst? → Wie im Entwurf aus v0.25.1: Schafgarbe, Wundverband; dazu Aufstieg 2.000 Gold, 1 Schafgarbensamen als Geschenk, 4 Aufträge (2.116 Erfahrung).

**Gemacht:**
- `docs/archiv/PLAENE.md`: Entwurf v0.27.0 mit 4 Fragen. `docs/STAND.md`: Status, Tobias' Fabrik (Screenshot vom 14.11.2026), nächste Schritte, offene Fragen 3 und 9, neuer Arbeitsschritt oben. `docs/SPIEL.md`: Ausblick Level 10. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt.

### v0.26.0 – Level 9 „Die Schreibstube“ (14.11.2026)

**Vorgenommen:**
- Level 9 nach dem Entwurf aus v0.25.1 (Tobias, Chat 19: „Das hört sich alles sehr gut an und macht auch Sinn … Wenn du willst, kannst du direkt anfangen mit Level 9.“): Kohlenmeiler, Schreibstube, Holzkohle, Zeichenbrett, Reißzeug.

**Fragen, die wir uns gestellt haben:**
- Wo stehen die neuen Gebäude in der Bauleiste? → Ein Test hält seit v0.18.0 fest: höchstens 4 Gebäude je Reiter, sonst passen sie nicht aufs Handy (gemessen: die Schreibstube ragte 38 Pixel über den Rand). Der Kohlenmeiler kommt als 4. Gebäude in „Holz“, die Schreibstube in einen neuen Reiter **„Werkstatt“** (ziegelrot) für die Werkzeug-Maschinen ab Level 9 – später auch die Uhrmacherei.
- Passen 5 Reiter aufs Handy? → Auf Level 1 nicht ganz (4 gesperrte Reiter mit Bild und Schloss). Seitdem ersetzt das Schloss bei gesperrten Reitern das Warenbild.
- Welcher Rohstoff als Geschenk? → Level 9 bringt keinen neuen; 1 Holzstamm für den ersten Kohlenmeiler.
- Wie viel Erfahrung? → 4 Aufträge mit Waren aus beiden Bereichen (Holzkohle, Zeichenbretter, Reißzeuge, Heilverbände), zusammen 1.657 – etwas mehr als Level 8 (1.305), weniger als Level 6 (1.840). Aufstieg 1.670 Gold (+340 wie die Schritte davor).

**Gemacht:**
- `data/items.js`: Holzkohle (2), Zeichenbrett (355), Reißzeug (818). `data/recipes.js`: Zeichenbrett, Reißzeug. `data/buildings.js`: Kohlenmeiler (Rohstoff-Gebäude, Vorrat 3), Schreibstube (2 Eingänge), Reiter „Werkstatt“ mit eigener Farbe. `data/levels.js`: Level 9. `data/shop.js`: Laden auf Level 9 wie Level 7 und 8.
- `view/itemArt.js`: Bilder für Holzkohle (zwei Brocken), Zeichenbrett (Holzrahmen mit Leinen und Hausplan), Reißzeug (Lederetui mit Zirkel und Kohle). `style.css`: gesperrter Reiter zeigt das Schloss statt des Bildes.
- Tests: neue Datei `schreibstube.test.js` (17 Tests), bestehende auf Level 9 und 5 Reiter umgestellt; Browser-Test mit Level 9. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 317 von 317 bestanden. Browser-Test in Tablet- und Handygröße: alle 713 Prüfungen bestanden; Screenshots angesehen (5 Reiter auf dem Handy auf Level 1, Level-9-Fenster mit Konrads Auftrag, Kohlenmeiler mit 1 Holzstamm → 100 Holzkohle, Schreibstube mit Reißzeug und „Umstellen auf Zeichenbrett“).

### v0.25.1 – Entwurf Level 9–12 (13.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wunsch: „Du kannst mir gerne mal einen Entwurf schreiben für die Level 9 bis 12“ – mit seinen Vorgaben (Werkzeuge nicht stillstehen lassen, 2 Eingänge, 1–2 weitere Kräuter für Tränke, Holzkohle als Randidee).

**Fragen, die wir uns gestellt haben:**
- Wie wachsen Werkzeuge und Kräuter nebeneinander? → Die Level wechseln sich ab (9 und 11 Werkzeuge, 10 und 12 Kräuter), die Aufträge verlangen Waren aus beiden Bereichen.
- Was wird aus den Werkzeug-Endprodukten? → Zirkel ins Reißzeug und in die Sternenuhr, Uhrwerk in Räder- und Sternenuhr, Gewichtstein in die Räderuhr, Schlüssel und Vorhängeschloss ins Kastenschloss, Verstärkte Holzplatte ins Zeichenbrett (mit Flachsfasern).
- Wo kommt die Holzkohle hin? → Kohlenmeiler (Rohstoff-Gebäude, 1 Holzstamm → 100 Holzkohle) ab Level 9; zuerst fürs Reißzeug, später für Glas (Tränke) und vielleicht Stahl.

**Gemacht:**
- `docs/archiv/PLAENE.md`: Entwurf Level 9–12 mit Rezepten, Werten (+20 % je Stufe) und 5 Fragen. `docs/STAND.md`: Status, nächster Schritt, offene Frage 14, neuer Arbeitsschritt oben (v0.24.0 fällt aus der Liste). `docs/SPIEL.md`: Ausblick Level 9–13. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.25.0 – Kunden-Tempo angeglichen (13.11.2026)

**Vorgenommen:**
- Entwurf v0.25.0 (Tobias, Chat 19: „Ja, darfst du gerne so umsetzen.“): je Theke Level 4–6 alle 25–45 Sekunden ein Kunde, ab Level 7 alle 45–60; Level 1–3 bleibt.

**Fragen, die wir uns gestellt haben:**
- Wie trägt man Tobias' Zahlen ein? → Die Datentabelle nennt je Level direkt die Sekunden (`customerSeconds: [45, 60]`) statt Stück pro Minute mit Streuung – Tobias' Bereiche sind nicht gleichmäßig um einen Mittelwert verteilt (25–45, 45–60).
- Braucht der Spielstand ein neues Format? → Nein. Laufende Kunden-Takte laufen ab und folgen dann dem neuen Tempo.

**Gemacht:**
- `data/shop.js`: `customerSeconds` je Level, `CUSTOMERS` ohne Streuung. `shop.js`: `customerSecondsFor`. `market.js`: Abstand der Kunden aus der Tabelle (`customerRange`, `customerSeconds`, `perCounterMinute`). `view/shop.js`: Kauf-Karte „eigene Kunden: alle 45–60 Sekunden einer“, Rückfrage mit den Sekunden.
- Tests (`theken.test.js`) auf die neuen Zeiten umgestellt (Level 8 mit 4 Theken etwa 274 Stück pro Stunde), Browser-Test prüft die Texte. Doku: `STAND.md`, `SPIEL.md` (Kunden, Ausblick: drei Bereiche parallel), `TECHNIK.md`, Archiv; dazu Tobias' Bild vom Techbaum (offene Frage 14).

**Geprüft:**
- `npm test`: 300 von 300 bestanden. Browser-Test in Tablet- und Handygröße: alle 681 Prüfungen bestanden; Screenshots angesehen (Theken-Reiter „alle 45–60 Sekunden“, Kauf-Karte, Rückfrage). Eine Prüfung war vom laufenden Verkauf abhängig („Dir fehlen noch 1.000“ – ein Kunde hatte gerade 1 Gold gebracht, es stand 999 da); sie verträgt das jetzt.

### v0.24.1 – Kunden schneller, danach der Techbaum (13.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.24.0 festhalten (Regel „Nichts darf verloren gehen“) und den nächsten Schritt entwerfen.

**Fragen, die wir uns gestellt haben:**
- Was heißt „Zeiten angleichen“ in Zahlen? → Je Theke kommt Level 4–6 alle 25–45 Sekunden ein Kunde (vorher 30–50), ab Level 7 alle 45–60 (vorher 60–100); Level 1–3 bleibt bei 15–25. Ab Level 7 verkauft eine Theke damit etwa 1,1 statt 0,75 Stück pro Minute; Tobias' 4 Theken etwa 274 statt 180 Stück pro Stunde.
- Was meint Tobias mit den „überproportional vielen Zirkeln“? → Claudes Lesart (noch zu bestätigen): Ab Level 7 verlangt nichts mehr Werkzeug-Waren, die Straßen laufen aber weiter. Gehört in die Planung von Level 9.

**Gemacht:**
- `docs/STAND.md`: Status, Tobias' Fabrik (4 Theken, 6.000 Gold), neue Reihenfolge der nächsten Schritte (Tempo, Techbaum ab Level 9; Tester, Bereich kopieren und Weiche nach hinten), offene Fragen 1 und 14, neuer Arbeitsschritt oben (v0.22.3 fällt aus der Liste). `docs/SPIEL.md`: Ausblick Level 9. `docs/archiv/PLAENE.md`: Entwurf v0.25.0. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.24.0 – Theken kaufen, langsamer verkaufen (13.11.2026)

**Vorgenommen:**
- Entwurf „Theken kaufen, langsamer verkaufen“ (freigegeben in Chat 17) mit Tobias' runderen Preisen aus Chat 19: „Wir können mit v24 anfangen, aber lass uns die Thekenpreise noch etwas mehr runden. Die dritte für 15.000, die vierte für 35.000 und die fünfte für 70.000.“ Eine 6. Theke kommt später, Preis offen.

**Fragen, die wir uns gestellt haben:**
- Wie oft kommen die Kunden einer Theke? → Jeder kauft 1 Stück (wie im Entwurf „ein Kunde, der 1 Stück kauft“); je Theke im Schnitt alle 20 / 40 / 80 Sekunden (Level 1–3 / ab 4 / ab 7), 25 % früher oder später – also alle 15–25, 30–50, 60–100 Sekunden. Das ergibt genau Tobias' Tempo (2 Theken zusammen 6 / 3 / 1,5 pro Minute).
- Wie sieht die 6. Theke aus, solange sie keinen Preis hat? → Die Ansicht zeigt immer 6 Plätze (2 × 3, „damit die Thekenansicht auch voll ist“); die 6. steht als „🔒 Kommt später im Spiel“ da, die übrigen noch nicht kaufbaren ausgegraut mit Preis.
- Kauf mit einem Tippen? → Nein, mit Rückfrage (15.000 Gold sind viel).
- Was passiert bei Tobias? → Theken 3 bis 5 werden abgebaut, ihre Waren kommen ins Laden-Lager (auch über die Grenze); Gold bleibt; Hinweis beim Öffnen. Mit 14.623 Gold (Stand der Screenshots) fehlen ihm für Theke 3 noch 377 Gold.

**Gemacht:**
- `data/shop.js`: `perCounter` je Level (3 / 1,5 / 0,75 Stück pro Minute je Theke) statt `counters`; `COUNTERS` (Start 2, Preise 15.000 / 35.000 / 70.000 / offen, 6 Plätze); `CUSTOMERS` jetzt Stück je Kunde und Streuung.
- `market.js`: Kunden je Theke (`market.timers`, `syncCustomerTimers`), `serveCustomer(state, theke)`, Verkäufe merken sich ihre Theke; `buyCounter`, `nextCounterPrice`, `counterSlots`. `shop.js`: `perCounterFor`, `addMissingCounters` entfällt. `levels.js`: Aufstieg ohne Theken.
- `save.js`: Format 17 – zurück auf 2 Theken (`shrinkCounters`), Kunden-Takte statt einem; Prüfung der Takte und der Theke je Verkauf. `main.js`: Hinweis beim Öffnen alter Spielstände, lange Hinweise bleiben länger stehen.
- `view/shop.js` und `style.css`: Reiter „Theken“ mit Tempo-Text, nächstem Kunden je Theke, 6 Plätzen (kaufen / später / kommt später), „Dir fehlen noch …“, Rückfrage; „Letzte Verkäufe“ mit Theke. `view/levels.js`: Level 4–6 kündigen keine Theke mehr an.
- Tests: neue Datei `theken.test.js` (16 Tests), bestehende Tests angepasst; Browser-Test mit Theken-Kauf auf Level 7. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test`: 300 von 300 bestanden. Browser-Test in Tablet- und Handygröße: alle 681 Prüfungen bestanden; Screenshots angesehen (6 Plätze, gesperrter Kauf mit „Dir fehlen noch 1.000“, Rückfrage, Theke 3 gekauft, Theke 4 als Nächste).
- Eigener Browser-Versuch mit einem Spielstand im Format 16 wie Tobias' Fabrik (Level 8, 14.623 Gold, 5 Theken): 2 Theken bleiben, 35 Waren der übrigen liegen im Laden-Lager (1.005 / 1.000), Hinweis erscheint, „Dir fehlen noch 377“; Kauf mit 16.000 Gold klappt.

### v0.23.0 – Preise durch 3 (12.11.2026)

**Vorgenommen:**
- Entwurf „Preise durch 3“ aus v0.22.3 (Tobias, Chat 18: „Das kannst du gerne schon mal machen. Ich würde gerne zuerst die Preise teilen und danach die Theken machen.“): alle Preise und festen Gold-Beträge durch 3, +20 % je Stufe bleibt, Erfahrung bleibt, alte Spielstände umrechnen.

**Fragen, die wir uns gestellt haben:**
- 733 oder 732 für Eisenerz? → 732 – Eisen kostet genau viermal so viel wie Holz (eine Regel, die ein Test prüft).
- Was sieht Tobias beim ersten Öffnen? → Sein Gold ist durch 3 geteilt (43.870 → 14.623), dazu ein Hinweis, dass alle Preise durch 3 geteilt sind.
- Was ist mit Spielständen von vor v0.9.1, die noch Startkapital bekommen? → Sie bekommen die damaligen 500 Gold und danach durch 3, wie alle anderen.

**Gemacht:**
- `data/items.js`: alle Preise durch 3 (Holzblock 1, Eisenbarren 4, Grundteile 6, Eisenteile 24, Zahnradwelle/Räderwerk 108, Verstärkte Holzplatte/Gewichtstein 216, Scharnier/Schlüssel 432, Zirkel 662, Uhrwerk 259, Vorhängeschloss 648; Holzstamm/Felsbrocken 183, Eisenerz 732; Leinsamen 320, Faser 8, Verband 48, Ringelblumensamen 500, Blüte 12, Heilverband 130, Kompresse 168).
- `data/shop.js`: Startgold 170, Testpaket 330. `data/land.js`: Streifen 170. `data/levels.js`: Aufstiege 30 / 80 / 170 / 330 / 670 / 1.000 / 1.330, Erfahrung 3 je 10 Gold (`xpPerGold` 0,3) – Erfahrung je Level wie vorher (Level 6–8 durch Rundung 1.840 / 816 / 1.305).
- `save.js`: Format 16 – Gold und „Letzte Verkäufe“ durch 3 (gerundet). `main.js`: Hinweis beim Öffnen alter Spielstände, Testpaket-Meldung aus der Datentabelle.
- Tests auf die neuen Zahlen umgestellt, neuer Test für das Umwandeln von Format 15 (Tobias' Fabrik); Browser-Test ebenso. Doku: `SPIEL.md` (alle Tabellen), `STAND.md`, `TECHNIK.md`.

**Geprüft:**
- `npm test`: 284 von 284 bestanden. Browser-Test in Tablet- und Handygröße: alle Prüfungen bestanden; Screenshots angesehen (Händler 183 / 183 / 732, Flächen-Schilder „+ 170“, Zimmerei „Wert 108“, Auftrag „+30“).
- Eigener Browser-Versuch mit einem Spielstand im Format 15 (Level 8, 43.870 Gold): oben 14.623 Gold, Hinweis erscheint.

### v0.22.3 – Preise durch 3 statt kleinerem Aufschlag (12.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung festhalten (Scharniere gehen bei ihm in Zirkel und Vorhängeschlösser; teure Waren bringen viel Gold, für den Aufstieg braucht man trotzdem andere; an den Stellschrauben muss kaum gedreht werden) und seinen Vorschlag „alles durch 3“ durchrechnen.

**Fragen, die wir uns gestellt haben:**
- Geht „durch 3“ glatt auf? → In der Werkzeug-Kette fast (alles entsteht aus Blöcken zu 3 Gold; Zirkel 662, Uhrwerk 259); bei den Kräutern Leinsamen 320, damit die Faser 8 Gold kostet.
- Was muss mit umgerechnet werden? → Startgold, Fläche, Aufstiege, Theken-Preise, Testpaket, Gold und „Letzte Verkäufe“ im Spielstand. Die Erfahrung bleibt gleich (3 je 10 Gold statt 1).
- Ändert sich das Gleichgewicht? → Nein, nur die Zahlen; gebremst wird über die Theken (v0.23.0).

**Gemacht:**
- `docs/STAND.md`: Status, nächster Schritt (Reihenfolge v0.23.0 → v0.24.0), Tobias' Fabrik, nächste Schritte (Preise jetzt Punkt 2), offene Frage 1, neuer Arbeitsschritt oben (v0.22.0 fällt aus der Liste). `docs/archiv/PLAENE.md`: Entwurf v0.24.0 mit Preistabelle. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.22.2 – Erst die Theken, Preise später (12.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Entscheidung festhalten (Gold über die Theken regulieren, v0.23.0 wie freigegeben; kleinerer Aufschlag und mittelalterliche Preise in einem eigenen Schritt) und den Stand für den neuen Chat vorbereiten.

**Fragen, die wir uns gestellt haben:**
- Wie sähe „Holzblock 1 Gold, Zirkel einige hundert“ aus? → Alle Preise durch 3 (Zirkel 662), mit +10 % ab Level 4 Zirkel 567; ein nächstes Produkt aus Zirkel + Vorhängeschloss 1.223 statt 4.717.
- Was ist beim Umstellen zu beachten? → Gold im Spielstand, Aufstiege, Fläche, Theken und Startgold mit umrechnen.

**Gemacht:**
- `docs/STAND.md`: Status, nächster Schritt (v0.23.0 im neuen Chat), nächste Schritte (Punkt 5 „Preise überarbeiten“), offene Frage 1, neuer Arbeitsschritt oben (v0.21.6 fällt aus der Liste). `docs/archiv/PLAENE.md`: Entscheidung und Preistabelle. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.22.1 – Rohstoffpreise und Rezepte durchgerechnet (12.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.22.0 („Hat funktioniert“) und seine neue Idee festhalten (Rohstoffe billiger, weniger Teile je Rezept) und mit seiner Fabrik durchrechnen.

**Fragen, die wir uns gestellt haben:**
- Wächst der Wert je Schritt aufs Dreifache? → Nein, +20 % auf die Zutaten; die großen Zahlen kommen von der Menge (15 Teile in einer Welle).
- Was bringt „Rohstoffe billiger“? → Alles halbiert sich, auch die Kosten – wirkt nur gegenüber festen Preisen.
- Was bringt „weniger Teile“? → Gleicher Gewinn je Rohstoff, wirkt nur über die Theken-Grenze; weniger Massenproduktion.
- Was trifft genau die höheren Level? → Kleinerer Aufschlag ab Level 4 (C).

**Gemacht:**
- `docs/STAND.md`: Status, offene Frage 1 (jetzt Gold auf höheren Leveln), neuer Arbeitsschritt oben (v0.21.5 fällt aus der Liste). `docs/archiv/PLAENE.md`: Überlegung mit Tabelle. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.22.0 – Spielstand sichern und laden (11.11.2026)

**Vorgenommen:**
- Entwurf v0.22.0 mit Claudes Vorschlägen zu den 4 Fragen (Tobias, Chat 17: „Wir können das gerne so machen in der Reihenfolge … Du kannst gerne damit anfangen“): Spielstand als Datei sichern (Downloads oder Teilen) und laden, Vorschau und Rückfrage, Nachrechnen seit dem Sichern, „Erst sichern?“ bei „Neues Spiel“; Testmodus und Test-Knopf bleiben sichtbar.

**Fragen, die wir uns gestellt haben:**
- `.json` oder `.txt`? → `.txt`: Chrome auf Android teilt nur bestimmte Dateiarten, `.json` gehört nicht dazu. Laden nimmt beides.
- Downloads oder Teilen? → Beides zur Wahl, wo das Gerät teilen kann („📤 Teilen …“ und „⬇️ In Downloads“); sonst nur Downloads.
- Wie holt die Fabrik die Zeit nach? → Die Datei ersetzt den Spielstand im Browser, die Seite startet neu und rechnet wie beim normalen Öffnen ab `savedAt` nach – derselbe, schon getestete Weg wie „Willkommen zurück“.
- Was, wenn man versehentlich lädt? → Vorher „💾 Jetzigen erst sichern“; außerdem bleibt der vorige Spielstand als Sicherheitskopie im Browser (`erstesspiel-spielstand-vor-dem-laden`), damit Claude ihn notfalls retten kann. Vor dem Ersetzen wird der jetzige Stand noch einmal gespeichert (fiel im Browser-Test auf).
- Was sagt das Fenster nach dem Laden? → „📂 Spielstand geladen – Seit dem Sichern sind … vergangen“ statt „Willkommen zurück! Du warst … weg“.

**Gemacht:**
- Neu `src/view/backup.js` (Dateiname, Vorschau, `readBackup`, Downloads/Teilen, Dateiauswahl). `src/view/storage.js`: `replaceGame`, Dateiname über den Neustart. `src/view/panels.js`: Rückfrage mit optionalem dritten Knopf. `src/view/hud.js`, `index.html`: Menü „💾 Spielstand sichern“, „📂 Spielstand laden“, versteckte Dateiauswahl. `src/view/offline.js`: Texte nach dem Laden. `src/main.js`: alles verbunden, „Neues Spiel“ mit „Erst sichern“. `src/style.css`: Zeilenumbrüche in Rückfragen. Spielstand-Format unverändert (15).
- Tests: `tests/sichern.test.js` (7 Tests), Browser-Test ergänzt (sichern, teilen, neues Spiel mit „Erst sichern“, laden mit 2 Stunden Nachrechnen, Sicherheitskopie, falsche Datei). Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test` bestanden (283 Tests), Browser-Test in Tablet- und Handygröße bestanden (661 Prüfungen), Screenshots angesehen (Menü, Sichern mit und ohne Teilen, Neues Spiel, Laden-Frage, Geladen, falsche Datei).

### v0.21.6 – Theken: Tempo je Level, nur Gold, Tobias auf 2 Theken (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten zum Entwurf v0.23.0 festhalten: Verkaufstempo je Level (6 / 3 / 1–2 pro Minute), Theken nur mit Gold, seine Fabrik direkt auf 2 Theken.

**Fragen, die wir uns gestellt haben:**
- Gelten Tobias' Zahlen für alle Theken zusammen oder je Theke? → Claudes Lesart: für die 2 Start-Theken zusammen, jede gekaufte Theke legt ihren Anteil drauf (sonst brächte eine gekaufte Theke keinen zusätzlichen Verkauf) – Tobias bestätigt noch.
- Was heißt das für Tobias' Fabrik? → Level 8 mit 2 Theken: 90 Stück pro Stunde; eine volle Füllung kostet etwa 74.000 Gold – er muss vor allem teure Teile verkaufen oder Theken dazukaufen.

**Gemacht:**
- `docs/STAND.md`: Status, nächste Schritte, offene Fragen 1 (Claudes Vorschläge zu v0.22.0) und 4, neuer Arbeitsschritt oben (v0.21.3 fällt aus der Liste). `docs/archiv/PLAENE.md`: Entwurf v0.23.0 angepasst, Vorschläge zu v0.22.0. Entscheidungen und Gespräch ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.21.5 – Antworten zum Gold-Gleichgewicht, Entwurf „Theken kaufen“ (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten aus Chat 17 festhalten (Platz reicht, 5–6-mal aufgefüllt, Schwerpunkt Massenproduktion, Möglichkeit D, Theken langsamer) und daraus einen Entwurf machen.

**Fragen, die wir uns gestellt haben:**
- Bringt eine gekaufte Theke heute etwas? → Kaum: Die Kunden kaufen zusammen etwa 6 Stück pro Minute, egal wie viele Theken es gibt. Deshalb soll jede Theke eigene Kunden bekommen.
- Wie langsam? → Vorschlag 1 Stück pro Minute je Theke: Billige Waren lohnen kaum, Tobias' Fabrik stößt mit 2 Theken an die Grenze, der Anfang wird langsamer.
- Was kostet die 3. Theke, damit man sie um Level 8 schafft? → Platzhalter 40.000 Gold (die Aufträge bis Level 7 bringen rund 52.000, die Aufstiege bis Level 8 kosten 10.850).

**Gemacht:**
- `docs/STAND.md`: Status, Tobias' Fabrik, nächste Schritte (Punkt 5 jetzt v0.23.0), offene Frage 4 jetzt der Entwurf v0.23.0 (die Frage zur Weltgröße ist beantwortet), Frage 14 erledigt, neuer Arbeitsschritt oben (v0.21.2 fällt aus der Liste). `docs/SPIEL.md`: Schwerpunkt Massenproduktion. `docs/archiv/PLAENE.md`: Entwurf v0.23.0. Entscheidungen und Gespräch ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.21.4 – Frage zum Gold-Gleichgewicht (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Frage aus Chat 17 festhalten (Regel „Nichts darf verloren gehen“): Ist es in Ordnung, lange auf einem Level zu bleiben und „unendlich Gold“ zu verdienen, und wie lässt sich das steuern? Dazu seine Screenshots (Fabrik, die jede Ware mindestens einmal herstellt; Laden-Lager mit Waren für 166.579 Gold).

**Fragen, die wir uns gestellt haben:**
- Wie viel verdient eine Fabrik auf Level 8, und was verlangt das Spiel dagegen? → Grob 30.000 bis 50.000 Gold pro Stunde, wenn alles läuft; alle Aufstiege und die ganze Fläche zusammen 14.850 Gold, einmalig.
- Bremsen die Theken? → Nur billige Waren (6 Stück pro Minute); bei teuren Waren begrenzen sie nur die Zeit ohne den Spieler.
- Lohnt sich Weiterspielen beim Gold? → Gerade nicht: Level 7/8 bringen +47 % bis +58 %, Zirkel und Vorhängeschloss (Level 5/6) +81 % bis +89 %.

**Gemacht:**
- `docs/STAND.md`: Status, Tobias' Fabrik nach den neuen Screenshots, nächste Schritte (Punkt 5), offene Fragen 4 und 14, neuer Arbeitsschritt oben (v0.21.1 fällt aus der Liste). `docs/archiv/PLAENE.md`: Überlegung „Gold-Gleichgewicht“ mit Rechnung, fünf Möglichkeiten und Empfehlung. Gespräch ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.21.3 – Grüner Ring für Rohstoff-Gebäude (11.11.2026)

**Vorgenommen:**
- Tobias' Idee: Ring der Fertigung gelb, Ring „bis der Rohstoff leer ist“ grün. Dazu die nächsten Schritte aufschreiben, bevor ein neuer Chat beginnt.

**Fragen, die wir uns gestellt haben:**
- v0.21.3 oder v0.22.0? → v0.21.3: kleiner Feinschliff nach Tobias' Test (wie v0.10.1); „Spielstand sichern und laden“ bleibt v0.22.0.
- Auch die Vorrat-Punkte grün? → Nein, nur der Ring (Tobias hat nur den Ring genannt).

**Gemacht:**
- `src/view/buildingFace.js`: Art des Rings (`ringKind`: `work` bzw. `supply`). `src/view/renderer.js`: grüner Ring für Rohstoff-Gebäude. `tests/karte.test.js` ergänzt. Doku: `STAND.md` (nächste Schritte als Liste), `SPIEL.md`, `TECHNIK.md`, Archiv. Spielstand-Format unverändert.

**Geprüft:**
- `npm test` bestanden, Browser-Test in Tablet- und Handygröße bestanden, Screenshots angesehen.

### v0.21.2 – Ring bleibt, Bilder pro Sekunde gemessen, Plan „Spielstand sichern“ (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Entscheidung zum Ring und seine Messung festhalten; Entwurf für den nächsten Schritt.

**Fragen, die wir uns gestellt haben:**
- Ring pro Stück oder Rest des Rohstoffs? → Rest des Rohstoffs bleibt (Tobias: so sieht man, wann das Gebäude leer ist).
- Läuft das Spiel auf dem Tablet flüssig? → Ja, 60 bis 90 Bilder pro Sekunde im Testmodus.
- Brauchen Tester auf Tobias' Tablet einen zweiten Spielstand? → Nicht, wenn man den Spielstand sichern und wieder laden kann.

**Gemacht:**
- `docs/STAND.md`: Status, offene Frage 1 (jetzt der Entwurf v0.22.0), Frage 14 erledigt, neuer Arbeitsschritt oben. `docs/SPIEL.md`: Satz zum langsamen Ring. `docs/archiv/PLAENE.md`: Entwurf v0.22.0. Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.21.1 – Rückmeldung zur Karte: Ring der Rohstoff-Gebäude (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.21.0 festhalten (Regel „Nichts darf verloren gehen“) und einen Vorschlag für den Ring der Rohstoff-Gebäude machen.

**Fragen, die wir uns gestellt haben:**
- Bleiben die Rohstoff-Gebäude wirklich stehen? → Nein, der Ring zeigt den Rest des laufenden Rohstoffs und bewegt sich nur 1,8° alle 4,5 Sekunden (Erntebank 7,2° alle 12 Sekunden).
- Warum sieht Tobias keine „Bilder/s“? → Die Anzeige gibt es nur im Testmodus; im Browser-Test war sie da. Rückfrage an Tobias.

**Gemacht:**
- `docs/STAND.md`: Status, offene Fragen 1 und 14, neuer Arbeitsschritt oben (v0.20.3 fällt aus der Liste). Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.21.0 – Maschinen zeigen, was sie herstellen (11.11.2026)

**Vorgenommen:**
- Variante B in der luftigen Fassung (Tobias, Chat 15/16): Produkt groß in der Mitte, Fortschritt als Ring, kein Gebäudebild, auch Rohstoff-Gebäude. Tobias' Idee dazu: Farbe je Reiter. Aus dem Belastungstest: nur zeichnen, was im Bild ist; Bilder pro Sekunde im Testmodus.

**Fragen, die wir uns gestellt haben:**
- Was zeigt ein leeres Rohstoff-Gebäude? → Seine Ware blass; die Erntebank die Ware der ersten Pflanze (oder der, die noch am Ausgang wartet).
- Was zeigt die Vorschau beim Platzieren? → Das Produkt der ersten Einstellung, ohne Ring und Schild; beim Verschieben das, was das Gebäude gerade herstellt.
- Wo ist Platz, wenn Pfeile oben oder unten sitzen (gedrehte Gebäude) oder der Name auf der Kante steht? → Jede Seite hält so viel frei, wie ihre Pfeile hineinragen; die obere Zeile rutscht nach unten, die Scheibe wird etwas kleiner.
- Darf das Lagerhaus braun bleiben? → Nein, dann sähe es aus wie ein Holz-Gebäude; es ist jetzt sandfarben.
- Wird das Zeichnen wirklich schneller? → Die neue Scheibe kostet mehr als das Emoji; erst mit zwischengespeicherten Warenbildern und dem Boden in einem Rutsch ist die Rechenarbeit nah dran und ganz herausgezoomt etwa halbiert, bei mittlerem Zoom gleich.

**Gemacht:**
- `src/view/buildingFace.js` (neu): was ein Gebäude zeigt (Produkt, blass, Ring, fehlende Zutaten, Vorrat, Lagerhaus-Waren). `src/view/renderer.js`: neue Aufteilung der Gebäude (obere Zeile, Scheibe mit Ring, Name; Pfeile bleiben frei), Lagerhaus mit Warenschild, nur zeichnen, was im Bild ist, Boden in einem Rutsch, zwischengespeicherte Warenbilder. `src/view/camera.js`: sichtbarer Ausschnitt. `src/core/data/buildings.js`: Farbe je Reiter (`TAB_COLORS`), Lagerhaus sandfarben. `main.js`, `hud.js`, `index.html`, `style.css`: „🎞️ … Bilder/s“ im Testmodus. Spielstand-Format unverändert.
- Tests: `tests/karte.test.js` (neu), Browser-Test mit Screenshots der Karte nah und weit und der Anzeige im Testmodus. Doku: `STAND.md`, `SPIEL.md`, `TECHNIK.md`, Archiv.

**Geprüft:**
- `npm test` bestanden, Browser-Test in Tablet- und Handygröße bestanden, Screenshots angesehen (auch eine eigene Testfabrik mit allen Gebäuden in allen Drehungen, Zoom 0,35 bis 2). Messung alt gegen neu mit voll bebauter Fläche.

### v0.20.3 – Antworten zum Belastungstest und zu den Testern (11.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die Fragen aus Chat 15 festhalten (Regel „Nichts darf verloren gehen“).

**Fragen, die wir uns gestellt haben:**
- Gehören die beiden Punkte aus dem Belastungstest in v0.21.0? → Ja (Tobias: „Passt“).
- Ist das Zeichnen auf dem Tablet ein Problem? → Nein, es ruckelt auch herausgezoomt nicht; die Verbesserung ist Vorsorge für größere Fabriken.
- Was brauchen Tester? → Hat Zeit; Tobias zeigt das Spiel frühestens nächste Woche.
- Darf Claude mit v0.21.0 anfangen? → Noch nicht: Die Frage zu Variante B (ohne oder mit kleinem Gebäudebild) ist unbeantwortet, ein ausdrückliches OK fehlt.

**Gemacht:**
- `docs/STAND.md`: Status, nächste Schritte, offene Fragen 1, 13, 14, neuer Arbeitsschritt oben (v0.20.0 fällt aus der Liste). Gespräch, Entscheidungen und Entwurf v0.21.0 in `docs/archiv/PLAENE.md` ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.20.2 – Tobias' Wahl, Variante B luftiger, Belastungstest (10.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antworten auf die Vorschläge festhalten, Variante B überarbeiten, den Belastungstest als Messung durchführen.

**Fragen, die wir uns gestellt haben:**
- Warum wirkte Variante B gequetscht? → Leiste, Punkte, Statuslicht, Scheibe, Gebäudebild, „?“-Schild und Name teilten sich ein kleines Feld. Neu: Fortschritt als Ring um das Produkt, kein Gebäudebild.
- Geht Tobias' Spielstand verloren, wenn andere testen? → Nein, jedes Gerät hat seinen eigenen; nur auf demselben Gerät teilt man ihn.
- Hält das Spiel eine voll bebaute Fläche aus? → Rechnen ja, mit großem Abstand; das Zeichnen ist der Engpass.

**Gemacht:**
- Neue Vorschaubilder (im Chat). Belastungstest in einer Kopie des Spiels (Ergebnisse im Gesprächsprotokoll und in `docs/archiv/PLAENE.md`). `docs/STAND.md`: Status, nächste Schritte, offene Fragen 1, 5, 7, 13, 14 (die Frage „Alle auffüllen“ ist entschieden), neuer Arbeitsschritt oben (v0.19.1 fällt aus der Liste). Entscheidungen und Gespräch ergänzt, `docs/TECHNIK.md` mit den Messwerten.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.20.1 – Plan: Maschinen zeigen, was sie herstellen (10.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Rückmeldung zu v0.20.0 und seinen Wunsch festhalten (auf der Karte besser sehen, was eine Maschine herstellt); Vorschlag mit Vorschaubildern und weitere mögliche Schritte.

**Fragen, die wir uns gestellt haben:**
- Was zeigt die Karte heute? → Nur, was einer wartenden Kombi-Maschine fehlt – nicht, was sie herstellt.
- Schild in der Ecke (A) oder Produkt in der Mitte (B)? → Claude empfiehlt B (herausgezoomt lesbar); Tobias entscheidet.

**Gemacht:**
- `docs/archiv/PLAENE.md`: Entwurf v0.21.0 und die Liste weiterer Schritte. `docs/STAND.md`: Status, nächster Schritt, mögliche nächste Schritte, offene Fragen 1 und 13, neuer Arbeitsschritt oben (v0.19.0 fällt aus der Liste). Gespräch ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.20.0 – Infofenster für Beet, Lagerhaus und Versandportal (10.11.2026)

**Vorgenommen:**
- Die drei Gebäude, die noch Textzeilen zeigten, im Stil von v0.19.0 darstellen (Tobias, Chat 15). Das Versandportal bleibt (Variante A).

**Fragen, die wir uns gestellt haben:**
- Woher weiß das Versandportal, was ankommt? → Es merkt sich die zuletzt angekommenen Waren (bis 3); dafür Spielstand-Format 15, alte Portale beginnen mit einer leeren Liste.
- Springen die Bilder bei gemischten Bändern? → Nein, sie stehen in fester Reihenfolge (wie in der Warentabelle).
- Wie bleibt der Kasten ruhig, wenn sich etwas ändert? → Wie in v0.19.0: einmal bauen, danach nur Zahlen und Balken ändern; neu gebaut wird nur, wenn sich die Waren ändern (anderer Samen, andere Waren in den Fächern, andere Waren am Portal).

**Gemacht:**
- `src/view/buildingInfo.js`: Inhalte für Beet („Wächst hier / Wächst gerade / Reif zum Ernten“, Samen → Pflanze, Wachstumsbalken, Samen im Laden-Lager), Lagerhaus („Im Lagerhaus“ mit Summe, je Fach Bild, Name, Menge, Füllbalken; freie Fächer gestrichelt) und Versandportal („Schickt ins Laden-Lager“: zuletzt angekommene Waren → Laden-Lager mit Füllstand, roter Hinweis, wenn voll; bisher versendet); Füllbalken als gemeinsames Bauteil.
- `controller.js`: Textzeilen für die drei Gebäude entfallen; Säen-Knöpfe groß mit Bild des Samens, Ernten groß, Befüllen groß, „Ausräumen ins Laden-Lager“ kleiner. `production.js`: Portal merkt sich `recent`; Status „Voll – nimmt nichts mehr an.“ und „Laden-Lager voll – nimmt nichts an.“ `data/buildings.js`: neue Tipps, `recent: 3`. `save.js`: Format 15. `main.js`: `storageCapacity` für den Browser-Test. CSS für Füllbalken und Fächer (Tablet und Handy).

**Geprüft:**
- 266 automatische Tests (neu in `infofenster.test.js`: zuletzt versendete Waren – neueste vorn, jede einmal, höchstens 3; Status von Portal und Lagerhaus; Spielstand-Format 15 mit Prüfung ungültiger Listen; alter Spielstand bekommt eine leere Liste) – alle bestanden.
- Browser-Test in Tablet- und Handygröße (neu: Beet leer / wächst / reif mit Kasten, Balken und Säen-Knopf mit Samenbild, zwei Samen auf Level 8; Lagerhaus mit 3 Fächern, gemischt mit vollem Fach, leer; Versandportal mit zuletzt angekommenen Eisenbarren und Laden-Lager, Laden-Lager voll mit rotem Balken; nichts ragt aus dem Fenster) – alle bestanden.

### v0.19.1 – Gespräch: Braucht es das Versandportal noch? (10.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Frage aus Chat 15 festhalten (Versandportal neben dem Lagerhaus noch sinnvoll?) und die nächsten Schritte theoretisch durchgehen, bevor etwas programmiert wird.

**Fragen, die wir uns gestellt haben:**
- Machen Versandportal und Lagerhaus dasselbe? → Nur beim Ausräumen. Das Portal liefert automatisch und ohne Mengengrenze, das Lagerhaus puffert 150 Stück und bringt Ware aus dem Laden-Lager zurück aufs Band. Varianten A (behalten), B (zusammenlegen), C (weglassen) – Tobias entscheidet (offene Frage 13).

**Gemacht:**
- `docs/STAND.md`: Status, nächster Schritt, mögliche nächste Schritte, offene Frage 13, neuer Arbeitsschritt oben (v0.18.4 fällt aus der Liste). Gespräch ergänzt, Entwurf v0.20.0 in `docs/archiv/PLAENE.md`.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.19.0 – Übersichtliches Infofenster und Reiter „Erde“ (09.11.2026)

**Vorgenommen:**
- Das Infofenster eines Gebäudes übersichtlicher machen (Tobias, Chat 14): oben, was gerade hergestellt wird und was dafür fehlt, darunter die anderen Einstellungen. Der Reiter „Kräuter“ heißt „Erde“.

**Fragen, die wir uns gestellt haben:**
- Warenbilder in der Bauleiste oder im Infofenster? → Im Infofenster; die Bauleiste bleibt bei Symbol, Name, Kosten (Tobias).
- Welche Bilder? → Dieselben wie auf dem Band, etwas größer – eine Ware sieht überall gleich aus (Tobias' Idee).
- Wie geht beim ständigen Aktualisieren kein Tippen verloren? → Der Inhalt wird einmal gebaut und danach nur geändert; neu gebaut wird nur, wenn sich der Aufbau ändert (anderes Rezept, anderer Rohstoff im Vorrat).

**Gemacht:**
- Neu `src/view/buildingInfo.js` (grüner Kasten „Stellt gerade her“, „Umstellen auf“, Vorrat als Bilder). `panels.js`: Bereich für Warenbilder, kleine Knopfzeile unten, kurzer Tipp, Status im Kopf, Knöpfe mit Bild und Schlüssel (`data-key`). `controller.js`: Rezept-Knöpfe entfallen, Einlegen/Kaufen kleiner, Verschieben/Drehen/Abreißen in die Knopfzeile. `production.js`: `sourceSlots` (Vorrat der Reihe nach). `format.js`: `formatDuration`. Datentabelle: `tip` statt `description`, Reiter „Erde“. CSS für das neue Fenster (Tablet und Handy), Infofenster 320 statt 310 Pixel breit.
- Spielstand-Format unverändert.

**Geprüft:**
- 262 automatische Tests (neu in `infofenster.test.js`: Reiter „Erde“ mit gleicher Kennung, kurze Tipps statt Beschreibung, Warenbilder für alle Rezepte und Rohstoff-Gebäude, Vorrat der Reihe nach, hat / braucht beim Umstellen, Zeitangaben) – alle bestanden.
- Browser-Test in Tablet- und Handygröße (neu: Knöpfe über ihren Schlüssel, Statuszeile, grüner Kasten mit hat / braucht und roten Zutaten, Umstellen per Tippen auf ein Rezept, Vorrat als Bilder voll/blass, Knopfzeile unten, Tipp statt Beschreibung, Reiter „Erde“; nichts ragt aus dem Fenster oder dem grünen Kasten – diese Prüfung fand zwei echte Fehler, die behoben sind) – alle bestanden.

### v0.18.5 – Plan: übersichtliches Infofenster (09.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antwort auf den Plan v0.18.4 festhalten: keine Warenbilder in der Bauleiste, Reiter „Erde“, Infofenster übersichtlicher.

**Fragen, die wir uns gestellt haben:**
- Gilt Tobias' „Go“ schon fürs Programmieren? → Für die Bauleiste und den Reiter ja; das Infofenster ist ein neuer Entwurf, den Tobias erst sehen soll (oberste Regel). Claude hat Vorschaubilder gezeigt und wartet auf sein OK.

**Gemacht:**
- `docs/archiv/PLAENE.md`: Plan für v0.19.0 „Übersichtliches Infofenster und Reiter ‚Erde‘“ (der Entwurf „Warenbilder in der Bauleiste“ ist als überholt markiert). `docs/STAND.md`: Status, nächster Schritt, offene Frage 1, neuer Arbeitsschritt oben (v0.18.2 fällt aus der Liste). Gespräch und Entscheidungen ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.18.4 – Plan: Warenbilder in der Bauleiste (09.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Wahl (Punkt 1, Reiter umbenennen) und Claudes Plan-Entwurf für v0.19.0 festhalten.

**Fragen, die wir uns gestellt haben:**
- Wie zeigt man, was ein Gebäude herstellt? → Mit den Warenbildern vom Band, etwas größer (Tobias' Idee, Claudes Empfehlung). Wo im Knopf? → Varianten B und C, Tobias wählt.
- Wie stellt man die Gebäude selbst dar? → Emojis vorerst; selbst gezeichnete Gebäudebilder später in M4.

**Gemacht:**
- `docs/archiv/PLAENE.md`: Plan für v0.19.0 (Entwurf). `docs/STAND.md`: Status, nächster Schritt, offene Frage 1, neuer Arbeitsschritt oben (v0.18.1 fällt aus der Liste). Gesprächsprotokoll und Entscheidungen ergänzt.
- Vorschaubilder nur im Chat (nicht im Projekt gespeichert). Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.18.3 – Balance bleibt, oberste Regel (09.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Antwort auf v0.18.2 festhalten (Option A) und seine neue oberste Regel in `CLAUDE.md` eintragen.

**Fragen, die wir uns gestellt haben:**
- Gilt die Regel „nie ohne Erlaubnis programmieren“ auch für reine Doku-Versionen? → Nein, die hält Claude weiter sofort fest („Nichts darf verloren gehen“); Claudes Lesart, Tobias kann sie ändern.

**Gemacht:**
- `CLAUDE.md`: neuer Abschnitt „Oberste Regel“ ganz oben.
- `docs/STAND.md`: Status, nächster Schritt, mögliche nächste Schritte, offene Frage 3 (Balance) gestrichen und die übrigen neu nummeriert, neuer Arbeitsschritt oben (v0.18.0 fällt aus der Liste).
- `docs/SPIEL.md`: Gold ist bewusst knapp, mehrere Spielstile; Kunden kaufen etwa 6 Stück pro Minute.
- Archiv: Entscheidungen (Balance bleibt, Theken-Verkauf bleibt, oberste Regel), Gesprächsprotokoll Chat 14 ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.18.2 – Feedback nach einer Stunde Spielen (09.11.2026, nur Doku)

**Vorgenommen:**
- Tobias' Feedback nach etwa einer Stunde Spielen in Echtzeit (Chat 14) sofort festhalten, damit nichts verloren geht.

**Fragen, die wir uns gestellt haben:**
- Warum macht das Auffüllen mit Eisen fast pleite? → Claudes Rechnung (siehe Gesprächsprotokoll und offene Frage 3 in `docs/STAND.md`): Eine volle Schmelzhütte kostet 6.600 Gold, eine Feinschmiede verbraucht bei voller Arbeit das Eisen von etwa 17 Schmelzhütten, und die Kunden kaufen immer etwa 6 Stück pro Minute.
- Muss etwas geändert werden? → Noch offen; Tobias entscheidet nach Claudes Vorschlag.

**Gemacht:**
- `docs/STAND.md`: Status, Tobias' Fabrik nach dem Screenshot, offene Fragen 2 und 3, neuer Arbeitsschritt oben (v0.17.0 fällt aus der Liste). Gesprächsprotokoll ergänzt.
- Spiel unverändert, nur die Versionsnummer steigt; `npm test` bestanden.

### v0.18.1 – Doku neu geordnet (09.11.2026, nur Doku)

**Vorgenommen:**
- Die README (rund 280 KB) war zu lang: Claude las sie zu Beginn jedes Chats komplett, obwohl meist nur der aktuelle Stand gebraucht wird (Tobias).

**Fragen, die wir uns gestellt haben:**
- Was muss Claude zu Beginn wissen? → Regeln (`CLAUDE.md`), wo wir stehen (`docs/STAND.md`) und wie das Spiel heute ist (`docs/SPIEL.md`). Alles andere wird nur gezielt durchsucht.
- Wie bleibt `STAND.md` kurz? → Nur die letzten 3 Arbeitsschritte; vollständig steht jeder Schritt im Archiv.
- Wie bleibt `SPIEL.md` kurz? → Es beschreibt nur den aktuellen Stand; bei Änderungen wird ersetzt statt angehängt.
- Geht etwas verloren? → Nein: Die alten Abschnitte stehen wörtlich im Archiv, die alte README außerdem in der Git-Geschichte.

**Gemacht:**
- `README.md` als kurze Startseite; `CLAUDE.md` mit Lese-Reihenfolge, Zusammenarbeitsregeln, Arbeitsablauf und Doku-Pflege; `docs/STAND.md`, `docs/SPIEL.md` und `docs/TECHNIK.md` neu; im Archiv `PLAENE.md` (alter Abschnitt 6), `ENTSCHEIDUNGEN.md` (7), `VERSIONEN.md` (9), `GESPRAECHE.md` (10) und `KONZEPT-VERLAUF.md` (3, 4 und 8) wörtlich.
- Der Test der Versionsnummer prüft jetzt `docs/STAND.md`; Verweise im Code zeigen auf `docs/SPIEL.md`.
- Spiel unverändert; Tests (`npm test`) und Browser-Test in Tablet- und Handygröße bestanden.

### v0.18.0 – Bauleiste mit Reitern (09.11.2026)

**Vorgenommen:**
- Die Bauleiste übersichtlicher machen (Tobias, Chat 12 und 13): Reiter Holz, Stein, Eisen, Kräuter; was man oft braucht, immer sichtbar; ganz unten bauen können, ohne dass die Leiste die Fläche verdeckt.

**Fragen, die wir uns gestellt haben:**
- Reiter nach Straße (Holz, Stein, Eisen, Kräuter) oder nach Stufe (Rohstoff-Gebäude, Werkstätten, Kombi-Maschinen)? → Nach Straße (Tobias).
- Wohin mit den Kombi-Maschinen? → Zum Stoff, zu dem sie vom Namen her passen: Zimmerei bei Holz, Feinschmiede und Schlosserei bei Eisen (Claudes Vorschlag, Tobias: „passt so“).
- Werkzeuge als eigener Reiter oder immer sichtbar? → Immer sichtbar links, zusammen mit Lagerhaus und Versandportal (Tobias).
- Zuklappen oder „aus der Baufläche raus“? → Die Karte bekommt unten so viel Platz, wie die Leiste samt Reitern hoch ist; so liegt die Leiste unter der Karte statt darüber. Die Leiste wird dabei nicht höher.

**Gemacht:**
- Datentabelle: `BUILD_TABS` (Reiter mit Warenbild und Gebäuden) und `BUILD_ALWAYS` in `data/buildings.js`; `BUILD_MENU` ergibt sich daraus.
- Oberfläche: Bauleiste mit Werkzeug-Gruppe links, Trennstrich, Reitern und den Gebäuden des Reiters; gesperrte Reiter mit 🔒; Reiter wird in den Einstellungen gemerkt; eigene Größen für das Handy; Meldungen über der gerade offenen Leiste; Hinweis ausgeblendet, solange eine Leiste offen ist.
- Kamera: unten zusätzlicher Platz (`padBottom`), gemessen an der Höhe der Bauleiste samt Reitern.
- 255 automatische Tests (neu in `bauleiste.test.js`: Reiter und Reihenfolge, jedes Gebäude genau einmal erreichbar, immer sichtbar Lagerhaus und Versandportal, Einteilung der Kombi-Maschinen, höchstens 4 Gebäude je Reiter, Level-Fenster unverändert, Kamera mit Platz unten bei verschiedenen Zoomstufen, oben und an den Seiten unverändert) und der Browser-Test (neu: vier Reiter, „Holz“ zu Beginn offen, Werkzeuge immer links, Schloss am Reiter „Stein“ auf Level 1, Reiter „Eisen“ zeigt seine 4 Gebäude, alle Knöpfe passen auf den Bildschirm ohne herausragende Namen, Reiter bleibt gemerkt, Hinweis nicht über der Leiste, ganz nach unten geschoben liegt der Rand der Welt über den Reitern, Meldung über der Leiste; alle bisherigen Schritte wählen Gebäude jetzt über ihren Reiter) in Tablet- und Handygröße – alle bestanden.

### v0.17.0 – Ringelblume und Level 8 „Der Kräutergarten“ (09.11.2026)

**Vorgenommen:**
- Level 8 umsetzen, wie in v0.16.1 geplant und von Tobias freigegeben: Ringelblume im selben Beet, ein Gerät für alle Pflanzen (Erntebank), die erste Maschine des Kräuter-Kapitels mit zwei Eingängen.

**Fragen, die wir uns gestellt haben:**
- Wie verarbeitet ein Gerät zwei Pflanzen? → Es merkt sich, welche Pflanze gerade läuft und welche im Vorrat warten; der Vorrat darf gemischt sein und wird der Reihe nach verarbeitet. Holzfällerlager, Steinbruch und Schmelzhütte bleiben bei ihrem einen Rohstoff.
- Womit füllt „Auffüllen“? → Mit der Pflanze, die gerade läuft; ist die Erntebank leer, mit der, von der am meisten im Laden-Lager liegt.
- Was passiert mit bestehenden Flachsbrechen? → Sie heißen Erntebank und laufen weiter; der Spielstand trägt bei allen Rohstoff-Gebäuden den bisherigen Rohstoff ein (Version 14).

**Gemacht:**
- Datentabellen: 5 Waren (Ringelblumensamen, Ringelblume, Ringelblüte, Heilverband, Kräuterkompresse), Kräuterstube, 2 Rezepte, Ringelblume im Beet, Erntebank mit zwei Pflanzen, Level 8 mit 4 Aufträgen, Laden-Daten für Level 8.
- Spielregeln: Rohstoff-Gebäude mit mehreren Rohstoffen (`sourceInputs`, Vorrat mit Sorten, `refillInput`), Spielstand-Version 14 mit Umwandlung von Version 13.
- Oberfläche: Infofenster der Erntebank (je Pflanze einlegen, Vorrat mit Sorten), ein Säen-Knopf je Samen, Ringelblume im Beet mit orangen Blüten, 3 neue Warenbilder und 2 neue Varianten, Meldung zu Level 8 beim Öffnen.
- 247 automatische Tests (neu in `kraeutergarten.test.js`: Datentabellen, Preise, Baukosten nur aus Werkzeug-Waren, Ringelblume nicht kaufbar/verkäuflich, Level 8 mit Aufstieg, Ringelblume säen (mit Kauf) und ernten, gesperrt unter Level 8, Erntebank mit Ringelblume und gemischtem Vorrat in der richtigen Reihenfolge, Auffüllen mit der richtigen Pflanze, Kette Ringelblume → Erntebank → Band → Kräuterstube → 10 Heilverbände, Kräuterkompresse, Testpaket, Spielstand Version 14 und Umwandlung von Version 13; angepasst: Level-Tabelle, Aufstieg bis Level 8, Erfahrung je Level, Preistabelle mit mehreren Pflanzen) und der Browser-Test (neu: Aufträge von Level 7 per Test-Knopf, Aufstieg auf Level 8, zweites Beet und Kräuterstube per Touch bauen, zwei Säen-Knöpfe, Ringelblume säen, reif, ernten, in die Erntebank zur Flachspflanze legen, Kräuterstube mit beiden Einstellungen) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Das kleine Bild der Pflanzen (seit v0.16.0) zeigte die Stängel oben links in der Ecke statt unter den Blüten; die Blüten sind jetzt auch größer.

### v0.16.1 – Plan für Level 8 „Der Kräutergarten“ (08.11.2026, nur README)

**Vorgenommen:**
- Tobias' Test von v0.16.0 festhalten und Level 8 auf dem Papier planen, wie bei Level 7 („Der Vorplan war gut“).

**Fragen, die wir uns gestellt haben:**
- Braucht die Ringelblume ein eigenes Gerät? → Nein (Tobias): dieselbe Maschine wie für Flachs, 1 Pflanze → 50 getrocknete Ringelblüten. Deshalb ein allgemeiner Name – Claudes Vorschlag „Erntebank“.
- Was kostet die Kräuterstube? → Nur Werkzeug-Waren (Tobias: Aus Verbänden wird keine Maschine).
- Wofür ist die Kräuterkompresse? → Für Prellungen und Schwellungen (der Verband ist für Wunden); später Zutat für Größeres.
- Gleicher Takt? → Ja, 30 Minuten wie Flachs (Tobias); so ergeben 1 Beet Flachs + 1 Beet Ringelblumen genau 10 Heilverbände.

**Gemacht:**
- README: Plan für v0.17.0 (Abschnitt 6), Antworten in Abschnitt 4.4, Level 8 in Abschnitt 3.8, Status, Fahrplan, Entscheidungen, offene Fragen, Gesprächsprotokoll. Spiel unverändert; nur die Versionsnummer im Spiel steigt auf v0.16.1.

### v0.16.0 – Beet und Level 7 „Die Heilstube“ (08.11.2026)

**Vorgenommen:**
- Das Kräuter-Kapitel beginnen, wie in v0.15.1 geplant und von Tobias freigegeben: Beet (säen, wachsen, ernten), Flachsbreche, Webstube, Level 7 mit Heilerin Agnes.

**Fragen, die wir uns gestellt haben:**
- Wie passt ein Beet ohne Band in die Fabrik? → Es ist eine neue Art Gebäude: Säen und Ernten von Hand, die Pflanze kommt ins Laden-Lager und wird wie ein Holzstamm in die Flachsbreche eingelegt. Ab dort läuft alles über Bänder wie bisher.
- Wie sieht man, wann man ernten kann? → Die Pflanze wächst sichtbar in Stufen; reif blüht sie blau und zeigt 🌾, dazu einmal eine Meldung und im „Willkommen zurück“ die Zahl der reifen Beete.
- Was passiert mit dem Pleiteschutz? → Wer etwas im Beet wachsen hat, ist nicht pleite; Flachspflanzen zählen nicht als Händler-Rohstoff.
- Muss Tobias' Spielstand umgewandelt werden? → Nein; die Version steigt auf 13, damit eine ältere Version des Spiels einen neuen Spielstand nicht falsch liest.

**Gemacht:**
- Datentabellen: 4 Waren (Leinsamen, Flachspflanze, Flachsfaser, Verband), 3 Gebäude (Beet, Flachsbreche, Webstube), Rezept Verband, Level 7 mit 4 Aufträgen, Laden-Daten für Level 7.
- Spielregeln: neue Gebäudeart „Beet“ in `production.js` (säen, wachsen, ernten, Abreißen, Status, Fortschritt), „Säen“ mit Kauf in `market.js`, Pleiteschutz und Händler-Liste nur mit kaufbaren Rohstoffen, Spielstand-Version 13, reife Beete im Bericht „Willkommen zurück“.
- Oberfläche: Beet mit Erde, Furchen und wachsender Pflanze (Keimling → Blüten → 🌾), Infofenster mit „🌱 Säen“ und „🌾 Ernten“, 4 neue Warenbilder (Säckchen, Flachspflanze, Faserbündel, Verbandsrolle), Meldungen.
- 230 automatische Tests (neu in `garden.test.js`: Datentabellen, Preise je Stufe, Baukosten-Grenze, Flachspflanze nicht kaufbar/verkäuflich, Level 7 mit Aufstieg und Geschenk, säen und nach genau 30 Minuten reif, Ernten und Säen getrennt, Säen mit Kauf, gesperrt unter Level 7, Ernten bei vollem Lager, Abreißen, Flachsbreche mit Auffüllen nur aus dem Lager, ganze Kette 1 Pflanze → 10 Verbände, Rhythmus 3 Beete je Flachsbreche, Hintergrund mit reifen Beeten, Pleiteschutz, Testpaket, Spielstand Version 13 und Umwandlung von Version 12; angepasst: Level-Tabelle, Aufstieg bis Level 7, Erfahrung je Level, höchstes Level, Preistabelle) und der Browser-Test (neu: Aufstieg auf Level 7, Beet, Flachsbreche und Webstube per Touch bauen, säen, reif, Meldung, ernten, neu säen mit Kauf, Auffüllen der Flachsbreche ohne Kaufen-Knopf, Webstube ohne Umstellen, Händler, reifes Beet nach 2 Stunden im „Willkommen zurück“) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Nach genau 30 Minuten fehlte durch Rundung ein winziger Rest bis „reif“; „Auffüllen“ rechnete bei der Flachsbreche einen ungültigen Preis aus und schrieb „kein Flachspflanze …, Gold reicht nicht“ (jetzt: „keine Flachspflanzen im Laden-Lager“); die Blüten ragten oben aus dem Beet.

### v0.15.1 – Plan für Level 7 „Die Heilstube“ (08.11.2026, nur README)

**Vorgenommen:**
- Das Kräuter-Kapitel auf dem Papier planen, bevor Code entsteht: Gesamtbild Level 7–12 und Level 7 im Detail.

**Fragen, die wir uns gestellt haben:**
- Wie kommt die Pflanze ohne Band in die Faser-Maschine? → Ernten legt sie ins Laden-Lager, von dort legt man sie ein wie einen Holzstamm (Tobias: „Ja“).
- Ernten und Säen in einem Tipp? → Nein, zwei Schritte (Tobias).
- Wie viele Beete braucht eine Flachsbreche? → 3: Mit 10 Minuten je Pflanze und Vorrat 3 läuft die Flachsbreche genau eine Wachszeit (30 Minuten).
- Passen die Preise zu den Regeln? → Ja: jede Stufe bringt mehr (1.000 → 1.250 → 1.500), und kein neues Gebäude kostet mehr, als ein Samen einbringt.
- Wie geht es nach Level 7 weiter? → Schritt für Schritt wie im Werkzeug-Kapitel: Level 8 Ringelblume und die erste Maschine mit 2 Eingängen, Level 9 eine dritte Pflanze, bis Level 10 Fasern + 3 Pflanzen, Level 11–12 weiter kombinieren (Tobias).

**Gemacht:**
- README: Plan für v0.16.0 (Abschnitt 6), Gesamtbild und Antworten in Abschnitt 4.4, Level 7 in Abschnitt 3.8, Status, Fahrplan, Entscheidungen, offene Fragen, Gesprächsprotokoll. Spiel unverändert; nur die Versionsnummer im Spiel steigt auf v0.15.1.

### v0.15.0 – Test-Knopf „Auftrag erledigen“ (08.11.2026)

**Vorgenommen:**
- Tobias' Wunsch nach dem Test von v0.14.0: ein Knopf für den Prototyp, der einen Auftrag automatisch abschließt – die Aufträge macht Tobias gerade nicht aktiv, weil die Spielmechanik im Vordergrund steht.

**Fragen, die wir uns gestellt haben:**
- Was gibt der Knopf? → Nur die Erfahrung. Keine Waren weg, kein Gold – sonst wäre es Gratis-Gold, das die Wirtschaft verfälscht. Aufsteigen kostet weiter Gold.
- Wann ist er zu sehen? → Immer, solange das Spiel ein Prototyp ist (Tobias); im Testmodus liefe die Zeit ×10, Tobias spielt aber in Echtzeit.
- Was bringt er auf Level 6? → Die Erfahrung der Stadttor-Aufträge sammelt sich bis Level 7; richtig nützlich wird er mit dem Kräuter-Kapitel und bei einem neuen Spiel.
- Muss der Spielstand umgewandelt werden? → Nein.

**Gemacht:**
- Datentabelle `data/levels.js`: `QUEST_TEST_SKIP = true`. Spielregeln in `quests.js`: `canSkipQuest`, `skipQuest` (Erfahrung und `xpTotal`, nächster Auftrag, keine Waren, kein Gold).
- Level-Fenster: lila, gestrichelter Kasten mit „🧪 Test: Auftrag erledigen“ und der Erfahrung, die er bringt; Bestätigung „Auftrag als erledigt gewertet (Test)“ und kurze Meldung.
- 211 automatische Tests (neu in `quests.test.js`: Knopf eingeschaltet, Erfahrung ohne Waren und Gold, geht auch ohne die Waren und danach normal weiter, alle Aufträge jedes Levels ergeben genau die Erfahrung und Aufsteigen braucht weiter Gold, höchstes Level sammelt Erfahrung, Spielstand-Format unverändert) und der Browser-Test (neu: Knopf ohne Testmodus sichtbar, auf Level 6 per Touch: +259 Erfahrung, kein Gold, keine Waren, alle 4 Stadttor-Aufträge, danach kein Knopf mehr) in Tablet- und Handygröße – alle bestanden.

### v0.14.0 – Fabrik läuft im Hintergrund weiter & Rohstoff-Vorrat (07.11.2026)

**Vorgenommen:**
- Tobias' Wunsch (Chat 10): Das Spiel läuft im Hintergrund weiter, aber man muss selbst nachlegen – wie Clash of Clans, nur umgekehrt. Dazu mehrere Rohstoffe je Gebäude, ein Knopf „Auffüllen“ und das Lagerhaus nur noch zum Befüllen.

**Fragen, die wir uns gestellt haben:**
- Wie lange läuft eine Fabrik ohne Spieler? → Mit einem Rohstoff nur 15 Minuten, egal wie viele Holzfäller (sie arbeiten gleichzeitig). Deshalb ein Vorrat: 3 Rohstoffe (Tobias), also 45 Minuten, und die Maschinen danach, bis ihre Zutaten aufgebraucht sind.
- Dürfen Kunden im Hintergrund kaufen? → Ja, bis die Theken leer sind (Tobias).
- Was bleibt vom Lagerhaus? → Befüllen und Ausräumen; der Nachschub fällt weg, weil er die Bänder aushebelt (Tobias).
- Wie rechnet man Stunden nach, ohne dass das Tablet hängt? → Die Fabrik Takt für Takt, bis sie stillsteht (geprüft alle 10 Sekunden Spielzeit); danach nur noch die Kunden im Schnelldurchlauf. In Portionen, mit Hinweis und Fortschrittsleiste. Laufen Waren endlos im Kreis, rechnet die Fabrik höchstens 4 Stunden nach.
- Was passiert mit der Uhr? → Gerechnet wird ab dem letzten Speichern (alle 10 Sekunden und beim Verlassen). Während des Nachrechnens wird nicht gespeichert; eine zurückgestellte Uhr ändert nichts.

**Gemacht:**
- Datentabellen: Vorrat `capacity: 3` bei Holzfällerlager, Steinbruch und Schmelzhütte; neue Tabelle `data/offline.js`; Lagerhaus ohne `supplyBuffer`; neue Gebäudetexte.
- Spielregeln: Vorrat (`queued`) in `production.js` (nacheinander verarbeiten, beim Abreißen kommen wartende Rohstoffe zurück), „Auffüllen“ in `market.js`, Nachschub aus `warehouse.js` entfernt, neues `src/core/offline.js` (Nachrechnen in Portionen, Stillstand erkennen, Bericht).
- Oberfläche: Knöpfe „⏫ Auffüllen“ und „➕ 1 Holzstamm einlegen“, Vorrat und „Leer in etwa …“ im Infofenster, drei Punkte am Gebäude; Lagerhaus-Fenster nur noch zum Befüllen; Hinweis „Die Fabrik holt die Zeit nach …“ und Fenster „Willkommen zurück“ (`src/view/offline.js`); `main.js` erkennt Pausen (App im Hintergrund, Standby) und rechnet nach.
- Spielstand-Version 12 mit Umwandlung von Version 11 (leerer Vorrat, Nachschub weg, Meldung).
- 206 automatische Tests (neu in `offline.test.js`: Vorrat aus der Datentabelle, 3 Holzstämme → 600 Blöcke, Abreißen mit Vorrat, Speichern und ungültiger Vorrat, Umwandlung von Version 11, Auffüllen aus dem Laden-Lager und per Kauf, Gold- und Level-Grenzen, Nachrechnen ergibt genau dasselbe wie das laufende Spiel, Stillstand und Schnelldurchlauf, Kunden bis die Theken leer sind, volles Laden-Lager, endloser Kreis, in Stücken nachrechnen, keine oder negative Zeit; in `warehouse.test.js`: leeres Lagerhaus bleibt leer, Umwandlung des Nachschubs) und der Browser-Test (neu: Auffüllen mit Kauf, Vorrat 3 / 3, Lagerhaus ohne Nachschub, 20 Minuten weg in der App, 2 Stunden mit geschlossenem Spiel) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Der Browser-Test zählte beim Lagerhaus auch Eisenbarren einer anderen Linie mit und schlug deshalb manchmal fehl.

### v0.13.0 – Aufträge aus dem Ort & neue Warennamen (07.11.2026)

**Vorgenommen:**
- Tobias' Wunsch nach v0.12.0: Das Spiel soll in der Gesamtheit mehr Sinn ergeben. Ein roter Faden (wachsender Ort, Bewohner, Bauabschnitte), Produktnamen, die zu ihren Zutaten passen, und Aufträge mit Erfahrung als Weg zum nächsten Level (Modell von Tobias).

**Fragen, die wir uns gestellt haben:**
- Ist es logisch, was aus zwei Produkten entsteht? → Nicht immer (z. B. Kugellager aus einem Scharnier). Lösung: Namen ändern, Rezepte behalten – so bleibt die Balance, und Tobias' Fabrik läuft weiter.
- Wo stehen die Aufträge? → Im Level-Fenster, weil die Erfahrung fürs Level gebraucht wird (Tobias).
- Wie viele gleichzeitig, und gibt es weitere Bestellungen? → Immer genau einer, 2–5 je Level, keine weiteren Anfragen – der Ladenverkauf bleibt im Vordergrund (Tobias).
- Wie viel Gold? → So viel wie an der Theke, nicht mehr; die Erfahrung steht im Vordergrund (Tobias).
- Wie passen Erfahrung und Aufstieg zusammen? → Die Aufträge eines Levels bringen genau die nötige Erfahrung; der Aufstieg kostet dann Gold.
- Was passiert mit Tobias' Fabrik auf Level 6? → Sie behält ihr Level und bekommt die Aufträge vom Stadttor; die Erfahrung sammelt sich bis Level 7.

**Gemacht:**
- Datentabellen: neue Namen, Bilder und Einstellungs-Namen für 8 Waren; `data/levels.js` mit Bauabschnitten, Geschichte, 21 Aufträgen, Aufstiegspreisen und Belohnungs-Regel.
- Neue Spielregeln `src/core/quests.js` (aktueller Auftrag, Belohnung, abgeben, Erfahrung je Level); `src/core/levels.js`: Aufsteigen mit Erfahrung und Gold, Grund, warum es noch nicht geht.
- Level-Fenster neu mit den Reitern „📜 Aufträge“ und „🏘️ Ort & Level“; Erfahrungsleiste und ❗ im Knopf „Laden-Level“; Meldungen, wenn ein Auftrag bereit ist oder man aufsteigen kann.
- Neue Warenbilder: Zahnradwelle, Räderwerk, Schlüssel, Zirkel, Gewichtstein, Uhrwerk.
- Spielstand-Version 11 mit Umwandlung von Version 10 (Namen überall, Aufträge von vorn) und Meldung beim Öffnen.
- 195 automatische Tests (neu in `quests.test.js`: neue Namen mit gleichen Rezepten und Werten, Belohnung, Erfahrung eines Levels reicht genau, Abgeben aus dem Laden-Lager, Theken zählen nicht, letzter Auftrag, höchstes Level, Speichern, Umwandlung von Version 10 mit alten Namen an allen Stellen, ungültige Aufträge; in `levels.test.js`: jedes Level mit 2–5 Aufträgen aus herstellbaren Waren, jedes Kombi-Produkt kommt in einem Auftrag vor, Aufstieg erst mit Erfahrung, dann mit Gold, neues Spiel mit echter Produktion bis Eisen) und der Browser-Test (neu: ❗ erscheint, Auftrag per Touch abgeben, Erfahrungsleiste, Aufstieg kostet 100 Gold, Reiter „Ort & Level“, Aufträge vom Stadttor auf Level 6) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Auf dem höchsten Level war die Erfahrungsleiste voll, obwohl „0“ dastand; sie zeigt jetzt den Fortschritt im Bauabschnitt.

### v0.12.0 – Nachschub aus dem Laden-Lager & Bänder leeren (07.11.2026)

**Vorgenommen:**
- Tobias' Wunsch nach Level 6: Waren aus dem Laden-Lager zurück auf ein Band bringen – ein Gegenstück zum Versandportal, am besten über das Zwischenlager (Lagerhaus). Dazu die in v0.11.1 vorgemerkten Knöpfe „Strecke leeren“ und „Zulauf leeren“.

**Fragen, die wir uns gestellt haben:**
- Neues Gebäude oder das Lagerhaus? → Das Lagerhaus (Tobias' Idee): Es kann ohnehin lagern und ausgeben und bekommt so eine klare Aufgabe.
- Einmal befüllen oder dauerhaft nachholen? → Beides: „Befüllen“ für einen Vorrat (z. B. 120 Eisenbarren), „Nachschub“ als echtes Gegenstück zum Versandportal.
- Wie verhindert man, dass der Nachschub das Baumaterial leer zieht? → Ein einstellbarer Rest bleibt immer im Laden-Lager.
- Wie viel holt der Nachschub auf einmal? → Nur bis zu 10 Stück; der Rest bleibt im Laden-Lager sichtbar und nutzbar, mehrere Lagerhäuser teilen sich eine Ware.
- Welche Zuleitung leert „Zulauf leeren“? → Die mit der falschen Ware; die richtige wartet nur auf ihre Zutat.
- Muss Tobias' Spielstand umgewandelt werden? → Ja, kurz: Lagerhäuser bekommen „kein Nachschub“ (Version 10); sonst bleibt alles, wie es ist.

**Gemacht:**
- Neue Spielregeln `src/core/warehouse.js` (befüllen, Nachschub mit Rest, ausräumen), Nachschub im Takt der Simulation und im Statuslicht; Datentabelle `supplyBuffer: 10` beim Lagerhaus.
- `src/core/belts.js`: zusammenhängende Strecke finden, Strecke leeren, gestaute Zuleitungen einer Maschine erkennen und leeren.
- Neues Fenster `src/view/warehouse.js` (Ware wählen, Menge bzw. Rest), Knöpfe in den Infofenstern von Lagerhaus, Band und Maschinen, Kreispfeil mit Warenbild am Lagerhaus, hell markierte Strecke beim angetippten Band.
- Spielstand-Version 10 mit Umwandlung von Version 9 und Meldung beim Öffnen.
- 184 automatische Tests (neu in `warehouse.test.js`: Befüllen auf 3 Fächer, Grenzen durch Laden-Lager und Platz, keine Rohstoffe, 120 Eisenbarren → 24 Eisenstangen, Nachschub hält 10 bereit, Nachschub durch die Fabrik und weiter, sobald Neues ins Laden-Lager kommt, Rest bleibt liegen, zwei Lagerhäuser teilen sich eine Ware, Ausräumen schaltet ab, Abreißen, Speichern, Umwandlung von Version 9, ungültiger Nachschub, Strecke über Abzweig und Zusammenführung, Band daneben bleibt, Strecke endet am Gebäude, Zulauf leeren nur bei falscher Ware, gemischtes Band, ohne Stau nichts) und der Browser-Test (neu: Zuleitung per Touch, Strecke antippen und leeren, Zulauf leeren an der Zimmerei, Lagerhaus mit Band zum Versandportal per Touch bauen, Befüllen mit Mengenwahl, 120 Eisenbarren laufen über das Band zurück ins Laden-Lager, Nachschub mit Rest 20, „Nachschub aus“, Ausräumen) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Eine ältere Prüfung im Browser-Test („Alle“ auf die Theke) schwankte, wenn genau dann ein Kunde kaufte; sie rechnet seine Einkäufe jetzt mit (wie schon die Prüfung mit 8 Stück).

### v0.11.1 – Test-Feedback (07.11.2026, nur README)

**Vorgenommen:**
- Tobias' Feedback zu v0.11.0 festhalten und die Idee „Bänder leeren“ vormerken, damit der nächste Chat direkt daran anknüpfen kann.

**Fragen, die wir uns gestellt haben:**
- Wie werden falsche Waren auf einer Strecke los, ohne die Bänder abzureißen? → Knopf „🧺 Strecke leeren“ am Band und „🧺 Zulauf leeren“ an blockierten Maschinen; die Waren kommen ins Laden-Lager (vorgemerkt).
- Liegt das Problem am Spiel oder an der Spielweise? → Beides ein wenig: Tobias merkt selbst, dass ein „eiserner Bestand“ an Baumaterialien hilft; der Knopf bleibt trotzdem eine gute Erleichterung.
- Jetzt programmieren? → Nein (Tobias): erst bis Level 6 spielen und Feedback sammeln.

**Gemacht:**
- README: Status, Fahrplan, Abschnitt „Vorgemerkt: Bänder leeren“, Entscheidungen, offene Fragen, Gesprächsprotokoll. Spiel unverändert; nur die Versionsnummer im Spiel steigt auf v0.11.1.

### v0.11.0 – Umbauen: Bereiche verschieben (07.11.2026)

**Vorgenommen:**
- Tobias' Wunsch nach dem Test von v0.10.2: Umbauen ist umständlich, weil man jedes Band einzeln abreißen und neu legen muss. Teile sollen sich verschieben lassen, und ein markierter Bereich – z. B. die ganze Eisen-Produktion – soll sich als Ganzes versetzen lassen. Dazu die Taste R zum Drehen.

**Fragen, die wir uns gestellt haben:**
- Wie markiert man mit dem Finger, ohne dass die Karte mitwandert? → Wie beim Förderband: Ein Finger zieht das Rechteck, zwei Finger bewegen die Karte.
- Was gehört zur Markierung? → Alles im Rechteck, auch Gebäude, die nur zum Teil darin liegen (Tobias); das gelbe Leuchten zeigt genau, was dabei ist.
- Bleibt die Linie beim Drehen verbunden? → Ja: Bänder drehen ihre Richtungen mit, Gebäude ihre Ein- und Ausgänge; auch Waren auf den Bändern drehen mit. Ein Test lässt eine gedrehte Linie in allen drei Drehungen bis ins Versandportal laufen.
- Was ist mit Bändern, die von außen hineinführen? → Sie bleiben stehen; an der neuen Stelle schließt man neu an.

**Gemacht:**
- Neue Spielregeln `src/core/area.js`: markieren, Vorschau mit belegten Feldern, verschieben mit Drehung, abreißen mit Rückerstattung.
- Bauleiste mit dem Werkzeug „✥ Verschieben“, Werkzeugleiste mit „🧹 Abreißen“ und „✥ Verschieben“, gelbe Markierung, gestrichelter Rahmen beim Ziehen, Vorschau der Gruppe mit grünen und roten Feldern, Taste R.
- 163 automatische Tests (neu in `area.test.js`: Markieren mit halb erfassten Gebäuden, Linie verschieben mit Waren und angefangenem Holzstamm, gedreht verschieben um 90°/180°/270° mit laufender Produktion bis ins Laden-Lager, Ware dreht mit, belegte Felder und Grundstücksrand, Abzweig ins Leere, Bereich abreißen mit Rückerstattung, Speichern nach dem Verschieben) und der Browser-Test (neu: Rechteck per Touch ziehen, Gruppe mit Taste R drehen und mit dem Finger verschieben, Zuleitung zeigt danach in den Eingang, Bereich abreißen mit Rückfrage, Taste R dreht ein angetipptes Gebäude) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Eine Prüfung im Browser-Test (Theke mit genau 8 Holzblöcken) schwankte, wenn genau in diesem Moment ein Kunde kaufte; sie rechnet seine Einkäufe jetzt mit.

### v0.10.2 – Fläche für 500 Gold & Warenbilder in der Bauleiste (07.11.2026)

**Vorgenommen:**
- Tobias' Rückmeldungen zu v0.10.1: Die Fläche ist noch immer ein entscheidender Faktor – jeder Kauf soll 500 Gold kosten, ohne teurer zu werden, und jede Seite soll sich 2× erweitern lassen. Außerdem fehlten in der Bauleiste die Warenbilder.

**Fragen, die wir uns gestellt haben:**
- Wie tief ist ein Streifen? → 4 Reihen, schon ab Level 1 (Tobias: „4 Reihen reichen“).
- Wie hat jede Seite Platz für 2 Käufe? Oben waren bisher nur 5 Reihen frei, rechts 10. → Die Welt ist jetzt genau 8 Felder um das Startgrundstück herum groß (38 × 30). Damit Gebäude ihre Felder behalten, beginnt sie oben bei Reihe −3 statt 0.
- Was passiert mit schon gekaufter Fläche? → Sie bleibt und zählt mit; übrig gebliebene Rest-Streifen kosten anteilig weniger.
- Warum fehlten die Bilder? → Sie wurden nur beim Start gezeichnet; nach dem Minimieren darf der Browser sie wegwerfen. Tobias bestätigte: Die Bilder waren erst nach dem Minimieren weg.

**Gemacht:**
- Datentabelle `land.js`: Streifentiefe 4, 2 Käufe je Seite, 500 Gold je Streifen. Welt mit eigener Ecke (`state.js`), Spielregeln für Preis und „wie oft noch“ (`land.js`), Zeichnen und Kamera mit der neuen Welt.
- Spielstand-Version 9 mit Umwandlung von Version 8 (Welt passend zur gekauften Fläche), Meldung beim Öffnen.
- Warenbilder: merken sich, was sie zeigen, und werden beim Öffnen der Bauleiste sowie beim Zurückkehren ins Spiel neu gezeichnet.
- Nachgestellt: ein Spielstand aus v0.10.1 auf Level 4 mit gekaufter Fläche (oben bis an den alten Rand, rechts 6 Spalten) öffnet sich mit Meldung, Fabrik und Fläche unverändert; die Schilder zeigen oben 380 Gold (3 Reihen) und rechts 250 Gold (2 Spalten).
- 155 automatische Tests (neu u. a.: 500 Gold bei jedem Kauf, 4 Reihen auf jedem Level, jede Seite genau 2×, alles gekauft = 38 × 30 für 4.000 Gold, Bauen oberhalb von Reihe 0, Rest-Streifen anteilig, Umwandlung von Version 8 auch mit Fläche über die neue Welt hinaus) und der Browser-Test (neu: Angebot 4 Spalten für 500 Gold schon auf Level 1, rechts 2× kaufen bis zum Rand, Warenbilder der Bauleiste erscheinen nach dem Wegwerfen beim Öffnen und beim Zurückkehren wieder) in Tablet- und Handygröße – alle bestanden.

### v0.10.1 – Feinschliff nach Tobias' Test (07.11.2026)

**Vorgenommen:**
- Tobias' Rückmeldungen zu v0.10.0 umsetzen: Theken, Laden-Lager, Fläche, Umstellen von Maschinen.

**Fragen, die wir uns gestellt haben:**
- Wohin waren die Teile beim Umstellen „verschwunden“? → Ins Laden-Lager (es gab nur eine kurze Meldung). Verloren ging nichts, aber es war verwirrend. Jetzt bleiben sie in der Maschine.
- Wie sieht man die Rezepte der anderen Einstellungen, ohne umzustellen? → Im Infofenster unter „Andere Einstellungen“.
- Wann werden die Theken größer? → Alle gemeinsam: 20 bis Level 3, 25 auf Level 4, 30 ab Level 5.
- Was passiert mit Theken, auf denen mehr liegt, als jetzt passt? → Der Rest kommt beim Öffnen ins Laden-Lager, mit Meldung.
- Wie viel mehr Fläche? → Ab Level 4 doppelt so tiefe Streifen bei gleichem Preis je Feld.

**Gemacht:**
- Datentabellen: Theken-Größe je Level, Laden-Lager 1.000 ab Level 4, Streifentiefe je Level.
- Spielregeln: Teile bleiben beim Umstellen in der Maschine, „Reste ins Laden-Lager“, Theken beim Laden anpassen.
- Anzeige: Infofenster mit den Rezepten aller Einstellungen und dem, was noch in der Maschine liegt; Level-Fenster nennt größere Theken und Laden-Lager.
- 150 automatische Tests (neu u. a.: Theken 20/25/30 bis Level 6, Laden-Lager 500/1.000, Streifen 4 tief ab Level 4 und am Rand der Welt kürzer, Teile bleiben beim Umstellen und mitten im Durchgang, Reste-Knopf, Spielstand mit 35 Stück auf einer Theke) und der Browser-Test (neu: andere Einstellungen im Infofenster, Umstellen und Zurückstellen ohne Verlust, Reste-Knopf, fünf Theken mit je 30 Plätzen, Laden-Lager 1.000, Fläche 4 Spalten auf Level 6) in Tablet- und Handygröße – alle bestanden.

### v0.10.0 – Techbaum, Teil 2 (06.11.2026)

**Vorgenommen:**
- Die nächste Stufe des Techbaums mit Maschinen, die zwei verschiedene Zutaten verarbeiten – nach Tobias' Wunsch nur 3 Maschinen mit je 3 Produkten statt 6 Maschinen.
- Level 4 bis 6, mit jedem Level eine Verkaufstheke mehr; die Menge auf der Theke soll sich genau einstellen lassen.

**Fragen, die wir uns gestellt haben:**
- Wie viele Maschinen? → 3 (Tobias), sonst wird es unübersichtlich; dafür 3 Einstellungen je Maschine.
- Wie werden alle Rohstoffe gleich gebraucht? → Eigene Rezepte mit 10 + 5 Grundteilen (Tobias); die Steinkette nimmt Steinplatten, damit jedes Grundteil vorkommt.
- Was passiert, wenn beide Zutaten über ein Band kommen? → Es klappt, solange das Verhältnis passt; nimmt eine Zutat überhand, staut sich der Eingang. Die Maschine zeigt das rot an („Eingang blockiert“); am sichersten bekommt jede Zutat ihren eigenen Eingang.
- Woran sieht man, was fehlt? → Bild der fehlenden Zutat an der Maschine, im Infofenster jede Zutat mit Häkchen und „fehlt noch …“.
- Was ist das Geschenk ab Level 4, wenn es keinen vierten Rohstoff gibt? → 1 Eisenerz.
- Muss Tobias' Spielstand umgewandelt werden? → Nein, das Format bleibt gleich; neue Theken kommen beim Aufstieg (und beim Laden, falls welche fehlen) dazu.

**Gemacht:**
- Datentabellen: 9 Waren, 9 Rezepte, 3 Gebäude, Level 4–6, Theken je Level und Plätze je Theke; Testpaket mit je 5 Kombi-Teilen.
- Spielregeln: Theken beim Aufstieg, Menge auf der Theke einstellen, Zutaten der Werkstatt mit Vorrat, Stau am Eingang erkennen, nicht gebrauchte Zutaten beim Umstellen zurück ins Laden-Lager.
- Anzeige: neue Warenbilder (Kurbel, Schalter, beschlagene Platte, Scharnier, Feder, Kugellager, Kette, Regler, Schloss), Sprechblase mit fehlender Zutat, Infofenster mit Zutatenliste und drei Einstellungen, Mengenwahl für die Theken, Level-Fenster nennt neue Theken, breitere Fenster.
- 145 automatische Tests (neu u. a. in `combo.test.js`: beide Eingänge, vertauschte Eingänge, Mini-Schloss, Regler, Kugellager, fehlende Zutat ohne Stau, Stau auf gemischtem Band, falsche Ware, Umstellen, Theken bis Level 6 mit 20/20/25/30/35 Plätzen, genau 8 Stück auf die Theke, Spielstand mit fehlender Theke) und der Browser-Test (neu: Menge 8 einstellen, „Alle“, Aufstieg bis Level 6, Zimmerei per Touch bauen, Infofenster mit fehlender Zutat, Umstellen, 5 Theken) in Tablet- und Handygröße – alle bestanden.
- Beim Testen gefunden und behoben: Die Sprechblase rutschte bei größerer Darstellung auf den Namen; auf dem Tablet brachen „Ware wählen“ und „Abräumen“ um und „Alle (20)“ rutschte in eine eigene Zeile. Außerdem eine Prüfung im Browser-Test, die schwankte, wenn genau beim Kauf ein Kunde bezahlte.

### v0.9.2 – Test-Feedback (06.11.2026, nur README)

**Vorgenommen:**
- Tobias' Feedback zum Test von v0.9.1 festhalten, damit der neue Chat direkt mit dem Plan für v0.10.0 starten kann.

**Fragen, die wir uns gestellt haben:**
- Ist das Grinden zu viel? → Nein, Tobias hat es sich genau so vorgestellt.
- Passen die Flächenpreise? → Noch nicht genutzt, wirken aber erschwinglich.
- Was heißt das für v0.10.0? → Die neuen Maschinen sollen mit ein paar weiteren Runden Rohstoffe erreichbar sein.

**Gemacht:**
- README: Status, Fahrplan, Ausblick v0.10.0, Entscheidungen, offene Fragen, Gesprächsprotokoll. Spiel unverändert; nur die Versionsnummer im Spiel steigt auf v0.9.2.

### v0.9.1 – Startkapital (06.11.2026)

**Vorgenommen:**
- Tobias ist beim Test in Echtzeit nach dem ersten Holzstamm fast pleite gegangen (372 Gold, der nächste Stamm kostet 550). Vorschlag von Tobias: 500 Gold Startkapital.

**Fragen, die wir uns gestellt haben:**
- Liegt es an der Spielweise? → Nein: Der erste Holzstamm muss die ersten Gebäude mitbezahlen und bringt dann höchstens rund 400 Gold – nie genug für den zweiten.
- Muss Tobias neu anfangen? → Nein, bestehende Spielstände bekommen die 500 Gold einmalig nachgezahlt.
- Soll der Pleiteschutz einen Rohstoff ohne passendes Gebäude ignorieren? → Vorerst nicht (Tobias); mit Startkapital kaum noch nötig.

**Gemacht:**
- Startgold 500 in der Datentabelle, Spielstand-Version 8 mit Nachzahlung, Meldung beim Öffnen.
- Nachgestellt: Tobias' Testspiel (Level 2, 372 Gold, Felsbrocken) öffnet sich mit 872 Gold auf Level 2.
- 125 automatische Tests (neu: Startkapital reicht nach 2 Sägewerken für den zweiten Holzstamm, Nachzahlung nur einmal) und der Browser-Test – alle bestanden.

### v0.9.0 – Fläche kaufen & erste Level (06.11.2026)

**Vorgenommen:**
- Mehr Platz für neue Maschinen: Fläche kaufen vorziehen (Tobias: Der Platz ist das Problem, nicht die Zeit).
- Erste, bewusst einfache Level, damit der Weg Holz → Stein → Eisen schon jetzt rund spielbar ist.

**Fragen, die wir uns gestellt haben:**
- Wie wächst das Grundstück, ohne dass Gebäude verrutschen? → Es bleibt ein Rechteck und wächst in Streifen an einer Seite; alles behält seine Stelle.
- Wie verhindert man versehentliche Käufe? → Erst die Fläche antippen (Streifen wird hell, Fenster mit Preis), dann „Kaufen“.
- Woran sieht man, was ein Level bringt und was fehlt? → Level-Fenster mit Häkchen-Liste, ⬆ oben in der Leiste, gesperrte Gebäude mit Schloss in der Bauleiste und beim Händler.
- Was passiert mit Tobias' Fabrik? → Sie bekommt Level 3; nichts wird gesperrt.

**Gemacht:**
- Neue Datentabellen `levels.js` und `land.js`, Level bei Gebäuden und Rohstoffen, neue Spielregeln `src/core/levels.js` und `src/core/land.js`, Level-Fenster `src/view/levels.js`.
- Spielstand-Version 7 mit Umwandlung von Version 6 (Level 3, Zähler, gekaufte Fläche).
- Nachgestellt: Ein Spielstand wie Tobias' Fabrik aus v0.8.0 öffnet sich mit Level 3, Gold und Gebäuden; die Meldung zum Flächenkauf erscheint.
- 123 automatische Tests (neu u. a.: Streifen und Preise an allen Seiten, Rand der Welt, ganze Welt kaufen, Antippen der gesperrten Fläche, Sperren beim Bauen und beim Händler, Zählen hergestellter Waren, Aufstieg mit Geschenk, neues Spiel von Holz bis Eisen, Umwandlung von Version 6) und der Browser-Test (neu: Start nur mit Holz, gesperrte Gebäude und Rohstoffe, Fläche kaufen per Touch, Aufsteigen auf Level 2 und 3 im Level-Fenster) – alle bestanden.
- Beim Testen gefunden und behoben: Die Schilder über und unter dem Grundstück lagen beim Öffnen halb unter der oberen Leiste; der Rand beim Öffnen ist jetzt etwas größer.

### v0.8.0 – Eisenstange statt Eisennägel (06.11.2026)

**Vorgenommen:**
- Tobias' Wunsch: weniger Nägel. Die Schmiede macht Eisenstangen im Verhältnis 5 : 1 wie die anderen Grundmaschinen.

**Fragen, die wir uns gestellt haben:**
- Wie heißt das neue Teil? → „Eisenstange“, passend zu Eisenerz und Eisenbarren (Tobias: „klingt sehr gut“).
- Was passiert mit vorhandenen Nägeln? → Je 5 werden zu 1 Stange (aufgerundet), überall, wo sie liegen; eine Meldung sagt, wie viele.
- Was heißt das für den Techbaum Teil 2? → „2 Eisennägel“ wird zu „1 Eisenstange“; Werte neu gerechnet als Entwurf (Abschnitt 4.2).

**Gemacht:**
- Datentabellen: Ware Eisenstange (eigene Form), Rezept „Stangen“; Eisennagel entfernt.
- Spielstand-Version 6 mit Umwandlung von Version 5 (Lager, Theken, Lagerhäuser, Bänder, Schmiede, Verkaufsliste).
- Nachgestellt: Update von v0.7.1 mit 140 Nägeln im Lager und 12 auf der Theke → 28 und 3 Eisenstangen, Meldung erscheint, kein Startfehler.
- 103 automatische Tests (neu: Schmiede 200 Barren → 40 Stangen, alle Grundmaschinen 5 : 1, Umwandlung von Version 5 mit Nägeln an allen Stellen) und der Browser-Test (Schmiede auf „Stangen“ umstellen) – alle bestanden.

### v0.7.1 – Startfehler behoben (06.11.2026)

**Vorgenommen:**
- Das Spiel startete bei Tobias nach dem Update auf v0.7.0 nicht mehr (schwarzer Bildschirm, oben nur „v“).

**Fragen, die wir uns gestellt haben:**
- Ist der Spielstand kaputt? → Nein: Ein Browser ohne Zwischenspeicher öffnet Tobias' Fabrik in v0.7.0 problemlos.
- Warum dann? → Der Browser lud nur die Startdatei neu (sie hatte als einzige eine Versionsnummer) und nahm die übrigen bis zu 10 Minuten aus dem Zwischenspeicher. Neue und alte Dateien passten nicht zusammen. Nachgestellt mit einem Testserver, der wie GitHub Pages zwischenspeichert.
- Wie verhindern wir das dauerhaft? → Versionsnummer an jeder Datei (Import-Map), ein Werkzeug, das sie schreibt, und ein Test, der prüft, dass keine Datei fehlt.

**Gemacht:**
- Import-Map in `index.html`, `tools/set-version.mjs`, Meldung bei Startfehlern.
- Nachgestellt und geprüft: Wechsel v0.6.1 → v0.7.1, v0.7.0 → v0.7.1 und v0.7.1 → eine gedachte v0.7.2 mit geänderter Datentabelle starten alle sauber; ein absichtlich eingebauter Fehler zeigt die Meldung.
- 101 automatische Tests (neu: Import-Map vollständig) und der Browser-Test (neu: alle Dateien mit Versionsnummer geladen, keine Startfehler-Meldung) – alle bestanden.

### v0.7.0 – Handel (06.11.2026)

**Vorgenommen:**
- Mit der Fabrik Gold verdienen: Händler, Verkaufstheken, Kunden; Bauen kostet Waren; Start ohne Gold; Pleiteschutz.

**Fragen, die wir uns gestellt haben:**
- Gold oder Waren als Baukosten? → Waren (Tobias), damit man zwischen Verkaufen und Bauen abwägt.
- Wie kommt man ohne Gold an die ersten Waren? → Versandportal steht schon, 20 Holzblöcke für die Bänder, das erste Sägewerk kostet nur Holzblöcke.
- Was bekommt man beim Abreißen zurück? → Genau das, was bezahlt wurde; Gratis-Gebäude geben nichts zurück.
- Wie bleiben Knöpfe im Laden-Fenster zuverlässig antippbar, obwohl es sich ständig aktualisiert? → Knöpfe werden nicht neu erzeugt, nur ihre Beschriftung geändert.

**Gemacht:**
- Neue Datei `src/core/market.js` (Händler, Theken, Kunden, Pleiteschutz, Testpaket), Baukosten in der Gebäude-Tabelle, neues Laden-Fenster `src/view/shop.js`.
- Spielstand-Version 5 mit Umwandlung von Version 4.
- 100 automatische Tests (neu u. a.: Händler, Theken, Kunden-Takt über eine Stunde, Baukosten und Rückgabe, gekürzte Bänder, Pleiteschutz, neues Spiel bis zum ersten Verkauf, Umwandlung von Version 4) und der Browser-Test (neu: Einstieg ohne Gold, Theke bestücken, Kunden kaufen, Händler, Testpaket) – alle bestanden.
- Beim Testen gefunden und behoben: Das „+Gold“ überdeckte das Laden-Level-Symbol; der Abräumen-Knopf war ohne Text unklar.

### v0.6.1 – Größeres Grundstück (06.11.2026)

**Vorgenommen:**
- Platz für eine zweite Eisen-Linie schaffen, ohne „Fläche kaufen“ vorzuziehen.

**Fragen, die wir uns gestellt haben:**
- In welche Richtung wächst das Grundstück? → Nach rechts und unten, damit bestehende Gebäude und Bänder unverändert bleiben.
- Passt auf dem Handy noch alles auf den Bildschirm? → Ja, beim Öffnen wird das ganze Grundstück gezeigt; Gebäude bleiben erkennbar (Browser-Test).

**Gemacht:**
- Grundstück 22 × 14, Welt 40 × 26, Spielstand-Version 4 mit Umwandlung.
- 69 automatische Tests (neu: Umwandlung von Version 3, Startgröße) und der Browser-Test in Tablet- und Handygröße – alle bestanden.

### v0.6.0 – Techbaum, Teil 1 (06.11.2026)

**Vorgenommen:**
- Den festgelegten Techbaum bis zu den Grundmaschinen einbauen: neue Waren, Maschinen 2 × 2, Eisen-Kette, Preistabelle.
- Bestehende Fabriken ohne Verlust übernehmen.

**Fragen, die wir uns gestellt haben:**
- Wie wächst ein gedrehtes 2 × 1-Sägewerk auf 2 × 2, ohne dass die Bänder abreißen? → Es wächst auf der Seite gegenüber den Pfeilen; die Anschlüsse bleiben, wo sie waren.
- Was, wenn dort ein anderes Gebäude oder Band steht? → Nächste freie Stelle; geht das nicht, abreißen mit Rückerstattung. Das Spiel sagt beim Öffnen Bescheid.
- Wie zeigt man „5 Barren → 5 Nägel“ richtig an? → Bei mehr als einem Stück steht die Mehrzahl.

**Gemacht:**
- Datentabellen: 12 Waren, 6 Rezepte, 8 Gebäude im Baumenü; neue Formen für Zahnrad, Barren, Mini-Platte, Nagel und Eisenerz.
- Spielstand-Version 3 mit Umwandlung von Version 1 und 2.
- 67 automatische Tests (neu: Eisen-Kette, Nägel, Preistabelle für alle Stufen, Datentabellen passen zusammen, Umwandlung alter Spielstände inkl. gedrehter, versetzter und abgerissener Maschinen) und der Browser-Test (neu: Schmelzhütte und Schmiede per Touch bauen, Eisenerz einlegen, auf Nägel umstellen) – alle bestanden.

### v0.5.2 – Techbaum festgelegt (06.11.2026, nur README)

**Vorgenommen:**
- Tobias' Antworten zum Techbaum festhalten, damit ein neuer Chat direkt mit v0.6.0 starten kann.

**Fragen, die wir uns gestellt haben:**
- Welche Namen bekommen die Maschinen? → Claude hat passende Namen gewählt (Abschnitt 4.2).
- Wie bleiben die Preise logisch, sodass man anfangs nie Minus macht? → Regel: Blöcke +9 %, jedes weitere Teil rund +20 % gegenüber seinen Zutaten; Eisennägel entstehen zu fünft aus 5 Barren.
- Was passiert mit bestehenden Sägewerken (2 × 1), wenn Maschinen 2 × 2 werden? → Sie wachsen, rücken oder werden mit Rückerstattung abgerissen (Plan für v0.6.0).

**Gemacht:**
- Festgelegter Techbaum mit Gebäuden, Größen, Freischaltungen, Rezepten und Preistabelle (Abschnitt 4.2), Plan für v0.6.0 (Abschnitt 6), Entscheidungen und offene Fragen aktualisiert.
- Spiel unverändert; nur die Versionsnummer im Spiel steigt auf v0.5.2.

### v0.5.1 – Kompaktes Lagerhaus & Versandportal (06.11.2026)

**Vorgenommen:**
- Tobias' Wünsche nach dem Test von v0.5.0: weniger Eingänge am Versandportal, kleineres Lagerhaus.
- Tobias' Techbaum festhalten und den Fahrplan danach ausrichten.

**Fragen, die wir uns gestellt haben:**
- Wo genau sitzen die Anschlüsse des 2 × 1 Lagerhauses? → Wie von Tobias beschrieben: oben links rein, unten rechts raus.
- Wie viele Eingänge braucht das Versandportal? → Einer reicht; mehrere Bänder lassen sich vorher zusammenführen.
- In welcher Reihenfolge kommen Techbaum und Handel? → Vorschlag: erst Techbaum, dann Handel (offene Frage 11).

**Gemacht:**
- Lagerhaus 2 × 1 mit neuen Anschlüssen, Versandportal 1 × 1 mit einem Eingang.
- Statuslicht passt sich der Gebäudegröße an.
- Techbaum in Abschnitt 4 abgeschrieben, Lesart und Rückfragen notiert, Fahrplan neu (v0.6.0 bis v0.10.0).
- 61 automatische Tests (neu: Anschlüsse von Lagerhaus und Versandportal) und der Browser-Test bestanden.

### v0.5.0 – Produktion (05.11.2026)

**Vorgenommen:**
- Die Fabrik zum Leben erwecken: Rohstoffe einlegen, Waren herstellen und über Bänder transportieren.
- Tobias' Vorgaben umsetzen: ein Rohstoff pro Holzfäller, Stein wie Holz, Werkstätten mit zwei Einstellungen, Lagerhaus mit 3 × 50, Versandportal, Stau bei vollem Band.

**Fragen, die wir uns gestellt haben:**
- Wie verteilen Abzweigungen fair, ohne dass eine volle Strecke alles blockiert? → Abwechselnd, volle Richtungen werden übersprungen.
- Wie kommen beim Zusammenführen alle Zuläufe dran, auch ein Gebäude neben einem vollen Band? → Bänder und Gebäude melden sich jeden Takt an, das Ziel nimmt reihum an.
- Wie testet man eine 15-Minuten-Produktion? → Testmodus (×10) für Tobias, Zeitraffer in den automatischen Tests.
- Wie bleiben bestehende Fabriken erhalten? → Spielstand-Format Version 2 mit Umwandlung von Version 1; beschädigte Spielstände werden vor dem Überschreiben gesichert.

**Gemacht:**
- Datentabellen für Waren, Rezepte, Laden; neue Gebäude Steinmetz, Lagerhaus, Versandportal.
- Simulation in festen Takten (`src/core/sim.js`) mit Stau, Aufteilen und Zusammenführen.
- Waren auf Bändern sichtbar, Statuslicht und Fortschrittsleiste an Gebäuden, Infofenster mit laufendem Status, Laden-Fenster mit Laden-Lager, Testmodus.
- Namen an Gebäuden suchen sich eine Stelle, an der sie keinen Pfeil verdecken.
- 59 automatische Tests (u. a. 200 Blöcke pro Stamm, 200 → 40 Winkel, Stau, faires Aufteilen und Zusammenführen, Lagerhaus 3 × 50, falsche Ware, Rückerstattung, Wirtschaftsrechnung, Umwandlung alter Spielstände) und der Browser-Test mit Produktionsablauf – alle bestanden, mehrfach wiederholt.
- Beim Testen gefunden und behoben: eine versehentlich doppelt ersetzte Stil-Regel, die alle Knopfreihen rechtsbündig machte; zwei Prüfungen im Browser-Test, die je nach Zeitpunkt schwankten.

### v0.4.1 – Saubere Abzweigungen (05.11.2026)

**Vorgenommen:**
- Den „unsauberen“ Look an Band-Abzweigungen beheben, den Tobias auf dem Tablet gefunden hat.
- Tobias' neues Produktionskonzept festhalten und den Plan für v0.5.0 daran anpassen.

**Fragen, die wir uns gestellt haben:**
- Warum sahen die Abzweigungen unsauber aus? → Pro Abzweig-Feld standen zwei Pfeile gedrängt in einer Ecke, einer davon genau auf der Kante zum Abzweig. Außerdem schimmerten an den Feldgrenzen feine Linien durch.
- Wie zeigt man die Richtung an Abzweigungen, ohne zu überladen? → Nur der Pfeil geradeaus steht in der Mitte; die Abzweige zeigen ihre Richtung mit dem nächsten Bandfeld.

**Gemacht:**
- Bänder werden in drei Durchgängen gezeichnet (Ränder, Laufflächen, Pfeile) und überlappen minimal: keine Fugen mehr.
- Neue Pfeil-Regel für Abzweigungen; Abzweige, die direkt in ein Gebäude führen, bekommen einen kleinen Pfeil an der Mündung; Verteiler ohne Pfeil bekommen einen Punkt.
- README: neues Produktionskonzept (Händler, Holzstamm → Holzblöcke, Sägewerk mit Einstellung, Lagerhaus, Versandportal, Verkaufstheken), Rezepttabelle mit Spalte „Stand“, neuer Plan für v0.5.0, neue offene Fragen.
- Alle 44 Tests und der Browser-Test bestanden.

### v0.4.0 – Bauen & Speichern (05.11.2026)

**Vorgenommen:**
- Gebäude und Förderbänder bauen, verschieben, drehen und abreißen.
- Den Laden zur ganzen Fläche machen, mit Knöpfen „Laden“ und „Bauen“ unten.
- Förderbänder durch Ziehen aufteilen und zusammenführen.
- Spielstand speichern.

**Fragen, die wir uns gestellt haben:**
- Wie zieht man Förderbänder mit dem Finger, ohne dass die Karte mitwandert? → Ein Finger legt Bänder, zwei Finger bewegen die Karte.
- Wie teilt man eine Strecke ohne Verteiler? → Von einem bestehenden Band aus ziehen fügt einen Ausgang hinzu.
- Was passiert, wenn der Finger beim Ziehen kurz auf gesperrte Fläche rutscht? → Die Strecke pausiert und geht weiter, sobald der Finger zurück ist.
- Wie schützen wir Spielstände vor Beschädigung? → Jeder Spielstand wird beim Laden geprüft; ist er kaputt, startet ein neues Spiel mit Hinweis.

**Gemacht:**
- Laden-Gebäude entfernt; das Grundstück trägt das Schild „Dein Laden“. Laden-Fenster mit Inventar-Platzhalter.
- Bauleiste, Vorschau beim Platzieren (grün/rot), Werkzeugleiste mit Drehen, Abbrechen, Bauen/Fertig.
- Förderbänder mit Kurven, Aufteilen, Zusammenführen, Anschluss an Gebäude, Drehen, Wisch-Abriss.
- Ein- und Ausgangspfeile an Gebäuden, Sägewerk als drittes Gebäude.
- Infofenster mit Aktionen, Rückfragen beim Abreißen und bei „Neues Spiel“, kurze Meldungen.
- Automatisches Speichern im Browser mit Prüfung beim Laden.
- 44 automatische Tests und ein Browser-Test, der alles per Touch auf Tablet- und Handygröße durchspielt – alle bestanden.
- Beim Browser-Test gefunden und behoben: Nach schnellem Wischen verschluckte Chrome den nächsten Knopfdruck; Namen verdeckten Pfeile und Symbole; der Auswahlrahmen lief durch den Namen.

### v0.3.0 – Spielfeld (05.11.2026)

**Vorgenommen:**
- Der erste Spielcode: ein Spielfeld, das man auf Tablet und Handy im Querformat bedienen kann.
- Das Spiel zum ersten Mal live schalten.

**Fragen, die wir uns gestellt haben:**
- Wie fühlt sich Verschieben und Zoomen per Touch an?
- Wie stellen wir sicher, dass man immer sieht, welche Version live ist?
- Wie testet Claude ohne eigenes Tablet?

**Gemacht:**
- Spielfeld mit Grundstück (16 × 10) und gesperrter Fläche, drei Startgebäude, Infofenster, obere Leiste mit Versionsnummer, Dreh-Hinweis im Hochformat, Vollbild-Knopf, App-Symbol.
- Code aufgeteilt in Spielregeln (`src/core/`) und Darstellung (`src/view/`), Gebäude als Datentabelle.
- 18 automatische Tests (Spielregeln, Kamera, Versionsnummer) und ein Browser-Test in Tablet-, Handy- und Hochformat-Größe, alle bestanden.
- Beim Browser-Test gefunden und behoben: Emojis wurden blass gezeichnet; auf dem Handy verdeckte der Name das Symbol.

### v0.2.0 – Spielkonzept & Fahrplan (05.11.2026)

**Vorgenommen:**
- Tobias' Antworten auf die 15 Rückfragen festhalten.
- Daraus ein Spielkonzept, einen ersten Rezeptbaum und einen Fahrplan ableiten.
- Den ersten Programmierschritt (v0.3.0) planen.

**Fragen, die wir uns gestellt haben:**
- Wie passen Fabrikspiel, Wirtschaftssimulation und Clash-of-Clans-Universum zusammen?
- Was davon geht ohne Server, was braucht einen?
- Wie entsteht der Anreiz, die Fabrik ständig umzubauen?
- Wie sieht der kleinste spielbare Kreislauf aus?

**Gemacht:**
- README neu gegliedert: Spielkonzept, Waren & Rezepte, Technik und Fahrplan sind neue Abschnitte; die alten „Bausteine“ sind im Spielkonzept und Fahrplan aufgegangen.
- Entscheidungen aus den Antworten eingetragen, neue offene Fragen gesammelt.
- Plan für v0.3.0 (Spielfeld) zur Freigabe beschrieben.
- Noch kein Spielcode (Regel 6).

### v0.1.1 – Korrektur Versionierung (05.11.2026)

**Vorgenommen:**
- Nach dem Merge von v0.1.0 einen Versions-Tag setzen.

**Fragen, die wir uns gestellt haben:**
- Was tun, wenn das Setzen von Tags nicht funktioniert?

**Gemacht:**
- Festgestellt: Claudes Arbeitsumgebung darf keine Tags pushen (die Verbindung wird jedes Mal abgelehnt).
- Versionierung umgestellt: Die Versionsnummer steht jetzt im Titel jedes Pull Requests und Merge-Commits. README und `CLAUDE.md` entsprechend korrigiert.

### v0.1.0 – Projektstart (05.11.2026)

**Vorgenommen:**
- Grundregeln der Zusammenarbeit festhalten.
- Prüfen, ob GitHub funktioniert.
- Projekt in Bausteine zerlegen und Rückfragen sammeln.
- Klären, woher wir Assets bekommen.

**Fragen, die wir uns gestellt haben:**
- Wie stellen wir sicher, dass jeder neue Chat weiß, woran wir arbeiten?
- Wie können wir bei Fehlern auf alte Versionen zurückgehen?
- Woher kommen Grafiken, damit das Spiel später anschaulich wird?

**Gemacht:**
- README zum Projektgedächtnis ausgebaut (Regeln, Ablauf, Bausteine, Entscheidungen, offene Fragen, Historie, Protokoll).
- `CLAUDE.md` angelegt, die Claude in jedem neuen Chat automatisch auf die README verweist.
- Ablauf Branch → Pull Request → Merge einmal komplett durchgespielt.
- Noch kein Spielcode (Regel 6).
