// Isolated S3 Prospect: called by the native trail/board UI under SAVE_KEY.
// The optional public record never forges v1 timestamps or foot receipts.
import {knownClues,eventRecord} from './exploration.js';
import {returnedHermit} from './relationships.js';
import {stallRev,stallScene,validStall} from './van-dao-world.js';
import {vdWaterRev,vdWaterScene,validVdWater} from './van-dao-water.js';
import {elderDuty} from './van-dao-elder-duty.js';
import {validWayboard,wayboardPublic} from './public-wayboard-state.js';
const DAY=86400000,HOUR=3600000;
const dutyVersion='s3-civil-one-v1', closeSuffix=Object.freeze({keepCup:'u',keepMark:'m',keepDry:'d'});
export const currentWriterMode='same-locked-writer-lineage';
const epoch=s=>s.restoreEpoch??'';
const goodDate=d=>d instanceof Date&&Number.isFinite(+d);
const wm=s=>s.vdWater?[s.vdWater.session,s.vdWater.n,s.vdWater.closed,s.vdWater.offset,s.vdWater.floor].join(':'):null;
const ft=(day,offset,h)=>day*DAY+offset*60000+h*HOUR;
const dd=(d,offset)=>Math.floor((+d-offset*60000)/DAY);
const iso=x=>typeof x==='string'&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x;
const nativeSources=s=>{
 const h=eventRecord(s,'stream')?.trail?.find(x=>x.choice==='help'&&x.node==='bank')?.at;
 const b=s.chronicle?.places?.vdWaterBank;
 const r=s.chronicle?.npcs?.hermit?.moments?.['village-return'];
 return returnedHermit(s)&&knownClues(s).has('safe-crossing')&&[h,b,r].every(iso)&&r>=h?[h,b,r]:null;
};
const sameSources=(x,y)=>Boolean(x&&y&&x.length===y.length&&x.every((v,i)=>v===y[i]));
const deny=reason=>({state:'no-change',reason});

// In production claim/veto is mandatory under the same lock BEFORE a live
// owner starts moving. It is not a record of the viewer, input or location.
export function markLive(p,{at,owner=null}) {
 // Native live V1 can start outside the pilot's civil slot via visual dawn.
 // Claim ANY observed native attempt since enrollment until expiry.
 if(!p||p.status!=='planned'||!goodDate(at)||+at<p.activatedAt||+at>=p.expires||+at<p.floor||p.owner&&p.owner!==owner)return p;
 return {...p,liveVeto:'started',floor:+at,owner};
}
// Mode is the boundary assumption: all relevant writers are fenced by a lock,
// and a live attempt cannot start without the above durable claim. A pure
// reducer cannot establish completeness of that premise by looking at localStorage.
export function reconcile(p,s,{at,mode,timeConfidence='local-ok'}={}) {
 if(!goodDate(at)||mode!==currentWriterMode)return deny('continuity-unproven');
 if(!validWayboard(s))return deny('bad-native-material');
 if(s.vdWayboard)return {state:'preserve-live',stage:wayboardPublic(s).phase,
   origin:'performed-live',anchor:wayboardPublic(s).posted?.location??null};
 if(!p||p.version!==dutyVersion||p.status!=='planned'||!Number.isFinite(p.activatedAt)||p.activatedAt>=p.start)
  return deny('no-prospect');
 if(p.epoch!==epoch(s))return deny('other-restore-epoch');
 if(timeConfidence!=='local-ok'||+at<p.floor)return deny('clock-unconfirmed');
 if(+at<p.noon)return deny('civil-window-not-closed');
 if(+at>=p.expires)return deny('expired-unknown');
 if(p.liveVeto)return deny('live-attempt-unresolved');
 if(!validStall(s)||!validVdWater(s)||s.battle||s.groveBattle||
   p.stall!==stallRev(s)||p.water!==wm(s)||s.vdWater?.offset!==p.offset||p.day!==s.vdWater.closed+7||
   stallScene(s.vdStall).active||!sameSources(p.source,nativeSources(s)))return deny('public-source-or-role-changed');

 // Fast exact check valid for S3's piecewise-constant duty rule. All four
 // boundaries are in one pinned civil day, with no prefs.time override.
 const atHour=h=>new Date(ft(p.day,p.offset,h));
 if(p.start!==+atHour(5)||p.noon!==+atHour(12)||
    elderDuty(s,atHour(5),'auto')!=='bank'||elderDuty(s,atHour(7.9999),'auto')!=='bank'||
    elderDuty(s,atHour(8),'auto')!=='hall'||elderDuty(s,atHour(11.9999),'auto')!=='hall')
  return deny('native-civil-route-changed');

 // Atomic stage pair for this one narrow pilot, not three fake V1 foot times.
 const artifact={kind:'public-wayboard',anchor:'village-gate',clue:'safe-crossing',
  origin:'simulated-unwitnessed',dutyDay:p.day,span:'ca-bờ-rồi-ca-hiên',writers:'survey-and-steward',
  provenanceVersion:dutyVersion};
 return {state:'separate-artifact',artifact,plan:{...p,status:'settled',floor:+at},};
}

