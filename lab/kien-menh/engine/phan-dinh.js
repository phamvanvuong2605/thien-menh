// Phân định: khi chưa qua, tầng nào đang bị nghi?
//   thực hành → phương pháp → điều kiện → con đường → khát vọng
// Luật gốc: không kết tội tầng trên khi tầng dưới chưa được minh oan. Người ta hay
// bỏ khát vọng vì một phương pháp dở, và hay đổi phương pháp khi thật ra chưa làm.
export const TANG={
  'thuc-hanh':{ten:'Thực hành',hanh:'Sửa cách làm cho làm được, chưa vội đổi phương pháp.'},
  'phuong-phap':{ten:'Phương pháp',hanh:'Giữ nguyên điều đang nhắm tới, đổi cách khác hẳn về bản chất.'},
  'dieu-kien':{ten:'Điều kiện',hanh:'Thôi húc thẳng vào nó. Mượn, thay, hoặc đi vòng.'},
  'con-duong':{ten:'Con đường',hanh:'Gác đường này, giữ khát vọng, chọn đường không cần điều kiện ấy.'},
  'khat-vong':{ten:'Khát vọng',hanh:'Dừng dồn sức. Hỏi lại điều mình thật sự tìm.'},
  'tiep-tuc':{ten:'Cứ đi tiếp',hanh:'Đang tiến, hoặc còn sớm. Đừng đổi gì, chỉ giữ thước đo.'},
  'chua-do':{ten:'Thiếu thước đo',hanh:'Đo một mốc trước đã. Chưa có mốc thì mọi kết luận đều là cảm giác.'}
};

// Sáu câu, hỏi theo thứ tự, dừng ngay khi đủ. Dùng được cả khi chưa có bản đồ nào,
// ví dụ người đã nỗ lực nhiều năm rồi mới tới.
export const SOI=[
  {id:'gia',hoi:'Khi đã chạm vào thành tựu này, hoặc thấy rõ cái giá của nó, điều gì đúng với bạn?',
    chon:[['muon','Vẫn muốn, kể cả phần nhọc nhằn'],['mien','Vẫn muốn, nhưng đang kiệt sức hoặc vừa vấp đau'],['chua','Chưa chạm đủ gần để biết'],['het','Đã nếm thật rồi, nghỉ ngơi rồi, và không còn muốn'],['pham','Nó đang lấy đi điều tôi từng nói là không đánh đổi']]},
  // Hỏi "nếu hôm nay mới bắt đầu" để công đã đổ không lên tiếng thay.
  {id:'khoa',hoi:'Nếu hôm nay mới bắt đầu, biết hết những gì bạn đang biết, bạn có chọn đúng con đường này không?',
    chon:[['khong','Có, vẫn chọn đường này'],['vong','Có, nhưng sẽ không tự gánh phần mình không có mà người khác, nơi khác, thứ khác đã có'],['chet','Không, vì có một cửa đã đóng với tôi mà đường này buộc phải qua'],['thua','Không, vì nó không đưa tới điều tôi thật sự tìm, hoặc tôi đã thấy đường hợp hơn']]},
  {id:'lam',hoi:'Tính riêng công đã bỏ ra, chưa nói kết quả: bạn đã làm đúng và đủ như mình định chưa?',
    chon:[['du','Đủ, đúng cách đã định'],['thieu','Được một phần, hay bị đứt'],['chua','Phần lớn là chưa làm']]},
  {id:'thuoc',hoi:'Lấy dấu hiệu quan trọng nhất ở đúng chỗ đang kẹt, so với lúc bắt đầu cách này thì sao?',
    chon:[['hon','Khá hơn, có số hoặc sự việc để chỉ ra'],['chung','Vẫn vậy, nhích không đáng kể, hoặc kém đi'],['khong','Chưa từng đo, chỉ cảm thấy']]},
  {id:'han',hoi:'Đếm theo số lần làm thật, không theo số tháng: đã đủ để cách này phải cho thấy điều gì chưa?',
    chon:[['roi','Đủ rồi'],['chua','Còn sớm, hoặc biết trước là quãng đầu sẽ tụt']]},
  {id:'cach',hoi:'Ở đúng chỗ kẹt này, đã làm đủ mấy cách khác nhau về nguyên lý?',ghi:'Đổi thầy, đổi sách, đổi máy mà vẫn một nguyên lý thì tính là một.',
    chon:[['1','Một'],['2','Hai trở lên']]}
];

