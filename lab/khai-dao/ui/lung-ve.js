// Trên lưng rồng và cú rơi: hai cảnh riêng, cùng bộ dựng hình.
import {song,VUC,KIEM,DAI} from '../game/thu-thach/lung-rong.js';
import {kep,muot} from '../game/toan.js';
import {veNguoi,veVat} from './nguoi-ve.js';
import {veKiemCam,veDau} from './rong-ve.js';
import {O} from './hat.js';
// Mốc x cách đều 26 đơn vị dọc theo thân (chỉ tính những chỗ thân lặn, để kết cấu không trôi theo nhịp lượn)
const D=26,CUNG=(()=>{const lan=x=>{let y=0;for(const [a,b] of VUC){const m=(a+b)/2,r=(b-a)/2;y-=900*(1-muot(r*.55,r,Math.abs(x-m)));}return y;},o=[];let x=0,L=0;while(x<DAI+440){o.push([x,L]);const gap=VUC.some(v=>v.some(e=>Math.abs(e-x)<46)),d=gap?7:D;x+=d/Math.hypot(1,(lan(x+1)-lan(x-1))/2);L+=d;}return o;})();
const gapMep=x=>{let k=1;for(const [a,b] of VUC){const d=x<=(a+b)/2?a-x:x-b;k=Math.min(k,muot(-20,230,d));}return k;}; // 0 ở chỗ thân gập xuống mây, 1 ở giữa khúc
export function veLung(S,w,{nen,suongDai}){
  const {b,T,R,cam}=S,s=w.thach['lung-rong'],n=cam.k,W=cam.W,H=cam.H,t=S.t,cy=cam.y,cx=cam.x;
  cam.x=1000+cx*.35;cam.y=3500+cy*.25;nen(W,H);cam.x=cx;cam.y=cy;
  suongDai(.25,-900,240,.9,S.sac.suong,1,.5);
  const sac=S.sac.anh.map(v=>v*1.04);b.khi(S.sac.vien,S.sac.suong);b.batDau(W,H);
  const x0=cx-W/2/n-60,x1=cx+W/2/n+60,r=230;
  b.xa();suongDai(.5,-420,220,.85,S.sac.suong,1,.7);b.batDau(W,H);
  // sống lưng lấy mẫu theo độ dài cung: chỗ thân lặn xuống mây thì vảy và bờm uốn theo, không bị kéo dãn
  const Yl=x=>song(Math.min(x,DAI),s.t)-(x>DAI?(x-DAI)*.12:0),cuoi=x=>1-muot(DAI+130,DAI+400,x),thon=x=>1-.42*muot(DAI-300,DAI+380,x),Q=[];
  {const het=Math.min(x1,DAI+420);let i=0;while(i<CUNG.length-1&&CUNG[i+1][0]<x0)i++;for(;i<CUNG.length&&Q.length<700;i++){const [x,L]=CUNG[i];if(x>het)break;const y=Yl(x),dy=(Yl(x+3)-Yl(x-3))/6,l=Math.hypot(1,dy);Q.push({x,y,L,nx:-dy/l,ny:1/l,doc:Math.min(1,Math.abs(dy)/2.6)});}}
  const cot=f=>{for(let i=0;i<Q.length-1;i++){const a=Q[i],c=Q[i+1];if(Math.max(a.y,c.y)<cy-H/2/n-160&&Math.min(a.y,c.y)<cy-H/2/n-560)continue;f(a,c);}},qua=(q,cao,lui)=>[cam.X(q.x+q.nx*cao-q.ny*lui),cam.Y(q.y+q.ny*cao+q.nx*lui)];
  const bom=(tyLe,lech,cao,sau,lui,m)=>cot((a,c)=>{const h=q=>cao(q.x),A=qua(a,h(a),lui),C=qua(c,h(c),lui),E=qua(c,-sau,0),F=qua(a,-sau,0);b.tu(R.bom,a.L*tyLe+lech,116,c.L*tyLe+lech,318,A[0],A[1],C[0],C[1],E[0],E[1],F[0],F[1],[...m,cuoi(a.x)],[...m,cuoi(c.x)]);});
  bom(1.6,0,x=>118+16*Math.sin(t*4-x*.02),16,52+Math.abs(S.gioX)*.10,[sac[0]*.86,sac[1]*.9,sac[2]*.94]);
  // khúc dốc vẽ trước, khúc nằm vẽ sau: thân gập khuất ra phía sau thay vì đè lên mình
  const than=[];cot((a,c)=>than.push([a,c]));const gay=([a,c])=>Math.abs(a.nx*c.ny-a.ny*c.nx)>.035;than.sort((p,q)=>(gay(q)?2:q[0].doc)-(gay(p)?2:p[0].doc));
  for(const [a,c] of than){const g=gay([a,c])?.34:1,day=q=>r*1.9*thon(q.x)*(1-.5*q.doc),k=q=>(.86+.14*Math.sin(q.x*.006-t))*(.58+.42*gapMep(q.x))*g,v1=3+506*(1-.42*Math.max(a.doc,c.doc)),A=qua(a,8,0),C=qua(c,8,0),E=qua(c,8-day(c),0),F=qua(a,8-day(a),0);b.tu(R.than,a.L*1.15,3,c.L*1.15,v1,A[0],A[1],C[0],C[1],E[0],E[1],F[0],F[1],[...sac.map(v=>v*k(a)),cuoi(a.x)],[...sac.map(v=>v*k(c)),cuoi(c.x)]);}
  // sét chạy trong bờm
  for(const c of s.set){const y=song(c.x,s.t);for(let i=0;i<7;i++){const a=(S.hat.r()-.5)*70,h=S.hat.r()*60;b.khung(T.hat,[...O.lua,32,32],cam.X(c.x+a),cam.Y(y+h),(.7+S.hat.r()*1.3)*n,{mau:[.72,.92,1],mo:.95,cong:1});}b.khung(T.hat,[...O.cham,64,64],cam.X(c.x),cam.Y(y+20),1.7*n,{mau:[.45,.75,1],mo:.55,cong:1});}
  // đầu rồng ở cuối sống lưng
  if(cx>KIEM-1800){const x=cam.X(DAI+330),y=cam.Y(song(DAI,s.t)+40);veDau(b,R,x,y,.78*n,.05*Math.sin(t*.7)-.02*s.nac,false,sac,.0,1,t,0);}
  if(s.gd!=='mat'){const x=cam.X(KIEM),y=cam.Y(song(KIEM,s.t));veKiemCam(b,R,cam,x,y,-Math.PI/2-.16+.02*Math.sin(t*30)*(s.keo>0?1:0),1.05,sac,0,1,1+.10*(s.nac+s.keo));if(s.gd==='rut')b.khung(T.hat,[...O.cham,64,64],x,y-60*n,(1.3+s.keo*2)*n,{mau:[1,.92,.7],mo:.22+.4*s.keo,cong:1});}
  veVat(S,w,false);veNguoi(S,w,false);veVat(S,w,true);
  bom(2.1,500,x=>34+8*Math.sin(t*5-x*.03),24,30+Math.abs(S.gioX)*.05,sac);
  if(S.hat.r()<.9)S.hat.them({loai:'vet',x:cx+(S.hat.r()*2-1)*W/n*.6+300,y:cy+(S.hat.r()*2-1)*H/n*.5,co:160+S.hat.r()*300,song:.5,vx:-1300-Math.abs(S.gioX)*1.6,mau:[1,.97,.9],mo:.12+Math.min(.35,Math.abs(S.gioX)/1600),dan:.4});
  S.hat.ve(b,T.hat,cam,1);S.hat.ve(b,T.hat,cam,2);b.xa();
  suongDai(1.0,-560,170,.98,S.sac.suong.map(v=>v*1.05),1,1.2);
  // rồng nhìn: chuyển sang cận cảnh con mắt
  if(w.canhPhim?.ten==='mat-rong'){const q=w.canhPhim.t,mo=muot(1.0,1.8,q);b.batDau(W,H);b.khung(T.hat,[60,60,8,8,4,4],W/2,H/2,W/4,{mau:[.03,.06,.09],mo:mo});const z=1.45+.05*q,sc=z*H/720,nx=W*.5-(1000-560)*sc,ny=H*.5-(576-640)*sc;veDau(b,R,nx,ny,sc,.015*Math.sin(q*.8),false,sac.map(v=>v*1.02),0,mo,t,muot(3.0,4.6,q));b.xa();}
}
export function veRoi(S,w,{nen,suongDai}){
  const {b,T,R,cam}=S,s=w.thach['lung-rong'],h=w.h,n=cam.k,W=cam.W,H=cam.H,t=S.t,y=cam.y;
  cam.y=4600-s.t*240;const x=cam.x;cam.x=1000+x*.3;S.sac.anh=S.sac.anh;nen(W,H);cam.x=x;cam.y=y;const p=s.t*760;
  for(const [q,d,m] of [[.5,300,.42],[.8,240,.46]])suongDai(q,(y+((p*q*1.3)%1500)-750)/q*q,d,m,S.sac.suong.map(v=>v*.9),0,0);
  b.khi(S.sac.vien,S.sac.suong);b.batDau(W,H);
  for(let i=0;i<3;i++)S.hat.them({loai:'vet',x:x+(S.hat.r()*2-1)*W/n*.55,y:y-H/n*.6,co:150+S.hat.r()*260,song:.55,vy:1500,xoay:Math.PI/2,mau:[1,.98,.94],mo:.16+.2*S.hat.r(),dan:.35});
  S.hat.ve(b,T.hat,cam,2);
  if(s.kiem){const kx=cam.X(s.kiem.x),ky=cam.Y(h.y+s.kiem.y),q=Math.min(1,s.kiem.bat/.62);b.khung(T.hat,[...O.cham,64,64],kx,ky,(1.2+q*1.8)*n,{mau:[1,.94,.74],mo:.10+.4*q,cong:1});veKiemCam(b,R,cam,kx+Math.sin(.45*Math.sin(t*2.1))*54*n,ky-54*n,Math.PI/2+.45*Math.sin(t*2.1),1.25,S.sac.anh.map(v=>v*1.1),0,1);}
  veNguoi(S,w,false);S.hat.ve(b,T.hat,cam,1);b.xa();suongDai(1.1,(y+((p*1.6)%1700)-850),170,.34,S.sac.suong.map(v=>v*.92),0,0);
}
