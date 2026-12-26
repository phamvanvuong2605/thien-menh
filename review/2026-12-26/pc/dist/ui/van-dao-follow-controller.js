import {surfaceFollowNotice,readFollowNotice,actionFollowNotice,followRevision,followState} from '../game/van-dao-follow.js';
import {followNoticeBadge,followNoticeRead} from './van-dao-follow.js';

// The shell supplies existing storage/save lock, route projections and
// current foreground gates. This controller never schedules or moves.
// persist() is synchronous and sets the shell's live state after the write.
// An attempted auto offer failing closed must not show a toast.
export function createFollowController(p){
 let seq=0,lastSite='',working=false;
 const clear=()=>{const host=p.holder();if(host)host.innerHTML='';};
 const invalidate=()=>{seq++;lastSite='';clear();};
 const now=()=>p.now?.()??new Date();
 const publish=(old,next)=>{if(next!==old)p.persist(next);};
 const safeApp=()=>p.approachGate();
 const mapWorld=(s,d)=>route=>p.project(s,route,d);
 function gate(site,changed){
   return {...safeApp(),channel:'approach',anchor:site,entered:changed};
 }
 function initial(g){
   return g.visible&&g.locked&&g.unblocked&&!g.quick&&!g.modal&&!g.scenic&&g.screen==='home'&&g.anchor==='elder'&&g.entered;
 }
 async function approach(site,{walked=false}={}){
   const changed=site!==lastSite;
   lastSite=site;
   const token=++seq;
   clear();
   const x=gate(site,walked===true&&changed);
   if(!initial(x)||!followState(p.getState()).scopes.length)return false;
   const stamp=p.identity(p.getState()),parent=p.holder(),before=p.getState();
   // Do not wait to save after the explorer has left or entered another view.
   try{
    return await p.lock(()=>{
      const g=gate(site,token===seq&&lastSite===site&&parent===p.holder());
      if(!initial(g)||!parent||p.getState()!==before)return false;
      const s=p.load(),d=now();
      if(p.identity(s)!==stamp)return false;
      const r=surfaceFollowNotice(s,g,d,mapWorld(s,d));
      if(!r)return false;
      publish(s,r.state);
      // An offer receipt and the DOM insert happen in the same synchronous
      // turn. Dropping a precomputed promise should not silently spend it.
      if(token!==seq||parent!==p.holder()||!initial(gate(site,true))||
        followRevision(p.getState())!==r.preview.rev)return false;
      parent.innerHTML=followNoticeBadge(r.preview);
      return true;
    });
   }catch{
    // Insufficient or stale evidence is not a publication/blocking error.
    return false;
   }
 }
 async function manual(action,source){
   if(working)return false;
   working=true;
   const stamp=p.identity(p.getState());
   try{
    const v=await p.lock(()=>{
      const s=p.load(),d=now();
      if(p.identity(s)!==stamp)return null;
      const g={...p.shelfGate(source),channel:'shelf',source,intent:true};
      if(action.pick==='read'){
        if(action.rev!==followRevision(s))throw Error('Tin đã đổi. Hãy mở lại.');
        return {card:readFollowNotice(s,g,d,mapWorld(s,d))};
      }
      const r=actionFollowNotice(s,action,g,d,mapWorld(s,d));
      publish(s,r.state);
      return {opened:r.opened,changed:r.state!==s};
    });
    if(!v)return false;
    if(v.card){p.modal(followNoticeRead(v.card));return true;}
    if(action.pick==='read'){clear();p.manualMessage('Tin này không còn ở đây. Bạn vẫn có thể đi đường thường.');return false;}
    if(v.opened){invalidate();p.openWorld(v.opened);return true;}
    if(v.changed){clear();p.refreshControls(source,action.pick);return true;}
    p.manualMessage('Chưa đổi được tin này. Hãy mở lại.');
    return false;
   }catch(e){
    p.manualMessage(e.message);
    return false;
   }finally{working=false;}
 }
 return Object.freeze({approach,manual,invalidate});
}
