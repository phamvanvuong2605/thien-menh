// Chuyển hành trình của nguyên mẫu I sang sổ mới. Bản cũ được giữ nguyên từng chữ trong `goc`,
// nên lúc nào cũng lấy lại được. Bản cũ được đọc bằng chính engine cũ, không đoán.
import {dung as dungCu,doc as docCu} from '../../kien-menh/engine/ban.js';
import {PHIEN,dung} from './so.js';
const LOAI={'nang-luc':'nang-luc','tri-thuc':'hieu-biet','con-nguoi':'nguoi','nguon-luc':'gio-suc','moi-truong':'noi-chon','tin-nhiem':'tieng','y-muon':'gio-suc'};
// Loại việc cũ không nói đủ. "Đo mốc" cũ thường là làm thử rồi so với dấu, nên chỉ coi là ghi nhận khi việc ấy đúng là đếm, đo, ghi.
const DEM=/^(đo|đếm|ghi lại|ghi nhận|theo dõi|xem lại|tính)(?!\p{L})/iu;
const HOI=/^(hỏi|gặp|tìm|nhờ|viết thư|gọi hỏi)(?!\p{L})/iu;
const kieu=t=>t.loai==='hoi'||t.loai==='do'&&HOI.test(t.viec)?'hoi':t.loai==='do'&&DEM.test(t.viec)?'do':t.loai==='trinh'?'that':t.loai==='cham'?'that':'luyen';

