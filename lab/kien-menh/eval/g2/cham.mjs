// Chấm G2. node cham.mjs v1  → so engine và đối chứng với đáp án của tác giả độc lập.
import fs from 'node:fs';import {soi} from '../../engine/phan-dinh.js';
const v=process.argv[2]??'v1',u=new URL(v+'/',import.meta.url),doc=f=>JSON.parse(fs.readFileSync(f));
const bo=process.argv[3]?process.argv[3]+'-':'';
const da=new Map(doc(new URL(bo+'dap-an.json',import.meta.url)).map(x=>[x.id,x]));
const cot={};
for(const f of fs.readdirSync(u).filter(f=>/^(engine|ai-dn|ai-ma)/.test(f)).sort()){
  cot[f]=new Map(doc(new URL(f,u)).map(x=>{
    if(x.tang)return [x.id,x.tang];
    const tra={};let r;while((r=soi(tra)).hoi)tra[r.hoi]=x[r.hoi];
    return [x.id,r.tang];}));
}
const dung=(id,t)=>t===da.get(id).dap_an||da.get(id).chap_nhan.includes(t);
console.log('ca'.padEnd(7),'đáp án'.padEnd(13),...Object.keys(cot).map(k=>k.replace('.json','').padEnd(15)));
for(const [id,d] of da)console.log(id.padEnd(7),d.dap_an.padEnd(13),...Object.values(cot).map(m=>((dung(id,m.get(id))?'✓ ':'✗ ')+m.get(id)).padEnd(15)),d.bay?'(bẫy)':'');
for(const [k,m] of Object.entries(cot)){const n=[...da.keys()].filter(id=>dung(id,m.get(id))).length;console.log(k,n+'/'+da.size,(100*n/da.size).toFixed(0)+'%');}
