// Độ 渡 — chuyến đò đêm. Nội dung tĩnh, độc lập DOM.
// Bốn chặng đầu: năm chỗ trên đò có chuyện cùng lúc, bạn chỉ ở được một chỗ.
// them: một cử chỉ nhỏ, không tốn thời gian, có thể bỏ qua.
// vong: tiếng từ các chỗ khác vọng tới, để người chơi biết tên và biết mình đang bỏ lỡ.
// biet: điều bạn đã thấy hoặc nghe. Nó mở ra điều bạn CÓ THỂ nói về sau; nói hay không là việc của bạn.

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
    '“Thúng ngồi được ba người,” bà Khứu nói. “Khách thì khách trả tiền rồi.”'],biet:'thung'},
  noc:{chu:[
    'Lên mui phải trèo một cái thang ba bậc. Trên ấy đã có người, một cô gái chừng hai mươi, tay chân đầy sẹo bỏng nhỏ. Cô đang lôi lên theo một cái bị gai, lôi từng nấc, nặng tới mức thang kêu răng rắc.'],
   them:{nhan:'Đỡ cái bị hộ cô',chu:[
    'Nặng khủng khiếp. Vật ở bên trong tròn, lạnh, và khi va vào thành mui thì phát ra một tiếng *cộc*, cụt lủn.',
    '“Cảm ơn,” cô nói. “Nó là cái chuông.”',
    'Rồi như thấy cần phải nói cho hết: “Nó bị câm.”'],biet:'chuong'}}
},vong:[
  ['khoang','Trong khoang có đôi vợ chồng trẻ, chồng là Đậu, vợ là Mơ, tranh nhau chỗ ngồi cạnh con lợn.'],
  ['bep','Phía bếp, bà hàng trầu mà người ta gọi là bà Tám đang kêu đắt.'],
  ['noc','Trên mui có vật gì nặng kêu một tiếng *cộc*.']]},
{ten:'Khuất bờ',gio:'Canh hai',canh:{
  mui:{chu:[
    'Người áo xanh tên Lý Trường Phong. Anh ta mời bạn ngồi, phủi hộ chỗ ngồi, hỏi bạn có người nhà trên đò không. Bạn đáp không. Anh ta có vẻ nhẹ người.',
    '“Vậy tôi nói thật. Tôi bảy mươi tám tuổi. Tôi thuộc ba trăm bảy mươi cách thở. Tôi đã đứng trước cửa ấy ba mươi năm. Chiều nay, vừa ra tới bến, tôi thấy tóc gáy dựng lên.” Anh ta chìa tay cho bạn xem, lông tay cũng đang dựng. “Đêm nay tôi độ kiếp.”',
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
},vong:[
  ['mui','Ngoài mũi, người áo xanh tên Phong đang nói cho ai nghe rằng đêm nay anh ta độ kiếp.'],
  ['bep','Bà Tám ôm má, chửi thằng Rạm, cháu bà lái.'],
  ['khoang','Ông đồ Khải trong khoang đọc to một câu, có hai chữ *mười trượng*.']]},
{ten:'Sương xuống',gio:'Canh ba',canh:{
  mui:{chu:[
    'Lý Trường Phong thay áo. Anh ta có mang theo một cái áo trắng, gấp trong lụa, ba mươi năm nay năm nào cũng đem ra phơi. Trên đò không có chỗ kín nên bạn phải căng hộ anh ta cái chăn.',
    '“Thầy tôi hồi ấy mặc áo thường mà độ kiếp,” anh ta nói từ sau tấm chăn. “Cháy hết. Thành tiên rồi mà trần như nhộng, mấy sư thúc phải nhìn đi chỗ khác. Tôi rút kinh nghiệm.”',
    'Anh ta bước ra. Phải nói là đẹp. Sương trắng, áo trắng, nước đen.',
    '“Sáu mươi năm,” anh ta nói, giọng khác hẳn. “Tôi không ăn cơm sáu mươi năm rồi. Mẹ tôi mất tôi đang bế quan. Ba trăm bảy mươi cách thở, tôi thuộc cả. Bạn có hiểu không, *đêm nay tôi biết mình không nhầm*.”'],biet:'phong'},
  khoang:{chu:[
    'Con lợn không chịu nằm yên. Nó húc đầu vào nan rọ, lúc nào cũng húc về một phía, phía bếp.',
    'Thầy Khải đọc sách cho hai vợ chồng nghe, giọng thì thầm vì trong lòng sợ.',
    '“Người sắp độ kiếp có bốn dấu. Một, quanh mình đồ sắt tự kêu. Hai, vật khô héo ở trong tay thì tươi lại. Ba, muông thú muốn đến gần. Bốn, *trong lòng đã biết trước*.”',
    '“Anh áo xanh ngoài kia biết trước đấy ạ,” Mơ nói. “Anh ấy bảo với cả đò rồi.”',
    '“Còn ba dấu kia thì sao?” Đậu hỏi. Thầy Khải lật tới lật lui, không thấy sách dặn là phải đủ cả bốn.',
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
    '“Nó thì qua. Ông sư thì không. Ông sư ngồi thẳng, mím môi, không kêu một tiếng, đẹp như tượng. Thằng trâu thì nó gào, nó chửi, chửi từ ông trời trở xuống, chửi không kịp thở vào.” Bà nghe ngóng tiếng nước. “Tôi nghĩ mãi đấy. Tôi có nghĩ ra cái gì đâu.”'],biet:'lai'},
  noc:{chu:[
    'Trên mui sương chỉ tới ngang lưng. Bạn và Nhẫn ngồi trong sương mà đầu ở ngoài, thấy sao.',
    'Có một chỗ không có sao. Nó tròn, ở ngay trên đầu, và nó đi theo đò.',
    '“Chỗ kia đang nhìn cái gì ấy nhỉ,” Nhẫn nói.',
    'Bạn ngắm thử, thẳng từ cái lỗ đen ấy xuống. Không phải mũi đò. Nó ở quãng giữa đò, hơi lui về phía sau, chỗ có ánh lửa bếp hắt lên sương.'],biet:'lo'}
},vong:[
  ['khoang','Ông đồ trong khoang đang đọc sách, giọng thì thào: “… *đồ sắt tự kêu* …”'],
  ['noc','Cô Nhẫn trên mui hỏi vọng xuống, có ai thấy trời bị thủng một lỗ không.'],
  ['lai','Đằng lái, bà Khứu kể chuyện một ông sư. Bà kể nhỏ quá, sương nuốt mất đoạn sau.']]},
{ten:'Im gió',gio:'Nửa đêm',canh:{
  mui:{chu:[
    'Lý Trường Phong thở một bài thở dài, một trong ba trăm bảy mươi cách anh ta biết. Thở xong thì tập lời cuối.',
    '“Nếu không qua được thì cũng phải nói một câu gì chứ,” anh ta bảo. “Tôi có hai câu. Bạn nghe hộ. Câu thứ nhất: *Trăng rơi đáy nước, nước chẳng giữ trăng.* Câu thứ hai: *Con về đây, thầy ạ.*”'],
   them:{nhan:'Bảo anh ta chọn câu thứ hai',chu:[
    '“Tôi cũng nghĩ thế,” anh ta nói sau một lúc. “Nhưng câu thứ nhất tôi viết mất mười năm.”']},biet:'phong'},
  khoang:{chu:[
    'Họ đã bàn xong. Mơ nói, vì hai người đàn ông không ai chịu nói.',
    '“Đằng sau có cái thúng, ba người ngồi còn rộng. Mời anh ấy xuống đấy, buộc dây dài, thả ra xa. Sét đánh anh ấy, không đánh mình. Anh ấy tu giỏi thế thì ngồi thúng cũng được chứ sao.”',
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
    '“Trong kia người ta bàn nhau rồi,” bà nói. “Lần nào chả bàn. Tôi thì tôi cho mượn thúng, nhưng phải trả lại đấy. Thúng ngồi được ba người, hai quan chứ ít à.”'],
   them:{nhan:'Buộc hộ bà một nút',chu:['Bà giật thử nút của bạn, tháo ra, buộc lại. “Nút của mày giữ được con vịt,” bà nói, không có ý chê.']},biet:'thung'},
  noc:{chu:[
    'Nhẫn đã lôi quả chuông ra khỏi bị, đặt lên mép mui. Bên dưới là nước đen.',
    '“Đây chắc là giữa sông rồi,” cô nói.',
    'Cô không đẩy. Cô ngồi đấy, một tay đặt trên lưng chuông như người ta đặt tay lên lưng con trâu trước khi dắt ra chợ.',
    'Rồi quả chuông tự rung. Không thành tiếng, chỉ rung, từ dưới lòng bàn tay cô chạy lên tận vai. Cô rụt tay lại, nhìn bạn. Toàn bộ đinh sắt trên mui đò đang kêu ri ri như dế. Kêu to nhất là đinh ở phía trên bếp.'],biet:'dinh'}
},vong:[
  ['khoang','Trong khoang người ta bàn chuyện cái thúng, thấy có người ngoài thì thôi.'],
  ['bep','“Mày nói láo tao à?” Tiếng bà Tám ở bếp. Rồi im.'],
  ['mui','Ngoài mũi có người đang ngâm thơ, ngâm đi ngâm lại đúng một câu.']]}
]);

