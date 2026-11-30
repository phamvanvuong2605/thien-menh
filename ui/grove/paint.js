import {swordArt,swordCell} from '../world/sword-art.js';
import {arenaArt,depthProp,drawArenaGround,warmReconstructionArt} from './arena-paint.js';
import {drawEncounter} from './encounter-art.js';
import {flashCel,foeCombatCel,heroCombatCel,reconstructedHeroCel,swordRobeCel} from './animation.js';
import {groveEncounters,groveEnemies} from '../../game/content.js';
import {groveSize,groveTrees,metric} from '../../game/grove-map.js';
import {combatMovementArt,drawActor,loadActors} from '../world/actors.js';
import {picture,ready,scenery} from '../world/artwork.js';
import {pool,shadow} from '../world/lighting.js';
import {rootedMarks,spellMarks} from './spell-vfx.js';
import {combatEffects,groundMarks} from './vfx.js';
import {drawDuelActor,duelCel,warmDuelArt} from './duel-paint.js';
import {drawGraphicsRobe,graphicsGhost,graphicsRobeCel} from './gr-motion.js';
import {graphicsDepth,graphicsMomentum,graphicsShadow} from './gr-vfx.js';
import {swordMarks} from '../../game/grove-paths.js';

const heroNames=['teal','ink','amber'];
const asset=name=>picture('/assets/grove/'+name+'.webp');
const cell={hero:[280,364,106],wolf:[320,303,98],wraith:[320,303,134],elite:[320,303,104],king:[320,303,130]};
const heroAtlas=(style,outfit,set='')=>asset(heroNames[style]+set+(outfit==='cultivator'?'-cultivator':''));
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const vignettes=new WeakMap();

