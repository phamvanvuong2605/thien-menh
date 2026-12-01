// MD1d · Bạch Cốt Tướng F2: tranh vẽ tay gắn khung xương 2D, kết xuất WebGL,
// chiếu sáng theo lớp như MD1. Tư thế sinh thủ tục từ trạng thái trong sim.
import {K,clamp,smooth,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {createSkinned} from './skinned.js';
import {longBone,palette,SHADOW} from './bone-paint.js';

// Khung xương theo tọa độ ảnh assets/ma-dao/f2/bach-cot-tuong.webp (770 × 672). Tranh quay trái.
// Khung xương MD1d (giữ nguyên để đối chiếu). Tọa độ ảnh assets/ma-dao/f2/bach-cot-tuong.webp (770 × 672), tranh quay trái.
export const F2_RIG_MD1D={
  anchor:[520,640],scale:0.41,span:[30,645],clothTop:300,
  core:[565,215],eyes:[[537,88],[560,88]],
  bones:[
    {name:'pelvis',head:[560,300],tail:[560,240],reach:40},
    {name:'spine',head:[560,240],tail:[555,130],parent:0,reach:46},
    {name:'head',head:[550,125],tail:[548,40],parent:1,reach:30},
    {name:'armL',head:[445,165],tail:[398,280],parent:1,reach:30},
    {name:'foreL',head:[398,280],tail:[380,345],parent:3,reach:24},
    {name:'armR',head:[640,170],tail:[682,290],parent:1,reach:28},
    {name:'foreR',head:[682,290],tail:[708,365],parent:5,reach:26},
    {name:'thighL',head:[505,330],tail:[455,470],parent:0,reach:30},
    {name:'shinL',head:[455,470],tail:[400,610],parent:7,reach:32},
    {name:'thighR',head:[615,330],tail:[650,470],parent:0,reach:30},
    {name:'shinR',head:[650,470],tail:[652,610],parent:9,reach:32},
  ],
  // kiếm là lớp riêng (lưới và kết cấu riêng), vẽ trước thân
  layers:[{name:'than'},{name:'kiem',bone:4,poly:[[452,288],[470,322],[400,378],[300,452],[160,568],[45,648],[18,636],[98,545],[218,440],[318,360],[358,326],[372,312],[392,296]]}],
  regions:[
    {name:'dau',poly:[[505,15],[595,15],[595,122],[505,122]],bones:[2],solo:true},
    {name:'giap-vai-trai',poly:[[365,70],[470,38],[510,90],[508,205],[440,218],[365,182]],bones:[3,1]},
    {name:'giap-vai-phai',poly:[[590,90],[680,90],[705,230],[600,230]],bones:[5,1]},
    {name:'vat-giua',poly:[[485,300],[640,300],[662,560],[600,604],[520,604],[478,520]],bones:[0],solo:true,cloth:1},
    {name:'vai-trai',poly:[[290,380],[470,330],[480,600],[290,600]],bones:[0,7],cloth:1},
    {name:'vai-phai',poly:[[660,380],[740,380],[740,630],[660,630]],bones:[0,9],cloth:0.7},
  ],
};

// Khung xương MD1e: thêm bàn chân, khớp chân đo lại trên tranh, vùng giáp gắn cứng
// (chân, bàn chân, giáp vai theo thân), vải tách khỏi chân để gối gập không kéo vải.
export const F2_RIG={
  anchor:[520,640],scale:0.41,span:[30,645],clothTop:300,
  core:[565,215],eyes:[[537,88],[560,88]],soles:[[392,642],[655,642]],
  bones:[
    {name:'pelvis',head:[560,300],tail:[560,240],reach:30},
    {name:'spine',head:[560,240],tail:[555,130],parent:0,reach:34},
    {name:'head',head:[550,125],tail:[548,40],parent:1,reach:24},
    {name:'armL',head:[445,165],tail:[398,280],parent:1,reach:20},
    {name:'foreL',head:[398,280],tail:[380,345],parent:3,reach:18},
    {name:'armR',head:[640,170],tail:[682,290],parent:1,reach:20},
    {name:'foreR',head:[682,290],tail:[708,365],parent:5,reach:18},
    {name:'thighL',head:[505,335],tail:[455,470],parent:0,reach:18},
    {name:'shinL',head:[455,470],tail:[400,600],parent:7,reach:18},
    {name:'thighR',head:[615,335],tail:[640,478],parent:0,reach:18},
    {name:'shinR',head:[640,478],tail:[640,600],parent:9,reach:18},
    {name:'footL',head:[400,600],tail:[345,640],parent:8,reach:16},
    {name:'footR',head:[640,600],tail:[702,636],parent:10,reach:16},
  ],
  layers:[{name:'than'},{name:'kiem',bone:4,poly:[[452,288],[470,322],[400,378],[300,452],[160,568],[45,648],[18,636],[98,545],[218,440],[318,360],[358,326],[372,312],[392,296]]}],
  regions:[
    {name:'dau',poly:[[505,15],[595,15],[595,122],[505,122]],bones:[2],solo:true},
    {name:'ban-chan-trai',poly:[[325,588],[442,588],[446,660],[325,660]],bones:[11],solo:true},
    {name:'ban-chan-phai',poly:[[598,592],[735,592],[740,660],[598,660]],bones:[12],solo:true},
    {name:'cang-trai',poly:[[418,440],[500,440],[476,520],[440,592],[362,592],[372,500]],bones:[8],solo:true},
    {name:'cang-phai',poly:[[596,458],[684,458],[680,592],[612,592]],bones:[10],solo:true},
    {name:'giap-vai-trai',poly:[[365,70],[470,38],[510,90],[508,200],[440,212],[365,182]],bones:[1],solo:true},
    {name:'giap-vai-phai',poly:[[590,90],[680,90],[700,222],[600,222]],bones:[1],solo:true},
    {name:'vat-giua',poly:[[485,300],[640,300],[600,604],[520,604],[478,520]],bones:[0],solo:true,cloth:1},
    {name:'vai-trai',poly:[[290,380],[470,330],[478,440],[372,500],[360,600],[290,600]],bones:[0,7],cloth:1},
    {name:'vai-phai',poly:[[684,380],[745,380],[745,630],[684,630]],bones:[0,9],cloth:0.7},
  ],
};
const B=Object.fromEntries(F2_RIG.bones.map((b,i)=>[b.name,i]));
const BD=Object.fromEntries(F2_RIG_MD1D.bones.map((b,i)=>[b.name,i]));
const BOX=[-300,-340,1340,1050];

// ---------- MD1d: góc khớp theo hàm sin (đối chiếu) ----------
// Tư thế từ trạng thái sim
export function f2PoseMD1D(s,t){
  const T=TUNING.f2,rot={},add=(k,v)=>{rot[k]=(rot[k]??0)+v;};
  let rx=0,ry=Math.sin(t*1.4+s.id)*1.6;
  // đứng: thở, tay đung đưa nặng nề
  add('spine',Math.sin(t*1.4+s.id)*0.012);add('head',Math.sin(t*0.9)*0.03);
  add('armR',Math.sin(t*1.3)*0.03);add('foreR',Math.sin(t*1.1)*0.04);add('armL',Math.sin(t*1.4+1)*0.015);
  // bước chiến tướng: dậm nặng, thân hạ xuống khi chân chạm đất
  const sp=Math.hypot(s.vx,s.vy*K),a=clamp(sp/TUNING.f2.speed,0,1),ph=s.walk;
  if(a>0.02){
    add('thighL',Math.sin(ph)*0.26*a);add('shinL',Math.max(0,Math.sin(ph))*0.32*a);
    add('thighR',-Math.sin(ph)*0.26*a);add('shinR',Math.max(0,-Math.sin(ph))*0.32*a);
    ry+=(Math.abs(Math.cos(ph))*-6+3)*a;rx+=Math.sin(ph)*2*a;
    add('spine',-0.05*a+Math.sin(ph*2)*0.015*a);add('armR',Math.sin(ph)*0.14*a);add('armL',-Math.sin(ph)*0.05*a);add('head',Math.sin(ph*2)*0.02*a);
  }
  // đại cốt kiếm: giơ ra sau, chém quét xuống trước, dư lực
  if(s.attack){
    const at=s.attack.t;
    let k1=0,k2=0,k3=0;
    if(at<T.windup){k1=smooth(at/T.windup);}
    else if(at<T.windup+T.strike){k1=1;k2=(at-T.windup)/T.strike;k2=k2*k2*(3-2*k2);}
    else{k1=1;k2=1;k3=smooth((at-T.windup-T.strike)/T.recover);}
    const up=k1*(1-k2),down=k2*(1-k3);
    add('armL',up*1.55-down*0.35);add('foreL',up*0.7-down*0.25);
    add('spine',up*0.14-down*0.2);add('head',up*0.06-down*0.12);
    add('armR',up*0.35-down*0.2);add('foreR',-up*0.3);
    add('thighL',-down*0.22+up*0.06);add('shinL',down*0.3);add('thighR',down*0.12);
    rx+=-down*20+up*8;ry+=down*10+up*-4;
  }
  // trúng đòn: ngửa nhẹ (không bị ngắt đòn)
  if(s.hit>0){const k=s.hit/0.25;add('spine',k*0.07);add('head',k*0.12);rx+=k*5;}
  // hiện thế: gầm, dang tay
  if(s.state==='rise'){const r=clamp((s.age-3.15)/0.75,0,1),k=Math.sin(Math.PI*r);add('head',k*0.3);add('armR',k*0.45);add('armL',k*0.35);add('spine',k*0.08);ry+=-k*4;}
  // Tán Cốt: gối khuỵu, thân đổ về trước, kiếm rơi
  if(s.state==='falling'){const k=smooth(s.fall/0.95);
    add('thighL',-0.55*k);add('shinL',1.0*k);add('thighR',-0.45*k);add('shinR',0.95*k);
    add('spine',-0.32*k);add('head',-0.35*k);add('armL',-0.5*k);add('foreL',-0.2*k);add('armR',0.25*k);ry+=70*k;rx+=-10*k;}
  return {root:[rx,ry],rot};
}


// ---------- MD1e: đặt chân thật + IK + lò xo quán tính ----------
const spring=(o,k,target,stiff,damp,dt)=>{o[k+'v']=(o[k+'v']??0)+((target-(o[k]??0))*stiff-(o[k+'v']??0)*damp)*dt;o[k]=(o[k]??0)+o[k+'v']*dt;return o[k];};
// IK 2 đoạn trong mặt phẳng ảnh; bend: +1/−1 chọn phía gối
function ik2(h,t,l1,l2,bend){
  let dx=t[0]-h[0],dy=t[1]-h[1],d=Math.hypot(dx,dy);const reach=(l1+l2)*0.999;
  if(d>reach){dx*=reach/d;dy*=reach/d;d=reach;}
  d=Math.max(d,Math.abs(l1-l2)+1);
  const a=(l1*l1-l2*l2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=dx/d,uy=dy/d;
  const k=[h[0]+ux*a-uy*hh*bend,h[1]+uy*a+ux*hh*bend];
  return {knee:k,end:[h[0]+dx,h[1]+dy]};
}
const REST=F2_RIG.bones.map(b=>Math.atan2(b.tail[1]-b.head[1],b.tail[0]-b.head[0]));
const LEN=F2_RIG.bones.map(b=>Math.hypot(b.tail[0]-b.head[0],b.tail[1]-b.head[1]));
const BEND=[['thighL','shinL'],['thighR','shinR']].map(([a,b])=>{const A=F2_RIG.bones[B[a]],C=F2_RIG.bones[B[b]];
  const cr=(A.tail[0]-A.head[0])*(C.tail[1]-A.head[1])-(A.tail[1]-A.head[1])*(C.tail[0]-A.head[0]);return cr>0?-1:1;});

// Chuyển động một khung; trả về tư thế và sự kiện bước (để phát bụi, rung)
export function f2Motion(s,t,dt){
  const T=TUNING.f2,R=F2_RIG,sc=R.scale,m=s._m??(s._m={});
  const mirror=Math.cos(s.theta)>0?-1:1,gx=s.x,gy=s.y*K;
  const events=[];
  const fwd=-1; // trong ảnh, phía trước là bên trái
  const toImg=(x,y)=>[R.anchor[0]+(x-gx)/(sc*mirror),R.anchor[1]+(y-gy)/sc];
  const home=i=>({x:gx+(R.soles[i][0]-R.anchor[0])*sc*mirror,y:gy+(R.soles[i][1]-R.anchor[1])*sc});
  // vận tốc thân (mượt) để dự đoán bước
  const vx=s.vx??0,vy=(s.vy??0)*K,sp=Math.hypot(vx,vy);
  if(!m.feet){m.feet=[0,1].map(i=>({...home(i),lift:0,sw:null}));m.mirror=mirror;m.swing=-1;}
  if(m.mirror!==mirror){
    // quay người: giữ nguyên chỗ hai bàn chân đang đứng, chỉ hoán đổi chân nếu gần hơn; bước kế tiếp tự sửa thế
    const d=(f,i)=>Math.hypot(f.x-home(i).x,f.y-home(i).y);
    if(d(m.feet[0],1)+d(m.feet[1],0)<d(m.feet[0],0)+d(m.feet[1],1))m.feet.reverse();
    m.mirror=mirror;m.swing=-1;
  }
  // ---- đặt chân: chỉ nhấc một chân khi chân kia đang chạm đất; chân chạm đất đứng yên tuyệt đối
  const lead=Math.min(18,sp*0.32);
  const dirx=sp>1?vx/sp:0,diry=sp>1?vy/sp:0;
  const attacking=!!s.attack;
  m.feet.forEach((f,i)=>{
    if(!f.sw)return;
    f.sw.t=Math.min(1,f.sw.t+dt/f.sw.dur);
    const e=f.sw.t<0.5?2*f.sw.t*f.sw.t:1-((-2*f.sw.t+2)**2)/2;
    f.x=f.sw.from.x+(f.sw.to.x-f.sw.from.x)*e;f.y=f.sw.from.y+(f.sw.to.y-f.sw.from.y)*e;
    f.lift=Math.sin(Math.PI*f.sw.t)*f.sw.h;
    if(f.sw.t>=1){f.sw=null;f.lift=0;events.push({type:'land',x:f.x,y:f.y,heavy:f.heavy});m.bobv=(m.bobv??0)+(f.heavy?260:150);}
  });
  if(!attacking&&m.feet.every(f=>!f.sw)&&s.state!=='falling'){
    let worst=-1,far=0;
    m.feet.forEach((f,i)=>{const h=home(i),d=Math.hypot(f.x-h.x-dirx*lead,f.y-h.y-diry*lead);if(d>far){far=d;worst=i;}});
    const thr=sp>6?10:6;
    if(worst>=0&&far>thr&&(worst!==m.swing||far>thr*1.8)){
      const f=m.feet[worst],h=home(worst),dur=Math.max(0.3,0.46-sp*0.0025);
      f.sw={from:{x:f.x,y:f.y},to:{x:h.x+dirx*lead+vx*dur*0.5,y:h.y+diry*lead+vy*dur*0.5},t:0,dur,h:9+sp*0.08};
      f.heavy=false;m.swing=worst;
    }
  }
  // bước lao khi chém: chân trước (trái trong ảnh) lao tới, chạm đất đúng lúc kiếm chạm đất
  const a=s.attack;
  if(a&&a.t>=T.windup&&!a.lunged){a.lunged=true;const f=m.feet[0],h=home(0);
    const fx=Math.cos(s.theta),fy=Math.sin(s.theta)*K;
    f.sw={from:{x:f.x,y:f.y},to:{x:h.x+fx*34,y:h.y+fy*24},t:0,dur:T.strike,h:12};f.heavy=true;m.swing=0;}
  // ---- tư thế thân: trọng tâm, quán tính, lò xo
  const rot={},add=(k,v)=>{rot[k]=(rot[k]??0)+v;};
  const ax=((vx-(m.pvx??vx))/Math.max(dt,1e-3));m.pvx=vx;
  const moveK=Math.min(1,sp/T.speed);
  // nhún: thấp khi hai chân dang, nảy khi chân chạm đất (lò xo bob)
  const sep=Math.hypot(m.feet[0].x-m.feet[1].x,m.feet[0].y-m.feet[1].y)/sc;
  const sink=Math.max(0,sep-262)*0.12;
  const swingLift=m.feet.reduce((q,f)=>q+f.lift,0)/sc*0.12;
  m.bobv=(m.bobv??0)+((0-(m.bob??0))*90-(m.bobv??0)*12)*dt;m.bob=(m.bob??0)+m.bobv*dt;
  let ry=sink-swingLift+(m.bob??0)*0.05+Math.sin(t*1.4+s.id)*1.2,rx=0;
  // nghiêng theo gia tốc (dồn về trước khi tăng tốc), nghiêng nhẹ khi bước
  const lean=spring(m,'lean',-0.06*moveK+clamp(-ax*mirror*fwd*0.0009,-0.08,0.08),60,13,dt);
  add('spine',lean+Math.sin(t*1.4+s.id)*0.01);
  add('pelvis',(m.feet[0].sw?0.025:m.feet[1].sw?-0.025:0));
  // tay không cầm kiếm đánh ngược chân; tay cầm kiếm nặng, trễ theo quán tính
  const swingPh=(m.feet[0].sw?1:0)-(m.feet[1].sw?1:0);
  add('armR',spring(m,'armR',swingPh*0.12*moveK+Math.sin(t*1.3)*0.025,40,9,dt));
  add('foreR',Math.sin(t*1.1)*0.04+0.05*moveK);
  add('armL',spring(m,'armL',-swingPh*0.04*moveK+clamp(ax*mirror*fwd*0.0005,-0.06,0.06),26,6,dt));
  add('head',-lean*0.6+Math.sin(t*0.9)*0.025);
  // ---- đại cốt kiếm: tích lực (hạ trọng tâm, dồn về sau, giơ kiếm) → chém (lao, gập thân) → dư lực (kiếm cắm đất, thân dội) → thu
  if(a){
    const at=a.t;
    if(at<T.windup){const k=smooth(at/T.windup),k2=k*k;
      ry+=16*k;rx+=12*k;add('spine',0.17*k);add('head',0.06*k);
      add('armL',1.2*k2+(k>0.85?Math.sin(t*55)*0.012:0));add('foreL',0.6*k2);add('armR',0.32*k);add('foreR',-0.25*k);}
    else if(at<T.windup+T.strike){const e=(at-T.windup)/T.strike,k=e*e; // tăng tốc dần tới lúc chạm
      ry+=16+8*k;rx+=12-46*k;add('spine',0.17-0.43*k);add('head',0.06-0.18*k);
      add('armL',1.2-1.68*k);add('foreL',0.6-0.85*k);add('armR',0.32-0.5*k);add('foreR',-0.25);}
    else{const r=at-T.windup-T.strike,hold=0.2,u=smooth((r-hold)/(T.recover-hold));
      const dip=Math.exp(-r*9)*Math.sin(r*24)*5;
      ry+=(24+dip)*(1-u);rx+=-34*(1-u);add('spine',-0.26*(1-u));add('head',-0.12*(1-u));
      add('armL',-0.48*(1-u));add('foreL',-0.25*(1-u));add('armR',-0.18*(1-u));add('foreR',-0.25*(1-u));}
  }
  // trúng đòn: giật nhẹ (không ngắt đòn)
  const hk=spring(m,'hit',s.hit>0?1:0,160,16,dt);add('spine',hk*0.06);add('head',hk*0.1);rx+=hk*5;
  if(s.state==='rise'){const r=clamp((s.age-3.15)/0.75,0,1),k=Math.sin(Math.PI*r);add('head',k*0.3);add('armR',k*0.45);add('armL',k*0.3);add('spine',k*0.08);ry+=-k*3;}
  if(s.state==='falling'){const k=smooth(s.fall/0.95);ry+=78*k;rx+=-14*k;add('spine',-0.34*k);add('head',-0.35*k);add('armL',-0.55*k);add('foreL',-0.2*k);add('armR',0.25*k);}
  // ---- IK chân: hông theo thân, cổ chân theo bàn chân đã đặt trên đất
  const pel=F2_RIG.bones[B.pelvis],pd=rot.pelvis??0,cp=Math.cos(pd),spd=Math.sin(pd);
  const pelHead=[pel.head[0]+rx,pel.head[1]+ry];
  [['thighL','shinL','footL',0],['thighR','shinR','footR',1]].forEach(([th,sh,ft,i])=>{
    const tb=F2_RIG.bones[B[th]],hx=tb.head[0]-pel.head[0],hy=tb.head[1]-pel.head[1];
    const hip=[pelHead[0]+hx*cp-hy*spd,pelHead[1]+hx*spd+hy*cp];
    const f=m.feet[i],sole=toImg(f.x,f.y-f.lift);
    const ankleOff=[F2_RIG.bones[B[ft]].head[0]-R.soles[i][0],F2_RIG.bones[B[ft]].head[1]-R.soles[i][1]];
    const target=[sole[0]+ankleOff[0],sole[1]+ankleOff[1]];
    const sol=ik2(hip,target,LEN[B[th]],LEN[B[sh]],BEND[i]);
    const aT=Math.atan2(sol.knee[1]-hip[1],sol.knee[0]-hip[0]),aS=Math.atan2(sol.end[1]-sol.knee[1],sol.end[0]-sol.knee[0]);
    rot[th]=aT-REST[B[th]]-pd;rot[sh]=aS-REST[B[sh]]-aT+REST[B[th]];
    // bàn chân phẳng khi chạm đất, mũi chân hơi chúc khi nhấc
    const toe=f.sw?Math.sin(Math.PI*f.sw.t)*0.18*(i?1:-1):0;
    rot[ft]=-(aS-REST[B[sh]])+toe;
  });
  return {pose:{root:[rx,ry],rot},events};
}

// ---------- Bộ vẽ ----------
export function createF2Painter(image,grain,{onLand,noGL=false}={}){
  let sk=null,skOld=null;
  if(!noGL)try{sk=createSkinned(image,F2_RIG,{step:14});skOld=createSkinned(image,F2_RIG_MD1D,{step:14});}catch(e){sk=skOld=null;}
  const layer=document.createElement('canvas'),lx=layer.getContext('2d');
  const trail=new Map();
  let pattern=null;
  // dự phòng khi không có WebGL: tranh tĩnh theo trọng tâm và độ nghiêng
  const still=document.createElement('canvas');still.width=Math.round(image.width*0.62);still.height=Math.round(image.height*0.62);
  {const x=still.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(image,0,0,still.width,still.height);}
  function phase(s){
    const age=s.age;let reveal=1,spectral=0,vanish=0,ash=0,glow=1;
    if(s.state==='rise'){reveal=smooth((age-1.8)/0.9);spectral=1-smooth((age-2.5)/0.7);glow=smooth((age-3.1)/0.25);}
    if(s.state==='falling'){glow=1-smooth(s.fall/0.4);ash=smooth((s.fall-0.6)/0.8);vanish=smooth((s.fall-1.2)/1.8)*1.06;}
    glow*=0.6+0.4*(s.state==='fight'?clamp(s.life/4,0,1):1);
    const flash=(s.hit>0?s.hit/0.25*0.35:0)+(s.state==='rise'?Math.max(0,1-Math.abs(age-3.2)/0.12)*0.5:0);
    return {reveal,spectral,vanish,ash,glow,flash};
  }
  function draw(ctx,s,{t,dt=1/60,zoom,dpr,mode='md1e'}){
    const T=TUNING.f2,old=mode==='md1d'||!sk,R=old?F2_RIG_MD1D:F2_RIG,Bx=old?BD:B,sc=R.scale,mirror=Math.cos(s.theta)>0?-1:1;
    const gx=s.x,gy=s.y*K;
    const P=phase(s);
    if(P.reveal<=0.001)return null;
    const shade=(x,y,rx,ry,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(18,24,16,${a})`);g.addColorStop(1,'rgba(18,24,16,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,7);ctx.fill();ctx.restore();};
    const toWorld=p=>({x:gx+(p[0]-R.anchor[0])*sc*mirror,y:gy+(p[1]-R.anchor[1])*sc});
    const sa=P.reveal*(1-P.vanish*0.8);
    if(!sk&&!skOld){ // không có WebGL
      shade(gx,gy+2,60,15,0.32*sa);
      ctx.save();ctx.globalAlpha=sa;ctx.translate(gx,gy);ctx.scale(mirror,1);ctx.drawImage(still,-R.anchor[0]*sc,-R.anchor[1]*sc+Math.sin(t*1.4)*0.6,image.width*sc,image.height*sc);ctx.restore();
      const c=toWorld(R.core);return {eyes:R.eyes.map(toWorld),core:c,glow:P.glow,tip:toWorld([40,640]),hilt:toWorld([380,345]),trail:[],mirror,reveal:P.reveal};
    }
    let out;
    if(old){
      const pose=f2PoseMD1D(s,t);
      out=skOld.render(pose,{box:BOX,scale:Math.min(sc*zoom*dpr,0.62),reveal:P.reveal,spectral:P.spectral,flash:P.flash,ash:P.ash,vanish:P.vanish,wind:Math.sin(t*0.8)*0.5,t});
      for(const k of [Bx.shinL,Bx.shinR]){const f=toWorld(out.sol[k].tail);shade(f.x,Math.min(gy+6,f.y+4),20,6,0.5*sa);}
      shade(gx,gy+2,60,15,0.32*sa);shade(gx+SHADOW.x*120,gy+SHADOW.y*50,90,20,0.2*sa);
      const W=out.canvas.width,H=out.canvas.height;
      if(layer.width!==W||layer.height!==H){layer.width=W;layer.height=H;pattern=null;}
      lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,W,H);lx.drawImage(out.canvas,0,0);
      const px=p=>[(p[0]-BOX[0])/BOX[2]*W,(p[1]-BOX[1])/BOX[3]*H];
      lx.globalCompositeOperation='source-atop';
      let g=lx.createLinearGradient(mirror>0?W:0,0,mirror>0?0:W,H*0.8);g.addColorStop(0,'rgba(255,238,205,.24)');g.addColorStop(0.5,'rgba(255,236,196,.04)');g.addColorStop(1,'rgba(40,36,28,.2)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
      const core=px(out.follow(Bx.spine,R.core));
      if(P.glow>0.02){g=lx.createRadialGradient(core[0],core[1],0,core[0],core[1],W*0.16);g.addColorStop(0,`rgba(120,255,205,${0.2*P.glow})`);g.addColorStop(1,'rgba(120,255,205,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);}
      const foot=px([0,R.anchor[1]]);g=lx.createLinearGradient(0,foot[1]-H*0.12,0,foot[1]);g.addColorStop(0,'rgba(44,38,22,0)');g.addColorStop(1,'rgba(44,38,22,.4)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
      lx.globalAlpha=0.06;lx.fillStyle=pattern??=lx.createPattern(grain,'repeat');lx.fillRect(0,0,W,H);
      lx.globalAlpha=1;lx.globalCompositeOperation='source-over';
      ctx.save();ctx.translate(gx,gy);ctx.scale(mirror,1);
      ctx.drawImage(layer,(BOX[0]-R.anchor[0])*sc,(BOX[1]-R.anchor[1])*sc,BOX[2]*sc,BOX[3]*sc);
      ctx.restore();
    } else {
      const mo=f2Motion(s,t,Math.min(dt,1/20));
      for(const e of mo.events)onLand?.(e,s);
      // bóng tiếp xúc theo bàn chân đã đặt (nhạt khi nhấc), bóng chung, bóng đổ
      for(const f of s._m.feet){const a=0.55*(1-Math.min(1,f.lift/14));shade(f.x,f.y+2,22-f.lift*0.4,6,a*sa);}
      shade(gx,gy+2,58,14,0.3*sa);shade(gx+SHADOW.x*120,gy+SHADOW.y*50,90,20,0.2*sa);
      const sol=sk.solve(mo.pose),core=sk.follow(sol,B.spine,R.core);
      // nắng từ trên phải màn hình: trong ảnh lật khi quay phải
      const sun=mirror>0?[0.0011,-0.0011,0.62]:[-0.0011,-0.0011,1.4];
      out=sk.render(mo.pose,{scale:Math.min(sc*zoom*dpr,0.62),tight:true,reveal:P.reveal,spectral:P.spectral,flash:P.flash,ash:P.ash,vanish:P.vanish,wind:Math.sin(t*0.8)*0.5+(s.attack?-0.6:0),t,
        light:{sun,core:[core[0],core[1],115],coreK:P.glow,groundY:R.anchor[1]+(mo.pose.root[1]>0?0:0)}});
      const r=out.rect;
      ctx.save();ctx.translate(gx,gy);ctx.scale(mirror,1);
      ctx.drawImage(out.canvas,0,0,r.sw,r.sh,(r.x-R.anchor[0])*sc,(r.y-R.anchor[1])*sc,r.w*sc,r.h*sc);
      ctx.restore();
    }
    const eyes=R.eyes.map(e=>toWorld(out.follow(Bx.head,e)));
    const coreW=toWorld(out.follow(Bx.spine,R.core));
    const tip=toWorld(out.follow(Bx.foreL,[40,640])),hilt=toWorld(out.follow(Bx.foreL,[380,345])),mid=toWorld(out.follow(Bx.foreL,[210,495]));
    s._tip=tip;
    let tr=trail.get(s.id);if(!tr)trail.set(s.id,tr=[]);
    const at=s.attack?.t??-1,active=at>T.windup*0.85&&at<T.windup+T.strike+0.12;
    tr.push({tip,mid,t,active});while(tr.length&&t-tr[0].t>0.2)tr.shift();
    return {eyes,core:coreW,glow:P.glow,tip,hilt,trail:tr,mirror,reveal:P.reveal};
  }
  return {draw,ok:!!sk,triangles:sk?.triangles??0,vertices:sk?.vertices??0};
}
// Lớp cộng: mắt, lõi hồn hỏa, vệt kiếm ngọc
export function paintF2Glow(ctx,s,info,t){
  if(!info)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const g0=info.glow;
  if(g0>0.02){
    for(const e of info.eyes){const r=7;const g=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,r);g.addColorStop(0,`rgba(220,255,240,${g0})`);g.addColorStop(0.3,`rgba(90,240,180,${0.7*g0})`);g.addColorStop(1,'rgba(60,200,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,e.y,r,0,7);ctx.fill();}
    const c=info.core,fl=1+0.14*Math.sin(t*9+s.id)+0.08*Math.sin(t*21);
    let g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,34*fl);g.addColorStop(0,`rgba(140,255,210,${0.55*g0})`);g.addColorStop(0.4,`rgba(60,210,150,${0.18*g0})`);g.addColorStop(1,'rgba(40,180,120,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(c.x,c.y,34*fl,0,7);ctx.fill();
    for(const [h,w,col] of [[22,8,`rgba(70,225,165,${0.45*g0})`],[14,5,`rgba(160,255,220,${0.65*g0})`],[7,2.4,`rgba(245,255,250,${0.9*g0})`]]){
      const hh=h*fl,sw=Math.sin(t*7+h)*2;ctx.beginPath();ctx.moveTo(c.x-w,c.y+3);ctx.quadraticCurveTo(c.x-w*1.1,c.y-hh*0.45,c.x+sw,c.y-hh);ctx.quadraticCurveTo(c.x+w*1.1,c.y-hh*0.45,c.x+w,c.y+3);ctx.closePath();ctx.fillStyle=col;ctx.fill();}
    // ánh lân tinh dọc lưỡi kiếm
    const gb=ctx.createLinearGradient(info.hilt.x,info.hilt.y,info.tip.x,info.tip.y);gb.addColorStop(0,'rgba(90,240,180,0)');gb.addColorStop(0.6,`rgba(90,240,180,${0.18*g0})`);gb.addColorStop(1,`rgba(160,255,220,${0.32*g0})`);
    ctx.strokeStyle=gb;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(info.hilt.x,info.hilt.y);ctx.lineTo(info.tip.x,info.tip.y);ctx.stroke();
  }
  const act=info.trail.filter(p=>p.active);
  for(let i=1;i<act.length;i++){
    const a=act[i-1],b=act[i],k=i/act.length;
    ctx.globalAlpha=k*0.85;ctx.beginPath();ctx.moveTo(a.tip.x,a.tip.y);ctx.lineTo(b.tip.x,b.tip.y);ctx.lineTo(b.mid.x,b.mid.y);ctx.lineTo(a.mid.x,a.mid.y);ctx.closePath();
    const g=ctx.createLinearGradient(b.tip.x,b.tip.y,b.mid.x,b.mid.y);g.addColorStop(0,'rgba(235,255,245,1)');g.addColorStop(0.5,'rgba(90,240,180,.55)');g.addColorStop(1,'rgba(40,180,120,0)');ctx.fillStyle=g;ctx.fill();
  }
  ctx.restore();
}

// Tụ cốt: xương bay xoắn ốc quanh cột sáng (vẽ trước/sau theo pha quay)
export function paintBoneVortex(ctx,s,t,front){
  if(s.state!=='rise')return;
  const age=s.age;if(age<0.55||age>2.7)return;
  const gx=s.x,gy=s.y*K,pal=palette(0,0.5);
  const N=24;
  for(let i=0;i<N;i++){
    const start=0.55+hash(i*3+s.id)*0.45,end=1.9+hash(i*7+s.id)*0.6;
    const u=clamp((age-start)/(end-start),0,1);if(u<=0||u>=1)continue;
    const at=v=>{const ang=hash(i*11+s.id)*7+v*7.5,r=(78-v*52)*(0.75+hash(i)*0.4),hg=v*(70+hash(i*5)*180);return {ang,x:gx+Math.cos(ang)*r,y:gy+Math.sin(ang)*r*0.42-hg};};
    const p=at(u);
    if((Math.sin(p.ang)>0)!==front)continue;
    const a=Math.min(1,u*6)*Math.min(1,(1-u)*4);
    // vệt xoắn ngọc phía sau mảnh xương
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    for(let j=1;j<8;j++){const q0=at(Math.max(0,u-j*0.018)),q1=at(Math.max(0,u-(j-1)*0.018));
      ctx.strokeStyle=`rgba(110,245,195,${0.32*a*(1-j/8)})`;ctx.lineWidth=3.2*(1-j/9);ctx.beginPath();ctx.moveTo(q0.x,q0.y);ctx.lineTo(q1.x,q1.y);ctx.stroke();}
    ctx.restore();
    const len=20+hash(i*13)*22,rot=p.ang*1.3+i,w=5.5+hash(i*17)*2.5;
    ctx.save();ctx.globalAlpha=a;
    longBone(ctx,{x:p.x-Math.cos(rot)*len/2,y:p.y-Math.sin(rot)*len/2},{x:p.x+Math.cos(rot)*len/2,y:p.y+Math.sin(rot)*len/2},w,w*0.85,pal,i);
    ctx.restore();
  }
}
// Khởi pháp: cột sáng và đại trận
export function paintSummonPillar(ctx,s,t){
  if(s.state!=='rise')return;
  const age=s.age,k=smooth(age/0.5)*(1-smooth((age-2.6)/0.8));
  if(k<=0.01)return;
  const gx=s.x,gy=s.y*K;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const w=46*(1-0.4*smooth((age-1.6)/1))+Math.sin(t*20)*2,h=360;
  // cột sáng mềm: nhiều dải mảnh mờ dần ra hai bên và lên trên
  for(let i=0;i<5;i++){const ww=w*(1-i*0.18),a=k*(0.05+i*0.035);
    const g=ctx.createLinearGradient(0,gy-h,0,gy);g.addColorStop(0,'rgba(90,240,180,0)');g.addColorStop(0.75,`rgba(120,255,205,${a})`);g.addColorStop(1,`rgba(220,255,240,${a*1.6})`);
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(gx-ww*0.25,gy-h);ctx.quadraticCurveTo(gx-ww*0.9,gy-h*0.4,gx-ww,gy);ctx.lineTo(gx+ww,gy);ctx.quadraticCurveTo(gx+ww*0.9,gy-h*0.4,gx+ww*0.25,gy-h);ctx.closePath();ctx.fill();}
  ctx.restore();
}
