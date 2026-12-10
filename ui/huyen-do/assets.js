// Tải 5 tranh cảnh TL2 + bộ nhân vật vẽ tay assets/cinematic/{teal,ink,amber} và nhuộm sắc giờ thực.
// Đêm 22h giữ trọn công thức ánh trăng lạnh rõ hình khối vừa kiểm chứng, không phủ xanh lam đặc.
import {SAVE_KEY} from '../../game/tay-linh/save-reader.js';
import * as paint from '../tay-linh/paint.js';

const SCENE_FILES={
  ascentLower:'/assets/tay-linh/ascent-lower.webp',
  ascentMid:'/assets/tay-linh/ascent-mid.webp',
  ascentUpper:'/assets/tay-linh/ascent-upper.webp',
  temple:'/assets/tay-linh/huyen-do-dan.webp',
  canal:'/assets/tay-linh/mui-kenh-tay.webp'
};

const AVATAR_TO_HERO={'Thanh Vân':'teal','Mặc Vũ':'ink','Kim Diệp':'amber'};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rgba=(hex,a)=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return `rgba(${r},${g},${b},${a})`;
};

// Chỉ ĐỌC ngoại hình (avatar) từ bản lưu chính để giữ đúng diện mạo nhân vật người chơi. Tuyệt đối không ghi.
export function readPlayerHero(override=null) {
  if(override)return override;
  try{
    if(typeof globalThis.localStorage==='undefined')return 'teal';
    const raw=globalThis.localStorage.getItem(SAVE_KEY);
    if(!raw)return 'teal';
    const parsed=JSON.parse(raw);
    const av=parsed?.profile?.avatar;
    return AVATAR_TO_HERO[av]||'teal';
  }catch{
    return 'teal';
  }
}

function loadImg(src) {
  return new Promise((res,rej)=>{
    const img=new Image();img.decoding='async';
    img.onload=()=>res(img);
    img.onerror=()=>rej(Error('Không tải được '+src));
    img.src=src;
  });
}

export async function loadJourneyImages(heroName='teal') {
  const hero=AVATAR_TO_HERO[heroName]||(['teal','ink','amber'].includes(heroName)?heroName:'teal');
  const heroFiles={
    heroIdle:`/assets/cinematic/${hero}-idle.webp`,
    heroWalkA:`/assets/cinematic/${hero}-walk-a.webp`,
    heroWalkB:`/assets/cinematic/${hero}-walk-b.webp`,
    heroBack:`/assets/cinematic/${hero}-back.webp`,
    heroMeditate:`/assets/cinematic/${hero}-meditate.webp`
  };
  const entries=[...Object.entries(SCENE_FILES),...Object.entries(heroFiles)];
  const pairs=await Promise.all(entries.map(async([k,s])=>[k,await loadImg(s)]));
  return {...Object.fromEntries(pairs),hero};
}

// Nhuộm một bức tranh ban ngày theo giờ thực (5h bình minh · 12h ngày · 18h hoàng hôn · 22h đêm trăng rõ hình khối).
export function bakeSceneArt(img,pal,q,{width,height,coolBoost=0,softSides=false}={}) {
  const w=Math.max(1,Math.round(width*q));
  const h=Math.max(1,Math.round((height??width*img.naturalHeight/img.naturalWidth)*q));
  const c=paint.makeCanvas(w,h),g=c.getContext('2d');
  g.drawImage(img,0,0,w,h);

  const phase=pal.phaseId;
  const nightness=clamp((pal.lampStrength-.22)/.78,0,1);
  const duskAmt=phase==='dusk'?clamp(1-Math.abs(pal.hour-18)/2.4,0,1):0;
  const dawnAmt=phase==='dawn'?clamp(1-Math.abs(pal.hour-5.5)/2.2,0,1):0;

  // Đêm 22h: ánh trăng lạnh thanh bằng lam-xám bão hòa thấp (#64809e) + nổi khối overlay/soft-light, KHÔNG phủ xanh đặc.
  if(nightness>.02){
    if(phase==='dusk'){
      g.globalCompositeOperation='multiply';
      g.globalAlpha=nightness*.36;
      g.fillStyle='#b88664';
      g.fillRect(0,0,w,h);
    }else{
      g.globalCompositeOperation='multiply';
      g.globalAlpha=nightness*.62;
      g.fillStyle='#64809e';
      g.fillRect(0,0,w,h);

      g.globalCompositeOperation='overlay';
      g.globalAlpha=nightness*.34;
      const relief=g.createLinearGradient(0,0,0,h);
      relief.addColorStop(0,'#d8ebfc');
      relief.addColorStop(.52,'#7c98b5');
      relief.addColorStop(1,'#18283b');
      g.fillStyle=relief;
      g.fillRect(0,0,w,h);

      g.globalCompositeOperation='soft-light';
      g.globalAlpha=nightness*.36;
      const moon=g.createRadialGradient(w*.48,h*.28,16,w*.50,h*.42,Math.max(w,h)*.68);
      moon.addColorStop(0,'#e8f5ff');
      moon.addColorStop(.55,'#9bc2e0');
      moon.addColorStop(1,'rgba(18,32,48,0)');
      g.fillStyle=moon;
      g.fillRect(0,0,w,h);
    }
    g.globalAlpha=1;
  }

  // Bình minh 5h & hoàng hôn 18h: ánh vàng ấm qua sương theo ART_DIRECTION.md.
  if(duskAmt>.02){
    g.globalCompositeOperation='soft-light';
    g.globalAlpha=duskAmt*.54;
    const warm=g.createLinearGradient(0,0,w,h*.85);
    warm.addColorStop(0,'#ffd088');
    warm.addColorStop(.52,'#e8a05d');
    warm.addColorStop(1,'#5e4c64');
    g.fillStyle=warm;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1;
  }else if(dawnAmt>.02){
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

  // Rửa sắc nhẹ ngày/bình minh/hoàng hôn; tắt khi đêm để không tạo lớp màng xanh đục.
  if(phase!=='night'){
    g.globalCompositeOperation='source-atop';
    const baseTint=pal.tintAlpha*(phase==='day'?.16:.26);
    g.fillStyle=rgba(pal.tint,baseTint);
    g.fillRect(0,0,w,h);
    if(coolBoost>0){
      g.fillStyle=`rgba(116,158,176,${coolBoost*.09})`;
      g.fillRect(0,0,w,h);
    }
  }

  // Với tranh dọc tạm (contain-height), làm tan nhẹ 3.5% hai mép trái/phải vào nền sương đồng điệu để không thấy viền cứng.
  if(softSides){
    g.globalCompositeOperation='destination-in';
    const hMask=g.createLinearGradient(0,0,w,0);
    hMask.addColorStop(0,'rgba(0,0,0,0)');
    hMask.addColorStop(.038,'rgba(0,0,0,1)');
    hMask.addColorStop(.962,'rgba(0,0,0,1)');
    hMask.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=hMask;
    g.fillRect(0,0,w,h);
  }

  g.globalCompositeOperation='source-over';
  return c;
}
