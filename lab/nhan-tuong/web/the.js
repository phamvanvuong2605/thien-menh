// Vận kiếm: các thế vẽ tay là mốc, bộ xương nội suy liên tục giữa hai thế. Bàn chân trụ xuống đất, chỉ dời bằng bước thật.
import {kep,tron,muot,cong,tru,ap,doan,quanh,lopSong,datLop} from './khop2d.js';
const TAU=Math.PI*2,DAT=350,CO_THE=1.05,SONG=.18,KEO=46,l2=(a,b,u)=>[tron(a[0],b[0],u),tron(a[1],b[1],u)],goc2=v=>Math.atan2(v[1],v[0]);
// góc từ a tới b, chiều: 1 thuận kim đồng hồ trên màn hình, -1 ngược, 0 đường ngắn
const quet=(a,b,ch)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;if(ch>0&&d<-.35)d+=TAU;if(ch<0&&d>.35)d-=TAU;return d;};
const NHIP={vao:u=>1-(1-u)**3,danh:u=>u<.35?u*u*1.9:1-(1-u)**2.2*(1-.2328)/(.65**2.2),thu:u=>u*u*(3-2*u),lay:u=>u<.4?1.9*u*u:1-(1-u)**2.4*(1-.304)/(.6**2.4),lang:u=>u<.5?4*u*u*u:1-(2-2*u)**3/2};
// Kịch bản: [lúc bắt đầu, thế, thời gian, nhịp, {xoay: chiều tay, kx: chiều kiếm, tre: kiếm đi sau tay bao nhiêu, hat: vải tụt lại, d: thuộc nhát thứ mấy,
//   doi: lúc đổi tranh, vet: 1 nét chém, 2 nét đâm, troi: hông, tay, góc kiếm còn trôi tiếp sau khi vào thế}]. Không thế nào đứng im hẳn:
//   lấy đà thì lún thêm và kéo kiếm ra sau, đánh xong thì người còn dồn tới rồi mới lắng.
export const KICH={
  kiem:[[0,'giau',.13,'vao',{doi:0,troi:[-15,8,-20,2,.24]}],[.15,'dam',.075,'danh',{hat:[-46,-6],doi:.10,vet:2,troi:[20,9,30,3,-.02]}],
    [.36,'ha',.17,'lay',{d:1,xoay:1,kx:1,doi:.60,troi:[-12,7,-16,6,.80]}],[.62,'lieu',.09,'danh',{d:1,xoay:-1,kx:-1,tre:.9,hat:[-30,34],doi:.10,vet:1,troi:[17,-5,9,-15,-.20]}],
    [.86,'dan',.27,'lay',{d:2,xoay:-1,kx:-1,doi:.40,troi:[-14,-8,-8,-16,-.30]}],[1.17,'tram',.085,'danh',{d:2,xoay:1,kx:1,tre:-1.0,hat:[-34,-40],doi:.08,vet:1,troi:[20,13,10,14,.12]}]],
  ne:[[0,'luot',.09,'vao',{hat:[-44,-8],doi:.2}]],
  trung:[[0,'dau',.075,'danh',{hat:[36,6],doi:.3,troi:[-16,6,-14,8,.1]}]],
};
// Mốc thời gian của riêng bộ tranh. doan: [từ, tự kết thúc, từ lúc nào được nối sang nhát sau]. tien: [từ, đến, mét] thân lao theo chiêu.
export const MOC_THE={kiem:{khung:118,fps:60,moc:{trung:[.21,.69,1.235],doan:[[0,.62,.36],[.36,1.12,.86],[.86,1.95]],tien:[[.13,.27,.52],[.62,.76,.34],[1.15,1.31,.58]]}},ne:{khung:28,fps:60,moc:{}},trung:{khung:30,fps:60,moc:{tien:[[0,.16,-.28]]}}};
export class NguoiThe{
  constructor(tranh){this.guong=1;this.tg=0;this.canh=0;this.xua=null;this.vet=[];this.t={im:tranh.im,j:{...tranh.j,canh:tranh.j.canh.map(c=>({...c,goc:[0,0]}))}};this.so=Object.fromEntries(tranh.j.the.map((k,i)=>[k,i]));
    this.the=tranh.j.canh.map(c=>{const K=c.khop,k=c.k*CO_THE,ox=(K.ct[0]+K.cs[0])/2,p=q=>[(q[0]-ox)*k,(q[1]-DAT)*k],v=tru(K.mui,K.nam);return {ten:c.ten,k,ox,H:p(K.hong),N:p(K.co),S:p(K.vai),G:p(K.nam),phi:goc2(v),L:Math.hypot(...v)*k,F:p(K.ct),B:p(K.cs)};});
    this.lop=tranh.j.canh.map((c,i)=>c.lop.map(l=>{const d=this.the[i],q=lopSong(l,d.k);for(let j=0;j<q.n;j++){q.V0[j*2]-=d.ox*d.k;q.V0[j*2+1]-=DAT*d.k;}return q;}));this.xuong=null;this.nut=null;}
  moi(){this.xuong=null;this.nut=null;this.xua=null;this.vet.length=0;}
  // đổi sang thế k, khởi từ đúng dáng đang có
  toi(k,T,nhip,o={}){const b=this.the[this.so[k]];
    if(!this.xuong){this.canh=this.so[k];this.lop[this.canh].forEach(l=>l.dau=true);this.xuong={H:cong(b.H,[-8,-44]),N:cong(b.N,[-26,-70]),S:cong(b.S,[-22,-64]),G:cong(b.G,[-14,-46]),phi:b.phi-.16,L:b.L};this.F=[...b.F];this.B=[...b.B];this.buocF=this.buocB=null;}
    this.nut={ten:k,a:{...this.xuong},b,t:0,T,nhip:NHIP[nhip],danh:nhip==='danh',nghi:nhip==='lang',o,da:false};}
  // Bộ xương tại thời điểm t của nút chuyển n. Khi đánh, hông đi trước, rồi vai, rồi tay, mũi kiếm đến sau cùng.
  mau(n,t){
    const {a,b,o}=n,u0=kep(t/n.T,0,1),q=n.danh?[1.45,1.2,1,.06]:[1.18,1.08,1,0],f=k=>n.nhip(Math.min(1,u0*k)),u=f(q[2]),S=l2(a.S,b.S,f(q[1])),ra=tru(a.G,a.S),rb=tru(b.G,b.S),ga=goc2(ra),g=ga+quet(ga,goc2(rb),o.xoay??0)*u,r=tron(Math.hypot(...ra),Math.hypot(...rb),u);
    const x={H:l2(a.H,b.H,f(q[0])),N:l2(a.N,b.N,f(q[1])),S,G:[S[0]+r*Math.cos(g),S[1]+r*Math.sin(g)],phi:a.phi+quet(a.phi,b.phi,o.kx??0)*n.nhip(kep((u0-q[3])/(1-q[3]),0,1))+(o.tre??0)*Math.sin(Math.PI*u0)*(1-u0*.4),L:tron(a.L,b.L,Math.min(1,u))};
    const s=t-n.T;if(s>0&&o.troi){const [hx,hy,gx,gy,gp]=o.troi,k=n.danh?1-Math.exp(-s*11):s*s/(s*s+.016),d=n.danh?.05*Math.exp(-s*9)*Math.sin(s*34):0; // phần trôi tiếp
      x.H=cong(x.H,[hx*k,hy*k]);x.N=cong(x.N,[(hx*.75+gx*.25)*k,(hy*.75+gy*.25)*k]);x.S=cong(x.S,[(hx*.6+gx*.4)*k,(hy*.6+gy*.4)*k]);x.G=cong(x.G,[gx*k,gy*k]);x.phi+=gp*k+d;}
    return x;}
  doiTranh(i,hat){if(i===this.canh)return;this.xua=this.nut&&!this.nut.nghi?null:{canh:this.canh,u:0,T:.05};this.canh=i;for(const l of this.lop[i]){l.dau=true;l.hat=hat??[0,0];}}
  // n: NhanVat, kich: tên kịch bản hoặc null (giữ thế), tk: thời gian trong kịch bản, giu: thế nghỉ
  buoc(n,dt,{gio=.35,vt=[0,0],kich=null,tk=0,nhat=9,nghi='thu',gap=false}={}){
    this.tg+=dt;const y=Math.atan2(Math.sin(n.yaw),Math.cos(n.yaw)),a=Math.abs(y);if(a>.12&&a<3.02&&!(kich==='trung'))this.guong=y<0?-1:1;
    const K=kich&&KICH[kich];let moc=null;if(K){for(const m of K)if(tk>=m[0]&&(m[4].d??0)<=nhat)moc=m;}const khoa=moc?kich+moc[0]:'nghi:'+nghi;
    if(khoa!==this.khoa||!this.xuong){this.khoa=khoa;if(moc)this.toi(moc[1],moc[2],moc[3],moc[4]);else this.toi(nghi,gap?.15:nghi==='tra'?.36:.34,'lang',{xoay:0,doi:.5});}
    const m=this.nut,t0=m.t;m.t+=dt;const vx=vt[0]*this.guong,vy=vt[1];
    for(const p of this.vet){p.tuoi+=dt;for(const q of [p.m,p.g]){q[0]-=vx;q[1]-=vy;}}this.vet=this.vet.filter(p=>p.tuoi<SONG);
    if(m.o.vet&&t0<m.T*1.2&&m.t>m.T*(m.o.vet===2?.25:.10))for(let i=1;i<=9;i++){const t=t0+dt*i/9,q=this.mau(m,t),d=[Math.cos(q.phi),Math.sin(q.phi)],k=1-i/9,L=q.L*(m.o.vet===2?1.30:1.05);this.vet.push({m:[q.G[0]+d[0]*L-vx*k,q.G[1]+d[1]*L-vy*k],g:[q.G[0]+d[0]*q.L*.10-vx*k,q.G[1]+d[1]*q.L*.10-vy*k],tuoi:dt*k,doan:khoa,kieu:m.o.vet});}
    const x=this.xuong=this.mau(m,m.t);if(!m.da&&m.nhip(kep(m.t/m.T,0,1))>=(m.o.doi??.5)){m.da=true;this.doiTranh(this.so[m.ten],m.o.hat);}
    if(this.xua){this.xua.u+=dt/this.xua.T;if(this.xua.u>=1)this.xua=null;}
    // bàn chân: trụ theo mặt đất, lệch quá thì bước tới chỗ mới của thế
    const lui=this.the[this.so[m.ten]].noi||kich==='ne',chan=(k,kia)=>{let p=this[k];p=[p[0]-vx,p[1]-vy];const d=m.b[k],q=this['buoc'+k],xa=p[0]-d[0];if(Math.abs(xa)>KEO){p[0]=d[0]+Math.sign(xa)*KEO;this[k]=p;if(q)q.a=[...p];} // lao xa quá thì mũi chân lê theo
      if(lui){this['buoc'+k]=null;const r=1-Math.exp(-28*dt);return this[k]=l2(p,d,r);}
      if(q){q.t+=dt;q.a=[q.a[0]-vx,q.a[1]-vy];const u=kep(q.t/q.T,0,1);p=l2(q.a,d,muot(0,1,u));this[k]=p;if(u>=1)this['buoc'+k]=null;return [p[0],p[1]-Math.sin(Math.PI*u)*q.h];}
      const e=Math.hypot(p[0]-d[0],(p[1]-d[1])*1.6),kiaBan=this['buoc'+kia];if(e>7&&(!kiaBan||kiaBan.t>kiaBan.T*.45))this['buoc'+k]={a:p,t:0,T:m.danh?.13:.17,h:Math.min(20,e*.28)};return this[k]=p;};
    const truoc=vx*1>=0?'F':'B',P={};for(const k of truoc==='F'?['F','B']:['B','F'])P[k]=chan(k,k==='F'?'B':'F');
    // hơi thở và rung nhẹ của mũi kiếm khi giữ thế
    const s1=Math.sin(this.tg*1.7),s2=Math.sin(this.tg*1.7-.6),yen=kep((m.t-m.T)*3,0,1),X={H:cong(x.H,[0,1.3*s1*yen]),N:cong(x.N,[.5*s1*yen,2.4*s1*yen]),S:cong(x.S,[.4*s1*yen,2.6*s1*yen]),G:cong(x.G,[.9*s2*yen,3.0*s2*yen]),phi:x.phi+.014*Math.sin(this.tg*1.25)*yen};
    const c={tg:this.tg,wx:vx,uy:vy,bien:1.1+gio*1.3,nhip:2.5,h:Math.max(dt,1e-3),doc:.25};
    const datTranh=i=>{const d=this.the[i],B0=quanh(d.H,(goc2(tru(X.N,X.H))-goc2(tru(d.N,d.H)))*.25,X.H),B1=doan(d.H,d.N,X.H,X.N,.86,1.16),co=ap(B1,d.N),gn=Math.atan2(B1[2],B1[0]),B2=quanh(d.N,gn*.35+.012*s2*yen,co),dF=tru(P.F,d.F),dB=tru(P.B,d.B);
      const S=ap(B1,d.S),T1=doan(d.S,d.G,S,X.G,.55,1.6),T2=quanh(d.G,X.phi-d.phi,X.G);
      for(const l of this.lop[i]){const nhay=l.dau&&l.hat;datLop(l,l.ten==='than'?[B0,B1,B2,[1,0,0,1,...dF],[1,0,0,1,...dB]]:[B1,T1,T2],c);if(nhay){for(let j=0;j<l.n;j++){const s=l.mem[j];l.E[j*2]=l.hat[0]*s;l.E[j*2+1]=l.hat[1]*s;l.P[j*2]+=l.E[j*2];l.P[j*2+1]+=l.E[j*2+1];}l.hat=null;}}};
    datTranh(this.canh);if(this.xua)datTranh(this.xua.canh);}
  // Dải lưới của vệt kiếm: [x, y, dọc nét 0 (đuôi) → 1 (đầu), ngang nét 0 → 1]. Chém: lưỡi liềm, mép ngoài là đường mũi kiếm. Đâm: một mũi kim dọc theo kiếm.
  luoiVet(){const v=this.vet;if(v.length<4)return null;const kh=v[v.length-1].doan,d=v.filter(q=>q.doan===kh),n=d.length;if(n<4)return null;const kieu=d[0].kieu,tuoi=d[n-1].tuoi/SONG;let h=0;for(const c of kh)h=(h*31+c.charCodeAt(0))%97;
    if(kieu===2){const e=d[n-1],l0=Math.hypot(...tru(e.m,e.g)),t=[(e.m[0]-e.g[0])/l0,(e.m[1]-e.g[1])/l0],A=cong(e.g,[-t[0]*95,-t[1]*95]),l=l0+95,o=new Float32Array(16),w=26;[[0,0,-1],[0,1,1],[1,0,-1],[1,1,1]].forEach(([s,f,k],i)=>o.set([A[0]+t[0]*l*s+t[1]*w*k,A[1]+t[1]*l*s-t[0]*w*k,s,f],i*4));return {o,n:4,tuoi,hat:h/97,kieu};}
    let m=d.map(q=>q.m),g=d.map(q=>q.g);const em=a=>a.map((q,i)=>i&&i<n-1?[(a[i-1][0]+2*q[0]+a[i+1][0])/4,(a[i-1][1]+2*q[1]+a[i+1][1])/4]:q);for(let i=0;i<16;i++){m=em(m);g=em(g);}
    const dai=[0];for(let i=1;i<n;i++)dai.push(dai[i-1]+Math.hypot(m[i][0]-m[i-1][0],m[i][1]-m[i-1][1]));const D=dai[n-1]||1,o=new Float32Array(n*8);
    for(let i=0;i<n;i++){const s=dai[i]/D,w=.74*Math.sin(Math.PI*Math.min(1,.02+s*.80))**1.15*(1-.35*tuoi),G=[m[i][0]+(g[i][0]-m[i][0])*w,m[i][1]+(g[i][1]-m[i][1])*w];o.set([...m[i],s,1,...G,s,0],i*8);}
    return {o,n:n*2,tuoi,hat:h/97,kieu};}
}
