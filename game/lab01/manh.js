// Lab01 · Mô hình mảnh chiêm (giả thuyết v3). Không phụ thuộc DOM, không đọc hay ghi bộ nhớ.
// Đơn vị là LỜI: mỗi lời một mảnh, mỗi ngày một móc. Tiền từ ghi lúc khắc; lửa nứt vào lời kể cả qua nửa đêm.
// Bốn lớp sự thật lưu tách: Ý (lời khắc), Chiêm (vệt tro), Hành (lửa đo hoặc ghi tay), Quả (người chơi đọc).
// Giải là mực lam, chỉ người chơi viết. Game không tự bẻ Thế, không nối hốc với kết quả khi hốc "không rõ".
// Mọi thao tác: apply(state, action, now) → {state, events} hoặc {state (giữ nguyên), events:[], loi}.
// now là giờ tường 'YYYY-MM-DDTHH:MM' (xem lich.js).
import * as L from './lich.js';
import {CHU_MO} from './noi-dung.js';

export const PHIEN=1;
export const MAX_MOC=3;          // thử nghiệm: tối đa ba mảnh một móc ngày
export const MOC=7;              // bảy móc trên xà: bảy ngày gần nhất có mảnh
export const LE_NGUONG=3;        // Lệ trồi khi mạch có từ ba mảnh cũ
export const VANG=2;             // vắng từ hai ngày trọn thì tính là trở về
export const MAX_LOI=200,MAX_DONG=160,MAX_PHUT=600;

export function fresh(){
  return {v:PHIEN,loiMo:null,manh:[],mai:[],chi:null,kinh:{},quy:{noi:{},ngay:{}},boc:{},hat:[],giap:{},
    mo:null,vet:null,dang:null,thuCho:null,chon:{quy:'day'},seq:0};
}
const clone=s=>JSON.parse(JSON.stringify(s));
export const clean=(t,max=MAX_DONG)=>typeof t==='string'?t.replace(/\s+/g,' ').trim().slice(0,max):'';
export const byId=(s,id)=>s.manh.find(m=>m.id===id);
export const maiOf=(s,start)=>s.mai.find(m=>m.start===start);
const newMach=s=>{let id;do id='mach-'+(++s.seq);while(s.manh.some(m=>m.mach===id));return id;};

// --- Thời gian của hốc và lửa ---
export const hocSpan=h=>h?[L.ms(L.wallAt(h.ngay,h.from)),L.ms(L.wallAt(h.ngay,h.to))]:null;
export const fireSpan=f=>[L.ms(f.from),L.ms(f.from)+f.phut*60000];
export const fireEnd=f=>L.wallOf(fireSpan(f)[1]);
const overlap=([a,b],[c,d])=>a<d&&c<b;
// Lửa chạm hốc: một sự thật đo được (giờ lửa và giờ hốc đều là dữ liệu), không phải lời đọc.
export function chamHoc(m){
  const h=hocSpan(m.hoc);
  if(!h)return null;
  const touching=m.lua.filter(f=>overlap(fireSpan(f),h));
  if(!touching.length)return {cham:false};
  const last=touching.reduce((a,f)=>fireSpan(f)[1]>fireSpan(a)[1]?f:a);
  return {cham:true,lua:touching,dungTruoc:fireSpan(last)[1]<h[1],thoi:L.thoiOf(m.hoc.from)};
}
export const phutOf=m=>m.lua.reduce((a,f)=>a+f.phut,0);
export const isOpen=m=>m.kind==='manh'&&!m.doc&&!m.thu;

// --- Lệ: đoán cùng mạch theo chữ chung; người chơi giữ (xác nhận) hoặc hất đi ---
const DUNG=new Set(('ta mai nay tối sáng trưa chiều đêm hôm ngày tuần tháng năm giờ phút lúc khi thì mà là và với cho của để được có không '+
  'một hai ba bốn sáu bảy tám chín mười trước sau xong này kia đó những các rồi lại nữa vẫn cũng đã đang sẽ hết thứ chủ nhật làm việc '+
  'cn t2 t3 t4 t5 t6 t7 nốt tiếp thêm ít nhiều bằng trong ngoài lên xuống ra vào từ đến').split(' '));
export function tuKhoa(text){
  return new Set((text??'').normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>=2&&!DUNG.has(w)&&!/^\d+$/.test(w)));
}
const hatAll=(s,a,b)=>s.hat.some(([x,y])=>x===a&&y===b||x===b&&y===a);
export function goiY(s,a,b){
  if(a.mach&&b.mach)return a.mach===b.mach;
  if(hatAll(s,a.id,b.id))return false;
  const wa=tuKhoa(a.loi);
  for(const w of tuKhoa(b.loi))if(wa.has(w))return true;
  return false;
}
// Các mảnh cũ cùng mạch (đã xác nhận) hoặc được đoán là cùng mạch, theo thứ tự thời gian.
export function leOf(s,id){
  const m=byId(s,id);
  if(!m||m.kind!=='manh')return [];
  return s.manh.filter(o=>o!==m&&o.kind==='manh'&&!o.thu&&o.at<m.at&&(m.mach&&o.mach===m.mach||goiY(s,m,o)))
    .sort((a,b)=>a.at<b.at?-1:1).map(o=>({id:o.id,at:o.at,loi:o.loi,phut:phutOf(o),lua:o.lua.length,doc:o.doc?.qua??null,goiY:!(m.mach&&o.mach===m.mach)}));
}

