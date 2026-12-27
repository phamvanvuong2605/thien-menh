import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {apply,fresh} from '../game/engine.js';
import {decode,read,write} from '../game/storage.js';
import {planDay,shelves} from '../game/dong-ngay.js';
import {SPARK_MINUTES,canNgamDenNow,frictionOf,isSparkTimer,nudgesOf,returnContext,rhythmMirror,sparkOf,sparkReady} from '../game/nhan-tam.js';
import {dayBook,hudDay,nowMarkup,reentryMarkup,rhythmMarkup,sparkForm} from '../ui/dong-ngay.js';
import {lampStrip} from '../ui/tu-hanh.js';
import {focus as focusView} from '../ui/cultivation.js';
import {tasks as journeyView} from '../ui/journey.js';

const at=(h,m=0,day=28)=>new Date(2026,11,day,h,m);
const serial=()=>{let i=0;return ()=>'nt-'+(++i);};
const born=(d=at(8))=>apply(fresh(),{type:'create',name:'Minh',avatar:'Thanh Vân'},d,serial()).state;
const send=(s,action,d,id=serial())=>apply(s,{client:'tab-a',...action},d,id);
const mem=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};};

test('Khởi thế 2 phút: bắt đầu, chạm mốc 2:00 hiện ngã rẽ đà lên, nối tiếp sang liên tục giữ nguyên 120 giây',()=>{
  const id=serial();
  let s=born(at(9,0));
  const added=send(s,{type:'dayAdd',text:'Viết báo cáo quý 1h'},at(9,0),id);
  s=added.state;
  const taskId=added.ids[0];
  // Việc >= 45 phút tự gợi ý Khởi thế 2 phút.
  const f=frictionOf(s,s.tasks[0],at(9,0));
  assert.equal(f.heavy,true);
  assert.equal(f.recommendSpark,true);
  assert.match(dayBook(s,at(9,0)),/Khởi thế 2 phút/);

  // Bắt đầu Khởi thế kèm bước mở đầu.
  const started=send(s,{type:'daySpark',id:taskId,spark:'Mở tài liệu và viết 3 tiêu đề'},at(9,0),id);
  s=started.state;
  assert.equal(sparkOf(s,taskId),'Mở tài liệu và viết 3 tiêu đề');
  assert.equal(isSparkTimer(s.timer),true);
  assert.equal(s.timer.mode,'pomodoro');
  assert.equal(s.timer.duration,SPARK_MINUTES);
  assert.equal(sparkReady(s.timer),false);
  assert.equal(s.focusPlan,undefined,'Khởi thế không ghi đè thói quen Bế quan của người chơi');

  // Chạy đúng 2 phút (tick mỗi 30 giây để không rơi vào MAX_GAP_MS).
  for(const sec of [30,60,90,120]){
    s=send(s,{type:'tick',id:s.timer.id},new Date(at(9,0).getTime()+sec*1000),id).state;
  }
  assert.equal(s.timer.status,'review');
  assert.equal(s.timer.elapsed,120000);
  assert.equal(s.timer.uncertain,0);
  assert.equal(sparkReady(s.timer),true);
  assert.match(nowMarkup(s,planDay(s,at(9,2)),at(9,2)),/Đã qua 2 phút khởi thế[\s\S]*Làm tiếp[\s\S]*Dừng ở đây/);
  assert.match(focusView(s,{},{client:'tab-a'}),/Đà đã lên · Làm tiếp[\s\S]*Xong việc/);

  // Chọn "Làm tiếp" -> nâng cấp phiên sang continuous giữ trọn 120 giây, không mất phút, không tách 2 grant.
  const cont=send(s,{type:'dayContinue',id:taskId},at(9,2),id);
  s=cont.state;
  assert.equal(s.timer.mode,'continuous');
  assert.equal(s.timer.duration,120);
  assert.equal(s.timer.status,'running');
  assert.equal(s.timer.elapsed,120000);
  assert.equal(isSparkTimer(s.timer),false);

  // Chạy thêm 3 phút rồi bấm Xong việc -> chỉ một grant focus 5 phút và một grant hoàn thành việc.
  for(const min of [3,4,5]){
    s=send(s,{type:'tick',id:s.timer.id},at(9,min),id).state;
  }
  const done=send(s,{type:'dayDone',id:taskId},at(9,5),id);
  s=done.state;
  assert.equal(s.timer,null);
  const focusGrants=Object.values(s.grants).filter(g=>g.type==='focus');
  assert.equal(focusGrants.length,1);
  assert.equal(focusGrants[0].minutes,5);
  assert.ok(s.grants[taskId+':all']);

  // Bản lưu hợp lệ qua decode/write/read.
  const store=mem();
  write(store,s);
  assert.deepEqual(read(store),s);
});

