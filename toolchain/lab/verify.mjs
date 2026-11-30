import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile, readdir, stat} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {chromium} from 'playwright-core';
import {listen} from './serve.mjs';

const files = new URL('../preview/', import.meta.url);
const evidence = new URL('../evidence/', import.meta.url);
await mkdir(evidence, {recursive: true});
const server = await listen(0);
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
const errors = [], pageFaults = [], outside = [];
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  const page = await browser.newPage({viewport: {width: 1310, height: 960}, deviceScaleFactor: 1});
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {if (!response.ok()) pageFaults.push(response.status() + ' ' + response.url());});
  page.on('request', request => { if (!request.url().startsWith(origin)) outside.push(request.url()); });
  await page.goto(origin, {waitUntil: 'networkidle'});
  await page.waitForFunction(() => window.inspectMotionLab?.()?.model?.activeMeshes > 0 ||
    document.querySelector('#model-state').dataset.failed);
  assert.match(await page.locator('#model-state').textContent(), /khớp · Kiếm theo bàn tay phải/);
  const verification = await page.evaluate(() => {
    const data = document.querySelector('#sprite').getContext('2d').getImageData(0, 0, 256, 256).data;
    let filled = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 110) filled++;
    return {filled, ...window.inspectMotionLab().model};
  });
  assert.ok(verification.filled > 2500 && verification.filled < 256 * 256);
  assert.equal(verification.parent, 'Palm2.R');
  assert.deepEqual(verification.animations.toSorted(), ['dodge', 'idle', 'run', 'slash', 'walk']);
  const traces = {};
  for (const action of ['walk', 'run', 'slash', 'dodge', 'idle']) {
    const sample = await page.evaluate(async name => {
      document.querySelector('[data-action="' + name + '"]').click();
      const until = performance.now() + 500;
      const history = [];
      while (performance.now() < until) {
        await new Promise(requestAnimationFrame);
        const state = window.inspectMotionLab();
        if (state.tracks.at(-1).name === name) history.push(state);
      }
      return history.map(({tracks, cells, model}, i) => ({
        cell: cells.at(-1), weight: tracks.at(-1).weight, tracks: tracks.length,
        local: model.handLocal, sword: model.swordWorld,
        start: i === 0
      }));
    }, action);
    assert.ok(sample.length > 1, action + ' tạo đủ khung trong browser');
    const distinct = new Set(sample.map(frame => frame.cell)).size;
    assert.ok(distinct >= 3, action + ' chuyển atlas');
    assert.ok(sample.some(frame => frame.tracks === 2 && frame.weight > 0 && frame.weight < 1), action + ' đi qua pha chuyển');
    const origin = sample[0].sword;
    const travel = Math.max(...sample.map(frame => distance(frame.sword, origin)));
    const drift = Math.max(...sample.map(frame => distance(frame.local, verification.handLocal)));
    assert.ok(travel > .018, action + ' đưa kiếm đi cùng tay ' + travel);
    assert.ok(drift < .00015, action + ' giữ socket trong không gian cục bộ ' + drift);
    traces[action] = {browserFrames: sample.length, uniqueSpriteCells: distinct, swordTravel: round(travel), socketDrift: round(drift)};
  }

  await page.keyboard.press('Digit2');
  await page.waitForFunction(() => window.inspectMotionLab().tracks.at(-1).name === 'walk');
  await page.locator('#pause').click();
  const paused = await page.evaluate(() => window.inspectMotionLab().tracks.at(-1).progress);
  await page.waitForFunction(() => !window.inspectMotionLab().playing);
  const stillPaused = await page.evaluate(() => window.inspectMotionLab().tracks.at(-1).progress);
  assert.equal(paused, stillPaused);
  await page.screenshot({path: new URL('desktop.png', evidence).pathname, fullPage: true});
  await page.evaluate(async () => {
    document.querySelector('[data-action="slash"]').click();
    const deadline = performance.now() + 4000;
    while (performance.now() < deadline) {
      await new Promise(requestAnimationFrame);
      const active = window.inspectMotionLab().tracks.at(-1);
      if (active.name === 'slash' && active.progress >= .4) {
        document.querySelector('#pause').click();
        return;
      }
    }
    throw Error('Không tới được khung kiểm tra chém');
  });
  await page.screenshot({path: new URL('slash.png', evidence).pathname, fullPage: true});
  await page.locator('#pause').click();
  await page.waitForFunction(() => window.inspectMotionLab().tracks.at(-1).name === 'idle');

  const mobile = await browser.newPage({viewport: {width: 390, height: 860}, deviceScaleFactor: 1, reducedMotion: 'reduce'});
  await mobile.goto(origin, {waitUntil: 'networkidle'});
  await mobile.waitForFunction(() => window.inspectMotionLab?.()?.model?.activeMeshes > 0);
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 390);
  assert.equal(await mobile.evaluate(() => window.inspectMotionLab().playing), false);
  await mobile.screenshot({path: new URL('mobile.png', evidence).pathname, fullPage: true});
  assert.deepEqual(errors, []);
  assert.deepEqual(pageFaults, []);
  assert.deepEqual(outside, []);

  const requested = new Set(await page.evaluate(() => performance.getEntriesByType('resource')
    .map(entry => new URL(entry.name).pathname.slice(1)).filter(path => path.endsWith('.js'))));
  const bundles = await Promise.all((await readdir(files)).filter(file => file.endsWith('.js')).map(async file => {
    const buffer = await readFile(new URL(file, files));
    return {file, bytes: buffer.length, gzip: gzipSync(buffer).length};
  }));
  const browserModules = bundles.filter(bundle => requested.has(bundle.file));
  assert.ok(browserModules.length > 1);
  const report = {browser: browser.version(), webgl: verification.webgl, renderer: verification.renderer,
    activeMeshes: verification.activeMeshes, pixels2d: verification.filled, socket: verification.parent,
    traces, mobileViewport: 390, externalRequests: outside.length,
    javascript: {built: summarize(bundles), loaded: summarize(browserModules), entry: summarize(bundles.filter(bundle => bundle.file === 'main.js'))},
    assetBytes: Object.fromEntries(await Promise.all(['atlas.webp', 'motion.json', 'swordsman.glb'].map(async file =>
      [file, (await stat(new URL('assets/' + file, files))).size])))};
  await writeFile(new URL('browser.json', evidence), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
function distance(a, b) { return Math.hypot(...a.map((value, index) => value - b[index])); }
function round(value) { return Number(value.toFixed(7)); }
function summarize(bundles) {
  return {files: bundles.length, bytes: bundles.reduce((sum, bundle) => sum + bundle.bytes, 0),
    gzipBytes: bundles.reduce((sum, bundle) => sum + bundle.gzip, 0)};
}
