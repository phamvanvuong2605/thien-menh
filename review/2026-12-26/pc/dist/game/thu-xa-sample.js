import {apply,fresh} from './engine.js';
import {boardOptions,boardKey} from './ban-hom-nay.js';
import {captureTask} from './tu-than-planning.js';
import {avatars} from './content.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today} from './tasks.js';
export function thuXaSample(now=new Date()){
 const day=today(now),at=new Date(now);at.setHours(9,0,0,0);
 let state=apply(fresh(),{type:'create',name:'Lữ khách · Thủ Xả',avatar:avatars[0]},at).state;
 state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
 state.thuXa={sample:{day,minute:540},protectedId:''};
 for(const [id,title,minutes,dueTime] of [['tx-a','A · Rà hồ sơ',40,'09:45'],['tx-b','B · Hoàn thiện bản vẽ',35,'10:00'],['tx-c','C · Gửi tổng hợp',20,'10:00']]){
  state=apply(state,{type:'add',data:captureTask(title,{minutes,priority:'Vừa',start:day,due:day,dueTime},at)},at,()=>id).state;
 }
 state=apply(state,{type:'cm-windows',day,windows:[{start:540,end:600}],stamp:snapshotPlan(state,day,at).stamp},at).state;
 return {state,day};
}

// A separate, explicitly fabricated sample profile for immediate review. Never merges into user data.
export function thuXaDisruptionSample(now=new Date()){
 const {state:initial,day}=thuXaSample(now),at=new Date(now);at.setHours(9,0,0,0);
 const client='tx-demo-client';let s=initial;
 const commit=(a,d=at)=>{s=apply(s,a,d).state;};
 commit({type:'bhn-protect',id:'tx-a'});
 const pick=boardOptions(s,at),choice=pick.options.find(o=>o.blocks.some(b=>b.id==='tx-a')&&o.blocks.some(b=>b.id==='tx-c'));
 if(!choice)throw Error('Không dựng được tình huống mẫu.');
 commit({type:'bhn-apply',key:boardKey(choice.blocks),stamp:pick.stamp,day,start:true,client});
 let wall=new Date(at);
 // Synthetic time advances via legitimate native checkpoints, not by moving the sample clock.
 for(let i=0;i<60;i++){
  wall=new Date(+wall+10000);commit({type:'focusPause',id:s.timer.id,client},wall);
  if(i!==59)commit({type:'focusResume',id:s.timer.id,client},wall);
 }
 commit({type:'focusEnd',id:s.timer.id,client},wall);
 commit({type:'focusConfirm',id:s.timer.id,extra:0,cut:0,next:''},wall);
 commit({type:'bhn-clock',clock:'09:10'},wall);
 s.thuXa.disruptionSeed=true;
 commit({type:'bhn-disruption-preview',title:'Hẹn phát sinh',from:'09:20',to:'09:30'},wall);
 return {state:s,day};
}