test('Khởi thế 2 phút: dừng ở đây ghi đúng 2 phút tập trung; hoàn thành sớm dưới 1 phút không ghép chuỗi 0 phút ồn ào',()=>{
  const id=serial();
  let s=born(at(9,0));
  const {state:s1,ids:[a,b]}=send(s,{type:'dayAdd',text:'Dọn bàn 30p\nGửi thư 20p'},at(9,0),id);
  s=send(s1,{type:'daySpark',id:a},at(9,0),id).state;
  for(const sec of [30,60,90,120])s=send(s,{type:'tick',id:s.timer.id},new Date(at(9,0).getTime()+sec*1000),id).state;
  const stopped=send(s,{type:'dayStop',id:a},at(9,2),id);
  s=stopped.state;
  assert.equal(s.timer,null);
  assert.equal(Object.values(s.grants).filter(g=>g.type==='focus')[0].minutes,2);
  assert.equal(s.grants[a+':all'],undefined);

  // Hoàn thành việc B sau 10 giây chạy đồng hồ -> thông báo gọn, không in "Đã ghi phiên Bế quan · 0 phút".
  s=send(s,{type:'dayStart',id:b},at(9,5),id).state;
  const done=send(s,{type:'dayDone',id:b},new Date(at(9,5).getTime()+10000),id);
  assert.doesNotMatch(done.message,/Đã ghi phiên Bế quan · 0 phút/);
  assert.match(done.message,/Hoàn thành Gửi thư/);
});

test('Nhận diện ma sát thuần sự kiện: đếm số lần tự dời, không tăng khi hoàn tác, không phán xét',()=>{
  const id=serial();
  let s=born(at(9,0));
  const {state:s1,ids:[a,b]}=send(s,{type:'dayAdd',text:'Ôn tiếng Anh 20p\nMua sữa 15p'},at(9,0),id);
  s=s1;
  assert.equal(nudgesOf(s,a),0);
  // Dời xuống sau 2 lần -> nudges = 2 -> stuck = true.
  s=send(s,{type:'dayLater',id:a},at(9,1),id).state;
  s=send(s,{type:'dayLater',id:a},at(9,2),id).state;
  assert.equal(nudgesOf(s,a),2);
  const f=frictionOf(s,s.tasks.find(t=>t.id===a),at(9,3));
  assert.equal(f.stuck,true);
  assert.equal(f.recommendSpark,true);
  assert.match(f.note,/Đã dời 2 lần/);
  assert.doesNotMatch(f.note,/trì hoãn|lười/i);

  // Hoàn tác dayMove (undo:true) không tăng nudges.
  const moved=send(s,{type:'dayMove',moves:[{id:b,to:'2026-12-29'}]},at(9,4),id).state;
  assert.equal(nudgesOf(moved,b),1);
  const undone=send(moved,{type:'dayMove',undo:true,moves:[{id:b,to:'2026-12-28'}]},at(9,5),id).state;
  assert.equal(nudgesOf(undone,b),1);
});

