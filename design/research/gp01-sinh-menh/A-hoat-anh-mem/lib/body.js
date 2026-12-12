// GP01 · Luồng A — thân thể có thể biến dạng, dựng trên rig Thạch Tam V3 (không sửa tt3.js, chỉ nhập).
// KHÔNG phụ thuộc DOM: tư thế, xương, dải lưới, ba phương pháp khớp nối (A/B/C) và mọi phép đo đều chạy được trong node.
// Đơn vị: đơn vị thế giới của Lab 07 (Thạch Tam đứng cao khoảng 176). Trục y hướng xuống.
//
// Ý tưởng chính: mỗi chuỗi xương (tay, chân, thân) dùng MỘT dải tranh duỗi thẳng ("dải"). Toạ độ nghỉ của dải là (u, v):
// u chạy dọc dải qua các khớp x[0..n], v vuông góc (v > 0 là phía R(θ)·(0,1) của xương).
// Ba phương pháp chỉ khác nhau ở cách đưa cùng một dải tranh lên tư thế — nên so sánh là công bằng.
import {Life,solve,BUILDS,FACE_X,GROUND,STRIKE_LEN,LEAD} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
export {Life,solve,BUILDS,FACE_X,GROUND,STRIKE_LEN,LEAD};

export const DEG=Math.PI/180;
export const wrap=a=>a-2*Math.PI*Math.round(a/(2*Math.PI));
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
// Hướng sáng chính của Thiên Mệnh (PRODUCTION_PACK §2): từ trên trái, 35° so với phương đứng. Vector chỉ VỀ PHÍA nguồn sáng.
export const LIGHT={x:-Math.sin(35*DEG),y:-Math.cos(35*DEG),z:.62};

// ---------------- Tư thế ----------------
// Tham số tư thế giống P0 của tt3 (solve tự điền mặc định cho khoá thiếu).
const P0={px:0,py:0,tilt:0,s1:8,s2:6,shrug:0,hx:-30,hy:44,ha:95,farX:0,farY:0,farK:0,look:0,lookX:0,lookY:0,tiltH:0,heelB:0,heelF:0,inhale:0,grip:1,chisel:1,hang:1,hangX:0,hangY:0};
// Năm tư thế kiểm tra của brief §4. "nâng búa" và "gõ nặng" lấy NGUYÊN khoá của STRIKE trong tt3 (đỉnh 2,30 s và chạm 2,50 s).
export const POSES={
  dung:{name:'Đứng',p:{hang:1,hx:-30,hy:44,ha:95,s1:3,s2:1,chisel:0,farK:1,farX:1363,farY:1180,look:1,lookX:FACE_X,lookY:1120}},
  cui:{name:'Cúi',p:{hang:1,hx:-30,hy:46,ha:96,s1:30,s2:30,px:9,py:2,chisel:0,farK:1,farX:FACE_X-8,farY:1176,look:3}},
  xoay:{name:'Xoay người (quay lại sau)',p:{hang:1,hx:-36,hy:46,ha:100,s1:2,s2:-8,px:-4,chisel:0,farK:1,farX:1350,farY:1172,look:6,tiltH:-10}},
  nangBua:{name:'Nâng búa',p:{hang:0,hx:-96-38,hy:-112+8,ha:-195,s1:4,s2:0,px:-1,py:-2.5,shrug:.9,heelF:.25,chisel:1,look:0}},
  goNang:{name:'Gõ nặng (khung chạm)',p:{hang:0,hx:0,hy:0,ha:-60,s1:19,s2:16,px:9,py:4,heelB:.55,chisel:1,look:0}}
};
export const POSE_ORDER=['dung','cui','xoay','nangBua','goNang'];
export function mixParams(a,b,t){const o={...P0,...a};for(const k in P0){if(typeof P0[k]==='number')o[k]=lerp(a[k]??P0[k],b[k]??P0[k],t);}o.look=t<.5?(a.look??0):(b.look??0);return o;}
// Giải một tư thế tĩnh (không lò xo, không thở) → S của tt3.
export function solveStatic(p,{build='A',bandY=1162}={}){
  const R={build:BUILDS[build],bclock:-1/60};const q={...P0,...p};q.inhale=q.inhale||0;
  let S;for(let i=0;i<3;i++){R.bclock=-1/60;S=solve(R,q,1/60,{x0:1372,bandY,pos:0});} // lặp để lò xo nhả tầm với ổn định
  return S;
}

