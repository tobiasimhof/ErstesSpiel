// Browser-Test v0.52.0: Einführung mit Bürgermeisterin Hilde (Tobias, Chat 29).
// v0.72.0 „Der neue Anfang“: Vorspann mit Namensfrage (Sprechblase), das alte
// Sägewerk, Jakobs Rückkehr, Hildes Schlusssatz, Jakobs Lektion „Stäbe“ und
// Hildes „Du bleibst doch?“.
// Ein neues Spiel: Vorspann, dann alle Schritte – getippt
// wird immer dorthin, wohin Hildes Pfeil und Ring zeigen. Geprüft wird, dass
// das Fenster das Ziel nicht verdeckt, dass Neuladen den Schritt behält, der
// Abschlussbrief, „🎓 Einführung ansehen“, Wegklappen, „Weiter ›“ und
// „Beenden“.

const path = require('node:path');
const { OUT, check, sleep, game, waitForGame, finishTalk, passPrologue, setDevice, tilePos } = require('./helpers.cjs');

// Fenster, Ring und Pfeil auf dem Bildschirm
const look = (page) =>
  page.evaluate(() => {
    const rect = (id) => {
      const node = document.getElementById(id);
      if (!node || node.hidden) return null;
      const r = node.getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    };
    const ring = rect('hilde-ring');
    let covered = null;
    if (ring) {
      const hit = document.elementFromPoint((ring.left + ring.right) / 2, (ring.top + ring.bottom) / 2);
      covered = Boolean(hit?.closest('#hilde, #hilde-mini'));
    }
    return {
      box: rect('hilde'),
      mini: rect('hilde-mini'),
      ring,
      arrow: rect('hilde-arrow'),
      covered,
      step: document.getElementById('hilde-step').textContent,
      text: document.getElementById('hilde-text').textContent,
      target: document.getElementById('hilde').dataset.target,
      tutorial: window.__game.tutorial(),
    };
  });

const overlaps = (a, b) => Boolean(a && b) && Math.min(a.right, b.right) > Math.max(a.left, b.left) + 0.5 && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top) + 0.5;
const center = (r) => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });

