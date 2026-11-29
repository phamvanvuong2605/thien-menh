import {createCombatClock} from './combat-clock.js';
import {autoLimit,planGroveSkill} from '../../game/grove-auto.js';
import {statusTime} from '../../game/grove-status.js';
import {groveEnemies,groveSkills} from '../../game/content.js';
import {canBufferGrove,canUseGrove,createGroveFight,cycleGroveTarget,groveCastPoint,groveExposed,groveGuarded,queueGroveStrike,settleGroveCast,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../../game/grove.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';
import {createCombatEffects} from './fx-pool.js';
import {combatFocus} from './framing.js';

const editable='input,select,textarea,[contenteditable],dialog[open]';
const sounds={slash:'swing',cleave:'swing',thunder:'thunder',frost:'frost',cast:'gale',hit:'impact',
  hurt:'hurt',ward:'ward','ward-hit':'ward-impact',warning:'threat',phase:'threat',victory:'victory',dash:'dash'};
const directions={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const moveKeys={w:'up',a:'left',s:'down',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
import {baseSlots,defaultGroveAuto} from '../../game/martial.js';
const escapeText=error=>String(error?.message??error);
function setText(node,text){if(node.textContent!==String(text))node.textContent=text;}
function setPressed(node,value){
  if(node.getAttribute('aria-pressed')!==String(value))node.setAttribute('aria-pressed',String(value));
}

function foeTell(foe,time){
  if(!foe.hp)return '';
  const wind=foe.wind;
  if(wind){
    const count=wind.marks.length;
    return wind.name+(count>1?' · '+(wind.index+1)+'/'+count:'');
  }
  if(foe.phasePoseUntil>time)return 'Giai đoạn II';
  if(groveExposed(foe,time))return 'Hở thế';
  if(groveGuarded(foe,time))return 'Thủ thế';
  return foe.phase===2?'Giai đoạn II':'';
}

export function mountGrove(root,options){
  const {stats,kind,practice,martial,style,outfit,blocked,onGesture,onSpend,onDefeat,onLeave,onCue}=options;
  const f=createGroveFight(stats,kind);
  const skillKeys=Object.fromEntries((martial?.slots??baseSlots).map((id,index)=>[String(index+1),id]));
  skillKeys[' ']='dash';
  const settings=martial?.auto??defaultGroveAuto;
  const display=selector=>root.querySelector('[data-grove-'+selector+']');
  const canvas=display('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Trình duyệt chưa mở được khung chiến đấu Canvas.');
  const effectFields=area=>Array.from(area.querySelectorAll('[data-grove-effect]'),tag=>
    ({tag,label:tag.querySelector('small'),id:tag.dataset.groveEffect}));
  const buttons=Array.from(root.querySelectorAll('[data-grove-skill]'),button=>
    ({button,id:button.dataset.groveSkill,label:button.querySelector('[data-grove-cooldown]')}));
  const targets=Array.from(root.querySelectorAll('[data-grove-target]'),button=>({
    button,foe:f.foes.find(foe=>foe.id===button.dataset.groveTarget),bar:button.querySelector('progress'),
    hp:button.querySelector('[data-grove-foe-health]'),tell:button.querySelector('[data-grove-tell]'),effects:effectFields(button)
  }));
  const heroEffects=effectFields(display('hero-effects'));
  const auto=display('auto'),hp=display('hp'),health=display('health'),spirit=display('spirit');
  const spiritBar=display('spirit-bar'),autoLabel=auto.querySelector('span'),help=root.querySelector('.arena-help');
  const result=display('result'),outcome=display('outcome'),resultBody=display('result-body'),status=display('status');
  const timing=createCombatClock(f),stops=new Map();
  const keys=new Set(),pointers=new Map(),effects=createCombatEffects();
  const fx=effects.active;
  const unrecorded=new Set(),awards=new Map(),lastSound=new Map();
  let lastHud=-1,stepMark=-1;
  let raf=0,clock=0,autoUntil=0,camera,follow,aim=null,action=null,intent=null,leaving=false,destroyed=false,wasPaused=false;
  const say=message=>setText(status,message);
  function play(id,gap=.075){
    if(clock-(lastSound.get(id)??-Infinity)<gap)return;
    lastSound.set(id,clock);
    onCue(id);
  }
  const paused=()=>document.hidden||blocked()||help?.open;
  function updateAuto(){
    setPressed(auto,f.auto);
    setText(autoLabel,f.auto?' Bật':' Tắt');
    auto.disabled=!!f.outcome||f.hero.hp/f.hero.maxHp<=.23;
  }
  function takeControl(){
    if(f.auto){f.auto=false;updateAuto();}
  }
  const movement=()=>{
    const held=new Set(pointers.values());
    for(const key of keys)if(moveKeys[key])held.add(moveKeys[key]);
    const heading={x:0,y:0,run:keys.has('shift')};
    for(const way of held){heading.x+=directions[way][0];heading.y+=directions[way][1];}
    return heading;
  };
  function keydown(event){
    const key=event.key.toLowerCase();
    if(paused()||leaving||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||event.target.closest?.(editable))return;
    if(!Object.hasOwn(moveKeys,key)&&!Object.hasOwn(skillKeys,key)&&!['q','shift'].includes(key)||
       key===' '&&event.target.closest?.('button,a,summary'))return;
    event.preventDefault();
    if(moveKeys[key]||key==='shift'){takeControl();keys.add(key);}
    else if(!event.repeat&&key==='q'){takeControl();aim=null;cycleGroveTarget(f);}
    else if(!event.repeat&&skillKeys[key])void skill(skillKeys[key]);
  }
  function keyup(event){keys.delete(event.key.toLowerCase());}
  function clearInput(){keys.clear();pointers.clear();intent=null;f.hero.buffered=false;}
  function resetClock(){clearInput();timing.reset();takeControl();stops.clear();}
  async function skill(id,automatic=false,buffered=null){
    if(paused()||leaving||f.outcome)return;
    const heading=buffered?.heading??movement();
    if(!automatic&&!buffered){takeControl();onGesture();}
    const destination=buffered?.destination??(automatic?null:aim);
    const move=groveSkills[id];
    if(action&&move.cost||!canUseGrove(f,id,destination)){
      if(!automatic&&!buffered){
        if(id==='strike'&&queueGroveStrike(f))return;
        if(canBufferGrove(f,id)){intent={id,heading,destination,expires:f.time+.25};return;}
        if(f.hero.spirit<(move.cost??0))say(move.name+' cần '+move.cost+' linh lực.');
      }
      return;
    }
    if(!move.cost||practice){useGrove(f,id,heading,destination);return;}
    const point=move.target==='ground'?groveCastPoint(f,id,destination):destination;
    if(!useGrove(f,id,heading,point,{pending:true}))return;
    const cast=f.hero.action;
    action=Promise.resolve().then(()=>onSpend(id)).then(remaining=>{
      if(destroyed)return;
      settleGroveCast(f,cast,remaining);
      say('');
    }).catch(error=>{
      if(destroyed)return;
      settleGroveCast(f,cast,null);
      say(escapeText(error));
    }).finally(()=>{action=null;});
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
    if(groveTarget){takeControl();aim=null;onGesture();targetGrove(f,groveTarget);}
    if(groveAuto!==undefined){onGesture();f.auto=!f.auto;autoUntil=clock+autoLimit;updateAuto();}
  }
  function pointerdown(event){
    if(paused()||leaving||event.button!==0)return;
    const way=event.target.closest('[data-grove-dir]')?.dataset.groveDir;
    if(way){
      event.preventDefault();
      onGesture();
      takeControl();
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
    takeControl();
    aim=foe?null:{x,y};
    if(foe)targetGrove(f,foe.id);
  }
  function pointerend(event){pointers.delete(event.pointerId);}
  function updateStatuses(fields,unit){
    for(const {tag,label,id} of fields){
      const time=f.outcome||unit.hp===0?0:statusTime(unit,id,f.time);
      if(tag.hidden!==!time)tag.hidden=!time;
      if(time)setText(label,time.toFixed(1)+' s');
    }
  }
  function updateHud(){
    const h=f.hero,ward=statusTime(h,'ward',f.time);
    updateStatuses(heroEffects,h);
    if(hp.value!==h.hp)hp.value=h.hp;
    setText(health,h.hp+' / '+h.maxHp);
    setText(spirit,h.spirit);
    if(spiritBar.max<h.spirit)spiritBar.max=h.spirit;
    if(spiritBar.value!==h.spirit)spiritBar.value=h.spirit;
    updateAuto();
    for(const {foe,button,bar,hp:enemyHp,tell,effects:flags} of targets){
      if(bar.value!==foe.hp)bar.value=foe.hp;
      setText(enemyHp,foe.hp+' / '+foe.maxHp+' HP');
      button.disabled=!foe.hp||!!f.outcome;
      setPressed(button,f.target===foe.id);
      updateStatuses(flags,foe);
      setText(tell,foeTell(foe,f.time));
    }
    for(const {button,id,label} of buttons){
      const remaining=Math.max(0,(h.cooldown[id]??0)-f.time),move=groveSkills[id];
      const span=(id==='strike'&&h.action?.id==='strike'?h.action.end-h.action.start:move.cooldown)||1;
      const fill=Math.min(1,remaining/span);
      const sweep=Math.round(fill*100)+'%';
      if(button.style.getPropertyValue('--cool')!==sweep)button.style.setProperty('--cool',sweep);
      setText(label,remaining>.25?Math.ceil(remaining):'');
      button.dataset.unaffordable=String(h.spirit<(move.cost??0));
      button.dataset.firing=String((h.action?.id===id||id==='ward'&&ward>0||id==='dash'&&!!h.dash)&&!f.outcome);
      if(id==='ward')setPressed(button,ward>0);
      button.setAttribute('aria-disabled',String(!canUseGrove(f,id,aim)||!!action&&!!move.cost));
    }
  }
  function readEvents(){
    for(const event of takeGroveEvents(f)){
      effects.add(event,clock);
      const sound=sounds[event.kind];
      if(sound)play(sound,sound==='threat'?.42:undefined);
      const {moving,detail}=document.documentElement.dataset;
      if(event.kind==='hit'&&event.heavy&&moving!=='false'&&detail!=='light'){
        const stop={time:f.time,until:clock+.045};
        stops.set(null,stop);
        stops.set(event.id,stop);
      }
      if(event.kind==='counter-open')say('Đã né · Kiếm kích hoặc Lạc Diệp Trảm để phản công.');
      if(event.kind==='counter')say('Phản công trúng · +4 sát thương.');
      if(event.kind==='interrupt')say('Đã cắt đòn chuẩn bị.');
      if(event.kind==='phase')say('Giai đoạn II · Vòng Chấn Sơn để hở tâm vòng.');
      if(event.kind==='auto-low')say('Đã dừng tự chiến vì sinh mệnh thấp.');
      if(event.kind==='defeat'&&!practice)void saveDefeat(event.id);
      if(!['victory','fallen'].includes(event.kind))continue;
      outcome.textContent=f.outcome==='victory'?'Bãi trúc đã yên':'Cần dưỡng sức';
      resultBody.textContent=practice?'Lượt tập dùng linh lực mượn. Bạn có thể rời bãi và thử lại.':f.outcome==='victory'?'Đã vượt qua lượt thách đấu. Hãy trở về để tiếp tục hành trình.':'Rời bãi để hồi sinh mệnh. Phần thưởng đã ghi vẫn được giữ.';
      result.hidden=false;
      result.querySelector('button').focus({preventScroll:true});
    }
  }
  function frame(now){
    if(!paused()){
      if(wasPaused){timing.reset();wasPaused=false;}
      const {dt}=timing.advance(now,step=>{
        if(leaving)return;
        if(intent&&intent.expires<f.time)intent=null;
        if(intent&&!action&&canUseGrove(f,intent.id,intent.destination)){
          const queued=intent;intent=null;
          void skill(queued.id,false,queued);
        }
        if(!action){
          const planned=planGroveSkill(f,settings,id=>canUseGrove(f,id));
          if(planned)void skill(planned,true);
        }
        stepGroveFight(f,step,movement());
      });
      clock+=dt;
      if(f.auto&&clock>=autoUntil){f.auto=false;say('Tự chiến đã dừng. Bấm Tự chiến để tiếp tục.');}
      readEvents();
      const foot=Math.floor(f.hero.gait/Math.PI);
      if(foot!==stepMark&&f.hero.move&&!f.hero.action&&!f.hero.dash&&!f.outcome)play('footstep',.18);
      stepMark=foot;
      if(clock-lastHud>=.048){
        lastHud=clock;
        updateHud();
      }
      effects.expire(clock);
      const {width,height}=canvas.getBoundingClientRect();
      if(width>0&&height>0){
        const {moving,detail,combatShake}=document.documentElement.dataset;
        const full=detail!=='light',animated=moving!=='false';
        const ratio=Math.min(full?2:1.25,window.devicePixelRatio||1);
        const w=Math.floor(width*ratio),h=Math.floor(height*ratio);
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        if(canvas.width&&canvas.height){
          ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
          const impact=full&&animated&&combatShake!=='false'&&fx.find(event=>['hit','hurt'].includes(event.kind)&&event.heavy&&clock-event.stamp<.20);
          const kick=impact?Math.sin((clock-impact.stamp)*85)*3*(1-(clock-impact.stamp)/.20):0;
          const hero=timing.sample(f.hero);
          const focus=animated?combatFocus(f,hero):hero;
          follow??=focus;
          const smoothing=animated?1-Math.exp(-dt*13):1;
          follow.x+=(focus.x-follow.x)*smoothing;
          follow.y+=(focus.y-follow.y)*smoothing;
          const zoom=f.kind==='king'||width<700?1:1.09;
          camera=groveCamera(width,height,follow,kick,zoom,.59);
          drawGrove(ctx,width,height,camera,f,{style,outfit},fx,clock,{full,animated,aim,
            sample:entity=>timing.sample(entity),
            poseTime:entity=>{const stop=stops.get(entity.id??null);return stop&&clock<stop.until?stop.time:f.time;}
          });
        }
      }
    }else if(!wasPaused){resetClock();wasPaused=true;}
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
