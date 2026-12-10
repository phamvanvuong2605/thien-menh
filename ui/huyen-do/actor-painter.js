// Vẽ nhân vật bộ assets/cinematic (idle, walk-a, walk-b, back, meditate) hòa sắc sâu vào từng bức tranh:
// - Thang phối cảnh ~20% khi gần, >= 11% khi xa.
// - Ban đêm 22h phủ ĐÚNG công thức multiply tối lạnh như tranh nền (giữ màu áo, giữ tương phản, KHÔNG bạc trắng như bóng ma!)
//   và chỉ hắt ánh vàng ấm nhẹ khi đứng gần đèn đá / đèn hành lang thật.
// - Dùng cặp scratch + maskCanvas vẽ sprite 1 lần để destination-in sắc nét từng pixel, không bao giờ mất hình khi thở/ngồi.
import {perspectiveHeightPct,ZONES} from '../../game/huyen-do/zones.js';
import {SCENE_LAMPS} from './scene-effects.js';

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

let scratch=null,mask=null;
function getBuffers(w,h) {
  if(!scratch){
    scratch=document.createElement('canvas');
    scratch.width=420;scratch.height=640;
    mask=document.createElement('canvas');
    mask.width=420;mask.height=640;
  }
  const cw=Math.min(420,Math.max(40,Math.ceil(w*2)));
  const ch=Math.min(640,Math.max(48,Math.ceil(h*2)));
  const g=scratch.getContext('2d');
  const mg=mask.getContext('2d');
  g.globalCompositeOperation='source-over';
  g.globalAlpha=1;
  g.clearRect(0,0,cw,ch);
  mg.globalCompositeOperation='source-over';
  mg.globalAlpha=1;
  mg.clearRect(0,0,cw,ch);
  return {sc:scratch,g,mc:mask,mg,cw,ch};
}

function drawSpriteTo(targetCtx,im,cw,ch,pose,stride,reduced) {
  targetCtx.save();
  if(pose.mirror){targetCtx.translate(cw,0);targetCtx.scale(-1,1);}
  if(!pose.walking&&!reduced){
    const breathAmp=pose.meditating?.7:1.05;
    const freq=pose.meditating?.85:1.3;
    for(let i=0;i<10;i++){
      const low=i/10;
      const offset=Math.sin((stride||0)*freq+low*.55)*(1-low)**1.5*breathAmp;
      targetCtx.drawImage(im,0,im.naturalHeight*low,im.naturalWidth,im.naturalHeight/10,offset,ch*low,cw,ch/10+.6);
    }
  }else{
    targetCtx.drawImage(im,0,0,im.naturalWidth,im.naturalHeight,0,0,cw,ch);
  }
  targetCtx.restore();
}

