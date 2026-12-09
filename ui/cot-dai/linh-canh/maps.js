// MD3a.1 · Bản đồ của mảnh xương cho WebGL: độ cao, mặt nạ và phát sáng.
// Vẽ bằng Canvas 2D từ dữ liệu (lỗ, vết nứt, Chân Văn), rồi shader tự chiếu sáng nên mọi rãnh khắc đều có bóng thật.
import {crackShape,glyphStrokes,hash,random} from '../../../game/cot-dai.js';
import {OUTLINE,SLOTS} from '../altar.js';

export const MAP_W=512,MAP_H=640;
export const UNIT=MAP_H*0.8; // chiều cao xương 1.0 = 512 px trên bản đồ
const CX=MAP_W/2,CY=MAP_H/2;
const P=(x,y)=>[CX+x*UNIT,CY+y*UNIT];
const ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);

function canvas(){
  const c=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(MAP_W,MAP_H):Object.assign(document.createElement('canvas'),{width:MAP_W,height:MAP_H});
  return c;
}
function outline(ctx,mirror){
  const pts=OUTLINE.map(([x,y])=>P(mirror?-x:x,y)),n=pts.length;
  ctx.beginPath();
  for(let i=0;i<n;i++){
    const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n];
    const a=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],b=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2];
    if(!i)ctx.moveTo(...a);
    ctx.quadraticCurveTo(p1[0],p1[1],b[0],b[1]);
  }
  ctx.closePath();
}
function polyline(ctx,pts,progress=1){
  const total=pts.length-1,end=progress*total;
  ctx.beginPath();ctx.moveTo(...pts[0]);
  let last=pts[0];
  for(let i=1;i<=total;i++){
    if(i<=end){ctx.lineTo(...pts[i]);last=pts[i];continue;}
    const f=end-(i-1);
    if(f>0){last=[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f];ctx.lineTo(...last);}
    break;
  }
  return last;
}
// Vị trí lỗ i trên mặt đang xem, theo tọa độ chuẩn hóa của xương.
export const slotOf=(i,front)=>{const [x,y]=SLOTS[i]??SLOTS.at(-1);return [front?-x:x,y];};

