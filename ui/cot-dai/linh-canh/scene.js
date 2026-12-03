// MD3a.1 · Linh Cảnh: cảnh Cốt Đài sống theo giờ thật.
// Lớp vẽ (từ xa đến gần): trời theo giờ → núi, lầu, thác, sương → chòm Long Cốt → xà treo Giáp Cốt Lục
// → Thiên Bàn mười hai canh giờ → đài đá, đỉnh lửa, đèn đá → mảnh xương WebGL → hạt và ấn "卜".
// Hình đều là thủ tục, chờ tranh nền của ChatGPT theo đặc tả trong PROGRESS.md (mục MD3a.1).
import {hash,random} from '../../../game/cot-dai.js';
import {SHICHEN,TAU,dialAngle,shichenOf,trueWindow} from '../../../game/cot-dai-sky.js';
import {Particles,paintBone} from '../altar.js';
import {buildMaps,MAP_H,MAP_W,UNIT,slotOf} from './maps.js';
import {createBoneGL} from './bone-gl.js';

// --- Bảng màu theo giờ ---
const KEYS=[
  {h:0,top:'#040814',mid:'#0b1630',bot:'#16233f',mist:'#26385a',far:'#0d1a30',near:'#08111f',light:[.56,.66,.98],li:.55,amb:[.10,.12,.22],sun:0,night:1},
  {h:4.6,top:'#060b1c',mid:'#141d40',bot:'#2a2b52',mist:'#3a4068',far:'#141d36',near:'#0a1224',light:[.6,.62,.9],li:.4,amb:[.12,.12,.22],sun:0,night:.9},
  {h:5.8,top:'#1a2453',mid:'#7b5c86',bot:'#f0a27a',mist:'#c99aa0',far:'#4a4a6e',near:'#1f2440',light:[1,.68,.5],li:.75,amb:[.25,.2,.26],sun:.6,night:.25},
  {h:8,top:'#2d6fa4',mid:'#7fb3c9',bot:'#d6ece4',mist:'#b6d4cc',far:'#6f97a0',near:'#2d4c4c',light:[1,.95,.84],li:1.05,amb:[.34,.36,.38],sun:1,night:0},
  {h:12.5,top:'#256aa6',mid:'#6fb0cf',bot:'#cbe9e2',mist:'#b3d8d0',far:'#6a95a2',near:'#29494a',light:[1,.98,.92],li:1.12,amb:[.36,.38,.4],sun:1,night:0},
  {h:16.5,top:'#2e5e94',mid:'#8aa6b8',bot:'#f0d29c',mist:'#d8c2a0',far:'#6b7f8e',near:'#2a3c42',light:[1,.86,.62],li:1,amb:[.32,.3,.3],sun:.95,night:0},
  {h:18,top:'#26285a',mid:'#8a4f6c',bot:'#f39a4c',mist:'#c98670',far:'#4d3f5e',near:'#1d1c32',light:[1,.6,.3],li:.85,amb:[.26,.2,.24],sun:.6,night:.2},
  {h:19.4,top:'#0b1434',mid:'#2b2f5f',bot:'#5b4b78',mist:'#4b4f78',far:'#1c2240',near:'#0c1224',light:[.6,.62,.95],li:.5,amb:[.13,.13,.24],sun:0,night:.8},
  {h:24,top:'#040814',mid:'#0b1630',bot:'#16233f',mist:'#26385a',far:'#0d1a30',near:'#08111f',light:[.56,.66,.98],li:.55,amb:[.10,.12,.22],sun:0,night:1},
];
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mixN=(a,b,k)=>a+(b-a)*k;
const mixC=(a,b,k)=>{const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(mixN(v,B[i],k))).join(',')+')';};
export function tone(hour){
  const h=((hour%24)+24)%24;
  let i=0;while(KEYS[i+1].h<h)i++;
  const a=KEYS[i],b=KEYS[i+1],k=(h-a.h)/(b.h-a.h);
  const out={};
  for(const key of Object.keys(a)){
    if(key==='h')continue;
    out[key]=typeof a[key]==='string'?mixC(a[key],b[key],k):Array.isArray(a[key])?a[key].map((v,j)=>mixN(v,b[key][j],k)):mixN(a[key],b[key],k);
  }
  return out;
}
const ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
const rgba=(rgb,a)=>{const m=rgb.match(/\d+/g);return `rgba(${m[0]},${m[1]},${m[2]},${a})`;};

// --- Bố cục: vùng sân khấu chừa chỗ cho Linh Quyển ---
export function layout(w,h,panel){
  const narrow=w<760;
  const stage=narrow?{x:0,y:0,w,h:Math.max(260,h-(panel?.h??0))}:{x:0,y:0,w:Math.max(320,w-(panel?.w??0)),h};
  const top=stage.y+(narrow?92:60);
  // dải chuông Giáp Cốt dưới xà
  const n=7;
  const chimeH=narrow?34:Math.max(40,Math.min(62,stage.h*0.07));
  const chimeLen=narrow?10:16;
  const band=chimeLen+chimeH+(narrow?14:20)+Math.abs(n-1)/2*(narrow?2:3);
  // Thiên Bàn: trên ~1.32R (chữ canh giờ), dưới ~1.42R (đài) + HUD
  const room=stage.h-top-band-(narrow?40:96);
  const R=Math.max(60,Math.min(stage.w*(narrow?0.36:0.31),room/2.78));
  const cx=stage.x+stage.w/2,cy=top+band+R*1.34;
  const S=R*1.16;
  const dais={cx,cy:cy+R*0.62,W:Math.min(stage.w*0.92,R*2.25)};
  const spread=Math.min(stage.w*0.9,Math.max(R*3.1,stage.w*0.7));
  const chimes=Array.from({length:n},(_,i)=>{
    const x=cx-spread/2+spread*(i+0.5)/n,len=chimeLen+Math.abs(i-(n-1)/2)*(narrow?2:3);
    return {x,y:top,len,w:chimeH*0.78,h:chimeH};
  });
  const beam={x0:cx-spread/2-14,x1:cx+spread/2+14,y:top-(narrow?6:4)};
  return {w,h,narrow,stage,cx,cy,R,S,dais,chimes,beam,bone:{x:cx,y:cy-R*0.06},hudY:cy+R*1.3};
}