// Từ đây ai cũng dồn vào khoang. can: phải đã biết điều ấy thì mới có câu ấy để nói.
export const VO_LE={
  ten:'Tia thứ nhất',gio:'Quá nửa đêm',
  mo:[
    'Có tiếng *tách*, nhỏ như người ta bẻ que diêm.',
    'Mọi người đổ cả vào khoang: hai vợ chồng Đậu Mơ với con lợn, ông đồ Khải, cô Nhẫn thợ đúc chuông, thằng Rạm, bà Tám hàng trầu ôm cái thúng. Lý Trường Phong đứng giữa, áo trắng sáng lên, mặt anh ta cũng sáng. Anh ta chắp tay chào khắp lượt.',
    '“Các vị đừng sợ. Đây mới là tia dò đường. Nó chạm vào ai thì chính là người ấy. Phiền các vị lui ra xa tôi một chút.”',
    'Mọi người lui ra. Anh ta nhắm mắt, ngửa mặt lên.',
    'Tia sét chỉ to bằng sợi chỉ, màu tím nhạt. Nó chui qua mui đò, đi vòng qua anh ta một cách rất lễ phép, và đậu xuống con dao bổ cau trong tay bà Tám.'],
  noi:[
    {id:'rang',can:['rang'],nhan:'“Bà ấy đang mọc răng.”',chu:[
      'Thầy Khải quay ngoắt sang bà Tám. “Bà há miệng ra!”',
      '“Việc gì tôi phải há?” bà nói, nhưng lúc nói thì ai cũng trông thấy.',
      '“Sách không có điều ấy,” thầy Khải lắp bắp, lật như người tìm chỗ thủng.']},
    {id:'la',can:['la'],nhan:'“Lá trầu trong tay bà ấy tươi lại.”',chu:[
      'Mọi người nhìn xuống cái thúng. Trầu trong thúng xanh um, có mấy lá đã bò tua ra ngoài miệng thúng, bám lên cột đò.',
      '“Thảo nào tối nay đắt hàng,” thằng Rạm nói.']},
    {id:'lo',can:['lo'],nhan:'“Cái lỗ trên trời ở ngay trên bếp.”',chu:[
      'Nhẫn gật đầu. Không ai bảo ai, mọi người cùng nhìn lên, rồi nhìn thẳng xuống, và ở cuối đường nhìn ấy là bà Tám đang thổi con dao cho nguội.']},
    {id:'ca',can:['ca'],nhan:'“Cá bám theo đò từ canh hai. Chúng nó bu ngay dưới bếp.”',chu:[
      '“Tôi cũng thấy,” bà Khứu nói vọng vào. “Tôi tưởng chúng nó thích mùi vôi.”']},
    {id:'dinh',can:['dinh'],nhan:'“Đinh trên mui kêu to nhất là ở chỗ bà ấy ngồi.”',chu:[
      'Im để nghe thử thì đúng thế. Bà Tám đi một bước, tiếng ri ri đi theo một bước.']},
    {id:'im',can:[],nhan:'Không nói gì',chu:['Tiếng con dao bổ cau vẫn còn kêu ong ong.']}
  ],
  thoi:'Không nói thêm',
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
    'Anh ta ngồi bệt xuống mũi đò, không nói nữa. Trên mui có tiếng gì rất nặng trở mình.']
};

