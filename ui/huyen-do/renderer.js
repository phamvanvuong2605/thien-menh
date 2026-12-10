// Bộ điều phối vẽ Canvas 2D cho TL2 — kết nối 3 chặng vẽ tranh gốc (stage-ascent, stage-temple, stage-canal),
// camera thích ứng 1366x768 & 390x844, phủ màu giờ thực và khí quyển parallax.
import {segmentAt,ZONES} from '../../game/huyen-do/zones.js';
import {skyPaletteAt} from '../../game/tay-linh/sky.js';
import {mistStateAt} from '../../game/tay-linh/mist-model.js';
import {hash01} from '../../game/tay-linh/geometry.js';
import * as paint from '../tay-linh/paint.js';
import {bakeBackdrop,loadJourneyImages} from './assets.js';
import {drawAtmosphericLight,drawSkyBackdrop,drawWeatherAir} from './atmosphere.js';
import {drawAscentStage} from './stage-ascent.js';
import {drawTempleStage} from './stage-temple.js';
import {drawCanalStage} from './stage-canal.js';

export {loadJourneyImages};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

export function createJourneyRenderer(canvas,images) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const st={
    w:1,h:1,dpr:1,hour:12,weather:'clear',light:false,reduced:false,
    palette:skyPaletteAt(12),mist:mistStateAt(12),lights:[],
    zoneId:'duong-len',baked:null,bakedKey:'',
    cam:{x:748,y:4500,zoom:1},baseZoomValue:1,lastActorScreenH:68
  };
  const glows={};
  const glow=c=>glows[c]??(glows[c]=paint.bakeGlow(c,84));
  const stars=Array.from({length:96},(_,i)=>({
    x:hash01(17,i,1),y:Math.pow(hash01(17,i,2),1.5)*.6,r:.6+hash01(17,i,3)*1.1,p:hash01(17,i,4)*6.28
  }));

  function resize(w,h,dpr) {
    st.w=Math.max(1,w);st.h=Math.max(1,h);
    st.dpr=Math.min(st.light?1:1.5,Math.max(1,dpr||1));
    canvas.width=Math.round(st.w*st.dpr);
    canvas.height=Math.round(st.h*st.dpr);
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
    const pal=st.palette;
    const q=st.light?.72:.92;
    const b={q};

    // Chặng I: 3 bức dọc 1440 x 1920 nối liền mạch bằng mặt nạ tan êm + tăng sắc lạnh dần theo độ cao
    b.ascentLower=bakeBackdrop(images.ascentLower,pal,q,{
      width:1440,height:1920,coolBoost:0
    });
    b.ascentMid=bakeBackdrop(images.ascentMid,pal,q,{
      width:1440,height:1920,coolBoost:.35,
      fade:[[0,0],[.14,.88],[.24,1],[.78,1],[.92,.58],[1,0]]
    });
    b.ascentUpper=bakeBackdrop(images.ascentUpper,pal,q,{
      width:1440,height:1920,coolBoost:.72,
      fade:[[0,1],[.78,1],[.92,.56],[1,0]]
    });

    // Chặng II & Chặng III: 2 bức rộng 1600 x 900
    b.temple=bakeBackdrop(images.temple,pal,q,{width:1600,height:900,coolBoost:.65});
    b.canal=bakeBackdrop(images.canal,pal,q,{width:1600,height:900,coolBoost:.18});

    // 3 lớp tiền cảnh trong suốt tách riêng (parallax)
    b.fgBamboo=bakeBackdrop(images.fgBamboo,pal,Math.min(q,.85),{width:1344,height:756,isForeground:true});
    b.fgPine=bakeBackdrop(images.fgPine,pal,Math.min(q,.85),{width:1344,height:756,isForeground:true});
    b.fgEaves=bakeBackdrop(images.fgEaves,pal,Math.min(q,.85),{width:1344,height:756,isForeground:true});

    b.clouds=paint.bakeClouds(pal,q);
    b.mist=paint.bakeMist(pal,q);
    st.baked=b;st.bakedKey=key;
    return b;
  }

  // Tính mức zoom vừa khung hùng vĩ trên cả 1366x768 và 390x844 (không bao giờ lộ khoảng trống nền ngoài tranh).
  function computeZoom(zoneId,lookoutBlend) {
    const z=ZONES[zoneId];
    const coverX=st.w/z.width;
    const coverY=st.h/z.height;
    const narrow=st.w<720;

    if(zoneId==='duong-len'){
      // Desktop: phủ trọn bề ngang cuộn tranh 1440px (hùng vĩ như TL1).
      // Điện thoại 390x844: giữ khung ngang ~720 world px (zoom ~0.54) để thấy trọn đường đá, cầu, thác và biển mây!
      const base=narrow?Math.max(coverX,clamp(st.w/720,.50,.66)):Math.max(coverX,clamp(st.w/1440,.86,1.18));
      st.baseZoomValue=base;
      return base;
    }

    // Chặng II & Chặng III (1600 x 900):
    // Phóng nhẹ ~1.10-1.15 lần fit-cover để camera trượt tạo chiều sâu parallax khi bước đi;
    // riêng ở Mũi Kênh Tây khi ra tới mũi đá gãy (lookoutBlend -> 1), lùi ra đúng toàn cảnh nhìn trọn thung lũng thứ hai!
    const fitCover=Math.max(coverX,coverY);
    const activeZoom=narrow?fitCover*1.04:fitCover*1.14;
    st.baseZoomValue=activeZoom;
    if(zoneId==='mui-kenh-tay'&&lookoutBlend>0){
      const wideZoom=narrow?Math.max(coverX,st.h/1040):fitCover;
      return activeZoom+(wideZoom-activeZoom)*lookoutBlend;
    }
    return activeZoom;
  }

  function updateCamera(zoneId,player,lookoutBlend) {
    const z=ZONES[zoneId];
    const zoom=computeZoom(zoneId,lookoutBlend);
    const halfW=st.w/(2*zoom);
    const halfH=st.h/(2*zoom);

    // Đẩy tầm nhìn lên cao hơn chân nhân vật một chút để luôn mở ra cảnh núi/đền/thung lũng hùng vĩ phía trước!
    let tx=player.x;
    let ty=player.y-(zoneId==='duong-len'?110:zoneId==='huyen-do-dan'?180:145);

    // Khi đứng ở Mũi Kênh Tây, lia nhẹ tâm nhìn sang trái-trên hướng về thung lũng thứ hai & biển mây!
    if(zoneId==='mui-kenh-tay'&&lookoutBlend>0){
      const panX=z.width*.46;
      const panY=z.height*.48;
      tx=tx+(panX-tx)*lookoutBlend*.85;
      ty=ty+(panY-ty)*lookoutBlend*.85;
    }

    const minX=halfW,maxX=z.width-halfW;
    const minY=halfH,maxY=z.height-halfH;
    st.cam.zoom=zoom;
    st.cam.x=minX>=maxX?z.width/2:clamp(tx,minX,maxX);
    st.cam.y=minY>=maxY?z.height/2:clamp(ty,minY,maxY);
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

  function drawScene({zoneId,player,seenSet,tapMarker,lookoutBlend,time}) {
    st.zoneId=zoneId;
    const B=ensureBaked();
    updateCamera(zoneId,player,lookoutBlend);
    const seg=segmentAt(zoneId,player.y);

    ctx.save();
    ctx.scale(st.dpr,st.dpr);

    drawSkyBackdrop(ctx,st,stars,time);

    const payload={player,seenSet,tapMarker,lookoutBlend,t:time};
    if(zoneId==='duong-len')drawAscentStage(ctx,st,B,glow,payload);
    else if(zoneId==='huyen-do-dan')drawTempleStage(ctx,st,B,glow,payload);
    else drawCanalStage(ctx,st,B,glow,payload);

    drawWeatherAir(ctx,st,time);
    drawAtmosphericLight(ctx,st,seg.elevation,time);

    ctx.restore();
  }

  return {
    resize,setEnv,drawScene,screenToWorld,worldToScreen,
    get cam(){return st.cam;},
    get palette(){return st.palette;},
    get actorScreenHeight(){return st.lastActorScreenH;}
  };
}
