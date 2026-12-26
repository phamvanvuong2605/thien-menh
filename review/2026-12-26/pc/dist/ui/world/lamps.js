// Ngọn Đèn: vị trí và cách vẽ những ngọn đèn đá người chơi thắp trong Thôn Khởi Nguyên.
// Vị trí sinh tất định dọc hai bên đường đá, lan dần từ khu tu luyện của Người giữ đèn ra cổng.
import {paths} from './terrain.js';
import {project,props,places,architecturalSupports,tileAt} from './layout.js';
import {pool,propImage,shadow} from './lighting.js';
import {picture,ready} from './artwork.js';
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
const visible=p=>{
  const a=project(p.x,p.y);
  return props.every(o=>{
    if(o.art==='steps')return true;
    const b=project(o.x,o.y),dx=b.x+(o.offsetX||0)-a.x,dy=b.y-a.y;
    const ratio=o.art==='garden'?.52:o.art==='rock'?.62:o.art==='spirit-tree'?.82:1.05;
    return dy<=0||dy+28>o.width*ratio||Math.abs(dx)>o.width*.40+7;
  })&&places.filter(q=>q.npc).every(q=>[q,...(q.patrol||[])].every(n=>Math.hypot(n.x-p.x,n.y-p.y)>.50));
};
const clear=p=>tileAt(p.x,p.y)==='ground'&&tileAt(p.x+.3,p.y)==='ground'&&tileAt(p.x,p.y+.3)==='ground'&&
  [...props,...architecturalSupports].every(o=>Math.hypot(o.x-p.x,o.y-p.y)>(o.r||.35)+.45);
let cached=null;
// Một hàng đèn đôi dọc con đường chính, từ sân đình ra tới cổng làng, hướng về Tây Lĩnh.
// Đèn sáng dần từ trong thôn ra phía cổng, như ánh sáng đi về phía núi.
export function lampSlots(){
  if(cached)return cached;
  const road=paths[0].points.slice().reverse().filter(([,y])=>y<=19); // đình → cổng
  const half=paths[0].width/172+.42;
  const length=[0];
  for(let i=1;i<road.length;i++)length.push(length[i-1]+Math.hypot(road[i][0]-road[i-1][0],road[i][1]-road[i-1][1]));
  const total=length.at(-1),pairs=LAMP_SLOTS/2,chosen=[];
  const at=d=>{
    let i=1;while(i<road.length-1&&length[i]<d)i++;
    const f=(d-length[i-1])/(length[i]-length[i-1]||1),[ax,ay]=road[i-1],[bx,by]=road[i];
    const len=Math.hypot(bx-ax,by-ay)||1;
    return {x:ax+(bx-ax)*f,y:ay+(by-ay)*f,nx:-(by-ay)/len,ny:(bx-ax)/len};
  };
  for(let k=0;k<pairs;k++){
    for(const side of [1,-1]){
      let placed=null;
      search:for(const needVisible of [true,false])for(const nudge of [0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.75,-1.75])for(const offset of [0,.25,.48,.7,-.10,.9]){
        const p=at(Math.min(total,Math.max(0,1.4+k*(total-2.4)/(pairs-1)+nudge)));
        const q={x:p.x+p.nx*(half+offset)*side,y:p.y+p.ny*(half+offset)*side};
        if(clear(q)&&(!needVisible||visible(q))&&chosen.every(o=>Math.hypot(o.x-q.x,o.y-q.y)>.9)){placed=q;break search;}
      }
      if(placed)chosen.push(placed);
    }
  }
  cached=chosen.map(({x,y})=>({x:Math.round(x*100)/100,y:Math.round(y*100)/100}));
  return cached;
}

// Đèn đá thấp: bệ, thân, hộc lửa có cửa, mái cong, chóp. Vẽ tại chân đèn (gốc tọa độ).
const paintedLamp=()=>picture('/assets/tan-sinh/architecture/lantern.webp');
export const lampArt=()=>[paintedLamp()];
export function drawLantern(ctx,{lit,energy=1,phase='day',time=0,flare=0,scale=1}){
  const night=phases[phase]?.lamps??.3;
  const flick=1+.06*Math.sin(time*6.3+energy*9)+.04*Math.sin(time*11.7+energy*3);
  const glow=lit?Math.min(1,(.45+night*.55)*flick+flare*.6):0;
  const img=paintedLamp();
  if(ready(img)){
    const h=58,w=h*img.naturalWidth/img.naturalHeight;
    // Window measured in the alpha-cropped master; keep flame inside stone.
    const cx=(.455-.5)*w,cy=(.394-1)*h;
    ctx.save();ctx.scale(scale,scale);shadow(ctx,w*.57,5.8,.50);
    ctx.drawImage(propImage(img,phase),-w/2,-h,w,h);
    if(lit){
      ctx.save();ctx.beginPath();ctx.rect(cx-w*.080,cy-h*.037,w*.160,h*.075);ctx.clip();
      ctx.fillStyle='#f6a043';ctx.fillRect(cx-w*.081,cy-h*.037,w*.162,h*.075);
      pool(ctx,cx,cy,4.3,4.8,'#ffe19a',.65+glow*.35);
      ctx.beginPath();ctx.ellipse(cx,cy+.5,1.25,2.15+.2*Math.sin(time*9+energy),0,0,Math.PI*2);ctx.fillStyle='#fff3ce';ctx.fill();ctx.restore();
      ctx.save();ctx.globalCompositeOperation='screen';
      pool(ctx,cx,cy,14+flare*12,12+flare*10,'#ffc16d',(.22+.45*night)*flick+flare*.24);
      pool(ctx,0,0,30,10,'#ffc46b',.22*night+.11*flare);ctx.restore();
    }
    ctx.restore();return;
  }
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
