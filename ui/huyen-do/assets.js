// Tải bộ tranh gốc TL2 trong assets/tay-linh/ và nhuộm sắc giờ thực (5h bình minh · 12h ngày · 18h hoàng hôn · 22h đêm trăng).
// Đêm 22h giữ rõ hình khối kiến trúc, lối đi và độ tương phản dưới ánh trăng lạnh — tuyệt đối không phủ mảng xanh lam đặc.
import * as paint from '../tay-linh/paint.js';
import {loadActors} from '../world/actors.js';

const FILES={
  ascentLower:'/assets/tay-linh/ascent-lower.webp',
  ascentMid:'/assets/tay-linh/ascent-mid.webp',
  ascentUpper:'/assets/tay-linh/ascent-upper.webp',
  temple:'/assets/tay-linh/huyen-do-dan.webp',
  canal:'/assets/tay-linh/mui-kenh-tay.webp',
  fgBamboo:'/assets/tay-linh/fg-bamboo.webp',
  fgPine:'/assets/tay-linh/fg-pine.webp'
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

// Nhuộm một bức tranh ban ngày theo giờ địa phương:
// - 12h: giữ nguyên sắc tranh vẽ tay tươi rõ.
// - 5h bình minh / 18h hoàng hôn: hắt vàng ấm qua sương theo ART_DIRECTION.md.
// - 22h đêm trăng: ánh trăng lạnh có tương phản rõ nét, giữ nguyên hình khối đá/gỗ/mái ngói/lối đi, không phủ xanh bệt.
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
    g.globalCompositeOperation='source-atop';
    g.fillStyle=nightness>.35?`rgba(7,14,22,${.28+.24*nightness})`:`rgba(10,22,26,${.15+coolBoost*.07})`;
    g.fillRect(0,0,w,h);
  }

  // Ban đêm (22h): chuyển tông sang ánh trăng lạnh thanh bằng lam-xám bão hòa thấp, tăng nổi khối thay vì phủ xanh đặc.
  if(nightness>.02){
    const isDusk=phase==='dusk';
    if(isDusk){
      g.globalCompositeOperation='multiply';
      g.globalAlpha=nightness*.38;
      g.fillStyle='#b88664';
      g.fillRect(0,0,w,h);
    }else{
      // 1) Hạ sáng vừa phải bằng lam-xám trung tính (#64809e) — giữ rõ cả chi tiết đá, gỗ, bậc thang và mái ngói!
      g.globalCompositeOperation='multiply';
      g.globalAlpha=nightness*.62;
      g.fillStyle='#64809e';
      g.fillRect(0,0,w,h);

      // 2) Tăng tương phản hình khối (overlay nhẹ: phần bắt ánh trăng sáng bạc lên, hốc sâu tối trầm xuống).
      if(!isForeground){
        g.globalCompositeOperation='overlay';
        g.globalAlpha=nightness*.34;
        const relief=g.createLinearGradient(0,0,0,h);
        relief.addColorStop(0,'#d8ebfc');
        relief.addColorStop(.52,'#7c98b5');
        relief.addColorStop(1,'#18283b');
        g.fillStyle=relief;
        g.fillRect(0,0,w,h);

        // 3) Vệt ánh trăng rọi chéo rất dịu ở trung cảnh (bậc đá, mặt sân, biển mây) để lối đi luôn đọc rõ.
        g.globalCompositeOperation='soft-light';
        g.globalAlpha=nightness*.36;
        const moon=g.createRadialGradient(w*.48,h*.28,16,w*.50,h*.42,Math.max(w,h)*.68);
        moon.addColorStop(0,'#e8f5ff');
        moon.addColorStop(.55,'#9bc2e0');
        moon.addColorStop(1,'rgba(18,32,48,0)');
        g.fillStyle=moon;
        g.fillRect(0,0,w,h);
      }
    }
    g.globalAlpha=1;
  }

  // Bình minh (5h) và hoàng hôn (18h): ánh vàng ấm qua sương, không nâu bùn.
  if(duskAmt>.02&&!isForeground){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=duskAmt*.54;
    const warm=g.createLinearGradient(0,0,w,h*.85);
    warm.addColorStop(0,'#ffd088');
    warm.addColorStop(.52,'#e8a05d');
    warm.addColorStop(1,'#5e4c64');
    g.fillStyle=warm;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1;
  }else if(dawnAmt>.02&&!isForeground){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=dawnAmt*.44;
    const dawnWash=g.createLinearGradient(0,0,w*.8,h);
    dawnWash.addColorStop(0,'#ffe2ad');
    dawnWash.addColorStop(.52,'#a6c8c0');
    dawnWash.addColorStop(1,'#3e606e');
    g.fillStyle=dawnWash;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1;
  }

  // Rửa sắc nhẹ ban ngày/bình minh/hoàng hôn; TẮT hẳn lớp phủ phẳng lúc đêm để không bao giờ gây mảng xanh đục.
  if(phase!=='night'){
    g.globalCompositeOperation='source-atop';
    const baseTint=pal.tintAlpha*(phase==='day'?.18:.28);
    g.fillStyle=rgba(pal.tint,baseTint);
    g.fillRect(0,0,w,h);
    if(coolBoost>0&&!isForeground){
      g.fillStyle=`rgba(116,158,176,${coolBoost*.10})`;
      g.fillRect(0,0,w,h);
    }
  }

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
