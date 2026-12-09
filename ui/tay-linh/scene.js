// Bộ vẽ cảnh Tây Lĩnh: nhiều lớp parallax, tranh có sẵn hòa vào lớp vẽ bằng mã, Hắc Vụ, đốm sáng và bầu trời theo giờ.
import {WORLD,TRAIL,trailXAtY,hash01} from '../../game/tay-linh/geometry.js';
import {skyPaletteAt,mixColor} from '../../game/tay-linh/sky.js';
import {mistStateAt} from '../../game/tay-linh/mist-model.js';
import * as paint from './paint.js';

const W=WORLD.width,H=WORLD.height;
// Vị trí các tranh trong thế giới (đơn vị thế giới).
const PLACE={
  A:{y:40,crop:[420,0,1116,740]},
  C:{y:1580,crop:[20,200,1150,700]},
  D:{y:H-675,crop:[0,0,1600,900]}
};
// Đèn lồng, cửa sổ sáng trong các tranh, theo tọa độ gốc của từng tranh.
const aScale=W/1116;
const pagoda=[[1440,150,2.2],[1405,185,1.6],[1480,185,1.6],[1372,215,1.5],[1462,128,1.3]];
const pavilion=[[1163,425,1.6],[1190,430,1.8],[1216,426,1.6]];
const stairs=[[1300,462,1.4],[1380,510,1.8],[1450,492,1.3],[1450,572,1.4],[790,757,1.5],[1540,700,1.2]];
const AMBER=[
  ...[...pagoda,...pavilion,...stairs].map(([px,py,size])=>({x:(px-420)*aScale,y:PLACE.A.y+py*aScale,size,kind:'lantern'}))
];
const vScale=W/1600;
const VILLAGE=[[390,205,1.5],[512,214,1.4],[564,254,1.3],[944,353,1.6],[1138,350,1.6],[855,372,1.3],[707,560,2.3],[1287,676,2.3],[430,432,1.6],[605,462,1.4],[285,432,1.3],[1228,520,1.4]]
  .map(([px,py,size])=>({x:px*vScale,y:PLACE.D.y+py*vScale,size,kind:'lantern'}));
export const LAMP_WORLD={x:707*vScale,y:PLACE.D.y+560*vScale};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const smooth=t=>t*t*(3-2*t);

// Các khe Hắc Vụ chảy xuống từ cổng đền, theo tọa độ chuẩn hóa.
const LANES=[
  [[.90,.10],[.84,.16],[.72,.23],[.58,.31],[.46,.40],[.40,.50],[.38,.60],[.46,.69],[.54,.77],[.52,.86],[.46,.93]],
  [[.88,.10],[.74,.12],[.52,.15],[.30,.19],[.17,.28],[.13,.42],[.17,.58],[.25,.72],[.31,.83],[.34,.92]],
  [[.92,.11],[.97,.19],[.94,.32],[.86,.46],[.76,.60],[.68,.70],[.62,.78],[.58,.87],[.55,.93]]
];
function sampleLane(lane,n=48) {
  const out=[];
  for(let i=0;i<n;i++){
    const f=i/(n-1)*(lane.length-1),k=Math.min(lane.length-2,Math.floor(f)),t=smooth(f-k);
    out.push([lane[k][0]+(lane[k+1][0]-lane[k][0])*t,lane[k][1]+(lane[k+1][1]-lane[k][1])*t]);
  }
  return out;
}
const LANE_POINTS=LANES.map(l=>sampleLane(l));

