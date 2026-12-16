// v0.46.0: Waren auf dem Band mit eigenem Aussehen (Tobias, Chat 27: „damit
// man auch besser unterscheiden kann, was auf dem band liegt“; zum Probebild:
// „Die Probebilder haben mir sehr gut gefallen. Die sollen so groß bleiben wie
// sie sind“). Kenneys Pakete haben fast keine passenden Gegenstände, deshalb
// baut sich jede Ware aus wenigen einfachen Grundkörpern – kantig, flache
// Farben, dieselben Farben und Erkennungszeichen wie ihr Warenbild.
//
// Nur Daten, ohne three.js (in node testbar). items3d.js baut daraus je Ware
// ein Teil. Ein Teil ist:
//   { k: 'box',  c: Farbe, s: [breit, hoch, tief] }
//   { k: 'cyl',  c, s: [Radius oben, Radius unten, Höhe, Ecken] }   (Achse senkrecht)
//   { k: 'ball', c, s: [Radius, Ecken waagrecht, Ecken senkrecht] }
//   { k: 'ring', c, s: [Radius, Dicke, Ecken Rohr, Ecken Ring, Bogen] } (liegt in x–y)
//   { k: 'group', parts: [...], sc: Maßstab }
// dazu p: [x, y, z] (Mitte) und r: [x, y, z] (Drehung). Die Ware steht auf
// y = 0 (Oberkante des Bands) mitten im Feld; x ist die Laufrichtung.

const box = (c, s, p, r) => ({ k: 'box', c, s, p, r });
const cyl = (c, rTop, rBottom, h, p, r, seg = 12) => ({ k: 'cyl', c, s: [rTop, rBottom, h, seg], p, r });
const ball = (c, radius, p, seg = 12, rings = 8) => ({ k: 'ball', c, s: [radius, seg, rings], p });
const ring = (c, radius, tube, p, r, arc = Math.PI * 2) => ({ k: 'ring', c, s: [radius, tube, 6, 16, arc], p, r });
// v0.76.0: dünner Ring mit weniger Ecken (Kettenglieder, Federn) – höchstens 900 Dreiecke je Ware
const link = (c, radius, tube, p, r, tubeSeg = 4, ringSeg = 10) => ({ k: 'ring', c, s: [radius, tube, tubeSeg, ringSeg, Math.PI * 2], p, r });
const group = (parts, p, r, sc = 1) => ({ k: 'group', parts, p, r, sc });

const QUARTER = Math.PI / 2;
// Die neuen Formen sind etwas größer gezeichnet (wie im Probebild, Chat 27)
const BIG = 1.15;
const big = (...parts) => [group(parts, [0, 0, 0], [0, 0, 0], BIG)];

// Zahnrad: Scheibe mit Zähnen und Nabe, liegt flach (Achse senkrecht)
function cog(c, radius, thick, p, r, teeth = 10) {
  const parts = [cyl(c, radius, radius, thick, [0, 0, 0], null, 16)];
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    parts.push(box(c, [radius * 0.32, thick, radius * 0.3], [Math.cos(a) * radius * 1.08, 0, Math.sin(a) * radius * 1.08], [0, -a, 0]));
  }
  parts.push(cyl('#6e747c', radius * 0.3, radius * 0.3, thick * 1.2, [0, 0, 0], null, 10));
  return group(parts, p, r);
}

// Blüte aus Blättern um eine Mitte, liegt flach
function blossom(petal, center, p, r, size = 0.045) {
  const parts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    parts.push(box(petal, [size * 1.1, 0.012, size * 0.5], [Math.cos(a) * size, 0, Math.sin(a) * size], [0, -a, 0]));
  }
  parts.push(cyl(center, size * 0.65, size * 0.65, 0.03, [0, 0, 0], null, 10));
  return group(parts, p, r);
}

// Verbandsrolle (liegt in Laufrichtung, daneben das lose Ende)
const roll = (c) => [cyl(c, 0.1, 0.1, 0.17, [0, 0.1, 0], [0, 0, QUARTER], 14), box('#e9e3d2', [0.17, 0.012, 0.12], [0, 0.006, 0.11])];

// Schale (Mörser, Kräutermischung): oben weit, unten schmal
const bowl = (c, inner, h = 0.1) => [cyl(c, 0.13, 0.08, h, [0, h / 2, 0], null, 14), cyl(inner, 0.115, 0.115, 0.008, [0, h + 0.001, 0], null, 14)];

