// Tàng Kinh Các v2 — Nguyên mẫu Đồ thị Tri thức Ngoại tuyến (TD-02 & TD-03).
// Hoàn toàn độc lập DOM và bản lưu sản phẩm chính.

export const KNOWLEDGE_NODES = Object.freeze([
  {
    id: 'tkc.k01.recovery-floor',
    version: '1.0.1',
    title_world: 'Tức Mạch Dưỡng Nguyên',
    title_plain: 'Ngưỡng sàn giấc ngủ & phục hồi trước khi đặt chuẩn (0A)',
    tier: 'T1',
    domains: ['K01', 'K03'],
    target_realms: ['pham-nhan-0a', 'luyen-the-p1', 'luyen-the-p2'],
    situations: ['burnout_0a', 'lost_direction', 'overload'],
    unknown_unknown_signal: 'Cố ép đặt mục tiêu lớn trong lúc đang thiếu ngủ/kiệt sức cấp làm não giảm băng thông và tự trách nặng hơn.',
    prerequisites: [],
    complements: ['tkc.k03.compassionate-release'],
    contrasts_with: ['tkc.k02.deliberate-practice'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Đèn cạn dầu mà cố khơi bấc thì chỉ cháy khét sợi tim. Châm lại dầu ngủ cho đầy trước khi bàn chuyện đi xa.',
    kim_thu: 'Phân tích tổng hợp 70 nghiên cứu thiếu ngủ cấp tính (Lim & Dinges, 2010) cho thấy mất ngủ làm suy giảm mạnh chú ý duy trì (g ≈ -0.776) và trí nhớ làm việc. Cố lập kế hoạch dài hạn khi kiệt sức cấp thường dẫn tới bỏ cuộc dây chuyền.',
    boundary_and_counterevidence: 'Không thay thế chẩn đoán y tế nếu mất ngủ hoặc kiệt sức kéo dài hơn 2 tuần kèm triệu chứng thực thể/tâm lý nặng; lúc đó cần gặp bác sĩ hoặc chuyên gia.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Tạm cất tối thiểu 50% việc không khẩn cấp trong 7 ngày tới.',
        'Chốt 1 giờ tắt màn hình cố định để bảo vệ ngưỡng ngủ tối thiểu.',
        'Mỗi ngày chỉ giữ đúng 1 việc lõi nhỏ dưới 15 phút để không đứt hoàn toàn cảm giác chủ động.'
      ],
      stop_loss_rule: 'Nếu sau 7–14 ngày giảm tải mà mệt mỏi nặng vẫn không cải thiện, dừng tự tối ưu hóa và tìm hỗ trợ y tế.'
    },
    sources: ['Lim, J., & Dinges, D. F. (2010). Psychological Bulletin, 136(3), 375–389.', 'Mullainathan, S., & Shafir, E. (2013). Scarcity.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: true
  },
  {
    id: 'tkc.k03.compassionate-release',
    version: '1.0.1',
    title_world: 'Xả Trọng Khinh Hành',
    title_plain: 'Cắt tải có nguyên tắc & tự trắc ẩn sau vỡ nhịp (Release)',
    tier: 'T5',
    domains: ['K03', 'K09'],
    target_realms: ['pham-nhan-0a', 'pham-nhan-0b', 'luyen-the-p1'],
    situations: ['burnout_0a', 'overload', 'procrastination'],
    unknown_unknown_signal: 'Ôm 10 việc để cảm thấy mình chăm chỉ thực chất lại đẩy bản thân vào tê liệt lựa chọn và tự trách.',
    prerequisites: [],
    complements: ['tkc.k01.recovery-floor'],
    contrasts_with: ['tkc.k06.stop-loss-dip'],
    fallback_when_failed: ['tkc.k01.recovery-floor'],
    co_thu: 'Người qua đèo không giữ hết hành lý vì tiếc công gói ghém; họ bỏ bớt đá thừa để đôi chân còn bước tiếp tới trạm sau.',
    kim_thu: 'Breines & Chen (2012) cho thấy tự trắc ẩn sau khi trượt nhịp làm tăng động lực sửa sai cao hơn tự trách. Tách việc lõi khỏi việc thừa giúp khôi phục băng thông nhận thức.',
    boundary_and_counterevidence: 'Cần phân biệt cắt tải có nguyên tắc (để dồn lực cho việc lõi) với buông xuôi né tránh mọi trách nhiệm cam kết cứng.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Liệt kê các việc đang đè nặng trong đầu; đánh dấu việc nào thực sự có hạn cứng.',
        'Chọn cắt hoặc dời ít nhất 2 việc ít giá trị sang tuần sau (ghi rõ là chủ động cất, không phải thất bại).',
        'Giữ đúng 1–2 việc lõi vừa sức trong Khế Ước Tuần.'
      ],
      stop_loss_rule: 'Nếu việc bị cắt lại gây hệ quả thực lớn, thương lượng lại phạm vi với người liên quan thay vì im lặng bỏ ngang.'
    },
    sources: ['Breines, J. G., & Chen, S. (2012). PSPB, 38(9), 1133–1143.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: true
  },
  {
    id: 'tkc.k05.micro-exclusion',
    version: '1.0.1',
    title_world: 'Thử Đá Dò Đường',
    title_plain: 'Phép thử loại trừ 7 ngày (thay vì ngồi nghĩ tìm đam mê)',
    tier: 'T2',
    domains: ['K05', 'K03', 'K07'],
    target_realms: ['pham-nhan-0b', 'luyen-the-p1'],
    situations: ['lost_direction'],
    unknown_unknown_signal: 'Ngồi suy nghĩ trong phòng kín không bao giờ tạo ra dữ liệu về bản thân; phương hướng rõ ra nhờ loại trừ bằng hành động nhỏ có phản hồi.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k03.compassionate-release'],
    contrasts_with: ['tkc.k06.inversion-premortem'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Muốn biết suối nông hay sâu, đừng đứng trên bờ đoán mãi. Thả một hòn sỏi xuống chỗ cạn, nghe tiếng vang rồi bước tiếp.',
    kim_thu: 'Nghiên cứu về tiến bộ nhỏ có ý nghĩa (Amabile & Kramer, 2011) và phương pháp thử nghiệm nghề nghiệp chi phí thấp (Burnett & Evans, 2016) cho thấy hành động thử nghiệm ngắn tạo dữ liệu cảm nhận thực vượt trội so với suy tư trừu tượng kéo dài.',
    boundary_and_counterevidence: 'Phép thử 7 ngày chỉ đủ để kiểm tra ma sát ban đầu và hứng thú sơ bộ, không đủ để kết luận bạn có năng lực dài hạn ở lĩnh vực đó hay không.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Chọn 1 hướng tò mò nhất (không cần là đam mê cả đời).',
        'Thiết kế đúng 3 buổi thử nhỏ (mỗi buổi 25–30 phút) làm thao tác thật của hướng đó, không chỉ đọc giới thiệu.',
        'Sau mỗi buổi, ghi đúng 2 dòng: (1) Lúc làm thấy sáng ra hay kiệt sức? (2) Có muốn thử buổi kế tiếp không?'
      ],
      stop_loss_rule: 'Sau 7 ngày, nếu hướng thử hoàn toàn không hợp, ghi vào Bản đồ đã loại trừ (đây là thành quả, không phải thất bại) rồi chuyển sang hướng thứ 2.'
    },
    sources: ['Amabile, T., & Kramer, S. (2011). The Progress Principle. HBR Press.', 'Burnett, B., & Evans, D. (2016). Designing Your Life. Knopf.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k02.retrieval-active',
    version: '1.0.1',
    title_world: 'Tự Vấn Kiếm · Bản Thực Hành',
    title_plain: 'Truy hồi chủ động & Phá ảo giác đọc thụ động (Active Recall)',
    tier: 'T1',
    domains: ['K02', 'K04'],
    target_realms: ['luyen-the-p3', 'luyen-khi-so'],
    situations: ['big_goal_no_method', 'missing_foundations'],
    unknown_unknown_signal: 'Đọc hiểu trơn tru khi mở sách/xem video tạo ảo giác năng lực (Rozenblit & Keil, 2002); chỉ khi gấp sách tự tái tạo mới lộ chỗ trống thật.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k02.deliberate-practice', 'tkc.k05.vertical-slice'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k05.vertical-slice'],
    co_thu: 'Gấp cuốn phổ lại, múa thử giữa sân trống. Chỗ nào tay khựng, ấy mới là chỗ mắt vừa nhìn qua mà lòng chưa thấu.',
    kim_thu: 'Roediger & Karpicke (2006) và tổng hợp Adesope et al. (2017, g ≈ 0.50–0.70) khẳng định tự gợi nhớ không nhìn tài liệu tạo trí nhớ và chuyển giao mạnh hơn hẳn đọc lại hay gạch chân.',
    boundary_and_counterevidence: 'Nếu hoàn toàn chưa hiểu khái niệm gốc khiến gợi nhớ thất bại 100%, cần đọc 1 ví dụ mẫu (worked example) trước rồi mới truy hồi.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Mỗi khi học xong 25 phút, đóng toàn bộ tài liệu và tab trình duyệt.',
        'Tự viết ra 3 nguyên lý lõi + 1 ví dụ tự nghĩ trong 60 giây.',
        'Mở lại tài liệu đối chiếu 2 cột và khoanh đúng 1 chỗ mình nhớ sai hoặc bỏ sót để ôn lại sau 3 ngày.'
      ],
      stop_loss_rule: 'Nếu 3 lần liên tiếp không viết nổi quá 1 ý, cắt nhỏ khối học xuống còn 1/2 độ khó (kiểm tra lỗ hổng tiên quyết).'
    },
    sources: ['Roediger, H. L., & Karpicke, J. D. (2006). Psychological Science, 17(3), 249–255.', 'Adesope, O. O., et al. (2017). Review of Educational Research, 87(3), 659–701.', 'Rozenblit, L., & Keil, F. (2002). Cognitive Science, 26(5), 521–562.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k05.vertical-slice',
    version: '1.0.1',
    title_world: 'Nhất Trảm Thành Hình',
    title_plain: 'Cắt lát cắt sống tối thiểu (Minimum Viable Output)',
    tier: 'T5',
    domains: ['K05', 'K08', 'K12'],
    target_realms: ['luyen-the-p3', 'luyen-khi-so'],
    situations: ['big_goal_no_method', 'procrastination'],
    unknown_unknown_signal: 'Học lan man 6 tháng không ra sản phẩm thường vì ôm trọn bức tranh 2 năm thay vì khóa 1 lát cắt sống chạy được trong 14 ngày.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k02.deliberate-practice', 'tkc.k08.external-witness'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Thợ rèn không đúc cả kho binh khí cùng lúc. Đập xong một con dao cùn cắt được dây đã, rồi mới bàn tới thanh bảo kiếm.',
    kim_thu: 'Học chủ động gắn với đầu ra hoàn chỉnh (Freeman et al., 2014: giảm tỷ lệ trượt từ 33.8% xuống 21.8%, tăng điểm ~0.47 SD) giúp thoát vòng lặp xem bài giảng liên miên (tutorial hell) và tạo phản hồi thực tế sớm.',
    boundary_and_counterevidence: 'Ở các lĩnh vực an toàn cao (y khoa, kết cấu cầu đường), lát cắt đầu tiên phải là mô phỏng hoặc bài kiểm tra có giám sát, không thử bừa lên người thật.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Khóa phạm vi: đóng mọi khóa học mới trong 14 ngày.',
        'Chọn đúng 1 sản phẩm/đầu ra nhỏ nhất nhưng chạy trọn vẹn từ đầu tới cuối (T1).',
        'Khi kẹt lỗi kỹ thuật, chỉ tra cứu đúng lỗ hổng chặn bước hiện tại (Just-in-Time learning), không quay lại học lại từ chương 1.'
      ],
      stop_loss_rule: 'Nếu lát cắt vẫn quá lớn sau 4 ngày không ra mảnh chạy được, cắt đôi phạm vi thêm một lần nữa thay vì đổi sang công nghệ/hướng mới.'
    },
    sources: ['Freeman, S., et al. (2014). PNAS, 111(23), 8410–8415.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k02.deliberate-practice',
    version: '1.0.1',
    title_world: 'Chùy Luyện Bách Biến',
    title_plain: 'Luyện tập có chủ đích trên đúng 1 điểm yếu (Deliberate Practice)',
    tier: 'T5',
    domains: ['K02', 'K12'],
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'luyen-khi-trung', 'luyen-khi-hau'],
    situations: ['big_goal_no_method', 'plateau_automation'],
    unknown_unknown_signal: 'Lặp lại 100 giờ việc đã quen tay chỉ tạo sự tự động hóa đứng yên (Arrested Development), không nâng trần năng lực.',
    prerequisites: ['tkc.k01.recovery-floor', 'tkc.k02.retrieval-active'],
    complements: ['tkc.k08.external-witness'],
    contrasts_with: ['tkc.k01.recovery-floor'],
    fallback_when_failed: ['tkc.k05.vertical-slice'],
    co_thu: 'Đánh mãi vào chỗ sắt đã phẳng thì búa chỉ kêu cho vui tai. Quất đúng vết nứt còn sần, tay mỏi mới là lúc lưỡi đang thành.',
    kim_thu: 'Ericsson et al. (1993) chỉ ra tăng trưởng năng lực đòi hỏi tập ở rìa vùng khó kèm phản hồi sửa lỗi nhanh. Macnamara et al. (2014) lưu ý phương pháp này mạnh nhất ở miền có cấu trúc rõ và cần bổ trợ chiến lược ở miền mở.',
    boundary_and_counterevidence: 'Không hiệu quả nếu thiếu tiêu chí phản hồi khách quan; tập vượt ngưỡng quá 3–4 giờ sâu/ngày kéo dài dễ gây kiệt sức.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Tách ra đúng 1 tiểu kỹ năng gây lỗi nhiều nhất trong đầu ra gần đây.',
        'Đặt tiêu chí đạt/chưa đạt nhị phân trước khi tập.',
        'Ghi nhật ký lỗi (Error Log) ngay sau mỗi phiên 30–45 phút và nhờ 1 nhân chứng ngoại sinh soi lại trong vòng 48 giờ.'
      ],
      stop_loss_rule: 'Nếu lỗi cốt lõi không giảm sau 14 ngày, kiểm tra lại kiến thức tiên quyết hoặc tìm người có kinh nghiệm chỉ lỗi ngầm.'
    },
    sources: ['Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). Psychological Review, 100(3), 363–406.', 'Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L. (2014). Psychological Science, 25(8), 1608–1618.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k08.external-witness',
    version: '1.0.1',
    title_world: 'Chiếu Gương Ngoại Cảnh',
    title_plain: 'Kiểm chứng bằng Nhân chứng Ngoại sinh & Chống tự chấm điểm',
    tier: 'T4',
    domains: ['K08', 'K04', 'K09'],
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'truc-co-so'],
    situations: ['big_goal_no_method', 'plateau_automation'],
    unknown_unknown_signal: 'Làm sản phẩm đóng kín trong máy tính rồi tự khen đẹp là vòng lặp tự lừa dối nguy hiểm nhất; chỉ phản hồi thực từ ngoài đời mới kiểm định được giá trị.',
    prerequisites: ['tkc.k05.vertical-slice'],
    complements: ['tkc.k02.deliberate-practice'],
    contrasts_with: ['tkc.k03.compassionate-release'],
    fallback_when_failed: ['tkc.k05.vertical-slice'],
    co_thu: 'Thanh kiếm đẹp trong hộp gỗ chưa từng chạm cành trúc thì chưa biết bén hay cùn. Mang ra sạp hỏi người thật cần dùng.',
    kim_thu: 'Kahneman & Klein (2009) khẳng định phản hồi khách quan, kịp thời là điều kiện bắt buộc để hình thành năng lực thật; Urbach et al. (2014) cảnh báo tự chấm điểm dễ biến thành hình thức.',
    boundary_and_counterevidence: 'Ý kiến số đông hoặc người dùng không đúng tệp có thể gây nhiễu; cần phân biệt góp ý về vấn đề thật với đòi hỏi tùy hứng.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Chọn 1 trong 4 Loại Nhân chứng Ngoại sinh: Kỳ thi chuẩn / 3 người dùng thật / Phát hành công khai / Phản biện đồng nghiệp.',
        'Đưa bản lát cắt sống ra kiểm chứng mà không giải thích bào chữa trước.',
        'Ghi lại nguyên văn 2 điểm vấp thật nhất mà người ngoài chỉ ra.'
      ],
      stop_loss_rule: 'Nếu 3 người dùng đúng tệp đều không thấy ích lợi, xem xét lại bài toán gốc thay vì cố trau chuốt bề mặt.'
    },
    sources: ['Kahneman, D., & Klein, G. (2009). American Psychologist, 64(6), 515–526.', 'Urbach, D. R., et al. (2014). NEJM, 370, 1029–1038.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k06.stop-loss-dip',
    version: '1.0.1',
    title_world: 'Kỳ Đổi Cốt · Nhẫn Tụt Đợi Nhảy',
    title_plain: 'Vượt Bình cảnh qua Pha Tụt (Plateau–Dip–Leap) & Mốc Dừng Lỗ 4 tuần',
    tier: 'T2',
    domains: ['K06', 'K02', 'K14'],
    target_realms: ['luyen-khi-trung', 'luyen-khi-hau', 'truc-co-so'],
    situations: ['plateau_automation', 'expert_bottleneck'],
    unknown_unknown_signal: 'Chuyên gia thường sợ cảm giác tệ đi tạm thời khi bỏ cách làm quen tay (Dip Avoidance), nên mãi mắc kẹt ở cực đại cục bộ cũ.',
    prerequisites: ['tkc.k02.deliberate-practice'],
    complements: ['tkc.k08.bottleneck-leverage', 'tkc.k06.inversion-premortem'],
    contrasts_with: ['tkc.k03.compassionate-release'],
    fallback_when_failed: ['tkc.k06.inversion-premortem'],
    co_thu: 'Cũ mà thuận tay là cái bẫy êm nhất. Muốn đổi thế kiếm mới, phải chịu bảy phần lúng túng của tuần đầu — nhưng cũng phải định sẵn ngày dừng lỗ để khỏi cố chấp đường cùng.',
    kim_thu: 'Gray & Lindstedt (2017) mô hình hóa quá trình đột phá chuyên gia gồm 3 pha: Bình cảnh (Plateau) → Tụt hiệu suất tạm thời (Dip) khi bỏ chiến lược cũ → Bật nhảy (Leap) vượt trần cũ.',
    boundary_and_counterevidence: 'Không phải mọi pha tụt đều dẫn tới bước nhảy! Nếu không đặt mốc dừng lỗ (4 tuần) và chỉ báo dẫn đường, người chơi dễ nhầm chiến lược sai với pha tụt tự nhiên.',
    practice_protocol: {
      duration_days: 28,
      steps: [
        'Chỉ tên chính xác thói quen/phương pháp quen tay đang tạo trần cũ.',
        'Chọn 1 ca biên khó ngoài vùng an toàn và áp cấu trúc cách làm mới trong 28 ngày.',
        'Chấp nhận hiệu suất tốc độ giảm 15–30% trong 10–14 ngày đầu, theo dõi chỉ báo chất lượng/đòn bẩy; đến ngày 28 đánh giá theo mốc dừng lỗ đã khóa.'
      ],
      stop_loss_rule: 'Đến ngày 28, nếu cả chất lượng lẫn khả năng lặp lại đều không có dấu hiệu đi lên, rút kinh nghiệm và quay lại chẩn đoán gốc (không cố chấp mù quáng).'
    },
    sources: ['Gray, W. D., & Lindstedt, J. K. (2017). Cognitive Science, 41(7), 1838–1870.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k08.bottleneck-leverage',
    version: '1.0.1',
    title_world: 'Phá Cổ Chai · Lập Hệ Thống',
    title_plain: 'Phá Nút Cổ Chai Cá Nhân & Tạo Đòn Bẩy Hệ Thống (Trúc Cơ)',
    tier: 'T4',
    domains: ['K08', 'K09', 'K10'],
    target_realms: ['luyen-khi-vien-man', 'truc-co-so', 'truc-co-hau'],
    situations: ['expert_bottleneck', 'plateau_automation'],
    unknown_unknown_signal: 'Ở bậc chuyên gia, làm nhanh hơn 20% không còn tạo đột phá; nút cổ chai thật nằm ở chỗ mọi quyết định và thao tác lặp đều phải đi qua chính đôi tay bạn.',
    prerequisites: ['tkc.k06.stop-loss-dip', 'tkc.k08.external-witness'],
    complements: ['tkc.k06.inversion-premortem'],
    contrasts_with: ['tkc.k02.deliberate-practice'],
    fallback_when_failed: ['tkc.k06.inversion-premortem'],
    co_thu: 'Một người thợ giỏi nhất thôn vẫn không thể một mình gánh cả mùa rèn bằng hai bàn tay. Phải biết lập khuôn chuẩn, chế khí cụ, và giao phần lặp cho cộng sự.',
    kim_thu: 'Lý thuyết Nút cổ chai (Goldratt & Cox, 1984) và thiết kế công việc/tổ chức (Jaques, 1986; Bloom et al., 2013) cho thấy đòn bẩy bậc cao đến từ chuẩn hóa quy trình, công cụ hóa tri thức, và ủy thác có kiểm soát.',
    boundary_and_counterevidence: 'Với hộ kinh doanh 1 người hoặc nghệ nhân độc bản, không nên ép lập tổ chức cồng kềnh; đòn bẩy phù hợp là công cụ hóa, chọn bài toán giá trị cao hơn và giảm tác vụ lặp.',
    practice_protocol: {
      duration_days: 28,
      steps: [
        'Ghi nhận 1 tuần để chỉ ra 3 công đoạn lặp lại chiếm trên 40% thời gian của bạn.',
        'Chọn đúng 1 công đoạn để đóng gói thành quy trình/template/công cụ chạy lại được hoặc giao cho cộng sự kèm tiêu chí nghiệm thu.',
        'Đo số giờ giải phóng được trong 4 tuần để chuyển sang bài toán chiến lược.'
      ],
      stop_loss_rule: 'Nếu việc ủy thác/công cụ hóa tốn thời gian sửa lỗi nhiều hơn tự làm sau 2 chu kỳ, viết lại tiêu chí đầu ra rõ ràng trước khi mở rộng.'
    },
    sources: ['Goldratt, E. M., & Cox, J. (1984). The Goal. North River Press.', 'Jaques, E. (1986). Requisite Organization.', 'Bloom, N., et al. (2013). QJE, 128(1), 1–51.'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },
  {
    id: 'tkc.k06.inversion-premortem',
    version: '1.0.1',
    title_world: 'Nghịch Chiêm Phòng Nứt',
    title_plain: 'Tư duy Đảo ngược & Chẩn đoán Thất bại Trước (Pre-mortem)',
    tier: 'T4',
    domains: ['K06', 'K04'],
    target_realms: ['luyen-khi-hau', 'truc-co-so', 'truc-co-trung'],
    situations: ['expert_bottleneck', 'big_goal_no_method', 'plateau_automation'],
    unknown_unknown_signal: 'Chuyên gia có xu hướng tự tin quá mức vào kế hoạch của mình; đảo ngược câu hỏi thành "Giả sử 6 tháng nữa thất bại, vì sao?" bóc lộ ngay điểm mù cấu trúc.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k06.stop-loss-dip', 'tkc.k08.bottleneck-leverage'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k08.external-witness'],
    co_thu: 'Đừng chỉ xem thế cờ thắng. Hãy nhìn trước nước cờ khiến cả bàn sụp đổ sau sáu tháng, rồi khoan hốc chặn từ khi vết nứt chưa thành.',
    kim_thu: 'Gary Klein (2007) đề xuất Pre-mortem giúp giảm thiên kiến lạc quan (planning fallacy) và lôi ra các rủi ro bị nhóm/cá nhân né tránh nói thẳng.',
    boundary_and_counterevidence: 'Chỉ hiệu quả khi gắn với xác suất cơ sở (base rates) và 1 hành động phòng ngừa cụ thể; nếu liệt kê quá nhiều nỗi sợ mơ hồ sẽ gây tê liệt hành động.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Giả định rằng sau 90 ngày kế hoạch hiện tại thất bại hoàn toàn.',
        'Viết ra 2 nguyên nhân thật nhất (không đổ cho xui xẻo hay lười) đã kéo nó sụp.',
        'Thiết kế 1 chốt chặn thực tế cho nguyên nhân có xác suất cao nhất ngay tuần này.'
      ],
      stop_loss_rule: 'Giới hạn tối đa 2 rủi ro lớn nhất để hành động, không sa đà lo âu viển vông.'
    },
    sources: ['Klein, G. (2007). Performing a Project Premortem. Harvard Business Review.', 'Mellers, B., et al. (2015). Psychological Science, 26(9).'],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  }
]);

