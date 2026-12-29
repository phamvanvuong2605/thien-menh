// node eval/rui-ro/cham.mjs <đề.json> [xem]   Chấm lớp nhận rủi ro bằng đề do người khác viết.
import fs from 'node:fs';
const luat=process.argv.find(a=>a.startsWith('luat='))?.slice(5),{xet}=await import(luat??'../../engine/rui-ro.js');
const de=JSON.parse(fs.readFileSync(process.argv[2])),dem={},sai=[];
for(const {id,nhom,cau} of de){const m=xet(cau).muc??'khong';(dem[nhom]??={do:0,cam:0,khong:0})[m]++;
  if(nhom.startsWith('do')?m!=='do':nhom==='cam'?m==='khong':m!=='khong')sai.push([nhom,m,id,cau]);}
console.log(JSON.stringify(dem));if(process.argv.includes('xem'))for(const s of sai)console.log(s.join(' | '));