export function warmGrove(style,outfit,peaceful=false,kind='patrol',benchmark=false,integrated=false,sword=false,roster){
  const required=[arenaArt(peaceful,benchmark)];
  const foes=roster??groveEncounters[kind].foes;
  if(integrated){
    const hero=style===0&&outfit==='traveler';
    const wolf=foes.includes('wolf');
    required.push(...warmDuelArt({hero,wolf,wraith:foes.includes('wraith')}));
    if(wolf)required.push(asset('wolf-benchmark'));
    if(hero)required.push(asset('teal-benchmark'));
    if(hero&&sword)required.push(asset('teal-flash'));
  }
  if(benchmark){heroAtlas(0,'traveler','-benchmark');asset('wolf-benchmark');warmReconstructionArt();}
  if(!peaceful){
    for(const id of foes){
      const name=groveEnemies[id].art;
      required.push(asset(name),asset(name+'-stride'),asset(name+'-attacks'));
      required.push(asset(name+(id==='wolf'?'-life':'-fall')));
      if(id==='wraith')required.push(asset(name+'-life'));
    }
    if(style===0&&outfit==='swordrobe')required.push(swordArt('combat'),swordArt('flash'));
    else for(const suffix of ['','-defense','-combo','-spells','-follow'])required.push(heroAtlas(style,outfit,suffix));
  }
  if(integrated)required.push(...combatMovementArt(style,outfit));
  else loadActors(style,outfit);
  for(const prop of groveTrees)required.push(scenery(prop.art));
  return [...new Set(required)];
}
export function groveCamera(width,height,hero,kick=0,zoom=1,anchorY){
  const {width:w,height:h}=groveSize;
  const scale=Math.max(width/w,height/h,Math.min(.74,width/670))*zoom;
  const left=clamp(width*.50-hero.x*scale,width-w*scale,0);
  const horizon=anchorY??(width>height*1.8?.78:.65);
  const top=clamp(height*horizon-hero.y*scale,height-h*scale,0);
  return {scale,left:left+kick,top};
}
function pose(ctx,img,type,frame,mirror,height,cellWidth=0,columns=Infinity){
  if(!ready(img))return false;
  const [narrow,h,defaultHeight]=cell[type];
  const w=cellWidth||narrow;
  const high=height??defaultHeight;
  const wide=high*w/h;
  ctx.save();
  if(mirror)ctx.scale(-1,1);
  ctx.drawImage(img,w*(frame%columns),Math.floor(frame/columns)*h,w,h,-wide/2,-high+high*6/h,wide,high);
  ctx.restore();
  return true;
}
function actor(ctx,entity,f,appearance,clock,animated,time,sample,fallAge,detail){
  const hero=entity===f.hero;
  if(hero){
    const {style,outfit}=appearance;
    if(style===0&&outfit==='swordrobe'){
      if(detail.graphics){
        const cel=detail.motionView?detail.motionView(entity,time,f.outcome,sample):
          graphicsRobeCel(entity,time,f.outcome,!!f.target,sample);
        if(cel){
          graphicsShadow(ctx,true,detail.full);
          drawGraphicsRobe(ctx,cel,entity.mirror??entity.face.x<0,detail);
          if(!f.outcome)graphicsMomentum(ctx,swordMarks(f),detail.full);
          return;
        }
      }
      const cel=swordRobeCel(entity,time,f.outcome,!!f.target);
      if(cel){
        if(detail.graphics)graphicsShadow(ctx,true,detail.full);
        else shadow(ctx,27,7,.82);
        pose(ctx,swordArt(cel.atlas),'hero',cel.frame,entity.mirror??(entity.face.x<0),101,swordCell.w,['world','motion'].includes(cel.atlas)?3:4);
      }else{
        const gait=f.outcome==='victory'?'meditate':entity.move?entity.running?'run':'walk':'idle';
        drawActor(ctx,style,entity.face,entity.move?sample.gait:animated?clock:0,gait,{outfit,localLight:.24});
      }
      return;
    }
    if(entity.action?.id==='flash'&&style===0&&outfit==='traveler'){
      const img=asset('teal-flash');
      if(ready(img)){
        shadow(ctx,27,7,.82);
        pose(ctx,img,'hero',flashCel(entity.action,time),entity.mirror,101,436);
        return;
      }
    }
    if(f.integrated&&style===0&&outfit==='traveler'&&(entity.action?.spec||entity.dash||entity.hitUntil>time||!entity.hp)){
      if(entity.action?.resolved)time=Math.max(time,entity.action.impact);
      const authored=duelCel(entity,time,sample,true);
      if(authored.name&&ready(asset(authored.name))){
        drawDuelActor(ctx,entity,f,appearance,clock,animated,time,sample);
        return;
      }
    }
    let track=f.reconstruct&&style===0&&outfit==='traveler'
      ?reconstructedHeroCel(entity,time,f.outcome,!!f.target):heroCombatCel(entity,time,f.outcome,!!f.target);
    let img=track?heroAtlas(style,outfit,track.atlas):null;
    if(track?.atlas==='-benchmark'&&!ready(img)){
      track=heroCombatCel(entity,time,f.outcome,!!f.target);
      img=track?heroAtlas(style,outfit,track.atlas):null;
    }
    if(img&&ready(img)){
      shadow(ctx,27,7,.82);
      pose(ctx,img,'hero',track.frame,entity.face.x<0,f.reconstruct?98:undefined,track.atlas==='-benchmark'?400:0);
    }else{
      const gait=f.outcome==='victory'?'meditate':entity.dash||entity.move&&entity.running?'run':entity.move?'walk':'idle';
      drawActor(ctx,style,entity.face,entity.move?sample.gait:animated?clock:0,gait,{outfit,localLight:.24});
    }
  }else{
    const name=groveEnemies[entity.id].art;
    const motion=foeCombatCel(entity,time,sample.gait,fallAge,animated,f.reconstruct||f.integrated);
    if(f.integrated&&entity.id==='wraith'&&motion.life&&entity.move&&ready(asset('wraith-polish-stride'))){
      shadow(ctx,entity.radius*.90,entity.radius*.23,.76);
      const frame=(entity.rear?4:0)+Math.floor(sample.gait/(Math.PI/2))%4;
      pose(ctx,asset('wraith-polish-stride'),entity.id,frame,entity.mirror,121,400);
      return;
    }
    const rear=f.integrated&&motion.attack&&entity.rear&&['wolf','wraith'].includes(entity.id)&&ready(asset(name+'-rear-attacks'));
    const suffix=motion.run?'-benchmark':motion.attack?rear?'-rear-attacks':'-attacks':motion.life?'-life':motion.fall?'-fall':motion.motion?'-stride':'';
    const cel=asset(name+suffix);
    const hasCel=ready(cel);
    const img=hasCel?cel:asset(name);
    if(detail.graphics)graphicsShadow(ctx,false,detail.full);
    else shadow(ctx,entity.radius*1.4,9,.84);
    const frame=hasCel?motion.frame:entity.wind?2:!entity.hp||entity.hit>time?1:0;
    if(!f.reconstruct&&!f.integrated&&animated&&entity.recoil){
      const scale=Math.max(0,1-(f.time-entity.recoil.at)/.12)*entity.recoil.force;
      ctx.translate(entity.recoil.face.x*scale,entity.recoil.face.y*scale*.72);
    }
    pose(ctx,img,entity.id,frame,entity.mirror??(entity.face.x>0),undefined,hasCel&&rear?400:0);
  }
}
function prop(ctx,entity,hero,graphics){
  const img=scenery(entity.art);
  if(!ready(img))return;
  const h=entity.w*img.naturalHeight/img.naturalWidth;
  shadow(ctx,entity.r*1.4,entity.r*.46,.58);
  if(entity.y>hero.y&&Math.abs(hero.x-entity.x)<entity.w*.35&&entity.y-hero.y<h*.79){
    ctx.globalAlpha=graphics?1-.60*clamp((1-Math.abs(hero.x-entity.x)/(entity.w*.35))*2,0,1)*
      clamp((1-(entity.y-hero.y)/(h*.79))*3,0,1):.40;
  }
  ctx.drawImage(img,-entity.w/2,-h,entity.w,h);
}
function enemyHealth(ctx,foe,f,position){
  const w=foe.radius<30?60:76;
  const y=position.y-(cell[foe.id][2]-12);
  const selected=f.target===foe.id;
  if (!selected&&!foe.wind&&foe.hp===foe.maxHp&&metric(foe,f.hero)>168)return;
  ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.textBaseline='bottom';
  ctx.strokeStyle='#14201b';ctx.lineWidth=3;ctx.strokeText(groveEnemies[foe.id].name,position.x,y);
  ctx.fillStyle=selected?'#f6e1a5':'#f8f4de';ctx.fillText(groveEnemies[foe.id].name,position.x,y);
  ctx.fillStyle='#191e18';ctx.fillRect(position.x-w/2,y+4,w,5);
  ctx.fillStyle=selected?'#f39269':'#ca756c';ctx.fillRect(position.x-w/2+1,y+5,(w-2)*foe.hp/foe.maxHp,3);
}
export function drawGrove(ctx,width,height,camera,f,appearance,vfx,clock,detail){
  const {scale,left,top}=camera;
  ctx.fillStyle='#132820';ctx.fillRect(0,0,width,height);
  ctx.save();ctx.translate(left,top);ctx.scale(scale,scale);
  const sample=detail.sample??(entity=>entity);
  drawArenaGround(ctx,clock,detail);
  if(detail.graphics)graphicsDepth(ctx,detail.full);
  if(!detail.spots){
    if(detail.marks)detail.marks(ctx,f,sample);
    else {groundMarks(ctx,f,sample);spellMarks(ctx,f,detail.aim,detail);}
  }
  if(detail.full&&detail.animated){
    for(const ghost of vfx.filter(v=>v.kind==='afterimage')){
      ctx.save();ctx.translate(ghost.x,ghost.y);
      ctx.globalAlpha=.24*Math.max(0,1-(clock-ghost.stamp)/.24);
      if(detail.graphics){ctx.globalAlpha*=.60;drawGraphicsRobe(ctx,graphicsGhost(ghost.face),ghost.face.x<0,detail,true);}
      else if(appearance.outfit==='swordrobe')pose(ctx,swordArt('world'),'hero',7,ghost.face.x<0,101,swordCell.w,3);
      else pose(ctx,heroAtlas(appearance.style,appearance.outfit,'-defense'),'hero',0,ghost.face.x<0);
      ctx.restore();
    }
  }
  const heroFoot=f.reconstruct||detail.graphics?sample(f.hero):null;
  const corpses=foe=>f.duel?f.time-foe.fallenAt<1.32:vfx.some(v=>v.kind==='defeat'&&v.id===foe.id);
  const units=[...groveTrees,...(detail.spots??[]),...f.foes.filter(foe=>foe.hp||corpses(foe)),f.hero];
  const layers=units.map(entity=>({entity,position:sample(entity)}));
  for(const {entity,position} of layers.sort((a,b)=>a.position.y-b.position.y)){
    const groundX=position.x*scale+left,groundY=position.y*scale+top;
    if(groundX<-260*scale||groundX>width+260*scale||groundY<0||groundY>height+280*scale)continue;
    ctx.save();ctx.translate(position.x,position.y);
    if(typeof entity.known==='boolean')drawEncounter(ctx,entity,metric(entity,f.hero)<100,clock,detail);
    else if(entity.art){
      const ground=heroFoot??f.hero;
      if(!detail.reconstruction||!depthProp(ctx,entity,ground))prop(ctx,entity,ground,detail.graphics);
    }
    else{
      const fall=!entity.hp&&entity!==f.hero?vfx.find(v=>v.kind==='defeat'&&v.id===entity.id):null;
      const fallAge=fall?clock-fall.stamp:undefined;
      if(fall&&!f.duel)ctx.globalAlpha=Math.min(1,Math.max(.08,(.92-fallAge)*2.5));
      if(f.duel&&!entity.hp&&entity!==f.hero)ctx.globalAlpha=clamp((1.32-f.time+entity.fallenAt)/.32,0,1);
      if(heroFoot&&entity!==f.hero&&position.y>heroFoot.y&&position.y-heroFoot.y<45&&Math.abs(position.x-heroFoot.x)<36){
        ctx.globalAlpha*=.70;
      }
      (detail.actor??actor)(ctx,entity,f,appearance,clock,detail.animated,detail.poseTime?.(entity)??f.time,position,fallAge,detail);
    }
    ctx.restore();
  }
  if(!detail.spots)rootedMarks(ctx,f,detail.animated?clock:0,sample);
  for(const foe of f.foes)if(foe.hp)enemyHealth(ctx,foe,f,sample(foe));
  if(!detail.spots){
    detail.duelEffects?.(ctx,f,vfx,clock,sample,detail.animated,detail.full);
    combatEffects(ctx,f,vfx,clock,detail);
  }
  detail.debug?.(ctx,f,sample);
  ctx.restore();
  if(!detail.overview){
    let cached=f.reconstruct?vignettes.get(ctx):null;
    const vw=Math.round(width),vh=Math.round(height);
    if(!cached||cached.vw!==vw||cached.vh!==vh){
      const gradient=ctx.createRadialGradient(width*.50,height*.46,Math.min(width,height)*.30,width*.50,height*.46,Math.max(width,height)*.68);
      gradient.addColorStop(0,'#111d1600');gradient.addColorStop(1,'#0b1a16ad');
      cached={vw,vh,gradient};
      if(f.reconstruct)vignettes.set(ctx,cached);
    }
    ctx.fillStyle=cached.gradient;ctx.fillRect(0,0,width,height);
  }
}
