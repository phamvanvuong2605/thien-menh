// MD3a.3 · Cốt Đài Ngộ Đạo (?khac=4). Dựng trên cảnh Linh Cảnh Hóa Hình MD3a.2 (scene-hoa-hinh.js, không đổi),
// thay lớp nghi thức bằng:
//  - Đạo Trình: luôn gợi một bước có ích tiếp theo (Khấn · Nung · Đọc · Hoán), không khóa chức năng nào.
//  - Lời Khấn: ghép câu bằng chạm trên dữ liệu v2; "Khấn như hôm qua" chỉ điền nháp để sửa rồi tự khấn.
//  - Câu giáp cốt bốn phần ở bước Đọc: Tiền từ · Mệnh từ · Chiêm từ · Nghiệm từ, chỉ từ dữ liệu thật.
//  - Quy Lão: tối đa một câu mỗi lần đổi bước, lặng khi đang nung; ba mức Đầy đủ / Gợi ý / Im lặng.
//  - Cốt Đài Khúc: nhạc ngũ cung sinh tại chỗ, đổi theo bước và giờ thật.
// Ranh giới dữ liệu giữ nguyên MD3a.2: Sổ thật chỉ ghi Bế quan qua engine.apply + storage.write; nghi thức v2 ở
// khóa riêng (không đổi schema). Thiết lập giao diện ở thien-menh.cot-dai.ui, không chứa tiến trình.
// ?khac=3 giữ nguyên làm đối chứng: trang này là bản tách, không sửa ui/cot-dai/linh-canh/page.js.
import {apply} from '../../../game/engine.js';
import {read,write,SAVE_KEY} from '../../../game/storage.js';
import {canLinkFocus,checkedMilliseconds,CHECKPOINT_MS,focusPlan,focusRunning,MAX_GAP_MS,timerDisplay} from '../../../game/focus.js';
import * as CD from '../../../game/cot-dai.js';
import * as SKY from '../../../game/cot-dai-sky.js';
import * as ND from '../../../game/ngo-dao.js';
import {GUIDE_MODES,PARTS,QUY_LAO,STEPS} from '../../../game/ngo-dao-content.js';
import {buildSample,clearSample,prefixedStorage,SAMPLE_PREFIX} from '../../../game/cot-dai-sample.js';
import {dayDate,today} from '../../../game/tasks.js';
import {cotVanOf,tierDays,KINDS} from '../../../game/cot-van.js';
import {createKhuc} from './khuc.js';

const params=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const clockText=sec=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
const timeOf=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');};
const dayName=day=>{const d=dayDate(day);if(day===today())return 'Hôm nay';return ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);};
const previewHour=params.has('gio')?Number(params.get('gio')):null;
const sceneHour=()=>previewHour!==null&&Number.isFinite(previewHour)?previewHour:SKY.hourOf();

// Rùa nhìn từ trên xuống: mai có vân giáp cốt, nét ngà trên nền ngọc tối. Không cần tài sản ảnh mới.
const TURTLE=`<svg viewBox="0 0 120 100" aria-hidden="true" class="nd-turtle">
  <g class="fl"><ellipse cx="30" cy="30" rx="13" ry="7" transform="rotate(-35 30 30)"/><ellipse cx="90" cy="30" rx="13" ry="7" transform="rotate(35 90 30)"/>
  <ellipse cx="34" cy="76" rx="11" ry="6" transform="rotate(30 34 76)"/><ellipse cx="86" cy="76" rx="11" ry="6" transform="rotate(-30 86 76)"/></g>
  <ellipse class="hd" cx="60" cy="13" rx="9" ry="10"/><circle cx="56.5" cy="11" r="1.6" class="ey"/><circle cx="63.5" cy="11" r="1.6" class="ey"/>
  <ellipse class="sh" cx="60" cy="54" rx="30" ry="34"/>
  <g class="vn"><path d="M60 30l10 8v12l-10 7-10-7V38z"/><path d="M50 38l-14 2M70 38l14 2M50 50l-16 8M70 50l16 8M60 57v18M60 75l-12 9M60 75l12 9"/></g>
</svg>`;

function mount(){
  document.title='Cốt Đài Ngộ Đạo — Thiên Mệnh';
  for(const link of document.querySelectorAll('link[rel=stylesheet]'))link.remove();
  for(const href of ['/ui/cot-dai/linh-canh/linh-canh.css','/ui/cot-dai/ngo-dao/ngo-dao.css']){
    const css=document.createElement('link');css.rel='stylesheet';css.href=href;document.head.append(css);
  }
  document.body.innerHTML=`<div class="lc-app">
  <canvas class="lc-scene" role="img" aria-label="Cốt Đài: Thiên Bàn mười hai canh giờ quanh mảnh xương trên đài đá, giữa hồ"></canvas>
  <header class="lc-top">
    <div class="lc-brand"><b>Cốt Đài</b><span>Ngộ Đạo · MD3a.3</span></div>
    <nav aria-label="Nguồn dữ liệu, thiết lập và lối đi">
      <button class="lc-chip" data-source="mau">Dữ liệu mẫu</button>
      <button class="lc-chip real" data-source="that">Sổ thật</button>
      <button class="lc-chip" data-act="sound" aria-pressed="false">Âm thanh</button>
      <button class="lc-chip" data-act="settings">Thiết lập</button>
      <button class="lc-chip" data-act="immerse" aria-pressed="false">Nhập định</button>
      <a class="lc-chip" href="/?khac=3">Bản MD3a.2</a>
      <a class="lc-chip" href="/">Về làng</a>
    </nav>
  </header>
  <div class="lc-chimes" aria-label="Giáp Cốt Lục · bảy ngày"></div>
  <div class="lc-faces" role="group" aria-label="Mặt xương">
    <button data-face="0">Mặt sau · ý định</button><button data-face="1">Mặt trước · đã thành</button>
  </div>
  <button class="nd-quy" data-act="ask" aria-label="Hỏi Quy Lão">${TURTLE}<span class="nd-ripple" aria-hidden="true"></span></button>
  <div class="lc-hud" aria-live="off"></div>
  <aside class="lc-scroll" aria-label="Đạo Trình">
    <div class="nd-guide" role="status" aria-live="polite"></div>
    <nav class="lc-tabs nd-rail" role="tablist">${STEPS.map(s=>`<button role="tab" data-tab="${s.id}" id="tab-${s.id}" aria-controls="sheet"><i aria-hidden="true">${s.glyph}</i><b>${s.verb}</b><small>${s.old}</small></button>`).join('')}</nav>
    <div class="lc-sheet" id="sheet" role="tabpanel"></div>
    <p class="lc-note" data-note></p>
  </aside>
  <p class="lc-status" role="status" aria-live="polite"></p>
  <div class="lc-breath" aria-hidden="true"><b></b><span></span></div>
  <dialog class="lc-dialog"></dialog>
</div>`;
  const q=s=>document.querySelector(s);
  document.body.classList.add('hoa-hinh','ngo-dao');
  return {breath:q('.lc-breath'),canvas:q('.lc-scene'),sheet:q('#sheet'),guide:q('.nd-guide'),status:q('.lc-status'),hud:q('.lc-hud'),
    chimes:q('.lc-chimes'),faces:q('.lc-faces'),scroll:q('.lc-scroll'),note:q('[data-note]'),dialog:q('dialog'),quy:q('.nd-quy')};
}

