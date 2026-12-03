// MD3a.3 · Cốt Đài Ngộ Đạo: Đạo Trình, Lời Khấn, Chiêm từ, Thiên Bàn học giờ, lời Quy Lão, thiết lập UI.
// Ca dữ liệu theo design/md3a3/KHAC_COT.json và NGHIEM_DAO.md. Không có dữ liệu người chơi thật.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import * as CD from '../game/cot-dai.js';
import * as ND from '../game/ngo-dao.js';
import {LINES} from '../game/ngo-dao-content.js';
import {buildSample} from '../game/cot-dai-sample.js';
import {shiftDay,today} from '../game/tasks.js';

const at=(y,mo,d,h,mi=0)=>new Date(y,mo,d,h,mi);
const D0=at(2026,11,3,7,30);
let n=0;const id=()=>'nd-'+(++n);

// Một lữ khách với một việc tính phút. Gieo/nung qua đúng engine.apply và cot-dai.js như trang.
function world(){
  let s=apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},D0).state;
  s=apply(s,{type:'add',data:{title:'Viết chương 3',field:'Học tập',period:'daily',priority:'Cao',difficulty:2,mode:'minutes',target:60}},D0,id).state;
  return {s,r:CD.freshRitual(),task:s.tasks[0].id};
}
function session(w,begin,minutes,hole=w.task){
  let s=apply(w.s,{type:'focusStart',minutes:Math.max(25,minutes),client:'t',task:hole??undefined},begin,id).state;
  const timer=s.timer.id;
  const r=CD.noteStart(w.r,timer,hole,begin);
  const end=new Date(begin.getTime()+minutes*60000);
  s=apply(s,{type:'focusEnd',id:timer,client:'t'},end,id).state;
  s=apply(s,{type:'focusConfirm',id:timer,client:'t',extra:Math.floor(s.timer.uncertain/60000)},end,id).state;
  return {...w,s,r,timer};
}
const crackOf=(w,day)=>CD.boneOf(w.s,w.r,day).cracks[0];

test('Hẹn 08:00, bắt đầu 08:10, 45 phút: Chân Thời, nói theo khoảng chứ không đúng từng phút', ()=>{
  let w=world();
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:8},D0)};
  w=session(w,at(2026,11,3,8,10),45);
  const day=today(D0),c=crackOf(w,day);
  const read=ND.readingOf(c,w.r.starts[c.timer]);
  assert.equal(read.kind,'true');
  assert.match(read.text,/07h45–08h45/);
  assert.match(read.text,/08h10/);
  assert.doesNotMatch(read.text,/đúng 08h00|đúng giờ/);
  const ds=ND.daySentence(w.s,w.r,day);
  assert.match(ds.menh,/Viết chương 3/);
  assert.match(ds.menh,/08h00/);
  assert.match(ds.chiem,/45 phút/);
  assert.match(ds.chiem,/Chân Thời/);
  assert.equal(ds.nghiem,null,'không có trở ngại thì không có Nghiệm từ');
});

test('Hẹn 08:00, bắt đầu 09:00: ngoài khoảng; không hẹn giờ thì không chấm dự đoán', ()=>{
  let w=world();
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:8},D0)};
  w=session(w,at(2026,11,3,9,0),25);
  const c=crackOf(w,today(D0));
  assert.equal(ND.readingOf(c,w.r.starts[c.timer]).kind,'outside');
  let v=world();
  v={...v,r:CD.sow(v.r,v.s,{tasks:[v.task]},D0)};
  v=session(v,at(2026,11,3,9,0),25);
  const c2=crackOf(v,today(D0));
  const r2=ND.readingOf(c2,v.r.starts[c2.timer]);
  assert.equal(r2.kind,'nohour');
  assert.doesNotMatch(r2.text,/ngoài|Chân Thời\./);
  // Phiên mở ngoài Cốt Đài (không có starts) không bị bịa giờ hẹn.
  assert.equal(ND.readingOf(c2,null).kind,'outside_ritual');
});

test('Qua nửa đêm: khung giờ tính vòng 24 giờ; phiên thuộc ngày bắt đầu theo luật v2', ()=>{
  // Hẹn 23:45 và bắt đầu 23:35 cùng ngày: trong khoảng 23h30–00h30.
  let w=world();
  const evening=at(2026,11,3,22,0);
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:23.75},evening)};
  w=session(w,at(2026,11,3,23,35),20);
  const c=crackOf(w,today(evening));
  assert.equal(ND.readingOf(c,w.r.starts[c.timer]).kind,'true');
  assert.match(ND.readingOf(c,w.r.starts[c.timer]).text,/23h30–00h30/);
  // Hẹn 23:45 hôm trước, bắt đầu 00:20 hôm sau: v2 chụp lời khấn của NGÀY BẮT ĐẦU (chưa có) nên không chấm.
  // Ghi nhận như giới hạn v2, không suy diễn thêm ở pha A.
  let v=world();
  v={...v,r:CD.sow(v.r,v.s,{tasks:[v.task],hour:23.75},evening)};
  const start=at(2026,11,4,0,20);
  v=session(v,start,25);
  const c2=crackOf(v,today(start));
  assert.ok(c2,'phiên thuộc ngày bắt đầu');
  assert.equal(c2.trueTime,false);
  assert.equal(ND.readingOf(c2,v.r.starts[c2.timer]).kind,'nohour');
});