// --- Nền tĩnh theo bảng màu (dựng lại khi đổi kích thước hoặc mỗi ~6 phút) ---
function ridge(ctx,w,y0,amp,seed,color,step){
  const rand=random(seed);
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,ctx.canvas.height);
  let y=y0,v=0;
  const pts=[];
  for(let x=-20;x<=w+20;x+=step){
    v+= (rand()-0.5)*amp*0.5;v*=0.82;
    const peak=Math.pow(Math.abs(Math.sin(x*0.004+seed)),3)*amp*1.4;
    y=y0-peak+v*2+Math.sin(x*0.013+seed*2)*amp*0.18;
    pts.push([x,y]);ctx.lineTo(x,y);
  }
  ctx.lineTo(w+20,ctx.canvas.height);ctx.closePath();ctx.fill();
  return pts;
}
function pagoda(ctx,x,y,s,color){
  ctx.fillStyle=color;
  for(let k=0;k<3;k++){
    const yy=y-k*s*0.55,ww=s*(1-k*0.22);
    ctx.beginPath();ctx.moveTo(x-ww*0.7,yy);ctx.quadraticCurveTo(x-ww*0.3,yy-s*0.08,x,yy-s*0.22);ctx.quadraticCurveTo(x+ww*0.3,yy-s*0.08,x+ww*0.7,yy);ctx.closePath();ctx.fill();
    ctx.fillRect(x-ww*0.32,yy,ww*0.64,s*0.34);
  }
  ctx.fillRect(x-1,y-s*1.5,2,s*0.3);
}
function paintBackdrop(L,T,dpr){
  const c=document.createElement('canvas');c.width=Math.round(L.w*dpr);c.height=Math.round(L.h*dpr);
  const x=c.getContext('2d');x.scale(dpr,dpr);
  const {w,h}=L;
  const g=x.createLinearGradient(0,0,0,h*0.75);
  g.addColorStop(0,T.top);g.addColorStop(0.55,T.mid);g.addColorStop(1,T.bot);
  x.fillStyle=g;x.fillRect(0,0,w,h);
  // mây tầng xa
  const rand=random(7);
  for(let i=0;i<14;i++){
    const cx=rand()*w,cy=h*(0.12+rand()*0.35),rw=w*(0.12+rand()*0.2),rh=rw*0.12;
    const cg=x.createRadialGradient(cx,cy,0,cx,cy,rw);
    cg.addColorStop(0,rgba(T.mist,0.22*(1-T.night*0.5)));cg.addColorStop(1,rgba(T.mist,0));
    x.fillStyle=cg;x.save();x.translate(cx,cy);x.scale(1,rh/rw);x.translate(-cx,-cy);x.beginPath();x.arc(cx,cy,rw,0,TAU);x.fill();x.restore();
  }
  // núi xa → gần, xen sương
  const layers=[[0.5,h*0.12,T.far,0.55],[0.6,h*0.1,T.far,0.8],[0.7,h*0.08,T.near,0.75],[0.8,h*0.06,T.near,1]];
  layers.forEach(([y,amp,col,a],i)=>{
    x.globalAlpha=a;
    const pts=ridge(x,w,h*y,amp,11+i*7,col,6);
    x.globalAlpha=1;
    if(i===1||i===2){
      // lầu gác trên đỉnh
      const top=pts.reduce((m,p)=>p[1]<m[1]&&p[0]>w*0.05&&p[0]<w*0.95?p:m,[0,1e9]);
      pagoda(x,top[0],top[1]+4,h*(0.018+i*0.004),col);
      const second=pts.filter(p=>Math.abs(p[0]-top[0])>w*0.25).reduce((m,p)=>p[1]<m[1]?p:m,[0,1e9]);
      pagoda(x,second[0],second[1]+4,h*(0.014+i*0.004),col);
    }
    if(i===1){
      // thác nước từ khe núi
      const wx=w*0.14,wy=h*0.46;
      const wg=x.createLinearGradient(0,wy,0,h*0.72);
      wg.addColorStop(0,rgba(T.mist,0.0));wg.addColorStop(0.2,rgba(T.mist,0.55));wg.addColorStop(1,rgba(T.mist,0.1));
      x.fillStyle=wg;x.fillRect(wx,wy,w*0.012,h*0.26);
    }
    const mg=x.createLinearGradient(0,h*(y-0.02),0,h*(y+0.12));
    mg.addColorStop(0,rgba(T.mist,0));mg.addColorStop(0.5,rgba(T.mist,0.35));mg.addColorStop(1,rgba(T.mist,0));
    x.fillStyle=mg;x.fillRect(0,h*(y-0.02),w,h*0.14);
  });
  // trúc hai bên
  const bamboo=(bx,dir)=>{
    const rr=random(Math.round(bx));
    for(let k=0;k<3;k++){
      const px=bx+dir*k*w*0.014,lean=dir*(0.02+rr()*0.05);
      x.strokeStyle=rgba(T.near,0.7);x.lineWidth=2+rr()*2.5;
      x.beginPath();x.moveTo(px,h);x.quadraticCurveTo(px+lean*h*0.3,h*0.5,px+lean*h*0.9,-10);x.stroke();
      for(let j=0;j<6;j++){
        const t=0.1+j*0.1,lx=px+lean*h*0.9*t*t,ly=h-(h+10)*t;
        x.fillStyle=rgba(T.near,0.6);
        x.beginPath();x.ellipse(lx+dir*12,ly,18,3,dir*(0.4+rr()*0.4),0,TAU);x.fill();
      }
    }
  };
  bamboo(-10,1);bamboo(w+10,-1);
  return c;
}

