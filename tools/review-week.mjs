// Bảy ngày của một người đi làm: mỗi sáng ghi việc, giữa ngày có biến cố, tối khép ngày. Đếm số chạm.
// Chạy: node tools/review-week.mjs [rộng] [cao] [cổng]. ANH=thư-mục để lưu ảnh. Nhật ký in ra để người đọc đánh giá lời gợi ý;
// phần máy tự kết luận: đủ bảy ngày, không thiếu nút, không tràn ngang, không lỗi trên trang.
import {launch,report,site} from './trinh-duyet.mjs';
const [,,w='1366',h='768',port]=process.argv,{ok,end:finish}=report(),{url,close}=await site(port),missing=[];
{
 const b=await launch();const ctx=await b.newContext({viewport:{width:+w,height:+h},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',hasTouch:+w<500});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 let taps=0,day=0,clock='';const flat=t=>t.replace(/\s*\n\s*/g,' | ');
 const log=async(x='')=>console.log(clock.slice(5),x,'»',flat(await p.locator(BOOK?'.day-book .day-now':'.hud-tracker .day-now').innerText().catch(()=>'(trống)')));
 let BOOK=false;
 const go=async t=>{clock=t;await p.clock.setSystemTime(new Date(t+':00+07:00'));for(let i=0;i<2;i++){await p.clock.fastForward(11000);await p.waitForTimeout(90);}};
 const run=async n=>{for(let i=0;i<n;i++){await p.clock.fastForward(60000);await p.waitForTimeout(6);}};
 const shot=(n,o)=>process.env.ANH&&p.screenshot({path:process.env.ANH+'/tuan-'+w+'-'+n+'.png',...o});
 const clear=async()=>{for(let i=0;i<4;i++){if(await p.locator('#dialog[open]').count()){await p.keyboard.press('Escape');await p.waitForTimeout(150);}}};
 const add=async t=>{await clear();const f=BOOK?'#day-lines':'#quick-title';await p.fill(f,t);await p.waitForTimeout(80);const n=await p.locator('.day-cost').allInnerTexts();if(n.length)console.log('   báo trước:',n.join(' / '));await p.press(f,'Enter');taps++;await p.waitForTimeout(250);};
 const tap=async(s,o={timeout:4000})=>{await clear();const l=p.locator((BOOK?'.day-book ':'.hud-tracker ')+s).first();if(!await l.count()){missing.push(clock.slice(5)+' '+s);return;}await l.click(o);taps++;await p.waitForTimeout(250);await clear();};
 const book=async()=>{await clear();if(!BOOK){await p.locator('[data-action=day-open]').first().click();BOOK=true;taps++;await p.waitForTimeout(300);}};
 const home=async()=>{await clear();if(BOOK){await p.locator('[data-action=nav][data-target=home]').first().click().catch(()=>p.keyboard.press('Escape'));BOOK=false;await p.waitForTimeout(300);}};
 const line=async()=>console.log('   ',flat(await p.locator('.day-line').first().innerText().catch(()=>'-')).slice(0,900));
 const relief=async()=>console.log('   GỠ:',flat(await p.locator('.day-relief').innerText().catch(()=>'không')));
 const end=()=>{console.log('== ngày',++day,'số chạm',taps);taps=0;};
 await p.clock.install({time:new Date('2026-12-28T07:30:00+07:00')});
 await p.goto(url);await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');
 // Thứ hai
 clock='2026-12-28T07:30';await add('Họp giao ban 9h 45p\nSoạn hợp đồng 3 tiếng trước 16h\nGọi ngân hàng 15p sáng nay\nTập gym 18h mỗi T2, T4, T6 60p\nĐọc sách 30p mỗi tối\nNộp thuế trước 9h thứ 5\nĐón Bông 5h chiều');
 await log('ghi 7 dòng');await book();await shot('t2-sang');await line();
 await tap('[data-action=dayStart]');await run(12);await log('đang làm');await tap('[data-action=dayDone].primary');await log('xong');
 await go('2026-12-28T09:10');await log();await go('2026-12-28T09:50');await log('sau họp');await tap('.day-shelf button:has-text("Đã xong")');await log();
 await tap('[data-action=dayStart]');await run(40);await add('Sếp gọi gấp 20p');await tap('.day-row:has-text("Sếp gọi gấp") summary');await tap('.day-more[open] [data-action=dayStart]');await log('chuyển việc');await run(18);await tap('[data-action=dayDone].primary');await log('quay lại');await line();await shot('t2-trua');
 await go('2026-12-28T12:15');await log('trưa');await go('2026-12-28T13:05');await log();await tap('[data-action=dayStart]');await run(95);await log('95 phút');console.log('  toast',await p.locator('#toast').innerText());await tap('[data-action=dayDone].primary');await log('xong hợp đồng');await shot('t2-nghi');
 await tap('[data-action=day-rest]');await log('nghỉ');await run(6);await log('hết nghỉ');
 await go('2026-12-28T17:20');await log();await go('2026-12-28T22:10');await log('khuya');await line();await shot('t2-dem');await relief();end();
 // Thứ ba: quên ghi buổi sáng, quá tải
 await go('2026-12-29T08:20');await log();console.log('  còn sót',flat(await p.locator('.day-left').innerText().catch(()=>'-')));await shot('t3-sang');
 await add('Viết báo cáo quý 4 tiếng trước 17h\nHọp khách 10h-11h30\nSửa slide 2 tiếng\nPhỏng vấn ứng viên 14h 60p\nDọn hòm thư 45p\nHọc tiếng Anh 1 tiếng tối nay');await log();await line();await relief();await shot('t3-taithe');
 if(await p.locator('.day-relief [data-action=day-relief]').count())await tap('[data-action=day-relief]');await log('sau gỡ');await line();
 await go('2026-12-29T13:10');await log('mở lại sau nửa ngày');await line();await relief();await shot('t3-chieu');end();
 // Thứ tư: không mở. Thứ năm mở lại
 await go('2026-12-31T08:00');day++;await log('thứ năm, bỏ một ngày');console.log('  còn sót',flat(await p.locator('.day-left').innerText().catch(()=>'-')));await shot('t5-sang');
 await tap('.day-left [data-action=day-move-all]');await log();await line();await relief();end();
 // Thứ sáu nghỉ lễ
 await go('2027-01-01T09:30');await log('tết dương');await add('Đi chơi với con cả ngày\nGọi ông bà 20h');await line();end();
 await go('2027-01-02T10:00');await log('thứ bảy');await add('Dọn nhà 2 tiếng\nĐi siêu thị chiều nay 1 tiếng\nXem phim tối 2 tiếng');await line();
 await go('2027-01-02T23:15');await log('đêm');await relief();end();
 await go('2027-01-03T16:00');await log('chủ nhật');await add('Gửi hồ sơ thứ hai trước 9h\nGửi hợp đồng trước 9h thứ hai\nMai họp giao ban 9h 45p\nTuần sau khám răng\nThứ 3 nộp báo cáo trước 17h');
 for(const s of await p.locator('.day-shelf summary').all())if(!await s.evaluate(e=>e.parentElement.open))await s.click();
 console.log(flat(await p.locator('.day-book').innerText()));await shot('cn',{fullPage:true});end();
 await home();await p.waitForTimeout(300);await shot('nha');
 const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 ok('đi hết bảy ngày '+w+'×'+h,day===7,day);
 ok('nút cần bấm đều có',!missing.length,missing);
 ok('không tràn ngang',over<=0,over);
 await b.close();close();
 process.exitCode=finish(errs);
}
