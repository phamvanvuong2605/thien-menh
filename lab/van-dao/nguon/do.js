// Độ 渡 — chuyến đò đêm. Nội dung tĩnh, độc lập DOM.
// Bốn chặng đầu: năm chỗ trên đò có chuyện cùng lúc, bạn chỉ ở được một chỗ.
// them: một cử chỉ nhỏ, không tốn thời gian, có thể bỏ qua.
// biet: điều bạn đã thấy hoặc nghe ở đó. Đò không ghi gì ngoài những điều ấy.

export const CHO=Object.freeze({
  mui:{ten:'Mũi đò'},khoang:{ten:'Trong khoang'},bep:{ten:'Chỗ bếp'},lai:{ten:'Đuôi lái'},noc:{ten:'Trên mui'}
});

export const MO_DAU=[
  'Bến Ngang, chập tối. Chuyến cuối. Sông rộng tới mức sang bờ bên kia thì trời sáng.',
  'Trong chữ của người tu, vượt qua thiên kiếp gọi là *độ kiếp*. Chữ *độ* ấy viết là 渡, có bộ thủy đứng bên. Nghĩa gốc của nó là đi đò.',
  'Đò có năm chỗ ngồi được. Bạn chỉ ngồi được một chỗ mỗi lúc. Ở chỗ khác người ta vẫn nói chuyện, không ai đợi bạn cả.'
];

