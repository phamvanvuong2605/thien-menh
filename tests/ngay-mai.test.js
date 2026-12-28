// C-03: tối nhìn trước ngày mai và chọn việc mở đầu, sáng làm ngay từ gợi ý, tối đối chiếu với giờ thật.
// Tám ca đầu lấy từ bản vá trong phiếu C-03, chạy trên cùng bộ xếp lịch.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {dayReview,leftToday,nextDayPlan,nextStep,reliefs,planDay,plannedDay,shelves} from '../game/dong-ngay.js';
import {dayBook,dayUI,hudDay,tomorrowView} from '../ui/dong-ngay.js';

const at=(h,m=0,day=28)=>new Date(2026,11,day,h,m);
let serial=0;
const act=(s,action,d)=>apply(s,action,d,()=>'n'+(++serial)).state;
const born=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at(5));
const book=(text,d)=>act(born(),{type:'dayAdd',text},d);
const who=(s,title)=>s.tasks.find(t=>t.title.startsWith(title)).id;
const text=html=>html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');

const eve=new Date(2026,11,31,20);
for(const [name,line,pattern] of [
  ['qua năm','Mai họp 9h-10h',/Ngày mai, 1\/1/],
  ['trùng lịch','Mai họp 9h-10h\nMai gặp bạn 9h30-11h',/2 việc cần xem lại/],
  ['giáp giờ thì không báo','Mai họp 9h-10h\nMai gặp bạn 10h-11h',/<b>2<\/b><\/summary>/],
  ['lấn giờ nghỉ','Mai họp 12h-13h',/lấn giờ nghỉ/],
  ['khoảng trống','Mai họp 14h-19h',/Khoảng trống dài nhất 08:00 tới 12:00/],
  ['vượt hạn','Mai nộp bài lúc 15h 30p hạn 14h',/sau hạn 14:00/],
  ['không kéo việc hôm nay','Hôm nay họp 21h',/Chưa có việc nào/],
  ['chữ được thoát mã','Mai <img> 9h',/&lt;img&gt;/i]
])test('Nhìn trước ngày mai: '+name,()=>{
  const s=book(line,eve),copy=structuredClone(s),view=tomorrowView(s,eve,true);
  assert.match(view,pattern);assert.ok(dayBook(s,eve).includes(view));
  assert.deepEqual(s,copy,'chỉ nhìn, không ghi');
});

