// Đi thử trang bằng Chromium: NODE_PATH=$(npm root -g) node kiem.mjs [thư mục ảnh]
import { createRequire } from 'node:module'; import assert from 'node:assert/strict';
import { thungMoi, motTuan, keNam } from '../engine/thung.js';
const { chromium } = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url)('playwright');
const A = process.argv[2], tep = new URL('../khuc-suoi-hac-bo.html', import.meta.url).href, b = await chromium.launch(), loi = [], mang = [];
await Promise.all([['may-ban', 1100, 1000, 2], ['dien-thoai', 390, 844, 5]].map(async ([ten, w, h, mam]) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => loi.push(e.message)); p.on('console', (m) => m.type() === 'error' && loi.push(m.text())); p.on('request', (r) => /^https?:/.test(r.url()) && mang.push(r.url()));
  const chup = (n) => A && p.screenshot({ path: `${A}/${ten}-${n}.png`, fullPage: true });
  await p.goto(`${tep}?mam=${mam}`); await chup('0-vao'); await p.click('#nut button');
  for (let nam = 1; nam <= 2; nam++) {
    for (let k = 0; ; k++) {
      await p.waitForFunction(() => !document.querySelector('#nho').hidden || !document.querySelector('#chi').hidden, null, { timeout: 40000 });
      if (await p.isVisible('#chi')) break;
      if (k === 0 && nam === 1) await chup('1-nho'); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'BUTTON');
      const nut = await p.$$('#nho > button'); if (nut.length) await nut[k % nut.length].press('Enter'); else await p.click('#nho .nut button:last-child');
      if (k === 1) { await p.waitForTimeout(500); await chup(`2-nam${nam}-giua`); }
    }
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang'); await chup(`3-nam${nam}-chi`);
    // Chạy lại đúng những lựa chọn ấy bằng engine: phải ra đúng những câu trên trang
    const viec = await p.evaluate(() => __the.W.viec), r = thungMoi(mam); for (let t = 0; t < nam * 36; t++) motTuan(r, viec.find((v) => v.tuan === t)?.viec || null);
    const chi = await p.$$eval('#chi p', (x) => x.map((y) => y.textContent)); assert.deepEqual(chi, keNam(r).cau.map((c) => c.loi)); console.log(`${ten} năm ${nam}: ${chi.join(' ')}`);
    const kia = await p.$$('#nhanh button'); if (kia.length > 1 && await p.isVisible('#nhanh')) { await kia[1].click(); await p.waitForTimeout(150); await chup(`4-nam${nam}-kia`); }
    await p.click('#nut button');
  }
  await p.close();
}));
await b.close(); assert.deepEqual(loi, []); assert.deepEqual(mang, []); console.log('đạt: không lỗi, không gọi mạng');
