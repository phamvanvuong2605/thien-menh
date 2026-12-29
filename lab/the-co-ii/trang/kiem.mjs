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
  const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:anh?2:1,reducedMotion:'reduce',timezoneId:'Asia/Ho_Chi_Minh'}),p=await c.newPage();p.setDefaultTimeout(4000);
  p.on('pageerror',e=>loi.push(e.message));p.on('console',m=>m.type()==='error'&&loi.push(m.text()));p.on('request',r=>/^(file|data):/.test(r.url())||loi.push('gọi mạng '+r.url()));
  if(dap)await p.addInitScript(d=>{window.goi=[];window.claude={use:async()=>async x=>{window.goi.push(x);return {text:d};}};},dap);
  await p.goto('file://'+tep);return p;
};
const chup=(p,ten)=>anh&&p.screenshot({path:anh+'/'+ten+'.png'}),co=async p=>(await p.locator('.co p').allTextContents()).join('|'),bam=(p,t)=>p.click('[data-trang='+t+']');
const ngang=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'tràn ngang');
{ // Câu về đà: mở ô ngay dưới câu, ghi hỏng thì còn sửa được, đổi hạn được thật, tải lại không mất câu chưa trả lời.
  const p=await mo();await chup(p,'mo');await ngang(p);await p.click('[data-i="0"]');
  assert.match(await co(p),/Nộp hồ sơ xin việc.*Muốn kịp, mỗi tuần chừng 12 chỗ/);await ngang(p);await chup(p,'da');
  await p.reload();assert.match(await co(p),/Nộp hồ sơ xin việc/);
  await p.click('.co button >> nth=1');await p.fill('.co [name=due]','2027-01-01');await p.click('.co form button');assert.equal(await p.locator('.loi').count(),1);
  await p.fill('.co [name=due]','2027-02-28');await p.click('.co form button');
  assert.equal(await p.locator('.loi').count(),0);assert.equal(await co(p),'');await ngang(p);assert.match(await p.textContent('[data-muc]'),/hạn 28\/2/);await chup(p,'muc');
  const q=await mo();await q.click('[data-i="0"]');const da=Number(/(\d+) trên 40/.exec(await q.textContent('[data-muc]'))[1]);await q.click('.co button >> nth=0');await chup(q,'ghi');await q.fill('.co [name=n]','20');await q.click('.co form button');
  assert.equal(await co(q),'');assert.match(await q.textContent('[data-muc]'),new RegExp((da+20)+' trên 40'));
}
{ // Việc sót lại sát hạn: hàng sẵn có tự nói cái hạn, đứng đầu; làm rồi thì hết. Không có câu riêng.
  const p=await mo();await p.click('[data-i="1"]');assert.equal(await co(p),'');const dau=()=>p.locator('.day-left .day-shelf-row').first().textContent();
  assert.match(await dau(),/Tờ khai thuế.*Mai là hạn · Định làm thứ 2/);await p.locator('.day-left').scrollIntoViewIfNeeded();await chup(p,'lo');await ngang(p);
  await p.locator('.day-left .day-shelf-row').first().getByRole('button',{name:'Hôm nay'}).click();assert.equal(await p.locator('.han').count(),0);
  await bam(p,'mai');assert.match(await dau(),/Hôm nay là hạn · Định làm thứ 3/);await p.locator('.day-left .day-shelf-row').first().getByRole('button',{name:/xong/i}).last().click();assert.equal(await p.locator('.han').count(),0);assert.equal(await p.locator('.loi').count(),0);
}
{ // Sổ trống của người chơi: ghi, sửa, đi qua ngày; mục tiêu gõ bằng một câu.
  const p=await mo();await bam(p,'trong');const m=new Date(Date.now()+3*864e5),h=m.getDate()+'/'+(m.getMonth()+1);
  await p.fill('[data-day-line]','Trả sách thư viện hạn '+h+'\nMua sữa\nGọi cho mẹ');await p.keyboard.press('Enter');await chup(p,'trong');assert.equal(await p.locator('.day-row').count()>=3,true);
  const hang=p.locator('.day-row').filter({hasText:'Gọi cho mẹ'}).first();await hang.locator('summary').click();await hang.locator('[data-action=day-edit]').click();await p.waitForSelector('.sua textarea');await ngang(p);
  await p.reload();assert.match(await p.textContent('[data-day-book]'),/Gọi cho mẹ/,'đang sửa mà tải lại thì việc còn nguyên');
  await hang.locator('summary').click();await hang.locator('[data-action=day-edit]').click();await p.fill('.sua textarea','Gọi cho mẹ và cậu');await p.click('.sua button.primary');assert.match(await p.textContent('[data-day-book]'),/Gọi cho mẹ và cậu/);
  const noi=[];for(let i=0;i<4;i++){await bam(p,'mai');assert.equal(await co(p),'');noi.push((await p.locator('.han').allTextContents()).join());}
  assert.deepEqual(noi,['','Mai là hạn','Hôm nay là hạn','']);
  await p.click('[data-muc] summary');await p.fill('[data-them] input','Đọc sách');await p.click('[data-them] button');assert.match(await p.textContent('.loi'),/bao nhiêu và hạn/);
  const g=new Date(Date.now()+20*864e5);await p.fill('[data-them] input','Đọc 300 trang trước '+g.getDate()+'/'+(g.getMonth()+1));await p.click('[data-them] button');assert.match(await p.textContent('[data-muc]'),/Đọc 300 trang 0 trên 300 trang/);await ngang(p);
  await bam(p,'lai');await bam(p,'trong');assert.equal(await p.locator('.day-row').count(),0);
}
{ // Bản sao bản lưu: tệp thật thì mở được, tệp hỏng thì báo và không mất gì.
  const p=await mo();await p.click('[data-i="0"]');const luu=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['the-co-ii-thu']).s));
  const q=await mo(),nap=t=>q.setInputFiles('[data-nap]',{name:'a.json',mimeType:'application/json',buffer:Buffer.from(t)});
  await nap('{"version":2}');await q.waitForSelector('.loi');await nap(luu);await q.waitForSelector('[data-day-book]');assert.match(await q.textContent('[data-muc]'),/Nộp hồ sơ xin việc/);
}
{ // Có AI: câu đúng thì hiện, câu bịa ngày thì máy bỏ; không bấm thì không gửi gì.
  const p=await mo('{"cau":"Sách hạn 5/2, mà tối mai đã lên tàu. Trả sách chiều nay thì khỏi lo.","viec":[0]}');await p.click('[data-i="3"]');assert.equal(await p.evaluate(()=>window.goi.length),0);
  await bam(p,'ai');await p.waitForSelector('.co');assert.match(await co(p),/Sách hạn 5\/2/);await p.evaluate(()=>scrollTo(0,0));await chup(p,'ai');
  const q=await mo('{"cau":"Thứ Bảy 20/2 thư viện đóng cửa, trả sách sớm nhé.","viec":[0]}');await q.click('[data-i="3"]');await bam(q,'ai');await q.waitForSelector('.tin');
  assert.equal(await co(q),'');assert.match(await q.textContent('.tin'),/Không có gì đáng cắt ngang/);
}
{ // Đã cho đọc sổ mẫu không có nghĩa là cho đọc sổ thật; câu trả lời về muộn không rơi sang sổ khác.
  const p=await mo('{"cau":"Sách hạn 5/2, mà tối mai đã lên tàu. Trả sách chiều nay thì khỏi lo.","viec":[0]}');await p.click('[data-i="3"]');await bam(p,'ai');await p.waitForSelector('.co');
  await bam(p,'lai');await bam(p,'trong');await p.fill('[data-day-line]','Khám răng\nMua sữa\nĐi chợ');await p.keyboard.press('Enter');await bam(p,'mai');await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>window.goi.length),1);
  const q=await mo();await q.addInitScript(()=>{window.claude={use:async()=>()=>new Promise(r=>setTimeout(()=>r({text:'{"cau":"Sách hạn 5/2, trả sách chiều nay thì khỏi lo.","viec":[0]}'}),400))};});await q.reload();
  await q.click('[data-i="3"]');await bam(q,'ai');await bam(q,'lai');await bam(q,'trong');await q.waitForTimeout(700);assert.equal(await co(q),'');
}
assert.deepEqual(loi,[]);await b.close();console.log('đạt: sổ mẫu, sổ trống, tải lại, nạp bản sao, tầng AI, màn hình 390 px, không gọi mạng');
