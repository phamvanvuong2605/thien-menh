// Hạt: lá, cánh hoa, bụi nước, vệt gió, khói, tia lửa, vòng khí. Bản tranh hạt được vẽ một lần lúc mở.
export const O={cham:[0,0,128,128],la:[128,0,128,128],hoa:[256,0,128,128],vet:[384,0,256,64],vong:[640,0,256,256],giot:[384,64,64,64],lua:[448,64,64,64],khoi:[0,128,256,256],chem:[256,128,384,384],chemd:[640,256,384,256],cot:[896,0,128,256],kiem:[0,512,768,128]};
export function tranhHat(){
  const c=document.createElement('canvas');c.width=1024;c.height=640;const g=c.getContext('2d',{willReadFrequently:true});
  const tam=(x,y,r,st)=>{const q=g.createRadialGradient(x,y,0,x,y,r);st.forEach(([o,m])=>q.addColorStop(o,m));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);};
  // thanh kiếm cũ: mũi ở bên trái, chuôi ở bên phải
  g.save();g.translate(0,576);let k=g.createLinearGradient(0,-15,0,15);k.addColorStop(0,'#f6fbff');k.addColorStop(.46,'#c9d8e0');k.addColorStop(.5,'#5f7682');k.addColorStop(.56,'#90a6b2');k.addColorStop(1,'#d8e6ec');
  g.fillStyle=k;g.beginPath();g.moveTo(4,0);g.quadraticCurveTo(40,-13,86,-14);g.lineTo(520,-17);g.lineTo(520,17);g.lineTo(86,14);g.quadraticCurveTo(40,13,4,0);g.fill();
  g.strokeStyle='rgba(38,54,62,.55)';g.lineWidth=2;g.beginPath();g.moveTo(30,0);g.lineTo(516,0);g.stroke();g.fillStyle='rgba(50,62,58,.32)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(130+i*43,(i%2?6:-7),14+i%3*6,2.6,0,0,7);g.fill();}
  k=g.createLinearGradient(0,-48,0,48);k.addColorStop(0,'#6d5226');k.addColorStop(.3,'#e2bf72');k.addColorStop(.5,'#9a763a');k.addColorStop(.72,'#d9b566');k.addColorStop(1,'#57401c');g.fillStyle=k;
  g.beginPath();g.moveTo(516,-20);g.bezierCurveTo(526,-54,556,-50,566,-34);g.quadraticCurveTo(548,-22,552,0);g.quadraticCurveTo(548,22,566,34);g.bezierCurveTo(556,50,526,54,516,20);g.closePath();g.fill();g.strokeStyle='#3a2a12';g.lineWidth=2.5;g.stroke();
  k=g.createLinearGradient(0,-15,0,15);k.addColorStop(0,'#2a1714');k.addColorStop(.35,'#7c3a2e');k.addColorStop(1,'#1c0f0e');g.fillStyle=k;g.fillRect(552,-14,162,28);g.strokeStyle='rgba(222,170,120,.55)';g.lineWidth=3;for(let i=0;i<8;i++){g.beginPath();g.moveTo(560+i*19,-14);g.lineTo(574+i*19,14);g.moveTo(574+i*19,-14);g.lineTo(560+i*19,14);g.stroke();}
  k=g.createLinearGradient(0,-22,0,22);k.addColorStop(0,'#f0d088');k.addColorStop(1,'#6a4c20');g.fillStyle=k;g.beginPath();g.ellipse(732,0,24,20,0,0,7);g.fill();g.strokeStyle='#3a2a12';g.stroke();g.restore();
  tam(64,64,64,[[0,'rgba(255,255,255,1)'],[.25,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);
  g.save();g.translate(192,64);g.rotate(-.5);g.scale(.8,.62);let q=g.createLinearGradient(-50,0,50,0);q.addColorStop(0,'#8a7a3a');q.addColorStop(.5,'#c9b45c');q.addColorStop(1,'#7f8f45');g.fillStyle=q;g.beginPath();g.moveTo(-54,0);g.quadraticCurveTo(-8,-26,54,-2);g.quadraticCurveTo(-8,20,-54,0);g.fill();g.strokeStyle='rgba(60,50,20,.6)';g.lineWidth=2;g.beginPath();g.moveTo(-54,0);g.lineTo(48,-2);g.stroke();g.restore();
  g.save();g.translate(320,64);q=g.createRadialGradient(-10,10,4,0,0,50);q.addColorStop(0,'#fff6f2');q.addColorStop(1,'#f0c4c0');g.fillStyle=q;g.beginPath();g.moveTo(0,48);g.bezierCurveTo(-52,16,-40,-42,-6,-44);g.lineTo(0,-32);g.lineTo(6,-44);g.bezierCurveTo(40,-42,52,16,0,48);g.fill();g.restore();
  g.save();g.translate(384,32);q=g.createLinearGradient(0,0,256,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.6,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');for(let i=0;i<14;i++){g.globalAlpha=.10;g.fillStyle=q;const h=1+i*1.7;g.beginPath();g.ellipse(128,0,126,h,0,0,7);g.fill();}g.restore();
  g.lineCap='round';for(let i=0;i<16;i++){g.strokeStyle=`rgba(255,255,255,${.05+.05*(1-Math.abs(i-8)/8)})`;g.lineWidth=2+Math.abs(8-i)*2.4;g.beginPath();g.arc(768,128,106,0,7);g.stroke();}
  tam(416,96,30,[[0,'rgba(255,255,255,1)'],[.5,'rgba(255,255,255,.8)'],[.8,'rgba(255,255,255,.12)'],[1,'rgba(255,255,255,0)']]);tam(480,96,30,[[0,'rgba(255,255,255,1)'],[.15,'rgba(255,255,255,.8)'],[1,'rgba(255,255,255,0)']]);
  let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<70;i++){const a=r()*7,d=r()*62,x=128+Math.cos(a)*d,y=256+Math.sin(a)*d*.8,R=22+r()*34;tam(x,y,R,[[0,`rgba(255,255,255,${.05+r()*.07})`],[1,'rgba(255,255,255,0)']]);}
  // vệt kiếm: lưỡi liềm sáng ở mép ngoài, tan dần vào trong và về đuôi
  const im=g.getImageData(256,128,384,384),d=im.data;for(let y=0;y<384;y++)for(let x=0;x<384;x++){const u=(x-192)/184,v=(y-192)/184,R=Math.hypot(u,v),A=Math.atan2(v,u);const goc=(A+2.3)/3.9;if(goc<0||goc>1||R>1)continue;const day=.30*Math.sin(Math.PI*Math.min(1,goc*1.02))**.7*(.35+.65*goc);const k=(R-(1-day))/Math.max(day,1e-3);if(k<0)continue;const soi=.72+.28*Math.sin(R*90+A*3);const a=Math.pow(k,1.7)*Math.min(1,(1-R)*46)*Math.pow(goc,.55)*Math.min(1,(1-goc)*9)*soi;const i=(y*384+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=Math.min(255,a*255);}g.putImageData(im,256,128);
  // vệt đâm dài
  const i2=g.getImageData(640,256,384,256),e=i2.data;for(let y=0;y<256;y++)for(let x=0;x<384;x++){const u=x/384,v=Math.abs(y-128)/128,w=.42*Math.sin(Math.PI*u**1.6)**1.1;const a=Math.max(0,1-v/Math.max(w,1e-3))**1.3*u;const i=(y*384+x)*4;e[i]=e[i+1]=e[i+2]=255;e[i+3]=Math.min(255,a*255);}g.putImageData(i2,640,256);
  q=g.createLinearGradient(896,0,1024,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(896,0,128,256);
  return c;
}
export function taoHat(max=900){
  const ds=[];let s=77;const r=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;
  const h={ds,r,
    them(o){if(ds.length>=max)ds.shift();ds.push({t:0,song:1,co:10,mo:1,vx:0,vy:0,g:0,can:0,xoay:0,vx2:0,quay:0,mau:[1,1,1],cong:0,loai:'cham',no:0,lop:1,...o});},
    chum(n,f){for(let i=0;i<n;i++)h.them(f(i,r));},
    buoc(dt,gio){for(const p of ds){p.t+=dt;const k=Math.exp(-p.can*dt);p.vx*=k;p.vy=p.vy*k-p.g*dt;if(p.theoGio){const g=gio(p.x,p.y);p.vx+=(g.x*p.theoGio-p.vx)*Math.min(1,dt*2.2);p.vy+=(g.y*p.theoGio+Math.sin(p.t*2.1+p.pha)*16-p.vy)*Math.min(1,dt*.8);}p.x+=p.vx*dt;p.y+=p.vy*dt;p.xoay+=p.quay*dt;}for(let i=ds.length-1;i>=0;i--)if(ds[i].t>ds[i].song)ds.splice(i,1);},
    ve(b,T,cam,lop){for(const p of ds){if(p.lop!==lop)continue;const k=p.t/p.song,mo=p.mo*Math.min(1,p.t/(p.vao||.06))*(1-k)**(p.tan||1),c=O[p.loai],co=p.co*(1+p.no*k)*cam.k,x=cam.X(p.x),y=cam.Y(p.y);if(x<-300||x>cam.W+300||y<-300||y>cam.H+300)continue;b.khung(T,[...c,c[2]/2,c[3]/2],x,y,co/c[2],{xoay:p.xoay,mau:p.mau,mo,cong:p.cong,dan:p.dan||1});}}
  };return h;
}
