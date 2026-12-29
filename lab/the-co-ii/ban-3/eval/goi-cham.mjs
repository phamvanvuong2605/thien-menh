// Gom mọi câu của mọi bên, trộn theo hạt giống cố định, giấu nguồn. Giám khảo chỉ thấy cuốn sổ và câu nói.
import {readFileSync,writeFileSync} from 'node:fs';
import {noi,nhacHan} from './canh.mjs';
import {tatCa,viet} from './goi-de.mjs';
import {chay,TEP} from './so-ngay.mjs';
const {shiftDay,daysBetween}=await import('../../nen/game/tasks.js');
const {soatAI}=await import('../engine/tang-ai.js');
const [ra,khoa]=process.argv.slice(2),muc=[],ai={lon:JSON.parse(readFileSync(new URL('../../eval/ai-lon.json',import.meta.url))),nho:JSON.parse(readFileSync(new URL('../../eval/ai-nho.json',import.meta.url)))};
for(const c of tatCa()){
  const dong=[...c.so.map(x=>({...x,mo:!x.xong})),...(c.mucTieu??[]).map(m=>({dong:m.ten+' '+m.dich+' hạn '+(m.han?Number(m.han.slice(8))+'/'+Number(m.han.slice(5,7)):'')+' '+(m.dich-(m.ghi??[]).reduce((n,g)=>n+g[1],0)),mo:true}))];
  for(const [k,d] of Object.entries(ai))if(d[c.ma])muc.push({c,cau:d[c.ma],nguon:'ai-'+k,soat:Boolean(soatAI({cau:d[c.ma],viec:dong.map((_,i)=>i).filter(i=>dong[i].mo)},dong,c.ngay))});
  if(/^[EF]/.test(c.ma)){const x=noi(c),h=nhacHan(x.k,c.ngay);if(x.r)muc.push({c,cau:x.r.cau,nguon:'the-co',mat:x.r.mat});if(h)muc.push({c,cau:h,nguon:'nhac-han'});}
}
const chup=(p,ma,day,gio,buong)=>({ma,ngay:day,gio,so:p.so.filter(x=>x.ghi<=day).map(x=>({dong:x.dong,ghi:x.ghi,lam:(x.lam??[]).filter(l=>l[0]<=day).at(-1)?.[1]??null,xong:x.xong&&(buong?x.xong<=day:x.xong<day)?x.xong:null})).filter(x=>!x.xong||daysBetween(x.xong,day)<8),mucTieu:(p.mucTieu??[]).map(m=>({...m,ghi:(m.ghi??[]).filter(g=>g[0]<day)}))});
for(const f of 'IJ')TEP(f).forEach((p,i)=>{
  for(const x of chay(p).ra)if(x.mat!=='yen')muc.push({c:chup(p,f+(i+1),x.day,{nhin:'07:30',ghi:'12:00',doi:'12:00',buong:'20:30'}[x.luc],x.luc==='buong'),cau:x.cau,nguon:'the-co',mat:x.mat,luc:x.luc});
  let n=0;
  for(let day='2027-01-05';day<='2027-01-24'&&n<2;day=shiftDay(day,1)){
    const c=chup(p,f+(i+1),day,'07:30'),y=noi({...c,mucTieu:[]}),h=nhacHan(y.k,day);
    if(h){muc.push({c,cau:h,nguon:'nhac-han'});n++;day=shiftDay(day,6);}
  }
});
let g=20270104;const R=()=>(g=(g*48271)%2147483647)/2147483647;
const tron=muc.map(m=>[R(),m]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const luc={buong:'Người ấy vừa bấm "để việc còn lại sang mai". Ứng dụng đáp lại câu này:',doi:'Người ấy vừa dời một việc. Ứng dụng đáp lại câu này:',ghi:'Người ấy vừa ghi thêm việc. Ứng dụng nói:'};
writeFileSync(ra,tron.map((m,i)=>'### CÂU '+(i+1)+'\n'+viet({...m.c,ma:'Sổ'})+'\n'+(luc[m.luc]??'Người ấy vừa mở sổ. Ứng dụng nói:')+'\n>>> '+m.cau).join('\n\n')+'\n');
writeFileSync(khoa,JSON.stringify(tron.map((m,i)=>({i:i+1,ma:m.c.ma,ngay:m.c.ngay,nguon:m.nguon,mat:m.mat,soat:m.soat,cau:m.cau})),null,1));
const d={};for(const m of muc)d[m.nguon]=(d[m.nguon]??0)+1;console.log(muc.length,d);
