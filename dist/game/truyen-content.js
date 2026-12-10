// Thiên Mệnh truyện — nội dung tĩnh, độc lập DOM.
// Mỗi chương mở khi người chơi hoàn thành việc ngoài đời (luật mở do game/truyen.js quyết định).
// Quy tắc viết: không châm ngôn, không dạy đời, không nói thay người chơi;
// Hắc Vụ không phải ẩn dụ cho sự trì hoãn; đèn không xua Hắc Vụ;
// thân thế Người giữ đèn để ngỏ.

export const STORY_TITLE='Thiên Mệnh truyện';

export const STORY_BOOKS=Object.freeze([
  Object.freeze({
    id:'q1',
    title:'Quyển I · Ngọn Đèn Thứ Ba Mươi Bảy',
    chapters:Object.freeze([
      {
        id:'q1c01',
        title:'Ngọn đèn thứ ba mươi bảy',
        paragraphs:[
          'Đêm ấy Người giữ đèn đếm lại, và đếm sai.',
          'Ba mươi bảy ngọn. Thôn Khởi Nguyên chưa bao giờ có quá ba mươi sáu. Bà đếm lần nữa, lần này bằng ngón tay, chỉ từng ngọn một từ hiên nhà mình ra tới cổng làng.',
          'Ngọn thừa không nằm trong thôn. Nó đứng ở lưng chừng dốc Tây Lĩnh, nơi Hắc Vụ đã phủ kín con đường từ trước khi bà biết cầm bấc. Không ai trèo lên đó. Không ai trèo lên đó được.',
          'Lửa của nó xanh nhạt, nhỏ như hạt đậu. Gió đêm thổi từ núi xuống làm ba mươi sáu ngọn đèn trong thôn cùng nghiêng về một phía. Ngọn trên dốc thì đứng yên.',
          'Bà nhìn nó rất lâu. Rồi bà quay sang bạn.',
          '“Ngươi có thấy nó không?”'
        ]
      },
      {
        id:'q1c02',
        title:'Người tết bấc',
        paragraphs:[
          'Sáng hôm sau bà ngồi trước hiên tết bấc như mọi ngày. Cỏ bấc phơi từ hôm kia đã khô giòn; bà tách lấy lõi trắng, xoắn hai sợi vào nhau, ngâm dầu rồi treo lên sào.',
          '“Một ngọn đèn cần ba thứ,” bà nói, mắt không rời tay. “Dầu, bấc, và người châm. Trên dốc kia không có ai.”',
          'Bạn hỏi đêm qua bà có ngủ không. Bà không trả lời. Trên sào có mười hai sợi bấc mới; bà đếm lại hai lần.',
          'Chiều xuống, bà đưa bạn ra cổng làng, chỉ cái cọc gỗ lim có ba nấc sơn mờ. “Đứng ở đây thì thấy rõ nhất. Tối nay ngươi nhìn giúp ta. Ta nhìn nhiều quá rồi, mắt dễ thấy điều mình muốn thấy.”',
          'Đêm đó ngọn đèn xanh vẫn ở đấy. Bạn lấy đầu cọc làm mốc, nhớ rằng nó nằm ngay trên vai một tảng đá lớn.',
          'Đêm thứ ba, nó không còn trên vai tảng đá nữa. Nó cao hơn, chừng một sải tay.',
          'Như thể có ai đó đã mang nó đi lên một quãng.'
        ]
      },
      {
        id:'q1c03',
        title:'Người vẽ nước',
        paragraphs:[
          'Tạ Vân đang nghỉ dưới gốc Linh Thụ Bạch Hoa, chân còn quấn vải. Cuốn sổ bản đồ sờn gáy mở trên đùi ông, trang nào cũng chằng chịt nét mực nhỏ.',
          'Bạn kể về ngọn đèn. Ông nghe hết, không ngắt lời, rồi lật tới một trang vẽ sườn tây Tây Lĩnh. Trên đó có một đường chấm nhỏ chạy từ chân dốc lên mãi vào vùng ông tô xám.',
          '“Lối nước cũ,” ông nói. “Ta lần theo dấu máng đá mà vẽ.”',
          'Bạn chỉ vào chỗ có tảng đá lớn. Đường chấm đi qua đúng vai tảng đá ấy. Rồi đi lên.',
          'Tạ Vân nhìn trang giấy lâu hơn bạn nghĩ.',
          '“Có một điều ta chưa nói với ai,” ông nói. “Máng này không dẫn nước xuống. Các bậc của nó đặt ngược. Nước từng chảy lên núi.”',
          'Ông gấp sổ lại.',
          '“Nước không tự chảy lên núi được.”'
        ]
      },
      {
        id:'q1c04',
        title:'Trang giấy thiếu',
        paragraphs:[
          'Hôm sau Tạ Vân gọi bạn lại. Ông chìa cuốn sổ ra, mở đúng chỗ gáy bị bung.',
          'Giữa hai trang còn một mép giấy rách. Trang vẽ đoạn trên của lối nước, từ chỗ tảng đá trở lên, đã không còn.',
          '“Mất từ mùa mưa năm kia,” ông nói. “Hôm ta trượt chân trên dốc. Ta tưởng nó trôi theo nước rồi.”',
          'Ông không nói mình đã trèo lên tới đâu. Bạn cũng không hỏi. Vết sẹo dài trên cẳng chân ông, chỗ lớp vải chưa che hết, đã trả lời thay.',
          '“Nếu ngươi lên đó,” ông nói, “và nếu thấy một mảnh giấy kẹt trong đá, mực đã nhòe, đừng gỡ mạnh tay. Giấy bản ướt lâu thì mủn.”',
          'Ông dừng lại một chút.',
          '“Ta không bảo ngươi lên đó.”',
          'Rồi ông lại cúi xuống vẽ, như thể câu chuyện đã xong.'
        ]
      },
      {
        id:'q1c05',
        title:'Cột lượt nước',
        paragraphs:[
          'Trưởng làng An giữ những cuốn sổ còn cũ hơn cả bảng nhiệm vụ. Ông lấy chúng ra từ một chiếc rương gỗ long mộng, phủi bụi, đặt lên bàn.',
          'Sổ ghi việc chia nước. Mỗi trang là một năm, mỗi dòng là một lượt: ruộng nhà nào, ngày nào, bao lâu. Bên lề có những vạch nhỏ giống hệt các vạch đục trên phiến đá cạnh rãnh đầu xóm.',
          '“Ngày xưa nước về theo lượt,” An nói. “Không phải thôn mình chia. Người trên kia chia. Thôn chỉ ghi lại.”',
          'Ông lật tới trang cuối cùng còn chữ. Sau đó là những trang kẻ sẵn cột, để trống, không ai điền.',
          'Dòng cuối cùng viết: Lượt sớm nhất dành cho ruộng mới gieo. Bên dưới không có tên người ghi.',
          '“Từ năm ấy nước không về theo lượt nữa,” An nói. “Về lúc nào thì về. Sương cũng bắt đầu xuống từ năm ấy.”',
          'Ông gõ nhẹ ngón tay lên trang giấy trống, rồi gấp sổ.',
          '“Mai ta phải xếp phiên trực đèn. Ngươi có muốn nhận một phiên không?”'
        ]
      },
      {
        id:'q1c06',
        title:'Đêm không có đèn',
        paragraphs:[
          'Đêm thứ bảy, ngọn đèn xanh không sáng.',
          'Bạn đứng ở cọc đầu cổng tới gần nửa đêm. Ba mươi sáu ngọn trong thôn vẫn cháy, lay theo gió như mọi đêm. Chỗ lưng dốc chỉ còn bóng tối dày và lạnh.',
          'Người giữ đèn ra đứng cạnh bạn, tay cầm một cây đèn bão chưa thắp. “Có khi người ta cũng phải ngủ,” bà nói.',
          'Rồi bà cúi xuống nhìn cái cọc.',
          'Sợi dây thừng buộc vào khoen sắt, sợi dây vẫn nằm yên ở đó từ trước khi bạn tới thôn, giờ căng thẳng ra phía núi. Nút buộc mới. Một kiểu thắt lạ, không phải kiểu dân thôn vẫn thắt.',
          'Trên nền đất ẩm cạnh cọc có dấu chân. Một người. Đi lên. Không có dấu đi xuống.',
          'Bà thắp cây đèn bão, đưa cho bạn.',
          '“Đừng đi quá chỗ sợi dây hết,” bà nói. “Đêm nay chỉ nhìn thôi.”'
        ]
      },
      {
        id:'q1c07',
        title:'Vòng đồng',
        paragraphs:[
          'Lò rèn của Đào còn đỏ lửa khi bạn quay về, dù đã quá nửa đêm.',
          'Đào không ngẩng lên. Trên đe là một chiếc đĩa đồng tròn, to bằng bàn tay xòe, giữa có lỗ. Mép đĩa mòn nhẵn như đã quay quanh một cái trục suốt nhiều đời người.',
          '“Có người mang đến lúc chạng vạng,” Đào nói. “Bảo gõ lại cho phẳng, mai lấy.”',
          'Bạn hỏi người đó là ai.',
          '“Không hỏi tên. Trả bằng tiền này.” Đào hất cằm về phía cái chén đựng ba đồng xu xanh rỉ, lỗ vuông, chữ trên mặt đã mòn hết. “Tiền này thôn không tiêu được.”',
          'Mặt trên đĩa đồng có khắc một chữ. Nét khắc đã lún xuống theo năm tháng, chỉ còn đọc được một nửa.',
          'Đào lật đĩa lại, gõ thêm một nhát, nghe tiếng ngân kéo dài.',
          '“Đồng tốt. Đúc để chịu sức nặng lâu năm.” Đào dừng tay. “Không phải đồ của người sống dưới núi.”'
        ]
      },
      {
        id:'q1c08',
        title:'Ba sợi',
        paragraphs:[
          'Rạng sáng, bạn lên dốc theo sợi dây. Dây buộc qua từng gốc cây, từng mỏm đá, căng và chắc. Tới chỗ dây hết, bạn đứng ngay mép Hắc Vụ.',
          'Ngọn đèn đêm qua không sáng nằm ở đó, trên một bệ đá nhỏ ai đó vừa kê lại. Một chiếc đèn đá thấp, nắp phủ rêu. Trong lòng đèn còn nửa sợi bấc chưa cháy hết.',
          'Bạn mang nửa sợi bấc ấy về.',
          'Người giữ đèn cầm nó lên, xoay trong ánh sáng sớm. Bà tách đầu bấc bằng móng tay, đếm.',
          '“Ba sợi,” bà nói.',
          'Bạn chờ bà nói tiếp.',
          '“Bấc thường tết hai sợi. Ba sợi thì cháy chậm, lửa thấp, chịu được gió núi.” Bà đặt nó xuống bàn, cạnh những sợi bấc hai sợi của mình. “Lâu rồi không ai tết ba sợi.”',
          'Bà không nói gì thêm. Hôm ấy, lần đầu tiên từ khi bạn tới thôn, bà tết bấc ba sợi.'
        ]
      },
      {
        id:'q1c09',
        title:'Sương chảy',
        paragraphs:[
          'Đêm thứ mười, bạn đi lên tới chỗ dây hết rồi bước thêm ba bước.',
          'Hắc Vụ không giống sương sớm. Nó nặng. Nó lạnh từ dưới chân lên. Tiếng suối dưới thung im bặt, như có ai úp một cái chậu lên cả sườn núi. Cây đèn bão trong tay bạn chỉ soi được một vòng sáng bằng cái nong.',
          'Bạn đứng yên và nhìn xuống chân.',
          'Sương đang chảy. Chậm, rất chậm, theo một hướng. Nó trườn qua mặt đá, men theo một rãnh nông mà nếu không cúi sát thì không thấy. Rãnh ấy có bậc. Bậc đặt ngược.',
          'Đó là máng nước cũ của Tạ Vân. Máng không còn nước. Thứ đang chảy trong máng bây giờ là sương.',
          'Bạn lùi về sau chỗ sợi dây hết, tim đập nhanh hơn bước chân.',
          'Dưới thôn, ba mươi sáu ngọn đèn vẫn sáng. Phía trên đầu bạn, cao hơn chỗ cũ, ngọn đèn xanh vừa được thắp lại.'
        ]
      },
      {
        id:'q1c10',
        title:'Người thắp đèn',
        paragraphs:[
          'Đêm cuối tuần trăng, bạn ngồi đợi cạnh bệ đá nhỏ, lưng dựa vào một gốc tùng.',
          'Gần sáng, sương phía trên khẽ tách ra.',
          'Một người đi xuống. Áo dài màu tro, vạt áo ướt sương tới gối. Trên tay là ngọn đèn xanh, cầm thấp; thắt lưng giắt một cuộn dây thừng. Người ấy đi chậm, chân dò từng bậc của máng đá như đã đi lối này rất nhiều lần.',
          'Người ấy đặt đèn lên bệ, rồi mới nhìn thấy bạn.',
          'Hai người nhìn nhau một lúc. Bạn không thấy rõ mặt; vành nón tre che quá nửa.',
          'Người ấy cúi xuống, rút từ trong áo ra một vật mỏng, đặt dưới chân đèn, rồi quay lưng đi ngược lên. Sương khép lại sau lưng, không một tiếng động.',
          'Dưới chân đèn là một trang giấy bản, mép rách khớp với gáy sổ của Tạ Vân. Mực đã nhòe nhưng nét vẽ còn: lối nước chạy lên mãi, qua bốn khối đá vuông xếp thành hàng, tới một vòng tròn lớn trên đỉnh.',
          'Cạnh vòng tròn có một dòng chữ nhỏ, nét chữ khác hẳn nét chữ Tạ Vân:',
          'Đối trọng thứ tư đã nghiêng.'
        ]
      }
    ])
  }),
  Object.freeze({
    id:'q2',
    title:'Quyển II · Bậc Thạch Vệ',
    chapters:Object.freeze([
      {
        id:'q2c01',
        title:'Nét chữ lạ',
        paragraphs:[
          'Tạ Vân đặt trang giấy vào chỗ gáy sổ bị bung. Mép rách khớp vào nhau như hai nửa của một chiếc lá.',
          'Ông nhìn lâu nhất ở dòng chữ cạnh vòng tròn. Rồi ông lấy móng tay cạo nhẹ lên một nét mực, đưa lên mũi ngửi.',
          '“Mực này mới,” ông nói. “Mới hơn tay ta vẽ nhiều năm. Có người đã cầm trang này lâu hơn ta.”',
          'Bạn hỏi ông có biết người đó không. Ông lắc đầu.',
          'Ông chép dòng chữ vào một tờ giấy khác, nét chậm, như sợ chép sai một nét thì nghĩa sẽ đổi. Đối trọng thứ tư đã nghiêng.',
          '“Chân ta không lên được nữa,” ông nói, gõ nhẹ lên lớp vải quấn. “Nhưng ta biết người xưa lên bằng lối nào.”',
          'Ông lật sang một trang trắng và vẽ một đường mảnh men theo máng nước, lúc sát, lúc tách ra, như sợi chỉ khâu dọc vạt áo.',
          '“Lối của phu khuân đá. Hẹp. Đi được một người.”'
        ]
      },
      {
        id:'q2c02',
        title:'Lối phu khuân đá',
        paragraphs:[
          'Bạn đi khi trời còn tối, theo sợi dây tới chỗ dây hết, rồi theo hình vẽ của Tạ Vân.',
          'Lối phu khuân đá có thật. Những bậc đẽo nông bên cạnh máng, mỗi bậc mòn lõm ở đúng một chỗ, như bao bàn chân đã đặt vào y hệt nhau. Thỉnh thoảng có một cọc sắt cắm vào vách, đầu cọc bóng vì dây thừng cọ qua nhiều mùa.',
          'Bệ đá của ngọn đèn xanh trống không. Đêm qua không ai thắp.',
          'Càng lên cao, Hắc Vụ càng dày. Bạn phải bám vào vách mà đi, đếm cọc sắt thay cho đếm bước. Đến cọc thứ mười hai, sương bỗng mỏng đi, như có một cái sân rộng ở phía trước.',
          'Bạn dừng lại.',
          'Từ trong sương vọng ra một tiếng động rất chậm: tiếng đá nặng nghiến lên đá, kéo dài, rồi tắt.',
          'Sau đó là im lặng. Lâu tới mức bạn nghe được cả tiếng tim mình.'
        ]
      },
      {
        id:'q2c03',
        title:'Khối đá thứ nhất',
        paragraphs:[
          'Khi trời sáng hẳn, bạn thấy nó.',
          'Một khối đá vuông cao gấp ba người, đứng trên một bậc rộng. Mặt đá chạm hoa văn chữ hồi đã mòn gần hết. Ở hai bên treo hai chiếc vòng đồng lớn, xanh rỉ, mỗi vòng to bằng cái nia.',
          'Phía trên, cách một quãng, còn những khối đá khác chìm trong sương. Bạn đếm được ba cái bóng vuông. Cái thứ tư thì không thấy rõ.',
          'Từ chân khối đá thứ nhất, một rãnh đá chạy thẳng lên phía đỉnh. Bạn đặt tay lên chiếc vòng đồng. Nó lạnh. Khi gió núi lùa qua, vòng khẽ rung, ngân một tiếng rất trầm mà bạn nghe bằng lòng bàn tay nhiều hơn bằng tai.',
          'Bạn xuống núi trước khi mặt trời chạm đỉnh, như Người giữ đèn đã dặn.',
          'Bà đang ngồi tết bấc trước hiên. Bà không hỏi bạn đã thấy gì. Bà chỉ hỏi một câu: “Trên đó gió có to không?”',
          'Rồi bà đưa cho bạn một cuộn bấc ba sợi, buộc bằng lạt tre.',
          '“Mang theo. Ba sợi cháy lâu.”'
        ]
      },
      {
        id:'q2c04',
        title:'Phu Thạch Vệ',
        paragraphs:[
          'Trưởng làng An lục rương thêm một lần nữa. Lần này ông tìm thấy một tập giấy mỏng kẹp giữa hai cuốn sổ chia nước.',
          '“Danh sách phu,” ông nói. “Mỗi mùa xuân, thôn cử người lên núi một ngày. Kê lại đá. Đổi lấy ba thúng gạo.”',
          'Mỗi trang là một năm. Mỗi năm có tám cái tên, và một cột để ghi tên người dẫn đường. Cột ấy năm nào cũng có cùng một chữ ký, nét bút gầy và nghiêng.',
          'Trang cuối có tám cái tên. Cột người dẫn đường để trống.',
          '“Năm ấy không ai xuống dẫn họ lên,” An nói. “Họ đợi ở cổng làng tới trưa rồi về. Năm sau thì không ai cử phu nữa.”',
          'Bạn nhìn chữ ký ở những trang trước. Nét bút gầy và nghiêng ấy bạn đã thấy một lần, cạnh một vòng tròn vẽ bằng mực.',
          'An gấp tập giấy lại, cất vào rương.',
          '“Tối nay đến phiên ngươi trực đèn ở cổng,” ông nói. “Đừng quên mang áo. Gió núi đổi rồi.”'
        ]
      },
      {
        id:'q2c05',
        title:'Phiên trực ở cổng',
        paragraphs:[
          'Đêm ấy bạn ngồi cạnh cọc dây đầu cổng, giữ cho ngọn đèn ở cổng không tắt.',
          'Gió núi thổi xuống đều đặn, mang theo hơi lạnh của Hắc Vụ. Ba mươi sáu ngọn đèn trong thôn nghiêng về một phía.',
          'Gần nửa đêm, bạn nghe thấy nó. Một tiếng ngân từ trên núi, trầm và dài, như ai gõ vào một cái chuông rất lớn bằng một cái dùi bọc vải. Rồi tiếng thứ hai, cao hơn một chút. Rồi tiếng thứ ba.',
          'Bạn chờ tiếng thứ tư. Nó không tới.',
          'Người giữ đèn ra đứng bên cạnh từ lúc nào. Bà ngửa mặt nhìn lên dốc.',
          'Ngọn đèn xanh đã sáng lại. Nó không còn ở lưng chừng dốc nữa. Nó ở cao hơn mọi lần, gần như ngang với chỗ bạn thấy những khối đá vuông.',
          '“Ba tiếng,” bà nói khẽ, không phải nói với bạn.',
          'Rồi bà khêu bấc ngọn đèn ở cổng cho lửa cao thêm một chút, và đi vào nhà.'
        ]
      },
      {
        id:'q2c06',
        title:'Khối đá nghiêng',
        paragraphs:[
          'Bạn lên lại lối phu khuân đá, mang theo cuộn bấc ba sợi. Lần này bạn đi qua khối đá thứ nhất, thứ hai, thứ ba. Mỗi khối treo hai vòng đồng. Mỗi khối đứng thẳng như một người canh cửa.',
          'Khối thứ tư thì khác.',
          'Nó nghiêng. Rất ít thôi, nếu không đứng thẳng trước mặt thì không nhận ra. Ở khe giữa chân đá và bệ có một hòn sỏi trắng chèn chặt, như ai đó cố ý giữ cho nó đứng ở đúng chỗ nghiêng ấy.',
          'Một thanh đá dài chạy từ chân khối đá vào hộc tường, hướng về phía đỉnh. Thanh đá cũng nghiêng theo.',
          'Bạn đi vòng quanh. Phía bên trái có một chiếc vòng đồng. Phía bên phải chỉ còn cái móc sắt trống, sáng bóng ở chỗ vòng từng treo.',
          'Bạn nhìn cái móc rất lâu.',
          'Chiếc đĩa đồng trên đe của Đào to bằng bàn tay xòe. Còn những chiếc vòng ở đây to bằng cái nia. Nhưng giữa mỗi chiếc vòng lớn có một cái lõi tròn, và lõi nào cũng có một cái lỗ ở chính giữa.',
          'Lõi của chiếc vòng bên phải đã không còn.'
        ]
      },
      {
        id:'q2c07',
        title:'Đồ đã gõ xong',
        paragraphs:[
          'Lò của Đào đang nguội dần sau một ngày làm. Chiếc đĩa đồng vẫn nằm trên giá, được lau sạch, phẳng phiu.',
          '“Người đó chưa quay lại,” Đào nói trước khi bạn kịp hỏi.',
          'Bạn kể về cái móc sắt trống trên núi.',
          'Đào nghe, tay vẫn xếp kìm vào giá. Rồi Đào nhấc chiếc đĩa lên, cân trong tay, như cân một con dao vừa rèn.',
          '“Đồ đã gõ xong thì phải về chỗ của nó,” Đào nói. “Để ở đây chỉ chiếm chỗ.”',
          'Đào gói chiếc đĩa vào một mảnh da, buộc dây, đưa cho bạn. Nó nặng hơn bạn tưởng.',
          '“Lỗ giữa ta không đụng vào. Lỗ ấy khoan đúng rồi.” Đào quay lại với cái lò. “Treo lên thì xoay cho mặt có chữ nhìn ra ngoài. Đồ đúc kiểu này mặt chữ bao giờ cũng quay về phía người đi tới.”'
        ]
      },
      {
        id:'q2c08',
        title:'Người giữ bậc',
        paragraphs:[
          'Bạn mang chiếc đĩa lên tới khối đá thứ tư khi trời đã ngả chiều.',
          'Có người đang ngồi ở đó. Áo dài màu tro, vành nón tre đặt bên cạnh. Người ấy đang dùng một mũi đục nhỏ khắc thêm một vạch ngắn lên mặt bệ đá, bên cạnh hàng trăm vạch giống hệt.',
          'Người ấy ngẩng lên, nhìn thấy cái gói da trong tay bạn, và đứng dậy.',
          'Hai người cùng nhấc chiếc lõi đồng lắp vào giữa chiếc vòng lớn bên phải. Bạn xoay mặt có chữ ra ngoài. Chiếc vòng đung đưa một lúc rồi đứng yên.',
          'Gió lùa qua. Bốn khối đá cùng ngân, lần này đủ bốn tiếng, chồng lên nhau thành một âm trầm kéo dài mãi xuống thung.',
          'Bạn cúi xuống định rút hòn sỏi trắng ở chân đá. Người áo tro giữ tay bạn lại.',
          '“Chưa,” người ấy nói. Giọng khàn, như lâu lắm không dùng. “Rút bây giờ thì nước về trước khi giếng sẵn.”',
          'Bạn hỏi người ấy là ai. Người ấy cầm mũi đục lên, chỉ vào hàng vạch trên bệ đá.',
          '“Người giữ bậc. Mỗi ngày một vạch.”'
        ]
      },
      {
        id:'q2c09',
        title:'Giếng Trầm',
        paragraphs:[
          'Người giữ bậc dẫn bạn qua Cổng Huyền Độ. Lần đầu tiên bạn bước vào bên trong.',
          'Đó là một cái sân đá trong lòng núi, mở thẳng lên trời. Bốn phía là hành lang mái ngói phủ rêu. Ở giữa sân là một cái giếng tròn, thành thấp, và từ miệng giếng, Hắc Vụ dâng lên rất chậm, như hơi thở của một thứ gì đó đang ngủ.',
          'Người giữ bậc cúi xuống thành giếng. Mặt trong giếng đục bảy nấc nhỏ đi xuống bóng tối. Sương đen đang lấp tới nấc thứ ba.',
          '“Khi nó xuống tới nấc thứ năm,” người ấy nói, “đá thứ tư mới được thả.”',
          'Bạn hỏi phải đợi bao lâu.',
          'Người ấy không trả lời ngay. Người ấy lấy trong áo ra một cuốn sổ nhỏ, mở tới trang có đánh dấu, và chỉ cho bạn xem: một hàng chấm mực, mỗi ngày một chấm, kéo dài qua nhiều trang. Có những đoạn chấm dày. Có những đoạn trống cả tuần.',
          '“Có năm nó xuống một nấc,” người ấy nói. “Có năm nó lên lại hai.”',
          'Người ấy gấp sổ, cất vào áo, rồi chấm thêm một chấm mực lên mu bàn tay mình, vì sổ đã cất rồi.'
        ]
      },
      {
        id:'q2c10',
        title:'Ngọn đèn ở cổng làng',
        paragraphs:[
          'Bạn xuống núi lúc chạng vạng. Người giữ bậc không tiễn. Khi bạn ngoái lại, áo màu tro đã lẫn vào sương.',
          'Đêm ấy ngọn đèn xanh không sáng trên dốc.',
          'Sáng hôm sau, nó ở cổng làng.',
          'Ai đó đã mang nó xuống trong đêm, đặt lên đầu cọc dây có ba nấc sơn mờ. Ngọn lửa xanh nhạt đứng yên giữa gió sớm. Bấc là bấc ba sợi.',
          'Dưới đế đèn có một mảnh giấy gấp đôi, nét chữ gầy và nghiêng:',
          'Nấc thứ tư. Còn một.',
          'Người giữ đèn đứng trước cọc rất lâu. Bà không chạm vào ngọn đèn. Bà chỉ lấy tay áo lau sạch lớp sương đọng trên nắp đèn, như người ta lau một vật đã quen tay từ lâu.',
          'Rồi bà quay vào hiên, ngồi xuống, và tiếp tục tết bấc.'
        ]
      }
    ])
  })
]);

export const STORY_PENDING_NOTE='Quyển III · Mũi Kênh Tây — đang được viết.';
