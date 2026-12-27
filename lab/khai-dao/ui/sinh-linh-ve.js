// Sói, Người Ngồi Câu và Cô Ảnh.
import {kep,muot,dau} from '../game/toan.js';
import {O} from './hat.js';
import {tuThe,veHac} from './hac.js';
const bongDat=(S,x,y,r,mo=.45)=>S.b.khung(S.T.hat,[...O.cham,64,64],S.cam.X(x),S.cam.Y(y)+4*S.cam.k,r/64*S.cam.k,{mau:[0,.02,.03],mo,dan:.22});
function khungSoi(o,t,vua){
  const p=vua?'v':'c',d=i=>p+'di'+((i|0)%8+8)%8,f=i=>p+'phi'+((i|0)%6+6)%6,v=Math.abs(o.vx);o.bx=(o.bx||0)+o.vx*dau(o.mat)*.016;
  switch(o.tt){
    case 'thu-vo':return {k:vua?'vthu0':'cvo0',dan:.96,rung:1};case 'vo':return {k:vua?(o.vy>120?'vvo0':'vphi2'):'cphi2',xoay:kep(-o.vy/2600,-.22,.22)};
    case 'thu-len':return {k:'vhu0',dan:.93,rung:1};case 'vuon':return {k:'vvo0',xoay:o.vy>0?.55:.1};
    case 'thu-can':return {k:p+'can0',rung:1};case 'can':return {k:vua?(o.tg<.12?'vcan1':'vcan2'):(o.bay?'cphi2':'ccan1')};
    case 'hu':return {k:o.tg<.3?'vhu0':'vhu1'};case 'gay':{if(!vua)return {k:'ccan2',xoay:.12*Math.sin(t*20)*Math.exp(-o.tg*4)};
      // bật ngửa đầu, chúi xuống, khuỵu hai chân trước, rồi mới gượng dậy
      const g=o.tg,het=o.gay-g;if(g<.13)return {k:'vgay',xoay:-.30*Math.sin(Math.PI*kep(g/.16)),dan:1.02};if(g<.30)return {k:'vphi4',xoay:.05+.17*muot(.13,.26,g),dan:.95,dy:-3};
      if(het>.16)return {k:'vthu0',xoay:.15+.035*Math.sin(g*13),dan:.90+.02*Math.sin(g*13),dy:-5,toi:.80,choang:1};return {k:'vphi4',xoay:.08,dan:.97,toi:.9};}
    case 'nhuong':return {k:'vthu0',dan:.92};case 'ngoi':return {k:'vthu0'};case 'lui':return {k:p+'phi4'};
    case 'ap':case 'chay':case 'toi':return v>200?{k:f(o.bx/52)}:{k:d(o.bx/22)};
    default:return v>24?{k:v>330?f(o.bx/52):d(o.bx/20)}:{k:vua?'vdung':'cdi0'};
  }
}
export function veSoi(S,w){
  const s=w.thach.soi,{b,T,cam,KHUNG}=S,n=cam.k;if(Math.abs(s.x-cam.x)>cam.W/n/2+500||cam.y>1500)return;
  const h=w.h,ds=[...s.dan.map(o=>[o,false]),[s,true]];
  for(const [o,vua] of ds){
    const f=khungSoi(o,S.t,vua),k=KHUNG.soi[f.k],xa=Math.abs(o.x-h.x),rinh=vua&&!s.quen&&['an','rinh'].includes(o.tt);
    // trong sương, càng xa càng chỉ còn đôi mắt
    const sg=rinh?muot(170,470,xa)*(S.vong==='soi'?.52:.80):vua&&s.quen&&!s.dau?.12:muot(300,700,xa)*.5,mo=rinh?1-muot(300,560,xa)*(S.vong==='soi'?.25:.62):o.tt==='chay'?1-muot(.9,1.7,o.tg):1;
    if(!o.bay)bongDat(S,o.x,o.y,vua?96:62,.42*mo);
    const x=cam.X(o.x)+(f.rung?Math.sin(S.t*60)*1.2*n:0),y=cam.Y(o.y)-(f.dy||0)*n;
    b.khung(T.soi,k,x,y,k[6]*n*(vua?1.26:1.08),{lat:o.mat>0,xoay:(f.xoay||0)*(o.mat>0?1:-1),mau:S.sac.anh.map(v=>v*1.08*(f.toi||1)),vien:.5,suong:sg,mo,chop:o.chop>0?.65:0,dan:f.dan||1});
    // choáng: bụi sáng quay quanh đầu, để biết đây là lúc tới gần
    if(f.choang)for(let i=0;i<5;i++){const a=S.t*5.2+i*1.257,cx=x+(o.mat>0?1:-1)*k[2]*k[6]*n*.44,cy=y-k[3]*k[6]*n*1.10;b.khung(T.hat,[...O.cham,64,64],cx+Math.cos(a)*30*n,cy+Math.sin(a)*8*n,(.11+.03*Math.sin(a))*n,{mau:[1,.93,.70],mo:.75+.25*Math.sin(a),cong:1});}
    if(rinh&&xa>200){const m=muot(200,420,xa)*(.75+.25*Math.sin(S.t*2.1)),ex=x+(o.mat>0?1:-1)*k[2]*k[6]*n*.50,ey=y-k[3]*k[6]*n*.68;for(const q of [-5,6])b.khung(T.hat,[...O.cham,64,64],ex+q*n,ey+(q>0?1:0)*n,.13*n,{mau:[1,.86,.42],mo:m,cong:1});b.khung(T.hat,[...O.cham,64,64],ex,ey,.5*n,{mau:[1,.7,.3],mo:.25*m,cong:1});}
  }
}
export function veCau(S,w){
  const s=w.thach['ong-cau'],{b,T,cam,KHUNG}=S,n=cam.k,t=S.t;if(Math.abs(s.x-cam.x)>cam.W/n/2+400||Math.abs(s.y-cam.y)>900)return;
  const ngoi=['ngoi','phan'].includes(s.tt),k=KHUNG.cau[ngoi?'ngoi':'dung'],m=ngoi?-1:s.mat,x=cam.X(s.x),mau=S.sac.anh.map(v=>v*1.06),vai=ngoi?74:80;
  const len=s.tt==='len'?muot(0,1.4,s.tg):1,y=cam.Y(s.y);
  bongDat(S,s.x,s.y,60);
  const lech=s.tt==='ra'?14:s.tt==='gio-cao'?-8:0,xo=s.tt==='gay'?-.14:s.tt==='ra'?.10:s.tt==='cuoi'?.03*Math.sin(t*9):0;
  b.khung(T.cau,k,x+lech*m*n,y+(1-len)*26*n,k[6]*n,{lat:m<0,mau,vien:.9,xoay:xo*m,nga:S.gioX*.012*n,chop:s.chop>0?.6:0});
  const c=KHUNG.cau.non,hx=x+(ngoi?6:3)*m*n+(lech+xo*90)*m*n,hy=y-(ngoi?96:95)*n+(1-len)*20*n;b.khung(T.cau,c,hx,hy,c[6]*n*.92,{xoay:(-.06+.02*Math.sin(t*1.1))*m+xo*m,mau,vien:.7});
  // cần câu và sợi cước: thứ duy nhất ông dùng
  const g=s.tt==='phan'?-.35-1.5*muot(.18,.40,s.tg)*(1-muot(.5,.85,s.tg)):s.tt==='gio-cao'?-1.75:s.tt==='gio-ngang'?-2.5:s.tt==='ra'?(s.nang?.35:-.05):s.tt==='gay'?.9:ngoi?-.42+.03*Math.sin(t*.8):-1.05;
  const ax=x+(ngoi?26:14)*m*n,ay=y-(ngoi?52:58)*n,l=(ngoi?170:150)*n,N=9;let px=ax-Math.cos(g)*24*m*n,py=ay-Math.sin(g)*24*n;const cong=s.tt==='ra'?-.05:.022;
  for(let i=0;i<N;i++){const a=g+cong*i,qx=px+Math.cos(a)*l/N*m,qy=py+Math.sin(a)*l/N,w0=(2.5-i*.2)*n,w1=(2.5-(i+1)*.2)*n,nx=-Math.sin(a)*m,ny=Math.cos(a);const c0=[.42*mau[0],.31*mau[1],.17*mau[2],1];b.tu(T.hat,60,60,68,68,px-nx*w0,py-ny*w0,qx-nx*w1,qy-ny*w1,qx+nx*w1,qy+ny*w1,px+nx*w0,py+ny*w0,c0,c0);px=qx;py=qy;}
  const dai=s.tt==='ra'||s.tt==='phan'&&s.tg>.36&&s.tg<.6?0:ngoi?300:70;const nem=s.tt==='phan'&&s.tg>.30&&s.tg<.70?muot(.30,.42,s.tg):s.tt==='ra'?1-muot(.1,.3,s.tg):0;
  const day=(x0,y0,x1,y1,mo)=>{const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*.7*n,ny=Math.cos(a)*.7*n,c0=[.95,.98,1,mo];b.tu(T.hat,60,60,68,68,x0-nx,y0-ny,x1-nx,y1-ny,x1+nx,y1+ny,x0+nx,y0+ny,c0,c0);};
  if(nem>0){const p=s.tt==='ra'?m:dau(w.h.x-s.x||1);for(let i=0;i<8;i++){const u=i/8,v=(i+1)/8,R=(s.tt==='ra'?285:250)*nem*n,f=u=>[px+(x+p*R-px)*u,py+(y-46*n-py)*u-Math.sin(u*Math.PI)*34*n];const [a,d]=f(u),[e,q]=f(v);day(a,d,e,q,.95);}b.khung(T.hat,[...O.vet,128,32],x+p*150*n*nem,y-48*n,1.1*nem*n,{mau:[1,1,1],mo:.5*nem,cong:1,dan:.4});}
  else if(dai){let a=px,d=py;for(let i=0;i<10;i++){const v=(i+1)/10,e=px+(Math.sin(t*.9+v*2)*6+S.gioX*.12*v*v*1.6)*n,q=py+dai*v*n;day(a,d,e,q,.55*(1-v*.6));a=e;d=q;}}
}
export function veAnh(S,w,phan){
  const s=w.thach['co-anh'],{b,T,cam}=S,n=cam.k;if(Math.abs(s.x-cam.x)>cam.W/n/2+700||cam.y>1400)return;
  // Dưới nước, bóng ra đòn trước rồi nán lại ở thế đòn cho mắt kịp đọc; bóng bổ từ trên cao vẫn nằm trong khung
  const bao=phan&&s.dau&&s.ke.some(q=>q.bong),giu={mo:.17,quet:.25}[s.anh.tt];let o=phan?s.anh:s;
  if(bao){const san=cam.H/2/n-cam.y;o={...o,tg:giu&&o.tg>giu?giu+(o.tg-giu)*.08:o.tg,y:Math.min(o.y,Math.max(20,san*.84-330))};}
  const dem=S.dem||0,p=tuThe(o,S.t,s),k=.74*n,mau=S.sac.anh.map((v,i)=>v*[1.10,1.12,1.14][i]*(phan?1+.55*dem:1));
  let mo=1,sg=0;if(!phan){mo=1-s.mo*.93;}else if(s.dau)sg=0;
  if(!phan)bongDat(S,s.x,0,60,.25*mo);
  if(bao){ // viền sáng lạnh quanh bóng: đây mới là chỗ phải nhìn
    const q=muot(0,.07,s.anh.tg),r=(3.2+1.4*Math.sin(S.t*16))*n*1.6;b.khung(T.hat,[...O.cham,64,64],cam.X(o.x),cam.Y(o.y+130),4.6*n,{mau:[.32,.60,.80],mo:.34*q,cong:1});
    for(let i=0;i<6;i++){const a=i*Math.PI/3;veHac(b,T.hac,p,{x:cam.X(o.x)+Math.cos(a)*r,y:cam.Y(o.y)+Math.sin(a)*r,scale:k,side:o.mat,time:S.t,tint:[.6,1.5,2.2],alpha:.80*q,vien:0,chop:.62,suong:0});}
  }
  veHac(b,T.hac,p,{x:cam.X(o.x),y:cam.Y(o.y+(['bo','luot'].includes(o.tt)?0:0)),scale:k,side:o.mat,time:S.t,tint:mau,alpha:mo,vien:0,chop:!phan&&s.chop>0?.55:0,suong:sg});
}