// Thân xương dùng chung cho cả hai mặt: chỉ phụ thuộc mặt (gờ sống ở mặt sau) và ngày (thớ, lỗ chân xương).
const baseCache=new Map();
// MD3a.2: bản đồ độ cao vẽ tay (assets/cot-dai/xuong-cao.webp, cùng UV) cho mặt sau có gờ.
// Không gọi thì giữ vòm thủ tục như MD3a.1. Mặt trước vẫn dựng riêng (đã mài phẳng).
let paintedHeight=null;
export function setPaintedHeight(image){paintedHeight=image;baseCache.clear();}
function baseHeight(front,seed){
  const key=front+':'+seed+':'+Boolean(paintedHeight);
  if(baseCache.has(key))return baseCache.get(key);
  const c=canvas(),x=c.getContext('2d');
  x.fillStyle='#000';x.fillRect(0,0,MAP_W,MAP_H);
  // vòm: mép mỏng, giữa dày
  x.filter='blur(22px)';x.fillStyle='rgb(120,120,120)';outline(x,front);x.fill();
  x.globalCompositeOperation='lighter';
  x.filter='blur(60px)';x.fillStyle='rgb(95,95,95)';outline(x,front);x.fill();
  x.filter='blur(3px)';x.fillStyle='rgb(26,26,26)';outline(x,front);x.fill();
  if(!front&&paintedHeight){
    x.globalCompositeOperation='source-over';x.filter='none';x.globalAlpha=0.9;
    x.drawImage(paintedHeight,0,0,MAP_W,MAP_H);x.globalAlpha=1;
  }else if(!front){
    // gờ sống xương bả vai chạy chéo
    x.filter='blur(9px)';x.strokeStyle='rgb(70,70,70)';x.lineWidth=UNIT*0.05;x.lineCap='round';
    x.beginPath();x.moveTo(...P(-0.02,0.42));x.quadraticCurveTo(...P(-0.05,0),...P(0.36,-0.25));x.stroke();
  }else{
    // mặt trước đã mài phẳng: một mặt phẳng rộng ở giữa
    x.filter='blur(30px)';x.fillStyle='rgb(18,18,18)';x.beginPath();x.ellipse(...P(0,-0.08),UNIT*0.24,UNIT*0.3,0,0,Math.PI*2);x.fill();
  }
  // thớ và lỗ chân xương
  x.filter='blur(1px)';x.globalCompositeOperation='source-over';
  const rand=random(seed^0x9e37);
  x.filter='blur(2px)';
  for(let i=0;i<26;i++){
    const [px,py]=P((rand()-0.5)*0.7,-0.45+rand()*0.5),l=(0.25+rand()*0.35)*UNIT,bend=(rand()-0.5)*0.2*UNIT;
    x.strokeStyle=`rgba(0,0,0,${0.03+rand()*0.03})`;x.lineWidth=2+rand()*3;
    x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+bend,py+l*0.5,px+bend*0.3-(px-CX)*0.25,py+l);x.stroke();
  }
  x.filter='blur(1px)';
  for(let i=0;i<60;i++){
    const [px,py]=P((rand()-0.5)*0.75,(rand()-0.5)*0.95);
    x.fillStyle=`rgba(0,0,0,${0.05+rand()*0.08})`;x.beginPath();x.arc(px,py,0.6+rand()*1.1,0,Math.PI*2);x.fill();
  }
  // mẻ mép
  x.globalCompositeOperation='destination-out';x.filter='blur(2px)';
  for(let i=0;i<8;i++){
    const [ox,oy]=OUTLINE[Math.floor(rand()*OUTLINE.length)],[px,py]=P(front?-ox:ox,oy);
    if(oy>0.4)continue;
    x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.arc(px,py,UNIT*(0.01+rand()*0.015),0,Math.PI*2);x.fill();
  }
  x.globalCompositeOperation='source-over';x.filter='none';
  if(baseCache.size>24)baseCache.delete(baseCache.keys().next().value);
  baseCache.set(key,c);
  return c;
}

// Dựng bản đồ. o: {face(0|1), drill, reveal, glyph, heating, heat, tier, flash, t}
export function buildMaps(bone,o,out){
  const front=o.face>=0.5,seed=hash(bone.day);
  out??={height:canvas(),mask:canvas(),emit:canvas()};
  // --- mặt nạ ---
  const m=out.mask.getContext('2d');
  m.clearRect(0,0,MAP_W,MAP_H);m.fillStyle='#000';m.fillRect(0,0,MAP_W,MAP_H);
  m.fillStyle='#fff';outline(m,front);m.fill();
  // --- độ cao ---
  const h=out.height.getContext('2d');
  h.globalCompositeOperation='source-over';h.filter='none';
  h.drawImage(baseHeight(front,seed),0,0);
  const e=out.emit.getContext('2d');
  e.globalCompositeOperation='source-over';e.filter='none';
  e.fillStyle='#000';e.fillRect(0,0,MAP_W,MAP_H);
  e.globalCompositeOperation='lighter';
  // mạch ngọc theo bậc Căn cốt
  if(o.tier>=2){
    const rand=random(seed);
    e.strokeStyle=`rgba(0,${40+o.tier*22},0,1)`;e.lineWidth=2.2;e.filter='blur(1.5px)';
    for(let i=0;i<(o.tier-1)*3;i++){
      let [x,y]=P((rand()-0.5)*0.5,(rand()-0.5)*0.7);
      e.beginPath();e.moveTo(x,y);
      for(let k=0;k<5;k++){x+=(rand()-0.5)*0.09*UNIT;y+=(0.04+rand()*0.04)*UNIT;e.lineTo(x,y);}
      e.stroke();
    }
    e.filter='none';
  }
  if(bone.rest){
    e.strokeStyle='rgb(0,0,150)';e.lineWidth=3;e.filter='blur(2px)';
    for(let k=0;k<3;k++){
      e.beginPath();
      for(let i=0;i<=40;i++){const [x,y]=P(-0.36+i/40*0.72,-0.05+k*0.09+Math.sin(i*0.5+k+(o.t??0)*0.6)*0.015);i?e.lineTo(x,y):e.moveTo(x,y);}
      e.stroke();
    }
    e.filter='none';
  }
  if(front)paintFront(bone,o,h,e);else paintBack(bone,o,h,e);
  e.globalCompositeOperation='source-over';h.filter='none';e.filter='none';
  return out;
}

