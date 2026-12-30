// Đọc cuốn sổ thành cái đang đứng dưới chân, những lối đi, và điều vừa đổi. Không con số tổng, không thang điểm.
import {cachNgay,dung,KIEU} from './so.js';

// Từ trên xuống, càng gần đời thật càng chắc. Lời kể và lời AI không bao giờ tự lên tới "đã dùng được".
export const MUC={
  lap:{ten:'Đã làm lại được',y:'Ít nhất hai lần có người khác thấy được, cách nhau hơn hai tuần.'},
  that:{ten:'Đã làm được với người khác',y:'Ít nhất một lần có người khác thấy là được.'},
  dau:{ten:'Đã tự làm được',y:'Chưa thử với người khác.'},
  tung:{ten:'Từng được, lần gần nhất chưa',y:'Lần trước vẫn là thật. Lần này có gì khác?'},
  ke:{ten:'Theo lời bạn kể',y:'Có lần nào bạn đã dùng tới nó thì kể thêm.'},
  thieu:{ten:'Còn thiếu',y:'Biết là chưa có.'},
  'chua-ro':{ten:'Chưa rõ',y:'Chưa biết là có hay thiếu.'}
};
// "Đã tự làm được" hợp với tay nghề, không hợp với tiền, đồ dùng hay người quen.
const DUNG={lap:'Đã nhờ được nhiều lần',that:'Đã nhờ được',dau:'Đã dùng tới',tung:'Lần gần nhất chưa nhờ được',ke:'Đang có, theo lời bạn'};
export const tenMuc=(d,tt=d.tt)=>['nang-luc','hieu-biet'].includes(d.loai)?MUC[tt].ten:DUNG[tt]??MUC[tt].ten;
const CO=new Set(['lap','that','dau','ke']);

export function docDieu(s,d,ngay=s.ngay){
  const lan=[];
  for(const b of s.buoc.values())if(b.nham===d.id&&b.ket&&!b.bo&&b.ket.dat&&b.ket.dat!=='lung'&&!b.ket.nhe)
    lan.push({ngay:b.ket.ngay,luc:b.ket.luc,huong:b.ket.dat==='duoc'?1:-1,dap:b.ket.lam==='du'?b.ket.dap:'',du:b.ket.lam==='du',cach:b.cach||b.viec,muon:b.muon,id:b.id,kieu:b.kieu,loi:b.ket.thay||b.ket.dap});
  for(const t of s.thay)if(t.ve===d.id&&t.huong&&!t.bo)lan.push({ngay:t.ngay,luc:t.luc,huong:t.huong,dap:t.dap,du:true,cach:'',id:t.id,kieu:'thay',loi:t.text});
  lan.sort((a,b)=>a.luc-b.luc);
  // Chưa làm đủ mà chưa được thì chưa nói lên điều gì về cách làm.
  const tinh=lan.filter(x=>x.huong===1||x.du),duoc=tinh.filter(x=>x.huong===1),that=duoc.filter(x=>x.dap),cuoi=tinh.at(-1);
  let tt;
  // Người trong cuộc nói sau cùng thì lời ấy được tin: "nay không còn", hay "nay có rồi" sau một lần chưa được.
  const noiSau=d.coLuc&&(!cuoi||d.coLuc>cuoi.luc);
  if(noiSau&&d.co!=='co')tt=d.co==='thieu'?'thieu':'chua-ro';
  else if(noiSau&&(!cuoi||cuoi.huong===-1))tt='ke';
  else if(duoc.length&&cuoi.huong===-1)tt='tung';
  else if(that.length>1&&cachNgay(that[0].ngay,that.at(-1).ngay)>=14)tt='lap';
  else if(that.length)tt='that';
  else if(duoc.length)tt='dau';
  // Một lần hỏng nói về cách làm lần ấy. Nó không lấy đi thứ người ta nói là đang có.
  else if(tinh.length)tt=d.co==='co'?'ke':'thieu';
  else tt=d.co==='co'?'ke':d.co==='thieu'?'thieu':'chua-ro';
  // Lời kể có thể cũ đi: hỏi lại, không tự xóa.
  const cu=tt==='ke'&&cachNgay(d.coNgay??d.ngay,ngay)>180;
  const hong=[...new Map(tinh.slice(tinh.map(x=>x.huong).lastIndexOf(1)+1).filter(x=>x.huong===-1&&x.cach).map(x=>[x.cach.toLowerCase(),x])).values()];
  return {...d,tt,lan,hong,co:CO.has(tt),cu};
}

