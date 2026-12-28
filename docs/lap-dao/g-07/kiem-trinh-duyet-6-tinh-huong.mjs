#!/usr/bin/env node
// Xác minh trực tiếp bằng Chromium thật cho 4 điểm gãy đại diện (TH-1, TH-3b, TH-5a, TH-6) trên nền 600efca.
// Chạy lại: node docs/lap-dao/g-07/kiem-trinh-duyet-6-tinh-huong.mjs
import {apply,fresh} from '../../../game/engine.js';
import {avatars} from '../../../game/content.js';
import {launch,site} from '../../../tools/trinh-duyet.mjs';

const {url,close}=await site();
const browser=await launch();
const results={baseline_sha:'600efca04b87fa0a54a056e530694b57f4dd1617',browser_checks:{},errors:[]};

function buildState(atIso,lines){
  let seq=0;
  const id=()=>'br-'+(++seq), d=new Date(atIso);
  let s=apply(fresh(),{type:'create',name:'Thử Trình Duyệt',avatar:avatars[0]},d,id).state;
  if(lines.length)s=apply(s,{type:'dayAdd',text:lines.join('\n')},d,id).state;
  return s;
}

async function runCase(key,atIso,state,size={width:1366,height:768},afterOpen=null){
  const context=await browser.newContext({viewport:size,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'});
  const page=await context.newPage();
  page.setDefaultTimeout(15000);
  const pageErrors=[];
  page.on('pageerror',e=>pageErrors.push(e.message));
  await page.clock.install({time:new Date(atIso)});
  await page.goto(url);
  await page.waitForSelector('[data-form=create]');
  await page.evaluate(raw=>{localStorage.setItem('thien-menh.save',raw);},JSON.stringify(state));
  await page.reload();
  await page.waitForSelector('main > *');
  // Mở Dòng ngày (nếu chưa ở đó)
  const dayOpen=page.locator('[data-action="day-open"]').first();
  if(await dayOpen.count())await dayOpen.click();
  await page.waitForSelector('[data-day-book]');
  const snap=await page.evaluate(()=>{
    const book=document.querySelector('[data-day-book]');
    const now=book.querySelector('.day-now');
    const relief=book.querySelector('.day-relief');
    const shelves=[...book.querySelectorAll('.day-shelf')].map(el=>({
      name:el.dataset.shelf,open:el.open,summary:el.querySelector('summary')?.textContent?.trim()
    }));
    const nowButtons=[...(now?.querySelectorAll('button')??[])].map(b=>b.textContent.trim());
    const reliefButtons=[...(relief?.querySelectorAll('button')??[])].map(b=>b.textContent.trim());
    return {
      overflowX:document.documentElement.scrollWidth>window.innerWidth,
      nowText:now?.textContent?.replace(/\s+/g,' ').trim()??'',
      nowButtons,
      reliefText:relief?.textContent?.replace(/\s+/g,' ').trim()??'',
      reliefButtons,
      shelves
    };
  });
  let interaction=null;
  if(afterOpen)interaction=await afterOpen(page);
  results.browser_checks[key]={viewport:`${size.width}x${size.height}`,at:atIso,pageErrors,snap,interaction};
  results.errors.push(...pageErrors);
  await context.close();
}

try{
  // TH-1: 21:00 chuẩn bị ngày mai (đã ghi 6 việc ngày mai có trùng giờ 9h-10h30 & 10h-11h)
  const s1=buildState('2026-12-28T21:00:00+07:00',[
    'Mai họp giao ban 9h-10h30',
    'Mai nộp báo cáo quý 2h trước 16h !',
    'Mai thiết kế kiến trúc mới 3h',
    'Mai gọi điện khách hàng 10h-11h',
    'Mai tổng hợp số liệu 3h',
    'Mai dọn hộp thư 1h'
  ]);
  await runCase('TH-1_desktop','2026-12-28T21:00:00+07:00',s1,{width:1366,height:768});

  // TH-3b: 10:40 trống 20p, không có việc <=20p
  const s3b=buildState('2026-12-29T10:40:00+07:00',[
    'Hôm nay họp khách hàng 11h-12h',
    'Hôm nay viết đề xuất dự án 90p !',
    'Hôm nay trả lời email đối tác'
  ]);
  await runCase('TH-3b_desktop','2026-12-29T10:40:00+07:00',s3b,{width:1366,height:768});

  // TH-5a: Quá tải 16h trên mobile 390x844 + bấm thật nút gỡ 1 chạm và tải lại
  const s5a=buildState('2026-12-29T08:30:00+07:00',[
    'Hôm nay họp chiến lược 9h-11h',
    'Hôm nay nộp hồ sơ thầu 3h trước 17h !',
    'Mỗi ngày luyện tiếng Anh 1h',
    'Mỗi ngày tập thể dục 1h',
    'Hôm nay viết tài liệu kỹ thuật 2h !',
    'Hôm nay rà soát mã nguồn 2h',
    'Hôm nay chuẩn bị bài trình bày 2h',
    'Hôm nay dọn dữ liệu cũ 90p',
    'Hôm nay phản hồi đối tác 90p'
  ]);
  await runCase('TH-5a_mobile','2026-12-29T08:30:00+07:00',s5a,{width:390,height:844},async page=>{
    const btn=page.locator('[data-action="day-relief"]').first();
    const label=await btn.textContent();
    await btn.click();
    await page.waitForSelector('.day-undo');
    const undoText=await page.locator('.day-undo').textContent();
    await page.reload();
    await page.waitForSelector('main > *');
    const openAgain=page.locator('[data-action="day-open"]').first();
    if(await openAgain.count())await openAgain.click();
    await page.waitForSelector('[data-day-book]');
    const reliefAfterReload=await page.locator('.day-relief').count();
    return {clicked:label?.trim(),undoText:undoText?.trim(),reliefCountAfterReload:reliefAfterReload};
  });

  // TH-6: 22:05 sau giờ khép ngày nhưng còn 1 cuộc họp buổi chiều chưa bấm xác nhận
  const s6=buildState('2026-12-29T08:30:00+07:00',[
    'Hôm nay họp kiểm tra 15h-16h',
    'Hôm nay gửi biên bản họp 30p trước 21h30',
    'Hôm nay dọn thư mục dự án 45p',
    'Mỗi ngày ghi chép bài học 20p'
  ]);
  await runCase('TH-6_post_close_desktop','2026-12-29T22:05:00+07:00',s6,{width:1366,height:768});
}finally{
  await browser.close();
  await close();
}

console.log(JSON.stringify(results,null,2));