export function projection(s,artifact=null) {
 const v=validWayboard(s)?wayboardPublic(s):{phase:'none',rev:'invalid-board',posted:null};
 if(v.phase!=='none')return {...v,origin:'performed-live'};
 if(!artifact||artifact.kind!=='public-wayboard'||artifact.origin!=='simulated-unwitnessed'||
    artifact.anchor!=='village-gate'||artifact.clue!=='safe-crossing'||artifact.provenanceVersion!==dutyVersion)return v;
 return {phase:'gate',origin:'simulated-unwitnessed',rev:'proof-simulated:'+artifact.dutyDay,
  posted:{location:artifact.anchor,source:'hermit',clue:artifact.clue}};
}


// Optional, strict save namespace. Logical date/floor only; this cannot be
// interpreted as a personal observation or a native v1 footprint.
const keys=(value,want)=>value&&Object.getPrototypeOf(value)===Object.prototype&&
 Object.keys(value).length===want.length&&want.every(k=>Object.hasOwn(value,k));
const sha=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const validDay=x=>Number.isInteger(x)&&x>=10000&&x<=100000;
const whole=x=>Number.isSafeInteger(x)&&x>=0;
const clockCan=x=>whole(x)&&Number.isFinite(+new Date(x));
const recognized=(source)=>Array.isArray(source)&&source.length===3&&source.every(iso)&&source[2]>=source[0];
const savedMark=/^[a-f0-9]{32}:[1-9]\d{0,15}:\d{5,6}:-?\d{1,3}:\d{5,6}$/;
const savedStall=/^(?:0|[a-f0-9]{32}:[1-9]\d{0,15})$/;
function validDeposit(s){
 const r=s.vdProspectiveDeposit;
 if(r===undefined)return true;
 return keys(r,['version','epoch','closeAt','day','offset','water','bank','stall'])&&r.version===dutyVersion&&
  sha(r.epoch)&&r.epoch===epoch(s)&&clockCan(r.closeAt)&&validDay(r.day)&&
  Number.isInteger(r.offset)&&r.offset>= -840&&r.offset<=720&&r.day===dd(new Date(r.closeAt),r.offset)+7&&
  savedMark.test(r.water)&&savedStall.test(r.stall)&&iso(r.bank)&&r.bank===s.chronicle?.places?.vdWaterBank&&Date.parse(r.bank)<=r.closeAt;
}
export function validProspect(s){
 if(!validDeposit(s))return false;
 const q=s.vdProspectiveBoard;
 if(q===undefined)return true;
 if(!keys(q,['plan','artifact'])||!s.profile)return false;
 const p=q.plan;
 if(!keys(p,['version','epoch','closeAt','activatedAt','day','offset','start','noon','expires','water','stall','source','status','floor','liveVeto','owner'])
    ||p.version!==dutyVersion||!sha(p.epoch)||p.epoch!==epoch(s)||!clockCan(p.closeAt)||!clockCan(p.activatedAt)||p.activatedAt<p.closeAt||!clockCan(p.floor)||p.floor<p.activatedAt
    ||!validDay(p.day)||!Number.isInteger(p.offset)||p.offset< -840||p.offset>720||p.day!==dd(new Date(p.closeAt),p.offset)+7
    ||p.start!==ft(p.day,p.offset,5)||p.activatedAt>=p.start||p.noon!==ft(p.day,p.offset,12)||p.expires!==p.noon+DAY
    ||!savedMark.test(p.water)||!savedStall.test(p.stall)||!recognized(p.source)
    ||!sameSources(p.source,nativeSources(s))||p.source.some(t=>Date.parse(t)>p.activatedAt)
    ||!['planned','settled','expired'].includes(p.status)
    ||!(p.liveVeto===null&&p.owner===null||p.liveVeto==='started'&&sha(p.owner)))return false;
 if(p.status==='planned')return q.artifact===null;
 if(p.status==='expired')return q.artifact===null&&p.floor>=p.expires;
 const a=q.artifact;
 return keys(a,['kind','anchor','clue','origin','dutyDay','span','writers','provenanceVersion'])&&!p.liveVeto&&
   p.floor>=p.noon&&p.floor<p.expires&&a.kind==='public-wayboard'&&a.anchor==='village-gate'&&
   a.clue==='safe-crossing'&&a.origin==='simulated-unwitnessed'&&a.dutyDay===p.day&&a.span==='ca-bờ-rồi-ca-hiên'&&
   a.writers==='survey-and-steward'&&a.provenanceVersion===dutyVersion;
}
export function projectedWayboard(s){
 return projection(s,validProspect(s)?s.vdProspectiveBoard?.artifact:undefined);
}
function captureDeposit(before,after,action,at){
 const a=before.vdWater,b=after.vdWater;
 if(!goodDate(at)||!validVdWater(before)||!validVdWater(after)||!validStall(after)||stallScene(after.vdStall).active||
   before.vdWayboard||after.vdWayboard||after.battle||after.groveBattle||action.type!=='vdWater'||!Object.hasOwn(closeSuffix,action.pick)||
   !a||!b||a.closed!==null||a.opened!==null||b.opened!==null||b.session!==a.session||b.n!==a.n+1||
   b.a!==a.a+closeSuffix[action.pick]||b.closed!==dd(at,b.offset)||action.rev!==vdWaterRev(before,at)||
   epoch(before)!==epoch(after)||!sha(epoch(after))||stallRev(before)!==stallRev(after)||
   vdWaterScene(before,at)?.phase!=='done'||vdWaterScene(after,at)?.phase!=='rest')return null;
 const bank=after.chronicle?.places?.vdWaterBank;
 if(!iso(bank)||Date.parse(bank)>+at)return null;
 return {version:dutyVersion,epoch:epoch(after),closeAt:+at,day:b.closed+7,offset:b.offset,water:wm(after),bank,stall:stallRev(after)};
}
function activateDeposit(after,r,at){
 if(!r||!validProspect({...after,vdProspectiveDeposit:r})||!goodDate(at)||r.closeAt>+at||
    after.vdWayboard||after.battle||after.groveBattle||!validVdWater(after)||!validStall(after)||
    after.vdWater?.offset!==r.offset||wm(after)!==r.water||r.stall!==stallRev(after)||stallScene(after.vdStall).active)return null;
 const source=nativeSources(after), start=ft(r.day,r.offset,5),noon=ft(r.day,r.offset,12);
 if(!source||source[1]!==r.bank||source.some(t=>Date.parse(t)>+at)||dd(at,r.offset)>=r.day)return null;
 return {version:dutyVersion,epoch:r.epoch,closeAt:r.closeAt,activatedAt:+at,day:r.day,offset:r.offset,start,noon,expires:noon+DAY,
  water:r.water,stall:r.stall,source,status:'planned',floor:+at,liveVeto:null,owner:null};
}
export function enrollSave(before,after,action,d,site){
 if(before===after||before.vdProspectiveBoard||!sha(epoch(after))||epoch(before)!==epoch(after))return after;
 const bat=site==='native-Bat-commit';
 const meet=site==='native-hermit-at-home'&&action.type==='meetResident'&&action.id==='hermit'&&
   !before.chronicle?.npcs?.hermit?.moments?.['village-return']&&
   goodDate(d)&&after.chronicle?.npcs?.hermit?.moments?.['village-return']===d.toISOString();
 if(!bat&&!meet)return after;
 const r=bat?captureDeposit(before,after,action,d):before.vdProspectiveDeposit;
 if(!r)return after;
 const plan=activateDeposit(after,r,d);
 const next={...after};
 if(plan){delete next.vdProspectiveDeposit;next.vdProspectiveBoard={plan,artifact:null};}
 else if(bat)next.vdProspectiveDeposit=r;
 else return after;
 return validProspect(next)?next:after;
}
export function claimSave(s,d,owner){
 if(!goodDate(d)||!sha(owner)||!validProspect(s)||projectedWayboard(s).phase!=='none')return null;
 const q=s.vdProspectiveBoard;
 if(!q)return s;
 if(+d<q.plan.floor)return null;
 if(q.plan.status==='expired')return s;
 if(q.artifact||q.plan.owner&&q.plan.owner!==owner)return null;
 const p=markLive(q.plan,{at:d,owner});
 if(p===q.plan&&!p.liveVeto || p.owner!==owner)return null;
 if(p===q.plan)return s;
 const next={...s,vdProspectiveBoard:{plan:p,artifact:null}};
 return validProspect(next)?next:null;
}
export function settleSave(s,d,{timeConfidence='local-ok'}={}){
 const q=s.vdProspectiveBoard;
 if(!q||!validProspect(s)||q.plan.status!=='planned'||!goodDate(d)||s.vdWayboard)return s;
 const result=reconcile(q.plan,s,{at:d,mode:currentWriterMode,timeConfidence});
 const last=result.state==='separate-artifact'?{plan:result.plan,artifact:result.artifact}:
  result.reason==='expired-unknown'?{plan:{...q.plan,status:'expired',floor:+d},artifact:null}:null;
 if(!last)return s;
 const next={...s,vdProspectiveBoard:last};
 return validProspect(next)?next:s;
}
export function rotateProspect(s){
 delete s.vdProspectiveDeposit;
 const q=s.vdProspectiveBoard;
 if(q?.artifact&&q.plan?.status==='settled')q.plan.epoch=epoch(s);
 else delete s.vdProspectiveBoard; // never enroll a missed/imported event
}
