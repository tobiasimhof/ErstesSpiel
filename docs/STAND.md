# Stand

> Zu Beginn jedes Chats lesen (zusammen mit `docs/SPIEL.md`). Kurz halten: Status, Tobias' Fabrik, nächste Schritte, offene Fragen als kurze Zeilen und die **letzten 3 Arbeitsschritte** (der neueste oben; der älteste fällt weg). Einzelheiten und Zitate stehen im Archiv (`docs/archiv/`, die alte Langfassung bis v0.36.2 in `STAND-LANGFASSUNG.md`).

| | |
|---|---|
| **Aktuelle Version** | v0.77.9 – Phase 2 überdenken (nur Doku) |
| **Phase** | M2 – Produktionsketten: Level 1–25 im Spiel (21 Ton, 22 Stahl, 23 längere Straßen, 24 die Hauptstraße, 25 das Stadtrecht, je mit mehr Fläche) |
| **Spielen (live)** | https://tobiasimhof.github.io/ErstesSpiel/ |
| **Nächster Schritt** | **Phase 2 (ab Level 21) überdenken:** nach dem Prinzip von Level 1–20, Ton und Stahl evtl. beide ab Level 21 (Analyse und Vorschlag in `PLAENE.md`, v0.77.9; **Tobias entscheidet**). Solange wartet **Level 26 „Der Hafen“** (Kapitel 5, Level 26–30): Waren und Seilerei stehen (`entwuerfe/level26-hafen.mjs`), offen Leitstraße, Ketten, Ton. Danach M2 Teil B und 3D-Prüfbilder. Feedback zu Level 24 und 25 steht aus (Tobias spielt Level 23, Uni geht vor). Zauberturm um Ton und Stahl als eigener Schritt. Militär nur Richtung. |

**Tobias' Fabrik (3D) – auf Level 23, einige Aufträge erledigt** (Chat 48; Bilder von Level 22 aus Chat 45: `archiv/bilder/fabrik-level22-chat45/`): oben links die große Fabrik aus Level 1–20 mit langer Reihe Rohstoff-Gebäude am Zaun, oben rechts Ton und Stahl als kleine Inseln, unten rechts Kräuter und Tränke, die Mitte leer.

Frühere Stände der Fabrik (Level 8, 10, 11 mit Zitaten; zuletzt Level 13 aus Chat 27) in `docs/archiv/STAND-LANGFASSUNG.md`.

## Fahrplan

| | Meilenstein | Inhalt |
|---|---|---|
| M0, M1 | Planung, Fabrik-Grundgerüst | erledigt |
| **M2** | **Produktionsketten** | **jetzt:** Werkzeuge (1–6), Kräuter (7–12) und Tränke (13–18) fertig; ab Level 19 alles mischen (19, 20); ab Level 21 Ton und Stahl für eine breitere Mitte (21, 22), ab 23 längere Straßen (23–25 im Spiel) |
| M3 | Wirtschaft & Fortschritt | Nachfrage und Trends, Laden-Ausbau mit Waren, evtl. Freischaltpunkte |
| **M4** | **Optik & Gefühl** | **wieder aufgenommen** (Chat 36): Durchsicht v0.65.3 mit 7 Paketen – Klang und Musik (fertig, v0.66.0), Welt (später, mit der Überarbeitung der Gebäude), Rückmeldung, Schrift und Symbole, Übersicht, Fenster, Titel; später Dorf, Rückseiten |
| M5–M7 | Online, Clans & Handel, App | Spielerkonto, Schwarzmarkt, Clans, Android und iOS; Chat 44: ganz nach hinten; Clan-Modus ab einem Level, „neues Dorf“, Militär, Kriege wie „Risiko“ als roter Faden, Namen offen |

