// v0.66.0 (Tobias, Chat 36): Klang und Musik – Knöpfe still, vier Musikstücke
// mit 30–60 s Pause, fünf Ereignis-Klänge, Fabrik-Geräusche beim Heranzoomen,
// Fenster „🔊 Audio“ mit zwei Bereichen (an, aber leise), „📜 Mitwirkende“.
// Die Einstellung steht im Browser des Geräts, nicht im Spielstand. Das
// Abspielen selbst prüft der Browser-Test (Audio-Fenster, Musik, Fabrik).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';

import {
  AUDIO_KEY,
  DEFAULT_AUDIO,
  MUSIC,
  MUSIC_PAUSE,
  OLD_AUDIO_KEY,
  SOUNDS,
  musicPause,
  musicRound,
  parseAudioSettings,
} from '../src/ui/sound.js';
import { FACTORY_HEAR, FACTORY_SOUNDS, factoryVoices, zoomVolume } from '../src/ui/factorySound.js';
import { CREDITS, CREDITS_NOTE } from '../src/ui/credits.js';
import { soundNewsNote } from '../src/ui/letters.js';
import { BUILDINGS } from '../src/core/data/buildings.js';
// v0.77.1: Inhalte bis Level 25 wörtlich, neue Level ändern das nicht (tests/bis25.js)
import { buildings25 } from './bis25.js';

const url = (p) => new URL(`../${p}`, import.meta.url);
const sources = readFileSync(url('assets/klang/QUELLEN.md'), 'utf8');

test('Beim ersten Start an, aber leise – auf einem neuen Speicherplatz', () => {
  assert.deepEqual(DEFAULT_AUDIO, { music: true, musicVolume: 0.3, sounds: true, soundVolume: 0.5 });
  assert.equal(AUDIO_KEY, 'erstesspiel-audio-2');
  assert.notEqual(AUDIO_KEY, OLD_AUDIO_KEY, 'die alte Einstellung (bei Tobias alles aus) gilt nicht mehr');
});

test('Gespeicherte Audio-Einstellung: gültig übernommen, Unsinn wird zur Grundeinstellung', () => {
  const all = { music: false, musicVolume: 0.7, sounds: true, soundVolume: 0.2 };
  assert.deepEqual(parseAudioSettings(JSON.stringify(all)), all);
  assert.deepEqual(parseAudioSettings('{"musicVolume":7,"soundVolume":-1}'), { ...DEFAULT_AUDIO, musicVolume: 1, soundVolume: 0 }, 'Lautstärke 0 bis 100 %');
  assert.deepEqual(parseAudioSettings('{"music":"nein","sounds":0}'), DEFAULT_AUDIO, 'nur true/false schaltet');
  assert.deepEqual(parseAudioSettings('{"sounds":false}'), { ...DEFAULT_AUDIO, sounds: false }, 'Fehlendes bleibt wie am Anfang');
  assert.deepEqual(parseAudioSettings('kaputt'), DEFAULT_AUDIO);
  assert.deepEqual(parseAudioSettings('null'), DEFAULT_AUDIO);
});

test('Vier Musikstücke liegen im Projekt, zusammen unter 8 MB, mit Quelle', () => {
  assert.deepEqual(
    MUSIC.map((m) => m.id),
    ['bards-tale', 'a-new-town', 'frets', 'dream'],
  );
  let total = 0;
  for (const m of MUSIC) {
    assert.ok(existsSync(url(m.file)), m.file);
    total += statSync(url(m.file)).size;
    assert.ok(sources.includes(m.file.split('/').pop()), `${m.id} steht in QUELLEN.md`);
  }
  assert.ok(total < 8 * 1024 * 1024, `Musik zusammen ${(total / 1024 / 1024).toFixed(1)} MB`);
});

