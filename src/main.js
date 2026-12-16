// Einstiegspunkt: lädt den Spielstand und verbindet Spielregeln, Kamera,
// Eingabe, Anzeige und Speichern.

import { VERSION } from './version.js';
import { beltAt, buildingAt, createNewGame, isOwned } from './core/state.js';
import { placeBuilding } from './core/buildings.js';
import { applyBeltPath, buildBeltPath, extendTrace } from './core/belts.js';
import { buildingPorts, footprintSize } from './core/geometry.js';
import { createStressFactory } from './core/belastungstest.js';
import { TICK, simulate, tick } from './core/sim.js';
import { attachInput } from './ui/input.js';
import { createHud } from './ui/hud.js';
import { createAudioControls } from './ui/audio.js';
import { createCreditsWindow } from './ui/credits.js';
import { audioDebug, audioStored, audioTest, playSound, setAudio, startAudio } from './ui/sound.js';
import { createFactorySound } from './ui/factorySound.js';
import { createPanels } from './ui/panels.js';
import { createBuildBar } from './ui/buildbar.js';
import { createController } from './ui/controller.js';
import { createShopView } from './ui/shop.js';
import { createWarehouseView } from './ui/warehouse.js';
import { applyTestPack } from './core/market.js';
import { COUNTERS, TEST_PACK } from './core/data/shop.js';
import { ITEMS } from './core/data/items.js';
import { LAND } from './core/data/land.js';
import { currentQuest, levelQuests } from './core/quests.js';
import { storageCapacity } from './core/shop.js';
import { createLevelView } from './ui/levels.js';
import { createMagicView } from './ui/magic.js';
import { numberFormat } from './ui/format.js';
import { redrawItemIcons } from './ui/itemArt.js';
import {
  GAME_SLOT,
  STRESS_SLOT,
  clearGame,
  loadGame,
  loadSettings,
  rememberLoadedFile,
  replaceGame,
  saveGame,
  saveSettings,
  takeLoadedFile,
  useSaveSlot,
} from './ui/storage.js';
import { createBackup } from './ui/backup.js';
import { OFFLINE } from './core/data/offline.js';
import { catchUpProgress, extendCatchUp, offlineReport, runCatchUp, startCatchUp } from './core/offline.js';
import { createOfflineView } from './ui/offline.js';
import { onPress } from './ui/press.js';
import { createLoadingScreen } from './ui/loading.js';
import { createLetterView } from './ui/letter.js';
import { bailoutLetter, brokenSaveLetter, levelUpLetter, moreLandNote, newsLetter, soundNewsNote } from './ui/letters.js';
import { openNameWindow } from './ui/name.js';
import { hasPlayerName, setPlayerName } from './core/player.js';
import { createTutorialView } from './ui/tutorial.js';
import { createTalkView } from './ui/talk.js';
import { questTalk, teacherTalk } from './core/data/story.js';
import { lessonAt, tutorialStep } from './core/tutorial.js';
import { GUIDES } from './core/data/tutorial.js';

// v0.54.0: ein Spiel in 3D – die 2D-Welt ist weg (Tobias, Chat 31: „die 2D
// Welt komplett zu löschen, weil ich sie gar nicht mehr spiele und das 3D game,
// das eigentliche Game geworden ist“). Der Spielstand bleibt auf dem Platz des
// früheren 3D-Tests (GAME_SLOT); alte Links mit ?ansicht=2d öffnen das Spiel.
useSaveSlot(GAME_SLOT);

// v0.39.0: Belastungstest (Tobias, Chat 25) – index.html?belastungstest=1
// zeigt eine voll bebaute Fabrik (Level 13, 46 × 38), um die Bilder pro
// Sekunde abzulesen. Sie wird nie gespeichert; dazu ein eigener Speicherplatz,
// damit auch „Neues Spiel“ oder „Laden“ keinen echten Spielstand berühren.
const STRESS_TEST = new URLSearchParams(location.search).has('belastungstest');
if (STRESS_TEST) useSaveSlot(STRESS_SLOT);

const loaded = STRESS_TEST ? { status: 'none' } : loadGame();
// v0.72.0: Ein neues Spiel beginnt mit dem alten Sägewerk (Story, Tobias, Chat 42)
const state = STRESS_TEST ? createStressFactory() : loaded.status === 'ok' ? loaded.state : createNewGame(undefined, { oldSawmill: true });

const canvas = document.getElementById('game');
const ui = { mode: 'normal', selected: null, ghost: null, beltPreview: null, simAlpha: 0 };
const settings = loadSettings();
const TEST_SPEED = 10;
// v0.50.0: Ladebildschirm (steht schon in index.html) – der Balken zeigt erst
// die Modelle, dann das Nachholen der verpassten Zeit (siehe boot() unten).
const loading = createLoadingScreen();
const view3d = await start3d();
const panels = createPanels();
// v0.51.0: Neuigkeiten als Schriftrolle (Aufstieg, Neues nach Updates, Geschenk des Händlers)
const letters = createLetterView();

// v0.34.0: Lädt three.js und Kenneys Modelle – seit v0.50.0 mit dem Balken
// des Ladebildschirms. Klappt das nicht, bleibt eine Meldung stehen.
async function start3d() {
  window.__loading3d = true;
  loading.setProgress(0.02, 'Lädt die Werkstätten …');
  try {
    const { createView3d } = await import('./view3d/view3d.js');
    const view = await createView3d({
      canvas,
      onProgress(done, total) {
        loading.setProgress(0.05 + 0.8 * (done / total), 'Lädt die Werkstätten …');
      },
    });
    loading.setProgress(0.85, 'Baut die Fabrik auf …');
    return view;
  } catch (err) {
    loading.setProgress(0, '⚠️ Das Spiel konnte nicht laden. Bitte neu laden.');
    throw err;
  } finally {
    window.__loading3d = false;
  }
}

