// R44 research-only public terminal receipt. No task/save/chapter fields are read here.
// Shape/authority validation is not cryptographic resistance to manual origin-storage tampering.
import {metric} from '../../game/grove-map.js';

export const terminalNamespace='thien-menh.wayboard-reader-r44.';
export const opaqueEpoch=e=>typeof e==='string'&&/^[a-f0-9]{32}$/.test(e);
const shape=(o,keys)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const point=p=>shape(p,['x','y'])&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const near=(a,b,t=.002)=>point(a)&&point(b)&&metric(a,b)<=t;
const exact=(a,b)=>point(a)&&point(b)&&a.x===b.x&&a.y===b.y;
const copy=p=>({x:p.x,y:p.y});
const actual=(a,epoch,revision)=>Boolean(a&&a.epoch===epoch&&opaqueEpoch(epoch)&&typeof revision==='string'&&a.revision===revision);
const find=(events,kind,after)=>events.findIndex((r,i)=>i>after&&r.type===kind);

export function makeTerminalEvidence({events,mark,feet},{expected,apron,readerSide}){
 const learned=find(events,'learned-from-posted-painted-face',-1);
 const crossing=find(events,'crossed-gate-plane',learned);
 const stopped=find(events,'feet-at-outer-portal',crossing);
 const painted=find(events,'painted-feet-at-outer-portal',stopped);
 const portal=find(events,'same-reader-from-portal',painted);
 const arrive=find(events,'at-observed-destination',portal);
 if([learned,crossing,stopped,painted,portal,arrive].some(i=>i<0)||!mark||expected.length!==13)return null;
 const q=events[learned],gate=events[crossing],transfer=events[portal],end=events[arrive];
 if(q.revision!==mark.revision||q.sightedLegs!==12||q.zone!=='village'||gate.zone!=='village'||
  !near(mark.centre,readerSide,.039)||!near(mark.centre,q.p)||Math.abs(gate.x-gate.gateX)>=25||
  !Number.isFinite(gate.x)||!Number.isFinite(gate.gateX)||
  !near(events[stopped].p,apron,.039)||!near(events[painted].p,apron,.039)||events[painted].zone!=='village'||
  transfer.zone!=='trail'||transfer.transferSource!=='own-gate'||!exact(transfer.p,expected[0])||
  end.zone!=='trail'||!exact(end.p,expected.at(-1))||!exact(feet,end.p))return null;
 const legs=events.slice(portal+1,arrive).filter(r=>r.type==='ink-leg');
 if(legs.length!==13||legs.some((r,i)=>r.zone!=='trail'||r.index!==i||!near(r.p,expected[i],i===0?1:.002)))return null;
 return {seen:copy(mark.centre),apron:copy(events[painted].p),gateOffset:gate.x-gate.gateX,
  portal:copy(transfer.p),orderedInk:legs.map(r=>copy(r.p)),at:copy(end.p)};
}
function receiptValid(receipt,{expected,apron,readerSide}){
 return expected.length===13&&shape(receipt,['seen','apron','gateOffset','portal','orderedInk','at'])&&
  near(receipt.seen,readerSide,.039)&&near(receipt.apron,apron,.039)&&
  Number.isFinite(receipt.gateOffset)&&Math.abs(receipt.gateOffset)<25&&exact(receipt.portal,expected[0])&&
  Array.isArray(receipt.orderedInk)&&receipt.orderedInk.length===13&&
  receipt.orderedInk.every((p,i)=>near(p,expected[i],i===0?1:.002))&&exact(receipt.at,expected.at(-1));
}

export function createReaderTerminal({epoch,locks,storage,authority,quickAuthority,geometry,onRestored}){
 const key=terminalNamespace+epoch,lockName=key+'.lifetime';
 let held=false,disposed=false,status='acquiring',record=null,release=null;
 const leave=new Promise(done=>{release=done;});
 const canAct=()=>held&&!disposed&&['live','learned-live','terminal-live','restored-terminal'].includes(status)&&
  (record?actual(quickAuthority(),epoch,record.revision):quickAuthority()?.epoch===epoch);
 const mask=(s)=>{status=s;return false;};
 function write(r){storage.setItem(key,JSON.stringify(r));record=r;}
 async function run(){
  if(!opaqueEpoch(epoch)||!locks?.request)return mask('unavailable-no-lock');
  try{
   await locks.request(lockName,{mode:'exclusive',ifAvailable:true},async lock=>{
    if(disposed)return;
    if(!lock)return mask('locked-other-tab');
    held=true;
    const raw=storage.getItem(key);
    try{
     if(raw===null)status='live';
     else{
      const r=JSON.parse(raw),ok=shape(r,['v','epoch','revision','phase','receipt'])&&r.v===1&&r.epoch===epoch&&actual(authority(),epoch,r.revision);
      if(!ok)mask('unavailable-stale-or-invalid');
      else if(r.phase==='started'&&r.receipt===null){record=r;mask('interrupted-no-replay');}
      else if(r.phase==='terminal'&&receiptValid(r.receipt,geometry)){
       record=r;status='restored-terminal';onRestored(copy(r.receipt.at));
      }else mask('unavailable-stale-or-invalid');
     }
    }catch{mask('unavailable-store');}
    await leave;
    held=false;
   });
  }catch{mask('unavailable-no-lock');}
 }
 function start(revision){
  if(!canAct()||status!=='live'||record||!actual(authority(),epoch,revision))return mask('unavailable-witness');
  try{
   if(storage.getItem(key)!==null)return mask('unavailable-stale-or-invalid');
   write({v:1,epoch,revision,phase:'started',receipt:null});
   status='learned-live';return true;
  }catch{return mask('unavailable-store');}
 }
 function settle(revision,evidence){
  if(!canAct()||status!=='learned-live'||record?.revision!==revision||
    !actual(authority(),epoch,revision)||!receiptValid(evidence,geometry))return mask('unavailable-witness');
  try{
   if(storage.getItem(key)!==JSON.stringify(record))return mask('unavailable-stale-or-invalid');
   write({...record,phase:'terminal',receipt:evidence});
   status='terminal-live';return true;
  }catch{return mask('unavailable-store');}
 }
 void run();
 return Object.freeze({canAct,start,settle,key,status:()=>status,detail:()=>({status,key,phase:record?.phase??null}),
  dispose(){disposed=true;status='retired';release();}});
}
