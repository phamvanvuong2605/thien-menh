// Đọc trạng thái từng điều kiện từ bằng chứng. Mỗi điều kiện trả lời ba câu:
//   cần không?  ·  có chưa?  ·  xây được không?
// Không có phần trăm: dữ liệu của một đời người quá mỏng để nói 73%.
import {cachNgay} from './ban.js';

export const NGUONG=3;           // cột chỉ sáng hẳn khi thực tại đã đáp lại
export const TT={
  vung:{ten:'Đã vững',y:'Thực tại đã xác nhận.'},
  dau:{ten:'Có dấu',y:'Đã có dấu tốt, chưa qua người khác hay tình huống thật.'},
  mo:{ten:'Còn trong sương',y:'Chưa biết mình đang có tới đâu.'},
  thieu:{ten:'Đang thiếu',y:'Biết là chưa có. Biết được điều này đã là một bước.'},
  chan:{ten:'Đang chặn',y:'Đã làm đủ bằng nhiều cách mà chưa qua.'},
  thua:{ten:'Hóa ra không cần',y:'Người đi trước hoặc thực tại cho thấy bỏ qua được.'}
};

export function docDk(s,d){
  const ds=s.chung.filter(c=>c.dk===d.id&&c.muc>0);          // mức 0 là cảm giác: được ghi, không được tính
  const can=ds.filter(c=>c.loai==='hoi'),co=ds.filter(c=>c.loai!=='hoi');
  const canCuoi=can.at(-1);
  // Cách khác nhau đã làm ĐỦ mà không qua, tính từ lần tốt gần nhất.
  const totCuoi=co.map(c=>c.huong).lastIndexOf(1);
  const hong=co.slice(totCuoi+1).filter(c=>c.huong===-1);
  const cachHong=[...new Set(hong.filter(c=>c.thu&&c.loai!=='do').map(c=>c.cach.toLowerCase()))];
  const tot=co.filter(c=>c.huong===1);
  const caoTot=tot.length?Math.max(...tot.map(c=>c.muc)):0;
  const cuoi=co.at(-1);
  // Bằng chứng ngược chỉ gỡ được bằng chứng thuận khi nó đến sau và không yếu hơn.
  const nguoc=hong.length?Math.max(...hong.map(c=>c.muc)):0;
  let tt;
  if(canCuoi?.huong===-1&&canCuoi.muc>=2)tt='thua';
  else if(caoTot>=NGUONG&&nguoc<caoTot)tt='vung';
  else if(cachHong.length>=2)tt='chan';
  else if(caoTot>=1&&nguoc<caoTot)tt='dau';
  else if(hong.length||d.tuKhai==='thieu')tt='thieu';
  else if(d.tuKhai==='co')tt='dau';
  else tt='mo';
  const xay=tot.some(c=>c.thu&&c.loai!=='do')?'duoc':cachHong.length>=2?'kho':cachHong.length?'nghi':'chua-biet';
  return {id:d.id,tt,muc:caoTot,cachHong,xay,canBiet:!!canCuoi&&canCuoi.muc>=2||d.nguon==='nguoi',cuoi,
    gio:s.cong.filter(c=>c.dk===d.id).reduce((n,c)=>n+c.gio,0)};
}

export function docBan(s){
  const dk=new Map([...s.dk.values()].filter(d=>!d.bo).map(d=>[d.id,{...d,...docDk(s,d)}]));
  const lo=[...s.lo.values()].map(l=>{
    const c=l.can.map(id=>dk.get(id)).filter(Boolean);
    return {...l,dks:c,vung:c.filter(d=>d.tt==='vung').length,tong:c.filter(d=>d.tt!=='thua').length,
      chan:c.filter(d=>d.tt==='chan').map(d=>d.id),chuaBiet:c.filter(d=>d.tt==='mo').length};
  });
  const mo=lo.filter(l=>!l.gac);
  // Cột chung: đi đường nào còn mở cũng cần. Xây nó thì không uổng khi đổi đường.
  const dem=new Map();mo.forEach(l=>l.can.forEach(id=>dem.set(id,(dem.get(id)??0)+1)));
  const chung=mo.length>1?[...dem].filter(([id,n])=>n===mo.length&&dk.has(id)).map(([id])=>id):[];
  const dang=[...s.thu.values()].filter(t=>!t.dong);
  return {dk,lo,mo,theo:lo.find(l=>l.id===s.theo)??null,chung,dem,dang};
}

// Phép tính thật về giờ: chỉ nói khi có đủ số, luôn là khoảng, luôn ghi nguồn là ước đoán.
export function tinhGio(s,b,lo){
  if(!lo||!s.chi?.gio)return null;
  const con=lo.dks.filter(d=>d.gio&&!['vung','thua'].includes(d.tt));
  // Khóa `gio` của docDk là giờ ĐÃ đổ; giờ ước lấy từ s.dk.
  const uoc=lo.dks.map(d=>({d,g:s.dk.get(d.id).gio})).filter(x=>x.g&&!['vung','thua'].includes(x.d.tt));
  if(!uoc.length)return null;
  const a=uoc.reduce((n,x)=>n+Math.max(0,x.g[0]-x.d.gio),0),c=uoc.reduce((n,x)=>n+Math.max(0,x.g[1]-x.d.gio),0);
  return {gio:[a,c],tuan:[Math.ceil(a/s.chi.gio),Math.ceil(c/s.chi.gio)],thieuSo:lo.dks.length-uoc.length,con:con.length};
}

// Tiến hay chỉ bận? Đối chiếu công đã đổ với số điều kiện thật sự đổi trạng thái.
export function thuoc(s,ngay,ngayQua=28){
  const trong=x=>cachNgay(x.ngay,ngay)<=ngayQua&&cachNgay(x.ngay,ngay)>=0;
  const gio=s.cong.filter(trong).reduce((n,c)=>n+c.gio,0);
  const ch=s.chung.filter(c=>trong(c)&&c.muc>=2&&c.huong!==0);
  const camGiac=s.chung.filter(c=>trong(c)&&c.muc===0).length;
  const sang=new Set(ch.filter(c=>c.huong===1).map(c=>c.dk)).size,bac=new Set(ch.filter(c=>c.huong===-1).map(c=>c.dk)).size;
  const ket=gio===0&&!ch.length?'yen':!ch.length&&gio>=6?'ban-khong-tien':!ch.length?'chua-ro':sang?'tien':'hieu-ra';
  return {gio,sang,bac,camGiac,ket,loi:{
    yen:'Chưa có gì được ghi trong quãng này. Điều đó không nói gì về bạn.',
    'ban-khong-tien':`Đã đổ ${gio} giờ mà chưa có bằng chứng nào từ mức "Cùng một đề" trở lên. Có thể vẫn đang tiến, nhưng chưa có thước nào cho thấy.`,
    'chua-ro':'Mới bắt đầu, chưa đủ để nói tiến hay chưa.',
    tien:`${sang} cột có bằng chứng thật tiến lên${bac?`, ${bac} cột lộ ra là chưa được`:''}.`,
    'hieu-ra':`Chưa cột nào sáng thêm, nhưng ${bac} điều tưởng là được đã lộ ra. Biết sớm là một bước tiến.`}[ket]};
}
