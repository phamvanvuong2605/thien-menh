// Đo mức chuyển động (độ "bận mắt") của từng phần tử sống trong Lab 03. Dùng: node tools/measure-motion.mjs
import {serve,browser,openLab} from './capture.mjs';
import {writeFile} from 'node:fs/promises';
const {srv,base}=await serve();const b=await browser();const {page,errors}=await openLab(b,base,'/labs/03-moi-truong/',{w:1600,h:900});
const res=await page.evaluate(()=>{const K=['fog','shaft','dust','water','grass','rope','birds','thachTam','lacNhi','stones'];
  const all=Object.fromEntries(K.map(k=>[k,true])),none=Object.fromEntries(K.map(k=>[k,false]));
  const M=(c)=>[window.LAB.motion(c,.1,30),window.LAB.motion(c,1,8)];const out={tatCa:M(all),khongGi:M(none)};
  for(const k of K){out['chi_'+k]=M({...none,[k]:true});}return out;});
await page.evaluate(()=>window.LAB.at(window.LAB.clock.t+.1));await page.screenshot({path:new URL('../evidence/',import.meta.url).pathname+'lab03/khong-gi.png'}).catch(()=>{});
console.log(JSON.stringify({res,errors},null,1));await writeFile(new URL('../evidence/',import.meta.url).pathname+'lab03-motion.json',JSON.stringify(res,null,1));
await b.close();srv.close();
