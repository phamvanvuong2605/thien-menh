// Quan Thế, Nhận Cơ. Hàm thuần: vào là bản lưu, sổ riêng và giờ hiện tại; ra là một câu hoặc không gì cả.
// Một luật: chỉ nối những điều người chơi đã tự viết. Không đoán người khác mất bao lâu, không hỏi, không chấm người.
import {current,daysBetween,modeOf,pausedAt,progressOf,recurring,shiftDay,dayDate,today} from '../nen/game/tasks.js';
import {itemOf,leftToday,planDay,plannedDay} from '../nen/game/dong-ngay.js';
import {cungNguoi,docDong,giongViec,noiNhau} from './doc-dong.js';
import {Hoa,donVi,gio,goi,ngayGoi,so,ten} from './loi-noi.js';

export const NGUONG={tuan:3,sucNgay:600,vietCach:10};
const ngayThang=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7));
// Cộng một khoảng người chơi tự ghi. "Ngày làm việc" thì bỏ thứ Bảy, Chủ nhật.
export function cong(day,k){
  if(!k.lamViec)return shiftDay(day,k.ngay);
  let x=day,n=k.ngay;
  while(n>0){x=shiftDay(x,1);const t=dayDate(x).getDay();if(t&&t<6)n--;}
  return x;
}
const doDai=k=>so(k.n)+' '+k.dv;

export function thay(s,d,r,doc=docDong){
  const ngay=today(d),viec=[],xong=[];
  for(const t of s.tasks){
    if(t.period!=='once')continue;
    const tin=doc(r.dong[t.id]??t.title,t.created||ngay);
    if(current(s,t,d)){const g=r.gui[t.id];xong.push({t,id:t.id,tin,ngay:g?.day??null,ve:Boolean(g?.ve)});continue;}
    if(pausedAt(t,ngay))continue;
    const it=itemOf(s,t.id),lam=plannedDay(s,t,ngay),han=t.due||s.tasks.find(x=>x.id===t.goal)?.due||'';
    viec.push({t,id:t.id,tin,han,lam,ghi:t.created||ngay,gio:it?.at??null,buoi:it?.part??null,phut:t.minutes||0,
      // Ngày cố định: có giờ hẹn, hoặc ngày nằm ngay trong dòng mà không phải hạn.
      dinh:lam&&(it?.at!=null||tin.ngay.includes(lam)&&!t.due)?lam:''});
  }
  return {s,d,r,ngay,viec,xong,goi:x=>ngayGoi(x,d)};
}
const keo=(id,to)=>({type:'dayMove',moves:[{id,to}]});

