import {clearGroveLine,direction,groveStart,metric,stepGrove,vector} from '../../game/grove-map.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';

const moves={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const bindings={w:'up',s:'down',a:'left',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
const radius=65;

export function mountGroveWalk(root,{position,appearance,spots,blocked,onInteract,onMove,onGesture}){
  const canvas=root.querySelector('[data-explore-canvas]');
  const ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Trình duyệt chưa mở được khung cảnh Canvas.');
  const interact=root.querySelector('[data-explore-interact]');
  const caption=interact.querySelector('span');
  const sign=root.querySelector('[data-explore-direction]');
  const hero={...(position??groveStart),face:{x:1,y:-1},gait:0,move:false,status:{},hit:0};
  const view={hero,foes:[],time:0};
  const keys=new Set(),touches=new Map(),events=new AbortController();
  let last,raf,camera,goal,approach,nearby,busy=false;
  const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:events.signal});
  const nearest=()=>spots.filter(spot=>metric(spot,hero)<radius).sort((a,b)=>metric(a,hero)-metric(b,hero))[0];
  const clear=()=>{keys.clear();touches.clear();goal=approach=null;};
  const paused=()=>blocked()||document.hidden;
  async function inspect(){
    const spot=nearest();
    if(!spot||busy||paused())return;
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
    if(!Object.hasOwn(bindings,key)&&key!=='e')return;
    event.preventDefault();
    if(key!=='e'){goal=approach=null;keys.add(key);}
    else if(!event.repeat)void inspect();
  });
  listen(window,'keyup',event=>keys.delete(event.key.toLowerCase()));
  listen(window,'blur',clear);
  listen(document,'visibilitychange',clear);
  listen(interact,'click',()=>void inspect());
  listen(root,'pointerdown',event=>{
    if(paused()||event.button!==0)return;
    const way=event.target.closest('[data-explore-dir]')?.dataset.exploreDir;
    if(way){
      event.preventDefault();
      goal=approach=null;
      touches.set(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      onGesture();
      return;
    }
    if(event.target!==canvas||!camera)return;
    onGesture();
    const bounds=canvas.getBoundingClientRect();
    const point={x:(event.clientX-bounds.left-camera.left)/camera.scale,y:(event.clientY-bounds.top-camera.top)/camera.scale};
    const spot=spots.find(item=>Math.abs(item.x-point.x)<32&&item.y-90<point.y&&item.y+20>point.y);
    if(spot&&metric(spot,hero)<radius){void inspect();return;}
    goal=spot??point;
    approach=spot;
    if(!clearGroveLine(hero,goal,13))goal=approach=null;
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])
    listen(window,event,e=>touches.delete(e.pointerId));
  function frame(now){
    const dt=last===undefined?0:Math.min(.08,(now-last)/1000);
    last=now;
    if(paused())clear();
    else{
      view.time+=dt;
      const held=new Set([...touches.values(),...[...keys].map(key=>bindings[key])]);
      let x=0,y=0;
      for(const way of held){x+=moves[way][0];y+=moves[way][1];}
      if(goal&&metric(hero,goal)<(approach?radius*.9:3)){
        if(approach)void inspect();
        goal=approach=null;
      }
      const heading=goal?direction(hero,goal):vector(x,y);
      const next=stepGrove(hero,heading,Math.min(dt*185,goal?metric(hero,goal):Infinity));
      const traveled=metric(next,hero);
      hero.move=traveled>.01;
      if(hero.move){
        Object.assign(hero,{x:next.x,y:next.y,face:heading,gait:hero.gait+traveled*.083});
        onMove({x:hero.x,y:hero.y});
      }
      const spot=nearest(), key=spot?.id+'|'+spot?.known;
      if(key!==nearby){
        nearby=key;
        interact.hidden=!spot;
        caption.textContent=spot?'Tương tác · '+(spot.known?spot.name:'Dấu vết lạ'):'';
        sign.textContent=spot?(spot.known?spot.name:'Có dấu vết ở gần. Hãy dừng chân quan sát.'):spots.some(item=>item.id==='stream'&&!item.known)?'Theo lối đất đến bờ suối phía tây.':'Lối dạo an toàn · Cổng làng ở phía nam';
      }
      const {width,height}=canvas.getBoundingClientRect();
      if(width>0&&height>0){
        const {detail,moving}=document.documentElement.dataset;
        const full=detail!=='light',animated=moving!=='false';
        const ratio=Math.min(full?2:1.25,window.devicePixelRatio||1);
        const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        ctx.setTransform(w/width,0,0,h/height,0,0);
        camera=groveCamera(width,height,hero);
        drawGrove(ctx,width,height,camera,view,appearance,[],view.time,{full,animated,spots});
      }
    }
    raf=requestAnimationFrame(frame);
  }
  warmGrove(appearance.style,appearance.outfit,true);
  raf=requestAnimationFrame(frame);
  return {update:next=>{spots=next;},destroy(){events.abort();cancelAnimationFrame(raf);}};
}
