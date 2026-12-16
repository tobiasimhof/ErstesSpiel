// v0.66.0 (Tobias, Chat 36): Fabrik-Geräusche beim Heranzoomen. Zu hören sind
// nur Gebäude, die gerade arbeiten (grünes Licht), nahe der Bildmitte – je
// näher, desto lauter, höchstens 4 gleichzeitig. Von weit weg (ab der
// Entfernung, in der nur noch Statuslichter zu sehen sind) ist es still.
//
// Welche Gebäude wie klingen, steht als Daten hier (Claudes Vorschlag, Tobias:
// „Zuordnung passt“); alle anderen Gebäude bleiben still. Ofen und
// Schmelzhütte (Feuer) kommen später mit Paket 2. Die Auswahl
// (factoryVoices) braucht keinen Browser und ist in node testbar.

import { footprintSize } from '../core/geometry.js';
import { buildingStatus } from '../core/production.js';
import { audioSettings, loopSound, playSound } from './sound.js';

// sound: Name aus SOUNDS (sound.js); every: [von, bis] Sekunden zwischen zwei
// Schlägen; loop: läuft durch (Blubbern)
const SAW = { sound: 'saege', every: [7, 9.5] };
const HAMMER = { sound: 'hammer', every: [0.7, 1.15] };
const BUBBLE = { sound: 'blubbern', loop: true };
export const FACTORY_SOUNDS = {
  holzfaeller: { sound: 'hacken', every: [1, 1.6] },
  saegewerk: SAW,
  zimmerei: SAW,
  kunstschreinerei: SAW,
  schmiede: HAMMER,
  feinschmiede: HAMMER,
  schlosserei: HAMMER,
  // v0.70.0: die Schleiferei schmiedet ihre Klingen selbst (Level 22)
  schleiferei: HAMMER,
  // v0.76.0: in der Drahtzieherei hämmert Konrad die Kettenglieder (Level 24)
  drahtzieherei: HAMMER,
  // v0.77.0: in der Gießerei klopft Konrad die Form ab (Level 25)
  giesserei: HAMMER,
  zauberkessel: BUBBLE,
  elixierkueche: BUBBLE,
  // v0.73.0: im Zuber der Badestube blubbert das heiße Wasser (Level 23)
  badestube: BUBBLE,
};

export const FACTORY_HEAR = {
  max: 4, // höchstens so viele Gebäude gleichzeitig
  full: 0.45, // bis zu diesem Anteil der Fern-Entfernung ganz laut
  radius: 0.55, // Hörweite um die Bildmitte, je Einheit Kameraabstand (in Feldern)
  minRadius: 5,
  quiet: 0.03, // leiser ist nicht zu hören
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));

// Wie laut die Fabrik insgesamt ist: 1 nah, 0 ab der Fern-Entfernung (far)
export function zoomVolume(distance, far) {
  if (!(far > 0)) return 0;
  return clamp01((far - distance) / (far * (1 - FACTORY_HEAR.full)));
}

// Welche Gebäude zu hören sind. view: { x, z (Bildmitte in Feldern), distance
// (Kamera), far (ab hier nur Statuslichter) }; isWorking(b): arbeitet gerade.
// Ergebnis: [{ id, type, sound, loop, volume }], das lauteste zuerst.
export function factoryVoices(buildings, view, isWorking) {
  const zoom = zoomVolume(view.distance, view.far);
  if (zoom <= 0) return [];
  const radius = Math.max(FACTORY_HEAR.minRadius, view.distance * FACTORY_HEAR.radius);
  const heard = [];
  for (const b of buildings) {
    const def = FACTORY_SOUNDS[b.type];
    if (!def) continue;
    const { width, height } = footprintSize(b.type, b.rot ?? 0);
    const d = Math.hypot(b.x + width / 2 - view.x, b.y + height / 2 - view.z);
    if (d >= radius || !isWorking(b)) continue;
    const volume = zoom * (1 - d / radius);
    if (volume < FACTORY_HEAR.quiet) continue;
    heard.push({ id: b.id, type: b.type, sound: def.sound, loop: Boolean(def.loop), volume });
  }
  heard.sort((a, b) => b.volume - a.volume || a.id - b.id);
  return heard.slice(0, FACTORY_HEAR.max);
}

const between = ([a, b]) => a + Math.random() * (b - a);

// Im Browser: alle 0,25 s (startAudio in sound.js) die Stimmen nachführen.
// view(): wie bei factoryVoices oder null (z. B. Belastungstest).
export function createFactorySound({ state, view }) {
  const voices = new Map(); // Gebäude-id → { sound, loop, next, volume }

  function stopVoice(voice) {
    voice?.loop?.stop();
  }

  function stopAll() {
    for (const voice of voices.values()) stopVoice(voice);
    voices.clear();
  }

  function tick() {
    const v = view();
    if (!v || !audioSettings().sounds) return stopAll();
    const list = factoryVoices(state.buildings, v, (b) => buildingStatus(state, b).level === 'work');
    const t = performance.now() / 1000;
    const keep = new Set();
    for (const h of list) {
      keep.add(h.id);
      let voice = voices.get(h.id);
      if (!voice || voice.sound !== h.sound) {
        stopVoice(voice);
        // Einzelklänge versetzt beginnen, damit nicht alle im Gleichschritt schlagen
        voice = { sound: h.sound, loop: h.loop ? loopSound(h.sound) : null, next: t + Math.random() * 0.6, volume: 0 };
        voices.set(h.id, voice);
      }
      voice.volume = h.volume;
      if (h.loop) voice.loop?.setVolume(h.volume);
      else if (t >= voice.next) {
        playSound(h.sound, h.volume);
        voice.next = t + between(FACTORY_SOUNDS[h.type].every);
      }
    }
    for (const [id, voice] of voices) {
      if (!keep.has(id)) {
        stopVoice(voice);
        voices.delete(id);
      }
    }
  }

  return {
    tick,
    stopAll,
    // Für den Browser-Test: wer gerade zu hören ist
    heard: () => [...voices.entries()].map(([id, voice]) => ({ id, sound: voice.sound, volume: Math.round(voice.volume * 100) / 100 })),
  };
}
