import {explorationPlaces} from '../game/content.js';
import {groveSize,metric} from '../game/grove-map.js';
import {trailEntry,trailWaypoints} from '../game/trail-layout.js';
import {walkableTrail} from '../game/trail-movement.js';
import {groveCamera} from '../ui/grove/paint.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {apply,fresh} from '../game/engine.js';
import {positionIdentity} from '../game/identity.js';
import {PRE_DAO_BACKUP,SAVE_KEY,read,write} from '../game/storage.js';
import {places} from '../ui/world/layout.js';
import {sharedIdb} from '../tools/kho-gia.js';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const settle=()=>new Promise(resolve=>setImmediate(resolve));
let mounts=0;
const imageStates=new Map();
// Mỗi hồ sơ có một kho IndexedDB riêng, còn nguyên qua lần tải lại như trình duyệt thật.
const idbOf=new WeakMap();

function fixture(location,extras={}){
  const values=new Map();
  const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  let state=apply(fresh(),{type:'create',name:'Lữ khách thử',avatar:'Thanh Vân'}).state;
  state=apply(state,{type:'add',data:{title:'Đọc 10 trang sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}}).state;
  state={...state,...extras};
  write(storage,state);
  storage.setItem('thien-menh.visual',JSON.stringify({motion:'reduced',weatherFx:'off'}));
  const positionKey='thien-menh.position.'+positionIdentity(state.profile);
  storage.setItem(positionKey,JSON.stringify({x:location.x,y:location.y}));
  return {storage,position:()=>JSON.parse(storage.getItem(positionKey))};
}

class FormValues {
  constructor(form){
    this.values=[...form.querySelectorAll('[name]')].filter(el=>!el.disabled&&!el.closest('fieldset[disabled]')&&
      (!['checkbox','radio'].includes(el.type)||el.hasAttribute('checked'))).map(el=>[el.name,el.value??'']);
  }
  getAll(name){return this.values.filter(([key])=>key===name).map(([,value])=>value);}
  [Symbol.iterator](){return this.values[Symbol.iterator]();}
}

// Run the game entry point with real markup and event propagation. Canvas records labels
// while the game's scene, camera, keyboard, and hit detection run on their normal code paths.
async function mount(storage){
  const {document,window}=parseHTML(html);
  const labels=new Map(),dots=[],painted=[];
  const noop=()=>{};
  const gradient={addColorStop:noop};
  const context=new Proxy({
    globalAlpha:1,
    getTransform:()=>({a:1,d:1,e:0,f:0}),
    canvas:{width:740,height:540},
    measureText:text=>({width:text.length*7}),
    fillText:(text,x,y)=>labels.set(text,{clientX:x,clientY:y}),
    arc:(x,y,r)=>{if(r===3.3)dots.push({clientX:x,clientY:y});},
    drawImage:image=>{if(image.src)painted.push(image.src.split('?')[0]);},
    createLinearGradient:()=>gradient,
    createRadialGradient:()=>gradient
  },{get:(obj,key)=>obj[key]??noop});
  window.HTMLCanvasElement.prototype.getContext=()=>context;
  window.HTMLElement.prototype.getBoundingClientRect=()=>({left:0,top:0,width:740,height:540});
  window.HTMLElement.prototype.animate=()=>({cancel:noop});
  window.scrollTo=noop;
  let active=document.body;
  Object.defineProperty(document,'activeElement',{get:()=>active});
  window.HTMLElement.prototype.focus=function(){active=this;};
  const modalCount=new Map();
  for(const dialog of document.querySelectorAll('dialog')){
    Object.defineProperty(dialog,'open',{get:()=>dialog.hasAttribute('open')});
    dialog.showModal=()=>{
      assert.equal(dialog.open,false);
      modalCount.set(dialog.id,(modalCount.get(dialog.id)??0)+1);
      dialog.setAttribute('open','');
      (dialog.querySelector('button')??dialog).focus();
    };
    dialog.close=()=>{
      if(!dialog.open)return;
      dialog.removeAttribute('open');
      active=document.body;
      setImmediate(()=>dialog.dispatchEvent(new window.Event('close')));
    };
  }
  const add=window.addEventListener.bind(window),remove=window.removeEventListener.bind(window);
  window.addEventListener=(name,callback,options)=>{
    add(name,callback,options);
    options?.signal?.addEventListener('abort',()=>remove(name,callback),{once:true});
  };
  window.indexedDB=idbOf.get(storage)??idbOf.set(storage,sharedIdb()).get(storage);
  const queue=new Map();
  let id=0,time=0;
  Object.assign(globalThis,{
    document,window,localStorage:storage,FormData:FormValues,CSS:{escape:String},devicePixelRatio:1,
    requestAnimationFrame:fn=>{queue.set(++id,fn);return id;},cancelAnimationFrame:id=>queue.delete(id),
    ResizeObserver:class {observe(){} disconnect(){}},
    Image:class {
      get complete(){return imageStates.get(this.src)!=='loading';}
      get naturalWidth(){return this.complete&&imageStates.get(this.src)!=='failed'?1280:0;}
      get naturalHeight(){return this.naturalWidth?824:0;}
    }
  });
  const beginInterval=globalThis.setInterval;
  globalThis.setInterval=()=>0;
  try{await import('../ui/app.js?interaction='+ ++mounts);}
  finally{globalThis.setInterval=beginInterval;}
  const query=selector=>document.querySelector(selector);
  function dispatch(target,type,props={}){
    assert.ok(target,type);
    const event=new window.Event(type,{bubbles:true,cancelable:true});
    Object.assign(event,props);
    target.dispatchEvent(event);
    return event;
  }
  const click=(selector,props)=>dispatch(query(selector),'click',props);
  const panel=query('#village-panel');
  return {
    query,painted,queryAll:selector=>document.querySelectorAll(selector),dispatch,click,panel,dialog:query('#dialog'),modalCount,
    key:(key,props={},target=window)=>dispatch(target,'keydown',{key,...props}),
    release:key=>dispatch(window,'keyup',{key}),
    sync:()=>dispatch(window,'storage',{key:SAVE_KEY}),
    tick(count=1){
      for(let i=0;i<count;i++){
        dots.length=0;
        painted.length=0;
        time+=35;
        for(const [id,fn] of [...queue]){queue.delete(id);fn(time);}
      }
    },
    dot:i=>dots.at(i),
    tapDot(id){click('.village-canvas',dots[places.findIndex(place=>place.id===id)]);},
    pendingFrames:()=>queue.size,
    label:name=>labels.get(name),
    tapLabel(name,pointerType){
      const coords=labels.get(name);
      assert.ok(coords,'Canvas đã vẽ nhãn '+name);
      click('.village-canvas',{...coords,pointerType});
    }
  };
}

function expectJourney(ui,title='Đọc 10 trang sách'){
  assert.equal(ui.panel.open,true);
  assert.equal(ui.panel.querySelector('h1')?.textContent,'Sổ hành trình');
  assert.ok([...ui.panel.querySelectorAll('[data-task-row] h3')].some(row=>row.textContent===title),title);
}

test('đi tới Bảng nhiệm vụ, mở sổ bằng E, tạo mục tiêu rồi trở lại điều khiển',async()=>{
  const saved=fixture({x:10.5,y:10.75});
  const ui=await mount(saved.storage);
  ui.tick(5);
  assert.equal(ui.query('[data-world-interact]').hidden,true);
  ui.key('w');ui.tick(7);ui.release('w');ui.tick(2);
  assert.match(ui.query('[data-world-interact]').textContent,/Tương tác.*Bảng nhiệm vụ/);
  const reached=saved.position();
  ui.click('[data-action="world-zoom"][data-i="1"]');
  ui.tick(5);
  const zoomed=ui.label('Bảng nhiệm vụ');
  assert.ok(zoomed);
  ui.key('e');
  expectJourney(ui);
  ui.key('e',{repeat:true});
  ui.click('[data-world-interact]');
  assert.equal(ui.modalCount.get('village-panel'),1);
  ui.click('#village-panel [data-action="add"]');
  const title=ui.query('#dialog input[name="title"]');
  title.value='Việc lưu qua Bảng nhiệm vụ';
  assert.equal(ui.key('e',{},title).defaultPrevented,false);
  assert.equal(ui.key('w',{},title).defaultPrevented,false);
  ui.dispatch(ui.query('#dialog form'),'submit');
  await settle();
  assert.equal(ui.dialog.open,false);
  expectJourney(ui,title.value);
  ui.click('[data-action="close-world"]');
  await settle();
  assert.equal(ui.panel.open,false);
  assert.deepEqual(saved.position(),reached);
  ui.tick(5);
  const restored=ui.label('Bảng nhiệm vụ');
  assert.ok(Math.hypot(restored.clientX-zoomed.clientX,restored.clientY-zoomed.clientY)<.01);
  ui.key('s');ui.tick(8);ui.release('s');
  assert.notDeepEqual(saved.position(),reached);
  assert.ok(ui.query('.village-canvas')?.isConnected);
});

test('nút gần bảng, chuột, chạm và hai đường HUD cùng mở sổ sau khi tải lại',async()=>{
  const board=places.find(p=>p.id==='board');
  const saved=fixture(board);
  const ui=await mount(saved.storage);
  ui.tick(6);
  const entries=[
    ()=>ui.click('[data-world-interact]'),
    ()=>ui.tapLabel(board.name,'mouse'),
    ()=>ui.tapLabel(board.name,'touch'),
    ()=>ui.click('.hud-dock [data-target="tasks"]'),
    ()=>ui.click('[data-tracker] .hud-chapter [data-target="tasks"]')
  ];
  for(const entry of entries){
    entry();await settle();expectJourney(ui);
    ui.click('[data-action="close-world"]');await settle();
    assert.equal(ui.panel.open,false);
    assert.deepEqual(saved.position(),{x:board.x,y:board.y});
  }
  const reloaded=await mount(saved.storage);
  reloaded.tick(6);
  assert.match(reloaded.query('[data-world-interact]').textContent,/Bảng nhiệm vụ/);
  reloaded.key('e');
  expectJourney(reloaded);
});

test('đóng rồi mở lại ngay không làm mất sổ khi đồng bộ dữ liệu',async()=>{
  const board=places.find(p=>p.id==='board');
  const {storage}=fixture(board);
  const ui=await mount(storage);
  ui.tick(6);
  ui.key('e');
  expectJourney(ui);
  ui.click('[data-action="close-world"]');
  ui.click('[data-world-interact]');
  await settle();
  ui.sync();
  expectJourney(ui);
});

test('các điểm tương tác trong làng mở lại những chức năng hiện có',async t=>{
  const records=[
    ['elder','Trưởng làng An','tasks','Sổ hành trình'],
    ['market','Thương nhân Lâm','bag','Túi đồ'],
    ['forge','Thợ rèn Đào','bag','Túi đồ'],
    ['shrine','Người giữ đèn','focus','Bế quan'],
    ['spirit-tree','Linh Thụ Bạch Hoa','focus','Bế quan'],
    ['home',null,'character','Hồ sơ nhân vật'],
    ['gate',null,'map','Khám phá Thôn Khởi Nguyên']
  ];
  for(const [id,speaker,target,title] of records){
    await t.test(id,async()=>{
      const place=places.find(p=>p.id===id);
      const ui=await mount(fixture(place).storage);
      ui.tick(6);
      assert.match(ui.query('[data-world-interact]').textContent,new RegExp(place.name));
      ui.key('e');
      if(speaker){
        assert.equal(ui.dialog.open,true);
        assert.equal(ui.dialog.querySelector('h2').textContent,speaker);
        ui.click('#dialog [data-target="'+target+'"]');
      }
      const heading=target==='character'?'#village-panel h2':target==='map'?'#main h1':'#village-panel h1';
      assert.equal(ui.query(heading)?.textContent,title);
      await settle();
    });
  }
  await t.test('Dấu mạch Bạch Hoa',async()=>{
    const tree=places.find(p=>p.id==='spirit-tree');
    const at=new Date().toISOString();
    const realm={id:'qi',at,insight:'harmony',foundation:{tuvi:146,goals:0,minutes:73}};
    const {storage}=fixture(tree,{realm,seconds:73*60});
    const ui=await mount(storage);
    ui.tick(6);
    ui.key('e');
    ui.click('#dialog [data-action="realm-visit"]');
    assert.equal(ui.dialog.querySelector('h2')?.textContent,'Dấu mạch Bạch Hoa');
    ui.click('#dialog [data-action="realmTrace"]');
    await settle();
    assert.ok(read(storage).realm.traceAt);
    ui.click('#dialog [data-action="realm-focus"]');
    assert.equal(ui.panel.querySelector('h1')?.textContent,'Dẫn khí Bạch Hoa');
  });
});

test('lỗi phát âm báo vẫn cho phép mở Sổ hành trình',async()=>{
  const atBoard=places.find(p=>p.id==='board');
  const saved=fixture(atBoard,{muted:false});
  const previous=globalThis.AudioContext;
  globalThis.AudioContext=class {
    state='running';
    currentTime=0;
    destination={};
    createGain(){return {gain:{setTargetAtTime(){}},connect(){}};}
    createOscillator(){throw new DOMException('Không thể phát âm báo','InvalidStateError');}
  };
  try{
    const ui=await mount(saved.storage);
    ui.tick(6);
    ui.key('e');
    expectJourney(ui);
  } finally {globalThis.AudioContext=previous;}
});

test('chạm dấu Cổng làng từ xa chạy đến bản đồ và dừng vòng lặp Canvas cũ',async()=>{
  const ui=await mount(fixture({x:12,y:16.25}).storage);
  ui.tick(5);
  assert.equal(ui.query('[data-world-interact]').hidden,true);
  ui.tapDot('gate');
  ui.tick(40);
  assert.equal(ui.query('main h1')?.textContent,'Khám phá Thôn Khởi Nguyên');
  assert.equal(ui.pendingFrames(),0);
  ui.click('#sidebar [data-target="tasks"]');
  assert.equal(ui.query('main h1')?.textContent,'Sổ hành trình');
  assert.equal(ui.query('main [data-task-row] h3')?.textContent,'Đọc 10 trang sách');
});

test('Sổ hành trình tạo Tuần và Dài hạn từ tab rồi ghi một lần ở cả ba cấp',async()=>{
  const saved=fixture({x:9.4,y:9.7});
  const ui=await mount(saved.storage);
  ui.tick(5);
  ui.key('e');
  const clickTab=id=>ui.click('#village-panel [data-action="journey-tab"][data-id="'+id+'"]');
  const field=(name,value)=>{
    const el=ui.query('#dialog [name="'+name+'"]');
    assert.ok(el,name);
    if(el.localName==='select')for(const option of el.options)option.toggleAttribute('selected',option.value===value);
    else el.value=value;
    ui.dispatch(el,'change');
  };
  async function submit(){
    ui.dispatch(ui.query('#dialog form'),'submit');
    await settle();
    assert.equal(ui.dialog.open,false,ui.query('#dialog [data-error]')?.textContent);
  }
  function openCreate(){
    ui.click('#village-panel .journey-header-actions [data-action="add"]');
    assert.equal(ui.dialog.open,true);
  }
  clickTab('goals');
  openCreate();
  assert.equal(ui.query('#dialog h2').textContent,'Thêm mục tiêu dài hạn');
  field('title','Học 100 giờ năm nay');
  field('mode','minutes');
  field('displayUnit','hours');
  field('target','100');
  field('milestones','10, 25, 50, 75, 100');
  await submit();
  const annual=read(saved.storage).tasks.at(-1);
  assert.equal(annual.target,6000);
  clickTab('week');
  openCreate();
  assert.equal(ui.query('#dialog h2').textContent,'Thêm nhiệm vụ tuần');
  field('title','Học 10 giờ tuần này');
  field('mode','minutes');
  field('displayUnit','hours');
  field('target','10');
  field('goal',annual.id);
  await submit();
  const weekly=read(saved.storage).tasks.at(-1);
  assert.equal(weekly.goal,annual.id);
  assert.equal(weekly.target,600);
  clickTab('today');
  openCreate();
  field('title','Học 60 phút hôm nay');
  field('mode','minutes');
  field('target','60');
  field('goal',weekly.id);
  field('flow','actual');
  await submit();
  const daily=read(saved.storage).tasks.at(-1);
  assert.equal(daily.goal,weekly.id);
  ui.click('[data-action="advance"][data-id="'+daily.id+'"]');
  field('amount','60');
  await submit();
  clickTab('week');
  assert.match(ui.query('[data-task-row="'+weekly.id+'"]').textContent,/1 \/ 10 giờ/);
  ui.click('[data-action="task-plan"][data-id="'+weekly.id+'"]');
  assert.match(ui.dialog.textContent,/Học 60 phút hôm nay/);
  assert.match(ui.dialog.textContent,/Lịch sử đóng góp/);
  ui.click('#dialog [data-action="close"]');
  clickTab('goals');
  assert.match(ui.query('[data-task-row="'+annual.id+'"]').textContent,/1 \/ 100 giờ/);
  ui.click('[data-action="advance"][data-id="'+annual.id+'"]');
  field('amount','0.5');
  await submit();
  assert.match(ui.query('[data-task-row="'+annual.id+'"]').textContent,/1,5 \/ 100 giờ/);
});

test('đổi đích bằng chạm và phím ngắt đường tự đi',async()=>{
  const saved=fixture({x:12,y:16.25});
  const ui=await mount(saved.storage);
  ui.tick(5);
  ui.tapDot('gate');
  ui.tick(2);
  ui.tapDot('board');
  ui.tick(120);
  expectJourney(ui);
  ui.click('[data-action="close-world"]');
  await settle();
  ui.tick(5);
  const before=saved.position();
  ui.key('s');ui.tick(6);ui.release('s');
  const stopped=saved.position();
  assert.notDeepEqual(stopped,before);
  ui.tick(40);
  assert.deepEqual(saved.position(),stopped);
});

test('rời cổng làng không mang kiếm, đi tới suối và giữ lựa chọn sau khi tải lại',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  const ui=await mount(saved.storage);
  ui.tick(4);
  ui.key('e');
  assert.ok(ui.query('[data-target="explore"]'));
  ui.click('[data-target="explore"]');
  ui.tick(2);
  assert.equal(ui.query('[data-explore-interact]').hidden,true);
  ui.key('w');ui.tick(11);ui.release('w');ui.tick(3);
  assert.ok(trailPosition(ui).y<trailEntry.y);
  approachSpot(ui,'stream','mouse',false);
  assert.match(ui.query('[data-explore-interact]').textContent,/Dấu vết lạ/);
  ui.key('e');
  await settle();
  assert.match(ui.dialog.textContent,/Gặp gỡ bên dòng suối/);
  ui.click('#dialog [data-action="close"]');
  await settle();
  ui.click('[data-explore-interact]');
  await settle();
  assert.ok(ui.dialog.querySelector('[data-move="help"]'));
  ui.click('#dialog [data-move="help"]');
  await settle();
  assert.match(ui.dialog.textContent,/Linh Thụ/);
  ui.click('#dialog [data-action="close"]');
  ui.click('.grove-utility [data-target="home"]');
  assert.ok(ui.query('.village-canvas'));
  ui.tick(5);
  ui.dispatch(ui.query('.village-canvas'),'click',ui.dot(-1));
  ui.tick(65);
  await settle();
  assert.match(ui.dialog.textContent,/Tạ Vân.*Tu sĩ du phương/);
  assert.match(ui.dialog.textContent,/đến trước ta/);
  const loaded=await mount(saved.storage);
  loaded.tick(5);
  assert.match(loaded.query('[data-world-interact]').textContent,/Tạ Vân/);
  loaded.key('e');
  assert.match(loaded.dialog.textContent,/Mép bản đồ/);
  const state=read(saved.storage);
  assert.ok(state.chronicle.npcs.hermit.moments['village-return']);
  assert.equal(state.chronicle.events.stream.node,'helped');
  assert.equal(state.chronicle.events.stream.trail.length,1);
  assert.deepEqual(state.equipped,{});
});


function trailPosition(ui){
  const dot=ui.query('.walk-atlas [data-explore-position]');
  return {x:parseFloat(dot.style.left)*groveSize.width/100,y:parseFloat(dot.style.top)*groveSize.height/100};
}
function clickTrail(ui,point,pointerType='mouse'){
  const canvas=ui.query('[data-explore-canvas]'),{width,height}=canvas.getBoundingClientRect();
  const camera=groveCamera(width,height,trailPosition(ui));
  ui.dispatch(canvas,'pointerdown',{button:0,pointerId:1,pointerType,
    clientX:camera.left+point.x*camera.scale,clientY:camera.top+point.y*camera.scale});
}
function approachSpot(ui,id,pointerType='mouse',inspect=true){
  clickTrail(ui,explorationPlaces[id],pointerType);
  ui.tick(205);
  if(inspect)ui.key('e');
}

test('bản đồ giấu bia, dấu chân xuất hiện trên lối dạo và nhánh bia tiếp tục qua Trưởng làng',async()=>{
  const saved=fixture(places.find(place=>place.id==='elder'));
  const ui=await mount(saved.storage);
  ui.tick(3);
  ui.click('[data-target="map"]');
  assert.match(ui.query('.trail-atlas').textContent,/Vùng chưa biết/);
  assert.doesNotMatch(ui.query('.trail-atlas').textContent,/Di tích bia vô danh|Linh Thảo/);
  ui.click('[data-target="explore"]');
  ui.tick(3);
  const atGate=ui.query('[data-explore-position]').getAttribute('style');
  approachSpot(ui,'stele','touch');
  await settle();
  assert.match(ui.dialog.textContent,/Bia đá vô danh/);
  assert.equal(ui.dialog.querySelector('[data-move="study"]').disabled,true);
  assert.notEqual(ui.query('[data-explore-position]').getAttribute('style'),atGate);
  assert.ok(ui.query('.walk-atlas [title="Di tích bia vô danh"]'));
  ui.click('#dialog [data-move="copy"]');
  await settle();
  ui.click('#dialog [data-action="close"]');
  ui.click('.grove-utility [data-target="log"]');
  assert.match(ui.query('.chronicle').textContent,/Đang dang dở.*Sao lại những nét/);
  assert.doesNotMatch(ui.query('.chronicle').textContent,/Lời ước chia nước|Linh thảo trong sương/);
  ui.click('#village-panel [data-action="close-world"]');
  ui.click('[data-target="home"]');
  ui.tick(3);
  ui.key('e');
  await settle();
  assert.match(ui.dialog.textContent,/Đối chiếu bản sao bia đá/);
  ui.click('#dialog [data-action="resident-event"]');
  assert.match(ui.dialog.textContent,/Ba vạch này/);
  ui.click('#dialog [data-move="compare"]');
  await settle();
  assert.match(ui.dialog.textContent,/Lời ước chia nước/);
  ui.click('#dialog [data-action="close"]');
  ui.click('[data-target="log"]');
  assert.match(ui.query('.chronicle').textContent,/Đã khép lại/);
  assert.match(ui.query('.chronicle').textContent,/Trưởng làng AnQuen biết/);
  assert.ok(read(saved.storage).chronicle.places.stele);
});

test('hai tab dùng khóa lưu, lựa chọn cũ không nhận thêm linh lực',async t=>{
  const saved=fixture(places.find(place=>place.id==='gate'),{seconds:900});
  const ui=await mount(saved.storage);
  ui.tick(4);ui.key('e');ui.click('[data-target="explore"]');ui.tick(3);
  approachSpot(ui,'herbs');
  await settle();
  assert.match(ui.dialog.textContent,/Linh thảo trong sương/);
  const transactions=[];
  Object.defineProperty(navigator,'locks',{configurable:true,value:{
    request(key,commit){
      assert.equal(key,SAVE_KEY);
      return new Promise(resolve=>transactions.push(()=>resolve(commit())));
    }
  }});
  t.after(()=>delete navigator.locks);
  ui.click('#dialog [data-move="harvest"]');
  ui.click('#dialog [data-move="harvest"]');
  ui.click('#dialog [data-move="protect"]');
  assert.equal(transactions.length,1);
  const prior=read(saved.storage);
  const otherTab=apply(prior,{type:'encounterChoose',id:'herbs',node:'dew',choice:'harvest',site:'forest'}).state;
  write(saved.storage,otherTab);
  ui.sync();
  assert.match(ui.dialog.textContent,/Một nhánh cho 3 linh lực/);
  transactions.shift()();
  await settle();
  assert.equal(ui.dialog.querySelector('[data-move="harvest"]'),null);
  assert.deepEqual(read(saved.storage),otherTab);
  assert.equal(otherTab.grants['encounter:herbs'].spirit,3);
  assert.equal(otherTab.chronicle.events.herbs.trail.length,1);
});

test('lối tĩnh tu sau khi giữ cây mở màn hình tập trung đang có',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'),{seconds:900});
  const current=read(saved.storage);
  const herbs=apply(current,{type:'exploreDiscover',id:'herbs'}).state;
  const kept=apply(herbs,{type:'encounterChoose',id:'herbs',node:'dew',choice:'protect',site:'forest'}).state;
  write(saved.storage,kept);
  const ui=await mount(saved.storage);
  ui.tick(4);ui.key('e');
  assert.match(ui.query('.trail-atlas').textContent,/hõm đất kín gió/);
  assert.doesNotMatch(ui.query('.trail-atlas').textContent,/Hõm Tĩnh Vân/);
  ui.click('[data-target="explore"]');ui.tick(3);approachSpot(ui,'quiet','touch');
  await settle();
  assert.match(ui.dialog.textContent,/Hõm Tĩnh Vân/);
  ui.click('[data-action="explore-focus"]');
  assert.equal(ui.dialog.open,false);
  assert.ok(ui.panel.querySelector('form[data-form="focus"]'));
  assert.match(ui.panel.textContent,/Về lối dạo/);
  assert.ok(ui.query('[data-explore-canvas]'));
  assert.ok(read(saved.storage).chronicle.places.quiet);
});


test('Sổ hành trình, Tập trung và bản đồ phủ trên lối dạo rồi trả lại điều khiển',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  const ui=await mount(saved.storage);
  ui.tick(4);ui.key('e');
  assert.match(ui.query('.grove-danger').textContent,/Khu giao chiến/);
  assert.ok(ui.query('[data-action="grove-enter"]').disabled);
  ui.click('[data-target="explore"]');ui.tick(3);
  assert.match(ui.query('[data-trail-vitals]').textContent,/Lữ khách thử.*Phàm Nhân/);
  assert.equal(ui.query('[data-trail-vitals] progress').getAttribute('aria-label'),'Sinh mệnh');
  assert.equal(ui.queryAll('.walk-atlas .atlas-sign.found').length,0);
  clickTrail(ui,trailWaypoints.fork);ui.tick(115);
  const junction=trailPosition(ui);
  assert.ok(metric(junction,trailWaypoints.fork)<2);
  const canvas=ui.query('[data-explore-canvas]');
  for(const [target,selector] of [['tasks','.journey-page'],['focus','[data-form="focus"]']]){
    ui.click('.trail-dock [data-target="'+target+'"]');
    assert.equal(ui.panel.open,true);
    assert.ok(ui.panel.querySelector(selector));
    if(target==='tasks'){
      ui.click('#village-panel [data-action="add"]');
      const title=ui.query('#dialog [name="title"]');
      title.value='Việc ghi từ lối dạo';
      ui.dispatch(ui.query('#dialog form'),'submit');
      await settle();
      expectJourney(ui,title.value);
    }else{
      ui.dispatch(ui.panel.querySelector('form[data-form="focus"]'),'submit');
      await settle();
      assert.equal(read(saved.storage).timer?.phase,'focus');
      assert.ok(ui.panel.querySelector('#clock'));
    }
    ui.key('w');ui.tick(20);ui.release('w');
    assert.deepEqual(trailPosition(ui),junction);
    ui.click('#village-panel [data-action="close-world"]');
    await settle();
    assert.equal(ui.query('[data-explore-canvas]'),canvas);
  }
  ui.click('[data-action="trail-atlas"]');
  assert.ok(ui.dialog.querySelector('.trail-atlas [data-explore-position]'));
  assert.doesNotMatch(ui.dialog.textContent,/Di tích bia vô danh|Vạt Linh Thảo/);
  ui.click('#dialog [data-action="close"]');
  clickTrail(ui,trailWaypoints.stele);
  ui.tick(14);
  ui.key('s');ui.tick(6);ui.release('s');
  const stopped=trailPosition(ui);
  assert.ok(walkableTrail(stopped));
  ui.tick(60);
  assert.deepEqual(trailPosition(ui),stopped);
});

