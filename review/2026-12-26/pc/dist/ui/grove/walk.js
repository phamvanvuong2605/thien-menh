import {gildedWind} from './tu-than-leaf.js';
import {direction,metric,vector} from '../../game/grove-map.js';
import {trailEntry,trailWaypoints} from '../../game/trail-layout.js';
import {clearTrailLine,routeTrail,stepTrail,walkableTrail} from '../../game/trail-movement.js';
import {between,movementFrame,villageStep} from '../world/movement.js';
import {imageStatus,retryPictures} from '../world/artwork.js';
import {groveCamera} from './paint.js';
import {drawTrail,warmTrail} from './trail-paint.js';

const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const bindings={w:'up',s:'down',a:'left',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
const radius=62,receivingClearance=19;

function surroundings(hero){
  if(metric(hero,trailWaypoints.bridge)<105)return 'Tiếng suối vọng qua lối đá. Dưới chân cầu, nước ánh trên mép máng đá.';
  if(metric(hero,trailWaypoints.rise)<85)return 'Lối đá dốc khuất sau rặng trúc.';
  if(metric(hero,trailWaypoints.bamboo)<110)return 'Sương đọng dày hơn về phía đông.';
  return 'Lối dạo an toàn · Cổng làng ở phía nam';
}

export function mountGroveWalk(root,{position,appearance,spots,meditating,blocked,onInteract,onMove,onGesture,wayboardReader=null,readerExternalClock=false}){
  const canvas=root.querySelector('[data-explore-canvas]');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('Trình duyệt chưa mở được khung cảnh Canvas.');
  const interact=root.querySelector('[data-explore-interact]');
  const retreatButton=root.querySelector('[data-hc-focus]');
  const caption=interact.querySelector('span');
  const sign=root.querySelector('[data-explore-direction]');
  const artAlert=root.querySelector('[data-trail-art-alert]'),artRetry=root.querySelector('[data-trail-retry]');
  const hero={...(walkableTrail(position)?position:trailEntry),face:{x:1,y:-1},gait:0,move:false,running:false,meditating};
  const keys=new Set(),touches=new Map(),events=new AbortController();
  let last=null,carry=0,clock=0,raf,camera,previous={x:hero.x,y:hero.y},follow=previous;
  let path=[],approach,nearby,busy=false,guide,arrived;
  let retreat=spots.find(spot=>spot.retreat);
  let pictures=[],artChecked=false,artStarted;
  if(readerExternalClock)wayboardReader?.mountTrail();
  const listen=(node,event,fn)=>node.addEventListener(event,fn,{signal:events.signal});
  const close=spot=>metric(spot,hero)<radius&&clearTrailLine(hero,spot);
  const nearest=()=>spots.find(s=>s.id===arrived&&close(s))??spots.filter(close).sort((a,b)=>metric(a,hero)-metric(b,hero))[0];
  const stopRoute=()=>{path=[];approach=null;guide=null;arrived=null;};
  const elder=()=>spots.find(item=>item.receiving);
  function routeAroundElder(target){
    const who=elder();
    return routeTrail(hero,target,who&&{...who,radius:receivingClearance+.35});
  }
  function travel(id,mode){
    clear();
    if(mode==='free')return true;
    const target=spots.find(s=>s.id===id);
    if(!target||mode==='back'&&!target.retreat)return false;
    path=routeAroundElder(target);
    if(!path.length)return false;
    guide={target,mode};
    last=null;carry=0;
    return true;
  }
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
    if(key==='e'){if(!guide&&!event.repeat)void inspect();}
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
    stopRoute();
    path=routeAroundElder(spot??point);
    approach=path.length?spot:null;
  });
  listen(root,'lostpointercapture',event=>touches.delete(event.pointerId));
  for(const event of ['pointerup','pointercancel'])listen(window,event,e=>touches.delete(e.pointerId));

  function advance(manual){
    if(guide&&metric(hero,guide.target)<40&&close(guide.target)){
      const here=guide.target;
      stopRoute();
      arrived=here.id;
      hero.face=direction(hero,here);hero.move=false;
      return;
    }
    if(approach&&close(approach)){void inspect(approach);return;}
    if(path.length&&metric(hero,path[0])<.05)path.shift();
    const target=path[0];
    if(!target){approach=null;guide=null;}
    const directionNow=target?direction(hero,target):manual;
    hero.running=keys.has('shift');
    const distance=Math.min((hero.running?235:168)*villageStep,target?metric(hero,target):Infinity);
    let next=stepTrail(hero,directionNow,distance);
    // Personal space on the narrow outer bank; a straight trip over the deck
    // or to Tạ Vân stays navigable. Retreating away from An is never blocked.
    const who=elder();
    if(who&&metric(who,next)<receivingClearance&&metric(who,next)<metric(who,hero))next=hero;
    const stride=metric(hero,next);
    hero.move=stride>.001;
    if(hero.move)Object.assign(hero,{x:next.x,y:next.y,face:directionNow,gait:hero.gait+stride*.083});
    else if(target)stopRoute();
  }

  function frame(now){
    const timing=movementFrame(last,now,carry);
    last=now;carry=timing.carry;
    if(timing.reset){
      // A long first paint of a new area cannot move the player or discard
      // the route. Browser blur/visibility and manual moves still cancel it.
      if(guide){last=now;carry=0;previous={x:hero.x,y:hero.y};}else reset();
    }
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
        if(wayboardReader&&!readerExternalClock&&document.documentElement.dataset.moving!=='false'){
          const an=elder();
          wayboardReader.tickTrail(villageStep,[{id:'hero',pos:hero,radius:22},...(an?[{id:'elder',pos:an,radius:receivingClearance}]:[])]);
        }
      }
      if(metric(hero,before)>0)onMove({x:hero.x,y:hero.y});
      const spot=guide?null:nearest();
      const isRetreat=spot?.retreat;
      const hint=guide?(guide.mode==='back'?'Hồi Bộ · Theo lá ngọc về chỗ cũ.':guide.mode==='notice'?'Theo lối đến '+guide.target.name+' · Chạm lối khác để dừng.':'Gió dẫn đường · Chạm lối khác để dừng.'):
        isRetreat?(spot.name+' · '+(spot.imprint?'Thẻ trúc đã ấm.':'Có thẻ trúc ở đây.')):spot?(spot.known?spot.name:'Có dấu vết ở gần. Hãy dừng chân quan sát.'):surroundings(hero);
      const key=spot?.id+'|'+hint+'|'+spot?.retreatLabel;
      if(key!==nearby){
        nearby=key;
        interact.hidden=!spot;
        if(retreatButton){
          retreatButton.hidden=!isRetreat;
          retreatButton.dataset.site=spot?.id??'';
          retreatButton.textContent=spot?.retreatLabel??'';
        }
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
        const reader=wayboardReader?.shown('trail')?{...wayboardReader.pos(),reader:wayboardReader}:null;
        drawTrail(ctx,width,height,camera,{...hero,...visible},appearance,spots,clock,{full,animated},reader);
        if(wayboardReader)canvas.dataset.wayboardReader=JSON.stringify({...wayboardReader.state(),camera,hero:{x:hero.x,y:hero.y},w:width,h:height});
        if(guide&&guide.mode!=='notice'||retreat)gildedWind(ctx,camera,visible,path,guide,retreat,clock,animated);
      }
    }
    raf=requestAnimationFrame(frame);
  }
  pictures=warmTrail(appearance);
  raf=requestAnimationFrame(frame);
  return {travel,feet:()=>({x:hero.x,y:hero.y}),update(next,focus){
    const hadElder=!!elder();spots=next;hero.meditating=focus;retreat=spots.find(spot=>spot.retreat);
    if(!hadElder&&elder()&&path.length)path=routeAroundElder(path.at(-1));
    if(guide&&!spots.some(s=>s.id===guide.target.id&&(guide.mode!=='back'||s.retreat)))stopRoute();
  },destroy(){events.abort();cancelAnimationFrame(raf);}};
}
