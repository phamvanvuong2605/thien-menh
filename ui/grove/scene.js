import {swordExercise,swordExercises} from '../../game/sword-lesson.js';
import {createCombatClock} from './combat-clock.js';
import {autoLimit,planGroveSkill} from '../../game/grove-auto.js';
import {swordMarks} from '../../game/grove-paths.js';
import {statusTime} from '../../game/grove-status.js';
import {cultivationTracks,groveEnemies,groveSkills,groveStatuses} from '../../game/content.js';
import {canBufferGrove,canUseGrove,createGroveFight,cycleGroveTarget,groveCastPoint,groveExposed,groveGuarded,queueGroveStrike,settleGroveCast,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../../game/grove.js';
import {drawGrove,groveCamera,warmGrove} from './paint.js';
import {createCombatEffects} from './fx-pool.js';
import {combatFocus} from './framing.js';
import {createSandboxInput, sandboxDirection} from './sandbox-input.js';
import {imageStatus,retryPictures} from '../world/artwork.js';
import {metric,walkableGrove} from '../../game/grove-map.js';
import {createSwordMotionView,warmGraphicsRobe} from './gr-motion.js';
import {groveRoster} from './setup.js';

const editable='input,select,textarea,[contenteditable],dialog[open],button,a,summary';
const sounds={slash:'swing',cleave:'swing',thunder:'thunder',frost:'frost',cast:'gale',hit:'impact',
  hurt:'hurt',ward:'ward','ward-hit':'ward-impact',warning:'threat',phase:'threat',victory:'victory',dash:'dash'};
const graphicsSounds={slash:'gr-swing',hit:'gr-contact',cast:'gr-wave','flash-focus':'gr-focus',dash:'gr-dash'};
const keyId=event=>event.code&&event.code!=='Unidentified'?event.code:event.key?.toLowerCase();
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
  const {stats,kind,practice,expedition,isolatedTrial,martial,style,outfit,blocked,onGesture,onSpend,onDefeat,onLeave,onCue,
    onWound,onFinish,onRemedy,graphics,onRepeat}=options;
  const f=createGroveFight(stats,kind);
  const roster=groveRoster(kind,graphics);
  if(graphics){
    f.foes=f.foes.filter(foe=>roster.includes(foe.id));
    targetGrove(f,'wolf');
    root.dataset.graphics=graphics.mode;
    f.swordBenchmark=graphics.benchmark===true;
    f.swordMotion=graphics.mode==='gr2'||graphics.mode==='quality';
  }
  const skillKeys=Object.fromEntries((martial?.slots??baseSlots).map((id,index)=>[String(index+1),id]).filter(([,id])=>id));
  skillKeys[' ']='dash';
  const settings=martial?.auto??defaultGroveAuto;
  const display=selector=>root.querySelector('[data-grove-'+selector+']');
  const canvas=display('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Trình duyệt chưa mở được khung chiến đấu Canvas.');
  const effectFields=area=>Array.from(area.querySelectorAll('[data-grove-effect]'),tag=>
    ({tag,label:tag.querySelector('small'),name:tag.querySelector('[data-grove-effect-name]'),id:tag.dataset.groveEffect}));
  const buttons=Array.from(root.querySelectorAll('[data-grove-skill]'),button=>
    ({button,id:button.dataset.groveSkill,label:button.querySelector('[data-grove-cooldown]')}));
  const targets=Array.from(root.querySelectorAll('[data-grove-target]'),button=>({
    button,foe:f.foes.find(foe=>foe.id===button.dataset.groveTarget),bar:button.querySelector('progress'),
    hp:button.querySelector('[data-grove-foe-health]'),tell:button.querySelector('[data-grove-tell]'),effects:effectFields(button)
  }));
  const loading=display('loading'),loadStatus=display('load-status'),loadProgress=display('load-progress'),retry=display('retry');
  const heroEffects=effectFields(display('hero-effects'));
  const lessonCount=display('lesson-count');
  const exerciseFields=new Map([...root.querySelectorAll('[data-sword-exercise]')].map(item=>[item.dataset.swordExercise,item]));
  const passed=new Set();
  const chain=display('chain'),chainCount=display('chain-count');
  const pathLabel=display('path'),track=cultivationTracks[f.path?.id];
  const auto=display('auto'),hp=display('hp'),health=display('health'),spirit=display('spirit');
  const spiritBar=display('spirit-bar'),autoLabel=auto.querySelector('span'),help=root.querySelector('.arena-help:not(.arena-sword-lesson)');
  const result=display('result'),outcome=display('outcome'),resultBody=display('result-body'),status=display('status');
  const timing=createCombatClock(f),stops=new Map();
  const input=createSandboxInput(),effects=createCombatEffects();
  const fx=effects.active;
  const unrecorded=new Set(),awards=new Map(),lastSound=new Map();
  const audibleSwings=new WeakSet();
  let motionView=graphics?.motion?createSwordMotionView(graphics.mode==='quality',()=>graphics.move&&graphics.move!=='hoanh'?graphics.move:graphics.pose):undefined,freezeUntil=0,pendingGraphics;
  const wounds=[];
  const remedyButton=display('remedy');
  let remedies=options.remedies??0,woundSequence=0,writing,finished=false,healing=false,saveBlocked=false,outcomeAt=0,lastFrame;
  let lastHud=-1,stepMark=-1;
  let artState='loading',startedLoading,pictures;
  function loadArt(failed=[]){
    retryPictures(failed);
    pictures=warmGrove(style,outfit,false,kind,false,f.integrated,f.path?.id==='sword',roster);
    if(graphics)pictures.push(...warmGraphicsRobe(graphics.motion,graphics.benchmark));
    startedLoading=undefined;
    artState=root.dataset.art='loading';
    loadProgress.max=pictures.length;
    loadProgress.value=0;
    retry.hidden=true;
    setText(loadStatus,'Đang tải cảnh quan và hoạt ảnh…');
  }
  function pollArt(now){
    startedLoading??=now;
    const states=pictures.map(imageStatus);
    const loaded=states.filter(state=>state==='ready').length;
    if(loadProgress.value!==loaded)loadProgress.value=loaded;
    if(loaded===pictures.length){
      artState='ready';
      return;
    }
    if(states.includes('failed')||now-startedLoading>=15000){
      artState=root.dataset.art='failed';
      retry.hidden=false;
      setText(loadStatus,'Chưa tải đủ cảnh quan hoặc hoạt ảnh. Hãy thử lại hoặc rời bãi.');
    }
  }
  let raf=0,clock=0,autoUntil=0,camera,follow,aim=null,action=null,intent=null,leaving=false,destroyed=false,wasPaused=false;
  const say=message=>setText(status,message);
  function play(id,gap=.075){
    if(clock-(lastSound.get(id)??-Infinity)<gap)return;
    lastSound.set(id,clock);
    onCue(id);
  }
  const paused=()=>artState!=='ready'||!loading.hidden||document.hidden||blocked()||help?.open;
  function updateAuto(){
    setPressed(auto,f.auto);
    setText(autoLabel,f.auto?' Bật':' Tắt');
    auto.disabled=saveBlocked||!!f.outcome||f.hero.hp/f.hero.maxHp<=.23;
  }
  function takeControl(){
    if(f.auto){f.auto=false;updateAuto();}
  }
  function keydown(event){
    const key=event.key?.toLowerCase();
    if(paused()||leaving||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.isComposing||event.target.closest?.(editable))return;
    if(!sandboxDirection(key)&&!Object.hasOwn(skillKeys,key)&&!['q','shift'].includes(key))return;
    event.preventDefault();
    if(sandboxDirection(key)||key==='shift'){
      if(input.keyDown(keyId(event),key,event.repeat)){
        if(sandboxDirection(key))aim=null;
        takeControl();
      }
    }else if(!event.repeat&&key==='q'){takeControl();input.manualAction('target');aim=null;cycleGroveTarget(f);}
    else if(!event.repeat&&skillKeys[key])void skill(skillKeys[key]);
  }
  function keyup(event){input.keyUp(keyId(event));}
  function clearInput(){input.cancel('clear');intent=null;f.hero.buffered=false;aim=null;}
  function resetClock(){clearInput();timing.reset();takeControl();stops.clear();freezeUntil=0;lastFrame=undefined;}
  function outside(event){if(!root.contains(event.target))resetClock();}
  function focusout(event){
    if(!root.contains(event.relatedTarget))resetClock();
  }
  async function skill(id,automatic=false,buffered=null){
    if(paused()||leaving||healing||saveBlocked||f.outcome)return;
    const heading=buffered?.heading??input.read(f.hero);
    if(!automatic&&!buffered){takeControl();input.manualAction(id);onGesture();}
    const destination=buffered?.destination??(automatic?null:aim);
    const move=groveSkills[id];
    if(action&&move.cost||!canUseGrove(f,id,destination)){
      if(!automatic&&!buffered){
        if(id==='strike'&&queueGroveStrike(f,heading))return;
        if(canBufferGrove(f,id)){
          if(f.swordMotion&&id==='dash')f.hero.buffered=false;
          intent={id,heading,destination,expires:f.time+.25};
          return;
        }
        if(id==='flash'&&swordMarks(f)<3)say('Kinh Hồng cần đủ ba nhịp Kiếm Thế.');
        else if(f.hero.spirit<(move.cost??0))say(move.name+' cần '+move.cost+' linh lực.');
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
  function recordExpedition(){
    if(isolatedTrial)return Promise.resolve(true);
    if(writing)return writing;
    writing=(async()=>{
      while(wounds.length){
        await onWound(wounds[0]);
        wounds.shift();
      }
      if(f.outcome&&!finished){
        const message=await onFinish(f.outcome,f.foes.filter(foe=>!foe.hp).map(foe=>foe.id),[...f.masteryProofs]);
        finished=true;
        if(message)say(message);
      }
      return true;
    })().catch(error=>{
      saveBlocked=true;
      resetClock();
      say('Chưa lưu được tiến trình. Hãy thử về làng để lưu lại. '+escapeText(error));
      return false;
    })
      .finally(()=>{writing=null;});
    return writing;
  }
  async function useRemedy(){
    if(!expedition||healing||leaving||paused()||f.outcome||!remedies||f.hero.hp>=f.hero.maxHp)return;
    healing=true;
    resetClock();
    try{
      if(action)await action;
      if(!await recordExpedition())return;
      const next=await onRemedy();
      f.hero.hp=Math.min(f.hero.maxHp,next.hp);
      remedies=next.remedies;
      say('Đã dùng thuốc dưỡng thương.');
    }catch(error){say(escapeText(error));}
    finally{healing=false;}
  }
  async function leave(){
    if(leaving||healing)return;
    leaving=true;
    clearInput();
    if(action)await action;
    const saved=expedition||practice&&f.outcome==='victory'?await recordExpedition():!(await Promise.all([...unrecorded].map(saveDefeat))).includes(false);
    if(!saved){leaving=false;return;}
    try{if(!await onLeave(f.outcome))leaving=false;}
    catch(error){leaving=false;say(escapeText(error));}
  }
  function applyGraphics(mode){
    pendingGraphics=undefined;
    graphics.mode=root.dataset.graphics=mode;
    f.swordMotion=mode==='gr2'||mode==='quality';
    if(graphics.motion)motionView=createSwordMotionView(mode==='quality',()=>graphics.move&&graphics.move!=='hoanh'?graphics.move:graphics.pose);
    for(const choice of root.querySelectorAll('[data-grove-graphics]'))setPressed(choice,choice.dataset.groveGraphics===mode);
    for(const group of root.querySelectorAll('[data-grove-light-group]'))group.hidden=mode!=='quality';
  }
  function click(event){
    const button=event.target.closest('button');
    if(!button)return;
    const {groveSkill,groveTarget,groveAuto,groveBack,groveRemedy,groveGraphics,groveZoom,groveRepeat,groveLight,grovePose,groveMove,groveIdle,groveCharacter}=button.dataset;
    if(groveBack!==undefined){void leave();return;}
    if(button===retry&&artState==='failed'){
      loadArt(pictures.filter(image=>imageStatus(image)!=='ready'));
      return;
    }
    if(paused()||leaving||healing||saveBlocked)return;
    if(graphics){
      if(groveRepeat!==undefined&&f.outcome){onRepeat();return;}
      if(groveGraphics==='legacy'||groveGraphics==='gr'||graphics.motion&&groveGraphics==='gr2'||graphics.benchmark&&groveGraphics==='quality'){
        const changesTiming=f.swordMotion!==(groveGraphics==='gr2'||groveGraphics==='quality');
        if(changesTiming&&!f.outcome&&(f.hero.action||f.hero.dash))pendingGraphics=groveGraphics;
        else applyGraphics(groveGraphics);
        canvas.focus({preventScroll:true});
        return;
      }
      if(groveCharacter&&graphics.benchmark){
        graphics.character=groveCharacter;
        for(const choice of root.querySelectorAll('[data-grove-character]'))setPressed(choice,choice.dataset.groveCharacter===groveCharacter);
        canvas.focus({preventScroll:true});
        return;
      }
      if(groveIdle&&graphics.benchmark){
        graphics.idle=groveIdle;
        for(const choice of root.querySelectorAll('[data-grove-idle]'))setPressed(choice,choice.dataset.groveIdle===groveIdle);
        canvas.focus({preventScroll:true});
        return;
      }
      if(groveMove&&graphics.benchmark){
        graphics.move=groveMove;
        for(const choice of root.querySelectorAll('[data-grove-move]'))setPressed(choice,choice.dataset.groveMove===groveMove);
        canvas.focus({preventScroll:true});
        return;
      }
      if(grovePose&&graphics.benchmark){
        graphics.pose=grovePose;
        for(const choice of root.querySelectorAll('[data-grove-pose]'))setPressed(choice,choice.dataset.grovePose===grovePose);
        canvas.focus({preventScroll:true});
        return;
      }
      if(groveLight&&graphics.benchmark){
        graphics.light=groveLight;
        for(const choice of root.querySelectorAll('[data-grove-light]'))setPressed(choice,choice.dataset.groveLight===groveLight);
        canvas.focus({preventScroll:true});
        return;
      }
      if(groveZoom!==undefined){
        graphics.zoom=graphics.zoom==='duel'?'wide':'duel';
        setPressed(button,graphics.zoom==='duel');
        setText(button,graphics.zoom==='duel'?'Góc giao chiến':'Góc rộng');
        canvas.focus({preventScroll:true});
        return;
      }
    }
    if(groveSkill)void skill(groveSkill);
    if(groveTarget){clearInput();takeControl();onGesture();targetGrove(f,groveTarget);}
    if(groveAuto!==undefined){
      clearInput();onGesture();f.auto=!f.auto;
      if(f.auto)input.auto();
      autoUntil=clock+autoLimit;updateAuto();
    }
    if(groveRemedy!==undefined)void useRemedy();
    if(groveSkill||groveTarget||groveAuto!==undefined||groveRemedy!==undefined)canvas.focus({preventScroll:true});
  }
  function pointerdown(event){
    if(paused()||leaving||healing||event.button!==0)return;
    const way=event.target.closest('[data-grove-dir]')?.dataset.groveDir;
    if(way){
      event.preventDefault();
      onGesture();
      takeControl();
      input.press(event.pointerId,way);
      event.target.setPointerCapture?.(event.pointerId);
      canvas.focus({preventScroll:true});
      return;
    }
    if(!camera||event.target!==canvas)return;
    onGesture();
    canvas.focus({preventScroll:true});
    const bounds=canvas.getBoundingClientRect();
    const x=(event.clientX-bounds.left-camera.left)/camera.scale;
    const y=(event.clientY-bounds.top-camera.top)/camera.scale;
    const foe=f.foes.filter(unit=>unit.hp).map(unit=>({unit,position:timing.sample(unit)}))
      .filter(({unit,position:p})=>Math.abs(x-p.x)<(unit.id==='wraith'||unit.id==='king'?62:48)&&
        y<p.y+12&&y>p.y-(unit.id==='wraith'||unit.id==='king'?126:88)).sort((a,b)=>b.position.y-a.position.y)[0];
    takeControl();
    aim=foe?null:{x,y};
    if(foe){input.cancel('target');targetGrove(f,foe.unit.id);}
    else if(walkableGrove(aim,f.hero.radius))input.point(aim);
    else input.cancel('blocked-goal');
  }
  function pointerend(event){input.release(event.pointerId,event.type);}
  function updateStatuses(fields,unit){
    for(const {tag,label,name,id} of fields){
      const time=f.outcome||unit.hp===0?0:statusTime(unit,id,f.time);
      if(tag.hidden!==!time)tag.hidden=!time;
      if(time){
        const resonating=id==='stun'&&unit.pathStunUntil>f.time;
        if(id==='stun'&&tag.dataset.resonance!==String(resonating))tag.dataset.resonance=String(resonating);
        setText(name,resonating?'Choáng Băng Lôi':groveStatuses[id].label);
        setText(label,time.toFixed(1)+' s');
      }
    }
  }
  function updateHud(){
    const h=f.hero,ward=statusTime(h,'ward',f.time);
    updateStatuses(heroEffects,h);
    const marks=swordMarks(f);
    const remaining=pathLabel&&!f.outcome&&(f.path.id!=='sword'||marks===3)?Math.max(0,f.path.until-f.time):0;
    if(pathLabel){
      if(pathLabel.dataset.ready!==String(remaining>0))pathLabel.dataset.ready=String(remaining>0);
      setText(pathLabel,remaining?track.cue+' · '+(Math.ceil(remaining*10)/10).toFixed(1)+' s':track.name);
    }
    if(chain){
      const hits=f.outcome?0:marks;
      if(chain.dataset.hits!==String(hits))chain.dataset.hits=String(hits);
      setText(chainCount,'Kiếm Thế · '+hits+' / 3');
    }
    if(hp.value!==h.hp)hp.value=h.hp;
    setText(health,h.hp+' / '+h.maxHp);
    setText(spirit,h.spirit);
    spiritBar.max=Math.max(1,h.maxSpirit,h.spirit);
    if(spiritBar.value!==h.spirit)spiritBar.value=h.spirit;
    if(remedyButton){
      remedyButton.disabled=!remedies||h.hp>=h.maxHp||!h.hp||!!f.outcome||healing;
      setText(remedyButton,'Thuốc dưỡng thương ×'+remedies);
    }
    updateAuto();
    for(const {foe,button,bar,hp:enemyHp,tell,effects:flags} of targets){
      if(bar.value!==foe.hp)bar.value=foe.hp;
      setText(enemyHp,foe.hp+' / '+foe.maxHp+' HP');
      button.disabled=!foe.hp||!!f.outcome;
      setPressed(button,f.target===foe.id);
      updateStatuses(flags,foe);
      const marked=Boolean(remaining&&foe.id===f.path.target&&foe.hp);
      if(button.dataset.pathTarget!==String(marked))button.dataset.pathTarget=String(marked);
      const hint=foeTell(foe,f.time);
      setText(tell,marked?['Có thể phản kích',hint].filter(Boolean).join(' · '):hint);
    }
    const primed=f.path?.id==='sword'&&remaining?['flash']:
      f.path?.id==='body'&&remaining&&f.target===f.path.target?['strike']:[];
    for(const {button,id,label} of buttons){
      const enhanced=String(primed.includes(id));
      if(button.dataset.pathPrimed!==enhanced)button.dataset.pathPrimed=enhanced;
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
    let progressChanged=false,pathHint='';
    const renewed=graphics&&graphics.mode!=='legacy',swing=f.hero.action;
    if(renewed&&swing?.id==='strike'&&!swing.resolved&&!audibleSwings.has(swing)&&
      f.time>=(swing.swordMotion?swing.release:swing.start+(swing.impact-swing.start)*.70)){
      audibleSwings.add(swing);
      play('gr-swing');
    }
    for(const event of takeGroveEvents(f)){
      effects.add(event,clock);
      if(lessonCount){
        const id=swordExercise(event),item=exerciseFields.get(id);
        if(item&&!passed.has(id)){
          passed.add(id);
          item.dataset.passed='true';
          setText(lessonCount,passed.size+' / '+swordExercises.length);
        }
      }
      const sound=(renewed&&graphicsSounds[event.kind])||sounds[event.kind];
      if(sound&&!(sound==='gr-swing'&&swing&&audibleSwings.has(swing)))play(sound,sound==='threat'?.42:undefined);
      const {moving,detail}=document.documentElement.dataset;
      if(event.stop&&moving!=='false'&&detail!=='light'){
        freezeUntil=Math.max(freezeUntil,clock+event.stop);
      }else if(event.kind==='hit'&&event.heavy&&moving!=='false'&&detail!=='light'){
        const stop={time:f.time,until:clock+.045};
        stops.set(null,stop);
        stops.set(event.id,stop);
      }
      if(event.kind==='counter-open')say(f.path?.id==='sword'?'Đã né · Kiếm kích đúng kẻ vừa đánh để tích hai nhịp.':
        'Đã né · Kiếm kích hoặc Lạc Diệp Trảm để phản công.');
      if(event.kind==='counter')say('Phản công trúng · +'+(event.amount??4)+' sát thương.');
      if(event.kind==='path-ready'){
        const target=groveEnemies[event.target];
        if(target)pathHint='Đã chặn '+event.prevented+' · '+track.cue+' · Kiếm kích '+target.name+'.';
        else{
          pathHint=track.cue+' · '+track.follow;
          play(renewed?'gr-focus':'gale',.25);
        }
      }
      if(event.kind==='sword-miss')pathHint='Kiếm kích đánh hụt. Mất một nhịp Kiếm Thế nếu đang có.';
      if(event.kind==='flash-miss')pathHint='Kinh Hồng đánh hụt. Kiếm Thế đã tiêu.';
      if(event.kind==='flash-cut')play('flash',.12);
      if(event.kind==='path-hit')pathHint=track.cue+' · '+track.confirm;
      if(event.kind==='interrupt')say('Đã cắt đòn chuẩn bị.');
      if(event.kind==='phase')say('Giai đoạn II · Vòng Chấn Sơn để hở tâm vòng.');
      if(event.kind==='auto-low')say('Đã dừng tự chiến vì sinh mệnh thấp.');
      if(event.kind==='hurt'&&expedition){wounds.push({sequence:++woundSequence,amount:event.amount});progressChanged=true;}
      if(event.kind==='defeat'&&!practice&&!expedition)void saveDefeat(event.id);
      if(!['victory','fallen'].includes(event.kind))continue;
      outcomeAt=clock;
      progressChanged=true;
      outcome.textContent=f.outcome==='victory'?'Bãi trúc đã yên':'Cần dưỡng sức';
      resultBody.textContent=isolatedTrial?'Lượt thử đã kết thúc. Có thể trở về Vấn Đạo để thử lại.':practice?'Lượt tập dùng linh lực mượn. Dấu luyện võ đủ điều kiện được ghi khi thắng.':f.outcome==='victory'?
        'Đã vượt qua lượt thách đấu. Sinh mệnh và linh lực còn lại theo bạn về làng.':
        'Về Thôn Khởi Nguyên và chọn Dưỡng thương để hồi sinh mệnh.';
      result.hidden=false;
      const back=result.querySelector('button');
      if(f.outcome==='defeat'&&!practice){
        for(const exit of root.querySelectorAll('[data-grove-back]'))setText(exit,'Về làng');
      }
      back.focus({preventScroll:true});
    }
    if(pathHint&&!f.outcome)say(pathHint);
    if(progressChanged&&(expedition||practice&&f.outcome==='victory'))void recordExpedition();
  }
  function frame(now){
    if(artState==='loading')pollArt(now);
    if(artState==='ready'&&!document.hidden&&!blocked()&&!help?.open){
      if(wasPaused){timing.reset();wasPaused=false;}
      if(lastFrame!==undefined&&now-lastFrame>150){
        clearInput();
        timing.reset();
        stops.clear();freezeUntil=0;
        if(f.auto)input.auto();
      }
      lastFrame=now;
      const {dt}=timing.advance(now,step=>{
        if(!loading.hidden||leaving||healing||saveBlocked||clock<freezeUntil)return;
        if(intent&&intent.expires<f.time)intent=null;
        if(intent&&!action&&canUseGrove(f,intent.id,intent.destination)){
          const queued=intent;intent=null;
          void skill(queued.id,false,queued);
        }
        if(!action){
          const planned=planGroveSkill(f,settings,id=>canUseGrove(f,id));
          if(planned)void skill(planned,true);
        }
        stepGroveFight(f,step,input.read(f.hero));
        input.afterStep(f.hero,step);
      });
      clock+=dt;
      if(f.auto&&clock>=autoUntil){f.auto=false;say('Tự chiến đã dừng. Bấm Tự chiến để tiếp tục.');}
      readEvents();
      if(pendingGraphics&&(f.outcome||!f.hero.action&&!f.hero.dash))applyGraphics(pendingGraphics);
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
          const renewed=graphics&&graphics.mode!=='legacy';
          const impact=full&&animated&&combatShake!=='false'&&fx.find(event=>['hit','hurt'].includes(event.kind)&&event.heavy&&clock-event.stamp<.20);
          const kick=impact?Math.sin((clock-impact.stamp)*85)*(f.swordMotion ? .72 : renewed ? 1.25 : 3)*(1-(clock-impact.stamp)/.20):0;
          const hero=timing.sample(f.hero);
          const focus=animated?combatFocus(f,hero):hero;
          if(graphics&&width<560&&f.foes[0]?.hp){
            const wolf=timing.sample(f.foes[0]);
            if(metric(hero,wolf)<390){
              focus.x=hero.x+(wolf.x-hero.x)*.46;
            }
          }
          follow??=focus;
          const smoothing=animated?1-Math.exp(-dt*13):1;
          follow.x+=(focus.x-follow.x)*smoothing;
          follow.y+=(focus.y-follow.y)*smoothing;
          const zoom=graphics?.zoom==='duel'?(width<560?1.04:width<900?1.28:1.54):f.kind==='king'||width<700?1:1.09;
          camera=groveCamera(width,height,follow,kick,zoom,.59);
          drawGrove(ctx,width,height,camera,f,{style,outfit},fx,clock,{full,animated,aim,graphics:renewed,restrained:f.integrated,
            motionView:f.hero.action?.swordMotion||f.hero.dash?.swordMotion||f.swordMotion?motionView:undefined,
            swordLight:graphics?.mode==='quality'?graphics.light:undefined,
            idle:graphics?.mode==='quality'?graphics.idle:undefined,
            character:graphics?.mode==='quality'?graphics.character:undefined,
            sample:entity=>timing.sample(entity),
            poseTime:entity=>{const stop=stops.get(entity===f.hero?null:entity.id);
              return stop&&clock<stop.until?stop.time:f.outcome?f.time+clock-outcomeAt:timing.time();}
          });
          if(!loading.hidden){
            loading.hidden=true;
            root.dataset.art='ready';
            canvas.removeAttribute('aria-busy');
            canvas.focus({preventScroll:true});
          }
        }
      }
    }else if(!wasPaused){resetClock();wasPaused=true;}
    raf=requestAnimationFrame(frame);
  }
  loadArt();
  root.addEventListener('click',click);
  root.addEventListener('pointerdown',pointerdown);
  root.addEventListener('lostpointercapture',pointerend);
  root.addEventListener('focusout',focusout);
  document.addEventListener('pointerdown',outside,true);
  window.addEventListener('pointerup',pointerend);
  window.addEventListener('pointercancel',pointerend);
  window.addEventListener('keydown',keydown);
  window.addEventListener('keyup',keyup);
  window.addEventListener('blur',resetClock);
  window.addEventListener('pagehide',resetClock);
  document.addEventListener('visibilitychange',resetClock);
  raf=requestAnimationFrame(frame);
  return {
    spirit:(value,max)=>{if(!action){f.hero.spirit=value;f.hero.maxSpirit=max;}},
    destroy(){
      destroyed=true;
      cancelAnimationFrame(raf);
      root.removeEventListener('click',click);
      root.removeEventListener('pointerdown',pointerdown);
      root.removeEventListener('lostpointercapture',pointerend);
      root.removeEventListener('focusout',focusout);
      document.removeEventListener('pointerdown',outside,true);
      window.removeEventListener('pointerup',pointerend);
      window.removeEventListener('pointercancel',pointerend);
      window.removeEventListener('keydown',keydown);
      window.removeEventListener('keyup',keyup);
      window.removeEventListener('blur',resetClock);
      window.removeEventListener('pagehide',resetClock);
      document.removeEventListener('visibilitychange',resetClock);
      clearInput();
    }
  };
}
