// Rig 2D: IK hai đoạn cho tay và chân, xương sống FK, lò xo Verlet cho vạt áo/khăn/tóc.
// Nhân vật vẽ kiểu "bóng mực + viền sáng": hai lượt vẽ cùng hình — lượt viền lệch về phía nguồn sáng, lượt mực đè lên.
// Đây là PHƯƠNG ÁN NGUYÊN MẪU để kiểm chứng chuyển động; hình nhân vật chính thức cần họa sĩ vẽ lớp bộ phận (xem ANIMATION_BIBLE.md).
import {clamp,lerp} from './noise.js';

export const ease={
  lin:t=>t,
  inQ:t=>t*t, inC:t=>t*t*t, outQ:t=>1-(1-t)*(1-t), outC:t=>1-Math.pow(1-t,3),
  io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,
  outBack:t=>{const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}
};
export function ik2(ax,ay,tx,ty,l1,l2,bend=1){
  let dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy);const maxd=l1+l2-.01;
  if(d>maxd){tx=ax+dx/d*maxd;ty=ay+dy/d*maxd;dx=tx-ax;dy=ty-ay;d=maxd;}
  d=Math.max(d,Math.abs(l1-l2)+.01);
  const a=Math.atan2(dy,dx),c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),ang=a-bend*Math.acos(c);
  const jx=ax+Math.cos(ang)*l1,jy=ay+Math.sin(ang)*l1;
  return {jx,jy,ex:tx,ey:ty};
}
// lò xo chuỗi điểm (vạt áo, khăn, đuôi tóc)
export function chain(n,seg,{grav=600,damp=.86,stiff=.0}={}){return {pts:Array.from({length:n},()=>({x:0,y:0,px:0,py:0})),seg,grav,damp,stiff,init:false};}
export function stepChain(c,ax,ay,dt,{wind=0,restDir=Math.PI/2}={}){
  const P=c.pts;
  if(!c.init){P.forEach((p,i)=>{p.x=p.px=ax+Math.cos(restDir)*c.seg*i;p.y=p.py=ay+Math.sin(restDir)*c.seg*i;});c.init=true;}
  P[0].x=ax;P[0].y=ay;P[0].px=ax;P[0].py=ay;
  for(let i=1;i<P.length;i++){const p=P[i],vx=(p.x-p.px)*c.damp,vy=(p.y-p.py)*c.damp;p.px=p.x;p.py=p.y;p.x+=vx+wind*dt*dt*40;p.y+=vy+c.grav*dt*dt;}
  for(let k=0;k<3;k++)for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;const f=(d-c.seg)/d;b.x-=dx*f;b.y-=dy*f;
    if(c.stiff){const tx=a.x+Math.cos(restDir)*c.seg,ty=a.y+Math.sin(restDir)*c.seg;b.x+=(tx-b.x)*c.stiff;b.y+=(ty-b.y)*c.stiff;}}
}
// Lò xo tới hạn cho giá trị vô hướng (nhìn theo, độ trễ của đầu)
export function spring1(){return {x:null,v:0};}
export function stepSpring(s,target,dt,hz=4){if(s.x===null){s.x=target;return target;}const w=2*Math.PI*hz,a=w*w*(target-s.x)-2*w*s.v;s.v+=a*dt;s.x+=s.v*dt;return s.x;}

function limb(x,ax,ay,bx,by,w0,w1){
  const a=Math.atan2(by-ay,bx-ax),nx=-Math.sin(a),ny=Math.cos(a);
  x.beginPath();x.moveTo(ax+nx*w0,ay+ny*w0);x.lineTo(bx+nx*w1,by+ny*w1);x.arc(bx,by,w1,a+Math.PI/2,a-Math.PI/2,true);
  x.lineTo(ax-nx*w0,ay-ny*w0);x.arc(ax,ay,w0,a-Math.PI/2,a+Math.PI/2,true);x.closePath();x.fill();
}
function blob(x,pts){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const [px,py]=pts[i-1],[cx,cy]=pts[i];x.quadraticCurveTo(px,py,(px+cx)/2,(py+cy)/2);}x.closePath();x.fill();}

