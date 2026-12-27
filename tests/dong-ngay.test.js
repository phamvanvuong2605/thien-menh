import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode,morning,write as writeSave} from '../game/storage.js';
import {focusThreads} from '../game/focus.js';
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
  assert.deepEqual(shape(s,plan).slice(0,3),['10:00–12:00 Họp khẩn','13:00–13:30 Nộp báo cáo quý','13:30–14:00 Đọc sách']);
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
  assert.deepEqual(shape(s,plan),['08:10–09:00 Viết luận văn','09:00–09:30 Họp','09:30–11:50 Viết luận văn']);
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
      lines.push('Việc '+String.fromCharCode(97+i)+(kind===0?' lúc '+clockLabel(h*60):kind===1?' trước '+clockLabel(h*60):kind===2?' sau '+clockLabel(h*60):'')+(kind<2?' hôm nay':'')+' '+(5+rnd(36)*5)+' phút');
    }
    const s=write(lines.join('\n'),now),plan=planDay(s,now),flow=plan.blocks.filter(b=>b.kind==='flow');
    const seen=new Set([...plan.blocks.map(b=>b.id),...plan.past.map(b=>b.id),...plan.out,...plan.impossible.map(x=>x.id)]);
    assert.equal(seen.size,s.tasks.length,lines.join(' | '));
    for(const b of flow){
      assert.ok(b.start>=plan.start&&b.end<=plan.end&&b.end>b.start);
      for(const o of plan.blocks)if(o!==b)assert.ok(o.end<=b.start||o.start>=b.end,lines.join(' | '));
    }
    for(const [task,job] of plan.jobs){
      const sum=flow.filter(b=>b.id===task).reduce((n,b)=>n+b.work,0);
      assert.ok(sum===0||sum===job.need);
      if(plan.rest)for(const b of flow)assert.ok(b.end<=plan.rest[0]||b.start>=plan.rest[1],'không xếp việc vào giờ nghỉ');
      if(job.limit!==null&&!plan.impossible.some(x=>x.id===task))assert.ok(sum&&flow.filter(b=>b.id===task).at(-1).end<=job.limit);
    }
    for(const option of reliefs(s,plan,now))if(option.type==='move')
      assert.ok(option.moves.every(m=>plan.jobs.get(m.id).limit===null)&&option.left<plan.out.length+plan.impossible.length);
  }
});

