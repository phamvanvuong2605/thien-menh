// MD1 · Bộ vẽ Bạch Cốt Binh trên Canvas 2D.
// Mỗi mảnh xương là một khối có bóng: gradient theo pháp tuyến màn hình, đầu khớp
// hai lồi cầu, đường sáng mép, vết nứt cố định theo hạt giống. Mọi phần (xương, vải,
// giáp, hồn hỏa) được gom thành primitive có độ sâu rồi sắp xếp, nên phối cảnh đúng
// ở mọi hướng mặt và trong mọi giai đoạn: lắp ghép, giao chiến, tan rã.
import {project,K,vec,clamp,hash} from '../../game/ma-dao/bone-rig.js';

export const LIGHT={x:0.55,y:-0.83};          // nắng chéo từ trên phải, khớp bóng trong tranh nền
export const SHADOW={x:-0.42,y:0.2};           // bóng đổ xuống trái trên mặt đất
const PAL={hi:'#f6eed8',mid:'#dccfae',lo:'#a69576',deep:'#62574a',line:'rgba(44,36,27,.78)',jade:'#8fe8c3'};

const mixHex=(a,b,t)=>{
  const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const A=p(a),B=p(b);return `rgb(${A.map((x,i)=>Math.round(x+(B[i]-x)*t)).join(',')})`;
};
// Bảng màu xương theo độ "sống": tro hóa khi tan rã
function palette(ash=0,glow=0){
  return {hi:mixHex(PAL.hi,'#9a978e',ash),mid:mixHex(PAL.mid,'#7d7a72',ash),lo:mixHex(PAL.lo,'#55534d',ash),
    deep:mixHex(PAL.deep,'#2f302c',ash),bounce:mixHex(PAL.lo,'#6fc9a4',glow*0.55*(1-ash))};
}

// ---------- Hình khối xương dài ----------
function boneGradient(ctx,A,n,w,pal,side){
  const g=ctx.createLinearGradient(A.x+n.x*w*side,A.y+n.y*w*side,A.x-n.x*w*side,A.y-n.y*w*side);
  g.addColorStop(0,pal.hi);g.addColorStop(0.32,pal.mid);g.addColorStop(0.78,pal.lo);g.addColorStop(1,pal.bounce);
  return g;
}
export function longBone(ctx,A,B,w1,w2,pal,seed=0,opt={}){
  const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy);
  if(L<0.6){ctx.beginPath();ctx.arc(A.x,A.y,Math.max(w1,w2)*0.5,0,7);ctx.fillStyle=pal.mid;ctx.fill();return;}
  const ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  const side=(nx*LIGHT.x+ny*LIGHT.y)>=0?1:-1;
  const S=12,left=[],right=[];
  for(let i=0;i<=S;i++){
    const t=i/S,w=(w1+(w2-w1)*t)*(0.56+0.44*Math.abs(2*t-1)**2.6)*0.5;
    const cx=A.x+dx*t,cy=A.y+dy*t;left.push([cx+nx*w,cy+ny*w]);right.push([cx-nx*w,cy-ny*w]);
  }
  ctx.beginPath();
  ctx.moveTo(left[0][0],left[0][1]);
  for(const p of left)ctx.lineTo(p[0],p[1]);
  // lồi cầu đầu B: hai bướu và khe giữa
  const e2=w2*0.5;
  ctx.quadraticCurveTo(B.x+nx*e2*1.2+ux*e2*0.9,B.y+ny*e2*1.2+uy*e2*0.9,B.x+nx*e2*0.2+ux*e2*0.75,B.y+ny*e2*0.2+uy*e2*0.75);
  ctx.quadraticCurveTo(B.x+ux*e2*0.45,B.y+uy*e2*0.45,B.x-nx*e2*0.2+ux*e2*0.75,B.y-ny*e2*0.2+uy*e2*0.75);
  ctx.quadraticCurveTo(B.x-nx*e2*1.2+ux*e2*0.9,B.y-ny*e2*1.2+uy*e2*0.9,right[S][0],right[S][1]);
  for(let i=S;i>=0;i--)ctx.lineTo(right[i][0],right[i][1]);
  // chỏm đầu A: một khối tròn (chỏm xương)
  const e1=w1*0.5;
  ctx.bezierCurveTo(A.x-nx*e1*1.35-ux*e1*1.1,A.y-ny*e1*1.35-uy*e1*1.1,A.x+nx*e1*1.35-ux*e1*1.1,A.y+ny*e1*1.35-uy*e1*1.1,left[0][0],left[0][1]);
  ctx.closePath();
  ctx.fillStyle=boneGradient(ctx,A,{x:nx,y:ny},Math.max(w1,w2)*0.55,pal,side);
  ctx.fill();
  ctx.lineWidth=opt.line??0.75;ctx.strokeStyle=PAL.line;ctx.lineJoin='round';ctx.stroke();
  // đường sáng mép và nếp tối phía khuất
  const edge=(k,a,b,style,width)=>{ctx.beginPath();
    for(let i=Math.round(a*S);i<=Math.round(b*S);i++){const t=i/S,w=(w1+(w2-w1)*t)*(0.56+0.44*Math.abs(2*t-1)**2.6)*0.5*k;
      const x=A.x+dx*t+nx*w*side,y=A.y+dy*t+ny*w*side;i===Math.round(a*S)?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.strokeStyle=style;ctx.lineWidth=width;ctx.stroke();};
  edge(0.55,0.12,0.88,'rgba(255,252,238,.62)',0.7);
  edge(-0.6,0.2,0.8,'rgba(70,58,42,.32)',0.8);
  // khe lồi cầu và vết nứt
  ctx.beginPath();ctx.moveTo(B.x+ux*e2*0.5,B.y+uy*e2*0.5);ctx.lineTo(B.x-ux*e2*0.15,B.y-uy*e2*0.15);
  ctx.strokeStyle='rgba(60,48,34,.55)';ctx.lineWidth=0.6;ctx.stroke();
  if(hash(seed)>0.45){
    const t0=0.3+hash(seed+1)*0.35,o=(hash(seed+2)-0.5)*0.5*w1;
    ctx.beginPath();let x=A.x+dx*t0+nx*o,y=A.y+dy*t0+ny*o;ctx.moveTo(x,y);
    for(let k=1;k<4;k++){x+=dx*0.045+nx*(hash(seed+k*5)-0.5)*1.6;y+=dy*0.045+ny*(hash(seed+k*5)-0.5)*1.6;ctx.lineTo(x,y);}
    ctx.strokeStyle='rgba(72,58,40,.45)';ctx.lineWidth=0.45;ctx.stroke();
  }
}

