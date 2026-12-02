// MD1 · Bạch Cốt Khai Sinh — bài thử độc lập tại ?md=1. Chỉ dùng bộ nhớ.
import {K,project,SUMMON,clamp,hash,vec,smooth} from '../../game/ma-dao/bone-rig.js';
import {createSim,step,castSummon,dismissAll,summonPoint,aliveOf,ARENA,TUNING,DT} from '../../game/ma-dao/md1-sim.js';
import {createCotThu} from './cot-thu.js';
import {createNguCot,setCotThuArt} from './cot-thu-than-niem.js';
import {loadCotThuArt} from './cot-thu-art.js';
import {createTrao} from './cot-trao.js';
import {createBao} from './bao-cot.js';
import {baoReady,markResonance} from '../../game/ma-dao/bao-cot-sim.js';
import {getStatus} from '../../game/ma-dao/cot-thu-sim.js';
import {createTrao as createTraoMd2b} from './cot-trao-md2b.js';
import {createTrao as createTraoMd2b1} from './cot-trao-md2b1.js';
import {createF2Painter,paintF2Glow,paintBoneVortex,paintSummonPillar} from './f2.js';
import {paintSoldier,paintSoldierShadow,paintSoldierGlow,drawBoneBlade,palette,SHADOW} from './bone-paint.js';

const params=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const BG={w:1448,h:1086};
// Tạo hình Đạo Nhân: neo chân (ax, ay), tay hồn hỏa (off), chân trước/sau (feet) theo px ảnh.
const HEROES={
  p1:{name:'P1',label:'P1 · gỡ lửa vẽ sẵn',img:'/assets/ma-dao/dao-nhan/P1.webp',ax:322,ay:651,scale:0.237,off:[489,386],feet:[[252,604],[392,697]],sword:false,boost:false},
  'p1-lua':{name:'P1 lửa gốc',label:'P1 · giữ lửa vẽ sẵn',img:'/assets/ma-dao/dao-nhan/P1-lua-goc.webp',ax:322,ay:651,scale:0.237,off:[489,386],feet:[[252,604],[392,697]],sword:false,boost:false},
  cu:{name:'Cũ',label:'Tạo hình cũ (tách từ tranh)',img:'/assets/ma-dao/bach-cot-dao-nhan.webp',ax:137,ay:420,scale:0.36,hand:[51,212],off:[238,214],feet:[[86,399],[187,439]],sword:true,boost:true},
};
const HERO_ORDER=['p1','p1-lua','cu'];
// MD1b · tư thế thi pháp Khởi Cốt (cùng tỉ lệ ảnh với P1). Mặc định quay phải, như P1.
const CAST_POSES={
  P5:{img:'/assets/ma-dao/dao-nhan/P5.webp',ax:307,ay:660,off:[318,195],feet:[[215,640],[399,680]]},
  P6:{img:'/assets/ma-dao/dao-nhan/P6.webp',ax:360,ay:654,off:[581,105],feet:[[276,630],[444,677]]},
  P7:{img:'/assets/ma-dao/dao-nhan/P7.webp',ax:372,ay:654,off:[392,394],feet:[[214,640],[529,667]]},
};
HEROES.p1.faces=HEROES['p1-lua'].faces=1;HEROES.cu.faces=-1;
// Dòng thời gian tính từ lúc bấm Khởi Cốt: P1 → P5 tụ khí → P6 dẫn cốt → P7 phát (đúng lúc xương trồi, 1,15 s) → P1
const CAST_TL=[[0,0.16,'P1','P5'],[0.16,0.55,'P5','P5'],[0.55,0.74,'P5','P6'],[0.74,1.06,'P6','P6'],[1.06,1.15,'P6','P7'],[1.15,1.72,'P7','P7'],[1.72,2.15,'P7','P1']];
const CAST_END=2.15;
const WOLF={frame:[320,303],ax:160,ay:286,scale:0.47};

function load(src){return new Promise((ok,fail)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>fail(Error('Không tải được '+src));i.src=src;});}

function mountUI(){
  document.title='U Cốt Lâm · Bạch Cốt Khai Sinh — Thiên Mệnh';
  document.body.innerHTML='';
  const style=document.createElement('style');
  style.textContent=`
  @font-face{font-family:'Noto Serif MD';src:url(/assets/fonts/noto-serif-vietnamese.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+1EA0-1EF9,U+20AB;}
  @font-face{font-family:'Noto Serif MD';src:url(/assets/fonts/noto-serif-latin.woff2) format('woff2');}
  :root{--ink:#0c1412;--jade:#9fe6c6;--gold:#e3c387;--bone:#efe6cf;--fog:rgba(10,18,16,.72);color-scheme:dark}
  html,body{margin:0;height:100%;background:var(--ink);overflow:hidden;font-family:system-ui,'Segoe UI',sans-serif;color:var(--bone)}
  canvas{display:block;width:100vw;height:100vh;touch-action:none}
  .md-hud{position:fixed;inset:0;pointer-events:none}
  .md-title{position:absolute;left:16px;top:14px;padding:10px 14px 9px;background:linear-gradient(90deg,var(--fog),rgba(10,18,16,0));border-left:2px solid var(--gold)}
  .md-title b{display:block;font:600 19px/1.2 'Noto Serif MD',serif;letter-spacing:.02em}
  .md-title small{display:block;margin-top:3px;font-size:12px;color:#c4d3cb;opacity:.9}
  .md-vital{position:absolute;left:16px;bottom:18px;width:210px;padding:8px 10px;background:var(--fog);border:1px solid rgba(227,195,135,.35);border-radius:4px}
  .md-vital span{font:600 13px 'Noto Serif MD',serif}
  .md-bar{height:6px;margin-top:6px;background:rgba(255,255,255,.12);border-radius:3px;overflow:hidden}
  .md-bar i{display:block;height:100%;background:linear-gradient(90deg,#4fb88f,#a6ecc9);width:100%}
  .md-skills{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:10px;pointer-events:auto}
  .md-skill{position:relative;min-width:116px;padding:9px 12px 8px;border:1px solid rgba(227,195,135,.55);border-radius:4px;background:var(--fog);color:var(--bone);font:600 14px 'Noto Serif MD',serif;cursor:pointer;text-align:left;overflow:hidden}
  .md-skill:focus-visible{outline:2px solid var(--jade);outline-offset:2px}
  .md-skill small{display:block;font:400 11px system-ui,sans-serif;color:#b9c8c1;margin-top:2px}
  .md-skill kbd{position:absolute;right:7px;top:6px;font:600 11px system-ui;color:var(--gold)}
  .md-skill .cd{position:absolute;left:0;bottom:0;height:3px;background:var(--jade);width:0}
  .md-skill[aria-disabled=true]{opacity:.55}
  .md-dev{position:absolute;right:16px;bottom:16px;display:grid;grid-template-columns:repeat(2,auto);gap:5px;pointer-events:auto}
  .md-mini{min-width:0;padding:4px 22px 4px 8px;font-size:11.5px}.md-mini small{font-size:10px}.md-mini kbd{top:4px;right:6px;font-size:10px}
  .md-bao{border-color:rgba(235,250,240,.95);background:linear-gradient(180deg,rgba(34,52,44,.9),rgba(12,20,16,.82))}
  .md-bao.md-res{box-shadow:0 0 0 2px rgba(225,255,244,.75),0 0 18px rgba(120,245,195,.55)}
  .md-trao{border-color:rgba(200,235,210,.85);background:linear-gradient(180deg,rgba(24,40,34,.88),rgba(10,18,16,.8))}
  .md-f2{border-color:rgba(150,240,200,.7)}
  .md-thu{border-color:rgba(230,215,170,.85);background:linear-gradient(180deg,rgba(30,44,38,.85),rgba(10,18,16,.8))}
  .md-help{position:absolute;right:16px;top:14px;max-width:300px;padding:8px 12px;background:var(--fog);border-radius:4px;font-size:12px;line-height:1.55;color:#cbd8d1;pointer-events:auto}
  .md-help a{color:var(--gold)}
  .md-phase{position:absolute;left:50%;top:18%;white-space:nowrap;transform:translateX(-50%);font:600 28px 'Noto Serif MD',serif;letter-spacing:.3em;color:var(--bone);text-shadow:0 0 18px rgba(80,230,170,.65),0 2px 3px #000;opacity:0;transition:opacity .35s}
  .md-load{position:fixed;inset:0;display:grid;place-items:center;font:600 18px 'Noto Serif MD',serif;color:var(--bone);background:var(--ink)}
  @media (max-width:980px){.md-dev{bottom:auto;top:84px}}
  @media (max-width:720px){.md-help{display:none}.md-dev{top:auto;bottom:146px;right:8px;grid-template-columns:1fr}.md-title b{font-size:16px}.md-skills{flex-wrap:wrap;justify-content:center;width:calc(100vw - 32px);gap:6px}.md-skill{min-width:0;flex:1 1 30%;padding:7px 8px;font-size:13px}.md-vital{width:150px;bottom:132px}.md-dev .md-skill{flex:none;padding:3px 20px 3px 7px;font-size:11px}.md-dev small{display:none}}
  `;
  document.head.append(style);
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-label','Cảnh U Cốt Lâm: Bạch Cốt Đạo Nhân, cốt binh và Thanh Lang');
  const hud=document.createElement('div');hud.className='md-hud';
  hud.innerHTML=`
   <div class="md-title"><b>U Cốt Lâm · Bạch Cốt Khai Sinh</b><small>Bài thử Ma đạo MD1 · chỉ dùng bộ nhớ, không ghi vào tiến trình</small></div>
   <div class="md-help" role="note">Lướt: WASD, phím mũi tên hoặc chạm vào mặt đất.<br>R: Cốt Trảo phá thổ tại con trỏ (trỏ lên sói = tự đón đầu). Sói rình chậm né địa chấn: đón đường chạy, bắt lúc vồ, hoặc ghim ấn trước.<br>E/Space: Cốt Thứ — nhấn Châm · giữ Lao · giữ lâu Mệnh, trúng thì gieo Cốt Ấn.<br>F: Bạo Cốt — nhấn: nổ ấn (đúng lúc vòng co chạm ấn: Chân Bạo) · giữ: kéo sói theo con trỏ, buông thì nổ. Nổ khi trảo đang nắm: Trảo Bạo. Xương trở về tụ sẵn Cốt Thứ kế tiếp. F2 chém trúng ấn: nén thêm tầng (G: F2 nổ ấn như cũ)<br>1: Khởi Cốt F1 · 3: Bạch Cốt Tướng F2 · 2: Tán Cốt<br>T: chậm ×0,25 · P: tạm dừng · H: đổi tạo hình · C: thi pháp mới/cũ · M: Cốt Tướng MD1e/MD1d · V: Cốt Thứ MD2a.1/MD2a<br><a href="/">Về Thiên Mệnh</a></div>
   <div class="md-phase" aria-live="polite"></div>
   <div class="md-vital"><span>Bạch Cốt Đạo Nhân</span><div class="md-bar"><i data-hp></i></div></div>
   <div class="md-skills">
     <button class="md-skill md-trao" data-act="trao"><kbd>R</kbd>Cốt Trảo<small data-trao>Phá thổ</small><i class="cd"></i></button>
     <button class="md-skill md-bao" data-act="bao"><kbd>F</kbd>Bạo Cốt<small data-bao>Nhấn nổ · giữ kéo</small><i class="cd"></i></button>
     <button class="md-skill md-thu" data-act="thu"><kbd>E</kbd>Cốt Thứ<small data-thu>Nhấn · giữ để tụ</small><i class="cd"></i></button>
     <button class="md-skill" data-act="summon"><kbd>1</kbd>Khởi Cốt<small data-count>Cốt binh 0/3</small><i class="cd"></i></button>
     <button class="md-skill md-f2" data-act="summon2"><kbd>3</kbd>Cốt Tướng<small data-count2>F2 0/1</small><i class="cd"></i></button>
     <button class="md-skill" data-act="dismiss"><kbd>2</kbd>Tán Cốt<small>Thu hồi âm khí</small></button>
   </div>
   <div class="md-dev" aria-label="Đối chiếu">
     <button class="md-skill md-mini" data-act="art"><kbd>B</kbd>Mỹ thuật<small data-art>MD2a.2</small></button>
     <button class="md-skill md-mini" data-act="thumode"><kbd>V</kbd>Cốt Thứ<small data-thumode>MD2a.1</small></button>
     <button class="md-skill md-mini" data-act="baomode"><kbd>G</kbd>Nổ ấn<small data-baomode>Bạo Cốt</small></button>
     <button class="md-skill md-mini" data-act="traomode"><kbd>Y</kbd>Cốt Trảo<small data-traomode>MD2b.2</small></button>
     <button class="md-skill md-mini" data-act="f2mode"><kbd>M</kbd>Cốt Tướng<small data-f2mode>MD1e</small></button>
     <button class="md-skill md-mini" data-act="slow"><kbd>T</kbd>Chậm<small data-slow>×1</small></button>
     <button class="md-skill md-mini" data-act="hero"><kbd>H</kbd>Tạo hình<small data-hero>P1</small></button>
     <button class="md-skill md-mini" data-act="castmode"><kbd>C</kbd>Thi pháp<small data-cast>Mới</small></button>
   </div>`;
  const loading=document.createElement('div');loading.className='md-load';loading.textContent='Âm khí đang tụ…';
  document.body.append(canvas,hud,loading);
  return {canvas,hud,loading};
}