// ---- Hội Thẩm 02: cam kết và giờ nghỉ ----
test('Buổi đã chọn được giữ: việc buổi chiều không bị kéo lên sáng, việc buổi sáng không trôi sang chiều',()=>{
  const s=write('Viết báo cáo 3 tiếng\nGọi khách sáng nay 30p\nĐi chợ chiều nay 40p'),plan=planDay(s,at(8,10));
  const of=title=>plan.blocks.find(b=>b.id===who(s,title));
  assert.ok(of('Gọi khách').end<=690);assert.ok(of('Đi chợ').start>=780);
  // Lỡ mất buổi thì việc vẫn có chỗ, không biến mất.
  assert.ok(planDay(s,at(14)).blocks.some(b=>b.id===who(s,'Gọi khách')));
});
test('Việc đã bấm Làm trước không bị hạn của việc khác lặng lẽ chen lên; va chạm được nói ra kèm lối gỡ',()=>{
  let s=write('Viết đề xuất 2 tiếng\nNộp báo cáo 1 tiếng trước 17h',at(15,30));
  assert.equal(nextStep(s,planDay(s,at(15,30))).id,who(s,'Nộp báo cáo'));
  s=act(s,{type:'dayFirst',id:who(s,'Viết đề xuất')},at(15,30));
  const plan=planDay(s,at(15,30));
  assert.equal(nextStep(s,plan).id,who(s,'Viết đề xuất'));
  assert.deepEqual(plan.impossible.map(x=>x.id),[who(s,'Nộp báo cáo')]);
  const lift=reliefs(s,plan,at(15,30)).find(o=>o.type==='first');
  s=act(s,{type:'dayFirst',id:lift.id},at(15,30));
  assert.equal(planDay(s,at(15,30)).impossible.length,0);
});
test('Lựa chọn của người chơi sống qua mọi lần tính lại trong ngày',()=>{
  let s=write('Việc A 30p\nViệc B 30p\nViệc C 30p\nViệc D 30p');
  s=act(s,{type:'dayFirst',id:who(s,'Việc C')},at(8,10));
  s=act(s,{type:'dayLater',id:who(s,'Việc A')},at(8,11));
  const order=d=>planDay(s,d).order.map(j=>s.tasks.find(t=>t.id===j.id).title.slice(-1)).join('');
  for(const d of [at(8,12),at(10,3),at(14,47),at(19)])assert.equal(order(d),'CBDA');
  s=act(s,{type:'dayAdd',text:'Họp khẩn 9h 60p\nViệc E 20p'},at(8,40));
  assert.equal(order(at(8,40)),'CBDEA');
  // Sang ngày khác thứ tự tạm ấy hết hiệu lực.
  assert.equal(planDay(s,at(8,0,29)).order.length,0);
});
test('Giờ nghỉ trưa được giữ; chỉ bỏ khi người chơi chọn, và chỉ trong hôm nay',()=>{
  let s=write('Nộp hồ sơ 90p trước 13h',at(11,20));
  const plan=planDay(s,at(11,20));
  assert.equal(plan.impossible.length,1);
  assert.ok(reliefs(s,plan,at(11,20)).some(o=>o.type==='rest'));
  s=act(s,{type:'dayRest',today:false},at(11,20));
  assert.equal(planDay(s,at(11,20)).impossible.length,0);
  assert.deepEqual(planDay(s,at(8,0,29)).rest,[720,780]);
  s=act(s,{type:'dayRest',rest:[690,750]},at(11,20));
  assert.deepEqual(planDay(s,at(8,0,29)).rest,[690,750]);
  s=act(s,{type:'dayRest',rest:false},at(11,20));
  assert.equal(planDay(s,at(8,0,29)).rest,null);
  assert.throws(()=>act(s,{type:'dayRest',rest:[700,705]},at(11)),/giờ nghỉ/);
  decode(JSON.stringify(s));
});
test('Trong giờ nghỉ, màn hình nói là đang nghỉ chứ không giục việc',()=>{
  const s=write('Viết báo cáo 2 tiếng');
  assert.equal(nextStep(s,planDay(s,at(12,20))).kind,'rest');
  const busy=act(s,{type:'dayStart',id:who(s,'Viết báo cáo'),client:'tab'},at(12,20));
  assert.equal(nextStep(busy,planDay(busy,at(12,21))).kind,'running');
});
test('Quá tải: dời việc đứng trước, thức khuya không bao giờ là lối đầu tiên khi còn việc dời được',()=>{
  const s=write('Viết A 4 tiếng\nViết B 4 tiếng\nViết C 3 tiếng',at(13)),options=reliefs(s,planDay(s,at(13)),at(13));
  assert.equal(options[0].type,'move');
  assert.ok(options.findIndex(o=>o.type==='late')!==0);
});
test('Đổi việc giữa chừng: phần đã làm được ghi cho việc cũ, việc mới bắt đầu ngay',()=>{
  let s=write('Viết 60p\nGọi điện 15p');
  s=act(s,{type:'dayStart',id:who(s,'Viết'),client:'tab'},at(8,10));
  for(let m=11;m<=22;m++)s=act(s,{type:'tick',id:s.timer.id,client:'tab'},at(8,m));
  s=act(s,{type:'dayStart',id:who(s,'Gọi điện'),client:'tab'},at(8,22));
  assert.equal(s.timer.linked.id,who(s,'Gọi điện'));
  assert.equal(planDay(s,at(8,22)).jobs.get(who(s,'Viết')).spent,12);
  decode(JSON.stringify(s));
});
test('Cuộc gọi đã hẹn buổi tối không bị việc dài lấn mất chỗ, và là việc cuối cùng được đề nghị dời',()=>{
  const s=write('Viết báo cáo 5 tiếng trước 18h\nSửa slide 4 tiếng\nGọi mẹ tối nay',at(15)),plan=planDay(s,at(15));
  assert.ok(plan.blocks.find(b=>b.id===who(s,'Gọi mẹ'))?.start>=1110);
  assert.deepEqual(reliefs(s,plan,at(15))[0].moves.map(m=>m.id),[who(s,'Sửa slide')]);
});
test('Phiên qua nửa đêm: phút làm và thẻ dang dở thuộc về lượt đã bắt đầu, đổi việc vẫn được',()=>{
  let s=write('Ôn văn 20p mỗi ngày\nGọi điện 10p mỗi ngày',at(23,50));
  const a=who(s,'Ôn văn'),b=who(s,'Gọi điện');
  s=act(s,{type:'dayStart',id:a,client:'tab'},new Date(2026,11,28,23,59,30));
  s=act(s,{type:'dayStart',id:b,client:'tab'},new Date(2026,11,29,0,0,10));
  assert.equal(Object.values(s.grants)[0].taskDay,'2026-12-28');
  assert.equal(planDay(s,at(0,1,29)).jobs.get(a).spent,0);
  assert.equal(focusThreads(s,at(0,1,29)).length,0);
  assert.equal(planDay(s,at(0,1,29)).running,b);
  decode(JSON.stringify(s));
});
test('Bản sao đầu ngày giữ trạng thái cuối hôm trước, và nhường chỗ khi bộ nhớ đầy',()=>{
  const map=new Map();let quota=Infinity;
  const store={getItem:k=>map.get(k)??null,removeItem:k=>map.delete(k),setItem:(k,v)=>{
    const size=[...map].reduce((n,[key,x])=>n+(key===k?0:x.length),0)+v.length;
    if(size>quota)throw Object.assign(Error('đầy'),{name:'QuotaExceededError'});
    map.set(k,v);
  }};
  const s=born(),next=write('Mua sữa',at(8),s);
  writeSave(store,s);writeSave(store,next);
  assert.equal(morning(store),JSON.stringify(s));
  map.set('thien-menh.dau-ngay','2000-01-01'+morning(store));
  quota=JSON.stringify(next).length+200;
  writeSave(store,next);
  assert.equal(map.get('thien-menh.save'),JSON.stringify(next));
  assert.equal(morning(store),null);
});
