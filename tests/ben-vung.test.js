// Hồi quy cho năm nhóm lỗi tìm thấy khi kiểm Hội Thẩm 02.1. Mỗi nhóm khóa nguyên nhân, không chỉ câu ví dụ.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {parseLine,writeLine} from '../game/doc-viec.js';
import {itemOf,nextStep,pastDue,planDay,preview,readDrafts,shelves} from '../game/dong-ngay.js';
import {MAX_GAP_MS} from '../game/focus.js';
import {DAY_BACKUP,SAVE_KEY,backupDay,backupTrouble,decode,morning,read,retryBackup,seenBackupTrouble,write} from '../game/storage.js';
import {draftMarkup,dayBook,dayUI,editForm,keeperBrief,nowMarkup} from '../ui/dong-ngay.js';
import {settings} from '../ui/views.js';

const NOW=new Date(2026,11,28,8); // thứ hai
const at=(h,m=0,day=28,sec=0)=>new Date(2026,11,day,h,m,sec);
let count=0;
const id=()=>'b'+(++count);
const act=(s,a,d=NOW)=>apply(s,a,d,id).state;
const start=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'});
const note=(text,d=NOW,s=start())=>act(s,{type:'dayAdd',text},d);
const who=(s,title)=>s.tasks.find(t=>t.title.startsWith(title)).id;
const text=html=>html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
const orders=list=>list.length<2?[list]:list.flatMap((x,i)=>orders([...list.slice(0,i),...list.slice(i+1)]).map(rest=>[x,...rest]));
const plainOf=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const sentence=t=>/<textarea[^>]*>([^<]*)/.exec(t)[1].replace(/&quot;/g,'"');

