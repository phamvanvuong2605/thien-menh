import {drawLantern,lampSlots} from './lamps.js';
import {drawRealmAura,drawRiteAir,drawRiteFloor,riteFade,ritualDuration,ritualSpot,riteTitle} from './realm-effects.js';
import {SIZE,SPAWN,SX,SY,places,project,props,unproject} from './layout.js';
import {between,distance,keyboardVector,move,movementFrame,panCamera,recoverPosition,route,villageStep,walkingSpeed} from './movement.js';
import {drawBridge,drawTerrain,mapTerrain,terrain,terrainArt} from './terrain.js';
import {drawActor,loadActors} from './actors.js';
import {imageStatus,ready,retryPictures,scenery} from './artwork.js';
import {canopyLight,castShadow,fixtureLight,groundLight,localLightAt,pool,propImage,shadow} from './lighting.js';
import {drawAir,fireflies,wildlife} from './air.js';
import {phases,skies} from './climate.js';
import {drawWater} from './water.js';
import {newResident,updateResident} from './routines.js';
import {drawKiepThu,drawPreviewWatermark,horizonArt,horizonReframe} from './kiep-thu.js';
import {createSonHaClock} from './sonha-clock.js';
import {setSonhaPhase,hazardAt,hazardBlocked,drawSonhaHazard,sonhaHazardPaint} from './sonha-world.js';
import {drawSonhaBirds} from './sonha-atmosphere.js';
import {setSonHaAudio} from '../audio.js';
import {strongAt,strongArt,strongRockAt,drawStrongGround,strongPaint} from './hao-strong.js';
import {haoSway,haoPropFlatten,drawHaoGround,drawHaoWater,drawHaoFront,drawHaoAir} from './hao-world.js';
import {haoStrengthAt,setHaoPhase,readHaoProfile,HAO_FOOTING,HAO_GUARD,pressureAt,rawPressureAt,shelterAt,pressureBlocked,pressureAllows,pressureSpeed,pressureDrift,setHaoRock,physicalBlocked,haoRockAt} from './hao-pressure.js';

