// Khung: tri thức TỔNG QUÁT về điều kiện và cách mở đường. Không có tên ngành,
// không có ca minh họa nào ở đây. Tri thức riêng của từng ngành đến từ người
// dùng, từ người đã đi qua, hoặc từ AI (và lời AI chỉ là lời mách).
//
// vai: 'nen' = nền, đủ thì dừng, thiếu thì đổ. 'mui' = mũi nhọn, càng vượt trội
// càng hơn. Đổ sức vào nền đã đủ hoặc bỏ mặc nền còn thiếu đều là công uổng.
// the: nhãn vai trò, để một con đường có thể bỏ, thay hoặc thêm điều kiện.

export const LOAI={
  'nang-luc':'Năng lực','tri-thuc':'Hiểu biết','con-nguoi':'Con người','nguon-luc':'Nguồn lực',
  'moi-truong':'Môi trường','tin-nhiem':'Tín nhiệm','y-muon':'Ý muốn'
};

// Muốn thật là điều kiện của mọi con đường, và là điều kiện hay bị bỏ qua nhất.
export const MUON={the:'muon',loai:'y-muon',vai:'nen',
  text:'Muốn cả phần nhọc nhằn hằng ngày của nó, không chỉ kết quả',
  do:'Sống thử một buổi đúng phần nhàm chán nhất của việc này, rồi hỏi mình có muốn thêm buổi nữa không'};

