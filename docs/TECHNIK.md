# Technik

Wie das Spiel gebaut ist. Nur lesen, wenn programmiert wird; die Arbeitsregeln stehen in `CLAUDE.md`. Die alte Langfassung mit Einzelheiten je Datei und Test (bis v0.36.2) steht in `docs/archiv/TECHNIK-LANGFASSUNG.md`; was sich wann geändert hat, in `docs/archiv/VERSIONEN.md`.

## Grundsätze

- **Browser-Spiel** (HTML, JavaScript, Canvas, three.js für 3D), **kein Build-Schritt:** Der Browser lädt die Dateien direkt. GitHub Pages veröffentlicht `main` aus dem Hauptordner (`.nojekyll` schaltet GitHubs Umwandlung ab). Nach einem Merge dauert es einige Minuten, bis die neue Version online ist.
- **Spielregeln getrennt von der Darstellung:** `src/core/` kennt keine Grafik – testbar, später auch auf einem Server lauffähig. Inhalte stehen nur in den Datentabellen (`src/core/data/`), neue Inhalte sind neue Zeilen.
- **Simulation in festen Takten** (`src/core/sim.js`). Verpasste Zeit wird beim Öffnen und Zurückkommen nachgerechnet: Takt für Takt, bis die Fabrik stillsteht, danach nur die Kunden; in Portionen mit Anzeige, ohne zu speichern. Ein Takt kostet etwa 0,2 ms – der Engpass ist das Zeichnen.
- **Eine Ansicht (3D):** `src/main.js` verbindet Spielregeln, Oberfläche (`src/ui/`) und die 3D-Ansicht, die es nachlädt (`await import('./view3d/view3d.js')`; `resize`, `draw(state, camera, ui)`, `clearCache`). Die Steuerung (`src/ui/controller.js`) fragt die 3D-Kamera, welches Feld unter dem Finger liegt (`tileAt`), und verschiebt über sie (`panScreen`).
- **Ein Spielstand:** unter `erstesspiel-spielstand-3d-test` (`GAME_SLOT` in `src/ui/storage.js`; der alte 2D-Spielstand wird nicht mehr geladen). Spielstand-Format in `src/core/save.js` (bei Änderungen `SAVE_VERSION` erhöhen, alte Stände umwandeln); als Datei sichern und laden in `src/ui/backup.js` (Endung `.txt`, weil Chrome auf Android `.json` nicht teilt).
- **3D mit Kenneys Modellen** (CC0, www.kenney.nl): nur die gebrauchten `.glb`-Dateien liegen in `assets/kenney/<Paket>/` (mit `Textures/colormap.png` und `License.txt`), welche, steht in `MODELS` (`src/view3d/kenneyParts.js`); ein Test prüft beides. Alle Modelle eines Pakets färben sich über eine Farbtafel (16 Spalten × 4 Bänder); für die Farben des Spiels und die Holz-Bänder malt `recolorPixels` einzelne Felder nach. **Wenige Zeichenaufrufe** (`merge.js`, `houseSets.js`): Ein Haus wird beim Bauen ein Teil je Material; ein `InstancedMesh` je Art, Drehung und Material zeichnet alle gleichen Häuser (auch Bewegtes, Leuchtendes, Pflanzen). Bänder, Pfeile, Zaun, Bäume und Felsen sind je ein Teil; Waren `InstancedMesh` je Sorte (Formen aus `itemForms.js`); Markierungen `flatRects`. Von weitem (`SIGN_FAR`) Statuslichter statt Schilder (`Points`), kein Portal-Schimmer, Schatten nur nach Änderungen (`shadowVersion`). Belastungstest: weit 41, nah 280 Zeichenaufrufe (vorher 2.260 / 1.320).
- **three.js** liegt unverändert in `vendor/three-0.187.0/` (MIT, Version im Ordnernamen, ohne `?v=`).
- **Versionsnummer an jeder Datei:** Die Import-Map in `index.html` hängt an jede Programmdatei `?v=<Version>`, damit der Browser nie alte und neue Dateien mischt. `node tools/set-version.mjs A.B.C` schreibt Version und Import-Map (ohne Zahl: nur die Import-Map, z. B. nach einer neuen Datei); ein Test prüft das.
- **Startet das Spiel nicht,** erscheint eine Meldung mit dem Fehlertext statt eines schwarzen Bildschirms.

