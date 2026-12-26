// One local public material history. It is written from completed native
// movements, never synthesized from a calendar or the player's work logs.
import {elderDuty} from './van-dao-elder-duty.js';
import {returnedHermit} from './relationships.js';
import {eventRecord,knownClues} from './exploration.js';
const DAY=86400000;
const shape=(o,k)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const iso=s=>typeof s==='string'&&s.length===24&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString()===s;
const actionKinds=Object.freeze({desk:'survey-post',lift:'steward-pickup',gate:'steward-post'});
const processProofs=new WeakSet();
const dayAt=(d,o)=>Math.floor(((typeof d==='string'?Date.parse(d):+d)-o*60000)/DAY);

// An in-process guard against calling a reducer with a serializable fake
// clock/TC action. This is not cryptographic proof against editing a local
// save or devtools. Only the tested native movement branch issues it.
export function issueWayboardFoot(kind) {
 if(!Object.hasOwn(actionKinds,kind))throw Error('Invalid public material boundary');
 const token=Object.freeze({kind,role:actionKinds[kind]});
 processProofs.add(token);return token;
}
function source(s){
 if(!s.profile||!returnedHermit(s)||!knownClues(s).has('safe-crossing'))return null;
 const help=eventRecord(s,'stream')?.trail?.find(x=>x.choice==='help'&&x.node==='bank');
 const bank=s.chronicle?.places?.vdWaterBank;
 return iso(help?.at)&&iso(bank)?{help:help.at,bank}:null;
}
const phase=w=>!w?'none':w.gate?'gate':w.lift?'transit':'desk';
export const wayboardRev=s=>{
 const w=s.vdWayboard,z=source(s);
 return (s.restoreEpoch??'')+'|'+JSON.stringify([z?.help??null,z?.bank??null,w?.desk??null,w?.lift??null,w?.gate??null]);
};
export const wayboardCanResume=(s,d=new Date())=>Boolean(phase(s.vdWayboard)==='transit'&&validWayboard(s)&&+d>=Date.parse(s.vdWayboard.lift));
export const wayboardPublic=s=>{
 const w=s.vdWayboard;
 return {phase:phase(w),rev:wayboardRev(s),posted:w?.gate?{location:'village-gate',source:'hermit',clue:'safe-crossing'}:null};
};
export function validWayboard(s){
 const w=s.vdWayboard;if(w===undefined)return true;
 if(!shape(w,['v','help','bank','offset','dutyDay','desk','lift','gate'])||w.v!==1||!iso(w.desk)||
   !Number.isInteger(w.offset)||w.offset< -840||w.offset>720||!Number.isInteger(w.dutyDay))return false;
 const evidence=source(s);if(!evidence||w.help!==evidence.help||w.bank!==evidence.bank)return false;
 // The original first-turn outcome determines the public return day. Current
 // observation floor and VD4 schedule cannot retroactively erase a past handoff.
 const origin=dayAt(w.bank,w.offset), native=s.vdWater;
 if(w.offset!==(native?.offset??w.offset)||w.dutyDay!==(native?.closed??(origin+1))+7||
   dayAt(w.desk,w.offset)!==w.dutyDay||Date.parse(w.desk)<Date.parse(w.help))return false;
 if(w.lift!==null&&(!iso(w.lift)||Date.parse(w.lift)<Date.parse(w.desk)))return false;
 if(w.gate!==null&&(!iso(w.gate)||!w.lift||Date.parse(w.gate)<Date.parse(w.lift)))return false;
 return true;
}
export function applyWayboard(s,a,d=new Date()){
 if(!a?.foot||!processProofs.delete(a.foot)||!Object.hasOwn(actionKinds,a.foot.kind)||
    a.foot.role!==actionKinds[a.foot.kind]||a.site!=='home'||s.battle||s.groveBattle||
    !Number.isFinite(+d)||!validWayboard(s)||wayboardRev(s)!==a.rev)throw Error('Public material action no longer current');
 const e=source(s),w=s.vdWayboard,k=a.foot.kind,at=d.toISOString();
 if(!e)throw Error('Public material has no trail source');
 const duty=elderDuty(s,d,a.phase);
 if(k==='desk'){
   if(w||duty!=='bank')throw Error('The desk placement was not in the active public duty');
   const offset=s.vdWater?.offset??d.getTimezoneOffset();
   s.vdWayboard={v:1,...e,offset,dutyDay:dayAt(d,offset),desk:at,lift:null,gate:null};
 }else {
   if(!w||duty!=='hall'||Date.parse(at)<Date.parse(w.lift??w.desk))throw Error('The steward has not returned to the village');
   if(k==='lift'&&phase(w)==='desk')w.lift=at;
   else if(k==='gate'&&phase(w)==='transit')w.gate=at;
   else throw Error('The physical sequence changed');
 }
 if(!validWayboard(s))throw Error('Invalid material transition');
 return ''; // never append player progress, toast or notification.
}
