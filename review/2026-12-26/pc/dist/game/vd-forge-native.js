// Native glue. Only the frozen, public culture anchor and Bát first decision
// are observed. Later water, ledger and personal data cannot choose a route.
import {cases,flow} from './van-dao-water.js';
import {validCultureOrigin as canonicalOrigin} from './van-dao-origin.js';
import {forgeAnchor,freshForge,forgeScene,applyForge,validForge} from './vet-can.js';
const DAY=86400000, zone=x=>Number.isInteger(x)&&x>=-840&&x<=720;
const dayOK=x=>Number.isSafeInteger(x)&&x>=10000&&x<=49999;
const session=/^[a-f0-9]{32}$/;
const exact=(o,keys)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===keys.length&&keys.every(x=>Object.hasOwn(o,x));
const pinned=(d,offset)=>Math.floor((+d-offset*60000)/DAY);

export function waterFirstFact(s,cutoffPinnedDay,originOffset){
 const stamp=s.chronicle?.places?.vdWaterBank,w=s.vdWater;
 if(typeof stamp!=='string'||!dayOK(cutoffPinnedDay)||!zone(originOffset))return null;
 const offset=w?.offset??originOffset;
 if(!zone(offset))return null;
 const started=pinned(new Date(stamp),offset);
 if(!dayOK(started)||w&&(w.started!==started||w.closed!==null&&w.closed!==started||
    typeof w.a!=='string'||!/^[bwr]*(?:[escl][umd]?)?$/.test(w.a)))return null;
 const mark=w?(/([escl])[umd]?$/.exec(w.a)?.[1]??null):null;
 // Without a choice, the villagers carry on the first morning after this
 // public encounter. That is a world fact, not a witnessed player choice.
 const resolved=started+(mark?0:1),end=(resolved+1)*DAY+offset*60000-1;
 const day=Math.floor((end-originOffset*60000)/DAY);
 if(day>cutoffPinnedDay)return null;
 const answer=mark?{e:'early',s:'seat',c:'carry',l:'carry'}[mark]:'carry';
 return {day,plots:flow(cases[started%3],answer).field,via:!mark||mark==='l'?'lam':'choice'};
}
export function validCultureOrigin(o){
 return Boolean(exact(o,['day','offset','source'])&&dayOK(o.day)&&zone(o.offset)&&['water','stone','forge'].includes(o.source));
}
export function forgeContext(s,d=new Date()){
 const o=s.vdCultureOrigin;if(!validCultureOrigin(o)||!canonicalOrigin(s))return null;
 const day=pinned(d,o.offset);if(!dayOK(day))return null;
 const box=s.vdForge;
 const fact=box?box.model?.source===null?null:{day:box.model?.sourceDay,plots:box.model?.source}:waterFirstFact(s,Math.min(day,o.day+6),o.offset);
 const use=fact&&fact.day>=o.day?{day:fact.day,plots:fact.plots}:null;
 const anchor=forgeAnchor({d0:o.day,water:use});
 return anchor?{anchor,day,model:box?.model??freshForge(anchor)}:null;
}
export const vdForgeActions=new Set(['vdForge']);
export function validVdForge(s){
 if(s.vdForge===undefined)return true;
 const box=s.vdForge,o=s.vdCultureOrigin;
 if(!s.profile||!validCultureOrigin(o)||!canonicalOrigin(s)||!box||!((box.v===1&&exact(box,['v','session','n','model']))||(box.v===2&&exact(box,['v','session','n','model','seenFull'])))||typeof box.session!=='string'||!session.test(box.session)||
   !Number.isSafeInteger(box.n)||box.n<=0||box.n>=Number.MAX_SAFE_INTEGER||!box.model||box.model.floor<o.day+7)return false;
 const a=forgeAnchor({d0:o.day,water:box.model.source===null?null:{day:box.model.sourceDay,plots:box.model.source}});
 if(!validForge(a,box.model))return false;
 if(box.v===1||box.seenFull===null)return true;
 if(!dayOK(box.seenFull)||box.seenFull>box.model.floor)return false;
 // A visible proof cannot precede the smith's actual first full rehearsal.
 const proofDay=a.day+(a.count===2?17:10);
 return box.seenFull>=proofDay;
}
export function vdForgeRev(s,d=new Date()){
 const o=s.vdCultureOrigin,w=s.vdForge;
 return (s.restoreEpoch??'')+'|'+(o?o.source+':'+o.day+':'+o.offset:'0')+'|'+(w?w.session+':'+w.n:'0')+'|'+(o?pinned(d,o.offset):'');
}
export function vdForgeScene(s,d=new Date()){
 const c=forgeContext(s,d);if(!c)return null;
 const result=forgeScene(c.anchor,c.model,c.day);
 return result?{...result,rev:vdForgeRev(s,d),proofOpened:s.vdForge?.seenFull!=null}:null;
}
export function applyVdForge(s,a,d=new Date()){
 if(!s.profile||s.battle||s.groveBattle||a.type!=='vdForge'||(a.pick==='worldReturn'?!['home','explore'].includes(a.site):a.site!=='forge')||!validVdForge(s))throw Error('Chưa thể ghé bậc lò.');
 const c=forgeContext(s,d);
 if(!c&&a.pick==='worldReturn')return null;
 if(!c||vdForgeRev(s,d)!==a.rev)throw Error('Ngày hoặc bậc lò đã đổi. Hãy ghé lại.');
 const live=forgeScene(c.anchor,c.model,c.day);
 if(!live?.principal)return null;
 if(live.clockBack){
   if(a.pick==='observe'||a.pick==='worldReturn')return null;
   throw Error('Ngày trên máy đã lùi. Chỉ xem dấu cũ.');
 }
 if(!['observe','hold','watch','worldReturn','proof'].includes(a.pick))throw Error('Chưa có thao tác ấy ở bậc lò.');
 if(a.pick==='proof'&&(!live.props?.fullSlip||a.slot!==live.slot))throw Error('Chưa có dấu thử đầy ở bậc lò.');
 const witnessedFull=a.pick==='proof';
 const next=applyForge(c.anchor,c.model,{type:['hold','watch'].includes(a.pick)?a.pick:'look',slot:a.slot,at:c.day},c.day);
 const oldSeen=s.vdForge?.seenFull??null;
 const seenFull=oldSeen??(witnessedFull?c.day:null);
 if(next===c.model&&seenFull===oldSeen){
   if(['observe','worldReturn','proof'].includes(a.pick))return null;
   throw Error('Thùng đã được nhấc rồi.');
 }
 const w=s.vdForge,rev=w?.session??crypto.randomUUID().replaceAll('-','');
 s.vdForge={v:2,session:rev,n:(w?.n??0)+1,model:next,seenFull};
 return '';
}


// This projection is called only after separate topic permission. No task,
// diary, ledger or item text. A witnessed lift is different from a village
// returning to its own schedule, and an opened proof is not an assessment.
export function forgeFollowView(s,d=new Date()){
 const scene=vdForgeScene(s,d),model=s.vdForge?.model;
 return {rev:vdForgeRev(s,d),liftSeen:Boolean(model&&(model.settled??model.holds)),
  proofReady:Boolean(scene&&!scene.clockBack&&scene.props?.fullSlip),proofOpened:s.vdForge?.seenFull!=null,dateFloor:null};
}