// Nét xương nhỏ (sườn, ngón): viền tối, thân, sáng mép
function boneStroke(ctx,pts,w,pal,alphaHi=0.55){
  const path=()=>{ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);};
  ctx.lineCap='round';ctx.lineJoin='round';
  path();ctx.strokeStyle=PAL.line;ctx.lineWidth=w+1.3;ctx.stroke();
  path();ctx.strokeStyle=pal.lo;ctx.lineWidth=w;ctx.stroke();
  ctx.save();ctx.translate(LIGHT.x*w*0.18,LIGHT.y*w*0.18);path();ctx.strokeStyle=pal.mid;ctx.lineWidth=w*0.62;ctx.stroke();
  ctx.translate(LIGHT.x*w*0.12,LIGHT.y*w*0.12);path();ctx.strokeStyle=`rgba(255,250,236,${alphaHi})`;ctx.lineWidth=w*0.26;ctx.stroke();ctx.restore();
}

// ---------- Hộp sọ có góc quay ----------
function drawSkull(ctx,pc,pal,look,eyes){
  const [N3,T3]=pc.pts;
  const N=project(N3),T=project(T3);
  let ux=T.x-N.x,uy=T.y-N.y;const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;
  const sx_=-uy,sy_=ux; // trục ngang màn hình của sọ
  const R=8.3*(look.s??1);
  // hướng mặt so với camera (camera nhìn về -y)
  const hf=look.hf??{x:0,y:1};
  let yaw=Math.atan2(hf.x,hf.y);
  if(pc.roll)yaw+=pc.roll;
  const sx=Math.sin(yaw),cz=Math.cos(yaw);
  const c={x:N.x+(T.x-N.x)*0.5,y:N.y+(T.y-N.y)*0.5};
  const P=(a,b)=>({x:c.x+(sx_*a+ux*b)*R,y:c.y+(sy_*a+uy*b)*R});
  const ell=(a,b,ra,rb)=>{ctx.beginPath();for(let i=0;i<=24;i++){const t=i/24*Math.PI*2,p=P(a+Math.cos(t)*ra,b+Math.sin(t)*rb);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.closePath();};
  const poly=pts=>{ctx.beginPath();pts.forEach(([a,b],i)=>{const p=P(a,b);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();};
  const L=P(0.55,0.8),D=P(-0.6,-0.6);
  const grad=()=>{const g=ctx.createLinearGradient(L.x,L.y,D.x,D.y);g.addColorStop(0,pal.hi);g.addColorStop(0.45,pal.mid);g.addColorStop(0.85,pal.lo);g.addColorStop(1,pal.bounce);return g;};
  ctx.lineJoin='round';
  const front=cz>-0.25,w=0.5+0.42*Math.max(0,cz),fx=sx*0.46,cx0=-sx*0.2;
  const jaw=(look.jaw??0)*0.34;
  const lightSide=(sx_*LIGHT.x+sy_*LIGHT.y)>=0?1:-1;
  // khoang miệng
  if(front&&jaw>0.04){poly([[fx-0.38*w,-0.56],[fx+0.38*w,-0.56],[fx+0.28*w,-0.7-jaw],[fx-0.28*w,-0.7-jaw]]);ctx.fillStyle='#120c0a';ctx.fill();}
  if(front){
    // hàm dưới
    poly([[fx-0.52*w,-0.34],[fx-0.44*w,-0.8-jaw],[fx-0.17*w,-0.98-jaw],[fx+0.17*w,-0.98-jaw],[fx+0.44*w,-0.8-jaw],[fx+0.52*w,-0.34],[fx+0.32*w,-0.6-jaw*0.6],[fx-0.32*w,-0.6-jaw*0.6]]);
    ctx.fillStyle=grad();ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.7;ctx.stroke();
    for(let i=-2;i<=2;i++){const p=P(fx+i*0.1*w,-0.66-jaw*0.92);ctx.fillStyle=pal.hi;ctx.fillRect(p.x-0.5,p.y-1.3,1,1.5);}
  }
  // hộp sọ hình trứng, phồng về sau
  ell(cx0,0.34,0.84+Math.abs(sx)*0.14,0.86);
  ctx.fillStyle=grad();ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.8;ctx.stroke();
  // bóng thái dương phía khuất nắng
  {const t=P(cx0-lightSide*0.5,0.12);const g=ctx.createRadialGradient(t.x,t.y,0,t.x,t.y,R*0.55);g.addColorStop(0,'rgba(70,58,42,.35)');g.addColorStop(1,'rgba(70,58,42,0)');ctx.fillStyle=g;ell(cx0,0.34,0.84+Math.abs(sx)*0.14,0.86);ctx.fill();}
  if(front){
    // khối mặt: gò má rộng hơn hàm
    poly([[fx-0.74*w,0.04],[fx-0.7*w,-0.2],[fx-0.48*w,-0.4],[fx-0.4*w,-0.6],[fx+0.4*w,-0.6],[fx+0.48*w,-0.4],[fx+0.7*w,-0.2],[fx+0.74*w,0.04],[fx+0.5*w,0.16],[fx-0.5*w,0.16]]);
    ctx.fillStyle=grad();ctx.fill();ctx.strokeStyle='rgba(44,36,27,.55)';ctx.lineWidth=0.6;ctx.stroke();
    // bóng dưới gò má
    for(const e of [-1,1]){ctx.beginPath();const a0=P(fx+e*0.68*w,-0.18),a1=P(fx+e*0.5*w,-0.42),a2=P(fx+e*0.3*w,-0.44);ctx.moveTo(a0.x,a0.y);ctx.quadraticCurveTo(a1.x,a1.y,a2.x,a2.y);ctx.strokeStyle='rgba(60,48,34,.45)';ctx.lineWidth=0.9;ctx.stroke();}
    // hốc mắt sâu, gờ mày dữ
    for(const e of [-1,1]){
      const vis=clamp(0.3+0.7*cz+e*sx*0.6,0,1);
      if(vis<0.08)continue;
      const ex=fx+e*0.31*w,ey=-0.08,rx=0.25*vis+0.03,ry=0.24;
      poly([[ex-rx,ey+ry*0.55],[ex-rx*0.3*e+rx*0.3,ey+ry*0.95-(e>0?0.05:0)],[ex+rx,ey+ry*0.5],[ex+rx*0.9,ey-ry*0.6],[ex,ey-ry],[ex-rx*0.9,ey-ry*0.6]]);
      const p=P(ex,ey-0.05);
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,R*0.32);g.addColorStop(0,'#050403');g.addColorStop(0.7,'#1c1510');g.addColorStop(1,'#4a3c2e');
      ctx.fillStyle=g;ctx.fill();
      eyes.push({x:p.x,y:p.y,vis,dir:{x:ux,y:uy}});
    }
    // gờ mày hình chữ V
    ctx.beginPath();const m0=P(fx-0.66*w,0.2),m1=P(fx,0.06),m2=P(fx+0.66*w,0.2);ctx.moveTo(m0.x,m0.y);ctx.quadraticCurveTo(P(fx-0.3*w,0.24).x,P(fx-0.3*w,0.24).y,m1.x,m1.y);ctx.quadraticCurveTo(P(fx+0.3*w,0.24).x,P(fx+0.3*w,0.24).y,m2.x,m2.y);
    ctx.strokeStyle=pal.lo;ctx.lineWidth=R*0.12;ctx.lineCap='round';ctx.stroke();ctx.strokeStyle='rgba(255,250,236,.6)';ctx.lineWidth=R*0.05;ctx.stroke();
    // hốc mũi hình quả lê ngược
    poly([[fx+sx*0.1-0.08,-0.26],[fx+sx*0.1+0.08,-0.26],[fx+sx*0.1+0.05,-0.38],[fx+sx*0.12,-0.46],[fx+sx*0.1-0.05,-0.38]]);ctx.fillStyle='#160f0b';ctx.fill();
    // răng trên
    for(let i=-3;i<=3;i++){const p=P(fx+i*0.095*w,-0.56);ctx.fillStyle=pal.hi;ctx.fillRect(p.x-0.48,p.y-0.2,0.96,1.6);ctx.fillStyle='rgba(40,30,22,.55)';ctx.fillRect(p.x+0.48,p.y-0.1,0.32,1.3);}
  } else {
    ctx.beginPath();const a=P(-0.6,-0.2),b=P(0,-0.4),d=P(0.6,-0.2);ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(b.x,b.y,d.x,d.y);
    ctx.strokeStyle='rgba(70,58,42,.5)';ctx.lineWidth=0.8;ctx.stroke();
  }
  // khớp sọ và vết nứt
  ctx.beginPath();let q=P(cx0+0.1,1.15);ctx.moveTo(q.x,q.y);[[0.02,0.95],[0.12,0.78],[0.0,0.62]].forEach(([a,b])=>{q=P(cx0+a,b);ctx.lineTo(q.x,q.y);});
  ctx.strokeStyle='rgba(60,46,32,.5)';ctx.lineWidth=0.55;ctx.stroke();
  return {back:P(-sx*0.9,0.4),top:P(-sx*0.2,1.1),c};
}

// ---------- Lồng ngực 3D, cột sống, chậu ----------
function ribPrims(prims,pc,look,pal,core){
  const [Ch,Pv,Sh]=pc.pts;
  const up=vec.norm(vec.sub(Ch,Pv));
  let right=vec.sub(Sh,Ch);right=vec.norm(vec.sub(right,vec.mul(up,vec.dot(right,up))));
  const fwd=vec.norm(vec.cross(right,up));
  const s=look.s??1;
  const ribs=[[2.5,9.5,7.5],[6,12.4,9.2],[9.6,14,10.2],[13.2,14.8,10.6],[16.8,14.8,10.4],[20.4,14,9.8],[23.8,12.4,8.8]];
  ribs.forEach(([down,rx,ry],i)=>{
    const c=vec.sub(Ch,vec.mul(up,down*s));
    const gap=i<4?0.38:0.8+(i-4)*0.32;
    for(const sd of [-1,1]){
      const pts=[];
      for(let k=0;k<=10;k++){
        const a=0.15+(Math.PI-gap-0.15)*k/10;
        const lat=Math.sin(a)*rx*s*sd,dep=-Math.cos(a)*ry*s,drop=(1-Math.cos(a))*0.5*(3.2+i*0.5)*s;
        pts.push(vec.add(vec.add(vec.add(c,vec.mul(right,lat)),vec.mul(fwd,dep)),vec.mul(up,-drop)));
      }
      for(let seg=0;seg<2;seg++){
        const part=pts.slice(seg*5,seg*5+6);
        const d=part.reduce((a,p)=>a+p.y,0)/part.length;
        const w=(1.9-i*0.07-seg*0.3)*s;
        prims.push({d,draw:ctx=>boneStroke(ctx,part.map(project),w,pal,0.5)});
      }
    }
  });
  // xương ức
  const st0=vec.add(vec.sub(Ch,vec.mul(up,2*s)),vec.mul(fwd,8.2*s)),st1=vec.add(vec.sub(Ch,vec.mul(up,19*s)),vec.mul(fwd,10.8*s));
  prims.push({d:(st0.y+st1.y)/2+0.2,draw:ctx=>longBone(ctx,project(st0),project(st1),3.6*s,2.4*s,pal,91)});
  // hồn hỏa trong lồng ngực
  const cc=vec.add(vec.sub(Ch,vec.mul(up,12*s)),vec.mul(fwd,1*s));
  core.p=cc;
  prims.push({d:cc.y,draw:ctx=>{core.screen=project(cc);}});
  // xương bả vai mờ phía sau
  for(const sd of [-1,1]){const a=vec.add(vec.add(Ch,vec.mul(right,sd*7*s)),vec.mul(fwd,-6*s)),b=vec.add(vec.add(Ch,vec.mul(right,sd*10*s)),vec.add(vec.mul(fwd,-7*s),vec.mul(up,-12*s)));
    prims.push({d:(a.y+b.y)/2-0.5,draw:ctx=>longBone(ctx,project(a),project(b),6*s,3*s,pal,40+sd)});}
  // xương đòn
  for(const sd of [-1,1]){const a=vec.add(vec.add(Ch,vec.mul(fwd,5*s)),vec.mul(up,-1*s)),b=vec.add(Ch,vec.mul(right,sd*14*s));
    prims.push({d:(a.y+b.y)/2+0.3,draw:ctx=>longBone(ctx,project(a),project(b),2.4*s,2.8*s,pal,50+sd)});}
}
function spinePrims(prims,A,B,back,n,size,pal,seed){
  for(let i=0;i<n;i++){
    const t=(i+0.5)/n;
    let p=vec.lerp3(A,B,t);
    p=vec.add(p,vec.mul(back,Math.sin(t*Math.PI)*1.6));
    const dir=vec.sub(B,A);
    prims.push({d:p.y-0.3,draw:ctx=>{
      const P=project(p),Q=project(vec.add(p,vec.mul(vec.norm(dir),1)));
      const ang=Math.atan2(Q.y-P.y,Q.x-P.x);
      ctx.save();ctx.translate(P.x,P.y);ctx.rotate(ang+Math.PI/2);
      const w=size*(1-t*0.25),h=size*0.62;
      const g=ctx.createLinearGradient(-w,-h,w,h);g.addColorStop(0,pal.hi);g.addColorStop(0.5,pal.mid);g.addColorStop(1,pal.lo);
      ctx.beginPath();ctx.ellipse(0,0,w*0.6,h*0.62,0,0,7);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.6;ctx.stroke();
      // mỏm ngang
      ctx.beginPath();ctx.moveTo(-w*1.05,h*0.1);ctx.lineTo(w*1.05,h*0.1);ctx.strokeStyle=pal.lo;ctx.lineWidth=0.9;ctx.stroke();
      ctx.restore();
    }});
  }
}
function pelvisPrim(prims,pc,pal,s){
  const [Pv,HL,HR]=pc.pts;
  let right=vec.sub(HR,HL);const half=vec.len(right)/2;right=vec.norm(right);
  const up=vec.v(0,0,1);
  const fwd=vec.norm(vec.cross(right,up));
  const at=(r,f,u)=>project(vec.add(vec.add(vec.add(Pv,vec.mul(right,r*s)),vec.mul(fwd,f*s)),vec.mul(up,u*s)));
  prims.push({d:Pv.y,draw:ctx=>{
    const pts=[at(-3,-3,6),at(-12,-1,8),at(-13,2,1),at(-9,2,-5),at(-4,5,-9),at(4,5,-9),at(9,2,-5),at(13,2,1),at(12,-1,8),at(3,-3,6),at(0,-4,-2)];
    ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();
    const a=at(10,0,8),b=at(-6,2,-8);const g=ctx.createLinearGradient(a.x,a.y,b.x,b.y);
    g.addColorStop(0,pal.hi);g.addColorStop(0.45,pal.mid);g.addColorStop(1,pal.lo);
    ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.75;ctx.lineJoin='round';ctx.stroke();
    for(const sd of [-1,1]){const o=at(sd*5.5,4,-5);ctx.beginPath();ctx.ellipse(o.x,o.y,2.1*s,1.4*s,0,0,7);ctx.fillStyle='#2a211a';ctx.fill();
      const h=at(sd*10,1,3);ctx.beginPath();ctx.arc(h.x,h.y,1.6*s,0,7);ctx.fillStyle='rgba(60,48,35,.5)';ctx.fill();}
    const s0=at(0,-3,5),s1=at(0,-2,-4);ctx.beginPath();ctx.moveTo(s0.x,s0.y);ctx.lineTo(s1.x,s1.y);ctx.strokeStyle='rgba(70,56,40,.5)';ctx.lineWidth=1.1;ctx.stroke();
  }});
}

// ---------- Bàn tay, bàn chân ----------
function handPrim(prims,pc,pal,s,curl=0.5){
  const [W,F]=pc.pts;
  prims.push({d:(W.y+F.y)/2+0.1,draw:ctx=>{
    const A=project(W),B=project(F);
    const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
    ctx.beginPath();ctx.ellipse(A.x+dx*0.25,A.y+dy*0.25,2.6*s,2*s,Math.atan2(dy,dx),0,7);ctx.fillStyle=pal.mid;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.5;ctx.stroke();
    for(let f=-1.5;f<=1.5;f++){
      const base={x:A.x+dx*0.4+nx*f*1.3*s,y:A.y+dy*0.4+ny*f*1.3*s};
      const len=(6-Math.abs(f)*0.8)*s,bend=curl*(0.9+Math.abs(f)*0.1);
      const m={x:base.x+(ux+nx*f*0.12)*len*0.55,y:base.y+(uy+ny*f*0.12)*len*0.55};
      const ca=Math.cos(bend),sa=Math.sin(bend);const tx=ux*ca-uy*sa,ty=ux*sa+uy*ca;
      const tip={x:m.x+tx*len*0.5,y:m.y+ty*len*0.5};
      boneStroke(ctx,[base,m,tip],0.95*s,pal,0.4);
    }
  }});
}
function footPrim(prims,pc,pal,s){
  const [A3,T3]=pc.pts;
  prims.push({d:(A3.y+T3.y)/2,draw:ctx=>{
    const A=project(A3),T=project(T3);
    const dx=T.x-A.x,dy=T.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
    ctx.beginPath();ctx.ellipse(A.x+dx*0.12,A.y+dy*0.12+0.5,3.4*s,2.4*s,Math.atan2(dy,dx),0,7);
    ctx.fillStyle=pal.mid;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.6;ctx.stroke();
    for(let f=-1;f<=1;f++){const a={x:A.x+dx*0.2+nx*f*1.5*s,y:A.y+dy*0.2+ny*f*1.5*s},b={x:T.x+nx*f*2.4*s,y:T.y+ny*f*1.6*s+0.5};
      boneStroke(ctx,[a,b],1.25*s,pal,0.45);}
  }});
}

// ---------- Kiếm xương của cốt binh ----------
function bladePrim(prims,pc,pal,s,glow,trail){
  const [W,T]=pc.pts;
  prims.push({d:(W.y+T.y)/2+0.4,draw:ctx=>{
    const A=project(W),B=project(T);
    drawBoneBlade(ctx,A,B,4.6*s,pal,glow,1);
    trail.tip=B;trail.base=A;
  }});
}
export function drawBoneBlade(ctx,A,B,width,pal,glow=0,curve=1){
  const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  const S=16,spine=[],edge=[];
  for(let i=0;i<=S;i++){const t=i/S;const bow=Math.sin(Math.PI*t*0.9)*width*1.1*curve;
    const w=width*(1-t)**0.55+0.3;const cx=A.x+dx*t+nx*bow,cy=A.y+dy*t+ny*bow;
    spine.push([cx+nx*w*0.8,cy+ny*w*0.8]);edge.push([cx-nx*w*0.45,cy-ny*w*0.45]);}
  // chuôi
  ctx.beginPath();ctx.moveTo(A.x-ux*width*1.6,A.y-uy*width*1.6);ctx.lineTo(A.x,A.y);ctx.strokeStyle='#2b2520';ctx.lineWidth=width*0.7;ctx.lineCap='round';ctx.stroke();
  ctx.strokeStyle='#7a6a4c';ctx.lineWidth=width*0.25;ctx.setLineDash([1.2,1]);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();
  spine.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
  for(let i=S;i>=0;i--)ctx.lineTo(edge[i][0],edge[i][1]);
  ctx.closePath();
  const side=(nx*LIGHT.x+ny*LIGHT.y)>=0?1:-1;
  const g=ctx.createLinearGradient(A.x+nx*width*side,A.y+ny*width*side,A.x-nx*width*side,A.y-ny*width*side);
  g.addColorStop(0,pal.hi);g.addColorStop(0.5,pal.mid);g.addColorStop(1,pal.lo);
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.7;ctx.stroke();
  // răng cưa sống kiếm
  for(let i=2;i<S-2;i+=2){const [x,y]=spine[i];ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+nx*1.6+ux*1.2,y+ny*1.6+uy*1.2);ctx.lineTo(x+ux*2.2,y+uy*2.2);ctx.fillStyle=pal.lo;ctx.fill();}
  // lưỡi sáng
  ctx.beginPath();edge.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle='rgba(255,253,244,.8)';ctx.lineWidth=0.6;ctx.stroke();
  // chắn kiếm hình đốt sống
  const gx=A.x+dx*0.06,gy=A.y+dy*0.06;
  ctx.beginPath();ctx.moveTo(gx+nx*width*1.5,gy+ny*width*1.5);ctx.lineTo(gx-nx*width*1.3,gy-ny*width*1.3);
  ctx.strokeStyle=PAL.line;ctx.lineWidth=2.6;ctx.stroke();ctx.strokeStyle=pal.mid;ctx.lineWidth=1.6;ctx.stroke();
  if(glow>0.02){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=glow;
    ctx.beginPath();for(let i=1;i<S-1;i++){const t=i/S;const bow=Math.sin(Math.PI*t*0.9)*width*1.1*curve;const x=A.x+dx*t+nx*(bow+width*0.15*(1-t)),y=A.y+dy*t+ny*(bow+width*0.15*(1-t));i>1?ctx.lineTo(x,y):ctx.moveTo(x,y);}
    ctx.strokeStyle='#62f0bb';ctx.lineWidth=1.1;ctx.shadowColor='#3fe0a5';ctx.shadowBlur=6;ctx.stroke();ctx.restore();}
}

// ---------- Giáp vai đồng xanh ----------
function claw(ctx,base,dir,curl,len,w,pal){
  const L=[],R=[];let x=base.x,y=base.y,a=Math.atan2(dir.y,dir.x);const n=7;
  for(let i=0;i<=n;i++){const t=i/n,ww=w*(1-t)**0.8*0.5;const nx=-Math.sin(a),ny=Math.cos(a);L.push([x+nx*ww,y+ny*ww]);R.push([x-nx*ww,y-ny*ww]);x+=Math.cos(a)*len/n;y+=Math.sin(a)*len/n;a+=curl/n;}
  ctx.beginPath();L.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));for(let i=R.length-1;i>=0;i--)ctx.lineTo(R[i][0],R[i][1]);ctx.closePath();
  const g=ctx.createLinearGradient(base.x+LIGHT.x*w,base.y+LIGHT.y*w,base.x-LIGHT.x*w,base.y-LIGHT.y*w);g.addColorStop(0,pal.hi);g.addColorStop(0.5,pal.mid);g.addColorStop(1,pal.lo);
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=PAL.line;ctx.lineWidth=0.6;ctx.stroke();
}
// Giáp vai vuốt xương (theo tranh Bạch Cốt Đạo Nhân): đế đồng xanh và vuốt cong
function pauldronPrim(prims,sh,el,ch,s,alpha,pal){
  const out=vec.norm(vec.sub(sh,ch));
  const c=vec.add(vec.add(sh,vec.mul(out,2*s)),vec.v(0,0,3*s));
  prims.push({d:c.y+2,draw:ctx=>{
    if(alpha<=0.01)return;
    ctx.save();ctx.globalAlpha*=alpha;
    const P=project(c),O=project(vec.add(c,vec.mul(out,10*s))),U=project(vec.add(c,vec.v(0,0,10*s))),D=project(vec.add(c,vec.mul(vec.norm(vec.sub(el,sh)),10*s)));
    const ox=O.x-P.x,oy=O.y-P.y,ux=U.x-P.x,uy=U.y-P.y,dx=D.x-P.x,dy=D.y-P.y;
    // đế giáp đồng
    ctx.beginPath();ctx.moveTo(P.x-ox*0.4+uy*0,P.y-oy*0.4);
    ctx.quadraticCurveTo(P.x+ux*0.9,P.y+uy*0.9,P.x+ox*1.0+ux*0.2,P.y+oy*1.0+uy*0.2);
    ctx.quadraticCurveTo(P.x+ox*1.0+dx*0.6,P.y+oy*1.0+dy*0.6,P.x+dx*0.85,P.y+dy*0.85);
    ctx.quadraticCurveTo(P.x-ox*0.5+dx*0.3,P.y-oy*0.5+dy*0.3,P.x-ox*0.4,P.y-oy*0.4);
    const g=ctx.createLinearGradient(P.x+ux,P.y+uy,P.x+dx,P.y+dy);g.addColorStop(0,'#9ab8a2');g.addColorStop(0.45,'#4d6658');g.addColorStop(1,'#1f2b25');
    ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#c9aa62';ctx.lineWidth=0.9;ctx.stroke();
    // vuốt xương xòe lên và ra ngoài
    for(let i=0;i<4;i++){
      const t=i/3;const base={x:P.x+ox*(0.05+t*0.8)+ux*(0.25-t*0.15),y:P.y+oy*(0.05+t*0.8)+uy*(0.25-t*0.15)};
      const dir={x:ux*(1-t*0.6)+ox*(0.3+t*0.9),y:uy*(1-t*0.6)+oy*(0.3+t*0.9)};
      const sgn=ox>=0?1:-1;
      claw(ctx,base,dir,-sgn*(1.1+t*0.3),(11-i*1.2)*s,(3.2-i*0.3)*s,pal);
    }
    for(const k of [0.25,0.6]){const r={x:P.x+ox*k+ux*0.1,y:P.y+oy*k+uy*0.1};ctx.beginPath();ctx.arc(r.x,r.y,0.8,0,7);ctx.fillStyle='#e0c47f';ctx.fill();}
    ctx.restore();
  }});
}
// Đai lưng da và thẻ đồng
function beltPrim(prims,pelvis,s,alpha){
  const [Pv,HL,HR]=pelvis.pts;
  const right=vec.norm(vec.sub(HR,HL)),fwd=vec.norm(vec.cross(right,vec.v(0,0,1)));
  const c=vec.add(Pv,vec.v(0,0,4*s));
  const ring=(k)=>{const pts=[];for(let i=0;i<=16;i++){const a=-Math.PI/2+Math.PI*i/16*k*2-(k-0.5)*Math.PI;const p=vec.add(vec.add(c,vec.mul(right,Math.sin(a)*11*s)),vec.mul(fwd,Math.cos(a)*8*s));pts.push(p);}return pts;};
  const all=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;all.push(vec.add(vec.add(c,vec.mul(right,Math.sin(a)*11.5*s)),vec.mul(fwd,Math.cos(a)*8.5*s)));}
  const frontPts=all.filter(p=>vec.dot(vec.sub(p,c),vec.v(0,1,0))>=-0.5);
  const backPts=all.filter(p=>vec.dot(vec.sub(p,c),vec.v(0,1,0))<0.5);
  const band=(pts,d,shade)=>prims.push({d,draw:ctx=>{if(alpha<=0.01||pts.length<2)return;ctx.save();ctx.globalAlpha*=alpha;
    const sp=pts.map(project).sort((a,b)=>a.x-b.x);
    ctx.lineCap='round';ctx.beginPath();sp.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
    ctx.strokeStyle='#0f1412';ctx.lineWidth=5.4*s;ctx.stroke();ctx.strokeStyle=shade;ctx.lineWidth=4.2*s;ctx.stroke();
    ctx.translate(0,-1.3*s);ctx.strokeStyle='rgba(201,170,98,.7)';ctx.lineWidth=0.5;ctx.stroke();ctx.restore();}});
  band(backPts,c.y-9*s,'#1f2925');band(frontPts,c.y+9*s,'#2d3b35');
  const plate=vec.add(c,vec.mul(fwd,8.6*s));
  prims.push({d:plate.y+0.1,draw:ctx=>{if(alpha<=0.01)return;ctx.save();ctx.globalAlpha*=alpha;const P=project(plate);
    ctx.beginPath();ctx.moveTo(P.x,P.y-4.2*s);ctx.lineTo(P.x+3.6*s,P.y);ctx.lineTo(P.x,P.y+4.2*s);ctx.lineTo(P.x-3.6*s,P.y);ctx.closePath();
    const g=ctx.createLinearGradient(P.x+3,P.y-4,P.x-3,P.y+4);g.addColorStop(0,'#e7cd8a');g.addColorStop(1,'#7c6230');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#2a2112';ctx.lineWidth=0.6;ctx.stroke();
    ctx.beginPath();ctx.arc(P.x,P.y,1.5*s,0,7);ctx.fillStyle='#4fd3a0';ctx.fill();ctx.restore();}});
}

