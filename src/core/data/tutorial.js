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
//   done:   Ereignis, das ihn erledigt (siehe src/core/tutorial.js) – seit
//           v0.75.0 auch eine Liste: eines davon genügt:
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
//           v0.75.0 (Lehrstunden), aus der Oberfläche: 'bauen:<Gebäude>'
//           gebaut, 'rezept:<Rezept>' umgestellt, 'saeen:<Samen>' gesät,
//           'ernten:<Pflanze>' geerntet, 'feuer:<Gebäude>' Feuer nachgelegt;
//           aus der Fabrik (wie oben nur ohne „Ansehen“): 'steht:<Gebäude>'
//           eins steht, 'geladen:<Gebäude>' es hat einen Rohstoff in Arbeit
//           oder im Vorrat, 'lager:<Ware>:<n>' mindestens n im Laden-Lager,
//           'ware:<Ware>' schon einmal hergestellt, 'waechst:<Gebäude>' im
//           Beet wächst etwas, 'brennt:<Gebäude>' im Feuerfach liegt Holzkohle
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
//             v0.75.0: 'no:<Gebäude>' keins gebaut; 'in:<Gebäude>',
//             'out:<Gebäude>' an allen Eingängen bzw. am Ausgang des ersten
//             liegt ein Band; 'ripe:<Gebäude>' ein Beet ist reif;
//             'has:<Ware>' im Laden-Lager; 'catalog' Katalog „🏭 Gebäude“
//             offen, 'catalogtab:<Bereich>' mit diesem Bereich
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
//             v0.75.0: 'catalog:<Gebäude>' Kachel im Katalog, 'area:<Bereich>'
//             Bereich links im Katalog; 'port:<Gebäude>:in' zeigt auf den
//             ersten Eingang, an dem noch kein Band liegt
//           Ohne „target“ zeigt kein Pfeil. „{name}“ wird zum Namen des Spielers,
//           „{sekunden}“ zu den Sekunden bis zum nächsten Kunden einer Theke,
//           auf der etwas liegt (zählt im Fenster herunter, v0.53.0).

import { BELT_COST, BUILDINGS, BUILD_TABS } from './buildings.js';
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

// ---------- v0.75.0: Die Lehrstunden der Meister ----------
//
// Tobias, Chat 42 (Story „Bewohner je Bereich“): „dann kommen die Menschen ins
// Dorf und sagen ich zeig dir wie man das macht“ – Entscheidung 5a: geführt
// mit Pfeil beim ersten Gebäude eines neuen Bereichs. Nach dem Aufstieg auf
// das Level, auf dem ein Meister ankommt, fragt er nach seinem Satz:
// „🎓 Zeig’s mir“ oder „Kann ich schon“. In „📖 Chronik“ lässt sich jede
// Lehrstunde wiederholen. Je Lehrstunde: level (Ankunft), offer (Frage),
// decline (Antwort auf „Kann ich schon“), dazu wie jede Führung steps und end.

// „10 Holzplatten und 5 Holzstäbe“
function amounts(cost) {
  return Object.entries(cost)
    .map(([item, n]) => `${n} ${n === 1 ? ITEMS[item].name : ITEMS[item].plural}`)
    .join(' und ');
}

const CLOSE = { when: 'modal', target: '#modal-close', text: 'Schließ dieses Fenster mit ✕.' };
const CANCEL = { when: 'tool', target: '#tool-cancel', text: 'Brich das hier mit „✕ Abbrechen“ ab.' };
const DONE = { when: 'mode:belt', target: '#tool-confirm', text: 'Tippe auf „✓ Fertig“.' };

