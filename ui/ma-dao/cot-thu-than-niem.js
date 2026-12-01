// MD2a.1 · Cốt Thứ — Hư Không Ngự Cốt (mỹ thuật).
// Đạo Nhân giữ nguyên P1. Mũi xương ngưng từ một khe hư không tại ngự vị, mảnh xương thật sự bay tới lắp ghép,
// và hình thái tiến hóa theo tầng: Cốt Châm (kim) → Cốt Lao (lao đốt sống, ngạnh) → Cốt Mệnh (đại cốt mâu, phụ thứ, hồn văn).
// Mọi vị trí lấy từ logic (ngự vị ax/ay, mũi bay x/y/z, điểm chạm bx/by/bz) để hình và va chạm trùng nhau.
import {K,clamp,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {getStatus,boltZ} from '../../game/ma-dao/cot-thu-sim.js';

import {paintSpear,paintMark,hoaPlan,paintHoaSpike,paintRubble} from './cot-thu-art.js';
// MD2a.2: bộ tranh (null = mỹ thuật thủ tục MD2a.1)
let ART=null;
export function setCotThuArt(a){ART=a;}
export function cotThuArtOn(){return !!(ART&&ART.on&&ART.ok);}
const KEY=['cham','lao','menh'];
const IV={hi:'#f8f1de',mid:'#dccfae',lo:'#a69373',deep:'#5a4e3e',line:'rgba(36,28,18,.9)'};
const ASH={hi:'#b9b4a8',mid:'#8c877c',lo:'#6b665c',deep:'#45413a',line:'rgba(30,28,24,.8)'};
const JADE='120,245,195',CORE='225,255,244',DEEP='40,190,140';
const scr=(x,y,z=0)=>({x,y:y*K-z*0.9});
const ease=u=>u*u*(3-2*u);
const lerp=(a,b,u)=>a+(b-a)*u;

// ---------- Hình thái ----------
// Mỗi tầng là một bộ tham số; hình chuyển tiếp nội suy giữa hai bộ nên mọi bộ phận có mặt ở mọi tầng với trọng số.
const FORM=[
  {L:40,W:2.3,head:0.22,headW:1,segs:[0,0,0,0],barbs:[0.55,0,0],collar:0,hollow:0,fork:0,veins:0,knob:1.1},
  {L:82,W:4.3,head:0.56,headW:1.15,segs:[1,1,1,0],barbs:[1,0.85,0.7],collar:0,hollow:0,fork:0.35,veins:0,knob:1.25},
  {L:122,W:5.8,head:0.6,headW:1.35,segs:[1,1,1,1],barbs:[1.1,0.95,0.8],collar:1,hollow:1,fork:0.6,veins:1,knob:1.4},
];
const SEG_U=[0.16,0.28,0.4,0.5],BARB_U=[0.64,0.5,0.36];
function mixForm(a,b,u){
  const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>lerp(v,b[k][i],u)):lerp(a[k],b[k],u);return o;
}
// Bề rộng thân theo u (0 = đuôi, 1 = mũi)
function widthAt(F,u){
  const W=F.W,h=F.head;
  if(u>=h){const v=(u-h)/(1-h);const rise=clamp(v/0.14,0,1);return W*F.headW*(0.75+0.25*Math.sin(rise*Math.PI/2))*Math.pow(1-clamp((v-0.14)/0.86,0,1),1.25);}
  let w=W*0.58;
  if(u<0.07)w=W*F.knob*Math.sin(clamp(u/0.07,0,1)*Math.PI/2+0.4);
  for(let i=0;i<4;i++){const d=(u-SEG_U[i])/0.045;if(Math.abs(d)<1)w+=W*0.38*F.segs[i]*Math.cos(d*Math.PI/2);}
  return w;
}
function boneGrad(ctx,W,ang,col){
  const up=(-Math.sin(ang)*0.55+Math.cos(ang)*-0.83)<0;
  const g=ctx.createLinearGradient(0,up?-W:W,0,up?W:-W);
  g.addColorStop(0,col.hi);g.addColorStop(0.42,col.mid);g.addColorStop(0.8,col.lo);g.addColorStop(1,col.deep);return g;
}
// Vẽ mũi xương tại (x,y) màn hình, hướng ang. roll: lăn quanh trục (gai một bên ngắn lại). cut: phần mũi đã ngập.
export function drawBoneSpear(ctx,x,y,ang,F,o={}){
  const {art,mu=1,van=0}=o;
  if(art&&cotThuArtOn()){
    const S=art==='phu'?ART.phu[(o.idx??0)%3]:ART.spear[art];
    if(mu>=1){paintSpear(ctx,S,x,y,ang,F.L,{...o,van});return;}
    // khóa hình: tranh hiện dần từ đuôi tới mũi, phần chưa khóa vẫn là hình thủ tục đang tiến hóa
    paintSpear(ctx,S,x,y,ang,F.L,{...o,van,clipTo:mu});
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.beginPath();ctx.rect(-F.L/2+F.L*mu,-F.L,F.L,F.L*2);ctx.clip();ctx.rotate(-ang);ctx.translate(-x,-y);
    drawBoneSpearProc(ctx,x,y,ang,F,o);ctx.restore();
    // vạch khóa: đường sáng tại ranh giới
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';const bx=-F.L/2+F.L*mu;
    ctx.strokeStyle=`rgba(${CORE},.8)`;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(bx,-F.W*2.4);ctx.lineTo(bx,F.W*2.4);ctx.stroke();ctx.restore();
    return;
  }
  drawBoneSpearProc(ctx,x,y,ang,F,o);
}
function drawBoneSpearProc(ctx,x,y,ang,F,{alpha=1,roll=0,cut=1,ash=false,hot=0}={}){
  if(alpha<=0.01)return;
  const L=F.L,col=ash?ASH:IV,c=Math.cos(roll),S=28;
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=alpha;
  const base=-L/2,end=clamp(cut,0,1);
  const gr=boneGrad(ctx,F.W*F.headW,ang,col);
  ctx.lineJoin='round';
  // ngạnh: móc ngược so le, chân dày, đầu sắc
  F.barbs.forEach((s,i)=>{if(s<0.05||BARB_U[i]>end-0.04)return;
    for(const side of [-1,1]){const k=side*(i%2?-1:1)>0?0.75+0.25*c:0.75-0.25*c;const u=BARB_U[i],t=base+u*L,w=widthAt(F,u),len=L*0.12*s*k;
      ctx.beginPath();ctx.moveTo(t+L*0.035,side*w*0.5);ctx.quadraticCurveTo(t-len*0.3,side*(w+len*0.18),t-len,side*(w+len*0.5));ctx.quadraticCurveTo(t-len*0.45,side*(w+len*0.12),t-L*0.03,side*w*0.8);ctx.closePath();
      ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=0.6;ctx.stroke();}
  });
  // vương miện cốt: bốn móc vuốt ngược ôm chân lưỡi
  if(F.collar>0.05&&F.head<end){const u=F.head-0.02,t=base+u*L,w=widthAt(F,u);
    for(const [side,len,off] of [[-1,1,0],[1,1,0],[-1,0.6,-0.05],[1,0.6,-0.05]]){const l=L*0.13*len*F.collar,tt=t+off*L;
      ctx.beginPath();ctx.moveTo(tt+L*0.02,side*w*0.6);ctx.bezierCurveTo(tt-l*0.2,side*(w+l*0.5),tt-l*0.7,side*(w+l*0.55),tt-l,side*(w+l*0.25));ctx.quadraticCurveTo(tt-l*0.5,side*(w+l*0.2),tt-L*0.02,side*w*0.7);ctx.closePath();
      ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=0.7;ctx.stroke();}}
  // chạc đuôi: hai cựa xương tách ra sau
  if(F.fork>0.05){for(const side of [-1,1]){const l=L*0.1*F.fork;ctx.beginPath();ctx.moveTo(base+L*0.06,side*F.W*0.4);ctx.quadraticCurveTo(base-l*0.2,side*(F.W*0.7+l*0.15),base-l,side*(F.W*0.4+l*0.45));ctx.quadraticCurveTo(base-l*0.2,side*F.W*0.35,base+L*0.02,0);ctx.closePath();ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=0.6;ctx.stroke();}}
  // thân
  const top=[],bot=[];
  for(let i=0;i<=S;i++){const u=i/S*end,t=base+u*L,w=widthAt(F,u);top.push(t,-w*(0.86+0.14*c));bot.push(t,w*(0.86-0.14*c));}
  ctx.beginPath();ctx.moveTo(top[0],top[1]);for(let i=2;i<top.length;i+=2)ctx.lineTo(top[i],top[i+1]);
  for(let i=bot.length-2;i>=0;i-=2)ctx.lineTo(bot[i],bot[i+1]);ctx.closePath();
  ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=0.75;ctx.stroke();
  // khớp đốt sống: rãnh ngang và bóng lõm
  F.segs.forEach((s,i)=>{if(s<0.1||SEG_U[i]>end)return;const t=base+(SEG_U[i]+0.05)*L,w=widthAt(F,SEG_U[i]+0.05);
    ctx.beginPath();ctx.moveTo(t,-w*0.95);ctx.quadraticCurveTo(t+L*0.012,0,t,w*0.95);ctx.strokeStyle=`rgba(50,40,28,${0.55*s})`;ctx.lineWidth=0.8;ctx.stroke();});
  // hốc lưỡi (Cốt Mệnh): mắt rỗng xuyên lưỡi
  if(F.hollow>0.05&&end>0.8){const t=base+(F.head+(1-F.head)*0.22)*L,w=F.W*F.headW*0.32*F.hollow;
    ctx.beginPath();ctx.ellipse(t,0,L*0.055*F.hollow,w,0,0,7);ctx.fillStyle='rgba(12,16,14,.92)';ctx.fill();
    ctx.strokeStyle='rgba(255,250,235,.55)';ctx.lineWidth=0.6;ctx.beginPath();ctx.ellipse(t,0.4,L*0.055*F.hollow,w,0,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}
  // sống gờ sáng chạy dọc tới mũi
  ctx.beginPath();for(let i=3;i<S;i++){const j=i*2,yy=top[j+1]*0.35+bot[j+1]*0.1;i>3?ctx.lineTo(top[j],yy):ctx.moveTo(top[j],yy);}
  ctx.strokeStyle='rgba(255,252,240,.75)';ctx.lineWidth=F.W>4?0.9:0.6;ctx.stroke();
  // vân xương
  for(let k=0;k<3;k++){const u=0.1+k*0.17;if(u>end-0.05)continue;const t=base+u*L,w=widthAt(F,u);ctx.beginPath();ctx.moveTo(t,-w*0.55);ctx.lineTo(t+L*0.025,w*0.45);ctx.strokeStyle='rgba(80,64,46,.4)';ctx.lineWidth=0.45;ctx.stroke();}
  // hồn văn: vết nứt cháy hồn hỏa trong thân (Cốt Mệnh)
  if(F.veins>0.05||hot>0){const v=Math.max(F.veins,hot);ctx.globalCompositeOperation='lighter';
    ctx.beginPath();let px=base+L*0.08,py=0;ctx.moveTo(px,py);
    for(let i=1;i<9;i++){const u=0.08+i*0.1;if(u>end-0.04)break;px=base+u*L;py=(hash(i*13)-0.5)*widthAt(F,u)*0.9;ctx.lineTo(px,py);}
    ctx.strokeStyle=`rgba(${JADE},${0.75*v})`;ctx.lineWidth=1.1;ctx.stroke();ctx.strokeStyle=`rgba(${CORE},${0.6*v})`;ctx.lineWidth=0.45;ctx.stroke();}
  ctx.restore();
}
export function formOf(tier,u=1){return u>=1?FORM[tier-1]:mixForm(FORM[Math.max(0,tier-2)],FORM[tier-1],u);}

// Hồn hỏa bám thân (lớp cộng). Tầng III đổi khí chất: lõi trắng, viền ngọc sẫm, khí chảy ngược dọc thân.
function drawSoulFlame(ctx,x,y,ang,L,t,k,tier,seed=0){
  if(k<=0.01)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  const n=tier===3?4:2;
  for(let j=0;j<n;j++){ctx.beginPath();
    for(let i=0;i<=10;i++){const u=i/10,px=L*0.42-u*L*(tier===3?0.85:0.7),amp=L*(tier===3?0.045:0.03)*(0.3+u);
      const py=Math.sin(u*8-t*(tier===3?26:18)+j*2.4+seed)*amp;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
    ctx.strokeStyle=j%2?`rgba(${tier===3?DEEP:JADE},${0.3*k})`:`rgba(${CORE},${0.3*k})`;ctx.lineWidth=j%2?(tier===3?2.2:1.4):0.7;ctx.stroke();}
  ctx.restore();
}

// Mảnh đốt sống: thân tròn, hai mấu ngang, gai sống — chờ lắp vào thân Cốt Lao
function drawVertebra(ctx,x,y,ang,s,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=alpha;
  const g=ctx.createLinearGradient(0,-s,0,s);g.addColorStop(0,IV.hi);g.addColorStop(0.5,IV.mid);g.addColorStop(1,IV.deep);
  ctx.beginPath();ctx.moveTo(-s*0.5,-s*0.32);ctx.lineTo(-s*0.1,-s*0.38);ctx.lineTo(-s*0.3,-s);ctx.lineTo(s*0.05,-s*0.4);ctx.lineTo(s*0.5,-s*0.3);
  ctx.quadraticCurveTo(s*0.65,0,s*0.5,s*0.3);ctx.lineTo(s*0.1,s*0.4);ctx.lineTo(-s*0.15,s*0.75);ctx.lineTo(-s*0.2,s*0.38);ctx.lineTo(-s*0.5,s*0.32);ctx.quadraticCurveTo(-s*0.65,0,-s*0.5,-s*0.32);
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=IV.line;ctx.lineWidth=0.6;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,s*0.16,s*0.12,0,0,7);ctx.fillStyle='rgba(40,32,22,.6)';ctx.fill();
  ctx.restore();
}
// Móc xương cong (ngạnh, vuốt vương miện)
function drawHook(ctx,x,y,ang,s,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=alpha;
  const g=ctx.createLinearGradient(0,-s*0.4,0,s*0.4);g.addColorStop(0,IV.hi);g.addColorStop(1,IV.lo);
  ctx.beginPath();ctx.moveTo(-s*0.5,-s*0.12);ctx.quadraticCurveTo(s*0.2,-s*0.3,s*0.55,s*0.25);ctx.quadraticCurveTo(s*0.1,0,-s*0.5,s*0.14);ctx.closePath();
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=IV.line;ctx.lineWidth=0.6;ctx.stroke();ctx.restore();
}
// Khe hư không: một vết rách mảnh, tối đặc, viền ngọc, có nứt nhỏ ở hai đầu. open 0..1
function drawRift(ctx,x,y,ang,len,open,t,seed=0){
  if(open<=0.02)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  const h=len*0.5,w=len*0.16*open;
  ctx.beginPath();ctx.moveTo(0,-h);
  for(let i=1;i<=6;i++){const v=-h+i/6*2*h;ctx.lineTo(Math.sin(v/h*Math.PI/2+Math.PI/2)*w*(0.7+hash(i+seed)*0.6),v);}
  for(let i=5;i>=1;i--){const v=-h+i/6*2*h;ctx.lineTo(-Math.sin(v/h*Math.PI/2+Math.PI/2)*w*(0.5+hash(i*3+seed)*0.4),v);}
  ctx.closePath();ctx.fillStyle=`rgba(4,9,8,${0.92*Math.min(1,open*1.6)})`;ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${JADE},${0.75*open})`;ctx.lineWidth=0.9;ctx.stroke();
  // nứt hai đầu
  ctx.beginPath();for(const s of [-1,1]){ctx.moveTo(0,s*h);ctx.lineTo((hash(seed+s)-0.5)*6,s*(h+len*0.18*open));ctx.lineTo((hash(seed+s*3)-0.5)*8,s*(h+len*0.3*open));}
  ctx.strokeStyle=`rgba(${JADE},${0.45*open})`;ctx.lineWidth=0.6;ctx.stroke();
  ctx.restore();
}

export function createNguCot({fxp,flashes,reduced,onShake,onHitstop}){
  const C=TUNING.ct;
  const vis=new Map();   // id → hiển thị mũi bay {path:[], tier, roll, rift}
  const stuck=[];        // mũi cắm đất
  const embeds=[];       // mũi/ngạnh ghim trên Thanh Lang (tọa độ tương đối)
  const impacts=[];      // hiệu ứng va chạm theo tầng
  const rifts=[];        // vết phá không đang khép
  const hoas=[];         // MD2a.2: Cốt Hoa vẽ tranh
  const blooms=[];       // Nổ Cốt: gai bung từ thân / từ đất
  const cracks=[];       // nứt đất
  let charge=null;       // thông tin vẽ lúc tụ lực {t0, snap, tier, frags}
  let markPulse=0;

  const add=p=>{if(!reduced||Math.random()<0.4)fxp.add(p);};
  function shardBurst(x,y,z,dir,n,spd,spread,size,life=0.8){
    for(let i=0;i<n;i++){const a=dir+(hash(i*7+x)-0.5)*spread,v=spd*(0.6+hash(i*3+y)*0.8);
      add({kind:'shard',x,y,z:z+(hash(i)-0.5)*10,vx:Math.cos(a)*v,vy:Math.sin(a)*v/K,vz:30+hash(i*5)*110,rot:hash(i)*6,vr:(hash(i*9)-0.5)*30,life,size:size*(0.6+hash(i*2)*0.8)});}
  }
  function wispBurst(x,y,z,dir,n,spd,spread,life=0.45){
    for(let i=0;i<n;i++){const a=dir+(hash(i*5+y)-0.5)*spread;add({kind:'wisp',x,y,z,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd/K,vz:(hash(i)-0.4)*60,drag:5,life,size:1.4});}
  }

  function onEvent(e,sim){
    switch(e.type){
      case 'ctForm':charge={t0:sim.t,seed:hash(sim.t)*100,snapAt:sim.t,snapTier:1};break;
      case 'ctTier':if(charge){charge.snapAt=sim.t;charge.snapTier=e.tier;}
        // tiếng "khớp": mảnh vụn bật ra ở chỗ lắp
        {const p=sim.hero.ct;if(p){const s=scr(p.ax,p.ay,C.z);for(let i=0;i<(e.tier===3?10:5);i++)add({kind:'chip',x:p.ax,y:p.ay,z:C.z,vx:(hash(i+sim.t)-0.5)*90,vy:(hash(i*3+sim.t)-0.5)*50/K,vz:40+hash(i)*60,rot:0,vr:12,life:0.45,size:1.2});
          if(e.tier===3){wispBurst(p.ax,p.ay,C.z,0,reduced?3:12,90,7,0.5);onShake(0.8);}}}
        break;
      case 'ctLoose':break;
      case 'ctCancel':
        for(let i=0;i<(e.tier*4);i++)add({kind:'chip',x:e.x,y:e.y,z:C.z,vx:(hash(i)-0.5)*40,vy:(hash(i*2)-0.5)*30/K,vz:10,rot:0,vr:8,life:0.4,size:1.2});
        charge=null;break;
      case 'ctFire':{
        const n=e.tier;
        vis.set(e.id,{path:[],tier:n,roll:hash(e.id)*6,born:sim.t,ang:e.ang});
        // sóng khí bật ra ở ngự vị: vành mỏng vuông góc hướng phóng (Lao 1, Mệnh 2)
        impacts.push({kind:'launch',x:e.x,y:e.y,z:C.z,ang:e.ang,tier:n,age:0,life:n===1?0.12:0.28});
        if(n>1)wispBurst(e.x,e.y,C.z,e.ang+Math.PI,reduced?2:5*n,110,1.6,0.35);
        onShake(n===3?1.4:n===2?0.6:0);
        charge=null;break;}
      case 'ctHit':{
        const n=e.tier,dir=e.dir;
        onHitstop(n===3?0.1:n===2?0.065:0.03);onShake(n===3?2.6:n===2?1.6:0.5);
        impacts.push({kind:'hit',x:e.bx,y:e.by,z:e.bz,ang:dir,tier:n,age:0,life:n===3?0.5:n===2?0.32:0.18,interrupt:e.interrupt});
        if(n===1){shardBurst(e.bx,e.by,e.bz,dir+Math.PI,reduced?2:4,60,2.4,1.4,0.4);
          embeds.push({id:e.id,kind:'needle',ox:(e.bx-e.x)*0.7-Math.cos(dir)*4,oz:clamp(e.bz,22,70),ang:dir,mir:e.mir,t:0});}
        else{
          // xuyên thấu: vụn xương và hồn khí phụt ra phía sau lưng mục tiêu
          const ex=e.x+Math.cos(dir)*26,ey=e.y+Math.sin(dir)*26/K;
          shardBurst(ex,ey,e.bz,dir,reduced?4:(n===3?18:10),n===3?320:240,n===3?1.1:0.8,n===3?3.6:2.6,n===3?0.9:0.7);
          wispBurst(ex,ey,e.bz,dir,reduced?3:(n===3?14:8),n===3?260:200,0.7);
          shardBurst(e.bx,e.by,e.bz,dir+Math.PI,reduced?1:3,80,1.6,1.6,0.4);
          embeds.push({id:e.id,kind:'barb',ox:(e.bx-e.x)*0.5,oz:clamp(e.bz,24,70),ang:dir,mir:e.mir,t:0});
          if(n===3){add({kind:'dust',x:e.x,y:e.y,z:2,life:0.7,size:22});}
        }
        while(embeds.length>4)embeds.shift();
        break;}
      case 'ctGround':{
        const v=vis.get(e.id);vis.delete(e.id);
        const n=e.tier;
        stuck.push({x:e.x,y:e.y,ang:e.dir,age:0,seed:e.id,tier:n,life:n===3?2.2:n===2?1.7:1.2,z:e.z});
        for(let i=0;i<(reduced?2:3+n*3);i++)add({kind:'dirt',x:e.x,y:e.y,z:2,vx:Math.cos(e.dir)*(50+n*30)+(hash(i+e.id)-0.5)*90,vy:(Math.sin(e.dir)*(50+n*30)+(hash(i*3+e.id)-0.5)*60)/K,vz:60+hash(i)*(60+n*40),rot:0,vr:8,life:0.8,size:0.8+hash(i)*(0.8+n*0.4)});
        add({kind:'dust',x:e.x,y:e.y,z:2,life:0.6,size:6+n*5});
        if(n>=2)onShake(n===3?1.6:0.6);
        if(n===3)cracks.push({x:e.x,y:e.y,age:0,life:2.2,seed:e.id,r:46});
        if(v?.rift)v.rift.closing=true;
        break;}
      case 'ctMark':markPulse=1;break;
      case 'ctMarkKeep':markPulse=Math.max(markPulse,0.6);break;
      case 'ctMarkEnd':for(const g of embeds.splice(0))for(let i=0;i<3;i++)add({kind:'chip',x:e.x,y:e.y,z:g.oz,vx:(hash(i+g.id)-0.5)*50,vy:0,vz:30,rot:0,vr:10,life:0.5,size:1.3});break;
      case 'ctBurst':{
        const s=e.strong;
        onHitstop(s?0.13:0.08);onShake(s?3.6:2.4);
        // gai xương bung từ chỗ ghim ra mọi hướng
        const m=reduced?4:4+e.stacks*3;
        for(let i=0;i<m;i++){const a=i/m*Math.PI*2+hash(i+e.x)*0.4;blooms.push({x:e.x,y:e.y,z:40+hash(i)*16,a,tilt:-0.2-hash(i*3)*0.6,len:22+hash(i*7)*18+(s?10:0),age:0,life:0.42,body:true,seed:i});}
        // Cường Ấn: Cốt Hoa — đại gai đâm lên từ lòng đất quanh mục tiêu
        if(s&&cotThuArtOn()){hoas.push({x:e.x,y:e.y,age:0,plan:hoaPlan(e.x,e.y,e.x|0).slice(0,reduced?5:99)});cracks.push({x:e.x,y:e.y,age:0,life:1.8,seed:e.x,r:80});}
        else if(s){for(let i=0;i<(reduced?4:7);i++){const a=i/7*Math.PI*2+0.3,r=36+hash(i*5)*14;blooms.push({x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r/K*0.8,z:0,a,tilt:-1.38+hash(i)*0.2,len:44+hash(i*3)*22,age:-i*0.02,life:0.75,body:false,seed:i+20});}
          cracks.push({x:e.x,y:e.y,age:0,life:1.8,seed:e.x,r:70});}
        shardBurst(e.x,e.y,40,0,reduced?6:12+e.stacks*5,260,Math.PI*2,3.2,1);
        wispBurst(e.x,e.y,40,0,reduced?4:16,170,Math.PI*2,0.7);
        flashes.push({x:e.x,y:e.y,age:0,life:0.35,ring:true});
        embeds.length=0;
        break;}
      case 'wolfDown':case 'wolfBack':embeds.length=0;break;
    }
  }

  // ---------- Tụ lực: khe hư không, mảnh xương lắp ghép, tiến hóa ----------
  // Trả về thông số dựng hình hiện tại của mũi trên ngự vị (cũng dùng lúc co về trước khi phóng).
  function chargeState(sim,t){
    const th=sim.hero.ct;if(!th)return null;
    const ht=th.phase==='charge'?th.t:th.t; // thời gian giữ
    const tier=th.tier,sinceSnap=charge?sim.t-charge.snapAt:1;
    const mu=tier===1?1:clamp(sinceSnap/0.09,0,1);
    const F=formOf(tier,ease(mu));
    // nén lực: co về khi khớp tầng, kéo căng dần khi giữ Cốt Mệnh, co mạnh lúc nhả
    let back=0;
    if(tier>1&&sinceSnap<0.16)back+=Math.sin(clamp(sinceSnap/0.16,0,1)*Math.PI)*(tier===3?9:6);
    if(tier===3)back+=clamp((ht-C.tier3)/0.6,0,1)*5;
    if(th.phase==='loose'){const wb=TUNING.ct.tiers[tier-1].windback;back+=ease(clamp(th.lt/wb,0,1))*(tier===3?16:10);}
    const tremble=tier===3?Math.sin(t*61)*0.5:0;
    const form=clamp(ht/0.08,0,1);
    return {th,tier,F,back,tremble,form,ht,mu};
  }
  function drawCharge(ctx,sim,t){
    const cs=chargeState(sim,t);if(!cs)return;
    const {th,tier,F,back,tremble,form,ht}=cs;
    const bob=Math.sin(t*3.1)*1.6;
    const p=scr(th.ax,th.ay,C.z);p.y+=bob;
    const sa=Math.atan2(Math.sin(th.ang)*K,Math.cos(th.ang)); // hướng trên màn hình
    const dx=Math.cos(sa),dy=Math.sin(sa),nx=-dy,ny=dx;
    // ngự vị là khe hư không; thân mũi vươn ra phía trước khe. Lúc nén lực, mũi lùi một phần vào khe.
    const cx=p.x+dx*(F.L*0.5-back)+nx*tremble,cy=p.y+dy*(F.L*0.5-back)+ny*tremble;
    const seed=charge?.seed??0;
    const tail={x:p.x,y:p.y};
    const riftOpen=th.phase==='loose'?1-clamp(th.lt/0.08,0,1)*0.5:clamp(ht/0.06,0,1)*(tier===3?1:0.85);
    drawRift(ctx,tail.x,tail.y,sa,10+F.L*0.28,riftOpen,t,seed);
    // Cốt Mệnh: phụ thứ phía sau thân
    const sat=tier===3?cs.mu:0;
    if(sat>0)drawSatellites(ctx,cx,cy,sa,F,t,sat,-1);
    // mảnh xương của tầng kế tiếp: chui ra từ khe nhỏ, lượn vào chỗ lắp
    drawFragments(ctx,cx,cy,sa,tier,ht,t,seed);
    // mũi: trồi ra khỏi khe (cắt bởi mặt phẳng khe)
    ctx.save();
    if(form<1||back>0){ctx.translate(tail.x,tail.y);ctx.rotate(sa);ctx.beginPath();ctx.rect(0,-80,400,160);ctx.clip();ctx.rotate(-sa);ctx.translate(-tail.x,-tail.y);}
    const emerge=(1-ease(form))*F.L;
    const van=tier===3?0.15+0.4*clamp((ht-C.tier3)/0.6,0,1)*(0.75+0.25*Math.sin(t*14)):tier===2?0.15:0.05;
    drawBoneSpear(ctx,cx-dx*emerge,cy-dy*emerge,sa,F,{roll:Math.sin(t*2)*0.6,hot:tier===3?0:0,art:KEY[tier-1],mu:tier===1?1:cs.mu,van:th.phase==='loose'?0.7:van});
    ctx.restore();
    if(sat>0)drawSatellites(ctx,cx,cy,sa,F,t,sat,1);
  }
  function drawSatellites(ctx,cx,cy,sa,F,t,k,side){
    const dx=Math.cos(sa),dy=Math.sin(sa),nx=-dy,ny=dx;
    for(let i=0;i<3;i++){const ph=t*5+i*Math.PI*2/3,s=Math.sin(ph);if(Math.sign(s||1)!==side)continue;
      const r=(F.W*2.6+5)*k,o=Math.cos(ph)*r,u=-F.L*0.08+Math.sin(ph*0.5+i)*2;
      drawBoneSpear(ctx,cx+dx*u+nx*o,cy+dy*u+ny*o-s*r*0.35,sa,cotThuArtOn()?{...FORM[0],L:30}:FORM[0],{alpha:k*(side>0?1:0.75),roll:ph,art:'phu',idx:i,van:0.4*k});}
  }
  // Mảnh xương chờ lắp: Lao cần 5 mảnh (3 đốt, 2 ngạnh), Mệnh cần 7 (lưỡi, vương miện, chạc, 3 phụ thứ)
  function drawFragments(ctx,cx,cy,sa,tier,ht,t,seed){
    if(tier>=3)return;
    const nextT=tier===1?C.tier2:C.tier3,prevT=tier===1?0.07:C.tier2;
    const g=clamp((ht-prevT)/(nextT-prevT),0,1);if(g<=0)return;
    const dx=Math.cos(sa),dy=Math.sin(sa),nx=-dy,ny=dx;
    const n=tier===1?5:7,Fn=FORM[tier];
    for(let i=0;i<n;i++){
      const st=i/n*0.45,gi=clamp((g-st)/(1-st),0,1);if(gi<=0)continue;
      // điểm xuất: khe nhỏ quanh ngự vị; điểm đến: vị trí trên thân tầng sau
      const a=hash(i*11+seed)*Math.PI*2,R=tier===1?34:46;
      const sx=Math.cos(a)*R,sy=Math.sin(a)*R*0.6;
      const u=(i/(n-1)-0.5)*Fn.L*0.7,side=(i%2?1:-1)*Fn.W*1.6;
      const tx=dx*u+nx*side,ty=dy*u+ny*side;
      // tới gần thì chậm lại và xếp hàng sát thân (nén), không chồng hẳn cho tới lúc khớp
      const e=1-Math.pow(1-gi,2.2);
      const orbit=(1-e)*1.3+t*0.8*(1-e);
      const ox=lerp(sx,tx*0.9,e),oy=lerp(sy,ty*0.9,e);
      const x=cx+ox*Math.cos(orbit*0.2)-oy*Math.sin(orbit*0.2),y=cy+ox*Math.sin(orbit*0.2)+oy*Math.cos(orbit*0.2);
      if(gi<0.35)drawRift(ctx,cx+sx,cy+sy,a,9,Math.sin(gi/0.35*Math.PI),t,i);
      const al=clamp(gi*3,0,1),ra=lerp(a+Math.PI,sa,e)+(1-e)*t*4;
      if(tier===1&&i<3||tier===2&&i<2)drawVertebra(ctx,x,y,ra,tier===1?6:8,al);
      else if(tier===2&&i>=4)drawBoneSpear(ctx,x,y,lerp(a+Math.PI,sa,e),FORM[0],{alpha:al,roll:t*3+i});
      else drawHook(ctx,x,y,ra,tier===1?9:12,al);
    }
  }
  function drawChargeAdd(ctx,sim,t){
    const cs=chargeState(sim,t);if(!cs)return;
    const {th,tier,F,back}=cs;
    const p=scr(th.ax,th.ay,C.z);p.y+=Math.sin(t*3.1)*1.6;
    const sa=Math.atan2(Math.sin(th.ang)*K,Math.cos(th.ang));
    p.x+=Math.cos(sa)*F.L*0.5;p.y+=Math.sin(sa)*F.L*0.5;
    const k=tier===1?0.45:tier===2?0.6:0.9;
    drawSoulFlame(ctx,p.x-Math.cos(sa)*back,p.y-Math.sin(sa)*back,sa,F.L,t,k,tier,th.ax);
    // tín hiệu khớp tầng: đường sáng chạy dọc thân từ đuôi tới mũi (không phải quầng sáng)
    const since=charge?sim.t-charge.snapAt:1;
    if(tier>1&&since<0.22){const u=since/0.22;ctx.save();ctx.translate(p.x-Math.cos(sa)*back,p.y-Math.sin(sa)*back);ctx.rotate(sa);
      const x=-F.L/2+u*F.L,x0=Math.max(-F.L/2,x-F.L*0.3);const g=ctx.createLinearGradient(x0,0,x,0);g.addColorStop(0,`rgba(${CORE},0)`);g.addColorStop(1,`rgba(${CORE},${0.9*(1-u*0.5)})`);
      ctx.strokeStyle=g;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x0,-F.W*0.25);ctx.lineTo(x,-F.W*0.25);ctx.stroke();ctx.restore();}
    // Cốt Mệnh: hồn văn bừng, viền âm khí sẫm quanh thân
    if(tier===3){ctx.save();ctx.translate(p.x-Math.cos(sa)*back,p.y-Math.sin(sa)*back);ctx.rotate(sa);
      const r=F.L*0.62,g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${JADE},${0.14+0.05*Math.sin(t*9)})`);g.addColorStop(1,`rgba(${JADE},0)`);
      ctx.scale(1,0.24);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();}
  }
  // Bóng của mũi đang tụ và vệt ngắm trên mặt đất (đọc được vị trí trong không gian)
  function drawGround(ctx,sim,t){
    const th=sim.hero.ct;
    if(th){
      const tier=th.tier,F=formOf(tier);
      const sa=Math.atan2(Math.sin(th.ang)*K,Math.cos(th.ang)),gx=th.ax+Math.cos(sa)*F.L*0.5,gy=th.ay*K+Math.sin(sa)*F.L*0.5;
      ctx.save();ctx.globalAlpha=0.26;ctx.fillStyle='#0c120e';ctx.translate(gx,gy);ctx.rotate(sa);ctx.beginPath();ctx.ellipse(0,0,F.L*0.45,1.5+F.W*0.35,0,0,7);ctx.fill();ctx.restore();
      // vệt dẫn: đường bay chiếu xuống đất tới điểm ngắm; tầng càng cao vệt càng chắc
      const tx=th.tx,ty=th.ty*K,len=Math.hypot(tx-gx,ty-gy);
      ctx.save();ctx.globalCompositeOperation='lighter';
      ctx.setLineDash(tier===1?[2,6]:tier===2?[8,6]:[]);ctx.lineDashOffset=-t*50;
      const g=ctx.createLinearGradient(gx,gy,tx,ty);g.addColorStop(0,`rgba(${JADE},0)`);g.addColorStop(0.3,`rgba(${JADE},${th.lock?0.38:0.2})`);g.addColorStop(1,`rgba(${JADE},${th.lock?0.5:0.12})`);
      ctx.strokeStyle=g;ctx.lineWidth=tier===3?1.6:1.1;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+(tx-gx)*Math.min(1,C.range/Math.max(len,1)),gy+(ty-gy)*Math.min(1,C.range/Math.max(len,1)));ctx.stroke();ctx.setLineDash([]);
      // dấu khóa: ba móc xương nhỏ khép về tâm mục tiêu
      if(th.lock){const w=sim.wolf;ctx.translate(w.x,w.y*K);ctx.scale(1,0.42);ctx.rotate(-t*1.2);const r=30-tier*2;
        for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.moveTo(r,0);ctx.quadraticCurveTo(r+7,6,r,13);ctx.strokeStyle=`rgba(${CORE},.7)`;ctx.lineWidth=1.8;ctx.stroke();}}
      ctx.restore();
    }
    // nứt đất (Cốt Mệnh cắm đất, Cốt Hoa)
    for(let i=cracks.length-1;i>=0;i--){const c=cracks[i];c.age+=1/60;if(c.age>c.life){cracks.splice(i,1);continue;}
      const k=clamp(c.age/0.12,0,1),f=clamp((c.life-c.age)/0.5,0,1);
      ctx.save();ctx.translate(c.x,c.y*K);ctx.scale(1,0.5);
      for(let j=0;j<7;j++){let a=hash(j+c.seed)*Math.PI*2,r=4,x=Math.cos(a)*r,y=Math.sin(a)*r;ctx.beginPath();ctx.moveTo(x,y);
        for(let s=0;s<4;s++){a+=(hash(j*7+s+c.seed)-0.5)*0.9;r+=c.r*k*(0.15+hash(j+s*3)*0.18);x=Math.cos(a)*r;y=Math.sin(a)*r;ctx.lineTo(x,y);}
        ctx.strokeStyle=`rgba(14,18,12,${0.7*f})`;ctx.lineWidth=1.6;ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${JADE},${0.35*f*(1-c.age/c.life)})`;ctx.lineWidth=0.6;ctx.stroke();ctx.globalCompositeOperation='source-over';}
      ctx.restore();}
    if(hoas.length)drawHoaGround(ctx);
    // Cốt Ấn: ấn xương trên mặt đất dưới Thanh Lang. Số móc sáng = số tầng ấn; vòng ngoài = thời gian còn lại.
    const w=sim.wolf,s=getStatus(w,'cotAn');
    if(s&&w.state!=='dead'){
      markPulse=Math.max(0,markPulse-1/60*3);
      const fr=s.t/s.dur,warn=s.t<1.5?0.5+0.5*Math.sin(t*20):1;
      ctx.save();ctx.translate(w.x,w.y*K+2);ctx.scale(1,0.42);
      const R=36+markPulse*6;
      // thời gian còn lại: cung mảnh, chỉ phần đã trôi mới khuyết
      ctx.globalCompositeOperation='lighter';
      ctx.beginPath();ctx.arc(0,0,R+4,-Math.PI/2,-Math.PI/2+Math.PI*2*fr);ctx.strokeStyle=`rgba(${JADE},${0.18*warn})`;ctx.lineWidth=1.2;ctx.stroke();
      ctx.globalCompositeOperation='source-over';
      ctx.rotate(t*(s.strong?1.2:0.4));
      // móc xương ngà cắm trên đất, móc đã nạp ấn có viền hồn hỏa
      if(cotThuArtOn())paintMark(ctx,ART,R,s.stacks,s.strong,warn,0,markPulse);
      else for(let i=0;i<3;i++){const lit=i<s.stacks;ctx.save();ctx.rotate(i*Math.PI*2/3);
        ctx.beginPath();ctx.moveTo(R,0);ctx.quadraticCurveTo(R-3,-11,R-16,-13);ctx.quadraticCurveTo(R-7,-6,R-3,3);ctx.closePath();
        ctx.fillStyle=lit?`rgba(232,222,196,${0.85*warn})`:'rgba(40,46,40,.25)';ctx.fill();
        if(lit){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${s.strong?CORE:JADE},${(s.strong?0.9:0.6)*warn})`;ctx.lineWidth=s.strong?1.6:1;ctx.stroke();}
        ctx.restore();}
      if(s.strong){ctx.globalCompositeOperation='lighter';ctx.rotate(-t*2.4);for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.arc(0,0,R-18,0,0.5);ctx.strokeStyle=`rgba(${JADE},${0.55*warn})`;ctx.lineWidth=2;ctx.stroke();}}
      ctx.restore();
    }
  }
  // Mũi bay: thân xương (lớp thường). Góc vẽ theo vận tốc màn hình gồm cả độ hạ cao.
  function boltScreen(b){return scr(b.x,b.y,b.z);}
  function boltAngle(b){const sl=(C.z-C.zHit)/b.aimD*(b.trav>b.aimD?TUNING.ct.tiers[b.n-1].after:1);return Math.atan2(b.dy*K+sl*0.9,b.dx);}
  function drawFlying(ctx,sim,t){
    for(const b of sim.bolts){if(!b.ct)continue;
      let v=vis.get(b.id);if(!v)vis.set(b.id,v={path:[],tier:b.n,roll:hash(b.id)*6,born:sim.t});
      const p=boltScreen(b),ang=boltAngle(b),F=FORM[b.n-1];
      // mũi (x,y) trong logic là đầu mũi; tâm vẽ lùi nửa thân
      const cx=p.x-Math.cos(ang)*F.L/2,cy=p.y-Math.sin(ang)*F.L/2;
      v.path.push({x:p.x,y:p.y});if(v.path.length>(b.n===3?40:14))v.path.shift();
      if(b.n===3&&!v.rift){v.rift={pts:v.path,age:0,closing:false,seed:b.id};rifts.push(v.rift);}
      // bóng trên đất
      ctx.save();ctx.globalAlpha=0.24*clamp(1-b.z/180,0.3,1);ctx.fillStyle='#0c120e';ctx.translate(b.x-b.dx*F.L/2,b.y*K-b.dy*F.L/2*K);ctx.rotate(Math.atan2(b.dy*K,b.dx));ctx.beginPath();ctx.ellipse(0,0,F.L*0.45,1.4+F.W*0.3,0,0,7);ctx.fill();ctx.restore();
      if(b.n===3)drawSatellitesFlight(ctx,cx,cy,ang,F,t,b,-1);
      drawBoneSpear(ctx,cx,cy,ang,F,{roll:v.roll+t*(b.n===1?0:b.n===2?16:8),art:KEY[b.n-1],van:b.n===3?0.55:b.n===2?0.2:0.08});
      if(b.n===3)drawSatellitesFlight(ctx,cx,cy,ang,F,t,b,1);
    }
    for(const id of [...vis.keys()])if(!sim.bolts.some(b=>b.id===id))vis.delete(id);
  }
  function drawSatellitesFlight(ctx,cx,cy,ang,F,t,b,side){
    const dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;
    for(let i=0;i<3;i++){const ph=b.age*24+i*Math.PI*2/3,s=Math.sin(ph);if(Math.sign(s||1)!==side)continue;
      const r=F.W*2.2+4,o=Math.cos(ph)*r;
      drawBoneSpear(ctx,cx-dx*F.L*0.1+nx*o,cy-dy*F.L*0.1+ny*o-s*r*0.35,ang,cotThuArtOn()?{...FORM[0],L:30}:FORM[0],{alpha:side>0?1:0.7,roll:ph,art:'phu',idx:i,van:0.5});}
  }
  // Mũi cắm đất: nghiêng theo góc rơi, rung khi vừa cắm, hóa tro rồi vỡ vụn
  function drawStuck(ctx,t,dt){
    for(let i=stuck.length-1;i>=0;i--){const s=stuck[i];s.age+=dt;
      if(s.age>s.life){for(let k=0;k<(reduced?2:3+s.tier*2);k++)add({kind:'chip',x:s.x,y:s.y,z:6+k*3,vx:(hash(k+s.seed)-0.5)*40,vy:(hash(k*2+s.seed)-0.5)*30/K,vz:30+hash(k)*30,rot:0,vr:10,life:0.6,size:1.2+s.tier*0.4});
        if(s.tier===3)for(let k=0;k<(reduced?2:6);k++)add({kind:'wisp',x:s.x,y:s.y,z:10+k*8,vx:0,vy:0,vz:40+hash(k)*30,drag:1,life:0.9,size:1.6});
        stuck.splice(i,1);continue;}
      const F=FORM[s.tier-1],wob=Math.exp(-s.age*10)*Math.sin(s.age*55)*(0.06+s.tier*0.03),c=Math.cos(s.ang);
      const tilt=s.tier===1?0.55:s.tier===2?0.75:0.95;
      const a=(c>=0?tilt:Math.PI-tilt)+wob,fade=clamp((s.life-s.age)/0.35,0,1);
      const gx=s.x,gy=s.y*K,cut=s.tier===3?0.68:0.74;
      ctx.save();ctx.globalAlpha=0.3*fade;ctx.fillStyle='#0c120e';ctx.beginPath();ctx.ellipse(gx-Math.cos(a)*F.L*0.25,gy+1,F.L*0.22,2.5,0,0,7);ctx.fill();ctx.restore();
      const off=F.L*(cut-0.5);
      drawBoneSpear(ctx,gx-Math.cos(a)*off,gy-Math.sin(a)*off,a,F,{cut,alpha:fade,roll:s.seed,ash:s.age>s.life-0.5,art:KEY[s.tier-1],van:s.tier===3?Math.max(0,0.8-s.age):0});
    }
  }
  // Gai Nổ Cốt
  function drawBlooms(ctx,dt){
    for(let i=blooms.length-1;i>=0;i--){const b=blooms[i];b.age+=dt;if(b.age<0)continue;
      if(b.age>b.life){const p=scr(b.x,b.y,b.z);shardBurst(b.x,b.y,b.z+b.len*0.4,b.a,reduced?1:3,90,1.5,2.2,0.5);blooms.splice(i,1);continue;}
      const grow=ease(clamp(b.age/0.07,0,1)),fade=clamp((b.life-b.age)/0.12,0,1);
      const p=scr(b.x,b.y,b.z);
      // hướng gai trên màn hình: tỏa theo a, ngóc lên theo tilt
      const ex=Math.cos(b.a),ey=Math.sin(b.a)*K,up=Math.sin(-b.tilt);
      const ang=Math.atan2(ey*Math.cos(b.tilt)-up*0.9,ex*Math.cos(b.tilt));
      const L=b.len*grow,F={...FORM[b.body?0:1],L:Math.max(4,L),W:b.body?2.6:4.4};
      drawBoneSpear(ctx,p.x+Math.cos(ang)*L*0.5,p.y+Math.sin(ang)*L*0.5,ang,F,{alpha:fade,art:b.body?'phu':'lao',idx:b.seed,van:0.6*fade});
    }
  }
  function drawVoid(ctx,dt){
    for(let i=rifts.length-1;i>=0;i--){const r=rifts[i];if(r.closing)r.age+=dt;if(r.age>0.6){rifts.splice(i,1);continue;}
      // bỏ đoạn trùng thân mũi: chỉ vẽ phía sau đuôi
      let pts=r.pts,end=pts.length-1;if(!r.closing){let d=0;while(end>0&&d<FORM[2].L*0.9){d+=Math.hypot(pts[end].x-pts[end-1].x,pts[end].y-pts[end-1].y);end--;}}
      const close=r.age/0.6,start=Math.floor(close*(end+1));if(end-start<2)continue;
      const side=(j,s)=>{const q=pts[j],n=pts[Math.min(j+1,pts.length-1)],p=pts[Math.max(j-1,0)],a=Math.atan2(n.y-p.y,n.x-p.x);
        const u=(j-start)/(end-start),w=Math.sin(Math.min(1,u*1.3)*Math.PI*0.5)*Math.sin(u*Math.PI*0.5+Math.PI*0.5*u)*2.6*(1-close)*(0.5+hash(j*(s>0?3:7)+r.seed)*0.9);
        return [q.x-Math.sin(a)*w*s,q.y+Math.cos(a)*w*s];};
      ctx.beginPath();for(let j=start;j<=end;j++){const [x,y]=side(j,1);j===start?ctx.moveTo(x,y):ctx.lineTo(x,y);}
      for(let j=end;j>=start;j--){const [x,y]=side(j,-1);ctx.lineTo(x,y);}
      ctx.closePath();ctx.fillStyle=`rgba(3,8,7,${0.9*(1-close*0.5)})`;ctx.fill();
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${JADE},${0.55*(1-close)})`;ctx.lineWidth=0.7;ctx.stroke();ctx.restore();
    }
  }
  function stepHoa(dt){
    for(let i=hoas.length-1;i>=0;i--){const h=hoas[i];h.age+=dt;
      for(const p of h.plan){const a=h.age-p.delay;
        if(a>=0&&!p.up){p.up=1;add({kind:'dust',x:p.x,y:p.y,z:2,life:0.7,size:10+p.H*0.08});
          for(let k=0;k<(reduced?1:3);k++)add({kind:'dirt',x:p.x,y:p.y,z:2,vx:(hash(k+p.x)-0.5)*120,vy:(hash(k*3+p.y)-0.5)*70/K,vz:90+hash(k)*120,rot:0,vr:9,life:0.9,size:1+hash(k)*1.4});
          if(p.kind==='hoa0'){onShake(3.2);onHitstop(0.05);}}
        if(a>=0.78&&!p.down){p.down=1;shardBurst(p.x,p.y,p.H*0.4,-Math.PI/2,reduced?1:4,70,2.6,2.6,0.7);}}
      if(h.age>1.35)hoas.splice(i,1);}
  }
  function hoaSpike(ctx,h,p,t){
    const a=h.age-p.delay;if(a<0)return;
    const k=clamp(a/0.11,0,1),sink=ease(clamp((a-0.78)/0.3,0,1)),fade=1-clamp((a-0.95)/0.2,0,1);
    // rung khi vừa đâm lên
    const wob=Math.exp(-a*14)*Math.sin(a*70)*0.05;
    const g=scr(p.x,p.y,0);
    paintHoaSpike(ctx,ART,{...p,lean:p.lean+wob},g.x,g.y,k,sink,fade,0.55*(1-sink)+0.35*Math.exp(-a*6));
  }
  // Diễn viên Cốt Hoa: mỗi đại gai sắp theo chiều sâu cùng Đạo Nhân, sói, cốt binh
  function actors(ctx,sim,t){
    const out=[];
    for(const h of hoas)for(const p of h.plan)out.push({y:p.y,draw:()=>hoaSpike(ctx,h,p,t)});
    return out;
  }
  function drawHoaGround(ctx){
    for(const h of hoas){const g=scr(h.x,h.y,0),k=clamp(h.age/0.08,0,1),s=0.55*(0.8+0.3*Math.sin(Math.min(1,k)*Math.PI*0.8)),f=1-clamp((h.age-1.0)/0.3,0,1);
      paintRubble(ctx,ART,g.x,g.y+4,s*(1+0.2*k),f);
      // hồn khí bốc lên từ khe nứt
      ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(g.x,g.y,0,g.x,g.y,70);gr.addColorStop(0,`rgba(${JADE},${0.35*f*k})`);gr.addColorStop(1,`rgba(${JADE},0)`);
      ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(g.x,g.y,70,26,0,0,7);ctx.fill();ctx.restore();}
  }
  function drawWorld(ctx,sim,t,dt){stepHoa(dt);drawStuck(ctx,t,dt);drawVoid(ctx,dt);drawFlying(ctx,sim,t);drawBlooms(ctx,dt);}

  function drawAdd(ctx,sim,t,dt){
    ctx.save();ctx.globalCompositeOperation='lighter';
    // vệt bay theo tầng
    for(const b of sim.bolts){if(!b.ct)continue;const v=vis.get(b.id);if(!v||v.path.length<2)continue;
      const ang=boltAngle(b),p=v.path.at(-1),tr=v.path;
      if(b.n===1){// Cốt Châm: một nét sáng mảnh như kim chỉ
        const q=tr[Math.max(0,tr.length-6)];const g=ctx.createLinearGradient(q.x,q.y,p.x,p.y);g.addColorStop(0,`rgba(${CORE},0)`);g.addColorStop(1,`rgba(${CORE},.85)`);
        ctx.strokeStyle=g;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke();
      } else {
        const nx=-Math.sin(ang),ny=Math.cos(ang),n=Math.min(tr.length,b.n===3?16:12),st=tr.length-n;
        for(const [wid,col,al] of [[b.n===3?7:4.5,JADE,0.4],[b.n===3?2.4:1.6,CORE,0.7]]){
          ctx.beginPath();for(let i=0;i<n;i++){const q=tr[st+i],w=wid*(i/n);i?ctx.lineTo(q.x+nx*w,q.y+ny*w):ctx.moveTo(q.x,q.y);}
          for(let i=n-1;i>=0;i--){const q=tr[st+i],w=wid*(i/n);ctx.lineTo(q.x-nx*w,q.y-ny*w);}
          ctx.closePath();const q0=tr[st];const g=ctx.createLinearGradient(q0.x,q0.y,p.x,p.y);g.addColorStop(0,`rgba(${col},0)`);g.addColorStop(1,`rgba(${col},${al})`);ctx.fillStyle=g;ctx.fill();}
        // gió xé: hai nét mảnh tách ra sau ngạnh
        const F=FORM[b.n-1];for(const s of [-1,1]){ctx.beginPath();const bx=p.x-Math.cos(ang)*F.L*0.45,by=p.y-Math.sin(ang)*F.L*0.45;
          ctx.moveTo(bx+nx*s*F.W*1.4,by+ny*s*F.W*1.4);ctx.lineTo(bx-Math.cos(ang)*F.L*0.7+nx*s*F.W*4,by-Math.sin(ang)*F.L*0.7+ny*s*F.W*4);ctx.strokeStyle=`rgba(${CORE},.35)`;ctx.lineWidth=0.8;ctx.stroke();}
        drawSoulFlame(ctx,p.x-Math.cos(ang)*F.L/2,p.y-Math.sin(ang)*F.L/2,ang,F.L,t,0.85,b.n,b.id);
      }
    }
    // va chạm
    for(let i=impacts.length-1;i>=0;i--){const m=impacts[i];m.age+=dt;const k=m.age/m.life;if(k>=1){impacts.splice(i,1);continue;}
      const p=scr(m.x,m.y,m.z),sa=Math.atan2(Math.sin(m.ang)*K,Math.cos(m.ang));
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(sa);
      if(m.kind==='launch'){
        if(m.tier===1){ctx.strokeStyle=`rgba(${CORE},${(1-k)*0.8})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(30+k*20,0);ctx.stroke();}
        else for(let r=0;r<m.tier-1;r++){const kk=clamp(k-r*0.2,0,1);if(kk<=0)continue;ctx.beginPath();ctx.ellipse(10+kk*26+r*10,0,3+kk*3,(8+kk*14)*(1+r*0.3),0,0,7);ctx.strokeStyle=`rgba(${CORE},${(1-kk)*0.35})`;ctx.lineWidth=1;ctx.stroke();}
      } else {
        const n=m.tier;
        if(n===1){// châm: điểm thủng, bốn tia ngắn
          for(let j=0;j<4;j++){const a=j*Math.PI/2+0.4,r1=4+k*8;ctx.strokeStyle=`rgba(${CORE},${(1-k)*0.9})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(Math.cos(a)*2,Math.sin(a)*2);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke();}
          if(m.interrupt){ctx.beginPath();ctx.arc(0,0,6+k*16,0,7);ctx.strokeStyle=`rgba(${CORE},${(1-k)*0.8})`;ctx.lineWidth=1.6;ctx.stroke();}
        } else {
          // xuyên: tia lõi kéo dài qua thân, vành xuyên vuông góc, tia phụ hẹp về phía trước
          const len=(n===3?120:70)*(0.5+k*0.8);
          const g=ctx.createLinearGradient(-10,0,len,0);g.addColorStop(0,`rgba(${CORE},${(1-k)*0.95})`);g.addColorStop(1,`rgba(${JADE},0)`);
          ctx.strokeStyle=g;ctx.lineWidth=n===3?3:2;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(len,0);ctx.stroke();
          for(let j=0;j<(n===3?7:5);j++){const a=(j-(n===3?3:2))*0.22,r0=8+k*12,r1=r0+(18+hash(j)*14)*(n===3?1.5:1);
            ctx.strokeStyle=`rgba(${JADE},${(1-k)*0.7})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke();}
          ctx.beginPath();ctx.ellipse(10+k*14,0,3+k*4,(10+k*(n===3?30:18)),0,0,7);ctx.strokeStyle=`rgba(${CORE},${(1-k)*0.6})`;ctx.lineWidth=n===3?2:1.3;ctx.stroke();
        }
      }
      ctx.restore();}
    ctx.globalCompositeOperation='lighter';
    drawChargeAdd(ctx,sim,t);
    ctx.restore();
  }
  // Mũi và ngạnh ghim trên Thanh Lang: vẽ sau sói, lật theo hướng sói
  function drawEmbedded(ctx,sim,t){
    const w=sim.wolf;if(w.state==='dead'||!embeds.length)return;
    const mir=Math.cos(w.face)>0?-1:1;
    for(const g of embeds){
      const flip=g.mir!==mir,ox=flip?-g.ox:g.ox,ang0=flip?Math.PI-g.ang:g.ang;
      const ang=Math.atan2(Math.sin(ang0)*K+0.35,Math.cos(ang0));
      const x=w.x+ox,y=w.y*K-g.oz*0.9;
      if(g.kind==='needle')drawBoneSpear(ctx,x-Math.cos(ang)*6,y-Math.sin(ang)*6,ang,FORM[0],{cut:0.6,art:'cham'});
      else drawBoneSpear(ctx,x-Math.cos(ang)*4,y-Math.sin(ang)*4,ang+0.5,{...FORM[0],L:16,W:3,barbs:[1,0,0]},{cut:0.7});
    }
  }
  return {onEvent,drawGround,drawCharge,drawWorld,drawAdd,drawEmbedded,actors,chargeAnchorY:sim=>sim.hero.ct?.ay??null};
}
