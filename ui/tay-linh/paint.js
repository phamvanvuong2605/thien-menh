// Các lớp vẽ bằng mã. Mỗi hàm bake* vẽ một lần lên canvas ngoài màn hình, bộ vẽ chỉ việc dán lại mỗi khung.
import {mixColor} from '../../game/tay-linh/sky.js';

export function mulberry(seed) {
  let s=seed|0;
  return ()=>{
    s=s+0x6d2b79f5|0;
    let t=Math.imul(s^s>>>15,1|s);
    t=t+Math.imul(t^t>>>7,61|t)^t;
    return ((t^t>>>14)>>>0)/4294967296;
  };
}
function noiseFn(seed) {
  const r=mulberry(seed),table=Array.from({length:256},r);
  return x=>{
    const i=Math.floor(x),f=x-i,a=table[i&255],b=table[(i+1)&255],t=f*f*(3-2*f);
    return a+(b-a)*t;
  };
}
const fbm=(n,x,oct=4)=>{let v=0,a=.5,f=1;for(let i=0;i<oct;i++){v+=a*n(x*f+i*17.3);a*=.5;f*=2.03;}return v;};
export function makeCanvas(w,h) {
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));
  return c;
}
const rgba=(hex,a)=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return `rgba(${r},${g},${b},${a})`;
};
export const lighten=(hex,t)=>mixColor(hex,'#ffffff',t);

// ---------- Núi xa nhiều lớp ----------
export function bakeRidges(palette,q,{width,height,seed=3}) {
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  g.scale(q,q);
  const bands=[
    {base:.52,amp:.30,freq:.0050,color:palette.far,mist:.60,off:0,spire:5},
    {base:.64,amp:.26,freq:.0062,color:mixColor(palette.far,palette.mid,.5),mist:.50,off:40,spire:4},
    {base:.76,amp:.22,freq:.0075,color:palette.mid,mist:.38,off:90,spire:3}
  ];
  bands.forEach((band,bi)=>{
    const n=noiseFn(seed+bi*31),r=mulberry(seed*7+bi);
    const spires=Array.from({length:band.spire},()=>({x:r()*width,w:18+r()*26,h:.18+r()*.28}));
    g.beginPath();g.moveTo(-10,height);
    for(let x=-10;x<=width+10;x+=4){
      let y=height*band.base-height*band.amp*Math.pow(fbm(n,x*band.freq+band.off,5),1.7)*2.2;
      for(const s of spires){const d=(x-s.x)/s.w;y-=height*s.h*Math.exp(-d*d)*(.6+.4*Math.exp(-d*d));}
      g.lineTo(x,y);
    }
    g.lineTo(width+10,height);g.closePath();
    const grad=g.createLinearGradient(0,height*(band.base-band.amp),0,height);
    grad.addColorStop(0,lighten(band.color,.10));
    grad.addColorStop(.55,band.color);
    grad.addColorStop(1,mixColor(band.color,palette.sky[3],.6));
    g.fillStyle=grad;g.globalAlpha=.94;g.fill();
    // Sương mỏng giữa các lớp núi
    const m=g.createLinearGradient(0,height*(band.base-.12),0,height*(band.base+.12));
    m.addColorStop(0,rgba(palette.sky[3],0));m.addColorStop(.6,rgba(palette.sky[3],band.mist));m.addColorStop(1,rgba(palette.sky[3],band.mist*.9));
    g.globalAlpha=1;g.fillStyle=m;g.globalCompositeOperation='source-atop';g.fillRect(0,0,width,height);
    g.globalCompositeOperation='source-over';
  });
  return c;
}

