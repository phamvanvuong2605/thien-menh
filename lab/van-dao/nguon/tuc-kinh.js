// Tức Kinh 息經 — nội dung tĩnh, độc lập DOM.
// Bốn lớp chữ ngoài lề, đọc theo thứ tự thời gian: den → son → than → cham.
// "Tức" vừa là hơi thở, vừa là nghỉ, vừa là tức giận.

export const TAY=Object.freeze({
  den:{ten:'Mực đen',ai:'Minh Trực, đạo sĩ quán Thanh Hư, năm hai mươi ba tuổi'},
  son:{ten:'Mực son',ai:'Ngọ, ở núi Ba Vành'},
  than:{ten:'Chữ than',ai:'không ghi tên'},
  cham:{ten:'Mực chàm',ai:'Minh Trực, năm bảy mươi mốt tuổi'}
});

export const BIA={
  ten:'Tức Kinh',han:'息經',
  dan:'Một cuốn mỏng, chín tiết, không rõ ai viết. Bìa đã thay ba lần. Mép dưới cháy sém. Ngoài lề có chữ của bốn người, bằng bốn thứ mực.',
  le:[
    ['den','Kinh này là báu vật của quán. Kính cẩn chú giải, để người sau khỏi hiểu lầm.'],
    ['son','cuốn này lấy trong cái hòm thứ hai. tưởng có vàng'],
    ['cham','Mua ở hàng giấy vụn chợ Mơ, bốn đồng. Người ta định gói cá.']
  ]
};