// --- Âm thanh: hiệu ứng và âm Nhập định đi qua một nút chung để tắt là tắt hết ---
let audio=null,sfxGain=null;
const ac=()=>(audio??=new AudioContext());
const sfx=()=>{const a=ac();if(!sfxGain){sfxGain=a.createGain();sfxGain.connect(a.destination);}return sfxGain;};
function crackSound(jade){
  try{
    const a=ac(),t=a.currentTime,len=0.4,buf=a.createBuffer(1,a.sampleRate*len,a.sampleRate),data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++){const k=i/data.length;data[i]=(Math.random()*2-1)*Math.pow(1-k,4)*(Math.random()<0.08?1:0.4);}
    const src=a.createBufferSource();src.buffer=buf;
    const band=a.createBiquadFilter();band.type='bandpass';band.frequency.value=2200;band.Q.value=0.8;
    const gain=a.createGain();gain.gain.value=0.5;
    src.connect(band).connect(gain).connect(sfx());src.start(t);
    const thump=a.createOscillator(),tg=a.createGain();
    thump.frequency.setValueAtTime(140,t);thump.frequency.exponentialRampToValueAtTime(48,t+0.25);
    tg.gain.setValueAtTime(0.35,t);tg.gain.exponentialRampToValueAtTime(0.001,t+0.3);
    thump.connect(tg).connect(sfx());thump.start(t);thump.stop(t+0.32);
    if(jade)bell(1318,0.12,0.18);
  }catch{}
}
function bell(freq,vol=0.06,delay=0){
  try{
    const a=ac(),t=a.currentTime+delay;
    for(const [mult,v] of [[1,1],[2.76,0.35],[5.4,0.12]]){
      const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=freq*mult;
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol*v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6/mult+0.3);
      o.connect(g).connect(sfx());o.start(t);o.stop(t+2);
    }
  }catch{}
}
const PENTA=[523,587,659,784,880,1047,1175];
function ignite(){
  try{
    const a=ac(),t=a.currentTime,buf=a.createBuffer(1,a.sampleRate*0.9,a.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length)*0.5;
    const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='lowpass';
    f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(1800,t+0.6);
    const g=a.createGain();g.gain.value=0.25;s.connect(f).connect(g).connect(sfx());s.start(t);
  }catch{}
}
// Âm Nhập định của MD3a.2 (gió qua trúc, nền trầm, chuông gió ngũ cung), nay đi qua nút hiệu ứng chung.
const ambient=(()=>{
  let nodes=null,timer=0;
  function start(){
    if(nodes)return;
    try{
      const a=ac(),t=a.currentTime,master=a.createGain();master.gain.setValueAtTime(0.0001,t);master.gain.exponentialRampToValueAtTime(1,t+2.5);master.connect(sfx());
      const len=a.sampleRate*4,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
      let b=0;for(let i=0;i<len;i++){b=b*0.97+(Math.random()*2-1)*0.03;d[i]=b*3;}
      const wind=a.createBufferSource();wind.buffer=buf;wind.loop=true;
      const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.Q.value=0.6;
      const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=0.07;lg.gain.value=380;lfo.connect(lg).connect(lp.frequency);
      const wg=a.createGain();wg.gain.value=0.05;wind.connect(lp).connect(wg).connect(master);
      const drones=[98,146.8].map((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.value=i?0.008:0.012;o.connect(g).connect(master);o.start();return o;});
      wind.start();lfo.start();
      nodes={master,wind,lfo,drones};
      const ring=()=>{if(!nodes)return;if(!document.hidden)bell(PENTA[Math.floor(Math.random()*PENTA.length)]*(Math.random()<0.5?1:0.5),0.018+Math.random()*0.015);timer=setTimeout(ring,4000+Math.random()*6000);};
      timer=setTimeout(ring,2500);
    }catch{nodes=null;}
  }
  function stop(){
    clearTimeout(timer);if(!nodes)return;
    const n=nodes;nodes=null;
    try{const t=audio.currentTime;n.master.gain.cancelScheduledValues(t);n.master.gain.setValueAtTime(n.master.gain.value,t);n.master.gain.exponentialRampToValueAtTime(0.0001,t+1.2);
      setTimeout(()=>{for(const o of [n.wind,n.lfo,...n.drones])try{o.stop();}catch{}n.master.disconnect();},1400);}catch{}
  }
  return {start,stop,get on(){return Boolean(nodes);}};
})();

// Tắt âm của game chính là thiết lập của người chơi: Cốt Đài mở theo đó, không tự bật lại.
function mainMuted(base){
  try{const raw=base.getItem(SAVE_KEY);if(raw===null)return true;const v=JSON.parse(raw);return v?.muted!==false;}catch{return true;}
}
function mainVolume(base){
  try{const v=JSON.parse(base.getItem('thien-menh.visual'))?.volume;return Number.isInteger(v)&&v>=0&&v<=100?v/100:0.55;}catch{return 0.55;}
}

