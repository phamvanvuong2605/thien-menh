// Bước kế: mỗi lúc chỉ một việc đáng làm nhất, kèm lý do đọc được.
// Hai mục đích khác nhau, không trộn:
//   MUA HIỂU BIẾT  khi một điều kiện bắt buộc còn mờ và kết quả thử đổi được quyết định.
//                  Thứ tự theo tỷ số giá / khả năng hỏng (kiểm nối tiếp), nhỏ làm trước.
//   XÂY            khi đã biết đủ: dồn vào chỗ đang chặn; nền đủ thì dừng, còn lại cho mũi.
import {PHAN,THU} from './khung.js';

const GIA={cham:3,hoi:1,do:2,thu:6,luyen:12,muon:3,trinh:4};
// Khả năng hỏng: thô, theo loại điều biết, không hiện cho người dùng như xác suất.
const hong=d=>({mo:.5,thieu:.6,dau:.3,chan:.8}[d.tt]??.4)*(d.nguon==='nguoi'?1:1.1);

export function ungVien(s,b){
  const theo=b.theo?[b.theo]:b.mo;
  const dks=new Map();theo.forEach(l=>l.dks.forEach(d=>dks.set(d.id,d)));
  const dang=new Set(b.dang.map(t=>t.dk));
  const r=[];
  const them=(d,kieu,viec,vi,nhom,uu)=>r.push({dk:d.id,kieu,viec,vi,nhom,uu,gio:GIA[kieu],ten:THU[kieu].ten});
  const choMuon=[...s.thu.values()].some(t=>t.dk&&s.dk.get(t.dk)?.the==='muon'&&t.dong?.lam==='du'&&t.dong.kq==='dat');
  const daThu=new Set([...s.thu.values()].filter(t=>t.dong&&t.dong.lam!=='chua').map(t=>t.dk));
  // Vừa hẹn mà chưa làm, hoặc vừa ra lưng chừng: nhường lượt cho điều khác, không đưa lại y nguyên.
  const lui=new Set();for(const t of s.thu.values())if(t.dong){if(t.dong.lam!=='du'||t.dong.kq==='lung-chung')lui.add(t.dk);else lui.delete(t.dk);}
  for(const d of dks.values()){
    if(dang.has(d.id)||['vung','thua'].includes(d.tt))continue;
    const soLo=b.mo.filter(l=>l.can.includes(d.id)).length,chung=b.chung.includes(d.id)&&b.mo.length>1;
    const phu=chung?' Đi đường nào bạn cũng cần nó.':'';
    const ty=(k)=>GIA[k]/hong(d)/(1+.25*(soLo-1));
    if(d.the==='muon'){
      // Nếm thử đứng TRƯỚC lần dồn sức đầu tiên, không đứng trước mọi việc: người ta biết mình có muốn
      // hay không nhờ làm thật, và bước đầu phải có ích cho chính thành tựu.
      if(choMuon||d.tt==='dau')them(d,'cham','Nhìn lại những tuần vừa qua: phần nhọc nhằn hằng ngày ấy, bạn còn muốn sống cùng không?','Muốn một buổi khác với muốn sau nhiều tuần. Đèn này chỉ sáng khi điều ấy vẫn đúng ở một ngày khác.','hieu',40);
      else them(d,'cham',d.do,'Sắp tới lúc dồn nhiều tuần vào đây. Trước đó, hãy sống thử đúng phần nhọc nhằn nhất: rẻ nếu biết bây giờ, đắt nếu biết muộn.','hieu',GIA.luyen-1);
      continue;
    }
    if(d.nghiThua){
      them(d,'hoi',`Hỏi thêm một người không quen người trước: có ai tới nơi mà không cần "${d.text}" không?`,'Một lời "không cần" có thể bỏ được cả tháng công, mà cũng có thể sai. Hỏi thêm một người rồi hãy bỏ.','hieu',ty('hoi'));
      continue;
    }
    const chuaRoCan=!d.canBiet&&d.nguon==='ai';
    if(d.tt==='mo'){
      // Việc cụ thể gắn với hoàn cảnh người này luôn hơn câu hỏi chung của khung.
      if(d.buoc&&!daThu.has(d.id)){them(d,'do',d.buoc.viec,d.buoc.vi||'Việc này vừa có ích ngay, vừa cho biết điều đang chưa biết.','hieu',0);Object.assign(r.at(-1),{dat:d.buoc.dat,bac:d.buoc.bac,gio:d.buoc.gio??GIA.do});continue;}
      them(d,'do',d.do||`Tìm cách rẻ nhất để biết mình đang ở đâu với: ${d.text}`,'Chưa biết mình đang có tới đâu. Đo một mốc, rồi mới biết nên xây hay bỏ qua.'+phu,'hieu',ty('do'));
      if(d.dat&&d.bac)Object.assign(r.at(-1),{dat:d.dat,bac:d.bac});
    }else if(d.tim&&['thieu','chan'].includes(d.tt)){
      them(d,'do',d.tt==='chan'?`Đổi nhóm người, hoặc đổi thứ định làm, rồi đi tìm lại: ${d.text}`:`Đi tìm ở một nhóm người khác: ${d.text}`,'Điều này chỉ tìm ra chứ không xây được. Hỏi về việc họ đã làm, đừng hỏi ý kiến về ý tưởng của mình.'+phu,'hieu',ty('do'));
    }else if(d.tt==='chan'&&d.muonHong){
      them(d,'thu',`Tìm một nguyên lý chưa thử (đã thử: ${d.cachHong.join('; ')}), chạy ngắn để xây: ${d.text}`,d.het?'Đã đi thẳng và đi vòng mà không qua. Nếu có đường khác thì nên cân nhắc đổi đường trước khi thử tiếp.':'Mượn chưa được, nhưng bỏ cả con đường đắt hơn thử thêm một cách. Hỏi người đã qua chỗ này xem họ qua bằng gì.','hieu',ty('thu')+(d.het?20:0));
    }else if(d.tt==='chan'){
      them(d,'muon',`Tìm một người, một nơi hoặc một thứ đã có sẵn: ${d.text}`,'Nhiều cách làm đủ đều không qua. Tìm xem ai hay nơi nào đã có sẵn.','hieu',ty('muon')-2);
    }else if(d.tt==='thieu'){
      // Đang thiếu và sắp phải đổ công: đây mới là lúc đáng hỏi xem nó có thật là bắt buộc không.
      if(chuaRoCan)them(d,'hoi',`Trước khi đổ công vào "${d.text}", hỏi một người đã làm được điều gần giống điều bạn muốn: "Hồi đó anh chị có cần điều này không, hay đi vòng được?"`,'AI nói là cần, nhưng AI có thể sai. Một câu hỏi rẻ hơn nhiều tuần xây nhầm.','hieu',ty('hoi'));
      if(d.xay==='duoc')them(d,'luyen',`Dồn sức một quãng bằng cách "${d.cachDuoc}": ${d.text}`,'Đây là chỗ đang chặn, và đã có cách xây được nó.'+phu,'xay',ty('luyen'));
      else them(d,'thu',d.xay==='nghi'?`Thử một cách khác hẳn cách "${d.cachHong[0]}" để xây: ${d.text}`:`Chọn một cách xây, chạy ngắn, đo trước và sau: ${d.text}`,'Biết là thiếu. Trước khi đổ nhiều công, xem cách nào làm nó khá lên.'+phu,'hieu',ty('thu'));
    }else if(d.tt==='dau'){
      them(d,'trinh',s.chi?.phan?`Đem ra trước ${PHAN[s.chi.phan].ten.toLowerCase()}, ở cỡ nhỏ: ${d.text}`:`Đem ra tình huống thật: ${d.text}`,'Mới chỉ có dấu bên trong. Một lần thực tại đáp lại đáng hơn nhiều lần tự thấy ổn.','hieu',ty('trinh'));
    }
  }
  // Mọi nền đã đủ: còn mũi nhọn thì mài mũi nhọn.
  if(!r.length)for(const d of dks.values())if(d.vai==='mui'&&!dang.has(d.id))them(d,'trinh',`Đưa điều này lên một bậc khó hơn, ở hoàn cảnh khác: ${d.text}`,'Các nền đã đủ. Thêm sức vào nền không giúp gì nữa, phần còn lại quyết định bởi mũi nhọn.','xay',1);
  for(const x of r){if(lui.has(x.dk))x.uu+=20;if(s.anToan)x.anToan=s.anToan;}
  return r.sort((x,y)=>x.uu-y.uu);
}
export const buocKe=(s,b)=>ungVien(s,b)[0]??null;

