// Ba tình huống thực chứng cốt lõi (Mục V) + 1 tình huống tự nhập hoàn cảnh (3 nhánh riêng biệt theo hoàn cảnh).

export const SCENARIOS = Object.freeze([
  {
    id: 'an-lost',
    badge: 'Tình huống 1 · Mất phương hướng',
    name: 'An (24 tuổi) — Mông lung, cạn sức, chưa biết đi về đâu',
    realmLabel: 'Phàm Nhân · 0A Dưỡng Thân → 0B Minh Hiện Trạng',
    situation: 'lost_direction',
    entryTrack: 'Nhánh A · Người mới hoàn toàn',
    summary:
      'Làm văn phòng 2 năm nhưng không thấy ý nghĩa, tối về kiệt sức lướt điện thoại tới khuya. Thấy bạn bè học AI, học tài chính, kinh doanh cũng sốt ruột nhưng không biết mình hợp gì, sợ chọn sai rồi bỏ dở.',
    defaultResources: {
      weeklyHours: 4,
      sleepQuality: 'fragile',
      hasExternalWitness: false,
      structuralBarrier: 'none'
    },
    statements: [
      {
        id: 'an-ev-1',
        epistemicLevel: 'evidenced',
        eventCount: 8,
        spanDays: 14,
        text: 'Trong 14 ngày gần nhất, 8 lần An mở sổ đều ghi các đầu việc rất mơ hồ ("tìm định hướng", "học cái gì đó mới") lúc sau 22h30 và không hoàn thành lần nào.',
        evidenceRefs: ['8 bản ghi sau 22h30 trong 14 ngày qua']
      },
      {
        id: 'an-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Trung bình (chưa hiệu chuẩn)',
        experimentDays: 7,
        text: 'Giả thuyết: An không thiếu ý chí, mà đang mắc kẹt ở hai lớp chồng nhau — (1) nền năng lượng buổi tối đã cạn và (2) đang cố nghĩ ra đam mê cả đời thay vì chạy phép thử nhỏ để loại trừ.',
        evidenceRefs: ['Giờ hoàn thành sau 22h30 trống', 'Mục tiêu mở quá rộng không có hành động cụ thể'],
        unknownUnknown: 'Đánh đồng sự mù mờ về lựa chọn với thiếu năng lực, và tìm câu trả lời bằng suy nghĩ thay vì dữ liệu từ hành động nhỏ.',
        primaryNodeId: 'tkc.k05.micro-exclusion',
        altHypothesis: {
          id: 'an-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Thấp–Trung bình (nhánh thay thế)',
          experimentDays: 7,
          text: 'Nhánh chẩn đoán thay thế: Có thể An không hề mù mờ hướng đi, mà đang bị quá tải công việc ban ngày rút sạch năng lượng nên cần cắt tải & hồi phục trước (0A).',
          evidenceRefs: ['Phản biện của người chơi bác bỏ giả thuyết ban đầu'],
          unknownUnknown: 'Cố ép bản thân tìm hướng đi khi cơ thể thực chất đang cần khoảng nghỉ cắt tải trước.',
          primaryNodeId: 'tkc.k03.compassionate-release'
        }
      },
      {
        id: 'an-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: An đang gánh áp lực tài chính/gia đình nào ngoài giờ làm, và trong 1 năm qua có hoạt động nào kéo dài 30 phút mà An làm không thấy chán chưa?'
      }
    ],
    mentors: [
      {
        name: 'Trưởng làng An',
        role: 'Người dẫn đường · Đình Lập Đạo',
        stance: 'Thực tế · Bắt đầu từ việc nhỏ giữ được hôm nay',
        quote:
          'Ngươi đứng trước ngã ba giữa sương mù mà đòi nhìn thấy đỉnh núi mười năm tới thì chân nào bước nổi? Chỉ cần chọn một lối đi thử bảy buổi sáng — nếu thấy đá sắc không hợp chân, quay ra gạch tên lối ấy khỏi bản đồ cũng là một bước tiến.'
      },
      {
        name: 'Vô Danh Lão Nhân',
        role: 'Bậc tiền bối · Thính Vũ Đình (Góc nhìn đối lập nhẹ)',
        stance: 'Khoảng lặng · Đừng vội chạy chỉ vì thấy người khác chạy',
        quote:
          'Ta từng thấy kẻ đổi bảy con đường trong một năm chỉ vì nghe tiếng trống bên làng hàng xóm. Trước khi bước thử, ngồi yên uống hết chén trà, tự hỏi: thứ ngươi sốt ruột là điều mình muốn, hay là nỗi sợ bị bỏ lại phía sau?'
      }
    ],
    practice: {
      title: 'Bài thực hành 7 ngày: Phép thử loại trừ chi phí thấp',
      t0Lock: 'T0 khóa trước ngày 1: Chưa có hướng ưu tiên; 0 buổi thử thực tế trong 30 ngày qua; hay thức khuya lướt mạng.',
      instruction:
        'Chọn 1 hướng tò mò nhất (VD: tự làm 1 bài phân tích dữ liệu nhỏ / viết 1 bài giải thích ngắn / thiết kế 1 trang mẫu). Làm đúng 3 buổi × 25 phút vào khung tỉnh táo nhất, không đọc thêm bài tìm đam mê.',
      promptQuestion: 'Ghi thử 1 phép thử nhỏ 25 phút bạn có thể làm trong 48 giờ tới (không cần hoàn hảo):',
      sampleAnswer: 'Sáng mai 07h00 ngồi 25 phút thử tự làm 1 bảng phân tích chi tiêu 3 tháng của chính mình bằng Excel, rồi ghi lại cảm giác sáng/mệt.'
    },
    feedbackOptions: [
      {
        id: 'an-fb-bored',
        label: 'Ngày 3 thử xong thấy không hợp & hơi nản vì sợ lại chọn sai',
        kind: 'friction',
        diagnosis: 'Người chơi tưởng loại trừ 1 hướng là thất bại.',
        adjustmentNodeId: 'tkc.k03.compassionate-release',
        adjustmentNote:
          'Điều chỉnh phương pháp: Đổi khung đánh giá — ghi hướng vừa thử vào Bản đồ đã loại trừ (1 dữ liệu thật quý hơn 10 giờ đoán mò). Rút ngắn buổi thử thứ 2 xuống 20 phút ở hướng hoàn toàn khác.',
        vanDaoLine: 'Thử mà biết không hợp là ngươi vừa bớt được một ngõ cụt. Đường sáng lên nhờ từng lối đã đi qua, không nhờ đoán trúng ngay lần đầu.'
      },
      {
        id: 'an-fb-tired',
        label: 'Bận đột xuất ở công ty, 2 tối liền kiệt sức không đụng được vào phép thử',
        kind: 'burnout',
        diagnosis: 'Ràng buộc năng lượng thực (không phải thiếu kỷ luật).',
        adjustmentNodeId: 'tkc.k01.recovery-floor',
        adjustmentNote:
          'Kích hoạt chốt an toàn 0A Dưỡng Thân: Không bắt làm bù ban đêm! Cắt tải tuần này, dời 1 buổi thử duy nhất sang sáng Thứ Bảy lúc tỉnh táo nhất.',
        vanDaoLine: 'Thân đã mỏi thì đèn không ép sáng. Cất sổ đêm nay, giữ giấc ngủ trước; sáng cuối tuần còn tỉnh táo ta làm đúng hai mươi phút.'
      },
      {
        id: 'an-fb-spark',
        label: 'Làm trọn 3 buổi thử 25 phút — phát hiện mình thích khâu bóc tách vấn đề hơn là giao tiếp bán hàng',
        kind: 'progress',
        diagnosis: 'Đã xuất hiện dữ liệu hành động thật đầu tiên để rời 0B sang Luyện Thể Pha 1.',
        adjustmentNodeId: 'tkc.k02.retrieval-active',
        adjustmentNote:
          'Nâng nhịp vừa sức: Giữ đúng hướng vừa sáng ra làm 1 mũi nhọn thử nghiệm 14 ngày trong Khế Ước Tuần (3 buổi/tuần × 30 phút). Chưa ôm thêm hướng thứ hai.',
        vanDaoLine: 'Ngươi đã có vết chân thật đầu tiên trên đất, không còn đi trên lời đồn. Giữ một lối này mười bốn ngày xem nền có chắc không.'
      }
    ],
    verification: {
      gateName: 'Cổng rời Phàm Nhân 0B → Luyện Thể Pha 1',
      needsAiDefense: false,
      externalWitnessType: 'Bản ghi thực tại 7 ngày + 1 tạo tác thử nghiệm thật (bảng tính / bản nháp / ghi chép có dấu ngày)',
      t1Criteria: [
        'Hoàn tất >= 3 buổi thử nhỏ có sản phẩm nháp thật (không chỉ đọc bài viết).',
        'Lập được Bản đồ Loại trừ tối thiểu 1–2 hướng không hợp dựa trên trải nghiệm thật.',
        'Chốt đúng 1 mũi nhọn thử nghiệm 14 ngày vừa với quỹ giờ thực (không vỡ giấc ngủ).'
      ],
      controlComparison:
        'Đối chứng với app to-do thường (chỉ đưa ô nhập trắng khiến An tê liệt) và AI chat phổ thông (dễ trả ra bản kế hoạch 12 bước quá đẹp nhưng không chạm được rào cản cạn năng lượng buổi tối).'
    }
  },
  {
    id: 'minh-big-goal',
    badge: 'Tình huống 2 · Khát vọng lớn, thiếu phương pháp',
    name: 'Minh (28 tuổi) — Muốn xây sản phẩm độc lập nhưng học lan man 6 tháng chưa ra gì',
    realmLabel: 'Luyện Thể Pha 3 → Luyện Khí Sơ kỳ',
    situation: 'big_goal_no_method',
    entryTrack: 'Nhánh A+ · Có khát vọng rõ, thiếu phương pháp & tiên quyết',
    summary:
      'Đi làm kỹ thuật ban ngày, mang khát vọng 2 năm xây 1 sản phẩm phần mềm độc lập. 6 tháng qua đã xem hàng chục khóa học, lưu hàng trăm bài viết, nhưng hễ tự mở file trắng viết tính năng thật gặp lỗi 2 ngày là lại nản, nhảy sang học framework mới.',
    defaultResources: {
      weeklyHours: 8,
      sleepQuality: 'ok',
      hasExternalWitness: false,
      structuralBarrier: 'none'
    },
    statements: [
      {
        id: 'minh-ev-1',
        epistemicLevel: 'evidenced',
        eventCount: 14,
        spanDays: 42,
        text: 'Trong 6 tuần qua (42 ngày), Minh hoàn thành 14 phiên xem bài giảng/đọc tài liệu (18 giờ), nhưng có 0 sản phẩm chạy được và đã đổi công cụ/framework 2 lần khi gặp lỗi khó.',
        evidenceRefs: ['14 phiên học thụ động trong Bế quan', '0 tạo tác hoàn chỉnh', '2 lần đổi mục tiêu giữa chừng']
      },
      {
        id: 'minh-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Trung bình–Cao (chưa hiệu chuẩn)',
        experimentDays: 14,
        text: 'Giả thuyết: Minh đang vướng Ảo giác năng lực do đọc thụ động (Tutorial Hell) và thiếu bước cắt 1 lát cắt sống có người dùng thật kiểm chứng — không phải vì thiếu thêm khóa học mới.',
        evidenceRefs: ['Tỷ lệ đọc/làm = 100%/0%', 'Đổi công cụ đúng lúc gặp lỗi thật'],
        unknownUnknown: 'Nhầm cảm giác xem hiểu theo người giảng với năng lực tự xây không nhìn mẫu; dùng việc học thêm công nghệ mới như cách trốn cảm giác bất lực khi sửa lỗi.',
        primaryNodeId: 'tkc.k05.vertical-slice',
        altHypothesis: {
          id: 'minh-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Trung bình (nhánh thay thế)',
          experimentDays: 14,
          text: 'Nhánh chẩn đoán thay thế: Có thể lỗ hổng thật nằm ở kiến thức tiên quyết nền tảng (K02/K04: cấu trúc dữ liệu/gỡ lỗi cơ bản) chứ không chỉ ở việc chọn phạm vi sản phẩm.',
          evidenceRefs: ['Phản biện của Minh cho thấy tắc ở nền tảng kỹ thuật cốt lõi'],
          unknownUnknown: 'Nhảy thẳng vào framework tầng cao khi thiếu 1–2 mắt xích tiên quyết ở nền tảng.',
          primaryNodeId: 'tkc.k02.retrieval-active'
        }
      },
      {
        id: 'minh-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: Ai là 3 người dùng đầu tiên ngoài đời sẽ thực sự dùng sản phẩm này của Minh, và Minh có đang nhờ AI sinh hộ toàn bộ mã nguồn mà chưa tự hiểu luồng chạy không?'
      }
    ],
    mentors: [
      {
        name: 'Thợ rèn Đào',
        role: 'Sư phụ tay nghề · Lò rèn',
        stance: 'Tay nghề gốc · Gấp sách lại, rèn 1 lưỡi chạy được trước',
        quote:
          'Cuốn phổ kiếm của ngươi sờn hết mép rồi, còn phôi sắt trên đe vẫn nguyên lớp gỉ cũ. Đóng mọi bài giảng mới mười bốn ngày. Tự tay rèn một lưỡi còn xấu nhưng cắt đứt được cành trúc — rồi ta mới chỉ chỗ cổ tay ngươi đang lệch.'
      },
      {
        name: 'Thương nhân Lâm',
        role: 'Người truyền nghề thực chiến · Sạp hàng (Góc nhìn đối lập bổ trợ)',
        stance: 'Giá trị ngoại sinh · Đừng rèn đẹp trong phòng kín nếu chẳng ai dùng',
        quote:
          'Đào chỉ lo thép có cứng không, còn ta hỏi: ngươi rèn xong thì ai chịu cầm nó ra ruộng? Trước khi bỏ thêm hai tuần sửa cho đẹp, mang bản thô ra đặt trước mặt ba người cần việc ấy xem họ có chịu dùng năm phút không đã.'
      }
    ],
    practice: {
      title: 'Bài thực hành 14 ngày: Tự Vấn Kiếm + Cắt 1 Lát Cắt Sống (T0 → T1)',
      t0Lock: 'T0 khóa trước ngày 1: Chưa có sản phẩm chạy độc lập; gặp lỗi >48h thường bỏ đổi công cụ; 0 người dùng ngoài đời.',
      instruction:
        'Khóa toàn bộ khóa học mới 14 ngày. Chỉ dựng đúng 1 tính năng lõi nhỏ nhất chạy được trên trình duyệt/máy thật. Trước khi tra cứu/hỏi AI, dành 60 giây tự viết ra giả thuyết nguyên nhân lỗi (Tự Vấn Kiếm).',
      promptQuestion: 'Thực hành Tự Vấn Kiếm 60 giây: Hãy tự ghi bằng lời của bạn 1 lát cắt sống tối thiểu (làm xong trong 14 ngày) và 1 lỗ hổng lớn nhất có thể khiến nó kẹt:',
      sampleAnswer: 'Lát cắt sống: 1 công cụ ghi chi tiêu 1 màn hình xuất CSV dùng được ngay cho 3 bạn đồng nghiệp. Lỗ hổng lớn nhất: mình hay sa đà làm tính năng đăng nhập/giao diện đẹp rồi bỏ dở trước khi có bản chạy.'
    },
    feedbackOptions: [
      {
        id: 'minh-fb-stuck',
        label: 'Ngày 5 kẹt 1 lỗi khó suốt 3 ngày — rất muốn bỏ sang công nghệ khác nhanh hơn',
        kind: 'method_hopping',
        diagnosis: 'Tín hiệu điển hình của Method-Hopping (trốn ma sát bằng cách đổi công cụ).',
        adjustmentNodeId: 'tkc.k02.deliberate-practice',
        adjustmentNote:
          'Kích hoạt phanh chống nhảy phương pháp: Cấm đổi công nghệ trong 14 ngày! Thu hẹp bài toán lỗi thành 1 tệp tái hiện tối giản 20 dòng (Chùy Luyện lỗi gốc) và hỏi đúng 1 đồng nghiệp/cộng đồng với bản tóm tắt 1 trang.',
        vanDaoLine: 'Đổi công cụ lúc sắt vừa nóng chỉ khiến ngươi quay lại từ đầu thêm lần thứ ba. Tách đúng vết nứt nhỏ nhất ra mà đập; qua được chỗ này, tay nghề ngươi mới thật sự lên một bậc.'
      },
      {
        id: 'minh-fb-ai',
        label: 'Nhờ AI viết hộ gần hết mã nên chạy xong trong 4 ngày — nhưng giờ sửa nhỏ là không hiểu gì',
        kind: 'ai_illusion',
        diagnosis: 'Hiệu ứng Bastani et al. (2024): tăng tốc tức thì khi có AI nhưng rỗng năng lực gốc khi tắt AI.',
        adjustmentNodeId: 'tkc.k02.retrieval-active',
        adjustmentNote:
          'Điều chỉnh bắt buộc (đã tự động khóa yêu cầu Bản Tự Bảo Vệ ở Bước 6): Chạy bài Tự Vấn Kiếm không AI — tự giải thích lại từng khối logic chính và viết lại bằng tay đúng 1 hàm lõi không copy-paste trước khi qua Cổng 3.',
        vanDaoLine: 'Kiếm mượn chém đứt cỏ rất nhanh, nhưng buông tay người cho mượn ra thì ngươi cầm gì? Gấp trợ lý lại ba phút, tự nói rõ đường đi của lưỡi kiếm bằng chính lời ngươi.'
      },
      {
        id: 'minh-fb-shipped',
        label: 'Hoàn tất bản thô ngày 11 và đưa 3 người thật dùng thử — họ chỉ ra 2 lỗi thực tế chưa từng nghĩ tới',
        kind: 'progress',
        diagnosis: 'Chạm đúng Nhân chứng Ngoại sinh Loại 2 (người dùng thật) — đã phá vòng khép kín tự học.',
        adjustmentNodeId: 'tkc.k08.external-witness',
        adjustmentNote:
          'Chuyển sang pha tinh chỉnh theo phản hồi ngoại sinh: sửa đúng 2 lỗi người dùng gặp, sau đó bước vào Kỳ Tĩnh Mạch 14 ngày không gamification để xác lập Luyện Khí Sơ kỳ.',
        vanDaoLine: 'Ba người dùng thật vừa dạy ngươi bài học mà sáu tháng xem sách không có. Giữ hai vết sửa ấy, rồi bước vào mười bốn ngày tĩnh mạch xem tự tay ngươi đứng vững tới đâu.'
      }
    ],
    verification: {
      gateName: 'Bộ 4 Cổng Đột Phá Luyện Khí Sơ kỳ (Hợp đồng 3 Lớp)',
      needsAiDefense: true,
      externalWitnessType: 'Nhân chứng Loại 2 (3 người dùng thật) hoặc Loại 3 (phát hành công khai có commit/demo chạy thực)',
      t1Criteria: [
        'Cổng 1: Bản lát cắt sống T1 chạy thực, khác hẳn T0 (0 sản phẩm), có con trỏ chứng thực ngoại sinh.',
        'Cổng 2: Tự xử lý được 1 biến thể yêu cầu mới của người dùng không có trong tutorial gốc (Chuyển giao).',
        'Cổng 3: Qua Kỳ Tĩnh Mạch 14 ngày + Bản Tự Bảo Vệ 3 phút KHÔNG AI (vô hiệu nút dán) giải thích được kiến trúc tự làm.',
        'Cổng 4: Giữ ngưỡng sàn giấc ngủ, không thức trắng đêm để chạy nước rút lấy thành tích.'
      ],
      controlComparison:
        'Đối chứng với AI phổ thông (tăng điểm tức thì khi có AI nhưng sụt giảm khi tắt AI trong nghiên cứu Bastani et al. 2024): Thiên Mệnh chặn ảo giác bằng khóa T0, Nhân chứng Ngoại sinh và Bản Tự Bảo Vệ không dán.'
    }
  },
  {
    id: 'linh-plateau',
    badge: 'Tình huống 3 · Năng lực cao gặp Bình cảnh',
    name: 'Linh (34 tuổi) — Chuyên gia 8 năm kinh nghiệm, đi ngang 2 năm & kẹt nút cổ chai cá nhân',
    realmLabel: 'Luyện Khí Trung/Hậu kỳ → Trúc Cơ Sơ kỳ (Cửa vào RPL · vẫn đủ 3 cổng nền)',
    situation: 'plateau_automation',
    entryTrack: 'Nhánh B · Định vị nhanh RPL (Bỏ Pha Học vỡ lòng, vẫn giữ Cổng 2–3–4)',
    summary:
      'Trưởng nhóm thiết kế/kỹ thuật 8 năm kinh nghiệm, làm cực nhanh và chắc tay. Nhưng 2 năm nay năng lực và tầm ảnh hưởng đi ngang: việc khó nào cũng phải tự tay làm mới yên tâm, đọc sách đại chúng thấy quá nông, hỏi AI phổ thông chỉ toàn nhận lời khen xu nịnh.',
    defaultResources: {
      weeklyHours: 6,
      sleepQuality: 'ok',
      hasExternalWitness: true,
      structuralBarrier: 'none'
    },
    statements: [
      {
        id: 'linh-ev-1',
        epistemicLevel: 'evidenced',
        eventCount: 12,
        spanDays: 180,
        text: 'Qua 12 chu kỳ dự án gần nhất (6 tháng / 180 ngày), 100% đầu ra lõi đạt chuẩn nhưng 78% khối lượng trực tiếp vẫn qua tay Linh sửa phút cuối; chỉ số thời gian/giá trị không đổi trong 24 tháng.',
        evidenceRefs: ['12 chu kỳ bàn giao liên tiếp trong 180 ngày', '78% nút duyệt/sửa cuối tập trung vào 1 người']
      },
      {
        id: 'linh-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Trung bình–Cao (chưa hiệu chuẩn)',
        experimentDays: 28,
        text: 'Giả thuyết phản biện: Bình cảnh của Linh không phải do thiếu chăm chỉ hay thiếu thêm kỹ năng lẻ — mà do chính sự giỏi và nhanh của tay nghề cũ đang biến Linh thành nút cổ chai cá nhân và khiến Linh né tránh Pha Tụt (Dip) khi chuyển sang xây hệ thống.',
        evidenceRefs: ['Tự tay sửa 78% đầu ra vì tự làm cho nhanh', 'Đi ngang 24 tháng dù làm việc cường độ cao'],
        unknownUnknown: 'Đích thân làm tốt mọi việc từng giúp Linh lên bậc Luyện Khí, nhưng nay chính thói quen đó đang khóa chặt cửa bước sang Trúc Cơ.',
        primaryNodeId: 'tkc.k06.stop-loss-dip',
        altHypothesis: {
          id: 'linh-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Trung bình (nhánh thay thế)',
          experimentDays: 28,
          text: 'Nhánh chẩn đoán thay thế: Nếu bối cảnh của Linh là làm độc lập (hộ 1 người) không muốn xây đội nhóm, bình cảnh đến từ việc bài toán/tệp khách hàng hiện tại đã chạm trần giá trị — cần xoay trục sang bài toán khó hơn và công cụ hóa quy trình.',
          evidenceRefs: ['Phản biện của Linh bác bỏ giả định mở rộng quản trị nhân sự'],
          unknownUnknown: 'Cố tối ưu hiệu suất trong một thị trường/bài toán vốn có trần thấp thay vì đổi tầng bài toán.',
          primaryNodeId: 'tkc.k08.bottleneck-leverage'
        }
      },
      {
        id: 'linh-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: Trong 6 tháng tới, Linh chọn con đường chuyên gia độc lập siêu đòn bẩy hay kiến trúc sư dẫn dắt hệ thống/đội nhóm, và biên rủi ro Linh chấp nhận được cho 4 tuần Pha Tụt là bao nhiêu?'
      }
    ],
    mentors: [
      {
        name: 'Tạ Vân',
        role: 'Người vẽ bản đồ · Hiên Tàng Kinh Các',
        stance: 'Phá vùng quen tay · Chấp nhận chân lấm bùn ở Pha Tụt',
        quote:
          'Lối mòn này ngươi đi thuộc đến mức nhắm mắt cũng qua cầu. Nhưng bản đồ cũ không vẽ đoạn sạt bên kia đèo. Muốn đổi tầng, phải chịu hai tuần đầu chậm hơn tay cũ — nếu cứ thấy chậm lại rút về lối quen thì hai năm nữa ngươi vẫn đứng đúng chỗ này.'
      },
      {
        name: 'Thương nhân Lâm',
        role: 'Người thực chiến · Sạp hàng (Góc nhìn đối lập cân bằng)',
        stance: 'Quản trị rủi ro · Đặt mốc dừng lỗ trước khi phá cách cũ',
        quote:
          'Đổi cốt là đúng, nhưng đừng đập bỏ cả gian hàng đang nuôi cơm chỉ vì thích cảm giác mới. Tách đúng một công đoạn lặp ra làm quy trình thử trong bốn tuần, đặt sẵn thước đo dừng lỗ — có lời thật mới nhân rộng.'
      }
    ],
    practice: {
      title: 'Bài thực hành 28 ngày: Kỳ Đổi Cốt (Plateau–Dip–Leap) + Pre-mortem',
      t0Lock: 'T0 khóa trước ngày 1: 78% đầu ra phải tự sửa tay; 0 quy trình/công cụ chạy độc lập không cần Linh đứng sát; 24 tháng đi ngang.',
      instruction:
        'Bước 1: Viết 1 Pre-mortem (2 lý do thật khiến nỗ lực đổi cách làm có thể sụp). Bước 2: Tách đúng 1 công đoạn lặp chiếm trên 30% thời gian sang quy trình chuẩn hóa/công cụ hoặc giao kèm tiêu chí nghiệm thu rõ trong 28 ngày. Khóa mốc dừng lỗ ở Ngày 28.',
      promptQuestion: 'Thực hành Pre-mortem & Chọn nút cổ chai: Công đoạn nào đang hút nhiều thời gian nhất của bạn, và lý do thật nhất khiến bạn hay giật lại tự làm là gì?',
      sampleAnswer: 'Công đoạn rà soát bản thiết kế định kỳ chiếm 10h/tuần. Lý do hay giật lại làm: mình chỉ giữ chuẩn chất lượng trong đầu chứ chưa viết thành bảng tiêu chí 5 điểm cho người khác tự kiểm.'
    },
    feedbackOptions: [
      {
        id: 'linh-fb-dip',
        label: 'Tuần 1–2 hiệu suất giảm ~25%, đầu ra thô hơn lúc tự làm, rất khó chịu muốn nhảy vào sửa hộ',
        kind: 'dip',
        diagnosis: 'Đúng Pha Tụt (Dip) điển hình của Gray & Lindstedt (2017) khi chuyển từ thao tác trực tiếp sang thiết kế hệ thống.',
        adjustmentNodeId: 'tkc.k08.bottleneck-leverage',
        adjustmentNote:
          'Giữ vững mốc dừng lỗ 28 ngày (không rút về cách cũ ở Tuần 2!): Thay vì sửa hộ sản phẩm, chỉ sửa bảng tiêu chí/quy trình ở đúng chỗ gây sai lặp lại để lần 3 tự chạy sạch hơn.',
        vanDaoLine: 'Đó chính là cái giá của Pha Tụt. Nếu hôm nay ngươi cầm búa đập hộ cho xong việc, tuần sau ngươi vẫn phải đứng canh lò cả đời. Hãy sửa cái khuôn, đừng sửa từng chiếc đinh.'
      },
      {
        id: 'linh-fb-wrong-bet',
        label: 'Đến tuần 4, công đoạn chọn tách quá đặc thù nên tốn công viết quy trình gấp đôi tự làm',
        kind: 'stop_loss',
        diagnosis: 'Chạm điều kiện Dừng Lỗ hợp lệ (phân biệt Dip tự nhiên với chọn sai điểm đòn bẩy).',
        adjustmentNodeId: 'tkc.k06.inversion-premortem',
        adjustmentNote:
          'Kích hoạt Dừng Lỗ sạch sẽ không cố chấp: Dừng quy trình hóa công đoạn đặc thù đó; dùng Pre-mortem chọn lại công đoạn có tần suất lặp cao hơn (hoặc chuyển sang bài toán giá trị biên cao hơn).',
        vanDaoLine: 'Dừng đúng ngày đã hẹn là bản lĩnh của bậc Trúc Cơ, không phải thua cuộc. Ngươi vừa biết rõ chỗ nào cần tay người giữ, chỗ nào mới đáng dựng hệ thống.'
      },
      {
        id: 'linh-fb-leap',
        label: 'Sang tuần 4, quy trình/công cụ mới chạy ổn 2 chu kỳ liên tiếp, giải phóng 6h/tuần để giải bài toán chiến lược mới',
        kind: 'progress',
        diagnosis: 'Đã đi trọn chu kỳ Plateau → Dip → Leap và mở cánh cửa kiểm định Trúc Cơ Sơ kỳ.',
        adjustmentNodeId: 'tkc.k08.external-witness',
        adjustmentNote:
          'Ghi nhận tạo tác tái cấu trúc vào Giáp Cốt Lục; chuyển 6 giờ vừa giải phóng vào 1 dự án đa biến chân trời 3–6 tháng và duy trì Lớp 2 Sung mãn qua ít nhất 2 chu kỳ thực tế.',
        vanDaoLine: 'Đó là lần đầu năng lực của ngươi vẫn chảy khi bàn tay ngươi không chạm trực tiếp vào từng chi tiết. Đường Trúc Cơ bắt đầu từ bước này.'
      }
    ],
    verification: {
      gateName: 'Cổng Luyện Khí Hậu kỳ → Trúc Cơ Sơ kỳ (Đối chiếu trước–sau tái cấu trúc & 4 Cổng Trúc Cơ)',
      needsAiDefense: false,
      externalWitnessType: 'Nhân chứng Loại 4 (đồng nghiệp/đội nhóm vận hành thật) + Loại 2 (khách hàng/kết quả dự án không sụt chất lượng)',
      t1Criteria: [
        'Cổng nền RPL (Cổng 2–3–4): Giữ chuẩn chuyển giao đa bối cảnh, tự lập không cần gamification app, không vỡ sức khỏe nền.',
        'Có hồ sơ so sánh T0 vs T1 chứng minh đã giải phóng thời gian thao tác lặp mà chất lượng đầu ra ngoại sinh vẫn đạt chuẩn.',
        'Có nhật ký vượt Pha Tụt (hoặc kích hoạt Dừng Lỗ có kỷ luật) — không tự lừa dối bằng thành tích lặp quen tay.',
        'Định hướng Bộ 4 Cổng Trúc Cơ: Trạng thái Lớp 2 (Khí Mạch Hiện Hành) duy trì Sung mãn qua >= 2 chu kỳ hệ thống thực (cấm rửa chuỗi bằng sprint 7 ngày).'
      ],
      controlComparison:
        'Đối chứng với AI phổ thông (thường khen bạn rất xuất sắc rồi liệt kê mẹo quản lý chung chung): Thiên Mệnh mở thẳng cửa RPL, dám phản biện chính điểm mạnh cũ đang thành nút cổ chai, và đặt mốc Dừng Lỗ 28 ngày chống cố chấp.'
    }
  }
]);

