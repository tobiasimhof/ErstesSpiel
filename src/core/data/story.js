// v0.71.0: Die Geschichte des Ortes (Tobias, Chat 42, Story „Bewohner je
// Bereich“, Runde 1–3).
//
// Der Rahmen: Du träumst von einer großen Stadt und kommst an einen
// verlassenen Ort am Fluss. Alle sind fortgezogen, nur Bürgermeisterin Hilde
// ist geblieben. Sie zeigt dir den ersten Schritt; danach ziehen sechs Meister
// zu, je einer für einen Bereich des Katalogs. Jeder zeigt dir sein Handwerk,
// du lieferst, was er braucht, und er bleibt. Aus der Siedlung wird in vier
// Kapiteln eine Stadt.
//
// Ton (Tobias, Chat 42): „eher sachlicher und der sarkasmus nicht so
// offensichtlich“ – die Eigenart einer Figur blitzt bei der Ankunft auf und
// danach höchstens ein- oder zweimal.
//
// Die Aufträge (data/levels.js) nennen ihre Auftraggeber mit vollem Namen
// („Schmied Konrad“); personOf findet die Figur dazu.

// name, title: „Schmied Konrad“; icon: steht vor dem Namen; area: Bereich im
// Katalog (data/buildings.js, BUILD_TABS), Hilde gehört zum ganzen Ort;
// arrives: auf diesem Level zieht die Figur in den Ort.
// Die Zeichen sind Gesichter, damit man sie nicht mit den Gebäuden verwechselt
// (ein Test prüft das); später kommen echte Bildnisse.
export const PEOPLE = {
  hilde: { name: 'Hilde', title: 'Bürgermeisterin', icon: '👵', area: null, arrives: 1 },
  jakob: { name: 'Jakob', title: 'Zimmermann', icon: '🧔', area: 'holz', arrives: 1 },
  berta: { name: 'Berta', title: 'Steinmetzin', icon: '👷‍♀️', area: 'stein', arrives: 2 },
  konrad: { name: 'Konrad', title: 'Schmied', icon: '👨‍🏭', area: 'eisen', arrives: 3 },
  agnes: { name: 'Agnes', title: 'Heilerin', icon: '👩‍⚕️', area: 'kraeuter', arrives: 7 },
  kaspar: { name: 'Kaspar', title: 'Uhrmacher', icon: '🧐', area: 'werkstatt', arrives: 9 },
  ambrosius: { name: 'Ambrosius', title: 'Magier', icon: '🧙', area: 'zauberei', arrives: 15 },
};

// „Schmied Konrad“
export function fullName(person) {
  return `${person.title} ${person.name}`;
}

// Die Figur zu einem Auftraggeber („Schmied Konrad“) oder null
export function personOf(from) {
  return Object.values(PEOPLE).find((p) => fullName(p) === from) ?? null;
}

// Die vier Kapitel (Tobias, Chat 42: „2. A“ – aus der Siedlung wird in
// Kapiteln eine Stadt). Am Ende jedes Kapitels feiert Hilde einen Meilenstein
// (text); er steht in der Schriftrolle zum Aufstieg auf das erste Level des
// nächsten Kapitels und in Hildes Chronik. Kapitel 4 reicht bis Level 25 und
// hat seinen Meilenstein noch nicht.
export const CHAPTERS = [
  {
    name: 'Die Siedlung',
    from: 1,
    to: 6,
    topic: 'Holz, Stein und Eisen',
    milestone: 'Ortsschild',
    text: 'Wir haben wieder eine Mauer und ein Tor. Ab heute sind wir offiziell ein Dorf, ich hab’s selbst beurkundet.',
  },
  {
    name: 'Das Dorf',
    from: 7,
    to: 12,
    topic: 'Kräuter und Werkstatt',
    milestone: 'Marktrecht',
    text: 'Der Herzog hat geantwortet, wir bekommen das Marktrecht! Ich habe ihm nur elf Briefe geschrieben.',
  },
  {
    name: 'Der Marktflecken',
    from: 13,
    to: 18,
    topic: 'Glas, Tränke und Zauberei',
    milestone: 'Fest mit dem Herzog',
    text: 'Der Herzog war da und hat uns das Stadtrecht versprochen. Ich habe es mir schriftlich geben lassen.',
  },
  { name: 'Die Stadt', from: 19, to: 25, topic: 'Alles mischen, Ton und Stahl', milestone: 'Stadtrecht', text: '' },
];

// Das Kapitel eines Levels und seine Nummer (1–4)
export function chapterOf(level) {
  const index = CHAPTERS.findIndex((c) => level >= c.from && level <= c.to);
  return index < 0 ? null : { ...CHAPTERS[index], number: index + 1 };
}

// Das Kapitel, das mit dem Level davor zu Ende ging (für die Schriftrolle
// zum Aufstieg auf Level 7, 13, 19) – oder null
export function chapterEndedBefore(level) {
  const index = CHAPTERS.findIndex((c) => c.to === level - 1 && c.text);
  return index < 0 ? null : { ...CHAPTERS[index], number: index + 1 };
}