export const BAN={
  mo:['Mơ nói tới cái thúng buộc ở đuôi lái. Thả bà ra xa, dây dài mười một trượng, sét đánh ở ngoài ấy thì đò không việc gì. Chị nói mà không dám nhìn bà. Không ai phản đối, và cũng không ai đứng dậy.'],
  cho:{
    lay:{nhan:'Đứng dậy đi lấy thúng',chu:[
      'Ai cũng thấy là bạn đứng dậy. Bạn nghe được tiếng họ thở ra.',
      '“Ừ,” bà Tám nói với bạn. “Phải có người đi lấy chứ.” Bà không có ý trách, và như thế thì khó nghe hơn.',
      'Bà nhìn cái bụng Mơ, vì ngồi chợ bốn mươi hai năm thì ba tháng bà cũng trông ra.',
      '“Tôi xuống. Nhưng trả lại tôi ba đồng tiền đò.”']},
    ngoi:{nhan:'Ngồi yên',chu:[
      'Bà Tám nhìn khắp lượt, từng người một, cả bạn. Mỗi người nhìn đi một chỗ. Bà nhìn cái bụng Mơ lâu hơn cả, vì ngồi chợ bốn mươi hai năm thì ba tháng bà cũng trông ra.',
      '“Được rồi,” bà nói. “Tôi xuống. Nhưng trả lại tôi ba đồng tiền đò.”',
      'Bà tự đi lấy thúng.']},
    dao:{can:['thung'],nhan:'“Cho vợ chồng Mơ với thằng Rạm xuống thúng. Bà ấy ở lại đây.”',chu:[
      'Im một lúc, cho tới khi mọi người hiểu xong.',
      '“Thế còn chúng ta?” thầy Khải hỏi.',
      '“Thế còn cái đò của tôi?” bà Khứu hỏi.',
      'Hai câu ấy không ai trả lời. Đậu đã bế thốc vợ lên. Thằng Rạm không chịu xuống, bà Khứu cầm cổ áo nó nhấc qua mạn, y như nhấc con mèo.',
      'Bà Tám nhìn bạn. “Mày có họ hàng gì với tao không?” bà hỏi. “Hay là mày muốn vay tiền?”']}
  }
};

// Dây thả dần. Đây là câu nói cuối cùng còn tới được tai bà.
export const CAU={
  mo:['Dây thả dần. Thúng ra được năm trượng. Bà Tám ngồi thẳng lưng, hai tay ôm bình vôi, môi mím chặt.'],
  cho:{
    phong:{can:['phong'],nhan:'Quay sang Lý Trường Phong',chu:[
      '“Anh biết cách thở,” bạn nói. “Bà ấy không biết.”',
      'Anh ta không ngẩng lên. “Ba trăm bảy mươi cách,” anh ta nói. “Tôi học ba trăm bảy mươi cách.”',
      'Rồi anh ta nhìn ra chỗ cái thúng. “Trời ơi,” anh ta nói. “Bà ấy đang *nín*.”']},
    chui:{can:['lai'],nhan:'Gọi với ra chuyện thằng ăn cắp trâu',chu:[
      '“Bà Tám ơi! Thằng ăn cắp trâu hồi trước nó chửi đấy! Nó chửi nên nó sống!”',
      '“Tao chửi ai?” tiếng bà vọng lại.',
      '“Chửi trời ấy!”',
      'Bà nghĩ. Từ ngoài ấy không thấy mặt, nhưng cái dáng thì thấy là đang nghĩ. “Thế có mất tiền không?”']},
    doi:{can:['dau'],nhan:'Đòi bà trả lại một đồng tiền trầu',chu:[
      '“Bà Tám! Miếng trầu hồi nãy bà tính điêu! Trả đây một đồng!”',
      'Cái dáng nhỏ ngoài kia đứng phắt dậy trong thúng. “*Đứa nào? Đứa nào bảo tao điêu?*”',
      'Rồi bà bắt đầu chửi. Bạn đã ngồi cạnh bà hồi canh hai, bạn biết là ít ra cũng phải nửa tuần hương.']},
    im:{nhan:'Không gọi',chu:['Thúng ra bảy trượng, chín trượng. Giờ có muốn gọi thì phải gào.']}
  }
};

