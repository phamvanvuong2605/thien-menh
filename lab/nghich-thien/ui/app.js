// Ứng dụng phòng thử: vòng lặp, lời kể, bảng chọn, ghi nhớ. Luật trận nằm ở game/world.js.
import {createWorld,step,drain,setState,learn,nearSpot,beginActivity,rehearsePlant,stateOf,heroDistance,TINH,DAP} from '../game/world.js';
import {STATES,FACTS,VOWS,STONE} from '../game/states.js';
import {SPOTS,inWater} from '../game/lake.js';
import {createBot} from '../game/bot.js';
import {createStage,loadArt} from './stage.js';
import {createAudio} from './audio.js';
import {createInput} from './input.js';
import {load,save,erase,clean} from './save.js';
import {nearLine,lookLine,lastLine,REGARD,LAPSE,NOTE} from './words.js';

const $=s=>document.querySelector(s),el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids.filter(k=>k!=null));return n;};
const canvas=$('#scene'),caption=$('#caption'),told=$('#told'),hud=$('#hud'),prompt=$('#prompt'),veil=$('#veil'),panel=$('#panel'),sheet=$('#panel .sheet'),meter=$('#meter');
const files={atlas:'art/atlas.webp',sky:'art/nen-dem.webp',pine:'art/pine-dem.webp',rock:'art/rock-dem.webp',stele:'art/stele-dem.webp'};
const embedded=window.__NGHICH_THIEN_ART__,resolve=k=>embedded?embedded[k]:files[k]??k;
let store;try{store=window.localStorage;}catch{store={getItem:()=>null,setItem(){throw Error();},removeItem(){}};}
let data=load(store),art=null,stage=null,w=null,demo=null,playing=false,panelOpen=null,last=0,acc=0,queue=[],scale=1,slow=0,frames=[],meterOn=false,moved=0,hints={},lost=false,wakeRecord=null;
const audio=createAudio(),input=createInput(canvas,$('#touch'));
const coarse=()=>input.touched;

const persist=()=>{if(demo||!w)return;Object.assign(data,{state:data.lapse??w.state,trained:[...w.trained],faced:w.faced,facts:[...w.facts],memory:[...w.memory]});save(store,data);};
function makeWorld(){
  const n=createWorld({state:data.state,trained:data.trained,faced:data.faced,memory:data.memory,seed:(Date.now()%1e9)+7});
  for(const f of data.facts)n.facts.add(f);if(data.last)n.attempts.push(data.last);if(data.outcomes.includes('planted'))n.outcome='planted';drain(n);return n;
}

// ————— Lời —————
let sayTimer=0,tellTimer=0,sayLevel=0;
function say(text,hold=3.6,level=1){if(sayTimer>0&&level<sayLevel)return;caption.textContent=text;caption.classList.add('on');sayTimer=hold;sayLevel=level;}
function tell(text,hold=6){told.textContent=text;told.classList.add('on');tellTimer=hold;}
const hush=()=>{sayTimer=tellTimer=0;caption.classList.remove('on');told.classList.remove('on');};
const later=(sec,fn)=>queue.push({at:w.t+sec,fn,w});
const once=(id,fn)=>{if(hints[id]||demo)return;hints[id]=true;fn();};