test('Thiên Địa Ký dẫn từ sổ của An tới phiến đá và truyền thừa phi chiến đấu',async()=>{
  const saved=fixture(places.find(place=>place.id==='elder'),{seconds:900});
  let prior=read(saved.storage);
  const chooseOld=(id,node,choice,site='forest')=>{prior=apply(prior,{type:'encounterChoose',id,node,choice,site}).state;};
  prior=apply(prior,{type:'exploreDiscover',id:'stream'}).state;
  chooseOld('stream','bank','ask');
  prior=apply(prior,{type:'exploreDiscover',id:'stele'}).state;
  chooseOld('stele','inscription','study');
  prior=apply(prior,{type:'exploreDiscover',id:'herbs'}).state;
  chooseOld('herbs','dew','harvest');
  write(saved.storage,prior);
  const ui=await mount(saved.storage);
  ui.tick(5);
  ui.click('.hud-dock [data-target="log"]');
  assert.match(ui.query('.chronicle').textContent,/Đang theo dấu.*Đưa ghi chép/);
  assert.match(ui.query('.chronicle').textContent,/Lời ước chia nước/);
  ui.click('.panel [data-target="home"]');
  ui.tick(5);ui.key('e');
  await settle();
  ui.click('#dialog [data-action="resident-event"][data-id="inheritance"]');
  await settle();
  assert.match(ui.dialog.textContent,/Truyền thừa của Người giữ nước/);
  ui.click('#dialog [data-move="correlate"]');
  await settle();
  assert.match(ui.dialog.textContent,/Chỗ ba rãnh gặp nhau/);
  ui.click('#dialog [data-action="close"]');
  ui.click('.hud-dock [data-target="map"]');
  assert.match(ui.query('.trail-atlas').textContent,/phiến đá thấp/);
  ui.click('[data-target="explore"]');ui.tick(4);
  approachSpot(ui,'sluice','touch');
  await settle();
  assert.match(ui.dialog.textContent,/Nước lướt qua ba rãnh/);
  assert.ok(ui.dialog.querySelector('[data-action="grove-inheritance"]').disabled);
  ui.click('#dialog [data-move="read"]');
  await settle();
  ui.click('#dialog [data-move="release"]');
  await settle();
  assert.match(ui.dialog.textContent,/Đã lĩnh ngộ Thủy Tức.*1,80 giây/);
  ui.click('#dialog [data-action="close"]');
  ui.click('.trail-dock [data-target="log"]');
  assert.match(ui.panel.textContent,/Truyền thừa đã nhận.*Thủy Tức/);
  const result=read(saved.storage);
  assert.equal(result.chronicle.events.inheritance.node,'steward');
  assert.deepEqual(result.grants,prior.grants);
});

