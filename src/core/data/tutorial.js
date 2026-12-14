// v0.52.0: Einführung mit Bürgermeisterin Hilde (Tobias, Chat 29: „In den
// ersten Minuten wäre es cool, wenn man gezeigt bekommt wie das Spiel
// funktioniert … wie man baut, wie man umplatziert, man kann beim Händler
// kaufen, bei der Theke verkaufen, alles landet im Lager durch das Portal“).
// Jeder Schritt lässt sich überspringen, die Einführung ganz beenden; wer den
// Schritt erledigt, springt ebenfalls weiter – „quasi als interaktive Anleitung“.
//
// v0.72.0 „Der neue Anfang“ (Tobias, Chat 42): Statt Hildes Begrüßungsbrief
// kommt ein Vorspann als Gespräch (Sprechblase, src/ui/talk.js) mit der
// Namensfrage; nach dem Händler zeigt Hilde das alte Sägewerk, beim ersten
// Brett kommt Jakob zurück; zum Schluss spricht Hilde statt eines Briefs.
// Dazu Jakobs Lektion „Stäbe“ (GUIDES.staebe), die nach seinem ersten Auftrag
// beginnt (src/core/data/story.js). Eine „Führung“ (guide) ist eine Reihe von
// Schritten mit einer Person: die Einführung mit Hilde oder eine Lektion.
//
// Neue Schritte sind neue Zeilen. Je Schritt:
//   id:     Name des Schritts
//   talk:   statt des kleinen Fensters ein Gespräch – Zeilen { who, text }
//           (who: Person aus story.js, null = Erzähler; ask: 'name' = Hilde
//           fragt nach dem Namen; focus: Gebäude, zu dem die Kamera gleitet)
//   done:   Ereignis, das ihn erledigt (siehe src/core/tutorial.js):
//           'vorspann', 'jakob'    das Gespräch des Schritts ist zu Ende
//           'einlegen:<Gebäude>'   Rohstoff in ein solches Gebäude gelegt
//           'verschieben:<Gebäude>' ein solches Gebäude verschoben
//           'laden:<Reiter>'       Laden mit diesem Reiter offen
//           'kaufen:<Ware>'        beim Händler gekauft
//           'level'                Level-Fenster geöffnet
//           'angekommen', 'verkauft', 'brett', 'staebe' (aus der Fabrik):
//           Ware im Laden-Lager angekommen, erster Kunde hat gekauft, erste
//           Holzplatte hergestellt, ein Sägewerk steht auf „Stäbe“ – zählen
//           nur bei einem neuen Spiel, nicht beim Ansehen (dort läuft die
//           Fabrik ja schon)
//   hints:  was Hilde sagt und worauf Pfeil und Ring zeigen, je nachdem, was
//           gerade offen ist – die erste passende Zeile gilt, die letzte ohne
//           „when“ immer. Die Oberfläche (src/ui/tutorial.js) prüft „when“:
//             'info:<Gebäude>'   Infofenster dieses Gebäudes offen
//             'place:<Gebäude>'  dieses Gebäude wird gerade verschoben
//             'mode:<Modus>'     Werkzeug ('belt', …)
//             'tool'             irgendein Werkzeug (Leiste unten mit „✓ Fertig“)
//             'shop:<Reiter>'    Laden mit diesem Reiter offen; 'shop' irgendeiner
//             'picker', 'amount' Laden: Ware für die Theke bzw. Menge wählen
//             'modal'            irgendein großes Fenster offen
//             'stocked'          auf einer Theke liegt etwas
//             'belts'            es liegt mindestens ein Förderband
//             'nosaw'            es steht kein Sägewerk
//             'sawin', 'sawout'  am Eingang bzw. Ausgang des (ersten)
//                                Sägewerks liegt ein Band
//           Mehrere Bedingungen mit „&“, „!“ davor kehrt eine um.
//           und findet „target“:
//             'building:<Gebäude>' das Gebäude auf der Karte
//             'recipe:<Rezept>'  Rezept-Knopf im Infofenster
//             'port:<Gebäude>:<in|out>' das Feld vor seinem Ein- bzw. Ausgang
//             '#<id>'            ein Knopf mit dieser id
//             'info:<key>'       Knopf im Infofenster ('move', 'load:holzstamm' …)
//             'tool:<Werkzeug>'  Werkzeug in der Bauleiste ('belt')
//             'tab:<Reiter>'     Reiter im Laden
//             'counter:ware'     „➕ Ware wählen“ der ersten leeren Theke
//             'counter:stocked'  die erste Theke, auf der etwas liegt
//             'pick:<Ware>', 'amount:ok', 'buy:<Ware>'  Knöpfe im Laden
//           Ohne „target“ zeigt kein Pfeil. „{name}“ wird zum Namen des Spielers,
//           „{sekunden}“ zu den Sekunden bis zum nächsten Kunden einer Theke,
//           auf der etwas liegt (zählt im Fenster herunter, v0.53.0).

