import {direction,metric,vector} from '../../game/grove-map.js';
import {trailEntry,trailWaypoints} from '../../game/trail-layout.js';
import {clearTrailLine,routeTrail,stepTrail,walkableTrail} from '../../game/trail-movement.js';
import {between,movementFrame,villageStep} from '../world/movement.js';
import {imageStatus,retryPictures} from '../world/artwork.js';
import {groveCamera} from './paint.js';
import {drawTrail,warmTrail} from './trail-paint.js';

const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const bindings={w:'up',s:'down',a:'left',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
const radius=62;

function surroundings(hero){
  if(metric(hero,trailWaypoints.bridge)<105)return 'Tiếng suối vọng qua lối đá.';
  if(metric(hero,trailWaypoints.rise)<85)return 'Lối đá dốc khuất sau rặng trúc.';
  if(metric(hero,trailWaypoints.bamboo)<110)return 'Sương đọng dày hơn về phía đông.';
  return 'Lối dạo an toàn · Cổng làng ở phía nam';
}

export function mountGroveWalk(root,{position,appearance,spots,meditating,blocked,onInteract,onMove,onGesture}){
  const canvas=root.querySelector('[data-explore-canvas]');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Trình duyệt chưa mở được khung cảnh Canvas.');
  const interact=root.querySelector('[data-explore-interact]');
  const caption=interact.querySelector('span');
  const sign=root.querySelector('[data-explore-direction]');
  const artAlert=root.querySelector('[data-trail-art-alert]'),artRetry=root.querySelector('[data-trail-retry]');
  const hero={...(walkableTrail(position)?position:trailEntry),face:{x:1,y:-1},gait:0,move:false,running:false,meditating};
  const keys=new Set(),touches=new Map(),events=new AbortController();
  let last=null,carry=0,clock=0,raf,camera,previous={x:hero.x,y:hero.y},follow=previous;
  let path=[],approach,nearby,busy=false;
  let pictures=[],artChecked=false,artStarted;
  const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal:events.signal});
  const close=spot=>metric(spot,hero)<radius&&clearTrailLine(hero,spot);
  const nearest=()=>spots.filter(close).sort((a,b)=>metric(a,hero)-metric(b,hero))[0];
  const stopRoute=()=>{path=[];approach=null;};
  const clear=()=>{keys.clear();touches.clear();stopRoute();};
  const reset=()=>{clear();last=null;carry=0;previous={x:hero.x,y:hero.y};};
  const paused=()=>blocked()||document.hidden;
  async function inspect(spot=nearest()){
    if(!spot||!close(spot)||busy||paused())return;
    clear();
    busy=true;
    onGesture();
    try{await onInteract(spot.id);}
    finally{busy=false;}
  }
  listen(window,'keydown',event=>{
    if(paused()||event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||
       event.target?.closest?.('input,textarea,select,[contenteditable],dialog[open]'))return;
    const key=event.key.toLowerCase();
    if(key==='escape'){stopRoute();return;}
    if(!Object.hasOwn(bindings,key)&&key!=='e'&&key!=='shift')return;
    event.preventDefault();
    if(key==='e'){if(!event.repeat)void inspect();}
    else{if(key!=='shift')stopRoute();keys.add(key);}
  });
  listen(window,'keyup',event=>keys.delete(event.key.toLowerCase()));
  listen(window,'blur',reset);
  listen(document,'visibilitychange',reset);
  listen(interact,'click',()=>void inspect());
  if(artRetry)listen(artRetry,'click',()=>{
    retryPictures(pictures.filter(img=>imageStatus(img)!=='ready'));
    pictures=warmTrail(appearance);
    artChecked=false;artStarted=undefined;
    if(artAlert)artAlert.hidden=true;
  });
  listen(root,'pointerdown',event=>{
    if(paused()||event.button!==0)return;
    const way=event.target.closest('[data-explore-dir]')?.dataset.exploreDir;
    if(way){
      event.preventDefault();
      stopRoute();
      touches.set(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      onGesture();
      return;
    }
    if(event.target!==canvas||!camera)return;
    onGesture();
    const bounds=canvas.getBoundingClientRect();
    const point={x:(event.clientX-bounds.left-camera.left)/camera.scale,y:(event.clientY-bounds.top-camera.top)/camera.scale};
    const spot=spots.find(item=>metric(item,hero)<220&&Math.abs(item.x-point.x)<39&&item.y-90<point.y&&item.y+15>point.y);
    if(spot&&close(spot)){void inspect(spot);return;}
    path=routeTrail(hero,spot??point);
    approach=path.length?spot:null;
  });
  listen(root,'lostpointercapture',event=>touches.delete(event.pointerId));
  for(const event of ['pointerup','pointercancel'])listen(window,event,e=>touches.delete(e.pointerId));

  function advance(manual){
    if(approach&&close(approach)){void inspect(approach);return;}
    if(path.length&&metric(hero,path[0])<.05)path.shift();
    const target=path[0];
    if(!target)approach=null;
    const directionNow=target?direction(hero,target):manual;
    hero.running=keys.has('shift');
    const distance=Math.min((hero.running?235:168)*villageStep,target?metric(hero,target):Infinity);
    const next=stepTrail(hero,directionNow,distance);
    const stride=metric(hero,next);
    hero.move=stride>.001;
    if(hero.move)Object.assign(hero,{x:next.x,y:next.y,face:directionNow,gait:hero.gait+stride*.083});
    else if(target)stopRoute();
  }

  function frame(now){
    const timing=movementFrame(last,now,carry);
    last=now;carry=timing.carry;
    if(timing.reset)reset();
    if(paused())clear();
    else{
      if(!artChecked&&pictures.length){
        artStarted??=now;
        const states=pictures.map(imageStatus);
        if(states.every(s=>s==='ready')){artChecked=true;if(artAlert)artAlert.hidden=true;}
        else if(states.includes('failed')||now-artStarted>=15000){if(artAlert)artAlert.hidden=false;}
      }
      clock+=timing.dt;
      const held=new Set([...touches.values(),...[...keys].map(key=>bindings[key]).filter(Boolean)]);
      let x=0,y=0;
      for(const way of held){x+=moves[way][0];y+=moves[way][1];}
      const manual=vector(x,y);
      if((manual.x||manual.y)&&path.length)stopRoute();
      const before={x:hero.x,y:hero.y};
      for(let i=0;i<timing.steps;i++){
        if(busy)break;
        previous={x:hero.x,y:hero.y};
        advance(manual);
      }
      if(metric(hero,before)>0)onMove({x:hero.x,y:hero.y});
      const spot=nearest();
      const hint=spot?(spot.known?spot.name:'Có dấu vết ở gần. Hãy dừng chân quan sát.'):surroundings(hero);
      const key=spot?.id+'|'+hint;
      if(key!==nearby){
        nearby=key;
        interact.hidden=!spot;
        caption.textContent=spot?'Tương tác · '+(spot.known?spot.name:'Dấu vết lạ'):'';
        sign.textContent=hint;
      }
      const {width,height}=canvas.getBoundingClientRect();
      if(width>0&&height>0){
        const {detail,moving}=document.documentElement.dataset;
        const full=detail!=='light',animated=moving!=='false';
        const ratio=Math.min(full?2:1.25,window.devicePixelRatio||1);
        const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        ctx.setTransform(w/width,0,0,h/height,0,0);
        const visible=between(previous,hero,Math.min(1,carry/villageStep));
        follow=animated?between(follow,visible,1-Math.exp(-timing.dt*8)):visible;
        camera=groveCamera(width,height,follow);
        drawTrail(ctx,width,height,camera,{...hero,...visible},appearance,spots,clock,{full,animated});
      }
    }
    raf=requestAnimationFrame(frame);
  }
  pictures=warmTrail(appearance);
  raf=requestAnimationFrame(frame);
  return {update(next,focus){spots=next;hero.meditating=focus;},destroy(){events.abort();cancelAnimationFrame(raf);}};
}
