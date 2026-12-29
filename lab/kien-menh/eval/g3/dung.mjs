// G3. Dựng nhánh Kiến Mệnh bằng đúng engine và đúng lời mời của giao diện.
//   node dung.mjs loi <thư mục>   → loi-moi.json: lời mời gửi AI, từ don.json
//   node dung.mjs man <thư mục>   → kien-menh.json: màn đầu thành chữ, từ don.json + mach.json
import fs from 'node:fs';
import {trong,ghi,dung,khaiLo,themNgay} from '../../engine/ban.js';
import {docBan,tinhGio} from '../../engine/trang-thai.js';
import {ungVien,goiDau,conChuaBiet} from '../../engine/buoc.js';
import {loiMoiKhaiLo,thamDinhLo,ghepLo} from '../../engine/cau-ai.js';
import {THU} from '../../engine/khung.js';
const [,,lenh,tm]=process.argv,doc=f=>JSON.parse(fs.readFileSync(tm+'/'+f)),N='2027-01-04';
const lap=d=>{let b=ghi(trong(),{loai:'lap-chi',ngay:N,...d},...(d.von?[{loai:'them-von',ngay:N,id:'v',text:d.von}]:[]));const s=dung(b);return ghi(b,...khaiLo(s.chi,N));};
if(lenh==='loi')fs.writeFileSync(tm+'/loi-moi.json',JSON.stringify(doc('don.json').map(d=>({id:d.id,loi_moi:loiMoiKhaiLo(dung(lap(d)))})),null,1));
else{
  const mach=new Map(doc('mach.json').map(x=>[x.id,x.tra_loi]));
  fs.writeFileSync(tm+'/kien-menh.json',JSON.stringify(doc('don.json').map(d=>{
    let b=lap(d);const r=thamDinhLo(mach.get(d.id),N,'a');b=ghi(b,...ghepLo(dung(b),r,N));const s=dung(b),m=docBan(s),u=ungVien(s,m)[0],g=goiDau(u.kieu);
    console.log(d.id,'loại',r.bo.length,r.bo.map(x=>x.join(': ')).join(' | '),'· bước',u.kieu,'· đường',m.mo.length);
    const tr=[`**${s.chi.text}**`,r.nhanDinh,`**Bước kế (${THU[u.kieu].ten.toLowerCase()}):** ${u.viec}\n${u.vi}\nThấy gì thì tính là được: "${g[0]}". Chưa: "${g[1]}". (bạn viết lại theo ý mình trước khi làm)\nDù được, vẫn chưa biết: ${conChuaBiet(u.kieu)}`,
      `**Các con đường tới đó** (AI mách, chưa kiểm; chưa cần chọn ngay)`,
      ...m.mo.map(l=>{const h=tinhGio(s,m,l);return `**${l.ten}**${l.la?' (ít người biết là có)':''}\n${l.y}\nCái giá: ${l.doi}\nHay gãy ở: ${l.vo}\nĐiều phải đúng: ${l.dks.filter(x=>x.the!=='muon').map(x=>x.text).join('; ')}${h?`\nƯớc đoán: ${h.tuan[0]} đến ${h.tuan[1]} tuần với quỹ giờ của bạn`:''}`;}),
      `**Đo rẻ nhất cho từng điều**\n${[...m.dk.values()].filter(x=>x.nguon==='ai').map(x=>`- ${x.text}: ${x.do}`).join('\n')}`,r.hoiLai?`Một câu hỏi lại: ${r.hoiLai}`:''];
    return {id:d.id,tra_loi:tr.filter(Boolean).join('\n\n')};}),null,1));
}
