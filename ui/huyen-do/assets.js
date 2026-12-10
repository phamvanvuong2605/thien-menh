// Tải bộ 8 tranh gốc TL2 trong assets/tay-linh/ và nhuộm sắc giờ thực (bình minh, ngày, hoàng hôn, đêm trăng).
// Tất cả tranh gốc vẽ ban ngày theo cùng một góc nhìn ngang/chéo nhẹ; phủ màu theo giờ giữ tương phản sâu, không bệt tối lúc 22h.
import * as paint from '../tay-linh/paint.js';
import {loadActors} from '../world/actors.js';

const FILES={
  ascentLower:'/assets/tay-linh/ascent-lower.webp',
  ascentMid:'/assets/tay-linh/ascent-mid.webp',
  ascentUpper:'/assets/tay-linh/ascent-upper.webp',
  temple:'/assets/tay-linh/huyen-do-dan.webp',
  canal:'/assets/tay-linh/mui-kenh-tay.webp',
  fgBamboo:'/assets/tay-linh/fg-bamboo.webp',
  fgPine:'/assets/tay-linh/fg-pine.webp',
  fgEaves:'/assets/tay-linh/fg-temple-eaves.webp'
};

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rgba=(hex,a)=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return `rgba(${r},${g},${b},${a})`;
};

function loadImg(src) {
  return new Promise((res,rej)=>{
    const img=new Image();img.decoding='async';
    img.onload=()=>res(img);
    img.onerror=()=>rej(Error('Không tải được '+src));
    img.src=src;
  });
}

export async function loadJourneyImages() {
  loadActors(0,'traveler');
  const pairs=await Promise.all(Object.entries(FILES).map(async([k,s])=>[k,await loadImg(s)]));
  return Object.fromEntries(pairs);
}

// Nhuộm một bức tranh ban ngày theo giờ địa phương (5h bình minh · 12h ngày · 18h hoàng hôn · 22h đêm trăng sâu sắc).
export function bakeBackdrop(img,pal,q,{width,height,fade=null,coolBoost=0,isForeground=false}={}) {
  const w=Math.max(1,Math.round(width*q));
  const h=Math.max(1,Math.round((height??width*img.naturalHeight/img.naturalWidth)*q));
  const c=paint.makeCanvas(w,h),g=c.getContext('2d');
  g.drawImage(img,0,0,w,h);

  const phase=pal.phaseId;
  const nightness=clamp((pal.lampStrength-.22)/.78,0,1);
  const duskAmt=phase==='dusk'?clamp(1-Math.abs(pal.hour-18)/2.4,0,1):0;
  const dawnAmt=phase==='dawn'?clamp(1-Math.abs(pal.hour-5.5)/2.2,0,1):0;

  if(isForeground){
    // Tiền cảnh tối hơn trung cảnh một nấc để tạo 3 tầng chiều sâu rõ rệt (tiền – trung – viễn).
    g.globalCompositeOperation='source-atop';
    g.fillStyle=nightness>.35?`rgba(5,12,22,${.34+.28*nightness})`:`rgba(10,22,26,${.16+coolBoost*.08})`;
    g.fillRect(0,0,w,h);
  }

  // Ban đêm (đặc biệt 22h): dùng multiply hai lớp lam sâu có hướng ánh trăng để giữ đen sâu & điểm sáng lam bạc rõ nét (không xám đục, không bệt đen!).
  if(nightness>.02){
    const isDusk=phase==='dusk';
    g.globalCompositeOperation='multiply';
    g.globalAlpha=nightness*(isDusk?.48:.78);
    g.fillStyle=isDusk?'#a8795d':'#2f5b86';
    g.fillRect(0,0,w,h);

    if(!isDusk){
      // Dải sâu theo chiều đứng: phần chân núi/góc khuất trầm hơn, phần đỉnh/mây hứng ánh trăng bạc trong hơn.
      const depthGrad=g.createLinearGradient(0,0,0,h);
      depthGrad.addColorStop(0,'rgba(165,208,240,0.0)');
      depthGrad.addColorStop(.55,'rgba(36,68,104,0.22)');
      depthGrad.addColorStop(1,'rgba(16,34,58,0.46)');
      g.globalAlpha=nightness;
      g.fillStyle=depthGrad;
      g.fillRect(0,0,w,h);

      // Ánh trăng lam bạc hắt nhẹ ở vùng đỉnh và mây (không phủ bệt xuống vùng bóng tối).
      if(!isForeground){
        g.globalCompositeOperation='soft-light';
        g.globalAlpha=nightness*.32;
        const moonLight=g.createRadialGradient(w*.48,h*.12,12,w*.48,h*.30,Math.max(w,h)*.72);
        moonLight.addColorStop(0,'#d4eeff');
        moonLight.addColorStop(.45,'#75a9d4');
        moonLight.addColorStop(1,'rgba(12,24,40,0)');
        g.fillStyle=moonLight;
        g.fillRect(0,0,w,h);
      }
    }
    g.globalAlpha=1;
  }

  // Bình minh và hoàng hôn: rửa ánh vàng ấm qua sương theo ART_DIRECTION.md (không nâu bùn).
  if(duskAmt>.02&&!isForeground){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=duskAmt*.50;
    const warm=g.createLinearGradient(0,0,w,h*.85);
    warm.addColorStop(0,'#ffca80');
    warm.addColorStop(.52,'#e29b5b');
    warm.addColorStop(1,'#584862');
    g.fillStyle=warm;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1;
  }else if(dawnAmt>.02&&!isForeground){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=dawnAmt*.42;
    const dawnWash=g.createLinearGradient(0,0,w*.8,h);
    dawnWash.addColorStop(0,'#ffe0a8');
    dawnWash.addColorStop(.52,'#a4c4bd');
    dawnWash.addColorStop(1,'#3a5a68');
    g.fillStyle=dawnWash;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1;
  }

  // Rửa sắc giờ thực tinh tế và tăng sắc lạnh theo độ cao ("cao dần, tĩnh dần, cổ xưa dần").
  g.globalCompositeOperation='source-atop';
  const baseTint=pal.tintAlpha*(phase==='day'?.22:phase==='night'?.10:.34);
  g.fillStyle=rgba(pal.tint,baseTint);
  g.fillRect(0,0,w,h);
  if(coolBoost>0&&!isForeground){
    g.fillStyle=`rgba(116,158,176,${coolBoost*(phase==='day'?.12:.06)})`;
    g.fillRect(0,0,w,h);
  }

  // Mặt nạ tan dọc êm khi ghép 3 tấm Chặng I liền mạch.
  if(fade){
    g.globalCompositeOperation='destination-in';
    const v=g.createLinearGradient(0,0,0,h);
    for(const [t,a] of fade)v.addColorStop(t,`rgba(0,0,0,${a})`);
    g.fillStyle=v;
    g.fillRect(0,0,w,h);
  }
  g.globalCompositeOperation='source-over';
  return c;
}
