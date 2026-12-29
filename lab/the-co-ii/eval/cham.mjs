// Điểm của hai giám khảo mù theo nguồn, theo con mắt và theo việc có qua bộ soát của máy hay không.
import {readFileSync} from 'node:fs';
const d=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8'));
// node cham.mjs [nguồn cần xem từng câu] [kl|kl2]   'kl' là vòng chấm thứ hai, bộ K–L; 'kl2' là vòng cuối, tách ba câu tự hỏi khỏi lời dặn im; mặc định là vòng thứ nhất.
const kl2=process.argv.includes('kl2'),kl=kl2||process.argv.includes('kl'),k=d(kl2?'khoa-kl2.json':kl?'khoa-kl.json':'khoa-cham.json').map(x=>({...x,soat:x.soat??x.qua})),g=[d(kl2?'kl2-gk1.json':kl?'kl-gk1.json':'gk1.json'),d(kl2?'kl2-gk2.json':kl?'kl-gk2.json':'gk2.json')].map(l=>new Map(l.map(x=>[x.i,x])));
const pt=(a,b)=>b?a+'/'+b+' = '+Math.round(100*a/b)+'%':'0/0';
const dong=l=>{
  const o={n:l.length};
  g.forEach((m,j)=>{o['đáng '+(j+1)]=pt(l.filter(x=>m.get(x.i).dang==='dang').length,l.length);o['sai '+(j+1)]=l.filter(x=>m.get(x.i).dang==='sai').length;o['giọng tốt '+(j+1)]=pt(l.filter(x=>m.get(x.i).giong==='tot').length,l.length);});
  o['cả hai cho đáng']=pt(l.filter(x=>g.every(m=>m.get(x.i).dang==='dang')).length,l.length);return o;
};
const nhom=(l,f)=>Object.fromEntries([...new Set(l.map(f))].map(n=>[n,dong(l.filter(x=>f(x)===n))]));
console.log('THEO NGUỒN');console.table(nhom(k,x=>x.nguon));
console.log('LUẬT, THEO CON MẮT');console.table(nhom(k.filter(x=>x.mat),x=>x.mat));
if(k.some(x=>'soat' in x)){console.log('AI, QUA BỘ SOÁT HAY KHÔNG');console.table(nhom(k.filter(x=>/^ai/.test(x.nguon)),x=>x.nguon+(x.soat?' qua':' bị bỏ')));}
if(kl){console.log('PHẦN HƠN: số câu đáng trừ số câu thừa hoặc sai');console.table(Object.fromEntries([...new Set(k.map(x=>x.nguon))].map(n=>[n,Object.fromEntries(g.map((m,j)=>['giám khảo '+(j+1),k.filter(x=>x.nguon===n).reduce((t,x)=>t+(m.get(x.i).dang==='dang'?1:-1),0)]))])));}
console.log('AI, CẢNH CÀI SẴN HAY SỔ THƯỜNG');console.table(nhom(k.filter(x=>/^ai/.test(x.nguon)),x=>x.nguon+(/^[EFK]/.test(x.ma)?' cảnh':' sổ')));
const a=k.map(x=>g.map(m=>m.get(x.i).dang==='dang')),po=a.filter(x=>x[0]===x[1]).length/a.length,p=[0,1].map(j=>a.filter(x=>x[j]).length/a.length),pe=p[0]*p[1]+(1-p[0])*(1-p[1]);
console.log('Hai giám khảo đồng ý đáng/không:',po.toFixed(2),'kappa',((po-pe)/(1-pe)).toFixed(2));
if(process.argv[2]&&!/^kl2?$/.test(process.argv[2]))for(const x of k.filter(x=>x.nguon===process.argv[2]))console.log(x.ma,x.ngay??'',x.mat??'',x.cau,'\n   1:',Object.values(g[0].get(x.i)).slice(1).join(' | '),'\n   2:',Object.values(g[1].get(x.i)).slice(1).join(' | '));
