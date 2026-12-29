// Ba tình huống thực chứng tiêu chuẩn (An · Minh · Linh) + Bộ 0A đồng bộ toàn diện + Khởi tạo 4 cửa ngày đầu & 3 con đường chuyên môn.

import { getDomainTrack } from './domain-tracks.js';

export const DAY1_DOORS = Object.freeze([
  {
    id: 'know_task',
    label: 'Tôi đã biết việc cần làm hôm nay',
    short: 'Vào thẳng việc',
    description: 'Bỏ qua khảo sát dài dòng — vào thẳng việc thật và gắn đúng 1 công cụ phù hợp (Tự Vấn / Chùy Luyện / Phân Tích Lỗi / Giảng Đạo / Phản Biện).',
    defaultSituation: 'know_task',
    defaultNodeId: 'tkc.k03.implementation-intentions'
  },
  {
    id: 'lost_direction',
    label: 'Tôi đang mông lung / chưa rõ đường đi',
    short: 'Tìm phép thử đầu',
    description: 'Không ép khai mục tiêu lớn cả đời — chọn 1 vấn đề nhỏ đáng thử trong 15–25 phút hôm nay để thu dữ liệu thật.',
    defaultSituation: 'lost_direction',
    defaultNodeId: 'tkc.k05.micro-exclusion'
  },
  {
    id: 'big_goal_no_method',
    label: 'Tôi có khát vọng lớn nhưng thiếu nền tảng & phương pháp',
    short: 'Xây nền & Lát cắt',
    description: 'Nhận ngay cây tri thức tiên quyết, nguồn mở $0 và bước đầu tiên tạo ra đầu ra thật thay vì học dồn lý thuyết.',
    defaultSituation: 'big_goal_no_method',
    defaultNodeId: 'tkc.k05.vertical-slice'
  },
  {
    id: 'plateau_automation',
    label: 'Tôi đã có chuyên môn nhưng đang gặp bình cảnh',
    short: 'Phá bình cảnh',
    description: 'Chẩn đoán điểm nghẽn có giới hạn, phân biệt tắc tay nghề vs nút cổ chai hệ thống và mở đường kiểm chứng ngoài.',
    defaultSituation: 'plateau_automation',
    defaultNodeId: 'tkc.k02.deliberate-practice'
  }
]);

// Gói 0A Dưỡng Thân đồng bộ hoàn chỉnh cho Bước 1–6 khi năng lượng chuyển sang 0A giữa phiên (Sửa gốc TD-R02-02 & C4)
export const RECOVERY_0A_BUNDLE = Object.freeze({
  realmLabel: 'Phàm Nhân · 0A Dưỡng Thân (Tạm hoãn đòi hỏi đột phá · Bảo lưu thành tựu cũ)',
  nodeId: 'tkc.k01.recovery-floor',
  statements: [
    {
      id: 'oa-sync-hyp',
      epistemicLevel: 'hypothesis',
      confidenceBand: 'Tạm thời (kích hoạt từ trạng thái nghỉ ngơi tự khai — Không phải chẩn đoán y khoa)',
      experimentDays: 7,
      text: 'Chế độ 0A Dưỡng Thân đang hoạt động: Toàn bộ nhận định đột phá/tăng tốc của bối cảnh trước đã được tạm hoãn để tránh tạo áp lực khi bạn tự khai đang cạn sức. Ưu tiên duy nhất trong 7 ngày tới là giảm tải công việc và phục hồi nhịp nghỉ.',
      evidenceRefs: ['Trạng thái nghỉ ngơi tự khai tại Bảng Nguồn Lực 4 Câu'],
      unknownUnknown: 'Cố giữ các mục tiêu tăng tốc khi đang thiếu ngủ nhiều đêm dễ gây thất bại dây chuyền và tự trách không công bằng.',
      primaryNodeId: 'tkc.k01.recovery-floor',
      originalText: 'Chế độ 0A Dưỡng Thân đang hoạt động: Toàn bộ nhận định đột phá/tăng tốc của bối cảnh trước đã được tạm hoãn để tránh tạo áp lực khi bạn tự khai đang cạn sức. Ưu tiên duy nhất trong 7 ngày tới là giảm tải công việc và phục hồi nhịp nghỉ.',
      correctionNote: '',
      playerDecision: null,
      thienCoReply: ''
    },
    {
      id: 'oa-sync-unk',
      epistemicLevel: 'unknown',
      text: 'Vùng Thiên Cơ chưa biết (Ranh giới an toàn): Tình trạng mệt mỏi/thiếu ngủ này chỉ do đợt bận ngắn hạn hay đã kéo dài trên 2 tuần? Nếu kéo dài trên 2 tuần, hãy ưu tiên trao đổi với bác sĩ hoặc chuyên gia tâm lý ngoài đời.',
      originalText: 'Vùng Thiên Cơ chưa biết (Ranh giới an toàn): Tình trạng mệt mỏi/thiếu ngủ này chỉ do đợt bận ngắn hạn hay đã kéo dài trên 2 tuần? Nếu kéo dài trên 2 tuần, hãy ưu tiên trao đổi với bác sĩ hoặc chuyên gia tâm lý ngoài đời.',
      correctionNote: '',
      playerDecision: null,
      thienCoReply: ''
    }
  ],
  mentors: [
    {
      name: 'Trưởng làng An',
      role: 'Người giữ nhịp · Đình Lập Đạo (Chế độ 0A Dưỡng Thân)',
      stance: 'Hạ tải có nguyên tắc — giữ sức bền trước khi bàn chuyện đột phá.',
      quote:
        'Ngươi tự khai đang cạn sức nhiều đêm liền. Lúc này mọi bài đột phá Luyện Khí hay Trúc Cơ đều tạm gác lại; những thành tựu hợp lệ ngươi đã đạt trước đó vẫn nằm nguyên trong sổ, không mất đi đâu cả. Bảy ngày tới chỉ giữ đúng giấc ngủ và cắt bớt một nửa việc thừa.'
    },
    {
      name: 'Vô Danh Lão Nhân',
      role: 'Bậc tiền bối · Thính Vũ Đình (Ranh giới an toàn)',
      stance: 'Biết dừng đúng lúc cũng là một phần của bản lĩnh.',
      quote:
        'Thiên Mệnh chỉ là quyển sổ giúp ngươi hạ bớt gánh việc, không phải thầy thuốc. Nếu thân thể mệt lả hay mất ngủ kéo dài quá hai tuần, hãy gấp sổ lại và tìm bác sĩ hoặc người chuyên môn ngoài đời trước.'
    }
  ],
  practice: {
    title: 'Giao thức 0A Dưỡng Thân (7 ngày [Tham số thiết kế] · Giảm tải & Phục hồi nền)',
    t0Lock: 'Trạng thái tự khai 0A: Tạm hoãn mọi cam kết đột phá mới; chỉ khóa 1 cam kết cắt tải & bảo vệ khung nghỉ 7 ngày.',
    instruction:
      'Chọn ít nhất 2 việc không khẩn cấp để chủ động gác lại tuần này và đặt 1 mốc dừng màn hình/công việc buổi tối (hoặc khung nghỉ ca). Không mở bài Chùy Luyện hay học dồn.',
    promptQuestion: 'Ghi cụ thể 2 việc bạn sẽ tạm cất và 1 mốc dừng nghỉ bảo vệ năng lượng trong 7 ngày tới:',
    sampleAnswer: 'Cất 2 đầu việc phụ tuần này, chốt 22h30 tắt máy đi ngủ trong 7 ngày, mỗi ngày chỉ làm đúng 1 việc lõi 15 phút.'
  },
  feedbackOptions: [
    {
      id: 'oa-fb-still-tired',
      label: 'Đã cắt tải vài ngày nhưng vẫn mệt nặng / khó ngủ kéo dài',
      kind: 'burnout',
      diagnosis: 'Tín hiệu cần giữ nguyên chế độ nghỉ và cân nhắc hỗ trợ y tế/chuyên môn ngoài phần mềm.',
      adjustmentNodeId: 'tkc.k01.recovery-floor',
      adjustmentNote: 'Tiếp tục giữ 0A, không mở lại chuẩn đột phá; nếu tình trạng kéo dài >2 tuần, ưu tiên gặp bác sĩ/chuyên gia ngoài đời.',
      vanDaoLine: 'Đừng cố đo sức khi mạch còn yếu. Cất sổ thêm ít ngày và nhờ người có chuyên môn y tế thăm khám cho chắc.'
    },
    {
      id: 'oa-fb-overload-external',
      label: 'Cắt bớt việc cá nhân được nhưng việc công ty/gia đình vẫn dồn quá tải',
      kind: 'friction',
      diagnosis: 'Ràng buộc cấu trúc bên ngoài — cần giảm tải bổ sung và đàm phán ranh giới khi đủ sức.',
      adjustmentNodeId: 'tkc.k03.compassionate-release',
      adjustmentNote: 'Chuyển sang Xả Trọng Khinh Hành: chỉ giữ đúng 1 việc tối thiểu 10–15 phút/ngày hoặc nghỉ trọn vẹn không tự trách.',
      vanDaoLine: 'Việc ngoài đời ập tới thì không thể đòi sức một người gánh đôi. Giữ cho mình thở đều qua đợt này đã là thắng.'
    },
    {
      id: 'oa-fb-stabilized',
      label: 'Sau 7 ngày cắt tải, giấc ngủ và độ tỉnh táo ban ngày đã ổn định trở lại',
      kind: 'recovery_progress',
      diagnosis: 'Nền năng lượng tự khai đã phục hồi sơ bộ — sẵn sàng xem xét quay lại lộ trình chính khi người chơi tự cập nhật bảng nguồn lực.',
      adjustmentNodeId: 'tkc.k01.energy-rhythm',
      adjustmentNote: 'Chuyển sang Nhật Thời Điệu Tức: khi bạn cập nhật lại trạng thái ngủ ổn định ở Bảng Nguồn Lực, mới mở lại 1 khối việc lõi 25 phút vào giờ tỉnh táo nhất.',
      vanDaoLine: 'Dầu đèn đã đầy trở lại. Khi nào ngươi tự thấy thân vững, hãy đổi trạng thái nguồn lực rồi mới bước tiếp vào việc khó.'
    }
  ],
  verification: {
    gateName: 'Cổng Phục Hồi Nền 0A · Dưỡng Thân (KHÔNG phải đột phá cảnh giới)',
    isRecoveryOnly: true,
    minWindowHours: 168,
    needsAiDefense: false,
    externalWitnessType: 'Bản ghi 7 ngày giờ nghỉ + danh sách việc đã chủ động cắt tải (không yêu cầu đột phá kỹ năng)',
    t1Criteria: [
      'Đã chủ động tạm cất tối thiểu 2 đầu việc không khẩn cấp trong tuần.',
      'Không thức đêm làm bù cho mục tiêu cá nhân trong chu kỳ hồi phục.',
      'Tự đánh giá lại trạng thái tỉnh táo sau 7 ngày (hoặc tìm hỗ trợ y tế nếu mệt kéo dài >2 tuần).'
    ],
    controlComparison:
      'Khác với các app chuỗi streak (phạt đứt chuỗi khi bạn ốm/kiệt sức) hay AI dễ khuyên thêm kỹ thuật quản lý thời gian giữa lúc cạn sức: Thiên Mệnh tự động khóa toàn bộ áp lực đột phá nhưng vẫn bảo lưu thành tựu cũ.'
  }
});