// ---------- Vải: dây Verlet thuần hình ảnh ----------
function chain(state,key,anchor,n,seg,dt,wind,gravity=-260,ground=0.6){
  let c=state[key];
  if(!c){c=state[key]=Array.from({length:n},(_,i)=>({p:vec.add(anchor,vec.v(0,0,-i*seg)),o:vec.add(anchor,vec.v(0,0,-i*seg))}));}
  c[0].p={...anchor};c[0].o={...anchor};
  for(let i=1;i<n;i++){const q=c[i],vel=vec.sub(q.p,q.o);q.o={...q.p};
    q.p=vec.add(q.p,vec.add(vec.mul(vel,0.93),vec.mul(vec.add(wind,vec.v(0,0,gravity)),dt*dt)));}
  for(let it=0;it<3;it++)for(let i=1;i<n;i++){const a=c[i-1],b=c[i];const d=vec.sub(b.p,a.p),l=vec.len(d)||1e-4,k=(l-seg)/l;
    if(i===1)b.p=vec.sub(b.p,vec.mul(d,k));else{a.p=vec.add(a.p,vec.mul(d,k*0.5));b.p=vec.sub(b.p,vec.mul(d,k*0.5));}
    if(b.p.z<ground)b.p.z=ground;}
  return c;
}
function clothPrim(prims,pts,widths,color,edgeColor,alpha,seed,dBias=0,rune=false){
  const d=pts.reduce((a,q)=>a+q.p.y,0)/pts.length+dBias;
  prims.push({d,draw:ctx=>{
    if(alpha<=0.01)return;
    const sp=pts.map(q=>project(q.p));
    const L=[],R=[];
    for(let i=0;i<sp.length;i++){const a=sp[Math.max(0,i-1)],b=sp[Math.min(sp.length-1,i+1)];let nx=-(b.y-a.y),ny=b.x-a.x;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
      const w=widths[i]??widths[widths.length-1];L.push({x:sp[i].x+nx*w,y:sp[i].y+ny*w});R.push({x:sp[i].x-nx*w,y:sp[i].y-ny*w});}
    ctx.save();ctx.globalAlpha*=alpha;
    ctx.beginPath();ctx.moveTo(L[0].x,L[0].y);
    for(let i=1;i<L.length;i++)ctx.lineTo(L[i].x,L[i].y);
    // mép rách
    const e=sp[sp.length-1],lE=L[L.length-1],rE=R[R.length-1];
    for(let k=1;k<=4;k++){const t=k/5;const x=lE.x+(rE.x-lE.x)*t,y=lE.y+(rE.y-lE.y)*t;const j=(hash(seed+k)*0.8+0.2)*5*(k%2?1:0.35);
      const dx=e.x-sp[sp.length-2].x,dy=e.y-sp[sp.length-2].y,l=Math.hypot(dx,dy)||1;ctx.lineTo(x+dx/l*j,y+dy/l*j);}
    for(let i=R.length-1;i>=0;i--)ctx.lineTo(R[i].x,R[i].y);
    ctx.closePath();
    const g=ctx.createLinearGradient(sp[0].x,sp[0].y,e.x,e.y);g.addColorStop(0,color);g.addColorStop(1,'rgba(10,15,13,.55)');
    ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(10,14,12,.55)';ctx.lineWidth=0.5;ctx.stroke();
    if(rune){const m=sp[Math.min(2,sp.length-1)];ctx.strokeStyle='rgba(226,214,180,.65)';ctx.lineWidth=0.7;ctx.beginPath();
      ctx.moveTo(m.x-2,m.y-2);ctx.lineTo(m.x+2,m.y-2);ctx.moveTo(m.x,m.y-3.5);ctx.lineTo(m.x,m.y+3);ctx.moveTo(m.x-2.5,m.y+1);ctx.quadraticCurveTo(m.x,m.y+3,m.x+2.5,m.y+0.5);ctx.stroke();}
    ctx.restore();
  }});
}