test('Hồi đầu khi trở lại sau nhiều ngày vắng hoặc tồn đọng: chọn 1 việc nhẹ nhất, cất phần còn lại, hoàn tác và quyền bỏ qua',()=>{
  const id=serial();
  let s=born(at(9,0,20));
  // Ngày 20: làm xong 1 việc để có ngọn đèn gần nhất, đồng thời để sót 3 việc.
  const added=send(s,{type:'dayAdd',text:'Gửi hóa đơn 15p\nViết báo cáo 60p\nDọn tủ 25p\nTrả lời thư 10p'},at(9,0,20),id);
  s=send(added.state,{type:'dayDone',id:added.ids[0]},at(9,20,20),id).state;

  // Ngày 24 (vắng 4 ngày, còn 3 việc sót): Hồi đầu xuất hiện, gợi ý việc nhẹ nhất ("Trả lời thư" 10p).
  const ctx=returnContext(s,at(9,0,24));
  assert.equal(ctx.show,true);
  assert.equal(ctx.returning,true);
  assert.equal(ctx.absentDays,4);
  assert.equal(ctx.loose.length,3);
  assert.equal(ctx.lightest.title,'Trả lời thư');
  assert.match(reentryMarkup(s,at(9,0,24)),/Trở lại sau 4 ngày[\s\S]*Trả lời thư/);

  // Một chạm giữ việc nhẹ nhất, cất 2 việc kia vào Để ngỏ.
  const freshRes=send(s,{type:'dayFreshStart',keep:ctx.lightest.id},at(9,0,24),id);
  const after=freshRes.state;
  assert.equal(returnContext(after,at(9,0,24)).show,false);
  assert.equal(shelves(after,at(9,0,24)).left.length,0);
  assert.equal(shelves(after,at(9,0,24)).open.length,2);
  assert.equal(planDay(after,at(9,0,24)).blocks[0].id,ctx.lightest.id);
  assert.equal(freshRes.moved.length,3);

  // Hoàn tác trả nguyên 3 việc về ngày 20.
  const back=send(after,{type:'dayMove',undo:true,moves:freshRes.moved},at(9,1,24),id).state;
  assert.equal(shelves(back,at(9,0,24)).left.length,3);

  // Quyền im lặng / tự chọn: dismiss ẩn thẻ cho hết hôm nay.
  const dismissed=send(s,{type:'dayDismissReturn'},at(9,0,24),id).state;
  assert.equal(returnContext(dismissed,at(9,0,24)).show,false);
  assert.equal(returnContext(dismissed,at(9,0,25)).show,true);
});

test('Thấu kính Nhịp ngày phản chiếu trung thực giờ M1.5, tôn trọng noHours và hours-forget',()=>{
  const id=serial();
  let s=born(at(8,0,20));
  const hours=[8,9,10,15,20];
  for(let i=0;i<hours.length;i++){
    const a=send(s,{type:'dayAdd',text:'Việc '+i},at(hours[i],0,20+i),id);
    s=send(a.state,{type:'dayDone',id:a.ids[0]},at(hours[i],10,20+i),id).state;
  }
  const m=rhythmMirror(s);
  assert.ok(m);
  assert.equal(m.total,5);
  assert.equal(m.peak.id,'morning');
  assert.equal(m.peak.count,3);
  assert.match(rhythmMarkup(s),/Nhịp ngày của bạn[\s\S]*Sáng[\s\S]*3/);
  assert.match(journeyView(s,'journal',at(20,0,25)),/Nhịp ngày của bạn/);

  // Tạm dừng ghi giờ -> ẩn thấu kính.
  const paused=send(s,{type:'hours-toggle'},at(21,0,25),id).state;
  assert.equal(rhythmMirror(paused),null);

  // Xóa giờ đã ghi -> ẩn thấu kính.
  const wiped=send(s,{type:'hours-forget'},at(21,0,25),id).state;
  assert.equal(rhythmMirror(wiped),null);
});