// Ba tiếng sét. Tiếng thứ hai và thứ ba có bản khác nhau tùy bà có được dặn hay không.
export const NOI_DUNG_SET=Object.freeze({
  hoi:'Dây thúng dài mười một trượng. Bạn ở đâu?',
  ten:['Tiếng thứ nhất','Tiếng thứ hai','Tiếng thứ ba'],
  cho:{
    thung:{nhan:'Xuống thúng với bà',chu:[
      'Bạn nhảy xuống nước, lần theo dây mà ra, trèo vào. Thúng xoay tròn. Bà Tám ngồi thu lu, ôm cái bình vôi. “Mày xuống đây làm gì? Tao không có tiền thuê mày đâu.” Bạn chưa kịp đáp thì trời mở ra. Thứ ánh sáng ấy không giống sáng, nó giống như mọi thứ khác bị tắt đi. Nó đi qua đỉnh đầu bà, và bà *nấc* một cái. Tóc bà dựng đứng. “Tiên sư nó,” bà nói.',
      {phong:'Từ mũi đò có người gào: “Đừng nín! Bà *thở ra*! Thở ra!” “Thở ra thì lấy đâu mà thở vào!” bà gào lại. “Kệ nó! Nó tự vào!” Bà thở ra. Sét xuống. Bạn đang nắm tay bà nên bạn biết: có một thứ rất lớn đi vào cánh tay bà, tìm chỗ để phá, chạy quanh một vòng, và không thấy có cửa nào đóng cả. Nó ra ở gan bàn chân. Nước dưới thúng sôi lên một vòng tròn.',
       chui:'Bà đứng hẳn dậy, chống nạnh, giữa một cái thúng đang quay. Bà chửi. Bạn chưa từng nghe ai chửi như thế. Bà chửi có vần, có lớp, từ giá củi lên tới thuế chợ, từ thuế chợ lên tới Ngọc Hoàng, và không có chỗ nào ngắt cho bà lấy hơi. Sét xuống giữa câu. Bạn đang nắm tay bà nên bạn biết: có một thứ rất lớn đi vào cánh tay bà, tìm chỗ để phá, mà cửa nào cũng đang mở toang vì bận chửi. Nó ra ở gan bàn chân. “Tao nói chưa xong!” bà quát theo.',
       chet:'Bà mím môi. Mặt bà tím lại, gân cổ nổi lên. Bạn thấy bà đang cố làm một việc gì ở trong người, cố lắm, như người ngồi đè lên nắp hòm. Bạn không biết đấy là đúng hay sai. Bạn bảo: “Bà ơi, bà có sao không?” Bà lắc đầu, không dám mở miệng. Sét xuống. Bạn nắm tay bà nên bạn biết: có một thứ rất lớn đi vào cánh tay bà, và ở trong ấy cửa nào cũng đóng chặt.'},
      {song:'Trước tiếng thứ ba có một lúc rất im. Bà Tám nhìn sang bờ bên kia, đen kịt. “Mười hai quan,” bà nói. “Mà nó là em tao, mày ạ. Ba mươi năm không gặp. Tao cứ bảo là tại tiền đò.” Bà siết tay bạn, tay bà xương xẩu, dính vôi. Rồi trời đánh xuống hết những gì còn lại.',
       chet:'Trước tiếng thứ ba có một lúc rất im. Bà mở miệng ra, vì không nín được nữa. “Mười hai quan,” bà nói, hụt hơi. “Ở cuối ngõ. Mày bảo với nó là…” Tay bà xương xẩu, dính vôi, đang nắm tay bạn. Trời không đợi. Lúc bạn nhìn thấy được trở lại thì tay bạn vẫn nắm như thế, trên không.'}]},
    day:{nhan:'Giữ đầu dây ở mạn đò',chu:[
      'Bạn, Đậu với thằng Rạm nắm dây. Thúng trôi ra, nhỏ đi, chỉ còn đốm lửa của mồi rơm bà cầm. Tiếng sét thứ nhất làm sợi dây căng bật lên như dây đàn, ba người ngã chồng lên nhau. Không ai buông. Đậu nằm dưới cùng, nói qua kẽ răng: “Tôi sắp có con đấy. Tôi vừa mới biết đấy.”',
      {phong:'Dây nóng lên. Bạn ngửi thấy mùi gai cháy và một lúc sau mới hiểu là mùi tay mình. Mơ chạy ra, múc nước sông dội lên dây, lên tay các người, hết gàu này tới gàu khác. Ở mũi đò, Lý Trường Phong đang gào như người dạy chèo thuyền: “Thở ra! Thở ra!” Trong ánh chớp bạn thấy cái thúng, và một bà già đang cãi lại anh ta.',
       chui:'Dây nóng lên. Bạn ngửi thấy mùi gai cháy và một lúc sau mới hiểu là mùi tay mình. Mơ chạy ra, múc nước sông dội lên dây, lên tay các người, hết gàu này tới gàu khác. Qua sợi dây bạn nghe được cả tiếng bà, rung rung, chửi không nghỉ. Sét xuống. Im. Rồi sợi dây lại rung lên, đúng chỗ bỏ dở.',
       chet:'Dây nóng lên. Bạn ngửi thấy mùi gai cháy và một lúc sau mới hiểu là mùi tay mình. Mơ chạy ra, múc nước sông dội lên dây, lên tay các người, hết gàu này tới gàu khác. Trong ánh chớp bạn thấy cái thúng và một bà già ngồi rất thẳng, đẹp như tượng. Đằng lái, bà Khứu kêu lên một tiếng gì đó. Dây căng ra, nặng thêm, nặng như có người ở đầu kia đang bám lấy.'},
      {song:'Tới tiếng thứ ba thì thầy Khải cũng có mặt trong hàng, không biết từ lúc nào, kính văng đâu mất. Bà Khứu bỏ lái, tới nắm cuối dây, chân đạp vào cột. Sét xuống. Sợi dây sáng rực suốt mười một trượng, từ đầu này tới đầu kia. Về sau mọi người đều nhận là lúc ấy có nghe thấy bà Tám nói sát bên tai mình. Bà bảo: “Giữ cho chắc, tao trả công.” Bà chưa trả ai.',
       chet:'Tới tiếng thứ ba thì thầy Khải cũng có mặt trong hàng, không biết từ lúc nào, kính văng đâu mất. Bà Khứu bỏ lái, tới nắm cuối dây, chân đạp vào cột. Sét xuống. Sợi dây sáng rực suốt mười một trượng. Rồi nó nhẹ bỗng. Cả năm người ngã ngửa ra sau, vì đang kéo mạnh quá.'}]},
    phong:{nhan:'Đứng cạnh Lý Trường Phong',chu:[
      {phong:'Anh ta đã đứng dậy, bám vào dây buồm, người chồm hẳn ra ngoài mũi. Sét xuống. “Nín!” anh ta kêu, như bị ai giẫm vào chân. “Bà ấy vẫn nín! Dạy nhau thì phải nói từ đầu, mà từ đầu là cái gì? Tôi học cái ấy năm mười tám tuổi!” Anh ta quay sang bạn, mắt trợn lên. “Từ đầu là cái gì?” Rồi anh ta tự nhớ ra, và bắt đầu gào.',
       chui:'Anh ta ngồi bệt ở mũi, hai tay buông trên cái áo trắng. Ngoài kia bà Tám đang chửi, chửi có vần. Sét xuống giữa một câu. Im. Rồi tiếng chửi lại nối vào, đúng chỗ bỏ dở. Lý Trường Phong từ từ ngẩng đầu lên. “Bà ấy đang thở ra,” anh ta nói. “Chửi thì phải thở ra. *Bà ấy thở ra từ nãy tới giờ!*” Anh ta đứng bật dậy, và bắt đầu gào theo.',
       chet:'Anh ta ngồi bệt ở mũi, hai tay buông trên cái áo trắng. Sét xuống. Anh ta không ngẩng đầu. “Sai rồi,” anh ta lẩm bẩm. “Bà ấy nín thở. Nín thở là chết.” Im một lúc. “Kệ bà ấy.” Bạn nhìn anh ta. Bạn không nói gì, chỉ nhìn. “*Trời ơi, thì nín thở là chết!*” anh ta kêu lên với bạn, như thể bạn vừa cãi. Rồi anh ta đứng bật dậy, và bắt đầu gào.'},
      '“Thở ra! Thả vai xuống! Đừng ôm cái bình ấy! *Bà bỏ cái bình xuống!*” Bà Tám gào lại điều gì đấy về giá cái bình. Sét xuống. “Lưng! Thẳng lưng!” Anh ta giậm chân, bứt tóc, mặt giàn giụa. “Sai bét! Ba trăm bảy mươi cách, có cách nào như thế đâu!” Rồi giọng anh ta tắt ngang, vì ở ngoài kia cái dáng nhỏ xíu ấy vẫn ngồi, và tia sét đi qua bà như nước đi qua rổ. “… Sao lại được?” Lý Trường Phong nói.',
      'Anh ta không gào nữa. Anh ta cởi áo trắng ra, bạn không hiểu để làm gì, rồi bạn thấy anh ta buộc nó lên đầu kiếm, giơ cao, vẫy. Như người ta đứng trên bờ vẫy cho đò biết lối về. “Bà nhìn đây này!” anh ta gọi. “Bà đừng nhìn lên trời! Nhìn vào đây! *Còn một tiếng nữa thôi!*”']},
    noc:{nhan:'Trèo lên mui với Nhẫn',chu:[
      'Từ trên mui nhìn rõ hơn cả. Nhẫn ngồi ôm quả chuông câm cô đúc, thứ hai người khiêng mới nổi. Đốm lửa nhỏ giữa mặt sông đen, và ở trên, cái lỗ không có sao từ từ mở. Khi sét xuống, cả quãng sông hiện ra trắng toát tới tận hai bờ, thấy cả một con cò đang ngủ một chân. Rồi tối. Rồi quả chuông thở ra một hơi rất nhỏ.',
      {phong:'Lần này chuông rung mạnh tới nỗi răng cô đập vào nhau. “Nó muốn kêu,” cô nói. “Nó muốn kêu mà nó không biết làm thế nào.” Sét xuống. Ở mạn đò dưới kia người ta hét, dội nước, ngã. Có người đứng ở mũi gào ra ngoài sông: “Thở ra! Thở ra!” Nhẫn cúi xuống nhìn quả chuông, và cô cũng thở ra.',
       chui:'Lần này chuông rung mạnh tới nỗi răng cô đập vào nhau. “Nó muốn kêu,” cô nói. “Nó muốn kêu mà nó không biết làm thế nào.” Sét xuống. Ở ngoài kia bà Tám chửi, tiếng chửi chạy trên mặt nước, đập vào bờ, dội lại, thành hai bà Tám chửi nhau. Lòng chuông ong ong theo từng câu. Nhẫn ghé tai vào, mặt đỏ lên.',
       chet:'Lần này chuông rung mạnh tới nỗi răng cô đập vào nhau. “Nó muốn kêu,” cô nói. “Nó muốn kêu mà nó không biết làm thế nào.” Sét xuống. Từ trên cao trông rõ lắm: bà già ngồi trong thúng, lưng thẳng, không động đậy, không một tiếng. Nhẫn đưa tay lên cổ mình, như người bị nghẹn.'},
      {song:'Trước tiếng thứ ba, Nhẫn làm một việc. Cô nhấc bổng quả chuông lên khỏi đầu, một mình. Sét không đánh vào nó. Sét đánh xuống cái thúng, đúng một người, không nhầm. Nhưng tiếng sấm thì chui vào lòng chuông. Và quả chuông câm kêu.',
       chet:'Trước tiếng thứ ba, Nhẫn làm một việc. Cô nhấc bổng quả chuông lên khỏi đầu, một mình, giơ ra phía bà, như để che. Sét không đánh vào nó. Sét đánh xuống cái thúng, đúng một người, không nhầm. Mặt sông tối lại, tối hơn trước. Nhẫn còn giơ quả chuông như thế rất lâu. Nó không kêu.'}]}
  },
  // Bà ở lại đò. Không ai chọn chỗ được nữa, vì chỗ nào cũng là chỗ ấy.
  dao:[
    'Bà Tám ngồi ở bếp. Lý Trường Phong từ mũi đò đi lại, ngồi xuống trước mặt bà, đầu gối chạm đầu gối. “Bà nhìn tôi,” anh ta nói. “Tôi làm thế nào bà làm thế.” “Cậu bảo tôi cân điêu.” “Bà có cân điêu. *Thở ra.*” Sét xuống. Nó đi theo cột buồm, và cả cánh buồm cháy bùng lên như tờ giấy. Bà Khứu ngửa cổ nhìn. “Một,” bà đếm. Bà đếm tiền buồm.',
    'Tiếng này đi qua tất cả mọi người. Bạn thấy nó vào ở kẽ răng, ra ở mười đầu ngón chân, và trong nháy mắt ấy bạn nhớ ra tên con chó hồi bé nhà mình nuôi. Cái tẩu không có thuốc của bà Khứu bốc khói. Thầy Khải đứng trên hòm sách, tóc dựng, đọc to một bài thi hỏng năm nào. Áo trắng của Lý Trường Phong cháy sạch, anh ta không để ý, vẫn đang gật đầu với bà già trước mặt: “Đúng rồi. Đúng rồi. Bà làm lại xem.” Dưới chân có tiếng ván nứt.',
    '“Tôi thở ra hết rồi đấy!” bà Tám kêu. “Rồi sao nữa?” Lý Trường Phong mở miệng, và bạn thấy là anh ta không biết. Ba mươi năm đứng trước cửa, anh ta chưa bao giờ học tới chỗ này. “Rồi thôi!” anh ta nói bừa. Trời đánh xuống. Con đò mở ra như cái hoa chuối, từng tấm một, rất chậm, và nước sông đi vào từ mọi phía, đen, lạnh, đầy sao.']
});

