// 3D-Test: Gebäude und Bänder aus Kenneys Modellen (models.js), Stil
// Mittelalter in den Farben des Spiels (Tobias' Wahl aus der Grafik-Probe,
// Chat 23): Häuser aus dem Fantasy Town Kit, Burgtor und Holzstücke aus dem
// Castle Kit, Bänder aus dem Factory Kit in Holz umgefärbt.
//
// Koordinaten: 1 Feld = 1 Einheit, x nach Osten, z nach Süden, y nach oben.
// Ein Gebäude wird um seine Mitte gebaut.

import * as THREE from 'three';

import { BUILDINGS, TAB_COLORS } from '../core/data/buildings.js';
import { BELT_SCALE_Y, BELT_WIDTH, FACE, beltPieces } from './kenneyParts.js';
import { mergeStatic } from './merge.js';

export { BELT_TOP } from './kenneyParts.js';

const FT = 'fantasy-town-kit';
const CK = 'castle-kit';
const FK = 'factory-kit';

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra });
}

// v0.42.0: einfache Formen (Blöcke, Steine, Balken) teilen sich ein Material;
// ihre Farbe steckt in den Ecken der Form. So fügt mergeStatic alle einfachen
// Formen eines Hauses zu einem einzigen Teil zusammen (weniger Zeichenaufrufe).
const PLAIN = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
function plain(geometry, color, pos = {}) {
  const geo = geometry.index ? geometry.toNonIndexed() : geometry;
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const rgb = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) rgb.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  return simpleMesh(geo, PLAIN, pos);
}

function simpleMesh(geometry, material, { x = 0, y = 0, z = 0, shadow = true } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  return m;
}

// Setzt ein Modell in eine Gruppe. opts: x, y, z, rot (um die Hochachse),
// scale (Zahl oder [x, y, z]) und die Farbwahl (variant, color).
function put(lib, parent, kit, name, { x = 0, y = 0, z = 0, rot = 0, scale = 1, variant = 'spiel', color = null } = {}) {
  const obj = lib.place(kit, name, { variant, color });
  obj.position.set(x, y, z);
  obj.rotation.y = rot;
  if (Array.isArray(scale)) obj.scale.set(...scale);
  else obj.scale.setScalar(scale);
  parent.add(obj);
  return obj;
}

// ---------- Mittelalter: Häuser aus Wand- und Dachteilen ----------

// Ein Haus aus 2 × 2 Wandfeldern (jedes Teil 1 × 1 × 1) mit Satteldach
// (First von West nach Ost). walls: je Seite die zwei Wandteile (von
// Nord nach Süd bzw. von West nach Ost). Ergebnis: Gruppe, Mitte unten.
function house(lib, color, { walls, roof = 'roof-gable', roofHeight = 1.5 }) {
  const g = new THREE.Group();
  const opts = { color };
  const cells = {
    N: [[-0.5, -0.5], [0.5, -0.5]],
    S: [[-0.5, 0.5], [0.5, 0.5]],
    W: [[-0.5, -0.5], [-0.5, 0.5]],
    E: [[0.5, -0.5], [0.5, 0.5]],
  };
  for (const side of ['N', 'E', 'S', 'W']) {
    cells[side].forEach(([cx, cz], i) => put(lib, g, FT, walls[side][i], { x: cx, z: cz, rot: FACE[side], ...opts }));
  }
  put(lib, g, FT, roof, { y: 1, scale: [2, roofHeight, 2], ...opts });
  return g;
}

// Schornstein aus drei Teilen an der Ostwand des Felds (cx, cz) eines Hauses
// v0.42.0: color = Farbe des Hauses, damit der Schornstein dasselbe Material
// hat und mit dem Haus zu einem Teil zusammengefügt wird
function chimney(lib, parent, { cx, cz, scale = 1, color = null }) {
  const opts = { color };
  const g = new THREE.Group();
  put(lib, g, FT, 'chimney-base', opts);
  put(lib, g, FT, 'chimney', { y: 1, ...opts });
  put(lib, g, FT, 'chimney-top', { y: 2, ...opts });
  g.position.set(cx, 0, cz);
  g.scale.setScalar(scale);
  parent.add(g);
  // Oberkante des Schornsteins (für den Rauch), in Koordinaten der Gruppe parent
  return new THREE.Vector3(cx + 0.34 * scale, 2.63 * scale, cz);
}

// v0.42.0: ein Zahnrad (Factory Kit) senkrecht an einer Wand oder auf einer
// Bank – es liegt flach im Modell, deshalb um 90° gekippt. Ergebnis: die
// Gruppe, die sich beim Arbeiten um z dreht (parts.spin).
function gear(lib, parent, { x, y, z, scale, variant }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const cog = put(lib, g, FK, 'cog-a', { scale, variant });
  cog.rotation.x = Math.PI / 2;
  cog.position.z = 0.04 * scale; // die Scheibe liegt im Modell nicht mittig
  parent.add(g);
  return g;
}

// v0.43.0: ein Wagenrad (steht im Modell seitlich versetzt) als Gruppe, die
// sich um ihre Mitte dreht; das Rad zeigt nach Süden (zur Kamera)
function spinningWheel(lib, parent, { x, y, z, scale, color }) {
  const holder = new THREE.Group();
  holder.position.set(x, y, z);
  holder.rotation.y = Math.PI / 2;
  const spinner = new THREE.Group();
  const w = put(lib, spinner, FT, 'wheel', { x: -0.32 * scale, y: -0.24 * scale, scale, color });
  w.position.x = -0.32 * scale;
  holder.add(spinner);
  parent.add(holder);
  return spinner;
}

// v0.43.0: ein Banner, das oben aufgehängt ist und beim Arbeiten leicht
// schwingt (parts.sway). Es hängt an der Außenseite einer Wand nach side.
function hangingBanner(lib, parent, { x, z, side, top = 1, color }) {
  const pivot = new THREE.Group();
  pivot.position.set(x, top, z);
  pivot.rotation.y = FACE[side];
  const inner = new THREE.Group();
  pivot.add(inner);
  const b = put(lib, inner, FT, 'banner-green', { color });
  b.position.set(-0.36, -1, 0); // Stoff liegt im Modell bei x 0,38–0,43, oben bei y 1
  parent.add(pivot);
  return inner;
}

// Kleine Steine (Erz, Blöcke) als einfache Formen
function stones(g, color, list, size = 0.09) {
  for (const [x, y, z, s = 1] of list) {
    const m = plain(new THREE.DodecahedronGeometry(size), color, { x, y, z });
    m.scale.setScalar(s);
    m.rotation.set(x * 7, z * 5, x * 3);
    g.add(m);
  }
}