// --- Thiên Bàn ---
function paintDial(ctx,L,o){
  const {cx,cy,R}=L,T=o.T;
  ctx.save();
  // nền đĩa ngọc mờ
  const disc=ctx.createRadialGradient(cx,cy,R*0.6,cx,cy,R*1.1);
  disc.addColorStop(0,'rgba(10,30,30,0)');disc.addColorStop(0.75,`rgba(12,40,38,${0.18+T.night*0.15})`);disc.addColorStop(1,'rgba(10,30,30,0)');
  ctx.fillStyle=disc;ctx.beginPath();ctx.arc(cx,cy,R*1.12,0,TAU);ctx.fill();
  // vành đồng
  ctx.lineWidth=Math.max(2,R*0.018);ctx.strokeStyle='rgba(226,196,130,.75)';
  ctx.shadowColor='rgba(255,220,150,.5)';ctx.shadowBlur=R*0.04;
  ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.stroke();
  ctx.shadowBlur=0;ctx.lineWidth=1;ctx.strokeStyle='rgba(226,196,130,.4)';
  ctx.beginPath();ctx.arc(cx,cy,R*0.9,0,TAU);ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,R*1.09,0,TAU);ctx.stroke();
  // vạch 24 giờ và 12 canh
  for(let hh=0;hh<96;hh++){
    const a=dialAngle(hh/4),major=hh%8===4,mid=hh%4===0;
    const r0=R*(major?0.9:mid?0.94:0.97),r1=R;
    ctx.strokeStyle=major?'rgba(240,215,160,.85)':'rgba(226,196,130,.45)';ctx.lineWidth=major?2:1;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke();
  }
  // khung Chân Thời và Triệu tinh
  const now=o.hour,cur=shichenOf(now);
  if(o.omen!=null){
    const win=trueWindow(o.omen),a0=dialAngle(win.from),span=(win.to-win.from)/24*TAU;
    const pulse=o.reduced?1:0.75+Math.sin(o.t*2.4)*0.25;
    ctx.strokeStyle=`rgba(124,240,196,${0.35*pulse})`;ctx.lineWidth=R*0.07;ctx.lineCap='butt';
    ctx.beginPath();ctx.arc(cx,cy,R*0.95,a0,a0+span);ctx.stroke();
    const a=dialAngle(o.omen),sx=cx+Math.cos(a)*R*0.95,sy=cy+Math.sin(a)*R*0.95;
    star(ctx,sx,sy,R*(o.dragging?0.075:0.06),'#9ff5d4',o.t,o.reduced);
  }
  // cung phiên
  for(const arc of o.arcs){
    const a0=dialAngle(arc.from),a1=a0+Math.max(0.004,(arc.to-arc.from)/24*TAU);
    const color=arc.live?'#ffb44a':arc.scorch?'rgba(160,120,80,.7)':arc.trueTime?'#7cf0c4':'#f2e4c0';
    ctx.strokeStyle=color;ctx.lineWidth=R*(arc.live?0.05:0.035);ctx.lineCap='round';
    ctx.shadowColor=color;ctx.shadowBlur=R*(arc.live?0.1:0.04);
    ctx.beginPath();ctx.arc(cx,cy,R*0.85,a0,a1);ctx.stroke();
    if(arc.live&&arc.planned){
      ctx.shadowBlur=0;ctx.setLineDash([3,5]);ctx.lineWidth=R*0.02;ctx.strokeStyle='rgba(255,180,74,.45)';
      ctx.beginPath();ctx.arc(cx,cy,R*0.85,a1,dialAngle(arc.from)+(arc.planned-arc.from)/24*TAU);ctx.stroke();ctx.setLineDash([]);
    }
    ctx.shadowBlur=0;
  }
  // chữ canh giờ
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(const s of SHICHEN){
    const a=dialAngle(s.from+1),on=s===cur;
    const rx=cx+Math.cos(a)*R*1.2,ry=cy+Math.sin(a)*R*1.2;
    ctx.font=`${on?600:400} ${Math.round(R*(on?0.12:0.095))}px "Noto Serif TC","Songti SC",serif`;
    ctx.fillStyle=on?'#ffe6a8':'rgba(236,214,168,.72)';
    if(on){ctx.shadowColor='#ffd27a';ctx.shadowBlur=R*0.06;}
    ctx.fillText(s.glyph,rx,ry);ctx.shadowBlur=0;
    if(!L.narrow||on){
      ctx.font=`${Math.round(R*0.055)}px "Be Vietnam Pro",system-ui,sans-serif`;
      ctx.fillStyle=on?'#ffe6a8':'rgba(236,214,168,.55)';
      ctx.fillText(s.name,rx,ry+R*(on?0.1:0.085));
    }
  }
  // nhật / nguyệt chạy theo giờ thật
  const sa=dialAngle(now),sx=cx+Math.cos(sa)*R,sy=cy+Math.sin(sa)*R;
  const day=T.sun>0.3;
  const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,R*0.22);
  sg.addColorStop(0,day?'rgba(255,240,190,.95)':'rgba(220,230,255,.9)');sg.addColorStop(0.25,day?'rgba(255,200,110,.5)':'rgba(170,190,255,.35)');sg.addColorStop(1,'rgba(255,200,110,0)');
  ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,R*0.22,0,TAU);ctx.fill();
  ctx.fillStyle=day?'#fff3cf':'#e8eeff';ctx.beginPath();ctx.arc(sx,sy,R*0.045,0,TAU);ctx.fill();
  if(!day){ctx.fillStyle='rgba(10,20,40,.85)';ctx.beginPath();ctx.arc(sx+R*0.018,sy-R*0.01,R*0.04,0,TAU);ctx.fill();}
  // kim giờ mảnh
  ctx.strokeStyle='rgba(255,230,170,.25)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(cx+Math.cos(sa)*R*0.3,cy+Math.sin(sa)*R*0.3);ctx.lineTo(cx+Math.cos(sa)*R*0.84,cy+Math.sin(sa)*R*0.84);ctx.stroke();
  if(o.hoverHour!=null){
    const a=dialAngle(o.hoverHour);
    ctx.strokeStyle='rgba(159,245,212,.6)';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*R*0.88,cy+Math.sin(a)*R*0.88);ctx.lineTo(cx+Math.cos(a)*R*1.04,cy+Math.sin(a)*R*1.04);ctx.stroke();
  }
  ctx.restore();
  return {sun:[sx,sy],day};
}
export function star(ctx,x,y,r,color,t,reduced){
  ctx.save();ctx.translate(x,y);ctx.rotate(reduced?0:t*0.4);
  ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=r*2;
  ctx.beginPath();
  for(let i=0;i<8;i++){const rr=i%2?r*0.32:r;const a=i/8*TAU;i?ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):ctx.moveTo(rr,0);}
  ctx.closePath();ctx.fill();ctx.restore();
}

