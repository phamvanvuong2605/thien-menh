// Quan Thế, Nhận Cơ. Hàm thuần: vào là bản lưu và giờ hiện tại, ra là một câu hoặc không gì cả.
// Luật nền: phỏng đoán chỉ dùng để quyết định có nên nói. Lời nói ra chỉ chứa điều đếm được từ sổ.
import {current,daysBetween,modeOf,pausedAt,progressOf,recurring,shiftDay,today} from '../../nen/game/tasks.js';
import {itemOf,leftToday,planDay,plannedDay} from '../../nen/game/dong-ngay.js';
import {CHO,cungNguoi,docLoi,dongTu,goiAi,huongToi,kipCho,laBuoiGap} from './doc-loi.js';
import {lechCua} from './so-rieng.js';
import {donVi,gio,ngayGoi,so,ten,Hoa} from './loi-noi.js';

export const NGUONG={doi:.2,buong:.08,hep:.25,tuan:3,hoiCach:10,xaGap:14,xaDon:7,daySuc:360};

// ---- Quan Thế: những việc còn mở, ngày người chơi đang định làm, và ngày hạn ----
export function thay(s,d,r,doc=docLoi){
  const ngay=today(d),viec=[];
  for(const t of s.tasks){
    if(t.period!=='once'||current(s,t,d)||pausedAt(t,ngay))continue;
    const it=itemOf(s,t.id),lam=plannedDay(s,t,ngay),me=s.tasks.find(x=>x.id===t.goal),loi=doc(t.title),han=t.due||me?.due||'';
    const doi=r.tra[t.id]==='co'?'chac':r.tra[t.id]==='khong'?'khong':loi.doi;
    // Ngày làm đã trôi qua thì sớm nhất là hôm nay. Để ngỏ mà có hạn thì coi như sát hạn: hơn nửa số lượt nộp thật rơi vào đó.
    const dinh=lam?lam<ngay?ngay:lam:han&&han>=ngay?han:'';
    viec.push({t,id:t.id,loi:{...loi,doi},han,lam,dinh,gio:it?.at??null,ngo:!lam,phut:t.minutes||0,dem:r.doi[t.id]??0});
  }
  return {s,d,r,ngay,viec};
}
const kip=(q,v,n)=>kipCho(v.loi.kieu,n,lechCua(q.r,v.loi.ai?.khoa,v.loi.kieu,CHO[v.loi.kieu].m));