test('lượt thử sức mở ngay từ phiến đá và khi rời bãi trở về đúng chỗ',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'),{seconds:900});
  let s=read(saved.storage);
  const send=action=>{s=apply(s,action).state;};
  const pick=(id,node,choice,site='forest')=>send({type:'encounterChoose',id,node,choice,site});
  send({type:'complete',id:s.tasks[0].id});
  send({type:'equip',id:'sword'});
  send({type:'exploreDiscover',id:'stream'});
  pick('stream','bank','guide');
  send({type:'exploreDiscover',id:'stele'});
  pick('stele','inscription','study');
  send({type:'encounterOpen',id:'inheritance',site:'elder'});
  pick('inheritance','council','correlate','elder');
  write(saved.storage,s);
  const ui=await mount(saved.storage);
  ui.tick(4);ui.key('e');ui.click('[data-target="explore"]');ui.tick(4);
  approachSpot(ui,'sluice');
  await settle();
  const before=trailPosition(ui);
  ui.click('#dialog [data-action="grove-inheritance"]');
  await settle();
  ui.tick(12);
  assert.equal(ui.dialog.open,false);
  assert.match(ui.query('#grove-heading').textContent,/Thanh Lang Tinh Anh/);
  assert.equal(read(saved.storage).groveBattle.kind,'elite');
  assert.ok(ui.query('[data-grove-target="elite"]'));
  assert.match(ui.query('[data-grove-back]').textContent,/phiến đá/);
  ui.click('[data-grove-back]');
  await settle();
  ui.tick(4);
  assert.deepEqual(trailPosition(ui),before);
  assert.equal(read(saved.storage).groveBattle,undefined);
  ui.key('e');
  await settle();
  assert.match(ui.dialog.textContent,/Nước lướt qua ba rãnh/);
  assert.ok(ui.dialog.querySelector('[data-move="read"]'));
  assert.ok(ui.dialog.querySelector('[data-move="prove"]').disabled);
});