// ---------- Vẽ cả cốt binh ----------
// soldier: đối tượng trong sim; fx: {t,dt,wind}; trả về điểm phát sáng để vẽ lớp cộng
export function paintSoldier(ctx,soldier,fx){
  const pieces=soldier.pieces;if(!pieces)return null;
  const j=soldier.joints;
  const fading=soldier.state==='falling';
  const ash=fading?clamp(soldier.fade/1.6,0,1)*0.85:0;
  const lifeK=soldier.state==='fight'?clamp(soldier.life/3,0,1):1;
  const glowBase=soldier.state==='rise'?clamp((soldier.age-2.15)/0.25,0,1):fading?clamp(1-soldier.ragdoll.age/0.35,0,1):1;
  const glow=glowBase*(0.55+0.45*lifeK)*(1+0.12*Math.sin(fx.t*9+soldier.id));
  const pal=palette(ash,glow);
  const s=j?.s??1.34;
  const look={s,hf:j?.hf,jaw:j?.jaw??0};
  const prims=[],eyes=[],core={glow};
  const byId=Object.fromEntries(pieces.map(p=>[p.id,p]));
  const pieceAlpha=pc=>{
    let a=pc.alpha??1;
    if(fading)a*=1-clamp((soldier.fade-(pc.order??0)*0.06)/1.1,0,1);
    return a;
  };
  const vis=soldier.state==='rise'?clamp((soldier.age-2.0)/0.45,0,1):fading?clamp(1-soldier.fade/1.2,0,1):1;
  for(const pc of pieces){
    const a=pieceAlpha(pc);if(a<=0.01)continue;
    const wrap=(prim)=>{const draw=prim.draw;prim.draw=ctx=>{ctx.save();ctx.globalAlpha*=a;draw(ctx);ctx.restore();};return prim;};
    const local=[];
    switch(pc.kind){
      case 'long':{const [A,B]=pc.pts;local.push({d:(A.y+B.y)/2,draw:ctx=>longBone(ctx,project(A),project(B),pc.w[0]*s,pc.w[1]*s,pal,pc.order*13)});break;}
      case 'fore':{const [A,B]=pc.pts;
        local.push({d:(A.y+B.y)/2,draw:ctx=>{const P=project(A),Q=project(B);const dx=Q.x-P.x,dy=Q.y-P.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*1.2,ny=dx/l*1.2;
          longBone(ctx,{x:P.x-nx,y:P.y-ny},{x:Q.x+nx*0.3,y:Q.y+ny*0.3},pc.w[0]*s*0.75,pc.w[1]*s*0.7,pal,pc.order*7);
          longBone(ctx,{x:P.x+nx,y:P.y+ny},{x:Q.x-nx*0.4,y:Q.y-ny*0.4},pc.w[0]*s*0.8,pc.w[1]*s*0.75,pal,pc.order*9);}});break;}
      case 'hand':handPrim(local,pc,pal,s,pc.id==='handR'?1.1:0.5+0.2*Math.sin(fx.t*2+soldier.id));break;
      case 'foot':footPrim(local,pc,pal,s);break;
      case 'pelvis':pelvisPrim(local,pc,pal,s);break;
      case 'spine':{const [A,B]=pc.pts;const fw=j?vec.mul(j.tf,-1):vec.v(0,-1,0);spinePrims(local,A,B,fw,9,4.6*s,pal,3);break;}
      case 'neck':{const [A,B]=pc.pts;spinePrims(local,A,B,vec.v(),3,3.2*s,pal,5);break;}
      case 'ribs':ribPrims(local,pc,look,pal,core);break;
      case 'skull':local.push({d:pc.pts[1].y+0.8,draw:ctx=>{const r=drawSkull(ctx,{...pc},pal,{...look,hf:fading?{x:0,y:1}:look.hf,jaw:fading?0.6:look.jaw},eyes);core.head=r;}});
        if(fading)local[local.length-1].draw=(f=>ctx=>{ctx.save();f(ctx);ctx.restore();})(local[local.length-1].draw);
        break;
      case 'blade':bladePrim(local,pc,pal,s,glow*(soldier.attack?0.9:0.35),soldier._trail??(soldier._trail={}));break;
    }
    local.forEach(p=>prims.push(wrap(p)));
  }
  // giáp vai trái và vải (xuất hiện sau khi ngưng cốt)
  const cloth=soldier._cloth??(soldier._cloth={});
  const P=byId.pelvis,SK=byId.skull,HU=byId.humL,RB=byId.ribs;
  if(HU&&RB&&!fading)pauldronPrim(prims,HU.pts[0],HU.pts[1],RB.pts[0],s,vis,pal);
  if(P){
    const [Pv,HL,HR]=P.pts;
    const right=vec.norm(vec.sub(HR,HL)),fwd=vec.norm(vec.cross(right,vec.v(0,0,1)));
    const cAlpha=fading?clamp(1-soldier.fade/1.4,0,1):vis;
    const dt=Math.min(fx.dt,1/30);
    const tails=[[-4,8,4,'rgba(38,52,46,.9)'],[0,8.6,5,'rgba(44,60,53,.92)'],[4,-8,5,'rgba(27,37,33,.6)']];
    tails.forEach(([lr,fb,n,col],i)=>{
      const anchor=vec.add(vec.add(vec.add(Pv,vec.mul(right,lr*s)),vec.mul(fwd,fb*s)),vec.v(0,0,2*s));
      const wind=vec.v(-34+Math.sin(fx.t*1.3+i)*26-(soldier.vx??0)*0.8,Math.sin(fx.t*0.9+i*0.7)*16-(soldier.vy??0)*0.8,Math.sin(fx.t*2.3+i)*16);
      const c=chain(cloth,'tail'+i,anchor,n,5.2*s,dt,wind);
      const wd=Array.from({length:n},(_,k)=>(2.1-k*0.28)*s*(i===1?1.2:1));
      clothPrim(prims,c,wd,col,'#0b100e',cAlpha*0.94,soldier.id*11+i,fb>0?0.6:-0.6,i===1);
    });
  }
  prims.sort((a,b)=>a.d-b.d);
  for(const p of prims)p.draw(ctx);
  return {eyes,core,glow:glow*(fading?0:1)*(soldier.state==='rise'?glowBase:1),head:core.head};
}

