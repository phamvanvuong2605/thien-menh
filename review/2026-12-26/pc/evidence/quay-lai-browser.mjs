import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
import {serve} from '../tools/serve.js';
import {fixture,d,d3} from './quay-lai-native.mjs';
import assert from 'node:assert/strict';
import {apply} from '../dist/game/engine.js';
const key='thien-menh.s3-prospect-v1.save';
const server=serve({root:new URL('../dist/',import.meta.url).pathname,port:4416});
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try{
 for(const [width,height] of [[1366,768],[1920,1080]]){
  const {s,G,B}=fixture();
  for(const [kind,at,state] of [['exact',d,s],['shift',d3,s],['blocked',d3,apply(s,{type:'bhn-add',title:'Hẹn hôm nay',minutes:18,fixed:'16:42'},d3,()=> 'blocked-'+width).state]]){
   const context=await browser.newContext({viewport:{width,height}});
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.clock.setFixedTime(at);
   await page.addInitScript(({key,state})=>{if(!sessionStorage.getItem('fixture')){localStorage.setItem(key,JSON.stringify(state));sessionStorage.setItem('fixture','1');}},{key,state});
   await page.goto('http://127.0.0.1:4416/?view=today');
   const panel=page.locator('.bhn-return-choice');await panel.waitFor({timeout:10000});
   await panel.locator('summary').click();await panel.scrollIntoViewIfNeeded();
   const snapshot=()=>page.evaluate(key=>localStorage.getItem(key),key);
   const before=await snapshot();
   if(kind==='blocked'){
    assert((await panel.innerText()).includes('39 phút'));assert.equal(await panel.locator('[data-action="bhn-return-choice"]').count(),0);
    assert.equal(await snapshot(),before);
   }else{
    const text=await panel.innerText();
    assert(text.includes(kind==='exact'?'16:00–16:40':'16:03–16:43'));
    const button=panel.locator('[data-action="bhn-return-choice"]');
    await button.click();assert.equal(await snapshot(),before);
    await panel.locator('[name="returnConfirm"]').check();
    await panel.screenshot({path:new URL('./'+kind+'-'+width+'.png',import.meta.url).pathname});
    await button.click();await page.waitForFunction(({key,B})=>JSON.parse(localStorage.getItem(key)).chapMenh.days['2026-12-24'].blocks.some(x=>x.id===B),{key,B:B.id});
    const final=JSON.parse(await snapshot());assert.equal(final.timer,null);assert.deepEqual(final.grants,state.grants);assert.deepEqual(final.chapMenh.days['2026-12-25'],state.chapMenh.days['2026-12-25']);assert(!final.chapMenh.days['2026-12-24'].blocks.some(x=>x.id===G.id));
    await page.reload();await page.locator('.bhn-return-choice').count();assert.equal(JSON.parse(await snapshot()).chapMenh.days['2026-12-24'].blocks[0].id,B.id);
   }
   if(kind==='blocked')await panel.screenshot({path:new URL('./'+kind+'-'+width+'.png',import.meta.url).pathname});
   assert.deepEqual(errors,[]);await context.close();console.log('PASS Chromium',width,height,kind);
  }
 }
}finally{await browser.close();server.close();}