// ---------- Hạt hiệu ứng ----------
class Particles{
  constructor(){this.list=[];}
  add(p){if(this.list.length<900)this.list.push({age:0,...p});}
  step(dt){
    for(const p of this.list){p.age+=dt;
      if(p.kind==='dirt'||p.kind==='shard'||p.kind==='chip'){p.vz-=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=(p.vr||0)*dt;
        if(p.z<0){p.z=0;p.vz*=-0.3;p.vx*=0.6;p.vy*=0.6;p.vr*=0.5;}}
      else{p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;p.z+=(p.vz||0)*dt;if(p.drag){p.vx*=1-p.drag*dt;p.vy*=1-p.drag*dt;p.vz*=1-p.drag*dt;}}
    }
    this.list=this.list.filter(p=>p.age<p.life);
  }
}

export async function startMD1(){
  const {canvas,hud,loading}=mountUI();
  const ctx=canvas.getContext('2d');
  const [bg,wolfRun,wolfAtk,wolfLife,...heroImgs]=await Promise.all([
    load('/assets/ma-dao/u-cot-lam.webp'),
    load('/assets/grove/wolf-benchmark.webp'),load('/assets/grove/wolf-attacks.webp'),load('/assets/grove/wolf-life.webp'),...HERO_ORDER.map(k=>load(HEROES[k].img)),...Object.values(CAST_POSES).map(P=>load(P.img))]);
  loading.remove();
  // viền sáng ngọc cho Đạo Nhân (silhouette tô màu một lần)
  // thu nhỏ trước theo từng nửa để tránh răng cưa khi vẽ theo dải
  const PRE=0.8;
  const prescale=hero=>{let src=hero,w=hero.width,h=hero.height;while(w*0.5>hero.width*PRE){const c=document.createElement('canvas');c.width=Math.round(w*0.5);c.height=Math.round(h*0.5);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);src=c;w=c.width;h=c.height;}
    const c=document.createElement('canvas');c.width=Math.round(hero.width*PRE);c.height=Math.round(hero.height*PRE);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);return c;};
  const silhouette=img=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#7cf0c4';x.fillRect(0,0,c.width,c.height);return c;};
  HERO_ORDER.forEach((k,i)=>{const V=HEROES[k];V.pre=prescale(heroImgs[i]);V.rim=silhouette(V.pre);});
  Object.values(CAST_POSES).forEach((P,i)=>{P.pre=prescale(heroImgs[HERO_ORDER.length+i]);P.scale=0.237;P.boost=false;});
  for(const k of HERO_ORDER){const V=HEROES[k];V.poses={P1:V};if(V.faces===1)Object.assign(V.poses,CAST_POSES);}
  let heroKey=HEROES[params.get('hero')]?params.get('hero'):'p1';
  const setHero=k=>{heroKey=k;hud.querySelector('[data-hero]').textContent=HEROES[k].name;};
  setHero(heroKey);
  const heroLayer={c:document.createElement('canvas')};heroLayer.x=heroLayer.c.getContext('2d');
  const f2img=await load('/assets/ma-dao/f2/bach-cot-tuong.webp');
  const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');const d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);return c;})();
  let f2Mode=params.get('f2')==='md1d'?'md1d':'md1e';
  const f2p=createF2Painter(f2img,grain,{noGL:params.get('gl')==='0',onLand:(e,s)=>{
    if(f2Mode!=='md1e')return;
    shake=Math.max(shake,reduced?0:e.heavy?2.6:1.1);
    if(!reduced)for(let i=0;i<(e.heavy?5:2);i++)fxp.add({kind:'dust',x:e.x+(hash(i+e.x)-0.5)*16,y:e.y/K,z:1,vx:(hash(i*3+e.y)-0.5)*50,vy:0,life:0.7,size:e.heavy?12:8});}});
  const wolfWhite=[wolfRun,wolfAtk,wolfLife].map(img=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#eafff4';x.fillRect(0,0,c.width,c.height);return c;});

  const sim=createSim(Number(params.get('seed')||1));
  const fxp=new Particles();
  const seals=[],cracks=[],flashes=[],trails=new Map(),souls=[];
  let heroHand=null,recoil=0;
  const fxHooks={fxp,flashes,reduced,onShake:v=>{shake=Math.max(shake,reduced?0:v);},onHitstop:v=>{hitstop=Math.max(hitstop,v);}};
  const thu=createCotThu(fxHooks),ngu=createNguCot(fxHooks);
  // MD2a.2: tranh Cốt Thứ (B hoặc ?art=thu để về mỹ thuật thủ tục MD2a.1)
  const ctArt=await loadCotThuArt();ctArt.on=params.get('art')!=='thu';setCotThuArt(ctArt);
  // MD2b.2 Linh Cốt Ma Trảo (mặc định); Y đổi renderer đối chiếu MD2b.1 → MD2b (hoặc ?trao=md2b1 / md2b).
  // Chỉ đối chiếu RENDERER: cả ba đọc cùng gameplay MD2b.2. Đổi khi đang thi triển thì lần sau mới hiện.
  const TRAO=[['MD2b.2',createTrao({...fxHooks,art:ctArt})],['MD2b.1',createTraoMd2b1({...fxHooks,art:ctArt})],['MD2b',createTraoMd2b({...fxHooks,art:ctArt})]];
  let traoI=Math.max(0,TRAO.findIndex(([k])=>k.toLowerCase().replace('.','')===String(params.get('trao')).replace('.',''))),trao=TRAO[traoI][1],traoPress=false;
  const toggleTrao=(i)=>{traoI=i??(traoI+1)%TRAO.length;trao=TRAO[traoI][1];hud.querySelector('[data-traomode]').textContent=TRAO[traoI][0];};
  hud.querySelector('[data-traomode]').textContent=TRAO[traoI][0];
  // MD2c Bạo Cốt: F nhấn = Dẫn Bạo, giữ = Khiên Cốt. G (hoặc ?bao=f2): F2 nổ ấn như MD2a để đối chiếu.
  const bao=createBao({...fxHooks,art:ctArt});let baoHeld=false,baoPress=false;
  if(params.get('bao')==='f2')sim.baoMode='f2';
  const toggleBaoMode=()=>{sim.baoMode=sim.baoMode==='f2'?undefined:'f2';hud.querySelector('[data-baomode]').textContent=sim.baoMode==='f2'?'F2 cũ':'Bạo Cốt';};
  hud.querySelector('[data-baomode]').textContent=sim.baoMode==='f2'?'F2 cũ':'Bạo Cốt';
  const artLabel=()=>ctArt.on?'MD2a.2':'MD2a.1';
  const toggleArt=()=>{ctArt.on=!ctArt.on;hud.querySelector('[data-art]').textContent=artLabel();};
  if(params.get('thu')==='md2a')sim.thuMode='md2a';
  let shake=0,hitstop=0,timeScale=Number(params.get('slow')||1),paused=false,phaseTimer=0;
  const cam={x:sim.hero.x,y:sim.hero.y*K-60,zoom:1};
  const keys=new Set();let goto=null,pending={summon:false,dismiss:false};
  const phaseEl=hud.querySelector('.md-phase');
  const showPhase=(text)=>{phaseEl.textContent=text;phaseEl.style.opacity=1;phaseTimer=1.1;};

  // ---------- Điều khiển ----------
  addEventListener('keydown',e=>{
    const k=e.key.toLowerCase();
    if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)){keys.add(k);goto=null;e.preventDefault();}
    if(k==='1'){pending.summon=true;}
    if(k==='2'){pending.dismiss=true;}
    if(k==='3'){pending.summon2=true;}
    if(k==='r'||k==='q'){if(!e.repeat)traoPress=true;}
    if(k==='e'||k===' '){if(!e.repeat){thuHeld=true;thuLatch=true;thuPress=true;}e.preventDefault();}
    if(k==='v'){toggleThu();}
    if(k==='b'){toggleArt();}
    if(k==='m'){toggleF2();}
    if(k==='y'){toggleTrao();}
    if(k==='f'){if(!e.repeat){baoHeld=true;baoPress=true;}}
    if(k==='g'){toggleBaoMode();}
    if(k==='t'){toggleSlow();}
    if(k==='p'){paused=!paused;}
    if(k==='c'){toggleCast();}
    if(k==='h'){setHero(HERO_ORDER[(HERO_ORDER.indexOf(heroKey)+1)%HERO_ORDER.length]);}
    if(k==='escape'){location.href='/';}
  });
  addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys.delete(k);if(k==='e'||k===' ')thuHeld=false;if(k==='f')baoHeld=false;});
  addEventListener('blur',()=>{keys.clear();thuHeld=false;baoHeld=false;});
  let thuHeld=false,thuLatch=false,thuPress=false,aimWorld=null,aimAt=0,aimScreen=null;
  // Ngắm theo vị trí con trỏ trên màn hình, quy đổi sang thế giới ở từng bước để camera trôi không làm lệch hướng ngắm.
  // Con trỏ thường đặt lên thân mục tiêu (cao ~30) nên điểm đất được hạ xuống tương ứng.
  canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){aimScreen={x:e.clientX,y:e.clientY};aimWorld=screenToWorld(e.clientX,e.clientY);aimAt=performance.now();}});
  const aimNow=()=>{if(!aimScreen)return aimWorld;const p=screenToWorld(aimScreen.x,aimScreen.y+(sim.thuMode==='md2a'?0:28*cam.zoom));return p;};
  const toggleThu=()=>{sim.thuMode=sim.thuMode==='md2a'?'md2a1':'md2a';sim.hero.thu=null;sim.hero.ct=null;sim.bolts.length=0;
    hud.querySelector('[data-thumode]').textContent=sim.thuMode==='md2a'?'MD2a':'MD2a.1';};
  hud.querySelector('[data-thumode]').textContent=sim.thuMode==='md2a'?'MD2a':'MD2a.1';
  hud.querySelector('[data-art]').textContent=artLabel();
  canvas.addEventListener('pointerleave',()=>{aimAt=0;});
  const toggleF2=()=>{f2Mode=f2Mode==='md1e'?'md1d':'md1e';hud.querySelector('[data-f2mode]').textContent=f2Mode==='md1e'?'MD1e':'MD1d';};
  hud.querySelector('[data-f2mode]').textContent=f2Mode==='md1e'?'MD1e':'MD1d';
  const toggleSlow=()=>{timeScale=timeScale<1?1:0.25;hud.querySelector('[data-slow]').textContent=timeScale<1?'×0,25':'×1';};
  {const tb=hud.querySelector('[data-act=thu]');
    tb.addEventListener('pointerdown',e=>{thuHeld=true;thuLatch=true;thuPress=true;try{tb.setPointerCapture?.(e.pointerId);}catch{}e.preventDefault();});
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])tb.addEventListener(ev,()=>{thuHeld=false;});}
  {const bb=hud.querySelector('[data-act=bao]');
    bb.addEventListener('pointerdown',e=>{baoHeld=true;baoPress=true;try{bb.setPointerCapture?.(e.pointerId);}catch{}e.preventDefault();});
    for(const ev of ['pointerup','pointercancel','lostpointercapture'])bb.addEventListener(ev,()=>{baoHeld=false;});}
  hud.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{
    const a=b.dataset.act;if(a==='summon')pending.summon=true;if(a==='trao')traoPress=true;if(a==='summon2')pending.summon2=true;if(a==='f2mode')toggleF2();if(a==='traomode')toggleTrao();if(a==='baomode')toggleBaoMode();if(a==='dismiss')pending.dismiss=true;if(a==='slow')toggleSlow();if(a==='castmode')toggleCast();if(a==='thumode')toggleThu();if(a==='art')toggleArt();if(a==='hero')setHero(HERO_ORDER[(HERO_ORDER.indexOf(heroKey)+1)%HERO_ORDER.length]);b.blur();}));
  canvas.addEventListener('pointerdown',e=>{
    const p=screenToWorld(e.clientX,e.clientY);goto=p;
    fxp.add({kind:'ping',x:p.x,y:p.y,z:0,life:0.6});
  });
  const screenToWorld=(sx,sy)=>{const w=innerWidth,h=innerHeight;const x=(sx-w/2)/cam.zoom+cam.x,y=(sy-h/2)/cam.zoom+cam.y;return {x,y:y/K};};

  // ---------- Kích thước ----------
  let dpr=1;
  const resize=()=>{dpr=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);};
  resize();addEventListener('resize',resize);

  // ---------- Khí quyển: hạt hồn, sương, cánh hoa ----------
  const motes=Array.from({length:reduced?14:46},(_,i)=>({x:300+hash(i)*1000,y:300+hash(i+50)*520,ph:hash(i+9)*7,sp:6+hash(i+3)*10,r:0.8+hash(i+7)*1.4}));
  const petals=Array.from({length:reduced?0:16},(_,i)=>({x:hash(i+200)*BG.w,y:hash(i+300)*BG.h,ph:hash(i+400)*7}));
  const mist=Array.from({length:7},(_,i)=>({x:hash(i+600)*BG.w,y:220+hash(i+700)*640,w:220+hash(i+800)*260,sp:4+hash(i+900)*7,a:0.05+hash(i+950)*0.05}));

  // ---------- Sự kiện → hiệu ứng ----------
  function onEvent(e){
    if(e.type.startsWith('ct')||e.type==='wolfDown'||e.type==='wolfBack'){
      if(e.type==='ctHit')e.mir=Math.cos(sim.wolf.face)>0?-1:1;
      ngu.onEvent(e,sim);
      if(e.type==='ctBurst')bao.onEvent(e,sim);
      if(e.type.startsWith('ct'))return;
    }
    if(e.type.startsWith('tr')&&e.type!=='trace'){trao.onEvent(e,sim);return;}
    if(e.type.startsWith('bao')){bao.onEvent(e,sim);return;}
    if(e.type.startsWith('thu')||e.type==='wolfDown'||e.type==='wolfBack'){
      if(e.type==='thuHit')e.mir=Math.cos(sim.wolf.face)>0?-1:1;
      if(e.type==='thuFire'){recoil=1;view.facing=Math.cos(e.ang)<0?-1:1;}
      thu.onEvent(e,sim);
      if(e.type.startsWith('thu'))return;
    }
    const sold=e.id?sim.soldiers.find(s=>s.id===e.id):null;
    switch(e.type){
      case 'cast':
        startCast(e);
        seals.push({x:e.at.x,y:e.at.y,age:0,life:e.kind==='f2'?TUNING.f2.rise+1.6:SUMMON.total+1.4,pending:true,big:e.kind==='f2'});
        for(let i=0;i<(reduced?6:22);i++){const a=hash(i*3+sim.t)*Math.PI*2;
          fxp.add({kind:'ink',x:sim.hero.x+Math.cos(a)*10,y:sim.hero.y+Math.sin(a)*6/K,z:40+hash(i)*60,tx:e.at.x,ty:e.at.y,life:0.55+hash(i+1)*0.35,seed:i+sim.t,from:{x:sim.hero.x,y:sim.hero.y}});}
        break;
      case 'summon':showPhase(e.kind==='f2'?'KHỞI PHÁP':'KHỞI CỐT');
        for(let i=0;i<(reduced?10:40);i++){const a=hash(i+e.id*40)*Math.PI*2,r=60+hash(i*5)*70;
          fxp.add({kind:'gather',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r/K*0.6,z:hash(i*2)*50,cx:e.x,cy:e.y,a,r,life:SUMMON.gather+0.15,seed:i});}
        cracks.push(makeCracks(e.x,e.y,e.id,e.kind==='f2'?1.9:1,e.kind==='f2'?TUNING.f2.rise+1.2:SUMMON.total+1.2));
        break;
      case 'erupt':
        if(!reduced)for(let i=0;i<3;i++)fxp.add({kind:'dirt',x:e.x,y:e.y,z:1,vx:(hash(i+e.x)-0.5)*90,vy:(hash(i+e.y)-0.5)*90/K,vz:90+hash(i*3+e.x)*110,rot:0,vr:8,life:1.1,size:0.9+hash(i)*1.2});
        fxp.add({kind:'dust',x:e.x,y:e.y,z:2,life:0.7,size:9});
        break;
      case 'lock':{
        if(sold&&sold.state==='rise'&&sold.age>SUMMON.gather+SUMMON.erupt+0.2&&phaseTimer<0.5&&e.piece==='pelvis')showPhase('NGƯNG CỐT');
        const p=e.p;fxp.add({kind:'spark',x:p.x,y:p.y,z:p.z,life:0.28,size:5});
        if(e.piece==='skull')fxp.add({kind:'dust',x:p.x,y:p.y,z:p.z,life:0.5,size:8});
        break;}
      case 'ignite':
        flashes.push({x:sold?sold.x:e.p.x,y:sold?sold.y:e.p.y,age:0,life:0.7});shake=Math.max(shake,reduced?0:3);
        for(let i=0;i<(reduced?6:26);i++){const a=hash(i+e.id*9)*Math.PI*2;fxp.add({kind:'wisp',x:e.p.x,y:e.p.y,z:e.p.z-10,vx:Math.cos(a)*40,vy:Math.sin(a)*40/K,vz:30+hash(i)*60,drag:2.2,life:0.9+hash(i*2)*0.6,size:1.5+hash(i*4)*2});}
        setTimeout(()=>showPhase('NGỰ CỐT'),350);
        break;
      case 'swing':break;
      case 'hit':{
        hitstop=e.big?0.1:(reduced?0:0.055);shake=Math.max(shake,reduced?0:e.big?5:2.4);
        const z=36;flashes.push({x:e.x,y:e.y,age:0,life:0.32,slash:e.dir,z});
        for(let i=0;i<(reduced?3:e.big?18:9);i++){const a=e.dir+(hash(i+sim.t*13)-0.5)*1.9;
          fxp.add({kind:'shard',x:e.x,y:e.y,z:z+hash(i)*20,vx:Math.cos(a)*(120+hash(i*7)*160),vy:Math.sin(a)*(120+hash(i*7)*160)/K,vz:60+hash(i*3)*140,rot:hash(i)*6,vr:(hash(i*9)-0.5)*30,life:0.9+hash(i)*0.4,size:4+hash(i*2)*4});}
        for(let i=0;i<(reduced?3:12);i++){const a=e.dir+(hash(i*5+sim.t)-0.5)*2.4;fxp.add({kind:'wisp',x:e.x,y:e.y,z:z,vx:Math.cos(a)*130,vy:Math.sin(a)*130/K,vz:(hash(i)-0.3)*80,drag:4,life:0.5,size:1.4});}
        break;}
      case 'bite':
        shake=Math.max(shake,reduced?0:e.hero?3:1.5);
        for(let i=0;i<(reduced?2:7);i++)fxp.add({kind:'chip',x:e.x,y:e.y,z:50+hash(i)*20,vx:(hash(i+sim.t)-0.5)*160,vy:(hash(i*2+sim.t)-0.5)*160/K,vz:80+hash(i*3)*80,rot:0,vr:20,life:0.9,size:1.6});
        break;
      case 'collapse':{
        showPhase('TÁN CỐT');
        if(e.kind==='f2'){souls.push({x:e.x,y:e.y,z:150,age:0,life:2.8,seed:e.id,big:true});break;}
        const s=sold;
        const head=s?.pieces?.find(p=>p.kind==='skull')?.pts[1]??{x:e.x,y:e.y,z:110};
        const core=s?.pieces?.find(p=>p.kind==='ribs')?.pts[0]??{x:e.x,y:e.y,z:90};
        souls.push({x:core.x,y:core.y,z:core.z-10,age:0,life:2.4,seed:e.id});
        for(let i=0;i<(reduced?4:16);i++)fxp.add({kind:'smoke',x:head.x+(hash(i)-0.5)*8,y:head.y,z:head.z,vx:(hash(i+3)-0.5)*20,vy:0,vz:20+hash(i*5)*30,drag:1.2,life:1.2+hash(i)*0.8,size:4+hash(i*2)*5});
        setTimeout(()=>{for(let i=0;i<(reduced?2:8);i++)fxp.add({kind:'dust',x:e.x+(hash(i)-0.5)*40,y:e.y+(hash(i+1)-0.5)*30/K,z:2,life:0.9,size:10+hash(i)*6});},450);
        break;}
      case 'wolfDown':for(let i=0;i<(reduced?4:18);i++){const a=hash(i)*Math.PI*2;fxp.add({kind:'wisp',x:e.x,y:e.y,z:30,vx:Math.cos(a)*30,vy:Math.sin(a)*30/K,vz:40+hash(i)*40,drag:1.5,life:1.4,size:1.6});}break;
      case 'wolfBack':for(let i=0;i<(reduced?4:16);i++)fxp.add({kind:'smoke',x:e.x+(hash(i)-0.5)*50,y:e.y+(hash(i+2)-0.5)*20/K,z:4,vx:0,vy:0,vz:24,drag:1,life:1.3,size:8});break;
      case 'slam':{
        // đại cốt kiếm chạm đất: sóng xung kích, nứt đất, bụi, mảnh xương đá văng (MD1e: tại mũi kiếm thật)
        if(f2Mode==='md1e'&&sold?._tip){e={...e,x:sold._tip.x,y:sold._tip.y/K};hitstop=Math.max(hitstop,0.07);}
        flashes.push({x:e.x,y:e.y,age:0,life:0.55,ring:true});shake=Math.max(shake,reduced?0:4);
        cracks.push(makeCracks(e.x,e.y,(sim.t*97|0)+3,1.5,1.6));
        for(let i=0;i<(reduced?3:12);i++){const a=e.dir+(hash(i*7+sim.t)-0.5)*2.6;fxp.add({kind:'dust',x:e.x+Math.cos(a)*10,y:e.y+Math.sin(a)*6/K,z:2,vx:Math.cos(a)*60,vy:Math.sin(a)*30/K,life:0.9,size:9+hash(i)*7});}
        for(let i=0;i<(reduced?2:8);i++)fxp.add({kind:'dirt',x:e.x,y:e.y,z:2,vx:(hash(i+sim.t)-0.5)*160,vy:(hash(i*3+sim.t)-0.5)*120/K,vz:120+hash(i)*140,rot:0,vr:9,life:1,size:1+hash(i)*1.4});
        break;}
      case 'stomp':if(f2Mode==='md1e')break;shake=Math.max(shake,reduced?0:0.9);if(!reduced)for(let i=0;i<2;i++)fxp.add({kind:'dust',x:e.x+(i?18:-18),y:e.y,z:1,life:0.6,size:9});break;
      case 'f2Ready':break;
      case 'step':if(!reduced)fxp.add({kind:'dust',x:e.x,y:e.y,z:1,life:0.45,size:4});break;
    }
  }
  function makeCracks(x,y,seed,scale=1,life=SUMMON.total+1.2){
    const lines=[];
    for(let i=0;i<7;i++){const a=i/7*Math.PI*2+hash(seed+i)*0.5;let px=0,py=0;const pts=[[0,0]];const n=3+Math.floor(hash(seed*3+i)*3);
      for(let k=0;k<n;k++){const aa=a+(hash(seed+i*7+k)-0.5)*0.9;const l=(3+hash(seed+k+i)*5)*scale;px+=Math.cos(aa)*l;py+=Math.sin(aa)*l*0.55;pts.push([px,py]);}
      lines.push(pts);}
    return {x,y,age:0,life,lines};
  }

  // ---------- Vẽ nền và ánh sáng ----------
  function drawFire(x,y,s,t,i){
    const fl=1+0.12*Math.sin(t*9+i*1.7)+0.07*Math.sin(t*17+i);
    ctx.save();ctx.globalCompositeOperation='lighter';
    let g=ctx.createRadialGradient(x,y-6*s,0,x,y-6*s,70*s*fl);g.addColorStop(0,'rgba(90,240,180,.30)');g.addColorStop(0.35,'rgba(60,200,150,.10)');g.addColorStop(1,'rgba(40,160,120,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-6*s,70*s*fl,0,7);ctx.fill();
    for(const [h,w,a,c] of [[26,8,.5,'60,225,165'],[18,5.5,.7,'140,255,210'],[9,2.8,.9,'235,255,248']]){
      const hh=h*s*fl,ww=w*s,sw=Math.sin(t*6+i+h)*2.4*s;
      ctx.beginPath();ctx.moveTo(x-ww,y);ctx.bezierCurveTo(x-ww*1.2,y-hh*0.5,x+sw-ww*0.3,y-hh*0.8,x+sw,y-hh);ctx.bezierCurveTo(x+sw+ww*0.3,y-hh*0.8,x+ww*1.2,y-hh*0.5,x+ww,y);
      ctx.closePath();ctx.fillStyle=`rgba(${c},${a})`;ctx.fill();
    }
    ctx.restore();
  }
  function drawGround(t){
    // dấu triệu hồi
    for(const s of seals){
      const k=clamp(s.age/0.5,0,1),fade=clamp((s.life-s.age)/0.8,0,1);
      const intensity=k*fade*(s.age<SUMMON.gather+0.6?1:0.7);
      const R=s.big?86:48;
      ctx.save();ctx.translate(s.x,s.y*K);ctx.scale(1,K*0.95);
      ctx.globalCompositeOperation='source-over';
      // nền âm khí tối
      let g=ctx.createRadialGradient(0,0,0,0,0,R*1.25);g.addColorStop(0,`rgba(8,16,14,${0.55*intensity})`);g.addColorStop(1,'rgba(8,16,14,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.25,0,7);ctx.fill();
      ctx.globalCompositeOperation='lighter';
      ctx.rotate(t*0.4);
      ctx.lineWidth=1.4;ctx.strokeStyle=`rgba(120,240,190,${0.55*intensity})`;
      ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2*k);ctx.stroke();
      ctx.lineWidth=0.8;ctx.beginPath();ctx.arc(0,0,R*0.72,0,-Math.PI*2*k,true);ctx.stroke();
      ctx.strokeStyle=`rgba(240,230,200,${0.75*intensity})`;ctx.lineWidth=2;
      for(let i=0;i<12;i++){if(i/12>k)break;const a=i/12*Math.PI*2;ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(R*0.78,-3);ctx.quadraticCurveTo(R*0.9,0,R*0.78,3);ctx.moveTo(R*0.8,0);ctx.lineTo(R*0.94,0);ctx.stroke();ctx.restore();}
      // sao sáu cánh mờ
      ctx.strokeStyle=`rgba(100,220,170,${0.3*intensity})`;ctx.lineWidth=0.8;
      for(let tri=0;tri<2;tri++){ctx.beginPath();for(let i=0;i<=3;i++){const a=i/3*Math.PI*2+tri*Math.PI/3;const px=Math.cos(a)*R*0.7,py=Math.sin(a)*R*0.7;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();}
      g=ctx.createRadialGradient(0,0,0,0,0,R*0.6);g.addColorStop(0,`rgba(90,240,180,${0.35*intensity})`);g.addColorStop(1,'rgba(90,240,180,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*0.6,0,7);ctx.fill();
      ctx.restore();
    }
    // vết nứt đất phát sáng
    for(const c of cracks){
      const grow=clamp((c.age-SUMMON.gather*0.6)/0.4,0,1),fade=clamp((c.life-c.age)/1.0,0,1);
      if(grow<=0)continue;
      ctx.save();ctx.translate(c.x,c.y*K);
      for(const pts of c.lines){
        const n=Math.max(1,Math.floor(pts.length*grow));
        const path=()=>{ctx.beginPath();for(let i=0;i<=n&&i<pts.length;i++)i?ctx.lineTo(pts[i][0],pts[i][1]):ctx.moveTo(pts[i][0],pts[i][1]);};
        path();ctx.strokeStyle=`rgba(20,16,12,${0.6*fade})`;ctx.lineWidth=1.6;ctx.lineCap='round';ctx.stroke();
        ctx.globalCompositeOperation='lighter';path();ctx.strokeStyle=`rgba(110,245,190,${0.45*fade*(0.7+0.3*Math.sin(t*12))})`;ctx.lineWidth=0.6;ctx.stroke();ctx.globalCompositeOperation='source-over';
      }
      ctx.restore();
    }
    // lỗ đất nơi xương trồi lên
    for(const s of sim.soldiers){
      if(s.state!=='rise')continue;
      const k=clamp((s.age-SUMMON.gather)/0.3,0,1)*clamp((SUMMON.total-s.age)/0.6,0,1);
      if(k<=0)continue;
      ctx.save();ctx.translate(s.x,s.y*K);
      const g=ctx.createRadialGradient(0,0,0,0,0,34);g.addColorStop(0,`rgba(12,10,8,${0.8*k})`);g.addColorStop(0.6,`rgba(40,30,20,${0.4*k})`);g.addColorStop(1,'rgba(40,30,20,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,34,14,0,0,7);ctx.fill();ctx.restore();
    }
  }

  // ---------- Đạo Nhân ----------
  const heroSword={tip:null};
  const view={facing:sim.hero.facing,hover:6};
  let castAnim=null,castMode=params.get('cast')==='cu'?'cu':'moi';
  const toggleCast=()=>{castMode=castMode==='moi'?'cu':'moi';castAnim=null;hud.querySelector('[data-cast]').textContent=castMode==='moi'?'Mới':'Cũ';};
  hud.querySelector('[data-cast]').textContent=castMode==='moi'?'Mới':'Cũ';
  function startCast(e){
    const V=HEROES[heroKey];
    const dx=e.at.x-e.x;if(Math.abs(dx)>4)view.facing=Math.sign(dx);
    castAnim=castMode==='moi'&&V.poses.P5?{t0:sim.t,at:e.at,struck:false,abort:null}:null;
  }
  // Cốt Thứ: P1 → P5 (tụ ý, kết thứ) → P6 (phóng thứ) → P1
  let thuEnd=null,thuWas=false;
  function thuPhase(){
    const th=sim.hero.thu;
    if(th){thuWas=true;thuEnd=null;
      if(th.phase==='charge'){view.facing=Math.cos(th.ang)<0?-1:1;return th.t<0.1?{a:'P1',b:'P5',p:th.t/0.1,t:-1}:{a:'P5',b:'P5',p:0,t:-1};}
      return th.rt<0.06?{a:'P5',b:'P6',p:th.rt/0.06,t:-1}:{a:'P6',b:'P6',p:0,t:-1};}
    if(thuWas){thuEnd=sim.t;thuWas=false;}
    if(thuEnd!=null){const u=(sim.t-thuEnd)/0.2;if(u<1)return {a:'P6',b:'P1',p:u,t:-1};thuEnd=null;}
    return null;
  }
  // Bạo Cốt: dẫn = P1→P5, kéo = giữ P5 (tay thu về), nổ = bật P6 rồi về P1
  let baoEnd=null,baoWas=false;
  function baoPhase(){
    const b=sim.hero.bao,V=HEROES[heroKey];if(!V.poses.P5||!V.poses.P6)return null;
    if(b){baoWas=true;baoEnd=null;const w=sim.wolf;if(w)view.facing=w.x<sim.hero.x?-1:1;
      return b.t<0.08?{a:'P1',b:'P5',p:b.t/0.08,t:-1}:{a:'P5',b:'P5',p:0,t:-1};}
    if(baoWas){baoEnd=sim.t;baoWas=false;}
    if(baoEnd!=null){const u=(sim.t-baoEnd);if(u<0.05)return {a:'P5',b:'P6',p:u/0.05,t:-1};if(u<0.2)return {a:'P6',b:'P6',p:0,t:-1};if(u<0.4)return {a:'P6',b:'P1',p:(u-0.2)/0.2,t:-1};baoEnd=null;}
    return null;
  }
  function castPhase(){
    if(!castAnim)return null;
    const t=sim.t-castAnim.t0;
    if(castAnim.abort!=null){const u=(sim.t-castAnim.abort)/0.24;if(u>=1){castAnim=null;return null;}return {a:castAnim.abortFrom,b:'P1',p:u,t};}
    if(t>=CAST_END){castAnim=null;return null;}
    for(const [s0,e0,a,b] of CAST_TL)if(t<e0)return {a,b,p:a===b?0:clamp((t-s0)/(e0-s0),0,1),t};
    return null;
  }
  // Lớp hòa tan âm khí: mặt nạ nhiễu dâng từ chân lên; mỗi điểm ảnh thuộc đúng một tư thế, mép chuyển phát ngọc
  const CW=720,CH=600,CX=360,CY=540,LV=12,MW=CW/2,MH=CH/2;
  const mk=(w=CW,h=CH)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return {c,x:c.getContext('2d')};};
  const layO=mk(),layB=mk();
  const masks=[],rings=[];
  {
    const n=mk(36,30),d=n.x.createImageData(36,30);
    for(let i=0;i<36*30;i++){const v=hash(i*1.37+0.5)*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255;}
    n.x.putImageData(d,0,0);
    const big=mk(MW,MH);big.x.imageSmoothingQuality='high';big.x.drawImage(n.c,0,0,MW,MH);
    const px=big.x.getImageData(0,0,MW,MH).data,field=new Float32Array(MW*MH);
    let lo=1e9,hi=-1e9;
    for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,v=0.22*px[i*4]/255+0.78*(1-y/MH);field[i]=v;if(v<lo)lo=v;if(v>hi)hi=v;}
    for(let k=1;k<=LV;k++){
      const th=-0.06+k/LV*1.12,m=mk(MW,MH),r=mk(MW,MH),md=m.x.createImageData(MW,MH),rd=r.x.createImageData(MW,MH);
      for(let i=0;i<field.length;i++){const v=(field[i]-lo)/(hi-lo);
        md.data[i*4+3]=clamp((th-v)/0.035+0.5,0,1)*255;
        const e=clamp(1-Math.abs(v-th)/0.03,0,1);rd.data[i*4]=150;rd.data[i*4+1]=255;rd.data[i*4+2]=214;rd.data[i*4+3]=e*e*255;}
      m.x.putImageData(md,0,0);r.x.putImageData(rd,0,0);masks.push(m.c);rings.push(r.c);
    }
  }
  function renderPose(L,P,t,dragS,windK){
    const img=P.pre,W=img.width,H=img.height,ox=CX-P.ax*PRE,oy=CY-P.ay*PRE,amp=0.36/P.scale;
    const lx=L.x;lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,CW,CH);
    for(let pass=0;pass<(P.boost?2:1);pass++){lx.globalAlpha=pass?0.55:1;
      for(let y0=0;y0<H;y0+=3){
        const q=y0/H,low=clamp((q-0.45)/0.55,0,1),hair=clamp((0.42-q)/0.3,0,1)*clamp(q/0.08,0,1);
        const wind=(Math.sin(t*1.5-q*4.2)*(low**1.6*9+hair*3)+Math.sin(t*2.7-q*7)*low**2*3)*windK;
        const drag=dragS*(low**1.5*26+hair*10);
        const breathe=q<0.45?Math.sin(t*1.7)*0.6*(0.45-q):0;
        const hh=Math.min(3,H-y0);
        lx.drawImage(img,0,y0,W,hh,ox+(wind+drag)*PRE*amp,oy+y0-breathe*PRE*amp,W,hh);
      }}
    lx.globalAlpha=1;
  }
  const offIn=P=>({x:CX+(P.off[0]-P.ax)*PRE,y:CY+(P.off[1]-P.ay)*PRE});
  const POSE_HOVER={P1:0,P5:2,P6:9,P7:-3},POSE_WIND={P1:1,P5:1.25,P6:1.9,P7:1.5};
  function drawHero(t){
    const h=sim.hero,V=HEROES[heroKey];
    const gx=h.x,gy=h.y*K;
    if(Math.abs(h.vx)>12)view.facing=Math.sign(h.vx);
    if(h.ct&&sim.thuMode!=='md2a')view.facing=h.facing;
    // thi pháp bị ngắt khi người chơi lướt đi sau lúc triệu hồi
    if(castAnim&&castAnim.abort==null&&sim.t-castAnim.t0>TUNING.hero.castTime&&Math.hypot(h.vx,h.vy*K)>30){
      const ph=castPhase();castAnim.abort=sim.t;castAnim.abortFrom=ph?(ph.p>0.5?ph.b:ph.a):'P1';}
    // MD2a.1: Đạo Nhân giữ P1 khi ngự cốt; chỉ bản đối chiếu MD2a còn mượn P5/P6
    const ph=castPhase()??baoPhase()??(sim.thuMode==='md2a'&&castMode==='moi'&&HEROES[heroKey].poses.P6?thuPhase():null);
    const wa=ph?(1-smooth(ph.p)):1,wb=1-wa;
    const keyA=ph?ph.a:'P1',keyB=ph?ph.b:'P1';
    const legacyLift=castMode==='cu'&&h.cast?6*Math.sin(Math.PI*clamp(h.cast.t/TUNING.hero.castTime,0,1)):0;
    const targetHover=6+POSE_HOVER[keyA]*wa+POSE_HOVER[keyB]*wb+legacyLift;
    view.hover+=(targetHover-view.hover)*Math.min(1,dtFrame*10);
    const hover=view.hover+Math.sin(t*1.6)*2.4;
    const sc=V.scale,mirror=view.facing===V.faces?1:-1;
    recoil=Math.max(0,recoil-dtFrame*6);
    const PA=V.poses[keyA]||V,PB=V.poses[keyB]||V,PV=wb>0.5?PB:PA;
    // bóng tiếp xúc dưới từng bàn chân (mờ hơn khi lướt cao), bóng chung và bóng đổ theo nắng
    ctx.save();
    const sg=(x,y,rx,ry,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(20,27,18,${a})`);g.addColorStop(1,'rgba(20,27,18,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,7);ctx.fill();ctx.restore();};
    const lift=clamp(1-(hover-4)/14,0.4,1);
    for(const [fx,fy] of PV.feet)sg(gx+(fx-PV.ax)*sc*mirror,gy+(fy-PV.ay)*sc+1,13,4.5,0.5*lift);
    sg(gx-2,gy+1,34,10,0.3);sg(gx+SHADOW.x*60,gy+SHADOW.y*30,54,14,0.2);
    ctx.restore();
    // âm khí dưới chân
    ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createRadialGradient(gx,gy,0,gx,gy,40);g.addColorStop(0,`rgba(80,220,160,${0.16+0.14*(ph?1:0)})`);g.addColorStop(1,'rgba(80,220,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(gx,gy,40,14,0,0,7);ctx.fill();ctx.restore();
    // ghép tư thế trên lớp riêng
    const dragS=clamp(-h.vx/TUNING.hero.speed,-1,1)*mirror*(ph?0.3:1);
    const windK=POSE_WIND[keyA]*wa+POSE_WIND[keyB]*wb;
    renderPose(layO,PA,t,dragS,windK);
    if(ph&&keyA!==keyB&&ph.p>0){
      const k=Math.min(LV-1,Math.floor(smooth(ph.p)*LV));
      renderPose(layB,PB,t,dragS,windK);
      const o=layO.x,b=layB.x;
      o.globalCompositeOperation='destination-out';o.drawImage(masks[k],0,0,CW,CH);
      b.globalCompositeOperation='destination-in';b.drawImage(masks[k],0,0,CW,CH);b.globalCompositeOperation='source-over';
      o.globalCompositeOperation='source-over';o.drawImage(layB.c,0,0);
      o.globalCompositeOperation='source-atop';o.globalAlpha=0.85;o.drawImage(rings[k],0,0,CW,CH);o.globalAlpha=1;o.globalCompositeOperation='source-over';
    }
    const oa=offIn(PA),ob=offIn(PB),off={x:oa.x*wa+ob.x*wb,y:oa.y*wa+ob.y*wb};
    // chiếu sáng trên lớp: nắng trên phải, ngọc hắt từ hồn hỏa trong tay, đất tối dần dưới chân
    const lx=layO.x,casting=!!(ph||h.cast);
    lx.globalCompositeOperation='source-atop';
    let lg=lx.createLinearGradient(CW,0,0,CH*0.8);lg.addColorStop(0,'rgba(255,238,200,.16)');lg.addColorStop(0.55,'rgba(255,238,200,0)');lg.addColorStop(1,'rgba(20,40,36,.22)');lx.fillStyle=lg;lx.fillRect(0,0,CW,CH);
    const glowR=(casting?170:150)*PRE*0.75;
    lg=lx.createRadialGradient(off.x,off.y,0,off.x,off.y,glowR);lg.addColorStop(0,`rgba(120,255,205,${casting?0.34:0.3})`);lg.addColorStop(1,'rgba(120,255,205,0)');lx.fillStyle=lg;lx.fillRect(0,0,CW,CH);
    lg=lx.createLinearGradient(0,CY-90,0,CY+20);lg.addColorStop(0,'rgba(36,32,20,0)');lg.addColorStop(1,'rgba(36,32,20,.38)');lx.fillStyle=lg;lx.fillRect(0,0,CW,CH);
    lx.globalCompositeOperation='source-over';
    // P7 chạm đất: nén nhẹ thân đúng nhịp xương trồi
    let squash=1;
    if(ph&&castAnim){const st=ph.t-1.15;if(st>=0&&st<0.22)squash=1-0.03*Math.sin(Math.PI*st/0.22);
      if(st>=0&&!castAnim.struck){castAnim.struck=true;shake=Math.max(shake,reduced?0:2.2);}}
    const rk=recoil*recoil*7*(view.facing>0?-1:1);
    ctx.save();ctx.translate(gx+rk,gy-hover);ctx.scale(sc*mirror/PRE,sc*squash/PRE);
    ctx.drawImage(layO.c,-CX,-CY);
    if(h.hurt>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=h.hurt*0.45;ctx.drawImage(layO.c,-CX,-CY);}
    ctx.restore();
    // kiếm xương thủ tục (chỉ tạo hình cũ không có kiếm trong tranh)
    if(V.sword){
      const handX=gx+(V.hand[0]-V.ax)*sc*mirror,handY=gy-hover+(V.hand[1]-V.ay)*sc;
      let ang=mirror>0?2.35:0.79,len=72;
      if(h.cast){const k=Math.sin(Math.PI*clamp(h.cast.t/TUNING.hero.castTime,0,1));const at=h.cast.at;const ta=Math.atan2(at.y*K-handY,at.x-handX);ang=ang+(ta-ang)*k*0.9-0.5*k*mirror;}
      const tip={x:handX+Math.cos(ang)*len,y:handY+Math.sin(ang)*len};
      drawBoneBlade(ctx,{x:handX,y:handY},tip,5.2,palette(0,0.6),0.55+(h.cast?0.45:0),-mirror*0.5);
      heroSword.tip=tip;
    }
    // hồn hỏa trong tay: tụ dần ở P5, bùng trên lòng bàn tay P6, chớp xuống đất ở P7
    const oX=gx+rk+(off.x-CX)*sc*mirror/PRE,oY=gy-hover+(off.y-CY)*sc*squash/PRE;heroHand={x:oX,y:oY};
    let r=9+Math.sin(t*8)*1.5+(castMode==='cu'&&h.cast?10:0);
    if(ph){const tt=ph.t;
      if(tt<0.74)r=8+clamp(tt/0.55,0,1)*7;
      else if(tt<1.15)r=15+Math.sin(t*13)*2;
      else if(tt<1.72)r=10+16*Math.exp(-(tt-1.15)*7);
      if(!reduced&&tt<0.55&&Math.random()<0.5){const a=Math.random()*Math.PI*2,d=18+Math.random()*16;fxp.add({kind:'wisp',x:oX+Math.cos(a)*d,y:(oY+Math.sin(a)*d*0.6)/K,z:0,vx:-Math.cos(a)*d*2.6,vy:-Math.sin(a)*d*1.6/K,vz:0,life:0.38,size:1.1});}
      if(!reduced&&tt>=0.74&&tt<1.1&&Math.random()<0.6)fxp.add({kind:'wisp',x:oX+(Math.random()-0.5)*8,y:oY/K,z:0,vx:(Math.random()-0.5)*14,vy:0,vz:60+Math.random()*50,drag:1.2,life:0.6,size:1.3});
    }
    ctx.save();ctx.globalCompositeOperation='lighter';
    const gg=ctx.createRadialGradient(oX,oY,0,oX,oY,r);gg.addColorStop(0,'rgba(210,255,235,.9)');gg.addColorStop(0.3,'rgba(90,240,180,.5)');gg.addColorStop(1,'rgba(60,200,140,0)');
    ctx.fillStyle=gg;ctx.beginPath();ctx.arc(oX,oY,r,0,7);ctx.fill();
    // tia dẫn cốt từ lòng bàn tay xuống dấu triệu hồi
    if(ph&&castAnim){const st=ph.t-1.1;if(st>-0.05&&st<0.5){const k=st<0?1+st/0.05:Math.exp(-st*6);const tx=castAnim.at.x,ty=castAnim.at.y*K;
      const lgB=ctx.createLinearGradient(oX,oY,tx,ty);lgB.addColorStop(0,`rgba(220,255,240,${0.85*k})`);lgB.addColorStop(1,`rgba(80,230,170,${0.35*k})`);
      ctx.strokeStyle=lgB;ctx.lineCap='round';ctx.lineWidth=4*k+0.6;ctx.beginPath();ctx.moveTo(oX,oY);ctx.quadraticCurveTo((oX+tx)/2,Math.max(oY,ty)+6,tx,ty);ctx.stroke();
      ctx.lineWidth=1.2;ctx.strokeStyle=`rgba(255,255,255,${0.7*k})`;ctx.stroke();}}
    ctx.restore();
  }

  // ---------- Thanh Lang ----------
  function drawWolf(t){
    const w=sim.wolf;
    let img=0,frame=0;
    if(w.state==='dead'){img=2;frame=w.st<0.22?6:7;}
    else if(w.state==='hurt'||w.state==='held'||w.state==='dragged'){img=2;frame=4;}
    else if(w.state==='evade'){img=1;frame=5;}
    else if(w.state==='windup'){img=1;frame=4;}
    else if(w.state==='leap'){img=1;frame=5;}
    else if(w.state==='recover'){img=1;frame=w.st<0.25?6:7;}
    else if(w.moving>20){img=0;frame=Math.floor(w.gait*4/(Math.PI*2)*4)%4;}
    else {img=1;frame=Math.floor(t*1.2)%2===0?0:1;}
    const atlas=[wolfRun,wolfAtk,wolfLife][img];
    const mirror=Math.cos(w.face)>0?-1:1;
    const gx=w.x,gy=w.y*K;
    const alpha=w.state==='dead'?clamp(1-(w.st-2.2)/1,0,1):w.appear;
    if(alpha<=0)return;
    const lift=w.state==='leap'?Math.sin(Math.PI*clamp(w.st/TUNING.wolf.leap,0,1))*26:w.state==='evade'?Math.sin(Math.PI*clamp(w.st/TUNING.tr.evadeDur,0,1))*18:w.state==='held'?-(sim.trao?.press??0)*3:0;
    ctx.save();ctx.globalAlpha=alpha*0.3;ctx.fillStyle='#141b12';ctx.beginPath();ctx.ellipse(gx,gy+2,44-lift*0.4,10,0,0,7);ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(gx,gy-lift);ctx.scale(WOLF.scale*mirror,WOLF.scale);
    const [fw,fh]=WOLF.frame;
    ctx.drawImage(atlas,frame*fw,0,fw,fh,-WOLF.ax,-WOLF.ay,fw,fh);
    if(w.flash>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=alpha*Math.min(1,w.flash/0.16)*0.22;ctx.drawImage(wolfWhite[img],frame*fw,0,fw,fh,-WOLF.ax,-WOLF.ay,fw,fh);}
    ctx.restore();
    // thanh sinh lực mảnh
    if(w.state!=='dead'&&w.hp<TUNING.wolf.hp){
      const x=gx-24,y=gy-92;ctx.fillStyle='rgba(8,12,10,.7)';ctx.fillRect(x-1,y-1,50,5);ctx.fillStyle='#c8b57a';ctx.fillRect(x,y,48*w.hp/TUNING.wolf.hp,3);
    }
  }

  // ---------- Hạt ----------
  function drawParticles(t,layer){
    for(const p of fxp.list){
      const k=p.age/p.life;
      const sx=p.x,sy=p.y*K-p.z*0.9;
      if(layer==='add'){
        if(p.kind==='spark'){ctx.globalAlpha=1-k;const r=p.size*(0.5+k);const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,'rgba(220,255,240,.9)');g.addColorStop(1,'rgba(80,230,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,r,0,7);ctx.fill();}
        else if(p.kind==='wisp'){ctx.globalAlpha=(1-k)*0.9;ctx.fillStyle='#8ff5cc';ctx.beginPath();ctx.arc(sx,sy,p.size*(1-k*0.5),0,7);ctx.fill();}
        else if(p.kind==='gather'){
          const e=clamp(k,0,1),r=p.r*(1-e*e),a=p.a+e*2.6;const x=p.cx+Math.cos(a)*r,y=(p.cy+Math.sin(a)*r/K*0.6)*K-p.z*(1-e)*0.9;
          ctx.globalAlpha=Math.sin(Math.PI*e)*0.8;ctx.strokeStyle='#7ef0c2';ctx.lineWidth=1.2;ctx.beginPath();
          const a2=a-0.35,r2=r*1.08+6;ctx.moveTo(p.cx+Math.cos(a2)*r2,(p.cy+Math.sin(a2)*r2/K*0.6)*K-p.z*(1-e)*0.9);ctx.lineTo(x,y);ctx.stroke();}
        else if(p.kind==='ping'){ctx.globalAlpha=(1-k)*0.7;ctx.strokeStyle='#9fe6c6';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(sx,sy,6+k*14,(6+k*14)*0.4,0,0,7);ctx.stroke();}
      } else {
        if(p.kind==='dirt'){ctx.globalAlpha=clamp((1-k)*2,0,1);ctx.fillStyle='#4a3b29';ctx.save();ctx.translate(sx,sy);ctx.rotate(p.rot);ctx.beginPath();ctx.moveTo(-p.size,0);ctx.lineTo(-p.size*0.2,-p.size*0.8);ctx.lineTo(p.size*0.9,-p.size*0.3);ctx.lineTo(p.size*0.5,p.size*0.6);ctx.closePath();ctx.fill();ctx.restore();}
        else if(p.kind==='dust'){ctx.globalAlpha=(1-k)*0.35;const r=p.size*(0.6+k*1.4);const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,'rgba(170,150,115,.8)');g.addColorStop(1,'rgba(170,150,115,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(sx,sy,r,r*0.6,0,0,7);ctx.fill();}
        else if(p.kind==='smoke'){ctx.globalAlpha=Math.sin(Math.PI*k)*0.35;const r=p.size*(0.5+k*1.2);const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,'rgba(24,38,34,.55)');g.addColorStop(1,'rgba(24,38,34,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,r,0,7);ctx.fill();}
        else if(p.kind==='shard'||p.kind==='chip'){ctx.globalAlpha=clamp((1-k)*2.5,0,1);ctx.save();ctx.translate(sx,sy);ctx.rotate(p.rot);
          ctx.beginPath();ctx.moveTo(-p.size,0);ctx.quadraticCurveTo(0,-p.size*0.9,p.size,0);ctx.quadraticCurveTo(0,-p.size*0.35,-p.size,0);
          ctx.fillStyle='#efe5cb';ctx.fill();ctx.strokeStyle='rgba(50,40,28,.7)';ctx.lineWidth=0.5;ctx.stroke();ctx.restore();}
        else if(p.kind==='ink'){
          // dải âm khí mực đen chảy từ Đạo Nhân tới điểm triệu hồi
          const e=clamp(k,0,1),ease=e*e*(3-2*e);
          const pts=[];for(let i=0;i<8;i++){const u=clamp(ease-i*0.05,0,1);const bx=p.from.x+(p.tx-p.from.x)*u,by=p.from.y+(p.ty-p.from.y)*u;
            const sw=Math.sin(u*Math.PI)*(30+hash(p.seed)*30)*(hash(p.seed+1)>0.5?1:-1);pts.push({x:bx+sw*0.6,y:by*K-Math.sin(u*Math.PI)*(30+p.z*0.5)+sw*0.2});}
          ctx.globalAlpha=Math.sin(Math.PI*e)*0.55;ctx.strokeStyle='#0e1614';ctx.lineCap='round';
          for(let i=1;i<pts.length;i++){ctx.lineWidth=(1-i/pts.length)*4+0.5;ctx.beginPath();ctx.moveTo(pts[i-1].x,pts[i-1].y);ctx.lineTo(pts[i].x,pts[i].y);ctx.stroke();}
        }
      }
    }
    ctx.globalAlpha=1;
  }

  // ---------- Cốt binh trên lớp riêng: chiếu sáng chỉ tác động lên xương ----------
  function drawSoldierLit(s,t,dt){
    if(!s.pieces)return null;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    for(const pc of s.pieces)for(const p of pc.pts){const q=project(p);if(q.x<x0)x0=q.x;if(q.x>x1)x1=q.x;if(q.y<y0)y0=q.y;if(q.y>y1)y1=q.y;}
    x0-=46;x1+=46;y0-=40;y1+=30;
    const rs=cam.zoom*dpr,W=Math.min(1400,Math.ceil((x1-x0)*rs)),H=Math.min(1400,Math.ceil((y1-y0)*rs));
    const L=s._layer??(s._layer={c:document.createElement('canvas')});L.x??=L.c.getContext('2d');
    if(L.c.width<W||L.c.height<H){L.c.width=Math.max(W,L.c.width);L.c.height=Math.max(H,L.c.height);}
    const lx=L.x;lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,Math.max(W,L.w??0),Math.max(H,L.h??0));L.w=W;L.h=H;
    lx.setTransform(rs,0,0,rs,-x0*rs,-y0*rs);
    const info=paintSoldier(lx,s,{t,dt});
    lx.globalCompositeOperation='source-atop';
    let g=lx.createLinearGradient(x1,y0,x0,y1);g.addColorStop(0,'rgba(255,236,196,.20)');g.addColorStop(0.5,'rgba(255,236,196,0)');g.addColorStop(1,'rgba(28,48,42,.30)');
    lx.fillStyle=g;lx.fillRect(x0,y0,x1-x0,y1-y0);
    const gy=s.y*K;g=lx.createLinearGradient(0,gy-34,0,gy+4);g.addColorStop(0,'rgba(48,40,24,0)');g.addColorStop(1,'rgba(48,40,24,.42)');lx.fillStyle=g;lx.fillRect(x0,gy-34,x1-x0,y1-gy+34);
    if(info?.core?.screen&&info.glow>0.02){const c=info.core.screen;g=lx.createRadialGradient(c.x,c.y,0,c.x,c.y,40);
      g.addColorStop(0,`rgba(130,255,210,${0.34*info.glow})`);g.addColorStop(0.45,`rgba(80,220,170,${0.1*info.glow})`);g.addColorStop(1,'rgba(80,220,170,0)');lx.fillStyle=g;lx.fillRect(x0,y0,x1-x0,y1-y0);}
    for(const e of info?.eyes??[]){if(info.glow<0.02)break;g=lx.createRadialGradient(e.x,e.y,0,e.x,e.y,16);g.addColorStop(0,`rgba(140,255,215,${0.45*info.glow})`);g.addColorStop(1,'rgba(140,255,215,0)');lx.fillStyle=g;lx.fillRect(e.x-16,e.y-16,32,32);}
    lx.globalAlpha=0.07;lx.fillStyle=L.grain??=lx.createPattern(grain,'repeat');lx.fillRect(x0,y0,x1-x0,y1-y0);
    lx.globalAlpha=1;lx.globalCompositeOperation='source-over';
    ctx.drawImage(L.c,0,0,W,H,x0,y0,W/rs,H/rs);
    return info;
  }
  // ---------- Vệt kiếm của cốt binh ----------
  function updateTrails(){
    for(const s of sim.soldiers){
      if(!s._trail?.tip)continue;
      let tr=trails.get(s.id);if(!tr)trails.set(s.id,tr=[]);
      tr.push({tip:{...s._trail.tip},base:{...s._trail.base},t:sim.t,active:!!s.attack&&s.attack.t>TUNING.soldier.windup*0.8});
      while(tr.length&&sim.t-tr[0].t>0.16)tr.shift();
    }
  }
  function drawTrails(){
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const [id,tr] of trails){
      const act=tr.filter(p=>p.active);if(act.length<2)continue;
      for(let i=1;i<act.length;i++){
        const a=act[i-1],b=act[i],k=i/act.length;
        const inner=(p,u)=>({x:p.base.x+(p.tip.x-p.base.x)*u,y:p.base.y+(p.tip.y-p.base.y)*u});
        const a0=inner(a,0.55),b0=inner(b,0.55);
        ctx.globalAlpha=k*k*0.75;
        ctx.beginPath();ctx.moveTo(a.tip.x,a.tip.y);ctx.lineTo(b.tip.x,b.tip.y);ctx.lineTo(b0.x,b0.y);ctx.lineTo(a0.x,a0.y);ctx.closePath();
        const g=ctx.createLinearGradient(b.tip.x,b.tip.y,b0.x,b0.y);g.addColorStop(0,'rgba(225,255,242,.95)');g.addColorStop(1,'rgba(70,210,160,0)');
        ctx.fillStyle=g;ctx.fill();
      }
    }
    ctx.restore();
  }
  // ---------- Khung hình ----------
  let last=performance.now(),acc=0,frames=0,fpsT=0;
  const stats={fps:0,render:0};
  function frame(now){
    let dt=Math.min(0.05,(now-last)/1000);last=now;
    frames++;fpsT+=dt;if(fpsT>1){stats.fps=frames/fpsT;frames=0;fpsT=0;}
    const sdt=paused?0:dt*timeScale;
    if(hitstop>0){hitstop-=dt;}
    else{
      acc+=sdt;
      while(acc>=DT){
        const input={x:0,y:0};
        if(keys.has('a')||keys.has('arrowleft'))input.x-=1;if(keys.has('d')||keys.has('arrowright'))input.x+=1;
        if(keys.has('w')||keys.has('arrowup'))input.y-=1;if(keys.has('s')||keys.has('arrowdown'))input.y+=1;
        if(goto)input.goto=goto;
        if(pending.summon){input.summon=true;pending.summon=false;}
        if(pending.dismiss){input.dismiss=true;pending.dismiss=false;}
        if(pending.summon2){input.summon2=true;pending.summon2=false;}
        if(sim.thuMode==='md2a'){input.thuDown=thuHeld||thuLatch;if(sim.hero.thu)thuLatch=false;}
        else{input.ctDown=thuHeld;input.ctPress=thuPress;thuPress=false;thuLatch=false;}
        input.traoPress=traoPress;traoPress=false;
        input.baoPress=baoPress;input.baoDown=baoHeld;baoPress=false;
        if(aimAt&&performance.now()-aimAt<4000)input.aim=aimNow();
        step(sim,input);
        for(const e of sim.events)onEvent(e);sim.events.length=0;
        if(goto&&Math.hypot(goto.x-sim.hero.x,(goto.y-sim.hero.y)*K)<8)goto=null;
        acc-=DT;
      }
      fxp.step(sdt);
      for(const s of seals)s.age+=sdt;for(const c of cracks)c.age+=sdt;for(const f of flashes)f.age+=sdt;for(const s of souls)s.age+=sdt;
      for(let i=seals.length-1;i>=0;i--)if(seals[i].age>seals[i].life)seals.splice(i,1);
      for(let i=cracks.length-1;i>=0;i--)if(cracks[i].age>cracks[i].life)cracks.splice(i,1);
      for(let i=flashes.length-1;i>=0;i--)if(flashes[i].age>flashes[i].life)flashes.splice(i,1);
      for(let i=souls.length-1;i>=0;i--)if(souls[i].age>souls[i].life)souls.splice(i,1);
    }
    if(phaseTimer>0){phaseTimer-=dt;if(phaseTimer<=0)phaseEl.style.opacity=0;}
    const r0=performance.now();render(sim.t,dt);stats.render=stats.render*0.9+(performance.now()-r0)*0.1;
    updateHUD();
    requestAnimationFrame(frame);
  }

  // các pha triệu hồi F2 và vỡ tan
  function f2Phases(s){
    const f=s._f??(s._f={});
    if(s.state==='rise'){
      for(const [at,key,text] of [[0.6,'tu','TỤ CỐT'],[1.8,'thanh','THÀNH HÌNH'],[2.5,'giap','NGƯNG GIÁP']])if(s.age>=at&&!f[key]){f[key]=1;showPhase(text);}
      if(s.age>=2.55&&!f.sword){f.sword=1;for(let i=0;i<(reduced?4:18);i++){const a=hash(i*5+s.id)*Math.PI*2;fxp.add({kind:'wisp',x:s.x+Math.cos(a)*40,y:s.y+Math.sin(a)*20/K,z:60+hash(i)*120,vx:-Math.cos(a)*50,vy:-Math.sin(a)*25/K,vz:0,drag:2,life:0.6,size:1.6});}}
      if(s.age>=3.2&&!f.hien){f.hien=1;showPhase('HIỆN THẾ');flashes.push({x:s.x,y:s.y,age:0,life:0.9,ring:true,big:true});shake=Math.max(shake,reduced?0:6);
        for(let i=0;i<(reduced?4:16);i++){const a=i/16*Math.PI*2;fxp.add({kind:'dust',x:s.x+Math.cos(a)*30,y:s.y+Math.sin(a)*18/K,z:2,vx:Math.cos(a)*120,vy:Math.sin(a)*70/K,life:1.1,size:12});}}
    }
    if(s.state==='falling'&&s.fall>0.95&&!f.burst){f.burst=1;shake=Math.max(shake,reduced?0:3);
      for(let i=0;i<(reduced?6:26);i++){const a=hash(i*3+s.id)*Math.PI*2;fxp.add({kind:'shard',x:s.x+Math.cos(a)*14,y:s.y+Math.sin(a)*8/K,z:40+hash(i)*90,vx:Math.cos(a)*(60+hash(i)*120),vy:Math.sin(a)*(60+hash(i)*120)/K,vz:40+hash(i*5)*120,rot:hash(i)*6,vr:(hash(i*9)-0.5)*20,life:1.8,size:5+hash(i*2)*5});}
      for(let i=0;i<(reduced?3:10);i++)fxp.add({kind:'dust',x:s.x+(hash(i)-0.5)*70,y:s.y+(hash(i+1)-0.5)*40/K,z:2,life:1.2,size:14});}
  }
  let dtFrame=1/60;
  function render(t,dt){
    dtFrame=dt;
    const W=canvas.width,H=canvas.height;
    const zoom=clamp(innerHeight/540,0.8,1.9)*(innerWidth<720?0.95:1);
    cam.zoom=zoom;
    const tx=sim.hero.x,ty=sim.hero.y*K-50;
    cam.x+=(tx-cam.x)*Math.min(1,dt*3.5);cam.y+=(ty-cam.y)*Math.min(1,dt*3.5);
    const halfW=innerWidth/2/zoom,halfH=innerHeight/2/zoom;
    cam.x=clamp(cam.x,halfW,BG.w-halfW);cam.y=clamp(cam.y,halfH,BG.h-halfH);
    shake=Math.max(0,shake-dt*14);
    const sx=(hash(t*60)-0.5)*shake,sy=(hash(t*60+5)-0.5)*shake;
    ctx.setTransform(dpr*zoom,0,0,dpr*zoom,dpr*(innerWidth/2-(cam.x+sx)*zoom),dpr*(innerHeight/2-(cam.y+sy)*zoom));
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(bg,0,0);
    // lửa hồn trong tranh: tăng sáng động và quầng trên đất
    ARENA.fires.forEach(([x,y,s],i)=>drawFire(x,y+4,s*0.9,t,i));
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const [x,y] of ARENA.lanterns){const f=0.85+0.15*Math.sin(t*5+x);const g=ctx.createRadialGradient(x,y,0,x,y,40);g.addColorStop(0,`rgba(255,200,120,${0.22*f})`);g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,40,0,7);ctx.fill();}
    ctx.restore();
    // vệt nước lấp lánh ở suối dưới
    if(!reduced){ctx.save();ctx.globalCompositeOperation='lighter';
      for(let i=0;i<22;i++){const u=(i/22+t*0.03*(1+hash(i)*0.5))%1;const x=60+u*720+hash(i+3)*40,y=930+Math.sin(u*5+i)*30+hash(i)*60;
        ctx.globalAlpha=0.18*Math.sin(Math.PI*((t*0.7+hash(i))%1));ctx.strokeStyle='#d6fff0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+10+hash(i)*10,y+1);ctx.stroke();}
      ctx.restore();}
    drawGround(t);
    // bóng cốt binh
    for(const s of sim.soldiers)paintSoldierShadow(ctx,s);
    // diễn viên theo chiều sâu
    const actors=[{y:sim.hero.y,draw:()=>drawHero(t)},{y:sim.wolf.y,draw:()=>{drawWolf(t);thu.drawEmbedded(ctx,sim,t);ngu.drawEmbedded(ctx,sim,t);}}];
    if(sim.hero.ct)actors.push({y:sim.hero.ct.ay+0.5,draw:()=>ngu.drawCharge(ctx,sim,t)});
    for(const a of ngu.actors(ctx,sim,t))actors.push(a);
    for(const a of trao.actors(ctx,sim,t,timeScale*dt*(hitstop>0||paused?0:1)))actors.push(a);
    for(const a of bao.actors(ctx,sim,t))actors.push(a);
    const glows=[];
    for(const s of sim.soldiers)actors.push({y:s.y,draw:()=>{
      if(s.kind==='f2'){paintBoneVortex(ctx,s,t,false);const info=f2p.draw(ctx,s,{t,dt:timeScale*dt,zoom:cam.zoom,dpr,mode:f2Mode});paintBoneVortex(ctx,s,t,true);f2Glows.push([s,info]);f2Phases(s);}
      else glows.push([s,drawSoldierLit(s,t,dt)]);}});
    const f2Glows=[];
    drawParticles(t,'back');
    thu.drawAim(ctx,sim,t);ngu.drawGround(ctx,sim,t);trao.drawGround(ctx,sim,t);bao.drawGround(ctx,sim,t);
    actors.sort((a,b)=>a.y-b.y).forEach(a=>a.draw());
    thu.drawWorld(ctx,sim,t,dt);thu.drawForming(ctx,sim,heroHand,t);ngu.drawWorld(ctx,sim,t,timeScale*dt*(hitstop>0||paused?0:1));
    updateTrails();drawTrails();
    ctx.save();ctx.globalCompositeOperation='lighter';drawParticles(t,'add');ctx.restore();
    for(const [s,info] of glows)paintSoldierGlow(ctx,s,info,{t});
    trao.drawAdd(ctx,sim,t);bao.drawAdd(ctx,sim,t,timeScale*dt*(paused?0:1));thu.drawAdd(ctx,sim,t);thu.drawFormingGlow(ctx,sim,t);ngu.drawAdd(ctx,sim,t,timeScale*dt*(hitstop>0||paused?0:1));
    for(const [s,info] of f2Glows){paintSummonPillar(ctx,s,t);paintF2Glow(ctx,s,info,t);}
    // hồn hỏa thoát ra khi tan rã
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const so of souls){const k=so.age/so.life;const x=so.x+Math.sin(so.age*3+so.seed)*8,y=so.y*K-(so.z+so.age*46)*0.9;
      const a=Math.sin(Math.PI*Math.min(1,k*1.3))*0.85;const g=ctx.createRadialGradient(x,y,0,x,y,12);g.addColorStop(0,`rgba(220,255,240,${a})`);g.addColorStop(0.35,`rgba(90,235,175,${a*0.6})`);g.addColorStop(1,'rgba(60,200,140,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.fill();
      ctx.strokeStyle=`rgba(120,245,195,${a*0.5})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(so.age*5)*8,y+14,x-Math.sin(so.age*4)*5,y+28);ctx.stroke();}
    // chớp sáng: thức tỉnh và nhát chém
    for(const f of flashes){const k=f.age/f.life;
      if(f.slash!==undefined){const x=f.x,y=f.y*K-f.z;ctx.save();ctx.translate(x,y);ctx.rotate(f.slash+Math.PI*0.5);ctx.globalAlpha=(1-k);
        ctx.beginPath();ctx.ellipse(0,0,30*(0.6+k*0.6),6*(1-k)+1,0,0,7);const g=ctx.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(240,255,248,1)');g.addColorStop(0.5,'rgba(110,240,190,.6)');g.addColorStop(1,'rgba(60,200,150,0)');ctx.fillStyle=g;ctx.fill();ctx.restore();}
      else{const big=f.big?1.8:1;ctx.save();ctx.translate(f.x,f.y*K);ctx.scale(1,0.42);ctx.globalAlpha=(1-k)*0.9;ctx.strokeStyle='#a6f5d3';ctx.lineWidth=3*(1-k)+0.5;ctx.beginPath();ctx.arc(0,0,(20+k*80)*big,0,7);ctx.stroke();
        const g=ctx.createRadialGradient(0,0,0,0,0,70);g.addColorStop(0,`rgba(120,255,200,${0.4*(1-k)})`);g.addColorStop(1,'rgba(120,255,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.fill();ctx.restore();}}
    // hạt hồn trôi
    for(const m of motes){const y=((m.y-t*m.sp)%560+560)%560+300;const x=m.x+Math.sin(t*0.6+m.ph)*14;const a=0.35+0.35*Math.sin(t*2+m.ph);
      const g=ctx.createRadialGradient(x,y,0,x,y,m.r*4);g.addColorStop(0,`rgba(170,255,220,${a})`);g.addColorStop(1,'rgba(120,240,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,m.r*4,0,7);ctx.fill();}
    ctx.restore();
    // sương trôi và tia nắng
    ctx.save();
    for(const m of mist){const x=((m.x+t*m.sp)%(BG.w+m.w*2))-m.w;const g=ctx.createRadialGradient(x,m.y,0,x,m.y,m.w);g.addColorStop(0,`rgba(225,240,230,${m.a})`);g.addColorStop(1,'rgba(225,240,230,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,m.y,m.w,m.w*0.22,0,0,7);ctx.fill();}
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){const x0=900+i*120+Math.sin(t*0.2+i)*20;ctx.beginPath();ctx.moveTo(x0,0);ctx.lineTo(x0+60,0);ctx.lineTo(x0-260,BG.h*0.75);ctx.lineTo(x0-380,BG.h*0.75);ctx.closePath();
      const g=ctx.createLinearGradient(x0,0,x0-300,BG.h*0.75);g.addColorStop(0,`rgba(255,246,210,${0.06+0.02*Math.sin(t*0.5+i)})`);g.addColorStop(1,'rgba(255,246,210,0)');ctx.fillStyle=g;ctx.fill();}
    ctx.restore();
    // cánh hoa
    ctx.save();ctx.fillStyle='rgba(250,248,238,.8)';
    for(const p of petals){const x=(p.x+t*22+Math.sin(t+p.ph)*20)%BG.w,y=(p.y+t*16)%BG.h;ctx.save();ctx.translate(x,y);ctx.rotate(t*2+p.ph);ctx.beginPath();ctx.ellipse(0,0,2.2,1,0,0,7);ctx.fill();ctx.restore();}
    ctx.restore();
    // khung tối (vignette) trong không gian màn hình
    ctx.setTransform(1,0,0,1,0,0);
    const vg=ctx.createRadialGradient(W/2,H*0.55,Math.min(W,H)*0.35,W/2,H/2,Math.max(W,H)*0.75);vg.addColorStop(0,'rgba(6,12,10,0)');vg.addColorStop(1,'rgba(6,12,10,.5)');
    ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  }

  const hpBar=hud.querySelector('[data-hp]'),countEl=hud.querySelector('[data-count]'),summonBtn=hud.querySelector('[data-act=summon]'),cd=summonBtn.querySelector('.cd');
  const bBtn=hud.querySelector('[data-act=bao]'),bLbl=hud.querySelector('[data-bao]'),bCd=bBtn.querySelector('.cd');
  const trBtn=hud.querySelector('[data-act=trao]'),trLbl=hud.querySelector('[data-trao]'),trCd=trBtn.querySelector('.cd');
  const thuBtn=hud.querySelector('[data-act=thu]'),thuLbl=hud.querySelector('[data-thu]'),thuCd=thuBtn.querySelector('.cd');
  const summon2=hud.querySelector('[data-act=summon2]'),count2=hud.querySelector('[data-count2]'),cd2=summon2.querySelector('.cd');
  function updateHUD(){
    const h=sim.hero;
    hpBar.style.width=(h.hp/TUNING.hero.hp*100).toFixed(1)+'%';
    const alive=aliveOf(sim,'f1'),alive2=aliveOf(sim,'f2');
    countEl.textContent=`Cốt binh ${alive}/${TUNING.hero.max}`;
    {const tr=sim.trao;trLbl.textContent=tr?(tr.phase==='hold'?`Nắm${tr.strong?' · Phong Tỏa':tr.stacks?' · ấn '+tr.stacks:''}`:tr.phase==='tremor'?'Địa chấn…':tr.phase==='miss'?'Trượt':'Phá thổ'):h.trCd>0?'Hồi…':'Phá thổ';
      trCd.style.width=((h.trCd??0)/TUNING.tr.cd*100).toFixed(1)+'%';trBtn.setAttribute('aria-disabled',String((h.trCd??0)>0||!!tr));}
    {const b=h.bao,why=baoReady(sim),s=getStatus(sim.wolf,'cotAn'),res=s?markResonance(s):null;
      bLbl.textContent=b?(b.phase==='drag'?'Khiên Cốt · buông để nổ':'Dẫn…'):why==='cd'?'Hồi…':why==='nomark'?'Chưa có ấn':why==='far'?'Ngoài tầm':why==='none'?'—':(res.chan?'Cộng hưởng!':`Ấn ${s.stacks}${s.strong?' · Cường':''}`)+(h.cotDu?` · Cốt Dư ${h.cotDu.n}`:'');
      bBtn.classList.toggle('md-res',why==='ok'&&!!res?.chan);
      bCd.style.width=((h.baoCd??0)/TUNING.bao.cd*100).toFixed(1)+'%';bBtn.setAttribute('aria-disabled',String(why!=='ok'&&!b));}
    if(sim.thuMode!=='md2a'){const th=h.ct,n=th?th.tier:0,T=TUNING.ct;
      thuLbl.textContent=n?`${T.tiers[n-1].name} ${'●'.repeat(n)}${'○'.repeat(3-n)}${th.lock?' · khóa':''}`:h.ctCd>0?'Hồi khí…':'Nhấn · giữ để tụ';
      thuCd.style.width=(h.ctCd/T.tiers[2].cd*100).toFixed(1)+'%';thuBtn.setAttribute('aria-disabled',String(h.ctCd>0||!!h.cast));}
    else{const th=h.thu,n=th?.phase==='charge'?th.tier:0;thuLbl.textContent=n?`Tụ ${'●'.repeat(n)}${'○'.repeat(3-n)}${th.lock?' · khóa':''}`:h.thuCd>0?'Hồi khí…':'Giữ để tụ ●○○';
      thuCd.style.width=(h.thuCd/TUNING.thu.cooldownFull*100).toFixed(1)+'%';thuBtn.setAttribute('aria-disabled',String(h.thuCd>0||!!h.cast));}
    count2.textContent=`F2 ${alive2}/${TUNING.f2.max}`;cd2.style.width=(h.cooldown2/TUNING.f2.cooldown*100).toFixed(1)+'%';
    summon2.setAttribute('aria-disabled',String(h.cooldown2>0||alive2>=TUNING.f2.max||!!h.cast));
    cd.style.width=(h.cooldown/TUNING.hero.cooldown*100).toFixed(1)+'%';
    summonBtn.setAttribute('aria-disabled',String(h.cooldown>0||alive>=TUNING.hero.max||!!h.cast));
  }

  // giao diện kiểm thử (Playwright)
  globalThis.__md1={sim,stats,cam,trao:()=>{traoPress=true;},bao:{press:()=>{baoHeld=true;baoPress=true;},release:()=>{baoHeld=false;},mode:m=>{if((m==='f2')!==(sim.baoMode==='f2'))toggleBaoMode();}},traoMode:m=>toggleTrao(Math.max(0,TRAO.findIndex(([k])=>k===m))),ctEvent:e=>ngu.onEvent(e,sim),art:{set:on=>{if(ctArt.on!==on)toggleArt();},ok:ctArt.ok},thu:{press:()=>{thuHeld=true;thuLatch=true;thuPress=true;},release:()=>{thuHeld=false;},mode:m=>{if(m!==sim.thuMode)toggleThu();},aim:p=>{aimScreen=null;aimWorld=p;aimAt=p?performance.now()+1e9:0;}},setF2Mode:m=>{f2Mode=m;hud.querySelector('[data-f2mode]').textContent=m==='md1e'?'MD1e':'MD1d';},f2:{triangles:f2p.triangles,vertices:f2p.vertices,ok:f2p.ok},summon:()=>{pending.summon=true;},summon2:()=>{pending.summon2=true;},dismiss:()=>{pending.dismiss=true;},
    setSlow:v=>{timeScale=v;},setHero:k=>setHero(k),setCast:m=>{castMode=m;hud.querySelector('[data-cast]').textContent=m==='moi'?'Mới':'Cũ';},castState:()=>castAnim&&{t:sim.t-castAnim.t0,phase:castPhase()},toScreen:(x,y,z=0)=>({x:(x-cam.x)*cam.zoom+innerWidth/2,y:(y*K-z*0.9-cam.y)*cam.zoom+innerHeight/2}),pause:v=>{paused=v;},move:p=>{goto=p;}};
  requestAnimationFrame(t=>{last=t;requestAnimationFrame(frame);});
}
