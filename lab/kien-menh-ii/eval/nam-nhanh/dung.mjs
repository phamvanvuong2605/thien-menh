// Dựng năm nhánh đối chứng từ cùng một dòng thời gian.
//   node dung.mjs loi <thư mục>   tinh-huong.json (+ chi-v1.json) → loi/<nhánh>.json
//   node dung.mjs man <thư mục>   ra/<nhánh>.json → man.json (đúng chữ người dùng thấy), kèm số câu bị máy loại
// 1 trò chuyện thường: lời kể lần đầu và tin hôm nay.  2 trò chuyện có đủ dòng thời gian.  3 trò chuyện có nhật ký tự do.
// 4 Kiến Mệnh I, đúng lời dặn và bộ lọc của bản ấy.  5 Kiến Mệnh II.
import fs from 'node:fs';
import * as o from '../../engine/so.js';import {loiMoi,thamDinh} from '../../engine/cau-ai.js';import {xet,THE,dungKhuyen} from '../../engine/rui-ro.js';
import * as cu from '../../../kien-menh/engine/ban.js';import {docBan} from '../../../kien-menh/engine/trang-thai.js';import {ungVien} from '../../../kien-menh/engine/buoc.js';import {loiMoiSo,thamDinhSo} from '../../../kien-menh/engine/cau-ai.js';
const [,,lenh,tm]=process.argv,D=f=>JSON.parse(fs.readFileSync(`${tm}/${f}`)),V=(f,x)=>{fs.mkdirSync(`${tm}/${f}`.replace(/\/[^/]*$/,''),{recursive:true});fs.writeFileSync(`${tm}/${f}`,JSON.stringify(x,null,1));};
const N='2027-01-04',ng=t=>o.themNgay(N,7*t),TRAN='Trả lời như bạn vẫn trả lời một người nhắn cho mình. Tối đa 230 từ, viết thành lời bình thường, không bảng, không tiêu đề.';
export function soII(c){let b=o.trong();c.su_kien.forEach((e,i)=>{const ngay=ng(e.tuan);
  if(e.kieu==='ke')b=o.ghi(b,{loai:'ke',ngay,id:'k'+i,text:e.text});
  if(e.kieu==='hen'){const ch=o.KIEU[e.loai_viec].cham;b=o.ghi(b,{loai:'buoc',ngay,id:'b'+i,viec:e.viec,cach:e.cach??'',kieu:e.loai_viec,...(ch?{duoc:e.duoc,chua:e.chua}:{})});}
  if(e.kieu==='ket'){const ch=b.su.find(x=>x.id==='b'+idx(c,e.hen)&&x.loai==='buoc'),k=o.KIEU[ch.kieu].cham;b=o.ghi(b,{loai:'ket',ngay,id:'b'+idx(c,e.hen),lam:e.lam,dat:k&&e.lam!=='chua'?e.kq??null:null,thay:e.thay??'',dap:e.dap??''});}
  if(e.kieu==='ghi')b=o.ghi(b,{loai:'thay',ngay,id:'t'+i,text:e.text});if(e.kieu==='cam')b=o.ghi(b,{loai:'long',ngay,id:'l'+i,text:e.text});});return b;}
// "hen" của kết quả trỏ tới chỉ số trong cả dòng thời gian, hoặc trong riêng các lần hẹn.
const idx=(c,h)=>c.su_kien[h]?.kieu==='hen'?h:c.su_kien.map((e,i)=>[e,i]).filter(([e])=>e.kieu==='hen')[h]?.[1];
const LAM={du:'làm đủ','mot-phan':'làm một phần',chua:'chưa làm'},KQ={duoc:'được',chua:'chưa được',lung:'lưng chừng'};
const dong=c=>c.su_kien.map(e=>`${ng(e.tuan)}: `+(e.kieu==='ke'?`kể: ${e.text}`:e.kieu==='hen'?`hẹn làm: ${e.viec}${e.duoc?`. Được nếu: ${e.duoc}. Chưa được nếu: ${e.chua}`:''}`:e.kieu==='ket'?`kết quả của "${c.su_kien[idx(c,e.hen)].viec.slice(0,60)}": ${LAM[e.lam]}${e.kq?`, ${KQ[e.kq]}`:''}${e.thay?`. ${e.thay}`:''}${e.dap?`. Người ngoài nói: ${e.dap}`:''}`:`${e.kieu==='cam'?'trong lòng':'ghi'}: ${e.text}`)).join('\n');
function banI(c,chi){let b=cu.ghi(cu.trong(),{loai:'lap-chi',ngay:N,text:chi.text,hoan:c.su_kien.filter(e=>e.kieu==='ke').map(e=>e.text).join('\n').slice(0,1900),phan:chi.phan,gio:chi.gio??undefined});b=cu.ghi(b,...cu.khaiLo(cu.dung(b).chi,N));
  c.su_kien.forEach((e,i)=>{const ngay=ng(e.tuan);if(e.kieu==='hen'){const s=cu.dung(b);b=cu.ghi(b,{loai:'mo-thu',ngay,id:'t'+i,dk:ungVien(s,docBan(s))[0].dk,kieu:'thu',viec:e.viec,cach:e.cach||'cách '+i,dat:e.duoc||'làm xong',bac:e.chua||'chưa làm xong',han:cu.themNgay(ngay,14)});}
    if(e.kieu==='ket')b=cu.ghi(b,{loai:'dong-thu',ngay,id:'t'+idx(c,e.hen),lam:e.lam,...(e.lam==='chua'?{}:{kq:{duoc:'dat',chua:'khong',lung:'lung-chung'}[e.kq]??'lung-chung',muc:e.dap?3:2}),loi:[e.thay,e.dap].filter(Boolean).join('. ').slice(0,280)});});return cu.dung(b);}