// --- Chòm Long Cốt: mỗi ngày đã khắc thắp một đốt sống rồng trên trời ---
export const SPINE=30,MILESTONES=[0,2,6,13,29];
export function spinePoints(L){
  const {stage,narrow}=L;
  const x0=stage.x+stage.w*0.04,x1=stage.x+stage.w*0.96,yb=L.cy-L.R*(narrow?1.05:1.0);
  return Array.from({length:SPINE},(_,i)=>{
    const t=i/(SPINE-1);
    return [x0+(x1-x0)*t,yb-Math.sin(t*Math.PI)*L.R*0.28+Math.sin(t*TAU*1.5)*L.R*0.1];
  });
}
export function paintSpine(ctx,L,o){
  const pts=spinePoints(L),lit=Math.min(SPINE,o.canCot);
  const vis=Math.max(o.focusSky,0.25+o.T.night*0.75);
  ctx.save();
  ctx.lineCap='round';
  for(let i=1;i<pts.length;i++){
    const on=i<lit;
    ctx.strokeStyle=on?`rgba(160,245,215,${0.55*vis})`:`rgba(220,230,255,${0.12*vis})`;ctx.lineWidth=on?1.6:1;
    ctx.beginPath();ctx.moveTo(...pts[i-1]);ctx.lineTo(...pts[i]);ctx.stroke();
  }
  pts.forEach(([x,y],i)=>{
    const on=i<lit,mile=MILESTONES.includes(i);
    const nx=i<pts.length-1?pts[i+1]:pts[i-1],ang=Math.atan2(nx[1]-y,nx[0]-x)+Math.PI/2;
    const rib=L.R*(mile?0.07:0.045)*(1-Math.abs(i/(SPINE-1)-0.45)*0.6);
    ctx.strokeStyle=on?`rgba(160,245,215,${0.45*vis})`:`rgba(220,230,255,${0.08*vis})`;ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(x-Math.cos(ang)*rib,y-Math.sin(ang)*rib);ctx.lineTo(x+Math.cos(ang)*rib,y+Math.sin(ang)*rib);ctx.stroke();
    const tw=o.reduced?1:0.8+Math.sin(o.t*2+i*1.7)*0.2;
    const r=(mile?3.2:1.8)*(on?1:0.7);
    ctx.fillStyle=on?`rgba(200,255,235,${vis*tw})`:`rgba(220,230,255,${0.25*vis})`;
    if(on){ctx.shadowColor='#9ff5d4';ctx.shadowBlur=mile?14:6;}
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.shadowBlur=0;
    if(mile&&o.focusSky>0.05){
      ctx.font='12px "Be Vietnam Pro",system-ui,sans-serif';ctx.textAlign='center';
      ctx.fillStyle=`rgba(236,214,168,${o.focusSky*(on?1:0.6)})`;
      ctx.fillText(o.tierNames[MILESTONES.indexOf(i)+1]??'',x,y-14);
    }
  });
  // vảy Hồn văn quanh các đốt đã thắp
  const rand=random(77);
  for(let k=0;k<Math.min(o.honVan,40);k++){
    const i=Math.floor(rand()*Math.max(1,lit)),[x,y]=pts[Math.min(i,pts.length-1)];
    const a=rand()*TAU,d=L.R*(0.05+rand()*0.06);
    ctx.fillStyle=k%2?`rgba(232,199,127,${0.8*vis})`:`rgba(159,245,212,${0.8*vis})`;
    ctx.beginPath();ctx.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,1.4,0,TAU);ctx.fill();
  }
  ctx.restore();
}

