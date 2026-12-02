// MD3a · Họa sư Cốt Đài: đài đá, xương bả vai hai mặt, lỗ khoét, nhiệt nung, vết nứt và Chân Văn.
// Toàn bộ là hình thủ tục từ dữ liệu, nên mỗi mảnh xương là độc nhất. Tranh vẽ có thể thay sau.
import {crackShape,glyphStrokes,hash,random} from '../../game/cot-dai.js';

// Đường viền xương bả vai đã gọt (tọa độ chuẩn hóa, cao 1): bản rộng phía trên, cổ xương ở dưới cắm vào đài sen.
const RAW=[[-0.34,-0.43],[-0.19,-0.49],[0.0,-0.46],[0.19,-0.50],[0.35,-0.43],[0.40,-0.26],[0.36,-0.06],[0.30,0.12],[0.20,0.27],[0.11,0.36],[0.09,0.44],[0.12,0.50],[-0.12,0.50],[-0.09,0.44],[-0.11,0.36],[-0.22,0.25],[-0.32,0.08],[-0.38,-0.12],[-0.40,-0.30]];
// Chia nhỏ và rung mép để thành mép xương mẻ tự nhiên (cố định, không đổi theo khung hình).
export const OUTLINE=(()=>{
  const rand=random(31),out=[];
  RAW.forEach((p,i)=>{
    const q=RAW[(i+1)%RAW.length];
    for(let k=0;k<3;k++){
      const f=k/3,j=i>=9&&i<=12?0:(rand()-0.5)*0.016;
      out.push([p[0]+(q[0]-p[0])*f+j,p[1]+(q[1]-p[1])*f+j*0.6]);
    }
  });
  return out;
})();
// Vị trí lỗ ở mặt sau (tránh gờ sống xương); mặt trước là ảnh gương.
export const SLOTS=[[-0.17,-0.30],[0.14,-0.33],[-0.21,-0.08],[0.19,-0.12],[-0.10,0.12],[0.10,0.10]];
const C={bone:'#efe4c8',boneShade:'#cdbb95',boneDeep:'#9d8763',groove:'#4b3824',ember:'#ffb44a',fire:'#ff7a1f',jade:'#7cf0c4',jadeDeep:'#2f9d7c',gold:'#e8c77f'};

function smoothPath(ctx,pts){
  const n=pts.length;
  ctx.beginPath();
  for(let i=0;i<n;i++){
    const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n];
    const a=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],b=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2];
    if(i===0)ctx.moveTo(a[0],a[1]);
    ctx.quadraticCurveTo(p1[0],p1[1],b[0],b[1]);
  }
  ctx.closePath();
}
const scaled=(pts,S)=>pts.map(([x,y])=>[x*S,y*S]);
const ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);

export class Particles{
  constructor(){this.list=[];}
  add(p){if(this.list.length<260)this.list.push({age:0,...p});}
  step(dt){
    for(const p of this.list){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g??0)*dt;p.vx*=1-(p.drag??0)*dt;}
    this.list=this.list.filter(p=>p.age<p.life);
  }
  draw(ctx){
    for(const p of this.list){
      const k=1-p.age/p.life;
      ctx.globalAlpha=Math.max(0,k)*(p.alpha??1);
      ctx.fillStyle=p.color;
      if(p.glow){ctx.shadowColor=p.color;ctx.shadowBlur=p.glow;}
      ctx.beginPath();ctx.arc(p.x,p.y,p.size*(p.shrink?k:1),0,Math.PI*2);ctx.fill();
      ctx.shadowBlur=0;
    }
    ctx.globalAlpha=1;
  }
}