// ---- 1. Ngày bắt đầu, lịch lặp, giờ hạn ----
const facts=x=>({title:x.title,period:x.period,start:x.start,due:x.due,by:x.by,at:x.at,doubt:x.doubt.length,error:x.inputError});
const RULES=[
  [['đọc sách','mỗi ngày','từ 1/1','trước 21h'],{start:'2027-01-01',by:1260}],
  [['đọc sách','mỗi ngày','từ mai','hạn 21h'],{start:'2026-12-29',by:1260}],
  [['đọc sách','mỗi ngày','bắt đầu từ thứ sáu','trước 9h'],{start:'2027-01-01',by:540}],
  [['tưới cây','mỗi 3 ngày','từ ngày 5/1/2027','chậm nhất 9h'],{period:'interval',start:'2027-01-05',by:540}],
  [['tập gym','mỗi T3, T5','từ 1/1','lúc 18h','trước 21h'],{period:'weekdays',start:'2027-01-01',at:1080,by:1260}],
  [['đọc sách','mỗi ngày','từ 1/1','đến 31/1','trước 21h'],{start:'2027-01-01',due:'2027-01-31',by:1260}],
  [['uống thuốc','mỗi ngày','cho đến hết 5/1','hạn 8h'],{due:'2027-01-05',by:480}],
  [['uống thuốc','mỗi ngày','từ thứ sáu','đến hết thứ tư'],{start:'2027-01-01',due:'2027-01-06'}]
];
test('Đảo thứ tự câu không đổi ngày bắt đầu, ngày kết thúc và giờ hạn; gõ không dấu cũng vậy',()=>{
  let n=0;
  for(const [parts,want] of RULES)for(const order of orders(parts))for(const line of [order.join(' '),order.join(', '),...(parts.includes('đến hết thứ tư')?[]:[plainOf(order.join(' '))])]){ // "thu tu tu thu sau" không dấu thì chính người đọc cũng không chắc
    const got=facts(parseLine(line,NOW)),title=line===plainOf(line)?plainOf(parts[0]):parts[0];
    assert.deepEqual(got,{title:title[0].toUpperCase()+title.slice(1),period:'daily',start:'',due:'',by:null,at:null,doubt:0,error:undefined,...want},line);
    n++;
  }
  assert.ok(n>900);
});
test('Ngày không có chữ "từ" đứng cạnh giờ hạn: đọc là ngày bắt đầu và luôn có nút đổi nghĩa',()=>{
  for(const line of ['đọc sách mỗi ngày trước 21h 1/2','đọc sách mỗi ngày 1/2 trước 21h']){
    const x=parseLine(line,NOW);
    assert.equal(x.start,'2027-02-01');assert.equal(x.due,'');
    assert.deepEqual(x.alt.set,{start:'',due:'2027-02-01'});
  }
  assert.equal(parseLine('đọc sách mỗi ngày hạn 1/2',NOW).due,'2027-02-01');
  assert.deepEqual(parseLine('đọc sách mỗi ngày từ thứ hai',NOW).alt.set,{start:'2026-12-28'});
});
test('Ngày bắt đầu vừa qua không bị đẩy sang năm sau, ngày kết thúc trước ngày bắt đầu thì báo rõ',()=>{
  assert.equal(parseLine('đọc sách mỗi ngày từ 20/12',NOW).start,'2026-12-20');
  assert.equal(parseLine('đọc sách mỗi ngày từ 20/3',NOW).start,'2027-03-20');
  const wrong=parseLine('đọc sách mỗi ngày từ 10/1 đến 5/1',NOW);
  assert.match(wrong.inputError,/5\/1\/2027 đứng trước ngày bắt đầu 10\/1\/2027/);
  assert.throws(()=>note('đọc sách mỗi ngày từ 10/1 đến 5/1'),/đứng trước ngày bắt đầu/);
});
test('Mỗi tuần: thứ được nói là buổi trong tuần, ngày có chữ "từ" là ngày bắt đầu',()=>{
  for(const line of ['họp nhóm mỗi tuần thứ sáu từ 5/1 trước 17h','từ 5/1 họp nhóm mỗi tuần trước 17h thứ sáu']){
    const x=parseLine(line,NOW);
    assert.deepEqual([x.weekdays,x.start,x.by,x.due],[[5],'2027-01-05',1020,''],line);
  }
});
test('Các thứ được kể tên thắng chữ "mỗi ngày", vẫn giữ được ngày bắt đầu',()=>{
  for(const line of ['chạy bộ mỗi ngày từ thứ hai đến thứ sáu từ 5/1 trước 7h','từ 5/1 từ thứ hai đến thứ sáu chạy bộ trước 7h mỗi ngày']){
    const x=parseLine(line,NOW);
    assert.deepEqual([x.title,x.period,x.weekdays,x.start,x.by,x.doubt],['Chạy bộ','weekdays',[1,2,3,4,5],'2027-01-05',420,[]],line);
  }
});
test('Mở biểu mẫu sửa rồi lưu nguyên không làm đổi lịch, ở mọi thứ tự câu và mọi ngày mở',()=>{
  for(const [parts] of RULES)for(const line of [parts.join(' '),[...parts].reverse().join(' ')]){
    const s=note(line),t=s.tasks[0],item=itemOf(s,t.id);
    for(const d of [NOW,new Date(2027,0,3,9),new Date(2027,1,10,9)]){
      const again=act(s,{type:'dayEdit',id:t.id,text:sentence(editForm(s,t,d))},d),u=again.tasks[0];
      assert.deepEqual([u.title,u.period,u.start,u.due,u.weekdays,u.repeatEvery],[t.title,t.period,t.start,t.due,t.weekdays,t.repeatEvery],line+' mở '+d.toDateString());
      assert.deepEqual([itemOf(again,t.id).by,itemOf(again,t.id).at],[item.by,item.at]);
      decode(JSON.stringify(again));
    }
  }
});
test('Xoá "từ ngày" trong biểu mẫu là bỏ ngày bắt đầu, không bị giữ lại âm thầm',()=>{
  const s=note('đọc sách mỗi ngày từ 5/1 trước 21h'),t=s.tasks[0];
  assert.equal(act(s,{type:'dayEdit',id:t.id,text:'Đọc sách mỗi ngày hạn 21:00'}).tasks[0].start,'');
  const once=act(s,{type:'dayEdit',id:t.id,text:'Đọc sách mai'});
  assert.equal(once.tasks[0].start,'');assert.equal(planDay(once,at(9,0,29)).blocks.length,1);
});
test('Tên việc dính nghĩa với ngày đứng sau vẫn viết ngược đúng',()=>{
  for(const title of ['Đọc từ','Luyện bài bắt đầu','Xem lại từ 1/1']){
    const x={...parseLine('Việc',NOW),title,period:'daily',day:'',start:'2027-01-05',by:1260,due:'2027-01-31'};
    const back=parseLine(writeLine(x,NOW),NOW);
    assert.deepEqual([back.title,back.start,back.by,back.due],[title,'2027-01-05',1260,'2027-01-31'],title);
  }
});
test('Lịch lặp chưa tới ngày bắt đầu hoặc đã hết hạn đều còn thấy được trong Dòng ngày',()=>{
  const s=note('đọc sách mỗi ngày từ 30/12 đến 2/1 trước 21h');
  assert.deepEqual(planDay(s,NOW).blocks,[]);
  assert.equal(shelves(s,NOW).ahead[0].day,'2026-12-30');
  assert.match(text(dayBook(s,NOW)),/Lặp lại, bắt đầu thứ 4 30\/12/i);
  assert.equal(planDay(s,at(9,0,30)).blocks.length,1);
  assert.equal(planDay(s,new Date(2027,0,2,9)).blocks.length,1);
  const after=new Date(2027,0,3,9);
  assert.deepEqual(planDay(s,after).blocks,[]);
  assert.equal(shelves(s,after).over.length,1);
  assert.match(text(dayBook(s,after)),/Lịch lặp đã hết ngày 2\/1\/2027/);
});

