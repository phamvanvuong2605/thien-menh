// Dựng lại từng cuốn sổ bằng bộ máy thật của game, theo đúng thứ tự ngày, rồi hỏi động cơ ở thời điểm của cảnh.
import {readFileSync} from 'node:fs';
import {D,moSach} from '../tests/dung-cu.js';
const {quan,buong}=await import('../engine/quan.js');
const {planDay}=await import('../../nen/game/dong-ngay.js');
const {daysBetween,shiftDay}=await import('../../nen/game/tasks.js');
export const docCanh=bo=>[...bo].flatMap(b=>JSON.parse(readFileSync(new URL('../../eval/canh-'+b+'.json',import.meta.url))).map((c,i)=>({...c,ma:b+String(i+1).padStart(2,'0')})));
export function dungSo(c){
  const viec=[],loi=[],k=moSach(D(c.ngay));
  (c.so??[]).forEach((x,i)=>{viec.push([x.ghi,0,i]);if(x.xong)viec.push([x.xong,2,i]);});
  (c.mucTieu??[]).forEach((m,j)=>{const dau=[...(m.ghi??[]).map(g=>g[0]),c.ngay].sort()[0];viec.push([dau,-1,j]);for(const g of m.ghi??[])viec.push([g[0],1,j,g[1]]);});
  viec.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);
  const id={},mt={},moi=[];
  for(const [day,loai,i,so] of viec){
    if(day>c.ngay)continue;
    k.d=D(day,7);
    try{
      if(loai===-1){const m=c.mucTieu[i];mt[i]=k.dich(m.ten,m.donVi,m.dich,m.han??'');}
      if(loai===1)k.them(mt[i],so);
      if(loai===0){
        const x=c.so[i],ids=k.ghi(x.dong);id[i]=ids;
        for(const n of ids){const t=k.s.tasks.find(t=>t.id===n);if(t.period==='once'){try{if(x.lam)k.doi(n,x.lam);else if(!x.xong)k.doi(n,'');}catch(e){loi.push('dời '+x.dong+': '+e.message);}}}
        if(day===c.ngay)moi.push(...ids);
      }
      if(loai===2)for(const n of id[i]??[])k.xong(n);
    }catch(e){loi.push((c.so[i]?.dong??c.mucTieu[i]?.ten)+': '+e.message);}
  }
  const [h,m]=c.gio.split(':').map(Number);k.d=D(c.ngay,h,m);
  return {k,id,moi,loi};
}
export function noi(c,o={}){
  const x=dungSo(c),{k,moi}=x;
  let r=moi.length?quan(k.s,k.d,k.r,{...o,luc:'ghi',ids:moi}):null;
  r??=quan(k.s,k.d,k.r,o);
  if(!r&&k.d.getHours()>=19){const b=buong(k.s,k.d,k.r,undefined,o);if(b&&b.mat!=='yen')r=b;}
  return {...x,r};
}
// Đối chứng: thứ mọi ứng dụng đều có.
export function nhacHan(k,ngay){
  const l=k.s.tasks.filter(t=>t.period==='once'&&t.due&&t.due>=ngay&&daysBetween(ngay,t.due)<=2&&!k.s.grants[t.id+':all']).sort((a,b)=>a.due<b.due?-1:1);
  if(!l.length)return null;
  const n=daysBetween(ngay,l[0].due);
  return 'Sắp tới hạn: “'+l[0].title+'” '+(n?'còn '+n+' ngày':'hôm nay')+(l.length>1?', và '+(l.length-1)+' việc khác':'')+'.';
}
// Điều Dòng ngày vốn đã tự báo: hai hẹn trùng giờ trong mười bốn ngày tới. Không tính công của phần Thế Cơ.
export function nenBao(k,ngay){
  const ra=[];
  for(let i=0;i<=14;i++){const day=shiftDay(ngay,i);for(const b of planDay(k.s,k.d,day).fixed)if(b.clash&&!ra.some(x=>x.id===b.id))ra.push({day,id:b.id,ten:k.s.tasks.find(t=>t.id===b.id)?.title});}
  return ra;
}
