import {autoLimit,planGroveSkill} from '../../game/grove-auto.js';
import {statusTime} from '../../game/grove-status.js';
import {groveEnemies,groveSkills} from '../../game/content.js';
import {canUseGrove,createGroveFight,groveCastPoint,queueGroveStrike,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../../game/grove.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';
import {effectDuration} from './vfx.js';

const editable='input,select,textarea,[contenteditable],dialog[open]';
const directions={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const moveKeys={w:'up',a:'left',s:'down',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
import {baseSlots,defaultGroveAuto} from '../../game/martial.js';
const escapeText=error=>String(error?.message??error);
function setText(node,text){if(node.textContent!==String(text))node.textContent=text;}
function setPressed(node,value){
  if(node.getAttribute('aria-pressed')!==String(value))node.setAttribute('aria-pressed',String(value));
}

export function mountGrove(root,options){
  const {stats,kind,martial,style,outfit,blocked,onGesture,onSpend,onDefeat,onLeave,onCue}=options;
  const f=createGroveFight(stats,kind);
  const skillKeys=Object.fromEntries((martial?.slots??baseSlots).map((id,index)=>[String(index+1),id]));
  skillKeys[' ']='dash';
  const settings=martial?.auto??defaultGroveAuto;
  const display=selector=>root.querySelector('[data-grove-'+selector+']');
  const canvas=display('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Trình duyệt chưa mở được khung chiến đấu Canvas.');
  const buttons=[...root.querySelectorAll('[data-grove-skill]')];
  const targets=[...root.querySelectorAll('[data-grove-target]')];
  const auto=display('auto'),hp=display('hp'),health=display('health'),spirit=display('spirit');
  const result=display('result'),outcome=display('outcome'),resultBody=display('result-body'),status=display('status');
  const keys=new Set(),pointers=new Map(),fx=[];
  const unrecorded=new Set(),awards=new Map();
  let last=null,raf=0,clock=0,autoUntil=0,freeze=0,camera,follow,aim=null,action=null,leaving=false,destroyed=false;
  const say=message=>setText(status,message);
  const paused=()=>document.hidden||blocked();
  const movement=()=>{
    const held=new Set(pointers.values());
    for(const key of keys)held.add(moveKeys[key]);
    const heading={x:0,y:0};
    for(const way of held){heading.x+=directions[way][0];heading.y+=directions[way][1];}
    return heading;
  };
  function keydown(event){
    const key=event.key.toLowerCase();
    if(paused()||leaving||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||event.target.closest?.(editable))return;
    if(!moveKeys[key]&&!skillKeys[key]||key===' '&&event.target.closest?.('button,a,summary'))return;
    event.preventDefault();
    if(moveKeys[key]){f.auto=false;keys.add(key);}
    else if(!event.repeat)void skill(skillKeys[key]);
  }
  function keyup(event){keys.delete(event.key.toLowerCase());}
  function clearInput(){keys.clear();pointers.clear();}
  function resetClock(){clearInput();last=null;f.auto=false;}
  async function skill(id,automatic=false){
    if(paused()||leaving||action||f.outcome)return;
    const heading=movement();
    if(!automatic){f.auto=false;onGesture();}
    const destination=automatic?null:aim;
    const move=groveSkills[id],point=groveCastPoint(f,id,destination);
    if(!move.cost){if(!useGrove(f,id,heading)&&id==='strike')queueGroveStrike(f);return;}
    if(!canUseGrove(f,id,destination)){
      if(f.hero.spirit<move.cost)say(move.name+' cần '+move.cost+' linh lực.');
      else if(move.target==='ground'&&!point)say('Chọn điểm trên bãi đất hoặc đối thủ trong tầm thi triển.');
      return;
    }
    action=Promise.resolve().then(()=>onSpend(id)).then(remaining=>{
      if(destroyed)return;
      f.hero.spirit=remaining+move.cost;
      useGrove(f,id,heading,point);
      say('');
    }).catch(error=>say(escapeText(error))).finally(()=>{action=null;});
    await action;
  }
  function saveDefeat(id){
    if(awards.has(id))return awards.get(id);
    unrecorded.add(id);
    const pending=Promise.resolve().then(()=>onDefeat(id)).then(message=>{
      unrecorded.delete(id);
      say(message||'Đã hạ '+groveEnemies[id].name+'. Thưởng lần đầu đã được ghi trước đó.');
      onCue('reward');
      return true;
    }).catch(error=>{say('Chưa ghi được thưởng. '+escapeText(error));return false;})
      .finally(()=>awards.delete(id));
    awards.set(id,pending);
    return pending;
  }
  async function leave(){
    if(leaving)return;
    leaving=true;
    clearInput();
    if(action)await action;
    const saved=await Promise.all([...unrecorded].map(saveDefeat));
    if(saved.includes(false)){leaving=false;return;}
    try{if(!await onLeave())leaving=false;}
    catch(error){leaving=false;say(escapeText(error));}
  }
  function click(event){
    const button=event.target.closest('button');
    if(!button)return;
    const {groveSkill,groveTarget,groveAuto,groveBack}=button.dataset;
    if(groveBack!==undefined){void leave();return;}
    if(paused()||leaving)return;
    if(groveSkill)void skill(groveSkill);
    if(groveTarget){aim=null;onGesture();targetGrove(f,groveTarget);}
    if(groveAuto!==undefined){onGesture();f.auto=!f.auto;autoUntil=clock+autoLimit;updateHud();}
  }
  function pointerdown(event){
    if(paused()||leaving||event.button!==0)return;
    const way=event.target.closest('[data-grove-dir]')?.dataset.groveDir;
    if(way){
      event.preventDefault();
      onGesture();
      f.auto=false;
      pointers.set(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      return;
    }
    if(!camera||event.target!==canvas)return;
    onGesture();
    const bounds=canvas.getBoundingClientRect();
    const x=(event.clientX-bounds.left-camera.left)/camera.scale;
    const y=(event.clientY-bounds.top-camera.top)/camera.scale;
    const foe=f.foes.filter(unit=>unit.hp&&Math.abs(x-unit.x)<(unit.id==='wraith'||unit.id==='king'?72:58)&&y<unit.y+18&&y>unit.y-(unit.id==='wraith'||unit.id==='king'?127:94)).sort((a,b)=>b.y-a.y)[0];
    aim=foe?null:{x,y};
    if(foe)targetGrove(f,foe.id);
  }
  function pointerend(event){pointers.delete(event.pointerId);}
  function updateStatuses(parent,unit){
    for(const tag of parent.querySelectorAll('[data-grove-effect]')){
      const time=f.outcome||unit.hp===0?0:statusTime(unit,tag.dataset.groveEffect,f.time);
      tag.hidden=!time;
      if(time)setText(tag.querySelector('small'),time.toFixed(1)+' s');
    }
  }
  function updateHud(){
    const ward=statusTime(f.hero,'ward',f.time);
    updateStatuses(display('hero-effects'),f.hero);
    hp.value=f.hero.hp;
    setText(health,f.hero.hp+' / '+f.hero.maxHp);
    setText(spirit,f.hero.spirit);
    setPressed(auto,f.auto);
    setText(auto.querySelector('span'),f.auto?' Bật':' Tắt');
    auto.disabled=!!f.outcome||f.hero.hp/f.hero.maxHp<=.23;
    for(const button of targets){
      const foe=f.foes.find(row=>row.id===button.dataset.groveTarget);
      button.querySelector('progress').value=foe.hp;
      button.disabled=!foe.hp||!!f.outcome;
      setPressed(button,f.target===foe.id);
      updateStatuses(button,foe);
      setText(button.querySelector('[data-grove-tell]'),foe.wind?.name??
        (foe.exposed>f.time?'Hở thế':foe.id==='king'&&foe.phase===2?'Giai đoạn II':''));
    }
    for(const button of buttons){
      const id=button.dataset.groveSkill;
      const cooldown=Math.max(0,(f.hero.cooldown[id]??0)-f.time);
      const label=button.querySelector('[data-grove-cooldown]');
      setText(label,id==='ward'&&ward?'Còn '+ward.toFixed(1)+' s':cooldown>0?cooldown.toFixed(1)+' s':f.hero.spirit<(groveSkills[id].cost??0)?'Thiếu linh lực':'');
      if(id==='ward')setPressed(button,ward>0);
      button.setAttribute('aria-disabled',String(!canUseGrove(f,id,aim)||!!action));
    }
  }
  function readEvents(){
    for(const event of takeGroveEvents(f)){
      fx.push({...event,stamp:clock});
      const cue={slash:'swing',cleave:'swing',thunder:'thunder',frost:'frost',cast:'gale',hit:'impact',hurt:'hurt',ward:'ward','ward-hit':'ward',victory:'victory'}[event.kind];
      if(cue)onCue(cue);
      const {moving,detail}=document.documentElement.dataset;
      if(event.kind==='hit'&&event.heavy&&moving!=='false'&&detail!=='light')freeze=.036;
      if(event.kind==='counter-open')say('Đã né · Kiếm kích hoặc Lạc Diệp Trảm để phản công.');
      if(event.kind==='counter')say('Phản công trúng · +4 sát thương.');
      if(event.kind==='interrupt')say('Đã cắt đòn chuẩn bị.');
      if(event.kind==='phase')say('Giai đoạn II · Vòng Chấn Sơn để hở tâm vòng.');
      if(event.kind==='auto-low')say('Đã dừng tự chiến vì sinh mệnh thấp.');
      if(event.kind==='defeat')void saveDefeat(event.id);
      if(!['victory','fallen'].includes(event.kind))continue;
      outcome.textContent=f.outcome==='victory'?'Bãi trúc đã yên':'Cần dưỡng sức';
      resultBody.textContent=f.outcome==='victory'?'Đã vượt qua lượt thách đấu. Trở về cổng làng để tiếp tục hành trình.':'Trở về làng để hồi sinh mệnh. Phần thưởng đã ghi vẫn được giữ.';
      result.hidden=false;
      result.querySelector('button').focus({preventScroll:true});
    }
  }
  function frame(now){
    const dt=last===null?0:Math.min(.10,(now-last)/1000);
    last=now;
    if(!paused()){
      clock+=dt;
      const held=Math.min(dt,freeze);
      freeze-=held;
      if(f.auto&&clock>=autoUntil){f.auto=false;say('Tự chiến đã dừng. Bấm Tự chiến để tiếp tục.');}
      if(!action&&!leaving){
        const next=planGroveSkill(f,settings,id=>canUseGrove(f,id));
        if(next)void skill(next,true);
        if(!action)stepGroveFight(f,dt-held,movement());
      }
      readEvents();
      updateHud();
      for(let i=fx.length-1;i>=0;i--)if(clock-fx[i].stamp>=effectDuration(fx[i].kind))fx.splice(i,1);
      const {width,height}=canvas.getBoundingClientRect();
      if(width>0&&height>0){
        const {moving,detail}=document.documentElement.dataset;
        const full=detail!=='light',animated=moving!=='false';
        const ratio=Math.min(full?2:1.25,window.devicePixelRatio||1);
        const w=Math.floor(width*ratio),h=Math.floor(height*ratio);
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        if(canvas.width&&canvas.height){
          ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
          const impact=full&&animated&&fx.find(event=>['hit','hurt'].includes(event.kind)&&event.heavy&&clock-event.stamp<.20);
          const kick=impact?Math.sin((clock-impact.stamp)*85)*3*(1-(clock-impact.stamp)/.20):0;
          follow??={x:f.hero.x,y:f.hero.y};
          const smoothing=animated?1-Math.exp(-dt*13):1;
          follow.x+=(f.hero.x-follow.x)*smoothing;
          follow.y+=(f.hero.y-follow.y)*smoothing;
          camera=groveCamera(width,height,follow,kick);
          drawGrove(ctx,width,height,camera,f,{style,outfit},fx,clock,{full,animated,aim});
        }
      }
    }else clearInput();
    raf=requestAnimationFrame(frame);
  }
  warmGrove(style,outfit,false,f.kind);
  root.addEventListener('click',click);
  root.addEventListener('pointerdown',pointerdown);
  root.addEventListener('lostpointercapture',pointerend);
  window.addEventListener('pointerup',pointerend);
  window.addEventListener('pointercancel',pointerend);
  window.addEventListener('keydown',keydown);
  window.addEventListener('keyup',keyup);
  window.addEventListener('blur',resetClock);
  document.addEventListener('visibilitychange',resetClock);
  raf=requestAnimationFrame(frame);
  return {
    spirit:value=>{if(!action)f.hero.spirit=value;},
    destroy(){
      destroyed=true;
      cancelAnimationFrame(raf);
      root.removeEventListener('click',click);
      root.removeEventListener('pointerdown',pointerdown);
      root.removeEventListener('lostpointercapture',pointerend);
      window.removeEventListener('pointerup',pointerend);
      window.removeEventListener('pointercancel',pointerend);
      window.removeEventListener('keydown',keydown);
      window.removeEventListener('keyup',keyup);
      window.removeEventListener('blur',resetClock);
      document.removeEventListener('visibilitychange',resetClock);
      clearInput();
    }
  };
}
