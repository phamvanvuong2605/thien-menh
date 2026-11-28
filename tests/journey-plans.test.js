import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {character} from '../game/character.js';
import {decode} from '../game/storage.js';
import {available,current,dayDate,progressOf} from '../game/tasks.js';
import {workHistory} from '../game/journey-work.js';
import {tasks} from '../ui/journey.js';
import {taskFormValues} from '../ui/journey-forms.js';
import {planDetails} from '../ui/journey-plans.js';

const week='2026-11-23',monday=dayDate(week),next=dayDate('2026-11-30');
function game(){
  let index=0;
  let s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},monday).state;
  const act=(type,fields={},d=monday)=>{
    const result=apply(s,{type,...fields},d,()=> 'plan-'+(++index));
    s=decode(JSON.stringify(result.state));
    return result.message;
  };
  const task=id=>s.tasks.find(t=>t.id===id);
  return {act,task,state:()=>s,
    add:(data,d)=>{act('add',{data:{title:'Rèn luyện',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1,...data}},d);return s.tasks.at(-1).id;},
    progress:(id,d=monday)=>progressOf(s,task(id),d)};
}
function study(g){
  const annual=g.add({title:'Học 100 giờ',period:'long',horizon:'year',mode:'minutes',displayUnit:'hours',
    target:6000,milestones:[60,600,1500,3000,4500],difficulty:3});
  const weekly=g.add({title:'Học 10 giờ tuần này',period:'weekly',mode:'minutes',displayUnit:'hours',target:600,weekStart:week,goal:annual,flow:'actual'});
  const daily=g.add({title:'Học 60 phút',mode:'minutes',target:60,goal:weekly,flow:'actual'});
  return {annual,weekly,daily};
}
test('một lần ghi theo phút cập nhật ngày, tuần, năm, và chỉ trao thưởng ở đích',()=>{
  const g=game(),{annual,weekly,daily}=study(g);
  g.act('complete',{id:daily,amount:25});
  assert.deepEqual([daily,weekly,annual].map(id=>g.progress(id)),[25,25,25]);
  g.act('complete',{id:daily,amount:35});
  assert.deepEqual([daily,weekly,annual].map(id=>g.progress(id)),[60,60,60]);
  assert.equal(current(g.state(),g.task(daily),monday).xp,0);
  assert.equal(character(g.state()).xp,1);
  assert.equal(workHistory(g.state(),g.task(weekly),monday).length,2);
  assert.equal(workHistory(g.state(),g.task(annual),monday).at(-1).value,25);
  assert.equal(g.progress(weekly,next),0);
  const detail=planDetails(g.state(),g.task(annual),undefined,monday);
  assert.match(detail,/Học 60 phút/);
  assert.match(detail,/Đã nhận 1 EXP/);
});

test('Bế quan ghi phút đã xác nhận qua đúng chuỗi và giữ lịch sử khi hoàn tác',()=>{
  const g=game(),{annual,weekly,daily}=study(g);
  const t=new Date(monday);
  g.act('focusStart',{minutes:60,task:daily,client:'study-tab'},t);
  for(let i=1;i<=60;i++)g.act('tick',{id:g.state().timer.id,client:'study-tab'},new Date(+t+i*60000));
  g.act('focusConfirm',{id:g.state().timer.id,client:'study-tab'},new Date(+t+60*60000));
  const state=g.state(),receipt=state.journeyWork[0];
  assert.equal(receipt.source,'focus');
  assert.deepEqual([daily,weekly,annual].map(id=>g.progress(id)),[60,60,60]);
  assert.equal(state.seconds,3600);
  assert.equal(character(state).xp,1);
  g.act('undoWork',{id:receipt.id});
  assert.deepEqual([daily,weekly,annual].map(id=>g.progress(id)),[0,0,0]);
  assert.equal(character(g.state()).xp,0);
  assert.equal(g.state().seconds,3600);
  assert.equal(workHistory(g.state(),g.task(annual),monday)[0].remaining,0);
});
test('đổi và gỡ liên kết chỉ áp dụng lần ghi tiếp theo, đích cũ vẫn có thể hoàn tác',()=>{
  const g=game(),{annual,weekly,daily}=study(g);
  const other=g.add({title:'Đích mới',period:'long',mode:'minutes',target:210,milestones:[30,60]});
  g.act('complete',{id:daily,amount:30});
  const first=g.state().journeyWork[0];
  g.act('edit',{id:daily,data:{...g.task(daily),goal:other,flow:'actual'}});
  g.act('complete',{id:daily,amount:30});
  assert.deepEqual([annual,weekly,other].map(id=>g.progress(id)),[30,30,30]);
  g.act('undoWork',{id:first.id});
  assert.deepEqual([daily,annual,weekly,other].map(id=>g.progress(id)),[30,0,0,30]);
  g.act('edit',{id:daily,data:{...g.task(daily),goal:''}});
  assert.equal(g.task(daily).flow,undefined);
  assert.throws(()=>g.act('edit',{id:weekly,data:{...g.task(weekly),goal:weekly}}),/cấp cao hơn/);
});
test('tuần cũ còn tiến độ, chuyển phần còn lại tạo chỉ tiêu mới và giữ tài nguyên',()=>{
  const g=game(),id=g.add({title:'Đi bộ',period:'weekly',mode:'count',unit:'lần',target:5,weekStart:week});
  g.act('complete',{id,amount:2});
  assert.equal(g.progress(id,next),0);
  assert.equal(available(g.task(id),next,g.state()),false);
  assert.throws(()=>g.act('carryWeek',{id,week}),/tuần đã kết thúc/);
  g.act('carryWeek',{id,week},next);
  const copy=g.state().tasks.at(-1);
  assert.equal(copy.weekStart,'2026-11-30');
  assert.equal(copy.target,3);
  assert.equal(g.progress(id),2);
  assert.equal(g.progress(copy.id,next),0);
  assert.equal(character(g.state()).xp,0);
  assert.throws(()=>g.act('copyWeek',{id,week},next),/Đã có bản sao/);
  g.act('complete',{id:copy.id,amount:3},next);
  assert.equal(character(g.state()).xp,25);
  assert.match(tasks(g.state(),'week',next,{week}),/2 \/ 5 lần/);
  assert.match(tasks(g.state(),'week',next,{week}),/Đã kết thúc/);
});