// ---------- Cột đá giữa biển mây ----------
function pillar(g,x,baseY,w,h,color,rim,dark,r) {
  const n=noiseFn(Math.floor(r()*1e6)),steps=36,left=[],right=[];
  for(let i=0;i<=steps;i++){
    const t=i/steps,y=baseY-h*t;
    const taper=1-.22*t*t-.10*t;
    const wob=1+.22*(fbm(n,t*4.2,3)-.5)*2;
    const half=w/2*taper*wob;
    left.push([x-half*(1+.10*Math.sin(t*11+x)),y]);
    right.push([x+half*(1+.08*Math.cos(t*9+x)),y]);
  }
  // Mũ tròn trên đỉnh cột
  const top=left.at(-1)[1]-w*.10;
  g.beginPath();g.moveTo(left[0][0],left[0][1]);
  for(const p of left)g.lineTo(p[0],p[1]);
  g.quadraticCurveTo(x-w*.08,top-w*.05,x+w*.05,top);
  g.quadraticCurveTo(x+w*.30,top+w*.02,right.at(-1)[0],right.at(-1)[1]);
  for(let i=right.length-1;i>=0;i--)g.lineTo(right[i][0],right[i][1]);
  g.closePath();
  const grad=g.createLinearGradient(x-w/2,0,x+w/2,0);
  grad.addColorStop(0,rim);grad.addColorStop(.38,color);grad.addColorStop(1,dark);
  g.fillStyle=grad;g.fill();
  g.save();g.clip();
  // Thớ đá dọc và vết nứt ngang
  g.lineWidth=1;
  for(let i=0;i<14;i++){
    const px=x-w/2+r()*w;
    g.strokeStyle=rgba(dark,.10+r()*.14);g.beginPath();g.moveTo(px,baseY);
    g.bezierCurveTo(px+r()*8-4,baseY-h*.3,px+r()*10-5,baseY-h*.6,px+r()*6-3,baseY-h);g.stroke();
  }
  for(let i=0;i<9;i++){
    const py=baseY-h*(.1+r()*.85);
    g.strokeStyle=rgba(dark,.12);g.beginPath();g.moveTo(x-w,py);g.quadraticCurveTo(x,py+r()*7,x+w,py+r()*4-2);g.stroke();
  }
  // Bóng đổ phía tối và ánh viền phía sáng
  const side=g.createLinearGradient(x-w/2,0,x+w/2,0);
  side.addColorStop(0,rgba(rim,.18));side.addColorStop(.35,rgba(rim,0));side.addColorStop(.7,rgba(dark,.0));side.addColorStop(1,rgba(dark,.45));
  g.fillStyle=side;g.fillRect(x-w,baseY-h-w,w*2,h+w*2);
  g.restore();
  // Rừng thông bám đỉnh và gờ đá
  const tree=mixColor(dark,'#0a1a14',.55);
  g.fillStyle=tree;
  for(let i=0;i<9+Math.floor(w/16);i++){
    const tx=x-w*.34+r()*w*.62,ty=top+w*.05+r()*w*.08,tr=w*(.05+r()*.07);
    g.beginPath();g.ellipse(tx,ty,tr*1.5,tr,0,0,Math.PI*2);g.fill();
  }
  for(let i=0;i<Math.floor(h/90);i++){
    const t=.22+r()*.7,y=baseY-h*t,side2=r()<.5?-1:1;
    const px=x+side2*w*.5*(taper_at(t));
    g.beginPath();g.ellipse(px,y,w*(.07+r()*.08),w*(.04+r()*.04),0,0,Math.PI*2);g.fill();
  }
  // Một hai cây thông lẻ trên đỉnh
  for(let i=0;i<2;i++){
    const tx=x-w*.15+r()*w*.3,ty=top+w*.03;
    g.fillStyle=tree;
    const th=w*(.36+r()*.2);
    g.beginPath();g.moveTo(tx-th*.28,ty);g.lineTo(tx,ty-th);g.lineTo(tx+th*.28,ty);g.closePath();g.fill();
    g.beginPath();g.moveTo(tx-th*.20,ty-th*.35);g.lineTo(tx,ty-th*1.1);g.lineTo(tx+th*.2,ty-th*.35);g.closePath();g.fill();
  }
}
const taper_at=t=>1-.22*t*t-.10*t;

export function bakePillars(palette,q,{width,height,seed,count,minW,maxW,minH,maxH,tone,baseFrom,baseTo}) {
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  g.scale(q,q);
  const r=mulberry(seed);
  const color=tone==='far'?mixColor(palette.far,palette.mid,.3):tone==='mid'?mixColor(palette.mid,palette.near,.35):mixColor(palette.near,palette.mid,.2);
  const rim=lighten(color,tone==='far'?.22:.28),dark=mixColor(color,'#050c10',tone==='near'?.55:.38);
  const items=Array.from({length:count},(_,i)=>({
    x:width*(i+.15+r()*.7)/count,w:minW+r()*(maxW-minW),h:minH+r()*(maxH-minH),b:baseFrom+r()*(baseTo-baseFrom)
  })).sort((a,b)=>a.b-b.b);
  for(const it of items)pillar(g,it.x,it.b,it.w,it.h,color,rim,dark,r);
  // Cho chân cột chìm vào sương
  const fog=g.createLinearGradient(0,baseFrom-minH*.4,0,baseTo+30);
  fog.addColorStop(0,rgba(palette.sky[3],0));fog.addColorStop(1,rgba(palette.sky[3],tone==='far'?.62:tone==='mid'?.46:.30));
  g.globalCompositeOperation='source-atop';g.fillStyle=fog;g.fillRect(0,0,width,height);
  return c;
}