export const CHANG=Object.freeze([
{ten:'Lên đò',gio:'Canh một',canh:{
  mui:{chu:[
    'Người đứng ở mũi mặc áo xanh, đeo kiếm, trông chừng ba mươi tuổi. Anh ta trả tiền đò bằng một thỏi bạc. Bà lái cắn thử rồi bảo không có tiền thối.',
    '“Khỏi thối,” anh ta nói. “Đêm nay có khi bà còn phải sửa đò.”',
    'Bà lái hỏi sửa cái gì. Anh ta chỉ mỉm cười, vẻ rất thông cảm, và nhìn lên trời như người ta nhìn đồng hồ nước.']},
  khoang:{chu:[
    'Một cặp vợ chồng trẻ ngồi hai bên một cái rọ. Trong rọ là con lợn con lang trắng đen. Chồng tên Đậu, vợ tên Mơ. Họ bán hai sào ruộng để mua con lợn giống này, và họ nhìn nó như nhìn hai sào ruộng.',
    'Ngồi đối diện là một ông đồ gầy, gác chân lên hòm sách. Ông tên Khải, đi thi mười một khoa.',
    '“Lợn này tướng quý,” ông đồ nói.',
    '“Thầy xem được tướng lợn ạ?” Mơ mừng rỡ.',
    '“Ta xem được mọi thứ,” thầy Khải nói. “Có điều không đỗ.”']},
  bep:{chu:[
    'Bếp là một cái kiềng đặt trên thùng cát. Thằng Rạm, cháu bà lái, đang thổi lửa. Ngồi ngay cạnh, choán gần hết chỗ, là một bà già với cái thúng trầu cau.',
    '“Bốn đồng!” bà nói. “Hôm kia ba đồng. Sông có rộng thêm ra đâu.”',
    '“Củi lên giá, bà Tám ơi.”',
    '“Đò chạy bằng gió chứ chạy bằng củi à?”',
    'Thằng Rạm nghĩ một lúc, thua, trả lại bà một đồng. Bà Tám cất đi, rồi têm cho nó một miếng trầu, tính tiền một đồng.']},
  lai:{chu:[
    'Bà lái tên Khứu, to ngang, ngậm cái tẩu không có thuốc. Bà chống sào đẩy đò ra, và bến lùi lại, nhỏ đi, tắt dần từng ngọn đèn.',
    '“Ngồi xích vào,” bà bảo bạn. “Chỗ ấy hay ướt đít.”',
    'Bên mạn sau có buộc một cái thúng chai, thứ thuyền tròn đan bằng nan quét dầu rái. Bà bảo đấy là để khi nào đò chìm thì bà với thằng Rạm có cái mà về.',
    '“Thế còn khách?”',
    '“Khách trả tiền rồi,” bà Khứu nói.']},
  noc:{chu:[
    'Lên mui phải trèo một cái thang ba bậc. Trên ấy đã có người, một cô gái chừng hai mươi, tay chân đầy sẹo bỏng nhỏ. Cô đang cố kéo một cái bị gai lên theo mà kéo không nổi.'],
   them:{nhan:'Đỡ cái bị hộ cô',chu:[
    'Nặng khủng khiếp. Vật ở bên trong tròn, lạnh, và khi va vào thành mui thì phát ra một tiếng *cộc*, cụt lủn.',
    '“Cảm ơn,” cô nói. “Nó là cái chuông.”',
    'Rồi như thấy cần phải nói cho hết: “Nó bị câm.”'],biet:'chuong'}}
}},
{ten:'Khuất bờ',gio:'Canh hai',canh:{
  mui:{chu:[
    'Người áo xanh tên Lý Trường Phong. Anh ta mời bạn ngồi, phủi hộ chỗ ngồi, hỏi bạn có người nhà trên đò không. Bạn đáp không. Anh ta có vẻ nhẹ người.',
    '“Vậy tôi nói thật. Tôi bảy mươi tám tuổi. Tôi đã đứng trước cửa ấy ba mươi năm. Chiều nay, vừa ra tới bến, tôi thấy tóc gáy dựng lên.” Anh ta chìa tay cho bạn xem, lông tay cũng đang dựng. “Đêm nay tôi độ kiếp.”',
    'Anh ta nói câu ấy bằng giọng của chú rể.',
    'Bạn nhìn xuống tay mình. Lông tay bạn cũng đang dựng.'],biet:'phong'},
  khoang:{chu:[
    '“Cái anh đứng ngoài kia ấy,” thầy Khải hạ giọng, “là người tu. Nhìn đế giày thì biết.”',
    '“Tu thì tốt chứ ạ,” Mơ nói.',
    '“Tốt. Chỉ có điều tu tới một bậc nào đấy, trời sẽ đánh. Sét ba lần. Qua được thì lên bậc trên.”',
    '“Còn không qua được?”',
    '“Thì cái gì ở gần cũng không qua được.”',
    'Đậu từ nãy vẫn im, giờ kéo cái rọ lợn sát vào người. “Gần là bao nhiêu hả thầy?”',
    'Thầy Khải mở hòm, lật sách, dò ngón tay. “Mười trượng.”',
    'Ba người cùng nhìn từ đầu đò tới cuối đò. Đò dài bốn trượng.']},
  bep:{chu:[
    'Bà Tám ôm má. Bà bảo răng bà đau từ trưa tới giờ.',
    '“Bà còn cái răng nào đâu mà đau,” thằng Rạm nói.',
    'Bà Tám chửi nó, chửi có vần, chừng nửa tuần hương. Rồi bà lại ôm má. “Mà đau thật. Chỗ này này. Nó cứ *đội lên*.”',
    'Bà sang bên kia sông đòi nợ. Em gái bà vay mười hai quan từ năm Dần. Bà ngồi bán trầu ở bến Ngang bốn mươi hai năm nay, chưa sang bờ bên ấy lần nào, vì tiếc tiền đò.'],
   them:{nhan:'Mua một miếng trầu',chu:[
    'Bà têm rất khéo. Bà cũng cân điêu rất khéo, vôi thì quệt có một tí, cau thì mỏng như móng tay.',
    '“Hai đồng,” bà nói.',
    'Thằng Rạm đứng sau lưng bà giơ một ngón tay lên với bạn.']},biet:'dau'},
  lai:{chu:[
    '“Nhìn kìa,” bà Khứu nói.',
    'Bạn nhìn xuống nước. Cá đang bơi theo đò. Con to con nhỏ, bụng trắng lấp loáng, cả hai bên mạn, chen nhau. Không con nào vượt lên trước mũi, cũng không con nào ở lại sau lái. Chúng bám quãng giữa.',
    '“Chúng nó tìm chỗ ấm đấy.” Bà Khứu rút tẩu ra khỏi miệng. “Bốn chục năm nay tôi thấy thế này hai lần rồi.”',
    '“Hai lần ấy thì sao ạ?”',
    '“Lần đầu thay cột buồm,” bà nói. “Lần sau thay đò.”'],biet:'ca'},
  noc:{chu:[
    'Cô gái tên Nhẫn, thợ đúc chuông ở làng Trà. Làm thợ học việc bảy năm, năm nay lần đầu thầy cho đúc một quả của riêng mình.',
    'Cô mở miệng bị cho bạn xem. Chuông cao hai gang, dáng đẹp, viền có một hàng hoa cúc nhỏ. Cô lấy khớp ngón tay gõ vào. *Cộc.*',
    '“Đồng tốt, khuôn tốt, nước đồng rót đúng lúc,” Nhẫn nói. “Tôi làm không sai bước nào. Thầy tôi gõ thử, nghe xong rồi bảo: thôi để kê chân giường.”',
    '“Cô mang nó đi đâu?”',
    '“Ra giữa sông.”'],biet:'chuong'}
}},
{ten:'Sương xuống',gio:'Canh ba',canh:{
  mui:{chu:[
    'Lý Trường Phong thay áo. Anh ta có mang theo một cái áo trắng, gấp trong lụa, ba mươi năm nay năm nào cũng đem ra phơi. Trên đò không có chỗ kín nên bạn phải căng hộ anh ta cái chăn.',
    '“Thầy tôi hồi ấy mặc áo thường mà độ kiếp,” anh ta nói từ sau tấm chăn. “Cháy hết. Thành tiên rồi mà trần như nhộng, mấy sư thúc phải quay đi. Tôi rút kinh nghiệm.”',
    'Anh ta bước ra. Phải nói là đẹp. Sương trắng, áo trắng, nước đen.',
    '“Sáu mươi năm,” anh ta nói, giọng khác hẳn. “Tôi không ăn cơm sáu mươi năm rồi. Mẹ tôi mất tôi đang bế quan. Tôi học thuộc ba trăm bảy mươi cách thở. Bạn có hiểu không, *đêm nay tôi biết mình không nhầm*.”'],biet:'phong'},
  khoang:{chu:[
    'Con lợn không chịu nằm yên. Nó húc đầu vào nan rọ, lúc nào cũng húc về một phía, phía bếp.',
    'Thầy Khải đọc sách cho hai vợ chồng nghe, giọng thì thầm vì trong lòng sợ.',
    '“Người sắp độ kiếp có bốn dấu. Một, quanh mình đồ sắt tự kêu. Hai, vật khô héo ở trong tay thì tươi lại. Ba, muông thú muốn đến gần. Bốn, già thì *mọc răng*.”',
    '“Anh ngoài kia răng đủ cả mà,” Mơ nói.',
    '“Thì sách viết cho đủ,” thầy Khải nói.',
    'Con lợn lại húc.'],biet:'sach'},
  bep:{chu:[
    'Bình vôi của bà Tám sôi. Vôi đã tôi từ năm ngoái, nguội ngắt, giờ sôi lục bục như nồi cháo.',
    '“Mày để bình của tao gần lửa quá,” bà mắng thằng Rạm.',
    'Cái bình ở tít đầu kia, trong thúng.',
    'Bà cầm một lá trầu lên. Lá để từ sáng, đã héo rũ. Bà đang mải mắng nên không để ý, còn bạn thì thấy: từ chỗ ngón tay bà cầm, màu xanh lan ra khắp lá, gân lá căng lên, và ở cuống có một giọt nhựa ứa ra như vừa hái.',
    'Bà quệt vôi, gấp lá lại, tính của thằng Rạm một đồng.'],biet:'la'},
  lai:{chu:[
    'Sương dày tới mức bà Khứu lái bằng tai.',
    '“Tôi bảo này,” bà nói sau một lúc lâu. “Hai lần trước ấy, tôi rút ra được có một điều. Sét của trời không đánh nhầm người đâu. Trên đò có bốn chục khách, nó chọn đúng một. Có điều nó chọn ai thì không ai đoán được. Lần đầu là một ông sư. Lần sau là một thằng ăn cắp trâu.”',
    '“Thằng ăn cắp trâu có qua được không ạ?”',
    '“Nó thì qua. Ông sư thì không.” Bà nghe ngóng tiếng nước. “Tôi nghĩ mãi đấy. Tôi có nghĩ ra cái gì đâu.”'],biet:'lai'},
  noc:{chu:[
    'Trên mui sương chỉ tới ngang lưng. Bạn và Nhẫn ngồi trong sương mà đầu ở ngoài, thấy sao.',
    'Có một chỗ không có sao. Nó tròn, ở ngay trên đầu, và nó đi theo đò.',
    '“Chỗ kia đang nhìn cái gì ấy nhỉ,” Nhẫn nói.',
    'Bạn ngắm thử, thẳng từ cái lỗ đen ấy xuống. Không phải mũi đò. Nó ở quãng giữa đò, hơi lui về phía sau, chỗ có ánh lửa bếp hắt lên sương.'],biet:'lo'}
}},
{ten:'Im gió',gio:'Nửa đêm',canh:{
  mui:{chu:[
    'Lý Trường Phong đang tập lời cuối.',
    '“Nếu không qua được thì cũng phải nói một câu gì chứ,” anh ta bảo. “Tôi có hai câu. Bạn nghe hộ. Câu thứ nhất: *Trăng rơi đáy nước, nước chẳng giữ trăng.* Câu thứ hai: *Con về đây, thầy ạ.*”'],
   them:{nhan:'Bảo anh ta chọn câu thứ hai',chu:[
    '“Tôi cũng nghĩ thế,” anh ta nói sau một lúc. “Nhưng câu thứ nhất tôi viết mất mười năm.”']},biet:'phong'},
  khoang:{chu:[
    'Họ đã bàn xong. Mơ nói, vì hai người đàn ông không ai chịu nói.',
    '“Đằng sau có cái thúng. Mời anh ấy xuống đấy, buộc dây dài, thả ra xa. Sét đánh anh ấy, không đánh mình. Anh ấy tu giỏi thế thì ngồi thúng cũng được chứ sao.”',
    '“Như thế là đuổi người ta đi chết,” Đậu lí nhí.',
    '“Thế anh muốn em chết à? Anh muốn *nó* chết à?” Chị chỉ con lợn, rồi thấy chỉ con lợn không được phải, chị đặt tay lên bụng mình. Đậu há miệng nhìn cái bụng. Rõ ràng là lần đầu anh ta được biết.',
    'Thầy Khải tháo kính ra lau, lau mãi. “Về lý,” thầy nói, “thì cô ấy đúng.”'],biet:'thung'},
  bep:{chu:[
    '“Này,” bà Tám vẫy bạn. “Mắt mày tinh, soi hộ tao.”',
    'Bà há miệng. Bạn cầm que đóm ghé vào. Lợi bà trơn như lợi trẻ con, và ở hàm dưới, phía trái, nhú lên một chấm trắng bằng hạt gạo.',
    '“Cái gì đấy?”',
    '“Bà mọc răng ạ.”',
    '“Mày nói láo tao à?” Bà lấy ngón tay sờ. Bà sờ rất lâu. Rồi bà ngậm miệng lại, nhìn vào lửa, và ngọn lửa ngả hẳn về phía bà mặc dù không có tí gió nào.',
    '“Sáu mươi tư tuổi,” bà nói. “Mọc răng thì có phải nộp thuế không?”'],biet:'rang'},
  lai:{chu:[
    'Không còn một hơi gió. Buồm rủ. Mặt sông phẳng tới nỗi đò trông như đặt trên mặt gương, bên dưới có một con đò nữa úp ngược.',
    'Bà Khứu đang quấn thêm dây vào cái thúng chai.',
    '“Trong kia người ta bàn nhau rồi,” bà nói. “Lần nào chả bàn. Tôi thì tôi cho mượn thúng, nhưng phải trả lại đấy. Cái thúng ấy hai quan.”'],
   them:{nhan:'Buộc hộ bà một nút',chu:['Bà giật thử nút của bạn, tháo ra, buộc lại. “Nút của mày giữ được con vịt,” bà nói, không có ý chê.']},biet:'thung'},
  noc:{chu:[
    'Nhẫn đã lôi quả chuông ra khỏi bị, đặt lên mép mui. Bên dưới là nước đen.',
    '“Đây chắc là giữa sông rồi,” cô nói.',
    'Cô không đẩy. Cô ngồi đấy, một tay đặt trên lưng chuông như người ta đặt tay lên lưng con trâu trước khi dắt ra chợ.',
    'Rồi quả chuông tự rung. Không thành tiếng, chỉ rung, từ dưới lòng bàn tay cô chạy lên tận vai. Cô rụt tay lại, nhìn bạn. Toàn bộ đinh sắt trên mui đò đang kêu ri ri như dế.'],biet:'dinh'}
}}
]);

