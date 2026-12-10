// Tàng Kinh Các — kho công pháp. Nội dung tĩnh, độc lập DOM.
// Mỗi công pháp là một phương pháp có thật ngoài đời, khoác áo tu tiên.
// "Cổ thư" là lời trong thế giới game; "Kim thư" là thông tin thật, phải trung thực về mức độ bằng chứng.
// Tầng tu luyện đếm SỐ NGÀY người chơi tự ghi đã luyện (không cần liên tiếp). Game không phán xét,
// không xác nhận người chơi "đã hiểu" (GAME_VISION §4); tầng chỉ là sự kiện đã xảy ra.

export const CONG_PHAP_TIERS=Object.freeze([
  {id:'nhap-mon',name:'Nhập Môn',days:3},
  {id:'tieu-thanh',name:'Tiểu Thành',days:7},
  {id:'dai-thanh',name:'Đại Thành',days:21}
]);

export const TANG_KINH_CAC_INTRO='Những cuộn trúc giản, mảnh gương, vết khắc bạn tình cờ gặp trên đường. Mỗi thứ ghi một cách làm người xưa từng dùng. Luyện ngoài đời, rồi ghi lại ngày đã luyện.';

// Kiểu điều kiện gặp (game/cong-phap.js diễn giải):
//  'bao-dam'            — chắc chắn gặp vào ngày thứ N có hoàn thành việc
//  'ngau-nhien'         — có thể gặp vào một ngày có hoàn thành việc
//  'sau-tap-trung'      — sau phiên Tập trung đầu tiên trọn vẹn
//  'co-muc-tieu-hoc-tap'— khi có mục tiêu nhóm Học tập
//  'quay-lai'           — lần hoàn thành đầu tiên sau khi vắng từ N ngày
//  'moc-thoi-gian'      — lần hoàn thành đầu tiên vào thứ Hai hoặc ngày mùng một dương lịch
//  'sau-ngam-den'       — sau lần Ngắm đèn đầu tiên
// Kiểu công cụ: ô nhập gắn với công pháp, lưu trong bản lưu người chơi.
export const CONG_PHAP=Object.freeze([
  {
    id:'nhuoc-tuc',
    name:'Nhược Tức Tâm Pháp',
    gloss:'Hễ… thì…',
    encounter:'Một cuộn trúc giản kẹt trong khe đá cạnh rãnh nước, dây buộc đã mục. Trên thẻ trúc đầu tiên khắc bốn chữ: Nhược Tức Tâm Pháp.',
    ancient:'Người xưa không chờ ý chí. Họ đặt sẵn một điều kiện: “Hễ chén trà sáng nguội, ta mở sách.” Đến lúc ấy tay tự làm, không phải quyết lại.',
    modern:'Các nhà tâm lý học gọi đây là “ý định thực thi”. Một phân tích tổng hợp 94 kiểm nghiệm độc lập (Gollwitzer và Sheeran, 2006) cho thấy câu kế hoạch “nếu… thì…” giúp người ta đạt mục tiêu nhiều hơn rõ rệt so với chỉ có quyết tâm, với mức tác động từ trung bình đến lớn.',
    practice:'Gắn một việc của bạn vào một khoảnh khắc chắc chắn sẽ đến trong ngày. Viết thành một câu: “Nếu ___, thì ta ___.” Ngày nào làm đúng như câu đã viết thì ghi một ngày luyện.',
    tool:{type:'if-then',fields:[{id:'when',label:'Nếu',placeholder:'chén trà sáng nguội'},{id:'then',label:'thì ta',placeholder:'mở sách đọc 10 trang'}]},
    trigger:{type:'bao-dam',activeDay:2},
    sources:['Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.']
  },
  {
    id:'kinh-mong',
    name:'Kính Mộng Quyết',
    gloss:'Nhìn điều mong, nhìn cả điều cản',
    encounter:'Dưới đáy một vũng nước trong có tấm gương đồng nhỏ. Mặt sau gương khắc bốn chữ: Nguyện, Thành, Chướng, Đối.',
    ancient:'Người soi gương nghĩ tới điều mình mong, thấy nó thành, rồi nhìn thẳng vào thứ trong chính mình sẽ cản đường, và định sẵn cách đối với nó.',
    modern:'Nhà tâm lý học Gabriele Oettingen phát triển cách này với tên WOOP: điều mong, kết quả, trở ngại, kế hoạch. Một phân tích tổng hợp năm 2021 gồm 21 nghiên cứu với gần 16.000 người tham gia cho thấy phương pháp giúp đạt mục tiêu ở mức tác động nhỏ đến vừa.',
    practice:'Với một mục tiêu, viết bốn dòng ngắn: điều ta mong; khi nó thành, ta thấy gì; thứ trong chính ta dễ cản đường nhất; nếu thứ đó đến, ta sẽ làm gì. Ngày nào đọc lại bốn dòng trước khi bắt tay vào việc thì ghi một ngày luyện.',
    tool:{type:'woop',fields:[{id:'wish',label:'Nguyện · điều ta mong'},{id:'outcome',label:'Thành · khi nó thành, ta thấy'},{id:'obstacle',label:'Chướng · thứ trong ta dễ cản đường'},{id:'plan',label:'Đối · nếu nó đến, ta sẽ'}]},
    trigger:{type:'ngau-nhien'},
    sources:['Oettingen, G. (2014). Rethinking Positive Thinking: Inside the New Science of Motivation. Current.','Phân tích tổng hợp về đối chiếu tinh thần kèm ý định thực thi (MCII), Frontiers in Psychology (2021): https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892']
  },
  {
    id:'song-hanh',
    name:'Song Hành Thuật',
    gloss:'Việc nên làm đi cùng điều mình thích',
    encounter:'Trong một quán trà bỏ hoang ven dốc, trên vách còn hai bức tranh treo cạnh nhau: một người gánh nước, một người thổi sáo. Nhìn kỹ, hai người là một.',
    ancient:'Người gánh nước đường xa chỉ thổi sáo khi gánh nước. Đường dài bớt dài, khúc sáo cũng ngọt hơn vì không phải lúc nào cũng được thổi.',
    modern:'Nhà kinh tế học hành vi Katherine Milkman gọi đây là “gói cám dỗ”. Trong thí nghiệm của bà và cộng sự (2014), người chỉ được nghe sách nói hấp dẫn khi ở phòng tập đã đến tập nhiều hơn khoảng 51% so với nhóm đối chứng lúc đầu. Hiệu quả giảm dần theo thời gian, nên thỉnh thoảng cần đổi “khúc sáo” mới.',
    practice:'Chọn một thứ bạn thích (một bộ truyện nghe, một danh sách nhạc, một loại trà ngon) và chỉ cho phép mình hưởng nó trong lúc làm một việc nên làm. Ngày nào giữ đúng giao ước thì ghi một ngày luyện.',
    tool:{type:'bundle',fields:[{id:'want',label:'Điều ta thích',placeholder:'nghe truyện kiếm hiệp'},{id:'should',label:'Chỉ khi ta',placeholder:'đi bộ buổi chiều'}]},
    trigger:{type:'ngau-nhien'},
    sources:['Milkman, K. L., Minson, J. A., & Volpp, K. G. M. (2014). Holding the Hunger Games hostage at the gym: An evaluation of temptation bundling. Management Science, 60(2), 283–299.']
  },
  {
    id:'lien-hoan',
    name:'Liên Hoàn Bộ',
    gloss:'Bậc sau bám vào bậc trước',
    encounter:'Trên bậc đá Lối Nước Cũ, mỗi bậc mòn đúng một chỗ, như bao người đã đặt chân y hệt nhau. Ở bậc cuối có khắc ba chữ: Liên Hoàn Bộ.',
    ancient:'Người leo dốc không nghĩ tới đỉnh. Họ chỉ cần biết bậc tiếp theo nằm ngay sau bậc mình đang đứng.',
    modern:'Thói quen hình thành khi một hành động lặp lại trong cùng một bối cảnh. Nghiên cứu của Phillippa Lally và cộng sự (2010) theo dõi 96 người: trung bình khoảng 66 ngày để một hành vi trở nên tự động, dao động từ 18 đến 254 ngày. Lỡ một ngày không làm hỏng cả quá trình.',
    practice:'Chọn một việc bạn vốn đã làm đều mỗi ngày (pha trà, đánh răng, ngồi vào bàn). Gắn việc mới vào ngay sau nó: “Sau khi ___, ta ___.” Ngày nào nối được thì ghi một ngày luyện.',
    tool:{type:'stack',fields:[{id:'anchor',label:'Sau khi',placeholder:'pha trà buổi sáng'},{id:'habit',label:'ta',placeholder:'viết ba dòng kế hoạch'}]},
    trigger:{type:'ngau-nhien'},
    sources:['Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.']
  },
  {
    id:'vi-bo',
    name:'Vi Bộ Khởi Thế',
    gloss:'Bắt đầu nhỏ đến mức không thể chối',
    encounter:'Trong một kẽ đá chẳng rộng hơn móng tay, một hạt tùng đã nảy mầm. Bên cạnh ai đó đặt một viên sỏi trắng, như để đánh dấu.',
    ancient:'Cây tùng trên vách không mọc lên từ quyết tâm. Nó mọc từ một cái mầm nhỏ tới mức đá không buồn đẩy ra.',
    modern:'BJ Fogg, nhà nghiên cứu hành vi tại Đại học Stanford, đề xuất bắt đầu bằng phiên bản nhỏ đến mức gần như không thể thất bại, như chỉ mở sách hay chỉ xỏ giày. Đây là phương pháp thực hành được nhiều người dùng; bằng chứng chủ yếu đến từ quan sát và các chương trình huấn luyện, chưa có nhiều thí nghiệm đối chứng.',
    practice:'Thu một mục tiêu về phiên bản chỉ mất chưa tới hai phút. Làm phiên bản ấy mỗi ngày; muốn làm thêm thì tùy. Ngày nào làm được phiên bản nhỏ thì ghi một ngày luyện.',
    tool:{type:'tiny',fields:[{id:'tiny',label:'Phiên bản hai phút',placeholder:'mở sách và đọc một đoạn'}]},
    trigger:{type:'ngau-nhien'},
    sources:['Fogg, B. J. (2019). Tiny Habits: The Small Changes That Change Everything. Houghton Mifflin Harcourt.']
  },
  {
    id:'huong-tru',
    name:'Hương Trụ Định Tâm',
    gloss:'Một nén hương, một việc',
    encounter:'Trong hốc đá ở Thềm Quán Sương có một bát hương nguội. Ba chân nhang cháy dở, mỗi chân cháy tới đúng một vạch.',
    ancient:'Người ngồi trên núi đo thời gian bằng chân nhang. Một nén hương, một việc. Hương tàn thì đứng dậy uống ngụm nước, rồi thắp nén khác.',
    modern:'Francesco Cirillo đặt tên cho kỹ thuật Pomodoro vào cuối thập niên 1980: làm tập trung khoảng 25 phút rồi nghỉ ngắn. Bằng chứng khoa học riêng cho con số 25 phút còn ít; điều được ủng hộ rộng rãi hơn là chia việc lớn thành những khối thời gian rõ ràng và nghỉ có chủ đích.',
    practice:'Dùng Tập trung trong Thiên Mệnh hoặc một chiếc đồng hồ bất kỳ. Một nén hương là một khối làm việc không xen việc khác. Ngày nào đốt trọn ít nhất một nén thì ghi một ngày luyện.',
    tool:{type:'focus-link'},
    trigger:{type:'sau-tap-trung'},
    sources:['Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.']
  },
  {
    id:'on-co',
    name:'Ôn Cố Tri Tân',
    gloss:'Khắc lại trước khi kịp quên',
    encounter:'Trên vách đá có cùng một bài văn khắc ba lần, mỗi lần cách nhau một quãng đường. Nét lần sau nông hơn lần trước.',
    ancient:'Người khắc không chờ tới khi quên mới khắc lại. Họ khắc lại khi chữ còn nhớ được, mỗi lần giãn ra xa hơn một chút.',
    modern:'Từ thí nghiệm của Hermann Ebbinghaus (1885) tới phân tích tổng hợp của Cepeda và cộng sự (2006), “hiệu ứng giãn cách” là một trong những kết quả vững chắc nhất của khoa học trí nhớ: ôn rải ra nhiều lần cách quãng giúp nhớ lâu hơn ôn dồn một lần.',
    practice:'Với điều bạn đang học, ôn lại sau 1 ngày, rồi 3 ngày, rồi 7 ngày, rồi 14 ngày. Ngày nào ôn đúng lịch thì ghi một ngày luyện.',
    tool:{type:'spacing',fields:[{id:'topic',label:'Điều đang ôn',placeholder:'chương 3 sách kế toán'}],intervals:[1,3,7,14]},
    trigger:{type:'co-muc-tieu-hoc-tap'},
    sources:['Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.']
  },
  {
    id:'tu-van',
    name:'Tự Vấn Kiếm',
    gloss:'Gấp kiếm phổ lại, tự múa',
    encounter:'Trước một tấm bia có cắm thanh kiếm gỗ. Chuôi kiếm mòn nhẵn, lưỡi kiếm chưa từng chạm vào vật gì.',
    ancient:'Kiếm khách xưa luyện bằng cách gấp kiếm phổ lại, tự ra đòn vào khoảng không, rồi mới mở phổ ra so. Chỗ nào múa sai, hôm sau múa lại chỗ đó trước.',
    modern:'Roediger và Karpicke (2006) cho thấy tự gợi nhớ lại điều đã học, không nhìn sách, giúp ghi nhớ lâu dài tốt hơn so với đọc lại. Các nhà khoa học gọi đây là “hiệu ứng kiểm tra”.',
    practice:'Học xong thì gấp sách lại, tự viết hoặc tự nói ra những gì còn nhớ, rồi mới mở sách so lại. Ngày nào tự vấn một lần thì ghi một ngày luyện.',
    tool:{type:'none'},
    trigger:{type:'co-muc-tieu-hoc-tap'},
    sources:['Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.']
  },
  {
    id:'giang-dao',
    name:'Giảng Đạo Thuật',
    gloss:'Giảng lại cho người chưa biết',
    encounter:'Trong một miếu nhỏ ven đường, tấm phản gỗ đặt đối diện một chỗ ngồi trống, như chờ người giảng và người nghe.',
    ancient:'Người giữ miếu xưa có lệ: ai đọc xong một quyển thì phải giảng lại cho người kế tiếp, dù người ấy chỉ là đứa trẻ chăn trâu. Chỗ nào giảng vấp, người ấy về đọc lại.',
    modern:'Nestojko và cộng sự (2014) cho thấy người học với ý định sẽ giảng lại cho người khác ghi nhớ và sắp xếp kiến thức tốt hơn người chỉ học để làm bài kiểm tra.',
    practice:'Giải thích một điều bạn vừa học bằng lời giản dị nhất: cho một người bạn, hoặc viết ra như đang giảng cho một đứa trẻ. Ngày nào giảng một lần thì ghi một ngày luyện.',
    tool:{type:'none'},
    trigger:{type:'co-muc-tieu-hoc-tap'},
    sources:['Nestojko, J. F., Bui, D. C., Kornell, N., & Bjork, E. L. (2014). Expecting to teach enhances learning and organization of knowledge in free recall of text passages. Memory & Cognition, 42(7), 1038–1048.']
  },
  {
    id:'hoi-dau',
    name:'Hồi Đầu Pháp',
    gloss:'Trượt chân thì phủi đất, đi tiếp',
    encounter:'Ngọn đèn đầu hiên vẫn sáng như ngày bạn rời đi. Dưới chân đèn có một mẩu vải buộc, trên đó khâu một chữ: Hồi.',
    ancient:'Trên đường núi, người dẫn đường không mắng người trượt chân. Họ đợi người ấy đứng dậy, phủi đất, uống ngụm nước, rồi cùng đi tiếp.',
    modern:'Breines và Chen (2012) thấy rằng người được khuyến khích đối xử tử tế với chính mình sau một thất bại lại có động lực sửa sai và cố gắng cao hơn, chứ không buông xuôi.',
    practice:'Khi lỡ một ngày, hãy nói với mình như nói với một người bạn vừa lỡ: một câu thật lòng, không trách móc. Rồi làm phiên bản nhỏ nhất của việc hôm nay. Mỗi lần quay lại như thế thì ghi một ngày luyện.',
    tool:{type:'none'},
    trigger:{type:'quay-lai',absentDays:3},
    sources:['Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.']
  },
  {
    id:'tan-nguyet',
    name:'Tân Nguyệt Khởi',
    gloss:'Mượn ngày mới để bắt đầu',
    encounter:'Đêm đầu tháng, mặt nước Suối Thanh Trúc phản chiếu một vành trăng non mảnh như sợi chỉ. Trên phiến đá ven suối có ai khắc một vành trăng y như thế.',
    ancient:'Người xưa chọn ngày đầu tháng, đầu xuân để dựng nhà, gieo hạt, lập lời nguyện. Một mốc mới giúp người ta gấp lại những gì đã qua.',
    modern:'Dai, Milkman và Riis (2014) gọi đây là “hiệu ứng khởi đầu mới”: sau các mốc thời gian như đầu tuần, đầu tháng hay sinh nhật, người ta có xu hướng bắt đầu các hành vi hướng tới mục tiêu nhiều hơn, chẳng hạn đến phòng tập.',
    practice:'Chọn một mốc gần nhất (thứ Hai tới, mùng một, sinh nhật) làm ngày khởi đầu cho một việc bạn còn chần chừ, và ghi lại mốc ấy. Từ mốc ấy, ngày nào làm việc đó thì ghi một ngày luyện.',
    tool:{type:'fresh-start',fields:[{id:'landmark',label:'Mốc khởi đầu',placeholder:'thứ Hai tuần sau'},{id:'begin',label:'Việc sẽ bắt đầu',placeholder:'chạy bộ 15 phút'}]},
    trigger:{type:'moc-thoi-gian'},
    sources:['Dai, H., Milkman, K. L., & Riis, J. (2014). The fresh start effect: Temporal landmarks motivate aspirational behavior. Management Science, 60(10), 2563–2582.']
  },
  {
    id:'tien-tich',
    name:'Tiến Tích Ký',
    gloss:'Mỗi ngày một chấm',
    encounter:'Trên cột đá đo gió, dưới những vạch ngang, có những chấm nhỏ ai đó chấm thêm, mỗi ngày một chấm, kéo dài xuống tận chân cột.',
    ancient:'Người canh thềm không ghi gió lớn hay gió nhỏ. Họ chỉ chấm một chấm cho mỗi ngày đã lên tới thềm.',
    modern:'Teresa Amabile và Steven Kramer phân tích gần 12.000 trang nhật ký công việc của 238 người: trong những ngày tốt nhất, điều nổi bật nhất là cảm giác đã tiến được một bước trong việc có ý nghĩa, dù bước ấy rất nhỏ.',
    practice:'Mỗi tối ghi một dòng về một bước tiến nhỏ trong ngày, việc gì cũng được, trong Ngắm đèn hoặc Nhật ký. Tối nào ghi một dòng thì ghi một ngày luyện.',
    tool:{type:'journal-link'},
    trigger:{type:'sau-ngam-den'},
    sources:['Amabile, T., & Kramer, S. (2011). The Progress Principle: Using Small Wins to Ignite Joy, Engagement, and Creativity at Work. Harvard Business Review Press.']
  }
]);
