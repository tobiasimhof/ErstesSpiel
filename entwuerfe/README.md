# Level-Entwürfe

Hier liegen Tobias' Level-Entwürfe und die Prüfberichte dazu – getrennt von den echten Spieldaten (`src/core/data/`). **Nichts aus diesem Ordner kommt automatisch ins Spiel.** Ein Level wird erst nach Tobias' OK von Hand eingebaut (Tobias, Chat 47).

## Ablauf

1. Tobias beschreibt sein Level im Chat.
2. Claude überträgt es **wörtlich** in eine Entwurfsdatei `entwuerfe/levelNN-<name>.mjs`: nichts ergänzt, Fehlendes bleibt leer.
3. `node tools/entwurf.mjs entwuerfe/levelNN-<name>.mjs` schreibt den Bericht `entwuerfe/levelNN-<name>-bericht.md`.
4. Claude fasst den Bericht im Chat zusammen; Tobias ändert seinen Entwurf → neuer Lauf.

Das Werkzeug rechnet und prüft nur. Es schlägt nichts vor, ergänzt keine fehlenden Werte und ändert keine Spieldaten. Einzige Rechnung auf Wunsch: Schreibt Tobias ausdrücklich `wert: 'nach Regel'`, rechnet es den Wert nach der bestehenden Regel aus (Zutaten + 20 %) und zeigt Rechnung und Regel im Bericht.

## Der Bericht

1. **Übernommen** – der Entwurf noch einmal als Tabellen (so sieht Tobias, ob richtig übertragen wurde), dazu die Werte „nach Regel“ mit Rechnung, Regel und Quelle.
2. **❌ Fehler** – so würde das Spiel nicht laufen (fehlende Angaben, unbekannte Namen, Zutaten erst in späteren Leveln, mehr als 4 Einstellungen, zu viele Zutaten für die Eingänge, Kreisläufe, Auftrag passt nicht ins Laden-Lager).
3. **⚠️ Regeln und Konventionen** – jede Regel mit Quelle und Ergebnis (✅, ⚠️ oder nicht betroffen). Eine Abweichung ist kein Fehler: Tobias entscheidet.
4. **🔗 Abhängigkeiten** – alte Waren mit neuen Abnehmern, Waren ohne Verwendung, Änderungen an alten Inhalten, freie Einstellungen, Stufen („Raute“), was für den Einbau noch fehlt.
5. **📊 Zahlen** – Gold, Erfahrung, Rohstoffe, Maschinenzeit und Engpass im Vergleich zum Level davor; je neue Ware Stufe, Wert, Rohstoffe, Zeit, Gold/h und die Straße (Gebäude je Schritt); Baukosten; Fläche und Kamera; Laden-Lager.

## Aufbau einer Entwurfsdatei

Beispiel: `level25-probe.mjs` (Level 25, wie in Chat 46 angenommen). Die Namen links sind die Schlüssel (Kleinbuchstaben, wie in den Datentabellen).

```js
export default {
  level: 26,                       // immer das nächste Level
  name: 'Name des Bauabschnitts',
  lehrmeister: 'Name',             // optional
  kapitelende: { meilenstein: 'Hildes Satz' },   // oder false
  waren: {
    neueware: { name: 'Neue Ware', plural: 'Neue Waren', wert: 120 },  // oder wert: 'nach Regel'
    samen: { name: 'Samen', rohstoff: { kaufpreis: 50, waechst: 'pflanze' } },
    pflanze: { name: 'Pflanze', pflanze: true },
  },
  gebaeude: {
    neuesgebaeude: { name: 'Name', bereich: 'Eisen', baukosten: { ware: 2 }, eingaenge: 2, groesse: [2, 2] },
    rohstoffgebaeude: { name: 'Name', bereich: 'Holz', baukosten: { ware: 2 }, art: 'rohstoff', menge: 200, dauer: 900 },
  },
  rezepte: {
    neueware: { maschine: 'neuesgebaeude', einstellung: 'Neue Waren', zutaten: { ware: 1, andere: 2 }, menge: 1, zeit: 30 },
  },
  quellen: { ware: { gebaeude: 'rohstoffgebaeude', aus: 'rohstoff' } },   // Rohstoff-Gebäude: aus → Ware
  beete: { pflanze: { gebaeude: 'beet', samen: 'samen', zeit: 1800 } },
  aenderungen: {                   // Änderungen an alten Inhalten (wie Level 24)
    rezepte: { verband: { zeit: 12 } },
    waren: { kette: { wert: 1100 } },
    gebaeude: { webstube: { baukosten: { holzplatte: 5 } } },
  },
  auftraege: [{ von: 'Bürgermeisterin Hilde', waren: { neueware: 10 }, text: 'optional' }],
  aufstieg: 50000,
  geschenk: null,                  // kein Geschenk: null (ab Level 11 die Regel)
  flaeche: null,                   // keine neue Fläche: null, sonst { streifen: 1, preis: 150000 }
};
```

Pflicht sind: Level, Name, Waren mit Wert, Rezepte mit Maschine, Zutaten, Menge und Zeit, Gebäude mit Name, Bereich, Baukosten und Eingängen, Aufträge, Aufstieg, Geschenk und Fläche (für „keins“ ausdrücklich `null`). Fehlt etwas, meldet der Bericht ❌ und rechnet das Betroffene nicht.

Gibt es das Level schon im Spiel (wie bei der Probe für Level 25), prüft das Werkzeug gegen den Stand davor. Grenze: Hat ein späteres Level alte Werte geändert, stehen dort die neuen Werte.

**Grenzen bei der Verwendung** (was das Werkzeug nicht kann, worauf wir achten): `docs/inhalte/LEVEL.md`, Abschnitt „Ein neues Level planen“.