function medievalBuilding(lib, building) {
  const g = new THREE.Group();
  const parts = {};
  const color = BUILDINGS[building.type].color;
  const opts = { color };

  switch (building.type) {
    case 'holzfaeller': {
      // kleines Holzhaus hinten rechts am Band, links ein Holzstapel und Baumstümpfe
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood-window-shutters'],
          E: ['wall-wood-window-shutters', 'wall-wood'],
          S: ['wall-wood-door', 'wall-wood-window-shutters'],
        },
      });
      h.scale.setScalar(0.72);
      h.position.set(0.26, 0, -0.26);
      g.add(h);
      for (const [x, y, z] of [[-0.25, 0.11, 0.8], [-0.25, 0.11, 0.6], [-0.25, 0.3, 0.7]]) {
        put(lib, g, CK, 'tree-log', { x, y, z, rot: Math.PI / 2, scale: 0.85, ...opts });
      }
      put(lib, g, CK, 'tree-trunk', { x: -0.75, z: -0.55, scale: 0.9, ...opts });
      put(lib, g, CK, 'tree-trunk', { x: -0.7, z: 0.0, rot: 1.2, scale: 0.7, ...opts });
      put(lib, g, CK, 'tree-trunk', { x: 0.62, z: 0.75, rot: 2.1, scale: 0.6, ...opts });
      break;
    }
    case 'saegewerk': {
      // Holzhaus mit hohem Dach, davor ein Wasserrad im Bach (dreht sich beim Sägen)
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood'],
          E: ['wall-wood-window-glass', 'wall-wood'],
          S: ['wall-wood-door', 'wall-wood-window-glass'],
        },
        roof: 'roof-high-gable',
        roofHeight: 0.9,
      });
      h.scale.setScalar(0.78);
      h.position.set(0, 0, -0.2);
      g.add(h);
      const water = simpleMesh(new THREE.BoxGeometry(2, 0.04, 0.42), mat('#4f8fb3', { roughness: 0.25 }), {
        z: 0.79,
        y: 0.02,
        shadow: false,
      });
      g.add(water);
      const wheel = put(lib, g, FT, 'watermill', { x: 0.35, y: 0.47, z: 0.78, rot: Math.PI / 2, scale: 0.52, ...opts });
      parts.wheel = wheel;
      parts.wheelAxis = 'x'; // nach dem Drehen um 90° liegt die Achse des Rads in z – es dreht um seine eigene x-Achse
      put(lib, g, FT, 'planks', { x: -0.6, y: 0.04, z: 0.78, scale: 0.42, ...opts });
      put(lib, g, FT, 'planks', { x: -0.6, y: 0.07, z: 0.78, rot: 0.2, scale: 0.42, ...opts });
      break;
    }
    case 'kohlenmeiler': {
      // Steinhaus mit großem Schornstein und glühender Ofenluke
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall'],
          E: ['wall', 'wall-window-stone'],
          S: ['wall-window-stone', 'wall'],
        },
      });
      h.scale.setScalar(0.85);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 1, color }).multiplyScalar(0.85);
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.34, 0.26, 0.04), glowMat, { x: 0.42, y: 0.22, z: 0.87, shadow: false }));
      parts.glow = [glowMat];
      break;
    }
    case 'schmiede': {
      // Steinhaus mit Vordach über der Tür, Schornstein, Esse und Amboss
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall-window-shutters', 'wall'],
          E: ['wall', 'wall-window-shutters'],
          S: ['wall-door', 'wall'],
        },
      });
      h.scale.setScalar(0.85);
      g.add(h);
      // das Vordach hängt außen an der Wand des Nachbarfelds – deshalb im Feld davor, zum Haus gedreht
      put(lib, h, FT, 'overhang', { x: -0.5, z: 1.5, rot: FACE.N, ...opts });
      put(lib, h, FT, 'overhang', { x: 0.5, z: 1.5, rot: FACE.N, ...opts });
      parts.chimneyTop = chimney(lib, h, { cx: -0.5, cz: -0.5, scale: 1, color }).multiplyScalar(0.85);
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.3, 0.2, 0.04), glowMat, { x: 0.42, y: 0.25, z: 0.87, shadow: false }));
      g.add(plain(new THREE.BoxGeometry(0.26, 0.16, 0.12), '#444a52', { x: 0.05, y: 0.08, z: 0.98 }));
      parts.glow = [glowMat];
      break;
    }
    // ---------- v0.42.0: eigene Häuser für Level 2–6 (Tobias, Chat 26) ----------
    // „Dadurch bekommt das Game nochmal mehr Aussehen und man [kann] besser
    // erkennen, welches Gebäude was gerade macht.“ Je Haus ein Teil, das sich
    // nur beim Arbeiten bewegt oder leuchtet (parts.spin, swing, glow, Rauch).
    case 'steinbruch': {
      // offene Grube mit Felsen; ein Holzkran schwenkt beim Arbeiten einen
      // Steinblock; geschnittene Blöcke am Ausgang, ein Karren mit Steinen
      g.add(plain(new THREE.BoxGeometry(1.76, 0.03, 1.76), '#a39a8b', { y: 0.015 }));
      put(lib, g, CK, 'rocks-large', { x: -0.42, z: -0.38, rot: 0.4, scale: 0.85 });
      put(lib, g, FT, 'rock-wide', { x: -0.6, z: 0.5, rot: 1.1, scale: 0.4, ...opts });
      put(lib, g, FT, 'rock-small', { x: 0.1, z: -0.72, rot: 2.0, scale: 0.32, ...opts });
      const block = '#cfc6b6';
      for (const [x, y, z] of [[0.6, 0.09, -0.66], [0.8, 0.09, -0.66], [0.7, 0.27, -0.66]]) {
        g.add(plain(new THREE.BoxGeometry(0.18, 0.18, 0.18), block, { x, y, z }));
      }
      put(lib, g, FT, 'pillar-wood', { x: 0.25, z: 0.2, scale: [1.7, 1.3, 1.7], ...opts });
      const arm = new THREE.Group();
      arm.position.set(0.25, 1.26, 0.2);
      arm.add(plain(new THREE.BoxGeometry(1.0, 0.08, 0.08), '#7a5232', { x: -0.32 }));
      arm.add(plain(new THREE.BoxGeometry(0.02, 0.5, 0.02), '#3b3127', { x: -0.74, y: -0.27 }));
      arm.add(plain(new THREE.BoxGeometry(0.22, 0.17, 0.22), block, { x: -0.74, y: -0.6 }));
      mergeStatic(arm); // der Arm schwenkt als Ganzes: ein Teil
      g.add(arm);
      parts.swing = { obj: arm, base: 0.5, amp: 0.75, speed: 1.1, t: 0 };
      put(lib, g, FT, 'cart', { x: 0.62, z: 0.62, rot: Math.PI / 2 - 0.25, scale: 0.55, ...opts });
      stones(g, block, [[0.56, 0.33, 0.6], [0.7, 0.33, 0.66], [0.63, 0.43, 0.63, 0.8]]);
      break;
    }
    case 'steinmetz': {
      // Steinhaus mit großem Rundbogen; davor eine Werkbank mit Steinplatten,
      // beim Arbeiten steigt Staub auf
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-small'],
          E: ['wall-window-small', 'wall'],
          S: ['wall-doorway-round', 'wall-window-stone'],
        },
      });
      h.scale.setScalar(0.8);
      h.position.set(0, 0, -0.2);
      g.add(h);
      put(lib, g, FT, 'stall-bench', { x: 0.38, z: 0.8, rot: Math.PI / 2, scale: 1.15, ...opts });
      const slab = '#d2c9b9';
      g.add(plain(new THREE.BoxGeometry(0.24, 0.04, 0.2), slab, { x: 0.12, y: 0.28, z: 0.8 }));
      g.add(plain(new THREE.BoxGeometry(0.24, 0.04, 0.2), slab, { x: 0.14, y: 0.32, z: 0.8 }));
      g.add(plain(new THREE.BoxGeometry(0.16, 0.16, 0.16), slab, { x: 0.62, y: 0.34, z: 0.8 }));
      put(lib, g, FT, 'rock-small', { x: -0.6, z: 0.8, rot: 0.7, scale: 0.22, ...opts });
      parts.dustSpot = new THREE.Vector3(0.45, 0.42, 0.8);
      break;
    }
    case 'schmelzhuette': {
      // runder Steinturm (Castle Kit) mit Schornstein; unten glüht die
      // Öffnung, oben raucht es beim Arbeiten; davor Erz und fertige Barren
      const tx = -0.15;
      const tz = -0.1;
      const s = 1.05;
      put(lib, g, CK, 'tower-base', { x: tx, z: tz, scale: s, variant: 'tor' });
      put(lib, g, CK, 'tower-top', { x: tx, y: 1.31 * s, z: tz, scale: s, variant: 'tor' });
      const top = new THREE.Group();
      top.position.set(tx, 1.31 * s, tz);
      g.add(top);
      parts.chimneyTop = chimney(lib, top, { cx: -0.14, cz: 0, scale: 0.42, color }).add(top.position);
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(plain(new THREE.BoxGeometry(0.34, 0.3, 0.06), '#3d3a36', { x: tx, y: 0.2, z: tz + 0.5 }));
      g.add(simpleMesh(new THREE.BoxGeometry(0.24, 0.2, 0.06), glowMat, { x: tx, y: 0.18, z: tz + 0.52, shadow: false }));
      parts.glow = [glowMat];
      stones(g, '#5f5a66', [[-0.68, 0.07, 0.72], [-0.54, 0.07, 0.8], [-0.62, 0.17, 0.76, 0.8], [-0.42, 0.06, 0.7, 0.7]]);
      for (const [x, y, z] of [[0.62, 0.05, -0.66], [0.62, 0.05, -0.5], [0.62, 0.13, -0.58]]) {
        g.add(plain(new THREE.BoxGeometry(0.34, 0.08, 0.12), '#a3acb7', { x, y, z }));
      }
      break;
    }
    case 'zimmerei': {
      // Holzschuppen mit breitem Tor; davor Bretterstapel und eine Säge,
      // deren Blatt sich beim Arbeiten dreht
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood'],
          E: ['wall-wood-window-glass', 'wall-wood'],
          S: ['wall-wood-doorway-square-wide', 'wall-wood-window-shutters'],
        },
      });
      h.scale.setScalar(0.78);
      h.position.set(0, 0, -0.22);
      g.add(h);
      put(lib, g, FT, 'planks', { x: -0.55, y: 0.0, z: 0.76, scale: 0.45, ...opts });
      put(lib, g, FT, 'planks-half', { x: -0.62, y: 0.03, z: 0.76, rot: 0.12, scale: 0.45, ...opts });
      put(lib, g, FT, 'planks', { x: -0.55, y: 0.06, z: 0.76, rot: -0.08, scale: 0.45, ...opts });
      g.add(plain(new THREE.BoxGeometry(0.5, 0.22, 0.22), '#7a5232', { x: 0.45, y: 0.11, z: 0.8 }));
      parts.spin = [{ obj: gear(lib, g, { x: 0.45, y: 0.3, z: 0.8, scale: 0.34, variant: 'stahl' }), axis: 'z', speed: 7 }];
      break;
    }
    case 'feinschmiede': {
      // kleines Steinhaus mit Spitzdach und runden Fenstern; an der Front ein
      // Messing-Zahnrad, das sich beim Arbeiten dreht
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-round'],
          E: ['wall-window-round', 'wall'],
          S: ['wall-door', 'wall'],
        },
        roof: 'roof-point',
        roofHeight: 2.3,
      });
      h.scale.setScalar(0.76);
      g.add(h);
      parts.spin = [{ obj: gear(lib, g, { x: 0.38, y: 0.5, z: 0.8, scale: 0.44, variant: 'messing' }), axis: 'z', speed: 1.3 }];
      break;
    }
    case 'schlosserei': {
      // Steinhaus mit breitem Tor, darin glüht beim Arbeiten die Esse, oben
      // raucht der Schornstein; davor ein Eisengitter (Gitter und Schlösser)
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall-window-small', 'wall'],
          E: ['wall', 'wall-window-small'],
          S: ['wall-doorway-square-wide', 'wall-window-small'],
        },
      });
      h.scale.setScalar(0.85);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 1, color }).multiplyScalar(0.85);
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      // die Esse steht gleich hinter dem Tor, damit man die Glut sieht
      g.add(plain(new THREE.BoxGeometry(0.36, 0.26, 0.26), '#57534d', { x: -0.42, y: 0.13, z: 0.6 }));
      g.add(simpleMesh(new THREE.BoxGeometry(0.28, 0.04, 0.2), glowMat, { x: -0.42, y: 0.27, z: 0.6, shadow: false }));
      parts.glow = [glowMat];
      put(lib, g, CK, 'metal-gate', { x: 0.5, z: 0.92, rot: Math.PI / 2, scale: 0.85, variant: 'eisen' });
      break;
    }
    // ---------- v0.43.0: eigene Häuser für Level 7–12 (Tobias: „Mach gerne weiter“) ----------
    case 'flachsbreche': {
      // Erntebank: Marktstand mit Stoffdach, daneben ein Karren mit Pflanzen
      // und ein Rad in einem Holzgestell, das sich beim Arbeiten dreht; Büsche hinten
      put(lib, g, FT, 'stall-green', { x: -0.28, z: -0.2, scale: 1.3, ...opts });
      stones(g, '#4f7f3a', [[-0.85, 0.12, -0.75, 1.3], [-0.85, 0.1, 0.1], [-0.82, 0.12, 0.75, 1.2], [-0.4, 0.1, 0.82]], 0.12);
      for (const x of [0.5, 0.74]) g.add(plain(new THREE.BoxGeometry(0.05, 0.36, 0.05), '#7a5232', { x, y: 0.18, z: -0.05 }));
      put(lib, g, FT, 'cart', { x: 0.55, z: 0.58, rot: Math.PI / 2 + 0.2, scale: 0.55, ...opts });
      stones(g, '#7aa64a', [[0.48, 0.34, 0.56, 1.1], [0.62, 0.34, 0.62], [0.55, 0.44, 0.58, 0.9]], 0.1);
      stones(g, '#e2b53c', [[0.52, 0.5, 0.6, 0.5], [0.64, 0.45, 0.55, 0.45]], 0.1);
      parts.spin = [{ obj: spinningWheel(lib, g, { x: 0.62, y: 0.3, z: -0.05, scale: 1.1, color }), axis: 'x', speed: 2.4 }];
      break;
    }
    case 'webstube': {
      // Holzhaus mit Balkon; Stoffbahnen in Reiterfarbe hängen an der Front
      // und schwingen beim Arbeiten (Weben)
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood-window-shutters'],
          E: ['wall-wood-window-shutters', 'wall-wood'],
          S: ['wall-wood-door', 'balcony-wall-fence'],
        },
      });
      h.scale.setScalar(0.8);
      h.position.set(0, 0, -0.15);
      g.add(h);
      const wallZ = -0.15 + 0.8 * 1.02;
      parts.sway = [
        { obj: hangingBanner(lib, g, { x: 0.25, z: wallZ, side: 'S', top: 0.78, color }), axis: 'x', amp: 0.16, speed: 2.2, t: 0 },
        { obj: hangingBanner(lib, g, { x: 0.62, z: wallZ, side: 'S', top: 0.78, color }), axis: 'x', amp: 0.16, speed: 2.2, t: 1.3 },
      ];
      put(lib, g, FT, 'planks', { x: -0.62, z: 0.82, scale: 0.36, ...opts });
      break;
    }
    case 'kraeuterstube': {
      // Holzhaus mit hohem Dach in Reiterfarbe und Schornstein (Kräuter werden
      // gekocht, beim Arbeiten raucht es); davor ein kleiner Kräutergarten und eine Laterne
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood-window-shutters'],
          E: ['wall-wood-window-shutters', 'wall-wood'],
          S: ['wall-wood-door', 'wall-wood-window-glass'],
        },
        roof: 'roof-high-gable',
        roofHeight: 0.9,
      });
      h.scale.setScalar(0.74);
      h.position.set(0, 0, -0.26);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 1, color }).multiplyScalar(0.74).add(h.position);
      g.add(plain(new THREE.BoxGeometry(1.0, 0.06, 0.34), '#5b3f27', { x: 0.3, y: 0.03, z: 0.78 }));
      stones(g, '#4f8a3c', [[-0.1, 0.1, 0.78], [0.12, 0.1, 0.74], [0.34, 0.1, 0.8], [0.56, 0.1, 0.76], [0.74, 0.1, 0.8]], 0.08);
      stones(g, '#e8c040', [[0.02, 0.17, 0.8, 0.45], [0.46, 0.17, 0.76, 0.45], [0.66, 0.17, 0.82, 0.45]], 0.08);
      put(lib, g, FT, 'lantern', { x: -0.72, z: 0.72, scale: 0.5, ...opts });
      break;
    }
    case 'schreibstube': {
      // sechseckiger Turm mit Spitzdach und Fahne (Castle Kit); die Fenster
      // leuchten warm, solange geschrieben wird; davor ein Schreibpult und eine Laterne
      const tx = -0.12;
      const tz = -0.15;
      const s = 1.3;
      put(lib, g, CK, 'tower-hexagon-base', { x: tx, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'tower-hexagon-roof', { x: tx, y: 1.31 * s, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'flag-pennant', { x: tx, y: (1.31 + 0.8) * s, z: tz, rot: -0.6, scale: 0.8, variant: 'turm', color });
      const front = tz + 0.39 * s + 0.005;
      g.add(plain(new THREE.BoxGeometry(0.26, 0.42, 0.04), '#5a3b25', { x: tx, y: 0.21, z: front }));
      const glowMat = mat('#ffd27a', { emissive: '#ffb347', emissiveIntensity: 1.2 });
      for (const [x, y] of [[tx - 0.18, 0.95], [tx + 0.18, 0.95], [tx, 1.45]]) {
        g.add(simpleMesh(new THREE.BoxGeometry(0.11, 0.17, 0.03), glowMat, { x, y, z: front, shadow: false }));
      }
      parts.glow = [glowMat];
      g.add(plain(new THREE.BoxGeometry(0.34, 0.06, 0.24), '#7a5232', { x: 0.55, y: 0.36, z: 0.68 }));
      g.add(plain(new THREE.BoxGeometry(0.06, 0.34, 0.06), '#7a5232', { x: 0.55, y: 0.17, z: 0.68 }));
      g.add(plain(new THREE.BoxGeometry(0.2, 0.01, 0.14), '#efe6cf', { x: 0.55, y: 0.395, z: 0.68 }));
      put(lib, g, FT, 'lantern', { x: -0.62, z: 0.6, scale: 0.5, ...opts });
      break;
    }
    case 'uhrmacherei': {
      // hoher, eckiger Turm (Castle Kit) mit großem Messing-Zahnrad als „Uhr“
      // an der Front und einem kleinen daneben – beide drehen sich beim Arbeiten
      const tx = -0.1;
      const tz = -0.15;
      const s = 1.15;
      put(lib, g, CK, 'tower-square-base', { x: tx, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'tower-square-roof', { x: tx, y: 1.01 * s, z: tz, scale: s, variant: 'turm', color });
      const front = tz + 0.5 * s + 0.02;
      parts.spin = [
        { obj: gear(lib, g, { x: tx, y: 1.55, z: front, scale: 0.62, variant: 'messing' }), axis: 'z', speed: 0.5 },
        { obj: gear(lib, g, { x: tx + 0.42, y: 0.55, z: front + 0.02, scale: 0.3, variant: 'messing' }), axis: 'z', speed: -1.2 },
      ];
      g.add(plain(new THREE.BoxGeometry(0.28, 0.44, 0.04), '#5a3b25', { x: tx - 0.12, y: 0.22, z: front }));
      put(lib, g, FT, 'planks', { x: 0.62, z: 0.72, scale: 0.34, ...opts });
      break;
    }
    case 'apotheke': {
      // Steinhaus mit grünem Marktdach davor; an der Seite Glasrohre, auf dem
      // Tresen Fläschchen, die beim Arbeiten grün leuchten
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-shutters'],
          E: ['wall-window-shutters', 'wall'],
          S: ['wall-door', 'wall-window-stone'],
        },
      });
      h.scale.setScalar(0.78);
      h.position.set(-0.1, 0, -0.22);
      g.add(h);
      put(lib, g, FT, 'stall-green', { x: 0.45, z: 0.62, scale: 0.75, color: TAB_COLORS.kraeuter });
      for (const [x, z] of [[0.84, 0.1], [0.84, 0.36]]) {
        const pipe = put(lib, g, FK, 'pipe-glass-large-long', { x, y: 0.52, z, scale: [0.3, 0.2, 0.2], variant: 'glas' });
        pipe.rotation.z = Math.PI / 2;
      }
      const glowMat = mat('#7fe0a0', { emissive: '#2fd070', emissiveIntensity: 1.2 });
      const flask = new THREE.CylinderGeometry(0.035, 0.045, 0.12, 10);
      for (const [x, z] of [[0.3, 0.62], [0.42, 0.66], [0.55, 0.6]]) g.add(simpleMesh(flask, glowMat, { x, y: 0.36, z, shadow: false }));
      parts.glow = [glowMat];
      break;
    }
    case 'instrumentenbau': {
      // v0.60.0: Kaspars Instrumentenbau (Level 19) – Steinhaus mit Spitzdach in
      // der Farbe des Reiters und runden Fenstern; davor auf einem Steinsockel
      // eine Armillarsphäre aus drei Messingringen um eine blaue Himmelskugel,
      // schräg wie die Erdachse – sie dreht sich beim Arbeiten; daneben ein
      // Messtisch auf drei Beinen mit Fernrohr, dessen Linse beim Arbeiten leuchtet.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-round'],
          E: ['wall-window-round', 'wall'],
          S: ['wall-door', 'wall-window-round'],
        },
        roof: 'roof-point',
        roofHeight: 2,
      });
      h.scale.setScalar(0.72);
      h.position.set(-0.3, 0, -0.32);
      g.add(h);
      const sx = 0.52;
      const sz = 0.42;
      g.add(plain(new THREE.CylinderGeometry(0.14, 0.18, 0.3, 10), '#8f877b', { x: sx, y: 0.15, z: sz }));
      g.add(plain(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), '#b08a2e', { x: sx, y: 0.36, z: sz }));
      const tilt = new THREE.Group();
      tilt.position.set(sx, 0.62, sz);
      tilt.rotation.z = 0.4;
      const sphere = new THREE.Group();
      const ring = (c) => plain(new THREE.TorusGeometry(0.2, 0.018, 6, 24), c);
      const r2 = ring('#d8b44a');
      r2.rotation.y = Math.PI / 2;
      const r3 = ring('#b08a2e');
      r3.rotation.x = Math.PI / 2;
      sphere.add(ring('#c9a23c'), r2, r3, plain(new THREE.SphereGeometry(0.07, 10, 8), '#2b3f73'));
      sphere.add(plain(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 6), '#b08a2e'));
      tilt.add(sphere);
      g.add(tilt);
      parts.spin = [{ obj: sphere, axis: 'y', speed: 0.7 }];
      // Messtisch: drei Beine, Zeichenbrett, Fernrohr mit leuchtender Linse
      const mx = -0.62;
      const mz = 0.62;
      for (const [dx, dz] of [[0.1, 0], [-0.06, 0.08], [-0.06, -0.08]]) {
        const leg = plain(new THREE.CylinderGeometry(0.015, 0.015, 0.34, 6), '#7a5230', { x: mx + dx, y: 0.16, z: mz + dz });
        leg.rotation.set(-dz * 2.5, 0, dx * 2.5);
        g.add(leg);
      }
      g.add(plain(new THREE.BoxGeometry(0.36, 0.03, 0.26), '#efe6cf', { x: mx, y: 0.34, z: mz }));
      const scope = plain(new THREE.CylinderGeometry(0.035, 0.045, 0.3, 10), '#5b6169', { x: mx, y: 0.4, z: mz });
      scope.rotation.z = Math.PI / 2 - 0.25;
      g.add(scope);
      const glowMat = mat('#bfe6ff', { emissive: '#7fd0ff', emissiveIntensity: 1.2 });
      const lens = simpleMesh(new THREE.CylinderGeometry(0.036, 0.036, 0.01, 12), glowMat, { x: mx + 0.15, y: 0.44, z: mz, shadow: false });
      lens.rotation.z = Math.PI / 2 - 0.25;
      g.add(lens);
      parts.glow = [glowMat];
      break;
    }
    case 'kunstschreinerei': {
      // v0.63.0: Kunstschreinerei (Level 20) – Holzhaus mit Glasfenstern und
      // Satteldach in der Farbe des Bereichs „Holz“; davor eine Drechselbank,
      // deren Werkstück sich beim Arbeiten dreht, und eine fertige Standuhr mit
      // Zifferblatt, das beim Arbeiten warm leuchtet.
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood-window-glass'],
          E: ['wall-wood-window-glass', 'wall-wood'],
          S: ['wall-wood-door', 'wall-wood-window-glass'],
        },
      });
      h.scale.setScalar(0.72);
      h.position.set(-0.28, 0, -0.3);
      g.add(h);
      // Drechselbank: zwei Böcke, Bank, eingespanntes Werkstück
      const lx = 0.42;
      const lz = 0.62;
      for (const dx of [-0.2, 0.2]) g.add(plain(new THREE.BoxGeometry(0.06, 0.3, 0.2), '#6a4527', { x: lx + dx, y: 0.15, z: lz }));
      g.add(plain(new THREE.BoxGeometry(0.56, 0.05, 0.22), '#8a5a2b', { x: lx, y: 0.32, z: lz }));
      g.add(plain(new THREE.BoxGeometry(0.06, 0.12, 0.06), '#5b6169', { x: lx - 0.22, y: 0.4, z: lz }));
      g.add(plain(new THREE.BoxGeometry(0.06, 0.12, 0.06), '#5b6169', { x: lx + 0.22, y: 0.4, z: lz }));
      const work = new THREE.Group();
      work.position.set(lx, 0.44, lz);
      const piece = plain(new THREE.CylinderGeometry(0.05, 0.05, 0.38, 10), '#c8925a');
      piece.rotation.z = Math.PI / 2;
      work.add(piece);
      for (const dx of [-0.1, 0.06]) {
        const bead = plain(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 10), '#b07a45', { x: dx });
        bead.rotation.z = Math.PI / 2;
        work.add(bead);
      }
      g.add(work);
      parts.spin = [{ obj: work, axis: 'x', speed: 4 }];
      // Standuhr neben dem Haus: Gehäuse, Giebel, leuchtendes Zifferblatt
      const cx2 = 0.72;
      const cz2 = -0.12;
      g.add(plain(new THREE.BoxGeometry(0.2, 0.62, 0.14), '#7a4a26', { x: cx2, y: 0.31, z: cz2 }));
      g.add(plain(new THREE.ConeGeometry(0.16, 0.12, 4), '#7a4a26', { x: cx2, y: 0.68, z: cz2 }));
      const faceMat = mat('#f3e6c4', { emissive: '#ffd27a', emissiveIntensity: 1.2 });
      const face = simpleMesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 14), faceMat, { x: cx2, y: 0.5, z: cz2 + 0.075, shadow: false });
      face.rotation.x = Math.PI / 2;
      g.add(face);
      g.add(plain(new THREE.BoxGeometry(0.03, 0.14, 0.01), '#e0c060', { x: cx2, y: 0.26, z: cz2 + 0.075 }));
      parts.glow = [faceMat];
      put(lib, g, FT, 'planks', { x: -0.7, z: 0.68, scale: 0.34, ...opts });
      break;
    }
    case 'elixierkueche': {
      // v0.63.0: Ambrosius' Elixierküche (Level 20, Bereich „Zauberei“) – ein
      // runder Turm mit violettem Dach; davor ein Tisch mit einer Kupferschale,
      // in der ein Rührstab beim Arbeiten kreist, und drei Fläschchen (golden,
      // grün, blau), die beim Arbeiten leuchten.
      const tx = -0.42;
      const tz = -0.4;
      const s = 0.9;
      put(lib, g, CK, 'tower-hexagon-base', { x: tx, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'tower-hexagon-roof', { x: tx, y: 1.31 * s, z: tz, scale: s, variant: 'turm', color });
      g.add(plain(new THREE.BoxGeometry(0.24, 0.38, 0.04), '#5a3b25', { x: tx, y: 0.19, z: tz + 0.39 * s + 0.005 }));
      // Tisch
      const bx = 0.36;
      const bz = 0.42;
      g.add(plain(new THREE.BoxGeometry(0.8, 0.05, 0.5), '#7a5230', { x: bx, y: 0.32, z: bz }));
      for (const [dx, dz] of [[-0.34, -0.2], [0.34, -0.2], [-0.34, 0.2], [0.34, 0.2]]) {
        g.add(plain(new THREE.BoxGeometry(0.05, 0.3, 0.05), '#6a4527', { x: bx + dx, y: 0.15, z: bz + dz }));
      }
      // Kupferschale mit kreisendem Rührstab
      const sx = bx - 0.16;
      g.add(plain(new THREE.CylinderGeometry(0.16, 0.1, 0.1, 14), '#b8733a', { x: sx, y: 0.395, z: bz }));
      const brewMat = mat('#5a4a2a', { emissive: '#e0a92e', emissiveIntensity: 1.2 });
      const brew = simpleMesh(new THREE.CircleGeometry(0.14, 16), brewMat, { x: sx, y: 0.44, z: bz, shadow: false });
      brew.rotation.x = -Math.PI / 2;
      g.add(brew);
      const stir = new THREE.Group();
      stir.position.set(sx, 0.44, bz);
      const rod = plain(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), '#7a5230', { x: 0.07, y: 0.1 });
      rod.rotation.z = -0.35;
      stir.add(rod);
      g.add(stir);
      parts.spin = [{ obj: stir, axis: 'y', speed: 2 }];
      // drei Fläschchen
      const flaskMats = [
        mat('#6b5418', { emissive: '#ffd24a', emissiveIntensity: 1.2 }),
        mat('#1e4a2a', { emissive: '#2fd070', emissiveIntensity: 1.2 }),
        mat('#1a2f5a', { emissive: '#4aa3ff', emissiveIntensity: 1.2 }),
      ];
      const flask = new THREE.SphereGeometry(0.05, 10, 8);
      [[0.1, -0.1], [0.24, 0.04], [0.14, 0.14]].forEach(([dx, dz], i) => {
        g.add(simpleMesh(flask, flaskMats[i], { x: bx + dx, y: 0.4, z: bz + dz, shadow: false }));
      });
      parts.glow = [brewMat, ...flaskMats];
      break;
    }
    case 'zauberkessel': {
      // v0.55.0: Magier Ambrosius' Zauberkessel (Level 15) – hinten ein kleiner
      // sechseckiger Turm, vorn ein gemauerter Herd mit dickem Eisenkessel und
      // einem Häufchen Holzkohle. Beim Brauen glüht das Feuer im Herd, der Trank
      // im Kessel leuchtet lila und Dampf steigt auf; ohne Feuer bleibt er kalt.
      const tx = -0.45;
      const tz = -0.42;
      const s = 0.9;
      put(lib, g, CK, 'tower-hexagon-base', { x: tx, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'tower-hexagon-roof', { x: tx, y: 1.31 * s, z: tz, scale: s, variant: 'turm', color });
      put(lib, g, CK, 'flag-pennant', { x: tx, y: (1.31 + 0.8) * s, z: tz, rot: -0.6, scale: 0.6, variant: 'turm', color });
      g.add(plain(new THREE.BoxGeometry(0.24, 0.38, 0.04), '#5a3b25', { x: tx, y: 0.19, z: tz + 0.39 * s + 0.005 }));
      // Herd aus Stein mit hellerem Rand und Feuerloch vorn
      const hx = 0.3;
      const hz = 0.4;
      g.add(plain(new THREE.BoxGeometry(0.86, 0.3, 0.76), '#8f877b', { x: hx, y: 0.15, z: hz }));
      g.add(plain(new THREE.BoxGeometry(0.94, 0.05, 0.84), '#a39a8c', { x: hx, y: 0.325, z: hz }));
      // dunkle Grundfarben: ohne Feuer wirken Glut und Trank kalt, beim Brauen leuchten sie
      const fireMat = mat('#3a2a22', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.36, 0.16, 0.04), fireMat, { x: hx, y: 0.12, z: hz + 0.385, shadow: false }));
      // Kessel aus Eisen (gedrehte Form), Rand, darin der Trank
      const profile = [
        [0.02, 0],
        [0.17, 0.02],
        [0.29, 0.11],
        [0.32, 0.23],
        [0.29, 0.33],
        [0.27, 0.35],
      ].map(([r, y]) => new THREE.Vector2(r, y));
      g.add(plain(new THREE.LatheGeometry(profile, 16), '#3b3f46', { x: hx, y: 0.35, z: hz }));
      const rim = plain(new THREE.TorusGeometry(0.275, 0.028, 6, 18), '#2a2e34', { x: hx, y: 0.7, z: hz });
      rim.rotation.x = Math.PI / 2;
      g.add(rim);
      const brewMat = mat('#4a3d5c', { emissive: '#8a4cf0', emissiveIntensity: 1.2 });
      const brew = simpleMesh(new THREE.CircleGeometry(0.25, 18), brewMat, { x: hx, y: 0.66, z: hz, shadow: false });
      brew.rotation.x = -Math.PI / 2;
      g.add(brew);
      parts.glow = [fireMat, brewMat];
      parts.chimneyTop = new THREE.Vector3(hx, 0.85, hz); // Dampf über dem Kessel
      // Holzkohle neben dem Herd
      stones(g, '#2b2b2e', [
        [0.86, 0.05, 0.86],
        [0.95, 0.05, 0.72],
        [0.88, 0.1, 0.77, 0.9],
        [0.78, 0.05, 0.92, 0.8],
      ], 0.075);
      break;
    }
    case 'kraeutermuehle': {
      // v0.57.0: Müllerin Gretes Kräutermühle (Level 16) – hinten ein kleines
      // Steinhaus mit Spitzdach, vorn ein Kollergang: In einer runden Steinwanne
      // läuft ein aufrecht stehender Mahlstein an einem Holzarm im Kreis (dreht
      // sich beim Mahlen um die Hochachse), in der Wanne goldener Heilpuder,
      // daneben ein Korb mit Ringelblüten; beim Mahlen steigt Staub auf.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-small'],
          E: ['wall-window-small', 'wall'],
          S: ['wall-door', 'wall'],
        },
        roof: 'roof-point',
        roofHeight: 2,
      });
      h.scale.setScalar(0.7);
      h.position.set(-0.3, 0, -0.32);
      g.add(h);
      // Steinwanne mit Rand, darin der Heilpuder
      const mx = 0.34;
      const mz = 0.5;
      g.add(plain(new THREE.CylinderGeometry(0.42, 0.45, 0.14, 18), '#8f877b', { x: mx, y: 0.07, z: mz }));
      g.add(plain(new THREE.CylinderGeometry(0.36, 0.36, 0.02, 18), '#e0a800', { x: mx, y: 0.145, z: mz }));
      // Der Kollergang: Achse in der Mitte, Holzarm, aufrechter Mahlstein
      const runner = new THREE.Group();
      runner.position.set(mx, 0.15, mz);
      runner.add(plain(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 8), '#7a5230', { y: 0.21 }));
      runner.add(plain(new THREE.BoxGeometry(0.5, 0.05, 0.05), '#7a5230', { x: 0.1, y: 0.2 }));
      const stone = plain(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 16), '#b5ada0', { x: 0.2, y: 0.15 });
      stone.rotation.x = Math.PI / 2;
      runner.add(stone);
      g.add(runner);
      parts.spin = [{ obj: runner, axis: 'y', speed: 1.1 }];
      parts.dustSpot = new THREE.Vector3(mx, 0.3, mz);
      // Korb mit Ringelblüten neben der Wanne
      g.add(plain(new THREE.CylinderGeometry(0.13, 0.1, 0.14, 10), '#a0703c', { x: 0.82, y: 0.07, z: -0.05 }));
      stones(g, '#f59f00', [
        [0.78, 0.16, -0.08],
        [0.86, 0.16, -0.02],
        [0.82, 0.18, -0.1, 0.9],
        [0.88, 0.15, -0.1, 0.8],
      ], 0.05);
      break;
    }
    case 'lehmgrube': {
      // v0.68.0: Lehmgrube (Level 21) – offene Grube mit nassem, rotbraunem
      // Lehm wie der Steinbruch (nasser Lehm staubt nicht); darüber ein kleines Dach in der Farbe des
      // Bereichs „Stein“ auf zwei Pfosten mit einer Seilwinde, deren Walze sich
      // beim Arbeiten dreht; ein Eimer am Seil, Tonklumpen am Ausgang, ein
      // Karren voller Lehm und ein Spaten.
      g.add(plain(new THREE.BoxGeometry(1.76, 0.03, 1.76), '#8a5a3c', { y: 0.015 }));
      const px = -0.22;
      const pz = 0.18;
      g.add(plain(new THREE.BoxGeometry(1.1, 0.012, 0.86), '#5e3824', { x: px, y: 0.034, z: pz }));
      g.add(plain(new THREE.BoxGeometry(0.34, 0.008, 0.22), '#5f8fa8', { x: px - 0.28, y: 0.044, z: pz + 0.24 }));
      stones(g, '#9c5a3c', [[px + 0.22, 0.06, pz + 0.22], [px + 0.34, 0.06, pz + 0.1, 0.8], [px - 0.34, 0.06, pz - 0.2, 0.9]], 0.12);
      // Pfosten, Dach und Seilwinde
      for (const dx of [-0.48, 0.48]) put(lib, g, FT, 'pillar-wood', { x: px + dx, z: pz, scale: [1, 0.78, 1], ...opts });
      put(lib, g, FT, 'roof-gable', { x: px, y: 0.78, z: pz, scale: [1.2, 0.45, 0.62], ...opts });
      const winch = new THREE.Group();
      winch.position.set(px, 0.56, pz);
      const roller = plain(new THREE.CylinderGeometry(0.06, 0.06, 0.86, 10), '#7a5232');
      roller.rotation.z = Math.PI / 2;
      winch.add(roller);
      winch.add(plain(new THREE.BoxGeometry(0.16, 0.03, 0.03), '#5b6169', { x: 0.44, y: 0.06 }));
      g.add(winch);
      parts.spin = [{ obj: winch, axis: 'x', speed: 2.2 }];
      g.add(plain(new THREE.BoxGeometry(0.015, 0.36, 0.015), '#3b3127', { x: px, y: 0.36, z: pz }));
      g.add(plain(new THREE.CylinderGeometry(0.08, 0.065, 0.12, 10), '#6a4527', { x: px, y: 0.16, z: pz }));
      // Tonklumpen am Ausgang (Ost, vordere Reihe)
      stones(g, '#a8613f', [[0.62, 0.07, -0.66], [0.8, 0.07, -0.62], [0.7, 0.07, -0.48, 0.9], [0.7, 0.17, -0.6, 0.85]], 0.09);
      // Karren mit Lehm und ein Spaten
      put(lib, g, FT, 'cart', { x: 0.64, z: 0.62, rot: Math.PI / 2 - 0.25, scale: 0.55, ...opts });
      stones(g, '#9c5a3c', [[0.58, 0.33, 0.6], [0.7, 0.33, 0.66], [0.64, 0.42, 0.62, 0.8]]);
      const spade = new THREE.Group();
      spade.position.set(0.86, 0, 0.06);
      spade.rotation.z = 0.25;
      spade.add(plain(new THREE.BoxGeometry(0.03, 0.5, 0.03), '#7a5232', { y: 0.33 }));
      spade.add(plain(new THREE.BoxGeometry(0.12, 0.14, 0.02), '#8e98a6', { y: 0.07 }));
      g.add(spade);
      break;
    }
    case 'toepferei': {
      // v0.68.0: Töpferin Friedas Töpferei (Level 21) – ein kleines Steinhaus
      // mit Dach in der Farbe des Bereichs „Stein“ und Schornstein (der
      // Brennofen raucht beim Arbeiten); davor die Drehscheibe, die sich beim
      // Arbeiten mit einem Topf darauf dreht, ein Regal mit fertigen Töpfen und
      // ein gemauerter Brennofen, dessen Luke glüht.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-small'],
          E: ['wall-window-small', 'wall'],
          S: ['wall-door', 'wall-window-small'],
        },
      });
      h.scale.setScalar(0.7);
      h.position.set(-0.3, 0, -0.32);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 0.9, color })
        .multiplyScalar(0.7)
        .add(h.position);
      // Drehscheibe: Hocker mit Spindel, darauf Scheibe und Topf (drehen sich)
      const wx = 0.38;
      const wz = 0.5;
      g.add(plain(new THREE.CylinderGeometry(0.2, 0.24, 0.22, 12), '#6a4527', { x: wx, y: 0.11, z: wz }));
      const wheel = new THREE.Group();
      wheel.position.set(wx, 0.22, wz);
      wheel.add(plain(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 16), '#8a8378', { y: 0.02 }));
      wheel.add(plain(new THREE.CylinderGeometry(0.09, 0.06, 0.14, 12), '#c0703f', { y: 0.11 }));
      wheel.add(plain(new THREE.CylinderGeometry(0.075, 0.09, 0.03, 12), '#a85d32', { x: 0.0, y: 0.19 }));
      g.add(wheel);
      parts.spin = [{ obj: wheel, axis: 'y', speed: 4 }];
      // Regal mit fertigen Töpfen und Kacheln
      put(lib, g, FT, 'stall-bench', { x: -0.42, z: 0.78, rot: Math.PI / 2, scale: 1.0, ...opts });
      for (const dx of [-0.66, -0.46, -0.26]) {
        g.add(plain(new THREE.CylinderGeometry(0.06, 0.045, 0.11, 10), '#c0703f', { x: dx, y: 0.31, z: 0.78 }));
      }
      g.add(plain(new THREE.BoxGeometry(0.16, 0.03, 0.16), '#2f7f8c', { x: -0.12, y: 0.27, z: 0.78 }));
      // Brennofen: gemauerte Kuppel mit glühender Luke
      const kx = 0.7;
      const kz = -0.2;
      const dome = plain(new THREE.SphereGeometry(0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#b4492f', { x: kx, y: 0.02, z: kz });
      g.add(dome);
      g.add(plain(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 12), '#8d8a82', { x: kx, y: 0.02, z: kz }));
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.12, 0.1, 0.04), glowMat, { x: kx, y: 0.09, z: kz + 0.24, shadow: false }));
      parts.glow = [glowMat];
      // Lehmklumpen neben der Drehscheibe
      stones(g, '#a8613f', [[0.12, 0.06, 0.72], [0.02, 0.06, 0.62, 0.8]], 0.08);
      break;
    }
    case 'schleiferei': {
      // v0.70.0: Schleiferei (Level 22) – ein Steinhaus mit Dach in der Farbe
      // des Bereichs „Eisen“ und Schornstein (die Esse raucht beim Arbeiten);
      // vorn ein Bach mit Wasserrad wie beim Sägewerk, eine Welle treibt den
      // großen Schleifstein in seinem Holzgestell über einem Wassertrog. Beim
      // Arbeiten drehen sich Rad und Stein, an der Klinge vor dem Stein
      // sprühen Funken. Daneben eine Bank mit fertigen Messern, am Eingang
      // Stahlbarren.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-small'],
          E: ['wall-window-small', 'wall'],
          S: ['wall-door', 'wall-window-stone'],
        },
      });
      h.scale.setScalar(0.7);
      h.position.set(-0.3, 0, -0.36);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 0.9, color })
        .multiplyScalar(0.7)
        .add(h.position);
      // Bach und Wasserrad
      g.add(simpleMesh(new THREE.BoxGeometry(2, 0.04, 0.34), mat('#4f8fb3', { roughness: 0.25 }), { z: 0.82, y: 0.02, shadow: false }));
      const wheel = put(lib, g, FT, 'watermill', { x: -0.42, y: 0.42, z: 0.8, rot: Math.PI / 2, scale: 0.44, ...opts });
      parts.wheel = wheel;
      parts.wheelAxis = 'x';
      // Schleifstein im Gestell über dem Trog, die Welle läuft zum Rad
      const sx = 0.46;
      const sz = 0.46;
      g.add(plain(new THREE.BoxGeometry(0.5, 0.12, 0.32), '#6a4527', { x: sx, y: 0.06, z: sz }));
      g.add(plain(new THREE.BoxGeometry(0.44, 0.01, 0.26), '#4f8fb3', { x: sx, y: 0.125, z: sz }));
      for (const dx of [-0.17, 0.17]) g.add(plain(new THREE.BoxGeometry(0.05, 0.46, 0.06), '#7a5232', { x: sx + dx, y: 0.23, z: sz }));
      const shaft = plain(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 8), '#5b6169', { x: sx - 0.36, y: 0.42, z: sz });
      shaft.rotation.z = Math.PI / 2;
      g.add(shaft);
      const stone = new THREE.Group();
      stone.position.set(sx, 0.42, sz);
      const disc = plain(new THREE.CylinderGeometry(0.27, 0.27, 0.12, 18), '#b9ab8c');
      disc.rotation.z = Math.PI / 2;
      stone.add(disc);
      for (const dx of [-0.062, 0.062]) {
        const hub = plain(new THREE.CylinderGeometry(0.07, 0.07, 0.01, 10), '#5b6169', { x: dx });
        hub.rotation.z = Math.PI / 2;
        stone.add(hub);
      }
      stone.add(plain(new THREE.BoxGeometry(0.03, 0.03, 0.1), '#8e7f63', { y: 0.25 }));
      g.add(stone);
      parts.spin = [{ obj: stone, axis: 'x', speed: 5 }];
      // die Klinge am Stein und die Funken (leuchten nur beim Arbeiten)
      g.add(plain(new THREE.BoxGeometry(0.05, 0.012, 0.18), '#d3dce6', { x: sx, y: 0.47, z: sz + 0.34 }));
      const sparkMat = mat('#6b5a4a', { emissive: '#ffb347', emissiveIntensity: 1.2 });
      for (const [dx, dy, dz] of [[0.04, 0.06, 0.3], [-0.05, 0.09, 0.34], [0.08, 0.12, 0.38], [-0.02, 0.15, 0.42], [0.05, 0.03, 0.4]]) {
        g.add(simpleMesh(new THREE.SphereGeometry(0.018, 6, 4), sparkMat, { x: sx + dx, y: 0.42 + dy, z: sz + dz, shadow: false }));
      }
      parts.glow = [sparkMat];
      // Bank mit fertigen Messern an der Ostseite
      put(lib, g, FT, 'stall-bench', { x: 0.74, z: -0.36, scale: 0.9, ...opts });
      for (const dz of [-0.56, -0.36, -0.16]) {
        g.add(plain(new THREE.BoxGeometry(0.03, 0.012, 0.14), '#d3dce6', { x: 0.74, y: 0.3, z: dz - 0.04 }));
        g.add(plain(new THREE.BoxGeometry(0.04, 0.03, 0.08), '#8a5a2b', { x: 0.74, y: 0.31, z: dz + 0.07 }));
      }
      // Stahlbarren am Eingang
      for (const [x, y, z] of [[-0.74, 0.05, 0.28], [-0.74, 0.05, 0.42], [-0.74, 0.13, 0.35]]) {
        g.add(plain(new THREE.BoxGeometry(0.3, 0.08, 0.12), '#bcc9d8', { x, y, z }));
      }
      break;
    }
    case 'badestube': {
      // v0.73.0: Agnes' Badestube (Level 23) – ein Steinhaus mit Dach in der
      // Farbe des Bereichs „Erde“ und Schornstein (hier wird Wasser geheizt,
      // beim Arbeiten raucht es). Davor ein großer Holzzuber mit Eisenreifen,
      // aus dem beim Arbeiten Dampf steigt, ein Kupferkessel über dem Feuer,
      // das dann glüht, und eine Leine mit Tüchern, die im Wind schwingen.
      // Über der Tür eine Messingschüssel – das alte Zeichen der Bader.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-shutters'],
          E: ['wall-window-shutters', 'wall'],
          S: ['wall-door', 'wall-window-stone'],
        },
      });
      h.scale.setScalar(0.72);
      h.position.set(-0.34, 0, -0.34);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 0.9, color })
        .multiplyScalar(0.72)
        .add(h.position);
      // Messingschüssel über der Tür, an einem kleinen Arm
      const front = -0.34 + 0.72 + 0.03;
      g.add(plain(new THREE.BoxGeometry(0.03, 0.03, 0.12), '#5b6169', { x: -0.7, y: 0.66, z: front + 0.03 }));
      const basin = plain(new THREE.CylinderGeometry(0.11, 0.08, 0.03, 14), '#c9a23c', { x: -0.7, y: 0.6, z: front + 0.1 });
      basin.rotation.x = Math.PI / 2;
      g.add(basin);
      // Holzzuber mit zwei Eisenreifen, darin warmes Wasser
      const tx = 0.56;
      const tz = 0.56;
      g.add(plain(new THREE.CylinderGeometry(0.28, 0.25, 0.3, 16), '#8a5a2b', { x: tx, y: 0.15, z: tz }));
      for (const y of [0.07, 0.23]) g.add(plain(new THREE.CylinderGeometry(0.29, 0.29, 0.03, 16), '#4b4f55', { x: tx, y, z: tz }));
      // das Wasser liegt knapp über dem Holz, sonst verdeckt es der volle Zuber
      g.add(simpleMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.012, 16), mat('#7fc3d6', { roughness: 0.2 }), { x: tx, y: 0.306, z: tz, shadow: false }));
      parts.dustSpot = new THREE.Vector3(tx, 0.36, tz);
      // Kupferkessel auf drei Beinen über dem Feuer
      const kx = -0.56;
      const kz = 0.7;
      for (const a of [0, 2.1, 4.2]) {
        const leg = plain(new THREE.BoxGeometry(0.03, 0.34, 0.03), '#3f3a36', { x: kx + Math.cos(a) * 0.14, y: 0.17, z: kz + Math.sin(a) * 0.14 });
        leg.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25);
        g.add(leg);
      }
      g.add(plain(new THREE.CylinderGeometry(0.13, 0.09, 0.14, 12), '#b87333', { x: kx, y: 0.24, z: kz }));
      g.add(plain(new THREE.CylinderGeometry(0.135, 0.135, 0.02, 12), '#d08a4a', { x: kx, y: 0.31, z: kz }));
      const fireMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.ConeGeometry(0.07, 0.12, 7), fireMat, { x: kx, y: 0.08, z: kz, shadow: false }));
      stones(g, '#5a4a3e', [[kx - 0.1, 0.03, kz + 0.06, 0.6], [kx + 0.1, 0.03, kz + 0.04, 0.6], [kx, 0.03, kz - 0.1, 0.6]], 0.07);
      parts.glow = [fireMat];
      // Leine mit Tüchern an der Ostseite – die Tücher schwingen beim Arbeiten
      const lx = 0.82;
      for (const z of [-0.7, -0.12]) g.add(plain(new THREE.BoxGeometry(0.04, 0.56, 0.04), '#7a5232', { x: lx, y: 0.28, z }));
      g.add(plain(new THREE.BoxGeometry(0.015, 0.015, 0.6), '#d9cba6', { x: lx, y: 0.54, z: -0.41 }));
      parts.sway = [-0.58, -0.41, -0.24].map((z, i) => {
        const cloth = new THREE.Group();
        cloth.position.set(lx, 0.54, z);
        cloth.add(plain(new THREE.BoxGeometry(0.012, 0.22, 0.13), i === 1 ? '#cfe3c8' : '#f4f1e8', { y: -0.11 }));
        g.add(cloth);
        return { obj: cloth, axis: 'z', amp: 0.18, speed: 1.8, t: i * 0.9 };
      });
      break;
    }
    case 'drahtzieherei': {
      // v0.76.0: Konrads Drahtzieherei (Level 24) – ein Steinhaus mit hohem Dach
      // in der Farbe des Bereichs „Eisen“, rundem Tor und Schornstein (der
      // Glühofen raucht beim Arbeiten). Davor die Ziehbank: Der Draht läuft
      // durch das Zieheisen auf eine Trommel, die sich beim Arbeiten dreht; im
      // Glühofen daneben glüht es. An der Ostseite ein Gestell, an dem fertige
      // Ketten hängen und beim Arbeiten schwingen.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-small'],
          E: ['wall-window-small', 'wall'],
          S: ['wall-doorway-round', 'wall-window-small'],
        },
        roof: 'roof-high-gable',
      });
      h.scale.setScalar(0.7);
      h.position.set(-0.34, 0, -0.36);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: 0.5, cz: -0.5, scale: 0.9, color })
        .multiplyScalar(0.7)
        .add(h.position);
      // Ziehbank: lange Holzbank auf zwei Böcken
      const bz = 0.56;
      g.add(plain(new THREE.BoxGeometry(1.0, 0.06, 0.2), '#6a4527', { x: 0.12, y: 0.3, z: bz }));
      for (const dx of [-0.3, 0.52]) g.add(plain(new THREE.BoxGeometry(0.06, 0.28, 0.18), '#7a5232', { x: dx, y: 0.14, z: bz }));
      // Zieheisen (links) mit einer Drahtrolle davor
      g.add(plain(new THREE.BoxGeometry(0.06, 0.2, 0.16), '#4b4f55', { x: -0.22, y: 0.43, z: bz }));
      for (const y of [0.34, 0.36]) {
        const coil = plain(new THREE.TorusGeometry(0.08, 0.015, 5, 14), '#b3c0cf', { x: -0.4, y, z: bz });
        coil.rotation.x = Math.PI / 2;
        g.add(coil);
      }
      // der Draht und die Trommel (rechts), die ihn aufwickelt
      g.add(plain(new THREE.BoxGeometry(0.66, 0.012, 0.012), '#d3dce6', { x: 0.14, y: 0.44, z: bz }));
      const drum = new THREE.Group();
      drum.position.set(0.5, 0.44, bz);
      const roll = plain(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 12), '#b3c0cf');
      roll.rotation.x = Math.PI / 2;
      drum.add(roll);
      for (const dz of [-0.09, 0.09]) {
        const flange = plain(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 12), '#6a4527', { z: dz });
        flange.rotation.x = Math.PI / 2;
        drum.add(flange);
      }
      drum.add(plain(new THREE.BoxGeometry(0.03, 0.2, 0.03), '#5b6169', { y: 0.1, z: 0.12 }));
      g.add(drum);
      parts.spin = [{ obj: drum, axis: 'z', speed: -3 }];
      // Glühofen: kleiner gemauerter Kasten mit glühender Öffnung
      const ox = -0.72;
      const oz = 0.12;
      g.add(plain(new THREE.BoxGeometry(0.26, 0.26, 0.26), '#6f6a63', { x: ox, y: 0.13, z: oz }));
      const glowMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.2 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.12, 0.08, 0.02), glowMat, { x: ox, y: 0.12, z: oz + 0.135, shadow: false }));
      parts.glow = [glowMat];
      // Gestell mit hängenden Ketten an der Ostseite
      const rx = 0.78;
      for (const z of [-0.74, -0.06]) g.add(plain(new THREE.BoxGeometry(0.05, 0.62, 0.05), '#7a5232', { x: rx, y: 0.31, z }));
      g.add(plain(new THREE.BoxGeometry(0.05, 0.05, 0.74), '#7a5232', { x: rx, y: 0.62, z: -0.4 }));
      const link = new THREE.TorusGeometry(0.03, 0.009, 4, 8);
      parts.sway = [-0.6, -0.4, -0.2].map((z, i) => {
        const chainGroup = new THREE.Group();
        chainGroup.position.set(rx, 0.6, z);
        const count = 5 + (i % 2);
        for (let k = 0; k < count; k++) {
          const l = plain(link, k % 2 ? '#b3bdca' : '#9fa9b7', { y: -0.04 - k * 0.05 });
          if (k % 2) l.rotation.y = Math.PI / 2;
          chainGroup.add(l);
        }
        g.add(chainGroup);
        return { obj: chainGroup, axis: 'z', amp: 0.12, speed: 2.4, t: i * 0.7 };
      });
      break;
    }
    case 'meisterwerkstatt': {
      // v0.76.0: Kaspars Meisterwerkstatt (Level 24) – ein feines Steinhaus mit
      // hohem Dach in der Farbe des Bereichs „Werkstatt“ und runden Fenstern.
      // Über der Tür hängt als Ladenschild eine große Taschenuhr, die beim
      // Arbeiten leicht schwingt. Davor eine Werkbank mit einem Messing-
      // Zahnrad, das sich beim Arbeiten dreht, und einer Lampe, die dann
      // leuchtet; daneben eine Kiste mit fertigen Uhren.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall', 'wall-window-shutters'],
          E: ['wall-window-round', 'wall'],
          S: ['wall-door', 'wall-window-round'],
        },
        roof: 'roof-high-gable',
      });
      h.scale.setScalar(0.74);
      h.position.set(-0.3, 0, -0.32);
      g.add(h);
      // Ladenschild: Arm aus Eisen, daran die Taschenuhr an einer kurzen Kette
      const front = -0.32 + 0.74 + 0.03;
      g.add(plain(new THREE.BoxGeometry(0.03, 0.03, 0.26), '#3f3a36', { x: -0.66, y: 0.8, z: front + 0.1 }));
      const sign = new THREE.Group();
      sign.position.set(-0.66, 0.79, front + 0.2);
      sign.add(plain(new THREE.BoxGeometry(0.012, 0.08, 0.012), '#9fa9b7', { y: -0.04 }));
      const caseMesh = plain(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 18), '#c9a23c', { y: -0.24 });
      caseMesh.rotation.x = Math.PI / 2;
      sign.add(caseMesh);
      const face = plain(new THREE.CylinderGeometry(0.12, 0.12, 0.012, 18), '#f3ecd8', { y: -0.24, z: 0.026 });
      face.rotation.x = Math.PI / 2;
      sign.add(face);
      sign.add(plain(new THREE.BoxGeometry(0.012, 0.09, 0.006), '#2a2018', { y: -0.2, z: 0.034 }));
      sign.add(plain(new THREE.BoxGeometry(0.07, 0.012, 0.006), '#2a2018', { x: 0.03, y: -0.24, z: 0.034 }));
      sign.add(plain(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 8), '#c9a23c', { y: -0.08 }));
      g.add(sign);
      parts.sway = [{ obj: sign, axis: 'x', amp: 0.14, speed: 1.6, t: 0 }];
      // Werkbank mit Messing-Zahnrad und Lampe
      put(lib, g, FT, 'stall-bench', { x: 0.6, z: 0.6, rot: Math.PI / 2, scale: 1.0, ...opts });
      parts.spin = [{ obj: gear(lib, g, { x: 0.52, y: 0.42, z: 0.62, scale: 0.26, variant: 'messing' }), axis: 'z', speed: 1.4 }];
      const lampMat = mat('#ffe3a3', { emissive: '#ffb347', emissiveIntensity: 1.2 });
      g.add(plain(new THREE.BoxGeometry(0.03, 0.18, 0.03), '#3f3a36', { x: 0.84, y: 0.37, z: 0.6 }));
      g.add(simpleMesh(new THREE.SphereGeometry(0.05, 10, 6), lampMat, { x: 0.84, y: 0.48, z: 0.6, shadow: false }));
      parts.glow = [lampMat];
      // Kiste mit fertigen Uhren an der Ostseite
      g.add(plain(new THREE.BoxGeometry(0.28, 0.14, 0.2), '#8a5a2b', { x: 0.74, y: 0.07, z: -0.2 }));
      for (const dx of [-0.07, 0.07]) {
        const w = plain(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12), '#c9a23c', { x: 0.74 + dx, y: 0.15, z: -0.2 });
        g.add(w);
      }
      break;
    }
    case 'giesserei': {
      // v0.77.0: Konrads Gießerei (Level 25) – ein Steinhaus in der Farbe des
      // Bereichs „Eisen“ mit hohem Schornstein (raucht beim Arbeiten). Davor
      // die gemauerte Gießgrube: Beim Arbeiten glüht darin der flüssige Stahl,
      // daneben steht ein Schmelztiegel. Rechts ein Holzgerüst, in dem eine
      // frisch gegossene Glocke an einer Kette hängt und beim Arbeiten schwingt.
      const h = house(lib, color, {
        walls: {
          N: ['wall', 'wall'],
          W: ['wall-window-stone', 'wall'],
          E: ['wall', 'wall-window-stone'],
          S: ['wall-doorway-round', 'wall-window-stone'],
        },
        roof: 'roof-gable',
      });
      h.scale.setScalar(0.7);
      h.position.set(-0.34, 0, -0.38);
      g.add(h);
      parts.chimneyTop = chimney(lib, h, { cx: -0.5, cz: -0.5, scale: 1.15, color })
        .multiplyScalar(0.7)
        .add(h.position);
      // Gießgrube: gemauerter Rand, innen dunkel, darin glüht der Stahl
      const px = -0.42;
      const pz = 0.62;
      g.add(plain(new THREE.BoxGeometry(0.56, 0.1, 0.42), '#6f6a63', { x: px, y: 0.05, z: pz }));
      g.add(plain(new THREE.BoxGeometry(0.44, 0.012, 0.3), '#2e2620', { x: px, y: 0.104, z: pz }));
      const meltMat = mat('#ff8a2a', { emissive: '#ff6a00', emissiveIntensity: 1.3 });
      g.add(simpleMesh(new THREE.BoxGeometry(0.3, 0.012, 0.18), meltMat, { x: px, y: 0.112, z: pz, shadow: false }));
      parts.glow = [meltMat];
      // ein Schmelztiegel neben der Grube (grau, mit Band in Terrakotta)
      g.add(plain(new THREE.CylinderGeometry(0.08, 0.055, 0.15, 10), '#8f8a84', { x: -0.02, y: 0.075, z: 0.7 }));
      g.add(plain(new THREE.CylinderGeometry(0.075, 0.072, 0.03, 10), '#c0703f', { x: -0.02, y: 0.07, z: 0.7 }));
      // Glockengerüst: zwei Pfosten und ein Querbalken, daran die Glocke
      const bx = 0.66;
      const bz = 0.52;
      for (const dx of [-0.26, 0.26]) g.add(plain(new THREE.BoxGeometry(0.06, 0.76, 0.06), '#7a5232', { x: bx + dx, y: 0.38, z: bz }));
      g.add(plain(new THREE.BoxGeometry(0.62, 0.06, 0.08), '#7a5232', { x: bx, y: 0.77, z: bz }));
      const bell = new THREE.Group();
      bell.position.set(bx, 0.74, bz);
      const chainLink = new THREE.TorusGeometry(0.025, 0.008, 4, 8);
      for (let k = 0; k < 2; k++) {
        const l = plain(chainLink, k % 2 ? '#b3bdca' : '#9fa9b7', { y: -0.03 - k * 0.04 });
        if (k % 2) l.rotation.y = Math.PI / 2;
        bell.add(l);
      }
      bell.add(plain(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), '#a87a3a', { y: -0.11 }));
      bell.add(plain(new THREE.CylinderGeometry(0.07, 0.15, 0.22, 14), '#c08a3e', { y: -0.24 }));
      bell.add(plain(new THREE.CylinderGeometry(0.16, 0.16, 0.025, 14), '#a87a3a', { y: -0.36 }));
      bell.add(plain(new THREE.SphereGeometry(0.035, 8, 6), '#4b4f55', { y: -0.37 }));
      g.add(bell);
      parts.sway = [{ obj: bell, axis: 'z', amp: 0.22, speed: 1.8, t: 0 }];
      break;
    }
    case 'buchbinderei': {
      // v0.77.0: Kaspars Buchbinderei (Level 25) – ein schmales Fachwerkhaus
      // mit spitzem Dach in der Farbe des Bereichs „Werkstatt“. Davor die
      // Buchpresse: zwei Pfosten mit Querbalken, durch den eine Spindel mit
      // Griffstange läuft – sie dreht sich beim Arbeiten; darunter ein Stapel
      // Bücher. Rechts ein Pult mit aufgeschlagenem Buch und einer Lampe, die
      // beim Arbeiten leuchtet, daneben fertige Bücherstapel.
      const h = house(lib, color, {
        walls: {
          N: ['wall-wood', 'wall-wood'],
          W: ['wall-wood', 'wall-wood-window-shutters'],
          E: ['wall-wood-window-glass', 'wall-wood'],
          S: ['wall-wood-door', 'wall-wood-window-glass'],
        },
        roof: 'roof-point',
      });
      h.scale.set(0.56, 0.8, 0.7);
      h.position.set(-0.48, 0, -0.36);
      g.add(h);
      // Buchpresse
      const qx = 0.42;
      const qz = 0.56;
      g.add(plain(new THREE.BoxGeometry(0.56, 0.06, 0.34), '#6a4527', { x: qx, y: 0.03, z: qz }));
      for (const dx of [-0.23, 0.23]) g.add(plain(new THREE.BoxGeometry(0.06, 0.66, 0.06), '#7a5232', { x: qx + dx, y: 0.33, z: qz }));
      g.add(plain(new THREE.BoxGeometry(0.56, 0.08, 0.1), '#7a5232', { x: qx, y: 0.66, z: qz }));
      ['#7a3b2a', '#2f5a7a', '#8a5a2b', '#4f6b3a'].forEach((c, i) => {
        g.add(plain(new THREE.BoxGeometry(0.28, 0.045, 0.2), c, { x: qx + (i % 2 ? 0.01 : -0.01), y: 0.085 + i * 0.047, z: qz }));
        g.add(plain(new THREE.BoxGeometry(0.26, 0.03, 0.205), '#f2ead3', { x: qx + 0.012 + (i % 2 ? 0.01 : -0.01), y: 0.085 + i * 0.047, z: qz }));
      });
      g.add(plain(new THREE.BoxGeometry(0.34, 0.04, 0.24), '#8a6a42', { x: qx, y: 0.3, z: qz }));
      const screw = new THREE.Group();
      screw.position.set(qx, 0.5, qz);
      screw.add(plain(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8), '#5b6169', { y: 0 }));
      screw.add(plain(new THREE.BoxGeometry(0.4, 0.026, 0.026), '#5b6169', { y: 0.24 }));
      for (const dx of [-0.2, 0.2]) screw.add(plain(new THREE.SphereGeometry(0.028, 8, 6), '#8a5a2b', { x: dx, y: 0.24 }));
      g.add(screw);
      parts.spin = [{ obj: screw, axis: 'y', speed: 1.2 }];
      // Pult mit aufgeschlagenem Buch und Lampe
      const lx = 0.46;
      const lz = -0.3;
      g.add(plain(new THREE.BoxGeometry(0.06, 0.4, 0.06), '#7a5232', { x: lx, y: 0.2, z: lz }));
      const desk = plain(new THREE.BoxGeometry(0.28, 0.025, 0.2), '#8a5a2b', { x: lx, y: 0.42, z: lz });
      desk.rotation.x = 0.35;
      g.add(desk);
      for (const dx of [-0.065, 0.065]) {
        const page = plain(new THREE.BoxGeometry(0.12, 0.01, 0.16), '#f2ead3', { x: lx + dx, y: 0.44, z: lz });
        page.rotation.x = 0.35;
        g.add(page);
      }
      const lampMat = mat('#ffe3a3', { emissive: '#ffb347', emissiveIntensity: 1.2 });
      g.add(plain(new THREE.BoxGeometry(0.03, 0.3, 0.03), '#3f3a36', { x: lx + 0.24, y: 0.15, z: lz }));
      g.add(simpleMesh(new THREE.SphereGeometry(0.05, 10, 6), lampMat, { x: lx + 0.24, y: 0.33, z: lz, shadow: false }));
      parts.glow = [lampMat];
      // fertige Bücherstapel an der Ostseite
      [[0.84, -0.62, 3], [0.84, -0.06, 2]].forEach(([x, z, n]) => {
        for (let i = 0; i < n; i++) {
          g.add(plain(new THREE.BoxGeometry(0.2, 0.05, 0.16), i % 2 ? '#2f5a7a' : '#7a3b2a', { x, y: 0.025 + i * 0.052, z }));
        }
      });
      break;
    }
    case 'lagerhaus': {
      // offener Schuppen auf vier Pfosten, darunter Bretter und ein Karren
      for (const [x, z] of [[-0.88, -0.4], [0.88, -0.4], [-0.88, 0.4], [0.88, 0.4]]) {
        put(lib, g, FT, 'pillar-wood', { x, z, scale: [1, 0.72, 1], ...opts });
      }
      put(lib, g, FT, 'roof-gable', { y: 0.72, scale: [1.95, 1.1, 1.02], ...opts });
      put(lib, g, FT, 'planks', { x: -0.45, y: 0.0, scale: 0.6, ...opts });
      put(lib, g, FT, 'planks', { x: -0.45, y: 0.04, rot: 0.15, scale: 0.6, ...opts });
      put(lib, g, FT, 'planks', { x: -0.45, y: 0.08, rot: -0.1, scale: 0.6, ...opts });
      put(lib, g, FT, 'cart', { x: 0.42, z: 0.02, rot: Math.PI / 2 + 0.15, scale: 0.6, ...opts });
      break;
    }
    case 'versandportal':
      // v0.34.0 (Tobias, Chat 24): „sehr schlicht … mehr ein Torbogen … mit
      // einem kleinem mythischen Schauer“ – das kleine Burgtor, durch das das
      // Band hineinfährt (Eingang im Westen), darin ein leichter Schimmer.
      // Kenneys Tor ist in x-Richtung offen – wie das Band, das von Westen
      // hineinfährt (v0.35.0: nicht mehr gedreht, Tobias: „das versandportal
      // [ist] falsch ausgerichtet“); es ist nicht mittig gebaut, daher x: -0.17.
      put(lib, g, CK, 'wall-narrow-gate', { x: -0.17, scale: 0.92, variant: 'tor' });
      portalShimmer(g, parts);
      break;
    default:
      // v0.34.0: Gebäude ohne eigenes Haus (3D-Test ab Level 2 oder aus einer
      // geladenen Datei): ein einfaches Steinhaus mit Dach in Reiterfarbe bzw.
      // ein Beet mit Holzrahmen.
      otherBuilding(lib, g, building, opts);
      break;
  }
  return { group: g, parts };
}