function onEvent(e){
  stage.event(w,e);audio.event(w,e);
  switch(e.type){
  case 'fact':if(!['dochan','dungcung','quaydau'].includes(e.id)&&!demo)tell(FACTS[e.id],6);persist();break;
  case 'regard':say(REGARD[e.respect],2.4,2);persist();break;
  case 'flung':once('flung',()=>say('Nó gạt bạn đi như gạt một chiếc lá.',3.6,2));break;
  case 'swordFails':case 'block':if(e.spam)once('spam',()=>say('Đỡ dồn dập, lưỡi kiếm không kịp về thế.',3,2));else if(e.type==='swordFails')once('sword',()=>say('Lưỡi kiếm bật ra. Không giữ nổi.',2.8,2));break;
  case 'kneel':once('kneel',()=>say('Đầu gối khuỵu xuống trước khi kịp nghĩ.',3,2));break;
  case 'engage':if(!data.met&&!demo){data.met=true;persist();}break;
  case 'escaped':break;
  case 'attempt':attemptEnded(e.record);break;
  case 'wake':stage.cam.ready=false;woke();break;
  case 'activity':say(e.id==='tinh'?'Đứng yên. Đợi nước phẳng, rồi nhìn bóng.':'Bóng ống trúc quật xuống trước. Đỡ khi hình thật tới.',5,2);counts();break;
  case 'activityEnd':counts();if(!e.done)say('Bạn bước ra.',1.8);else if(!e.first)say('Nước lại phẳng.',2.4);break;
  case 'notYet':say(e.need==='dam'?'Chân đã nhẹ hơn. Ngoài đầm, nó vẫn đứng đó.':'Ống trúc quật nhanh quá, chưa nhìn kịp. Dưới tán thông bên trái có một chỗ đứng tập.',4.8,2);break;
  case 'cone':if(e.hit)once('cone',()=>say('Nó rơi trúng vai. Bóng đã rơi trước một nhịp.',3.4));counts();break;
  case 'tube':counts();break;
  case 'trained':if(!demo){data.lapse=e.to;persist();later(1.1,()=>lapse(e.to));}break;
  case 'slip':hush();later(1.1,()=>say('Dưới chân nó, nước đen trào lên.',2.2,3));break;
  case 'planted':later(3,()=>say('Nó đặt chân thứ hai xuống.',3.6,3));break;
  case 'stood':hush();break;
  case 'accompany':later(1.4,()=>say('Nó để yên.',3.4,3));break;
  case 'vast':later(4.6,()=>say('Trên trời không có gì.',3.8,3));break;
  case 'sceneEnd':if(e.id==='plant')finale();else say('Nó quay lại với những sợi đen.',4,2);break;
  }
}
function attemptEnded(r){
  if(demo)return;
  if(!r.met&&!['planted','cung'].includes(r.end))return;
  r.before=data.last;data.last=clean({last:r}).last;data.first??=data.last;
  if(['planted','cung'].includes(r.end)&&!data.outcomes.includes(r.end))data.outcomes.push(r.end);
  if(r.end==='felled'){data.falls++;wakeRecord=r;}
  if(r.end==='left'){const line=nearLine(r)+' '+lookLine(r);if(data.asked)say(line,4);else later(.9,()=>{if(!panelOpen&&!w.heron.engaged)askVow(line,'Bên bờ đầm');});}
  persist();
}
function woke(){
  const r=wakeRecord;wakeRecord=null;if(!r||demo){say('Bạn tỉnh lại bên bếp lửa.',2.4);return;}
  const line=nearLine(r)+' '+lookLine(r);
  if(!data.asked){askVow(line);return;}
  say(line,4.6,2);if(r.before?.met)tell(lastLine(r.before),7);
}
function counts(){
  const a=w.activity;hud.classList.toggle('train',!!a);const box=hud.querySelector('.count');if(!a){box.replaceChildren();return;}
  const need=a.id==='tinh'?TINH.need:DAP.need;if(box.children.length!==need)box.replaceChildren(...Array.from({length:need},()=>el('i')));
  [...box.children].forEach((n,i)=>n.classList.toggle('full',i<a.count));
}

// ————— Bảng —————
let unlockAt=0,unlockBy=0,locked=null;
function unlockSheet(ms){const sheet=$('.sheet'),mine=panelOpen,free=()=>{if(panelOpen!==mine||$('.sheet')!==sheet)return;const left=Math.min(unlockAt,unlockBy)-performance.now();if(left>0){setTimeout(free,left+5);return;}
  sheet.style.pointerEvents='';locked=null;if(document.activeElement===sheet)(sheet.querySelector('[data-first]')??sheet.querySelector('button,input'))?.focus({preventScroll:true});};
  locked=ms;unlockAt=performance.now()+ms;unlockBy=unlockAt+3000;setTimeout(free,ms);}
