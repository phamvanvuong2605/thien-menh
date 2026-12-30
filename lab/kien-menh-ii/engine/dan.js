// Lời dẫn từ chính cuốn sổ, không cần AI. Mỗi lúc chỉ một lời, và lời nào cũng dựa vào một dòng có thật.
// Không có gì đáng nói thì nói là chưa cần làm gì.
import {cachNgay,dung,themNgay} from './so.js';
import {docSo,choTrong,vuaMo} from './doc.js';
const g=(t,n=90)=>{t=String(t);if(t.length<=n)return t;const c=t.slice(0,n);return c.slice(0,c.lastIndexOf(' '))+'…';};
export const ngayDoc=d=>{const [y,m,n]=d.split('-');return `${+n}/${+m}/${y}`;};
const cach=n=>n===0?'hôm nay':n===1?'hôm qua':n<14?`${n} ngày trước`:n<60?`${Math.round(n/7)} tuần trước`:`${Math.round(n/30)} tháng trước`;

export const DE_SAU='Để khi khác hỏi.';
export function dan(so,ngay){
  const s=dung(so),b=docSo(s,ngay),tr=choTrong(s,ngay),D=(ma,cau,y,lam=[],them={})=>({ma,cau,y,lam,...them});
  if(!so.su.length)return D('moi','','',[]);
  const nghi=s.nghi.at(-1);
  if(nghi&&nghi.den>ngay)return D('nghi','Đang nghỉ.',`Hẹn gặp lại ngày ${ngayDoc(nghi.den)}. Trước ngày ấy không có việc gì phải nhớ.`,[]);
  const vang=tr.find(x=>x.loai==='vang'),cho=tr.find(x=>x.loai==='cho-ket'),ketXong=[...s.buoc.values()].filter(x=>x.ket&&!x.bo).sort((a,z)=>a.ket.ngay.localeCompare(z.ket.ngay)),cuoi=ketXong.at(-1);
  if(vang)return D('vang',`Dòng cuối trong sổ là ${cach(vang.ngay)}.`,`${cho?`Lúc ấy bạn đang hẹn một việc: “${g(cho.text)}”. `:''}Không cần chép bù. Giờ chuyện ra sao rồi, có gì đã khác?`,['ke',...(cho?['ket:'+cho.id]:[])]);
  const den=b.dang.filter(x=>x.han&&x.han<=ngay).sort((x,y)=>x.han.localeCompare(y.han))[0];
  if(den)return D('cho-ket',`“${g(den.viec)}”`,den.han===ngay?'Hôm nay là ngày bạn hẹn xem lại. Chuyện ấy ra sao?':`Bạn hẹn xem lại ngày ${ngayDoc(den.han)}. Chuyện ấy ra sao? Chưa làm cũng ghi được.`,['ket:'+den.id]);
  // Hai lần gần nhất đều nói bớt muốn: hỏi về điều muốn trước khi bàn cách làm.
  const mu=ketXong.filter(x=>x.ket.muon).slice(-2);
  if(b.chi&&mu.length===2&&mu.every(x=>x.ket.muon==='bot'))return D('bot-muon','Hai lần gần đây bạn đều ghi là bớt muốn rồi.',`Nếu biết chắc sẽ làm được, bạn có còn muốn “${g(b.chi.text,70)}” không? Còn thì mình tìm cách khác đỡ mệt hơn. Không còn thì dừng cũng được.`,['xet-chi']);
  const qua=b.cua.filter(c=>c.quaHan&&c.con>=-21&&['mo','theo'].includes(c.tt)).sort((x,y)=>y.con-x.con)[0];
  if(qua)return D('qua-han',`“${g(qua.text,70)}” đã khép ngày ${ngayDoc(qua.han)}.`,'Bạn có kịp không? Lỡ cũng không sao, ghi lại để khỏi còn vướng trong đầu.',['qua:'+qua.id,'khep:'+qua.id]);
  const co=b.ngo.filter(c=>c.con!==null&&c.con<=14&&c.con>=0).sort((x,y)=>x.con-y.con)[0];
  // Đã hẹn việc cho chính cơ hội ấy thì không hỏi nên hay không nữa.
  const dangCo=co&&b.dang.find(x=>x.nham===co.id||co.can.includes(x.nham));
  if(dangCo)return D('dang-lam',`“${g(dangCo.viec,120)}”`,`${co.con===0?'Hạn là hôm nay':`Còn ${co.con} ngày là tới hạn`} của “${g(co.text,60)}”.`,['ket:'+dangCo.id]);
  if(co)return D('co',co.con===0?`“${g(co.text,70)}” khép hôm nay.`:`“${g(co.text,70)}” còn ${co.con} ngày.`,co.thieu.length?`Lối này còn thiếu: ${co.thieu.map(d=>d.text.toLowerCase()).join(', ')}. Bỏ qua thì bạn mất gì?`:'Những thứ cần có thì bạn đã có. Nhận thì bạn phải bớt việc gì? Không nhận thì có tiếc không?',['xem:'+co.id]);
  const mo=vuaMo(so).filter(x=>x.con).at(-1);
  if(mo&&cachNgay(mo.ngay,ngay)<=10)return D('vua-mo',`Giờ bạn thử được một việc trước đây chưa thử được: ${g(mo.text,70)}.`,`Trước đây còn vướng một chỗ: ${g(mo.nho.join(', ').toLowerCase(),80)}. Từ ngày ${ngayDoc(mo.ngay)} thì hết vướng.`,['xem:'+mo.cua]);
  const nhieu=[...b.dieu.values()].find(d=>d.hong.filter(h=>h.du).length>=2&&!['lap','that','dau'].includes(d.tt));
  if(nhieu&&!b.dang.length){const h=nhieu.hong.filter(x=>x.du);return D('doi-cach',`${h.length===2?'Hai':h.length} cách khác nhau, “${g(nhieu.text,60)}” vẫn chưa được.`,`Bạn đã thử: ${h.map(x=>g(x.cach,50).toLowerCase()).join('; ')}. Bạn có quen ai làm được chuyện này để nhờ hay làm chung không?`,['ke','moi-ai']);}
  if(b.dang.length){const x=b.dang[0];return D('dang-lam',`“${g(x.viec,120)}”`,x.han?`Xem lại ngày ${ngayDoc(x.han)}. Tới lúc ấy không cần tính thêm gì.`:'Làm xong lúc nào thì ghi lúc ấy.',['ket:'+x.id]);}
  if(cuoi&&['bien-co'].includes(cuoi.ket.can))return D('bien-co','Lần trước có chuyện chen ngang.','Lần ấy không tính. Chuyện kia đã yên chưa? Chưa thì việc này cứ để đó.',['ke','nghi']);
  if(cuoi?.kieu==='do'&&cuoi.ket.so&&cachNgay(cuoi.ket.ngay,ngay)<=14)return D('sau-do',`Bạn đã có con số: ${g(cuoi.ket.so,60)}.`,'Trong những ngày ấy, có ngày nào nhiều hơn hay ít hơn hẳn không? Hôm đó có chuyện gì? Kể ra, rồi hãy chọn nên đổi điều gì.',['ke']);
  if(!b.chi&&b.toi)return D('da-toi',`Bạn đã làm được: ${g(b.toi.text,90)}.`,'Có điều gì trước kia bạn không dám nghĩ tới mà nay thấy muốn không? Chưa có thì thôi, không phải vội.',['ke','nghi']);
  if(!b.chi)return D('chua-chi','Chưa cần biết mình muốn gì.','Có việc nào bạn từng làm lâu mà không ai bảo? Hay có việc gì người ta cứ tìm tới bạn để nhờ? Kể một lần gần nhất.',['ke']);
  // Sổ mang từ bản trước sang thì chưa hỏi vội: phải có chuyện mới rồi mới có hôm nay để so. Vừa hỏng một việc thì cũng chưa hỏi.
  const gocCuoi=so.goc?.su?.at(-1)?.ngay??'',c=b.chi,t=cachNgay(c.ngay>gocCuoi?c.ngay:gocCuoi,ngay),lan=c.nhac.length,
    hoan=s.nhan.some(x=>x.ve===c.id&&x.text===DE_SAU&&cachNgay(x.ngay,ngay)<30)||cuoi&&cachNgay(cuoi.ket.ngay,ngay)<=7||so.goc&&s.ngay<=gocCuoi;
  if(!hoan&&((lan===0&&t>=14)||(lan===1&&t>=42&&cachNgay(c.nhac[0].ngay,ngay)>=21)))return D('nhac','Hôm nay, bạn nói điều mình muốn thế nào?','Viết bằng lời của hôm nay. Câu cũ sẽ được đặt bên cạnh để bạn tự xem mình có đổi ý không.',['nhac','de-sau']);
  const theo=b.theo,di=b.ngo.filter(x=>x.di==='duoc'&&(!x.chi||x.chi===c.id));
  if(theo?.di==='duoc'||di.length){const x=theo?.di==='duoc'?theo:di[0];return D('go',`“${g(x.text,70)}” không còn thiếu gì, theo những gì bạn ghi.`,`${x.ai?`Người mở lối này: ${x.ai}. `:''}Có thể nhận làm thử cho một người được rồi.`,['hen:'+x.id,'xem:'+x.id]);}
  if(b.thieu.length){const d=b.thieu[0];return D('dung',d.giu.length>1?`Có “${g(d.text,70)}” thì ${d.giu.length} lối cùng dễ đi hơn.`:`Lối gần nhất còn thiếu một điều: ${g(d.text,70)}.`,d.nguon==='ai'?'Đây là điều AI đoán. Hỏi một người trong nghề xem có đúng là cần tới nó không, trước khi bỏ công.':'Điều này bạn đã có được chút nào chưa? Có ai có sẵn để bạn hỏi hay mượn không?',['hen:'+d.id,'xem:'+d.id]);}
  if(!b.ngo.length)return D('chua-loi','Chưa thấy lối nào.','Bạn có biết ai đang làm được điều bạn muốn không? Kể ra đây, dù mới chỉ là một cái tên.',['ke','moi-ai']);
  return D('yen','Lúc này chưa cần làm gì thêm.','Có chuyện mới thì kể. Không có thì sổ cứ đóng.',['ke']);
}