let needsDraw = true;
const requestDraw = () => {
  needsDraw = true;
};

// ---------- Speichern ----------

let saveTimer = null;
let resetting = false;
// v0.14.0: Läuft das Nachrechnen der verpassten Zeit, wird nicht gespeichert –
// sonst stünde im Spielstand eine neue Uhrzeit zu einer alten Fabrik. Der
// alte Spielstand bleibt; beim nächsten Öffnen wird von dort nachgerechnet.
let catchUpJob = null;
function saveNow() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (!resetting && !catchUpJob && !STRESS_TEST) saveGame(state);
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 400);
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveNow();
});
window.addEventListener('pagehide', saveNow);
// Die Fabrik läuft ständig, deshalb zusätzlich regelmäßig speichern.
setInterval(saveNow, 10000);

function onChange() {
  hud.update(state);
  requestDraw();
  scheduleSave();
}

// v0.22.0: Vor dem Neuanfang fragen, ob die Fabrik erst gesichert werden soll.
async function newGame() {
  const choice = await panels.confirm({
    title: 'Neues Spiel starten?',
    text: 'Deine Fabrik wird gelöscht und du beginnst von vorn. Willst du sie behalten, sichere sie vorher als Datei.',
    okLabel: 'Neues Spiel',
    danger: true,
    altLabel: '💾 Erst sichern',
  });
  if (choice === 'alt') {
    if (!(await backup.save())) return;
    const ok = await panels.confirm({
      title: 'Gesichert – jetzt neues Spiel starten?',
      text: 'Deine Fabrik liegt jetzt als Datei vor. Mit „📂 Spielstand laden“ im Menü holst du sie zurück.',
      okLabel: 'Neues Spiel',
      danger: true,
    });
    if (!ok) return;
  } else if (choice !== true) return;
  resetting = true;
  clearTimeout(saveTimer);
  clearGame();
  location.reload(); // v0.50.0: der Ladebildschirm fragt dann nach dem Namen (der bisherige steht schon drin)
}

// v0.50.0: Name setzen – im Spielstand und für das Gerät gemerkt (damit ihn
// „Neues Spiel“ schon ins Feld schreibt)
function applyName(name) {
  if (!setPlayerName(state, name)) return;
  settings.lastName = state.playerName;
  saveSettings(settings);
  onChange();
  saveNow();
}

// v0.22.0: Spielstand als Datei sichern und laden. Beim Laden ersetzt die
// Datei den Spielstand im Browser, dann startet die Seite neu und holt – wie
// beim normalen Öffnen – die Zeit seit dem Sichern nach.
const backup = createBackup({
  panels,
  getState: () => state,
  isBusy: () => Boolean(catchUpJob),
  onReplace(text, fileName) {
    saveNow(); // damit die Sicherheitskopie des jetzigen Spielstands aktuell ist
    resetting = true;
    clearTimeout(saveTimer);
    if (!replaceGame(text)) {
      resetting = false;
      panels.toast('Laden hat nicht geklappt – der Browser lässt nichts speichern.', 5000);
      return;
    }
    rememberLoadedFile(fileName);
    location.reload();
  },
});

// ---------- Oberfläche ----------

function toggleTestMode() {
  settings.testMode = !settings.testMode;
  saveSettings(settings);
  hud.setTestMode(settings.testMode, TEST_SPEED);
  panels.toast(settings.testMode ? `Testmodus an: Zeit läuft ${TEST_SPEED}-mal schneller.` : 'Testmodus aus: normale Zeit.');
}

function testPack() {
  applyTestPack(state);
  onChange();
  controller.refresh();
  panels.toast(
    `Testpaket: ${numberFormat.format(TEST_PACK.gold)} Gold und von jeder freigeschalteten Ware ${TEST_PACK.each} Stück (Kombi-Teile je ${TEST_PACK.eachAdvanced}) ins Laden-Lager gelegt.`,
  );
}

// ---------- Laden-Level (v0.9.0) ----------

function onLevelUp({ level, gift, moreLand }) {
  // v0.27.0: Bringt das Level mehr Fläche, zeigt die Karte die ganze Welt –
  // so sieht man die neuen Schilder „＋ Fläche kaufen“ am Rand.
  // v0.54.0: erst die neue Weltgröße an die Kamera geben – sonst begrenzt sie
  // das Herauszoomen noch auf die alte Welt (der Browser-Test fand das in 3D)
  if (moreLand) {
    view3d.cam.setBounds(state.world);
    view3d.cam.fitRect(state.world, { padBottom: buildBar.bottomCover() });
  }
  onChange();
  buildBar.updateCosts(state);
  playSound('aufstieg'); // v0.66.0
  // v0.51.0: als Schriftrolle von Hilde (Bauabschnitt, Neues, Geschenk – ab
  // Level 11 keins mehr –, mehr Fläche, erster Auftrag) statt als Meldung unten
  // v0.72.0: Danach spricht der Meister des Levels selbst (Tobias, Chat 42)
  // v0.75.0: Kommt er neu, bietet er seine Lehrstunde an
  letters.show({ ...levelUpLetter(state, { level, gift, moreLand }), onRead: () => talk.show(teacherTalk(level), { onDone: () => offerLesson(level) }) });
}