// Trả {tang,vi,lam} hoặc {hoi:id} khi còn thiếu dữ kiện. tra: {gia,khoa,lam,thuoc,han,cach}
export function soi(tra){
  const kq=(tang,vi,them={})=>({tang,vi,...TANG[tang],...them});
  const g=tra.gia;if(!g)return {hoi:'gia'};
  if(g==='het')return kq('khat-vong','Bạn đã nếm điều thật, không phải tưởng tượng, và lòng đã trả lời. Thôi một điều đã hiểu rõ không phải là thua.');
  if(g==='pham')return kq('khat-vong','Con đường đang lấy đi thứ bạn đã nói là không đổi. Giữ lại giới hạn ấy trước, rồi hỏi điều cốt lõi có hình nào khác không.');
  if(!tra.khoa)return {hoi:'khoa'};
  if(tra.khoa==='chet')return kq('con-duong','Đường này bắt buộc phải qua một cửa không mở với bạn. Cố thêm không làm cửa mở. Khát vọng vẫn còn những lối khác.',{mien:g==='mien'});
  if(tra.khoa==='thua')return kq('con-duong','Điều vừa biết về con đường này nặng hơn công đã đổ vào nó. Công cũ không lấy lại được bằng cách đi tiếp.',{mien:g==='mien'});
  if(tra.khoa==='vong')return kq('dieu-kien','Điều này cần có mặt, nhưng không cần ở trong bạn.');
  if(!tra.lam)return {hoi:'lam'};
  if(tra.lam!=='du')return kq('thuc-hanh',tra.lam==='chua'?'Cách này chưa được làm nên chưa có tội. Điều cần xem là vì sao nó không chen được vào đời thật của bạn.':'Cách này mới chạy đứt quãng. Kết luận bây giờ là kết luận về lịch sinh hoạt, không phải về cách làm.',{mien:g==='mien'});
  if(!tra.thuoc)return {hoi:'thuoc'};
  if(tra.thuoc==='hon')return kq('tiep-tuc','Thước đo nói là đang khá lên, dù cảm giác có thể nói khác.');
  if(tra.thuoc==='khong')return kq('chua-do','Đã làm đủ nhưng chưa có mốc để so. Đo hôm nay, để lần sau có cái đối chiếu.');
  if(!tra.han)return {hoi:'han'};
  if(tra.han==='chua')return kq('tiep-tuc','Mới đổi cách thì tụt một quãng là chuyện hay gặp, nhưng không phải cứ tụt là sắp lên. Đi tới ngày đã hẹn rồi hãy xét.');
  if(!tra.cach)return {hoi:'cach'};
  if(tra.cach==='2')return kq('dieu-kien','Hai cách khác hẳn nhau, đều làm đủ, đều không qua. Nhiều khả năng vấn đề nằm ở chính điều kiện này, không ở cách làm.');
  return kq('phuong-phap','Bạn đã làm đủ, đủ lâu, có đo, mà không tiến. Người không có lỗi. Cách làm có lỗi.');
}