export async function startNgoDao(){
  const ui=mount();
  const {createScene}=await import('../linh-canh/scene-hoa-hinh.js');
  const source=params.get('nguon')==='that'?'that':'mau';
  const base=localStorage;
  const store=source==='that'?base:prefixedStorage(base);
  const lockName=source==='that'?SAVE_KEY:SAMPLE_PREFIX+SAVE_KEY;
  const ritualLock=lockName+':cot-dai';
  const atomically=(name,fn)=>navigator.locks?navigator.locks.request(name,fn):fn();
  const client=crypto.randomUUID();
  let prefs=ND.readUi(base.getItem(ND.UI_KEY));
  let sound=!mainMuted(base),immersive=false,tab=params.get('buoc')??'',face=0,faceTarget=0,viewDay=today();
  let state,ritual,ritualBroken=false,lastResult=null,growth=null,slot=null,later=new Set(),repeatUsed=false,touched=false,lastStateKey='',habitSaid=false;
  let focusSky=0,hoverHour=null,dragging=false,hoverChime=null,spoken=null;
  const anim={drill:{},reveal:{},glyph:{},flash:0,delay:0};
  const draft={tasks:null,hour:undefined,obstacle:undefined,answer:undefined,minutes:null,hole:null};
  const khuc=createKhuc(ac);
  const masterVol=mainVolume(base);

  if(source==='mau'&&store.getItem(SAVE_KEY)===null){
    const sample=buildSample(new Date());
    store.setItem(SAVE_KEY,JSON.stringify(sample.state));
    store.setItem(CD.RITUAL_KEY,JSON.stringify(sample.ritual));
  }
  function load(){
    try{state=read(store);}catch(error){state=null;ui.note.textContent=error.message;}
    const r=CD.readRitual(store.getItem(CD.RITUAL_KEY));
    ritual=r.ritual;ritualBroken=r.broken;
  }
  async function updateRitual(change){
    let error=null;
    await atomically(ritualLock,()=>{
      const raw=store.getItem(CD.RITUAL_KEY);
      const r=CD.readRitual(raw);
      try{
        const next=change(r.ritual);
        if(next===r.ritual&&!r.migrated){ritual=r.ritual;return;}
        if(r.broken&&raw!==null&&store.getItem(CD.RITUAL_KEY+'.hong')===null)store.setItem(CD.RITUAL_KEY+'.hong',raw);
        store.setItem(CD.RITUAL_KEY,JSON.stringify(next));
        ritual=next;ritualBroken=false;
      }catch(e){error=e;ritual=r.ritual;}
    });
    if(error)throw error;
  }
  async function seal(){
    if(!state?.profile)return;
    if(CD.sealMarks(ritual,state)===ritual)return;
    const live=state;
    await updateRitual(r=>CD.sealMarks(r,live)).catch(()=>{});
  }
  const savePrefs=()=>{try{base.setItem(ND.UI_KEY,JSON.stringify(prefs));}catch{}};
  load();
  await seal();

  for(const b of document.querySelectorAll('[data-source]'))b.setAttribute('aria-pressed',String(b.dataset.source===source));
  ui.note.innerHTML=source==='mau'?
    'Đang dùng <b>dữ liệu mẫu</b> riêng (bảy ngày dựng sẵn). Tiến trình thật không bị đọc hay ghi. <button class="lc-link" data-act="reset-sample">Dựng lại dữ liệu mẫu</button>':
    'Đang dùng <b>Sổ thật</b>. Chỉ phiên Bế quan được ghi vào bản lưu, qua đúng luồng của game chính. Lời khấn và triệu nằm ở khóa riêng <code>thien-menh.cot-dai</code>.';

  const say=text=>{ui.status.textContent=text;ui.status.classList.remove('on');void ui.status.offsetWidth;ui.status.classList.add('on');};
  const playable=()=>Boolean(state?.profile);

  async function dispatch(action){
    try{
      const result=await atomically(lockName,()=>{
        const live=read(store);
        const r=apply(live,{...action,client});
        if(r.state!==live)write(store,r.state);
        return r;
      });
      state=result.state;
      return result;
    }catch(error){say(error.message);return null;}
  }

  const timer=()=>state?.timer?.phase==='focus'?state.timer:null;
  function sceneBone(){
    const bone=CD.boneOf(state??{grants:{},tasks:[]},ritual,viewDay);
    let heating=-1,heat=0;
    const t=timer();
    if(t&&viewDay===today()){
      const start=ritual.starts[t.id];
      const hole=start?.hole??t.linked?.id??null;
      heating=hole?bone.holes.findIndex(h=>h.task===hole):-1;
      if(heating<0&&bone.holes.length<CD.MAX_HOLES){
        bone.holes.push({task:hole,title:t.linked?.title??'Phiên đang nung',seeded:false,cracks:[],fulfilled:false});
        heating=bone.holes.length-1;
      }
      heat=Math.min(1,checkedMilliseconds(t,Date.now())/(t.duration*60000));
    }
    return {bone,heating,heat};
  }
  const omenHour=()=>{
    if(tab==='gieo'&&draft.hour!==undefined)return draft.hour;
    return ritual.days[viewDay]?.hour??null;
  };

  // --- Âm thanh tổng và nhạc ---
  function applySound(){
    if(sfxGain)sfxGain.gain.value=sound&&prefs.sfx?masterVol:0;
    khuc.setVolume(prefs.music/100*masterVol);
    khuc.setFocusMode(prefs.focusMusic);
    for(const b of document.querySelectorAll('[data-act=sound]')){b.setAttribute('aria-pressed',String(sound));b.textContent=sound?'Âm thanh':'Âm thanh: tắt';}
  }
  function musicState(){
    if(immersive)return 'meditate';
    if(timer())return 'focus';
    if(tab==='khai')return 'read';
    if(tab==='hoan')return 'growth';
    return 'vow';
  }
  // Trình duyệt chỉ cho phát sau thao tác: lần chạm đầu tiên mới dựng âm thanh (nếu đang bật).
  let primed=false;
  function prime(){
    if(primed)return;primed=true;
    if(!sound)return;
    sfx();applySound();khuc.setHour(sceneHour());khuc.setState(musicState());khuc.setEnabled(true);
  }
  addEventListener('pointerdown',prime,{capture:true});addEventListener('keydown',prime,{capture:true});
  document.addEventListener('visibilitychange',()=>{khuc.setHidden(document.hidden);});

  // --- Quy Lão: một câu mỗi lần đổi bước. Câu tự nói thì tôn trọng mức lời dẫn; chạm hỏi thì luôn đáp. ---
  function speak(line,{auto=true}={}){
    if(!line)return false;
    if(auto&&timer()?.status==='running')return false;
    spoken={...line,auto};
    if(auto){prefs=ND.noteSaid(prefs,line.id);savePrefs();}
    ui.quy.classList.remove('talk');void ui.quy.offsetWidth;ui.quy.classList.add('talk');
    return true;
  }
  function stateKey(st){return st.id+'|'+(st.reflectFirst?st.owed:'')+'|'+(st.seed?.at??'')+'|'+(st.seed?.hour??'')+'|'+ND.inWindow(st.seed?.hour??null);}

  // Bước kế và nút hành động theo Đạo Trình.
  function nextStep(st){
    if(st.id==='none')return {tab:'gieo',actions:[]};
    if(st.id==='running')return {tab:'luyen',actions:[['go-luyen','Xem lửa','lc-ghost']]};
    if(st.id==='review')return {tab:'luyen',actions:[['go-luyen','Xác nhận phiên','lc-go jade']]};
    if(st.reflectFirst&&!later.has(st.owed))return {tab:'khai',actions:[['go-nghiem','Nghiệm','lc-go'],['later','Để sau','lc-ghost']]};
    if(st.id==='unseeded'){
      const rep=repeatUsed||touched?null:ND.repeatCandidate(state,ritual);
      return {tab:'gieo',actions:[...(rep?[['repeat','Khấn như hôm '+ND.dayLabel(rep.from),'lc-go']]:[['go-gieo','Khấn','lc-go']]),['quick','Tập trung ngay','lc-ghost']]};
    }
    if(st.id==='seeded')return {tab:'luyen',actions:[['start','Nhóm lửa · '+(draft.minutes??25)+' phút','lc-go'],['go-gieo','Sửa lời khấn','lc-ghost']]};
    if(st.id==='rest')return {tab:'hoan',actions:[['go-hoan','Xem Long Cốt','lc-ghost'],['quick','Tập trung ngay','lc-ghost']]};
    return {tab:'khai',actions:[['go-khai','Đọc dấu','lc-go'],['go-luyen','Nung thêm','lc-ghost'],['go-hoan','Long Cốt','lc-ghost']]};
  }

  const ACT_TAB={'go-gieo':'gieo','go-luyen':'luyen','go-khai':'khai','go-hoan':'hoan'};
  function renderGuide(st,step){
    const line=spoken&&!(spoken.auto&&timer()?.status==='running')?spoken.text:'';
    const silent=prefs.guide==='silent'&&!spoken;
    ui.guide.innerHTML=`<div class="nd-say${line?'':' quiet'}">
        <span class="nd-name"><b>${QUY_LAO.name}</b>${st.id==='running'&&!line?'<small>lặng dưới hồ khi ngươi tập trung</small>':silent?'<small>đang im lặng · chạm rùa để hỏi</small>':''}</span>
        ${line?`<p>${esc(line)}</p>`:''}
        ${line?'<button class="nd-x" data-act="hush" aria-label="Bỏ qua lời Quy Lão">×</button>':''}
      </div>
      ${step.actions.length&&tab!==step.tab?`<div class="nd-next">${step.actions.filter(([act])=>ACT_TAB[act]!==tab).map(([act,label,cls])=>`<button class="${cls}" data-act="${act}">${esc(label)}</button>`).join('')}</div>`:''}`;
  }

  // --- Linh Quyển ---
  function render(){
    const st=ND.daoState(state,ritual);
    const step=nextStep(st);
    if(!['gieo','luyen','khai','hoan'].includes(tab))tab=step.tab;
    // Đổi bước: Quy Lão nói một câu (nếu mức lời dẫn cho phép) và nhạc đổi tâm thế.
    const key=stateKey(st);
    if(key!==lastStateKey){
      const first=!lastStateKey;lastStateKey=key;
      if(st.id==='running'){spoken=null;}
      else if(first&&!(prefs.said.welcome_first>0)&&playable())speak(ND.lineFor('welcome_first',{ui:prefs}))||speak(stateLine(st));
      else if(!first||!spoken)speak(stateLine(st));
    }
    for(const b of document.querySelectorAll('[data-tab]')){
      b.setAttribute('aria-selected',String(b.dataset.tab===tab));
      b.classList.toggle('next',b.dataset.tab===step.tab&&b.dataset.tab!==tab);
    }
    ui.sheet.setAttribute('aria-labelledby','tab-'+tab);
    for(const b of document.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',String(Number(b.dataset.face)===faceTarget));
    growth=state?.profile?CD.growthOf(state,ritual):null;
    const todayBone=state?.profile?CD.boneOf(state,ritual,today()):null;
    const done={gieo:Boolean(ritual.days[today()]),luyen:Boolean(todayBone?.cracks.length),khai:Boolean(todayBone?.cracks.length)&&!(st.owed&&!ritual.days[st.owed]?.verdict),hoan:Boolean(todayBone?.carved)};
    for(const b of document.querySelectorAll('.lc-tabs button'))b.classList.toggle('done',done[b.dataset.tab]);
    renderGuide(st,step);
    if(!playable()){
      ui.sheet.innerHTML='<h3>Chưa có nhân vật</h3><p>Bản lưu chính chưa có lữ khách. Hãy tạo nhân vật trong làng rồi quay lại, hoặc dùng Dữ liệu mẫu.</p>';
      renderChimes();return;
    }
    ui.sheet.innerHTML={gieo:sheetKhan,luyen:sheetNung,khai:sheetDoc,hoan:sheetHoan}[tab]();
    renderChimes();renderHud();
    if(tab==='khai')void paintGiap();
    khuc.setState(musicState());
  }
  const stateLine=(st,auto=true)=>ND.stateLine(st,state,ritual,{ui:prefs,auto,repeat:repeatUsed?null:ND.repeatCandidate(state,ritual)});

  // --- Khấn: ghép câu bằng chạm ---
  function fillDraft(){
    const seed=ritual.days[today()];
    draft.tasks??=seed?seed.seeds.map(s=>s.task):[];
    if(draft.hour===undefined)draft.hour=seed?.hour??null;
    if(draft.obstacle===undefined)draft.obstacle=seed?.obstacle??null;
    if(draft.answer===undefined)draft.answer=seed?.answer??null;
  }
  function sheetKhan(){
    fillDraft();
    const seed=ritual.days[today()];
    const options=CD.sowable(state,new Date());
    const titles=draft.tasks.map(id=>options.find(o=>o.task===id)?.title).filter(Boolean);
    if(slot===null&&!seed&&!titles.length&&options.length)slot='task';
    const btn=(id,text,empty,label)=>`<button class="nd-slot${empty?' empty':''}" data-slot="${id}" aria-expanded="${slot===id}" aria-label="${esc(label)}: ${esc(text)}">${esc(text)}</button>`;
    const hour=draft.hour;
    const taskText=titles.length?titles.map(t=>'“'+t+'”').join(titles.length>2?', ':' và '):'chọn việc';
    const rep=!seed&&!repeatUsed&&!touched?ND.repeatCandidate(state,ritual):null;
    const habit=ND.habitOf(ritual);
    const top=habit.halo.reduce((m,b)=>b.n>(m?.n??0)?b:m,null);
    const picker={
      task:()=>options.length?`<div class="lc-talismans">${options.map(o=>{
          const on=draft.tasks.includes(o.task),full=!on&&draft.tasks.length>=CD.MAX_SEEDS;
          return `<button class="lc-talis" data-pick="${esc(o.task)}" aria-pressed="${on}" ${full?'disabled':''}><b>${esc(o.title)}</b><small>${o.done?'Đã xong hôm nay':o.minutes?'Tính phút: Bế quan cộng tiến độ':'Đánh dấu khi xong'}</small></button>`;
        }).join('')}</div><p class="lc-mute">Tối đa ${CD.MAX_SEEDS} việc. Mỗi việc khoét một lỗ trên mặt sau xương.</p>`:
        '<p class="lc-mute">Sổ hôm nay chưa có việc trong lịch. Có thể bỏ trống, hẹn giờ rồi nung phiên tự do.</p>',
      hour:()=>`<div class="lc-omen"><button class="lc-step" data-hour="-1" aria-label="Sớm hơn 15 phút">−</button>
          <output aria-live="polite">${hour===null?'Chưa hẹn':CD.hourLabel(hour)+' · giờ '+SKY.shichenOf(hour).name}</output>
          <button class="lc-step" data-hour="1" aria-label="Muộn hơn 15 phút">+</button>
          ${hour===null?'':'<button class="lc-link" data-hour="clear">Bỏ giờ</button>'}</div>
        <p class="lc-mute">Hoặc kéo Triệu tinh trên vành Thiên Bàn. ${hour===null?'':'Bắt đầu trong '+CD.windowLabel(hour)+' thì vết nứt mọc nhánh ngọc Chân Thời.'}
        ${top?' Chấm sương ngoài vành là giờ ngươi thật sự bắt đầu trong 14 ngày qua; dày nhất ở giờ '+SKY.shichenOf(top.hour).name+'.':''}</p>`,
      obstacle:()=>`<div class="lc-chips">${Object.entries(CD.OBSTACLES).map(([id,o])=>`<button class="lc-pill" data-obstacle="${id}" aria-pressed="${draft.obstacle===id}" title="${esc(o.hint)}">${o.name}</button>`).join('')}
        <button class="lc-pill" data-obstacle="none" aria-pressed="${!draft.obstacle}">Không dự liệu</button></div>
        <p class="lc-mute">${draft.obstacle?esc(CD.OBSTACLES[draft.obstacle].hint):'Đoán trước điều có thể kéo ngươi đi, và định sẵn cách đáp.'}</p>`,
      answer:()=>`<div class="lc-chips answer">${Object.entries(CD.ANSWERS).map(([id,a])=>`<button class="lc-pill" data-answer="${id}" aria-pressed="${draft.answer===id}">${a.name}</button>`).join('')}</div>`,
    };
    const started=Object.values(ritual.starts).some(s=>s.day===today());
    return `${rep?`<div class="nd-repeat"><p title="Lời khấn hôm ${ND.dayLabel(rep.from)}">Hôm ${ND.dayLabel(rep.from)} ngươi khấn${rep.titles.length?' “'+esc(rep.titles.join('”, “'))+'”':''}${rep.hour!=null?', hẹn '+CD.hourLabel(rep.hour):''}.</p><button class="lc-ghost" data-act="repeat">Khấn như hôm ${ND.dayLabel(rep.from)}</button></div>`:''}
      <div class="nd-vow" aria-label="Lời khấn hôm nay">
        <p>Hôm nay, ta muốn khắc ${btn('task',taskText,!titles.length,'Việc')}.</p>
        <p class="${hour===null?'opt':''}">Ta dự kiến bắt đầu lúc ${btn('hour',hour===null?'chọn giờ':CD.hourLabel(hour)+' · giờ '+SKY.shichenOf(hour).name,hour===null,'Giờ')}.</p>
        <p class="${draft.obstacle?'':'opt'}">Nếu ${btn('obstacle',draft.obstacle?CD.OBSTACLES[draft.obstacle].name.toLowerCase():'trở ngại',!draft.obstacle,'Trở ngại')} đến, ta sẽ ${draft.obstacle?btn('answer',draft.answer?CD.ANSWERS[draft.answer].name.toLowerCase():'chọn cách đáp',!draft.answer,'Cách đáp'):'<span class="nd-slot dim">…</span>'}.</p>
      </div>
      ${slot&&picker[slot]?`<section class="nd-pick" aria-label="Chọn">${picker[slot]()}</section>`:''}
      <div class="lc-actions"><button class="lc-go" data-act="sow">${seed?'Khấn lại':'Khấn'}</button><button class="lc-ghost" data-act="quick">Tập trung ngay</button></div>
      <p class="lc-mute">${seed?'Đã khấn lúc '+timeOf(seed.at)+'. Khấn lại sẽ thay lời cũ'+(started?'; vết nứt đã nung giữ lời lúc nung.':'.'):'Chỉ vế đầu là chính; giờ hẹn và trở ngại có thể bỏ trống. Không khấn vẫn tập trung được.'}</p>`;
  }

  function sheetNung(){
    const t=state.timer;
    if(t?.phase==='rest')return `<h3>Đang nghỉ giữa phiên</h3><p>Kỳ nghỉ do game chính quản lý. Mở <a href="/">Bế quan trong làng</a> để xem.</p>`;
    if(t){
      const start=ritual.starts[t.id];
      const title=t.linked?.title??(start?.hole?CD.boneOf(state,ritual,today()).holes.find(h=>h.task===start.hole)?.title:'')??'';
      const mine=t.owner===client;
      const extraMax=Math.floor((t.uncertain??0)/60000);
      if(t.status==='review')return `<h3>Lửa đã cháy đủ <small>xác nhận để đọc dấu</small></h3>
        <p>${title?esc(title)+' · ':''}<b>${Math.floor(t.elapsed/60000)} phút</b> đã ghi nhận.</p>
        ${extraMax?`<p><label>Số phút bổ sung (0–${extraMax}) <input type="number" data-extra min="0" max="${extraMax}" value="0"></label></p><p class="lc-mute">Thời gian khi trang bị ẩn lâu chưa chắc chắn. Chỉ xác nhận phần ngươi thật sự tập trung.</p>`:''}
        <div class="lc-actions"><button class="lc-go jade" data-act="confirm">Xác nhận · đọc dấu</button><button class="lc-ghost" data-act="cancel">Bỏ phiên</button></div>`;
      return `<h3>Linh hỏa đang nung <small>${t.mode==='continuous'?'liên tục':'Pomodoro'} · ${t.duration} phút</small></h3>
        <p>${title?esc(title):'Phiên tự do'}${start?' · bắt đầu '+timeOf(start.at):''}</p>
        <p class="lc-mute">Cung hổ phách trên Thiên Bàn dài ra theo phút tập trung. Có thể rời trang; thời gian được ghi như Bế quan trong làng. Quy Lão không làm phiền lúc này.</p>
        <div class="lc-actions">${focusRunning(t)?
          (mine?'<button class="lc-ghost" data-act="pause">Tạm dừng</button>':'<span class="lc-mute">Phiên đang chạy ở tab khác.</span>')+'<button class="lc-go" data-act="end">Kết thúc phiên</button>':
          '<button class="lc-go" data-act="resume">Tiếp tục nung</button><button class="lc-ghost" data-act="end">Kết thúc</button>'}
          <button class="lc-ghost" data-act="immerse">Nhập định</button></div>`;
    }
    const bone=CD.boneOf(state,ritual,today());
    const plan=focusPlan(state);
    draft.minutes??=25;
    const holes=bone.holes.filter(h=>h.seeded);
    if(draft.hole===null)draft.hole=defaultHole()??'';
    const seed=ritual.days[today()];
    const win=seed?.hour!=null?(ND.inWindow(seed.hour)?'Đang trong khoảng hẹn '+CD.windowLabel(seed.hour)+': nhóm lửa lúc này sẽ mọc nhánh ngọc.':'Khoảng hẹn '+CD.windowLabel(seed.hour)+' · bây giờ '+timeOf(Date.now())+'. Ngoài khoảng vẫn nứt, chỉ không có nhánh ngọc.'):'';
    return `<section><h3>Nung việc nào?</h3>
      <div class="lc-talismans">${holes.map(h=>`<button class="lc-talis" data-hole="${esc(h.task)}" aria-pressed="${draft.hole===h.task}"><b>${esc(h.title)}</b><small>${h.cracks.length?h.cracks.length+' vết nứt':h.fulfilled?'Đã xong hôm nay':'Còn nguội'}</small></button>`).join('')}
        <button class="lc-talis" data-hole="" aria-pressed="${draft.hole===''}"><b>Phiên tự do</b><small>Không gắn việc · khoét lỗ mới</small></button></div></section>
      <section><h3>Bao lâu? <small>${plan.mode==='continuous'?'liên tục':'Pomodoro, nghỉ '+plan.rest+' phút'}</small></h3>
        <div class="lc-chips">${[15,25,45,60,90].map(m=>`<button class="lc-pill" data-minutes="${m}" aria-pressed="${draft.minutes===m}">${m} phút</button>`).join('')}</div>
        <p class="lc-mute">${win?esc(win)+' ':''}Từ ${CD.CRACK_MIN} phút trở lên xương mới nứt.</p></section>
      <div class="lc-actions"><button class="lc-go" data-act="start">Nhóm lửa · ${draft.minutes} phút</button></div>`;
  }

  // --- Đọc: câu giáp cốt bốn phần, đọc dấu, nghiệm ---
  function verdictBlock(day){
    const row=ritual.days[day];
    if(!row?.obstacle)return '';
    return `<section class="nd-nghiem" id="nghiem-${day}"><h3>Nghiệm · ${day===today()?'hôm nay':'hôm qua'} <small>${CD.OBSTACLES[row.obstacle].name}${row.answer?' → '+CD.ANSWERS[row.answer].name:''}</small></h3>
      <p>${esc(CD.OBSTACLES[row.obstacle].name)} có đến không?</p>
      <div class="lc-chips">${Object.entries(CD.VERDICTS).map(([id,v])=>`<button class="lc-pill" data-verdict="${id}" data-vday="${day}" aria-pressed="${row.verdict===id}">${v.name}</button>`).join('')}
        ${row.verdict?'':`<button class="lc-pill" data-act="later" data-vday="${day}">Để sau</button>`}</div>
      <p class="lc-mute">${row.verdict?CD.VERDICTS[row.verdict].line:'Ngươi tự báo; không lựa chọn nào làm ngươi thiệt. “Đã đáp” khắc thêm Chân Văn vàng. Để sau thì không ghi gì.'}</p></section>`;
  }
  function sheetDoc(){
    const ds=ND.daySentence(state,ritual,viewDay);
    const bone=ds.bone;
    const yesterday=CD.recentBones(state,ritual,new Date(),2)[0].day;
    const last=bone.cracks.at(-1),grant=last&&state.grants[last.id];
    const rows=ds.readings.map(r=>`<li><i class="${r.trueTime?'jade':''}" aria-hidden="true">${r.trueTime?'卜':'⟋'}</i><div><b>${esc(r.title)}</b> · ${r.minutes} phút<br><span class="lc-mute">${esc(r.text)}</span></div></li>`).join('');
    const part=(k,text,pending)=>`<li class="${text?'':'empty'}${pending?' pending':''}"><i aria-hidden="true">${PARTS[k].glyph}</i><div><b>${PARTS[k].name}</b><small>${PARTS[k].means}</small><p>${text?esc(text):pending?'Chờ ngươi nghiệm.':'—'}</p></div></li>`;
    return `${giapBlock()}
      <section class="nd-sentence"><h3>Câu giáp cốt · ${dayName(viewDay)}</h3>
        <ol class="nd-parts">${part('tien',ds.tien)}${part('menh',ds.menh??(bone.cracks.length?'Không khấn; nung tự do.':null))}${part('chiem',ds.chiem)}${ds.nghiem||ds.pending?part('nghiem',ds.nghiem,ds.pending):''}</ol></section>
      ${rows?`<section><h3>Chiêm từ từng vết nứt</h3><ul class="lc-list">${rows}</ul></section>`:''}
      ${bone.scorches.length?`<p class="lc-mute">${bone.scorches.length} vết xém từ phiên dưới ${CD.CRACK_MIN} phút: đã ghi Bế quan, chưa đủ để xương nứt.</p>`:''}
      ${!rows&&!bone.scorches.length?'<p class="lc-mute">Xương còn lặng. Nung một phiên từ năm phút để xương nứt.</p>':''}
      ${last?`<p class="lc-result">${lastResult?.id===last.id?esc(lastResult.message):'Thành quả đã ghi một lần: +'+((grant.xp??0)+(grant.linkedXp??0))+' EXP · +'+((grant.spirit??0)+(grant.linkedSpirit??0))+' linh lực.'}</p>`:''}
      ${viewDay===today()||viewDay===yesterday?verdictBlock(viewDay):''}
      ${viewDay===today()&&ritual.days[yesterday]?.obstacle&&!ritual.days[yesterday].verdict?verdictBlock(yesterday):''}`;
  }
  function giapBlock(){
    const tiers=tierDays(state,ritual),cv=cotVanOf(state,ritual,viewDay,tiers);
    const has=Object.fromEntries(cv.marks.map(m=>[m.kind,m]));
    return `<section class="lc-giap"><canvas data-giap="${viewDay}" width="160" height="320" role="img" aria-label="Giáp Cốt ${dayName(viewDay)}"></canvas>
      <div><h3>Giáp Cốt · ${dayName(viewDay)}</h3>
      <ul class="lc-van">${Object.entries(KINDS).map(([k,v])=>`<li class="${has[k]?'on':''}${has[k]?.faint?' faint':''}" style="--c:${v.color}"><img src="/assets/cot-dai/cot-van/${k}-mask.png" alt=""><b>${v.name}</b><small>${has[k]?.tier?'Bước sang '+esc(has[k].tier):has[k]?.faint?'Gặp trở ngại, ghi lại để lần sau':v.means}${has[k]&&has[k].count>1?' · '+has[k].count:''}</small></li>`).join('')}</ul></div></section>`;
  }
  async function paintGiap(){
    const c=ui.sheet.querySelector('[data-giap]');if(!c||!scene.giap)return;
    await scene.giap.ready;
    const cv=cotVanOf(state,ritual,c.dataset.giap,tierDays(state,ritual));
    const art=scene.giap.compose(cv,{full:true});if(!art)return;
    const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(art,0,0,c.width,c.height);
  }

  function sheetHoan(){
    const g=growth;
    const next=g.tier.next;
    const pct=next?Math.round((g.canCot-g.tier.days)/(next.days-g.tier.days)*100):100;
    const h=ND.habitOf(ritual),hl=ND.habitLine(h);
    return `<h3>Long Cốt · ${g.tier.name} <small>${g.canCot} ngày đã khắc</small></h3>
      <p>${g.tier.line}</p>
      <div class="lc-tiers">${CD.TIERS.map((t,i)=>`<span class="${i<=g.tier.index?'on':''} ${i===g.tier.index?'now':''}">${t.name}<small>${t.days} ngày</small></span>`).join('')}</div>
      <div class="lc-meter"><i style="width:${pct}%"></i></div>
      <p class="lc-mute">Căn cốt là số ngày đã khắc: ngày có vết nứt hoặc việc đã khấn được hoàn thành. ${next?'Còn '+(next.days-g.canCot)+' ngày đến '+next.name+'. ':''}Không tính phút, không mất đi khi ngươi nghỉ.</p>
      <section><h3>Thiên Bàn học giờ <small>14 ngày gần đây</small></h3>
        ${hl?`<p>${esc('Trong '+hl.N+' lần hẹn giờ gần đây, '+hl.K+' lần ngươi bắt đầu trong khoảng đã hẹn.'+hl['lệch'])}</p>`:`<p class="lc-mute">Cần ít nhất ba ngày có hẹn giờ và phiên thật để đọc thói quen. Hiện có ${h.pairs}.</p>`}
        <p class="lc-mute">Chỉ đọc phiên đầu tiên của mỗi ngày đã hẹn giờ trước khi nhóm lửa. Đây là gương soi, không phải điểm số.</p></section>
      <section><h3>Cốt Dư <small>hôm nay ${g.cotDu}/${CD.COT_DU_MAX}</small></h3>
        <div class="lc-power"><img src="/assets/ma-dao/cot-thu/lao.webp" alt="Cốt Lao" class="${g.cotDu?'':'dim'}"><p>Hai tinh thể bên đài sáng theo vết nứt hôm nay. ${g.cotDu?'Đây là bản xem trước: Cốt Lao sẽ tụ sẵn khi phần nối vào trận (K2) hoàn thành.':'Chưa có Cốt Dư hôm nay.'}</p></div></section>
      <section><h3>Hồn Văn <small>${g.honVan} Chân Văn · vảy quanh Long Cốt</small></h3>
        ${g.lines.length?`<p>${g.lines.slice(-8).map(l=>`<span class="lc-tag ${l.kind==='thoi'?'jade':'gold'}">${dayName(l.day)} · ${l.kind==='thoi'?'Chân Thời':'Chân Chướng'}</span>`).join(' ')}</p>`:'<p class="lc-mute">Mỗi ngày tối đa hai: Chân Thời (lửa vào đúng khoảng hẹn) và Chân Chướng (đã đáp trở ngại).</p>'}</section>`;
  }

  // --- Chuông Giáp Cốt, HUD, Quy Lão đặt theo bố cục cảnh ---
  let chimeBones=[],chimeCotVan=null;
  function renderChimes(){
    if(!state?.profile){ui.chimes.innerHTML='';return;}
    chimeBones=CD.recentBones(state,ritual,new Date());
    const tiers=tierDays(state,ritual);chimeCotVan=chimeBones.map(b=>cotVanOf(state,ritual,b.day,tiers));
    const label=(b,i)=>chimeCotVan[i].marks.map(m=>KINDS[m.kind].name).join(', ')||'xương lặng';
    ui.chimes.innerHTML=chimeBones.map((b,i)=>`<button data-view="${b.day}" data-chime="${i}" aria-pressed="${b.day===viewDay}" aria-label="${dayName(b.day)}: ${label(b,i)}"><span>${dayName(b.day)}</span></button>`).join('');
    placeOverlay();
  }
  function placeOverlay(){
    const L=scene.layout;if(!L)return;
    ui.chimes.querySelectorAll('button').forEach((b,i)=>{
      const c=L.chimes[i];if(!c)return;
      Object.assign(b.style,{left:(c.x-c.w/2)+'px',top:(c.top??L.beam.y+6+c.len)+'px',width:c.w+'px',height:c.h+'px'});
    });
    ui.faces.style.top=(L.narrow?L.cy+L.R*0.2:L.stage.h-54)+"px";ui.faces.style.left=(L.narrow?4:18)+"px";
    ui.hud.style.left=L.cx+'px';ui.hud.style.top=L.hudY+'px';
    // Quy Lão nổi ở mép hồ bên trái đài, dưới đường chân trời.
    const size=L.narrow?52:Math.max(64,Math.min(100,L.R*0.4));
    const x=L.narrow?L.stage.w-size*0.62:Math.max(size*0.6,L.dai.x*0.5);
    const y=L.narrow?L.water+(L.stage.h-L.water)*0.45:(L.horizon+L.water)/2+L.R*0.15;
    Object.assign(ui.quy.style,{left:(x-size/2)+'px',top:(y-size/2)+'px',width:size+'px',height:size+'px'});
  }
  function renderHud(){
    const t=timer();
    if(t){
      const heat=Math.min(1,checkedMilliseconds(t,Date.now())/(t.duration*60000));
      ui.hud.className='lc-hud live';
      ui.hud.innerHTML=t.status==='review'?'<b class="wait">Lửa đã cháy đủ</b><span>xác nhận để đọc dấu</span>':`<b data-clock>${clockText(timerDisplay(t,Date.now()))}</b><span>${focusRunning(t)?'linh hỏa '+Math.round(heat*100)+'%':'đang ủ'}</span>`;
      return;
    }
    const h=sceneHour(),s=SKY.shichenOf(h);
    ui.hud.className='lc-hud';
    ui.hud.innerHTML=`<b>Giờ ${s.name}</b><span>${CD.hourLabel(Math.floor(h*60)/60)}${previewHour!==null?' · xem trước':''} · ${dayName(viewDay)}</span>`;
  }

  // --- Thiết lập giao diện (khóa riêng, không chứa tiến trình) ---
  function openSettings(){
    ui.dialog.innerHTML=`<h3>Thiết lập Cốt Đài</h3>
      <fieldset class="nd-field"><legend>Lời dẫn của Quy Lão</legend>
        ${Object.entries(GUIDE_MODES).map(([id,m])=>`<label><input type="radio" name="guide" value="${id}" ${prefs.guide===id?'checked':''}> <b>${m.name}</b><small>${m.line}</small></label>`).join('')}</fieldset>
      <fieldset class="nd-field"><legend>Âm thanh</legend>
        <label>Nhạc Cốt Đài <input type="range" name="music" min="0" max="100" step="5" value="${prefs.music}"> <output>${prefs.music}</output></label>
        <label>Khi đang nung <select name="focusMusic"><option value="off" ${prefs.focusMusic==='off'?'selected':''}>Tắt nhạc</option><option value="soft" ${prefs.focusMusic==='soft'?'selected':''}>Nền rất nhẹ, không giai điệu</option></select></label>
        <label><input type="checkbox" name="sfx" ${prefs.sfx?'checked':''}> Tiếng nứt, chuông và gió</label>
        <p class="lc-mute">Âm thanh tổng theo nút Âm thanh trên cùng; mặc định theo thiết lập tắt âm của game chính.</p></fieldset>
      <p class="lc-mute">Thiết lập lưu ở khóa <code>${ND.UI_KEY}</code>, không chứa tiến trình. Đặt lại không mất dấu khắc hay căn cốt.</p>
      <form method="dialog" class="lc-actions"><button class="lc-go" value="ok">Xong</button><button class="lc-ghost" value="reset" data-act="reset-ui">Đặt lại thiết lập</button></form>`;
    ui.dialog.showModal();
    const sync=()=>{
      const f=ui.dialog;
      prefs={...prefs,guide:f.querySelector('[name=guide]:checked')?.value??prefs.guide,music:Number(f.querySelector('[name=music]').value),
        focusMusic:f.querySelector('[name=focusMusic]').value,sfx:f.querySelector('[name=sfx]').checked};
      prefs=ND.readUi(JSON.stringify(prefs));
      f.querySelector('output').textContent=prefs.music;
      savePrefs();applySound();
    };
    ui.dialog.oninput=sync;ui.dialog.onchange=sync;
    ui.dialog.addEventListener('close',()=>{
      if(ui.dialog.returnValue==='reset'){try{base.removeItem(ND.UI_KEY);}catch{}prefs=ND.readUi(null);applySound();say('Đã đặt lại thiết lập Cốt Đài. Tiến trình giữ nguyên.');}
      if(prefs.guide==='silent'&&spoken?.auto)spoken=null;
      ui.dialog.oninput=ui.dialog.onchange=null;render();
    },{once:true});
  }

  // --- Hành động ---
  // Việc mặc định để nung: việc đã khấn còn nguội, nếu không thì việc khấn đầu tiên.
  function defaultHole(){
    const holes=CD.boneOf(state,ritual,today()).holes.filter(h=>h.seeded);
    return holes.find(h=>!h.fulfilled)?.task??holes[0]?.task??null;
  }
  async function startFocus(minutes,hole){
    const task=hole&&state.tasks.find(t=>t.id===hole);
    const linkable=task&&canLinkFocus(state,task,new Date());
    const at=new Date();
    const r=await dispatch({type:'focusStart',minutes,...(linkable?{task:hole}:{})});
    if(r?.state.timer){
      const id=r.state.timer.id;
      await updateRitual(x=>CD.noteStart(x,id,hole,at)).catch(error=>say(error.message));
      faceTarget=0;viewDay=today();tab='luyen';spoken=null;
      scene.burst('ignite');if(sound&&prefs.sfx)ignite();
      say(linkable?'Linh hỏa bùng lên. Phút tập trung sẽ cộng vào “'+task.title+'”.':'Linh hỏa bùng lên.');
    }
  }
  async function act(name,el){
    if(name==='sound'){
      sound=!sound;primed=true;
      if(sound){sfx();khuc.setHour(sceneHour());khuc.setState(musicState());}
      applySound();khuc.setEnabled(sound);
      if(immersive){if(sound)ambient.start();else ambient.stop();}
      return;
    }
    if(name==='settings'){openSettings();return;}
    if(name==='immerse'){immersive=!immersive;document.body.classList.toggle('immersive',immersive);for(const b of document.querySelectorAll('[data-act=immerse]'))b.setAttribute('aria-pressed',String(immersive));
      if(immersive&&sound)ambient.start();else ambient.stop();
      khuc.setState(musicState());
      if(immersive)say('Nhập định. Theo vòng sáng trên đài sen: hít vào khi vòng nở, thở ra khi vòng thu. Bấm Nhập định lần nữa để trở lại.');
      return;}
    if(name==='reset-sample'){clearSample(base);location.reload();return;}
    if(name==='hush'){spoken=null;render();return;}
    if(name==='ask'){
      const st=ND.daoState(state,ritual);
      speak(stateLine(st,false)??ND.lineFor('carved',{ui:prefs,auto:false}),{auto:false});
      if(sound&&prefs.sfx)bell(PENTA[2]*0.5,0.035);
      render();return;
    }
    if(!playable())return;
    if(name==='go-gieo'){tab='gieo';faceTarget=0;viewDay=today();slot=slot??'task';}
    if(name==='go-luyen'){tab='luyen';faceTarget=0;viewDay=today();}
    if(name==='go-khai'){tab='khai';viewDay=today();faceTarget=CD.boneOf(state,ritual,viewDay).cracks.length?1:0;}
    if(name==='go-hoan'){tab='hoan';faceTarget=1;speak(ND.lineFor('growth',{ui:prefs}));}
    if(name==='go-nghiem'){
      const st=ND.daoState(state,ritual);
      tab='khai';viewDay=today();faceTarget=1;render();
      document.getElementById('nghiem-'+st.owed)?.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});
      return;
    }
    if(name==='later'){const st=ND.daoState(state,ritual);later.add(el.dataset.vday??st.owed);spoken=null;say('Để sau. Không ghi gì; ngươi có thể nghiệm đến hết ngày mai.');}
    if(name==='repeat'){
      const rep=ND.repeatCandidate(state,ritual);
      if(rep){draft.tasks=rep.tasks;draft.hour=rep.hour;draft.obstacle=rep.obstacle;draft.answer=rep.answer;repeatUsed=true;slot=null;
        tab='gieo';faceTarget=0;viewDay=today();say('Đã điền lời khấn hôm '+ND.dayLabel(rep.from)+'. Sửa nếu cần rồi bấm Khấn.');}
    }
    if(name==='sow'){
      try{
        fillDraft();
        const before=ritual.days[today()]?.seeds.map(s=>s.task)??[];
        const input={tasks:draft.tasks??[],hour:draft.hour??null,obstacle:draft.obstacle??null,answer:draft.answer??null};
        const live=state;
        await updateRitual(r=>CD.sow(r,live,input,new Date()));
        faceTarget=0;viewDay=today();slot=null;
        const bone=CD.boneOf(state,ritual,today());
        bone.holes.forEach((h,i)=>{if(h.seeded&&!before.includes(h.task)){anim.drill[i]=0;setTimeout(()=>{scene.burst('drill',i,false);if(sound&&prefs.sfx)bell(PENTA[i%7]*0.5,0.05);},i*180);}});
        khuc.sting('vow');
        say('Lời khấn đã khắc. '+(ritual.days[today()].seeds.length?ritual.days[today()].seeds.length+' lỗ khoét trên mặt sau xương.':'Triệu đã ghi.'));
        tab='luyen';draft.hole=null;
      }catch(error){say(error.message);}
    }
    if(name==='quick'){
      await startFocus(draft.minutes??25,defaultHole());
    }
    if(name==='start'){if(draft.hole===null)draft.hole=defaultHole()??'';await startFocus(draft.minutes??25,draft.hole||null);}
    const t=state.timer;
    if(name==='pause'&&t)await dispatch({type:'focusPause',id:t.id});
    if(name==='resume'&&t)await dispatch({type:'focusResume',id:t.id});
    if(name==='end'&&t)await dispatch({type:'focusEnd',id:t.id});
    if(name==='cancel'&&t){const r=await dispatch({type:'focusCancel',id:t.id});if(r)say(r.message);}
    if(name==='confirm'&&t){
      const extra=Number(document.querySelector('[data-extra]')?.value??0);
      const id='focus:'+t.id,start=ritual.starts[t.id]??null;
      const tierBefore=growth?.tier.index??0;
      const r=await dispatch({type:'focusConfirm',id:t.id,extra});
      if(r&&state.grants[id]){
        lastResult={id,message:r.message};
        await seal();
        const bone=CD.boneOf(state,ritual,today());
        const crack=bone.cracks.find(c=>c.id===id),scorch=bone.scorches.find(c=>c.id===id);
        const hole=bone.holes.find(h=>h.cracks.includes(crack)),title=hole?.task?hole.title:'';
        const tierAfter=CD.growthOf(state,ritual).tier;
        // Một câu duy nhất cho lượt này: mốc căn cốt mới, nếu không thì lời đọc phiên.
        lastStateKey=stateKey(ND.daoState(state,ritual));
        if(tierAfter.index>tierBefore){speak(ND.lineFor('growth_milestone',{ui:prefs,vars:{'cảnh giới':tierAfter.name}}));setTimeout(()=>khuc.sting('milestone'),900);}
        else speak(ND.resultLine({crack,scorch,start,title,minutes:(crack??scorch)?.minutes},{ui:prefs}));
        if(crack){crackMoment(id);setTimeout(()=>khuc.sting('carve'),700);}
        else{tab='khai';viewDay=today();say('Phiên ngắn hơn '+CD.CRACK_MIN+' phút để lại một vết xém. Thành quả Bế quan vẫn được ghi.');}
      }
    }
    render();
  }
  function crackMoment(grantId){
    viewDay=today();tab='khai';
    const bone=CD.boneOf(state,ritual,today());
    const crack=bone.cracks.find(c=>c.id===grantId);
    const hole=Math.max(0,bone.holes.findIndex(h=>h.cracks.includes(crack)));
    faceTarget=1;
    anim.reveal[grantId]=0;anim.delay=reduced?0:0.6;
    if(crack?.trueTime)anim.glyph.thoi=0;
    setTimeout(()=>{
      scene.burst('crack',hole,true);
      if(crack?.trueTime)setTimeout(()=>scene.burst('jade',hole,true),420);
      if(sound&&prefs.sfx)crackSound(crack?.trueTime);
      if(!reduced)navigator.vibrate?.(40);
      anim.flash=1;
    },reduced?0:600);
    say('Bốc! Xương nứt · '+(crack?.minutes??0)+' phút'+(crack?.trueTime?' · Chân Thời, nhánh ngọc hiện.':'.'));
  }

  document.addEventListener('click',async event=>{
    const el=event.target.closest('button');
    if(!el||el.closest('dialog')&&!el.dataset.source)return;
    const d=el.dataset;
    if(d.source){
      if(d.source===source)return;
      if(d.source==='that'){
        ui.dialog.innerHTML=`<h3>Dùng Sổ thật?</h3>
          <p>Cốt Đài sẽ <b>đọc</b> mục tiêu, ngày nghỉ và phiên Bế quan trong bản lưu chính.</p>
          <p>Chỉ khi ngươi nhóm lửa, kết thúc hoặc xác nhận phiên, trang mới <b>ghi phiên Bế quan</b> bằng đúng luồng của game chính. Không thêm trường mới vào bản lưu. Nên thử dữ liệu mẫu trước.</p>
          <form method="dialog" class="lc-actions"><button class="lc-go" value="ok">Dùng Sổ thật</button><button class="lc-ghost" value="no">Ở lại dữ liệu mẫu</button></form>`;
        ui.dialog.showModal();
        ui.dialog.addEventListener('close',()=>{if(ui.dialog.returnValue==='ok'){params.set('nguon','that');location.search=params.toString();}},{once:true});
        return;
      }
      params.delete('nguon');location.search=params.toString();return;
    }
    if(d.tab){tab=d.tab;if(tab==='luyen'||tab==='gieo'){faceTarget=0;viewDay=today();}if(tab==='khai')faceTarget=1;
      if(tab==='hoan')speak(ND.lineFor('growth',{ui:prefs}));
      render();return;}
    if(d.face!==undefined){faceTarget=Number(d.face);render();return;}
    if(d.view){
      viewDay=d.view;faceTarget=CD.boneOf(state,ritual,viewDay).cracks.length?1:0;
      const i=Number(d.chime);scene.kickChime(i);if(sound&&prefs.sfx)bell(PENTA[i%7],0.07);
      if(tab==='gieo'||tab==='luyen')tab='khai';
      render();return;
    }
    if(d.slot){
      slot=slot===d.slot?null:d.slot;
      if(slot==='hour'&&!habitSaid){const hl=ND.habitLine(ND.habitOf(ritual));if(hl&&speak(ND.lineFor('habit',{ui:prefs,vars:hl})))habitSaid=true;}
      render();return;
    }
    if(d.pick!==undefined){
      touched=true;
      const list=draft.tasks??[];
      draft.tasks=list.includes(d.pick)?list.filter(x=>x!==d.pick):[...list,d.pick].slice(0,CD.MAX_SEEDS);
      render();return;
    }
    if(d.hour){
      touched=true;
      if(d.hour==='clear')draft.hour=null;
      else{
        const now=new Date(),start=draft.hour??Math.ceil((now.getHours()+now.getMinutes()/60)*4)/4;
        draft.hour=draft.hour===null?start%24:((draft.hour+Number(d.hour)*0.25)%24+24)%24;
      }
      render();return;
    }
    if(d.obstacle){
      touched=true;
      const next=d.obstacle==='none'?null:d.obstacle;
      draft.obstacle=next;if(!next)draft.answer=null;
      slot=next&&!draft.answer?'answer':null;render();return;
    }
    if(d.answer){touched=true;draft.answer=draft.answer===d.answer?null:d.answer;slot=null;render();return;}
    if(d.hole!==undefined){draft.hole=d.hole;render();return;}
    if(d.minutes){draft.minutes=Number(d.minutes);render();return;}
    if(d.verdict){
      try{
        const wasMet=ritual.days[d.vday]?.verdict==='met';
        await updateRitual(r=>CD.judge(r,d.vday,d.verdict,new Date()));
        await seal();
        if(d.verdict==='met'&&!wasMet){viewDay=d.vday;faceTarget=1;anim.glyph.chuong=0;setTimeout(()=>scene.burst('jade',0,true),200);if(sound&&prefs.sfx)crackSound(true);khuc.sting('answer');}
        lastStateKey=stateKey(ND.daoState(state,ritual));
        speak(ND.lineFor(d.verdict,{ui:prefs}));
        say(CD.VERDICTS[d.verdict].line);
      }catch(error){say(error.message);}
      render();return;
    }
    if(d.act){el.disabled=true;try{await act(d.act,el);}finally{el.disabled=false;}}
  });
  ui.chimes.addEventListener('pointerover',e=>{const b=e.target.closest('[data-chime]');if(b){const i=Number(b.dataset.chime);if(hoverChime!==i){hoverChime=i;scene.kickChime(i);}}});
  ui.chimes.addEventListener('pointerout',e=>{if(!e.relatedTarget?.closest?.('[data-chime]'))hoverChime=null;});

  // --- Thiên Bàn: chạm/kéo để đặt Triệu tinh ---
  const canPlace=()=>playable()&&!timer();
  function dialHour(e){
    const r=ui.canvas.getBoundingClientRect();
    const a=scene.dialHit(e.clientX-r.left,e.clientY-r.top);
    return a===null?null:SKY.hourAt(a);
  }
  ui.canvas.addEventListener('pointerdown',e=>{
    const h=dialHour(e);
    if(h===null||!canPlace())return;
    if(tab!=='gieo'){tab='gieo';viewDay=today();faceTarget=0;}
    fillDraft();slot='hour';touched=true;
    dragging=true;ui.canvas.setPointerCapture(e.pointerId);
    draft.hour=h;if(sound&&prefs.sfx)bell(PENTA[Math.floor(h/24*7)%7],0.03);render();
  });
  ui.canvas.addEventListener('pointermove',e=>{
    const h=dialHour(e);
    hoverHour=canPlace()?h:null;
    ui.canvas.style.cursor=hoverHour!==null?'grab':'';
    if(dragging&&h!==null&&h!==draft.hour){draft.hour=h;render();}
  });
  const stopDrag=()=>{if(dragging){dragging=false;say('Triệu tinh ở '+CD.hourLabel(draft.hour)+' · giờ '+SKY.shichenOf(draft.hour).name+'. Bấm Khấn để ghi.');}};
  ui.canvas.addEventListener('pointerup',stopDrag);ui.canvas.addEventListener('pointercancel',stopDrag);
  ui.canvas.addEventListener('pointerleave',()=>{hoverHour=null;});

  // --- Nhịp đồng hồ: như pulse của game chính, chỉ ghi khi phiên do tab này giữ ---
  let ticking=false;
  async function pulse(){
    renderHud();
    const t=state?.timer;
    if(!t||ticking)return;
    const now=Date.now(),gap=now-(t.at??now);
    const due=!t.status||focusRunning(t)&&(gap<0||gap>MAX_GAP_MS||t.owner===client&&(gap>=CHECKPOINT_MS||now>=t.end));
    if(!due)return;
    ticking=true;
    try{
      const before=t.status;
      const r=await dispatch({type:'tick',id:t.id});
      if(r&&(state.timer?.status!==before||state.timer?.id!==t.id)){
        if(state.timer?.status==='review'){if(sound&&prefs.sfx)bell(659,0.08);tab='luyen';}
        render();
      }
    }finally{ticking=false;}
  }
  setInterval(()=>void pulse(),1000);
  setInterval(()=>{khuc.setHour(sceneHour());const k=stateKey(ND.daoState(state,ritual));if(k!==lastStateKey)render();},60000);
  window.addEventListener('pagehide',()=>{
    const t=state?.timer;
    if(!focusRunning(t)||t.owner!==client)return;
    const commit=()=>{
      const live=read(store);
      if(live.timer?.id!==t.id||live.timer.owner!==client||!focusRunning(live.timer))return;
      const next=apply(live,{type:'focusPause',id:t.id,client},new Date()).state;
      if(next!==live)write(store,next);
    };
    if(navigator.locks)void navigator.locks.request(lockName,{ifAvailable:true},lock=>{if(lock)commit();}).catch(()=>{});
    else try{commit();}catch{}
  });
  window.addEventListener('storage',event=>{
    const key=source==='that'?event.key:event.key?.slice(SAMPLE_PREFIX.length);
    if(event.key===ND.UI_KEY){prefs=ND.readUi(event.newValue);applySound();render();return;}
    if(event.key===null||key===SAVE_KEY||key===CD.RITUAL_KEY){load();render();}
  });
  addEventListener('resize',()=>requestAnimationFrame(placeOverlay));

  // --- Vòng vẽ ---
  const scene=createScene(ui.canvas,{reduced});
  document.body.classList.toggle('no-gl',!scene.gl);
  let last=performance.now(),lastPanel='',immerse=0,wasInhale=null,habitHalo=[],habitAt=0;
  function panelBox(){
    if(immersive)return {w:0,h:0};
    const r=ui.scroll.getBoundingClientRect();
    return innerWidth<760?{w:0,h:Math.max(0,innerHeight-r.top)}:{w:Math.max(0,innerWidth-r.left),h:0};
  }
  function loop(now){
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    const step=reduced?1:dt*2.2;
    face+=Math.sign(faceTarget-face)*Math.min(Math.abs(faceTarget-face),step);
    focusSky+=((tab==='hoan'?1:0)-focusSky)*Math.min(1,reduced?1:dt*2.5);
    for(const k of Object.keys(anim.drill)){anim.drill[k]=Math.min(1,anim.drill[k]+(reduced?1:dt*2.5));if(anim.drill[k]>=1)delete anim.drill[k];}
    if(anim.delay>0)anim.delay-=dt;
    else{
      for(const k of Object.keys(anim.reveal)){anim.reveal[k]=Math.min(1,anim.reveal[k]+(reduced?1:dt*1.1));if(anim.reveal[k]>=1)delete anim.reveal[k];}
      for(const k of Object.keys(anim.glyph)){anim.glyph[k]=Math.min(1,anim.glyph[k]+(reduced?1:dt*0.8));if(anim.glyph[k]>=1)delete anim.glyph[k];}
    }
    anim.flash=Math.max(0,anim.flash-dt*0.9);
    const {bone,heating,heat}=sceneBone();
    const arcs=state?.profile?SKY.daySessions(state,ritual,viewDay).arcs:[];
    if(now-habitAt>5000){habitAt=now;habitHalo=state?.profile?ND.habitOf(ritual).halo:[];}
    const panel=panelBox();
    immerse+=((immersive?1:0)-immerse)*Math.min(1,reduced?1:dt*1.5);
    const cyc=(now/1000)%10,inhale=cyc<4;
    const breath=reduced?0.5:inhale?0.5-0.5*Math.cos(Math.PI*cyc/4):0.5+0.5*Math.cos(Math.PI*(cyc-4)/6);
    if(immersive&&inhale!==wasInhale){
      wasInhale=inhale;
      ui.breath.querySelector('b').textContent=inhale?'Hít vào':'Thở ra';
      ui.breath.querySelector('span').textContent=inhale?'vòng sáng nở':'vòng sáng thu';
      if(!inhale&&sound&&prefs.sfx&&(growth?.tier.index??0)>=4)bell(PENTA[0]*0.5,0.03);
    }
    scene.frame(now/1000,dt,{cotVan:chimeCotVan,immerse,breath,hour:sceneHour(),bone,face,tier:growth?.tier.index??0,heat,heating,
      drill:anim.drill,reveal:anim.reveal,glyph:anim.glyph,flash:anim.flash,
      arcs,omen:omenHour(),hoverHour,dragging,habit:tab==='gieo'&&!timer()?habitHalo:null,
      viewIndex:chimeBones.findIndex(b=>b.day===viewDay),hoverChime,
      canCot:growth?.canCot??0,honVan:growth?.honVan??0,tierNames:CD.TIERS.map(t=>t.name),focusSky,cotDu:growth?.cotDu??0,panel});
    const key=JSON.stringify(panel)+innerWidth+'x'+innerHeight;
    if(key!==lastPanel){lastPanel=key;placeOverlay();}
    requestAnimationFrame(loop);
  }
  if(state?.timer?.phase==='focus')tab='luyen';
  applySound();
  render();
  faceTarget=face=tab==='khai'||tab==='hoan'?1:0;
  requestAnimationFrame(loop);
  if(ritualBroken)say('Dữ liệu nghi thức cũ không đọc được. Bản gốc sẽ được giữ ở khóa .hong khi ngươi khấn lần tới.');
  window.__cotDai={get state(){return state;},get ritual(){return ritual;},get prefs(){return prefs;},source,version:'md3a.3',get scene(){return scene;},khuc,
    get spoken(){return spoken;},get tab(){return tab;}};
}