import { BELT_COST, BUILDINGS } from './buildings.js';
import { ITEMS } from './items.js';

const LOG = ITEMS.holzstamm.name;
const BLOCKS = ITEMS.holzblock.plural;
const LOG_AMOUNT = BUILDINGS.holzfaeller.production.amount;
const BELT_BLOCKS = BELT_COST.holzblock;

// v0.53.0: Legt man in der Einführung eines neuen Spiels Waren auf eine leere
// Theke, kommt deren Kunde genau nach so vielen Sekunden – bis zum ersten
// Verkauf (Tobias, Chat 31: „dass man sobald man einen Block in die Theke
// legt, es 5 sekunden dauert bis der Block verkauft wird, damit man das ganze
// auch sieht“). Vorher kam er nach 0–15 Sekunden, bei Tobias nach 1.
export const TUTORIAL_FIRST_CUSTOMER_SECONDS = 5;

// v0.72.0: Der Vorspann (Tobias, Chat 42: Text über der Fläche, die Kamera
// gleitet zum alten Sägewerk; Hilde fragt nach dem Namen)
const PROLOGUE = [
  {
    who: null,
    text: 'Du träumst von einer großen Stadt am Fluss, mit Türmen und einem Markt, auf dem nachts noch Laternen brennen. Bis jetzt hast du einen Karren, eine Axt und einen Holzstamm.',
  },
  {
    who: null,
    focus: 'saegewerk',
    text: 'Am Fluss findest du einen verlassenen Ort mit ein paar leeren Hütten und einem alten Sägewerk. Nur in einem Haus brennt Licht.',
  },
  { who: 'hilde', text: 'Besuch! Ich bin Hilde, die Bürgermeisterin. Seit alle fortgezogen sind, bin ich auch die einzige Einwohnerin.' },
  { who: 'hilde', ask: 'name', text: 'Und wer bist du?' },
  { who: 'hilde', text: '{name}. Schön, dass du da bist. Eine Stadt willst du bauen? Dann fangen wir mit Holz an. Den ersten Schritt zeig ich dir.' },
];

