// Both layers share the existing workshop and resident, in world units.
// A working smith is (-68.8,-36.8) from the shop; add (+18,-29) for the metal.
// At the next visit, keep the stump planted regardless of where Đào walks.
import {picture,ready} from './artwork.js';
import {castShadow,pool,propImage,shadow} from './lighting.js';
import {phases,skies} from './climate.js';
const room=()=>picture('/assets/forge/scene/forge-building.webp');
const anvil=()=>picture('/assets/forge/scene/forge-anvil.webp');
export const forgeArt=()=>[room(),anvil()];
const W=250,H=696*W/780,x=9,y=-5;
const cx=-50.8,cy=-65.8,s=.145;
const fx=x+W*(563/780-.5),fy=y+H*(452/696-1);
const lx=x+W*(219/780-.5),ly=y+H*(332/696-1);
export function drawForgeFloor(ctx,{light,weather}){
  const rain=skies[weather].rain,img=room();
  if(!ready(img))return;
  ctx.save();ctx.translate(x,y);
  if(rain){
    ctx.save();ctx.beginPath();ctx.ellipse(0,2,W*.48,12,-.035,0,Math.PI*2);ctx.clip();
    ctx.globalAlpha=.12*rain;ctx.scale(1,-.26);
    ctx.drawImage(propImage(img,light),-W/2,-H,W,H);ctx.restore();
  }
  pool(ctx,0,-18,W*.49,42,'#30251c',.53);
  shadow(ctx,W*.39,12,.27);
  castShadow(ctx,img,W,light,weather);
  ctx.restore();
  ctx.save();ctx.globalCompositeOperation='screen';
  pool(ctx,fx+3,-8,84,19,'#ffab52',.14+.24*phases[light].lamps);
  pool(ctx,lx-10,-10,51,14,'#ffc877',.26*phases[light].lamps);
  ctx.restore();
}
export function drawForge(ctx,{light,time,active,weather}){
  const img=room();
  if(!ready(img))return;
  const t=active?time:0;
  ctx.drawImage(propImage(img,light),x-W/2,y-H,W,H);
  pool(ctx,cx+1,cy+36,28,9,'#291b17',.68);
  ctx.save();
  ctx.globalCompositeOperation='screen';
  const lamps=phases[light].lamps;
  const warmth=.45+.52*lamps;
  const breath=active?1+.11*Math.sin(t*5.3)+.06*Math.cos(t*12.5):1;
  pool(ctx,fx,fy,53,42,'#ff8532',warmth*.63*breath);
  pool(ctx,fx,fy,15,14,'#ffab45',warmth*.80*breath);
  pool(ctx,fx+1,fy+2,6,5,'#ffe6a4',.92*warmth*breath);
  pool(ctx,lx,ly,36,38,'#ff9646',.14+.39*lamps);
  pool(ctx,lx,ly,9,12,'#ffe795',.16+.64*lamps);
  pool(ctx,lx+12,ly+81,79,29,'#f99e49',.075+.31*lamps);
  if(active)for(let i=0;i<6;i++){
    const life=(t*.14+i/6)%1;
    const drift=life*(15+skies[weather].wind*27)+Math.sin(i+t*.85)*3;
    pool(ctx,x+W*.321+drift,y-H*.937-52*life,7+life*11,9+life*17,'#dcd8c5',.22*Math.sin(Math.PI*life));
  }
  ctx.restore();
}
export function drawForgeFront(ctx,{light,active,dao,talking,hit,workTime}){
  const img=anvil();
  if(!ready(img))return;
  ctx.drawImage(propImage(img,light),cx-149*s,cy-17*s,301*s,291*s);
  if(dao.pose!=='work'||talking)return;
  const age=workTime-1.68;
  const fire=active&&age>=0?Math.max(0,1-age/.68):0;
  ctx.save();ctx.translate(cx,cy);
  ctx.globalCompositeOperation='screen';
  pool(ctx,0,.4,18,5,'#ff7621',.5+fire*.4);
  ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-8.5,1.3);ctx.lineTo(7,-.1);
  ctx.strokeStyle=fire>.25?'#ffcf73':'#cb612d';ctx.lineWidth=1.8;ctx.stroke();
  if(hit)pool(ctx,0,0,13,10,'#ffb454',.81);
  if(fire)for(let i=0;i<8;i++){
    const n=age*(1.3+(i%3)*.24);
    const vx=(i%2?1:-1)*(7+i*4),vy=-23-(i*13%31);
    const px=n*vx,py=n*(vy+n*67);
    ctx.globalAlpha=fire;
    ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+vx*.046,py+(vy+n*134)*.046);
    ctx.strokeStyle=i%2?'#ffbd66':'#fff6b7';ctx.lineWidth=.9;ctx.stroke();
  }
  ctx.restore();
}
