# Stand

> Zu Beginn jedes Chats lesen (zusammen mit `docs/SPIEL.md`). Kurz halten: Status, Tobias' Fabrik, nächste Schritte, offene Fragen als kurze Zeilen und die **letzten 3 Arbeitsschritte** (der neueste oben; der älteste fällt weg). Einzelheiten und Zitate stehen im Archiv (`docs/archiv/`, die alte Langfassung bis v0.36.2 in `STAND-LANGFASSUNG.md`).

| | |
|---|---|
| **Aktuelle Version** | v0.65.1 – Rückmeldung zum Techbaum, Vorschläge Tagesauftrag, Stein-Rohstoff und App (nur Doku) |
| **Phase** | Design und Grafik vorerst abgeschlossen (Tobias, Chat 30); M2 – Produktionsketten: Level 1–20 im Spiel; ab Level 19 wird alles gemischt |
| **Spielen (live)** | https://tobiasimhof.github.io/ErstesSpiel/ |
| **Nächster Schritt** | **Tobias wählt** (Vorschläge aus Chat 36 in `PLAENE.md`): Reihenfolge – Claudes Empfehlung: 1. Tagesauftrag ab Level 10, 2. Web-App (Stufe 1 zur App), 3. Level 21 mit neuem Stein-Rohstoff (A Ton, B Kalk, C Salz); dazu die Fragen zum Tagesauftrag. Danach der Entwurf. |

**Tobias' Fabrik (3D) – Level 20 abgeschlossen** (Chat 36: „Es hat ein wenig gedauert, aber genau darin soll auch der Reiz liegen“); Schmelzhütte verzaubert, die Beete werden Zauberbeete. Den Link hat er geteilt und wartet auf Meinungen. Zuletzt mit Bild: Level 19, 60.463 Gold.

Frühere Stände der Fabrik (Level 8, 10, 11 mit Zitaten; zuletzt Level 13 aus Chat 27) in `docs/archiv/STAND-LANGFASSUNG.md`.

## Fahrplan

| | Meilenstein | Inhalt |
|---|---|---|
| M0, M1 | Planung, Fabrik-Grundgerüst | erledigt |
| **M2** | **Produktionsketten** | **jetzt:** Werkzeuge (1–6), Kräuter (7–12) und Tränke (13–18) fertig; ab Level 19 alles mischen (Level 19 und 20 im Spiel) |
| M3 | Wirtschaft & Fortschritt | Nachfrage und Trends, Laden-Ausbau mit Waren, evtl. Freischaltpunkte |
| M4 | Optik & Gefühl | vorerst abgeschlossen (Chat 30): 3D, Häuser, Waren, Oberfläche, Ladebildschirm, Schriftrolle, Einführung; offen: Klänge, Animationen, Rückseiten, Stadt |
| M5–M7 | Online, Clans & Handel, App | Spielerkonto, Schwarzmarkt, Clans, Android und iOS |