test('Tối chọn việc mở đầu, sáng mở ra thấy đúng việc ấy và bắt đầu bằng một chạm',()=>{
  let s=book('Mai dọn kho 1 tiếng\nMai viết đề cương 2 tiếng\nMai họp 10h 45p',at(21));
  assert.equal(nextStep(s,planDay(s,at(8,0,29))).id,who(s,'Dọn kho'));
  s=act(s,{type:'dayFirst',id:who(s,'Viết'),day:'2026-12-29'},at(21,5));
  assert.match(tomorrowView(s,at(21,5),true),/Mở đầu bằng “Viết đề cương” lúc 08:00/);
  assert.ok(decode(JSON.stringify(s)),'bản lưu giữ nguyên cấu trúc');
  const step=nextStep(s,planDay(s,at(8,0,29)));
  assert.deepEqual([step.id,step.kind,step.why],[who(s,'Viết'),'flow','Bạn chọn làm việc này trước.']);
  s=act(s,{type:'dayStart',id:step.id,client:'a'},at(8,1,29));
  assert.equal(s.timer.linked.id,step.id);
  // Chọn cho ngày mai không xáo trộn hôm nay, và chỉ nhận hôm nay hoặc ngày mai.
  assert.throws(()=>act(s,{type:'dayFirst',id:who(s,'Dọn'),day:'2027-01-05'},at(21,0,29)),/hôm nay hoặc ngày mai/);
  assert.throws(()=>act(s,{type:'dayFirst',id:who(s,'Họp'),day:'2026-12-29'},at(21)),/không nằm trong ngày mai/);
});
test('Chọn việc lặp lại làm mở đầu ngày mai vẫn giữ lịch lặp và ngày bắt đầu',()=>{
  let s=book('Đọc sách 30p mỗi ngày\nChạy bộ 30p mỗi ngày từ 29/12\nMai dọn kho',at(20));
  for(const title of ['Đọc','Chạy']){
    const before=structuredClone(s.tasks);
    s=act(s,{type:'dayFirst',id:who(s,title),day:'2026-12-29'},at(20,1));
    assert.deepEqual(s.tasks,before);
    assert.equal(nextDayPlan(s,at(20,1)).order[0].id,who(s,title));
  }
});
test('Để phần còn lại sang mai: đúng việc chưa tới lượt, không đụng hạn, hẹn và lịch lặp',()=>{
  let s=book('Dọn kho\nViết thư\nNộp thuế trước 21h30\nHọp 21h\nĐọc sách mỗi ngày',at(20));
  const ids=leftToday(s,planDay(s,at(20)));
  assert.deepEqual(ids.map(id=>s.tasks.find(t=>t.id===id).title),['Dọn kho','Viết thư']);
  assert.match(dayBook(s,at(20)),/Để 2 việc còn lại sang mai/);
  s=act(s,{type:'dayMove',moves:ids.map(id=>({id,to:'2026-12-29'}))},at(20));
  assert.deepEqual(ids.map(id=>plannedDay(s,s.tasks.find(t=>t.id===id),'2026-12-28')),['2026-12-29','2026-12-29']);
  assert.equal(s.tasks.length,5);
});
test('Đối chiếu tối: chỉ dùng số phút đã xác nhận, nói đúng việc lệch nhiều',()=>{
  let s=book('Soạn hợp đồng 30p\nGọi khách 30p\nMua sữa',at(8));
  const work=(title,from,minutes)=>{
    const id=who(s,title);
    s.grants['focus:'+id]={type:'focus',day:'2026-12-28',seconds:minutes*60,minutes,xp:0,stone:0,spirit:0,task:id};
    s=act(s,{type:'dayDone',id},from);
  };
  work('Soạn',at(10),65);work('Gọi',at(11),32);
  s=act(s,{type:'dayDone',id:who(s,'Mua')},at(12));
  const r=dayReview(s,'2026-12-28');
  assert.deepEqual([r.done,r.minutes,r.compared.map(x=>[x.estimate,x.real,x.off])],[3,97,[[30,65,true],[30,32,false]]]);
  const html=text(dayBook(s,at(20)));
  assert.match(html,/Xong 3 việc, 1 giờ 37 phút tập trung bạn đã xác nhận/);
  assert.match(html,/“Soạn hợp đồng” ước 30 phút, làm thật 1 giờ 5 phút/);
  assert.doesNotMatch(html,/“Gọi khách” ước/);
  const grants=JSON.stringify(s.grants);dayBook(s,at(20));tomorrowView(s,at(20));
  assert.equal(JSON.stringify(s.grants),grants,'xem lại không sinh thưởng');
});
test('Qua nửa đêm: không giục làm việc, vẫn nói về hôm qua và nhìn tới sáng nay',()=>{
  const s=book('Viết đề cương 2 tiếng\nMua sữa',at(0,30,29)),d=at(0,30,29),html=text(dayBook(s,d));
  assert.match(html,/Khuya rồi, việc để sáng/);assert.match(html,/Sáng nay, 29\/12/);
  assert.equal(planDay(s,d).blocks[0].start,480);
  // Có hạn trong đêm hoặc đang làm dở thì vẫn là việc của bây giờ.
  assert.equal(nextStep(book('Nộp bài trước 2h sáng',d),planDay(book('Nộp bài trước 2h sáng',d),d)).kind,'flow');
  const going=act(s,{type:'dayStart',id:who(s,'Viết'),client:'a'},d);
  assert.equal(nextStep(going,planDay(going,d)).kind,'running');
  assert.equal(planDay(s,at(4,0,29)).start,240);
});
test('Buổi sáng không có phần khép ngày; tối có, và dẫn từ trong thôn',()=>{
  const s=book('Mai họp 9h',at(8));
  assert.doesNotMatch(dayBook(s,at(8)),/data-day-closing/);
  assert.match(dayBook(s,at(8)),/day-tomorrow/);
  let t=book('Mua sữa\nMai họp 9h',at(8));
  t=act(t,{type:'dayDone',id:who(t,'Mua')},at(17,30));
  assert.match(hudDay(t,at(17,30)).now,/Chuẩn bị ngày mai/);
  assert.doesNotMatch(hudDay(t,at(12)).now,/Chuẩn bị ngày mai/);
});
test('Đổi giờ nghỉ và giờ khép ngày thì ngày mai xếp lại theo',()=>{
  let s=book('Mai viết đề cương 5 tiếng',at(20));
  s=act(s,{type:'dayRest',rest:[690,750]},at(20));s=act(s,{type:'dayClose',end:1080},at(20));
  const p=nextDayPlan(s,at(20));
  assert.deepEqual([p.rest,p.end],[[690,750],1080]);
  assert.ok(p.blocks.every(b=>b.end<=690||b.start>=750));
  assert.equal(shelves(s,at(20)).ahead.length,1);
  dayUI.shelves={};
});
test('Việc dài hơn hai giờ: một chạm ghi phần đã làm và đo tiếp, không mất phút, không ghi hộ',()=>{
  let s=book('Viết đề cương 2 tiếng',at(8));
  const id=who(s,'Viết'),tick=(from,n)=>{for(let i=1;i<=n;i++){const r=apply(s,{type:'tick',id:s.timer.id,client:'a'},new Date(from.getTime()+i*60000));s=r.state;}};
  s=act(s,{type:'dayStart',id,client:'a'},at(8));
  assert.throws(()=>act(s,{type:'dayStart',id,client:'a'},at(8,1)),/đang làm dở/);
  tick(at(8),121);
  assert.equal(s.timer.status,'review');
  assert.match(dayBook(s,at(10,1)),/data-action="dayStart"[^>]*>Làm tiếp/);
  s=act(s,{type:'dayStart',id,client:'a'},at(10,1));
  tick(at(10,1),25);
  s=act(s,{type:'dayDone',id,client:'a'},at(10,26));
  const r=dayReview(s,'2026-12-28');
  assert.deepEqual([r.done,r.minutes,r.compared[0].real],[1,145,145]);
});
test('Việc không vừa phần giờ còn lại: nói đúng số giờ, không nói đã hết ngày khi chưa hết',()=>{
  const big=book('Viết luận văn 20 tiếng',at(8)),morning=dayBook(big,at(8));
  assert.doesNotMatch(morning,/Đã quá|Khép ngày được rồi/);
  assert.match(text(morning),/Việc lớn hơn một ngày.*Cần 20 giờ, trước 22:00 chỉ còn 13 giờ trống.*Làm một phần/);
  // Làm một phần rồi dừng: phần đã làm được trừ.
  let s=act(big,{type:'dayStart',id:who(big,'Viết'),client:'a'},at(8));
  for(let i=1;i<=90;i++)s=apply(s,{type:'tick',id:s.timer.id,client:'a'},new Date(at(8).getTime()+i*60000)).state;
  s=act(s,{type:'dayStop',id:who(s,'Viết'),client:'a'},at(9,30));
  assert.equal(planDay(s,at(9,30)).order[0].need,20*60-90);
  const tired=text(dayBook(book('Tập gym 60p\nDọn nhà 1 tiếng',at(20)),at(21,30)));
  assert.match(tired,/“Dọn nhà” sang ngày mai, “Tập gym” sang ngày mai/); // nêu tên việc trước khi dời
  assert.match(tired,/Còn 30 phút tới giờ khép ngày.*Dời 2 việc/);
  assert.match(text(dayBook(book('Tập gym 60p',at(20)),at(22,5))),/Đã quá 22:00/);
});
test('Ca từ G-07: khoảng trống ngắn có lối bắt đầu, họp chen ngang một chạm, quá tải cứng có lối gỡ',()=>{
  const gap=book('Soạn đề án 90p\nHọp 11h 60p',at(10,40)),plan=planDay(gap,at(10,40));
  assert.equal(nextStep(gap,plan).kind,'wait');
  assert.match(text(dayBook(gap,at(10,40))),/Bắt đầu một phần “Soạn đề án”/);
  assert.doesNotMatch(text(dayBook(gap,at(10,50))),/Bắt đầu một phần/);
  let s=act(gap,{type:'dayStart',id:who(gap,'Soạn'),client:'a'},at(10,40));
  for(let i=1;i<=22;i++)s=apply(s,{type:'tick',id:s.timer.id,client:'a'},new Date(at(10,40).getTime()+i*60000)).state;
  assert.match(text(dayBook(s,at(11,2))),/Cất phần dở, vào hẹn/);
  s=act(s,{type:'dayStart',id:who(s,'Họp'),client:'a'},at(11,2));
  assert.equal(s.timer.linked.title,'Họp');
  assert.equal(planDay(s,at(11,2)).jobs.get(who(s,'Soạn')).need,70);
  const hard=book('Báo cáo 5 tiếng trước 22h\nHồ sơ 5 tiếng trước 22h\nTập đàn 2 tiếng mỗi ngày',at(9,50));
  assert.match(text(dayBook(hard,at(9,50))),/Bỏ qua “Tập đàn” hôm nay/);
});
test('Ngày quá tải: không khuyên dời đúng việc đang mời làm, không cất việc có hạn vào Để ngỏ',()=>{
  const s=book('Báo cáo quý 4 tiếng\nSlide 3 tiếng\nHọc tiếng Anh 2 tiếng\nDọn kho 3 tiếng\nTập gym 1 tiếng\nViết blog 3 tiếng',at(8)),plan=planDay(s,at(8));
  const move=reliefs(s,plan,at(8)).find(o=>o.type==='move');
  assert.equal(nextStep(s,plan).id,who(s,'Báo cáo'));
  assert.ok(!move.moves.some(m=>m.id===who(s,'Báo cáo')));assert.equal(move.left,0);
  // Chỉ dời việc đang mời mới gỡ được thì vẫn phải nói.
  const two=book('Viết sách 9 tiếng\nGặp khách 14h 240p\nTập đàn 2 tiếng mỗi ngày',at(8)),p2=planDay(two,at(8));
  assert.equal(p2.out.length,1);
  assert.deepEqual(reliefs(two,p2,at(8)).find(o=>o.type==='move').moves.map(m=>m.id),[who(two,'Viết sách')]);
  const essay=book('Viết luận văn 20 tiếng trước 5/1',at(8));
  assert.doesNotMatch(dayBook(essay,at(8)),/vào Để ngỏ|nhiều hơn quỹ giờ/);
  assert.match(text(dayBook(essay,at(8))),/mỗi ngày chừng 2 giờ 15 phút là kịp/); // chín ngày, kể cả hôm nay
  const rush=text(dayBook(book('Viết luận văn 20 tiếng trước ngày mai',at(8)),at(8)));
  assert.match(rush,/mỗi ngày vẫn cần chừng 10 giờ\. Nên lùi hạn/);assert.doesNotMatch(rush,/là kịp/);
});