export const ITEM_FORMS = {
  // ---------- Grundwaren (Formen wie bis v0.45.0, das Zahnrad jetzt mit Zähnen) ----------
  holzblock: [box('#cf9a5f', [0.22, 0.22, 0.22], [0, 0.11, 0])],
  steinblock: [box('#a7adb5', [0.22, 0.22, 0.22], [0, 0.11, 0])],
  eisenbarren: [box('#8e98a6', [0.28, 0.1, 0.16], [0, 0.05, 0])],
  holzplatte: [box('#c79459', [0.36, 0.06, 0.28], [0, 0.03, 0])],
  holzstab: [box('#c48d55', [0.42, 0.07, 0.07], [0, 0.035, 0]), box('#c48d55', [0.42, 0.07, 0.07], [0, 0.105, 0], [0, 0.25, 0])],
  steinplatte: [box('#c3c8ce', [0.36, 0.06, 0.28], [0, 0.03, 0])],
  steinzahnrad: [cog('#9aa1aa', 0.12, 0.07, [0, 0.035, 0])],
  eisenblech: [box('#a9b4c2', [0.26, 0.05, 0.22], [0, 0.025, 0])],
  eisenstange: [box('#9fa9b7', [0.42, 0.06, 0.06], [0, 0.03, 0])],

  // ---------- Mechanik ----------
  // Zahnrad aus Stein auf einer Holzwelle
  zahnradwelle: big(cyl('#b98a52', 0.035, 0.035, 0.44, [0, 0.13, 0], [0, 0, QUARTER], 8), cog('#9aa1aa', 0.1, 0.06, [0, 0.13, 0], [0, 0, QUARTER])),
  // zwei Zahnräder mit Holzachsen
  raederwerk: big(
    cog('#9aa1aa', 0.11, 0.06, [-0.06, 0.03, 0.03]),
    cog('#9aa1aa', 0.075, 0.06, [0.11, 0.06, -0.06]),
    cyl('#c48d55', 0.022, 0.022, 0.16, [-0.06, 0.08, 0.03], null, 8),
    cyl('#c48d55', 0.02, 0.02, 0.13, [0.11, 0.1, -0.06], null, 8),
  ),
  // Messing-Zahnräder auf einer Holzplatte
  uhrwerk: big(
    box('#6e4a2b', [0.26, 0.03, 0.2], [0, 0.015, 0]),
    cog('#c9a24a', 0.08, 0.035, [-0.04, 0.05, 0.01]),
    cog('#b0844f', 0.05, 0.035, [0.08, 0.05, -0.05], null, 8),
    cyl('#6e747c', 0.015, 0.015, 0.09, [-0.04, 0.06, 0.01], null, 6),
  ),

  // ---------- Metall ----------
  // Holzplatte mit zwei Eisenbändern
  verstaerkteholzplatte: big(
    box('#c79459', [0.36, 0.07, 0.28], [0, 0.035, 0]),
    box('#6e747c', [0.045, 0.078, 0.29], [-0.11, 0.035, 0]),
    box('#6e747c', [0.045, 0.078, 0.29], [0.11, 0.035, 0]),
  ),
  // zwei Bleche mit Stift
  scharnier: big(
    box('#a9b4c2', [0.13, 0.025, 0.17], [-0.075, 0.0125, 0]),
    box('#a9b4c2', [0.13, 0.025, 0.17], [0.075, 0.0125, 0]),
    cyl('#8e98a6', 0.028, 0.028, 0.19, [0, 0.028, 0], [QUARTER, 0, 0], 8),
  ),
  schluessel: big(
    ring('#c9a24a', 0.065, 0.022, [-0.12, 0.022, 0], [QUARTER, 0, 0]),
    box('#c9a24a', [0.22, 0.036, 0.036], [0.05, 0.02, 0]),
    box('#c9a24a', [0.036, 0.036, 0.085], [0.14, 0.02, 0.045]),
    box('#c9a24a', [0.036, 0.036, 0.06], [0.085, 0.02, 0.035]),
  ),
  // zwei Beine, oben das Messing-Gelenk
  zirkel: big(
    box('#b5bfcc', [0.026, 0.03, 0.28], [-0.04, 0.015, 0.01], [0, -0.28, 0]),
    box('#b5bfcc', [0.026, 0.03, 0.28], [0.04, 0.015, 0.01], [0, 0.28, 0]),
    cyl('#c9a24a', 0.036, 0.036, 0.045, [0, 0.025, -0.13], null, 10),
    cyl('#c9a24a', 0.014, 0.014, 0.06, [0, 0.07, -0.13], null, 6),
  ),
  // Stein mit Eisenring
  gewichtstein: big(cyl('#a7adb5', 0.08, 0.11, 0.15, [0, 0.075, 0], null, 10), ring('#6e747c', 0.035, 0.012, [0, 0.18, 0])),
  vorhaengeschloss: big(
    box('#8e98a6', [0.2, 0.17, 0.1], [0, 0.085, 0]),
    ring('#b5bfcc', 0.065, 0.02, [0, 0.17, 0], null, Math.PI),
    cyl('#2a2a2a', 0.018, 0.018, 0.02, [0, 0.09, 0.051], [QUARTER, 0, 0], 8),
  ),
  // Kasten mit Schlüsselloch, der Schlüssel steckt
  kastenschloss: big(
    box('#9aa3ad', [0.26, 0.16, 0.13], [0, 0.08, 0]),
    box('#7e8792', [0.2, 0.11, 0.012], [0, 0.08, 0.068]),
    cyl('#2a2a2a', 0.016, 0.016, 0.02, [0, 0.09, 0.075], [QUARTER, 0, 0], 8),
    box('#c9a24a', [0.022, 0.022, 0.06], [0, 0.09, 0.1]),
    ring('#c9a24a', 0.028, 0.01, [0, 0.09, 0.14], [0, QUARTER, 0]),
  ),

  // ---------- Uhren ----------
  // Holzkasten mit Zifferblatt und Messing-Pendel
  raederuhr: big(
    box('#8a5a2b', [0.18, 0.26, 0.1], [0, 0.13, 0]),
    cyl('#f4f1e8', 0.06, 0.06, 0.012, [0, 0.18, 0.053], [QUARTER, 0, 0], 14),
    box('#2a2018', [0.008, 0.045, 0.006], [0, 0.195, 0.061]),
    box('#2a2018', [0.035, 0.008, 0.006], [0.015, 0.18, 0.061]),
    cyl('#c9a24a', 0.028, 0.028, 0.012, [0, 0.07, 0.053], [QUARTER, 0, 0], 10),
  ),
  // dunkelblaue Scheibe mit Goldrand, Sonne und Mond, auf einem Fuß
  sternenuhr: big(
    box('#c9a24a', [0.14, 0.03, 0.08], [0, 0.015, 0]),
    cyl('#2b3f73', 0.13, 0.13, 0.04, [0, 0.16, 0], [QUARTER, 0, 0], 16),
    ring('#c9a24a', 0.13, 0.012, [0, 0.16, 0.02]),
    ball('#f2b705', 0.025, [0.04, 0.19, 0.025], 8, 6),
    ball('#e9e3d2', 0.018, [-0.05, 0.13, 0.025], 8, 6),
  ),

  // ---------- Bretter und Zeichnen ----------
  // Holzbrett mit hellem Papier und einem Kohlestrich
  zeichenbrett: big(
    box('#c79459', [0.34, 0.05, 0.26], [0, 0.025, 0]),
    box('#efe6cf', [0.28, 0.01, 0.2], [0, 0.055, 0]),
    box('#34302d', [0.14, 0.004, 0.012], [-0.03, 0.061, 0.02], [0, 0.4, 0]),
  ),
  // Etui aus Leder mit Messingverschluss, obenauf die Zirkelbeine
  reisszeug: big(
    box('#6b4428', [0.26, 0.07, 0.16], [0, 0.035, 0]),
    box('#5a3820', [0.26, 0.012, 0.16], [0, 0.075, 0]),
    box('#c9a24a', [0.04, 0.03, 0.012], [0, 0.05, 0.085]),
    box('#b5bfcc', [0.16, 0.012, 0.02], [-0.02, 0.087, -0.03], [0, 0.15, 0]),
  ),
  // wie das Zeichenbrett, dunkler gerahmt, mit Lineal und Zirkel
  reissbrett: big(
    box('#8a5a2b', [0.36, 0.05, 0.28], [0, 0.025, 0]),
    box('#efe6cf', [0.29, 0.01, 0.21], [0, 0.055, 0]),
    box('#c48d55', [0.32, 0.016, 0.035], [0, 0.068, 0.07]),
    box('#b5bfcc', [0.012, 0.012, 0.12], [0.06, 0.066, -0.03], [0, 0.3, 0]),
    box('#b5bfcc', [0.012, 0.012, 0.12], [0.1, 0.066, -0.03], [0, -0.3, 0]),
  ),

  // ---------- Kräuter ----------
  // Bündel aus Fasern mit einem Band
  flachsfaser: big(
    cyl('#e3d3a4', 0.02, 0.02, 0.3, [0, 0.02, -0.035], [0, 0, QUARTER], 6),
    cyl('#e3d3a4', 0.02, 0.02, 0.3, [0, 0.02, 0], [0, 0, QUARTER], 6),
    cyl('#e3d3a4', 0.02, 0.02, 0.3, [0, 0.02, 0.035], [0, 0, QUARTER], 6),
    cyl('#d8c690', 0.02, 0.02, 0.3, [0, 0.05, -0.018], [0, 0, QUARTER], 6),
    cyl('#d8c690', 0.02, 0.02, 0.3, [0, 0.05, 0.018], [0, 0, QUARTER], 6),
    cyl('#b59a62', 0.06, 0.06, 0.03, [0, 0.035, 0], [0, 0, QUARTER], 10),
  ),
  ringelbluete: big(
    blossom('#f08c00', '#b85a00', [-0.07, 0.02, 0.02], [0.3, 0, 0], 0.05),
    blossom('#f59f00', '#b85a00', [0.07, 0.04, -0.04], [0, 1, 0.3], 0.05),
    blossom('#f08c00', '#b85a00', [0.01, 0.03, 0.08], [0.2, 2, 0], 0.045),
  ),
  // flache weiße Dolden aus kleinen Kugeln auf grünen Stielen
  schafgarbenbluete: big(
    ...[
      [-0.06, 0.03],
      [0.07, -0.04],
    ].flatMap(([x, z]) => [
      cyl('#6a8f3a', 0.012, 0.012, 0.06, [x, 0.03, z], null, 6),
      ...[0, 1, 2, 3, 4, 5].map((i) => ball('#f4efdc', 0.028, [x + Math.cos(i) * 0.04, 0.07, z + Math.sin(i) * 0.04], 6, 4)),
      ball('#d8c98a', 0.028, [x, 0.075, z], 6, 4),
    ]),
  ),
  kamillenbluete: big(
    blossom('#ffffff', '#f2b705', [-0.08, 0.02, 0.02], [0, 0, 0]),
    blossom('#ffffff', '#f2b705', [0.07, 0.06, -0.05], [0.3, 1, 0]),
    blossom('#ffffff', '#f2b705', [0, 0.04, 0.09], [0.6, 2, 0]),
    blossom('#ffffff', '#f2b705', [0.02, 0.09, 0], [0.9, 3, 0]),
  ),
  // Holzschale mit Kräutern
  kraeutermischung: big(
    ...bowl('#9a6a3c', '#6f8f3a'),
    ball('#f4efdc', 0.022, [-0.04, 0.11, 0.02], 6, 4),
    ball('#ffffff', 0.022, [0.03, 0.11, -0.03], 6, 4),
    ball('#f2b705', 0.018, [0.04, 0.11, 0.04], 6, 4),
  ),

  // ---------- Verbände ----------
  verband: big(...roll('#f4f1e8')),
  // mit orangem Ringelblumen-Streifen
  heilverband: big(...roll('#f4f1e8'), cyl('#f59f00', 0.103, 0.103, 0.06, [0, 0.1, 0], [0, 0, QUARTER], 14)),
  // orange Streifen, obenauf ein weißer Schafgarben-Büschel
  wundverband: big(
    ...roll('#f4f1e8'),
    cyl('#f59f00', 0.103, 0.103, 0.05, [-0.04, 0.1, 0], [0, 0, QUARTER], 14),
    cyl('#f59f00', 0.103, 0.103, 0.05, [0.04, 0.1, 0], [0, 0, QUARTER], 14),
    ball('#f8f5ea', 0.03, [-0.02, 0.205, 0], 6, 4),
    ball('#f8f5ea', 0.03, [0.025, 0.2, 0.02], 6, 4),
    ball('#6a8f3a', 0.022, [0.01, 0.195, -0.03], 6, 4),
  ),
  // gefaltetes Tuch mit orangen Kräutern
  kraeuterkompresse: big(
    box('#efe3c2', [0.25, 0.05, 0.19], [0, 0.025, 0]),
    box('#f6ecd2', [0.25, 0.03, 0.1], [0, 0.065, -0.045]),
    box('#f08c00', [0.04, 0.012, 0.04], [-0.05, 0.085, -0.04], [0, 0.4, 0]),
    box('#f08c00', [0.035, 0.012, 0.035], [0.05, 0.085, -0.05], [0, 1.1, 0]),
  ),
  // verschnürtes Päckchen mit grünem Kreuz
  heilpaeckchen: big(
    box('#d6bd8e', [0.24, 0.12, 0.18], [0, 0.06, 0]),
    box('#7a5232', [0.245, 0.125, 0.02], [0, 0.06, 0]),
    box('#7a5232', [0.02, 0.125, 0.185], [0, 0.06, 0]),
    box('#5f8f3a', [0.08, 0.01, 0.025], [0.06, 0.125, 0.045]),
    box('#5f8f3a', [0.025, 0.01, 0.08], [0.06, 0.125, 0.045]),
  ),
  // kleines Kissen mit Kamillenblüte
  kamillenkissen: big(
    box('#e9dcc0', [0.28, 0.07, 0.2], [0, 0.035, 0]),
    box('#efe3c8', [0.24, 0.03, 0.16], [0, 0.08, 0]),
    blossom('#ffffff', '#f2b705', [0, 0.1, 0], null, 0.04),
  ),

  // ---------- Glas und Tränke ----------
  holzkohle: big(
    ball('#34302d', 0.065, [-0.06, 0.05, 0.02], 5, 3),
    ball('#2a2622', 0.06, [0.06, 0.045, -0.04], 5, 3),
    ball('#3d3833', 0.055, [0.03, 0.045, 0.07], 5, 3),
  ),
  // kantiger, grünlicher Glasklumpen
  glas: big(ball('#a8dcd9', 0.11, [0, 0.09, 0], 6, 4), ball('#d4f0ee', 0.05, [0.03, 0.15, 0.04], 5, 3)),
  flaeschchen: big(
    ball('#bfe6e2', 0.1, [0, 0.1, 0], 14, 10),
    cyl('#bfe6e2', 0.035, 0.04, 0.08, [0, 0.22, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.28, 0], null, 10),
  ),
  // braune Flasche mit Korken und Etikett mit Kräuterblatt
  tinktur: big(
    box('#7a4a24', [0.15, 0.2, 0.11], [0, 0.1, 0]),
    cyl('#7a4a24', 0.03, 0.045, 0.05, [0, 0.225, 0], null, 10),
    cyl('#b07a45', 0.03, 0.03, 0.05, [0, 0.27, 0], null, 10),
    box('#efe3c2', [0.11, 0.08, 0.005], [0, 0.09, 0.057]),
    ball('#5f8f3a', 0.022, [0, 0.09, 0.062], 8, 6),
  ),
  // Steinschale mit Holzstößel
  moerser: big(...bowl('#a7adb5', '#5d636b', 0.11), cyl('#b07a45', 0.022, 0.032, 0.25, [0.04, 0.2, 0], [0, 0, -0.5], 8)),
  // v0.55.0: Traumtrank – bauchiges Fläschchen mit lila Trank und Korken
  traumtrank: big(
    ball('#7b4fc9', 0.105, [0, 0.105, 0], 14, 10),
    ball('#c9a7ff', 0.05, [0.03, 0.08, 0.06], 8, 6),
    cyl('#cfe9ee', 0.034, 0.042, 0.08, [0, 0.235, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.295, 0], null, 10),
  ),
  // v0.58.0: Linse – runde, flache Glasscheibe, steht schräg auf dem Band
  linse: big(
    cyl('#a8dcd9', 0.13, 0.13, 0.035, [0, 0.13, 0], [QUARTER * 0.75, 0, 0], 18),
    cyl('#e8f8f6', 0.07, 0.07, 0.04, [0, 0.13, 0.004], [QUARTER * 0.75, 0, 0], 12),
    box('#7a5230', [0.14, 0.03, 0.06], [0, 0.015, 0]),
  ),
  // v0.58.0: Kristallsand – Häufchen heller Körner mit ein paar blauen Kristallen
  kristallsand: big(
    cyl('#e3f6f4', 0.04, 0.13, 0.09, [0, 0.045, 0], null, 10),
    ball('#9fdcf0', 0.035, [0.05, 0.08, 0.02], 4, 2),
    ball('#9fdcf0', 0.03, [-0.05, 0.06, -0.03], 4, 2),
    ball('#ffffff', 0.025, [0.0, 0.1, -0.01], 4, 2),
  ),
  // v0.58.0: Fernrohr – Eisenrohr in Laufrichtung, vorn breiter, Messingringe, Linse
  fernrohr: big(
    cyl('#5b6169', 0.04, 0.04, 0.2, [-0.09, 0.06, 0], [0, 0, QUARTER], 12),
    cyl('#5b6169', 0.055, 0.055, 0.18, [0.08, 0.07, 0], [0, 0, QUARTER], 12),
    cyl('#c9a23c', 0.062, 0.062, 0.025, [0.17, 0.07, 0], [0, 0, QUARTER], 12),
    cyl('#c9a23c', 0.047, 0.047, 0.02, [-0.18, 0.06, 0], [0, 0, QUARTER], 12),
    cyl('#a8dcd9', 0.05, 0.05, 0.01, [0.185, 0.07, 0], [0, 0, QUARTER], 12),
  ),
  // v0.57.0: Heilpuder – Leinensäckchen, oben offen mit goldgelbem Pulver, rotes Band
  heilpuder: big(
    cyl('#efe3c4', 0.085, 0.105, 0.15, [0, 0.075, 0], null, 12),
    cyl('#c2410c', 0.088, 0.088, 0.022, [0, 0.12, 0], null, 12),
    cyl('#efe3c4', 0.095, 0.08, 0.04, [0, 0.17, 0], null, 12),
    ball('#f2b705', 0.08, [0, 0.175, 0], 10, 6),
  ),
  // v0.57.0: Heiltrank – wie der Traumtrank, mit rotem Trank
  heiltrank: big(
    ball('#c92a2a', 0.105, [0, 0.105, 0], 14, 10),
    ball('#ff8787', 0.05, [0.03, 0.08, 0.06], 8, 6),
    cyl('#cfe9ee', 0.034, 0.042, 0.08, [0, 0.235, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.295, 0], null, 10),
  ),
  // v0.59.0: Farnwedel – grüner, gefiederter Wedel, liegt flach in Laufrichtung:
  // Mittelrippe, je Seite 6 schräge Fiedern (zur Spitze kleiner), helle Spitze,
  // kurzer brauner Stiel
  farnwedel: big(
    box('#3d7a35', [0.36, 0.016, 0.018], [0, 0.03, 0]),
    ...[0, 1, 2, 3, 4, 5].flatMap((k) => {
      const x = -0.15 + k * 0.058;
      const len = 0.13 - k * 0.017;
      return [-1, 1].map((side) =>
        box('#4f9a3c', [0.036, 0.012, len], [x + Math.sin(0.45) * len * 0.5, 0.028, side * Math.cos(0.45) * len * 0.5], [0, side * 0.45, 0]),
      );
    }),
    box('#9fcf5a', [0.05, 0.012, 0.026], [0.2, 0.03, 0]),
    box('#7a5230', [0.06, 0.018, 0.02], [-0.2, 0.03, 0]),
  ),
  // v0.59.0: Lebenstrank (grün) und Manatrank (blau) – wie der Traumtrank
  lebenstrank: big(
    ball('#2b9a48', 0.105, [0, 0.105, 0], 14, 10),
    ball('#8ce99a', 0.05, [0.03, 0.08, 0.06], 8, 6),
    cyl('#cfe9ee', 0.034, 0.042, 0.08, [0, 0.235, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.295, 0], null, 10),
  ),
  manatrank: big(
    ball('#1c6fd1', 0.105, [0, 0.105, 0], 14, 10),
    ball('#74c0fc', 0.05, [0.03, 0.08, 0.06], 8, 6),
    cyl('#cfe9ee', 0.034, 0.042, 0.08, [0, 0.235, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.295, 0], null, 10),
  ),

  // ---------- v0.60.0: Level 19 „Die Landvermessung“ ----------
  // Astrolabium – Messingscheibe mit blauer Sternenscheibe, steht schräg auf
  // einem Holzfuß, oben ein Ring zum Aufhängen
  astrolabium: big(
    box('#7a5230', [0.16, 0.03, 0.08], [0, 0.015, 0]),
    cyl('#c9a23c', 0.135, 0.135, 0.03, [0, 0.16, 0], [QUARTER * 0.8, 0, 0], 20),
    cyl('#2b3f73', 0.095, 0.095, 0.034, [0, 0.16, 0.002], [QUARTER * 0.8, 0, 0], 16),
    box('#e0c060', [0.22, 0.03, 0.012], [0, 0.16, 0.02], [QUARTER * 0.8, 0, 0.6]),
    ring('#c9a23c', 0.03, 0.008, [0, 0.31, -0.04]),
  ),
  // Messtisch – Zeichenbrett auf drei Beinen, darauf ein Fernrohr
  messtisch: big(
    ...[
      [0.07, 0],
      [-0.04, 0.06],
      [-0.04, -0.06],
    ].map(([dx, dz]) => cyl('#8a5a2b', 0.012, 0.012, 0.2, [dx, 0.1, dz], [-dz * 5, 0, dx * 5], 6)),
    box('#7a5230', [0.27, 0.02, 0.19], [0, 0.195, 0]),
    box('#efe6cf', [0.26, 0.012, 0.18], [0, 0.211, 0]),
    cyl('#5b6169', 0.026, 0.032, 0.22, [0.01, 0.245, 0], [0, 0.3, QUARTER - 0.2], 10),
    cyl('#a8dcd9', 0.028, 0.028, 0.01, [0.115, 0.266, -0.03], [0, 0.3, QUARTER - 0.2], 10),
  ),
  // Lupe – runde Linse in einem Eisenring, Holzgriff; liegt leicht schräg
  lupe: big(
    cyl('#a8dcd9', 0.085, 0.085, 0.016, [0.05, 0.05, 0], [0, 0, -0.25], 18),
    ring('#5b6169', 0.088, 0.013, [0.05, 0.05, 0], [QUARTER, 0, -0.25]),
    cyl('#7a5230', 0.018, 0.022, 0.15, [-0.11, 0.03, 0], [0, 0, QUARTER - 0.25], 8),
  ),
  // Heilertasche – Ledertasche mit Klappe, grünem Kreuz und Umhängeriemen
  heilertasche: big(
    box('#8a5a2b', [0.24, 0.15, 0.12], [0, 0.075, 0]),
    box('#a0703c', [0.245, 0.02, 0.125], [0, 0.155, 0]),
    box('#a0703c', [0.245, 0.07, 0.01], [0, 0.125, 0.064]),
    box('#5f8f3a', [0.025, 0.06, 0.006], [0, 0.11, 0.071]),
    box('#5f8f3a', [0.06, 0.025, 0.006], [0, 0.11, 0.071]),
    ring('#5a3b25', 0.1, 0.01, [0, 0.16, 0], null, Math.PI),
  ),
  // Schatztruhe – Holztruhe mit gewölbtem Deckel, Eisenbändern und Schloss
  schatztruhe: big(
    box('#8a5a2b', [0.28, 0.12, 0.18], [0, 0.06, 0]),
    cyl('#9a6a3c', 0.09, 0.09, 0.28, [0, 0.12, 0], [0, 0, QUARTER], 12),
    ...[-0.09, 0.09].flatMap((x) => [
      box('#9aa3ad', [0.03, 0.125, 0.185], [x, 0.0625, 0]),
      cyl('#9aa3ad', 0.093, 0.093, 0.03, [x, 0.12, 0], [0, 0, QUARTER], 12),
    ]),
    box('#c9a23c', [0.05, 0.06, 0.012], [0, 0.11, 0.094]),
  ),
  // Laterne – Eisengehäuse mit leuchtendem Glas, spitzes Dach, Ring
  laterne: big(
    box('#5b6169', [0.13, 0.025, 0.13], [0, 0.0125, 0]),
    box('#ffd27a', [0.1, 0.14, 0.1], [0, 0.095, 0]),
    ...[
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ].map(([sx, sz]) => box('#5b6169', [0.016, 0.15, 0.016], [sx * 0.052, 0.095, sz * 0.052])),
    cyl('#5b6169', 0.005, 0.09, 0.07, [0, 0.2, 0], [0, Math.PI / 4, 0], 4),
    ring('#5b6169', 0.025, 0.006, [0, 0.25, 0]),
  ),

  // ---------- v0.63.0: Level 20 „Der Zauberturm“ ----------
  // Standuhr – hohes Holzgehäuse mit Giebel, Zifferblatt und goldenem Pendel
  standuhr: big(
    box('#7a4a26', [0.12, 0.3, 0.08], [0, 0.15, 0]),
    box('#5a3519', [0.14, 0.03, 0.1], [0, 0.015, 0]),
    cyl('#7a4a26', 0.005, 0.1, 0.06, [0, 0.33, 0], [0, Math.PI / 4, 0], 4),
    cyl('#f3e6c4', 0.04, 0.04, 0.012, [0, 0.25, 0.042], [QUARTER, 0, 0], 14),
    box('#5a3519', [0.07, 0.1, 0.006], [0, 0.11, 0.042]),
    cyl('#e0c060', 0.018, 0.018, 0.008, [0, 0.08, 0.047], [QUARTER, 0, 0], 10),
  ),
  // Spieluhr – Holzkästchen mit schrägem Deckel, goldener Walze und Kurbel
  spieluhr: big(
    box('#b07a45', [0.2, 0.09, 0.13], [0, 0.045, 0]),
    box('#c8925a', [0.2, 0.012, 0.13], [0, 0.14, -0.05], [-1.0, 0, 0]),
    cyl('#e0c060', 0.022, 0.022, 0.13, [0, 0.095, 0.01], [0, 0, QUARTER], 10),
    cyl('#5b6169', 0.008, 0.008, 0.06, [0.13, 0.05, 0], [0, 0, QUARTER], 6),
    box('#5b6169', [0.01, 0.04, 0.01], [0.16, 0.07, 0]),
  ),
  // Gute-Nacht-Korb – Weidenkorb mit Henkel, Kamillenkissen und Traumtrank
  gutenachtkorb: big(
    cyl('#c49a5a', 0.13, 0.1, 0.1, [0, 0.05, 0], null, 14),
    ring('#9a7440', 0.13, 0.012, [0, 0.1, 0], [QUARTER, 0, 0]),
    box('#e9dcc0', [0.12, 0.04, 0.09], [-0.04, 0.115, 0]),
    ball('#8a4fd1', 0.04, [0.06, 0.12, 0.01], 10, 8),
    ring('#9a7440', 0.11, 0.01, [0, 0.11, 0], null, Math.PI),
  ),
  // Trank der Jugend – bauchiges Fläschchen mit goldenem, leuchtendem Trank
  jugendtrank: big(
    ball('#e0a92e', 0.105, [0, 0.105, 0], 14, 10),
    ball('#ffe9a3', 0.05, [0.03, 0.08, 0.06], 8, 6),
    ball('#fff6d0', 0.025, [-0.05, 0.15, 0.05], 6, 5),
    cyl('#cfe9ee', 0.034, 0.042, 0.08, [0, 0.235, 0], null, 10),
    cyl('#b07a45', 0.03, 0.032, 0.05, [0, 0.295, 0], null, 10),
  ),
  // Reiseapotheke – heller Kasten mit Holzrand, rotem Kreuz und Griff
  reiseapotheke: big(
    box('#efe6cf', [0.24, 0.15, 0.13], [0, 0.075, 0]),
    box('#8a5a2b', [0.245, 0.025, 0.135], [0, 0.15, 0]),
    box('#c0392b', [0.025, 0.08, 0.006], [0, 0.075, 0.067]),
    box('#c0392b', [0.08, 0.025, 0.006], [0, 0.075, 0.067]),
    ring('#5a3b25', 0.05, 0.01, [0, 0.165, 0], null, Math.PI),
  ),
  // Tinte – dunkles Tintenfass mit heller Feder
  tinte: big(
    cyl('#1f2a44', 0.05, 0.08, 0.1, [0, 0.05, 0], null, 12),
    cyl('#3a4766', 0.04, 0.04, 0.025, [0, 0.11, 0], null, 12),
    cyl('#f3efe2', 0.004, 0.02, 0.18, [0.03, 0.18, 0], [0, 0, -0.5], 6),
  ),
  // Landkarte – Pergament mit eingerollten Enden, Fluss und rotem Siegel
  landkarte: big(
    box('#efe0b8', [0.26, 0.01, 0.18], [0, 0.03, 0]),
    ...[-0.13, 0.13].map((x) => cyl('#d9c79c', 0.025, 0.025, 0.19, [x, 0.03, 0], [QUARTER, 0, 0], 10)),
    box('#3b7fc4', [0.02, 0.004, 0.14], [-0.04, 0.037, 0], [0, 0.5, 0]),
    cyl('#b3362b', 0.022, 0.022, 0.01, [0.06, 0.04, 0.04], null, 10),
  ),

  // ---------- v0.68.0: Level 21 „Die Töpferei“ ----------
  // Tonklumpen – ein feuchter, rundlicher Klumpen in Rotbraun (wie der Steinblock
  // eine Grundware, aber weich und unregelmäßig)
  tonklumpen: [
    ball('#a8613f', 0.11, [0, 0.085, 0], 9, 6),
    ball('#9a5536', 0.07, [0.07, 0.06, 0.04], 8, 5),
    ball('#b8714d', 0.05, [-0.05, 0.13, -0.03], 7, 5),
  ],
  // Ziegel – ein flacher, länglicher Backstein in Ziegelrot mit hellerer Kante
  ziegel: [box('#b4492f', [0.3, 0.1, 0.15], [0, 0.05, 0]), box('#c9654a', [0.3, 0.012, 0.15], [0, 0.104, 0])],
  // Tontopf – bauchiger Topf aus Terrakotta mit dickem Rand
  tontopf: big(
    cyl('#c0703f', 0.11, 0.075, 0.16, [0, 0.08, 0], null, 14),
    cyl('#a85d32', 0.095, 0.11, 0.035, [0, 0.175, 0], null, 14),
    cyl('#4a2a18', 0.085, 0.085, 0.006, [0, 0.193, 0], null, 14),
  ),
  // Kachel – quadratische Ofenkachel: Tonrücken, darauf blaugrüne Glasur mit
  // einer hellen Raute in der Mitte
  kachel: big(
    box('#c0703f', [0.26, 0.04, 0.26], [0, 0.02, 0]),
    box('#2f7f8c', [0.24, 0.025, 0.24], [0, 0.052, 0]),
    box('#9fd8dc', [0.08, 0.008, 0.08], [0, 0.068, 0], [0, Math.PI / 4, 0]),
  ),
  // Öllampe – flache Tonlampe mit Griff, vorn eine Schnauze mit warmer Flamme
  oellampe: big(
    cyl('#c0703f', 0.09, 0.07, 0.07, [0, 0.035, 0], null, 14),
    cyl('#7a4422', 0.05, 0.05, 0.006, [0, 0.072, 0], null, 12),
    box('#c0703f', [0.09, 0.045, 0.05], [0.11, 0.045, 0]),
    ring('#a85d32', 0.035, 0.012, [-0.1, 0.07, 0], null, Math.PI),
    ball('#ffb347', 0.028, [0.15, 0.09, 0], 8, 6),
    ball('#ffe3a3', 0.014, [0.152, 0.118, 0], 6, 4),
  ),
  // Räucherwerk – kleine Tonschale auf drei Füßchen, darin grüne Kräuter und
  // ein Glutpunkt, darüber eine helle Rauchfahne
  raeucherwerk: big(
    cyl('#a85a35', 0.12, 0.08, 0.08, [0, 0.07, 0], null, 14),
    ...[0, 2.1, 4.2].map((a) => cyl('#8a4a2b', 0.016, 0.016, 0.04, [Math.cos(a) * 0.06, 0.02, Math.sin(a) * 0.06], null, 6)),
    cyl('#7a8f4a', 0.105, 0.105, 0.01, [0, 0.112, 0], null, 14),
    ball('#ff7a2a', 0.022, [0.02, 0.122, 0.01], 6, 4),
    ball('#e8e4dc', 0.03, [0.01, 0.17, 0], 7, 5),
    ball('#e8e4dc', 0.024, [-0.02, 0.22, 0.01], 7, 5),
    ball('#e8e4dc', 0.018, [0.01, 0.265, -0.01], 6, 4),
  ),

  // ---------- v0.70.0: Level 22 „Die Schleiferei“ ----------
  // Stahlbarren – wie der Eisenbarren, aber heller und bläulicher, oben eine
  // glänzende Kante
  stahlbarren: [box('#bcc9d8', [0.28, 0.1, 0.16], [0, 0.05, 0]), box('#eef3f8', [0.22, 0.012, 0.06], [0, 0.106, -0.02])],
  // Stahldraht – eine flache Drahtrolle aus mehreren Windungen, das lose Ende
  // steht ab
  stahldraht: big(
    ...[0.012, 0.03, 0.048, 0.066].map((y, i) => ring(i % 2 ? '#c9d3df' : '#b3c0cf', 0.1, 0.012, [0, y, 0], [QUARTER, 0, 0])),
    box('#b3c0cf', [0.1, 0.012, 0.012], [0.14, 0.066, 0.03], [0, -0.5, 0]),
  ),
  // Klinge – flache Stahlklinge ohne Griff: Blatt, Spitze, helle Schneide,
  // hinten die dunkle Angel
  klinge: big(
    box('#d3dce6', [0.24, 0.014, 0.07], [0.02, 0.007, 0]),
    box('#d3dce6', [0.07, 0.014, 0.07], [0.15, 0.007, -0.012], [0, QUARTER / 2, 0]),
    box('#f4f8fb', [0.22, 0.016, 0.012], [0.02, 0.008, 0.03]),
    box('#7a828c', [0.1, 0.014, 0.025], [-0.15, 0.007, -0.01]),
  ),
  // Messer – Klinge mit Holzgriff und zwei hellen Nieten
  messer: big(
    box('#d3dce6', [0.2, 0.014, 0.06], [0.08, 0.007, 0]),
    box('#d3dce6', [0.06, 0.014, 0.06], [0.19, 0.007, -0.012], [0, QUARTER / 2, 0]),
    box('#f4f8fb', [0.18, 0.016, 0.01], [0.08, 0.008, 0.026]),
    box('#8a5a2b', [0.15, 0.04, 0.05], [-0.1, 0.02, -0.004]),
    cyl('#e8e4dc', 0.008, 0.008, 0.044, [-0.14, 0.02, -0.004], null, 6),
    cyl('#e8e4dc', 0.008, 0.008, 0.044, [-0.06, 0.02, -0.004], null, 6),
  ),
  // Nähnadeln – ein Nadelbrief aus Papier mit Falz, darauf vier Stahlnadeln
  naehnadeln: big(
    box('#e8dcc0', [0.24, 0.012, 0.17], [0, 0.006, 0]),
    box('#cdbf9f', [0.24, 0.004, 0.01], [0, 0.013, 0.04]),
    ...[-0.06, -0.02, 0.02, 0.07].map((z) => box('#d3dce6', [0.18, 0.009, 0.009], [0.005, 0.017, z])),
    ...[-0.06, -0.02, 0.02, 0.07].map((z) => box('#4b5563', [0.012, 0.01, 0.012], [-0.08, 0.018, z])),
  ),
  // Schere – zwei gekreuzte Klingen mit goldener Niete, hinten zwei Griffe
  schere: big(
    box('#d3dce6', [0.26, 0.014, 0.035], [0.06, 0.008, 0], [0, 0.22, 0]),
    box('#c9d3df', [0.26, 0.014, 0.035], [0.06, 0.022, 0], [0, -0.22, 0]),
    cyl('#e0c060', 0.016, 0.016, 0.04, [0.0, 0.02, 0], null, 8),
    ring('#5b6169', 0.04, 0.012, [-0.12, 0.012, 0.045], [QUARTER, 0, 0]),
    ring('#5b6169', 0.04, 0.012, [-0.12, 0.012, -0.045], [QUARTER, 0, 0]),
  ),
  // Hobel – Holzklotz mit schräg eingesetzter Klinge, vorn ein Knauf, hinten
  // der Griff
  hobel: big(
    box('#b07a45', [0.3, 0.08, 0.12], [0, 0.04, 0]),
    box('#d3dce6', [0.025, 0.11, 0.08], [0.0, 0.1, 0], [0, 0, -0.5]),
    box('#8a5a2b', [0.04, 0.05, 0.1], [0.03, 0.105, 0], [0, 0, -0.5]),
    ball('#8a5a2b', 0.035, [0.11, 0.11, 0], 8, 6),
    box('#8a5a2b', [0.06, 0.1, 0.04], [-0.11, 0.12, 0], [0, 0, 0.3]),
  ),

  // ---------- v0.73.0: Level 23 „Das Badehaus“ ----------
  // Zwirn – eine Holzspule mit hellem Leinenfaden, stehend
  zwirn: big(
    cyl('#a0703f', 0.075, 0.075, 0.025, [0, 0.0125, 0], null, 12),
    cyl('#efe6d2', 0.06, 0.06, 0.13, [0, 0.09, 0], null, 12),
    ...[0.05, 0.09, 0.13].map((y) => cyl('#d8cdb2', 0.062, 0.062, 0.006, [0, y, 0], null, 12)),
    cyl('#a0703f', 0.075, 0.075, 0.025, [0, 0.1675, 0], null, 12),
  ),
  // Salbe – kleiner Tontiegel, der Deckel liegt schräg daneben, darin goldgelbe
  // Ringelblumensalbe
  salbe: big(
    cyl('#c0703f', 0.09, 0.08, 0.08, [0, 0.04, 0], null, 14),
    cyl('#f2b13a', 0.08, 0.08, 0.012, [0, 0.082, 0], null, 14),
    ball('#f7c65a', 0.035, [0.01, 0.09, 0.01], 8, 5),
    cyl('#a85d32', 0.09, 0.09, 0.018, [0.12, 0.03, 0.06], [0.5, 0, 0.3], 14),
  ),
  // Nähzeug – eine aufgeschlagene Leinenrolle, darauf Nadeln und eine Zwirnspule
  naehzeug: big(
    box('#d9cba6', [0.26, 0.014, 0.16], [0, 0.007, 0]),
    cyl('#c9b98f', 0.03, 0.03, 0.16, [-0.13, 0.03, 0], [QUARTER, 0, 0], 10),
    ...[-0.04, 0, 0.04].map((z) => box('#d3dce6', [0.14, 0.008, 0.008], [0.03, 0.018, z])),
    cyl('#a0703f', 0.035, 0.035, 0.012, [0.08, 0.02, 0.0], null, 10),
    cyl('#efe6d2', 0.028, 0.028, 0.05, [0.08, 0.05, 0.0], null, 10),
    cyl('#a0703f', 0.035, 0.035, 0.012, [0.08, 0.08, 0.0], null, 10),
  ),
  // Rasierzeug – ein Rasiermesser mit Holzgriff neben einem kleinen Salbentiegel
  rasierzeug: big(
    box('#8a5a2b', [0.17, 0.03, 0.04], [-0.04, 0.015, -0.04]),
    box('#d3dce6', [0.13, 0.012, 0.05], [0.07, 0.03, -0.04], [0, 0, 0.12]),
    box('#f4f8fb', [0.12, 0.014, 0.01], [0.07, 0.031, -0.018], [0, 0, 0.12]),
    cyl('#c0703f', 0.05, 0.045, 0.05, [0.02, 0.025, 0.07], null, 12),
    cyl('#f2b13a', 0.045, 0.045, 0.008, [0.02, 0.052, 0.07], null, 12),
  ),
  // Werkzeugkiste – offene Holzkiste mit Tragegriff, darin Hobel und Messer
  werkzeugkiste: big(
    box('#b07a45', [0.28, 0.08, 0.16], [0, 0.04, 0]),
    box('#8f5f33', [0.27, 0.01, 0.15], [0, 0.081, 0]),
    ...[-0.12, 0.12].map((x) => box('#8f5f33', [0.02, 0.15, 0.03], [x, 0.11, 0])),
    box('#6e4826', [0.26, 0.02, 0.025], [0, 0.18, 0]),
    box('#c48b52', [0.09, 0.04, 0.05], [-0.06, 0.1, 0.035]),
    box('#d3dce6', [0.012, 0.04, 0.04], [-0.06, 0.125, 0.035]),
    box('#d3dce6', [0.1, 0.008, 0.03], [0.07, 0.09, -0.04]),
    box('#8a5a2b', [0.06, 0.02, 0.03], [0.0, 0.095, -0.04]),
  ),
  // Badertasche – brauner Lederbeutel mit Messingschnalle, oben schauen die
  // Griffe einer Schere heraus (anders als die Heilertasche mit grünem Kreuz)
  badertasche: big(
    cyl('#7a4a2a', 0.11, 0.12, 0.15, [0, 0.075, 0], null, 12),
    cyl('#93603a', 0.1, 0.11, 0.03, [0, 0.16, 0], null, 12),
    box('#5a3b25', [0.025, 0.12, 0.01], [0, 0.09, 0.118]),
    box('#c9a23c', [0.04, 0.03, 0.012], [0, 0.11, 0.122]),
    ring('#5b6169', 0.025, 0.008, [-0.03, 0.2, 0], null),
    ring('#5b6169', 0.025, 0.008, [0.03, 0.2, 0], null),
  ),

  // ---------- v0.76.0: Level 24 „Die Drahtzieherei“ ----------
  // Federwerk – flaches Federhaus aus Eisenblech, oben offen: darin die
  // aufgewundene Feder aus Stahldraht (Windungen von außen nach innen), in der
  // Mitte die Achse, außen das eingehängte Federende
  federwerk: big(
    cyl('#a9b4c2', 0.115, 0.115, 0.05, [0, 0.025, 0], null, 18),
    cyl('#5d636b', 0.1, 0.1, 0.006, [0, 0.051, 0], null, 18),
    ...[0.09, 0.072, 0.054, 0.036].map((radius, i) => link(i % 2 ? '#d3dce6' : '#b3c0cf', radius, 0.008, [0, 0.058, 0], [QUARTER, 0, 0], 4, 16)),
    cyl('#6e747c', 0.014, 0.014, 0.05, [0, 0.07, 0], null, 8),
    box('#b3c0cf', [0.05, 0.012, 0.012], [0.105, 0.058, 0.02], [0, -0.6, 0]),
  ),
  // Kette – fünf Glieder aus Stahldraht, abwechselnd liegend und stehend
  kette: big(
    ...[-0.16, -0.08, 0, 0.08, 0.16].map((x, i) =>
      i % 2 ? link('#b3bdca', 0.042, 0.011, [x, 0.05, 0], null) : link('#9fa9b7', 0.042, 0.011, [x, 0.012, 0], [QUARTER, 0, 0]),
    ),
  ),
  // Schmelztiegel – grauer Tiegel aus gemagertem Ton, oben weiter als unten,
  // mit Ausguss und einem Band in Terrakotta; innen glüht noch etwas Stahl
  schmelztiegel: big(
    cyl('#8f8a84', 0.11, 0.075, 0.17, [0, 0.085, 0], null, 12),
    cyl('#c0703f', 0.1, 0.098, 0.025, [0, 0.07, 0], null, 12),
    cyl('#7a756f', 0.12, 0.11, 0.02, [0, 0.18, 0], null, 12),
    cyl('#3a2a22', 0.1, 0.1, 0.006, [0, 0.191, 0], null, 12),
    cyl('#ff8a2a', 0.06, 0.06, 0.006, [0, 0.194, 0], null, 10),
    box('#7a756f', [0.06, 0.02, 0.05], [0.13, 0.18, 0], [0, 0, 0.3]),
  ),
  // Taschenuhr – liegt flach: goldenes Gehäuse, helles Zifferblatt mit zwei
  // Zeigern, an der Seite Krone und Bügel
  taschenuhr: big(...pocketWatch([0, 0, 0], 1)),
  // Halsuhr – eine kleinere Taschenuhr an einer langen Kette, die als Schlaufe
  // daneben liegt
  halsuhr: big(
    ...pocketWatch([0.1, 0, 0], 0.75),
    ...Array.from({ length: 11 }, (_, i) => {
      const a = ((i + 1) / 12) * Math.PI * 2;
      const x = -0.085 + Math.cos(a) * 0.115;
      const z = Math.sin(a) * 0.115;
      return i % 2 ? link('#b3bdca', 0.022, 0.007, [x, 0.024, z], [0, -(a + QUARTER), 0], 3, 8) : link('#9fa9b7', 0.022, 0.007, [x, 0.008, z], [QUARTER, 0, 0], 3, 8);
    }),
  ),

  // ---------- v0.77.0: Level 25 „Das Stadtrecht“ ----------
  // Papier – ein Stapel heller Bogen, leicht verschoben, mit einer Banderole
  papier: big(
    ...[0, 1, 2, 3, 4].map((i) => box(i % 2 ? '#f2ead3' : '#e8dcbc', [0.24, 0.012, 0.17], [(i % 3) * 0.008 - 0.008, 0.006 + i * 0.013, (i % 2) * 0.006], [0, (i - 2) * 0.04, 0])),
    box('#b3362b', [0.03, 0.07, 0.18], [0, 0.034, 0.003]),
  ),
  // Buch – zwei Holzdeckel, dazwischen der Papierblock, Rücken aus Leder und
  // zwei Schließen aus Messing
  buch: big(...book('#8a5a2b', [0, 0, 0], 1)),
  // Kettenbuch – rotbraunes Buch, an der Ecke eine Kette mit Ring
  kettenbuch: big(
    ...book('#7a3b2a', [0.05, 0, 0], 0.92),
    ...[0, 1, 2, 3].map((i) =>
      i % 2 ? link('#b3bdca', 0.026, 0.008, [-0.095 - i * 0.038, 0.02, 0.08 + i * 0.02], [0, 0.4, 0], 3, 8) : link('#9fa9b7', 0.026, 0.008, [-0.095 - i * 0.038, 0.01, 0.08 + i * 0.02], [QUARTER, 0, -0.4], 3, 8),
    ),
    link('#9fa9b7', 0.035, 0.009, [-0.26, 0.01, 0.17], [QUARTER, 0, 0], 4, 12),
  ),
  // Ratsglocke – eine Glocke aus Tiegelstahl mit Bronze-Glanz, unten ein
  // dicker Rand, oben die Krone mit zwei Kettengliedern, innen der Klöppel
  ratsglocke: big(
    cyl('#c08a3e', 0.07, 0.15, 0.18, [0, 0.12, 0], null, 16),
    cyl('#a87a3a', 0.16, 0.16, 0.03, [0, 0.03, 0], null, 16),
    cyl('#a87a3a', 0.075, 0.075, 0.02, [0, 0.22, 0], null, 12),
    box('#a87a3a', [0.05, 0.03, 0.02], [0, 0.245, 0]),
    link('#9fa9b7', 0.026, 0.008, [0, 0.282, 0], null, 3, 8),
    ball('#4b4f55', 0.03, [0, 0.03, 0], 8, 6),
  ),
  // Rathausuhr – ein hölzernes Uhrgehäuse mit großem Zifferblatt nach vorn,
  // darüber unter einem kleinen Dach die Glocke, die die Stunden schlägt
  rathausuhr: big(
    box('#8a5a2b', [0.24, 0.2, 0.12], [0, 0.1, 0]),
    cyl('#c08a3e', 0.088, 0.088, 0.012, [0, 0.105, 0.064], [QUARTER, 0, 0], 16),
    cyl('#f3ecd8', 0.074, 0.074, 0.01, [0, 0.105, 0.072], [QUARTER, 0, 0], 16),
    box('#2a2018', [0.01, 0.06, 0.006], [0, 0.13, 0.08]),
    box('#2a2018', [0.045, 0.01, 0.006], [0.018, 0.105, 0.08]),
    box('#6a4527', [0.04, 0.07, 0.04], [-0.09, 0.235, 0]),
    box('#6a4527', [0.04, 0.07, 0.04], [0.09, 0.235, 0]),
    cyl('#c08a3e', 0.025, 0.05, 0.055, [0, 0.235, 0], null, 12),
    cyl('#b3362b', 0.004, 0.17, 0.06, [0, 0.3, 0], null, 4),
  ),
  // Stadtchronik – ein dickes Buch mit Messingecken, auf dem Deckel die
  // gefaltete Karte des Tals mit rotem Siegel, an der Seite ein Stück Kette
  stadtchronik: big(
    ...book('#5a2f22', [0, 0, 0], 1.15, 1.6),
    box('#efe0b8', [0.17, 0.006, 0.12], [0.01, 0.127, 0]),
    box('#3b7fc4', [0.012, 0.004, 0.1], [-0.02, 0.131, 0], [0, 0.5, 0]),
    box('#4f8a3c', [0.045, 0.004, 0.035], [0.045, 0.131, -0.025]),
    cyl('#b3362b', 0.024, 0.024, 0.012, [0.065, 0.134, 0.04], null, 10),
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => box('#c9a23c', [0.035, 0.014, 0.035], [sx * 0.155, 0.122, sz * 0.11])),
    link('#9fa9b7', 0.026, 0.008, [-0.2, 0.03, 0.06], [QUARTER, 0, 0], 3, 8),
    link('#b3bdca', 0.026, 0.008, [-0.245, 0.04, 0.07], [0, 0.4, 0], 3, 8),
  ),
};

