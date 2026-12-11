// v0.66.0 (Tobias, Chat 36): Menü ☰ → „📜 Mitwirkende“ – alle Namen, auch wo
// CC0 sie nicht verlangt (Quellen in assets/klang/QUELLEN.md). CREDITS ist
// reiner Inhalt (in node testbar), das Fenster zeigt ihn.

export const CREDITS = [
  {
    icon: '🎵',
    title: 'Musik',
    rows: [
      "„The Bard's Tale“ – RandomMind",
      '„A New Town“ – The Cynic Project (pixelsphere.org, cynicmusic.com)',
      '„Frets“ – Pro Sensory (Alex McCulloch)',
      '„dream“ – jkjkke',
    ],
  },
  {
    icon: '🔊',
    title: 'Klänge',
    rows: [
      'Kenney (kenney.nl): Music Jingles, RPG Audio',
      'Brian MacIntosh: Metal Impact Sounds',
      'BigSoundBank.com: Handsäge',
      'rubberduck: 30 CC0 SFX loops',
    ],
  },
  {
    icon: '🏰',
    title: 'Modelle und Oberfläche',
    rows: ['Kenney (kenney.nl): Fantasy Town Kit, Castle Kit, Factory Kit, UI Pack Adventure'],
  },
  {
    icon: '🧊',
    title: '3D',
    rows: ['three.js'],
  },
];

export const CREDITS_NOTE = 'Alle Stücke, Klänge und Modelle sind CC0 (gemeinfrei), three.js steht unter der MIT-Lizenz. Danke an alle!';

export function createCreditsWindow({ panels }) {
  function open() {
    panels.showModal((box, { el }) => {
      box.append(el('h2', null, '📜 Mitwirkende'));
      const list = el('ul', 'credits-list');
      for (const group of CREDITS) {
        const item = el('li');
        item.append(el('b', null, `${group.icon} ${group.title}`), el('span', null, group.rows.join(' · ')));
        list.append(item);
      }
      box.append(list, el('p', 'modal-meta', CREDITS_NOTE));
    });
  }
  return { open };
}
