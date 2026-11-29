import {sandboxFight,sandboxSkills,sandboxDemo,sandboxVersions} from '../../game/grove-sandbox.js';
import {groveEnemies} from '../../game/content.js';
import {drawDuelActor,drawDuelEffects,drawDuelMarks,warmDuelArt} from './duel-paint.js';
import {sandboxRecording} from './sandbox-recording.js';
import {direction,groveSize,metric,vector} from '../../game/grove-map.js';
import {createCombatClock} from './combat-clock.js';
import {combatFocus} from './framing.js';
import {createCombatEffects} from './fx-pool.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';

const buttons={
  w:'up',a:'left',s:'down',d:'right',
  arrowup:'up',arrowleft:'left',arrowdown:'down',arrowright:'right'
};
const axes={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
const percentile95=values=>values.length?values.toSorted((a,b)=>a-b)[Math.ceil(values.length*.95)-1]:0;
function remember(values,sample){
  values.push(sample);
  if(values.length>180)values.shift();
}

export function mountCombatSandbox(root){
  const query=selector=>root.querySelector(selector);
  const canvas=query('canvas'),ctx=canvas.getContext('2d');
  const bounds=query('.bench-stage');
  const scenario=query('[data-scenario]'),status=query('[data-status]');
  const lowMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const keys=new Set(),pointers=new Map(),intervals=[],paints=[];
  const abort=new AbortController();
  let frameId,fight,timing,rules,effects,camera,follow,destination,intent,hold;
  let version='new',demo=false,overview=false,clock=0,previousFrame,lastHud=0,gap=Infinity,hidden=false;
  let width=0,height=0;

  function size(){
    width=canvas.clientWidth;
    height=canvas.clientHeight;
  }
  const observe=new ResizeObserver(size);
  observe.observe(bounds);
  size();
  const label=(selector,value)=>{
    const node=query(selector);
    if(node.textContent!==String(value))node.textContent=value;
  };
  const show=(message='')=>{
    status.hidden=!message;
    label('[data-status]',message);
  };
  function reset(autoplay=false){
    fight=sandboxFight(version,scenario.value||'wolf');
    rules=sandboxSkills(fight);
    timing=createCombatClock(fight);
    effects=createCombatEffects();
    demo=autoplay;clock=0;lastHud=-1;gap=Infinity;
    keys.clear();pointers.clear();intervals.length=0;paints.length=0;
    follow=destination=intent=hold=null;previousFrame=undefined;
    camera=null;
    for(const button of root.querySelectorAll('[data-version]')){
      button.setAttribute('aria-pressed',String(button.dataset.version===version));
    }
    show();
    syncHud();
  }
  function movement(){
    let x=0,y=0;
    const held=new Set(pointers.values());
    for(const key of keys)if(buttons[key])held.add(buttons[key]);
    for(const way of held){x+=axes[way][0];y+=axes[way][1];}
    if(held.size)destination=null;
    if(destination&&metric(fight.hero,destination)>5){
      return {...direction(fight.hero,destination),run:keys.has('shift')};
    }
    destination=null;
    return {...vector(x,y),run:keys.has('shift')};
  }
  function act(skill){
    demo=false;
    const heading=movement();
    if(rules.act(fight,skill,heading)){
      if(skill==='dash')destination=null;
      return;
    }
    if(!fight.duel&&rules.buffer(fight,skill))intent={skill,heading,expires:fight.time+.22};
  }
  function listen(target,event,fn){
    target.addEventListener(event,fn,{signal:abort.signal});
  }
  listen(window,'keydown',event=>{
    const key=event.key.toLowerCase();
    if(event.altKey||event.ctrlKey||event.metaKey||event.isComposing||event.target.closest?.('input,button,a,select,summary'))return;
    if(!buttons[key]&&![' ','1','shift','q'].includes(key))return;
    event.preventDefault();
    if(buttons[key]||key==='shift'){demo=false;keys.add(key);}
    else if(key==='q'&&!event.repeat){demo=false;rules.cycle(fight);}
    else if(!event.repeat)act(key==='1'?'strike':'dash');
  });
  listen(window,'keyup',event=>keys.delete(event.key.toLowerCase()));
  function clear(){
    keys.clear();pointers.clear();destination=intent=null;previousFrame=undefined;
    timing.reset();
  }
  listen(window,'blur',clear);
  listen(document,'visibilitychange',clear);
  function release(event){
    pointers.delete(event.pointerId);
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])listen(window,event,release);
  listen(root,'pointerdown',event=>{
    const way=event.target.closest('[data-dir]')?.dataset.dir;
    if(way){
      event.preventDefault();
      demo=false;
      pointers.set(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      return;
    }
    if(event.target!==canvas||!camera||event.button!==0)return;
    demo=false;
    const rect=canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left-camera.left)/camera.scale;
    const y=(event.clientY-rect.top-camera.top)/camera.scale;
    const selected=fight.foes.filter(foe=>{
      const p=timing.sample(foe);
      return foe.hp&&Math.abs(p.x-x)<39&&y<p.y+10&&y>p.y-(foe.id==='wraith'?115:76);
    }).sort((a,b)=>b.y-a.y)[0];
    if(selected){destination=null;rules.select(fight,selected.id);}
    else destination={x,y};
  });
  const recording=sandboxRecording(canvas,query('[data-control="record"]'),query('[data-clip]'),show);
  listen(root,'click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const {version:selected,skill,control}=button.dataset;
    if(selected){version=selected;reset();}
    if(skill)act(skill);
    if(control==='reset'||control==='demo')reset(control==='demo');
    if(control==='overview'){
      overview=!overview;
      button.setAttribute('aria-pressed',String(overview));
    }
    if(control==='record')recording.toggle();
    if(selected||skill||control)canvas.focus({preventScroll:true});
  });
  listen(scenario,'change',()=>{reset();canvas.focus({preventScroll:true});});

  function syncHud(){
    const h=fight.hero;
    const enemy=fight.foes.find(foe=>foe.id===fight.target)??fight.foes.find(foe=>foe.hp)??fight.foes[0];
    const bars=[['player',h]];
    if(enemy)bars.push(['enemy',enemy]);
    query('[data-enemy-name]').parentElement.hidden=!enemy;
    for(const [key,unit] of bars){
      const progress=query('[data-'+key+'-hp]');
      progress.max=unit.maxHp;
      progress.value=unit.hp;
      label('[data-'+key+'-health]',unit.hp+' / '+unit.maxHp);
    }
    if(enemy){
      label('[data-enemy-name]',groveEnemies[enemy.id].name);
      const recovery=enemy.attackPose?.end>fight.time||enemy.action?.end>fight.time;
      label('[data-enemy-tell]',enemy.wind?.name??(recovery?'Thu thế':enemy.behavior?.mode==='settle'?'Lấy vị trí':'Phàm Nhân · Lượt thử'));
    }
    for(const node of root.querySelectorAll('[data-skill]')){
      const skill=node.dataset.skill;
      const left=Math.max(0,(h.cooldown[skill]??0)-fight.time);
      node.setAttribute('aria-disabled',String(!rules.ready(fight,skill)&&!rules.buffer(fight,skill)));
      node.querySelector('kbd').textContent=left>.12?left.toFixed(1)+' s':skill==='strike'?'1':'Space';
    }
    const mean=intervals.length?intervals.reduce((a,b)=>a+b,0)/intervals.length:0;
    label('[data-fps]',mean?Math.round(1000/mean)+' FPS':'—');
    label('[data-interval]',mean?percentile95(intervals).toFixed(1)+' ms':'—');
    label('[data-paint]',paints.length?percentile95(paints).toFixed(1)+' ms':'—');
    label('[data-gap]',Number.isFinite(gap)?gap.toFixed(2)+' đơn vị':'—');
  }
  function step(dt){
    if(intent&&intent.expires<fight.time)intent=null;
    if(intent&&rules.act(fight,intent.skill,intent.heading)){
      if(intent.skill==='dash')destination=null;
      intent=null;
    }
    rules.step(fight,dt,demo?sandboxDemo(fight,rules):movement());
    const alive=[fight.hero,...fight.foes].filter(unit=>unit.hp);
    for(let i=0;i<alive.length;i++)for(let j=i+1;j<alive.length;j++){
      gap=Math.min(gap,metric(alive[i],alive[j])-alive[i].radius-alive[j].radius);
    }
  }
  function render(dt){
    if(width<=0||height<=0)return;
    const ratio=Math.min(1.65,window.devicePixelRatio||1);
    const w=Math.round(width*ratio),h=Math.round(height*ratio);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    ctx.setTransform(w/width,0,0,h/height,0,0);
    const hero=timing.sample(fight.hero);
    const variant=version!=='old';
    const target=combatFocus(fight,hero,variant?timing.sample:undefined);
    follow??={...target};
    const mix=lowMotion.matches?1:1-Math.exp(-dt*(variant?10:13));
    follow.x+=(target.x-follow.x)*mix;follow.y+=(target.y-follow.y)*mix;
    const current=groveCamera(width,height,follow,0,width>600?1.19:1.03,.62);
    if(overview){
      const scale=Math.min(width/groveSize.width,height/groveSize.height);
      camera={scale,left:(width-groveSize.width*scale)/2,top:(height-groveSize.height*scale)/2};
    }else camera=current;
    const start=performance.now();
    const presentation=fight.duel?{
      actor:drawDuelActor,duelEffects:drawDuelEffects,
      marks:(ctx,field,sample)=>drawDuelMarks(ctx,field,sample,timing.time())
    }:{};
    drawGrove(ctx,width,height,camera,fight,{style:0,outfit:'traveler'},effects.active,clock,{
      ...presentation,full:width>=440,animated:!lowMotion.matches,reconstruction:variant,overview,
      sample:timing.sample,
      poseTime:unit=>hold&&unit===fight.hero&&clock<hold.until?hold.time:variant?timing.time():fight.time
    });
    if(recording.active){
      const title=sandboxVersions[version]+' · '+scenario.options[scenario.selectedIndex]?.textContent;
      ctx.fillStyle='#18271deb';ctx.fillRect(12,height-39,Math.min(width-24,280),27);
      ctx.font='600 15px system-ui';ctx.fillStyle='#f4dfb3';ctx.fillText(title,20,height-21);
    }
    remember(paints,performance.now()-start);
  }
  function frame(now){
    if(document.hidden){
      if(!hidden){clear();hidden=true;}
    }else{
      hidden=false;
      if(previousFrame!==undefined&&now-previousFrame>0)remember(intervals,now-previousFrame);
      previousFrame=now;
      const {dt}=timing.advance(now,step);
      clock+=dt;
      for(const event of rules.drain(fight)){
        effects.add(event,clock);
        if(!fight.duel&&event.kind==='hit'&&event.heavy&&!lowMotion.matches){
          hold={time:fight.time,until:clock+.042};
        }
        if(event.kind==='victory')show('Đã hạ đối thủ · Bấm Thử lại để luyện tiếp.');
        if(event.kind==='fallen')show('Thanh Vân đã ngã · Bấm Thử lại để luyện tiếp.');
      }
      effects.expire(clock);
      render(dt);
      if(clock-lastHud>.16){syncHud();lastHud=clock;}
    }
    frameId=requestAnimationFrame(frame);
  }
  warmGrove(0,'traveler');
  warmGrove(0,'traveler',false,'patrol',true);
  warmDuelArt();
  reset();
  frameId=requestAnimationFrame(frame);
  return ()=>{recording.destroy();abort.abort();observe.disconnect();cancelAnimationFrame(frameId);};
}

const page=typeof document!=='undefined'?document.querySelector('#sandbox'):null;
if(page)mountCombatSandbox(page);