// v0.75.0: „🎓 Zeig’s mir“ oder „Kann ich schon“ – nur, wenn gerade keine
// andere Führung läuft (sonst steht die Lehrstunde in der Chronik)
function offerLesson(level) {
  const key = lessonAt(level);
  const lesson = key ? GUIDES[key] : null;
  if (!lesson || state.tutorial) return;
  const choices = [
    { id: 'ja', label: '🎓 Zeig’s mir' },
    { id: 'nein', label: 'Kann ich schon' },
  ];
  talk.show([{ who: lesson.who, text: lesson.offer, choices }], {
    onDone(choice) {
      if (choice === 'ja') tutorial.startGuide(key);
      else talk.show([{ who: lesson.who, text: lesson.decline }]);
    },
  });
}
// v0.13.0: Auftrag abgegeben
// v0.15.0: oder mit dem Test-Knopf als erledigt gewertet (skipped)
// v0.56.0: ohne Erfahrung (zählt nur noch im Hintergrund)
function onQuestDone({ gold, skipped }) {
  onChange();
  // v0.72.0: Gespräch zum nächsten Auftrag (Jakobs Stäbe, Hildes „Du bleibst
  // doch?“) – es kommt, sobald kein Fenster mehr offen ist (showQuestTalk)
  const next = questTalk(state.shopLevel, state.quest.index);
  if (next) pendingQuestTalk = next;
  if (!skipped) playSound('muenzen'); // v0.66.0
  panels.toast(
    skipped
      ? 'Test: Auftrag als erledigt gewertet – keine Waren, kein Gold.'
      : `Auftrag erledigt: +${numberFormat.format(gold)} Gold.`,
    3000,
  );
}
const levelView = createLevelView({
  state,
  panels,
  onLevelUp,
  onQuestDone,
  onTutorial: () => tutorial.restart(),
  onLesson: (key) => tutorial.startLesson(key), // v0.75.0: Lehrstunde aus der Chronik
});
function openLevel() {
  controller.closeInfo();
  levelView.open();
  tutorial.note('level'); // v0.52.0: letzter Schritt der Einführung
}
// v0.65.0: Techbaum des Magiers – Knopf „✨“ oben ab Level 20 (Tobias, Chat 34)
const magicView = createMagicView({ state, panels, onChange });
function openMagic() {
  controller.closeInfo();
  magicView.open();
}

// v0.67.0: Musik und Geräusche stehen direkt im Menü-Fenster
const audioControls = createAudioControls(document.getElementById('menu-audio'));
const creditsWindow = createCreditsWindow({ panels });
const hud = createHud({
  version: VERSION,
  // v0.67.0: Menü ☰ als Fenster in der Mitte
  onMenuOpen: () => {
    controller.closeInfo();
    audioControls.refresh();
  },
  // v0.66.0: Menü ☰ → „📜 Mitwirkende“
  onCredits: () => {
    controller.closeInfo();
    creditsWindow.open();
  },
  onNewGame: newGame,
  onToggleTestMode: toggleTestMode,
  onTestPack: testPack,
  onLevel: () => openLevel(),
  onMagic: () => openMagic(),
  onSaveFile: () => {
    controller.closeInfo();
    backup.save();
  },
  onLoadFile: () => backup.pickFile(),
  // v0.39.0: Belastungstest – erst speichern, dann die volle Fabrik zeigen
  onStressTest: () => {
    saveNow();
    location.href = 'index.html?belastungstest=1';
  },
  stressTest: STRESS_TEST,
});
hud.setTestMode(Boolean(settings.testMode), TEST_SPEED);

// v0.34.0: Ausschnitt beim Öffnen – die Gebäude in der Mitte,
// mit Platz drumherum (mindestens 16 × 10 Felder, höchstens die Welt)
function startRect3d() {
  const p = state.plot;
  const w = state.world;
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const b of state.buildings) {
    x0 = Math.min(x0, b.x);
    y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + 2);
    y1 = Math.max(y1, b.y + 2);
  }
  if (!Number.isFinite(x0)) return { ...p };
  const grow = (a, b, min, lo, hi) => {
    let from = a - 3;
    let to = b + 3;
    if (to - from < min) {
      const extra = (min - (to - from)) / 2;
      from -= extra;
      to += extra;
    }
    from = Math.max(lo, from);
    to = Math.min(hi, to);
    return [from, to];
  };
  const [rx0, rx1] = grow(x0, x1, 16, w.x, w.x + w.width);
  const [ry0, ry1] = grow(y0, y1, 10, w.y, w.y + w.height);
  return { x: rx0, y: ry0, width: rx1 - rx0, height: ry1 - ry0 };
}

