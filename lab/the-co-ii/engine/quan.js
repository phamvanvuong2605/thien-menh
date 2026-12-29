// Phần đứng một mình của Quan Thế và Nhận Cơ. Hàm thuần: vào là bản lưu, sổ riêng và giờ hiện tại; ra là một câu hoặc không gì cả.
// Chỉ hai con mắt, vì chỉ hai điều máy biết chắc mà không cần hiểu nghĩa câu chữ. Mười luật khác đã bị bỏ, xem ban-3/README.md.
import {current,daysBetween,modeOf,pausedAt,progressOf,recurring,shiftDay,today} from '../nen/game/tasks.js';
import {itemOf,plannedDay} from '../nen/game/dong-ngay.js';
import {Hoa,donVi,goi,ngayGoi,so,ten} from './loi-noi.js';

export const TUAN=3;
const dm=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7));

// Lỡ: hạn là hôm nay hoặc mai, mà ngày người chơi tự định làm đã trôi qua. Hạn thôi thì chưa đủ để nói: người đã xếp ngày rồi thì biết rồi.
function lo(s,d,r,ngay){
  const l=s.tasks.filter(t=>{
    if(t.period!=='once'||!t.due||t.due<ngay||daysBetween(ngay,t.due)>1||t.created===ngay||current(s,t,d)||pausedAt(t,ngay)||itemOf(s,t.id)?.at!=null||s.timer?.linked?.id===t.id)return false;
    const lam=plannedDay(s,t,ngay);return lam&&lam<ngay;
  }).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0);
  return l.map(t=>{
    const lam=plannedDay(s,t,ngay),qua=daysBetween(lam,ngay),khi=qua===1?'hôm qua':qua<7?ngayGoi(shiftDay(lam,7),d).replace(' tuần sau','')+' vừa rồi':dm(lam);
    return {mat:'lo',id:t.id,khoa:'lo:'+t.id+':'+t.due,gia:t.due===ngay?2:1.5,
      cau:goi(t.title)+' định làm '+khi+', vẫn chưa xong. '+(t.due===ngay?'Hôm nay là hạn.':'Mai là hạn rồi.'),
      nut:[{nhan:'Làm hôm nay',lenh:{type:'dayMove',moves:[{id:t.id,to:ngay}]}}]};
  });
}
// Đà: mục tiêu có số, có hạn. Lấy đúng những buổi đã ghi, xem cứ thế này thì tới hạn được bao nhiêu.
export function daCua(s,t,d){
  const ngay=today(d),theo={};
  for(const w of s.journeyWork??[]){
    if(w.retracted||w.day>ngay||daysBetween(w.day,ngay)>27)continue;
    const n=w.task===t.id?w.remaining:w.links.filter(l=>l.task===t.id).reduce((n,l)=>n+Math.floor(l.amount*w.remaining/w.amount),0);
    if(n)theo[w.day]=(theo[w.day]??0)+n;
  }
  const ds=Object.keys(theo).sort();
  if(ds.length<3)return null;
  // Hôm nay chưa ghi gì thì chưa tính là một ngày trống: sáng sớm không thể đã trễ.
  const moc=theo[ngay]?ngay:shiftDay(ngay,-1),dai=daysBetween(ds[0],moc)+1,cua=Math.min(dai,10);
  // Mười ngày gần đây nói đúng hơn cả quãng dài khi đà đang đổi.
  return {nhat:Math.max(...ds.map(x=>theo[x])),dai,cua,moiNgay:ds.filter(x=>daysBetween(x,moc)<cua).reduce((n,x)=>n+theo[x],0)/cua};
}
// Nói đúng độ lớn: tám đề trong mười sáu ngày không phải là "mỗi ngày một đề".
const moiNgay=(x,dv)=>x>=5||Number.isInteger(x)?donVi(Math.ceil(x),dv):(x%1>.5?'gần '+donVi(Math.ceil(x),dv):x<1?'chưa tới '+donVi(1,dv):'hơn '+donVi(Math.floor(x),dv));
const canMoi=(x,con,dv)=>con>=7&&x<5?'mỗi tuần chừng '+donVi(Math.ceil(x*7),dv):'mỗi ngày '+moiNgay(x,dv);
function nhip(s,d,r,ngay){
  const ra=[];
  for(const t of s.tasks){
    if(!t.due||recurring(t)||!['count','minutes','percent'].includes(modeOf(t))||pausedAt(t,ngay)||current(s,t,d))continue;
    const con=daysBetween(ngay,t.due),da=progressOf(s,t,d),thieu=t.target-da,n=con>=2&&con<=30&&thieu>0?daCua(s,t,d):null;
    if(!n||r.noi.some(x=>x.khoa==='nhip:'+t.id+':2'||x.khoa==='nhip:'+t.id+':1'&&daysBetween(x.day,ngay)<7))continue;
    const dv=modeOf(t)==='minutes'?'phút':modeOf(t)==='percent'?'%':t.unit||'phần',moi=thieu/con,nut=[{nhan:'Đổi hạn',sua:t.id}];
    if(moi>n.nhat)ra.push({mat:'nhip',id:t.id,khoa:'nhip:'+t.id+':2',gia:1,nut,
      cau:ten(t.title)+' còn '+donVi(thieu,dv)+' trong '+so(con)+' ngày, tức mỗi ngày '+moiNgay(moi,dv)+'. Buổi nhiều nhất gần đây là '+donVi(n.nhat,dv)+'.'});
    else if(n.dai>=7&&thieu>n.moiNgay*con*1.6)ra.push({mat:'nhip',id:t.id,khoa:'nhip:'+t.id+':1',gia:.8,nut,
      cau:ten(t.title)+' đang được '+da+' trên '+donVi(t.target,dv)+'. '+(n.moiNgay?'Cứ đà '+so(n.cua)+' ngày qua thì tới '+dm(t.due)+' được chừng '+Math.round(da+n.moiNgay*con)+'.':Hoa(so(n.cua))+' ngày qua chưa ghi thêm.')+' Muốn đủ thì '+canMoi(moi,con,dv)+'.'});
  }
  return ra;
}
export const MAT={lo,nhip};
// Con mắt nào bị gạt ba lần liền thì im ba mươi ngày.
export function biGat(r,mat,ngay){
  const x=r.noi.filter(x=>x.mat===mat&&x.ket).slice(-3);
  return x.length===3&&x.every(y=>y.ket==='thoi')&&daysBetween(x[2].day,ngay)<30;
}
// Mỗi ngày nhiều nhất một câu, bảy ngày nhiều nhất ba câu, kể cả câu của AI.
export const conLuot=(r,ngay)=>!r.noi.some(x=>x.day===ngay)&&r.noi.filter(x=>daysBetween(x.day,ngay)<7).length<TUAN;
export const duocNoi=(r,c,ngay)=>Boolean(c)&&conLuot(r,ngay)&&!r.noi.some(x=>x.khoa===c.khoa)&&!biGat(r,c.mat,ngay);
export function quan(s,d,r){
  const ngay=today(d);
  return conLuot(r,ngay)?Object.values(MAT).flatMap(f=>f(s,d,r,ngay)).filter(c=>duocNoi(r,c,ngay)).sort((a,b)=>b.gia-a.gia||(a.khoa<b.khoa?-1:1))[0]??null:null;
}