async function runTutorial(browser, baseUrl, device) {
  setDevice(`${device.name}-einfuehrung`);
  console.log(`\n${device.name} – Einführung mit Hilde`);
  const context = await browser.newContext({ viewport: device.viewport, deviceScaleFactor: device.deviceScaleFactor, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const shot = (name) => page.screenshot({ path: path.join(OUT, `${device.name}-einf-${name}.png`) });
  const vp = device.viewport;
  const inView = (r) => r && r.left >= -0.5 && r.top >= -0.5 && r.right <= vp.width + 0.5 && r.bottom <= vp.height + 0.5;

  // Wartet, bis Hilde auf target zeigt (und das Fenster an seinem Platz ist), prüft die Lage
  async function expectHint(target, label) {
    try {
      await page.waitForFunction(
        (t) => {
          const box = document.getElementById('hilde');
          return box.dataset.target === t && !box.hidden;
        },
        target,
        { timeout: 6000 },
      );
    } catch {
      // unten als Fehler gemeldet
    }
    await sleep(450); // das Fenster gleitet in seine Ecke
    const l = await look(page);
    const pointer = !target || (l.ring && l.arrow);
    check(
      l.target === target && pointer && inView(l.box) && !overlaps(l.box, l.ring) && !overlaps(l.box, l.arrow) && l.covered !== true,
      `${label}: ${l.step} – „${l.text}“ (zeigt auf ${l.target}; Fenster frei vom Ziel und im Bild)`,
    );
    return l;
  }

  async function tapRing() {
    const l = await look(page);
    const c = center(l.ring);
    await page.touchscreen.tap(c.x, c.y);
    await sleep(250);
  }

  const ids = async () => game(page, () => Object.fromEntries(window.__game.state.buildings.map((b) => [b.type, b.id])));
  const tapBuilding = async (id) => {
    const p = await game(page, (i) => window.__game.view3d.building(i), id);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(250);
  };
  const tile = (x, y) => game(page, ([a, b]) => window.__game.view3d.tile(a, b), [x, y]);

  await page.goto(baseUrl);
  await waitForGame(page, { name: 'Tobias', tutorial: 'keep', timeout: 60000 });

  // talk: was die Sprechblase gerade zeigt
  const talkNow = () =>
    page.evaluate(() => {
      const t = document.getElementById('talk');
      if (t.hidden) return null;
      const r = document.getElementById('talk-bubble').getBoundingClientRect();
      return {
        who: document.getElementById('talk-name').textContent,
        text: document.getElementById('talk-text').textContent,
        narrator: document.getElementById('talk-bubble').classList.contains('narrator'),
        name: Boolean(document.querySelector('#talk #name-input')),
        box: { left: r.left, top: r.top, right: r.right, bottom: r.bottom },
        hilde: !document.getElementById('hilde').hidden,
      };
    });
  // Mit dem Finger eine Strecke über mehrere Felder ziehen (Ecken in points)
  async function dragTiles(points) {
    const pts = [];
    for (const [x, y] of points) pts.push(await tile(x, y));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...pts[0], id: 8 }] });
    for (let i = 1; i < pts.length; i++) {
      for (let s2 = 1; s2 <= 8; s2++) {
        const t = s2 / 8;
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t, id: 8 }],
        });
      }
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(200);
  }

  // 1 Vorspann (v0.72.0): zwei Erzähltexte, dann Hilde mit der Namensfrage
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 8000 });
  await sleep(500);
  let say = await talkNow();
  const startTutorial = await game(page, () => window.__game.tutorial());
  check(
    say?.narrator && say.text.startsWith('Du träumst von einer großen Stadt') && !say.hilde && startTutorial?.id === 'vorspann' && inView(say.box),
    `Neues Spiel: Vorspann als Erzähltext, Hildes Fenster wartet („${say?.text.slice(0, 40)}…“)`,
  );
  await shot('1-vorspann');
  const camBefore = await game(page, () => window.__game.view3d.target());
  await page.tap('#talk-next');
  await sleep(3000); // die Kamera gleitet zum alten Sägewerk
  say = await talkNow();
  const camAfter = await game(page, () => window.__game.view3d.target());
  const sawPos = await game(page, () => {
    const b = window.__game.state.buildings.find((x) => x.type === 'saegewerk');
    return [b.x + 1, b.y + 1];
  });
  const dist = (c) => Math.hypot(c[0] - sawPos[0], c[1] - sawPos[1]);
  check(
    say.text.includes('alten Sägewerk') && dist(camAfter) < 0.5 && dist(camAfter) <= dist(camBefore),
    `Zweiter Erzähltext, die Kamera gleitet zum alten Sägewerk (${camBefore.map((v) => v.toFixed(1))} → ${camAfter.map((v) => v.toFixed(1))})`,
  );
  await shot('1b-saegewerk');
  await page.tap('#talk-next');
  await sleep(250);
  say = await talkNow();
  check(say.who === 'Bürgermeisterin Hilde' && !say.narrator && say.text.startsWith('Besuch! Ich bin Hilde'), `Hilde mit Gesicht und Namen: „${say.text.slice(0, 40)}…“`);
  // Antippen der Blase geht auch weiter
  await page.touchscreen.tap((say.box.left + say.box.right) / 2, say.box.top + 30);
  await sleep(250);
  say = await talkNow();
  check(say.name && say.text === 'Und wer bist du?', 'Antippen der Blase: Hilde fragt nach dem Namen, mit Feld');
  await shot('1c-name');
  await page.fill('#name-input', 'Tobias');
  await page.tap('#name-ok');
  await sleep(250);
  say = await talkNow();
  check(say.text.startsWith('Tobias. Schön, dass du da bist.') && (await game(page, () => window.__game.state.playerName)) === 'Tobias', `Name übernommen, Hilde: „${say.text.slice(0, 45)}…“`);
  await page.tap('#talk-next');
  await sleep(300);

  // 2 Holzstamm einlegen
  let at = await ids();
  let l = await expectHint('building:holzfaeller', 'Schritt 2');
  check(l.step === 'Schritt 2 von 10' && l.text.includes('200 Holzblöcke') && !(await talkNow()), `Nach dem Vorspann Schritt 2 mit Pfeil und Ring am Holzfällerlager`);
  const house = await game(page, (i) => window.__game.view3d.building(i), at.holzfaeller);
  check(house.x > l.ring.left && house.x < l.ring.right && house.y > l.ring.top && house.y < l.ring.bottom, 'Der Ring liegt um das Holzfällerlager');
  await shot('2-holzfaeller');
  await tapBuilding(at.holzfaeller);
  l = await expectHint('info:load:holzstamm', 'Schritt 2, Infofenster offen');
  const loadBox = await page.locator('#info-panel button[data-key="load:holzstamm"]').boundingBox();
  check(loadBox && l.ring.left <= loadBox.x && l.ring.right >= loadBox.x + loadBox.width, 'Der Ring liegt um „➕ 1 einlegen“');
  await shot('2b-einlegen');
  await tapRing();

  // 3 Versandportal verschieben
  l = await expectHint('building:versandportal', 'Schritt 3');
  check(
    (await game(page, (i) => window.__game.state.buildings.find((b) => b.id === i).prod.loaded, at.holzfaeller)) && l.step === 'Schritt 3 von 10',
    'Eingelegt → Hilde springt von selbst zu Schritt 3',
  );
  await tapBuilding(at.versandportal);
  await expectHint('info:move', 'Schritt 3, Infofenster des Portals');
  await tapRing();
  l = await expectHint('#tool-confirm', 'Schritt 3, Portal wird verschoben');
  await shot('3-verschieben');
  const hf = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'holzfaeller'));
  const spot = await tile(hf.x + 5, hf.y);
  await page.touchscreen.tap(spot.x, spot.y);
  await sleep(200);
  const ghost = await game(page, () => window.__game.ui.ghost);
  check(ghost && ghost.x === hf.x + 5 && ghost.y === hf.y && ghost.valid, `Antippen setzt die Vorschau 2 Felder Platz neben das Holzfällerlager (${ghost?.x}, ${ghost?.y})`);
  await tapRing();
  // v0.67.0: Hilde zeigt gleich auf das Förderband in der Schnellleiste
  l = await expectHint('tool:belt', 'Schritt 4');
  const portal = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'versandportal'));
  check(portal.x === hf.x + 5 && l.step === 'Schritt 4 von 10', `„✓ Hierhin“ → Portal verschoben, Schritt 4`);

  // Neu laden: die Einführung macht dort weiter (ohne Brief)
  await game(page, () => window.__game.saveNow());
  await page.reload();
  await waitForGame(page, { tutorial: 'keep', timeout: 60000 });
  await sleep(600);
  const again = await page.evaluate(() => ({ letter: !document.getElementById('letter').hidden, talk: !document.getElementById('talk').hidden, tutorial: window.__game.tutorial() }));
  check(!again.letter && !again.talk && again.tutorial?.id === 'band', `Neu laden: kein Brief, kein Vorspann, Hilde macht bei Schritt 4 weiter (${again.tutorial?.id})`);

  // 4 Förderband
  l = await expectHint('tool:belt', 'Schritt 4 nach dem Neuladen');
  check(l.text.includes('unten rechts') && l.text.includes('Förderband'), `Hilde: „Tippe unten rechts auf ➡️ Förderband“ (${l.text})`);
  await shot('4-bauleiste');
  await tapRing();
  l = await expectHint('port:holzfaeller:out', 'Schritt 4, Band ziehen');
  const pts = [await tile(hf.x + 2, hf.y), await tile(hf.x + 4, hf.y)];
  check(pts[0].x > l.ring.left && pts[0].x < l.ring.right && pts[0].y > l.ring.top && pts[0].y < l.ring.bottom, 'Der Ring liegt um das Feld vor dem orangen Ausgang – dort beginnt das Band');
  await shot('4b-band-ziehen');
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...pts[0], id: 7 }] });
  for (let s = 1; s <= 8; s++) {
    const t = s / 8;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: pts[0].x + (pts[1].x - pts[0].x) * t, y: pts[0].y + (pts[1].y - pts[0].y) * t, id: 7 }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(200);
  check((await game(page, () => Object.keys(window.__game.state.belts).length)) === 3, 'Band mit 3 Feldern vom Holzfällerlager zum Portal gezogen');
  check((await game(page, () => window.__game.tutorial().id)) === 'band', 'Noch nichts angekommen – Schritt 4 wartet');
  await game(page, () => window.__game.simulate(30));

  // 5 Laden-Lager
  await expectHint('#tool-confirm', 'Schritt 5, noch im Bandmodus');
  await tapRing();
  l = await expectHint('#btn-shop', 'Schritt 5');
  check(l.text.includes('Laden-Lager'), 'Die ersten Holzblöcke sind da → Hilde erklärt das Laden-Lager');
  await shot('5-laden');
  await tapRing();

  // 6 Theke
  l = await expectHint('tab:theken', 'Schritt 6, Laden offen (Lager)');
  await shot('6-lager');
  await tapRing();
  await expectHint('counter:ware', 'Schritt 6, Theken');
  await tapRing();
  await expectHint('pick:holzblock', 'Schritt 6, Ware wählen');
  await tapRing();
  await expectHint('amount:ok', 'Schritt 6, Menge');
  await shot('6b-menge');
  await tapRing();
  l = await expectHint('counter:stocked', 'Schritt 6, Holzblöcke liegen auf der Theke');
  check((await game(page, () => window.__game.state.counters[0].count)) > 0, 'Holzblöcke liegen auf Theke 1');
  // v0.53.0: Der erste Kunde kommt genau 5 Sekunden nach dem Hinlegen, Hilde und die Theke zählen
  // herunter. Die Fabrik läuft im Browser weiter – deshalb Zeit, Text und Verkäufe in einem Zug lesen.
  const readWait = (advance) =>
    page.evaluate(async (sec) => {
      if (sec > 0) window.__game.simulate(sec);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return {
        left: window.__game.state.market.timers[0],
        sales: window.__game.state.market.nextSaleId - 1,
        hilde: document.getElementById('hilde-text').textContent,
        counter: document.querySelector('#modal-content .counter-card[data-counter="0"] .counter-next')?.textContent ?? '',
      };
    }, advance);
  const shownSeconds = (text) => Number(/kommt in (\d+)\ss/.exec(text)?.[1] ?? 0);
  const w1 = await readWait(0);
  check(
    w1.sales === 0 && w1.left > 1.5 && w1.left <= 5 && shownSeconds(w1.hilde) === Math.max(1, Math.ceil(w1.left)) && /Nächster Kunde in etwa [1-5] s/.test(w1.counter),
    `Erster Kunde in 5 s: Hilde „${w1.hilde}“, Theke „${w1.counter}“ (noch ${w1.left.toFixed(2)} s)`,
  );
  const w2 = await readWait(1);
  check(w2.sales === 0 && shownSeconds(w2.hilde) < shownSeconds(w1.hilde), `Hilde zählt herunter, noch kein Verkauf („${w2.hilde}“, noch ${w2.left.toFixed(2)} s)`);
  await shot('6c-warten');
  await game(page, () => window.__game.simulate(5));

  // 7 Händler
  l = await expectHint('tab:haendler', 'Schritt 7');
  check(l.text.includes('Dein erstes Gold'), 'Der erste Kunde hat gekauft → Schritt 7');
  await tapRing();
  await expectHint('buy:holzstamm', 'Schritt 7, Händler');
  await shot('7-haendler');
  const logs = await game(page, () => window.__game.state.storage.holzstamm ?? 0);
  await tapRing();
  check((await game(page, () => window.__game.state.storage.holzstamm ?? 0)) === logs + 1, 'Einen Holzstamm gekauft');

  // 8 Das alte Sägewerk (v0.72.0)
  await expectHint('#modal-close', 'Schritt 8, Laden noch offen');
  await tapRing();
  l = await expectHint('tool:belt', 'Schritt 8');
  check(l.step === 'Schritt 8 von 10' && l.text.startsWith('Siehst du das alte Sägewerk?'), `Hilde zeigt das alte Sägewerk: „${l.text.slice(0, 50)}…“`);
  await shot('8-saegewerk');
  await game(page, () => (window.__game.state.storage.holzblock = (window.__game.state.storage.holzblock ?? 0) + 30)); // genug Holzblöcke für die Bänder
  await tapRing();
  l = await expectHint('port:saegewerk:in', 'Schritt 8, Band zum Eingang');
  const saw = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'saegewerk'));
  const inTile = await tile(saw.x - 1, saw.y);
  check(inTile.x > l.ring.left && inTile.x < l.ring.right && inTile.y > l.ring.top && inTile.y < l.ring.bottom, 'Der Ring liegt um das Feld vor dem blauen Eingang des Sägewerks');
  await shot('8b-eingang');
  // vom ersten Band am Holzfällerlager hinunter und hinein
  await dragTiles([
    [hf.x + 2, hf.y],
    [saw.x - 1, hf.y],
    [saw.x - 1, saw.y],
    [saw.x, saw.y],
  ]);
  l = await expectHint('port:saegewerk:out', 'Schritt 8, Band vom Ausgang');
  check((await game(page, () => window.__game.state.belts['12,6'].outs.slice().sort().join())) === 'E,S', 'Das Band am Holzfällerlager teilt sich (zum Portal und zum Sägewerk)');
  // vom Ausgang hinauf zurück aufs Band vor dem Portal
  await dragTiles([
    [saw.x + 2, saw.y],
    [saw.x + 2, hf.y + 1],
    [hf.x + 4, hf.y + 1],
    [hf.x + 4, hf.y],
  ]);
  l = await expectHint('#tool-confirm', 'Schritt 8, beide Bänder liegen');
  await tapRing();
  l = await expectHint('building:saegewerk', 'Schritt 8, warten aufs erste Brett');
  await game(page, () => window.__game.simulate(90));

  // 9 Jakob kommt zurück
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 6000 });
  await sleep(300);
  say = await talkNow();
  check(
    say.who === 'Zimmermann Jakob' && say.text.startsWith('He, ihr benutzt ja mein Sägewerk!') && !say.hilde && (await game(page, () => window.__game.state.produced.holzplatte ?? 0)) > 0,
    `Das erste Brett ist fertig → Jakob kommt zurück: „${say.text}“`,
  );
  await shot('9-jakob');
  const jakob = await finishTalk(page);
  check(jakob.length === 2 && jakob[1].includes('Bretter für meine Hütte'), `Jakob: zwei Sätze (${jakob.join(' / ')})`);

  // 10 Aufträge, danach Hildes Schlusssatz
  await expectHint('#btn-level', 'Schritt 10');
  await shot('10-level');
  await tapRing();
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 5000 });
  await sleep(300);
  say = await talkNow();
  check(say.who === 'Bürgermeisterin Hilde' && say.text.startsWith('Gut gemacht, Tobias!') && say.text.includes('Ort & Level'), `Abschluss: Hilde in der Sprechblase („${say.text.slice(0, 60)}…“)`);
  await shot('10b-abschluss');
  await finishTalk(page);
  const done = await page.evaluate(() => ({
    tutorial: window.__game.tutorial(),
    hilde: !document.getElementById('hilde').hidden || !document.getElementById('hilde-ring').hidden,
    level: !document.getElementById('modal').hidden,
    text: document.getElementById('modal-content').textContent,
  }));
  await game(page, () => window.__game.saveNow());
  const stored = await game(page, () => JSON.parse(localStorage.getItem('erstesspiel-spielstand-3d-test')).state.tutorial);
  check(
    done.tutorial === null && stored === null && !done.hilde && done.level && done.text.includes('Zimmermann Jakob'),
    'Danach ist die Einführung fertig (auch im Spielstand), das Level-Fenster zeigt Jakobs Auftrag',
  );

  // v0.72.0: Jakobs Lektion „Stäbe“ – sein erster Auftrag ist abgegeben, das Fenster zu
  await page.locator('#modal-content button.quest-skip').first().tap();
  await sleep(300);
  check(!(await game(page, () => window.__game.talk())), 'Solange das Level-Fenster offen ist, wartet Jakob');
  await page.tap('#modal-close');
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 5000 });
  await sleep(300);
  say = await talkNow();
  check(say.who === 'Zimmermann Jakob' && say.text.includes('Stäbe'), `Fenster zu → Jakob: „${say.text}“`);
  await finishTalk(page);
  l = await expectHint('building:saegewerk', 'Lektion Stäbe');
  const lesson = await page.evaluate(() => ({
    who: document.getElementById('hilde-name').textContent,
    seal: document.querySelector('#hilde .hilde-seal').textContent,
    guide: document.getElementById('hilde').dataset.guide,
  }));
  check(
    lesson.who === 'Zimmermann Jakob' && lesson.seal === '🧔' && lesson.guide === 'staebe' && l.step === 'Lektion' && l.tutorial?.guide === 'staebe',
    `Jakobs Lektion im kleinen Fenster mit seinem Gesicht (${lesson.who}, ${l.step})`,
  );
  await shot('11-lektion');
  await tapRing();
  l = await expectHint('recipe:holzstab', 'Lektion Stäbe, Infofenster');
  await shot('11b-lektion-stab');
  await tapRing();
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 5000 });
  await sleep(300);
  say = await talkNow();
  const sawNow = await game(page, () => window.__game.state.buildings.find((b) => b.type === 'saegewerk').prod.recipe);
  check(sawNow === 'holzstab' && say.who === 'Zimmermann Jakob' && say.text.startsWith('Genau so.') && (await game(page, () => window.__game.tutorial())) === null, `Umgestellt → Lektion fertig, Jakob: „${say.text}“`);
  await finishTalk(page);

  // v0.72.0: Hilde fragt „Du bleibst doch?“, bevor ihr Zaun-Auftrag kommt
  await page.tap('#btn-level');
  await sleep(300);
  await page.locator('#modal-content button.quest-skip').first().tap();
  await sleep(300);
  await page.tap('#modal-close');
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 5000 });
  const stay = await finishTalk(page);
  check(
    stay.length === 2 && stay[0].includes('neues Dach') && stay[1].startsWith('Du bleibst doch, Tobias?'),
    `Hilde: „${stay.join(' / ').slice(0, 90)}…“`,
  );
  await page.tap('#btn-level');
  await sleep(300);
  check((await page.textContent('#modal-content')).includes('Schön, dass du bleibst, Tobias!'), 'Ihr Zaun-Auftrag antwortet darauf');

  // „🎓 Einführung ansehen“, Wegklappen, „Weiter ›“, „Beenden“
  await page.tap('#modal-content .tab[data-tab="town"]');
  await sleep(200);
  check(await page.isVisible('#level-tutorial'), 'Level-Fenster, Reiter „Ort & Level“: „🎓 Einführung ansehen“');
  await shot('10-ansehen');
  await page.tap('#level-tutorial');
  await passPrologue(page, 'Tobias');
  l = await expectHint('building:holzfaeller', 'Ansehen: Schritt 2');
  check(l.tutorial?.review === true && (await page.isHidden('#modal')), 'Ansehen beginnt von vorn (Fabrik liefert schon: Lieferungen zählen nicht), das Level-Fenster ist zu');
  await page.tap('#hilde-close');
  await sleep(200);
  l = await look(page);
  check(!l.box && l.mini && l.ring && l.arrow && inView(l.mini), '✕ klappt Hilde weg: sie wartet klein am Rand, Pfeil und Ring bleiben');
  await shot('11-weggeklappt');
  await page.tap('#hilde-mini');
  await sleep(300);
  l = await look(page);
  check(l.box && !l.mini, 'Antippen holt Hildes Fenster zurück');
  await page.tap('#hilde-next');
  l = await expectHint('building:versandportal', 'Weiter ›');
  check(l.step === 'Schritt 3 von 10', '„Weiter ›“ überspringt Schritt 2');
  await page.tap('#hilde-end');
  await page.waitForSelector('#dialog:not([hidden])');
  await sleep(150);
  const dialog = await page.evaluate(() => {
    const d = document.querySelector('#dialog .dialog-box').getBoundingClientRect();
    const h = document.getElementById('hilde').getBoundingClientRect();
    return { title: document.getElementById('dialog-title').textContent, top: document.elementFromPoint(d.left + d.width / 2, d.top + 20)?.closest('#dialog') !== null, hilde: h };
  });
  check(dialog.title === 'Einführung beenden?' && dialog.top, `„Beenden“ fragt nach („${dialog.title}“), die Frage liegt über Hildes Fenster`);
  await shot('12-beenden');
  await page.tap('#dialog-ok');
  await sleep(250);
  l = await look(page);
  check(l.tutorial === null && !l.box && !l.mini && !l.ring && !l.arrow, 'Einführung beendet: Fenster, Pfeil und Ring sind weg');

  // v0.75.0: Bertas Lehrstunde – nach dem Aufstieg auf Level 2 bietet sie sie
  // an; „🎓 Zeig’s mir“ führt durch Katalog, Bauen und Einlegen
  await game(page, () => {
    const s = window.__game.state;
    s.gold = 5000;
    s.storage.holzplatte = 40;
    s.storage.holzstab = 40;
  });
  await page.tap('#btn-level');
  await sleep(300);
  for (let i = 0; i < 4 && (await page.locator('#modal-content button.quest-skip').count()); i++) {
    await page.locator('#modal-content button.quest-skip').first().tap();
    await sleep(250);
  }
  await page.locator('#modal-content button.level-up').tap();
  await page.waitForFunction(() => document.getElementById('letter')?.classList.contains('open'), null, { timeout: 5000 });
  await sleep(600);
  await page.tap('#letter-ok');
  await page.waitForFunction(() => !document.getElementById('talk').hidden, null, { timeout: 5000 });
  const offered = await finishTalk(page, { choose: null });
  check(offered.length === 2 && offered[0].startsWith('Ich bin Berta') && offered[1].startsWith('Soll ich dir zeigen'), `Level 2: Berta stellt sich vor und fragt („${offered[1]}“)`);
  await shot('13-lehrstunde-angebot');
  await page.tap('#talk-choice-ja');
  await sleep(300);
  if (await page.isVisible('#modal')) await page.tap('#modal-close');
  l = await expectHint('#btn-build', 'Lehrstunde Berta: Bauen');
  const teacher = await page.evaluate(() => ({
    who: document.getElementById('hilde-name').textContent,
    seal: document.querySelector('#hilde .hilde-seal').textContent,
    guide: document.getElementById('hilde').dataset.guide,
  }));
  check(
    teacher.who === 'Steinmetzin Berta' && teacher.seal === '👷‍♀️' && teacher.guide === 'berta' && l.step === 'Schritt 1 von 4' && l.tutorial?.guide === 'berta',
    `Lehrstunde im kleinen Fenster mit Bertas Gesicht (${teacher.who}, ${l.step})`,
  );
  await shot('13b-lehrstunde-bauen');
  await tapRing();
  // Im Katalog erst der Bereich „Stein“ (falls ein anderer offen ist), dann die Kachel
  l = await look(page);
  if (l.target === 'area:stein') {
    await expectHint('area:stein', 'Lehrstunde Berta: Bereich Stein');
    await tapRing();
  }
  l = await expectHint('catalog:steinbruch', 'Lehrstunde Berta: Kachel Steinbruch');
  check(l.text.includes('10 Holzplatten'), `Sie nennt die Kosten („${l.text}“)`);
  await shot('13c-lehrstunde-katalog');
  await tapRing();
  l = await expectHint('#tool-confirm', 'Lehrstunde Berta: Platz wählen');
  await tapRing();
  l = await expectHint('building:steinbruch', 'Lehrstunde Berta: Felsbrocken einlegen');
  check(l.step === 'Schritt 2 von 4' && (await ids()).steinbruch, 'Gebaut → Schritt 2: der Steinbruch steht');
  await tapRing();
  l = await expectHint('info:load:felsbrocken', 'Lehrstunde Berta: Infofenster');
  await tapRing();
  l = await expectHint('tool:belt', 'Lehrstunde Berta: Band zum Portal');
  check(l.step === 'Schritt 3 von 4', 'Eingelegt → Schritt 3: die Steinblöcke ins Laden-Lager');
  await shot('13d-lehrstunde-band');
  await page.tap('#hilde-end');
  await page.waitForSelector('#dialog:not([hidden])');
  await sleep(150);
  check((await page.textContent('#dialog-title')) === 'Lehrstunde beenden?' && (await page.textContent('#dialog')).includes('Chronik'), '„Beenden“: Lehrstunde beenden? – sie steht in der Chronik');
  await page.tap('#dialog-ok');
  await sleep(250);
  check((await look(page)).tutorial === null, 'Lehrstunde beendet');

  // In der Chronik lässt sie sich wiederholen (Jakobs Lektion ebenso)
  await page.tap('#btn-level');
  await sleep(300);
  await page.tap('#modal-content .tab[data-tab="chronik"]');
  await sleep(300);
  check((await page.isVisible('#lesson-staebe')) && (await page.isVisible('#lesson-berta')) && !(await page.isVisible('#lesson-konrad')), 'Chronik: „🎓 Lektion mit Jakob“ und „🎓 Lehrstunde mit Berta“, Konrad noch nicht');
  await page.locator('#lesson-berta').scrollIntoViewIfNeeded();
  await shot('13e-chronik-lehrstunde');
  await page.tap('#lesson-berta');
  await sleep(300);
  l = await look(page);
  check(l.tutorial?.guide === 'berta' && l.tutorial.review === false && (await page.isHidden('#modal')) && l.box, `Aus der Chronik: Berta fängt bei dem an, was noch fehlt (${l.step}, ${l.target})`);
  await page.tap('#hilde-end');
  await page.waitForSelector('#dialog:not([hidden])');
  await page.tap('#dialog-ok');
  await sleep(250);

  check(errors.length === 0, `Keine Fehler im Browser${errors.length ? `: ${errors.join(' | ')}` : ''}`);

  await context.close();
}

module.exports = { runTutorial };