// Die Knöpfe rufen den Controller erst beim Antippen auf, daher darf er
// danach erzeugt werden.
let controller = null;
const buildBar = createBuildBar({
  panels,
  onShop: () => controller.openShop(hud),
  onOpenMenu: () => controller.openMenu(),
  onSelectTool: (tool) => controller.selectTool(tool),
  onConfirm: () => controller.confirmTool(),
  onRotate: () => controller.rotateTool(),
  onCancel: () => controller.cancelTool(),
  onAreaMove: () => controller.areaMoveTool(),
  onAreaCopy: () => controller.areaCopyTool(),
  onAreaErase: () => controller.areaEraseTool(),
  // v0.18.0: Der zuletzt geöffnete Reiter bleibt gemerkt (v0.61.0: der Bereich im Katalog).
  initialTab: settings.buildTab,
  onTabChange(tab) {
    settings.buildTab = tab;
    saveSettings(settings);
  },
});
const shopView = createShopView({
  state,
  panels,
  onChange,
  onEvent: (event) => tutorial.note(event),
  // v0.50.0: „✏️“ neben „Tobias' Laden“ – danach wieder in den Laden
  onRename(tab) {
    openNameWindow({
      panels,
      initial: state.playerName,
      onDone(name) {
        applyName(name);
        shopView.open(tab);
        panels.toast(`Dein Laden heißt jetzt „${shopView.title()}“.`, 3000);
      },
    });
  },
});
const offlineView = createOfflineView({ panels, getName: () => state.playerName });
const warehouseView = createWarehouseView({ state, panels, onChange });
controller = createController({
  state,
  camera: view3d.cam,
  ui,
  panels,
  buildBar,
  shopView,
  warehouseView,
  onChange,
  requestDraw,
  // v0.34.0: Die Steuerung fragt die 3D-Kamera, welches Feld unter dem Finger liegt
  tileAt: (x, y) => view3d.cam.tileAt(x, y),
  panScreen: (dx, dy) => view3d.cam.panBy(dx, dy),
  onEvent: (event) => tutorial.note(event),
});
buildBar.setMode('normal');

// v0.72.0: Sprechblase (Vorspann, Jakob, Meister nach dem Aufstieg)
const talk = createTalkView({ state, getInitialName: () => settings.lastName ?? '', onName: applyName, onFocus: glideToBuilding });

// v0.52.0: Einführung mit Bürgermeisterin Hilde – Fenster, Pfeil und Ring
const tutorial = createTutorialView({ state, ui, panels, letters, talk, buildingRect, onChange });

// v0.72.0: Das Gespräch zum nächsten Auftrag wartet, bis kein Brief, kein
// Fenster und keine Führung mehr offen ist; ist man inzwischen weiter, fällt
// es weg. Danach beginnt ggf. eine Lektion (Jakobs „Stäbe“).
let pendingQuestTalk = null;
function showQuestTalk() {
  const next = pendingQuestTalk;
  if (!next) return;
  if (state.shopLevel !== next.level || state.quest.index !== next.quest) {
    pendingQuestTalk = null;
    return;
  }
  if (state.tutorial || talk.isOpen() || letters.isOpen() || !document.getElementById('modal').hidden) return;
  pendingQuestTalk = null;
  talk.show(next.talk, { onDone: () => next.guide && tutorial.startGuide(next.guide) });
}

// v0.72.0: Im Vorspann gleitet die Kamera langsam zum alten Sägewerk und
// kommt dabei etwas näher (höchstens bis GLIDE_DISTANCE)
const GLIDE_DISTANCE = 18;
let glide = null;
function glideToBuilding(type) {
  const b = state.buildings.find((item) => item.type === type) ?? state.buildings[0];
  if (!b) return;
  const size = footprintSize(b.type, b.rot);
  const to = { x: b.x + size.width / 2, z: b.y + size.height / 2 };
  const cam = view3d.cam;
  to.distance = Math.min(cam.distance, GLIDE_DISTANCE);
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    cam.target.set(to.x, 0, to.z);
    cam.distance = to.distance;
    cam.clamp();
    return;
  }
  glide = { from: { x: cam.target.x, z: cam.target.z, distance: cam.distance }, to, start: performance.now(), ms: 2600 };
}
function glideStep(now) {
  if (!glide) return;
  const t = Math.min(1, Math.max(0, (now - glide.start) / glide.ms));
  const e = t * t * (3 - 2 * t);
  view3d.cam.target.set(glide.from.x + (glide.to.x - glide.from.x) * e, 0, glide.from.z + (glide.to.z - glide.from.z) * e);
  view3d.cam.distance = glide.from.distance + (glide.to.distance - glide.from.distance) * e;
  view3d.cam.clamp();
  if (t >= 1) glide = null;
}

// Wo ein Gebäude (oder ein Feld) auf dem Bildschirm liegt (Seite) – für Hildes
// Pfeil und Ring: die Ecken am Boden und in Haushöhe; null, wenn es nicht im
// Bild ist.
const HOUSE_HEIGHT = 1.3;
function buildingRect(b, { width, height }, lift = HOUSE_HEIGHT) {
  const r = canvas.getBoundingClientRect();
  const points = [];
  for (const [x, y] of [
    [b.x, b.y],
    [b.x + width, b.y],
    [b.x, b.y + height],
    [b.x + width, b.y + height],
  ]) {
    for (const h of [0, lift]) {
      const p = view3d.cam.screenOf(x, h, y);
      if (!p.visible) return null;
      points.push(p);
    }
  }
  const left = Math.max(0, Math.min(...points.map((p) => p.x)));
  const right = Math.min(r.width, Math.max(...points.map((p) => p.x)));
  const top = Math.max(0, Math.min(...points.map((p) => p.y)));
  const bottom = Math.min(r.height, Math.max(...points.map((p) => p.y)));
  if (right - left < 4 || bottom - top < 4) return null;
  return { left: r.left + left, top: r.top + top, right: r.left + right, bottom: r.top + bottom };
}
panels.setInfoCloseHandler(() => controller.closeInfo());

attachInput(canvas, {
  onTap: (x, y) => controller.onTap(x, y),
  onDragStart: (x, y) => controller.onDragStart(x, y),
  onDragMove: (x, y, dx, dy) => controller.onDragMove(x, y, dx, dy),
  onDragEnd: (x, y) => controller.onDragEnd(x, y),
  onDragCancel: () => controller.onDragCancel(),
  onPan(dx, dy) {
    view3d.cam.panBy(dx, dy);
    requestDraw();
  },
  onZoom(x, y, factor) {
    view3d.cam.zoomAt(x, y, factor);
    requestDraw();
  },
  // v0.34.0: zwei Finger umeinander drehen die Kamera
  onRotate: (angle) => view3d.cam.rotate(angle),
  // v0.67.0: beim Wischen verschwinden die Knöpfe unten, in Ruhe kommen sie wieder
  onGesture: (active) => buildBar.setSwiping(active),
});

