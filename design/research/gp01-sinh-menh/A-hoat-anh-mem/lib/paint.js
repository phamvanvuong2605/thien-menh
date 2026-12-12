// TÀI SẢN THỬ — vẽ bằng mã để kiểm chứng kỹ thuật khớp nối. KHÔNG phải tranh Thạch Tam chính thức, không dùng để đánh giá tạo hình.
// Mỗi dải được vẽ duỗi thẳng (u ngang, v dọc) với chi tiết hội họa giả lập: nét vải, gân tay, mép xắn, miếng vá, đai, vết mồ hôi.
// Chi tiết cố ý có cấu trúc rõ (đường, sọc) để thấy ngay khi bị kéo méo hay lệch ở đường nối.
import {STRIPS,rPos,rNeg,LIGHT,REST_ANGLES,bakedLightDir,ss} from './body.js';
import {fbm2,noise2} from '../../../gr02-vertical-slice/labs/shared/noise.js';
export const PPU=6, PAD=4; // điểm ảnh trên một đơn vị thế giới
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const C={skin:hex('#8a5f45'),skinD:hex('#6a4634'),cloth:hex('#5b4a3a'),clothD:hex('#33281f'),clothL:hex('#7d6650'),patch:hex('#6d5a45'),
  pants:hex('#3f3a33'),pantsL:hex('#5a534a'),sash:hex('#6b2f28'),vein:hex('#9c6e52'),scar:hex('#b08a70')};
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function stripTexSize(st){const vmax=Math.max(...st.prof.map(p=>p[1])),vmin=Math.max(...st.prof.map(p=>p[2]));
  return {W:Math.ceil((st.uMax-st.uMin)*PPU)+2*PAD,H:Math.ceil((vmax+vmin)*PPU)+2*PAD,vmin,vmax};}
// Màu gốc (albedo) theo vật liệu ở (u, v).
function albedo(st,u,v){
  const r=v>=0?rPos(st,u):rNeg(st,u),s=v/Math.max(r,.5);
  const grain=fbm2(u*.9,v*.22,st.far?11:3,3)-.5,blot=fbm2(u*.12,v*.12,7,3)-.5; // nét cọ dọc dải + mảng lớn
  let c;
  if(st.kind==='arm'){
    if(u<34){c=mixc(C.cloth,C.clothL,.35+grain*.9+blot*.6);
      if(u>1&&u<13&&v>-6&&v<7){c=mixc(C.patch,C.clothL,.3+grain);if(Math.abs(u-1.5)<.4||Math.abs(u-12.5)<.4||Math.abs(v+5.5)<.4||Math.abs(v-6.5)<.4)c=mixc(c,C.clothD,.7);} // miếng vá vai
      if(Math.abs(((u*.55+v*.25)%3+3)%3-1.5)<.12)c=mixc(c,C.clothD,.35);} // sợi vải chéo
    else if(u<39){c=mixc(C.clothD,C.cloth,.45+grain);const k=(u-34)/5;if(Math.abs(Math.sin(k*Math.PI*2.5+v*.15))<.18)c=mixc(c,C.clothD,.6);} // mép tay áo xắn
    else{c=mixc(C.skin,C.skinD,.35+grain*.7+blot*.5);
      if(u>41&&u<66){for(const off of [-3.5,1.5,4.5]){const vy=off+Math.sin(u*.33+off)*1.3;if(Math.abs(v-vy)<.32)c=mixc(c,C.vein,.75);}} // gân
      if(u>55&&u<60&&Math.abs(v+2-(u-55)*.4)<.3)c=mixc(c,C.scar,.9); // sẹo nhỏ
      if(u>67){c=mixc(C.skinD,C.skin,.45+grain*.6);if(u>74&&[-3,0,3].some(o=>Math.abs(v-o)<.25))c=mixc(c,C.clothD,.45);if(u>78&&Math.abs(u-79)<.3)c=mixc(c,C.clothD,.5);}}
  }else if(st.kind==='leg'){
    if(u<61){c=mixc(C.pants,C.pantsL,.3+grain*.8+blot*.6);if(u>42&&u<55)c=mixc(c,[.62,.6,.56],.22*ss(55,47,Math.abs(u-48.5)*4)*(1-Math.abs(s)));
      if(Math.abs(((u*.5-v*.3)%2.6+2.6)%2.6-1.3)<.1)c=mixc(c,[.15,.13,.11],.3);}
    else if(u<66){c=mixc([.18,.16,.14],C.pants,.5+grain);if(Math.abs(Math.sin((u-61)*2.2+v*.2))<.2)c=mixc(c,[.1,.09,.08],.6);} // ống quần xắn
    else{c=mixc(C.skin,C.skinD,.4+grain*.7+blot*.5);if(u>70&&u<84&&Math.abs(v-1.5+Math.sin(u*.4))<.3)c=mixc(c,C.vein,.6);}
  }else{ // thân
    if(u<62){c=mixc(C.cloth,C.clothL,.35+grain*.9+blot*.6);
      if(u>-2&&u<5)c=mixc(C.sash,[.55,.25,.21],.4+grain);                                          // đai son
      if(u<-11)c=mixc(c,C.clothD,.55);                                                               // gấu áo
      if(Math.abs(v-(2+(58-u)*.42))<.45&&u>28&&u<58)c=mixc(c,C.clothD,.8);                          // vạt chéo áo cánh
      if(u>44&&u<56&&v<-5&&v>-12)c=mixc(c,C.clothD,.28*(1-Math.abs(u-50)/6));                         // mồ hôi
      if(u>5&&Math.abs(((u*.45+v*.2)%3.2+3.2)%3.2-1.6)<.12)c=mixc(c,C.clothD,.3);}
    else{c=mixc(C.skin,C.skinD,.4+grain*.6);}
  }
  return c;
}
// Tô sáng hình trụ: pháp tuyến ngang s = v/r. Lt: hướng sáng trong hệ toạ độ tranh.
export function shade(s,Lt,Lz=LIGHT.z){const n=Math.hypot(Lt.x,Lt.y,Lz),lx=Lt.y/n,lz=Lz/n,nz=Math.sqrt(Math.max(0,1-s*s));
  const d=Math.max(0,s*lx+nz*lz),b=Math.max(0,-s*lx);return [.42+.75*d+.10*b,.42+.75*d+.07*b,.42+.75*d+.04*b];}