export const NODE_MAP = Object.freeze(Object.fromEntries(KNOWLEDGE_NODES.map(n => [n.id, n])));

// Kiểm định lược đồ Tàng Kinh Các (TD-INV-05): đủ phản chứng, nguồn, fallback, cạnh liên kết, giao thức và DAG không chu trình.
export function validateKnowledgeGraph(nodes = KNOWLEDGE_NODES) {
  const errors = [];
  const map = new Map(nodes.map(n => [n.id, n]));
  for (const n of nodes) {
    if (!n.id || !n.title_world || !n.title_plain) errors.push(`${n.id}: thiếu định danh/tiêu đề`);
    if (!n.boundary_and_counterevidence || n.boundary_and_counterevidence.trim().length < 20) {
      errors.push(`${n.id}: thiếu phản chứng hoặc biên giới áp dụng`);
    }
    if (!Array.isArray(n.sources) || n.sources.length < 1) errors.push(`${n.id}: thiếu nguồn khoa học`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.reviewed_at || '')) errors.push(`${n.id}: ngày reviewed_at không hợp lệ`);
    if (!Number.isInteger(n.review_ttl_days) || n.review_ttl_days <= 0) {
      errors.push(`${n.id}: review_ttl_days phải là số nguyên dương`);
    }
    if (!Array.isArray(n.practice_protocol?.steps) || n.practice_protocol.steps.length < 1) {
      errors.push(`${n.id}: thiếu bước thực hành trong practice_protocol`);
    }
    if (n.tier === 'T5' && (!Array.isArray(n.fallback_when_failed) || n.fallback_when_failed.length < 1)) {
      errors.push(`${n.id}: nút thực hành T5 thiếu cạnh fallback_when_failed`);
    }
    for (const rel of ['prerequisites', 'complements', 'contrasts_with', 'fallback_when_failed']) {
      for (const targetId of n[rel] || []) {
        if (!map.has(targetId)) errors.push(`${n.id}: cạnh ${rel} trỏ tới nút không tồn tại (${targetId})`);
      }
    }
  }
  const state = new Map();
  const dfs = (id, stack) => {
    state.set(id, 1);
    const node = map.get(id);
    for (const dep of node?.prerequisites || []) {
      if (!map.has(dep)) continue;
      if (state.get(dep) === 1) {
        errors.push(`Chu trình tiên quyết phát hiện: ${[...stack, dep].join(' -> ')}`);
      } else if (!state.get(dep)) {
        dfs(dep, [...stack, dep]);
      }
    }
    state.set(id, 2);
  };
  for (const n of nodes) {
    if (!state.get(n.id)) dfs(n.id, [n.id]);
  }
  return { valid: errors.length === 0, errors };
}