// v0.34.0: Knöpfe ⟲ ⟳ (oben links) und Tasten Q/E drehen die Kamera um 45°.
onPress(document.getElementById('btn-turn-left'), () => view3d.turn(-1));
onPress(document.getElementById('btn-turn-right'), () => view3d.turn(1));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (hud.isMenuOpen()) hud.closeMenu();
    else controller.back();
  }
  // v0.11.0 (Tobias spielt mit Tastatur am Tablet): R dreht die Vorschau beim
  // Bauen und Verschieben, sonst das ausgewählte Gebäude oder Band.
  // Strg+R (neu laden) bleibt, wie es ist.
  const typing = event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]');
  if (event.key.toLowerCase() === 'r' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.repeat && !typing) {
    if (controller.rotateKey()) event.preventDefault();
  }
  // v0.34.0: Q/E drehen die Kamera
  const key = event.key.toLowerCase();
  if ((key === 'q' || key === 'e') && !event.ctrlKey && !event.metaKey && !event.altKey && !typing) {
    view3d.turn(key === 'q' ? -1 : 1);
    event.preventDefault();
  }
});

// v0.10.2: Zurück aus dem Hintergrund (z. B. App minimiert) – der Browser kann
// die kleinen Warenbilder weggeworfen haben, also alle neu zeichnen.
// v0.21.0: ebenso die zwischengespeicherten Warenbilder auf der Karte.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    redrawItemIcons();
    view3d.clearCache();
  }
});
window.addEventListener('pageshow', () => {
  redrawItemIcons();
  view3d.clearCache();
});

function handleResize() {
  const size = view3d.resize();
  buildBar.resize();
  // v0.34.0: Beim ersten Mal die Gebäude mit etwas Platz drumherum ins Bild
  // holen (mindestens 16 × 10 Felder, höchstens das Grundstück)
  if (!view3d.fitted && size.width > 0) {
    view3d.fitted = true;
    view3d.cam.setBounds(state.world);
    view3d.cam.fitRect(startRect3d(), { padding: 16, padBottom: buildBar.bottomCover() });
  }
  requestDraw();
}

new ResizeObserver(handleResize).observe(canvas);
handleResize();
hud.update(state);

// v0.22.0: Spielstand gerade aus einer Datei geladen? Dann sagt das
// Nachrechnen „Seit dem Sichern …“ statt „Du warst … weg“.
const loadedFile = loaded.status === 'ok' ? takeLoadedFile() : null;
let catchUpFromFile = Boolean(loadedFile);

// v0.66.0 (Tobias, Chat 36): Musik und Geräusche sind für alle einmal an –
// wer schon eine Fabrik hat, erfährt es einmal mit den Neuigkeiten (nicht
// während Hildes Einführung; dann beim nächsten Öffnen danach). Gemerkt wird
// das mit der neuen Audio-Einstellung im Browser (audioStored).
const soundNewsDue = !STRESS_TEST && !audioStored();
function soundNews() {
  if (!soundNewsDue) return '';
  if (loaded.status !== 'ok') {
    setAudio(); // neues Spiel: nichts Neues zu melden
    return '';
  }
  if (state.tutorial) return '';
  setAudio();
  return soundNewsNote();
}