// Gợi ý dấu "được/chưa được" để người dùng viết lại bằng lời mình, không điền sẵn hộ.
export const goiDau=kieu=>({
  cham:['Dù mệt hay chán, xong rồi tôi vẫn muốn có buổi sau','Tôi nhẹ người vì đã xong và không muốn quay lại'],
  hoi:['Người đã đi qua nói rõ thiếu nó là không tới được','Ít nhất một người tới nơi mà không cần nó'],
  do:['Làm được ít nhất … trên …','Dưới …'],
  thu:['Cùng đề ấy, sau thời gian thử hơn trước ít nhất …','Không hơn trước, dù đã làm đủ … buổi'],
  luyen:['Cùng đề ấy đạt …','Sau … giờ vẫn dưới …'],
  muon:['Có một người hoặc một nơi đồng ý gánh phần này','Hỏi … nơi, không nơi nào nhận'],
  trinh:['Họ làm một việc thật: dùng, trả, mời lại, chấm đạt','Họ khen nhưng không làm gì tiếp']
}[kieu]);
// Dù bước này "được", điều gì vẫn chưa biết? Nhắc để không tin quá vào một phép thử dễ.
export const conChuaBiet=kieu=>({
  cham:'Một buổi dễ chịu chưa nói được về tháng thứ sáu.',hoi:'Người tới nơi hay quên những gì đã nâng đỡ họ. Vì thế hãy hỏi cả người đã bỏ dở.',
  do:'Mốc cho biết đang ở đâu, chưa cho biết xây được hay không.',thu:'Khá lên trong thời gian ngắn, với cùng đề, chưa chắc còn khi đổi đề hoặc để lâu.',
  luyen:'Làm được khi đang luyện đều khác với làm được sau khi nghỉ một tháng.',muon:'Một lời nhận lời khác với một lần thật sự làm cùng.',trinh:'Một người gật chưa phải là số đông. Hỏi thêm người không quen bạn.'
}[kieu]);
