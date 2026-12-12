// Chụp bằng chứng trong Chromium không giao diện (Playwright có sẵn): ảnh, video, thời gian vẽ WebGL so với Canvas 2D.
// LƯU Ý: trình duyệt dùng SwiftShader (GPU giả lập bằng CPU) → thời gian vẽ chỉ để SO SÁNH TƯƠNG ĐỐI, không phải hiệu năng điện thoại.
// Dùng: node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/capture.mjs
import {mkdir,writeFile,rm} from 'node:fs/promises';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
import {serve} from './serve.mjs';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const HERE=dirname(fileURLToPath(import.meta.url)),EV=resolve(HERE,'../evidence'),P='/gp01-sinh-menh/A-hoat-anh-mem/labs/';
const {srv,base}=await serve();
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];const report={errors,shots:[],timing:{}};
async function open(path,q,{w=1500,h=820}={}){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});const p=await ctx.newPage();
  p.on('console',m=>{if(m.type()==='error')errors.push(path+': '+m.text());});p.on('pageerror',e=>errors.push(path+': '+e.message));
  await p.goto(base+P+path+'?capture=1&'+q);await p.waitForFunction(()=>window.LAB&&window.LAB.at);return {p,ctx};}
async function shot(p,name){const f=join(EV,name);await mkdir(dirname(f),{recursive:true});await p.screenshot({path:f});report.shots.push(name);}
async function video(p,name,t0,t1,fps=30,step=null){const dir=join(EV,'_frames');await rm(dir,{recursive:true,force:true});await mkdir(dir,{recursive:true});let i=0;
  for(let t=t0;t<=t1+1e-9;t+=1/fps){await p.evaluate(t=>window.LAB.at(t),t);await p.screenshot({path:join(dir,String(i++).padStart(5,'0')+'.jpg'),type:'jpeg',quality:80});}
  const out=join(EV,name);spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',join(dir,'%05d.jpg'),'-vf','scale=1200:-2','-c:v','libx264','-preset','veryfast','-crf','27','-pix_fmt','yuv420p',out]);
  await rm(dir,{recursive:true,force:true});report.shots.push(name);}
// 1. Khớp nối: 5 tư thế toàn thân + cận cảnh khớp
for(const pose of ['dung','cui','xoay','nangBua','goNang']){const {p,ctx}=await open('khop-noi/',`pose=${pose}`);await p.evaluate(()=>window.LAB.at(.05));await p.evaluate(()=>{window.LAB.clock.pause();window.LAB.computeMetrics();});await shot(p,`khop-noi/${pose}.png`);await ctx.close();}
for(const [pose,focus,extra] of [['goNang','khuyu','grid'],['goNang','khuyu','skin=lbs'],['goNang','goi',''],['nangBua','vai','grid'],['cui','hong',''],['xoay','co',''],['nangBua','cotay','']]){
  const {p,ctx}=await open('khop-noi/',`pose=${pose}&focus=${focus}&${extra}`);await p.evaluate(()=>window.LAB.at(.05));await p.evaluate(()=>{window.LAB.clock.pause();window.LAB.computeMetrics();});
  await shot(p,`khop-noi/can-${pose}-${focus}${extra?'-'+extra.replace(/[=&]/g,''):''}.png`);await ctx.close();}
for(const pol of ['x','rest','live']){const {p,ctx}=await open('khop-noi/',`pose=dung&pol=${pol}&nodiff`);await p.evaluate(()=>window.LAB.at(.05));await shot(p,`khop-noi/sang-${pol}.png`);await ctx.close();}
{const {p,ctx}=await open('khop-noi/','pose=goNang&focus=khuyu&rdr=2d&nodiff');await p.evaluate(()=>window.LAB.at(.05));await shot(p,'khop-noi/canvas2d-khuyu.png');await ctx.close();}
{const {p,ctx}=await open('khop-noi/','pose=seq&nodiff&play',{w:1500,h:700});await video(p,'khop-noi/chuoi-5-tu-the.mp4',0,10.5,30);await ctx.close();}
// 2. Thời gian vẽ tương đối: WebGL2 so với Canvas 2D, cùng hình (3 ô, toàn thân, chuỗi tư thế)
for(const rdr of ['gl','2d']){const {p,ctx}=await open('khop-noi/',`pose=seq&nodiff&play&rdr=${rdr}`);
  report.timing[rdr]=await p.evaluate(()=>{const g=document.getElementById('gl').getContext('webgl2');const px=new Uint8Array(4);const T=[];const G={A:[],B:[],C:[]};
    for(let i=0;i<180;i++){const t0=performance.now();window.LAB.step(1/60);if(window.LAB.st.rdr==='gl')g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);T.push(performance.now()-t0);const m=window.LAB.geoMs();for(const k in G)G[k].push(m[k].draw);}
    const med=a=>{const s=[...a].sort((x,y)=>x-y);return +s[Math.floor(s.length/2)].toFixed(2);};return {frameMsMedian:med(T),drawMsMedian:{A:med(G.A),B:med(G.B),C:med(G.C)}};});await ctx.close();}
// 3. Thứ cấp
{const {p,ctx}=await open('thu-cap/','left=off');await p.evaluate(()=>window.LAB.at(9.3));await shot(p,'thu-cap/toan-than.png');await ctx.close();}
{const {p,ctx}=await open('thu-cap/','zoom=face&left=off');let t=0;for(;t<20;t+=1/60){const k=await p.evaluate(t=>{window.LAB.at(t);const R=window.LAB.R();return R.blinkT;},t);if(k>.075&&k<.1)break;}
  await shot(p,'thu-cap/mat-chop.png');report.timing.blinkAt=+t.toFixed(2);await ctx.close();}
{const {p,ctx}=await open('thu-cap/','left=quaDa&zoom=torso');await p.evaluate(()=>window.LAB.at(14));await shot(p,'thu-cap/qua-da.png');await ctx.close();}
{const {p,ctx}=await open('thu-cap/','left=off',{w:1500,h:700});await video(p,'thu-cap/doi-chung-12s.mp4',0,12,30);await ctx.close();}
await b.close();srv.close();
await writeFile(join(EV,'capture.json'),JSON.stringify(report,null,1));console.log(JSON.stringify(report,null,1));