// --- Xà treo và chuông xương ---
function paintChimes(ctx,L,o){
  const {beam,chimes}=L;
  ctx.save();
  const wood=ctx.createLinearGradient(0,beam.y-10,0,beam.y+10);
  wood.addColorStop(0,'#5a3a22');wood.addColorStop(0.5,'#3a2414');wood.addColorStop(1,'#20130a');
  ctx.fillStyle=wood;
  ctx.beginPath();ctx.moveTo(beam.x0-18,beam.y-9);ctx.quadraticCurveTo((beam.x0+beam.x1)/2,beam.y-16,beam.x1+18,beam.y-9);
  ctx.lineTo(beam.x1+6,beam.y+7);ctx.lineTo(beam.x0-6,beam.y+7);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(226,196,130,.5)';ctx.lineWidth=1;ctx.stroke();
  chimes.forEach((c,i)=>{
    const sway=o.reduced?0:Math.sin(o.t*1.3+i*0.9)*0.05+(o.chimeKick[i]??0)*Math.sin(o.t*14)*0.25;
    const thumb=o.thumbs[i];
    ctx.save();ctx.translate(c.x,beam.y+6);ctx.rotate(sway);
    ctx.strokeStyle='rgba(200,60,50,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,c.len);ctx.stroke();
    ctx.fillStyle='#c8463a';ctx.beginPath();ctx.arc(0,c.len*0.5,2.2,0,TAU);ctx.fill();
    if(thumb){
      if(o.viewIndex===i){ctx.shadowColor='#ffd27a';ctx.shadowBlur=16;}
      else if(o.hoverChime===i){ctx.shadowColor='#9ff5d4';ctx.shadowBlur=12;}
      ctx.drawImage(thumb,-c.w/2,c.len,c.w,c.h);
      ctx.shadowBlur=0;
    }
    ctx.restore();
  });
  ctx.restore();
}

