// Chạy sổ thường ngày của tám người, từng ngày một: sáng mở sổ, trưa ghi, tối khép ngày. Đếm số lần lên tiếng.
import {readFileSync} from 'node:fs';
import {D,moSach} from '../tests/dung-cu.js';
const {quan,buong,vuaDoi}=await import('../engine/quan.js');
export const TEP=x=>JSON.parse(readFileSync(new URL('../../eval/so-'+x+'.json',import.meta.url)));
const {ghiNoi}=await import('../engine/so-rieng.js');
const {daysBetween,shiftDay}=await import('../../nen/game/tasks.js');
export function chay(p,{im=false}={}){
  const k=moSach(D('2027-01-04',7)),id={},mt={},ra=[],loi=[];
  let nhac=0;
  (p.mucTieu??[]).forEach((m,j)=>{try{mt[j]=k.dich(m.ten,m.donVi,m.dich,m.han??'');}catch(e){loi.push(m.ten+': '+e.message);}});
  const noi=(day,luc,c)=>{if(!c||im)return;ra.push({day,luc,mat:c.mat,cau:c.cau});k.r=ghiNoi(k.r,c,day);};
  for(let day='2027-01-04';day<='2027-01-24';day=shiftDay(day,1)){
    k.d=D(day,7,30);noi(day,'nhin',quan(k.s,k.d,k.r));
    if(k.s.tasks.some(t=>t.period==='once'&&t.due&&t.due>=day&&daysBetween(day,t.due)<=2&&!k.s.grants[t.id+':all']))nhac++;
    k.d=D(day,12);const moi=[];
    p.so.forEach((x,i)=>{if(x.ghi===day)try{id[i]=k.ghi(x.dong);moi.push(...id[i]);}catch(e){loi.push(x.dong+': '+e.message);}});
    p.so.forEach((x,i)=>{for(const [q,lam] of x.lam??[])if(q===day)for(const n of id[i]??[])if(k.s.tasks.find(t=>t.id===n)?.period==='once')try{k.doi(n,lam??'');noi(day,'doi',vuaDoi(k.s,k.r,[n],k.d));}catch(e){loi.push('dời '+x.dong+': '+e.message);}});
    if(moi.length)noi(day,'ghi',quan(k.s,k.d,k.r,{luc:'ghi',ids:moi}));
    k.d=D(day,19);
    (p.mucTieu??[]).forEach((m,j)=>{for(const g of m.ghi??[])if(g[0]===day&&mt[j])try{k.them(mt[j],g[1]);}catch(e){loi.push(m.ten+': '+e.message);}});
    p.so.forEach((x,i)=>{if(x.xong===day)for(const n of id[i]??[])try{k.xong(n);}catch(e){loi.push('xong '+x.dong+': '+e.message);}});
    k.d=D(day,20,30);const b=buong(k.s,k.d,k.r);if(b&&!im){const con=b.ids.map(i=>k.r.dong[i]);ra.push({day,luc:'buong',mat:b.mat,cau:b.cau,con});if(b.khoa)k.r=ghiNoi(k.r,b,day);}
  }
  return {k,ra,loi,nhac};
}
if(process.argv[1]?.endsWith('so-ngay.mjs')){
  let tong=0,ngay=0,nh=0;
  for(const f of (process.argv[2]??'GH'))for(const [i,p] of JSON.parse(readFileSync(new URL('../../eval/so-'+f+'.json',import.meta.url))).entries()){
    const x=chay(p),tu=x.ra.filter(c=>c.luc!=='buong'),yen=x.ra.filter(c=>c.mat==='yen').length;
    tong+=tu.length;ngay+=21;nh+=x.nhac;
    console.log('\n'+f+(i+1),p.nguoi,'· '+p.so.length+' dòng · tự nói',tu.length,'· nhắc hạn sẽ nói',x.nhac,'ngày · buông: yên',yen,'· giữ',x.ra.filter(c=>c.luc==='buong'&&c.mat!=='yen').length,x.loi.length?'· lỗi '+x.loi.length:'');
    for(const c of x.ra)if(c.mat!=='yen')console.log('  ',c.day.slice(5),c.luc,c.mat,'·',c.cau);
  }
  console.log({tựNói:tong,sốTuầnNgười:ngay/7,mỗiTuần:(tong/(ngay/7)).toFixed(2),nhắcHạnMỗiTuần:(nh/(ngay/7)).toFixed(2)});
}
