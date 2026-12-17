// Kiểm tra trình duyệt cho TN2: chạy `npm run dev` (cổng 4173) rồi `PORT=4173 node lab/tn1/eval/browser-check-tn2.mjs` từ gốc repo.
// Ảnh ghi vào design/research/tn2/anh/. Cũng kiểm rằng trang không gửi yêu cầu mạng nào ra ngoài máy chủ cục bộ.
import {createRequire} from 'node:module'; const {chromium} = createRequire(import.meta.url)('playwright');
const OUT = './design/research/tn2/anh/'; const BASE = 'http://127.0.0.1:' + (process.env.PORT ?? 4173);
const b = await chromium.launch();
const errs = [];
async function page(vp) {
  const p = await b.newPage({viewport: vp, deviceScaleFactor: 1});
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  p.on('request', r => { const u = r.url(); if (!u.startsWith(BASE)) errs.push('NETWORK ' + u); });
  await p.goto(BASE + '/lab/tn1/index.html'); await p.waitForSelector('.situation');
  return p;
}
const p = await page({width: 1440, height: 900});
const txt = async () => (await p.textContent('#app'));
let t = await txt();
console.log('has p-line:', /Khả năng|xong trọn/.test(t), '| trace:', /dấu vết/i.test(t), '| insight:', await p.locator('.insight').count());
console.log('situation:', (await p.textContent('.situation')).replace(/\s+/g,' ').slice(0, 700));
await p.screenshot({path: OUT + '01-tn2-tong-quan.png', fullPage: true});
// open recommended option and check release rows
const opts = await p.$$eval('.opt-title', els => els.map(e => e.textContent.trim().replace(/\s+/g,' ')));
console.log('options:', opts);
const relSel = p.locator('select[aria-label^="Đồng ý bớt"]');
console.log('release rows:', await relSel.count());
if (await relSel.count()) {
  await p.click('button[data-act="apply"]');
  await p.waitForTimeout(200);
  console.log('after apply w/o decision, toast:', await p.textContent('#toast'), '| applied card:', await p.locator('.applied').count());
  const n = await relSel.count();
  for (let i = 0; i < n; i++) { const vals = await relSel.nth(i).locator('option').evaluateAll(o => o.map(x => x.value)); await relSel.nth(i).selectOption(vals[i % 2 ? 2 : 1]); }
  await p.screenshot({path: OUT + '02-xa-lo-dong-y.png', fullPage: true});
  await p.click('button[data-act="apply"]'); await p.waitForTimeout(200);
  console.log('applied card:', await p.locator('.applied').count(), (await p.textContent('#app')).replace(/\s+/g,' ').match(/Đã .{0,200}/)?.[0]);
  await p.screenshot({path: OUT + '03-da-ap-dung.png', fullPage: true});
  const undo = p.locator('button[data-act="undo"]'); if (await undo.count()) { await undo.click(); await p.waitForTimeout(200); console.log('undo ok, situation back:', await p.locator('.situation').count()); }
}
// insight panel
const ins = p.locator('.insight');
if (await ins.count()) { console.log('insight:', (await ins.first().textContent()).replace(/\s+/g,' ').slice(0, 900)); await ins.first().screenshot({path: OUT + '04-tri-nhan-do.png'}); }
// questions
console.log('questions:', await p.$$eval('form[data-form]', fs => fs.map(f => f.dataset.form + ':' + f.textContent.trim().replace(/\s+/g,' ').slice(0,120))));
// diag reject if present
const rej = p.locator('button[data-act="diag-reject"]');
const dg = async () => (await p.locator('.diag').first().textContent()).replace(/\s+/g,' ').slice(0,500); if (await rej.count()) { console.log('before:', await dg()); await rej.first().click(); await p.waitForTimeout(200); console.log('after reject:', await dg()); }
// toggle tn1, doi register
await p.click('button[data-engine="tn1"]'); await p.waitForTimeout(200);
console.log('tn1 insight count:', await p.locator('.insight').count(), 'release rows:', await relSel.count());
await p.click('button[data-reg="doi"]'); await p.waitForTimeout(200);
await p.click('button[data-engine="tn2"]'); await p.waitForTimeout(200);
await p.screenshot({path: OUT + '05-tn2-doi-thuong.png', fullPage: true});
for (const sc of ['16h', 'newcomer', 'return']) { await p.selectOption('#scenario', sc); await p.waitForTimeout(250); console.log(sc, 'ok, situation:', (await p.textContent('.situation')).replace(/\s+/g,' ').slice(0, 200)); }
const m = await page({width: 390, height: 844});
const over = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
console.log('mobile overflow px:', over);
await m.screenshot({path: OUT + '06-dien-thoai.png', fullPage: true});
console.log('ERRORS:', errs);
await b.close();
