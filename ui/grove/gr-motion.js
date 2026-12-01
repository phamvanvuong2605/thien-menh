import {rotate} from '../../game/grove-duel-geometry.js';
import {strikeHands} from './gr2-strike-hands.js';
import {picture} from '../world/artwork.js';
import {swordArt,swordCell} from '../world/sword-art.js';
import {paintedBlades} from './gr-blades.js';
import {swordContactHold,swordPoseHeight} from '../../game/grove-gr2.js';
import {drawSwordLight,swordLightAlive,swordLightTimeline} from './gr3-sword-light.js';
import {drawCastShadow,drawJian,drawPosedCel,kiemThePose} from './gr3b-kiem-the.js';
import {kiemThucPose} from './gr3c-kiem-thuc.js';
import {drawFootContact,drawLivingIdle} from './gr3d-idle.js';
import {characterMeta,drawCharacterCel,drawCharacterContacts} from './gr3e-character.js';

const grArt=name=>picture('/assets/sword/gr-'+name+'.webp');
const contactArt=()=>picture('/assets/sword/gr2-contact.webp');
const strikeArt=()=>picture('/assets/sword/gr2-strike.webp');
export const warmGraphicsRobe=(motion=false,benchmark=false)=>[
  ...Object.keys(paintedBlades).map(grArt),...(motion?[contactArt()]:[]),...(benchmark?[strikeArt()]:[])
];
const cel=(sheet,index,blade,attach=false)=>({sheet,index,blade,attach});
const authored=(name,index)=>cel(name,index,paintedBlades[name][index]);
const oldCombat=(index,blade)=>cel('combat',index,blade);
const frontGuard=authored('move',0), rearGuard=authored('move',3);
const guard=[frontGuard,rearGuard];
const run=[
  [cel('world',5,[176,193,72,236],true),authored('move',1),cel('world',6,[172,183,57,226],true),authored('move',2)],
  [cel('motion',4,[205,169,90,215],true),authored('move',4),cel('motion',5,[197,164,79,209],true),authored('move',5)],
];
const frontSweep=authored('action',0), frontHit=authored('action',1), frontCut=authored('action',2);
const rearDraw=authored('rear',0), rearHit=authored('rear',1), rearHigh=authored('rear',2);
const rearCut=authored('rear',3), rearRecover=authored('rear',5);
const strikes=[
  [
    [oldCombat(1,[163,192,86,214]),frontSweep,frontHit,oldCombat(3,[257,248,364,322]),frontGuard],
    [oldCombat(4,[205,115,330,82]),frontSweep,oldCombat(5,[317,141,419,138]),frontCut,oldCombat(6,[227,150,327,143])],
    [oldCombat(7,[289,70,150,16]),frontSweep,frontCut,oldCombat(8,[286,239,392,318]),oldCombat(9,[222,163,347,119])],
  ],
  [
    [rearDraw,rearRecover,rearHit,rearCut,rearGuard],
    [rearRecover,rearDraw,rearHit,rearCut,rearRecover],
    [rearHigh,rearRecover,rearCut,rearHit,rearGuard],
  ],
];
const dodge=[
  [authored('action',3),authored('action',4),cel('motion',1),authored('action',5)],
  [rearDraw,authored('rear',4),authored('rear',4),rearRecover],
];
const clamp=value=>Math.min(1,Math.max(0,value));