## Projektstruktur

| Pfad | Inhalt |
|---|---|
| `CLAUDE.md`, `README.md` | Arbeitsregeln für Claude; kurze Startseite mit Link zum Spielen |
| `docs/STAND.md`, `docs/SPIEL.md` | Wo wir stehen; das Spiel kurz (zu Beginn jedes Chats) |
| `docs/inhalte/` | Einzelheiten zum Spiel: `LEVEL.md`, `GEBAEUDE.md`, `WAREN.md`, `BEDIENUNG.md`, `AUSBLICK.md`; `ZAHLEN.md` wird von `tools/zahlen.mjs` geschrieben |
| `docs/TECHNIK.md` | Diese Datei |
| `docs/archiv/` | Verlauf: Entscheidungen, Versionen, Gespräche, Pläne, Konzept, Langfassungen von Stand, Spiel und Technik bis v0.36.2 – nur durchsuchen |
| `index.html` | Gerüst der Oberfläche, Import-Map (Spieldateien mit `?v=`, dazu three.js) |
| `manifest.webmanifest`, `assets/icons/` | „Zum Startbildschirm hinzufügen“ (Name, Symbol, Vollbild, Querformat); Symbole aus `tools/make-icons.py` |
| `assets/kenney/` | Kenneys Modelle für die 3D-Ansicht (Fantasy Town Kit, Castle Kit, die Bänder aus dem Factory Kit) |
| `assets/kenney-ui/` | Bilder aus Kenneys UI Pack Adventure für die Oberfläche (doppelt groß, halb so groß gezeigt; `button_green.png` aus `button_red.png`, `button_dark.png` aus `button_brown.png` umgefärbt), mit Lizenz; genutzt in `style.css` |
| `assets/klang/` | Musik (`musik/`, 4 Stücke, Stereo, −18 LUFS) und Geräusche (`geraeusche/`, Mono), MP3 mit 96 kbit/s, alles CC0; Quellen, Lizenzen und Umwandlung in `QUELLEN.md` |
| `assets/titel/ladebild.jpg` | Hintergrund des Ladebildschirms: einmal aufgenommen aus der eigenen 3D-Welt (Belastungstest, ohne Schilder, 1920 × 1080) |
| `vendor/` | three.js mit `GLTFLoader` und seinen Hilfsdateien; `vendor/README.md` |
| `src/version.js`, `src/main.js`, `src/style.css` | Versionsnummer; Verbindung von Regeln, Oberfläche und Zeichner (Spielschleife, Speichern, Menü, Nachrechnen); Aussehen der Oberfläche (am Ende die Regeln für schmale Handys unter 820 px) |
| **`src/core/` – Logik** | |
| `core/data/buildings.js` | Gebäude (Größe, Anschlüsse, Farbe, Tipp, Produktion), Katalog-Bereiche (`BUILD_TABS`), immer in der Leiste (`BUILD_ALWAYS`), Farben (`TAB_COLORS`) |
| `core/data/items.js`, `core/data/recipes.js` | Waren (Name, Preis, Aussehen); Rezepte (Zutaten, Ergebnis, Zeit, evtl. eigenes Level) |
| `core/data/shop.js` | Laden-Lager, Theken (Plätze, Tempo `customerSeconds` je Level, `COUNTERS`), Startkapital `START_GOLD`, Startvorrat, Testpaket, `STORAGE_UPGRADE` |
| `core/data/levels.js`, `story.js`, `land.js`, `offline.js` | Laden-Level (Geschichte, Lehrer `teacher`, Aufträge, Aufstieg, Geschenk mit `giftBy`, `QUEST_TEST_SKIP`); Figuren und Kapitel (`PEOPLE`, `CHAPTERS`); Fläche kaufen (`LAND_MORE` ab Level 10); Grenzen für das Nachrechnen |
| `core/state.js`, `dirs.js`, `geometry.js` | Spielzustand und Raster (neues Spiel mit `oldSawmill`, `OLD_SAWMILL`); Himmelsrichtungen; Größe, Drehung, Felder und Anschlüsse von Gebäuden |
| `core/buildings.js`, `belts.js`, `area.js` | Gebäude bauen, verschieben, drehen, abreißen; Förderbänder legen, aufteilen, zusammenführen, Strecke und Zulauf leeren; Bereich markieren und als Ganzes bewegen, Bereich kopieren (`planAreaCopy`, `copyArea`: alles oder nichts) |
| `core/production.js`, `warehouse.js`, `sim.js` | Was Gebäude tun (einlegen, herstellen, wachsen, versenden, Status; Feuerfach `fuelSlot`, `refuel` – Rezept `fuel`, Gebäude `production.fuel`); Lagerhaus und Laden-Lager; Takte, Waren auf Bändern, Stau |
| `core/shop.js`, `market.js` | Laden-Lager (`STORAGE_STEPS`), Baukosten, Theken-Tempo je Level, Lager vergrößern; Händler, Theken, Kunden (eigener Zufall im Spielstand), Theken kaufen, Pleiteschutz, Testpaket, Auffüllen, Säen |
| `core/levels.js`, `quests.js`, `land.js` | Freischalten, Aufstieg (sobald alle Aufträge abgegeben sind), Rezepte mit eigenem Level; Aufträge und Belohnung („1 von 4“, Erfahrung nur im Hintergrund), Test-Knopf; Fläche je Level und Preis je Streifen |
| `core/data/magic.js`, `core/magic.js` | Techbaum des Magiers: Elemente, Gebäude, Kosten je Stufe; Stufe je Element (`state.magic`), am Gebäude `building.magic` (`syncMagic`), Verzaubern (`magicPlan`, `enchant`) |
| `core/belastungstest.js` | Belastungstest: voll bebaute größte Fläche (Level 25, 102 × 94, 837 Gebäude) nach den echten Regeln; `main.js` zeigt sie unter `?belastungstest=1` mit eigenem Speicherplatz (`STRESS_SLOT`) und speichert nie |
| `core/offline.js`, `save.js` | Verpasste Zeit nachrechnen, Bericht „Willkommen zurück“; Spielstand in Text umwandeln, prüfen, alte Formate umwandeln (Format 25) |
| `core/player.js` | Name des Spielers (`playerName`, bis 16 Zeichen, `cleanPlayerName`, `setPlayerName`) |
| `core/data/tutorial.js`, `core/tutorial.js` | Führungen (`GUIDES`: Einführung, Jakobs Lektion, Lehrstunden `LESSONS`): Schritte als Daten (Ereignis oder Liste; je Lage Text und Ziel; oder Gespräch `talk`); `lessonAt`, `startLesson`; Stand im Spielstand (`state.tutorial`, `guide`), Ereignisse merken (`noteTutorial`), Lieferung und Verkauf (`advanceTutorial`), Überspringen, Beenden, von vorn (`startTutorial`), Lektion (`startGuide`); erster Kunde nach 5 s |
| **`src/ui/` – Oberfläche** | |
| `ui/controller.js`, `input.js`, `press.js` | Modi (Ansehen, Bauen, Band, Abreißen, Bereich) und was Gesten und Tasten darin tun; Touch, Maus, Mausrad, zwei Finger (auch drehen), `onGesture` beim Wischen; Knöpfe reagieren aufs Loslassen (`onPress`) |
| `ui/hud.js`, `buildbar.js`, `panels.js` | Obere Leiste, Menü ☰ als Fenster in der Mitte (`#menu`); unten Schnellleiste (`#build-bar`, beim Wischen weg: `setSwiping`), Katalog, Werkzeug-Knöpfe und Schild; Infofenster, Fenster, Rückfragen, Meldungen |
| `ui/buildingInfo.js`, `buildingFace.js` | Inhalt des Infofensters mit Warenbildern; was ein Gebäude anzeigt (Produkt, Ring, „?“, Vorrat) – reine Abfrage für die 3D-Schilder |
| `ui/shop.js`, `warehouse.js`, `levels.js`, `magic.js`, `offline.js` | Laden-Fenster (Lager, Theken, Händler); Lagerhaus befüllen; Level-Fenster (Aufträge, Chronik, Ort & Level, `unlockText`); Fenster „✨ Zauberturm“; Nachrechnen und „Willkommen zurück“ |
| `ui/itemArt.js`, `format.js` | Aussehen der Waren (Warenbilder, auch für die 3D-Schilder); Texte für Zahlen, Waren, Kosten, Zeiten |
| `ui/sound.js`, `audio.js` | Ton (Web Audio, erst nach dem ersten Antippen, `startAudio`): Musik über ein `<audio>` mit `createMediaElementSource` (nur das laufende Stück; `musicRound`, 30–60 s Pause), Geräusche als AudioBuffer (`SOUNDS`, Schleife `loop`), Einstellung im Browser (`erstesspiel-audio-2`); Regler im Menü (`createAudioControls`) |
| `ui/factorySound.js`, `credits.js` | Fabrik-Geräusche: Gebäude → Klang (`FACTORY_SOUNDS`), wer zu hören ist (`factoryVoices`: arbeitet, nah der Bildmitte, höchstens 4, still ab `farDistance`); „📜 Mitwirkende“ (`CREDITS`) |
| `ui/loading.js`, `name.js` | Ladebildschirm (steht in `index.html` als `#loading`): Balken, Tipps, „Wie heißt du?“, mindestens 2 Sekunden, dann ausblenden – `main.js` (`boot()`) wartet aufs Nachholen der Zeit; Namensfeld und Fenster „✏️ Name ändern“ |
| `ui/letter.js`, `letters.js` | Schriftrolle (rollt sich auf, Briefe in einer Reihe, „✓ Gelesen“ oder eigener Knopftext, `onRead`; über den Fenstern); was in den Briefen steht (Aufstieg, Neuigkeiten, beschädigter Spielstand, Geschenk des Händlers – ohne Bildschirm, in node testbar) |
| `ui/talk.js` | Sprechblase: Gesicht, Erzähler, Namensfeld, Wahl (`choices`), Gespräche in einer Reihe (`show`, `onDone`) |
| `ui/tutorial.js` | Kleines Fenster (Hilde oder ein Meister), Pfeil und Ring, Gesprächsschritte: welche Lage gilt (`when`), wo das Ziel liegt (`buildingRect` aus `main.js`), ✕/„Weiter ›“/„Beenden“; `frame()` je Bild, `check()` alle 0,4 s, `note()` (`onEvent`) |
| `ui/storage.js`, `backup.js` | Speichern im Browser (`GAME_SLOT`, Belastungstest eigener Platz); Spielstand als Datei sichern und laden |
| **`src/view3d/` – 3D-Grafik** | |
| `view3d/view3d.js`, `camera3d.js` | Lädt die Modelle, baut Zeichner, Welt und Kamera; frei drehbare Kamera (Neigung mit dem Zoom, `tileAt`, `panBy`, `zoomAt`, `rotate`, `fitRect`; herauszoomen bis zum 1,85-Fachen der Welt, höchstens 190) |
| `view3d/scene3d.js` | Die Fabrik als 3D-Welt: Licht und Schatten, Boden, Zaun, Bäume, Gebäude mit Pfeilen und schwebendem Schild, Bänder, Waren, Vorschau beim Bauen, Bereich markieren (`syncArea`), Fläche kaufen (`syncLand`); Abfragen für den Browser-Test |
| `view3d/merge.js`, `houseSets.js` | Teile je Material zusammenfügen (`mergeMeshes`, `mergeStatic`, `disposeMerged`), flache Rechtecke als ein Teil (`flatRects`); gleiche Häuser gemeinsam zeichnen (`createHouseSets`: `add`, `remove`, `note`, `flush`, `setCrop`) |
| `view3d/itemForms.js`, `items3d.js` | Formen der 92 Waren auf dem Band als Daten aus Grundkörpern (ohne three.js, in node testbar); daraus je Ware ein Teil mit Farben in den Ecken und gemeinsamem Material `ITEM_MAT` (`formGeometry`) |
| `view3d/plantForms.js` | Pflanzen im Beet als Daten: Wuchsform je Pflanze (`bloom`) in 4 Stufen (`plantStage`), ein Beet mit 3 × 3 Pflanzen (`bedForm`); `scene3d.js` setzt je Beet ein Teil, die Geometrie je Pflanze und Stufe teilen sich alle Beete |
| `view3d/kenney3d.js`, `kenneyParts.js`, `models.js` | Häuser aus Kenneys Teilen (je Gebäude ein eigenes; bewegte Teile `parts.spin`/`swing`/`sway`/`dustSpot`; Material `plain`), Band-Felder; Modell-Liste, Farbtafeln, Band-Stücke (ohne three.js, in node testbar); Laden der Modelle und Materialien |
| `tools/set-version.mjs` | Versionsnummer und Import-Map setzen (`THREE_IMPORTS` für three.js) |
| `tools/zahlen.mjs` | Rechenwerkzeug: liest die Datentabellen und schreibt `docs/inhalte/ZAHLEN.md` (je Level Aufträge, Rohstoffe, Maschinenzeit, Engpass, Aufstieg, Theken, neue Gebäude; je Ware Stufe, Wert, Rohstoffe, Aufschlag, Gold je Stunde). Nach jeder Änderung an Waren, Rezepten, Gebäuden, Leveln oder Laden: `node tools/zahlen.mjs` |

