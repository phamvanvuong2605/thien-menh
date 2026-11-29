import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {parseHTML} from 'linkedom';
import {mountCombatSandbox} from '../ui/grove/sandbox.js';

test('trang bãi thử chuyển đối chứng, chạy mẫu và xem cập nhật HP mà không đụng bản lưu',()=>{
  const {document,window}=parseHTML(readFileSync(new URL('../combat-sandbox.html',import.meta.url),'utf8'));
  const root=document.querySelector('#sandbox'),canvas=root.querySelector('canvas');
  const gradient={addColorStop(){}};
  const brushes=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},
    {get:(target,key)=>Reflect.get(target,key)??(()=>{})});
  canvas.getContext=()=>brushes;
  canvas.getBoundingClientRect=()=>({left:0,top:0,width:980,height:592});
  Object.defineProperties(canvas,{clientWidth:{value:980},clientHeight:{value:592}});
  const create=document.createElement.bind(document);
  document.createElement=name=>{
    const node=create(name);
    if(name==='canvas')node.getContext=()=>brushes;
    return node;
  };
  let id=0,now=0;
  const pending=new Map();
  Object.assign(globalThis,{
    window,document,ResizeObserver:class{observe(){}disconnect(){}},
    Image:class{complete=true;naturalWidth=3200;naturalHeight=989;},
    localStorage:{getItem(){throw Error('Đã đọc bản lưu');},setItem(){throw Error('Đã sửa bản lưu');}},
    requestAnimationFrame:fn=>{pending.set(++id,fn);return id;},
    cancelAnimationFrame:token=>pending.delete(token)
  });
  window.matchMedia=()=>({matches:false});
  const unmount=mountCombatSandbox(root);
  const click=selector=>root.querySelector(selector).dispatchEvent(new window.Event('click',{bubbles:true}));
  assert.equal(root.querySelector('[data-version="polished"]').getAttribute('aria-pressed'),'true');
  const tick=(count,frameMs=1000/60)=>{
    for(let i=0;i<count;i++){
      now+=frameMs;
      for(const [key,fn] of [...pending]){pending.delete(key);fn(now);}
    }
  };
  click('[data-version="old"]');
  assert.equal(root.querySelector('[data-version="old"]').getAttribute('aria-pressed'),'true');
  click('[data-control="demo"]');
  tick(240);
  assert.match(root.querySelector('[data-status]').textContent,/Đã hạ đối thủ/);
  assert.equal(root.querySelector('[data-enemy-health]').textContent,'0 / 25');
  click('[data-version="previous"]');
  assert.equal(root.querySelector('[data-enemy-health]').textContent,'25 / 25');
  click('[data-version="new"]');
  assert.equal(root.querySelector('[data-enemy-health]').textContent,'28 / 28');
  assert.equal(root.querySelector('[data-status]').hidden,true);
  const key=new window.Event('keydown',{bubbles:true,cancelable:true});
  key.key='1';
  window.dispatchEvent(key);
  tick(12);
  assert.match(root.querySelector('[data-skill="strike"] kbd').textContent,/ s$/);
  click('[data-control="overview"]');
  assert.equal(root.querySelector('[data-control="overview"]').getAttribute('aria-pressed'),'true');
  const scenario=root.querySelector('[data-scenario]');
  const option=scenario.querySelector('option[value="wraith"]');
  for(const item of scenario.options)item.toggleAttribute('selected',item===option);
  scenario.dispatchEvent(new window.Event('change',{bubbles:true}));
  assert.equal(root.querySelector('[data-enemy-name]').textContent,'Trúc Lâm Yêu');
  assert.equal(root.querySelector('[data-enemy-health]').textContent,'43 / 43');

  click('[data-version="stable"]');
  assert.equal(root.querySelector('[data-version="stable"]').getAttribute('aria-pressed'),'true');
  click('[data-version="polished"]');
  for(const item of scenario.options)item.toggleAttribute('selected',item.value==='course');
  scenario.dispatchEvent(new window.Event('change',{bubbles:true}));
  click('[data-control="debug"]');
  assert.equal(root.querySelector('[data-movement-panel]').hidden,false);
  const send=(target,type,values={})=>target.dispatchEvent(Object.assign(new window.Event(type,{bubbles:true,cancelable:true}),values));
  const physical=(type,key,value,repeat=false)=>send(window,type,{key,code:value,repeat});
  const read=()=>root.querySelector('[data-movement-readout]').textContent;
  const point=()=>read().match(/Tọa độ mô phỏng: \(([^)]+)\)/)?.[1];
  const scale=592/824,left=(980-1280*scale)/2;
  const mouse=()=>send(canvas,'pointerdown',{button:0,pointerId:12,clientX:left+749*scale,clientY:544*scale});

  tick(12);
  mouse();
  tick(12);
  assert.match(read(),/Nguồn: Chuột\/chạm đất/);
  physical('keydown','a','KeyA');
  physical('keyup','a','KeyA');
  tick(12);
  assert.match(read(),/Nguồn: Dừng/);
  const afterTap=point();
  tick(12);
  assert.equal(point(),afterTap);

  physical('keydown','w','KeyW');
  physical('keydown','a','KeyA');
  tick(12);
  assert.match(read(),/KeyW, KeyA/);
  assert.match(read(),/Lệnh: \(-0.71, -0.71\)/);
  physical('keyup','a','KeyA');
  tick(12);
  assert.match(read(),/Lệnh: \(0.00, -1.00\)/);
  send(document.body,'pointerdown',{button:0,pointerId:71});
  tick(12);
  assert.match(read(),/Nguồn: Dừng/);
  const afterOutside=point();
  physical('keydown','w','KeyW',true);
  tick(12);
  assert.equal(point(),afterOutside);

  let hidden=false;
  Object.defineProperty(document,'hidden',{get:()=>hidden,configurable:true});
  physical('keydown','a','KeyA');
  tick(12);
  hidden=true;
  send(document,'visibilitychange');
  tick(2,375);
  hidden=false;
  send(document,'visibilitychange');
  physical('keydown','a','KeyA',true);
  tick(15);
  assert.match(read(),/Nguồn: Dừng/);
  const afterHide=point();
  tick(12);
  assert.equal(point(),afterHide);

  click('[data-control="demo"]');
  tick(12);
  assert.match(read(),/Nguồn: Chạy mẫu/);
  physical('keydown','a','KeyA');
  tick(12);
  assert.match(read(),/Nguồn: Bàn phím/);
  send(window,'blur');
  physical('keydown','a','KeyA',true);
  tick(12);
  assert.match(read(),/Nguồn: Dừng/);

  send(root.querySelector('[data-dir="left"]'),'pointerdown',{button:0,pointerId:41});
  tick(12);
  assert.match(read(),/Nguồn: Nút hướng/);
  send(window,'lostpointercapture',{pointerId:41});
  tick(12);
  assert.match(read(),/Nguồn: Dừng/);
  physical('keydown','a','KeyA');
  tick(12);
  send(canvas,'focusout',{relatedTarget:root.querySelector('[data-control="debug"]')});
  tick(12);
  assert.match(read(),/Nguồn: Dừng/);
  physical('keydown','d','KeyD');
  tick(12);
  tick(1,400);
  tick(15);
  assert.match(read(),/Nguồn: Dừng/);
  const afterGap=point();
  tick(12);
  assert.equal(point(),afterGap);
  unmount();
  assert.equal(pending.size,0);
});