// C3 + C7: Rẽ nhánh đầy đủ 3 hoàn cảnh khác nhau cho chế độ Tự nhập (0A kiệt sức / Người mới / Chuyên gia RPL)
export function createCustomScenario({
  name = 'Lữ khách',
  goal = '',
  situation = 'lost_direction',
  weeklyHours = 5,
  sleepQuality = 'ok',
  hasExternalWitness = false,
  structuralBarrier = 'none'
} = {}) {
  const cleanName = String(name || 'Lữ khách').trim().slice(0, 40) || 'Lữ khách';
  const cleanGoal =
    String(goal || '').trim().slice(0, 160) ||
    (situation === 'lost_direction'
      ? 'Đang tìm hướng đi qua phép thử nhỏ 7 ngày'
      : situation === 'plateau_automation'
        ? 'Phá bình cảnh và nâng đòn bẩy công việc hiện tại'
        : 'Xác định và làm chủ một kỹ năng mới có đầu ra thực');

  const is0A = sleepQuality === 'depleted';
  const isRpl = !is0A && situation === 'plateau_automation';
  const primaryNode = is0A
    ? 'tkc.k01.recovery-floor'
    : isRpl
      ? 'tkc.k06.stop-loss-dip'
      : situation === 'big_goal_no_method'
        ? 'tkc.k05.vertical-slice'
        : 'tkc.k05.micro-exclusion';

  const mentors = is0A
    ? [
        {
          name: 'Người giữ đèn',
          role: 'Người chăm nơi tĩnh tu · Đèn Tĩnh Thất',
          stance: 'Hồi phục trước · Không thúc ép khi cạn sức',
          quote: 'Ngươi đang mệt thật, không phải lười. Tối nay cất hết danh sách việc lớn lại, giữ đúng một giấc ngủ trọn rồi sáng mai tính bước nhỏ nhất.'
        },
        {
          name: 'Trưởng làng An',
          role: 'Người dẫn đường · Đình Lập Đạo',
          stance: 'Cắt tải có nguyên tắc · Ấn Dưỡng Thương',
          quote: 'Sổ thôn có Ấn Dưỡng Thương cho lúc thân thể kiệt lực. Giữ đúng một việc sống còn, phần còn lại gác sang tuần sau không hề có tội.'
        }
      ]
    : isRpl
      ? [
          {
            name: 'Tạ Vân',
            role: 'Người vẽ bản đồ · Hiên Tàng Kinh Các',
            stance: 'Phá vùng tự động hóa · Chấp nhận Pha Tụt ngắn hạn',
            quote: `Với nền kinh nghiệm sẵn có, điều kéo ${cleanName} đứng yên ở "${cleanGoal}" thường không phải thiếu bài vỡ lòng — mà là lối quen cũ đã chạm trần.`
          },
          {
            name: 'Thương nhân Lâm',
            role: 'Người thực chiến · Sạp hàng (Góc nhìn đối lập cân bằng)',
            stance: 'Kiểm chứng đòn bẩy & Đặt mốc dừng lỗ 28 ngày',
            quote: 'Đừng đập bỏ cái đang chạy tốt khi chưa định rõ thước đo. Tách một nút cổ chai cụ thể, đặt mốc dừng lỗ bốn tuần rồi hãy mở rộng.'
          }
        ]
      : [
          {
            name: 'Trưởng làng An',
            role: 'Người dẫn đường · Đình Lập Đạo',
            stance: 'Giữ nhịp vừa sức với quỹ giờ thật',
            quote: `Với ${weeklyHours} giờ tỉnh táo mỗi tuần, đừng viết ra bản kế hoạch của người có hai mươi giờ. Giữ đúng một việc lõi làm được trọn vẹn đã là hơn chín phần thiên hạ rồi.`
          },
          {
            name: 'Thợ rèn Đào',
            role: 'Sư phụ tay nghề · Lò rèn',
            stance: 'Kiểm chứng bằng đầu ra thực tế',
            quote: 'Nói muốn rèn gì thì dễ. Hết bảy ngày tới, mang cho ta xem đúng một mảnh vật thật ngươi tự tay làm ra — dù còn thô cũng được.'
          }
        ];

  const practice = is0A
    ? {
        title: 'Kế hoạch 0A Dưỡng Thân (7 ngày phục hồi nền trước khi đặt chuẩn)',
        t0Lock: `T0 ghi nhận trạng thái kiệt sức 0A (${weeklyHours}h/tuần) — chưa khóa chuẩn kỹ năng để tránh mốc nền thấp giả.`,
        instruction: 'Cắt tối thiểu 50% việc không khẩn cấp, chốt giờ ngủ cố định, và chỉ giữ 1 thao tác nhỏ dưới 15 phút/ngày.',
        promptQuestion: 'Ghi đúng 2 việc thừa bạn sẽ chủ động cất trong 7 ngày tới để lấy lại giấc ngủ:',
        sampleAnswer: 'Cất việc học khóa mới buổi tối và dừng nhận việc ngoài giờ 7 ngày; ưu tiên ngủ trước 23h00.'
      }
    : isRpl
      ? {
          title: `Kỳ Đổi Cốt 28 ngày (RPL) cho: ${cleanGoal}`,
          t0Lock: `T0 khóa trước ngày 1 (cửa RPL): Nút cổ chai hiện tại của "${cleanGoal}" với quỹ ${weeklyHours}h/tuần.`,
          instruction: 'Viết 1 Pre-mortem (2 rủi ro thật nhất), chọn đúng 1 ca biên khó hoặc 1 công đoạn cần hệ thống hóa, khóa mốc dừng lỗ ở Ngày 28.',
          promptQuestion: 'Chỉ tên 1 thói quen/quy trình cũ đang kìm trần của bạn và phép thử tái cấu trúc trong 28 ngày tới:',
          sampleAnswer: `Tách 1 công đoạn lặp lõi trong "${cleanGoal}" thành quy trình/tiêu chí chuẩn, chấp nhận chậm 2 tuần đầu và rà soát dừng lỗ ở ngày 28.`
        }
      : {
          title: `Bài thực hành 7–14 ngày cho: ${cleanGoal}`,
          t0Lock: `T0 khóa trước ngày 1: Bắt đầu với quỹ ${weeklyHours} giờ/tuần cho "${cleanGoal}".`,
          instruction: `Đóng bớt tài liệu lan man; dành đúng 3 khối trong quỹ ${weeklyHours} giờ tuần này để làm ra 1 đầu ra thử nghiệm cụ thể.`,
          promptQuestion: 'Viết 1 hành động cụ thể nhất bạn sẽ tự làm trong 48 giờ tới để kiểm chứng hướng đi này:',
          sampleAnswer: `Hoàn thành 1 khối 25 phút đầu tiên tạo bản nháp thô cho "${cleanGoal}" không tìm thêm lý thuyết mới.`
        };

  const feedbackOptions = isRpl
    ? [
        {
          id: 'custom-fb-dip',
          label: 'Tuần 1–2 gặp Pha Tụt (chậm hơn cách cũ ~20–30%), muốn quay lại làm theo lối quen',
          kind: 'dip',
          diagnosis: 'Pha Tụt tự nhiên khi rời vùng tự động hóa (Gray & Lindstedt, 2017).',
          adjustmentNodeId: 'tkc.k08.bottleneck-leverage',
          adjustmentNote: 'Giữ mốc dừng lỗ 28 ngày, sửa tiêu chí/quy trình thay vì nhảy lại làm tay hộ toàn bộ.',
          vanDaoLine: 'Đổi thế thì tuần đầu tay phải ngượng. Đừng vội rút về lối cũ trước ngày hẹn dừng lỗ.'
        },
        {
          id: 'custom-fb-burnout',
          label: 'Áp lực công việc/gia đình dồn dập khiến mất ngủ và cạn năng lượng (0A)',
          kind: 'burnout',
          diagnosis: 'Ràng buộc năng lượng cấp vượt ngưỡng chịu tải.',
          adjustmentNodeId: 'tkc.k01.recovery-floor',
          adjustmentNote: 'Kích hoạt chốt 0A Dưỡng Thân: tạm dừng Kỳ Đổi Cốt, bảo vệ giấc ngủ 7 ngày trước khi tiếp tục.',
          vanDaoLine: 'Đèn cạn dầu thì không bàn chuyện trèo đèo. Dưỡng thân trước, đường vẫn còn đó.'
        },
        {
          id: 'custom-fb-progress',
          label: 'Hoàn tất chu kỳ thử nghiệm đầu tiên và thấy rõ chỉ số cải thiện ngoài đời',
          kind: 'progress',
          diagnosis: 'Đã có bằng chứng bước nhảy đầu tiên để chuyển sang đối chiếu ngoại sinh.',
          adjustmentNodeId: 'tkc.k08.external-witness',
          adjustmentNote: 'Đối chiếu đầu ra với Nhân chứng Ngoại sinh và duy trì ổn định qua chu kỳ thứ 2 (Lớp 2 Sung mãn).',
          vanDaoLine: 'Một chu kỳ chạy vững có giá trị hơn trăm trang lý thuyết. Giờ hãy thử qua chu kỳ thứ hai.'
        }
      ]
    : [
        {
          id: 'custom-fb-friction',
          label: 'Gặp ma sát / bị gián đoạn ngoài dự kiến, chưa hoàn thành đủ',
          kind: 'friction',
          diagnosis: 'Phạm vi hoặc nhịp ban đầu vẫn vượt tải thực tế.',
          adjustmentNodeId: 'tkc.k03.compassionate-release',
          adjustmentNote: 'Thu nhỏ bước thực hành xuống 1/2 thời lượng và dời vào khung giờ ít bị chen ngang nhất.',
          vanDaoLine: 'Vấp lần đầu không phải để tự trách — mà để đo lại đúng sức chân mình trên con đường thật.'
        },
        {
          id: 'custom-fb-burnout',
          label: 'Mất ngủ / kiệt sức vì công việc hoặc gia đình đột xuất (0A)',
          kind: 'burnout',
          diagnosis: 'Ràng buộc sinh học/hoàn cảnh (không phải thiếu ý chí).',
          adjustmentNodeId: 'tkc.k01.recovery-floor',
          adjustmentNote: 'Kích hoạt chốt 0A Dưỡng Thân: cắt tải 7 ngày, không ép làm bù ban đêm.',
          vanDaoLine: 'Thân đã mỏi thì đèn không ép sáng. Nghỉ cho tròn giấc trước đã.'
        },
        {
          id: 'custom-fb-progress',
          label: 'Hoàn thành bản nháp/thử nghiệm đầu tiên và nhìn rõ bước kế tiếp',
          kind: 'progress',
          diagnosis: 'Đã tạo được dữ liệu thực đầu tiên để chuyển sang vòng kiểm chứng ngoại sinh.',
          adjustmentNodeId: 'tkc.k08.external-witness',
          adjustmentNote: 'Mang bản nháp đầu tiên tới 1 Nhân chứng Ngoại sinh (người dùng, đồng nghiệp hoặc mốc kiểm chuẩn) để lấy phản hồi thật.',
          vanDaoLine: 'Một bước có dấu vết ngoài đời hơn trăm trang dự định trên giấy. Giờ hãy để thực tại soi lại bước ấy.'
        }
      ];

  return {
    id: 'custom-self',
    badge: 'Tình huống tự nhập · Kiểm chứng trực tiếp',
    name: `${cleanName} — ${cleanGoal}`,
    realmLabel: is0A
      ? 'Phàm Nhân · 0A Dưỡng Thân (Tự động bảo vệ)'
      : isRpl
        ? 'Luyện Khí Trung/Hậu kỳ · Cửa vào RPL'
        : situation === 'big_goal_no_method'
          ? 'Luyện Thể Pha 3 → Luyện Khí'
          : 'Phàm Nhân · 0B Minh Hiện Trạng',
    situation,
    entryTrack: isRpl ? 'Nhánh B · RPL (Bỏ bài vỡ lòng, giữ 3 cổng nền)' : 'Nhánh A · Khởi hành thực tế',
    summary: `Mục tiêu tự nhập: "${cleanGoal}". Quỹ giờ tỉnh táo: ${weeklyHours} giờ/tuần.`,
    defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
    statements: [
      {
        id: 'custom-unk-1',
        epistemicLevel: 'unknown',
        text: `Vùng Thiên Cơ chưa biết: Đây là phiên đầu tiên (0 dữ liệu lịch sử). Thiên Cơ chưa thể đưa ra nhận định Cấp 1 về thói quen dài hạn của ${cleanName} — mọi hướng dẫn dưới đây đều là giả thuyết thử nghiệm chờ kết quả thực ngoài đời.`
      },
      {
        id: 'custom-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Thấp–Trung bình (phiên khởi đầu)',
        experimentDays: isRpl ? 28 : 7,
        text: is0A
          ? `Giả thuyết ưu tiên: Trước khi theo đuổi "${cleanGoal}", điểm nghẽn số 1 hiện tại là nền năng lượng cạn kiệt — cần 7 ngày phục hồi 0A trước.`
          : isRpl
            ? `Giả thuyết khởi điểm (RPL) cho "${cleanGoal}": Điểm nghẽn nằm ở vùng tự động hóa/nút cổ chai hiện tại, cần 1 phép thử tái cấu trúc có mốc dừng lỗ 28 ngày.`
            : `Giả thuyết khởi điểm cho "${cleanGoal}": Chuyển ngay từ suy nghĩ tổng quát sang 1 lát cắt thực hành nhỏ có phản hồi thực trong 7–14 ngày với quỹ ${weeklyHours} giờ/tuần.`,
        evidenceRefs: [`Khai báo đầu vào: ${weeklyHours}h/tuần, trạng thái năng lượng=${sleepQuality}`],
        unknownUnknown: isRpl
          ? 'Tiếp tục tối ưu kỹ năng quen tay cũ thay vì chỉ mặt nút cổ chai hệ thống.'
          : 'Đặt kế hoạch theo cảm hứng mà chưa kiểm tra xem quỹ giờ thực và nguồn phản hồi ngoại sinh có đỡ nổi hay không.',
        primaryNodeId: primaryNode,
        altHypothesis: {
          id: 'custom-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Thấp (nhánh thay thế)',
          experimentDays: 7,
          text: 'Nhánh thay thế: Cắt bớt cam kết hiện tại (Release) để tạo khoảng trống tỉnh táo trước khi bắt đầu bước kỹ thuật đầu tiên.',
          evidenceRefs: ['Người chơi bác bỏ giả thuyết khởi điểm'],
          unknownUnknown: 'Thiếu khoảng trống thời gian thật do chưa dám cất bớt việc cũ.',
          primaryNodeId: 'tkc.k03.compassionate-release'
        }
      }
    ],
    mentors,
    practice,
    feedbackOptions,
    verification: {
      gateName: is0A
        ? 'Xác nhận Hồi phục nền 0A (Chưa chấm năng lực kỹ năng)'
        : isRpl
          ? 'Kiểm chứng vòng Kỳ Đổi Cốt (RPL · Giữ Cổng 2–3–4)'
          : 'Kiểm chứng vòng lặp đầu tiên (Hợp đồng 3 Lớp)',
      needsAiDefense: situation === 'big_goal_no_method',
      externalWitnessType: hasExternalWitness
        ? 'Nhân chứng Ngoại sinh đã có sẵn theo khai báo của bạn'
        : 'Cần chọn 1 trong 4 Loại Nhân chứng Ngoại sinh trước khi xác nhận T1',
      t1Criteria: is0A
        ? [
            'Cắt giảm được ít nhất 50% việc thừa không khẩn cấp trong 7 ngày.',
            'Khôi phục được khung giờ ngủ cơ bản không làm bù ban đêm.',
            'Sẵn sàng tự đánh giá lại trước khi mở khóa chuẩn kỹ năng mới.'
          ]
        : [
            'Có 1 đầu ra/tạo tác cụ thể so sánh được với mốc T0 đã khóa.',
            'Ghi lại 1 điều mới nhận ra về chính mình hoặc về phương pháp (Nghiệm).',
            'Không đánh đổi giấc ngủ hay sức khỏe nền để đạt tiến độ ngắn hạn.'
          ],
      controlComparison: 'Mọi nhận định đầu vào đều giữ trung thực ở Cấp 2/Cấp 3 (chưa bịa nhận định Cấp 1 khi chưa có >=5 sự kiện qua >=14 ngày).'
    }
  };
}
