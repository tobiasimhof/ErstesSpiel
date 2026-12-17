// Browser-Test, 3D-Teil: Start, Ladebildschirm, Modelle, Kamera, Häuser, Waren,
// Beete, Oberfläche, Belastungstest. Gestartet von smoke.cjs; ONLY=3d prüft nur
// diesen Teil (das Durchspielen bis Level 14 steht in fabrik.cjs).

const {
  fs,
  path,
  ROOT,
  OUT,
  startServer,
  DEVICES,
  check,
  sleep,
  tilePos,
  tapTile,
  touchDragTiles,
  game,
  tapBuild,
  openCatalog,
  infoButton,
  recipeOption,
  infoText,
  infoCard,
  storeSlots,
  shipCard,
  infoFits,
  beltOuts,
  mode,
  waitForGame,
  skipTutorial,
  finishTalk,
  removeOldSawmill,
  readLetter,
  setDevice,
  bis25,
} = require('./helpers.cjs');

// v0.34.0: 3D-Test (Tobias, Chat 24) – Level 1 in der neuen Grafik; seit
// v0.54.0 das einzige Spiel. Spielt per Touch: Holzstamm einlegen, Band ziehen,
// Sägewerk bauen, antippen, Kamera drehen und zoomen, abreißen; seit v0.35.0
// auch Bereich markieren, verschieben, drehen und Fläche kaufen.
async function run3d(browser, baseUrl, device, expectedVersion) {
  setDevice(`${device.name}-3d`);
  console.log(`\n${device.name} – 3D-Ansicht`);
  const context = await browser.newContext({
    viewport: device.viewport,
    deviceScaleFactor: device.deviceScaleFactor,
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const shot = (name) => page.screenshot({ path: path.join(OUT, `${device.name}-${name}.png`) });
  const vp = device.viewport;

  // v0.54.0: Die 2D-Welt ist weg. Ein Spielstand der früheren 2D-Welt (unter
  // „erstesspiel-spielstand“, hier mit 4321 Gold) bleibt unberührt und wird
  // nicht geladen. Erst ein Spiel anlegen (der Name „Tester“ bleibt auf dem
  // Gerät gemerkt), dann seinen Spielstand als alte 2D-Fabrik ablegen und neu
  // beginnen.
  await page.goto(baseUrl);
  await waitForGame(page);
  await game(page, () => {
    window.__game.state.gold = 4321;
    window.__game.saveNow();
  });
  await page.tap('#btn-menu');
  await sleep(100);
  const menuBox = await page.locator('#menu .menu-box').boundingBox();
  check(
    !(await page.isVisible('#menu-3d')) && !(await page.textContent('#menu')).includes('2D') && menuBox.y + menuBox.height <= vp.height,
    `Menü ☰ ohne Wechsel zur 2D-Welt, passt auf den Bildschirm (${Math.round(menuBox.y + menuBox.height)} ≤ ${vp.height})`,
  );
  // Die Spielstände auf einer Seite ohne Spiel tauschen (das Spiel speichert beim Verlassen)
  await page.goto(`${baseUrl}manifest.webmanifest`);
  const real = await page.evaluate(() => {
    localStorage.setItem('erstesspiel-spielstand', localStorage.getItem('erstesspiel-spielstand-3d-test'));
    localStorage.removeItem('erstesspiel-spielstand-3d-test');
    return localStorage.getItem('erstesspiel-spielstand');
  });
  check(JSON.parse(real).state.gold === 4321, 'Alter 2D-Spielstand mit 4321 Gold angelegt');
  // Ein alter Link auf die 2D-Welt öffnet einfach das Spiel – hier ohne Spielstand
  await page.goto(`${baseUrl}?ansicht=2d`);
  // v0.50.0 (Tobias, Chat 29): Ladebildschirm bei jedem Start – „ähnlich wie bei
  // ClashofClans“. Noch kein Spielstand: erster Start, also „Wie heißt du?“;
  // der Name vom Gerät steht schon im Feld.
  const firstLook = await page.evaluate(() => ({
    shown: !document.getElementById('loading').hidden,
    title: document.getElementById('loading-title').textContent,
    image: getComputedStyle(document.getElementById('loading')).backgroundImage,
  }));
  check(firstLook.shown && firstLook.title === 'Factory' && firstLook.image.includes('ladebild.jpg'), `Ladebildschirm beim Start: Titel und Bild aus der 3D-Welt (${firstLook.title})`);
  // v0.72.0 „Der neue Anfang“: Der Ladebildschirm fragt nicht mehr nach dem
  // Namen – das tut Hilde im Vorspann (Sprechblase), der Name vom Gerät steht
  // schon im Feld.
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 30000 });
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 8000 });
  await sleep(400);
  const prologue = await page.evaluate(() => ({
    asked: !document.getElementById('loading-name').hidden,
    narrator: document.getElementById('talk-bubble').classList.contains('narrator'),
    text: document.getElementById('talk-text').textContent,
    dim: document.getElementById('talk').classList.contains('dimmed'),
    skip: !document.getElementById('talk-skip').hidden,
  }));
  check(
    !prologue.asked && prologue.narrator && prologue.dim && prologue.skip && prologue.text.startsWith('Du träumst von einer großen Stadt am Fluss'),
    `Erster Start: Vorspann als Erzähltext über der abgedunkelten Fläche, mit „Überspringen“ („${prologue.text.slice(0, 50)}…“)`,
  );
  await shot('3d-0a-vorspann');
  await page.tap('#talk-skip');
  await sleep(250);
  const hilde = await page.evaluate(() => ({ who: document.getElementById('talk-name').textContent, text: document.getElementById('talk-text').textContent }));
  check(hilde.who === 'Bürgermeisterin Hilde' && hilde.text.startsWith('Besuch! Ich bin Hilde'), `„Überspringen“ springt zu Hilde (${hilde.text})`);
  await page.tap('#talk-next');
  await sleep(250);
  const askLook = await page.evaluate(() => ({
    text: document.getElementById('talk-text').textContent,
    value: document.getElementById('name-input').value,
    next: !document.getElementById('talk-next').hidden,
    input: document.getElementById('name-input').getBoundingClientRect().toJSON(),
  }));
  check(
    askLook.text === 'Und wer bist du?' && askLook.value === 'Tester' && !askLook.next && askLook.input.bottom <= vp.height && askLook.input.top >= 0,
    `Hilde fragt „Und wer bist du?“, der Name vom Gerät steht schon im Feld (${askLook.value}), ohne „Weiter ›“`,
  );
  await shot('3d-0a-name');
  await page.fill('#name-input', '   ');
  check(await page.isDisabled('#name-ok'), 'Ohne Namen geht es nicht weiter (Knopf aus)');
  await page.fill('#name-input', 'Tobias');
  check(!(await page.isDisabled('#name-ok')), 'Mit Namen ist der Knopf „✓ Das bin ich“ an');
  await page.tap('#name-ok');
  await sleep(250);
  const greet = await page.evaluate(() => document.getElementById('talk-text').textContent);
  check(greet.startsWith('Tobias. Schön, dass du da bist.'), `Hilde spricht dich mit Namen an („${greet.slice(0, 40)}…“)`);
  await finishTalk(page);
  // v0.52.0: Hildes Einführung prüft tests/browser/einfuehrung.cjs – hier gleich beenden
  await skipTutorial(page);
  const named = await game(page, () => ({ name: window.__game.state.playerName, stored: JSON.parse(localStorage.getItem('erstesspiel-spielstand-3d-test')).state.playerName }));
  check(named.name === 'Tobias' && named.stored === 'Tobias', `Der Name steht im Spielstand (${JSON.stringify(named)})`);
  await sleep(1500);
  const start = await game(page, () => ({
    level: window.__game.state.shopLevel,
    gold: window.__game.state.gold,
    types: window.__game.state.buildings.map((b) => b.type).sort(),
    counts: window.__game.view3d.counts(),
    models: window.__game.view3d.models(),
    loading: !document.getElementById('catchup').hidden,
    version: document.getElementById('menu-version').textContent,
    turn: !document.getElementById('turn-buttons').hidden,
    fps: !document.getElementById('hud-fps').hidden,
  }));
  check(
    start.level === 1 && start.gold === 500 && JSON.stringify(start.types) === '["holzfaeller","saegewerk","versandportal"]',
    `Eigener Spielstand ab Level 1: 500 Gold, Holzfällerlager, Versandportal und das alte Sägewerk (${JSON.stringify(start)})`,
  );
  // v0.37.0: 33 Modelle (die nur von der Grafik-Probe gebrauchten sind entfernt)
  // v0.40.0: keine Bäume mehr auf der Welt (sie ragten aus Häusern, Tobias, Chat 25)
  check((await game(page, () => window.__game.view3d.treesInWorld())) === 0, 'Bäume und Felsen stehen nur außerhalb der Welt');
  check(start.models >= 30 && !start.loading && start.counts.buildings === 3, `Kenneys Modelle geladen (${start.models}), alle drei Gebäude in 3D`);
  // Die weiteren Prüfungen rechnen ohne das alte Sägewerk (wie vor v0.72.0)
  await removeOldSawmill(page);
  check(start.version === `Version ${expectedVersion}` && start.turn, `Versionsnummer im Menü, Dreh-Knöpfe ⟲ ⟳ sichtbar (${start.version})`);
  // v0.53.0: Leiste oben aufgeräumt – Bilder/s nur im Testmodus, Vollbild und Version im Menü
  const top = await game(page, () => [...document.querySelectorAll('#hud > *:not(.menu)')].filter((el) => !el.hidden).map((el) => el.id || el.className));
  check(
    !start.fps && !(await page.isVisible('#hud-speed')) && JSON.stringify(top) === '["hud-item","btn-level","hud-spacer","btn-menu"]',
    `Oben nur Gold, Laden-Level und ☰ – ohne Bilder/s, Version und Vollbild (${JSON.stringify(top)})`,
  );
  await shot('3d-1-start');

  // Holzstamm einlegen (Holzfällerlager antippen)
  const ids = await game(page, () => Object.fromEntries(window.__game.state.buildings.map((b) => [b.type, b.id])));
  const at = (id) => game(page, (i) => window.__game.view3d.building(i), id);
  let pos = await at(ids.holzfaeller);
  await page.touchscreen.tap(pos.x, pos.y);
  await sleep(250);
  check((await page.textContent('#info-title')).includes('Holzfällerlager'), 'Holzfällerlager antippen öffnet sein Infofenster');
  await infoButton(page, 'refill').tap();
  await sleep(150);
  check(await game(page, (id) => window.__game.state.buildings.find((b) => b.id === id).prod.loaded, ids.holzfaeller), 'Auffüllen legt einen Holzstamm ein');
  await page.tap('#info-close');

  // Band ziehen: vom Ausgang des Holzfällerlagers zum Versandportal
  const tile = (x, y) => game(page, ([a, b]) => window.__game.view3d.tile(a, b), [x, y]);
  const hf = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'holzfaeller'));
  const portal = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'versandportal'));
  const route = [
    [hf.x + 2, hf.y],
    [hf.x + 2, portal.y],
    [portal.x - 1, portal.y],
  ];
  // v0.67.0: direkt aus der Schnellleiste
  await page.locator('.build-item[data-tool="belt"]').tap();
  await sleep(150);
  const pts = [];
  for (const [x, y] of route) pts.push(await tile(x, y));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...pts[0], id: 7 }] });
  let previewSeen = 0;
  for (let i = 1; i < pts.length; i++) {
    for (let st = 1; st <= 8; st++) {
      const t = st / 8;
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t, id: 7 }],
      });
    }
    await sleep(60);
    previewSeen = Math.max(previewSeen, await game(page, () => window.__game.view3d.overlayCount()));
  }
  await shot('3d-2-band-vorschau');
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(150);
  const beltCount = await game(page, () => Object.keys(window.__game.state.belts).length);
  const expected = Math.abs(portal.y - hf.y) + (portal.x - 1 - (hf.x + 2)) + 1;
  check(previewSeen > 0, `Beim Ziehen zeigt die Vorschau Felder und Pfeile (${previewSeen} Teile)`);
  check(beltCount === expected, `Mit einem Finger ein Band zum Portal gezogen (${beltCount} von ${expected} Feldern)`);
  await page.tap('#tool-confirm');
  await sleep(100);
  const before = await game(page, () => window.__game.state.storage.holzblock ?? 0);
  await game(page, () => window.__game.simulate(60));
  await sleep(400);
  const after3d = await game(page, () => ({ blocks: window.__game.state.storage.holzblock ?? 0, counts: window.__game.view3d.counts() }));
  check(after3d.blocks > before && after3d.counts.belts === beltCount, `Holzblöcke fahren übers Band durchs Tor ins Laden-Lager (${before} → ${after3d.blocks}), ${after3d.counts.belts} Bänder in 3D`);
  const sh1 = await game(page, (id) => window.__game.view3d.shimmer(id), ids.versandportal);
  await sleep(500);
  const sh2 = await game(page, (id) => window.__game.view3d.shimmer(id), ids.versandportal);
  check(sh1 !== null && sh1 !== sh2, `Das Tor des Versandportals schimmert (${sh1} → ${sh2})`);
  await shot('3d-3-band-laeuft');

  // Sägewerk bauen: Vorschau als halbdurchsichtiges Haus
  await game(page, () => {
    window.__game.state.storage.holzblock = 120;
  });
  if (await page.isVisible('#btn-build')) await page.tap('#btn-build');
  await sleep(150);
  await tapBuild(page, 'saegewerk');
  await sleep(250);
  const ghost = await game(page, () => ({ ui: window.__game.ui.ghost, shown: window.__game.view3d.hasGhost() }));
  check(ghost.ui && ghost.shown && ghost.ui.valid, `Vorschau des Sägewerks steht auf einem freien Platz (${JSON.stringify(ghost.ui)})`);
  await shot('3d-4-vorschau');
  // Vorschau mit dem Finger verschieben
  const g0 = await tile(ghost.ui.x + 1, ghost.ui.y + 1);
  const g1 = await tile(ghost.ui.x - 1, ghost.ui.y + 1);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...g0, id: 8 }] });
  for (let st = 1; st <= 6; st++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: g0.x + ((g1.x - g0.x) * st) / 6, y: g0.y + ((g1.y - g0.y) * st) / 6, id: 8 }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(150);
  const moved = await game(page, () => window.__game.ui.ghost);
  check(moved.x === ghost.ui.x - 2 && moved.y === ghost.ui.y, `Vorschau folgt dem Finger (${ghost.ui.x},${ghost.ui.y} → ${moved.x},${moved.y})`);
  await page.tap('#tool-confirm');
  await sleep(200);
  const saw = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'saegewerk'));
  check(Boolean(saw), 'Sägewerk gebaut');
  await sleep(300);
  // v0.66.0: Bauen klingt nach dumpfem Holz
  check(((await game(page, () => window.__game.audio())).played.bauen ?? 0) >= 1, 'Bauen: Klang „bauen“ gespielt');
  pos = await at(saw.id);
  await page.touchscreen.tap(pos.x, pos.y);
  await sleep(300);
  const sel = await game(page, () => ({ sel: window.__game.ui.selected, overlay: window.__game.view3d.overlayCount() }));
  check(
    (await page.textContent('#info-title')).includes('Sägewerk') && sel.sel?.id === saw.id && sel.overlay > 0,
    'Sägewerk antippen: Infofenster und gelber Rahmen am Boden',
  );
  check((await game(page, (id) => window.__game.view3d.sign(id), saw.id))?.includes('holzplatte'), 'Schild über dem Sägewerk zeigt die Holzplatte');
  await shot('3d-5-infofenster');
  await page.tap('#info-close');

  // Kamera: Knöpfe ⟲ ⟳, Tasten Q/E, zwei Finger drehen und zoomen, ein Finger verschiebt
  const yaw0 = await game(page, () => window.__game.view3d.yaw());
  await page.tap('#btn-turn-right');
  await page.waitForFunction(() => !window.__game.view3d.isTurning(), null, { timeout: 3000 }).catch(() => {});
  const yaw1 = await game(page, () => window.__game.view3d.yaw());
  check(Math.abs(yaw1 - yaw0 - Math.PI / 4) < 0.01, `⟳ dreht die Kamera um 45° (${yaw0.toFixed(2)} → ${yaw1.toFixed(2)})`);
  await shot('3d-6-gedreht');
  await page.keyboard.press('q');
  await page.waitForFunction(() => !window.__game.view3d.isTurning(), null, { timeout: 3000 }).catch(() => {});
  const yaw2 = await game(page, () => window.__game.view3d.yaw());
  check(Math.abs(yaw2 - yaw0) < 0.01, `Taste Q dreht zurück (${yaw2.toFixed(2)})`);
  const cx = vp.width * 0.45;
  const cy = vp.height * 0.5;
  const twoFinger = async (from, to) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...from[0], id: 1 }, { ...from[1], id: 2 }] });
    for (let st = 1; st <= 8; st++) {
      const t = st / 8;
      const lerp = (a, b) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ ...lerp(from[0], to[0]), id: 1 }, { ...lerp(from[1], to[1]), id: 2 }],
      });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(150);
  };
  const r = 80;
  await twoFinger(
    [{ x: cx - r, y: cy }, { x: cx + r, y: cy }],
    [{ x: cx - r * Math.cos(0.5), y: cy - r * Math.sin(0.5) }, { x: cx + r * Math.cos(0.5), y: cy + r * Math.sin(0.5) }],
  );
  const yaw3 = await game(page, () => window.__game.view3d.yaw());
  check(Math.abs(yaw3 - yaw2 - 0.5) < 0.05, `Zwei Finger umeinander drehen die Kamera mit (${yaw2.toFixed(2)} → ${yaw3.toFixed(2)})`);
  const d0 = await game(page, () => window.__game.view3d.distance());
  await twoFinger(
    [{ x: cx - 40, y: cy }, { x: cx + 40, y: cy }],
    [{ x: cx - 120, y: cy }, { x: cx + 120, y: cy }],
  );
  const d1 = await game(page, () => window.__game.view3d.distance());
  check(d1 < d0 * 0.6, `Zwei Finger auseinander zoomen heran (Abstand ${d0.toFixed(1)} → ${d1.toFixed(1)})`);
  await shot('3d-7-nah');
  const t0 = await game(page, () => window.__game.view3d.target());
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy, id: 3 }] });
  for (let st = 1; st <= 8; st++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - st * 12, y: cy - st * 5, id: 3 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(150);
  const t1 = await game(page, () => window.__game.view3d.target());
  check(JSON.stringify(t0) !== JSON.stringify(t1), `Ein Finger verschiebt die Karte (${t0.map((v) => v.toFixed(1))} → ${t1.map((v) => v.toFixed(1))})`);
  // wieder weiter weg, damit der Rest im Bild ist
  await twoFinger(
    [{ x: cx - 120, y: cy }, { x: cx + 120, y: cy }],
    [{ x: cx - 40, y: cy }, { x: cx + 40, y: cy }],
  );

  // Abreißen: ein Band-Feld antippen (v0.67.0: direkt aus der Schnellleiste)
  await page.locator('#build-bar .build-item[data-tool="erase"]').tap();
  await sleep(150);
  const [ex, ey] = route[2];
  const ep = await tile(ex, ey);
  await page.touchscreen.tap(ep.x, ep.y);
  await sleep(200);
  check(!(await game(page, (k) => Boolean(window.__game.state.belts[k]), `${ex},${ey}`)), 'Abreißen: ein Band-Feld antippen entfernt es');
  await page.tap('#tool-confirm');
  await sleep(150);

  // v0.67.0 (Tobias, Chat 37): „✓ Fertig“ führt zur freien Ansicht, die
  // Schnellleiste bleibt; das Werkzeug in der Hand noch einmal antippen legt es
  // weg; beim Wischen verschwinden die Knöpfe unten und kommen in Ruhe wieder
  check(
    (await game(page, () => window.__game.ui.mode)) === 'normal' && (await page.isVisible('#build-bar')) && (await page.isVisible('#btn-build')),
    'Nach „✓ Fertig“ die freie Ansicht, die Schnellleiste bleibt',
  );
  const beltButton = page.locator('#build-bar .build-item[data-tool="belt"]');
  await beltButton.tap();
  // Die Überblendung dauert 0,25 s – auf dem langsamen Testrechner warten, bis sie durch ist
  await page.waitForFunction(() => getComputedStyle(document.getElementById('build-bar')).opacity === '1', null, { timeout: 8000 }).catch(() => {});
  const beltOn = await page.evaluate(() => ({
    mode: window.__game.ui.mode,
    active: document.querySelector('#build-bar .build-item[data-tool="belt"]').classList.contains('active'),
    opacity: getComputedStyle(document.getElementById('build-bar')).opacity,
    shop: !document.getElementById('btn-shop').hidden,
  }));
  check(
    beltOn.mode === 'belt' && beltOn.active && beltOn.opacity === '1' && !beltOn.shop,
    `Förderband in der Hand: Schnellleiste ganz zu sehen, das Werkzeug dunkel, statt „Laden“ und „Bauen“ nur „✓ Fertig“ (${JSON.stringify(beltOn)})`,
  );
  await beltButton.tap();
  await sleep(150);
  check((await game(page, () => window.__game.ui.mode)) === 'normal', 'Das Förderband noch einmal antippen legt es weg');
  const freeTile = await game(page, () => {
    const s = window.__game.state;
    const [tx, tz] = window.__game.view3d.target();
    for (let r = 0; r < 8; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const x = Math.round(tx) + dx;
          const y = Math.round(tz) + dy;
          const owned = x >= s.plot.x && x < s.plot.x + s.plot.width && y >= s.plot.y && y < s.plot.y + s.plot.height;
          const used = s.belts[`${x},${y}`] || s.buildings.some((b) => x >= b.x && x < b.x + 2 && y >= b.y && y < b.y + 2);
          if (owned && !used) return { x, y };
        }
      }
    }
    return null;
  });
  const fp = await tile(freeTile.x, freeTile.y);
  const bottomState = () =>
    page.evaluate(() => ({
      swiping: document.getElementById('stage').classList.contains('swiping'),
      bar: Number(getComputedStyle(document.getElementById('bottom-bar')).opacity),
      quick: getComputedStyle(document.getElementById('build-bar')).opacity,
    }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...fp, id: 8 }] });
  for (let st = 1; st <= 6; st++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: fp.x + st * 10, y: fp.y, id: 8 }] });
  await page.waitForFunction(() => Number(getComputedStyle(document.getElementById('bottom-bar')).opacity) < 0.05, null, { timeout: 8000 }).catch(() => {});
  const whileSwiping = await bottomState();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(300);
  await page
    .waitForFunction(() => getComputedStyle(document.getElementById('bottom-bar')).opacity === '1' && getComputedStyle(document.getElementById('build-bar')).opacity === '0.55', null, { timeout: 8000 })
    .catch(() => {});
  const atRest = await bottomState();
  check(
    whileSwiping.swiping && whileSwiping.bar < 0.05 && !atRest.swiping && atRest.bar === 1 && atRest.quick === '0.55',
    `Wischen: Knöpfe unten weg, in Ruhe wieder da, Schnellleiste halb durchsichtig (${JSON.stringify({ whileSwiping, atRest })})`,
  );
  await shot('3d-7b-schnellleiste');

  // v0.35.0: Bereich markieren, verschieben und drehen – wie im 2D-Spiel
  const areaInfo = () =>
    game(page, () => {
      const a = window.__game.ui.area;
      const g = a?.ghost;
      return {
        mode: window.__game.ui.mode,
        buildings: a?.sel.buildings.length ?? 0,
        belts: a?.sel.belts.length ?? 0,
        ghost: g ? { x: g.x, y: g.y, turns: g.turns, valid: g.plan?.valid, w: g.plan?.width, h: g.plan?.height } : null,
        counts: window.__game.view3d.areaCounts(),
      };
    });
  const sawNow = () => game(page, () => ({ ...window.__game.state.buildings.find((b) => b.type === 'saegewerk') }));
  const saw0 = await sawNow();
  await game(page, (b) => {
    const c = window.__game.camera;
    c.distance = 18;
    c.target.set(b.x + 1, 0, b.y + 2.5);
    c.update();
  }, saw0);
  await sleep(200);
  // v0.67.0: direkt aus der Schnellleiste
  await page.locator('.build-item[data-tool="area"]').tap();
  await sleep(150);
  check((await areaInfo()).mode === 'area', 'Werkzeug „Verschieben“ öffnet „Bereich markieren“');
  const ra = await tile(saw0.x, saw0.y);
  const rb = await tile(saw0.x + 1, saw0.y + 1);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...ra, id: 9 }] });
  for (let st = 1; st <= 6; st++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: ra.x + ((rb.x - ra.x) * st) / 6, y: ra.y + ((rb.y - ra.y) * st) / 6, id: 9 }] });
  }
  await sleep(80);
  const dragging = await areaInfo();
  await shot('3d-8-bereich-markieren');
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(150);
  let ai = await areaInfo();
  check(ai.buildings === 1 && dragging.counts.marks > 0 && ai.counts.marks > 0, `Rechteck ziehen markiert das Sägewerk, es leuchtet gelb (${ai.buildings} Gebäude, ${ai.counts.marks} Markierungen)`);
  await page.tap('#tool-area-move');
  await sleep(200);
  ai = await areaInfo();
  check(ai.mode === 'areaMove' && ai.ghost?.valid && ai.counts.ghost > 0 && ai.counts.tiles > 0, `Verschieben: Vorschau mit grünen Feldern (${JSON.stringify(ai.counts)})`);
  // v0.74.0: das Original verschwindet auch aus dem gemeinsam gezeichneten Satz
  const hsMove = await game(page, () => window.__game.view3d.houseStats());
  check(hsMove.drawn === hsMove.houses - 1, `Beim Verschieben ist das Original weg (${hsMove.drawn} von ${hsMove.houses} Häusern gezeichnet)`);
  await page.keyboard.press('r');
  await sleep(150);
  ai = await areaInfo();
  check(ai.ghost.turns === 1, 'Taste R dreht den Bereich');
  const ga = await tile(ai.ghost.x, ai.ghost.y);
  const gb = await tile(ai.ghost.x, ai.ghost.y + 3);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...ga, id: 10 }] });
  for (let st = 1; st <= 6; st++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: ga.x + ((gb.x - ga.x) * st) / 6, y: ga.y + ((gb.y - ga.y) * st) / 6, id: 10 }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(200);
  const moved3d = await areaInfo();
  check(moved3d.ghost.y === ai.ghost.y + 3 && moved3d.ghost.valid, `Vorschau mit dem Finger verschoben (${ai.ghost.x},${ai.ghost.y} → ${moved3d.ghost.x},${moved3d.ghost.y})`);
  await shot('3d-9-bereich-verschieben');
  await page.tap('#tool-confirm');
  await sleep(200);
  const saw1 = await sawNow();
  check(
    saw1.id === saw0.id && saw1.y === saw0.y + 3 && saw1.rot === (saw0.rot + 1) % 4,
    `Sägewerk gedreht und umgesetzt (${saw0.x},${saw0.y} → ${saw1.x},${saw1.y})`,
  );

  // v0.41.0: Bereich kopieren – Stempel, alles oder nichts
  const saws = () => game(page, () => window.__game.state.buildings.filter((b) => b.type === 'saegewerk').length);
  const saws0 = await saws();
  await game(page, () => {
    window.__game.state.storage.holzblock = 100;
  });
  check(await page.isVisible('#tool-area-copy'), 'Markiert: Knopf „📋 Kopieren“ ist da');
  await page.tap('#tool-area-copy');
  await sleep(250);
  let ci = await areaInfo();
  const copyText = await page.textContent('#tool-text');
  check(
    ci.mode === 'areaCopy' && ci.ghost?.valid && ci.counts.ghost > 0 && ci.counts.marks > 0 && (await page.textContent('#tool-cancel')).includes('Fertig'),
    `Kopieren: Vorschau neben dem Original, das markiert stehen bleibt (${JSON.stringify(ci.counts)})`,
  );
  check(copyText.includes('40 Holzblöcke'), `Kopieren zeigt die Kosten („${copyText}“)`);
  check(await game(page, (id) => window.__game.view3d.buildingVisible(id), saw0.id), 'Das Original bleibt beim Kopieren zu sehen');
  await shot('3d-9b-bereich-kopieren');
  const firstSpot = ci.ghost;
  // erst mit zu wenig Holzblöcken: nichts wird gebaut, eine Meldung sagt, was fehlt
  await game(page, () => {
    window.__game.state.storage.holzblock = 10;
  });
  await page.tap('#tool-confirm');
  await sleep(250);
  const toastText = (await page.textContent('#toast')) ?? '';
  check((await saws()) === saws0 && toastText.includes('fehlen') && toastText.includes('30 Holzblöcke'), `Zu wenig Waren: nichts gebaut, Meldung („${toastText}“)`);
  check((await page.textContent('#tool-text')).includes('Es fehlen'), 'Die Leiste sagt, was fehlt');
  await game(page, () => {
    window.__game.state.storage.holzblock = 100;
  });
  await page.tap('#tool-confirm');
  await sleep(250);
  ci = await areaInfo();
  check((await saws()) === saws0 + 1 && ci.mode === 'areaCopy', `„✓ Hier bauen“ baut die Kopie (${saws0} → ${await saws()} Sägewerke)`);
  check(
    ci.ghost.x - firstSpot.x === firstSpot.x - saw1.x && ci.ghost.y - firstSpot.y === firstSpot.y - saw1.y,
    `Stempel: die nächste Kopie wartet einen Schritt weiter (${firstSpot.x},${firstSpot.y} → ${ci.ghost.x},${ci.ghost.y})`,
  );
  await page.tap('#tool-cancel');
  await sleep(200);
  check((await areaInfo()).mode === 'area', '„✕ Fertig“ beendet das Kopieren, der Bereich bleibt markiert');
  await page.tap('#tool-confirm');
  await sleep(150);

  // v0.35.0: Fläche kaufen – Schilder an den Seiten, antippen, kaufen
  await game(page, () => {
    window.__game.state.gold = 500;
    const c = window.__game.camera;
    const p = window.__game.state.plot;
    c.distance = 34;
    c.target.set(p.x + p.width / 2, 0, p.y + p.height / 2);
    c.update();
  });
  await sleep(300);
  const signs = await game(page, () => window.__game.view3d.landSigns());
  check(signs.length === 4, `An allen vier Seiten ein Schild „＋ 170 🪙“ (${signs.map((x) => x.side).join(', ')})`);
  await shot('3d-10-flaeche-schilder');
  const plot0 = await game(page, () => ({ ...window.__game.state.plot }));
  const sp = await game(page, () => window.__game.view3d.landSign('W'));
  await page.touchscreen.tap(sp.x, sp.y);
  await sleep(250);
  check((await page.textContent('#info-title')) === 'Fläche kaufen', 'Schild links antippen bietet Fläche an');
  check((await game(page, () => window.__game.view3d.overlayCount())) > 0, 'Der Streifen leuchtet gelb');
  await shot('3d-11-flaeche-gewaehlt');
  await page.locator('#info-actions button', { hasText: 'Kaufen' }).tap();
  await sleep(300);
  const plot1 = await game(page, () => ({ plot: { ...window.__game.state.plot }, gold: window.__game.state.gold }));
  check(plot1.plot.x === plot0.x - 4 && plot1.plot.width === plot0.width + 4 && plot1.gold === 330, `Fläche gekauft (${plot0.width} → ${plot1.plot.width} Felder breit, 500 → ${plot1.gold} Gold)`);
  if (await page.isVisible('#info-close')) await page.tap('#info-close');

  // v0.42.0/v0.43.0: eigene Häuser für Level 2–12 (Tobias, Chat 26: Möglichkeit B) – im neuen
  // Streifen links (4 × 14 Felder), je Haus ein Teil, das sich beim Arbeiten bewegt oder leuchtet
  const houseTypes = ['steinbruch', 'steinmetz', 'schmelzhuette', 'zimmerei', 'feinschmiede', 'schlosserei', 'flachsbreche', 'webstube', 'kraeuterstube', 'schreibstube', 'uhrmacherei', 'apotheke'];
  const houseIds = await game(page, (types) => {
    const p = window.__game.state.plot;
    return types.map((type, i) => window.__game.place(type, p.x + (i % 2) * 2, p.y + (i < 6 ? 0 : 7) + Math.floor((i % 6) / 2) * 2, 0));
  }, houseTypes);
  check(houseIds.every((id) => id !== null), `Zwölf eigene Häuser gesetzt (${houseIds.join(', ')})`);
  await game(page, (ids) => {
    const raw = { steinbruch: 'felsbrocken', schmelzhuette: 'eisenerz', flachsbreche: 'flachspflanze' };
    for (const id of ids) {
      const b = window.__game.state.buildings.find((item) => item.id === id);
      if (raw[b.type]) Object.assign(b.prod, { loaded: true, input: raw[b.type], remaining: 200, timer: 0 });
      else Object.assign(b.prod, { busy: true, timer: 0 });
    }
    const c = window.__game.camera;
    const p = window.__game.state.plot;
    c.distance = 17;
    c.target.set(p.x + 2, 0, p.y + 6.5);
    c.update();
  }, houseIds);
  await sleep(1500);
  const motions = await game(page, (ids) => ids.map((id) => window.__game.view3d.motion(id)), houseIds);
  const want = {
    steinbruch: ['swing'],
    steinmetz: ['dustSpot'],
    schmelzhuette: ['chimneyTop', 'glow'],
    zimmerei: ['spin'],
    feinschmiede: ['spin'],
    schlosserei: ['chimneyTop', 'glow'],
    flachsbreche: ['spin'],
    webstube: ['sway'],
    kraeuterstube: ['chimneyTop'],
    schreibstube: ['glow'],
    uhrmacherei: ['spin'],
    apotheke: ['glow'],
  };
  houseTypes.forEach((type, i) => {
    const m = motions[i];
    const moving = ['spin', 'swing', 'sway'].some((k) => want[type].includes(k)) ? m.sum > 0 : true;
    check(Boolean(m) && want[type].every((k) => m.kinds.includes(k)) && moving, `${type}: eigenes Haus, beim Arbeiten ${want[type].join(' + ')} (${JSON.stringify(m)})`);
  });
  await shot('3d-11b-neue-haeuser');
  // v0.66.0 (Tobias, Chat 36): Fabrik-Geräusche beim Heranzoomen – nur
  // arbeitende Gebäude nahe der Mitte (hier Zimmerei: Säge; Feinschmiede und
  // Schlosserei: Hammer), höchstens 4; von weitem (nur Statuslichter) still
  const heardNear = (await game(page, () => window.__game.audio())).factory;
  const heardSounds = new Set(heardNear.map((h) => h.sound));
  check(
    heardNear.length > 0 && heardNear.length <= 4 && heardSounds.has('saege') && heardSounds.has('hammer') && heardNear.every((h) => h.volume > 0),
    `Fabrik-Geräusche nah: ${JSON.stringify(heardNear)}`,
  );
  await game(page, () => {
    window.__game.camera.distance = 80;
    window.__game.camera.update();
  });
  await sleep(700);
  const heardFar = (await game(page, () => window.__game.audio())).factory;
  check(heardFar.length === 0, `Von weitem still (${JSON.stringify(heardFar)})`);

  // v0.55.0: Zauberkessel (Level 15) – Turm, Herd und Eisenkessel; beim Brauen
  // glühen Feuer und Trank, Dampf steigt auf
  const kesselId = await game(page, () => {
    const g = window.__game;
    const p = g.state.plot;
    for (let y = p.y; y < p.y + p.height - 1; y++) {
      for (let x = p.x + 4; x < p.x + p.width - 1; x++) {
        if (![0, 1].every((dx) => [0, 1].every((dy) => g.isFree(x + dx, y + dy)))) continue;
        const id = g.place('zauberkessel', x, y, 0);
        if (id === null) continue;
        const b = g.state.buildings.find((item) => item.id === id);
        Object.assign(b.prod, { busy: true, timer: 0, fuel: 50 });
        g.camera.distance = 9;
        g.camera.target.set(x + 1, 0, y + 1);
        g.camera.update();
        return id;
      }
    }
    return null;
  });
  await sleep(1200);
  const kesselMotion = kesselId === null ? null : await game(page, (id) => window.__game.view3d.motion(id), kesselId);
  check(
    Boolean(kesselMotion) && ['chimneyTop', 'glow'].every((k) => kesselMotion.kinds.includes(k)),
    `Zauberkessel: eigenes Haus, beim Brauen Dampf + Glühen (${JSON.stringify(kesselMotion)})`,
  );
  // v0.66.0: Der Kessel blubbert (als Schleife), wenn man nah dran ist
  const heardKessel = (await game(page, () => window.__game.audio())).factory;
  check(heardKessel.some((h) => h.id === kesselId && h.sound === 'blubbern' && h.volume > 0.5), `Zauberkessel blubbert (${JSON.stringify(heardKessel)})`);
  await shot('3d-11c-zauberkessel');

  // v0.57.0: Kräutermühle (Level 16) – Steinhaus und Kollergang; beim Mahlen
  // läuft der Mahlstein im Kreis und Staub steigt auf
  const muehleId = await game(page, () => {
    const g = window.__game;
    const p = g.state.plot;
    for (let y = p.y; y < p.y + p.height - 1; y++) {
      for (let x = p.x + 4; x < p.x + p.width - 1; x++) {
        if (![0, 1].every((dx) => [0, 1].every((dy) => g.isFree(x + dx, y + dy)))) continue;
        const id = g.place('kraeutermuehle', x, y, 0);
        if (id === null) continue;
        const b = g.state.buildings.find((item) => item.id === id);
        Object.assign(b.prod, { busy: true, timer: 0 });
        g.camera.distance = 9;
        g.camera.target.set(x + 1, 0, y + 1);
        g.camera.update();
        return id;
      }
    }
    return null;
  });
  await sleep(1200);
  const muehleMotion = muehleId === null ? null : await game(page, (id) => window.__game.view3d.motion(id), muehleId);
  check(
    Boolean(muehleMotion) && ['spin', 'dustSpot'].every((k) => muehleMotion.kinds.includes(k)) && muehleMotion.sum > 0,
    `Kräutermühle: eigenes Haus, beim Mahlen läuft der Mahlstein und staubt (${JSON.stringify(muehleMotion)})`,
  );
  await shot('3d-11c-kraeutermuehle');

  // v0.60.0: Instrumentenbau (Level 19) – Steinhaus, davor eine Armillarsphäre aus
  // Messingringen, die sich beim Arbeiten dreht, daneben ein Messtisch mit leuchtender Linse
  const instrumentId = await game(page, () => {
    const g = window.__game;
    const p = g.state.plot;
    for (let y = p.y; y < p.y + p.height - 1; y++) {
      for (let x = p.x + 4; x < p.x + p.width - 1; x++) {
        if (![0, 1].every((dx) => [0, 1].every((dy) => g.isFree(x + dx, y + dy)))) continue;
        const id = g.place('instrumentenbau', x, y, 0);
        if (id === null) continue;
        const b = g.state.buildings.find((item) => item.id === id);
        Object.assign(b.prod, { busy: true, timer: 0 });
        g.camera.distance = 9;
        g.camera.target.set(x + 1, 0, y + 1);
        g.camera.update();
        return id;
      }
    }
    return null;
  });
  await sleep(1200);
  const instrumentMotion = instrumentId === null ? null : await game(page, (id) => window.__game.view3d.motion(id), instrumentId);
  check(
    Boolean(instrumentMotion) && ['spin', 'glow'].every((k) => instrumentMotion.kinds.includes(k)) && instrumentMotion.sum > 0,
    `Instrumentenbau: eigenes Haus, beim Arbeiten dreht sich die Armillarsphäre und die Linse leuchtet (${JSON.stringify(instrumentMotion)})`,
  );
  await shot('3d-11c-instrumentenbau');

  // v0.63.0: Kunstschreinerei (Drechselbank dreht sich, Zifferblatt der Standuhr
  // leuchtet) und Elixierküche (Rührstab kreist, Fläschchen leuchten) – Level 20
  // v0.68.0: Lehmgrube (die Seilwinde dreht sich) und Töpferei (die Drehscheibe
  // dreht sich, der Brennofen glüht und raucht) – Level 21
  for (const [type, text, kinds] of [
    ['kunstschreinerei', 'Kunstschreinerei: eigenes Haus, beim Arbeiten dreht sich das Werkstück auf der Drechselbank und das Zifferblatt leuchtet', ['spin', 'glow']],
    ['elixierkueche', 'Elixierküche: eigenes Haus (violetter Turm), beim Arbeiten kreist der Rührstab und die Fläschchen leuchten', ['spin', 'glow']],
    ['lehmgrube', 'Lehmgrube: eigene Grube mit Dach, beim Arbeiten dreht sich die Seilwinde', ['spin']],
    ['toepferei', 'Töpferei: eigenes Haus, beim Arbeiten dreht sich die Drehscheibe und der Brennofen glüht und raucht', ['spin', 'glow', 'chimneyTop']],
    // v0.70.0: Schleiferei (Level 22) – Wasserrad und Schleifstein drehen sich,
    // Funken leuchten, die Esse raucht
    ['schleiferei', 'Schleiferei: eigenes Haus, beim Arbeiten drehen sich Wasserrad und Schleifstein, Funken leuchten und die Esse raucht', ['wheel', 'spin', 'glow', 'chimneyTop']],
    // v0.73.0: Badestube (Level 23) – die Tücher schwingen, das Feuer unter dem
    // Kessel glüht, der Schornstein raucht und aus dem Zuber steigt Dampf
    ['badestube', 'Badestube: eigenes Haus, beim Arbeiten schwingen die Tücher, das Feuer glüht, der Schornstein raucht und der Zuber dampft', ['sway', 'glow', 'chimneyTop', 'dustSpot']],
    // v0.76.0: Drahtzieherei und Meisterwerkstatt (Level 24) – die Trommel der
    // Ziehbank dreht sich, der Glühofen glüht, die Ketten schwingen; in der
    // Meisterwerkstatt pendelt die Uhr am Schild, das Messingrad dreht sich
    ['drahtzieherei', 'Drahtzieherei: eigenes Haus, beim Arbeiten dreht sich die Ziehtrommel, der Glühofen glüht, die Ketten schwingen und der Schornstein raucht', ['spin', 'glow', 'sway', 'chimneyTop']],
    ['meisterwerkstatt', 'Meisterwerkstatt: eigenes Haus, beim Arbeiten pendelt die Uhr am Schild, das Messingrad dreht sich und die Lampe leuchtet', ['spin', 'glow', 'sway']],
    // v0.77.0: Gießerei und Buchbinderei (Level 25) – in der Gießgrube glüht der
    // Stahl, die Glocke schwingt im Gerüst; die Spindel der Buchpresse dreht sich
    ['giesserei', 'Gießerei: eigenes Haus, beim Arbeiten glüht der Stahl in der Grube, die Glocke schwingt und der Schornstein raucht', ['glow', 'sway', 'chimneyTop']],
    ['buchbinderei', 'Buchbinderei: eigenes Haus, beim Arbeiten dreht sich die Spindel der Buchpresse und die Lampe am Pult leuchtet', ['spin', 'glow']],
  ]) {
    const id = await game(page, (t) => {
      const g = window.__game;
      const p = g.state.plot;
      for (let y = p.y; y < p.y + p.height - 1; y++) {
        for (let x = p.x + 4; x < p.x + p.width - 1; x++) {
          if (![0, 1].every((dx) => [0, 1].every((dy) => g.isFree(x + dx, y + dy)))) continue;
          const placed = g.place(t, x, y, 0);
          if (placed === null) continue;
          const b = g.state.buildings.find((item) => item.id === placed);
          // die Lehmgrube ist ein Rohstoff-Gebäude: Tonerde liegt drin
          if (t === 'lehmgrube') Object.assign(b.prod, { loaded: true, input: 'tonerde', remaining: 200, timer: 0 });
          else Object.assign(b.prod, { busy: true, timer: 0 });
          g.camera.distance = 9;
          g.camera.target.set(x + 1, 0, y + 1);
          g.camera.update();
          return placed;
        }
      }
      return null;
    }, type);
    await sleep(1200);
    const motion = id === null ? null : await game(page, (bid) => window.__game.view3d.motion(bid), id);
    check(Boolean(motion) && kinds.every((k) => motion.kinds.includes(k)) && motion.sum > 0, `${text} (${JSON.stringify(motion)})`);
    await shot(`3d-11c-${type}`);
  }

  // v0.46.0: Waren auf dem Band mit eigenem Aussehen (Tobias, Chat 27) – alle Waren
  // nebeneinander auf Bändern, je Ware eine eigene Form, nicht größer als ein Feld
  const goodsArea = await game(page, async () => {
    const { ITEMS } = await import('./src/core/data/items.js');
    const types = Object.keys(ITEMS).filter((t) => !ITEMS[t].raw && ITEMS[t].price);
    const g = window.__game;
    const p = g.state.plot;
    // v0.68.0: 68 Waren – 10 nebeneinander, damit 7 Reihen reichen (v0.70.0: 75 Waren, 8 Reihen; v0.73.0: 81 Waren, 9 Reihen; v0.76.0: 86 Waren, 9 Reihen)
    // v0.77.0: 92 Waren – 10 nebeneinander (10 Reihen), sonst breiter mit weniger Reihen
    for (const cols of [10, 12, 14]) {
    const rows = Math.ceil(types.length / cols);
    for (let y0 = p.y; y0 + rows <= p.y + p.height; y0++) {
      for (let x0 = p.x; x0 + cols <= p.x + p.width; x0++) {
        let free = true;
        for (let i = 0; i < cols * rows && free; i++) free = g.isFree(x0 + (i % cols), y0 + Math.floor(i / cols));
        if (!free) continue;
        types.forEach((type, i) => {
          g.state.belts[`${x0 + (i % cols)},${y0 + Math.floor(i / cols)}`] = { outs: ['E'], item: { type, progress: 1, from: 'W' } };
        });
        g.camera.distance = 9;
        g.camera.target.set(x0 + cols / 2, 0, y0 + rows / 2);
        g.camera.update();
        g.simulate(0);
        return { x0, y0, cols, rows, types };
      }
    }
    }
    return null;
  });
  check(Boolean(goodsArea), `Freie Fläche für ein Band mit allen Waren gefunden (${goodsArea ? `${goodsArea.x0},${goodsArea.y0}` : 'keine'})`);
  if (goodsArea) {
    await sleep(1500);
    const shapes = await game(page, () => window.__game.view3d.itemShapes());
    const byType = new Map(shapes.map((s) => [s.type, s]));
    const missing = goodsArea.types.filter((t) => !byType.has(t));
    // v0.70.0: 75 Waren (mit Level 22); v0.73.0: 81 Waren (mit Level 23); v0.76.0: 86 Waren (mit Level 24); v0.77.0: 92 (mit Level 25)
    // v0.77.3 (M2 Teil A): alle Waren des Spiels auf dem Band mit Form; darunter genau die
    // 92 Waren bis Level 25 aus tests/bis25.js (nicht nur ihre Anzahl) – neue Level kommen dazu
    const { WAREN25, items25 } = await bis25();
    const old25 = items25(goodsArea.types);
    const sameOld = old25.length === WAREN25.length && [...old25].sort().join() === [...WAREN25].sort().join();
    check(missing.length === 0 && sameOld, `Alle ${goodsArea.types.length} Waren liegen auf dem Band und haben eine Form, darunter genau die ${WAREN25.length} Waren bis Level 25 (fehlt: ${missing.join(', ') || '–'}; bis Level 25: ${old25.length}${sameOld ? '' : `, anders als tests/bis25.js: ${[...old25.filter((x) => !WAREN25.includes(x)), ...WAREN25.filter((x) => !old25.includes(x))].join(', ')}`})`);
    const tooBig = shapes.filter((s) => s.size[0] > 0.62 || s.size[2] > 0.62 || s.size[1] > 0.42).map((s) => `${s.type} ${s.size.join('×')}`);
    check(tooBig.length === 0, `Jede Ware passt aufs Band: höchstens 0,62 breit und 0,42 hoch (${tooBig.join(', ') || 'alle passen'})`);
    const heavy = shapes.filter((s) => s.triangles > 900).map((s) => `${s.type} ${s.triangles}`);
    check(heavy.length === 0, `Jede Ware hat höchstens 900 Dreiecke (${heavy.join(', ') || `meist ${Math.max(...shapes.map((s) => s.triangles))}`})`);
    await shot('3d-11c-waren');
    await game(page, (area) => {
      const g = window.__game;
      area.types.forEach((type, i) => delete g.state.belts[`${area.x0 + (i % area.cols)},${area.y0 + Math.floor(i / area.cols)}`]);
      g.simulate(0);
    }, goodsArea);
  }

  // v0.47.0 (Tobias, Chat 28: „diese Kräuter sehen alle gleich aus“): Im Beet
  // wachsen die Pflanzen sichtbar in ihrer eigenen Form (Keimling, klein,
  // Knospen, reif); die Erntebank hat Knöpfe mit großem Bild und Namen, das
  // Infofenster einen Rahmen aus Kenneys UI Pack Adventure.
  const shopLevelBefore = await game(page, () => window.__game.state.shopLevel);
  const beds = await game(page, () => {
    const g = window.__game;
    const p = g.state.plot;
    // v0.59.0: dazu der Farn (Level 18)
    const seeds = ['leinsamen', 'ringelblumensamen', 'schafgarbensamen', 'kamillensamen', 'farnsporen'];
    const ids = [];
    for (let y = p.y; y + 2 <= p.y + p.height && ids.length < 5; y += 2) {
      for (let x = p.x + 4; x + 2 <= p.x + p.width && ids.length < 5; x += 2) {
        if (![0, 1, 2, 3].every((i) => g.isFree(x + (i % 2), y + Math.floor(i / 2)))) continue;
        const id = g.place('beet', x, y, 0);
        if (id === null) continue;
        Object.assign(g.state.buildings.find((b) => b.id === id).prod, { crop: seeds[ids.length], timer: 0 });
        ids.push(id);
      }
    }
    const first = g.state.buildings.find((b) => b.id === ids[0]);
    const last = g.state.buildings.find((b) => b.id === ids[ids.length - 1]);
    if (first && last) {
      const x0 = Math.min(first.x, last.x);
      const y0 = Math.min(first.y, last.y);
      g.camera.fitRect({ x: x0, y: y0, width: Math.max(first.x, last.x) + 2 - x0, height: Math.max(first.y, last.y) + 2 - y0 });
    }
    g.simulate(0);
    return ids;
  });
  check(beds.length === 5, `Fünf Beete gesetzt (${beds.join(', ')})`);
  const plants = ['flachspflanze', 'ringelblume', 'schafgarbe', 'kamille', 'farn'];
  // Die Beete werden etwa 8-mal pro Sekunde geprüft; im Test-Browser laufen nur
  // wenige Bilder pro Sekunde – deshalb auf die erwartete Stufe warten.
  const cropsAt = async (stage) => {
    const want = plants.map((t) => `${t}|${stage}`).join();
    await page
      .waitForFunction(([ids, w]) => ids.map((id) => window.__game.view3d.crop(id)).join() === w, [beds, want], { timeout: 8000 })
      .catch(() => {});
    return game(page, (ids) => ids.map((id) => window.__game.view3d.crop(id)), beds);
  };
  const seedlings = await cropsAt(0);
  check(seedlings.join() === plants.map((t) => `${t}|0`).join(), `Frisch gesät: Keimlinge im Beet (${seedlings.join(', ')})`);
  await game(page, () => window.__game.simulate(1800 * 0.65));
  const buds = await cropsAt(2);
  check(buds.join() === plants.map((t) => `${t}|2`).join(), `Nach 65 % der Zeit: große Pflanzen mit Knospen (${buds.join(', ')})`);
  await game(page, () => window.__game.simulate(1800));
  const ripe = await cropsAt(3);
  check(ripe.join() === plants.map((t) => `${t}|3`).join(), `Reif: jede Pflanze blüht in ihrer Form (${ripe.join(', ')})`);
  await shot('3d-11d-beete');
  // Erntebank: alle fünf Pflanzen freigeschaltet (Level 18), Knöpfe mit Bild und Namen
  const bench = houseIds[houseTypes.indexOf('flachsbreche')];
  await game(page, (id) => {
    const g = window.__game;
    g.state.shopLevel = 18;
    const b = g.state.buildings.find((item) => item.id === id);
    g.camera.fitRect({ x: b.x - 3, y: b.y - 2, width: 8, height: 6 });
    g.simulate(0);
  }, bench);
  await sleep(300);
  const benchAt = await game(page, (id) => window.__game.view3d.building(id), bench);
  await page.touchscreen.tap(benchAt.x, benchAt.y);
  await sleep(400);
  const herbButtons = await page.evaluate(() =>
    [...document.querySelectorAll('#info-panel button.herb')].filter((b) => !b.hidden).map((b) => ({
      text: b.textContent.trim(),
      icon: b.querySelector('canvas.item-icon')?.dataset.size,
    })),
  );
  check(
    herbButtons.length === 5 && herbButtons.every((b) => b.icon === '34') && ['Flachspflanze', 'Ringelblume', 'Schafgarbe', 'Kamille', 'Farn'].every((n, i) => herbButtons[i].text.includes(n)),
    `Erntebank: fünf Knöpfe mit großem Bild und Namen (${herbButtons.map((b) => b.text).join(', ')})`,
  );
  const frame = await page.evaluate(() => getComputedStyle(document.getElementById('info-panel')).borderImageSource);
  check(frame.includes('panel_brown_corners_a'), `Infofenster mit Kenneys Holzrahmen (${frame.slice(-40)})`);
  const benchFit = await infoFits(page);
  check(benchFit.length === 0, `Erntebank: nichts ragt aus dem Fenster (${benchFit.join(', ') || 'alles passt'})`);
  await shot('3d-11e-erntebank');
  await page.tap('#info-close');
  await game(page, ([ids, level]) => {
    const g = window.__game;
    g.state.buildings = g.state.buildings.filter((b) => !ids.includes(b.id));
    g.state.shopLevel = level;
    g.simulate(0);
  }, [beds, shopLevelBefore]);

  // v0.48.0 (Tobias, Chat 28): große Fenster und Menü im Kenney-Stil, der
  // gewählte Reiter dunkles Holz; Menü ☰ → „🔊 Audio“ – Klänge beim ersten
  // Start aus, Einstellung im Browser des Geräts (nicht im Spielstand)
  await page.tap('#btn-shop');
  await sleep(300);
  // v0.50.0: „⚖️ Tobias' Laden“ mit ✏️ zum Ändern
  check((await page.textContent('#modal-content h2')).startsWith("⚖️ Tobias' Laden"), `Laden-Fenster mit Namen (${await page.textContent('#modal-content h2')})`);
  await page.tap('#shop-rename');
  await sleep(250);
  check((await page.textContent('#modal-content h2')) === '✏️ Name ändern' && (await page.inputValue('#name-input')) === 'Tobias', '✏️ öffnet „Name ändern“ mit dem jetzigen Namen');
  await page.fill('#name-input', 'Anna');
  await page.keyboard.press('Enter');
  await sleep(300);
  check(
    (await page.textContent('#modal-content h2')).startsWith('⚖️ Annas Laden') && (await game(page, () => window.__game.state.playerName)) === 'Anna',
    `Enter speichert, zurück im Laden: „${(await page.textContent('#modal-content h2')).replace('✏️', '').trim()}“`,
  );
  await shot('3d-0c-laden-name');
  await page.tap('#shop-rename');
  await sleep(250);
  await page.fill('#name-input', 'Tobias');
  await page.tap('#name-ok');
  await sleep(300);
  const shopLook = await page.evaluate(() => ({
    frame: getComputedStyle(document.querySelector('#modal .modal-box')).borderImageSource,
    tab: getComputedStyle(document.querySelector('#modal .tabs .tab.active')).borderImageSource,
    other: getComputedStyle(document.querySelector('#modal .tabs .tab:not(.active)')).borderImageSource,
  }));
  check(
    shopLook.frame.includes('panel_brown_corners_a') && shopLook.tab.includes('button_dark') && shopLook.other.includes('button_brown'),
    `Laden: Holzrahmen, gewählter Reiter dunkles Holz, die anderen hell (${[shopLook.frame, shopLook.tab, shopLook.other].map((u) => u.split('/').pop()).join(', ')})`,
  );
  await page.tap('#modal-close');
  await sleep(200);
  await page.tap('#btn-menu');
  await sleep(150);
  // v0.67.0 (Tobias, Chat 37): Das Menü ist ein Fenster in der Mitte – links
  // Einstellungen (Musik, Geräusche, Vollbild), rechts Spielstand, unten
  // Mitwirkende, Testmodus und Version
  const menuLook = await page.evaluate(() => {
    const box = document.querySelector('#menu .menu-box').getBoundingClientRect();
    const heads = [...document.querySelectorAll('#menu .menu-col h3')].map((h) => h.textContent);
    const inBox = [...document.querySelectorAll('#menu button')].filter((b) => b.offsetParent).every((b) => {
      const r = b.getBoundingClientRect();
      return r.left >= box.left - 0.5 && r.right <= box.right + 0.5 && r.bottom <= box.bottom + 0.5 && b.scrollWidth <= b.clientWidth + 1;
    });
    return {
      centered: Math.abs(box.left + box.width / 2 - innerWidth / 2) < 2 && Math.abs(box.top + box.height / 2 - innerHeight / 2) < 30,
      fits: box.top >= 0 && box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth,
      heads: heads.join(', '),
      inBox,
      sliders: document.querySelectorAll('#menu-audio input[type="range"]').length,
      frame: getComputedStyle(document.querySelector('#menu .menu-box')).borderImageSource.includes('panel_brown_corners_a'),
    };
  });
  check(
    menuLook.centered && menuLook.fits && menuLook.heads === 'Einstellungen, Spielstand' && menuLook.inBox && menuLook.sliders === 2 && menuLook.frame && (await page.isVisible('#menu-credits')),
    `Menü ☰: Fenster in der Mitte im Holzrahmen, „Einstellungen“ mit zwei Reglern und „Spielstand“, alles passt (${JSON.stringify(menuLook)})`,
  );
  // v0.66.0 (Tobias, Chat 36): zwei Bereiche, beim ersten Start an, aber leise
  // (Musik 30 %, Geräusche 50 %); neuer Speicherplatz „erstesspiel-audio-2“
  const audioRead = () =>
    page.evaluate(() => ({
      music: document.getElementById('audio-music-toggle').textContent,
      musicValue: document.querySelector('.audio-row[data-part="music"] .audio-volume-text').textContent,
      sound: document.getElementById('audio-sound-toggle').textContent,
      soundValue: document.querySelector('.audio-row[data-part="sound"] .audio-volume-text').textContent,
      stored: JSON.parse(localStorage.getItem('erstesspiel-audio-2')),
      old: localStorage.getItem('erstesspiel-audio'),
      box: document.querySelector('#menu .menu-box').getBoundingClientRect().toJSON(),
    }));
  const audioStart = await audioRead();
  check(
    audioStart.music.includes('Musik: an') && audioStart.musicValue === '30 %' && audioStart.sound.includes('Geräusche: an') && audioStart.soundValue === '50 %',
    `Audio beim ersten Start an, aber leise (${audioStart.music} ${audioStart.musicValue}, ${audioStart.sound} ${audioStart.soundValue})`,
  );
  check(
    JSON.stringify(audioStart.stored) === JSON.stringify({ music: true, musicVolume: 0.3, sounds: true, soundVolume: 0.5 }) && audioStart.old === null,
    `Einstellung auf dem Gerät unter „erstesspiel-audio-2“ (${JSON.stringify(audioStart.stored)})`,
  );
  await game(page, () => {
    const slider = document.getElementById('audio-music-volume');
    slider.value = '60';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.tap('#audio-sound-toggle');
  await sleep(200);
  const audioChanged = await audioRead();
  check(
    audioChanged.musicValue === '60 %' && audioChanged.sound.includes('aus') && audioChanged.stored.musicVolume === 0.6 && audioChanged.stored.sounds === false && audioChanged.stored.music === true,
    `Musik 60 %, Geräusche aus – gemerkt (${JSON.stringify(audioChanged.stored)})`,
  );
  check(audioChanged.box.y >= 0 && audioChanged.box.bottom <= vp.height && audioChanged.box.right <= vp.width, 'Menü-Fenster passt auf den Bildschirm');
  await shot('3d-11f-audio');
  // Musik: läuft seit dem ersten Antippen; nach dem Stück 30–60 s Stille, dann
  // ein anderes Stück; aus und wieder an
  const tracks = ['bards-tale', 'a-new-town', 'frets', 'dream'];
  // Der Test ist langsam – das erste Stück kann schon zu Ende sein, dann läuft die Pause
  const music0 = await game(page, () => window.__game.audio());
  check(
    music0.unlocked && music0.music.started >= 1 && tracks.includes(music0.music.track) && music0.music.src.endsWith(`${music0.music.track}.mp3`) && (music0.music.playing || music0.music.pauseLeft <= 60),
    `Musik seit dem ersten Antippen: „${music0.music.track}“ ${music0.music.playing ? 'läuft' : `ist zu Ende, noch ${music0.music.pauseLeft} s Stille`} (${JSON.stringify(music0.music)})`,
  );
  const music1 = music0.music.playing ? music0 : await game(page, () => window.__game.audioTest({ skipPause: true }));
  check(music1.music.playing && !music1.music.blocked, `Musik spielt: „${music1.music.track}“`);
  const pause = await game(page, () => window.__game.audioTest({ endTrack: true }));
  check(!pause.music.playing && pause.music.pauseLeft >= 29 && pause.music.pauseLeft <= 60, `Nach dem Stück Stille: noch ${pause.music.pauseLeft} s`);
  const music2 = await game(page, () => window.__game.audioTest({ skipPause: true }));
  check(music2.music.playing && music2.music.track !== music1.music.track && music2.music.started === music1.music.started + 1, `Danach ein anderes Stück („${music1.music.track}“ → „${music2.music.track}“)`);
  await page.tap('#audio-music-toggle');
  await sleep(150);
  const musicOff = await game(page, () => window.__game.audio());
  check(!musicOff.music.playing && (await page.textContent('#audio-music-toggle')).includes('aus'), 'Musik aus: hält an');
  await page.tap('#audio-music-toggle');
  await page.tap('#audio-sound-toggle');
  await sleep(150);
  const musicOn = await game(page, () => window.__game.audio());
  check(musicOn.music.playing && musicOn.music.started === music2.music.started + 1, `Musik wieder an: gleich ein Stück („${musicOn.music.track}“)`);
  await game(page, () => {
    const slider = document.getElementById('audio-music-volume');
    slider.value = '30';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const audioBack = await audioRead();
  check(JSON.stringify(audioBack.stored) === JSON.stringify({ music: true, musicVolume: 0.3, sounds: true, soundVolume: 0.5 }), 'Audio wieder wie am Anfang');
  // v0.67.0: Vollbild als Schalter im Fenster – das Fenster bleibt dabei offen
  const fullBefore = await page.textContent('#menu-fullscreen');
  await page.tap('#menu-fullscreen');
  await sleep(400);
  await page
    .waitForFunction(() => document.getElementById('menu-fullscreen').textContent === `⛶ Vollbild: ${document.fullscreenElement ? 'an' : 'aus'}`, null, { timeout: 8000 })
    .catch(() => {});
  const fullAfter = await page.evaluate(() => ({
    text: document.getElementById('menu-fullscreen').textContent,
    on: Boolean(document.fullscreenElement),
    menuOpen: !document.getElementById('menu').hidden,
  }));
  check(
    fullBefore === '⛶ Vollbild: aus' && fullAfter.menuOpen && fullAfter.text === `⛶ Vollbild: ${fullAfter.on ? 'an' : 'aus'}`,
    `„⛶ Vollbild“ ist ein Schalter im Fenster, das Fenster bleibt offen (${JSON.stringify(fullAfter)})`,
  );
  if (fullAfter.on) {
    await page.tap('#menu-fullscreen');
    await sleep(400);
  }
  // ✕ schließt das Menü, daneben tippen auch
  await page.tap('#menu-close');
  await sleep(150);
  check(!(await page.isVisible('#menu')), '✕ schließt das Menü');
  await page.tap('#btn-menu');
  await sleep(150);
  await page.mouse.click(8, vp.height / 2);
  await sleep(150);
  check(!(await page.isVisible('#menu')), 'Daneben tippen schließt das Menü');
  // v0.66.0: „📜 Mitwirkende“ – alle Namen
  await page.tap('#btn-menu');
  await sleep(150);
  await page.tap('#menu-credits');
  await sleep(250);
  const credits = await page.evaluate(() => ({
    title: document.querySelector('#modal-content h2').textContent,
    text: document.getElementById('modal-content').textContent,
    box: document.querySelector('#modal .modal-box').getBoundingClientRect().toJSON(),
  }));
  check(
    credits.title === '📜 Mitwirkende' && ['RandomMind', 'The Cynic Project', 'Pro Sensory', 'jkjkke', 'Kenney', 'Brian MacIntosh', 'BigSoundBank', 'rubberduck', 'three.js'].every((n) => credits.text.includes(n)),
    'Mitwirkende: alle Musiker, Klänge, Modelle und three.js',
  );
  check(credits.box.y >= 0 && credits.box.bottom <= vp.height + 0.5 && credits.box.right <= vp.width, `Fenster „Mitwirkende“ passt (${Math.round(credits.box.bottom)} ≤ ${vp.height})`);
  await shot('3d-11g-mitwirkende');
  await page.tap('#modal-close');
  await sleep(150);
  // v0.49.0: Leisten im selben Stil – Holzknöpfe. v0.67.0: die Schnellleiste
  // aus Holzknöpfen mit Bildern; „Bauen“ öffnet sofort den Katalog.
  const barLook = await page.evaluate(() => {
    const src = (sel) => getComputedStyle(document.querySelector(sel)).borderImageSource.split('/').pop().replace(/["')]/g, '');
    const bar = [...document.querySelectorAll('#bottom-bar button')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect());
    return {
      tool: src('#build-bar .build-item[data-tool="belt"]'),
      build: src('#btn-build'),
      menu: src('#btn-menu'),
      shop: src('#btn-shop'),
      barFits: bar.every((r) => r.left >= 0 && r.right <= innerWidth),
    };
  });
  check(
    barLook.tool === 'button_brown.png' && barLook.build === 'button_brown.png' && barLook.menu === 'button_brown.png' && barLook.shop === 'button_brown.png' && barLook.barFits,
    `Knöpfe unten und oben: Holzknöpfe, alles im Bild (${JSON.stringify(barLook)})`,
  );
  await shot('3d-11g-bauleiste');
  await openCatalog(page, 'stein');
  const catLook = await page.evaluate(() => {
    const src = (sel) => getComputedStyle(document.querySelector(sel)).borderImageSource.split('/').pop().replace(/["')]/g, '');
    return { active: src('#catalog .catalog-area.active'), other: src('#catalog .catalog-area:not(.active)'), tile: src('#catalog .catalog-grid .build-item') };
  });
  check(
    catLook.active === 'button_dark.png' && catLook.other === 'button_brown.png' && catLook.tile === 'button_brown.png',
    `Katalog: offener Bereich dunkles Holz, die anderen und die Kacheln Holzknöpfe (${JSON.stringify(catLook)})`,
  );
  await shot('3d-11h-katalog');
  await page.tap('#modal-close');
  await sleep(200);

  // v0.54.0: Gespeichert wird auf dem Platz des früheren 3D-Tests, die alte 2D-Fabrik bleibt
  await game(page, () => window.__game.saveNow());
  const slots = await game(page, () => ({
    test: localStorage.getItem('erstesspiel-spielstand-3d-test'),
    real: localStorage.getItem('erstesspiel-spielstand'),
  }));
  check(Boolean(slots.test) && slots.real === real, 'Spielstand unter „erstesspiel-spielstand-3d-test“, der alte 2D-Spielstand bleibt unverändert');
  check(errors.length === 0, `Keine Fehler in der Konsole${errors.length ? ': ' + errors.join(' | ') : ''}`);

  // v0.39.0: Belastungstest – im Testmodus aus dem Menü, volle Fabrik, wird nie gespeichert
  await page.tap('#btn-menu');
  await sleep(100);
  check(!(await page.isVisible('#menu-stress')), 'Ohne Testmodus kein Belastungstest im Menü');
  // v0.53.0: Vollbild und Versionsnummer stehen im Menü
  const menuExtras = await page.evaluate(() => {
    const shown = (id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.bottom <= window.innerHeight;
    };
    return { full: shown('menu-fullscreen'), fullText: document.getElementById('menu-fullscreen').textContent, version: shown('menu-version') };
  });
  check(menuExtras.full && menuExtras.fullText.includes('Vollbild') && menuExtras.version, `Menü: „⛶ Vollbild“ und Versionsnummer sichtbar (${JSON.stringify(menuExtras)})`);
  await shot('3d-menu');
  await page.tap('#menu-test-mode');
  await sleep(150);
  await page.tap('#btn-menu');
  await sleep(100);
  const stressMenu = await page.locator('#menu .menu-box').boundingBox();
  check((await page.isVisible('#menu-stress')) && stressMenu.y + stressMenu.height <= vp.height, `Testmodus: „🏭 Belastungstest“ im Menü, Menü passt (${Math.round(stressMenu.y + stressMenu.height)} ≤ ${vp.height})`);
  const ownBuildings = await game(page, () => window.__game.state.buildings.length);
  await page.tap('#menu-stress');
  await page.waitForURL(/belastungstest=1/);
  await waitForGame(page, { timeout: 60000 });
  // v0.50.0: Der Belastungstest fragt nicht nach dem Namen (er wird nie gespeichert)
  check((await game(page, () => window.__game.state.playerName)) === '', 'Belastungstest: kein „Wie heißt du?“');
  // vor dem Wechsel hat das 3D-Spiel gespeichert – ab hier darf sich nichts mehr ändern
  const before3d = await game(page, () => localStorage.getItem('erstesspiel-spielstand-3d-test'));
  await sleep(1500);
  const stress = await game(page, () => ({ counts: window.__game.view3d.counts(), level: window.__game.state.shopLevel, plot: [window.__game.state.plot.width, window.__game.state.plot.height] }));
  // v0.64.0: auf der größten Fläche (Level 20, 62 × 54, 270 Gebäude) statt Level 13 (46 × 38, 156 Gebäude)
  // v0.69.0: Level 21, 70 × 62, 378 Gebäude; v0.70.0: Level 22, 78 × 70, 483 Gebäude
  // v0.73.0: Level 23, 86 × 78, 546 Gebäude; v0.76.0: Level 24, 94 × 86, 696 Gebäude
  // v0.77.0: Level 25, 102 × 94, 837 Gebäude
  // v0.77.3 (M2 Teil A, wie tests/belastungstest.test.js seit M1): mindestens die Fabrik von
  // Level 25 – ein neues Level mit mehr Fläche macht sie größer und ändert diese Zeile nicht
  check(
    stress.counts.buildings >= 837 && stress.counts.belts >= 1600 && stress.level >= 25 && stress.plot[0] >= 102 && stress.plot[1] >= 94,
    `Volle Fabrik in 3D, mindestens wie auf Level 25 (102 × 94, 837 Gebäude, 1.600 Bänder): ${JSON.stringify(stress)}`,
  );
  check(await page.isVisible('#stress-banner'), 'Hinweis „Belastungstest … Bilder/s ablesen“ mit „↩ Beenden“');
  // v0.40.0: 3D schneller – weit weg nur Statuslichter, wenige Zeichenaufrufe je Bild (vorher bis 6.200)
  const view = async (d) => {
    await game(page, (dist) => {
      const c = window.__game.camera;
      const p = window.__game.state.plot;
      c.distance = dist;
      c.target.set(p.x + p.width / 2, 0, p.y + p.height / 2);
      c.update();
    }, d);
    await sleep(900);
    return game(page, () => ({ calls: window.__game.view3d.drawCalls(), ...window.__game.view3d.farSigns() }));
  };
  // v0.64.0: Grenze 1.000 → 1.600 – die Fabrik hat jetzt 270 statt 156 Gebäude
  // (gemessen etwa 1.340 herausgezoomt und 740–820 nah; v0.40.0 kam von 6.200)
  // v0.69.0: 378 Gebäude auf 70 × 62 – gemessen etwa 1.750–1.780 herausgezoomt,
  // 1.950 ganz heraus, 980–1.040 nah; Grenze 1.600 → 2.200
  // v0.70.0: 483 Gebäude auf 78 × 70 – Grenze 2.200 → 2.800 (gemessen siehe VERSIONEN.md)
  // v0.73.0: 546 Gebäude auf 86 × 78 – Grenze 2.800 → 3.200 (gemessen siehe VERSIONEN.md)
  // v0.74.0: Schneller zeichnen – gleiche Häuser gemeinsam (houseSets.js), von weitem
  // ohne Portal-Schimmer und Schatten nur bei Änderungen: gemessen weit 41, ganz 61,
  // nah 280 (vorher 2.260 / 2.790 / 1.320); Grenzen 300 von weitem, 800 nah
  // v0.76.0: 696 Gebäude auf 94 × 86 – gemessen weit 50, ganz 65, nah 379
  // v0.77.0: 837 Gebäude auf 102 × 94 – gemessen weit 37–38, ganz 62, nah 396–427
  const STRESS_CALLS = 800;
  const FAR_CALLS = 300;
  const far = await view(70);
  check(far.far && far.dots >= 250 && far.signs === 0 && far.calls < FAR_CALLS, `Herausgezoomt: nur Statuslichter, ${far.calls} Zeichenaufrufe je Bild (${JSON.stringify(far)})`);
  const houses = await game(page, () => window.__game.view3d.houseStats());
  check(houses.houses === stress.counts.buildings && houses.drawn === houses.houses && houses.sets <= 12, `Gleiche Häuser gemeinsam gezeichnet: ${houses.houses} Häuser in ${houses.sets} Sätzen (${JSON.stringify(houses)})`);
  const shadowsFar = await game(page, () => window.__game.view3d.shadows());
  await sleep(1000);
  const shadowsLater = await game(page, () => window.__game.view3d.shadows());
  check(!shadowsFar.auto && shadowsLater.updates === shadowsFar.updates, `Von weitem: Schatten nur bei Änderungen neu (${JSON.stringify(shadowsFar)} → ${JSON.stringify(shadowsLater)})`);
  await shot('3d-13-belastungstest-weit');
  // v0.64.0: ganz heraus – die größte Welt passt ganz ins Bild, auch auf dem Handy (v0.69.0: 70 × 62)
  const whole = await game(page, () => {
    const { camera, state } = window.__game;
    const w = state.world;
    camera.fitRect(w);
    const corners = [
      [w.x, w.y],
      [w.x + w.width, w.y],
      [w.x, w.y + w.height],
      [w.x + w.width, w.y + w.height],
    ].map(([x, z]) => camera.screenOf(x, 0, z));
    return {
      ok: corners.every((p) => p.visible && p.x >= -1 && p.y >= -1 && p.x <= camera.viewWidth + 1 && p.y <= camera.viewHeight + 1),
      distance: Math.round(camera.distance * 10) / 10,
      world: [w.width, w.height],
    };
  });
  await sleep(900);
  const wholeCalls = await game(page, () => window.__game.view3d.drawCalls());
  // v0.76.0: 94 × 86 – die Kamera darf bis 175 heraus (vorher 160)
  // v0.77.0: 102 × 94 – bis 190
  // v0.77.3 (M2 Teil A, Tobias: „Die gesamte Welt muss im Bild bleiben.“): Die eigentliche
  // Prüfung ist whole.ok – die vier Ecken der Welt, mit der echten Kamera auf den
  // Bildschirm gerechnet, liegen alle im Bild. Die Grenze für den Abstand folgt der Welt
  // (1,85 × die längere Seite, wie in camera3d.js) statt der festen 190; sie wiederholt
  // nur die Regel der Kamera und kann allein nichts beweisen.
  const zoomLimit = Math.round(1.85 * Math.max(...whole.world) * 10) / 10;
  check(
    whole.ok && whole.distance <= zoomLimit + 0.1 && wholeCalls < FAR_CALLS,
    `Ganz herausgezoomt: die ganze Welt ${whole.world.join(' × ')} im Bild (Abstand ${whole.distance} ≤ ${zoomLimit}, ${wholeCalls} Zeichenaufrufe)`,
  );
  await shot('3d-13b-belastungstest-ganz');
  const near = await view(20);
  check(!near.far && near.dots === 0 && near.signs > 0 && near.calls < STRESS_CALLS, `Herangezoomt: Schilder wieder da, ${near.calls} Zeichenaufrufe (${JSON.stringify(near)})`);
  check((await game(page, () => window.__game.view3d.shadows())).auto, 'Herangezoomt: Schatten wieder in jedem Bild');
  const bannerBox = await page.locator('#stress-banner').boundingBox();
  check(bannerBox.x >= 0 && bannerBox.x + bannerBox.width <= vp.width, `Hinweis passt auf den Bildschirm (${Math.round(bannerBox.x)}–${Math.round(bannerBox.x + bannerBox.width)})`);
  await shot('3d-12-belastungstest');
  await game(page, () => window.__game.saveNow());
  const stressSlots = await game(page, () => ({ test: localStorage.getItem('erstesspiel-spielstand-3d-test'), own: localStorage.getItem('erstesspiel-spielstand-belastungstest') }));
  check(stressSlots.test === before3d && stressSlots.own === null, 'Der Belastungstest speichert nichts – der 3D-Spielstand bleibt, wie er war');
  await page.tap('#stress-exit');
  // v0.50.0: Ladebildschirm mit Balken und Tipp – mindestens 2 Sekunden, ohne Antippen weiter
  // (gleich nach dem Seitenwechsel nachsehen, nicht erst nach dem Laden der Seite)
  await page.waitForURL((u) => !u.search.includes('belastungstest'), { waitUntil: 'commit' });
  await page.waitForFunction(() => document.getElementById('loading-tip')?.textContent || document.getElementById('loading')?.hidden, null, { timeout: 30000 });
  const bootLook = await page.evaluate(() => ({
    shown: !document.getElementById('loading').hidden,
    bar: !document.getElementById('loading-progress').hidden,
    ask: !document.getElementById('loading-name').hidden,
    tip: document.getElementById('loading-tip').textContent,
    text: document.getElementById('loading-text').textContent,
    box: document.getElementById('loading-progress').getBoundingClientRect().toJSON(),
  }));
  check(bootLook.shown && bootLook.bar && !bootLook.ask && bootLook.tip.length > 10, `Neu laden: Ladebildschirm mit Balken und Tipp, ohne Namensfrage (${bootLook.text} · ${bootLook.tip})`);
  const bootBox = bootLook.box;
  await shot('3d-0b-ladebildschirm');
  check(bootBox.x >= 0 && bootBox.x + bootBox.width <= vp.width && bootBox.y + bootBox.height <= vp.height, `Ladebalken passt auf den Bildschirm (${Math.round(bootBox.y + bootBox.height)} ≤ ${vp.height})`);
  await waitForGame(page, { timeout: 60000 });
  check((await game(page, () => window.__game.state.playerName)) === 'Tobias', 'Danach geht es von selbst ins Spiel, der Name bleibt');
  const after = await game(page, () => ({ level: window.__game.state.shopLevel, buildings: window.__game.state.buildings.length }));
  check(after.level === 1 && after.buildings === ownBuildings, `„↩ Beenden“ führt zurück ins eigene 3D-Spiel (Level ${after.level}, ${after.buildings} Gebäude wie vorher)`);
  // Testmodus wieder aus
  await page.tap('#btn-menu');
  await sleep(100);
  await page.tap('#menu-test-mode');
  await sleep(150);

  // v0.51.0 (Tobias, Chat 29): Aufstieg im 3D-Test – die Schriftrolle rollt sich
  // über dem Spiel auf und bleibt, bis man „✓ Gelesen“ tippt
  await game(page, () => {
    window.__game.state.quest.index = window.__game.questCount();
    window.__game.state.gold += 100;
  });
  await page.tap('#btn-level');
  await sleep(300);
  await page.locator('#modal-content button', { hasText: 'Aufsteigen auf Level 2' }).tap();
  await page.waitForFunction(() => document.getElementById('letter')?.classList.contains('open'), null, { timeout: 5000 });
  await sleep(900);
  const roll = await page.evaluate(() => ({
    banner: document.getElementById('letter-banner').textContent,
    rows: document.querySelectorAll('#letter .letter-row').length,
    box: document.querySelector('#letter .letter-scroll').getBoundingClientRect().toJSON(),
    ok: document.getElementById('letter-ok').getBoundingClientRect().toJSON(),
  }));
  check(
    roll.banner === 'Laden-Level 2!' && roll.rows >= 3 && roll.box.top >= 0 && roll.box.bottom <= vp.height && roll.ok.bottom <= roll.box.bottom - 20,
    `3D: Schriftrolle zum Aufstieg passt auf den Bildschirm, „✓ Gelesen“ zu sehen (${Math.round(roll.box.top)}–${Math.round(roll.box.bottom)} von ${vp.height}, Knopf bis ${Math.round(roll.ok.bottom)}, ${roll.rows} Zeilen)`,
  );
  await shot('3d-14-schriftrolle');
  await readLetter(page);
  check(!(await page.isVisible('#letter')) && (await game(page, () => window.__game.state.shopLevel)) === 2, '„✓ Gelesen“ schließt sie, Level 2');
  // v0.66.0: Aufstieg mit Zupf-Melodie, die Schriftrolle blättert beim Aufrollen
  const playedUp = (await game(page, () => window.__game.audio())).played;
  check(playedUp.aufstieg >= 1 && playedUp.schriftrolle >= 1, `Aufstieg und Schriftrolle klingen (${JSON.stringify(playedUp)})`);
  await page.tap('#modal-close');
  await sleep(150);

  // v0.54.0: Ein alter Link auf die 2D-Welt öffnet dasselbe Spiel (Level 2, nicht die 4321 Gold der alten 2D-Fabrik)
  await game(page, () => window.__game.saveNow());
  await page.goto(`${baseUrl}?ansicht=2d`);
  await waitForGame(page);
  const back = await game(page, () => ({ gold: window.__game.state.gold, level: window.__game.state.shopLevel, view3d: Boolean(window.__game.view3d), real: localStorage.getItem('erstesspiel-spielstand') }));
  check(back.view3d && back.level === 2 && back.gold !== 4321 && back.real === real, `„?ansicht=2d“ öffnet das Spiel in 3D mit demselben Spielstand (Level ${back.level}, ${back.gold} Gold)`);

  // v0.64.0: Tobias' Fabrik – ein Spielstand mit der alten größten Welt (alles
  // gekauft). Beim Öffnen wächst die Welt, eine Schriftrolle „Neuigkeiten“ sagt
  // es, an jeder Seite gibt es Fläche. v0.69.0: Level 21 mit 62 × 54 → 70 × 62,
  // je 50.000 Gold (bis v0.68.x Level 20 mit 54 × 46 → 62 × 54, je 25.000).
  await game(page, () => window.__game.saveNow());
  await page.close();
  const page3 = await context.newPage();
  page3.on('pageerror', (e) => errors.push(e.message));
  page3.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page3.goto(`${baseUrl}manifest.webmanifest`);
  await page3.evaluate(() => {
    const key = 'erstesspiel-spielstand-3d-test';
    const data = JSON.parse(localStorage.getItem(key));
    const w20 = { x: -12, y: -15, width: 62, height: 54 };
    data.state.shopLevel = 21;
    data.state.quest = { index: 0, xp: 0 };
    data.state.world = { ...w20 };
    data.state.plot = { ...w20 };
    data.state.gold = 120000;
    // v0.71.0: wie bei Tobias – ein Spielstand von vor der neuen Geschichte (Format 22)
    data.saveVersion = 22;
    localStorage.setItem(key, JSON.stringify(data));
    // v0.66.0: wie bei Tobias – die neue Audio-Einstellung gibt es noch nicht
    localStorage.removeItem('erstesspiel-audio-2');
  });
  await page3.goto(baseUrl);
  await waitForGame(page3);
  await page3.waitForFunction(() => document.getElementById('letter')?.classList.contains('open'), null, { timeout: 5000 });
  await sleep(900);
  const news = await page3.evaluate(() => ({
    banner: document.getElementById('letter-banner').textContent,
    text: document.getElementById('letter').textContent,
    box: document.querySelector('#letter .letter-scroll').getBoundingClientRect().toJSON(),
  }));
  check(
    news.banner === 'Neuigkeiten' && news.text.includes('Mehr Fläche') && news.text.includes('50.000 Gold') && news.text.includes('＋-Schilder') && news.box.bottom <= vp.height,
    `Level 21 mit 62 × 54: beim Öffnen Schriftrolle „Neuigkeiten – Mehr Fläche … 50.000 Gold“ (${news.text.slice(0, 160)})`,
  );
  // v0.66.0 (Tobias, Chat 36): in derselben Rolle einmal „Musik und Geräusche“ mit dem Weg zum Audio-Fenster
  check(news.text.includes('Musik und Geräusche') && news.text.includes('☰ → „🔊 Audio“'), 'Neuigkeiten: Musik und Geräusche, leiser oder aus im Menü ☰ → „🔊 Audio“');
  // v0.71.0: in derselben Rolle einmal die neue Geschichte, Hildes Chronik und die Apotheke bei „Erde“
  check(
    news.text.includes('Die Geschichte ist neu erzählt') &&
      news.text.includes('Hildes Chronik') &&
      news.text.includes('Die Apotheke steht jetzt im Bereich „Erde“') &&
      news.text.includes('sprechen jetzt selbst') &&
      news.text.includes('Ein neuer Anfang mit Vorspann'),
    `Neuigkeiten: neue Geschichte, Chronik, Apotheke, Sprechblase, neuer Anfang (${news.text.slice(0, 120)})`,
  );
  await page3.screenshot({ path: path.join(OUT, `${device.name}-3d-15-mehr-flaeche-neuigkeiten.png`) });
  await readLetter(page3);
  const grown = await game(page3, () => ({ world: { ...window.__game.state.world }, plot: { ...window.__game.state.plot }, signs: window.__game.view3d.landSigns().map((sign) => sign.side).join(',') }));
  check(
    grown.world.width === 70 && grown.world.height === 62 && grown.plot.width === 62 && grown.plot.height === 54 && grown.signs.split(',').length === 4,
    `Die Welt ist 70 × 62, das Grundstück bleibt 62 × 54, an allen 4 Seiten ein Schild (${JSON.stringify(grown)})`,
  );
  await tapTile(page3, grown.plot.x + grown.plot.width, grown.plot.y + 5);
  await sleep(300);
  const landText21 = (await page3.textContent('#info-title')) + ' | ' + (await page3.textContent('#info-text'));
  check(
    landText21.startsWith('Fläche kaufen') &&
      landText21.includes('ab Level 20 der 5. je 25.000 Gold, ab Level 21 der 6. je 50.000 Gold') &&
      landText21.includes('letzte Kauf') &&
      (await page3.locator('#info-actions button', { hasText: 'Kaufen · 50.000' }).count()) === 1,
    `Fläche rechts: „Kaufen · 50.000“ (${landText21})`,
  );
  check((await infoFits(page3)).length === 0, `Infofenster „Fläche kaufen“: nichts ragt heraus (${(await infoFits(page3)).join(' | ')})`);
  await page3.screenshot({ path: path.join(OUT, `${device.name}-3d-16-flaeche-50000.png`) });
  await page3.locator('#info-actions button', { hasText: 'Kaufen · 50.000' }).tap();
  await sleep(200);
  const bought21 = await game(page3, () => ({ width: window.__game.state.plot.width, gold: window.__game.state.gold }));
  check(bought21.width === 66 && bought21.gold <= 120000 - 50000 + 200, `6. Streifen rechts für 50.000 Gold gekauft (66 Spalten, ${bought21.gold} Gold)`);
  // v0.66.0: Die Neuigkeit zu Musik und Geräuschen kommt nur einmal
  await game(page3, () => window.__game.saveNow());
  await page3.reload();
  await waitForGame(page3);
  await sleep(1500);
  const again = await page3.evaluate(() => ({ letter: !document.getElementById('letter').hidden, stored: localStorage.getItem('erstesspiel-audio-2') }));
  check(!again.letter && again.stored !== null, `Beim nächsten Öffnen keine Schriftrolle mehr (Einstellung gemerkt: ${again.stored})`);
  check(errors.length === 0, `Keine Fehler in der Konsole${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await context.close();
}

module.exports = { run3d };
