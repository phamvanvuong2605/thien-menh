// Đi thử trang bằng Chromium: NODE_PATH=$(npm root -g) node kiem.mjs [thư mục ảnh]
import { createRequire } from 'node:module'; import assert from 'node:assert/strict';
const { chromium } = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url)('playwright');
const A = process.argv[2], tep = new URL('../mot-nam-o-tay-linh.html', import.meta.url).href, b = await chromium.launch(), loi = [], mang = [];
await Promise.all([['may-ban', 1100, 900], ['dien-thoai', 390, 844]].map(async ([ten, w, h]) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => loi.push(e.message)); p.on('console', (m) => m.type() === 'error' && loi.push(m.text())); p.on('request', (r) => /^https?:/.test(r.url()) && mang.push(r.url()));
  await p.goto(tep + '?mam=10'); await p.click('#nhanh'); await p.click('#chay');
  for (const n of [3, 12, 20]) { await p.waitForFunction((x) => __the.W.nk.length >= x, n); await p.click('#giup'); if (A && n === 12) await p.screenshot({ path: `${A}/${ten}-giup.png`, fullPage: true }); await p.click('#tay button:nth-child(' + (1 + n % 3) + ')'); }
  if (A) await p.screenshot({ path: `${A}/${ten}-giua.png` });
  await p.waitForFunction(() => __the.ketQua, null, { timeout: 40000 });
  const chi = await p.innerText('#loi'); assert.ok(chi.startsWith('Hết năm')); assert.equal(await p.evaluate(() => __the.W.them.length), 3);
  // Trang đi từng tuần, Thôn Chí chạy cả năm: hai cách phải ra cùng một năm
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang');
  if (await p.isVisible('#xemKia')) { await p.click('#xemKia'); await p.waitForTimeout(ten === 'may-ban' ? 9000 : 1500); } if (A) await p.screenshot({ path: `${A}/${ten}-chi.png`, fullPage: true });
  console.log(ten + ':\n' + chi); await p.click('#sau'); await p.click('#chay'); await p.waitForFunction(() => __the.W.nk.length >= 4); await p.close();
}));
await b.close(); assert.deepEqual(loi, []); assert.deepEqual(mang, []); console.log('đạt: không lỗi, không gọi mạng');
