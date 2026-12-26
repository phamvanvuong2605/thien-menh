import {elderProbe} from '../world/elder-probe.js';
import {paintStoneTrace} from '../van-dao-stone-trail.js';
import {groveSize,metric} from '../../game/grove-map.js';
import {trailCrossing,trailProps,trailWater,trailWaypoints} from '../../game/trail-layout.js';
import {drawActor,loadActors} from '../world/actors.js';
import {picture,ready,scenery} from '../world/artwork.js';
import {pool,shadow} from '../world/lighting.js';
import {drawEncounter} from './encounter-art.js';

const mapImage=()=>picture('/assets/grove/trail.webp');
export function warmTrail({style,outfit}){
  const required=[mapImage(),...trailProps.map(prop=>scenery(prop.art)),...loadActors(style,outfit)];
  return [...new Set(required)];
}

function waterLight(ctx,clock,animated){
  if(trailWater.length<3)return;
  ctx.save();
  ctx.beginPath();
  trailWater.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.clip();
  ctx.beginPath();
  for(const polygon of [trailWater,trailCrossing]){
    polygon.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();
  }
  ctx.clip('evenodd');
  for(let i=0;i<16;i++){
    const t=((animated?clock*.051:0)+i/16)%1;
    const y=120+t*650;
    const x=350+Math.sin(t*5.6+i*.7)*92;
    ctx.strokeStyle='rgba(184,229,220,'+(.06+.055*Math.sin(t*19)**2)+')';
    ctx.lineWidth=1.45;
    ctx.beginPath();ctx.moveTo(x-19,y);ctx.quadraticCurveTo(x,y+5,x+16,y-1);ctx.stroke();
  }
  ctx.restore();
}

function paintProp(ctx,prop,hero,clock,{full,animated}){
  const img=scenery(prop.art);
  if(!ready(img))return;
  const width=prop.w,height=width*img.naturalHeight/img.naturalWidth;
  const rise=prop.y-hero.y;
  const fade=rise>0&&rise<height*.85&&Math.abs(prop.x-hero.x)<width*.40;
  shadow(ctx,width*.25,Math.max(5,width*.075),prop.opacity*.44);
  ctx.globalAlpha=fade?prop.opacity*.30:prop.opacity;
  if(prop.flip)ctx.scale(-1,1);
  if(full&&animated&&prop.art==='bamboo')ctx.transform(1,0,Math.sin(clock*1.3+prop.x)*.016,1,0,0);
  ctx.drawImage(img,-width/2,-height,width,height);
}
function air(ctx,clock,animated){
  const wind=animated?Math.sin(clock*.24)*19:0;
  const {bank,terrace,herbs}=trailWaypoints;
  pool(ctx,bank.x+4+wind,bank.y-45,115,29,'#afcfc7',.20);
  pool(ctx,terrace.x-18,terrace.y-23,108,26,'#b1bfad',.17);
  pool(ctx,herbs.x+12-wind,herbs.y-14,133,39,'#cedcb1',.18);
}
function paintReceivingCloth(ctx,wet){
  ctx.save();ctx.translate(-17,1);
  shadow(ctx,13,4,.62);
  ctx.beginPath();ctx.moveTo(-13,-5);ctx.lineTo(5,-9);ctx.lineTo(12,-4);ctx.lineTo(3,0);ctx.lineTo(-10,-2);ctx.closePath();
  ctx.fillStyle=wet?'#566c61':'#a79775';ctx.fill();ctx.lineWidth=.9;ctx.strokeStyle='#373e32';ctx.stroke();
  ctx.beginPath();ctx.moveTo(-7,-4);ctx.lineTo(5,-7);ctx.moveTo(-3,-2);ctx.lineTo(8,-5);
  ctx.strokeStyle=wet?'#88a195':'#c9b690';ctx.stroke();
  ctx.restore();
}
function probeContact(ctx,item,probe){
  ctx.save();
  ctx.beginPath();
  trailWater.forEach(([x,y],i)=>i?ctx.lineTo(x-item.x,y-item.y):ctx.moveTo(x-item.x,y-item.y));
  ctx.closePath();ctx.clip();
  // Mirror the sole-anchored lean applied to the actor and cane below.
  ctx.beginPath();ctx.ellipse(probe.tip.x+probe.tip.y*probe.reach*.075,probe.tip.y+.45,6,1.9,0,0,Math.PI*2);
  ctx.lineWidth=.9;ctx.strokeStyle='#a6d1c0aa';ctx.stroke();
  ctx.restore();
}
export function drawTrail(ctx,width,height,camera,hero,appearance,spots,clock,detail,reader=null){
  const base=mapImage();
  ctx.fillStyle='#192a22';ctx.fillRect(0,0,width,height);
  ctx.save();ctx.translate(camera.left,camera.top);ctx.scale(camera.scale,camera.scale);
  if(ready(base))ctx.drawImage(base,0,0,groveSize.width,groveSize.height);
  if(detail.full){
    waterLight(ctx,clock,detail.animated);
    const {rise,herbs}=trailWaypoints;
    pool(ctx,rise.x+19,rise.y-24,124,60,'#f0d18d',.12);
    pool(ctx,herbs.x+20,herbs.y-42,141,66,'#e8efb1',.14);
    air(ctx,clock,detail.animated);
  }
  const present=spots.filter(spot=>metric(spot,hero)<220);
  const layers=[...trailProps,...present,hero,...(reader?[reader]:[])].sort((a,b)=>a.y-b.y);
  for(const item of layers){
    const sx=item.x*camera.scale+camera.left,sy=item.y*camera.scale+camera.top;
    if(sx<-220*camera.scale||sx>width+220*camera.scale||sy<0||sy>height+240*camera.scale)continue;
    ctx.save();ctx.translate(item.x,item.y);
    if(item.reader)item.reader.draw(ctx,'trail','day',
      sx>26*camera.scale&&sx<width-26*camera.scale&&sy>68*camera.scale&&sy<height-2);
    else if(item.receiving){
      // Use the real cane and its matching hand. He never holds a second
      // book at the bank. This loop is not an action, trigger, or water result.
      const probe=elderProbe(clock,detail.animated);
      paintReceivingCloth(ctx,item.received);
      if(probe.contact)probeContact(ctx,item,probe);
      ctx.save();
      // Weight sinks toward the water without moving either sole or the
      // cane's contact with his original gripping hand.
      ctx.transform(1,0,.075*probe.reach,1,0,0);
      drawActor(ctx,item.style,{x:-1,y:1},0,'idle',
        {phase:'dawn',localLight:.19,village:true,elderProbe:probe.angle});
      ctx.restore();
    }else if(item===hero){
      const pose=hero.move?hero.running?'run':'walk':hero.meditating?'meditate':'idle';
      const localLight=metric(hero,trailWaypoints.herbs)<130?.31:.20;
      drawActor(ctx,appearance.style,hero.face,hero.move?hero.gait:detail.animated?clock:0,pose,
        {outfit:appearance.outfit,localLight});
    }else if(item.stone)paintStoneTrace(ctx,item,detail,clock);
    else if(typeof item.known==='boolean')drawEncounter(ctx,item,metric(item,hero)<86,clock,detail);
    else paintProp(ctx,item,hero,clock,detail);
    ctx.restore();
  }
  ctx.restore();
}