// v0.34.0: Der Schimmer im Tor des Versandportals – eine leuchtende Fläche
// in der Öffnung und ein paar Funken, die langsam aufsteigen (bewegt in
// scene3d.js über parts.shimmer).
let shimmerTexture = null;
function shimmerMap() {
  if (shimmerTexture) return shimmerTexture;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 80, 4, 32, 72, 70);
  grad.addColorStop(0, 'rgba(236, 228, 255, 0.95)');
  grad.addColorStop(0.3, 'rgba(176, 146, 255, 0.85)');
  grad.addColorStop(0.7, 'rgba(118, 88, 222, 0.45)');
  grad.addColorStop(1, 'rgba(92, 66, 200, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 128);
  shimmerTexture = new THREE.CanvasTexture(c);
  shimmerTexture.colorSpace = THREE.SRGBColorSpace;
  return shimmerTexture;
}

function portalShimmer(g, parts) {
  const veilMat = new THREE.MeshBasicMaterial({
    map: shimmerMap(),
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.66), veilMat);
  veil.rotation.y = Math.PI / 2; // die Fläche steht quer zum Band (Band läuft in x)
  veil.position.set(0, 0.36, 0);
  veil.renderOrder = 2;
  g.add(veil);
  const sparkMat = new THREE.MeshBasicMaterial({ color: '#e6dcff', transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
  // v0.40.0: alle 7 Funken als ein Teil mit 7 Stellen (Instancing)
  const sparks = new THREE.InstancedMesh(SPARK_GEO, sparkMat, SPARKS);
  sparks.frustumCulled = false;
  g.add(sparks);
  parts.shimmer = { veil, veilMat, sparks, sparkMat };
  animateShimmer(parts.shimmer, 0);
}

const SPARKS = 7;
const SPARK_GEO = new THREE.SphereGeometry(0.022, 6, 4);
const sparkSpot = new THREE.Object3D();

// Funken und Schimmer bewegen: time in Sekunden, flash 0…1 (Ware angekommen)
export function animateShimmer(shimmer, time, flash = 0) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 2.1);
  shimmer.veilMat.opacity = Math.min(1, 0.55 + pulse * 0.2 + flash * 0.3);
  shimmer.veil.scale.set(1 + flash * 0.12, 1 + pulse * 0.04 + flash * 0.12, 1);
  for (let i = 0; i < SPARKS; i++) {
    const phase = i / SPARKS;
    const offset = ((i * 37) % 11) / 11 - 0.5;
    const k = (time * 0.35 + phase) % 1;
    sparkSpot.position.set(Math.sin(time * 1.7 + phase * 9) * 0.04, 0.06 + k * 0.7, offset * 0.36);
    sparkSpot.scale.setScalar(1 - k * 0.6);
    sparkSpot.updateMatrix();
    shimmer.sparks.setMatrixAt(i, sparkSpot.matrix);
  }
  shimmer.sparks.instanceMatrix.needsUpdate = true;
  shimmer.sparkMat.opacity = 0.75 + flash * 0.25;
}