// ---------------- Xương ----------------
// Chuyển kết quả solve() của V3 thành xương có gốc + góc + độ dài.
const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
export function skeleton(S){
  const B=S.B,J=o=>({x:o.jx,y:o.jy}),bones={};
  const bone=(id,o,a,len)=>bones[id]={id,o:{x:o.x,y:o.y},a,len};
  const seg=(id,a,b)=>bone(id,a,ang(a,b),Math.hypot(b.x-a.x,b.y-a.y));
  seg('pelvis',S.hip,S.s1);seg('spine2',S.s1,S.chest);seg('neck',S.chest,S.neck);
  const headRot=S.headA*.55+.1;bone('head',S.neck,-Math.PI/2+headRot,6);
  // tay
  const elN=J(S.armN),elF=J(S.armF);
  seg('upperN',S.shN,elN);seg('foreN',elN,S.nh);seg('upperF',S.shF,elF);seg('foreF',elF,S.fh);
  const fN=bones.foreN.a,fF=bones.foreF.a;
  bone('handN',S.nh,fN+clamp(wrap(S.ha-fN)*.5,-70*DEG,70*DEG),14);
  bone('handF',S.fh,fF+(S.chiselHeld?clamp(wrap(ang(S.fh,S.tip)-fF)*.6,-60*DEG,60*DEG):0),14);
  // chân
  const hipN={x:S.hip.x+B.hipW*.35,y:S.hip.y},hipF={x:S.hip.x-B.hipW*.35,y:S.hip.y};
  seg('thighN',hipN,J(S.legF));seg('shinN',J(S.legF),S.fFo.ankle);seg('thighF',hipF,J(S.legB));seg('shinF',J(S.legB),S.bFo.ankle);
  // Gốc phụ (stub): đoạn ngắn gắn CỨNG vào xương cha, hướng theo quan hệ ở tư thế nghỉ — vùng vai và vùng chậu của dải tay/chân.
  for(const [id,parent,child,len] of [['stubAN','spine2','upperN',8],['stubAF','spine2','upperF',8],['stubLN','pelvis','thighN',8],['stubLF','pelvis','thighF',8]]){
    const a=bones[parent].a+REST_OFF[id],o=bones[child].o;bone(id,{x:o.x-Math.cos(a)*len,y:o.y-Math.sin(a)*len},a,len);}
  return {bones,S,headRot};
}
// Quan hệ nghỉ giữa gốc phụ và xương cha: đo một lần ở tư thế đứng.
const REST_OFF={stubAN:0,stubAF:0,stubLN:0,stubLF:0};
{const S=solveStatic(POSES.dung.p),k=skeleton(S).bones;
  REST_OFF.stubAN=wrap(k.upperN.a-k.spine2.a);REST_OFF.stubAF=wrap(k.upperF.a-k.spine2.a);REST_OFF.stubLN=wrap(k.thighN.a-k.pelvis.a);REST_OFF.stubLF=wrap(k.thighF.a-k.pelvis.a);}
export {REST_OFF};

// ---------------- Dải tranh ----------------
// prof: [[u, r+, r−]] — bán kính hai phía; nội suy mượt. Hai đầu về 0 = đầu tròn.
const ARM=(far)=>({kind:'arm',far,x:[0,8,39,67,81],uMin:-9,uMax:86,
  prof:[[-9,0,0],[-6,8,8],[0,10.8,10.8],[8,11,11],[22,11.6,11.4],[36,9.6,9.6],[39,9,9],[50,9.6,9.4],[67,6.8,6.8],[72,7.2,7],[81,6,6],[86,0,0]],
  joints:[{j:1,name:'Vai',key:'vai'},{j:2,name:'Khuỷu tay',key:'khuyu'},{j:3,name:'Cổ tay',key:'cotay'}]});
