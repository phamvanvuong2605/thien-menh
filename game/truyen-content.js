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
  })
]);

export const STORY_PENDING_NOTE='Quyển II · Bậc Thạch Vệ — đang được viết.';