// --- Chữ mờ ở mặt sau và ở mép ---
const BUOI=[['tối','tối'],['đêm','đêm'],['sáng','sáng'],['trưa','trưa'],['chiều','chiều']];
const CO_GIO=/(\b\d{1,2}\s*[:h]\s*\d{2}\b|\b\d{1,2}\s*giờ\b)/iu;
const THOI_QUEN=/(tối|đêm|sáng|ngủ|dậy|mỗi|mọi)/iu;
export const buoiOf=text=>BUOI.find(([w])=>(text??'').toLowerCase().includes(w))?.[1]??'ngày';
// Giờ viết trong lời của người chơi (23:30, 1 giờ, 6h15). Chỉ đọc chữ, không đoán.
export function gioTrong(text){
  const m=/\b(\d{1,2})\s*(?:[:h]\s*(\d{2})|giờ(?:\s*(\d{1,2}))?)/iu.exec(text??'');
  if(!m)return null;
  const h=Number(m[1]),mi=Number(m[2]??m[3]??0);
  return h<=24&&mi<60?(h+mi/60)%24:null;
}
export function chuMo(s,m){
  if(m.kind!=='manh')return {sau:null,khi:false,mep:false};
  const lap=Boolean(m.mach&&s.manh.some(o=>o!==m&&o.mach===m.mach&&o.at<m.at));
  const the=lap||CO_GIO.test(m.loi)&&THOI_QUEN.test(m.loi);
  const sau=the?{id:'m2',text:CHU_MO.m2.replace('{buoi}',buoiOf(m.loi)),field:'the'}:{id:'m1',text:CHU_MO.m1,field:'chuong'};
  const c=chamHoc(m);
  return {sau,khi:Boolean(m.sau.chuong||m.sau.the||m.sau.khi),mep:Boolean(m.doc?.qua==='khac'&&c?.cham&&c.dungTruoc)};
}
// Dấu chu sa (đích) và chấm tro (điều kiện Thế) trên Thiên Bàn: lấy từ chính lời người chơi.
export function theDots(m){
  if(!m.sau.the)return null;
  const dich=gioTrong(m.loi),tro=gioTrong(m.sau.the);
  return dich==null&&tro==null?null:{dich,tro};
}

// --- Hốc × quả: chỉ vẽ quan hệ khi người chơi đã nói hốc đã làm hay chưa làm ---
export function hocRel(m){
  if(!m.hoc||!m.doc||!m.doc.hoc)return 'rieng';
  if(m.doc.hoc==='da')return m.doc.qua==='qua'?'tu-hoc':'tu-hoc-dung';
  return m.doc.qua==='qua'?'lech':'nguyen';
}

// --- Ngày, móc, Bốc Tuần ---
export function mocOf(s,day){
  const days=[...new Set(s.manh.filter(m=>m.ngay<=day).map(m=>m.ngay))].sort().slice(-MOC);
  return days.map(d=>({day:d,manh:s.manh.filter(m=>m.ngay===d)}));
}
export function slotRef(mai,k){return mai.id+'#'+k;}
export function refOf(s,ref){
  if(!ref)return null;
  const [id,k]=ref.split('#');
  if(k!=null){const mai=s.mai.find(x=>x.id===id);return mai&&mai.o[k]?{mai,k:Number(k),o:mai.o[k]}:null;}
  const m=byId(s,id);return m?{manh:m}:null;
}
// Việc trong ngày: mảnh trên móc hôm nay, mảnh còn để ngỏ, ô mai tuần có hốc hôm nay.
export function ngayOf(s,day){
  const hom=s.manh.filter(m=>m.ngay===day);
  const ngo=s.manh.filter(m=>m.ngay<day&&isOpen(m)).sort((a,b)=>a.at<b.at?1:-1);
  const t=L.tuanOf(day),mai=maiOf(s,t.start),k=L.canChi(day).canI;
  const o=mai?.o[k]?{mai,k,o:mai.o[k],ref:slotRef(mai,k),lua:mai.lua.filter(f=>f.k===k)}:null;
  return {hom,ngo,o,day};
}
export function tuanItems(s,start){
  const t=L.tuanOf(start);
  return {manh:s.manh.filter(m=>m.ngay>=t.start&&m.ngay<=t.end),mai:maiOf(s,t.start)??null,t};
}
// Bốc Tuần: ngày Quý của tuần, hoặc trong tuần kế tiếp nếu chưa mở; cần ít nhất hai thứ để đọc.
export function bocOf(s,day){
  const cur=L.tuanOf(day);
  const cands=[L.isQuy(day)?cur:null,L.tuanOf(L.shiftDay(cur.start,-1))].filter(Boolean);
  for(const t of cands){
    if(s.boc[t.start])continue;
    const it=tuanItems(s,t.start),n=it.manh.length+(it.mai?1:0);
    if(n<2)continue;
    const mep=it.manh.filter(m=>m.lam.some(l=>l.cho==='mep')).slice(0,2).map(m=>m.id);
    return {...t,manh:it.manh.map(m=>m.id),mai:it.mai?.id??null,mep,tre:t.end<day,next:L.tuanOf(L.shiftDay(t.end,1))};
  }
  return null;
}
export const bocCount=s=>Object.keys(s.boc).length;