const LEG=(far)=>({kind:'leg',far,x:[0,8,49,89],uMin:-12,uMax:92,
  prof:[[-12,0,0],[-8,10,10],[0,14,14],[8,13.5,13.5],[25,13.8,13.6],[46,10.8,10.8],[49,10.5,10.5],[60,10.4,10.4],[64,10.6,10.6],[80,7.2,7.2],[89,6.5,6.5],[91,4.5,4.5],[92,0,0]],
  joints:[{j:1,name:'Hông',key:'hong'},{j:2,name:'Đầu gối',key:'goi'}]});
const TORSO={kind:'torso',far:false,x:[0,30,60,68,74],uMin:-14,uMax:77,
  prof:[[-14,0,0],[-13,17,15],[0,16,14],[30,18.4,14.7],[50,16.8,15.6],[58,14,13.4],[62,10,9],[66,7.6,7.2],[68,7.5,7],[74,7,6.5],[77,0,0]],
  joints:[{j:1,name:'Eo',key:'eo'},{j:3,name:'Cổ',key:'co'}]};
export const STRIPS=[
  {id:'legF',bones:['stubLF','thighF','shinF'],...LEG(true),z:0},
  {id:'armF',bones:['stubAF','upperF','foreF','handF'],...ARM(true),z:1},
  {id:'torso',bones:['pelvis','spine2','neck','head'],...TORSO,z:3},
  {id:'legN',bones:['stubLN','thighN','shinN'],...LEG(false),z:4},
  {id:'armN',bones:['stubAN','upperN','foreN','handN'],...ARM(false),z:7}
];
// Khung vạt áo bám đùi gần (y phục đi qua khớp hông): phần dưới hông của dải thân xoay theo đùi một phần.
export const SKIRT={strip:'torso',follow:'thighN',stub:'stubLN',k:.45,u0:-3,u1:-13};

function smoothInterp(P,u,col){if(u<=P[0][0])return P[0][col];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(u<=b[0]){const t=(u-a[0])/(b[0]-a[0]),e=t*t*(3-2*t);return lerp(a[col],b[col],e);}}return P[P.length-1][col];}
export const rPos=(st,u)=>smoothInterp(st.prof,u,1), rNeg=(st,u)=>smoothInterp(st.prof,u,2);
// Độ phủ (alpha) của tranh tại (u, v): bên trong biên hình — giống hệt khi vẽ kết cấu, dùng cho phép đo khe hở.
export function inside(st,u,v){if(u<st.uMin||u>st.uMax)return false;return v>=0?v<=rPos(st,u):-v<=rNeg(st,u);}
export const jointR=(st,j)=>Math.max(rPos(st,st.x[j]),rNeg(st,st.x[j]));
export const stripById=Object.fromEntries(STRIPS.map(s=>[s.id,s]));

// ---------------- Biến đổi ----------------
// Xương thứ i của dải: điểm nghỉ (u, v) → thế giới: o + R(a)·(u − x[i], v).
function xf(b,xi,u,v){const c=Math.cos(b.a),s=Math.sin(b.a),du=u-xi;return {x:b.o.x+c*du-s*v,y:b.o.y+s*du+c*v};}
function rotAbout(px,py,a,u,v,ju,jv){const c=Math.cos(a),s=Math.sin(a),du=u-ju,dv=v-jv;return {x:px+c*du-s*dv,y:py+s*du+c*dv};}
export function bend(sk,st,j){return wrap(sk.bones[st.bones[j]].a-sk.bones[st.bones[j-1]].a);}

