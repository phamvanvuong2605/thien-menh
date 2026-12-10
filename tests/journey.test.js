import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {character} from '../game/character.js';
import {LEGACY_BACKUP,PRE_GROVE_BACKUP,SAVE_KEY,decode,restore,write} from '../game/storage.js';
import {available,current,dayDate,progressOf} from '../game/tasks.js';
import {taskLimits} from '../game/economy.js';

const monday='2026-11-23', tuesday='2026-11-24', wednesday='2026-11-25';
function session(){
  let index=0,s=apply(fresh(),{type:'create',name:'Kha',avatar:'Thanh Vân'}).state;
  const send=(type,fields={},date=monday)=>{
    const result=apply(s,{...fields,type},dayDate(date),()=> 'ref-'+(++index));
    s=decode(JSON.stringify(result.state));
    return s;
  };
  const add=(data,date)=>send('add',{data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1,...data}},date).tasks.at(-1).id;
  return {state:()=>s,send,add,task:id=>s.tasks.find(t=>t.id===id)};
}

test('nâng bản lưu 0.2.6 giữ lần hoàn thành, trang bị và bản gốc',()=>{
  const g=session(),id=g.add({period:'once'});
  g.send('complete',{id});
  g.send('equip',{id:'sword'});
  const before=g.state(), task=g.task(id);
  const raw=JSON.stringify({...before,version:1,tasks:[{
    id,progress:0,title:task.title,notes:'',field:task.field,period:'once',priority:task.priority,
    difficulty:task.difficulty,target:1,start:'',due:''
  }]});
  const next=decode(raw);
  assert.equal(next.version,2);
  assert.deepEqual(character(next),character(before));
  assert.equal(next.equipped.weapon,'sword');
  assert.equal(next.tasks[0].id,id);
  const data=new Map([[SAVE_KEY,raw]]);
  const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  assert.equal(restore(storage,raw).version,2);
  assert.equal(data.get(LEGACY_BACKUP),raw);
  write(storage,next);
  assert.equal(data.get(LEGACY_BACKUP),raw);
  const fullData=new Map([[SAVE_KEY,raw]]);
  const quotaStorage={
    getItem:k=>fullData.get(k)??null,
    setItem:(k,v)=>{
      if(k===LEGACY_BACKUP){const err=new Error('full');err.name='QuotaExceededError';throw err;}
      fullData.set(k,v);
    }
  };
  write(quotaStorage,next);
  assert.equal(JSON.parse(fullData.get(SAVE_KEY)).version,2);
  assert.equal(fullData.has(LEGACY_BACKUP),false);
  const groveRaw=JSON.stringify(before);
  const groveData=new Map([[SAVE_KEY,groveRaw]]);
  const groveQuotaStorage={
    getItem:k=>groveData.get(k)??null,
    setItem:(k,v)=>{
      if(k===PRE_GROVE_BACKUP){const err=new Error('full');err.name='QuotaExceededError';throw err;}
      groveData.set(k,v);
    }
  };
  write(groveQuotaStorage,{...before,groveBattle:{id:'g1'}});
  assert.equal(JSON.parse(groveData.get(SAVE_KEY)).groveBattle.id,'g1');
  assert.equal(groveData.has(PRE_GROVE_BACKUP),false);
});
test('lịch ngày, thứ, tháng và cách ngày theo lịch địa phương',()=>{
  const g=session(),byDay=g.add({period:'weekdays',weekdays:[1,3],mode:'count',target:5});
  assert.equal(available(g.task(byDay),dayDate(tuesday),g.state()),false);
  g.send('complete',{id:byDay,amount:2});
  assert.equal(progressOf(g.state(),g.task(byDay),dayDate(monday)),2);
  assert.equal(progressOf(g.state(),g.task(byDay),dayDate(wednesday)),0);
  g.send('complete',{id:byDay,amount:5},wednesday);
  assert.throws(()=>g.send('complete',{id:byDay,amount:1},wednesday),/đã hoàn thành/);
  g.send('undo',{id:byDay},wednesday);
  assert.equal(progressOf(g.state(),g.task(byDay),dayDate(wednesday)),0);
  const every=g.add({period:'interval',repeatEvery:2});
  assert.throws(()=>g.send('complete',{id:every},tuesday));
  g.send('complete',{id:every},wednesday);
  const monthly=g.add({period:'monthly'});
  g.send('complete',{id:monthly});
  assert.throws(()=>g.send('complete',{id:monthly},wednesday));
  g.send('complete',{id:monthly},'2026-12-01');
  assert.ok(current(g.state(),g.task(monthly),dayDate('2026-12-20')));
});
test('bỏ qua, lên lịch nghỉ, tạm dừng và sao chép giữ XP',()=>{
  const g=session(),id=g.add({});
  g.send('complete',{id});
  const xp=character(g.state()).xp;
  g.send('skip',{id},tuesday);
  assert.throws(()=>g.send('complete',{id},tuesday));
  g.send('skip',{id},tuesday);
  g.send('pause',{id},tuesday);
  assert.throws(()=>g.send('complete',{id},wednesday));
  g.send('pause',{id},wednesday);
  g.send('rest-plan',{from:wednesday,to:'2026-11-27'});
  assert.throws(()=>g.send('complete',{id},wednesday));
  g.send('rest-remove',{from:wednesday,to:'2026-11-27'});
  const copy=g.send('copy',{id},wednesday).tasks.at(-1);
  assert.notEqual(copy.id,id);
  assert.equal(progressOf(g.state(),copy,dayDate(wednesday)),0);
  assert.equal(character(g.state()).xp,xp);
});
test('góp mục tiêu, mốc tự động và hoàn tác không nhân đôi khoản thưởng',()=>{
  const g=session();
  const goal=g.add({period:'long',mode:'minutes',target:100,horizon:'quarter',milestones:[10,25,50,75],difficulty:3});
  assert.equal(g.task(goal).due,'2026-12-31');
  const child=g.add({mode:'minutes',target:30,goal,contribution:30});
  g.send('complete',{id:child,amount:15});
  assert.equal(progressOf(g.state(),g.task(goal)),0);
  g.send('complete',{id:child,amount:15});
  assert.equal(progressOf(g.state(),g.task(goal)),30);
  assert.equal(character(g.state()).xp,25);
  assert.equal(current(g.state(),g.task(child),dayDate(monday)).xp,0);
  g.send('complete',{id:goal,amount:70});
  assert.equal(character(g.state()).xp,100);
  g.send('undo',{id:child});
  assert.equal(progressOf(g.state(),g.task(goal)),70);
  assert.equal(character(g.state()).xp,50);
  g.send('complete',{id:child,amount:15});
  assert.equal(character(g.state()).xp,100);
  assert.throws(()=>g.send('complete',{id:child,amount:30}));
  g.send('delete',{id:goal});
  assert.equal(g.task(child).goal,'');
  assert.equal(character(g.state()).xp,100);
});
test('kiểu tỷ lệ, bước con, nhóm riêng và trần thưởng',()=>{
  const g=session();
  const custom=g.send('group',{name:'Đàn tranh',attribute:'Ý chí'}).groups[0].id;
  const steps=g.add({period:'once',mode:'steps',steps:['Đoạn đầu','Cả bài'],group:custom});
  g.send('step',{id:steps,i:0});
  g.send('step',{id:steps,i:1});
  assert.equal(character(g.state()).attributes['Ý chí'],2);
  g.send('undo',{id:steps});
  assert.deepEqual(g.task(steps).checked,[0]);
  const percent=g.add({period:'long',mode:'percent',target:80,milestones:[50]});
  assert.equal(g.task(percent).target,100);
  g.send('complete',{id:percent,amount:50});
  for(let i=0;i<16;i++)g.send('complete',{id:g.add({difficulty:4})});
  assert.equal(character(g.state()).xp,taskLimits.xp);
  assert.equal(character(g.state()).stone,taskLimits.stone);
  assert.equal(character(g.state()).spirit,taskLimits.spirit);
  assert.equal(Object.values(g.state().grants).filter(row=>row.attribute).length,taskLimits.attributes);
  g.send('diary',{text:'Hôm nay giữ nhịp.'});
  assert.equal(g.state().diary[monday],'Hôm nay giữ nhịp.');
});

