import {checkpointStage} from './recipient-research/checkpoint-stage.mjs';
import {loadCompatible,createDepartureStore,armDeparture,nextAnchor,equal as exactAnchor} from './recipient-research/departure-store.mjs';
import {validLiftPartial,validTaggedLiftPartial} from './lam-cargo/lift-partial.mjs';
import {validTagPartial,materialFields} from './recipient-research/tag-partial.mjs';
import {validDirectPartial} from './recipient-research/direct-partial.mjs';
import {createDeskStore,captureDesk} from './recipient-research/shop-desk-arrival.mjs';
import {kernel as outdoorKernel} from './recipient-research/outdoor-terminal.mjs';
import {validCapture} from './recipient-research/snapshot.mjs';
import {captureTerminal,terminalValid,makeTerminalStore,updateTerminalDeparture} from './recipient-research/terminal-store.mjs';
import {createHallScene,samePlantedFeet,restoreTerminalScene} from './recipient-research/hall-scene.mjs';
import {createRecipientProbe} from './recipient-route-probe.js';
import {prepLamCustody,lamCustodyLayout,drawLamCustody} from './lam-custody.js';
import {prepLamSorting,drawLamWorker,drawLamTable} from './lam-sorting.js';
import {createBongHost} from './bong-host.js';
import {ridgePost,drawRidgePost} from './ridge-landmark.js';
import {createWayboard,WAYBOARD} from './public-wayboard.js';
import {stallScene} from '../../game/van-dao-world.js';
import {receivingDesk} from './van-dao-elder-duty.js';
import {vetCanWorldLayers} from './vet-can-world.js';
import {nearbyForgeObjects,forgeObjectHit,forgeVesselCore} from './forge-touch.js';
import {waterStoryLayers} from './van-dao-water-props.js';
import {forgeFrame} from '../audio.js';
import {createVeil,forgeBeat,forgeBodyHit,forgeClearance,forgeSign,villageNavigation,workshopArrival} from './forge-stage.js';
import {drawForgeFloor,drawForge,drawForgeFront,forgeArt} from './forge-art.js';
import {drawForgeHero,drawDao,loadForgeActors} from './forge-actors.js';
import {drawLantern,lampSlots,lampArt} from './lamps.js';
import {drawRealmAura,drawRiteAir,drawRiteFloor,riteFade,ritualDuration,ritualSpot,riteTitle} from './realm-effects.js';
import {SIZE,SPAWN,SX,SY,places,project,props,unproject,tileAt} from './layout.js';
import {between,distance,keyboardVector,movementFrame,panCamera,recoverPosition,villageStep,walkingSpeed} from './movement.js';
import {drawBridge,drawTerrain,mapTerrain,terrain,terrainArt} from './terrain.js';
import {drawActor,loadActors} from './actors.js';
import {imageStatus,ready,retryPictures,scenery} from './artwork.js';
import {canopyLight,castShadow,fixtureLight,groundLight,localLightAt,pool,propImage,shadow} from './lighting.js';
import {drawAir,fireflies,wildlife} from './air.js';
import {phases,skies} from './climate.js';
import {drawWater} from './water.js';
import {createEchoBasin,ECHO_SPOT,ECHO_STAND,ECHO_PAPER} from './echo-basin.js';
import {cancelSeedDuty,newResident,updateResident} from './routines.js';
import {obscures,opaqueAt} from './tan-sinh-occlusion.js';
import {createStall} from './van-dao-stall.js';
import {createVillageLife,lifeArt} from './tan-sinh-life.js';
import {personalSpace,residentStop,bodyHit} from './tan-sinh-meeting.js';