// v0.77.0: ein liegendes Buch (Buch, Kettenbuch, Stadtchronik) – Deckel in
// Farbe c, Mitte p, Größe sc, Dicke thick (Vielfaches)
function book(c, [x, y, z], sc, thick = 1) {
  const w = 0.3 * sc;
  const d = 0.22 * sc;
  const pages = 0.05 * sc * thick;
  const cover = 0.014 * sc;
  return [
    box(c, [w, cover, d], [x, y + cover / 2, z]),
    box('#f2ead3', [w - 0.02, pages, d - 0.02], [x + 0.008, y + cover + pages / 2, z]),
    box(c, [w, cover, d], [x, y + cover * 1.5 + pages, z]),
    box(shadeHex(c), [0.022 * sc, pages + cover * 2, d], [x - w / 2, y + (pages + cover * 2) / 2, z]),
    ...[-0.05, 0.05].map((dz) => box('#c9a23c', [0.03 * sc, pages + cover * 2.2, 0.02 * sc], [x + w / 2, y + (pages + cover * 2) / 2, z + dz * sc])),
  ];
}

// etwas dunkler (Buchrücken aus Leder)
function shadeHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(v * 0.72).toString(16).padStart(2, '0');
  return `#${f(n >> 16)}${f((n >> 8) & 255)}${f(n & 255)}`;
}