// ---------- Tranh có sẵn, hòa vào cảnh ----------
// crop: [sx,sy,sw,sh]; fade: các điểm dừng độ đục theo chiều dọc; side: độ mờ hai mép ngang.
export function bakePainting(img,palette,q,{crop,width,fade,side=.04,brightness=1,saturate=1,contrast=1,tintAlpha=1}) {
  const [sx,sy,sw,sh]=crop;
  const height=width*sh/sw;
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  if('filter' in g)g.filter=`brightness(${brightness*palette.bright}) saturate(${saturate}) contrast(${contrast})`;
  g.drawImage(img,sx,sy,sw,sh,0,0,c.width,c.height);
  if('filter' in g)g.filter='none';
  // Nhuộm theo giờ: lớp màu chỉ phủ lên chỗ đã có tranh.
  g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(palette.tint,palette.tintAlpha*tintAlpha);g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation='destination-in';
  const v=g.createLinearGradient(0,0,0,c.height);
  for(const [t,a] of fade)v.addColorStop(t,`rgba(0,0,0,${a})`);
  g.fillStyle=v;g.fillRect(0,0,c.width,c.height);
  if(side>0){
    const h=g.createLinearGradient(0,0,c.width,0);
    h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(side,'rgba(0,0,0,1)');h.addColorStop(1-side,'rgba(0,0,0,1)');h.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=h;g.fillRect(0,0,c.width,c.height);
  }
  g.globalCompositeOperation='source-over';
  return {canvas:c,width,height};
}

// Bóng người (Thạch Vệ, bia) nhuộm theo giờ.
export function bakeSprite(img,palette,q,{width,brightness=1,saturate=1,tintAlpha=1,rim=0}) {
  const height=width*img.naturalHeight/img.naturalWidth;
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  if('filter' in g)g.filter=`brightness(${brightness*palette.bright}) saturate(${saturate})`;
  g.drawImage(img,0,0,c.width,c.height);
  if('filter' in g)g.filter='none';
  g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(palette.tint,palette.tintAlpha*tintAlpha);g.fillRect(0,0,c.width,c.height);
  if(rim){
    const l=g.createLinearGradient(0,0,c.width,c.height);
    l.addColorStop(0,rgba(palette.glow,rim));l.addColorStop(.5,rgba(palette.glow,0));l.addColorStop(1,rgba('#000000',rim*.9));
    g.fillStyle=l;g.fillRect(0,0,c.width,c.height);
  }
  g.globalCompositeOperation='source-over';
  return {canvas:c,width,height};
}

// ---------- Mây: các tấm mây mềm ----------
export function bakeClouds(palette,q,count=6) {
  const out=[],r=mulberry(77);
  for(let k=0;k<count;k++){
    const w=520+r()*260,h=150+r()*80;
    const c=makeCanvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);
    const blobs=16+Math.floor(r()*10);
    for(let i=0;i<blobs;i++){
      const t=i/(blobs-1);
      const bx=w*(.12+.76*t)+(r()-.5)*40,by=h*(.58-Math.sin(t*Math.PI)*.18)+(r()-.5)*h*.28;
      const br=h*(.22+r()*.30)*(.7+Math.sin(t*Math.PI)*.5);
      const rg=g.createRadialGradient(bx,by,0,bx,by,br);
      rg.addColorStop(0,rgba(palette.cloud,.60));rg.addColorStop(.55,rgba(palette.cloud,.26));rg.addColorStop(1,rgba(palette.cloud,0));
      g.fillStyle=rg;g.fillRect(bx-br,by-br,br*2,br*2);
    }
    // Đáy mây phẳng và hơi tối hơn
    g.globalCompositeOperation='source-atop';
    const shade=g.createLinearGradient(0,h*.25,0,h);
    shade.addColorStop(0,rgba(lighten(palette.cloud,.3),.15));shade.addColorStop(1,rgba(mixColor(palette.cloud,palette.mid,.6),.34));
    g.fillStyle=shade;g.fillRect(0,0,w,h);
    out.push({canvas:c,width:w,height:h});
  }
  return out;
}