export const SAU={
  song:[
    'Trời sáng dần từ phía bờ bên kia.',
    'Họ kéo thúng về. Trong thúng, bà Tám đang ngủ, ngáy, miệng há. Bà có đủ ba mươi hai cái răng. Tóc bà đen lại đúng một lọn, ở bên trái. Người bà ở cách đáy thúng chừng hai đốt ngón tay.',
    'Bà Khứu đếm người, đếm thúng, rồi nhìn lên chỗ cháy to bằng cái nong trên cánh buồm.',
    '“Lần trước mất cả cái đò,” bà nói, có vẻ hài lòng.'],
  chet:[
    'Trời sáng dần từ phía bờ bên kia.',
    'Họ kéo thúng về. Trong thúng không có ai. Chỉ có trầu, bò kín vành, xanh tới mức phải vạch ra mới thấy đáy. Ở đáy có cái bình vôi, và ba đồng tiền đò.',
    'Bà Khứu cầm ba đồng lên, lau, không biết bỏ vào đâu.',
    '“Bà ấy nín,” bà nói. “Ông sư hồi trước cũng nín.”'],
  chetThung:[
    'Trời sáng dần từ phía bờ bên kia.',
    'Họ kéo thúng về, bằng cả hai tay, vì thấy có người ngồi. Tới gần thì họ kéo chậm lại.',
    'Trong thúng chỉ có bạn. Trầu bò kín vành, xanh mướt, quấn cả vào cổ chân bạn, phải gỡ từng dây một. Ở đáy có cái bình vôi, và ba đồng tiền đò.',
    '“Bà ấy nín,” bà Khứu nói. “Ông sư hồi trước cũng nín.”'],
  dao:[
    'Trời sáng dần từ phía bờ bên kia.',
    'Quanh cái thúng, nước tới cổ, là bấy nhiêu người bám vào vành. Trong thúng có Mơ, Đậu với thằng Rạm, ba người khô ráo duy nhất, đang khóc cả ba. Con lợn bơi phía trước, kéo dây.',
    'Bà Tám không bám vào đâu cả. Bà ngồi trên mặt nước như ngồi trên chiếu, một tay giữ cổ áo thầy Khải cho khỏi chìm. Tóc bà đen lại đúng một lọn, ở bên trái. Bà chưa để ý là mình đang ngồi trên cái gì.',
    'Bà Khứu đếm người. Bà đếm hai lượt. “Đủ,” bà nói. Rồi bà nhìn mấy tấm ván đang trôi, và không đếm nữa.']
};

