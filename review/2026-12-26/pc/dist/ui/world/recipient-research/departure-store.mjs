// Same material batch. Receipt/desk records are immutable; this is a local
// checkpoint for one explicitly authorized walk, under the same epoch locks.
export const gate=Object.freeze({x:12.94,y:16.36});
const transitions={atHall:'outHall',atShop:'outShop'};
const expected={hall:'atHall',shop:'atShop'};
const exact=(o,ks)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===ks.length&&ks.every(k=>Object.hasOwn(o,k));
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const anchor=a=>exact(a,['profile','epoch','stall'])&&id(a.profile)&&id(a.epoch)&&exact(a.stall,['session','n','step'])&&
 id(a.stall.session)&&Number.isSafeInteger(a.stall.n)&&a.stall.n>0&&typeof a.stall.step==='string';
export const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const p=o=>exact(o,['x','y'])&&[o.x,o.y].every(v=>Number.isFinite(v)&&v>=0&&v<=24);
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const near=(a,b,r)=>p(a)&&p(b)&&d(a,b)<=r;
const keyOf=a=>'thien-menh.recipient-terminal-v2.'+a.profile+'.'+a.epoch;
export function nextAnchor(a){
 if(!anchor(a)||!Object.hasOwn(transitions,a.stall.step)||a.stall.n>=Number.MAX_SAFE_INTEGER-1)return null;
 return {...a,stall:{...a.stall,n:a.stall.n+1,step:transitions[a.stall.step]}};
}
function priorAnchor(a){
 if(!anchor(a)||a.stall.n<2||!Object.values(transitions).includes(a.stall.step))return null;
 return {...a,stall:{...a.stall,n:a.stall.n-1,step:a.stall.step==='outHall'?'atHall':'atShop'}};
}
export function loadCompatible(st,a){
 const exact=st.load(a);
 if(exact.status==='terminal')return {...exact,advanced:false};
 const b=priorAnchor(a);if(!b)return exact;
 const old=st.load(b);
 if(old.status!=='terminal'||old.record.anchor.stall.step!==expected[old.record.kind]||!equal(nextAnchor(old.record.anchor),a))return exact;
 return {...old,advanced:true};
}
const startOf=t=>t.kind==='hall'?t.data.lam:t.data.actors.lam;
export function validDeparture(s,t,current){
 const base=t?.anchor,next=nextAnchor(base);
 if(!next||base.stall.step!==expected[t.kind]||!equal(next,current)||
 !exact(s,['v','base','next','terminalRev','phase','from','pos','remaining','walked','moves'])||s.v!==1||
 !equal(s.base,base)||!equal(s.next,next)||s.terminalRev!==t.data.frame.rev||
 !near(s.from,startOf(t),.07)||!p(s.pos)||!Number.isFinite(s.walked)||s.walked<0||s.walked>30||
 !Number.isSafeInteger(s.moves)||s.moves<0||s.moves>6000||
 !Array.isArray(s.remaining)||s.remaining.length>80||!s.remaining.every(p)||
 s.walked+.02<d(s.from,s.pos)||s.walked>s.moves*.12+.02)return false;
 if(s.phase==='armed')return s.moves===0&&s.walked===0&&s.remaining.length===0&&near(s.from,s.pos,.002);
 if(s.phase==='arrived')return s.moves>20&&s.remaining.length===0&&near(s.pos,gate,.065);
 if(s.phase!=='walking'||!s.remaining.length||!near(s.remaining.at(-1),gate,.025))return false;
 return s.remaining.reduce((acc,q,i)=>acc+d(i?s.remaining[i-1]:s.pos,q),0)<28;
}
export function armDeparture(t,actual){
 const base=t?.anchor,next=nextAnchor(base);
 if(!next)return null;
 const s={v:1,base,next,terminalRev:t.data.frame.rev,phase:'armed',from:actual,pos:actual,remaining:[],walked:0,moves:0};
 return validDeparture(s,t,next)?structuredClone(s):null;
}
export function createDepartureStore(storage,lock,st,getCurrent,mountHeld){
 function load(t,a){
  try {const prior=st.load(t.anchor);
   if(prior.status!=='terminal'||!equal(prior.record,t))return null;
   const v=JSON.parse(storage.getItem(keyOf(a)+':lam-departure'));
   return validDeparture(v,t,a)?v:null;
  }catch{return null;}
 }
 function write(t,v,a,arming=false){
  if(!validDeparture(v,t,a)||arming!==(v.phase==='armed'))return Promise.resolve(false);
  return lock(keyOf(a),()=>{
   if(!mountHeld()||!equal(getCurrent(),arming?t.anchor:a))return false;
   const k=keyOf(a)+':lam-departure',raw=storage.getItem(k);
   const pinned=st.load(t.anchor);
   if(pinned.status!=='terminal'||!equal(pinned.record,t))return false;
   const old=load(t,a);
   if(raw!==null&&!old)return false;
   if(old&&equal(old,v))return true;
   if(arming?raw!==null:!old||old.phase==='arrived'||v.moves<old.moves||
      v.walked<old.walked||d(old.pos,v.pos)>v.walked-old.walked+.06||
      old.phase==='walking'&&v.moves===old.moves&&v.phase!=='arrived')return false;
   storage.setItem(k,JSON.stringify(v));
   return storage.getItem(k)===JSON.stringify(v);
  }).catch(()=>false);
 }
 return {load,arm:(t,v)=>write(t,v,v.next,true),save:(t,v)=>write(t,v,v.next)};
}
