// Bộ vẽ cảnh Tây Lĩnh liên hoàn: 4 tầng tranh hòa mượt qua sơn mạch thủy mặc, biển mây, Hắc Vụ theo khe và đốm sáng.
import {WORLD,TRAIL,trailXAtY,hash01} from '../../game/tay-linh/geometry.js';
import {skyPaletteAt} from '../../game/tay-linh/sky.js';
import {mistStateAt} from '../../game/tay-linh/mist-model.js';
import * as paint from './paint.js';

const W=WORLD.width,H=WORLD.height;

// Vị trí 4 tầng tranh gối đầu liền mạch từ đỉnh (0) xuống chân núi (2400).
const PLACE={
  summit:{y:40,crop:[380,0,1156,840]},      // tay-linh.webp (1536x1024) -> h=1017 (40..1057): thác đôi ngay tâm, đình & đền cổ đỉnh!
  midAtlas:{y:860,crop:[56,52,1208,776]},   // atlas.webp (1320x880, cắt khung) -> h=899 (860..1759): bia đá, trúc, thác tầng!
  valley:{y:1380,crop:[0,120,1180,720]},    // valley.webp (1600x900) -> h=854 (1380..2234): thung lũng ruộng bậc, cầu đá!
  village:{y:1682,crop:[0,80,1600,820]}     // khoi-nguyen.webp (1600x900) -> h=718 (1682..2400): Thôn Khởi Nguyên & ngọn đèn!
};

// Đèn lồng ấm khớp tọa độ tranh tay-linh.webp và khoi-nguyen.webp.
const sScale=W/PLACE.summit.crop[2];
const SUMMIT_LAMPS=[
  [1442,150,2.3],[1406,184,1.7],[1478,184,1.7],[1375,214,1.4], // Đền cổ đỉnh
  [1164,424,1.5],[1190,428,1.8],[1216,424,1.5],               // Đình lưng chừng
  [1300,462,1.3],[1380,508,1.6],[1450,572,1.3],[790,757,1.4]  // Đèn đá bậc thang
].map(([px,py,size])=>({
  x:(px-PLACE.summit.crop[0])*sScale,
  y:PLACE.summit.y+(py-PLACE.summit.crop[1])*sScale,
  size
}));

const vScale=W/PLACE.village.crop[2];
const VILLAGE_LAMPS=[
  [390,205,1.5],[512,214,1.4],[564,254,1.3],[944,353,1.7],[1138,350,1.7],
  [855,372,1.3],[430,432,1.6],[605,462,1.4],[285,432,1.3],[1228,520,1.4],[1287,676,2.2]
].map(([px,py,size])=>({
  x:(px-PLACE.village.crop[0])*vScale,
  y:PLACE.village.y+(py-PLACE.village.crop[1])*vScale,
  size
}));

// Ngọn đèn chính của Thôn Khởi Nguyên (đèn đá cạnh lối lát đá trong khoi-nguyen.webp).
export const LAMP_WORLD={
  x:(707-PLACE.village.crop[0])*vScale,
  y:PLACE.village.y+(560-PLACE.village.crop[1])*vScale
};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const smooth=t=>t*t*(3-2*t);