test('Phiên 4 phút: vết xém, không nứt, không Chân Thời; lời Quy Lão nói đúng như vậy', ()=>{
  let w=world();
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:8},D0)};
  w=session(w,at(2026,11,3,8,0),4);
  const bone=CD.boneOf(w.s,w.r,today(D0));
  assert.equal(bone.cracks.length,0);
  assert.equal(bone.scorches.length,1);
  const ds=ND.daySentence(w.s,w.r,today(D0));
  assert.match(ds.chiem,/1 vết xém/);
  assert.doesNotMatch(ds.chiem,/Chân Thời/);
  const line=ND.resultLine({scorch:bone.scorches[0],minutes:4},{ui:ND.freshUi(),now:D0});
  assert.equal(line.id,'short_session');
});

test('Trở ngại chưa nghiệm: không tự điền; đã đáp chỉ là tự báo, không gọi là hiệu quả', ()=>{
  let w=world();
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:8,obstacle:'distract',answer:'away'},D0)};
  const ds=ND.daySentence(w.s,w.r,today(D0));
  assert.equal(ds.nghiem,null);
  assert.equal(ds.pending,true);
  const judged=CD.judge(w.r,today(D0),'met',D0);
  const ds2=ND.daySentence(w.s,judged,today(D0));
  assert.match(ds2.nghiem,/đã đáp/);
  assert.doesNotMatch(ds2.nghiem,/hiệu quả|thành công/);
  for(const L of Object.values(LINES))for(const t of L.text)assert.doesNotMatch(t,/hiệu quả|lười|thất bại|kém/,'lời Quy Lão không gán phẩm chất');
});

test('Đạo Trình: gợi ý bước kế mà không khóa; Nghiệm lên trước khi là món nợ hôm qua hoặc trời đã tối', ()=>{
  let w=world();
  assert.equal(ND.daoState(w.s,w.r,D0).id,'unseeded');
  w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],hour:8,obstacle:'tired',answer:'pause'},D0)};
  let st=ND.daoState(w.s,w.r,D0);
  assert.equal(st.id,'seeded');
  assert.equal(st.reflectFirst,false,'sáng nay vừa khấn: chưa phải lúc nghiệm');
  w=session(w,at(2026,11,3,8,10),30);
  st=ND.daoState(w.s,w.r,at(2026,11,3,10,0));
  assert.equal(st.id,'carved');
  assert.equal(st.reflectFirst,false,'xong phiên giữa ngày chưa ép nghiệm');
  assert.equal(ND.daoState(w.s,w.r,at(2026,11,3,19,0)).reflectFirst,true);
  const tomorrow=at(2026,11,4,7,0);
  st=ND.daoState(w.s,w.r,tomorrow);
  assert.equal(st.owed,today(D0));
  assert.equal(st.reflectFirst,true,'nợ hôm qua hiện trước, hạn chót hết hôm nay');
  assert.equal(ND.owedDay(w.r,at(2026,11,5,7,0)),null,'quá hôm qua thì judge v2 không nhận: không gợi ý');
  // Đang nung: Quy Lão không tự nói.
  const running=apply(w.s,{type:'focusStart',minutes:25,client:'t'},at(2026,11,3,11,0),id).state;
  const rs=ND.daoState(running,w.r,at(2026,11,3,11,5));
  assert.equal(rs.id,'running');
  assert.equal(ND.stateLine(rs,running,w.r,{ui:ND.freshUi(),now:at(2026,11,3,11,5)}),null);
  assert.ok(ND.stateLine(rs,running,w.r,{ui:ND.freshUi(),auto:false,now:at(2026,11,3,11,5)}),'người chơi chạm hỏi thì vẫn đáp');
});

