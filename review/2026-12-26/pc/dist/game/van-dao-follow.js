// Native per-topic adapter. Canonical world projections are supplied by the
// corresponding game reducers, captured under the caller's save write lock.
import {noticeRoutes,findChapter,freshFollow,validFollow,exact,dayNo,dayAllowed,noticeCandidates,observedOpportunity,newFollowRevision} from './van-dao-follow-policy.js';
import {today} from './tasks.js';
export {noticeRoutes};
export const followState=s=>s.vdFollow??freshFollow();
export const followRevision=s=>followState(s).rev;
export const validNativeFollow=s=>s.vdFollow===undefined||!!(s.profile&&validFollow(s.vdFollow));
const generation=()=>crypto.randomUUID();
const fields={
 bridge:['markSet','returnReady','returnObserved','thinReady','thinObserved'],
 water:['firstSeen','returnReady','returnObserved'],
 forge:['liftSeen','proofReady','proofOpened']
};
const gatesOk=x=>x?.visible===true&&x.unblocked===true&&x.locked===true;
const approaching=x=>x?.channel==='approach'&&x.entered===true&&x.anchor==='elder'&&x.screen==='home'&&
 !x.modal&&!x.quick&&!x.scenic&&gatesOk(x);
const reading=x=>x?.channel==='shelf'&&x.intent===true&&!x.quick&&
 ['dai','resident','ambient'].includes(x.source)&&['home','explore','thienco'].includes(x.screen)&&gatesOk(x);
const active=s=>Boolean(s.timer||s.battle||s.groveBattle);
const mayRead=(s,m)=>validFollow(m)&&m.scopes.length>0&&!s.tc?.paused&&!active(s);
// Do not build this projection before checking route permission. Even consent
// to the other route never calls a source not explicitly selected.
function projectWorld(project,route){
 const w=project(route);
 if(!exact(w,['rev',...fields[route],'dateFloor'])||!fields[route].every(k=>typeof w[k]==='boolean')||
   typeof w.rev!=='string'||w.rev.length<1||w.rev.length>120||
   w.dateFloor!==null&&dayNo(w.dateFloor)===null)throw Error('Chưa có dấu vết hợp lệ để báo tin.');
 return w;
}
function readCard(m,day,project){
 if(!m.card||!dayAllowed(m,day))return null;
 const c=findChapter(m.card.scene);
 const w=projectWorld(project,c.route);
 return observedOpportunity(m,c,w,day)?{...c,worldRev:w.rev,rev:m.rev}:null;
}
export function surfaceFollowNotice(s,gate,d,project,makeRev=generation){
 if(!approaching(gate)||!s.profile)return null;
 const m=followState(s);
 if(!mayRead(s,m))return null;
 const day=today(d),seen=new Map();
 for(const c of noticeCandidates(m,day)){
   if(!seen.has(c.route))seen.set(c.route,projectWorld(project,c.route));
   const w=seen.get(c.route);
   if(!observedOpportunity(m,c,w,day))continue;
   const n=newFollowRevision(m,{...m,shown:[...m.shown,c.id],lastOfferDay:day,card:{scene:c.id,on:day}},makeRev);
   return {state:{...s,vdFollow:n},preview:{...c,scene:c.id,worldRev:w.rev,rev:n.rev}};
 }
 return null;
}
export function readFollowNotice(s,gate,d,project){
 if(!reading(gate))return null;
 const m=followState(s);
 return mayRead(s,m)?readCard(m,today(d),project):null;
}
// Positive commands only from explicit controls. Deletion/disable/dismiss/mute
// do not read evidence, and stay possible after a bad clock jump.
export function actionFollowNotice(s,a,gate,d,project,makeRev=generation){
 const unchanged={state:s,opened:null};
 const negative=['disable','clear','mute','dismiss','decline'].includes(a?.pick);
 if(!s.profile||!a||!gate?.intent||gate.visible!==true||(!negative&&!reading(gate)))return unchanged;
 const m=followState(s),day=today(d);
 if(!validFollow(m)||a.rev!==m.rev)throw Error('Tin đã đổi ở cửa sổ khác. Hãy mở lại.');
 if(!negative&&(s.tc?.paused||active(s)||!dayAllowed(m,day)))return unchanged;
 if(a.pick!=='clear'&&!noticeRoutes.includes(a.route))return unchanged;
 let n={...m},opened=null;
 switch(a.pick){
   case 'enable':
     if(a.consent!==true||m.scopes.includes(a.route))return unchanged;
     n.scopes=[...m.scopes,a.route];n.muted=m.muted.filter(x=>x!==a.route);n.choiceDay=day;break;
   case 'disable':
     if(!m.scopes.includes(a.route))return unchanged;
     n.scopes=m.scopes.filter(x=>x!==a.route);n.muted=[...m.muted.filter(x=>x!==a.route),a.route];
     if(n.card&&findChapter(n.card.scene).route===a.route)n.card=null;
     break;
   case 'mute':
     if(!m.scopes.includes(a.route))return unchanged;
     n.scopes=m.scopes.filter(x=>x!==a.route);n.muted=[...m.muted,a.route];
     if(n.card&&findChapter(n.card.scene).route===a.route)n.card=null;
     break;
   case 'decline':
     if(gate.source!=='resident'||m.scopes.includes(a.route)||m.muted.includes(a.route))return unchanged;
     n.muted=[...m.muted,a.route];
     if(n.choiceDay===null)n.choiceDay=day;
     break;
   case 'dismiss':
     if(!n.card||n.card.scene!==a.scene||findChapter(a.scene)?.route!==a.route)return unchanged;
     n.card=null;break;
   case 'open':{
     if(!mayRead(s,m)||!m.card||m.card.scene!==a.scene||findChapter(a.scene)?.route!==a.route)return unchanged;
     const card=readCard(m,day,project);
     if(!card||card.worldRev!==a.worldRev)return unchanged;
     opened={scene:card.id,route:card.route};n.card=null;break; // Do not create world proof.
   }
   case 'clear':if(!s.vdFollow)return unchanged; n=freshFollow(m.rev);break;
   default:return unchanged;
 }
 return {state:{...s,vdFollow:newFollowRevision(m,n,makeRev)},opened};
}
export function stopNativeFollow(s,{forget=false}={},makeRev=generation){
 const old=s.vdFollow;
 if(!old)return s;
 if(!forget&&!old.scopes.length&&!old.card)return s;
 const n=forget?freshFollow(old.rev):{...old,scopes:[],card:null};
 return {...s,vdFollow:newFollowRevision(old,n,makeRev)};
}
export function resetImportedFollow(imported,localSameProfile,makeRev=generation){
 const n={...imported},local=localSameProfile?.vdFollow;
 delete n.vdFollow;
 if(local&&validFollow(local))n.vdFollow=newFollowRevision(local,{...local,scopes:[],card:null},makeRev);
 return n;
}