addEventListener('keydown',e=>{if(locked&&(e.code==='Space'||e.code==='Enter')){unlockAt=performance.now()+locked;e.preventDefault();}},true); // còn dồn phím thì còn khóa, tối đa ba giây
function open(id,nodes,{dark=false,closable=true}={}){
  panelOpen={id,closable};sheet.replaceChildren(...nodes);panel.classList.toggle('dark',dark);panel.hidden=false;sheet.scrollTop=0;input.enabled=false;
  const h=sheet.querySelector('h2');if(h){h.id='panel-title';panel.setAttribute('aria-labelledby','panel-title');}
  // đợi một nhịp: phím đang dồn trong trận không được tự bấm nút của bảng
  sheet.tabIndex=-1;sheet.style.pointerEvents='none';sheet.focus({preventScroll:true});unlockSheet(id==='menu'||id==='bench'?120:650);audio.knock();
}
function close(){if(!panelOpen)return;panelOpen=null;panel.hidden=true;input.enabled=playing;last=0;document.activeElement?.blur?.();}
const btn=(text,fn,cls='')=>el('button',{type:'button',className:cls,textContent:text,onclick:fn}),row=(...k)=>el('div',{className:'row'},...k),P=(text,cls='')=>el('p',{textContent:text,className:cls}),H=(t,text)=>el(t,{textContent:text});
function vowButtons(done){
  const box=el('div',{className:'choices'});
  for(const [id,text] of Object.entries(VOWS)){const b=btn(text,()=>{data.vow=id;data.asked=true;persist();audio.knock();done(true);});b.setAttribute('aria-pressed',data.vow===id);box.append(b);}
  box.append(btn('Không khắc gì.',()=>{data.asked=true;data.vow=null;persist();done(false);}));return box;
}
function askVow(line,where='Bên bếp lửa'){
  open('vow',[H('h2',where),P(line),P('Phiến đá cạnh bờ còn một khoảng trống. Bạn muốn khắc gì vào đó?'),vowButtons(carved=>{close();later(.6,()=>say(carved?'Nét khắc còn mới. Dưới tán thông bên trái có một chỗ đứng tập.':'Dưới tán thông bên trái có một chỗ đứng tập.',6,2));})],{closable:false});
}
function stone(){
  const seen=Math.min(STONE.length,1+data.falls+(data.trained.length?1:0)+(w.facts.has('khongroi')?1:0)),nodes=[H('h2','Phiến đá')];
  nodes.push(el('div',{className:'carved'},...STONE.slice(0,seen).map(t=>P(t)),seen<STONE.length?P('Phía dưới còn chữ, rêu che chưa đọc được.','old'):null));
  if(data.vow)nodes.push(H('h3','Nét khắc của bạn'),P(VOWS[data.vow]));
  const facts=[...w.facts];if(facts.length)nodes.push(H('h3','Điều đã thấy'),el('ul',{},...facts.map(id=>el('li',{textContent:FACTS[id]}))));
  if(data.last)nodes.push(H('h3','Lần gần nhất'),P(nearLine(data.last)+' '+lookLine(data.last)));
  const leave=btn('Đứng dậy',close,'main');leave.dataset.first='';
  nodes.push(row(leave,btn(data.vow?'Khắc câu khác':'Khắc một câu',()=>open('vow',[H('h2','Phiến đá'),P('Khoảng trống đủ cho một câu.'),vowButtons(close)])),data.vow?btn('Xóa nét khắc',()=>{data.vow=null;persist();stone();}):null));
  open('stone',nodes);
}
let lapsing=false,veiled=null;
function lapse(to){
  if(demo||lapsing)return;lapsing=true;hush();input.enabled=false;const t=LAPSE[to]??LAPSE[2],home=w;
  setTimeout(()=>{if(w!==home||data.lapse!==to){lapsing=false;return;}w.attempt=null;setState(w,to);w.hero.x=SPOTS.fire.x-86;w.hero.z=SPOTS.fire.z-14;w.hero.face={x:0,z:-1};w.hero.vx=w.hero.vz=0;drain(w);stage.cam.ready=false;persist();
    open('lapse',[H('h2',t.head),...t.body.map(x=>P(x)),el('p',{className:'fine',style:'margin-top:1.8em',textContent:NOTE}),row(btn('Đứng dậy',()=>{data.lapse=null;persist();lapsing=false;close();later(1.2,()=>say(data.last?.met?lastLine(data.last):'Nó vẫn đứng đó.',5,2));},'main'))],{dark:true,closable:false});},document.hidden?0:1500);
}
function finale(){
  if(demo){endDemo();return;}
  const f=data.first,nodes=[H('h2','Chân kia đã chạm nước'),P('Bấy lâu nay một chân nó đè lên khe đá kia. Nó đánh với bạn bằng phần còn lại.'),P('Bây giờ nó lại co chân lên. Khe đá vẫn rỉ, nó vẫn mổ từng sợi.')];
  if(f&&f!==data.last)nodes.push(H('h3','Lần đầu bạn bước xuống đầm'),P(nearLine(f)+' '+lookLine(f)));
  if(data.vow)nodes.push(H('h3','Nét khắc của bạn'),P(VOWS[data.vow]));
  if(!data.outcomes.includes('cung'))nodes.push(el('p',{className:'old',style:'margin-top:1.6em',textContent:'Cạnh chân nó có một khoảng nước chưa ai đứng.'}));
  nodes.push(row(btn('Ở lại bên đầm',close,'main')));open('finale',nodes);
}
const check=(label,note,value,fn)=>{const i=el('input',{type:'checkbox',checked:value,onchange:()=>fn(i.checked)});return el('label',{className:'set'},el('span',{},label,note?el('small',{textContent:note}):null),i);};
function menu(){
  const s=data.settings,vol=el('input',{type:'range',min:0,max:100,value:s.sound?Math.round(s.volume*100):0,oninput:()=>{s.volume=vol.value/100;s.sound=s.volume>0;if(s.sound)audio.start();audio.setVolume(s.volume);}});vol.setAttribute('aria-label','Âm lượng');vol.onchange=()=>save(store,data);
  const keep=fn=>v=>{fn(v);save(store,data);apply();},resume=btn('Trở lại đầm',close,'main');resume.dataset.first='';
  const keys=[['W A S D hoặc mũi tên','Đi. Bước chậm ít làm động nước.'],['Shift','Chạy'],['J, chuột trái','Chém'],['K, chuột phải','Đỡ. Đúng nhịp thì mỏ lệch đi.'],['Space, L','Lướt'],['E','Chạm vào vật gần bên'],['Esc','Mở hoặc đóng bảng này']];
  open('menu',[H('h2','Tùy chỉnh'),el('div',{className:'set'},el('span',{},'Âm lượng'),vol),
    check('Giảm chuyển động','Tắt rung máy và dao động nền',s.calm,keep(v=>s.calm=v)),
    check('Vạch báo chỗ mổ','Vẽ vòng sáng ở nơi đòn sẽ xuống, cho ai khó nhìn bóng',s.cue,keep(v=>s.cue=v)),
    check('Đồ họa nhẹ','Cho máy yếu',s.light,keep(v=>s.light=v)),
    H('h3','Điều khiển'),coarse()?P('Vòng tròn bên trái để đi, đẩy hết cỡ để chạy. Ba nút bên phải: chém, lướt, đỡ.'):el('dl',{className:'keys'},...keys.flatMap(([a,b])=>[el('dt',{textContent:a}),el('dd',{textContent:b})])),
    row(resume,btn('Xóa ký ức phòng thử',()=>open('erase',[H('h2','Xóa ký ức phòng thử?'),P('Trạng thái, nét khắc và những điều đã thấy ở Kính Đầm sẽ mất. Bản lưu Thiên Mệnh không liên quan và được giữ nguyên.'),row(btn('Giữ lại',menu,'main'),btn('Xóa',reset))]))),el('p',{className:'fine owner'},'Dành cho người kiểm duyệt: ',btn('bảng kiểm chứng (F2)',bench))]);
}
function reset(){const s=data.settings;erase(store);data=clean({settings:s});save(store,data);demo=null;lapsing=false;hints={};queue=[];w=makeWorld();persist();stage.cam.ready=false;close();counts();intro();}
function bench(){
  const real=demo?.home??w,states=el('div',{className:'choices'});
  STATES.forEach((s,i)=>{const b=btn(s.name,()=>{endDemo(true);data.lapse=null;lapsing=false;setState(w,i);persist();bench();});b.setAttribute('aria-pressed',real.state===i);states.append(b);});
  const shut=btn('Trở lại đầm',close,'main');shut.dataset.first='';
  open('bench',[H('h2','Bảng kiểm chứng'),P('Dành cho người kiểm duyệt. Chạy mẫu dùng một đầm tạm và không ghi vào ký ức.','old'),H('h3','Trạng thái thử nghiệm'),states,
    H('h3','Xem chạy mẫu'),el('div',{className:'choices'},...STATES.map((s,i)=>btn(`Người máy đọc bóng, ${s.name}`,()=>startDemo(i,'water'))),btn('Người máy chỉ nhìn thân nó, Viên mãn',()=>startDemo(2,'body')),btn('Cảnh nó đặt chân thứ hai',()=>startDemo(2,'plant'))),
    H('h3','Số đo'),check('Hiện nhịp khung hình và trạng thái trận','',meterOn,v=>{meterOn=v;meter.hidden=!v;}),row(shut,btn('Về Tùy chỉnh',menu))]);
}
function startDemo(state,kind){
  endDemo(true);const home=w;w=createWorld({state,seed:(Date.now()%1e8)+3,memory:kind==='plant'?0:1});demo={home,kind,bot:kind==='plant'?()=>({}):createBot({eyes:kind,jitter:.03,seed:11})};
  if(kind==='plant')rehearsePlant(w);else{w.hero.x=170;w.hero.z=520;}
  queue=[];close();stage.cam.ready=false;counts();tell('Đang chạy mẫu. Nhấn Esc hoặc Tùy chỉnh để dừng.',9);
}
function endDemo(quiet){if(!demo)return;w=demo.home;demo=null;queue=[];stage.cam.ready=false;hush();counts();audio.event(w,{type:'wakeBed'});if(!quiet){say('Hết đoạn chạy mẫu.',2.4);if(data.lapse)later(.8,()=>lapse(data.lapse));}}