// Vẽ hai lượt: viền sáng (lệch về nguồn sáng) rồi mực.
export function inkDraw(ctx,drawFn,{rim='rgba(227,195,135,.55)',rimOff=[-1.6,-1.4],ink=['#14181a','#1f2528']}={}){
  ctx.save();ctx.translate(rimOff[0],rimOff[1]);drawFn(ctx,rim,rim);ctx.restore();
  drawFn(ctx,ink[0],ink[1]);
}

// =============== THẠCH TAM ===============
// Nhịp truyền đời: ba nhanh (0; 0,5; 1,0) — một chậm (2,5). Bốn tiếng hội tụ ở nhịp 4 → đá tách.
export const TT_CYCLE=8;
export const TT_BEATS=[{t:0,heavy:false,band:0},{t:.5,heavy:false,band:1},{t:1,heavy:false,band:2},{t:2.5,heavy:true,band:3}];
export const TT_SPLIT=4;
export function makeThachTam({refined=true,x=1372,ground=1262}={}){
  return {refined,x,ground,head:spring1(),hipS:spring1(),hem:chain(4,9,{grav:500,damp:.9}),khan:chain(4,6,{grav:300,damp:.88}),sleeve:chain(3,6,{grav:450,damp:.85}),
    chiselTip:{x:1452,y:1150},lastT:0,impact:0};
}
// Khung khóa (key) theo thời gian trong chu kỳ. Mỗi key: thời điểm, đầu búa so với chuôi đục (dx,dy), lean thân (độ), hạ hông (px), tay trái.
// V1 "thô": nội suy tuyến tính, không giữ hình lúc chạm, không nhịp thở, không trễ đầu, không lò xo.
function hammerTrack(t,refined){
  // Trả về {hx,hy (so với chuôi đục), lean, drop, look:'tip'|'band'|'crack', hold}
  const K=[];
  const fast=(tb,band)=>{K.push([tb-.36,-4,-12,12,0,'io']);K.push([tb-.11,-8,-36,10,0,'io']);K.push([tb,0,0,14,1,'inC']);if(refined)K.push([tb+.04,0,0,14,1.2,'lin']);K.push([tb+.15,-3,-11,12.5,.4,'outC']);};
  fast(0,0);fast(.5,1);fast(1,2);
  // đòn chậm: lấy đà qua vai (vòng cung), ngả thân ra sau, hạ hông, hít vào
  K.push([1.42,-6,-16,11,.2,'outC']);
  K.push([1.95,-40,-84,3,-1,'io']);
  K.push([2.30,-74,-112,-4,-2.5,'outQ']);
  if(refined)K.push([2.37,-76,-114,-5,-2.6,'lin']);   // treo ở đỉnh — một nhịp im trước khi giáng
  K.push([2.5,0,0,19,4,'inC']);
  if(refined)K.push([2.58,0,0,19,4.2,'lin']);          // giữ hình lúc chạm (hit-stop)
  K.push([2.9,-10,-24,14,1.5,'outC']);
  K.push([3.45,-44,46,12,.6,'io']);                    // hạ búa xuống ngang hông
  K.push([3.95,-44,46,11,.3,'io']);                    // đứng nghe
  K.push([4.35,-48,48,7,-1.2,'outQ']);                 // giật mình nhẹ khi đá tách
  K.push([5.4,-30,44,24,1,'io']);                      // cúi vào xem vết tách
  K.push([6.3,-36,40,13,.4,'io']);
  K.push([7.4,-30,30,12,0,'io']);
  K.push([7.64,-4,-12,12,0,'io']);                     // chuẩn bị nhát đầu chu kỳ sau
  K.sort((a,b)=>a[0]-b[0]);
  let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;
  const a=K[i],b=K[Math.min(i+1,K.length-1)];
  if(t<=K[0][0])return {hx:K[0][1],hy:K[0][2],lean:K[0][3],drop:K[0][4]};
  const u=b[0]>a[0]?clamp((t-a[0])/(b[0]-a[0])):1,f=refined?(ease[b[5]]||ease.io)(u):u;
  // cung đường: đòn chậm đi theo vòng cung qua vai, không đi thẳng
  let hx=lerp(a[1],b[1],f),hy=lerp(a[2],b[2],f);
  if(refined&&a[0]>=2.30&&b[0]<=2.5){const arc=Math.sin(Math.PI*f)*-22;hx+=arc*.6;hy+=arc;}
  return {hx,hy,lean:lerp(a[3],b[3],f),drop:lerp(a[4],b[4],f)};
}
export function poseThachTam(T,tCycle,dt,{wind=0,listenBias=0}={}){
  const R=T.refined,t=((tCycle%TT_CYCLE)+TT_CYCLE)%TT_CYCLE;
  const tr=hammerTrack(t,R);
  // vị trí đục: dời xuống một dải vân sau mỗi nhát; sau khi tách, dời sang chỗ mới
  let band=t<.25?0:t<.75?1:t<1.75?2:t<6.3?3:0;
  const tip={x:T.chiselTip.x,y:T.chiselTip.y-27+band*18};
  const breath=R?Math.sin(t/TT_CYCLE*2*Math.PI*2.2)*1.2+(t>1.6&&t<2.4?1.6:0)-(t>2.5&&t<2.9?1.4:0):0;
  const hipX=T.x+(R?Math.sin(tr.lean*DEG)*4:0),hipYraw=T.ground-76+tr.drop+(R?breath*.25:0);
  const hipY=R?stepSpring(T.hipS,hipYraw,dt,7):hipYraw;
  const lean=(R?tr.lean:12)*DEG,spA=-Math.PI/2+lean,chA=spA+(R?lean*.4+breath*DEG:0);
  const spX=hipX+Math.cos(spA)*36,spY=hipY+Math.sin(spA)*36;
  const shX=spX+Math.cos(chA)*30,shY=spY+Math.sin(chA)*30;
  const nkX=shX+Math.cos(chA)*8,nkY=shY+Math.sin(chA)*8;
  // nhìn: mắt thợ đá luôn ở mũi đục, không ở búa. Lúc chờ tiếng về thì nghiêng tai về khối.
  let lookX=tip.x,lookY=tip.y;
  if(t>3.45&&t<4.35){lookX=tip.x-10;lookY=tip.y-60;}
  let headA=Math.atan2(lookY-nkY,lookX-nkX);
  if(t>3.5&&t<4.3)headA+= (R?.22:0)+listenBias;   // nghiêng đầu nghe
  headA=R?stepSpring(T.head,headA,dt,3.2):Math.atan2(tip.y-nkY,tip.x-nkX);
  const hdX=nkX+Math.cos(-Math.PI/2+lean*.6)*12,hdY=nkY+Math.sin(-Math.PI/2+lean*.6)*12;
  // đục: chuôi lùi theo hướng đục, giật về 2 px lúc chạm
  const chDir=-.18,impactNow=TT_BEATS.some(b=>t>=b.t&&t<b.t+.06);
  const kick=impactNow&&R?2:0;
  const butt={x:tip.x-Math.cos(chDir)*26-kick,y:tip.y-Math.sin(chDir)*26};
  // tay xa (giữ đục) — sau khi tách thì rời đục để sờ vết tách
  let fh={x:butt.x+3,y:butt.y+2};
  if(t>4.4&&t<6.2){const k=smoothstep(4.4,4.9,t)*(1-smoothstep(5.8,6.2,t));fh={x:lerp(fh.x,tip.x+6,k),y:lerp(fh.y,tip.y+20,k)};}
  // tay gần (búa): đầu búa = chuôi đục + track
  const head={x:butt.x+tr.hx,y:butt.y+tr.hy};
  const handleA=Math.atan2(head.y-shY,head.x-shX)-.9;
  const nh={x:head.x-Math.cos(handleA)*20,y:head.y-Math.sin(handleA)*20};
  const farSh={x:shX-6,y:shY+3},nearSh={x:shX+4,y:shY+2};
  const farArm=ik2(farSh.x,farSh.y,fh.x,fh.y,30,28,-1),nearArm=ik2(nearSh.x,nearSh.y,nh.x,nh.y,30,28,-1);
  // chân: bàn chân cắm cố định trên sân (không trượt) — IK từ hông
  const fFoot={x:T.x+36,y:T.ground},bFoot={x:T.x-30,y:T.ground};
  const fLeg=ik2(hipX+4,hipY,fFoot.x,fFoot.y-4,42,42,-1),bLeg=ik2(hipX-3,hipY,bFoot.x,bFoot.y-4,42,42,1);
  if(R){
    stepChain(T.hem,hipX-8,hipY+4,dt,{wind});stepChain(T.khan,hdX-9,hdY-4,dt,{wind:wind+.5,restDir:Math.PI*.7});
    stepChain(T.sleeve,(nearArm.jx+nh.x)/2,(nearArm.jy+nh.y)/2+4,dt,{wind});
  }
  T.lastT=t;
  return {t,R,hip:{x:hipX,y:hipY},sp:{x:spX,y:spY},sh:{x:shX,y:shY},nk:{x:nkX,y:nkY},hd:{x:hdX,y:hdY},headA,farSh,nearSh,farArm,nearArm,fh,nh,head,handleA,tip,butt,fLeg,bLeg,fFoot,bFoot,lean};
}
const DEG=Math.PI/180;
function smoothstep(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t);}
export const MAT={cloth:'#1a2023',clothFar:'#121618',skin:'#3b2d25',skinFar:'#2b211c',steel:'#7d8a8c',wood:'#4a3727',sash:'#2c2a24'};
export function drawThachTam(ctx,T,P,{rim='rgba(227,205,150,.62)'}={}){
  const R=T.refined,hem=R&&T.hem.init?T.hem.pts:null;
  const draw=(x,rimPass)=>{
    const C=k=>rimPass?rim:MAT[k];
    // --- lớp xa: chân sau, tay giữ đục ---
    x.fillStyle=C('clothFar');limb(x,P.hip.x-4,P.hip.y,P.bLeg.jx,P.bLeg.jy,12,10);
    x.fillStyle=C('skinFar');limb(x,P.bLeg.jx,P.bLeg.jy+6,P.bFoot.x,P.bFoot.y-5,6,5);limb(x,P.bFoot.x+3,P.bFoot.y-3,P.bFoot.x-13,P.bFoot.y-1,4,3);
    x.fillStyle=C('clothFar');limb(x,P.farSh.x,P.farSh.y,P.farArm.jx,P.farArm.jy,9,8);
    x.fillStyle=C('skinFar');limb(x,P.farArm.jx,P.farArm.jy,P.fh.x,P.fh.y,6.5,5.5);x.beginPath();x.arc(P.fh.x,P.fh.y,6,0,7);x.fill();
    x.fillStyle=C('steel');limb(x,P.butt.x-2,P.butt.y,P.tip.x,P.tip.y,3,1.6);
    // --- thân: áo cánh vạt dài, đai vải ---
    x.fillStyle=C('cloth');
    blob(x,[[P.sh.x-16,P.sh.y+2],[P.sh.x+14,P.sh.y+5],[P.sp.x+17,P.sp.y+2],[P.hip.x+18,P.hip.y+16],
      hem?[hem[3].x+22,hem[3].y+4]:[P.hip.x+16,P.hip.y+30],hem?[hem[3].x-6,hem[3].y+7]:[P.hip.x-16,P.hip.y+32],[P.hip.x-19,P.hip.y+10],[P.sp.x-18,P.sp.y],[P.sh.x-16,P.sh.y+2]]);
    // chân trước: quần rộng xắn tới bắp, ống chân và bàn chân trần
    limb(x,P.hip.x+5,P.hip.y+2,P.fLeg.jx,P.fLeg.jy,13,11);
    x.fillStyle=C('skin');limb(x,P.fLeg.jx,P.fLeg.jy+6,P.fFoot.x,P.fFoot.y-5,6.5,5);limb(x,P.fFoot.x-3,P.fFoot.y-3,P.fFoot.x+15,P.fFoot.y-1,4.5,3);
    if(!rimPass){x.fillStyle=MAT.sash;limb(x,P.hip.x-17,P.hip.y-6,P.hip.x+18,P.hip.y-2,4.5,4.5);}
    // cổ, đầu nhìn nghiêng: gáy, cằm, mũi; khăn quấn có nút sau gáy
    x.fillStyle=C('skin');limb(x,P.sh.x+2,P.sh.y,P.hd.x,P.hd.y+4,6.5,6);
    x.save();x.translate(P.hd.x,P.hd.y);x.rotate(P.headA*.35+.05);
    x.beginPath();x.ellipse(0,0,10,11.5,0,0,7);x.fill();
    x.beginPath();x.moveTo(7,-3);x.lineTo(13,2);x.lineTo(8,4);x.lineTo(9,9);x.lineTo(3,12);x.closePath();x.fill();
    x.fillStyle=C('sash');x.beginPath();x.ellipse(-1,-6.5,11.5,6,-.08,0,7);x.fill();x.beginPath();x.ellipse(-10,-3,4,3.2,0,0,7);x.fill();
    x.restore();
    if(R&&T.khan.init){const k=T.khan.pts;x.lineWidth=3.2;x.lineCap='round';x.strokeStyle=C('sash');x.beginPath();x.moveTo(k[0].x,k[0].y);for(let i=1;i<k.length;i++)x.lineTo(k[i].x,k[i].y);x.stroke();}
    // tay gần: bắp tay trong tay áo xắn, cẳng tay trần cầm búa
    x.fillStyle=C('cloth');limb(x,P.nearSh.x,P.nearSh.y,P.nearArm.jx,P.nearArm.jy,10,8.5);
    if(R&&T.sleeve.init){const s=T.sleeve.pts;x.beginPath();x.moveTo(P.nearArm.jx-4,P.nearArm.jy-3);s.forEach(p=>x.lineTo(p.x,p.y+2));x.lineTo(P.nearArm.jx+5,P.nearArm.jy+6);x.closePath();x.fill();}
    x.fillStyle=C('skin');limb(x,P.nearArm.jx,P.nearArm.jy,P.nh.x,P.nh.y,7,5.5);x.beginPath();x.arc(P.nh.x,P.nh.y,6.5,0,7);x.fill();
    x.fillStyle=C('wood');limb(x,P.nh.x,P.nh.y,P.head.x,P.head.y,2.4,2.4);
    x.save();x.translate(P.head.x,P.head.y);x.rotate(P.handleA+Math.PI/2);x.fillStyle=C('steel');x.fillRect(-10,-5,20,10);if(!rimPass){x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-10,-5,20,2.5);}x.restore();
  };
  ctx.save();ctx.translate(-1.7,-1.5);draw(ctx,true);ctx.restore();
  draw(ctx,false);
}

