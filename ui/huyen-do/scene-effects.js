// Hiệu ứng môi trường thanh nhã cho từng cảnh tranh vẽ (KHÔNG mảng sương lớn, KHÔNG đường cắt chữ nhật)
// cùng điểm dấu tích nhỏ và nhãn nền mờ đặt lệch khỏi vật thể, chỉ hiện khi đến gần.
import {ZONES} from '../../game/huyen-do/zones.js';
import {relicRadiusFor,relicsInZone} from '../../game/huyen-do/relics.js';
import {hash01} from '../../game/tay-linh/geometry.js';
import {drawAir} from '../world/air.js';
import {drawDistantCranes,drawLayeredMist,drawLeavesAndFireflies,drawWaterShimmer} from './living-art.js';

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

// Đèn đá / đèn lồng thật đặt đúng kiến trúc của từng cảnh (sắc vàng hổ phách ấm khi bình minh/hoàng hôn/đêm).
export const SCENE_LAMPS={
  'c1-thon-suoi':[
    {x:352,y:766,r:62,a:.90}, // Đèn đá sát cổng Thôn Khởi Nguyên
    {x:648,y:654,r:42,a:.82}, // Đèn đá đầu cầu trong
    {x:748,y:666,r:42,a:.82}  // Đèn đá đầu cầu ngoài
  ],
  'c1-loi-nuoc':[],
  'c1-thach-ve':[
    {x:548,y:398,r:70,a:.38}  // Chút ánh mờ từ sâu trong Cổng Huyền Độ
  ],
  'huyen-do-dan':[
    {x:122,y:426,r:132,a:.58},
    {x:438,y:448,r:104,a:.52},
    {x:1158,y:450,r:108,a:.54},
    {x:1488,y:424,r:136,a:.60}
  ],
  'mui-kenh-tay':[
    {x:1438,y:548,r:114,a:.56}, // Ánh ấm rò ra từ vòm cổng đá dẫn về đền
    {x:358,y:576,r:24,a:.92},   // Chấm đèn nhỏ xa dưới thung lũng thứ hai
    {x:546,y:458,r:18,a:.82}    // Chấm đèn nhỏ thứ hai xa phía bắc thung tây
  ]
};

const RINGS=[{x:288,y:512},{x:416,y:514},{x:1012,y:516},{x:1304,y:512}];
const SPRAY=Array.from({length:14},(_,i)=>({
  offX:(hash01(149,i,1)-.5)*20,phase:hash01(149,i,2),speed:.32+hash01(149,i,3)*.22,r:1.0+hash01(149,i,4)*1.4
}));

export function drawWarmLamp(ctx,glow,x,y,radius,alpha) {
  if(alpha<=.01)return;
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.globalAlpha=alpha*.86;
  ctx.drawImage(glow('#ff9a36'),x-radius,y-radius,radius*2,radius*2);
  ctx.globalAlpha=Math.min(1,alpha*.82);
  ctx.drawImage(glow('#ffd67a'),x-radius*.44,y-radius*.44,radius*.88,radius*.88);
  ctx.restore();
}

