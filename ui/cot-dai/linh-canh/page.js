// MD3a.1 · Cốt Đài Linh Cảnh (?khac=2). Tái hình dung MD3a: cảnh sống theo giờ thật thay cho biểu mẫu.
//  - Thiên Bàn: ngày 24 giờ quanh mảnh xương; kéo Triệu tinh để đoán giờ, phiên Bế quan thành cung sáng.
//  - Xương WebGL được mặt trời/trăng trên Thiên Bàn chiếu sáng; nung thì xuyên sáng hổ phách.
//  - Giáp Cốt Lục treo trên xà như chuông gió; Hoán Cốt kéo màn đêm để thấy chòm Long Cốt.
// Ranh giới dữ liệu giữ nguyên MD3a: dữ liệu mẫu mặc định ở khóa có tiền tố; Sổ thật chỉ ghi Bế quan qua
// engine.apply + storage.write. Nghi thức ở khóa riêng, nay ghi trong khóa Web Locks và đọc lại bản mới nhất.
import {apply} from '../../../game/engine.js';
import {read,write,SAVE_KEY} from '../../../game/storage.js';
import {canLinkFocus,checkedMilliseconds,CHECKPOINT_MS,focusPlan,focusRunning,MAX_GAP_MS,timerDisplay} from '../../../game/focus.js';
import * as CD from '../../../game/cot-dai.js';
import * as SKY from '../../../game/cot-dai-sky.js';
import {buildSample,clearSample,prefixedStorage,SAMPLE_PREFIX} from '../../../game/cot-dai-sample.js';
import {dayDate,today} from '../../../game/tasks.js';
import {cotVanOf,tierDays,KINDS} from '../../../game/cot-van.js';

const params=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const clockText=sec=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
const timeOf=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');};
const dayName=day=>{const d=dayDate(day);if(day===today())return 'Hôm nay';return ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);};
// Đồng hồ cảnh: ?gio=19.5 để xem trước cảnh ở giờ khác (chỉ đổi ánh sáng, không đổi giờ ghi phiên).
const previewHour=params.has('gio')?Number(params.get('gio')):null;
// Phần mở rộng (vd. Quy Lão ?khac=6) có thể điều khiển giờ cảnh; không có phần mở rộng thì như MD3a.2.
let extension=null;
const sceneHour=()=>extension?.hour?.()??(previewHour!==null&&Number.isFinite(previewHour)?previewHour:SKY.hourOf());

const STEPS=[
  ['gieo','Gieo Cốt','種','Định mệnh từ, đặt Triệu tinh'],
  ['luyen','Luyện Cốt','煉','Bế quan, nung lỗ'],
  ['khai','Khai Cốt','啟','Xương nứt, đọc triệu'],
  ['hoan','Hoán Cốt','換','Long Cốt lớn dần'],
];

function mount(V,label){
  document.title=V?'Linh Cảnh Hóa Hình — Thiên Mệnh':'Cốt Đài Linh Cảnh — Thiên Mệnh';
  for(const link of document.querySelectorAll('link[rel=stylesheet]'))link.remove();
  const css=document.createElement('link');css.rel='stylesheet';css.href='/ui/cot-dai/linh-canh/linh-canh.css';document.head.append(css);
  document.body.innerHTML=`<div class="lc-app">
  <canvas class="lc-scene" role="img" aria-label="Cốt Đài: Thiên Bàn mười hai canh giờ quanh mảnh xương trên đài đá"></canvas>
  <header class="lc-top">
    <div class="lc-brand"><b>Cốt Đài</b><span>${label??(V?'Linh Cảnh Hóa Hình · MD3a.2':'Linh Cảnh · MD3a.1')}</span></div>
    <nav aria-label="Nguồn dữ liệu và lối đi">
      <button class="lc-chip" data-source="mau">Dữ liệu mẫu</button>
      <button class="lc-chip real" data-source="that">Sổ thật</button>
      <button class="lc-chip" data-act="sound" aria-pressed="true">Âm thanh</button>
      <button class="lc-chip" data-act="immerse" aria-pressed="false">Nhập định</button>
      ${label?'<a class="lc-chip" href="/?khac=3">Bản MD3a.2</a>':V?'<a class="lc-chip" href="/?khac=2">Bản MD3a.1</a>':'<a class="lc-chip" href="/?khac=1">Bản MD3a</a>'}
      <a class="lc-chip" href="/">Về làng</a>
    </nav>
  </header>
  <div class="lc-chimes" aria-label="Giáp Cốt Lục · bảy ngày"></div>
  <div class="lc-faces" role="group" aria-label="Mặt xương">
    <button data-face="0">Mặt sau · ý định</button><button data-face="1">Mặt trước · đã thành</button>
  </div>
  <div class="lc-hud" aria-live="off"></div>
  <aside class="lc-scroll" aria-label="Linh Quyển">
    <p class="lc-oracle" role="status" aria-live="polite"></p>
    <nav class="lc-tabs" role="tablist">${STEPS.map(([id,name,glyph,line])=>`<button role="tab" data-tab="${id}" id="tab-${id}" aria-controls="sheet"><i aria-hidden="true">${glyph}</i><b>${name}</b><small>${line}</small></button>`).join('')}</nav>
    <div class="lc-sheet" id="sheet" role="tabpanel"></div>
    <p class="lc-note" data-note></p>
  </aside>
  <p class="lc-status" role="status" aria-live="polite"></p>
  <div class="lc-breath" aria-hidden="true"><b></b><span></span></div>
  <dialog class="lc-dialog"></dialog>
</div>`;
  const q=s=>document.querySelector(s);
  if(V)document.body.classList.add('hoa-hinh');
  return {breath:q('.lc-breath'),canvas:q('.lc-scene'),sheet:q('#sheet'),oracle:q('.lc-oracle'),status:q('.lc-status'),hud:q('.lc-hud'),
    chimes:q('.lc-chimes'),faces:q('.lc-faces'),scroll:q('.lc-scroll'),note:q('[data-note]'),dialog:q('dialog')};
}