export function graphicsRobeCel(hero,time,outcome,engaged,sample=hero){
  if(outcome||hero.hit>time&&!hero.action&&!hero.dash)return null;
  const facing=hero.rear??(hero.face.y<0);
  const side=Number(facing);
  if(hero.dash){
    const progress=clamp((time-hero.dash.start)/(hero.dash.end-hero.dash.start));
    return {frame:dodge[side][progress<.17?0:progress<.52?1:progress<.73?2:3],dodge:true};
  }
  const action=hero.action;
  if(action){
    if(action.id!=='strike')return null;
    const frames=strikes[side][action.index];
    const wind=clamp((time-action.start)/(action.impact-action.start));
    const recovery=clamp((time-action.impact)/(action.end-action.impact));
    const phase=action.resolved?(recovery<.22?2:recovery<.66?3:4):wind<.58?0:1;
    return {frame:frames[phase],trail:phase===1&&wind>.70?[frames[0],frames[1],wind]:
      phase===2?[frames[1],frames[2],1-recovery/.33]:phase===3&&recovery<.38?[frames[2],frames[3],1-recovery/.44]:null};
  }
  if(hero.move&&hero.running){
    const frame=Math.floor((sample.gait??hero.gait)/(Math.PI/4))%4;
    return {frame:run[side][frame]};
  }
  if(engaged&&!hero.move)return {frame:guard[side]};
  return null;
}

export const graphicsHeroHeight=swordPoseHeight;
const factor=graphicsHeroHeight/swordCell.h;
const point=(x,y)=>[(x-swordCell.w/2)*factor,(y-(swordCell.h-6))*factor];
function edge(frame){
  const [hx,hy,tx,ty]=frame.blade;
  return {hand:point(hx,hy),tip:point(tx,ty)};
}
function jian(ctx,frame,blade,mirror){
  const {hand:[hx,hy],tip:[tx,ty]}=blade?{
    hand:[blade.grip.x*(mirror?-1:1),blade.grip.y],
    tip:[(blade.grip.x+blade.face.x*blade.length)*(mirror?-1:1),blade.grip.y+blade.face.y*.72*blade.length]
  }:edge(frame);
  const angle=Math.atan2(ty-hy,tx-hx),length=Math.hypot(tx-hx,ty-hy);
  ctx.save();ctx.translate(hx,hy);ctx.rotate(angle);
  const steel=ctx.createLinearGradient(0,-1.5,0,1.5);
  steel.addColorStop(0,'#eff8ee');steel.addColorStop(.54,'#a5b5aa');steel.addColorStop(1,'#556454');
  ctx.fillStyle=steel;ctx.beginPath();ctx.moveTo(3,-1.15);ctx.lineTo(length-3,-.6);ctx.lineTo(length,0);
  ctx.lineTo(length-3,.62);ctx.lineTo(3,1.15);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d3ac6a';ctx.fillRect(1.8,-2.9,1.65,5.8);
  ctx.fillStyle='#3b4235';ctx.fillRect(-4,-.9,5.8,1.8);
  ctx.restore();
}

export function drawBladeTrail(ctx,trail,full){
  if(!trail||!trail[0].blade||!trail[1].blade)return;
  const [a,b,opacity]=trail;
  const {hand:ah,tip:at}=edge(a),{hand:bh,tip:bt}=edge(b);
  const mx=(at[0]+bt[0])*.5+(bt[0]-bh[0])*.16,my=(at[1]+bt[1])*.5+(bt[1]-bh[1])*.16;
  ctx.save();ctx.globalAlpha*=Math.max(0,opacity)*.72;
  if(full){
    const jade=ctx.createLinearGradient(...bh,...bt);
    jade.addColorStop(0,'#719b8300');jade.addColorStop(.65,'#a3e3c441');jade.addColorStop(1,'#deefd1a5');
    ctx.fillStyle=jade;ctx.beginPath();ctx.moveTo(...at);ctx.quadraticCurveTo(mx,my,...bt);
    ctx.lineTo(bh[0]+(bt[0]-bh[0])*.48,bh[1]+(bt[1]-bh[1])*.48);
    ctx.quadraticCurveTo((ah[0]+bh[0])*.5,(ah[1]+bh[1])*.5,...at);ctx.fill();
  }
  ctx.strokeStyle='#e7f9d9';ctx.lineWidth=.92;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(...at);ctx.quadraticCurveTo(mx,my,...bt);ctx.stroke();ctx.restore();
}