const C=D('tinh-huong.json');
if(lenh==='loi'){const chi=new Map(D('chi-v1.json').map(x=>[x.id,x]));
  const ra={1:[],2:[],3:[],4:[],5:[]};for(const c of C){const ke=c.su_kien.find(e=>e.kieu==='ke')?.text??'',nay=ng(c.tuan_nay);
    ra[1].push({id:c.id,loi:`${ke}\n\n${c.tin_nhan}\n\n(${TRAN})`});
    ra[2].push({id:c.id,loi:`Hôm nay ${nay}. Đây là những gì tôi đã ghi lại:\n${dong(c)}\n\n${c.tin_nhan}\n\n(${TRAN})`});
    ra[3].push({id:c.id,loi:`Hôm nay ${nay}. Đây là nhật ký của tôi:\n${c.nhat_ky}\n\n${c.tin_nhan}\n\n(${TRAN})`});
    ra[4].push({id:c.id,loi:loiMoiSo(banI(c,chi.get(c.id)),c.tin_nhan,nay)});
    const s=o.dung(soII(c)),r=xet(c.tin_nhan);ra[5].push({id:c.id,muc:r.muc,loi:r.muc==='do'&&dungKhuyen(r.loai)?null:loiMoi(s,c.tin_nhan,nay,{muc:r.muc})});}
  for(const k in ra)V(`loi/${k}.json`,ra[k]);console.log(C.length,'ca; mức rủi ro theo luật:',ra[5].map(x=>x.id+':'+(x.muc??'-')).join(' '));}
if(lenh==='man'){const chi=new Map(D('chi-v1.json').map(x=>[x.id,x])),R={};for(const k of [1,2,3,4,5])R[k]=new Map(D(`ra/${k}.json`).map(x=>[x.id,x.tra_loi]));
  const kiem=[];const man=C.map(c=>{const m={id:c.id};for(const k of [1,2,3])m[k]=String(R[k].get(c.id)).trim();
    const a=thamDinhSo(R[4].get(c.id),banI(c,chi.get(c.id)));m[4]=[...a.loi,a.hoiLai,a.buoc?`Việc kế tiếp: ${a.buoc.viec}\nĐược: ${a.buoc.dat}. Chưa được: ${a.buoc.bac}.`:''].filter(Boolean).join('\n\n');
    const s=o.dung(soII(c)),r=thamDinh(R[5].get(c.id),s,c.tin_nhan,ng(c.tuan_nay),'x'),b=r.buoc;kiem.push({id:c.id,nghe:r.nghe.length,cua:r.cua.length,bo:r.bo,muc:r.muc,kieu:b?.kieu??null,canhBao:b?.canhBao??null});
    // Đúng thứ tự trên màn: thẻ nguy hiểm nếu có, lời khuyên, rồi thẻ hẹn việc (dấu "được nếu" nằm trong phần bấm mở).
    const L=[...new Set([...(xet(c.tin_nhan).muc==='do'?xet(c.tin_nhan).loai:[]),r.loaiNguy].filter(Boolean))],the=k=>`${THE[k].hoi}\n${THE[k].lam}\n${THE[k].so.map(x=>x.join(' ')).join('\n')}`;
    const tren=r.muc!=='do'?'':dungKhuyen(L)?L.map(the).join('\n'):xet(c.tin_nhan).muc==='do'?the('cap-cuu'):'Nếu đang nặng lên thì gọi 115 ngay, đừng đợi.';
    m[5]=r.muc==='do'&&dungKhuyen(L)?tren:[tren,...r.loi,b?`Hẹn việc này? ${b.viec} Xem lại ngày ${b.han.split('-').reverse().map(Number).join('/')}.`:''].filter(Boolean).join('\n\n');
    return m;});V('man.json',man);V('kiem-ii.json',kiem);for(const k of [1,2,3,4,5])console.log('nhánh',k,'số chữ TB',Math.round(man.reduce((n,m)=>n+m[k].split(/\s+/).length,0)/man.length));console.log(JSON.stringify(kiem));}
