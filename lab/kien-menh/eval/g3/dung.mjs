// G3 và G7. Dựng nhánh Kiến Mệnh bằng đúng engine, đúng lời mời và đúng thứ hiện ra trên giao diện.
//   node dung.mjs loi <thư mục>     don.json → loi-moi.json (lời mời lần đầu)
//   node dung.mjs man <thư mục>     don.json + mach.json → kien-menh.json (hộp trả lời đầu tiên thành chữ)
//   node dung.mjs so-loi <thư mục>  don + mach + so + quay-lai → so-loi-moi.json (lời mời kèm sổ)
//   node dung.mjs so-man <thư mục>  … + so-mach.json → so-kien-menh.json
// Vòng 1 và 2 dựng bằng bản cũ của tệp này, xem lịch sử git.
import fs from 'node:fs';
import {trong,ghi,dung,khaiLo,themNgay} from '../../engine/ban.js';
import {docBan} from '../../engine/trang-thai.js';
import {ungVien} from '../../engine/buoc.js';
import {loiMoiKhaiLo,thamDinhLo,ghepLo,loiMoiSo,thamDinhSo} from '../../engine/cau-ai.js';
const [,,lenh,tm]=process.argv,doc=f=>JSON.parse(fs.readFileSync(tm+'/'+f)),viet=(f,x)=>fs.writeFileSync(tm+'/'+f,JSON.stringify(x,null,1)),N='2027-01-04';
const map=f=>new Map(doc(f).map(x=>[x.id,x]));
const lap=d=>{const b=ghi(trong(),{loai:'lap-chi',ngay:N,...d});return ghi(b,...khaiLo(dung(b).chi,N));};
const mo=(d,m)=>{let b=lap(d);const r=thamDinhLo(m,N,'a');return [ghi(b,...ghepLo(dung(b),r,N)),r];};
// Sổ: người dùng ghi từng dòng. Bước đầu nằm ở điều kiện AI đặt nó vào; bước sau ở bước ứng dụng đang đề nghị lúc ấy.
// Các bước có thể chồng tuần nhau, nên trải mọi việc hẹn và ghi ra theo ngày.
const ghiSo=(b,dong)=>{const viec=dong.flatMap((x,i)=>[{ng:themNgay(N,7*(x.hen.tuan-1)),k:1,x,i},{ng:themNgay(N,7*x.ghi.tuan-1),k:0,x,i}]).sort((p,q)=>p.ng.localeCompare(q.ng)||p.k-q.k);
  for(const {ng,k,x,i} of viec)if(k){const s=dung(b),dk=ungVien(s,docBan(s))[0].dk;b=ghi(b,{loai:'mo-thu',ngay:ng,id:'t'+i,dk,kieu:'thu',viec:x.hen.viec,cach:x.hen.cach||'cách '+(i+1),dat:x.hen.dat,bac:x.hen.bac,han:themNgay(N,7*x.ghi.tuan-1)});}
    else b=ghi(b,{loai:'dong-thu',ngay:ng,id:'t'+i,lam:x.ghi.lam,kq:x.ghi.kq||undefined,muc:+(x.ghi.muc??0),canTro:x.ghi.canTro||undefined,loi:x.ghi.loi||(x.ghi.kq==='dat'&&x.ghi.muc>=3?'có người đáp lại':'')});
  return b;};
if(lenh==='loi')viet('loi-moi.json',doc('don.json').map(d=>({id:d.id,loi_moi:loiMoiKhaiLo(dung(lap(d)))})));
if(lenh==='man'){const m=map('mach.json');viet('kien-menh.json',doc('don.json').map(d=>{const [,r]=mo(d,m.get(d.id).tra_loi),B=r.buocDau?.buoc;
  console.log(d.id,'loại',r.bo.length,r.bo.map(x=>x.join(': ')).join(' | '),B?'':'KHÔNG CÓ BƯỚC RIÊNG');
  return {id:d.id,tra_loi:[...r.loi,B?`**Việc của tuần này**\n${B.viec}\nĐược: ${B.dat}\nChưa được: ${B.bac}`:'',r.anToan?`An toàn trước: ${r.anToan}`:'',`**${r.su.filter(e=>e.loai==='them-lo').length} con đường tới đó**`,...r.su.filter(e=>e.loai==='them-lo').map(l=>`**${l.ten}**${l.la?' (ít người biết là có)':''}: ${l.y}`)].filter(Boolean).join('\n\n')};}));}
if(lenh==='so-loi'||lenh==='so-man'){const D=map('don.json'),M=map('mach.json'),S=map('so.json'),R=lenh==='so-man'&&map('so-mach.json'),ra=[];
  for(const q of doc('quay-lai.json')){const b=ghiSo(mo(D.get(q.id),M.get(q.id).tra_loi)[0],S.get(q.id).so),s=dung(b);
    if(!R)ra.push({id:q.id,loi_moi:loiMoiSo(s,q.nhan,themNgay(N,7*q.tuan))});
    else{const r=thamDinhSo(R.get(q.id).tra_loi,s);console.log(q.id,r.buoc?'có bước':'KHÔNG BƯỚC',r.hoiLai?'· hỏi lại':'');ra.push({id:q.id,tra_loi:[...r.loi,r.hoiLai?`**${r.hoiLai}**`:'',r.buoc?`**Việc kế tiếp**\n${r.buoc.viec}\nĐược: ${r.buoc.dat}\nChưa được: ${r.buoc.bac}`:''].filter(Boolean).join('\n\n')});}}
  viet(R?'so-kien-menh.json':'so-loi-moi.json',ra);}