export const TIET=Object.freeze([
  {so:'Tiết thứ nhất',kinh:[
    'Hơi vào, ngươi không gọi mà nó vào.',
    'Hơi ra, ngươi không đuổi mà nó ra.',
    'Giữa hai bận ấy có một chỗ dừng.',
    'Ai cũng đi qua, chưa ai ghé.'],
   le:[
    ['den','“Chỗ dừng” tức Huyền Quan. Hoàng Đình nói là ở giữa hai thận, Xung Hư nói là không ở đâu cả. Theo ngu ý, người sơ học hãy tạm coi là ở giữa hai thận.'],
    ['son','chữ này đọc là HƠI. chữ này là VÀO. ông lái buôn bị trói ở gốc cây dạy ta. dạy được mười chữ thì cho ông ấy uống nước'],
    ['than','Nấp dưới hào thì đừng thở ra khói, chúng nó thấy. Kéo cổ áo lên, thở vào trong áo. Ấm nữa.'],
    ['cham','Bốn mươi tám năm trước ta viết nhiều quá, chật cả lề, làm người sau phải viết chen. Xin lỗi.']
  ]},
  {so:'Tiết thứ hai',kinh:[
    'Khí đến, chớ mừng.',
    'Mừng thì khí biết mình là khách.',
    'Khí đi, chớ giữ.',
    'Giữ thì khí biết mình là tù.'],
   le:[
    ['den','Đây là phép vô tâm. Người tu phải lạnh như tro. Xem thêm Thanh Tĩnh Kinh, phần giữa.'],
    ['son','khách đến nhà mà không mừng thì ai người ta đến nữa. trên núi này có mấy khi có khách'],
    ['son','(khách tự đến ấy. không tính khách bắt về)'],
    ['than','Thằng Dần bên trái cười chỗ này. Tôi đọc cho nó nghe vì nó không biết chữ.'],
    ['cham','Năm hai mươi ba tuổi ta khuyên người ta lạnh như tro. Hồi ấy ta chưa rét bao giờ.']
  ]},
  {so:'Tiết thứ ba',kinh:[
    'Ngồi mà biết là mình đang ngồi,',
    'ấy là hai người ngồi chung một chiếu.',
    'Ngồi mà cố cho đừng biết,',
    'ấy là ba người.'],
   le:[
    ['den','Chỗ này cực kỳ thâm áo, ngôn ngữ không thể nói tới. Xin lược giải trong bảy điểm như sau. Một là'],
    ['son','lấy giấy dán đè lên bảy điểm của ông mực đen để lấy chỗ tập viết. NGỌ. NGỌ. NGỌ. tên ta đấy'],
    ['son','ngồi thử rồi. đúng là chật'],
    ['cham','Ta đã bóc tờ giấy ấy ra xem bảy điểm của ta viết gì. Rồi ta dán nó lại như cũ.']
  ]},
  {so:'Tiết thứ tư',kinh:[
    'Giận thì hơi ngắn.',
    'Ngắn thì cứ thở ngắn.',
    'Đang ngắn mà biết là ngắn,',
    'đã dài thêm được một đốt tay.'],
   le:[
    ['den','Người tu không nên giận. Vì vậy tiết này chỉ dành cho hạng căn cơ thấp.'],
    ['son','hôm nay thằng Bảy Sẹo chia bạc gian, ta cầm dao lên rồi. nhớ ra cái đốt tay. đo thử xem có thật không. đúng một đốt. đo xong thì nó chạy mất rồi'],
    ['son','nó chạy cũng may. nó là em chồng ta'],
    ['than','Đúng. Cả lúc sợ cũng thế.'],
    ['cham','Hạng căn cơ thấp ấy có bốn người, kể cả ta.']
  ]},
  {so:'Tiết thứ năm',kinh:[
    'Người xưa mười phần công phu,',
    'ngủ chiếm ba phần.',
    'Người nay bớt chỗ ấy đi,',
    'gọi là siêng.'],
   le:[
    ['den','Chữ “ngủ” ở đây ắt phải hiểu theo nghĩa khác.'],
    ['son','ngủ là ngủ chứ nghĩa nào'],
    ['than','Đêm thứ chín. Được ngủ hai canh. Dậy thấy kinh viết đúng.'],
    ['cham','Ba lần ta định viết vào đây một câu. Cả ba lần đều ngủ quên.']
  ]},
  {so:'Tiết thứ sáu',kinh:[
    'Bỏ một ngày, hôm sau ngồi lại.',
    'Bỏ mười ngày, hôm sau ngồi lại.',
    'Bỏ mười năm, hôm sau ngồi lại.',
    'Cái chiếu không biết đếm.'],
   le:[
    ['den','Nói thế để an ủi kẻ lười. Bậc chân tu một ngày cũng không bỏ.'],
    ['son','đẻ con bé, bỏ hai năm. hôm nay ngồi lại. con bé ngồi lên đùi. bốn người một chiếu'],
    ['than','Hết giặc thì tôi về ngồi lại.'],
    ['cham','Năm bốn mươi tuổi ta bỏ quán, bỏ cả kinh. Mười chín năm. Hôm quay lại, ta đứng ngoài cổng từ sáng tới trưa, soạn sẵn lời để thưa với thầy. Thầy ra đổ nước, trông thấy ta, bảo: “Vào đi, cơm nguội bây giờ.”']
  ]},
  {so:'Tiết thứ bảy',kinh:[
    'Kẻ nhấc nặng, nín hơi.',
    'Kẻ nhấc nặng hơn, thở ra.',
    'Kẻ nhấc nặng nhất, gọi người khiêng cùng.'],
   le:[
    ['den','Tiết này dường như thiếu, chỉ có hai câu. Bản nào cũng thế. Đáng tiếc.'],
    ['son','câu thứ ba là ta viết thêm vào đấy. thấy thiếu'],
    ['than','Khiêng thằng Dần ra. Bốn người khiêng. Nó bảo đọc tiếp đi.'],
    ['cham','Bản in lưu hành khắp thiên hạ bây giờ là chép lại từ chính cuốn này, có đủ ba câu.'],
    ['cham','Hồi ta trở lại quán, người ta đang đọc bản ba câu ấy. Ta khóc, tưởng câu thất lạc đã tìm được về. Ta giảng nó mười năm. Người ta gọi đấy là chỗ sâu nhất của Tức Kinh. Ta có viết ba quyển sách về nó.'],
    ['cham','Ba quyển.'],
    ['cham','Hôm nay ta đem ba quyển ấy ra đọc lại từ đầu, tìm xem sai ở đâu. Không sai chỗ nào.']
  ]},
  {so:'Tiết thứ tám',kinh:[
    'Đời người có chừng ấy hơi,',
    'không ai biết mình còn mấy.',
    'Vì vậy, hơi này'],
   chay:true,
   le:[
    ['den','(Từ chỗ này trở xuống giấy bị cháy. Các bản khác đều chép tới đây thì hết. Tôi đã viết thư hỏi mười hai quán.)'],
    ['son','vì vậy hơi này để thổi lửa. cơm sống rồi'],
    ['than','Vì vậy hơi này của ca gác canh ba. Đừng ai nói gì với tôi.'],
    ['cham','Bốn mươi tám năm ta tìm nửa câu còn lại. Giờ ta nghĩ có khi nó không cháy. Có khi người viết đang viết thì có ai gọi ra ăn cơm.'],
    ['cham','Vì vậy hơi này, Minh Trực ngồi viết cho ba người chưa gặp bao giờ.']
  ]},
  {so:'Tiết thứ chín',kinh:[
    'Đọc tới đây thì gấp kinh lại.',
    'Kinh không thở hộ được.'],
   le:[
    ['den','Kẻ hậu học kính cẩn chép xong ngày rằm tháng Chạp. Mong người sau chớ viết bậy vào sách.'],
    ['son','gấp thì gấp. xuống núi đây. con bé tới tuổi học chữ rồi mà trên này toàn chữ của ta'],
    ['cham','Ở tiết này không có chữ than.'],
    ['cham','Ta có lên núi Ba Vành hỏi thăm. Bây giờ trên ấy trồng chè. Người ta bảo ngày xưa có bà Ngọ mở trường ở chân núi, dạy trẻ con, dạy dữ lắm, viết sai thì bắt nhịn uống nước.'],
    ['cham','Lề vẫn còn chỗ.']
  ]}
]);