// Ba khe Hắc Vụ chảy chậm từ đỉnh Cổng Huyền Độ xuôi xuống theo triền núi (chừa khoảng trong lộ núi & thác).
const LANES=[
  [[.84,.12],[.76,.19],[.65,.28],[.54,.38],[.46,.50],[.44,.62],[.50,.74],[.52,.84]],
  [[.80,.11],[.62,.16],[.42,.24],[.30,.36],[.25,.50],[.28,.65],[.35,.78],[.38,.86]],
  [[.88,.13],[.90,.24],[.84,.37],[.76,.50],[.70,.64],[.64,.76],[.60,.85]]
];
function sampleLane(lane,n=44) {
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
    w:1,h:1,dpr:1,k:1,q:1,baked:null,bakedKey:'',pointer:{x:0,y:0},fade:0,time:0
  };
  const glows={};
  const glow=color=>glows[color]??(glows[color]=paint.bakeGlow(color,96));

  const stars=Array.from({length:140},(_,i)=>({
    x:hash01(9,i,1),y:Math.pow(hash01(9,i,2),1.55)*.58,r:.6+hash01(9,i,3)*1.1,p:hash01(9,i,4)*6.28
  }));

  const cloudSpecs=[];
  const addClouds=(band,count,yMin,yMax,alpha,speed,scale,p,ay)=>{
    for(let i=0;i<count;i++){
      cloudSpecs.push({
        band,p,ay,sprite:Math.floor(hash01(band.length*17+count,i,1)*6),
        x:hash01(band.length*17+count,i,2)*(W+700)-350,
        y:yMin+hash01(band.length*17+count,i,3)*(yMax-yMin),
        scale:scale*(.8+hash01(band.length*17+count,i,4)*.42),
        speed:speed*(.6+hash01(band.length*17+count,i,5)*.8),
        alpha:alpha*(.75+hash01(band.length*17+count,i,6)*.25)
      });
    }
  };
  addClouds('high',4,220,520,.26,1.6,1.3,.56,900);
  addClouds('seam-1',6,830,1040,.58,2.6,1.6,.90,960);     // Biển mây lưng chừng (Thềm Quán Sương)
  addClouds('seam-2',5,1350,1540,.46,2.1,1.55,.96,1460); // Sương nối tầng giữa & thung lũng
  addClouds('seam-3',5,1670,1830,.38,1.7,1.5,1.0,1750);  // Sương nhẹ nối thung lũng & Thôn Khởi Nguyên

  // Hắc Vụ phân lớp thoáng để lộ núi, thác và đền cổ phía sau.
  const puffs=[];
  for(let i=0;i<78;i++){
    const kind=i<46?'lane':i<64?'pool':'summit';
    puffs.push({
      kind,lane:i%3,phase:hash01(21,i,1),size:.50+hash01(21,i,2)*.68,
      jx:(hash01(21,i,3)-.5)*68,jy:(hash01(21,i,4)-.5)*34,
      speed:.6+hash01(21,i,5)*.8,sprite:Math.floor(hash01(21,i,6)*4),
      px:hash01(21,i,7),py:hash01(21,i,8),wob:hash01(21,i,9)*6.28
    });
  }

  function resize(width,height,dpr) {
    st.w=Math.max(1,width);st.h=Math.max(1,height);
    st.dpr=Math.min(st.light?1:2,Math.max(1,dpr||1));
    canvas.width=Math.round(st.w*st.dpr);canvas.height=Math.round(st.h*st.dpr);
    // Trên desktop rộng, lấy trọn chiều ngang núi (W); trên điện thoại 390x844, giữ quy mô cao và rộng để luôn thấy rõ núi & thác!
    st.k=Math.max(st.h/1080,st.w/W);
    const wantQ=clamp(st.k*st.dpr*(st.light?.85:1.25),.75,2);
    st.q=Math.round(wantQ*4)/4;
    st.vignette=null;st.fg=null;
    st.bakedKey='';
  }

  function bakeAll() {
    const pal=st.palette,q=st.q,b={};
    const layer=(c,x,y,w,h,p,ay)=>({c,x,y,w,h,p,ay});
    b.ridges=layer(paint.bakeRidges(pal,q,{width:W+320,height:920,seed:5}),-160,60,W+320,920,.32,450);

    const pSummit=paint.bakePainting(images.tayLinh,pal,q,{
      crop:PLACE.summit.crop,width:W,brightness:1.22,saturate:1.08,contrast:1.03,tintAlpha:.78,maskMoon:true,
      fade:[[0,0],[.12,.22],[.24,.96],[.76,1],[.92,.55],[1,0]]
    });
    b.summit=layer(pSummit.canvas,0,PLACE.summit.y,W,pSummit.height,1,1200);

    const pAtlas=paint.bakePainting(images.atlas,pal,q,{
      crop:PLACE.midAtlas.crop,width:W,brightness:1.06,saturate:1.0,contrast:1.02,tintAlpha:.76,
      fade:[[0,0],[.18,.88],[.34,1],[.72,1],[.90,.48],[1,0]]
    });
    b.midAtlas=layer(pAtlas.canvas,0,PLACE.midAtlas.y,W,pAtlas.height,1,1200);

    const pValley=paint.bakePainting(images.valley,pal,q,{
      crop:PLACE.valley.crop,width:W,brightness:1.10,saturate:1.04,contrast:1.02,tintAlpha:.74,
      fade:[[0,0],[.20,.90],[.36,1],[.74,1],[.92,.45],[1,0]]
    });
    b.valley=layer(pValley.canvas,0,PLACE.valley.y,W,pValley.height,1,1200);

    const pVillage=paint.bakePainting(images.village,pal,q,{
      crop:PLACE.village.crop,width:W,brightness:1.08,saturate:1.06,contrast:1.02,tintAlpha:.78,
      fade:[[0,0],[.22,.82],[.38,1],[1,1]]
    });
    b.village=layer(pVillage.canvas,0,PLACE.village.y,W,pVillage.height,1,1200);

    // Thạch Vệ nhỏ gọn hòa rêu sương, mờ chân cao hơn để đứng tự nhiên trong lớp sương bậc đá.
    b.guard=paint.bakeSprite(images.guard,pal,q,{width:94,brightness:.88,tintAlpha:.72,rim:.18,fadeBottom:.38});
    b.stele=paint.bakeSprite(images.stele,pal,q,{width:82,brightness:1.02,tintAlpha:.64,rim:.16,fadeBottom:.24});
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

  function view(cy,zoom=1) {
    const s=st.k*zoom,visW=st.w/s,visH=st.h/s;
    const cyw=cy*H;
    // Trên màn hình dọc 390x844, giữ trục nhìn ở vùng trung tâm núi (thác, đỉnh, đình, thung lũng, thôn) thay vì chạy sát rìa!
    const desiredX=st.w<720?clamp(trailXAtY(cy)*W,W*.36,W*.68):trailXAtY(cy)*W;
    const left=visW>=W?(W-visW)/2:clamp(desiredX-visW/2,0,W-visW);
    const top=clamp(cyw-visH/2,0,H-visH);
    return {s,left,top,visW,visH,cx:left+visW/2,cy:top+visH/2};
  }
  const lx=(v,x,p,ax)=>((x-(ax+(v.cx-ax)*p))*v.s+st.w/2);
  const ly=(v,y,p,ay)=>((y-(ay+(v.cy-ay)*p))*v.s+st.h/2);
  const shiftX=p=>st.light||st.reduced?0:st.pointer.x*(p-.7)*14;
  const shiftY=p=>st.light||st.reduced?0:st.pointer.y*(p-.7)*9;
  function project(nx,ny,v) {
    return {x:lx(v,nx*W,1,W/2)+shiftX(1),y:ly(v,ny*H,1,1200)+shiftY(1)};
  }

  function drawLayer(ctx2,l,v) {
    const x=lx(v,l.x,l.p,W/2)+shiftX(l.p),y=ly(v,l.y,l.p,l.ay)+shiftY(l.p),w=l.w*v.s,h=l.h*v.s;
    if(x>st.w||y>st.h||x+w<0||y+h<0)return;
    ctx2.drawImage(l.c,x,y,w,h);
  }
  function sprite(ctx2,s,wx,wy,v,{scale=1,alpha=1,flip=false,p=1}={}) {
    const w=s.width*scale*v.s,h=s.height*scale*v.s;
    const x=lx(v,wx,p,W/2)+shiftX(p),y=ly(v,wy,p,1200)+shiftY(p);
    if(x+w<0||x-w>st.w||y<0||y-h>st.h)return;
    ctx2.save();ctx2.globalAlpha*=alpha;
    if(flip){ctx2.translate(x,0);ctx2.scale(-1,1);ctx2.drawImage(s.canvas,-w/2,y-h,w,h);}
    else ctx2.drawImage(s.canvas,x-w/2,y-h,w,h);
    ctx2.restore();
  }

  function drawSky(v,t) {
    const pal=st.palette,off=-(v.cy-260)*.16*v.s;
    const gh=Math.max(st.h*1.35,960*v.s);
    const g=ctx.createLinearGradient(0,off,0,off+gh);
    [0,.30,.66,1].forEach((s,i)=>g.addColorStop(s,pal.sky[i]));
    ctx.fillStyle=g;ctx.fillRect(0,0,st.w,st.h);
    if(pal.starAlpha>.02){
      ctx.fillStyle='#eef5ff';
      for(const star of stars){
        const tw=st.reduced?1:.72+.28*Math.sin(t*1.2+star.p);
        ctx.globalAlpha=pal.starAlpha*tw*.9;
        const sx=star.x*st.w,sy=star.y*st.h*.72+off*.50;
        if(sy<-4||sy>st.h)continue;
        ctx.fillRect(sx,sy,star.r,star.r);
      }
      ctx.globalAlpha=1;
    }
    const c=pal.celestial;
    if(c.alpha>.02){
      const cx=c.u*st.w,cy=(.05+c.v*.38)*st.h+off*.68;
      const r=Math.max(18,Math.min(st.w,st.h)*.028);
      ctx.save();ctx.globalCompositeOperation='screen';
      const halo=r*(c.kind==='sun'?10:7.2);
      ctx.globalAlpha=c.alpha*(c.kind==='sun'?.86:.68);
      ctx.drawImage(glow(c.kind==='sun'?pal.glow:'#cfe6ff'),cx-halo,cy-halo,halo*2,halo*2);
      ctx.globalAlpha=c.alpha;
      const disc=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
      if(c.kind==='sun'){disc.addColorStop(0,'#fffde8');disc.addColorStop(.70,'#fff0b8');disc.addColorStop(1,'rgba(255,220,150,0)');}
      else{disc.addColorStop(0,'#f8fcff');disc.addColorStop(.80,'#dcecf8');disc.addColorStop(1,'rgba(200,225,245,0)');}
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

  function drawTrailThread(v) {
    ctx.save();
    ctx.strokeStyle='#e3c387';
    ctx.globalAlpha=.24;
    ctx.lineWidth=Math.max(1.2,1.6*v.s);
    ctx.setLineDash([4*v.s,9*v.s]);
    ctx.beginPath();
    TRAIL.forEach(([nx,ny],i)=>{
      const p=project(nx,ny,v);
      if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawWater(v,t) {
    if(st.light)return;
    ctx.save();ctx.globalCompositeOperation='screen';
    const pal=st.palette;
    const streak=(x0,y0,len,w,a,speed,count)=>{
      for(let i=0;i<count;i++){
        const ph=st.reduced?i/count:((t*speed+i/count)%1);
        const y=y0+ph*len,al=a*Math.sin(ph*Math.PI);
        const sx=lx(v,x0+(i%3-1)*w*.28,1,W/2)+shiftX(1),sy=ly(v,y,1,1200)+shiftY(1);
        if(sy<-40||sy>st.h+40)continue;
        ctx.globalAlpha=al;ctx.fillStyle=pal.glow;
        ctx.fillRect(sx-w*v.s*.35,sy,Math.max(1,w*v.s*.16),Math.max(6,34*v.s));
      }
    };
    streak(795,295,310,28,.30,.16,10);
    streak(835,1610,210,24,.22,.14,8);
    ctx.restore();
  }

  function lampGlow(v,l,t,strength) {
    if(strength<.03)return;
    const x=lx(v,l.x,1,W/2)+shiftX(1),y=ly(v,l.y,1,1200)+shiftY(1);
    if(x<-140||x>st.w+140||y<-140||y>st.h+140)return;
    const flick=st.reduced?1:1+.04*Math.sin(t*2.8+l.x*.7)+.025*Math.sin(t*6.5+l.y);
    const r=(18+l.size*13)*v.s*flick;
    ctx.globalAlpha=Math.min(1,strength)*.95;
    ctx.drawImage(glow('#ffc266'),x-r,y-r,r*2,r*2);
    const c=r*.28;
    ctx.globalAlpha=Math.min(1,strength+.16);
    ctx.drawImage(glow('#fff7d6'),x-c,y-c,c*2,c*2);
  }

  function drawLamps(v,t) {
    const strength=st.palette.lampStrength;
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const l of VILLAGE_LAMPS)lampGlow(v,l,t,Math.max(.30,strength*.96));
    for(const l of SUMMIT_LAMPS)lampGlow(v,l,t,Math.max(.24,strength*.86));
    // Ngọn đèn chính của Thôn Khởi Nguyên: rực ấm, nổi bật trong màn mở đầu.
    lampGlow(v,{x:LAMP_WORLD.x,y:LAMP_WORLD.y,size:5.6},t,Math.max(.85,strength));
    ctx.restore();
  }

  // Đốm sáng từ đời thực: chỉ là ánh sáng, nhìn thấy rõ ngay cả ban ngày (nhờ viền bóng nhỏ dưới lõi) và lung linh ấm áp ban đêm.
  function drawLights(v,t) {
    if(!st.lights.length)return;
    const pal=st.palette;
    const isDay=pal.phaseId==='day';
    const strength=isDay?.84:.78+pal.lampStrength*.22;
    for(const L of st.lights){
      const x=lx(v,L.x*W,1,W/2)+shiftX(1),y=ly(v,L.y*H,1,1200)+shiftY(1);
      if(x<-50||x>st.w+50||y<-50||y>st.h+50)continue;
      const breath=st.reduced?1:.84+.16*Math.sin(t*L.rate+L.phase);
      const tierScale=[1.22,.96,.76][L.tier];
      const r=(12+L.size*5.2)*tierScale*v.s*breath;
      const core=Math.max(2.1,L.size*.92*tierScale*v.s);

      // Ban ngày thêm một quầng tương phản rất dịu dưới chân đèn để ánh vàng vẫn nhận ra rõ trên nền ngọc sáng.
      if(isDay){
        ctx.save();
        ctx.globalAlpha=.28;
        ctx.fillStyle='#102428';
        ctx.beginPath();ctx.arc(x,y,core*2.3,0,Math.PI*2);ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.globalCompositeOperation='screen';
      ctx.globalAlpha=strength*[.98,.86,.70][L.tier];
      ctx.drawImage(glow(L.color),x-r,y-r,r*2,r*2);
      ctx.globalAlpha=Math.min(1,strength+.18);
      ctx.fillStyle='#fffef2';
      ctx.beginPath();ctx.arc(x,y,core,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
  }

  function drawGuardVeins(v,t) {
    if(st.light)return;
    const pulse=st.reduced?.40:.22+.30*(.5+.5*Math.sin(t*.7));
    ctx.save();ctx.globalCompositeOperation='screen';
    for(const [dx,dy] of [[-52,-36],[64,-42]]){
      const x=lx(v,.58*W+dx,1,W/2)+shiftX(1),y=ly(v,.265*H+dy,1,1200)+shiftY(1);
      const r=20*v.s;
      ctx.globalAlpha=pulse;
      ctx.drawImage(glow('#a5d4bc'),x-r,y-r,r*2,r*2);
    }
    ctx.restore();
  }

  // Hắc Vụ có lớp, có khoảng trong lộ núi và đền cổ phía sau.
  function drawMist(v,t) {
    const m=st.mist,sprites=st.baked.mist,clock=st.reduced?7.5:t;
    const limit=st.light?.38:1;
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
        const u=(P.phase+clock*.012*P.speed*(.45+m.flowSpeed*1.5))%1;
        const idx=Math.max(0,Math.min(end,u*end)),k0=Math.floor(idx),k1=Math.min(end,k0+1),f=idx-k0;
        nx=pts[k0][0]+(pts[k1][0]-pts[k0][0])*f;ny=pts[k0][1]+(pts[k1][1]-pts[k0][1])*f;
        const env=Math.sin(Math.min(1,u*1.04)*Math.PI);
        alpha=Math.pow(Math.max(0,env),.90)*(.18+.28*m.summitDensity)*(.50+.50*clamp(m.descentY/.55,0,1));
        size=P.size*(.72+u*.48);
        nx+=Math.sin(clock*.22+P.wob)*.012;
      }else if(P.kind==='pool'){
        const zone=m.descentY>.68?1:clamp((m.descentY-.45)/.23,0,1);
        nx=.14+P.px*.72+Math.sin(clock*.05*P.speed+P.wob)*.04;
        ny=.69+P.py*.17;
        alpha=m.lowPoolDensity*(.28+.14*Math.sin(clock*.3+P.wob))*zone*(ny>m.descentY+.04?.35:1);
        size=P.size*1.12;
      }else{
        nx=.66+P.px*.30+Math.sin(clock*.08+P.wob)*.015;
        ny=.075+P.py*.12;
        alpha=m.summitDensity*.30;
        size=P.size*1.02;
      }
      if(alpha<.02)continue;
      const sp=sprites[P.sprite];
      const wx=nx*W+P.jx,wy=ny*H+P.jy;
      const sw=sp.width*size*1.25*v.s,sh=sp.height*size*1.25*v.s;
      const x=lx(v,wx,1.04,W/2)+shiftX(1.04)-sw/2,y=ly(v,wy,1.04,1200)+shiftY(1.04)-sh/2;
      if(x>st.w||x+sw<0||y>st.h||y+sh<0)continue;
      ctx.globalAlpha=Math.min(.46,alpha);
      ctx.drawImage(sp.canvas,x,y,sw,sh);drawn++;
    }
    ctx.restore();
    st.puffsDrawn=drawn;
  }

  function drawForeground(v,t,cyNorm) {
    if(st.light||st.w<460)return;
    const targetW=Math.min(115,Math.round(st.w*.09));
    if(!st.fg||st.fg.h!==Math.round(st.h)||st.fg.w!==targetW||st.fg.hour!==st.palette.hour){
      const height=Math.round(st.h*1.3);
      st.fg={
        h:Math.round(st.h),w:targetW,hh:height,hour:st.palette.hour,
        left:paint.bakeBamboo(st.palette,1,{width:targetW,height,seed:5}),
        right:paint.bakeBamboo(st.palette,1,{width:targetW,height,seed:9,flip:true})
      };
    }
    const f=st.fg;
    const sway=st.reduced?0:Math.sin(t*.42)*2;
    const y=-(.55-cyNorm)*st.h*.22-st.h*.08+st.pointer.y*(st.light||st.reduced?0:-5);
    ctx.globalAlpha=.62;
    ctx.drawImage(f.left,-6+sway+st.pointer.x*-5,y,f.w,f.hh);
    ctx.drawImage(f.right,st.w-f.w+6-sway+st.pointer.x*-5,y+26,f.w,f.hh);
    ctx.globalAlpha=1;
  }

  function drawOverlay() {
    const pal=st.palette;
    // Hắt ánh sáng vàng ấm qua sương ở bình minh và hoàng hôn (screen, không đục bùn!).
    if(pal.warmRimAlpha>.02){
      ctx.save();
      ctx.globalCompositeOperation='screen';
      const sunX=pal.celestial.u*st.w,sunY=pal.celestial.v*st.h*.5;
      const rg=ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,Math.max(st.w,st.h)*.85);
      rg.addColorStop(0,pal.warmRim);
      rg.addColorStop(.55,pal.warmRim+'44');
      rg.addColorStop(1,pal.warmRim+'00');
      ctx.globalAlpha=pal.warmRimAlpha;
      ctx.fillStyle=rg;
      ctx.fillRect(0,0,st.w,st.h);
      ctx.restore();
    }
    ctx.globalAlpha=pal.washAlpha;ctx.fillStyle=pal.wash;ctx.fillRect(0,0,st.w,st.h);ctx.globalAlpha=1;
    if(!st.vignette){
      const c=paint.makeCanvas(st.w,st.h),g=c.getContext('2d');
      const rg=g.createRadialGradient(st.w/2,st.h/2,Math.min(st.w,st.h)*.46,st.w/2,st.h/2,Math.hypot(st.w,st.h)*.68);
      rg.addColorStop(0,'rgba(5,10,14,0)');rg.addColorStop(1,'rgba(5,10,14,.38)');
      g.fillStyle=rg;g.fillRect(0,0,st.w,st.h);
      const top=g.createLinearGradient(0,0,0,st.h*.14);
      top.addColorStop(0,'rgba(5,10,14,.46)');top.addColorStop(1,'rgba(5,10,14,0)');
      g.fillStyle=top;g.fillRect(0,0,st.w,st.h*.14);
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
    drawLayer(ctx,B.summit,v);
    drawWater(v,t);
    drawLayer(ctx,B.midAtlas,v);
    drawClouds('seam-1',v,t);
    drawLayer(ctx,B.valley,v);
    drawClouds('seam-2',v,t);
    drawLayer(ctx,B.village,v);
    drawClouds('seam-3',v,t);
    drawTrailThread(v);
    sprite(ctx,B.stele,.42*W+8,.575*H+12,v,{scale:1.02,alpha:.92});
    sprite(ctx,B.guard,.58*W-52,.265*H+14,v,{scale:.84,alpha:.82,flip:true});
    sprite(ctx,B.guard,.58*W+64,.265*H+6,v,{scale:.92,alpha:.86});
    drawGuardVeins(v,t);
    drawMist(v,t);
    drawLamps(v,t);
    drawLights(v,t);
    drawForeground(v,t,cam.y);
    drawOverlay();
  }

  function stats(){return {q:st.q,dpr:st.dpr,puffs:st.puffsDrawn,k:st.k,lights:st.lights.length,light:st.light,reduced:st.reduced,hour:st.palette.hour,phase:st.palette.phaseId};}
  function setPointer(x,y){st.pointer.x=x;st.pointer.y=y;}
  function setFade(f){st.fade=f;}
  return {resize,setHour,setLights,setMode,render,project,view,stats,setPointer,setFade,state:st};
}