export const TUTORIAL = [
  { id: 'vorspann', talk: PROLOGUE, done: 'vorspann' },
  {
    id: 'einlegen',
    done: 'einlegen:holzfaeller',
    hints: [
      { when: 'info:holzfaeller', target: 'info:load:holzstamm', text: `Tippe auf „➕ 1 einlegen“. Der ${LOG} kommt aus deinem Laden-Lager.` },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      { when: 'tool', target: '#tool-cancel', text: 'Brich das hier mit „✕ Abbrechen“ ab.' },
      { target: 'building:holzfaeller', text: `Tippe auf dein Holzfällerlager und lege den ${LOG} ein. Aus einem ${LOG} werden ${LOG_AMOUNT} ${BLOCKS}.` },
    ],
  },
  {
    id: 'verschieben',
    done: 'verschieben:versandportal',
    hints: [
      {
        when: 'place:versandportal',
        target: '#tool-confirm',
        text: 'Zieh das Portal näher ans Holzfällerlager – lass 2 bis 3 Felder Platz für ein Förderband – und tippe auf „✓ Hierhin“.',
      },
      { when: 'info:versandportal', target: 'info:move', text: 'Tippe auf „↔ Verschieben“. Verschieben und Drehen kosten nichts.' },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      { target: 'building:versandportal', text: 'Das Versandportal schickt Waren in deinen Laden. Rück es näher ans Holzfällerlager: Tippe es an.' },
    ],
  },
  {
    id: 'band',
    done: 'angekommen',
    hints: [
      {
        when: 'mode:belt',
        target: 'port:holzfaeller:out',
        text: 'Zieh mit dem Finger von hier – am orangen Pfeil des Holzfällerlagers – bis zum blauen Pfeil des Portals. Danach „✓ Fertig“.',
      },
      { when: 'tool', target: '#tool-cancel', text: 'Brich das hier mit „✕ Abbrechen“ ab.' },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      {
        when: 'belts',
        target: 'building:versandportal',
        text: `Gleich kommen die ersten ${BLOCKS} im Portal an. Kommt nichts an? Das Band muss am blauen Pfeil des Portals enden.`,
      },
      // v0.67.0: Das Förderband steht in der Schnellleiste unten rechts – ein Antippen genügt
      {
        target: 'tool:belt',
        text: `Jetzt verbindest du beide mit einem Förderband: Tippe unten rechts auf ➡️ „Förderband“. Es bringt die ${BLOCKS} zum Portal, ein Feld kostet ${BELT_BLOCKS} Holzblock.`,
      },
    ],
  },
  {
    id: 'lager',
    done: 'laden:lager',
    hints: [
      { when: 'shop', target: 'tab:lager', text: 'Tippe auf „📦 Lager“.' },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      { when: 'tool', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“ und öffne dann den Laden.' },
      { target: '#btn-shop', text: `Die ersten ${BLOCKS} sind da! Alles, was ins Versandportal läuft, landet in deinem Laden-Lager. Öffne den Laden.` },
    ],
  },
  {
    id: 'theke',
    done: 'verkauft',
    hints: [
      { when: 'amount', target: 'amount:ok', text: 'Wähle die Menge – „Alle“ legt so viele hin, wie passen – und tippe auf „✓ Auf die Theke“.' },
      { when: 'picker', target: 'pick:holzblock', text: 'Wähle den Holzblock.' },
      { when: 'stocked', target: 'counter:stocked', text: 'Gut! Jeder Kunde kauft 1 Stück und zahlt mit Gold. Der nächste Kunde kommt in {sekunden}\u00a0s …' }, // festes Leerzeichen: „5 s“ bleibt zusammen
      { when: 'shop:theken', target: 'counter:ware', text: 'Tippe bei einer leeren Theke auf „➕ Ware wählen“.' },
      { when: 'shop', target: 'tab:theken', text: `Hier im Lager liegen deine ${BLOCKS}. Verkaufen kannst du sie an einer Theke: Tippe auf „🛒 Theken“.` },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      { when: 'tool', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“ und öffne dann den Laden.' },
      { target: '#btn-shop', text: `Öffne den Laden und leg ${BLOCKS} auf eine Theke – dort kaufen die Kunden.` },
    ],
  },
  {
    id: 'haendler',
    done: 'kaufen:holzstamm',
    hints: [
      { when: 'shop:haendler', target: 'buy:holzstamm', text: `Kauf einen ${LOG}. Er kommt ins Laden-Lager – von dort legst du ihn ins Holzfällerlager.` },
      { when: 'shop', target: 'tab:haendler', text: 'Dein erstes Gold! Neue Rohstoffe kaufst du beim Händler: Tippe auf „🧺 Händler“.' },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      { when: 'tool', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“ und öffne dann den Laden.' },
      { target: '#btn-shop', text: 'Dein erstes Gold! Neue Rohstoffe kaufst du beim Händler im Laden. Öffne den Laden.' },
    ],
  },
  // v0.72.0: das alte Sägewerk (steht in einem neuen Spiel schon da, state.js)
  {
    id: 'saegewerk',
    done: 'brett',
    hints: [
      { when: 'nosaw', text: 'Hier steht kein Sägewerk. Bau dir eins: „🔨 Bauen“ → „Holz“ → Sägewerk, und verbinde es dann mit dem Holzfällerlager.' },
      {
        when: 'mode:belt&!sawin',
        target: 'port:saegewerk:in',
        text: `Zieh ein Band vom Band am Holzfällerlager bis hierher, zum blauen Pfeil des Sägewerks. Das Band teilt sich: Jeder zweite ${ITEMS.holzblock.name} geht ins Sägewerk.`,
      },
      { when: 'mode:belt&!sawout', target: 'port:saegewerk:out', text: 'Jetzt vom orangen Pfeil des Sägewerks ein Band zurück auf das Band vor dem Portal.' },
      { when: 'mode:belt', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“. Gleich macht das Sägewerk sein erstes Brett.' },
      { when: 'tool', target: '#tool-cancel', text: 'Brich das hier mit „✕ Abbrechen“ ab.' },
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
      {
        when: 'sawin&sawout',
        target: 'building:saegewerk',
        text: `Gleich macht das Sägewerk sein erstes Brett. Kommt nichts an? Die ${BLOCKS} müssen am blauen Pfeil hinein, die Bretter am orangen hinaus.`,
      },
      {
        target: 'tool:belt',
        text: 'Siehst du das alte Sägewerk? Es gehört niemandem mehr. Zieh ein Band vom Holzfällerlager dorthin, dann macht es aus Blöcken Bretter: Tippe unten rechts auf ➡️ „Förderband“.',
      },
    ],
  },
  // v0.72.0: Jakob kommt zurück (Tobias, Chat 42: „Hey, ihr benutzt mein Sägewerk“)
  {
    id: 'jakob',
    done: 'jakob',
    talk: [
      { who: 'jakob', text: 'He, ihr benutzt ja mein Sägewerk! Ich war nur ein paar Jahre weg.' },
      { who: 'jakob', text: 'Wenn hier wieder gearbeitet wird, bleibe ich. Für den Anfang brauche ich Bretter für meine Hütte.' },
    ],
  },
  {
    id: 'auftrag',
    done: 'level',
    hints: [
      { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕. Oben bei „Laden-Level“ warten die Aufträge von Hilde und den Meistern.' },
      { when: 'tool', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“.' },
      { target: '#btn-level', text: 'Zum Schluss: Tippe oben auf „Laden-Level“. Dort warten die Aufträge von Hilde und den Meistern.' },
    ],
  },
];

// v0.72.0: Führungen – die Einführung mit Hilde und Jakobs Lektion „Stäbe“
// (beginnt, wenn sein zweiter Auftrag dran ist: story.js, QUEST_TALKS).
// end: was die Person zum Schluss sagt (statt Hildes Abschlussbrief).
export const GUIDES = {
  einfuehrung: {
    who: 'hilde',
    title: 'Einführung',
    steps: TUTORIAL,
    end: [{ who: 'hilde', text: 'Gut gemacht, {name}! Jetzt kennst du die Grundlagen. Die Einführung findest du jederzeit wieder: „Laden-Level“ → „🏘️ Ort & Level“.' }],
  },
  staebe: {
    who: 'jakob',
    title: 'Lektion',
    steps: [
      {
        id: 'staebe',
        done: 'staebe',
        hints: [
          { when: 'info:saegewerk', target: 'recipe:holzstab', text: `Tippe unter „Umstellen auf“ auf „${ITEMS.holzstab.name}“. Dann macht das Sägewerk ${ITEMS.holzstab.plural} statt Bretter.` },
          { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' },
          { when: 'tool', target: '#tool-cancel', text: 'Brich das hier mit „✕ Abbrechen“ ab.' },
          { target: 'building:saegewerk', text: 'Tippe auf das Sägewerk. Dort stellst du um, was es macht.' },
        ],
      },
    ],
    end: [{ who: 'jakob', text: 'Genau so. Brauchst du wieder Bretter, stellst du es einfach zurück.' }],
  },
};

// Ereignisse aus der Fabrik (zählen nur bei einem neuen Spiel, siehe oben)
export const TUTORIAL_FACTORY_EVENTS = ['angekommen', 'verkauft', 'brett', 'staebe'];