// --- Âm thanh tổng hợp tại chỗ ---
let audio=null;
const ac=()=>(audio??=new AudioContext());
function crackSound(jade){
  try{
    const a=ac(),t=a.currentTime,len=0.4,buf=a.createBuffer(1,a.sampleRate*len,a.sampleRate),data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++){const k=i/data.length;data[i]=(Math.random()*2-1)*Math.pow(1-k,4)*(Math.random()<0.08?1:0.4);}
    const src=a.createBufferSource();src.buffer=buf;
    const band=a.createBiquadFilter();band.type='bandpass';band.frequency.value=2200;band.Q.value=0.8;
    const gain=a.createGain();gain.gain.value=0.5;
    src.connect(band).connect(gain).connect(a.destination);src.start(t);
    const thump=a.createOscillator(),tg=a.createGain();
    thump.frequency.setValueAtTime(140,t);thump.frequency.exponentialRampToValueAtTime(48,t+0.25);
    tg.gain.setValueAtTime(0.35,t);tg.gain.exponentialRampToValueAtTime(0.001,t+0.3);
    thump.connect(tg).connect(a.destination);thump.start(t);thump.stop(t+0.32);
    if(jade)bell(1318,0.12,0.18);
  }catch{}
}
function bell(freq,vol=0.06,delay=0){
  try{
    const a=ac(),t=a.currentTime+delay;
    for(const [mult,v] of [[1,1],[2.76,0.35],[5.4,0.12]]){
      const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=freq*mult;
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol*v,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6/mult+0.3);
      o.connect(g).connect(a.destination);o.start(t);o.stop(t+2);
    }
  }catch{}
}
// Ngũ cung cho chuông Giáp Cốt: mỗi ngày một nốt.
const PENTA=[523,587,659,784,880,1047,1175];
function ignite(){
  try{
    const a=ac(),t=a.currentTime,buf=a.createBuffer(1,a.sampleRate*0.9,a.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length)*0.5;
    const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='lowpass';
    f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(1800,t+0.6);
    const g=a.createGain();g.gain.value=0.25;s.connect(f).connect(g).connect(a.destination);s.start(t);
  }catch{}
}

// MD3a.2 · Âm Nhập định: gió qua trúc (nhiễu lọc, dao động chậm), một nền trầm, chuông gió ngũ cung rải thưa.
const ambient=(()=>{
  let nodes=null,timer=0;
  function start(){
    if(nodes)return;
    try{
      const a=ac(),t=a.currentTime,master=a.createGain();master.gain.setValueAtTime(0.0001,t);master.gain.exponentialRampToValueAtTime(1,t+2.5);master.connect(a.destination);
      const len=a.sampleRate*4,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
      let b=0;for(let i=0;i<len;i++){b=b*0.97+(Math.random()*2-1)*0.03;d[i]=b*3;}
      const wind=a.createBufferSource();wind.buffer=buf;wind.loop=true;
      const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.Q.value=0.6;
      const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=0.07;lg.gain.value=380;lfo.connect(lg).connect(lp.frequency);
      const wg=a.createGain();wg.gain.value=0.05;wind.connect(lp).connect(wg).connect(master);
      const drones=[98,146.8].map((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.value=i?0.008:0.012;o.connect(g).connect(master);o.start();return o;});
      wind.start();lfo.start();
      nodes={master,wind,lfo,drones};
      const ring=()=>{if(!nodes)return;bell(PENTA[Math.floor(Math.random()*PENTA.length)]*(Math.random()<0.5?1:0.5),0.018+Math.random()*0.015);timer=setTimeout(ring,4000+Math.random()*6000);};
      timer=setTimeout(ring,2500);
    }catch{nodes=null;}
  }
  function stop(){
    clearTimeout(timer);if(!nodes)return;
    const n=nodes;nodes=null;
    try{const t=audio.currentTime;n.master.gain.cancelScheduledValues(t);n.master.gain.setValueAtTime(n.master.gain.value,t);n.master.gain.exponentialRampToValueAtTime(0.0001,t+1.2);
      setTimeout(()=>{for(const o of [n.wind,n.lfo,...n.drones])try{o.stop();}catch{}n.master.disconnect();},1400);}catch{}
  }
  return {start,stop};
})();

