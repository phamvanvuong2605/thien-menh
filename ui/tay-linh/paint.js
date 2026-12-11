// Các lớp vẽ bằng mã cho Tây Lĩnh: sơn mạch thủy mặc, mây mềm, Hắc Vụ theo khe, quầng đèn và nhánh trúc nhẹ.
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
const fbm=(n,x,oct=5)=>{let v=0,a=.5,f=1;for(let i=0;i<oct;i++){v+=a*n(x*f+i*19.7);a*=.5;f*=2.05;}return v;};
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

// ---------- Sơn mạch thủy mặc viễn cảnh (luôn kéo kín xuống đáy, không cắt cụt) ----------
export function bakeRidges(palette,q,{width,height,seed=5}) {
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  g.scale(q,q);
  const bands=[
    {base:.54,amp:.26,freq:.0042,color:palette.far,mist:.52,off:0,peaks:5},
    {base:.66,amp:.22,freq:.0055,color:mixColor(palette.far,palette.mid,.5),mist:.42,off:37,peaks:4},
    {base:.78,amp:.18,freq:.0068,color:palette.mid,mist:.32,off:81,peaks:4}
  ];
  bands.forEach((band,bi)=>{
    const n=noiseFn(seed+bi*31),r=mulberry(seed*11+bi);
    const peaks=Array.from({length:band.peaks},(_,pi)=>({
      x:width*((pi+.25+r()*.5)/band.peaks),
      w:48+r()*72,
      h:.10+r()*.18
    }));
    g.beginPath();g.moveTo(-10,height);
    for(let x=-10;x<=width+10;x+=4){
      let y=height*band.base-height*band.amp*Math.pow(fbm(n,x*band.freq+band.off,5),1.45)*1.75;
      for(const p of peaks){
        const d=(x-p.x)/p.w;
        y-=height*p.h*Math.exp(-d*d*1.3);
      }
      g.lineTo(x,Math.max(height*.08,y));
    }
    g.lineTo(width+10,height);g.closePath();
    const grad=g.createLinearGradient(0,height*(band.base-band.amp-.12),0,height);
    grad.addColorStop(0,lighten(band.color,.14));
    grad.addColorStop(.52,band.color);
    grad.addColorStop(1,mixColor(band.color,palette.sky[3],.48));
    g.fillStyle=grad;g.globalAlpha=.92;g.fill();
    // Sương mờ chân dãy núi
    const m=g.createLinearGradient(0,height*(band.base-.05),0,height);
    m.addColorStop(0,rgba(palette.sky[3],0));
    m.addColorStop(.55,rgba(palette.sky[3],band.mist*.75));
    m.addColorStop(1,rgba(palette.sky[3],band.mist));
    g.globalAlpha=1;g.fillStyle=m;g.globalCompositeOperation='source-atop';g.fillRect(0,0,width,height);
    g.globalCompositeOperation='source-over';
  });
  // Làm tan êm phần đáy để hòa vào tầng tranh bên dưới
  g.globalCompositeOperation='destination-in';
  const fade=g.createLinearGradient(0,0,0,height);
  fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(.78,'rgba(0,0,0,1)');fade.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=fade;g.fillRect(0,0,width,height);
  g.globalCompositeOperation='source-over';
  return c;
}

