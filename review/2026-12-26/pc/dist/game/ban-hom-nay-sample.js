import {apply,fresh} from './engine.js';
import {avatars} from './content.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today} from './tasks.js';
export function boardSample(now=new Date()){
 const day=today(now),at=new Date(now);at.setHours(9,0,0,0);
 let state=apply(fresh(),{type:'create',name:'Lữ khách · Bàn mẫu',avatar:avatars[0]},at).state;
 state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 state.banHomNaySample=day;
 const ids=['bhn-goal','bhn-print'];
 state=apply(state,{type:'plan-project',data:{title:'Hoàn thiện bộ hồ sơ',target:4,unit:'bước',step:'Gửi bản in',contribution:1,field:'Công việc',minutes:60}},at,()=>ids.shift()).state;
 const t=state.tasks.find(x=>x.id==='bhn-print');
 state=apply(state,{type:'edit',id:t.id,data:{...t,due:day,dueTime:'10:00',priority:'Cao'}},at).state;
 const add=(id,title,minutes,priority,dueTime)=>state=apply(state,{type:'add',data:captureTask(title,{minutes,priority,start:day,due:dueTime?day:'',dueTime},at)},at,()=>id).state;
 add('bhn-review','Rà hồ sơ',180,'Cao','14:00');
 add('bhn-drawing','Hoàn thiện bản vẽ',180,'Cao','14:00');
 add('bhn-letter','Soạn thư',120,'Vừa','17:00');
 add('bhn-study','Học chuyên đề',180,'Vừa','');
 add('bhn-material','Chuẩn bị tài liệu',120,'Vừa','');
 add('bhn-call1','Hẹn cố định · Gọi nhóm',60,'Vừa','11:00');
 add('bhn-call2','Hẹn cố định · Gặp đối tác',60,'Vừa','15:00');
 const commit=a=>state=apply(state,{...a,day,stamp:snapshotPlan(state,day,at).stamp},at).state;
 commit({type:'cm-windows',windows:[{start:540,end:1020}]});
 commit({type:'cm-block',id:'bhn-call1',start:600,end:660});
 commit({type:'cm-block',id:'bhn-call2',start:840,end:900});
 return {state,day};
}
