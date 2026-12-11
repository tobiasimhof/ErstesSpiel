// v0.66.0 (Tobias, Chat 36): Klang und Musik. Die Klicks beim Antippen sind weg
// („uncool und nervig“); dafür leise Musik („würde mir sehr gut gefallen“),
// wenige Ereignis-Klänge und Fabrik-Geräusche beim Heranzoomen
// (factorySound.js). Gesteuert im Menü ☰ → „🔊 Audio“ mit zwei Bereichen –
// „gut, dass die Geräusche eher im Hintergrund laufen und das Audio-fenster das
// regelt“. Beim ersten Start an, aber leise.
//
// Die Einstellung gilt für das Gerät: Sie steht im Browser, nicht im
// Spielstand. Sie hat einen neuen Platz (AUDIO_KEY), damit auch wer die alten
// Klicks ausgeschaltet hatte, die Musik einmal hört; der alte Platz
// „erstesspiel-audio“ wird nicht mehr gelesen.
//
// Der Browser erlaubt Ton erst nach dem ersten Antippen (startAudio hängt sich
// dafür an die Seite). Ohne Browser (Tests in node) und ohne Ton-Unterstützung
// passiert einfach nichts.
//
// Alle Dateien sind CC0, Quellen in assets/klang/QUELLEN.md.

export const AUDIO_KEY = 'erstesspiel-audio-2';
export const OLD_AUDIO_KEY = 'erstesspiel-audio';
export const DEFAULT_AUDIO = { music: true, musicVolume: 0.3, sounds: true, soundVolume: 0.5 };

// Die vier Stücke (Tobias: „bei 10 finde ich tatsächlich alle gut“)
export const MUSIC = [
  { id: 'bards-tale', file: 'assets/klang/musik/bards-tale.mp3', title: "The Bard's Tale", by: 'RandomMind' },
  { id: 'a-new-town', file: 'assets/klang/musik/a-new-town.mp3', title: 'A New Town', by: 'The Cynic Project' },
  { id: 'frets', file: 'assets/klang/musik/frets.mp3', title: 'Frets', by: 'Pro Sensory (Alex McCulloch)' },
  { id: 'dream', file: 'assets/klang/musik/dream.mp3', title: 'dream', by: 'jkjkke' },
];
// Stille nach jedem Stück (Tobias: „so zwischen 30 sek und 60 sek“)
export const MUSIC_PAUSE = { min: 30, max: 60 };
const MUSIC_FADE_IN = 2; // Sekunden – die Musik kommt sanft

// Geräusche: je Datei eine Grundlautstärke, damit alle etwa gleich laut wirken
// (gemessen mit ffmpeg, v0.66.0). loop: [Anfang, Ende] in Sekunden – die Datei
// enthält die Schleife zweimal, gespielt wird eine Länge aus der Mitte.
const G = 'assets/klang/geraeusche/';
export const SOUNDS = {
  // Ereignisse
  aufstieg: { file: `${G}aufstieg.mp3`, gain: 0.31 },
  muenzen: { file: `${G}muenzen.mp3`, gain: 1 },
  schriftrolle: { file: `${G}schriftrolle.mp3`, gain: 0.9 },
  bauen: { file: `${G}bauen.mp3`, gain: 0.34 },
  verzaubern: { file: `${G}verzaubern.mp3`, gain: 0.33 },
  // Fabrik (factorySound.js)
  hacken: { file: `${G}hacken.mp3`, gain: 0.8 },
  saege: { file: `${G}saege.mp3`, gain: 0.45 },
  hammer: { file: `${G}hammer.mp3`, gain: 0.65 },
  blubbern: { file: `${G}blubbern.mp3`, gain: 0.5, loop: [0.2, 0.2 + 4.491771] },
};

const clamp01 = (v, fallback) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback);