**Nächste Schritte** (jeder erst nach Tobias' OK):

- **Erledigt seit Chat 25** (Einzelheiten in `PLAENE.md`): v0.39.0–v0.76.1 (u. a. Level 14–24, Katalog, Zauberturm, Klang, Geschichte und Anfang, schneller zeichnen, Lehrstunden); **v0.77.0 Level 25**, **v0.77.1 Tests entflochten**, **v0.77.3 Browser-Test eingefroren**, **v0.77.5 Prüfwerkzeug für Level-Entwürfe**.
1. **Nach Level 25** (`PLAENE.md`): Level 26 Hafen, Hanf als Nebenrolle (Chat 48), Rezepte nach der **Leitlinie „Hauptstraße“** (Chat 45, Weg A seit v0.76.0, Stahl teuer, Papier in der Webstube); Zauberturm um Ton und Stahl (Chat 46, eigener Schritt); Ton und Stahl bis Level 30, dann Nahrung, am Ende Waffen und Kaserne (Chat 45); Flächenstreifen 24 und 25 nachjustieren, wenn die Produktion von Level 25 feststeht (Chat 44); Nahrung (Weizen) als späteres Kapitel (Idee); jedes Level verlangt neue Straßen (Chat 41), die „Raute“ (Stufen in `ZAHLEN.md`); Grafik und Oberfläche (Durchsicht v0.65.3) nach hinten geschoben (Chat 42); Tagesauftrag später als Ergänzung (2 Waren, mehr Gold); weitere Zauber hinten angestellt. Leitlinie: alte Maschinen bekommen neue Funktionen, neue nur, wo es Sinn ergibt.
2. **3D-Grafik, für später – Rückseiten** (Chat 27): Erkennungszeichen sitzen vorn; links und rechts einer Straße sieht man eine Seite von hinten, „und da sieht man z.b. keine Unterschiede“. Eine Stadt um die Fabrik, die mit dem Level wächst (Idee). Statt eigener Figur die Fläche gestalten wie bei CoC (Chat 42, `AUSBLICK.md`).
3. **Nach hinten verschoben:** **Weiche** (Chat 26: eigene Straßen sind besser, siehe offene Frage 4).
4. **Später:** Verbesserungen mit Erfahrung, gründliche Durchsicht des Codes.

Abgelehnt: Stockwerke, Katapulte, Schienen, Großhandel, Wunschzettel mit Pflicht, alles anzubieten (Chat 34); „Umlagern“, „Alle auffüllen“, Fabrik-Übersicht pro Minute, Ring pro Stück bei Rohstoff-Gebäuden, Erinnerung zum Sichern (Chat 26: Tobias wechselt das Gerät nicht).

## Offene Fragen

Kurzfassung; die ausführlichen Fassungen mit Zitaten bis v0.36.2 stehen in `docs/archiv/STAND-LANGFASSUNG.md`.

1. **Gold-Gleichgewicht:** umsetzen und testen, nicht zu viel regulieren (Tobias, Chat 18). Stellschrauben: Theken-Tempo je Level und Preise (`data/shop.js`). Zuletzt (Chat 25): Der schnelle Start mit 500 Gold „fühlt sich sehr gut an“. Rechenwerkzeug (v0.44.0): Die Aufträge bezahlen den Aufstieg fast allein; neue Ausgaben siehe Frage 17.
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
14. **Grafik:** entschieden – frei drehbar, Mittelalter, Spiel-Farben, eigene Häuser je Gebäude; von weitem nur Statuslichter (Vorschlag A, Chat 25). Mix aus Modern und Mittelalter: entschieden – Möglichkeit B, Mittelalter mit ein paar Technik-Teilen (Zahnräder in Messing und Stahl, später Glasrohre), sparsam, ohne Greifarm (Chat 26). Offen für später: Rückseiten der Häuser unterscheidbar machen (Chat 27). Oberfläche: Kenneys UI Pack Adventure, Rahmen B mit Eisenbeschlägen, schlicht (Chat 28). Klang: fertig (v0.66.0, leiser in v0.66.2; Tobias, Chat 37: „Alles hört sich sehr gut an“).
15. **Titel:** Richtung „Factory“; „Flussfactory“, „Zunft-Factory“, „Medieval Factory“ gefallen Tobias nicht – bis dahin Platzhalter „Factory“ auf dem Ladebildschirm.
16. **Herauszoomen in 3D:** bis zum 1,85-Fachen der Welt (höchstens 190) – die größte Welt (102 × 94, seit v0.77.0) passt aufs Tablet, knapp aufs Handy; ob Knöpfe sie verdecken, prüft kein Test (Chat 47: Frage für später). **Belastungstest** (546 Gebäude, Chat 44): weit 40, nah 60 Bilder/s. Seit v0.74.0 gleiche Häuser gemeinsam gezeichnet (weit 41 statt 2.260 Zeichenaufrufe); Chat 46: „viel flüssiger“, noch nicht abgelesen (jetzt 837 Gebäude).
17. **Neue Ausgaben:** seit v0.65.0 der Techbaum des Magiers ab Level 20, bezahlt mit Waren (je Element etwa 41.000 Warenwert; Tabelle in `GEBAEUDE.md`) – Fenster „übersichtlich“, Wirkung passt (Tobias, Chat 36); die Kosten prüft er noch. Weitere Zauber (schneller arbeiten, schnellere Bänder) hinten angestellt.
18. **App** (Chat 36): vorerst nichts umsetzen (Tobias wollte sich nur informieren; Ziel ist das echte „Spiel aus dem Playstore“-Gefühl, die Web-App „aktuell Quatsch“). Weg ohne Neuschreiben: Android-App (Capacitor), Stores (Google 25 $ und 12 Tester × 14 Tage; Apple 99 $ im Jahr).

## Die letzten 3 Arbeitsschritte

### v0.77.9 – Phase 2 überdenken (22.12.2026, nur Doku)

- **Tobias (Chat 48):** ab Level 21 „kleine Fabrik“, die man nach den Aufträgen abreißt; Prinzip von Level 1–20 übertragen.
- **Claude:** nachgemessen: Es liegt an Level 21–23, nicht an 24–25; Vorschlag in `PLAENE.md`.
### v0.77.8 – Entwurf Level 26 begonnen (21.12.2026, nur Doku)

- **Tobias (Chat 48):** ohne Schiffsglocke, mit Seilerei, Schiffslaterne aus mehreren Ketten; Straßen „wie im ersten Teil bis zur Landkarte“.
- **Claude:** Entwurf mit Seil, Lot, Schiffslaterne, Kompass, Seekarte (Offenes leer); Vorschlag Leitstraße.
### v0.77.7 – Vorbereitung Level 26 (21.12.2026, nur Doku)

- **Tobias (Chat 48):** Kapitel 5 = Level 26–30; Hanf eine Nebenrolle, später evtl. mehr.
- **Claude:** Bestandsaufnahme Level 26 und M2 Teil B in `PLAENE.md`; falsches „Kapitel-Ende“ hier berichtigt.