const interactionRadius=1.2;
const treeArt=art=>['pine','pine-low','pine-tall','ginkgo','bamboo','spirit-tree'].includes(art);
const {move,route}=villageNavigation;
const allMovement=['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright'];
const movingCss=()=>document.documentElement.dataset.moving!=='false';
const detailed=()=>document.documentElement.dataset.detail!=='light';
const markerPoint=(location,place)=> {
  const p=project(location.x,location.y);
  return {x:p.x+(place.panel==='landmark'?-16:0),y:p.y-(place.npc?84:place.panel==='landmark'?32:18)};
};
function marker(ctx,place,p,active) {
  if(!active){
    ctx.beginPath();ctx.arc(p.x,p.y,3.3,0,Math.PI*2);
    ctx.fillStyle='#ead09a';ctx.fill();
    ctx.strokeStyle='#1d322f';ctx.lineWidth=1.6;ctx.stroke();
    return {active:false,x:p.x,y:p.y};
  }
  ctx.font='600 13px system-ui,sans-serif';
  const w=ctx.measureText(place.name).width+26;
  ctx.beginPath();ctx.roundRect(p.x-w/2,p.y-14,w,26,6);
  ctx.fillStyle=active?'#e5c582':'#122728ef';ctx.fill();
  ctx.strokeStyle=active?'#fff2c0':'#d3b17eaf';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle=active?'#1c2924':'#fff0cd';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(place.name,p.x,p.y);
  return {active:true,x:p.x,y:p.y,left:p.x-w/2,right:p.x+w/2,top:p.y-14,bottom:p.y+12};
}
function drawProp(ctx,o,time,active,phase,weather) {
  const img=scenery(o.art);
  if(!ready(img))return;
  const h=o.width*img.naturalHeight/img.naturalWidth;
  ctx.save();ctx.globalAlpha=o.opacity;
  if(active&&treeArt(o.art)){
    const sway=(Math.sin(time*1.08+o.x)+.32*Math.sin(time*2.27+o.y))*skies[weather].wind;
    ctx.transform(1,0,sway*(o.art==='bamboo'?.021:.010),1,0,0);
  }
  ctx.drawImage(propImage(img,phase),-o.width/2,-h,o.width,h);
  if(o.art==='spirit-tree'&&active) drawPetals(ctx,time,skies[weather].wind);
  fixtureLight(ctx,o.art,o.width,h,phase,time);
  if(active&&o.smoke)for(let i=0;i<4;i++){
    const f=(time*.20+i/4+o.x*.15)%1;
    const x=o.width*.21+f*(16+skies[weather].wind*22),y=-h*.84-f*40;
    ctx.fillStyle='rgba(200,214,209,'+(.10*(1-f))+')';
    ctx.beginPath();ctx.ellipse(x,y,3+f*11,2+f*5,0,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function drawPetals(ctx,time,wind) {
  ctx.save();
  const opacity=ctx.globalAlpha;
  ctx.fillStyle='#ffe9ce';
  for(let i=0;i<10;i++){
    const fall=(time*(.10+i%3*.016)+i*.173)%1;
    const x=(i*47%181)-90+fall*24*wind+Math.sin(time+i)*6;
    const y=-151+fall*149+(i%4)*6;
    ctx.globalAlpha=opacity*.72*Math.sin(Math.PI*fall);
    ctx.beginPath();ctx.ellipse(x,y,2.1,1.05,time*1.2+i,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function drawLevelCircle(ctx,remaining) {
  const t=1-remaining/1.25;
  const pulse=Math.min(1,t*10,remaining*2.5);
  ctx.save();
  ctx.scale(1,.38);
  ctx.globalAlpha=pulse*.78;
  ctx.strokeStyle='#e8e2a5';
  ctx.lineWidth=1.55;
  ctx.beginPath();
  for(const radius of [24,35,38]){
    ctx.moveTo(radius,0);ctx.arc(0,0,radius,0,Math.PI*2);
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4+t*.34;
    const segment=[28,34,28,24];
    for(let j=0;j<4;j++){
      const angle=a+(j===0?.10:j===2?-.10:0);
      const x=segment[j]*Math.cos(angle),y=segment[j]*Math.sin(angle);
      if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.closePath();
  }
  ctx.stroke();ctx.restore();
  pool(ctx,0,-9,49,27,'#c6f2d2',pulse*.36);
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4+t*2;
    const r=(1-t)*30+7;
    pool(ctx,Math.cos(angle)*r,Math.sin(angle)*r*.37-51*t-8,3.6,3.6,'#fff6bd',pulse*.88);
  }
}
function dampGround(ctx,img,o,h,phase,wet) {
  if(!wet||!['hall','home','forge','gate','shrine'].includes(o.art))return;
  ctx.save();ctx.beginPath();ctx.ellipse(0,7,o.width*.46,11,-.035,0,Math.PI*2);ctx.clip();
  ctx.globalAlpha=.12*wet;
  ctx.scale(1,-.26);ctx.drawImage(propImage(img,phase),-o.width/2,-h,o.width,h);ctx.restore();
}
function paintMinimap(canvas,pos,landmarks) {
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const w=canvas.width,h=canvas.height;
  ctx.fillStyle='#192d2b';ctx.fillRect(0,0,w,h);
  ctx.save();
  ctx.translate(w/2,9);ctx.scale((w-10)/(2*SIZE*SX),(h-18)/(2*SIZE*SY));
  mapTerrain(ctx);
  ctx.restore();
  const pin=(location,r,color)=>{
    const p=project(location.x,location.y);
    ctx.beginPath();
    ctx.arc(w/2+p.x*(w-10)/(2*SIZE*SX),9+p.y*(h-18)/(2*SIZE*SY),r,0,Math.PI*2);
    ctx.fillStyle=color;ctx.fill();
  };
  for(const place of landmarks)pin(place,2.3,'#d0a86a');
  pin(pos,5,'#172827');pin(pos,3.4,'#f9f4cd');
}
export function createVillage(canvas,{location,style,outfit,onMove,onInteract,onNearby,onPublicApproach,onForgeObject,onForgeNearby,blocked,minimap,onLeaveScenic,realm=false,ritual,onRitual,view:initialView,zoom:initialZoom,guest,getStall,getWaterProps,getForgeScene,wayboardSession,wayboardJournal,safeCrossing=false,onWayboardLook,onNearWayboard,onRidgeLook,onNearRidge,elderAtBank=()=>false,lampCount=()=>0,receiptTerminalStore=null,outdoorTerminalAuthority=null,wayboardReader=null}) {
  const slots=lampSlots();
  let flare={slot:-1,t:0},look=null,tour=null,bubble=null;
  const ctx=canvas.getContext('2d',{alpha:false});
  const echoBasin=createEchoBasin();
  const echoPoint=project(ECHO_SPOT.x,ECHO_SPOT.y);
  const echoTracePoint=unproject(echoPoint.x+67,echoPoint.y-31);
  const echoTraceStand=unproject(echoPoint.x+54,echoPoint.y-16);
  const echoPaperStand=unproject(echoPoint.x+75,echoPoint.y-14);
  let echoFollow=false;
  const echoRange=()=>Math.hypot(pos.x-ECHO_SPOT.x,pos.y-ECHO_SPOT.y);
  const echoNear=()=>echoRange()<1.28;
  const echoHint=()=>echoRange()<2.6;
  if(!ctx) throw Error('Trình duyệt chưa hỗ trợ Canvas 2D.');
  const ctl=new AbortController();
  const events={signal:ctl.signal};
  let pos=workshopArrival(location,places.find(p=>p.id==='forge')), facing={x:1,y:1}, phase=0, mode='idle', flash=0;
  let camera=project(pos.x,pos.y), zoom=1.30, desiredZoom=1.30, width=1,height=1,pixelRatio=1;
  let paintedMarkerHits=[];
  let hovered=null, view=initialView??'normal', hoverPointer=null, hoverChecked=0, hoverKey='';
  let last=null,carry=0, speedNow=0,previous=pos,visiblePos=pos, raf, target=null, path=[], nearby=null, lastSave=0, lastMini=-1, lastPaint=0, retried=false;
  let stateTime=0,talkTime=0,gait=0,levelFlash=0,publicApproach=null,publicArrival=null;
  const world=canvas.closest('[data-world]');
  const routeResearch=new URLSearchParams(globalThis.location?.search||'');
  const cueResearch=routeResearch.has('recipientRouteProbe')&&routeResearch.has('recipientCueResearch');
  const joinedTagResearch=cueResearch&&routeResearch.has('recipientJoinedTagResearch');
  const stanceResearch=joinedTagResearch&&routeResearch.has('recipientStanceResearch');
  const pickupGeometryResearch=stanceResearch&&routeResearch.has('recipientPickupGeometryResearch');
  const liftResearch=pickupGeometryResearch&&routeResearch.has('recipientLiftResearch');
  const cargoResearch=liftResearch&&routeResearch.has('recipientCargoResearch');
  const autonomousCargoResearch=cargoResearch&&routeResearch.has('recipientOriginalCargoResearch');
  const shopReceiptResearch=cargoResearch&&routeResearch.has('recipientShopReceiptResearch');
  const receiptResearch=stanceResearch&&routeResearch.has('recipientReceiptResearch');
  const allTerminalMode=receiptResearch&&cargoResearch&&routeResearch.has('recipientAllTerminalResearch');
  const departureMode=allTerminalMode&&routeResearch.has('recipientDepartureResearch');
  const outdoorMode=allTerminalMode||receiptResearch&&cargoResearch&&routeResearch.has('recipientOutdoorPersistResearch');
  const stagedTerminalSteps=allTerminalMode?['atShop','outShop','atHall','outHall']:['atShop','outShop'];
  const persistent=!outdoorMode&&receiptResearch&&routeResearch.has('recipientPersistResearch')&&receiptTerminalStore;
  const terminalStore=persistent?makeTerminalStore(persistent.storage,persistent.key):null;
  let terminal=terminalStore?.load(getStall?.())??terminalStore?.pending(getStall?.())??null,terminalSaved=!!terminalStore?.load(getStall?.()),terminalPending=false;
  let lastTerminalLegacy=terminal?.legacy??null;
  let receipt=receiptResearch?(terminal?restoreTerminalScene(terminal):createHallScene()):null;
  const newRecipient=()=>createRecipientProbe(routeResearch.get('recipientBoundary'),{publicCueOnly:cueResearch,stanceResearch,terminal,cargoSide:cargoResearch});
  let routeProbe=routeResearch.has('recipientRouteProbe')?newRecipient():null;
  let publicCue=null,publicCuePaint=null,publicRequest=null,publicSpace=null,publicSpacePaint=null,directRequest=null,directConsent=null,outdoorCall=null,directReceiptConsent=null,shopRequest=null,shopCall=null;
  let receiptMountStatus=persistent?terminal?'restored':'checking':'untracked',releaseMount=null,mountDisposed=false,lab=null;
  let outdoorRestored=null,outdoorOwner=false,outdoorSaved=false,outdoorPending=false,outdoorBegin=null;
  const partialMode=allTerminalMode&&routeResearch.has('recipientDirectPartialResearch');
  const tagPartialMode=allTerminalMode&&routeResearch.has('recipientTagPartialResearch');
  const loadedPartialMode=partialMode&&routeResearch.has('recipientLoadedPartialResearch')&&routeResearch.get('recipientBoundary')!=='bamboo';
  const tagLoadedPartialMode=tagPartialMode&&routeResearch.has('recipientTagLoadedPartialResearch')&&routeResearch.get('recipientBoundary')!=='bamboo';
  const liftPartialMode=partialMode&&routeResearch.has('recipientLiftPartialResearch')&&routeResearch.get('recipientBoundary')!=='bamboo';
  const cargoPartialMode=liftPartialMode&&routeResearch.has('recipientCargoPartialResearch');
  const tagCargoPartialMode=tagPartialMode&&routeResearch.has('recipientTagCargoPartialResearch')&&routeResearch.get('recipientBoundary')!=='bamboo';
  let resumedLift=null,saveLift=()=>{},expireLift=()=>{};
  let resumedDirect=null,savePartial=()=>{};
  let outdoorAuthorize=()=>!outdoorMode,outdoorWrite=()=>{},saveDesk=()=>{};
  let deskState='none',deskPending=false;
  let departureStatus='none',departureBusy=false,departureLast=null,departureBase=null,departureNext=null,departureRestoreSource=null;
  let armLift=async()=>false,canArmLift=()=>false,driveDeparture=()=>{},currentAnchorAllowed=()=>false;
  const mountCanRun=()=>!(persistent||outdoorMode)||['owner','restored'].includes(receiptMountStatus);
  function setMountStatus(status){
    receiptMountStatus=status;
    if(lab)lab.textContent=status==='elsewhere'?'NỘI BỘ · CẢNH NHẬN GIỐNG ĐANG Ở CỬA SỔ KHÁC':status==='quarantined'?'NỘI BỘ · KHÔNG THỂ PHỤC HỒI CẢNH NHẬN GIỐNG':status==='terminal-available'?'NỘI BỘ · CẢNH ĐÃ GHI NHẬN. TẢI LẠI ĐỂ XEM.':'NỘI BỘ · THỬ NHÂN VẬT VÀ LỜI CHỈ ĐƯỜNG';
  }
  function acquireMount(){
    if(!persistent||terminal||mountDisposed)return;
    if(!navigator.locks){setMountStatus('elsewhere');return;}
    setMountStatus('checking');
    void navigator.locks.request(persistent.key+':mount',{ifAvailable:true},lock=>{
      if(!lock||mountDisposed){if(!mountDisposed)setMountStatus((terminalStore.load(getStall?.())||terminalStore.pending(getStall?.()))?'terminal-available':'elsewhere');return;}
      if(terminalStore.load(getStall?.())||terminalStore.pending(getStall?.())){setMountStatus('terminal-available');return;}
      setMountStatus('owner');
      return new Promise(resolve=>{releaseMount=resolve;if(mountDisposed)resolve();});
    }).catch(()=>{if(!mountDisposed)setMountStatus('elsewhere');});
  }
  if(routeProbe){
    lab=document.createElement('div');lab.textContent='NỘI BỘ · THỬ NHÂN VẬT VÀ LỜI CHỈ ĐƯỜNG';
    Object.assign(lab.style,{position:'absolute',zIndex:20,pointerEvents:'none',top:'0',left:'0',padding:'.18rem .45rem',maxWidth:'100%',
      color:'#eae5f2',fontSize:'.57rem',fontWeight:700,background:'#292336b8'});
    world.append(lab);
  }
  if(persistent){
    acquireMount();
    window.addEventListener('storage',e=>{
      if(e.key===persistent.key&&['elsewhere','checking'].includes(receiptMountStatus)&&(terminalStore.load(getStall?.())||terminalStore.pending(getStall?.())))setMountStatus('terminal-available');
    },events);
  }
  const minimumZoom=()=>Math.max(view==='scenic'?.54:.95,width/2530,height/1510);
  const viewZoom={normal:canvas.getBoundingClientRect().width>900?1.15:1.03,close:2.08,scenic:.62};
  desiredZoom=initialZoom??viewZoom[view];zoom=desiredZoom;
  const keys=new Set();
  const seedDesk=Object.freeze({id:'seed-desk',name:'Bàn chép sổ',x:10.93,y:9.23,panel:'seed-desk'});
  const allPlaces=guest?[...places,guest]:places;
  const allNPCs=allPlaces.filter(p=>p.npc).map(newResident);
  let away=elderAtBank();
  let landmarks=away?allPlaces.map(p=>p.id==='elder'?receivingDesk:p):allPlaces;
  let npcs=away?allNPCs.filter(p=>p.id!=='elder'):allNPCs;
  const life=createVillageLife();
  const seedProbe=new URLSearchParams(globalThis.location?.search||'').has('lamBongHostResearch');
  const merchant=allNPCs.find(n=>n.id==='market');
  if(seedProbe){prepLamSorting();prepLamCustody();}
  const stall=createStall(allNPCs,getStall,pos,{residentCueResearch:cueResearch,joinedTagResearch,pickupGeometryResearch,liftResearch,cargoResearch,autonomousCargoResearch,shopReceiptResearch,probePoint:()=>routeProbe?.pos()});
  if(terminal&&!stall?.restoreTerminal(terminal)){terminal=null;terminalSaved=false;lastTerminalLegacy=null;receipt=createHallScene();routeProbe=newRecipient();acquireMount();}
  if(outdoorMode){
    const api=outdoorKernel({validCapture,validHall:allTerminalMode?terminalValid:()=>false});
    const initial=outdoorTerminalAuthority?.();
    setMountStatus('checking');
    if(!initial||!navigator.locks)setMountStatus('quarantined');
    else{
      const namespace='thien-menh.recipient-terminal-v2.'+initial.profile+'.'+initial.epoch;
      const markerKey=namespace+':in-flight';
      const partialKey=a=>namespace+(a.stall?':tag-partial':':direct-partial');
      const liftKey=namespace+':lift-partial',laterFence=namespace+':after-cargo';
      let savedLift=false,liftRev=-1,savedMode=null,lastCarrySave=-1,retiredLift=false;
      const sealCargo=()=>{
        if(retiredLift)return;
        // Durable monotone fence precedes deletion, and precedes first receipt
        // write. Even if interrupted here, an older grip/carry cannot reopen.
        const a=JSON.stringify(outdoorBegin);
        localStorage.setItem(laterFence,a);
        if(localStorage.getItem(laterFence)!==a)throw Error('checkpoint fence');
        localStorage.removeItem(liftKey);
        retiredLift=true;savedLift=false;
      };
      expireLift=()=>{
        if(!(liftPartialMode||tagCargoPartialMode)||retiredLift||outdoorSaved||outdoorPending||outdoorRestored||!outdoorOwner||!outdoorBegin||!outdoorAuthorize())return;
        const d=stall.debug(),cargo=d.cargoArt;
        try{
          if(d.outdoorDeposit||stall.publicHallDeposit()||['settle','lower','complete'].includes(cargo?.state)){sealCargo();return;}
          if(!savedLift||cargo?.state===savedMode&&!cargo.failed&&!d.cargoBlocked)return;
          localStorage.removeItem(liftKey);savedLift=false;
        }catch{setMountStatus('quarantined');}
      };
      saveLift=()=>{
        if(!outdoorOwner||retiredLift||resumedDirect||outdoorSaved||outdoorPending||outdoorRestored||!outdoorBegin||!mountCanRun()||!outdoorAuthorize())return;
        const tagged=outdoorBegin.stall!==null;
        if(tagged?!tagCargoPartialMode:(!liftPartialMode||!directRequest||!directConsent))return;
        const keeper=tagged?stall.keeperCargoCheckpoint():null;
        if(tagged&&(!keeper||away||routeProbe.view().phase!=='observing-stall'))return;
        const lift=stall.liftCheckpoint(), receiverGait=routeProbe.stationCheckpoint();
        if(!lift||!receiverGait||lift.custody.revision===liftRev)return;
        if(lift.state==='carry'&&(!(tagged?tagCargoPartialMode:cargoPartialMode)||stateTime-lastCarrySave<.10))return;
        const r=routeProbe.view(), q=receipt.view().custody;
        const saved={v:1,anchor:outdoorBegin,lift,receiver:r.position,receiverGait,records:r.records,
          request:tagged?null:directRequest,consent:tagged?null:directConsent,receipt:{phase:q.phase,rev:q.rev}};
        if(tagged){saved.kind=outdoorBegin.stall.step==='atShop'?'shop':'hall';saved.keeper=keeper;}
        if(!(tagged?validTaggedLiftPartial(saved,outdoorBegin):validLiftPartial(saved,outdoorBegin)))return;
        try{if(localStorage.getItem(laterFence)!==null||localStorage.getItem(partialKey(outdoorBegin))!==null)return;localStorage.setItem(liftKey,JSON.stringify(saved));savedLift=true;savedMode=lift.state;liftRev=lift.custody.revision;if(lift.state==='carry')lastCarrySave=stateTime;}
        catch{setMountStatus('quarantined');}
      };
      let lastPartial=null, lastFrame='';
      savePartial=(v,r,deposit,an)=>{
        const direct=v.custody.directCustody;
        if(!(direct?partialMode:tagPartialMode)||!outdoorOwner||outdoorSaved||outdoorPending||outdoorRestored||!outdoorBegin||!outdoorAuthorize())return;
        try{
          const loaded=v.mode==='loaded-walk';
          const walk=loaded&&(direct?loadedPartialMode:tagLoadedPartialMode)?routeProbe.walkCheckpoint():null;
          if(loaded&&!walk){
            if(lastPartial&&(v.custody.phase!=='outside-rest'||!(direct?loadedPartialMode:tagLoadedPartialMode))){
              localStorage.removeItem(partialKey(outdoorBegin));lastPartial=null;
            }
            return;
          }
          if(!['transfer','close','loaded-walk'].includes(v.mode)||!v.transfer||!an||v.invalidated||
             (loaded?!r.gait.pose?.valid:!samePlantedFeet(r.gait.pose)))return;
          const c=v.custody, tr=v.transfer;
          const frame={v:1,session:direct?outdoorBegin.epoch:outdoorBegin.stall?.session,rev:c.rev,deposit:c.place,phase:c.phase,mode:v.mode,pos:r.position,
            counts:[c.redBasket,c.woodenScoop,c.inAir,c.clothBag],scoopParked:c.scoopParked,bagClosed:c.bagClosed,t:tr.t,event:tr.event,opening:v.opening,closing:v.closing};
          const key=[frame.rev,frame.event,frame.mode,walk?.leg,walk?Math.floor(walk.seconds/.12):null].join('/');
          if(key===lastFrame)return;
          const src=resumedDirect?.cargo??stall.debug().cargoArt;
          if(!src)return;
          const cargo={ready:src.ready,state:src.state,custody:{identity:src.custody.identity,phase:src.custody.phase,owner:src.custody.owner}};
          const s={v:1,anchor:outdoorBegin,frame,deposit:materialFields(deposit),
            actors:{an:an.pos,lam:merchant.pos},direction:r.gait.pose.dir,records:r.records,outdoorCue:r.outdoorCue,call:outdoorCall,consent:directReceiptConsent,cargo};
          if(walk)s.walk=walk;
          if(!direct){
            const {tag,latches}=stall.tagDiagnostic();
            if(tag?.deposit!==deposit)return;
            s.kind=c.place;s.tag={kind:tag.kind,which:tag.which,latches,anAt:tag.anAt,basket:tag.basket};
            s.call=shopCall;s.cue=r.cue;s.invite=r.invite;
            if(c.place==='hall'&&publicRequest)s.publicRequest={text:publicRequest.text,at:publicRequest.at};
          }
          if(!(direct?validDirectPartial(s,outdoorBegin):validTagPartial(s,outdoorBegin))){
            if(loaded&&lastPartial&&(frame.rev!==lastPartial.frame.rev||walk?.leg!==lastPartial.walk?.leg)){
              localStorage.removeItem(partialKey(outdoorBegin));lastPartial=null;
            }
            return;
          }
          if(lastPartial&&(frame.rev<lastPartial.frame.rev||frame.event<lastPartial.frame.event||frame.t<lastPartial.frame.t))return;
          sealCargo();localStorage.setItem(partialKey(outdoorBegin),JSON.stringify(s));lastPartial=s;lastFrame=key;
        }catch{setMountStatus('quarantined');}
      };
      const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
      const withLock=(key,cb)=>navigator.locks.request(key,cb);
      const mountAuthority=()=>outdoorOwner&&!mountDisposed&&mountCanRun();
      const owns=()=>outdoorOwner&&!mountDisposed&&receiptMountStatus==='owner';
      const tLoad=a=>departureMode?loadCompatible(st,a):st.load(a);
      const st=api.store(localStorage,withLock,outdoorTerminalAuthority,owns);
      const desks=createDeskStore(localStorage,withLock,st,outdoorTerminalAuthority,owns);
      const departures=createDepartureStore(localStorage,withLock,st,outdoorTerminalAuthority,mountAuthority);
      const canLiftRecord=t=>departureMode&&mountAuthority()&&!away&&receipt?.view().custody.phase==='outside-rest'&&
        (t?.kind==='hall'||t?.kind==='shop'&&['saved','restored'].includes(deskState))&&
        !!nextAnchor(t.anchor)&&!wayboard.owns(merchant)&&merchant.pose!=='walk';
      const readyTerminal=()=>outdoorRestored??(outdoorSaved&&st.load(outdoorBegin).record);
      canArmLift=()=>departureStatus==='none'&&canLiftRecord(readyTerminal())&&
        exactAnchor(outdoorTerminalAuthority(),readyTerminal().anchor);
      armLift=async rev=>{
        if(!canArmLift())return false;
        const t=readyTerminal(),a=outdoorTerminalAuthority();
        if(rev!==a.stall.session+':'+a.stall.n)return false;
        const v=armDeparture(t,merchant.pos);
        return !!v&&await departures.arm(t,v);
      };
      currentAnchorAllowed=(a,b)=>departureMode&&a&&b&&exactAnchor(a,nextAnchor(b))&&
        (outdoorSaved||outdoorRestored);
      const resumeDeparture=(t,a,reloading=false)=>{
        departureBase=t;departureNext=a;
        const v=departures.load(t,a);
        if(reloading)departureRestoreSource=v;
        if(!v||!stall.resumeLamDeparture(v)){departureStatus='frozen';return;}
        departureLast=v;departureStatus=stall.departureWork().phase;
      };
      driveDeparture=()=>{
        if(!departureMode||!mountAuthority())return;
        if(!departureBase){
          const b=outdoorRestored?.anchor??outdoorBegin,a=outdoorTerminalAuthority();
          if(!b||!currentAnchorAllowed(a,b))return;
          const restored=tLoad(a);
          if(restored.status!=='terminal'||!restored.advanced){departureStatus='frozen';return;}
          resumeDeparture(restored.record,a);
        }
        const v=stall.departureWork();
        if(departureStatus==='frozen'||!v||departureBusy||departureLast?.phase==='arrived'||
           v.phase===departureLast?.phase&&v.walked-departureLast.walked<.18)return;
        departureBusy=true;
        void departures.save(departureBase,v).then(ok=>{
          if(ok){departureLast=v;departureStatus=v.phase;}
          else {departureStatus='frozen';stall.freezeLamDeparture();}
        }).finally(()=>{departureBusy=false;});
      };
      saveDesk=()=>{
        if(!outdoorSaved||outdoorRestored||deskPending||deskState!=='none'||!owns()||away)return;
        const diag=stall.debug(),actor=npcs.find(n=>n.id==='elder');
        if(!diag.anReturn?.arrived||!actor||wayboard.owns(actor))return;
        const a=outdoorTerminalAuthority(),cached=st.load(a);
        if(cached.status!=='terminal'||cached.record.kind!=='shop')return;
        const hearing=captureDesk({terminal:cached.record,a,observed:diag.anReturn,actor,goal:diag.anGoal,
          deposit:stall.publicOutdoorDeposit(),tag:stall.tagDiagnostic()});
        if(!hearing)return;
        deskPending=true;
        void desks.put(hearing,cached.record,a).then(ok=>{if(ok)deskState='saved';else deskState='rejected';})
         .finally(()=>{deskPending=false;});
      };
      outdoorAuthorize=()=>{
        if(!outdoorOwner||outdoorRestored)return false;
        const a=outdoorTerminalAuthority();
        if(!a||a.epoch!==initial.epoch||outdoorBegin&&!eq(a,outdoorBegin)){setMountStatus('quarantined');return false;}
        if(outdoorBegin)return true;
        try{
          if(localStorage.getItem(markerKey)!==null){setMountStatus('quarantined');return false;}
          localStorage.setItem(markerKey,JSON.stringify(a));
          if(localStorage.getItem(markerKey)!==JSON.stringify(a)){setMountStatus('quarantined');return false;}
          outdoorBegin=a;return true;
        }catch{setMountStatus('quarantined');return false;}
      };
      outdoorWrite=(kind,v,r,deposit,an)=>{
        if(outdoorPending||outdoorSaved||!outdoorBegin||!an||!outdoorAuthorize())return;
        const tag=stall.tagDiagnostic(),cargo=resumedDirect?.cargo??stall.debug().cargoArt;
        let captured;
        if(kind==='hall'){
          if(!allTerminalMode||!publicCue||!publicRequest||!r.invite||v.custody.place!=='hall'||v.custody.directCustody||
             !cargo?.ready||cargo.state!=='complete'||cargo.custody?.owner!=='ground'||
             cargo.custody.identity!=='red-tied-seed-basket'||cargo.custody.phase!=='destination-supported')return;
          const incoming=r.records.findIndex(q=>q.type==='crossed-gate'&&q.direction==='in');
          const outbound=r.records.findIndex((q,i)=>i>incoming&&q.type==='crossed-gate'&&q.direction==='out');
          if(incoming<0||outbound<0)return;
          captured=api.wrapHall(captureTerminal({legacy:outdoorBegin.stall,view:v,route:r,deposit,tag,
            an:an.pos,lam:merchant.pos}),outdoorBegin);
        }else captured=api.captureOutdoor({anchor:outdoorBegin,kind,view:v,route:r,deposit,tag,
          call:kind==='direct'?outdoorCall:shopCall,consent:directReceiptConsent,cargo,actors:{an:an.pos,lam:merchant.pos}});
        if(!captured)return;
        outdoorPending=true;
        void st.put(captured,outdoorBegin).then(ok=>{
          outdoorSaved=ok;
          if(!ok){setMountStatus('quarantined');return;}
          // The receipt is already durably committed. Retire only this
          // owner's exact obsolete checkpoint; a stale key never outranks it.
          if(outdoorOwner&&!mountDisposed&&lastPartial){
            try{
              const k=partialKey(captured.anchor);
              if(localStorage.getItem(k)===JSON.stringify(lastPartial))localStorage.removeItem(k);
            }catch{}
            lastPartial=null;
          }
        })
          .finally(()=>{outdoorPending=false;});
      };
      void navigator.locks.request(namespace+':mount',{ifAvailable:true},lock=>{
        if(!lock||mountDisposed){if(!mountDisposed)setMountStatus('elsewhere');return;}
        const a=outdoorTerminalAuthority();
        if(!a||a.epoch!==initial.epoch){setMountStatus('quarantined');return;}
        const saved=tLoad(a),marker=localStorage.getItem(markerKey);
        const selection=checkpointStage({terminal:saved.status,marker:marker!==null,matching:marker===JSON.stringify(a),
          fenced:localStorage.getItem(laterFence)!==null,recipient:localStorage.getItem(partialKey(a))!==null,
          cargo:localStorage.getItem(liftKey)!==null,recipientEnabled:a.stall?tagPartialMode:partialMode,
          cargoEnabled:a.stall?tagCargoPartialMode:liftPartialMode});
        if(selection==='terminal'){
          const desk=desks.load(saved.record,saved.record.anchor);
          if(away||!(saved.record.kind==='hall'?stall?.restoreTerminal(saved.record.data,departureMode):
             stall?.restoreOutdoor(saved.record.data,saved.record.kind,desk))){setMountStatus('quarantined');return;}
          if(desk)deskState='restored';
          outdoorRestored=saved.record;
          const s={frame:saved.record.data.frame,direct:saved.record.kind==='direct'};
          receipt=restoreTerminalScene(s);
          routeProbe=createRecipientProbe(routeResearch.get('recipientBoundary'),{publicCueOnly:cueResearch,stanceResearch,terminal:s,cargoSide:cargoResearch});
          if(saved.advanced)resumeDeparture(saved.record,a,true);
          setMountStatus('restored');
        }else if(selection==='recipient'){
          const savedPartial=JSON.parse(localStorage.getItem(partialKey(a))),kind=savedPartial?.kind??'direct';
          const valid=a.stall?(savedPartial?.frame.mode!=='loaded-walk'||tagLoadedPartialMode)&&validTagPartial(savedPartial,a):(savedPartial?.frame.mode!=='loaded-walk'||loadedPartialMode)&&validDirectPartial(savedPartial,a);
          if(away||!valid||!(kind==='hall'?stall?.restoreTerminal({legacy:a.stall,deposit:savedPartial.deposit,an:savedPartial.actors.an,lam:savedPartial.actors.lam,latches:savedPartial.tag.latches}):stall?.restoreOutdoor(savedPartial,kind))){setMountStatus('quarantined');return;}
          resumedDirect=savedPartial;lastPartial=savedPartial;outdoorBegin=a;sealCargo();
          if(kind==='direct'){outdoorCall=savedPartial.call;directReceiptConsent=savedPartial.consent;directConsent=savedPartial.consent;}
          else if(kind==='shop')shopCall=savedPartial.call;
          else {publicCue=savedPartial.cue;publicRequest=savedPartial.publicRequest;}
          receipt=createHallScene(savedPartial);
          routeProbe=createRecipientProbe(routeResearch.get('recipientBoundary'),{publicCueOnly:cueResearch,stanceResearch,cargoSide:cargoResearch,partial:savedPartial});
          setMountStatus('owner');
        }else if(selection==='cargo'){
          const q=JSON.parse(localStorage.getItem(liftKey));
          if(away||(a.stall?!validTaggedLiftPartial(q,a):((q.lift?.state==='carry'&&!cargoPartialMode)||!validLiftPartial(q,a)))||
             !stall?.restoreLift(q.lift,a.stall?q.keeper:null)){setMountStatus('quarantined');return;}
          resumedLift=q;savedLift=true;savedMode=q.lift.state;liftRev=q.lift.custody.revision;outdoorBegin=a;
          directRequest=q.request;directConsent=q.consent;
          receipt=createHallScene({lift:true});
          routeProbe=createRecipientProbe(routeResearch.get('recipientBoundary'),{publicCueOnly:cueResearch,stanceResearch,cargoSide:cargoResearch,lift:q});
          setMountStatus('owner');
        }else if(selection==='fresh')setMountStatus('owner');
        else{setMountStatus('quarantined');return;}
        outdoorOwner=true;
        return new Promise(resolve=>{releaseMount=()=>{outdoorOwner=false;resolve();};if(mountDisposed)releaseMount();});
      }).catch(()=>setMountStatus('quarantined'));
      const verifyOutdoor=()=>{
        if(!outdoorOwner)return;
        const a=outdoorTerminalAuthority(),b=outdoorRestored?.anchor??outdoorBegin;
        if(!a||a.epoch!==initial.epoch||b&&!eq(a,b)&&!currentAnchorAllowed(a,b))setMountStatus('quarantined');
      };
      window.addEventListener('storage',verifyOutdoor,events);
    }
  }
  let lastReceiptStep=stall?.debug().step,receiptResets=0,previousReceiptLegacy=getStall?.();
  const wayboard=createWayboard(safeCrossing?allNPCs:[],wayboardSession,wayboardJournal);
  let nearBoard=false, nearRidge=false, ridgeLight="day", ridgeWeather="clear";
  const ridgeFoot=project(ridgePost.x,ridgePost.y);
  const ridgeReach=()=>!blocked()&&view!=='scenic'&&distance(pos,ridgePost)<1.25;
  wayboard.mount(away,stallScene(getStall?.()).active);
  const counterFoot={x:8.55,y:14.92},tableStand={x:9.65,y:14.65};
  let tableWalk=false;
  const counterPixel=project(counterFoot.x,counterFoot.y);
  const counterFree=()=> {
    if(!seedProbe||stallScene(getStall?.()).active||stall?.physicalOwns(merchant)||wayboard.owns(merchant))return false;
    const water=getWaterProps?.();
    return Boolean(water&&!water.available&&water.satchel!=='stall'&&!water.load);
  };
  const seedEnvironmentEligible=()=>Boolean(seedProbe&&merchant&&prepLamSorting()&&movingCss()&&!document.hidden&&
    world.dataset.light==='day'&&Object.hasOwn(skies,world.dataset.weather)&&world.dataset.weather!=='rain'&&counterFree()&&
    !(target?.id==='market'&&!merchant.seedDuty));
  const seedCanRun=()=>seedEnvironmentEligible()&&!blocked();
  const seedIsHere=()=>Boolean(seedCanRun()&&merchant.seedDuty&&merchant.station==='work'&&
    merchant.settled&&!merchant.path.length&&merchant.wait>0&&distance(merchant.pos,{x:8.65,y:14.5})<.09);
  const artifactVisible=()=>Boolean(seedProbe&&prepLamSorting()&&!document.hidden&&counterFree()&&
    world.dataset.light==='day'&&Object.hasOwn(skies,world.dataset.weather)&&world.dataset.weather!=='rain');
  const artifactAvailable=()=>artifactVisible()&&!blocked();
  const artifactReachable=()=>view!=='scenic'&&distance(pos,counterFoot)<1.35;
  const seedReachable=()=>Boolean(artifactReachable()&&distance(pos,merchant.pos)<1.5);
  let bongAsideSpoken=false; // one remark from real resident, not a marker or repeated invitation.
  const bong=seedProbe?createBongHost({root:world,duty:seedIsHere,reachable:seedReachable,artifactAvailable,artifactReachable,
    validateArtifact:v=>prepLamCustody()&&Boolean(lamCustodyLayout(v)),
    stopPlayer:()=>{disarm();endPublicApproach('interrupted');clearPublicArrival();cancelMovement();mode='idle';},
    restoreFocus:()=>{if(!blocked())canvas.focus({preventScroll:true});},
    signal:events.signal}):null;
  const playerBlocked=()=>blocked()||Boolean(bong?.focus());
  const publicBong=()=>{
    if(!routeResearch.has('tcLivingPracticeResearch')||!bong||bong.focus()||!artifactVisible())return null;
    const v=bong.artView()?.v;
    if(seedEnvironmentEligible()&&merchant.seedDuty&&merchant.station==='work'&&
       merchant.settled&&!merchant.path.length&&merchant.wait>0&&distance(merchant.pos,{x:8.65,y:14.5})<.09&&v&&(v.active||blocked())&&!bong.terminal())
      return {kind:v.phase==='ask'?'bong-ask':'bong-live',rev:v.rev};
    if(bong.residue())return {kind:'bong-residue',rev:v?.rev??0};
    return null;
  };
  const probeWayboard=new URLSearchParams(globalThis.location?.search||'').has('wayboardResearch');
  function seedDeskVacant(){
    const q=stall?.debug(),elder=npcs.find(n=>n.id==='elder');
    return !!(shopReceiptResearch&&!away&&mountCanRun()&&q?.step.includes('Shop')&&!q.anReturn?.arrived&&elder&&!wayboard.owns(elder)&&distance(elder.pos,seedDesk)>.94);
  }
  function syncSeedDesk(){
    const has=landmarks.includes(seedDesk),want=seedDeskVacant();
    if(has!==want){landmarks=want?[...landmarks,seedDesk]:landmarks.filter(p=>p!==seedDesk);
      if(!want&&target?.id==='seed-desk')cancelMovement();
      if(!want&&hovered?.id==='seed-desk')hovered=null;}
  }
  function syncElder(){
    const next=elderAtBank();if(next===away)return;
    wayboard.reconcile(away,next,stallScene(getStall?.()).active);
    away=next;
    landmarks=away?allPlaces.map(p=>p.id==='elder'?receivingDesk:p):allPlaces;
    npcs=away?allNPCs.filter(p=>p.id!=='elder'):allNPCs;
    const returning=!away&&npcs.find(n=>n.id==='elder');
    if(returning&&distance(returning.pos,pos)<.66){
      const beside=residentStop(returning.pos,pos,villageNavigation.walkable,npcs.filter(n=>n!==returning).map(n=>n.pos));
      if(beside)returning.pos=beside;
    }
    if(publicApproach?.id==='elder'&&next)endPublicApproach('moved');
    if(publicArrival?.id==='elder'&&next)clearPublicArrival('moved');
    if(['elder','elder-desk'].includes(target?.id))cancelMovement();
    if(['elder','elder-desk'].includes(hovered?.id))hovered=null;
    if(bubble?.id==='elder')bubble=null;
  }
  // Old saved players can be on exactly the same tile as a resident. Recover
  // to a nearby conversational position without changing character/save data.
  const initialOverlap=npcs.find(n=>n.id!=='forge'&&distance(n.pos,pos)<.46);
  if(initialOverlap){const clear=residentStop(pos,initialOverlap.pos,villageNavigation.walkable,npcs.filter(n=>n!==initialOverlap).map(n=>n.pos));if(clear){pos=clear;previous=visiblePos=pos;camera=project(pos.x,pos.y);}}
  const objectList=props.map(o=>{
    const foot=project(o.x,o.y);
    return {...o,p:{x:foot.x+(o.offsetX??0),y:foot.y},opacity:1};
  });
  const workshop=objectList.find(o=>o.art==='forge');
  const smith=npcs.find(n=>n.id==='forge');
  // A returning NPC can stop a few hundredths of a tile short. Keep just
  // the local drawing and its input anchor planted; do not move the NPC.
  const smithPoint=()=>smith.pose==='work'?project(smith.x,smith.y):project(smith.pos.x,smith.pos.y);
  const veil=createVeil();
  let workClock=0,stepVec=null;
  const villageArt=()=>[...new Set([...terrainArt(),...props.map(o=>scenery(o.art)),...loadActors(style,outfit),
    ...forgeArt(),...loadForgeActors(style,outfit),...lifeArt(),...lampArt()])];
  let artList=villageArt(),artChecked=false,artStarted;
  const artAlert=world?.querySelector('[data-world-art-alert]'),artRetry=world?.querySelector('[data-world-retry]');
  artRetry?.addEventListener('click',()=>{
    retryPictures(artList.filter(img=>imageStatus(img)!=='ready'));
    artList=villageArt();
    artChecked=false;artStarted=undefined;
    if(artAlert)artAlert.hidden=true;
  },events);
  terrain();
  function resize() {
    const firstResize=width===1&&height===1;
    const box=canvas.getBoundingClientRect();
    if(box.width<1||box.height<1)return;
    width=box.width;height=box.height;
    zoom=Math.max(zoom,minimumZoom());
    pixelRatio=Math.min(devicePixelRatio||1,detailed()?1.8:1.25);
    canvas.width=Math.round(width*pixelRatio);canvas.height=Math.round(height*pixelRatio);
    if(firstResize)camera=panCamera(camera,project(pos.x,pos.y),width,height,zoom,6);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);resize();
  window.addEventListener('resize',resize,events);
  window.visualViewport?.addEventListener('resize',resize,events);
  const keeper=allNPCs.find(n=>n.id==='shrine');
  // Existing shrine access is a place. It must not follow the visitor who tends it.
  const shrineAway=()=>keeper&&(keeper.shift==='night'&&keeper.stop===1||distance(keeper.pos,keeper)>2.1);
  const actual=place=>place.id==='shrine'&&shrineAway()?place:npcs.find(n=>n.id===place.id)?.pos||place;
  // The posted material has its own physical target, not the gate's exit.
  // Never add it to normal NPC landmarks or open it without a new gesture.
  const publicBoard={id:'public-wayboard',...WAYBOARD.post},publicBongTable={id:'public-bong',...counterFoot};
  const publicDestination=id=>id==='public-wayboard'
    ? (wayboard.canLook(WAYBOARD.post)?publicBoard:null)
    : id==='public-bong'?(publicBong()?publicBongTable:null):landmarks.find(p=>p.id===id);
  const signPoint=place=>{
    if(place.id==='forge')return forgeSign(smithPoint(),project(visiblePos.x,visiblePos.y),zoom,camera.x,width);
    const n=place.id==='shrine'&&shrineAway()?null:npcs.find(n=>n.id===place.id),spot=actual(place),p=markerPoint(spot,place);
    if(!n)return p;
    if(n.pose==='meditate')p.y+=24;
    if(place===nearby||place===hovered){
      const head=project(visiblePos.x,visiblePos.y);
      p.y-=9;
      if(Math.abs(p.x-head.x)<61&&Math.abs(p.y-head.y+85)<74)p.x+=(p.x<head.x?-1:1)*35;
      const edge=Math.max(0,(width/2-65)/zoom);p.x=Math.max(camera.x-edge,Math.min(camera.x+edge,p.x));
    }
    return p;
  };
  const forgeTargets=()=>nearbyForgeObjects(getForgeScene?.(),pos,{scenic:view==='scenic',blocked:blocked()||!onForgeObject});
  let activeForgeObject='';
  function inspectForge(which){
    const target=forgeTargets().find(t=>!which||t.id===which);
    if(!target)return false;
    cancelMovement();
    onMove(pos);lastSave=stateTime;
    onForgeObject(target);
    return true;
  }
  const meetingPoint=(from,place)=>residentStop(from,actual(place),villageNavigation.walkable,npcs.filter(n=>n.id!==place.id).map(n=>n.pos));
  const groundProbe=receiptResearch||new URLSearchParams(globalThis.location?.search||'').has('stallGroundWalkResearch');
  let groundTrip=null,groundResult=null;
  let retryStall=null;
  const disarm=()=>{retryStall=null;};
  for(const type of ['pointerdown','keydown','wheel'])window.addEventListener(type,disarm,events);
  const closestAt=p=>landmarks.filter(q=>distance(p,actual(q))<interactionRadius)
    .sort((a,b)=>distance(p,actual(a))-distance(p,actual(b)))[0]||null;
  function endPublicApproach(reason){
    if(!publicApproach)return;
    const go=publicApproach,id=go.id;
    publicApproach=null;path=[];speedNow=0;mode='idle';
    if(reason==='arrived'){publicArrival={id,ready:true,stillHere:go.stillHere,checkAt:stateTime+.38};onMove(pos);}
    onPublicApproach?.(id,reason);
  }
  function publicReached(place,q){
    if(place.id==='public-bong'){
      const w=publicBong();return !!w&&distance(q,counterFoot)<1.30&&(w.kind==='bong-residue'||distance(q,merchant.pos)<1.45&&distance(q,merchant.pos)>=.60);
    }
    if(place.id==='public-wayboard'){
      const gap=distance(q,WAYBOARD.post);
      if(!wayboard.canLook(q)||gap<.60||gap>1.20)return false;
      // Same projected art / torso mask as the ordinary scene. Do not
      // announce arrival when the player is visibly behind the gate roof.
      const foot=project(q.x,q.y);
      return !objectList.some(o=>{
        if(!['gate','hall','home','cottage','market','shrine','board'].includes(o.art))return false;
        const img=scenery(o.art);
        return ready(img)&&obscures(img,o.width,o.width*img.naturalHeight/img.naturalWidth,foot.x-o.p.x,foot.y-o.p.y,96,36);
      });
    }
    if(closestAt(q)?.id!==place.id)return false;
    if(place.npc)return distance(q,actual(place))>=.60;
    if(place.id==='gate'){
      const entrance=props.find(o=>o.art==='gate');
      return project(q.x,q.y).y>=project(entrance.x,entrance.y).y+12;
    }
    return true;
  }
  function publicReady(place,q){
    if(!publicReached(place,q))return false;
    const resident=npcs.find(n=>n.id===place.id),at=actual(place);
    if(!resident)return true;
    if(distance(q,at)>1.02)return false;
    const next=resident.path[0];
    if(!next)return true;
    const d=distance(at,next);
    if(d<.04)return false;
    // One short reaction margin at the fastest current rain pace. This
    // never moves or freezes the NPC; it only chooses a safer place to stop.
    const f=Math.min(1,.90*.3/d);
    const projected={x:at.x+(next.x-at.x)*f,y:at.y+(next.y-at.y)*f};
    const gap=distance(q,projected);
    return gap>=.56&&gap<1.13&&landmarks.every(p=>p.id===place.id||distance(q,actual(p))>gap+.05);
  }
  function watchClose(go,place){
    if(!publicReady(place,pos)||go.exterior&&closestAt(pos)?.id==='gate')return false;
    endPublicApproach(go.stillHere()?'arrived':'moved');
    return true;
  }
  function interactAtCurrentReach(){
    if(playerBlocked())return false;
    if(!ritual&&view!=='scenic'&&distance(pos,echoPaperStand)<.95&&echoBasin.unfold(stateTime))return true;
    if(!ritual&&view!=='scenic'&&distance(pos,echoTracePoint)<.7&&!echoBasin.paperVisible(stateTime)&&echoBasin.inspect(stateTime))return true;
    const current=closestAt(pos);
    // A second *explicit* click or E may interact once the player is already
    // in physically valid reach. Don't sneak in another auto-approach.
    const prepared=Boolean(current&&current.id===publicArrival?.id&&publicArrival.stillHere()&&publicReached(current,pos));
    return interact(current,!prepared);
  }
  function planPublic(){
    const go=publicApproach;
    if(!go)return;
    const dest=publicDestination(go.id);
    if(!dest||!go.stillHere())return endPublicApproach('moved');
    if(watchClose(go,dest))return;
    if(go.tries++>=6||stateTime>=go.expire)return endPublicApproach('no-path');
    go.settling=false;
    const at=actual(dest), candidates=[];
    // Find a point whose nearest *actual* native target is this NPC, not
    // merely a point on the building facade near his original tile.
    const radii=dest.id==='public-wayboard'?[.68,.77,.87,.97,1.12,1.17]:[.68,.77,.87,.97];
    for(const r of radii){
      for(let k=0;k<20;k++){
       const a=k*Math.PI/10,q={x:at.x+r*Math.cos(a),y:at.y+r*Math.sin(a)};
       if(!villageNavigation.walkable(q)||!publicReady(dest,q)||npcs.some(n=>n.id!==dest.id&&distance(n.pos,q)<.62))continue;
       if(go.failed.some(p=>distance(p,q)<.2))continue;
       candidates.push(q);
      }
    }
    // Existing navigation has a walkable landing on the exterior path
    // where a manually tested ground tap snapped earlier. Prefer it when
    // the board can be read without simultaneously offering the gate.
    if(dest.id==='public-bong'&&villageNavigation.walkable(tableStand)&&publicReady(dest,tableStand)&&!go.failed.some(p=>distance(p,tableStand)<.2))candidates.push(tableStand);
    if(dest.id==='public-wayboard'){
      const outside={x:10.25,y:19.75};
      if(villageNavigation.walkable(outside)&&publicReady(dest,outside)&&!go.failed.some(p=>distance(p,outside)<.2))candidates.push(outside);
    }
    const cost=q=>distance(q,pos)+.55*distance(q,at)+(dest.npc&&!personalSpace(q,at)?.32:0)+(dest.id==='public-wayboard'&&closestAt(q)?.id==='gate'?8:0);
    candidates.sort((a,b)=>cost(a)-cost(b));
    for(const q of candidates.slice(0,14)){
      const steps=route(pos,q);
      if(!steps.length||!publicReady(dest,steps.at(-1)))continue;
      path=steps;go.end=steps.at(-1);go.exterior=dest.id==='public-wayboard'&&closestAt(go.end)?.id!=='gate';go.actor={...at};go.checkAt=stateTime+.38;return;
    }
    endPublicApproach('no-path');
  }
  function clearPublicArrival(reason='interrupted'){
    if(!publicArrival)return;
    const id=publicArrival.id;publicArrival=null;onPublicApproach?.(id,reason);
  }
  function cancelMovement(){
    echoFollow=false;
    if(groundTrip){groundResult={status:'stopped',id:groundTrip.id};groundTrip=null;}
    tableWalk=false;
    endPublicApproach('interrupted');clearPublicArrival();
    disarm();
    keys.clear();target=null;path=[];speedNow=0;previous=visiblePos=pos;
  }
  function interact(place,approaching=false) {
    if(!place||blocked()||!landmarks.includes(place))return false;
    const spot=actual(place);
    if(distance(spot,pos)>=interactionRadius)return false;
    // A gate exit is taken from the outer apron, not from inside the roof's
    // projected silhouette. The return save remains on the visible road.
    if(place.id==='gate'){const entrance=props.find(o=>o.art==='gate');if(project(pos.x,pos.y).y<project(entrance.x,entrance.y).y+12){
      if(approaching&&target!==place){const steps=route(pos,spot);if(steps.length){cancelMovement();target=place;path=steps;return true;}}
      return false;
    }}
    if(approaching&&place.id==='forge'){
      const aisle=forgeClearance(pos,spot);
      if(aisle){
        // When approaching on foot give the craftsman a little space.
        // This can still be interrupted with a move key, a new path or Esc.
        if(target===place&&path.length&&distance(path.at(-1),spot)>.02)return false;
        const steps=route(pos,aisle);
        if(steps.length){
          cancelMovement();target=place;path=steps;return true;
        }
      }
    }
    if(approaching&&place.npc&&place.id!=='forge'&&!personalSpace(pos,spot)){
      const stop=meetingPoint(pos,place);
      if(stop){
        if(target===place&&path.length&&distance(path.at(-1),stop)<.10)return false;
        const steps=route(pos,stop);
        if(steps.length){cancelMovement();target=place;path=steps;return true;}
      }
    }
    const look=project(spot.x-pos.x,spot.y-pos.y);
    facing={x:Math.abs(look.x)>.5?Math.sign(look.x):facing.x,y:Math.sign(look.y)};
    mode='talk';phase=0;talkTime=.72;bubble=null;cancelMovement();
    if(place.npc||place.id==='gate'){onMove(pos);lastSave=stateTime;}
    onInteract(place.id==='shrine'&&shrineAway()?{...place,npc:undefined}:place);
    return true;
  }
  const canPrepareStall=()=>{
    if(!outdoorMode)return true;
    if(!mountCanRun()||outdoorRestored||departureMode&&(departureBase||currentAnchorAllowed(outdoorTerminalAuthority(),outdoorBegin)))return false;
    return !stagedTerminalSteps.includes(getStall?.()?.step)||outdoorAuthorize();
  };
  function travel(place) {
    disarm();
    if(playerBlocked())return;
    if(canPrepareStall())stall?.prepare(place.id,pos);
    if(interact(place,true))return;
    target=place;retried=false;
    const spot=actual(place);
    const stop=place.npc?(place.id==='forge'?forgeClearance(spot,spot):meetingPoint(pos,place)):null;
    path=route(pos,stop||spot);
  }
  function requestStallGround(id){
    if(!groundProbe||!stall||!canPrepareStall()&&!(allTerminalMode&&(outdoorRestored||departureStatus==='arrived')&&mountCanRun())||playerBlocked()||view==='scenic'||!['elder','market'].includes(id)||id==='elder'&&away)return false;
    cancelMovement();if(!outdoorRestored&&!departureBase)stall.beginPhysical(pos);
    groundTrip={id,pending:true,stamp:getStall?.(),retry:1,from:{...pos}};
    groundResult={id,status:'requested'};return true;
  }
  function startStallGround(){
    const go=groundTrip;if(!go||!go.pending)return;
    if(getStall?.()!==go.stamp){groundResult={id:go.id,status:'station-changed'};groundTrip=null;return;}
    go.pending=false;
    const place=landmarks.find(p=>p.id===go.id);
    const shift=stall.debug(),movingToStation=go.id==='elder'?shift.anGoal:shift.lamGoal;
    const at=movingCss()&&movingToStation?stall.expected(go.id):place&&actual(place);
    if(!at){groundResult={id:go.id,status:'station-unavailable'};groundTrip=null;return;}
    const currentShift=stallScene(getStall?.());
    const reserved=receiptResearch&&go.id==='elder'&&currentShift.hall&&receipt?.view().custody.phase!=='outside-rest';
    const reservedShop=shopReceiptResearch&&go.id==='elder'&&currentShift.shop&&receipt?.view().custody.phase!=='outside-rest';
    const shopWorkingLane=[{x:9.15,y:14.90},{x:10.58,y:13.37},{x:10.81,y:13.89},{x:10.35,y:14.10}];
    // The ordinary ground-walk invitation should not choose the live
    // recipient's arrival lane/working stance. Manual player movement still
    // works and the visitor will yield rather than push or teleport.
    const workingLane=[{x:11.22,y:9.98},{x:10.90,y:8.94},{x:11.124666,y:9.454899}];
    const clearForReceiving=q=>(!reserved||q.x>=11.9&&q.y>=9.1&&workingLane.every(p=>distance(q,p)>.8))&&
      (!reservedShop||(q.x<9.45||q.y<13.1)&&shopWorkingLane.every(p=>distance(q,p)>.74));
    if(distance(pos,at)>=.59&&distance(pos,at)<=1.08&&clearForReceiving(pos)){
      groundResult={id:go.id,status:'already-near',dest:{...pos}};groundTrip=null;return;
    }
    const otherAt=stall.expected(go.id==='elder'?'market':'elder');
    const candidates=[];
    for(const r of [.83,.94,1.05])for(let k=0;k<16;k++){
      const a=k*Math.PI/8,q={x:at.x+r*Math.cos(a),y:at.y+r*Math.sin(a)};
      if(clearForReceiving(q)&&villageNavigation.walkable(q)&&(!otherAt||distance(otherAt,q)>.74)&&npcs.every(n=>n.id===go.id||distance(n.pos,q)>.64))candidates.push(q);
    }
    candidates.sort((a,b)=>distance(a,pos)-distance(b,pos));
    for(const q of candidates){
      const steps=route(pos,q);
      if(!steps.length||distance(steps.at(-1),q)>.06)continue;
      path=steps;go.dest=q;groundResult={id:go.id,status:'walking',dest:q,station:at,from:go.from};return;
    }
    groundResult={id:go.id,status:'no-ground-path'};groundTrip=null;
  }
  function advance(dt) {
    const v=keyboardVector(keys);
    if(v.x||v.y){if(groundTrip){groundResult={id:groundTrip.id,status:'stopped'};groundTrip=null;}endPublicApproach('interrupted');clearPublicArrival();target=null;path=[];}
    if(target&&interact(target,true))return;
    while(path.length&&distance(pos,path[0])<.00001)path.shift();
    if(groundTrip&&!groundTrip.pending&&!path.length){
      const go=groundTrip,place=landmarks.find(p=>p.id===go.id),now=place&&actual(place),shift=stall?.debug();
      const movingToStation=go.id==='elder'?shift?.anGoal:shift?.lamGoal;
      // The real resident may settle a quarter tile off the intended post.
      // Replan once to actual reachable ground, never auto-open conversation.
      if(now&&!movingToStation&&go.retry>0&&distance(pos,now)>1.15&&distance(pos,now)<2.2&&distance(pos,go.dest)<.16){
        go.retry--;go.pending=true;return;
      }
      groundResult={...groundResult,status:distance(pos,go.dest)<.12?'arrived-ground':'stopped-short'};groundTrip=null;
    }
    if(publicApproach){
      const go=publicApproach, place=publicDestination(go.id);
      if(!place)endPublicApproach('moved');
      else if(stateTime>=go.checkAt&&!go.stillHere())endPublicApproach('moved');
      else if(watchClose(go,place)){}
      else if(!path.length){
       if(go.end)go.failed.push(go.end);
       planPublic();
      }else if(stateTime>=go.checkAt){
       go.checkAt=stateTime+.38;
       if(!go.stillHere())endPublicApproach('moved');
       else if(distance(go.actor,actual(place))>.31&&!publicReached(place,go.end))planPublic();
      }
    }
    if(!path.length&&target){
      if(!retried&&target.npc){path=route(pos,target.id==='forge'?actual(target):meetingPoint(pos,target)||actual(target));retried=true;}
      else target=null;
    }
    let dx=v.x,dy=v.y;
    const running=keys.has('shift');
    const requested=running?4.5:3.15;
    let remaining=Infinity;
    if(path.length){
      const dest=path[0];
      remaining=distance(pos,dest);
      dx=(dest.x-pos.x)/remaining;dy=(dest.y-pos.y)/remaining;
    }
    speedNow=walkingSpeed(speedNow,dx||dy?requested:0,dt);
    if(!speedNow){
      if(mode==='walk'||mode==='run')mode='idle';
      phase+=dt*2;
      return;
    }
    const length=Math.min(speedNow*dt,remaining);
    let next=move(pos,dx*length,dy*length);
    const safe=q=>npcs.every(n=>n.id==='forge'||distance(q,n.pos)>=.44||distance(q,n.pos)>=distance(pos,n.pos))&&
      (!routeProbe||!mountCanRun()||distance(q,routeProbe.pos())>=.48||distance(q,routeProbe.pos())>=distance(pos,routeProbe.pos()));
    if(!safe(next)){
      // Sliding along an encountered resident does not require a new nav mesh.
      const xOnly=move(pos,dx*length,0),yOnly=move(pos,0,dy*length);
      next=safe(xOnly)&&distance(xOnly,pos)>distance(yOnly,pos)?xOnly:safe(yOnly)?yOnly:safe(xOnly)?xOnly:pos;
    }
    const traveled=distance(next,pos);
    if(traveled<.00001){
      speedNow=0;
      if(path.length){path=[];target=null;}
      mode='idle';
      return;
    }
    const delta=project(next.x-pos.x,next.y-pos.y);
    stepVec={x:delta.x/traveled,y:delta.y/traveled};
    facing={x:Math.abs(delta.x)>.08?Math.sign(delta.x):facing.x,
      y:Math.abs(delta.y)>.08?Math.sign(delta.y):facing.y};
    mode=running?'run':'walk';
    gait=(gait+traveled*Math.PI*2/(running?1.62:1.20))%(Math.PI*2);
    pos=next;
    // Persist the actual endpoint immediately, not just an intermediate step.
    const arrived=path.length===1&&distance(pos,path[0])<.00001;
    if(arrived||stateTime-lastSave>.55){onMove(pos);lastSave=stateTime;}
  }
  function paint(dt,light,weather) {
    const active=movingCss()&&detailed();
    const lightFx=!detailed()||world.dataset.weatherFx==='light';
    const time=movingCss()?stateTime:0;
    const dx=width/2-camera.x*zoom,dy=height*.52-camera.y*zoom;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    const bg=ctx.createLinearGradient(0,0,0,height);
    bg.addColorStop(0,'#233b3b');bg.addColorStop(1,'#132728');
    ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    ctx.translate(dx,dy);ctx.scale(zoom,zoom);
    drawTerrain(ctx,light);
    groundLight(ctx,light,weather,active?time:0);
    // A real completed task leaves visible, persistent local light in the village.
    // Wildlife and resident schedules remain independent of the player's ledger.
    const litSlots=slots.slice(0,Math.min(slots.length,lampCount()));
    const lampStrength=.11+phases[light].lamps*.53;
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const slot of litSlots){const q=project(slot.x,slot.y);pool(ctx,q.x,q.y+4,45,19,'#eeb66c',lampStrength);}
    ctx.restore();
    drawWater(ctx,time,light,weather,movingCss(),lightFx);
    life.water(ctx);
    if(active)wildlife(ctx,light,weather,time);
    drawBridge(ctx,light);
    if(!ritual&&view!=='scenic')echoBasin.draw(ctx,echoPoint,stateTime,movingCss());
    const spot=ritual?ritualSpot:visiblePos;
    const feet=project(spot.x,spot.y);
    const smithFeet=smithPoint();
    const local=p=>({x:p.x-workshop.p.x,y:p.y-workshop.p.y});
    const paused=blocked();
    const speakingSite=paused?document.querySelector('dialog[open] .place-dialog')?.dataset.gearSite:null;
    const talking=paused&&!!document.querySelector('dialog[open] .forge-conversation,dialog[open] [data-scene-site="forge"]');
    if(talking)workClock=0;
    const sheets=forgeArt();
    const staged=sheets.length>0&&sheets.every(ready);
    const working=staged&&smith.pose==='work'&&active&&!paused&&ready(loadForgeActors(style,outfit)[0]);
    const clock=forgeBeat(workClock,working);
    const stillPost=!movingCss()&&light!=='night'&&distance(smith.pos,smith)<.08;
    const forgeImage=scenery('forge');
    const visitor={...local(feet),style,outfit,stepVec,direction:ritual?{x:1,y:1}:facing,
      pose:ritual?'meditate':mode,phase:mode==='walk'||mode==='run'?gait:time?phase:0,
      inspection:!!ritual||view==='close'};
    const frame={time,active,talking,light,weather,opacity:1,img:forgeImage,w:workshop.width,
      h:ready(forgeImage)?workshop.width*forgeImage.naturalHeight/forgeImage.naturalWidth:0,
      dao:{...local(smithFeet),pose:stillPost?'work':smith.pose,phase:time?smith.phase:0,direction:smith.direction},
      hero:visitor,...clock};
    forgeFrame({listener:spot,paused,ritual:!!ritual,active:(!paused||talking)&&!document.hidden,distance:distance(spot,smith),
      pan:Math.max(-1,Math.min(1,(workshop.p.x-50.8-feet.x)/380)),working,hit:clock.hit});
    for(const o of objectList) {
      if(o.p.x*zoom+dx<-320||o.p.x*zoom+dx>width+320||o.p.y*zoom+dy<-100||o.p.y*zoom+dy>height+260) continue;
      const img=scenery(o.art);
      if(staged&&o===workshop){
        ctx.save();ctx.translate(o.p.x,o.p.y);drawForgeFloor(ctx,frame);ctx.restore();
        continue;
      }
      if(ready(img)&&!['steps','garden'].includes(o.art)){
        ctx.save();ctx.translate(o.p.x,o.p.y);
        const h=o.width*img.naturalHeight/img.naturalWidth;
        dampGround(ctx,img,o,h,light,skies[weather].rain);
        if(o.r&&o.width>150)pool(ctx,0,3,o.width*.37,o.width*.09,'#393728',.24);
        if(o.art==='spirit-tree')pool(ctx,0,-7,86,21,'#b7dcad',light==='night'?.22:.10);
        shadow(ctx,o.width*.43,Math.min(21,o.width*.10),.53);
        castShadow(ctx,img,o.width,light,weather);
        fixtureLight(ctx,o.art,o.width,h,light,time,true);
        if(detailed()&&treeArt(o.art)&&o.art!=='spirit-tree')canopyLight(ctx,0,0,o.width,light,weather,time+o.y);
        ctx.restore();
      }
    }
    const riteTime=movingCss()?ritual?.elapsed:4.30;
    if(ritual){
      ctx.save();ctx.translate(feet.x,feet.y);
      drawRiteFloor(ctx,riteTime,detailed(),movingCss());
      ctx.restore();
    }
    const actorLight=p=>{
      let old=localLightAt(p,objectList,light);
      for(const slot of litSlots){const q=project(slot.x,slot.y);const d=Math.hypot(p.x-q.x,(p.y-q.y)*1.5);old=Math.max(old,Math.max(0,1-d/65)*lampStrength);}
      if(!staged)return old;
      const dist=Math.hypot(p.x-workshop.p.x+49,(p.y-workshop.p.y+30)*1.32);
      const warmth=Math.max(0,1-dist/116)*(.20+phases[light].lamps*.42+(clock.hit?.16:0));
      return Math.max(old,warmth);
    };
    if(path.length) {
      const goal=path.at(-1),p=project(goal.x,goal.y);
      ctx.strokeStyle='#fae0a7b0';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(p.x,p.y,12,6,0,0,Math.PI*2);ctx.stroke();
    }
    life.update({dt,pos:spot,pose:mode,npcs,light,weather,blocked:blocked()||Boolean(ritual),moving:movingCss(),detailed:detailed(),marketBusy:seedIsHere()});
    const liveBongView=bong?.artView()?.v;
    const bongAsideActive=Boolean(seedIsHere()&&liveBongView?.phase==='ask'&&!bong?.focus()&&!blocked()&&movingCss()&&view!=='scenic'&&distance(spot,merchant.pos)<2.6);
    if(bubble?.bongAside&&!bongAsideActive||seedIsHere()&&bubble?.id==='market'&&!bubble.bongAside)bubble=null;
    if(!bubble&&bongAsideActive&&!bongAsideSpoken){
      bongAsideSpoken=true;
      bubble={id:'market',text:'Hai hạt, cùng một bóng?',t:4.2,life:4.2,bongAside:true};
    }
    if(!bubble&&!blocked()&&movingCss()&&view!=='scenic')bubble=life.takeLine?.()||null;
    const bongArt=bong?.artView();
    const bongWorking=Boolean(bongArt?.v?.active&&seedIsHere());
    const showCounter=Boolean(bong&&prepLamSorting()&&counterFree());
    const residue=!bongWorking&&artifactVisible()?bong?.residue():null;
    if(seedProbe)canvas.dataset.bongResidue=residue?'terminal':'none';
    if(seedProbe){canvas.dataset.bongFixture=showCounter?'shown':'hidden';if(bongWorking)canvas.dataset.lamPaintRev=String(bongArt.v.rev);else delete canvas.dataset.lamPaintRev;}
    let hiddenByRoof=false;
    const readerFlags=wayboardReader?.sightFlags();
    let readerBoard=null,readerPaint=false;
    const paintList=[
      ...life.layers(ctx),
      ...(showCounter?[{p:counterPixel,draw:()=>{
        drawLamTable(ctx,bongWorking?bongArt.v:residue,{active:bongWorking,progress:bongArt.progress,light});
        if(residue)drawLamCustody(ctx,residue,{light});
      }}]:[]),
      ...(mountCanRun()?stall?.layers(ctx,time,light,away,receipt?.basketLayer(),receipt?.drawParkedScoopAtBasket)||[]:[]),
      ...wayboard.layers(ctx,light,readerFlags?.candidate?seen=>{readerBoard=seen;}:undefined),
      ...(wayboardReader?.shown('village')?[{p:project(wayboardReader.pos().x,wayboardReader.pos().y),draw:()=>{
        readerPaint=wayboardReader.draw(ctx,'village',light);
      }}]:[]),
      ...waterStoryLayers(ctx,{props:getWaterProps?.(),project,light}),
      ...vetCanWorldLayers(ctx,{scene:getForgeScene?.(),project,light}),
      ...(routeProbe&&mountCanRun()?[{p:project(routeProbe.pos().x,routeProbe.pos().y),draw:()=>{if(!receipt?.render(ctx,light))routeProbe.draw(ctx,light);}}]:[]),
      ...(staged?[{p:workshop.p,depth:workshop.p.y-25,draw:()=>drawForgeFront(ctx,frame)}]:[]),
      ...objectList.map(o=>({p:o.p,depth:o===workshop?o.p.y-63:o.p.y,draw:()=>{
        if(o===workshop){
          const draw=c=>staged?drawForge(c,frame):drawProp(c,o,time,active,light,weather);
          // Lift the silhouette only at the visitor; keep the warm roof and chimney solid.
          const behind=visitor.y<-63&&visitor.y>-222&&visitor.x>-112&&visitor.x<128;
          if(behind){
            const roof=forgeArt()[0],covered=ready(roof)&&opaqueAt(roof,250,250*roof.naturalHeight/roof.naturalWidth,visitor.x-9,visitor.y+5-5);
            if(covered||obscures(roof,250,250*roof.naturalHeight/roof.naturalWidth,visitor.x-9,visitor.y+5,96,36)){hiddenByRoof=true;}
            draw(ctx);
          }else draw(ctx);
          return;
        }
        const img=scenery(o.art);
        const h=ready(img)?o.width*img.naturalHeight/img.naturalWidth:0;
        const targets=[];
        if(ready(img)&&!['garden','steps'].includes(o.art)){
          const silhouettes=[[feet,36,96],...npcs.map(n=>[n===smith?smithFeet:project(n.pos.x,n.pos.y),30,75])];
          for(const [p,w,hActor] of silhouettes){
            if(p!==feet&&Math.hypot(p.x-feet.x,p.y-feet.y)>285)continue;
            const x=p.x-o.p.x,y=p.y-o.p.y;
            if(obscures(img,o.width,h,x,y,hActor,w)){
              const roof=['hall','home','cottage','market','shrine','gate','board'].includes(o.art);
              if(roof){if(p===feet)hiddenByRoof=true;continue;}
              targets.push({x,y,width:w,height:hActor});
            }
          }
        }
        if(targets.length){
          const tree=treeArt(o.art);
          if(tree&&active){
            const sway=(Math.sin(time*1.08+o.x)+.32*Math.sin(time*2.27+o.y))*skies[weather].wind;
            ctx.transform(1,0,sway*(o.art==='bamboo'?.021:.010),1,0,0);
          }
          veil(ctx,c=>c.drawImage(propImage(img,light),-o.width/2,-h,o.width,h),targets,pixelRatio*zoom,`${o.art}:${o.x}:${o.y}`,light);
          if(active&&o.art==='spirit-tree')drawPetals(ctx,time,skies[weather].wind);
          fixtureLight(ctx,o.art,o.width,h,light,time);
          return;
        }
        o.opacity=1;
        drawProp(ctx,o,time,active,light,weather);
      }})),
      {p:ridgeFoot,draw:()=>drawRidgePost(ctx,time,light,skies[weather].wind,!active)},
      ...slots.slice(0,Math.min(slots.length,lampCount()+1)).map((slot,i)=>{
        const p=project(slot.x,slot.y);
        const lit=i<lampCount();
        return {p,draw:()=>drawLantern(ctx,{lit,energy:i*.37,phase:light,time:movingCss()?stateTime:0,
          flare:i===flare.slot?Math.min(1,flare.t/1.2):0,scale:1.08})};
      }),
      ...npcs.map(n=>{
        const p=n===smith?smithFeet:project(n.pos.x,n.pos.y);
        return {p,draw:()=>{
          const localLight=actorLight(p);
          if(n===smith&&staged){
            ctx.save();
            if(talking&&feet.x<p.x)ctx.scale(-1,1);
            const drawn=drawDao(ctx,{...frame,localLight});
            ctx.restore();
            if(drawn)return;
          }
          if(n===merchant&&stall?.cargoRender?.(ctx,n,light)){saveLift();return;}
          if(n===merchant&&bongWorking){
            ctx.save();ctx.translate(counterPixel.x-p.x,counterPixel.y-p.y);
            const drawn=drawLamWorker(ctx,bongArt.v,{progress:bongArt.progress,light});
            ctx.restore();if(drawn)return;
          }
          const greeting=speakingSite===n.id&&!(n.id==='shrine'&&shrineAway())||(n===smith&&talking);
          const waiting=target?.id===n.id&&distance(n.pos,spot)<4.0;
          const face=(greeting||waiting)?{x:feet.x<p.x?-1:1,y:feet.y>=p.y?1:-1}:n.direction;
          drawActor(ctx,n.style,face,time?n.phase:0,greeting||(waiting&&n.pose==='walk')?'idle':n.pose,{phase:light,weather,localLight,village:true,time,stepVec:n.stepVec});
        }};
      }),
      {p:feet,draw:()=>{
        if(flash>0){
          ctx.strokeStyle='rgba(243,222,153,'+Math.min(.9,flash)+')';ctx.lineWidth=3;
          ctx.beginPath();ctx.ellipse(0,0,30+(1-flash)*18,12+(1-flash)*7,0,0,Math.PI*2);ctx.stroke();
          ctx.shadowColor='#f0cc73';ctx.shadowBlur=18*flash;
        }
        if(levelFlash>0)drawLevelCircle(ctx,levelFlash);
        const localLight=Math.max(actorLight(feet),ritual?riteFade(riteTime)*.31:0);
        if(ritual||!drawForgeHero(ctx,{...frame,localLight})){
          drawActor(ctx,style,visitor.direction,visitor.phase,visitor.pose,
            {phase:light,weather,outfit,inspection:visitor.inspection,localLight,village:true,time,stepVec});
        }
        if(ritual||realm)drawRealmAura(ctx,riteTime,detailed(),Boolean(ritual));
        if(ritual)drawRiteAir(ctx,riteTime,detailed(),movingCss());
        ctx.shadowBlur=0;
      }}
    ].sort((a,b)=>(a.depth??a.p.y)-(b.depth??b.p.y));
    for(const o of paintList){
      if(o.p.x*zoom+dx<-300||o.p.x*zoom+dx>width+300||o.p.y*zoom+dy<-80||o.p.y*zoom+dy>height+345) continue;
      ctx.save();ctx.translate(o.p.x,o.p.y);o.draw();ctx.restore();
    }
    if(!ritual&&view!=='scenic'&&echoHint()&&!blocked())echoBasin.labels(ctx,echoPoint,stateTime,echoNear());
    if(readerBoard&&readerPaint&&readerFlags?.planted&&readerFlags.facingPaper&&!paused&&view!=='scenic'){
      const anchor=project(WAYBOARD.post.x,WAYBOARD.post.y),reader=wayboardReader.pos();
      // First proof only asserts sight in a painted, visible nearby view.
      const samples=[[-13,-33],[0,-32],[14,-33],[-13,-23],[0,-23],[14,-23],[0,-16]];
      const allInFrame=samples.every(([x,y])=>{const sx=(anchor.x+x)*zoom+dx,sy=(anchor.y+y)*zoom+dy;return sx>1&&sx<width-1&&sy>1&&sy<height-1;});
      const faceOccluded=samples.some(([x,y])=>objectList.some(o=>{
        if(o.p.y<=anchor.y+27)return false;
        const img=scenery(o.art);
        return ready(img)&&opaqueAt(img,o.width,o.width*img.naturalHeight/img.naturalWidth,anchor.x+x-o.p.x,anchor.y+y-o.p.y);
      }));
      const localBlock=[spot,...npcs.map(n=>n.pos),...(routeProbe&&mountCanRun()?[routeProbe.pos()]:[])].some(o=>distance(o,WAYBOARD.post)<.53||distance(o,reader)<.34);
      const atlasDay=(light==='day'||light==='dawn')&&(weather==='clear'||weather==='cloudy');
      wayboardReader.observeFrame({board:readerBoard,journal:wayboardJournal?.read(),readerDrawn:readerPaint,
        lightSufficient:atlasDay,faceClear:allInFrame&&!faceOccluded&&!localBlock,at:stateTime});
      canvas.dataset.wayboardReaderFace=JSON.stringify({allInFrame,faceOccluded,localBlock,atlasDay,s:stateTime});
    }
    if(active)fireflies(ctx,light,weather,time);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    drawAir(ctx,width,height,light,weather,time,{reduced:!movingCss(),light:lightFx});
    if(hiddenByRoof&&!paused&&view!=='scenic'){
      const x=feet.x*zoom+dx,y=feet.y*zoom+dy;
      ctx.save();ctx.font='600 12px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#142329e8';ctx.beginPath();ctx.roundRect(x-34,y-51,68,21,5);ctx.fill();ctx.strokeStyle='#d2bc8590';ctx.stroke();
      ctx.fillStyle='#f7e4ba';ctx.fillText('Sau mái',x,y-40.5);ctx.strokeStyle='#f7e4baa8';ctx.beginPath();ctx.moveTo(x,y-29);ctx.lineTo(x,y-19);ctx.stroke();ctx.restore();
    }
    paintedMarkerHits=[];
    if(!ritual&&view!=='scenic'&&!paused)for(const place of landmarks){
      if(talking&&place.id==='forge'||wayboard.hidesMarker(place.id))continue;
      const {x,y}=signPoint(place);
      const painted=marker(ctx,place,{x:x*zoom+dx,y:y*zoom+dy},place===nearby||place===hovered);
      if(painted)paintedMarkerHits.push({...painted,place});
    }
    if(paused||bubble?.id==='shrine'&&shrineAway())bubble=null;
    if(bubble){
      const speaker=bubble.id==='recipient-probe'&&receiptResearch?{id:bubble.id,pos:routeProbe.pos()}:npcs.find(n=>n.id===bubble.id);
      if(speaker){
        const p=project(speaker.pos.x,speaker.pos.y);
        let x=p.x*zoom+dx;const y=p.y*zoom+dy-(speaker.id==='recipient-probe'?81:108)*zoom;
        ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,bubble.t/.5,(bubble.life-bubble.t)/.35+.05));
        ctx.font='500 15px system-ui,"Segoe UI",sans-serif';
        const w=ctx.measureText(bubble.text).width+26,h=32;
        x=Math.max(w/2+6,Math.min(width-w/2-6,x));
        ctx.fillStyle='rgba(18,28,27,.86)';ctx.strokeStyle='rgba(232,205,143,.55)';ctx.lineWidth=1;
        ctx.beginPath();ctx.roundRect(x-w/2,y-h,w,h,8);ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x,y+7);ctx.lineTo(x+6,y);ctx.closePath();ctx.fill();
        ctx.fillStyle='#f3e6c4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(bubble.text,x,y-h/2+1);
        if(bubble.recipientLine&&speaker===merchant&&!publicCuePaint&&ctx.globalAlpha>.4&&y>h&&y<height)
          publicCuePaint={text:bubble.text,t:stateTime,screen:{x,y},actualSpeaker:{...speaker.pos}};
        if(speaker.id==='recipient-probe'&&bubble.text==='Xin nhường lối một chút.'&&!publicSpacePaint&&ctx.globalAlpha>.4&&y>h&&y<height)publicSpacePaint={text:bubble.text,t:stateTime,screen:{x,y},actualSpeaker:{...speaker.pos}};
        ctx.restore();
      }
      bubble.t-=dt;if(bubble.t<=0)bubble=null;
    }
    if(flare.t>0)flare.t=Math.max(0,flare.t-dt);
    flash=Math.max(0,flash-dt);
    levelFlash=Math.max(0,levelFlash-dt);
    if(stateTime-lastMini>.11){paintMinimap(minimap,pos,landmarks);lastMini=stateTime;}
  }
  function frame(ms) {
    const timing=movementFrame(last,ms,carry);
    const {dt}=timing;
    carry=timing.carry;
    if(timing.reset){
      // Keep the normal input reset. One explicit walk to a stall participant
      // can replan once, on the next live frame after a short decoding hitch.
      const keep=retryStall&&ms>last&&ms-last<1500&&
        (retryStall.pending||retryStall.place===target&&path.length)?retryStall:null;
      const keepGround=groundTrip&&(groundTrip.pending||ms>last&&ms-last<1500&&groundTrip.retry>0)?groundTrip:null;
      cancelMovement();
      if(keepGround){keepGround.pending=true;keepGround.retry--;groundTrip=keepGround;}
      if(keep){keep.pending=true;retryStall=keep;}
    }
    last=ms;
    if(retryStall){
      if(keys.size||blocked()||document.hidden||getStall()!==retryStall.snapshot||
         performance.now()>retryStall.until)disarm();
      else if(retryStall.pending&&timing.steps)travel(retryStall.place);
    }
    if(!document.hidden){
      if(!artChecked&&artList.length){
        artStarted??=ms;
        const states=artList.map(imageStatus);
        if(states.every(s=>s==='ready')){artChecked=true;if(artAlert)artAlert.hidden=true;}
        else if(states.includes('failed')||ms-artStarted>=15000){if(artAlert)artAlert.hidden=false;}
      }
      stateTime+=dt;
      const light=Object.hasOwn(phases,world.dataset.light)?world.dataset.light:'day';
      const weather=Object.hasOwn(skies,world.dataset.weather)?world.dataset.weather:'clear';
      if(talkTime>0){
        talkTime=Math.max(0,talkTime-dt);phase+=dt*3;
        if(!talkTime&&mode==='talk')mode='idle';
      }
      syncElder();
      if(groundTrip&&getStall?.()!==groundTrip.stamp)cancelMovement();
      if(!playerBlocked()&&timing.steps&&groundTrip?.pending)startStallGround();
      const walkStart=pos;
      for(let i=0;i<timing.steps;i++){
        previous=pos;
        if(!playerBlocked()&&!talkTime)advance(villageStep);
        if(ctl.signal.aborted)return;
      }
      visiblePos=between(previous,pos,carry/villageStep);
      if(blocked()&&(mode==='walk'||mode==='run'))mode='idle';
      const moving=movingCss();
      const legacy=stallScene(getStall?.()).active;
      const water=seedProbe?getWaterProps?.():null;
      const seedEligible=seedCanRun();
      if(!seedEnvironmentEligible())cancelSeedDuty(merchant);
      if(!blocked()){

        if(outdoorMode&&receiptMountStatus==='owner'){
          const a=getStall?.(), b=outdoorBegin?.stall;
          if(outdoorBegin&&(a?.session!==b?.session||a?.n!==b?.n||a?.step!==b?.step)){
            if(!currentAnchorAllowed(outdoorTerminalAuthority(),outdoorBegin))setMountStatus('quarantined');
          }else if(stagedTerminalSteps.includes(a?.step))outdoorAuthorize();
        }
        if(outdoorMode&&outdoorRestored){
          const a=getStall?.(),b=outdoorRestored.anchor.stall;
          if((a?.session!==b?.session||a?.n!==b?.n||a?.step!==b?.step)&&!currentAnchorAllowed(outdoorTerminalAuthority(),outdoorRestored.anchor))setMountStatus('quarantined');
        }
        if(mountCanRun())stall?.sync(visiblePos,!moving,departureMode);
        if(departureMode)driveDeparture();
        // The seed-delivery batch has its own protected terminal. Lâm may
        // resume the ordinary schedule and the independent Bóng activity
        // only after the material and recipient have actually been saved.
        if(outdoorMode&&mountCanRun()&&(outdoorSaved||outdoorRestored?.kind==='direct'))stall?.releaseOriginalDuty(receipt?.view().custody);
        syncSeedDesk();
        // An explicit legacy scene reset is a user-requested replay, not an
        // unobserved physical teleport. Reset only after its confirmed step
        // lands at rest; leave unrelated goals, profile, and world data alone.
        if(!outdoorMode&&receipt&&stall?.debug().step==='rest'&&lastReceiptStep!=='rest'&&lastReceiptStep!=='hung'){
          if(terminalStore&&previousReceiptLegacy){const prev=previousReceiptLegacy;if(navigator.locks)void navigator.locks.request(persistent.key,()=>terminalStore.clear(prev));}
          terminal=null;terminalSaved=false;lastTerminalLegacy=null;receipt=createHallScene();routeProbe=newRecipient();if(persistent&&receiptMountStatus==='restored')acquireMount();publicCue=null;publicCuePaint=null;publicRequest=null;publicSpace=null;publicSpacePaint=null;directRequest=null;directConsent=null;outdoorCall=null;directReceiptConsent=null;shopRequest=null;shopCall=null;receiptResets++;
        }
        if(receipt){lastReceiptStep=stall?.debug().step;previousReceiptLegacy=getStall?.();
          if(terminalStore&&lastTerminalLegacy&&lastTerminalLegacy.step==='atHall'&&previousReceiptLegacy?.step==='outHall'&&previousReceiptLegacy.n===lastTerminalLegacy.n+1)terminalSaved=false;
        }

        wayboard.update({dt,away,stall:stallScene(getStall?.()).active,viewer:visiblePos,target:target?.id,moving});
        if(wayboardReader&&moving)wayboardReader.tickVillage(dt,[{id:'hero',pos:visiblePos},...npcs.map(n=>({id:n.id,pos:n.pos})),...(routeProbe&&mountCanRun()?[{id:'recipient-probe',pos:routeProbe.pos()}]:[])]);
        if(probeWayboard)canvas.dataset.wayboardState=JSON.stringify({...wayboard.state(),away,actors:npcs.map(n=>n.id),pos:visiblePos,camera,zoom,w:width,h:height,dialog:Boolean(document.querySelector('dialog[open]'))});
        for(const npc of npcs){
          if(target?.id===npc.id&&!npc.seedDuty&&!stall?.physicalOwns(npc)&&!(npc.id==='shrine'&&shrineAway())||mountCanRun()&&stall?.update(npc,dt,moving)||wayboard.owns(npc))continue;
          // Existing duty eligibility is environmental/actor state only.
          // Terminal history is consulted solely for a new work admission,
          // never by the model's own availability callback (recursive).
          const admitSeed=npc===merchant&&seedEligible&&(Boolean(npc.seedDuty)||!bong?.terminal());
          const others=npc.id==='shrine'?npcs.filter(q=>q!==npc).map(q=>q.pos):[];
          if(routeProbe&&mountCanRun())others.push(routeProbe.pos());
          if(wayboardReader?.shown('village'))others.push(wayboardReader.pos());
          if(moving)updateResident(npc,dt,light,weather,visiblePos,others,admitSeed);
        }
        if((liftPartialMode||tagCargoPartialMode)&&mountCanRun())expireLift();
        if(outdoorMode&&mountCanRun()&&shopReceiptResearch)saveDesk();
        if(joinedTagResearch&&mountCanRun()&&moving&&weather!=='rain'){
          const publicAn=npcs.find(n=>n.id==='elder');
          if(publicAn&&!away&&!wayboard.owns(publicAn))stall.latchCurrentTag(publicAn);
        }
        // Probe never extrapolates motion under modal, rain, or other signed
        // role. It stays drawn in place rather than disappearing.
        if(routeProbe&&mountCanRun()&&moving&&weather!=='rain'&&(!legacy||cueResearch)&&!wayboard.owns(merchant))
          routeProbe.tick(dt,[{id:'player',pos:visiblePos},...npcs,...(wayboardReader?.shown('village')?[{id:'wayboard-study-reader',pos:wayboardReader.pos()}]:[])]);
        if(receiptResearch&&mountCanRun()&&moving&&weather!=='rain'&&!bubble&&routeProbe.requestSpace()){
          const text='Xin nhường lối một chút.';
          bubble={id:'recipient-probe',text,t:3.2,life:3.2};
          publicSpace={text,from:{...routeProbe.pos()},to:{...visiblePos},time:stateTime};publicSpacePaint=null;
        }
        if(autonomousCargoResearch&&mountCanRun()&&moving&&weather!=='rain'&&!bubble&&routeProbe.view().phase==='observing-stall'&&
           stall.debug().step==='rest'&&!stall.debug().autonomousOriginal&&npcs.includes(merchant)&&!wayboard.owns(merchant)&&!merchant.seedDuty&&!bong?.focus()&&merchant.pose!=='walk'&&distance(merchant.pos,routeProbe.pos())<1.9){
          const clear=route(routeProbe.pos(),merchant.pos);
          if(clear.length===1&&distance(clear[0],merchant.pos)<.045){
            if(!directRequest&&(allTerminalMode||outdoorAuthorize())){
              const text='Tôi ở xóm dưới lên lấy giống.';
              bubble={id:'recipient-probe',text,t:3.5,life:3.5};
              directRequest={text,from:{...routeProbe.pos()},to:{...merchant.pos},time:stateTime};
            }else if(directRequest&&!directConsent&&outdoorAuthorize()){
              const text='Thúng buộc lạt đỏ. Để ta bưng ra sân.';
              if(stall.beginOriginalCargo({speaker:merchant.id,requester:'lower-hamlet-seed',consent:true,recipient:routeProbe.pos()})){
                bubble={id:merchant.id,text,t:4,life:4};
                directConsent={text,from:{...merchant.pos},to:{...routeProbe.pos()},time:stateTime};
              }
            }
          }
        }
        if(autonomousCargoResearch&&mountCanRun()&&moving&&weather!=='rain'&&!bubble&&directConsent&&!outdoorCall&&routeProbe.view().phase==='observing-stall'){
          const d=stall.publicOutdoorDeposit(),q=stall.debug(),r=routeProbe.pos();
          if(d&&q.autonomousOriginal&&q.pickupStage==='cargo-cleared'&&!q.lamGoal&&merchant.pose!=='walk'&&distance(merchant.pos,{x:9.95,y:13.80})<.30&&distance(r,merchant.pos)<1.9){
            const clear=route(r,merchant.pos);
            if(clear.length===1&&distance(clear[0],merchant.pos)<.045){
              const text='Thúng đã đặt ngoài sân.';
              bubble={id:merchant.id,text,t:4,life:4};
              if(routeProbe.witnessOutdoorCall({type:'published-outdoor-speech',speaker:merchant.id,text,at:{...merchant.pos}}))outdoorCall={text,from:{...merchant.pos},to:{...r},time:stateTime};
            }
          }
        }
        if(shopReceiptResearch&&mountCanRun()&&moving&&weather!=='rain'&&!bubble&&!shopCall&&routeProbe.view().phase==='observing-stall'){
          const d=stall.publicOutdoorDeposit(),q=stall.debug(),an=npcs.find(n=>n.id==='elder'),tag=stall.tagDiagnostic().tag,r=routeProbe.pos();
          if(d&&q.step.includes('Shop')&&!q.autonomousOriginal&&tag?.deposit===d&&an&&!away&&!wayboard.owns(an)&&an.pose!=='walk'&&distance(an.pos,tag.anAt)<.16&&distance(r,an.pos)<1.9){
            const clear=route(r,an.pos);
            if(clear.length===1&&distance(clear[0],an.pos)<.045){
              if(!shopRequest){
                const text='Tôi ở xóm dưới lên lấy giống.';
                bubble={id:'recipient-probe',text,t:3.5,life:3.5};
                shopRequest={text,from:{...r},to:{...an.pos},time:stateTime};
              }else{
                const text='Thúng đã đặt ngoài sân.';
                bubble={id:an.id,text,t:4,life:4};
                if(routeProbe.witnessOutdoorCall({type:'published-outdoor-speech',speaker:an.id,text,at:{...an.pos}}))shopCall={text,from:{...an.pos},to:{...r},time:stateTime};
              }
            }
          }
        }
        if((allTerminalMode||!outdoorMode)&&cueResearch&&mountCanRun()&&moving&&weather!=='rain'&&!publicCue&&!bubble&&routeProbe.view().phase==='observing-stall'){
          // No c.hall/c.ready, preview text, target, intended recipient, or
          // guessed custody: only an actual physical deposit and living
          // bearer returned to the stall can author this public utterance.
          const deposit=stall.publicHallDeposit(),l=stall.returnedBearer();
          if(deposit&&l&&npcs.includes(l)&&!wayboard.owns(l)&&distance(l.pos,routeProbe.pos())<=1.9){
            const clear=route(routeProbe.pos(),l.pos);
            if(clear.length===1&&distance(clear[0],l.pos)<.045){
              const text='Thúng ở hiên đình.';
              bubble={id:l.id,text,t:4,life:4,recipientLine:true};
              publicCue={publisher:l.id,text,from:{...l.pos},t:stateTime,deposit};
              // Recipient sees/hears the public event in this geometry, not
              // the deposit/provenance or a hidden choice. Camera independent.
              routeProbe.witnessPublicLine({type:'published-stall-speech',speaker:l.id,text,at:{...l.pos}});
            }
          }
        }
        if(stanceResearch&&mountCanRun()&&moving&&weather!=='rain'&&!bubble&&!away&&routeProbe.view().phase==='waiting-at-porch-no-transfer'){
          const an=npcs.find(n=>n.id==='elder'),tag=stall.tagDiagnostic().tag;
          if(tag&&an&&!wayboard.owns(an)&&an.pose!=='walk'&&distance(an.pos,tag.anAt)<.16&&distance(an.pos,routeProbe.pos())<1.9){
            const clear=route(routeProbe.pos(),an.pos);
            if(clear.length===1&&distance(clear[0],an.pos)<.045){
              if(receiptResearch&&!publicRequest){
                 const text='Tôi ở xóm dưới lên lấy giống.';
                 bubble={id:'recipient-probe',text,t:4,life:4};
                 publicRequest={text,actualFrom:{...routeProbe.pos()},to:{...an.pos},at:stateTime};
              }else{
                 const text='Lại đây xem thẻ.';
                 bubble={id:an.id,text,t:4,life:4};
                 routeProbe.witnessHallInvite({type:'public-hall-invite',speaker:an.id,text,at:{...an.pos}});
              }
            }
          }
        }
        if(receipt&&!outdoorRestored&&mountCanRun()&&moving&&weather!=='rain'&&(allTerminalMode||!outdoorMode||!stallScene(getStall?.()).hall)){
          const r=routeProbe.view(),tag=stall.tagDiagnostic().tag,hallDeposit=stall.publicHallDeposit(),an=npcs.find(n=>n.id==='elder');
          const directRoute=!!r.outdoorCue&&stall.debug().autonomousOriginal,shopRoute=!!r.outdoorCue&&shopReceiptResearch&&!directRoute;
          const deposit=directRoute||shopRoute?stall.publicOutdoorDeposit():hallDeposit;
          const crossing=r.records.findLast(x=>x.type==='crossed-gate')?.direction;
          const heardNow=r.cue&&distance(r.position,r.cue.heardAt)<.032||r.outdoorCue&&distance(r.position,r.outdoorCue.heardAt)<.032;
          const at=r.phase==='observing-stall'||heardNow?'stall':r.phase==='waiting-at-stance-no-transfer'?(directRoute?'stall':shopRoute?'shop':'hall'):
            r.phase==='parked-at-walkable-edge'&&r.loaded?'outer-path':crossing?'gate':'road';
          const token=tag&&'joined-porch-'+stall.tagDiagnostic().latches;
          const directKeeper=!!(directRoute&&deposit&&directConsent&&outdoorCall&&npcs.includes(merchant)&&!wayboard.owns(merchant)&&merchant.pose!=='walk'&&!stall.debug().lamGoal&&distance(merchant.pos,{x:9.95,y:13.80})<.30&&distance(merchant.pos,deposit.basket)<1.3);
          const present=!!(!directRoute&&tag&&deposit&&tag.deposit===deposit&&an&&!away&&!wayboard.owns(an)&&an.pose!=='walk'&&distance(an.pos,tag.anAt)<.16);
          const keeper=directKeeper?{role:'lam',present:true,at:'shop',pos:{...merchant.pos},hasRedBasket:true,originalCustodian:true}:
            present?{role:'an',present:true,at:shopRoute?'shop':'hall',pos:{...an.pos},hasRedBasket:true,joinToken:token}:null;
          const physicalBasket=deposit?{state:directRoute||shopRoute?'at-outdoor':'at-hall',actualDeposited:true,foot:project(deposit.basket.x,deposit.basket.y)}:null;
          const isSettled=r.phase==='waiting-at-stance-no-transfer'&&samePlantedFeet(r.gait.pose);
          let publicTag=null;
          if(isSettled&&present&&(shopRoute?shopRequest&&shopCall:publicRequest&&r.invite)&&distance(r.position,deposit.basket)<.9){
            const direct=route(r.position,deposit.basket);
            if(direct.length===1&&distance(direct[0],deposit.basket)<.045)publicTag={kind:'joined-red-tag',at:shopRoute?'shop':'hall',visible:true,perceived:true,token};
          }
          const sameStall=directRoute&&isSettled&&!!deposit&&distance(r.position,deposit.basket)<.9;
          if(sameStall&&directKeeper&&!directReceiptConsent&&!bubble&&distance(r.position,merchant.pos)<1.9){
            const clear=route(r.position,merchant.pos);
            if(clear.length===1&&distance(clear[0],merchant.pos)<.045){
              const text='Đong đi.';
              bubble={id:merchant.id,text,t:3,life:3};
              directReceiptConsent={text,from:{...merchant.pos},to:{...r.position},time:stateTime};
            }
          }
          const publicExchange=sameStall&&directReceiptConsent&&directKeeper?{request:'lower-hamlet-seed',keeperConsent:true,audible:true,redTieVisible:true}:null;
          const speech=r.cue?{speaker:'lam',text:r.cue.text,living:true,audible:true,witnessedByRecipient:true}:null;
          const observed={live:true,movingAllowed:true,time:stateTime,currentTag:tag,currentMaterial:deposit,pose:r.gait.pose,crossing,
            publicSpeech:speech,shopSpeech:shopRoute?{speaker:'an',text:r.outdoorCue.text,witnessedByRecipient:true}:null,publicTag,keeper,actualBasket:physicalBasket,observer:{pos:visiblePos},
            sameStall,originalMeet:sameStall&&directKeeper,publicExchange,
            recipient:{present:true,bag:true,at,settled:r.phase==='waiting-at-stance-no-transfer'?isSettled:r.stationary,pos:r.position}};
          const v=receipt.tick(observed,dt);
          if(deposit)savePartial(v,r,deposit,an);
          if(outdoorMode&&v.custody.phase==='outside-rest'&&(directRoute||shopRoute||allTerminalMode&&v.custody.place==='hall'))
            outdoorWrite(directRoute?'direct':shopRoute?'shop':'hall',v,r,deposit,an);
          if(shopRoute&&an&&!away&&!wayboard.owns(an))stall.finishShopDuty(v.custody,r);
          if(terminalStore&&!terminalSaved&&!terminalPending&&navigator.locks&&v.custody.phase==='outside-rest'&&an){
            const current=getStall?.(),past=terminalStore.pending(current);
            const candidate=past?updateTerminalDeparture(past,current,{deposit,tag:stall.tagDiagnostic(),an:an.pos,lam:merchant.pos}):
              captureTerminal({legacy:current,view:v,route:r,deposit,tag:stall.tagDiagnostic(),an:an.pos,lam:merchant.pos});
            if(candidate){terminalPending=true;void navigator.locks.request(persistent.key,()=>{
              const latest=getStall?.();if(latest?.session===current?.session&&latest?.n===current?.n){terminalSaved=terminalStore.write(candidate,latest);if(terminalSaved)lastTerminalLegacy=candidate.legacy;}
            }).finally(()=>{terminalPending=false;});}
          }
          if(v.done&&r.phase==='waiting-at-stance-no-transfer')routeProbe.departWithBag(v);
        }
      }
      if(wayboardReader){
        canvas.dataset.wayboardReader=JSON.stringify({t:stateTime,...wayboardReader.state(),camera,zoom,w:width,h:height,viewer:visiblePos});
        const terminal=wayboardReader.terminalState();
        if(terminal)canvas.dataset.wayboardReaderTerminal=JSON.stringify(terminal);
      }
      if(routeProbe)canvas.dataset.recipientRoute=JSON.stringify({t:stateTime,...routeProbe.view(),camera,zoom,w:width,h:height,
        light,weather,blocked:blocked(),view,player:visiblePos,publicCue,publicCuePaint,actualDeposit:cueResearch?stall.publicHallDeposit():null,stallTrial:cueResearch?stall.debug():null,joinedTrial:joinedTagResearch?stall.tagDiagnostic():null,receiptTrial:receipt?.view()??null,receiptResets,initialLift:!outdoorSaved&&!outdoorRestored&&!resumedDirect&&!stall?.debug().outdoorDeposit&&!stall?.publicHallDeposit()?resumedLift?.lift??null:null,partialRestored:!!resumedDirect&&!outdoorSaved&&!outdoorRestored,
        partialInitial:outdoorSaved||outdoorRestored?null:resumedDirect?.frame??null,partialWalkInitial:outdoorSaved||outdoorRestored?null:resumedDirect?.walk??null,publicRequest,publicSpace,publicSpacePaint,directRequest,directConsent,outdoorCall,directReceiptConsent,shopRequest,shopCall,deskState,departureStatus,departureCanLift:canArmLift(),departureRestoreSource,departureWork:stall?.departureWork()??null,departureCheckpoint:departureLast,terminalSaved:terminalSaved||outdoorSaved,terminalRestored:!!(terminal||outdoorRestored),receiptMountStatus,recipientRendered:mountCanRun(),actorIds:npcs.map(q=>q.id),actors:npcs.map(q=>({id:q.id,pos:q.pos,pose:q.pose}))});
      if(groundProbe)canvas.dataset.stallGround=JSON.stringify({t:stateTime,...stall.debug(),route:groundResult,
        player:visiblePos,steps:path.length,target:target?.id??null,view,zoom,camera,w:width,h:height,
        blocked:blocked(),people:npcs.filter(n=>['elder','market'].includes(n.id)).map(n=>({id:n.id,pos:n.pos,pose:n.pose}))});
      if(!blocked())bong?.tick(dt);
      if(tableWalk&&(!path.length||!artifactAvailable())){
        tableWalk=false;if(artifactReachable())bong?.announceWaiting();
      }
      if(seedProbe&&merchant)canvas.dataset.lamSeedDuty=JSON.stringify({t:stateTime,pos:merchant.pos,station:merchant.station,wait:merchant.wait,settled:merchant.settled,path:merchant.path.length,active:merchant.seedDuty?.elapsed??null,arrivals:merchant.seedStallArrivals||0,finished:merchant.seedFinished||0,pose:merchant.pose,legacy,water:Boolean(water?.available||water?.satchel==='stall'||water?.load),blocked:blocked(),moving,light,weather,one:npcs.filter(q=>q.id==='market').length,view:visiblePos,camera,zoom,w:width,h:height,tableWalk,visitorPath:path.length,visitorNpcTarget:target?.id??null,...bong.diagnostics(),bystanders:npcs.filter(n=>n!==merchant).map(n=>({id:n.id,pos:n.pos,wait:n.wait}))});
      if(smith.pose!=='work'||!movingCss())workClock=0;
      else if(!blocked())workClock+=dt;
      const boardReach=Boolean(!blocked()&&view!=='scenic'&&wayboard.canLook(pos));
      ridgeLight=light;ridgeWeather=weather;
      if(probeWayboard&&keeper)canvas.dataset.keeperRidge=JSON.stringify({pos:keeper.pos,station:keeper.station,pose:keeper.pose,wait:keeper.wait,direction:keeper.direction,shift:keeper.shift,finished:!!keeper.ridgeFinished,actors:npcs.filter(n=>n.id==='shrine').length});
      const nearPost=ridgeReach();
      // Two public objects near the same gate retain their own hit targets.
      // Show the closest one, except an explicitly requested board approach.
      const preferBoard=Boolean(publicArrival?.id==='public-wayboard')||distance(pos,WAYBOARD.post)<=distance(pos,ridgePost);
      const seeBoard=boardReach&&(!nearPost||preferBoard),seeRidge=nearPost&&(!boardReach||!preferBoard);
      if(seeBoard!==nearBoard){nearBoard=seeBoard;onNearWayboard?.(seeBoard);}
      if(seeRidge!==nearRidge){nearRidge=seeRidge;onNearRidge?.(seeRidge);}
      const closest=landmarks.filter(p=>!wayboard.hidesMarker(p.id)&&distance(pos,actual(p))<interactionRadius)
        .sort((a,b)=>distance(pos,actual(a))-distance(pos,actual(b)))[0]||null;
      if(nearby!==closest){nearby=closest;onNearby(nearby,{walked:distance(walkStart,pos)>.001});}
      if(publicArrival&&stateTime>=publicArrival.checkAt){
        publicArrival.checkAt=stateTime+.38;
        if(!publicArrival.stillHere())clearPublicArrival('moved');
      }
      if(publicArrival){
        const {id}=publicArrival;
        const dest=id==='public-wayboard'?publicDestination(id):closest?.id===id?closest:null;
        const ready=Boolean(dest&&publicReady(dest,pos));
        if(publicArrival.ready!==ready){
          publicArrival.ready=ready;
          onPublicApproach?.(id,ready?'arrived':'waiting');
        }
      }
      if(onForgeNearby){
        const t=forgeTargets()[0],id=t?.id??'';
        if(id!==activeForgeObject){activeForgeObject=id;onForgeNearby(t??null);}
      }
      if(ritual){
        ritual.elapsed+=dt;
        const reduced=!movingCss();
        const caption=riteTitle(reduced?4.30:ritual.elapsed,ritual.rank,ritual.kind);
        onRitual?.(caption,ritual.elapsed>=(reduced?1.45:ritualDuration));
      }
      const z=Math.max(ritual?1.54+riteFade(movingCss()?ritual.elapsed:4.3)*.42:desiredZoom,minimumZoom());
      zoom=movingCss()?z+(zoom-z)*Math.exp(-dt*9):z;
      const location=ritual?ritualSpot:visiblePos;
      const focus=project(location.x,location.y);
      const scenic=view==='scenic',close=view==='close';
      const drift=Math.min(Math.abs(focus.x)*.55,width*.25/zoom)*Math.sign(focus.x);
      let aim=ritual?{x:focus.x+12,y:focus.y-47}:
        {x:scenic?focus.x-drift:focus.x+(!close&&width>900?36:0),y:scenic?focus.y*.55+202:focus.y-(close?46:width>900?46:25)};
      if(tour){
        tour.t+=dt;
        const stop=tour.list[Math.min(tour.index,tour.list.length-1)];
        if(stop){const q=project(stop.x,stop.y);aim={x:q.x,y:q.y-30};}
        if(tour.t>=tour.hold){tour.t=0;tour.index++;if(tour.index<tour.list.length)flare={slot:tour.list[tour.index].slot,t:1.4};}
        if(tour.index>=tour.list.length){const end=tour.end;tour=null;end?.();}
      }else if(look){
        look.t-=dt;
        const q=project(look.x,look.y);aim={x:aim.x+(q.x-aim.x)*.82,y:aim.y+(q.y-30-aim.y)*.82};
        if(look.t<=0)look=null;
      }
      camera=panCamera(camera,aim,width,height,zoom,movingCss()?dt:2);
      // A mouse can stay still while a resident or the camera moves. Keep the
      // existing cap and hit test; never hold an actor or keep an old hit alive.
      if(hoverPointer&&stateTime-hoverChecked>.115){
        const {clientX,clientY}=hoverPointer;
        if(typeof document.elementFromPoint!=='function'||document.elementFromPoint(clientX,clientY)===canvas)refreshHover(hoverPointer,true);
        else clearHover();
      }
      if (detailed()||stateTime-lastPaint>=1/35||stateTime===0) {
        paint(Math.min(stateTime-lastPaint,.15),light,weather);
        wayboard.flush();
        lastPaint=stateTime;
      }
    }
    if(echoFollow&&!path.length){
      const destination=echoFollow;
      echoFollow=false;
      if(!playerBlocked()){
        if(destination==='paper'&&distance(pos,echoPaperStand)<.35)echoBasin.unfold(stateTime);
        if(destination==='trace'&&distance(pos,echoTracePoint)<.7)echoBasin.inspect(stateTime);
      }
    }
    raf=requestAnimationFrame(frame);
  }
  function pointerAt(event){
    const r=canvas.getBoundingClientRect();
    const sx=event.clientX-r.left,sy=event.clientY-r.top;
    const ox=width/2-camera.x*zoom,oy=height*.52-camera.y*zoom;
    const worldPoint={x:(sx-ox)/zoom,y:(sy-oy)/zoom};
    if(!ritual&&view!=='scenic'&&echoHint()&&echoBasin.paperLabelHit(worldPoint,echoPoint,stateTime))return {hit:null,echoPaper:true};
    let hit=null, best=Infinity, smithHalo=false;
    if(view!=='scenic'){
      // The visible text rectangle is an explicit target; inactive dots
      // and body hit areas cannot steal a tap from the label actually drawn.
      const current=h=>landmarks.includes(h.place)&&!wayboard.hidesMarker(h.place.id);
      const visible=[...paintedMarkerHits].reverse().find(h=>current(h)&&h.active&&sx>=h.left&&sx<=h.right&&sy>=h.top&&sy<=h.bottom);
      if(visible)return {hit:visible.place,point:actual(visible.place)};
      const r=22;
      for(const h of paintedMarkerHits)if(current(h)){
        const miss=Math.hypot(h.x-sx,h.y-sy);
        if(Math.abs(h.x-sx)<r&&Math.abs(h.y-sy)<r&&miss<best){hit=h.place;best=miss;}
      }
    }
    if(!hit&&!ritual&&view!=='scenic'&&echoBasin.paperHit(worldPoint,echoPoint,stateTime,zoom))return {hit:null,echoPaper:true};
    if(!hit&&!ritual&&view!=='scenic'&&echoBasin.traceHit(worldPoint,echoPoint,stateTime,zoom))return {hit:null,echoTrace:true};
    if(!hit&&!ritual&&view!=='scenic'){const echoSide=echoBasin.hit(worldPoint,echoPoint,zoom,echoNear(),echoHint());if(echoSide)return {hit:null,echoSide}}
    if(view!=='scenic'&&Math.abs(worldPoint.x-ridgeFoot.x)<17&&worldPoint.y>ridgeFoot.y-45&&worldPoint.y<ridgeFoot.y+5)
      return {hit:null,ridgeObject:true};
    if(view!=='scenic'&&wayboard.hitPosted(worldPoint,zoom,event.pointerType==='touch'||(!event.pointerType&&globalThis.matchMedia?.('(pointer: coarse)')?.matches===true)))return {hit:null,wayboardObject:true};
    if(!hit&&view!=='scenic'){
      for(const n of npcs){const f=n===smith?smithPoint():project(n.pos.x,n.pos.y);
        if(wayboard.hidesMarker(n.id)||n.id==='shrine'&&shrineAway())continue;
        if(n===smith?forgeBodyHit(worldPoint,f,zoom):bodyHit(worldPoint,f,n.pose,zoom)){
          const d=Math.hypot(worldPoint.x-f.x,worldPoint.y-f.y+36);
          if(d<best){hit=landmarks.find(p=>p.id===n.id);best=d;smithHalo=n===smith;}
        }
      }
    }
    if(!hit||smithHalo){
      const touch=event.pointerType==='touch'||(!event.pointerType&&globalThis.matchMedia?.('(pointer: coarse)')?.matches===true);
      const list=forgeTargets(),point={x:sx,y:sy},proj={project,zoom,ox,oy};
      const forgeObject=smithHalo?forgeVesselCore(list,point,proj):forgeObjectHit(list,point,proj,{touch});
      if(forgeObject)return {hit:null,forgeObject,point:unproject(worldPoint.x,worldPoint.y)};
    }
    if(!hit){
      // A painted opaque object masks the ground behind it. A tap on actual
      // visible architecture selects its function; a decorative object tap
      // targets its feet/approach, never the hidden ground projected under a roof.
      const ids={forge:'forge',hall:away?'elder-desk':seedDeskVacant()?'seed-desk':'elder',home:'home',market:'market',shrine:'shrine',gate:'gate',board:'board','spirit-tree':'spirit-tree'};
      const front=[...objectList].sort((a,b)=>(b===workshop?b.p.y-63:b.p.y)-(a===workshop?a.p.y-63:a.p.y));
      for(const o of front){
        if(['steps','garden'].includes(o.art))continue;
        const img=o===workshop?forgeArt()[0]:scenery(o.art);if(!ready(img))continue;
        const w=o===workshop?250:o.width,h=w*img.naturalHeight/img.naturalWidth;
        const x=worldPoint.x-o.p.x-(o===workshop?9:0),y=worldPoint.y-o.p.y+(o===workshop?5:0);
        if(y>=-7||!opaqueAt(img,w,h,x,y))continue;
        if(view!=='scenic'&&ids[o.art])hit=landmarks.find(p=>p.id===ids[o.art]);
        if(!hit)return {hit:null,point:{x:o.x,y:o.y}};
        break;
      }
    }
    return {hit,point:unproject(worldPoint.x,worldPoint.y)};
  }
  function clearHover(){
    hoverPointer=null;hovered=null;hoverKey='';
    canvas.removeAttribute('data-world-hit');
  }
  function refreshHover(pointer,stationary=false){
    hoverChecked=stateTime;
    const aimed=view==='scenic'||blocked()?null:pointerAt(pointer);
    const key=aimed?.hit?.id??aimed?.forgeObject?.id??aimed?.echoSide??(aimed?.echoPaper?'echo-paper':aimed?.echoTrace?'echo-trace':aimed?.wayboardObject?'public-wayboard':aimed?.ridgeObject?'ridge-post':'');
    // Do not make a moving silhouette light up a stranger's place repeatedly
    // while the pointer is still. Invalidate a stale claim, wait for a move.
    if(!key||stationary&&key!==hoverKey){clearHover();return;}
    hoverPointer=pointer;hoverKey=key;hovered=aimed.hit??null;
    canvas.setAttribute('data-world-hit','');
  }
  canvas.addEventListener('pointermove',event=>{
    if(event.pointerType&&event.pointerType!=='mouse'||view==='scenic'){clearHover();return;}
    refreshHover({pointerType:'mouse',clientX:event.clientX,clientY:event.clientY});
  },events);
  canvas.addEventListener('pointerleave',clearHover,events);
  canvas.addEventListener('click',event=>{
    if(playerBlocked())return;
    if(groundTrip){groundResult={id:groundTrip.id,status:'stopped'};groundTrip=null;}
    endPublicApproach('interrupted');clearPublicArrival();
    const {hit,point,forgeObject,wayboardObject,ridgeObject,echoSide,echoTrace,echoPaper}=pointerAt(event);
    echoFollow=false;
    if(echoPaper){
      cancelMovement();
      if(distance(pos,echoPaperStand)<.95)echoBasin.unfold(stateTime);
      else {path=route(pos,echoPaperStand);echoFollow=path.length?'paper':false;}
      return;
    }
    if(echoTrace){
      cancelMovement();
      if(distance(pos,echoTracePoint)<.55)echoBasin.inspect(stateTime);
      else {path=route(pos,echoTraceStand);echoFollow=path.length?'trace':false;}
      return;
    }
    if(echoSide){
      cancelMovement();
      if(echoNear())echoBasin.touch(echoSide,stateTime);
      else path=route(pos,ECHO_STAND);
      return;
    }
    if(point&&bong&&view!=='scenic'&&artifactAvailable()){
      const p=project(point.x,point.y),dx=(p.x-counterPixel.x)*zoom,dy=(p.y-counterPixel.y+33)*zoom;
      // The tabletop extends left of Lâm's body. Protect his torso/marker
      // and the old Sạp hàng target, but recognise the surface before any
      // active duty; tapping it is a ground walk, not an NPC approach.
      const tabletop=(!hit||hit.id==='market')&&dx>-19&&dx<10&&Math.abs(dy)<12;
      if(tabletop){
        if(bong.inspect())return;
        if(artifactReachable()){bong.announceWaiting();return;}
        const steps=route(pos,tableStand);
        if(steps.length){cancelMovement();path=steps;tableWalk=true;}
        return;
      }
    }
    if(ridgeObject){
      if(!inspectRidge()){target=null;path=route(pos,{x:11.05,y:20.2});}
      return;
    }
    if(wayboardObject){
      if(!inspectWayboard())beginPublicApproach('public-wayboard',()=>wayboard.canLook(WAYBOARD.post));
      return;
    }
    if(forgeObject&&inspectForge(forgeObject.id))return;
    if(hit)travel(hit);
    else {
      target=null;tableWalk=false;
      const local=project(point.x-workshop.x,point.y-workshop.y);
      const apron=local.x>-103&&local.x<57&&local.y>-68&&local.y<-17&&!villageNavigation.walkable(point);
      const aisle=view!=='scenic'&&forgeClearance(apron?smith.pos:point,smith.pos);
      const resident=npcs.find(n=>n.id!=='forge'&&distance(point,n.pos)<.50);
      path=route(pos,aisle||(resident?meetingPoint(pos,resident):null)||point);
      if(view!=='scenic'&&path.length){
        const clear=forgeClearance(path.at(-1),smith.pos);
        if(clear)path=route(pos,clear);
      }
      if(!path.length){mode='idle';onMove(pos);}
    }
  },events);
  canvas.addEventListener('wheel',event=>{
    if(playerBlocked()||!canvas.matches(':focus')||!event.ctrlKey)return;
    event.preventDefault();changeZoom(Math.sign(-event.deltaY));
  },{...events,passive:false});
  window.addEventListener('keydown',event=>{
    if(playerBlocked()||event.defaultPrevented||event.isComposing||event.ctrlKey||event.metaKey||event.altKey||event.target?.closest?.('input,select,textarea,[contenteditable]'))return;
    const key=event.key.toLowerCase();
    if(allMovement.includes(key)||key==='shift'){
      if(key!=='shift'){tableWalk=false;echoFollow=false;event.preventDefault();endPublicApproach('interrupted');clearPublicArrival();target=null;path=[];}
      keys.add(key);
    }
    if(!ritual&&view!=='scenic'&&echoNear()&&!event.repeat&&(key==='1'||key==='2')&&!event.target?.closest?.('button,a')){event.preventDefault();echoBasin.touch(key==='1'?'water':'bank',stateTime);return;}
    if(key==='e'&&!event.repeat&&interactAtCurrentReach())event.preventDefault();
    if(key==='escape'){
      if(view==='scenic'){onLeaveScenic?.();return;}
      cancelMovement();if(mode!=='meditate')mode='idle';
    }
  },events);
  window.addEventListener('keyup',e=>{
    keys.delete(e.key.toLowerCase());
    if(!playerBlocked()&&!allMovement.some(key=>keys.has(key))&&!path.length){
      speedNow=0;previous=visiblePos=pos;onMove(pos);
    }
  },events);
  function suspendMotion(){
    if(document.hidden){cancelSeedDuty(merchant);bong?.close({abort:true,restore:false});}
    forgeFrame(null);last=null;carry=0;clearHover();cancelMovement();onMove(pos);
  }
  window.addEventListener('blur',suspendMotion,events);
  document.addEventListener('visibilitychange',suspendMotion,events);
  window.addEventListener('pagehide',()=>onMove(pos),events);
  function changeZoom(delta){desiredZoom=Math.min(Math.max(2.15,minimumZoom()),Math.max(minimumZoom(),Math.max(desiredZoom,minimumZoom())+delta*.17));}
  function inspectWayboard(){
    if(blocked()||view==='scenic'||!wayboard.canLook(pos))return false;
    onWayboardLook?.();return Boolean(onWayboardLook);
  }
  function inspectRidge(){
    if(!ridgeReach())return false;
    const asked=Boolean(ridgeLight==='night'&&ridgeWeather!=='rain'&&movingCss()&&keeper?.station==='ridge'&&
      keeper.ridgeFacesVisitor&&keeper.wait>0&&distance(keeper.pos,pos)<1.65&&keeper.pose==='idle');
    onRidgeLook?.(ridgeLight,asked);return Boolean(onRidgeLook);
  }
  function beginPublicApproach(id,stillHere=()=>true){
    if(playerBlocked()||!publicDestination(id))return false;
    disarm();cancelMovement();
    publicApproach={id,stillHere,tries:0,failed:[],checkAt:0,expire:stateTime+14};
    planPublic();
    return Boolean(publicApproach||publicArrival);
  }
  raf=requestAnimationFrame(frame);
  return {
    inspectRidge,
    inspectWayboard,
    changeZoom,
    setView:next=>{
      if(!Object.hasOwn(viewZoom,next))return;
      view=next;clearHover();desiredZoom=viewZoom[next];
    },
    travel:id=>{
      const place=landmarks.find(p=>p.id===id);
      if(!place)return;
      travel(place);
      if(getStall&&target===place&&path.length&&(id==='elder'||id==='market'))
        retryStall={place,snapshot:getStall(),until:performance.now()+3500};
    },
    // Walk without setting the auto-interact target. The visitor may stop at
    // any time and must still choose whether to talk or enter the gate.
    approach:beginPublicApproach,publicBong,
    stallGroundWalk:requestStallGround,
    seedDeskVacant,
    stallWitness:()=>stall?{...stall.debug(),...(receiptResearch?{nativeReceiptResearch:true,receiptElsewhere:(persistent||allTerminalMode)&&!mountCanRun(),
      receiptLegacyLocked:allTerminalMode&&!!(outdoorBegin||outdoorRestored),
      receiptDepartureMode:departureMode,departureStatus,departureCanLift:canArmLift(),joinedTag:!!stall.tagDiagnostic().tag,atLam:npcs.includes(merchant)&&!wayboard.owns(merchant)&&distance(pos,merchant.pos)<1.2&&merchant.pose!=='walk',atAn:!away&&npcs.some(n=>n.id==='elder'&&!wayboard.owns(n)&&distance(pos,n.pos)<1.2&&n.pose!=='walk'),receipt:receipt.view()}: {})}:null,
    armReceiptDeparture:rev=>armLift(rev),
    stallBeginPhysical:()=>{if(groundProbe&&stall&&canPrepareStall())stall.beginPhysical(pos);},
    interact:interactAtCurrentReach,
    inspectForgeObject:id=>inspectForge(id),
    canInspectForgeObject:id=>forgeTargets().some(t=>!id||t.id===id),
    zoomSetting:()=>desiredZoom,
    setPose:pose=>{talkTime=0;mode=pose;cancelMovement();},
    endRitual:()=>{ritual=null;},
    reward:level=>{flash=level?0:.65;levelFlash=level?1.25:0;},
    lightLamp:(slot,{attention=true}={})=>{
      if(!slots[slot])return;
      flare={slot,t:movingCss()?1.8:.6};
      if(attention&&movingCss())look={x:slots[slot].x,y:slots[slot].y,t:1.7};
    },
    tourLamps:(list,onEnd)=>{
      const stops=list.filter(i=>slots[i]).map(i=>({...slots[i],slot:i}));
      if(!stops.length){onEnd?.();return;}
      if(!movingCss()){onEnd?.();return;}
      tour={list:stops,index:0,t:0,hold:Math.max(1.6,Math.min(3.2,16/stops.length)),end:onEnd};
      flare={slot:stops[0].slot,t:1.4};
    },
    endTour:()=>{const end=tour?.end;tour=null;end?.();},
    say:(id,text,seconds=4.2)=>{
      // The amber lamp's optional old bark belongs at the shrine, never at
      // the green-light scene. The lamp flare and reward itself are unchanged.
      if(id==='shrine'&&shrineAway())return;
      bubble={id,text,t:seconds,life:seconds};
    },
    dismissReward:()=>{flash=0;levelFlash=0;},
    destroy:()=>{mountDisposed=true;releaseMount?.();bong?.dispose();wayboard.detach();forgeFrame(null);observer.disconnect();ctl.abort();cancelAnimationFrame(raf);onMove(pos);}
  };
}
export function readPosition(storage,identity) {
  try {const saved=JSON.parse(storage.getItem('thien-menh.s3-prospect-v1.position.'+identity));
    if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y)&&tileAt(saved.x,saved.y)==='ground')return workshopArrival(saved,places.find(p=>p.id==='forge'));
    return recoverPosition(saved);}
  catch {return {...SPAWN};}
}