**Nächste Schritte** (jeder erst nach Tobias' OK):

- **Erledigt seit Chat 25** (Einzelheiten in `PLAENE.md`): v0.39.0–v0.54.0 (Belastungstest, Level 14, Kenney-Oberfläche, Ladebildschirm, Schriftrolle, Einführung, Feinschliff, ein Spiel ohne 2D-Welt). **Jetzt:** Level 15–20 im Spiel (v0.55.0–v0.60.0, v0.63.0), Browser-Test parallel (v0.56.2), Baumenü mit Katalog (v0.61.0, v0.62.0), Lager bis 3.000 (v0.62.0), mehr Fläche ab Level 20 (v0.64.0), Techbaum des Magiers „✨ Zauberturm“ (v0.65.0).
1. **Nach Level 20** (Chat 36, `PLAENE.md`): Tagesauftrag ab Level 10; Level 21 mit neuem Stein-Rohstoff für Zwischenprodukte; App in 3 Stufen; weitere Zauber hinten angestellt. Leitlinie: alte Maschinen bekommen neue Funktionen, neue nur, wo es Sinn ergibt.
2. **3D-Grafik:** eigene Häuser für alle Gebäude und eigene 3D-Formen für die Waren (fertig, Möglichkeit B; Tobias, Chat 27: „sieht sehr gut aus“). **Für später – Rückseiten** (Chat 27): Erkennungszeichen sitzen vorn; links und rechts einer Straße sieht man eine Seite von hinten, „und da sieht man z.b. keine Unterschiede“. Eine Stadt um die Fabrik, die mit dem Level wächst (Idee).
3. **Nach hinten verschoben:** **Weiche** (Chat 26: eigene Straßen sind besser, siehe offene Frage 4).
4. **Später:** Verbesserungen mit Erfahrung, gründliche Durchsicht des Codes.

Abgelehnt: Stockwerke, Katapulte, Schienen, Großhandel, Wunschzettel mit Pflicht, alles anzubieten (Chat 34); „Umlagern“, „Alle auffüllen“, Fabrik-Übersicht pro Minute, Ring pro Stück bei Rohstoff-Gebäuden, Erinnerung zum Sichern (Chat 26: Tobias wechselt das Gerät nicht).

## Offene Fragen

Kurzfassung; die ausführlichen Fassungen mit Zitaten bis v0.36.2 stehen in `docs/archiv/STAND-LANGFASSUNG.md`.

1. **Gold-Gleichgewicht:** umsetzen und testen, nicht zu viel regulieren (Tobias, Chat 18). Stellschrauben: Theken-Tempo je Level und Preise (`data/shop.js`). Zuletzt (Chat 25): Der schnelle Start mit 500 Gold „fühlt sich sehr gut an“. Rechenwerkzeug (v0.44.0): Die Aufträge bezahlen den Aufstieg fast allein, nach etwa 443.000 Gold gibt es nichts mehr zu kaufen – Level 14–18 brauchen neue Ausgaben.
2. **Platzhalter-Zahlen** (Aufstiegspreise, Auftragsmengen, Baukosten; Fläche je Seite seit v0.42.0 170 → 500 → 2.000): beim Spielen feinjustieren, mit `ZAHLEN.md` nachrechnen.
3. **Preise Level 13** (Sand 1.100, Glas 12, Fläschchen 72): Tobias probiert sie aus.
4. **Weiche – zurückgestellt** (Tobias, Chat 26): Eigene Straßen kommen sich nicht in die Quere; ein gemischtes Band staut bei ungleichem Verhältnis, bei gleichem nimmt die Maschine beide Waren schon an einem Eingang. Wieder aufgreifen nur, wenn ein echtes Problem sie braucht.
5. **Eiserner Bestand** im Laden-Lager, den die Theken nicht anrühren – nur, wenn Tobias das möchte.
6. **Verbesserungen mit Erfahrung** (später): schneller verarbeiten, schnellere Bänder, mehr Kundschaft; `xpTotal` zählt schon mit (seit v0.56.0 nur im Hintergrund, nicht zu sehen).
7. **Laden-Lager über der Grenze:** entschieden – Abreißen, Ausräumen und „Strecke leeren“ dürfen es überfüllen (Tobias, Chat 32: „Strecke leeren kann so bleiben“).
8. **Claudes Lesarten** zu Level 9–13 (Mengen, Zeiten, Baukosten), die Tobias jederzeit ändern kann – Liste in der Langfassung.
9. **Einstieg:** am Anfang vor allem die Massenproduktion ausbauen – später austesten.
10. **Pleiteschutz:** Ein Rohstoff ohne passendes Gebäude verhindert das Geschenk – beobachten.
11. **Vor v1.0:** Test-Knopf entfernen (`QUEST_TEST_SKIP = false`). Später: Schwarzmarkt, verbundene Läden, Arbeitstitel.
12. **Anderen das Spiel zeigen:** geht seit v0.22.0 (eigene Geräte oder sichern → neues Spiel → laden; seit v0.50.0 mit eigenem Namen, seit v0.52.0 mit Hildes Einführung).
13. **Techbaum:** Werkzeuge, Kräuter und Tränke wachsen parallel; höchstens 2 Eingänge und **höchstens 4 Einstellungen je Maschine** (Tobias, Chat 32: „damit wir wissen, ab wann wir neue maschinen einführen müssen“); jedes Produkt entsteht logisch aus seinen Zutaten. Ab Level 19 alles mit allem mischen: mehr neue Produkte je Level, Abwechslung vor Gold (Chat 33).
14. **Grafik:** entschieden – frei drehbar, Mittelalter, Spiel-Farben, eigene Häuser je Gebäude; von weitem nur Statuslichter (Vorschlag A, Chat 25). Mix aus Modern und Mittelalter: entschieden – Möglichkeit B, Mittelalter mit ein paar Technik-Teilen (Zahnräder in Messing und Stahl, später Glasrohre), sparsam, ohne Greifarm (Chat 26). Offen für später: Rückseiten der Häuser unterscheidbar machen (Chat 27). Oberfläche: Kenneys UI Pack Adventure, Rahmen B mit Eisenbeschlägen, schlicht (Chat 28). Klänge: Das Paket gefällt Tobias nicht, er spielt mit Sound auf 0 (Chat 29) – andere Klänge oder Fabrik-Geräusche, später.
15. **Titel:** Richtung „Factory“; „Flussfactory“, „Zunft-Factory“, „Medieval Factory“ gefallen Tobias nicht – bis dahin Platzhalter „Factory“ auf dem Ladebildschirm.
16. **Herauszoomen in 3D:** bis zum 1,85-Fachen der Welt (höchstens 120) – die größte Welt (62 × 54, seit v0.64.0) passt aufs Tablet und knapp aufs Handy. **Belastungstest** jetzt auf dieser Fläche (270 Gebäude, etwa 1.400 Zeichenaufrufe herausgezoomt): auf dem Tablet heraus und nah 60 Bilder/s, Verschieben ruckelfrei (Tobias, Chat 35).
17. **Neue Ausgaben:** seit v0.65.0 der Techbaum des Magiers ab Level 20, bezahlt mit Waren (je Element etwa 41.000 Warenwert; Tabelle in `GEBAEUDE.md`) – Fenster „übersichtlich“, Wirkung passt (Tobias, Chat 36); die Kosten prüft er noch. Weitere Zauber (schneller arbeiten, schnellere Bänder) hinten angestellt.
18. **App** (Chat 36): ohne Neuschreiben in 3 Stufen – Web-App (Startbildschirm, ohne Internet), Android-App (Capacitor, APK von GitHub), Stores (Google 25 $ einmal und 12 Tester × 14 Tage; Apple 99 $ im Jahr und ein Mac). Vorher: Titel, Test-Knopf, Datenschutz.

## Die letzten 3 Arbeitsschritte

### v0.65.1 – Rückmeldung Techbaum, Tagesauftrag, Stein, App (04.12.2026, nur Doku)

- **Tobias (Chat 36):** Fenster „übersichtlich“, Wirkung passt, Kosten noch offen; Level 20 abgeschlossen, Link geteilt. Tagesauftrag ab etwa Level 10 („Anreiz, seine Fabrik umzubauen“); Stein mit neuem Rohstoff für Zwischenprodukte; weitere Zauber später. Frage: Wie wird das Spiel eine App?
- **Claude:** Vorschläge in `PLAENE.md` – Tagesauftrag (3 Fragen), Stein-Rohstoff als Level 21 (A Ton empfohlen, B Kalk, C Salz), App in 3 Stufen ohne Neuschreiben. **Offen:** Reihenfolge und Antworten.

### v0.65.0 – Techbaum des Magiers „✨ Zauberturm“ (30.11.2026)

- **Warum (Tobias, Chat 34/35):** ein Knopf statt eines Gebäudes, 4 Elemente, mit Waren bezahlt, Vorrat 3 → 6, Beete „wie eine Erntebank“; Antworten zur 2. Fassung: „zauberbeet hast du auch richtig verstanden“.
- **Umgesetzt:** Knopf „✨“ ab Level 20, Fenster mit 4 Karten; Holz (mit Ofen), Stein, Eisen: Vorrat 4 / 5 / 6; Pflanzen: Zauberbeete mit Ausgang (erntet selbst aufs Band, 50 Stück in 10 min), 2 bzw. 3 Samen, Erntebank 4 / 5 / 6; Spielstand-Format 22.
- **Tobias (Chat 36):** Fenster und Wirkung passen; Kosten noch offen.

### v0.64.0 – mehr Fläche ab Level 20 (30.11.2026)

- **Warum (Tobias, Chat 34/35):** „so langsam wird es ziemlich eng in der Produktion“; zur 2. Fassung: „die 25.000 passen so“, Zauberbeet richtig verstanden, „reihenfolge passt“.
- **Umgesetzt:** je Seite ein 5. Streifen ab Level 20 für 25.000 Gold (bis 62 × 54); wer schon auf Level 20 ist, bekommt die Fläche beim Öffnen mit Schriftrolle „Neuigkeiten“; Herauszoomen bis 120; Belastungstest auf 62 × 54 (90 Straßen).
- **Tobias (mit Bild, Belastungstest ganz herausgezoomt):** „Ich hatte bei beidem 60 fps und konnte auch ruckelfrei sachen verschieben.“
