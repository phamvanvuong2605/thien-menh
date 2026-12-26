import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {drawHeron,heronPose} from '../lab/nghich-thien/ui/heron-rig.js';
import {createWorld,step,drain,setState,beginActivity,nearSpot,rehearsePlant,threatens,heroDistance,LIMITS,HUSH,TINH} from '../lab/nghich-thien/game/world.js';
import {createBot} from '../lab/nghich-thien/game/bot.js';
import {STATES,FACTS,VOWS} from '../lab/nghich-thien/game/states.js';
import {SPOTS,BOUNDS,shoreZ,confine} from '../lab/nghich-thien/game/lake.js';
import {clean,load,save,erase,KEY} from '../lab/nghich-thien/ui/save.js';
const DT=1/120;
function run(w,sec,input=()=>({}),stop=()=>false){const all=[];const end=w.t+sec;while(w.t<end){step(w,input(w),DT);const ev=drain(w);all.push(...ev);if(ev.some(stop))break;}return all;}
const place=(w,x,z)=>{w.hero.x=x;w.hero.z=z;w.hero.vx=w.hero.vz=0;};
// Đưa Cô Ảnh vào thế trận ở bậc nhìn cho trước, và đợi một đòn thuộc loại cần thử.
function duel(state,respect,x=150,z=180,seed=11){const w=createWorld({state,seed});place(w,x,z);Object.assign(w.heron,{engaged:true,attention:1,respect,next:w.t+.05});w.memory[state]=Math.min(2,respect);drain(w);return w;}
function force(w,kind){w.heron.act=null;w.heron.hush=null;const lead=.6,wind=.4;w.heron.act={kind,start:w.t,lead,thread:null,side:1,aim:{x:w.hero.x,z:w.hero.z},hits:[{kind,wind,ref:w.t+wind,at:w.t+wind+lead,x:0,z:0,locked:false,done:false}],end:w.t+wind+lead+.4};w.heron.next=w.t+99;return w.heron.act.hits[0];}

