// Bộ vẽ "Cảnh Tranh Vẽ" thống nhất cho cả 5 cảnh TL2:
// - Mỗi cảnh hiện TRỌN bức tranh (không phóng quá, không cuộn ghép tranh, không mảng sương lớn).
// - Trôi nhẹ tối đa 3% theo chuyển động nhân vật / khoảnh khắc lắng đọng ở Mũi Kênh Tây.
// - Tranh dọc tạm Chặng I hiện trọn chiều cao giữa màn hình, hai bên phủ nền sương mềm đồng sắc giờ thực.
// - Nhân vật assets/cinematic to nhỏ đúng thang phối cảnh thật, bị che chính xác bằng mặt nạ tách từ chính bức tranh!
import {ZONES} from '../../game/huyen-do/zones.js';
import {skyPaletteAt} from '../../game/tay-linh/sky.js';
import {mistStateAt} from '../../game/tay-linh/mist-model.js';
import * as paint from '../tay-linh/paint.js';
import {bakeSceneArt,loadJourneyImages,readPlayerHero} from './assets.js';
import {drawScenicTraveler} from './actor-painter.js';
import {drawNearbyLabels,drawSceneOverEffects,drawSceneUnderEffects,drawScreenAtmosphere,drawSubtleMarkers,drawTapMarker} from './scene-effects.js';

export {loadJourneyImages,readPlayerHero};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

