// Dựng lab/van-dao/index.html từ nguồn: node lab/van-dao/xay.mjs
// Một tệp tự chứa, mở thẳng bằng trình duyệt. Không đọc, không ghi dữ liệu của game.
import {readFileSync as doc,writeFileSync as ghi} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {TAC_PHAM} from './nguon/muc-luc.js';
import * as kinh from './nguon/tuc-kinh.js';
import * as dod from './nguon/do.js';
const goc=new URL('./',import.meta.url), f=p=>doc(new URL(p,goc),'utf8');
const an=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const net=s=>an(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>');
export function md(t,congvan){
  const khoi=t.trim().split(/\n{2,}/).map(k=>{
    if(k.startsWith('# '))return `<h1>${net(k.slice(2))}</h1>`;
    if(k.startsWith('## '))return `<h2>${net(k.slice(3))}</h2>`;
    if(k==='---')return '<hr>';
    const d=k.split('\n'),tho=d.length>2&&d.every(x=>/^\*.*\*$/.test(x));
    return `<p${tho?' class="tho"':''}>${d.map(net).join('<br>')}</p>`;
  });
  if(!congvan)return khoi.join('\n');
  const [dau,...to]=khoi.join('\n').split('<hr>');
  return dau+to.map(x=>`<article class="${/MIẾU/.test(x.slice(0,60))?'duoi':'tren'}">${x}</article>`).join('');
}
const font=(p,r)=>`@font-face{font-family:"Noto Serif TM";src:url(data:font/woff2;base64,${doc(new URL('../../assets/fonts/'+p,goc)).toString('base64')}) format("woff2");font-weight:100 900;font-display:swap;unicode-range:${r}}`;
const CSSF=font('noto-serif-vietnamese.woff2','U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB')+font('noto-serif-latin.woff2','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2190-2193,U+2212');
const nen=o=>JSON.stringify(o).replace(/</g,'\\u003c');
const van=TAC_PHAM.filter(t=>t.tep);
const trang=van.map((t,i)=>{const s=van[i+1];return `<main id="${t.id}" class="doc${t.congvan?' congvan':''}" hidden><a class="ve" href="#dau">← Mọi tác phẩm</a>${md(f('../../docs/van-dao/tac-pham/'+t.tep),t.congvan)}<nav class="tiep"><a class="ve" href="#dau">Mọi tác phẩm</a>${s?`<a class="ve" href="#${s.id}">${s.ten} →</a>`:''}</nav></main>`}).join('\n');
const phut=t=>Math.max(3,Math.round(f('../../docs/van-dao/tac-pham/'+t.tep).split(/\s+/).length/230));
const VD={ds:TAC_PHAM.map(({id,ten,moi,loai,tep},i)=>({id,ten,moi,loai:tep?`${loai}, chừng ${phut(TAC_PHAM[i])} phút`:loai})),kinh:{...kinh},do:{...dod},tranhDo:f('nguon/tranh-do.svg')};
const thay=(s,a,b)=>{if(!s.includes(a))throw Error('thiếu '+a);return s.replace(a,()=>b)};
let h=f('nguon/khung.html');
h=thay(h,'/*FONT*/',CSSF);h=thay(h,'<!--TRANH-->',f('nguon/tranh-dau.svg'));h=thay(h,'<!--TRANG-->',trang);
h=thay(h,'/*DULIEU*/','const VD='+nen(VD));h=thay(h,'/*KICHBAN*/',f('nguon/kich-ban.js'));
ghi(new URL('index.html',goc),h);
console.log(fileURLToPath(new URL('index.html',goc)),(h.length/1024|0)+' KB');
