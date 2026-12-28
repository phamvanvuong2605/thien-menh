// Một ngày trọn vẹn bằng nút thật: tối chuẩn bị, sáng bắt đầu, họp chen ngang, tối đối chiếu, mở lại lúc nửa đêm.
// Chạy: node tools/review-day.mjs [rộng] [cao] [cổng]. ANH=thư-mục để lưu ảnh. In số chạm của từng chặng.
import {launch,report,site} from './trinh-duyet.mjs';
const [,,w='1280',h='800',port]=process.argv,{ok,end}=report(),{url,close}=await site(port);
const b=await launch(),ctx=await b.newContext({viewport:{width:+w,height:+h},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',hasTouch:+w<500,deviceScaleFactor:+(process.env.NET??1)});
const p=await ctx.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
let taps=0;
const wait=ms=>p.waitForTimeout(ms),book='.day-book ';
const go=async t=>{await p.clock.setSystemTime(new Date(t+':00+07:00'));for(let i=0;i<2;i++){await p.clock.fastForward(11000);await wait(100);}};
const run=async n=>{for(let i=0;i<n;i++){await p.clock.fastForward(60000);await wait(5);}};
const shot=(n,o)=>process.env.ANH&&p.screenshot({path:process.env.ANH+'/ngay-'+w+'-'+n+'.png',...o});
const clear=async()=>{for(let i=0;i<4&&await p.locator('#dialog[open]').count();i++){await p.keyboard.press('Escape');await wait(120);}};
const text=async s=>(await p.locator(s).first().innerText({timeout:3000}).catch(()=>'')).replace(/\s*\n\s*/g,' | ');
const tap=async(s,keep=false)=>{const l=p.locator(s).first();await l.scrollIntoViewIfNeeded({timeout:4000});await l.click({timeout:4000});taps++;await wait(220);if(!keep)await clear();};
const add=async(f,t)=>{await p.fill(f,t);taps++;await p.press(f,'Enter');taps++;await wait(260);await clear();};
const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('thien-menh.save')));
const leg=(name)=>{console.log('   chặng “'+name+'”: '+taps+' chạm');taps=0;};
const reload=async()=>{await p.reload();await p.waitForSelector('#quick-title,#day-lines');await wait(300);await clear();};
const id=async title=>(await saved()).tasks.find(t=>t.title.startsWith(title)).id;

await p.clock.install({time:new Date('2026-12-28T20:10:00+07:00')});
await p.goto(url);await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');await wait(300);
await add('#quick-title','Dọn hòm thư 30p\nGọi cho bố 15p\nMai viết đề cương 2 tiếng\nMai họp nhóm 14h 60p\nMai gặp khách 14h30 45p\nĐọc sách 20p mỗi ngày');taps=0;

// Tối thứ hai: thấy trước va chạm, sửa ngay tại chỗ, chọn việc mở đầu, để phần dở sang mai, đúc kết.
await tap('[data-action=day-open]');
ok('tối mở sổ ra thấy ngày mai và hai việc trùng giờ',/Ngày mai, 29\/12.*2 việc cần xem lại/.test(await text('.day-tomorrow summary')),await text('.day-tomorrow summary'));
await shot('1-toi',{fullPage:true});
await tap('.day-tomorrow [data-action=day-edit][data-id="'+await id('Gặp khách')+'"]',true);
await p.fill('[data-form=day-edit] textarea','Gặp khách 16h ngày mai 45p');taps++;await tap('[data-form=day-edit] .primary',true);
ok('sửa đúng việc, hết va chạm',!/cần xem lại/.test(await text('.day-tomorrow summary')),await text('.day-tomorrow summary'));
await tap('[data-action=day-rest-tomorrow]');
await tap('.day-tomorrow [data-action=day-first-next][data-id="'+await id('Viết đề cương')+'"]');
ok('chọn việc mở đầu, việc hôm nay dời sang không chen lên trước',/Mở đầu bằng “Viết đề cương” lúc 08:00/.test(await text('.day-tomorrow')),await text('.day-tomorrow'));
await tap('[data-action=day-diary]',true);await p.fill('#day-note','Họp dày quá, mai giữ buổi sáng cho đề cương.');taps++;await shot('2-duc-ket');await tap('[data-form=diary] .primary');
ok('lời đúc kết ở lại trong buổi khép ngày',/giữ buổi sáng cho đề cương/.test(await text('.day-closing')),await text('.day-closing'));
await shot('3-toi-xong',{fullPage:true});
const evening=await saved();
ok('sáu việc còn đủ, không sinh thưởng',evening.tasks.length===6&&!Object.keys(evening.grants).some(k=>/:(all|2026)/.test(k)),Object.keys(evening.grants));
leg('tối chuẩn bị');

