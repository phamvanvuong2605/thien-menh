// MD3a · Cốt Đài (?khac=1). Nguyên mẫu nghi thức Khắc Cốt Bốc.
// Ranh giới đọc/ghi:
//  - Nguồn "Dữ liệu mẫu" (mặc định): một bản lưu mẫu ở khóa có tiền tố riêng; không chạm tiến trình thật.
//  - Nguồn "Sổ thật": đọc bản lưu chính. Chỉ ghi qua các hành động Bế quan sẵn có
//    (focusStart/tick/Pause/Resume/End/Confirm/Cancel) bằng engine.apply + storage.write, như ứng dụng chính.
//    Không thêm trường mới vào bản lưu. Nghi thức nằm ở khóa riêng thien-menh.cot-dai.
import {apply} from '../../game/engine.js';
import {read,write,SAVE_KEY} from '../../game/storage.js';
import {canLinkFocus,checkedMilliseconds,CHECKPOINT_MS,focusPlan,focusRunning,MAX_GAP_MS,timerDisplay} from '../../game/focus.js';
import * as CD from '../../game/cot-dai.js';
import {buildSample,clearSample,prefixedStorage,SAMPLE_PREFIX} from '../../game/cot-dai-sample.js';
import {dayDate,today} from '../../game/tasks.js';
import {createAltar,paintThumb} from './altar.js';

const params=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const clockText=sec=>String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
const timeOf=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');};
const dayName=day=>{const d=dayDate(day);const t=today();if(day===t)return 'Hôm nay';return ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);};
const ICON={
  gieo:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="20" r="17" stroke="#e3c387"/><path d="M20 30V18M20 22c-5 0-8-3-8-7 4 0 8 2 8 7zM20 19c0-5 3-8 8-8 0 5-3 8-8 8z" stroke="#e3c387"/></svg>',
  luyen:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6"><circle cx="20" cy="20" r="17" stroke="#e3c387"/><path d="M20 9c4 6 8 9 8 14a8 8 0 0 1-16 0c0-3 2-5 3-7 1 3 2 4 3 4 0-4-1-7 2-11z" stroke="#ffb44a"/></svg>',
  khai:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6"><circle cx="20" cy="20" r="17" stroke="#e3c387"/><path d="M20 8v10l-5 6M20 18l6 4M15 24l-2 7M26 22l1 7" stroke="#7cf0c4"/></svg>',
  hoan:'<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6"><circle cx="20" cy="20" r="17" stroke="#e3c387"/><path d="M20 8l6 9-6 15-6-15z M14 17h12" stroke="#7cf0c4"/></svg>',
};
const STEPS=[
  ['gieo','Gieo Cốt','Đặt mục tiêu, khoét lỗ lên xương.'],
  ['luyen','Luyện Cốt','Bế quan, nung lỗ bằng thời gian tập trung.'],
  ['khai','Khai Cốt','Xương nứt, đọc triệu đã đoán.'],
  ['hoan','Hoán Cốt','Căn cốt và hồn văn kết thành sức mạnh.'],
];