// ---- 2. Trạng thái Bế quan và giờ nghỉ ----
const run=(s,from,to,client='tab')=>{for(let t=from.getTime();t<=to.getTime();t+=30000)s=act(s,{type:'tick',id:s.timer?.id,client},new Date(t));return s;};
const working=(line,h,m=0)=>{const s=note(line);return act(s,{type:'dayStart',id:s.tasks[0].id,client:'tab'},at(h,m));};
test('Tạm dừng và chờ xác nhận không làm mất giờ nghỉ trưa',()=>{
  let s=run(working('Viết báo cáo 3 tiếng\nSoạn thư 40p',11,30),at(11,30),at(11,50));
  const held=act(s,{type:'focusPause',id:s.timer.id,client:'tab'},at(11,50)),review=act(s,{type:'focusEnd',id:s.timer.id,client:'tab'},at(11,50));
  for(const [state,kind] of [[held,'paused'],[review,'review']]){
    const plan=planDay(state,at(12,10));
    assert.deepEqual(plan.rest,[720,780]);assert.equal(plan.resting,true);
    assert.equal(nextStep(state,plan).kind,kind);
    assert.ok(plan.blocks.every(b=>b.start>=780||b.end<=720),'không xếp việc vào giờ nghỉ');
    const said=text(nowMarkup(state,plan,at(12,10)));
    assert.match(said,kind==='paused'?/Đang tạm dừng/:/Chờ xác nhận thời gian/);
    assert.match(said,/Đang trong giờ nghỉ, tới 13:00/);assert.doesNotMatch(said,/Đang làm/);
    assert.match(text(keeperBrief(state,at(12,10))),/Giờ nghỉ còn tới 13:00/);
  }
});
test('Đang làm lấn vào giờ nghỉ thì chỉ việc ấy được lấn, việc sau vẫn đợi hết giờ nghỉ',()=>{
  const s=run(working('Viết báo cáo 40p\nSoạn thư 30p',11,40),at(11,40),at(12,5)),plan=planDay(s,at(12,5));
  assert.equal(nextStep(s,plan).kind,'running');assert.equal(plan.resting,false);
  assert.deepEqual(plan.rest,[740,780]);
  assert.ok(plan.blocks.filter(b=>b.id===who(s,'Soạn')).every(b=>b.start>=780));
});
test('Phiên im lặng quá lâu không được xem là đang làm, kể cả trước khi có nhịp ghi kế tiếp',()=>{
  const s=working('Viết báo cáo 2 tiếng',11,55),plan=planDay(s,at(12,20));
  assert.equal(plan.session.status,'review');assert.equal(plan.resting,true);assert.deepEqual(plan.rest,[720,780]);
});
test('Việc đang tạm dừng nhường chỗ khi người chơi chọn việc khác lên trước',()=>{
  let s=working('Viết báo cáo 60p\nGọi khách 20p',9);
  s=act(s,{type:'focusPause',id:s.timer.id,client:'tab'},at(9,0,28,30));
  s=act(s,{type:'dayFirst',id:who(s,'Gọi')},at(9,5));
  assert.equal(planDay(s,at(9,5)).order[0].id,who(s,'Gọi'));
});
test('Kỳ nghỉ trôi theo giờ thật: máy ngủ hay đóng tab không làm kỳ nghỉ đứng lại, tab nào cũng khép được',()=>{
  let s=act(start(),{type:'rest',minutes:10,client:'tab'},at(10));
  assert.equal(act(s,{type:'tick',id:s.timer.id,client:'khac'},at(10,20)).timer,null);
  s=act(s,{type:'tick',id:s.timer.id,client:'khac'},at(10,4));
  assert.equal(s.timer.status,'running');assert.equal(s.timer.elapsed,240000);decode(JSON.stringify(s));
  assert.equal(act(s,{type:'focusEnd',id:s.timer.id,client:'khac'},at(10,5)).timer,null);
});

