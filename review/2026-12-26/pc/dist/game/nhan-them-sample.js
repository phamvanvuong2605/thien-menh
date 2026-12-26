import {fresh,apply} from './engine.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today,shiftDay} from './tasks.js';
import {avatars} from './content.js';
export function nhanThemSample(now=new Date()){
 const at=new Date(now);at.setHours(9,0,0,0);const day=today(at),d2=shiftDay(day,1);
 let state=apply(fresh(),{type:'create',name:'Lữ khách · Nhận việc',avatar:avatars[0]},at).state;
 state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 state.thuXa={sample:{day,minute:540},protectedId:'',receiveSample:true};
 const ids=['nt-goal','nt-g'];
 state=apply(state,{type:'plan-project',data:{title:'Hoàn thiện mục tiêu',target:4,unit:'bước',step:'G · Hoàn tất tài liệu mục tiêu',contribution:1,field:'Công việc',minutes:60}},at,()=>ids.shift()).state;
 let g=state.tasks.find(t=>t.id==='nt-g');
 state=apply(state,{type:'edit',id:g.id,data:{...g,start:d2,due:d2,dueTime:'10:30'}},at).state;
 for(const [id,title,minutes,date,time] of [['nt-a','A · Rà hồ sơ',45,day,'10:00'],['nt-hen','Hẹn cố định · Gặp nhóm',30,d2,'09:30']])
  state=apply(state,{type:'add',data:captureTask(title,{minutes,start:date,due:date,dueTime:time},at)},at,()=>id).state;
 const cm=(a,date)=>state=apply(state,{...a,day:date,stamp:snapshotPlan(state,date,at).stamp},at).state;
 cm({type:'cm-windows',windows:[{start:540,end:600}]},day);
 cm({type:'cm-windows',windows:[{start:540,end:630}]},d2);
 cm({type:'cm-block',id:'nt-hen',start:540,end:570},d2);
 return {state,day};
}