// Ein Gebäude bauen: „🔨 Bauen“ → Bereich im Katalog → Kachel → Platz → „✓ Bauen“.
// first: was der Meister sagt, solange nichts offen ist; only: Bedingung, unter
// der diese Hinweise gelten ('no:steinmetz' – danach kommen die Bänder)
function buildHints(type, first, only = '') {
  const tab = BUILD_TABS.find((t) => t.buildings.includes(type));
  const and = (when) => (only ? `${only}&${when}` : when);
  const name = BUILDINGS[type].name;
  return [
    { when: and(`place:${type}`), target: '#tool-confirm', text: 'Schieb die Vorschau auf einen freien Platz – grün heißt, es passt – und tippe auf „✓ Bauen“.' },
    { when: and(`catalog&catalogtab:${tab.id}`), target: `catalog:${type}`, text: `Tippe auf „${name}“. Kosten: ${amounts(BUILDINGS[type].cost)}.` },
    { when: and('catalog'), target: `area:${tab.id}`, text: `${name} findest du im Bereich „${tab.name}“: Tippe links darauf.` },
    { ...CLOSE, when: and('modal') },
    { ...CANCEL, when: and('tool') },
    { when: only || undefined, target: '#btn-build', text: first },
  ];
}

// Einen Rohstoff einlegen (das Geschenk des Meisters)
function loadHints(type, raw, first) {
  return [
    { when: `info:${type}`, target: `info:load:${raw}`, text: `Tippe auf „➕ 1 einlegen“. Ist kein ${ITEMS[raw].name} mehr da, kaufst du daneben einen.` },
    CLOSE,
    CANCEL,
    { target: `building:${type}`, text: first },
  ];
}

// Die Ware eines Rohstoff-Gebäudes ins Laden-Lager bringen (Baumaterial fürs nächste Gebäude)
function shipHints(type, item, n, next) {
  const plural = ITEMS[item].plural;
  return [
    { when: `mode:belt&!out:${type}`, target: `port:${type}:out`, text: 'Zieh ein Band vom orangen Pfeil zum Versandportal – oder auf ein Band, das schon dorthin läuft.' },
    DONE,
    CANCEL,
    CLOSE,
    { when: `out:${type}`, target: 'building:versandportal', text: `Für ${next} brauchst du ${n} ${plural} im Laden-Lager. Gleich sind sie da. Kommt nichts an? Das Band muss am Portal enden.` },
    { target: 'tool:belt', text: `Die ${plural} müssen ins Laden-Lager: Tippe unten rechts auf ➡️ „Förderband“ und zieh ein Band zum Versandportal.` },
  ];
}

// Eine Maschine bauen und verbinden, bis die erste Ware kommt.
// texts: build (noch keine da), into (Band zum blauen Pfeil), out (vom orangen
// Pfeil weg), waiting (alles verbunden), start (Förderband nehmen)
function machineHints(type, texts) {
  return [
    ...buildHints(type, texts.build, `no:${type}`),
    { when: `mode:belt&!in:${type}`, target: `port:${type}:in`, text: texts.into },
    { when: `mode:belt&!out:${type}`, target: `port:${type}:out`, text: texts.out },
    DONE,
    CANCEL,
    CLOSE,
    { when: `in:${type}&out:${type}`, target: `building:${type}`, text: texts.waiting },
    { target: 'tool:belt', text: texts.start },
  ];
}