function mount(){
  document.title='Cốt Đài · Khắc Cốt Bốc — Thiên Mệnh';
  for(const link of document.querySelectorAll('link[rel=stylesheet]'))link.remove();
  const css=document.createElement('link');css.rel='stylesheet';css.href='/ui/cot-dai/cot-dai.css';document.head.append(css);
  document.body.innerHTML=`<div class="cd-app">
  <header class="cd-top">
    <div class="cd-brand">Cốt Đài<small>Khắc Cốt Bốc · nguyên mẫu MD3a tại Khu tu luyện Thôn Khởi Nguyên</small></div>
    <nav aria-label="Nguồn dữ liệu và lối đi">
      <button class="cd-chip" data-source="mau">Dữ liệu mẫu</button>
      <button class="cd-chip real" data-source="that">Sổ thật</button>
      <button class="cd-chip" data-act="sound" aria-pressed="true">Âm thanh</button>
      <a class="cd-chip" href="/">Về làng</a>
      <a class="cd-chip" href="/?md=1">U Cốt Lâm</a>
    </nav>
  </header>
  <main class="cd-main">
    <section class="cd-stage" aria-label="Cốt Đài">
      <canvas role="img" aria-label="Đài đá với mảnh xương bả vai"></canvas>
      <div class="cd-title"><b>Cốt Đài</b><span data-day></span></div>
      <div class="cd-face" role="group" aria-label="Mặt xương">
        <button data-face="0">Mặt sau · ý định</button><button data-face="1">Mặt trước · đã thành</button>
      </div>
      <div class="cd-burst" aria-hidden="true">Bốc!</div>
      <p class="cd-status" role="status" aria-live="polite"></p>
    </section>
    <aside class="cd-panel">
      <div class="cd-tabs" role="tablist">${STEPS.map(([id,name])=>`<button role="tab" data-tab="${id}" id="tab-${id}" aria-controls="sheet">${name}</button>`).join('')}</div>
      <div class="cd-sheet" id="sheet" role="tabpanel"></div>
      <div class="cd-result" data-result></div>
    </aside>
  </main>
  <footer class="cd-foot">
    <nav class="cd-loop" aria-label="Vòng Khắc Cốt">${STEPS.map(([id,name,line],i)=>`<button data-tab="${id}">${ICON[id]}<b>${name}</b><span>${line}</span></button>`).join('')}</nav>
    <section class="cd-record"><h2>Giáp Cốt Lục · bảy ngày</h2><div class="cd-bones"></div></section>
  </footer>
  <p class="cd-note" data-note></p>
  <dialog class="cd-dialog"></dialog>
</div>`;
  return {
    canvas:document.querySelector('canvas'),sheet:document.querySelector('#sheet'),result:document.querySelector('[data-result]'),
    status:document.querySelector('.cd-status'),burst:document.querySelector('.cd-burst'),bones:document.querySelector('.cd-bones'),
    day:document.querySelector('[data-day]'),note:document.querySelector('[data-note]'),dialog:document.querySelector('dialog'),
  };
}

// Âm "bốc": tiếng nứt khô + nhịp trầm, tổng hợp tại chỗ.
let audio=null;
function crackSound(jade){
  try{
    audio??=new AudioContext();
    const t=audio.currentTime,len=0.35,buf=audio.createBuffer(1,audio.sampleRate*len,audio.sampleRate),data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++){const k=i/data.length;data[i]=(Math.random()*2-1)*Math.pow(1-k,4)*(Math.random()<0.08?1:0.4);}
    const src=audio.createBufferSource();src.buffer=buf;
    const band=audio.createBiquadFilter();band.type='bandpass';band.frequency.value=2200;band.Q.value=0.8;
    const gain=audio.createGain();gain.gain.value=0.5;
    src.connect(band).connect(gain).connect(audio.destination);src.start(t);
    const thump=audio.createOscillator(),tg=audio.createGain();
    thump.frequency.setValueAtTime(140,t);thump.frequency.exponentialRampToValueAtTime(48,t+0.25);
    tg.gain.setValueAtTime(0.35,t);tg.gain.exponentialRampToValueAtTime(0.001,t+0.3);
    thump.connect(tg).connect(audio.destination);thump.start(t);thump.stop(t+0.32);
    if(jade){
      const bell=audio.createOscillator(),bg=audio.createGain();bell.type='sine';bell.frequency.value=1318;
      bg.gain.setValueAtTime(0.0001,t+0.18);bg.gain.exponentialRampToValueAtTime(0.12,t+0.22);bg.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
      bell.connect(bg).connect(audio.destination);bell.start(t+0.18);bell.stop(t+1.7);
    }
  }catch{}
}