// ---------------- Ba phương pháp ----------------
// Kết quả: danh sách nhóm vẽ. Mỗi nhóm: {strip, z, tri:[đỉnh...]}; mỗi đỉnh {x,y,u,v,dc,ds,fold}. dc,ds = hướng trục u ngoài thế giới (để chiếu sáng lại).
// A · xoay cứng: cắt dải tại khớp, mỗi đoạn là một tứ giác xoay cứng quanh khớp cha.
// B · chồng lấp + biến dạng cục bộ: mỗi đoạn kéo dài qua khớp thành nửa đĩa tròn tâm khớp (xoay quanh tâm thì không hở),
//     cha vẽ đè con, và một "miếng vá khớp" tròn xoay theo NỬA góc gập phủ lên để chia đôi đường nối (B2; tắt được = B1).
// C · lưới biến dạng: lưới tam giác trên cả dải, trọng số mượt trong dải ±band·r quanh khớp.
//     'lbs' = trộn tuyến tính ma trận (chuẩn công nghiệp, dễ "xẹp" khớp); 'rot' = trộn góc quanh khớp (tương đương DQS trong 2D, giữ thể tích).
export const METHODS={A:'A · Xoay cứng',B:'B · Chồng lấp + vá khớp',C:'C · Lưới biến dạng'};
export function buildGeometry(sk,method,opt={}){
  const o={patch:true,skin:'rot',band:1.0,fold:true,colStep:2,rows:6,...opt};
  const groups=[];
  for(const st of STRIPS){
    if(method==='A')groups.push(...rigid(sk,st,false));
    else if(method==='B')groups.push(...rigid(sk,st,true,o.patch));
    else groups.push(mesh(sk,st,o));
  }
  return groups.sort((a,b)=>a.z-b.z);
}
function vtx(p,u,v,a,fold=0){return {x:p.x,y:p.y,u,v,dc:Math.cos(a),ds:Math.sin(a),fold};}
function quad(sk,st,i,u0,u1){const b=sk.bones[st.bones[i]],x=st.x[i],v0=-rNegMax(st)-1,v1=rPosMax(st)+1;
  const P=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>vtx(xf(b,x,u,v),u,v,b.a));return [P[0],P[1],P[2],P[0],P[2],P[3]];}
