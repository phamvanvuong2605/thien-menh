import {fresh,apply} from './engine.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today} from './tasks.js';
import {avatars} from './content.js';
export function giuNgaSample(now=new Date()){
 const at=new Date(now);at.setHours(9,0,0,0);const day=today(at);
 let state=apply(fresh(),{type:'create',name:'Lữ khách · Giữ ngả',avatar:avatars[0]},at).state;
 state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 state.thuXa={sample:{day,minute:540},protectedId:''};
 for(const [id,title,minutes] of [['gn-a','A · Rà hồ sơ',40],['gn-b','B · Hoàn thiện bản vẽ',35],['gn-c','C · Gửi tổng hợp',20]]){
  state=apply(state,{type:'add',data:captureTask(title,{minutes,priority:'Vừa',start:day,due:day,dueTime:'10:00'},at)},at,()=>id).state;
 }
 state=apply(state,{type:'cm-windows',day,windows:[{start:540,end:600}],stamp:snapshotPlan(state,day,at).stamp},at).state;
 return {state,day};
}

export function giuNgaSplitSample(now=new Date()){
 const at=new Date(now);at.setHours(8,0,0,0);const day=today(at);
 let state=apply(fresh(),{type:'create',name:'Lữ khách · Giữ ngả',avatar:avatars[0]},at).state;
 state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 state.thuXa={sample:{day,minute:480},protectedId:''};
 for(const [id,title,minutes,dueTime] of [['gn-a','A · Rà hồ sơ',25,'09:00'],['gn-b','B · Hoàn thiện bản vẽ',22,'09:00'],['gn-c','C · Gửi tổng hợp',15,'09:00'],['gn-h','Hẹn',5,'08:50']]){
  state=apply(state,{type:'add',data:captureTask(title,{minutes,priority:'Vừa',start:day,due:day,dueTime},at)},at,()=>id).state;
 }
 state=apply(state,{type:'cm-windows',day,windows:[{start:480,end:540}],stamp:snapshotPlan(state,day,at).stamp},at).state;
 state=apply(state,{type:'cm-block',day,id:'gn-h',start:525,end:530,stamp:snapshotPlan(state,day,at).stamp},at).state;
 return {state,day};
}