// Đáp lại ngay sau khi ghi kết quả. Nhắc đúng điều vừa ghi, không khen, không chấm.
export function dapKet(so,id){
  const s=dung(so),x=s.buoc.get(id),k=x.ket,d=docSo(s).dieu.get(x.nham),r=[];
  if(k.lam==='chua'){
    return [{'khong-co-cho':'Chưa có lúc nào để làm, nên chưa nói được cách này tốt hay dở. Tuần này không có thì để tuần khác.','qua-lon':'Việc ấy lớn quá, một lần không làm hết. Lần tới chỉ hẹn phần đầu thôi.','chua-biet-bat-dau':'Việc ấy còn thiếu một câu: làm gì trong mười phút đầu tiên.','khong-muon':'Ghi lại điều ấy là đã biết thêm một điều thật. Chưa cần giải thích.','bien-co':'Lần này không tính. Lo xong chuyện kia đã.','doi-nguoi':'Đợi người khác thì việc của bạn là hẹn một ngày sẽ hỏi lại.'}[k.can]??'Đã ghi. Còn muốn làm thì hẹn lại một ngày khác.'];
  }
  if(k.so)r.push(`Con số bạn ghi được: ${k.so}. `.concat([...s.buoc.values()].some(y=>y.id!==id&&y.nham===x.nham&&y.ket?.so)?'Lần ghi trước vẫn nằm trong sổ, đặt cạnh nhau mà xem.':'Sau này muốn biết nhiều lên hay ít đi thì so với mấy số này.'));
  if(k.lam==='mot-phan'&&k.dat==='chua')r.push('Mới làm một phần, nên chưa biết cách này có được hay không.');
  else if(k.dat==='chua'){const h=d?.hong.filter(y=>y.du).length??0;r.push(h>=2?`Đã ${h} cách đều chưa được. Lần tới nên thử một cách khác hẳn. Điều bạn muốn thì vẫn giữ.`:'Lần này chưa được. Trong cách vừa rồi có chỗ nào chạy tốt để giữ lại không?');}
  else if(k.dat==='duoc')r.push(k.dap?(d?.tt==='lap'?'Đã làm lại được, và người khác cũng thấy. Sau này có chuyển sang việc khác, bạn vẫn biết làm việc này.':'Lần này người khác cũng thấy là được. Làm lại lần nữa vẫn được thì chắc hơn.'):'Bạn làm được rồi. Khi nào tiện thì làm cho một người khác xem hay dùng thử.');
  else if(k.dat==='lung')r.push('Lần này chưa rõ là được hay chưa, cũng không sao. Lần tới, trước khi làm, ghi sẵn: thấy điều gì thì bạn coi là được.');
  if(x.doan&&k.thay)r.push(`Trước đó bạn đoán: “${x.doan}”. Chỗ nào khác với điều bạn thấy?`);
  if(k.muon==='bot')r.push('Bạn cũng ghi là bớt muốn rồi. Mai xem có còn vậy không.');
  if(!r.length)r.push(k.thay?'Đã ghi. Điều bạn vừa thấy đổi được gì ở việc sắp tới không?':'Đã ghi.');
  return r;
}
