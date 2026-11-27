import {SIZE,SPAWN,SX,SY,places,project,props,unproject} from './layout.js';
import {distance,keyboardVector,move,panCamera,recoverPosition,route} from './movement.js';
import {drawBridge,drawTerrain,mapTerrain,terrain,waterDetail} from './terrain.js';
import {drawActor,loadActors} from './actors.js';
import {ready,scenery} from './artwork.js';
import {atmosphere,castShadow,drawEmbers,shadow} from './lighting.js';

const allMovement=['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright'];
const movingCss=()=>document.documentElement.dataset.moving!=='false';
const detailed=()=>document.documentElement.dataset.detail!=='light';
const markerPoint=(location,npc)=> {
  const p=project(location.x,location.y);
  return {x:p.x,y:p.y-(npc?84:18)};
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
function drawProp(ctx,o,time,active,night,opacity=1) {
  const img=scenery(o.art);
  if (!ready(img)) return;
  const h=o.width*img.naturalHeight/img.naturalWidth;
  ctx.save();
  ctx.globalAlpha=opacity;
  if(active&&['pine','bamboo'].includes(o.art)) {
    ctx.transform(1,0,Math.sin(time*.7+o.x)*.013,1,0,0);
  }
  ctx.drawImage(img,-o.width/2,-h,o.width,h);
  if(night&&['hall','home','forge','shrine','gate'].includes(o.art)) {
    const y=-h*.26;
    const light=ctx.createRadialGradient(-o.width*.16,y,0,-o.width*.16,y,46);
    light.addColorStop(0,'#ffbf6460');light.addColorStop(1,'#ffcc7700');
    ctx.fillStyle=light;ctx.fillRect(-o.width*.16-46,y-46,92,92);
  }
  if (active&&o.smoke) for(let i=0;i<4;i++){
    const t=(time*.28+i/4+o.x*.15)%1;
    const x=o.width*.21+t*24,y=-h*.83-t*52;
    ctx.fillStyle='rgba(210,220,204,'+(.19*(1-t))+')';
    ctx.beginPath();ctx.ellipse(x,y,4+t*15,3+t*6,0,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function paintMinimap(canvas,pos) {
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
  for(const place of places)pin(place,2.3,'#d0a86a');
  pin(pos,5,'#172827');pin(pos,3.4,'#f9f4cd');
}
export function createVillage(canvas,{location,style,onMove,onInteract,onNearby,blocked,minimap}) {
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx) throw Error('Trình duyệt chưa hỗ trợ Canvas 2D.');
  const ctl=new AbortController();
  const events={signal:ctl.signal};
  let pos=recoverPosition(location), facing={x:1,y:1}, phase=0, mode='idle', flash=0;
  let camera=project(pos.x,pos.y), zoom=1.24, width=1,height=1,pixelRatio=1;
  let hovered=null;
  let last=0, raf, target=null, path=[], nearby=null, lastSave=0, lastMini=-1, lastPaint=0, retried=false;
  let stateTime=0;
  const keys=new Set();
  const npcs=places.filter(p=>p.npc).map(place=>({...place,pos:{x:place.x,y:place.y},direction:{x:1,y:1},phase:0,
    step:1,wait:1.1,walk:false}));
  const objectList=props.map(o=>({...o,p:project(o.x,o.y)}));
  props.forEach(o=>scenery(o.art));
  loadActors(style);
  terrain();
  function resize() {
    const box=canvas.getBoundingClientRect();
    width=Math.max(1,box.width);height=Math.max(1,box.height);
    pixelRatio=Math.min(devicePixelRatio||1,detailed()?1.8:1.25);
    canvas.width=Math.round(width*pixelRatio);canvas.height=Math.round(height*pixelRatio);
    camera=panCamera(camera,project(pos.x,pos.y),width,height,zoom,6);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);resize();
  const actual=place=>npcs.find(n=>n.id===place.id)?.pos||place;
  function interact(place) {
    mode='talk';target=null;path=[];keys.clear();
    onInteract(place);
  }
  function travel(place) {
    if(blocked()) return;
    const spot=actual(place);
    if (distance(spot,pos)<1.15) interact(place);
    else {target=place;retried=false;path=route(pos,spot);}
  }
  function advance(dt) {
    const v=keyboardVector(keys);
    if(v.x||v.y){target=null;path=[];}
    let dx=v.x,dy=v.y;
    const speed=keys.has('shift')?4.5:3.15;
    if(target&&distance(pos,actual(target))<1.16){interact(target);return;}
    if(path.length){
      const dest=path[0],d=distance(pos,dest);
      if(d<.08) path.shift();
      else { dx=(dest.x-pos.x)/d;dy=(dest.y-pos.y)/d; }
    } else if(target){
      if (!retried&&target.npc){path=route(pos,actual(target));retried=true;}
      else target=null;
    }
    if (!(dx||dy)){
      if(mode==='walk')mode='idle';
      phase+=dt*2;
      return;
    }
    const next=move(pos,dx*speed*dt,dy*speed*dt);
    if(distance(next,pos)<.0001) {path=[];target=null;mode='idle';return;}
    const delta=project(next.x-pos.x,next.y-pos.y);
    facing={x:delta.x/(SX*dt*speed),y:delta.y/(SY*dt*speed)};
    mode='walk';phase+=dt*(keys.has('shift')?15:10);
    pos=next;
    if(stateTime-lastSave>.55){onMove(pos);lastSave=stateTime;}
  }
  function patrol(npc,dt) {
    if(npc.wait>0){npc.wait-=dt;npc.walk=false;npc.phase+=dt*2;return;}
    const p=npc.patrol[npc.step];
    const d=distance(p,npc.pos);
    if(d<.04){npc.step=1-npc.step;npc.wait=2+npc.style*.25;return;}
    const speed=Math.min(d,dt*.54)/d;
    const dx=(p.x-npc.pos.x)*speed,dy=(p.y-npc.pos.y)*speed;
    const change=project(dx,dy);
    npc.direction={x:change.x?Math.sign(change.x):0,y:change.y?Math.sign(change.y):0};
    npc.pos={x:npc.pos.x+dx,y:npc.pos.y+dy};
    npc.phase+=dt*5;npc.walk=true;
  }
  function paint(dt) {
    const active=movingCss()&&detailed();
    const time=movingCss()?stateTime:0;
    const light=canvas.closest('[data-world]').dataset.light;
    const night=light==='night';
    const dx=width/2-camera.x*zoom,dy=height*.52-camera.y*zoom;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    const bg=ctx.createLinearGradient(0,0,0,height);
    bg.addColorStop(0,'#233b3b');bg.addColorStop(1,'#132728');
    ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    ctx.translate(dx,dy);ctx.scale(zoom,zoom);
    drawTerrain(ctx);
    waterDetail(ctx,active?time:0);
    drawBridge(ctx);
    for(const o of objectList) {
      if(o.p.x*zoom+dx<-320||o.p.x*zoom+dx>width+320||o.p.y*zoom+dy<-100||o.p.y*zoom+dy>height+260) continue;
      const img=scenery(o.art);
      if(ready(img)&&!['steps','garden'].includes(o.art)){
        ctx.save();ctx.translate(o.p.x,o.p.y);
        shadow(ctx,o.width*.48,Math.min(24,o.width*.11),.57);
        castShadow(ctx,img,o.width,night);
        ctx.restore();
      }
    }
    const feet=project(pos.x,pos.y);
    if(path.length) {
      const goal=path.at(-1),p=project(goal.x,goal.y);
      ctx.strokeStyle='#fae0a7b0';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(p.x,p.y,12,6,0,0,Math.PI*2);ctx.stroke();
    }
    const paintList=[
      ...objectList.map(o=>({p:o.p,draw:()=>{
        const occludesFeet=o.p.y>feet.y&&o.p.y-feet.y<125&&Math.abs(o.p.x-feet.x)<o.width*.36;
        drawProp(ctx,o,time,active,night,occludesFeet?.63:1);
      }})),
      ...npcs.map(n=>({p:project(n.pos.x,n.pos.y),draw:()=>drawActor(ctx,n.style,n.direction,time?n.phase:0,n.walk?'walk':'idle')})),
      {p:feet,draw:()=>{
        if(flash>0){
          ctx.strokeStyle='rgba(243,222,153,'+Math.min(.9,flash)+')';ctx.lineWidth=3;
          ctx.beginPath();ctx.ellipse(0,0,30+(1-flash)*18,12+(1-flash)*7,0,0,Math.PI*2);ctx.stroke();
          ctx.shadowColor='#f0cc73';ctx.shadowBlur=18*flash;
        }
        drawActor(ctx,style,facing,mode==='walk'||time?phase:0,mode);
        ctx.shadowBlur=0;
      }}
    ].sort((a,b)=>a.p.y-b.p.y);
    for(const o of paintList){
      if(o.p.x*zoom+dx<-300||o.p.x*zoom+dx>width+300||o.p.y*zoom+dy<-80||o.p.y*zoom+dy>height+345) continue;
      ctx.save();ctx.translate(o.p.x,o.p.y);o.draw();ctx.restore();
    }
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    atmosphere(ctx,width,height,light,active?time:0,detailed());
    if(active)drawEmbers(ctx,width,height,time);
    for(const place of places){
      const {x,y}=markerPoint(actual(place),place.npc);
      marker(ctx,place,{x:x*zoom+dx,y:y*zoom+dy},place===nearby||place===hovered);
    }
    flash=Math.max(0,flash-dt);
    if(stateTime-lastMini>.11){paintMinimap(minimap,pos);lastMini=stateTime;}
  }
  function frame(ms) {
    const dt=Math.min(.04,last?(ms-last)/1000:0);
    last=ms;
    if(!document.hidden){
      stateTime+=dt;
      if(!blocked()) advance(dt);
      else if(mode==='walk') mode='idle';
      if(movingCss()&&!blocked()) npcs.forEach(n=>patrol(n,dt));
      const closest=places.filter(p=>distance(pos,actual(p))<1.2)
        .sort((a,b)=>distance(pos,actual(a))-distance(pos,actual(b)))[0]||null;
      if(nearby!==closest){nearby=closest;onNearby(nearby);}
      camera=panCamera(camera,project(pos.x,pos.y+0.45),width,height,zoom,dt);
      if (detailed()||stateTime-lastPaint>=1/35||stateTime===0) {
        paint(Math.min(stateTime-lastPaint,.15));
        lastPaint=stateTime;
      }
    }
    raf=requestAnimationFrame(frame);
  }
  function pointerAt(event){
    const r=canvas.getBoundingClientRect();
    const sx=event.clientX-r.left,sy=event.clientY-r.top;
    const ox=width/2-camera.x*zoom,oy=height*.52-camera.y*zoom;
    const hit=places.find(place=>{
      const p=markerPoint(actual(place),place.npc);
      const radius=place===nearby||place===hovered?Math.max(24,place.name.length*4.1):17;
      return Math.abs(p.x*zoom+ox-sx)<radius&&Math.abs(p.y*zoom+oy-sy)<17;
    });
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
      target=null;path=route(pos,point);
      if(!path.length){mode='idle';onMove(pos);}
    }
  },events);
  canvas.addEventListener('wheel',event=>{
    if(!canvas.matches(':focus')||!event.ctrlKey)return;
    event.preventDefault();changeZoom(Math.sign(-event.deltaY));
  },{...events,passive:false});
  window.addEventListener('keydown',event=>{
    if(blocked()||event.ctrlKey||event.metaKey||event.altKey||event.target.closest?.('input,select,textarea,[contenteditable]')) return;
    const key=event.key.toLowerCase();
    if(allMovement.includes(key)||key==='shift'){
      if(key!=='shift')event.preventDefault();
      keys.add(key);
    }
    if(key==='e'&&!event.repeat&&nearby){event.preventDefault();interact(nearby);}
    if(key==='escape'){target=null;path=[];keys.clear();if(mode!=='meditate') mode='idle';}
  },events);
  window.addEventListener('keyup',e=>{keys.delete(e.key.toLowerCase());if(!keys.size)onMove(pos);},events);
  window.addEventListener('blur',()=>{keys.clear();onMove(pos);},events);
  window.addEventListener('pagehide',()=>onMove(pos),events);
  function changeZoom(delta){zoom=Math.max(.95,Math.min(1.72,zoom+delta*.13));}
  raf=requestAnimationFrame(frame);
  return {
    changeZoom,
    travel:id=>{const place=places.find(p=>p.id===id);if(place)travel(place);},
    interact:()=>{if(nearby)interact(nearby);},
    setPose:pose=>{mode=pose;keys.clear();path=[];target=null;},
    reward:()=>{flash=1;},
    destroy:()=>{observer.disconnect();ctl.abort();cancelAnimationFrame(raf);onMove(pos);}
  };
}
export function readPosition(storage,identity) {
  try {return recoverPosition(JSON.parse(storage.getItem('thien-menh.position.'+identity)));}
  catch {return {...SPAWN};}
}
