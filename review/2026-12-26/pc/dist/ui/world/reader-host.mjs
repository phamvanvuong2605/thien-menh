// Isolated, anonymous reader proof. R41 adds a foreground-only model; never saved.
import {picture,ready} from './artwork.js';
import {createLiveStride} from './live-stride.mjs';
import {draw as drawReader,stateAdapter,readyReaderArt} from './reader-identity/paint.mjs';
import {support} from './reader-identity/gaze.mjs';
import {villageNavigation as nav} from './forge-stage.js';
import {project} from './layout.js';
import {distance} from './movement.js';
import {metric} from '../../game/grove-map.js';
import {trailLinks,trailWaypoints,trailEntry} from '../../game/trail-layout.js';
import {WAYBOARD,waySketch} from './public-wayboard.js';
import {createReaderTerminal,makeTerminalEvidence} from './reader-terminal.mjs';
import {createReader} from './reader-proof.mjs';
const side={x:11.6,y:18.6},portal={x:12.15,y:19.55};
const origin={x:11.85,y:17.25},gate=project(12,18.8);
const point=p=>Object.freeze({...p});
const coord=p=>p.x+','+p.y;
const nativeAnchors=new Map(Object.entries(trailWaypoints).map(([id,p])=>[coord(p),id]));
const nativeEdges=new Set(trailLinks.flatMap(([a,b])=>[a+'|'+b,b+'|'+a]));
const isNativeLeg=(a,b)=>nativeEdges.has(nativeAnchors.get(coord(a))+'|'+nativeAnchors.get(coord(b)));
const pt=p=>[p.x,p.y];
function segDistance(a,b,o,units,scaleY=1){
 const dx=b.x-a.x,dy=(b.y-a.y)*scaleY,ox=o.x-a.x,oy=(o.y-a.y)*scaleY;
 const length=dx*dx+dy*dy,t=length?Math.min(1,Math.max(0,(dx*ox+dy*oy)/length)):0;
 return units(o,{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
}
export function createReaderHost({autonomous=false,terminalOptions=null}={}){
 const id='wayboard-study-reader',study=createReader(id);
 const prefix='/assets/reader-identity/';
 const art={body:picture(prefix+'Nguoi-doc-van-study.png'),rearAtlas:picture(prefix+'reader-rear.webp'),readAtlas:picture(prefix+'reader-read.webp')};
 let artMemory={rear:0,read:0,mirror:1},artPose=null;
 const updateArt=dt=>{artPose=stateAdapter(gaitPose,{stage,dt,zone,board:WAYBOARD.post},artMemory);};
 let p={...origin},vGait=createLiveStride(pt(project(p.x,p.y)),{initialDir:[-1,1]});
 let zone='village',stage='approaching-board',path=[],crossed=false,follow=false,gait=vGait,gaitPose=gait.view();
 let actualMark=null,blockedBy=null,priorLeg=-1,painted=0,trailPainted=0,readPose=null,reading=null;
 let apronPainted=false,transferSource=null,computedSteps=0,unmountedSteps=0;
 let trailViewportPainted=0,firstTrailMount=null,firstTrailDraw=null,lastUnmounted=null;
 const computedSnapshot=()=>({p:{...p},computedSteps,unmountedSteps,trailPainted});
 const records=[];
 const geometry={expected:waySketch.route.slice().reverse(),apron:portal,readerSide:side};
 function restoreTerminal(at){
  zone='trail';stage='restored-terminal';p={...at};
  gait=createLiveStride(pt(p),{initialDir:[0,-1]});gaitPose=gait.view();artMemory={rear:0,read:0,mirror:1};updateArt(0);
 }
 const terminal=terminalOptions?createReaderTerminal({...terminalOptions,onRestored:restoreTerminal,geometry}):null;
 const authorized=()=>!terminal||terminal.canAct();
 function event(type,more={}){records.push({type,zone,p:{...p},...more});}
 const artOK=()=>Object.values(art).every(ready)&&readyReaderArt(art);
 const shown=(tile)=>authorized()&&tile===zone&&artOK()&&gaitPose.valid;
 const board=document?.documentElement;
 function tickVillage(dt,obstacles=[]){
  if(!authorized()||zone!=='village'||!artOK()||!(dt>0)||board?.dataset.moving==='false')return;
  dt=Math.min(.045,dt);
  const dest=stage==='approaching-board'?side:stage==='walking-gate'?portal:null;
  let moving=false,heading=null;
  blockedBy=null;
  if(dest&&distance(p,dest)<.021){
    if(stage==='approaching-board'){stage='waiting-to-read';event(stage);}
    else if(crossed){stage='outer-portal';event('feet-at-outer-portal');}
    else stage='gate-proof-missing';
    path=[];
  }else if(dest){
    while(path.length&&distance(p,path[0])<.015)path.shift();
    if(!path.length){const r=nav.route(p,dest);if(r.length&&distance(r.at(-1),dest)<.03)path=r;}
    const q=path[0];
    if(q){
      const d=distance(p,q),speed=Math.min(d,1.33*dt),next=nav.move(p,(q.x-p.x)*speed/d,(q.y-p.y)*speed/d);
      const obstruction=obstacles.find(o=>o.pos&&distance(next,o.pos)<.47&&distance(next,o.pos)<distance(p,o.pos)-1e-5);
      if(obstruction)blockedBy=obstruction.id;
      else if(distance(p,next)>.00001){
        const a=project(p.x,p.y),b=project(next.x,next.y);
        if(stage==='walking-gate'&&!crossed&&a.y<gate.y&&b.y>=gate.y){
          const x=a.x+(b.x-a.x)*(gate.y-a.y)/(b.y-a.y);
          if(Math.abs(x-gate.x)<25){crossed=true;event('crossed-gate-plane',{x,gateX:gate.x});}
        }
        p=next;moving=true;
      }else path=[];
    }
  }
  if(stage==='waiting-to-read'){
   const a=project(p.x,p.y),b=project(WAYBOARD.post.x,WAYBOARD.post.y);
   heading=[b.x-a.x,b.y-a.y];
  }
  gaitPose=gait.update(pt(project(p.x,p.y)),{dt,moving,heading,restOffsets:stage==='waiting-to-read'?support:null});
  updateArt(dt);
 }
 function draw(ctx,tile,light,inViewport=false){
  if(!shown(tile)||!artPose)return false;
  ctx.save();
  if('filter' in ctx&&light!=='day')ctx.filter='brightness(.87) saturate(.86)';
  const drawn=drawReader(ctx,art,gaitPose,artPose);ctx.restore();
  if(!drawn.drawn)return false;
  if(tile==='trail'){
   if(!firstTrailDraw){firstTrailDraw=computedSnapshot();event('first-trail-paint',{computedSteps,inViewport});}
   trailPainted++;
   if(inViewport)trailViewportPainted++;
  }else{
   painted++;
   if(stage==='outer-portal'&&!apronPainted){apronPainted=true;event('painted-feet-at-outer-portal');}
  }
  return true;
 }
 function sightFlags(){
  const s=gaitPose.dir,a=project(p.x,p.y),b=project(WAYBOARD.post.x,WAYBOARD.post.y),dx=b.x-a.x,dy=b.y-a.y,mag=Math.hypot(dx,dy);
  return {candidate:zone==='village'&&stage==='waiting-to-read'&&shown('village')&&mag>1,planted:gaitPose.stationary&&gaitPose.feet.every(f=>f.phase==='support'),
    facingPaper:mag>1&&(s[0]*dx+s[1]*dy)/mag>.96&&artPose?.visualRead===true};
 }
 function observeFrame({board:seen,journal,readerDrawn,lightSufficient,faceClear,at}){
  const f=sightFlags();
  if(!f.candidate||!f.planted||!f.facingPaper||!readerDrawn||seen?.owner!=='posted'||journal?.phase!=='gate'||
     journal.origin!=='performed-live'||journal.rev!==seen?.revision||!lightSufficient||!faceClear||!Number.isFinite(at)){
   reading=null;return false;
  }
  if(!reading||reading.version!==journal.rev||at-reading.last>.22||at<reading.last){
   reading={version:journal.rev,since:at,last:at,frames:1};
   event('first-readable-native-frame',{at});
   return false;
  }
  reading.last=at;reading.frames++;
  if(reading.frames<5||at-reading.since<.65)return false;
  const r=study.observe({reader:{id,feet:{...p},...f},scene:'village',
   post:{owner:seen.owner,savedPhase:journal.phase,version:journal.rev,id:seen.id,feet:WAYBOARD.post},
   paperPaintedAt:seen.id,paperVersion:seen.revision,faceClear,lightSufficient,drawing:seen.drawing});
  if(!r.board||terminal&&!terminal.start(journal.rev))return false;
  actualMark={revision:journal.rev,centre:{...p},board:{...WAYBOARD.post},phase:r.why};
  readPose={...f};stage='walking-gate';path=[];
  event('learned-from-posted-painted-face',{revision:journal.rev,sightedLegs:seen.drawing.legibleSegments.length});
  return true;
 }
 function requestFollow(){
  if(autonomous)return;
  follow=zone==='village'&&stage==='outer-portal'&&crossed&&distance(p,portal)<.022;
  if(follow)event('viewer-chose-existing-gate');
 }
 function transfer(via){
  if(!authorized()||zone!=='village'||stage!=='outer-portal'||!crossed||distance(p,portal)>=.022||
    (via==='own-gate'?(!autonomous||!apronPainted):via!=='viewer-gate'||autonomous||!follow))return false;
  const outcome=study.cross({id,from:'village-apron',to:'trail-entry',actualCross:crossed,authorizedPortal:true,trailFeet:trailEntry});
  if(outcome.phase!=='trail')return false;
  zone='trail';p={...trailEntry};stage='trail-observed-stroke';follow=false;
  // New renderer coordinates at the native portal, not retaining village screen-space feet.
  gait=createLiveStride(pt(p),{initialDir:[0,-1]});gaitPose=gait.view();artMemory={rear:0,read:0,mirror:1};updateArt(0);
  transferSource=via;event('same-reader-from-portal',{transferSource});
  return true;
 }
 function enterTrail(fromMap){return fromMap&&transfer('viewer-gate');}
 function ownGate(){return transfer('own-gate');}
 function mountTrail(){
  if(authorized()&&zone==='trail'&&!firstTrailMount){firstTrailMount=computedSnapshot();event('first-trail-mount',{computedSteps});}
 }
 function tickTrail(dt,obstacles=[],mounted=true){
  if(!authorized()||zone!=='trail'||!(dt>0)||board?.dataset.moving==='false'||!artOK())return;
  if(stage==='restored-terminal'||stage==='at-observed-destination'||stage==='no-ink-beyond-here')return;
  blockedBy=null;
  const before={...p};
  const r=study.advance({sameActor:true,knownLeg:isNativeLeg,budget:Math.min(6,105*dt),
   visibleClear:(a,b)=>{
    // Only test the next 6px, including an already-live bystander and player.
    // No global fallback solver on the trail. Let a body already in overlap walk away.
    const obstruction=obstacles.find(o=>o.pos&&metric(b,o.pos)<(o.radius??22)&&
      metric(b,o.pos)<metric(a,o.pos)-1e-4||
      o.pos&&metric(a,o.pos)>=(o.radius??22)&&metric(b,o.pos)>=(o.radius??22)&&
      segDistance(a,b,o.pos,metric,1/.72)<(o.radius??22));
    if(obstruction)blockedBy=obstruction.id;
    return !obstruction;
   }});
  if(r.feet)p=r.feet;
  const moving=metric(before,p)>.00001;
  if(moving){
   computedSteps++;
   if(!mounted){unmountedSteps++;lastUnmounted=computedSnapshot();}
  }
  if(r.leg!==priorLeg){event('ink-leg',{index:r.leg});priorLeg=r.leg;}
  if(stage!==r.why&&!moving)event(r.why,{blockedBy});
  stage=r.why;
  if(terminal&&stage==='at-observed-destination')
   terminal.settle(actualMark.revision,makeTerminalEvidence({events:records,mark:actualMark,feet:p},geometry));
  gaitPose=gait.update(pt(p),{dt,moving});
  updateArt(dt);
 }
 return Object.freeze({shown,draw,tickVillage,sightFlags,observeFrame,requestFollow,enterTrail,ownGate,mountTrail,tickTrail,pos:()=>point(p),cancelFollow:()=>{follow=false;},
   dispose:()=>terminal?.dispose(),terminalState:()=>terminal?.detail()??null,
   state:()=>({id,zone,stage,terminal:terminal?.detail()??null,p:{...p},crossed,follow,actualMark,readPose,blockedBy,painted,trailPainted,leg:priorLeg,
      autonomous,apronPainted,transferSource,computedSteps,unmountedSteps,trailViewportPainted,firstTrailMount,firstTrailDraw,lastUnmounted,
      reading:reading&&{...reading},gait:{valid:gaitPose.valid,planted:gaitPose.feet.some(f=>f.phase==='support')},records:records.slice()})});
}
