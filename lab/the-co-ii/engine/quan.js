// Phần đứng một mình của Quan Thế và Nhận Cơ. Hàm thuần: vào là bản lưu, sổ riêng và giờ hiện tại.
// Chỉ hai điều máy biết chắc mà không cần hiểu nghĩa câu chữ: việc sót lại nào sát hạn, và cứ đà này thì tới đâu.
import {current,daysBetween,modeOf,pausedAt,progressOf,shiftDay,today} from '../nen/game/tasks.js';
import {itemOf,plannedDay} from '../nen/game/dong-ngay.js';
import {donVi,so,ten} from './loi-noi.js';

export const TUAN=3;
const dm=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7));

// Sát hạn: việc còn sót từ hôm trước mà hạn là hôm nay hoặc mai. Không thành một câu riêng: Dòng ngày đã bày hàng ấy, chỉ thiếu cái hạn.
// Trả về {id: 'nay' | 'mai'} để hàng ấy tự nói. Giờ hạn đã qua thì không còn là cơ nữa.
export function satHan(s,d){
  const ngay=today(d),phut=d.getHours()*60+d.getMinutes(),ra={};
  for(const t of s.tasks){
    if(t.period!=='once'||!t.due||t.due<ngay||daysBetween(ngay,t.due)>1||current(s,t,d)||pausedAt(t,ngay))continue;
    const x=itemOf(s,t.id),lam=plannedDay(s,t,ngay);
    if(lam&&lam<ngay&&x?.at==null&&!(t.due===ngay&&x?.by!=null&&x.by<=phut))ra[t.id]=t.due===ngay?'nay':'mai';
  }
  return ra;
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
  // Mười ngày gần đây nói đúng hơn cả quãng dài khi đà đang đổi. Ngày tạm dừng không tính là ngày bỏ trống.
  const ngayTinh=[];
  for(let x=theo[ngay]?ngay:shiftDay(ngay,-1);x>=ds[0]&&ngayTinh.length<28;x=shiftDay(x,-1))if(theo[x]||!pausedAt(t,x))ngayTinh.push(x);
  const gan=ngayTinh.slice(0,10);
  return {nhat:Math.max(...ds.map(x=>theo[x])),nay:Boolean(theo[ngay]),dai:ngayTinh.length,cua:gan.length,moiNgay:gan.reduce((n,x)=>n+(theo[x]??0),0)/gan.length};
}
// Nói đúng độ lớn: tám đề trong mười sáu ngày không phải là "mỗi ngày một đề".
const moiNgay=(x,dv)=>x>=5||Number.isInteger(x)?donVi(Math.ceil(x),dv):(x%1>.5?'gần '+donVi(Math.ceil(x),dv):x<1?'chưa tới '+donVi(1,dv):'hơn '+donVi(Math.floor(x),dv));
const canMoi=(x,con,dv)=>con>=7&&x<5?'mỗi tuần chừng '+donVi(Math.ceil(x*7),dv):'mỗi ngày '+moiNgay(x,dv);
function nhip(s,d,r,ngay){
  const ra=[];
  for(const t of s.tasks){
    if(t.period!=='long'||!t.due||!['count','minutes','percent'].includes(modeOf(t))||pausedAt(t,ngay)||current(s,t,d))continue;
    const toi=daysBetween(ngay,t.due),da=progressOf(s,t,d),thieu=t.target-da,n=toi>=2&&toi<=30&&thieu>0?daCua(s,t,d):null;
    if(!n||n.dai<7||!n.moiNgay)continue;
    const dv=modeOf(t)==='minutes'?'phút':modeOf(t)==='percent'?'%':t.unit||'phần',con=toi+(n.nay?0:1),moi=thieu/con, // hôm nay chưa ghi thì hôm nay vẫn còn làm được
      nut=[{nhan:'Ghi buổi',ghi:t.id},{nhan:'Đổi hạn',sua:t.id}];
    // Chỉ nói khi hụt thật mà vẫn trong tầm. Cần hơn cả ngày nhiều nhất từng ghi thì con số chỉ làm nản, không còn là cơ; bỏ bẵng hẳn thì người ấy tự biết.
    if(thieu>n.moiNgay*con*1.6&&moi<=n.nhat)ra.push({mat:'nhip',id:t.id,khoa:'nhip:'+t.id,gia:1,nut,
      cau:ten(t.title)+' được '+da+' trên '+donVi(t.target,dv)+'. Giữ nhịp '+so(n.cua)+' ngày qua thì đến '+dm(t.due)+' được chừng '+Math.round(da+n.moiNgay*con)+'. Muốn kịp, '+canMoi(moi,con,dv)+'.'});
  }
  return ra;
}
export const MAT={nhip};
// Con mắt nào bị gạt ba lần liền thì im ba mươi ngày.
export function biGat(r,mat,ngay){
  const x=r.noi.filter(x=>x.mat===mat&&x.ket).slice(-3);
  return x.length===3&&x.every(y=>y.ket==='thoi')&&daysBetween(x[2].day,ngay)<30;
}
// Mỗi ngày nhiều nhất một câu, bảy ngày nhiều nhất ba câu, không nói hai ngày liền. Kể cả câu của AI.
export const conLuot=(r,ngay)=>!r.noi.some(x=>daysBetween(x.day,ngay)<2)&&r.noi.filter(x=>daysBetween(x.day,ngay)<7).length<TUAN;
export const duocNoi=(r,c,ngay)=>Boolean(c)&&conLuot(r,ngay)&&!r.noi.some(x=>x.khoa===c.khoa)&&!biGat(r,c.mat,ngay);
export function quan(s,d,r){
  const ngay=today(d);
  return conLuot(r,ngay)?Object.values(MAT).flatMap(f=>f(s,d,r,ngay)).filter(c=>duocNoi(r,c,ngay)).sort((a,b)=>b.gia-a.gia||(a.khoa<b.khoa?-1:1))[0]??null:null;
}
// Câu đang hiện có còn đúng không sau khi sổ vừa đổi? Hết đúng thì rút, để không bao giờ nói về một việc như thể nó chưa xong.
const dang=(s,id,ngay)=>{const t=s.tasks.find(t=>t.id===id);return t&&[t.title,t.due,plannedDay(s,t,ngay),progressOf(s,t,new Date(ngay+'T12:00')),pausedAt(t,ngay),Boolean(s.grants[id+':all'])].join('|');};
export function conDung(s,d,c,truoc){
  const ngay=today(d);
  return !c?null:c.mat==='nhip'?(nhip(s,d,{noi:[]},ngay).some(x=>x.khoa===c.khoa&&x.cau===c.cau)?c:null):(c.ids??[]).every(id=>dang(s,id,ngay)===dang(truoc,id,ngay))?c:null;
}
