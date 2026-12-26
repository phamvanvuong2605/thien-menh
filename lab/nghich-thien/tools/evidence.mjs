// Chụp ảnh bằng chứng trong ứng dụng thật, độ nét gấp đôi: node tools/evidence.mjs [thư mục]
// Mỗi cảnh một trang riêng, chạy song song hai trang; NT.hold giữ khung hình đúng lúc cần chụp.
import {createRequire} from 'node:module';import {mkdir} from 'node:fs/promises';import {serve} from '../../../tools/serve.js';import sharp from './png2webp.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),out=process.argv[2]??'evidence',only=process.argv[3];await mkdir(out,{recursive:true});
const server=serve({port:0});await new Promise(r=>server.on('listening',r));const url='http://127.0.0.1:'+server.address().port+'/lab/nghich-thien/index.html',b=await chromium.launch();
const duel=(state,respect,x,z,kind)=>`NT.setState(${state});{const w=NT.w,h=w.heron;w.hero.x=${x};w.hero.z=${z};w.hero.face={x:${-Math.sign(x)},z:-.5};h.engaged=true;h.attention=1;h.respect=${respect};h.next=w.t+99;NT.stage.cam.ready=false;setTimeout(()=>{const k='${kind}',a={kind:k,start:w.t,lead:.6,thread:null,side:h.side,aim:{x:w.hero.x,z:w.hero.z},hits:[{kind:k,wind:.45,ref:w.t+.45,at:w.t+1.05,x:0,z:0,locked:false,done:false}],end:w.t+1.6};h.act=a;},700)}`;
const hit='NT.w.heron.act?.hits[0]',scenes={
  '01-man-mo-dau':{title:true,wait:1600},
  '02-bo-dam':{js:'',wait:2600},
  '03-bong-bao-truoc':{js:duel(1,1,150,250,'stab'),until:`${hit}?.locked&&NT.w.t-${hit}.ref>.05`},
  '04-hinh-toi-sau':{js:duel(1,1,150,250,'stab'),until:`${hit}?.done`},
  '05-bong-canh':{js:duel(1,2,170,260,'sweep'),until:`${hit}?.locked&&NT.w.t-${hit}.ref>.04`},
  '06-phat-duc':{js:duel(1,2,170,260,'sweep'),until:`${hit}?.done`},
  '07-thuy-tuyen':{js:duel(1,2,210,430,'line'),until:`${hit}?.done&&NT.w.t-${hit}.at>.08`},
  '07b-vet-nut-bao-truoc':{js:duel(1,2,210,330,'line'),until:`${hit}?.locked&&NT.w.t-${hit}.ref>.36`},
  '08-lang-nuoc':{js:`NT.setState(2);{const w=NT.w,h=w.heron;w.hero.x=170;w.hero.z=250;h.engaged=true;h.attention=1;h.respect=3;h.next=w.t+99;NT.stage.cam.ready=false;setTimeout(()=>{h.hush={start:w.t,watch:w.t+1,end:w.t+3.1,broken:false};},500)}`,until:'NT.w.heron.hush&&NT.w.t>NT.w.heron.hush.start+1.5'},
  '09-tan-thong':{js:`NT.w.hero.x=-560;NT.w.hero.z=350;NT.stage.cam.ready=false;document.dispatchEvent(new Event('x'));setTimeout(()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'})),400)`,until:'NT.w.activity?.drop?.locked&&NT.w.t-NT.w.activity.drop.ref>.03'},
  '10-dat-chan':{js:`NT.startDemo(2,'plant')`,until:'NT.w.heron.scene?.placed&&NT.w.t-NT.w.heron.scene.foot>.8'},
  '11-bong-lon':{js:`NT.startDemo(2,'plant')`,until:'NT.w.t-NT.w.heron.scene?.vast>4.9'},
  '12-tuy-chinh':{js:`document.querySelector('#open-menu').click()`,wait:500},
  '13-dien-thoai-ngang':{phone:[844,390],js:duel(1,1,150,250,'stab'),until:`${hit}?.locked&&NT.w.t-${hit}.ref>.05`},
  '14-dien-thoai-doc':{phone:[390,844],js:'',wait:2600}
};
const list=Object.entries(scenes).filter(([k])=>!only||k.startsWith(only));let i=0;
const worker=async()=>{while(i<list.length){const [name,s]=list[i++],c=await b.newContext({viewport:s.phone?{width:s.phone[0],height:s.phone[1]}:{width:1280,height:720},deviceScaleFactor:2,hasTouch:!!s.phone,isMobile:!!s.phone}),p=await c.newPage();
  p.on('pageerror',e=>{console.log('LỖI',name,e.message);process.exitCode=1;});
  try{await p.goto(url);await p.waitForSelector('body[data-ready]',{timeout:40000});if(!s.title){await(s.phone?p.tap('[data-enter=mute]'):p.click('[data-enter=mute]'));await p.waitForTimeout(1500);if(s.js)await p.evaluate(s.js);}
    if(s.until)await p.evaluate(u=>new Promise((ok,no)=>{const t=performance.now(),f=()=>{let v=false;try{v=eval(u);}catch{}if(v){NT.hold=true;ok();}else if(performance.now()-t>170000)no(Error('hết giờ'));else requestAnimationFrame(f);};f();}),s.until);else await p.waitForTimeout(s.wait);
    await p.waitForTimeout(150);await sharp(await p.screenshot(),`${out}/${name}.webp`);console.log('đã chụp',name);}catch(e){console.log('HỎNG',name,e.message.split('\n')[0]);process.exitCode=1;}
  await c.close();}};
await Promise.all([worker(),worker()]);await b.close();server.close();
