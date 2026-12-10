// Chặng I — Đường Lên Tây Lĩnh: cuộn tranh DỌC liền mạch từ 3 bức 3:4 (1440 x 4880),
// ghép mượt không thấy mối ghép, sương Hắc Vụ dày dần theo độ cao, đốm sáng TL1 và tiền cảnh trúc/tùng parallax.
import {mistDensityAt} from '../../game/tay-linh/mist-model.js';
import {hash01} from '../../game/tay-linh/geometry.js';
import {drawParallaxForeground,drawPortals,drawRelicMarkers,drawTapMarker,drawTraveler,drawWarmLamp,drawWorldLabels} from './atmosphere.js';

const W=1440,PANEL_H=1920;
// 3 tấm tranh dọc gối đầu khớp chính xác đường bậc đá giữa các đoạn:
// - upper: y = 0..1920 (Cổng Huyền Độ + Bậc Thạch Vệ)
// - mid:   y = 1520..3440 (Thềm Quán Sương + Lối Nước Cũ)
// - lower: y = 2960..4880 (Suối Thanh Trúc + Thôn Khởi Nguyên)
export const ASCENT_PANELS={
  upper:{y:0,h:PANEL_H},
  mid:{y:1520,h:PANEL_H},
  lower:{y:2960,h:PANEL_H}
};

// Vị trí đèn đá thật nằm trong bức ascent-lower.webp (cổng thôn & hai đầu cầu đá).
const TRAIL_LAMPS=[
  {x:585,y:4240,r:48}, // Đèn đá sát cổng thôn
  {x:1080,y:4068,r:34}, // Đèn đá đầu cầu trong
  {x:1244,y:4082,r:34}  // Đèn đá đầu cầu ngoài
];

// Dải mây sương mềm đặt ngay 2 vùng chuyển tiếp (y≈1780 và y≈3360) + biển mây lưng chừng & đỉnh đền.
const SEAM_CLOUDS=Array.from({length:20},(_,i)=>{
  const band=i<7?0:i<14?1:2;
  const yBase=band===0?1765:band===1?3355:2360;
  return {
    band,
    x:hash01(71,i,1)*(W+420)-210,
    y:yBase+(hash01(71,i,2)-.5)*(band===2?240:170),
    scale:band===2?1.25:1.55+hash01(71,i,3)*.7,
    speed:(band===2?10:7)+hash01(71,i,4)*9,
    alpha:band===2?.24:.44+hash01(71,i,5)*.22,
    sprite:i%6
  };
});

// Luồng Hắc Vụ tràn xuống từ ngưỡng Cổng Huyền Độ (càng lên cao càng dày và lạnh).
const MIST_PUFFS=Array.from({length:28},(_,i)=>{
  const elev=.35+hash01(91,i,1)*.65; // tập trung từ Lối Nước Cũ lên Cổng Huyền Độ
  return {
    x:hash01(91,i,2)*W,
    y:(1-elev)*4520+240,
    elev,
    size:.62+hash01(91,i,3)*.75,
    speed:8+hash01(91,i,4)*14,
    phase:hash01(91,i,5)*6.28,
    sprite:i%4
  };
});

