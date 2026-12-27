// Kiểm nhiều tab, qua ngày, giới hạn nhập và khôi phục trong Chromium thật. Chỉ dùng hồ sơ tạm và dữ liệu giả.
// Chạy: npm run dev ở cửa sổ khác, rồi node tools/review-tabs.cjs [cổng] (cần gói playwright).
const {chromium}=require('playwright');let bad=0;(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium'});const errs=[];
const U='http://127.0.0.1:'+(process.argv[2]??4173)+'/';const ok=(n,x,e='')=>{if(!x)bad++;console.log(x?'ĐẠT ':'HỎNG',n,x?'':e);};
const S=p=>p.evaluate(()=>JSON.parse(localStorage['thien-menh.save']));
const boot=async iso=>{const c=await b.newContext({viewport:{width:1366,height:768},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});const p=await tab(c,iso);await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');return [c,p];};
const tab=async(c,iso)=>{const p=await c.newPage();await p.addInitScript(()=>window.addEventListener('storage',e=>{if(window.deaf)e.stopImmediatePropagation();},true));p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(iso)});await p.goto(U);return p;};
const add=async(p,t)=>{await p.fill('#quick-title',t);await p.waitForTimeout(100);await p.press('#quick-title','Enter');await p.waitForTimeout(350);};
const toast=p=>p.locator('#toast').innerText();
const T='2026-12-28T09:00:00+07:00';
const other=(p,a)=>p.evaluate(async a=>{const {apply}=await import('/game/engine.js');const {read,write}=await import('/game/storage.js');const s=read(localStorage);const act=typeof a==='string'?JSON.parse(a.replace('$0',s.tasks[0].id)):a;write(localStorage,apply(s,act).state);},a);
await Promise.all([
(async()=>{const [c,p]=await boot(T);await add(p,'Viết 60p');await p.click('.hud-tracker [data-action=dayStart]');await p.waitForTimeout(200);for(let i=0;i<3;i++){await p.clock.fastForward(30000);await p.waitForTimeout(80);}
 console.log('last checkpoint',new Date((await S(p)).timer.at).toISOString()); const q=await tab(c,'2026-12-28T09:01:42+07:00');await q.waitForSelector('#quick-title');const n=(await q.locator('.hud-tracker .day-now').innerText()).replace(/\n+/g,' | ');ok('tab không giữ phiên dẫn sang xem lại',/tab khác/.test(n),n);
 ok('phiên của tab đầu vẫn chạy',(await S(p)).timer.status==='running');})(),
].map(x=>x.catch(e=>{bad++;console.log('LỖI KỊCH BẢN',e.message.split('\n').slice(0,3).join(' '));})));
console.log('lỗi trang',errs);await b.close();process.exit(bad||errs.length?1:0);})()
