// Cuốn sổ. Mọi điều đã xảy ra là một dòng chỉ được thêm, không bị viết đè.
// Trạng thái luôn dựng lại từ các dòng. Sửa điều ghi sai và đổi ý định là hai loại dòng khác nhau.
// Thuần: không DOM, không mạng, không đồng hồ (ngày do nơi gọi đưa vào).
export const PHIEN=2;
const chu=(x,n=400)=>typeof x==='string'?x.replace(/[ \t]+/g,' ').trim().slice(0,n):'';
const NGAY=/^\d{4}-\d{2}-\d{2}$/;
// Đúng khuôn mà không có thật (2027-13-45) thì cũng không phải ngày.
export const laNgay=x=>typeof x==='string'&&NGAY.test(x)&&!Number.isNaN(Date.parse(x+'T00:00:00Z'))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const laMa=x=>typeof x==='string'&&x.length>0&&x.length<=120&&!/[<>"'&\s]/.test(x);
export const cachNgay=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
export const themNgay=(a,n)=>new Date(Date.parse(a+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const loi=m=>{throw Object.assign(new Error(m),{ma:'so'});};

// Các loại việc. Loại nào thì có cách xem xong riêng, nên không lấy việc này chấm việc kia.
// cham: việc này có thể "được" hay "chưa được". Đo, hỏi, quyết và nghỉ thì chỉ có xong hay chưa xong.
export const KIEU={
  do:{ten:'Ghi nhận',cham:false,xong:'Có đủ số liệu để nhìn, dù con số đẹp hay xấu'},
  hoi:{ten:'Hỏi và xem',cham:false,xong:'Đã nghe được câu trả lời, kể cả câu trả lời là không'},
  luyen:{ten:'Tập',cham:true},
  that:{ten:'Làm thật',cham:true},
  'lam-ra':{ten:'Làm ra',cham:true},
  quyet:{ten:'Quyết',cham:false,xong:'Đã chọn, và nói được vì sao'},
  nghi:{ten:'Nghỉ',cham:false,xong:'Đã thật sự nghỉ'},
  lam:{ten:'Làm',cham:false,xong:'Làm xong'}
};
// Những gì một người có thể đứng lên trên. Thứ này còn lại khi mục tiêu đã đổi.
export const LOAI={'nang-luc':'Năng lực','hieu-biet':'Hiểu biết',nguoi:'Người','tieng':'Uy tín','cong-cu':'Công cụ và tiền','gio-suc':'Thời gian và sức','noi-chon':'Nơi chốn'};
export const CHI_TT={theo:'Đang theo',gac:'Tạm gác',thoi:'Thôi không theo',toi:'Đã tới'};
export const CUA_TT={mo:'Còn để ngỏ',theo:'Đang đi',gac:'Để đó',khep:'Đã khép',qua:'Đã qua'};
export const CAN={'khong-co-cho':'Không có chỗ trong ngày','qua-lon':'Việc lớn quá','chua-biet-bat-dau':'Không biết bắt đầu từ đâu','khong-muon':'Tới lúc làm lại không muốn','bien-co':'Có chuyện chen ngang','doi-nguoi':'Còn đợi người khác'};

// Đoán loại từ chính chữ người ta viết, để không bắt ai chọn trong một danh sách.
const DOAN=[['nghi',/^(nghỉ|ngủ|đi chơi|không làm gì)(?!\p{L})/iu],['do',/^(đo|đếm|ghi|chép|theo dõi|xem lại|tính|bấm giờ)(?!\p{L})/iu],['quyet',/^(chọn|quyết|chốt|nghĩ xem)(?!\p{L})/iu],['hoi',/^(hỏi|gọi|nhắn|gặp|đi xem|tìm|nhờ|đi khám|khám|tới xem|qua xem|đọc)(?!\p{L})/iu]];
export const doanKieu=(viec,duoc='',chua='')=>duoc&&chua?'that':DOAN.find(([,m])=>m.test(String(viec).trim()))?.[0]??'lam';

export const trong=()=>({v:PHIEN,su:[]});
const rong=()=>({ke:[],chi:new Map(),dieu:new Map(),cua:new Map(),buoc:new Map(),thay:[],long:[],nghi:[],sua:[],loiAi:[],nhan:[],canh:[],theo:null,dau:null,ngay:null,n:0});

const TRUONG={ // chỉ những trường này sửa được, và sửa thì giữ lại chữ cũ
  chi:['text','vi'],dieu:['text','loai','vi','co'],cua:['text','nho','ai','thu','doi','vo','han','can'],
  buoc:['viec','hoi','xong','duoc','chua','han','gio','cach','nguoiXem'],ket:['lam','thay','so','dap','dat','long','muon','can','gio'],thay:['text','dap','huong','ve'],long:['text','muon'],ke:['text']
};

// Sửa một ô thì giá trị mới phải đúng kiểu của ô ấy, kể cả khi cuốn sổ được chép từ nơi khác tới.
const TAP={lam:['du','mot-phan','chua'],dat:['duoc','chua','lung'],muon:['con','bot'],can:Object.keys(CAN),loai:Object.keys(LOAI),co:['co','thieu']};
function hopKieu(bang,o,x){
  if(bang==='cua'&&o==='can'){if(!Array.isArray(x)||!x.every(laMa))loi('Chỗ sửa này không đọc được.');return [...new Set(x)];}
  if(o==='han'){if(x!==null&&!laNgay(x))loi('Ngày này không đọc được.');return x;}
  if(o==='gio'){if(x!==null&&!(Number.isFinite(x)&&x>0))loi('Số giờ này không đọc được.');return x;}
  if(o==='huong'){if(![0,1,-1].includes(x))loi('Chỗ sửa này không đọc được.');return x;}
  if(TAP[o]){if(x!==null&&x!==''&&!TAP[o].includes(x))loi('Chỗ sửa này không đọc được.');return x||null;}
  if(typeof x!=='string')loi('Chỗ sửa này không đọc được.');return chu(x,6000);
}
function ketHopLe(b,e){
  if(!['du','mot-phan','chua'].includes(e.lam))loi('Cho biết việc đã làm tới đâu.');
  if(e.dat!=null&&!['duoc','chua','lung'].includes(e.dat))loi('Kết quả này không quen.');
  if(e.dat!=null&&!KIEU[b.kieu].cham)loi(`Việc loại "${KIEU[b.kieu].ten}" chỉ có xong hay chưa xong, không chấm được hay chưa được.`);
  if(e.dat!=null&&e.lam==='chua')loi('Chưa làm thì chưa có kết quả để ghi.');
}
const ketMoi=e=>({ngay:e.ngay,lam:e.lam,thay:chu(e.thay,1200),so:chu(e.so??'',120),dap:chu(e.dap??'',300),dat:e.dat??null,long:chu(e.long??'',600),muon:['con','bot'].includes(e.muon)?e.muon:null,can:Object.hasOwn(CAN,e.can)?e.can:null,gio:Number.isFinite(+e.gio)&&e.gio>0?+e.gio:null,nhe:e.nhe===true}); // nhe: ghi lại chứ không coi là đã có

function ap(s,e){
  if(!e||typeof e!=='object'||!laNgay(e.ngay))loi('Dòng này thiếu ngày.');
  if(s.ngay&&e.ngay<s.ngay)loi('Không ghi lùi được về trước dòng gần nhất. Hãy kể chuyện cũ như một lời kể của hôm nay.');
  s.ngay=e.ngay;s.dau??=e.ngay;s.n++;
  const lay=(m,id,ten)=>m.get(id)??loi('Không tìm thấy '+ten+'.');
  const moi=(m,ten)=>{if(!laMa(e.id)||m.has(e.id))loi(ten+' thiếu mã hoặc trùng mã.');};
  const nguon=['nguoi','ai','khung'].includes(e.nguon)?e.nguon:'nguoi';
  switch(e.loai){
    case 'ke':{const text=chu(e.text,6000);if(!text)loi('Chưa có lời nào.');if(e.id!=null&&(!laMa(e.id)||s.ke.some(k=>k.id===e.id)))loi('Lời kể trùng mã.');s.ke.push({id:e.id??'k'+s.ke.length,text,ngay:e.ngay,bo:null});break;}
    case 'chi':{moi(s.chi,'Điều theo đuổi');const text=chu(e.text,280);if(!text)loi('Hãy viết điều bạn muốn.');
      s.chi.set(e.id,{id:e.id,text,vi:chu(e.vi??''),tt:'theo',ngay:e.ngay,nguon,nhac:[],ls:[{ngay:e.ngay,tt:'theo',loi:''}]});s.theo??=e.id;break;}
    case 'chi-tt':{const c=lay(s.chi,e.id,'điều theo đuổi');if(!Object.hasOwn(CHI_TT,e.tt))loi('Trạng thái không quen.');
      c.tt=e.tt;c.ls.push({ngay:e.ngay,tt:e.tt,loi:chu(e.loi??'')});
      // Thôi, gác hay tới nơi thì chỗ ấy để trống. Không tự kéo điều đã bỏ lên thay.
      if(e.tt==='theo')s.theo=e.id;else if(s.theo===e.id)s.theo=null;break;}
    // Hỏi lại điều muốn sau một quãng, không cho xem câu cũ. Để đặt cạnh nhau, không để chấm thật giả.
    case 'nhac':{const c=lay(s.chi,e.id,'điều theo đuổi'),text=chu(e.text,280);if(!text)loi('Chưa có lời nào.');c.nhac.push({ngay:e.ngay,text});break;}
    case 'dieu':{moi(s.dieu,'Điều này');const text=chu(e.text,280);if(!text)loi('Hãy viết điều ấy là gì.');
      s.dieu.set(e.id,{id:e.id,text,loai:Object.hasOwn(LOAI,e.loaiDieu)?e.loaiDieu:'nang-luc',vi:chu(e.vi??''),tim:e.tim===true,co:['co','thieu'].includes(e.co)?e.co:null,coDau:e.co??null,trich:chu(e.trich??'',300),nguon,ngay:e.ngay,bo:null,the:e.the??null,cu:e.cu??null});break;}
    case 'dieu-tt':{const d=lay(s.dieu,e.id,'điều này');d.co=['co','thieu'].includes(e.co)?e.co:null;d.coNgay=e.ngay;d.coLuc=s.n;if(e.trich)d.trich=chu(e.trich,300);break;}
    case 'dieu-bo':lay(s.dieu,e.id,'điều này').bo={ngay:e.ngay,vi:chu(e.vi??'')};break;
    case 'cua':{moi(s.cua,'Lối đi');const text=chu(e.text,200);if(!text)loi('Hãy đặt tên cho lối đi này.');
      const can=[...new Set(e.can??[])];can.forEach(id=>lay(s.dieu,id,'điều mà lối này cần'));
      if(e.han&&!laNgay(e.han))loi('Ngày khép không đọc được.');
      s.cua.set(e.id,{id:e.id,text,nho:chu(e.nho??''),ai:chu(e.ai??'',200),thu:chu(e.thu??''),can,doi:chu(e.doi??''),vo:chu(e.vo??''),chi:s.chi.has(e.chi)?e.chi:null,co:e.co===true,chuaRo:e.chuaRo===true,la:e.la===true,han:e.han??null,tt:'mo',nguon,ngay:e.ngay,ls:[]});break;}
    // Sau này mới biết lối ấy cần thêm điều gì.
    case 'cua-can':{const c=lay(s.cua,e.id,'lối đi');const th=Array.isArray(e.can)?e.can:[];th.forEach(id=>lay(s.dieu,id,'điều mà lối này cần'));c.can=[...new Set([...c.can,...th])];break;}
    case 'cua-tt':{const c=lay(s.cua,e.id,'lối đi');if(!Object.hasOwn(CUA_TT,e.tt))loi('Trạng thái không quen.');
      if(e.tt==='theo')for(const x of s.cua.values())if(x.tt==='theo'&&x.chi===c.chi)x.tt='mo';
      c.tt=e.tt;c.ls.push({ngay:e.ngay,tt:e.tt,loi:chu(e.loi??'')});break;}
    case 'buoc':{moi(s.buoc,'Việc này');const viec=chu(e.viec,900);if(!viec)loi('Hãy viết việc sẽ làm.');
      if(!Object.hasOwn(KIEU,e.kieu))loi('Chưa rõ đây là loại việc gì.');
      const k=KIEU[e.kieu],duoc=chu(e.duoc??'',280),chua=chu(e.chua??'',280);
      if(k.cham&&(!duoc||!chua))loi('Hãy viết trước: thấy gì là được, thấy gì là chưa. Viết lúc chưa biết kết quả thì mới công bằng.');
      if(!k.cham&&(duoc||chua))loi(`Việc loại "${k.ten}" không chấm được hay chưa được.`);
      if(e.han&&(!laNgay(e.han)||e.han<e.ngay))loi('Ngày xem lại phải từ hôm nay trở đi.');
      const nham=e.nham&&(s.dieu.has(e.nham)||s.cua.has(e.nham)||s.chi.has(e.nham))?e.nham:null;
      s.buoc.set(e.id,{id:e.id,viec,kieu:e.kieu,nham,hoi:chu(e.hoi??'',280),xong:chu(e.xong??'',280)||k.xong||'',duoc,chua,cach:chu(e.cach??'',160),doan:chu(e.doan??'',280),han:e.han??null,gio:Number.isFinite(+e.gio)&&e.gio>0?+e.gio:null,muon:e.muon===true,nguoiXem:chu(e.nguoiXem??'',200),nguon,ngay:e.ngay,ket:null,bo:null});break;}
    case 'buoc-bo':{const b=lay(s.buoc,e.id,'việc này');if(b.ket)loi('Việc này đã có kết quả, nên giữ lại trong sổ.');b.bo={ngay:e.ngay,vi:chu(e.vi??'')};break;}
    case 'ket':{const b=lay(s.buoc,e.id,'việc này');if(b.ket)loi('Việc này đã ghi kết quả rồi. Nếu ghi nhầm thì sửa dòng cũ.');if(b.bo)loi('Việc này đã bỏ.');ketHopLe(b,e);b.ket={...ketMoi(e),luc:s.n};break;}
    case 'thay':{const text=chu(e.text,1200);if(!text)loi('Hãy viết điều đã thấy.');if(!laMa(e.id)||s.thay.some(x=>x.id===e.id))loi('Dòng này thiếu mã.');
      s.thay.push({id:e.id,luc:s.n,ngay:e.ngay,text,ve:s.dieu.has(e.ve)||s.cua.has(e.ve)||s.chi.has(e.ve)||s.buoc.has(e.ve)?e.ve:null,dap:chu(e.dap??'',300),huong:[1,-1].includes(e.huong)?e.huong:0,trich:chu(e.trich??'',300),bo:null});break;}
    case 'long':{const text=chu(e.text,1200);if(!text||!laMa(e.id)||s.long.some(x=>x.id===e.id))loi('Chưa có lời nào.');s.long.push({id:e.id,ngay:e.ngay,text,muon:['con','bot'].includes(e.muon)?e.muon:null,bo:null});break;}
    case 'nghi':{if(!laNgay(e.den)||e.den<e.ngay)loi('Chọn ngày quay lại.');s.nghi.push({ngay:e.ngay,den:e.den,loi:chu(e.loi??'')});break;}
    case 'nhan':s.nhan.push({ngay:e.ngay,ve:e.ve??null,text:chu(e.text,300)});break;
    case 'canh':s.canh.push({ngay:e.ngay,loaiCanh:e.loaiCanh??[],text:chu(e.text,500)});break;
    case 'loi-ai':s.loiAi.push({ngay:e.ngay,hoi:chu(e.hoi??'',1500),text:chu(e.text,6000)});break;
    // Sửa điều ghi sai: giá trị đọc ra là chữ mới, chữ cũ vẫn nằm lại trong sổ.
    case 'sua':{
      const [bang,id]=[e.bang,e.id];if(!TRUONG[bang]?.includes(e.truong))loi('Chỗ này không sửa được.');
      const x=bang==='ket'?lay(s.buoc,id,'việc này').ket:Array.isArray(s[bang])?s[bang].find(t=>t.id===id):s[bang].get(id);
      if(!x)loi('Không tìm thấy dòng cần sửa.');
      if(bang==='buoc'&&x.ket&&['duoc','chua','xong'].includes(e.truong))loi('Dấu hẹn trước không đổi được sau khi đã có kết quả.');
      const cu=x[e.truong]??null,moi_=hopKieu(bang,e.truong,e.moi??null);
      if(bang==='ket')ketHopLe(s.buoc.get(id),{...x,[e.truong]:moi_});
      if(bang==='cua'&&e.truong==='can')moi_.forEach(i=>lay(s.dieu,i,'điều mà lối này cần'));
      if(['text','viec'].includes(e.truong)&&!moi_)loi('Chưa có chữ mới.');
      x[e.truong]=moi_;if(bang==='dieu'&&e.truong==='co')x.coDau=moi_;
      s.sua.push({ngay:e.ngay,bang,id,truong:e.truong,cu,moi:x[e.truong],vi:chu(e.vi??'')});break;}
    // Dòng ghi nhầm hẳn: gạch đi, không tính nữa, nhưng vẫn đọc lại được.
    case 'gach':{
      if(!Object.hasOwn(TRUONG,e.bang))loi('Không tìm thấy dòng cần gạch.');
      const x=e.bang==='ket'?null:Array.isArray(s[e.bang])?s[e.bang].find(t=>t.id===e.id):s[e.bang]?.get(e.id);
      if(e.bang==='ket'){const b=lay(s.buoc,e.id,'việc này');if(!b.ket)loi('Việc này chưa có kết quả.');s.sua.push({ngay:e.ngay,bang:'ket',id:e.id,truong:'*',cu:b.ket,moi:null,vi:chu(e.vi??'')});b.ket=null;break;}
      if(!x)loi('Không tìm thấy dòng cần gạch.');x.bo={ngay:e.ngay,vi:chu(e.vi??'')||'ghi nhầm',gach:true};
      if(e.bang==='chi'&&s.theo===e.id)s.theo=[...s.chi.values()].filter(c=>c.tt==='theo'&&!c.bo).at(-1)?.id??null;
      s.sua.push({ngay:e.ngay,bang:e.bang,id:e.id,truong:'*',cu:x.text??x.viec??'',moi:null,vi:x.bo.vi});break;}
    default:loi('Loại dòng này không quen: '+e.loai);
  }
  return s;
}
export const dung=so=>so.su.reduce(ap,rong());
// Ghi một lượt: tất cả cùng vào, hoặc không dòng nào vào.
export function ghi(so,...su){const m={...so,su:[...so.su,...su.filter(Boolean).map(e=>Object.freeze({...e}))]};dung(m);return m;}
export function doc(json){
  let b;try{b=typeof json==='string'?JSON.parse(json):json;}catch{loi('Đây không phải một cuốn sổ Kiến Mệnh.');}
  if(b?.v!==PHIEN||!Array.isArray(b.su)||b.su.length>20000)loi('Cuốn sổ này thuộc phiên bản khác hoặc bị hỏng.');
  const r={v:PHIEN,su:b.su,...(b.goc?{goc:b.goc}:{})};dung(r);return r;
}