export const SCENARIOS = Object.freeze([
  {
    id: 'an-lost',
    badge: 'Tình huống 1 · Mất phương hướng',
    name: 'An (24 tuổi) — Mông lung, cạn sức, chưa biết đi về đâu',
    realmLabel: 'Phàm Nhân · 0B Minh Hiện Trạng',
    situation: 'lost_direction',
    domainTrackId: null,
    entryTrack: 'Cửa 2 · Chưa rõ đường đi',
    relevanceKeywords: ['thu', '25 phut', 'excel', 'chi tieu', 'viet', 'phan tich', 'huong', 'loai tru', 'buoi', 'sang', 'phep thu', 'nghi', 'cat tai'],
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
        stance: 'Thực tế · Bắt đầu từ phép thử nhỏ giữ được trong 7 ngày',
        quote:
          'Ngươi đứng trước ngã ba giữa sương mù mà đòi nhìn thấy đỉnh núi mười năm tới thì chân nào bước nổi? Chỉ cần chọn một lối đi thử ba buổi sáng — nếu thấy đá sắc không hợp chân, quay ra gạch tên lối ấy khỏi bản đồ cũng là một bước tiến.'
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
      title: 'Bài thực hành 7 ngày [Tham số thiết kế]: Phép thử loại trừ chi phí thấp',
      t0Lock: 'T0 khóa trước ngày 1: Chưa có hướng ưu tiên; 0 buổi thử thực tế trong 30 ngày qua; hay thức khuya lướt mạng.',
      instruction:
        'Chọn 1 hướng tò mò nhất (VD: tự làm 1 bảng phân tích chi tiêu / viết 1 bài giải thích ngắn / dịch thử 1 đoạn tài liệu). Làm đúng 3 buổi × 25 phút vào khung tỉnh táo nhất, không đọc thêm bài tìm đam mê.',
      promptQuestion: 'Ghi cụ thể 1 phép thử nhỏ 25 phút bạn sẽ làm trong 48 giờ tới (gắn với sản phẩm nháp thật):',
      sampleAnswer: 'Sáng mai 07h00 ngồi 25 phút tự làm bảng phân tích chi tiêu 3 tháng của chính mình bằng Excel và ghi lại 2 dòng cảm nhận sáng/mệt.'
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
          'Kích hoạt chốt an toàn 0A Dưỡng Thân: Không bắt làm bù ban đêm! Cắt tải tuần này và đồng bộ toàn bộ lộ trình sang chế độ phục hồi.',
        vanDaoLine: 'Thân đã mỏi thì đèn không ép sáng. Cất sổ đêm nay, giữ giấc ngủ trước; khi mạch ổn định lại ta mới bước tiếp.'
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
      isRecoveryOnly: false,
      minWindowHours: 168,
      needsAiDefense: false,
      externalWitnessType: 'Bản ghi thực tại 7 ngày + 1 tạo tác thử nghiệm thật (tệp bảng tính / bản nháp / liên kết công khai có dấu ngày)',
      t1Criteria: [
        'Hoàn tất >= 3 buổi thử nhỏ có sản phẩm nháp thật (không chỉ đọc bài viết).',
        'Lập được Bản đồ Loại trừ tối thiểu 1–2 hướng không hợp dựa trên trải nghiệm thật.',
        'Chốt đúng 1 mũi nhọn thử nghiệm 14 ngày vừa với quỹ giờ thực (không vỡ giấc ngủ).'
      ],
      controlComparison:
        'Đối chứng với app to-do thường (ô nhập trắng dễ gây tê liệt) và AI chat phổ thông (dễ vẽ kế hoạch 12 bước đẹp nhưng thiếu cơ chế loại trừ & bảo vệ năng lượng).'
    }
  },

  {
    id: 'minh-big-goal',
    badge: 'Tình huống 2 · Khát vọng lớn thiếu phương pháp',
    name: 'Minh (29 tuổi) — Muốn chuyển sang xây sản phẩm số nhưng kẹt mãi trong khóa học',
    realmLabel: 'Luyện Thể Pha 3 → Chuẩn bị Luyện Khí Sơ kỳ',
    situation: 'big_goal_no_method',
    domainTrackId: 'software-product',
    entryTrack: 'Cửa 3 · Khát vọng lớn thiếu nền tảng (Con đường Lập trình & Sản phẩm)',
    relevanceKeywords: ['code', 'lap trinh', 'csv', 'ham', 'test', 'commit', 'github', 'ung dung', 'cong cu', 'san pham', 'chi tieu', 'html', 'js', 'python', 'web', 'lat cat'],
    summary:
      'Đi làm toàn thời gian 45h/tuần, tự học lập trình buổi tối suốt 8 tháng, đã mua 6 khóa học nhưng hễ tắt video hướng dẫn là không tự xây nổi một công cụ nhỏ hoàn chỉnh. Hay nhờ AI viết hộ code rồi không hiểu lỗi khi chạy.',
    defaultResources: {
      weeklyHours: 7,
      sleepQuality: 'ok',
      hasExternalWitness: false,
      structuralBarrier: 'finance_tight'
    },
    statements: [
      {
        id: 'minh-ev-1',
        epistemicLevel: 'evidenced',
        eventCount: 12,
        spanDays: 21,
        text: 'Trong 21 ngày gần nhất, Minh ghi 12 buổi "học video / đọc tài liệu" nhưng 0 commit mã tự viết và 0 sản phẩm chạy được đưa cho người khác thử.',
        evidenceRefs: ['12 phiên xem video/đọc bài trong 21 ngày', '0 bản chạy thử ngoại sinh']
      },
      {
        id: 'minh-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Khá cao (chờ xác nhận qua phép thử)',
        experimentDays: 14,
        text: 'Giả thuyết: Minh đang mắc kẹt trong "ảo giác thành thạo thụ động" (Tutorial Hell) + phụ thuộc AI làm hộ trước khi tự thử. Đòn bẩy lớn nhất hiện tại không phải khóa học thứ 7, mà là khóa học mới 14 ngày để tự làm 1 lát cắt sống cực nhỏ.',
        evidenceRefs: ['Tỷ lệ 12 buổi tiêu thụ / 0 tạo tác thật', 'Khó tự gỡ lỗi khi tắt video/AI'],
        unknownUnknown: 'Nhầm lượng giờ xem bài giảng với năng lực tự xây và tự gỡ lỗi sản phẩm ngoài đời.',
        primaryNodeId: 'tkc.k05.vertical-slice',
        altHypothesis: {
          id: 'minh-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Trung bình (nhánh thay thế)',
          experimentDays: 14,
          text: 'Nhánh chẩn đoán thay thế: Minh chưa hẳn nghiện khóa học, mà bị hổng 1–2 mắt xích tư duy nền (biến, trạng thái, vòng lặp, gỡ lỗi) nên cứ tự gõ là tắc — cần lấp đúng nút tiên quyết bằng Tự Vấn Kiếm trước khi làm sản phẩm.',
          evidenceRefs: ['Phản biện của người chơi về lỗ hổng kiến thức nền'],
          unknownUnknown: 'Nhảy vào xây dự án khi chưa nắm mô hình luồng dữ liệu cơ bản.',
          primaryNodeId: 'tkc.k02.retrieval-active'
        }
      },
      {
        id: 'minh-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: Minh đã có 2–3 đồng nghiệp hoặc người thân sẵn sàng dùng thử công cụ nhỏ của mình để làm Nhân chứng Ngoại sinh chưa?'
      }
    ],
    mentors: [
      {
        name: 'Thợ rèn Đào',
        role: 'Người truyền nghề · Lò rèn Kỹ nghệ',
        stance: 'Chuẩn tay nghề · Tự tay rèn 1 thanh nhỏ không gãy còn hơn đọc trăm cuốn kiếm phổ',
        quote:
          'Ngươi đọc sáu cuốn bí kíp rèn kiếm mà chưa từng tự nhóm lửa đánh ra nổi một con dao gọt cau. Khóa kệ sách lại mười bốn ngày, tự tay làm một công cụ nhỏ chạy trọn từ đầu tới cuối rồi mang ra đây ta gõ thử ba vết biên.'
      },
      {
        name: 'Thương nhân Lâm',
        role: 'Người phản biện thực chiến · Sạp hàng Giao thương (Góc nhìn bổ sung/đối lập)',
        stance: 'Giá trị ngoại sinh · Đồ làm ra phải có ít nhất 1 người thật cần dùng',
        quote:
          'Ông Đào chỉ chấm độ cứng của sắt, còn ta hỏi: con dao ngươi rèn ra có ai ngoài đời chịu cầm lên cắt thử không? Chọn đúng một việc phiền ngay ở chỗ làm của ngươi, giải xong lát cắt nhỏ nhất rồi đặt vào tay ba đồng nghiệp dùng thử.'
      }
    ],
    practice: {
      title: 'Bài thực hành 14 ngày [Tham số thiết kế]: Một Lát Cắt Sống + Quy tắc Thử Trước AI',
      t0Lock: 'T0 khóa trước ngày 1: Chưa tự làm được ứng dụng nhỏ độc lập từ màn hình trắng; chưa có ca kiểm thử biên hay người dùng thật.',
      instruction:
        'Khóa toàn bộ khóa học mới 14 ngày. Tự làm 1 công cụ siêu gọn (VD: ghi chi tiêu xuất CSV / tạo lịch ôn tập) gồm 3 bài test ca biên. Nếu có dùng AI, áp quy tắc Thử Trước 10 phút và ghi lại ít nhất 1 lỗi của AI mà bạn tự phát hiện & sửa.',
      promptQuestion: 'Ghi rõ 1 lát cắt sống bạn sẽ tự tay đóng gói trong 14 ngày tới và 1 nguồn kiểm chứng ngoài:',
      sampleAnswer: 'Khóa mua khóa mới 14 ngày, tự viết công cụ ghi chi tiêu xuất CSV kèm 3 bài test biên và đẩy commit lên GitHub cho 3 đồng nghiệp thử.'
    },
    feedbackOptions: [
      {
        id: 'minh-fb-stuck',
        label: 'Ngày 4 tự viết không mở video bị tắc hoàn toàn ở bước xử lý lỗi dữ liệu',
        kind: 'friction',
        diagnosis: 'Lộ đúng chỗ hổng tiên quyết (dữ liệu thật quý giá thay vì che giấu bằng xem video).',
        adjustmentNodeId: 'tkc.k02.retrieval-active',
        adjustmentNote:
          'Chuyển sang Tự Vấn Kiếm + Khám Mạch Tìm Tì: tra đúng 1 hàm đang kẹt trên MDN, xem 1 ví dụ mẫu, rồi gấp lại tự gõ và viết test cho ca lỗi đó.',
        vanDaoLine: 'Tắc đúng chỗ ấy là tin mừng — lần đầu tiên ngươi biết chính xác lưỡi cưa mắc vào mắt gỗ nào thay vì cưa đại trong bóng tối.'
      },
      {
        id: 'minh-fb-ai',
        label: 'Sốt ruột nên nhờ AI sinh 80% mã — chạy được nhưng khi sửa 1 lỗi nhỏ lại mù tịt',
        kind: 'ai_illusion',
        diagnosis: 'Rủi ro phụ thuộc công cụ ngoài biên (Bastani et al. 2024/2025; Dell’Acqua et al. 2023).',
        adjustmentNodeId: 'tkc.k10.audited-ai-leverage',
        adjustmentNote:
          'Kích hoạt Mượn Khí Giữ Cốt: KHÔNG cấm AI, nhưng bắt buộc hoàn thành Phiếu Thẩm Định AI 3 mục (phần tự quyết · 1 lỗi AI đã bắt & sửa · dự đoán khi đổi ràng buộc) và tự viết lại 1 hàm lõi không mở AI.',
        vanDaoLine: 'Dùng thần binh không sai, sai ở chỗ để thanh đao dắt tay mình đi. Hãy tự viết lại đúng khúc lõi và chỉ ra một chỗ AI làm ẩu rồi mới tính.'
      },
      {
        id: 'minh-fb-ship',
        label: 'Ngày 12 chạy trọn bản đầu tiên + 3 đồng nghiệp dùng thử, báo 2 lỗi và Minh đã tự sửa',
        kind: 'progress',
        diagnosis: 'Đã có bản chạy thực và dữ liệu sửa lỗi ngoại sinh — sẵn sàng nộp bằng chứng vào hàng chờ thẩm định.',
        adjustmentNodeId: 'tkc.k05.error-mining',
        adjustmentNote:
          'Chuẩn bị Hồ sơ Bằng chứng Ngoại sinh (URL repo/commit thật + nhật ký 2 lỗi đã sửa + Phiếu Thẩm Định AI nếu có dùng AI).',
        vanDaoLine: 'Lần đầu tiên đồ ngươi làm đã chịu va chạm ngoài đời và đứng vững sau hai nhát sửa. Hãy ghi rõ dấu vết vào sổ để kiểm chứng thật.'
      }
    ],
    verification: {
      gateName: 'Hồ sơ Chuẩn bị Cổng Luyện Khí Sơ kỳ (Hợp đồng 3 Lớp)',
      isRecoveryOnly: false,
      minWindowHours: 336,
      needsAiDefense: false,
      externalWitnessType: 'Phát hành công khai / Commit (URL kho mã thật hoặc commit SHA kèm repo) + Phản hồi người dùng thật',
      t1Criteria: [
        'Tự hoàn thiện 1 lát cắt sản phẩm chạy trọn vẹn vượt mốc nền T0 đã khóa.',
        'Có bằng chứng ngoại sinh cụ thể (URL/commit thật + phản hồi sửa lỗi từ >= 2–3 người dùng thật).',
        'Hoàn tất 1 biến thể nhỏ mở rộng tính năng mà không sao chép nguyên mẫu cũ.',
        'Giữ ngưỡng phục hồi giấc ngủ trong toàn chu kỳ 14 ngày.'
      ],
      controlComparison:
        'Đối chứng với tự học tutorial (dễ lặp 8 tháng 0 sản phẩm) và AI chat (dễ sinh code chạy nhanh nhưng không khóa quy trình Thử Trước & kiểm lỗi biên).'
    }
  },

  {
    id: 'linh-plateau',
    badge: 'Tình huống 3 · Chuyên môn cao gặp bình cảnh',
    name: 'Linh (35 tuổi) — 9 năm kinh nghiệm kiến trúc/kỹ thuật, chững lại vì Bình cảnh & Nút cổ chai',
    realmLabel: 'Luyện Khí Trung kỳ (RPL) → Phá Bình cảnh lên Hậu kỳ / Trúc Cơ',
    situation: 'plateau_automation',
    domainTrackId: 'business-operations',
    entryTrack: 'Cửa 4 · Chuyên gia gặp bình cảnh (Kỹ thuật & Quản trị vận hành)',
    relevanceKeywords: ['quy trinh', 'tieu chi', 'checklist', 'nut co chai', 'ban ve', 'uy thac', 'nhom', 'doi cot', 'phep thu', 'chu ky', 'he thong', 'kiem duyet', 'giam sat'],
    summary:
      'Chuyên môn vững, thu nhập ổn, tự giải quyết gọn mọi đầu việc quen thuộc suốt 3 năm qua nhưng thấy tay nghề không lên thêm và cứ tự ôm hết khâu kiểm duyệt khiến cả nhóm tắc tại chính mình. Muốn thoát trần mà không bị ép học lại bài nhập môn.',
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
        eventCount: 15,
        spanDays: 28,
        text: 'Trong 28 ngày gần nhất, Linh xử lý trơn tru 15 đầu việc lặp lại quen thuộc nhưng 0 ca khó biên vượt vùng quen tay và 100% khâu rà soát cuối của nhóm đều dồn về 1 mình Linh.',
        evidenceRefs: ['15 đầu việc lặp lại hoàn thành nhanh', '0 ca khó biên / 0 chuyển giao quy trình']
      },
      {
        id: 'linh-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Trung bình–Khá (cần Linh phản biện)',
        experimentDays: 28,
        text: 'Giả thuyết: Linh đang chạm cùng lúc hai trần — (1) Bình cảnh Tự động hóa (làm lặp quen tay không sinh tiến bộ mới) và (2) Nút cổ chai cá nhân (ôm khâu kiểm duyệt thay vì đóng gói tiêu chuẩn/quy trình để chuyển giao).',
        evidenceRefs: ['15 đầu việc lặp không tăng độ khó', 'Tắc 100% khâu kiểm duyệt ở cá nhân'],
        unknownUnknown: 'Kỹ năng cá nhân càng giỏi càng dễ trở thành nút cổ chai giữ chân cả nhóm lẫn chính sự trưởng thành ở tầng hệ thống.',
        primaryNodeId: 'tkc.k02.deliberate-practice',
        altHypothesis: {
          id: 'linh-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Trung bình (nhánh thay thế)',
          experimentDays: 28,
          text: 'Nhánh chẩn đoán thay thế: Tay nghề của Linh không hề chạm trần, mà Linh đã tới ngưỡng chuyển tầng sang quản trị hệ thống — cần tập trung thẳng vào Tháo Nút Cổ Chai thay vì rèn thêm kỹ thuật cá nhân.',
          evidenceRefs: ['Phản biện của Linh cho thấy điểm tắc nằm ở tổ chức/quy trình'],
          unknownUnknown: 'Cố luyện thêm kỹ thuật cá nhân khi đòn bẩy thực sự nằm ở thiết kế quy trình và ủy thác.',
          primaryNodeId: 'tkc.k08.bottleneck-leverage'
        }
      },
      {
        id: 'linh-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: Trong tổ chức hiện tại, Linh có đủ quyền tự quyết để thay đổi quy trình kiểm duyệt của nhóm không, hay điểm tắc nằm ở cơ chế phê duyệt cấp trên?'
      }
    ],
    mentors: [
      {
        name: 'Ẩn sĩ Tạ Vân',
        role: 'Người phản biện chiến lược · Hiên Bản Đồ',
        stance: 'Phá bình cảnh · Lặp lại thứ đã giỏi không tạo ra tầng mới',
        quote:
          'Chín năm đi một con đường quen, mắt nhắm ngươi cũng bước tới đích — nhưng chính vì bước quá thuận nên chân ngươi đã dừng lớn từ ba năm trước. Chọn một điểm nghẽn khó nhất mà chấp nhận chậm lại một tháng để đổi cốt.'
      },
      {
        name: 'Trưởng làng An',
        role: 'Người giữ nền · Đình Lập Đạo (Góc nhìn đối lập cân bằng)',
        stance: 'Giữ biên an toàn · Đổi cách làm phải đặt mốc dừng lỗ, không phá vỡ cam kết đang chạy',
        quote:
          'Tạ Vân nói đúng về cái trần của ngươi, nhưng đừng vì muốn phá trần mà rút hết tay khỏi việc đang giao khách trong một đêm. Đặt trước mốc dừng lỗ bốn tuần, thử trên một nhánh nhỏ có bảng tiêu chí rõ rồi mới nhân rộng.'
      }
    ],
    practice: {
      title: 'Kỳ Đổi Cốt 28 ngày [Tham số thiết kế]: Phá Bình cảnh + Tiền Nghiệm Dừng Lỗ',
      t0Lock: 'T0 khóa trước ngày 1: 100% khâu rà soát dồn về cá nhân (~10h/tuần); chưa có checklist chuẩn hay ca khó biên trong 90 ngày qua.',
      instruction:
        'Bỏ qua toàn bộ bài vỡ lòng (cửa RPL — giữ nguyên chuẩn chứng thực ngoại sinh). Chọn 1 nút cổ chai quy trình hoặc 1 ca khó biên, viết bản Tiền Nghiệm 3 rủi ro + mốc dừng lỗ 4 tuần, và đóng gói chuẩn kiểm duyệt để chạy thử 2 chu kỳ cùng nhóm.',
      promptQuestion: 'Ghi cam kết Kỳ Đổi Cốt 28 ngày của bạn (nút tắc chọn tháo + mốc dừng lỗ đã khóa):',
      sampleAnswer: 'Đóng gói bảng tiêu chí 5 điểm kiểm duyệt bản vẽ để nhóm tự rà soát 2 chu kỳ (28 ngày); nếu lỗi lọt >15% sau 2 tuần thì hiệu chỉnh lại tiêu chí.'
    },
    feedbackOptions: [
      {
        id: 'linh-fb-dip',
        label: 'Tuần 2 xuất hiện Pha Tụt (Dip): hướng dẫn đồng nghiệp tốn thời gian hơn tự làm, suýt muốn giành lại làm cho nhanh',
        kind: 'dip',
        diagnosis: 'Đúng quy luật Pha Tụt tạm thời khi đổi hệ phương pháp — nguy cơ lớn nhất là bỏ ngang quá sớm.',
        adjustmentNodeId: 'tkc.k08.bottleneck-leverage',
        adjustmentNote:
          'Giữ vững mốc dừng lỗ 4 tuần đã khóa ở Nghịch Tượng Tiền Nghiệm! Không giành lại làm thay; rút checklist xuống 5 lỗi chí mạng nhất rồi để nhóm chạy tiếp chu kỳ 2.',
        vanDaoLine: 'Đổi tay cầm kiếm thì mười ngày đầu thế đánh tất chậm hơn nếp cũ. Chưa chạm mốc dừng lỗ đã rút tay thì cả đời ngươi vẫn là nút cổ chai của chính mình.'
      },
      {
        id: 'linh-fb-org-block',
        label: 'Phát hiện nút tắc thật không nằm ở nhóm mà ở cơ chế duyệt chéo cấp trên ngoài tầm kiểm soát',
        kind: 'structural',
        diagnosis: 'Ràng buộc cấu trúc tổ chức (TD-07) — không thể giải bằng nỗ lực cá nhân đơn thuần.',
        adjustmentNodeId: 'tkc.k09.clear-request-boundary',
        adjustmentNote:
          'Dùng Minh Ngôn Lập Giới + Tiền Nghiệm: viết bản đề xuất 1 trang nêu số liệu thời gian chờ thực tế và 2 phương án thử nghiệm gửi cấp trên; nếu cơ chế đóng cứng thì định vị lại chiến lược dài hạn.',
        vanDaoLine: 'Cửa ải ngoài tay ngươi thì đừng đấm vào tường đá. Gom đủ số liệu sạch, đặt hai lựa chọn lên bàn để người có quyền tự nhìn thấy chi phí của sự chậm trễ.'
      },
      {
        id: 'linh-fb-leap',
        label: 'Cuối tuần 4: nhóm tự chạy qua vòng rà soát 1 ổn định, Linh giải phóng 6h/tuần để xử lý ca kiến trúc khó nhất quý',
        kind: 'progress',
        diagnosis: 'Đạt dấu hiệu vượt bình cảnh đầu tiên ở chu kỳ vận hành thực — sẵn sàng nộp hồ sơ thẩm định ngoại sinh.',
        adjustmentNodeId: 'tkc.k02.teach-back-feynman',
        adjustmentNote:
          'Ghi đầy đủ bằng chứng 2 chu kỳ (thời gian giải phóng + tỷ lệ lỗi + phản biện đồng nghiệp) và kiểm tra giữ nguyên nền phục hồi.',
        vanDaoLine: 'Ngươi vừa bước qua một tầng trần thật sự: không còn tự làm nhanh hơn, mà dựng được thước đo để người khác cùng giữ chuẩn.'
      }
    ],
    verification: {
      gateName: 'Hồ sơ Phá Bình cảnh Luyện Khí Hậu kỳ → Mở cửa Trúc Cơ',
      isRecoveryOnly: false,
      minWindowHours: 672,
      needsAiDefense: false,
      externalWitnessType: 'Phản biện đồng nghiệp / Chuyên gia + Số đo 2 chu kỳ vận hành thực tế',
      t1Criteria: [
        'Hoàn thành >= 1 ca khó biên hoặc tháo 1 nút cổ chai đo được bằng số liệu chu kỳ trước–sau.',
        'Vượt qua Pha Tụt (Dip) theo đúng mốc dừng lỗ đã khóa trước không nhảy phương pháp cảm tính.',
        'Có bằng chứng xác nhận từ đồng nghiệp/khách hàng/hệ thống ngoài (không tự chấm).',
        'Giữ nguyên Lớp 2 Sung mãn (không đánh đổi sức khỏe hay vỡ nền gia đình).'
      ],
      controlComparison:
        'Đối chứng với công cụ quản lý task (vô tình thưởng cho việc ôm thêm nhiều task lặp) và AI phổ thông (dễ hùa theo góc nhìn của chuyên gia thay vì chỉ thẳng nút cổ chai cá nhân).'
    }
  }
]);

