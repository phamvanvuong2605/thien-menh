// Kết xuất mọi cảnh âm của Lab 04 bằng OfflineAudioContext trong Chrome không giao diện, ghi WAV vào evidence/lab04/.
import {writeFile,mkdir} from 'node:fs/promises';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {serve,browser,openLab} from './capture.mjs';
const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const {srv,base}=await serve();const b=await browser();
const {page,errors}=await openLab(b,base,'/labs/04-am-thanh/');
const ids=await page.evaluate(()=>window.LAB.scenes);
await mkdir(join(ROOT,'evidence','lab04'),{recursive:true});
for(const id of ids)for(const w of ['A','B']){
  const r=await page.evaluate(([id,w])=>window.LAB.render(id,w),[id,w]);
  const pcm=Buffer.from(r.b64,'base64'),hdr=Buffer.alloc(44);
  hdr.write('RIFF',0);hdr.writeUInt32LE(36+pcm.length,4);hdr.write('WAVE',8);hdr.write('fmt ',12);hdr.writeUInt32LE(16,16);hdr.writeUInt16LE(1,20);hdr.writeUInt16LE(2,22);
  hdr.writeUInt32LE(r.sr,24);hdr.writeUInt32LE(r.sr*4,28);hdr.writeUInt16LE(4,32);hdr.writeUInt16LE(16,34);hdr.write('data',36);hdr.writeUInt32LE(pcm.length,40);
  await writeFile(join(ROOT,'evidence','lab04',id+'-'+w+'.wav'),Buffer.concat([hdr,pcm]));
}
console.log(JSON.stringify({rendered:ids.length*2,errors}));
await b.close();srv.close();
