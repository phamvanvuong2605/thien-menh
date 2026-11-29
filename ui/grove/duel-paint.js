import {duelPhase} from '../../game/grove-duel.js';
import {drawActor} from '../world/actors.js';
import {picture,ready} from '../world/artwork.js';
import {pool,shadow} from '../world/lighting.js';

const imgFor=key=>picture('/assets/grove/'+key+'.webp');
const look={style:0,outfit:'traveler'};
const views=new WeakMap();
const amount=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
const posePhase=(unit,time,polish)=>duelPhase(unit,time,polish?.094:.078);
export function warmDuelArt(){
  for(const name of ['teal-rear-benchmark','wolf-rear-attacks','wraith-rear-attacks','teal-polish','wraith-polish-stride'])imgFor(name);
}
function cel(name,frame,w,h,height,mirror){
  return {name,frame,w,h,height,mirror};
}
function phaseFrame(phase){return phase==='windup'?0:phase==='release'?1:phase==='contact'?2:3;}
function oriented(name,rearName,rear){
  return rear&&ready(imgFor(rearName))?rearName:name;
}
export function duelCel(unit,time,sample=unit,polish=false){
  const state=posePhase(unit,time,polish),{action,mirror=false,rear}=unit;
  const hero=unit.id==='hero';
  const moving=state==='walk'||state==='run';
  const attacking=['windup','release','contact','recovery'].includes(state);
  if(hero){
    if(polish&&['fallen','hurt','dodge'].includes(state)&&ready(imgFor('teal-polish'))){
      let frame;
      if(state==='dodge'){
        const {start,end}=unit.dash,p=amount((time-start)/(end-start));
        frame=p<.18?0:p<.45?1:p<.76?2:3;
      }else if(state==='hurt')frame=unit.hitUntil-time>.08?4:5;
      else{
        const age=time-unit.fallenAt;
        frame=age<.06?4:age<.13?5:age<.26?6:7;
      }
      return cel('teal-polish',frame,400,364,101,mirror);
    }
    if(state==='fallen')return cel('teal-defense',time-unit.fallenAt<.12?2:3,280,364,98,mirror);
    if(state==='hurt')return cel('teal-defense',2,280,364,98,mirror);
    if(state==='dodge')return cel('teal-defense',0,280,364,98,mirror);
    if(attacking){
      const name=oriented('teal-benchmark','teal-rear-benchmark',rear);
      if(action.index===2&&name==='teal-benchmark'){
        if(state==='windup'||state==='release')return cel('teal-combo',2,280,364,101,mirror);
        if(state==='contact')return cel('teal-combo',3,280,364,101,mirror);
        return cel('teal-follow',2,280,364,101,mirror);
      }
      const row=action.index===0?0:4;
      return cel(name,row+phaseFrame(state),name==='teal-benchmark'?400:440,364,101,mirror);
    }
    return {gait:moving?state:'idle',mirror,rear};
  }
  const size=unit.id==='wolf'?84:121;
  if(state==='fallen'){
    const collapsed=!(time-unit.fallenAt<.19);
    return cel(unit.id+(unit.id==='wolf'?'-life':'-fall'),(unit.id==='wolf'?6:0)+Number(collapsed),320,303,size,mirror);
  }
  if(attacking){
    const front=unit.id+'-attacks';
    const name=oriented(front,unit.id+'-rear-attacks',rear);
    return cel(name,action.index*4+phaseFrame(state),name===front?320:400,303,size,mirror);
  }
  if(unit.id==='wolf'&&moving&&state==='run'){
    return cel('wolf-benchmark',(rear?4:0)+Math.floor(sample.gait/(Math.PI/2))%4,320,303,size,mirror);
  }
  if(unit.id==='wraith'&&polish&&moving&&ready(imgFor('wraith-polish-stride'))){
    return cel('wraith-polish-stride',(rear?4:0)+Math.floor(sample.gait/(Math.PI/2))%4,400,303,size,mirror);
  }
  const pace=Math.floor(sample.gait/Math.PI)%2;
  const idle=unit.id==='wolf'?0:6;
  return cel(unit.id+'-life',state==='hurt'?4:moving?2+pace:idle,320,303,size,mirror);
}
function sprite(ctx,track,point,clock,animated){
  if(!track.name){
    const direction={x:track.mirror?-.1:.1,y:track.rear?-1:1};
    drawActor(ctx,look.style,direction,track.gait==='idle'?animated?clock:0:point.gait,track.gait,{
      outfit:look.outfit,localLight:point.y<460?.24:.12
    });
    return;
  }
  const img=imgFor(track.name);
  if(!ready(img))return;
  const {w,h,height,frame,mirror}=track,wide=w/h*height;
  if(mirror)ctx.scale(-1,1);
  ctx.drawImage(img,w*frame,0,w,h,-wide/2,-height+6*height/h,wide,height);
}
export function drawDuelActor(ctx,unit,f,appearance,clock,animated,time,point){
  if(unit.action?.done)time=Math.max(time,unit.action.impact);
  const state=posePhase(unit,time,f.polish);
  const view=views.get(unit);
  const track=duelCel(unit,time,point,f.polish);
  const sameFacing=view&&view.track.mirror===track.mirror&&(!f.polish||view.rear===unit.rear);
  const blending=animated&&view&&view.state!==state&&['idle','walk','run','windup'].includes(state)&&
    (!f.polish||sameFacing&&view.state!=='dodge'&&view.state!=='hurt');
  const transition=blending?{start:clock,track:view.track,gait:view.gait}:
    view?.state===state&&(!f.polish||sameFacing)?view.transition:null;
  views.set(unit,{state,track,transition,gait:point.gait,rear:unit.rear});
  const fade=transition?amount((clock-transition.start)/(f.polish?.072:.065)):1;
  const radius=unit.radius;
  if(track.name){
    pool(ctx,radius*.32,4,radius*1.37,radius*.35,'#222a1c',f.polish?.34:.47);
    shadow(ctx,radius*.74,radius*.19,f.polish?.76:.65);
  }
  const lit=ctx.globalAlpha;
  if(transition&&fade<1){
    ctx.save();ctx.globalAlpha=lit*(1-fade)*.57;
    sprite(ctx,transition.track,f.polish?{...point,gait:transition.gait}:point,clock,animated);
    ctx.restore();
  }
  ctx.save();ctx.globalAlpha=lit*(.73+.27*fade);
  sprite(ctx,track,point,clock,animated);
  ctx.restore();
}

