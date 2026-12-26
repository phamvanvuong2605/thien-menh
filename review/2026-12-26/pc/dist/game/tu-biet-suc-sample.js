import {fresh,apply} from './engine.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {today} from './tasks.js';
import {avatars} from './content.js';
export function tuBietSucSample(now=new Date()){
 const at=new Date(now);at.setHours(9,0,0,0);const day=today(at);
 let s=apply(fresh(),{type:'create',name:'Lữ khách · Tự biết sức',avatar:avatars[0]},at).state;
 s.restoreEpoch=crypto.randomUUID().replaceAll('-','');s.thuXa={sample:{day,minute:540},protectedId:''};
 const go=(a,d=at,id=()=>crypto.randomUUID())=>{s=apply(s,a,d,id).state;};
 go({type:'tbs-opt-in',consent:'yes',group:'Rà bộ hồ sơ tương đương'});
 s.tuBietSuc.demo=true;
 for(const [i,planned,actual] of [[1,45,65],[2,45,70],[3,45,75],[4,45,80],[5,45,72],[6,50,78]]){
   const old=new Date(at);old.setDate(old.getDate()-7+i);old.setHours(9,0,0,0);
   const id='tbs-hist-'+i;
   go({type:'add',data:captureTask('Hồ sơ mẫu '+i,{minutes:planned,start:today(old)},old)},old,()=>id);
   go({type:'tbs-enroll',id,consent:'yes'},old);
   const client='tbs-demo';
   go({type:'focusStart',task:id,mode:'continuous',minutes:Math.min(120,actual),client},old);
   let wall=old;
   // Proven native elapsed receipt, explicit demonstration only.
   for(let j=0;j<actual*6;j++){
     wall=new Date(+wall+10000);go({type:'focusPause',id:s.timer.id,client},wall);
     if(j!==actual*6-1)go({type:'focusResume',id:s.timer.id,client},wall);
   }
   go({type:'focusEnd',id:s.timer.id,client},wall);
   go({type:'focusConfirm',id:s.timer.id,extra:0,cut:0,next:''},wall);
   go({type:'complete',id},wall);
   go({type:'tbs-confirm',id,consent:'yes'},wall);
 }
 go({type:'add',data:captureTask('A · Rà hồ sơ mới',{minutes:45,start:day,due:day,dueTime:'10:30'},at)},at,()=>'tbs-a');
 go({type:'add',data:captureTask('C · Gửi tổng hợp',{minutes:35,start:day,due:day,dueTime:'10:30'},at)},at,()=>'tbs-c');
 go({type:'tbs-enroll',id:'tbs-a',consent:'yes'});
 go({type:'cm-windows',day,windows:[{start:540,end:630}],stamp:snapshotPlan(s,day,at).stamp});
 return {state:s,day};
}