// policy: 'x' | 'rest' | 'live' (live = chỉ albedo, sáng do shader).
export function paintStrip(st,policy){
  const {W,H,vmin}=stripTexSize(st),cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),img=cx.createImageData(W,H),D=img.data;
  const Lx=bakedLightDir('x',0);const Lr=st.bones.map(id=>bakedLightDir('rest',REST_ANGLES[id]??0));
  for(let py=0;py<H;py++){const v=(py+.5-PAD)/PPU-vmin;for(let px=0;px<W;px++){const u=(px+.5-PAD)/PPU+st.uMin;
    const r=v>=0?rPos(st,u):rNeg(st,u),edge=(r-Math.abs(v))*PPU;const a=Math.max(0,Math.min(1,edge+.5));const o=(py*W+px)*4;if(a<=0){D[o+3]=0;continue;}
    let c=albedo(st,u,v);const s=Math.max(-1,Math.min(1,v/Math.max(r,.5)));
    if(policy!=='live'){let Lt=Lx;if(policy==='rest'){let i=0;while(i<st.bones.length-1&&u>=st.x[i+1])i++;Lt=Lr[i];
        // trộn hướng sáng mượt qua khớp để không có vạch
        if(i>0&&u-st.x[i]<3){const t=.5+(u-st.x[i])/6;Lt={x:Lr[i-1].x*(1-t)+Lr[i].x*t,y:Lr[i-1].y*(1-t)+Lr[i].y*t};}
        else if(i<st.bones.length-1&&st.x[i+1]-u<3){const t=.5-(st.x[i+1]-u)/6;Lt={x:Lr[i].x*(1-t)+Lr[i+1].x*t,y:Lr[i].y*(1-t)+Lr[i+1].y*t};}}
      const sh=shade(s,Lt);c=c.map((x,k)=>x*sh[k]);}
    if(st.far)c=c.map(x=>x*.82); // lớp xa tối hơn một bậc (PRODUCTION_PACK §2.4)
    D[o]=Math.min(255,c[0]*255);D[o+1]=Math.min(255,c[1]*255);D[o+2]=Math.min(255,c[2]*255);D[o+3]=a*255;}}
  cx.putImageData(img,0,0);return cv;
}
// Lớp cứng: đầu (không có mắt — mắt là lớp riêng cho phòng thử thứ cấp), bàn chân, búa, đục. Vẽ Canvas2D, sáng nướng theo thế giới.
export function paintSprite(kind){
  const cv=document.createElement('canvas'),S=PPU*2;let w,h,ax,ay;const x=cv.getContext('2d');
  const grad=(x0,y0,x1,y1,stops)=>{const g=x.createLinearGradient(x0,y0,x1,y1);stops.forEach(([t,c])=>g.addColorStop(t,c));return g;};
  if(kind==='head'){const r=12;w=h=Math.ceil(r*3.2*S);cv.width=w;cv.height=h;ax=w/2;ay=h/2;x.translate(ax,ay);x.scale(S,S);
    const g=x.createRadialGradient(-r*.35,-r*.4,1,0,0,r*1.3);g.addColorStop(0,'#b88663');g.addColorStop(.55,'#8a5f45');g.addColorStop(1,'#5a3b2b');x.fillStyle=g;
    x.beginPath();x.moveTo(-r*.95,-r*.2);x.quadraticCurveTo(-r*.9,-r*1.05,0,-r*1.05);x.quadraticCurveTo(r*.85,-r*.95,r*.92,-r*.3);x.lineTo(r*1.22,r*.12);x.lineTo(r*.95,r*.3);x.quadraticCurveTo(r*1.02,r*.5,r*.92,r*.62);x.lineTo(r*.85,r*.95);x.quadraticCurveTo(r*.3,r*1.12,-r*.25,r*.88);x.quadraticCurveTo(-r*.85,r*.6,-r*.95,-r*.2);x.closePath();x.fill();
    x.fillStyle='rgba(40,28,22,.35)';x.beginPath();x.ellipse(r*.45,r*.7,r*.45,r*.28,.3,0,7);x.fill();
    x.fillStyle='#5a3b2b';x.beginPath();x.ellipse(-r*.2,r*.05,r*.22,r*.3,0,0,7);x.fill();
    x.fillStyle='rgba(40,26,18,.55)';x.beginPath();x.ellipse(r*.66,-r*.12,r*.17,r*.12,0,0,7);x.fill(); // hốc mắt
    x.strokeStyle='#2a1c14';x.lineWidth=1.6;x.beginPath();x.moveTo(r*.42,-r*.3);x.lineTo(r*.8,-r*.35);x.stroke();
    x.strokeStyle='rgba(30,20,14,.5)';x.lineWidth=.6;x.beginPath();x.moveTo(r*.82,-r*.02);x.lineTo(r*.97,r*.1);x.stroke();
    const kg=x.createLinearGradient(0,-r*1.3,0,-r*.2);kg.addColorStop(0,'#5a4636');kg.addColorStop(1,'#2e231b');x.fillStyle=kg;
    x.beginPath();x.moveTo(-r*1.02,-r*.15);x.quadraticCurveTo(-r*1.05,-r*1.2,0,-r*1.18);x.quadraticCurveTo(r*.9,-r*1.1,r*.88,-r*.45);x.quadraticCurveTo(r*.2,-r*.65,-r*1.02,-r*.15);x.fill();
    x.beginPath();x.ellipse(-r*1.05,-r*.35,r*.32,r*.26,0,0,7);x.fill();
    x.strokeStyle='rgba(120,100,80,.35)';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-r*.9,-r*(.4+i*.2));x.quadraticCurveTo(0,-r*(.75+i*.15),r*.8,-r*(.55+i*.12));x.stroke();}
    return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='foot'){w=Math.ceil(26*S);h=Math.ceil(12*S);cv.width=w;cv.height=h;ax=6*S;ay=4*S;x.translate(ax,ay);x.scale(S,S);
    x.fillStyle=grad(-6,0,19,0,[[0,'#8a5f45'],[1,'#5a3b2b']]);x.beginPath();x.moveTo(-5,-1);x.quadraticCurveTo(-8,6,-4,7);x.lineTo(19,7);x.quadraticCurveTo(19,2,5,-2);x.closePath();x.fill();
    x.fillStyle='#3a2a20';x.fillRect(-4,6,23,1.2);return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='hammer'){w=Math.ceil(40*S);h=Math.ceil(28*S);cv.width=w;cv.height=h;ax=8*S;ay=14*S;x.translate(ax,ay);x.scale(S,S);
    x.fillStyle=grad(0,-2.4,0,2.4,[[0,'#8d6a48'],[.5,'#6a4a30'],[1,'#3e2a1a']]);x.fillRect(-5,-2.3,27,4.6);
    x.fillStyle=grad(16,0,28,0,[[0,'#c3cccb'],[.4,'#6f7a7c'],[1,'#3a4243']]);x.fillRect(16,-11,12,22);x.fillStyle='rgba(20,22,22,.5)';x.fillRect(16,-11,12,2.5);x.fillRect(16,8.5,12,2.5);
    return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='chisel'){w=Math.ceil(38*S);h=Math.ceil(10*S);cv.width=w;cv.height=h;ax=4*S;ay=5*S;x.translate(ax,ay);x.scale(S,S);
    x.fillStyle=grad(0,-2.6,0,2.6,[[0,'#c3cccb'],[.5,'#6f7a7c'],[1,'#3a4243']]);x.beginPath();x.moveTo(0,-2.6);x.lineTo(30,-1.2);x.lineTo(31,0);x.lineTo(30,1.2);x.lineTo(0,2.6);x.closePath();x.fill();
    x.fillStyle='#3a4243';x.beginPath();x.arc(0,0,3.4,0,7);x.fill();return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='eye'){w=h=Math.ceil(6*S);cv.width=w;cv.height=h;ax=ay=3*S;x.translate(ax,ay);x.scale(S,S);x.fillStyle='#d8cfc0';x.beginPath();x.ellipse(0,0,2.2,1.35,0,0,7);x.fill();return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='pupil'){w=h=Math.ceil(3*S);cv.width=w;cv.height=h;ax=ay=1.5*S;x.translate(ax,ay);x.scale(S,S);x.fillStyle='#2a1a12';x.beginPath();x.arc(0,0,1.05,0,7);x.fill();x.fillStyle='rgba(255,250,240,.7)';x.beginPath();x.arc(-.35,-.35,.25,0,7);x.fill();return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='lid'){w=Math.ceil(6*S);h=Math.ceil(4*S);cv.width=w;cv.height=h;ax=3*S;ay=.5*S;x.translate(ax,ay);x.scale(S,S);x.fillStyle='#7a5340';x.beginPath();x.moveTo(-2.7,0);x.lineTo(2.7,0);x.lineTo(2.7,2.1);x.ellipse(0,2.1,2.7,.85,0,0,Math.PI);x.closePath();x.fill();x.strokeStyle='#2a1c14';x.lineWidth=.45;x.beginPath();x.ellipse(0,2.1,2.6,.8,0,.15,Math.PI-.15);x.stroke();return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  if(kind==='tail'){w=Math.ceil(9*S);h=Math.ceil(5*S);cv.width=w;cv.height=h;ax=1*S;ay=2.5*S;x.translate(ax,ay);x.scale(S,S);x.fillStyle=grad(0,-2,0,2,[[0,'#5a4636'],[1,'#2e231b']]);
    x.beginPath();x.moveTo(-.5,-1.6);x.quadraticCurveTo(4,-2.1,7.5,-1.1);x.lineTo(7.8,1.2);x.quadraticCurveTo(4,1.9,-.5,1.6);x.closePath();x.fill();x.strokeStyle='rgba(210,200,185,.45)';x.lineWidth=.35;x.beginPath();x.moveTo(7.6,-1.1);x.lineTo(7.8,1.2);x.stroke();return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
  throw new Error(kind);
}
