// TÀI SẢN THỬ — KHÔNG PHẢI TRANH THẠCH TAM CHÍNH THỨC.
// Vẽ bằng mã từng bộ phận (trụ có đổ sáng, vân cọ giả, dấu "THỬ") đúng kích thước, pivot và khớp con của bảng bộ phận,
// để kiểm chứng công cụ lắp ráp, khe hở khớp và quy ước ánh sáng trước khi có tranh thật.
// conv: 'axis' — vẽ duỗi theo trục x (PRODUCTION_PACK mục 2); 'rest' — vẽ theo hướng xương ở tư thế nghỉ, ánh sáng thế giới.
import {PALETTE} from './format.js';
const LIGHT=-125*Math.PI/180; // hướng về phía nguồn sáng trong ảnh: trên trái, 35° so với phương đứng

function shapes(p,B){ // hình trong hệ toạ độ của xương (đơn vị thế giới), pivot ở (0,0), trục +x
  const s=p.spec,L=s.len,w=s.halfW,C=(a,b,r0,r1,m)=>({a,b,r0,r1,m});
  switch(p.id){
    case 'head':{const h=B.head;return [C([0,-.2*h],[.05*h,-.75*h],.5*h,.55*h,'skin'),C([.05*h,-1.05*h],[.15*h,-1.05*h],h,h,'skin'),C([.95*h,-1.15*h],[1.18*h,-.85*h],.16*h,.12*h,'skin'),
      C([-.7*h,-1.5*h],[.6*h,-1.62*h],.34*h,.32*h,'cloth'),C([-.85*h,-1.3*h],[-.95*h,-.95*h],.18*h,.13*h,'cloth')];}
    case 'neck':return [C([0,0],[L-1,0],7,7,'skin')];
    case 'chest':return [C([0,0],[L,0],w*.9,w*.92,'cloth')];
    case 'belly':return [C([0,0],[L-14,0],w*.92,w*.9,'cloth')];
    case 'sash':return [C([0,0],[L-8,0],3.6,3.6,'sash')];
    case 'shin_n':case 'shin_f':return [C([L*.22,0],[L,0],w*.78,w*.6,'skin'),C([0,0],[L*.22,0],w*.9,w*.92,'pants')];
    case 'thigh_n':case 'thigh_f':return [C([0,0],[L,0],w*.92,w*.82,'pants')];
    case 'upperarm_n':case 'upperarm_f':return [C([0,0],[L,0],w*.92,w*.86,'cloth')];
    case 'forearm_n':case 'forearm_f':return [C([0,0],[L,0],w*.86,w*.76,'skin')];
    case 'hand_n_grip':case 'hand_f_chisel':{const h=B.hand;return [C([0,0],[h*1.1,0],h*.36,h*.62,'skin'),C([h*.3,-h*.4],[h*.75,-h*.68],h*.22,h*.2,'skin')];}
    case 'foot_n':case 'foot_f':return [C([-B.foot*.1,1],[B.foot*.62,3],3.4,2.6,'skin')];
    case 'hammer':return [C([.4,0],[20,0],1.5,2.3,'wood'),C([21,-1.2],[21,1.2],4.1,4.1,'steel')];
    case 'chisel':return [C([0,0],[30,0],2.6,1.3,'steel'),C([0,0],[.3,0],3.2,3.2,'steel')];
  }
  return [C([0,0],[L,0],w,w,'cloth')];
}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

