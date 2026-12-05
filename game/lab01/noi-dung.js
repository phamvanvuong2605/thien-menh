// Lab01 · Nội dung tĩnh: chữ mờ, lời mở đầu, lời Quy Lão, Cốt Kinh ba mặt, truyện.
// Nguồn: design/research/md3-chiem-cot/LAB01_BAO_CAO.md, COT_KINH.md, CHIEM_TU_MAU.md. Giả thuyết v3, chưa phải thiết kế chính thức.

// Chữ mờ trên xương: như ai đó khắc dở. Không đậm lên, không nhắc lại.
export const CHU_MO={
  m1:'Nếu không thành, vết nứt bắt đầu từ…',
  m2:'Nếu cứ như mọi {buoi}…',
  m3:'Khi…, ta…',
  m4:'Vết dừng ở…',
  m5:'Nếu tuần này không thành, vết nứt bắt đầu từ…',
};

// Lời mở đầu của Cốt tu (người chơi giữ, sửa hoặc tự viết). Cốt tu được nói chữ "sẽ"; Quy Lão thì không.
export const LOI_MO=[
  {id:'k1',text:'Ta khắc điều ta sẽ làm. Phần còn lại, lửa nói.',khi:'Mở mai, mặc định'},
  {id:'k4',text:'Hôm nay hốc nông. Nông cũng là hốc.',khi:'Ngày mệt, chọn hốc ngắn'},
  {id:'k6',text:'Mười ngày đã thành xương. Mười ngày tới còn mềm.',khi:'Mở Bốc Tuần'},
  {id:'k7',text:'Ta rút lời này, không mài nó đi.',khi:'Thu Mệnh'},
  {id:'k8',text:'Khác. Ta khắc nó như đã thấy.',khi:'Đọc Khác'},
  {id:'k9',text:'Mệnh này ta giữ bằng việc, không bằng lời.',khi:'Khắc bả cốt chí'},
];
export const loiMo=id=>LOI_MO.find(k=>k.id===id)?.text??'';

// Quy Lão chỉ nói TỪNG / ĐANG / NẾU (và hỏi). Mỗi câu nói một lần trong đời; về sau xương tự mang câu hỏi.
// {bien} chỉ điền từ dữ liệu; thiếu dữ liệu thì im lặng.
export const QUY_LOI={
  dau:{text:'Đã lâu không ai khắc lên xương.',thi:'TỪNG',tu:true},
  vet:{text:'Hốc giờ {thoi} đã nứt. Vết dừng ở đâu?',thi:'ĐANG',tu:true},
  le:{text:'Ba lần trước, lửa cháy {a}, {b} và {c} phút. Hốc lần này sâu bao nhiêu?',thi:'TỪNG',tu:true},
  mep:{text:'Hai mép xương này có chữ của ngươi.',thi:'ĐANG',tu:true},
  dong:{text:'Đêm qua dài nhất năm.',thi:'TỪNG',tu:false},
  cot:{text:'Việc này cốt để làm gì?',thi:'HỎI',tu:true},
  manh:{text:'Mảnh đầu và mảnh này.',thi:'ĐANG',tu:true},
  giap:{text:'Sáu mươi ngày. Ngươi của ngày ấy đã khắc điều này.',thi:'TỪNG',tu:true},
};
export const THI=['TỪNG','ĐANG','NẾU','HỎI'];
// Câu cấm (CHIEM_TU_MAU.md §5): nói "sẽ", nhận công, gán phẩm chất, chấm Chuẩn, khuyên, đếm thất bại.
export const CAM=[/(^|[^\p{L}])sẽ([^\p{L}]|$)/iu,/nhờ lời chiêm/iu,/ngươi là người/iu,/chính xác\s*\d/iu,/đừng bỏ cuộc/iu,/lần thứ \S+ rồi/iu,/chúc mừng/iu,/giỏi lắm/iu,/tuyệt vời/iu];