export function docSo(s,ngay=s.ngay){
  const dieu=new Map([...s.dieu.values()].filter(d=>!d.bo).map(d=>[d.id,docDieu(s,d,ngay)]));
  const cua=[...s.cua.values()].filter(c=>!c.bo).map(c=>{
    const can=c.can.map(id=>dieu.get(id)).filter(Boolean),con=c.han?cachNgay(ngay,c.han):null;
    const thieu=can.filter(d=>!d.co),gach=c.chuaRo||c.can.some(id=>s.dieu.get(id)?.bo?.gach); // điều lối này cần đã bị gạch: chưa biết, chưa phải là đủ
    return {...c,dks:can,thieu,con,quaHan:con!==null&&con<0,di:!can.length||gach&&!thieu.length?'chua-ro':!thieu.length?'duoc':thieu.length===1?'gan':'xa'};
  });
  const ngo=cua.filter(c=>['mo','theo'].includes(c.tt)&&!c.quaHan);
  // Mỗi điều giữ mấy lối: phần lõi của Kiến Thế. Điều giữ nhiều lối thì đổi đường cũng không phí.
  for(const d of dieu.values()){d.giu=ngo.filter(c=>c.can.includes(d.id));d.cuoi=d.giu.filter(c=>c.thieu.length===1&&c.thieu[0].id===d.id);}
  const chi=s.theo&&!s.chi.get(s.theo)?.bo?s.chi.get(s.theo):null;
  const nen=[...dieu.values()].filter(d=>['lap','that','dau','ke','tung'].includes(d.tt)).sort((a,b)=>BAC.indexOf(a.tt)-BAC.indexOf(b.tt)||b.giu.length-a.giu.length);
  const thieu=[...dieu.values()].filter(d=>!d.co&&d.tt!=='tung'&&d.giu.length).sort((a,b)=>b.giu.length-a.giu.length||b.cuoi.length-a.cuoi.length);
  // Đã tới nơi mà chưa theo điều gì khác: đỉnh ấy ở lại đó.
  const toi=chi?null:[...s.chi.values()].filter(c=>!c.bo&&c.tt==='toi').sort((a,z)=>a.ls.at(-1).ngay.localeCompare(z.ls.at(-1).ngay)).at(-1)??null;
  return {chi,toi,dieu,cua,ngo,nen,thieu,dang:[...s.buoc.values()].filter(b=>!b.ket&&!b.bo),theo:cua.find(c=>c.tt==='theo'&&(!chi||c.chi===chi.id||!c.chi))??null};
}
const BAC=['lap','that','dau','ke','tung'];

// Lối nào vừa đi được mà trước đó thì chưa, và nhờ điều gì. Đây là lúc tầm nhìn của một người thật sự rộng ra.
export function vuaMo(so,tuNgay=null){
  const r=[];let truoc=null;
  for(let i=0;i<so.su.length;i++){const e=so.su[i];
    if(!['ket','thay','dieu-tt','sua','cua','cua-can','dieu-bo','gach'].includes(e.loai))continue;
    const s=dung({v:so.v,su:so.su.slice(0,i+1)}),b=docSo(s,e.ngay),nay=new Map(b.cua.map(c=>[c.id,c]));
    if(truoc&&['ket','thay','dieu-tt'].includes(e.loai))for(const [id,c] of nay){const t=truoc.get(id);
      if(t&&t.di!=='duoc'&&c.di==='duoc'&&['mo','theo'].includes(c.tt))r.push({ngay:e.ngay,nhoDong:[e.loai,e.id],cua:id,text:c.text,nho:t.thieu.filter(d=>c.dks.some(x=>x.id===d.id&&x.co)).map(d=>d.text)});}
    truoc=nay;}
  // Dòng đã làm nên chuyện ấy mà sau này bị gạch hay sửa thì chuyện ấy cũng không còn.
  const s=dung(so),nay=new Map(docSo(s).cua.map(c=>[c.id,c]));
  const conDung=([loai,id])=>loai==='ket'?s.buoc.get(id)?.ket?.dat==='duoc':loai==='thay'?s.thay.some(t=>t.id===id&&!t.bo&&t.huong===1):!s.dieu.get(id)?.bo;
  return r.filter(x=>nay.has(x.cua)&&conDung(x.nhoDong)&&(!tuNgay||x.ngay>=tuNgay)).map(({nhoDong,...x})=>({...x,con:nay.get(x.cua).di==='duoc'&&['mo','theo'].includes(nay.get(x.cua).tt)}));
}

// Cuốn sổ đang thiếu gì. Nói ra chỗ trống để không ai, kể cả AI, kết luận quá điều đã ghi.
export function choTrong(s,ngay){
  const r=[],b=docSo(s,ngay);
  for(const x of b.dang)if(x.han&&x.han<ngay)r.push({loai:'cho-ket',id:x.id,text:x.viec,ngay:cachNgay(x.han,ngay)});
  const nghi=s.nghi.at(-1),vang=s.ngay?cachNgay(s.ngay,ngay):0;
  if(vang>=21&&!(nghi&&nghi.den>=ngay))r.push({loai:'vang',ngay:vang});
  for(const d of b.dieu.values())if(d.cu&&d.giu.length)r.push({loai:'cu',id:d.id,text:d.text});
  for(const c of b.cua)if(c.quaHan&&['mo','theo'].includes(c.tt))r.push({loai:'qua-han',id:c.id,text:c.text,ngay:-c.con});
  return r;
}

// Bận hay tiến: kể riêng việc đã làm và điều đã đổi, không gộp thành một lời khen chê.
export function nhinLai(so,ngay,ngayQua=28){
  const s=dung(so),tu=x=>{const n=cachNgay(x,ngay);return n>=0&&n<=ngayQua;};
  const xong=[...s.buoc.values()].filter(b=>b.ket&&!b.bo&&tu(b.ket.ngay)&&b.ket.lam!=='chua');
  const gio=xong.reduce((n,b)=>n+(b.ket.gio??0),0);
  const i=so.su.findIndex(e=>tu(e.ngay)),truoc=docSo(dung({v:so.v,su:so.su.slice(0,i<0?so.su.length:i)}),ngay),nay=docSo(s,ngay);
  const doi=[];
  for(const d of nay.dieu.values()){const t=truoc.dieu.get(d.id)?.tt??{co:'ke',thieu:'thieu'}[d.coDau]??'chua-ro';if(t!==d.tt)doi.push({text:d.text,loai:d.loai,tu:t,den:d.tt});}
  return {xong:xong.length,gio,doi,mo:vuaMo(so).filter(x=>tu(x.ngay))};
}
export {KIEU};
