import {fitBoard,drawWayboardInk} from './wayboard-ink.mjs';
// Research: an existing surveyor and steward act on a public wayboard.
// This object is not the old register, a clue unlock, a quest or a save field.
import {project} from './layout.js';
import {trailWaypoints,trailWater} from '../../game/trail-layout.js';
import {issueWayboardFoot} from '../../game/public-wayboard-state.js';
import {encounterClues} from '../../game/encounter-data.js';
import {distance,between,navigationFor} from './movement.js';
import {villageNavigation as nav,stationSolids,workBay} from './forge-stage.js';

export const WAYBOARD=Object.freeze({
 desk:{x:10.930,y:9.230},
 // The surveyor sees the empty seat from the front, then steps to the side
 // to leave the board. These are public, walkable points, not destinations
 // at the old paper or the hidden underside of the architecture.
 survey:{x:10.258,y:10.085},stand:{x:10.599,y:9.872},
 rest:{x:13.25,y:15.40},
 arrival:{x:12.15,y:19.55},read:{x:11.527,y:9.725},
 post:{x:10.96,y:18.85}
});
const foot=p=>project(p.x,p.y);
function idle(actor,face){actor.pose='idle';actor.direction={x:face,y:1};actor.stepVec=null;}
function release(actor){actor.shift='';actor.wait=0;actor.path=[];actor.station='';actor.settled=false;actor.attention=0;}
const point=(x,y)=>({x,y});
export const returnSites=Object.freeze(['bank','brook','bridgeWest','bridge','bridgeEast','west','fork','south','turn','crest','slope','lowBend','entry']);
export const waySketch=Object.freeze({
 route:returnSites.map(k=>trailWaypoints[k]),
 water:trailWater,
 start:trailWaypoints.bank,
 bridge:trailWaypoints.bridge,
 turn:trailWaypoints.fork,
 finish:trailWaypoints.entry
});
const inkArt=fitBoard(waySketch);
const pointsSvg=arr=>arr.map(p=>p.x+','+p.y).join(' ');
export function wayboardLookMarkup(){
 const {start,bridge,turn,finish,route,water}=waySketch;
 const pin=(p,t,dx,dy)=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="#d0a561" stroke="#4a3c2d" stroke-width="4"/><text x="'+(p.x+dx)+'" y="'+(p.y+dy)+'" fill="#493928" font-size="30" paint-order="stroke" stroke="#e4cea2" stroke-width="7" stroke-linejoin="round">'+t+'</text>';
 const drawing='<svg viewBox="110 345 645 480" role="img" aria-label="Từ bờ suối, qua cầu đá, qua ngã ba về cổng" style="display:block;width:min(100%,366px);height:auto;max-height:min(33vh,276px);margin:.4rem auto;background:#e5cda0;border:1px solid #9d7a54"><polygon fill="#83a49b" points="'+pointsSvg(water.map(([x,y])=>({x,y})))+'"/><polyline fill="none" stroke="#624631" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" points="'+pointsSvg(route)+'"/>'+pin(start,'Bờ suối',-15,-24)+pin(bridge,'Cầu đá',12,47)+pin(turn,'Ngã ba',12,-12)+pin(finish,'Cổng làng',-144,4)+'</svg>';
 return '<article class="place-dialog" data-wayboard-card><div style="grid-column:1/-1"><h2 id="wayboard-title">Ván chỉ lối ở cổng</h2>'+drawing+'<p><strong>Tạ Vân ghi:</strong> '+encounterClues['safe-crossing'].text+'</p><button type="button" data-action="close">Rời ván</button></div></article>';
}
export function createWayboard(vis,session={},journal=null){
 const surveyor=vis.find(n=>n.id==='hermit'),steward=vis.find(n=>n.id==='elder');
 const paths=new Map();
 const historic=journal?.read()?.phase;
 const anchor=historic==='gate'?'posted':historic==='desk'?'desk':historic==='transit'?'custody':null;
 const known=journal?anchor:session.ground;
 const retained=surveyor&&steward&&['desk','posted','ground','custody'].includes(known)?known:null;
 let phase=retained==='desk'?'waiting':retained==='posted'?'posted':retained==='ground'?'set-aside':retained==='custody'?'held':'quiet',owner=retained||'absent';
 let lastGround=retained==='ground'&&nav.walkable(session.location)?{...session.location}:null;
 if(retained==='ground'&&!lastGround){owner='absent';phase='quiet';}
 let elapsed=0,armed=Boolean(retained)||historic==='transit',seenDuty=Boolean(retained),landing=false,returnElapsed=0;
 let pending=null,alive=true,resumeWait=0;
 let snapshot={phase,owner};
 function go(n,dest,frame,speed){
   if(n.id===frame.target)return false;
   if(distance(n.pos,dest)<.085){paths.delete(n);return true;}
   let p=paths.get(n);
   if(!p||p.dest!==dest||!p.list.length){p={dest,list:nav.route(n.pos,dest),retry:0};paths.set(n,p);}
   const next=p.list[0];if(!next)return false;
   const d=distance(n.pos,next);
   if(d<.037){p.list.shift();return false;}
   const q=between(n.pos,next,Math.min(1,speed*frame.dt/d));p.retry-=frame.dt;
   const blocker=[frame.viewer,...vis.filter(v=>v!==n&&(!frame.away||v!==steward)).map(v=>v.pos)].find(other=>other&&distance(q,other)<.44&&distance(q,other)<distance(n.pos,other)-.00001);
   if(blocker){
     idle(n,n.direction.x);
     if(p.retry>0)return false;
     p.retry=.7;
     const around=navigationFor([...stationSolids,workBay,{...blocker,r:.248}]);
     if(around.walkable(n.pos)&&around.walkable(dest)){const route=around.route(n.pos,dest);if(route.length&&distance(route.at(-1),dest)<.06)p.list=route;}
     return false;
   }
   if(!nav.walkable(q)){paths.delete(n);return false;}
   const dx=q.x-n.pos.x,dy=q.y-n.pos.y,v=foot(point(dx,dy)),stride=Math.hypot(dx,dy);
   n.pos=q;n.phase+=Math.PI*2*stride/.92;n.pose='walk';n.stepVec={x:v.x/stride,y:v.y/stride};
   n.direction={x:Math.abs(v.x)>.01?Math.sign(v.x):n.direction.x,y:Math.sign(v.y)};
   return false;
 }
 function start(next){phase=next;elapsed=0;}
 function setAside(at){
   if(!nav.walkable(at))return false;
   // Snapshot is the previous, actually painted actor foot. VD4's scheduler
   // may already have moved its actor before this controller sees preemption.
   // Set the same material down there, never jump it back to the desk/forward to gate.
   lastGround={...at};session.ground='ground';session.location={...at};
   owner='ground';start('set-aside');return true;
 }
 // No ground rewrite for a committed lift: the saved fact is custody.
 // Resume from the native lift anchor, never from an invented later place.
 function holdTransit(wait=0){
   delete session.ground;delete session.location;
   owner='custody';start('held');landing=false;
   release(steward);paths.clear();resumeWait=wait;
 }
 function resumeFromAnchor(){
   owner='steward';idle(steward,-1);landing=true;returnElapsed=0;start('carry-board');
 }
 function publish(){
  snapshot={phase,owner,ground:lastGround?{...lastGround}:null,surveyor:{...surveyor.pos},steward:{...steward.pos},elapsed,armed,seenDuty,landing};
 }
 function queue(kind,next,anchorAt){
   if(!journal){next();return;}
   if(pending)return;
   pending={kind,next,anchorAt,rev:journal.read().rev,sent:false};
   start(kind+'-write');
 }
 // Flush from canvas after the material frame, not by observing a clock
 // or a player clicking the desk. The lock may take time; stay planted.
 function flush(){
   const q=pending;if(!alive||!q||q.sent)return;
   q.sent=true;
   Promise.resolve(journal.commit(issueWayboardFoot(q.kind),q.rev,()=>alive&&pending===q&&!q.invalid)).catch(()=>null).then(result=>{
     if(!alive||pending!==q)return;
     pending=null;
     if(result?.ok){q.next();publish();return;}
     const live=journal.read().phase;
     release(surveyor);release(steward);landing=false;
     if(live==='gate'){owner='posted';session.ground='posted';start('posted');}
     else if(live==='desk'){owner='desk';session.ground='desk';start('waiting');}
     else if(live==='transit')holdTransit(2);
     else{owner='absent';start('quiet');}
     publish();
   });
 }
 function mount(away,stationClaimed){
   if(historic==='transit'&&!away&&!stationClaimed&&surveyor&&steward&&journal.canResume?.()){
     // Mount is before the first canvas frame, so this restores the committed
     // checkpoint, not a teleport of an already visible resident.
     steward.pos={...WAYBOARD.read};release(steward);resumeFromAnchor();
   }else if(journal&&historic==='desk'&&!away&&!stationClaimed&&surveyor&&steward){
     // A cold reload did not witness the regional handoff. Start from the
     // actual native hall position rather than fabricating a return at gate.
     landing=true;returnElapsed=0;
   }else if(!journal&&session.ground==='desk')reconcile(true,away,stationClaimed);
 }
 function reconcile(wasAway,away,blockedByStall){
   if(!surveyor||!steward||blockedByStall||away||!wasAway||!seenDuty||['posted','ground','custody'].includes(owner))return;
   // Duty ownership still lives in elderDuty/exploration. After authority
   // returns to the village, the one existing model enters through its gate.
   // This is a region-boundary placement, not a second elder or a hop at the desk.
   steward.pos={...WAYBOARD.arrival};
   release(steward);
   landing=true;returnElapsed=0;
 }
 function update(frame){
   if(!surveyor||!steward)return;
   if(pending){
     // An already painted gate contact is not authority to commit later
     // through an interruption while waiting on another window's lock.
     if(pending.kind==='gate'&&(frame.stall||frame.away||!journal.canResume?.())){
       pending.invalid=true;
       if(owner!=='custody')holdTransit();
     }
     publish();return;
   }
   if(frame.stall){
     if(!['quiet','posted','set-aside'].includes(phase)){
       if(owner==='steward'||owner==='gate-pending'||phase==='recover-anchor'){
         if(journal?.read().phase==='transit')holdTransit();else setAside(snapshot.steward??steward.pos);
       }
       if(owner==='surveyor')setAside(snapshot.surveyor??surveyor.pos);
       if(owner==='desk')start('waiting');
       else if(owner==='absent')start('quiet');
       release(surveyor);release(steward);paths.clear();landing=false;
     }
     publish();return;
   }
   if(frame.away){
      if(!armed&&phase==='quiet'&&(!journal||journal.read().phase==='none')&&(!journal?.authorizeStart||journal.authorizeStart())){armed=true;seenDuty=true;owner='surveyor';start('approach');}
      if(['carry-board','post','recover-anchor'].includes(phase)){
         if(journal?.read().phase==='transit')holdTransit();
         else if(setAside(snapshot.steward??steward.pos)){landing=false;release(steward);}
      }
   }
   if(!frame.away&&owner==='custody'&&journal.canResume?.()){
      resumeWait-=frame.dt;
      if(resumeWait<=0&&phase==='held'){landing=true;returnElapsed=0;start('recover-anchor');}
      if(phase==='recover-anchor'&&go(steward,WAYBOARD.read,frame,1.54))resumeFromAnchor();
   }else if(!frame.away&&journal?.read().phase==='transit'&&owner==='steward'&&!journal.canResume?.()){
      holdTransit();

   }
   elapsed+=frame.dt;if(landing)returnElapsed+=frame.dt;
   if(phase==='approach'){
     if(go(surveyor,WAYBOARD.survey,frame,.97)){idle(surveyor,1);start('listen');}
   }else if(phase==='listen'){
     idle(surveyor,1);
     if(elapsed>1.65)start('leave-board');
   }else if(phase==='leave-board'){
     if(go(surveyor,WAYBOARD.stand,frame,.67)){
       idle(surveyor,1);owner='desk';
       queue('desk',()=>{session.ground='desk';start('surveyor-exit');},surveyor.pos);
     }
   }else if(phase==='surveyor-exit'){
     if(go(surveyor,WAYBOARD.rest,frame,1.05)){release(surveyor);start('waiting');}
   }
   if(landing&&!frame.away&&!['take','carry-board','post','posted','recover-anchor'].includes(phase)){
     const atDesk=go(steward,WAYBOARD.read,frame,1.54);
     if(atDesk)idle(steward,-1);
     if(atDesk&&owner==='desk'&&phase==='waiting'){start('take');}
   }
   if(phase==='take'){
     idle(steward,-1);
     if(elapsed>1.35)queue('lift',()=>{owner='steward';delete session.ground;delete session.location; start('carry-board');},steward.pos);
   }else if(phase==='carry-board'){
     if(go(steward,WAYBOARD.post,frame,1.46)){idle(steward,-1);start('post');}
   }else if(phase==='post'){
     idle(steward,-1);
     if(elapsed>.86){
       owner='gate-pending';
       queue('gate',()=>{owner='posted';session.ground='posted';start('posted');landing=false;release(steward);},steward.pos);
     }
   }
   if(landing&&returnElapsed>22&&phase==='recover-anchor'){holdTransit(4);}
   if(landing&&returnElapsed>22&&!['carry-board','post','posted'].includes(phase)){
     // Bank duty has already ended. Restore native hall routines even if a
     // viewer blocks the return lane; don't pretend the public object moved.
     landing=false;release(steward);
   }
   if(elapsed>19&&['approach','leave-board','surveyor-exit','carry-board'].includes(phase)){
     // A player standing exactly on a recipient's feet should not strand the
     // native schedule. Keep only an object actually left, never a false delivery.
     if(phase==='surveyor-exit'){release(surveyor);start('waiting');}
     else if(phase==='carry-board'){
       if(journal?.read().phase==='transit')holdTransit(4);
       else if(setAside(steward.pos)){release(steward);landing=false;}
     }
     else if(owner==='surveyor'){owner='absent';release(surveyor);start('quiet');}
   }
   publish();
 }
 function owns(n){
   if(n===surveyor)return ['approach','listen','leave-board','surveyor-exit','desk-write'].includes(phase);
   if(n===steward)return landing||['take','carry-board','post'].includes(phase);
   return false;
 }
 function worldBoard(ctx,night,carry){
   ctx.save();
   if(carry)ctx.rotate(-.075);
   else {ctx.fillStyle='#151e1a75';ctx.beginPath();ctx.ellipse(3,2,25,5,0,0,Math.PI*2);ctx.fill();}
   const beam=ctx.createLinearGradient(-20,-34,18,-4);
   beam.addColorStop(0,night?'#736145':'#8c6c45');beam.addColorStop(.54,'#9f7b50');beam.addColorStop(1,'#503c2d');
   ctx.fillStyle=beam;ctx.strokeStyle='#372f26';ctx.lineWidth=1.5;
   ctx.beginPath();ctx.moveTo(-20,-39);ctx.lineTo(22,-41);ctx.lineTo(24,-10);ctx.lineTo(-21,-7);ctx.closePath();ctx.fill();ctx.stroke();
   for(let x of [-17,19]){
     ctx.fillStyle='#66503a';ctx.fillRect(x,-39,2,31);
     if(!carry){ctx.fillStyle='#4e4131';ctx.fillRect(x+1,-9,3,11);}
   }
   const paper=ctx.createLinearGradient(-14,-35,17,-10);
   paper.addColorStop(0,night?'#d4b995':'#e1cba0');paper.addColorStop(.6,night?'#a89671':'#c5aa7d');paper.addColorStop(1,'#9b815d');
   ctx.fillStyle=paper;
   ctx.beginPath();ctx.moveTo(-14,-35);ctx.lineTo(15,-36);ctx.lineTo(18,-14);ctx.lineTo(-16,-12);ctx.closePath();ctx.fill();
   drawWayboardInk(ctx,inkArt,{night});
   ctx.strokeStyle='#483a29';ctx.lineWidth=1.1;
   ctx.beginPath();ctx.moveTo(-16,-36);ctx.lineTo(-11,-37);ctx.moveTo(13,-14);ctx.lineTo(18,-14);ctx.stroke();
   ctx.restore();
 }
 function layers(ctx,light,onReaderPaint){
   if(owner==='absent'||owner==='custody'||owner==='surveyor'&&!surveyor)return [];
   const night=light==='night',draw=(p,fn,ofs=0)=>({p,depth:p.y+ofs,draw:fn});
   if(owner==='ground'&&lastGround)return [draw(foot(lastGround),()=>worldBoard(ctx,night,false))];
   if(owner==='desk')return [draw(foot(point(WAYBOARD.desk.x-.24,WAYBOARD.desk.y+.5)),()=>worldBoard(ctx,night,false))];
   if(owner==='posted'||owner==='gate-pending')return [draw(foot(WAYBOARD.post),()=>{
     worldBoard(ctx,night,false);
     if(owner==='posted'&&onReaderPaint){
       const j=journal?.read();
       if(j?.phase==='gate'&&j.origin==='performed-live'&&inkArt.route.length===waySketch.route.length&&inkArt.glyphs.length===4)
         onReaderPaint({id:'wayboard-posted-paper',owner,revision:j.rev,drawing:{kind:'geometric',
           ink:waySketch.route,legibleSegments:waySketch.route.slice(1).map(()=>true),
           marks:{entry:{label:'Cổng làng',p:waySketch.finish},destination:{label:'Bờ suối',p:waySketch.start}}}});
     }
   },27)];
   const actor=owner==='surveyor'?surveyor:steward;
   return [draw(foot(actor.pos),()=>{ctx.translate(actor.direction.x>0?15:-14,-10);worldBoard(ctx,night,true);},1)];
 }
 function detach(){
   alive=false;
   if(!surveyor||!steward)return;
   if(owner==='surveyor')setAside(snapshot.surveyor??surveyor.pos);
   if((owner==='steward'||owner==='gate-pending')&&journal?.read().phase!=='transit')setAside(snapshot.steward??steward.pos);
   publish();
 }
 function canLook(person){
  return owner==='posted'&&person&&distance(person,WAYBOARD.post)<1.40;
 }
 function hitPosted(q,zoom,touch){
  if(!canLook(WAYBOARD.post))return false;
  const p=foot(WAYBOARD.post),x=q.x-p.x,y=q.y-p.y;
  const grow=touch?Math.max(0,24/zoom-20):0;
  return x>=-22-grow&&x<=24+grow&&y>=-42-grow&&y<=1;
 }
 function hitLook(q,person,zoom,touch){return canLook(person)&&hitPosted(q,zoom,touch);}
 function hidesMarker(id){return id==='hermit'&&owns(surveyor)||id==='elder'&&landing;}
 return {update,flush,mount,reconcile,owns,layers,hidesMarker,canLook,hitLook,hitPosted,detach,state:()=>snapshot};
}