// ---------- Hòa tranh gốc vào cảnh theo giờ, không dùng ctx.filter nặng trên CPU ----------
export function bakePainting(img,palette,q,{crop,width,fade,side=0,tintAlpha=1,dayArt=false,maskMoon=false}) {
  const [sx,sy,sw,sh]=crop;
  const height=width*sh/sw;
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  g.drawImage(img,sx,sy,sw,sh,0,0,c.width,c.height);
  const nightness=Math.min(1,Math.max(0,(palette.lampStrength-.22)/.78));
  // Tranh gốc vẽ ban ngày (như Thôn Khởi Nguyên, thung lũng) cần tối sâu về lam bạc khi vào đêm trăng/hoàng hôn.
  if(dayArt&&nightness>.02){
    g.globalCompositeOperation='multiply';
    const mulColor=palette.phaseId==='dusk'?'#8a6c5e':'#365373';
    g.globalAlpha=nightness*(palette.phaseId==='dusk'?.55:.82);
    g.fillStyle=mulColor;
    g.fillRect(0,0,c.width,c.height);
    g.globalCompositeOperation='source-atop';
    g.globalAlpha=nightness*(palette.phaseId==='dusk'?.24:.48);
    g.fillStyle=palette.phaseId==='dusk'?'#2e1f28':'#081526';
    g.fillRect(0,0,c.width,c.height);
    g.globalAlpha=1;
  }
  // Nhuộm sắc giờ thực nhẹ nhàng
  g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(palette.tint,palette.tintAlpha*tintAlpha*(dayArt&&palette.phaseId==='night'?.45:1));
  g.fillRect(0,0,c.width,c.height);
  // Nâng nhẹ độ sáng ban ngày cho tranh nền đêm (tay-linh.webp)
  if(!dayArt&&palette.bright>1.05){
    g.globalCompositeOperation='screen';
    g.fillStyle=rgba(palette.tint,Math.min(.22,(palette.bright-1.02)*.9));
    g.fillRect(0,0,c.width,c.height);
  }
  // Mặt nạ dọc êm
  g.globalCompositeOperation='destination-in';
  const v=g.createLinearGradient(0,0,0,c.height);
  for(const [t,a] of fade)v.addColorStop(t,`rgba(0,0,0,${a})`);
  g.fillStyle=v;g.fillRect(0,0,c.width,c.height);
  if(side>0){
    const h=g.createLinearGradient(0,0,c.width,0);
    h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(side,'rgba(0,0,0,1)');h.addColorStop(1-side,'rgba(0,0,0,1)');h.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=h;g.fillRect(0,0,c.width,c.height);
  }
  if(maskMoon){
    g.globalCompositeOperation='destination-out';
    const mx=c.width*.77,my=c.height*.09,mr=c.width*.12;
    const mg=g.createRadialGradient(mx,my,mr*.15,mx,my,mr);
    mg.addColorStop(0,'rgba(0,0,0,1)');mg.addColorStop(.55,'rgba(0,0,0,.92)');mg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=mg;g.fillRect(mx-mr,my-mr,mr*2,mr*2);
  }
  g.globalCompositeOperation='source-over';
  return {canvas:c,width,height};
}

// Bóng tượng/bia hòa theo giờ thực, mờ chân nhẹ vào rêu sương (không dùng ctx.filter)
export function bakeSprite(img,palette,q,{width,tintAlpha=.75,rim=.18,fadeBottom=.18}) {
  const height=width*img.naturalHeight/img.naturalWidth;
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');
  g.drawImage(img,0,0,c.width,c.height);
  g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(palette.tint,palette.tintAlpha*tintAlpha);
  g.fillRect(0,0,c.width,c.height);
  if(rim){
    const l=g.createLinearGradient(0,0,c.width,c.height);
    l.addColorStop(0,rgba(palette.glow,rim));l.addColorStop(.52,rgba(palette.glow,0));l.addColorStop(1,rgba('#000000',rim*.75));
    g.fillStyle=l;g.fillRect(0,0,c.width,c.height);
  }
  if(fadeBottom>0){
    g.globalCompositeOperation='destination-in';
    const fb=g.createLinearGradient(0,c.height*(1-fadeBottom),0,c.height);
    fb.addColorStop(0,'rgba(0,0,0,1)');fb.addColorStop(1,'rgba(0,0,0,0.08)');
    g.fillStyle=fb;g.fillRect(0,0,c.width,c.height);
  }
  g.globalCompositeOperation='source-over';
  return {canvas:c,width,height};
}

// ---------- Mây biển mềm tầng giữa ----------
export function bakeClouds(palette,q,count=6) {
  const out=[],r=mulberry(77);
  for(let k=0;k<count;k++){
    const w=560+r()*260,h=150+r()*70;
    const c=makeCanvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);
    const blobs=18+Math.floor(r()*8);
    for(let i=0;i<blobs;i++){
      const t=i/(blobs-1);
      const bx=w*(.10+.80*t)+(r()-.5)*42,by=h*(.56-Math.sin(t*Math.PI)*.16)+(r()-.5)*h*.24;
      const br=h*(.24+r()*.28)*(.72+Math.sin(t*Math.PI)*.48);
      const rg=g.createRadialGradient(bx,by,0,bx,by,br);
      rg.addColorStop(0,rgba(palette.cloud,.52));rg.addColorStop(.55,rgba(palette.cloud,.22));rg.addColorStop(1,rgba(palette.cloud,0));
      g.fillStyle=rg;g.fillRect(bx-br,by-br,br*2,br*2);
    }
    g.globalCompositeOperation='source-atop';
    const shade=g.createLinearGradient(0,h*.22,0,h);
    shade.addColorStop(0,rgba(lighten(palette.cloud,.32),.20));
    shade.addColorStop(1,rgba(mixColor(palette.cloud,palette.mid,.55),.28));
    g.fillStyle=shade;g.fillRect(0,0,w,h);
    out.push({canvas:c,width:w,height:h});
  }
  return out;
}