function footprint(ctx,shape){
  ctx.translate(shape.point.x,shape.point.y);ctx.scale(1,.72);
  if(shape.face)ctx.rotate(Math.atan2(shape.face.y,shape.face.x));
  const r=shape.radius;
  ctx.beginPath();
  if(shape.shape==='line')ctx.roundRect(-r,-r,shape.length+r*2,r*2,r);
  else if(shape.shape==='circle')ctx.arc(0,0,r,0,Math.PI*2);
  else{
    ctx.moveTo(0,0);ctx.arc(0,0,r,-shape.half,shape.half);ctx.closePath();
  }
}
export function drawDuelMarks(ctx,f,sample,time){
  for(const enemy of f.foes){
    if(!enemy.hp)continue;
    if(f.target===enemy.id){
      const p=sample(enemy);
      ctx.beginPath();ctx.ellipse(p.x,p.y,enemy.radius+4,enemy.radius*.38,0,0,Math.PI*2);
      ctx.strokeStyle='#e8d5a2';ctx.lineWidth=1.7;ctx.stroke();
    }
    const wind=enemy.wind;
    if(!wind)continue;
    for(const shape of wind.shapes){
      ctx.save();
      footprint(ctx,shape);
      const level=amount((time-wind.start)/(wind.ends-wind.start));
      ctx.fillStyle='rgba(174,63,42,'+(f.polish?.15+.20*level:.20+.28*level)+')';
      ctx.strokeStyle=f.polish?'#ffd2a3':'#f7b589';ctx.lineWidth=2+level;
      ctx.fill();ctx.stroke();
      ctx.restore();
    }
  }
}
export function drawDuelEffects(ctx,f,events,clock,sample,animated,full){
  const hero=f.hero,a=hero.action;
  if(a&&f.time>=a.release&&f.time<=a.impact+.08){
    const p=sample(hero);
    const progress=amount((f.time-a.release)/(a.impact-a.release+.08));
    const spec=a.spec,half=Math.max(...spec.angles);
    const start=f.polish?spec.angles[0]:-half;
    const end=f.polish?spec.angles.at(-1):half+.18;
    const head=start+(end-start)*progress;
    const tail=f.polish?Math.max(start-.18,head-.49):head-.80;
    ctx.save();ctx.translate(p.x,p.y-38);ctx.scale(1,.59);
    ctx.rotate(Math.atan2(a.face.y,a.face.x));
    ctx.globalAlpha=(full?.50:.39)*Math.sin(progress*Math.PI);
    ctx.beginPath();ctx.arc(0,0,spec.reach*.83,tail,head);
    ctx.arc(0,0,spec.reach*.60,head,tail,true);ctx.closePath();
    ctx.fillStyle='#ebf0d5';ctx.fill();ctx.restore();
  }
  if(!full||!animated)return;
  for(const event of events){
    if(event.kind!=='footfall')continue;
    const age=clock-event.stamp;
    if(age>.19)continue;
    pool(ctx,event.x,event.y,11+age*42,4+age*15,'#cab188',.16*(1-age/.19));
  }
}
