import {validStrideCheckpoint} from '../live-stride.mjs';
import {villageNavigation as nav} from '../forge-stage.js';
import {project} from '../layout.js';
import {validCapture} from './snapshot.mjs';
const point=p=>p&&Object.keys(p).length===2&&[p.x,p.y].every(n=>Number.isFinite(n)&&n>=0&&n<=24);
const near=(p,x,y,r)=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&Math.hypot(p.x-x,p.y-y)<=r;
const endpoints={'loaded-walk-lane':[11.25,17.85],'loaded-gate-out':[13.15,19.95],'loaded-outer-path':[14,20.75]};
export function validWalk(s,k){
 const w=s.walk,f=s.frame,leg=Object.hasOwn(endpoints,w?.leg)?endpoints[w.leg]:null;
 if(!leg||!nav.walkable(f.pos)||!Array.isArray(w.path)||w.path.length>80||
    !w.path.every(q=>point(q)&&nav.walkable(q))||w.path.length&&!near(w.path.at(-1),...leg,.05)||
    typeof w.stationary!=='boolean'||!Number.isFinite(w.seconds)||!Number.isFinite(w.legAge)||w.legAge<0||w.legAge>w.seconds||
    Math.abs(w.gait?.dir?.[0]-s.direction[0])>.00001||Math.abs(w.gait?.dir?.[1]-s.direction[1])>.00001)return false;
 const pr=project(f.pos.x,f.pos.y);
 if(!validStrideCheckpoint(w.gait,[pr.x,pr.y])||w.seconds<s.records.at(-1).at)return false;
 const dep=s.records.findIndex((q,i)=>i>k&&q.type==='departed-stance-with-closed-bag'&&near(q.p,s.records[k].p.x,s.records[k].p.y,.07));
 const passed=s.records.filter(q=>q.type==='crossed-gate'&&q.direction==='out');
 const at=s.records.findLast(q=>q.type==='leg');
 if(dep<0||at?.phase!==w.leg||passed.length>1||s.records.some((q,i)=>i>dep&&q.type==='crossed-gate'&&q.direction==='in'))return false;
 const outward=passed.length===1;
 const side=f.pos.x+f.pos.y-30.8;
 if(outward)return w.crossing==='out'&&f.phase==='outside-village'&&w.leg!=='loaded-walk-lane'&&
   s.records.indexOf(passed[0])>dep&&near(passed[0].p,12.05,18.73,.35)&&side>=-.025;
 return w.crossing==='in'&&f.phase==='departing'&&w.leg!=='loaded-outer-path'&&side<=.025;
}
export function validDirectPartial(s,a){
 const loaded=s?.frame?.mode==='loaded-walk';
 if(!(s?.v===1&&s.anchor?.stall===null&&a?.stall===null&&s.anchor.profile===a.profile&&s.anchor.epoch===a.epoch&&
 validCapture(s.frame)&&s.frame.session===a.epoch&&s.frame.deposit==='shop'&&['transfer','close','loaded-walk'].includes(s.frame.mode)&&
 (loaded?!!s.walk:near(s.frame.pos,10.806547,13.889105,.025)&&s.direction?.[0]<0&&s.direction?.[1]>0)&&
 s.direction?.length===2&&Math.abs(Math.hypot(...s.direction)-1)<.01&&
 near(s.deposit?.basket,10.35,14.1,.04)&&s.deposit.carrier==='market'&&near(s.deposit.from,7.4,15.71,.09)&&near(s.deposit.settledAt,10.62,14.78,.09)&&s.deposit.walked>3.45&&s.deposit.walked<12&&
 point(s.actors?.lam)&&near(s.actors.lam,9.95,13.8,.30)&&point(s.actors?.an)&&
 s.cargo?.ready&&s.cargo.state==='complete'&&s.cargo.custody?.identity==='red-tied-seed-basket'&&s.cargo.custody?.phase==='destination-supported'&&s.cargo.custody?.owner==='ground'&&
 s.call?.text==='Thúng đã đặt ngoài sân.'&&s.outdoorCue?.speaker==='market'&&s.outdoorCue?.text===s.call.text&&point(s.outdoorCue.at)&&near(s.call.from,s.outdoorCue.at.x,s.outdoorCue.at.y,.05)&&near(s.call.to,9.15,14.9,.34)&&
 s.consent?.text==='Đong đi.'&&near(s.consent.to,10.806547,13.889105,.07)&&(!loaded?near(s.consent.to,s.frame.pos.x,s.frame.pos.y,.07):true)&&near(s.consent.from,s.call.from.x,s.call.from.y,.30)&&Array.isArray(s.records)&&s.records.length<=30))return false;
 const i=s.records.findIndex(q=>q?.type==='crossed-gate'&&q.direction==='in'&&near(q.p,12.05,18.73,.35));
 const j=s.records.findIndex((q,k)=>k>i&&q?.type==='witnessed-outdoor-location'&&q.text===s.call.text&&near(q.p,s.call.to.x,s.call.to.y,.05));
 const k=s.records.findIndex((q,k)=>k>j&&q?.type==='reached-stance-no-transfer'&&near(q.p,s.consent.to.x,s.consent.to.y,.05));
 return i>=0&&j>i&&k>j&&s.records.every(q=>q&&Number.isFinite(q.at)&&q.at>=0)&&(loaded?validWalk(s,k):!s.records.some(q=>q.type==='crossed-gate'&&q.direction==='out'));
}