// =============== LẠC NHI ===============
// Ngồi trên đá, quay về phía các phiến bên trái (vẽ lật). Chu kỳ 14 s: đung đưa chân → thì thầm → nghe → cười;
// rồi thử cho hai câu đùa về cùng lúc (gửi phiến NGẮN trước — sai thứ tự) → về rời nhau → "chậc".
export const LN_CYCLE=14;
export const LN_SENDS=[{t:2.6,stone:'VT4'},{t:7.0,stone:'VT4'},{t:7.8,stone:'VT5'}];
export function makeLacNhi({x=690,ground=1262}={}){return {x,ground,seatY:ground-40,head:spring1(),tail:chain(5,5,{grav:520,damp:.9}),legA:[0,0],legV:[0,0],laugh:0,slump:0};}
export function poseLacNhi(N,tc,dt,{wind=0,events=[]}={}){
  const t=((tc%LN_CYCLE)+LN_CYCLE)%LN_CYCLE;
  for(const e of events){if(e==='laugh')N.laugh=1;if(e==='chac')N.slump=1;}
  N.laugh=Math.max(0,N.laugh-dt*1.1);N.slump=Math.max(0,N.slump-dt*.55);
  const whisper=(t>2.1&&t<3.2)||(t>6.6&&t<7.3)||(t>7.5&&t<8.1);
  const listen=(t>3.2&&t<4.6)||(t>8.1&&t<12);
  const lean=(whisper?22:listen?-4:6)*DEG;
  const hip={x:N.x,y:N.seatY};
  const lb=N.laugh*Math.sin(N.laugh*30)*3,sl=N.slump*7;
  const spA=-Math.PI/2+lean-N.slump*.25,sp={x:hip.x+Math.cos(spA)*28,y:hip.y+Math.sin(spA)*28+lb*.4};
  const sh={x:sp.x+Math.cos(spA)*22,y:sp.y+Math.sin(spA)*22+lb+sl};
  // đầu: nhìn phiến khi thì thầm/nghe; còn lại lướt theo Hồi Điểu hoặc nhìn xa
  let target=whisper?-2.75:listen?-2.55-.25:(-2.2+Math.sin(tc*.7)*.5);
  if(listen)target+= .28; // nghiêng tai
  const headA=stepSpring(N.head,target-N.slump*.5,dt,2.6);
  const hd={x:sh.x+Math.cos(spA)*9-2,y:sh.y+Math.sin(spA)*9-3};
  // chân đung đưa: hai con lắc lệch pha; NGỪNG khi đang nghe (tĩnh lặng chờ)
  const swing=!(listen||whisper);
  for(let i=0;i<2;i++){const tgt=swing?Math.sin(tc*(2.2+i*.37)+i*1.7)*.5:0;N.legV[i]+=((tgt-N.legA[i])*30-N.legV[i]*6)*dt;N.legA[i]+=N.legV[i]*dt;}
  const knee=i=>({x:hip.x+28-i*4,y:hip.y+2}),foot=i=>{const k=knee(i),a=Math.PI/2-.15+N.legA[i];return {x:k.x+Math.cos(a)*32,y:k.y+Math.sin(a)*32};};
  // tay: một tay chống đá, một tay khum quanh miệng khi thì thầm / che miệng khi cười
  const handA=whisper?{x:hd.x+12,y:hd.y+6}:N.laugh>.2?{x:hd.x+9,y:hd.y+9}:{x:hip.x+22,y:hip.y+10};
  const handB={x:hip.x-16,y:hip.y+4};
  const armA=ik2(sh.x+2,sh.y+1,handA.x,handA.y,22,20,1),armB=ik2(sh.x-3,sh.y+2,handB.x,handB.y,22,20,-1);
  stepChain(N.tail,hd.x-9,hd.y-6,dt,{wind:wind+.3,restDir:Math.PI*.62});
  return {t,hip,sp,sh,hd,headA,knee,foot,handA,handB,armA,armB,whisper,listen};
}
export function drawLacNhi(ctx,N,P){
  ctx.save();ctx.translate(2*N.x,0);ctx.scale(-1,1); // quay mặt sang trái
  const M={cloth:'#20262a',clothFar:'#161a1d',skin:'#3e2f27',skinFar:'#2e231d',hair:'#0f1112',jacket:'#2a3132'};
  const draw=(x,rimPass)=>{
    const C=k=>rimPass?'rgba(232,212,168,.7)':M[k];
    for(const i of [1,0]){const k=P.knee(i),f=P.foot(i);x.fillStyle=C(i?'clothFar':'cloth');limb(x,P.hip.x,P.hip.y,k.x,k.y,8.5,7);x.fillStyle=C(i?'skinFar':'skin');limb(x,k.x,k.y+2,f.x,f.y,5,4);limb(x,f.x-2,f.y,f.x+9,f.y+1,3,2.5);}
    x.fillStyle=C('clothFar');limb(x,P.sh.x-3,P.sh.y+2,P.armB.jx,P.armB.jy,5.5,5);x.fillStyle=C('skinFar');limb(x,P.armB.jx,P.armB.jy,P.handB.x,P.handB.y,4,3.5);
    // áo cánh ngắn, rộng vai, thân hơi khom về phía phiến đá
    x.fillStyle=C('jacket');
    blob(x,[[P.sh.x-9,P.sh.y],[P.sh.x+9,P.sh.y+2],[P.sp.x+9,P.sp.y],[P.hip.x+12,P.hip.y+3],[P.hip.x+10,P.hip.y+9],[P.hip.x-11,P.hip.y+9],[P.hip.x-10,P.hip.y-2],[P.sp.x-9,P.sp.y],[P.sh.x-9,P.sh.y]]);
    x.fillStyle=C('skin');limb(x,P.sh.x,P.sh.y,P.hd.x,P.hd.y,4.5,4.5);
    x.save();x.translate(P.hd.x,P.hd.y);x.rotate(-P.headA-Math.PI);
    x.beginPath();x.ellipse(0,0,10.5,11.5,0,0,7);x.fill();
    x.beginPath();x.moveTo(7,-2);x.lineTo(12.5,2.5);x.lineTo(7.5,4.5);x.lineTo(7,9);x.lineTo(1,11.5);x.closePath();x.fill();
    x.fillStyle=C('hair');x.beginPath();x.ellipse(-3,-3.5,11,9.5,-.3,0,7);x.fill();x.beginPath();x.ellipse(-10.5,-8,4.8,4.8,0,0,7);x.fill();
    x.restore();
    const tl=N.tail.pts;x.lineWidth=5;x.strokeStyle=C('hair');x.lineCap='round';x.beginPath();x.moveTo(tl[0].x,tl[0].y);tl.forEach(p=>x.lineTo(p.x,p.y));x.stroke();
    x.fillStyle=C('jacket');limb(x,P.sh.x+2,P.sh.y+1,P.armA.jx,P.armA.jy,5.5,5);x.fillStyle=C('skin');limb(x,P.armA.jx,P.armA.jy,P.handA.x,P.handA.y,4,3.5);x.beginPath();x.arc(P.handA.x,P.handA.y,4.2,0,7);x.fill();
  };
  ctx.save();ctx.translate(-1.6,-1.4);draw(ctx,true);ctx.restore();
  draw(ctx,false);
  ctx.restore();
}