// Chặng năm: ai cũng dồn vào khoang. Người chơi có thể nói ra điều mình thấy, hoặc không.
export const VO_LE={
  ten:'Tia thứ nhất',gio:'Quá nửa đêm',
  mo:[
    'Có tiếng *tách*, nhỏ như người ta bẻ que diêm.',
    'Mọi người đổ cả vào khoang. Lý Trường Phong đứng giữa, áo trắng sáng lên, mặt anh ta cũng sáng. Anh ta chắp tay chào khắp lượt.',
    '“Các vị đừng sợ. Đây mới là tia dò đường. Nó chạm vào ai thì chính là người ấy. Phiền các vị lui ra xa tôi một chút.”',
    'Mọi người lui ra. Anh ta nhắm mắt, ngửa mặt lên.',
    'Tia sét chỉ to bằng sợi chỉ, màu tím nhạt. Nó chui qua mui đò, đi vòng qua anh ta một cách rất lễ phép, và đậu xuống con dao bổ cau của bà Tám.'],
  noi:[
    {can:['rang','sach'],nhan:'“Bà ấy mọc răng.”',chu:[
      'Bạn nói. Thầy Khải quay ngoắt sang bà Tám. “Bà há miệng ra!”',
      '“Việc gì tôi phải há?”',
      '“*Bốn, già thì mọc răng*,” thầy Khải lắp bắp. Quyển sách rơi khỏi tay thầy.']},
    {can:['la'],nhan:'“Lá trầu trong tay bà ấy tươi lại.”',chu:[
      'Bạn nói. Mọi người nhìn xuống cái thúng. Trầu trong thúng xanh um, có mấy lá đã bò tua ra ngoài miệng thúng, bám lên cột đò.',
      '“Thảo nào tối nay đắt hàng,” thằng Rạm nói.']},
    {can:['lo'],nhan:'“Cái lỗ trên trời ở ngay trên bếp.”',chu:[
      'Bạn nói. Nhẫn gật đầu. Không ai bảo ai, mọi người cùng nhìn lên, rồi nhìn thẳng xuống, và ở cuối đường nhìn ấy là bà Tám đang thổi con dao cho nguội.']},
    {can:['lai'],nhan:'“Bà lái bảo sét không đánh nhầm người.”',chu:[
      'Bạn nói. “Ừ,” bà Khứu nói vọng vào từ đuôi lái. “Không nhầm đâu. Tôi cũng tiếc.”']},
    {can:[],nhan:'Không nói gì',chu:[
      'Không ai nói gì. Tiếng con dao bổ cau vẫn còn kêu ong ong.']}
  ],
  sau:[
    'Lý Trường Phong mở mắt.',
    'Anh ta nhìn con dao. Anh ta nhìn bà già. Bạn chưa bao giờ thấy một khuôn mặt đang như thế mà lại thành ra như thế.',
    '“Bà tu môn phái nào?” anh ta hỏi, rất khẽ.',
    '“Tu cái gì? Tôi bán trầu.”',
    '“Bà… bà có tích đức gì không? Bà có từng cứu ai không?”',
    'Bà Tám nghĩ. “Năm Thìn tôi cho cái Hến vay ba quan. Có lấy lãi.”',
    '“Bà ấy cân điêu!” Lý Trường Phong quay sang mọi người, giọng vỡ ra. “*Bà ấy cân điêu!*”',
    'Không ai cãi.',
    '“Tôi có đặt đâu!” bà Tám cũng gắt lên, vì bắt đầu sợ. “Ai đặt thì người ấy nhận. Tôi chỉ sang sông đòi nợ.”',
    'Trên mui đò có tiếng gì rất nặng trở mình.',
    'Lúc ấy Mơ nói tới cái thúng. Chị nói mà không dám nhìn bà. Không ai phản đối, và cũng không ai đứng dậy đi lấy thúng.',
    'Bà Tám nhìn khắp lượt, từng người một. Bà nhìn cái bụng Mơ lâu hơn cả, vì ngồi chợ bốn mươi hai năm thì ba tháng bà cũng trông ra.',
    '“Được rồi,” bà nói. “Tôi xuống. Nhưng trả lại tôi ba đồng tiền đò.”']
};