export const laBanCu=j=>j?.v===1&&Array.isArray(j.su);
export function chuyen(cu){
  const goc=docCu(cu),s=dungCu(goc),su=[],ghiSau=[];
  const muon=[...s.dk.values()].filter(d=>d.the==='muon').map(d=>d.id);
  if(!s.chi)return {v:PHIEN,su:[],goc};
  const D=s.dau;let chiId='c-1',n=1;
  // Đổi hẳn điều muốn trong bản cũ là một điều mới, không phải sửa điều cũ.
  const chis=[];
  for(let i=0;i<goc.su.length;i++){const e=goc.su[i];
    if(e.loai==='lap-chi'){const doi=goc.su.slice(0,i).some(x=>x.loai==='xet-chi'&&x.kq==='doi')&&chis.at(-1)?.text!==e.text.trim();
      if(!chis.length||doi)chis.push({id:'c-'+n++,text:e.text,vi:e.vi??'',ngay:e.ngay});else{chis.at(-1).text=e.text;if(e.vi)chis.at(-1).vi=e.vi;}
      if(e.hoan&&!ghiSau.some(x=>x.text===e.hoan))ghiSau.push({loai:'ke',ngay:e.ngay,id:'k-'+i,text:e.hoan});}}
  chis.forEach((c,i)=>{if(i)ghiSau.push({loai:'chi-tt',ngay:c.ngay,id:chis[i-1].id,tt:'thoi',loi:'Đổi sang điều khác'});ghiSau.push({loai:'chi',ngay:c.ngay,id:c.id,text:c.text,vi:c.vi},{loai:'chi-tt',ngay:c.ngay,id:c.id,tt:'theo'});});
  const chiLuc=ng=>chis.filter(c=>c.ngay<=ng).at(-1)?.id??chiId;
  if(s.chi.canh)ghiSau.push({loai:'ke',ngay:s.chi.ngay,id:'k-canh',text:'Khi tới nơi: '+s.chi.canh});
  if(s.chi.giu)ghiSau.push({loai:'ke',ngay:s.chi.ngay,id:'k-giu',text:'Điều tôi không chịu mất: '+s.chi.giu});
  if(s.chi.gio!=null)ghiSau.push({loai:'ke',ngay:s.chi.ngay,id:'k-gio',text:`Mỗi tuần tôi có chừng ${s.chi.gio} giờ (bấm chọn gần đúng trong bản trước).`});
  for(const v of s.von)ghiSau.push({loai:'dieu',ngay:v.ngay,id:'v-'+v.id,text:v.text,loaiDieu:'nang-luc',co:'co',nguon:'nguoi'});
  // Vốn đã bỏ thì sang cùng dấu đã bỏ, không biến mất.
  goc.su.forEach((e,i)=>{if(e.loai!=='bo-von')return;const v=goc.su.find(x=>x.loai==='them-von'&&x.id===e.id);if(!v||s.von.some(x=>x.id===e.id)||ghiSau.some(x=>x.id==='v-'+e.id))return;
    ghiSau.push({loai:'dieu',ngay:v.ngay,id:'v-'+v.id,text:v.text,loaiDieu:'nang-luc',co:'co',nguon:'nguoi'},{loai:'dieu-bo',ngay:e.ngay,id:'v-'+v.id});});
  // Khuôn chung của bản cũ (nguon khung) chỉ đi theo khi người dùng đã chạm tới; phần còn lại vẫn nằm trong goc.
  const cham=new Set([...s.thu.values(),...s.huy].map(t=>t.dk).concat(s.chung.map(c=>c.dk)));
  // Mang một lối chung sang mà bỏ bớt điều nó cần thì bản đồ sẽ nói "đi được" sai. Nên hoặc mang trọn, hoặc để lại.
  const giuLo=[...s.lo.values()].filter(l=>l.nguon!=='khung'||l.id===s.theo||l.can.some(id=>cham.has(id)&&!muon.includes(id)));
  const giuDk=new Set([...s.dk.values()].filter(d=>!muon.includes(d.id)&&(d.nguon!=='khung'||cham.has(d.id)||giuLo.some(l=>l.can.includes(d.id)))).map(d=>d.id));
  for(const d of s.dk.values())if(giuDk.has(d.id)){ghiSau.push({loai:'dieu',ngay:d.ngay,id:d.id,text:d.text,loaiDieu:LOAI[d.loai]??'nang-luc',vi:d.vi,tim:d.tim,co:d.tuKhai==='co'?'co':d.tuKhai==='thieu'?'thieu':null,nguon:d.nguon});
    if(d.bo)ghiSau.push({loai:'dieu-bo',ngay:d.bo.ngay,id:d.id,vi:d.bo.vi});}
  for(const l of giuLo){ghiSau.push({loai:'cua',ngay:l.ngay,id:l.id,text:l.ten,nho:l.y,doi:l.doi,vo:l.vo,can:l.can.filter(id=>giuDk.has(id)&&s.dk.get(id).ngay<=l.ngay),chi:chiLuc(l.ngay),nguon:l.nguon});
    // Điều được thêm vào lối sau ngày mở lối.
    for(const id of l.can)if(giuDk.has(id)&&s.dk.get(id).ngay>l.ngay)ghiSau.push({loai:'cua-can',ngay:s.dk.get(id).ngay,id:l.id,can:[id]});
    if(l.gac)ghiSau.push({loai:'cua-tt',ngay:l.gac.ngay,id:l.id,tt:'gac',loi:l.gac.vi});}
  for(const e of goc.su)if(e.loai==='chon-lo'&&giuLo.some(l=>l.id===e.id)&&s.theo===e.id)ghiSau.push({loai:'cua-tt',ngay:e.ngay,id:e.id,tt:'theo'});
  const KQ={dat:'duoc','lung-chung':'lung',khong:'chua'};
  for(const t of [...s.thu.values(),...s.huy]){
    const k=kieu(t),ch=['luyen','that'].includes(k);
    ghiSau.push({loai:'buoc',ngay:t.mo,id:t.id,viec:t.viec,kieu:k,nham:giuDk.has(t.dk)?t.dk:chiLuc(t.mo),cach:t.cach===t.viec?'':t.cach.slice(0,160),muon:t.loai==='muon',han:t.han,gio:t.gio,...(ch?{duoc:t.dat,chua:t.bac}:{xong:`Theo bản trước: được nếu ${t.dat}; chưa được nếu ${t.bac}`.slice(0,280)}),nguon:t.nguon});
    if(t.dong){const c=t.dong;
      ghiSau.push({loai:'ket',ngay:c.ngay,id:t.id,lam:c.lam,thay:c.muc>=3?'':c.loi,dat:ch&&c.lam!=='chua'?KQ[c.kq]:null,dap:c.muc>=3?c.loi:'',can:c.canTro,gio:c.gio,...(c.kq==='dat'&&(!c.muc||t.loai==='thu'&&c.muc<3)?{nhe:true}:{}),...(muon.includes(t.dk)&&c.kq?{muon:c.kq==='dat'?'con':c.kq==='khong'?'bot':null}:{})});
      // Ở loại việc chỉ ghi nhận, kết luận cũ được giữ thành chữ, không đem ra chấm nữa.
      if(!ch&&c.kq)ghiSau.push({loai:'nhan',ngay:c.ngay,ve:t.id,text:`Bản trước ghi kết quả là "${{dat:'được','lung-chung':'lưng chừng',khong:'chưa được'}[c.kq]}".`});}
    else if(t.huy)ghiSau.push({loai:'buoc-bo',ngay:t.huy,id:t.id});
  }
  for(const c of s.cong)if(!c.thu)ghiSau.push({loai:'thay',ngay:c.ngay,id:'g-'+ghiSau.length,text:`Đã dành ${c.gio} giờ${c.loi?': '+c.loi:''}`,ve:c.dk});
  for(const c of s.chung)if(!c.thu)ghiSau.push({loai:'thay',ngay:c.ngay,id:'t-'+ghiSau.length,text:c.loi||'Ghi từ bản trước',ve:c.dk,huong:c.loai!=='hoi'&&c.muc>0?c.huong:0,dap:c.muc>=3?c.loi:''});
  for(const q of s.quyet)if(q.vi)ghiSau.push({loai:'nhan',ngay:q.ngay,ve:giuDk.has(q.dk)?q.dk:null,text:'Lúc xét lại: '+q.vi});
  for(const x of s.xet)if(x.kq!=='toi'&&x.loi)ghiSau.push({loai:'nhan',ngay:x.ngay,ve:chiLuc(x.ngay),text:'Xét lại điều muốn: '+x.loi});
  for(const x of s.xet)if(x.kq==='toi')ghiSau.push({loai:'chi-tt',ngay:x.ngay,id:chiLuc(x.ngay),tt:'toi',loi:x.loi});
  for(const a of s.loiAi)ghiSau.push({loai:'loi-ai',ngay:a.ngay,hoi:a.hoi,text:a.text});
  if(s.anToan)ghiSau.push({loai:'canh',ngay:s.ngay,text:s.anToan});
  su.push(...ghiSau.map((e,i)=>[e,i]).sort((a,b)=>a[0].ngay.localeCompare(b[0].ngay)||THU(a[0])-THU(b[0])||a[1]-b[1]).map(x=>x[0]));
  const r={v:PHIEN,su,goc};dung(r);return r;
}
const THU=e=>({ke:0,chi:1,dieu:2,cua:3,buoc:4}[e.loai]??5);