test('thống kê tuần trừ lượt nghỉ, tổng kết tách kế hoạch khỏi thời gian đã tập trung',async()=>{
  const {dailySummary,weeklySummary,history}=await import('../game/journey-stats.js');
  const g=session(),habit=g.add({period:'daily',minutes:20});
  g.send('complete',{id:habit});
  g.send('rest-plan',{from:tuesday,to:tuesday},tuesday);
  g.send('focusStart',{minutes:60,client:'tab'});
  // A completed focus session keeps its actual chosen duration in the grant.
  const timer=g.state().timer;
  const end=new Date(timer.end);
  const review=apply(g.state(),{type:'tick',id:timer.id,client:'tab'},end).state;
  const finished=apply(review,{type:'focusConfirm',id:timer.id,extra:60},end).state;
  const summary=dailySummary(finished,dayDate(monday));
  assert.equal(summary.completed.length,1);
  assert.equal(summary.focus,60);
  assert.equal(summary.xp,67);
  assert.equal(summary.attributes['Trí tuệ'],1);
  const week=weeklySummary(finished,dayDate(wednesday));
  assert.deepEqual([week.done,week.total],[1,2]);
  assert.deepEqual(week.days.map(row=>row.done),[1,0,0]);
  g.send('delete',{id:habit},wednesday);
  assert.equal(history(g.state()).find(row=>row.type==='task').title,'Đọc sách');
});

test('sổ có sáu trang, lịch nghỉ và mẫu nhập nhóm riêng',async()=>{
  const {tasks,journeyTabs}=await import('../ui/journey.js');
  const {taskForm}=await import('../ui/journey-forms.js');
  const g=session();
  const goal=g.add({period:'long',mode:'percent',horizon:'month',milestones:[50]});
  g.add({period:'monthly',mode:'minutes',target:5,goal,contribution:50,title:'Xem bảng tiến độ'});
  const overview=tasks(g.state(),'goals',dayDate(monday));
  for(const label of Object.values(journeyTabs))assert.ok(overview.includes(label));
  assert.match(overview,/50 %/);
  assert.match(tasks(g.state(),'habits',dayDate(monday)),/Xem bảng tiến độ/);
  assert.match(tasks(g.state(),'journal',dayDate(monday)),/Tổng kết hôm nay/);
  assert.match(taskForm({},g.state()),/Đóng góp cho mục tiêu/);
});