function paintBack(bone,o,h,e){
  bone.holes.forEach((hole,i)=>{
    const drilled=o.drill?.[i]??1;
    if(drilled<=0)return;
    const [x,y]=P(...slotOf(i,false)),r=UNIT*0.048*ease(drilled);
    // xém quanh lỗ đã nung: độ cao giữ nguyên, chỉ ghi vào kênh phát sáng tối (không phát), nên vẽ vào height một vành lõm nhẹ
    if(hole.cracks.length){h.filter='blur(10px)';h.fillStyle='rgba(0,0,0,.18)';h.beginPath();h.arc(x,y,r*2.2,0,Math.PI*2);h.fill();}
    // cặp toản (bầu dục sâu) và chước (tròn nông)
    h.filter='blur(2.5px)';
    for(const [ox,oy,a,b,depth] of [[0,0,r*0.62,r*1.25,0.85],[r*1.05,r*0.15,r*0.55,r*0.55,0.6]]){
      h.fillStyle=`rgba(0,0,0,${depth*0.6})`;h.beginPath();h.ellipse(x+ox,y+oy,a*1.25,b*1.2,0,0,Math.PI*2);h.fill();
      h.fillStyle=`rgba(0,0,0,${depth})`;h.beginPath();h.ellipse(x+ox,y+oy,a*0.8,b*0.8,0,0,Math.PI*2);h.fill();
    }
    if(hole.seeded){
      // vòng mệnh từ khắc mảnh quanh lỗ
      h.filter='blur(0.6px)';h.strokeStyle='rgba(0,0,0,.35)';h.lineWidth=1.6;h.setLineDash([5,6]);
      h.beginPath();h.ellipse(x+r*0.5,y,r*2.1,r*2,0,0,Math.PI*2);h.stroke();h.setLineDash([]);
      if(hole.fulfilled){e.strokeStyle='rgb(90,60,0)';e.lineWidth=2.4;e.filter='blur(1.5px)';e.beginPath();e.ellipse(x+r*0.5,y,r*2.1,r*2,0,0,Math.PI*2);e.stroke();e.filter='none';}
    }
    if(o.heating===i){
      const k=0.3+o.heat*0.7;
      const g=e.createRadialGradient(x,y,0,x,y,r*(2+o.heat*4));
      g.addColorStop(0,`rgba(255,0,0,${k})`);g.addColorStop(0.4,`rgba(${Math.round(200*k)},0,0,1)`);g.addColorStop(1,'rgba(0,0,0,0)');
      e.fillStyle=g;e.beginPath();e.arc(x,y,r*(2+o.heat*4),0,Math.PI*2);e.fill();
      // vân nhiệt lan theo phút
      const rand=random(hash(bone.day)+i);
      e.strokeStyle=`rgb(${Math.round(160*k)},0,0)`;e.lineWidth=1.6;
      for(let j=0;j<3+Math.floor(o.heat*10);j++){
        const a=rand()*Math.PI*2,l=r*(1.5+rand()*3*o.heat);
        e.beginPath();e.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*1.2);e.lineTo(x+Math.cos(a+0.25)*l,y+Math.sin(a+0.25)*l);e.stroke();
      }
    }
  });
}

