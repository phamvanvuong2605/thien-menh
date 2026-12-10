// Chặng III — Mũi Kênh Tây: tranh rộng 1600 x 900 với cổng vòm đá rêu, cây tùng mọc xuyên đá sạt,
// kênh đá gãy treo lưng trời, Bia mặt tây, biển mây trôi và thung lũng thứ hai rộng lớn chưa có tên.
import {hash01} from '../../game/tay-linh/geometry.js';
import {drawParallaxForeground,drawPortals,drawRelicMarkers,drawTapMarker,drawTraveler,drawWarmLamp,drawWorldLabels} from './atmosphere.js';

const W=1600,H=900;
const TIP={x:622,y:532};

// Mây trôi chậm tầng thấp phía trên thung lũng thứ hai (bên trái-dưới bức tranh).
const VALLEY_CLOUDS=Array.from({length:7},(_,i)=>({
  x:hash01(131,i,1)*780-120,
  y:470+hash01(131,i,2)*380,
  scale:.75+hash01(131,i,3)*.55,
  speed:5+hash01(131,i,4)*7,
  alpha:.20+hash01(131,i,5)*.16,
  sprite:i%6
}));

// Giọt bụi nước mảnh rơi từ đầu mũi kênh gãy xuống biển mây.
const SPRAY=Array.from({length:16},(_,i)=>({
  offX:(hash01(149,i,1)-.5)*22,
  phase:hash01(149,i,2),
  speed:.32+hash01(149,i,3)*.22,
  r:1.1+hash01(149,i,4)*1.6
}));

export function drawCanalStage(ctx,st,B,glow,{player,seenSet,tapMarker,lookoutBlend,t}) {
  const pal=st.palette;
  const move=st.reduced?0:1;

  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);

  // 1. Tranh Mũi Kênh Tây gốc (1600 x 900)
  ctx.drawImage(B.canal,0,0,W,H);

  // 2. Mây trắng trôi chậm phía dưới thung lũng thứ hai
  if(!st.light){
    for(const c of VALLEY_CLOUDS){
      const sp=B.clouds[c.sprite];
      const cx=((c.x+t*c.speed*move)%980+980)%980-180;
      const cw=sp.width*c.scale,ch=sp.height*c.scale;
      ctx.save();
      ctx.globalAlpha=c.alpha;
      ctx.drawImage(sp.canvas,cx-cw/2,c.y-ch/2,cw,ch);
      ctx.restore();
    }
  }

  // 3. Dấu hiệu sự sống xa xăm dưới thung lũng thứ hai + ánh ấm từ vòm cổng đền lúc đêm/hoàng hôn
  if(pal.lampStrength>.34){
    const a=pal.lampStrength*.88;
    // Hai chấm đèn nhỏ ấm áp xa dưới thung lũng thứ hai
    drawWarmLamp(ctx,glow,358,576,22,a);
    drawWarmLamp(ctx,glow,546,458,16,a*.85);
    // Ánh đèn ấm nhẹ hắt ra từ cửa vòm đá bên phải dẫn về Huyền Độ Đàn
    drawWarmLamp(ctx,glow,1438,548,118,a*.58);
    // Ánh trăng bạc nhẹ rọi lên dải nước tràn đầu mũi kênh
    if(pal.phaseId==='night'){
      ctx.save();
      ctx.globalCompositeOperation='screen';
      ctx.globalAlpha=.22;
      ctx.drawImage(glow('#cde8fa'),TIP.x-90,TIP.y-75,180,150);
      ctx.restore();
    }
  }else if(!st.light){
    ctx.save();
    ctx.strokeStyle='rgba(244,248,244,.22)';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(356,574);
    ctx.quadraticCurveTo(350+Math.sin(t*.4*move)*5,540,362+Math.sin(t*.3*move)*8,505);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Bụi nước mảnh tràn từ mũi kênh đá gãy tan vào không trung
  if(!st.light){
    ctx.save();
    ctx.globalCompositeOperation='screen';
    const sprayW=62,sprayH=130;
    ctx.globalAlpha=.24+.08*Math.sin(t*1.2*move);
    ctx.drawImage(glow('#d8eef0'),TIP.x-sprayW/2-6,TIP.y+12,sprayW,sprayH);
    ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=pal.phaseId==='night'?'rgba(190,224,244,.42)':'rgba(240,250,252,.52)';
    for(const s of SPRAY){
      const p=(s.phase+t*s.speed*move)%1;
      const sx=TIP.x-8+s.offX*(1+p*1.1)-p*16;
      const sy=TIP.y+8+p*168;
      ctx.globalAlpha=Math.sin(p*Math.PI)*.55;
      ctx.beginPath();ctx.arc(sx,sy,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  // 5. Dấu tích, cổng & dấu chạm
  drawRelicMarkers(ctx,'mui-kenh-tay',player,seenSet,glow,t,st.reduced);
  drawPortals(ctx,'mui-kenh-tay',player,glow,t,st.reduced);
  drawTapMarker(ctx,tapMarker,t);

  // 6. Lữ khách đi trên bậc đá cổng vòm và dọc bờ kênh cổ ra mũi đá gãy
  drawTraveler(ctx,st,'mui-kenh-tay',player,lookoutBlend,glow);

  ctx.restore();

  // 7. Tiền cảnh cành tùng cổ parallax — tự mờ êm khi lữ khách ra Mũi Kênh Gãy để mở trọn thung lũng thứ hai!
  const fgAlpha=(1-lookoutBlend*.88)*.58;
  if(fgAlpha>.02){
    drawParallaxForeground(ctx,B.fgPine,st,{alpha:fgAlpha,parallaxX:.16,parallaxY:.12,anchorY:H/2});
  }

  // 8. Nhãn dấu tích & cổng vẽ trên cùng
  ctx.save();
  ctx.translate(st.w/2,st.h/2);
  ctx.scale(st.cam.zoom,st.cam.zoom);
  ctx.translate(-st.cam.x,-st.cam.y);
  drawWorldLabels(ctx,'mui-kenh-tay',player,seenSet);
  ctx.restore();
}