// v0.76.0: Taschenuhr (für Taschenuhr und Halsuhr) – Mitte p, Größe sc
function pocketWatch([x, y, z], sc) {
  const h = 0.035 * sc;
  return [
    cyl('#c9a23c', 0.1 * sc, 0.1 * sc, h, [x, y + h / 2, z], null, 18),
    cyl('#f3ecd8', 0.084 * sc, 0.084 * sc, 0.006, [x, y + h + 0.003, z], null, 18),
    box('#2a2018', [0.008, 0.004, 0.06 * sc], [x, y + h + 0.008, z - 0.025 * sc]),
    box('#2a2018', [0.045 * sc, 0.004, 0.008], [x + 0.02 * sc, y + h + 0.008, z]),
    cyl('#c9a23c', 0.016 * sc, 0.016 * sc, 0.03 * sc, [x - 0.115 * sc, y + h / 2, z], [0, 0, QUARTER], 8),
    link('#c9a23c', 0.028 * sc, 0.008, [x - 0.15 * sc, y + h / 2, z], [QUARTER, 0, 0], 4, 12),
  ];
}

// Die Form einer Ware (fehlt eine, eine Kugel in ihrer Farbe)
export function itemForm(type, color = '#cccccc') {
  return ITEM_FORMS[type] ?? [ball(color, 0.11, [0, 0.11, 0])];
}

// Alle Grundkörper einer Form (Gruppen aufgelöst) – für die Tests
export function formParts(parts) {
  return parts.flatMap((part) => (part.k === 'group' ? formParts(part.parts) : [part]));
}