## Tests

- **`npm test`** (node, `tests/*.test.js`): Regeln und Daten je Bereich – Grundlagen (`state`, `buildings`, `belts`, `sim`, `area`, `kopieren`, `warehouse`, `market`, `combo`, `theken`, `lager`, `land`, `levels`, `quests`, `offline`, `save`, `sichern`), je Kapitel (`garden` Level 7 bis `tinktur` 14, `magier` 15 mit Feuerfach, `kraeutermuehle` 16, `sternwarte` 17, `zauberei` 18, `landvermessung` 19, `zauberturm` 20, `toepferei` 21, `schleiferei` 22, `badehaus` 23, `drahtzieherei` 24 mit Format 25, `stadtrecht` 25), `regeln` (Regeln für alle Level), Oberfläche ohne Browser (`bauleiste`, `infofenster`, `karte`), 3D (`dreid`, `modelle3d`, `waren3d`, `pflanzen`), `zahlen` (Rechenwerkzeug, `ZAHLEN.md`), `spieler` (Name, Ladebildschirm), `schriftrolle` (Briefe), `geschichte` (Figuren, Kapitel, Format 23), `einfuehrung` (Hildes Schritte, Format 20), `lehrstunden`, `techbaum` (Zauberbeet, Format 22), `audio`, `belastungstest` und `version` (Versionsnummer, Import-Map, Größe der Doku). Drei Plätze für eine Prüfung (auch im Browser): `CLAUDE.md`; Katalog-Reihenfolge und Meilenstein-Satz sind Konventionen.
- **Browser-Test** (Playwright, Tablet 1280 × 800 und Handy 844 × 390 im Querformat): `parallel.cjs` startet `smoke.cjs` je Teil gleichzeitig (Protokolle je Teil). `smoke.cjs` startet `helpers.cjs` (Webserver, Geräte, `check`, Felder antippen und wischen, Infofenster auslesen), `fabrik.cjs` (Durchspielen: Bauleiste und Katalog, Bauen, Bänder, Fläche, Bereiche, Speichern, Laden, Theken, Aufstiege bis Level 25, Zauberturm, Hochformat, schmales Handy 740 × 360), `spiel3d.cjs` (3D-Ansicht: Ladebildschirm, Spielstand, Modelle, Bauen, Kamera, Häuser mit bewegten Teilen, Waren, Beete, Oberfläche, Menü mit Musik, Fabrik-Geräusche, Mitwirkende, Fläche, Belastungstest) und `einfuehrung.cjs` (Vorspann, Hildes Schritte – getippt wird, wohin der Pfeil zeigt –, Sägewerk, Lektion, Neuladen). `waitForGame(page)` wartet aufs Spiel, spielt den Vorspann mit „Tester“ durch (`passPrologue`), beendet die Einführung (`skipTutorial`) und nimmt das alte Sägewerk weg (`removeOldSawmill`; nicht mit `tutorial: 'keep'`); `readLetter(page)` liest eine Schriftrolle, `finishTalk(page)` tippt eine Sprechblase zu Ende.

## Prüfen vor jedem Merge

`npm test` und `SCREENSHOT_DIR=<Scratchpad>/shots npm run test:browser` (Teile parallel, etwa 28 min; nacheinander: `test:browser:nacheinander`), dann Screenshots ansehen. Ein Teil allein: `ONLY=fabrik|3d|einfuehrung DEVICE=tablet-quer|handy-quer node tests/browser/smoke.cjs`.