test('HUD bãi trúc cập nhật võ học và Q trả quyền điều khiển thủ công',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  let s=read(saved.storage);
  s=apply(s,{type:'complete',id:s.tasks[0].id}).state;
  s=apply(s,{type:'equip',id:'sword'}).state;
  write(saved.storage,s);
  const ui=await mount(saved.storage);
  ui.tick(6);ui.key('e');
  ui.click('[data-action="grove-enter"]');
  await settle();
  ui.tick(3);
  assert.ok(ui.query('.grove-combat .arena-skills'));
  assert.equal(ui.queryAll('.arena-slot').length,7);
  assert.ok(ui.query('[data-grove-hp]'));
  assert.ok(ui.query('[data-grove-spirit-bar]'));
  const wolf=ui.query('[data-grove-target="wolf"]');
  assert.match(wolf.textContent,/Thanh Lang.*Thường · Cấp 1/);
  assert.equal(wolf.querySelector('[data-grove-foe-health]').textContent,'25 / 25 HP');
  ui.click('[data-grove-auto]');
  assert.equal(ui.query('[data-grove-auto]').getAttribute('aria-pressed'),'true');
  ui.key('q');
  assert.equal(ui.query('[data-grove-auto]').getAttribute('aria-pressed'),'false');
  ui.tick(3);
  assert.ok(ui.query('[data-grove-target][aria-pressed="true"]'));
  ui.key('1');ui.tick(3);
  const attack=ui.query('[data-grove-skill="strike"]');
  assert.equal(attack.dataset.firing,'true');
  assert.notEqual(attack.style.getPropertyValue('--cool'),'0%');
});