function paintFront(bone,o,h,e){
  bone.holes.forEach((hole,i)=>{
    if(!hole.cracks.length)return;
    const [x,y]=P(...slotOf(i,true));
    h.filter='blur(4px)';h.fillStyle='rgba(0,0,0,.35)';h.beginPath();h.ellipse(x,y,UNIT*0.02,UNIT*0.026,0,0,Math.PI*2);h.fill();
    hole.cracks.forEach((crack,k)=>{
      const shape=crackShape(crack);
      const reveal=o.reveal?.[crack.id]??1;
      if(reveal<=0)return;
      const spread=(k-(hole.cracks.length-1)/2)*0.35,L=UNIT*0.5;
      const cos=Math.cos(spread),sin=Math.sin(spread);
      const tf=([a,b])=>[x+(a*cos-b*sin)*L,y+(a*sin+b*cos)*L];
      const trunk=shape.trunk.map(tf),p=ease(reveal);
      const width=3.2+shape.length*3.2;
      h.lineCap='round';h.lineJoin='round';
      h.filter='blur(1.2px)';h.strokeStyle='rgba(0,0,0,.55)';h.lineWidth=width*2.2;polyline(h,trunk,p);h.stroke();
      h.filter='blur(0.4px)';h.strokeStyle='rgba(0,0,0,.95)';h.lineWidth=width*0.8;polyline(h,trunk,p);h.stroke();
      for(const branch of shape.branches){
        const bp=Math.max(0,(p-0.45)/0.55);if(bp<=0)continue;
        const pts=branch.points.map(tf);
        h.filter='blur(0.5px)';h.strokeStyle='rgba(0,0,0,.85)';h.lineWidth=branch.jade?3.4:2.6;polyline(h,pts,bp);h.stroke();
        if(branch.jade){e.filter='blur(1px)';e.strokeStyle='rgb(0,255,0)';e.lineWidth=3;polyline(e,pts,bp);e.stroke();e.filter='none';}
      }
      // ánh sáng lọt qua khe khi vừa nứt, mũi nứt nóng đỏ khi đang chạy
      const flash=reveal<1?1:Math.max(0,o.flash??0);
      if(flash>0){
        e.filter='blur(1px)';e.strokeStyle=`rgba(0,0,255,${flash})`;e.lineWidth=width*0.9;e.lineCap='round';polyline(e,trunk,p);e.stroke();e.filter='none';
      }
      if(reveal<1){
        const tip=polyline(h,trunk,p);
        const g=e.createRadialGradient(tip[0],tip[1],0,tip[0],tip[1],UNIT*0.05);
        g.addColorStop(0,'rgba(255,0,255,1)');g.addColorStop(1,'rgba(0,0,0,0)');
        e.fillStyle=g;e.beginPath();e.arc(tip[0],tip[1],UNIT*0.05,0,Math.PI*2);e.fill();
      }
    });
  });
  // Chân Văn khắc chìm và phát sáng
  const glyphs=[];
  if(bone.chanThoi)glyphs.push('thoi');
  if(bone.chanChuong)glyphs.push('chuong');
  glyphs.forEach((kind,i)=>{
    const alpha=Math.min(1,o.glyph?.[kind]??1);
    if(alpha<=0)return;
    const [gx,gy]=P(0.2-i*0.07,0.27+i*0.09),size=UNIT*0.035;
    for(const [[a,b],[c,d]] of glyphStrokes(hash(bone.day),kind)){
      h.filter='blur(0.6px)';h.strokeStyle=`rgba(0,0,0,${0.7*alpha})`;h.lineWidth=3;h.lineCap='round';
      h.beginPath();h.moveTo(gx+a*size,gy+b*size);h.lineTo(gx+c*size,gy+d*size);h.stroke();
      e.filter='blur(1px)';e.strokeStyle=kind==='thoi'?`rgba(0,255,0,${alpha})`:`rgba(255,180,0,${alpha})`;e.lineWidth=3;
      e.beginPath();e.moveTo(gx+a*size,gy+b*size);e.lineTo(gx+c*size,gy+d*size);e.stroke();
    }
  });
  h.filter='none';e.filter='none';
}