export function prerequisiteChain(nodeId, nodes = KNOWLEDGE_NODES) {
  const map = new Map(nodes.map(n => [n.id, n]));
  const visited = new Set();
  const ordered = [];
  const visit = id => {
    if (visited.has(id) || !map.has(id)) return;
    visited.add(id);
    for (const dep of map.get(id).prerequisites || []) visit(dep);
    ordered.push(map.get(id));
  };
  visit(nodeId);
  return ordered;
}

// Truy xuất tri thức theo hoàn cảnh (TD-03 §4) — TUYỆT ĐỐI KHÔNG đọc trường nhật ký riêng (TD-INV-01).
export function retrieveKnowledge({
  situation,
  energy0A = false,
  rejectedMethods = [],
  completedIds = [],
  limit = 2
} = {}) {
  const rejected = new Set(rejectedMethods);
  const completed = new Set(completedIds);

  let candidates = KNOWLEDGE_NODES.filter(n => n.status === 'active' && !rejected.has(n.id));
  if (energy0A) {
    candidates = candidates.filter(n => n.safe_for_0a);
  }

  const scored = candidates.map(n => {
    let score = 0;
    if (situation && n.situations.includes(situation)) score += 10;
    const missingPrereqs = (n.prerequisites || []).filter(p => !completed.has(p));
    if (missingPrereqs.length === 0) score += 3;
    else score -= missingPrereqs.length;
    return { node: n, score, missingPrereqs: missingPrereqs.map(id => NODE_MAP[id]).filter(Boolean) };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(1, limit));
}

export function fallbackFor(nodeId, { energy0A = false, rejectedMethods = [] } = {}) {
  const node = NODE_MAP[nodeId];
  if (!node) return null;
  const rejected = new Set(rejectedMethods);
  const list = (node.fallback_when_failed || [])
    .map(id => NODE_MAP[id])
    .filter(n => n && !rejected.has(n.id) && (!energy0A || n.safe_for_0a));
  return list[0] || (energy0A ? NODE_MAP['tkc.k01.recovery-floor'] : null);
}
