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

// Vị trí 3 đèn đá thật có trong tranh ascent-lower.webp (sát cổng thôn và hai đầu cầu Suối Thanh Trúc).
const TRAIL_LAMPS=[
  {x:585,y:4240,r:82},  // Đèn đá sát cổng thôn
  {x:1080,y:4068,r:56}, // Đèn đá đầu cầu trong
  {x:1244,y:4082,r:56}  // Đèn đá đầu cầu ngoài
];

// Dải mây sương mềm đặt ngay 2 vùng chuyển tiếp (y≈1740 và y≈3330) + biển mây lưng chừng & đỉnh đền.
const SEAM_CLOUDS=Array.from({length:24},(_,i)=>{
  const band=i<9?0:i<18?1:2;
  const yBase=band===0?1745:band===1?3325:2360;
  return {
    band,
    x:hash01(71,i,1)*(W+480)-240,
    y:yBase+(hash01(71,i,2)-.5)*(band===2?240:210),
    scale:band===2?1.25:1.75+hash01(71,i,3)*.75,
    speed:(band===2?10:7)+hash01(71,i,4)*9,
    alpha:band===2?.24:.52+hash01(71,i,5)*.22,
    sprite:i%6
  };
});

// Luồng Hắc Vụ tràn xuống từ ngưỡng Cổng Huyền Độ (dải ngang thanh thoát, dày dần theo độ cao).
const MIST_PUFFS=Array.from({length:22},(_,i)=>{
  const elev=.38+hash01(91,i,1)*.62;
  return {
    x:hash01(91,i,2)*W,
    y:(1-elev)*4420+260,
    elev,
    size:.65+hash01(91,i,3)*.65,
    speed:8+hash01(91,i,4)*12,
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
    const cw=sp.width*c.scale,ch=sp.height*c.scale;
    ctx.save();
    ctx.globalAlpha=c.alpha*(st.light?.72:1);
    ctx.drawImage(sp.canvas,cx-cw/2,c.y-ch/2,cw,ch);
    ctx.restore();
  }

  // 3. Ánh đèn đá thật ở cổng thôn và hai đầu cầu Suối Thanh Trúc (sáng ấm rực rõ vào hoàng hôn & đêm 22h)
  const lampA=pal.lampStrength*.92+.12;
  for(const l of TRAIL_LAMPS){
    if(l.y<visTop-140||l.y>visBot+140)continue;
    const flick=st.reduced?1:.94+.06*Math.sin(t*3.1+l.x);
    drawWarmLamp(ctx,glow,l.x,l.y,l.r*(.90+.45*pal.lampStrength),Math.min(.98,lampA*flick));
  }

  // 4. Đốm sáng từ đời thực (chỉ đọc từ bản lưu chính, rải ấm tinh tế dọc sườn núi như TL1)
  if(st.lights.length){
    const baseA=pal.phaseId==='night'?.92:pal.phaseId==='dusk'?.72:pal.phaseId==='dawn'?.62:.42;
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<st.lights.length;i++){
      const lt=st.lights[i];
      const lx=96+lt.nx*(W-192);
      const ly=620+lt.ny*4060;
      if(ly<visTop-70||ly>visBot+70)continue;
      const tw=st.reduced?.88:.70+.30*Math.sin(t*(1.0+lt.size*.35)+lt.phase);
      const rad=(11+lt.size*12)*(pal.phaseId==='night'?1.35:.95);
      ctx.globalAlpha=baseA*tw;
      ctx.drawImage(glow(lt.warmth>.45?'#ffda95':'#b8ebd2'),lx-rad,ly-rad,rad*2,rad*2);
      ctx.globalAlpha=Math.min(1,baseA*tw*1.15);
      ctx.fillStyle='#fff7e2';
      ctx.beginPath();ctx.arc(lx,ly,1.6+lt.size*1.2,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  // 5. Dấu tích & cổng dưới chân nhân vật
  drawRelicMarkers(ctx,'duong-len',player,seenSet,glow,t,st.reduced);
  drawPortals(ctx,'duong-len',player,glow,t,st.reduced);
  drawTapMarker(ctx,tapMarker,t);

  // 6. Lữ khách đứng ĐÚNG trên bậc đá / cầu đá trong tranh
  drawTraveler(ctx,st,'duong-len',player,0,glow);

  // 7. Hắc Vụ động chảy êm từ ngưỡng Cổng Huyền Độ và bám khe đá tối (dùng quầng mềm không bao giờ cắt cạnh hay tạo đốm đen trên mây trắng)
  if(!st.light){
    const phase=pal.phaseId;
    const isDark=phase==='night';
    const coreRgb=isDark?'8,20,30':'22,48,56';
    const mistBase=isDark?.24:phase==='dusk'?.17:.12;

    // Làn Hắc Vụ rò trực tiếp từ ngưỡng Cổng Huyền Độ (920, 675) chảy xuống bậc đá
    if(690>=visTop-260&&690<=visBot+260){
      const drift=Math.sin(t*.42*move)*22;
      const g=ctx.createRadialGradient(920+drift,690,18,920+drift,715,240);
      g.addColorStop(0,`rgba(${coreRgb},${mistBase*1.45})`);
      g.addColorStop(.52,`rgba(${coreRgb},${mistBase*.62})`);
      g.addColorStop(1,`rgba(${coreRgb},0)`);
      ctx.save();
      ctx.fillStyle=g;
      ctx.fillRect(660,460,540,480);
      ctx.restore();
    }

    // Các làn sương lam trầm mỏng trôi theo khe núi (tập trung ở hai sườn và bậc trên, tránh tạo mảng đen trên biển mây sáng)
    for(const p of MIST_PUFFS){
      if(p.y<visTop-220||p.y>visBot+220)continue;
      if(p.y>1640&&p.y<2050)continue; // chừa trong khoảng nối biển mây sáng giữa Thềm Quán Sương & Bậc Thạch Vệ
      const dens=mistDensityAt(st.mist,1-p.elev);
      const rx=150*p.size,ry=52*p.size;
      const px=((p.x+t*p.speed*move+Math.sin(t*.38*move+p.phase)*26)%(W+360)+W+360)%(W+360)-180;
      const py=p.y+Math.cos(t*.30*move+p.phase)*9;
      const a=Math.min(.19,mistBase*(.45+.75*p.elev)*Math.max(.18,dens)*(st.weather==='rain'?1.15:1));
      ctx.save();
      ctx.translate(px,py);
      ctx.scale(1,ry/rx);
      const rg=ctx.createRadialGradient(0,0,4,0,0,rx);
      rg.addColorStop(0,`rgba(${coreRgb},${a})`);
      rg.addColorStop(.58,`rgba(${coreRgb},${a*.38})`);
      rg.addColorStop(1,`rgba(${coreRgb},0)`);
      ctx.fillStyle=rg;
      ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();

  // 8. Lớp tiền cảnh trong suốt trượt nhanh hơn nền (parallax > 1), để thoáng trung cảnh và 4 khối Thạch Vệ!
  const bambooWeight=Math.max(0,Math.min(1,(st.cam.y-3050)/620));
  const pineWeight=Math.max(0,Math.min(1,(3350-st.cam.y)/520))*Math.max(0,Math.min(1,(st.cam.y-1460)/420));
  if(bambooWeight>.02){
    drawParallaxForeground(ctx,B.fgBamboo,st,{alpha:bambooWeight*.82,parallaxX:.14,parallaxY:.12,anchorY:4200});
  }
  if(pineWeight>.02){
    drawParallaxForeground(ctx,B.fgPine,st,{alpha:pineWeight*.42,parallaxX:.14,parallaxY:.10,anchorY:2350});
  }

  // 9. Nhãn dấu tích & cổng vẽ trên cùng để luôn đọc rõ không bị che khuất
  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);
  drawWorldLabels(ctx,'duong-len',player,seenSet);
  ctx.restore();
}