// Nền: đêm sương lam, núi xa, hai đèn lồng, cánh hoa rơi. Vẽ sẵn vào bộ đệm theo kích thước.
function paintBackdrop(w,h,tier){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');
  const sky=x.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#0d1c1d');sky.addColorStop(0.55,'#14302c');sky.addColorStop(1,'#0a1513');
  x.fillStyle=sky;x.fillRect(0,0,w,h);
  const moon=x.createRadialGradient(w*0.78,h*0.16,0,w*0.78,h*0.16,h*0.5);
  moon.addColorStop(0,'rgba(220,240,225,.28)');moon.addColorStop(1,'rgba(220,240,225,0)');
  x.fillStyle=moon;x.fillRect(0,0,w,h);
  const rand=random(7);
  for(const [layer,color,base,amp] of [[0,'#17322e',0.42,0.16],[1,'#122824',0.52,0.12],[2,'#0e201d',0.62,0.08]]){
    x.fillStyle=color;x.beginPath();x.moveTo(0,h);
    for(let i=0;i<=24;i++){
      const px=i/24*w,peak=Math.sin(i*0.9+layer*2)*0.5+Math.sin(i*0.37+layer)*0.5;
      x.lineTo(px,h*(base-amp*(0.5+peak*0.5)-rand()*0.02));
    }
    x.lineTo(w,h);x.closePath();x.fill();
    const mist=x.createLinearGradient(0,h*(base-0.05),0,h*(base+0.12));
    mist.addColorStop(0,'rgba(170,215,200,0)');mist.addColorStop(0.5,'rgba(170,215,200,.07)');mist.addColorStop(1,'rgba(170,215,200,0)');
    x.fillStyle=mist;x.fillRect(0,h*(base-0.05),w,h*0.17);
  }
  // Mái hiên và cột đình gợi Khu tu luyện.
  x.fillStyle='#0b1715';
  for(const px of [0.16,0.84]){x.fillRect(w*px-w*0.012,h*0.12,w*0.024,h*0.66);}
  x.beginPath();x.moveTo(w*0.06,h*0.15);x.quadraticCurveTo(w*0.5,h*0.06,w*0.94,h*0.15);x.lineTo(w*0.94,h*0.12);x.quadraticCurveTo(w*0.5,h*0.02,w*0.06,h*0.12);x.fill();
  // Ánh hồn văn trên nền theo căn cốt.
  if(tier>1){
    const g=x.createRadialGradient(w/2,h*0.55,0,w/2,h*0.55,h*0.6);
    g.addColorStop(0,`rgba(124,240,196,${0.025*tier})`);g.addColorStop(1,'rgba(124,240,196,0)');
    x.fillStyle=g;x.fillRect(0,0,w,h);
  }
  return c;
}