test('Musik: jede Runde alle vier Stücke gemischt, nie dasselbe zweimal hintereinander', () => {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  let last = -1;
  const played = [];
  for (let round = 0; round < 200; round++) {
    const order = musicRound(last, random);
    assert.deepEqual([...order].sort(), [0, 1, 2, 3], 'alle vier je Runde');
    played.push(...order);
    last = order.at(-1);
  }
  for (let i = 1; i < played.length; i++) assert.notEqual(played[i], played[i - 1], `Stelle ${i}`);
  // Gemischt: nicht jede Runde gleich
  assert.ok(new Set([0, 1, 2, 3, 4, 5].map(() => musicRound(-1, random).join())).size > 1);
  // Auch wenn der Zufall das zuletzt gespielte zuerst zöge
  assert.notEqual(musicRound(3, () => 0.999)[0], 3);
});

test('Nach jedem Stück 30–60 Sekunden Stille', () => {
  assert.deepEqual(MUSIC_PAUSE, { min: 30, max: 60 });
  assert.equal(musicPause(() => 0), 30);
  assert.ok(musicPause(() => 0.9999) <= 60 && musicPause(() => 0.9999) > 59);
  for (let i = 0; i < 100; i++) {
    const p = musicPause();
    assert.ok(p >= 30 && p <= 60, String(p));
  }
});

test('Geräusche: fünf Ereignisse und vier für die Fabrik, klein, mit Quelle und Lizenz', () => {
  assert.deepEqual(Object.keys(SOUNDS).sort(), ['aufstieg', 'bauen', 'blubbern', 'hacken', 'hammer', 'muenzen', 'saege', 'schriftrolle', 'verzaubern']);
  for (const [name, sound] of Object.entries(SOUNDS)) {
    assert.ok(existsSync(url(sound.file)), `${name}: ${sound.file}`);
    assert.ok(statSync(url(sound.file)).size < 150000, `${name}: klein`);
    assert.ok(sound.gain > 0 && sound.gain <= 1, `${name}: Grundlautstärke`);
    assert.ok(sources.includes(sound.file.split('/').pop()), `${name} steht in QUELLEN.md`);
  }
  assert.deepEqual(SOUNDS.blubbern.loop.map((t) => Math.round(t * 100) / 100), [0.2, 4.69], 'Blubbern als Schleife');
  for (const pack of ['Kenney-RPG-Audio-License.txt', 'Kenney-Music-Jingles-License.txt']) {
    assert.ok(readFileSync(url(`assets/klang/${pack}`), 'utf8').includes('Creative Commons Zero'), pack);
  }
  assert.ok(sources.includes('CC0') && !/CC-BY|\bNC\b/.test(sources), 'alles CC0');
});

test('Knöpfe sind still: kein Klicken mehr, die alten Klänge sind weg', () => {
  const press = readFileSync(url('src/ui/press.js'), 'utf8');
  assert.ok(!press.includes('sound.js') && !press.includes('Sound('), 'onPress spielt nichts ab');
  assert.ok(!existsSync(url('assets/kenney-ui/ui-audio')), 'click2 und switch20 sind entfernt');
  assert.ok(!existsSync(url('upload-klang')) && !existsSync(url('probe-klang')), 'Upload- und Probe-Ordner sind entfernt');
});

test('Zuordnung Gebäude → Geräusch (Tobias: „Zuordnung passt“)', () => {
  const bySound = {};
  for (const [type, def] of Object.entries(FACTORY_SOUNDS)) {
    assert.ok(BUILDINGS[type], `${type} gibt es`);
    assert.ok(SOUNDS[def.sound], `${type}: ${def.sound}`);
    if (buildings25([type]).length > 0) (bySound[def.sound] ??= []).push(type); // die Zuordnung bis Level 25
    if (def.loop) assert.ok(SOUNDS[def.sound].loop, `${type}: Schleife`);
    else assert.ok(def.every[0] > 0 && def.every[1] >= def.every[0], `${type}: Takt`);
  }
  for (const list of Object.values(bySound)) list.sort();
  assert.deepEqual(bySound, {
    hacken: ['holzfaeller'],
    saege: ['kunstschreinerei', 'saegewerk', 'zimmerei'],
    // v0.70.0: dazu die Schleiferei (sie schmiedet ihre Klingen selbst)
    // v0.76.0: dazu die Drahtzieherei, v0.77.0 die Gießerei
    hammer: ['drahtzieherei', 'feinschmiede', 'giesserei', 'schleiferei', 'schlosserei', 'schmiede'],
    // v0.73.0: dazu die Badestube (der Zuber blubbert)
    blubbern: ['badestube', 'elixierkueche', 'zauberkessel'],
  });
  for (const quiet of ['ofen', 'schmelzhuette', 'steinbruch', 'beet', 'lagerhaus', 'versandportal']) {
    if (BUILDINGS[quiet]) assert.equal(FACTORY_SOUNDS[quiet], undefined, `${quiet} bleibt still`);
  }
});