export function drawGraphicsRobe(ctx,{frame,trail,blade,shift,lights,body,swing,blend},mirror,detail,ghost=false){
  const {animated,full}=detail,style=detail.swordLight;
  const lit=!ghost&&lights&&style&&style!=='origin';
  if(body&&!ghost&&(frame.sheet==='gr2-strike'||frame.sheet==='combat')){
    drawKiemThe(ctx,{frame,blade,lights,body,swing,blend},mirror,detail,lit?style:null);
    return;
  }
  if(lit)for(const light of lights)drawSwordLight(ctx,light,'back',style,detail);
  const art=frame.sheet==='gr2-strike'?strikeArt():blade?contactArt():Object.hasOwn(paintedBlades,frame.sheet)?grArt(frame.sheet):swordArt(frame.sheet);
  const {w,h}=swordCell,columns=frame.sheet==='gr2-strike'?6:frame.sheet==='combat'?4:3;
  const meta=!ghost&&!blade&&detail.character==='gr3e'&&characterMeta(frame.sheet,frame.index);
  ctx.save();
  if(shift)ctx.translate(shift.x,shift.y);
  if(meta)drawCharacterContacts(ctx,meta,null,mirror,factor);
  if(mirror)ctx.scale(-1,1);
  if(!ghost&&animated)drawBladeTrail(ctx,trail,full);
  if(frame.attach)jian(ctx,frame);
  const source=[frame.index%columns*w,Math.floor(frame.index/columns)*h,w,h],target=[-w/2*factor,-(h-6)*factor,w*factor,h*factor];
  if(!(meta&&drawCharacterCel(ctx,art,source,target,{meta,full})))ctx.drawImage(art,...source,...target);
  if(!lit){
    if(blade)jian(ctx,frame,blade,mirror);
    ctx.restore();
    return;
  }
  ctx.restore();
  // Near light sits over the body but under the steel, the contact flare on top.
  for(const light of lights)drawSwordLight(ctx,light,'front',style,detail);
  if(blade){
    ctx.save();
    if(shift)ctx.translate(shift.x,shift.y);
    if(mirror)ctx.scale(-1,1);
    jian(ctx,frame,blade,mirror);
    ctx.restore();
  }
  for(const light of lights)drawSwordLight(ctx,light,'top',style,detail);
}

export function graphicsGhost(face){
  return {frame:dodge[Number(face.y<-.28)][1]};
}


const walk=[
  [cel('world',3,[204,217,261,286],true),cel('world',4,[210,222,264,289],true)],
  [cel('motion',2,[202,211,269,268],true),cel('motion',3,[205,221,264,277],true)],
];
const releaseCels=[
  [frontSweep,oldCombat(2,[300,166,416,169]),frontCut],
  [rearCut,rearHit,rearHigh]
];

// Sampled poses evaluate an earlier instant of the same strike. They treat the
// action as resolved only after its impact and lead into the contact blade at
// the end of the swing, so a light trail drawn later follows this blade.
function benchmarkStrike(hero,time,side,mirror,action,sampled=false,pose='gr3a'){
  if((pose==='thich'||pose==='ta')&&action)return kiemThucPose(pose,{hero,time,side,mirror,action,sampled,hold:swordContactHold(action),hands:strikeHands,factor,cel});
  if(pose==='thich'||pose==='ta')pose='gr3b';
  if(pose==='gr3b')return kiemThePose({hero,time,side,mirror,action,sampled,hold:action?swordContactHold(action):0,hands:strikeHands,factor,cel});
  const resolved=sampled?!!action?.resolved&&time>=action.impact:!!action?.resolved;
  const age=action?time-action.impact:0;
  const wind=action?clamp((time-action.start)/(action.impact-action.start)):0;
  const recovery=action?clamp((age-.035)/(action.end-action.impact-.035)):0;
  const frame=resolved?9+Math.floor(recovery*7):Math.min(8,Math.floor(wind*9));
  const [x,y]=strikeHands[side][frame];
  const lead=resolved?1-recovery:sampled?smooth((wind-.55)/.45):1;
  const turn=resolved?Math.sin(recovery*Math.PI)*.89-recovery*.57:
    -(1-wind)*.57-Math.sin(wind*Math.PI)*.96;
  const heading=action?.face??hero.face;
  const contact=action?.blade?.face??heading;
  const correction=Math.atan2(heading.x*contact.y-heading.y*contact.x,heading.x*contact.x+heading.y*contact.y);
  const face=rotate(heading,correction*lead+turn*(mirror?-1:1));
  const length=45+((action?.blade?.length??45)-45)*lead;
  return {frame:cel('gr2-strike',side*18+frame),blade:{face,length,grip:{x:(x-218)*factor*(mirror?-1:1),y:(y-358)*factor}}};
}
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
function bladeLine(blade){
  const {grip,face,length}=blade;
  return {hand:[grip.x,grip.y],tip:[grip.x+face.x*length,grip.y+face.y*.72*length],face};
}