function paintLantern(ctx,x,y,s,t,reduced){
  const flick=reduced?1:0.85+Math.sin(t*7+x)*0.08+Math.sin(t*13+y)*0.05;
  const g=ctx.createRadialGradient(x,y,0,x,y,s*3.2);
  g.addColorStop(0,`rgba(255,190,110,${0.38*flick})`);g.addColorStop(1,'rgba(255,190,110,0)');
  ctx.fillStyle=g;ctx.fillRect(x-s*3.2,y-s*3.2,s*6.4,s*6.4);
  ctx.strokeStyle='#2a1c12';ctx.lineWidth=Math.max(1,s*0.06);ctx.beginPath();ctx.moveTo(x,y-s*1.6);ctx.lineTo(x,y-s*0.7);ctx.stroke();
  ctx.fillStyle=`rgba(255,196,120,${0.85*flick})`;
  ctx.beginPath();ctx.ellipse(x,y,s*0.5,s*0.7,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#3a2415';ctx.fillRect(x-s*0.55,y-s*0.78,s*1.1,s*0.14);ctx.fillRect(x-s*0.55,y+s*0.64,s*1.1,s*0.14);
}

// Đài đá: ba bậc, vành khắc hoa văn mây, vòng ngọc khảm sáng theo căn cốt, hốc than trước mặt.
function paintAltar(ctx,cx,cy,W,t,o){
  const tiers=[[1,0.22,'#2c3a36','#1a2523'],[0.78,0.16,'#34433e','#202c29'],[0.58,0.12,'#3d4c46','#26332f']];
  let y=cy;
  for(const [k,hk,top,side] of tiers){
    const rx=W*k/2,ry=rx*0.22,hgt=W*hk*0.32;
    ctx.fillStyle=side;
    ctx.beginPath();ctx.ellipse(cx,y+hgt,rx,ry,0,0,Math.PI);ctx.lineTo(cx-rx,y);ctx.ellipse(cx,y,rx,ry,0,Math.PI,0,true);ctx.closePath();ctx.fill();
    // hồi văn khắc trên vành, viền chỉ vàng mờ
    ctx.strokeStyle='rgba(200,180,130,.16)';ctx.lineWidth=Math.max(1,W*0.0025);
    const n=18,u=hgt*0.18;
    for(let i=1;i<n;i++){
      const a=Math.PI*(i/n),px=cx-Math.cos(a)*rx*0.97,py=y+Math.sin(a)*ry+hgt*0.5,sq=u*(0.55+Math.sin(a)*0.45);
      ctx.strokeRect(px-sq,py-sq,sq*2,sq*2);ctx.strokeRect(px-sq*0.45,py-sq*0.45,sq*0.9,sq*0.9);
    }
    ctx.strokeStyle='rgba(227,195,135,.22)';
    ctx.beginPath();ctx.ellipse(cx,y+hgt*0.12,rx,ry,0,0.05,Math.PI-0.05);ctx.stroke();
    ctx.beginPath();ctx.ellipse(cx,y+hgt*0.88,rx,ry,0,0.05,Math.PI-0.05);ctx.stroke();
    const g=ctx.createLinearGradient(0,y-ry,0,y+ry);g.addColorStop(0,top);g.addColorStop(1,side);
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,y,rx,ry,0,0,Math.PI*2);ctx.fill();
    y-=hgt*0.92;
  }
  // vòng ngọc khảm trên mặt đài
  const rx=W*0.58/2*0.86,ry=rx*0.22,glow=0.25+o.tier*0.12+o.heat*0.25;
  ctx.save();
  ctx.shadowColor=C.jade;ctx.shadowBlur=W*0.02*glow;
  ctx.strokeStyle=`rgba(124,240,196,${Math.min(0.85,glow)})`;ctx.lineWidth=Math.max(1.5,W*0.005);
  ctx.beginPath();ctx.ellipse(cx,y+(cy-y)*0.08+W*0.02,rx,ry,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
  // hốc than nung
  const hx=cx,hy=cy+W*0.075,hr=W*0.07;
  ctx.fillStyle='#120d0a';ctx.beginPath();ctx.ellipse(hx,hy,hr,hr*0.32,0,0,Math.PI*2);ctx.fill();
  const heat=0.25+o.heat*0.75,flick=o.reduced?1:0.9+Math.sin(t*9)*0.06+Math.sin(t*17)*0.04;
  const coal=ctx.createRadialGradient(hx,hy,0,hx,hy,hr);
  coal.addColorStop(0,`rgba(255,170,70,${0.9*heat*flick})`);coal.addColorStop(0.5,`rgba(220,80,20,${0.55*heat})`);coal.addColorStop(1,'rgba(120,30,10,0)');
  ctx.fillStyle=coal;ctx.beginPath();ctx.ellipse(hx,hy,hr*0.92,hr*0.28,0,0,Math.PI*2);ctx.fill();
  return {top:y+(cy-y)*0.08+W*0.02,coal:[hx,hy]};
}


// Đài sen đá ngọc giữ cổ xương: lớp sau vẽ trước xương, lớp trước vẽ sau.
function paintLotus(ctx,cx,top,S,o,front){
  const petals=front?[-0.5,-0.18,0.18,0.5]:[-0.72,-0.34,0,0.34,0.72];
  const pw=S*0.11,ph=S*(front?0.15:0.19),base=top+S*0.035;
  for(const k of petals){
    const x=cx+k*S*0.24,lean=k*0.55;
    ctx.save();ctx.translate(x,base);ctx.rotate(lean);
    const g=ctx.createLinearGradient(0,-ph,0,0);
    g.addColorStop(0,front?'#3f7d69':'#2c5a4c');g.addColorStop(1,front?'#1d3a32':'#142a24');
    ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(0,-ph);ctx.quadraticCurveTo(pw*0.9,-ph*0.55,pw*0.55,0);ctx.lineTo(-pw*0.55,0);ctx.quadraticCurveTo(-pw*0.9,-ph*0.55,0,-ph);ctx.fill();
    ctx.strokeStyle=`rgba(227,195,135,${front?0.6:0.35})`;ctx.lineWidth=Math.max(1,S*0.004);ctx.stroke();
    ctx.strokeStyle=`rgba(124,240,196,${0.15+o.tier*0.07})`;ctx.beginPath();ctx.moveTo(0,-ph*0.85);ctx.lineTo(0,-ph*0.1);ctx.stroke();
    ctx.restore();
  }
  if(front){
    const g=ctx.createLinearGradient(0,base-S*0.02,0,base+S*0.03);
    g.addColorStop(0,'#35463f');g.addColorStop(1,'#1b2622');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,base,S*0.2,S*0.035,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(227,195,135,.45)';ctx.lineWidth=Math.max(1,S*0.004);ctx.stroke();
  }
}

// Vân xương: sợi ngọc nhạt trong thớ xương, dày lên theo bậc căn cốt.
function paintVeins(ctx,S,tier,alpha,seed){
  if(tier<2)return;
  const rand=random(seed);
  ctx.save();
  ctx.strokeStyle=`rgba(124,240,196,${0.10+tier*0.05})`;ctx.lineWidth=Math.max(0.8,S*0.0035);
  ctx.shadowColor=C.jade;ctx.shadowBlur=S*0.01*alpha;
  for(let i=0;i<(tier-1)*3;i++){
    let x=(rand()-0.5)*0.5*S,y=(rand()-0.5)*0.7*S;
    ctx.beginPath();ctx.moveTo(x,y);
    for(let k=0;k<4;k++){x+=(rand()-0.5)*0.09*S;y+=0.05*S+rand()*0.04*S;ctx.lineTo(x,y);}
    ctx.stroke();
  }
  ctx.restore();
}

function boneSurface(ctx,S,front,seed){
  const pts=scaled(OUTLINE,S);
  smoothPath(ctx,pts);
  const g=ctx.createLinearGradient(-S*0.4,-S*0.5,S*0.35,S*0.5);
  g.addColorStop(0,front?'#f7eed6':'#e9dcbc');g.addColorStop(0.55,front?C.bone:'#dccca7');g.addColorStop(1,front?C.boneShade:'#bfa982');
  ctx.fillStyle=g;ctx.fill();
  ctx.save();ctx.clip();
  // gờ sống xương chạy chéo (mặt sau) hoặc mặt phẳng mài bóng (mặt trước)
  if(!front){
    ctx.lineCap='round';
    ctx.strokeStyle='rgba(120,95,60,.24)';ctx.lineWidth=S*0.034;
    ctx.beginPath();ctx.moveTo(-S*0.02,S*0.42);ctx.quadraticCurveTo(-S*0.04,S*0.0,S*0.36,-S*0.24);ctx.stroke();
    ctx.strokeStyle='rgba(255,250,235,.45)';ctx.lineWidth=S*0.009;
    ctx.beginPath();ctx.moveTo(-S*0.035,S*0.40);ctx.quadraticCurveTo(-S*0.055,-S*0.01,S*0.35,-S*0.26);ctx.stroke();
  }else{
    const shine=ctx.createRadialGradient(-S*0.1,-S*0.2,0,-S*0.1,-S*0.2,S*0.5);
    shine.addColorStop(0,'rgba(255,252,240,.4)');shine.addColorStop(1,'rgba(255,252,240,0)');
    ctx.fillStyle=shine;ctx.fillRect(-S,-S,2*S,2*S);
  }
  // độ dày: mép xương tối và ấm dần ra ngoài
  ctx.strokeStyle=front?'rgba(150,115,70,.28)':'rgba(130,95,55,.38)';ctx.lineWidth=S*0.07;
  smoothPath(ctx,pts);ctx.stroke();
  ctx.strokeStyle='rgba(120,85,45,.25)';ctx.lineWidth=S*0.025;ctx.stroke();
  // lỗ chân xương
  const pore=random(seed^0x51ed);
  ctx.fillStyle='rgba(120,95,60,.22)';
  for(let i=0;i<60;i++){ctx.beginPath();ctx.arc((pore()-0.5)*0.75*S,(pore()-0.5)*0.95*S,S*(0.0015+pore()*0.002),0,Math.PI*2);ctx.fill();}
  // thớ xương
  const rand=random(seed^0x9e37);
  ctx.strokeStyle='rgba(140,115,80,.13)';ctx.lineWidth=Math.max(0.6,S*0.0025);
  for(let i=0;i<26;i++){
    const x=(rand()-0.5)*0.7*S,y=(rand()-0.5)*0.9*S,l=(0.04+rand()*0.08)*S;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+l*0.3,y+l);ctx.stroke();
  }
  ctx.restore();
  smoothPath(ctx,pts);
  ctx.strokeStyle='rgba(90,70,45,.55)';ctx.lineWidth=Math.max(1,S*0.006);ctx.stroke();
}

