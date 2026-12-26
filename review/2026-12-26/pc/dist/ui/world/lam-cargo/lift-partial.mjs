import {carried} from './rig-q6/carry.mjs';
import {villageNavigation as nav} from '../forge-stage.js';
import {project} from '../layout.js';
import {foot,basket,pose} from './rig-q5/lift.mjs';
import {validStrideCheckpoint} from '../live-stride.mjs';
const near=(a,b,r)=>Number.isFinite(a?.x)&&Number.isFinite(a?.y)&&Number.isFinite(b?.x)&&Number.isFinite(b?.y)&&Math.hypot(a.x-b.x,a.y-b.y)<=r;
const px=p=>project(p.x,p.y);
export function validLift(q){
 if(!(q?.state==='lift'&&near(q.root,foot,.004)&&Number.isFinite(q.t)&&q.t>=0&&q.t<1&&
  Number.isFinite(q.clock)&&q.clock>=0&&q.clock<1.08&&Math.floor(q.clock/1.08*60)===Math.round(q.t*60)&&Math.abs(q.t*60-Math.round(q.t*60))<1e-6&&
  q.custody?.owner==='lam'&&q.custody?.identity==='red-tied-seed-basket'&&q.custody.stride===0&&
  Number.isSafeInteger(q.custody.revision)&&q.custody.revision>=1&&q.custody.revision<=61&&
  q.records?.length===1&&q.records[0]?.event==='grip'&&near(q.records[0].pos,foot,.004)&&near(q.records[0].world,px(basket),.9)&&
  near(q.custody.actor,px(q.root),.015)))return false;
 const p=pose(q.t),r=px(q.root);
 return p.extend===0?q.custody.phase==='gripped-at-source'&&q.custody.revision===1&&near(q.custody.pos,q.records[0].world,.015):
  q.custody.phase==='carried'&&q.custody.revision>1&&near(q.custody.pos,{x:r.x+p.a.x,y:r.y+p.a.y},.015);
}
export function validLiftPartial(s,a){
 if(!(s?.v===1&&a?.stall===null&&s.anchor?.stall===null&&a.profile===s.anchor.profile&&a.epoch===s.anchor.epoch&&(validLift(s.lift)||!!carryPoseForCheckpoint(s.lift))&&
  s.request?.text==='Tôi ở xóm dưới lên lấy giống.'&&s.consent?.text==='Thúng buộc lạt đỏ. Để ta bưng ra sân.'&&
  Number.isFinite(s.request.time)&&Number.isFinite(s.consent.time)&&s.request.time<=s.consent.time&&
  near(s.request.from,s.receiver,.05)&&near(s.consent.to,s.receiver,.05)&&near(s.request.from,s.request.to,1.9)&&near(s.consent.from,s.consent.to,1.9)&&
  near(s.receiver,{x:9.15,y:14.9},.08)&&s.receipt?.phase==='ask'&&s.receipt?.rev===2&&Array.isArray(s.records)&&s.records.length<=20))return false;
 const p=px(s.receiver);
 if(!validStrideCheckpoint(s.receiverGait,[p.x,p.y]))return false;
 const i=s.records.findIndex(q=>q.type==='crossed-gate'&&q.direction==='in'&&near(q.p,{x:12.05,y:18.73},.35));
 return i>=0&&s.records.slice(i+1).some(q=>q.type==='reached-stall'&&near(q.p,s.receiver,.05))&&
  !s.records.some(q=>q.type==='crossed-gate'&&q.direction==='out'||q.type==='witnessed-outdoor-location')&&
  s.records.every(q=>Number.isFinite(q?.at)&&q.at>=0);
}