// ————— Vòng lặp —————
function apply(){
  const s=data.settings,reduce=s.calm;Object.assign(stage.opts,{motion:reduce?0:1,quality:s.light?.5:1,cue:s.cue,press:reduce?.4:1});audio.setVolume(s.sound?s.volume:0);resize();
}
function resize(){
  const d=Math.min(devicePixelRatio||1,1.5)*(data.settings.light?.62:1)*scale,k=Math.min(1,Math.sqrt(2.3e6/(innerWidth*innerHeight*d*d)));
  const W=Math.max(2,Math.round(innerWidth*d*k)),Hh=Math.max(2,Math.round(innerHeight*d*k));if(canvas.width!==W||canvas.height!==Hh){canvas.width=W;canvas.height=Hh;}
}
function interact(){
  if(!playing||panelOpen||demo)return;const id=w.activity?null:nearSpot(w);
  if(id==='stone')stone();else if(id==='tinh'||id==='dap')beginActivity(w,id);
}
const PROMPTS={stone:'Đọc phiến đá',tinh:'Đứng dưới tán thông',dap:'Đỡ ống trúc'};
function refresh(real){
  const h=w.hero,s=stateOf(w),id=!demo&&!w.activity&&!w.heron.engaged&&!w.heron.scene&&h.mode==='free'?nearSpot(w):null,show=!!PROMPTS[id]&&!panelOpen&&sayTimer<=0;
  if(prompt.hidden===show)prompt.hidden=!show;if(show&&prompt.dataset.id!==id+coarse()){prompt.dataset.id=id+coarse();prompt.replaceChildren(...(coarse()?[]:[el('b',{textContent:'E'})]),PROMPTS[id]);}
  const hp=hud.querySelector('.hp');if(hp.children.length!==s.hp)hp.replaceChildren(...Array.from({length:s.hp},()=>el('i')));[...hp.children].forEach((n,i)=>n.classList.toggle('gone',i>=h.hp));
  const k=h.stamina/s.stamina,breath=hud.querySelector('.breath');breath.firstElementChild.style.transform=`scaleX(${k.toFixed(3)})`;breath.classList.toggle('low',k<.28);
  document.body.classList.toggle('fight',!w.heron.scene&&(w.heron.engaged||inWater(h.x,h.z)&&heroDistance(w)<620&&!w.activity));
  hud.classList.toggle('on',(w.heron.engaged||!!w.activity||k<.97||h.hp<s.hp)&&!w.heron.scene&&h.mode!=='down');
  if(sayTimer>0&&(sayTimer-=real)<=0)caption.classList.remove('on');if(tellTimer>0&&(tellTimer-=real)<=0)told.classList.remove('on');
  const dark=lapsing||h.mode==='down'&&h.until-w.t<1.1;if(dark!==veiled){veiled=dark;veil.style.opacity=dark?1:0;}
  if(!demo){
    moved+=h.speed?h.speed*real:0;
    if(inWater(h.x,h.z)&&h.z<640)once('fight',()=>tell(coarse()?'Ba nút bên phải: chém, lướt, đỡ':'J chém · K đỡ · Space lướt · Shift chạy',8));
  }
}
function frame(now){
  requestAnimationFrame(frame);if(!stage||lost||document.hidden||window.NT?.hold){last=0;return;}
  const raw=last?(now-last)/1000:1/60;last=now;const real=Math.min(.05,raw);
  if(!panelOpen||panelOpen.id==='title'){
    if(playing){
      const cont=input.read(),e=input.take();if(e.use)interact();
      if(!panelOpen){
        const frozen=stage.snap>0;stage.useSnap(real);acc+=frozen?0:real*w.timeScale;let first=true;
        while(acc>=1/120){acc-=1/120;const inp=demo?demo.bot(w):{...cont,attack:first&&e.attack,dash:first&&e.dash,guard:first&&e.guard};if(!demo)first=false;step(w,inp,1/120);const at=w;for(const ev of drain(w)){onEvent(ev);if(w!==at)break;}if(w!==at)break;}
        if(first&&!demo&&(e.attack||e.dash||e.guard))for(const k of ['attack','dash','guard'])if(e[k])carry[k]=true;
        for(const q of queue.filter(q=>q.w===w&&q.at<=w.t)){queue.splice(queue.indexOf(q),1);q.fn();}
        if(demo&&(w.hero.mode==='down'&&w.hero.until-w.t<.05))endDemo();
      }
    }else{step(w,{},real);drain(w).forEach(ev=>stage.event(w,ev));}
    stage.update(w,real*(playing?w.timeScale:1),real);
  }
  if(playing)refresh(real);audio.frame(w,real,stage,!!panelOpen);stage.draw(w);
  frames.push(raw*1000);if(frames.length>240)frames.shift();
  if(!panelOpen&&(slow+=1)>=40){slow=0;const a=frames.slice(-40).sort((x,y)=>x-y)[26];if(frames.length>=40&&a>27&&scale>.55){scale=Math.max(.55,scale*Math.max(.7,Math.sqrt(20/a)));frames=[];resize();}}
  if(meterOn&&(slow%12===0)){const s=[...frames].sort((a,b)=>a-b),avg=s.reduce((a,b)=>a+b,0)/s.length,st=stage.stats(),he=w.heron;
    meter.textContent=`${(1000/avg).toFixed(0)} khung/giây, chậm nhất 1%: ${s[Math.floor(s.length*.99)]?.toFixed(1)} ms\n${canvas.width}×${canvas.height}, ${st.calls} lệnh vẽ, ${st.quads} mảnh\nBậc nhìn ${he.respect}, lung lay ${he.poise.toFixed(0)}/100, đòn ${he.act?.kind??'không'}\nCách ${heroDistance(w).toFixed(0)}, uy áp ${w.hero.pressure.toFixed(2)}, tiếng nước ${w.hero.noise.toFixed(2)}`;}
}
const carry={};
{const take=input.take;input.take=()=>{const e=take();for(const k in carry){if(carry[k])e[k]=true;delete carry[k];}return e;};}