// 1. Khoảng: người chơi tự ghi việc này mất bao lâu, và tự ghi mốc nó phải xong. Hai điều ấy chưa gặp nhau.
function khoang(q){
  const ra=[];
  for(const v of q.viec){
    const k=v.tin.khoang;
    if(!k||v.tin.henSau&&!v.tin.nho||v.dinh&&v.dinh===v.lam&&v.gio!==null)continue;
    // Mốc phải xong: hạn của chính nó, hoặc ngày của dòng khác cùng nói tới một thứ. Cửa đóng là mốc bắt đầu, xét ở mắt sau.
    const moc=[];
    if(v.han&&v.han!==v.tin.dongCua)moc.push({day:v.han});
    for(const w of q.viec){
      if(w===v)continue;
      const chung=noiNhau(v.tin,w.tin),day=w.han||w.tin.dongCua||w.dinh;
      if(chung&&day&&day>q.ngay&&day>=v.ghi)moc.push({day,w});
    }
    if(!moc.length)continue;
    const m=moc.sort((a,b)=>a.day<b.day?-1:1)[0],lam=v.lam&&v.lam>q.ngay?v.lam:'',het=cong(lam||q.ngay,k),nay=cong(q.ngay,k);
    let tre=q.ngay;while(cong(shiftDay(tre,1),k)<=m.day)tre=shiftDay(tre,1);
    const conRong=daysBetween(q.ngay,tre);
    if(het<=m.day&&(lam||conRong>3))continue;
    const mocNoi=m.w?goi(m.w.tin.dong)+' là '+q.goi(m.day):'phải xong trước '+q.goi(m.day);
    const dau=goi(v.tin.dong)+': '+k.dong+' '+doDai(k)+(m.w?'. '+mocNoi:', '+mocNoi)+'. ';
    if(nay>m.day)ra.push({mat:'khoang',id:v.id,ids:[v.id,m.w?.id],khoa:'khoang:'+v.id+':qua',gia:.85,
      cau:dau+'Bắt đầu ngay hôm nay cũng tới '+q.goi(nay)+' mới đủ.',nut:[{nhan:'Sửa việc này',sua:v.id}]});
    else ra.push({mat:'khoang',id:v.id,ids:[v.id,m.w?.id],khoa:'khoang:'+v.id+':'+tre,gia:conRong<=1?1:.9,
      cau:dau+(lam?Hoa(q.goi(lam))+' mới bắt đầu thì tới '+q.goi(het)+' mới xong. ':'')+(conRong?'Muộn nhất là bắt đầu '+q.goi(tre)+'.':'Hôm nay là ngày cuối còn vừa.'),
      nut:[{nhan:'Đưa lên hôm nay',lenh:keo(v.id,q.ngay)}]});
  }
  return ra;
}
// 2. Cửa: có nơi sắp thôi nhận, sắp hết giữ chỗ, mà việc vẫn để ngỏ hoặc xếp sau ngày ấy.
function cua(q){
  const ra=[];
  for(const v of q.viec)if(v.tin.dongCua&&v.tin.dongCua>=q.ngay&&daysBetween(q.ngay,v.tin.dongCua)<=7){
    const day=v.tin.dongCua,con=daysBetween(q.ngay,day),ban=q.viec.filter(w=>w!==v&&noiNhau(v.tin,w.tin)&&(!w.lam||w.lam>day)&&!w.dinh);
    const ngo=!v.lam||v.lam>day;
    if(!ngo&&!ban.length||ngo&&!ban.length&&con>3)continue;
    const w=ban[0];
    ra.push({mat:'cua',id:(w??v).id,ids:[v.id,w?.id],khoa:'cua:'+v.id,gia:.85,
      cau:goi(v.tin.dong)+': '+(con?'tới '+q.goi(day)+' là hết, còn '+so(con)+' ngày. ':'hôm nay là ngày cuối. ')+(w?goi(w.tin.dong)+(w.lam?' đang xếp '+q.goi(w.lam)+'.':' vẫn chưa có ngày.'):'Việc này vẫn chưa có ngày.'),
      nut:[{nhan:con?'Xếp vào ngày mai':'Làm hôm nay',lenh:keo((w??v).id,con?shiftDay(q.ngay,1):q.ngay)}]});
  }
  return ra;
}
// 3. Sau: việc chuẩn bị đang nằm sau đúng điều nó chuẩn bị cho.
function sau(q){
  const ra=[];
  for(const v of q.viec){
    if(!v.tin.chuanBi||!v.lam||v.dinh||v.gio!==null)continue;
    for(const w of q.viec){
      if(w===v||!w.dinh||w.dinh<=q.ngay||w.dinh>=v.lam||w.tin.chuanBi&&w.gio===null)continue;
      const chung=noiNhau(v.tin,w.tin);
      if(!chung)continue;
      ra.push({mat:'sau',id:v.id,ids:[v.id,w.id],khoa:'sau:'+v.id+':'+w.id,gia:.95,
        cau:goi(v.tin.dong)+' đang xếp '+q.goi(v.lam)+', mà '+goi(w.tin.dong)+' đã là '+q.goi(w.dinh)+'.',
        nut:[{nhan:'Đưa lên '+(daysBetween(q.ngay,w.dinh)>1?'ngày mai':'hôm nay'),lenh:keo(v.id,daysBetween(q.ngay,w.dinh)>1?shiftDay(q.ngay,1):q.ngay)}]});
    }
  }
  return ra;
}
// 4. Bỏ: một dòng đã xong nói rằng chuyện ấy hủy hay dời rồi, các dòng ăn theo vẫn còn nằm đó.
function bo(q){
  const ra=[];
  for(const x of q.xong){
    if(!x.tin.bo||x.ngay&&daysBetween(x.ngay,q.ngay)>14)continue;
    const cu=x.tin.ngay[0],moi=x.tin.ngay[1];
    const theo=q.viec.filter(v=>v.ghi<=(x.ngay??q.ngay)&&(noiNhau(x.tin,v.tin)||cu&&moi&&v.tin.ngay.includes(cu)&&[...x.tin.tu].some(c=>v.tin.tu.has(c)))&&!(moi&&v.tin.ngay.includes(moi)));
    if(!theo.length)continue;
    ra.push({mat:'bo',id:theo[0].id,ids:[x.id,...theo.map(v=>v.id)],khoa:'bo:'+x.id,gia:.95,
      cau:'Sổ đã ghi '+ten(x.tin.dong)+'. '+theo.slice(0,2).map(v=>goi(v.tin.dong)).join(' và ')+(theo.length>2?' cùng '+so(theo.length-2)+' việc nữa':'')+' vẫn còn nằm đó.',
      nut:[{nhan:'Xem lại',sua:theo[0].id}]});
  }
  return ra;
}
// 5. Hẹn: người ta hẹn ngày trả lời, ngày ấy qua rồi mà sổ chưa có gì.
function hen(q){
  const ra=[],noi=(v,day,gui)=>{
    const qua=daysBetween(day,q.ngay);
    if(qua<1||qua>45)return;
    // Có dòng ghi sau ngày ấy cùng nói tới thì coi như đã có chuyển động.
    if([...q.viec,...q.xong].some(w=>w.id!==v.id&&(w.ghi??w.t.created)>day&&noiNhau(v.tin,w.tin)))return;
    const ai=v.tin.nguoi?.goi;
    ra.push({mat:'hen',id:v.id,ids:[v.id],khoa:'hen:'+v.id,gia:.8,
      cau:goi(v.tin.dong)+(gui?' đi từ '+ngayThang(gui)+'. ':'. ')+'Ngày hẹn là '+ngayThang(day)+', tới nay đã qua '+so(qua)+' ngày mà sổ chưa có gì.',
      nut:[{nhan:'Hỏi lại hôm nay',ghi:'Hỏi lại '+(ai?ai+' ':'')+'về “'+v.t.title.slice(0,50)+'”'},{nhan:'Đã có rồi',cham:{loai:'ve',id:v.id,ai:v.tin.nguoi?.khoa}}]});
  };
  for(const v of q.viec)if(v.tin.hen&&v.tin.cho)noi(v,v.tin.hen);
  for(const x of q.xong)if(x.ngay&&!x.ve&&x.tin.nho&&x.tin.henSau)noi(x,cong(x.ngay,x.tin.henSau),x.ngay);
  return ra;
}
// 6. Viết lại: cùng một việc đã được ghi nhiều lần mà chưa lần nào làm.
function vietLai(q){
  const ra=[],dung=new Set();
  for(const v of [...q.viec].sort((a,b)=>a.ghi<b.ghi?-1:1)){
    if(dung.has(v.id))continue;
    const nhom=[v,...q.viec.filter(w=>w!==v&&!dung.has(w.id)&&w.ghi>=v.ghi&&!w.dinh&&giongViec(v.tin,w.tin))],moi=nhom.at(-1);
    if(nhom.length<2||new Set(nhom.map(x=>x.ghi)).size<2||daysBetween(v.ghi,moi.ghi)<NGUONG.vietCach&&nhom.length<3||nhom.some(x=>x.dinh))continue;
    if(nhom.some(x=>x.lam&&x.lam>q.ngay))continue; // đã chọn được ngày rồi
    nhom.forEach(x=>dung.add(x.id));
    ra.push({mat:'vietlai',id:moi.id,ids:nhom.map(x=>x.id),khoa:'vietlai:'+v.id,gia:.8,
      cau:goi(v.tin.dong)+' ghi lần đầu '+ngayThang(v.ghi)+', tới nay là '+so(nhom.length)+' lần. Lần này chọn cho nó một ngày nhé?',nut:[{nhan:'Chọn ngày',sua:moi.id}]});
  }
  return ra;
}
// 7. Gặp: đã hẹn gặp một người, và có việc khác cần chính người ấy.
function gap(q,chi){
  const ra=[],HEN_GAP=/^(?:đi )?(?:gặp|họp|hẹn|ăn|cà phê|cafe|cf|uống|học|dự|đón|thăm|ghé|qua)(?=\s)/iu;
  for(const h of q.viec){
    const n=h.lam?daysBetween(q.ngay,h.lam):-1;
    if(!h.tin.nguoi||n<0||n>(chi?14:2)||!(h.dinh&&(h.gio!==null||h.buoi)&&!h.tin.nho||HEN_GAP.test(h.t.title)&&h.dinh))continue;
    for(const v of q.viec){
      if(v===h||v.dinh||!v.tin.nho||v.tin.cho||!cungNguoi(h.tin.nguoi,v.tin.nguoi)||v.lam&&v.lam<=h.lam||v.han&&v.han<h.lam)continue;
      ra.push({mat:'gap',id:v.id,ids:[v.id,h.id],khoa:'gap:'+v.id+':'+h.id,gia:.6,
        cau:Hoa(q.goi(h.lam))+' bạn gặp '+h.tin.nguoi.goi+'. '+goi(v.tin.dong)+(v.lam?' đang xếp sau buổi ấy.':' vẫn chưa có ngày.'),nut:[{nhan:'Để chung ngày ấy',lenh:keo(v.id,h.lam)}]});
    }
  }
  return ra;
}
// 8. Chìm: một việc phải nhờ người khác, để ngỏ đã lâu, trong khi một mốc khác trong sổ cũng nhắc tới nó sắp tới.
//    Không nối được với mốc nào thì im: để ngỏ là quyền của người chơi.
function chim(q){
  const ra=[];
  for(const v of q.viec){
    if(!v.tin.nho||v.tin.cho||v.dinh||v.han||v.lam&&v.lam>=q.ngay)continue;
    const w=q.viec.find(w=>w!==v&&noiNhau(v.tin,w.tin)&&(w.han||w.lam||w.dinh)>q.ngay&&daysBetween(q.ngay,w.han||w.lam||w.dinh)<=10),cu=daysBetween(v.lam||v.ghi,q.ngay);
    if(!w||cu<4)continue;
    const day=w.han||w.lam;
    ra.push({mat:'chim',id:v.id,ids:[v.id,w.id],khoa:'chim:'+v.id,gia:.75,
      cau:goi(v.tin.dong)+(v.lam?' định làm từ '+ngayThang(v.lam):' ghi từ '+ngayThang(v.ghi)+', chưa có ngày')+'. '+goi(w.tin.dong)+' là '+q.goi(day)+'.',nut:[{nhan:'Làm hôm nay',lenh:keo(v.id,q.ngay)}]});
  }
  return ra;
}
// 9. Đè: một việc người chơi ghi là cả ngày hay tới cuối buổi, và một hẹn khác rơi vào trong đó. Trùng giờ thường thì Dòng ngày đã báo.
const BUOI={sáng:[360,690],trưa:[690,810],chiều:[810,1080],tối:[1080,1380],đêm:[1200,1439]};
function de(q){
  const ra=[];
  for(const a of q.viec)for(const b of q.viec){
    if(a===b||!a.dinh||a.dinh!==b.dinh||a.dinh<q.ngay||daysBetween(q.ngay,a.dinh)>14||b.gio===null&&!BUOI[b.buoi])continue;
    const x=a.tin.caNgay?[a.gio??480,1200]:a.tin.toiCuoi&&a.gio!==null?[a.gio,1439]:a.gio!==null&&a.phut>=240&&b.gio===null?[a.gio,a.gio+a.phut]:null;
    if(!x)continue;
    const y=b.gio!==null?[b.gio,b.gio+1]:BUOI[b.buoi];
    if(b.gio!==null?y[0]<x[0]||y[0]>=x[1]:x[0]>y[0]||x[1]<y[1])continue;
    ra.push({mat:'de',id:b.id,ids:[a.id,b.id],khoa:'de:'+[a.id,b.id].sort().join(':'),gia:.95,
      cau:Hoa(q.goi(a.dinh))+' có '+goi(a.tin.dong)+', cùng lúc với '+goi(b.tin.dong)+'.',nut:[{nhan:'Xem ngày ấy',xem:a.dinh}]});
  }
  return ra;
}
// 10. Dồn: thời lượng người chơi tự ghi cho một ngày cộng lại vượt mười giờ, mà trước đó còn ngày trống.
function don(q){
  const mem=x=>x.phut&&x.gio===null&&x.lam&&!x.dinh;
  const tai=day=>q.viec.filter(v=>(v.lam===day)&&v.phut),tong=l=>l.reduce((n,v)=>n+v.phut,0);
  const nho=new Map(),rong=day=>{if(!nho.has(day))nho.set(day,tinh(day));return nho.get(day);};
  const tinh=day=>{const p=planDay(q.s,q.d,day),lap=p.order.filter(j=>recurring(q.s.tasks.find(t=>t.id===j.id))).reduce((n,j)=>n+j.need,0);return Math.min(NGUONG.sucNgay,p.room)-lap-tong(tai(day).filter(v=>v.gio===null));};
  for(let i=1;i<=7;i++){
    const day=shiftDay(q.ngay,i),l=tai(day),can=tong(l);
    if(l.length<2||can<=NGUONG.sucNgay)continue;
    for(const v of l.filter(mem).sort((a,b)=>b.phut-a.phut))for(let j=0;j<i;j++){
      const to=shiftDay(q.ngay,j);
      if(rong(to)<v.phut||can-v.phut>NGUONG.sucNgay&&l.length>2&&can-v.phut>=can*.8)continue;
      return [{mat:'don',id:v.id,ids:l.map(x=>x.id),khoa:'don:'+day,gia:.85,
        cau:Hoa(q.goi(day))+' đang có '+so(l.length)+' việc, cộng lại '+gio(can)+'. '+Hoa(q.goi(to))+' còn chỗ cho '+goi(v.tin.dong)+'.',nut:[{nhan:'Dời lên '+q.goi(to),lenh:keo(v.id,to)}]}];
    }
  }
  return [];
}
// 11. Nhịp: mục tiêu có số, có hạn gần. So phần còn lại với buổi nhiều nhất người chơi từng ghi, không so với kỳ vọng nào.
export function nhipCua(s,t,d){
  const ngay=today(d),theo={};
  for(const w of s.journeyWork??[]){
    if(w.retracted||w.day>ngay||daysBetween(w.day,ngay)>28)continue;
    const n=w.task===t.id?w.remaining:w.links.filter(l=>l.task===t.id).reduce((n,l)=>n+Math.floor(l.amount*w.remaining/w.amount),0);
    if(n)theo[w.day]=(theo[w.day]??0)+n;
  }
  const x=Object.values(theo);
  return x.length>=3?{buoi:x.length,nhat:Math.max(...x),tb:x.reduce((a,b)=>a+b,0)/x.length,dai:Math.max(7,daysBetween(Object.keys(theo).sort()[0],ngay)+1)}:null;
}
function nhip(q){
  const ra=[];
  for(const t of q.s.tasks){
    if(!t.due||recurring(t)||!['count','minutes','percent'].includes(modeOf(t))||pausedAt(t,q.ngay)||current(q.s,t,q.d))continue;
    const con=daysBetween(q.ngay,t.due),thieu=t.target-progressOf(q.s,t,q.d),n=con>=2&&con<=30&&thieu>0?nhipCua(q.s,t,q.d):null;
    if(!n)continue;
    const dv=modeOf(t)==='minutes'?'phút':modeOf(t)==='percent'?'%':t.unit||'phần',moi=Math.ceil(thieu/con),tb=n.buoi/n.dai*n.tb;
    if(moi>n.nhat)ra.push({mat:'nhip',id:t.id,ids:[t.id],khoa:'nhip:'+t.id+':2',gia:.85,cau:ten(t.title)+' còn '+donVi(thieu,dv)+' trong '+so(con)+' ngày, tức mỗi ngày '+donVi(moi,dv)+'. Buổi nhiều nhất gần đây là '+donVi(n.nhat,dv)+'.',nut:[{nhan:'Sửa đích hoặc hạn',sua:t.id}]});
    else if(thieu>tb*con*1.6)ra.push({mat:'nhip',id:t.id,ids:[t.id],khoa:'nhip:'+t.id+':1',gia:.65,cau:ten(t.title)+' còn '+donVi(thieu,dv)+' trong '+so(con)+' ngày. '+Hoa(so(n.dai))+' ngày qua bạn ghi '+so(n.buoi)+' buổi, mỗi buổi chừng '+donVi(Math.round(n.tb),dv)+'. Phần còn lại cần '+so(Math.ceil(thieu/n.tb))+' buổi như thế.',nut:[{nhan:'Sửa đích hoặc hạn',sua:t.id}]});
  }
  return ra;
}
// 12. Sát: phải xin hay nhờ một người có tên, mà ngày định làm chỉ cách hạn nhiều nhất một ngày.
function sat(q){
  const ra=[];
  for(const v of q.viec){
    if(!v.tin.nho||v.tin.cho||!v.tin.nguoi||!v.han||!v.lam||v.gio!==null||v.lam<=q.ngay)continue;
    const nay=daysBetween(q.ngay,v.han),con=daysBetween(v.lam,v.han);
    if(con>1||nay<4||nay>30)continue;
    const lan=q.r.lan.filter(l=>l.khoa===v.tin.nguoi.khoa).at(-1),ai=v.tin.nguoi.goi;
    ra.push({mat:'sat',id:v.id,ids:[v.id],khoa:'sat:'+v.id,gia:lan&&lan.ngay>con?.9:.7,
      cau:goi(v.tin.dong)+' đang xếp '+q.goi(v.lam)+', '+(con?'sát trước hạn một ngày':'đúng ngày hạn')+'. '+(lan?'Lần trước '+ai+' mất '+so(lan.ngay)+' ngày.':'Làm hôm nay thì '+ai+' có '+so(nay)+' ngày.'),nut:[{nhan:'Đưa lên hôm nay',lenh:keo(v.id,q.ngay)}]});
  }
  return ra;
}