// ---- Năm con mắt ----
// 1. Đợi: phần của mình ngắn, phần của người khác dài, mà ngày định làm lại sát hạn.
function doi(q){
  const ra=[];
  for(const v of q.viec){
    if(v.loi.doi!=='chac'||!v.han||v.han<=q.ngay||v.gio!==null||!v.dinh||v.dinh<=q.ngay)continue;
    const nay=daysBetween(q.ngay,v.han),sau=Math.max(0,daysBetween(v.dinh,v.han)-v.dem);
    const duoc=kip(q,v,nay),mat=duoc-kip(q,v,sau);
    if(mat<NGUONG.doi)continue;
    const ai=goiAi(v.loi),conSau=daysBetween(v.dinh,v.han);
    ra.push({mat:'doi',id:v.id,khoa:'doi:'+v.id,gia:mat*(v.t.priority==='Cao'?1.3:1),
      cau:dongTu(v.t.title)+' hôm nay, '+ai+' có '+so(nay)+' ngày. Để tới '+ngayGoi(v.dinh,q.d)+(conSau?' thì còn '+so(conSau)+'.':' thì đã là ngày hạn.'),
      nut:[{nhan:'Đưa lên hôm nay',lenh:{type:'dayMove',moves:[{id:v.id,to:q.ngay}]}}]});
  }
  return ra;
}
// 2. Gặp: một buổi đã hẹn và một việc khác cùng nhắc tới một người.
function gap(q,chi){
  const ra=[];
  const hen=q.viec.filter(v=>v.loi.ai&&v.lam&&v.lam>=q.ngay&&daysBetween(q.ngay,v.lam)<=NGUONG.xaGap&&(v.gio!==null&&v.loi.doi!=='chac'||laBuoiGap(v.t.title)));
  for(const h of hen)for(const v of q.viec){
    if(v===h||hen.includes(v)||v.gio!==null||['hang','giay','don'].includes(v.loi.kieu)||!cungNguoi(h.loi.ai,v.loi.ai)||!huongToi(v.t.title))continue;
    const gan=daysBetween(q.ngay,h.lam);
    if(!chi&&gan>2||v.han&&v.han<h.lam)continue;
    const ai=h.loi.ai.goi,lucHen=Hoa(ngayGoi(h.lam,q.d))+' bạn gặp '+ai+'.';
    // Đã định làm trước buổi gặp thì thôi, trừ khi việc vẫn để ngỏ.
    if(v.lam&&v.lam<=h.lam)continue;
    const trao=/^(?:gửi|gởi|đưa|nộp|trình|trả|làm|viết|soạn|sửa)\s/iu.test(v.t.title);
    ra.push({mat:'gap',id:v.id,khoa:'gap:'+v.id+':'+h.id,gia:.45,
      cau:lucHen+' '+(trao&&v.lam?ten(v.t.title)+' đang xếp sau buổi ấy.':trao?ten(v.t.title)+' xong trước hôm ấy thì đưa tận tay được.':ten(v.t.title)+' nói luôn hôm ấy cũng được.'),
      nut:[{nhan:trao?'Xếp trước buổi gặp':'Để chung ngày ấy',lenh:{type:'dayMove',moves:[{id:v.id,to:trao&&gan>0?shiftDay(h.lam,-1):h.lam}]}}]});
  }
  return ra;
}
// 3. Chờ: đã gửi đi, sổ đã gạch, mà kết quả chưa về.
export function mocNhac(r,c){
  const lech=lechCua(r,c.khoa,c.kieu,CHO[c.kieu].m),thuong=Math.max(2,Math.ceil(CHO[c.kieu].m*lech*Math.exp(.84*CHO[c.kieu].r)));
  if(!c.han)return shiftDay(c.gui,thuong);
  const rong=daysBetween(c.gui,c.han);
  return rong<2?null:shiftDay(c.gui,Math.max(1,Math.min(thuong,Math.floor(rong/2))));
}
function cho(q){
  const ra=[];
  for(const [id,c] of Object.entries(q.r.cho)){
    const moc=mocNhac(q.r,c);
    if(!moc||q.ngay<moc||c.han&&c.han<=q.ngay)continue;
    const qua=daysBetween(c.gui,q.ngay),con=c.han?daysBetween(q.ngay,c.han):0,ai=c.goi||goiAi({kieu:c.kieu});
    const vat=c.kieu==='hang'?'chưa thấy ghi là hàng đã về':'chưa thấy ghi '+ai+' đáp lại';
    ra.push({mat:'cho',id,khoa:'cho:'+id,gia:c.han?.5:.3,
      cau:ten(c.ten)+' đã đi '+so(qua)+' ngày, '+vat+'.'+(con?' Còn '+so(con)+' ngày, hỏi lại hôm nay vẫn kịp tính cách khác.':''),
      nut:[{nhan:'Hỏi lại hôm nay',ghi:'Hỏi lại '+(c.goi?c.goi+' ':'')+'về “'+c.ten.slice(0,60)+'”'},{nhan:'Đã có rồi',cham:{loai:'ve',id}},{nhan:'Không cần nữa',cham:{loai:'thoiCho',id}}]});
  }
  return ra;
}
// 4. Dồn: từng ngày thì ổn, nhưng một ngày sắp tới đang ôm quá sức trong khi hôm nay còn chỗ.
export function sucNgay(s,d){
  const ngay=today(d),tong={};
  for(const [k,g] of Object.entries(s.grants)){
    if(!g.day||g.day>=ngay||daysBetween(g.day,ngay)>28)continue;
    if(g.type==='focus')tong[g.day]=(tong[g.day]??0)+(g.minutes??Math.floor((g.seconds??0)/60));
    else if(g.type==='task'){const t=s.tasks.find(x=>k.startsWith(x.id+':'));if(t?.minutes&&modeOf(t)==='check')tong[g.day]=(tong[g.day]??0)+t.minutes;}
  }
  const x=Object.values(tong).filter(Boolean);
  return x.length>=5?{phut:Math.max(120,...x),biet:true}:{phut:NGUONG.daySuc,biet:false};
}
function don(q){
  const suc=sucNgay(q.s,q.d),nha=x=>x.phut&&x.gio===null&&x.dinh;
  const tai=day=>q.viec.filter(v=>v.dinh===day&&nha(v)),tong=l=>l.reduce((n,v)=>n+v.phut,0);
  const cho=day=>{const p=planDay(q.s,q.d,day),lap=p.order.filter(j=>recurring(q.s.tasks.find(t=>t.id===j.id))).reduce((n,j)=>n+j.need,0);return Math.min(suc.phut,p.room)-lap;};
  const nay=cho(q.ngay)-tong(tai(q.ngay));
  for(let i=1;i<=NGUONG.xaDon;i++){
    const day=shiftDay(q.ngay,i),l=tai(day),can=tong(l);
    if(l.length<2||can<=cho(day))continue;
    const bung=[...l].sort((a,b)=>b.phut-a.phut).find(v=>v.phut<=nay&&can-v.phut<=cho(day));
    if(!bung)continue;
    return [{mat:'don',id:bung.id,khoa:'don:'+day,gia:.5,
      cau:Hoa(ngayGoi(day,q.d))+' đang dồn '+so(l.length)+' việc, chừng '+gio(can)+'. Hôm nay còn chỗ cho '+ten(bung.t.title)+'.',
      nut:[{nhan:'Đưa lên hôm nay',lenh:{type:'dayMove',moves:[{id:bung.id,to:q.ngay}]}}]}];
  }
  return [];
}
// 4b. Khoảng: việc cần một quãng dài liền, mà từ giờ tới hạn chỉ một ngày có.
function khoang(q){
  const ra=[],bo=new Map(),quang=day=>{
    if(!bo.has(day)){
      const p=planDay({...q.s,tasks:q.s.tasks.filter(t=>itemOf(q.s,t.id)?.at!=null)},q.d,day);
      bo.set(day,p.gaps.reduce((m,g)=>g[1]-g[0]>m[1]-m[0]?g:m,[0,0]));
    }
    return bo.get(day);
  };
  for(const v of q.viec){
    if(v.phut<90||!v.han||v.gio!==null)continue;
    const n=daysBetween(q.ngay,v.han);
    if(n<2||n>10)continue;
    const vua=[];
    for(let i=0;i<=n;i++){const day=shiftDay(q.ngay,i),g=quang(day);if(g[1]-g[0]>=v.phut)vua.push([day,g]);}
    if(vua.length!==1||v.dinh===vua[0][0])continue;
    const [day,g]=vua[0];
    ra.push({mat:'khoang',id:v.id,khoa:'khoang:'+v.id,gia:.5,
      cau:'Từ nay tới hạn, chỉ '+ngayGoi(day,q.d)+' là còn trống liền '+gio(v.phut)+' cho '+ten(v.t.title)+'.',
      nut:[{nhan:'Giữ ngày ấy',lenh:{type:'dayMove',moves:[{id:v.id,to:day}]}}]});
  }
  return ra;
}
// 5. Nhịp: mục tiêu đo được, có hạn, và nhịp đang đi không tới. Chỉ nói khi đủ lần ghi để đếm.
export function nhipCua(s,t,d){
  const ngay=today(d),theo={};
  for(const w of s.journeyWork??[]){
    if(w.retracted||daysBetween(w.day,ngay)>28||w.day>ngay)continue;
    const n=w.task===t.id?w.remaining:w.links.filter(l=>l.task===t.id).reduce((n,l)=>n+Math.floor(l.amount*w.remaining/w.amount),0);
    if(n)theo[w.day]=(theo[w.day]??0)+n;
  }
  const days=Object.keys(theo).sort();
  if(days.length<4)return null;
  const dai=Math.max(7,daysBetween(days[0],ngay)+1);
  if(dai<10)return null;
  return {buoi:days.length,dai,moi:Object.values(theo).reduce((a,b)=>a+b,0)/days.length};
}
function nhip(q){
  const ra=[];
  for(const t of q.s.tasks){
    if(!t.due||recurring(t)||!['count','minutes','percent'].includes(modeOf(t))||pausedAt(t,q.ngay)||current(q.s,t,q.d))continue;
    const con=daysBetween(q.ngay,t.due),thieu=t.target-progressOf(q.s,t,q.d),n=con>=2&&thieu>0?nhipCua(q.s,t,q.d):null;
    if(!n)continue;
    const can=Math.ceil(thieu/n.moi),se=Math.round(n.buoi/n.dai*con);
    if(can<=se*1.15||can-se<2)continue;
    const dv=modeOf(t)==='minutes'?'phút':modeOf(t)==='percent'?'%':t.unit||'phần',duoc=can<=con*.85;
    ra.push({mat:'nhip',id:t.id,khoa:'nhip:'+t.id+':'+(duoc?1:2),gia:duoc?.4:.45,
      cau:ten(t.title)+' còn '+donVi(thieu,dv)+', '+so(con)+' ngày. '+(duoc?'Mỗi buổi của bạn được chừng '+donVi(Math.round(n.moi),dv)+', vậy cần '+so(can)+' buổi. Nhịp gần đây chỉ cho '+(se?so(se):'chưa tới một')+'.':
        'Cứ mỗi buổi '+donVi(Math.round(n.moi),dv)+' như gần đây thì ngày nào cũng làm vẫn chưa đủ. Sửa đích hay lùi hạn, bây giờ dễ hơn sát ngày.'),
      nut:[duoc?{nhan:'Thêm buổi hôm nay',ghi:t.title.slice(0,70)+' hôm nay'}:{nhan:'Sửa mục tiêu',sua:t.id}]});
  }
  return ra;
}

