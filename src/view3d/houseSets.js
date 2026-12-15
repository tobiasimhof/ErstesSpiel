// v0.74.0: Schneller zeichnen (Tobias, Chat 44: im Belastungstest auf 86 × 78
// „wenn ich rauszoome 40 Bilder/s, wenn ich nah reinzoome 60 Bilder/s“).
//
// Gleiche Häuser (gleiche Art und Drehung) werden gemeinsam gezeichnet: Das
// erste Haus einer Art dient als Vorlage, jedes weitere ist nur noch eine Lage
// in einem InstancedMesh. Das Tablet zeichnet dann je Art und Material ein
// Stück statt eines je Haus (vorher bis 2.800 Zeichenaufrufe je Bild).
//
// - Feste Teile: ein Satz je Material.
// - Was beim Arbeiten leuchtet (parts.glow): zwei Sätze, „an“ und „aus“;
//   jedes Haus kommt in den passenden.
// - Was sich bewegt (Wasserrad, Zahnräder, Kran, Stoffbahnen): ein Satz je
//   Teil; die Lage kommt aus dem bewegten Teil des eigenen Hauses, das
//   weiterhin gedreht wird, aber selbst nicht mehr gezeichnet wird.
//   Bewegte Teile, die leuchten oder ineinander stecken, bleiben im Haus.
// - Pflanzen im Beet: ein Satz je Pflanze und Wachstumsstufe.
// Der Schimmer im Versandportal bleibt im eigenen Haus (er blitzt je Portal).
// Am Aussehen ändert sich nichts: Lage, Hüpfen beim Antippen und Verstecken
// beim Verschieben kommen aus der Gruppe des Hauses (view.group).

import * as THREE from 'three';

import { mergeMeshes } from './merge.js';

const GLOW_ON = 1.2;
const GLOW_OFF = 0.15;

// Die festen Teile eines Hauses: was mergeStatic direkt in die äußere Gruppe gelegt hat
function staticParts(group) {
  return group.children.filter((c) => c.userData.merged && c.isMesh);
}

// Die bewegten Teile eines Hauses, immer in derselben Reihenfolge
function movingParts(parts) {
  return [parts.wheel, ...(parts.spin ?? []).map((s) => s.obj), parts.swing?.obj, ...(parts.sway ?? []).map((s) => s.obj)].filter(Boolean);
}

function contains(obj, other) {
  for (let o = other.parent; o; o = o.parent) if (o === obj) return true;
  return false;
}

function hasGlow(obj, glowMats) {
  let found = false;
  obj.traverse((o) => {
    if (o.material && glowMats.has(o.material)) found = true;
  });
  return found;
}

// Flächen eines bewegten Teils (ohne die anderen bewegten Teile darin)
function meshesUnder(obj) {
  const out = [];
  obj.traverse((o) => {
    if (o.isMesh && !o.isInstancedMesh) out.push(o);
  });
  return out;
}