export function createJourneyRenderer(canvas,images) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const st={
    w:1,h:1,dpr:1,hour:12,weather:'clear',light:false,reduced:false,
    palette:skyPaletteAt(12),mist:mistStateAt(12),lights:[],
    zoneId:'c1-thon-suoi',baked:null,bakedKey:'',
    view:{scale:1,ox:0,oy:0,dw:1600,dh:900},
    drift:{x:0,y:0},
    lastActorScreenH:80
  };
  const glows={};
  const glow=c=>glows[c]??(glows[c]=paint.bakeGlow(c,84));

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
    const q=st.light?.78:1.0;
    const b={
      ascentLower:bakeSceneArt(images.ascentLower,pal,q,{width:864,height:1152,coolBoost:0,softSides:true}),
      ascentMid:bakeSceneArt(images.ascentMid,pal,q,{width:864,height:1152,coolBoost:.32,softSides:true}),
      ascentUpper:bakeSceneArt(images.ascentUpper,pal,q,{width:864,height:1152,coolBoost:.68,softSides:true}),
      temple:bakeSceneArt(images.temple,pal,q,{width:1600,height:900,coolBoost:.55}),
      canal:bakeSceneArt(images.canal,pal,q,{width:1600,height:900,coolBoost:.14}),
      mistBg:{}
    };
    // Tạo nền sương mịn siêu mềm hai bên (hạ độ phân giải 16x24 rồi phóng mượt -> chỉ giữ dải sắc mây, không lặp vật thể!).
    for(const k of ['ascentLower','ascentMid','ascentUpper']){
      const tiny=paint.makeCanvas(16,24);
      tiny.getContext('2d').drawImage(b[k],0,0,16,24);
      b.mistBg[k]=tiny;
    }
    st.baked=b;st.bakedKey=key;
    return b;
  }

  // Nền sương mềm thuần sắc hai bên cho 3 cảnh dọc tạm của Chặng I (không lộ bóng vật thể nhân bản!).
  function drawSideMistBackdrop(B,z) {
    const pal=st.palette;
    const g=ctx.createLinearGradient(0,0,0,st.h);
    g.addColorStop(0,pal.sky[0]);
    g.addColorStop(.52,pal.sky[2]);
    g.addColorStop(1,pal.sky[1]);
    ctx.fillStyle=g;
    ctx.fillRect(0,0,st.w,st.h);

    const tiny=B.mistBg?.[z.artKey];
    if(tiny){
      ctx.save();
      ctx.imageSmoothingEnabled=true;
      ctx.globalAlpha=.68;
      ctx.drawImage(tiny,0,0,st.w,st.h);
      ctx.globalAlpha=1;
      const veil=ctx.createLinearGradient(0,0,st.w,0);
      const cEdge=pal.phaseId==='night'?'rgba(9,18,28,.64)':pal.phaseId==='dusk'?'rgba(28,22,28,.54)':'rgba(20,38,44,.52)';
      const cMid=pal.phaseId==='night'?'rgba(14,28,42,.36)':pal.phaseId==='dusk'?'rgba(40,30,36,.30)':'rgba(30,52,56,.26)';
      veil.addColorStop(0,cEdge);
      veil.addColorStop(.28,cMid);
      veil.addColorStop(.5,'rgba(16,30,36,.08)');
      veil.addColorStop(.72,cMid);
      veil.addColorStop(1,cEdge);
      ctx.fillStyle=veil;
      ctx.fillRect(0,0,st.w,st.h);
      ctx.restore();
    }
  }

  // Tính khung vẽ trọn bức tranh, trôi cực nhẹ tối đa 3% (khi ngồi tĩnh tọa, camera lùi chậm về 1.00 hiện trọn tranh!).
  function computeView(zoneId,player,lookoutBlend,meditateBlend=0) {
    const z=ZONES[zoneId];
    const allowDrift=!st.light&&!st.reduced;
    const narrow=st.w<720;
    const calm=clamp(meditateBlend,0,1);

    if(z.fit==='contain-height'){
      // Hiện TRỌN chiều cao bức tranh trên máy tính (trôi tối đa 2%, khi tĩnh tọa lùi êm về 1.00).
      const baseScale=narrow?Math.max(st.w/z.width,st.h/z.height):st.h/z.height;
      const driftScale=allowDrift?1+.02*(1-calm):1.0;
      const scale=baseScale*driftScale;
      const dw=z.width*scale,dh=z.height*scale;
      const ny=clamp((player.y/z.height-.5)*2,-1,1);
      const targetDx=narrow?clamp(st.w/2-player.x*scale,st.w-dw,0)-((st.w-dw)/2):0;
      const targetDy=allowDrift?-ny*(dh-st.h)*.5*(1-calm):0;
      st.drift.x+=(targetDx-st.drift.x)*.10;
      st.drift.y+=(targetDy-st.drift.y)*.10;
      const ox=(st.w-dw)/2+st.drift.x;
      const oy=clamp((st.h-dh)/2+st.drift.y,Math.min(0,st.h-dh),Math.max(0,(st.h-dh)/2));
      st.view={scale,ox,oy,dw,dh};
      return;
    }

    // Cảnh 16:9 (Huyền Độ Đàn, Mũi Kênh Tây): hiện TRỌN khung, tối đa 3% dự trữ để trôi êm; tĩnh tọa lùi chậm về trọn tranh!
    const fitCover=Math.max(st.w/z.width,st.h/z.height);
    const driftScale=allowDrift?1+.03*(1-calm):1.0;
    const scale=fitCover*driftScale;
    const dw=z.width*scale,dh=z.height*scale;
    const extraX=Math.max(0,dw-st.w);
    const extraY=Math.max(0,dh-st.h);

    let targetOx,targetOy;
    if(narrow){
      // Điện thoại khung dọc: lia ngang bám theo nhân vật, hoặc dịu sang thung lũng khi lookout / tĩnh tọa
      const viewPull=Math.max(lookoutBlend*.55,calm*.42);
      const focusX=zoneId==='mui-kenh-tay'&&viewPull>0?player.x+(760-player.x)*viewPull:player.x;
      targetOx=clamp(st.w/2-focusX*scale,st.w-dw,0);
      targetOy=(st.h-dh)/2;
    }else{
      const nx=clamp((player.x/z.width-.5)*2,-1,1);
      const ny=clamp((player.y/z.height-.5)*2,-1,1);
      const biasX=zoneId==='mui-kenh-tay'?Math.max(lookoutBlend,calm)*.92:0;
      const biasY=zoneId==='mui-kenh-tay'?Math.max(lookoutBlend,calm)*.80:0;
      const fx=clamp((-nx*.55+biasX)*(1-calm*.45),-1,1);
      const fy=clamp((-ny*.55+biasY)*(1-calm*.45),-1,1);
      targetOx=-extraX*(.5-fx*.5);
      targetOy=-extraY*(.5-fy*.5);
    }

    if(!allowDrift&&!narrow){
      st.drift.x=(st.w-dw)/2;st.drift.y=(st.h-dh)/2;
    }else{
      if(Math.abs(st.view.dw-dw)>40||Math.abs(st.view.dh-dh)>40){st.drift.x=targetOx;st.drift.y=targetOy;}
      else{st.drift.x+=(targetOx-st.drift.x)*.08;st.drift.y+=(targetOy-st.drift.y)*.08;}
    }
    st.view={
      scale,
      ox:clamp(st.drift.x,st.w-dw,0),
      oy:clamp(st.drift.y,st.h-dh,0),
      dw,dh
    };
  }

  function screenToWorld(sx,sy) {
    return {
      x:(sx-st.view.ox)/st.view.scale,
      y:(sy-st.view.oy)/st.view.scale
    };
  }
  function worldToScreen(wx,wy) {
    return {
      x:wx*st.view.scale+st.view.ox,
      y:wy*st.view.scale+st.view.oy
    };
  }

  // Vẽ mặt nạ vật che tách TRỰC TIẾP từ bức tranh gốc (không vẽ thêm nét ngoài!) cho mọi vật nằm trước nhân vật.
  function drawOccluders(artCanvas,z,player) {
    if(!z.occluders?.length)return;
    for(const occ of z.occluders){
      if(player.y>=occ.yBase)continue;
      const poly=occ.polygon;
      if(!poly||poly.length<3)continue;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(poly[0][0],poly[0][1]);
      for(let i=1;i<poly.length;i++)ctx.lineTo(poly[i][0],poly[i][1]);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(artCanvas,0,0,z.width,z.height);
      ctx.restore();
    }
  }

  function drawScene({zoneId,player,seenSet,tapMarker,lookoutBlend,meditateBlend=0,time}) {
    st.zoneId=zoneId;
    const z=ZONES[zoneId];
    const B=ensureBaked();
    const artCanvas=B[z.artKey];
    computeView(zoneId,player,lookoutBlend,meditateBlend);

    ctx.save();
    ctx.scale(st.dpr,st.dpr);

    if(z.fit==='contain-height')drawSideMistBackdrop(B,z);
    else{ctx.fillStyle='#0b1217';ctx.fillRect(0,0,st.w,st.h);}

    // Không gian thế giới của bức tranh
    ctx.save();
    ctx.translate(st.view.ox,st.view.oy);
    ctx.scale(st.view.scale,st.view.scale);

    // 1. Tranh cảnh gốc đã nhuộm sắc giờ thực
    ctx.drawImage(artCanvas,0,0,z.width,z.height);

    // 2. Ánh đèn đá/hành lang, đốm sáng TL1, dấu tích, điểm ngắm & cổng nhỏ
    drawSceneUnderEffects(ctx,st,zoneId,glow,time,meditateBlend);
    if(meditateBlend<.85){
      ctx.save();
      ctx.globalAlpha=1-meditateBlend;
      drawSubtleMarkers(ctx,zoneId,player,seenSet,glow,time,st.reduced);
      ctx.restore();
    }
    drawTapMarker(ctx,tapMarker,time);

    // 3. Lữ khách assets/cinematic đúng thang phối cảnh & bóng mềm đúng hướng sáng
    drawScenicTraveler(ctx,st,images,zoneId,player);

    // 4. Vật che tách trực tiếp từ chính tranh (lan can, Giếng Trầm, Thạch Vệ, cọc dây, cột đo gió, vòm cổng, bia)
    drawOccluders(artCanvas,z,player);

    // 5. Hiệu ứng nhẹ nằm trên (sương mảnh, nước, chim, lá)
    drawSceneOverEffects(ctx,st,zoneId,glow,time,meditateBlend);

    ctx.restore();

    // 6. Mưa/khí quyển + nhãn nhỏ đặt lệch chỉ hiện khi đến gần (ẩn hẳn khi ngồi tĩnh tọa)
    drawScreenAtmosphere(ctx,st,time,meditateBlend);
    if(meditateBlend<.15){
      drawNearbyLabels(ctx,st,zoneId,player,seenSet,worldToScreen);
    }

    ctx.restore();
  }

  return {
    resize,setEnv,drawScene,screenToWorld,worldToScreen,
    get cam(){return {x:st.view.ox,y:st.view.oy,zoom:st.view.scale};},
    get view(){return st.view;},
    get palette(){return st.palette;},
    get actorScreenHeight(){return st.lastActorScreenH;}
  };
}