// ---- Có nên mở lời không ----
const daNoi=(r,khoa)=>r.noi.some(x=>x.khoa===khoa);
const trong=(r,ngay,n)=>r.noi.filter(x=>daysBetween(x.day,ngay)<n).length;
// Con mắt nào liên tiếp bị gạt thì phải thấy rõ hơn mới được nói; ba lần liền thì im hẳn ba mươi ngày.
function tuChe(r,mat,ngay){
  const x=r.noi.filter(x=>x.mat===mat&&x.ket).slice(-3);
  let n=0;
  for(const y of [...x].reverse()){if(y.ket!=='thoi')break;n++;}
  return n>=3&&daysBetween(x.at(-1).day,ngay)<30?Infinity:1+n*.4;
}
// Câu hỏi duy nhất: chỉ khi chưa rõ có phải đợi ai không, và câu trả lời đổi được việc nên làm hôm nay.
function hoi(q,chi){
  if(q.r.hoi.some(x=>daysBetween(x,q.ngay)<NGUONG.hoiCach))return null;
  for(const v of q.viec){
    if(chi&&!chi.includes(v.id)||v.loi.doi!=='ngo'||q.r.tra[v.id]||!v.han||v.gio!==null||!v.dinh||v.dinh<=q.ngay)continue;
    const nay=daysBetween(q.ngay,v.han),sau=Math.max(0,daysBetween(v.dinh,v.han)-v.dem);
    if(kip(q,v,nay)-kip(q,v,sau)<NGUONG.doi)continue;
    return {hoi:true,mat:'hoi',id:v.id,khoa:'hoi:'+v.id,cau:ten(v.t.title)+' có phần nào phải đợi người khác không?',
      nut:[{nhan:'Có',cham:{loai:'tra',id:v.id,la:'co'}},{nhan:'Không',cham:{loai:'tra',id:v.id,la:'khong'}}]};
  }
  return null;
}
export const MAT={doi,gap,cho,don,khoang,nhip};
// luc: 'nhin' mở sổ ra xem; 'ghi' vừa ghi xong những dòng `ids`.
export function quan(s,d,r,{luc='nhin',ids=null,doc=docLoi,tat=[]}={}){
  const q=thay(s,d,r,doc),ngay=q.ngay;
  if(luc==='nhin'&&(r.noi.some(x=>x.day===ngay)||trong(r,ngay,7)>=NGUONG.tuan))return null;
  let ra=Object.entries(MAT).filter(([k])=>!tat.includes(k)).flatMap(([k,f])=>f(q,luc==='ghi'));
  if(luc==='ghi')ra=ra.filter(c=>['gap','doi','don'].includes(c.mat)&&(ids.includes(c.id)||c.mat==='gap'&&ids.some(i=>c.khoa.includes(i))));
  ra=ra.filter(c=>!daNoi(r,c.khoa)).map(c=>({...c,gia:c.gia/tuChe(r,c.mat,ngay)})).filter(c=>c.gia>=NGUONG.doi).sort((a,b)=>b.gia-a.gia||(a.khoa<b.khoa?-1:1));
  if(ra.length)return ra[0];
  return tat.includes('hoi')?null:hoi(q,luc==='ghi'?ids:null);
}
// Lúc buông: trong những việc sắp để sang mai, việc nào để thì hẹp đi. Không có thì nói là không có.
export function buong(s,d,r,plan=planDay(s,d),doc=docLoi){
  const ids=leftToday(s,plan),q=thay(s,d,r,doc),hep=[];
  for(const v of q.viec){
    if(!ids.includes(v.id)||v.loi.doi!=='chac'||!v.han)continue;
    const nay=daysBetween(q.ngay,v.han);
    if(nay<1)continue;
    const mat=kip(q,v,nay)-kip(q,v,Math.max(0,nay-1-v.dem));
    if(mat>=NGUONG.buong)hep.push({v,mat,nay});
  }
  hep.sort((a,b)=>b.mat-a.mat);
  if(!ids.length)return null;
  if(!hep.length)return ids.length<2?null:{mat:'yen',cau:'Để mai được cả. Theo sổ thì chưa việc nào vì thế mà hẹp đi.',ids,tru:null};
  const {v,nay}=hep[0],ai=goiAi(v.loi);
  return {mat:'buong',id:v.id,khoa:'buong:'+v.id+':'+q.ngay,ids,tru:v.id,
    cau:(ids.length>1?'Để mai được, trừ '+ten(v.t.title)+'. ':ten(v.t.title)+': ')+(ids.length>1?'Tối':'tối')+' nay '+(v.t.title.length>0?dongTu(v.t.title).toLocaleLowerCase('vi'):'làm')+' thì '+ai+' có '+so(nay)+' ngày, mai thì '+(nay>1?'còn '+so(nay-1):'đã là ngày hạn')+'.'};
}
// Lúc gạch xong một việc mà kết quả còn nằm ở người khác.
export function vuaGui(r,id,d){
  const c=r.cho[id],moc=c&&mocNhac(r,c);
  if(!moc)return null;
  return {mat:'gui',id,cau:'Giờ việc nằm ở '+(c.goi||goiAi({kieu:c.kieu}))+'. Tới '+ngayGoi(moc,d)+' mà sổ chưa có gì, Thiên Mệnh sẽ nhắc bạn một lần.'};
}
