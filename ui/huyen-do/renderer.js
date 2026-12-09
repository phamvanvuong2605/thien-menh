// Bộ vẽ Canvas 2D cho ba chặng TL2 (Đường Lên · Huyền Độ Đàn · Mũi Kênh Tây).
// Tái sử dụng vật liệu stone-quilt, moss-quilt, water-quilt, bridge, actors, air và paint có sẵn trong repo.
import {ZONES} from '../../game/huyen-do/zones.js';
import {relicsInZone,RELIC_RADIUS} from '../../game/huyen-do/relics.js';
import {skyPaletteAt,mixColor} from '../../game/tay-linh/sky.js';
import {mistDensityAt,mistStateAt} from '../../game/tay-linh/mist-model.js';
import {hash01} from '../../game/tay-linh/geometry.js';
import * as paint from '../tay-linh/paint.js';
import {drawActor,loadActors} from '../world/actors.js';
import {drawAir} from '../world/air.js';
import {shadow} from '../world/lighting.js';

const FILES={
  tayLinh:'/assets/art/tay-linh.webp',
  village:'/assets/art/khoi-nguyen.webp',
  valley:'/assets/valley.webp',
  guard:'/assets/art/guard.webp',
  stele:'/assets/cinematic/stele.webp',
  gate:'/assets/world/gate.webp',
  bamboo:'/assets/world/bamboo.webp',
  pine:'/assets/world/pine.webp',
  rock:'/assets/world/rock.webp',
  bridge:'/assets/cinematic/bridge.webp',
  stoneQuilt:'/assets/cinematic/stone-quilt.webp',
  mossQuilt:'/assets/cinematic/moss-quilt.webp',
  waterQuilt:'/assets/cinematic/water-quilt.webp'
};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rgba=(hex,a)=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return `rgba(${r},${g},${b},${a})`;
};

function loadImg(src) {
  return new Promise((res,rej)=>{
    const img=new Image();img.decoding='async';
    img.onload=()=>res(img);img.onerror=()=>rej(Error('Không tải được '+src));
    img.src=src;
  });
}

export async function loadJourneyImages() {
  loadActors(0,'traveler');
  const pairs=await Promise.all(Object.entries(FILES).map(async([k,s])=>[k,await loadImg(s)]));
  return Object.fromEntries(pairs);
}

// Đạo cụ ven đường Chặng I (kèm gờ đất đá nâng dưới chân, không bao giờ lơ lửng giữa trời!).
const ASCENT_PROPS=[
  {art:'gate',x:640,y:2935,w:240,alpha:.95,ledge:0},
  {art:'bamboo',x:445,y:2620,w:168,alpha:.94,ledge:78},{art:'bamboo',x:780,y:2585,w:162,alpha:.92,flip:true,ledge:76},
  {art:'bamboo',x:440,y:2425,w:158,alpha:.94,ledge:74},{art:'bamboo',x:815,y:2275,w:162,alpha:.92,flip:true,ledge:76},
  {art:'rock',x:485,y:2245,w:98,alpha:.94,ledge:56},{art:'rock',x:780,y:2105,w:104,alpha:.92,flip:true,ledge:58},
  {art:'bamboo',x:420,y:1965,w:150,alpha:.90,ledge:70},{art:'pine',x:770,y:1865,w:182,alpha:.92,ledge:84},
  {art:'stele',x:385,y:1710,w:92,alpha:.96,ledge:44},
  {art:'rock',x:460,y:1525,w:108,alpha:.92,ledge:58},{art:'pine',x:465,y:1365,w:170,alpha:.90,ledge:82},
  {art:'pine',x:915,y:1235,w:168,alpha:.92,flip:true,ledge:82},
  {art:'rock',x:470,y:1010,w:106,alpha:.92,ledge:58},{art:'rock',x:790,y:960,w:106,alpha:.92,flip:true,ledge:58},
  {art:'guard',x:470,y:790,w:136,alpha:.96,flip:true,ledge:64},{art:'guard',x:775,y:785,w:140,alpha:.96,ledge:64},
  {art:'pine',x:450,y:585,w:168,alpha:.90,ledge:80},{art:'pine',x:830,y:560,w:170,alpha:.92,flip:true,ledge:80}
];

function makeTiledPattern(ctx,img,palette,size=256,tintAmt=.55) {
  const c=paint.makeCanvas(size,size),g=c.getContext('2d');
  g.drawImage(img,0,0,size,size);
  const nightness=clamp((palette.lampStrength-.22)/.78,0,1);
  if(nightness>.02){
    g.globalCompositeOperation='multiply';
    g.globalAlpha=nightness*(palette.phaseId==='dusk'?.48:.78);
    g.fillStyle=palette.phaseId==='dusk'?'#8a6d5e':'#365373';
    g.fillRect(0,0,size,size);
    g.globalCompositeOperation='source-atop';
    g.globalAlpha=nightness*(palette.phaseId==='dusk'?.18:.42);
    g.fillStyle='#091726';
    g.fillRect(0,0,size,size);
    g.globalAlpha=1;
  }
  g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(palette.tint,palette.tintAlpha*tintAmt);
  g.fillRect(0,0,size,size);
  g.globalCompositeOperation='source-over';
  return ctx.createPattern(c,'repeat');
}