// Lời bạn đã nói, hoặc đã không nói, trở lại một lần.
export const NHAC={
  rang:{song:'“Mày bảo tao mọc răng,” bà Tám nói với bạn lúc tỉnh dậy, lấy lưỡi rà một vòng. “Mọc thật.”',chet:'Thằng Rạm nhặt được dưới đáy thúng một cái răng, trắng, bằng hạt gạo. Nó đưa cho bạn xem, rồi cất đi.'},
  la:{song:'Bà Tám tỉnh dậy, thấy trầu mọc kín cột đò, hỏi ngay xem ai đã hái mất lá nào chưa.',chet:'Mỗi lá trầu ấy bạn đều nhìn qua, không biết là để tìm cái gì.'},
  lo:{song:'Nhẫn vỗ vai bạn, chỉ lên trời. Chỗ cái lỗ đêm qua có một ngôi sao, mới, hơi vàng, chưa quen đứng.',chet:'Nhẫn nhìn lên chỗ cái lỗ đêm qua. Sao đã về đủ, không thừa không thiếu cái nào.'},
  ca:{song:'Cá vẫn theo thúng về tới tận bến. Bà Tám tỉnh dậy, trông thấy, hỏi sao không ai chịu bắt lấy mấy con.',chet:'Cá đã đi hết. Mặt sông quanh thúng không có một gợn.'},
  dinh:{song:'Cả mui đò phải đóng đinh lại, cái nào cũng lỏng ra một nửa, và đều ngả về phía bếp.',chet:'Đinh trên mui không kêu nữa. Đến lúc ấy bạn mới nhận ra là mình đã nghe quen tai.'},
  im:{song:'“Anh có trông thấy gì trước không?” thằng Rạm hỏi bạn. “Em thì thấy vôi sôi. Em tưởng tại em.”',chet:'“Anh có trông thấy gì trước không?” thằng Rạm hỏi bạn. “Em thì thấy vôi sôi. Em không nói với ai cả.” Nó đợi, rồi đi tát nước.'}
};

// Ai đi lấy cái thúng: chuyện ấy cũng trở lại một lần.
export const NHAC_BAN={
  lay:{song:'“Đứa nào đi lấy thúng hồi đêm?” bà Tám hỏi. Bạn phải giơ tay. “Thế thì vác hộ tao cái bị cau.”',chet:'Lúc dỡ đồ lên bến, mọi người chừa chỗ cho bạn đi, chừa hơi rộng. Bạn là người đã đi lấy thúng.'},
  ngoi:{song:'“Cái thúng nặng bỏ xừ,” bà Tám bảo. “Chẳng đứa nào đứng dậy đỡ tao một tay.”',chet:'Trên vành thúng có một vệt vôi, hình bàn tay, ở chỗ bà tự tháo dây.'}
};

const tam=['Lý Trường Phong bảo với bà rằng bây giờ bà có thể bay lên trời. “Bay thì bay lúc nào chẳng được,” bà nói. Bà sang đây đòi em gái mười hai quan tiền, vay từ năm Dần. “Nhà nó ở cuối ngõ này.”',
    'Ngõ sâu, hai bên rào dâm bụt. Trước cái nhà cuối cùng có một bà già khác đang quét sân, giống bà như đúc, trừ cái lọn tóc.',
    'Hai bà nhìn nhau. Bà kia buông chổi.',
    '“Mười hai quan,” bà Tám nói. Rồi bà ngồi xuống bậc cửa, và vì bà không quen nên phải ngồi hai lần mới chạm được xuống bậc.'];
