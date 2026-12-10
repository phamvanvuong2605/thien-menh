// Điều phối chính của TL2 — Tây Lĩnh: Đường lên Huyền Độ Đàn (kiến trúc 5 cảnh tranh vẽ).
// Chỉ đọc số việc hoàn thành & ngoại hình từ bản lưu chính (không ghi);
// chỉ lưu Sổ dấu tích vào khóa riêng thien-menh.tay-linh qua game/huyen-do/relic-store.js.
import {audioMixAt,perspectiveHeightPct,progressAt,segmentAt,ZONES} from '../../game/huyen-do/zones.js';
import {inLookout,meditateSpotNear,portalNear,routeInZone,stepInZone,surfaceAt} from '../../game/huyen-do/navigation.js';
import {canMeditateAt,createMeditationState,enterMeditation,exitMeditation,stepMeditationBlend} from '../../game/huyen-do/meditation.js';
import {createAudioPolicy,onFirstAudioInteraction,toggleAudioPolicy} from '../../game/huyen-do/audio-policy.js';
import {nearbyRelics,nearestRelic,relicRadiusFor,RELICS,relicsInGroup,relicsInZone} from '../../game/huyen-do/relics.js';
import {markRelicSeen,readBrowserAudioMuted,readBrowserRelicState,writeBrowserAudioMuted,writeBrowserRelicState} from '../../game/huyen-do/relic-store.js';
import {parseJourneyParams} from '../../game/huyen-do/params.js';
import {generateMountainLights} from '../../game/tay-linh/lights.js';
import {currentHour} from '../../game/tay-linh/params.js';
import {readBrowserCompletedCount} from '../../game/tay-linh/save-reader.js';
import {skyPaletteAt} from '../../game/tay-linh/sky.js';
import {skies} from '../world/climate.js';
import {createJourneyAudio} from './audio.js';
import {createJourneyRenderer,loadJourneyImages,readPlayerHero} from './renderer.js';

const $=id=>document.getElementById(id);

// Tốc độ đi bộ tỷ lệ thuận theo chiều cao phối cảnh nhân vật để bước ở gần hay ở xa đều tự nhiên.
function walkSpeedAt(zoneId,y) {
  const z=ZONES[zoneId];
  const pct=perspectiveHeightPct(zoneId,y);
  const scaleRef=z.height/900;
  return 218*(pct/.16)*scaleRef;
}

function formatHour(h) {
  const m=Math.floor(((h%24)+24)%24*60);
  return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
}

