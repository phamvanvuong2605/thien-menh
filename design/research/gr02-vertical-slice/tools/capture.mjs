// Công cụ kiểm chứng: phục vụ thư mục labs/, mở Chrome không giao diện, bước đồng hồ tất định
// (?capture=1 → window.LAB.at(t)), chụp ảnh và thu lỗi console. Không chạm bản lưu game.
// Dùng: node tools/capture.mjs <spec.json>   (xem tools/specs/*.json)
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {extname,join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('/opt/npm-tools/node_modules/playwright-core');
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json','.png':'image/png','.webp':'image/webp','.wav':'audio/wav'};
export async function serve(){
  const srv=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const b=await readFile(join(ROOT,p));res.writeHead(200,{'content-type':TYPES[extname(p)]||'application/octet-stream'});res.end(b);}catch{res.writeHead(404);res.end();}});
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));return {srv,base:'http://127.0.0.1:'+srv.address().port};
}
export async function browser(){return chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--autoplay-policy=no-user-gesture-required','--use-gl=swiftshader','--enable-unsafe-swiftshader']});}
export async function openLab(b,base,path,{w=1600,h=900,dpr=1,query='',reduced=false}={}){
  const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,reducedMotion:reduced?'reduce':'no-preference'});
  const page=await ctx.newPage();const errors=[];
  page.on('console',m=>{if((m.type()==='error'||m.type()==='warning')&&!/favicon|status of 404/.test(m.text()))errors.push(m.type()+': '+m.text());});
  page.on('pageerror',e=>errors.push('pageerror: '+e.message));
  await page.goto(base+path+'?capture=1'+(query?'&'+query:''),{waitUntil:'load'});
  await page.waitForFunction(()=>window.LAB&&window.LAB.at,null,{timeout:15000});
  return {page,errors,ctx};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const spec=JSON.parse(await readFile(process.argv[2],'utf8'));
  const {srv,base}=await serve();const b=await browser();const report=[];
  for(const job of spec.jobs){
    const {page,errors,ctx}=await openLab(b,base,job.path,job);
    const shots=[];
    for(const t of job.times||[]){await page.evaluate(t=>window.LAB.at(t),t);const f=join(ROOT,'evidence',job.out+'-t'+String(t).replace('.','_')+'.png');await mkdir(dirname(f),{recursive:true});await page.screenshot({path:f});shots.push(f.replace(ROOT+'/',''));}
    if(job.video){const vp=await openLab(b,base,job.path,job);const page=vp.page;const {t0,t1,fps=30}=job.video,dir=join(ROOT,'evidence','_frames',job.out.replace(/\//g,'_'));await mkdir(dir,{recursive:true});
      let i=0;for(let t=t0;t<=t1+1e-9;t+=1/fps){await page.evaluate(t=>window.LAB.at(t),t);await page.screenshot({path:join(dir,String(i++).padStart(5,'0')+'.jpg'),type:'jpeg',quality:82});}
      const out=join(ROOT,'evidence',job.out+'.mp4');await mkdir(dirname(out),{recursive:true});
      const {spawnSync}=await import('node:child_process');spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',join(dir,'%05d.jpg'),'-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p',out]);
      shots.push(out.replace(ROOT+'/',''));errors.push(...vp.errors);await vp.ctx.close();}
    if(job.evalAfter){report.push({job:job.out,eval:await page.evaluate(job.evalAfter)});}
    report.push({job:job.out,shots,errors});await ctx.close();
  }
  await b.close();srv.close();
  console.log(JSON.stringify(report,null,1));
}