function otherBuilding(lib, g, building, opts) {
  const def = BUILDINGS[building.type];
  const [w, d] = def.size ?? [2, 2];
  if (def.production?.kind === 'garden') {
    // Beet: Holzrahmen mit Erde
    // v0.42.0: Rahmen und Erde als einfache Formen (ein Teil statt zwei)
    const wood = '#8a6039';
    g.add(plain(new THREE.BoxGeometry(w * 0.86, 0.1, d * 0.86), '#5b3f27', { y: 0.05 }));
    for (const [x, z, bw, bd] of [
      [0, -d * 0.43, w * 0.9, 0.08],
      [0, d * 0.43, w * 0.9, 0.08],
      [-w * 0.43, 0, 0.08, d * 0.9],
      [w * 0.43, 0, 0.08, d * 0.9],
    ]) {
      g.add(plain(new THREE.BoxGeometry(bw, 0.16, bd), wood, { x, y: 0.08, z }));
    }
    return;
  }
  const h = house(lib, opts.color, {
    walls: {
      N: ['wall', 'wall'],
      W: ['wall', 'wall-window-shutters'],
      E: ['wall-window-shutters', 'wall'],
      S: ['wall-door', 'wall-window-stone'],
    },
  });
  const s = Math.min(w, d) / 2;
  h.scale.set((w / 2) * 0.82, s * 0.82, (d / 2) * 0.82);
  g.add(h);
}