test('Nghịch Thiên: bóng chốt điểm trước, hình thật tới đúng điểm ấy dù người chơi đã rời đi',()=>{
  const w=duel(2,1),hit=force(w,'stab');run(w,.45);assert.ok(hit.locked);const spot={x:hit.x,z:hit.z};
  const ev=run(w,1,()=>({mx:1,run:true}),e=>e.type==='contact');const c=ev.find(e=>e.type==='contact');
  assert.equal(c.x,spot.x);assert.equal(c.z,spot.z);assert.ok(Math.abs(c.at-hit.ref-.6)<2*DT);assert.ok(ev.some(e=>e.type==='evade'));assert.equal(w.hero.hp,STATES[2].hp);
});
test('Nghịch Thiên: đứng nguyên chỗ bóng rơi thì trúng, đỡ trong nhịp thì mỏ lệch',()=>{
  let w=duel(1,1);force(w,'stab');let ev=run(w,1.2);assert.ok(ev.some(e=>e.type==='hurt'));assert.equal(w.hero.hp,2);
  w=duel(1,1);const hit=force(w,'stab');let pressed=false;ev=run(w,1.2,()=>{if(!pressed&&hit.at-w.t<.08){pressed=true;return {guard:true,guardHeld:true};}return {};});
  assert.ok(ev.some(e=>e.type==='deflect'));assert.equal(w.hero.hp,3);assert.ok(w.heron.openUntil>0);
});
test('Nghịch Thiên: đỡ sớm quá là đỡ cứng; Phàm Nhân không giữ nổi',()=>{
  for(const [state,type] of [[0,'felled'],[1,'block'],[2,'block']]){const w=duel(state,1);const hit=force(w,'stab');let pressed=false;
    const ev=run(w,1.2,()=>{const g=w.t>hit.at-.4;const first=g&&!pressed;pressed||=g;return {guard:first,guardHeld:g};});assert.ok(ev.some(e=>e.type===type),STATES[state].name);}
});
test('Nghịch Thiên: nhấn đỡ dồn dập làm hẹp nhịp đỡ',()=>{
  const w=duel(1,1),hit=force(w,'stab');let last=-1;const ev=run(w,1.2,()=>{const press=w.t-last>.2&&w.t<hit.at-.09;if(press)last=w.t;return {guard:press,guardHeld:press};});assert.ok(!ev.some(e=>e.type==='deflect'));
});
test('Nghịch Thiên: Lặng Nước chỉ mổ kẻ cử động',()=>{
  const still=duel(2,3);still.heron.hush={start:still.t,watch:still.t+HUSH.still,end:still.t+HUSH.still+HUSH.watch,broken:false};still.heron.next=still.t+9;
  let ev=run(still,3.4);assert.ok(ev.some(e=>e.type==='hushKept'));assert.ok(!ev.some(e=>e.type==='contact'&&e.kind==='stab'));
  for(const state of [0,1]){const w=duel(state,3);w.heron.hush={start:w.t,watch:w.t+HUSH.still,end:w.t+HUSH.still+HUSH.watch,broken:false};w.heron.next=w.t+9;ev=run(w,3.4);assert.ok(ev.some(e=>e.type==='hushKept'),'run vì uy áp không phải là cử động: '+STATES[state].name);}
  const moving=duel(1,3);moving.heron.hush={start:moving.t,watch:moving.t+HUSH.still,end:moving.t+HUSH.still+HUSH.watch,broken:false};moving.heron.next=moving.t+9;
  ev=run(moving,3.4,()=>({mx:Math.sin(moving.t*6),run:true}),e=>e.type==='contact');assert.ok(ev.some(e=>e.type==='hushBroken'));
});
test('Nghịch Thiên: uy áp làm Phàm Nhân chậm và run, người đã luyện đi lại tự do',()=>{
  const reach=state=>{const w=createWorld({state,seed:3});place(w,0,420);w.heron.engaged=true;w.heron.next=99;w.heron.attention=1;run(w,1,()=>({mz:-1}));return {went:(420-w.hero.z)/STATES[state].walk,shake:w.hero.tremble};};
  const a=reach(0),c=reach(2);assert.ok(a.shake>.3);assert.equal(c.shake,0);assert.ok(a.went<c.went*.85);
});
test('Nghịch Thiên: bước chân vỡ nước ít dần qua ba trạng thái',()=>{
  const noise=[0,1,2].map(state=>{const w=createWorld({state,seed:3});place(w,-500,300);run(w,.6,()=>({mx:1}));return w.hero.noise;});assert.ok(noise[0]>noise[1]*1.6&&noise[1]>noise[2]*1.6,noise.join());
});
test('Nghịch Thiên: nó không rời chỗ, lui ra là thoát',()=>{
  const w=duel(1,2);const ev=run(w,9,()=>({mz:1,mx:.6,run:true}));assert.ok(ev.some(e=>e.type==='disengage'));assert.equal(w.heron.engaged,false);assert.ok(w.facts.has('khongroi'));
});
test('Nghịch Thiên: ngã rồi tỉnh lại đủ sức bên bếp lửa, lần thử được ghi lại đúng một lần',()=>{
  const w=duel(0,1);w.attempt=null;force(w,'stab');const ev=run(w,6,()=>({}),e=>e.type==='wake');
  assert.ok(ev.some(e=>e.type==='felled'));assert.equal(ev.filter(e=>e.type==='attempt').length,1);assert.equal(w.attempts.at(-1).end,'felled');assert.equal(w.hero.hp,1);assert.ok(w.hero.z>shoreZ(w.hero.x));assert.ok(Math.hypot(w.hero.x-SPOTS.fire.x,w.hero.z-SPOTS.fire.z)<140);
});
test('Nghịch Thiên: lần sau so với đúng một lần trước, không lồng chuỗi vô tận',()=>{
  const w=duel(0,1);for(let i=0;i<4;i++){place(w,150,180);Object.assign(w.heron,{engaged:true,attention:1,respect:1});force(w,'stab');run(w,6,()=>({}),e=>e.type==='wake');}
  const r=w.attempts.at(-1);assert.ok(r.previous);assert.equal(r.previous.previous,null);
});
test('Nghịch Thiên: cảnh đặt chân diễn ra đúng thứ tự và chân kia lại co lên',()=>{
  const w=createWorld({state:2,seed:5});rehearsePlant(w);const ev=run(w,20).map(e=>e.type).filter(t=>['slip','planted','vast','sceneEnd'].includes(t));
  assert.deepEqual(ev,['slip','planted','vast','sceneEnd']);assert.equal(w.outcome,'planted');assert.ok(w.facts.has('dochan'));assert.equal(w.heron.feet,1);assert.equal(w.heron.poise,0);
});
test('Nghịch Thiên: đứng cùng là một kết cục, không cần chém nhát nào',()=>{
  const w=createWorld({state:2,seed:5});place(w,0,330);const ev=run(w,40,()=>({mx:0,mz:heroDistance(w)>140?-.3:0}),e=>e.type==='accompany');
  assert.ok(ev.some(e=>e.type==='accompany'));assert.ok(!ev.some(e=>['swing','engage'].includes(e.type)));assert.equal(w.attempts.at(-1).end,'cung');
});
test('Nghịch Thiên: hai bài luyện chỉ đổi trạng thái sau khi làm được, và bài sau cần bài trước',()=>{
  const w=createWorld({state:0,seed:9});place(w,SPOTS.dap.x,SPOTS.dap.z);assert.equal(nearSpot(w),'dap');assert.equal(beginActivity(w,'dap'),false);
  place(w,SPOTS.tinh.x,SPOTS.tinh.z);assert.ok(beginActivity(w,'tinh'));let ev=run(w,18);assert.equal(w.activity.count,0,'đứng im chịu trận thì không tính');
  ev=run(w,60,()=>{const p=w.activity?.drop;return p?.locked&&Math.hypot(w.hero.x-p.x,w.hero.z-p.z)<TINH.hit+12?{mx:p.x>SPOTS.tinh.x?-1:1}:{};},e=>e.type==='trained');
  assert.deepEqual(ev.filter(e=>e.type==='trained').map(e=>[e.from,e.to]),[[0,1]]);assert.equal(w.state,0,'giao diện đổi trạng thái sau đoạn thời gian trôi');setState(w,1);
  place(w,SPOTS.dap.x,SPOTS.dap.z);assert.equal(beginActivity(w,'dap'),false,'phải quay lại đầm một lần giữa hai bài');w.faced=true;assert.ok(beginActivity(w,'dap'));ev=run(w,60,()=>{const p=w.activity?.drop,g=p?.locked&&p.at-w.t<.08&&w.t-w.hero.lastPress>.45;return {guard:!!g,guardHeld:!!g};},e=>e.type==='trained');
  assert.deepEqual(ev.filter(e=>e.type==='trained').map(e=>[e.from,e.to]),[[1,2]]);
});
test('Nghịch Thiên: cùng hạt giống và thao tác cho cùng diễn biến',()=>{
  const play=()=>{const w=createWorld({state:1,seed:42});place(w,170,420);const b=createBot({jitter:.05,seed:3});return JSON.stringify(run(w,25,b).map(e=>[e.type,e.at]));};assert.equal(play(),play());
});
test('Nghịch Thiên: thao tác hỗn loạn không làm hỏng trạng thái',()=>{
  for(let seed=1;seed<=9;seed++){const w=createWorld({state:seed%3,seed}),R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(seed*77);let input={};
    for(let i=0;i<120*40;i++){if(i%14===0)input={mx:R()*2-1,mz:R()*2-1.35,run:R()<.6,guardHeld:R()<.3};step(w,{...input,attack:R()<.05,dash:R()<.03,guard:R()<.04},DT);drain(w);
      const h=w.hero;for(const v of [h.x,h.z,h.vx,h.vz,h.hp,h.stamina,w.heron.poise])assert.ok(Number.isFinite(v));assert.ok(h.hp>=0&&h.stamina>=0&&w.lamps>=0&&w.lamps<=12&&w.threads.length<=8);
      assert.ok(((h.x-BOUNDS.cx)/BOUNDS.rx)**2+((h.z-BOUNDS.cz)/BOUNDS.rz)**2<1.03);}}
});
test('Nghịch Thiên: khoảng cách sức mạnh có thật và không khóa cứng',()=>{
  const win=(state,o,n=6)=>{let k=0;for(let i=0;i<n;i++){const w=createWorld({state,seed:100+i*7});place(w,160,430);const ev=run(w,130,createBot({...o,seed:5+i}),e=>['planted','felled'].includes(e.type));if(ev.some(e=>e.type==='planted'))k++;}return k;};
  assert.equal(win(0,{jitter:.035}),0);assert.ok(win(2,{jitter:.035})>=5);assert.equal(win(2,{eyes:'body',jitter:.02},3),0,'không đọc bóng thì không đi tới đâu');
  // Còn là Phàm Nhân mà đỡ hoàn hảo từng nhát thì vẫn tới được cuối.
  let done=false;for(let i=0;i<40&&!done;i++){const w=createWorld({state:0,seed:20+i*7});place(w,160,430);done=run(w,130,createBot({jitter:.004,react:.16,seed:5+i}),e=>['planted','felled'].includes(e.type)).some(e=>e.type==='planted');}assert.ok(done);
});
test('Nghịch Thiên: không có lối thắng nhàm chán', ()=>{
  const wins=(state,make,sec=150,n=4)=>{let k=0;for(let i=0;i<n;i++){const w=createWorld({state,seed:300+i*13});place(w,160,430);if(run(w,sec,make(w,i),e=>['planted','felled'].includes(e.type)).some(e=>e.type==='planted'))k++;}return k;};
  // dồn phím đỡ, chém khi mỏ lệch
  for(const gap of [.07,.10,.15,.2]){const mash=()=>{let last=-9;return w=>{const press=w.t-last>=gap;if(press)last=w.t;const d=heroDistance(w)||1;return {guard:press,guardHeld:true,attack:w.t<w.heron.openUntil,mx:d>170?-w.hero.x/d:0,mz:d>170?-w.hero.z/d:0};};};assert.equal(wins(2,mash,90,3),0,'dồn phím mỗi '+gap);}
  // chạy vòng ở xa
  for(const r of [400,470,520]){const circle=()=>w=>{const h=w.hero,d=heroDistance(w)||1,ux=h.x/d,uz=h.z/d,k=(r-d)/60;return {mx:-uz+ux*k,mz:ux+uz*k,run:true};};assert.equal(wins(0,w=>{Object.assign(w.heron,{engaged:true,respect:2,attention:1});return circle();},200,3),0,'chạy vòng '+r);}
});
test('Nghịch Thiên: đỡ giỏi mà không chém vẫn tới đích, nó không tự mất hứng',()=>{
  for(const state of [1,2]){const w=createWorld({state,seed:71}),b=createBot({jitter:.004,react:.16,seed:4});place(w,160,300);const ev=run(w,260,x=>{const i=b(x);return {...i,attack:!x.heron.engaged&&i.attack};},e=>['planted','felled'].includes(e.type));assert.ok(ev.some(e=>e.type==='planted'),STATES[state].name);assert.ok(!ev.some(e=>e.type==='disengage'));}
});
test('Nghịch Thiên: đỡ trúng nhát trước không làm hẹp nhát sau của Liên Điểm',()=>{
  const w=duel(0,2);w.heron.act={kind:'combo',start:w.t,lead:.56,thread:null,side:1,aim:{x:150,z:180},hits:[.4,.74].map(k=>({kind:'combo',wind:k,ref:w.t+k,at:w.t+k+.56,x:0,z:0,locked:false,done:false})),end:w.t+1.8};w.heron.next=w.t+99;const done=new Set();
  const ev=run(w,1.7,()=>{const hit=w.heron.act?.hits.find(h=>!h.done&&!done.has(h)&&h.at-w.t<.05);if(hit){done.add(hit);return {guard:true,guardHeld:true};}return {};});assert.equal(ev.filter(e=>e.type==='deflect').length,2);
});
test('Nghịch Thiên: xông vào mãi thì bị mổ chứ không bị gạt vô tận',()=>{
  const w=createWorld({state:0,seed:8});const ev=run(w,40,()=>{const d=heroDistance(w)||1;return {mx:-w.hero.x/d,mz:-w.hero.z/d,run:true};},e=>e.type==='felled');assert.ok(ev.some(e=>e.type==='felled'));assert.ok(ev.filter(e=>e.type==='flung').length<=4);
});
test('Nghịch Thiên: người đang nằm không né được gì; lần sau vẫn nhớ nó đã nhìn mình tới đâu',()=>{
  const w=duel(0,2);w.heron.act={kind:'combo',start:w.t,lead:.56,thread:null,side:1,aim:{x:150,z:180},hits:[.4,.8].map(k=>({kind:'combo',wind:k,ref:w.t+k,at:w.t+k+.56,x:0,z:0,locked:false,done:false})),end:w.t+1.8};w.heron.next=w.t+99;
  const ev=run(w,5,()=>({}),e=>e.type==='wake');assert.ok(!ev.some(e=>['evade','regard'].includes(e.type)));assert.equal(w.attempts.at(-1).respect,2);
});
test('Nghịch Thiên: không ai quấy nước thì không sợi đen nào lọt xuống thôn',()=>{for(let seed=1;seed<=30;seed++){const w=createWorld({seed});run(w,120);assert.equal(w.escaped,0,'hạt '+seed);}});
test('Nghịch Thiên: xông vào rồi dừng lại không được tính là đứng cùng',()=>{const w=createWorld({state:2,seed:5});const ev=run(w,30,()=>({mx:-Math.sign(w.hero.x)*(Math.abs(w.hero.x)>20),mz:heroDistance(w)>140?-1:0,run:true}));assert.ok(!ev.some(e=>e.type==='stood'));});
test('Nghịch Thiên: đi nhẹ tới đâu cũng được đứng cùng từ Luyện Khí, còn Phàm Nhân thì run',()=>{
  for(const [state,want] of [[0,false],[1,true],[2,true]])for(const f of [.15,.3,.5]){const w=createWorld({state,seed:62});const ev=run(w,70,()=>{const d=heroDistance(w)||1,go=d>130;return {mx:go?-w.hero.x/d*f:0,mz:go?-w.hero.z/d*f:0};},e=>e.type==='stood'||e.type==='engage');assert.equal(ev.some(e=>e.type==='stood'),want,`${STATES[state].name} ${f}`);}
});
test('Nghịch Thiên: hình của hạc luôn hữu hạn và không văng khỏi khung, qua trọn trận và cảnh kết',()=>{
  let far=0;const see=v=>{assert.ok(Number.isFinite(v));far=Math.max(far,Math.abs(v));},batch={quad:(t,c,...a)=>a.slice(0,8).forEach(see),sprite:(t,c,x,y)=>{see(x);see(y);}};
  for(const seed of [1,3,6,9]){const w=createWorld({state:2,seed}),b=createBot({jitter:.02,seed:4});place(w,160,230);for(let i=0;i<60*75;i++){step(w,b(w),1/60);drain(w);assert.ok(w.heron.look>=0&&w.heron.look<=1.001);if(i%4)continue;for(const mirror of [1,-1]){const p=heronPose(w,mirror<0,w.t);drawHeron(batch,null,p,{x:0,y:0,scale:1,side:w.heron.side,mirror,time:w.t,aim:p.aim?[p.aim.x*w.heron.side,-p.aim.z*.35]:null});}}}
  assert.ok(far<700,'xa nhất '+far);
});
test('Nghịch Thiên: phím đỡ bấm lúc đang lướt được giữ lại một nhịp',()=>{const w=duel(1,1);w.heron.next=w.t+99;run(w,.02,()=>({dash:true,mx:1}));run(w,.2);const ev=run(w,.02,()=>({guard:true}));run(w,.2,()=>({guardHeld:true}));assert.ok(w.hero.guarding||ev.some(e=>e.type==='guard'));assert.equal(w.hero.spam,false);});
test('Nghịch Thiên: vùng đe dọa khớp với luật của từng đòn',()=>{
  const w=duel(2,3,200,0),t=(kind,x,z,more={})=>{place(w,x,z);return threatens(w,{kind,x:200,z:0,side:1,...more});};
  assert.ok(t('stab',210,20));assert.ok(!t('stab',200+LIMITS.stabHit+1,0));assert.ok(t('line',500,10));assert.ok(!t('line',500,60));assert.ok(!t('line',-200,0));assert.ok(t('sweep',200,0));assert.ok(!t('sweep',-200,0));assert.ok(!t('sweep',LIMITS.sweep+5,0));
});
test('Nghịch Thiên: vật cản không giam người chơi',()=>{for(const [x,z] of [[0,0],[-205,804],[60,886],[5000,5000]]){const p={x,z};confine(p);assert.ok(Number.isFinite(p.x+p.z));assert.ok(Math.hypot(p.x,p.z)>=30);}});