// Ai hay điều gì phán quyết thành tựu? Câu hỏi này quyết định bằng chứng nào là thật.
export const PHAN={
  'tinh-huong':{ten:'Tình huống thật',hoi:'Vào việc thật là biết làm được hay không',vd:'nói chuyện được, đứng lớp được, nấu được cho đám đông',giuLoi:true,
    aoGiac:'Hiểu khi có người giảng, hoặc làm được khi đã chuẩn bị, dễ bị tưởng là làm được.',
    dk:[
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Làm được việc chính trong tình huống thật, không cần ai nhắc',do:'Vào một tình huống thật cỡ nhỏ, nhờ một người đứng xem đếm mấy chỗ bạn phải dừng'},
      {the:'noi-dung',loai:'moi-truong',vai:'nen',text:'Có nơi để dùng thật mỗi tuần',do:'Đếm bốn tuần vừa rồi có bao nhiêu lần dùng thật, không tính lúc luyện một mình'},
      {the:'phan-hoi',loai:'con-nguoi',vai:'nen',text:'Có người hoặc cách nào đó chỉ ra đúng chỗ sai ngay khi sai',do:'Đưa một lần làm thật cho người giỏi hơn, xin đúng hai chỗ sai nặng nhất'},
      {the:'nen-tang',loai:'tri-thuc',vai:'nen',text:'Đủ vốn căn bản để không kẹt ngay bước đầu',do:'Tự làm một bài cơ bản không trợ giúp, đếm số chỗ bị kẹt'},
      {the:'nhip',loai:'nguon-luc',vai:'nen',text:'Giữ được nhịp luyện qua nhiều tháng',do:'Giữ một nhịp nhỏ trong hai tuần bận bình thường, đếm số buổi thật sự diễn ra'}]},
  'than-the':{ten:'Thân thể mình',hoi:'Thân thể làm trọn được việc ấy',vd:'chạy hết đường dài, bơi qua sông, khỏe lại',giuLoi:true,
    aoGiac:'Một ngày sung sức dễ bị tưởng là sức bền.',
    dk:[
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Thân thể làm trọn việc ấy ở mức của ngày thật',do:'Làm thử ở cỡ nhỏ an toàn, chừng một phần ba, rồi ghi quãng, giờ và người thấy sao hôm sau'},
      {the:'nen-tang',loai:'nang-luc',vai:'nen',text:'Không có bệnh hay chấn thương khiến việc tăng dần thành nguy hiểm',do:'Nếu có bệnh nền, đau kéo dài hoặc lâu không vận động, hỏi bác sĩ trước; nếu không, ghi lại một tuần những chỗ đau và lúc đau'},
      {the:'nhip',loai:'nguon-luc',vai:'nen',text:'Tăng dần đều được qua nhiều tháng mà không bị thương',do:'Giữ một lịch nhẹ trong hai tuần, đếm buổi đã tập và buổi còn đau hôm sau'},
      {the:'phan-hoi',loai:'con-nguoi',vai:'nen',text:'Có người chỉ ra động tác sai trước khi nó thành chấn thương',do:'Quay một đoạn mình tập, nhờ người biết nghề chỉ đúng hai chỗ sai'},
      {the:'noi-dung',loai:'moi-truong',vai:'nen',text:'Có nơi và giờ tập an toàn quanh năm',do:'Đếm trong hai tuần tới có mấy buổi thật sự ra được nơi tập'}]},
  'dong-nghe':{ten:'Người trong nghề',hoi:'Người giỏi trong nghề công nhận',vd:'chuyên gia, thợ giỏi, nhà nghiên cứu',
    aoGiac:'Số năm trong nghề và số việc đã làm dễ bị tưởng là trình độ.',
    dk:[
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Giải được một loại việc khó mà đồng nghiệp phải tìm tới mình',do:'Lấy một ca khó đã có lời giải của người giỏi, tự giải trước rồi mới so'},
      {the:'nen-tang',loai:'tri-thuc',vai:'nen',text:'Nắm phần nền mà ai trong nghề cũng coi là đương nhiên',do:'Nhờ một người trong nghề hỏi mười câu nền, đếm câu trả lời được ngay'},
      {the:'noi-dung',loai:'moi-truong',vai:'nen',text:'Được chạm vào ca khó, không chỉ việc lặp lại',do:'Xem lại ba tháng qua có mấy việc mà lúc nhận bạn chưa biết cách làm'},
      {the:'phan-hoi',loai:'con-nguoi',vai:'nen',text:'Có người giỏi hơn xem việc mình làm và nói thẳng',do:'Gửi một việc vừa làm cho người giỏi hơn, hỏi họ sẽ làm khác ở đâu'},
      {the:'tin',loai:'tin-nhiem',vai:'nen',text:'Người trong nghề nhìn thấy việc mình làm',do:'Đếm trong ba tháng qua có mấy người ngoài nhóm quen hỏi ý kiến bạn về nghề'}]},
  'nguoi-dung':{ten:'Người dùng, người mua',hoi:'Có người thật dùng và chịu trả giá',vd:'sản phẩm, cửa hàng, dịch vụ, nghề tự do',
    aoGiac:'Lời khen, lượt thích và câu "khi nào có thì báo nhé" dễ bị tưởng là nhu cầu.',
    dk:[
      {the:'can',tim:true,loai:'con-nguoi',vai:'mui',text:'Có một nhóm người thật sự khổ vì chuyện này và đang tự xoay xở',do:'Gặp năm người, hỏi lần gần nhất họ gặp chuyện này họ đã làm gì, không nhắc tới ý tưởng của mình'},
      {the:'tra-gia',tim:true,loai:'con-nguoi',vai:'nen',text:'Họ chịu trả tiền, thời gian hoặc đổi thói quen để có nó',do:'Mời ba người trả trước hoặc hẹn giờ dùng thật, dù thứ ấy còn thô'},
      {the:'loi',loai:'nang-luc',vai:'nen',text:'Làm ra được bản dùng được với sức hiện có',do:'Làm bản nhỏ nhất dùng được cho đúng một người trong một tuần'},
      {the:'duong-gap',loai:'moi-truong',vai:'nen',text:'Có đường đều đặn để gặp người cần nó',do:'Thử một đường tiếp cận, đếm số người lạ trả lời'},
      {the:'nhip',loai:'nguon-luc',vai:'nen',text:'Trụ được về tiền và sức cho tới khi nó tự nuôi mình',do:'Tính số tháng trụ được nếu chưa có đồng nào, với mức chi thật của ba tháng qua'}]},
  'cua-tuyen':{ten:'Một cửa tuyển chọn',hoi:'Một kỳ thi hay hội đồng quyết định',vd:'thi tuyển, học bổng, tuyển dụng',giuLoi:true,
    aoGiac:'Số giờ ôn và số trang đã đọc dễ bị tưởng là điểm số.',
    dk:[
      {the:'ro',loai:'tri-thuc',vai:'nen',text:'Biết chính xác cửa này chấm điều gì',do:'Tìm người đã qua cửa gần đây, hỏi điều gì thật sự quyết định'},
      {the:'nen-tang',loai:'nang-luc',vai:'nen',text:'Đạt mức tối thiểu ở mọi phần bắt buộc',do:'Làm trọn một đề cũ đúng giờ, hoặc một bộ hồ sơ hoàn chỉnh, rồi chấm theo thang thật'},
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Có một điểm khiến mình nổi hẳn lên giữa những người cùng đạt',do:'Nhờ một người đã qua cửa xem bài làm hoặc hồ sơ của bạn, hỏi: chỗ nào khiến anh chị nhớ tới tôi?'},
      {the:'noi-dung',loai:'nang-luc',vai:'nen',text:'Làm được trong đúng điều kiện ngày thật: giờ giấc, áp lực, đề lạ',do:'Thi thử một lần đúng giờ, đúng luật, với đề chưa từng thấy'},
      {the:'nhip',loai:'nguon-luc',vai:'nen',text:'Có đường lui nếu cửa này không mở',do:'Viết ra việc sẽ làm vào tuần sau nếu nhận tin trượt'}]},
  'tac-pham':{ten:'Tác phẩm đứng được',hoi:'Thứ làm ra tự nói lên',vd:'cuốn sách, bộ phim, công trình, phát minh',
    aoGiac:'Ý tưởng hay và bản nháp dở dang dễ bị tưởng là tác phẩm.',
    dk:[
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Có điều đáng làm ra mà mình thấy còn người khác chưa thấy',do:'Kể ý ấy cho ba người đúng đối tượng trong một phút, xem họ hỏi tiếp điều gì'},
      {the:'nen-tang',loai:'nang-luc',vai:'nen',text:'Tay nghề đủ làm trọn một bản nhỏ',do:'Làm trọn một mảnh nhỏ từ đầu tới cuối trong một tuần'},
      {the:'noi-dung',loai:'nang-luc',vai:'nen',text:'Đi được tới chỗ xong, không chỉ bắt đầu',do:'Đếm trong ba năm qua có mấy thứ đã làm xong và đưa cho người khác'},
      {the:'phan-hoi',loai:'con-nguoi',vai:'nen',text:'Có người xem thật và nói thẳng',do:'Đưa mảnh nhỏ cho hai người không ngại làm mình buồn, hỏi họ bỏ dở ở đâu'},
      {the:'nhip',loai:'nguon-luc',vai:'nen',text:'Có khối thời gian liền mạch để làm phần khó',do:'Giữ một khối liền mạch mỗi tuần trong hai tuần, đếm số lần giữ được'}]},
  'cong-dong':{ten:'Một nhóm người thay đổi',hoi:'Cuộc sống của những người khác khác đi',vd:'lớp học, hợp tác xã, phong trào, gia đình',
    aoGiac:'Số người tới dự và số lời ủng hộ dễ bị tưởng là thay đổi.',
    dk:[
      {the:'can',tim:true,loai:'con-nguoi',vai:'nen',text:'Có vài người đầu tiên thật sự muốn thay đổi này',do:'Tìm ba người chịu tự làm một việc nhỏ, không chỉ nói ủng hộ'},
      {the:'tin',loai:'tin-nhiem',vai:'nen',text:'Mình được họ tin',do:'Xem lại đã có ai từng làm theo lời mình ở việc nhỏ hơn chưa'},
      {the:'loi',loai:'nang-luc',vai:'mui',text:'Tìm ra một thay đổi đủ nhỏ để làm ngay, đủ rõ để ai cũng thấy khác',do:'Làm thử với đúng một nhóm nhỏ trong hai tuần, đếm người còn làm khi không ai nhắc'},
      {the:'ro',loai:'moi-truong',vai:'nen',text:'Người có quyền không chặn',do:'Gặp người có thể chặn, hỏi điều gì khiến họ không yên tâm'},
      {the:'nhip',loai:'con-nguoi',vai:'nen',text:'Việc sống được cả khi mình vắng mặt',do:'Vắng mặt một buổi có báo trước, xem buổi ấy có diễn ra không'}]}
};

