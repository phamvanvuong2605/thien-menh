// MD1 · Bạch Cốt Khai Sinh — bài thử độc lập tại ?md=1. Chỉ dùng bộ nhớ.
import {K,project,SUMMON,clamp,hash,vec} from '../../game/ma-dao/bone-rig.js';
import {createSim,step,castSummon,dismissAll,summonPoint,ARENA,TUNING,DT} from '../../game/ma-dao/md1-sim.js';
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
  .md-help{position:absolute;right:16px;top:14px;max-width:300px;padding:8px 12px;background:var(--fog);border-radius:4px;font-size:12px;line-height:1.55;color:#cbd8d1;pointer-events:auto}
  .md-help a{color:var(--gold)}
  .md-phase{position:absolute;left:50%;top:18%;transform:translateX(-50%);font:600 28px 'Noto Serif MD',serif;letter-spacing:.3em;color:var(--bone);text-shadow:0 0 18px rgba(80,230,170,.65),0 2px 3px #000;opacity:0;transition:opacity .35s}
  .md-load{position:fixed;inset:0;display:grid;place-items:center;font:600 18px 'Noto Serif MD',serif;color:var(--bone);background:var(--ink)}
  @media (max-width:720px){.md-help{display:none}.md-title b{font-size:16px}.md-skill{min-width:96px;padding:8px 9px}.md-vital{width:150px;bottom:84px}}
  `;
  document.head.append(style);
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-label','Cảnh U Cốt Lâm: Bạch Cốt Đạo Nhân, cốt binh và Thanh Lang');
  const hud=document.createElement('div');hud.className='md-hud';
  hud.innerHTML=`
   <div class="md-title"><b>U Cốt Lâm · Bạch Cốt Khai Sinh</b><small>Bài thử Ma đạo MD1 · chỉ dùng bộ nhớ, không ghi vào tiến trình</small></div>
   <div class="md-help" role="note">Lướt: WASD, phím mũi tên hoặc chạm vào mặt đất.<br>1: Khởi Cốt (tối đa 3 cốt binh) · 2: Tán Cốt<br>T: chậm ×0,25 · P: tạm dừng · H: đổi tạo hình<br><a href="/">Về Thiên Mệnh</a></div>
   <div class="md-phase" aria-live="polite"></div>
   <div class="md-vital"><span>Bạch Cốt Đạo Nhân</span><div class="md-bar"><i data-hp></i></div></div>
   <div class="md-skills">
     <button class="md-skill" data-act="summon"><kbd>1</kbd>Khởi Cốt<small data-count>Cốt binh 0/3</small><i class="cd"></i></button>
     <button class="md-skill" data-act="dismiss"><kbd>2</kbd>Tán Cốt<small>Thu hồi âm khí</small></button>
     <button class="md-skill" data-act="slow"><kbd>T</kbd>Chậm<small data-slow>×1</small></button>
     <button class="md-skill" data-act="hero"><kbd>H</kbd>Tạo hình<small data-hero>P1</small></button>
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
    load('/assets/grove/wolf-benchmark.webp'),load('/assets/grove/wolf-attacks.webp'),load('/assets/grove/wolf-life.webp'),...HERO_ORDER.map(k=>load(HEROES[k].img))]);
  loading.remove();
  // viền sáng ngọc cho Đạo Nhân (silhouette tô màu một lần)
  // thu nhỏ trước theo từng nửa để tránh răng cưa khi vẽ theo dải
  const PRE=0.8;
  const prescale=hero=>{let src=hero,w=hero.width,h=hero.height;while(w*0.5>hero.width*PRE){const c=document.createElement('canvas');c.width=Math.round(w*0.5);c.height=Math.round(h*0.5);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);src=c;w=c.width;h=c.height;}
    const c=document.createElement('canvas');c.width=Math.round(hero.width*PRE);c.height=Math.round(hero.height*PRE);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);return c;};
  const silhouette=img=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#7cf0c4';x.fillRect(0,0,c.width,c.height);return c;};
  HERO_ORDER.forEach((k,i)=>{const V=HEROES[k];V.pre=prescale(heroImgs[i]);V.rim=silhouette(V.pre);});
  let heroKey=HEROES[params.get('hero')]?params.get('hero'):'p1';
  const setHero=k=>{heroKey=k;hud.querySelector('[data-hero]').textContent=HEROES[k].name;};
  setHero(heroKey);
  const heroLayer={c:document.createElement('canvas')};heroLayer.x=heroLayer.c.getContext('2d');
  const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');const d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);return c;})();
  const wolfWhite=[wolfRun,wolfAtk,wolfLife].map(img=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#eafff4';x.fillRect(0,0,c.width,c.height);return c;});

  const sim=createSim(Number(params.get('seed')||1));
  const fxp=new Particles();
  const seals=[],cracks=[],flashes=[],trails=new Map(),souls=[];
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
    if(k==='t'){toggleSlow();}
    if(k==='p'){paused=!paused;}
    if(k==='h'){setHero(HERO_ORDER[(HERO_ORDER.indexOf(heroKey)+1)%HERO_ORDER.length]);}
    if(k==='escape'){location.href='/';}
  });
  addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  addEventListener('blur',()=>keys.clear());
  const toggleSlow=()=>{timeScale=timeScale<1?1:0.25;hud.querySelector('[data-slow]').textContent=timeScale<1?'×0,25':'×1';};
  hud.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{
    const a=b.dataset.act;if(a==='summon')pending.summon=true;if(a==='dismiss')pending.dismiss=true;if(a==='slow')toggleSlow();if(a==='hero')setHero(HERO_ORDER[(HERO_ORDER.indexOf(heroKey)+1)%HERO_ORDER.length]);b.blur();}));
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
    const sold=e.id?sim.soldiers.find(s=>s.id===e.id):null;
    switch(e.type){
      case 'cast':
        seals.push({x:e.at.x,y:e.at.y,age:0,life:SUMMON.total+1.4,pending:true});
        for(let i=0;i<(reduced?6:22);i++){const a=hash(i*3+sim.t)*Math.PI*2;
          fxp.add({kind:'ink',x:sim.hero.x+Math.cos(a)*10,y:sim.hero.y+Math.sin(a)*6/K,z:40+hash(i)*60,tx:e.at.x,ty:e.at.y,life:0.55+hash(i+1)*0.35,seed:i+sim.t,from:{x:sim.hero.x,y:sim.hero.y}});}
        break;
      case 'summon':showPhase('KHỞI CỐT');
        for(let i=0;i<(reduced?10:40);i++){const a=hash(i+e.id*40)*Math.PI*2,r=60+hash(i*5)*70;
          fxp.add({kind:'gather',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r/K*0.6,z:hash(i*2)*50,cx:e.x,cy:e.y,a,r,life:SUMMON.gather+0.15,seed:i});}
        cracks.push(makeCracks(e.x,e.y,e.id));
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
        hitstop=reduced?0:0.055;shake=Math.max(shake,reduced?0:2.4);
        const z=36;flashes.push({x:e.x,y:e.y,age:0,life:0.32,slash:e.dir,z});
        for(let i=0;i<(reduced?3:9);i++){const a=e.dir+(hash(i+sim.t*13)-0.5)*1.9;
          fxp.add({kind:'shard',x:e.x,y:e.y,z:z+hash(i)*20,vx:Math.cos(a)*(120+hash(i*7)*160),vy:Math.sin(a)*(120+hash(i*7)*160)/K,vz:60+hash(i*3)*140,rot:hash(i)*6,vr:(hash(i*9)-0.5)*30,life:0.9+hash(i)*0.4,size:4+hash(i*2)*4});}
        for(let i=0;i<(reduced?3:12);i++){const a=e.dir+(hash(i*5+sim.t)-0.5)*2.4;fxp.add({kind:'wisp',x:e.x,y:e.y,z:z,vx:Math.cos(a)*130,vy:Math.sin(a)*130/K,vz:(hash(i)-0.3)*80,drag:4,life:0.5,size:1.4});}
        break;}
      case 'bite':
        shake=Math.max(shake,reduced?0:e.hero?3:1.5);
        for(let i=0;i<(reduced?2:7);i++)fxp.add({kind:'chip',x:e.x,y:e.y,z:50+hash(i)*20,vx:(hash(i+sim.t)-0.5)*160,vy:(hash(i*2+sim.t)-0.5)*160/K,vz:80+hash(i*3)*80,rot:0,vr:20,life:0.9,size:1.6});
        break;
      case 'collapse':{
        if(e.why!=='dismiss')showPhase('TÁN CỐT');else showPhase('TÁN CỐT');
        const s=sold;
        const head=s?.pieces?.find(p=>p.kind==='skull')?.pts[1]??{x:e.x,y:e.y,z:110};
        const core=s?.pieces?.find(p=>p.kind==='ribs')?.pts[0]??{x:e.x,y:e.y,z:90};
        souls.push({x:core.x,y:core.y,z:core.z-10,age:0,life:2.4,seed:e.id});
        for(let i=0;i<(reduced?4:16);i++)fxp.add({kind:'smoke',x:head.x+(hash(i)-0.5)*8,y:head.y,z:head.z,vx:(hash(i+3)-0.5)*20,vy:0,vz:20+hash(i*5)*30,drag:1.2,life:1.2+hash(i)*0.8,size:4+hash(i*2)*5});
        setTimeout(()=>{for(let i=0;i<(reduced?2:8);i++)fxp.add({kind:'dust',x:e.x+(hash(i)-0.5)*40,y:e.y+(hash(i+1)-0.5)*30/K,z:2,life:0.9,size:10+hash(i)*6});},450);
        break;}
      case 'wolfDown':for(let i=0;i<(reduced?4:18);i++){const a=hash(i)*Math.PI*2;fxp.add({kind:'wisp',x:e.x,y:e.y,z:30,vx:Math.cos(a)*30,vy:Math.sin(a)*30/K,vz:40+hash(i)*40,drag:1.5,life:1.4,size:1.6});}break;
      case 'wolfBack':for(let i=0;i<(reduced?4:16);i++)fxp.add({kind:'smoke',x:e.x+(hash(i)-0.5)*50,y:e.y+(hash(i+2)-0.5)*20/K,z:4,vx:0,vy:0,vz:24,drag:1,life:1.3,size:8});break;
      case 'step':if(!reduced)fxp.add({kind:'dust',x:e.x,y:e.y,z:1,life:0.45,size:4});break;
    }
  }
  function makeCracks(x,y,seed){
    const lines=[];
    for(let i=0;i<7;i++){const a=i/7*Math.PI*2+hash(seed+i)*0.5;let px=0,py=0;const pts=[[0,0]];const n=3+Math.floor(hash(seed*3+i)*3);
      for(let k=0;k<n;k++){const aa=a+(hash(seed+i*7+k)-0.5)*0.9;const l=3+hash(seed+k+i)*5;px+=Math.cos(aa)*l;py+=Math.sin(aa)*l*0.55;pts.push([px,py]);}
      lines.push(pts);}
    return {x,y,age:0,life:SUMMON.total+1.2,lines};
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
      const R=48;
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
  function drawHero(t){
    const h=sim.hero;
    const gx=h.x,gy=h.y*K;
    const hover=6+Math.sin(t*1.6)*2.4+(h.cast?6*Math.sin(Math.PI*clamp(h.cast.t/TUNING.hero.castTime,0,1)):0);
    const HERO=HEROES[heroKey],heroImg=HERO.pre,rim=HERO.rim;
    const sc=HERO.scale,mirror=h.facing>0?-1:1;
    // bóng: lõi tiếp xúc + bóng đổ theo nắng
    ctx.save();
    const sg=(x,y,rx,ry,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(20,27,18,${a})`);g.addColorStop(1,'rgba(20,27,18,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,7);ctx.fill();ctx.restore();};
    // bóng tiếp xúc dưới từng bàn chân (mờ hơn khi lướt cao), bóng chung và bóng đổ theo nắng
    const lift=clamp(1-(hover-4)/14,0.45,1);
    for(const [fx,fy] of HERO.feet)sg(gx+(fx-HERO.ax)*sc*mirror,gy+(fy-HERO.ay)*sc+1,13,4.5,0.5*lift);
    sg(gx-2,gy+1,34,10,0.3);sg(gx+SHADOW.x*60,gy+SHADOW.y*30,54,14,0.2);
    ctx.restore();
    // âm khí dưới chân
    ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createRadialGradient(gx,gy,0,gx,gy,40);g.addColorStop(0,'rgba(80,220,160,.16)');g.addColorStop(1,'rgba(80,220,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(gx,gy,40,14,0,0,7);ctx.fill();ctx.restore();
    // thân: biến dạng theo hàng trên lớp riêng (không vệt nối), rồi chiếu sáng trên lớp
    const W=heroImg.width,H=heroImg.height,M=40,rows=3;
    const lean=clamp(-h.vx/TUNING.hero.speed,-1,1);
    const L=heroLayer;if(L.c.width!==W+M*2){L.c.width=W+M*2;L.c.height=H;}
    const lx=L.x;lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,W+M*2,H);
    for(let pass=0;pass<(HERO.boost?2:1);pass++){lx.globalAlpha=pass?0.55:1;
      for(let y0=0;y0<H;y0+=rows){
        const q=y0/H,low=clamp((q-0.45)/0.55,0,1),hair=clamp((0.42-q)/0.3,0,1)*clamp(q/0.08,0,1);
        const wind=Math.sin(t*1.5-q*4.2)*(low**1.6*9+hair*3)+Math.sin(t*2.7-q*7)*low**2*3;
        const drag=lean*mirror*(low**1.5*26+hair*10);
        const breathe=q<0.45?Math.sin(t*1.7)*0.6*(0.45-q):0;
        const hh=Math.min(rows,H-y0);
        lx.drawImage(heroImg,0,y0,W,hh,M+(wind+drag)*PRE*0.36/sc,y0-breathe*PRE*0.36/sc,W,hh);
      }}
    lx.globalAlpha=1;lx.globalCompositeOperation='source-atop';
    // nắng ấm phía trên phải, ngọc hắt từ hồn hỏa tay trái, đất tối dần dưới chân
    let lg=lx.createLinearGradient(W+M*2,0,0,H*0.8);lg.addColorStop(0,'rgba(255,238,200,.16)');lg.addColorStop(0.55,'rgba(255,238,200,0)');lg.addColorStop(1,'rgba(20,40,36,.22)');lx.fillStyle=lg;lx.fillRect(0,0,W+M*2,H);
    const ox=M+HERO.off[0]*PRE,oy=HERO.off[1]*PRE,glowR=(h.cast?220:150)*PRE;
    lg=lx.createRadialGradient(ox,oy,0,ox,oy,glowR);lg.addColorStop(0,`rgba(120,255,205,${h.cast?0.5:0.32})`);lg.addColorStop(1,'rgba(120,255,205,0)');lx.fillStyle=lg;lx.fillRect(0,0,W+M*2,H);
    lg=lx.createLinearGradient(0,H*0.78,0,H);lg.addColorStop(0,'rgba(36,32,20,0)');lg.addColorStop(1,'rgba(36,32,20,.38)');lx.fillStyle=lg;lx.fillRect(0,0,W+M*2,H);
    lx.globalCompositeOperation='source-over';
    ctx.save();ctx.translate(gx,gy-hover);ctx.scale(sc*mirror/PRE,sc/PRE);
    ctx.drawImage(L.c,-HERO.ax*PRE-M,-HERO.ay*PRE);
    ctx.restore();
    // kiếm xương trong tay (chỉ khi tranh không có kiếm)
    if(HERO.sword){
    const handX=gx+(HERO.hand[0]-HERO.ax)*sc*mirror,handY=gy-hover+(HERO.hand[1]-HERO.ay)*sc;
    let ang=mirror>0?2.35:0.79; // mũi kiếm chúc xuống trước
    let len=72;
    if(h.cast){const k=Math.sin(Math.PI*clamp(h.cast.t/TUNING.hero.castTime,0,1));const at=h.cast.at;const ta=Math.atan2(at.y*K-handY,at.x-handX);ang=ang+(ta-ang)*k*0.9-0.5*k*mirror;}
    const tip={x:handX+Math.cos(ang)*len,y:handY+Math.sin(ang)*len};
    drawBoneBlade(ctx,{x:handX,y:handY},tip,5.2,palette(0,0.6),0.55+(h.cast?0.45:0),-mirror*0.5);
    heroSword.tip=tip;
    }
    // ngọn hồn hỏa ở bàn tay kia
    const oX=gx+(HERO.off[0]-HERO.ax)*sc*mirror,oY=gy-hover+(HERO.off[1]-HERO.ay)*sc;
    ctx.save();ctx.globalCompositeOperation='lighter';
    const r=9+(h.cast?10:0)+Math.sin(t*8)*1.5;const gg=ctx.createRadialGradient(oX,oY,0,oX,oY,r);gg.addColorStop(0,'rgba(210,255,235,.9)');gg.addColorStop(0.3,'rgba(90,240,180,.5)');gg.addColorStop(1,'rgba(60,200,140,0)');
    ctx.fillStyle=gg;ctx.beginPath();ctx.arc(oX,oY,r,0,7);ctx.fill();ctx.restore();
    if(h.hurt>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=h.hurt*0.6;ctx.translate(gx,gy-hover);ctx.scale(sc*mirror/PRE,sc/PRE);ctx.drawImage(rim,-HERO.ax*PRE,-HERO.ay*PRE);ctx.restore();}
  }

  // ---------- Thanh Lang ----------
  function drawWolf(t){
    const w=sim.wolf;
    let img=0,frame=0;
    if(w.state==='dead'){img=2;frame=w.st<0.22?6:7;}
    else if(w.state==='hurt'){img=2;frame=4;}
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
    const lift=w.state==='leap'?Math.sin(Math.PI*clamp(w.st/TUNING.wolf.leap,0,1))*26:0;
    ctx.save();ctx.globalAlpha=alpha*0.3;ctx.fillStyle='#141b12';ctx.beginPath();ctx.ellipse(gx,gy+2,44-lift*0.4,10,0,0,7);ctx.fill();ctx.restore();
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(gx,gy-lift);ctx.scale(WOLF.scale*mirror,WOLF.scale);
    const [fw,fh]=WOLF.frame;
    ctx.drawImage(atlas,frame*fw,0,fw,fh,-WOLF.ax,-WOLF.ay,fw,fh);
    if(w.flash>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=alpha*w.flash/0.16*0.32;ctx.drawImage(wolfWhite[img],frame*fw,0,fw,fh,-WOLF.ax,-WOLF.ay,fw,fh);}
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

  function render(t,dt){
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
    const actors=[{y:sim.hero.y,draw:()=>drawHero(t)},{y:sim.wolf.y,draw:()=>drawWolf(t)}];
    const glows=[];
    for(const s of sim.soldiers)actors.push({y:s.y,draw:()=>{glows.push([s,drawSoldierLit(s,t,dt)]);}});
    drawParticles(t,'back');
    actors.sort((a,b)=>a.y-b.y).forEach(a=>a.draw());
    updateTrails();drawTrails();
    ctx.save();ctx.globalCompositeOperation='lighter';drawParticles(t,'add');ctx.restore();
    for(const [s,info] of glows)paintSoldierGlow(ctx,s,info,{t});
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
      else{ctx.save();ctx.translate(f.x,f.y*K);ctx.scale(1,0.42);ctx.globalAlpha=(1-k)*0.9;ctx.strokeStyle='#a6f5d3';ctx.lineWidth=3*(1-k)+0.5;ctx.beginPath();ctx.arc(0,0,20+k*80,0,7);ctx.stroke();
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
  function updateHUD(){
    const h=sim.hero;
    hpBar.style.width=(h.hp/TUNING.hero.hp*100).toFixed(1)+'%';
    const alive=sim.soldiers.filter(s=>!['falling','gone'].includes(s.state)).length;
    countEl.textContent=`Cốt binh ${alive}/${TUNING.hero.max}`;
    cd.style.width=(h.cooldown/TUNING.hero.cooldown*100).toFixed(1)+'%';
    summonBtn.setAttribute('aria-disabled',String(h.cooldown>0||alive>=TUNING.hero.max||!!h.cast));
  }

  // giao diện kiểm thử (Playwright)
  globalThis.__md1={sim,stats,cam,summon:()=>{pending.summon=true;},dismiss:()=>{pending.dismiss=true;},
    setSlow:v=>{timeScale=v;},setHero:k=>setHero(k),toScreen:(x,y,z=0)=>({x:(x-cam.x)*cam.zoom+innerWidth/2,y:(y*K-z*0.9-cam.y)*cam.zoom+innerHeight/2}),pause:v=>{paused=v;},move:p=>{goto=p;}};
  requestAnimationFrame(t=>{last=t;requestAnimationFrame(frame);});
}
