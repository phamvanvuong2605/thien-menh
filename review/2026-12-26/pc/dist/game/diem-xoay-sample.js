import {apply,fresh} from './engine.js';
import {captureTask} from './tu-than-planning.js';
import {avatars} from './content.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today} from './tasks.js';
export function dxSample(client,now=new Date()){
 const day=today(now),at=new Date(now);at.setHours(0,0,0,0);
 let s=apply(fresh(),{type:'create',name:'Lữ khách · Điểm Xoay',avatar:avatars[0]},at).state;
 s.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 s.diemXoay={sample:{day,minute:780}};
 const add=(id,title,minutes,dueTime)=>s=apply(s,{type:'add',data:captureTask(title,{minutes,priority:'Vừa',start:day,due:dueTime?day:'',dueTime},at)},at,()=>id).state;
 add('dx-letter','Soạn thư',30,'');
 add('dx-dossier','Rà hồ sơ',45,'14:00');
 add('dx-meeting','Hẹn cố định · Gặp nhóm',60,'15:00');
 const cm=a=>s=apply(s,{...a,day,stamp:snapshotPlan(s,day,at).stamp},at).state;
 cm({type:'cm-windows',windows:[{start:0,end:1020}]});
 cm({type:'cm-block',id:'dx-meeting',start:840,end:900});
 s=apply(s,{type:'focusStart',task:'dx-letter',mode:'continuous',minutes:30,client},now).state;
 return {state:s,day};
}
