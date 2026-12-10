// Chặng II — Huyền Độ Đàn: tranh rộng 1600 x 900 bên trong Đàn Nội,
// Giếng Trầm tỏa sương Hắc Vụ theo nhịp thở, 4 khối Thạch Vệ đối trọng có vòng đồng và đầu kèo mái tiền cảnh parallax.
import {drawParallaxForeground,drawPortals,drawRelicMarkers,drawTapMarker,drawTraveler,drawWorldLabels} from './atmosphere.js';

const W=1600,H=900;
const WELL={x:778,y:688};
// Tọa độ vòng đồng của 4 khối Thạch Vệ đối trọng trong tranh huyen-do-dan.webp
const RINGS=[
  {x:288,y:512},{x:416,y:514},{x:1012,y:516},{x:1304,y:512}
];

function drawWellMist(ctx,st,B,t) {
  const move=st.reduced?0:1;
  const breath=.68+.32*Math.sin(t*.72*move);
  const count=st.light?3:6;
  ctx.save();
  for(let i=0;i<count;i++){
    const sp=B.mist[i%4];
    const phase=(t*.14*move+i/count)%1;
    const sw=sp.width*(.52+phase*.58);
    const sh=sp.height*(.36+phase*.36);
    const wx=WELL.x+Math.sin(t*.45*move+i*1.7)*42-phase*24;
    const wy=WELL.y-12-phase*56;
    ctx.globalAlpha=Math.sin(phase*Math.PI)*(.22+.16*(st.mist.summitDensity??.8))*breath;
    ctx.drawImage(sp.canvas,wx-sw/2,wy-sh/2,sw,sh);
  }
  // Làn sương mảnh tràn thấp dọc rãnh xả phía đông-nam và tây trên mặt sân
  if(!st.light){
    const sp=B.mist[2];
    const sw=sp.width*.85,sh=sp.height*.42;
    ctx.globalAlpha=.18*breath;
    ctx.drawImage(sp.canvas,WELL.x-130-sw/2,WELL.y+54-sh/2,sw,sh);
    ctx.drawImage(sp.canvas,WELL.x+160-sw/2,WELL.y+46-sh/2,sw,sh);
  }
  ctx.restore();
}

export function drawTempleStage(ctx,st,B,glow,{player,seenSet,tapMarker,t}) {
  const pal=st.palette;
  const move=st.reduced?0:1;
  const playerBehindWell=player.y<WELL.y-8;

  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);

  // 1. Tranh Đàn Nội gốc (1600 x 900)
  ctx.drawImage(B.temple,0,0,W,H);

  // 2. Luồng sáng nhẹ từ giếng trời mở rọi xuống sân & khe đá sạt góc sau-trái
  if(!st.light){
    ctx.save();
    ctx.globalCompositeOperation='screen';
    const skyBeam=ctx.createLinearGradient(620,60,820,760);
    const beamA=pal.phaseId==='night'?.09:pal.phaseId==='dusk'?.12:.11;
    skyBeam.addColorStop(0,pal.phaseId==='night'?`rgba(164,208,242,${beamA})`:`rgba(242,246,232,${beamA})`);
    skyBeam.addColorStop(.62,pal.phaseId==='night'?`rgba(118,172,214,${beamA*.4})`:`rgba(196,226,216,${beamA*.38})`);
    skyBeam.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=skyBeam;
    ctx.beginPath();
    ctx.moveTo(430,0);ctx.lineTo(1060,0);ctx.lineTo(1140,780);ctx.lineTo(420,780);ctx.closePath();
    ctx.fill();

    // Khe đá sạt phía sau-trái tỏa ánh mây nhẹ từ Mũi Kênh Tây
    ctx.globalAlpha=pal.phaseId==='night'?.24:.32;
    ctx.drawImage(glow(pal.phaseId==='night'?'#9bc8ea':'#dceee8'),568-80,582-80,160,160);
    ctx.restore();
  }

  // 3. Nhịp rung mảnh quanh vòng đồng của 4 khối Thạch Vệ đối trọng
  if(!st.light&&!st.reduced){
    const pulse=(t*.28)%1;
    if(pulse<.38){
      const k=pulse/.38;
      ctx.save();
      ctx.strokeStyle=`rgba(218,194,142,${(1-k)*.36})`;
      ctx.lineWidth=1.4;
      for(const rg of RINGS){
        ctx.beginPath();ctx.arc(rg.x,rg.y,12+k*26,0,Math.PI*2);ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 4. Dấu tích, cổng & dấu chạm trên mặt sân
  drawRelicMarkers(ctx,'huyen-do-dan',player,seenSet,glow,t,st.reduced);
  drawPortals(ctx,'huyen-do-dan',player,glow,t,st.reduced);
  drawTapMarker(ctx,tapMarker,t);

  // 5. Xếp chiều sâu giữa lữ khách và làn sương miệng Giếng Trầm
  if(playerBehindWell){
    drawTraveler(ctx,st,'huyen-do-dan',player,0,glow);
    drawWellMist(ctx,st,B,t);
  }else{
    drawWellMist(ctx,st,B,t);
    drawTraveler(ctx,st,'huyen-do-dan',player,0,glow);
  }

  ctx.restore();

  // 6. Lớp tiền cảnh đầu kèo mái hiên gỗ trượt parallax nhẹ neo ở mép trên
  drawParallaxForeground(ctx,B.fgEaves,st,{alpha:.90,parallaxX:.12,parallaxY:0,anchorY:H/2,pinTop:true,yShift:0});

  // 7. Nhãn dấu tích & cổng vẽ trên cùng
  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);
  drawWorldLabels(ctx,'huyen-do-dan',player,seenSet);
  ctx.restore();
}
