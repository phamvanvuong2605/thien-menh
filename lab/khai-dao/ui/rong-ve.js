// Vẽ con rồng: một đường đi trong không gian, thân uốn theo đường ấy, đầu luôn ở trước.
import {kep,muot,tron} from '../game/toan.js';
// Tranh đầu rồng 1920×1240: chỗ nối cổ, tâm con mắt, khung con mắt và khung cận cảnh (hai tranh sau vẽ nét gấp đôi)
export const DAU=[1920,1240],NOI_CO=[655,752],TAM_MAT=[1065,621],O_MAT=[945,531,240,180],CAN=[585,351,960,540];
// Ba trạng thái mắt xếp cạnh nhau: 0 nhắm, 1 hé, 2 mở và nhìn thẳng. Chớp mắt: vài giây một lần, trả về độ khép 0..1
export const chop=(t,chuKy=5.3,lau=.30)=>{const x=((t%chuKy)+chuKy)%chuKy;return x<lau?1-Math.abs(x/lau*2-1):0;};
// Đường đi: [x, y, cỡ, sương, lớp] — toạ độ tương đối so với nơi người chơi đứng
// phần tử cuối là giây đầu rồng tới điểm ấy, tính từ lúc cơn gió đổ xuống
export const DUONG={
  mom:[[-4800,760,.18,.88,-4.5],[-3000,560,.24,.80,-3],[-1500,430,.32,.68,-1.5],[-760,130,.48,.44,0],[60,-150,.74,.20,1.6],[840,20,.95,.02,3.0],[860,330,1.04,.0,4.3],[80,410,1.08,.0,6.0],[-950,330,1.05,.05,8.0],[-2200,760,.9,.3,10.4],[-3800,1700,.7,.7,13.5]],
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
const daThan=u=>(.60+.40*muot(0,.13,u))*(1-.88*muot(.42,1,u))*Math.min(1,(1-u)/.10)**.75; // độ dày: cổ thon, ngực đầy, đuôi nhọn
export function veRong(b,T,cam,{duong:d,s,goc,dai=6200,t,anh=[1,1,1],vien=1,suong=0,mo=1,lop=null,kiem=true,song=1}){
  // s: vị trí đầu trên đường; goc: gốc toạ độ thế giới; lop(cỡ) lọc phần gần/xa
  const N=160,G=92/N,o_=n=>Math.round(n/G),ds=dai/N,P=[]; // G: đổi số khúc về thước 92 khúc mà các nhịp uốn được chỉnh theo
  for(let i=0;i<=N;i++){const u=i/N,q=d.tai(s-i*ds),w=Math.sin(i*G*.30-t*2.0)*58*song*Math.min(1,i*G/7)*(1-.3*u);P.push([goc.x+q[0],goc.y+q[1],q[2],q[3],w]);}
  const X=p=>cam.W/2+(p[0]-cam.x)*cam.k,Y=p=>cam.H/2-(p[1]-cam.y)*cam.k,D=[];
  for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],c=P[Math.min(N,i+1)],dx=a[0]-c[0],dy=a[1]-c[1],l=Math.hypot(dx,dy)||1,p=P[i],nx=-dy/l,ny=dx/l;p[0]+=nx*p[4]*p[2];p[1]+=ny*p[4]*p[2];}
  for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],c=P[Math.min(N,i+1)],dx=a[0]-c[0],dy=a[1]-c[1],l=Math.hypot(dx,dy)||1;D.push([dx/l,dy/l]);}
  // Thân cuộn quanh trục: lưng cố ở phía trên; khi đổi chiều bay thì lăn dần qua mặt lưng, không lật đột ngột
  const R=140,k=cam.k,V=v=>3+506*v,tho=D.map(d=>kep(d[0]*1.5,-1,1)),lan=tho.map((_,i)=>{let s=0,n=0;for(let j=-13;j<=13;j++){const g=14-Math.abs(j);s+=tho[Math.max(0,Math.min(N,i+j))]*g;n+=g;}return Math.PI/2*Math.sin(Math.PI/2*s/n);});
  // độ cong có dấu (dương: tâm cong nằm về phía +n); chỗ quanh gắt thì mép trong thu lại trước tâm cong, da không bị gấp chồng lên nhau
  const cong=P.map((_,i)=>{const j=Math.max(0,i-3),l=Math.min(N,i+3);let g=Math.atan2(D[j][1],D[j][0])-Math.atan2(D[l][1],D[l][0]);g=Math.atan2(Math.sin(g),Math.cos(g));let q=0;for(let h=j;h<l;h++)q+=Math.hypot(P[h][0]-P[h+1][0],P[h][1]-P[h+1][1]);return g/Math.max(1,q);}),
    trong=cong.map((_,i)=>{let m=[1e9,1e9];for(let j=-5;j<=5;j++){const c=cong[Math.max(0,Math.min(N,i+j))],w=1+Math.abs(j)*.16,a=c>0?0:1;m[a]=Math.min(m[a],.86*w/Math.max(1e-6,Math.abs(c)));}return m;});
  const cat=i=>{const p=P[i],r=R*daThan(i/N)*p[2],nx=-D[i][1],ny=D[i][0],g=lan[i],c=Math.sin(g),lt=trong[i],d=q=>{const e=q>0?Math.min(r*q,lt[0]):-Math.min(-r*q,lt[1]);return [X(p)+nx*e*k,Y(p)-ny*e*k];};return {p,r,nx,ny,g,c,d,i,fg:kep(Math.max(p[3],suong)),u:i*ds*1.35,va:(Math.PI/2+g)/Math.PI,vb:(Math.PI/2-g)/Math.PI};};
  const C=P.map((_,i)=>cat(i)),ngoai=(a,b)=>{const [x0,y0]=a.d(0),[x1,y1]=b.d(0);return Math.max(x0,x1)<-900||Math.min(x0,x1)>cam.W+900||Math.max(y0,y1)<-900||Math.min(y0,y1)>cam.H+900;},la=q=>lop?+lop(q.p[2]):1,co=(a,b)=>la(a)+la(b)>.02&&!ngoai(a,b); // lop trả độ hiện 0..1 để phần gần và phần xa hòa vào nhau
  const bom=(i,truoc)=>{const a=C[i],c=C[i+1];if(!co(a,c)||(Math.abs(a.c)<.9)!==truoc)return;const m_=Math.sign(a.c)||1,goc_=q=>{const cao=(1.05+.12*Math.sin(t*3-q.i*G*.5))*daThan(q.i/N)**.5*150*q.p[2]*(.38+.62*Math.abs(q.c)),nghi=70*q.p[2],[x,y]=q.d(q.c*(1-.18*Math.abs(q.c)));return [x+(q.nx*m_*cao-D[q.i][0]*nghi)*k,y-(q.ny*m_*cao-D[q.i][1]*nghi)*k,x,y];};
    const e=goc_(a),f=goc_(c),kin=q=>1-muot(.55,.95,q.r/trong[q.i][m_>0?0:1]),m=[...anh,mo*Math.min(1,i*G/1.2)*la(a)*kin(a)],m1=[...anh,mo*la(c)*kin(c)];b.tu(T.bom,a.u,116,c.u,318,e[0],e[1],f[0],f[1],f[2],f[3],e[2],e[3],m,m1,0,0,0,a.fg);};
  for(let i=N-1;i>=0;i--)bom(i,false);
  for(let i=N-1;i>=0;i--){const a=C[i],c=C[i+1];if(!co(a,c))continue;const toi=.80+.20*Math.sin(i*G*.30-t*2.0+1.2),mm=j=>mo*Math.min(1,j*G/1.2),m=[anh[0]*toi,anh[1]*toi,anh[2]*toi,mm(i)*la(a)],m1=[m[0],m[1],m[2],mm(i+1)*la(c)];
    // nách cong: càng gấp càng khuất sáng
    const khuat=(q,e)=>1-.80*muot(.50,1.05,q.r/trong[q.i][e>0?0:1]),toiDi=(m,v)=>[m[0]*v,m[1]*v,m[2]*v,m[3]];
    // hai nửa: từ sống lưng ra mép phía +n và phía -n; v chạy từ lưng (0) xuống bụng (1)
    const nua=(e,v)=>{if(Math.max(v(a),v(c))<.02)return;b.tu4(T.than,a.u,V(0),c.u,V(0),c.u,V(v(c)),a.u,V(v(a)),a.d(a.c),c.d(c.c),c.d(e),a.d(e),toiDi(m,khuat(a,e)),toiDi(m1,khuat(c,e)),a.fg);};
    nua(1,q=>q.vb);nua(-1,q=>q.va);
    if(kiem&&i===o_(8)){const n=Math.sign(a.c)||1,[x,y]=a.d(a.c*.92);veKiemCam(b,T,cam,x,y,Math.atan2(-a.ny*n,a.nx*n),a.p[2],anh,a.fg,mo*la(a));}
  }
  for(let i=N-1;i>=0;i--)bom(i,true);
  // túm lông chót đuôi
  {const q=C[N-3],hi=la(q);if(hi>.02&&!ngoai(C[N-4],q)){const g=Math.atan2(D[N-3][1],-D[N-3][0]),[x,y]=q.d(0),k_=q.p[2]*k;for(let j=0;j<34;j++){const h=((j*7919)%34)/34,f=(j-16.5)/16.5,l=(120+190*h)*(1-.35*f*f)*k_,w=Math.sin(t*2.6+j*.37)*.13+f*.20+(h-.5)*.16,sg=.24+.72*h*h,e=(u,v)=>[x+Math.cos(g+w*v)*l*u,y+Math.sin(g+w*v)*l*u];
    daiUon(b,T.trang,[[...e(-.12,0),4.6*k_],[...e(.30,.5),4.2*k_],[...e(.68,1.0),2.2*k_],[...e(1,1.9),.2]],62,.0001,62,66,[sg*.80*anh[0],(.10+sg*.86)*anh[1],(.13+sg*.86)*anh[2],mo*hi*(.70+.30*h)],q.fg,5);}}}
  for(const n of [49,12]){const i=o_(n),p=P[i];const hien=lop?+lop(p[2]):1;if(hien<.02||Math.abs(X(p)-cam.W/2)>cam.W||Math.abs(Y(p)-cam.H/2)>cam.H)continue;vuot(b,T,cam,p,D[i],lat(D,i),R*daThan(i/N)*p[2],anh,kep(Math.max(p[3],suong)),mo*hien,t,n);}
  // đầu
  const p=P[0],hien0=lop?+lop(p[2]):1;if(hien0>.02){
    const e=P[o_(2)],goc_=Math.atan2(p[1]-e[1],p[0]-e[0]),f=lat(D,1),sc=.45*p[2]*cam.k,x=X(p)-D[0][0]*46*p[2]*cam.k,y=Y(p)+D[0][1]*46*p[2]*cam.k,fg=kep(Math.max(p[3],suong)),xo=f>0?-goc_:-(goc_-Math.PI),lt=f<0;
    veDau(b,T,x,y,sc,xo-.10*(lt?-1:1)+.05*Math.sin(t*1.3),lt,anh,fg,mo*hien0,t,{khep:chop(t)},vien);
  }
  return {dau:P[0],co:P[o_(8)]};
}
const lat=(D,i)=>D[Math.min(D.length-1,i)][0]>=0?1:-1;
export function veDau(b,T,x,y,s,xoay,lt,anh,fg,mo,t,mat=null,vien=1,can=0){ // mat: {khep} khi bay, {he} từ 0 nhắm tới 2 mở ở cận cảnh
  const k=[0,0,...DAU,...NOI_CO],c=Math.cos(xoay),q=Math.sin(xoay),L=lt?-1:1,at=(px,py)=>{const u=(px-NOI_CO[0])*s*L,v=(py-NOI_CO[1])*s;return [x+u*c-v*q,y+u*q+v*c];};
  // ria: hai dải dài uốn theo gió, gốc ở mũi, thuôn và ngả màu da ở chỗ mọc ra
  const ria=(px,py,dai,da,pha,gh)=>{let [a,d]=at(px,py),g=(lt?Math.PI:0)+xoay+gh*L;const N=26;let r=da*s;for(let i=0;i<N;i++){const u=i/N,g2=g+(Math.sin(t*2.2-i*.34+pha)*.20+.10*Math.sin(t*1.1+pha))*L*(.35+u)+(-2.72*L)*.045*(1-u)*1.5,l=dai*s/N,a2=a+Math.cos(g2)*l,d2=d+Math.sin(g2)*l,day=v=>r*(1-v)**.8*(.30+.70*muot(0,.13,v)),w0=day(u),w1=day((i+1)/N),nx=-Math.sin(g2),ny=Math.cos(g2),sac=v=>{const k=muot(0,.16,v);return [(.20+.66*k)*anh[0],(.38+.54*k)*anh[1],(.38+.50*k)*anh[2],mo*muot(-.03,.03,v)];};for(const [r1,mm] of [[1.1,.38],[0,1]]){const p=w0+r1,q1=w1+r1,A=sac(u),C=sac((i+1)/N);A[3]*=mm;C[3]*=mm;b.tu(T.trang,60,60,68,68,a+nx*p,d+ny*p,a2+nx*q1,d2+ny*q1,a2-nx*q1,d2-ny*q1,a-nx*p,d-ny*p,A,C,0,0,0,fg);} // lớp ngoài mờ để mép khỏi răng cưa
    a=a2;d=d2;g=g2;}};
  ria(1682,716,1500,10,.7,.55);
  b.khung(T.dau,k,x,y,s,{xoay,lat:lt,mau:anh,mo,suong:fg,vien:.0});
  const chong=(tranh,[x0,y0,w,h],m,o=0)=>{if(m>0){const [mx,my]=at(x0+w/2,y0+h/2);b.khung(tranh,[o*w*2,0,w*2,h*2,w,h],mx,my,s/2,{xoay,lat:lt,mau:anh,mo:mo*m,suong:fg});}};
  chong(T.can,CAN,can);
  if(mat?.khep>0){chong(T.mat,O_MAT,Math.min(1,mat.khep*2),1);chong(T.mat,O_MAT,mat.khep*2-1,0);}
  else if(mat?.he!==undefined){const o=Math.min(1,Math.floor(mat.he));chong(T.mat,O_MAT,1,o);chong(T.mat,O_MAT,mat.he-o,o+1);}
  ria(1552,704,1750,12,0,.75);
}
// Dải uốn: nối các điểm [x,y,bề rộng] thành một dải mềm phủ kết cấu T (u theo chiều dài, v ngang thân)
function daiUon(b,T,ds,u0,tyLe,v0,v1,m,fg,goc_=0){
  const q=[];for(let i=0;i<ds.length-1;i++)for(let j=0;j<5;j++){const t=j/5,g=k=>ds[Math.max(0,Math.min(ds.length-1,i+k))];q.push([0,1,2].map(c=>cr(g(-1)[c],g(0)[c],g(1)[c],g(2)[c],t)));}q.push(ds[ds.length-1]);
  let u=u0,p=null;for(let i=0;i<q.length;i++){const a=q[Math.max(0,i-1)],c=q[Math.min(q.length-1,i+1)],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.max(0,q[i][2]),e=[q[i][0]-dy/l*w,q[i][1]+dx/l*w,q[i][0]+dy/l*w,q[i][1]-dx/l*w];
    if(p){const du=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])*tyLe,mm=j=>goc_>0?[m[0],m[1],m[2],m[3]*Math.min(1,j/goc_)]:m;b.tu(T,u,v0,u+du,v1,p[0],p[1],e[0],e[1],e[2],e[3],p[2],p[3],mm(i-1),mm(i),0,0,0,fg);u+=du;}p=e;}
}
function vuot(b,T,cam,p,d,f,r,anh,fg,mo,t,i){
  const k=cam.k*p[2],g0=Math.atan2(-d[1],d[0]),S=f>0?1:-1,x0=cam.W/2+(p[0]-cam.x)*cam.k,y0=cam.H/2-(p[1]-cam.y)*cam.k,co=Math.cos(g0),si=Math.sin(g0),ng=Math.sin(t*1.5+i)*12;
  // hệ riêng: +u theo hướng bay, +v xuống bụng
  const P=(u,v,w)=>[x0+(u*co-v*si*S)*k,y0+(u*si+v*co*S)*k,w*k],r_=r/p[2],m=[.86*anh[0],.92*anh[1],.95*anh[2],mo],toi=m.map((v,j)=>j<3?v*.55:v),sung=[.92*anh[0],.88*anh[1],.74*anh[2],mo];
  const ban=(lx,ly,m2)=>{
    daiUon(b,T.than,[P(30+lx,r_*.25+ly,50),P(-20+lx,r_*.72+ly,46),P(-96+lx,r_*1.0+18+ly+ng*.4,33),P(-104+lx,r_+88+ly+ng*.7,24),P(-34+lx,r_+128+ly+ng,17),P(6+lx,r_+140+ly+ng,20)],60+i*90,1.5/k,12,350,m2,fg,6);
    for(let j=0;j<4;j++){const a=-.95+j*.62,c=Math.cos(a),q=Math.sin(a),bx=6+lx,by=r_+138+ly+ng;const mg=j===3?-.6:0;
      daiUon(b,T.than,[P(bx-8*c,by-8*q,11),P(bx+22*c,by+22*q,9.5),P(bx+46*Math.cos(a+.3+mg),by+46*Math.sin(a+.3+mg),7.5)],300+j*70,1.6/k,20,240,m2,fg);
      daiUon(b,T.trang,[P(bx+42*Math.cos(a+.3+mg),by+42*Math.sin(a+.3+mg),6.5),P(bx+66*Math.cos(a+.52+mg),by+66*Math.sin(a+.52+mg),4.6),P(bx+84*Math.cos(a+.86+mg),by+84*Math.sin(a+.86+mg),.4)],62,.0001,62,66,sung,fg);}
    // túm lông khuỷu
    const n=P(-104+lx,r_+40+ly+ng*.6,1);for(let j=0;j<15;j++){const h=((j*7919)%13)/13,q=(j-7)/7,w=Math.sin(t*2.2+j*.7)*(5+4*h),sg=.42+.34*h,xa=1-.38*q*q; // từng sợi, dài ngắn và sáng tối khác nhau, rũ về sau
      daiUon(b,T.trang,[[n[0]+h*5*k,n[1]+q*9*k,3.4*k],P(-104-34*xa+lx,r_+40+q*20+ly+ng*.6,2.7),P(-104-(72+20*h)*xa+lx,r_+38+q*40-10*xa+ly+ng*.6+w*.5,1.6),P(-104-(112+44*h)*xa+lx,r_+46+q*52-30*xa+ly+ng*.6+w,.2)],62,.0001,62,66,[sg*.70*m2[0],sg*.92*m2[1],sg*m2[2],mo*(.72+.28*h)],fg);}
  };
  ban(74,-6,toi);ban(0,0,m);
}
// Thanh kiếm cắm trên lưng, cách nghịch lân một gang tay
export function veKiemCam(b,T,cam,x,y,g,s,anh,fg,mo,cao=1){
  const k=cam.k*s,l=92*k*cao,c=Math.cos(g),q=Math.sin(g),r=9.4*k,a=-14*k,e=l+3*k,nx=-q*r,ny=c*r,m=[...anh,mo];
  b.tu(T.trang,0,512,768,640,x+c*a+nx,y+q*a+ny,x+c*e+nx,y+q*e+ny,x+c*e-nx,y+q*e-ny,x+c*a-nx,y+q*a-ny,m,m,0,0,0,fg);
}
