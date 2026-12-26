// Vẽ atlas lông, đầu, chân và vật thể của Kính Đầm. Tất cả là nét vẽ sinh từ mã, không dùng ảnh ngoài.
// Chạy: node lab/nghich-thien/tools/bake-art.mjs
import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright');
const out=new URL('../art/',import.meta.url);
const browser=await chromium.launch();
const page=await browser.newPage();
const {png,cells}=await page.evaluate(()=>{
  let seed=7;const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a);};
  const S=2048,c=document.createElement('canvas');c.width=S;c.height=S;const g=c.getContext('2d');
  const cells={};
  const cell=(name,x,y,w,h,fn)=>{cells[name]=[x,y,w,h];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);fn(w,h);g.restore();};
  const grey=(v,a=1)=>`rgba(${v},${v},${v},${a})`;
  // Một chiếc lông: gốc bên trái, ngọn bên phải. half(t) là nửa bề rộng, loose là độ tơi ở gốc.
  function feather(w,h,{half,n=170,sweep=.9,loose=.3,splits=2,dark=0,vane=1}){
    const L=w-10,mid=h/2,bend=t=>Math.sin(t*2.6)*h*.035;
    const gaps=Array.from({length:splits},()=>[R(.35,.9),R(.012,.03),R()<.5?-1:1]);
    for(const side of [1,-1]){
      const narrow=side<0?vane:1;
      g.beginPath();g.moveTo(5,mid);
      for(let i=0;i<=60;i++){const t=i/60;g.lineTo(5+t*L*.985,mid+bend(t)+side*half(t)*h*.92*narrow);}
      g.lineTo(5+L*.985,mid+bend(1));g.closePath();
      const base=g.createLinearGradient(0,0,w,0);base.addColorStop(0,grey(150,.0));base.addColorStop(loose,grey(165,.72));base.addColorStop(1,grey(178,.96));
      g.fillStyle=base;g.fill();
      for(let i=0;i<n*2;i++){
        const t=i/(n*2),gap=gaps.find(([at,wide,s])=>s===side&&Math.abs(t-at)<wide);
        if(gap)continue;
        const x=5+t*L*.96,y=mid+bend(t),len=half(Math.min(1,t+.05))*h*narrow*R(.94,1.05);
        const ang=sweep*(1-.45*t),dx=len*Math.cos(ang)*1.25,dy=side*len;
        const shade=(side>0?R(150,205):R(196,250))-dark*60*t;
        g.strokeStyle=grey(Math.round(shade),t<loose?R(.12,.5):R(.5,.95));
        g.lineWidth=R(.7,1.9);
        g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.35,y+dy*.72,Math.min(w-2,x+dx),y+dy);g.stroke();
      }
    }
    for(let i=0;i<26;i++){const x=R(4,w*loose),s=R()<.5?-1:1;g.strokeStyle=grey(230,R(.1,.35));g.lineWidth=.8;
      g.beginPath();g.moveTo(x,mid);g.quadraticCurveTo(x+R(4,16),mid+s*h*R(.1,.3),x+R(8,34),mid+s*h*R(.2,.46));g.stroke();}
    g.strokeStyle=grey(252,.9);g.lineWidth=Math.max(1.4,h*.02);g.beginPath();g.moveTo(3,mid);
    for(let i=0;i<=30;i++){const t=i/30;g.lineTo(3+t*L*.97,mid+bend(t));}g.stroke();
    g.strokeStyle=grey(90,.35);g.lineWidth=1;g.beginPath();g.moveTo(3,mid+h*.014);
    for(let i=0;i<=30;i++){const t=i/30;g.lineTo(3+t*L*.97,mid+bend(t)+h*.018);}g.stroke();
  }
  const round=t=>.46*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(t,.62))),.55)*(t>.97?.7:1);
  const lance=t=>.44*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(t,.8))),.6);
  const blade=t=>.45*Math.min(1,t*5)*(t>.80?Math.sqrt(Math.max(0,1-Math.pow((t-.80)/.2,2))):1)*(.82+.18*t);
  cell('contourA',0,0,256,150,(w,h)=>feather(w,h,{half:round,loose:.42,splits:1,n:130}));
  cell('contourB',256,0,256,150,(w,h)=>feather(w,h,{half:t=>round(t)*(.9+.1*Math.sin(t*9)),loose:.36,splits:3,n:130}));
  cell('covert',512,0,320,120,(w,h)=>feather(w,h,{half:t=>blade(t)*.98,loose:.24,splits:1,n:170}));
  cell('lance',832,0,420,90,(w,h)=>feather(w,h,{half:lance,loose:.2,splits:2,n:200,sweep:.6}));
  cell('primary',0,160,820,110,(w,h)=>feather(w,h,{half:blade,loose:.12,splits:3,n:330,sweep:.75,vane:.55}));
  cell('secondary',820,160,620,130,(w,h)=>feather(w,h,{half:blade,loose:.14,splits:2,n:260,sweep:.8,vane:.8}));
  cell('plume',0,290,700,80,(w,h)=>{ // lông mao: sợi dài mảnh, thưa
    for(let i=0;i<64;i++){const y0=h/2+R(-2,2),end=R(-.40,.40)*h,x1=w*R(.45,.985);g.strokeStyle=grey(Math.round(R(190,255)),R(.25,.8));g.lineWidth=R(.7,1.8);
      g.beginPath();g.moveTo(2,y0);g.bezierCurveTo(w*.25,y0+end*.1,x1*.7,h/2+end*.5,x1,h/2+end);g.stroke();}
  });
  cell('down',700,300,200,200,(w,h)=>{for(let i=0;i<420;i++){const a=R(Math.PI*2),r0=R(8,40),r1=r0+R(16,54),b=a+R(-.5,.5);
    g.strokeStyle=grey(Math.round(R(180,255)),R(.10,.42));g.lineWidth=R(.7,1.5);g.beginPath();g.moveTo(w/2+Math.cos(a)*r0*.5,h/2+Math.sin(a)*r0*.5);
    g.quadraticCurveTo(w/2+Math.cos(a)*r1*.6,h/2+Math.sin(a)*r1*.6,w/2+Math.cos(b)*r1,h/2+Math.sin(b)*r1);g.stroke();}});

  // Đầu và mỏ, quay phải. Gáy ở (40,120), chóp mỏ ở (630,128).
  cell('head',0,380,660,230,()=>{
    const bill=(top)=>{g.beginPath();
      if(top){g.moveTo(196,84);g.bezierCurveTo(260,84,330,98,430,111);g.bezierCurveTo(520,121,590,126,632,129);g.bezierCurveTo(560,131,420,131,300,131);g.lineTo(190,130);}
      else{g.moveTo(190,130);g.lineTo(300,132);g.bezierCurveTo(430,133,560,132,630,130);g.bezierCurveTo(560,139,430,150,330,155);g.bezierCurveTo(270,158,220,158,186,152);}
      g.closePath();};
    for(const top of [false,true]){bill(top);const gr=g.createLinearGradient(0,top?86:131,0,top?132:158);
      if(top){gr.addColorStop(0,'#cfd3cc');gr.addColorStop(.35,'#8d9692');gr.addColorStop(1,'#39423f');}else{gr.addColorStop(0,'#59605a');gr.addColorStop(.5,'#8a8b78');gr.addColorStop(1,'#33392f');}
      g.fillStyle=gr;g.fill();g.save();bill(top);g.clip();
      for(let i=0;i<150;i++){const x=R(190,600),y=R(84,158);g.strokeStyle=R()<.5?grey(255,R(.03,.15)):grey(10,R(.04,.2));g.lineWidth=R(.6,1.8);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40,y+R(0,5),x+R(60,150),y+(129-y)*R(.1,.4));g.stroke();}
      const ink=g.createLinearGradient(430,0,632,0);ink.addColorStop(0,'rgba(12,16,18,0)');ink.addColorStop(1,'rgba(8,11,13,.92)');g.fillStyle=ink;g.fillRect(400,60,240,120);g.restore();}
    g.strokeStyle='rgba(8,10,10,.85)';g.lineWidth=2.4;g.beginPath();g.moveTo(176,131);g.bezierCurveTo(260,136,440,132,628,130);g.stroke();
    g.strokeStyle='rgba(10,12,12,.7)';g.lineWidth=3;g.beginPath();g.moveTo(232,104);g.lineTo(286,113);g.stroke();
    // hộp sọ
    const skull=()=>{g.beginPath();g.moveTo(22,118);g.bezierCurveTo(30,72,82,50,132,54);g.bezierCurveTo(172,57,196,74,214,92);g.bezierCurveTo(222,110,218,136,196,152);g.bezierCurveTo(160,176,92,182,48,170);g.bezierCurveTo(24,160,18,140,22,118);g.closePath();};
    skull();const sk=g.createLinearGradient(60,50,120,180);sk.addColorStop(0,'#f4f3ec');sk.addColorStop(.55,'#cfd4d2');sk.addColorStop(1,'#7f8a8d');g.fillStyle=sk;g.fill();
    g.save();skull();g.clip();
    for(let i=0;i<900;i++){const x=R(20,215),y=R(48,184),f=1-(x-20)/200;const v=Math.round(R(170,255)-(y-50)*.55);
      g.strokeStyle=grey(v,R(.15,.55));g.lineWidth=R(.7,1.7);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-12,y+(y-112)*.05,x-R(14,34),y+(y-112)*.10*f+R(-2,3));g.stroke();}
    g.restore();
    // nét mực qua mắt: một nét bút, đậm ở khóe rồi xước về gáy
    for(let i=0;i<150;i++){const o=R(-1,1);g.strokeStyle=`rgba(14,18,22,${R(.25,.85)})`;g.lineWidth=R(1,3.4)*(1-Math.abs(o)*.4);
      g.beginPath();g.moveTo(R(176,216),108+o*4);g.bezierCurveTo(160,92+o*9,110,82+o*14,R(8,64),88+o*20);g.stroke();}
    // mắt
    g.fillStyle='#0c0f10';g.beginPath();g.ellipse(166,103,17,14.5,-.08,0,7);g.fill();
    const ir=g.createRadialGradient(166,101,3,166,103,13);ir.addColorStop(0,'#fff6d8');ir.addColorStop(.55,'#e9c878');ir.addColorStop(1,'#8c6a2c');g.fillStyle=ir;g.beginPath();g.ellipse(166,103,12.6,11.4,0,0,7);g.fill();
    g.fillStyle='#050607';g.beginPath();g.arc(168,103,5.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(171,98.5,2.3,0,7);g.fill();
    g.strokeStyle='rgba(6,8,9,.95)';g.lineWidth=4;g.beginPath();g.moveTo(146,98);g.quadraticCurveTo(166,84,189,101);g.stroke();
  });
  cell('eyelid',670,510,60,50,(w,h)=>{g.fillStyle='#b9bfbe';g.beginPath();g.ellipse(30,25,19,16,0,0,7);g.fill();g.strokeStyle='#14181b';g.lineWidth=4;g.beginPath();g.moveTo(11,28);g.quadraticCurveTo(30,40,50,28);g.stroke();
    for(let i=0;i<40;i++){g.strokeStyle=grey(R()<.5?230:110,.3);g.lineWidth=1;const y=R(12,34);g.beginPath();g.moveTo(14,y);g.quadraticCurveTo(30,y+5,46,y);g.stroke();}});
  // Ống chân: vảy ngang, sáng ở sống trước
  cell('shin',0,620,420,56,(w,h)=>{const gr=g.createLinearGradient(0,4,0,h-4);gr.addColorStop(0,'#1b2022');gr.addColorStop(.32,'#737a70');gr.addColorStop(.5,'#a9aa94');gr.addColorStop(.75,'#4c524c');gr.addColorStop(1,'#12171a');
    g.fillStyle=gr;g.fillRect(2,8,w-4,h-16);for(let x=4;x<w;x+=R(8,13)){g.strokeStyle='rgba(12,15,15,.62)';g.lineWidth=R(1.4,2.6);g.beginPath();g.moveTo(x,9);g.quadraticCurveTo(x+7,h/2,x,h-9);g.stroke();
      g.strokeStyle='rgba(230,232,210,.30)';g.lineWidth=1.3;g.beginPath();g.moveTo(x+3,16);g.quadraticCurveTo(x+9,h/2,x+3,h-18);g.stroke();}});
  cell('joint',430,620,72,72,(w,h)=>{const gr=g.createRadialGradient(30,28,4,36,36,32);gr.addColorStop(0,'#b7b79f');gr.addColorStop(.6,'#5b625a');gr.addColorStop(1,'rgba(16,20,22,.95)');g.fillStyle=gr;g.beginPath();g.ellipse(36,36,31,27,0,0,7);g.fill();
    for(let i=0;i<30;i++){g.strokeStyle='rgba(10,13,13,.35)';g.lineWidth=1.4;g.beginPath();g.arc(36+R(-14,14),36+R(-14,14),R(5,14),R(6),R(6)+1.4);g.stroke();}});
  cell('foot',510,615,340,130,()=>{ // ngón dài xòe, cổ chân ở (120,26)
    const toe=(x1,y1,x2,y2,wide)=>{for(let k=0;k<3;k++){g.strokeStyle=['#14191b','#646b60','#a7a88f'][k];g.lineWidth=wide*[1,.68,.24][k];g.lineCap='round';g.beginPath();g.moveTo(120,28-k);g.quadraticCurveTo(x1,y1-k,x2,y2-k);g.stroke();}
      g.strokeStyle='#0a0c0d';g.lineWidth=wide*.42;g.beginPath();g.moveTo(x2,y2);g.lineTo(x2+Math.sign(x2-120)*14,y2+7);g.stroke();};
    toe(70,50,16,74,15);toe(190,40,318,66,17);toe(180,64,262,104,17);toe(120,70,132,112,16);});
  const soft=(name,x,y,s,stops)=>cell(name,x,y,s,s,()=>{const gr=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);for(const [o,a] of stops)gr.addColorStop(o,grey(255,a));g.fillStyle=gr;g.fillRect(0,0,s,s);});
  soft('glow',0,700,128,[[0,1],[.2,.6],[.5,.18],[1,0]]);
  soft('blob',130,700,128,[[0,1],[.45,.8],[.8,.22],[1,0]]);
  cell('white',262,702,20,20,(w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);});
  // Khói: nhiều chùm nhỏ chồng lên nhau, mép tan
  for(let k=0;k<3;k++)cell('puff'+k,(k*330),840,320,320,(w,h)=>{for(let i=0;i<110;i++){const a=R(6.283),r=R(1)*R(1)*112+R(10),s=R(16,64),x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r*.8;
    const gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,grey(255,.085));gr.addColorStop(1,grey(255,0));g.fillStyle=gr;g.fillRect(0,0,w,h);}});
  cell('streak',0,1170,512,40,(w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,grey(255,0));gr.addColorStop(.75,grey(255,.8));gr.addColorStop(1,grey(255,0));g.fillStyle=gr;
    g.beginPath();g.moveTo(0,h/2);g.quadraticCurveTo(w*.7,0,w,h/2);g.quadraticCurveTo(w*.7,h,0,h/2);g.fill();});
  cell('splash',990,840,260,320,(w,h)=>{for(let i=0;i<260;i++){const a=R(-1,1),y=R(1),x=w/2+a*Math.pow(y,1.3)*w*.42,hh=h-6-y*h*.92*(1-Math.abs(a)*.5);g.strokeStyle=grey(255,R(.06,.4)*(1-y*.6));g.lineWidth=R(1,5)*(1-y*.6);
    g.beginPath();g.moveTo(w/2+a*w*.08,h-4);g.quadraticCurveTo(w/2+a*w*.12,h-y*h*.5,x,hh);g.stroke();if(R()<.5){g.fillStyle=grey(255,R(.3,.85));g.beginPath();g.ellipse(x+R(-10,10),hh-R(0,20),R(1,3),R(1.5,5),0,0,7);g.fill();}}});
  cell('slash',520,1170,420,240,(w,h)=>{for(let i=0;i<90;i++){const o=i/90;g.strokeStyle=grey(255,.02+.10*Math.pow(1-Math.abs(o-.3),4));g.lineWidth=1+3*(1-o);g.beginPath();g.ellipse(w*.42,h*.98,w*.52-o*46,h*.86-o*52,0,Math.PI*1.08,Math.PI*1.94);g.stroke();}});
  // Sậy: ba bụi khác nhau, vẽ tối, ngả bạc ở ngọn
  for(let k=0;k<3;k++)cell('reed'+k,k*270,1420,264,420,(w,h)=>{const n=[24,17,12][k];for(let i=0;i<n;i++){const x=w/2+R(-34,34),tip=x+R(-84,84),top=R(16,h*.55),lean=(tip-x)*.35;
    const v=Math.round(R(60,135));const gr=g.createLinearGradient(0,h,0,top);gr.addColorStop(0,`rgb(${v*.32|0},${v*.40|0},${v*.40|0})`);gr.addColorStop(1,`rgb(${v},${v*1.06|0},${v*.98|0})`);
    g.fillStyle=gr;const ww=R(2.2,5);g.beginPath();g.moveTo(x-ww/2,h);g.quadraticCurveTo(x+lean-ww/2,h*.5,tip,top);g.quadraticCurveTo(x+lean+ww/2,h*.5,x+ww/2,h);g.fill();
    if(i%4===0){const tx=x+(tip-x)*.86,ty=top+10;g.save();g.translate(tx,ty);g.rotate((tip-x)/260);for(let j=0;j<70;j++){g.strokeStyle=`rgba(${R(120,205)|0},${R(118,190)|0},${R(105,160)|0},${R(.2,.65)})`;g.lineWidth=1.1;const yy=R(-30,46);g.beginPath();g.moveTo(0,yy);g.quadraticCurveTo(R(-8,8),yy-10,R(-17,17),yy-R(4,22));g.stroke();}g.restore();}}});
  cell('cone',960,1180,90,110,(w,h)=>{for(let r=0;r<9;r++){const y=18+r*9.5,ww=36*Math.sin((r+1.4)/10.4*Math.PI);for(let i=-3;i<=3;i++){const x=w/2+i*ww/3;const v=R(60,120);g.fillStyle=`rgb(${v*1.15|0},${v*.86|0},${v*.62|0})`;g.strokeStyle='rgba(18,12,8,.8)';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y,8.5,8,0,0,7);g.fill();g.stroke();}}});
  cell('bamboo',1060,1180,560,76,(w,h)=>{const gr=g.createLinearGradient(0,6,0,h-6);gr.addColorStop(0,'#40503a');gr.addColorStop(.3,'#a7b27a');gr.addColorStop(.5,'#8d9a62');gr.addColorStop(1,'#232e22');g.fillStyle=gr;g.beginPath();g.moveTo(8,10);g.lineTo(w-52,10);g.lineTo(w-6,h-12);g.lineTo(8,h-10);g.closePath();g.fill();
    g.save();g.clip();for(let i=0;i<140;i++){g.strokeStyle=R()<.5?'rgba(20,26,14,.18)':'rgba(230,235,180,.12)';g.lineWidth=R(.7,2);const y=R(8,h-8),x=R(0,w);g.beginPath();g.moveTo(x,y);g.lineTo(x+R(40,160),y+R(-1,1));g.stroke();}g.restore();
    for(const x of [120,290,440]){g.fillStyle='#1f281c';g.fillRect(x,7,5,h-14);g.fillStyle='#b9c08c';g.fillRect(x+5,8,5,h-17);}});
  cell('leafbit',1060,1270,80,40,(w,h)=>{g.fillStyle='#cfd2bd';g.beginPath();g.moveTo(4,20);g.quadraticCurveTo(40,-4,76,20);g.quadraticCurveTo(40,38,4,20);g.fill();g.strokeStyle='#7b7f66';g.beginPath();g.moveTo(4,20);g.lineTo(76,20);g.stroke();});
  // Bóng khổng lồ: chỉ có mép tan, không có chi tiết
  // Bóng của kẻ lướt trên cao, nhìn từ dưới lên: cánh có ngón lông, cổ rụt, chân duỗi sau. Đầu hướng xuống dưới ô.
  cell('vast',820,1420,1220,620,(w,h)=>{g.filter='blur(5px)';g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap='round';const cx=w/2;
    const side=k=>{const X=v=>cx+v*k;g.beginPath();g.moveTo(X(0),250);g.bezierCurveTo(X(90),232,X(150),322,X(262),330);g.bezierCurveTo(X(350),334,X(420),300,X(470),262);
      const tips=[[592,300,470,246],[598,236,462,214],[578,176,440,186],[536,128,408,166],[480,98,372,150]];
      for(const [tx,ty,bx,by] of tips){g.quadraticCurveTo(X((tx+bx)/2+20),ty+10,X(tx),ty);g.quadraticCurveTo(X((tx+bx)/2),ty-4,X(bx),by);}
      for(let i=0;i<9;i++){const x=350-i*36;g.quadraticCurveTo(X(x+4),118+i*4,X(x-14),124+i*5+(i%2)*6);}
      g.lineTo(X(0),190);g.closePath();g.fill();};
    side(1);side(-1);
    g.beginPath();g.ellipse(cx,262,46,104,0,0,7);g.fill();
    g.beginPath();g.moveTo(cx-44,330);g.bezierCurveTo(cx-56,400,cx-24,430,cx-13,452);g.lineTo(cx,590);g.lineTo(cx+13,452);g.bezierCurveTo(cx+24,430,cx+56,400,cx+44,330);g.fill();
    g.lineWidth=11;for(const k of [-1,1]){g.beginPath();g.moveTo(cx+k*12,190);g.lineTo(cx+k*9,52);g.lineTo(cx+k*15,14);g.stroke();}
    g.filter='none';});
  return {png:c.toDataURL('image/png'),cells};
});
await browser.close();
await writeFile(new URL('atlas.png',out),Buffer.from(png.split(',')[1],'base64'));
await writeFile(new URL('../ui/atlas-cells.js',import.meta.url),'// Sinh bởi tools/bake-art.mjs\nexport const ATLAS=2048;\nexport const cells='+JSON.stringify(cells)+';\n');
console.log('atlas',Object.keys(cells).length,'ô');