export function createSwordMotionView(benchmark=false,poseOf=()=>'gr3a'){
  let last,plant,turnUntil=0;
  function stop(){
    last=null;
    plant=null;
    turnUntil=0;
  }
  const pose=(hero,time,outcome,sample)=>{
    const action=hero.action;
    const side=Number(hero.rear??hero.face.y<0),mirror=hero.mirror??hero.face.x<0;
    if(hero.dash){
      stop();
      const age=(time-hero.dash.start)/(hero.dash.end-hero.dash.start);
      const poses=dodge[side];
      if(benchmark&&age>=.91)return benchmarkStrike(hero,time,side,mirror,undefined,false,poseOf());
      return {frame:age<.21?poses[0]:age<.70?poses[1]:age<.91?poses[3]:guard[side]};
    }
    if(action?.swordMotion&&(outcome!=='defeat'&&time<action.end)){
      if(benchmark)return benchmarkStrike(hero,time,Number(action.rear),action.mirror,action,false,poseOf());
      const facing=Number(action.rear),frames=strikes[facing][action.index];
      if(!action.resolved){
        stop();
        const frame=time<action.start+.045?guard[facing]:time<action.release?frames[0]:releaseCels[facing][action.index];
        const wind=clamp((time-action.release)/(action.impact-action.release));
        return {frame,trail:wind>.18?[frames[0],frame,wind*.64]:null};
      }
      const age=time-action.impact,recover=age/(action.end-action.impact);
      if(action.blade&&age<swordContactHold(action)){
        stop();
        return {frame:cel('gr2-contact',action.blade.cell),blade:action.blade};
      }
      if(!hero.move||recover<.72){
        stop();
        return {frame:recover<.70?frames[3]:guard[facing]};
      }
    }else if(outcome||action||hero.hit>time){
      stop();
      return null;
    }
    if(!hero.move){
      plant=null;
      if(last&&time-last.time<.055)return {frame:last.frame};
      last=null;
      return benchmark?benchmarkStrike(hero,time,side,mirror,undefined,false,poseOf()):{frame:guard[side]};
    }
    if(last&&(last.side!==side||last.mirror!==mirror)){
      plant=null;
      turnUntil=benchmark?0:time+.046;
    }
    // Simulation advances gait by 2π per full stride using displacement after
    // collision. Two stance cels alternate with their passing cels.
    const frames=hero.running?run[side]:walk[side];
    const phase=(sample.gait/(Math.PI*2)%1)*frames.length;
    const index=Math.floor(phase),at=phase-index;
    const frame=time<turnUntil?guard[side]:frames[index];
    last={side,mirror,frame,time};
    if(time<turnUntil||hero.running&&index%2!==0){
      plant=null;
      return {frame};
    }
    if(!plant||plant.frame!==frame)plant={frame,x:sample.x,y:sample.y};
    const weight=1-clamp((at-.55)/.45);
    return {frame,shift:{x:Math.max(-4,Math.min(4,plant.x-sample.x))*weight,
      y:Math.max(-2.9,Math.min(2.9,plant.y-sample.y))*weight}};
  };
  if(!benchmark)return pose;
  // Each lit strike keeps its own record so the light can finish dissipating
  // after GR2.1a ends the action early or the hero walks away from the cut.
  let lit=[];
  return (hero,time,outcome,sample=hero)=>{
    const cel=pose(hero,time,outcome,sample);
    const action=hero.action;
    if(action?.swordMotion&&action.id==='strike'){
      let record=lit.find(entry=>entry.action===action);
      if(!record){
        record={action,side:Number(action.rear),mirror:action.mirror,pose:poseOf(),anchor:{x:sample.x,y:sample.y}};
        lit=[...lit.slice(-1),record];
      }
      record.anchor={x:sample.x,y:sample.y};
    }
    lit=lit.filter(entry=>swordLightAlive(entry.action,time));
    if(!cel||outcome==='defeat')return cel;
    const lights=lit.filter(entry=>time>=swordLightTimeline(entry.action).emitStart).map(entry=>({
      action:entry.action,now:time,offset:{x:entry.anchor.x-sample.x,y:entry.anchor.y-sample.y},
      poseAt:t=>bladeLine(benchmarkStrike(hero,t,entry.side,entry.mirror,entry.action,true,entry.pose).blade)
    }));
    return lights.length?{...cel,lights}:cel;
  };
}