const banh=['Trên bến có hàng bánh cuốn vừa mở. Khói bay ngang mặt anh ta. Anh ta đứng lại. Bạn thấy yết hầu anh ta chạy lên chạy xuống.',
    '“Sáu mươi năm rồi tôi không ăn,” anh ta nói. “Ăn vào thì phải gột lại từ đầu.”',
    'Anh ta ngồi xuống ghế, gọi hai đĩa. Đĩa thứ hai anh ta đẩy sang cho bạn. Ăn được nửa chừng, anh ta bật cười thành tiếng, một mình, mồm đầy bánh: “*Tôi có đặt đâu!*” Rồi anh ta lại ăn.'];
const lon=['“Bán được không?” Mơ hỏi nhỏ.',
    '“Bán thế nào được,” Đậu nói. “Em nhìn mắt nó kìa.”',
    '“Thế nuôi?”',
    '“Nuôi thì phải mời nó ngồi mâm trên.”',
    'Con lợn giống, mua bằng tiền bán hai sào ruộng, đứng dậy, đi trước dẫn đường. Họ đi theo. Đậu đỡ lưng vợ, dù mới có ba tháng, chưa cần đỡ.'];

export const BEN={hoi:'Tới bến Thượng. Bạn đi cùng ai?',cho:{
  tam:{nhan:'Bà Tám',nhanChet:'Đem ba đồng tới cuối ngõ',
    song:['Bà Tám đi trên bùn mà dép không dính bùn. Bà chưa để ý. Bà đang bực vì ngủ quên, sợ thằng Rạm bán mất mớ cau.',...tam],
    dao:['Bà Tám đi trên bùn mà dép không dính bùn. Bà chưa để ý. Bà đang tính xem mớ cau chìm mất là bao nhiêu tiền.',...tam],
    chet:['Bà Khứu đưa ba đồng cho bạn. Bà bảo bà Tám có người em gái ở cuối ngõ, vay tiền từ năm Dần, bà sang là để đòi nợ.',
      'Ngõ sâu, hai bên rào dâm bụt. Trước cái nhà cuối cùng có một bà già đang quét sân. Bạn đứng lại, vì trông giống quá.',
      'Bạn nói. Bạn không nhớ là mình đã nói thế nào. Bà già nghe hết, đi vào nhà, một lúc sau trở ra, hai tay bưng một cái hũ. Trong hũ là mười hai quan tiền, xâu sẵn, dây xâu đã mục.',
      '“Có cả lãi đấy,” bà nói. “Tôi để đây từ năm Mão. Tôi cứ đợi bà ấy sang đòi.”']},
  phong:{nhan:'Lý Trường Phong',
    song:['Anh ta gấp cái áo trắng. Nó sém mất một ống tay. Anh ta gấp rất cẩn thận, rồi không biết cất vào đâu.',...banh],
    dao:['Anh ta quấn cái bao tải của nhà hàng nào cho mượn. Thanh kiếm thì chìm rồi. Có bà đi chợ sớm trông thấy, dúi cho anh ta một đồng.',...banh],
    chet:['Lý Trường Phong ngồi ở mũi đò, không chịu lên bờ. Anh ta gấp cái áo trắng, mở ra, gấp lại.',
      '“Bà ấy nín thở,” anh ta nói. “Tôi trông thấy. Tôi ngồi chỗ này, tôi trông thấy.”',
      'Bạn không đáp.',
      '“Cả đò có mình tôi biết. Các người không biết, các người ngồi yên là phải.” Anh ta gấp áo lại. “Tôi thì tôi đang giận. Tôi đợi xem có ai tới hỏi tôi một câu không.”',
      'Trên bến có hàng bánh cuốn vừa mở. Khói bay qua. Anh ta không ngẩng lên.'],
    chetBiet:['Lý Trường Phong ngồi ở mũi đò, không chịu lên bờ. Anh ta gấp cái áo trắng, mở ra, gấp lại.',
      '“Bà ấy nín thở,” anh ta nói. “Tôi trông thấy. Tôi ngồi chỗ này, tôi trông thấy.”',
      '“Ba trăm bảy mươi cách,” anh ta nói. “Tôi có kể với bạn rồi. Tôi kể với mỗi mình bạn.” Rồi anh ta quay sang, mặt như đứa trẻ bị lạc. “Tôi giận nên tôi quên. Thế sao bạn không nhắc tôi?”']},
  nhan:{nhan:'Nhẫn và quả chuông',
    song:['Quả chuông Nhẫn đúc bảy năm mới được một quả, đúc xong thì câm, thầy cô bảo chỉ đáng để kê chân giường. Cô bảo bạn gõ đi, cô không dám.',
      'Bạn gõ. Quả chuông kêu. Tiếng nó rè, chói, có đuôi gắt lên, y như có người đang mắng ai cân thiếu.',
      'Trên bến, ba người đang gánh hàng giật mình đứng nghiêm lại.',
      '“Nghe kinh quá,” Nhẫn nói, mặt đỏ bừng. Cô gõ thêm cái nữa. Rồi cái nữa. “Trời ơi, nghe kinh quá!”',
      'Cô vác nó lên vai, một mình, đi thẳng về phía làng Trà, vừa đi vừa gõ, để cho thầy cô nghe thấy từ xa.'],
    dao:['Quả chuông Nhẫn đúc bảy năm mới được một quả, đúc xong thì câm. Cô mang nó ra sông là để vứt đi. Bây giờ nó ở dưới đáy sông.',
      '“Đúng như tôi định,” cô nói. Cô ngồi ở mép nước, vắt tóc.',
      'Từ ngoài xa, dưới sâu, có tiếng gì vọng lên. Rè, chói, có đuôi gắt, như có người ở dưới ấy đang mắng dòng nước.',
      'Nhẫn đứng dậy. Cô nghe thêm một lần nữa cho chắc. Rồi cô tháo giày, buộc tóc lên, hỏi quanh xem ai có dây dài cho mượn.'],
    chet:['Quả chuông Nhẫn đúc bảy năm mới được một quả, đúc xong thì câm. Cô đặt nó xuống bến, lấy khớp ngón tay gõ. *Cộc.*',
      '“Đêm qua nó muốn kêu thật,” cô nói. “Tôi ôm nó nên tôi biết.”',
      'Bạn hỏi bây giờ cô có vứt nó xuống sông không.',
      '“Không,” Nhẫn nói. “Tôi phá ra đúc lại. Lần này tôi không làm đúng từng bước nữa.” Cô gõ thêm một cái, nghiêng đầu nghe, như người ta hỏi lại lần chót. *Cộc.*']},
  khai:{nhan:'Thầy Khải',
    song:['Thầy Khải ngồi trên hòm sách, tay quấn giẻ, mò tìm quyển sách đêm qua thầy đọc. Tìm được rồi, thầy lật tới chỗ *Người sắp độ kiếp có bốn dấu*.',
      'Trước đoạn ấy có một chương dài, bốn mươi trang, luận về tư cách của người xứng đáng độ kiếp. Thầy đọc lại chương ấy, vừa đọc vừa cắn môi. Đọc xong thầy nhìn ra phía cuối ngõ, chỗ hai bà già đang to tiếng về tiền lãi.',
      '“Về lý,” thầy nói, rồi không nói tiếp.',
      'Thầy mượn bạn con dao, rọc bốn mươi trang ấy ra. Giấy tốt, thầy không nỡ vứt. Thầy chia cho hàng bánh cuốn gói bánh.'],
    dao:['Hòm sách của thầy Khải chìm rồi. Mười một khoa thi ở trong ấy.',
      'Thầy ngồi trên bến, tay không, hai đầu gối ướt sũng, trông như người vừa bị cất mất cái lưng. Lâu lâu thầy lại thò tay sang bên cạnh, chỗ mọi khi để hòm.',
      '“Đêm qua sét đánh, tôi có đọc một bài,” thầy bảo bạn. “Bài thi hỏng năm Sửu. Anh có nghe không? Anh thấy thế nào?”',
      'Bạn nói thật là lúc ấy bạn đang bận.',
      '“Thế để tôi đọc lại,” thầy Khải nói, và thầy đọc, không cần sách. Bài ấy hay. Có một câu ở gần cuối hay lắm.'],
    chet:['Thầy Khải ngồi trên hòm sách, mài mực. Tay thầy quấn giẻ nên mài rất chậm.',
      'Thầy mở quyển sách đêm qua, tới chỗ *Người sắp độ kiếp có bốn dấu*. Thầy gạch dấu thứ tư đi. Bên lề, thầy viết thêm: *Người ấy có khi không biết gì cả. Phải bảo cho người ấy: đừng nín.*',
      'Viết xong thầy ngồi nhìn, nhìn tới khi mực khô.',
      '“Quyển này in từ thời nào tới giờ,” thầy nói. “Chắc cũng phải có người biết rồi chứ. Sao không ai viết vào?”']},
  lon:{nhan:'Vợ chồng Đậu Mơ và con lợn',
    song:['Lúc tiếng sét thứ hai, con lợn đã húc vỡ rọ, nhảy xuống sông, bơi ra chỗ cái thúng. Không ai để ý. Bây giờ nó ngồi trên bến. Nó ngồi thẳng, hai chân trước chụm lại, và nhìn từng người đi qua bằng con mắt rất hiểu chuyện.',...lon],
    dao:['Con lợn kéo thúng từ giữa sông vào, giờ ngồi trên bến. Nó ngồi thẳng, hai chân trước chụm lại, và nhìn từng người đi qua bằng con mắt rất hiểu chuyện.',...lon],
    chet:['Con lợn ngồi trên bến, quay mặt ra sông. Đậu kéo thừng, nó không đi. Đậu đẩy đằng sau, nó cũng không đi.',
      '“Lúc ấy cả đò ai cũng nghĩ thế cả,” Đậu nói với vợ, không quay lại. “Có phải mình em đâu.”',
      '“Nhưng em nói,” Mơ bảo.',
      'Chị ngồi xuống cạnh con lợn, một tay chống ra sau, một tay để trên bụng. Trong vạt áo chị có mấy lá trầu, chị vơ ở thúng lúc nào không biết, giờ lấy ra xem, rồi lại cất vào. Bạn đi một quãng xa ngoái lại, vẫn thấy ba cái lưng ở đấy.']},
  khuu:{nhan:'Ở lại với bà lái',
    song:['Khách xuống hết. Bà Khứu ngồi khâu buồm. Bạn cầm hộ bà đầu chỉ.',
      '“Bốn chục năm tao chở ba người bị trời đánh,” bà nói. “Một ông sư, một thằng ăn cắp trâu, giờ tới bà bán trầu. Mày có thấy ba người ấy giống nhau chỗ nào không?”',
      'Bạn nghĩ, rồi lắc đầu.',
      '“Tao cũng không.” Bà cắn đứt sợi chỉ. “Tối nay lại có chuyến. Muốn thì ở lại, tao không lấy tiền. Nhưng tát nước.”'],
    dao:['Bà Khứu ngồi trên cái thúng úp, nhìn ra sông. Con đò của bà đang trôi về phía biển, mỗi tấm đi một đường.',
      '“Đò ấy bố tao đóng,” bà nói. “Mày có biết đóng đò không?”',
      'Bạn bảo không.',
      '“Thế thì mày học.” Bà rút tẩu ra, dốc nước. “Tiền gỗ thì tao vay bà Tám. Bà ấy đồng ý rồi. Có lấy lãi.”'],
    chet:['Khách xuống hết. Bà Khứu ngồi khâu buồm. Bạn cầm hộ bà đầu chỉ. Bà khâu một lúc thì tay dừng lại.',
      '“Ông sư nín, ông sư chết,” bà nói. “Thằng ăn cắp trâu nó chửi, nó qua. Tao trông thấy cả hai lần. Tao mà nghĩ ra sớm thì tao đã gọi với một câu.”',
      'Bà nhìn sợi chỉ, tìm xem khâu tới đâu rồi.',
      '“Tao nghĩ chuyện ấy hai chục năm nay,” bà nói. “Đến lúc cần thì tao mải giữ lái.” Bà cắn đứt sợi chỉ. “Tối nay lại có chuyến.”']}
}};

export const HET={song:'Tối mai đò lại chạy.',chet:'Tối mai đò lại chạy.',dao:'Ra Giêng thì bến Ngang có đò mới.'};
