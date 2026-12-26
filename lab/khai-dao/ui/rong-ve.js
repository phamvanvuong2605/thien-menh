// Vẽ con rồng: một đường đi trong không gian, thân uốn theo đường ấy, đầu luôn ở trước.
import {kep,muot,tron} from '../game/toan.js';
export const DAU=[0,0,1803,1086],NOI_CO=[560,640],MAT=[850,486,300,180];
// Đường đi: [x, y, cỡ, sương, lớp] — toạ độ tương đối so với nơi người chơi đứng
// phần tử cuối là giây đầu rồng tới điểm ấy, tính từ lúc cơn gió đổ xuống
export const DUONG={
  mom:[[-4800,760,.18,.88,-4.5],[-3000,560,.24,.80,-3],[-1500,430,.32,.68,-1.5],[-760,130,.48,.44,0],[60,-150,.74,.20,1.6],[800,40,.95,.02,3.0],[780,520,1.06,.0,4.4],[20,690,1.10,.0,6.0],[-950,500,1.05,.05,8.0],[-2200,900,.9,.3,10.4],[-3800,1700,.7,.7,13.5]],
  bong:[[-4200,460,.5,.90,-5],[-2500,230,.6,.72,-2],[-1000,190,.72,.62,1],[500,250,.76,.60,4],[2000,170,.72,.66,7],[3700,460,.6,.80,10],[5600,1200,.5,.95,14]],
  dinh:[[4200,-300,.34,.80,-6],[2900,-60,.46,.55,-3.6],[1900,40,.66,.25,-1],[1050,-90,.92,.0,1.4],[300,-430,1.05,.0,3.4],[-900,-260,1.08,.0,5.2],[-1500,420,1.05,.0,7],[-500,900,.95,.05,9],[1200,1000,.8,.25,11.2],[3200,1500,.6,.6,14]]
};
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
export function duong(P){ // mẫu đều theo độ dài
  const m=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<24;j++){const t=j/24,q=k=>P[Math.max(0,Math.min(P.length-1,i+k))];m.push([0,1,2,3].map(c=>cr(q(-1)[c],q(0)[c],q(1)[c],q(2)[c],t)));}
  m.push(P[P.length-1].slice(0,4));const l=[0];for(let i=1;i<m.length;i++)l.push(l[i-1]+Math.hypot(m[i][0]-m[i-1][0],m[i][1]-m[i-1][1])/Math.max(.25,(m[i][2]+m[i-1][2])/2));
  const L=l[l.length-1],moc=P.map((p,i)=>[p[4],l[Math.min(l.length-1,i*24)]]);
  const doc=moc.map((m,i)=>{const a=moc[Math.max(0,i-1)],b=moc[Math.min(moc.length-1,i+1)];return (b[1]-a[1])/(b[0]-a[0]);});
  return {L,luc(t){let i=0;while(i<moc.length-2&&t>moc[i+1][0])i++;const [t0,a]=moc[i],[t1,b]=moc[i+1],h=t1-t0;if(t<=t0)return a+doc[i]*(t-t0);if(t>=t1)return b+doc[i+1]*(t-t1);const u=(t-t0)/h,u2=u*u,u3=u2*u;return a*(2*u3-3*u2+1)+doc[i]*h*(u3-2*u2+u)+b*(3*u2-2*u3)+doc[i+1]*h*(u3-u2);},tai(s){if(s<=0||s>=L){const a=s<=0?0:m.length-2,p=m[a],q=m[a+1],k=(s<=0?s:s-L)/Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1])),o=s<=0?p:q;return [o[0]+(q[0]-p[0])*k*o[2],o[1]+(q[1]-p[1])*k*o[2],o[2],o[3]];}
    let a=0,b=l.length-1;while(b-a>1){const c=a+b>>1;if(l[c]<=s)a=c;else b=c;}const k=(s-l[a])/(l[b]-l[a]||1);return [0,1,2,3].map(c=>tron(m[a][c],m[b][c],k));}};
}
const daThan=u=>(.60+.40*muot(0,.13,u))*(1-.90*muot(.42,1,u)); // độ dày: cổ thon, ngực đầy, đuôi nhọn
export function veRong(b,T,cam,{duong:d,s,goc,dai=6200,t,anh=[1,1,1],vien=1,suong=0,mo=1,nhin=0,lop=null,kiem=true,song=1}){
  // s: vị trí đầu trên đường; goc: gốc toạ độ thế giới; lop(cỡ) lọc phần gần/xa
  const N=92,ds=dai/N,P=[];
  for(let i=0;i<=N;i++){const u=i/N,q=d.tai(s-i*ds),w=Math.sin(i*.30-t*2.0)*58*song*Math.min(1,i/7)*(1-.3*u);P.push([goc.x+q[0],goc.y+q[1],q[2],q[3],w]);}
  const X=p=>cam.W/2+(p[0]-cam.x)*cam.k,Y=p=>cam.H/2-(p[1]-cam.y)*cam.k,D=[];
  for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],c=P[Math.min(N,i+1)],dx=a[0]-c[0],dy=a[1]-c[1],l=Math.hypot(dx,dy)||1,p=P[i],nx=-dy/l,ny=dx/l;p[0]+=nx*p[4]*p[2];p[1]+=ny*p[4]*p[2];}
  for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],c=P[Math.min(N,i+1)],dx=a[0]-c[0],dy=a[1]-c[1],l=Math.hypot(dx,dy)||1;D.push([dx/l,dy/l]);}
  // lưng luôn ở phía trên theo hướng bay; khi bay ngược chiều thì lật lại
  const R=140;
  for(let i=N-1;i>=0;i--){
    const p=P[i],q=P[i+1];if(lop&&!lop((p[2]+q[2])/2))continue;const fg=kep(Math.max(p[3],suong)),r0=R*daThan(i/N)*p[2],r1=R*daThan((i+1)/N)*q[2],u0=i*ds*1.35,u1=(i+1)*ds*1.35;
    const f0=lat(D,i),f1=lat(D,i+1),n0=[-D[i][1]*f0,D[i][0]*f0],n1=[-D[i+1][1]*f1,D[i+1][0]*f1];
    const x0=X(p),y0=Y(p),x1=X(q),y1=Y(q),k=cam.k;if(Math.max(x0,x1)<-900||Math.min(x0,x1)>cam.W+900||Math.max(y0,y1)<-900||Math.min(y0,y1)>cam.H+900)continue;
    const sang=[anh[0]*(1-.0*i/N),anh[1],anh[2],mo];
    // bờm sống lưng
    const h=(1.05+.12*Math.sin(t*3-i*.5))*daThan(i/N)**.5*150,h0=h*p[2],h1=h*q[2],nghi=70*p[2];
    if(f0===f1)b.tu(T.bom,u0,116,u1,318,x0+(n0[0]*(r0*.84+h0)-D[i][0]*nghi)*k,y0-(n0[1]*(r0*.84+h0)-D[i][1]*nghi)*k,x1+(n1[0]*(r1*.84+h1)-D[i+1][0]*nghi)*k,y1-(n1[1]*(r1*.84+h1)-D[i+1][1]*nghi)*k,x1+n1[0]*r1*.80*k,y1-n1[1]*r1*.80*k,x0+n0[0]*r0*.80*k,y0-n0[1]*r0*.80*k,sang,sang,0,0,0,fg);
  }
  for(let i=N-1;i>=0;i--){
    const p=P[i],q=P[i+1];if(lop&&!lop((p[2]+q[2])/2))continue;const fg=kep(Math.max(p[3],suong)),r0=R*daThan(i/N)*p[2],r1=R*daThan((i+1)/N)*q[2],u0=i*ds*1.35,u1=(i+1)*ds*1.35;
    const f0=lat(D,i),f1=lat(D,i+1),n0=[-D[i][1]*f0,D[i][0]*f0],n1=[-D[i+1][1]*f1,D[i+1][0]*f1],x0=X(p),y0=Y(p),x1=X(q),y1=Y(q),k=cam.k;
    if(Math.max(x0,x1)<-900||Math.min(x0,x1)>cam.W+900||Math.max(y0,y1)<-900||Math.min(y0,y1)>cam.H+900)continue;
    const toi=.80+.20*Math.sin(i*.30-t*2.0+1.2),mm=j=>mo*Math.min(1,j/3),m=[anh[0]*toi,anh[1]*toi,anh[2]*toi,mm(i)],m1=[m[0],m[1],m[2],mm(i+1)];
    if(f0===f1)b.tu(T.than,u0,3,u1,509,x0+n0[0]*r0*k,y0-n0[1]*r0*k,x1+n1[0]*r1*k,y1-n1[1]*r1*k,x1-n1[0]*r1*k,y1+n1[1]*r1*k,x0-n0[0]*r0*k,y0+n0[1]*r0*k,m,m1,0,0,0,fg);
    else{b.tu(T.than,u0,3,u1,509,x0+n0[0]*r0*k,y0-n0[1]*r0*k,x1-n1[0]*r1*k,y1+n1[1]*r1*k,x1+n1[0]*r1*k,y1-n1[1]*r1*k,x0-n0[0]*r0*k,y0+n0[1]*r0*k,m,m1,0,0,0,fg);}
    // chân: hai cặp vuốt gập sát thân
    if(kiem&&i===8)veKiemCam(b,T,cam,X(p)+n0[0]*r0*.92*k,Y(p)-n0[1]*r0*.92*k,Math.atan2(-n0[1],n0[0]),p[2],anh,fg,mo);
  }
  for(const i of [49,12]){const p=P[i];if(lop&&!lop(p[2])||Math.abs(X(p)-cam.W/2)>cam.W||Math.abs(Y(p)-cam.H/2)>cam.H)continue;vuot(b,T,cam,p,D[i],lat(D,i),R*daThan(i/N)*p[2],anh,kep(Math.max(p[3],suong)),mo,t,i);}
  // đầu
  const p=P[0];if(!lop||lop(p[2])){
    const e=P[2],goc_=Math.atan2(p[1]-e[1],p[0]-e[0]),f=lat(D,1),sc=.64*p[2]*cam.k*.62,x=X(p),y=Y(p),fg=kep(Math.max(p[3],suong)),xo=f>0?-goc_:-(goc_-Math.PI),lt=f<0;
    veDau(b,T,x,y,sc,xo-.10*(lt?-1:1)+.05*Math.sin(t*1.3),lt,anh,fg,mo,t,nhin,vien);
  }
  return {dau:P[0],co:P[8]};
}
const lat=(D,i)=>D[Math.min(D.length-1,i)][0]>=0?1:-1;
export function veDau(b,T,x,y,s,xoay,lt,anh,fg,mo,t,nhin,vien=1){
  const k=[0,0,1803,1086,NOI_CO[0],NOI_CO[1]],c=Math.cos(xoay),q=Math.sin(xoay),L=lt?-1:1,at=(px,py)=>{const u=(px-NOI_CO[0])*s*L,v=(py-NOI_CO[1])*s;return [x+u*c-v*q,y+u*q+v*c];};
  // ria: hai dải dài uốn theo gió, gốc ở mũi
  const ria=(px,py,dai,da,pha,gh)=>{let [a,d]=at(px,py),g=(lt?Math.PI:0)+xoay+gh*L;const N=26;let r=da*s;for(let i=0;i<N;i++){const u=i/N,g2=g+(Math.sin(t*2.2-i*.34+pha)*.20+.10*Math.sin(t*1.1+pha))*L*(.35+u)+(-2.72*L)*.045*(1-u)*1.5,l=dai*s/N,a2=a+Math.cos(g2)*l,d2=d+Math.sin(g2)*l,w0=r*(1-u)**.8,w1=r*(1-(i+1)/N)**.8,nx=-Math.sin(g2),ny=Math.cos(g2),m=[.86*anh[0],.92*anh[1],.88*anh[2],mo];b.tu(T.trang,60,60,68,68,a+nx*w0,d+ny*w0,a2+nx*w1,d2+ny*w1,a2-nx*w1,d2-ny*w1,a-nx*w0,d-ny*w0,m,m,0,0,0,fg);a=a2;d=d2;g=g2;}};
  ria(1560,640,1500,11,.7,.55);
  b.khung(T.dau,k,x,y,s,{xoay,lat:lt,mau:anh,mo,suong:fg,vien:.0});
  if(nhin>0){const [mx,my]=at(MAT[0]+150,MAT[1]+90);b.khung(T.mat,[0,0,300,180,150,90],mx,my,s,{xoay,lat:lt,mau:anh,mo:mo*nhin,suong:fg});}
  ria(1590,690,1750,13,0,.75);
}
// Dải uốn: nối các điểm [x,y,bề rộng] thành một dải mềm phủ kết cấu T (u theo chiều dài, v ngang thân)
function dai(b,T,ds,u0,tyLe,v0,v1,m,fg){
  const q=[];for(let i=0;i<ds.length-1;i++)for(let j=0;j<5;j++){const t=j/5,g=k=>ds[Math.max(0,Math.min(ds.length-1,i+k))];q.push([0,1,2].map(c=>cr(g(-1)[c],g(0)[c],g(1)[c],g(2)[c],t)));}q.push(ds[ds.length-1]);
  let u=u0,p=null;for(let i=0;i<q.length;i++){const a=q[Math.max(0,i-1)],c=q[Math.min(q.length-1,i+1)],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.max(0,q[i][2]),e=[q[i][0]-dy/l*w,q[i][1]+dx/l*w,q[i][0]+dy/l*w,q[i][1]-dx/l*w];
    if(p){const du=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])*tyLe;b.tu(T,u,v0,u+du,v1,p[0],p[1],e[0],e[1],e[2],e[3],p[2],p[3],m,m,0,0,0,fg);u+=du;}p=e;}
}
function vuot(b,T,cam,p,d,f,r,anh,fg,mo,t,i){
  const k=cam.k*p[2],g0=Math.atan2(-d[1],d[0]),S=f>0?1:-1,x0=cam.W/2+(p[0]-cam.x)*cam.k,y0=cam.H/2-(p[1]-cam.y)*cam.k,co=Math.cos(g0),si=Math.sin(g0),ng=Math.sin(t*1.5+i)*12;
  // hệ riêng: +u theo hướng bay, +v xuống bụng
  const P=(u,v,w)=>[x0+(u*co-v*si*S)*k,y0+(u*si+v*co*S)*k,w*k],r_=r/p[2],m=[.86*anh[0],.92*anh[1],.95*anh[2],mo],toi=m.map((v,j)=>j<3?v*.55:v),sung=[.92*anh[0],.88*anh[1],.74*anh[2],mo];
  const ban=(lx,ly,m2)=>{
    dai(b,T.than,[P(30+lx,r_*.25+ly,50),P(-20+lx,r_*.72+ly,46),P(-96+lx,r_*1.0+18+ly+ng*.4,33),P(-104+lx,r_+88+ly+ng*.7,24),P(-34+lx,r_+128+ly+ng,17),P(6+lx,r_+140+ly+ng,20)],60+i*90,1.5/k,12,350,m2,fg);
    for(let j=0;j<4;j++){const a=-.95+j*.62,c=Math.cos(a),q=Math.sin(a),bx=6+lx,by=r_+138+ly+ng;const mg=j===3?-.6:0;
      dai(b,T.than,[P(bx-8*c,by-8*q,11),P(bx+22*c,by+22*q,9.5),P(bx+46*Math.cos(a+.3+mg),by+46*Math.sin(a+.3+mg),7.5)],300+j*70,1.6/k,20,240,m2,fg);
      dai(b,T.trang,[P(bx+42*Math.cos(a+.3+mg),by+42*Math.sin(a+.3+mg),6.5),P(bx+66*Math.cos(a+.52+mg),by+66*Math.sin(a+.52+mg),4.6),P(bx+84*Math.cos(a+.86+mg),by+84*Math.sin(a+.86+mg),.4)],62,.0001,62,66,sung,fg);}
    // túm lông khuỷu
    const n=P(-104+lx,r_+40+ly+ng*.6,1);for(let j=0;j<5;j++)dai(b,T.trang,[[n[0],n[1],5*k],P(-150-j*9+lx,r_+18+j*17+ly+ng*.6,4),P(-205-j*7+lx+Math.sin(t*2+j)*8,r_-4+j*26+ly+ng*.6,.3)],62,.0001,62,66,[.36*m2[0],.50*m2[1],.56*m2[2],mo],fg);
  };
  ban(74,-6,toi);ban(0,0,m);
}
// Thanh kiếm cắm trên lưng, cách nghịch lân một gang tay
export function veKiemCam(b,T,cam,x,y,g,s,anh,fg,mo,cao=1){
  const k=cam.k*s,l=92*k*cao,c=Math.cos(g),q=Math.sin(g),r=9.4*k,a=-14*k,e=l+3*k,nx=-q*r,ny=c*r,m=[...anh,mo];
  b.tu(T.trang,0,512,768,640,x+c*a+nx,y+q*a+ny,x+c*e+nx,y+q*e+ny,x+c*e-nx,y+q*e-ny,x+c*a-nx,y+q*a-ny,m,m,0,0,0,fg);
}
