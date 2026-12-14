# Stand

> Zu Beginn jedes Chats lesen (zusammen mit `docs/SPIEL.md`). Kurz halten: Status, Tobias' Fabrik, nächste Schritte, offene Fragen als kurze Zeilen und die **letzten 3 Arbeitsschritte** (der neueste oben; der älteste fällt weg). Einzelheiten und Zitate stehen im Archiv (`docs/archiv/`, die alte Langfassung bis v0.36.2 in `STAND-LANGFASSUNG.md`).

| | |
|---|---|
| **Aktuelle Version** | v0.72.1 – Entwurf Level 23 „Das Badehaus“ (nur Doku) |
| **Phase** | M2 – Produktionsketten: Level 1–22 im Spiel (21 Ton, 22 Stahl, je mit mehr Fläche); als Nächstes Level 23 „Das Badehaus“ |
| **Spielen (live)** | https://tobiasimhof.github.io/ErstesSpiel/ |
| **Nächster Schritt** | **Tobias beantwortet die 4 Fragen zum Entwurf Level 23** (Seite „Level 23 Badehaus“, `PLAENE.md`) und gibt das OK; vorgeschlagen: Level 23 als v0.73.0, danach „Die Lehrstunden“ (v0.74.0). Den neuen Anfang (v0.72.0) schaut er sich noch an. |

**Tobias' Fabrik (3D) – Level 21 abgeschlossen, spielt Level 22** (Chat 42: Level 21 „hat sich gut angefühlt“, Level 22 „dauert schon etwas länger durch die Aufträge, was ich gut finde“).

Frühere Stände der Fabrik (Level 8, 10, 11 mit Zitaten; zuletzt Level 13 aus Chat 27) in `docs/archiv/STAND-LANGFASSUNG.md`.

## Fahrplan

| | Meilenstein | Inhalt |
|---|---|---|
| M0, M1 | Planung, Fabrik-Grundgerüst | erledigt |
| **M2** | **Produktionsketten** | **jetzt:** Werkzeuge (1–6), Kräuter (7–12) und Tränke (13–18) fertig; ab Level 19 alles mischen (19, 20); ab Level 21 Ton und Stahl für eine breitere Mitte (21, 22 im Spiel) |
| M3 | Wirtschaft & Fortschritt | Nachfrage und Trends, Laden-Ausbau mit Waren, evtl. Freischaltpunkte |
| **M4** | **Optik & Gefühl** | **wieder aufgenommen** (Chat 36): Durchsicht v0.65.3 mit 7 Paketen – Klang und Musik (fertig, v0.66.0), Welt (später, mit der Überarbeitung der Gebäude), Rückmeldung, Schrift und Symbole, Übersicht, Fenster, Titel; später Dorf, Rückseiten |
| M5–M7 | Online, Clans & Handel, App | Spielerkonto, Schwarzmarkt, Clans, Android und iOS |

