// MD3a.2 · Linh Cảnh Hóa Hình (?khac=3). Cảnh Cốt Đài vẽ bằng tranh gốc của ChatGPT, sống theo giờ thật.
// Tranh giữ nguyên nét; game chỉ làm phần tranh tĩnh không làm được:
//  - Trời và sương thay theo giờ qua bản đồ "khí" tách từ sơn thủy: sao chỉ mọc ở vùng trời/sương, núi che sao.
//  - Mỗi lớp tranh nhân sắc ánh sáng của giờ; bản đồ tự phát sáng (đèn lầu, kim tuyến đài) sáng lên khi tối.
//  - Hồ phản chiếu đài, mặt trời/trăng để lại vệt sáng trên nước theo vị trí trên Thiên Bàn.
//  - Thiên Bàn tranh gốc khoét lõi: nhật nguyệt, cung phiên, Triệu tinh và chữ canh giờ vẽ động.
//  - Bảy chuông Giáp Cốt treo đúng bảy móc của giá ngọc kim; mỗi chuông khắc Cốt Văn từ dữ liệu ngày.
//  - Hoán Cốt: hồn quang từ chuông bay lên chòm Long Cốt. Nhập định: nhịp thở trên đài sen.
// Lớp (xa → gần): sơn thủy + trời → sương trôi → Long Cốt → vách núi → nước → Thiên Bàn → giá và chuông
// → bóng đài trên nước → đài → xương WebGL → lửa sen → tiền cảnh → hạt, ấn, Cốt Dư.
import {random} from '../../../game/cot-dai.js';
import {SHICHEN,TAU,dialAngle,shichenOf,trueWindow} from '../../../game/cot-dai-sky.js';
import {Particles,paintBone} from '../altar.js';
import {buildMaps,MAP_H,MAP_W,UNIT,slotOf,setPaintedHeight} from './maps.js';
import {createBoneGL} from './bone-gl.js';
import {tone,star,SPINE,MILESTONES} from './scene.js';
import {ART} from './art-manifest.js';
import {createGiapCot} from './giap-cot.js';
import {KINDS} from '../../../game/cot-van.js';

const DIR='/assets/cot-dai/linh-canh/';
const FILES={nui:'nui-xa.webp',khi:'nui-xa-khi.webp',nuiDen:'nui-xa-den.webp',vach:'vach-nui.webp',tien:'tien-canh.webp',
  dai:'dai-ngoc.webp',daiDen:'dai-ngoc-den.webp',ban:'thien-ban.webp',xa:'xa-ngoc.webp',albedo:'/assets/cot-dai/xuong-albedo.webp',height:'/assets/cot-dai/xuong-cao.webp'};
const load=src=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src;});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.max(1,Math.round(w)),height:Math.max(1,Math.round(h))});
const ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rgba=(rgb,a)=>{const m=rgb.match(/\d+/g);return `rgba(${m[0]},${m[1]},${m[2]},${a})`;};

// Sắc ánh sáng cho tranh: ánh nền + ánh trời, kẹp trong [0,1]. Ban ngày gần trắng để giữ nguyên tranh.
function landTint(T){
  return [0,1,2].map(i=>clamp(T.amb[i]*1.6+T.light[i]*T.li*0.78,0,1));
}
const css=c=>'rgb('+c.map(v=>Math.round(v*255)).join(',')+')';
// Độ phủ trời động lên vùng khí: trưa giữ tranh, bình minh/hoàng hôn nhuộm, đêm thay hẳn.
const skyCover=T=>clamp(0.18+T.night*0.74+(1-T.sun)*(1-T.night)*0.45+(T.sun>0.3&&T.sun<0.99?0.25:0),0,0.94);

// --- Bố cục ---
export function layout(w,h,panel){
  const narrow=w<760;
  const stage=narrow?{x:0,y:0,w,h:Math.max(300,h-(panel?.h??0))}:{x:0,y:0,w:Math.max(320,w-(panel?.w??0)),h};
  const cx=stage.x+stage.w/2;
  const top=stage.y+(narrow?44:34);
  const beamW=Math.min(stage.w*(narrow?0.96:0.8),narrow?560:1080);
  const beamH=beamW*ART.xa.h/ART.xa.w;
  const beam={x:cx-beamW/2,y:top,w:beamW,h:beamH,x0:cx-beamW/2,x1:cx+beamW/2};
  const chimeH=clamp(beamW*0.088,narrow?34:44,96);
  const len=beamW*0.012;
  const chimes=ART.xa.hooks.map(([u,v])=>{
    const x=beam.x+u*beamW,y=beam.y+v*beamH;
    return {x,y,len,w:chimeH/2,h:chimeH,top:y+len+chimeH*(28/512)};
  });
  const chimeBottom=chimes[0].y+len+chimeH*(1-42/512);
  const hudRoom=narrow?46:64;
  // Thiên Bàn: trên ~1.28R (chữ canh giờ, chồng nhẹ sau chuông), dưới ~1.24R (đài đứng trên nước)
  const room=stage.h-chimeBottom-hudRoom;
  // điện thoại: vành trên lùi sau chuông để Thiên Bàn đủ lớn
  const lift=narrow?0.82:1.14;
  const R=Math.max(64,Math.min(stage.w*(narrow?0.34:0.3),room/(lift+1.22)));
  const cy=chimeBottom+R*lift;
  const S=R*1.16;
  const daiW=Math.min(stage.w*(narrow?1.05:0.96),R*3.05),daiH=daiW*ART.dai.h/ART.dai.w;
  const bone={x:cx,y:cy-R*0.06};
  const lotusY=bone.y+S*0.47;
  const dai={x:cx-daiW/2,y:lotusY-ART.dai.lotus[1]*daiH,w:daiW,h:daiH,lotus:[cx,lotusY]};
  const water=dai.y+daiH*0.9;
  const dais={cx,cy:lotusY,W:daiW*0.5};
  return {w,h,narrow,stage,cx,cy,R,S,dais,dai,beam,chimes,bone,water,horizon:cy+R*0.42,hudY:Math.min(stage.h-hudRoom+4,dai.y+daiH*0.98)};
}