test('Fabrik-Geräusche: nur arbeitende Gebäude nahe der Mitte, je näher desto lauter, höchstens 4, von weitem still', () => {
  const b = (id, type, x, y) => ({ id, type, x, y, rot: 0 });
  // Schmiede 2 × 2: Mitte bei x + 1, y + 1
  const buildings = [
    b(1, 'schmiede', 9, 9), // Mitte (10, 10) – genau in der Bildmitte
    b(2, 'saegewerk', 12, 9), // 3 Felder daneben
    b(3, 'zauberkessel', 9, 13),
    b(4, 'holzfaeller', 5, 9),
    b(5, 'schlosserei', 15, 9),
    b(6, 'steinmetz', 9, 7), // klingt nicht
    b(7, 'schmiede', 40, 40), // zu weit weg
    b(8, 'zimmerei', 7, 9), // arbeitet nicht
  ];
  const working = (x) => x.id !== 8;
  const view = { x: 10, z: 10, distance: 12, far: 32 };
  const heard = factoryVoices(buildings, view, working);
  assert.equal(heard.length, FACTORY_HEAR.max, 'höchstens 4');
  assert.equal(heard[0].id, 1, 'das nächste zuerst');
  assert.ok(heard.every((h, i) => i === 0 || h.volume <= heard[i - 1].volume), 'nach Lautstärke');
  assert.ok(!heard.some((h) => [6, 7, 8].includes(h.id)), 'stumme, ferne und ruhende Gebäude nicht');
  assert.equal(heard.find((h) => h.id === 3).loop, true, 'Kessel blubbert als Schleife');
  assert.equal(heard.find((h) => h.id === 2).sound, 'saege');
  // Ganz nah ganz laut, zur Fern-Entfernung hin leiser, dort still
  assert.equal(zoomVolume(8, 32), 1);
  assert.ok(zoomVolume(25, 32) > 0 && zoomVolume(25, 32) < 1);
  assert.equal(zoomVolume(32, 32), 0);
  assert.deepEqual(factoryVoices(buildings, { ...view, distance: 33 }, working), [], 'von weitem (nur Statuslichter) still');
  const nearer = factoryVoices(buildings, { ...view, distance: 8 }, working)[0].volume;
  const farther = factoryVoices(buildings, { ...view, distance: 24 }, working)[0].volume;
  assert.ok(nearer > farther, `näher lauter (${nearer.toFixed(2)} > ${farther.toFixed(2)})`);
  assert.deepEqual(factoryVoices(buildings, view, () => false), [], 'nichts arbeitet – still');
});

test('Mitwirkende: alle Musiker und Quellen, auch wo CC0 es nicht verlangt', () => {
  const text = CREDITS.map((g) => `${g.title}: ${g.rows.join(' ')}`).join('\n');
  for (const name of ['RandomMind', 'The Cynic Project', 'Pro Sensory (Alex McCulloch)', 'jkjkke', 'Kenney', 'Brian MacIntosh', 'BigSoundBank', 'rubberduck', 'three.js']) {
    assert.ok(text.includes(name), name);
  }
  assert.ok(!text.includes('Tobias'), 'Tobias: „mein Name nicht nötig“');
  assert.ok(CREDITS_NOTE.includes('CC0') && CREDITS_NOTE.includes('MIT'));
  assert.ok(readFileSync(url('index.html'), 'utf8').includes('id="menu-credits"'), 'im Menü ☰');
});

test('Neuigkeiten sagen einmal, wo man Musik und Geräusche leiser stellt', () => {
  const note = soundNewsNote();
  assert.ok(note.startsWith('Neu: Musik und Geräusche'));
  assert.ok(note.includes('☰ → „🔊 Audio“'));
});
