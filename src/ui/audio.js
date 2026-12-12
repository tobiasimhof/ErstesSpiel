// Musik und Geräusche im Menü ☰. v0.48.0: Klänge an/aus und Lautstärke.
// v0.66.0 (Tobias, Chat 36): zwei Bereiche – „🎵 Musik“ und „🔊 Geräusche“, je
// an/aus und ein Regler; beim ersten Start an, aber leise (Musik 30 %,
// Geräusche 50 %). Die Einstellung gilt für das Gerät (sound.js), nicht für
// den Spielstand.
// v0.67.0 (Tobias, Chat 37): direkt im Menü-Fenster statt in einem eigenen
// Fenster – ein Antippen weniger.

import { audioSettings, playSound, setAudio } from './sound.js';
import { onPress } from './press.js';

// Die zwei Bereiche: Schalter, Lautstärke, Name
const PARTS = [
  { id: 'music', on: 'music', volume: 'musicVolume', icon: '🎵', name: 'Musik' },
  { id: 'sound', on: 'sounds', volume: 'soundVolume', icon: '🔊', name: 'Geräusche' },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Baut die zwei Zeilen in container; refresh() zeigt die gespeicherte Einstellung.
export function createAudioControls(container) {
  const refreshers = [];
  for (const part of PARTS) {
    const row = el('div', 'audio-row');
    row.dataset.part = part.id;
    const toggle = el('button', 'audio-toggle');
    toggle.type = 'button';
    toggle.id = `audio-${part.id}-toggle`;
    onPress(toggle, () => {
      setAudio({ [part.on]: !audioSettings()[part.on] });
      refresh();
      if (part.id === 'sound' && audioSettings().sounds) playSound('bauen'); // gleich hören, wie es klingt
    });

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.id = `audio-${part.id}-volume`;
    slider.min = '0';
    slider.max = '100';
    slider.step = '10';
    slider.setAttribute('aria-label', `Lautstärke ${part.name}`);
    slider.addEventListener('input', () => {
      setAudio({ [part.volume]: Number(slider.value) / 100 });
      refresh();
    });
    // Geräusche: beim Loslassen einmal zur Probe
    if (part.id === 'sound') slider.addEventListener('change', () => playSound('bauen'));
    const value = el('span', 'audio-volume-text');
    row.append(toggle, slider, value);
    container.append(row);

    function refresh() {
      const s = audioSettings();
      const on = s[part.on];
      const volume = Math.round(s[part.volume] * 100);
      toggle.textContent = `${on ? part.icon : '🔇'} ${part.name}: ${on ? 'an' : 'aus'}`;
      toggle.classList.toggle('primary', on);
      slider.value = String(volume);
      value.textContent = `${volume} %`;
      row.classList.toggle('off', !on);
    }
    refreshers.push(refresh);
    refresh();
  }
  return {
    refresh() {
      for (const r of refreshers) r();
    },
  };
}
