// Run from either checkout with node /path/to/review-benchmark.mjs.
// This measures model + HTML generation, excluding layout, canvas and input latency.
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=pathToFileURL(process.cwd()).href;
const {apply,fresh}=await import(root+'/game/engine.js');
const {planDay}=await import(root+'/game/dong-ngay.js');
const {dayBook,draftMarkup}=await import(root+'/ui/dong-ngay.js');
const d=new Date(2026,11,28,8);
let serial=0;
const id=()=>'task'+(++serial);
let s=apply(fresh(),{type:'create',name:'Mây',avatar:'Thanh Vân'},d,id).state;
for(let n=0;n<5;n++){
  const lines=Array.from({length:20},(_,j)=>'Viết bài '+(n*20+j+1)+' '+(10+j%4*5)+'p trước 12h');
  s=apply(s,{type:'dayAdd',text:lines.join('\n')},d,id).state;
  if(n!==0&&n!==4)continue;
  assert.equal(planDay(s,d).jobs.size,(n+1)*20);
  const probes={
    plan:()=>planDay(s,d),
    preview:()=>draftMarkup(s,'Thử ghi 30p',d),
    book:()=>dayBook(s,d)
  };
  for(const [name,probe] of Object.entries(probes)){
    probe();
    const samples=Array.from({length:11},()=>{
      const t=performance.now();
      probe();
      return performance.now()-t;
    }).sort((a,b)=>a-b);
    console.log(s.tasks.length,name,'median ms',samples[5].toFixed(2));
  }
}