export function createHouseSets(root) {
  const sets = new Map(); // 'saegewerk|0' → Satz
  const crops = new Map(); // 'ringelblume|3' → { mesh, views }
  let cropsDirty = false;
  let version = 0; // zählt Änderungen, die Schatten betreffen (Lage, Sichtbarkeit)

  function instanced(template, material, capacity) {
    const m = new THREE.InstancedMesh(template.geometry, material, capacity);
    m.castShadow = template.castShadow;
    m.receiveShadow = template.receiveShadow;
    m.renderOrder = template.renderOrder;
    m.count = 0;
    m.visible = false;
    m.userData.houseSet = true;
    return m;
  }

  // Ein Satz entsteht aus dem ersten Haus seiner Art
  function createSet(key, view) {
    const glowMats = new Set(view.parts.glow ?? []);
    const set = { key, views: [], capacity: 8, plain: [], glow: [], moving: [], dirty: true };
    for (const part of staticParts(view.group)) {
      if (glowMats.has(part.material)) {
        const on = part.material.clone();
        on.emissiveIntensity = GLOW_ON;
        const off = part.material.clone();
        off.emissiveIntensity = GLOW_OFF;
        set.glow.push({ template: part, on: instanced(part, on, set.capacity), off: instanced(part, off, set.capacity) });
      } else {
        set.plain.push({ template: part, mesh: instanced(part, part.material, set.capacity) });
      }
    }
    const moving = movingParts(view.parts);
    moving.forEach((obj, index) => {
      const nested = moving.some((other) => other !== obj && (contains(obj, other) || contains(other, obj)));
      if (nested || hasGlow(obj, glowMats)) return;
      obj.updateMatrixWorld(true);
      const { meshes } = mergeMeshes([obj], { relativeTo: obj });
      if (meshes.some((m) => m.isLineSegments)) return;
      set.moving.push({ index, parts: meshes.map((m) => ({ template: m, mesh: instanced(m, m.material, set.capacity) })) });
    });
    for (const m of meshesOf(set)) root.add(m);
    return set;
  }

  function meshesOf(set) {
    return [
      ...set.plain.map((p) => p.mesh),
      ...set.glow.flatMap((g) => [g.on, g.off]),
      ...set.moving.flatMap((mv) => mv.parts.map((p) => p.mesh)),
    ];
  }

  // Mehr Häuser, als Plätze da sind: doppelt so viele Plätze
  function grow(set) {
    set.capacity *= 2;
    const swap = (old, template) => {
      root.remove(old);
      old.dispose();
      const m = instanced(template, old.material, set.capacity);
      root.add(m);
      return m;
    };
    for (const p of set.plain) p.mesh = swap(p.mesh, p.template);
    for (const g of set.glow) {
      g.on = swap(g.on, g.template);
      g.off = swap(g.off, g.template);
    }
    for (const mv of set.moving) for (const p of mv.parts) p.mesh = swap(p.mesh, p.template);
  }

  // Nimmt ein frisch gebautes Haus auf: seine festen Teile verschwinden aus
  // der eigenen Gruppe, die bewegten werden unsichtbar; gezeichnet wird im Satz.
  function add(view, key) {
    let set = sets.get(key);
    const first = !set;
    if (first) {
      set = createSet(key, view);
      sets.set(key, set);
    }
    for (const part of staticParts(view.group)) {
      view.group.remove(part);
      // die Vorlage gehört jetzt dem Satz, die Formen der anderen Häuser werden nicht gebraucht
      if (!first) part.geometry.dispose();
    }
    const moving = movingParts(view.parts);
    view.movingObjs = set.moving.map((mv) => moving[mv.index]);
    for (const obj of view.movingObjs) for (const m of meshesUnder(obj)) m.visible = false;
    view.houseSet = set;
    view.instance = { visible: null, working: null, scaled: true };
    set.views.push(view);
    if (set.views.length > set.capacity) grow(set);
    set.dirty = true;
    version++;
  }

  function remove(view) {
    setCrop(view, '', null);
    const set = view.houseSet;
    if (!set) return;
    view.houseSet = null;
    set.views = set.views.filter((v) => v !== view);
    set.dirty = true;
    version++;
    if (set.views.length > 0) return;
    // letztes Haus dieser Art weg: Satz auflösen
    for (const m of meshesOf(set)) {
      root.remove(m);
      m.dispose();
    }
    for (const p of set.plain) p.template.geometry.dispose();
    for (const g of set.glow) {
      g.template.geometry.dispose();
      g.on.material.dispose();
      g.off.material.dispose();
    }
    for (const mv of set.moving) for (const p of mv.parts) p.template.geometry.dispose();
    sets.delete(set.key);
  }

  // Pflanzen im Beet: key '' = leer; geometry wird von scene3d.js geteilt
  function setCrop(view, key, geometry, material) {
    const old = view.cropSet;
    if (old?.key === key) return;
    if (old) {
      old.views.delete(view);
      view.cropSet = null;
      cropsDirty = true;
    }
    if (!key) return;
    let c = crops.get(key);
    if (!c) {
      c = { key, views: new Set(), capacity: 8, geometry, material, mesh: null };
      c.mesh = instanced({ geometry, castShadow: false, receiveShadow: false, renderOrder: 0 }, material, c.capacity);
      root.add(c.mesh);
      crops.set(key, c);
    }
    c.views.add(view);
    if (c.views.size > c.capacity) {
      c.capacity *= 2;
      root.remove(c.mesh);
      c.mesh.dispose();
      c.mesh = instanced({ geometry, castShadow: false, receiveShadow: false, renderOrder: 0 }, material, c.capacity);
      root.add(c.mesh);
    }
    view.cropSet = c;
    cropsDirty = true;
  }

  // Je Bild: hat sich am Haus etwas geändert (zu sehen, arbeitet, hüpft)?
  function note(view, working) {
    const set = view.houseSet;
    if (!set) return;
    const st = view.instance;
    const g = view.group;
    const scaled = g.scale.x !== 1 || g.scale.y !== 1 || g.scale.z !== 1;
    if (st.visible !== g.visible || scaled || st.scaled) {
      set.dirty = true;
      version++;
      if (view.cropSet) cropsDirty = true;
    }
    if (st.working !== working) set.dirty = true;
    st.visible = g.visible;
    st.working = working;
    st.scaled = scaled;
  }

  // Schreibt die Lagen aller geänderten Sätze neu; bewegte Teile in jedem Bild.
  function flush() {
    for (const set of sets.values()) {
      const moving = set.moving.length > 0;
      if (!set.dirty && !moving) continue;
      const full = set.dirty;
      set.dirty = false;
      let n = 0;
      let on = 0;
      let off = 0;
      for (const view of set.views) {
        const g = view.group;
        if (!g.visible) continue;
        if (full) {
          g.updateMatrix();
          for (const p of set.plain) p.mesh.setMatrixAt(n, g.matrix);
          for (const gl of set.glow) {
            if (view.instance.working) gl.on.setMatrixAt(on, g.matrix);
            else gl.off.setMatrixAt(off, g.matrix);
          }
          if (view.instance.working) on++;
          else off++;
        }
        set.moving.forEach((mv, i) => {
          const obj = view.movingObjs[i];
          obj.updateWorldMatrix(true, false);
          for (const p of mv.parts) p.mesh.setMatrixAt(n, obj.matrixWorld);
        });
        n++;
      }
      const changed = full ? meshesOf(set) : set.moving.flatMap((mv) => mv.parts.map((p) => p.mesh));
      if (full) {
        for (const p of set.plain) p.mesh.count = n;
        for (const gl of set.glow) {
          gl.on.count = on;
          gl.off.count = off;
        }
      }
      for (const mv of set.moving) for (const p of mv.parts) p.mesh.count = n;
      for (const m of changed) {
        m.instanceMatrix.needsUpdate = true;
        m.visible = m.count > 0;
        if (m.count > 0) m.computeBoundingSphere();
      }
    }
    if (cropsDirty) {
      cropsDirty = false;
      for (const c of crops.values()) {
        let n = 0;
        for (const view of c.views) {
          if (!view.group.visible) continue;
          view.group.updateMatrix();
          c.mesh.setMatrixAt(n++, view.group.matrix);
        }
        c.mesh.count = n;
        c.mesh.instanceMatrix.needsUpdate = true;
        c.mesh.visible = n > 0;
        if (n > 0) c.mesh.computeBoundingSphere();
      }
    }
  }

  return {
    add,
    remove,
    note,
    flush,
    setCrop,
    // zählt Änderungen an Lage und Sichtbarkeit der Häuser (für die Schatten)
    version: () => version,
    // für den Browser-Test: Sätze, Häuser darin, Teile
    stats: () => {
      let houses = 0;
      let drawn = 0;
      let meshes = 0;
      let moving = 0;
      for (const set of sets.values()) {
        houses += set.views.length;
        drawn += set.plain[0]?.mesh.count ?? 0;
        meshes += meshesOf(set).length;
        moving += set.moving.length;
      }
      return { sets: sets.size, houses, drawn, meshes, moving, crops: crops.size };
    },
  };
}