export async function startLinhCanh(opts={}){
  const V=opts.variant==='md3a2';
  const ui=mount(V,opts.label);
  if(opts.extend)extension=await opts.extend({root:document.querySelector('.lc-app'),params});
  const {createScene}=V?await import('./scene-hoa-hinh.js'):await import('./scene.js');
  // sampleOnly: bản thử không bao giờ đọc hay ghi Sổ thật (nút Sổ thật bị gỡ).
  const source=!opts.sampleOnly&&params.get('nguon')==='that'?'that':'mau';
  if(opts.sampleOnly)document.querySelector('[data-source=that]')?.remove();
  const base=localStorage;
  const store=source==='that'?base:prefixedStorage(base);
  const lockName=source==='that'?SAVE_KEY:SAMPLE_PREFIX+SAVE_KEY;
  const ritualLock=lockName+':cot-dai';
  const atomically=(name,fn)=>navigator.locks?navigator.locks.request(name,fn):fn();
  const client=crypto.randomUUID();
  let sound=true,immersive=false,tab=params.get('buoc')??'',face=0,faceTarget=0,viewDay=today();
  let state,ritual,ritualBroken=false,lastResult=null,growth=null;
  let focusSky=0,hoverHour=null,dragging=false,hoverChime=null;
  const anim={drill:{},reveal:{},glyph:{},flash:0,delay:0};
  const draft={tasks:null,hour:undefined,obstacle:undefined,answer:undefined,minutes:null,hole:null};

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
  // Ghi nghi thức trong khóa: đọc lại bản mới nhất (tab khác có thể vừa ghi), áp thay đổi rồi mới ghi.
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
  // Đóng Ấn ký: dấu ngày đã khắc và Chân Văn được giữ vĩnh viễn ở khóa nghi thức.
  async function seal(){
    if(!state?.profile)return;
    if(CD.sealMarks(ritual,state)===ritual)return;
    const live=state;
    await updateRitual(r=>CD.sealMarks(r,live)).catch(()=>{});
  }
  load();
  await seal();

  for(const b of document.querySelectorAll('[data-source]'))b.setAttribute('aria-pressed',String(b.dataset.source===source));
  ui.note.innerHTML=source==='mau'?
    'Đang dùng <b>dữ liệu mẫu</b> riêng (bảy ngày dựng sẵn). Tiến trình thật không bị đọc hay ghi. <button class="lc-link" data-act="reset-sample">Dựng lại dữ liệu mẫu</button>':
    'Đang dùng <b>Sổ thật</b>. Chỉ phiên Bế quan được ghi vào bản lưu, qua đúng luồng của game chính. Mệnh từ, triệu và Ấn ký nằm ở khóa riêng <code>thien-menh.cot-dai</code>.';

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

  // --- Linh Quyển ---
  function render(){
    if(!['gieo','luyen','khai','hoan'].includes(tab))tab=playable()?SKY.guide(state,ritual).step:'gieo';
    for(const b of document.querySelectorAll('[data-tab]')){
      b.setAttribute('aria-selected',String(b.dataset.tab===tab));
    }
    ui.sheet.setAttribute('aria-labelledby','tab-'+tab);
    for(const b of document.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',String(Number(b.dataset.face)===faceTarget));
    growth=state?.profile?CD.growthOf(state,ritual):null;
    const todayBone=state?.profile?CD.boneOf(state,ritual,today()):null;
    const done={gieo:Boolean(ritual.days[today()]),luyen:Boolean(todayBone?.cracks.length),khai:Boolean(todayBone?.cracks.length),hoan:Boolean(todayBone?.carved)};
    for(const b of document.querySelectorAll('.lc-tabs button'))b.classList.toggle('done',done[b.dataset.tab]);
    const g=playable()?SKY.guide(state,ritual):{line:'Chưa có lữ khách.'};
    ui.oracle.innerHTML='<i aria-hidden="true">卜</i><span><b>Thiên Cơ</b> '+esc(g.line)+'</span>';
    if(!playable()){
      ui.sheet.innerHTML='<h3>Chưa có nhân vật</h3><p>Bản lưu chính chưa có lữ khách. Hãy tạo nhân vật trong làng rồi quay lại, hoặc dùng Dữ liệu mẫu.</p>';
      renderChimes();return;
    }
    ui.sheet.innerHTML={gieo:sheetGieo,luyen:sheetLuyen,khai:sheetKhai,hoan:sheetHoan}[tab]();
    renderChimes();renderHud();
    if(V&&tab==='khai')void paintGiap();
  }

  function sheetGieo(){
    const seed=ritual.days[today()];
    const options=CD.sowable(state,new Date());
    draft.tasks??=seed?seed.seeds.map(s=>s.task):[];
    if(draft.hour===undefined)draft.hour=seed?.hour??null;
    if(draft.obstacle===undefined)draft.obstacle=seed?.obstacle??null;
    if(draft.answer===undefined)draft.answer=seed?.answer??null;
    const picks=options.length?options.map(o=>{
      const on=draft.tasks.includes(o.task),full=!on&&draft.tasks.length>=CD.MAX_SEEDS;
      return `<button class="lc-talis" data-pick="${esc(o.task)}" aria-pressed="${on}" ${full?'disabled':''}><b>${esc(o.title)}</b><small>${o.done?'Đã xong · lỗ hiện Ứng':o.minutes?'Tính phút · Bế quan cộng tiến độ':'Đánh dấu khi xong'}</small></button>`;
    }).join(''):'<p class="lc-mute">Sổ hôm nay chưa có việc trong lịch. Vẫn có thể gieo triệu và nung phiên tự do.</p>';
    const hour=draft.hour;
    const started=Object.values(ritual.starts).some(s=>s.day===today());
    return `<section><h3>Mệnh Từ <small>chọn tối đa ${CD.MAX_SEEDS} · mỗi việc khoét một lỗ</small></h3>
      <div class="lc-talismans">${picks}</div></section>
      <section><h3>Thời Triệu <small>khi nào bắt đầu phiên đầu tiên?</small></h3>
        <div class="lc-omen"><button class="lc-step" data-hour="-1" aria-label="Sớm hơn 15 phút">−</button>
          <output aria-live="polite">${hour===null?'Không đoán':CD.hourLabel(hour)+' · giờ '+SKY.shichenOf(hour).name}</output>
          <button class="lc-step" data-hour="1" aria-label="Muộn hơn 15 phút">+</button>
          ${hour===null?'':'<button class="lc-link" data-hour="clear">Bỏ đoán</button>'}</div>
        <p class="lc-mute">${hour===null?'Chạm hoặc kéo trên vành Thiên Bàn để đặt Triệu tinh.':'Chân Thời nếu bắt đầu trong '+CD.windowLabel(hour)+' — cung ngọc trên Thiên Bàn.'}</p></section>
      <section><h3>Chướng Triệu <small>trở ngại có thể đến, và cách đáp</small></h3>
        <div class="lc-chips">${Object.entries(CD.OBSTACLES).map(([id,o])=>`<button class="lc-pill" data-obstacle="${id}" aria-pressed="${draft.obstacle===id}" title="${esc(o.hint)}">${o.name}</button>`).join('')}</div>
        ${draft.obstacle?`<div class="lc-chips answer">${Object.entries(CD.ANSWERS).map(([id,a])=>`<button class="lc-pill" data-answer="${id}" aria-pressed="${draft.answer===id}">${a.name}</button>`).join('')}</div>`:''}</section>
      <div class="lc-actions"><button class="lc-go" data-act="sow">Gieo Cốt</button>
        <span class="lc-mute">${seed?'Đã gieo lúc '+timeOf(seed.at)+'. Gieo lại sẽ thay mệnh từ'+(started?'; vết nứt đã nung giữ triệu lúc nung.':'.'):'Mọi phần đều tùy chọn.'}</span></div>`;
  }

  function sheetLuyen(){
    const t=state.timer;
    if(t?.phase==='rest')return `<h3>Đang nghỉ giữa phiên</h3><p>Kỳ nghỉ do game chính quản lý. Mở <a href="/">Bế quan trong làng</a> để xem.</p>`;
    if(t){
      const start=ritual.starts[t.id];
      const title=t.linked?.title??(start?.hole?CD.boneOf(state,ritual,today()).holes.find(h=>h.task===start.hole)?.title:'')??'';
      const mine=t.owner===client;
      const extraMax=Math.floor((t.uncertain??0)/60000);
      if(t.status==='review')return `<h3>Lỗ đã nung đủ <small>chờ Khai Cốt</small></h3>
        <p>${title?esc(title)+' · ':''}<b>${Math.floor(t.elapsed/60000)} phút</b> đã ghi nhận.</p>
        ${extraMax?`<p><label>Số phút bổ sung (0–${extraMax}) <input type="number" data-extra min="0" max="${extraMax}" value="0"></label></p><p class="lc-mute">Thời gian khi trang bị ẩn lâu chưa chắc chắn. Chỉ xác nhận phần bạn thật sự tập trung.</p>`:''}
        <div class="lc-actions"><button class="lc-go jade" data-act="confirm">Khai Cốt</button><button class="lc-ghost" data-act="cancel">Bỏ phiên</button></div>`;
      return `<h3>Linh hỏa đang nung <small>${t.mode==='continuous'?'liên tục':'Pomodoro'} · ${t.duration} phút</small></h3>
        <p>${title?esc(title):'Phiên tự do'}${start?' · bắt đầu '+timeOf(start.at):''}</p>
        <p class="lc-mute">Cung hổ phách trên Thiên Bàn dài ra theo phút tập trung. Có thể rời trang; thời gian được ghi như Bế quan trong làng.</p>
        <div class="lc-actions">${focusRunning(t)?
          (mine?'<button class="lc-ghost" data-act="pause">Tạm dừng</button>':'<span class="lc-mute">Phiên đang chạy ở tab khác.</span>')+'<button class="lc-go" data-act="end">Kết thúc phiên</button>':
          '<button class="lc-go" data-act="resume">Tiếp tục nung</button><button class="lc-ghost" data-act="end">Kết thúc</button>'}
          <button class="lc-ghost" data-act="immerse">Nhập định</button></div>`;
    }
    const bone=CD.boneOf(state,ritual,today());
    const plan=focusPlan(state);
    draft.minutes??=25;
    const holes=bone.holes.filter(h=>h.seeded);
    if(draft.hole===null&&holes.length)draft.hole=holes.find(h=>!h.fulfilled)?.task??holes[0].task;
    const seed=ritual.days[today()];
    return `<section><h3>Chọn lỗ để nung</h3>
      <div class="lc-talismans">${holes.map(h=>`<button class="lc-talis" data-hole="${esc(h.task)}" aria-pressed="${draft.hole===h.task}"><b>${esc(h.title)}</b><small>${h.cracks.length?h.cracks.length+' vết nứt':h.fulfilled?'Đã Ứng':'Còn nguội'}</small></button>`).join('')}
        <button class="lc-talis" data-hole="" aria-pressed="${draft.hole===''}"><b>Phiên tự do</b><small>Khoét một lỗ mới</small></button></div></section>
      <section><h3>Thời lượng <small>${plan.mode==='continuous'?'liên tục':'Pomodoro, nghỉ '+plan.rest+' phút'}</small></h3>
        <div class="lc-chips">${[15,25,45,60,90].map(m=>`<button class="lc-pill" data-minutes="${m}" aria-pressed="${draft.minutes===m}">${m} phút</button>`).join('')}</div>
        ${seed?.hour!=null?`<p class="lc-mute">Triệu tinh ${CD.windowLabel(seed.hour)} · bây giờ ${timeOf(Date.now())}</p>`:''}</section>
      <div class="lc-actions"><button class="lc-go" data-act="start">Nhóm linh hỏa · Bế quan</button></div>`;
  }

  function verdictBlock(day){
    const row=ritual.days[day];
    if(!row?.obstacle)return '';
    return `<section><h3>Chướng Triệu ${day===today()?'hôm nay':'hôm qua'} <small>${CD.OBSTACLES[row.obstacle].name}${row.answer?' → '+CD.ANSWERS[row.answer].name:''}</small></h3>
      <div class="lc-chips">${Object.entries(CD.VERDICTS).map(([id,v])=>`<button class="lc-pill" data-verdict="${id}" data-vday="${day}" aria-pressed="${row.verdict===id}">${v.name}</button>`).join('')}</div>
      <p class="lc-mute">${row.verdict?CD.VERDICTS[row.verdict].line:'Không lời đáp nào làm bạn thiệt. Chỉ “đã đáp” khắc thêm Chân Văn.'}</p></section>`;
  }
  function sheetKhai(){
    const bone=CD.boneOf(state,ritual,viewDay);
    const rows=bone.cracks.map(c=>{
      const start=ritual.starts[c.timer];
      const reading=!start?'<span class="lc-tag">nung ngoài Cốt Đài</span>':start.hour==null?'<span class="lc-tag">không đoán giờ</span>':
        c.trueTime?'<span class="lc-tag jade">Chân Thời</span>':'<span class="lc-tag">lệch khung '+CD.windowLabel(start.hour)+'</span>';
      return `<li><i class="${c.trueTime?'jade':''}" aria-hidden="true">${c.trueTime?'卜':'⟋'}</i><div><b>${esc(bone.holes.find(h=>h.cracks.includes(c))?.title??'Phiên')}</b> · ${c.minutes} phút${c.startedAt?' · '+timeOf(c.startedAt)+' giờ '+SKY.shichenOf(SKY.hourOf(new Date(c.startedAt))).name:''}<br>${reading}</div></li>`;
    }).join('');
    const yesterday=CD.recentBones(state,ritual,new Date(),2)[0].day;
    const last=bone.cracks.at(-1),grant=last&&state.grants[last.id];
    return `${V?giapBlock():''}<h3>Khai Cốt — ${dayName(viewDay)} <small>${bone.cracks.length} vết nứt · ${bone.minutes} phút</small></h3>
      ${bone.rest&&!V?'<p>Ngày nghỉ. Vân Nghỉ chạy ngang xương: nghỉ ngơi cũng là tu luyện.</p>':''}
      ${bone.scorches.length?`<p class="lc-mute">${bone.scorches.length} vết xém từ phiên dưới ${CD.CRACK_MIN} phút: đã ghi Bế quan, chưa đủ để xương nứt.</p>`:''}
      ${rows?`<ul class="lc-list">${rows}</ul>`:'<p class="lc-mute">Xương còn lặng. Nhóm linh hỏa ở Luyện Cốt để xương nứt.</p>'}
      ${last?`<p class="lc-result">${lastResult?.id===last.id?esc(lastResult.message):'Thành quả đã ghi một lần: +'+((grant.xp??0)+(grant.linkedXp??0))+' EXP · +'+((grant.spirit??0)+(grant.linkedSpirit??0))+' linh lực.'}</p>`:''}
      ${viewDay===today()||viewDay===yesterday?verdictBlock(viewDay):''}
      ${viewDay===today()&&ritual.days[yesterday]?.obstacle&&!ritual.days[yesterday].verdict?verdictBlock(yesterday):''}`;
  }

  // MD3a.2 · Giáp Cốt xem cận: đủ lớp Cốt Văn của ngày đang xem, kèm nghĩa từng dấu và lời kể ngắn.
  function giapBlock(){
    const tiers=tierDays(state,ritual),cv=cotVanOf(state,ritual,viewDay,tiers);
    const has=Object.fromEntries(cv.marks.map(m=>[m.kind,m]));
    return `<section class="lc-giap"><canvas data-giap="${viewDay}" width="160" height="320" role="img" aria-label="Giáp Cốt ${dayName(viewDay)}"></canvas>
      <div><h3>Giáp Cốt · ${dayName(viewDay)}</h3>
      <ul class="lc-van">${Object.entries(KINDS).map(([k,v])=>`<li class="${has[k]?'on':''}${has[k]?.faint?' faint':''}" style="--c:${v.color}"><img src="/assets/cot-dai/cot-van/${k}-mask.png" alt=""><b>${v.name}</b><small>${has[k]?.tier?'Bước sang '+esc(has[k].tier):has[k]?.faint?'Gặp trở ngại, ghi lại để lần sau':v.means}${has[k]&&has[k].count>1?' · '+has[k].count:''}</small></li>`).join('')}</ul>
      <p class="lc-story">${cv.story.map(esc).join(' ')}</p></div></section>`;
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
    return `<h3>Long Cốt — ${g.tier.name} <small>${g.canCot} đốt sáng</small></h3>
      <p>${g.tier.line}</p>
      <div class="lc-tiers">${CD.TIERS.map((t,i)=>`<span class="${i<=g.tier.index?'on':''} ${i===g.tier.index?'now':''}">${t.name}<small>${t.days} ngày</small></span>`).join('')}</div>
      <div class="lc-meter"><i style="width:${pct}%"></i></div>
      <p class="lc-mute">Mỗi ngày đã khắc thắp một đốt sống rồng trên trời. ${next?'Còn '+(next.days-g.canCot)+' ngày đến '+next.name+'. ':''}Không tính phút, không tắt khi bạn nghỉ. Ấn ký được giữ cả khi chi tiết cũ được dọn.</p>
      <section><h3>Cốt Dư <small>hôm nay ${g.cotDu}/${CD.COT_DU_MAX}</small></h3>
        <div class="lc-power"><img src="/assets/ma-dao/cot-thu/lao.webp" alt="Cốt Lao" class="${g.cotDu?'':'dim'}"><p>Hai tinh thể bên đài sáng theo vết nứt hôm nay. ${g.cotDu?'Lần Cốt Thứ đầu tiên ở U Cốt Lâm sẽ tụ sẵn thành <b>Cốt Lao</b>.':'Chưa có Cốt Dư hôm nay; trận vẫn chơi bình thường.'} <span class="lc-mute">Xem trước; nối vào trận thuộc K2.</span></p></div></section>
      <section><h3>Hồn Văn <small>${g.honVan} Chân Văn · vảy quanh Long Cốt</small></h3>
        ${g.lines.length?`<p>${g.lines.slice(-8).map(l=>`<span class="lc-tag ${l.kind==='thoi'?'jade':'gold'}">${dayName(l.day)} · ${l.kind==='thoi'?'Thời':'Chướng'}</span>`).join(' ')}</p>`:'<p class="lc-mute">Mỗi ngày tối đa hai: Chân Thời và Chân Chướng.</p>'}</section>`;
  }

  // --- Chuông Giáp Cốt và HUD đặt theo bố cục cảnh ---
  let chimeBones=[],chimeCotVan=null;
  function renderChimes(){
    if(!state?.profile){ui.chimes.innerHTML='';return;}
    chimeBones=CD.recentBones(state,ritual,new Date());
    if(V){const tiers=tierDays(state,ritual);chimeCotVan=chimeBones.map(b=>cotVanOf(state,ritual,b.day,tiers));}
    const label=(b,i)=>V?chimeCotVan[i].marks.map(m=>KINDS[m.kind].name).join(', ')||'xương lặng':b.rest?'ngày nghỉ':b.cracks.length?b.cracks.length+' vết nứt':'xương lặng';
    ui.chimes.innerHTML=chimeBones.map((b,i)=>`<button data-view="${b.day}" data-chime="${i}" aria-pressed="${b.day===viewDay}" aria-label="${dayName(b.day)}: ${label(b,i)}"><span>${dayName(b.day)}</span></button>`).join('');
    placeOverlay();
  }
  function placeOverlay(){
    const L=scene.layout;if(!L)return;
    ui.chimes.querySelectorAll('button').forEach((b,i)=>{
      const c=L.chimes[i];if(!c)return;
      Object.assign(b.style,{left:(c.x-c.w/2)+'px',top:(c.top??L.beam.y+6+c.len)+'px',width:c.w+'px',height:c.h+'px'});
    });
    ui.faces.style.top=(L.narrow?(V?L.cy+L.R*0.2:L.hudY-4):L.stage.h-54)+"px";ui.faces.style.left=(L.narrow?(V?4:8):18)+"px";
    ui.hud.style.left=L.cx+'px';ui.hud.style.top=L.hudY+'px';
  }
  function renderHud(){
    const t=timer();
    if(t){
      const heat=Math.min(1,checkedMilliseconds(t,Date.now())/(t.duration*60000));
      ui.hud.className='lc-hud live';
      ui.hud.innerHTML=t.status==='review'?'<b class="wait">Lỗ đã nung đủ</b><span>chờ Khai Cốt</span>':`<b data-clock>${clockText(timerDisplay(t,Date.now()))}</b><span>${focusRunning(t)?'linh hỏa '+Math.round(heat*100)+'%':'đang ủ'}</span>`;
      return;
    }
    const h=sceneHour(),s=SKY.shichenOf(h);
    ui.hud.className='lc-hud';
    ui.hud.innerHTML=`<b>Giờ ${s.name}</b><span>${CD.hourLabel(Math.floor(h*60)/60)}${(extension?.previewing?.()??previewHour!==null)?' · xem trước':''} · ${dayName(viewDay)}</span>`;
  }

  // --- Hành động ---
  async function act(name,el){
    if(name==='sound'){sound=!sound;el.setAttribute('aria-pressed',String(sound));if(V){if(sound&&immersive)ambient.start();else ambient.stop();}return;}
    if(name==='immerse'){immersive=!immersive;document.body.classList.toggle('immersive',immersive);for(const b of document.querySelectorAll('[data-act=immerse]'))b.setAttribute('aria-pressed',String(immersive));
      if(V){if(immersive&&sound)ambient.start();else ambient.stop();if(immersive)say('Nhập định. Theo vòng sáng trên đài sen: hít vào khi vòng nở, thở ra khi vòng thu. Bấm Nhập định lần nữa để trở lại.');}
      return;}
    if(name==='reset-sample'){clearSample(base);location.reload();return;}
    if(!playable())return;
    if(name==='sow'){
      try{
        const before=ritual.days[today()]?.seeds.map(s=>s.task)??[];
        const input={tasks:draft.tasks??[],hour:draft.hour??null,obstacle:draft.obstacle??null,answer:draft.answer??null};
        const live=state;
        await updateRitual(r=>CD.sow(r,live,input,new Date()));
        faceTarget=0;viewDay=today();
        const bone=CD.boneOf(state,ritual,today());
        bone.holes.forEach((h,i)=>{if(h.seeded&&!before.includes(h.task)){anim.drill[i]=0;setTimeout(()=>{scene.burst('drill',i,false);if(sound)bell(PENTA[i%7]*0.5,0.05);},i*180);}});
        say('Đã gieo Cốt. '+(ritual.days[today()].seeds.length?ritual.days[today()].seeds.length+' lỗ khoét trên mặt sau.':'Triệu đã ghi.'));
        tab='luyen';
      }catch(error){say(error.message);}
    }
    if(name==='start'){
      const minutes=draft.minutes??25,hole=draft.hole||null;
      const task=hole&&state.tasks.find(t=>t.id===hole);
      const linkable=task&&canLinkFocus(state,task,new Date());
      const at=new Date();
      const r=await dispatch({type:'focusStart',minutes,...(linkable?{task:hole}:{})});
      if(r?.state.timer){
        const id=r.state.timer.id;
        await updateRitual(x=>CD.noteStart(x,id,hole,at)).catch(error=>say(error.message));
        faceTarget=0;viewDay=today();
        scene.burst('ignite');if(sound)ignite();
        say(linkable?'Linh hỏa bùng lên. Phút tập trung sẽ cộng vào “'+task.title+'”.':'Linh hỏa bùng lên.');
      }
    }
    const t=state.timer;
    if(name==='pause'&&t)await dispatch({type:'focusPause',id:t.id});
    if(name==='resume'&&t)await dispatch({type:'focusResume',id:t.id});
    if(name==='end'&&t)await dispatch({type:'focusEnd',id:t.id});
    if(name==='cancel'&&t){const r=await dispatch({type:'focusCancel',id:t.id});if(r)say(r.message);}
    if(name==='confirm'&&t){
      const extra=Number(document.querySelector('[data-extra]')?.value??0);
      const id='focus:'+t.id;
      const r=await dispatch({type:'focusConfirm',id:t.id,extra});
      if(r&&state.grants[id]){
        lastResult={id,message:r.message};
        await seal();
        if(CD.boneOf(state,ritual,today()).cracks.some(c=>c.id===id))crackMoment(id);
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
      if(sound)crackSound(crack?.trueTime);
      if(!reduced)navigator.vibrate?.(40);
      anim.flash=1;
    },reduced?0:600);
    say('Bốc! Xương nứt · '+(crack?.minutes??0)+' phút'+(crack?.trueTime?' · Chân Thời, nhánh ngọc hiện.':'.'));
  }

  document.addEventListener('click',async event=>{
    const el=event.target.closest('button');
    if(!el)return;
    const d=el.dataset;
    if(d.source){
      if(d.source===source)return;
      if(d.source==='that'){
        ui.dialog.innerHTML=`<h3>Dùng Sổ thật?</h3>
          <p>Cốt Đài sẽ <b>đọc</b> mục tiêu, ngày nghỉ và phiên Bế quan trong bản lưu chính.</p>
          <p>Chỉ khi bạn nhóm lửa, kết thúc hoặc Khai Cốt, trang mới <b>ghi phiên Bế quan</b> bằng đúng luồng của game chính. Không thêm trường mới vào bản lưu. Nên thử dữ liệu mẫu trước.</p>
          <form method="dialog" class="lc-actions"><button class="lc-go" value="ok">Dùng Sổ thật</button><button class="lc-ghost" value="no">Ở lại dữ liệu mẫu</button></form>`;
        ui.dialog.showModal();
        ui.dialog.addEventListener('close',()=>{if(ui.dialog.returnValue==='ok'){params.set('nguon','that');location.search=params.toString();}},{once:true});
        return;
      }
      params.delete('nguon');location.search=params.toString();return;
    }
    if(d.tab){tab=d.tab;if(tab==='luyen'||tab==='gieo'){faceTarget=0;viewDay=today();}if(tab==='khai')faceTarget=1;render();return;}
    if(d.face!==undefined){faceTarget=Number(d.face);render();return;}
    if(d.view){
      viewDay=d.view;faceTarget=CD.boneOf(state,ritual,viewDay).cracks.length?1:0;
      const i=Number(d.chime);scene.kickChime(i);if(sound)bell(PENTA[i%7],0.07);
      if(tab==='gieo'||tab==='luyen')tab='khai';
      render();return;
    }
    if(d.pick!==undefined){
      const list=draft.tasks??[];
      draft.tasks=list.includes(d.pick)?list.filter(x=>x!==d.pick):[...list,d.pick].slice(0,CD.MAX_SEEDS);
      render();return;
    }
    if(d.hour){
      if(d.hour==='clear')draft.hour=null;
      else{
        const now=new Date(),start=draft.hour??Math.ceil((now.getHours()+now.getMinutes()/60)*4)/4;
        draft.hour=draft.hour===null?start%24:((draft.hour+Number(d.hour)*0.25)%24+24)%24;
      }
      render();return;
    }
    if(d.obstacle){draft.obstacle=draft.obstacle===d.obstacle?null:d.obstacle;if(!draft.obstacle)draft.answer=null;render();return;}
    if(d.answer){draft.answer=draft.answer===d.answer?null:d.answer;render();return;}
    if(d.hole!==undefined){draft.hole=d.hole;render();return;}
    if(d.minutes){draft.minutes=Number(d.minutes);render();return;}
    if(d.verdict){
      try{
        const wasMet=ritual.days[d.vday]?.verdict==='met';
        await updateRitual(r=>CD.judge(r,d.vday,d.verdict,new Date()));
        await seal();
        if(d.verdict==='met'&&!wasMet){viewDay=d.vday;faceTarget=1;anim.glyph.chuong=0;setTimeout(()=>scene.burst('jade',0,true),200);if(sound)crackSound(true);}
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
    dragging=true;ui.canvas.setPointerCapture(e.pointerId);
    draft.hour=h;if(sound)bell(PENTA[Math.floor(h/24*7)%7],0.03);render();
  });
  ui.canvas.addEventListener('pointermove',e=>{
    const h=dialHour(e);
    hoverHour=canPlace()?h:null;
    ui.canvas.style.cursor=hoverHour!==null?'grab':'';
    if(dragging&&h!==null&&h!==draft.hour){draft.hour=h;render();}
  });
  const stopDrag=()=>{if(dragging){dragging=false;say('Triệu tinh đặt ở '+CD.hourLabel(draft.hour)+' · giờ '+SKY.shichenOf(draft.hour).name+'. Bấm Gieo Cốt để ghi.');}};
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
        if(state.timer?.status==='review'){if(sound)bell(659,0.08);tab='luyen';}
        render();
      }
    }finally{ticking=false;}
  }
  setInterval(()=>void pulse(),1000);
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
    if(event.key===null||key===SAVE_KEY||key===CD.RITUAL_KEY){load();render();}
  });
  addEventListener('resize',()=>requestAnimationFrame(placeOverlay));

  // --- Vòng vẽ ---
  const scene=createScene(ui.canvas,{reduced});
  document.body.classList.toggle('no-gl',!scene.gl);
  let last=performance.now(),lastPanel='',immerse=0,wasInhale=null;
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
    if(state?.profile)scene.thumbsFor(chimeBones,growth?.tier.index??0);
    const panel=panelBox();
    // Nhập định: nhịp thở 4 giây hít, 6 giây thở; Linh Cốt trở lên tự ngân ở đầu mỗi hơi thở ra.
    immerse+=((immersive?1:0)-immerse)*Math.min(1,reduced?1:dt*1.5);
    const cyc=(now/1000)%10,inhale=cyc<4;
    const breath=reduced?0.5:inhale?0.5-0.5*Math.cos(Math.PI*cyc/4):0.5+0.5*Math.cos(Math.PI*(cyc-4)/6);
    if(V&&immersive&&inhale!==wasInhale){
      wasInhale=inhale;
      ui.breath.querySelector('b').textContent=inhale?'Hít vào':'Thở ra';
      ui.breath.querySelector('span').textContent=inhale?'vòng sáng nở':'vòng sáng thu';
      if(!inhale&&sound&&(growth?.tier.index??0)>=4)bell(PENTA[0]*0.5,0.03);
    }
    scene.frame(now/1000,dt,{cotVan:chimeCotVan,immerse,breath,hour:sceneHour(),bone,face,tier:growth?.tier.index??0,heat,heating,
      drill:anim.drill,reveal:anim.reveal,glyph:anim.glyph,flash:anim.flash,
      arcs,omen:omenHour(),hoverHour,dragging,
      viewIndex:chimeBones.findIndex(b=>b.day===viewDay),hoverChime,
      canCot:growth?.canCot??0,honVan:growth?.honVan??0,tierNames:CD.TIERS.map(t=>t.name),focusSky,cotDu:growth?.cotDu??0,panel,
      hienThe:extension?.paint});
    if(extension?.tick?.())renderHud();
    const key=JSON.stringify(panel)+innerWidth+'x'+innerHeight;
    if(key!==lastPanel){lastPanel=key;placeOverlay();}
    requestAnimationFrame(loop);
  }
  if(state?.timer?.phase==='focus')tab='luyen';
  render();
  faceTarget=face=tab==='khai'||tab==='hoan'?1:0;
  requestAnimationFrame(loop);
  if(ritualBroken)say('Dữ liệu nghi thức cũ không đọc được. Bản gốc sẽ được giữ ở khóa .hong khi bạn gieo lần tới.');
  window.__cotDai={get state(){return state;},get ritual(){return ritual;},source,version:V?'md3a.2':'md3a.1',get scene(){return scene;}};
}