test('các khung dài hạn, cột mốc bằng giờ và CTA trống dùng dữ liệu thật',()=>{
  const blank=game();
  assert.match(tasks(blank.state(),'goals',monday),/Thêm mục tiêu dài hạn/);
  assert.match(tasks(blank.state(),'week',monday),/Thêm nhiệm vụ tuần/);
  const form=new Map(Object.entries({title:'Học 100 giờ',period:'long',horizon:'multi',mode:'minutes',displayUnit:'hours',
    target:'100',milestones:'10, 25, 50, 75, 100',reason:'Đọc độc lập'}));
  form.getAll=()=>[];
  const data=taskFormValues(form,true),id=blank.add(data);
  assert.equal(data.target,6000);
  assert.deepEqual(data.milestones,[600,1500,3000,4500,6000]);
  assert.equal(blank.task(id).due,'2028-12-31');
  const open=blank.add({title:'Tập đàn',period:'long',mode:'count',target:30,horizon:'open',due:'2026-12-31'});
  assert.equal(blank.task(open).due,'');
  assert.match(tasks(blank.state(),'goals',monday,{filter:'multi'}),/0 \/ 100 giờ/);
  assert.doesNotMatch(tasks(blank.state(),'goals',monday,{filter:'multi'}),/Tập đàn/);
});
test('không nhận thưởng trùng ở tuần trung gian khi nhiều việc đến cùng đích',()=>{
  const g=game();
  const long=g.add({period:'long',mode:'count',target:6,unit:'lần',milestones:[2,4,6]});
  const weekly=g.add({period:'weekly',mode:'count',target:2,unit:'lần',weekStart:week,goal:long,flow:'actual'});
  const daily=g.add({period:'daily',mode:'count',target:2,unit:'lần',goal:weekly,flow:'actual'});
  g.act('complete',{id:daily,amount:2});
  assert.equal(g.progress(weekly),2);
  assert.equal(g.progress(long),2);
  assert.equal(current(g.state(),g.task(weekly),monday).xp,0);
  assert.equal(current(g.state(),g.task(daily),monday).xp,0);
  g.act('complete',{id:daily,amount:2},dayDate('2026-11-24'));
  assert.equal(g.progress(long),4);
  assert.equal(Object.values(g.state().grants).filter(grant=>grant.xp>0).length,2);
  const malformed=structuredClone(g.state());
  malformed.journeyWork[0].links.push(malformed.journeyWork[0].links[0]);
  assert.throws(()=>decode(JSON.stringify(malformed)),/không hợp lệ/);
});

test('hoàn tác một phần của việc góp khi hoàn thành thu hồi cả đóng góp cố định',()=>{
  const g=game(),weekly=g.add({period:'weekly',mode:'count',unit:'lần',target:3,weekStart:week});
  const daily=g.add({mode:'count',target:4,goal:weekly,flow:'fixed',contribution:2});
  g.act('complete',{id:daily,amount:2});
  const first=g.state().journeyWork[0];
  g.act('complete',{id:daily,amount:2});
  assert.equal(g.progress(weekly),2);
  g.act('undoWork',{id:first.id});
  assert.equal(g.progress(daily),2);
  assert.equal(g.progress(weekly),0);
  g.act('complete',{id:daily,amount:2});
  assert.equal(g.progress(weekly),2);
  assert.equal(character(g.state()).xp,0);
});

test('bản sao khôi phục trước khi ghi biểu mẫu mới được giữ đúng một lần',async()=>{
  const {PRE_PLANS_BACKUP,SAVE_KEY,write}=await import('../game/storage.js');
  const g=game(),data=new Map();
  const storage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
  g.add({title:'Việc cũ'});
  write(storage,g.state());
  const prior=data.get(SAVE_KEY);
  const {weekly}=study(g);
  write(storage,g.state());
  assert.equal(data.get(PRE_PLANS_BACKUP),prior);
  g.act('complete',{id:weekly,amount:60});
  write(storage,g.state());
  assert.equal(data.get(PRE_PLANS_BACKUP),prior);
});