function polyline(ctx,pts,progress){
  const total=pts.length-1,end=progress*total;
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  let last=pts[0];
  for(let i=1;i<=total;i++){
    if(i<=end){ctx.lineTo(pts[i][0],pts[i][1]);last=pts[i];}
    else{const f=end-(i-1);if(f>0){last=[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f];ctx.lineTo(last[0],last[1]);}break;}
  }
  return last;
}

function paintGlyph(ctx,x,y,size,seed,kind,alpha){
  ctx.save();
  ctx.translate(x,y);
  const color=kind==='thoi'?C.jade:C.gold;
  ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.lineWidth=Math.max(1,size*0.16);ctx.lineCap='round';
  ctx.shadowColor=color;ctx.shadowBlur=size*0.8;
  for(const [[a,b],[c,d]] of glyphStrokes(seed,kind)){ctx.beginPath();ctx.moveTo(a*size,b*size);ctx.lineTo(c*size,d*size);ctx.stroke();}
  ctx.restore();
}

// Vẽ một mảnh xương ở (0,0) với chiều cao S. face: 0 = mặt sau, 1 = mặt trước.
export function paintBone(ctx,bone,S,o){
  const front=o.face>=0.5;
  const seed=hash(bone.day);
  ctx.save();
  ctx.scale(Math.max(0.04,Math.abs(Math.cos(Math.PI*o.face))),1);
  // bóng đổ mềm
  ctx.save();ctx.translate(S*0.03,S*0.04);ctx.globalAlpha=0.35;smoothPath(ctx,scaled(OUTLINE,S));ctx.fillStyle='#000';ctx.filter=o.lite?'none':`blur(${Math.round(S*0.02)}px)`;ctx.fill();ctx.restore();
  boneSurface(ctx,S,front,seed);
  ctx.save();smoothPath(ctx,scaled(OUTLINE,S));ctx.clip();
  paintVeins(ctx,S,o.tier,1,seed);
  if(bone.rest)paintRest(ctx,S,o.t,o.reduced);
  if(front)paintFront(ctx,bone,S,o);else paintBack(ctx,bone,S,o);
  ctx.restore();
  ctx.restore();
}

