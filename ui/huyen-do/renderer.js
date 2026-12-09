// Bộ vẽ Canvas 2D cho ba chặng TL2 (Đường Lên · Huyền Độ Đàn · Mũi Kênh Tây).
// Tái sử dụng trực tiếp ui/world/actors.js, ui/world/air.js, ui/world/lighting.js, ui/tay-linh/paint.js và game/tay-linh/*.
import {ZONES} from '../../game/huyen-do/zones.js';
import {relicsInZone,RELIC_RADIUS} from '../../game/huyen-do/relics.js';
import {skyPaletteAt,mixColor} from '../../game/tay-linh/sky.js';
import {mistDensityAt,mistStateAt} from '../../game/tay-linh/mist-model.js';
import {hash01} from '../../game/tay-linh/geometry.js';
import * as paint from '../tay-linh/paint.js';
import {drawActor,loadActors} from '../world/actors.js';
import {drawAir} from '../world/air.js';
import {pool,shadow} from '../world/lighting.js';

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
  bridge:'/assets/cinematic/bridge.webp'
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

// Đạo cụ ven đường cho Chặng I (xếp lớp theo y chân cùng nhân vật).
const ASCENT_PROPS=[
  {art:'gate',x:640,y:2935,w:240,alpha:.95},
  {art:'bamboo',x:380,y:2620,w:170,alpha:.92},{art:'bamboo',x:855,y:2585,w:165,alpha:.90,flip:true},
  {art:'bamboo',x:395,y:2420,w:160,alpha:.92},{art:'bamboo',x:865,y:2280,w:165,alpha:.90,flip:true},
  {art:'rock',x:475,y:2250,w:95,alpha:.90},{art:'rock',x:795,y:2105,w:102,alpha:.88,flip:true},
  {art:'bamboo',x:345,y:1985,w:155,alpha:.88},{art:'pine',x:835,y:1865,w:185,alpha:.90},
  {art:'stele',x:385,y:1710,w:92,alpha:.96},
  {art:'rock',x:450,y:1525,w:110,alpha:.90},{art:'pine',x:380,y:1355,w:175,alpha:.86},
  {art:'pine',x:935,y:1230,w:170,alpha:.88,flip:true},
  {art:'rock',x:460,y:1010,w:105,alpha:.88},{art:'rock',x:825,y:960,w:108,alpha:.88,flip:true},
  {art:'guard',x:470,y:790,w:140,alpha:.96,flip:true},{art:'guard',x:775,y:785,w:144,alpha:.96},
  {art:'pine',x:405,y:585,w:170,alpha:.86},{art:'pine',x:880,y:560,w:175,alpha:.88,flip:true}
];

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
    if(zoneId==='mui-kenh-tay'&&lookoutBlend>0){
      return base*(1-.38*lookoutBlend);
    }
    return base;
  }

  function screenToWorld(sx,sy) {
    return {
      x:(sx-st.w/2)/st.cam.zoom+st.cam.x,
      y:(sy-st.h/2)/st.cam.zoom+st.cam.y
    };
  }
  function worldToScreen(wx,wy) {
    return {
      x:(wx-st.cam.x)*st.cam.zoom+st.w/2,
      y:(wy-st.cam.y)*st.cam.zoom+st.h/2
    };
  }

  // ---------- Bầu trời + sơn mạch parallax theo độ cao ----------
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

    // Dãy núi viễn cảnh hạ dần xuống dưới khi lữ khách leo cao — tạo cảm giác "lên cao" rõ rệt!
    const ridgeImg=zoneId==='mui-kenh-tay'?B.westRidges:B.ridges;
    const ridgeY=st.h*(.12+elev*.32);
    const rw=Math.max(st.w*1.18,1200),rh=rw*(ridgeImg.height/ridgeImg.width);
    ctx.globalAlpha=.92;
    ctx.drawImage(ridgeImg,(st.w-rw)/2-(st.cam.x-640)*.08,ridgeY,rw,rh);
    ctx.globalAlpha=1;

    // Nếu ở Mũi Kênh Tây: vẽ thêm Thung Lũng Phía Tây rộng lớn bên dưới biển mây!
    if(zoneId==='mui-kenh-tay'){
      const vw=Math.max(st.w*1.1,1100),vh=vw*(B.valleyBg.height/B.valleyBg.width);
      ctx.save();
      ctx.globalAlpha=.85;
      ctx.drawImage(B.valleyBg.canvas,(st.w-vw)/2-(st.cam.x-640)*.14,st.h*.30,vw,vh);
      // Chấm khói bếp mỏng / hai ánh đèn lạ rất xa dưới thung tây
      const rx=st.w*.34,ry=st.h*.62;
      if(pal.lampStrength>.45){
        ctx.globalCompositeOperation='screen';
        for(const [dx,dy] of [[0,0],[28,12],[-18,18]]){
          const dr=14;
          ctx.globalAlpha=.75*pal.lampStrength;
          ctx.drawImage(glow('#ffd788'),rx+dx-dr,ry+dy-dr,dr*2,dr*2);
          ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.arc(rx+dx,ry+dy,1.8,0,Math.PI*2);ctx.fill();
        }
      }else if(!st.light){
        // Vệt khói bếp mảnh bay lên dưới thung tây vào ban ngày
        ctx.strokeStyle='rgba(240,246,242,.36)';ctx.lineWidth=1.8;
        for(const ox of [0,26]){
          ctx.beginPath();
          ctx.moveTo(rx+ox,ry);
          ctx.quadraticCurveTo(rx+ox+6+Math.sin(t*.5+ox)*4,ry-18,rx+ox+14,ry-42);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Biển mây tầng giữa: ở Chặng I mây tụt dần xuống dưới chân khi vượt qua Thềm Quán Sương!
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

  // ---------- Vẽ địa hình từng chặng ----------
  function drawAscentGround(B,t) {
    const z=ZONES['duong-len'],pal=st.palette;
    // Khối sườn núi tối vững nâng con đường giữa vực mây
    const spine=ctx.createLinearGradient(0,0,0,z.height);
    spine.addColorStop(0,mixColor(pal.near,'#0a151b',.5));
    spine.addColorStop(.45,mixColor(pal.mid,'#13262d',.55));
    spine.addColorStop(.82,mixColor(pal.near,'#122524',.45));
    spine.addColorStop(1,mixColor(pal.near,'#0f1e1c',.4));

    // Phông tranh Thôn Khởi Nguyên ở đáy & Đền Cổ ở đỉnh
    ctx.save();
    ctx.globalAlpha=.88;
    ctx.drawImage(B.villageBg.canvas,0,2480,1280,520);
    ctx.drawImage(B.summitBg.canvas,0,0,1280,620);
    ctx.restore();

    // Khối vách đá nâng đỡ hành lang đi bộ (tạo chiều sâu vực hai bên!)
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
    // Bóng vách đá dưới chân đường (cảm giác treo trên sườn dốc!)
    traceRoad(34,'rgba(6,13,17,.74)',46);
    traceRoad(22,spine,18);
    // Viền đá rêu
    traceRoad(12,mixColor('#2d4340',pal.mid,.35),4);
    // Mặt đường đá xanh cổ
    traceRoad(2,mixColor('#465855',pal.near,.32),0);
    ctx.restore();

    // Vạch bậc đá ngang dọc đường lên (nhấn mạnh cảm giác đi lên dốc!)
    ctx.save();
    ctx.strokeStyle='rgba(235,222,195,.16)';
    ctx.lineWidth=2;
    for(const [a,b,w] of z.links){
      const p=z.waypoints[a],q=z.waypoints[b];
      const dist=Math.hypot(q.x-p.x,q.y-p.y);
      const count=Math.floor(dist/24);
      const nx=-(q.y-p.y)/dist,ny=(q.x-p.x)/dist;
      for(let i=1;i<count;i++){
        const f=i/count,mx=p.x+(q.x-p.x)*f,my=p.y+(q.y-p.y)*f;
        const hw=w*.62;
        ctx.beginPath();ctx.moveTo(mx-nx*hw,my-ny*hw*.55);ctx.lineTo(mx+nx*hw,my+ny*hw*.55);ctx.stroke();
      }
    }
    ctx.restore();

    // Suối Thanh Trúc vắt ngang y ≈ 2365
    ctx.save();
    const waterG=ctx.createLinearGradient(0,2260,1280,2470);
    waterG.addColorStop(0,'rgba(24,78,86,.86)');waterG.addColorStop(.5,'rgba(44,116,120,.88)');waterG.addColorStop(1,'rgba(20,66,76,.85)');
    ctx.strokeStyle=waterG;ctx.lineWidth=112;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-40,2250);ctx.bezierCurveTo(320,2345,760,2385,1320,2465);ctx.stroke();
    // Gợn nước chảy
    ctx.strokeStyle=rgba(pal.glow,.34);ctx.lineWidth=2.4;
    for(let i=0;i<16;i++){
      const phase=st.reduced?i/16:((t*.14+i/16)%1);
      const wx=phase*1260,wy=2260+phase*195+Math.sin(phase*14+i)*14;
      ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx+34,wy+6);ctx.stroke();
    }
    // Cầu đá qua Suối Thanh Trúc tại (615, 2365)
    ctx.fillStyle='#5c6864';ctx.strokeStyle='#a89878';ctx.lineWidth=2.5;
    ctx.beginPath();ctx.roundRect(542,2306,146,118,8);ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(235,220,190,.28)';
    for(let y=2322;y<=2408;y+=18){ctx.beginPath();ctx.moveTo(552,y);ctx.lineTo(678,y);ctx.stroke();}
    ctx.restore();

    // Máng đá vỡ bậc thang ở Lối Nước Cũ (y ≈ 1800..1980)
    ctx.save();
    ctx.strokeStyle='#6d7973';ctx.lineWidth=14;ctx.lineCap='butt';
    ctx.beginPath();ctx.moveTo(540,1740);ctx.lineTo(615,1890);ctx.lineTo(590,1965);ctx.stroke();
    ctx.strokeStyle='#2d4544';ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(540,1740);ctx.lineTo(615,1890);ctx.lineTo(590,1965);ctx.stroke();
    ctx.restore();

    // Thềm Quán Sương (y ≈ 1285): ba rãnh nan quạt + cột đá đo gió + mái đình gãy một góc
    ctx.save();
    const tx=858,ty=1292;
    ctx.strokeStyle='rgba(165,212,188,.45)';ctx.lineWidth=4;
    for(const ang of [-.55,0,.55]){
      ctx.beginPath();ctx.moveTo(tx-10,ty);ctx.lineTo(tx+Math.cos(ang)*115,ty+Math.sin(ang)*72);ctx.stroke();
    }
    // Rãnh giữa bóng lạnh hơn
    ctx.strokeStyle='rgba(210,242,234,.68)';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(tx-10,ty);ctx.lineTo(tx+118,ty);ctx.stroke();
    // Cột đá đo gió (có vạch ngang)
    ctx.fillStyle='#6c7772';ctx.strokeStyle='#223030';ctx.lineWidth=2;
    ctx.fillRect(tx-12,ty-78,24,82);ctx.strokeRect(tx-12,ty-78,24,82);
    ctx.strokeStyle='#c9d5cd';ctx.lineWidth=1.5;
    for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(tx-9,ty-14-k*11);ctx.lineTo(tx+9,ty-14-k*11);ctx.stroke();}
    ctx.restore();

    // Cọc dây đầu cổng thôn (y ≈ 2795)
    ctx.save();
    ctx.strokeStyle='#7a6345';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(560,2825);ctx.quadraticCurveTo(590,2805,610,2765);ctx.stroke();
    for(const [cx,cy] of [[560,2825],[610,2765]]){
      ctx.fillStyle='#5c4530';ctx.fillRect(cx-5,cy-30,10,32);
      ctx.fillStyle='#e3c387';ctx.fillRect(cx-5,cy-24,10,3);ctx.fillRect(cx-5,cy-15,10,3);
    }
    ctx.restore();

    // Khung Cổng Huyền Độ ở đỉnh (y ≈ 215)
    drawPortalArch(640,215,'Cổng Huyền Độ',t);

    // Đốm sáng TL1 dọc hai bên sườn núi (dừng trước cổng đền, chỉ là ánh sáng)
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
    const pal=st.palette;
    const cx=640,cy=520;
    // Nền sân tròn Đàn Nội (nhiều vòng đá đồng tâm)
    ctx.save();
    ctx.fillStyle='rgba(5,11,15,.85)';
    ctx.beginPath();ctx.ellipse(cx,cy+22,485,435,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=mixColor('#25363a',pal.near,.4);
    ctx.strokeStyle='#7a6a4b';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(cx,cy,468,418,0,0,Math.PI*2);ctx.fill();ctx.stroke();

    // Vòng hành lang có mái che ở vành ngoài (tối hơn) và khoảng giếng trời sáng ở giữa!
    ctx.fillStyle=mixColor('#394c4e',pal.mid,.35);
    ctx.beginPath();ctx.ellipse(cx,cy,335,295,0,0,Math.PI*2);ctx.fill();
    // Vệt nắng / ánh trăng thiên tỉnh đổ từ khoảng trời mở xuống tâm Đàn Nội
    ctx.save();ctx.globalCompositeOperation='screen';
    const skySpot=ctx.createRadialGradient(cx,cy-20,30,cx,cy,310);
    skySpot.addColorStop(0,rgba(pal.glow,pal.phaseId==='night'?.16:.24));
    skySpot.addColorStop(1,rgba(pal.glow,0));
    ctx.fillStyle=skySpot;ctx.beginPath();ctx.ellipse(cx,cy,320,280,0,0,Math.PI*2);ctx.fill();
    ctx.restore();

    // Các vòng khắc đá & rãnh hướng tâm phân thủy
    ctx.strokeStyle='rgba(227,195,135,.16)';ctx.lineWidth=2;
    for(const r of [200,290,380]){
      ctx.beginPath();ctx.ellipse(cx,cy,r,r*.88,0,0,Math.PI*2);ctx.stroke();
    }

    // Hai rãnh xả từ Giếng Trầm: rãnh tây (hẹp, hướng khe tây bắc 340,185) và rãnh đông nam (tràn xuống cửa nam 640,945)
    ctx.strokeStyle='#0c1a20';ctx.lineWidth=22;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(cx-75,cy-75);ctx.lineTo(340,185);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,cy+110);ctx.lineTo(640,945);ctx.stroke();
    ctx.strokeStyle='rgba(165,212,188,.34)';ctx.lineWidth=8;
    ctx.beginPath();ctx.moveTo(cx,cy+110);ctx.lineTo(640,945);ctx.stroke();

    // Thanh đá ngang nối 4 pho Thạch Vệ vào hộc tường hướng Giếng Trầm
    ctx.strokeStyle='#5a6764';ctx.lineWidth=12;
    for(const [gx,gy] of [[258,645],[258,405],[1022,645],[1022,405]]){
      ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+(cx-gx)*.34,gy+(cy-gy)*.34);ctx.stroke();
    }

    // GIẾNG TRẦM ở trung tâm (cx=640, cy=520, r=118)
    ctx.fillStyle='#4a5b59';ctx.strokeStyle='#8d8064';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(cx,cy,122,106,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    // 7 bậc thành trong đi xuống bóng tối
    for(let b=0;b<6;b++){
      const f=1-b*.13;
      ctx.fillStyle=b===5?'#04080d':`rgba(${12-b*2},${24-b*3},${32-b*4},1)`;
      ctx.beginPath();ctx.ellipse(cx,cy+b*3,102*f,86*f,0,0,Math.PI*2);ctx.fill();
      if(b===0){
        ctx.strokeStyle='rgba(165,212,188,.48)';ctx.lineWidth=3;ctx.stroke(); // Bậc trên phủ vân lục ẩm
      }
    }
    // Hắc Vụ thở dâng lên chậm rãi từ lòng Giếng Trầm
    const breath=st.reduced?.5:.5+.5*Math.sin(t*.75);
    for(let k=0;k<4;k++){
      const sp=B.mist[k%B.mist.length];
      const ang=t*.18+k*1.57,rad=22+breath*34;
      const mx=cx+Math.cos(ang)*rad,my=cy+Math.sin(ang)*rad*.65;
      ctx.globalAlpha=.38+.22*breath;
      ctx.drawImage(sp.canvas,mx-110,my-70,220,140);
    }
    ctx.globalAlpha=1;

    // Lối cửa nam (quay ra Đường Lên) và khe kênh tây (sang Mũi Kênh Tây)
    drawPortalArch(640,945,'Cửa Nam · Ra Đường Lên',t);
    drawPortalArch(340,185,'Khe Kênh Tây',t);
    ctx.restore();
  }

  function drawBehindGround(B,t) {
    const z=ZONES['mui-kenh-tay'],pal=st.palette;
    ctx.save();
    // Mũi đá và con kênh cổ nhô thẳng ra khoảng không lưng trời (vực sâu hai bên!)
    ctx.lineCap='round';ctx.lineJoin='round';
    const drawBand=(pad,color,offY=0)=>{
      ctx.strokeStyle=color;
      for(const [a,b,w] of z.links){
        const p=z.waypoints[a],q=z.waypoints[b];
        ctx.lineWidth=(w+pad)*2;
        ctx.beginPath();ctx.moveTo(p.x,p.y+offY);ctx.lineTo(q.x,q.y+offY);ctx.stroke();
      }
      ctx.fillStyle=color;
      for(const [k,r] of z.clearings){
        const p=z.waypoints[k];
        ctx.beginPath();ctx.ellipse(p.x,p.y+offY,r+pad,(r+pad)*.84,0,0,Math.PI*2);ctx.fill();
      }
    };
    drawBand(36,'rgba(5,11,16,.76)',54);
    drawBand(20,mixColor('#223338',pal.near,.4),20);
    drawBand(4,mixColor('#495c5a',pal.mid,.3),0);

    // Con kênh đá cổ chạy dọc mũi đá tới chỗ đứt gãy (575, 215)
    ctx.strokeStyle='#6b7872';ctx.lineWidth=26;
    ctx.beginPath();ctx.moveTo(780,825);ctx.lineTo(645,595);ctx.lineTo(590,460);ctx.lineTo(575,205);ctx.stroke();
    ctx.strokeStyle='#22464c';ctx.lineWidth=14;
    ctx.beginPath();ctx.moveTo(780,825);ctx.lineTo(645,595);ctx.lineTo(590,460);ctx.lineTo(575,205);ctx.stroke();
    // Dòng nước mảnh chảy ra đầu kênh gãy rồi rơi thành màn bụi nước xuống biển mây!
    ctx.strokeStyle=rgba(pal.glow,.55);ctx.lineWidth=3.5;
    for(let i=0;i<8;i++){
      const f=st.reduced?i/8:((t*.22+i/8)%1);
      const wy=760-f*555,wx=740-f*165;
      ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx-6,wy-26);ctx.stroke();
    }
    // Màn bụi nước rỏ xuống từ đầu mũi gãy (575, 200)
    ctx.save();ctx.globalCompositeOperation='screen';
    for(let i=0;i<10;i++){
      const f=st.reduced?i/10:((t*.5+i/10)%1);
      const px=575+(i%5-2)*9,py=198-f*70;
      ctx.globalAlpha=(1-f)*.45;
      ctx.fillStyle='#dff4f2';
      ctx.beginPath();ctx.arc(px,py,2+f*5,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();

    // Tảng đá sạt chặn kênh tây tại (818, 705)
    ctx.fillStyle='#3d4949';ctx.strokeStyle='#182224';ctx.lineWidth=3;
    ctx.beginPath();ctx.ellipse(818,705,54,42,-.2,0,Math.PI*2);ctx.fill();ctx.stroke();

    // Vòng đá tĩnh lặng trên đầu Mũi Kênh Tây (vùng lắng đọng)
    ctx.strokeStyle='rgba(227,195,135,.32)';ctx.lineWidth=1.8;ctx.setLineDash([6,8]);
    ctx.beginPath();ctx.ellipse(575,275,68,52,0,0,Math.PI*2);ctx.stroke();
    ctx.setLineDash([]);

    drawPortalArch(790,880,'Quay lại Huyền Độ Đàn',t);
    ctx.restore();
  }

  function drawPortalArch(x,y,label,t) {
    const pulse=st.reduced?.7:.62+.26*Math.sin(t*2.1);
    ctx.save();
    ctx.globalCompositeOperation='screen';
    const r=68;
    ctx.globalAlpha=.42*pulse;
    ctx.drawImage(glow('#e3c387'),x-r,y-r,r*2,r*2);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle='rgba(227,195,135,.72)';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y,38,24,0,0,Math.PI*2);ctx.stroke();
    ctx.font='600 13px "Noto Serif",Georgia,serif';
    const tw=ctx.measureText(label).width+20;
    ctx.fillStyle='rgba(11,18,23,.82)';ctx.strokeStyle='rgba(227,195,135,.48)';ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(x-tw/2,y-46,tw,24,3);ctx.fill();ctx.stroke();
    ctx.fillStyle='#f5f1e6';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(label,x,y-34);
    ctx.restore();
  }

  function drawRelics(zoneId,playerPos,seenSet,t) {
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

      if(near){
        ctx.save();
        ctx.font='600 12.5px "Noto Serif",Georgia,serif';
        const tw=ctx.measureText(r.title).width+18;
        ctx.fillStyle='rgba(11,18,23,.86)';ctx.strokeStyle=color;ctx.lineWidth=1.2;
        ctx.beginPath();ctx.roundRect(r.x-tw/2,r.y-36,tw,23,3);ctx.fill();ctx.stroke();
        ctx.fillStyle='#f5f1e6';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(r.title,r.x,r.y-24.5);
        ctx.restore();
      }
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
      if(zoneId==='duong-len'){
        const d=mistDensityAt(m,wy/z.height);
        alpha=d*.42;
      }else if(zoneId==='huyen-do-dan'){
        alpha=m.summitDensity*.32;
      }else{
        wy=z.height*(.58+ry*.42);
        alpha=m.summitDensity*.26;
      }
      if(alpha<.03)continue;
      const sp=B.mist[i%B.mist.length];
      ctx.globalAlpha=Math.min(.44,alpha);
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

    // Camera bám lữ khách, giới hạn biên êm ái; ở Mũi Kênh Tây lúc lùi xa nâng tầm nhìn ra thung lũng phía trên!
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

    // Vòng chạm đi tới
    if(tapMarker&&time-tapMarker.at<.65){
      const f=(time-tapMarker.at)/.65;
      ctx.strokeStyle='#e3c387';ctx.globalAlpha=(1-f)*.75;ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(tapMarker.x,tapMarker.y,10+f*22,(10+f*22)*.65,0,0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=1;
    }

    drawRelics(zoneId,player,seenSet,time);

    // Xếp lớp theo y chân giữa đạo cụ và lữ khách (2.5D chuẩn Thiên Mệnh)
    const drawables=[];
    if(zoneId==='duong-len'){
      for(const p of ASCENT_PROPS)drawables.push({y:p.y,kind:'prop',p});
    }else if(zoneId==='huyen-do-dan'){
      for(const [gx,gy,flip] of [[258,665,false],[258,425,false],[1022,665,true],[1022,425,true]]){
        drawables.push({y:gy,kind:'prop',p:{art:'guard',x:gx,y:gy,w:136,alpha:.95,flip}});
      }
    }else{
      drawables.push({y:705,kind:'prop',p:{art:'pine',x:845,y:700,w:170,alpha:.94}});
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
        // Mạch vân lục trên Thạch Vệ thở chậm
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
    ctx.restore();

    // Tái sử dụng trực tiếp lớp mưa, nắng xiên, sương khí quyển của ui/world/air.js!
    drawAir(ctx,st.w,st.h,pal.phaseId,st.weather,time,{reduced:st.reduced,light:st.light});

    // Rửa ánh vàng ấm bình minh / hoàng hôn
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
