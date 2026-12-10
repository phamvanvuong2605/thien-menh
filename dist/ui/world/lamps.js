// Ngọn Đèn: vị trí và cách vẽ những ngọn đèn đá người chơi thắp trong Thôn Khởi Nguyên.
// Vị trí sinh tất định dọc hai bên đường đá, lan dần từ khu tu luyện của Người giữ đèn ra cổng.
import {paths} from './terrain.js';
import {project,props,tileAt} from './layout.js';
import {pool} from './lighting.js';
import {phases} from './climate.js';
import {LAMP_SLOTS} from '../../game/tu-hanh.js';

const ORIGIN={x:16.6,y:16.6};
function segDist(p,a,b){
  const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1;
  const t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/l));
  return Math.hypot(p.x-(a[0]+dx*t),p.y-(a[1]+dy*t));
}
const offRoad=p=>paths.every(path=>{
  for(let i=1;i<path.points.length;i++)if(segDist(p,path.points[i-1],path.points[i])<path.width/172+.32)return false;
  return true;
});
const clear=p=>offRoad(p)&&tileAt(p.x,p.y)==='ground'&&tileAt(p.x+.3,p.y)==='ground'&&tileAt(p.x,p.y+.3)==='ground'&&
  props.every(o=>Math.hypot(o.x-p.x,o.y-p.y)>(o.r||.35)+.45);
let cached=null;
export function lampSlots(){
  if(cached)return cached;
  const candidates=[];
  paths.forEach((path,pi)=>{
    const tiles=path.width/86; // nửa bề rộng đường theo đơn vị ô, cộng lề
    for(let i=1;i<path.points.length;i++){
      const [ax,ay]=path.points[i-1],[bx,by]=path.points[i];
      const len=Math.hypot(bx-ax,by-ay),steps=Math.max(1,Math.round(len/1.0));
      const nx=-(by-ay)/len,ny=(bx-ax)/len;
      for(let k=0;k<=steps;k++){
        const f=k/steps,x=ax+(bx-ax)*f,y=ay+(by-ay)*f;
        for(const side of [1,-1]){
          for(const extra of [0,.4,.85]){const off=.42+tiles*.5+extra;
          candidates.push({x:x+nx*off*side,y:y+ny*off*side,pi});}
        }
      }
    }
  });
  const chosen=[];
  candidates.filter(clear).sort((a,b)=>Math.hypot(a.x-ORIGIN.x,a.y-ORIGIN.y)-Math.hypot(b.x-ORIGIN.x,b.y-ORIGIN.y))
    .forEach(c=>{if(chosen.length<LAMP_SLOTS&&chosen.every(o=>Math.hypot(o.x-c.x,o.y-c.y)>1.15))chosen.push(c);});
  cached=chosen.map(({x,y})=>({x:Math.round(x*100)/100,y:Math.round(y*100)/100}));
  return cached;
}

// Đèn đá thấp: bệ, thân, hộc lửa có cửa, mái cong, chóp. Vẽ tại chân đèn (gốc tọa độ).
export function drawLantern(ctx,{lit,energy=1,phase='day',time=0,flare=0,scale=1}){
  const night=phases[phase]?.lamps??.3;
  const flick=1+.06*Math.sin(time*6.3+energy*9)+.04*Math.sin(time*11.7+energy*3);
  const glow=lit?Math.min(1,(.45+night*.55)*flick+flare*.6):0;
  const grad=(x0,x1,a,b)=>{const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
  ctx.save();ctx.scale(scale,scale);
  // bóng đổ mềm
  ctx.fillStyle='rgba(16,24,22,.34)';ctx.beginPath();ctx.ellipse(3,1,16,5.2,0,0,Math.PI*2);ctx.fill();
  // bệ hai tầng
  ctx.fillStyle=grad(-12,12,'#8c8574','#4f4b42');
  ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(12,0);ctx.lineTo(10,-4.5);ctx.lineTo(-10,-4.5);ctx.closePath();ctx.fill();
  ctx.fillStyle=grad(-9,9,'#9b937f','#5b574c');ctx.fillRect(-8.5,-7,17,2.6);
  // thân trụ
  ctx.fillStyle=grad(-4,4,'#958d79','#4e4a41');ctx.fillRect(-4,-20,8,13);
  ctx.fillStyle='rgba(98,116,72,.55)';ctx.fillRect(-4,-10,3.5,3);ctx.fillRect(1,-17,2,2);
  // đế hộc lửa
  ctx.fillStyle=grad(-9.5,9.5,'#a69d88','#5a564b');ctx.fillRect(-9.5,-23.2,19,3.2);
  // hộc lửa
  ctx.fillStyle=grad(-8,8,'#8f8774','#4a463e');ctx.fillRect(-8,-35,16,11.8);
  if(lit){
    ctx.fillStyle='rgba(255,'+Math.round(190+40*glow)+','+Math.round(100+50*glow)+','+(.6+.4*glow)+')';
    ctx.fillRect(-4.6,-32.6,9.2,7.6);
    ctx.fillStyle='rgba(255,248,214,'+(.55+.45*glow)+')';
    ctx.beginPath();ctx.ellipse(0,-28.4,1.7,2.9+.4*Math.sin(time*9+energy),0,0,Math.PI*2);ctx.fill();
    // ánh lửa hắt lên mép hộc
    ctx.fillStyle='rgba(255,196,110,'+(.25*glow)+')';ctx.fillRect(-8,-24.6,16,1.4);
  }else{
    ctx.fillStyle='#24231f';ctx.fillRect(-4.6,-32.6,9.2,7.6);
  }
  // mái cong
  ctx.fillStyle=grad(-14,14,'#5d594f','#33312b');
  ctx.beginPath();ctx.moveTo(-14.5,-34.6);ctx.quadraticCurveTo(-8,-36.6,-6,-41.4);ctx.lineTo(6,-41.4);ctx.quadraticCurveTo(8,-36.6,14.5,-34.6);
  ctx.lineTo(12,-34);ctx.lineTo(-12,-34);ctx.closePath();ctx.fill();
  if(lit){ctx.fillStyle='rgba(255,200,120,'+(.32*glow)+')';ctx.fillRect(-12,-35,24,1.2);}
  ctx.fillStyle='rgba(104,124,76,.6)';ctx.beginPath();ctx.moveTo(-6,-41.4);ctx.lineTo(6,-41.4);ctx.lineTo(4.2,-39.2);ctx.lineTo(-4.2,-39.2);ctx.closePath();ctx.fill();
  // chóp
  ctx.fillStyle=grad(-3,3,'#a39b86','#5a564b');ctx.beginPath();ctx.ellipse(0,-43.6,3,3.2,0,0,Math.PI*2);ctx.fill();
  ctx.restore();
  if(lit){
    const g=Math.min(1.6,(.32+night*.95)*flick+flare);
    ctx.save();ctx.globalCompositeOperation='screen';
    pool(ctx,0,-29*scale,24*scale*(1+flare*.8),20*scale*(1+flare*.8),'#ffc46b',.3*g);
    pool(ctx,0,2,38*scale*(1+flare*.6),12*scale,'#ffb45a',.24*g*(.35+night));
    if(flare>0)pool(ctx,0,-29*scale,52*scale*flare,44*scale*flare,'#fff1c2',.38*flare);
    ctx.restore();
  }
}
