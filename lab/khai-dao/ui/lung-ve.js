// Trên lưng rồng và cú rơi: hai cảnh riêng, cùng bộ dựng hình.
import {song,chui,lan,VUC,KIEM,DAI} from '../game/thu-thach/lung-rong.js';
import {kep,muot,toi} from '../game/toan.js';
import {veNguoi,veVat} from './nguoi-ve.js';
import {veKiemCam,veDau,NOI_CO,TAM_MAT,chop} from './rong-ve.js';
import {O} from './hat.js';
// Thân rồng vẽ thành từng khúc ẩn dần vào mây hai đầu, như lối tranh cổ: thấy khúc này thì khuất khúc kia.
// Mỗi khúc là [x đầu, x cuối]; ngoài mép khúc thân chúi xuống và nhạt đi.
const D=26,LAN=230,KHUC=[-1700,...VUC.flat(),DAI+460].reduce((o,x,i,a)=>(i%2?o:[...o,[x,a[i+1]]]),[]);
export function veLung(S,w,{nen,suongDai}){
  const {b,T,R,cam}=S,s=w.thach['lung-rong'],n=cam.k,W=cam.W,H=cam.H,t=S.t,cy=cam.y,cx=cam.x;
  cam.x=1000+cx*.35;cam.y=3500+cy*.25;nen(W,H);cam.x=cx;cam.y=cy;
  suongDai(.25,-900,240,.9,S.sac.suong,1,.5);
  const sac=S.sac.anh.map(v=>v*1.04);b.khi(S.sac.vien,S.sac.suong);b.batDau(W,H);
  const x0=cx-W/2/n-330,x1=cx+W/2/n+330,r=230; // dải thân nghiêng theo sống lưng nên phải vẽ quá mép màn cả bề dày thân
  b.xa();suongDai(.5,-420,220,.85,S.sac.suong,1,.7);b.batDau(W,H);
  // sống lưng không có chỗ lặn, để hai mép khúc nối tiếp mượt với phần người đứng được
  const song0=x=>120*Math.sin(x*.0021-s.t*.55)+34*Math.sin(x*.0055+s.t*.8)+muot(DAI-600,DAI,x)*90;
  const co=x=>song0(x)-(x>DAI?(x-DAI)**2*.00025:0); // cổ rồng nối tiếp sống lưng, không gãy góc
  const thon=x=>(1-.68*muot(DAI-320,DAI+430,x))*(1-.80*muot(150,-1700,x)),KH=[];
  for(const [i,k] of KHUC.entries()){
    const cuoi=i===KHUC.length-1,A=k[0]-(i?LAN:0),B=k[1]+(cuoi?0:LAN);if(B<x0||A>x1)continue;const Q=[],Y=x=>co(x)-chui(x<k[0]?k[0]-x:x>k[1]?x-k[1]:0);
    for(let x=Math.max(A,Math.floor(x0/D)*D);x<=Math.min(B,x1+D);x+=D){const dy=(Y(x+46)-Y(x-46))/92*(1-.55*muot(0,LAN*.8,x<k[0]?k[0]-x:x>k[1]?x-k[1]:0)),l=Math.hypot(1,dy),d=x<k[0]?k[0]-x:x>k[1]?x-k[1]:0;Q.push({x,y:Y(x),L:x,nx:-dy/l,ny:1/l,mo:(!i&&x<k[0]?1:1-muot(45,LAN-10,d))*(cuoi?1-muot(DAI+390,DAI+450,x):1),d});}
    // chỗ thân chúi xuống, mép bụng không được quay ngược lại: giữ nó luôn đi theo chiều dọc thân
    for(const q of Q){const day=r*1.9*thon(q.x)*(1-.30*muot(0,LAN,q.d))-8;q.bx=q.x-q.nx*day;q.by=q.y-q.ny*day;}
    for(let i=1;i<Q.length;i++)if(Q[i].x>k[1])Q[i].bx=Math.max(Q[i].bx,Q[i-1].bx+D*.8);
    for(let i=Q.length-2;i>=0;i--)if(Q[i].x<k[0])Q[i].bx=Math.min(Q[i].bx,Q[i+1].bx-D*.8);
    KH.push(Q);
  }
  const cot=f=>{for(const Q of KH)for(let i=0;i<Q.length-1;i++)f(Q[i],Q[i+1]);},qua=(q,cao,lui)=>[cam.X(q.x+q.nx*cao-q.ny*lui),cam.Y(q.y+q.ny*cao+q.nx*lui)];
  // bờm rạp xuống quanh chỗ người đứng: thấy bàn chân đặt trên vảy
  const rap=S.rap=toi(S.rap||0,w.h.dat?1:0,(S.dt||0)*7),bom=(tyLe,lech,cao,sau,lui,m,het=()=>1)=>cot((a,c)=>{const h=q=>cao(q.x)*(1-.72*rap*Math.exp(-(((q.x-w.h.x)/74)**2))),A=qua(a,h(a),lui),C=qua(c,h(c),lui),E=qua(c,-sau,0),F=qua(a,-sau,0);b.tu(R.bom,a.L*tyLe+lech,116,c.L*tyLe+lech,318,A[0],A[1],C[0],C[1],E[0],E[1],F[0],F[1],[...m,a.mo*het(a.x)],[...m,c.mo*het(c.x)]);});
  bom(1.6,0,x=>118+16*Math.sin(t*4-x*.02),16,52+Math.abs(S.gioX)*.10,[sac[0]*.86,sac[1]*.9,sac[2]*.94]);
  cot((a,c)=>{const k=q=>(.86+.14*Math.sin(q.x*.006-t)),A=qua(a,8,0),C=qua(c,8,0),E=[cam.X(c.bx),cam.Y(c.by)],F=[cam.X(a.bx),cam.Y(a.by)];b.tu(R.than,a.L*1.15,3,c.L*1.15,509,A[0],A[1],C[0],C[1],E[0],E[1],F[0],F[1],[...sac.map(v=>v*k(a)),a.mo],[...sac.map(v=>v*k(c)),c.mo]);});
  // sét chạy trong bờm
  for(const c of s.set){if(lan(c.x))continue;const y=song(c.x,s.t);for(let i=0;i<7;i++){const a=(S.hat.r()-.5)*70,h=S.hat.r()*60;b.khung(T.hat,[...O.lua,32,32],cam.X(c.x+a),cam.Y(y+h),(.7+S.hat.r()*1.3)*n,{mau:[.72,.92,1],mo:.95,cong:1});}b.khung(T.hat,[...O.cham,64,64],cam.X(c.x),cam.Y(y+20),1.7*n,{mau:[.45,.75,1],mo:.55,cong:1});}
  // đầu rồng ở cuối sống lưng
  if(cx>KIEM-1800){const x=cam.X(DAI+330),y=cam.Y(co(DAI+330)+58);veDau(b,R,x,y,.78*n,.05*Math.sin(t*.7)-.02*s.nac,false,sac.map(v=>v*.84),.0,1,t,{khep:chop(t)});}
  if(s.gd!=='mat'){const x=cam.X(KIEM),y=cam.Y(song(KIEM,s.t));if(s.gd==='rut')b.khung(T.hat,[...O.cham,64,64],x,y-60*n,(1.2+s.keo*1.4)*n,{mau:[1,.88,.62],mo:.10+.20*s.keo,cong:1});veKiemCam(b,R,cam,x,y,-Math.PI/2-.16+.02*Math.sin(t*30)*(s.keo>0?1:0),1.05,sac,0,1,1+.10*(s.nac+s.keo));}
  veVat(S,w,false);veNguoi(S,w,false);veVat(S,w,true);
  // mây ôm hai đầu khúc: che chỗ thân tan, thấp hơn mép để mép bám vẫn rõ
  {const m=S.sac.suong.map(v=>v*1.04);for(const [a,c] of VUC)for(const [e,p] of [[a,1],[c,-1]])if(e>x0-500&&e<x1+500){const y=song0(e);for(let i=0;i<9;i++){const q=i/8,g=t*.22+i*1.7;b.khung(T.hat,[...O.khoi,128,128],cam.X(e+p*(70+230*q)+26*Math.sin(g)),cam.Y(y-150-210*q-70*(i%3)+14*Math.cos(g*1.3)),(1.5+.45*(i%4))*n,{mau:m,mo:.62,xoay:g*.12});}}}
  bom(2.1,500,x=>34+8*Math.sin(t*5-x*.03),24,30+Math.abs(S.gioX)*.05,sac,x=>1-muot(DAI+20,DAI+190,x)); // tới vây má thì thôi, không phủ lên đầu
  if(S.hat.r()<.9)S.hat.them({loai:'vet',x:cx+(S.hat.r()*2-1)*W/n*.6+300,y:cy+(S.hat.r()*2-1)*H/n*.5,co:160+S.hat.r()*300,song:.5,vx:-1300-Math.abs(S.gioX)*1.6,mau:[1,.97,.9],mo:.12+Math.min(.35,Math.abs(S.gioX)/1600),dan:.4});
  S.hat.ve(b,T.hat,cam,1);S.hat.ve(b,T.hat,cam,2);b.xa();
  suongDai(1.0,-560,170,.98,S.sac.suong.map(v=>v*1.05),1,1.2);
  // rồng nhìn: chuyển sang cận cảnh con mắt
  if(w.canhPhim?.ten==='mat-rong'){const q=w.canhPhim.t,mo=muot(1.0,1.8,q);b.batDau(W,H);b.khung(T.hat,[60,60,8,8,4,4],W/2,H/2,W/4,{mau:[.03,.06,.09],mo:mo});const z=1.45+.05*q,sc=z*H/720,nx=W*.5-(TAM_MAT[0]-NOI_CO[0])*sc,ny=H*.5-(TAM_MAT[1]-NOI_CO[1])*sc;veDau(b,R,nx,ny,sc,.015*Math.sin(q*.8),false,sac.map(v=>v*.86),0,mo,t,{he:Math.min(muot(1.9,2.25,q)+muot(2.5,3.0,q),2-2*chop(q-6.7,99,.46))},1,1);b.tu(T.hat,60,60,68,68,0,0,0,H*.34,W,H*.34,W,0,[.03,.06,.09,.78*mo],[.03,.06,.09,0]);b.xa();}
}
export function veRoi(S,w,{nen,suongDai}){
  const {b,T,R,cam}=S,s=w.thach['lung-rong'],h=w.h,n=cam.k,W=cam.W,H=cam.H,t=S.t,y=cam.y;
  S.roiDai=true;cam.y=4600-s.t*240;const x=cam.x;cam.x=1000+x*.3;S.sac.anh=S.sac.anh;nen(W,H);cam.x=x;cam.y=y;const p=s.t*760;
  for(const [q,d,m] of [[.5,300,.42],[.8,240,.46]])suongDai(q,(y+((p*q*1.3)%1500)-750)/q*q,d,m,S.sac.suong.map(v=>v*.9),0,0);
  b.khi(S.sac.vien,S.sac.suong);b.batDau(W,H);
  for(let i=0;i<3;i++)S.hat.them({loai:'vet',x:x+(S.hat.r()*2-1)*W/n*.55,y:y-H/n*.6,co:150+S.hat.r()*260,song:.55,vy:1500,xoay:Math.PI/2,mau:[1,.98,.94],mo:.16+.2*S.hat.r(),dan:.35});
  S.hat.ve(b,T.hat,cam,2);
  if(s.kiem){const kx=cam.X(s.kiem.x),ky=cam.Y(h.y+s.kiem.y),q=Math.min(1,s.kiem.bat/.62);b.khung(T.hat,[...O.cham,64,64],kx,ky,(1.1+q*1.1)*n,{mau:[1,.80,.46],mo:.08+.20*q,cong:1});veKiemCam(b,R,cam,kx+Math.sin(.45*Math.sin(t*2.1))*54*n,ky-54*n,Math.PI/2+.45*Math.sin(t*2.1),1.25,S.sac.anh.map(v=>v*1.1),0,1);}
  veNguoi(S,w,false);S.roiDai=false;S.hat.ve(b,T.hat,cam,1);b.xa();suongDai(1.1,(y+((p*1.6)%1700)-850),170,.34,S.sac.suong.map(v=>v*.92),0,0);
}
