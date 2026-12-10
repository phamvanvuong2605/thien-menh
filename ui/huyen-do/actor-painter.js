// Vẽ nhân vật phương án (b) assets/cinematic (teal/ink/amber) hòa sắc vào từng tranh vẽ tay:
// - Chiều cao theo đúng thang phối cảnh perspectiveHeightPct(zoneId, y) đo từ vật thể thật trong tranh.
// - Bóng mềm dưới chân đúng hướng sáng lightDir của từng cảnh.
// - Nhuộm màu giờ thực + phối cảnh khí quyển tăng dần khi nhân vật đi sâu vào xa trong tranh.
import {perspectiveHeightPct,ZONES} from '../../game/huyen-do/zones.js';

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

let scratch=null;
function getScratch(w,h) {
  if(!scratch){
    scratch=document.createElement('canvas');
    scratch.width=320;scratch.height=520;
  }
  const cw=Math.min(320,Math.max(32,Math.ceil(w*2)));
  const ch=Math.min(520,Math.max(48,Math.ceil(h*2)));
  const g=scratch.getContext('2d');
  g.clearRect(0,0,cw,ch);
  return {canvas:scratch,g,cw,ch};
}

function pickPose(images,player) {
  const dir=player.dir||{x:0,y:-1};
  const goingUp=dir.y<-0.34&&Math.abs(dir.y)>Math.abs(dir.x)*.62;
  const mirror=dir.x<-0.06;
  if(player.pose==='walk'){
    const phase=((player.stride||0)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
    const step=Math.floor(phase/(Math.PI/2)); // 0..3: walkA -> idle -> walkB -> idle
    if(goingUp){
      const bob=Math.abs(Math.sin(phase))*2.2;
      const sway=Math.sin(phase)*.024;
      return {img:images.heroBack,mirror,bob,sway,walking:true};
    }
    const img=step===0?images.heroWalkA:step===2?images.heroWalkB:images.heroIdle;
    const bob=step%2===0?1.4:0;
    return {img,mirror,bob,sway:0,walking:true};
  }
  const img=goingUp?images.heroBack:images.heroIdle;
  return {img,mirror,bob:0,sway:0,walking:false};
}

export function drawScenicTraveler(ctx,st,images,zoneId,player,glow) {
  const z=ZONES[zoneId];
  const pct=perspectiveHeightPct(zoneId,player.y);
  const worldH=pct*z.height; // chiều cao theo hệ tọa độ tranh (đúng tỷ lệ cổng/lan can/Thạch Vệ!)
  const pose=pickPose(images,player);
  const im=pose.img;
  if(!im||!im.naturalWidth)return;

  const worldW=worldH*(im.naturalWidth/im.naturalHeight);
  const pal=st.palette;
  const phase=pal.phaseId;
  const nightness=clamp((pal.lampStrength-.22)/.78,0,1);

  // Tỉ lệ khoảng cách (0 ở gần nhất .. 1 ở xa nhất) để phủ khí quyển đúng chiều sâu tranh!
  const stops=z.perspectiveStops;
  const maxPct=stops[stops.length-1][1],minPct=stops[0][1];
  const farFactor=clamp((maxPct-pct)/Math.max(.001,maxPct-minPct),0,1);

  // 1. Bóng mềm dưới chân theo hướng sáng lightDir của từng cảnh
  const ld=z.lightDir||{x:.8,y:.3};
  const shadowLen=phase==='dusk'?1.35:phase==='dawn'?1.2:phase==='night'?.85:1.0;
  const shadowA=(phase==='night'?.34:st.weather==='rain'?.24:.44)*(1-.25*farFactor);
  ctx.save();
  ctx.translate(player.x,player.y);
  // Bóng tán đổ chếch theo hướng sáng
  ctx.save();
  ctx.translate(ld.x*worldH*.14*shadowLen,ld.y*worldH*.05*shadowLen);
  const rg=ctx.createRadialGradient(0,0,worldH*.02,0,0,worldH*.24);
  rg.addColorStop(0,`rgba(10,18,24,${shadowA*.75})`);
  rg.addColorStop(.65,`rgba(10,18,24,${shadowA*.28})`);
  rg.addColorStop(1,'rgba(10,18,24,0)');
  ctx.fillStyle=rg;
  ctx.scale(1,.30);
  ctx.beginPath();ctx.arc(0,0,worldH*.24,0,Math.PI*2);ctx.fill();
  ctx.restore();

  // Bóng tiếp xúc sát hai gót ủng giữ chân bám chắc mặt đá
  ctx.fillStyle=`rgba(8,14,20,${shadowA*1.1})`;
  ctx.beginPath();
  ctx.ellipse(0,0,worldH*.13,worldH*.032,0,0,Math.PI*2);
  ctx.fill();

  // Quầng ấm cực nhẹ quanh chân lúc đêm trăng giúp nhận rõ dáng người mà không sáng lóa
  if(nightness>.35){
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=nightness*.18*(1-.3*farFactor);
    ctx.drawImage(glow('#ffd790'),-worldH*.42,-worldH*.82,worldH*.84,worldH*.92);
    ctx.restore();
  }

  // 2. Vẽ sprite lên canvas tạm và hòa sắc theo giờ + phối cảnh khí quyển (tan vào nét tranh vẽ tay!)
  const {canvas:sc,g,cw,ch}=getScratch(worldW,worldH);
  g.save();
  if(pose.mirror){g.translate(cw,0);g.scale(-1,1);}
  if(!pose.walking&&!st.reduced){
    // Giữ nguyên đôi ủng cắm đất, hơi thở cực nhẹ ở phần áo trên
    for(let i=0;i<10;i++){
      const low=i/10;
      const offset=Math.sin((player.stride||0)*1.3+low*.55)*(1-low)**1.5*1.1;
      g.drawImage(im,0,im.naturalHeight*low,im.naturalWidth,im.naturalHeight/10,offset,ch*low,cw,ch/10+.6);
    }
  }else{
    g.drawImage(im,0,0,im.naturalWidth,im.naturalHeight,0,0,cw,ch);
  }
  g.restore();

  // Nhuộm ánh sáng giờ thực lên nhân vật đồng bộ với bức tranh nền
  if(nightness>.02&&phase==='night'){
    g.globalCompositeOperation='source-atop';
    g.fillStyle=`rgba(42,74,108,${nightness*.46})`;
    g.fillRect(0,0,cw,ch);
    // Viền sáng trăng lạnh nhẹ ở nửa trên/đỉnh vai
    const rim=g.createLinearGradient(0,0,0,ch);
    rim.addColorStop(0,`rgba(204,232,255,${nightness*.22})`);
    rim.addColorStop(.5,'rgba(120,160,196,0)');
    rim.addColorStop(1,'rgba(10,20,34,0.18)');
    g.fillStyle=rim;
    g.fillRect(0,0,cw,ch);
  }else if(phase==='dusk'||phase==='dawn'){
    g.globalCompositeOperation='source-atop';
    const warm=g.createLinearGradient(0,0,cw,ch);
    warm.addColorStop(0,phase==='dusk'?'rgba(255,186,104,0.28)':'rgba(255,214,146,0.22)');
    warm.addColorStop(1,'rgba(24,38,52,0.14)');
    g.fillStyle=warm;
    g.fillRect(0,0,cw,ch);
  }

  // Phối cảnh khí quyển: càng đi sâu vào xa trong tranh càng hòa vào sắc sương lam-ngọc của cảnh!
  const hazeAlpha=(.04+.19*farFactor)*(st.weather==='rain'?1.18:1);
  g.globalCompositeOperation='source-atop';
  g.fillStyle=phase==='night'?`rgba(104,138,172,${hazeAlpha})`:
    phase==='dusk'?`rgba(208,164,126,${hazeAlpha})`:
    `rgba(164,194,192,${hazeAlpha})`;
  g.fillRect(0,0,cw,ch);
  g.globalCompositeOperation='source-over';

  if(pose.sway)ctx.rotate(pose.sway);
  ctx.drawImage(sc,0,0,cw,ch,-worldW/2,-worldH-pose.bob,worldW,worldH);
  ctx.restore();

  // Ghi nhận chiều cao pixel thực trên màn hình để kiểm chứng phối cảnh.
  st.lastActorScreenH=Math.round(worldH*st.view.scale);
}