// v0.50.0: Diese Meldungen kommen erst, wenn der Ladebildschirm weg ist.
function showStartToasts() {
  const soundNote = soundNews();
  if (loaded.status === 'ok' && loaded.migratedFrom) {
    const from = loaded.migratedFrom;
    const notes = [
      from < 5 ? 'Neu: Handel! Im Laden gibt es jetzt Theken und den Händler; Bauen kostet Waren aus dem Laden-Lager.' : '',
      from === 5 ? 'Neu: Die Schmiede macht Eisenstangen statt Nägel.' : '',
      from < 7 ? 'Neu: Fläche kaufen – tippe auf die ＋-Schilder am Rand. Deine Fabrik hat Laden-Level 3, alles bleibt freigeschaltet.' : '',
      from < 8 ? 'Neu: Startkapital – du bekommst es einmalig nachgezahlt.' : '',
      from < 9 ? `Neu: Fläche gibt es jetzt in Streifen von ${LAND.depth} Reihen ab ${numberFormat.format(LAND.prices[0])} Gold; jede Seite lässt sich ${LAND.perSide}× erweitern.` : '',
      from < 10 ? 'Neu: Lagerhäuser lassen sich aus dem Laden-Lager befüllen, Bänder lassen sich leeren.' : '',
      from < 11 ? 'Neu: Aufträge der Bewohner – tippe oben auf „Laden-Level“. Einige Waren heißen jetzt anders, z. B. Mechanischer Schalter → Räderwerk, Mini-Schloss → Vorhängeschloss.' : '',
      from < 12
        ? 'Neu: Deine Fabrik läuft weiter, wenn das Spiel zu ist – bis Rohstoffe, Zutaten oder Theken leer sind. In Holzfällerlager, Steinbruch und Schmelzhütte passen jetzt 3 Rohstoffe („⏫ Auffüllen“). Lagerhäuser befüllst du von Hand.'
        : '',
      from < 13 ? 'Neu: Level 7 „Die Heilstube“ – Beet, Erntebank und Webstube. Aus Leinsamen wachsen Flachspflanzen, daraus werden Fasern und Verbände.' : '',
      from < 14
        ? 'Neu: Level 8 „Der Kräutergarten“ – Ringelblumen im Beet und die Kräuterstube für Heilverbände und Kräuterkompressen. Die Flachsbreche heißt jetzt Erntebank und verarbeitet alle Pflanzen.'
        : '',
      from < 16
        ? `Neu: Alle Preise sind durch 3 geteilt – ein Holzblock kostet ${ITEMS.holzblock.price} Gold, ein Zirkel ${numberFormat.format(ITEMS.zirkel.price)}. Dein Gold ist mit umgerechnet und genauso viel wert wie vorher.`
        : '',
      from < 17
        ? `Neu: Jede Theke hat ihre eigenen Kunden, und ab Level 4 kaufen sie langsamer. Jeder Laden beginnt mit ${COUNTERS.start} Theken – weitere kaufst du mit Gold im Laden, Reiter „Theken“ (die ${COUNTERS.start + 1}. für ${numberFormat.format(COUNTERS.prices[0])} Gold).`
        : '',
      from < 19 ? 'Neu: Dein Name steht über deinem Laden – ändern kannst du ihn im Laden mit ✏️.' : '',
      // v0.71.0: Story „Bewohner je Bereich“ (Tobias, Chat 42)
      from < 23
        ? 'Neu: Die Geschichte ist neu erzählt. Der Ort am Fluss war verlassen, nur Hilde ist geblieben. Sechs Meister ziehen nach und nach zu, jeder für einen Bereich, und geben mit Hilde alle Aufträge. Deine Aufträge bleiben, wie sie sind.'
        : '',
      from < 23 ? 'Neu: Hildes Chronik im Level-Fenster (Reiter „📖 Chronik“) erzählt alles von Anfang an, in vier Kapiteln.' : '',
      from < 23 ? 'Neu: Die Apotheke steht jetzt im Bereich „Erde“, bei Heilerin Agnes.' : '',
      // v0.72.0: „Der neue Anfang“ (Tobias, Chat 42)
      from < 24 ? 'Neu: Hilde und die Meister sprechen jetzt selbst, in einer Sprechblase mit Gesicht. Nach Hildes Aufstiegsbrief stellt sich der Meister des Levels vor.' : '',
      from < 24
        ? 'Neu: Ein neuer Anfang mit Vorspann und dem alten Sägewerk, an dem Jakob zurückkommt. Ansehen: „Laden-Level“ → „🏘️ Ort & Level“ → „🎓 Einführung ansehen“.'
        : '',
      // v0.76.0: Weg A der Leitlinie „Hauptstraße“ (Tobias, Chat 46: „ab sofort“)
      from < 25
        ? 'Neu: Töpfe, Stahldraht und Klingen sind jetzt in 5 Sekunden fertig, so schnell wie Platten und Bleche. Eine Töpferei, Schmiede oder Schleiferei braucht dafür jetzt 4 bis 5 Lehmgruben oder Schmelzhütten.'
        : '',
      ...(loaded.notes ?? []),
      loaded.worldGrew ? moreLandNote(state.shopLevel) : '',
      loaded.counterNote ?? '',
      soundNote,
    ].filter(Boolean);
    // v0.51.0: Neues nach einem Update als Schriftrolle – bleibt, bis man es gelesen hat
    letters.show(newsLetter({ notes, loadedFile, migrated: true }));
  } else if (loaded.status === 'ok' && (loaded.counterNote || loaded.worldGrew || soundNote)) {
    // v0.64.0: auch, wenn die Welt gewachsen ist (z. B. Level 20: 5. Streifen je Seite)
    // v0.66.0: oder Musik und Geräusche neu sind
    const notes = [loaded.worldGrew ? moreLandNote(state.shopLevel) : '', loaded.counterNote ?? '', soundNote].filter(Boolean);
    letters.show(newsLetter({ notes, loadedFile }));
  } else if (loadedFile) panels.toast(`Spielstand „${loadedFile}“ geladen.`, 5000);
  else if (loaded.status === 'ok') panels.toast('Spielstand geladen.', 1600);
  else if (loaded.status === 'invalid') letters.show(brokenSaveLetter());
}

// ---------- Spiel im Hintergrund (v0.14.0) ----------
// War das Spiel zu oder die App im Hintergrund, wird die verpasste Zeit
// nachgerechnet – in Portionen, damit der Bildschirm nicht einfriert. Dauert
// es länger als ein Bild, erscheint ein Hinweis mit Fortschritt.

const CATCH_UP_MS = 30; // so lange je Bild nachrechnen

function beginCatchUp(seconds) {
  if (!(seconds > 0)) return;
  if (catchUpJob) extendCatchUp(catchUpJob, seconds);
  else catchUpJob = startCatchUp(state, seconds);
}

// Rechnet eine Portion; gibt true zurück, wenn alles nachgeholt ist.
function continueCatchUp() {
  const start = performance.now();
  let finished = false;
  do finished = runCatchUp(catchUpJob, 200);
  while (!finished && performance.now() - start < CATCH_UP_MS);
  if (!finished) {
    // v0.50.0: beim Öffnen auf dem Ladebildschirm, später im eigenen Kasten
    if (loading.isOpen()) loading.setProgress(0.85 + 0.15 * catchUpProgress(catchUpJob), offlineView.progressText(catchUpJob.seconds, catchUpFromFile));
    else offlineView.showProgress(catchUpJob.seconds, catchUpProgress(catchUpJob), catchUpFromFile);
    return false;
  }
  const report = offlineReport(catchUpJob);
  catchUpJob = null;
  offlineView.hideProgress();
  if (report.seconds >= OFFLINE.toastSeconds) {
    controller.closeInfo();
    offlineView.report(report, catchUpFromFile);
  }
  catchUpFromFile = false;
  onChange();
  saveNow();
  onCatchUpDone?.();
  onCatchUpDone = null;
  return true;
}
// v0.50.0: Der Ladebildschirm wartet, bis die Zeit beim Öffnen nachgeholt ist.
let onCatchUpDone = null;

