// Dựng lại cuốn sổ bằng bộ máy thật của game tới đúng sáng một ngày, và chạy phần đứng một mình từng ngày.
import {readFileSync} from 'node:fs';
import {D,moSach} from '../tests/dung-cu.js';
const {quan}=await import('../engine/quan.js');
const {ghiNoi}=await import('../engine/so-rieng.js');
const {daysBetween,shiftDay}=await import('../nen/game/tasks.js');
export const tep=x=>JSON.parse(readFileSync(new URL('so-'+x+'.json',import.meta.url)));
// Đi từng ngày; `moi(k,day)` được gọi mỗi sáng 7:30 trước khi có gì xảy ra trong ngày.
export function di(p,den,moi){
  const dau=[...p.so.map(x=>x.ghi),...(p.mucTieu??[]).flatMap(m=>(m.ghi??[]).map(g=>g[0]))].sort()[0],k=moSach(D(dau,7)),id={},mt={},loi=[],thu=(ten,f)=>{try{f();}catch(e){loi.push(ten+': '+e.message);}};
  (p.mucTieu??[]).forEach((m,j)=>thu(m.ten,()=>{mt[j]=k.dich(m.ten,m.donVi,m.dich,m.han??'');}));
  for(let day=dau;day<=den;day=shiftDay(day,1)){
    k.d=D(day,7,30);moi(k,day);
    k.d=D(day,12);
    p.so.forEach((x,i)=>{if(x.ghi===day)thu(x.dong,()=>{id[i]=k.ghi(x.dong);});});
    p.so.forEach((x,i)=>{for(const [q,lam] of x.lam??[])if(q===day)for(const n of id[i]??[])if(k.s.tasks.find(t=>t.id===n)?.period==='once')thu('dời '+x.dong,()=>k.doi(n,lam??''));});
    k.d=D(day,19);
    (p.mucTieu??[]).forEach((m,j)=>{for(const g of m.ghi??[])if(g[0]===day&&mt[j])thu(m.ten,()=>k.them(mt[j],g[1]));});
    p.so.forEach((x,i)=>{if(x.xong===day)for(const n of id[i]??[])thu('xong '+x.dong,()=>k.xong(n));});
  }
  return {k,loi};
}
export function chay(p,den){
  const ra=[];let nhac=0,ngay=0;
  const x=di(p,den,(k,day)=>{
    ngay++;const c=quan(k.s,k.d,k.r);
    if(c){ra.push({day,...c});k.r=ghiNoi(k.r,c,day);}
    if(nhacHan(k,day))nhac++;
  });
  return {...x,ra,nhac,ngay};
}
// Đối chứng: thứ mọi ứng dụng đều có.
export function nhacHan(k,ngay){
  const l=k.s.tasks.filter(t=>t.period==='once'&&t.due&&t.due>=ngay&&daysBetween(ngay,t.due)<=2&&!k.s.grants[t.id+':all']).sort((a,b)=>a.due<b.due?-1:1);
  if(!l.length)return null;
  const n=daysBetween(ngay,l[0].due);
  return 'Sắp tới hạn: “'+l[0].title+'” '+(n?'còn '+n+' ngày':'hôm nay')+(l.length>1?', và '+(l.length-1)+' việc khác':'')+'.';
}
if(process.argv[1]?.endsWith('dung.mjs')){
  let t=0,n=0,h=0;
  for(const f of process.argv[2])for(const [i,p] of tep(f).entries()){
    const x=chay(p,process.argv[3]??'2027-01-24');t+=x.ra.length;n+=x.ngay;h+=x.nhac;
    console.log(f+(i+1),x.loi.length?'lỗi dựng '+x.loi.length+': '+x.loi[0]:'');for(const c of x.ra)console.log('  ',c.day.slice(5),c.mat,'·',c.cau);
  }
  console.log({câu:t,'tuần-người':(n/7).toFixed(1),'mỗi tuần':(t*7/n).toFixed(2),'nhắc hạn sẽ nói mỗi tuần':(h*7/n).toFixed(2)});
}
