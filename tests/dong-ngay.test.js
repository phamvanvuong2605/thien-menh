import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {clockLabel} from '../game/doc-viec.js';
import {nextStep,paceOf,planDay,preview,readDrafts,reliefs,shelves} from '../game/dong-ngay.js';

const at=(h,m=0,day=28)=>new Date(2026,11,day,h,m);
let serial=0;
const id=()=>'n'+(++serial);
const act=(s,action,d)=>apply(s,action,d,id).state;
const born=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at(8));
const write=(text,d=at(8,10),s=born())=>act(s,{type:'dayAdd',text},d);
const who=(s,title)=>s.tasks.find(t=>t.title===title).id;
const shape=(s,plan)=>plan.blocks.map(b=>clockLabel(b.start)+'–'+clockLabel(b.end)+' '+s.tasks.find(t=>t.id===b.id).title);
const six='Họp nhóm 9h\nNộp báo cáo quý trước 17h\nGọi khách hàng 14h30 30 phút\nĐọc sách 30p\nViết đề xuất dự án 2 tiếng\nMai đi khám răng 8h';

test('Sáu dòng ghi buổi sáng thành một ngày có thứ tự, việc của ngày mai không lẫn vào hôm nay',()=>{
  const s=write(six),plan=planDay(s,at(8,10));
  assert.deepEqual(shape(s,plan),['08:10–08:40 Nộp báo cáo quý','09:00–09:30 Họp nhóm','09:30–10:00 Đọc sách',
    '10:00–12:00 Viết đề xuất dự án','14:30–15:00 Gọi khách hàng']);
  assert.equal(shelves(s,at(8,10)).ahead[0].task.title,'Đi khám răng');
  assert.ok(s.tasks.every(t=>t.period==='once'));
  decode(JSON.stringify(s));
});
test('Biến cố: đang làm thì có việc chen vào, ngày tự xếp lại từ giờ hiện tại mà không cần nút nào',()=>{
  let s=write(six);
  s=act(s,{type:'dayAdd',text:'Họp khẩn 10h-12h'},at(9,50));
  const plan=planDay(s,at(9,50));
  assert.deepEqual(shape(s,plan).slice(0,3),['10:00–12:00 Họp khẩn','12:00–12:30 Nộp báo cáo quý','12:30–13:00 Đọc sách']);
  // Bỏ máy tới 16:00: giờ hẹn cũ thành việc cần hỏi lại, phần còn lại dồn từ 16:00.
  const late=planDay(s,at(16));
  assert.equal(late.past.length,3);
  assert.equal(late.blocks[0].start,960);
  assert.equal(nextStep(s,late).id,who(s,'Nộp báo cáo quý'));
});
test('Việc có hạn chỉ được kéo lên khi giữ nguyên thứ tự sẽ làm nó trễ',()=>{
  const early=write('Viết đề xuất 2 tiếng\nNộp báo cáo 1 tiếng trước 17h');
  assert.equal(nextStep(early,planDay(early,at(8,10))).id,who(early,'Viết đề xuất'));
  const plan=planDay(early,at(15,30)),next=nextStep(early,plan);
  assert.equal(next.id,who(early,'Nộp báo cáo'));
  assert.match(next.why,/trước 17:00\. Muộn nhất 16:00/);
});
test('Việc dài được chia quanh giờ hẹn, không có mẩu dưới 25 phút',()=>{
  const s=write('Viết luận văn 3 tiếng\nHọp 9h 30p'),plan=planDay(s,at(8,10));
  assert.deepEqual(shape(s,plan),['08:10–09:00 Viết luận văn','09:00–09:30 Họp','09:30–11:40 Viết luận văn']);
});
test('Hai giờ hẹn trùng nhau được chỉ ra, không tự ý xoá bên nào',()=>{
  const s=write('Họp A 9h 60p\nHọp B 9h30 60p'),plan=planDay(s,at(8,10));
  assert.equal(plan.fixed.filter(b=>b.clash).length,2);
});
test('Ngày quá đầy: dời ít việc nhất, sang ngày còn chỗ, không đụng hạn và giờ hẹn',()=>{
  const s=write('Nộp hồ sơ 60p trước 21h\nViết báo cáo 2 tiếng\nDọn nhà 90p\nĂn tối 19h 60p',at(17,30));
  const plan=planDay(s,at(17,30));
  assert.equal(plan.out.length,1);
  const [move]=reliefs(s,plan,at(17,30));
  assert.equal(move.type,'move');assert.equal(move.left,0);
  assert.deepEqual(move.moves,[{id:who(s,'Dọn nhà'),to:'2026-12-29'}]);
  const after=act(s,{type:'dayMove',moves:move.moves},at(17,30));
  assert.equal(planDay(after,at(17,30)).out.length,0);
});
test('Hạn không kịp thì nói thật còn bao nhiêu phút',()=>{
  const s=write('Nộp hồ sơ 2 tiếng trước 17h',at(16)),plan=planDay(s,at(16));
  assert.deepEqual(plan.impossible,[{id:who(s,'Nộp hồ sơ'),need:120,limit:1020,have:60}]);
});
test('Xem trước cái giá khi nhận thêm việc, chưa ghi gì vào sổ',()=>{
  const s=write('Viết báo cáo 3 tiếng\nĐọc sách 30p',at(18)),before=JSON.stringify(s);
  const cost=preview(s,readDrafts('Họp khẩn 19h 60p',at(18)),at(18));
  assert.deepEqual(cost.pushed,[who(s,'Đọc sách')]);
  assert.equal(JSON.stringify(s),before);
});
test('Bắt đầu rồi xong bằng hai chạm: ghi đúng phút thật, thắp một đèn, giữ thói quen đồng hồ',()=>{
  let s=write('Viết đề xuất 40p');
  const task=who(s,'Viết đề xuất');
  s=act(s,{type:'dayStart',id:task,client:'tab'},at(8,10));
  assert.equal(s.focusPlan,undefined);
  for(let m=11;m<=30;m++)s=act(s,{type:'tick',id:s.timer.id,client:'tab'},at(8,m));
  assert.equal(planDay(s,at(8,30)).jobs.get(task).need,20);
  assert.throws(()=>act(s,{type:'dayStart',id:task,client:'tab'},at(8,30)),/đang làm dở/);
  const result=apply(s,{type:'dayDone',id:task,client:'tab'},at(8,30),id);
  assert.equal(result.tuHanh.lit,1);
  assert.equal(result.state.timer,null);
  assert.equal(Object.values(result.state.grants).find(g=>g.type==='focus').minutes,20);
  assert.ok(result.state.grants[task+':all']);
  decode(JSON.stringify(result.state));
});
test('Khoảng thời gian máy ngủ không bị nuốt lặng lẽ khi bấm Xong',()=>{
  let s=write('Viết 40p');
  s=act(s,{type:'dayStart',id:who(s,'Viết'),client:'tab'},at(8,10));
  assert.throws(()=>act(s,{type:'dayDone',id:who(s,'Viết'),client:'tab'},at(9,10)),/xem lại phiên/);
});
test('Sửa bằng câu giữ tiến trình, giữ ngày Để ngỏ; dời và hoàn lại nguyên trạng',()=>{
  let s=write('Khám răng 8h30 30p');
  const task=who(s,'Khám răng'),old=structuredClone(s.dongNgay.items[task]);
  s=act(s,{type:'dayMove',moves:[{id:task,to:''}]},at(8,20));
  assert.equal(shelves(s,at(8,20)).open.length,1);
  s=act(s,{type:'dayEdit',id:task,text:'Khám răng và lấy cao 45p',keepDay:''},at(8,20));
  assert.equal(shelves(s,at(8,20)).open[0].title,'Khám răng và lấy cao');
  s=act(s,{type:'dayMove',moves:[{id:task,to:old.day,item:old}]},at(8,20));
  assert.equal(s.dongNgay.items[task].at,510);
  assert.throws(()=>act(write('Nộp thuế hạn 29/12'),{type:'dayMove',moves:[{id:'n'+serial,to:'2026-12-30'}]},at(8)),/hạn sớm hơn/);
});
test('Hạn đã trôi qua: việc vẫn có chỗ sớm nhất, vẫn dời được, không kẹt lại ở ngày cũ',()=>{
  let s=write('Nộp hồ sơ 60p trước 16h');
  const task=who(s,'Nộp hồ sơ'),plan=planDay(s,at(17));
  assert.deepEqual(shape(s,plan),['17:00–18:00 Nộp hồ sơ']);
  assert.match(nextStep(s,plan).why,/Đã qua hạn 16:00/);
  assert.deepEqual(shelves(s,at(9,0,29)).left.map(t=>t.id),[task]);
  s=act(s,{type:'dayMove',moves:[{id:task,to:'2026-12-29'}]},at(9,0,29));
  assert.equal(planDay(s,at(9,0,29)).blocks[0].id,task);
  // Sửa hạn sớm hơn ở biểu mẫu đầy đủ thì ngày làm đi theo hạn.
  let x=write('Viết bài ngày 30');
  const id=x.tasks[0].id;
  x=act(x,{type:'edit',id,data:{...x.tasks[0],due:'2026-12-29'}},at(9));
  assert.equal(x.dongNgay.items[id].day,'2026-12-29');
});
test('Tới giờ khép ngày: một chạm để việc còn lại sang mai, việc lặp lại không bị đụng',()=>{
  let s=write('Mua sữa\nSửa xe 40p\nĐọc sách 30p mỗi tối');
  const [option]=reliefs(s,planDay(s,at(22,30)),at(22,30));
  assert.equal(option.moves.length,2);
  s=act(s,{type:'dayMove',moves:option.moves},at(22,30));
  assert.equal(shelves(s,at(22,30)).ahead.length,2);
});
test('Phiên đo của hôm qua không làm lệch ngày mới',()=>{
  let s=write('Viết 40p');
  s=act(s,{type:'dayStart',id:who(s,'Viết'),client:'tab'},at(21));
  assert.equal(planDay(s,at(7,0,29)).running,null);
});
test('Việc sót từ hôm trước chờ người chơi quyết, không tự dồn vào hôm nay',()=>{
  const s=write('Mua sữa\nTập 20p mỗi ngày',at(8,10,27));
  assert.deepEqual(shelves(s,at(8)).left.map(t=>t.title),['Mua sữa']);
  assert.deepEqual(shape(s,planDay(s,at(8))),['08:00–08:20 Tập']);
});
test('Việc một lần của bản cũ, chưa từng xếp ngày, nằm ở Để ngỏ và có hạn thì vẫn tới lượt',()=>{
  let s=born();
  const data={title:'Việc cũ',field:'Kỷ luật',period:'once',priority:'Vừa',difficulty:1,mode:'check',target:1};
  s=act(s,{type:'add',data},at(8,0,20));
  s=act(s,{type:'add',data:{...data,title:'Có hạn',due:'2026-12-28'}},at(8,0,20));
  assert.deepEqual(shelves(s,at(8)).open.map(t=>t.title),['Việc cũ']);
  assert.deepEqual(shape(s,planDay(s,at(8))),['08:00–08:30 Có hạn']);
});
test('Nhịp thật chỉ hiện khi có ít nhất bốn việc đã đo và chỉ dùng khi người chơi bật',()=>{
  let s=born();
  for(let i=0;i<4;i++){
    s=write('Việc '+'abcd'[i]+' 20p',at(8+i),s);
    const task=who(s,'Việc '+'abcd'[i]);
    s.grants[task+':all']={type:'task',day:'2026-12-28',field:'Kỷ luật',small:false,xp:0,stone:0,spirit:0};
    s.grants['focus:f'+i]={type:'focus',day:'2026-12-28',seconds:1800,minutes:30,xp:0,stone:0,spirit:0,task};
    if(i<3)assert.equal(paceOf(s),null);
  }
  assert.deepEqual(paceOf(s),{percent:150,count:4,on:false});
  s=write('Bài mới 60p',at(12),s);
  assert.equal(planDay(s,at(12)).need,60);
  s=act(s,{type:'dayPace',on:true},at(12));
  assert.equal(planDay(s,at(12)).need,90);
});
test('Xóa việc thì dữ liệu dòng ngày đi theo; bản lưu hỏng bị từ chối',()=>{
  let s=write('Mua sữa');
  const bad=structuredClone(s);
  bad.dongNgay.items[who(s,'Mua sữa')].at=5000;
  assert.throws(()=>decode(JSON.stringify(bad)));
  s=act(s,{type:'delete',id:who(s,'Mua sữa')},at(9));
  assert.deepEqual(s.dongNgay.items,{});
});
test('Một nghìn ngày ngẫu nhiên: không chồng giờ, không mất việc, không xếp ngoài khung',()=>{
  let seed=7;
  const rnd=n=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed%n;};
  for(let round=0;round<1000;round++){
    const now=at(6+rnd(16),rnd(60)),lines=[];
    for(let i=0,n=1+rnd(12);i<n;i++){
      const h=7+rnd(15),kind=rnd(5);
      lines.push('Việc '+String.fromCharCode(97+i)+(kind===0?' lúc '+clockLabel(h*60):kind===1?' trước '+clockLabel(h*60):kind===2?' sau '+clockLabel(h*60):'')+' '+(5+rnd(36)*5)+' phút');
    }
    const s=write(lines.join('\n'),now),plan=planDay(s,now),flow=plan.blocks.filter(b=>b.kind==='flow');
    const seen=new Set([...plan.blocks.map(b=>b.id),...plan.past.map(b=>b.id),...plan.out,...plan.impossible.map(x=>x.id)]);
    assert.equal(seen.size,s.tasks.length,lines.join(' | '));
    for(const b of flow){
      assert.ok(b.start>=plan.start&&b.end<=plan.end&&b.end>b.start);
      for(const o of plan.blocks)if(o!==b)assert.ok(o.end<=b.start||o.start>=b.end,lines.join(' | '));
    }
    for(const [task,job] of plan.jobs){
      const sum=flow.filter(b=>b.id===task).reduce((n,b)=>n+b.end-b.start,0);
      assert.ok(sum===0||sum===job.need);
      if(job.limit!==null&&!plan.impossible.some(x=>x.id===task))assert.ok(sum&&flow.filter(b=>b.id===task).at(-1).end<=job.limit);
    }
    for(const option of reliefs(s,plan,now))if(option.type==='move')
      assert.ok(option.moves.every(m=>plan.jobs.get(m.id).limit===null)&&option.left<plan.out.length+plan.impossible.length);
  }
});
