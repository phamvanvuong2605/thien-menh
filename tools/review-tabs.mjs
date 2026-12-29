// Kiểm nhiều tab, qua ngày, giới hạn nhập và khôi phục trong Chromium thật. Chỉ dùng hồ sơ tạm và dữ liệu giả.
// Chạy: node tools/review-tabs.mjs [cổng]. ANH=thư-mục để lưu ảnh.
import {cell,cells,launch,poke,report,savedState,site,until,vaultIdle} from './trinh-duyet.mjs';
const {url:U,close}=await site(process.argv[2]),b=await launch(),errs=[],{ok,broken,end}=report();
// Không chờ theo giây. Mỗi lần chờ: xếp hàng sau giao dịch ghi đang giữ kho, rồi đưa một tin qua đúng kênh báo của kho
// và đợi mọi tab cùng hồ sơ nhận được. Khi tin tới nơi thì mọi thay đổi gửi trước nó cũng đã tới.
let ping=0;
const idle=async page=>{
  const tick=()=>page.evaluate(()=>new Promise(done=>{const {port1,port2}=new MessageChannel();port1.onmessage=done;port2.postMessage(0);}));
  await tick();await vaultIdle(page);await tick();await vaultIdle(page);await tick();
};
const settle=async page=>{
  const pages=page.context().pages().filter(x=>x.url().startsWith(U));
  await Promise.all(pages.map(idle));
  for(const from of pages){
    const n=String(++ping);
    await from.evaluate(n=>{const c=new BroadcastChannel('thien-menh.save');c.postMessage('tin '+n);c.close();},n);
    await Promise.all(pages.filter(x=>x!==from).map(x=>until(()=>x.evaluate(()=>window.heard),v=>v>=+n)));
  }
  await Promise.all(pages.map(idle));
};
const S=savedState;
const start=opened=>async iso=>{const c=await b.newContext({viewport:{width:1366,height:768},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});opened.push(c);const p=await tab(c,iso);await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');return [c,p];};
const tab=async(c,iso)=>{const p=await c.newPage();await p.addInitScript(()=>{
  // window.deaf: tab này không nhận được tin của tab khác.
  const Real=window.BroadcastChannel;new Real('thien-menh.save').onmessage=e=>{if(String(e.data).startsWith('tin '))window.heard=+e.data.slice(4);};
  window.BroadcastChannel=class extends Real{set onmessage(fn){super.onmessage=e=>{if(!window.deaf)fn(e);};}};});await p.addInitScript(()=>{window.said=[];document.addEventListener('DOMContentLoaded',()=>{const box=document.querySelector('#toast');new MutationObserver(()=>{if(box.textContent)window.said.push(box.textContent);}).observe(box,{childList:true,characterData:true,subtree:true});});});
  p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(iso)});await p.goto(U);return p;};