// Bóng đổ của từng mảnh lên mặt đất (vẽ trước khi vẽ thân)
export function paintSoldierShadow(ctx,soldier){
  const pieces=soldier.pieces;if(!pieces)return;
  const fading=soldier.state==='falling';
  const k=fading?clamp(1-soldier.fade/1.6,0,1):1;
  ctx.save();ctx.lineCap='round';
  for(const pc of pieces){
    if(pc.alpha<=0.01)continue;
    const a=pc.pts[0],b=pc.pts[1];
    const z=(a.z+b.z)/2;if(z<-2)continue;
    const sh=p=>({x:p.x+SHADOW.x*Math.max(0,p.z),y:p.y*K+SHADOW.y*Math.max(0,p.z)});
    const A=sh(a),B=sh(b);
    const w=pc.kind==='ribs'?14:pc.kind==='pelvis'?10:pc.kind==='skull'?9:pc.kind==='blade'?3:4;
    ctx.globalAlpha=0.16*k*clamp(1-z/110,0.25,1)*(pc.alpha??1);
    ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.strokeStyle='#1a2216';ctx.lineWidth=w;ctx.stroke();
  }
  // bóng tiếp xúc dưới chân
  const feet=pieces.filter(p=>p.kind==='foot');
  for(const f of feet){const p=f.pts[0];if(p.z>12)continue;ctx.globalAlpha=0.3*k*(1-p.z/12);ctx.beginPath();ctx.ellipse(p.x+1,p.y*K+1,6,2.4,0,0,7);ctx.fillStyle='#141a10';ctx.fill();}
  ctx.restore();
}