export const MAT={khoang,cua,sau,bo,hen,vietLai,gap,chim,de,don,nhip,sat};
// Con mắt nào bị gạt ba lần liền thì im ba mươi ngày.
function biGat(r,mat,ngay){
  const x=r.noi.filter(x=>x.mat===mat&&x.ket).slice(-3);
  return x.length===3&&x.every(y=>y.ket==='thoi')&&daysBetween(x[2].day,ngay)<30;
}
const tatCa=(q,chi,tat)=>Object.entries(MAT).filter(([k])=>!tat.includes(k)).flatMap(([,f])=>f(q,chi));
// luc: 'nhin' mở sổ ra xem; 'ghi' vừa ghi xong những dòng `ids`. `doc` là bộ đọc dòng, tầng AI thay được.
export function quan(s,d,r,{luc='nhin',ids=null,doc=docDong,tat=[]}={}){
  const q=thay(s,d,r,doc),ngay=q.ngay,ghi=luc==='ghi';
  if(!ghi&&(r.noi.some(x=>x.day===ngay)||r.noi.filter(x=>daysBetween(x.day,ngay)<7).length>=NGUONG.tuan))return null;
  return tatCa(q,ghi,tat).filter(c=>(!ghi||c.ids.some(i=>ids.includes(i)))&&!r.noi.some(x=>x.khoa===c.khoa)&&!biGat(r,c.mat,ngay)).sort((a,b)=>b.gia-a.gia||(a.khoa<b.khoa?-1:1))[0]??null;
}
// Lúc buông: trong những việc sắp để sang mai, để việc nào thì mai không còn vừa. Không có thì nói là không có.
export function buong(s,d,r,plan=planDay(s,d),{doc=docDong}={}){
  const ids=leftToday(s,plan);
  if(!ids.length)return null;
  const q=thay(s,d,r,doc),mai=shiftDay(q.ngay,1);
  for(const v of q.viec){
    if(!ids.includes(v.id))continue;
    const k=v.tin.khoang,w=q.viec.find(w=>w!==v&&(w.dinh===mai)&&v.tin.chuanBi&&noiNhau(v.tin,w.tin));
    const han=v.han&&v.han!==v.tin.dongCua?v.han:'',nay=han?daysBetween(q.ngay,han):0;
    const cau=v.tin.dongCua===q.ngay?'hôm nay là ngày cuối.':
      k&&han&&cong(q.ngay,k)<=han&&cong(mai,k)>han?'mai mới bắt đầu thì '+doDai(k)+' là qua '+q.goi(han)+'.':
      w?goi(w.tin.dong)+' là ngày mai.':
      v.tin.nho&&!v.tin.cho&&v.tin.nguoi&&nay>=1&&nay<=4?'tối nay thì '+v.tin.nguoi.goi+' có '+so(nay)+' ngày, mai thì '+(nay>1?'còn '+so(nay-1):'đã là ngày hạn')+'.':null;
    if(cau)return {mat:'buong',id:v.id,ids,tru:v.id,khoa:'buong:'+v.id+':'+q.ngay,cau:ids.length>1?'Để mai được, trừ '+goi(v.tin.dong)+': '+cau:goi(v.tin.dong)+': '+cau};
  }
  return ids.length<2?null:{mat:'yen',ids,tru:null,cau:'Để mai được cả. Theo những gì sổ đang ghi thì chưa việc nào vì thế mà lỡ.'};
}