// =============== HỒI ĐIỂU (yến hang) ===============
// Cánh lưỡi liềm, vỗ nhanh rồi lượn; bầy 4 con lái mềm về "điểm hút" (phiến đang ấm / cột sáng).
export function makeBirds(n=4,seed=2){const B=[];for(let i=0;i<n;i++)B.push({x:900+i*60,y:700+i*30,vx:80,vy:0,ph:i,glide:0,click:1+i*.7});return B;}
export function stepBirds(B,dt,attract,onClick){
  for(const b of B){
    const dx=attract.x-b.x+Math.sin(b.ph*3+performance.now()/1000*.6+b.x*.001)*160,dy=attract.y-b.y+Math.cos(b.ph*2+performance.now()/1000*.5)*90;
    b.vx+=dx*.9*dt;b.vy+=dy*.9*dt;const sp=Math.hypot(b.vx,b.vy),max=230,min=110;
    if(sp>max){b.vx*=max/sp;b.vy*=max/sp;}if(sp<min){b.vx*=min/sp;b.vy*=min/sp;}
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    b.glide-=dt;if(b.glide<-.6&&Math.random()<dt*.8)b.glide=.5+Math.random()*1.1;
    if(b.glide<0)b.ph+=dt*9*2*Math.PI/6.3; // ~9 lần vỗ/giây
    b.click-=dt;if(b.click<0){b.click=1.5+Math.random()*3.5;onClick&&onClick(b);}
  }
}
export function drawBirds(ctx,B){
  ctx.fillStyle='#101416';
  for(const b of B){
    const a=Math.atan2(b.vy,b.vx),flap=b.glide>0?.15:Math.sin(b.ph*6.3),span=11;
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);
    ctx.beginPath();ctx.ellipse(0,0,5,1.8,0,0,7);ctx.fill();
    [-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(1,0);ctx.quadraticCurveTo(-3,s*span*(.55+.45*flap),-9,s*span*(.9+.1*flap));ctx.quadraticCurveTo(-4,s*span*.35,-2,0);ctx.closePath();ctx.fill();});
    ctx.restore();
  }
}