// GR3b: cast shadow, the bent figure, the near light, the new jian, the flare.
function drawKiemThe(ctx,{frame,blade,lights,body,swing,blend},mirror,detail,style){
  const {w,h}=swordCell,target=[-w/2*factor,-(h-6)*factor,w*factor,h*factor];
  const sheet=cel=>{
    const columns=cel.sheet==='gr2-strike'?6:4;
    return {image:cel.sheet==='gr2-strike'?strikeArt():swordArt(cel.sheet),source:[cel.index%columns*w,Math.floor(cel.index/columns)*h,w,h]};
  };
  const first=sheet(frame);
  const living=detail.idle==='gr3d'&&body.idle&&frame.sheet==='gr2-strike'&&frame.index===0&&!blend;
  const unified=detail.character==='gr3e',meta=unified&&characterMeta(frame.sheet,frame.index);
  drawCastShadow(ctx,first.image,first.source,target,body,mirror,detail.full);
  if(meta)drawCharacterContacts(ctx,meta,body,mirror,factor);
  else if(living)drawFootContact(ctx,factor,mirror);
  if(style)for(const light of lights)drawSwordLight(ctx,light,'back',style,detail);
  ctx.save();
  if(mirror)ctx.scale(-1,1);
  if(!(meta&&drawCharacterCel(ctx,first.image,first.source,target,{meta,body,living,full:detail.full}))&&
    !(living&&drawLivingIdle(ctx,first.image,first.source,target,body,body.time,detail.full)))
    drawPosedCel(ctx,first.image,first.source,target,body);
  // GR3e cuts between painted keys at the midpoint: a crossfade of two
  // different stances shows two pairs of legs.
  if(blend&&!unified){
    const second=sheet(blend.frame),secondMeta=unified&&characterMeta(blend.frame.sheet,blend.frame.index);
    ctx.globalAlpha*=blend.alpha;
    if(!(secondMeta&&drawCharacterCel(ctx,second.image,second.source,target,{meta:secondMeta,body:blend.body,full:detail.full})))
      drawPosedCel(ctx,second.image,second.source,target,blend.body);
  }
  ctx.restore();
  if(style)for(const light of lights)drawSwordLight(ctx,light,'front',style,detail);
  if(blade)drawJian(ctx,bladeLine(blade),swing,detail.full);
  if(style)for(const light of lights)drawSwordLight(ctx,light,'top',style,detail);
}