// Mảnh trở về sau đúng sáu mươi ngày (cùng tên ngày).
export const hoiGiap=(s,day)=>s.manh.filter(m=>{const n=L.daysBetween(m.ngay,day);return n>0&&n%60===0;});

// --- Kiểm dữ liệu đầu vào ---
const okHour=h=>typeof h==='number'&&Number.isFinite(h)&&h>=0&&h<=24;
function hocOk(ngay,from,to){
  return L.validDay(ngay)&&okHour(from)&&okHour(to)&&to>from&&to-from<=12;
}
function fireOk(from,phut){return L.validWall(from)&&Number.isInteger(phut)&&phut>=1&&phut<=MAX_PHUT;}

// --- Thao tác ---
function touch(n,now,ev){
  const day=L.dayOf(now);
  if(n.mo&&L.dayOf(n.mo)<day){
    const gap=L.daysBetween(n.mo,day)-1;
    if(gap>=VANG&&n.manh.length){
      ev.push({e:'tro',gap});
      const ngo=n.manh.filter(isOpen).sort((a,b)=>a.at<b.at?1:-1)[0];
      if(ngo){n.vet={day,manh:ngo.id,tu:L.dayOf(n.mo)};ev.push({e:'vet',manh:ngo.id});}
    }
  }
  for(const m of hoiGiap(n,day)){
    if(n.giap[m.id]===day)continue;
    n.giap[m.id]=day;ev.push({e:'giap',id:m.id,ngay:L.daysBetween(m.ngay,day)});
  }
  if(!n.mo||now>n.mo)n.mo=now;
}
const fail=loi=>({loi});
const OPS={
  mo(){},
  loiMo(n,a){n.loiMo=clean(a.text,120)||null;},
  quyChe(n,a){if(['day','im'].includes(a.mode))n.chon.quy=a.mode;},
  khac(n,a,now,ev){
    const day=L.dayOf(now),src=a.lai?byId(n,a.lai):null;
    if(a.lai&&!src)return fail('Không tìm thấy mảnh để khắc lại.');
    const loi=clean(a.loi,MAX_LOI)||src?.loi||'';
    if(!loi)return fail('Lời còn trống.');
    if(n.manh.filter(m=>m.ngay===day).length>=MAX_MOC)return fail('Móc hôm nay đã treo ba mảnh. Lời lớn hơn hợp với mai tuần.');
    let id=a.id;
    if(id==null)do id='m'+(++n.seq);while(byId(n,id));
    if(byId(n,id))return fail('Mảnh này đã có.');
    const m={id,loi,at:now,ngay:day,kind:a.kind==='nghi'?'nghi':'manh',mach:null,sau:{chuong:null,the:null,khi:null},
      hoc:null,lua:[],doc:null,lam:[],be:null,chuongQua:null,dung:null,thu:null};
    if(src){
      if(src.kind!=='manh')return fail('Mảnh nghỉ không khắc lại.');
      m.mach=src.mach??(src.mach=newMach(n));
      m.sau={chuong:src.sau.chuong,the:src.sau.the,khi:src.sau.khi};
      if(src.hoc){
        let d=day;
        if(L.wallAt(d,src.hoc.to)<=now)d=L.shiftDay(d,1);
        m.hoc={ngay:d,from:src.hoc.from,to:src.hoc.to,at:now};
      }
    }else if(n.thuCho&&m.kind==='manh'){m.sau.khi=n.thuCho.text;n.thuCho=null;}
    n.manh.push(m);
    ev.push({e:'khac',id,dau:n.manh.length===1,lai:Boolean(src),kind:m.kind});
    const le=m.kind==='manh'?leOf(n,id):[];
    if(le.length>=LE_NGUONG)ev.push({e:'le',id,prev:le.slice(-LE_NGUONG).map(o=>o.id),all:le.map(o=>o.id)});
  },
  sau(n,a){
    const m=byId(n,a.id);
    if(!m||m.kind!=='manh'||!['chuong','the','khi'].includes(a.field))return fail('Không khắc được vào mặt sau.');
    m.sau[a.field]=clean(a.text)||null;
    if(a.field==='the'&&!m.sau.the)m.be=null;
    if(a.field==='chuong'&&!m.sau.chuong)m.chuongQua=null;
  },
  khoan(n,a,now){
    const m=byId(n,a.id);
    if(!m||m.kind!=='manh')return fail('Không có mảnh để khoan.');
    if(m.doc)return fail('Mảnh đã đọc; hốc giữ như cũ.');
    if(a.xoa){m.hoc=null;return;}
    if(!hocOk(a.ngay,a.from,a.to))return fail('Hốc cần giờ bắt đầu trước giờ kết thúc, dài tối đa mười hai giờ.');
    m.hoc={ngay:a.ngay,from:a.from,to:a.to,at:now};
  },
  nung(n,a,now,ev){
    const phut=Math.round(a.phut),cach=a.cach==='tay'?'tay':'gio';
    if(!fireOk(a.from,phut))return fail('Lửa cần giờ bắt đầu và từ 1 đến 600 phút.');
    if(L.ms(a.from)>L.ms(now)+60000)return fail('Lửa chưa đến thì chưa ghi được.');
    const r=refOf(n,a.ref);
    if(!r)return fail('Không có mảnh để nung.');
    if(r.manh){
      const m=r.manh;
      if(m.kind!=='manh'||m.doc||m.thu)return fail('Mảnh đã khép.');
      m.lua.push({from:a.from,phut,cach,at:now});
      const c=chamHoc(m);
      ev.push({e:'nung',ref:a.ref,phut,cach,chamHoc:Boolean(c?.cham)});
    }else{
      if(r.mai.doc)return fail('Mai tuần đã đọc.');
      r.mai.lua.push({k:r.k,from:a.from,phut,cach,at:now});
      const h=[L.ms(L.wallAt(L.shiftDay(r.mai.start,r.k),r.o.from)),L.ms(L.wallAt(L.shiftDay(r.mai.start,r.k),r.o.to))];
      ev.push({e:'nung',ref:a.ref,phut,cach,chamHoc:overlap(fireSpan({from:a.from,phut}),h)});
    }
  },
  batLua(n,a,now){
    if(n.dang)return fail('Lửa khác đang cháy.');
    const r=refOf(n,a.ref);
    if(!r||r.manh&&!isOpen(r.manh)||r.mai?.doc)return fail('Không có mảnh mở để nung.');
    n.dang={ref:a.ref,from:now};
  },
  tatLua(n,a,now,ev){
    if(!n.dang)return fail('Không có lửa đang cháy.');
    const d=n.dang;n.dang=null;
    const phut=a.phut!=null?Math.round(a.phut):L.minutesBetween(d.from,now);
    if(a.huy||phut<1)return;
    const r=OPS.nung(n,{ref:d.ref,from:d.from,phut,cach:'gio'},now,ev);
    if(r?.loi){n.dang=d;return r;}
  },
  doc(n,a,now,ev){
    const m=byId(n,a.id);
    if(!m||m.kind!=='manh'||m.thu)return fail('Không có mảnh để đọc.');
    if(!['qua','khac'].includes(a.qua))return fail('Đọc là Quả hoặc Khác.');
    m.doc={qua:a.qua,at:now,hoc:m.hoc&&['da','chua'].includes(a.hoc)?a.hoc:null};
    const loi=clean(a.loi);
    if(loi)m.lam.push({at:now,text:loi,cho:'doc'});
    const c=chamHoc(m);
    ev.push({e:'doc',id:m.id,qua:a.qua,hoc:m.doc.hoc,chamHoc:Boolean(c?.cham),dungTruoc:Boolean(c?.dungTruoc),thoi:c?.cham?c.thoi.ten:null,the:Boolean(m.sau.the)});
  },
  docLai(n,a){
    const m=byId(n,a.id);
    if(!m?.doc)return fail('Mảnh chưa đọc.');
    if(a.hoc!==undefined)m.doc.hoc=m.hoc&&['da','chua'].includes(a.hoc)?a.hoc:null;
  },
  lam(n,a,now){
    const m=byId(n,a.id),text=clean(a.text);
    if(!m||!text)return fail('Mực lam cần một dòng chữ.');
    m.lam.push({at:now,text,cho:['mep','doc','the'].includes(a.cho)?a.cho:'doc'});
  },
  be(n,a,now,ev){
    const m=byId(n,a.id);
    if(!m?.sau.the)return fail('Chưa có vệt Thế để bẻ.');
    if(m.be)return fail('Vệt Thế đã bẻ.');
    m.be={at:now};ev.push({e:'be',id:m.id});
  },
  chuong(n,a,now){
    const m=byId(n,a.id);
    if(!m?.sau.chuong)return fail('Chưa có vết Chướng.');
    m.chuongQua=['qua','lang'].includes(a.cach)?{at:now,cach:a.cach}:null;
  },
  giu(n,a){
    const m=byId(n,a.id),ids=(a.ids??[]).filter(id=>byId(n,id)&&id!==a.id);
    if(!m||!ids.length)return fail('Không có mảnh để giữ cùng mạch.');
    const mach=m.mach??ids.map(id=>byId(n,id).mach).find(Boolean)??newMach(n);
    for(const x of [m,...ids.map(id=>byId(n,id))]){
      if(x.mach&&x.mach!==mach)for(const o of n.manh)if(o.mach===x.mach)o.mach=mach;
      x.mach=mach;
    }
    n.hat=n.hat.filter(([p,q])=>!(ids.includes(p)&&q===a.id||ids.includes(q)&&p===a.id));
  },
  hat(n,a){
    const m=byId(n,a.id),o=byId(n,a.other);
    if(!m||!o)return fail('Không có mảnh để hất.');
    if(m.mach&&m.mach===o.mach)o.mach=null;
    if(!hatAll(n,m.id,o.id))n.hat.push([m.id,o.id]);
  },
  thu(n,a,now,ev){
    const m=byId(n,a.id);
    if(!m||m.kind!=='manh')return fail('Không có mạch để trát son.');
    const ids=m.mach?n.manh.filter(o=>o.mach===m.mach&&!o.thu).map(o=>o.id):[m.id];
    const text=clean(a.text);
    for(const id of ids)byId(n,id).thu={at:now,text:text||null};
    if(n.dang&&ids.includes(n.dang.ref))n.dang=null;
    ev.push({e:'thu',ids});
  },
  xoa(n,a){
    const m=byId(n,a.id);
    if(!m)return fail('Không có mảnh này.');
    n.manh=n.manh.filter(o=>o!==m);
    n.hat=n.hat.filter(p=>!p.includes(m.id));
    delete n.giap[m.id];
    if(n.dang?.ref===m.id)n.dang=null;
    if(n.vet?.manh===m.id)n.vet=null;
    if(n.chi)n.chi.noi=n.chi.noi.filter(x=>x.ref!==m.id);
  },
  maiKhac(n,a,now){
    if(!L.validDay(a.start)||!L.isGiap(a.start))return fail('Mai tuần bắt đầu ở ngày Giáp.');
    const loi=clean(a.loi,MAX_LOI);
    let mai=maiOf(n,a.start);
    if(!mai){
      mai={id:'mai-'+a.start,start:a.start,loi:loi||null,at:now,sau:{chuong:null,khi:null},o:{},lua:[],doc:null,lam:[],chuongQua:null};
      n.mai.push(mai);
    }else if(!mai.doc)mai.loi=loi||mai.loi;
    if(n.thuCho&&!mai.sau.khi){mai.sau.khi=n.thuCho.text;n.thuCho=null;}
  },
  maiSau(n,a){
    const mai=maiOf(n,a.start);
    if(!mai||!['chuong','khi'].includes(a.field))return fail('Không có mai tuần.');
    mai.sau[a.field]=clean(a.text)||null;
  },
  maiKhoan(n,a,now){
    const mai=maiOf(n,a.start),k=Number(a.k);
    if(!mai||!(k>=0&&k<=9)||mai.doc)return fail('Không khoan được ô này.');
    if(a.from==null){delete mai.o[k];return;}
    if(!hocOk(L.shiftDay(mai.start,k),a.from,a.to))return fail('Hốc cần giờ bắt đầu trước giờ kết thúc.');
    mai.o[k]={from:a.from,to:a.to,at:now};
  },
  maiDoc(n,a,now){
    const mai=maiOf(n,a.start);
    if(!mai||!['qua','khac'].includes(a.qua))return fail('Không có mai tuần để đọc.');
    mai.doc={qua:a.qua,at:now};
    const loi=clean(a.loi);
    if(loi)mai.lam.push({at:now,text:loi,cho:'doc'});
  },
  maiChuong(n,a,now){
    const mai=maiOf(n,a.start);
    if(!mai?.sau.chuong)return fail('Chưa có vết Chướng trên mai.');
    mai.chuongQua=['qua','lang'].includes(a.cach)?{at:now,cach:a.cach}:null;
  },
  boc(n,a,now,ev){
    const b=bocOf(n,L.dayOf(now));
    if(!b||b.start!==a.start)return fail('Chưa đến Bốc Tuần.');
    n.boc[b.start]=now;
    ev.push({e:'boc',start:b.start,mep:b.mep,manh:b.manh,mai:b.mai});
  },
  kinhDoc(n,a,now){if(!n.kinh[a.id])return fail('Thẻ chưa hiện.');n.kinh[a.id].doc??=now;},
  kinhThu(n,a,now){
    if(!n.kinh[a.id])return fail('Thẻ chưa hiện.');
    const text=clean(a.text);
    n.kinh[a.id].thu={at:now,text:text||null};
    if(text)n.thuCho={kinh:a.id,text};
  },
  kinhNghiem(n,a,now){
    if(!n.kinh[a.id])return fail('Thẻ chưa hiện.');
    const text=clean(a.text);
    n.kinh[a.id].nghiem=text?{at:now,text}:null;
  },
  cham(n,a,now,ev){ev.push({e:'cham'});},
  dung(n,a,now,ev){
    const r=refOf(n,a.ref),text=clean(a.text);
    if(!r)return fail('Không có mảnh để đóng ấn.');
    if(r.manh){if(!r.manh.doc)return fail('Đọc mảnh trước khi đóng ấn Dụng.');r.manh.dung={at:now,text:text||null};}
    else{if(!r.mai.lua.some(f=>f.k===r.k))return fail('Ô chưa có lửa.');r.o.dung={at:now,text:text||null};}
    ev.push({e:'dung',ref:a.ref});
  },
  chi(n,a,now,ev){
    const loi=clean(a.loi,MAX_LOI);
    if(!loi)return fail('Lời chí còn trống.');
    n.chi={loi,at:now,coDe:n.chi?.coDe??null,noi:n.chi?.noi??[]};
    ev.push({e:'chi'});
  },
  chiCoDe(n,a){if(!n.chi)return fail('Bả cốt còn trơn.');n.chi.coDe=clean(a.text)||null;},
  noi(n,a,now){
    if(!n.chi)return fail('Bả cốt còn trơn.');
    if(!refOf(n,a.ref)&&!n.mai.some(m=>m.id===a.ref))return fail('Không có mảnh để nối.');
    if(!n.chi.noi.some(x=>x.ref===a.ref))n.chi.noi.push({ref:a.ref,at:now});
  },
};
export const ACTIONS=Object.keys(OPS);