// Gespeicherte Einstellung lesen; Fehlendes und Unsinn werden zur Grundeinstellung.
export function parseAudioSettings(text) {
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (!data || typeof data !== 'object') return { ...DEFAULT_AUDIO };
  return {
    music: typeof data.music === 'boolean' ? data.music : DEFAULT_AUDIO.music,
    musicVolume: clamp01(Number(data.musicVolume ?? NaN), DEFAULT_AUDIO.musicVolume),
    sounds: typeof data.sounds === 'boolean' ? data.sounds : DEFAULT_AUDIO.sounds,
    soundVolume: clamp01(Number(data.soundVolume ?? NaN), DEFAULT_AUDIO.soundVolume),
  };
}

// Eine Runde Musik: alle Stücke in zufälliger Reihenfolge, das erste nie das
// zuletzt gespielte (so kommt nie dasselbe zweimal hintereinander).
export function musicRound(last = -1, random = Math.random, count = MUSIC.length) {
  const order = [...Array(count).keys()];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (count > 1 && order[0] === last) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

// Sekunden Stille nach einem Stück
export function musicPause(random = Math.random) {
  return MUSIC_PAUSE.min + random() * (MUSIC_PAUSE.max - MUSIC_PAUSE.min);
}

// ---------- Einstellung ----------

function readSettings() {
  try {
    const text = globalThis.localStorage?.getItem(AUDIO_KEY);
    return text ? parseAudioSettings(text) : { ...DEFAULT_AUDIO };
  } catch {
    return { ...DEFAULT_AUDIO };
  }
}

let settings = null;

export function audioSettings() {
  if (!settings) settings = readSettings();
  return { ...settings };
}

// Wurde die Einstellung auf diesem Gerät schon einmal gemerkt?
export function audioStored() {
  try {
    return globalThis.localStorage?.getItem(AUDIO_KEY) != null;
  } catch {
    return true; // ohne Speicher: nichts Neues zu melden
  }
}

// Einstellung ändern (Teile genügen, z. B. { music: false }) und auf dem Gerät merken
export function setAudio(change = {}) {
  settings = parseAudioSettings(JSON.stringify({ ...audioSettings(), ...change }));
  try {
    globalThis.localStorage?.setItem(AUDIO_KEY, JSON.stringify(settings));
  } catch {
    // Ohne Speicher (privates Fenster) gilt die Einstellung bis zum Schließen.
  }
  applySettings();
  updateMusic(); // wieder an: gleich ein Stück
  return audioSettings();
}

// ---------- Ton im Browser ----------

let context = null;
let musicBus = null; // Lautstärke der Musik
let soundBus = null; // Lautstärke aller Geräusche
const buffers = new Map(); // Name → AudioBuffer (oder Promise beim Laden)
const played = {}; // Name → wie oft gespielt (für den Browser-Test)
let unlocked = false;

const music = {
  el: null, // ein <audio>-Element für alle Stücke – nur das laufende wird geladen
  gain: null,
  order: [],
  last: -1,
  track: -1,
  playing: false,
  blocked: false, // der Browser hat das Abspielen (noch) nicht erlaubt – beim nächsten Antippen wieder
  attempt: 0, // zählt jedes Abspielen; eine verspätete Absage eines älteren zählt nicht
  resumeOnShow: false,
  pauseUntil: 0, // Zeitpunkt (performance.now), ab dem das nächste Stück darf
  started: 0, // wie viele Stücke gestartet wurden
};

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const pageHidden = () => typeof document !== 'undefined' && document.hidden;

function audioContext() {
  if (context) return context;
  const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!Ctx) return null;
  try {
    context = new Ctx();
    musicBus = context.createGain();
    soundBus = context.createGain();
    musicBus.connect(context.destination);
    soundBus.connect(context.destination);
  } catch {
    context = null;
  }
  if (context) applySettings();
  return context;
}

function applySettings() {
  const s = audioSettings();
  if (context) {
    const t = context.currentTime;
    musicBus.gain.setTargetAtTime(s.music ? s.musicVolume : 0, t, 0.05);
    soundBus.gain.setTargetAtTime(s.sounds ? s.soundVolume : 0, t, 0.05);
  }
  if (!s.music && music.playing) stopMusic();
}