export const hallCarryWaypoints=Object.freeze([{x:8.75,y:16.25},{x:10.25,y:15.25},{x:10.48,y:10.21},{x:10.9381193124,y:10.3457937310}].map(Object.freeze));
export const outdoorCarryWaypoints=Object.freeze([{x:8.75,y:16.25},{x:9.75,y:15.75},{x:10.2874033683,y:14.9177660357},{x:10.62,y:14.78}].map(Object.freeze));
export function carryPoseForCheckpoint(q,waypoints=outdoorCarryWaypoints){
 if(!(q?.state==='carry'&&q.custody?.owner==='lam'&&q.custody.phase==='carried'&&q.custody.identity==='red-tied-seed-basket'&&
  Number.isSafeInteger(q.custody.revision)&&q.custody.revision>40&&q.custody.revision<5000&&
  q.records?.length===2&&q.records[0]?.event==='grip'&&q.records[1]?.event==='held'&&
  near(q.records[0].pos,foot,.004)&&near(q.records[0].world,px(basket),.9)&&near(q.records[1].pos,foot,.004)&&
  near(q.records[1].world,{x:px(foot).x+pose(1).a.x,y:px(foot).y+pose(1).a.y},.02)&&
  Number.isFinite(q.walkedTiles)&&q.walkedTiles>.04&&q.walkedTiles<9&&
  Number.isFinite(q.look)&&q.look>=0&&q.look<=1&&Number.isFinite(q.custody.stride)&&q.custody.stride>2&&q.custody.stride<400&&
  q.root&&nav.walkable(q.root)&&near(q.previousProjected,px(q.root),.015)&&near(q.custody.actor,px(q.root),.015)&&
  [q.beforeWeight,q.weight].every(w=>w&&Number.isFinite(w.drift)&&Math.abs(w.drift)<=3.051&&Number.isFinite(w.drop)&&w.drop>=-.801&&w.drop<=3.401)))return null;
 const i=waypoints.findIndex(p=>near(p,q.goal?.dest,.003));
 if(i<0||q.goal?.kind!=='cargo-way'||!Number.isFinite(q.goal?.retry)||q.goal.retry<0||q.goal.retry>.60||
    !Array.isArray(q.waypoints)||q.waypoints.length!==waypoints.length-i-1||
    !q.waypoints.every((p,k)=>near(p,waypoints[i+1+k],.003))||!Array.isArray(q.goal.path)||
    !q.goal.path.length||q.goal.path.length>80||!near(q.goal.path.at(-1),q.goal.dest,.061)||
    !q.goal.path.every(p=>p&&nav.walkable(p))||!near(q.root,q.goal.path[0],3.5))return null;
 const p=px(q.root);if(!validStrideCheckpoint(q.gait,[p.x,p.y],9.25))return null;
 const g=q.gait, memory={...q.beforeWeight};
 let actual;try{actual=carried({p:[p.x,p.y],dir:g.dir,feet:g.feet,bob:g.bob,phase:g.walkPhase},q.look,memory);}catch{return null;}
 if(Math.abs(memory.drift-q.weight.drift)>1e-8||Math.abs(memory.drop-q.weight.drop)>1e-8||
    !near(q.custody.pos,{x:p.x+actual.a.x,y:p.y+actual.a.y},.015))return null;
 return actual;
}

export function validTaggedLiftPartial(s,a){
 if(!a?.stall||s?.v!==1||s.anchor?.profile!==a.profile||s.anchor?.epoch!==a.epoch||
  JSON.stringify(s.anchor.stall)!==JSON.stringify(a.stall))return false;
 const shop=a.stall.step==='atShop',hall=a.stall.step==='atHall';
 if(!(shop||hall)||s.kind!==(shop?'shop':'hall')||s.request||s.consent||
   !s.keeper||s.keeper.pose!==(shop?'idle':'read')||
   !near(s.keeper.pos,shop?{x:8.35,y:15.28}:{x:11.51,y:8.70},.09)||
   (hall?!near(s.keeper.deskArrival,s.keeper.pos,.004):s.keeper.deskArrival!==null)||
   !Number.isFinite(s.keeper.phase)||s.keeper.phase<0||
   ![1,-1].includes(s.keeper.direction?.x)||s.keeper.direction?.y!==1||
   !(validLift(s.lift)||carryPoseForCheckpoint(s.lift,hall?hallCarryWaypoints:outdoorCarryWaypoints))||
   !near(s.receiver,{x:9.15,y:14.9},.08)||s.receipt?.phase!=='ask'||s.receipt?.rev!==2||
   !Array.isArray(s.records)||s.records.length>20)return false;
 const p=px(s.receiver);
 if(!validStrideCheckpoint(s.receiverGait,[p.x,p.y]))return false;
 const i=s.records.findIndex(q=>q.type==='crossed-gate'&&q.direction==='in'&&near(q.p,{x:12.05,y:18.73},.35));
 return i>=0&&s.records.slice(i+1).some(q=>q.type==='reached-stall'&&near(q.p,s.receiver,.05))&&
 !s.records.some(q=>q.type==='crossed-gate'&&q.direction==='out'||String(q.type).startsWith('witnessed-'))&&
 s.records.every(q=>Number.isFinite(q?.at)&&q.at>=0);
}