// Phép khai lộ: những lôgic khác nhau để tới cùng một nơi. bo: nhãn điều kiện
// con đường này không còn cần tự mình có. them: điều kiện riêng của nó.
export const PHEP={
  'than-hanh':{ten:'Tự luyện tới nơi',y:'Tự mình có đủ từng điều kiện rồi bước qua.',
    doi:'Chậm và cô độc nếu thiếu người chỉ lỗi.',vo:'Luyện mãi phần dễ, tránh phần đang chặn.',bo:[],them:[]},
  'nhap-mon':{ten:'Vào nơi việc ấy là chuyện thường ngày',y:'Thay vì tìm thêm giờ luyện, đổi nơi mình đang đứng để ngày thường tự thành buổi luyện.',
    doi:'Phải nhận một vị trí nhỏ hơn mình nghĩ, và theo nhịp của nơi ấy.',vo:'Vào được rồi bị cuốn vào việc vặt, không chạm tới phần cốt lõi.',bo:['noi-dung','phan-hoi','nhip'],
    them:[{the:'cua-vao',loai:'con-nguoi',vai:'nen',text:'Có một nơi chịu nhận mình vào, dù ở vai nhỏ',do:'Hỏi ba nơi: "Tôi có thể đỡ việc gì để được ở gần việc này?"'}]},
  'muon-luc':{ten:'Đi cùng người đã có phần mình thiếu',y:'Không phải điều kiện nào cũng cần ở trong mình. Có điều chỉ cần ở trong nhóm.',
    doi:'Chia quyền quyết định và chia thành quả.',vo:'Tìm được người giỏi nhưng hai bên không cần nhau thật.',bo:['loi','nen-tang'],
    them:[{the:'trao-doi',loai:'tin-nhiem',vai:'nen',text:'Mình mang tới điều mà người kia thật sự cần',do:'Hỏi một người có phần mình thiếu: việc gì đang làm họ tốn sức nhất'}]},
  'ban-nho':{ten:'Làm trọn một bản rất nhỏ cho người thật',y:'Đi hết cả con đường một lần ở cỡ nhỏ, để thực tại chỉ ra chỗ gãy trước khi dồn sức.',
    doi:'Phải đưa ra thứ chưa ưng ý.',vo:'Bản nhỏ bị thu nhỏ tới mức không còn thử điều khó nhất.',bo:['nen-tang','nhip'],
    them:[{the:'ban-nho',loai:'nang-luc',vai:'nen',text:'Có bản nhỏ vẫn giữ được phần khó nhất của thành tựu lớn',do:'Viết ra phần khó nhất, rồi nghĩ bản nào làm xong trong hai tuần mà vẫn chứa phần đó'}]},
  'bac-cau':{ten:'Đi sang từ điều mình đã mạnh',y:'Đứng ở chỗ giao nhau giữa điều mình có sẵn và nơi muốn tới, nơi ít người có cả hai.',
    doi:'Không đi con đường chính thống, phải tự giải thích mình là ai.',vo:'Lấy vốn cũ làm nơi trốn, không chịu học phần mới.',bo:['nen-tang','tin'],
    them:[{the:'von',loai:'nang-luc',vai:'mui',text:'Vốn sẵn có đem sang được, và nơi mới thật sự cần nó',do:'Đem một việc mình vốn làm tốt giải thử một chuyện nhỏ của nơi muốn tới, để người ở đó đánh giá'}]},
  'nguoc-dong':{ten:'Bắt đầu từ người phán quyết',y:'Gặp người sẽ nói "được" hay "chưa" trước khi luyện, rồi đi ngược về việc hôm nay.',
    doi:'Nghe lời khó nghe sớm.',vo:'Hỏi để được khen, không hỏi để biết điều gì sẽ khiến họ từ chối.',bo:['ro','nen-tang'],
    them:[{the:'gap-phan',loai:'con-nguoi',vai:'nen',text:'Gặp được người phán quyết từ sớm và họ chịu nói thật',do:'Đưa một mẫu việc nhỏ cho người có quyền phán quyết, hỏi: "Thiếu điều gì thì anh chị sẽ từ chối?"'}]},
  'dung-khi':{ten:'Dựng công cụ gánh phần nặng',y:'Tìm phần ngốn sức nhất và giao nó cho công cụ, quy trình hoặc thứ đã có sẵn.',
    doi:'Mất thời gian dựng trước khi thấy lợi, và phải hiểu đủ để kiểm lại.',vo:'Mê dựng công cụ hơn làm việc chính, hoặc để công cụ làm thay chính năng lực mình cần.',bo:['nhip'],
    them:[{the:'cong-cu',loai:'nguon-luc',vai:'nen',text:'Phần ngốn sức nhất giao được cho công cụ mà không hỏng kết quả',do:'Ghi lại một tuần xem phần nào ngốn giờ nhất, thử giao đúng phần ấy một lần rồi so chất lượng'}]},
  'doi-hinh':{ten:'Giữ điều cốt lõi, đổi hình hài',y:'Hỏi điều mình thật sự cần nằm ở đâu, rồi tìm một hình khác của nó gần mình hơn.',
    doi:'Phải buông hình ảnh ban đầu.',vo:'Dùng nó làm cớ để né điều khó mà mình vẫn muốn.',bo:['loi','nen-tang','tin'],
    them:[{the:'cot-loi',loai:'y-muon',vai:'mui',text:'Hình khác ấy vẫn cho mình đúng điều cốt lõi mình tìm',do:'Sống thử hình khác ấy một buổi, rồi viết một câu: còn thiếu điều gì so với hình ban đầu'}]}
};