export const LESSONS = {
  // Level 2: Steinmetzin Berta
  berta: {
    who: 'berta',
    title: 'Lehrstunde',
    level: 2,
    offer: 'Soll ich dir zeigen, wie aus Felsbrocken Steinplatten werden? Es dauert nicht lang. Stein ist geduldig, ich weniger.',
    decline: 'Gut. Falls doch: In Hildes Chronik zeige ich es dir jederzeit.',
    steps: [
      {
        id: 'steinbruch',
        done: ['steht:steinbruch', 'bauen:steinbruch'],
        hints: buildHints('steinbruch', 'Zuerst brauchst du einen Steinbruch. Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'felsbrocken',
        done: ['einlegen:steinbruch', 'geladen:steinbruch'],
        hints: loadHints('steinbruch', 'felsbrocken', 'Den Felsbrocken habe ich dir mitgebracht. Tippe auf den Steinbruch und leg ihn ein.'),
      },
      {
        id: 'steinbloecke',
        done: ['lager:steinblock:30', 'steht:steinmetz'],
        hints: shipHints('steinbruch', 'steinblock', 30, 'einen Steinmetz'),
      },
      {
        id: 'steinmetz',
        done: 'ware:steinplatte',
        hints: machineHints('steinmetz', {
          build: 'Genug Steinblöcke. Jetzt der Steinmetz: Tippe auf „🔨 Bauen“.',
          into: 'Zieh ein Band vom Band des Steinbruchs bis zum blauen Pfeil des Steinmetzes. Das Band teilt sich.',
          out: 'Jetzt vom orangen Pfeil des Steinmetzes ein Band zum Versandportal oder auf ein Band dorthin.',
          waiting: 'Gleich kommt die erste Steinplatte. Kommt nichts? Steinblöcke gehen am blauen Pfeil hinein, Platten am orangen hinaus.',
          start: 'Jetzt verbindest du den Steinmetz mit dem Steinbruch: Tippe unten rechts auf ➡️ „Förderband“.',
        }),
      },
    ],
    end: [{ who: 'berta', text: 'Siehst du? Aus fünf Blöcken wird eine Platte, und die hält länger als jedes Brett. Sag das aber nicht Jakob.' }],
  },
  // Level 3: Schmied Konrad
  konrad: {
    who: 'konrad',
    title: 'Lehrstunde',
    level: 3,
    offer: 'Soll ich dir zeigen, wie aus Erz Eisen wird? Gertrud und ich hätten gerade Zeit.',
    decline: 'Auch gut. Falls doch: In Hildes Chronik sind Gertrud und ich jederzeit zu finden.',
    steps: [
      {
        id: 'schmelzhuette',
        done: ['steht:schmelzhuette', 'bauen:schmelzhuette'],
        hints: buildHints('schmelzhuette', 'Zuerst eine Schmelzhütte. Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'eisenerz',
        done: ['einlegen:schmelzhuette', 'geladen:schmelzhuette'],
        hints: loadHints('schmelzhuette', 'eisenerz', 'Das Eisenerz habe ich dir mitgebracht. Tippe auf die Schmelzhütte und leg es ein.'),
      },
      {
        id: 'eisenbarren',
        done: ['lager:eisenbarren:30', 'steht:schmiede'],
        hints: shipHints('schmelzhuette', 'eisenbarren', 30, 'eine Schmiede'),
      },
      {
        id: 'schmiede',
        done: ['ware:eisenblech', 'ware:eisenstange'],
        hints: machineHints('schmiede', {
          build: 'Genug Eisenbarren. Jetzt die Schmiede: Tippe auf „🔨 Bauen“.',
          into: 'Zieh ein Band vom Band der Schmelzhütte bis zum blauen Pfeil der Schmiede.',
          out: 'Jetzt vom orangen Pfeil der Schmiede ein Band zum Versandportal oder auf ein Band dorthin.',
          waiting: 'Gleich kommt das erste Eisen aus der Schmiede. Kommt nichts? Barren gehen am blauen Pfeil hinein.',
          start: 'Jetzt verbindest du die Schmiede mit der Schmelzhütte: Tippe unten rechts auf ➡️ „Förderband“.',
        }),
      },
    ],
    end: [{ who: 'konrad', text: 'Gertrud ist zufrieden. Die Schmiede macht erst Bleche; für Stangen stellst du sie um wie Jakobs Sägewerk.' }],
  },
  // Level 7: Heilerin Agnes
  agnes: {
    who: 'agnes',
    title: 'Lehrstunde',
    level: 7,
    offer: 'Soll ich dir zeigen, wie man Flachs anbaut und daraus Verbände macht? Die wirst du brauchen, glaub mir.',
    decline: 'Wie du meinst. Falls doch: In Hildes Chronik zeige ich es dir jederzeit.',
    steps: [
      {
        id: 'beet',
        done: ['steht:beet', 'bauen:beet'],
        hints: buildHints('beet', 'Zuerst ein Beet. Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'saeen',
        done: ['saeen:leinsamen', 'waechst:beet'],
        hints: [
          { when: 'info:beet', target: 'info:sow:leinsamen', text: `Tippe auf „Säen: ${ITEMS.leinsamen.name}“. Den Samen habe ich dir mitgebracht.` },
          CLOSE,
          CANCEL,
          { target: 'building:beet', text: 'Tippe auf das Beet und säe den Leinsamen.' },
        ],
      },
      {
        id: 'erntebank',
        done: ['steht:flachsbreche', 'bauen:flachsbreche'],
        hints: buildHints('flachsbreche', 'Der Flachs braucht 30 Minuten. Bau in der Zeit eine Erntebank: Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'ernten',
        done: ['einlegen:flachsbreche', 'geladen:flachsbreche'],
        hints: [
          { when: 'info:flachsbreche', target: 'info:load:flachspflanze', text: 'Tippe auf „➕ Flachspflanze“. Aus einer Pflanze macht die Erntebank 50 Flachsfasern.' },
          { when: 'info:beet&ripe:beet', target: 'info:harvest', text: 'Tippe auf „🌾 Ernten“. Die Pflanze kommt ins Laden-Lager.' },
          CLOSE,
          CANCEL,
          { when: 'has:flachspflanze', target: 'building:flachsbreche', text: 'Jetzt die Flachspflanze in die Erntebank legen: Tippe sie an.' },
          { when: 'ripe:beet', target: 'building:beet', text: 'Der Flachs ist reif! Tippe aufs Beet und ernte ihn.' },
          { target: 'building:beet', text: 'Der Flachs wächst noch, 30 Minuten dauert das. Bau ruhig weiter, ich melde mich, wenn er reif ist.' },
        ],
      },
      {
        id: 'webstube',
        done: 'ware:verband',
        hints: machineHints('webstube', {
          build: 'Aus den Fasern macht die Webstube Verbände. Tippe auf „🔨 Bauen“.',
          into: 'Zieh ein Band vom orangen Pfeil der Erntebank bis zum blauen Pfeil der Webstube.',
          out: 'Jetzt vom orangen Pfeil der Webstube ein Band zum Versandportal oder auf ein Band dorthin.',
          waiting: 'Gleich kommt der erste Verband: Fünf Fasern ergeben einen.',
          start: 'Jetzt verbindest du die Webstube mit der Erntebank: Tippe unten rechts auf ➡️ „Förderband“.',
        }),
      },
    ],
    end: [{ who: 'agnes', text: 'Fünf Fasern, ein Verband. Damit flicke ich alles, was ihr euch an euren Maschinen klemmt.' }],
  },
  // Level 9: Uhrmacher Kaspar
  kaspar: {
    who: 'kaspar',
    title: 'Lehrstunde',
    level: 9,
    offer: 'Soll ich dir die Schreibstube zeigen? Ich habe genau bis Viertel nach Zeit.',
    decline: 'Verstanden. Falls doch: In Hildes Chronik bin ich jederzeit zu finden, pünktlich.',
    steps: [
      {
        id: 'schreibstube',
        done: ['steht:schreibstube', 'bauen:schreibstube'],
        hints: buildHints('schreibstube', 'Eine Schreibstube kostet nur wenig, aber zwei besondere Dinge. Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'zeichenbrett',
        done: 'ware:zeichenbrett',
        hints: machineHints('schreibstube', {
          build: 'Erst die Schreibstube. Tippe auf „🔨 Bauen“.',
          into: 'Die Schreibstube hat zwei blaue Pfeile: einer bekommt Verstärkte Holzplatten, der andere Flachsfasern. Zieh von dort ein Band hierher.',
          out: 'Jetzt vom orangen Pfeil der Schreibstube ein Band zum Versandportal oder auf ein Band dorthin.',
          waiting: 'Gleich kommt das erste Zeichenbrett: 1 Verstärkte Holzplatte und 10 Flachsfasern.',
          start: 'Verbinde die Schreibstube: Tippe auf ➡️ „Förderband“. Keine freie Straße? Ein Lagerhaus füllst du von Hand.',
        }),
      },
    ],
    end: [{ who: 'kaspar', text: 'Pünktlich. Auf so einem Brett zeichne ich bald jede Uhr, bevor ich sie baue.' }],
  },
  // Level 15: Magier Ambrosius
  ambrosius: {
    who: 'ambrosius',
    title: 'Lehrstunde',
    level: 15,
    offer: 'Soll ich dir zeigen, wie man einen Zauberkessel anheizt? Ich weiß es noch, ziemlich sicher.',
    decline: 'Dann eben nicht. Falls doch: In Hildes Chronik finde ich mich bestimmt wieder.',
    steps: [
      {
        id: 'kessel',
        done: ['steht:zauberkessel', 'bauen:zauberkessel'],
        hints: buildHints('zauberkessel', 'Zuerst der Zauberkessel. Tippe auf „🔨 Bauen“.'),
      },
      {
        id: 'feuer',
        done: ['feuer:zauberkessel', 'brennt:zauberkessel'],
        hints: [
          { when: 'info:zauberkessel', target: 'info:refuel', text: 'Tippe auf „🔥 Auffüllen“. Das Feuer nimmt Holzkohle aus dem Laden-Lager, 5 je Trank.' },
          CLOSE,
          CANCEL,
          { target: 'building:zauberkessel', text: 'Ohne Feuer kein Trank. Tippe auf den Kessel und leg Holzkohle nach.' },
        ],
      },
      {
        id: 'traumtrank',
        done: 'ware:traumtrank',
        hints: machineHints('zauberkessel', {
          build: 'Erst der Zauberkessel. Tippe auf „🔨 Bauen“.',
          into: 'Der Kessel hat zwei blaue Pfeile: einer bekommt Tinktur, der andere Kamillenblüten. Zieh von dort ein Band hierher.',
          out: 'Jetzt vom orangen Pfeil des Kessels ein Band zum Versandportal oder auf ein Band dorthin.',
          waiting: 'Gleich blubbert der erste Traumtrank: 1 Tinktur und 5 Kamillenblüten. Ist das Feuer aus, leg nach.',
          start: 'Verbinde den Kessel: Tippe auf ➡️ „Förderband“. Keine freie Straße? Ein Lagerhaus füllst du von Hand.',
        }),
      },
    ],
    end: [{ who: 'ambrosius', text: 'Ein Traumtrank! Hab ich das wirklich so gemacht? Dann war es Absicht.' }],
  },
};

// v0.72.0: Führungen – die Einführung mit Hilde und Jakobs Lektion „Stäbe“
// (beginnt, wenn sein zweiter Auftrag dran ist: story.js, QUEST_TALKS).
// end: was die Person zum Schluss sagt (statt Hildes Abschlussbrief).
// v0.75.0: dazu die Lehrstunden der Meister (LESSONS); level: in „📖 Chronik“
// steht die Führung bei diesem Level (Jakobs Lektion bei Level 1).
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
    level: 1,
    steps: [
      {
        id: 'staebe',
        // v0.75.0: auch das Umstellen selbst (beim Ansehen aus der Chronik)
        done: ['staebe', 'rezept:holzstab'],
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
  ...LESSONS,
};

// Ereignisse aus der Fabrik (zählen nur bei einem neuen Spiel, siehe oben)
export const TUTORIAL_FACTORY_EVENTS = ['angekommen', 'verkauft', 'brett', 'staebe'];
// v0.75.0: Ereignisse aus der Fabrik mit Angabe ('steht:steinbruch' …)
export const TUTORIAL_FACTORY_KINDS = ['steht', 'geladen', 'lager', 'ware', 'waechst', 'brennt'];