export function createScene(canvas,images) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const st={
    hour:12,palette:skyPaletteAt(12),mist:mistStateAt(12),lights:[],light:false,reduced:false,
    w:1,h:1,dpr:1,k:1,q:1,baked:null,bakedKey:'',pointer:{x:0,y:0},fade:0,time:0,clock:0
  };
  const glows={};
  const glow=color=>glows[color]??(glows[color]=paint.bakeGlow(color,96));

  // ---------- Hạt giống cố định ----------
  const stars=Array.from({length:150},(_,i)=>({x:hash01(9,i,1),y:Math.pow(hash01(9,i,2),1.6)*.85,r:.5+hash01(9,i,3)*1.1,p:hash01(9,i,4)*6.28}));
  const cloudSpecs=[];
  const addClouds=(band,count,yMin,yMax,alpha,speed,scale,p,ay)=>{
    for(let i=0;i<count;i++){
      cloudSpecs.push({band,p,ay,sprite:Math.floor(hash01(band.length*13,i,1)*6),x:hash01(band.length*13,i,2)*(W+700)-350,
        y:yMin+hash01(band.length*13,i,3)*(yMax-yMin),scale:scale*(.8+hash01(band.length*13,i,4)*.5),
        speed:speed*(.6+hash01(band.length*13,i,5)*.8),alpha:alpha*(.75+hash01(band.length*13,i,6)*.25)});
    }
  };
  addClouds('far',8,760,1250,.50,2.2,1.25,.55,1250);
  addClouds('mid',7,980,1500,.66,3.2,1.5,.88,1250);
  addClouds('seam-a',4,740,880,.62,1.6,1.7,1,1250);
  addClouds('near',6,1100,1560,.78,4.2,1.9,1,1250);
  addClouds('seam-c',5,1480,1660,.88,2.4,2.1,1,1250);
  addClouds('seam-d',5,1990,2170,.85,2.0,2.1,1,1250);
  addClouds('high',5,420,700,.40,2.0,1.4,1,1250);

  const puffs=[];
  for(let i=0;i<150;i++){
    const kind=i<86?'lane':i<126?'pool':'summit';
    puffs.push({kind,lane:i%3,phase:hash01(21,i,1),size:.55+hash01(21,i,2)*.9,jx:(hash01(21,i,3)-.5)*70,jy:(hash01(21,i,4)-.5)*40,
      speed:.6+hash01(21,i,5)*.8,sprite:Math.floor(hash01(21,i,6)*4),px:hash01(21,i,7),py:hash01(21,i,8),wob:hash01(21,i,9)*6.28});
  }

  // ---------- Kích thước và nướng ----------
  function resize(width,height,dpr) {
    st.w=Math.max(1,width);st.h=Math.max(1,height);
    st.dpr=Math.min(st.light?1:2,Math.max(1,dpr||1));
    canvas.width=Math.round(st.w*st.dpr);canvas.height=Math.round(st.h*st.dpr);
    st.k=Math.max(st.h/900,st.w/1100);
    const wantQ=clamp(st.k*st.dpr*(st.light?.85:1.25),.7,2);
    st.q=Math.round(wantQ*4)/4;
    st.vignette=null;st.fg=null;
    st.bakedKey='';
  }
  function bakeAll() {
    const pal=st.palette,q=st.q,b={};
    const layer=(c,x,y,w,h,p,ay)=>({c,x,y,w,h,p,ay});
    b.ridges=layer(paint.bakeRidges(pal,q,{width:W+300,height:1250,seed:5}),-150,250,W+300,1250,.30,500);
    b.far=layer(paint.bakePillars(pal,q,{width:W,height:720,seed:31,count:10,minW:60,maxW:110,minH:240,maxH:430,tone:'far',baseFrom:330,baseTo:650}),0,780,W,720,.80,1250);
    b.mid=layer(paint.bakePillars(pal,q,{width:W,height:780,seed:47,count:7,minW:90,maxW:150,minH:330,maxH:560,tone:'mid',baseFrom:390,baseTo:720}),0,780,W,780,.90,1250);
    b.near=layer(paint.bakePillars(pal,q,{width:W,height:920,seed:59,count:5,minW:130,maxW:210,minH:380,maxH:640,tone:'near',baseFrom:600,baseTo:860}),0,720,W,920,1,1250);
    const pa=paint.bakePainting(images.tayLinh,pal,q,{crop:PLACE.A.crop,width:W,brightness:1.55,saturate:1.05,contrast:1.0,tintAlpha:.9,
      fade:[[0,0],[.10,0],[.34,.96],[.58,1],[.78,.9],[1,0]],side:.02});
    b.A=layer(pa.canvas,0,PLACE.A.y,W,pa.height,1,1250);
    const pc=paint.bakePainting(images.valley,pal,q,{crop:PLACE.C.crop,width:W,brightness:1.08,saturate:.98,tintAlpha:.85,
      fade:[[0,0],[.20,1],[.60,1],[1,0]],side:.04});
    b.C=layer(pc.canvas,0,PLACE.C.y,W,pc.height,1,1250);
    const pd=paint.bakePainting(images.village,pal,q,{crop:PLACE.D.crop,width:W,brightness:1.0,saturate:1.0,tintAlpha:1,
      fade:[[0,0],[.30,.9],[.48,1],[1,1]],side:.0});
    b.D=layer(pd.canvas,0,PLACE.D.y,W,pd.height,1,1250);
    b.guard=paint.bakeSprite(images.guard,pal,q,{width:190,brightness:.95,tintAlpha:.8,rim:.18});
    b.stele=paint.bakeSprite(images.stele,pal,q,{width:84,brightness:1,tintAlpha:.8,rim:.14});
    b.clouds=paint.bakeClouds(pal,q);
    b.mist=paint.bakeMist(pal,q);
    st.baked=b;
    st.bakedKey=[st.q,st.light,pal.hour.toFixed(1)].join('|');
  }
  const needBake=()=>st.bakedKey!==[st.q,st.light,st.palette.hour.toFixed(1)].join('|');

  function setHour(hour) {
    const rounded=Math.round(hour*4)/4;
    if(!st.palette||st.palette.hour!==rounded)st.palette=skyPaletteAt(rounded);
    st.mist=mistStateAt(hour);st.hour=hour;
  }
  function setLights(list){st.lights=list;}
  function setMode({light,reduced}) {
    if(light!==undefined)st.light=!!light;
    if(reduced!==undefined)st.reduced=!!reduced;
    st.bakedKey='';
  }

  // ---------- Máy quay ----------
  function view(cy,zoom=1) {
    const s=st.k*zoom,visW=st.w/s,visH=st.h/s;
    const cyw=cy*H,cxw=trailXAtY(cy)*W;
    const left=visW>=W?(W-visW)/2:clamp(cxw-visW/2,0,W-visW);
    const top=clamp(cyw-visH/2,0,H-visH);
    return {s,left,top,visW,visH,cx:left+visW/2,cy:top+visH/2};
  }
  const lx=(v,x,p,ax)=>((x-(ax+(v.cx-ax)*p))*v.s+st.w/2);
  const ly=(v,y,p,ay)=>((y-(ay+(v.cy-ay)*p))*v.s+st.h/2);
  const shiftX=p=>st.light||st.reduced?0:st.pointer.x*(p-.7)*16;
  const shiftY=p=>st.light||st.reduced?0:st.pointer.y*(p-.7)*10;
  function project(nx,ny,v) {
    return {x:lx(v,nx*W,1,W/2)+shiftX(1),y:ly(v,ny*H,1,1250)+shiftY(1)};
  }

  // ---------- Vẽ ----------
  function drawLayer(ctx2,l,v) {
    const x=lx(v,l.x,l.p,W/2)+shiftX(l.p),y=ly(v,l.y,l.p,l.ay)+shiftY(l.p),w=l.w*v.s,h=l.h*v.s;
    if(x>st.w||y>st.h||x+w<0||y+h<0)return;
    ctx2.drawImage(l.c,x,y,w,h);
  }
  function sprite(ctx2,s,wx,wy,v,{scale=1,alpha=1,flip=false,p=1}={}) {
    const w=s.width*scale*v.s,h=s.height*scale*v.s;
    const x=lx(v,wx,p,W/2)+shiftX(p),y=ly(v,wy,p,1250)+shiftY(p);
    ctx2.save();ctx2.globalAlpha*=alpha;
    if(flip){ctx2.translate(x,0);ctx2.scale(-1,1);ctx2.drawImage(s.canvas,-w/2,y-h,w,h);}
    else ctx2.drawImage(s.canvas,x-w/2,y-h,w,h);
    ctx2.restore();
  }
  function drawSky(v,t) {
    const pal=st.palette,off=-(v.cy-300)*.22*v.s;
    const gh=Math.max(st.h*1.3,950*v.s);
    const g=ctx.createLinearGradient(0,off,0,off+gh);
    [0,.34,.7,1].forEach((s,i)=>g.addColorStop(s,pal.sky[i]));
    ctx.fillStyle=g;ctx.fillRect(0,0,st.w,st.h);
    if(pal.starAlpha>.02){
      ctx.fillStyle='#e8f1ff';
      for(const star of stars){
        const tw=st.reduced?1:.72+.28*Math.sin(t*1.2+star.p);
        ctx.globalAlpha=pal.starAlpha*tw*.9;
        const sx=star.x*st.w,sy=star.y*st.h*.8+off*.6;
        if(sy<-4||sy>st.h)continue;
        ctx.fillRect(sx,sy,star.r,star.r);
      }
      ctx.globalAlpha=1;
    }
    const c=pal.celestial;
    if(c.alpha>.02){
      const cx=c.u*st.w,cy=(.05+c.v*.5)*st.h+off*.8;
      const r=Math.max(18,Math.min(st.w,st.h)*.032);
      ctx.save();ctx.globalCompositeOperation='screen';
      const halo=r*(c.kind==='sun'?9:6.5);
      ctx.globalAlpha=c.alpha*(c.kind==='sun'?.85:.62);
      ctx.drawImage(glow(c.kind==='sun'?pal.glow:'#cfe6ff'),cx-halo,cy-halo,halo*2,halo*2);
      ctx.globalAlpha=c.alpha;
      const disc=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
      if(c.kind==='sun'){disc.addColorStop(0,'#fffbe8');disc.addColorStop(.7,'#fff0b8');disc.addColorStop(1,'rgba(255,220,150,0)');}
      else{disc.addColorStop(0,'#f6fbff');disc.addColorStop(.8,'#dcecf8');disc.addColorStop(1,'rgba(200,225,245,0)');}
      ctx.fillStyle=disc;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
  }
  function drawClouds(band,v,t) {
    const cs=st.baked.clouds;
    const skip=st.light?2:1;
    cloudSpecs.forEach((c,i)=>{
      if(c.band!==band||(skip>1&&i%skip))return;
      const sp=cs[c.sprite],w=sp.width*c.scale,span=W+w*1.2;
      const drift=st.reduced?0:t*c.speed;
      const wx=((c.x+drift)%span+span)%span-w*.6;
      const x=lx(v,wx,c.p,W/2)+shiftX(c.p),y=ly(v,c.y,c.p,c.ay)+shiftY(c.p);
      const sw=w*v.s,sh=sp.height*c.scale*v.s;
      if(x>st.w||x+sw<0||y>st.h||y+sh<0)return;
      ctx.globalAlpha=c.alpha;ctx.drawImage(sp.canvas,x,y,sw,sh);
    });
    ctx.globalAlpha=1;
  }
  function drawPath(v) {
    // Lối mòn chỉ hiện ở đoạn không có tranh có sẵn: giữa biển mây và thung lũng.
    ctx.save();
    const pal=st.palette,light=mixColor(pal.glow,'#ffffff',.2);
    const pts=TRAIL.map(([x,y])=>[lx(v,x*W,1,W/2)+shiftX(1),ly(v,y*H,1,1250)+shiftY(1),y]);
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1],my=(a[2]+b[2])/2;
      const vis=smooth(clamp((my-.30)/.06,0,1))*(1-smooth(clamp((my-.60)/.05,0,1)));
      if(vis<.02)continue;
      ctx.globalAlpha=.55*vis;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle=mixColor(pal.near,'#0a1214',.5);ctx.lineWidth=Math.max(3,6.5*v.s);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
      ctx.globalAlpha=.75*vis;ctx.strokeStyle=light;ctx.lineWidth=Math.max(1,2.2*v.s);ctx.setLineDash([Math.max(3,7*v.s),Math.max(3,6*v.s)]);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.setLineDash([]);
    }
    ctx.restore();
  }
  function drawWater(v,t) {
    // Dòng nước Tây Lĩnh: dải sáng mảnh chảy từ thác xuống suối.
    ctx.save();ctx.globalCompositeOperation='screen';
    const pal=st.palette;
    const streak=(x0,y0,len,w,a,speed,count)=>{
      for(let i=0;i<count;i++){
        const ph=st.reduced?i/count:((t*speed+i/count)%1);
        const y=y0+ph*len,al=a*Math.sin(ph*Math.PI);
        const sx=lx(v,x0+(i%3-1)*w*.3,1,W/2)+shiftX(1),sy=ly(v,y,1,1250)+shiftY(1);
        ctx.globalAlpha=al;ctx.fillStyle=pal.glow;
        ctx.fillRect(sx-w*v.s*.5,sy,Math.max(1,w*v.s*.18),Math.max(6,36*v.s));
      }
    };
    streak(656,205,285,30,.32,.16,12);
    ctx.restore();
  }
  function lampGlow(v,l,t,strength) {
    if(strength<.03)return;
    const x=lx(v,l.x,1,W/2)+shiftX(1),y=ly(v,l.y,1,1250)+shiftY(1);
    if(x<-80||x>st.w+80||y<-80||y>st.h+80)return;
    const flick=st.reduced?1:1+.05*Math.sin(t*3.1+l.x*.7)+.03*Math.sin(t*7.7+l.y);
    const r=(14+l.size*10)*v.s*flick;
    ctx.globalAlpha=Math.min(1,strength)*.9;
    ctx.drawImage(glow('#ffb85c'),x-r,y-r,r*2,r*2);
    const c=r*.22;
    ctx.globalAlpha=Math.min(1,strength+.1);
    ctx.drawImage(glow('#fff1c2'),x-c,y-c,c*2,c*2);
  }
  function drawLamps(v,t) {
    const strength=st.palette.lampStrength;
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const l of VILLAGE)lampGlow(v,l,t,strength);
    for(const l of AMBER)lampGlow(v,l,t,strength*.85+.08);
    // Ngọn đèn của thôn: sáng hơn mọi ngọn khác, luôn thấy được.
    const lamp={x:LAMP_WORLD.x,y:LAMP_WORLD.y,size:4.8};
    lampGlow(v,lamp,t,Math.max(.62,strength));
    ctx.restore();
  }
  function drawLights(v,t) {
    if(!st.lights.length)return;
    const pal=st.palette,strength=.55+pal.lampStrength*.45;
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const L of st.lights){
      const x=lx(v,L.x*W,1,W/2)+shiftX(1),y=ly(v,L.y*H,1,1250)+shiftY(1);
      if(x<-40||x>st.w+40||y<-40||y>st.h+40)continue;
      const breath=st.reduced?1:.84+.16*Math.sin(t*L.rate+L.phase);
      const tierScale=[1,.82,.66][L.tier];
      const r=(7+L.size*3.4)*tierScale*v.s*breath;
      ctx.globalAlpha=strength*[.95,.8,.62][L.tier];
      ctx.drawImage(glow(L.color),x-r,y-r,r*2,r*2);
      const c=Math.max(1.4,L.size*.55*tierScale*v.s);
      ctx.globalAlpha=Math.min(1,strength+.2);
      ctx.fillStyle='#fffbe6';ctx.beginPath();ctx.arc(x,y,c,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  function drawMist(v,t) {
    const m=st.mist,sprites=st.baked.mist,clock=st.reduced?7.5:t;
    const limit=st.light?.4:1;
    let drawn=0;
    ctx.save();
    for(let i=0;i<puffs.length;i++){
      const P=puffs[i];
      if(limit<1&&i%5>1)continue;
      let nx,ny,alpha,size;
      if(P.kind==='lane'){
        const pts=LANE_POINTS[P.lane];
        let end=pts.length-1;
        for(let k=0;k<pts.length;k++)if(pts[k][1]>m.descentY){end=k;break;}
        const u=(P.phase+clock*.011*P.speed*(.4+m.flowSpeed*1.6))%1;
        const idx=Math.max(0,Math.min(end,u*end)),k0=Math.floor(idx),k1=Math.min(end,k0+1),f=idx-k0;
        nx=pts[k0][0]+(pts[k1][0]-pts[k0][0])*f;ny=pts[k0][1]+(pts[k1][1]-pts[k0][1])*f;
        const env=Math.sin(Math.min(1,u*1.05)*Math.PI);
        alpha=Math.pow(Math.max(0,env),.8)*(.28+.50*m.summitDensity)*(.55+.45*clamp(m.descentY/.5,0,1));
        size=P.size*(.8+u*.6);
        nx+=Math.sin(clock*.2+P.wob)*.012;
      }else if(P.kind==='pool'){
        const zone=m.descentY>.7?1:clamp((m.descentY-.45)/.25,0,1);
        nx=.12+P.px*.78+Math.sin(clock*.05*P.speed+P.wob)*.05;
        ny=.70+P.py*.24;
        alpha=m.lowPoolDensity*(.48+.28*Math.sin(clock*.3+P.wob))*zone*(ny>m.descentY+.05?.4:1);
        size=P.size*1.5;
      }else{
        nx=.70+P.px*.30+Math.sin(clock*.07+P.wob)*.015;
        ny=.065+P.py*.15;
        alpha=m.summitDensity*.55;
        size=P.size*1.25;
      }
      if(alpha<.02)continue;
      const sp=sprites[P.sprite];
      const wx=nx*W+P.jx,wy=ny*H+P.jy;
      const sw=sp.width*size*1.5*v.s,sh=sp.height*size*1.5*v.s;
      const x=lx(v,wx,1.04,W/2)+shiftX(1.04)-sw/2,y=ly(v,wy,1.04,1250)+shiftY(1.04)-sh/2;
      if(x>st.w||x+sw<0||y>st.h||y+sh<0)continue;
      ctx.globalAlpha=Math.min(.85,alpha);
      ctx.drawImage(sp.canvas,x,y,sw,sh);drawn++;
    }
    ctx.restore();
    st.puffsDrawn=drawn;
  }
  function drawForeground(v,t,cyNorm) {
    if(st.light)return;
    if(!st.fg||st.fg.h!==Math.round(st.h)){
      const width=Math.min(300,st.w*.30),height=Math.round(st.h*1.5);
      st.fg={h:Math.round(st.h),w:width,left:paint.bakeBamboo(st.palette,1,{width,height,seed:5}),right:paint.bakeBamboo(st.palette,1,{width,height,seed:9,flip:true}),hh:height,hour:st.palette.hour};
    }
    const f=st.fg;
    const sway=st.reduced?0:Math.sin(t*.4)*2.5;
    const y=-(.55-cyNorm)*st.h*.35-st.h*.12+st.pointer.y*(st.light||st.reduced?0:-8);
    ctx.globalAlpha=.9;
    ctx.drawImage(f.left,-18+sway+st.pointer.x*-9,y,f.w,f.hh);
    ctx.drawImage(f.right,st.w-f.w+18-sway+st.pointer.x*-9,y+40,f.w,f.hh);
    ctx.globalAlpha=1;
  }
  function drawOverlay(v) {
    const pal=st.palette;
    ctx.globalAlpha=pal.washAlpha;ctx.fillStyle=pal.wash;ctx.fillRect(0,0,st.w,st.h);ctx.globalAlpha=1;
    if(!st.vignette){
      const c=paint.makeCanvas(st.w,st.h),g=c.getContext('2d');
      const rg=g.createRadialGradient(st.w/2,st.h/2,Math.min(st.w,st.h)*.38,st.w/2,st.h/2,Math.hypot(st.w,st.h)*.62);
      rg.addColorStop(0,'rgba(5,10,14,0)');rg.addColorStop(1,'rgba(5,10,14,.62)');
      g.fillStyle=rg;g.fillRect(0,0,st.w,st.h);
      // Lót tối mép trên và mép dưới cho chữ đứng được trong vùng tối.
      const top=g.createLinearGradient(0,0,0,st.h*.16);top.addColorStop(0,'rgba(5,10,14,.55)');top.addColorStop(1,'rgba(5,10,14,0)');
      g.fillStyle=top;g.fillRect(0,0,st.w,st.h*.16);
      st.vignette=c;
    }
    ctx.drawImage(st.vignette,0,0,st.w,st.h);
    if(st.fade>0){ctx.globalAlpha=st.fade;ctx.fillStyle='#05090c';ctx.fillRect(0,0,st.w,st.h);ctx.globalAlpha=1;}
  }

  function render(time,cam) {
    if(needBake())bakeAll();
    const t=time;st.time=t;
    ctx.setTransform(st.dpr,0,0,st.dpr,0,0);
    const v=view(cam.y,cam.zoom);
    st.v=v;
    drawSky(v,t);
    const B=st.baked;
    drawLayer(ctx,B.ridges,v);
    drawClouds('high',v,t);
    drawClouds('far',v,t);
    drawLayer(ctx,B.far,v);
    drawLayer(ctx,B.A,v);
    drawWater(v,t);
    drawClouds('seam-a',v,t);
    drawClouds('mid',v,t);
    drawLayer(ctx,B.mid,v);
    drawLayer(ctx,B.near,v);
    drawClouds('near',v,t);
    drawLayer(ctx,B.C,v);
    drawClouds('seam-c',v,t);
    drawLayer(ctx,B.D,v);
    drawClouds('seam-d',v,t);
    drawPath(v);
    sprite(ctx,B.stele,.36*W+10,.50*H+4,v,{scale:1});
    sprite(ctx,B.guard,.775*W-48,.158*H,v,{scale:.8,flip:true});
    sprite(ctx,B.guard,.775*W+54,.150*H,v,{scale:.95});
    drawLamps(v,t);
    drawLights(v,t);
    drawMist(v,t);
    drawForeground(v,t,cam.y);
    drawOverlay(v);
  }
  function stats(){return {q:st.q,dpr:st.dpr,puffs:st.puffsDrawn,k:st.k,lights:st.lights.length,light:st.light,reduced:st.reduced,hour:st.palette.hour,phase:st.palette.phaseId};}
  function setPointer(x,y){st.pointer.x=x;st.pointer.y=y;}
  function setFade(f){st.fade=f;}
  return {resize,setHour,setLights,setMode,render,project,view,stats,setPointer,setFade,state:st};
}
