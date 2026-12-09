// Điều phối chính của nguyên mẫu Tây Lĩnh Vạn Trượng.
// Tuyệt đối không ghi vào bất kỳ kho lưu nào của trình duyệt.
import {WORLD} from '../../game/tay-linh/geometry.js';
import {LANDMARKS} from '../../game/tay-linh/landmarks.js';
import {generateMountainLights} from '../../game/tay-linh/lights.js';
import {mistDensityAt,mistLevelLabel,mistStateAt} from '../../game/tay-linh/mist-model.js';
import {currentHour,parseLabParams} from '../../game/tay-linh/params.js';
import {readBrowserCompletedCount} from '../../game/tay-linh/save-reader.js';
import {CAPTIONS,introEnd} from '../../game/tay-linh/camera.js';
import {skyPaletteAt} from '../../game/tay-linh/sky.js';
import {loadImages} from './assets.js';
import {createAudio} from './audio.js';
import {createIntro} from './intro-controller.js';
import {createScene} from './scene.js';

const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ORDERED=[...LANDMARKS].reverse(); // Từ đỉnh xuống chân để thứ tự Tab tự nhiên trên màn hình.

function formatHour(h) {
  const total=Math.floor(((h%24)+24)%24*60);
  const hh=String(Math.floor(total/60)).padStart(2,'0');
  const mm=String(total%60).padStart(2,'0');
  return `${hh}:${mm}`;
}

