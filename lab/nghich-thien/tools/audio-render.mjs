// Kết xuất một trận mẫu ra WAV để đo và nghe lại: node tools/audio-render.mjs <ra.wav> [giây] [plant]
import {createRequire} from 'node:module';import {writeFile} from 'node:fs/promises';import {serve} from '../../../tools/serve.js';
const {chromium}=createRequire(import.meta.url)('playwright');const [,,out,sec='40',kind='']=process.argv,server=serve({port:0});await new Promise(r=>server.on('listening',r));
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('LỖI',e.message));await p.goto('http://127.0.0.1:'+server.address().port+'/lab/nghich-thien/tools/rig-sheet.html');
const r=await p.evaluate(async([sec,kind])=>{
  const {createAudio}=await import('/lab/nghich-thien/ui/audio.js'),{createWorld,step,drain,rehearsePlant}=await import('/lab/nghich-thien/game/world.js'),{createBot}=await import('/lab/nghich-thien/game/bot.js');
  const C=new OfflineAudioContext(2,44100*sec,44100),a=createAudio(C),w=createWorld({state:kind==='felled'?0:2,seed:5});a.start();const bot=createBot({eyes:'water',jitter:kind==='felled'?.2:.02,seed:9});if(kind==='plant'){w.t=0;rehearsePlant(w);}
  const marks=[],dt=128*3/44100;for(let t=dt;t<sec-.05;t+=dt)C.suspend(t).then(()=>{let acc=dt;while(acc>0){step(w,kind==='plant'?{}:bot(w),Math.min(acc,1/120));acc-=1/120;for(const e of drain(w)){a.event(w,e);if(['contact','deflect','felled','planted','vast','hush','wake','sceneEnd'].includes(e.type))marks.push([+t.toFixed(2),e.type,e.kind??'']);}}a.frame(w,dt,null,false);C.resume();});
  const buf=await C.startRendering(),L=buf.getChannelData(0),R=buf.getChannelData(1),pcm=new Int16Array(L.length*2);let peak=0,clip=0;for(let i=0;i<L.length;i++){for(const [c,d] of [[0,L],[1,R]]){const v=d[i];peak=Math.max(peak,Math.abs(v));if(Math.abs(v)>=1)clip++;pcm[i*2+c]=Math.max(-1,Math.min(1,v))*32767;}}
  let s='';const u=new Uint8Array(pcm.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));
  const rms=[];for(let k=0;k<sec;k++){let q=0;for(let i=k*44100;i<(k+1)*44100;i++)q+=L[i]*L[i];rms.push(Math.round(20*Math.log10(Math.sqrt(q/44100)+1e-9)));}
  return {data:btoa(s),peak,clip,rms,marks};
},[+sec,kind]);
const pcm=Buffer.from(r.data,'base64'),h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(44100,24);h.writeUInt32LE(176400,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
await writeFile(out,Buffer.concat([h,pcm]));console.log('đỉnh',r.peak.toFixed(2),'mẫu vượt ngưỡng',r.clip,'\ndB từng giây',r.rms.join(' '),'\n',r.marks.map(m=>m.join(':')).join(' '));await b.close();server.close();