// ---------- Hắc Vụ: khói đặc, lam mực, mép loãng ánh ngọc ----------
export function bakeMist(palette,q,count=4) {
  const out=[],r=mulberry(404);
  for(let k=0;k<count;k++){
    const size=300+r()*80;
    const c=makeCanvas(size*q,size*q*.75),g=c.getContext('2d');g.scale(q,q);
    const blobs=11+Math.floor(r()*6);
    for(let i=0;i<blobs;i++){
      const a=r()*Math.PI*2,d=r()*size*.22;
      const bx=size*.5+Math.cos(a)*d*1.5,by=size*.375+Math.sin(a)*d*.8;
      const br=size*(.16+r()*.17);
      const rg=g.createRadialGradient(bx,by,0,bx,by,br);
      rg.addColorStop(0,rgba(palette.mistCore,.62));
      rg.addColorStop(.5,rgba(mixColor(palette.mistCore,palette.mistEdge,.45),.30));
      rg.addColorStop(1,rgba(palette.mistEdge,0));
      g.fillStyle=rg;g.fillRect(bx-br,by-br,br*2,br*2);
    }
    out.push({canvas:c,width:size,height:size*.75});
  }
  return out;
}

// ---------- Quầng sáng ----------
export function bakeGlow(color,size=64) {
  const c=makeCanvas(size,size),g=c.getContext('2d');
  const rg=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);
  rg.addColorStop(0,rgba(color,1));rg.addColorStop(.18,rgba(color,.62));rg.addColorStop(.5,rgba(color,.16));rg.addColorStop(1,rgba(color,0));
  g.fillStyle=rg;g.fillRect(0,0,size,size);
  return c;
}

// ---------- Tiền cảnh: trúc ôm khung hình ----------
export function bakeBamboo(palette,q,{width,height,seed,flip=false}) {
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');g.scale(q,q);
  if(flip){g.translate(width,0);g.scale(-1,1);}
  const r=mulberry(seed);
  const stalk=mixColor(palette.near,'#050d0b',.62),leaf=mixColor(palette.near,'#07130f',.5);
  const stalks=Array.from({length:6},(_,i)=>({x:width*(.04+i*.08)+r()*14,w:7+r()*7,lean:(r()-.2)*22}));
  for(const s of stalks){
    g.strokeStyle=stalk;g.lineWidth=s.w;g.lineCap='round';
    g.beginPath();g.moveTo(s.x,height+10);g.quadraticCurveTo(s.x+s.lean*.4,height*.5,s.x+s.lean,-10);g.stroke();
    g.strokeStyle=rgba(lighten(stalk,.25),.22);g.lineWidth=1.4;
    g.beginPath();g.moveTo(s.x-s.w*.25,height);g.quadraticCurveTo(s.x-s.w*.25+s.lean*.4,height*.5,s.x-s.w*.25+s.lean,0);g.stroke();
    for(let y=60;y<height;y+=70+r()*30){
      const t=1-y/height,x=s.x+s.lean*(t*(2-t));
      g.strokeStyle=rgba('#000000',.4);g.lineWidth=2;g.beginPath();g.moveTo(x-s.w/2,y);g.lineTo(x+s.w/2,y);g.stroke();
    }
  }
  g.fillStyle=leaf;
  for(let i=0;i<46;i++){
    const s=stalks[Math.floor(r()*stalks.length)];
    const t=r()*.8,y=height*(.04+t*.75),x=s.x+s.lean*((1-y/height)*(2-(1-y/height)));
    const dir=r()<.5?-1:1,len=70+r()*70,ang=-.25+r()*.9;
    g.save();g.translate(x,y);g.rotate(dir*(.5+ang));
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,-len*.07,len,len*.03*dir);g.quadraticCurveTo(len*.5,len*.05,0,0);g.fill();g.restore();
  }
  // Tối dần về mép ngoài để chữ đứng được trên vùng tối
  g.globalCompositeOperation='destination-in';
  const f=g.createLinearGradient(0,0,width,0);
  f.addColorStop(0,'rgba(0,0,0,1)');f.addColorStop(.7,'rgba(0,0,0,.9)');f.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=f;g.fillRect(0,0,width,height);
  return c;
}