export function createJourneyRenderer(canvas,images) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const st={
    w:1,h:1,dpr:1,hour:12,weather:'clear',light:false,reduced:false,
    palette:skyPaletteAt(12),mist:mistStateAt(12),lights:[],
    baked:null,bakedKey:'',cam:{x:640,y:2800,zoom:1}
  };
  const glows={};
  const glow=c=>glows[c]??(glows[c]=paint.bakeGlow(c,84));
  const stars=Array.from({length:110},(_,i)=>({x:hash01(17,i,1),y:Math.pow(hash01(17,i,2),1.5)*.58,r:.6+hash01(17,i,3)*1.1,p:hash01(17,i,4)*6.28}));
  const clouds=Array.from({length:12},(_,i)=>({
    x:hash01(33,i,1)*1800-250,y:hash01(33,i,2),scale:.9+hash01(33,i,3)*.7,
    speed:8+hash01(33,i,4)*14,sprite:i%6,alpha:.38+hash01(33,i,5)*.28
  }));

  function resize(w,h,dpr) {
    st.w=Math.max(1,w);st.h=Math.max(1,h);
    st.dpr=Math.min(st.light?1:1.5,Math.max(1,dpr||1));
    canvas.width=Math.round(st.w*st.dpr);canvas.height=Math.round(st.h*st.dpr);
  }
  function setEnv({hour,weather,light,reduced,lights}) {
    if(hour!==undefined){
      const r=Math.round(hour*4)/4;
      st.hour=hour;st.palette=skyPaletteAt(r);st.mist=mistStateAt(hour);
    }
    if(weather!==undefined)st.weather=weather;
    if(light!==undefined)st.light=!!light;
    if(reduced!==undefined)st.reduced=!!reduced;
    if(lights!==undefined)st.lights=lights;
  }

  function ensureBaked() {
    const key=`${st.palette.hour.toFixed(1)}|${st.light}`;
    if(st.bakedKey===key&&st.baked)return st.baked;
    const pal=st.palette,q=st.light?.75:.9;
    const b={};
    b.ridges=paint.bakeRidges(pal,q,{width:1600,height:760,seed:11});
    b.westRidges=paint.bakeRidges(pal,q,{width:1600,height:760,seed:29});
    b.clouds=paint.bakeClouds(pal,q);
    b.mist=paint.bakeMist(pal,q);
    b.stonePat=makeTiledPattern(ctx,images.stoneQuilt,pal,220,.45);
    b.mossPat=makeTiledPattern(ctx,images.mossQuilt,pal,220,.50);
    b.waterPat=makeTiledPattern(ctx,images.waterQuilt,pal,220,.38);
    b.villageBg=paint.bakePainting(images.village,pal,q,{crop:[0,120,1600,780],width:1280,dayArt:true,tintAlpha:.78,fade:[[0,0],[.22,.82],[.55,1],[1,1]]});
    b.summitBg=paint.bakePainting(images.tayLinh,pal,q,{crop:[380,0,1156,740],width:1280,dayArt:false,tintAlpha:.72,maskMoon:true,fade:[[0,0],[.18,.88],[.75,.95],[1,0]]});
    b.valleyBg=paint.bakePainting(images.valley,pal,q,{crop:[0,120,1200,740],width:1360,dayArt:true,tintAlpha:.72,fade:[[0,0],[.25,.85],[.82,.95],[1,0]]});
    b.sprites={};
    for(const k of ['guard','stele','gate','bamboo','pine','rock','bridge']){
      b.sprites[k]=paint.bakeSprite(images[k],pal,q,{width:Math.min(260,images[k].naturalWidth),tintAlpha:.65,rim:.14,fadeBottom:k==='guard'?.14:.04});
    }
    st.baked=b;st.bakedKey=key;
    return b;
  }

  function baseZoom(zoneId,lookoutBlend) {
    const narrow=st.w<720;
    const base=narrow?clamp(st.w/520,.72,.92):clamp(Math.min(st.w/1080,st.h/680),.88,1.15);
    if(zoneId==='mui-kenh-tay'&&lookoutBlend>0)return base*(1-.38*lookoutBlend);
    return base;
  }
  function screenToWorld(sx,sy){return {x:(sx-st.w/2)/st.cam.zoom+st.cam.x,y:(sy-st.h/2)/st.cam.zoom+st.cam.y};}
  function worldToScreen(wx,wy){return {x:(wx-st.cam.x)*st.cam.zoom+st.w/2,y:(wy-st.cam.y)*st.cam.zoom+st.h/2};}

  function drawBackdrop(zoneId,elev,t,B) {
    const pal=st.palette;
    const g=ctx.createLinearGradient(0,0,0,st.h);
    [0,.34,.70,1].forEach((s,i)=>g.addColorStop(s,pal.sky[i]));
    ctx.fillStyle=g;ctx.fillRect(0,0,st.w,st.h);

    if(pal.starAlpha>.04){
      ctx.fillStyle='#eef5ff';
      for(const s of stars){
        const tw=st.reduced?1:.72+.28*Math.sin(t*1.1+s.p);
        ctx.globalAlpha=pal.starAlpha*tw*.85;
        ctx.fillRect(s.x*st.w,s.y*st.h*.62,s.r,s.r);
      }
      ctx.globalAlpha=1;
    }

    const c=pal.celestial;
    if(c.alpha>.03){
      const cx=c.u*st.w,cy=(.08+c.v*.34)*st.h;
      const r=Math.max(16,Math.min(st.w,st.h)*.028);
      ctx.save();ctx.globalCompositeOperation='screen';
      const halo=r*(c.kind==='sun'?8.5:6.5);
      ctx.globalAlpha=c.alpha*(c.kind==='sun'?.78:.62);
      ctx.drawImage(glow(c.kind==='sun'?pal.glow:'#cfe6ff'),cx-halo,cy-halo,halo*2,halo*2);
      ctx.globalAlpha=c.alpha;
      ctx.fillStyle=c.kind==='sun'?'#fff6cc':'#eef6ff';
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }

    const ridgeImg=zoneId==='mui-kenh-tay'?B.westRidges:B.ridges;
    const ridgeY=st.h*(.12+elev*.32);
    const rw=Math.max(st.w*1.18,1200),rh=rw*(ridgeImg.height/ridgeImg.width);
    ctx.globalAlpha=.92;
    ctx.drawImage(ridgeImg,(st.w-rw)/2-(st.cam.x-640)*.08,ridgeY,rw,rh);
    ctx.globalAlpha=1;

    if(zoneId==='mui-kenh-tay'){
      const vw=Math.max(st.w*1.1,1100),vh=vw*(B.valleyBg.height/B.valleyBg.width);
      ctx.save();
      ctx.globalAlpha=.86;
      ctx.drawImage(B.valleyBg.canvas,(st.w-vw)/2-(st.cam.x-640)*.14,st.h*.28,vw,vh);
      const rx=st.w*.34,ry=st.h*.62;
      if(pal.lampStrength>.45){
        ctx.globalCompositeOperation='screen';
        for(const [dx,dy] of [[0,0],[28,12],[-18,18]]){
          const dr=15;
          ctx.globalAlpha=.80*pal.lampStrength;
          ctx.drawImage(glow('#ffd788'),rx+dx-dr,ry+dy-dr,dr*2,dr*2);
          ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.arc(rx+dx,ry+dy,1.9,0,Math.PI*2);ctx.fill();
        }
      }else if(!st.light){
        ctx.strokeStyle='rgba(240,246,242,.40)';ctx.lineWidth=1.8;
        for(const ox of [0,26]){
          ctx.beginPath();
          ctx.moveTo(rx+ox,ry);
          ctx.quadraticCurveTo(rx+ox+6+Math.sin(t*.5+ox)*4,ry-18,rx+ox+14,ry-44);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    const cloudYBase=zoneId==='mui-kenh-tay'?st.h*.52:st.h*(.26+elev*.42);
    const skip=st.light?2:1;
    clouds.forEach((cl,i)=>{
      if(i%skip)return;
      const sp=B.clouds[cl.sprite];
      const drift=st.reduced?0:t*cl.speed;
      const span=st.w+sp.width*cl.scale;
      const x=((cl.x+drift)%span+span)%span-sp.width*cl.scale*.5;
      const y=cloudYBase+(cl.y-.5)*st.h*.28;
      ctx.globalAlpha=cl.alpha*(zoneId==='huyen-do-dan'?.35:.72);
      ctx.drawImage(sp.canvas,x,y,sp.width*cl.scale*.8,sp.height*cl.scale*.8);
    });
    ctx.globalAlpha=1;
  }

  // Vẽ mỏm đất rêu + vách đá tối nâng dưới chân mọi đạo cụ ven sườn núi để tuyệt đối không lơ lửng!
  function drawLedge(x,y,r,B) {
    if(!r)return;
    ctx.save();
    ctx.fillStyle='rgba(5,12,16,.78)';
    ctx.beginPath();ctx.ellipse(x,y+24,r*1.08,r*.56,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=B.mossPat;
    ctx.beginPath();ctx.ellipse(x,y+4,r,r*.52,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(12,24,24,.55)';ctx.lineWidth=2.5;ctx.stroke();
    ctx.restore();
  }

  function drawAscentGround(B,t) {
    const z=ZONES['duong-len'],pal=st.palette;
    ctx.save();
    ctx.globalAlpha=.90;
    ctx.drawImage(B.villageBg.canvas,0,2480,1280,520);
    ctx.drawImage(B.summitBg.canvas,0,0,1280,620);
    ctx.restore();

    // Vách đất rêu nâng đỡ cả sườn núi & dưới chân các cụm cây đá
    for(const p of ASCENT_PROPS)if(p.ledge)drawLedge(p.x,p.y,p.ledge,B);

    ctx.save();
    ctx.lineCap='round';ctx.lineJoin='round';
    const traceRoad=(widthPad,fill,offsetY=0)=>{
      ctx.strokeStyle=fill;
      for(const [a,b,w] of z.links){
        const p=z.waypoints[a],q=z.waypoints[b];
        ctx.lineWidth=(w+widthPad)*2;
        ctx.beginPath();ctx.moveTo(p.x,p.y+offsetY);ctx.lineTo(q.x,q.y+offsetY);ctx.stroke();
      }
      ctx.fillStyle=fill;
      for(const [k,r] of z.clearings){
        const p=z.waypoints[k];
        ctx.beginPath();ctx.ellipse(p.x,p.y+offsetY,r+widthPad,(r+widthPad)*.82,0,0,Math.PI*2);ctx.fill();
      }
    };
    // Bóng vách đá sâu + bờ rêu thật (moss-quilt) + mặt đường đá lát thật (stone-quilt)!
    traceRoad(38,'rgba(5,12,16,.76)',48);
    traceRoad(22,B.mossPat,12);
    traceRoad(4,B.stonePat,0);
    // Viền bóng tối nhẹ dọc mép đường đá
    ctx.globalAlpha=.35;traceRoad(4,'#0d191c',0);ctx.globalAlpha=1;
    traceRoad(0,B.stonePat,0);
    ctx.restore();

    // Bậc đá chỉ vẽ ở đoạn dốc rõ (tránh chồng chéo chữ X ở khúc cua!)
    ctx.save();
    ctx.strokeStyle='rgba(15,24,26,.34)';ctx.lineWidth=2;
    const stairLinks=z.links.filter(([a,b])=>!(a==='terraceApproach'&&b==='terraceNorth')&&!(a==='steleYard'&&b==='climbMid'));
    for(const [a,b,w] of stairLinks){
      const p=z.waypoints[a],q=z.waypoints[b];
      const dist=Math.hypot(q.x-p.x,q.y-p.y);
      const count=Math.floor(dist/28);
      const nx=-(q.y-p.y)/dist,ny=(q.x-p.x)/dist;
      for(let i=2;i<count-1;i++){
        const f=i/count,mx=p.x+(q.x-p.x)*f,my=p.y+(q.y-p.y)*f;
        const hw=w*.56;
        ctx.beginPath();ctx.moveTo(mx-nx*hw,my-ny*hw*.5);ctx.lineTo(mx+nx*hw,my+ny*hw*.5);ctx.stroke();
      }
    }
    ctx.restore();

    // Suối Thanh Trúc dùng vật liệu nước thật (water-quilt) + gợn sáng mềm + cầu đá thật (bridge.webp)
    ctx.save();
    ctx.strokeStyle=B.waterPat;ctx.lineWidth=118;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-40,2250);ctx.bezierCurveTo(320,2345,760,2385,1320,2465);ctx.stroke();
    ctx.strokeStyle='rgba(16,58,68,.38)';ctx.lineWidth=124;
    ctx.beginPath();ctx.moveTo(-40,2250);ctx.bezierCurveTo(320,2345,760,2385,1320,2465);ctx.stroke();
    ctx.strokeStyle=rgba(pal.glow,.34);ctx.lineWidth=2.2;
    for(let i=0;i<18;i++){
      const phase=st.reduced?i/18:((t*.14+i/18)%1);
      const wx=phase*1260,wy=2260+phase*195+Math.sin(phase*14+i)*14;
      ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx+32,wy+5);ctx.stroke();
    }
    const br=B.sprites.bridge;
    if(br){
      ctx.drawImage(br.canvas,615-102,2365-72,204,144);
    }
    ctx.restore();

    // Máng đá vỡ bậc thang ở Lối Nước Cũ
    ctx.save();
    ctx.strokeStyle='#616f6a';ctx.lineWidth=16;ctx.lineCap='butt';
    ctx.beginPath();ctx.moveTo(540,1740);ctx.lineTo(615,1890);ctx.lineTo(590,1965);ctx.stroke();
    ctx.strokeStyle='#1d3436';ctx.lineWidth=7;
    ctx.beginPath();ctx.moveTo(540,1740);ctx.lineTo(615,1890);ctx.lineTo(590,1965);ctx.stroke();
    ctx.restore();

    // Thềm Quán Sương: gờ đá cổ + ba rãnh nan quạt khắc chìm vào nền đá + cột đá đo gió có khối
    ctx.save();
    const tx=858,ty=1292;
    for(const [ang,bright] of [[-.48,.28],[0,.58],[.48,.28]]){
      const ex=tx-8+Math.cos(ang)*112,ey=ty+Math.sin(ang)*54;
      ctx.strokeStyle='rgba(7,15,18,.68)';ctx.lineWidth=7;
      ctx.beginPath();ctx.moveTo(tx-10,ty);ctx.lineTo(ex,ey);ctx.stroke();
      ctx.strokeStyle=`rgba(182,226,216,${bright})`;ctx.lineWidth=2.8;
      ctx.beginPath();ctx.moveTo(tx-10,ty-1);ctx.lineTo(ex,ey-1);ctx.stroke();
    }
    // Bóng + thân cột đá lập thể
    shadow(ctx,22,9,.42);
    ctx.fillStyle='#4d5b58';ctx.fillRect(tx-13,ty-78,26,80);
    ctx.fillStyle='#6d7b76';ctx.fillRect(tx-13,ty-78,12,80);
    ctx.strokeStyle='#192628';ctx.lineWidth=2;ctx.strokeRect(tx-13,ty-78,26,80);
    // Đế và chỏm đá
    ctx.fillStyle='#5c6966';ctx.fillRect(tx-18,ty-4,36,8);
    ctx.beginPath();ctx.moveTo(tx-15,ty-78);ctx.lineTo(tx,ty-88);ctx.lineTo(tx+15,ty-78);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(235,232,216,.58)';ctx.lineWidth=1.4;
    for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(tx-9,ty-14-k*10);ctx.lineTo(tx+9,ty-14-k*10);ctx.stroke();}
    ctx.restore();

    // Cọc dây đầu cổng thôn
    ctx.save();
    ctx.strokeStyle='#7a6345';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(560,2825);ctx.quadraticCurveTo(590,2805,610,2765);ctx.stroke();
    for(const [cx,cy] of [[560,2825],[610,2765]]){
      ctx.fillStyle='#5c4530';ctx.fillRect(cx-5,cy-30,10,32);
      ctx.fillStyle='#e3c387';ctx.fillRect(cx-5,cy-24,10,3);ctx.fillRect(cx-5,cy-15,10,3);
    }
    ctx.restore();

    drawPortalArch(640,235,'Cổng Huyền Độ',t);

    // Đốm sáng TL1 dọc triền núi (chỉ là ánh sáng, dừng trước cổng đền)
    if(st.lights.length){
      ctx.save();ctx.globalCompositeOperation='screen';
      const strength=.68+pal.lampStrength*.32;
      for(const L of st.lights){
        const wx=L.x*1280,wy=480+L.y*2420;
        const br=st.reduced?1:.84+.16*Math.sin(t*L.rate+L.phase);
        const r=(10+L.size*4)*br;
        ctx.globalAlpha=strength*.88;
        ctx.drawImage(glow(L.color),wx-r,wy-r,r*2,r*2);
        ctx.fillStyle='#fffef0';ctx.beginPath();ctx.arc(wx,wy,Math.max(1.8,L.size*.75),0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawTempleGround(B,t) {
    const pal=st.palette,cx=640,cy=520;
    ctx.save();
    ctx.fillStyle='rgba(4,10,14,.86)';
    ctx.beginPath();ctx.ellipse(cx,cy+26,488,438,0,0,Math.PI*2);ctx.fill();
    // Nền sân tròn dùng chất liệu đá cổ stone-quilt + rêu vành ngoài
    ctx.fillStyle=B.stonePat;
    ctx.strokeStyle='#867452';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(cx,cy,468,418,0,0,Math.PI*2);ctx.fill();ctx.stroke();

    // Bóng mái hành lang che vành ngoài, sáng rõ ở khoảng trời mở giữa sân
    ctx.save();
    ctx.beginPath();ctx.ellipse(cx,cy,466,416,0,0,Math.PI*2);ctx.ellipse(cx,cy,328,286,0,0,Math.PI*2,true);
    ctx.fillStyle='rgba(7,15,21,.46)';ctx.fill('evenodd');
    ctx.restore();

    ctx.save();ctx.globalCompositeOperation='screen';
    const skySpot=ctx.createRadialGradient(cx,cy-20,30,cx,cy,310);
    skySpot.addColorStop(0,rgba(pal.glow,pal.phaseId==='night'?.18:.26));
    skySpot.addColorStop(1,rgba(pal.glow,0));
    ctx.fillStyle=skySpot;ctx.beginPath();ctx.ellipse(cx,cy,320,280,0,0,Math.PI*2);ctx.fill();
    ctx.restore();

    ctx.strokeStyle='rgba(227,195,135,.22)';ctx.lineWidth=2;
    for(const r of [200,290,380]){ctx.beginPath();ctx.ellipse(cx,cy,r,r*.88,0,0,Math.PI*2);ctx.stroke();}

    // Hai rãnh xả từ Giếng Trầm
    ctx.strokeStyle='#0a161c';ctx.lineWidth=22;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(cx-75,cy-75);ctx.lineTo(340,185);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,cy+110);ctx.lineTo(640,945);ctx.stroke();
    ctx.strokeStyle='rgba(165,212,188,.38)';ctx.lineWidth=8;
    ctx.beginPath();ctx.moveTo(cx,cy+110);ctx.lineTo(640,945);ctx.stroke();

    // Thanh đá đối trọng nối 4 pho Thạch Vệ
    ctx.strokeStyle='#536260';ctx.lineWidth=13;
    for(const [gx,gy] of [[258,645],[258,405],[1022,645],[1022,405]]){
      ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+(cx-gx)*.34,gy+(cy-gy)*.34);ctx.stroke();
    }

    // Giếng Trầm
    ctx.fillStyle=B.stonePat;ctx.strokeStyle='#9a8966';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(cx,cy,124,108,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let b=0;b<6;b++){
      const f=1-b*.13;
      ctx.fillStyle=b===5?'#04080d':`rgba(${12-b*2},${24-b*3},${32-b*4},1)`;
      ctx.beginPath();ctx.ellipse(cx,cy+b*3,102*f,86*f,0,0,Math.PI*2);ctx.fill();
      if(b===0){ctx.strokeStyle='rgba(165,212,188,.52)';ctx.lineWidth=3;ctx.stroke();}
    }
    const breath=st.reduced?.5:.5+.5*Math.sin(t*.75);
    for(let k=0;k<4;k++){
      const sp=B.mist[k%B.mist.length];
      const ang=t*.18+k*1.57,rad=22+breath*34;
      const mx=cx+Math.cos(ang)*rad,my=cy+Math.sin(ang)*rad*.65;
      ctx.globalAlpha=.38+.22*breath;
      ctx.drawImage(sp.canvas,mx-110,my-70,220,140);
    }
    ctx.globalAlpha=1;

    drawPortalArch(640,945,'Cửa Nam · Ra Đường Lên',t);
    drawPortalArch(340,185,'Khe Kênh Tây',t);
    ctx.restore();
  }

  function drawBehindGround(B,t) {
    const pal=st.palette;
    ctx.save();
    // Khối sống đá cổ gồ ghề tự nhiên (không còn hình chày đều!), vươn ra vực mây phía tây
    const ridgePoly=[
      [680,935],[865,915],[910,820],[880,695],[775,580],[695,435],[695,295],[655,205],
      [565,185],[470,235],[430,340],[475,450],[535,565],[605,715],[635,845]
    ];
    const tracePoly=(dx,dy)=>{
      ctx.beginPath();
      ridgePoly.forEach(([px,py],i)=>{if(i===0)ctx.moveTo(px+dx,py+dy);else ctx.lineTo(px+dx,py+dy);});
      ctx.closePath();
    };
    // Vách đá sâu đổ xuống biển mây
    tracePoly(6,58);ctx.fillStyle='rgba(5,11,16,.80)';ctx.fill();
    tracePoly(2,22);ctx.fillStyle=B.mossPat;ctx.fill();
    tracePoly(0,0);ctx.fillStyle=B.stonePat;ctx.fill();
    ctx.strokeStyle='rgba(20,34,36,.65)';ctx.lineWidth=3;ctx.stroke();

    // Con kênh đá cổ chạy dọc mũi đá tới đầu gãy (575, 192)
    ctx.strokeStyle='#63716c';ctx.lineWidth=26;ctx.lineCap='butt';
    ctx.beginPath();ctx.moveTo(780,825);ctx.lineTo(645,595);ctx.lineTo(590,460);ctx.lineTo(575,192);ctx.stroke();
    ctx.strokeStyle=B.waterPat;ctx.lineWidth=14;
    ctx.beginPath();ctx.moveTo(780,825);ctx.lineTo(645,595);ctx.lineTo(590,460);ctx.lineTo(575,192);ctx.stroke();
    ctx.strokeStyle=rgba(pal.glow,.55);ctx.lineWidth=3;
    for(let i=0;i<8;i++){
      const f=st.reduced?i/8:((t*.22+i/8)%1);
      const wy=760-f*560,wx=740-f*165;
      ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx-5,wy-24);ctx.stroke();
    }
    // Màn bụi nước mịn bay xuống từ đầu kênh gãy bằng glow mềm (không còn chấm tròn rời!)
    ctx.save();ctx.globalCompositeOperation='screen';
    for(let i=0;i<6;i++){
      const f=st.reduced?i/6:((t*.38+i/6)%1);
      const px=575+(i%3-1)*10,py=190-f*58,rad=16+f*26;
      ctx.globalAlpha=(1-f)*.32;
      ctx.drawImage(glow('#dff4f2'),px-rad,py-rad,rad*2,rad*2);
    }
    ctx.restore();

    // Vòng đá tĩnh lặng trên đầu Mũi Kênh Tây
    ctx.strokeStyle='rgba(227,195,135,.32)';ctx.lineWidth=1.8;ctx.setLineDash([6,8]);
    ctx.beginPath();ctx.ellipse(575,275,64,48,0,0,Math.PI*2);ctx.stroke();
    ctx.setLineDash([]);

    drawPortalArch(790,880,'Quay lại Huyền Độ Đàn',t);
    ctx.restore();
  }

  function drawPortalArch(x,y,label,t) {
    const pulse=st.reduced?.7:.62+.26*Math.sin(t*2.1);
    ctx.save();
    ctx.globalCompositeOperation='screen';
    const r=64;
    ctx.globalAlpha=.42*pulse;
    ctx.drawImage(glow('#e3c387'),x-r,y-r,r*2,r*2);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle='rgba(227,195,135,.72)';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y,36,22,0,0,Math.PI*2);ctx.stroke();
    ctx.font='600 12.5px "Noto Serif",Georgia,serif';
    const tw=ctx.measureText(label).width+20;
    ctx.fillStyle='rgba(11,18,23,.86)';ctx.strokeStyle='rgba(227,195,135,.52)';ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(x-tw/2,y-44,tw,23,3);ctx.fill();ctx.stroke();
    ctx.fillStyle='#f5f1e6';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(label,x,y-32.5);
    ctx.restore();
  }

  // Bước 1: vẽ đốm sáng mặt đất của dấu tích (nằm dưới chân nhân vật).
  function drawRelicMarkers(zoneId,playerPos,seenSet,t) {
    for(const r of relicsInZone(zoneId)){
      const dist=Math.hypot(playerPos.x-r.x,playerPos.y-r.y);
      const near=dist<=RELIC_RADIUS;
      const seen=seenSet.has(r.id);
      const pulse=st.reduced?1:.76+.24*Math.sin(t*2.6+r.x*.05);
      const color=seen?'#a5d4bc':'#e3c387';
      ctx.save();
      ctx.globalCompositeOperation='screen';
      const gr=(near?36:20)*pulse;
      ctx.globalAlpha=(near?.88:.48)*pulse;
      ctx.drawImage(glow(color),r.x-gr,r.y-gr,gr*2,gr*2);
      ctx.restore();

      ctx.save();
      ctx.translate(r.x,r.y);
      ctx.rotate(Math.PI/4);
      ctx.fillStyle=seen?'#a5d4bc':'#f3d89c';
      ctx.strokeStyle='#0b1217';ctx.lineWidth=2;
      const s=near?6.5:4.8;
      ctx.fillRect(-s,-s,s*2,s*2);ctx.strokeRect(-s,-s,s*2,s*2);
      ctx.restore();
    }
  }

  // Bước 2: vẽ nhãn tên dấu tích SAU nhân vật và đạo cụ để KHÔNG BAO GIỜ bị che chữ!
  function drawRelicLabels(zoneId,playerPos,seenSet) {
    for(const r of relicsInZone(zoneId)){
      const dist=Math.hypot(playerPos.x-r.x,playerPos.y-r.y);
      if(dist>RELIC_RADIUS)continue;
      const seen=seenSet.has(r.id);
      const color=seen?'#a5d4bc':'#e3c387';
      // Đẩy nhãn ra phía không bị thân lữ khách đứng đè lên
      const ly=Math.abs(playerPos.x-r.x)<42&&playerPos.y>r.y-15?r.y+28:r.y-36;
      ctx.save();
      ctx.font='600 12.5px "Noto Serif",Georgia,serif';
      const tw=ctx.measureText(r.title).width+18;
      ctx.fillStyle='rgba(11,18,23,.90)';ctx.strokeStyle=color;ctx.lineWidth=1.2;
      ctx.beginPath();ctx.roundRect(r.x-tw/2,ly-11.5,tw,23,3);ctx.fill();ctx.stroke();
      ctx.fillStyle='#f5f1e6';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(r.title,r.x,ly);
      ctx.restore();
    }
  }

  function drawZoneMist(zoneId,B,t) {
    const m=st.mist,z=ZONES[zoneId];
    const count=st.light?8:18;
    const clock=st.reduced?4:t;
    ctx.save();
    for(let i=0;i<count;i++){
      const rx=hash01(81,i,1),ry=hash01(81,i,2);
      const wx=rx*z.width+Math.sin(clock*.18+i)*38;
      let wy=ry*z.height;
      let alpha=.22;
      if(zoneId==='duong-len')alpha=mistDensityAt(m,wy/z.height)*.40;
      else if(zoneId==='huyen-do-dan')alpha=m.summitDensity*.30;
      else{wy=z.height*(.58+ry*.42);alpha=m.summitDensity*.26;}
      if(alpha<.03)continue;
      const sp=B.mist[i%B.mist.length];
      ctx.globalAlpha=Math.min(.42,alpha);
      ctx.drawImage(sp.canvas,wx-160,wy-85,320,170);
    }
    ctx.restore();
  }

  function drawScene({zoneId,player,seenSet,tapMarker,lookoutBlend,time}) {
    const B=ensureBaked();
    const z=ZONES[zoneId],pal=st.palette;
    const elev=zoneId==='duong-len'?clamp(1-player.y/z.height,0,1):(zoneId==='huyen-do-dan'?.94:1);
    const targetZoom=baseZoom(zoneId,lookoutBlend);
    st.cam.zoom+=st.reduced?(targetZoom-st.cam.zoom):(targetZoom-st.cam.zoom)*.08;

    const lookOffsetY=zoneId==='mui-kenh-tay'?-115*lookoutBlend:0;
    const halfW=st.w/(2*st.cam.zoom),halfH=st.h/(2*st.cam.zoom);
    const tx=halfW*2>=z.width?z.width/2:clamp(player.x,halfW-100,z.width-halfW+100);
    const ty=halfH*2>=z.height?z.height/2:clamp(player.y+lookOffsetY,halfH-140,z.height-halfH+80);
    if(st.reduced||Math.hypot(tx-st.cam.x,ty-st.cam.y)>450){
      st.cam.x=tx;st.cam.y=ty;
    }else{
      st.cam.x+=(tx-st.cam.x)*.14;st.cam.y+=(ty-st.cam.y)*.14;
    }

    ctx.setTransform(st.dpr,0,0,st.dpr,0,0);
    drawBackdrop(zoneId,elev,time,B);

    ctx.save();
    ctx.translate(st.w/2,st.h/2);
    ctx.scale(st.cam.zoom,st.cam.zoom);
    ctx.translate(-st.cam.x,-st.cam.y);

    if(zoneId==='duong-len')drawAscentGround(B,time);
    else if(zoneId==='huyen-do-dan')drawTempleGround(B,time);
    else drawBehindGround(B,time);

    if(tapMarker&&time-tapMarker.at<.65){
      const f=(time-tapMarker.at)/.65;
      ctx.strokeStyle='#e3c387';ctx.globalAlpha=(1-f)*.75;ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(tapMarker.x,tapMarker.y,10+f*22,(10+f*22)*.65,0,0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=1;
    }

    drawRelicMarkers(zoneId,player,seenSet,time);

    const drawables=[];
    if(zoneId==='duong-len'){
      for(const p of ASCENT_PROPS)drawables.push({y:p.y,kind:'prop',p});
    }else if(zoneId==='huyen-do-dan'){
      for(const [gx,gy,flip] of [[258,665,false],[258,425,false],[1022,665,true],[1022,425,true]]){
        drawables.push({y:gy,kind:'prop',p:{art:'guard',x:gx,y:gy,w:136,alpha:.95,flip}});
      }
    }else{
      drawables.push({y:725,kind:'prop',p:{art:'rock',x:818,y:725,w:140,alpha:.96}});
      drawables.push({y:710,kind:'prop',p:{art:'pine',x:845,y:710,w:170,alpha:.94}});
      drawables.push({y:360,kind:'prop',p:{art:'stele',x:475,y:360,w:80,alpha:.96}});
    }
    drawables.push({y:player.y,kind:'hero'});
    drawables.sort((a,b)=>a.y-b.y);

    for(const item of drawables){
      if(item.kind==='prop'){
        const sp=B.sprites[item.p.art];
        if(!sp)continue;
        const h=item.p.w*(sp.height/sp.width);
        const behind=Math.abs(player.x-item.p.x)<item.p.w*.42&&player.y<item.p.y&&player.y>item.p.y-h*.85;
        ctx.save();
        ctx.globalAlpha=(item.p.alpha??1)*(behind?.48:1);
        ctx.translate(item.p.x,item.p.y);
        shadow(ctx,item.p.w*.34,12,.38);
        if(item.p.flip)ctx.scale(-1,1);
        ctx.drawImage(sp.canvas,-item.p.w/2,-h,item.p.w,h);
        if(item.p.art==='guard'&&!st.light){
          const gp=st.reduced?.45:.25+.35*(.5+.5*Math.sin(time*.8+item.p.y));
          ctx.globalCompositeOperation='screen';ctx.globalAlpha=gp;
          ctx.drawImage(glow('#a5d4bc'),-28,-h*.62-28,56,56);
        }
        ctx.restore();
      }else{
        ctx.save();
        ctx.translate(player.x,player.y);
        const nearLamp=zoneId==='duong-len'&&player.y>2680?pal.lampStrength*.6:0;
        drawActor(ctx,0,player.dir,player.stride,player.pose,{
          phase:pal.phaseId,weather:st.weather,localLight:nearLamp,outfit:'traveler'
        });
        ctx.restore();
      }
    }

    drawZoneMist(zoneId,B,time);
    // Vẽ nhãn tên dấu tích trên cùng để KHÔNG BAO GIỜ bị nhân vật hay bia đá che!
    drawRelicLabels(zoneId,player,seenSet);
    ctx.restore();

    drawAir(ctx,st.w,st.h,pal.phaseId,st.weather,time,{reduced:st.reduced,light:st.light});

    if(pal.warmRimAlpha>.04){
      ctx.save();ctx.globalCompositeOperation='screen';
      const rg=ctx.createRadialGradient(pal.celestial.u*st.w,st.h*.16,0,st.w*.5,st.h*.25,Math.max(st.w,st.h)*.85);
      rg.addColorStop(0,pal.warmRim);rg.addColorStop(1,pal.warmRim+'00');
      ctx.globalAlpha=pal.warmRimAlpha*.65;ctx.fillStyle=rg;ctx.fillRect(0,0,st.w,st.h);
      ctx.restore();
    }
  }

  return {
    resize,setEnv,drawScene,screenToWorld,worldToScreen,
    get cam(){return st.cam;},
    get palette(){return st.palette;},
    get dpr(){return st.dpr;}
  };
}