// Comparison entry is a one-shot lab starting position per document. Native
// app remounts the village after settings or task changes; never re-teleport.
let haoComparisonStarted=false;
const interactionRadius=1.2;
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
    return;
  }
  ctx.font='600 13px system-ui,sans-serif';
  const w=ctx.measureText(place.name).width+26;
  ctx.beginPath();ctx.roundRect(p.x-w/2,p.y-14,w,26,6);
  ctx.fillStyle=active?'#e5c582':'#122728ef';ctx.fill();
  ctx.strokeStyle=active?'#fff2c0':'#d3b17eaf';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle=active?'#1c2924':'#fff0cd';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(place.name,p.x,p.y);
}
function drawProp(ctx,o,time,active,phase,weather,sonha) {
  const img=scenery(o.art);
  if(!ready(img))return;
  const h=o.width*img.naturalHeight/img.naturalWidth;
  ctx.save();ctx.globalAlpha=o.opacity;
  if(o.art==='pine'||o.art==='bamboo'||o.art==='spirit-tree'){
    const sway=active?(Math.sin(time*1.08+o.x)+.32*Math.sin(time*2.27+o.y))*skies[weather].wind:0;
    ctx.transform(1,0,active?sway*(o.art==='bamboo'?.021:.010)+haoSway(sonha,o,time):0,haoPropFlatten(sonha,o),0,0);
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
export function createVillage(canvas,{location,style,outfit,onMove,onInteract,onNearby,blocked,minimap,onLeaveScenic,realm=false,ritual,onRitual,view:initialView,zoom:initialZoom,guest,lampCount=()=>0}) {
  const slots=lampSlots();
  let flare={slot:-1,t:0},look=null,tour=null,bubble=null;
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx) throw Error('Trình duyệt chưa hỗ trợ Canvas 2D.');
  const ctl=new AbortController();
  const events={signal:ctl.signal};
  const haoParams=new URLSearchParams(window.location.search);
  const haoProfile=readHaoProfile(window.location.search);
  const comparisonStart=haoParams.get('hao-start')==='bridge'&&!haoComparisonStarted;
  if(comparisonStart)haoComparisonStarted=true;
  let pos=recoverPosition(comparisonStart?{x:6.0,y:14.45}:location), facing={x:1,y:1}, phase=0, mode='idle', flash=0;
  let camera=project(pos.x,pos.y), zoom=1.30, desiredZoom=1.30, width=1,height=1,pixelRatio=1;
  let hovered=null, view=initialView??'normal';
  let last=null,carry=0, speedNow=0,previous=pos,visiblePos=pos, raf, target=null, path=[], nearby=null, lastSave=0, lastMini=-1, lastPaint=0, retried=false;
  let stateTime=0,talkTime=0,gait=0,levelFlash=0;
  const sampleSonha=createSonHaClock();
  let sonha=sampleSonha(),blockedBefore=false,contactNotice=0,lastHazardPos=null;
  let haoContact='',haoNotice=0,haoInspect=0,haoReached=false,haoAttempted=false,haoDrifted=0,rockBefore=null,haoRecoil=0,haoBrace=0,haoTargetBlocked=false;
  const sonhaDebug=haoParams.has('hao-debug')||sonha.test;
  setSonhaPhase(sonha);setHaoPhase(sonha);setHaoRock(strongRockAt(sonha));

  const world=canvas.closest('[data-world]');
  const minimumZoom=()=>Math.max(view==='scenic'?.54:horizonReframe?.66:.95,width/2530,height/1510);
  const viewZoom=horizonReframe?{normal:.78,close:2.08,scenic:.68}:{normal:1.30,close:2.08,scenic:.62};
  desiredZoom=initialZoom??viewZoom[view];zoom=desiredZoom;
  const keys=new Set();
  const landmarks=guest?[...places,guest]:places;
  const npcs=landmarks.filter(p=>p.npc).map(newResident);
  const objectList=props.map(o=>{
    const foot=project(o.x,o.y);
    return {...o,p:{x:foot.x+(o.offsetX??0),y:foot.y},opacity:1};
  });
  const villageArt=()=>[...new Set([...terrainArt(),...horizonArt(),...strongArt(),...props.map(o=>scenery(o.art)),...loadActors(style,outfit)])];
  let artList=villageArt(),artChecked=false,artStarted;
  let haoDemoReady=false;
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
    if(firstResize)camera=panCamera(camera,project(pos.x,pos.y),width,height,zoom,6,horizonReframe?-435:-175);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);resize();
  window.addEventListener('resize',resize,events);
  window.visualViewport?.addEventListener('resize',resize,events);
  const actual=place=>npcs.find(n=>n.id===place.id)?.pos||place;
  function cancelMovement(){
    keys.clear();target=null;path=[];haoTargetBlocked=false;speedNow=0;previous=visiblePos=pos;
  }
  function interact(place) {
    if(!place||blocked())return false;
    const spot=actual(place);
    if(distance(spot,pos)>=interactionRadius)return false;
    const look=project(spot.x-pos.x,spot.y-pos.y);
    facing={x:Math.abs(look.x)>.5?Math.sign(look.x):facing.x,y:Math.sign(look.y)};
    mode='talk';phase=0;talkTime=.72;cancelMovement();
    onInteract(place);
    return true;
  }
  function travel(place) {
    if(blocked()||interact(place))return;
    haoTargetBlocked=pressureBlocked(actual(place),haoProfile);target=place;retried=false;path=route(pos,actual(place),haoProfile);
  }
  function advance(dt) {
    // Real body movement against a directional world force; no health/save/stat penalty.
    const recoil=haoRecoil>0?1.15:0;haoRecoil=Math.max(0,haoRecoil-dt);haoBrace=Math.max(0,haoBrace-dt);
    const drift=Math.max(recoil,pressureDrift(pos,haoProfile));
    if(drift>0){
      const before=pos;pos=move(pos,drift*dt,0,haoProfile);
      haoDrifted+=distance(before,pos);
      if(stateTime-lastSave>.55){onMove(pos);lastSave=stateTime;}
    }
    if(distance(pos,HAO_FOOTING)<.42)haoReached=true;
    const v=keyboardVector(keys);
    if(v.x||v.y){target=null;path=[];haoTargetBlocked=false;}
    if(target&&interact(target))return;
    while(path.length&&distance(pos,path[0])<.00001){path.shift();if(!path.length&&haoTargetBlocked){haoNotice=2.5;haoContact='Luồng lực đang ghìm bước.';haoBrace=.45;haoTargetBlocked=false;}}
    if(!path.length&&target){
      if(!retried&&target.npc){path=route(pos,actual(target),haoProfile);retried=true;}
      else target=null;
    }
    let dx=v.x,dy=v.y;
    const running=keys.has('shift');
    const requested=(running?4.5:3.15)*pressureSpeed(pos,haoProfile);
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
    if(haoRecoil>0&&dx<0&&pressureAt(pos,sonha)>.30){mode='idle';speedNow=0;return;}
    const length=Math.min(speedNow*dt,remaining);
    const ahead={x:pos.x+dx*.20,y:pos.y+dy*.20};
    if(!pressureAllows(pos,ahead,haoProfile)){haoContact='Luồng lực đang ghìm bước.';haoNotice=2.5;haoAttempted=true;haoBrace=.45;}
    const intended={x:pos.x+dx*length,y:pos.y+dy*length};
    const next=move(pos,dx*length,dy*length,haoProfile);
    if(haoProfile.id==='so'&&dx<0&&!pressureAllows(pos,intended,haoProfile)&&haoRecoil<=0){haoRecoil=.35;haoBrace=.45;}
    const traveled=distance(next,pos);
    if(traveled<.00001){
      if(hazardBlocked(ahead))contactNotice=2.5;
      if(physicalBlocked(ahead)){haoContact='Đá chắn lối.';haoNotice=2.5;}
      if(!pressureAllows(pos,ahead,haoProfile)){haoContact='Luồng lực đang ghìm bước.';haoNotice=2.5;haoAttempted=true;haoBrace=.45;if(haoProfile.id==='so'&&dx<0&&haoRecoil<=0)haoRecoil=.35;}
      speedNow=0;
      if(path.length){path=[];target=null;}
      mode='idle';
      return;
    }
    const delta=project(next.x-pos.x,next.y-pos.y);
    facing={x:Math.abs(delta.x)>.08?Math.sign(delta.x):facing.x,
      y:Math.abs(delta.y)>.08?Math.sign(delta.y):facing.y};
    mode=running?'run':'walk';
    gait=(gait+traveled*Math.PI*2/(running?1.62:1.20))%(Math.PI*2);
    pos=next;
    if(stateTime-lastSave>.55){onMove(pos);lastSave=stateTime;}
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
    drawTerrain(ctx,!ritual&&horizonReframe?()=>drawKiepThu(ctx,{width,height,pixelRatio,camera,zoom,view,light,weather,moving:movingCss(),sonha}):undefined);
    groundLight(ctx,light,weather,active?time:0);
    drawHaoGround(ctx,sonha,{light,moving:movingCss()});
    drawWater(ctx,time,light,weather,movingCss(),lightFx);
    drawHaoWater(ctx,sonha,{light,moving:movingCss()});
    if(active&&!drawSonhaBirds(ctx,sonha,{light,weather,moving:movingCss()}))wildlife(ctx,light,weather,time);
    drawBridge(ctx,light);
    drawHaoFront(ctx,sonha,{light,moving:movingCss()});
    drawStrongGround(ctx,sonha,{light,time});
    drawSonhaHazard(ctx,light,time);
    for(const o of objectList) {
      if(o.p.x*zoom+dx<-320||o.p.x*zoom+dx>width+320||o.p.y*zoom+dy<-100||o.p.y*zoom+dy>height+260) continue;
      const img=scenery(o.art);
      if(ready(img)&&!['steps','garden'].includes(o.art)){
        ctx.save();ctx.translate(o.p.x,o.p.y);
        const h=o.width*img.naturalHeight/img.naturalWidth;
        dampGround(ctx,img,o,h,light,skies[weather].rain);
        if(o.r&&o.width>150)pool(ctx,0,3,o.width*.37,o.width*.09,'#393728',.24);
        if(o.art==='spirit-tree')pool(ctx,0,-7,86,21,'#b7dcad',light==='night'?.22:.10);
        shadow(ctx,o.width*.43,Math.min(21,o.width*.10),.53);
        castShadow(ctx,img,o.width,light,weather);
        fixtureLight(ctx,o.art,o.width,h,light,time,true);
        if(detailed()&&o.art==='pine')canopyLight(ctx,0,0,o.width,light,weather,time+o.y);
        ctx.restore();
      }
    }
    const spot=ritual?ritualSpot:visiblePos;
    const feet=project(spot.x,spot.y);
    const riteTime=movingCss()?ritual?.elapsed:4.30;
    if(ritual){
      ctx.save();ctx.translate(feet.x,feet.y);
      drawRiteFloor(ctx,riteTime,detailed(),movingCss());
      ctx.restore();
    }
    const actorLight=p=>localLightAt(p,objectList,light);
    const spill=hazardAt(),spillFoot=project(spill.x,spill.y);
    const nearSpill=spill.trace&&distance(pos,spill)<3.6;
    const guardState=strongAt(sonha),guardFoot=project(guardState.pos.x,guardState.pos.y),rockFoot=project(guardState.stone.x,guardState.stone.y);
    const nearGuard=distance(pos,guardState.pos)<3.6;

    if(path.length) {
      const goal=path.at(-1),p=project(goal.x,goal.y);
      ctx.strokeStyle='#fae0a7b0';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(p.x,p.y,12,6,0,0,Math.PI*2);ctx.stroke();
    }
    const paintList=[
      ...objectList.map(o=>({p:o.p,draw:()=>{
        const img=scenery(o.art);
        const h=ready(img)?o.width*img.naturalHeight/img.naturalWidth:0;
        const dz=o.p.y-feet.y;
        const occludes=dz>0&&dz<h*.85&&Math.abs(o.p.x-feet.x)<o.width*(o.art==='spirit-tree'?.35:.42);
        // Same isometric occlusion convention as the avatar. Near the spill,
        // fade only a foreground prop whose footprint hides the physical stone.
        const spillDz=o.p.y-spillFoot.y;
        const spillOccludes=nearSpill&&spillDz>0&&spillDz<h*.85&&Math.abs(o.p.x-spillFoot.x)<o.width*.54;
        const covers=(foot)=>{const dz=o.p.y-foot.y;return dz>0&&dz<h*.85&&Math.abs(o.p.x-foot.x)<o.width*.48;};
        const guardOccludes=nearGuard&&(covers(guardFoot)||covers(rockFoot));
        const alpha=occludes?.38:guardOccludes?.43:spillOccludes?.45:1;
        o.opacity=movingCss()?alpha+(o.opacity-alpha)*Math.exp(-dt*14):alpha;
        drawProp(ctx,o,time,active,light,weather,sonha);
      }})),
      ...slots.slice(0,Math.min(slots.length,lampCount()+1)).map((slot,i)=>{
        const p=project(slot.x,slot.y);
        const lit=i<lampCount();
        return {p,draw:()=>drawLantern(ctx,{lit,energy:i*.37,phase:light,time:movingCss()?stateTime:0,
          flare:i===flare.slot?Math.min(1,flare.t/1.2):0,scale:1.08})};
      }),
      ...sonhaHazardPaint(ctx,light,time),
      ...strongPaint(ctx,sonha,{light,weather,time,actorLight}),
      ...npcs.map(n=>{
        const p=project(n.pos.x,n.pos.y);
        return {p,draw:()=>drawActor(ctx,n.style,n.direction,time?n.phase:0,n.pose,
          {phase:light,weather,localLight:actorLight(p)})};
      }),
      {p:feet,draw:()=>{
        if(flash>0){
          ctx.strokeStyle='rgba(243,222,153,'+Math.min(.9,flash)+')';ctx.lineWidth=3;
          ctx.beginPath();ctx.ellipse(0,0,30+(1-flash)*18,12+(1-flash)*7,0,0,Math.PI*2);ctx.stroke();
          ctx.shadowColor='#f0cc73';ctx.shadowBlur=18*flash;
        }
        if(levelFlash>0)drawLevelCircle(ctx,levelFlash);
        // Weight is visible on the same planted feet: lean into force; recoil
        // gives back, with contact dust at the sole rather than screen shakes.
        const load=pressureAt(pos,sonha),brace=Math.min(1,load/haoProfile.tolerance);
        if(!ritual&&load>.13){
          ctx.save();ctx.globalAlpha=.13+.29*brace;
          ctx.strokeStyle=light==='night'?'#b8ccb1':'#b9b09a';ctx.lineWidth=1.6;
          for(let i=0;i<4;i++){
            const f=((time*1.9+i*.23)%1),x=6+f*(15+18*brace),y=-3+i*3;
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+9*brace,y+1);ctx.stroke();
          }
          ctx.restore();
        }
        ctx.save();
        if(!ritual){const lean=haoRecoil>0?-.13*brace:Math.max(haoBrace>0?.12:0,brace*(mode==='walk'||mode==='run'?.105:.037));
          // Canvas y is negative above the sole; positive shear leans west.
          ctx.transform(1,0,lean,1-.035*brace,0,0);}
        drawActor(ctx,style,ritual?{x:1,y:1}:facing,mode==='walk'||mode==='run'?gait:time?phase:0,ritual?'meditate':mode,
          {phase:light,weather,outfit,inspection:!!ritual||view==='close',localLight:Math.max(actorLight(feet),ritual?riteFade(riteTime)*.31:0)});
        ctx.restore();
        if(ritual||realm)drawRealmAura(ctx,riteTime,detailed(),Boolean(ritual));
        if(ritual)drawRiteAir(ctx,riteTime,detailed(),movingCss());
        ctx.shadowBlur=0;
      }}
    ].sort((a,b)=>a.p.y-b.p.y);
    for(const o of paintList){
      if(o.p.x*zoom+dx<-300||o.p.x*zoom+dx>width+300||o.p.y*zoom+dy<-80||o.p.y*zoom+dy>height+345) continue;
      ctx.save();ctx.translate(o.p.x,o.p.y);o.draw();ctx.restore();
    }
    if(active)fireflies(ctx,light,weather,time);
    drawHaoAir(ctx,sonha,{light,moving:movingCss()});
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    drawAir(ctx,width,height,light,weather,time,{reduced:!movingCss(),light:lightFx});
    if(!ritual&&view!=='scenic')for(const place of landmarks){
      const {x,y}=markerPoint(actual(place),place);
      marker(ctx,place,{x:x*zoom+dx,y:y*zoom+dy},place===nearby||place===hovered);
    }
    if(bubble){
      const speaker=npcs.find(n=>n.id===bubble.id);
      if(speaker){
        const p=project(speaker.pos.x,speaker.pos.y);
        const x=p.x*zoom+dx,y=p.y*zoom+dy-118*Math.min(zoom,1.6)/1.3;
        ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,bubble.t/.5,(bubble.life-bubble.t)/.35+.05));
        ctx.font='500 15px system-ui,"Segoe UI",sans-serif';
        const w=ctx.measureText(bubble.text).width+26,h=32;
        ctx.fillStyle='rgba(18,28,27,.86)';ctx.strokeStyle='rgba(232,205,143,.55)';ctx.lineWidth=1;
        ctx.beginPath();ctx.roundRect(x-w/2,y-h,w,h,8);ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x,y+7);ctx.lineTo(x+6,y);ctx.closePath();ctx.fill();
        ctx.fillStyle='#f3e6c4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(bubble.text,x,y-h/2+1);
        ctx.restore();
      }
      bubble.t-=dt;if(bubble.t<=0)bubble=null;
    }
    if(flare.t>0)flare.t=Math.max(0,flare.t-dt);
    flash=Math.max(0,flash-dt);
    levelFlash=Math.max(0,levelFlash-dt);
    drawPreviewWatermark(ctx,width,height);
    {
      const caption='HẠO KIẾP · HỒ SƠ MÔ PHỎNG: '+haoProfile.name+(sonha.test?' · '+Math.floor(sonha.t)+'s':sonha.demo?((haoDemoReady||sonha.t>0)?'':' · Đang nạp cảnh thử'):' · Chu kỳ UTC');
      ctx.save();ctx.font='500 12px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      const tw=ctx.measureText(caption).width+20;
      const x=width/2,y=Math.max(114,height*.145);
      ctx.fillStyle='#122821dd';ctx.fillRect(x-tw/2,y-11,tw,22);
      ctx.fillStyle='#ded8ba';ctx.fillText(caption,x,y);ctx.restore();
    }
    if(contactNotice>0){
      const caption='Đường sạt đá — vòng qua bãi cỏ.';
      ctx.save();ctx.globalAlpha=Math.min(1,contactNotice/.5);ctx.font='500 14px system-ui,sans-serif';
      const tw=ctx.measureText(caption).width+30,x=width/2,y=height*.75;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#122821ee';
      ctx.beginPath();ctx.roundRect(x-tw/2,y-16,tw,32,6);ctx.fill();
      ctx.fillStyle='#f1e4c4';ctx.fillText(caption,x,y);ctx.restore();
      contactNotice=Math.max(0,contactNotice-dt);
    }
    if(haoNotice>0||haoInspect>0){
      const exposed=sonha.t>=40||(!sonha.demo&&!sonha.test&&sonha.cycle>0);
      const caption=haoInspect>0?(exposed?'Vân đá Tây — nước đã cuốn lớp đất phủ ngoài.':'Bờ Tây — đất bám kín mặt vân đá.'):haoContact;
      ctx.save();ctx.globalAlpha=Math.min(1,Math.max(haoNotice,haoInspect)/.4);
      ctx.font='500 14px system-ui,sans-serif';const tw=ctx.measureText(caption).width+30,x=width/2,y=height*.84;
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#122821e8';
      ctx.beginPath();ctx.roundRect(x-tw/2,y-16,tw,32,6);ctx.fill();
      ctx.fillStyle='#f1e4c4';ctx.fillText(caption,x,y);ctx.restore();
      haoNotice=Math.max(0,haoNotice-dt);haoInspect=Math.max(0,haoInspect-dt);
    }else if(distance(pos,HAO_FOOTING)<.42){
      ctx.save();ctx.font='500 13px system-ui,sans-serif';ctx.textAlign='center';
      ctx.fillStyle='#f2e8c7';ctx.strokeStyle='#122821';ctx.lineWidth=3;const label=sonha.t>=40||(!sonha.demo&&!sonha.test&&sonha.cycle>0)?'E · Xem vân đá':'E · Quan sát bờ Tây';ctx.strokeText(label,width/2,height*.84);ctx.fillText(label,width/2,height*.84);ctx.restore();
    }
    if(sonhaDebug)window.__sonHa={event:{...sonha},hazard:hazardAt(),pos:{...pos},npcs:npcs.map(n=>({id:n.id,pos:{...n.pos},pose:n.pose,shift:n.shift,reaction:n.sonha?.key??null})),camera:{...camera,zoom,width,height},target:target?.id??null,path:path.map(p=>({...p})),view,notice:contactNotice,strong:strongAt(sonha),hao:{profile:haoProfile.id,pressure:pressureAt(pos,sonha),rawPressure:rawPressureAt(pos,sonha),shelter:shelterAt(pos,sonha),force:haoStrengthAt(sonha.t),blocked:pressureBlocked(pos,haoProfile),footing:HAO_FOOTING,guard:HAO_GUARD,drift:haoDrifted,recoil:haoRecoil,brace:haoBrace,contact:haoContact,attempted:haoAttempted,reached:haoReached,inspect:haoInspect,rock:haoRockAt()}};

    if(stateTime-lastMini>.11){paintMinimap(minimap,pos,landmarks);lastMini=stateTime;}
  }
  function frame(ms) {
    const gap=last===null?0:(ms-last)/1000;
    const timing=movementFrame(last,ms,carry);
    const {dt}=timing;
    carry=timing.carry;
    last=ms;
    // Keep a user path across a single slow render frame; blur/visibility
    // still cancels immediately, and a true long suspension never replays input.
    if(timing.reset&&(gap<0||gap>1.2))cancelMovement();
    if(!document.hidden){
      if(!artChecked&&artList.length){
        artStarted??=ms;
        const states=artList.map(imageStatus);
        if(states.every(s=>s==='ready')){artChecked=true;if(artAlert)artAlert.hidden=true;}
        else if(states.includes('failed')||ms-artStarted>=15000){if(artAlert)artAlert.hidden=false;}
      }
      stateTime+=dt;
      haoDemoReady=artChecked||(Number.isFinite(artStarted)&&ms-artStarted>=12000);
      sonha=sampleSonha(haoDemoReady);
      setSonhaPhase(sonha);setHaoPhase(sonha);setHaoRock(strongRockAt(sonha));
      setSonHaAudio(sonha);
      const hazard=hazardAt(),closes=hazard.active;
      const shifted=closes&&lastHazardPos&&distance(hazard,lastHazardPos)>.18;
      const rock=haoRockAt(),rockShifted=!!rock!==!!rockBefore||(rock&&rockBefore&&distance(rock,rockBefore)>.12);
      if(closes!==blockedBefore||shifted||rockShifted||!lastHazardPos){
        if(path.length)path=route(pos,target?actual(target):path.at(-1),haoProfile);
        lastHazardPos={x:hazard.x,y:hazard.y};rockBefore=rock?{...rock}:null;
      }
      blockedBefore=closes;
      const light=Object.hasOwn(phases,world.dataset.light)?world.dataset.light:'day';
      const weather=Object.hasOwn(skies,world.dataset.weather)?world.dataset.weather:'clear';
      if(talkTime>0){
        talkTime=Math.max(0,talkTime-dt);phase+=dt*3;
        if(!talkTime&&mode==='talk')mode='idle';
      }
      for(let i=0;i<timing.steps;i++){
        previous=pos;
        if(!blocked()&&!talkTime)advance(villageStep);
        if(ctl.signal.aborted)return;
      }
      visiblePos=between(previous,pos,carry/villageStep);
      if(blocked()&&(mode==='walk'||mode==='run'))mode='idle';
      if(!blocked()&&(movingCss()||(sonha.t>=12&&sonha.t<108)))for(const npc of npcs){
        if(target?.id!==npc.id)updateResident(npc,dt,light,weather);
      }
      const closest=landmarks.filter(p=>distance(pos,actual(p))<interactionRadius)
        .sort((a,b)=>distance(pos,actual(a))-distance(pos,actual(b)))[0]||null;
      if(nearby!==closest){nearby=closest;onNearby(nearby);}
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
        {x:scenic?focus.x-drift:focus.x,y:horizonReframe&&!close?(scenic?focus.y*.52+90:focus.y-height*(width<=1450?.31:.28)/zoom):scenic?focus.y*.55+202:focus.y-(close?46:25)};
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
      camera=panCamera(camera,aim,width,height,zoom,movingCss()?dt:2,horizonReframe&&!ritual&&!close?-435:-175);
      if (detailed()||stateTime-lastPaint>=1/35||stateTime===0) {
        paint(Math.min(stateTime-lastPaint,.15),light,weather);
        lastPaint=stateTime;
      }
    }
    raf=requestAnimationFrame(frame);
  }
  function pointerAt(event){
    const r=canvas.getBoundingClientRect();
    const sx=event.clientX-r.left,sy=event.clientY-r.top;
    const ox=width/2-camera.x*zoom,oy=height*.52-camera.y*zoom;
    let hit=null, best=Infinity;
    if(view!=='scenic')for(const place of landmarks){
      const p=markerPoint(actual(place),place);
      const radius=place===nearby||place===hovered?Math.max(24,place.name.length*4.1):22;
      const x=p.x*zoom+ox-sx,y=p.y*zoom+oy-sy;
      const miss=Math.hypot(x,y);
      if(Math.abs(x)<radius&&Math.abs(y)<22&&miss<best){best=miss;hit=place;}
    }
    return {hit,point:unproject((sx-ox)/zoom,(sy-oy)/zoom)};
  }
  canvas.addEventListener('pointermove',event=>{
    hovered=blocked()?null:pointerAt(event).hit;
  },events);
  canvas.addEventListener('pointerleave',()=>{hovered=null;},events);
  canvas.addEventListener('click',event=>{
    if(blocked())return;
    const {hit,point}=pointerAt(event);
    if(hit)travel(hit);
    else {
      if(hazardBlocked(point))contactNotice=2.5;
      if(physicalBlocked(point)){haoContact='Đá chắn lối.';haoNotice=2.5;}
      haoTargetBlocked=pressureBlocked(point,haoProfile);
      if(haoTargetBlocked){haoContact='Luồng lực đang ghìm bước.';haoNotice=2.5;haoAttempted=true;}
      target=null;path=route(pos,point,haoProfile);
      if(!path.length){mode='idle';onMove(pos);}
    }
  },events);
  canvas.addEventListener('wheel',event=>{
    if(!canvas.matches(':focus')||!event.ctrlKey)return;
    event.preventDefault();changeZoom(Math.sign(-event.deltaY));
  },{...events,passive:false});
  window.addEventListener('keydown',event=>{
    if(blocked()||event.defaultPrevented||event.isComposing||event.ctrlKey||event.metaKey||event.altKey||event.target?.closest?.('input,select,textarea,[contenteditable]'))return;
    const key=event.key.toLowerCase();
    if(allMovement.includes(key)||key==='shift'){
      if(key!=='shift'){event.preventDefault();target=null;path=[];haoTargetBlocked=false;}
      keys.add(key);
    }
    if(key==='e'&&!event.repeat){
      if(distance(pos,HAO_FOOTING)<.42){haoInspect=4.5;haoReached=true;event.preventDefault();}
      else if(interact(nearby))event.preventDefault();
    }
    if(key==='escape'){
      if(view==='scenic'){onLeaveScenic?.();return;}
      cancelMovement();if(mode!=='meditate')mode='idle';
    }
  },events);
  window.addEventListener('keyup',e=>{
    keys.delete(e.key.toLowerCase());
    if(!allMovement.some(key=>keys.has(key))&&!path.length){
      speedNow=0;previous=visiblePos=pos;onMove(pos);
    }
  },events);
  function suspendMotion(){
    last=null;carry=0;cancelMovement();onMove(pos);
  }
  window.addEventListener('blur',suspendMotion,events);
  document.addEventListener('visibilitychange',suspendMotion,events);
  window.addEventListener('pagehide',()=>onMove(pos),events);
  function changeZoom(delta){desiredZoom=Math.min(Math.max(2.15,minimumZoom()),Math.max(minimumZoom(),Math.max(desiredZoom,minimumZoom())+delta*.17));}
  raf=requestAnimationFrame(frame);
  return {
    changeZoom,
    setView:next=>{
      if(!Object.hasOwn(viewZoom,next))return;
      view=next;hovered=null;desiredZoom=viewZoom[next];
    },
    travel:id=>{const place=landmarks.find(p=>p.id===id);if(place)travel(place);},
    interact:()=>interact(nearby),
    zoomSetting:()=>desiredZoom,
    setPose:pose=>{talkTime=0;mode=pose;cancelMovement();},
    endRitual:()=>{ritual=null;},
    reward:level=>{flash=level?0:.65;levelFlash=level?1.25:0;},
    lightLamp:slot=>{
      if(!slots[slot])return;
      flare={slot,t:movingCss()?1.8:.6};
      if(movingCss())look={x:slots[slot].x,y:slots[slot].y,t:1.7};
    },
    tourLamps:(list,onEnd)=>{
      const stops=list.filter(i=>slots[i]).map(i=>({...slots[i],slot:i}));
      if(!stops.length){onEnd?.();return;}
      if(!movingCss()){onEnd?.();return;}
      tour={list:stops,index:0,t:0,hold:Math.max(1.6,Math.min(3.2,16/stops.length)),end:onEnd};
      flare={slot:stops[0].slot,t:1.4};
    },
    endTour:()=>{const end=tour?.end;tour=null;end?.();},
    say:(id,text,seconds=4.2)=>{bubble={id,text,t:seconds,life:seconds};},
    dismissReward:()=>{flash=0;levelFlash=0;},
    destroy:()=>{observer.disconnect();ctl.abort();cancelAnimationFrame(raf);setSonHaAudio(null);setSonhaPhase(0);setHaoPhase({t:0});setHaoRock(null);onMove(pos);}
  };
}
export function readPosition(storage,identity) {
  try {return recoverPosition(JSON.parse(storage.getItem('thien-menh.position.'+identity)));}
  catch {return {...SPAWN};}
}