// Baut ein Gebäude. Die Teile sind für Drehung 0 gebaut; ein gedrehtes
// Gebäude (rot = 1…3, je 90° im Uhrzeigersinn) dreht die ganze Gruppe mit.
export function buildKenneyBuilding(lib, building) {
  const view = medievalBuilding(lib, building);
  const angle = (-(building.rot ?? 0) * Math.PI) / 2;
  view.group.rotation.y = angle;
  const up = new THREE.Vector3(0, 1, 0);
  view.parts.chimneyTop?.applyAxisAngle(up, angle);
  view.parts.dustSpot?.applyAxisAngle(up, angle);
  const outer = new THREE.Group();
  outer.add(view.group);
  // v0.40.0: alle Teile des Hauses zu wenigen zusammenfügen (schneller); was
  // sich bewegt (Wasserrad, Schimmer im Tor, v0.42.0 Zahnräder und Kran), bleibt für sich
  const { wheel, shimmer, spin = [], swing, sway = [] } = view.parts;
  mergeStatic(outer, [wheel, shimmer?.veil, shimmer?.sparks, ...spin.map((s) => s.obj), swing?.obj, ...sway.map((s) => s.obj)]);
  return { group: outer, parts: view.parts };
}

// ---------- Bänder ----------

// Ein Band-Feld als Gruppe (Mitte des Felds bei 0,0)
export function buildBeltTile(lib, state, key) {
  const g = new THREE.Group();
  for (const p of beltPieces(state, key)) {
    put(lib, g, FK, p.name, { x: p.x, y: p.y, z: p.z, rot: p.rot, scale: [p.len, BELT_SCALE_Y, BELT_WIDTH], variant: 'holz' });
  }
  return g;
}
