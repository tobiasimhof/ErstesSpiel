// Menü ☰ → „🔊 Audio“. v0.48.0: Klänge an/aus und Lautstärke.
// v0.66.0 (Tobias, Chat 36): zwei Bereiche – „🎵 Musik“ und „🔊 Geräusche“, je
// an/aus und ein Regler; beim ersten Start an, aber leise (Musik 30 %,
// Geräusche 50 %). Die Einstellung gilt für das Gerät (sound.js), nicht für
// den Spielstand.

import { audioSettings, playSound, setAudio } from './sound.js';

// Die zwei Bereiche: Schalter, Lautstärke, Name im Fenster
const PARTS = [
  { id: 'music', on: 'music', volume: 'musicVolume', icon: '🎵', name: 'Musik' },
  { id: 'sound', on: 'sounds', volume: 'soundVolume', icon: '🔊', name: 'Geräusche' },
];

export function createAudioWindow({ panels }) {
  function open() {
    panels.showModal((box, { el, makeButton }) => {
      box.append(el('h2', null, '🔊 Audio'));
      box.append(el('p', 'modal-meta', 'Musik mit Pausen zwischen den Stücken; Geräusche bei Ereignissen und von arbeitenden Gebäuden, wenn du heranzoomst. Die Einstellung gilt für dieses Gerät.'));

      for (const part of PARTS) {
        const row = el('div', 'audio-row');
        row.dataset.part = part.id;
        const toggle = makeButton({
          label: '',
          key: `audio-${part.id}-toggle`,
          onClick: () => {
            setAudio({ [part.on]: !audioSettings()[part.on] });
            refresh();
            if (part.id === 'sound' && audioSettings().sounds) playSound('bauen'); // gleich hören, wie es klingt
          },
        });
        toggle.id = `audio-${part.id}-toggle`;
        toggle.classList.add('audio-toggle');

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
        box.append(row);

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
        refresh();
      }
    });
  }
  return { open };
}
