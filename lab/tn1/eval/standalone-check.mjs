// Kiểm bản độc lập: dựng bằng `node lab/tn1/build-standalone.mjs`, rồi `node lab/tn1/eval/standalone-check.mjs [tệp.html] [bản-sao-lưu.json]`.
// Kiểm: mở bằng file://, không yêu cầu mạng nào, nạp bản sao, giữ Tri Nhân Lục khi nạp lại, xóa hai bước, không chạm khóa thien-menh.save.
import {createRequire} from 'node:module'; const {chromium} = createRequire(import.meta.url)('playwright');
import {pathToFileURL} from 'node:url'; import {resolve} from 'node:path';
const URL = pathToFileURL(resolve(process.argv[2] ?? 'dist-lab/thien-co-tn2.html')).href; const SAVE = process.argv[3] ?? '/tmp/mau-ban-luu.json';
const b = await chromium.launch(); const ctx = await b.newContext({viewport: {width: 1280, height: 900}});
const errs = [], net = [];
const p = await ctx.newPage();
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
p.on('request', r => { if (!r.url().startsWith('file://') && !r.url().startsWith('data:')) net.push(r.url()); });
await p.goto(URL); await p.waitForSelector('.situation');
const font = await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').length; });
console.log('loaded default, fonts loaded:', font);
await p.setInputFiles('#import', SAVE); await p.waitForTimeout(300);
console.log('scenario after import:', await p.inputValue('#scenario'), '| toast:', await p.textContent('#toast'));
// answer a question to put something in the ledger
console.log('forms:', await p.$$eval('form[data-form]', fs => fs.map(f => f.textContent.trim().slice(0, 60))));
const h = p.locator('input[name=hours]'); if (await h.count()) { await h.first().fill('6'); await h.first().press('Enter'); await p.waitForTimeout(300); }
else { const hard = p.locator('button:has-text("Hạn cứng")'); if (await hard.count()) { await hard.first().click(); await p.waitForTimeout(300); } }
console.log('toast now:', await p.textContent('#toast'));
const ans = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('thien-menh.tn1-lab.mine')).ledger.answers ?? {}).length);
console.log('diary kept in browser copy:', await p.evaluate(() => (localStorage.getItem('thien-menh.tn1-lab.mine') + localStorage.getItem('thien-menh.tn1-lab')).includes('NHAT-KY-MAU')));
console.log('mine ledger answers saved:', ans, '| real save key touched:', await p.evaluate(() => localStorage.getItem('thien-menh.save') !== null));
await p.reload(); await p.waitForSelector('.situation');
console.log('after reload scenario:', await p.inputValue('#scenario'));
await p.selectOption('#scenario', 'traces'); await p.waitForTimeout(200);
await p.setInputFiles('#import', SAVE); await p.waitForTimeout(300);
console.log('re-import toast:', await p.textContent('#toast'));
const ans2 = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('thien-menh.tn1-lab.mine')).ledger.answers ?? {}).length);
console.log('ledger kept after re-import:', ans2);
await p.click('#reset'); console.log('reset1:', await p.textContent('#toast'));
await p.click('#reset'); await p.waitForTimeout(200); console.log('reset2:', await p.textContent('#toast'), '| mine key:', await p.evaluate(() => localStorage.getItem('thien-menh.tn1-lab.mine')), '| scenario', await p.inputValue('#scenario'));
await p.screenshot({path: './design/research/tn2/anh/07-ban-doc-lap.png'});
console.log('ERR', errs, 'NET', net);
await b.close();