test('Dải Ngọn đèn luôn hiện Truyện/Ngắm đèn và bộ lọc Hôm nay không lẫn việc ngày mai',()=>{
  const id=serial();
  let s=born(at(9,0,28));
  const added=send(s,{type:'dayAdd',text:'Đọc sách 15p\nChạy bộ sáng mai 6h30'},at(9,0,28),id);
  s=added.state;
  // Trước khi hoàn thành, việc ngày mai không lọt vào danh sách "Mọi mục tiêu trong lịch hôm nay".
  const todayHtml=journeyView(s,'today',at(9,0,28));
  const allSection=todayHtml.slice(todayHtml.indexOf('Mọi mục tiêu trong lịch hôm nay'));
  assert.doesNotMatch(allSection,/Chạy bộ/);

  // Hoàn thành việc duy nhất hôm nay lúc 10h -> Ngắm đèn mở luôn (vì đã xong việc hôm nay), và dải đầu thẻ hiện Truyện + Ngắm đèn + Đeo Mộc Kiếm!
  s=send(s,{type:'dayDone',id:added.ids[0]},at(10,0,28),id).state;
  const plan=planDay(s,at(10,0,28));
  assert.equal(canNgamDenNow(s,plan,at(10,0,28)),true);
  const strip=lampStrip(s,plan,at(10,0,28));
  assert.match(strip,/data-action="story"/);
  assert.match(strip,/data-action="ngam-den"/);
  assert.match(strip,/Đeo Mộc Kiếm/);
});

test('Chống XSS và kiểm tra dữ liệu bản lưu Nhân Tâm hợp lệ/từ chối sai',()=>{
  const id=serial();
  let s=born(at(9,0));
  const added=send(s,{type:'dayAdd',text:'<img src=x onerror=1> 1h'},at(9,0),id);
  s=send(added.state,{type:'daySparkNote',id:added.ids[0],spark:'<script>alert(1)</script>'},at(9,1),id).state;
  const html=dayBook(s,at(9,2))+hudDay(s,at(9,2)).now+sparkForm(s,s.tasks[0]);
  assert.doesNotMatch(html,/<script>|<img src=x|undefined|NaN|null/);

  const badSpark=structuredClone(s);
  badSpark.dongNgay.items[added.ids[0]].spark='a'.repeat(121);
  assert.throws(()=>decode(JSON.stringify(badSpark)));

  const badNudges=structuredClone(s);
  badNudges.dongNgay.items[added.ids[0]].nudges=-1;
  assert.throws(()=>decode(JSON.stringify(badNudges)));

  const badReentry=structuredClone(s);
  badReentry.dongNgay.reentry='not-a-day';
  assert.throws(()=>decode(JSON.stringify(badReentry)));
});

test('Tương thích bản lưu hai chiều với cả main 8b89d65 và đối chứng 49f1ba3',async t=>{
  for(const sha of ['8b89d6596cdd94d33f518175a865b2411b92a057','49f1ba341e12015b842fb87bd41647ba752877b2']){
    try{execFileSync('git',['cat-file','-e',sha+'^{commit}'],{stdio:'ignore'});}
    catch{return t.skip('Thiếu commit '+sha);}
    const dir=mkdtempSync(join(tmpdir(),'tm-nt-'));
    t.after(()=>rmSync(dir,{recursive:true,force:true}));
    const archive=execFileSync('git',['archive',sha,'game','package.json'],{maxBuffer:16*1024*1024});
    execFileSync('tar',['-xf','-','-C',dir],{input:archive});
    const refSave=await import(pathToFileURL(join(dir,'game/storage.js')));
    const id=serial();
    let s=born(at(9,0,28));
    const added=send(s,{type:'dayAdd',text:'Viết báo cáo 1h\nMua sữa'},at(9,0,28),id);
    s=send(added.state,{type:'daySpark',id:added.ids[0],spark:'Mở file và đặt tiêu đề'},at(9,0,28),id).state;
    s=send(s,{type:'dayLater',id:added.ids[1]},at(9,0,28),id).state;
    s=send(s,{type:'dayDismissReturn'},at(9,0,28),id).state;
    const raw=JSON.stringify(s);
    assert.deepEqual(refSave.decode(raw),s,'Bản lưu Nhân Tâm phải đọc được nguyên vẹn ở '+sha.slice(0,7));
    assert.deepEqual(decode(raw),s);
  }
});