export function drawAscentStage(ctx,st,B,glow,{player,seenSet,tapMarker,t}) {
  const pal=st.palette;
  const move=st.reduced?0:1;
  const visTop=st.cam.y-st.h/st.cam.zoom*.75;
  const visBot=st.cam.y+st.h/st.cam.zoom*.75;

  // 1. Vẽ 3 tấm tranh dọc liền mạch trong không gian thế giới (lower làm nền đáy → mid gối lên → upper gối lên đỉnh)
  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);

  if(visBot>=ASCENT_PANELS.lower.y&&visTop<=ASCENT_PANELS.lower.y+PANEL_H){
    ctx.drawImage(B.ascentLower,0,ASCENT_PANELS.lower.y,W,PANEL_H);
  }
  if(visBot>=ASCENT_PANELS.mid.y&&visTop<=ASCENT_PANELS.mid.y+PANEL_H){
    ctx.drawImage(B.ascentMid,0,ASCENT_PANELS.mid.y,W,PANEL_H);
  }
  if(visBot>=ASCENT_PANELS.upper.y&&visTop<=ASCENT_PANELS.upper.y+PANEL_H){
    ctx.drawImage(B.ascentUpper,0,ASCENT_PANELS.upper.y,W,PANEL_H);
  }

  // 2. Dải mây sương mềm hòa tan hai mối nối tranh (không bao giờ thấy đường ghép!)
  for(const c of SEAM_CLOUDS){
    if(c.y<visTop-240||c.y>visBot+240)continue;
    const sp=B.clouds[c.sprite];
    const cx=((c.x+t*c.speed*move)%(W+520)+W+520)%(W+520)-260;
    const cw=sp.width/B.q*c.scale,ch=sp.height/B.q*c.scale;
    ctx.save();
    ctx.globalAlpha=c.alpha*(st.light?.72:1);
    ctx.drawImage(sp,cx-cw/2,c.y-ch/2,cw,ch);
    ctx.restore();
  }

  // 3. Ánh đèn đá thật ở cổng thôn và hai đầu cầu Suối Thanh Trúc (sáng ấm vào bình minh/hoàng hôn/đêm)
  const lampA=pal.lampStrength*.75+.10;
  for(const l of TRAIL_LAMPS){
    if(l.y<visTop-120||l.y>visBot+120)continue;
    const flick=st.reduced?1:.94+.06*Math.sin(t*3.1+l.x);
    drawWarmLamp(ctx,glow,l.x,l.y,l.r*(.85+.35*pal.lampStrength),lampA*flick);
  }

  // 4. Đốm sáng từ đời thực (chỉ đọc từ bản lưu chính, rải ấm tinh tế dọc sườn núi như TL1)
  if(st.lights.length){
    const baseA=pal.phaseId==='night'?.82:pal.phaseId==='dusk'?.66:pal.phaseId==='dawn'?.58:.38;
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<st.lights.length;i++){
      const lt=st.lights[i];
      // Ánh xạ vào sườn núi Chặng I (tránh đè giữa mặt đường bậc đá, rải tự nhiên dọc sườn hai bên)
      const lx=120+lt.nx*(W-240);
      const ly=820+lt.ny*3780;
      if(ly<visTop-60||ly>visBot+60)continue;
      const tw=st.reduced?.88:.68+.32*Math.sin(t*(1.0+lt.size*.35)+lt.phase);
      const rad=(8+lt.size*9)*(pal.phaseId==='night'?1.15:.92);
      ctx.globalAlpha=baseA*tw;
      ctx.drawImage(glow(lt.warmth>.5?'#ffda95':'#b8ebd2'),lx-rad,ly-rad,rad*2,rad*2);
      ctx.globalAlpha=Math.min(1,baseA*tw*1.15);
      ctx.fillStyle='#fff6df';
      ctx.beginPath();ctx.arc(lx,ly,1.4+lt.size*1.1,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  // 5. Dấu tích & cổng dưới chân nhân vật
  drawRelicMarkers(ctx,'duong-len',player,seenSet,glow,t,st.reduced);
  drawPortals(ctx,'duong-len',player,glow,t,st.reduced);
  drawTapMarker(ctx,tapMarker,t);

  // 6. Lữ khách đứng ĐÚNG trên bậc đá / cầu đá trong tranh
  drawTraveler(ctx,st,'duong-len',player,0,glow);

  // 7. Hắc Vụ động chảy từ ngưỡng Cổng Huyền Độ xuống sườn cao (dày dần theo độ cao, chừa thoáng khoảng nhìn)
  if(!st.light){
    // Làn sương rò trực tiếp ngay ngưỡng Cổng Huyền Độ (920, 665)
    const gateMist=B.mist[0];
    if(665>=visTop-220&&665<=visBot+220){
      const gw=gateMist.width/B.q*1.25,gh=gateMist.height/B.q*.95;
      const drift=Math.sin(t*.45*move)*18;
      ctx.save();
      ctx.globalAlpha=.36+.14*st.mist.strength;
      ctx.drawImage(gateMist,920-gw/2+drift,695-gh/2,gw,gh);
      ctx.restore();
    }
    for(const p of MIST_PUFFS){
      if(p.y<visTop-220||p.y>visBot+220)continue;
      const dens=mistDensityAt(st.hour,p.elev);
      const sp=B.mist[p.sprite];
      const sw=sp.width/B.q*p.size*1.1,sh=sp.height/B.q*p.size*.82;
      const px=((p.x+t*p.speed*move+Math.sin(t*.4*move+p.phase)*28)%(W+320)+W+320)%(W+320)-160;
      const py=p.y+Math.cos(t*.32*move+p.phase)*10;
      ctx.save();
      ctx.globalAlpha=Math.min(.42,(.10+.26*p.elev)*dens*(st.weather==='rain'?1.18:1));
      ctx.drawImage(sp,px-sw/2,py-sh/2,sw,sh);
      ctx.restore();
    }
  }

  ctx.restore();

  // 8. Lớp tiền cảnh trong suốt trượt nhanh hơn nền (parallax > 1), che nhân vật khi đi sát rìa!
  // Dưới chân núi (y > 3200): trúc và đá rêu; từ Lối Nước Cũ lên đỉnh (y < 3400): tùng cổ và vách đá.
  const bambooWeight=Math.max(0,Math.min(1,(st.cam.y-2900)/620));
  const pineWeight=Math.max(0,Math.min(1,(3500-st.cam.y)/720))*Math.max(0,Math.min(1,(st.cam.y-520)/360));
  if(bambooWeight>.02){
    drawParallaxForeground(ctx,B.fgBamboo,st,{alpha:bambooWeight*.88,parallaxX:.16,parallaxY:.20,anchorY:4180});
  }
  if(pineWeight>.02){
    drawParallaxForeground(ctx,B.fgPine,st,{alpha:pineWeight*.78,parallaxX:.18,parallaxY:.18,anchorY:1950});
  }

  // 9. Nhãn dấu tích & cổng vẽ trên cùng để luôn đọc rõ không bị che khuất
  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);
  drawWorldLabels(ctx,'duong-len',player,seenSet);
  ctx.restore();
}