function load(name) {
  const ctx = audioContext();
  if (!ctx || !SOUNDS[name] || typeof fetch !== 'function') return null;
  if (!buffers.has(name)) {
    const loading = fetch(SOUNDS[name].file)
      .then((r) => r.arrayBuffer())
      .then((data) => ctx.decodeAudioData(data))
      .then((buffer) => {
        buffers.set(name, buffer);
        return buffer;
      })
      .catch(() => {
        buffers.delete(name);
        return null;
      });
    buffers.set(name, loading);
  }
  return buffers.get(name);
}

// Erst nach dem ersten Antippen (Regel der Browser): Ton anlegen, Geräusche
// laden, Musik beginnen.
function unlock() {
  if (unlocked) return;
  const ctx = audioContext();
  if (!ctx) return;
  unlocked = true;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  for (const name of Object.keys(SOUNDS)) load(name);
  updateMusic();
}

// Ein Geräusch abspielen (nur, wenn die Geräusche an sind). volume: 0..1
// zusätzlich (z. B. nach Abstand in der Fabrik).
export function playSound(name, volume = 1) {
  const s = audioSettings();
  if (!unlocked || !s.sounds || s.soundVolume <= 0 || !SOUNDS[name] || !(volume > 0)) return;
  const ctx = audioContext();
  // Noch nicht erlaubt oder angehalten: nichts aufheben, sonst klänge später alles auf einmal
  if (!ctx || ctx.state !== 'running' || pageHidden()) return;
  const start = (buffer) => {
    if (!buffer) return;
    try {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = Math.min(1, volume) * SOUNDS[name].gain;
      source.connect(gain).connect(soundBus);
      source.start();
      played[name] = (played[name] ?? 0) + 1;
    } catch {
      // Ton ist nicht lebenswichtig
    }
  };
  const loaded = load(name);
  if (loaded instanceof Promise) loaded.then(start);
  else start(loaded);
}

// Ein Geräusch als Schleife (Blubbern): { setVolume(v), stop() } oder null
export function loopSound(name) {
  const def = SOUNDS[name];
  const ctx = unlocked ? audioContext() : null;
  if (!ctx || !def?.loop) return null;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(soundBus);
  let source = null;
  let stopped = false;
  const begin = (buffer) => {
    if (!buffer || stopped) return;
    try {
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      [source.loopStart, source.loopEnd] = def.loop;
      source.connect(gain);
      source.start(0, def.loop[0] + Math.random() * (def.loop[1] - def.loop[0]));
      played[name] = (played[name] ?? 0) + 1;
    } catch {
      source = null;
    }
  };
  const loaded = load(name);
  if (loaded instanceof Promise) loaded.then(begin);
  else begin(loaded);
  return {
    setVolume(v) {
      gain.gain.setTargetAtTime(Math.max(0, Math.min(1, v)) * def.gain, ctx.currentTime, 0.15);
    },
    stop() {
      stopped = true;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
      setTimeout(() => {
        try {
          source?.stop();
        } catch {
          // schon aus
        }
        source?.disconnect();
        gain.disconnect();
      }, 600);
    },
  };
}

// ---------- Musik ----------

function musicElement() {
  if (music.el || typeof Audio === 'undefined') return music.el;
  const ctx = audioContext();
  if (!ctx) return null;
  try {
    const el = new Audio();
    el.preload = 'auto';
    // Über den Ton des Spiels, damit der Regler auch auf iPhone und iPad wirkt
    music.gain = ctx.createGain();
    ctx.createMediaElementSource(el).connect(music.gain).connect(musicBus);
    el.addEventListener('ended', () => endTrack());
    el.addEventListener('error', () => {
      if (music.playing) endTrack();
    });
    music.el = el;
  } catch {
    music.el = null;
  }
  return music.el;
}

function endTrack() {
  music.attempt += 1;
  music.playing = false;
  music.blocked = false;
  music.resumeOnShow = false;
  music.pauseUntil = now() + musicPause() * 1000;
}

