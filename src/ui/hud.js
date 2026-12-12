// Obere Leiste: Gold, Laden-Level und Menü ☰ (mit Vollbild und Versionsnummer).
// v0.53.0: aufgeräumt – Bilder pro Sekunde nur im Testmodus, Vollbild und
// Versionsnummer im Menü (Tobias, Chat 31: „Dann können oben gerne die
// Buttons weg, die du vorgeschlagen hast“).
// v0.67.0 (Tobias, Chat 37): Das Menü ☰ ist ein Fenster in der Mitte – „das
// Main Menu quasi ebenfalls in der mitte … statt dass es am rand wie ein
// fenster aufgeht“: links Einstellungen (Musik, Geräusche, Vollbild als
// Schalter), rechts Spielstand, unten Mitwirkende, Testmodus, Version.

import { canLevelUp } from '../core/levels.js';
import { isMagicOpen } from '../core/magic.js';
import { canDeliver, levelQuests, questsDone } from '../core/quests.js';
import { onBackdropPress, onPress } from './press.js';

const numberFormat = new Intl.NumberFormat('de-DE');

export function createHud({ version, onNewGame, onToggleTestMode, onTestPack, onLevel, onMagic, onSaveFile, onLoadFile, onStressTest, onMenuOpen, onCredits, stressTest = false }) {
  const gold = document.getElementById('hud-gold');
  const goldGain = document.getElementById('hud-gold-gain');
  const testPackButton = document.getElementById('menu-test-pack');
  let lastSaleId = null;
  const level = document.getElementById('hud-level');
  const levelButton = document.getElementById('btn-level');
  const levelReady = document.getElementById('hud-level-ready');
  const questReady = document.getElementById('hud-quest-ready');
  const xpFill = document.getElementById('hud-xp-fill');
  const menuButton = document.getElementById('btn-menu');
  const menu = document.getElementById('menu');
  const speedBadge = document.getElementById('hud-speed');
  const fpsBadge = document.getElementById('hud-fps');
  const testModeButton = document.getElementById('menu-test-mode');

  // v0.53.0: klein unten im Menü – so sieht man weiter, welche Version live ist
  document.getElementById('menu-version').textContent = `Version ${version}`;

  function closeMenu() {
    menu.hidden = true;
  }
  function openMenu() {
    onMenuOpen?.();
    fullscreenLabel();
    menu.hidden = false;
  }
  // Laden-Level antippen öffnet das Level-Fenster (v0.9.0)
  onPress(levelButton, () => {
    closeMenu();
    onLevel();
  });
  onPress(menuButton, () => (menu.hidden ? openMenu() : closeMenu()));
  onPress(document.getElementById('menu-close'), closeMenu);
  onBackdropPress(menu, closeMenu); // daneben tippen schließt
  // v0.65.0: Knopf „✨“ öffnet den Zauberturm (ab Level 20)
  const magicButton = document.getElementById('btn-magic');
  onPress(magicButton, () => {
    closeMenu();
    onMagic?.();
  });
  onPress(testModeButton, () => {
    closeMenu();
    onToggleTestMode();
  });
  onPress(testPackButton, () => {
    closeMenu();
    onTestPack();
  });
  // v0.39.0: Belastungstest (nur im Testmodus) – mit Hinweis und „Beenden“
  const stressButton = document.getElementById('menu-stress');
  onPress(stressButton, () => {
    closeMenu();
    onStressTest();
  });
  document.getElementById('stress-banner').hidden = !stressTest;
  onPress(document.getElementById('stress-exit'), () => {
    location.href = 'index.html';
  });
  // v0.22.0: Spielstand als Datei sichern und laden
  onPress(document.getElementById('menu-save-file'), () => {
    closeMenu();
    onSaveFile();
  });
  onPress(document.getElementById('menu-load-file'), () => {
    closeMenu();
    onLoadFile();
  });
  onPress(document.getElementById('menu-new-game'), () => {
    closeMenu();
    onNewGame();
  });
  // v0.66.0: alle, die an Musik, Klängen und Modellen mitgewirkt haben
  onPress(document.getElementById('menu-credits'), () => {
    closeMenu();
    onCredits?.();
  });
  // Vollbild (Android/PC), seit v0.53.0 im Menü, seit v0.67.0 als Schalter im
  // Fenster (Tobias: „dann geht das fenster auf und ich kann im fenster dann auf
  // vollbild stellen“) – das Fenster bleibt dabei offen. Ohne Vollbild-Funktion
  // (z. B. iPhone) wird der Schalter ausgeblendet.
  const fullscreenButton = document.getElementById('menu-fullscreen');
  function fullscreenLabel() {
    const on = Boolean(document.fullscreenElement);
    fullscreenButton.textContent = `⛶ Vollbild: ${on ? 'an' : 'aus'}`;
    fullscreenButton.classList.toggle('primary', on);
  }
  if (document.fullscreenEnabled) {
    fullscreenLabel();
    document.addEventListener('fullscreenchange', fullscreenLabel);
    onPress(fullscreenButton, async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else {
          await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
          await screen.orientation?.lock?.('landscape').catch(() => {});
        }
      } catch {
        // Vollbild wurde vom Browser abgelehnt – das Spiel läuft trotzdem weiter.
      }
      fullscreenLabel(); // gleich zeigen, nicht erst beim nächsten Bild
    });
  } else {
    fullscreenButton.hidden = true;
  }

  return {
    update(state) {
      gold.textContent = numberFormat.format(state.gold);
      level.textContent = String(state.shopLevel);
      // Alle Aufträge erledigt und genug Gold: ⬆ zeigt, dass man aufsteigen kann
      const ready = canLevelUp(state);
      levelReady.hidden = !ready;
      levelButton.classList.toggle('ready', ready);
      // v0.13.0: ❗ – der aktuelle Auftrag lässt sich abgeben; dazu eine
      // kleine Leiste unten im Knopf – seit v0.56.0 die erledigten Aufträge
      // („1 von 4“) statt der Erfahrung
      questReady.hidden = ready || !canDeliver(state);
      const total = levelQuests(state.shopLevel).length;
      xpFill.style.width = `${total > 0 ? (questsDone(state) / total) * 100 : 100}%`;
      magicButton.hidden = !isMagicOpen(state);
      // Neuer Verkauf an einen Kunden: kurz „+36“ neben dem Gold zeigen.
      const sale = state.market.sales[0];
      const id = sale?.id ?? 0;
      if (lastSaleId !== null && id > lastSaleId) {
        goldGain.textContent = `+${numberFormat.format(sale.gold)}`;
        goldGain.classList.remove('show');
        void goldGain.offsetWidth; // Animation neu starten
        goldGain.classList.add('show');
      }
      lastSaleId = id;
    },
    setTestMode(on, factor) {
      testModeButton.textContent = `⏩ Testmodus: ${on ? 'an' : 'aus'} (Zeit ×${factor})`;
      speedBadge.textContent = `⏩ ×${factor}`;
      speedBadge.hidden = !on;
      fpsBadge.hidden = !on && !stressTest; // v0.53.0: nur im Testmodus (und im Belastungstest)
      testPackButton.hidden = !on;
      stressButton.hidden = !on || stressTest;
    },
    // v0.21.0 (Belastungstest): Bilder pro Sekunde, nur im Testmodus und im Belastungstest zu sehen
    setFps(fps) {
      fpsBadge.textContent = `🎞️ ${Math.round(fps)} Bilder/s`;
    },
    closeMenu,
    isMenuOpen: () => !menu.hidden,
  };
}
