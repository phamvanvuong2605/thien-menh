import {sandboxFight,sandboxSkills,sandboxDemo,sandboxVersions} from '../../game/grove-sandbox.js';
import {duelPhase} from '../../game/grove-duel.js';
import {groveEnemies} from '../../game/content.js';
import {drawDuelActor,drawDuelEffects,drawDuelMarks,warmDuelArt} from './duel-paint.js';
import {sandboxRecording} from './sandbox-recording.js';
import {createSandboxInput,sandboxDirection} from './sandbox-input.js';
import {drawMovementDebug,movementJournal,movementText,saveMovementLog} from './sandbox-debug.js';
import {groveSize,metric,walkableGrove} from '../../game/grove-map.js';
import {createCombatClock} from './combat-clock.js';
import {combatFocus} from './framing.js';
import {createCombatEffects} from './fx-pool.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';

const percentile95=values=>values.length?values.toSorted((a,b)=>a-b)[Math.ceil(values.length*.95)-1]:0;
const keyId=event=>event.code&&event.code!=='Unidentified'?event.code:event.key?.toLowerCase();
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
  const intervals=[],paints=[],journal=movementJournal();
  const abort=new AbortController();
  let frameId,fight,timing,rules,effects,camera,follow,intent,hold;
  let version='polished',overview=false,clock=0,previousFrame,lastHud=0,gap=Infinity,hidden=false;
  let debug=false,command,waitingStop,stopMs;
  let width=0,height=0;
  const input=createSandboxInput((kind,detail,state)=>{
    journal.add(kind,fight.time,{...detail,input:state});
    if(kind==='cancel'||kind==='source-change'&&detail.was==='auto'){
      intent=null;
      fight.hero.buffered=null;
    }
    const hero=fight.hero;
    if(state.source==='none'&&hero.move&&(!hero.motion||hero.motion.kind==='locomotion')){
      waitingStop=performance.now();
    }else if(kind==='key-down'||kind==='pointer-down'||kind==='mouse-goal'||kind==='auto-start'){
      waitingStop=undefined;
    }
  });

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
    clock=0;lastHud=-1;gap=Infinity;
    input.cancel('reset');
    if(autoplay)input.auto();
    intervals.length=0;paints.length=0;
    follow=intent=hold=null;previousFrame=undefined;
    command=waitingStop=stopMs=undefined;
    journal.add('scenario',fight.time,{version:sandboxVersions[version],name:fight.scenario,autoplay});
    camera=null;
    for(const button of root.querySelectorAll('[data-version]')){
      button.setAttribute('aria-pressed',String(button.dataset.version===version));
    }
    show();
    syncHud();
  }
  function act(skill){
    const heading=input.read(fight.hero);
    input.manualAction(skill);
    if(rules.act(fight,skill,heading))return;
    if(!fight.duel&&rules.buffer(fight,skill))intent={skill,heading,expires:fight.time+.22};
  }
  function listen(target,event,fn,capture=false){
    target.addEventListener(event,fn,{signal:abort.signal,capture});
  }
  listen(window,'keydown',event=>{
    const key=event.key?.toLowerCase();
    if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.isComposing||
      event.target.closest?.('input,textarea,button,a,select,summary,[contenteditable]'))return;
    if(!sandboxDirection(key)&&![' ','1','shift','q'].includes(key))return;
    event.preventDefault();
    if(sandboxDirection(key)||key==='shift')input.keyDown(keyId(event),key,event.repeat);
    else if(key==='q'&&!event.repeat){input.manualAction('target');rules.cycle(fight);}
    else if(!event.repeat)act(key==='1'?'strike':'dash');
  },true);
  listen(window,'keyup',event=>input.keyUp(keyId(event)),true);
  function clear(reason,resetFrames=false,details){
    input.cancel(reason,details);
    if(!resetFrames)return;
    waitingStop=undefined;previousFrame=undefined;
    timing.reset();
  }
  listen(window,'blur',()=>clear('window-blur',true));
  listen(window,'pagehide',()=>clear('page-hide',true));
  listen(document,'visibilitychange',()=>clear(document.hidden?'tab-hidden':'tab-visible',true));
  listen(document,'focusout',event=>{
    if(bounds.contains(event.target)&&(!event.relatedTarget||!bounds.contains(event.relatedTarget)))clear('stage-focus-out');
  });
  listen(document,'pointerdown',event=>{
    if(!bounds.contains(event.target))clear('outside-stage');
  },true);
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    listen(window,event,pointer=>input.release(pointer.pointerId,pointer.type),true);
  }
  listen(root,'pointerdown',event=>{
    if(event.button!==0)return;
    const way=event.target.closest('[data-dir]')?.dataset.dir;
    if(way){
      event.preventDefault();
      input.press(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      canvas.focus({preventScroll:true});
      return;
    }
    if(event.target!==canvas||!camera)return;
    const rect=canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left-camera.left)/camera.scale;
    const y=(event.clientY-rect.top-camera.top)/camera.scale;
    const selected=fight.foes.filter(foe=>foe.hp)
      .map(foe=>({foe,p:timing.sample(foe)}))
      .filter(({foe,p})=>Math.abs(p.x-x)<39&&y<p.y+10&&y>p.y-(foe.id==='wraith'?115:76))
      .sort((a,b)=>b.p.y-a.p.y)[0];
    if(selected){input.cancel('target-selected');rules.select(fight,selected.foe.id);}
    else if(walkableGrove({x,y},fight.hero.radius))input.point({x,y});
    else clear('unwalkable-goal');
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
    if(control==='debug'){
      debug=!debug;
      button.setAttribute('aria-pressed',String(debug));
      query('[data-movement-panel]').hidden=!debug;
      syncHud();
    }
    if(control==='log'){
      journal.add('manual-mark',fight.time,snapshot());
      saveMovementLog(snapshot(),journal.export());
    }
    if(selected||skill||control)canvas.focus({preventScroll:true});
  });
  listen(scenario,'change',()=>{reset();canvas.focus({preventScroll:true});});

  function snapshot(){
    const {hero,time}=fight;
    const position=unit=>({x:unit.x,y:unit.y});
    const motion=hero.motion;
    return {
      version:sandboxVersions[version],scenario:fight.scenario,simulationTime:time,
      fps:intervals.length?Math.round(1000*intervals.length/intervals.reduce((a,b)=>a+b,0)):null,
      frameP95:intervals.length?percentile95(intervals):null,
      input:input.state(),command,stopMs,
      hero:{
        motion:motion?.kind??(hero.dash?'dodge':hero.move?'locomotion':'stop'),target:motion?.target,
        actual:motion?.actual??hero.velocity,animation:fight.duel?duelPhase(hero,time):hero.move?'walk':'idle',
        position:position(hero),render:position(timing.sample(hero)),radius:hero.radius
      },
      foes:fight.foes.map(foe=>({
        name:groveEnemies[foe.id].name,state:foe.nav?.state??foe.mode??'idle',
        animation:fight.duel?duelPhase(foe,time):foe.move?'walk':'idle',
        transitions:foe.nav?.transitions,plans:foe.nav?.plans,position:position(foe),radius:foe.radius
      }))
    };
  }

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
      label('[data-enemy-tell]',enemy.wind?.name??(enemy.openUntil>fight.time?'Hở thế':
        recovery?'Thu thế':enemy.behavior?.mode==='settle'?'Lấy vị trí':'Phàm Nhân · Lượt thử'));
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
    if(debug)label('[data-movement-readout]',movementText(snapshot()));
  }
  function step(dt){
    if(intent&&intent.expires<fight.time)intent=null;
    if(intent&&rules.act(fight,intent.skill,intent.heading)){
      intent=null;
    }
    command=input.source==='auto'?sandboxDemo(fight,rules):input.read(fight.hero);
    rules.step(fight,dt,command);
    input.afterStep(fight.hero,dt);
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
    let target=combatFocus(fight,hero,variant?timing.sample:undefined);
    if(fight.scenario==='patrol'&&fight.foes.length===2){
      const [a,b]=fight.foes.map(timing.sample);
      target={x:(a.x+b.x)*.5,y:(a.y+b.y)*.5};
    }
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
      ...presentation,full:width>=440,animated:!lowMotion.matches,reconstruction:variant,overview,restrained:fight.polish,
      sample:timing.sample,
      debug:debug?(c,field,sample)=>drawMovementDebug(c,field,input.state(),sample):null,
      poseTime:unit=>hold&&unit===fight.hero&&clock<hold.until?hold.time:variant?timing.time():fight.time
    });
    if(recording.active){
      const title=sandboxVersions[version]+' · '+scenario.options[scenario.selectedIndex]?.textContent;
      ctx.fillStyle='#18271deb';ctx.fillRect(12,height-39,Math.min(width-24,280),27);
      ctx.font='600 15px system-ui';ctx.fillStyle='#f4dfb3';ctx.fillText(title,20,height-21);
    }
    if(waitingStop!==undefined){
      const {hero}=fight;
      if(hero.dash||hero.action||hero.hitUntil>fight.time)waitingStop=undefined;
      else if((hero.motion?.kind??(hero.move?'locomotion':'stop'))==='stop'&&timing.stationary(hero)){
        stopMs=performance.now()-waitingStop;
        journal.add('render-stop',fight.time,{ms:stopMs});
        waitingStop=undefined;
      }
    }
    remember(paints,performance.now()-start);
  }
  function frame(now){
    if(document.hidden){
      if(!hidden){clear('hidden-frame',true);hidden=true;}
    }else{
      hidden=false;
      if(previousFrame!==undefined&&now-previousFrame>0){
        const elapsed=now-previousFrame;
        remember(intervals,elapsed);
        if(elapsed>150)clear('frame-gap',true,{elapsedMs:elapsed});
      }
      previousFrame=now;
      const {dt}=timing.advance(now,step);
      clock+=dt;
      for(const event of rules.drain(fight)){
        if(event.kind==='ai-state'||event.kind==='ai-route'){
          journal.add(event.kind,fight.time,event);
          continue;
        }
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