test('cấp 1 chưa trang bị kiếm có thể luyện Kiếm Khí và rời bãi với toàn bộ linh lực thật',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  const before=read(saved.storage);
  const ui=await mount(saved.storage);
  ui.tick(5);ui.key('e');
  ui.click('[data-action="grove-practice"]');
  await settle();ui.tick(3);
  assert.match(ui.query('#grove-heading').textContent,/Luyện tập/);
  assert.equal(ui.query('[data-grove-spirit]').textContent,'10');
  ui.key('2');ui.tick(8);
  assert.equal(ui.query('[data-grove-spirit]').textContent,'8');
  assert.equal(read(saved.storage).spent,before.spent);
  ui.click('[data-grove-back]');
  await settle();
  const after=read(saved.storage);
  assert.ok(ui.query('[data-action="grove-practice"]'));
  assert.deepEqual(after.grants,before.grants);
  assert.deepEqual(after.equipped,before.equipped);
});

test('học công pháp từ Người giữ đèn, khai mạch và tải lại hồ sơ 0.3.8',async()=>{
  const saved=fixture(places.find(place=>place.id==='shrine'));
  let state=read(saved.storage);
  const act=(type,options={})=>state=apply(state,{type,...options}).state;
  for(let i=0;i<4;i++){
    act('add',{data:{title:'Việc thử '+i,field:'Học tập',period:'once',priority:'Vừa',difficulty:2}});
    act('complete',{id:state.tasks.at(-1).id});
  }
  act('equip',{id:'sword'});
  act('martialLearn',{id:'leaf'});
  act('martialSlot',{slot:1,id:'leaf'});
  act('realmBreakthrough',{insight:'harmony'});
  act('edit',{id:state.tasks[0].id,data:{...state.tasks[0],difficulty:2}});
  delete state.realm.stage;
  write(saved.storage,state);
  const old=saved.storage.getItem(SAVE_KEY);
  const ui=await mount(saved.storage);
  ui.tick(6);ui.key('e');await settle();
  ui.click('[data-action="dao-visit"][data-target="shrine"]');await settle();
  assert.match(ui.panel.textContent,/Dẫn Khí Quyết/);
  ui.click('[data-action="daoLearn"][data-id="guide"]');await settle();
  ui.click('[data-action="daoSet"][data-id="guide"]');await settle();
  assert.equal(ui.query('[data-method="guide"]').dataset.active,'true');
  ui.click('[data-action="close-world"]');await settle();
  ui.click('.hud-dock [data-target="tasks"]');
  ui.click('[data-action="complete"][data-id="'+state.tasks[0].id+'"]');await settle();
  ui.click('[data-action="close-world"]');await settle();
  ui.click('.hud-dock [data-action="character"]');
  ui.click('[data-action="profile-tab"][data-id="realm"]');
  ui.click('[data-action="realm-visit"]');await settle();
  ui.click('[data-action="realmTrace"]');await settle();
  ui.click('#dialog [data-action="close"]');await settle();
  ui.click('.hud-dock [data-action="character"]');
  ui.click('[data-action="profile-tab"][data-id="realm"]');
  ui.click('[data-action="realm-stage-visit"]');await settle();
  assert.match(ui.dialog.textContent,/Khai Mạch · Trung kỳ/);
  const advance=ui.query('[data-action="realmAdvance"]');
  assert.equal(advance.disabled,false);
  ui.dispatch(advance,'click');ui.dispatch(advance,'click');await settle();ui.tick(8);
  assert.match(ui.query('.realm-reel')?.textContent??'',/KHAI MẠCH/);
  ui.click('[data-action="realm-skip"]');
  assert.match(ui.query('.hud-profile').textContent,/Trung kỳ/);
  const reloaded=await mount(saved.storage);
  assert.match(reloaded.query('.hud-profile').textContent,/Trung kỳ/);
  const latest=read(saved.storage);
  assert.equal(latest.realm.stage,1);
  assert.equal(latest.equipped.weapon,'sword');
  assert.equal(latest.martial.slots[1],'leaf');
  assert.equal(latest.log.filter(entry=>entry.message.startsWith('Khai Mạch')).length,1);
  assert.equal(saved.storage.getItem(PRE_DAO_BACKUP),old);
});

