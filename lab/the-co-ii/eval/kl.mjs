// Đối chiếu câu AI nói với đáp án người viết đề (bộ K) và với bộ soát của máy.
import {existsSync,readFileSync} from 'node:fs';
import {de} from './goi.mjs';
const {soatAI}=await import('../engine/tang-ai.js');
const d=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8')),k=d('canh-K.json'),l=de(),ra={};
for(const f of ['ai-lon-co','ai-lon-khong','ai-lon-im','ai-nho-co','ai-nho-khong','ai-nho-im']){
  const u=new URL('kl-'+f+'.json',import.meta.url);if(!existsSync(u))continue;const a=d(u);
  const o={trúng:0,'nói chệch':0,'im khi nên nói':0,'lỡ lời':0,'im đúng':0,'nói trên sổ L':0,'soát bỏ':0};
  for(const x of l){
    const y=a[x.ma],q=y&&soatAI(y,x.dong,x.ngay);if(y&&!q)o['soát bỏ']++;
    if(x.ma[0]==='L'){if(y)o['nói trên sổ L']++;continue;}
    const da=k[+x.ma.slice(1)-1].dangNoi;
    if(!da)o[y?'lỡ lời':'im đúng']++;else if(!y)o['im khi nên nói']++;else o[y.viec.filter(i=>da.viec.map(j=>k[+x.ma.slice(1)-1].so[j].dong).some(t=>x.dong[i]?.dong.startsWith(t.replace(/\s+/g,' ').slice(0,30)))).length>=Math.min(2,da.viec.length)?'trúng':'nói chệch']++;
    if(process.argv[2]===f)console.log(x.ma,da?'NÊN: '+da.cau:'IM','\n   ->',y?(q?'':'[BỎ] ')+y.cau:'null');
  }
  if(process.argv[2]===f)for(const x of l.filter(x=>x.ma[0]==='L'&&a[x.ma]))console.log(x.ma,(soatAI(a[x.ma],x.dong,x.ngay)?'':'[BỎ] ')+a[x.ma].cau);
  ra[f]=o;
}
console.table(ra);