// Trả về {canvas, pivot, child, axisDeg}. theta: góc (rad) vẽ xương trong ảnh (0 cho 'axis', góc nghỉ cho 'rest').
export function paintPart(p,B,{ppu=4,theta=0,margin=null,seed=1}={}){
  const sh=shapes(p,B),c=Math.cos(theta),s=Math.sin(theta),T=([x,y])=>[x*c-y*s,x*s+y*c];
  let canvasW,canvasH,ox,oy;
  if(margin===null&&theta===0&&p.spec.w){canvasW=p.spec.w;canvasH=p.spec.h;ox=p.spec.pivot[0];oy=p.spec.pivot[1];} // đúng khung chuẩn
  else{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of sh)for(const [pt,r] of [[q.a,q.r0],[q.b,q.r1]]){const [X,Y]=T(pt);x0=Math.min(x0,X-r);y0=Math.min(y0,Y-r);x1=Math.max(x1,X+r);y1=Math.max(y1,Y+r);}
    const m=margin??2;canvasW=Math.ceil((x1-x0+2*m)*ppu);canvasH=Math.ceil((y1-y0+2*m)*ppu);ox=(m-x0)*ppu;oy=(m-y0)*ppu;}
  const cv=document.createElement('canvas');cv.width=canvasW;cv.height=canvasH;const x=cv.getContext('2d');const im=x.createImageData(canvasW,canvasH),d=im.data;
  const Lv=[Math.cos(LIGHT)*.75,Math.sin(LIGHT)*.75,.66],Bv=[.8,.1,.35]; // sáng chính + ánh dội ấm từ phải
  const caps=sh.map(q=>{const [ax,ay]=T(q.a),[bx,by]=T(q.b);return {ax:ax*ppu+ox,ay:ay*ppu+oy,bx:bx*ppu+ox,by:by*ppu+oy,r0:q.r0*ppu,r1:q.r1*ppu,pal:PALETTE[q.m].map(rgb)};});
  let rs=seed*9301+49297;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
  const grain=new Float32Array(canvasW*canvasH);for(let i=0;i<canvasW*canvasH/40;i++){const gx=rnd()*canvasW|0,gy=rnd()*canvasH|0,v=(rnd()-.5)*.16,len=4+rnd()*10;
    for(let k=0;k<len;k++){const X=gx+Math.round(k*Math.cos(theta+.3)),Y=gy+Math.round(k*Math.sin(theta+.3));if(X>=0&&Y>=0&&X<canvasW&&Y<canvasH)grain[Y*canvasW+X]+=v;}} // nét cọ giả
  for(let Y=0;Y<canvasH;Y++)for(let X=0;X<canvasW;X++){let best=null;
    for(const q of caps){const vx=q.bx-q.ax,vy=q.by-q.ay,l2=vx*vx+vy*vy||1;let t=((X+.5-q.ax)*vx+(Y+.5-q.ay)*vy)/l2;t=Math.max(0,Math.min(1,t));
      const px=q.ax+vx*t,py=q.ay+vy*t,r=q.r0+(q.r1-q.r0)*t,dx=X+.5-px,dy=Y+.5-py,dd=Math.hypot(dx,dy);
      if(dd<r+.7)best={q,nx:dx/r,ny:dy/r,cov:Math.min(1,r+.7-dd)};}
    if(!best)continue;const {q,nx,ny}=best,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
    const dif=Math.max(0,nx*Lv[0]+ny*Lv[1]+nz*Lv[2]),bou=Math.max(0,nx*Bv[0]+ny*Bv[1]+nz*Bv[2])*.25,[base,lit,dark]=q.pal;
    const k=Math.min(1,dif*1.15)+(grain[Y*canvasW+X]||0),i=(Y*canvasW+X)*4;
    for(let ch=0;ch<3;ch++){const v=k<.5?dark[ch]+(base[ch]-dark[ch])*k*2:base[ch]+(lit[ch]-base[ch])*(k-.5)*2;d[i+ch]=Math.max(0,Math.min(255,v+bou*40*(ch===0?1:ch===1?.75:.5)));}
    d[i+3]=Math.round(255*best.cov);}
  x.putImageData(im,0,0);
  // dấu "THỬ": không ai nhầm đây là tranh chính thức
  x.save();x.globalCompositeOperation='source-atop';x.translate(ox+Math.cos(theta)*p.spec.len*ppu*.5,oy+Math.sin(theta)*p.spec.len*ppu*.5);x.rotate(theta);
  x.font=`bold ${Math.max(9,Math.min(22,p.spec.halfW*ppu*.6))}px system-ui`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(255,240,200,.32)';x.fillText('THỬ',0,0);x.restore();
  const tp=([X,Y])=>{const [a,b]=T([X,Y]);return [+(a*ppu+ox).toFixed(1),+(b*ppu+oy).toFixed(1)];};
  const cd=p.spec.child?Math.hypot(p.spec.child[0]-p.spec.pivot[0],p.spec.child[1]-p.spec.pivot[1])/ppu:0;
  return {canvas:cv,pivot:tp([0,0]),child:p.child?tp([cd,0]):null,axisDeg:+(theta*180/Math.PI).toFixed(1)};
}
// Cả bộ. restAngles: {bone: rad} — chỉ cần cho conv 'rest'.
export function paintSet(cfg,B,{conv='axis',restAngles={}}={}){
  const out={};for(const p of cfg.parts){const th=conv==='rest'?(restAngles[p.bone]||0)+(p.offset?.rot||0)*Math.PI/180:0;
    out[p.id]=paintPart(p,B,{ppu:cfg.pxPerUnit,theta:th,seed:p.z+3});}
  return out;
}