// Thẻ Cốt Kinh hiện khi người chơi vừa trải qua điều thẻ nói. Dây bó thẻ lỏng ra; không thông báo.
function kinhHien(n,ev,now){
  const hien=id=>{if(!n.kinh[id]){n.kinh[id]={hien:now};ev.push({e:'kinh',id});}};
  for(const e of [...ev]){
    if(e.e==='nung'){hien('trieu');if(e.chamHoc)hien('co');}
    if(e.e==='le')hien('le');
    if(e.e==='be'||e.e==='doc'&&e.the)hien('the');
    if(e.e==='boc')hien('tuan');
    if(e.e==='tro')hien('phuc');
    if(e.e==='thu')hien('chi');
    if(e.e==='dung')hien('cot');
    if(e.e==='giap')hien('giap');
  }
}

export function apply(s,act,now){
  if(!L.validWall(now))return {state:s,events:[],loi:'Thời điểm không hợp lệ.'};
  const op=OPS[act?.type];
  if(!op)return {state:s,events:[],loi:'Thao tác lạ.'};
  const n=clone(s),ev=[];
  touch(n,now,ev);
  const r=op(n,act,now,ev);
  if(r?.loi)return {state:s,events:[],loi:r.loi};
  kinhHien(n,ev,now);
  return {state:n,events:ev};
}

