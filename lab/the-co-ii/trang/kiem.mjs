// Đi thử nguyên mẫu trong trình duyệt thật: sổ mẫu, sổ trống, tải lại, AI giả lập, màn hình hẹp.   node lab/the-co-ii/trang/kiem.mjs
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {writeFileSync} from 'node:fs';
import {ghep} from './dung.mjs';
const tep=fileURLToPath(new URL('../dong-ngay-the-co.html',import.meta.url)),anh=process.argv[2];
writeFileSync(tep,ghep());
const {chromium}=createRequire(import.meta.url)('playwright'),b=await chromium.launch(),loi=[];
const mo=async(dap)=>{
  const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:anh?2:1,reducedMotion:'reduce',timezoneId:'Asia/Ho_Chi_Minh'}),p=await c.newPage();
  p.on('pageerror',e=>loi.push(e.message));p.on('console',m=>m.type()==='error'&&loi.push(m.text()));p.on('request',r=>/^(file|data):/.test(r.url())||loi.push('gọi mạng '+r.url()));
  if(dap)await p.addInitScript(d=>{window.goi=[];window.claude={use:async()=>async x=>{window.goi.push(x);return {text:d};}};},dap);
  await p.goto('file://'+tep);return p;
};
const chup=(p,ten)=>anh&&p.screenshot({path:anh+'/'+ten+'.png'}),co=async p=>(await p.locator('.co p').allTextContents()).join('|'),bam=(p,t)=>p.click('[data-trang='+t+']');
const ngang=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'tràn ngang');
{ // Sổ mẫu cô giáo: câu về đà, đổi hạn được thật.
  const p=await mo();await chup(p,'mo');await ngang(p);await p.click('[data-i="0"]');
  assert.match(await co(p),/còn 113 bài trong năm ngày/);await ngang(p);await chup(p,'da');
  await p.click('.co button >> nth=0');await p.fill('[data-dich] [name=due]','2027-01-20');await p.click('[data-dich] button');
  assert.equal(await p.locator('.loi').count(),0);assert.equal(await co(p),'');await ngang(p);
  assert.equal(await p.inputValue('[data-dich] [name=due]'),'2027-01-20');
}
{ // Chị kế toán: câu về việc lỡ, một chạm đưa vào hôm nay, tải lại không nói lại.
  const p=await mo();await p.click('[data-i="1"]');assert.match(await co(p),/định làm hôm qua, vẫn chưa xong\. Mai là hạn rồi\./);await chup(p,'lo');
  await p.click('.co button >> nth=0');assert.equal(await co(p),'');assert.match(await p.textContent('[data-day-book]'),/Tờ khai thuế/);
  await p.reload();assert.equal(await co(p),'');assert.match(await p.textContent('[data-day-book]'),/Tờ khai thuế/);
}
{ // Sổ trống của người chơi: ghi, dời, đi qua ngày. Im cho tới khi có điều đáng nói.
  const p=await mo();await bam(p,'trong');const m=new Date(Date.now()+3*864e5),h=m.getDate()+'/'+(m.getMonth()+1);
  await p.fill('[data-day-line]','Trả sách thư viện hạn '+h+'\nMua sữa\nGọi cho mẹ');await p.keyboard.press('Enter');assert.equal(await co(p),'');await chup(p,'trong');
  assert.equal(await p.locator('.day-row').count()>=3,true);const noi=[];
  for(let i=0;i<4;i++){await bam(p,'mai');noi.push(await co(p));}
  assert.equal(noi.filter(Boolean).length,1);assert.match(noi[1],/Trả sách thư viện.*Mai là hạn rồi/);
  await p.evaluate(()=>{document.querySelector('.chan').open=true;});await bam(p,'lai');await bam(p,'trong');assert.equal(await p.locator('.day-row').count(),0);
}
{ // Bản sao bản lưu: tệp thật thì mở được, tệp hỏng thì báo và không mất gì.
  const p=await mo();await p.click('[data-i="0"]');const luu=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['the-co-ii-thu']).s));
  const q=await mo(),nap=t=>q.setInputFiles('[data-nap]',{name:'a.json',mimeType:'application/json',buffer:Buffer.from(t)});
  await nap('{"version":2}');await q.waitForSelector('.loi');await nap(luu);await q.waitForSelector('[data-day-book]');assert.match(await q.textContent('[data-muc]'),/Chấm bài thi học kì 1/);
}
{ // Có AI: câu đúng thì hiện, câu bịa ngày thì máy bỏ; không bấm thì không gửi gì.
  const p=await mo('{"cau":"Sách hạn 5/2, mà tối mai đã lên tàu. Trả sách chiều nay thì khỏi lo.","viec":[0]}');await p.click('[data-i="3"]');assert.equal(await p.evaluate(()=>window.goi.length),0);
  await p.click('.chan summary');await bam(p,'ai');await p.waitForSelector('.co');assert.match(await co(p),/Sách hạn 5\/2/);await p.evaluate(()=>scrollTo(0,0));await chup(p,'ai');
  const q=await mo('{"cau":"Thứ Bảy 20/2 thư viện đóng cửa, trả sách sớm nhé.","viec":[0]}');await q.click('[data-i="3"]');await q.click('.chan summary');await bam(q,'ai');await q.waitForSelector('.chan [role=status]');
  assert.equal(await co(q),'');assert.match(await q.textContent('.chan [role=status]'),/Không có gì đáng cắt ngang/);
}
assert.deepEqual(loi,[]);await b.close();console.log('đạt: sổ mẫu, sổ trống, tải lại, nạp bản sao, tầng AI, màn hình 390 px, không gọi mạng');