// ————— Vào phòng —————
function intro(){
  if(data.lapse){lapse(data.lapse);return;}
  if(data.met){say(data.last?.met?lastLine(data.last):'Nó vẫn đứng đó.',5);return;}
  const calm=fn=>()=>{if(!w.heron.engaged&&!w.activity)fn();};
  later(1.2,calm(()=>say('Người thôn gọi nó là Ông Đứng.',3.8)));later(5.6,calm(()=>say('Nó đứng đây từ trước khi có thôn.',4)));
  later(2.4,()=>{if(moved<40)tell(coarse()?'Vòng tròn bên trái để đi':'W A S D để đi',9);});
}
function enter(sound){
  if(playing||!stage)return;data.settings.sound=sound;if(sound&&data.settings.volume===0)data.settings.volume=.8;save(store,data);if(sound)audio.start();
  playing=true;document.body.classList.remove('at-title');stage.cam.mode='play';w=makeWorld();input.enabled=true;document.activeElement?.blur?.();apply();intro();
}
document.querySelectorAll('[data-enter]').forEach(b=>b.onclick=()=>enter(b.dataset.enter==='sound'));
const busy=()=>!playing||panelOpen||lapsing||(w.heron.scene&&!demo);
$('#open-menu').onclick=()=>{if(demo)endDemo();if(!busy())menu();};
addEventListener('blur',()=>{if(!busy()&&!demo&&w.heron.engaged&&!document.hidden)menu();});
prompt.onclick=interact;
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&playing){e.preventDefault();if(demo){endDemo();return;}if(panelOpen){if(panelOpen.closable)close();}else if(!busy())menu();}
  if(e.key==='F2'&&!busy()){e.preventDefault();bench();}
  if(e.key==='Tab'&&panelOpen){const f=[...sheet.querySelectorAll('button,input')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus();}}
});
addEventListener('resize',()=>stage&&resize());
document.addEventListener('visibilitychange',()=>{input.clear();last=0;if(document.hidden)audio.suspend();else if(data.settings.sound&&playing)audio.resume();});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;tell('Mất kết nối đồ họa. Đang dựng lại cảnh.',99);});
canvas.addEventListener('webglcontextrestored',()=>{const mode=stage.cam.mode;stage=createStage(canvas,art);stage.cam.mode=mode;lost=false;last=0;apply();hush();});
(async()=>{
  const main=$('[data-enter=sound]'),mute=$('[data-enter=mute]');
  try{art=await loadArt(resolve,p=>{main.textContent=`Đang dựng cảnh ${Math.round(p*100)}%`;});stage=createStage(canvas,art);}catch(err){console.error(err);main.textContent='Không tải được cảnh';$('#title .fine').textContent='Hãy tải lại trang. Nếu vẫn lỗi, mở bằng Chrome, Edge hoặc Firefox bản mới.';return;}
  if(!stage){main.textContent='Máy này chưa mở được cảnh';$('#title .fine').textContent='Trình duyệt chưa bật WebGL2. Hãy bật tăng tốc phần cứng, hoặc mở bằng Chrome, Edge hay Firefox bản mới.';veil.style.opacity=0;return;}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches&&!store.getItem?.('thien-menh.lab.nghich-thien.v1'))data.settings.calm=true;
  w=createWorld({state:data.state,seed:77});w.hero.x=-10;w.hero.z=826;stage.cam.mode='title';apply();
  main.textContent=data.met?'Trở lại Kính Đầm':'Bước vào';main.disabled=mute.disabled=false;mute.hidden=false;veil.style.opacity=0;requestAnimationFrame(frame);
  window.NT={get w(){return w;},get data(){return data;},get demo(){return demo;},stage,audio,input,say,get panel(){return panelOpen?.id??null;},startDemo,setState:i=>setState(w,i)};document.body.dataset.ready='1';
})();