// --- Dấu trên mảnh: mỗi dấu mang dữ kiện nguyên văn để hiện khi chạm ---
const q=t=>'“'+t+'”';
const khi=w=>L.clockOf(w)+' '+L.dayLabel(w)+' ('+L.canChi(w).ten+')';
export function dauOf(s,m,now){
  const out=[];
  const cc=L.canChi(m.ngay),gio=L.thoiOf(L.hourOf(m.at));
  out.push({loai:'tien',mat:'truoc',text:'Tiền từ · khắc ngày '+cc.ten+' ('+L.dayLabel(m.ngay)+'), '+L.clockOf(m.at)+' giờ '+gio.ten+'.'});
  if(m.kind==='nghi'){out.push({loai:'nghi',mat:'truoc',text:'Vân Nghỉ · ngươi tuyên bố nghỉ: '+q(m.loi)});return withAge(out,m,now);}
  out.push({loai:'y',mat:'truoc',text:'Ý · ngươi khắc: '+q(m.loi)});
  if(m.hoc)out.push({loai:'hoc',mat:'sau',text:'Hốc · '+L.clock(m.hoc.from)+'–'+L.clock(m.hoc.to)+' '+L.dayLabel(m.hoc.ngay)+', ngươi khoan lúc '+khi(m.hoc.at)+'. '+
    (m.doc?.hoc==='da'?'Ngươi ghi: hốc đã làm.':m.doc?.hoc==='chua'?'Ngươi ghi: hốc chưa làm.':'Đã làm hay chưa: không rõ.')});
  const c=chamHoc(m),rel=hocRel(m);
  m.lua.forEach((f,i)=>out.push({loai:'hanh',mat:'truoc',i,cach:f.cach,rel,
    text:'Hành · lửa '+L.clockOf(f.from)+'–'+L.clockOf(fireEnd(f))+' '+L.dayLabel(f.from)+', '+f.phut+' phút, '+(f.cach==='gio'?'đo bằng giờ.':'ngươi ghi tay.')+
      (c?.cham&&c.lua.includes(f)?' Lửa chạm hốc.':'')}));
  if(m.doc){
    const tre=L.daysBetween(m.lua.length?fireEnd(m.lua.at(-1)):m.at,m.doc.at);
    out.push({loai:m.doc.qua,mat:'truoc',text:(m.doc.qua==='qua'?'Quả · chu sa':'Khác · mực')+' · ngươi đọc lúc '+khi(m.doc.at)+(tre>=1?', sau '+tre+' ngày':'')+'.'});
    if(m.hoc&&m.doc.hoc)out.push({loai:'lien',mat:'truoc',rel,text:{
      'tu-hoc':'Vết nứt mọc từ hốc: ngươi ghi hốc đã làm, và đọc Quả.',
      'tu-hoc-dung':'Vết nứt mọc từ hốc rồi dừng: ngươi ghi hốc đã làm, và đọc Khác.',
      'lech':'Nhánh lệch: ngươi ghi hốc chưa làm, và đọc Quả. Quả có đến; lửa đến từ chỗ khác.',
      'nguyen':'Hốc nguyên: ngươi ghi hốc chưa làm, và đọc Khác.'}[rel]});
  }
  for(const l of m.lam)out.push({loai:'lam',mat:l.cho==='the'?'sau':'truoc',cho:l.cho,text:'Mực lam · ngươi viết lúc '+khi(l.at)+': '+q(l.text)});
  if(m.sau.chuong)out.push({loai:m.chuongQua?'seo':'chuong',mat:'sau',text:'Chiêm Chướng · ngươi khắc: '+q(m.sau.chuong)+
    (m.chuongQua?' · Sẹo trắng: ngươi ghi '+(m.chuongQua.cach==='qua'?'“đến, đã qua”':'“lặng”')+' lúc '+khi(m.chuongQua.at)+'.':'')});
  if(m.sau.the){
    const d=theDots(m);
    out.push({loai:m.be?'the-be':'the',mat:'sau',text:'Chiêm Thế · ngươi khắc: '+q(m.sau.the)+
      (d?' · Trên Thiên Bàn: '+[d.dich!=null?'chấm chu sa '+L.clock(d.dich)+' lấy từ lời khắc':'',d.tro!=null?'chấm tro '+L.clock(d.tro)+' lấy từ dòng Thế':''].filter(Boolean).join(', ')+'.':'')+
      (m.be?' · Ngươi bẻ Thế lúc '+khi(m.be.at)+'. Viền lam là lời đọc của ngươi.':' · Vệt tro nguyên: chỉ ngươi bẻ được.')});
  }
  if(m.sau.khi)out.push({loai:'khi',mat:'sau',text:'Cơ · ngươi khắc: '+q(m.sau.khi)});
  if(m.dung)out.push({loai:'dung',mat:'truoc',text:'Linh Văn · ngươi đóng ấn Dụng lúc '+khi(m.dung.at)+(m.dung.text?': '+q(m.dung.text):'.')});
  if(m.thu)out.push({loai:'thu',mat:'truoc',text:'Đất son · ngươi rút lời lúc '+khi(m.thu.at)+(m.thu.text?': '+q(m.thu.text):'.')});
  return withAge(out,m,now);
}
function withAge(out,m,now){
  const n=now?L.daysBetween(m.ngay,now):0;
  if(n>=1)out.push({loai:'dat',mat:'truoc',n,text:'Đất bám · mảnh đã nằm '+n+' ngày.'});
  return out;
}