export async function startCotDai(){
  const ui=mount();
  const source=params.get('nguon')==='that'?'that':'mau';
  const base=localStorage;
  const store=source==='that'?base:prefixedStorage(base);
  const lockName=source==='that'?SAVE_KEY:SAMPLE_PREFIX+SAVE_KEY;
  const atomically=fn=>navigator.locks?navigator.locks.request(lockName,fn):fn();
  const client=crypto.randomUUID();
  let sound=true,tab=params.get('buoc')??'gieo',face=0,faceTarget=0,viewDay=today();
  let state,ritual,ritualBroken=false,lastResult=null,tierCache=0;
  const anim={drill:{},reveal:{},glyph:{},flash:0};
  const draft={tasks:null,hour:null,obstacle:null,answer:null,minutes:null,hole:null};

  // Nạp dữ liệu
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
  function saveRitual(next){
    if(ritualBroken){
      const raw=store.getItem(CD.RITUAL_KEY);
      if(raw!==null&&store.getItem(CD.RITUAL_KEY+'.hong')===null)store.setItem(CD.RITUAL_KEY+'.hong',raw);
      ritualBroken=false;
    }
    store.setItem(CD.RITUAL_KEY,JSON.stringify(next));
    ritual=next;
  }
  load();

  for(const b of document.querySelectorAll('[data-source]'))b.setAttribute('aria-pressed',String(b.dataset.source===source));
  ui.note.innerHTML=source==='mau'?
    'Đang dùng <b>dữ liệu mẫu</b> riêng của Cốt Đài (bảy ngày dựng sẵn). Tiến trình thật không bị đọc hay ghi. '+
    '<button class="cd-chip" data-act="reset-sample">Dựng lại dữ liệu mẫu</button>':
    'Đang dùng <b>Sổ thật</b>. Cốt Đài đọc mục tiêu, ngày nghỉ và phiên Bế quan; chỉ ghi phiên Bế quan qua đúng luồng của game chính. '+
    'Mệnh từ và triệu lưu ở khóa riêng <code>thien-menh.cot-dai</code>; xóa khóa này thì game chính không đổi.';

  const say=text=>{ui.status.textContent=text;};
  const playable=()=>Boolean(state?.profile);

  async function dispatch(action){
    try{
      const result=await atomically(()=>{
        const live=read(store);
        const r=apply(live,{...action,client});
        if(r.state!==live)write(store,r.state);
        return r;
      });
      state=result.state;
      return result;
    }catch(error){say(error.message);return null;}
  }

  // --- Suy dữ liệu cho cảnh ---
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

  // --- Bảng ---
  function render(){
    for(const b of document.querySelectorAll('[data-tab]')){
      const on=b.dataset.tab===tab;
      if(b.getAttribute('role')==='tab')b.setAttribute('aria-selected',String(on));
      else on?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');
    }
    ui.sheet.setAttribute('aria-labelledby','tab-'+tab);
    tierCache=state?CD.growthOf(state,ritual).tier.index:0;
    const todayBone=state?CD.boneOf(state,ritual,today()):null;
    const loop=document.querySelectorAll('.cd-loop button');
    loop[0].classList.toggle('done',Boolean(ritual.days[today()]));
    loop[1].classList.toggle('done',Boolean(todayBone?.cracks.length));
    loop[2].classList.toggle('done',Boolean(todayBone?.cracks.length));
    loop[3].classList.toggle('done',Boolean(todayBone?.carved));
    ui.day.textContent=dayName(viewDay)+(viewDay===today()?' · '+new Date().toLocaleDateString('vi-VN'):'');
    for(const b of document.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',String(Number(b.dataset.face)===faceTarget));
    if(!playable()){
      ui.sheet.innerHTML='<h3>Chưa có nhân vật</h3><p>Bản lưu chính chưa có lữ khách. Hãy tạo nhân vật trong làng rồi quay lại, hoặc dùng Dữ liệu mẫu.</p>';
      ui.result.innerHTML='';renderBones();return;
    }
    ui.sheet.innerHTML={gieo:sheetGieo,luyen:sheetLuyen,khai:sheetKhai,hoan:sheetHoan}[tab]();
    ui.result.innerHTML=resultCard();
    renderBones();
  }

  function sheetGieo(){
    const seed=ritual.days[today()];
    const options=CD.sowable(state,new Date());
    draft.tasks??=seed?seed.seeds.map(s=>s.task):[];
    if(draft.hour===null&&seed?.hour!=null)draft.hour=seed.hour;
    draft.obstacle??=seed?.obstacle??null;draft.answer??=seed?.answer??null;
    const picks=options.length?options.map(o=>{
      const on=draft.tasks.includes(o.task),full=!on&&draft.tasks.length>=CD.MAX_SEEDS;
      return `<button class="cd-pick" data-pick="${esc(o.task)}" aria-pressed="${on}" ${full?'disabled':''}>${esc(o.title)}${o.done?'<small>Đã xong hôm nay · lỗ sẽ hiện là đã Ứng</small>':o.minutes?'<small>Tính phút · Bế quan sẽ cộng tiến độ</small>':''}</button>`;
    }).join(''):'<p class="cd-mute">Sổ hôm nay chưa có việc trong lịch. Vẫn có thể gieo triệu và Bế quan tự do.</p>';
    const hour=draft.hour;
    const started=Object.values(ritual.starts).some(s=>s.day===today());
    return `<h3>Mệnh Từ — Mục tiêu hôm nay <small>chọn tối đa ${CD.MAX_SEEDS}</small></h3>
      <div class="cd-picks">${picks}</div>
      <div class="cd-block"><h3>Tứ Triệu — Tự dự đoán <small>tùy chọn</small></h3>
        <p><b>Thời Triệu</b> · Khi nào bắt đầu phiên đầu tiên?</p>
        <div class="cd-row"><button class="cd-step" data-hour="-1" aria-label="Sớm hơn 15 phút">−</button>
          <span class="cd-hour" aria-live="polite">${hour===null?'Không đoán':CD.hourLabel(hour)}</span>
          <button class="cd-step" data-hour="1" aria-label="Muộn hơn 15 phút">+</button>
          ${hour===null?'':'<button class="cd-ghost" data-hour="clear">Bỏ đoán</button>'}</div>
        <p class="cd-mute">${hour===null?'Đoán giờ để vết nứt có nhánh ngọc khi bắt đầu đúng lúc.':'Chân Thời nếu bắt đầu trong '+CD.windowLabel(hour)+'.'}</p>
        <p><b>Chướng Triệu</b> · Trở ngại có thể đến, và cách đáp</p>
        <div class="cd-picks">${Object.entries(CD.OBSTACLES).map(([id,o])=>`<button class="cd-pick" data-obstacle="${id}" aria-pressed="${draft.obstacle===id}">${o.name}<small>${o.hint}</small></button>`).join('')}</div>
        ${draft.obstacle?`<div class="cd-picks" style="margin-top:6px">${Object.entries(CD.ANSWERS).map(([id,a])=>`<button class="cd-pick" data-answer="${id}" aria-pressed="${draft.answer===id}">${a.name}</button>`).join('')}</div>`:''}
        <p class="cd-mute">Lực Triệu và Tâm Triệu được bảo lưu cho vòng sau, để dự đoán không biến thành chỉ tiêu ngầm.</p>
      </div>
      <div class="cd-actions"><button class="cd-go" data-act="sow">Gieo Cốt</button>
        <span class="cd-mute">${seed?'Đã gieo lúc '+timeOf(seed.at)+'. Gieo lại sẽ thay mệnh từ'+(started?'; vết nứt đã nung giữ triệu lúc nung.':'.'):'Không gieo vẫn có thể Bế quan và để lại vết nứt.'}</span></div>`;
  }

  function sheetLuyen(){
    const t=state.timer;
    if(t?.phase==='rest')return `<h3>Đang nghỉ giữa phiên</h3><p>Kỳ nghỉ do game chính quản lý. Mở <a href="/">Bế quan trong làng</a> để xem.</p>`;
    if(t){
      const sec=timerDisplay(t,Date.now()),heat=Math.min(1,checkedMilliseconds(t,Date.now())/(t.duration*60000));
      const start=ritual.starts[t.id];
      const title=t.linked?.title??(start?.hole?CD.boneOf(state,ritual,today()).holes.find(h=>h.task===start.hole)?.title:'')??'';
      const mine=t.owner===client;
      const extraMax=Math.floor((t.uncertain??0)/60000);
      if(t.status==='review')return `<h3>Lỗ đã nung đủ · chờ Khai Cốt</h3>
        <p>${title?esc(title)+' · ':''}${Math.floor(t.elapsed/60000)} phút đã ghi nhận.</p>
        ${extraMax?`<p><label>Số phút bổ sung (0–${extraMax}) <input type="number" data-extra min="0" max="${extraMax}" value="0" style="width:80px"></label></p><p class="cd-mute">Thời gian khi trang bị ẩn lâu chưa chắc chắn. Chỉ xác nhận phần bạn thật sự tập trung.</p>`:''}
        <div class="cd-actions"><button class="cd-go jade" data-act="confirm">Khai Cốt</button><button class="cd-ghost" data-act="cancel">Bỏ phiên</button></div>`;
      return `<h3>Luyện Cốt — đang nung <small>${t.mode==='continuous'?'liên tục':'Pomodoro'} · ${t.duration} phút</small></h3>
        <p>${title?esc(title):'Phiên tự do'}${start?' · bắt đầu '+timeOf(start.at):''}</p>
        <div class="cd-clock" data-clock>${clockText(sec)}</div>
        <div class="cd-meter"><i data-heat style="width:${Math.round(heat*100)}%"></i></div>
        <p class="cd-mute">Than hồng nóng dần theo phút tập trung. Có thể rời trang; thời gian được ghi như Bế quan trong làng.</p>
        <div class="cd-actions">${focusRunning(t)?
          (mine?'<button class="cd-ghost" data-act="pause">Tạm dừng</button>':'<span class="cd-mute">Phiên đang chạy ở tab khác.</span>')+'<button class="cd-go" data-act="end">Kết thúc phiên</button>':
          '<button class="cd-go" data-act="resume">Tiếp tục nung</button><button class="cd-ghost" data-act="end">Kết thúc</button>'}</div>`;
    }
    const bone=CD.boneOf(state,ritual,today());
    const plan=focusPlan(state);
    draft.minutes??=25;
    const holes=bone.holes.filter(h=>h.seeded);
    if(draft.hole===null&&holes.length)draft.hole=holes.find(h=>!h.fulfilled)?.task??holes[0].task;
    const seed=ritual.days[today()];
    return `<h3>Luyện Cốt — chọn lỗ để nung</h3>
      <div class="cd-picks">${holes.map(h=>`<button class="cd-pick" data-hole="${esc(h.task)}" aria-pressed="${draft.hole===h.task}">${esc(h.title)}<small>${h.cracks.length?h.cracks.length+' vết nứt':h.fulfilled?'Đã Ứng':'Chưa nung'}</small></button>`).join('')}
        <button class="cd-pick" data-hole="" aria-pressed="${draft.hole===''}">Phiên tự do<small>Khoét một lỗ mới</small></button></div>
      ${holes.length?'':'<p class="cd-mute">Chưa gieo mệnh từ hôm nay. Phiên tự do vẫn để lại vết nứt.</p>'}
      <div class="cd-block"><p><b>Thời lượng</b> · ${plan.mode==='continuous'?'liên tục':'Pomodoro, nghỉ '+plan.rest+' phút'}</p>
        <div class="cd-picks">${[15,25,45,60,90].map(m=>`<button class="cd-pick" data-minutes="${m}" aria-pressed="${draft.minutes===m}">${m} phút</button>`).join('')}</div>
        ${seed?.hour!=null?`<p class="cd-mute">Thời Triệu: ${CD.windowLabel(seed.hour)} · bây giờ ${timeOf(Date.now())}</p>`:''}</div>
      <div class="cd-actions"><button class="cd-go" data-act="start">Nung lỗ · Bế quan</button></div>`;
  }

  function verdictBlock(day){
    const row=ritual.days[day];
    if(!row?.obstacle)return '';
    return `<div class="cd-block"><h3>Chướng Triệu ${day===today()?'hôm nay':'hôm qua'} <small>${CD.OBSTACLES[row.obstacle].name}${row.answer?' → '+CD.ANSWERS[row.answer].name:''}</small></h3>
      <p>Trở ngại có đến không?</p>
      <div class="cd-picks">${Object.entries(CD.VERDICTS).map(([id,v])=>`<button class="cd-pick" data-verdict="${id}" data-vday="${day}" aria-pressed="${row.verdict===id}">${v.name}</button>`).join('')}</div>
      ${row.verdict?`<p class="cd-mute">${CD.VERDICTS[row.verdict].line}</p>`:'<p class="cd-mute">Không lời đáp nào làm bạn thiệt. Chỉ “đã đáp” khắc thêm Chân Văn.</p>'}</div>`;
  }
  function sheetKhai(){
    const bone=CD.boneOf(state,ritual,viewDay);
    const seed=bone.seed;
    const rows=bone.cracks.map(c=>{
      const start=ritual.starts[c.timer];
      const reading=!start?'<span class="cd-tag">nung ngoài Cốt Đài</span>':start.hour==null?'<span class="cd-tag">không đoán giờ</span>':
        c.trueTime?'<span class="cd-tag jade">Chân Thời</span>':'<span class="cd-tag">lệch khung '+CD.windowLabel(start.hour)+'</span>';
      return `<li><span>${c.trueTime?'🜂':'⟋'}</span><div><b>${esc(bone.holes.find(h=>h.cracks.includes(c))?.title??'Phiên')}</b> · ${c.minutes} phút${c.startedAt?' · '+timeOf(c.startedAt):''}<br>${reading}</div></li>`;
    }).join('');
    const yesterday=CD.recentBones(state,ritual,new Date(),2)[0].day;
    return `<h3>Khai Cốt — ${dayName(viewDay)} <small>${bone.cracks.length} vết nứt · ${bone.minutes} phút</small></h3>
      ${bone.rest?'<p>Ngày nghỉ. Vân Nghỉ chạy ngang xương: nghỉ ngơi cũng là một phần của tu luyện.</p>':''}
      ${bone.scorches.length?`<p class="cd-mute">${bone.scorches.length} vết xém từ phiên dưới ${CD.CRACK_MIN} phút: đã ghi Bế quan, chưa đủ để xương nứt.</p>`:''}
      ${rows?`<ul class="cd-list">${rows}</ul>`:'<p class="cd-mute">Xương còn lặng. Nung một lỗ ở Luyện Cốt để xương nứt.</p>'}
      ${seed?.hour!=null?`<p class="cd-mute">Thời Triệu đã gieo: ${CD.windowLabel(seed.hour)}.</p>`:''}
      ${viewDay===today()||viewDay===yesterday?verdictBlock(viewDay):''}
      ${viewDay===today()&&ritual.days[yesterday]?.obstacle&&!ritual.days[yesterday].verdict?verdictBlock(yesterday):''}`;
  }

  function sheetHoan(){
    const g=CD.growthOf(state,ritual,new Date());
    const next=g.tier.next;
    const pct=next?Math.round((g.canCot-g.tier.days)/(next.days-g.tier.days)*100):100;
    return `<h3>Căn Cốt — ${g.tier.name} <small>${g.canCot} ngày đã khắc</small></h3>
      <p>${g.tier.line}</p>
      <div class="cd-tiers">${CD.TIERS.map((t,i)=>`<span class="${i<=g.tier.index?'on':''} ${i===g.tier.index?'now':''}">${t.name}<br>${t.days}</span>`).join('')}</div>
      <div class="cd-meter jade"><i style="width:${pct}%"></i></div>
      <p class="cd-mute">${next?'Còn '+(next.days-g.canCot)+' ngày khắc đến '+next.name+'. ':''}Tính theo ngày, không theo phút, không suy giảm khi bạn nghỉ.</p>
      <div class="cd-block"><h3>Cốt Dư kết tinh <small>hôm nay ${g.cotDu}/${CD.COT_DU_MAX}</small></h3>
        <div class="cd-power"><img src="/assets/ma-dao/cot-thu/lao.webp" alt="Cốt Lao, chiêu Cốt Thứ tụ sẵn nhờ Cốt Dư" class="${g.cotDu?'':'dim'}"><div>
          <div class="cd-crystals">${Array.from({length:CD.COT_DU_MAX},(_,i)=>`<i class="${i<g.cotDu?'on':''}"></i>`).join('')}</div>
          <p>Mỗi vết nứt hôm nay kết một Cốt Dư. ${g.cotDu?'Vào U Cốt Lâm, lần Cốt Thứ đầu tiên sẽ tụ sẵn thành <b>Cốt Lao</b>.':'Chưa có Cốt Dư hôm nay; trận vẫn chơi bình thường.'}</p>
          <p class="cd-mute">Xem trước tác dụng. Việc nối Cốt Dư vào trận thuộc bước K2, chưa đổi U Cốt Lâm ở MD3a.</p></div></div></div>
      <div class="cd-block"><h3>Hồn Văn <small>${g.honVan} Chân Văn</small></h3>
        <p class="cd-mute">Mỗi ngày tối đa hai: một Chân Thời khi bắt đầu đúng giờ đã đoán, một Chân Chướng khi trở ngại đến và đã được đáp.</p>
        ${g.lines.length?`<p>${g.lines.slice(-8).map(l=>`<span class="cd-tag ${l.kind==='thoi'?'jade':'gold'}">${dayName(l.day)} · ${l.kind==='thoi'?'Thời':'Chướng'}</span>`).join(' ')}</p>`:''}</div>`;
  }

  function resultCard(){
    const bone=CD.boneOf(state,ritual,viewDay);
    const last=bone.cracks.at(-1);
    if(!last)return `<h3>Kết quả phiên trước</h3><p class="cd-mute">${dayName(viewDay)} chưa có phiên nào được ghi nhận.</p>`;
    const g=state.grants[last.id];
    return `<h3>Kết quả phiên trước</h3>
      <p><b>${last.minutes} phút</b>${last.startedAt?' · bắt đầu '+timeOf(last.startedAt):''}${last.trueTime?' · <span class="cd-tag jade">Chân Thời</span>':''}</p>
      <p class="cd-mute">${lastResult?.id===last.id?esc(lastResult.message):'Thành quả Bế quan đã ghi một lần: +'+((g.xp??0)+(g.linkedXp??0))+' EXP · +'+((g.spirit??0)+(g.linkedSpirit??0))+' linh lực.'}</p>`;
  }

  function renderBones(){
    if(!state){ui.bones.innerHTML='';return;}
    const bones=CD.recentBones(state,ritual,new Date());
    const tier=tierCache;
    ui.bones.innerHTML=bones.map(b=>`<button data-view="${b.day}" aria-pressed="${b.day===viewDay}" aria-label="${dayName(b.day)}: ${b.rest?'ngày nghỉ':b.cracks.length+' vết nứt'}"><canvas></canvas>${dayName(b.day)}</button>`).join('');
    ui.bones.querySelectorAll('canvas').forEach((c,i)=>{
      const b=bones[i];
      paintThumb(c,b.cracks.length||b.rest||!b.holes.length?b:{...b,holes:b.holes},tier);
    });
  }

  // --- Hành động ---
  async function act(name,el){
    if(name==='sound'){sound=!sound;el.setAttribute('aria-pressed',String(sound));return;}
    if(name==='reset-sample'){
      clearSample(base);
      location.reload();return;
    }
    if(!playable())return;
    if(name==='sow'){
      try{
        const next=CD.sow(ritual,state,{tasks:draft.tasks??[],hour:draft.hour,obstacle:draft.obstacle,answer:draft.answer},new Date());
        const before=ritual.days[today()]?.seeds.map(s=>s.task)??[];
        saveRitual(next);
        faceTarget=0;viewDay=today();
        const bone=CD.boneOf(state,ritual,today());
        bone.holes.forEach((h,i)=>{if(h.seeded&&!before.includes(h.task)){anim.drill[i]=0;setTimeout(()=>altar.burst('drill',i,false),i*160);}});
        say('Đã gieo Cốt. '+(next.days[today()].seeds.length?next.days[today()].seeds.length+' lỗ khoét trên mặt sau.':'Triệu đã ghi.'));
        tab='luyen';
      }catch(error){say(error.message);}
    }
    if(name==='start'){
      const minutes=draft.minutes??25;
      const hole=draft.hole||null;
      const task=hole&&state.tasks.find(t=>t.id===hole);
      const linkable=task&&canLinkFocus(state,task,new Date());
      const at=new Date();
      const r=await dispatch({type:'focusStart',minutes,...(linkable?{task:hole}:{})});
      if(r?.state.timer){
        saveRitual(CD.noteStart(ritual,r.state.timer.id,hole,at));
        faceTarget=0;viewDay=today();
        say(linkable?'Lỗ bắt đầu nung. Tiến độ phút sẽ cộng vào “'+task.title+'”.':'Lỗ bắt đầu nung.');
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
    const hole=bone.holes.findIndex(h=>h.cracks.includes(crack));
    faceTarget=1;
    anim.reveal[grantId]=0;anim.revealDelay=reduced?0:0.55;
    if(crack?.trueTime)anim.glyph.thoi=0;
    setTimeout(()=>{
      altar.burst('crack',Math.max(0,hole),true);
      if(crack?.trueTime)setTimeout(()=>altar.burst('jade',Math.max(0,hole),true),420);
      if(sound)crackSound(crack?.trueTime);
      if(!reduced){ui.burst.classList.remove('on');void ui.burst.offsetWidth;ui.burst.classList.add('on');navigator.vibrate?.(40);}
      anim.flash=1;
    },reduced?0:550);
    say('Bốc! Xương nứt · '+(crack?.minutes??0)+' phút'+(crack?.trueTime?' · Chân Thời, nhánh ngọc hiện.':'.'));
  }

  document.addEventListener('click',async event=>{
    const el=event.target.closest('button');
    if(!el)return;
    const d=el.dataset;
    if(d.source){
      if(d.source===source)return;
      if(d.source==='that'){
        ui.dialog.innerHTML=`<h3 style="margin-top:0">Dùng Sổ thật?</h3>
          <p>Cốt Đài sẽ <b>đọc</b> mục tiêu, ngày nghỉ và phiên Bế quan trong bản lưu chính.</p>
          <p>Chỉ khi bạn bấm nung, kết thúc hoặc Khai Cốt, trang mới <b>ghi phiên Bế quan</b> bằng đúng luồng của game chính. Không có trường mới nào được thêm vào bản lưu.</p>
          <p>Mệnh từ và triệu lưu ở khóa riêng, có thể xóa mà không ảnh hưởng tiến trình.</p>
          <form method="dialog" class="cd-actions"><button class="cd-go" value="ok">Dùng Sổ thật</button><button class="cd-ghost" value="no">Ở lại dữ liệu mẫu</button></form>`;
        ui.dialog.showModal();
        ui.dialog.addEventListener('close',()=>{if(ui.dialog.returnValue==='ok'){params.set('nguon','that');location.search=params.toString();}},{once:true});
        return;
      }
      params.delete('nguon');location.search=params.toString();return;
    }
    if(d.tab){tab=d.tab;if(tab==='luyen'||tab==='gieo')faceTarget=0;if(tab==='khai')faceTarget=1;render();return;}
    if(d.face!==undefined){faceTarget=Number(d.face);render();return;}
    if(d.view){viewDay=d.view;faceTarget=CD.boneOf(state,ritual,viewDay).cracks.length?1:0;render();return;}
    if(d.pick!==undefined){
      const list=draft.tasks??[];
      draft.tasks=list.includes(d.pick)?list.filter(x=>x!==d.pick):[...list,d.pick].slice(0,CD.MAX_SEEDS);
      render();return;
    }
    if(d.hour){
      if(d.hour==='clear')draft.hour=null;
      else{
        const now=new Date(),base=draft.hour??Math.ceil((now.getHours()+now.getMinutes()/60)*4)/4;
        draft.hour=draft.hour===null?base%24:((draft.hour+Number(d.hour)*0.25)%24+24)%24;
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
        saveRitual(CD.judge(ritual,d.vday,d.verdict,new Date()));
        if(d.verdict==='met'&&!wasMet){viewDay=d.vday;faceTarget=1;anim.glyph.chuong=0;setTimeout(()=>altar.burst('jade',0,true),200);if(sound)crackSound(true);}
        say(CD.VERDICTS[d.verdict].line);
      }catch(error){say(error.message);}
      render();return;
    }
    if(d.act){el.disabled=true;try{await act(d.act,el);}finally{el.disabled=false;}}
  });

  // --- Nhịp đồng hồ: giống pulse của game chính, chỉ ghi khi phiên do tab này giữ ---
  let ticking=false;
  async function pulse(){
    const t=state?.timer;
    if(!t||ticking)return;
    const clock=document.querySelector('[data-clock]');
    if(clock){clock.textContent=clockText(timerDisplay(t,Date.now()));const heat=document.querySelector('[data-heat]');if(heat)heat.style.width=Math.round(Math.min(1,checkedMilliseconds(t,Date.now())/(t.duration*60000))*100)+'%';}
    const now=Date.now(),gap=now-(t.at??now);
    const due=!t.status||focusRunning(t)&&(gap<0||gap>MAX_GAP_MS||t.owner===client&&(gap>=CHECKPOINT_MS||now>=t.end));
    if(!due)return;
    ticking=true;
    try{
      const before=t.status;
      const r=await dispatch({type:'tick',id:t.id});
      if(r&&(state.timer?.status!==before||state.timer?.id!==t.id)){
        if(state.timer?.status==='review'&&sound)crackSound(false);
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

  // --- Vòng vẽ ---
  const altar=createAltar(ui.canvas,{reduced});
  let last=performance.now();
  function loop(now){
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    const step=reduced?1:dt*2.2;
    face+=Math.sign(faceTarget-face)*Math.min(Math.abs(faceTarget-face),step);
    for(const k of Object.keys(anim.drill)){anim.drill[k]=Math.min(1,anim.drill[k]+(reduced?1:dt*2.5));if(anim.drill[k]>=1)delete anim.drill[k];}
    if(anim.revealDelay>0)anim.revealDelay-=dt;
    else for(const k of Object.keys(anim.reveal)){anim.reveal[k]=Math.min(1,anim.reveal[k]+(reduced?1:dt*1.4));if(anim.reveal[k]>=1)delete anim.reveal[k];}
    for(const k of Object.keys(anim.glyph)){if(anim.revealDelay>0)continue;anim.glyph[k]=Math.min(1,anim.glyph[k]+(reduced?1:dt*0.8));if(anim.glyph[k]>=1)delete anim.glyph[k];}
    anim.flash=Math.max(0,anim.flash-dt*1.5);
    const scene=sceneBone();
    const tier=tierCache;
    altar.frame(now/1000,dt,{bone:scene.bone,face,tier,heat:scene.heat,heating:scene.heating,reduced,
      drill:anim.drill,reveal:anim.reveal,glyphReveal:anim.glyph,flash:anim.flash});
    requestAnimationFrame(loop);
  }
  if(!['gieo','luyen','khai','hoan'].includes(tab))tab='gieo';
  if(state?.timer?.phase==='focus')tab='luyen';
  faceTarget=face=tab==='khai'||tab==='hoan'?1:0;
  render();
  requestAnimationFrame(loop);
  if(ritualBroken)say('Dữ liệu nghi thức cũ không đọc được. Bản gốc sẽ được giữ ở khóa .hong khi bạn gieo lần tới.');
  window.__cotDai={get state(){return state;},get ritual(){return ritual;},source};
}