function paintRest(ctx,S,t,reduced){
  ctx.save();
  ctx.strokeStyle='rgba(150,215,220,.55)';ctx.lineWidth=Math.max(1,S*0.006);
  ctx.shadowColor='#a8e6ee';ctx.shadowBlur=S*0.015;
  for(let k=0;k<3;k++){
    ctx.beginPath();
    for(let i=0;i<=40;i++){
      const x=(-0.36+i/40*0.72)*S,y=(-0.05+k*0.09)*S+Math.sin(i*0.5+k+(reduced?0:t*0.6))*S*0.015;
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.globalAlpha=0.7-k*0.18;ctx.stroke();
  }
  ctx.restore();
}

function paintBack(ctx,bone,S,o){
  bone.holes.forEach((hole,i)=>{
    const [nx,ny]=SLOTS[i]??SLOTS.at(-1),x=nx*S,y=ny*S,r=S*0.05;
    const drilled=o.drill?.[i]??1;
    if(drilled<=0)return;
    const burnt=hole.cracks.length;
    if(burnt){
      const scorch=ctx.createRadialGradient(x,y,r*0.6,x,y,r*2.2);
      scorch.addColorStop(0,'rgba(90,50,20,.55)');scorch.addColorStop(1,'rgba(90,50,20,0)');
      ctx.fillStyle=scorch;ctx.beginPath();ctx.arc(x,y,r*2.2,0,Math.PI*2);ctx.fill();
    }
    const rr=r*ease(drilled);
    // cặp toản (hố bầu dục) và chước (hố tròn) như cách khoét giáp cốt thật
    for(const [ox,oy,a,b] of [[0,0,rr*0.62,rr*1.25],[rr*1.05,rr*0.15,rr*0.55,rr*0.55]]){
      const pit=ctx.createRadialGradient(x+ox-a*0.2,y+oy-b*0.3,a*0.1,x+ox,y+oy,Math.max(a,b));
      pit.addColorStop(0,'#3a2a18');pit.addColorStop(0.7,'#6b5436');pit.addColorStop(1,'#a8916a');
      ctx.fillStyle=pit;ctx.beginPath();ctx.ellipse(x+ox,y+oy,a,b,0,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='rgba(255,248,230,.6)';ctx.lineWidth=Math.max(0.8,S*0.004);
      ctx.beginPath();ctx.ellipse(x+ox,y+oy,a,b,0,Math.PI*0.05,Math.PI*0.95);ctx.stroke();
    }
    if(hole.seeded){
      ctx.strokeStyle=hole.fulfilled?'rgba(232,199,127,.85)':'rgba(232,199,127,.45)';ctx.lineWidth=Math.max(1,S*0.005);
      ctx.setLineDash([S*0.008,S*0.01]);ctx.beginPath();ctx.ellipse(x+rr*0.5,y,rr*2.0,rr*1.9,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    }
    if(o.heating===i){
      const k=0.35+o.heat*0.65,pulse=o.reduced?1:0.85+Math.sin(o.t*4)*0.15;
      const g=ctx.createRadialGradient(x,y,0,x,y,r*(2.2+o.heat*2.5));
      g.addColorStop(0,`rgba(255,220,140,${0.95*k*pulse})`);g.addColorStop(0.35,`rgba(255,140,40,${0.6*k})`);g.addColorStop(1,'rgba(200,60,10,0)');
      ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*(2.2+o.heat*2.5),0,Math.PI*2);ctx.fill();
      // vân nhiệt lan theo phút
      ctx.strokeStyle=`rgba(255,170,70,${0.5*k})`;ctx.lineWidth=Math.max(0.8,S*0.004);
      const rand=random(hash(bone.day)+i);
      for(let j=0;j<3+Math.floor(o.heat*9);j++){
        const a=rand()*Math.PI*2,l=r*(1.5+rand()*2.5*o.heat);
        ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*1.2);ctx.lineTo(x+Math.cos(a+0.2)*l,y+Math.sin(a+0.2)*l);ctx.stroke();
      }
      ctx.globalCompositeOperation='source-over';
    }
  });
}

function paintFront(ctx,bone,S,o){
  bone.holes.forEach((hole,i)=>{
    const [nx,ny]=SLOTS[i]??SLOTS.at(-1),x=-nx*S,y=ny*S;
    if(hole.cracks.length){
      ctx.fillStyle='rgba(110,70,35,.5)';ctx.beginPath();ctx.ellipse(x,y,S*0.022,S*0.028,0,0,Math.PI*2);ctx.fill();
    }
    hole.cracks.forEach((crack,k)=>{
      const shape=crackShape(crack);
      const reveal=o.reveal?.[crack.id]??1;
      if(reveal<=0)return;
      const spread=(k-(hole.cracks.length-1)/2)*0.35;
      ctx.save();ctx.translate(x,y);ctx.rotate(spread);
      const L=S*0.34;
      const trunk=shape.trunk.map(([a,b])=>[a*L,b*L]);
      const p=ease(reveal);
      // rãnh tối + mép sáng
      ctx.lineCap='round';ctx.lineJoin='round';
      ctx.save();ctx.shadowColor='rgba(60,35,15,.6)';ctx.shadowBlur=S*0.01;ctx.strokeStyle=C.groove;ctx.lineWidth=Math.max(1.4,S*0.011*(0.6+shape.length*0.6));
      polyline(ctx,trunk,p);ctx.stroke();ctx.restore();
      ctx.strokeStyle='rgba(255,250,235,.5)';ctx.lineWidth=Math.max(0.6,S*0.003);
      ctx.save();ctx.translate(S*0.004,S*0.002);polyline(ctx,trunk,p);ctx.stroke();ctx.restore();
      for(const branch of shape.branches){
        const pts=branch.points.map(([a,b])=>[a*L,b*L]);
        const bp=Math.max(0,(p-0.45)/0.55);
        if(bp<=0)continue;
        if(branch.jade){
          ctx.save();ctx.shadowColor=C.jade;ctx.shadowBlur=S*0.03;ctx.strokeStyle=C.jade;ctx.lineWidth=Math.max(1.2,S*0.007);
          polyline(ctx,pts,bp);ctx.stroke();ctx.restore();
        }else{
          ctx.strokeStyle=C.groove;ctx.lineWidth=Math.max(0.8,S*0.005);polyline(ctx,pts,bp);ctx.stroke();
        }
      }
      // mũi nứt nóng khi đang khai
      if(reveal<1){
        const tip=polyline(ctx,trunk,p);
        const g=ctx.createRadialGradient(tip[0],tip[1],0,tip[0],tip[1],S*0.05);
        g.addColorStop(0,'rgba(255,230,160,.95)');g.addColorStop(1,'rgba(255,140,40,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(tip[0],tip[1],S*0.05,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    });
  });
  // Chân Văn bên cạnh vết nứt
  const glyphs=[];
  if(bone.chanThoi)glyphs.push('thoi');
  if(bone.chanChuong)glyphs.push('chuong');
  glyphs.forEach((kind,i)=>{
    const alpha=o.glyphReveal?.[kind]??1;
    if(alpha>0)paintGlyph(ctx,S*(0.2-i*0.05),S*(0.28+i*0.1),S*0.035,hash(bone.day),kind,Math.min(1,alpha));
  });
}

export function createAltar(canvas,{reduced=false}={}){
  const ctx=canvas.getContext('2d');
  const particles=new Particles();
  let backdrop=null,size='',shake=0;
  const view={x:0,y:0,S:0,top:0,coal:[0,0]};
  function resize(tier){
    const dpr=Math.min(2,window.devicePixelRatio||1);
    const w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));
    const key=w+'x'+h+':'+tier;
    if(key===size)return;
    size=key;canvas.width=w;canvas.height=h;
    backdrop=paintBackdrop(w,h,tier);
  }
  // Điểm trên mặt xương (để phát hạt): trả tọa độ canvas của lỗ i trên mặt hiện tại.
  const holePoint=(i,front)=>{const [nx,ny]=SLOTS[i]??SLOTS.at(-1);return [view.x+(front?-nx:nx)*view.S,view.y+ny*view.S];};
  function burst(kind,i,front){
    const [x,y]=holePoint(i,front),S=view.S;
    if(reduced)return;
    if(kind==='drill')for(let k=0;k<14;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*0.6,vy:-Math.random()*S*0.4,g:S*1.4,life:0.7,size:S*0.006,color:'#f1e7cc',shrink:true});
    if(kind==='ember')particles.add({x:view.coal[0]+(Math.random()-0.5)*S*0.12,y:view.coal[1],vx:(Math.random()-0.5)*S*0.05,vy:-S*(0.15+Math.random()*0.2),life:1.6,size:S*0.004,color:'#ffb050',glow:S*0.02,shrink:true});
    if(kind==='crack'){
      shake=1;
      for(let k=0;k<26;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*1.1,vy:(Math.random()-0.8)*S*0.8,g:S*1.6,drag:1.5,life:0.9,size:S*(0.004+Math.random()*0.006),color:k%3?'#f4ead0':'#ffc070',shrink:true});
    }
    if(kind==='jade')for(let k=0;k<22;k++){const a=Math.random()*Math.PI*2;particles.add({x,y,vx:Math.cos(a)*S*0.35,vy:Math.sin(a)*S*0.35-S*0.1,drag:2,life:1.4,size:S*0.005,color:'#9ff5d4',glow:S*0.03,shrink:true});}
  }
  function frame(t,dt,o){
    resize(o.tier);
    const w=canvas.width,h=canvas.height;
    particles.step(dt);
    shake=Math.max(0,shake-dt*3.5);
    ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(backdrop,0,0);
    const sx=reduced?0:(Math.random()-0.5)*shake*w*0.01,sy=reduced?0:(Math.random()-0.5)*shake*w*0.01;
    ctx.translate(sx,sy);
    const W=Math.min(w*0.86,h*1.25),cx=w/2,cy=h*0.8;
    paintLantern(ctx,w*0.16,h*0.3,h*0.035,t,reduced);
    paintLantern(ctx,w*0.84,h*0.3,h*0.035,t,reduced);
    const altar=paintAltar(ctx,cx,cy,W,t,o);
    view.coal=altar.coal;
    const S=Math.min(h*0.56,w*0.62);
    const bob=reduced?0:Math.sin(t*1.1)*S*0.004;
    view.x=cx;view.y=altar.top-S*0.47+bob;view.S=S;
    paintLotus(ctx,cx,altar.top,S,o,false);
    // hào quang sau xương: hổ phách khi nung, ngọc khi đã thành
    const halo=ctx.createRadialGradient(view.x,view.y,S*0.1,view.x,view.y,S*0.75);
    const amber=o.heat*0.35,jade=0.06+o.tier*0.035+(o.flash??0)*0.4;
    halo.addColorStop(0,`rgba(${Math.round(124+131*amber/(amber+jade))},${Math.round(240-70*amber/(amber+jade))},${Math.round(196-150*amber/(amber+jade))},${Math.min(0.6,amber+jade)})`);
    halo.addColorStop(1,'rgba(124,240,196,0)');
    ctx.fillStyle=halo;ctx.fillRect(view.x-S,view.y-S,2*S,2*S);
    ctx.save();ctx.translate(view.x,view.y);
    paintBone(ctx,o.bone,S,{...o,t,lite:reduced});
    ctx.restore();
    paintLotus(ctx,cx,altar.top,S,o,true);
    if(o.heat>0&&Math.random()<dt*(4+o.heat*14))burst('ember',0,false);
    ctx.globalCompositeOperation='lighter';particles.draw(ctx);ctx.globalCompositeOperation='source-over';
    ctx.setTransform(1,0,0,1,0,0);
  }
  return {frame,burst,view};
}

// Hình thu nhỏ cho Giáp Cốt Lục (mặt trước, tĩnh).
export function paintThumb(canvas,bone,tier){
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const w=Math.round(canvas.clientWidth*dpr)||64,h=Math.round(canvas.clientHeight*dpr)||80;
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  ctx.translate(w/2,h/2);
  paintBone(ctx,bone,h*0.9,{face:1,tier,t:0,reduced:true,lite:true});
}