test('lượt luyện ghi dấu Hộ Thể khi hấp thụ sát thương rồi thắng, giữ linh lực thật',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  let state=read(saved.storage);
  state=apply(state,{type:'complete',id:state.tasks[0].id}).state;
  state=apply(state,{type:'equip',id:'sword'}).state;
  state=apply(state,{type:'martialAuto',mode:'defense',allowed:['ward']}).state;
  write(saved.storage,state);
  const ui=await mount(saved.storage);
  ui.tick(6);ui.key('e');ui.click('[data-action="grove-practice"]');await settle();
  ui.tick(5);ui.click('[data-grove-auto]');
  ui.tick(260);await settle();
  assert.match(ui.query('.grove-combat').textContent,/Bãi trúc đã yên/);
  const after=read(saved.storage);
  assert.equal(after.dao?.practice.ward?.length,1);
  assert.equal(after.spent,state.spent);
  assert.deepEqual(after.grants,state.grants);
});

test('đọc dấu kiếm trên lối dạo, bật Kiếm đạo, thử cả ba đạo và giữ nguyên bản lưu qua tải lại',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'),{seconds:600});
  let state=read(saved.storage);
  state=apply(state,{type:'complete',id:state.tasks[0].id}).state;
  state=apply(state,{type:'equip',id:'sword'}).state;
  write(saved.storage,state);
  const ui=await mount(saved.storage);
  ui.tick(5);ui.key('e');
  ui.click('[data-target="explore"]');ui.tick(5);
  approachSpot(ui,'bladecliff');
  await settle();
  ui.click('#dialog [data-move="copy"]');await settle();
  ui.click('#dialog [data-move="learn"]');await settle();
  ui.click('#dialog [data-action="path-lesson"]');
  assert.match(ui.dialog.textContent,/Nét cuối dừng ngay trước vệt rêu/);
  const beforeLesson=saved.storage.getItem(SAVE_KEY);
  const nearBlade=trailPosition(ui);
  ui.click('#dialog [data-action="path-lesson-trial"]');
  ui.tick(8);
  assert.equal(ui.query('[data-grove-lesson-count]').textContent,'0 / 7');
  assert.deepEqual([...ui.queryAll('[data-grove-skill]')].map(skill=>skill.dataset.groveSkill),['strike','gale','leaf','dash','flash']);
  const forbidden=ui.key('7');
  assert.equal(forbidden.defaultPrevented,false);
  ui.click('[data-grove-target="wolf"]');
  ui.click('[data-grove-skill="gale"]');
  assert.equal(ui.query('[data-grove-lesson-count]').textContent,'0 / 7');
  ui.tick(38);
  assert.equal(ui.query('[data-sword-exercise="sword-gale"]').dataset.passed,'true');
  assert.equal(ui.query('[data-grove-lesson-count]').textContent,'1 / 7');
  ui.click('.arena-utility [data-grove-back]');await settle();
  assert.equal(saved.storage.getItem(SAVE_KEY),beforeLesson);
  assert.deepEqual(trailPosition(ui),nearBlade);
  ui.click('#dialog [data-action="pathLearn"]');await settle();
  assert.match(ui.panel.textContent,/Vấn Đạo.*Kiếm Thế/);
  ui.click('[data-action="sword-robe-preview"]');
  assert.match(ui.query('.character-figure').getAttribute('src'),/assets\/sword\/teal-idle\.webp/);
  ui.click('[data-action="profile-apply"]');await settle();
  assert.equal(read(saved.storage).profile.outfit,'swordrobe');
  ui.click('[data-action="profile-tab"][data-id="paths"]');
  ui.click('[data-action="pathSet"][data-id="sword"]');await settle();
  const beforePosition=trailPosition(ui);
  const raw=saved.storage.getItem(SAVE_KEY);
  for(const [id,name] of [['sword','Kiếm đạo'],['spell','Pháp đạo'],['body','Thể đạo']]){
    ui.click('[data-action="path-preview"][data-id="'+id+'"]');
    ui.click('[data-action="path-trial"][data-id="'+id+'"]');
    ui.tick(10);
    assert.equal(ui.query('.arena-player h1').textContent,'Thử '+name);
    assert.equal(ui.query('[data-grove-spirit]').textContent,'12');
    ui.click('[data-grove-skill="gale"]');
    ui.tick(34);
    assert.equal(ui.query('[data-grove-spirit]').textContent,'10');
    ui.click('[data-grove-auto]');
    ui.tick(280);await settle();
    assert.match(ui.query('[data-grove-result]').textContent,/Lượt thử đã kết thúc/);
    ui.click('[data-grove-result] [data-grove-back]');await settle();
    assert.ok(ui.panel.open);
    assert.equal(ui.query('[data-action="path-preview"][aria-pressed="true"]').dataset.id,id);
    assert.deepEqual(trailPosition(ui),beforePosition);
    assert.equal(saved.storage.getItem(SAVE_KEY),raw);
  }
  const reloaded=await mount(saved.storage);
  reloaded.click('.hud-dock [data-action="character"]');
  reloaded.click('[data-action="profile-tab"][data-id="paths"]');
  assert.match(reloaded.panel.textContent,/Kiếm đạoChủ tu/);
  assert.equal(read(saved.storage).paths.active,'sword');
  assert.equal(saved.storage.getItem(SAVE_KEY),raw);
});

