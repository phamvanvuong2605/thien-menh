// Đọc trạng thái từng điều kiện từ bằng chứng. Mỗi điều kiện trả lời ba câu:
//   cần không?  ·  có chưa?  ·  xây được không?
// Không có phần trăm: dữ liệu của một đời người quá mỏng để nói 73%.
import {cachNgay} from './ban.js';

export const NGUONG=3;           // điều kiện chỉ sáng hẳn khi thực tại đã đáp lại
export const TT={
  vung:{ten:'Đã vững',y:'Theo điều bạn ghi, thực tại đã đáp lại.'},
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
  // Một lời "không cần" chưa đủ để bỏ một cột: phải hai lời liền nhau, và thực tại chưa bác lại sau đó.
  const noKhong=can.slice(can.map(c=>c.huong).lastIndexOf(1)+1).filter(c=>c.huong===-1&&c.muc>=2);
  const bacLai=noKhong.length>0&&ds.lastIndexOf(noKhong.at(-1))<ds.findLastIndex(c=>c.loai!=='hoi'&&c.huong===-1&&c.muc>=NGUONG);
  // "Thử cách" thành công nói rằng cách này XÂY ĐƯỢC, chưa nói rằng đã CÓ, trừ khi thực tại đã đáp lại.
  const laCo=c=>c.huong===1&&(c.loai!=='thu'||c.muc>=NGUONG);
  // Phán từng CÁCH theo lần thử gần nhất của chính nó. Cách B qua được không minh oan cho cách A;
  // cách từng qua thử nhỏ mà hỏng khi dồn sức thì cũng là hỏng. Chỉ khi thực tại đáp lại mới xóa hết án cũ.
  // Đo mốc hay đem ra thực tại mà chưa đạt thì cho biết còn thiếu, không kết tội cách xây nào.
  const xoa=co.map(c=>c.huong===1&&c.muc>=NGUONG).lastIndexOf(true);
  const hong=co.slice(xoa+1).filter(c=>c.huong===-1);
  const cachTt=new Map();
  for(const c of co.slice(xoa+1))if(['thu','luyen','muon'].includes(c.loai)&&c.cach&&c.huong)cachTt.set(c.cach.toLowerCase(),{h:c.huong,muon:c.loai==='muon'});
  const cachHong=[...cachTt].filter(([,x])=>x.h===-1).map(([c])=>c);
  const cachDuoc=[...cachTt].filter(([,x])=>x.h===1).map(([c])=>c).at(-1)??null;
  // Bỏ một con đường đắt hơn thử thêm một cách: phải đi vòng không được VÀ ba nguyên lý đều hỏng.
  const muonHong=[...cachTt.values()].some(x=>x.muon&&x.h===-1),tuHong=[...cachTt.values()].filter(x=>!x.muon&&x.h===-1).length;
  const duoc=co.filter(c=>c.huong===1),tot=co.filter(laCo);
  const caoTot=tot.length?Math.max(...tot.map(c=>c.muc)):0;
  const cuoi=co.at(-1);
  // Bằng chứng ngược chỉ gỡ được bằng chứng thuận khi nó đến sau và không yếu hơn.
  const nguoc=Math.max(0,...co.slice(co.map(laCo).lastIndexOf(true)+1).filter(c=>c.huong===-1).map(c=>c.muc));
  // Ý muốn và nhịp là chuyện của thời gian: một lần tốt chỉ là dấu, phải còn đúng ở một ngày khác.
  const ngayTot=tot.map(c=>c.ngay).sort(),ben=!['muon','nhip'].includes(d.the)||(ngayTot.length>1&&cachNgay(ngayTot[0],ngayTot.at(-1))>=14);
  // Điều chỉ tìm ra chứ không xây được (có người thật sự cần): đếm số lần đi tìm thật mà không thấy.
  const timHong=d.tim?new Set(hong.filter(c=>c.muc>=2).map(c=>c.thu??c.ngay)).size:0;
  let tt;
  if(noKhong.length>=2&&!bacLai)tt='thua';
  else if(caoTot>=NGUONG&&nguoc<caoTot&&ben)tt='vung';
  else if(timHong>=2||(cachHong.length>=2&&!cachDuoc&&!d.tim))tt='chan';
  else if(caoTot>=1&&nguoc<caoTot)tt='dau';
  else if(hong.length||duoc.length||co.some(c=>c.huong===-1)||d.tuKhai==='thieu')tt='thieu';
  else if(d.tuKhai==='co')tt='dau';
  else tt='mo';
  const xay=cachDuoc?'duoc':cachHong.length>=2?'kho':cachHong.length?'nghi':'chua-biet';
  return {id:d.id,tt,muc:caoTot,cachHong,cachDuoc,muonHong,tuHong,timHong,het:muonHong&&tuHong>=3||timHong>=2,xay,nghiThua:noKhong.length===1&&!bacLai,canBiet:canCuoi?.huong===1&&canCuoi.muc>=2||bacLai||d.nguon==='nguoi',cuoi,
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
  // Khóa `gio` của docDk là giờ ĐÃ đổ; giờ ước lấy từ s.dk.
  const uoc=lo.dks.map(d=>({d,g:s.dk.get(d.id).gio})).filter(x=>x.g&&!['vung','thua'].includes(x.d.tt));
  if(!uoc.length)return null;
  const a=uoc.reduce((n,x)=>n+Math.max(0,x.g[0]-x.d.gio),0),c=uoc.reduce((n,x)=>n+Math.max(0,x.g[1]-x.d.gio),0);
  return {gio:[a,c],tuan:[Math.ceil(a/s.chi.gio),Math.ceil(c/s.chi.gio)],thieuSo:lo.dks.filter(d=>!['vung','thua'].includes(d.tt)).length-uoc.length};
}

// Tiến hay chỉ bận? Đối chiếu công đã đổ với số điều kiện thật sự đổi trạng thái.
export function thuoc(s,ngay,ngayQua=28){
  const trong=x=>cachNgay(x.ngay,ngay)<=ngayQua&&cachNgay(x.ngay,ngay)>=0;
  const gio=s.cong.filter(trong).reduce((n,c)=>n+c.gio,0);
  const ch=s.chung.filter(c=>trong(c)&&c.muc>=2&&c.huong!==0&&c.loai!=='hoi');
  const camGiac=s.chung.filter(c=>trong(c)&&c.muc===0).length;
  const sang=new Set(ch.filter(c=>c.huong===1).map(c=>c.dk)).size,bac=new Set(ch.filter(c=>c.huong===-1).map(c=>c.dk)).size;
  const lam=[...s.thu.values()].filter(t=>t.dong&&trong(t.dong)).length;
  const ket=gio===0&&!ch.length&&!lam?'yen':!ch.length&&gio>=6?'ban-khong-tien':!ch.length?'chua-ro':sang?'tien':'hieu-ra';
  return {gio,sang,bac,camGiac,ket,loi:{
    yen:'Chưa có gì được ghi trong quãng này. Điều đó không nói gì về bạn.',
    'ban-khong-tien':`Đã đổ ${gio} giờ mà chưa có lần nào so được với trước. Có thể vẫn đang tiến, nhưng chưa có gì cho thấy.`,
    'chua-ro':`${lam?`Đã ghi ${lam} lần, kể cả lần chưa thành. `:''}Chưa đủ để nói tiến hay chưa.`,
    tien:`${sang} ngọn đèn có bằng chứng thật tiến lên${bac?`, ${bac} ngọn đèn lộ ra là chưa được`:''}.`,
    'hieu-ra':`Chưa ngọn đèn nào sáng thêm, nhưng ${bac} điều tưởng là được đã lộ ra. Biết sớm là một bước tiến.`}[ket]};
}
