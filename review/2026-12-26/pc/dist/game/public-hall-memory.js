import {elderDuty} from './van-dao-elder-duty.js';

// One public utterance An actually delivered at his desk. No reading duration,
// recency score, inferred knowledge or permissions. A local in-process guard
// is not protection against an owner deliberately editing a save in devtools.
const receipts=new WeakMap();
const epoch=s=>s.restoreEpoch??'';
const first=s=>s.chronicle?.npcs?.elder?.first;
const iso=v=>typeof v==='string'&&v.length===24&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString()===v;
export function issueHallHearing(s,when){
 const token=Object.freeze({});
 receipts.set(token,{epoch:epoch(s),at:when.toISOString()});
 return token;
}
export function validHallMemory(s){
 const r=s.vdHallMemory;
 if(r===undefined)return true;
 return Boolean(r&&Object.getPrototypeOf(r)===Object.prototype&&Object.keys(r).length===5&&
  ['v','source','first','heard','epoch'].every(k=>Object.hasOwn(r,k))&&
  r.v===1&&r.source==='elder-hall'&&iso(r.first)&&r.first===first(s)&&iso(r.heard)&&r.heard>=r.first&&
  r.epoch===epoch(s)&&typeof r.epoch==='string'&&(r.epoch===''||/^[a-f0-9]{32}$/.test(r.epoch)));
}
export function applyHallHearing(s,{token,site,phase},now){
 const proof=receipts.get(token);
 receipts.delete(token);
 if(!proof||site!=='home'||epoch(s)!==proof.epoch||!iso(first(s))||first(s)>proof.at||
    proof.at>now.toISOString()||elderDuty(s,now,phase)!=='hall')throw Error('Lời kể ở hiên chưa được xác nhận.');
 if(s.vdHallMemory)return false;
 s.vdHallMemory={v:1,source:'elder-hall',first:first(s),heard:proof.at,epoch:proof.epoch};
 return true;
}
