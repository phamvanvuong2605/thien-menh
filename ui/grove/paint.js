import {statusTime} from '../../game/grove-status.js';
import {groveEnemies} from '../../game/content.js';
import {groveSize,groveTrees,metric} from '../../game/grove-map.js';
import {drawActor,loadActors} from '../world/actors.js';
import {picture,ready,scenery} from '../world/artwork.js';
import {pool,shadow} from '../world/lighting.js';
import {rootedMarks,spellMarks} from './spell-vfx.js';
import {combatEffects,groundMarks} from './vfx.js';

const heroNames=['teal','ink','amber'];
const asset=name=>picture('/assets/grove/'+name+'.webp');
const cell={hero:[280,364,106],wolf:[320,303,98],wraith:[320,303,134]};
const heroAtlas=(style,outfit,set='')=>asset(heroNames[style]+set+(outfit==='cultivator'?'-cultivator':''));
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));

export function warmGrove(style,outfit,peaceful=false){
  asset('forest');
  if(!peaceful){
    asset('wolf');asset('wraith');
    heroAtlas(style,outfit);heroAtlas(style,outfit,'-defense');heroAtlas(style,outfit,'-combo');heroAtlas(style,outfit,'-spells');
  }
  loadActors(style,outfit);
  for(const prop of groveTrees)scenery(prop.art);
}
export function groveCamera(width,height,hero,kick=0){
  const {width:w,height:h}=groveSize;
  const scale=Math.max(width/w,height/h,Math.min(.74,width/670));
  const left=clamp(width*.50-hero.x*scale,width-w*scale,0);
  const horizon=width>height*1.8?.78:.65;
  const top=clamp(height*horizon-hero.y*scale,height-h*scale,0);
  return {scale,left:left+kick,top};
}
function pose(ctx,img,type,frame,mirror){
  if(!ready(img))return false;
  const [w,h,high]=cell[type];
  const wide=high*w/h;
  ctx.save();
  if(mirror)ctx.scale(-1,1);
  ctx.drawImage(img,w*frame,0,w,h,-wide/2,-high+high*6/h,wide,high);
  ctx.restore();
  return true;
}
function actor(ctx,entity,f,appearance,clock,animated){
  const hero=entity===f.hero;
  if(hero){
    const {style,outfit}=appearance;
    const a=entity.action;
    const defense=f.outcome==='defeat'?3:entity.dash?0:entity.hit>f.time?2:statusTime(entity,'ward',f.time)>0&&!a&&!entity.move?1:null;
    const combo=a?.id==='strike'&&a.index>0&&defense===null;
    const spell=defense===null&&(a?.id==='leaf'||a?.id==='thunder'||a?.id==='frost');
    const base=a?(a.resolved?(a.id==='gale'?3:2):1):!entity.move&&f.target?0:null;
    const attack=spell?(a.id==='leaf'?Number(a.resolved):a.resolved?(a.id==='frost'?3:2):0):combo?(a.index-1)*2+Number(a.resolved):base;
    const frame=defense??attack;
    const img=frame===null?null:heroAtlas(style,outfit,defense!==null?'-defense':combo?'-combo':spell?'-spells':'');
    if(frame!==null&&f.outcome!=='victory'&&ready(img)){
      shadow(ctx,27,7,.82);
      pose(ctx,img,'hero',frame,entity.face.x<0);
    }else{
      const gait=f.outcome==='victory'?'meditate':entity.dash?'run':entity.move?'walk':'idle';
      drawActor(ctx,style,entity.face,entity.move?entity.gait:animated?clock:0,gait,{outfit,localLight:.24});
    }
  }else{
    const img=asset(entity.id);
    shadow(ctx,entity.id==='wolf'?35:44,9,.84);
    const frame=entity.hit>f.time?(!entity.hp?3:1):statusTime(entity,'stun',f.time)?1:entity.wind?2:entity.lunge>f.time?3:entity.move?Math.floor(entity.gait)%2:0;
    pose(ctx,img,entity.id,frame,entity.face.x>0);
  }
}
function prop(ctx,entity,hero){
  const img=scenery(entity.art);
  if(!ready(img))return;
  const h=entity.w*img.naturalHeight/img.naturalWidth;
  shadow(ctx,entity.r*1.4,entity.r*.46,.58);
  if(entity.y>hero.y&&Math.abs(hero.x-entity.x)<entity.w*.35&&entity.y-hero.y<h*.79)ctx.globalAlpha=.40;
  ctx.drawImage(img,-entity.w/2,-h,entity.w,h);
}
function enemyHealth(ctx,foe,f){
  const w=foe.id==='wolf'?56:72;
  const y=foe.y-(foe.id==='wolf'?85:122);
  const selected=f.target===foe.id;
  if (!selected&&!foe.wind&&foe.hp===foe.maxHp&&metric(foe,f.hero)>168)return;
  ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.textBaseline='bottom';
  ctx.strokeStyle='#14201b';ctx.lineWidth=3;ctx.strokeText(groveEnemies[foe.id].name,foe.x,y);
  ctx.fillStyle=selected?'#f6e1a5':'#f8f4de';ctx.fillText(groveEnemies[foe.id].name,foe.x,y);
  ctx.fillStyle='#191e18';ctx.fillRect(foe.x-w/2,y+4,w,5);
  ctx.fillStyle=selected?'#f39269':'#ca756c';ctx.fillRect(foe.x-w/2+1,y+5,(w-2)*foe.hp/foe.maxHp,3);
}
export function drawGrove(ctx,width,height,camera,f,appearance,vfx,clock,detail){
  const {scale,left,top}=camera;
  const {width:w,height:h}=groveSize;
  ctx.fillStyle='#132820';ctx.fillRect(0,0,width,height);
  ctx.save();ctx.translate(left,top);ctx.scale(scale,scale);
  const forest=asset('forest');
  if(ready(forest))ctx.drawImage(forest,0,0,w,h);
  if(detail.full){
    pool(ctx,906,259,218,105,'#ffeabc',.12);
    pool(ctx,298+(detail.animated?Math.sin(clock*.47)*26:0),314,286,57,'#b0d5c6',.17);
  }
  if(!detail.spots){groundMarks(ctx,f);spellMarks(ctx,f,detail.aim);}
  if(detail.full&&detail.animated){
    for(const ghost of vfx.filter(v=>v.kind==='afterimage')){
      ctx.save();ctx.translate(ghost.x,ghost.y);
      ctx.globalAlpha=.24*Math.max(0,1-(clock-ghost.stamp)/.24);
      pose(ctx,heroAtlas(appearance.style,appearance.outfit,'-defense'),'hero',0,ghost.face.x<0);
      ctx.restore();
    }
  }
  const units=[...groveTrees,...(detail.spots??[]),...f.foes.filter(foe=>foe.hp||vfx.some(v=>v.kind==='defeat'&&v.id===foe.id)),f.hero];
  for(const entity of units.sort((a,b)=>a.y-b.y)){
    ctx.save();ctx.translate(entity.x,entity.y);
    if(entity.id&&typeof entity.known==='boolean'){
      if(entity.node!=='helped'&&entity.art!=='quiet'){
        const img=picture('/assets/cinematic/'+entity.art+'.webp');
        if(ready(img)){
          const h=entity.art==='mist-herbs'?entity.node==='harvested'?24:38:82,w=h*img.naturalWidth/img.naturalHeight;
          shadow(ctx,23,6,.6);
          ctx.drawImage(img,-w/2,-h,w,h);
        }
      }
      if(metric(entity,f.hero)<100){
        ctx.strokeStyle='#e7c98b';ctx.lineWidth=1.6;
        ctx.beginPath();ctx.ellipse(0,0,22,8,0,0,Math.PI*2);ctx.stroke();
      }
    }
    else if(entity.art)prop(ctx,entity,f.hero);
    else{
      if (!entity.hp&&entity!==f.hero)ctx.globalAlpha=Math.max(.12,.85-(clock-vfx.find(v=>v.kind==='defeat'&&v.id===entity.id).stamp)*1.5);
      actor(ctx,entity,f,appearance,clock,detail.animated);
    }
    ctx.restore();
  }
  if(!detail.spots)rootedMarks(ctx,f,detail.animated?clock:0);
  for(const foe of f.foes)if(foe.hp)enemyHealth(ctx,foe,f);
  if(!detail.spots)combatEffects(ctx,f,vfx,clock,detail);
  ctx.restore();
  const vignette=ctx.createRadialGradient(width*.50,height*.46,Math.min(width,height)*.30,width*.50,height*.46,Math.max(width,height)*.68);
  vignette.addColorStop(0,'#111d1600');vignette.addColorStop(1,'#0b1a16ad');
  ctx.fillStyle=vignette;ctx.fillRect(0,0,width,height);
}