function halfDisc(sk,st,i,j,dir,R,{rotA=null,full=false}={}){ // nửa đĩa tâm khớp j (dir=+1 phía sau khớp, −1 phía trước), gắn vào xương i
  const b=sk.bones[st.bones[i]],xj=st.x[j],n=14,out=[],a0=full?0:-Math.PI/2,a1=full?2*Math.PI:Math.PI/2;
  const map=(u,v)=>rotA===null?xf(b,st.x[i],u,v):rotA(u,v);
  const ctr=map(xj,0),aa=rotA===null?b.a:rotA.a;
  for(let k=0;k<n;k++){const t0=a0+(a1-a0)*k/n,t1=a0+(a1-a0)*(k+1)/n;
    const u0=xj+dir*Math.cos(t0)*R,v0=Math.sin(t0)*R,u1=xj+dir*Math.cos(t1)*R,v1=Math.sin(t1)*R;
    out.push(vtx(ctr,xj,0,aa),vtx(map(u0,v0),u0,v0,aa),vtx(map(u1,v1),u1,v1,aa));}
  return out;
}
const rPosMax=st=>Math.max(...st.prof.map(p=>p[1])), rNegMax=st=>Math.max(...st.prof.map(p=>p[2]));
function rigid(sk,st,overlap,patch=false){
  const n=st.bones.length,G=[];
  for(let i=0;i<n;i++){
    const u0=i===0?st.uMin:st.x[i],u1=i===n-1?st.uMax:st.x[i+1];let tri=quad(sk,st,i,u0,u1);
    if(overlap){if(i>0)tri=tri.concat(halfDisc(sk,st,i,i,-1,jointR(st,i)+.3));if(i<n-1)tri=tri.concat(halfDisc(sk,st,i,i+1,+1,jointR(st,i+1)+.3));}
    // cha đè con: đoạn gần gốc có z lớn hơn
    G.push({strip:st,z:st.z+(overlap?(n-i)*.01:0),tri,part:st.bones[i]});
  }
  if(overlap&&patch)for(let j=1;j<n;j++){ // miếng vá: đĩa tròn xoay quanh khớp theo nửa góc
    const pb=sk.bones[st.bones[j-1]],cb=sk.bones[st.bones[j]],a=pb.a+wrap(cb.a-pb.a)*.5,J=cb.o,xj=st.x[j];
    const rot=(u,v)=>rotAbout(J.x,J.y,a,u,v,xj,0);rot.a=a;
    G.push({strip:st,z:st.z+.009+n*.01,tri:halfDisc(sk,st,j,j,1,jointR(st,j)*.92,{rotA:rot,full:true}),part:'vá '+st.bones[j]});
  }
  return G;
}
// Lưới cho dải: cột dày hơn quanh khớp; hàng đều theo v.
const meshCache=new Map();
export function stripMesh(st,{colStep=2,rows=6,band=1}={}){
  const key=st.id+colStep+'|'+rows+'|'+band;if(meshCache.has(key))return meshCache.get(key);
  const us=[];for(let u=st.uMin;u<st.uMax;){us.push(u);const nearJ=st.x.slice(1,-1).some(x=>Math.abs(u-x)<jointR(st,1)*band+2);u+=nearJ?colStep*.5:colStep;}us.push(st.uMax);
  const v0=-rNegMax(st)-.6,v1=rPosMax(st)+.6,vs=[];for(let r=0;r<=rows;r++)vs.push(lerp(v0,v1,r/rows));
  const verts=[];for(const u of us)for(const v of vs)verts.push({u,v,w:weights(st,u,v,band)});
  const tris=[],nv=vs.length;
  for(let c=0;c<us.length-1;c++)for(let r=0;r<rows;r++){
    const a=c*nv+r,b=a+1,d=(c+1)*nv+r,e=d+1;
    // bỏ ô hoàn toàn ngoài hình (để không tốn đỉnh), giữ biên 1 ô
    const uc=(us[c]+us[c+1])/2,vlo=vs[r],vhi=vs[r+1];const lim=Math.max(rPos(st,uc),rNeg(st,uc))+1.2;
    if(Math.min(Math.abs(vlo),Math.abs(vhi))>lim&&Math.sign(vlo)===Math.sign(vhi))continue;
    tris.push(a,d,e,a,e,b);
  }
  const m={verts,tris,us,vs};meshCache.set(key,m);return m;
}
export function halfBand(st,j,band){return clamp(band*jointR(st,j),.5,.45*Math.min(st.x[j]-st.x[j-1],(st.x[j+1]??st.uMax)-st.x[j]));}
function weights(st,u,v,band){
  for(let j=1;j<st.bones.length;j++){
    const h=halfBand(st,j,band);if(Math.abs(u-st.x[j])<h){const w=ss(st.x[j]-h,st.x[j]+h,u);return [[j-1,1-w],[j,w]];}
  }
  let i=0;while(i<st.bones.length-1&&u>=st.x[i+1])i++;return [[i,1]];
}
function mesh(sk,st,o){
  const M=stripMesh(st,o),B=st.bones.map(id=>sk.bones[id]),out=new Array(M.verts.length);
  // vạt áo theo đùi
  let skirt=null;if(st.id===SKIRT.strip){const th=sk.bones[SKIRT.follow],stub=sk.bones[SKIRT.stub],pel=B[0];
    const hb=wrap(th.a-stub.a);const c=Math.cos(pel.a),s=Math.sin(pel.a),dx=th.o.x-pel.o.x,dy=th.o.y-pel.o.y;
    skirt={ang:hb,pu:c*dx+s*dy+st.x[0],pv:-s*dx+c*dy};}
  const bends=st.bones.map((_,j)=>j?wrap(B[j].a-B[j-1].a):0);
  for(let k=0;k<M.verts.length;k++){const V=M.verts[k];let p,a;
    if(V.w.length===1){const i=V.w[0][0];p=xf(B[i],st.x[i],V.u,V.v);a=B[i].a;}
    else{const [[i,wi],[j,wj]]=V.w;const pa=B[i],pb=B[j];
      if(o.skin==='lbs'){const q1=xf(pa,st.x[i],V.u,V.v),q2=xf(pb,st.x[j],V.u,V.v);p={x:q1.x*wi+q2.x*wj,y:q1.y*wi+q2.y*wj};a=pa.a+wrap(pb.a-pa.a)*wj;}
      else{a=pa.a+wrap(pb.a-pa.a)*wj;const J1=xf(pa,st.x[i],st.x[j],0),J2=pb.o;const Jx=J1.x*wi+J2.x*wj,Jy=J1.y*wi+J2.y*wj;p=rotAbout(Jx,Jy,a,V.u,V.v,st.x[j],0);}}
    if(skirt&&V.u<SKIRT.u0){const k2=SKIRT.k*ss(SKIRT.u0,SKIRT.u1,V.u);if(k2>0){ // xoay quanh khớp hông gần một phần góc gập đùi
      const pel=B[0],ra=pel.a+skirt.ang*k2+(o.skirtAdd||0)*k2/SKIRT.k;const J=xf(pel,st.x[0],skirt.pu,skirt.pv);const q=rotAbout(J.x,J.y,ra,V.u,V.v,skirt.pu,skirt.pv);
      // trộn với vị trí theo chậu bằng k2 (đã nằm trong góc) — dùng trực tiếp q
      p=q;a=ra;}}
    let fold=0;if(o.fold){for(let j=1;j<B.length;j++){const bj=bends[j];if(Math.abs(bj)<8*DEG)continue;const R=jointR(st,j),du=Math.abs(V.u-st.x[j]);if(du>1.5*R)continue;
      const inner=V.v*Math.sign(bj)>0?1:.25;fold=Math.max(fold,clamp((Math.abs(bj)-8*DEG)/(90*DEG))*inner*(1-du/(1.5*R)));}}
    out[k]=vtx(p,V.u,V.v,a,fold);}
  const tri=M.tris.map(i=>out[i]);
  return {strip:st,z:st.z,tri,part:st.id,mesh:true};
}

