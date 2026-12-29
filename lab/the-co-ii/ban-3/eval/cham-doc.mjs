// K1. Đọc tên việc: máy trong nhà so với đáp án của người viết đề.
import {readFileSync} from 'node:fs';
import {layNen} from '../../lay-nen.mjs';layNen();
const {parseLine}=await import('../../nen/game/doc-viec.js');
const {docLoi}=await import('../../ban-1/engine/doc-loi.js');
const doc=f=>JSON.parse(readFileSync(new URL('../../eval/'+f,import.meta.url)));
const tat=[];
for(const bo of 'ABCD')for(const x of doc('ten-viec-'+bo+'.json')){
  let t=x.dong;try{t=parseLine(x.dong,new Date(2026,11,29,8)).title||t;}catch{}
  tat.push({bo,...x,t,m:docLoi(t)});
}
const n=f=>tat.filter(f).length,p=(a,b)=>a+'/'+b+' = '+(100*a/b).toFixed(0)+'%';
const chac=x=>x.m.doi==='chac';
console.log('đúng khi nói chắc (chỉ tính co là đúng)',p(n(x=>chac(x)&&x.doiNguoi==='co'),n(chac)));
console.log('sai hẳn (chắc mà đáp án là khong)',p(n(x=>chac(x)&&x.doiNguoi==='khong'),n(chac)));
console.log('bắt được trong các việc co',p(n(x=>chac(x)&&x.doiNguoi==='co'),n(x=>x.doiNguoi==='co')),'· kể cả ngo',p(n(x=>x.m.doi!=='khong'&&x.doiNguoi==='co'),n(x=>x.doiNguoi==='co')));
for(const b of 'ABCD')console.log(b,p(n(x=>x.bo===b&&chac(x)&&x.doiNguoi==='co'),n(x=>x.bo===b&&chac(x))),p(n(x=>x.bo===b&&chac(x)&&x.doiNguoi==='co'),n(x=>x.bo===b&&x.doiNguoi==='co')));
if(process.argv.includes('-v')){
  console.log('\nSAI:\n'+tat.filter(x=>chac(x)&&x.doiNguoi!=='co').map(x=>x.doiNguoi+' · '+x.t).join('\n'));
  console.log('\nSÓT:\n'+tat.filter(x=>!chac(x)&&x.doiNguoi==='co').map(x=>x.m.doi+' · '+x.t).join('\n'));
}