function playNextTrack() {
  const el = musicElement();
  if (!el) return;
  if (music.order.length === 0) music.order = musicRound(music.last);
  const index = music.order.shift();
  music.track = index;
  music.last = index;
  music.playing = true;
  music.started += 1;
  const t = context.currentTime;
  music.gain.gain.cancelScheduledValues(t);
  music.gain.gain.setValueAtTime(0, t);
  music.gain.gain.linearRampToValueAtTime(1, t + MUSIC_FADE_IN);
  el.src = MUSIC[index].file;
  startElement();
}

// Spielt das geladene Stück; lässt der Browser es (noch) nicht zu, beim
// nächsten Antippen wieder (gesture)
function startElement() {
  const el = music.el;
  if (!el) return;
  music.playing = true;
  music.blocked = false;
  const attempt = ++music.attempt;
  try {
    el.play()?.catch?.(() => {
      if (attempt !== music.attempt || !music.playing) return;
      music.playing = false;
      music.blocked = true;
    });
  } catch {
    music.playing = false;
    music.blocked = true;
  }
}

function stopMusic() {
  music.attempt += 1;
  music.playing = false;
  music.blocked = false;
  music.resumeOnShow = false;
  music.pauseUntil = 0; // wieder an: gleich ein Stück
  music.el?.pause();
}

// Prüft, ob ein neues Stück beginnen soll (alle 0,25 s, siehe startAudio).
function updateMusic() {
  const s = audioSettings();
  if (!unlocked || !s.music || music.playing || music.blocked || pageHidden()) return;
  if (now() < music.pauseUntil) return;
  playNextTrack();
}

// Spiel im Hintergrund: Musik und Fabrik halten an, beim Zurückkommen weiter.
function onVisibility() {
  if (!context) return;
  if (pageHidden()) {
    if (music.playing) {
      music.attempt += 1;
      music.el?.pause();
      music.resumeOnShow = true;
    }
    context.suspend?.().catch(() => {});
  } else {
    context.resume?.().catch(() => {});
    if (music.resumeOnShow && audioSettings().music) startElement();
    music.resumeOnShow = false;
  }
}

// Jedes Antippen: Ton anlegen (beim ersten Mal) und, falls der Browser bisher
// nichts erlaubt hat, es wieder versuchen. Auf Touch-Geräten erlaubt Chrome
// Ton erst beim Loslassen des Fingers (pointerup, touchend) – deshalb hören
// alle diese Ereignisse mit.
function gesture() {
  unlock();
  if (!context || pageHidden()) return;
  if (context.state === 'suspended') context.resume().catch(() => {});
  if (music.blocked && audioSettings().music) startElement();
}

// Einmal beim Start (main.js): wartet aufs erste Antippen; tick wird alle
// 0,25 s gerufen (Fabrik-Geräusche).
export function startAudio({ tick = null } = {}) {
  if (typeof document === 'undefined') return;
  for (const type of ['pointerdown', 'pointerup', 'touchend', 'mousedown', 'keydown']) {
    document.addEventListener(type, gesture, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', onVisibility);
  setInterval(() => {
    updateMusic();
    if (unlocked && !pageHidden()) tick?.();
  }, 250);
}

export function audioReady() {
  return unlocked && Boolean(context);
}

// Für den Browser-Test: was gerade klingt
export function audioDebug() {
  return {
    unlocked,
    context: context?.state ?? null,
    music: {
      track: music.track >= 0 ? MUSIC[music.track].id : null,
      playing: music.playing,
      blocked: music.blocked,
      started: music.started,
      pauseLeft: music.playing ? 0 : Math.max(0, Math.round((music.pauseUntil - now()) / 1000)),
      src: music.el?.getAttribute('src') ?? null,
    },
    played: { ...played },
  };
}

// Für den Browser-Test: die Pause nach dem aktuellen Stück sofort beenden bzw.
// so tun, als wäre das Stück zu Ende.
export function audioTest({ endTrack: end = false, skipPause = false } = {}) {
  if (end && music.playing) {
    music.el?.pause();
    endTrack();
  }
  if (skipPause) music.pauseUntil = 0;
  updateMusic();
  return audioDebug();
}
