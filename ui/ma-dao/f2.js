// MD1d · Bạch Cốt Tướng F2: tranh vẽ tay gắn khung xương 2D, kết xuất WebGL,
// chiếu sáng theo lớp như MD1. Tư thế sinh thủ tục từ trạng thái trong sim.
import {K,clamp,smooth,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {createSkinned} from './skinned.js';
import {longBone,palette,SHADOW} from './bone-paint.js';

// Khung xương theo tọa độ ảnh assets/ma-dao/f2/bach-cot-tuong.webp (770 × 672). Tranh quay trái.
export const F2_RIG={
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
const B=Object.fromEntries(F2_RIG.bones.map((b,i)=>[b.name,i]));
const BOX=[-300,-340,1340,1050];

// Tư thế từ trạng thái sim
export function f2Pose(s,t){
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

export function createF2Painter(image,grain){
  const sk=createSkinned(image,F2_RIG,{step:14});
  if(!sk)return {draw:()=>null,ok:false,triangles:0,vertices:0};
  const layer=document.createElement('canvas'),lx=layer.getContext('2d');
  const trail=new Map();
  let pattern=null;
  function draw(ctx,s,{t,zoom,dpr,reduced}){
    const T=TUNING.f2,R=F2_RIG,sc=R.scale,mirror=Math.cos(s.theta)>0?-1:1;
    const gx=s.x,gy=s.y*K;
    // giai đoạn triệu hồi (theo tuổi): khởi pháp 0–0,9, tụ cốt 0,6–2,0, thành hình 1,8–2,7, ngưng giáp 2,5–3,2, hiện thế 3,2–3,9
    const age=s.age;
    let reveal=1,spectral=0,vanish=0,ash=0,glow=1;
    if(s.state==='rise'){
      reveal=smooth((age-1.8)/0.9);
      spectral=1-smooth((age-2.5)/0.7);
      glow=smooth((age-3.1)/0.25);
    }
    if(s.state==='falling'){
      glow=1-smooth(s.fall/0.4);
      ash=smooth((s.fall-0.6)/0.8);
      vanish=smooth((s.fall-1.2)/1.8)*1.06;
    }
    const life=s.state==='fight'?clamp(s.life/4,0,1):1;
    glow*=0.6+0.4*life;
    const flash=(s.hit>0?s.hit/0.25*0.35:0)+(s.state==='rise'?Math.max(0,1-Math.abs(age-3.2)/0.12)*0.5:0);
    if(reveal<=0.001)return null;
    // bóng: tiếp xúc dưới hai chân và bóng đổ theo nắng
    const shade=(x,y,rx,ry,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(18,24,16,${a})`);g.addColorStop(1,'rgba(18,24,16,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,7);ctx.fill();ctx.restore();};
    const pose=f2Pose(s,t);
    const scale=Math.min(sc*zoom*dpr,0.62); // tranh nguồn chỉ có chừng ấy chi tiết
    const out=sk.render(pose,{box:BOX,scale,reveal,spectral,flash,ash,vanish:vanish,wind:Math.sin(t*0.8)*0.5,t});
    const sa=reveal*(1-vanish*0.8);
    const toWorld=p=>({x:gx+(p[0]-R.anchor[0])*sc*mirror,y:gy+(p[1]-R.anchor[1])*sc});
    for(const k of [B.shinL,B.shinR]){const f=toWorld(out.sol[k].tail);shade(f.x,Math.min(gy+6,f.y+4),20,6,0.5*sa);}
    shade(gx,gy+2,60,15,0.32*sa);shade(gx+SHADOW.x*120,gy+SHADOW.y*50,90,20,0.2*sa);
    // lớp chiếu sáng
    const W=out.canvas.width,H=out.canvas.height;
    if(layer.width!==W||layer.height!==H){layer.width=W;layer.height=H;pattern=null;}
    lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,W,H);lx.drawImage(out.canvas,0,0);
    const px=p=>[(p[0]-BOX[0])/BOX[2]*W,(p[1]-BOX[1])/BOX[3]*H];
    lx.globalCompositeOperation='source-atop';
    let g=lx.createLinearGradient(mirror>0?W:0,0,mirror>0?0:W,H*0.8);g.addColorStop(0,'rgba(255,238,205,.24)');g.addColorStop(0.5,'rgba(255,236,196,.04)');g.addColorStop(1,'rgba(40,36,28,.2)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
    const core=px(out.follow(B.spine,R.core));
    if(glow>0.02){g=lx.createRadialGradient(core[0],core[1],0,core[0],core[1],W*0.16);g.addColorStop(0,`rgba(120,255,205,${0.2*glow})`);g.addColorStop(1,'rgba(120,255,205,0)');lx.fillStyle=g;lx.fillRect(0,0,W,H);}
    const foot=px([0,R.anchor[1]]);g=lx.createLinearGradient(0,foot[1]-H*0.12,0,foot[1]);g.addColorStop(0,'rgba(44,38,22,0)');g.addColorStop(1,'rgba(44,38,22,.4)');lx.fillStyle=g;lx.fillRect(0,0,W,H);
    lx.globalAlpha=0.06;lx.fillStyle=pattern??=lx.createPattern(grain,'repeat');lx.fillRect(0,0,W,H);
    lx.globalAlpha=1;lx.globalCompositeOperation='source-over';
    ctx.save();ctx.translate(gx,gy);ctx.scale(mirror,1);
    const k=sc;ctx.drawImage(layer,(BOX[0]-R.anchor[0])*k,(BOX[1]-R.anchor[1])*k,BOX[2]*k,BOX[3]*k);
    ctx.restore();
    // điểm phát sáng cho lớp cộng
    const eyes=R.eyes.map(e=>toWorld(out.follow(B.head,e)));
    const coreW=toWorld(out.follow(B.spine,R.core));
    const tip=toWorld(out.follow(B.foreL,[40,640])),hilt=toWorld(out.follow(B.foreL,[380,345])),mid=toWorld(out.follow(B.foreL,[210,495]));
    // vệt đại cốt kiếm
    let tr=trail.get(s.id);if(!tr)trail.set(s.id,tr=[]);
    const at=s.attack?.t??-1,active=at>T.windup*0.85&&at<T.windup+T.strike+0.12;
    tr.push({tip,mid,t,active});while(tr.length&&t-tr[0].t>0.2)tr.shift();
    return {eyes,core:coreW,glow,tip,hilt,trail:tr,mirror,reveal};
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
