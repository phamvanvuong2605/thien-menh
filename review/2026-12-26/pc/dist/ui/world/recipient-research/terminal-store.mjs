// Isolated research-only local scene memory for a terminal physical receipt.
// No profile content, goals, tasks, private journal, real game save, rewards,
// time advancement, or partial-transfer restore. A different legacy revision
// or invalid physical proof never resumes a previously delivered basket.
import {validCapture} from './snapshot.mjs';
const exact=(o,keys)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const point=p=>exact(p,['x','y'])&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const expectedBasket={x:10.668119312436804,y:9.665793731041456};
const validLegacy=w=>w&&typeof w.session==='string'&&/^[a-f0-9]{32}$/.test(w.session)&&Number.isSafeInteger(w.n)&&w.n>0&&['atHall','outHall'].includes(w.step);
export function terminalValid(s,legacy){
 if(!validLegacy(legacy)||!exact(s,['v','legacy','frame','deposit','an','lam','latches','joinedTag'])||s.v!==1||
  !exact(s.legacy,['session','n','step'])||s.legacy.session!==legacy.session||s.legacy.n!==legacy.n||s.legacy.step!==legacy.step||
  !validCapture(s.frame)||s.frame.session!==legacy.session||s.frame.phase!=='outside-rest'||s.frame.mode!=='loaded-walk'||s.frame.deposit!=='hall'||
  distance(s.frame.pos,{x:14,y:20.75})>.05||!point(s.an)||!point(s.lam)||distance(s.an,{x:11.51,y:8.70})>.31||
  distance(s.lam,s.legacy.step==='atHall'?{x:8.86,y:14.3}:{x:12.94,y:16.36})>.7||s.latches!==1||s.joinedTag!==true||
  !exact(s.deposit,['carrier','from','settledAt','basket','walked'])||s.deposit.carrier!=='market'||
  ![s.deposit.from,s.deposit.settledAt,s.deposit.basket].every(point)||distance(s.deposit.basket,expectedBasket)>.04||
  !Number.isFinite(s.deposit.walked)||s.deposit.walked<=1.2||distance(s.deposit.settledAt,s.deposit.basket)>.83)return false;
 return true;
}
export function captureTerminal({legacy,view,route,deposit,tag,an,lam}){
 const c=view?.custody,tr=view?.transfer;
 if(!legacy||view?.invalidated||view?.done!==true||c?.phase!=='outside-rest'||route?.loaded!==true||route.phase!=='parked-at-walkable-edge'||!tag?.tag||tag.tag.deposit!==deposit||!route.records?.some(r=>r.type==='crossed-gate'&&r.direction==='out'))return null;
 const s={v:1,legacy:{session:legacy.session,n:legacy.n,step:legacy.step},
   frame:{v:1,session:legacy.session,rev:c.rev,deposit:'hall',phase:c.phase,mode:view.mode,pos:{...route.position},
     counts:[c.redBasket,c.woodenScoop,c.inAir,c.clothBag],scoopParked:c.scoopParked,bagClosed:c.bagClosed,t:tr?.t??0,event:tr?.event??0,opening:view.opening,closing:view.closing},
   deposit:{carrier:deposit.carrier,from:{...deposit.from},settledAt:{...deposit.settledAt},basket:{...deposit.basket},walked:deposit.walked},an:{...an},lam:{...lam},latches:tag.latches,joinedTag:true};
 return terminalValid(s,legacy)?s:null;
}
// AtHall -> outHall is the same material batch, not a second delivery.
export function pendingCompatible(prior,current){
 return !!(prior&&validLegacy(current)&&terminalValid(prior,prior.legacy)&&
  prior.legacy.session===current.session&&prior.legacy.step==='atHall'&&
  current.step==='outHall'&&current.n===prior.legacy.n+1);
}
export function updateTerminalDeparture(prior,current,{an,lam,deposit,tag}){
 if(!pendingCompatible(prior,current)||!deposit||!tag?.tag||tag.tag.deposit!==deposit||
  distance(deposit.basket,prior.deposit.basket)>.04||distance(deposit.settledAt,prior.deposit.settledAt)>.04||
  !point(an)||!point(lam))return null;
 const s={...structuredClone(prior),legacy:{session:current.session,n:current.n,step:current.step},an:{...an},lam:{...lam}};
 return terminalValid(s,current)?s:null;
}
export function makeTerminalStore(storage,key){
 if(!storage||typeof key!=='string'||!key.startsWith('thien-menh.recipient-research-terminal-v1.'))throw TypeError('research namespace required');
 const raw=()=>{try{return storage.getItem(key);}catch{return null;}};
 function load(legacy){try{const s=JSON.parse(raw());return terminalValid(s,legacy)?s:null;}catch{return null;}}
 function pending(legacy){try{const s=JSON.parse(raw());return pendingCompatible(s,legacy)?s:null;}catch{return null;}}
 function write(s,legacy){if(!terminalValid(s,legacy))return false;try{
   const prior=raw();
   if(prior!==null){
    if(JSON.stringify(load(legacy))===JSON.stringify(s))return true;
    const past=pending(legacy);
    if(!past||JSON.stringify(past.frame)!==JSON.stringify(s.frame)||JSON.stringify(past.deposit)!==JSON.stringify(s.deposit))return false;
   }
   storage.setItem(key,JSON.stringify(s));return raw()===JSON.stringify(s);
  }catch{return false;}}
 function clear(legacy){const s=load(legacy)||pending(legacy);if(!s)return false;try{storage.removeItem(key);return raw()===null;}catch{return false;}}
 return {load,pending,write,clear};
}
