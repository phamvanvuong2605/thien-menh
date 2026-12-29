// Giao diện với các công trình khác. Kiến Mệnh chỉ XUẤT đề nghị và ĐỌC câu trả lời,
// không ghi vào bản lưu trò chơi, không gọi mã của công trình khác.
import {cachNgay} from './ban.js';

// → Chấp Mệnh / Dòng ngày: bước đang mở thành bản nháp việc, đúng khuôn taskInput v2.
export function thanhViec(t,s,goal=''){
  const phut=Math.min(240,Math.max(10,Math.round((t.gio??1)*60)));
  return {title:t.viec.slice(0,80),notes:`Dấu được: ${t.dat}\nDấu chưa được: ${t.bac}`.slice(0,500),description:'',field:'Tùy chỉnh',period:'once',priority:'Cao',
    difficulty:2,mode:'check',target:1,start:t.mo,due:t.han,minutes:phut,...(goal?{goal,contribution:1}:{})};
}
// ← Thiên Cơ (TN1/TN2): sức làm đo từ dấu vết thay cho giờ tự khai, nếu người dùng cho phép.
export const nhanSucLam=(chi,tc)=>tc?.quyen&&Number.isFinite(tc.gioTuan)?{gio:Math.min(chi.gio??Infinity,tc.gioTuan),nguon:'dấu vết của Thiên Cơ'}:{gio:chi.gio,nguon:'bạn tự khai'};
// → Thiên Cơ: điều Kiến Mệnh biết mà lịch ngày không biết: việc nào đáng giữ chỗ nhất và vì sao.
export const choThienCo=(s,b)=>b.dang.map(t=>({viec:t.viec,gio:t.gio,han:t.han,baoVe:!!b.theo?.can.includes(t.dk),lyDo:b.dk.get(t.dk)?.text}));
// → Luyện Tâm: cặp mốc trước/sau cùng một cột, có nguồn ngoài. Đủ tư cách NỘP, không tự xét cảnh giới.
export function choLuyenTam(s){
  const r=[];
  for(const d of s.dk.values()){
    const c=s.chung.filter(x=>x.dk===d.id&&x.muc>=2&&x.loai!=='hoi');
    const sau=[...c].reverse().find(x=>x.huong===1&&x.muc>=3),truoc=c.find(x=>x!==sau&&x.ngay<(sau?.ngay??''));
    if(sau&&truoc)r.push({dieuKien:d.text,T0:{ngay:truoc.ngay,loi:truoc.loi},T1:{ngay:sau.ngay,loi:sau.loi,muc:sau.muc},cachNgay:cachNgay(truoc.ngay,sau.ngay)});
  }
  return r;
}
