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
  const tick=count=>{
    for(let i=0;i<count;i++){
      now+=1000/60;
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
  unmount();
  assert.equal(pending.size,0);
});