// Sáng thứ ba: tải lại, thấy ngay việc đã chọn, một chạm là bắt đầu.
await go('2026-12-29T07:50');await reload();
ok('sáng mở ra thấy đúng việc đã chọn',/Viết đề cương/.test(await text('.day-now h2')),await text('.day-now'));
await shot('4-sang');
await tap('[data-action=dayStart]');
ok('một chạm là đồng hồ chạy cho đúng việc',(await saved()).timer?.linked?.title==='Viết đề cương');
leg('sáng bắt đầu');

// Họp chen ngang hai tiếng giữa lúc đang làm.
await run(30);await clear();
await add('#quick-title','Đang họp gấp tới 10h20');
const meet=(await saved()).tasks.at(-1),slot=(await saved()).dongNgay.items[meet.id];
ok('câu chen ngang thành cuộc họp đang diễn ra',slot.at===500&&meet.minutes===120&&!meet.due,[slot.at,meet.minutes,meet.due]);
await shot('5-chen-ngang');await tap('.day-now [data-action=dayStart]');
ok('một chạm cất phần dở rồi vào họp',(await saved()).timer?.linked?.title==='Họp gấp'&&Object.values((await saved()).grants).some(g=>g.type==='focus'&&g.minutes===30));
for(let i=0;i<120;i++)await p.clock.fastForward(60000);
await wait(300);await clear();await tap('.day-now [data-action=dayDone].primary');
ok('họp xong, việc dở trở lại với số phút còn thiếu',/Viết đề cương/.test(await text('.day-now h2'))&&/Còn chừng 1 giờ 30 phút/.test(await text('.day-now')),await text('.day-now'));
await tap('.day-now [data-action=dayStart]');
leg('gián đoạn và quay lại');
for(let i=0;i<122;i++)await p.clock.fastForward(60000);
await wait(300);await clear();
ok('việc dài hơn hai giờ: đồng hồ dừng, nói rõ và làm tiếp được',/Làm tiếp/.test(await text('.day-now')),await text('.day-now'));await shot('5b-qua-hai-gio');
await tap('.day-now [data-action=dayStart]');
for(let i=0;i<5;i++)await p.clock.fastForward(60000);
await wait(300);await clear();
await tap('.day-now [data-action=dayDone].primary');taps=0;

// Tối thứ ba: thời gian thật đứng cạnh ước tính.
await go('2026-12-29T20:20');await reload();await tap('[data-action=day-open]');
const closing=await text('.day-closing');
ok('tối đối chiếu ước tính với giờ đã xác nhận',/Xong 2 việc, 4 giờ 3\d phút/.test(closing),closing);
ok('việc lệch nhiều được nêu bằng số thật',/“Viết đề cương” ước 2 giờ, làm thật 2 giờ 3\d phút/.test(closing)&&!/“Họp gấp” ước/.test(closing),closing);
await shot('6-toi-doi-chieu',{fullPage:true});leg('tối đối chiếu');

// Nửa đêm: không giục, không mất việc, không đẩy hạn.
await go('2026-12-30T00:30');await reload();
if(!await p.locator('.day-book').count())await p.locator('[data-action=day-open]').first().click();
await wait(300);const count=(await saved()).tasks.length;
ok('nửa đêm vẫn nói về ngày vừa qua, nhìn tới sáng nay',/Hôm qua/.test(await text('.day-closing'))&&/Sáng nay, 30\/12/.test(await text('.day-tomorrow summary')),await text('.day-closing'));
ok('đủ bảy việc',count===7,count);
await shot('7-nua-dem',{fullPage:true});
ok('không tràn ngang '+w+'×'+h,await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0);
await b.close();close();
process.exitCode=end(errs);
