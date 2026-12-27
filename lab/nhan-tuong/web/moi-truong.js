// Thế giới đáp lại nhân vật: bụi, dấu chân, lá, chim. Phần tính toán không chạm Canvas; phần vẽ tách riêng ở cuối.
import {K,DOC} from './nhan-vat.js';
const S=64,cd=Math.cos(DOC),sd=Math.sin(DOC);
export const chieu=(x,y,z)=>({x:x*S,y:z*S*sd-y*S*cd});
// Mỗi cảnh giới để lại gì trong thế giới. Phàm nhân làm bụi bay, chim sợ; cường giả đi qua mà chim không động.
export const HIEN={
  pham:{bui:1,dau:.55,la:.55,day:0,chim:2.7,hat:0,ngung:0},
  khi:{bui:.55,dau:.28,la:1,day:0,chim:1.9,hat:.35,ngung:0},
  truc:{bui:.16,dau:.10,la:1.25,day:.35,chim:.95,hat:.8,ngung:.15},
  dan:{bui:0,dau:0,la:.35,day:1,chim:0,hat:0,ngung:.55},
};
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
// một cụm bụi: tâm đặc, mép tan
let cumBui;function khoiBui(){if(cumBui)return cumBui;const k=cumBui=document.createElement('canvas');k.width=k.height=64;const c=k.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(208,192,158,1)');g.addColorStop(.45,'rgba(205,187,149,.55)');g.addColorStop(1,'rgba(205,187,149,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return k;}
export class MoiTruong{
  constructor(tam){this.hat=[];this.dau=[];this.tam=tam;this.la=Array.from({length:95},()=>{const a=rnd()*6.28,r=.3+Math.sqrt(rnd())*4.6;return {x:tam.x+Math.cos(a)*r,z:tam.z+Math.sin(a)*r,y:0,vx:0,vy:0,vz:0,q:rnd()*6.28,w:0,c:rnd(),s:.75+rnd()*.5};});this.treo=0;
    this.chim=[];this.datChim([{x:tam.x-2.0,z:tam.z+1.6},{x:tam.x-1.6,z:tam.z+1.9},{x:tam.x-2.35,z:tam.z+2.05},{x:tam.x+1.5,z:tam.z+2.3},{x:tam.x+1.85,z:tam.z+2.0}]);}
  datChim(ds){this.chim=ds.map((p,i)=>({x:p.x,z:p.z,nx:p.x,nz:p.z,y:0,t:i*1.7,huong:i%2?1:-1,bay:0,mo:0,hop:0,vx:0,vz:0}));}
  bui(x,z,k,vx=0,vz=0,n=4){for(let i=0;i<n;i++)this.hat.push({x:x+(rnd()-.5)*.12,z:z+(rnd()-.5)*.10,y:.02,vx:vx*.25+(rnd()-.5)*.5*k,vz:vz*.25+(rnd()-.5)*.4*k,vy:.25+rnd()*.35,t:0,l:.55+rnd()*.35,r:.05+rnd()*.06*k,a:.34*k});}
  cham(nv,e){const h=HIEN[nv.cap],sg=e.chan==='l'?1:-1,c=Math.cos(nv.yaw),s=Math.sin(nv.yaw),x=nv.x+c*.07*sg+s*.18,z=nv.z-s*.07*sg+c*.18,chay=e.v>2.6;
    if(h.bui)this.bui(x,z,h.bui*(chay?1.15:.55),-s*e.v*.3,-c*e.v*.3,chay?5:2);if(h.dau)this.dau.push({x,z,q:nv.yaw,t:0,a:h.dau});if(this.dau.length>60)this.dau.shift();}
  // một cú chém: gió kiếm thổi lá theo hướng trước mặt
  chem(nv){const h=HIEN[nv.cap],s=Math.sin(nv.yaw),c=Math.cos(nv.yaw);if(h.ngung)this.treo=h.ngung;for(const l of this.la){const dx=l.x-nv.x,dz=l.z-nv.z,d=Math.hypot(dx,dz),t=(dx*s+dz*c)/(d||1);if(d<3.4&&t>.2){const f=(1-d/3.4)*(nv.cap==='pham'?.25:nv.cap==='khi'?.8:nv.cap==='truc'?1.3:1.5);l.vx+=s*2.2*f+(rnd()-.5)*f;l.vz+=c*2.2*f+(rnd()-.5)*f;l.vy+=1.7*f*(.5+rnd());l.w+=(rnd()-.5)*14*f;}}}
  buoc(dt,nv,gio=[.15,0,.05]){
    const h=HIEN[nv.cap],vx=Math.sin(nv.yaw)*nv.v,vz=Math.cos(nv.yaw)*nv.v;
    for(const p of this.hat){p.t+=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;const f=Math.exp(-3.2*dt);p.vx=p.vx*f+gio[0]*.4*dt;p.vz*=f;p.vy*=f;}this.hat=this.hat.filter(p=>p.t<p.l);
    for(const d of this.dau)d.t+=dt;while(this.dau.length&&this.dau[0].t>7)this.dau.shift();
    this.treo=Math.max(0,this.treo-dt);const cham=this.treo>0?.06:1;
    for(const l of this.la){const dx=l.x-nv.x,dz=l.z-nv.z,d=Math.hypot(dx,dz)+1e-6;
      if(h.day&&d<1.25&&(nv.v>.15||nv.cap==='dan')){const f=(1-d/1.25)*h.day*(nv.v>.15?5.5:1.6);l.vx+=dx/d*f*dt*3;l.vz+=dz/d*f*dt*3;if(nv.cap==='dan'&&l.y<.02&&nv.v>.3)l.vy+=.5*f*dt*3;}
      if(d<.55&&nv.v>.4&&l.y<.4){const f=h.la*nv.v*(1-d/.55)*dt*9;l.vx+=vx/nv.v*f*.6+dx/d*f*.35;l.vz+=vz/nv.v*f*.6+dz/d*f*.35;l.vy+=f*.55*rnd();l.w+=(rnd()-.5)*f*9;}
      if(h.hat&&nv.v>2.6){const tr=-(dx*vx+dz*vz)/nv.v;if(tr>.1&&tr<1.5&&d<1.6){const f=h.hat*(1-tr/1.5)*dt*6;l.vx+=vx*f*.5;l.vz+=vz*f*.5;l.vy+=f*2.2*rnd();l.w+=(rnd()-.5)*f*20;}}
      const D=dt*cham;l.vy-=(l.y>0?2.6:0)*D;l.x+=l.vx*D;l.z+=l.vz*D;l.y+=l.vy*D;l.q+=l.w*D;const k=Math.exp(-(l.y>.01?1.3:6)*D);l.vx*=k;l.vz*=k;l.w*=k;if(l.y>.01){l.vy*=Math.exp(-2.4*D);l.vx+=(gio[0]*.6+Math.sin(l.q)*.3)*D;}if(l.y<0){l.y=0;l.vy=0;}
      if(Math.hypot(l.x-this.tam.x,l.z-this.tam.z)>6){l.x+=(this.tam.x-l.x)*.02;l.z+=(this.tam.z-l.z)*.02;}}
    for(const b of this.chim){b.t+=dt;const d=Math.hypot(b.x-nv.x,b.z-nv.z),so=h.chim*(nv.v>2.6?1.35:nv.v<.2?.45:1)*(nv.viec?.ten==='kiem'?1.5:1);
      if(!b.bay&&d<so){b.bay=1;b.ve=0;const l=Math.hypot(b.x-nv.x,b.z-nv.z)||1;b.vx=(b.x-nv.x)/l*2.2+(rnd()-.5);b.vz=(b.z-nv.z)/l*1.2-.8;b.huong=Math.sign(b.vx)||1;}
      if(b.bay){b.ve+=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=(2.4-b.y*.25)*dt;if(b.ve>5.5&&Math.hypot(b.nx-nv.x,b.nz-nv.z)>h.chim+.8){b.bay=0;b.x=b.nx;b.z=b.nz;b.y=0;b.ha=.8;}}
      else if(rnd()<dt*.5){b.hop=.22;b.huong=rnd()<.5?1:-1;b.hx=(rnd()-.5)*.25;}
      if(b.hop>0){b.hop-=dt;b.x+=(b.hx??0)*dt*4;b.y=Math.max(0,Math.sin(Math.max(0,b.hop)/.22*Math.PI)*.07);}if(b.ha>0){b.ha-=dt;b.y=b.ha*1.2;if(b.ha<=0)b.y=0;}}
  }
  // ---- vẽ ----
  veDat(c,toi=1){for(const d of this.dau){const p=chieu(d.x,0,d.z);c.save();c.translate(p.x,p.y);c.scale(1,sd);c.rotate(-d.q);c.globalAlpha=d.a*Math.min(1,(7-d.t)/3)*toi;c.fillStyle='#4a3a28';c.beginPath();c.ellipse(0,0,2.6,6.4,0,0,6.3);c.fill();c.restore();}
    for(const l of this.la)if(l.y<=.01)this.veLa(c,l,toi);}
  veLa(c,l,toi){const p=chieu(l.x,l.y,l.z);if(l.y>.02){c.globalAlpha=.16;c.fillStyle='#16201c';const g=chieu(l.x,0,l.z);c.beginPath();c.ellipse(g.x,g.y,2.4,1.1,0,0,6.3);c.fill();}
    c.save();c.translate(p.x,p.y);c.rotate(l.q);c.scale(1,.45+.35*Math.abs(Math.sin(l.q*1.7)));c.globalAlpha=.8;c.fillStyle=toi<.6?(l.c<.6?'#8f98a8':'#747f92'):l.c<.62?'#ddd0bb':l.c<.85?'#d9aa9a':'#a98f4e';c.beginPath();c.ellipse(0,0,2.5*l.s,1.5*l.s,0,0,6.3);c.fill();c.restore();}
  veTren(c,toi=1){for(const l of this.la)if(l.y>.01)this.veLa(c,l,toi);c.globalAlpha=1;
    for(const p of this.hat){const u=p.t/p.l,q=chieu(p.x,p.y,p.z);c.globalAlpha=p.a*(1-u)*(1-u)*toi;const r=(p.r+.20*u)*S*1.5;c.drawImage(khoiBui(),q.x-r,q.y-r*.62,r*2,r*1.24);}c.globalAlpha=1;}
  veChim(c,b,toi=1){const p=chieu(b.x,b.y,b.z),g=chieu(b.x,0,b.z);c.save();c.globalAlpha=Math.max(0,.3-b.y*.12);c.fillStyle='#141c18';c.beginPath();c.ellipse(g.x,g.y,5,2,0,0,6.3);c.fill();
    c.globalAlpha=b.bay?Math.max(0,1-(b.ve-3.5)/1.5):1;c.translate(p.x,p.y);c.scale(b.huong,1);const lum=toi<.6?['#3b3f49','#6c7280']:['#5d4634','#cbb592'];
    if(b.bay){const f=Math.sin(b.t*34);c.fillStyle=lum[0];c.beginPath();c.moveTo(-1,-5);c.quadraticCurveTo(-7,-5-9*f,-11,-4-13*f);c.quadraticCurveTo(-4,-3-3*f,3,-4);c.fill();c.beginPath();c.moveTo(1,-5);c.quadraticCurveTo(2,-6-8*f,-3,-6-13*f);c.quadraticCurveTo(4,-5-4*f,5,-4);c.fill();c.fillStyle=lum[0];c.beginPath();c.ellipse(0,-4,5.6,2.4,-.2,0,6.3);c.fill();}
    else{const mo=b.hop<=0&&Math.sin(b.t*2.3+b.nx)>.75?1:0;c.strokeStyle='#3a2a20';c.lineWidth=.7;c.beginPath();c.moveTo(-.6,-2);c.lineTo(-.9,0);c.moveTo(1,-2);c.lineTo(.8,0);c.stroke();c.fillStyle=lum[0];c.beginPath();c.ellipse(0,-4.2,4.6,2.8,mo?.5:-.25,0,6.3);c.fill();c.beginPath();c.moveTo(-3.4,-4.6);c.lineTo(-9,-3.2-(mo?2.5:0));c.lineTo(-3.4,-2.8);c.fill();c.fillStyle=lum[1];c.beginPath();c.ellipse(1.6,-3.4,2.6,1.9,.3,0,6.3);c.fill();c.fillStyle=lum[0];c.beginPath();c.arc(mo?5.4:3.9,mo?-2.6:-7,2.1,0,6.3);c.fill();c.fillStyle='#d99b3c';c.beginPath();c.moveTo(mo?7:5.7,mo?-2.2:-7.3);c.lineTo(mo?8.6:8,mo?-.9:-6.8);c.lineTo(mo?6.6:5.6,mo?-1.4:-6.3);c.fill();}
    c.restore();}
}
// Vệt kiếm: một nét bút, đậm nhạt theo tay nghề. Phàm nhân gần như không có; Kim Đan chỉ còn một sợi sáng.
const NOI=[[.18,.33],[.70,.97],[1.35,1.55]];
export const VET={pham:{khoang:[[.27,.58],[.92,1.28]],mau:'92,74,52',day:.38,dam:.20,song:.13,kho:.6},khi:{khoang:NOI,mau:'232,243,250',day:.55,dam:.62,song:.17,kho:.35},truc:{khoang:NOI,mau:'250,253,250',day:.72,dam:.80,song:.24,kho:.2},dan:{khoang:[[.50,.86]],mau:'255,246,222',day:.07,dam:.95,song:.62,kho:0}};
export class VetKiem{
  constructor(){this.d=[];this.t=0;}
  them(dt,mui,goc,bat){this.t+=dt;if(bat&&!this.truoc)this.d=[];this.truoc=bat;if(bat)this.d.push({m:mui,g:goc,t:this.t});this.d=this.d.filter(p=>this.t-p.t<.7);}
  ve(c,cap,toi=1){const v=VET[cap],D=this.d.filter(p=>this.t-p.t<v.song);if(D.length<3)return;const T=[],B=[];
    // làm mượt cung bằng Catmull-Rom vì một nhát chỉ dài vài khung hình
    const n=D.length,lay=(i,k)=>D[Math.max(0,Math.min(n-1,i))][k];for(let i=0;i<n-1;i++)for(let s=0;s<5;s++){const u=s/5,f=k=>[0,1,2].map(a=>{const p0=lay(i-1,k)[a],p1=lay(i,k)[a],p2=lay(i+1,k)[a],p3=lay(i+2,k)[a];return .5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u*u*u);});const m=f('m'),g=f('g'),q=(i+u)/(n-1),r=v.day*Math.pow(q,.7);T.push({p:chieu(...m),q});B.push(chieu(m[0]+(g[0]-m[0])*r,m[1]+(g[1]-m[1])*r,m[2]+(g[2]-m[2])*r));}
    c.save();c.globalCompositeOperation='source-over';for(let i=1;i<T.length;i++){const a=v.dam*Math.pow(T[i].q,1.4)*toi;c.fillStyle=`rgba(${v.mau},${a})`;c.beginPath();c.moveTo(T[i-1].p.x,T[i-1].p.y);c.lineTo(T[i].p.x,T[i].p.y);c.lineTo(B[i].x,B[i].y);c.lineTo(B[i-1].x,B[i-1].y);c.fill();}
    // xơ bút khô ở mép trong
    if(v.kho){c.strokeStyle=`rgba(${v.mau},${v.dam*.5})`;c.lineWidth=.8;for(let k=0;k<4;k++){const w=1.08+k*.13;c.setLineDash([9+k*4,5+k*3]);c.lineDashOffset=k*7;c.beginPath();T.forEach((t,i)=>{const x=t.p.x+(B[i].x-t.p.x)*w,y=t.p.y+(B[i].y-t.p.y)*w;i?c.lineTo(x,y):c.moveTo(x,y);});c.globalAlpha=v.kho;c.stroke();}}
    c.restore();}
}