// Lớp phát sáng cộng: mắt hồn hỏa, lõi ngực, quầng sáng trên mặt đất
export function paintSoldierGlow(ctx,soldier,info,fx){
  if(!info)return;
  const g=info.glow;
  ctx.save();ctx.globalCompositeOperation='lighter';
  if(g>0.02&&soldier.pieces){
    const pel=soldier.pieces.find(p=>p.kind==='pelvis');
    if(pel){const p=pel.pts[0];const r=34;const gr=ctx.createRadialGradient(p.x,p.y*K,0,p.x,p.y*K,r);
      gr.addColorStop(0,`rgba(70,200,150,${0.22*g})`);gr.addColorStop(1,'rgba(70,200,150,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(p.x,p.y*K,r,r*0.45,0,0,7);ctx.fill();}
  }
  for(const e of info.eyes){
    if(g<=0.02)continue;
    const a=g*e.vis;
    const gr=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,4.5);gr.addColorStop(0,`rgba(200,255,232,${a})`);gr.addColorStop(0.25,`rgba(90,240,180,${a*0.8})`);gr.addColorStop(1,'rgba(40,200,140,0)');
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(e.x,e.y,4.5,0,7);ctx.fill();
    // đuôi lửa bốc ngược về sau đầu
    const t=fx.t*6+e.x*0.3;
    ctx.beginPath();ctx.moveTo(e.x-1.2,e.y);
    const tx=e.x+e.dir.x*7+Math.sin(t)*2-3,ty=e.y+e.dir.y*7-2;
    ctx.quadraticCurveTo(e.x+e.dir.x*4+Math.sin(t*1.3)*2,e.y+e.dir.y*4,tx,ty);
    ctx.quadraticCurveTo(e.x+e.dir.x*4+1,e.y+e.dir.y*4,e.x+1.2,e.y);
    ctx.fillStyle=`rgba(110,245,190,${a*0.4})`;ctx.fill();
    ctx.beginPath();ctx.arc(e.x,e.y,0.8,0,7);ctx.fillStyle=`rgba(240,255,248,${a})`;ctx.fill();
  }
  const c=info.core;
  if(c.screen&&g>0.02){
    const {x,y}=c.screen;
    const fl=1+0.15*Math.sin(fx.t*11+soldier.id)+0.08*Math.sin(fx.t*23);
    const gr=ctx.createRadialGradient(x,y,0,x,y,26*fl);gr.addColorStop(0,`rgba(120,255,200,${0.5*g})`);gr.addColorStop(0.3,`rgba(60,210,150,${0.22*g})`);gr.addColorStop(1,'rgba(30,160,110,0)');
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,26*fl,0,7);ctx.fill();
    // ngọn lửa
    for(const [h,w,col] of [[15,6,`rgba(60,220,160,${0.5*g})`],[10,4,`rgba(150,255,215,${0.7*g})`],[5.5,2.2,`rgba(240,255,250,${0.9*g})`]]){
      const hh=h*fl,sw=Math.sin(fx.t*7+h)*1.6;
      ctx.beginPath();ctx.moveTo(x-w,y+2);ctx.quadraticCurveTo(x-w*1.05,y-hh*0.45,x+sw,y-hh);ctx.quadraticCurveTo(x+w*1.05,y-hh*0.45,x+w,y+2);ctx.quadraticCurveTo(x,y+w*0.9,x-w,y+2);
      ctx.fillStyle=col;ctx.fill();
    }
  }
  ctx.restore();
}
export {palette};
