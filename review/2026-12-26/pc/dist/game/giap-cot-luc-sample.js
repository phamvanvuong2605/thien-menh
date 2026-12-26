import {apply,fresh} from './engine.js';
import {avatars} from './content.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {boardOptions,boardKey} from './ban-hom-nay.js';
import {today,shiftDay} from './tasks.js';
// Explicit fresh fictional chronology, with actual native planning/completion
// actions, not an invented diary, focus time, or inference about the player.
export function giapCotLucSample(now=new Date()){
 const cur=new Date(now);cur.setHours(9,0,0,0);const date=n=>{const d=new Date(cur);d.setDate(d.getDate()+n);return d;};
 const d0=date(-4);const day=today(cur);let s=apply(fresh(),{type:'create',name:'Lữ khách · Dấu lựa chọn',avatar:avatars[0]},d0).state;
 s.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 const go=(a,d,id=()=>crypto.randomUUID())=>{s=apply(s,a,d,id).state;};
 const ids=['gcl-goal','gcl-g1'];go({type:'plan-project',data:{title:'Hoàn thiện bộ hồ sơ mẫu',target:5,unit:'bước',step:'Bước hồ sơ 1',contribution:1,field:'Công việc',minutes:40}},d0,()=>ids.shift());
 let first=s.tasks.find(t=>t.id==='gcl-g1');go({type:'edit',id:first.id,data:{...first,due:today(d0),dueTime:''}},d0);
 go({type:'gcl-opt-in',goal:'gcl-goal',consent:'yes'},d0);s.giapCotLuc.demo=true;
 const child=(i,d)=>go({type:'add',data:{...captureTask('Bước hồ sơ '+i,{minutes:40,start:today(d),due:today(d)},d),goal:'gcl-goal',flow:'fixed',contribution:1}},d,()=> 'gcl-g'+i);
 const other=(i,d)=>go({type:'add',data:captureTask('Việc phát sinh '+i,{minutes:40,start:today(d)},d)},d,()=> 'gcl-other-'+i);
 const windows=d=>go({type:'cm-windows',day:today(d),stamp:snapshotPlan(s,today(d),d).stamp,windows:[{start:540,end:580}]},d);
 for(let i=1;i<=4;i++){
  const d=date(i-5);if(i===2||i===3)go({type:'complete',id:'gcl-g'+(i-1)},d);
  if(i!==1)child(i,d);other(i,d);windows(d);
  const view=boardOptions(s,d),pick=view.options.find(o=>o.blocks.some(b=>b.id==='gcl-other-'+i)&&!o.blocks.some(b=>b.id==='gcl-g'+i));
  if(!pick||view.solution.truncated)throw Error('Không dựng được lựa chọn mẫu.');
  go({type:'bhn-apply',day:today(d),stamp:view.stamp,key:boardKey(pick.blocks),start:false},d);
  go({type:'complete',id:'gcl-other-'+i},d);
  if(i===3)go({type:'complete',id:'gcl-g3'},d);
 }
 // One new competing choice today: can protect the next important step by
 // explicit preview only; the four previous choices are fictional evidence.
 child(5,cur);other(5,cur);windows(cur);s.thuXa={...s.thuXa,sample:{day,minute:540},protectedId:''};
 return {state:s,day};
}

// Fictional comparison: five actual omitted decisions, with three distinct
// outcomes, an unknown and an undone choice. A sixth native choice keeps the
// goal step, so it must never appear as an omitted decision.
export function gclCompareSample(now=new Date()){
 const cur=new Date(now);cur.setHours(16,0,0,0);const date=n=>{const d=new Date(cur);d.setDate(d.getDate()+n);return d;};
 const d0=date(-9),day=today(cur),tom=shiftDay(day,1);let s=apply(fresh(),{type:'create',name:'Lữ khách · So hai lịch',avatar:avatars[0]},d0).state;
 s.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 const go=(a,d,id=()=>crypto.randomUUID())=>{s=apply(s,a,d,id).state;};
 const ids=['gcl-goal','gcl-g1'];go({type:'plan-project',data:{title:'Hoàn thiện bộ hồ sơ mẫu',target:10,unit:'bước',step:'Bước hồ sơ 1',contribution:1,field:'Công việc',minutes:40}},d0,()=>ids.shift());
 go({type:'edit',id:'gcl-g1',data:{...s.tasks.find(t=>t.id==='gcl-g1'),due:today(d0),dueTime:''}},d0);
 go({type:'gcl-opt-in',goal:'gcl-goal',consent:'yes'},d0);s.giapCotLuc.demo=true;
 const child=(i,d,due=today(d),minutes=40,dueTime='')=>go({type:'add',data:{...captureTask('Bước hồ sơ '+i,{minutes,start:today(d),due,dueTime},d),goal:'gcl-goal',flow:'fixed',contribution:1}},d,()=> 'gcl-g'+i);
 const other=(i,d,minutes=40,dueTime='')=>go({type:'add',data:captureTask('Việc phát sinh '+i,{minutes,start:today(d),...(dueTime?{due:today(d),dueTime}:{})},d)},d,()=> 'gcl-other-'+i);
 const windows=(d,day=today(d),start=960,end=1000)=>go({type:'cm-windows',day,stamp:snapshotPlan(s,day,d).stamp,windows:[{start,end}]},d);
 const pick=(i,d,kept)=>{
  const v=boardOptions(s,d),selected='gcl-'+(kept?'g':'other-')+i;
  const plan=v.options.find(o=>o.blocks.some(b=>b.id===selected)&&!o.blocks.some(b=>b.id==='gcl-'+(kept?'other-':'g')+i));
  if(!plan||v.solution.truncated)throw Error('Không dựng được nhánh mẫu '+i);
  go({type:'bhn-apply',day:today(d),stamp:v.stamp,key:boardKey(plan.blocks),start:false},d);
 };
 // two delayed completions, one early completion, one pending, one undone.
 for(const [i,offset,outcome] of [[1,-9,'late'],[2,-7,'late'],[3,-5,'early'],[4,-3,'unknown'],[5,-2,'undone'],[6,-1,'kept']]){
  const d=date(offset);
  if(i!==1)child(i,d,outcome==='early'?today(date(offset+2)):today(d));
  other(i,d);windows(d);pick(i,d,outcome==='kept');
  if(outcome==='undone'){
   go({type:'bhn-undo',day:today(d)},d);
   go({type:'complete',id:'gcl-other-'+i},d);
  }else if(outcome==='kept'){
   go({type:'complete',id:'gcl-g'+i},d);
   go({type:'complete',id:'gcl-other-'+i},d);
  }else{
   go({type:'complete',id:'gcl-other-'+i},d);
   if(outcome==='late'||outcome==='early')go({type:'complete',id:'gcl-g'+i},date(offset+1));
  }
 }
 child(7,cur,tom,25,'09:30');other(7,cur,40,'17:00');windows(cur,day,960,1020);windows(cur,tom,540,570);
 s.thuXa={...s.thuXa,sample:{day,minute:960},protectedId:''};
 return {state:s,day};
}