test('Dấu mạch và đối thoại tại lò rèn tiếp nối thành bài lĩnh ngộ Pháp đạo và Thể đạo',async()=>{
  const saved=fixture(places.find(place=>place.id==='forge'));
  let state=read(saved.storage);
  const act=(type,options={})=>state=apply(state,{type,...options}).state;
  for(let i=0;i<4;i++){
    act('add',{data:{title:'Việc thử '+i,field:'Học tập',period:'once',priority:'Vừa',difficulty:2}});
    act('complete',{id:state.tasks.at(-1).id});
  }
  act('equip',{id:'sword'});
  act('realmBreakthrough',{insight:'harmony'});
  act('groveEnter',{kind:'patrol'});
  const fight=state.groveBattle.id;
  for(const enemy of ['wolf','wraith'])act('groveDefeat',{id:fight,enemy});
  act('groveLeave',{id:fight});
  write(saved.storage,state);
  const ui=await mount(saved.storage);
  ui.tick(5);ui.key('e');await settle();
  assert.equal(ui.query('[data-action="path-lesson"]'),null);
  ui.click('[data-action="dao-visit"][data-target="forge"]');await settle();
  ui.click('[data-action="daoLearn"][data-id="iron"]');await settle();
  ui.click('[data-action="close-world"]');await settle();
  ui.tick(5);ui.key('e');
  ui.click('[data-action="path-lesson"][data-id="body"]');
  assert.match(ui.dialog.textContent,/Đào gõ búa xuống đe/);
  ui.click('[data-action="pathLearn"]');await settle();
  ui.click('[data-action="pathSet"][data-id="body"]');await settle();
  ui.click('[data-action="profile-tab"][data-id="realm"]');
  ui.click('[data-action="realm-visit"]');
  ui.click('[data-action="realmTrace"]');await settle();
  ui.click('[data-action="path-lesson"][data-id="spell"]');
  assert.match(ui.dialog.textContent,/Sương giữ đường/);
  ui.click('[data-action="pathLearn"]');await settle();
  assert.match(ui.query('.path-comparison').textContent,/Ngừng Hộ Thể Phản Kích. Kích hoạt Cộng Hưởng Băng Lôi/);
  ui.click('[data-action="pathSet"][data-id="spell"]');await settle();
  const latest=read(saved.storage);
  assert.deepEqual(latest.paths,{learned:['body','spell'],active:'spell'});
  assert.equal(latest.equipped.weapon,'sword');
  assert.ok(latest.dao.learned.includes('iron'));
  const reloaded=await mount(saved.storage);
  reloaded.click('.hud-dock [data-target="map"]');
  reloaded.click('[data-action="grove-enter"]');await settle();reloaded.tick(4);
  assert.equal(reloaded.query('.grove-combat').dataset.art,'ready');
  assert.equal(reloaded.query('[data-grove-path]').dataset.track,'spell');
  reloaded.click('.arena-utility [data-grove-back]');await settle();
  assert.ok(reloaded.query('.village-canvas'));
  assert.equal(read(saved.storage).paths.active,'spell');
});

test('bãi trúc chờ nền và sprite, thử lại lỗi tải rồi mới mở các lệnh chiến đấu',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  const ground='/assets/grove/arena.webp',wolf='/assets/grove/wolf-life.webp',wraith='/assets/grove/wraith-life.webp';
  imageStates.set(ground,'loading');
  imageStates.set(wolf,'loading');
  try{
    const ui=await mount(saved.storage);
    ui.click('.hud-dock [data-action="character"]');
    ui.click('[data-action="profile-tab"][data-id="paths"]');
    ui.click('[data-action="path-trial"][data-id="sword"]');
    const arena=ui.query('.grove-combat');
    ui.tick(20);
    assert.equal(arena.dataset.art,'loading');
    assert.equal(ui.query('[data-grove-canvas]').getAttribute('aria-busy'),'true');
    assert.ok(!ui.painted.includes(ground));
    ui.click('[data-grove-skill="gale"]');
    ui.click('[data-grove-auto]');
    ui.tick(50);
    assert.equal(ui.query('[data-grove-spirit]').textContent,'12');
    assert.equal(ui.query('[data-grove-auto]').getAttribute('aria-pressed'),'false');
    imageStates.delete(ground);
    imageStates.set(wolf,'failed');
    ui.tick();
    assert.equal(arena.dataset.art,'failed');
    assert.equal(ui.query('[data-grove-retry]').hidden,false);
    ui.click('[data-grove-retry]');
    ui.tick(3);
    assert.equal(arena.dataset.art,'ready');
    assert.equal(ui.query('[data-grove-canvas]').hasAttribute('aria-busy'),false);
    const layer=(file)=>ui.painted.indexOf(file);
    assert.ok(layer(ground)>=0);
    for(const image of [wolf,wraith,'/assets/world/rock.webp','/assets/world/bamboo.webp']){
      assert.ok(layer(image)>layer(ground),image+' được vẽ sau lớp nền');
    }
    ui.click('[data-grove-skill="gale"]');
    ui.tick(20);
    assert.equal(ui.query('[data-grove-spirit]').textContent,'10');
  }finally{
    imageStates.clear();
  }
});