// ---- 3. Giờ hẹn kết thúc sau hạn ----
test('Giờ hẹn kết thúc sau hạn được báo ngay lúc gõ, trong biểu mẫu và trong Dòng ngày',()=>{
  const line='Họp dự án 15h-17h30 trước 17h',s=note(line),block=planDay(s,NOW).fixed[0];
  assert.deepEqual([block.late.end,block.late.limit,block.late.over],[1050,1020,30]);
  const said=/kết thúc 17:30, sau hạn 17:00 là 30 phút/;
  assert.match(text(draftMarkup(start(),line,NOW)),said);
  assert.match(text(editForm(s,s.tasks[0],NOW)),said);
  const book=text(dayBook(s,NOW));
  assert.match(book,/Giờ hẹn vượt quá hạn/);assert.match(book,said);
});
test('So hạn đúng với hẹn qua nửa đêm, hẹn lặp, hẹn ngày khác, hẹn chưa rõ độ dài và hẹn bắt đầu sau hạn',()=>{
  const day='2026-12-28',one={day,period:'once',by:null,due:''};
  assert.equal(pastDue({...one,at:900,minutes:120,by:1020,due:day}),null);
  assert.equal(pastDue({...one,at:900,minutes:120,by:1019,due:day}).over,1);
  assert.equal(pastDue({...one,at:1380,minutes:120,due:day}).over,60,'hạn trong ngày là hết ngày');
  assert.equal(pastDue({...one,at:1380,minutes:120,by:60,due:'2026-12-29'}),null);
  assert.equal(pastDue({...one,at:1380,minutes:120,by:30,due:'2026-12-29'}).over,30);
  assert.equal(pastDue({...one,at:540,minutes:60,due:'2026-12-27'}).starts,true);
  assert.equal(pastDue({...one,at:1005,minutes:0,by:1020,due:day}).guess,true);
  assert.equal(pastDue({day:'',period:'daily',at:1320,minutes:480,by:360,due:''}),null,'ca đêm lặp');
  assert.equal(pastDue({day:'',period:'daily',at:1080,minutes:90,by:1140,due:'2027-01-31'}).over,30);
  const s=note('Khám răng 30/12 lúc 16h 90p hạn 17h 30/12');
  assert.match(text(dayBook(s,NOW)),/Kết thúc 17:30, sau hạn 17:00/);
  assert.equal(planDay(s,at(8,0,30)).fixed[0].late.over,30);
});
test('Câu tự mâu thuẫn "họp thứ 4 trước thứ 3" giữ đúng ngày đã hẹn và báo ngay',()=>{
  const x=parseLine('họp thứ 4 lúc 10h trước thứ 3',NOW);
  assert.deepEqual([x.day,x.due],['2026-12-30','2026-12-29']);
  assert.match(text(draftMarkup(start(),'họp thứ 4 lúc 10h trước thứ 3',NOW)),/bắt đầu sau hạn/);
});
test('Hạn sớm hơn ngày hẹn: giữ nguyên cuộc hẹn và báo ra, không tự kéo sang ngày khác',()=>{
  let s=note('Họp dự án 31/12 lúc 10h 60p');
  s=act(s,{type:'edit',id:s.tasks[0].id,data:{...s.tasks[0],due:'2026-12-30'}});
  assert.equal(planDay(s,at(8,0,30)).fixed.length,0);
  assert.match(text(dayBook(s,NOW)),/Ngày làm sau hạn/);
  assert.equal(planDay(s,at(8,0,31),'2026-12-31').fixed.length,1);
});