// ---------- Hắc Vụ: dải khói nặng lam mực, viền lục trầm mỏng, không bịt mù cảnh ----------
export function bakeMist(palette,q,count=4) {
  const out=[],r=mulberry(404);
  for(let k=0;k<count;k++){
    const w=340+r()*90,h=170+r()*45;
    const c=makeCanvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);
    const blobs=10+Math.floor(r()*5);
    for(let i=0;i<blobs;i++){
      const t=i/(blobs-1);
      const bx=w*(.18+.64*t)+(r()-.5)*36;
      const by=h*(.48+(r()-.5)*.28);
      const br=h*(.26+r()*.24);
      const rg=g.createRadialGradient(bx,by,0,bx,by,br);
      rg.addColorStop(0,rgba(palette.mistCore,.42));
      rg.addColorStop(.48,rgba(mixColor(palette.mistCore,palette.mistEdge,.52),.22));
      rg.addColorStop(.82,rgba(palette.mistEdge,.09));
      rg.addColorStop(1,rgba(palette.mistEdge,0));
      g.fillStyle=rg;g.fillRect(bx-br,by-br,br*2,br*2);
    }
    out.push({canvas:c,width:w,height:h});
  }
  return out;
}

// ---------- Quầng sáng ----------
export function bakeGlow(color,size=64) {
  const c=makeCanvas(size,size),g=c.getContext('2d');
  const rg=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);
  rg.addColorStop(0,rgba(color,1));rg.addColorStop(.20,rgba(color,.68));rg.addColorStop(.52,rgba(color,.18));rg.addColorStop(1,rgba(color,0));
  g.fillStyle=rg;g.fillRect(0,0,size,size);
  return c;
}

// ---------- Nhánh trúc tiền cảnh thanh thoát (chỉ điểm xuyết mép ngoài, không che cảnh) ----------
export function bakeBamboo(palette,q,{width,height,seed,flip=false}) {
  const c=makeCanvas(width*q,height*q),g=c.getContext('2d');g.scale(q,q);
  if(flip){g.translate(width,0);g.scale(-1,1);}
  const r=mulberry(seed);
  const stalk=mixColor(palette.near,'#040b0a',.65),leaf=mixColor(palette.near,'#06120f',.52);
  const stalks=[
    {x:width*.08,w:6.5,lean:width*.22},
    {x:width*.22,w:4.5,lean:width*.30}
  ];
  for(const s of stalks){
    g.strokeStyle=stalk;g.lineWidth=s.w;g.lineCap='round';
    g.beginPath();g.moveTo(s.x,height+10);g.quadraticCurveTo(s.x+s.lean*.35,height*.55,s.x+s.lean,-10);g.stroke();
    for(let y=80;y<height;y+=95+r()*35){
      const t=1-y/height,x=s.x+s.lean*(t*(2-t));
      g.strokeStyle=rgba('#000000',.35);g.lineWidth=1.8;g.beginPath();g.moveTo(x-s.w*.55,y);g.lineTo(x+s.w*.55,y);g.stroke();
    }
  }
  g.fillStyle=leaf;
  for(let i=0;i<24;i++){
    const s=stalks[i%stalks.length];
    const y=height*(.05+r()*.78),t=1-y/height,x=s.x+s.lean*(t*(2-t));
    const len=38+r()*56,ang=-.2+r()*.95;
    g.save();g.translate(x,y);g.rotate(.25+ang);
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,-len*.08,len,len*.02);g.quadraticCurveTo(len*.5,len*.06,0,0);g.fill();
    g.restore();
  }
  g.globalCompositeOperation='destination-in';
  const f=g.createLinearGradient(0,0,width,0);
  f.addColorStop(0,'rgba(0,0,0,.92)');f.addColorStop(.55,'rgba(0,0,0,.65)');f.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=f;g.fillRect(0,0,width,height);
  return c;
}
