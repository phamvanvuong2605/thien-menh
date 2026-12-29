// Đi thử trang bằng Chromium: NODE_PATH=$(npm root -g) node kiem.mjs [thư mục ảnh]
import { createRequire } from 'node:module'; import assert from 'node:assert/strict';
import { thungMoi, ghe, motTuan, keNam } from '../engine/thung.js';
import { LOI } from '../tests/kiem-chi.mjs';
const { chromium } = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url)('playwright');
const A = process.argv[2], tep = new URL('../khuc-suoi-hac-bo.html', import.meta.url).href, b = await chromium.launch(), loi = [], mang = [];
await Promise.all([['may-ban', 1100, 1000, 1, 4], ['dien-thoai', 390, 844, 0, 3]].map(async ([ten, w, h, mam, so]) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => loi.push(e.message)); p.on('console', (m) => m.type() === 'error' && loi.push(m.text())); p.on('request', (r) => /^https?:/.test(r.url()) && mang.push(r.url()));
  const chup = (n) => A && p.screenshot({ path: `${A}/${ten}-${n}.png`, fullPage: true });
  const r = thungMoi(mam), dau = []; let ke; const buoc = (v) => { const x = motTuan(r, v); dau.push(...x.dau); if (x.hetNam) ke = keNam(r); return x; }, toiGhe = () => { while (r.t % 36 && !ghe(r)) buoc(null); }; buoc(null); toiGhe();
  await p.goto(`${tep}?mam=${mam}`); await chup('0-vao'); await p.click('#nut button');
  for (let nam = 1; nam <= so; nam++) {
    for (let k = 0; ; k++) {
      await p.waitForFunction(() => !document.querySelector('#nho').hidden || !document.querySelector('#chi').hidden, null, { timeout: 40000 });
      if (await p.isVisible('#chi')) break;
      if (k === 0 && nam === 1) await chup('1-ghe'); assert.equal(await p.evaluate(() => document.activeElement.tagName), 'BUTTON');
      // Chọn bằng bàn phím, theo cùng lối nghĩ như bài kiểm: loại dần rồi dọn trước
      const v = LOI.nghi({ w: r, g: ghe(r), dau }); await p.press(v ? `#nho [data-viec=${v}]` : '#nho .viec button:last-child', 'Enter'); assert.equal(await p.evaluate(() => document.activeElement.id), 'su'); buoc(v); toiGhe();
      if (k === 1) { await p.waitForTimeout(500); await chup(`2-nam${nam}-giua`); }
    }
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang'); await chup(`3-nam${nam}-chi`);
    // Engine đi song song với đúng những lựa chọn ấy phải ra đúng những câu trên trang
    const chi = await p.$$eval('#chi p', (x) => x.map((y) => y.textContent)); assert.deepEqual(chi, ke.cau.map((c) => c.loi)); assert.equal(await p.evaluate(() => document.activeElement.id), 'luc'); console.log(`${ten} năm ${nam}: ${chi.join(' ')}`);
    const kia = await p.$$('#nhanh button'); if (kia.length > 1 && await p.isVisible('#nhanh')) { await kia[1].click(); await p.waitForTimeout(150); await chup(`4-nam${nam}-kia`); }
    await p.evaluate(() => { __the.toc = 8; }); if (nam < so) { buoc(null); toiGhe(); } await p.click('#nut button');
  }
  await p.close();
}));
await b.close(); assert.deepEqual(loi, []); assert.deepEqual(mang, []); console.log('đạt: không lỗi, không gọi mạng');