// ---- 4. Đồng hồ giữa nhiều tab ----
test('Tab khác đọc phải mốc ghi muộn hơn đồng hồ của nó thì không làm hỏng phiên đang chạy',()=>{
  const s=run(working('Viết 60p',9),at(9),at(9,10));
  for(const back of [1,400,5000,60000,3600000])
    assert.equal(act(s,{type:'tick',id:s.timer.id,client:'khac'},new Date(s.timer.at-back)),s);
});
test('Đồng hồ máy bị chỉnh lùi: phiên vẫn chạy, phút đã ghi còn nguyên và không được cộng thừa',()=>{
  let s=run(working('Viết 60p',9),at(9),at(9,10));
  const had=s.timer.elapsed;
  s=act(s,{type:'tick',id:s.timer.id,client:'tab'},at(8,40));
  assert.equal(s.timer.status,'running');assert.equal(s.timer.elapsed,had);decode(JSON.stringify(s));
  s=run(s,at(8,40),at(8,45));
  assert.equal(s.timer.elapsed,had+300000);
  assert.equal(act(s,{type:'focusPause',id:s.timer.id,client:'tab'},at(8,30)).timer.elapsed,had+300000);
});
test('Làm tiếp ở tab khác nhận đồng hồ không mất phút; tab cũ không ghi đè được nữa',()=>{
  let s=run(working('Viết 60p',9),at(9),at(9,10));
  const taken=act(s,{type:'focusTake',id:s.timer.id,client:'khac'},at(9,10,28,20));
  assert.deepEqual([taken.timer.status,taken.timer.owner,taken.timer.elapsed,taken.timer.uncertain],['running','khac',620000,0]);
  decode(JSON.stringify(taken));
  assert.equal(act(taken,{type:'tick',id:s.timer.id,client:'tab'},at(9,10,28,30)),taken);
  assert.throws(()=>act(taken,{type:'focusPause',id:s.timer.id,client:'tab'},at(9,10,28,30)),/tab khác/);
  const done=act(taken,{type:'dayDone',id:s.tasks[0].id,client:'khac'},at(9,11));
  assert.equal(done.timer,null);assert.equal(Object.values(done.grants).find(g=>g.type==='focus').minutes,11);
});
test('Tab giữ đồng hồ đã im quá lâu thì nhận về ở trạng thái chờ xác nhận, không tự cộng phút',()=>{
  const s=run(working('Viết 60p',9),at(9),at(9,10)),late=new Date(s.timer.at+MAX_GAP_MS+1);
  const taken=act(s,{type:'focusTake',id:s.timer.id,client:'khac'},late);
  assert.equal(taken.timer.status,'review');assert.equal(taken.timer.elapsed,s.timer.elapsed);assert.equal(taken.timer.uncertain,MAX_GAP_MS+1);
  dayUI.client='khac';
  try{
    assert.match(nowMarkup(s,planDay(s,at(9,10)),at(9,10)),/data-action="focusTake"/);
    assert.match(nowMarkup(s,planDay(s,late),late),/Xem lại phiên/);
  }finally{dayUI.client='';}
});