test('Nghịch Thiên: ký ức hỏng được làm sạch, ký ức tốt đi trọn vòng',()=>{
  for(const bad of [null,5,'x',[],{state:9,facts:['la'],vow:'constructor',memory:'z',last:{closest:'a'},settings:{volume:7},trained:['dap','ma'],falls:-1}]){const d=clean(bad);assert.ok([0,1,2].includes(d.state));assert.equal(d.vow,null);assert.equal(d.last,null);assert.ok(d.settings.volume<=1);assert.deepEqual(clean(d),d);}
  const box=new Map(),store={getItem:k=>box.get(k)??null,setItem:(k,v)=>box.set(k,v),removeItem:k=>box.delete(k)};box.set('thien-menh-khac','giữ');
  const d=clean({state:1,trained:['tinh'],facts:Object.keys(FACTS).slice(0,2),vow:Object.keys(VOWS)[0],memory:[0,2,0],falls:3,last:{state:0,closest:80,respect:1,end:'felled',met:true}});assert.ok(save(store,d));assert.deepEqual(load(store),d);erase(store);assert.deepEqual([...box.keys()],['thien-menh-khac']);
  assert.equal(save({setItem(){throw Error('đầy');}},d),false);
});
test('Nghịch Thiên: phòng thử đứng riêng, không chạm vào mã và khóa lưu của bản chính',async()=>{
  const root=new URL('../lab/nghich-thien/',import.meta.url);
  for(const dir of ['game/','ui/'])for(const f of await readdir(new URL(dir,root))){if(!f.endsWith('.js'))continue;const s=await readFile(new URL(dir+f,root),'utf8');
    for(const [,p] of s.matchAll(/from\s*'([^']+)'/g))assert.ok(/^\.\/|^\.\.\/(game|ui)\//.test(p),`${f} nhập ${p}`);if(dir==='game/')assert.doesNotMatch(s,/document|window|localStorage|Date\.now/,f);if(f!=='save.js')assert.doesNotMatch(s,/setItem\(['"]/,f);}
  assert.match(KEY,/^thien-menh\.lab\./);for(const f of ['../index.html','../ui/app.js'])assert.doesNotMatch(await readFile(new URL(f,import.meta.url),'utf8'),/nghich-thien/);
});