**Nächste Schritte** (jeder erst nach Tobias' OK):

- **Erledigt seit Chat 25** (Einzelheiten in `PLAENE.md`): v0.39.0–v0.69.1 (u. a. Level 14–21, Katalog, Lager bis 3.000, Fläche ab Level 20, Zauberturm, Klang, Bauen und Menü); **v0.70.0 Level 22**, v0.70.1–v0.70.3 Story geplant, **v0.71.0 neue Geschichte (Texte)**, **v0.72.0 der neue Anfang**, v0.72.1 Entwurf Level 23.
1. **Nach Level 22** (`PLAENE.md`): Bewohner je Bereich (Chat 41; Texte und Anfang fertig, Lehrstunden in v0.73.0), Level 23 „Das Badehaus“ (Chat 38; ab 23 längere Straßen aus vorhandenen Waren, mehr in die Breite, Chat 42; Entwurf v0.72.1), bis Level 25 je Level ein Flächenstreifen, je 25.000 teurer (Chat 41); jedes Level verlangt neue Straßen (Chat 41): flach anfangen, Mitte (Stufe 3–4) dick, oben schmal (die „Raute“, Stufen in `ZAHLEN.md`); Grafik und Oberfläche (Durchsicht v0.65.3) nach hinten geschoben (Chat 42); Tagesauftrag später als Ergänzung (2 Waren, z. B. 20 Mörser + 20 andere, mehr Gold, kein Tauschen); weitere Zauber hinten angestellt. Leitlinie: alte Maschinen bekommen neue Funktionen, neue nur, wo es Sinn ergibt.
2. **3D-Grafik:** eigene Häuser für alle Gebäude und eigene 3D-Formen für die Waren (fertig, Möglichkeit B; Tobias, Chat 27: „sieht sehr gut aus“). **Für später – Rückseiten** (Chat 27): Erkennungszeichen sitzen vorn; links und rechts einer Straße sieht man eine Seite von hinten, „und da sieht man z.b. keine Unterschiede“. Eine Stadt um die Fabrik, die mit dem Level wächst (Idee). Statt eigener Figur die Fläche gestalten wie bei CoC (Chat 42, `AUSBLICK.md`).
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
14. **Grafik:** entschieden – frei drehbar, Mittelalter, Spiel-Farben, eigene Häuser je Gebäude; von weitem nur Statuslichter (Vorschlag A, Chat 25). Mix aus Modern und Mittelalter: entschieden – Möglichkeit B, Mittelalter mit ein paar Technik-Teilen (Zahnräder in Messing und Stahl, später Glasrohre), sparsam, ohne Greifarm (Chat 26). Offen für später: Rückseiten der Häuser unterscheidbar machen (Chat 27). Oberfläche: Kenneys UI Pack Adventure, Rahmen B mit Eisenbeschlägen, schlicht (Chat 28). Klang: fertig (v0.66.0, leiser in v0.66.2; Tobias, Chat 37: „Alles hört sich sehr gut an“).
15. **Titel:** Richtung „Factory“; „Flussfactory“, „Zunft-Factory“, „Medieval Factory“ gefallen Tobias nicht – bis dahin Platzhalter „Factory“ auf dem Ladebildschirm.
16. **Herauszoomen in 3D:** bis zum 1,85-Fachen der Welt (höchstens 145) – die größte Welt (78 × 70, seit v0.70.0) passt aufs Tablet, knapp aufs Handy. **Belastungstest** (483 Gebäude): Tobias hat ihn noch nicht abgelesen (Chat 41; Chat 42: „hab ich im Hinterkopf“); auf 62 × 54 hatte er 60 Bilder/s. Ruckelt es, Häuser gleicher Art zusammenfügen oder von weitem ohne Schatten zeichnen.
17. **Neue Ausgaben:** seit v0.65.0 der Techbaum des Magiers ab Level 20, bezahlt mit Waren (je Element etwa 41.000 Warenwert; Tabelle in `GEBAEUDE.md`) – Fenster „übersichtlich“, Wirkung passt (Tobias, Chat 36); die Kosten prüft er noch. Weitere Zauber (schneller arbeiten, schnellere Bänder) hinten angestellt.
18. **App** (Chat 36): vorerst nichts umsetzen (Tobias wollte sich nur informieren; Ziel ist das echte „Spiel aus dem Playstore“-Gefühl, die Web-App „aktuell Quatsch“). Weg ohne Neuschreiben: Android-App (Capacitor), Stores (Google 25 $ und 12 Tester × 14 Tage; Apple 99 $ im Jahr).

## Die letzten 3 Arbeitsschritte

### v0.72.1 – Entwurf Level 23 „Das Badehaus“ (14.12.2026, nur Doku)

- **Tobias (Chat 43):** „zeige mir den Plan für lvl 23“.
- **Claude:** Seite „Level 23 Badehaus“: Badestube (Agnes, Bereich Erde) mit Salbe, Rasierzeug, Nähzeug, Badertasche; Zwirn (Webstube), Werkzeugkiste (Kunstschreinerei); längere Straßen aus vorhandenen Waren; 4 Aufträge (62.170 Gold), Aufstieg 35.000, 8. Streifen 100.000. **Offen:** 4 Fragen, OK.

### v0.72.0 – Der neue Anfang (14.12.2026)

- **Tobias (Chat 42):** „1. Ja passt 2. Version A 3. A 4. A 5. Ja passt bei mir alles so … DU kannst gerne anfangen“.
- **Claude:** Sprechblase (breit unten, großes Gesicht), Vorspann mit Hildes Namensfrage, altes Sägewerk im neuen Spiel, Jakob beim ersten Brett, Jakobs Lektion „Stäbe“, Hildes „Du bleibst doch?“, nach dem Aufstiegsbrief spricht der Meister; Format 24. **Offen:** Tobias' Eindruck.

### v0.71.1 – Entwurf v0.72.0 „Die Auftritte“ (14.12.2026, nur Doku)

- **Tobias (Chat 42):** „Ja, plane v0.72.0 und zeig mir den Entwurf“.
- **Claude:** Seite mit nachgebauten Bildschirmen: Sprechblase, Vorspann mit Namensfrage, altes Sägewerk, Jakobs Rückkehr, Stäbe-Lektion, „Du bleibst doch?“, Meister nach dem Aufstiegsbrief; Lehrstunden als v0.73.0. Beantwortet in v0.72.0.