// ---- 5. Bản dự phòng ----
function box(quota=Infinity,name='QuotaExceededError'){
  const data=new Map(),store={quota,getItem:k=>data.get(k)??null,removeItem:k=>void data.delete(k),setItem(k,v){
    let size=0;
    for(const [key,value] of data)if(key!==k)size+=key.length+value.length;
    if(size+k.length+v.length>store.quota)throw Object.assign(Error('đầy'),{name});
    data.set(k,String(v));
  }};
  return store;
}
test('Hết chỗ cho bản dự phòng: việc vẫn được ghi, trục trặc được nhớ và nói ra tới khi giữ lại được',()=>{
  for(const name of ['QuotaExceededError','NS_ERROR_DOM_QUOTA_REACHED','SecurityError']){
    const store=box(Infinity,name),s=note(Array.from({length:12},(_,i)=>'Đọc sách '+(i+1)+' lần').join('\n'));
    write(store,s);
    store.quota=JSON.stringify(s).length*1.6;
    const more=act(s,{type:'dayAdd',text:'Gọi mẹ 10p'});
    write(store,more);
    assert.equal(read(store).tasks.length,13);
    const trouble=backupTrouble(store);
    assert.equal(trouble.reason,name==='SecurityError'?'blocked':'full');assert.equal(trouble.seen,false);
    assert.equal(backupDay(store),'');
    seenBackupTrouble(store);
    write(store,act(more,{type:'dayAdd',text:'Mua sữa'}));
    assert.equal(backupTrouble(store).seen,true,'đã thấy thì trong ngày không nhắc lại');
    assert.match(settings(more,undefined,[],{day:backupDay(store),trouble:backupTrouble(store)}),/Bản dự phòng đang không được giữ[\s\S]*backup-retry/);
    assert.equal(retryBackup(store),false);
    store.quota=Infinity;
    assert.equal(retryBackup(store),true);assert.equal(backupTrouble(store),null);assert.equal(decode(morning(store)).tasks.length,14);
  }
});
test('Bản dự phòng phải nhường chỗ cho bản lưu cũng được báo; nhường rồi vẫn không đủ thì trả lại nguyên vẹn',()=>{
  const store=box(),s=note('Đọc sách 20p');
  write(store,s);write(store,s);
  const kept=store.getItem(DAY_BACKUP),size=JSON.stringify(s).length;
  assert.ok(kept);assert.equal(backupTrouble(store),null);
  store.quota=size*2+80;
  const more=act(s,{type:'dayAdd',text:'Một việc rất dài để bản lưu lớn thêm\nHai\nBa'});
  store.quota=size+200;
  assert.throws(()=>write(store,{...more,tasks:[...more.tasks,...more.tasks,...more.tasks]}));
  store.quota=Infinity;assert.equal(store.getItem(SAVE_KEY),JSON.stringify(s));
  store.setItem(DAY_BACKUP,kept);
  store.quota=JSON.stringify(more).length+200;
  write(store,more);
  assert.equal(store.getItem(DAY_BACKUP),null);assert.equal(backupTrouble(store).reason,'full');assert.equal(read(store).tasks.length,4);
});
test('Ngày sau giữ lại được thì cảnh báo tự tắt',()=>{
  const store=box(),s=note('Đọc sách 20p');
  write(store,s);
  store.setItem('thien-menh.du-phong','2020-01-01|full');
  assert.equal(backupTrouble(store).day,'2020-01-01');
  write(store,s);
  assert.equal(backupTrouble(store),null);assert.equal(store.getItem('thien-menh.du-phong'),null);
});