export const MUC=[
  {ten:'Cảm thấy',y:'Tôi thấy mình khá lên, hoặc thấy có vẻ ổn. Chưa thắp được đèn nào.'},
  {ten:'Tự xem lại',y:'Tôi tự đếm, tự chấm việc mình đã làm.'},
  {ten:'So với lần trước',y:'Làm lại đúng việc cũ, không ai giúp, đếm và so được với lần trước.'},
  {ten:'Thực tại đáp lại',y:'Người khác hoặc việc thật đã trả lời bằng một hành động: dùng, trả tiền, chấm, từ chối.'},
  {ten:'Lặp lại nơi khác',y:'Làm được thêm lần nữa, ở hoàn cảnh khác, cách một thời gian.'}
];

export const THU={
  cham:{ten:'Chạm thử',hoi:'Có thật là điều mình muốn?'},
  hoi:{ten:'Hỏi đường',hoi:'Điều kiện này có thật cần?'},
  do:{ten:'Đo mốc',hoi:'Đang có tới đâu?'},
  thu:{ten:'Thử cách',hoi:'Cách này có xây được không?'},
  luyen:{ten:'Xây',hoi:'Dồn sức vào chỗ đang chặn'},
  muon:{ten:'Đi vòng',hoi:'Mượn hay thay được không?'},
  trinh:{ten:'Đem ra thực tại',hoi:'Người phán quyết nói gì?'}
};

// Điều cản một bước chưa làm đủ.
export const CAN={'khong-co-cho':'Không có chỗ trong ngày','qua-lon':'Bước quá lớn','chua-biet-bat-dau':'Không biết bắt đầu từ đâu','khong-muon':'Tới lúc làm lại không muốn','bien-co':'Có chuyện chen ngang'};
