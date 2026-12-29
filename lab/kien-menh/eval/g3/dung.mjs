// G3. Dựng nhánh Kiến Mệnh bằng đúng engine và đúng lời mời của giao diện.
//   node dung.mjs loi <thư mục>   → loi-moi.json: lời mời gửi AI, từ don.json
//   node dung.mjs man <thư mục>   → kien-menh.json: màn đầu thành chữ, từ don.json + mach.json
import fs from 'node:fs';
import {trong,ghi,dung,khaiLo,themNgay} from '../../engine/ban.js';
import {docBan} from '../../engine/trang-thai.js';
import {ungVien,goiDau} from '../../engine/buoc.js';
import {loiMoiKhaiLo,thamDinhLo,ghepLo} from '../../engine/cau-ai.js';
const [,,lenh,tm]=process.argv,doc=f=>JSON.parse(fs.readFileSync(tm+'/'+f)),N='2027-01-04';
const lap=d=>{let b=ghi(trong(),{loai:'lap-chi',ngay:N,...d},...(d.von?[{loai:'them-von',ngay:N,id:'v',text:d.von}]:[]));const s=dung(b);return ghi(b,...khaiLo(s.chi,N));};
if(lenh==='loi')fs.writeFileSync(tm+'/loi-moi.json',JSON.stringify(doc('don.json').map(d=>({id:d.id,loi_moi:loiMoiKhaiLo(dung(lap(d)))})),null,1));
else{
  const mach=new Map(doc('mach.json').map(x=>[x.id,x.tra_loi]));
  fs.writeFileSync(tm+'/kien-menh.json',JSON.stringify(doc('don.json').map(d=>{
    let b=lap(d);const r=thamDinhLo(mach.get(d.id),N,'a');b=ghi(b,...ghepLo(dung(b),r,N));const s=dung(b),m=docBan(s),u=ungVien(s,m)[0],g=u.dat?[u.dat,u.bac]:goiDau(u.kieu);
    console.log(d.id,'loại',r.bo.length,r.bo.map(x=>x.join(': ')).join(' | '),'· bước',u.kieu,r.buocDau?'riêng':'CHUNG','· đường',m.mo.length);
    // Đúng những gì hiện ra khi chưa chạm thêm: hộp lời mách, thẻ bước kế, đường đầu mở sẵn, tên các ngọn đèn.
    const l=m.mo[0],tr=[`**${s.chi.text}**`,r.daCo,r.nhanDinh,`**Bước kế:** ${u.viec}\nĐược: ${g[0]}\nChưa được: ${g[1]}\n${u.anToan?`An toàn trước: ${u.anToan}\n`:''}${u.vi}`,
      `**Các con đường tới đó** (AI mách, chưa kiểm; chưa cần chọn ngay)`,
      ...m.mo.map((l,i)=>`**${l.ten}**${l.la?' (đường ít người biết là có)':''}: ${l.y}${i?'':`\nCái giá: ${l.doi}\nHay gãy ở: ${l.vo}`}`),
      `Điều phải đúng trên đường đầu, chưa điều nào được kiểm: ${l.dks.filter(x=>x.the!=='muon').map(x=>x.text).join('; ')}.`,r.hoiLai?`Một câu hỏi lại: ${r.hoiLai}`:''];
    return {id:d.id,tra_loi:tr.filter(Boolean).join('\n\n')};}),null,1));
}