// Beim Öffnen: Zeit seit dem letzten Speichern nachrechnen
if (loaded.status === 'ok' && loaded.savedAt > 0) beginCatchUp((Date.now() - loaded.savedAt) / 1000);
if (!catchUpJob) catchUpFromFile = false; // nichts nachzuholen (Datei gerade erst gesichert)

// ---------- Takt ----------
// Die Simulation läuft in festen Takten (TICK). Pro Bild werden so viele Takte
// gerechnet, wie Zeit vergangen ist. Ist das Spiel im Hintergrund, ruht es;
// beim Zurückkommen wird die verpasste Zeit nachgerechnet (siehe oben).

let lastTime = performance.now();
let lastWall = Date.now(); // Uhrzeit des letzten Bildes – erkennt Pausen im Hintergrund
let accumulator = 0;
let lastRefresh = 0;
let lastGifts = state.market.gifts;

// v0.21.0 (Belastungstest): Bilder pro Sekunde zählen – im Testmodus oben zu sehen,
// damit Tobias auf dem Tablet selbst sieht, wie flüssig es läuft.
const fps = { frames: 0, since: performance.now(), value: 0 };

function frame(now) {
  const realDt = Math.min(0.25, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;
  // v0.14.0: Lange kein Bild (App im Hintergrund, Gerät im Standby) – die
  // Zeit dazwischen wird nachgerechnet, in normaler Geschwindigkeit.
  const wall = Date.now();
  const gap = (wall - lastWall) / 1000;
  lastWall = wall;
  if (gap > OFFLINE.gapSeconds || (catchUpJob && gap > 0)) beginCatchUp(gap);
  if (catchUpJob) {
    accumulator = 0;
    continueCatchUp();
  } else {
    accumulator += realDt * (settings.testMode ? TEST_SPEED : 1);
    let steps = 0;
    while (accumulator >= TICK && steps < 200) {
      tick(state);
      accumulator -= TICK;
      steps++;
    }
    if (steps === 200) accumulator = 0;
  }
  ui.simAlpha = accumulator / TICK;

  glideStep(now);
  view3d.draw(state, view3d.cam, ui);
  needsDraw = false;
  tutorial.frame(); // v0.52.0: Hildes Pfeil folgt dem Ziel
  fps.frames++;
  if (now - fps.since >= 1000) {
    fps.value = (fps.frames * 1000) / (now - fps.since);
    fps.frames = 0;
    fps.since = now;
    if (settings.testMode || STRESS_TEST) hud.setFps(fps.value);
  }

  if (now - lastRefresh > 400) {
    lastRefresh = now;
    controller.refresh();
    levelView.refresh();
    magicView.refresh();
    hud.update(state); // Gold ändert sich, wenn Kunden kaufen
    if (!catchUpJob) tutorial.check(); // v0.52.0: angekommen? verkauft?
    showQuestTalk(); // v0.72.0
    // v0.51.0 (Tobias, Chat 29): keine Erinnerungen mehr („Auftrag bereit“,
    // „Genug Erfahrung und Gold“, „Beet reif“) – „weil man in der Regel weiß,
    // ob und wann diese Sachen fertig sind“; oben bleiben ❗ und ⬆.
    if (state.market.gifts !== lastGifts) {
      if (state.market.gifts > lastGifts) {
        letters.show(bailoutLetter()); // v0.51.0: als Schriftrolle vom Händler
        scheduleSave();
      }
      lastGifts = state.market.gifts;
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- Klang und Musik (v0.66.0) ----------
// Beginnt nach dem ersten Antippen (Regel der Browser). Die Fabrik ist von der
// Bildmitte aus zu hören, von weitem (nur Statuslichter) gar nicht.
const factorySound = createFactorySound({
  state,
  view: () => ({
    x: view3d.cam.target.x,
    z: view3d.cam.target.z,
    distance: view3d.cam.distance,
    far: view3d.world.farDistance(view3d.cam.viewHeight),
  }),
});
startAudio({ tick: () => factorySound.tick() });

// ---------- Ladebildschirm (v0.50.0) ----------
// Erst die verpasste Zeit nachholen (der Balken läuft weiter), dann beim ersten
// Start – oder bei einem Spielstand von früher ohne Namen – „Wie heißt du?“,
// dann ausblenden. „Willkommen zurück“ liegt schon darunter bereit.
async function boot() {
  if (catchUpJob) await new Promise((resolve) => (onCatchUpDone = resolve));
  // v0.72.0: In einem neuen Spiel fragt Hilde im Vorspann nach dem Namen
  const prologue = tutorialStep(state)?.id === 'vorspann';
  if (!STRESS_TEST && !hasPlayerName(state) && !prologue) {
    applyName(await loading.askName({ initial: settings.lastName ?? '' }));
  }
  await loading.finish();
  showStartToasts();
  // v0.52.0: bei einem neuen Spiel Hildes Begrüßungsbrief (oder der Schritt, bei dem man war)
  if (!STRESS_TEST) tutorial.start();
}
boot();

// Für automatische Browser-Tests und zur Fehlersuche.
window.__game = {
  VERSION,
  state,
  camera: view3d.cam,
  ui,
  // v0.34.0: für den Browser-Test der 3D-Ansicht
  view3d: {
    // Bildschirmpunkt (Seite) der Mitte eines Felds am Boden bzw. über einem Gebäude
    tile(x, y) {
      const r = canvas.getBoundingClientRect();
      const p = view3d.cam.screenOf(x + 0.5, 0, y + 0.5);
      return { x: r.left + p.x, y: r.top + p.y };
    },
    building(id, height = 0.4) {
      const b = state.buildings.find((item) => item.id === id);
      if (!b) return null;
      const r = canvas.getBoundingClientRect();
      const c = view3d.world.buildingTop(id);
      const p = view3d.cam.screenOf(c.x, height, c.z);
      return { x: r.left + p.x, y: r.top + p.y };
    },
    // v0.35.0: Bildschirmpunkt (Seite) eines Schilds „＋ Fläche“
    landSign(side) {
      const sign = view3d.world.landSigns().find((item) => item.side === side);
      if (!sign) return null;
      const r = canvas.getBoundingClientRect();
      const p = view3d.cam.screenOf(sign.x, sign.y, sign.z);
      return { x: r.left + p.x, y: r.top + p.y };
    },
    landSigns: () => view3d.world.landSigns(),
    areaCounts: () => view3d.world.areaCounts(),
    buildingVisible: (id) => view3d.world.buildingVisible(id),
    // v0.47.0: Pflanzen im Beet (Pflanze|Stufe)
    crop: (id) => view3d.world.cropOf(id),
    tileAt: (x, y) => view3d.cam.tileAt(x, y),
    yaw: () => view3d.cam.yaw,
    distance: () => view3d.cam.distance,
    target: () => [view3d.cam.target.x, view3d.cam.target.z],
    isTurning: () => view3d.isTurning(),
    counts: () => view3d.world.counts(),
    // v0.40.0: Zeichenaufrufe je Bild und Statuslichter von weitem
    drawCalls: () => view3d.drawCalls(),
    // v0.74.0: gleiche Häuser gemeinsam gezeichnet; Schatten von weitem nur bei Änderungen
    houseStats: () => view3d.houseStats(),
    shadows: () => view3d.shadows(),
    farSigns: () => view3d.world.farSigns(),
    treesInWorld: () => view3d.world.treesInWorld(state),
    sign: (id) => view3d.world.signOf(id),
    shimmer: (id) => view3d.world.shimmerOf(id),
    wheel: (id) => view3d.world.wheelOf(id),
    motion: (id) => view3d.world.motionOf(id),
    itemShapes: () => view3d.world.itemShapes(),
    hasGhost: () => view3d.world.hasGhost(),
    overlayCount: () => view3d.world.overlayCount(),
    models: () => view3d.models(),
  },
  saveNow,
  openLevel,
  simulate(seconds) {
    simulate(state, seconds);
    controller.refresh();
    requestDraw();
  },
  // v0.42.0: für den Browser-Test – ein Gebäude ohne Kosten und Freischalten
  // setzen (z. B. die neuen Häuser nebeneinander). Ergebnis: id oder null.
  place(type, x, y, rot = 0) {
    const b = placeBuilding(state, type, x, y, rot);
    requestDraw();
    return b ? b.id : null;
  },
  // v0.65.0: für den Browser-Test – Anschlüsse eines Gebäudes und ein Band
  // ohne Kosten legen (Punkte wie beim Ziehen mit dem Finger)
  ports: (id) => {
    const b = state.buildings.find((item) => item.id === id);
    return b ? buildingPorts(b) : null;
  },
  belt(points) {
    let trace = [];
    for (const [x, y] of points) trace = extendTrace(trace, { x, y });
    applyBeltPath(state, buildBeltPath(state, trace));
    requestDraw();
  },
  // v0.46.0: für den Browser-Test – ein Feld ist gekauft und frei (kein Gebäude, kein Band)
  isFree: (x, y) => isOwned(state, x, y) && !buildingAt(state, x, y) && !beltAt(state, x, y),
  // v0.14.0: so tun, als wäre das Spiel so lange zu gewesen
  away(seconds) {
    beginCatchUp(seconds);
  },
  isCatchingUp: () => Boolean(catchUpJob),
  // v0.56.0: für den Browser-Test – so viele Aufträge hat das aktuelle Level
  // (vorher xpNeeded: die Erfahrung für den Aufstieg)
  questCount: () => levelQuests(state.shopLevel).length,
  currentQuest: () => currentQuest(state),
  // v0.20.0: für den Browser-Test – Plätze im Laden-Lager
  storageCapacity: () => storageCapacity(state),
  // v0.21.0: für den Browser-Test – zuletzt gemessene Bilder pro Sekunde
  fps: () => fps.value,
  // v0.66.0: für den Browser-Test – Musik, gespielte Geräusche, wer in der
  // Fabrik zu hören ist; audioTest: Stück beenden, Pause überspringen
  audio: () => ({ ...audioDebug(), factory: factorySound.heard() }),
  audioTest: (options) => ({ ...audioTest(options), factory: factorySound.heard() }),
  // v0.52.0: für den Browser-Test – wie weit die Einführung ist (null = keine)
  tutorial: () => (state.tutorial ? { ...state.tutorial, seen: [...state.tutorial.seen], id: tutorialStep(state)?.id ?? null } : null),
  // v0.72.0: für den Browser-Test – ist eine Sprechblase offen?
  talk: () => talk.isOpen(),
};