function pickPose(images,player) {
  if(player.pose==='meditate'){
    const mirror=(player.dir?.x??1)<0;
    return {img:images.heroMeditate,mirror,bob:0,sway:0,walking:false,meditating:true};
  }
  const dir=player.dir||{x:0,y:-1};
  const goingUp=dir.y<-0.34&&Math.abs(dir.y)>Math.abs(dir.x)*.62;
  const mirror=dir.x<-0.06;
  if(player.pose==='walk'){
    const phase=((player.stride||0)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
    const step=Math.floor(phase/(Math.PI/2));
    if(goingUp){
      const bob=Math.abs(Math.sin(phase))*2.2;
      const sway=Math.sin(phase)*.022;
      return {img:images.heroBack,mirror,bob,sway,walking:true,meditating:false};
    }
    const img=step===0?images.heroWalkA:step===2?images.heroWalkB:images.heroIdle;
    const bob=step%2===0?1.6:0;
    return {img,mirror,bob,sway:0,walking:true,meditating:false};
  }
  const img=goingUp?images.heroBack:images.heroIdle;
  return {img,mirror,bob:0,sway:0,walking:false,meditating:false};
}

// Tính cường độ & hướng ánh đèn ấm gần nhất chiếu vào nhân vật lúc hoàng hôn / đêm.
function nearestLampWarmth(zoneId,player,lampStrength) {
  if(lampStrength<.28)return {warm:0,dx:0};
  const lamps=SCENE_LAMPS[zoneId]||[];
  let best=0,dx=0;
  for(const lp of lamps){
    const dist=Math.hypot(player.x-lp.x,player.y-lp.y);
    const reach=lp.r*2.8;
    if(dist<reach){
      const w=(1-dist/reach)*lp.a*lampStrength;
      if(w>best){best=w;dx=lp.x-player.x;}
    }
  }
  return {warm:clamp(best,0,.58),dx};
}

export function drawScenicTraveler(ctx,st,images,zoneId,player) {
  const z=ZONES[zoneId];
  const pct=perspectiveHeightPct(zoneId,player.y);
  const pose=pickPose(images,player);
  const im=pose.img;
  if(!im||!im.naturalWidth)return;

  // Khi ngồi tĩnh tọa, chiều cao cơ thể bằng 0.68 lần chiều cao đứng tại cùng tọa độ.
  const standH=pct*z.height;
  const worldH=pose.meditating?standH*.68:standH;
  const worldW=worldH*(im.naturalWidth/im.naturalHeight);
  const pal=st.palette;
  const phase=pal.phaseId;
  const nightness=clamp((pal.lampStrength-.22)/.78,0,1);

  const stops=z.perspectiveStops;
  const maxPct=stops[stops.length-1][1],minPct=stops[0][1];
  const farFactor=clamp((maxPct-pct)/Math.max(.001,maxPct-minPct),0,1);

  // 1. Bóng mềm dưới chân/tấm ngồi theo hướng sáng lightDir của từng cảnh
  const ld=z.lightDir||{x:.8,y:.3};
  const shadowLen=phase==='dusk'?1.35:phase==='dawn'?1.2:phase==='night'?.82:1.0;
  const shadowA=(phase==='night'?.44:st.weather==='rain'?.26:.46)*(1-.18*farFactor);
  const baseRad=pose.meditating?worldW*.44:worldH*.22;

  ctx.save();
  ctx.translate(player.x,player.y);

  // Bóng tán đổ chếch theo hướng sáng tranh
  ctx.save();
  ctx.translate(ld.x*standH*.13*shadowLen,ld.y*standH*.045*shadowLen);
  const rg=ctx.createRadialGradient(0,0,baseRad*.12,0,0,baseRad*1.15);
  rg.addColorStop(0,`rgba(8,14,20,${shadowA*.80})`);
  rg.addColorStop(.65,`rgba(8,14,20,${shadowA*.30})`);
  rg.addColorStop(1,'rgba(8,14,20,0)');
  ctx.fillStyle=rg;
  ctx.scale(1,.28);
  ctx.beginPath();ctx.arc(0,0,baseRad*1.15,0,Math.PI*2);ctx.fill();
  ctx.restore();

  // Bóng tiếp xúc sát gót ủng / vạt áo ngồi
  ctx.fillStyle=`rgba(6,12,18,${Math.min(.78,shadowA*1.18)})`;
  ctx.beginPath();
  ctx.ellipse(0,0,pose.meditating?worldW*.38:worldH*.125,pose.meditating?worldH*.075:worldH*.032,0,0,Math.PI*2);
  ctx.fill();

  // 2. Vẽ sprite gốc lên maskCanvas (1 lần sạch), sao sang scratch và phủ màu ĐỒNG NHẤT với tranh nền
  const {sc,g,mc,mg,cw,ch}=getBuffers(worldW,worldH);
  drawSpriteTo(mg,im,cw,ch,pose,player.stride,st.reduced);
  g.drawImage(mc,0,0,cw,ch,0,0,cw,ch);

  if(nightness>.02&&phase==='night'){
    // Công thức multiply tối lạnh đồng nhất với assets.js -> giữ màu áo & tương phản, KHÔNG bạc trắng bóng ma!
    g.globalCompositeOperation='multiply';
    g.globalAlpha=nightness*.76;
    g.fillStyle='#567494';
    g.fillRect(0,0,cw,ch);

    // Làm trầm nhẹ phần chân/vạt dưới hòa vào bóng mặt đá ban đêm
    const lowShade=g.createLinearGradient(0,0,0,ch);
    lowShade.addColorStop(0,'rgba(195,220,245,0)');
    lowShade.addColorStop(.58,'rgba(36,56,82,0.28)');
    lowShade.addColorStop(1,'rgba(18,32,50,0.52)');
    g.globalAlpha=nightness;
    g.fillStyle=lowShade;
    g.fillRect(0,0,cw,ch);

    // Chút ánh trăng lạnh dịu ở đỉnh vai/tóc bằng soft-light
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=nightness*.26;
    const moonTop=g.createLinearGradient(0,0,0,ch*.65);
    moonTop.addColorStop(0,'#d8eeff');
    moonTop.addColorStop(1,'rgba(24,40,60,0)');
    g.fillStyle=moonTop;
    g.fillRect(0,0,cw,ch);
    g.globalAlpha=1;
  }else if(phase==='dusk'){
    g.globalCompositeOperation='multiply';
    g.globalAlpha=.26;
    g.fillStyle='#c48e66';
    g.fillRect(0,0,cw,ch);
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=.42;
    const warm=g.createLinearGradient(0,0,cw,ch);
    warm.addColorStop(0,'#ffce82');
    warm.addColorStop(1,'#52405a');
    g.fillStyle=warm;
    g.fillRect(0,0,cw,ch);
    g.globalAlpha=1;
  }else if(phase==='dawn'){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=.34;
    const dawn=g.createLinearGradient(0,0,cw,ch);
    dawn.addColorStop(0,'#ffe0a6');
    dawn.addColorStop(1,'#426470');
    g.fillStyle=dawn;
    g.fillRect(0,0,cw,ch);
    g.globalAlpha=1;
  }

  // Ánh ấm nhẹ từ đèn đá / đèn hành lang gần nhất (chỉ khi thật sự đứng gần đèn!)
  const {warm,dx}=nearestLampWarmth(zoneId,player,pal.lampStrength);
  if(warm>.02){
    g.globalCompositeOperation='source-atop';
    const x0=dx>=0?cw:0,x1=dx>=0?0:cw;
    const lg=g.createLinearGradient(x0,ch*.15,x1,ch*.85);
    lg.addColorStop(0,`rgba(255,178,86,${warm*.58})`);
    lg.addColorStop(.65,`rgba(255,152,66,${warm*.18})`);
    lg.addColorStop(1,'rgba(255,140,56,0)');
    g.fillStyle=lg;
    g.fillRect(0,0,cw,ch);
  }

  // Phối cảnh khí quyển ban ngày/bình minh/hoàng hôn (TẮT lúc đêm để không làm bạc trắng nhân vật!)
  if(phase!=='night'){
    const hazeAlpha=(.03+.11*farFactor)*(st.weather==='rain'?1.18:1);
    g.globalCompositeOperation='source-atop';
    g.fillStyle=phase==='dusk'?`rgba(204,158,120,${hazeAlpha})`:`rgba(162,192,190,${hazeAlpha})`;
    g.fillRect(0,0,cw,ch);
  }

  // Bảo toàn kênh alpha gốc bằng ĐÚNG MỘT lệnh destination-in từ maskCanvas!
  g.globalCompositeOperation='destination-in';
  g.globalAlpha=1;
  g.drawImage(mc,0,0,cw,ch,0,0,cw,ch);
  g.globalCompositeOperation='source-over';

  if(pose.sway)ctx.rotate(pose.sway);
  ctx.drawImage(sc,0,0,cw,ch,-worldW/2,-worldH-pose.bob,worldW,worldH);
  ctx.restore();

  st.lastActorScreenH=Math.round(standH*st.view.scale);
}
