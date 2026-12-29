// Tầng ba, tùy chọn: AI đọc cả cuốn sổ và nói; máy soát lại trước khi câu ấy tới người chơi.
// Phần này không tự gọi mạng. Nơi gọi đưa `loiMoiAI` cho mô hình nào cũng được rồi trả lời đáp vào `soatAI`.
// Vắng AI thì hai lúc buông và dời, cùng các con mắt trong quan.js, vẫn chạy đủ.
const n=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7)),THU=['chủ nhật','thứ hai','thứ ba','thứ tư','thứ năm','thứ sáu','thứ bảy'];
const thuCua=day=>new Date(day+'T12:00Z').getUTCDay();
// dong: [{dong,ghi,lam,xong,mo}]
export const loiMoiAI=(dong,ngay,gio)=>`Bạn đọc cuốn sổ việc của một người vào lúc ${gio} ${THU[thuCua(ngay)]} ${n(ngay)}. Nếu ngay lúc này có một điều thật sự đáng nói mà họ có thể chưa thấy, thường là hai dòng họ tự viết đang vướng nhau, hãy nói. Không có thì trả null. Đa số lần đáp án đúng là null. Việc chỉ sắp tới hạn thì đã có chỗ khác nhắc, đừng nói.
Cách nói: tối đa hai câu ngắn, tiếng Việt đời thường, điềm tĩnh. Câu đầu nêu điều sổ đang ghi, câu sau chỉ một việc nhỏ làm được ngay. Không khuyên chung chung, không khen, không giục, không đoán bệnh hay tâm trạng, không dùng con số nào ngoài sổ.
Trả về đúng một JSON: {"cau":"…","viec":[số thứ tự các dòng liên quan]} hoặc null.
`+dong.map((x,i)=>i+'. '+x.dong+' [ghi '+(x.ghi?n(x.ghi):'?')+(x.xong?'; đã xong '+n(x.xong):x.lam?'; định làm '+n(x.lam):'; để ngỏ')+']').join('\n');
const CAM=/chắc chắn sẽ|bạn luôn|lười|trì hoãn|chuyên gia|nghiên cứu|\d+ ?%/iu;
export function soatAI(dap,dong,ngay){
  let x;
  try{x=typeof dap==='string'?JSON.parse(/\{[\s\S]*\}/.exec(dap)?.[0]??'null'):dap;}catch{return null;}
  if(!x||typeof x.cau!=='string'||!Array.isArray(x.viec)||!x.viec.length||x.viec.some(i=>!Number.isInteger(i)||!dong[i])||!x.viec.some(i=>dong[i].mo))return null;
  const cau=x.cau.trim();
  if(cau.length<15||cau.length>260||CAM.test(cau)||/[<>{}]/.test(cau))return null;
  // Mọi ngày d/m phải có trong sổ hoặc là hôm nay, mai; thứ đi kèm phải khớp lịch.
  const nam=ngay.slice(0,4),bien=(a,b)=>nam+'-'+String(b).padStart(2,'0')+'-'+String(a).padStart(2,'0'),mai=new Date(Date.parse(ngay)+864e5).toISOString().slice(0,10);
  const so=dong.map(d=>[d.dong,d.lam&&n(d.lam),d.ghi&&n(d.ghi),d.xong&&n(d.xong)].join(' ')).join(' ')+' '+n(ngay)+' '+n(mai),coNgay=new Set([...so.matchAll(/(\d{1,2})\/(\d{1,2})/g)].map(m=>+m[1]+'/'+ +m[2]));
  for(const m of cau.matchAll(/(?:(chủ nhật|thứ (?:hai|ba|tư|năm|sáu|bảy))[^\d.]{0,12})?(?<!\d)(\d{1,2})\/(\d{1,2})(?!\d)/giu)){
    if(!coNgay.has(+m[2]+'/'+ +m[3]))return null;
    if(m[1]&&THU[thuCua(bien(+m[2],+m[3]))]!==m[1].toLocaleLowerCase('vi'))return null;
  }
  // Con số trần: phải có trong sổ, hoặc là số ngày giữa hai mốc trong sổ, hoặc tổng số giờ các dòng được chỉ.
  const coSo=new Set((so.match(/\d+/g)??[]).map(Number)),moc=[...coNgay].map(s=>{const [a,b]=s.split('/');return Date.parse(bien(a,b));});
  for(const a of moc)for(const b of moc)coSo.add(Math.abs(Math.round((a-b)/864e5)));
  coSo.add(x.viec.reduce((t,i)=>t+Number(/(\d+) ?(?:tiếng|giờ)/i.exec(dong[i].dong)?.[1]??0),0));
  for(const m of cau.replace(/\d{1,2}\/\d{1,2}/g,' ').matchAll(/\d+/g))if(!coSo.has(+m[0]))return null;
  return {mat:'ai',cau,viec:x.viec,khoa:'ai:'+x.viec.slice().sort((a,b)=>a-b).map(i=>dong[i].id??i).join('-')};
}