async function boot() {
  const root=$('hd'),canvas=$('stage'),loadingEl=$('loading'),curtainEl=$('curtain');
  const placeName=$('place-name'),placeSub=$('place-sub'),timePill=$('time-pill');
  const placeInfo=placeName.closest('.place-info');
  const bannerEl=$('scene-banner'),bannerTitle=$('banner-title'),bannerSub=$('banner-sub');
  const altDot=$('alt-dot'),promptBtn=$('prompt-btn'),meditateBtn=$('meditate-btn'),standBtn=$('stand-btn');
  const lookoutCaption=$('lookout-caption'),hintEl=$('hint');
  const relicCard=$('relic-card'),relicPlace=$('relic-place'),relicTitle=$('relic-title'),relicText=$('relic-text');
  const journalEl=$('journal'),journalBody=$('journal-body'),liveEl=$('live');

  const journalBtn=document.querySelector('[data-action="journal"]');
  const weatherBtn=document.querySelector('[data-toggle="weather"]');
  const lightBtn=document.querySelector('[data-toggle="light"]');
  const reducedBtn=document.querySelector('[data-toggle="reduced"]');
  const soundBtn=document.querySelector('[data-toggle="sound"]');

  const params=parseJourneyParams(window.location.search,new Date());
  const completed=params.denOverride===null?readBrowserCompletedCount().count:params.denOverride;
  const lights=generateMountainLights(completed);
  const heroName=readPlayerHero(params.heroOverride);

  const reducedMedia=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
  let osReduced=Boolean(reducedMedia?.matches);
  let userReduced=params.reduced?true:null;
  let lightMode=params.light;
  let weather=params.weather;
  let hour=params.hour;
  const isReduced=()=>userReduced!==null?userReduced:osReduced;

  let images;
  try{
    images=await loadJourneyImages(heroName);
  }catch(err){
    loadingEl.querySelector('p').textContent='Không tải được hình ảnh Tây Lĩnh.';
    throw err;
  }

  const renderer=createJourneyRenderer(canvas,images);
  const audio=createJourneyAudio();
  let audioPolicy=createAudioPolicy(readBrowserAudioMuted());

  function noteFirstInteraction() {
    if(audioPolicy.interacted)return;
    const res=onFirstAudioInteraction(audioPolicy);
    audioPolicy=res.policy;
    if(res.changed&&audioPolicy.shouldPlay){
      audio.enable().then(ok=>{
        if(ok&&audioPolicy.shouldPlay)soundBtn.setAttribute('aria-pressed','true');
        else{audio.disable();soundBtn.setAttribute('aria-pressed','false');}
      }).catch(()=>{soundBtn.setAttribute('aria-pressed','false');});
    }
  }

  const startZone=params.startZone;
  const state={
    zoneId:startZone,
    player:{x:ZONES[startZone].spawn.x,y:ZONES[startZone].spawn.y,dir:{x:0,y:-1},stride:0,pose:'idle'},
    path:[],
    pendingAction:null,
    tapMarker:null,
    seen:readBrowserRelicState(),
    openRelicId:null,
    journalOpen:false,
    transitioning:false,
    portalCooldown:0,
    lookoutBlend:0,
    meditation:createMeditationState(),
    lastStepIndex:0,
    fastWalk:false,
    hoverTarget:'',
    visitedZones:new Set(),
    bannerVisible:false,
    keys:new Set(),
    interacted:false,
    time:0,
    lastTs:0,
    rafId:0,
    deltas:[]
  };

  function syncModeUI() {
    const red=isReduced();
    const pal=skyPaletteAt(hour);
    root.dataset.light=String(lightMode);
    root.dataset.reduced=String(red);
    root.dataset.phase=pal.phaseId;
    lightBtn.setAttribute('aria-pressed',String(lightMode));
    reducedBtn.setAttribute('aria-pressed',String(red));
    weatherBtn.setAttribute('aria-pressed',String(weather==='rain'||weather==='drizzle'));
    renderer.setEnv({hour,weather,light:lightMode,reduced:red,lights});
    renderer.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1);
    const wLabel=skies[weather]?.label??'Trời quang';
    timePill.innerHTML=`<b>${pal.phaseLabel}</b> · ${formatHour(hour)} · ${wLabel}`;
  }

  function syncPlaceUI() {
    const seg=segmentAt(state.zoneId,state.player.y);
    placeName.textContent=seg.name;
    placeSub.textContent=seg.subtitle;
    root.dataset.zone=state.zoneId;
    const progress=progressAt(state.zoneId,state.player.y);
    altDot.style.top=`${(1-progress)*100}%`;
  }

  function syncModalAttr() {
    root.dataset.modal=String(Boolean(state.openRelicId||state.journalOpen));
  }

  // ---------- Tên địa danh thư pháp khi vào cảnh lần đầu trong lượt chơi ----------
  let bannerTimers=[];
  function clearBannerTimers() {
    for(const id of bannerTimers)window.clearTimeout(id);
    bannerTimers=[];
  }
  function showSceneBanner(zoneId) {
    if(state.visitedZones.has(zoneId))return false;
    const z=ZONES[zoneId];
    if(!z)return false;
    state.visitedZones.add(zoneId);
    clearBannerTimers();
    bannerTitle.textContent=z.bannerTitle||z.name;
    bannerSub.textContent=z.bannerSub||z.stage;
    bannerEl.classList.remove('retreat','show');
    placeInfo?.classList.remove('pulse');
    void bannerEl.offsetWidth;
    bannerEl.classList.add('show');
    state.bannerVisible=true;
    const holdMs=isReduced()?1400:1350;
    const endMs=isReduced()?1600:2200;
    bannerTimers.push(window.setTimeout(()=>{
      bannerEl.classList.remove('show');
      if(!isReduced())bannerEl.classList.add('retreat');
      placeInfo?.classList.add('pulse');
    },holdMs));
    bannerTimers.push(window.setTimeout(()=>{
      bannerEl.classList.remove('retreat','show');
      placeInfo?.classList.remove('pulse');
      state.bannerVisible=false;
    },endMs));
    return true;
  }

  // ---------- Ngồi tĩnh tọa ở 2 điểm ngắm (không đếm giờ, không thưởng, không lưu số liệu) ----------
  function beginMeditationNow() {
    if(state.transitioning||state.openRelicId||state.journalOpen)return false;
    const res=enterMeditation(state.meditation,state.zoneId,state.player);
    if(!res.entered)return false;
    state.meditation=res.state;
    state.player.x=res.sitPos.x;
    state.player.y=res.sitPos.y;
    state.player.dir={...res.facing};
    state.player.pose='meditate';
    state.path=[];
    state.pendingAction=null;
    state.keys=new Set();
    root.dataset.meditating='true';
    standBtn.hidden=false;
    promptBtn.hidden=true;
    meditateBtn.hidden=true;
    lookoutCaption.hidden=true;
    hintEl.hidden=true;
    syncPlaceUI();
    liveEl.textContent=`Ngồi tĩnh tọa tại ${res.state.spot.label}. Bấm phím bất kỳ hoặc nhấp để đứng dậy.`;
    return true;
  }

  function requestMeditation() {
    if(state.transitioning||state.openRelicId||state.journalOpen||state.meditation.active)return false;
    const spot=canMeditateAt(state.zoneId,state.player);
    if(!spot)return false;
    if(Math.hypot(state.player.x-spot.x,state.player.y-spot.y)<=24){
      return beginMeditationNow();
    }
    state.path=routeInZone(state.zoneId,state.player,{x:spot.x,y:spot.y});
    state.pendingAction={kind:'meditate',spot};
    state.tapMarker={x:spot.x,y:spot.y,at:state.time};
    return true;
  }

  function stopMeditation() {
    if(!state.meditation.active)return false;
    state.meditation=exitMeditation(state.meditation).state;
    state.player.pose='idle';
    root.dataset.meditating='false';
    standBtn.hidden=true;
    liveEl.textContent='Đã đứng dậy.';
    canvas.focus({preventScroll:true});
    return true;
  }

  meditateBtn.addEventListener('click',()=>requestMeditation());
  standBtn.addEventListener('click',()=>stopMeditation());

  // ---------- Đọc dấu tích & Sổ dấu tích ----------
  function openRelic(relic) {
    if(!relic)return;
    closeJournal(false);
    state.openRelicId=relic.id;
    if(!state.seen.has(relic.id)){
      state.seen=markRelicSeen(state.seen,relic.id);
      writeBrowserRelicState(state.seen);
    }
    relicPlace.textContent=relic.place;
    relicTitle.textContent=relic.title;
    relicText.textContent=relic.text;
    relicCard.hidden=false;
    syncModalAttr();
    liveEl.textContent=`${relic.title}. ${relic.text}`;
    relicTitle.focus({preventScroll:true});
  }
  function closeRelic(focusCanvas=false) {
    if(!state.openRelicId)return;
    state.openRelicId=null;
    relicCard.hidden=true;
    syncModalAttr();
    if(focusCanvas)canvas.focus({preventScroll:true});
  }

  function renderJournal() {
    const groups=[
      {id:'duong-len',title:'Chặng I · Đường lên Tây Lĩnh'},
      {id:'huyen-do-dan',title:'Chặng II · Huyền Độ Đàn'},
      {id:'mui-kenh-tay',title:'Chặng III · Phía sau đền · Mũi Kênh Tây'}
    ];
    journalBody.innerHTML=groups.map(g=>{
      const items=relicsInGroup(g.id).map(r=>{
        if(state.seen.has(r.id)){
          return `<article class="journal-item"><h4>${r.title}</h4><small>${r.place}</small><p>${r.text}</p></article>`;
        }
        return `<div class="journal-item unseen" aria-label="Dấu tích chưa gặp tại ${r.place}">· · ·</div>`;
      }).join('');
      return `<section class="journal-group"><h3>${g.title}</h3>${items}</section>`;
    }).join('');
  }
  function openJournal() {
    closeRelic(false);
    renderJournal();
    state.journalOpen=true;
    journalEl.hidden=false;
    journalBtn.setAttribute('aria-expanded','true');
    syncModalAttr();
    $('journal-heading').focus({preventScroll:true});
  }
  function closeJournal(focusCanvas=false) {
    if(!state.journalOpen)return;
    state.journalOpen=false;
    journalEl.hidden=true;
    journalBtn.setAttribute('aria-expanded','false');
    syncModalAttr();
    if(focusCanvas)canvas.focus({preventScroll:true});
  }

  $('relic-close').addEventListener('click',()=>closeRelic(true));
  $('journal-close').addEventListener('click',()=>closeJournal(true));
  journalBtn.addEventListener('click',()=>state.journalOpen?closeJournal(true):openJournal());

  // ---------- Chuyển cảnh mượt qua sương 0,8 giây ----------
  function enterPortal(portal) {
    if(!portal||state.transitioning)return;
    stopMeditation();
    closeRelic(false);
    closeJournal(false);
    state.transitioning=true;
    state.path=[];
    state.pendingAction=null;
    const swap=()=>{
      state.zoneId=portal.targetZone;
      state.player.x=portal.targetPos.x;
      state.player.y=portal.targetPos.y;
      state.player.pose='idle';
      state.fastWalk=false;
      state.lookoutBlend=0;
      state.portalCooldown=1.0;
      syncPlaceUI();
      liveEl.textContent=`Đã tới ${ZONES[state.zoneId].name}.`;
    };
    if(isReduced()){
      swap();
      state.transitioning=false;
      showSceneBanner(state.zoneId);
      return;
    }
    curtainEl.classList.add('on');
    window.setTimeout(()=>{
      swap();
      curtainEl.classList.remove('on');
      window.setTimeout(()=>{
        state.transitioning=false;
        showSceneBanner(state.zoneId);
      },400);
    },400);
  }

  // ---------- Nhận diện đối tượng dưới con trỏ chuột (chọn vật gần con trỏ nhất trong 3 loại) ----------
  function detectHoverAt(clientX,clientY) {
    if(state.transitioning||state.journalOpen||state.openRelicId||state.meditation.active)return '';
    const rect=canvas.getBoundingClientRect();
    const wpt=renderer.screenToWorld(clientX-rect.left,clientY-rect.top);
    let best='',bestD=Infinity;
    for(const r of relicsInZone(state.zoneId)){
      const d=Math.hypot(wpt.x-r.x,wpt.y-r.y);
      if(d<=34&&d<bestD){bestD=d;best='relic';}
    }
    for(const p of ZONES[state.zoneId].portals){
      const d=Math.hypot(wpt.x-p.x,wpt.y-p.y);
      if(d<=p.r+20&&d<bestD){bestD=d;best='portal';}
    }
    const ms=ZONES[state.zoneId].meditateSpot;
    if(ms){
      const d=Math.hypot(wpt.x-ms.x,wpt.y-ms.y);
      if(d<=34&&d<bestD){bestD=d;best='meditate';}
    }
    return best;
  }

  function setHoverTarget(kind) {
    if(state.hoverTarget===kind)return;
    state.hoverTarget=kind;
    if(kind)canvas.dataset.hover=kind;
    else delete canvas.dataset.hover;
  }

  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    setHoverTarget(detectHoverAt(e.clientX,e.clientY));
  });
  canvas.addEventListener('pointerleave',()=>setHoverTarget(''));

  // ---------- Tương tác chạm / nhấp / nhấp đúp đi nhanh 1,6x / bàn phím ----------
  let lastTap={time:0,x:0,y:0};
  function handleTapWorld(clientX,clientY,forceFast=false) {
    if(state.transitioning||state.journalOpen)return;
    if(state.meditation.active){stopMeditation();return;}
    if(state.openRelicId)closeRelic(false);
    const now=performance.now();
    const isDouble=forceFast||(now-lastTap.time>20&&now-lastTap.time<=360&&Math.hypot(clientX-lastTap.x,clientY-lastTap.y)<=44);
    state.fastWalk=isDouble;
    lastTap=isDouble?{time:0,x:0,y:0}:{time:now,x:clientX,y:clientY};

    const rect=canvas.getBoundingClientRect();
    const wpt=renderer.screenToWorld(clientX-rect.left,clientY-rect.top);
    state.interacted=true;
    hintEl.hidden=true;

    const rRad=relicRadiusFor(state.zoneId);
    const hitRelic=relicsInZone(state.zoneId).find(r=>Math.hypot(wpt.x-r.x,wpt.y-r.y)<=42);
    if(hitRelic){
      if(Math.hypot(state.player.x-hitRelic.x,state.player.y-hitRelic.y)<=rRad){
        openRelic(hitRelic);
        return;
      }
      state.path=routeInZone(state.zoneId,state.player,{x:hitRelic.x,y:hitRelic.y});
      state.pendingAction={kind:'relic',id:hitRelic.id};
      state.tapMarker={x:hitRelic.x,y:hitRelic.y,at:state.time};
      return;
    }

    const hitPortal=ZONES[state.zoneId].portals.find(p=>Math.hypot(wpt.x-p.x,wpt.y-p.y)<=p.r+26);
    if(hitPortal){
      if(Math.hypot(state.player.x-hitPortal.x,state.player.y-hitPortal.y)<=hitPortal.r+20){
        enterPortal(hitPortal);
        return;
      }
      state.path=routeInZone(state.zoneId,state.player,{x:hitPortal.x,y:hitPortal.y});
      state.pendingAction={kind:'portal',portal:hitPortal};
      state.tapMarker={x:hitPortal.x,y:hitPortal.y,at:state.time};
      return;
    }

    const hitSpot=ZONES[state.zoneId].meditateSpot;
    if(hitSpot&&Math.hypot(wpt.x-hitSpot.x,wpt.y-hitSpot.y)<=28){
      if(Math.hypot(state.player.x-hitSpot.x,state.player.y-hitSpot.y)<=24){
        beginMeditationNow();
        return;
      }
      state.path=routeInZone(state.zoneId,state.player,{x:hitSpot.x,y:hitSpot.y});
      state.pendingAction={kind:'meditate',spot:hitSpot};
      state.tapMarker={x:hitSpot.x,y:hitSpot.y,at:state.time};
      return;
    }

    state.pendingAction=null;
    state.path=routeInZone(state.zoneId,state.player,wpt);
    state.tapMarker={x:wpt.x,y:wpt.y,at:state.time};
  }

  let pointerDown=null;
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    noteFirstInteraction();
    pointerDown={x:e.clientX,y:e.clientY};
  });
  canvas.addEventListener('pointerup',e=>{
    if(!pointerDown)return;
    const moved=Math.hypot(e.clientX-pointerDown.x,e.clientY-pointerDown.y);
    pointerDown=null;
    if(moved<24)handleTapWorld(e.clientX,e.clientY,false);
  });
  canvas.addEventListener('dblclick',e=>{
    if(state.transitioning||state.journalOpen||state.meditation.active)return;
    state.fastWalk=true;
  });

  function bestContextTarget() {
    const rRad=relicRadiusFor(state.zoneId);
    const nearP=portalNear(state.zoneId,state.player,18);
    const nearList=nearbyRelics(state.zoneId,state.player,rRad);
    // Ưu tiên dấu tích CHƯA ĐỌC khi đứng gần nhiều dấu tích (như ở gốc tùng Mũi Kênh Tây hay Thềm Quán Sương).
    const nearR=(nearList.find(it=>!state.seen.has(it.relic.id))||nearList[0])?.relic??null;
    if(nearP&&nearR){
      const dp=Math.hypot(state.player.x-nearP.x,state.player.y-nearP.y);
      const dr=Math.hypot(state.player.x-nearR.x,state.player.y-nearR.y);
      if(!state.seen.has(nearR.id)&&dr<=rRad)return {kind:'relic',target:nearR};
      return dp<=dr?{kind:'portal',target:nearP}:{kind:'relic',target:nearR};
    }
    if(nearP)return {kind:'portal',target:nearP};
    if(nearR)return {kind:'relic',target:nearR};
    return null;
  }
  function triggerContextAction() {
    if(state.transitioning||state.journalOpen)return;
    const hit=bestContextTarget();
    if(!hit)return;
    if(hit.kind==='relic')openRelic(hit.target);
    else enterPortal(hit.target);
  }
  promptBtn.addEventListener('click',triggerContextAction);

  window.addEventListener('keydown',e=>{
    const key=e.key.toLowerCase();
    if(!['shift','control','alt','meta','tab'].includes(key))noteFirstInteraction();
    if(state.meditation.active){
      if(['shift','control','alt','meta'].includes(key))return;
      e.preventDefault();
      stopMeditation();
      return;
    }
    if(e.key==='Escape'){
      if(state.openRelicId){e.preventDefault();closeRelic(true);}
      else if(state.journalOpen){e.preventDefault();closeJournal(true);}
      return;
    }
    if(key==='j'&&!e.ctrlKey&&!e.metaKey){
      e.preventDefault();
      state.journalOpen?closeJournal(true):openJournal();
      return;
    }
    if(state.openRelicId||state.journalOpen)return;
    if(key==='f'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){
      if(canMeditateAt(state.zoneId,state.player)){
        e.preventDefault();
        requestMeditation();
        return;
      }
    }
    if(key==='e'||(e.key==='Enter'&&document.activeElement===canvas)){
      e.preventDefault();
      triggerContextAction();
      return;
    }
    if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){
      e.preventDefault();
      state.keys.add(key);
      state.path=[];
      state.pendingAction=null;
      state.fastWalk=false;
      state.interacted=true;
      hintEl.hidden=true;
    }
  });
  window.addEventListener('keyup',e=>state.keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur',()=>{state.keys=new Set();});

  // ---------- Nút công cụ ----------
  weatherBtn.addEventListener('click',()=>{
    weather=(weather==='rain'||weather==='drizzle')?'clear':'rain';
    syncModeUI();
  });
  lightBtn.addEventListener('click',()=>{
    lightMode=!lightMode;
    syncModeUI();
  });
  reducedBtn.addEventListener('click',()=>{
    userReduced=!isReduced();
    syncModeUI();
  });
  soundBtn.addEventListener('click',async()=>{
    audioPolicy=toggleAudioPolicy(audioPolicy);
    writeBrowserAudioMuted(audioPolicy.muted);
    try{
      if(audioPolicy.shouldPlay){
        const ok=await audio.enable();
        soundBtn.setAttribute('aria-pressed',String(Boolean(ok)));
      }else{
        audio.disable();
        soundBtn.setAttribute('aria-pressed','false');
      }
    }catch{soundBtn.setAttribute('aria-pressed','false');}
  });

  if(reducedMedia){
    const onChange=e=>{osReduced=e.matches;if(userReduced===null)syncModeUI();};
    if(reducedMedia.addEventListener)reducedMedia.addEventListener('change',onChange);
    else if(reducedMedia.addListener)reducedMedia.addListener(onChange);
  }

  // ---------- Vòng lặp cập nhật ----------
  function syncPrompt() {
    if(state.openRelicId||state.journalOpen||state.transitioning||state.meditation.active){
      promptBtn.hidden=true;
      meditateBtn.hidden=true;
      return;
    }
    const spot=canMeditateAt(state.zoneId,state.player);
    meditateBtn.hidden=!spot;

    const hit=bestContextTarget();
    if(hit?.kind==='relic'){
      const mark=state.seen.has(hit.target.id)?'Đọc lại':'Đọc dấu tích';
      promptBtn.textContent=`${mark} · ${hit.target.title} [E]`;
      promptBtn.hidden=false;
      return;
    }
    if(hit?.kind==='portal'){
      promptBtn.textContent=`${hit.target.label} [E]`;
      promptBtn.hidden=false;
      return;
    }
    promptBtn.hidden=true;
  }

  function stepSimulation(dt) {
    state.time+=dt;
    if(state.portalCooldown>0)state.portalCooldown=Math.max(0,state.portalCooldown-dt);
    state.meditation=stepMeditationBlend(state.meditation,dt,isReduced());

    let moved=false;
    if(!state.transitioning&&!state.openRelicId&&!state.journalOpen&&!state.meditation.active){
      const kx=Number(state.keys.has('d')||state.keys.has('arrowright'))-Number(state.keys.has('a')||state.keys.has('arrowleft'));
      const ky=Number(state.keys.has('s')||state.keys.has('arrowdown'))-Number(state.keys.has('w')||state.keys.has('arrowup'));
      const baseSpeed=walkSpeedAt(state.zoneId,state.player.y);
      const speed=baseSpeed*(state.fastWalk&&!kx&&!ky?1.6:1);
      if(kx||ky){
        state.fastWalk=false;
        const next=stepInZone(state.zoneId,state.player,{x:kx,y:ky},baseSpeed*dt);
        if(Math.hypot(next.x-state.player.x,next.y-state.player.y)>.15){
          state.player.dir={x:kx,y:ky};
          state.player.x=next.x;state.player.y=next.y;
          moved=true;
        }
      }else if(state.path.length){
        const target=state.path[0];
        const dx=target.x-state.player.x,dy=target.y-state.player.y;
        const dist=Math.hypot(dx,dy);
        if(dist<=6){
          state.path.shift();
          if(!state.path.length){
            state.fastWalk=false;
            if(state.pendingAction){
              const act=state.pendingAction;state.pendingAction=null;
              if(act.kind==='relic'){
                const r=RELICS.find(it=>it.id===act.id);
                if(r&&Math.hypot(state.player.x-r.x,state.player.y-r.y)<=relicRadiusFor(state.zoneId)+14)openRelic(r);
              }else if(act.kind==='portal'){
                if(Math.hypot(state.player.x-act.portal.x,state.player.y-act.portal.y)<=act.portal.r+28)enterPortal(act.portal);
              }else if(act.kind==='meditate'){
                beginMeditationNow();
              }
            }
          }
        }else{
          const next=stepInZone(state.zoneId,state.player,{x:dx,y:dy},Math.min(dist,speed*dt));
          if(Math.hypot(next.x-state.player.x,next.y-state.player.y)<.15){
            state.path=[];state.pendingAction=null;state.fastWalk=false;
          }else{
            state.player.dir={x:dx,y:dy};
            state.player.x=next.x;state.player.y=next.y;
            moved=true;
          }
        }
      }
    }

    if(state.meditation.active){
      state.player.pose='meditate';
      state.player.stride+=dt*.85;
    }else if(moved){
      state.player.pose='walk';
      state.player.stride+=dt*(state.fastWalk?10.2:6.8);
      const stepIdx=Math.floor(state.player.stride/Math.PI);
      if(stepIdx!==state.lastStepIndex){
        state.lastStepIndex=stepIdx;
        audio.playFootstep(surfaceAt(state.zoneId,state.player));
      }
      syncPlaceUI();
      if(state.portalCooldown<=0){
        const p=portalNear(state.zoneId,state.player,-12);
        if(p)enterPortal(p);
      }
    }else{
      state.player.pose='idle';
      state.player.stride+=dt*1.1;
      state.lastStepIndex=Math.floor(state.player.stride/Math.PI);
    }

    const lookout=inLookout(state.zoneId,state.player);
    const targetBlend=lookout?1:0;
    if(isReduced())state.lookoutBlend=targetBlend;
    else state.lookoutBlend+=(targetBlend-state.lookoutBlend)*Math.min(1,dt*1.3);
    const showLookout=lookout&&state.lookoutBlend>.45&&!state.openRelicId&&!state.journalOpen&&!state.meditation.active;
    lookoutCaption.hidden=!showLookout;
    root.dataset.lookout=String(lookout);

    syncPrompt();
    audio.update(dt,audioMixAt(state.zoneId,state.player.y),weather,state.meditation.blend);
  }

  function tick(ts) {
    if(document.hidden){state.rafId=0;return;}
    state.rafId=requestAnimationFrame(tick);
    const rawDt=state.lastTs?(ts-state.lastTs)/1000:1/60;
    state.lastTs=ts;
    const dt=Math.min(.05,Math.max(0,rawDt));
    if(rawDt>0&&rawDt<.2){
      state.deltas.push(rawDt);
      if(state.deltas.length>90)state.deltas.shift();
    }
    stepSimulation(dt);
    renderer.drawScene({
      zoneId:state.zoneId,
      player:state.player,
      seenSet:state.seen,
      tapMarker:state.tapMarker,
      lookoutBlend:state.lookoutBlend,
      meditateBlend:state.meditation.blend,
      time:state.time
    });
  }

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      if(state.rafId){cancelAnimationFrame(state.rafId);state.rafId=0;}
      audio.suspend();
    }else{
      audio.resume();
      state.lastTs=0;
      if(!state.rafId)state.rafId=requestAnimationFrame(tick);
    }
  });
  window.addEventListener('resize',()=>{
    renderer.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1);
  });

  if(params.hourOverride===null){
    window.setInterval(()=>{
      if(document.hidden)return;
      hour=currentHour(new Date());
      syncModeUI();
    },30000);
  }

  syncModeUI();
  syncPlaceUI();
  renderer.drawScene({
    zoneId:state.zoneId,player:state.player,seenSet:state.seen,tapMarker:null,lookoutBlend:0,meditateBlend:0,time:0
  });
  loadingEl.hidden=true;
  showSceneBanner(state.zoneId);

  // Giao diện đọc trạng thái & điều hướng kiểm thử (không ghi bản lưu game chính).
  window.__huyenDo={
    get zone(){return state.zoneId;},
    get x(){return Math.round(state.player.x);},
    get y(){return Math.round(state.player.y);},
    get hero(){return images.hero;},
    get segment(){return segmentAt(state.zoneId,state.player.y).id;},
    get lookout(){return inLookout(state.zoneId,state.player);},
    get lookoutBlend(){return Number(state.lookoutBlend.toFixed(2));},
    get meditating(){return state.meditation.active;},
    get meditateBlend(){return Number(state.meditation.blend.toFixed(2));},
    get meditateSpot(){return meditateSpotNear(state.zoneId,state.player);},
    get transitioning(){return state.transitioning;},
    get zoom(){return Number(renderer.view.scale.toFixed(3));},
    get actorScreenHeight(){return renderer.actorScreenHeight;},
    get seenCount(){return state.seen.size;},
    get totalRelics(){return RELICS.length;},
    get openRelic(){return state.openRelicId;},
    get journalOpen(){return state.journalOpen;},
    get weather(){return weather;},
    get hour(){return hour;},
    get phase(){return renderer.palette.phaseId;},
    get light(){return lightMode;},
    get reduced(){return isReduced();},
    get audioActive(){return audio.active;},
    get audioInitialized(){return audio.initialized;},
    get audioMuted(){return audioPolicy.muted;},
    get surface(){return surfaceAt(state.zoneId,state.player);},
    get fastWalk(){return state.fastWalk;},
    get hoverTarget(){return state.hoverTarget;},
    get bannerVisible(){return state.bannerVisible;},
    get visitedZones(){return [...state.visitedZones];},
    worldToScreen(wx,wy){return renderer.worldToScreen(wx,wy);},
    get avgFps(){
      if(!state.deltas.length)return 0;
      return Math.round(state.deltas.length/state.deltas.reduce((a,b)=>a+b,0));
    },
    walkTo(x,y){
      state.path=routeInZone(state.zoneId,state.player,{x,y});
      state.pendingAction=null;
    },
    teleport(zoneId,x,y){
      if(!ZONES[zoneId])return;
      stopMeditation();
      state.zoneId=zoneId;state.player.x=x;state.player.y=y;state.path=[];state.pendingAction=null;
      state.portalCooldown=0;
      syncPlaceUI();
    },
    startMeditation(){return beginMeditationNow();},
    stopMeditation(){return stopMeditation();},
    interact(){triggerContextAction();}
  };

  state.rafId=requestAnimationFrame(tick);
}

boot();
