// Khí quyển, sương động, ánh sáng, nhân vật đúng tỷ lệ 7–10% màn hình, dấu tích, cổng và lớp tiền cảnh parallax.
import {actorDepthScale,ZONES} from '../../game/huyen-do/zones.js';
import {RELIC_RADIUS,relicsInZone} from '../../game/huyen-do/relics.js';
import {drawActor} from '../world/actors.js';
import {drawAir} from '../world/air.js';
import {shadow} from '../world/lighting.js';

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rgba=(hex,a)=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return `rgba(${r},${g},${b},${a})`;
};

// Nền trời đồng màu phía sau (và trăng/sao nhẹ ở mép trên khi đêm).
export function drawSkyBackdrop(ctx,st,stars,t) {
  const pal=st.palette;
  const g=ctx.createLinearGradient(0,0,0,st.h);
  g.addColorStop(0,pal.sky[0]);
  g.addColorStop(.52,pal.sky[2]);
  g.addColorStop(1,pal.sky[3]);
  ctx.fillStyle=g;
  ctx.fillRect(0,0,st.w,st.h);

  if(pal.starAlpha>.05){
    ctx.save();
    for(const s of stars){
      const tw=st.reduced?.75:.55+.45*Math.sin(t*1.2+s.p);
      ctx.globalAlpha=pal.starAlpha*tw*.62;
      ctx.fillStyle='#eef4ff';
      ctx.beginPath();ctx.arc(s.x*st.w,s.y*st.h*.42,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
}

// Trăng bạc và ánh sáng hướng trên màn hình (tăng chiều sâu khí quyển mà không che tranh).
export function drawAtmosphericLight(ctx,st,elev,t) {
  const pal=st.palette;
  const phase=pal.phaseId;
  ctx.save();
  // Tia nắng chéo nhẹ từ trên-trái vào bình minh / trưa / hoàng hôn
  if(phase!=='night'){
    const rayAlpha=phase==='dusk'?.16:phase==='dawn'?.14:.09;
    const g=ctx.createLinearGradient(0,0,st.w*.68,st.h*.72);
    g.addColorStop(0,rgba(pal.glow,rayAlpha));
    g.addColorStop(.48,rgba(pal.glow,rayAlpha*.35));
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.globalCompositeOperation='screen';
    ctx.fillStyle=g;
    ctx.fillRect(0,0,st.w,st.h);
    ctx.globalCompositeOperation='source-over';
  }
  // Mưa làm sẫm nhẹ tầng không khí trên
  if(st.weather==='rain'||st.weather==='drizzle'){
    ctx.fillStyle=st.weather==='rain'?'rgba(14,24,34,.18)':'rgba(16,28,38,.09)';
    ctx.fillRect(0,0,st.w,st.h);
  }
  // Viền tối cực nhẹ quanh mép khung hình giúp mắt tập trung vào trung tâm và giữ HUD luôn dễ đọc
  const vig=ctx.createRadialGradient(st.w*.5,st.h*.5,Math.min(st.w,st.h)*.36,st.w*.5,st.h*.5,Math.max(st.w,st.h)*.78);
  vig.addColorStop(0,'rgba(7,14,20,0)');
  vig.addColorStop(1,`rgba(7,14,20,${.26+.08*elev+(phase==='night'?.12:0)})`);
  ctx.fillStyle=vig;
  ctx.fillRect(0,0,st.w,st.h);
  ctx.restore();
}

// Vẽ đốm sáng ấm từ bản lưu đời thực (chỉ đọc) hoặc đèn đá ven lối.
export function drawWarmLamp(ctx,glow,x,y,radius,alpha) {
  if(alpha<=.01)return;
  ctx.save();
  ctx.globalCompositeOperation='screen';
  ctx.globalAlpha=alpha;
  ctx.drawImage(glow('#ffd794'),x-radius,y-radius,radius*2,radius*2);
  ctx.globalAlpha=Math.min(1,alpha*1.15);
  ctx.drawImage(glow('#fff2cf'),x-radius*.36,y-radius*.36,radius*.72,radius*.72);
  ctx.restore();
}

// Vẽ vòng sáng dịu trên đất báo vị trí dấu tích (vẽ dưới chân nhân vật).
export function drawRelicMarkers(ctx,zoneId,player,seenSet,glow,t,reduced) {
  for(const r of relicsInZone(zoneId)){
    const dist=Math.hypot(player.x-r.x,player.y-r.y);
    const seen=seenSet.has(r.id);
    const near=dist<=RELIC_RADIUS;
    const pulse=reduced?.82:.70+.30*Math.sin(t*2.4+r.x*.02);
    const alpha=near?.90:seen?.26:.56;
    const rad=near?34:seen?18:24;

    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=alpha*pulse*.78;
    ctx.drawImage(glow(seen?'#a5d4bc':'#f0cf8c'),r.x-rad,r.y-rad,rad*2,rad*2);
    ctx.globalCompositeOperation='source-over';
    ctx.fillStyle=seen?'rgba(176,222,202,.88)':'rgba(252,232,182,.96)';
    ctx.beginPath();ctx.arc(r.x,r.y,near?4.8:3.3,0,Math.PI*2);ctx.fill();
    if(near){
      ctx.strokeStyle='rgba(244,218,162,.68)';ctx.lineWidth=1.4;
      ctx.beginPath();ctx.arc(r.x,r.y,11+pulse*5,0,Math.PI*2);ctx.stroke();
    }
    ctx.restore();
  }
}

// Vẽ dấu hiệu dịu tại cổng chuyển chặng.
export function drawPortals(ctx,zoneId,player,glow,t,reduced) {
  const z=ZONES[zoneId];
  for(const p of z.portals){
    const dist=Math.hypot(player.x-p.x,player.y-p.y);
    const near=dist<=p.r+72;
    const pulse=reduced?.8:.65+.35*Math.sin(t*2.1+p.x*.01);
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=(near?.58:.32)*pulse;
    ctx.drawImage(glow('#a5d4bc'),p.x-44,p.y-28,88,56);
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=near?'rgba(235,212,162,.72)':'rgba(165,212,188,.42)';
    ctx.lineWidth=1.5;
    ctx.beginPath();ctx.ellipse(p.x,p.y,26,11,0,0,Math.PI*2);ctx.stroke();
    ctx.restore();
  }
}

// Vẽ nhãn tên dấu tích và cổng (vẽ SAU nhân vật & tiền cảnh để không bao giờ bị che mất chữ).
export function drawWorldLabels(ctx,zoneId,player,seenSet) {
  for(const r of relicsInZone(zoneId)){
    const dist=Math.hypot(player.x-r.x,player.y-r.y);
    if(dist>RELIC_RADIUS+45)continue;
    const seen=seenSet.has(r.id);
    const label=r.title;
    ctx.save();
    ctx.font='600 13px "Noto Serif", Georgia, serif';
    const tw=ctx.measureText(label).width+18;
    const bx=r.x-tw/2,by=r.y-46;
    ctx.fillStyle='rgba(9,17,24,.82)';
    ctx.strokeStyle=seen?'rgba(165,212,188,.48)':'rgba(227,195,135,.62)';
    ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(bx,by,tw,24,12);ctx.fill();ctx.stroke();
    ctx.fillStyle=seen?'#cce6d9':'#f5ebd6';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(label,r.x,by+12.5);
    ctx.restore();
  }

  for(const p of ZONES[zoneId].portals){
    const dist=Math.hypot(player.x-p.x,player.y-p.y);
    if(dist>p.r+95)continue;
    ctx.save();
    ctx.font='600 12.5px system-ui, sans-serif';
    const tw=ctx.measureText(p.label).width+20;
    const bx=p.x-tw/2,by=p.y-42;
    ctx.fillStyle='rgba(9,17,24,.84)';
    ctx.strokeStyle='rgba(227,195,135,.58)';
    ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(bx,by,tw,23,11);ctx.fill();ctx.stroke();
    ctx.fillStyle='#f3e3bd';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(p.label,p.x,by+12);
    ctx.restore();
  }
}

// Vẽ nhân vật đứng ĐÚNG trên mặt đường trong tranh (cao khoảng 7–10% chiều cao màn hình, chân chạm đất có bóng).
export function drawTraveler(ctx,st,zoneId,player,lookoutBlend,glow) {
  const depth=actorDepthScale(zoneId,player.y);
  // Khi không ở trạng thái lùi camera lắng đọng, tính tỷ lệ theo màn hình sao cho nhân vật luôn cao ~7–10% chiều cao khung nhìn.
  const normalZoom=st.baseZoomValue||st.cam.zoom||1;
  const targetH=clamp(st.h*.088,54,84)*(depth/.74);
  const worldScale=clamp(targetH/(97*normalZoom),.54,1.25);

  const pal=st.palette;
  const localLight=pal.phaseId==='night'?.34:pal.phaseId==='dusk'?.22:.06;
  ctx.save();
  ctx.translate(player.x,player.y);
  ctx.scale(worldScale,worldScale);
  // Bóng tiếp xúc bám sát mặt đá + ánh sáng dịu quanh chân ban đêm giúp luôn nhận ra lữ khách
  shadow(ctx,22,7,.52);
  if(pal.lampStrength>.32){
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=pal.lampStrength*.32;
    ctx.drawImage(glow('#ffd790'),-44,-72,88,88);
    ctx.restore();
  }
  drawActor(ctx,0,player.dir,player.stride,player.pose,{
    phase:pal.phaseId,
    weather:st.weather,
    localLight,
    outfit:'traveler'
  });
  ctx.restore();

  // Ghi nhận kích thước hiển thị thực để kiểm chứng tự động (7–10% chiều cao màn hình).
  st.lastActorScreenH=Math.round(97*worldScale*st.cam.zoom*(1-.0*lookoutBlend));
}

// Vẽ dấu vòng chạm khi người chơi nhấp/chạm vào mặt đường.
export function drawTapMarker(ctx,tapMarker,t) {
  if(!tapMarker)return;
  const age=t-tapMarker.at;
  if(age>=.85)return;
  const k=age/.85;
  ctx.save();
  ctx.strokeStyle=`rgba(235,212,162,${(1-k)*.82})`;
  ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(tapMarker.x,tapMarker.y,10+k*24,4+k*9,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
}

// Vẽ lớp tiền cảnh trong suốt trượt nhanh hơn nền (parallax > 1) trên không gian màn hình.
// Luôn kẹp mép trên/dưới để ảnh tiền cảnh KHÔNG BAO GIỜ lộ đường cắt ngang vào giữa khung nhìn!
export function drawParallaxForeground(ctx,fgCanvas,st,{alpha=1,parallaxX=.18,parallaxY=.14,anchorY=0,yShift=0,pinTop=false}={}) {
  if(!fgCanvas||alpha<=.01)return;
  const z=ZONES[st.zoneId||'duong-len'];
  const nx=(st.cam.x-z.width/2)/Math.max(1,z.width/2);
  const ny=(st.cam.y-anchorY)/Math.max(1,st.h);
  const move=st.light||st.reduced?0:1;
  const scale=Math.max(st.w/fgCanvas.width,st.h/fgCanvas.height)*1.16;
  const dw=fgCanvas.width*scale;
  const dh=fgCanvas.height*scale;
  const rawOx=(st.w-dw)/2 - nx*st.w*parallaxX*move;
  const rawOy=pinTop?yShift:(st.h-dh)/2 - clamp(ny,-1,1)*st.h*parallaxY*move + yShift;
  const ox=clamp(rawOx,st.w-dw,0);
  const oy=pinTop?clamp(rawOy,st.h-dh,0):clamp(rawOy,st.h-dh,0);

  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.drawImage(fgCanvas,ox,oy,dw,dh);
  ctx.restore();
}

// Mưa và bụi khí hậu theo ui/world/air.js (đồng bộ 100% với game chính).
export function drawWeatherAir(ctx,st,t) {
  drawAir(ctx,st.w,st.h,st.palette.phaseId,st.weather,t,{reduced:st.reduced,light:st.light});
}