test('Khấn như hôm qua: chỉ điền nháp còn hợp lệ, không sao chép verdict, phiên hay dấu', ()=>{
  const {state,ritual}=buildSample(at(2026,11,3,20,0));
  const now=at(2026,11,4,7,0);
  const before=JSON.stringify(ritual);
  const rep=ND.repeatCandidate(state,ritual,now);
  assert.ok(rep);
  const latest=Object.keys(ritual.days).filter(d=>d<today(now)).sort().at(-1);
  assert.equal(rep.from,latest,'lấy lời khấn gần nhất trong bảy ngày');
  assert.equal(Object.hasOwn(rep,'verdict'),false);
  const options=new Set(CD.sowable(state,now).map(o=>o.task));
  assert.ok(rep.tasks.every(t=>options.has(t)));
  assert.equal(JSON.stringify(ritual),before,'không ghi gì');
  // Khấn bằng bản nháp: verdict hôm nay bắt đầu trống.
  const r=CD.sow(ritual,state,{tasks:rep.tasks,hour:rep.hour,obstacle:rep.obstacle,answer:rep.answer},now);
  assert.equal(r.days[today(now)].verdict,null);
  assert.equal(ND.repeatCandidate(state,r,now),null,'đã khấn hôm nay thì không gợi ý lại');
  // Việc đã xóa khỏi lịch bị lọc khỏi nháp.
  const removed={...state,tasks:state.tasks.filter(t=>t.id!==rep.tasks[0])};
  const rep2=ND.repeatCandidate(removed,ritual,now);
  assert.ok(!rep2||!rep2.tasks.includes(rep.tasks[0]));
});

test('Thiên Bàn học giờ: chỉ đọc phiên đầu ngày đã hẹn trước khi nhóm lửa; cần đủ ba lần mới nhận định', ()=>{
  let w=world();
  const days=[[1,8,8.66],[2,8,8.5],[3,8,9.1],[4,null,10]];
  for(const [back,hour,start] of days){
    const day=at(2026,11,3-back+3,6,0);
    w={...w,r:CD.sow(w.r,w.s,{tasks:[w.task],...(hour===null?{}:{hour})},day)};
    w=session(w,at(day.getFullYear(),day.getMonth(),day.getDate(),Math.floor(start),Math.round(start%1*60)),25);
  }
  const h=ND.habitOf(w.r,at(2026,11,6,20,0));
  assert.equal(h.pairs,3,'ngày không hẹn giờ bị bỏ');
  assert.ok(h.median>=30&&h.median<=40);
  assert.equal(h.halo.reduce((a,b)=>a+b.n,0),4);
  const line=ND.habitLine(h);
  assert.equal(line.N,'3');
  assert.match(line['lệch'],/muộn/);
  assert.equal(ND.habitLine({...h,pairs:2}),null);
  const said=ND.lineFor('habit',{ui:ND.freshUi(),vars:line});
  assert.match(said.text,/Trong 3 lần hẹn giờ gần đây/);
});

test('Lời Quy Lão: tôn trọng mức lời dẫn, câu giải nghĩa chỉ tự nói một lần, thiếu biến thì im', ()=>{
  const full=ND.freshUi(),hint={...full,guide:'hint'},silent={...full,guide:'silent'};
  assert.ok(ND.lineFor('unseeded',{ui:full}));
  assert.equal(ND.lineFor('unseeded',{ui:hint}),null);
  assert.equal(ND.lineFor('reflect',{ui:silent,vars:{'trở ngại':'Phân tâm'}}),null);
  assert.ok(ND.lineFor('reflect',{ui:silent,auto:false,vars:{'trở ngại':'Phân tâm'}}),'chạm hỏi khi Im lặng vẫn có lời');
  const once=ND.lineFor('true_time',{ui:full});
  assert.ok(once);
  assert.equal(ND.lineFor('true_time',{ui:ND.noteSaid(full,'true_time')}),null);
  assert.equal(ND.lineFor('seeded_time',{ui:full}),null,'thiếu giờ hẹn thì không nói');
  assert.equal(ND.lineFor('finish',{ui:full}).text,LINES.finish.fallback);
});

test('Thiết lập giao diện: khóa riêng, dữ liệu hỏng về mặc định, không mang tiến trình', ()=>{
  assert.deepEqual(ND.readUi(null),ND.freshUi());
  assert.deepEqual(ND.readUi('{hỏng'),ND.freshUi());
  const v=ND.readUi(JSON.stringify({guide:'hint',music:140,focusMusic:'loud',sfx:'có',said:{true_time:2,la:5,welcome_first:-1},grants:{x:1}}));
  assert.equal(v.guide,'hint');
  assert.equal(v.music,ND.freshUi().music);
  assert.equal(v.focusMusic,'off');
  assert.equal(v.sfx,true);
  assert.deepEqual(v.said,{true_time:2});
  assert.equal(Object.hasOwn(v,'grants'),false);
  assert.notEqual(ND.UI_KEY,CD.RITUAL_KEY);
});

test('Chỉ đọc: mọi hàm Ngộ Đạo không sửa state hay nghi thức mẫu', ()=>{
  const now=at(2026,11,3,20,0);
  const {state,ritual}=buildSample(now);
  const before=JSON.stringify([state,ritual]);
  const st=ND.daoState(state,ritual,now);
  ND.stateLine(st,state,ritual,{ui:ND.freshUi(),now});
  for(const b of CD.recentBones(state,ritual,now))ND.daySentence(state,ritual,b.day);
  ND.habitOf(ritual,now);ND.repeatCandidate(state,ritual,now);
  assert.equal(JSON.stringify([state,ritual]),before);
});
