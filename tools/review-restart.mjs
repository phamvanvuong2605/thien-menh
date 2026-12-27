// Đóng hẳn trình duyệt giữa phiên tập trung rồi mở lại cùng hồ sơ: phiên còn, làm tiếp được, xác nhận đúng một lần.
// Chạy: node tools/review-restart.mjs [cổng]. Chỉ dùng hồ sơ tạm và dữ liệu giả. Bài này chạy theo giờ thật.
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
import {findBrowser,report,site,until} from './trinh-duyet.mjs';

const {url,close}=await site(process.argv[2]),{ok,broken,end}=report(),errors=[];
const profile=await mkdtemp(join(tmpdir(),'thien-menh-mo-lai-'));
// Chọn múi giờ để lúc nào chạy cũng là khoảng chín giờ sáng, giữ nguyên sau khi mở lại trình duyệt.
const offset=(9-new Date().getUTCHours()+36)%24-12;
const timezoneId=offset?'Etc/GMT'+(offset>0?'-':'+')+Math.abs(offset):'UTC';
const open=()=>chromium.launchPersistentContext(profile,{executablePath:findBrowser(),timezoneId,headless:true,viewport:{width:1366,height:768}});
const tab=async context=>{
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url,{waitUntil:'domcontentloaded'});
  return page;
};
const state=page=>page.evaluate(()=>JSON.parse(localStorage['thien-menh.save']));
const act=(page,name)=>page.locator('[data-action="'+name+'"]').first().evaluate(el=>el.click());
const status=(page,want)=>until(async()=>(await state(page)).timer?.status,v=>v===want);
const book=async page=>{
  await page.waitForSelector('#quick-title',{state:'attached'});
  await page.locator('#quick-title').evaluate(el=>{const box=el.closest('details');if(box)box.open=true;});
};
let context;
try{
  context=await open();
  const a=await tab(context);
  await a.locator('[data-form=create] [name=name]').fill('Mây');
  await a.locator('[data-form=create] button.primary').click();
  await book(a);
  await a.locator('#quick-title').fill('Đọc sách 20 phút');
  await a.locator('#quick-title').press('Enter');
  await until(async()=>(await state(a)).tasks.length,v=>v===1);
  for(const [width,height] of [[320,720],[390,844],[1366,768]]){
    await a.setViewportSize({width,height});
    const wide=await until(()=>a.evaluate(()=>document.documentElement.scrollWidth),v=>v<=width);
    ok('không tràn ngang '+width+'×'+height,wide<=width,wide);
  }
  await act(a,'dayStart');
  ok('bắt đầu',await status(a,'running')==='running');
  await a.waitForTimeout(1400);
  await act(a,'focusPause');
  ok('tạm dừng',await status(a,'paused')==='paused');
  await act(a,'focusResume');
  ok('làm tiếp',await status(a,'running')==='running');
  await a.waitForTimeout(1400);
  await a.reload({waitUntil:'domcontentloaded'});
  await book(a);
  const timer=(await state(a)).timer;
  await context.close();
  context=await open();
  const p=await tab(context);
  await book(p);
  const kept=(await state(p)).timer;
  ok('mở lại trình duyệt: phiên còn nguyên',kept?.id===timer.id);
  if(kept.status==='running'){
    ok('mở lại: nói phiên đang ở tab khác',/tab khác/.test(await until(()=>p.locator('[data-day-now]').first().innerText(),v=>/tab khác/.test(v))));
    // Phiên còn mới dưới 75 giây: nhận đồng hồ một chạm, không phải xác nhận lại.
    await act(p,'focusTake');
    await until(async()=>(await state(p)).timer.owner,v=>v!==kept.owner);
    ok('nhận đồng hồ một chạm, không có phút nghi ngờ',(await state(p)).timer.uncertain===0);
    await p.keyboard.press('Escape');
    await p.locator('.hud-dock [data-target=focus]').click();
  }else{
    await p.locator('.hud-dock [data-target=focus]').click();
    await act(p,'focusResume');
  }
  ok('phiên chạy tiếp',await status(p,'running')==='running');
  await p.waitForTimeout(1500);
  await p.waitForSelector('[data-action=focusEnd]',{state:'attached'});
  await act(p,'focusEnd');
  await p.locator('[data-form=focus-confirm] button').first().click();
  await until(async()=>(await state(p)).timer,v=>v===null);
  const focus=Object.values((await state(p)).grants).filter(g=>g.type==='focus');
  ok('chỉ ghi nhận một lần',focus.length===1,focus);
}catch(error){broken('đóng mở trình duyệt',error);}
await context?.close();
close();
await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:200});
process.exitCode=end(errors);
