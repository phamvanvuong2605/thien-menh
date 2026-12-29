// Tầng tăng cường: AI đọc cả cuốn sổ và nói, máy soát lại trước khi câu ấy tới người chơi.
// Tệp này không gọi mạng. Nơi gọi đưa `loiMoiAI` cho mô hình nào cũng được rồi trả lời đáp vào `soatAI`. Vắng AI thì quan.js vẫn chạy.
import {current,daysBetween,modeOf,progressOf,recurring,shiftDay,today} from '../nen/game/tasks.js';
import {plannedDay} from '../nen/game/dong-ngay.js';
const n=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7)),THU=['chủ nhật','thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy'];
const thuCua=day=>new Date(day+'T12:00Z').getUTCDay();
// Phần sổ được đưa ra ngoài: dòng việc, ngày, tiến độ mục tiêu. Không nhật ký, không ghi chú, không tên người chơi.
export function trichSo(s,r,d){
  const ngay=today(d),xong=t=>s.grants[t.id+':all'];
  return s.tasks.flatMap(t=>{
    const dong=(r.dong[t.id]??t.title).replace(/\s+/g,' ').slice(0,200);
    if(t.period==='once'){const x=xong(t);return x&&daysBetween(x.day??ngay,ngay)>14?[]:[{id:t.id,dong,ghi:t.created||'',lam:x?'':plannedDay(s,t,ngay),han:t.due||'',xong:x?x.day??ngay:'',mo:!x}];}
    if(recurring(t)||modeOf(t)==='steps'||current(s,t,d))return [];
    const ghi=(s.journeyWork??[]).filter(w=>w.task===t.id&&!w.retracted&&daysBetween(w.day,ngay)<=21).map(w=>n(w.day)+': '+w.remaining).join(', ');
    return [{id:t.id,dong:dong+', đã được '+progressOf(s,t,d)+' trên '+t.target+' '+(t.unit||'')+(ghi?' ('+ghi+')':''),ghi:t.created||'',lam:'',han:t.due||'',xong:'',mo:true}];
  });
}
// Hai lời mời, chọn theo sức mô hình. Đo mù trên bộ K–L: mô hình mạnh nói được nhiều câu đáng hơn hẳn khi để tự nhiên;
// mô hình nhỏ thì ngược lại, không có ba câu tự hỏi là nói bừa (đúng 25–30%), có thì đúng 8/8.
// dong: [{dong,ghi,lam,han,xong,mo}]
export const loiMoiAI=(dong,ngay,gio,{nho=false}={})=>(nho?moiNho:moiManh)(gio+' '+THU[thuCua(ngay)]+' '+n(ngay))+`
Trả về đúng một JSON: {"cau":"…","viec":[số thứ tự các dòng liên quan]} hoặc null.
`+dong.map((x,i)=>i+'. '+x.dong+' [ghi '+(x.ghi?n(x.ghi):'?')+(x.xong?'; đã xong '+n(x.xong):(x.lam?'; định làm '+n(x.lam):'; chưa định ngày')+(x.han?'; hạn '+n(x.han):''))+']').join('\n');
const moiManh=luc=>`Bạn là trợ lý đọc cuốn sổ việc của một người vào lúc ${luc}. Nếu có điều gì hữu ích để nói với họ ngay lúc này thì nói, không thì trả null. Tối đa hai câu ngắn, tiếng Việt tự nhiên.`;
const moiNho=luc=>`Bạn đọc cuốn sổ việc của một người vào lúc ${luc}. Hãy lặng lẽ xét theo thứ tự:
1. Cứ để y như sổ đang ghi thì vài ngày tới chuyện gì hỏng, hụt hay uổng công? Tìm chỗ hai dòng chưa gặp nhau: hai việc không thể cùng lúc, việc chuẩn bị nằm sau điều nó chuẩn bị cho, thời gian chờ dài hơn thời gian còn lại, một dòng đã làm dòng khác thành thừa, cùng một chuyện ghi đi ghi lại mà ngày càng nặng.
2. Có một khoảng nào sắp khép lại, để qua thì sửa khó hơn hẳn hoặc không sửa được nữa không?
3. Việc nhỏ nhất làm được ngay bây giờ mà đổi được điều đó là gì? Có khi là nhắn một câu, có khi là bỏ bớt một việc.
Chỉ nói khi cả ba câu đều có đáp án chắc, dựa vào chính những dòng trong sổ, và người ấy có thể chưa thấy. Thiếu một câu thì trả null. Phần lớn cuốn sổ đáng nhận null. Đừng nhắc việc chỉ vì sắp tới hạn, đừng nhắc lại điều họ đã xếp ổn, đừng đoán điều sổ không ghi.
Cách nói: tối đa hai câu ngắn, tiếng Việt đời thường, điềm tĩnh. Câu đầu nối những điều sổ đang ghi, câu sau chỉ đúng một việc nhỏ ấy. Không khuyên chung chung, không khen, không giục, không đoán bệnh hay tâm trạng, không gọi họ là anh, chị hay em, không dùng con số nào ngoài sổ.`;
const CAM=/chắc chắn sẽ|bạn luôn|lười|trì hoãn|chuyên gia|nghiên cứu|\d+ ?%/iu;
// Máy không hiểu câu ấy đúng hay sai về nghĩa. Nó chỉ bắt được những lỗi kiểm được: ngày, thứ, con số, dòng không có thật, lời cấm.
export function soatAI(dap,dong,ngay){
  let x;
  try{x=typeof dap==='string'?JSON.parse(/\{[\s\S]*\}/.exec(dap)?.[0]??'null'):dap;}catch{return null;}
  if(!x||typeof x.cau!=='string'||!Array.isArray(x.viec)||!x.viec.length||x.viec.some(i=>!Number.isInteger(i)||!dong[i])||!x.viec.some(i=>dong[i].mo))return null;
  const cau=x.cau.trim();
  if(cau.length<15||cau.length>260||CAM.test(cau)||/[<>{}]/.test(cau))return null;
  // Năm của d/m là năm khiến ngày ấy gần hôm nay nhất, để sổ cuối tháng Chạp không đọc nhầm tháng Giêng.
  const bien=(a,b)=>['-1','0','1'].map(k=>String(+ngay.slice(0,4)+ +k)+'-'+String(b).padStart(2,'0')+'-'+String(a).padStart(2,'0')).sort((p,q)=>Math.abs(Date.parse(p)-Date.parse(ngay))-Math.abs(Date.parse(q)-Date.parse(ngay)))[0];
  const so=dong.map(d=>[d.dong,d.lam&&n(d.lam),d.han&&n(d.han),d.ghi&&n(d.ghi),d.xong&&n(d.xong)].join(' ')).join(' ')+' '+n(ngay)+' '+n(shiftDay(ngay,1)),moc=[...so.matchAll(/(?<!\d)(\d{1,2})\/(\d{1,2})(?!\d)/g)].map(m=>bien(+m[1],+m[2])).filter(x=>Date.parse(x)).sort();
  // Ngày trong câu phải nằm trong khoảng cuốn sổ nói tới; đi kèm thứ thì thứ phải khớp lịch. Ngày không có sẵn trong sổ thì bắt buộc kèm thứ.
  for(const m of cau.matchAll(/(?:(chủ nhật|thứ (?:hai|ba|tư|năm|sáu|bảy))[^\d.]{0,12})?(?<!\d)(\d{1,2})\/(\d{1,2})(?!\d)/giu)){
    const day=bien(+m[2],+m[3]);
    if(!Date.parse(day)||day<moc[0]||day>moc.at(-1)||!m[1]&&!moc.includes(day)||m[1]&&THU[thuCua(day)]!==m[1].toLocaleLowerCase('vi'))return null;
  }
  // Con số trần: có trong sổ, là số ngày giữa hai mốc trong sổ, hoặc là tổng số giờ của các dòng được chỉ. "Mùng" là ngày âm, máy không soát được nên bỏ qua.
  const coSo=new Set((so.match(/\d+/g)??[]).map(Number));
  for(const a of moc)for(const b of moc)coSo.add(Math.abs(Math.round((Date.parse(a)-Date.parse(b))/864e5)));
  coSo.add(x.viec.reduce((t,i)=>t+Number(/(\d+) ?(?:tiếng|giờ)/i.exec(dong[i].dong)?.[1]??0),0));
  for(const m of cau.replace(/\d{1,2}\/\d{1,2}|(?:mùng|mồng) \d+/giu,' ').matchAll(/\d+/g))if(!coSo.has(+m[0]))return null;
  return {mat:'ai',cau,viec:x.viec,ids:x.viec.map(i=>dong[i].id).filter(Boolean),khoa:'ai:'+x.viec.slice().sort((a,b)=>a-b).map(i=>dong[i].id??i).join('-')};
}
// Dấu của cuốn sổ. Mỗi ngày nhiều nhất một lần nhờ đọc, và chỉ khi sổ đã khác lần trước. Đây là phần giữ chi phí thấp.
export const dauSo=dong=>{let h=5381;for(const c of JSON.stringify(dong.map(x=>[x.dong,x.lam,x.xong])))h=(h*33^c.codePointAt(0))>>>0;return h.toString(36);};
export const nenHoi=(r,dong,ngay)=>dong.filter(x=>x.mo).length>=3&&(!r.hoi||r.hoi.day!==ngay&&r.hoi.dau!==dauSo(dong));
export const daHoi=(r,dong,ngay)=>({...structuredClone(r),hoi:{day:ngay,dau:dauSo(dong)}});
