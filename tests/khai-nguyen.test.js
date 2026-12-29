import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {nextStep,planDay,reliefs,shelves} from '../game/dong-ngay.js';
import {parseLines,readParts,writeParts} from '../game/doc-viec-lon.js';
import {board,findBefore,isBig,stuckOf,ways} from '../game/khai-nguyen.js';
import {dayDate,shiftDay,today} from '../game/tasks.js';

let serial=0;
const id=()=>'k'+(++serial);
const at=(day,h=8,m=0)=>{const d=dayDate(day);d.setHours(h,m,0,0);return d;};
const D0='2026-12-28'; // thứ hai
const step=(s,action,d=at(D0))=>{const r=apply(s,action,d,id);decode(JSON.stringify(r.state));return r;};
const act=(s,action,d)=>step(s,action,d).state;
const born=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'});
const write=(text,d=at(D0),s=born())=>act(s,{type:'dayAdd',text},d);
const who=(s,title)=>s.tasks.find(t=>t.title===title);
const row=(s,title,d=at(D0))=>board(s,d).byId.get(who(s,title).id);
const go=(s,d,...ops)=>act(s,{type:'knDo',ops},d);
const share=(s,d,title)=>row(s,title,d).share;

test('Tình huống 1. 60 giờ trong 20 ngày: ghi một câu là có phần của hôm nay, và làm theo thì xong trước hạn',()=>{
  let s=write('Viết luận văn 60 giờ trong 20 ngày');
  const t=who(s,'Viết luận văn');
  assert.equal(t.lon.total,3600);assert.equal(t.due,'2027-01-17');
  const plan=planDay(s,at(D0));
  assert.equal(nextStep(s,plan).id,t.id);
  let done='';
  const promise=row(s,'Viết luận văn').finish;
  for(let k=0;k<20&&!done;k++){
    const d=at(shiftDay(D0,k)),n=share(s,d,'Viết luận văn');
    assert.ok(n<=240&&(n===0||n>=15),'phần ngày '+k+': '+n);
    if(n)s=go(s,d,{op:'log',id:t.id,m:n});
    if(row(s,'Viết luận văn',d).left===0)done=today(d);
  }
  assert.ok(done&&done<t.due,done);
  // Làm đúng phần từng ngày thì ngày xong đúng như đã hứa hôm đầu, không trượt dần.
  assert.ok(Math.abs(new Date(done)-new Date(promise))<=864e5,done+' so với '+promise);
});
test('Lỡ ba ngày: không có nợ dồn vào hôm sau, phần mỗi ngày chỉ nhích lên và vẫn kịp',()=>{
  let s=write('Viết luận văn 60 giờ trong 20 ngày');
  const before=share(s,at(D0),'Viết luận văn'),later=share(s,at(shiftDay(D0,3)),'Viết luận văn');
  assert.ok(later>=before&&later<=240);
  assert.notEqual(row(s,'Viết luận văn',at(shiftDay(D0,3))).state,'late');
  // Đã làm một nửa phần hôm nay thì phần còn lại của hôm nay giảm đúng bấy nhiêu.
  s=go(s,at(D0),{op:'log',id:who(s,'Viết luận văn').id,m:100});
  assert.equal(planDay(s,at(D0)).jobs.get(who(s,'Viết luận văn').id).need,before-100);
});
test('Tình huống 2. Nhiều dự án, việc lặp lại và giờ hẹn không đổi: việc lớn chỉ dùng phần trống, hẹn đứng yên',()=>{
  const s=write('Viết luận văn 60 giờ trong 40 ngày\nLàm web 30 giờ hạn 20/1\nĐi làm 8h-17h T2 đến T6\nTập thể dục mỗi ngày 30p\nHọp nhà 19h 60p');
  const plan=planDay(s,at(D0)),b=board(s,at(D0));
  assert.deepEqual(b.plan.late,[]);
  const fixed=plan.fixed.map(x=>[x.start,x.end]);
  assert.deepEqual(fixed,[[480,1020],[1140,1200]]);
  for(const x of plan.blocks.filter(x=>x.kind==='flow'))assert.ok(fixed.every(([a,z])=>x.end<=a||x.start>=z));
  assert.ok(plan.blocks.some(x=>isBig(s.tasks.find(t=>t.id===x.id))));
  assert.deepEqual([plan.out,plan.impossible],[[],[]]);
  // Cuối tuần không đi làm nên sức làm lớn hơn, nhưng không vượt mức mỗi ngày.
  assert.ok(b.caps[5]>=b.caps[0]&&Math.max(...b.caps)<=240);
});
test('Tình huống 3. Vượt khả năng: nói rõ thiếu bao nhiêu, mỗi lối gỡ khi áp dụng thật đều làm mọi hạn kịp, và không tự đổi gì',()=>{
  const s=write('Viết luận văn 60 giờ hạn 17/1\nLàm web 40 giờ hạn 15/1'),d=at(D0),b=board(s,d),w=ways(s,b,d);
  assert.ok(b.plan.late.length);assert.ok(w.worst.missing>0);
  assert.ok(w.list.length>=3);
  assert.ok(new Set(w.list.map(o=>o.kind)).size>=3);
  assert.equal(who(s,'Viết luận văn').due,'2027-01-17');
  for(const o of w.list){
    const r=step(s,{type:'knDo',way:true,ops:o.ops},d);
    assert.deepEqual(board(r.state,d).plan.late,[],o.title);
    // Hoàn tác trả lại đúng từng chữ.
    const back=act(r.state,{type:'knUndo',back:r.back,expect:r.expect},d);
    assert.deepEqual([back.tasks,back.khaiNguyen,back.dongNgay],[s.tasks,s.khaiNguyen,s.dongNgay],o.title);
  }
});
test('Hạn cứng không bao giờ được gợi ý lùi hay gác',()=>{
  let s=write('Viết luận văn 60 giờ hạn 17/1\nLàm web 40 giờ hạn 15/1');
  const a=who(s,'Viết luận văn').id;
  s=go(s,at(D0),{op:'firm',id:a,on:true});
  const w=ways(s,board(s,at(D0)),at(D0));
  assert.ok(w.list.length);
  assert.ok(w.list.every(o=>!o.ops.some(x=>x.id===a&&['due','hold'].includes(x.op))));
});
test('Tình huống 4. Việc bị dời nhiều lần: đếm theo ngày, tới lần thứ ba thì mời đổi cách; gỡ xong thì thôi',()=>{
  let s=write('Gọi bảo hiểm');
  const t=who(s,'Gọi bảo hiểm').id;
  for(let k=0;k<3;k++){
    const d=at(shiftDay(D0,k));
    assert.equal(stuckOf(s,null,d),null);
    s=act(s,{type:'dayMove',moves:[{id:t,to:shiftDay(D0,k+1)}]},d);
  }
  const d=at(shiftDay(D0,3));
  assert.deepEqual(stuckOf(s,null,d),{id:t,big:false,days:3});
  const calm=go(s,d,{op:'calm',id:t});
  assert.equal(stuckOf(calm,null,d),null);
  // Dời qua dời lại trong cùng một ngày chỉ tính một.
  let same=write('Gọi điện');
  const u=who(same,'Gọi điện').id;
  for(const to of [1,0,1,2])same=act(same,{type:'dayMove',moves:[{id:u,to:shiftDay(D0,to)}]});
  assert.equal(who(same,'Gọi điện').slips.n,1);
  // Biến một việc bị dời mãi thành việc lớn, chia qua nhiều ngày.
  const big=go(s,d,{op:'make',id:t,total:600});
  assert.ok(isBig(who(big,'Gọi bảo hiểm')));assert.equal(who(big,'Gọi bảo hiểm').slips,undefined);
});
test('Việc lớn bỏ không ba ngày cũng được mời gỡ; ngày đã báo bận không tính',()=>{
  let s=write('Viết luận văn 60 giờ trong 30 ngày');
  const t=who(s,'Viết luận văn').id,d=at(shiftDay(D0,4));
  assert.equal(stuckOf(s,board(s,d),d)?.id,t);
  for(const k of [1,2,3])s=go(s,at(D0),{op:'off',day:shiftDay(D0,k),m:0});
  assert.equal(stuckOf(s,board(s,d),d),null);
});
test('Tình huống 5. Việc chưa ước lượng được: không bịa số giờ, có một buổi thăm dò, ước lại lúc nào cũng được',()=>{
  let s=write('Dự án: làm website hạn 30/1');
  const t=who(s,'Làm website'),r=row(s,'Làm website');
  assert.equal(r.state,'unknown');assert.equal(r.total,0);assert.equal(r.left,null);
  assert.ok(r.share>=25&&r.share<=50);
  s=go(s,at(D0),{op:'log',id:t.id,m:50});
  s=go(s,at(D0),{op:'left',id:t.id,m:1200});
  assert.equal(who(s,'Làm website').lon.total,1250);
  assert.equal(row(s,'Làm website').left,1200);
  s=go(s,at(D0),{op:'left',id:t.id,m:2400});
  assert.equal(row(s,'Làm website').left,2400);
});
test('Tình huống 6. Biến cố: báo bận ba ngày, kế hoạch tự chia lại, nói hệ quả, bỏ báo bận thì trở về như cũ',()=>{
  const s=write('Viết luận văn 60 giờ trong 20 ngày'),d=at(D0);
  const r=step(s,{type:'knDo',ops:[1,2,3].map(k=>({op:'off',day:shiftDay(D0,k),m:0}))},d);
  const b=board(r.state,d);
  assert.deepEqual([1,2,3].map(k=>Object.keys(b.plan.days[k]).length),[0,0,0]);
  assert.ok(b.plan.late.length===0&&/xong|kịp/.test(r.message),r.message);
  const heavy=step(s,{type:'knDo',ops:[1,2,3,4,5,6,7].map(k=>({op:'off',day:shiftDay(D0,k),m:0}))},d);
  assert.match(heavy.message,/không còn kịp hạn/);
  assert.ok(ways(heavy.state,board(heavy.state,d),d).list.length);
  assert.deepEqual(act(r.state,{type:'knUndo',back:r.back,expect:r.expect},d).khaiNguyen,s.khaiNguyen);
});
test('Hoàn tác từ chối khi việc đã đổi ở nơi khác',()=>{
  const s=write('Viết luận văn 60 giờ trong 20 ngày'),t=who(s,'Viết luận văn').id;
  const r=step(s,{type:'knDo',ops:[{op:'left',id:t,m:600}]}),other=go(r.state,at(D0),{op:'log',id:t,m:30});
  assert.throws(()=>act(other,{type:'knUndo',back:r.back,expect:r.expect}),/nơi khác/);
});
test('Tình huống 7. Nhiều mục tiêu: việc có hạn đi trước, việc không hạn giữ nhịp bằng phần còn trống, không việc nào biến mất',()=>{
  let s=write('Viết luận văn 30 giờ hạn 25/1\nHọc đàn 100 giờ\nHọc tiếng Anh 100 giờ');
  const b=board(s,at(D0)),count=title=>b.plan.days.slice(0,14).filter(d=>d[who(s,title).id]).length;
  assert.deepEqual(b.plan.late,[]);
  assert.ok(count('Học đàn')>=3&&count('Học tiếng Anh')>=3,[count('Học đàn'),count('Học tiếng Anh')]+'');
  assert.ok(b.plan.days.every(d=>Object.keys(d).length<=3));
});
test('Tình huống 8. Muốn làm ngay: ghi xong bấm Bắt đầu là chạy đồng hồ, không phải điền thêm gì',()=>{
  let s=write('Ôn thi 25h');
  const next=nextStep(s,planDay(s,at(D0)));
  assert.equal(next.kind,'flow');
  s=act(s,{type:'dayStart',id:next.id,client:'tab'});
  assert.equal(s.timer.linked.id,next.id);
  const d=new Date(at(D0).getTime()+20000);
  s=act(s,{type:'dayStop',id:next.id,client:'tab'},d);
  assert.ok(!s.grants[next.id+':all'],'dừng phiên không được coi là xong cả việc');
});
test('Việc sau chờ việc trước, và không thể chờ vòng tròn',()=>{
  let s=write('Viết luận văn 20 giờ hạn 20/1');
  s=write('Sửa bản thảo 12 giờ sau khi xong viết luận văn, hạn 30/1',at(D0),s);
  const a=who(s,'Viết luận văn').id,b=who(s,'Sửa bản thảo').id;
  assert.equal(who(s,'Sửa bản thảo').lon.after,a);
  assert.equal(share(s,at(D0),'Sửa bản thảo'),0);
  assert.throws(()=>go(s,at(D0),{op:'after',id:a,after:b}),/chờ nhau/);
  assert.equal(findBefore(s,'thứ không có',b),'');
});
test('Quá hạn không kéo sập các hạn khác',()=>{
  const s=write('Viết luận văn 20 giờ hạn 30/12\nLàm web 30 giờ hạn 25/1'),d=at('2026-12-31');
  assert.equal(row(s,'Viết luận văn',d).state,'overdue');
  assert.notEqual(row(s,'Làm web',d).state,'late');
  assert.ok(share(s,d,'Viết luận văn')>0);
});
test('Cảnh báo sớm theo nhịp thật: con số trên giấy còn kịp nhưng nhịp hai tuần qua thì không',()=>{
  let s=write('Viết luận văn 60 giờ trong 30 ngày');
  const t=who(s,'Viết luận văn').id;
  for(let k=0;k<7;k++)s=go(s,at(shiftDay(D0,k),21),{op:'log',id:t,m:60});
  const d=at(shiftDay(D0,7)),r=row(s,'Viết luận văn',d),b=board(s,d);
  assert.deepEqual(b.plan.late,[]);assert.equal(b.pace.rate,60);assert.equal(r.state,'slow');
  assert.ok(ways(s,b,d).list.length);assert.equal(ways(s,b,d).hard,false);
});
test('Ngày quá đầy: đề xuất dời việc lẻ, không bao giờ dời giờ hẹn hay giấu phần của việc lớn',()=>{
  const s=write('Viết luận văn 60 giờ trong 16 ngày\nDọn nhà 3 tiếng\nĐi làm 8h-17h\nSửa xe 2 tiếng'),d=at(D0),plan=planDay(s,d);
  const list=reliefs(s,plan,d).filter(o=>o.type==='move');
  for(const o of list)assert.ok(o.moves.every(m=>['Dọn nhà','Sửa xe'].includes(s.tasks.find(t=>t.id===m.id).title)));
  assert.ok(plan.out.length+plan.impossible.length===0||list.length);
});
test('Gác lại giữ nguyên phần đã làm; đưa trở lại là tiếp tục',()=>{
  let s=write('Học đàn 100 giờ');
  const t=who(s,'Học đàn').id;
  s=go(s,at(D0),{op:'log',id:t,m:60},{op:'hold',id:t,to:''});
  assert.equal(row(s,'Học đàn').state,'hold');assert.equal(planDay(s,at(D0)).blocks.length,0);
  s=go(s,at(D0),{op:'back',id:t});
  assert.equal(row(s,'Học đàn').spent,60);
});
test('Phần tự ghi không sinh phần thưởng; hoàn thành cả việc vẫn thưởng đúng một lần',()=>{
  let s=write('Ôn thi 25h');
  const t=who(s,'Ôn thi').id,before=JSON.stringify([s.resources,Object.keys(s.grants)]);
  s=go(s,at(D0),{op:'log',id:t,m:300});
  assert.equal(JSON.stringify([s.resources,Object.keys(s.grants)]),before);
  s=act(s,{type:'dayDone',id:t});
  assert.ok(s.grants[t+':all']);assert.equal(board(s,at(D0)),null);
  assert.ok(shelves(s,at(D0)).done.some(x=>x.id===t));
});
test('Dữ liệu hỏng hoặc phá luật bị từ chối trước khi vào bản lưu',()=>{
  const s=write('Ôn thi 25h'),t=who(s,'Ôn thi').id;
  for(const break_ of [x=>x.khaiNguyen.quota=[-5,60],x=>x.khaiNguyen.off={'2026-99-99':0},x=>x.tasks[0].lon.total=-1,x=>x.tasks[0].lon.steps=[{t:'',m:0}],x=>x.tasks[0].period='daily',x=>x.tasks[0].lon.log={'2026-12-28':9999}]){
    const bad=structuredClone(s);break_(bad);assert.throws(()=>decode(JSON.stringify(bad)));
  }
  for(const op of [{op:'log',id:t,m:0},{op:'log',id:t,m:30,day:'2027-01-01'},{op:'left',id:t,m:-5},{op:'quota',quota:[0,0]},{op:'off',day:'2020-01-01',m:0},{op:'la'},{op:'hold',id:t,to:D0}])
    assert.throws(()=>go(s,at(D0),op),undefined,JSON.stringify(op));
});
test('Câu thường không bị hiểu nhầm thành việc lớn, câu việc lớn có lối đổi về việc thường',()=>{
  const read=text=>parseLines(text,at(D0))[0];
  for(const text of ['Họp 9h','Đọc sách 2h','Họp 9h trong 3 ngày','Chiều mai tầm 5 giờ đi bơi','Đi làm 8h-17h T2 đến T6','Tập 3 buổi/tuần','Viết sách mỗi ngày 1h','Mua 500g thịt và 200g tôm','Chạy 100 km trong 20 ngày'])
    assert.equal(read(text).big,undefined,text);
  for(const [text,total] of [['Viết luận văn 60 giờ trong 20 ngày',3600],['Luận văn khoảng 60 giờ trước 18/1',3600],['Ôn thi 25h',1500],['Soạn giáo án 10 buổi trong 2 tuần',500],['Dự án: học đàn',0],['Khoá học 30-50 giờ hạn 1/3',2400]])
    assert.equal(read(text).big?.total,total,text);
  const plain=act(born(),{type:'dayAdd',text:'Viết luận văn 60 giờ trong 20 ngày',alts:[0]});
  assert.equal(plain.tasks[0].lon,undefined);
});
test('Các phần viết bằng lời thường, đọc rồi viết lại không đổi',()=>{
  const text='Đọc tài liệu 8 giờ\nDàn ý 90 phút\nViết nháp';
  assert.deepEqual(readParts(text),[{t:'Đọc tài liệu',m:480},{t:'Dàn ý',m:90},{t:'Viết nháp',m:0}]);
  assert.equal(writeParts(readParts(text)),text);
});
test('Không có việc lớn thì Dòng ngày chạy y như trước',()=>{
  const s=write('Đọc sách 30p\nHọp 9h');
  assert.equal(board(s,at(D0)),null);assert.equal(s.khaiNguyen,undefined);
  assert.equal(planDay(s,at(D0)).blocks.length,2);
});