// Phân định từ sổ, không cần hỏi lại điều sổ đã biết.
export function phanDinh(s,b,dkId){
  const d=b.dk.get(dkId);if(!d)return null;
  const xet=s.xet.at(-1);
  const thu=[...s.thu.values()].filter(t=>t.dk===dkId&&t.dong);
  if(!thu.length)return null;
  const cuoi=thu.at(-1),kd=cuoi.dong;
  const kq=(tang,vi,them={})=>({tang,vi,...TANG[tang],dk:dkId,thu:cuoi.id,...them});
  if(xet?.kq==='het'&&xet.ngay>=cuoi.mo)return kq('khat-vong','Bạn đã ghi rằng không còn muốn điều này sau khi chạm vào nó.');
  if(d.the==='muon'&&kd.kq==='khong'&&kd.lam==='du')return kq('khat-vong','Bạn đã nếm phần nhọc nhằn của nó và không muốn thêm. Có khi thứ bạn tìm là điều cốt lõi phía sau, trong một hình khác.');
  if(d.tt==='thua')return kq('tiep-tuc','Điều kiện này hóa ra không cần. Bỏ nó khỏi đường đi, sức dồn cho điều kiện khác.');
  if(d.nghiThua&&cuoi.loai==='hoi')return kq('chua-do','Có người nói bỏ được điều kiện này. Một lời chưa đủ để bỏ, nhưng đủ để hỏi thêm một người trước khi đổ sức vào nó.');
  if(kd.lam!=='du'&&kd.kq!=='dat'){
    // Đếm các lần CHƯA LÀM ĐỦ liên tiếp gần nhất: đó là tín hiệu về chỗ đứng, không về phương pháp.
    let lien=0;for(const t of [...thu].reverse()){if(t.dong.lam==='du'||t.dong.kq==='dat')break;lien++;}
    const cat={'khong-co-cho':'Đời thật chưa có chỗ cho nó. Thu nhỏ còn một phần ba, hoặc gắn vào việc đang làm sẵn mỗi ngày.',
      'qua-lon':'Bước đang quá lớn. Cắt tới mức làm xong được trong một lần ngồi.','chua-biet-bat-dau':'Thiếu động tác đầu tiên. Viết đúng một động tác làm trong mười phút.',
      'khong-muon':'Có thể bước này không hợp, hoặc điều này không còn là của bạn. Thử một buổi chạm thật rồi hãy quyết.','bien-co':'Có chuyện chen ngang. Không tính lần này, hẹn lại nguyên như cũ.'}[kd.canTro];
    if(kd.canTro==='bien-co')return kq('thuc-hanh',cat,{lien:0});
    if(lien>=3||(lien>=2&&kd.canTro==='khong-muon'))return kq('khat-vong',`Đã ${lien} lần hẹn mà không làm đủ. Điều đó chưa nói gì về năng lực. Nó hỏi rằng: việc này còn là của bạn không, hay chỉ còn là điều nên muốn?`,{lien,nhe:true});
    return kq('thuc-hanh',cat??'Bước này chưa được làm đủ, nên phương pháp chưa bị kết tội.',{lien});
  }
  if(kd.kq==='dat')return kq('tiep-tuc',kd.muc>=3?'Thực tại đã đáp lại. Ngọn đèn này sáng.':kd.muc===0?'Bạn thấy ổn, và điều đó đáng quý, nhưng cảm giác chưa thắp được đèn. Lần tới tìm một thước ngoài mình.':'Đúng hướng. Bước sau đưa nó ra trước người khác hoặc tình huống thật.');
  if(kd.kq==='lung-chung')return kq('chua-do','Kết quả lưng chừng không được tính là được, cũng không tính là hỏng. Cần một phép thử khác rõ hơn.');
  if(cuoi.loai==='do')return kq('phuong-phap',['con-nguoi','moi-truong','nguon-luc','tin-nhiem'].includes(d.loai)
    ?'Ở nơi bạn vừa tìm, điều này chưa có. Biết sớm là tin tốt. Giờ chọn một cách để có nó: tìm chỗ khác, người khác, hoặc gây dựng dần.'
    :'Mốc cho thấy điều này còn thiếu. Đây là tin tốt: từ nay có cái để so. Giờ chọn một cách xây và thử.',{moc:true});
  if(d.tt==='chan'){
    const khac=b.mo.filter(l=>!l.can.includes(dkId));
    const theo=b.theo;
    if(d.het)return kq('con-duong',`Đã đi thẳng và đã đi vòng, điều kiện này vẫn không qua.${khac.length?` Còn ${khac.length} đường không cần tới nó.`:' Mọi đường đang mở đều cần nó, nên cần mở một đường mới.'}`,{khac:khac.map(l=>l.id),bo:theo?.id});
    if(d.muonHong)return kq('phuong-phap','Mượn chưa được, và các cách cũ chưa qua. Chưa vội bỏ đường: thử thêm một nguyên lý khác, hỏi người đã qua chỗ này xem họ qua bằng gì.');
    return kq('dieu-kien',`${d.cachHong.length} cách khác nhau đều làm đủ mà không qua. Hãy hỏi: ai hoặc thứ gì đã có sẵn điều này?`);
  }
  return kq('phuong-phap','Đã làm đủ mà không qua, nên cách này bị nghi. Đổi một cách khác hẳn về bản chất, giữ nguyên điều kiện đang nhắm.');
}