// Ảnh phủ kín khung (cover) với điểm neo: (u,v) của ảnh nằm ở (px,py) trên màn.
function coverRect(iw,ih,w,h,u,v,px,py,minScale=0){
  let s=Math.max(w/iw,h/ih,minScale);
  const need=[px/(u*iw),(w-px)/((1-u)*iw),py/(v*ih),(h-py)/((1-v)*ih)];
  s=Math.max(s,...need.filter(Number.isFinite));
  return {x:px-u*iw*s,y:py-v*ih*s,w:iw*s,h:ih*s};
}

export function createScene(canvas,{reduced=false}={}){
  const ctx=canvas.getContext('2d');
  const particles=new Particles();
  const boneGL=createBoneGL();
  const giap=createGiapCot();
  const img={};
  let ready=false;
  const loading=Promise.all(Object.entries(FILES).map(([k,f])=>load(f.startsWith('/')?f:DIR+f).then(im=>{img[k]=im;}))).then(()=>{
    // bản đồ khí: kênh R = trời/sương, G = mặt hồ → chuyển thành alpha để dùng destination-in
    if(img.khi){
      const k=img.khi,c=mk(k.width,k.height),x=c.getContext('2d');x.drawImage(k,0,0);
      const d=x.getImageData(0,0,c.width,c.height),sky=x.createImageData(c.width,c.height),lake=x.createImageData(c.width,c.height);
      for(let i=0;i<d.data.length;i+=4){
        sky.data[i]=sky.data[i+1]=sky.data[i+2]=255;sky.data[i+3]=d.data[i];
        lake.data[i]=lake.data[i+1]=lake.data[i+2]=255;lake.data[i+3]=d.data[i+1];
      }
      const a=mk(c.width,c.height),b=mk(c.width,c.height);
      a.getContext('2d').putImageData(sky,0,0);b.getContext('2d').putImageData(lake,0,0);
      img.skyMask=a;img.lakeMask=b;
    }
    if(boneGL&&img.albedo)boneGL.setAlbedo(img.albedo);
    if(boneGL&&img.height){setPaintedHeight(img.height);mapKey='';}
    ready=true;
  });
  let maps=null,mapKey='',L=null,dpr=1,shake=0,seal=0,sealJade=false;
  const layers={};
  const fireflies=Array.from({length:26},()=>({x:Math.random(),y:0.5+Math.random()*0.42,p:Math.random()*TAU,s:0.3+Math.random()*0.7}));
  const petals=Array.from({length:12},()=>({x:Math.random()*0.5,y:Math.random(),v:0.018+Math.random()*0.025,p:Math.random()*TAU}));
  const mist=Array.from({length:6},(_,i)=>({y:0.3+i*0.05,v:(i%2?1:-1)*(0.004+i*0.0015),x:Math.random(),s:0.4+Math.random()*0.4}));
  const chimeKick={};

  function resize(panel){
    dpr=Math.min(2,window.devicePixelRatio||1);
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    L=layout(w,h,panel);
    return L;
  }

  // Lớp tranh nhuộm theo giờ, đệm sẵn theo kích thước hiển thị; dựng lại khi đổi khung hoặc mỗi ~6 phút.
  function graded(name,image,rect,T,hourKey,{tint=landTint(T),glow=null,glowK=0,sky=false}={}){
    const key=[Math.round(rect.w),Math.round(rect.h),dpr,hourKey,Math.round(glowK*20)].join(':');
    const hit=layers[name];
    if(hit?.key===key)return hit.c;
    const c=hit?.c??mk(1,1);
    c.width=Math.max(1,Math.round(rect.w*dpr));c.height=Math.max(1,Math.round(rect.h*dpr));
    const x=c.getContext('2d'),W=c.width,H=c.height;
    x.drawImage(image,0,0,W,H);
    x.globalCompositeOperation='multiply';x.fillStyle=css(tint);x.fillRect(0,0,W,H);
    x.globalCompositeOperation='destination-in';x.drawImage(image,0,0,W,H);
    if(sky&&img.skyMask){
      // trời giờ này + sao, chỉ giữ ở vùng khí; núi tự che sao
      const s=mk(W,H),y=s.getContext('2d');
      const g=y.createLinearGradient(0,0,0,H*0.62);
      g.addColorStop(0,T.top);g.addColorStop(0.55,T.mid);g.addColorStop(1,T.bot);
      y.fillStyle=g;y.fillRect(0,0,W,H);
      const mg=y.createLinearGradient(0,H*0.25,0,H*0.62);mg.addColorStop(0,rgba(T.mist,0));mg.addColorStop(1,rgba(T.mist,0.55));
      y.fillStyle=mg;y.fillRect(0,0,W,H);
      if(T.night>0.05){
        const r=random(91);
        for(let i=0;i<260;i++){
          const sx=r()*W,sy=Math.pow(r(),1.6)*H*0.55,sz=(r()*1.4+0.3)*dpr;
          y.fillStyle=`rgba(232,238,255,${T.night*(0.35+r()*0.6)})`;y.fillRect(sx,sy,sz,sz);
        }
        // dải Ngân Hà mờ
        y.save();y.translate(W*0.5,H*0.12);y.rotate(-0.35);
        const mw=y.createRadialGradient(0,0,0,0,0,W*0.5);mw.addColorStop(0,`rgba(190,200,255,${0.12*T.night})`);mw.addColorStop(1,'rgba(190,200,255,0)');
        y.scale(1,0.16);y.fillStyle=mw;y.beginPath();y.arc(0,0,W*0.5,0,TAU);y.fill();y.restore();
      }
      y.globalCompositeOperation='destination-in';y.drawImage(img.skyMask,0,0,W,H);
      x.globalCompositeOperation='source-over';x.globalAlpha=skyCover(T);x.drawImage(s,0,0);x.globalAlpha=1;
      // mặt hồ phản chiếu sắc trời
      if(img.lakeMask){
        const l=mk(W,H),z=l.getContext('2d');
        const lg=z.createLinearGradient(0,H*0.6,0,H);lg.addColorStop(0,T.bot);lg.addColorStop(1,T.mid);
        z.fillStyle=lg;z.fillRect(0,0,W,H);z.globalCompositeOperation='destination-in';z.drawImage(img.lakeMask,0,0,W,H);
        x.globalAlpha=skyCover(T)*0.55;x.drawImage(l,0,0);x.globalAlpha=1;
      }
    }
    if(glow&&glowK>0){x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,glowK);x.drawImage(glow,0,0,W,H);if(glowK>1){x.globalAlpha=glowK-1;x.drawImage(glow,0,0,W,H);}x.globalAlpha=1;}
    x.globalCompositeOperation='source-over';
    layers[name]={key,c};
    return c;
  }
  const put=(c,r)=>ctx.drawImage(c,r.x,r.y,r.w,r.h);

  const bonePoint=(i,front)=>{const [nx,ny]=slotOf(i,front);return [L.bone.x+nx*L.S,L.bone.y+ny*L.S];};
  function burst(kind,i,front){
    if(reduced||!L)return;
    const [x,y]=bonePoint(i,front),S=L.S;
    if(kind==='drill')for(let k=0;k<18;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*0.6,vy:-Math.random()*S*0.4,g:S*1.4,life:0.8,size:S*0.006,color:'#f1e7cc',shrink:true});
    if(kind==='crack'){
      shake=1;seal=1;sealJade=false;
      for(let k=0;k<44;k++)particles.add({x,y,vx:(Math.random()-0.5)*S*1.3,vy:(Math.random()-0.8)*S*0.9,g:S*1.6,drag:1.5,life:1,size:S*(0.004+Math.random()*0.007),color:k%3?'#f4ead0':'#ffc070',shrink:true});
    }
    if(kind==='jade'){sealJade=true;for(let k=0;k<30;k++){const a=Math.random()*TAU;particles.add({x,y,vx:Math.cos(a)*S*0.4,vy:Math.sin(a)*S*0.4-S*0.1,drag:2,life:1.6,size:S*0.006,color:'#9ff5d4',glow:S*0.03,shrink:true});}}
    if(kind==='ignite')for(let k=0;k<28;k++){const a=-Math.PI/2+(Math.random()-0.5)*1.2;particles.add({x:L.dai.lotus[0],y:L.dai.lotus[1],vx:Math.cos(a)*S*0.3,vy:Math.sin(a)*S*0.5,drag:1,life:1.2,size:S*0.006,color:'#ffb050',glow:S*0.02,shrink:true});}
  }
  function kickChime(i){chimeKick[i]=1;}

  // --- Thiên Bàn: tranh gốc + lớp động ---
  function paintDial(o,T,t){
    const {cx,cy,R}=L;
    if(img.ban){
      const size=R/ART.thienBan.rim;
      // pháp khí tự sáng: ban ngày giữ tranh, đêm sáng hơn nền
      const glowK=0.25+T.night*0.6;
      const c=graded('ban',img.ban,{w:size,h:size},T,'b'+Math.round(o.hour*10),{tint:[0,1,2].map(i=>clamp(0.78+T.light[i]*0.22,0,1)),glow:null});
      ctx.save();ctx.globalAlpha=0.94;ctx.drawImage(c,cx-size/2,cy-size/2,size,size);ctx.restore();
      ctx.save();ctx.globalCompositeOperation='lighter';
      const halo=ctx.createRadialGradient(cx,cy,R*0.9,cx,cy,R*1.12);
      halo.addColorStop(0,'rgba(255,214,140,0)');halo.addColorStop(0.5,`rgba(255,214,140,${0.08+glowK*0.12})`);halo.addColorStop(1,'rgba(255,214,140,0)');
      ctx.fillStyle=halo;ctx.beginPath();ctx.arc(cx,cy,R*1.12,0,TAU);ctx.fill();ctx.restore();
    }
    const ORB=R*1.035;
    ctx.save();
    // 24 vạch giờ mảnh bên ngoài vành (giờ lẻ dài): đồng hồ thật, không đổi tranh
    for(let hh=0;hh<24;hh++){
      const a=dialAngle(hh),major=hh%2===1;
      const r0=R*1.0,r1=R*(major?1.075:1.045);
      ctx.strokeStyle=major?'rgba(255,230,170,.8)':'rgba(255,230,170,.45)';ctx.lineWidth=major?1.6:1;
      ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke();
    }
    // MD3a.3 · Thiên Bàn học giờ: chấm sương ngoài vành ở giờ thật đã bắt đầu (chỉ khi trang truyền vào).
    if(o.habit?.length){
      const max=Math.max(...o.habit.map(b=>b.n));
      for(const b of o.habit){
        const a=dialAngle(b.hour+0.25),k=b.n/max,rr=R*1.12;
        ctx.fillStyle=`rgba(190,255,230,${0.18+0.5*k})`;ctx.shadowColor='#9ff5d4';ctx.shadowBlur=R*0.04*k;
        ctx.beginPath();ctx.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,R*(0.012+0.018*k),0,TAU);ctx.fill();
      }
      ctx.shadowBlur=0;
    }
    // khung Chân Thời + Triệu tinh
    if(o.omen!=null){
      const win=trueWindow(o.omen),a0=dialAngle(win.from),span=(win.to-win.from)/24*TAU;
      const pulse=reduced?1:0.75+Math.sin(t*2.4)*0.25;
      ctx.strokeStyle=`rgba(124,240,196,${0.5*pulse})`;ctx.lineWidth=R*0.05;ctx.lineCap='butt';
      ctx.shadowColor='#7cf0c4';ctx.shadowBlur=R*0.06;
      ctx.beginPath();ctx.arc(cx,cy,ORB,a0,a0+span);ctx.stroke();ctx.shadowBlur=0;
      const a=dialAngle(o.omen);
      star(ctx,cx+Math.cos(a)*ORB,cy+Math.sin(a)*ORB,R*(o.dragging?0.085:0.068),'#b8ffe4',t,reduced);
    }
    // cung phiên hôm nay
    for(const arc of o.arcs){
      const a0=dialAngle(arc.from),a1=a0+Math.max(0.004,(arc.to-arc.from)/24*TAU);
      const color=arc.live?'#ffb44a':arc.scorch?'rgba(170,130,90,.8)':arc.trueTime?'#7cf0c4':'#fff0c8';
      ctx.strokeStyle=color;ctx.lineWidth=R*(arc.live?0.042:0.03);ctx.lineCap='round';
      ctx.shadowColor=color;ctx.shadowBlur=R*(arc.live?0.12:0.05);
      ctx.beginPath();ctx.arc(cx,cy,ORB,a0,a1);ctx.stroke();
      if(arc.live&&arc.planned){
        ctx.shadowBlur=0;ctx.setLineDash([3,5]);ctx.lineWidth=R*0.016;ctx.strokeStyle='rgba(255,180,74,.5)';
        ctx.beginPath();ctx.arc(cx,cy,ORB,a1,dialAngle(arc.from)+(arc.planned-arc.from)/24*TAU);ctx.stroke();ctx.setLineDash([]);
      }
      ctx.shadowBlur=0;
    }
    // chữ canh giờ
    const now=o.hour,cur=shichenOf(now);
    ctx.textAlign='center';ctx.textBaseline='middle';
    for(const s of SHICHEN){
      const a=dialAngle(s.from+1),on=s===cur;
      if(L.narrow&&!on&&s.from%4!==3)continue;
      const rr=R*1.27,rx=cx+Math.cos(a)*rr,ry=cy+Math.sin(a)*rr;
      const pad=R*(on?0.11:0.085);
      const bg=ctx.createRadialGradient(rx,ry+R*0.03,0,rx,ry+R*0.03,pad*1.5);bg.addColorStop(0,'rgba(6,18,22,.62)');bg.addColorStop(1,'rgba(6,18,22,0)');
      ctx.fillStyle=bg;ctx.beginPath();ctx.arc(rx,ry+R*0.03,pad*1.5,0,TAU);ctx.fill();
      ctx.font=`${on?600:400} ${Math.round(R*(on?0.12:0.088))}px "Noto Serif TC","Songti SC",serif`;
      ctx.fillStyle=on?'#ffe9b0':'rgba(240,222,180,.7)';
      ctx.shadowColor='#ffd27a';ctx.shadowBlur=on?R*0.08:0;
      ctx.fillText(s.glyph,rx,ry);ctx.shadowBlur=0;
      if(!L.narrow||on){
        ctx.font=`${Math.round(R*0.05)}px "Be Vietnam Pro",system-ui,sans-serif`;
        ctx.fillStyle=on?'#ffe9b0':'rgba(240,222,180,.6)';
        ctx.fillText(s.name,rx,ry+R*(on?0.1:0.08));
      }
    }
    // nhật/nguyệt chạy trên vành theo giờ thật; ánh trượt dọc kim tuyến
    const sa=dialAngle(now),sx=cx+Math.cos(sa)*ORB,sy=cy+Math.sin(sa)*ORB,day=T.sun>0.3;
    ctx.globalCompositeOperation='lighter';
    const rim=ctx.createRadialGradient(sx,sy,0,sx,sy,R*0.5);
    rim.addColorStop(0,day?'rgba(255,220,150,.35)':'rgba(190,210,255,.25)');rim.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=rim;ctx.beginPath();ctx.arc(sx,sy,R*0.5,0,TAU);ctx.fill();
    ctx.globalCompositeOperation='source-over';
    const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,R*0.2);
    sg.addColorStop(0,day?'rgba(255,245,200,.98)':'rgba(225,235,255,.95)');sg.addColorStop(0.3,day?'rgba(255,200,110,.55)':'rgba(170,190,255,.35)');sg.addColorStop(1,'rgba(255,200,110,0)');
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,R*0.2,0,TAU);ctx.fill();
    ctx.fillStyle=day?'#fff6d8':'#eef2ff';ctx.beginPath();ctx.arc(sx,sy,R*0.045,0,TAU);ctx.fill();
    if(!day){ctx.fillStyle='rgba(16,26,52,.9)';ctx.beginPath();ctx.arc(sx+R*0.02,sy-R*0.012,R*0.04,0,TAU);ctx.fill();}
    if(o.hoverHour!=null){
      const a=dialAngle(o.hoverHour);
      ctx.strokeStyle='rgba(159,245,212,.75)';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*R*0.96,cy+Math.sin(a)*R*0.96);ctx.lineTo(cx+Math.cos(a)*R*1.12,cy+Math.sin(a)*R*1.12);ctx.stroke();
    }
    ctx.restore();
    return {sun:[sx,sy],day};
  }

  // --- Giá ngọc kim và chuông Giáp Cốt ---
  function paintChimes(o,T,t){
    const {beam,chimes}=L;
    if(img.xa){
      const c=graded('xa',img.xa,beam,T,'x'+Math.round(o.hour*10),{tint:[0,1,2].map(i=>clamp(0.55+landTint(T)[i]*0.45,0,1))});
      put(c,beam);
    }
    chimes.forEach((c,i)=>{
      const cv=o.cotVan?.[i];
      const kick=chimeKick[i]??0;
      const sway=reduced?0:Math.sin(t*1.3+i*0.9)*0.035+kick*Math.sin(t*14)*0.22;
      ctx.save();ctx.translate(c.x,c.y);ctx.rotate(sway);
      // dây lụa
      ctx.strokeStyle='rgba(232,205,140,.85)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,c.len+c.h*0.06);ctx.stroke();
      const art=cv&&giap.compose(cv,{scale:Math.min(1,c.h*dpr*1.6/512)});
      if(art){
        const w=c.h/2,top=c.len-c.h*(42/512)+c.h*0.06;
        // hồn quang: ánh của ngày, nhân thêm khi trời tối
        const hon=cv.hon*(0.5+T.night*0.6)+(o.viewIndex===i?0.5:0)+(o.hoverChime===i?0.35:0);
        if(hon>0.05){
          const col=cv.primary?KINDS[cv.primary].color:'#ffe6a8';
          ctx.save();ctx.globalCompositeOperation='lighter';
          const g=ctx.createRadialGradient(0,top+c.h*0.45,0,0,top+c.h*0.45,c.h*0.7);
          g.addColorStop(0,rgba(hexRgb(col),Math.min(0.55,hon*0.4)));g.addColorStop(1,rgba(hexRgb(col),0));
          ctx.fillStyle=g;ctx.fillRect(-c.h,top-c.h*0.3,c.h*2,c.h*1.6);ctx.restore();
        }
        if(o.viewIndex===i){ctx.shadowColor='#ffd27a';ctx.shadowBlur=14;}
        ctx.drawImage(litChime(art,T,o.hour),-w/2,top,w,c.h);
        ctx.shadowBlur=0;
      }
      ctx.restore();
    });
  }

  // --- Long Cốt: chòm rồng cuộn quanh Thiên Bàn. Thời gian (vành giờ) được ôm bởi những ngày đã khắc. ---
  function dragonPoints(){
    const {cx,cy,R}=L,rad=R*(L.narrow?1.42:1.5);
    return Array.from({length:SPINE},(_,i)=>{
      const k=i/(SPINE-1),a=Math.PI*0.97+k*Math.PI*1.1;
      const r=rad*(1+0.05*Math.sin(k*TAU*2.5))*(1-0.12*k);
      return [cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.96];
    });
  }
  function paintDragon(o,t,T){
    const vis=Math.max(o.focusSky,T.night*0.3);
    if(vis<0.02)return;
    const pts=dragonPoints(),lit=Math.min(SPINE,o.canCot);
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    // thân: nét mờ cả rồng, nét ngọc đoạn đã thắp
    ctx.strokeStyle=`rgba(220,230,255,${0.26*vis})`;ctx.lineWidth=1;ctx.setLineDash([2,5]);
    ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.setLineDash([]);
    if(lit>1){
      ctx.strokeStyle=`rgba(160,245,215,${0.7*vis})`;ctx.lineWidth=2;ctx.shadowColor='#9ff5d4';ctx.shadowBlur=10;
      ctx.beginPath();pts.slice(0,lit).forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.stroke();ctx.shadowBlur=0;
    }
    pts.forEach(([x,y],i)=>{
      const on=i<lit,mile=MILESTONES.includes(i);
      const nx=pts[Math.min(i+1,pts.length-1)],pv=pts[Math.max(i-1,0)],ang=Math.atan2(nx[1]-pv[1],nx[0]-pv[0])+Math.PI/2;
      const rib=L.R*(mile?0.075:0.045)*(1-i/SPINE*0.5);
      ctx.strokeStyle=on?`rgba(170,250,220,${0.6*vis})`:`rgba(220,230,255,${0.2*vis})`;ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(x-Math.cos(ang)*rib,y-Math.sin(ang)*rib);ctx.lineTo(x+Math.cos(ang)*rib,y+Math.sin(ang)*rib);ctx.stroke();
      const tw=reduced?1:0.8+Math.sin(t*2+i*1.7)*0.2,r=(mile?3.4:2)*(on?1:0.7);
      ctx.fillStyle=on?`rgba(215,255,240,${vis*tw})`:`rgba(220,230,255,${0.42*vis})`;
      if(on){ctx.shadowColor='#9ff5d4';ctx.shadowBlur=mile?16:7;}
      ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.shadowBlur=0;
      if(mile&&o.focusSky>0.05){
        ctx.font=`${L.narrow?10:12}px "Be Vietnam Pro",system-ui,sans-serif`;ctx.textAlign='center';
        ctx.fillStyle=`rgba(236,214,168,${o.focusSky*(on?1:0.55)})`;ctx.shadowColor='#000';ctx.shadowBlur=4;
        const out=Math.hypot(x-L.cx,y-L.cy),ux=(x-L.cx)/out,uy=(y-L.cy)/out;
        ctx.fillText(o.tierNames[MILESTONES.indexOf(i)+1]??'',x+ux*16,y+uy*16+4);ctx.shadowBlur=0;
      }
    });
    // đầu rồng ở đốt mới nhất: hai sừng sao và đôi mắt, ngoảnh theo hướng thân
    const hi=Math.max(1,lit)-1,[hx,hy]=pts[hi],[px,py]=pts[Math.max(0,hi-1)];
    const dir=Math.atan2(hy-py,hx-px)||0,hs=L.R*0.09;
    ctx.translate(hx,hy);ctx.rotate(dir);
    ctx.strokeStyle=`rgba(200,255,235,${0.85*vis})`;ctx.lineWidth=1.4;ctx.shadowColor='#9ff5d4';ctx.shadowBlur=12;
    ctx.beginPath();ctx.moveTo(-hs*0.2,-hs*0.3);ctx.quadraticCurveTo(-hs*0.6,-hs*1.2,-hs*1.3,-hs*1.3);
    ctx.moveTo(-hs*0.2,hs*0.3);ctx.quadraticCurveTo(-hs*0.6,hs*1.2,-hs*1.3,hs*1.3);
    ctx.moveTo(0,-hs*0.35);ctx.lineTo(hs*0.9,0);ctx.lineTo(0,hs*0.35);ctx.stroke();
    ctx.fillStyle=`rgba(255,236,180,${vis})`;ctx.beginPath();ctx.arc(hs*0.25,-hs*0.15,1.8,0,TAU);ctx.arc(hs*0.25,hs*0.15,1.8,0,TAU);ctx.fill();
    ctx.restore();
    // vảy Hồn Văn quanh các đốt đã thắp
    const rand=random(77);
    ctx.save();
    for(let k=0;k<Math.min(o.honVan,40);k++){
      const i=Math.floor(rand()*Math.max(1,lit)),[x,y]=pts[Math.min(i,pts.length-1)];
      const a=rand()*TAU,d=L.R*(0.05+rand()*0.06);
      ctx.fillStyle=k%2?`rgba(232,199,127,${0.85*vis})`:`rgba(159,245,212,${0.85*vis})`;
      ctx.beginPath();ctx.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,1.5,0,TAU);ctx.fill();
    }
    ctx.restore();
  }

  // Chuông nhận sắc giờ: đệm theo (ảnh, giờ) để không dùng filter mỗi khung.
  const litCache=new WeakMap();
  function litChime(art,T,hour){
    const hk=Math.round(hour*10),hit=litCache.get(art);
    if(hit?.hk===hk)return hit.c;
    const c=hit?.c??mk(art.width,art.height),x=c.getContext('2d');
    x.clearRect(0,0,c.width,c.height);x.drawImage(art,0,0);
    const lt=landTint(T).map(v=>clamp(0.45+v*0.6,0,1));
    x.globalCompositeOperation='multiply';x.fillStyle=css(lt);x.fillRect(0,0,c.width,c.height);
    x.globalCompositeOperation='destination-in';x.drawImage(art,0,0);x.globalCompositeOperation='source-over';
    litCache.set(art,{hk,c});
    return c;
  }

  // --- Hồn quang từ chuông lên chòm Long Cốt (Hoán Cốt) ---
  function paintAscent(o,t){
    if(o.focusSky<0.05||!o.cotVan)return;
    const pts=dragonPoints(),lit=Math.min(pts.length,o.canCot);
    ctx.save();ctx.globalCompositeOperation='lighter';
    L.chimes.forEach((c,i)=>{
      const cv=o.cotVan[i];if(!cv||!cv.marks.length)return;
      const target=pts[clamp(lit-(L.chimes.length-i),0,pts.length-1)];
      const sx=c.x,sy=c.top+c.h*0.4,mx=(sx+target[0])/2+(i-3)*L.R*0.08,my=Math.min(sy,target[1])-L.R*0.35;
      const col=hexRgb(KINDS[cv.primary].color);
      for(let k=0;k<7;k++){
        const p=reduced?k/7:((t*0.22+k/7+i*0.137)%1);
        const q=1-p,x=q*q*sx+2*q*p*mx+p*p*target[0],y=q*q*sy+2*q*p*my+p*p*target[1];
        const a=Math.sin(Math.PI*p)*o.focusSky*(0.35+cv.hon*0.65);
        const g=ctx.createRadialGradient(x,y,0,x,y,8);g.addColorStop(0,rgba(col,Math.min(1,a*1.4)));g.addColorStop(1,rgba(col,0));
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,8,0,TAU);ctx.fill();
      }
    });
    ctx.restore();
  }

  // --- Lửa sen (Luyện Cốt) ---
  function paintLotusFire(x,y,s,heat,t,T,breath){
    ctx.save();ctx.globalCompositeOperation='lighter';
    const idle=heat<=0;
    const H=s*(idle?0.9+breath*0.6:1.2+heat*2.6);
    for(let i=0;i<4;i++){
      const ph=t*(3+i)+i*2,sway=reduced?0:Math.sin(ph)*s*0.12;
      const hh=H*(1-i*0.18)*(reduced?1:0.86+Math.sin(ph*1.7)*0.14);
      const g=ctx.createLinearGradient(0,y,0,y-hh);
      if(!idle){g.addColorStop(0,`rgba(255,${210-i*30},110,.6)`);g.addColorStop(0.6,`rgba(255,${120-i*15},40,.35)`);g.addColorStop(1,'rgba(255,70,10,0)');}
      else{g.addColorStop(0,'rgba(160,255,220,.4)');g.addColorStop(0.7,'rgba(90,200,175,.16)');g.addColorStop(1,'rgba(60,160,150,0)');}
      ctx.fillStyle=g;const w=s*(0.5-i*0.09);
      ctx.beginPath();ctx.moveTo(x-w,y);
      ctx.bezierCurveTo(x-w,y-hh*0.5,x+sway-w*0.2,y-hh*0.8,x+sway,y-hh);
      ctx.bezierCurveTo(x+sway+w*0.2,y-hh*0.8,x+w,y-hh*0.5,x+w,y);ctx.fill();
    }
    const r=s*(3+heat*4);
    const light=ctx.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,!idle?`rgba(255,150,60,${0.22+heat*0.25})`:`rgba(120,240,200,${0.08+T.night*0.1+breath*0.1})`);light.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=light;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
    ctx.restore();
  }

  // o: như MD3a.1, thêm cotVan (7 ngày), immerse (0..1), breath (0..1)
  function frame(t,dt,o){
    resize(o.panel);
    const T=tone(o.hour),hk=Math.round(o.hour*10);
    particles.step(dt);shake=Math.max(0,shake-dt*3);seal=Math.max(0,seal-dt*0.7);
    for(const k of Object.keys(chimeKick))chimeKick[k]=Math.max(0,chimeKick[k]-dt*1.2);
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle='#08121a';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(!ready){
      ctx.fillStyle='rgba(236,214,168,.7)';ctx.font='15px system-ui';ctx.textAlign='center';
      ctx.fillText('Linh Cảnh đang hiện hình…',L.cx,L.stage.h/2);ctx.setTransform(1,0,0,1,0,0);return L;
    }
    if(!reduced&&shake>0)ctx.translate((Math.random()-0.5)*shake*8,(Math.random()-0.5)*shake*8);
    const night=T.night;
    const breath=o.breath??0;
    // 1 · sơn thủy + trời
    const nui=coverRect(ART.nuiXa.w,ART.nuiXa.h,L.w,L.h,0.56,ART.nuiXa.horizon,L.cx,L.horizon);
    put(graded('nui',img.nui,nui,T,hk,{sky:true,glow:img.nuiDen,glowK:night*1.6}),nui);
    // 2 · sương trôi ngang núi
    if(!reduced)for(const m of mist){
      m.x=(m.x+m.v*dt+1.4)%1.4;
      const x=(m.x-0.2)*L.w,y=nui.y+nui.h*m.y,rw=L.w*m.s,rh=rw*0.09;
      const g=ctx.createRadialGradient(x,y,0,x,y,rw);g.addColorStop(0,rgba(T.mist,0.16*(1-night*0.4)));g.addColorStop(1,rgba(T.mist,0));
      ctx.save();ctx.translate(x,y);ctx.scale(1,rh/rw);ctx.translate(-x,-y);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rw,0,TAU);ctx.fill();ctx.restore();
    }
    // màn đêm Hoán Cốt và Nhập định
    const veil=Math.max(o.focusSky*0.55,(o.immerse??0)*0.35);
    if(veil>0){ctx.fillStyle=`rgba(4,8,22,${veil})`;ctx.fillRect(0,0,L.w,L.h);}
    // 4 · vách núi hai mép (trung cảnh)
    if(img.vach){
      const vw=Math.max(L.stage.w*1.12,L.R*4.6),vh=vw*ART.vachNui.h/ART.vachNui.w;
      const r={x:L.cx-vw/2,y:L.water-vh*0.86,w:vw,h:vh};
      const tint=landTint(T).map(v=>clamp(v*0.92+0.04,0,1));
      ctx.save();ctx.globalAlpha=0.92;put(graded('vach',img.vach,r,T,hk,{tint}),r);ctx.restore();
    }
    // 5 · ánh nhật/nguyệt trên mặt hồ
    const sunA=dialAngle(o.hour),sunX=L.cx+Math.cos(sunA)*L.R*1.035,day=T.sun>0.3;
    const glintTop=L.horizon+L.R*0.1;
    if(!reduced||true){
      ctx.save();ctx.globalCompositeOperation='lighter';
      const n=26,rr=random(5);
      for(let i=0;i<n;i++){
        const yy=glintTop+(L.h-glintTop)*Math.pow(i/n,1.3),spread=L.R*(0.08+i/n*0.6);
        const x=sunX+(rr()-0.5)*spread*2+(reduced?0:Math.sin(t*1.7+i*1.3)*spread*0.3);
        const a=(day?0.22:0.3)*(0.5+(reduced?0.5:Math.sin(t*3+i*2.1)*0.5))*(day?T.sun:night);
        ctx.fillStyle=day?`rgba(255,236,190,${a})`:`rgba(200,215,255,${a})`;
        ctx.fillRect(x-spread*0.25,yy,spread*0.5,1.2+i/n*2);
      }
      ctx.restore();
    }
    // 6 · Thiên Bàn
    const dial=paintDial(o,T,t);
    // 7 · giá và chuông; Long Cốt ở sau khi chỉ là chòm sao đêm, ra trước khi Hoán Cốt
    const dragonFront=o.focusSky>0.4;
    if(!dragonFront)paintDragon(o,t,T);
    paintChimes(o,T,t);
    // 8 · đài: bóng nước rồi đài
    const heatGlow=o.heat>0?0.6+o.heat*0.8:0;
    const daiGlow=0.25+night*1.1+o.tier*0.06+heatGlow+o.flash*0.8+breath*0.35;
    const daiTint=landTint(T).map(v=>clamp(v*0.9+0.1,0,1));
    const daiC=img.dai&&graded('dai',img.dai,L.dai,T,hk,{tint:daiTint});
    if(daiC){
      // phản chiếu gợn sóng: cắt thành dải ngang, lệch theo sin
      const D=L.dai,rh=D.h*0.55,band=4;
      ctx.save();ctx.globalAlpha=0.28+night*0.12;
      for(let y=0;y<rh;y+=band){
        const off=reduced?0:Math.sin(t*1.6+y*0.12)*(1+y/rh*3);
        const sy=(D.h-y-band)/D.h*daiC.height;
        ctx.drawImage(daiC,0,sy,daiC.width,band/D.h*daiC.height,D.x+off,L.water+y,D.w,band);
      }
      ctx.restore();
      const fade=ctx.createLinearGradient(0,L.water,0,L.water+rh);
      fade.addColorStop(0,'rgba(10,30,40,0)');fade.addColorStop(1,rgba(T.near,0.4));
      ctx.fillStyle=fade;ctx.fillRect(D.x,L.water,D.w,rh);
      put(daiC,D);
      // kim tuyến và đèn đá tự sáng: theo đêm, căn cốt, lửa nung, khoảnh khắc nứt và nhịp thở
      if(img.daiDen){
        ctx.save();ctx.globalCompositeOperation='lighter';
        const pulse=reduced?1:0.92+Math.sin(t*1.4)*0.08;
        for(let k=daiGlow*pulse;k>0.01;k-=1){ctx.globalAlpha=Math.min(1,k);ctx.drawImage(img.daiDen,D.x,D.y,D.w,D.h);}
        ctx.restore();
      }
    }
    // vòng thở trên mặt đài sen (Nhập định) và vòng linh lực theo căn cốt
    const [lx,ly]=L.dai.lotus;
    if((o.immerse??0)>0.02){
      ctx.save();ctx.globalCompositeOperation='lighter';
      const rr=L.R*(0.35+breath*0.6),a=(o.immerse)*(0.25+0.3*(1-breath));
      ctx.strokeStyle=`rgba(159,245,212,${a})`;ctx.lineWidth=2;ctx.shadowColor='#9ff5d4';ctx.shadowBlur=18;
      ctx.beginPath();ctx.ellipse(lx,ly+L.R*0.06,rr,rr*0.22,0,0,TAU);ctx.stroke();
      ctx.beginPath();ctx.ellipse(lx,ly+L.R*0.06,rr*0.7,rr*0.155,0,0,TAU);ctx.stroke();
      ctx.restore();
    }
    // linh quang sau lưng xương: tách xương khỏi vành Thiên Bàn, ấm hơn khi nung
    ctx.save();ctx.globalCompositeOperation='lighter';
    const bl=ctx.createRadialGradient(L.bone.x,L.bone.y,L.S*0.1,L.bone.x,L.bone.y,L.S*0.62);
    const bk=0.16+night*0.14+o.heat*0.2+breath*0.08+o.flash*0.3;
    bl.addColorStop(0,`rgba(255,226,160,${bk})`);bl.addColorStop(0.6,`rgba(160,240,210,${bk*0.35})`);bl.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=bl;ctx.beginPath();ctx.arc(L.bone.x,L.bone.y,L.S*0.62,0,TAU);ctx.fill();ctx.restore();
    // bóng xương lên sen
    ctx.save();ctx.translate(lx,ly+2);ctx.scale(1,0.18);
    const sh=ctx.createRadialGradient(0,0,0,0,0,L.S*0.2);sh.addColorStop(0,'rgba(0,0,0,.4)');sh.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=sh;ctx.beginPath();ctx.arc(0,0,L.S*0.2,0,TAU);ctx.fill();ctx.restore();
    // 9 · xương
    const scaleX=Math.cos(Math.PI*o.face),front=o.face>=0.5;
    const bob=reduced?0:Math.sin(t*1.1)*L.S*0.006-breath*L.S*0.01;
    const drawW=L.S/UNIT*MAP_W,drawH=L.S/UNIT*MAP_H;
    if(boneGL){
      const key=[o.bone.day,front,o.tier,o.heating,Math.round(o.heat*60),JSON.stringify(o.drill),JSON.stringify(o.reveal),JSON.stringify(o.glyph),
        Math.round(o.flash*20),o.bone.holes.map(h=>h.task+h.cracks.length+h.fulfilled).join(),o.bone.chanThoi,o.bone.chanChuong,o.bone.rest?Math.round(t*4):0].join('|');
      if(key!==mapKey){mapKey=key;maps=buildMaps(o.bone,{...o,face:front?1:0,t},maps);boneGL.upload(maps);}
      const ang=Math.atan2(dial.sun[1]-L.bone.y,dial.sun[0]-L.bone.x);
      const la=dial.day?ang:ang+Math.PI,lift=dial.day?1.2:1.6,heatLight=o.heat*0.4;
      boneGL.render({scaleX:Math.abs(scaleX),front,t,
        light:[Math.cos(la),Math.sin(la),lift],
        // ánh trời bớt bão hòa trên ngà để xương giữ màu ngọc ngà như tranh gốc
        lightCol:T.light.map((v,i)=>(0.4+v*0.6)*T.li*0.72+[heatLight,heatLight*0.5,0][i]),
        pillow:2.4,
        amb:T.amb.map((v,i)=>Math.max(v,0.3)+0.1+[0.1,0.07,0.03][i]*night+[0.12,0.07,0.02][i]*o.heat+breath*0.04),
        tint:[1.04,1,0.93],
        rim:[1,0.72,0.32].map(v=>v*(0.16+night*0.22+o.tier*0.03+o.heat*0.3+breath*0.12)),
        glow:1+o.flash+breath*0.3});
      ctx.drawImage(boneGL.canvas,L.bone.x-drawW/2,L.bone.y-drawH/2+bob,drawW,drawH);
    }else{
      ctx.save();ctx.translate(L.bone.x,L.bone.y+bob);paintBone(ctx,o.bone,L.S,{...o,t,face:o.face,lite:reduced});ctx.restore();
    }
    // 10 · lửa sen dưới chân xương
    paintLotusFire(lx,ly,L.R*0.085,o.heat,t,T,breath*(o.immerse??0));
    // Hoán Cốt: màn đêm phủ cả đài, Long Cốt và hồn quang hiện ra phía trước
    if(dragonFront){ctx.fillStyle=`rgba(4,8,22,${o.focusSky*0.38})`;ctx.fillRect(0,0,L.w,L.h);paintDragon(o,t,T);paintAscent(o,t);}
    // 11 · tiền cảnh
    if(img.tien){
      const tw=Math.max(L.stage.w*1.1,720),th=tw*ART.tienCanh.h/ART.tienCanh.w;
      const r={x:L.cx-tw/2,y:L.stage.h-th+th*0.06,w:tw,h:th};
      put(graded('tien',img.tien,r,T,hk,{tint:landTint(T).map(v=>clamp(v*0.95,0,1))}),r);
    }
    // 12 · đom đóm đêm, lá phong ngày, hạt, ấn, Cốt Dư
    ctx.globalCompositeOperation='lighter';
    if(night>0.2&&!reduced)for(const f of fireflies){
      const x=(f.x+Math.sin(t*0.2*f.s+f.p)*0.03)*L.stage.w,y=(f.y+Math.cos(t*0.25*f.s+f.p)*0.02)*L.h,a=night*(0.4+Math.sin(t*2*f.s+f.p)*0.4);
      const g=ctx.createRadialGradient(x,y,0,x,y,6);g.addColorStop(0,`rgba(200,255,170,${a})`);g.addColorStop(1,'rgba(190,255,170,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
    if(!reduced&&night<0.6)for(const p of petals){
      p.y+=p.v*dt;p.x+=Math.sin(t+p.p)*0.0005+0.0003;if(p.y>1.05){p.y=-0.05;p.x=Math.random()*0.45;}
      ctx.save();ctx.translate(p.x*L.stage.w,p.y*L.h);ctx.rotate(t+p.p);ctx.fillStyle='rgba(214,70,48,.8)';
      ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(3,0);ctx.lineTo(0,4);ctx.lineTo(-3,0);ctx.closePath();ctx.fill();ctx.restore();
    }
    if(o.heat>0&&!reduced&&Math.random()<dt*(5+o.heat*16))
      particles.add({x:lx+(Math.random()-0.5)*L.R*0.15,y:ly,vx:(Math.random()-0.5)*20,vy:-(30+Math.random()*60),life:1.8,size:2,color:'#ffb050',glow:8,shrink:true});
    if((o.immerse??0)>0.3&&!reduced&&Math.random()<dt*3)
      particles.add({x:lx+(Math.random()-0.5)*L.R*1.4,y:ly+L.R*0.1,vx:0,vy:-(10+Math.random()*16),life:3.5,size:1.6,color:'#bff7e2',glow:6,alpha:0.7});
    ctx.globalCompositeOperation='lighter';particles.draw(ctx);ctx.globalCompositeOperation='source-over';
    if(seal>0&&!reduced){
      const k=ease(1-seal),a=Math.min(1,seal*1.6);
      ctx.save();ctx.translate(L.bone.x+L.S*0.5,L.bone.y-L.S*0.42);ctx.rotate(-0.12);ctx.scale(1.5-k*0.7,1.5-k*0.7);
      ctx.globalAlpha=a;ctx.fillStyle=sealJade?'#2f9d7c':'#b3362b';
      ctx.fillRect(-L.R*0.13,-L.R*0.13,L.R*0.26,L.R*0.26);
      ctx.fillStyle='#fdf2dc';ctx.font=`700 ${Math.round(L.R*0.19)}px "Noto Serif TC",serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText('卜',0,L.R*0.01);ctx.restore();
    }
    for(let i=0;i<2;i++){
      const on=i<o.cotDu,x=lx+(i?1:-1)*L.R*0.62,y=ly-L.R*0.16+(reduced?0:Math.sin(t*1.6+i)*4);
      ctx.save();ctx.translate(x,y);
      ctx.fillStyle=on?'rgba(200,255,235,.92)':'rgba(200,220,215,.16)';
      if(on){ctx.shadowColor='#9ff5d4';ctx.shadowBlur=18;}
      ctx.beginPath();ctx.moveTo(0,-L.R*0.08);ctx.lineTo(L.R*0.035,0);ctx.lineTo(0,L.R*0.06);ctx.lineTo(-L.R*0.035,0);ctx.closePath();ctx.fill();
      ctx.restore();
    }
    // viền tối Nhập định
    if((o.immerse??0)>0.02){
      const v=ctx.createRadialGradient(L.cx,L.bone.y,L.R*0.9,L.cx,L.bone.y,Math.max(L.w,L.h)*0.75);
      v.addColorStop(0,'rgba(2,6,14,0)');v.addColorStop(1,`rgba(2,6,14,${0.7*o.immerse})`);
      ctx.fillStyle=v;ctx.fillRect(0,0,L.w,L.h);
    }
    ctx.setTransform(1,0,0,1,0,0);
    return L;
  }
  function dialHit(px,py){
    if(!L)return null;
    const dx=px-L.cx,dy=py-L.cy,d=Math.hypot(dx,dy);
    return d>L.R*0.82&&d<L.R*1.36?Math.atan2(dy,dx):null;
  }
  return {frame,burst,kickChime,dialHit,thumbsFor(){},giap,loading,get layout(){return L;},gl:Boolean(boneGL),version:'md3a.2'};
}
function hexRgb(h){return 'rgb('+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',')+')';}