// ---------------- Lớp cứng phụ (đầu, bàn chân, búa, đục) — giống nhau ở cả ba phương pháp ----------------
export function props(sk){const S=sk.S,B=S.B;
  return {
    head:{x:S.head.x,y:S.head.y,a:sk.headRot,r:B.head},
    footN:{a:S.fFo.ankle,b:S.fFo.toe,heel:S.fFo.heel},footF:{a:S.bFo.ankle,b:S.bFo.toe,heel:S.bFo.heel},
    hammer:{grip:S.nh,head:S.hh,ha:S.ha},chisel:S.chiselHeld?{butt:S.butt,tip:S.tip}:null};}

// ---------------- Phép đo ----------------
// Hình lý tưởng: hợp các "khúc thịt" — mỗi xương là một khúc có bán kính theo biên dải, khớp là đĩa tròn. Không phụ thuộc phương pháp.
function idealInside(sk,px,py,set=STRIPS){
  for(const st of set){const n=st.bones.length,loc=[];
    for(let i=0;i<n;i++){const b=sk.bones[st.bones[i]];const c=Math.cos(b.a),s=Math.sin(b.a),dx=px-b.o.x,dy=py-b.o.y;loc.push([c*dx+s*dy,-s*dx+c*dy]);}
    for(let i=0;i<n;i++){const [du,dv]=loc[i];const u0=(i===0?st.uMin:st.x[i])-st.x[i],u1=(i===n-1?st.uMax:st.x[i+1])-st.x[i];
      if(du>=u0&&du<=u1){if(inside(st,du+st.x[i],dv))return true;}
      // đĩa khớp chỉ lấp phần "nêm" mở ra phía ngoài, nơi không đoạn nào phủ (không phình hình ở chỗ biên dải thu nhỏ nhanh)
      else if(i<n-1&&du>u1&&loc[i+1][0]<0){const xj=st.x[i+1],r=Math.min(dv>=0?rPos(st,xj):rNeg(st,xj),loc[i+1][1]>=0?rPos(st,xj):rNeg(st,xj));if(Math.hypot(du-u1,dv)<=r)return true;}}}
  return false;
}
// Bàn chân, đầu là lớp cứng ngoài dải: coi như phủ (cả lý tưởng lẫn thực tế) để không tính nhầm.
function propCover(sk,px,py){const P=props(sk);const d=Math.hypot(px-P.head.x,py-P.head.y);if(d<P.head.r*1.05)return true;
  for(const F of [P.footN,P.footF]){const ax=F.a.x,ay=F.a.y,bx=F.b.x,by=F.b.y,t=clamp(((px-ax)*(bx-ax)+(py-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2));if(Math.hypot(px-(ax+t*(bx-ax)),py-(ay+t*(by-ay)))<5.5)return true;}return false;}
function covered(groups,px,py){
  for(const g of groups){const T=g.tri,st=g.strip;
    for(let k=0;k<T.length;k+=3){const a=T[k],b=T[k+1],c=T[k+2];
      if(px<Math.min(a.x,b.x,c.x)||px>Math.max(a.x,b.x,c.x)||py<Math.min(a.y,b.y,c.y)||py>Math.max(a.y,b.y,c.y))continue;
      const d=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(Math.abs(d)<1e-9)continue;
      const l1=((b.y-c.y)*(px-c.x)+(c.x-b.x)*(py-c.y))/d,l2=((c.y-a.y)*(px-c.x)+(a.x-c.x)*(py-c.y))/d,l3=1-l1-l2;
      if(l1<-1e-6||l2<-1e-6||l3<-1e-6)continue;
      if(inside(st,a.u*l1+b.u*l2+c.u*l3,a.v*l1+b.v*l2+c.v*l3))return true;}}
  return false;
}
// Cho một khớp: lấy mẫu đĩa bán kính 1,5·R quanh khớp. Khe/xẹp = trong hình lý tưởng (cách biên ≥ tol) mà không được phủ.
// Lồi/thò = được phủ mà ở ngoài hình lý tưởng quá tol. Trả diện tích (đơn vị²) và % so với diện tích lý tưởng trong đĩa.
export function jointCoverage(sk,groups,st,j,{step=.4,tol=.6,keepSamples=false}={}){
  // Chỉ xét dải của khớp này (+ thân cho vai/hông): tay khác đi ngang qua vùng khớp không được tính nhầm.
  const set=st.id==='torso'?[st]:[st,stripById.torso];
  const J=sk.bones[st.bones[j]].o,R=jointR(st,j)*1.5,near=groups.filter(g=>set.includes(g.strip)&&g.tri.some(p=>Math.abs(p.x-J.x)<R*3&&Math.abs(p.y-J.y)<R*3));
  const idealInside2=(x,y)=>idealInside(sk,x,y,set);
  let ideal=0,gap=0,excess=0;const samples=keepSamples?[]:null;const dA=step*step;
  const offs=[[tol,0],[-tol,0],[0,tol],[0,-tol]];
  for(let y=-R;y<=R;y+=step)for(let x=-R;x<=R;x+=step){if(x*x+y*y>R*R)continue;const px=J.x+x,py=J.y+y;
    const inI=idealInside2(px,py)||propCover(sk,px,py),cov=covered(near,px,py)||propCover(sk,px,py);
    if(inI)ideal+=dA;
    if(inI&&!cov){if(offs.every(([ox,oy])=>idealInside2(px+ox,py+oy)||propCover(sk,px+ox,py+oy))){gap+=dA;samples&&samples.push({x:px,y:py,k:'gap'});}}
    else if(cov&&!inI){if(offs.every(([ox,oy])=>!idealInside2(px+ox,py+oy))){excess+=dA;samples&&samples.push({x:px,y:py,k:'excess'});}}}
  return {gap:+gap.toFixed(2),excess:+excess.toFixed(2),ideal:+ideal.toFixed(1),gapPct:+(100*gap/Math.max(1,ideal)).toFixed(2),excessPct:+(100*excess/Math.max(1,ideal)).toFixed(2),bendDeg:+(bend(sk,st,j)/DEG).toFixed(1),samples};
}
// Kéo méo chi tiết hội họa: với mỗi tam giác của lưới, ma trận Jacobi từ toạ độ tranh → thế giới; giá trị kỳ dị σ1, σ2.
// Méo = max(|σ1−1|, |σ2−1|). Chỉ tính phần có tranh (tâm tam giác nằm trong hình). Phương pháp cứng luôn = 0.
export function distortion(groups,{thr=.1}={}){let area=0,bad=0,max=0,areaRatio=0;const L=[];
  for(const g of groups){if(!g.mesh)continue;const T=g.tri,st=g.strip;
    for(let k=0;k<T.length;k+=3){const a=T[k],b=T[k+1],c=T[k+2];const uc=(a.u+b.u+c.u)/3,vc=(a.v+b.v+c.v)/3;if(!inside(st,uc,vc))continue;
      const e1u=b.u-a.u,e1v=b.v-a.v,e2u=c.u-a.u,e2v=c.v-a.v,det=e1u*e2v-e2u*e1v;if(Math.abs(det)<1e-9)continue;
      const f1x=b.x-a.x,f1y=b.y-a.y,f2x=c.x-a.x,f2y=c.y-a.y;
      // J = F·E⁻¹
      const i11=e2v/det,i12=-e2u/det,i21=-e1v/det,i22=e1u/det;
      const j11=f1x*i11+f2x*i21,j12=f1x*i12+f2x*i22,j21=f1y*i11+f2y*i21,j22=f1y*i12+f2y*i22;
      const E=(j11+j22)/2,F=(j11-j22)/2,G=(j21+j12)/2,H=(j21-j12)/2,Q=Math.hypot(E,H),Rr=Math.hypot(F,G);
      const s1=Q+Rr,s2=Math.abs(Q-Rr),dJ=j11*j22-j12*j21,flip=dJ<0;
      const d=flip?1:Math.max(Math.abs(s1-1),Math.abs(s2-1));const A=Math.abs(det)/2;area+=A;areaRatio+=A*(dJ);if(d>thr)bad+=A;if(d>max)max=d;L.push([d,A]);}}
  L.sort((a,b)=>a[0]-b[0]);let acc=0,p95=0;for(const [d,A] of L){acc+=A;if(acc>=.95*area){p95=d;break;}}
  return {pctOver:area?+(100*bad/area).toFixed(2):0,max:+max.toFixed(3),p95:+p95.toFixed(3),areaChangePct:area?+(100*(areaRatio/area-1)).toFixed(2):0};
}
// Ánh sáng "nướng" vào tranh khi xương xoay: so mặt sáng nướng với mặt sáng đúng theo nguồn sáng thế giới.
// policy 'x'   : vẽ mọi lớp duỗi theo trục x với sáng trên-trái (quy tắc hiện hành của PRODUCTION_PACK §2).
// policy 'rest': vẽ mỗi lớp với hướng sáng đã quy về tư thế nghỉ của chính nó (tranh duỗi thẳng nhưng tô sáng như khi đứng).
// policy 'live': tranh không nướng hướng sáng; tô sáng lúc chạy theo pháp tuyến (cần WebGL) → luôn đúng.
export function bakedLightDir(policy,restA){ // hướng sáng trong hệ toạ độ tranh (u, v)
  if(policy==='x')return {x:LIGHT.x,y:LIGHT.y};
  const c=Math.cos(-restA),s=Math.sin(-restA);return {x:c*LIGHT.x-s*LIGHT.y,y:s*LIGHT.x+c*LIGHT.y};}
export const REST_ANGLES=(()=>{const k=skeleton(solveStatic(POSES.dung.p)).bones;return Object.fromEntries(Object.entries(k).map(([id,b])=>[id,b.a]));})();
export function lightError(sk,policy){ // cho mỗi xương: góc lệch (độ) giữa thành phần ngang của sáng nướng và sáng đúng; đảo = mặt sáng ngược
  const out={};for(const st of STRIPS)for(const id of st.bones){if(id.startsWith('stub')||id==='head')continue;const b=sk.bones[id];
    if(policy==='live'){out[id]={err:0,inv:false};continue;}
    const Lt=bakedLightDir(policy,REST_ANGLES[id]);const c=Math.cos(b.a),s=Math.sin(b.a);
    // pháp tuyến ngang của trụ trong thế giới cho phía v+: (−s, c). Độ sáng phía v+ theo nướng: Lt.y; theo đúng: (−s·Lx + c·Ly)
    const baked=Lt.y,truth=-s*LIGHT.x+c*LIGHT.y;out[id]={err:+(Math.abs(Math.asin(clamp(baked,-1,1))-Math.asin(clamp(truth,-1,1)))/DEG).toFixed(1),inv:Math.sign(baked)!==Math.sign(truth)&&Math.abs(truth)>.15};}
  return out;}

// Độ lệch hoa văn tại đường nối nhìn thấy được (độ): A và B1 lệch bằng cả góc gập; B2 có miếng vá nên mỗi đường nối lệch nửa góc; C liền mạch.
export function seamDeg(sk,method,st,j,{patch=true}={}){const b=Math.abs(bend(sk,st,j))/DEG;return method==='C'?0:method==='B'&&patch?b/2:b;}
