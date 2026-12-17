// Kiểm tra trình duyệt: chạy `npm run dev` (cổng 4173) rồi `node lab/tn1/eval/browser-check.mjs` từ gốc repo.
import {createRequire} from 'node:module'; const {chromium} = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: 1440, height: 900}});
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:' + (process.env.PORT ?? 4173) + '/lab/tn1/index.html');
await p.waitForSelector('.situation');
await p.screenshot({path: './design/research/tn1/anh/01-menh.png', fullPage: true});
console.log('headline:', await p.textContent('.headline'));
console.log('questions:', await p.$$eval('.q p', xs => xs.map(x => x.textContent)));
console.log('options:', await p.$$eval('.opt-title b', xs => xs.map(x => x.textContent)));
await p.click('button[data-reg="doi"]');
await p.screenshot({path: './design/research/tn1/anh/02-doi.png', fullPage: true});
// trả lời: hạn lùi được
await p.click('form[data-kind="hard"] button[value="false"]');
console.log('after hard=false rec:', await p.textContent('.option.rec .opt-title b'));
// sửa một quyết định rồi áp dụng
const sel = await p.$('.option.open select[data-act="edit"]');
if (sel) { const v = await sel.evaluate(s => [...s.options].map(o => o.value)); await sel.selectOption(v.at(-1)); }
await p.click('.option.open button[data-act="apply"]');
console.log('applied:', await p.textContent('.applied h2'));
await p.screenshot({path: './design/research/tn1/anh/03-applied.png', fullPage: true});
await p.reload(); await p.waitForSelector('.situation');
console.log('after reload still applied:', Boolean(await p.$('.applied')));
await p.click('button[data-act="undo"]');
console.log('after undo options:', (await p.$$('.option')).length);
await p.click('.option.rec button[data-act="apply"]').catch(async () => { await p.click('.option.open button[data-act="apply"]'); });
await p.click('button[data-act="review-open"]');
const boxes = await p.$$('.review input[type=checkbox][name=done]');
for (const bx of boxes.slice(0, 3)) await bx.check();
const mins = await p.$$('.review input[type=number][name^="m:"]');
if (mins[0]) await mins[0].fill('200');
await p.fill('.review input[name=hours]', '8');
await p.selectOption('.review select[name=fit]', 'quá nhiều');
await p.click('.review button.primary');
console.log('learned:', await p.$$eval('.learned li', xs => xs.map(x => x.textContent)));
console.log('new day headline:', await p.textContent('.situation h2'));
await p.screenshot({path: './design/research/tn1/anh/04-nextday.png', fullPage: true});
// bác một nhận định
const wrong = await p.$('button[data-act="hyp"][data-reason="wrong"]');
if (wrong) { await wrong.click(); console.log('retracted:', (await p.$$('.hyp.retracted')).length); }
// rút quyền Bế quan
await p.uncheck('input[data-act="perm"][data-id="focus"]');
console.log('grounds after revoke focus:', await p.$$eval('.ground > p', xs => xs.map(x => x.textContent.slice(0, 80))));
// mobile
const m = await b.newPage({viewport: {width: 390, height: 844}, deviceScaleFactor: 1});
await m.goto('http://127.0.0.1:' + (process.env.PORT ?? 4173) + '/lab/tn1/index.html'); await m.waitForSelector('.situation');
await m.selectOption('#scenario', 'newcomer');
await m.screenshot({path: './design/research/tn1/anh/05-mobile-newcomer.png', fullPage: true});
console.log('newcomer q:', await m.$$eval('.q p', xs => xs.map(x => x.textContent)));
await m.fill('form[data-kind="capacity"] input', '5'); await m.click('form[data-kind="capacity"] button:not(.quiet)');
console.log('newcomer options:', await m.$$eval('.opt-title b', xs => xs.map(x => x.textContent)));
const ow = await m.evaluate(() => document.documentElement.scrollWidth);
console.log('mobile scrollWidth', ow);
await m.selectOption('#scenario', 'return');
console.log('return headline:', await m.textContent('.headline'));
console.log('ERRORS', errs);
await b.close();