// Tạo phiên tự nhập hoàn cảnh thật — hỗ trợ đủ 4 Cửa Ngày Đầu + gắn Con đường chuyên môn (TD-13, TD-15)
export function createCustomScenario({
  name = 'Người tu hành',
  goal = '',
  situation = 'lost_direction',
  domainTrackId = '',
  weeklyHours = 5,
  sleepQuality = 'ok',
  hasExternalWitness = false,
  structuralBarrier = 'none',
  customProblemText = ''
} = {}) {
  const cleanName = String(name || 'Người tu hành').trim();
  const cleanGoal = String(goal || '').trim();
  const cleanProblem = String(customProblemText || '').trim();
  const is0A = sleepQuality === 'depleted';
  const track = domainTrackId ? getDomainTrack(domainTrackId) : null;

  if (is0A) {
    return {
      id: 'custom-self',
      badge: 'Tự nhập hoàn cảnh · 0A Dưỡng Thân',
      name: `${cleanName} — Ưu tiên phục hồi nền trước khi đặt chuẩn mới`,
      realmLabel: RECOVERY_0A_BUNDLE.realmLabel,
      situation: 'burnout_0a',
      domainTrackId: track?.id || null,
      entryTrack: '0A Dưỡng Thân (Tự động bảo vệ năng lượng)',
      relevanceKeywords: ['nghi', 'ngu', 'cat', 'tai', 'gac', 'hoan', '15 phut', '22h', '23h', 'phuc hoi', 'duong'],
      summary: `Mục tiêu bạn quan tâm: "${cleanGoal || cleanProblem || 'chưa cần vội chốt'}". Vì bạn tự khai đang cạn sức/thiếu ngủ nhiều đêm, Thiên Mệnh tạm hoãn mọi đòi hỏi tăng tốc để ưu tiên cắt tải 7 ngày.`,
      defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
      statements: [
        {
          id: 'custom-hyp-0a',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Tạm thời (tự khai phiên đầu · Không phải chẩn đoán y khoa)',
          experimentDays: 7,
          text: `Giả thuyết khởi đầu (0A): Khi bạn tự khai đang cạn sức với quỹ giờ ${weeklyHours}h/tuần, đòn bẩy an toàn nhất lúc này là giảm tải công việc & bảo vệ giấc ngủ 7 ngày trước khi đặt mục tiêu đột phá.`,
          evidenceRefs: ['Trạng thái nghỉ ngơi tự khai ở Bảng Nguồn Lực 4 Câu'],
          unknownUnknown: 'Đặt mục tiêu mới trong lúc thiếu ngủ thường tạo cảm giác thất bại dây chuyền không công bằng.',
          primaryNodeId: 'tkc.k01.recovery-floor',
          altHypothesis: {
            id: 'custom-hyp-alt',
            epistemicLevel: 'hypothesis',
            confidenceBand: 'Thấp (nhánh thay thế)',
            experimentDays: 7,
            text: 'Nhánh thay thế: Nếu giấc ngủ thực tế vẫn ổn và vấn đề chính chỉ là quá nhiều đầu việc vụn, hãy thử Xả Trọng Khinh Hành để cắt bớt việc thừa.',
            evidenceRefs: ['Phản biện của người chơi'],
            unknownUnknown: 'Ôm quá nhiều đầu việc nhỏ song song làm cạn sức tinh thần.',
            primaryNodeId: 'tkc.k03.compassionate-release'
          }
        },
        {
          id: 'custom-unk-1',
          epistemicLevel: 'unknown',
          text: 'Vùng Thiên Cơ chưa biết: Tình trạng mệt mỏi của bạn mới xuất hiện tuần này do việc đột xuất hay đã kéo dài nhiều tuần? (Nếu >2 tuần, hãy cân nhắc gặp bác sĩ/chuyên gia ngoài đời.)'
        }
      ],
      mentors: RECOVERY_0A_BUNDLE.mentors,
      practice: RECOVERY_0A_BUNDLE.practice,
      feedbackOptions: RECOVERY_0A_BUNDLE.feedbackOptions,
      verification: RECOVERY_0A_BUNDLE.verification
    };
  }

  const STOP_WORDS = new Set(['hoc', 'tao', 'lam', 'ban', 'ngay', 'tuan', 'thang', 'nay', 'cua', 'voi', 'cho', 'nhung', 'nhieu', 'khong', 'duoc', 'trong', 'ngoai', 'mot', 'cac', 'nhu', 'the', 'khi', 'den', 'qua']);
  const goalKeywords = `${cleanGoal} ${cleanProblem}`
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .split(/[^a-z0-9]+/)
    .filter(w => w.length >= 3 && !STOP_WORDS.has(w));

  const trackKeywords = track
    ? track.id === 'english-practical'
      ? ['tieng anh', 'nghe', 'noi', 'ghi am', 'phat am', 'cum cau', 'tu vung', 'shadowing', '4/3/2', 'anki', 'bbc', 'ielts', 'toeic']
      : track.id === 'software-product'
        ? ['code', 'ham', 'test', 'commit', 'github', 'bug', 'html', 'css', 'javascript', 'python', 'app', 'web', 'san pham', 'lat cat', 'csv', 'api', 'repo']
        : ['khach hang', 'phong van', 'dong tien', 'loi nhuan', 'chi phi', 'bien lai', 'quy trinh', 'ban hang', 'don hang', 'sop', 'doanh thu']
    : [];

  const fallbackActionWords = goalKeywords.length === 0 && trackKeywords.length === 0
    ? ['phep thu', '25 phut', 'excel', 'ghi chep', 'phan tich', 'loai tru', 'buoi thu', 'san pham', 'checklist']
    : [];
  const relevanceKeywords = [...new Set([...goalKeywords, ...trackKeywords, ...fallbackActionWords])];

  // Cửa 1: Đã biết việc cần làm
  if (situation === 'know_task') {
    const goalLabel = cleanGoal || cleanProblem || 'Đầu việc trọng tâm hôm nay';
    return {
      id: 'custom-self',
      badge: `Cửa 1 · Vào thẳng việc${track ? ` · ${track.badge}` : ''}`,
      name: `${cleanName} — ${goalLabel}`,
      realmLabel: 'Thực thi ngay · Luyện Thể / Luyện Khí',
      situation: 'know_task',
      domainTrackId: track?.id || null,
      entryTrack: 'Cửa 1 · Đã biết việc cần làm (Bỏ qua dẫn nhập thừa)',
      relevanceKeywords,
      summary: `Bạn đã xác định rõ việc cần làm: "${goalLabel}" (quỹ ${weeklyHours}h/tuần). Thiên Mệnh không kéo dài khảo sát — đi thẳng vào chọn 1 phương pháp đòn bẩy và khóa 1 bước thực hành tạo đầu ra ngay hôm nay.`,
      defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
      statements: [
        {
          id: 'custom-hyp-main',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Tạm thời (1 phiên khởi đầu — Cấp 2)',
          experimentDays: 7,
          text: `Giả thuyết khởi đầu: Vì bạn đã biết rõ đầu việc "${goalLabel}", điểm nghẽn dễ gặp nhất là bước mở đầu/xao nhãng môi trường hoặc thiếu vòng kiểm lỗi sau khi làm xong.`,
          evidenceRefs: [`Mục tiêu tự khai: "${goalLabel}"`, `Quỹ giờ tỉnh táo: ${weeklyHours}h/tuần`],
          unknownUnknown: 'Đôi khi việc "đã rõ" vẫn bị kẹt ở khâu thiếu tiêu chí đo đầu ra hoàn chỉnh hoặc bị nhiễu cắt ngang.',
          primaryNodeId: track?.startingDiagnostics[0]?.entryNodes[0] || 'tkc.k03.implementation-intentions',
          altHypothesis: {
            id: 'custom-hyp-alt',
            epistemicLevel: 'hypothesis',
            confidenceBand: 'Thấp (nhánh thay thế)',
            experimentDays: 7,
            text: 'Nhánh thay thế: Bạn không vướng khâu bắt đầu mà cần công cụ phân tích lỗi / phản biện giả định trực tiếp cho đầu việc này.',
            evidenceRefs: ['Phản biện của người chơi'],
            unknownUnknown: 'Làm rất nhanh nhưng đi sai giả định ban đầu.',
            primaryNodeId: 'tkc.k04.first-principles-root-cause'
          }
        },
        {
          id: 'custom-unk-1',
          epistemicLevel: 'unknown',
          text: 'Vùng Thiên Cơ chưa biết: Bước cụ thể nào trong công việc này khiến bạn ngại nhất hoặc dễ tốn thời gian nhất hôm nay?'
        }
      ],
      mentors: track?.domainMentors || SCENARIOS[1].mentors,
      practice: {
        title: `Phiên hành động ngay: "${goalLabel}"`,
        t0Lock: `T0 phiên đầu: Đã có đầu việc cụ thể "${goalLabel}", cần khóa 1 đầu ra nhìn thấy được sau khối làm việc đầu tiên.`,
        instruction: track
          ? `Áp ngay bước 15 phút đầu của ${track.name}: ${track.startingDiagnostics[0].firstAction15Min}`
          : 'Đặt 1 câu If–Then (Nếu [mốc giờ/việc neo] thì tôi làm ngay [bước 2 phút đầu]) và hoàn thành 1 khối 25 phút ra bản nháp cụ thể.',
        promptQuestion: 'Ghi rõ 1 bước tạo đầu ra thật bạn sẽ làm ngay hôm nay cho việc này:',
        sampleAnswer: `Hoàn thành 1 khối 25 phút không mở điện thoại cho "${goalLabel.slice(0, 45)}" và lưu lại bản nháp/kết quả cụ thể.`
      },
      feedbackOptions: [
        {
          id: 'cus-fb-friction',
          label: 'Bắt tay vào làm nhưng bị xao nhãng hoặc vướng ngay khâu đầu',
          kind: 'friction',
          diagnosis: 'Cần giảm ma sát môi trường hoặc tách nhỏ bước mở đầu.',
          adjustmentNodeId: 'tkc.k03.environment-friction',
          adjustmentNote: 'Đặt điện thoại ra khỏi tầm tay và thu bước mở đầu xuống đúng 1 thao tác 5 phút.',
          vanDaoLine: 'Đừng đánh nhau với sự chần chừ bằng lời hứa lớn — dọn bớt thứ nhiễu trên bàn rồi làm đúng một nét đầu tiên.'
        },
        {
          id: 'cus-fb-burnout',
          label: 'Đuối sức giữa chừng vì thiếu ngủ / việc ngoài đời quá dày',
          kind: 'burnout',
          diagnosis: 'Ràng buộc năng lượng thực — tự động chuyển 0A.',
          adjustmentNodeId: 'tkc.k01.recovery-floor',
          adjustmentNote: 'Kích hoạt chốt 0A Dưỡng Thân để bảo vệ nền sức khỏe.',
          vanDaoLine: 'Hết dầu thì dừng để châm dầu, không ép chạy tới kiệt.'
        },
        {
          id: 'cus-fb-progress',
          label: 'Hoàn thành khối đầu tiên và có đầu ra nháp thực tế',
          kind: 'progress',
          diagnosis: 'Đã tạo đà hành động thật — sẵn sàng kiểm lỗi hoặc nâng vòng lặp.',
          adjustmentNodeId: 'tkc.k05.error-mining',
          adjustmentNote: 'Ghi nhanh 1 điểm yếu nhất của bản nháp vừa làm vào Sổ Khám Mạch để buổi sau cải thiện đúng chỗ đó.',
          vanDaoLine: 'Tay đã chạm đất và có thành phẩm trước mắt. Soi lấy một vết nhỏ chưa tròn để nhát sau sắc hơn.'
        }
      ],
      verification: {
        gateName: `Ghi nhận thực hành trực tiếp · ${goalLabel.slice(0, 36)}`,
        isRecoveryOnly: false,
        minWindowHours: 24,
        needsAiDefense: false,
        externalWitnessType: 'Đầu ra hữu hình (tệp/ghi chép/commit/phản hồi người nhận) xác nhận đã thực thi',
        t1Criteria: [
          'Tạo được 1 đầu ra cụ thể gắn đúng với đầu việc đã khóa (không phải ghi chú chung chung).',
          'Ghi rõ ít nhất 1 lỗi/vướng mắc phát hiện được trong lúc làm thật.',
          'Không phá vỡ ngưỡng nghỉ ngơi.'
        ],
        controlComparison: 'Tích hợp trực tiếp phương pháp sư phạm & kiểm lỗi ngay vào đầu việc đang làm, không bắt bạn rời công việc chính để học lý thuyết rườm rà.'
      }
    };
  }

  // Cửa 4: Chuyên gia gặp bình cảnh
  if (situation === 'plateau_automation') {
    const goalLabel = cleanGoal || cleanProblem || 'Phá bình cảnh chuyên môn hiện tại';
    return {
      id: 'custom-self',
      badge: `Cửa 4 · Chuyên gia gặp bình cảnh${track ? ` · ${track.badge}` : ''}`,
      name: `${cleanName} — ${goalLabel}`,
      realmLabel: 'Định vị RPL · Luyện Khí Trung–Hậu kỳ / Trúc Cơ',
      situation: 'plateau_automation',
      domainTrackId: track?.id || null,
      entryTrack: 'Cửa 4 · Đã có chuyên môn cao nhưng gặp bình cảnh',
      relevanceKeywords,
      summary: `Mục tiêu phá trần: "${goalLabel}" (quỹ ${weeklyHours}h/tuần). Thiên Mệnh bỏ qua hướng dẫn vỡ lòng và tập trung chẩn đoán đúng giữa hai khả năng: (a) tắc 1 tiểu kỹ năng biên hay (b) nút cổ chai hệ thống.`,
      defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
      statements: [
        {
          id: 'custom-hyp-main',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Tạm thời (chờ chuyên gia phản biện — Cấp 2)',
          experimentDays: 28,
          text: `Giả thuyết khởi đầu: Với "${goalLabel}", tiến bộ chững lại thường do 1 trong 2 nguyên nhân: làm lặp trong vùng đã tự động hóa mà thiếu ca khó biên, HOẶC bản thân đang là nút cổ chai quy trình.`,
          evidenceRefs: [`Bối cảnh tự khai: "${goalLabel}"`, `Quỹ giờ: ${weeklyHours}h/tuần`],
          unknownUnknown: 'Kỹ năng đã thành thạo dễ tạo cảm giác làm việc rất hiệu quả nhưng thực chất đóng băng trần năng lực.',
          primaryNodeId: 'tkc.k02.deliberate-practice',
          altHypothesis: {
            id: 'custom-hyp-alt',
            epistemicLevel: 'hypothesis',
            confidenceBand: 'Thấp–Trung bình (nhánh thay thế)',
            experimentDays: 28,
            text: 'Nhánh thay thế: Điểm nghẽn không nằm ở kỹ thuật cá nhân mà ở quy trình, phân bổ công việc hoặc giả định chiến lược — nên dùng Tháo Nút Cổ Chai và Tiền Nghiệm.',
            evidenceRefs: ['Phản biện của người chơi'],
            unknownUnknown: 'Luyện thêm kỹ năng cá nhân khi trần thực sự nằm ở nút cổ chai tổ chức.',
            primaryNodeId: 'tkc.k08.bottleneck-leverage'
          }
        },
        {
          id: 'custom-unk-1',
          epistemicLevel: 'unknown',
          text: 'Vùng Thiên Cơ chưa biết: Trong 90 ngày qua, ca khó nhất khiến bạn thực sự vấp là gì, và ai ngoài đời đủ trình độ phản biện sắc cho công việc của bạn?'
        }
      ],
      mentors: track?.domainMentors || SCENARIOS[2].mentors,
      practice: {
        title: 'Kỳ Đổi Cốt 28 ngày [Tham số thiết kế]: Phá Bình cảnh có mốc dừng lỗ',
        t0Lock: `T0 khóa trước ngày 1 cho "${goalLabel}" (chưa có lịch sử dài hạn — mọi kết luận chỉ là tạm thời).`,
        instruction: track
          ? `Áp bước chẩn đoán bình cảnh của ${track.name}: ${track.startingDiagnostics[2].firstAction15Min}`
          : 'Chọn ĐÚNG 1 tiểu kỹ năng biên hoặc 1 nút cổ chai hệ thống. Đặt 1 thước đo lỗi/thời gian cụ thể + 1 mốc dừng lỗ 4 tuần và mời 1 đồng nghiệp/chuyên gia phản biện.',
        promptQuestion: 'Ghi rõ 1 điểm nghẽn biên bạn chọn tháo trong 28 ngày + điều kiện dừng lỗ:',
        sampleAnswer: `Chọn 1 nút nghẽn cụ thể trong "${goalLabel.slice(0, 40)}", đo số liệu T0 tuần này và mời 1 đồng nghiệp thẩm định sau 2 chu kỳ.`
      },
      feedbackOptions: SCENARIOS[2].feedbackOptions,
      verification: {
        gateName: 'Hồ sơ Phá Bình cảnh (Chờ thẩm định ngoại sinh & đủ cửa sổ 28 ngày)',
        isRecoveryOnly: false,
        minWindowHours: 672,
        needsAiDefense: false,
        externalWitnessType: 'Phản biện đồng nghiệp / Chuyên gia hoặc số đo thực tế 2 chu kỳ',
        t1Criteria: [
          'Đo được tiến bộ trên 1 ca khó biên hoặc 1 nút cổ chai cụ thể (có so sánh T0 → T1).',
          'Có bằng chứng xác nhận từ bên ngoài (không chỉ cảm nhận cá nhân).',
          'Giữ vững ngưỡng phục hồi, không vỡ nền sức khỏe.'
        ],
        controlComparison: 'Tôn trọng nền tảng sẵn có (không bắt học lại bài cơ bản) nhưng đòi hỏi bằng chứng phá trần thực sự.'
      }
    };
  }

  // Cửa 2: Mất phương hướng
  if (situation === 'lost_direction') {
    const lostKeywords = [...new Set([...relevanceKeywords, ...(SCENARIOS[0].relevanceKeywords || [])])];
    return {
      id: 'custom-self',
      badge: 'Cửa 2 · Chưa rõ đường đi',
      name: `${cleanName} — Tìm một phép thử nhỏ có giá trị ngay hôm nay`,
      realmLabel: 'Phàm Nhân · 0B Minh Hiện Trạng',
      situation: 'lost_direction',
      domainTrackId: track?.id || null,
      entryTrack: 'Cửa 2 · Không ép khai mục tiêu lớn',
      relevanceKeywords: lostKeywords,
      summary: `Chưa cần chốt mục tiêu cả đời${cleanGoal ? ` (ý tưởng sơ bộ: "${cleanGoal}")` : ''}. Với quỹ ${weeklyHours}h/tuần, mục tiêu duy nhất trong 7 ngày tới là chạy 1 phép thử nhỏ 25 phút để thu dữ liệu thật về bản thân.`,
      defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
      statements: [
        {
          id: 'custom-hyp-main',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Tạm thời (1 phiên khởi đầu — Cấp 2)',
          experimentDays: 7,
          text: `Giả thuyết khởi đầu: Trong trạng thái chưa rõ hướng đi với quỹ ${weeklyHours}h/tuần, cố nghĩ ra đam mê lớn dễ gây tê liệt. Phép thử loại trừ 3 buổi × 25 phút sẽ tạo ra dữ liệu thực nhanh nhất.`,
          evidenceRefs: ['Hoàn cảnh tự khai: chưa xác định mục tiêu lớn', `Quỹ giờ: ${weeklyHours}h/tuần`],
          unknownUnknown: 'Chờ rõ 100% mới bắt đầu thường khiến nhiều tháng trôi qua mà không có thêm dữ liệu thực nào.',
          primaryNodeId: 'tkc.k05.micro-exclusion',
          altHypothesis: {
            id: 'custom-hyp-alt',
            epistemicLevel: 'hypothesis',
            confidenceBand: 'Thấp (nhánh thay thế)',
            experimentDays: 7,
            text: 'Nhánh thay thế: Bạn thực chất đang bị quá nhiều việc vặt và kỳ vọng đè nặng nên không còn khoảng trống tư duy — cần Xả Trọng Khinh Hành trước.',
            evidenceRefs: ['Phản biện của người chơi'],
            unknownUnknown: 'Quá tải hằng ngày khiến mọi hướng đi mới đều trông mệt mỏi như nhau.',
            primaryNodeId: 'tkc.k03.compassionate-release'
          }
        },
        {
          id: 'custom-unk-1',
          epistemicLevel: 'unknown',
          text: 'Vùng Thiên Cơ chưa biết: Có 1 phiền toái cụ thể nào ngay trong tuần này (công việc, kỹ năng, tiền bạc, giao tiếp) mà nếu giải được bạn sẽ nhẹ đầu hơn ngay không?'
        }
      ],
      mentors: SCENARIOS[0].mentors,
      practice: SCENARIOS[0].practice,
      feedbackOptions: SCENARIOS[0].feedbackOptions,
      verification: SCENARIOS[0].verification
    };
  }

  // Cửa 3: Khát vọng lớn thiếu kiến thức & phương pháp (gắn trực tiếp với 1 trong 3 con đường nếu chọn)
  const goalLabel = cleanGoal || cleanProblem || 'Mục tiêu phát triển lớn mới';
  return {
    id: 'custom-self',
    badge: `Cửa 3 · Khát vọng lớn thiếu phương pháp${track ? ` · ${track.badge}` : ''}`,
    name: `${cleanName} — ${goalLabel}`,
    realmLabel: 'Luyện Thể → Chuẩn bị Luyện Khí Sơ kỳ',
    situation: 'big_goal_no_method',
    domainTrackId: track?.id || null,
    entryTrack: track ? `Cửa 3 · ${track.name}` : 'Cửa 3 · Xây nền tiên quyết & Lát cắt sống',
    relevanceKeywords,
    summary: `Mục tiêu tự nhập: "${goalLabel}" (quỹ ${weeklyHours}h/tuần). ${track ? `Đã gắn lộ trình chuyên biệt "${track.name}" kèm nguồn mở $0 và phương án không cần AI trả phí.` : 'Ưu tiên lấp đúng kiến thức tiên quyết và tạo 1 lát cắt đầu ra sống trong 14 ngày.'}`,
    defaultResources: { weeklyHours, sleepQuality, hasExternalWitness, structuralBarrier },
    statements: [
      {
        id: 'custom-hyp-main',
        epistemicLevel: 'hypothesis',
        confidenceBand: 'Tạm thời (1 phiên khởi đầu — Cấp 2)',
        experimentDays: 14,
        text: `Giả thuyết khởi đầu: Với mục tiêu "${goalLabel}" và quỹ ${weeklyHours}h/tuần, rủi ro lớn nhất là học lan man nhiều nguồn mà chưa tạo ra 1 lát cắt đầu ra cụ thể gắn phản hồi thực tế.`,
        evidenceRefs: [`Mục tiêu tự khai: "${goalLabel}"`, `Quỹ giờ: ${weeklyHours}h/tuần`],
        unknownUnknown: 'Chia nhỏ mục tiêu chung chung không đủ — cần đúng kiến thức tiên quyết và bài thử đầu ra đặc thù của đúng lĩnh vực.',
        primaryNodeId: track?.startingDiagnostics[0]?.entryNodes[0] || 'tkc.k05.vertical-slice',
        altHypothesis: {
          id: 'custom-hyp-alt',
          epistemicLevel: 'hypothesis',
          confidenceBand: 'Thấp (nhánh thay thế)',
          experimentDays: 14,
          text: 'Nhánh thay thế: Trước khi tạo sản phẩm, bạn cần củng cố đúng 1 khái niệm gốc bằng Tự Vấn Kiếm để tránh gãy nền.',
          evidenceRefs: ['Phản biện của người chơi'],
          unknownUnknown: 'Bắt tay làm khi thiếu hoàn toàn mô hình khái niệm nền.',
          primaryNodeId: 'tkc.k02.retrieval-active'
        }
      },
      {
        id: 'custom-unk-1',
        epistemicLevel: 'unknown',
        text: 'Vùng Thiên Cơ chưa biết: Điểm xuất phát thật của bạn ở lĩnh vực này đang ở mức nào (số 0 hoàn toàn hay đã từng tự làm thử), và bạn có nguồn phản hồi ngoài nào chưa?'
      }
    ],
    mentors: track?.domainMentors || SCENARIOS[1].mentors,
    practice: {
      title: track ? `Bước đầu 14 ngày · ${track.name}` : `Lát Cắt Sống 14 ngày [Tham số thiết kế] cho "${goalLabel}"`,
      t0Lock: `T0 khóa trước ngày 1 cho "${goalLabel}" (chưa có lịch sử dài hạn).`,
      instruction: track
        ? `Bước khởi động 15 phút ngay hôm nay: ${track.startingDiagnostics[0].firstAction15Min}`
        : 'Tạm dừng gom thêm tài liệu mới trong 14 ngày. Chọn đúng 1 đầu ra tối thiểu chạy được/dùng được, học đúng phần tiên quyết đang thiếu và mang ra va chạm thực tế.',
      promptQuestion: 'Ghi cụ thể 1 đầu ra hữu hình bạn sẽ hoàn thành trong 14 ngày tới:',
      sampleAnswer: track
        ? track.startingDiagnostics[0].firstAction15Min
        : `Tự hoàn thành 1 lát cắt sống đầu tiên cho "${goalLabel.slice(0, 45)}" và ghi lại 2 lỗi thực tế đã sửa.`
    },
    feedbackOptions: SCENARIOS[1].feedbackOptions,
    verification: {
      gateName: `Hồ sơ Chuẩn bị Cổng Luyện Khí · ${track ? track.badge : 'Mục tiêu tự nhập'}`,
      isRecoveryOnly: false,
      minWindowHours: 336,
      needsAiDefense: false,
      externalWitnessType: track ? track.tangibleMilestones[2] : 'Đầu ra hữu hình + nguồn phản hồi ngoại sinh cụ thể',
      t1Criteria: [
        'Hoàn thiện 1 đầu ra thực tế vượt mốc T0 đã khóa (không tính thời gian xem/đọc thụ động).',
        'Ghi nhận và sửa ít nhất 1–2 lỗi thực tế từ phản hồi ngoài hoặc tự kiểm nghiệm.',
        'Giữ vững ngưỡng nghỉ ngơi trong khung quỹ giờ tự khai.'
      ],
      controlComparison: 'Khác với lời khuyên chung "hãy chia nhỏ mục tiêu": gắn đúng cây tiên quyết, nguồn mở $0 và mốc kiểm chứng đặc thù của con đường bạn chọn.'
    }
  };
}