export const NOI_DUNG_SET=Object.freeze({
  hoi:'Dây thúng dài mười một trượng. Bạn ở đâu?',
  cho:{
    thung:{nhan:'Xuống thúng với bà',chu:[
      ['Tiếng thứ nhất','Thúng xoay tròn. Bà Tám ngồi thu lu, ôm cái bình vôi. “Mày xuống đây làm gì? Tao không có tiền thuê mày đâu.” Bạn chưa kịp đáp thì trời mở ra. Thứ ánh sáng ấy không giống sáng, nó giống như mọi thứ khác bị tắt đi. Nó đi qua đỉnh đầu bà, và bà *nấc* một cái. Tóc bà dựng đứng. “Tiên sư nó,” bà nói.'],
      ['Tiếng thứ hai','Từ mũi đò có người gào: “Đừng nín! Bà *thở ra*! Thở ra!” “Thở ra thì lấy đâu mà thở vào!” bà gào lại. “Kệ nó! Nó tự vào!” Bà thở ra. Sét xuống. Bạn đang nắm tay bà nên bạn biết: có một thứ rất lớn đi vào cánh tay bà, tìm chỗ để phá, chạy quanh một vòng, và không thấy có cửa nào đóng cả. Nó ra ở gan bàn chân. Nước dưới thúng sôi lên một vòng tròn.'],
      ['Tiếng thứ ba','Trước tiếng thứ ba có một lúc rất im. Bà Tám nhìn sang bờ bên kia, đen kịt. “Mười hai quan,” bà nói. “Mà nó là em tao, mày ạ. Ba mươi năm không gặp. Tao cứ bảo là tại tiền đò.” Bà siết tay bạn, tay bà xương xẩu, dính vôi. Rồi trời đánh xuống hết những gì còn lại.']]},
    day:{nhan:'Giữ đầu dây ở mạn đò',chu:[
      ['Tiếng thứ nhất','Bạn, Đậu với thằng Rạm nắm dây. Thúng trôi ra, nhỏ đi, chỉ còn đốm lửa của mồi rơm bà cầm. Tiếng sét thứ nhất làm sợi dây căng bật lên như dây đàn, ba người ngã chồng lên nhau. Không ai buông. Đậu nằm dưới cùng, nói qua kẽ răng: “Tôi sắp có con đấy. Tôi vừa mới biết đấy.”'],
      ['Tiếng thứ hai','Dây nóng lên. Bạn ngửi thấy mùi gai cháy và một lúc sau mới hiểu là mùi tay mình. Mơ chạy ra. Chị múc nước sông dội lên dây, lên tay các người, dội hết gàu này tới gàu khác, vừa dội vừa khóc: “Cháu xin lỗi bà. Cháu xin lỗi bà.” Ngoài kia trong ánh chớp bạn thấy cái thúng, và một bà già đang cãi nhau với trời.'],
      ['Tiếng thứ ba','Tới tiếng thứ ba thì thầy Khải cũng có mặt trong hàng, không biết từ lúc nào, kính văng đâu mất. Bà Khứu bỏ lái, tới nắm cuối dây, chân đạp vào cột. Sét xuống. Sợi dây sáng rực suốt mười một trượng, từ đầu này tới đầu kia, và trong một nháy mắt tất cả những người đang cầm nó đều nhìn thấy cùng một thứ. Về sau hỏi nhau là thấy gì thì ai cũng bảo: một cái bến, lúc sáng sớm, chưa mở hàng.']]},
    phong:{nhan:'Đứng cạnh Lý Trường Phong',chu:[
      ['Tiếng thứ nhất','Anh ta ngồi bệt ở mũi, hai tay buông trên cái áo trắng. Sét xuống. Anh ta không ngẩng đầu. “Sai rồi,” anh ta lẩm bẩm. “Bà ấy nín thở. Nín thở là chết.” Im một lúc. “Kệ bà ấy.” Lại im. “*Trời ơi, bà ấy đang nín thở!*” Rồi anh ta đứng bật dậy, và bắt đầu gào.'],
      ['Tiếng thứ hai','“Thở ra! Thả vai xuống! Đừng ôm cái bình ấy! *Bà bỏ cái bình xuống!*” Bà Tám gào lại điều gì đấy về giá cái bình. Sét xuống. “Lưng! Thẳng lưng!” Anh ta giậm chân, bứt tóc, mặt giàn giụa. “Sai bét! Ba trăm bảy mươi cách, có cách nào như thế đâu!” Rồi giọng anh ta tắt ngang, vì ở ngoài kia cái dáng nhỏ xíu ấy vẫn ngồi, và tia sét đi qua bà như nước đi qua rổ. “… Sao lại được?” Lý Trường Phong nói.'],
      ['Tiếng thứ ba','Anh ta không gào nữa. Anh ta cởi áo trắng ra, bạn không hiểu để làm gì, rồi bạn thấy anh ta buộc nó lên đầu kiếm, giơ cao, vẫy. Như người ta đứng trên bờ vẫy cho đò biết lối về. “Bà nhìn đây này!” anh ta gọi. “Bà đừng nhìn lên trời! Nhìn vào đây! *Còn một tiếng nữa thôi!*”']]},
    noc:{nhan:'Trèo lên mui với Nhẫn',chu:[
      ['Tiếng thứ nhất','Từ trên mui nhìn rõ hơn cả. Đốm lửa nhỏ giữa mặt sông đen, và ở trên, cái lỗ không có sao từ từ mở. Khi sét xuống, cả quãng sông hiện ra trắng toát tới tận hai bờ, thấy cả một con cò đang ngủ một chân. Rồi tối. Rồi quả chuông, đặt giữa bạn và Nhẫn, thở ra một hơi rất nhỏ.'],
      ['Tiếng thứ hai','Nhẫn ôm lấy quả chuông. Lần này nó rung mạnh tới nỗi răng cô đập vào nhau. “Nó muốn kêu,” cô nói. “Nó muốn kêu mà nó không biết làm thế nào.” Sét xuống. Ở mạn đò dưới kia người ta hét, dội nước, ngã. Có người đứng ở mũi gào vào mặt trời như người dạy chèo thuyền.'],
      ['Tiếng thứ ba','Trước tiếng thứ ba, Nhẫn làm một việc. Cô nhấc bổng quả chuông mà lúc chập tối hai người mới khiêng nổi, giơ nó lên khỏi đầu. Sét không đánh vào nó. Sét đánh xuống cái thúng, đúng một người, không nhầm. Nhưng tiếng sấm thì chui vào lòng chuông. Và quả chuông câm kêu.']]}
  }
});

