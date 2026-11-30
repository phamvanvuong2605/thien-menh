import assert from 'node:assert/strict';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
import {positionIdentity} from '../game/identity.js';
import {SAVE_KEY} from '../game/storage.js';
import {serve} from './serve.js';

const {chromium} = await import('../toolchain/node_modules/playwright-core/index.mjs').catch(error => {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  throw new Error('Cài Playwright đã khóa phiên bản bằng npm --prefix toolchain ci.', {cause: error});
});
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const server = serve({root, port: 0});
const errors = [];
let browser;
let step = 'mở bản dựng cục bộ';

try {
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium'});
  const page = await browser.newPage({viewport: {width: 1280, height: 800}, reducedMotion: 'reduce'});
  page.setDefaultTimeout(10_000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(origin + '/') && response.status() >= 400) {
      errors.push(response.status() + ' ' + new URL(response.url()).pathname);
    }
  });
  page.on('requestfailed', request => {
    const failure = request.failure()?.errorText;
    if (request.url().startsWith(origin + '/') && failure !== 'net::ERR_ABORTED') {
      errors.push(failure + ' ' + new URL(request.url()).pathname);
    }
  });
  const player = 'Lữ khách kiểm thử';
  const goal = 'Ghi mục tiêu thử nghiệm';
  const hud = page.locator('.hud-dock');
  const book = page.getByRole('dialog', {name: 'Sổ hành trình', exact: true});
  const save = () => page.evaluate(key => localStorage.getItem(key), SAVE_KEY);
  const openBook = async () => {
    await hud.locator('[data-target=tasks]').click();
    await book.getByRole('heading', {name: 'Sổ hành trình', exact: true}).waitFor();
  };

  const response = await page.goto(origin);
  assert.ok(response?.ok(), 'Không mở được dist/index.html. Hãy chạy npm run build.');
  assert.equal(await save(), null);
  step = 'tạo hồ sơ thử';
  await page.locator('[data-form=create] [name=name]').fill(player);
  await page.locator('[data-form=create] button.primary').click();
  await hud.waitFor();
  assert.equal(JSON.parse(await save()).profile.name, player);

  step = 'thêm mục tiêu trong Sổ hành trình';
  await openBook();
  await book.locator('.journey-header [data-action=add]').click();
  await page.locator('form[data-form=task] [name=title]').fill(goal);
  await page.getByRole('button', {name: 'Lưu mục tiêu', exact: true}).click();
  await book.getByText(goal, {exact: true}).waitFor();
  await book.locator('[data-action=close-world]').click();
  await book.waitFor({state: 'hidden'});

  step = 'di chuyển bằng bàn phím trong làng';
  const profile = JSON.parse(await save()).profile;
  const positionKey = 'thien-menh.position.' + positionIdentity(profile);
  await page.locator('.village-canvas').waitFor();
  await page.waitForFunction(key => Boolean(localStorage.getItem(key)), positionKey);
  const before = await page.evaluate(key => localStorage.getItem(key), positionKey);
  await page.keyboard.down('ArrowUp');
  try {
    await page.waitForFunction(({key, before}) => localStorage.getItem(key) !== before, {key: positionKey, before});
  } finally {
    await page.keyboard.up('ArrowUp');
  }

  step = 'vào Thử Kiếm đạo và né tránh';
  const saved = await save();
  await hud.locator('[data-action=character]').click();
  await page.locator('[data-action=profile-tab][data-id=paths]').click();
  await page.locator('[data-action=path-trial][data-id=sword]').click();
  const trial = page.locator('.grove-combat[data-art=ready]');
  await trial.locator('[data-grove-canvas]').waitFor();
  await trial.locator('[data-grove-skill=dash]').click();
  await trial.locator('[data-grove-skill=dash] [data-grove-cooldown]').getByText(/[1-9]/).waitFor();
  await trial.locator('.arena-utility [data-grove-back]').click();
  await hud.waitFor();
  assert.equal(await save(), saved, 'Thử Kiếm đạo đã sửa bản lưu của hồ sơ thử.');

  step = 'tải lại hồ sơ và mở mục tiêu';
  await page.reload();
  await openBook();
  await book.getByText(goal, {exact: true}).waitFor();
  assert.equal(await save(), saved);
  assert.deepEqual(errors, []);
  console.log('Chromium %s · Hồ sơ, Sổ hành trình, di chuyển, Thử Kiếm đạo và nạp lại đều đạt.', browser.version());
} catch (error) {
  throw new Error('Smoke test lỗi ở bước ' + step + (errors.length ? '\n' + errors.join('\n') : ''), {cause: error});
} finally {
  try {
    await browser?.close();
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}