const add=async(p,t)=>{await p.fill('#quick-title',t);await settle(p);await p.press('#quick-title','Enter');await settle(p);};
// Lời báo tự tắt sau 4,4 giây thật. Máy chậm thì đọc sau là trống, nên ghi lại từng lời ngay lúc hiện ra, tính từ lần quên gần nhất.
const toast=p=>p.evaluate(()=>window.said.join(' / '));
const forget=p=>p.evaluate(()=>{window.said=[];});
const T='2026-12-28T09:00:00+07:00';
// Tính trong trang để dùng đúng đồng hồ và múi giờ của trang.
const other=async(p,a)=>poke(p,{'thien-menh.save':await p.evaluate(async([s,a])=>{const {apply}=await import('/game/engine.js');return JSON.stringify(apply(s,typeof a==='string'?JSON.parse(a.replace('$0',s.tasks[0].id)):a).state);},[await S(p),a])});
const steps=[
(async boot=>{const [c,p]=await boot(T);const lines=Array.from({length:21},(_,i)=>'Việc số '+(i+1)).join('\n');
 await p.fill('#quick-title',lines);await settle(p);const pv=await p.locator('[data-day-preview]').innerText();await p.press('#quick-title','Enter');await settle(p);
 ok('21 dòng: báo rõ, không ghi, giữ nguyên chữ',/21 dòng/.test(pv)&&(await S(p)).tasks.length===0&&(await p.inputValue('#quick-title'))===lines,pv);await p.reload();await p.waitForSelector('#quick-title');
 await add(p,'Mua sữa\n'+'rất dài '.repeat(15)+'hết');ok('tên quá dài chặn cả lô, giữ chữ',(await S(p)).tasks.length===0&&(await p.inputValue('#quick-title')).endsWith('hết'));
 const big=Array.from({length:20},(_,i)=>'Soạn phần '+(i+1)+' '+'của tài liệu hướng dẫn nội bộ dành cho nhân viên mới vào làm '.repeat(1).padEnd(70,'x')+' '+(i+1)+'0p').join('\n');await add(p,big);const s=await S(p);ok('20 dòng dài trên 2400 ký tự vào đủ',s.tasks.length===20&&s.tasks[0].minutes>0&&s.tasks.some(t=>t.minutes===200),s.tasks.length);}),
(async boot=>{const [c,p]=await boot(T);await add(p,'Đọc sách 20p');const q=await tab(c,T);await q.waitForSelector('#quick-title');
 await p.click('[data-action=day-open]');await settle(p);
 await other(q,'{"type":"dayEdit","id":"$0","text":"Đã sửa ở tab hai 35p"}');await settle(p);
 await forget(p);await p.locator('[data-action=day-undo]').first().click();await settle(p);
 ok('hoàn tác không xoá sửa đổi của tab khác',(await S(p)).tasks[0]?.title==='Đã sửa ở tab hai'&&/thay đổi/.test(await toast(p)),await toast(p));
 // biểu mẫu câu ghi mở sẵn, tab kia sửa
 await p.locator('.day-more summary').first().click();await p.locator('.day-more[open] [data-action=day-edit]').click();await p.fill('dialog textarea[name=text]','Bản cũ đè lên');
 await other(q,'{"type":"dayEdit","id":"$0","text":"Lần hai 40p"}');await settle(p);
 const still=await p.locator('dialog textarea[name=text]').inputValue().catch(()=>'');await p.locator('#dialog button.primary').click();await settle(p);
 ok('biểu mẫu câu ghi cũ bị chặn, chữ còn nguyên',(await S(p)).tasks[0].title==='Lần hai'&&still==='Bản cũ đè lên'&&await p.locator('dialog textarea[name=text]').inputValue()==='Bản cũ đè lên',still);
 await p.locator('#dialog [data-action=close]').click();
 await p.locator('.day-more summary').first().click();await p.locator('.day-more[open] [data-action=edit]').click();await p.fill('#dialog input[name=title]','Đầy đủ bản cũ');
 await other(q,'{"type":"dayEdit","id":"$0","text":"Lần ba 50p"}');await settle(p);await p.locator('#dialog button.primary').first().click();await settle(p);
 ok('biểu mẫu đầy đủ cũ bị chặn',(await S(p)).tasks[0].title==='Lần ba');
 // xoá
 await p.locator('#dialog [data-action=close]').first().click();await p.locator('.day-more summary').first().click();await p.locator('.day-more[open] [data-action=delete]').click();
 await other(q,'{"type":"dayEdit","id":"$0","text":"Lần bốn"}');await settle(p);await p.locator('#dialog button.primary').click();await settle(p);ok('xoá theo hộp thoại cũ bị chặn',(await S(p)).tasks.length===1);}),
(async boot=>{const [c,p]=await boot('2026-12-28T21:00:00+07:00');await add(p,'Viết A 2 tiếng\nViết B 2 tiếng');await p.click('[data-action=day-open]');await settle(p);
 const html=await p.locator('.day-relief [data-action=day-relief]').first().getAttribute('data-moves');await p.evaluate(()=>{window.deaf=true;});
 const q=await tab(c,'2026-12-28T21:00:00+07:00');await q.waitForSelector('#quick-title');await add(q,'Việc mới 2 tiếng');
 await p.locator('.day-relief [data-action=day-relief]').first().click();await settle(p);const s=await S(p);ok('đề xuất dời lỗi thời bị chặn',Object.values(s.dongNgay.items).every(x=>x.day==='2026-12-28'),await toast(p));}),
(async boot=>{const iso='2026-12-31T23:58:30+07:00';const [c,p]=await boot(iso);await add(p,'Ôn văn mỗi ngày 20p');await p.click('.hud-tracker [data-action=dayStart]');await settle(p);
 for(let i=0;i<6;i++){await p.clock.fastForward(20000);await settle(p);}
 const n=(await p.locator('.hud-tracker .day-now').innerText()).replace(/\n+/g,' | ');await p.locator('.hud-tracker .day-now button').first().click();await settle(p);
 await p.locator('[data-action=focusEnd]').first().click();await settle(p);await p.locator('[data-form=focus-confirm] button.primary').click();await settle(p);
 const s=await S(p),g=Object.values(s.grants);ok('phiên qua giao thừa thuộc về lượt hôm trước',g.length===1&&g[0].taskDay==='2026-12-31'&&g[0].day==='2027-01-01',JSON.stringify(g)+n);}),
(async boot=>{const [c,p]=await boot(T);await add(p,'Viết 60p');await p.click('.hud-tracker [data-action=dayStart]');await settle(p);for(let i=0;i<3;i++){await p.clock.fastForward(30000);await settle(p);}
 const q=await tab(c,'2026-12-28T09:01:42+07:00');await q.waitForSelector('#quick-title');const n=(await q.locator('.hud-tracker .day-now').innerText()).replace(/\n+/g,' | ');ok('tab không giữ phiên dẫn sang xem lại',/tab khác/.test(n),n);
 ok('phiên của tab đầu vẫn chạy',(await S(p)).timer.status==='running');}),
(async boot=>{const [c,p]=await boot(T);await add(p,'Việc ngày một');await p.clock.setSystemTime(new Date('2026-12-29T08:00:00+07:00'));await p.clock.fastForward(1000);await add(p,'Việc ngày hai');
 const [m,cur]=[await cell(p,'thien-menh.dau-ngay'),await cell(p,'thien-menh.save')];const back=JSON.parse(m.slice(10));ok('bản đầu ngày là trạng thái cuối hôm trước',m.startsWith('2026-12-29')&&back.tasks.length===1);
 await p.setInputFiles('input[type=file]',{name:'bk.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(back))});await settle(p);await p.locator('[data-form=restore] button.primary').click();await settle(p);
 ok('khôi phục từ bản đầu ngày',(await S(p)).tasks.length===1);ok('bản trước lần nhập còn giữ',Object.entries(await cells(p)).some(([k,v])=>k!=='thien-menh.save'&&k!=='thien-menh.dau-ngay'&&v.includes('Việc ngày hai')));}),
// Mở tab hai kéo đồng hồ chung của trình duyệt giả lùi lại (Playwright đặt giờ theo cả ngữ cảnh): giống máy chỉnh lùi giờ. Rồi nhận đồng hồ, tab cũ không ghi đè.
(async boot=>{const [c,p]=await boot(T);await add(p,'Viết 60p');await p.click('.hud-tracker [data-action=dayStart]');await settle(p);
 let end;const born=(await S(p)).timer,from=born.at-born.elapsed,back=await p.evaluate(()=>Date.now())-Date.parse('2026-12-28T08:59:40+07:00');const q=await tab(c,'2026-12-28T08:59:40+07:00');await q.waitForSelector('#quick-title');
 for(let i=0;i<4;i++){await p.clock.fastForward(10000);await settle(p);await q.clock.fastForward(10000);await settle(q);}
 let s=await S(p);ok('đồng hồ máy bị chỉnh lùi khi mở hai tab không làm hỏng phiên',s.timer.status==='running'&&s.timer.elapsed>=40000,JSON.stringify(s.timer));
 await p.clock.fastForward(4000);await q.clock.fastForward(24000);await settle(q);
 await q.locator('.hud-tracker [data-action=focusTake]').click();await settle(q);await settle(p);s=await S(q);
 const old=(await p.locator('.hud-tracker .day-now').innerText()).replace(/\n+/g,' | ');
 ok('làm tiếp ở tab hai không mất phút, tab đầu tự nhường',s.timer.status==='running'&&s.timer.elapsed>=43000&&s.timer.uncertain===0&&/tab khác/.test(old)&&/Đang làm/.test(await q.locator('.hud-tracker .day-now').innerText())&&s.timer.elapsed<=(end=await p.evaluate(()=>Date.now()))-from+back+3000,old+' // '+await q.locator('.hud-tracker .day-now').innerText()+JSON.stringify(s.timer));
 await p.clock.fastForward(20000);await q.clock.fastForward(20000);await settle(q);
 await p.evaluate(()=>{document.querySelector('.hud-tracker [data-action=dayDone]')?.click();});for(let i=0;i<40&&(s=await S(p)).timer;i++)await settle(p);const why=await toast(p);
 ok('bấm Xong ở tab không giữ đồng hồ thì xong luôn',!s.timer&&Object.values(s.grants).some(g=>g.type==='focus'&&g.seconds>=60),why+JSON.stringify(s.timer));}),
// Tạm dừng rồi sang giờ nghỉ.
(async boot=>{const [c,p]=await boot('2026-12-28T11:58:00+07:00');await add(p,'Viết báo cáo 90p');await p.click('.hud-tracker [data-action=dayStart]');await settle(p);
 for(let i=0;i<2;i++){await p.clock.fastForward(30000);await settle(p);}
 await p.locator('.hud-tracker [data-action=focusPause]').click();await settle(p);await p.clock.fastForward(600000);await settle(p);
 const n=(await p.locator('.hud-tracker .day-now').innerText()).replace(/\n+/g,' | ');ok('tạm dừng giữa trưa: nói đang nghỉ, không giục',/Đang tạm dừng/.test(n)&&/giờ nghỉ, tới 13:00/.test(n)&&/Vẫn làm bây giờ/.test(n),n);}),
// Mở biểu mẫu sửa một lịch lặp có ngày bắt đầu và giờ hạn.
(async boot=>{const [c,p]=await boot(T);await add(p,'Mỗi ngày từ 1/1 trước 21h đọc sách');await p.click('[data-action=day-open]');await settle(p);
 await p.locator('.day-shelf',{hasText:'Sắp tới'}).locator('summary').click();await p.locator('.day-shelf [data-action=day-edit]').first().click();
 const line=await p.locator('dialog textarea[name=text]').inputValue(),pv=await p.locator('#dialog [data-day-preview]').innerText();await p.locator('#dialog button.primary').click();await settle(p);
 const s=await S(p),t=s.tasks[0];ok('mở biểu mẫu rồi lưu nguyên giữ đúng ngày bắt đầu và giờ hạn',t.start==='2027-01-01'&&t.due===''&&s.dongNgay.items[t.id].by===1260&&/từ ngày 1\/1\/2027/.test(line)&&/từ thứ 6 1\/1/.test(pv),line+pv+JSON.stringify(t));}),
(async boot=>{const [c,p]=await boot(T);await p.fill('#quick-title','Họp dự án 15h-17h30 trước 17h');await settle(p);const pv=await p.locator('[data-day-preview]').innerText();await p.press('#quick-title','Enter');await settle(p);await p.click('[data-action=day-open]');await settle(p);
 ok('hẹn kết thúc sau hạn báo lúc gõ và trong Dòng ngày',/sau hạn 17:00 là 30 phút/.test(pv)&&await p.locator('[data-late-meets]').isVisible(),pv);}),
// Không giữ được bản dự phòng.
(async boot=>{const [c,p]=await boot(T);await c.addInitScript(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,k){if(k==='thien-menh.dau-ngay'&&!window.name.includes('rộng'))throw new DOMException('đầy','QuotaExceededError');return put.call(this,v,k);};});
 await p.reload();await p.waitForSelector('#quick-title');await add(p,'Mua sữa');const box=p.locator('#backup-alert');
 ok('không giữ được bản dự phòng: việc vẫn ghi, cảnh báo hiện',(await S(p)).tasks.length===1&&await box.isVisible()&&/Bộ nhớ trình duyệt đã đầy/.test(await box.innerText()));
 await p.clock.fastForward(20000);await p.reload();await p.waitForSelector('#quick-title');ok('cảnh báo còn đó sau khi tải lại',await box.isVisible());
 const q=await tab(c,T);await q.waitForSelector('#quick-title');ok('tab khác cũng thấy cảnh báo',await q.locator('#backup-alert').isVisible());await q.close();
 for(const [w,h] of [[1366,768],[390,844]]){await p.setViewportSize({width:w,height:h});await settle(p);const r=await box.boundingBox();ok('cảnh báo nằm gọn '+w+'×'+h,r.x>=0&&r.y>=0&&r.x+r.width<=w&&r.y+r.height<=h,JSON.stringify(r));if(process.env.ANH)await p.screenshot({path:process.env.ANH+'/du-phong-'+w+'.png'});}
 const [file]=await Promise.all([p.waitForEvent('download'),box.locator('[data-action=export]').click()]);await settle(p);ok('xuất bản sao ngay từ cảnh báo',/^thien-menh-2026-12-28/.test(file.suggestedFilename())&&!await box.isVisible());
 await p.setViewportSize({width:1366,height:768});await p.locator('[data-action=nav][data-target=settings]').first().click();await settle(p);const st=p.locator('.backup-state.bad');const seen=await st.isVisible();if(process.env.ANH)await p.screenshot({path:process.env.ANH+'/cai-dat.png'});
 await p.evaluate(()=>{window.name='rộng';});await st.locator('[data-action=backup-retry]').click();await settle(p);
 ok('Cài đặt nói rõ trạng thái và thử giữ lại được',seen&&await p.locator('.backup-state').isVisible()&&!await st.isVisible()&&(await cell(p,'thien-menh.dau-ngay'))?.startsWith('2026-12-28'));})
];
// Mỗi lượt ba kịch bản, đủ nhanh mà không tự tranh máy của nhau.
const queue=steps.map((run,i)=>[i+1,run]);
await Promise.all([1,2,3].map(async()=>{for(let next;next=queue.shift();){
  const opened=[];
  await next[1](start(opened),opened).catch(error=>broken('kịch bản '+next[0],error));
  await Promise.all(opened.map(c=>c.close()));
}}));
await b.close();close();
process.exitCode=end(errs);