// --- Kiểm và làm sạch dữ liệu đọc từ bộ nhớ (Cửa riêng). Hỏng từng mảnh thì bỏ mảnh ấy, giữ phần còn lại. ---
const str=(v,max=MAX_DONG)=>typeof v==='string'&&v.trim()?v.slice(0,max):null;
const wall=v=>L.validWall(v)?v:null;
function fixFire(f){return f&&wall(f.from)&&Number.isInteger(f.phut)&&f.phut>=1&&f.phut<=MAX_PHUT?{from:f.from,phut:f.phut,cach:f.cach==='tay'?'tay':'gio',at:wall(f.at)??f.from}:null;}
function fixLam(l){return l&&str(l.text)&&wall(l.at)?{at:l.at,text:str(l.text),cho:['mep','doc','the'].includes(l.cho)?l.cho:'doc'}:null;}
const fixStamp=(v,extra={})=>v&&wall(v.at)?{at:v.at,...extra}:null;
function fixManh(m){
  if(!m||typeof m.id!=='string'||!str(m.loi,MAX_LOI)||!wall(m.at))return null;
  const hoc=m.hoc&&hocOk(m.hoc.ngay,m.hoc.from,m.hoc.to)?{ngay:m.hoc.ngay,from:m.hoc.from,to:m.hoc.to,at:wall(m.hoc.at)??m.at}:null;
  const doc=m.doc&&['qua','khac'].includes(m.doc.qua)&&wall(m.doc.at)?{qua:m.doc.qua,at:m.doc.at,hoc:hoc&&['da','chua'].includes(m.doc.hoc)?m.doc.hoc:null}:null;
  return {id:m.id.slice(0,40),loi:str(m.loi,MAX_LOI),at:m.at,ngay:L.dayOf(m.at),kind:m.kind==='nghi'?'nghi':'manh',mach:typeof m.mach==='string'?m.mach.slice(0,40):null,
    sau:{chuong:str(m.sau?.chuong),the:str(m.sau?.the),khi:str(m.sau?.khi)},hoc,lua:(Array.isArray(m.lua)?m.lua:[]).map(fixFire).filter(Boolean),doc,
    lam:(Array.isArray(m.lam)?m.lam:[]).map(fixLam).filter(Boolean),be:fixStamp(m.be),
    chuongQua:m.chuongQua&&['qua','lang'].includes(m.chuongQua.cach)?fixStamp(m.chuongQua,{cach:m.chuongQua.cach}):null,
    dung:fixStamp(m.dung,{text:str(m.dung?.text)}),thu:fixStamp(m.thu,{text:str(m.thu?.text)})};
}
function fixMai(x){
  if(!x||!L.validDay(x.start)||!L.isGiap(x.start)||!wall(x.at))return null;
  const o={};
  for(const [k,v] of Object.entries(x.o??{}))if(Number(k)>=0&&Number(k)<=9&&v&&hocOk(L.shiftDay(x.start,Number(k)),v.from,v.to))
    o[Number(k)]={from:v.from,to:v.to,at:wall(v.at)??x.at,...(v.dung&&wall(v.dung.at)?{dung:{at:v.dung.at,text:str(v.dung.text)}}:{})};
  return {id:'mai-'+x.start,start:x.start,loi:str(x.loi,MAX_LOI),at:x.at,sau:{chuong:str(x.sau?.chuong),khi:str(x.sau?.khi)},o,
    lua:(Array.isArray(x.lua)?x.lua:[]).map(f=>{const g=fixFire(f);return g&&Number(f.k)>=0&&Number(f.k)<=9?{k:Number(f.k),...g}:null;}).filter(Boolean),
    doc:x.doc&&['qua','khac'].includes(x.doc.qua)&&wall(x.doc.at)?{qua:x.doc.qua,at:x.doc.at}:null,
    lam:(Array.isArray(x.lam)?x.lam:[]).map(fixLam).filter(Boolean),
    chuongQua:x.chuongQua&&['qua','lang'].includes(x.chuongQua.cach)?fixStamp(x.chuongQua,{cach:x.chuongQua.cach}):null};
}
export function sanitize(raw){
  const s=fresh();
  if(!raw||typeof raw!=='object'||raw.v!==PHIEN)return null;
  s.loiMo=str(raw.loiMo,120);
  const ids=new Set();
  for(const m of Array.isArray(raw.manh)?raw.manh:[]){const x=fixManh(m);if(x&&!ids.has(x.id)){ids.add(x.id);s.manh.push(x);}}
  s.manh.sort((a,b)=>a.at<b.at?-1:a.at>b.at?1:0);
  const starts=new Set();
  for(const m of Array.isArray(raw.mai)?raw.mai:[]){const x=fixMai(m);if(x&&!starts.has(x.start)){starts.add(x.start);s.mai.push(x);}}
  if(raw.chi&&str(raw.chi.loi,MAX_LOI)&&wall(raw.chi.at))s.chi={loi:str(raw.chi.loi,MAX_LOI),at:raw.chi.at,coDe:str(raw.chi.coDe),
    noi:(Array.isArray(raw.chi.noi)?raw.chi.noi:[]).filter(x=>typeof x?.ref==='string'&&wall(x.at)).map(x=>({ref:x.ref,at:x.at}))};
  for(const [id,k] of Object.entries(raw.kinh??{}))if(/^[a-z]+$/.test(id)&&k&&wall(k.hien))s.kinh[id]={hien:k.hien,
    ...(wall(k.doc)?{doc:k.doc}:{}),...(k.thu&&wall(k.thu.at)?{thu:{at:k.thu.at,text:str(k.thu.text)}}:{}),...(k.nghiem&&wall(k.nghiem.at)&&str(k.nghiem.text)?{nghiem:{at:k.nghiem.at,text:str(k.nghiem.text)}}:{})};
  for(const [id,at] of Object.entries(raw.quy?.noi??{}))if(wall(at))s.quy.noi[id]=at;
  for(const [d,id] of Object.entries(raw.quy?.ngay??{}))if(L.validDay(d)&&typeof id==='string')s.quy.ngay[d]=id;
  for(const [d,at] of Object.entries(raw.boc??{}))if(L.validDay(d)&&wall(at))s.boc[d]=at;
  for(const [id,d] of Object.entries(raw.giap??{}))if(ids.has(id)&&L.validDay(d))s.giap[id]=d;
  s.hat=(Array.isArray(raw.hat)?raw.hat:[]).filter(p=>Array.isArray(p)&&p.length===2&&ids.has(p[0])&&ids.has(p[1]));
  s.mo=wall(raw.mo);
  s.vet=raw.vet&&L.validDay(raw.vet.day)&&ids.has(raw.vet.manh)?{day:raw.vet.day,manh:raw.vet.manh,tu:L.validDay(raw.vet.tu)?raw.vet.tu:raw.vet.day}:null;
  s.dang=raw.dang&&wall(raw.dang.from)&&typeof raw.dang.ref==='string'?{ref:raw.dang.ref,from:raw.dang.from}:null;
  if(s.dang&&!refOf(s,s.dang.ref))s.dang=null;
  s.thuCho=raw.thuCho&&str(raw.thuCho.text)?{kinh:String(raw.thuCho.kinh??''),text:str(raw.thuCho.text)}:null;
  s.chon.quy=raw.chon?.quy==='im'?'im':'day';
  s.seq=Number.isInteger(raw.seq)&&raw.seq>=0?raw.seq:s.manh.length;
  return s;
}
