// MD3a.3 · Cốt Đài Ngộ Đạo — nội dung tĩnh: lời Quy Lão, nhãn Đạo Trình, bốn phần câu giáp cốt.
// Nguồn: design/md3a3/QUY_LAO.json và DAO_TRINH.json (tài sản lập luận), đã biên tập lại cho giọng nói.
// Biến trong [ngoặc vuông] chỉ được điền từ dữ liệu đã xác thực; thiếu biến thì dùng `fallback` hoặc im lặng.

export const QUY_LAO={
  name:'Quy Lão',
  epithet:'người giữ dấu thời gian',
  intro:'Linh quy cổ dưới hồ Cốt Đài. Mai lão là mảnh giáp cốt đầu tiên.',
};

// Mức lời dẫn. Im lặng vẫn cho người chơi chạm vào Quy Lão để hỏi.
export const GUIDE_MODES={
  full:{name:'Đầy đủ',line:'Chào khi đến, gợi bước tiếp theo, giải nghĩa từ mới một lần.'},
  hint:{name:'Gợi ý',line:'Chỉ lên tiếng khi có điều đáng xem hoặc việc còn dở.'},
  silent:{name:'Im lặng',line:'Không tự nói. Chạm vào Quy Lão khi muốn hỏi.'},
};

// Bốn động từ của Đạo Trình. `old` giữ tên nghi thức MD3a để người chơi nối được hai lớp nghĩa.
export const STEPS=[
  {id:'gieo',verb:'Khấn',old:'Gieo Cốt',glyph:'命',line:'Chọn việc, hẹn giờ'},
  {id:'luyen',verb:'Nung',old:'Luyện Cốt',glyph:'煉',line:'Tập trung, nhóm lửa'},
  {id:'khai',verb:'Đọc',old:'Khai Cốt',glyph:'占',line:'Đọc dấu, nghiệm lại'},
  {id:'hoan',verb:'Hoán',old:'Hoán Cốt',glyph:'龍',line:'Long Cốt lớn dần'},
];

// Câu giáp cốt bốn phần: biến tấu sáng tạo từ cảm hứng bốc từ, không phải bói thật.
export const PARTS={
  tien:{glyph:'前',name:'Tiền từ',means:'ngày và canh giờ'},
  menh:{glyph:'命',name:'Mệnh từ',means:'điều ngươi định làm'},
  chiem:{glyph:'占',name:'Chiêm từ',means:'dấu từ phiên đã làm'},
  nghiem:{glyph:'驗',name:'Nghiệm từ',means:'điều thực sự xảy ra'},
};

// Lời Quy Lão. modes: mức nào được tự nói. once: chỉ tự nói một lần trong đời (giải nghĩa).
// Nhiều biến thể thì chọn theo ngày để không lặp từng chữ mỗi lần mở.
export const LINES={
  welcome_first:{modes:['full'],once:true,text:[
    'Mỗi đường vân đều có một câu chuyện. Hôm nay, ngươi muốn dành thời gian cho điều gì?']},
  unseeded:{modes:['full'],text:[
    'Chọn một việc đáng làm. Điều nhỏ cũng để lại dấu.',
    'Xương hôm nay còn trắng. Khắc một ý định, hoặc cứ nhóm lửa trước cũng được.',
    'Sương còn trên hồ. Hôm nay ngươi muốn khắc điều gì?']},
  repeat_offer:{modes:['full','hint'],text:[
    'Hôm [ngày cũ] ngươi khấn “[việc cũ]”. Muốn dùng lại lời ấy, sửa vài chữ rồi khấn?']},
  seeded_no_time:{modes:['full'],text:[
    'Ý đã định. Khi sẵn sàng, hãy nhóm lửa.',
    'Lời khấn đã khắc. Lửa chờ tay ngươi.']},
  seeded_time:{modes:['full'],requires:['giờ hẹn'],text:[
    'Ngươi đã hẹn lúc [giờ hẹn]. Bắt đầu khi thuận tiện; lửa không trách ai.',
    'Triệu tinh đứng ở [giờ hẹn]. Lửa vào trong khoảng [khung] thì xương mọc nhánh ngọc.']},
  seeded_window:{modes:['full','hint'],requires:['khung'],text:[
    'Giờ hẹn đang tới: [khung]. Nhóm lửa lúc này là vừa.']},
  review:{modes:['full','hint'],text:[
    'Lửa đã cháy đủ. Xác nhận phiên rồi ta cùng đọc dấu.']},
  finish:{modes:['full'],requires:['thời lượng','việc'],fallback:'Một phiên đã được ghi nhận. Hãy nhìn dấu vừa thành.',text:[
    'Ngươi đã dành [thời lượng] cho [việc]. Hãy nhìn dấu vừa thành.']},
  true_time:{modes:['full','hint'],once:true,text:[
    'Lửa vào đúng khoảng giờ ngươi đã chọn. Người xưa gọi đó là Chân Thời: nhánh ngọc trên vết nứt.']},
  true_time_again:{modes:['full'],text:[
    'Lại một nhánh ngọc. Ngươi đoán giờ mình ngày càng quen.']},
  outside_time:{modes:['full'],requires:['giờ thật'],text:[
    'Lần này ngươi bắt đầu lúc [giờ thật]. Dấu vẫn thành; nếu muốn, lần sau hẹn giờ khác thử.']},
  short_session:{modes:['full','hint'],text:[
    'Một vết xém đã hiện. Phiên dưới năm phút chưa đủ làm xương nứt, nhưng thời gian vẫn được ghi.']},
  carved:{modes:['full'],text:[
    'Hôm nay xương đã có dấu. Muốn nung thêm, nhìn lại, hay nghỉ, tùy ngươi.',
    'Dấu hôm nay đã thành. Long Cốt thêm một đốt sáng.']},
  reflect:{modes:['full','hint'],text:[
    'Điều ngươi dự liệu, “[trở ngại]”, có xuất hiện không?']},
  met:{modes:['full'],text:[
    'Ngươi đã ghi lại cách mình ứng phó. Dấu này giúp ngươi nhìn lại khi cần.']},
  open:{modes:['full'],text:[
    'Điều ấy đã được ghi lại. Lần sau, ngươi có thể thử một cách khác.']},
  calm:{modes:['full'],text:[
    'Hôm ấy trở ngại không đến. Xương giữ nét lặng.']},
  rest:{modes:['full','hint'],text:[
    'Nước có lúc chảy, có lúc lặng. Hôm nay là ngày nghỉ; dấu đã khắc vẫn còn nguyên.']},
  growth:{modes:['full'],text:[
    'Những ngày đã khắc đang thành căn cốt. Đây là chặng ngươi đã đi tới.']},
  growth_milestone:{modes:['full','hint'],requires:['cảnh giới'],text:[
    'Một tầng căn cốt mới đã thành: [cảnh giới].']},
  habit:{modes:['full','hint'],requires:['N','K'],text:[
    'Trong [N] lần hẹn giờ gần đây, [K] lần ngươi bắt đầu trong khoảng đã hẹn.[lệch]']},
  running:{modes:[],text:[
    'Lão xuống hồ đây. Lửa đang cháy, ngươi cứ giữ tâm một chỗ.']},
  none:{modes:['full','hint'],text:[
    'Chưa có lữ khách nào ghi tên. Hãy tạo nhân vật trong làng, hoặc dùng Dữ liệu mẫu.']},
};