async function boot() {
  const root=$('tl'),canvas=$('mountain'),pinsHost=$('pins'),railList=$('rail').querySelector('ol');
  const badge=$('badge'),card=$('card'),cardThumb=$('card-thumb'),cardElev=$('card-elev');
  const cardTitle=$('card-title'),cardStory=$('card-story'),cardMist=$('card-mist');
  const introEl=$('intro'),captionEl=$('caption'),titleCard=$('title-card'),skipBtn=$('skip');
  const hintEl=$('hint'),noteEl=$('note'),liveEl=$('live'),loadingEl=$('loading');
  const lightBtn=document.querySelector('[data-toggle="light"]');
  const reducedBtn=document.querySelector('[data-toggle="reduced"]');
  const soundBtn=document.querySelector('[data-toggle="sound"]');
  const replayBtn=document.querySelector('[data-action="replay"]');

  const params=parseLabParams(window.location.search,new Date());
  const saveResult=params.denOverride===null?readBrowserCompletedCount():{count:params.denOverride,status:'override'};
  const completedCount=saveResult.count;
  const lights=generateMountainLights(completedCount);

  const reducedMedia=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
  let osReduced=Boolean(reducedMedia?.matches);
  let userReduced=params.reduced?true:null;
  let lightMode=params.light;
  let hour=params.hour;
  let palette=skyPaletteAt(hour);
  let mist=mistStateAt(hour);

  const isReduced=()=>userReduced!==null?userReduced:osReduced;

  let images;
  try{
    images=await loadImages();
  }catch(err){
    loadingEl.querySelector('p').textContent='Không tải được hình ảnh Tây Lĩnh.';
    throw err;
  }

  const scene=createScene(canvas,images);
  const audio=createAudio();
  const intro=createIntro({reduced:isReduced()});

  const state={
    mode:'loading', // 'intro' | 'explore'
    camY:introEnd().y,
    targetY:introEnd().y,
    velocityY:0,
    zoom:1,
    activeId:null,
    seen:new Set(),
    interacted:false,
    rafId:0,
    lastTs:0,
    simTime:0,
    hiddenPaused:false,
    frameDeltas:[],
    lastPinFocus:null,
    lastCaptionIdx:-1
  };

  // ---------- Đồng bộ giao diện cài đặt (chỉ trong bộ nhớ RAM) ----------
  function syncModeUI() {
    const red=isReduced();
    root.dataset.light=String(lightMode);
    root.dataset.reduced=String(red);
    lightBtn.setAttribute('aria-pressed',String(lightMode));
    reducedBtn.setAttribute('aria-pressed',String(red));
    scene.setMode({light:lightMode,reduced:red});
    scene.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1);
  }
  function updateTimeUI() {
    palette=skyPaletteAt(hour);
    mist=mistStateAt(hour);
    scene.setHour(hour);
    const lightNote=completedCount>0?` · ${lights.length} đốm sáng`:'';
    badge.innerHTML=`<b>${palette.phaseLabel}</b> · ${formatHour(hour)}${lightNote}`;
    noteEl.textContent=mist.behaviorNote;
    if(state.activeId){
      const l=LANDMARKS.find(item=>item.id===state.activeId);
      if(l)updateCardMist(l);
    }
  }
  function updateCardMist(l) {
    const d=mistDensityAt(mist,l.y);
    cardMist.textContent=`${mistLevelLabel(d)} · ${mist.behaviorNote}`;
  }

  // ---------- Dựng 6 điểm mốc & thước cao độ ----------
  const pinMap=new Map();
  const railMap=new Map();
  for(const l of ORDERED){
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='pin';
    btn.dataset.id=l.id;
    btn.dataset.near='false';
    btn.dataset.side='right';
    btn.dataset.seen='false';
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label',`${l.name} (${l.elevation})`);
    btn.innerHTML=`<span class="dot" aria-hidden="true"></span><span class="label">${l.name}</span>`;
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      openLandmark(l.id,true);
    });
    btn.addEventListener('focus',()=>{
      if(state.mode==='explore'){
        state.targetY=clamp(l.y,.08,.94);
        if(isReduced())state.camY=state.targetY;
      }
    });
    pinsHost.appendChild(btn);
    pinMap.set(l.id,btn);

    const li=document.createElement('li');
    li.style.top=`${clamp((l.y-.06)/.90,0,1)*100}%`;
    const rb=document.createElement('button');
    rb.type='button';
    rb.dataset.id=l.id;
    rb.setAttribute('aria-label',`Đi tới ${l.name}`);
    rb.innerHTML=`<span class="tip">${l.name}</span>`;
    rb.addEventListener('click',()=>openLandmark(l.id,true));
    li.appendChild(rb);
    railList.appendChild(li);
    railMap.set(l.id,rb);
  }

  // ---------- Thẻ kể chuyện ----------
  function openLandmark(id,focusHeading=false) {
    const l=LANDMARKS.find(item=>item.id===id);
    if(!l)return;
    if(state.mode==='intro')finishIntro(true);
    state.activeId=id;
    state.seen.add(id);
    state.interacted=true;
    hintEl.hidden=true;
    const isNarrow=window.innerWidth<=720;
    // Trên màn hình dọc, kéo camera thấp hơn một chút để điểm nằm ở nửa trên, không bị thẻ che.
    state.targetY=clamp(l.y+(isNarrow?.055:0),.08,.94);
    if(isReduced())state.camY=state.targetY;
    state.velocityY=0;

    cardThumb.style.backgroundImage=`url("${l.art.src}")`;
    cardThumb.style.backgroundSize=l.art.size;
    cardThumb.style.backgroundPosition=l.art.pos;
    cardElev.textContent=l.elevation;
    cardTitle.textContent=l.name;
    cardStory.textContent=l.story;
    updateCardMist(l);

    for(const [pid,btn] of pinMap){
      btn.setAttribute('aria-expanded',String(pid===id));
      if(state.seen.has(pid))btn.dataset.seen='true';
    }
    card.hidden=false;
    root.dataset.card='true';
    liveEl.textContent=`${l.name}. ${l.story}`;
    if(focusHeading)cardTitle.focus({preventScroll:true});
  }
  function closeCard(returnFocus=false) {
    if(!state.activeId)return;
    const prevId=state.activeId;
    state.activeId=null;
    card.hidden=true;
    root.dataset.card='false';
    for(const btn of pinMap.values())btn.setAttribute('aria-expanded','false');
    if(returnFocus){
      const pin=pinMap.get(prevId);
      if(pin)pin.focus({preventScroll:true});
    }
  }
  function stepLandmark(delta) {
    // LANDMARKS xếp từ chân núi (0) lên đỉnh (5).
    const idx=LANDMARKS.findIndex(l=>l.id===state.activeId);
    const nextIdx=idx<0?0:(idx+delta+LANDMARKS.length)%LANDMARKS.length;
    openLandmark(LANDMARKS[nextIdx].id,true);
  }
  document.querySelector('[data-card="prev"]').addEventListener('click',()=>stepLandmark(-1));
  document.querySelector('[data-card="next"]').addEventListener('click',()=>stepLandmark(1));
  document.querySelector('[data-card="close"]').addEventListener('click',()=>closeCard(true));

  // ---------- Mở đầu điện ảnh ----------
  function startIntro() {
    closeCard(false);
    state.mode='intro';
    state.lastCaptionIdx=-1;
    root.dataset.state='intro';
    root.dataset.intro='true';
    introEl.hidden=false;
    hintEl.hidden=true;
    noteEl.hidden=true;
    titleCard.style.opacity='0';
    captionEl.style.opacity='0';
    captionEl.textContent='';
    intro.start(isReduced());
    const s=intro.sample();
    state.camY=s.y;state.targetY=s.y;state.zoom=s.zoom;
    scene.setFade(s.fade);
    liveEl.textContent='Bắt đầu mở đầu Tây Lĩnh. Nhấn Esc, phím cách hoặc chạm để bỏ qua.';
  }
  function finishIntro(skipped=false) {
    if(state.mode==='explore')return;
    intro.skip();
    state.mode='explore';
    const end=introEnd();
    state.camY=end.y;
    state.targetY=end.y;
    state.velocityY=0;
    state.zoom=1;
    scene.setFade(0);
    root.dataset.state='explore';
    root.dataset.intro='false';
    introEl.hidden=true;
    noteEl.hidden=false;
    if(!state.interacted)hintEl.hidden=false;
    liveEl.textContent=skipped?'Đã bỏ qua mở đầu. Có thể cuộn, kéo hoặc dùng phím mũi tên để khám phá Tây Lĩnh.':'Mở đầu kết thúc tại đỉnh Tây Lĩnh. Có thể khám phá ngọn núi.';
  }

  let skipLock=0;
  function handleIntroSkip(e) {
    if(state.mode!=='intro')return;
    const now=performance.now();
    if(now-skipLock<120)return;
    skipLock=now;
    if(e){e.preventDefault();e.stopPropagation();}
    finishIntro(true);
  }
  introEl.addEventListener('click',handleIntroSkip);
  introEl.addEventListener('touchstart',handleIntroSkip,{passive:false});
  skipBtn.addEventListener('click',handleIntroSkip);

  // ---------- Nút điều khiển ----------
  lightBtn.addEventListener('click',()=>{
    lightMode=!lightMode;
    syncModeUI();
    liveEl.textContent=lightMode?'Đã bật đồ họa Nhẹ.':'Đã chuyển đồ họa Đầy đủ.';
  });
  reducedBtn.addEventListener('click',()=>{
    userReduced=!isReduced();
    syncModeUI();
    liveEl.textContent=isReduced()?'Đã bật giảm chuyển động.':'Đã tắt giảm chuyển động.';
  });
  soundBtn.addEventListener('click',async()=>{
    try{
      if(audio.active){
        audio.disable();
        soundBtn.setAttribute('aria-pressed','false');
        liveEl.textContent='Đã tắt âm thanh.';
      }else{
        await audio.enable();
        audio.setHeight(state.camY);
        soundBtn.setAttribute('aria-pressed','true');
        liveEl.textContent='Đã bật âm thanh gió và nước.';
      }
    }catch{
      soundBtn.setAttribute('aria-pressed','false');
    }
  });
  replayBtn.addEventListener('click',()=>startIntro());

  if(reducedMedia){
    const onReducedChange=e=>{
      osReduced=e.matches;
      if(userReduced===null)syncModeUI();
    };
    if(reducedMedia.addEventListener)reducedMedia.addEventListener('change',onReducedChange);
    else if(reducedMedia.addListener)reducedMedia.addListener(onReducedChange);
  }

  // ---------- Tương tác khám phá: Chuột, cảm ứng, bàn phím ----------
  const minY=.08,maxY=.94;
  function nudge(delta) {
    if(state.mode!=='explore')return;
    state.interacted=true;
    hintEl.hidden=true;
    state.targetY=clamp(state.targetY+delta,minY,maxY);
    if(isReduced())state.camY=state.targetY;
  }

  canvas.addEventListener('wheel',e=>{
    if(state.mode!=='explore')return;
    e.preventDefault();
    const scale=e.deltaMode===1?24:e.deltaMode===2?240:1;
    nudge(e.deltaY*scale*.00038);
  },{passive:false});

  let drag=null;
  function dragStart(clientY,id) {
    if(state.mode!=='explore')return;
    drag={id,y:clientY,lastY:clientY,lastT:performance.now(),moved:false};
    state.velocityY=0;
    root.dataset.dragging='true';
  }
  function dragMove(clientY) {
    if(!drag||state.mode!=='explore')return;
    const dy=clientY-drag.lastY;
    if(Math.abs(clientY-drag.y)>4)drag.moved=true;
    const scale=Math.max(.5,scene.state.k);
    const delta=-dy/(WORLD.height*scale);
    state.targetY=clamp(state.targetY+delta,minY,maxY);
    state.camY=state.targetY;
    const now=performance.now(),dt=Math.max(8,now-drag.lastT);
    state.velocityY=isReduced()?0:(delta/dt)*16;
    drag.lastY=clientY;drag.lastT=now;
    if(drag.moved){state.interacted=true;hintEl.hidden=true;}
  }
  function dragEnd() {
    if(!drag)return;
    drag=null;
    root.dataset.dragging='false';
  }

  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch')return; // Cảm ứng xử lý riêng qua touch events để tương thích rộng.
    if(e.button!==0)return;
    canvas.setPointerCapture?.(e.pointerId);
    dragStart(e.clientY,e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    if(drag&&drag.id===e.pointerId)dragMove(e.clientY);
  });
  canvas.addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId)dragEnd();});
  canvas.addEventListener('pointercancel',dragEnd);

  canvas.addEventListener('touchstart',e=>{
    if(state.mode!=='explore'||e.touches.length!==1)return;
    e.preventDefault();
    dragStart(e.touches[0].clientY,'touch');
  },{passive:false});
  canvas.addEventListener('touchmove',e=>{
    if(state.mode!=='explore'||!drag||drag.id!=='touch'||e.touches.length!==1)return;
    e.preventDefault();
    dragMove(e.touches[0].clientY);
  },{passive:false});
  canvas.addEventListener('touchend',()=>{if(drag?.id==='touch')dragEnd();});
  canvas.addEventListener('touchcancel',dragEnd);

  window.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||lightMode||isReduced())return;
    const nx=(e.clientX/Math.max(1,window.innerWidth)-.5)*2;
    const ny=(e.clientY/Math.max(1,window.innerHeight)-.5)*2;
    scene.setPointer(clamp(nx,-1,1),clamp(ny,-1,1));
  },{passive:true});

  window.addEventListener('keydown',e=>{
    if(state.mode==='intro'){
      if(e.key==='Escape'||e.key===' '||e.code==='Space'){
        handleIntroSkip(e);
      }
      return;
    }
    if(e.key==='Escape'&&state.activeId){
      e.preventDefault();
      closeCard(true);
      return;
    }
    if(e.target&&['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
    switch(e.key){
      case 'ArrowUp':case 'w':case 'W':e.preventDefault();nudge(-.085);break;
      case 'ArrowDown':case 's':case 'S':e.preventDefault();nudge(.085);break;
      case 'PageUp':e.preventDefault();nudge(-.22);break;
      case 'PageDown':e.preventDefault();nudge(.22);break;
      case 'Home':e.preventDefault();state.targetY=minY;if(isReduced())state.camY=minY;break;
      case 'End':e.preventDefault();state.targetY=maxY;if(isReduced())state.camY=maxY;break;
    }
  });

  // ---------- Định vị nhãn địa điểm & thước cao độ ----------
  function syncOverlays(v) {
    const w=window.innerWidth,h=window.innerHeight;
    let closest=LANDMARKS[0].id,bestDist=Infinity;
    for(const l of LANDMARKS){
      const d=Math.abs(l.y-state.camY);
      if(d<bestDist){bestDist=d;closest=l.id;}
      const p=scene.project(l.x,l.y,v);
      const pin=pinMap.get(l.id);
      const px=clamp(p.x,26,w-26);
      pin.style.transform=`translate3d(${px.toFixed(1)}px,${p.y.toFixed(1)}px,0)`;
      pin.dataset.side=px>w*.54?'left':'right';
      const bottomSafe=w<=720?128:112;
      const inView=p.y>=76&&p.y<=h-bottomSafe&&p.x>=-20&&p.x<=w+20;
      pin.dataset.near=String(inView);
    }
    for(const [id,rb] of railMap){
      rb.setAttribute('aria-current',String(id===closest));
    }
  }

  // ---------- Vòng lặp khung hình & ẩn tab ----------
  function tick(ts) {
    if(document.hidden){
      state.rafId=0;
      state.hiddenPaused=true;
      return;
    }
    state.rafId=requestAnimationFrame(tick);
    const rawDt=state.lastTs?(ts-state.lastTs)/1000:1/60;
    state.lastTs=ts;
    const dt=Math.min(.05,Math.max(0,rawDt));
    // Mở đầu chạy theo thời gian thực (tối đa 0.6s/khung để chống nhảy khi đánh thức tab), không bị chậm gấp nhiều lần nếu máy chạy khung hình thấp.
    const introDt=Math.min(.6,Math.max(0,rawDt));
    if(rawDt>0&&rawDt<.2){
      state.frameDeltas.push(rawDt);
      if(state.frameDeltas.length>90)state.frameDeltas.shift();
    }
    state.simTime+=dt;

    if(state.mode==='intro'){
      intro.update(introDt);
      const s=intro.sample();
      state.camY=s.y;
      state.zoom=s.zoom;
      scene.setFade(s.fade);
      const cap=CAPTIONS[s.captionIndex];
      if(cap.title){
        captionEl.style.opacity='0';
        titleCard.style.opacity=String(clamp(s.captionAlpha,0,1));
      }else{
        titleCard.style.opacity='0';
        if(state.lastCaptionIdx!==s.captionIndex){
          captionEl.textContent=cap.text;
          state.lastCaptionIdx=s.captionIndex;
        }
        captionEl.style.opacity=String(clamp(s.captionAlpha,0,1));
      }
      if(!intro.running)finishIntro(false);
    }else{
      if(!drag&&Math.abs(state.velocityY)>.00005&&!isReduced()){
        state.targetY=clamp(state.targetY+state.velocityY,minY,maxY);
        state.velocityY*=Math.pow(.88,dt*60);
      }
      if(isReduced()){
        state.camY=state.targetY;
      }else{
        state.camY+=(state.targetY-state.camY)*Math.min(1,dt*8.5);
      }
      state.zoom=1;
    }

    scene.render(state.simTime,{y:state.camY,zoom:state.zoom});
    syncOverlays(scene.state.v);
    audio.setHeight(state.camY);
  }

  function startLoop() {
    if(state.rafId||document.hidden)return;
    state.lastTs=0;
    state.hiddenPaused=false;
    state.rafId=requestAnimationFrame(tick);
  }
  function stopLoop() {
    if(state.rafId){
      cancelAnimationFrame(state.rafId);
      state.rafId=0;
    }
    state.hiddenPaused=true;
  }

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      stopLoop();
      audio.suspend();
    }else{
      audio.resume();
      startLoop();
    }
  });

  window.addEventListener('resize',()=>{
    scene.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1);
  });

  // Cập nhật giờ thực mượt nếu không truyền ?gio=
  if(params.hourOverride===null){
    window.setInterval(()=>{
      if(document.hidden)return;
      hour=currentHour(new Date());
      updateTimeUI();
    },30000);
  }

  // ---------- Hoàn tất khởi động ----------
  scene.setLights(lights);
  syncModeUI();
  updateTimeUI();

  if(params.skipIntro){
    state.mode='intro';
    finishIntro(true);
  }else{
    startIntro();
  }

  // Vẽ xong khung đầu tiên trước khi gỡ màn tải để không bao giờ bị kẹt ở "Đang dựng Tây Lĩnh…".
  scene.render(0,{y:state.camY,zoom:state.zoom});
  syncOverlays(scene.state.v);
  loadingEl.classList.add('done');
  loadingEl.hidden=true;

  // Thông tin chỉ đọc phục vụ kiểm chứng.
  window.__tayLinh={
    get state(){return state.mode;},
    get introRunning(){return intro.running;},
    get introElapsed(){return intro.elapsed;},
    get camY(){return state.camY;},
    get hour(){return hour;},
    get phase(){return palette.phaseId;},
    get completedCount(){return completedCount;},
    get visibleLights(){return lights.length;},
    get light(){return lightMode;},
    get reduced(){return isReduced();},
    get sound(){return audio.active;},
    get activeLandmark(){return state.activeId;},
    get seenCount(){return state.seen.size;},
    get hiddenPaused(){return state.hiddenPaused;},
    get avgFps(){
      if(!state.frameDeltas.length)return 0;
      const avg=state.frameDeltas.reduce((a,b)=>a+b,0)/state.frameDeltas.length;
      return Math.round(1/avg);
    },
    stats:()=>scene.stats()
  };

  startLoop();
}

boot();