export const SAU_SET=[
  'Trời sáng dần từ phía bờ bên kia.',
  'Họ kéo thúng về. Trong thúng, bà Tám đang ngủ, ngáy, miệng há. Bà có đủ ba mươi hai cái răng. Tóc bà đen lại đúng một lọn, ở bên trái. Người bà ở cách đáy thúng chừng hai đốt ngón tay.',
  'Bà Khứu đếm người, đếm thúng, rồi nhìn lên cái lỗ cháy tròn to bằng cái nong trên cánh buồm.',
  '“Rẻ hơn lần trước,” bà nói.'
];

export const BEN={hoi:'Đò cập bến Thượng. Bạn xuống cùng ai?',cho:{
  tam:{nhan:'Bà Tám',chu:[
    'Bà Tám đi trên bùn mà dép không dính bùn. Bà chưa để ý. Bà đang bực vì ngủ quên, sợ thằng Rạm bán mất mớ cau.',
    'Lý Trường Phong bảo với bà rằng bây giờ bà có thể bay lên trời. “Bay thì bay lúc nào chẳng được,” bà nói. “Nhà nó ở cuối ngõ này.”',
    'Ngõ sâu, hai bên rào dâm bụt. Trước cái nhà cuối cùng có một bà già khác đang quét sân, giống bà như đúc, trừ cái lọn tóc.',
    'Hai bà nhìn nhau. Bà kia buông chổi.',
    '“Mười hai quan,” bà Tám nói. Rồi bà ngồi xuống bậc cửa, và vì bà không quen nên phải ngồi hai lần mới chạm được xuống bậc.']},
  phong:{nhan:'Lý Trường Phong',chu:[
    'Anh ta gấp cái áo trắng. Nó sém mất một ống tay. Anh ta gấp rất cẩn thận, rồi không biết cất vào đâu.',
    '“Tôi gào có đúng không?” anh ta hỏi bạn. “Lúc tôi bảo bà ấy thả vai. Bà ấy có thả không?”',
    'Trên bến có hàng bánh cuốn vừa mở. Khói bay ngang mặt anh ta. Anh ta đứng lại. Bạn thấy yết hầu anh ta chạy lên chạy xuống.',
    '“Sáu mươi năm rồi tôi không ăn,” anh ta nói. “Ăn vào thì phải gột lại từ đầu.”',
    'Anh ta ngồi xuống ghế, gọi hai đĩa. Đĩa thứ hai anh ta đẩy sang cho bạn. Ăn được nửa chừng, anh ta bật cười thành tiếng, một mình, mồm đầy bánh: “*Tôi có đặt đâu!*” Rồi anh ta lại ăn. Bạn không rõ là anh ta sắp vui hay sắp khóc, và có vẻ anh ta cũng đang chờ xem.']},
  nhan:{nhan:'Nhẫn và quả chuông',chu:[
    'Nhẫn bảo bạn gõ đi, cô không dám.',
    'Bạn gõ. Quả chuông kêu. Tiếng nó rè, chói, có đuôi gắt lên, y như có người đang mắng ai cân thiếu.',
    'Trên bến, ba người đang gánh hàng giật mình đứng nghiêm lại.',
    '“Nghe kinh quá,” Nhẫn nói, mặt đỏ bừng. Cô gõ thêm cái nữa. Rồi cái nữa. “Trời ơi, nghe kinh quá!”',
    'Cô không vứt nó xuống sông. Cô vác nó lên vai, một mình, đi thẳng về phía làng Trà, vừa đi vừa gõ, để cho thầy cô nghe thấy từ xa.']},
  khai:{nhan:'Thầy Khải',chu:[
    'Thầy Khải ngồi trên hòm sách, tay quấn giẻ, mò tìm quyển sách đêm qua. Tìm được rồi, thầy lật tới chỗ *Người sắp độ kiếp có bốn dấu*.',
    'Trước đoạn ấy có một chương dài, bốn mươi trang, luận về tư cách của người xứng đáng độ kiếp. Thầy đọc lại chương ấy, vừa đọc vừa cắn môi. Đọc xong thầy nhìn ra bến, chỗ hai bà già đang to tiếng về tiền lãi.',
    '“Về lý,” thầy nói, rồi không nói tiếp.',
    'Thầy mượn bạn con dao, rọc bốn mươi trang ấy ra. Giấy tốt, thầy không nỡ vứt. Thầy chia cho hàng bánh cuốn gói bánh.']},
  lon:{nhan:'Vợ chồng Đậu Mơ và con lợn',chu:[
    'Lúc tiếng sét thứ hai, con lợn đã húc vỡ rọ, nhảy xuống sông, bơi ra chỗ cái thúng. Không ai để ý. Bây giờ nó ngồi trên bến. Nó ngồi thẳng, hai chân trước chụm lại, và nhìn từng người đi qua bằng con mắt rất hiểu chuyện.',
    '“Bán được không?” Mơ hỏi nhỏ.',
    '“Bán thế nào được,” Đậu nói. “Em nhìn mắt nó kìa.”',
    '“Thế nuôi?”',
    '“Nuôi thì phải mời nó ngồi mâm trên.”',
    'Hai sào ruộng đứng dậy, phủi mông, đi trước dẫn đường. Họ đi theo. Đậu một tay xách cái rọ vỡ, tay kia đỡ lưng vợ, dù mới có ba tháng, chưa cần đỡ.']},
  khuu:{nhan:'Ở lại với bà lái',chu:[
    'Khách xuống hết. Bà Khứu ngồi khâu buồm. Bạn cầm hộ bà đầu chỉ.',
    '“Đấy,” bà nói. “Ông sư, thằng ăn cắp trâu, bà bán trầu. Mày có thấy ba người ấy giống nhau chỗ nào không?”',
    'Bạn nghĩ, rồi lắc đầu.',
    '“Tao cũng không.” Bà cắn đứt sợi chỉ. “Tối nay lại có chuyến. Muốn thì ở lại, tao không lấy tiền. Nhưng tát nước.”']}
}};

export const HET='Tối mai đò lại chạy.';
