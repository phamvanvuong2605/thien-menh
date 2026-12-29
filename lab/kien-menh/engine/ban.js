// Bản đồ Kiến Mệnh, ghi theo sự kiện. Trạng thái luôn dựng lại từ sổ sự kiện,
// nên điều đã xảy ra không bị viết lại. Đổi ý là thêm một sự kiện, không xóa.
// Thuần: không DOM, không mạng, không đồng hồ hệ thống (ngày do nơi gọi đưa vào).
import {MUON,PHAN,PHEP} from './khung.js';

export const PHIEN=1;
const chu=(x,max=280)=>typeof x==='string'?x.replace(/\s+/g,' ').trim().slice(0,max):'';
const so=(x,a,b)=>Number.isFinite(+x)&&x!==null&&x!==''?Math.min(b,Math.max(a,+x)):null;
const NGAY=/^\d{4}-\d{2}-\d{2}$/;
export const cachNgay=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
export const themNgay=(a,n)=>new Date(Date.parse(a+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);

export const trong=()=>({v:PHIEN,su:[]});
const loi=m=>{throw Object.assign(new Error(m),{ma:'kien-menh'});};

const rong=()=>({chi:null,von:[],dk:new Map(),lo:new Map(),thu:new Map(),chung:[],cong:[],quyet:[],huy:[],loiAi:[],anToan:'',theo:null,xet:[],ngay:null,dau:null});

// Áp một sự kiện. Ném lỗi khi sự kiện trái luật, nhờ đó ghi() từ chối trước khi lưu.
function ap(s,e){
  if(!NGAY.test(e.ngay||''))loi('Sự kiện thiếu ngày.');
  if(s.ngay&&e.ngay<s.ngay)loi('Ngày của sự kiện lùi về trước điều đã ghi.');
  s.ngay=e.ngay;s.dau??=e.ngay;
  const can=(map,id,ten)=>map.get(id)??loi('Không tìm thấy '+ten+'.');
  switch(e.loai){
    case 'lap-chi':{
      const text=chu(e.text);if(!text)loi('Hãy viết điều muốn kiến tạo.');
      if(e.phan&&!Object.hasOwn(PHAN,e.phan))loi('Chưa có loại phán quyết này.');
      s.chi={...(s.chi??{}),text,canh:chu(e.canh??s.chi?.canh??''),vi:chu(e.vi??s.chi?.vi??''),giu:chu(e.giu??s.chi?.giu??''),hoan:chu(e.hoan??s.chi?.hoan??'',3000),
        phan:e.phan??s.chi?.phan??null,gio:so(e.gio,0,100)??s.chi?.gio??null,ngay:s.chi?.ngay??e.ngay,sua:e.ngay};
      break;}
    case 'them-von':{
      const text=chu(e.text);if(!text||!e.id)loi('Vốn cần một lời mô tả.');
      s.von.push({id:e.id,text,ngay:e.ngay});break;}
    case 'bo-von':s.von=s.von.filter(v=>v.id!==e.id);break;
    case 'them-dk':{
      const text=chu(e.text);if(!text||!e.id)loi('Điều kiện cần một lời mô tả.');
      if(s.dk.has(e.id))loi('Điều kiện đã có.');
      if(!['nen','mui'].includes(e.vai??'nen'))loi('Vai điều kiện không hợp lệ.');
      const gio=Array.isArray(e.gio)&&e.gio.length===2?[so(e.gio[0],0,20000),so(e.gio[1],0,20000)]:null;
      s.dk.set(e.id,{id:e.id,text,loai:e.loaiDk??'nang-luc',vai:e.vai??'nen',the:e.the??null,tim:e.tim===true,nguon:e.nguon??'nguoi',vi:chu(e.vi??''),
        do:chu(e.do??'',500),dat:chu(e.dat??''),bac:chu(e.bac??''),buoc:null,gio:gio&&gio[0]!==null&&gio[1]>=gio[0]&&gio[1]>0?gio:null,tuKhai:e.tuKhai??null,bo:null,ngay:e.ngay});
      break;}
    case 'sua-dk':{
      const d=can(s.dk,e.id,'điều kiện');
      if(e.text!==undefined&&chu(e.text))d.text=chu(e.text);
      if(e.buoc){const b=e.buoc;if(!chu(b.viec)||!chu(b.dat)||!chu(b.bac))loi('Bước đề nghị cần việc và hai dấu.');
        d.buoc={viec:chu(b.viec,900),vi:chu(b.vi??''),dat:chu(b.dat),bac:chu(b.bac),gio:so(b.gio,0,200)};}
      if(e.vai)d.vai=e.vai==='mui'?'mui':'nen';
      if(e.tuKhai!==undefined)d.tuKhai=e.tuKhai;
      if(e.nguon==='nguoi')d.nguon='nguoi';
      if(e.lo){for(const id of e.lo){const l=can(s.lo,id,'con đường');if(!l.can.includes(d.id))l.can.push(d.id);}}
      break;}
    case 'bo-dk':{can(s.dk,e.id,'điều kiện').bo={ngay:e.ngay,vi:chu(e.vi??'')};
      for(const t of [...s.thu.values()])if(t.dk===e.id&&!t.dong){s.thu.delete(t.id);s.huy.push({...t,huy:e.ngay});}
      break;}
    case 'lai-dk':can(s.dk,e.id,'điều kiện').bo=null;break;
    case 'huy-thu':{const t=can(s.thu,e.id,'bước thử');if(t.dong)loi('Bước này đã có kết quả, không bỏ được.');s.thu.delete(e.id);s.huy.push({...t,huy:e.ngay});break;}
    case 'them-lo':{
      const ten=chu(e.ten);if(!ten||!e.id)loi('Con đường cần một tên.');
      if(s.lo.has(e.id))loi('Con đường đã có.');
      const cans=[...new Set(e.can??[])];cans.forEach(id=>can(s.dk,id,'điều kiện của con đường'));
      s.lo.set(e.id,{id:e.id,ten,y:chu(e.y??'',400),doi:chu(e.doi??''),vo:chu(e.vo??''),can:cans,phep:e.phep??null,nguon:e.nguon??'nguoi',
        nguonLink:(e.nguonLink??[]).filter(x=>/^https:\/\//.test(x?.url??'')).slice(0,4),gac:null,ngay:e.ngay});
      break;}
    case 'chon-lo':{const l=can(s.lo,e.id,'con đường');l.gac=null;s.theo=e.id;break;}
    case 'gac-lo':{can(s.lo,e.id,'con đường').gac={ngay:e.ngay,vi:chu(e.vi??'')};if(s.theo===e.id)s.theo=null;break;}
    case 'mo-thu':{
      const d=can(s.dk,e.dk,'điều kiện');
      if(d.bo)loi('Điều kiện này đã bỏ.');
      const viec=chu(e.viec,900),dat=chu(e.dat),bac=chu(e.bac);
      if(!viec||!e.id||s.thu.has(e.id))loi('Bước thử cần một việc rõ ràng.');
      // Ngưỡng phải có TRƯỚC khi làm. Đây là điểm khác cốt lõi với danh sách việc.
      if(!dat||!bac)loi('Hãy viết trước dấu hiệu "được" và dấu hiệu "chưa được", khi chưa biết kết quả.');
      if(!NGAY.test(e.han||'')||e.han<e.ngay)loi('Bước thử cần một ngày xem lại.');
      s.thu.set(e.id,{id:e.id,dk:e.dk,loai:e.kieu??'thu',viec,dat,bac,cach:chu(e.cach??'')||viec,gio:so(e.gio,0,2000),han:e.han,mo:e.ngay,lo:s.theo,dong:null,nguon:e.nguon??'nguoi'});
      break;}
    case 'dong-thu':{
      const t=can(s.thu,e.id,'bước thử');if(t.dong)loi('Bước thử này đã có kết quả.');
      if(!['du','mot-phan','chua'].includes(e.lam))loi('Hãy cho biết đã làm tới đâu.');
      if(e.lam!=='chua'&&!['dat','lung-chung','khong'].includes(e.kq))loi('Hãy chọn kết quả.');
      // Làm được một phần thì nhiều nhất là dấu tốt, chưa thể gọi là thực tại đã đáp lại.
      const muc=Math.min(so(e.muc,0,4)??0,e.lam==='du'?4:2);
      if(muc>=3&&e.kq==='dat'&&!chu(e.loi??''))loi('Mức này cần một câu: ai hay điều gì đã trả lời, và họ đã làm gì?');
      t.dong={ngay:e.ngay,lam:e.lam,kq:e.lam==='chua'?null:e.kq,muc,loi:chu(e.loi??'',400),gio:so(e.gio,0,2000)??0,canTro:e.canTro??null};
      if(t.dong.gio)s.cong.push({ngay:e.ngay,dk:t.dk,gio:t.dong.gio,thu:t.id});
      // Chưa làm đủ thì kết quả không được quyền kết tội phương pháp hay điều kiện.
      if(e.lam==='du'||(e.lam==='mot-phan'&&e.kq==='dat')){
        const huong=e.kq==='dat'?1:e.kq==='khong'?-1:0;
        s.chung.push({ngay:e.ngay,dk:t.dk,muc,huong,loai:t.loai,cach:t.cach,thu:t.id,loi:t.dong.loi});
      }
      break;}
    case 'ghi-chung':{
      can(s.dk,e.dk,'điều kiện');
      if(e.nguon==='ai')loi('Lời AI là lời mách, không phải bằng chứng.');
      const muc=so(e.muc,0,4);if(muc===null)loi('Bằng chứng cần một mức.');
      s.chung.push({ngay:e.ngay,dk:e.dk,muc,huong:e.huong===-1?-1:1,loai:e.ve==='can'?'hoi':'do',cach:'',thu:null,loi:chu(e.loi??'',400)});
      break;}
    case 'ghi-cong':{
      const gio=so(e.gio,0,2000);if(!gio)loi('Hãy ghi số giờ.');
      if(e.dk)can(s.dk,e.dk,'điều kiện');
      s.cong.push({ngay:e.ngay,dk:e.dk??null,gio,thu:null,loi:chu(e.loi??'')});break;}
    case 'phan-dinh':s.quyet.push({ngay:e.ngay,dk:e.dk??null,tang:e.tang,chon:chu(e.chon??''),vi:chu(e.vi??'',400)});break;
    // Lời an toàn thuộc về cả bản đồ, đi cùng mọi bước, cho tới khi đổi hẳn điều muốn kiến tạo.
    // Lời AI được giữ để đọc lại. Nó là lời khuyên, không phải bằng chứng, nên không chạm vào ngọn đèn nào.
    case 'loi-ai':s.loiAi.push({ngay:e.ngay,text:typeof e.text==='string'?e.text.slice(0,4000):'',hoi:chu(e.hoi??'',600)});break;
    case 'an-toan':s.anToan=chu(e.text,500);break;
    case 'xet-chi':s.xet.push({ngay:e.ngay,kq:e.kq,loi:chu(e.loi??'',400)});if(e.kq==='doi')s.anToan='';break;
    default:loi('Sự kiện không quen: '+e.loai);
  }
  return s;
}

export const dung=ban=>ban.su.reduce(ap,rong());
// Ghi nhiều sự kiện một lượt: hoặc tất cả hợp lệ, hoặc không gì thay đổi.
export function ghi(ban,...su){
  const moi={...ban,su:[...ban.su,...su.map(e=>Object.freeze({...e}))]};
  dung(moi);
  return moi;
}
export function doc(json){
  let b;try{b=typeof json==='string'?JSON.parse(json):json;}catch{loi('Tệp không phải bản đồ Kiến Mệnh.');}
  if(b?.v!==PHIEN||!Array.isArray(b.su)||b.su.length>20000)loi('Phiên bản hoặc cấu trúc bản đồ không nhận ra.');
  const ban={v:PHIEN,su:b.su};dung(ban);return ban;
}

// Khai lộ ngoại tuyến: từ loại phán quyết sinh điều kiện, từ phép sinh con đường.
// Sinh ra chỉ là giả thuyết của khung, nguon:'khung'.
export function khaiLo(chi,ngay,chonPhep=null,von=[],dau=''){
  const phan=PHAN[chi.phan];if(!phan)loi('Hãy chọn ai phán quyết thành tựu này.');
  const su=[],co=new Map();
  const dk=(d,tien)=>{const id=dau+tien+d.the;if(!co.has(id)){co.set(id,1);su.push({loai:'them-dk',ngay,id,text:d.text,loaiDk:d.loai,vai:d.vai,the:d.the,tim:!!d.tim,do:d.do,nguon:'khung'});}return id;};
  const muon=dk(MUON,'k-');
  const goc=phan.dk.map(d=>({the:d.the,id:dk(d,'k-')}));
  for(const p of chonPhep??xepPhep(chi,von)){
    const f=PHEP[p];
    const can=[muon,...goc.filter(g=>!f.bo.includes(g.the)||(g.the==='loi'&&phan.giuLoi&&p!=='doi-hinh')).map(g=>g.id),...f.them.map(d=>dk(d,'p-'))];
    su.push({loai:'them-lo',ngay,id:dau+'l-'+p,ten:f.ten,y:f.y,doi:f.doi,vo:f.vo,can,phep:p,nguon:'khung'});
  }
  return su;
}
// Xếp phép theo hoàn cảnh đã khai, kèm lý do. Chỉ là thứ tự gợi ý, không loại phép nào.
export function lyDoPhep(p,chi,von=[]){
  const it=chi.gio!==null&&chi.gio!==undefined&&chi.gio<=5;
  return {'nhap-mon':it&&'ít giờ riêng thì cần ngày thường tự thành buổi luyện','muon-luc':it&&'ít giờ thì đừng tự gánh đủ mọi phần',
    'ban-nho':'đi hết một vòng nhỏ sẽ lộ chỗ gãy sớm nhất','bac-cau':von.length>0&&'bạn đã có vốn đem sang','nguoc-dong':['cua-tuyen','dong-nghe','nguoi-dung'].includes(chi.phan)&&'thành tựu này do người khác nói "được"',
    'doi-hinh':!!chi.vi&&'bạn đã nói được điều cốt lõi mình tìm','dung-khi':false,'than-hanh':!it&&'bạn có quỹ giờ để tự luyện'}[p]||'';
}
export function xepPhep(chi,von=[],n=4){
  const uu=['ban-nho','than-hanh','nguoc-dong','nhap-mon','muon-luc','bac-cau','doi-hinh','dung-khi'];
  return uu.map((p,i)=>({p,d:(lyDoPhep(p,chi,von)?10:0)-i})).sort((a,b)=>b.d-a.d).slice(0,n).map(x=>x.p);
}
// Ý muốn là điều kiện của mọi đường; khát vọng đổi hẳn thì có một ngọn mới.
export const idMuon=s=>[...s.dk.values()].filter(d=>d.the==='muon'&&!d.bo).at(-1)?.id??null;