// Truyện của Quy Lão (chỉ khi người chơi chạm "Kể chuyện"). Đoạn cuối là lai lịch hốc chưa nứt trên mai ông.
export const TRUYEN={
  id:'bay-tram',ten:'Bảy trăm lần nung',
  dong:[
    'Mai ta đã bị nung bảy trăm lần, trước khi ta biết nói.',
    'Người ta khoan vào lưng ta những hốc nhỏ, đặt than vào, rồi cúi xuống nghe.',
    'Bảy trăm lần, ta chưa từng biết trước vết nứt chạy về đâu.',
    'Ta chỉ biết một điều: nó nứt ở chỗ người ta đã khoan.',
    'Lần thứ bảy trăm lẻ một, người khoan hốc đi xa trước khi lửa đến.',
    'Hốc ấy vẫn còn trên lưng ta. Ta không biết nó nứt về đâu.',
  ],
};

// Cốt Kinh ba mặt. Ấn: su (史, son, có nguồn), giai (解, lam, cách hiểu), truyen (話, nâu, hư cấu), nghiem (驗, ngọc, của người chơi).
// doiChieu:false nghĩa là nguồn còn dấu * trong tài liệu nghiên cứu: hiện ấn Sử rỗng, ghi "chưa đối chiếu nguyên văn".
export const AN={su:{han:'史',ten:'Sử',mau:'#b3362b'},giai:{han:'解',ten:'Giải',mau:'#2f5d9c'},truyen:{han:'話',ten:'Truyện',mau:'#7a5236'},nghiem:{han:'驗',ten:'Nghiệm',mau:'#2f9d7c'}};
export const KINH=[
  {id:'trieu',so:'I',han:'兆',ten:'Triệu',khi:'Lần đầu lửa làm nứt một mảnh',
    than:[{an:'su',text:'「兆，灼龜坼也。」 Triệu là vết nứt khi nung mai rùa.',nguon:'Thuyết Văn Giải Tự',doiChieu:true},
      {an:'su',text:'「其未兆易謀。」 Khi chưa thành triệu thì dễ mưu.',nguon:'Lão Tử, chương 64',doiChieu:false},
      {an:'giai',text:'Quy Lão: “Lời hỏi không làm xương nứt. Lửa mới làm. Ngươi chỉ chọn được chỗ khoan.”'}],
    van:{an:'su',text:'Năm 1972, trước chuyến đi của Nixon, người tham gia ghi xác suất cho nhiều sự kiện. Hỏi lại sau chuyến đi, họ nhớ lời đoán cũ của mình gần với kết quả hơn thực tế.',nguon:'Fischhoff và Beyth, 1975',doiChieu:true},
    giai:'Điều chưa viết ra trước thì không đối chiếu được sau. Xương khắc trước là thứ trí nhớ không sửa được.',
    thu:'Sáng mai, viết một dòng về điều bạn nghĩ sẽ xảy ra trong ngày. Tối mới đọc lại.'},
  {id:'co',so:'II',han:'幾',ten:'Cơ',khi:'Lần đầu lửa chạm hốc ngươi khoan',
    than:[{an:'su',text:'「幾者，動之微……君子見幾而作，不俟終日。」 Cơ là chỗ vi tế của sự động; thấy Cơ thì làm, không đợi hết ngày.',nguon:'Hệ Từ hạ',doiChieu:false},
      {an:'giai',text:'Quy Lão: “Vết nứt không bắt đầu ở chỗ nó vỡ. Nó bắt đầu ở chỗ nhỏ hơn, sớm hơn.”'}],
    van:{an:'su',text:'Người quen ăn bỏng ngô ở rạp được phát bỏng ngô ôi một tuần. Họ vẫn ăn gần như bình thường, nhưng chỉ khi ngồi trong rạp. Ở phòng họp, họ bỏ dở. Đổi sang tay không thuận, họ cũng ăn ít đi.',nguon:'Neal, Wood và cộng sự, 2011',doiChieu:true},
    giai:'Biết bỏng ngô dở không đổi được tay. Đổi chỗ ngồi thì đổi được.',
    thu:'Với một việc bạn hay lỡ, tìm khoảnh khắc ngay trước lúc lỡ. Khi [khoảnh khắc ấy], tôi [một việc nhỏ].',
    khiTa:true},
  {id:'le',so:'III',han:'例',ten:'Lệ',khi:'Lần đầu xương cũ trồi lên cạnh xương mới',
    than:[{an:'su',text:'「前事之不忘，後事之師。」 Việc trước không quên là thầy của việc sau.',nguon:'Chiến Quốc Sách',doiChieu:false},
      {an:'giai',text:'Quy Lão: “Xương cũ không dạy. Nó chỉ nằm cạnh xương mới.”'}],
    van:{an:'su',text:'Sinh viên dự tính trung bình 33,9 ngày để xong luận văn; thực tế mất 55,5 ngày. Khi được yêu cầu nối những lần làm trước với lời dự tính hôm nay, sai lệch giảm hẳn.',nguon:'Buehler, Griffin và Ross, 1994',doiChieu:true},
    giai:'Chỉ nhìn lại quá khứ thì chưa đủ. Phải đặt nó cạnh kế hoạch mới.',
    thu:'Lần tới ước lượng một việc quen, nhớ lại lần gần nhất việc ấy thật sự mất bao lâu, trước khi đưa ra con số.'},
  {id:'the',so:'IV',han:'勢',ten:'Thế',khi:'Lần đầu ngươi đọc hoặc bẻ một vệt Thế',
    than:[{an:'su',text:'「知命者不立乎巖牆之下。」 Người biết mệnh không đứng dưới bức tường sắp đổ.',nguon:'Mạnh Tử, Tận Tâm thượng',doiChieu:false},
      {an:'giai',text:'Quy Lão: “Ngươi đã khắc điều có thể xảy ra. Nó đã không xảy ra.”'}],
    van:{an:'su',text:'Năm 1993, nhà khí tượng Allan Murphy viết rằng một dự báo “tốt” theo ba nghĩa riêng: thật lòng, chính xác và hữu ích. Dự báo “trời quang ở Sahara mùa khô” gần như luôn đúng, nhưng vô dụng.',nguon:'Murphy, 1993',doiChieu:true},
    giai:'“Nếu cứ như mọi tối…” là một dự báo có điều kiện. Nó không sai khi điều kiện bị phá. Không ai làm chứng được cho điều đã không xảy ra, nên xương không tự bẻ.',
    thu:'Viết một câu “nếu cứ như thế này, thì…” về một thói quen. Rồi thử làm nó sai.'},
  {id:'tuan',so:'V',han:'旬',ten:'Tuần',khi:'Bốc Tuần đầu tiên',
    than:[{an:'su',text:'Người Thương bói vào ngày Quý, ngày cuối của tuần mười ngày, hỏi về tuần sắp tới: 「旬亡禍」.',nguon:'Giáp cốt văn',doiChieu:true},
      {an:'su',text:'Chữ “tuần” trong tiếng Việt vốn là mười ngày: thượng tuần, trung tuần, hạ tuần.',nguon:'Từ điển tiếng Việt',doiChieu:true},
      {an:'giai',text:'Quy Lão: “Mười ngày đã thành xương. Mười ngày tới còn mềm.”'}],
    van:{an:'su',text:'Quanh các mốc thời gian như đầu tuần, đầu tháng, sinh nhật, người ta tìm đến những hành vi hướng mục tiêu nhiều hơn. Các tác giả gọi đó là hiệu ứng khởi đầu mới.',nguon:'Dai, Milkman và Riis, 2014',doiChieu:false},
    giai:'Một chu kỳ đều đặn cho ta những lần bắt đầu lại mà không cần chờ năm mới.',
    thu:'Chọn một ngày cố định để nhìn lại các ngày đã qua. Không chấm điểm, chỉ xem.'},
  {id:'giap',so:'VI',han:'甲',ten:'Hồi Giáp',khi:'Lần đầu một mảnh trở về sau sáu mươi ngày',
    than:[{an:'su',text:'Người Thương ghi ngày theo vòng sáu mươi can chi, và cách đếm này nối tiếp liên tục đến nay.',nguon:'Giáp cốt văn',doiChieu:true},
      {an:'giai',text:'Quy Lão: “Sáu mươi ngày. Ngươi của ngày ấy đã khắc điều này.”'}],
    van:{an:'su',text:'Ở mọi lứa tuổi, người ta thừa nhận mình đã thay đổi nhiều trong mười năm qua, nhưng tin rằng mình sẽ thay đổi ít trong mười năm tới.',nguon:'Quoidbach, Gilbert và Wilson, 2013',doiChieu:false},
    giai:'Đọc lại lời của chính mình hai tháng trước là cách rẻ nhất để thấy mình đã khác đi.',
    thu:'Đọc lại một ghi chú của chính bạn từ hai tháng trước. Điều gì bạn sẽ không viết như thế nữa?'},
  {id:'cot',so:'VII',han:'骨',ten:'Cốt',khi:'Lần đầu ngươi đóng ấn Dụng',
    than:[{an:'su',text:'「鍥而舍之，朽木不折；鍥而不舍，金石可鏤。」 Khắc rồi bỏ thì gỗ mục không gãy; khắc mãi không bỏ thì vàng đá cũng chạm được.',nguon:'Tuân Tử, Khuyến Học',doiChieu:true},
      {an:'giai',text:'Quy Lão: “Xương này từng là một ngày của ngươi.”'}],
    van:{an:'su',text:'Trong các thí nghiệm, chủ yếu trên động vật, xương thích nghi với tải động hơn tải tĩnh; chia cùng một lượng tải thành nhiều đợt có nghỉ tạo nhiều xương hơn một đợt dài.',nguon:'Turner 1998; Robling, Burr và Turner 2000',doiChieu:false},
    giai:'Đây là cảm hứng, không phải định luật cho con người: nhiều phiên ngắn có nghỉ đôi khi để lại nhiều hơn một phiên dài cố sức.',
    thu:'Chia một việc dài thành hai phiên có nghỉ giữa. Để ý bạn thấy thế nào.'},
  {id:'phuc',so:'ẩn',han:'復',ten:'Phục',an_:true,khi:'Lần đầu ngươi trở lại sau một quãng vắng',
    than:[{an:'su',text:'「反復其道，七日來復。」 Đi rồi trở lại trên đường của mình; bảy ngày thì trở lại.',nguon:'Chu Dịch, quẻ Phục',doiChieu:true},
      {an:'su',text:'「先王以至日閉關。」 Vua xưa vào ngày chí đóng cửa ải.',nguon:'Chu Dịch, quẻ Phục, lời Tượng',doiChieu:true},
      {an:'giai',text:'Quy Lão: “Lửa có lúc lui vào đất. Đất vẫn ấm.”'}],
    van:{an:'su',text:'Chín mươi sáu người lặp lại một hành vi mỗi ngày trong mười hai tuần. Bỏ lỡ một lần không ảnh hưởng đáng kể đến việc hình thành thói quen.',nguon:'Lally và cộng sự, 2010',doiChieu:true},
    giai:'Trở lại sớm quan trọng hơn không bao giờ lỡ.',
    thu:'Lần tới biết trước phải dừng vài ngày, khắc sẵn ngày quay lại.'},
  {id:'chi',so:'ẩn',han:'止',ten:'Chỉ',an_:true,khi:'Lần đầu ngươi trát son một mạch',
    than:[{an:'su',text:'「知止而後有定。」 Biết chỗ dừng rồi mới định được.',nguon:'Đại Học',doiChieu:false},
      {an:'giai',text:'Quy Lão: “Xương trát son không vỡ.”'}],
    van:{an:'su',text:'Đặt điều mong muốn cạnh trở ngại thật giúp người ta cam kết mạnh hơn với mục tiêu khả thi, và buông nhẹ nhàng mục tiêu không khả thi.',nguon:'Oettingen và cộng sự',doiChieu:false},
    giai:'Rút lời có suy xét là một kết quả đúng, không phải thất bại.',
    thu:'Nhìn một lời đã kéo dài mà không nứt. Viết: nếu rút, ta giữ lại phần nào?'},
];
export const kinhOf=id=>KINH.find(k=>k.id===id);