// Hiệu ứng nhẹ đặt TRONG không gian tranh trước khi vẽ nhân vật (nước lấp lánh, hạc xa, đèn ấm, đốm sáng TL1, vòng sóng vòng đồng).
export function drawSceneUnderEffects(ctx,st,zoneId,glow,t) {
  const pal=st.palette;
  const move=st.reduced?0:1;
  const lamps=SCENE_LAMPS[zoneId]||[];

  // Nước suối & thác lấp lánh đúng vùng nước + đàn hạc xa ngang bầu trời (Mục C)
  drawWaterShimmer(ctx,st,zoneId,t);
  drawDistantCranes(ctx,st,zoneId,t);

  if(pal.lampStrength>.32&&lamps.length){
    for(const lp of lamps){
      const flick=st.reduced?1:.95+.05*Math.sin(t*2.8+lp.x*.03);
      drawWarmLamp(ctx,glow,lp.x,lp.y,lp.r*(.86+.26*pal.lampStrength),lp.a*pal.lampStrength*flick);
    }
  }

  // Đốm sáng từ đời thực (chỉ đọc từ bản lưu chính): rải tinh tế trên sườn núi của 3 cảnh Chặng I.
  if(st.lights.length&&zoneId.startsWith('c1-')){
    const z=ZONES[zoneId];
    const slice=z.stageIndex; // 0, 1, 2
    const baseA=pal.phaseId==='night'?.86:pal.phaseId==='dusk'?.64:pal.phaseId==='dawn'?.54:.32;
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<st.lights.length;i++){
      if(i%3!==slice)continue;
      const lt=st.lights[i];
      const lx=72+lt.nx*(z.width-144);
      const ly=140+lt.ny*(z.height-320);
      const tw=st.reduced?.86:.68+.32*Math.sin(t*(1.0+lt.size*.35)+lt.phase);
      const rad=(7+lt.size*8)*(pal.phaseId==='night'?1.2:.9);
      ctx.globalAlpha=baseA*tw;
      ctx.drawImage(glow(lt.warmth>.45?'#ffca78':'#b8ebd2'),lx-rad,ly-rad,rad*2,rad*2);
      ctx.globalAlpha=Math.min(1,baseA*tw*1.1);
      ctx.fillStyle='#fff6df';
      ctx.beginPath();ctx.arc(lx,ly,1.2+lt.size*.9,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  // Nhịp rung mảnh quanh vòng đồng 4 Thạch Vệ trong Huyền Độ Đàn
  if(zoneId==='huyen-do-dan'&&!st.light&&!st.reduced){
    const pulse=(t*.26)%1;
    if(pulse<.36){
      const k=pulse/.36;
      ctx.save();
      ctx.strokeStyle=`rgba(218,194,142,${(1-k)*.32})`;
      ctx.lineWidth=1.3;
      for(const rg of RINGS){
        ctx.beginPath();ctx.arc(rg.x,rg.y,11+k*24,0,Math.PI*2);ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Làn khói bếp cực mảnh ban ngày ở thung lũng thứ hai (Mũi Kênh Tây)
  if(zoneId==='mui-kenh-tay'&&pal.lampStrength<=.34&&!st.light){
    ctx.save();
    ctx.strokeStyle='rgba(244,248,244,.22)';
    ctx.lineWidth=1.8;
    ctx.beginPath();
    ctx.moveTo(356,574);
    ctx.quadraticCurveTo(350+Math.sin(t*.4*move)*4,542,360+Math.sin(t*.3*move)*7,508);
    ctx.stroke();
    ctx.restore();
  }
}

// Hiệu ứng nhẹ đặt TRONG không gian tranh SAU nhân vật & vật che (sương trôi nhiều lớp, lá rơi/đom đóm, Giếng Trầm, bụi nước mũi kênh).
export function drawSceneOverEffects(ctx,st,zoneId,glow,t,meditateBlend=0) {
  drawLayeredMist(ctx,st,zoneId,t,meditateBlend);
  drawLeavesAndFireflies(ctx,st,zoneId,glow,t);
  if(st.light)return;
  const pal=st.palette;
  const move=st.reduced?0:1;

  // Chỉ 1 làn sương rò rất dịu ngay ngưỡng cửa tối Cổng Huyền Độ
  if(zoneId==='c1-thach-ve'){
    const drift=Math.sin(t*.42*move)*10;
    const g=ctx.createRadialGradient(552+drift,418,8,552+drift,430,86);
    const col=pal.phaseId==='night'?'12,26,38':'32,58,64';
    g.addColorStop(0,`rgba(${col},.24)`);
    g.addColorStop(.55,`rgba(${col},.09)`);
    g.addColorStop(1,`rgba(${col},0)`);
    ctx.fillStyle=g;
    ctx.fillRect(450,330,210,190);
  }

  // Làn Hắc Vụ thở chậm CHỈ gói gọn trên miệng Giếng Trầm (không trùm ra sân)
  if(zoneId==='huyen-do-dan'){
    const breath=.68+.32*Math.sin(t*.7*move);
    const col=pal.phaseId==='night'?'146,184,210':'210,232,230';
    ctx.save();
    for(let i=0;i<3;i++){
      const p=(t*.13*move+i/3)%1;
      const wx=778+Math.sin(t*.4*move+i*2.1)*34;
      const wy=662-p*44;
      const r=54+p*48;
      const a=Math.sin(p*Math.PI)*.16*breath;
      const rg=ctx.createRadialGradient(wx,wy,4,wx,wy,r);
      rg.addColorStop(0,`rgba(${col},${a})`);
      rg.addColorStop(1,`rgba(${col},0)`);
      ctx.fillStyle=rg;
      ctx.beginPath();ctx.ellipse(wx,wy,r*1.5,r*.52,0,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }

  // Bụi nước mảnh tràn từ đầu mũi kênh gãy (Mũi Kênh Tây)
  if(zoneId==='mui-kenh-tay'){
    ctx.save();
    ctx.fillStyle=pal.phaseId==='night'?'rgba(190,224,244,.38)':'rgba(240,250,252,.48)';
    for(const s of SPRAY){
      const p=(s.phase+t*s.speed*move)%1;
      const sx=624+s.offX*(1+p*1.05)-p*14;
      const sy=532+p*164;
      ctx.globalAlpha=Math.sin(p*Math.PI)*.50;
      ctx.beginPath();ctx.arc(sx,sy,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
}

// Đốm sáng nhỏ tinh tế đánh dấu vị trí dấu tích & lối ra trên mặt tranh (không làm rối mắt).
export function drawSubtleMarkers(ctx,zoneId,player,seenSet,glow,t,reduced) {
  const radLimit=relicRadiusFor(zoneId);
  for(const r of relicsInZone(zoneId)){
    const dist=Math.hypot(player.x-r.x,player.y-r.y);
    const seen=seenSet.has(r.id);
    const near=dist<=radLimit;
    const pulse=reduced?.82:.72+.28*Math.sin(t*2.2+r.x*.02);
    const alpha=near?.85:seen?.22:.46;
    const rad=near?22:seen?12:16;

    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=alpha*pulse*.72;
    ctx.drawImage(glow(seen?'#a5d4bc':'#f0cf8c'),r.x-rad,r.y-rad,rad*2,rad*2);
    ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=seen?'rgba(176,222,202,.82)':'rgba(252,232,182,.94)';
    ctx.beginPath();ctx.arc(r.x,r.y,near?3.6:2.4,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }

  for(const p of ZONES[zoneId].portals){
    const dist=Math.hypot(player.x-p.x,player.y-p.y);
    const near=dist<=p.r+54;
    const pulse=reduced?.8:.68+.32*Math.sin(t*2.0+p.x*.01);
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=(near?.48:.24)*pulse;
    ctx.drawImage(glow('#a5d4bc'),p.x-28,p.y-18,56,36);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=near?'rgba(235,212,162,.62)':'rgba(165,212,188,.34)';
    ctx.lineWidth=1.2;
    ctx.beginPath();ctx.ellipse(p.x,p.y,18,7,0,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }

  const ms=ZONES[zoneId].meditateSpot;
  if(ms){
    const dist=Math.hypot(player.x-ms.x,player.y-ms.y);
    const near=dist<=ms.r+24;
    const pulse=reduced?.82:.70+.30*Math.sin(t*1.6);
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=(near?.42:.18)*pulse;
    ctx.drawImage(glow('#a5d4bc'),ms.x-26,ms.y-14,52,28);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=near?'rgba(182,226,204,.64)':'rgba(165,212,188,.30)';
    ctx.lineWidth=1.15;
    ctx.setLineDash([4,4]);
    ctx.beginPath();ctx.ellipse(ms.x,ms.y,20,7.5,0,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }
}

export function drawTapMarker(ctx,tapMarker,t) {
  if(!tapMarker)return;
  const age=t-tapMarker.at;
  if(age>=.75)return;
  const k=age/.75;
  ctx.save();
  ctx.strokeStyle=`rgba(235,212,162,${(1-k)*.76})`;
  ctx.lineWidth=1.4;
  ctx.beginPath();ctx.ellipse(tapMarker.x,tapMarker.y,8+k*18,3+k*7,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
}

// Nhãn nhỏ, nền mờ, ĐẶT LỆCH KHỎI VẬT THỂ (không che miệng giếng, bia, cột), CHỈ HIỆN KHI ĐẾN GẦN (bán kính nhỏ)!
export function drawNearbyLabels(ctx,st,zoneId,player,seenSet,worldToScreen) {
  const radLimit=relicRadiusFor(zoneId);
  const pills=[];

  for(const r of relicsInZone(zoneId)){
    const dist=Math.hypot(player.x-r.x,player.y-r.y);
    if(dist>radLimit)continue;
    const seen=seenSet.has(r.id);
    const sp=worldToScreen(r.x+(r.lx||0),r.y+(r.ly||-34));
    pills.push({x:sp.x,y:sp.y,text:r.title,border:seen?'rgba(165,212,188,.42)':'rgba(227,195,135,.52)',color:seen?'#c7e2d4':'#f3e7ce'});
  }

  for(const p of ZONES[zoneId].portals){
    const dist=Math.hypot(player.x-p.x,player.y-p.y);
    if(dist>p.r+44)continue;
    const yOff=p.y>ZONES[zoneId].height-95?-56:-34;
    const sp=worldToScreen(p.x,p.y+yOff);
    pills.push({x:sp.x,y:sp.y,text:p.label,border:'rgba(227,195,135,.50)',color:'#f2e1ba'});
  }

  // Chống chồng lấp nhãn lẫn nhau và tránh che trực tiếp vào thân/mặt nhân vật.
  const actorSp=worldToScreen(player.x,player.y);
  const actorH=Math.max(70,st.lastActorScreenH||140);
  const actorBox={l:actorSp.x-actorH*.24,r:actorSp.x+actorH*.24,t:actorSp.y-actorH*.96,b:actorSp.y-actorH*.14};
  const placed=[];
  ctx.save();
  ctx.font='500 11.5px "Noto Serif", Georgia, serif';
  for(const it of pills){
    const padX=10,h=21;
    const w=Math.ceil(ctx.measureText(it.text).width+padX*2);
    let sx=clamp(it.x-w/2,12,st.w-w-58);
    let sy=clamp(it.y-h/2,64,st.h-104);
    if(sx<actorBox.r&&sx+w>actorBox.l&&sy<actorBox.b&&sy+h>actorBox.t){
      const leftPos=actorBox.l-w-10;
      const rightPos=actorBox.r+10;
      const preferLeft=it.x<=actorSp.x;
      if(preferLeft&&leftPos>=12)sx=leftPos;
      else if(rightPos+w<=st.w-58)sx=rightPos;
      else if(leftPos>=12)sx=leftPos;
      else sy=clamp(actorBox.t-h-8,64,st.h-104);
    }
    for(let tries=0;tries<4;tries++){
      const hit=placed.find(p=>sx<p.x+p.w+6&&sx+w+6>p.x&&Math.abs(sy-p.y)<h+6);
      if(!hit)break;
      sy=clamp(hit.y-h-7,64,st.h-104);
    }
    placed.push({x:sx,y:sy,w,h,it});
  }
  for(const {x:sx,y:sy,w,h,it} of placed){
    ctx.fillStyle='rgba(10,18,24,.66)';
    ctx.strokeStyle=it.border;
    ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(sx,sy,w,h,10);ctx.fill();ctx.stroke();
    ctx.fillStyle=it.color;
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(it.text,sx+w/2,sy+h/2+.5);
  }
  ctx.restore();
}

export function drawScreenAtmosphere(ctx,st,t) {
  drawAir(ctx,st.w,st.h,st.palette.phaseId,st.weather,t,{reduced:st.reduced,light:st.light});
  const pal=st.palette;
  if(st.weather==='rain'||st.weather==='drizzle'){
    ctx.fillStyle=st.weather==='rain'?'rgba(14,24,34,.16)':'rgba(16,28,38,.08)';
    ctx.fillRect(0,0,st.w,st.h);
  }
  const vig=ctx.createRadialGradient(st.w*.5,st.h*.5,Math.min(st.w,st.h)*.40,st.w*.5,st.h*.5,Math.max(st.w,st.h)*.80);
  vig.addColorStop(0,'rgba(7,14,20,0)');
  vig.addColorStop(1,`rgba(7,14,20,${pal.phaseId==='night'?.28:.18})`);
  ctx.fillStyle=vig;
  ctx.fillRect(0,0,st.w,st.h);
}