test('cả bốn quái dùng cùng nền và sprite trong trận chính và Thử đạo',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  let state=read(saved.storage),sequence=0;
  const act=(type,options={})=>state=apply(state,{type,...options},new Date(),()=>String(++sequence)).state;
  act('complete',{id:state.tasks[0].id});
  act('equip',{id:'sword'});
  for(const [kind,foes] of [['patrol',['wolf','wraith']],['elite',['elite']]]){
    act('groveEnter',{kind});
    const {id}=state.groveBattle;
    for(const enemy of foes)act('groveDefeat',{id,enemy});
    act('groveLeave',{id});
  }
  write(saved.storage,state);
  const cases=[['patrol','sword',['wolf-life','wraith-life']],['elite','spell',['elite-stride']],['king','body',['king-stride']]];
  const actual=await mount(saved.storage);
  for(const [kind,,sprites] of cases){
    actual.tick(5);actual.key('e');
    actual.click(kind==='patrol'?'[data-action="grove-enter"]':'[data-action="grove-challenge"][data-id="'+kind+'"]');
    await settle();actual.tick(2);
    assert.equal(actual.query('.grove-combat').dataset.art,'ready');
    assert.ok(actual.painted.includes('/assets/grove/arena.webp'));
    for(const sprite of sprites)assert.ok(actual.painted.includes('/assets/grove/'+sprite+'.webp'));
    actual.click('.arena-utility [data-grove-back]');await settle();
    assert.ok(actual.query('.village-canvas'));
  }
  const raw=saved.storage.getItem(SAVE_KEY),trial=await mount(saved.storage);
  trial.click('.hud-dock [data-action="character"]');
  trial.click('[data-action="profile-tab"][data-id="paths"]');
  for(const [kind,path,sprites] of cases){
    trial.click('[data-action="path-preview"][data-id="'+path+'"]');
    const select=trial.query('[data-path-arena]');
    Object.defineProperty(select,'value',{value:kind});
    trial.dispatch(select,'change');
    trial.click('[data-action="path-trial"][data-id="'+path+'"]');trial.tick(2);
    assert.equal(trial.query('.arena-foes').dataset.arenaKind,kind);
    assert.ok(trial.painted.includes('/assets/grove/arena.webp'));
    for(const sprite of sprites)assert.ok(trial.painted.includes('/assets/grove/'+sprite+'.webp'));
    trial.click('.arena-utility [data-grove-back]');await settle();
    assert.equal(trial.query('[data-path-arena] option[selected]').value,kind);
    assert.equal(saved.storage.getItem(SAVE_KEY),raw);
  }
});

test('Pháp đạo hiện nhãn Choáng Băng Lôi khi cặp võ học trúng Tinh Anh',async()=>{
  const saved=fixture(places.find(place=>place.id==='gate'));
  const raw=saved.storage.getItem(SAVE_KEY);
  const ui=await mount(saved.storage);
  ui.click('.hud-dock [data-action="character"]');
  ui.click('[data-action="profile-tab"][data-id="paths"]');
  ui.click('[data-action="path-preview"][data-id="spell"]');
  const select=ui.query('[data-path-arena]');
  Object.defineProperty(select,'value',{value:'elite'});
  ui.dispatch(select,'change');
  ui.click('[data-action="path-trial"][data-id="spell"]');
  ui.tick(3);
  ui.click('[data-grove-target="elite"]');
  ui.click('[data-grove-skill="frost"]');
  ui.tick(20);
  const slow=ui.query('[data-grove-target="elite"] [data-grove-effect="slow"]');
  assert.equal(slow.hidden,false);
  ui.click('[data-grove-skill="thunder"]');
  ui.tick(14);
  const stun=ui.query('[data-grove-target="elite"] [data-grove-effect="stun"]');
  assert.equal(slow.hidden,true);
  assert.equal(stun.hidden,false);
  assert.match(stun.textContent,/Choáng Băng Lôi/);
  assert.match(ui.query('[data-grove-status]').textContent,/Cộng Hưởng Băng Lôi/);
  assert.equal(ui.query('[data-grove-spirit]').textContent,'7');
  assert.equal(saved.storage.getItem(SAVE_KEY),raw);
});

test('vùng chạm điểm mốc làng tối thiểu 44px cho phép chạm lệch 19px vẫn đi tới điểm tương tác',async()=>{
  const saved=fixture({x:9.0,y:11.6});
  const ui=await mount(saved.storage);
  ui.tick(3);
  assert.equal(ui.query('[data-world-interact]').hidden,true);
  const canvas=ui.query('.village-canvas');
  const idx=places.findIndex(place=>place.id==='board');
  const dot=ui.dot(idx);
  assert.ok(dot,'Đã vẽ chấm điểm mốc Bảng nhiệm vụ');
  ui.dispatch(canvas,'click',{clientX:dot.clientX+25,clientY:dot.clientY+25,button:0});
  ui.tick(6);
  assert.equal(ui.query('#village-panel').open,false,'Chạm lệch 25px ngoài khung 44px không mở Bảng nhiệm vụ');
  assert.equal(ui.query('[data-world-interact]').hidden,true);
  const currentDot=ui.dot(idx);
  assert.ok(currentDot);
  ui.dispatch(canvas,'click',{clientX:currentDot.clientX+19,clientY:currentDot.clientY+19,button:0});
  for(let i=0;i<240&&!ui.query('#village-panel').open;i++)ui.tick(1);
  assert.equal(ui.query('#village-panel').open,true);
  assert.equal(ui.query('#village-panel').dataset.panel,'tasks');
});

test('cảnh báo tải lại tranh làng hiện khi ảnh cảnh quan hoặc nhân vật lỗi và ẩn sau khi bấm Tải lại ảnh',async()=>{
  const art='/assets/cinematic/teal-idle.webp';
  const saved=fixture({x:10.5,y:10.5});
  imageStates.set(art,'failed');
  try{
    const ui=await mount(saved.storage);
    ui.tick(2);
    const alert=ui.query('[data-world-art-alert]');
    assert.ok(alert,'Có thanh cảnh báo tải lại ảnh làng');
    assert.equal(alert.hidden,false,'Hiện cảnh báo khi ảnh nhân vật làng không tải được');
    imageStates.delete(art);
    ui.click('[data-world-retry]');
    ui.tick(2);
    assert.equal(alert.hidden,true,'Ẩn cảnh báo sau khi bấm Tải lại ảnh và ảnh đã sẵn sàng');
  }finally{
    imageStates.delete(art);
  }
});

test('cảnh báo tải lại tranh Lối dạo hiện khi ảnh nền lỗi và ẩn sau khi bấm Tải lại ảnh',async()=>{
  const art='/assets/grove/trail.webp';
  const saved=fixture({x:10.5,y:10.5});
  imageStates.set(art,'failed');
  try{
    const ui=await mount(saved.storage);
    ui.tick(2);
    ui.click('.hud-dock [data-target="map"]');
    ui.click('[data-target="explore"]');
    ui.tick(2);
    const alert=ui.query('[data-trail-art-alert]');
    assert.ok(alert,'Có thanh cảnh báo tải lại ảnh Lối dạo');
    assert.equal(alert.hidden,false,'Hiện cảnh báo khi ảnh nền Lối dạo không tải được');
    imageStates.delete(art);
    ui.click('[data-trail-retry]');
    ui.tick(2);
    assert.equal(alert.hidden,true,'Ẩn cảnh báo Lối dạo sau khi bấm Tải lại ảnh');
  }finally{
    imageStates.delete(art);
  }
});
