import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';
import {listen} from './serve.mjs';

const evidence = new URL('../evidence/g1c/', import.meta.url);
const server = await listen(0);
const origin = 'http://127.0.0.1:' + server.address().port;
const errors = [];
let browser;
const viewport = {width: 1348, height: 1010};
const distance = (a, b) => Math.hypot(...a.map((n, i) => n - b[i]));
const round = n => Math.round(n * 1000) / 1000;

function watch(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (new URL(request.url()).origin !== origin) errors.push('Request ngoài: ' + request.url()); });
  page.on('response', response => { if (!response.ok()) errors.push(response.status() + ' ' + response.url()); });
}

try {
  await mkdir(evidence, {recursive: true});
  browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport, deviceScaleFactor: 1});
  watch(page);
  await page.goto(origin + '/?verify=1');
  await page.waitForFunction(() => window.inspectG1c?.sample().ready ||
    document.querySelector('#notice').textContent.includes('không mở được'));
  assert.equal(await page.locator('[data-view="babylon"]').isEnabled(), true,
    await page.locator('#notice').textContent());
  const sample = () => page.evaluate(() => window.inspectG1c.sample());
  const advance = (ticks = 1) => page.evaluate(n => window.inspectG1c.advance(n), ticks);
  const reset = () => page.evaluate(() => window.inspectG1c.reset());
  const canvas = page.locator('#grove');
  await page.evaluate(() => window.inspectG1c.setView('babylon'));
  await advance(0);
  const model = (await sample()).model;
  assert.ok(model.activeMeshes >= 2);
  assert.equal(model.parent, 'hand.r');
  assert.deepEqual(model.animations.toSorted(), ['dodge', 'idle', 'run', 'slash']);
  const camera = [];
  const tracks = [];
  for (const mode of ['canvas', 'babylon']) {
    await page.locator(`[data-view=${mode}]`).click();
    for (const height of [92, 132, 168]) {
      await page.locator(`[data-height="${height}"]`).click();
      await reset();
      const frame = await advance(0);
      const measured = await page.evaluate(() => window.inspectG1c.pixelBounds());
      assert.ok(Math.abs(measured - height) < height * .07, `${mode} ${height}: đọc ${measured} px`);
      camera.push({mode, height, measured: round(measured), viewWidth: round(1280 / frame.scale), viewDepth: round(720 / frame.scale)});
      await canvas.screenshot({path: new URL(`${mode}-${height}.png`, evidence).pathname});
    }
    await page.locator('[data-height="132"]').click();
    await reset();
    await advance(0);
    const start = await sample();
    await page.keyboard.down('KeyD');
    const runningFrames = [];
    for (let i = 0; i < 9; i++) { await advance(3); runningFrames.push(await sample()); }
    await page.keyboard.up('KeyD');
    const running = runningFrames.at(-1);
    assert.equal(running.tracks.at(-1).name, 'run');
    assert.ok(running.x - start.x > 60 && Math.abs(running.y - start.y) < 1);
    assert.ok(Math.abs(running.yaw - Math.PI / 2) < .01);
    assert.ok(runningFrames.some(frame => frame.tracks.length === 2 && frame.tracks[1].weight < 1));
    if (mode === 'canvas') assert.ok(new Set(runningFrames.map(state => state.cells.at(-1).frame)).size >= 4);
    await page.keyboard.down('ArrowUp');
    await page.keyboard.down('ArrowLeft');
    await advance(24);
    await page.keyboard.up('ArrowUp');
    await page.keyboard.up('ArrowLeft');
    const turned = await sample();
    assert.ok(turned.x < running.x && turned.y < running.y && Math.sin(turned.yaw) < -.68 && Math.cos(turned.yaw) < -.68);
    await advance(12);
    const stood = await sample();
    assert.equal(stood.tracks.at(-1).name, 'idle');
    assert.equal(stood.x, turned.x);
    await page.keyboard.press('KeyJ');
    const slash = [];
    for (let i = 0; i < 15; i++) {
      await advance(4);
      slash.push(await sample());
      if (i === 5) await canvas.screenshot({path: new URL(`${mode}-slash.png`, evidence).pathname});
    }
    assert.equal(slash[4].tracks.at(-1).name, 'slash');
    assert.equal(slash.at(-1).x, stood.x);
    await advance(60);
    assert.equal((await sample()).tracks.at(-1).name, 'idle');
    await page.keyboard.press('Space');
    const dodge = [];
    for (let i = 0; i < 13; i++) { await advance(4); dodge.push(await sample()); }
    assert.equal(dodge[4].tracks.at(-1).name, 'dodge');
    assert.ok(distance([dodge[7].x, dodge[7].y], [stood.x, stood.y]) > 50);
    await advance(60);
    assert.equal((await sample()).tracks.at(-1).name, 'idle');
    await page.keyboard.down('KeyA');
    await advance(10);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    const interrupted = await sample();
    await advance(20);
    assert.equal((await sample()).x, interrupted.x);
    await page.keyboard.up('KeyA');
    const motions = [runningFrames, slash, dodge];
    const bladeTravelM = mode === 'babylon' ? motions.map(poses => round(Math.max(...poses.map(frame =>
      distance(frame.model.swordWorld, poses[0].model.swordWorld))))) : null;
    const gripDriftM = mode === 'babylon' ? Math.max(...motions.flat().map(frame =>
      distance(frame.model.handLocal, start.model.handLocal))) : null;
    if (mode === 'babylon') {
      assert.ok(bladeTravelM.every(travel => travel > .12), `Kiếm cần chuyển động theo tay: ${bladeTravelM}`);
      assert.ok(gripDriftM < .0001);
    }
    tracks.push({mode, runTravel:round(running.x - start.x), dodgeTravel:round(distance([dodge[9].x, dodge[9].y], [stood.x, stood.y])),
      slashFrames:slash.length, bladeTravelM, gripDriftM});
  }
  await reset();
  await advance(0);
  await page.keyboard.down('ArrowUp');
  await advance(410);
  const atBoundary = await sample();
  await advance(45);
  assert.equal((await sample()).y, atBoundary.y);
  await page.keyboard.up('ArrowUp');
  const mobile = await browser.newPage({viewport: {width: 390, height: 820}, deviceScaleFactor: 1,
    isMobile:true, hasTouch:true, reducedMotion:'reduce'});
  watch(mobile);
  await mobile.goto(origin);
  await mobile.waitForFunction(() => document.querySelector('[data-view="babylon"]:not(:disabled)'));
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
  const left = mobile.locator('[data-key=ArrowLeft]');
  assert.equal(await left.isVisible(), true);
  await mobile.locator('[data-move=slash]').tap();
  await mobile.waitForFunction(() => document.querySelector('#action').dataset.action === 'slash');
  await mobile.locator('[data-view=babylon]').tap();
  assert.equal(await mobile.locator('[data-view=babylon]').getAttribute('aria-pressed'), 'true');
  await mobile.screenshot({path:new URL('mobile.png', evidence).pathname,fullPage:true});
  await mobile.close();
  await page.close();

  const live = await browser.newPage({viewport, deviceScaleFactor:1});
  watch(live);
  await live.goto(origin);
  await live.waitForFunction(() => document.querySelector('[data-view="babylon"]:not(:disabled)'));
  const timing = [];
  for (const mode of ['canvas', 'babylon']) {
    await live.locator(`[data-view=${mode}]`).click();
    await live.locator('#reset').click();
    await live.keyboard.down('KeyD');
    const intervals = await live.evaluate(() => new Promise(resolve => {
      let last, began;
      const times = [];
      function frame(now) {
        if (!began) began = now;
        if (last && now - began > 500) times.push(now - last);
        last = now;
        if (now - began >= 4500) resolve(times);
        else requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }));
    await live.keyboard.up('KeyD');
    const sorted = intervals.toSorted((a,b)=>a-b);
    assert.ok(sorted.length > 4, mode + ' đủ mẫu RAF');
    timing.push({mode, samples:sorted.length, medianMs:round(sorted[Math.floor(sorted.length*.5)]),
      p95Ms:round(sorted[Math.floor(sorted.length*.95)]), fps:round(1000 * sorted.length / sorted.reduce((sum,v)=>sum+v,0))});
  }
  const storage = await live.evaluate(() => ({local:localStorage.length, session:sessionStorage.length}));
  assert.deepEqual(storage,{local:0, session:0});
  assert.deepEqual(errors, []);
  const result = {chromium:browser.version(), viewport:[1280,720], model, camera, tracks, timing, storage,
    assertions:['ports loopback', 'shares formation and camera', 'WASD and arrows', 'wall collision', 'blur releases keys',
      'render mode and scale controls', 'slash and dodge replay', '390 px touch UI', 'no external requests']};
  await writeFile(new URL('chromium.json', evidence), JSON.stringify(result,null,2) + '\n');
  console.log(JSON.stringify(result));
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