// --- Đài đá, đỉnh lửa, đèn đá ---
function paintDais(ctx,L,o){
  const {cx,cy:dcy,W}=L.dais,T=o.T;
  // đá nhận cùng ánh sáng với xương: màu gốc × (ánh nền + ánh trời)
  const lit=[0,1,2].map(i=>Math.min(1.15,T.amb[i]*1.4+T.light[i]*T.li*0.55+o.heat*[0.25,0.12,0][i]));
  const stone=c=>'rgb('+hex(c).map((v,i)=>Math.round(Math.min(255,v*lit[i]))).join(',')+')';
  ctx.save();
  const tiers=[[1,0.15,0.06],[0.8,0.13,0.05],[0.62,0.11,0.045]];
  let y=dcy+W*0.1;
  for(const [k,ry,hgt] of tiers){
    const rx=W*0.5*k,ryy=W*ry*k,hh=W*hgt;
    const side=ctx.createLinearGradient(0,y-ryy,0,y+ryy+hh);
    side.addColorStop(0,stone('#7a8682'));side.addColorStop(1,stone('#26302d'));
    ctx.fillStyle=side;
    ctx.beginPath();ctx.ellipse(cx,y+hh,rx,ryy,0,0,Math.PI);ctx.lineTo(cx-rx,y);ctx.ellipse(cx,y,rx,ryy,0,Math.PI,0,true);ctx.closePath();ctx.fill();
    const topG=ctx.createRadialGradient(cx,y-ryy*0.3,rx*0.1,cx,y,rx);
    topG.addColorStop(0,stone('#b4bcb4'));topG.addColorStop(1,stone('#6a746e'));
    ctx.fillStyle=topG;ctx.beginPath();ctx.ellipse(cx,y,rx,ryy,0,0,TAU);ctx.fill();
    // hoa văn mép
    ctx.strokeStyle='rgba(226,196,130,.35)';ctx.lineWidth=1;
    for(let j=0;j<28;j++){
      const a=j/28*Math.PI,px=cx+Math.cos(a)*rx*0.995,py=y+hh*0.5+Math.sin(a)*ryy;
      ctx.strokeRect(px-3,py-3,6,6);
    }
    y-=hh*1.05;
  }
  // vòng phù văn trên mặt đài
  const ry=W*0.11*0.58,rx=W*0.5*0.58*0.8;
  const glow=0.25+o.tier*0.08+(o.heat>0?0.15:0)+o.flash*0.6;
  ctx.strokeStyle=`rgba(124,240,196,${Math.min(0.95,glow)})`;ctx.lineWidth=2;ctx.shadowColor='#7cf0c4';ctx.shadowBlur=14;
  ctx.beginPath();ctx.ellipse(cx,y+W*0.05,rx,ry*0.8,0,0,TAU);ctx.stroke();
  ctx.setLineDash([4,7]);ctx.lineDashOffset=o.reduced?0:-o.t*10;
  ctx.beginPath();ctx.ellipse(cx,y+W*0.05,rx*0.8,ry*0.62,0,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.shadowBlur=0;
  ctx.restore();
  return {top:y+W*0.05,ring:[rx,ry]};
}
function paintFlame(ctx,x,y,s,heat,t,reduced,T){
  // đỉnh đồng ba chân
  ctx.save();
  ctx.fillStyle='#3b2a1a';
  ctx.beginPath();ctx.moveTo(x-s*0.9,y-s*0.2);ctx.quadraticCurveTo(x,y+s*0.8,x+s*0.9,y-s*0.2);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#c99a52';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-s*0.2,s*0.9,s*0.18,0,0,TAU);ctx.stroke();
  ctx.fillStyle='#2a1c10';ctx.fillRect(x-s*0.7,y+s*0.2,s*0.12,s*0.5);ctx.fillRect(x+s*0.58,y+s*0.2,s*0.12,s*0.5);
  // lửa: lam ngọc khi chờ, hổ phách khi nung
  ctx.globalCompositeOperation='lighter';
  const H=s*(1.1+heat*2.4),k=reduced?1:1;
  for(let i=0;i<4;i++){
    const ph=t*(3+i)+i*2,sway=reduced?0:Math.sin(ph)*s*0.15;
    const hh=H*(1-i*0.18)*(reduced?1:0.85+Math.sin(ph*1.7)*0.15);
    const g=ctx.createLinearGradient(0,y-s*0.2,0,y-s*0.2-hh);
    if(heat>0){g.addColorStop(0,`rgba(255,${200-i*30},90,${0.55*k})`);g.addColorStop(0.6,`rgba(255,${110-i*15},30,${0.35*k})`);g.addColorStop(1,'rgba(255,60,10,0)');}
    else{g.addColorStop(0,'rgba(150,255,220,.45)');g.addColorStop(0.7,'rgba(80,190,170,.2)');g.addColorStop(1,'rgba(60,160,150,0)');}
    ctx.fillStyle=g;
    const w=s*(0.55-i*0.1);
    ctx.beginPath();ctx.moveTo(x-w,y-s*0.2);
    ctx.bezierCurveTo(x-w,y-s*0.2-hh*0.5,x+sway-w*0.2,y-s*0.2-hh*0.8,x+sway,y-s*0.2-hh);
    ctx.bezierCurveTo(x+sway+w*0.2,y-s*0.2-hh*0.8,x+w,y-s*0.2-hh*0.5,x+w,y-s*0.2);ctx.fill();
  }
  const light=ctx.createRadialGradient(x,y-s*0.4,0,x,y-s*0.4,s*(3+heat*4));
  light.addColorStop(0,heat>0?`rgba(255,150,60,${0.2+heat*0.25})`:`rgba(120,240,200,${0.08+T.night*0.08})`);light.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=light;ctx.beginPath();ctx.arc(x,y-s*0.4,s*(3+heat*4),0,TAU);ctx.fill();
  ctx.restore();
}
function paintLantern(ctx,x,y,s,t,T,reduced){
  ctx.save();
  ctx.fillStyle='#4e5853';
  ctx.fillRect(x-s*0.18,y,s*0.36,s*1.5);
  ctx.fillRect(x-s*0.5,y+s*1.45,s,s*0.15);
  ctx.beginPath();ctx.moveTo(x-s*0.7,y-s*0.6);ctx.quadraticCurveTo(x,y-s*1.1,x+s*0.7,y-s*0.6);ctx.lineTo(x+s*0.5,y-s*0.45);ctx.lineTo(x-s*0.5,y-s*0.45);ctx.closePath();ctx.fill();
  ctx.fillStyle='#39423e';ctx.fillRect(x-s*0.42,y-s*0.45,s*0.84,s*0.5);
  const f=reduced?1:0.85+Math.sin(t*7+x)*0.08+Math.sin(t*13+x)*0.05;
  const a=(0.35+T.night*0.65)*f;
  ctx.fillStyle=`rgba(255,200,110,${a})`;ctx.fillRect(x-s*0.26,y-s*0.38,s*0.52,s*0.36);
  ctx.globalCompositeOperation='lighter';
  const g=ctx.createRadialGradient(x,y-s*0.2,0,x,y-s*0.2,s*3);
  g.addColorStop(0,`rgba(255,190,100,${0.35*a})`);g.addColorStop(1,'rgba(255,190,100,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-s*0.2,s*3,0,TAU);ctx.fill();
  ctx.restore();
}

// --- Cảnh ---
export function createScene(canvas,{reduced=false}={}){
  const ctx=canvas.getContext('2d');
  const particles=new Particles();
  const boneGL=createBoneGL();
  let maps=null,mapKey='',L=null,backdrop=null,backKey='',dpr=1,shake=0,seal=0,sealJade=false;
  const thumbs=[];let thumbKey='';
  const fireflies=Array.from({length:22},(_,i)=>({x:Math.random(),y:0.45+Math.random()*0.4,p:Math.random()*TAU,s:0.3+Math.random()*0.7}));
  const stars=Array.from({length:140},()=>({x:Math.random(),y:Math.random()*0.55,r:Math.random()*1.3+0.2,p:Math.random()*TAU}));
  const petals=Array.from({length:14},()=>({x:Math.random(),y:Math.random(),v:0.02+Math.random()*0.03,p:Math.random()*TAU}));
  const chimeKick={};

  function resize(panel){
    dpr=Math.min(2,window.devicePixelRatio||1);
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    L=layout(w,h,panel);
    return L;
  }
  const bonePoint=(i,front)=>{
    const [nx,ny]=slotOf(i,front),k=L.S/UNIT*UNIT;
    return [L.bone.x+nx*k,L.bone.y+ny*k];
  };
  function burst(kind,i,front){
    if(reduced||!L)return;
    const [x,y]=bonePoint(i,front),S=L.S;
    if(kind==='drill')for(let k=0;k<18;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*0.6,vy:-Math.random()*S*0.4,g:S*1.4,life:0.8,size:S*0.006,color:'#f1e7cc',shrink:true});
    if(kind==='crack'){
      shake=1;seal=1;sealJade=false;
      for(let k=0;k<40;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*1.3,vy:(Math.random()-0.8)*S*0.9,g:S*1.6,drag:1.5,life:1,size:S*(0.004+Math.random()*0.007),color:k%3?'#f4ead0':'#ffc070',shrink:true});
    }
    if(kind==='jade'){sealJade=true;for(let k=0;k<30;k++){const a=Math.random()*TAU;particles.add({x,y,vx:Math.cos(a)*S*0.4,vy:Math.sin(a)*S*0.4-S*0.1,drag:2,life:1.6,size:S*0.006,color:'#9ff5d4',glow:S*0.03,shrink:true});}}
    if(kind==='ignite')for(let k=0;k<24;k++){const a=-Math.PI/2+(Math.random()-0.5)*1.2;particles.add({x:L.dais.cx,y:L.dais.cy,vx:Math.cos(a)*S*0.3,vy:Math.sin(a)*S*0.5,drag:1,life:1.2,size:S*0.006,color:'#ffb050',glow:S*0.02,shrink:true});}
  }
  function kickChime(i){chimeKick[i]=1;}

  // Ảnh thu nhỏ cho chuông (dùng họa sư 2D của MD3a, cố định mặt trước).
  function thumbsFor(bones,tier){
    const key=bones.map(b=>b.day+':'+b.cracks.length+':'+b.holes.length+':'+b.rest+':'+b.chanThoi+':'+b.chanChuong).join('|')+':'+tier+':'+(L?.chimes[0].h??0);
    if(key===thumbKey)return;
    thumbKey=key;
    bones.forEach((b,i)=>{
      const c=thumbs[i]??=document.createElement('canvas');
      const hh=Math.round((L?.chimes[0].h??60)*dpr),ww=Math.round(hh*0.78);
      c.width=ww;c.height=hh;
      const x=c.getContext('2d');x.clearRect(0,0,ww,hh);x.translate(ww/2,hh/2);
      paintBone(x,b,hh*0.95,{face:b.cracks.length?1:0,tier,t:0,reduced:true,lite:true});
    });
  }

  // o: {hour, bone, face, tier, heat, heating, drill, reveal, glyph, flash, arcs, omen, hoverHour, dragging,
  //     recent, viewIndex, hoverChime, canCot, honVan, tierNames, focusSky, cotDu, panel}
  function frame(t,dt,o){
    resize(o.panel);
    const T=tone(o.hour);
    const bk=L.w+'x'+L.h+':'+dpr+':'+Math.round(o.hour*10);
    if(bk!==backKey){backKey=bk;backdrop=paintBackdrop(L,T,dpr);}
    particles.step(dt);shake=Math.max(0,shake-dt*3);seal=Math.max(0,seal-dt*0.7);
    for(const k of Object.keys(chimeKick)){chimeKick[k]=Math.max(0,chimeKick[k]-dt*1.2);}
    ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(backdrop,0,0);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(!reduced&&shake>0)ctx.translate((Math.random()-0.5)*shake*8,(Math.random()-0.5)*shake*8);
    // màn đêm của Hoán Cốt
    const nightVeil=Math.max(T.night,o.focusSky*0.85);
    if(o.focusSky>0){ctx.fillStyle=`rgba(4,8,20,${o.focusSky*0.6})`;ctx.fillRect(0,0,L.w,L.h);}
    if(nightVeil>0.05){
      for(const s of stars){
        const tw=reduced?1:0.6+Math.sin(t*1.5+s.p)*0.4;
        ctx.fillStyle=`rgba(230,236,255,${nightVeil*tw*0.8})`;ctx.fillRect(s.x*L.w,s.y*L.h,s.r,s.r);
      }
    }
    paintSpine(ctx,L,{...o,T,t,reduced});
    paintChimes(ctx,L,{...o,T,t,reduced,thumbs,chimeKick});
    // ánh sáng mặt trời/trăng trên xương lấy từ vị trí trên Thiên Bàn
    const dial=paintDial(ctx,L,{...o,T,t,reduced});
    const lx=L.cx-12*L.R/100,ly=L.dais.cy;
    const lanX=Math.min(L.R*1.5,L.stage.w*0.44);
    paintLantern(ctx,L.cx-lanX,L.dais.cy+L.R*0.1,L.R*0.12,t,T,reduced);
    paintLantern(ctx,L.cx+lanX,L.dais.cy+L.R*0.1,L.R*0.12,t,T,reduced);
    const dais=paintDais(ctx,L,{...o,T,t,reduced});
    void lx;void ly;
    // bóng xương trên đài
    ctx.save();ctx.globalAlpha=0.35;ctx.fillStyle='#000';ctx.filter=reduced?'none':'blur(8px)';
    ctx.beginPath();ctx.ellipse(L.bone.x,dais.top+4,L.S*0.25,L.S*0.04,0,0,TAU);ctx.fill();ctx.restore();
    // xương
    const scaleX=Math.cos(Math.PI*o.face),front=o.face>=0.5;
    const bob=reduced?0:Math.sin(t*1.1)*L.S*0.004;
    const drawW=L.S/UNIT*MAP_W,drawH=L.S/UNIT*MAP_H;
    if(boneGL){
      const key=[o.bone.day,front,o.tier,o.heating,Math.round(o.heat*60),JSON.stringify(o.drill),JSON.stringify(o.reveal),JSON.stringify(o.glyph),
        Math.round(o.flash*20),o.bone.holes.map(h=>h.task+h.cracks.length+h.fulfilled).join(),o.bone.chanThoi,o.bone.chanChuong,o.bone.rest?Math.round(t*4):0].join('|');
      if(key!==mapKey){mapKey=key;maps=buildMaps(o.bone,{...o,face:front?1:0,t},maps);boneGL.upload(maps);}
      const ang=Math.atan2(dial.sun[1]-L.bone.y,dial.sun[0]-L.bone.x)+(dial.day?0:0);
      // trăng chiếu từ phía đối diện mặt trời; về đêm đèn lồng bổ sung ánh ấm
      const la=dial.day?ang:ang+Math.PI;
      const lift=dial.day?1.2:1.6;
      const heatLight=o.heat*0.4;
      boneGL.render({scaleX:Math.abs(scaleX),front,t,
        light:[Math.cos(la),Math.sin(la),lift],
        lightCol:T.light.map((v,i)=>v*T.li*0.8+[heatLight,heatLight*0.5,0][i]),
        amb:T.amb.map((v,i)=>Math.max(v,0.2)+0.1+[0.1,0.07,0.03][i]*T.night+[0.12,0.07,0.02][i]*o.heat),
        glow:1+o.flash});
      ctx.drawImage(boneGL.canvas,L.bone.x-drawW/2,L.bone.y-drawH/2+bob,drawW,drawH);
    }else{
      ctx.save();ctx.translate(L.bone.x,L.bone.y+bob);
      paintBone(ctx,o.bone,L.S,{...o,t,face:o.face,lite:reduced});
      ctx.restore();
    }
    // đỉnh lửa trước chân xương: lửa liếm lên đáy xương khi nung
    paintFlame(ctx,L.cx,dais.top+L.R*0.08,L.R*0.085,o.heat,t,reduced,T);
    // đom đóm về đêm, cánh hoa ban ngày
    ctx.globalCompositeOperation='lighter';
    if(T.night>0.2&&!reduced)for(const f of fireflies){
      const x=(f.x+Math.sin(t*0.2*f.s+f.p)*0.03)*L.w,y=(f.y+Math.cos(t*0.25*f.s+f.p)*0.02)*L.h,a=T.night*(0.4+Math.sin(t*2*f.s+f.p)*0.4);
      const g=ctx.createRadialGradient(x,y,0,x,y,6);g.addColorStop(0,`rgba(190,255,170,${a})`);g.addColorStop(1,'rgba(190,255,170,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
    if(!reduced&&T.night<0.6)for(const p of petals){
      p.y+=p.v*dt;p.x+=Math.sin(t+p.p)*0.0006;if(p.y>1.05){p.y=-0.05;p.x=Math.random();}
      ctx.save();ctx.translate(p.x*L.w,p.y*L.h);ctx.rotate(t+p.p);ctx.fillStyle='rgba(230,90,80,.75)';
      ctx.beginPath();ctx.ellipse(0,0,4,2,0,0,TAU);ctx.fill();ctx.restore();
    }
    if(o.heat>0&&!reduced&&Math.random()<dt*(5+o.heat*16))
      particles.add({x:L.cx+(Math.random()-0.5)*L.R*0.15,y:dais.top,vx:(Math.random()-0.5)*20,vy:-(30+Math.random()*60),life:1.8,size:2,color:'#ffb050',glow:8,shrink:true});
    ctx.globalCompositeOperation='lighter';particles.draw(ctx);ctx.globalCompositeOperation='source-over';
    // ấn 卜 khi xương nứt
    if(seal>0&&!reduced){
      const k=ease(1-seal),a=Math.min(1,seal*1.6);
      ctx.save();ctx.translate(L.bone.x+L.S*0.5,L.bone.y-L.S*0.42);ctx.rotate(-0.12);ctx.scale(1.5-k*0.7,1.5-k*0.7);
      ctx.globalAlpha=a;ctx.fillStyle=sealJade?'#2f9d7c':'#b3362b';
      ctx.fillRect(-L.R*0.13,-L.R*0.13,L.R*0.26,L.R*0.26);
      ctx.fillStyle='#fdf2dc';ctx.font=`700 ${Math.round(L.R*0.19)}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText('卜',0,L.R*0.01);
      ctx.restore();
    }
    // Cốt Dư kết tinh bên đài
    for(let i=0;i<2;i++){
      const on=i<o.cotDu,x=L.cx+(i?1:-1)*L.dais.W*0.3,y=dais.top-L.R*0.12+(reduced?0:Math.sin(t*1.6+i)*4);
      ctx.save();ctx.translate(x,y);
      ctx.fillStyle=on?'rgba(200,255,235,.9)':'rgba(200,220,215,.18)';
      if(on){ctx.shadowColor='#9ff5d4';ctx.shadowBlur=18;}
      ctx.beginPath();ctx.moveTo(0,-L.R*0.08);ctx.lineTo(L.R*0.035,0);ctx.lineTo(0,L.R*0.06);ctx.lineTo(-L.R*0.035,0);ctx.closePath();ctx.fill();
      ctx.restore();
    }
    ctx.setTransform(1,0,0,1,0,0);
    return L;
  }
  // Điểm chạm trên Thiên Bàn: trả góc nếu nằm trong vành.
  function dialHit(px,py){
    if(!L)return null;
    const dx=px-L.cx,dy=py-L.cy,d=Math.hypot(dx,dy);
    return d>L.R*0.78&&d<L.R*1.32?Math.atan2(dy,dx):null;
  }
  return {frame,burst,kickChime,dialHit,thumbsFor,get layout(){return L;},gl:Boolean(boneGL)};
}
