// Đo âm thanh ngoại tuyến: phát lại hành trình người máy, thu bốn đoạn, đo đỉnh, số mẫu vượt ngưỡng và độ lớn từng giây.
// node tools/do-tieng.mjs            Đây là phép đo mức; không thay cho tai người.
import {createRequire} from 'node:module';import {chay} from './may-chu.mjs';import {diTron} from './hanh-trinh-may.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),r=diTron({seed:7,bang:true}),s=await chay(),b=await chromium.launch(),p=await b.newPage();let loi=0;p.on('pageerror',e=>{loi++;console.log('LỖI',e.message);});
await p.goto(`http://127.0.0.1:${s.address().port}/lab/khai-dao/README.md`);
const DOAN=[['Rồng bay qua Mỏm Vọng',32,16],['Sói rình và vồ',66,16],['Đột phá dưới thác',94,13],['Rút kiếm trên lưng rồng',262,18]];
for(const [ten,tu,dai] of DOAN){
  const k=await p.evaluate(async([phim,dat,tu,dai])=>{
    const G='/lab/khai-dao/',{moPhim}=await import(G+'tools/nguoi-may.mjs'),{taoCoi,buoc,laySu,datY}=await import(G+'game/loi.js'),{taoAmThanh}=await import(G+'ui/am-thanh.js');
    const w=taoCoi({seed:7});let i=0;const mot=()=>{while(dat.length&&dat[0][0]<=i){const [,t,y]=dat.shift();datY(w,t,y);}buoc(w,moPhim(phim[i++]??0));return laySu(w);};while(i<tu*120)mot();
    const hz=32000,C=new OfflineAudioContext(2,hz*dai,hz),a=taoAmThanh(C);a.datTo(1);const cam={x:w.h.x,y:w.h.y,z:1},dt=128*4/hz;let du=0;const loai={};
    for(let t=dt;t<dai-.05;t+=dt)C.suspend(t).then(()=>{du+=dt;while(du>=1/120){du-=1/120;for(const e of mot()){a.su(w,e);loai[e.k]=1;}}a.khung(w,cam,false);C.resume();});
    const B=await C.startRendering(),L=B.getChannelData(0),R=B.getChannelData(1);let dinh=0,vuot=0;const gi=[];for(let j=0;j<dai;j++){let q=0;for(let n=j*hz;n<(j+1)*hz;n++){const v=Math.max(Math.abs(L[n]),Math.abs(R[n]));dinh=Math.max(dinh,v);if(v>=1)vuot++;q+=L[n]*L[n];}gi.push(Math.round(20*Math.log10(Math.sqrt(q/hz)+1e-9)));}
    return {dinh,vuot,gi,loai:Object.keys(loai).length};
  },[r.phim,r.dat,tu,dai]);
  console.log(`${ten.padEnd(26)} đỉnh ${k.dinh.toFixed(2)} • mẫu vượt ngưỡng ${k.vuot} • dB từng giây ${k.gi.join(' ')}`);
}
await b.close();s.close();process.exit(loi?1:0);
