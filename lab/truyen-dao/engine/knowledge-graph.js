// Tàng Kinh Các v1 Thực Dùng — 18 Nút Tri Thức Đòn Bẩy (TD-12).
// Độc lập DOM, không đụng Web Storage, đối chiếu 18 phương diện Luyện Tâm & 12 công pháp sản phẩm.
// Mọi nút đều tự tổng hợp nguyên bản, ghi rõ nguồn truy xuất, phạm vi bằng chứng, phản chứng và bài thử chuyển giao.

export const KB_SCHEMA_VERSION = '2.0';

export const DOMAIN_LABELS = Object.freeze({
  K01: 'Thể chất, Giấc ngủ & Nhịp phục hồi',
  K02: 'Học tập, Ghi nhớ & Luyện tập có chủ đích',
  K03: 'Ý chí, Kỷ luật, Môi trường & Thực thi',
  K04: 'Logic, Tư duy phản biện & Giải quyết vấn đề',
  K05: 'Hoạch định, Thử nghiệm & Ra sản phẩm',
  K06: 'Ra quyết định, Xác suất & Quản trị rủi ro',
  K08: 'Hệ thống, Nút cổ chai & Đòn bẩy quy trình',
  K09: 'Giao tiếp, Ranh giới & Phản hồi',
  K10: 'Công cụ & AI có thẩm định'
});

export const KNOWLEDGE_NODES = Object.freeze([
  // 1. Giấc ngủ & ngưỡng phục hồi 0A
  {
    id: 'tkc.k01.recovery-floor',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Tức Mạch Dưỡng Nguyên',
    title_plain: 'Ngưỡng sàn giấc ngủ & phục hồi trước khi đặt chuẩn (0A)',
    tier: 'T1',
    domains: ['K01', 'K03'],
    luyen_tam_dimensions: [1, 5, 18],
    product_scroll_link: 'hoi-dau',
    target_realms: ['pham-nhan-0a', 'luyen-the-p1', 'luyen-the-p2'],
    situations: ['burnout_0a', 'lost_direction', 'overload'],
    target_problem: 'Kiệt sức kéo dài, thiếu ngủ liên tiếp nhưng vẫn cố lập kế hoạch lớn rồi tự trách khi vỡ nhịp.',
    who_should_use: 'Người tự khai đang cạn năng lượng, ngủ thất thường nhiều đêm liền hoặc vừa trải qua giai đoạn quá tải nặng.',
    trigger_signs: [
      'Thường xuyên buồn ngủ ban ngày, đọc 1 đoạn ngắn phải đọc đi đọc lại nhiều lần.',
      'Mở sổ kế hoạch lúc khuya rồi bỏ trắng liên tiếp nhiều ngày.'
    ],
    unknown_unknown_signal: 'Cố ép đặt mục tiêu lớn khi thiếu ngủ làm suy giảm băng thông chú ý và tự trách dây chuyền — lỗi nằm ở nguồn lực sinh học trước khi nằm ở kỷ luật.',
    prerequisites: [],
    complements: ['tkc.k03.compassionate-release', 'tkc.k01.energy-rhythm'],
    contrasts_with: ['tkc.k02.deliberate-practice'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Đèn cạn dầu mà cố khơi bấc thì chỉ cháy khét sợi tim. Châm lại dầu ngủ cho đầy trước khi bàn chuyện đi xa.',
    kim_thu: 'Phân tích tổng hợp 70 nghiên cứu thiếu ngủ cấp tính của Lim & Dinges (2010) ghi nhận suy giảm mạnh ở chú ý duy trì (g ≈ -0.776) và trí nhớ làm việc. Khung khan hiếm nhận thức (Mullainathan & Shafir, 2013) cũng chỉ ra tình trạng thiếu băng thông đẩy con người vào quyết định ngắn hạn và bỏ cuộc sớm.',
    evidence_scope: 'Mạnh đối với thiếu ngủ cấp tính <48h và suy giảm chú ý đo trong phòng thí nghiệm; ở thiếu ngủ mạn tính nhẹ (5–6h/đêm), mức suy giảm tích lũy dần qua nhiều ngày.',
    uncertainties: 'Mốc 7 ngày phục hồi là [Tham số thiết kế], không phải ngưỡng y khoa chung cho mọi cơ địa hay người làm ca đêm kéo dài.',
    boundary_and_counterevidence: 'Đây là giao thức giảm tải công việc, KHÔNG phải chẩn đoán hay điều trị y tế. Nếu mất ngủ, kiệt sức nặng hoặc sa sút tâm trạng kéo dài >2 tuần, cần gặp bác sĩ hoặc chuyên gia tâm lý.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Liệt kê việc tuần này và tạm cất tối thiểu 50% đầu việc không có hạn cứng bắt buộc.',
        'Chốt 1 mốc dừng màn hình/công việc trước giờ ngủ dự kiến 45 phút trong 7 ngày.',
        'Mỗi ngày chỉ giữ đúng 1 việc lõi cực gọn dưới 15 phút để duy trì cảm giác chủ động mà không tạo áp lực.'
      ],
      difficulty_ladder: [
        'Mức 1 (Nền): Giữ 1 mốc dừng việc tối cố định trong 3 ngày liên tiếp.',
        'Mức 2 (Ổn định): Duy trì ngưỡng ngủ tối thiểu 7 ngày và cắt gọn danh sách việc ngày còn <= 2 việc.',
        'Mức 3 (Chuyển tiếp): Sau 7 ngày tỉnh táo hơn, mới mở lại 1 khối làm việc sâu 25 phút vào giờ sáng.'
      ],
      feedback_signals: ['Cảm giác tỉnh táo buổi sáng ổn định hơn', 'Không còn bỏ trắng toàn bộ việc vì kiệt sức tối muộn'],
      adjustment_when_stuck: 'Nếu vẫn không giữ nổi mốc dừng tối do lịch ca kíp hoặc chăm gia đình, chuyển sang nút Nhật Thời Điệu Tức (tkc.k01.energy-rhythm) để bảo vệ 1 khung nghỉ ngắn ban ngày thay vì ép khung giờ hành chính.',
      stop_loss_rule: 'Nếu đã cắt tải 7–14 ngày mà kiệt sức/mất ngủ vẫn không giảm, dừng tự tối ưu hóa và tìm hỗ trợ y tế chuyên môn.'
    },
    application_trial: {
      tangible_output: 'Nhật ký 7 ngày ghi giờ ngủ + danh sách ít nhất 3 đầu việc đã chủ động gác lại.',
      success_criteria: [
        'Ít nhất 5/7 ngày giữ được mốc dừng việc buổi tối (hoặc mốc nghỉ tương đương theo ca trực).',
        'Không thức đêm làm bù cho bất kỳ mục tiêu cá nhân nào trong 7 ngày.'
      ],
      transfer_exercise: 'Áp dụng lại quy tắc cắt tải 50% ngay khi gặp đợt tăng ca hoặc biến cố gia đình ở tháng kế tiếp thay vì chờ kiệt sức mới dừng.'
    },
    sources: [
      'Lim, J., & Dinges, D. F. (2010). A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. Psychological Bulletin, 136(3), 375–389.',
      'Mullainathan, S., & Shafir, E. (2013). Scarcity: Why Having Too Little Means So Much. Times Books.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: true
  },

  // 2. Nhịp năng lượng & ca kíp
  {
    id: 'tkc.k01.energy-rhythm',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Nhật Thời Điệu Tức',
    title_plain: 'Ghép việc khó vào khung tỉnh táo thực (hỗ trợ cả ca kíp & giờ rời)',
    tier: 'T5',
    domains: ['K01', 'K05'],
    luyen_tam_dimensions: [1, 2, 4],
    product_scroll_link: 'huong-tru',
    target_realms: ['pham-nhan-0a', 'pham-nhan-0b', 'luyen-the-p1', 'luyen-the-p2'],
    situations: ['overload', 'procrastination', 'burnout_0a'],
    target_problem: 'Quản lý thời gian theo số giờ trống trên lịch nhưng luôn xếp việc khó nhất vào lúc não đã mệt nhất.',
    who_should_use: 'Người bận rộn, làm ca kíp, hoặc văn phòng tối về mệt nhưng cứ cố học việc khó lúc 22h–23h.',
    trigger_signs: [
      'Có 2 tiếng rảnh buổi tối nhưng ngồi nhìn màn hình không vào được chữ nào.',
      'Áp dụng lịch dậy 5h sáng của người khác rồi gãy sau 3 ngày.'
    ],
    unknown_unknown_signal: '1 giờ tỉnh táo sâu tạo giá trị vượt xa 3 giờ mệt mỏi; quản trị năng lượng và nhịp sinh học quan trọng hơn nhồi thêm giờ.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k03.environment-friction', 'tkc.k03.compassionate-release'],
    contrasts_with: ['tkc.k05.vertical-slice'],
    fallback_when_failed: ['tkc.k01.recovery-floor'],
    co_thu: 'Thợ mộc giỏi không xẻ gỗ cứng khi lưỡi cưa đã cùn và tay đã run. Hãy dành lúc khí mạch sáng nhất cho nhát đục khó nhất.',
    kim_thu: 'Nghiên cứu của Pencavel (2015) cho thấy sản lượng biên giảm mạnh khi làm việc quá 49–55 giờ/tuần. Các nghiên cứu về đồng bộ nhịp sinh học (synchrony effect, May & Hasher, 1998) cho thấy khả năng kiểm soát ức chế và giải quyết vấn đề cao hơn rõ rệt trong khung giờ tối ưu cá nhân so với khung giờ lệch nhịp.',
    evidence_scope: 'Tốt cho công việc tri thức cần tập trung sâu và kiểm soát xao nhãng; bằng chứng gốc của Pencavel đến từ dữ liệu nhà máy, dùng làm mốc cảnh báo suy giảm biên chứ không phải ngưỡng cứng.',
    uncertainties: 'Khung tỉnh táo tối ưu khác nhau theo từng kiểu nhịp sinh học (chronotype) và bị đảo lộn khi đổi ca xoay vòng.',
    boundary_and_counterevidence: 'Với người làm ca trực 12 giờ cố định hoặc chăm con nhỏ, không thể luôn chọn được khung giờ lý tưởng; khi đó cần chuyển sang chuẩn 2–3 khối sâu/tuần vào ngày nghỉ ca thay vì ép đều hằng ngày.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Trong 5 ngày, chấm nhanh mức tỉnh táo (Cao / Vừa / Cạn) vào 3 mốc: đầu ngày, giữa ngày, cuối ngày.',
        'Xác định 2–3 khung "Cao" có thật trong tuần (chấp nhận cả khung cuối tuần hoặc sáng sớm 25 phút).',
        'Đặt DUY NHẤT 1 việc đòi hỏi tư duy cao vào khung "Cao", đẩy toàn bộ việc hành chính/trả lời tin nhắn sang khung "Vừa".'
      ],
      difficulty_ladder: [
        'Mức 1: Bảo vệ đúng 2 khung 25 phút tỉnh táo/tuần cho việc lõi.',
        'Mức 2: Duy trì 4 khung 35–45 phút/tuần trong 2 tuần liên tiếp.',
        'Mức 3: Tự điều phối lại lịch trong tuần bận bất ngờ mà không đẩy việc khó sang đêm khuya.'
      ],
      feedback_signals: ['Hoàn thành việc khó nhanh hơn với ít cảm giác ép buộc hơn', 'Giảm hẳn số buổi bỏ cuộc giữa chừng buổi tối'],
      adjustment_when_stuck: 'Nếu cả 3 mốc đều "Cạn" liên tiếp 5 ngày, đừng chỉnh lịch nữa — quay ngay về Tức Mạch Dưỡng Nguyên (tkc.k01.recovery-floor).',
      stop_loss_rule: 'Không dùng việc sắp xếp lịch làm cái cớ trì hoãn bắt đầu quá 48 giờ.'
    },
    application_trial: {
      tangible_output: 'Bản đồ nhịp tỉnh táo 5 ngày + lịch thực tế hoàn thành tối thiểu 3 khối việc lõi trong khung tỉnh táo.',
      success_criteria: [
        'Hoàn thành >= 3 khối việc lõi trong khung tự ghi "Cao" (không cần khung 5h sáng).',
        'Ghi rõ ít nhất 2 việc vặt đã được dời khỏi khung tỉnh táo.'
      ],
      transfer_exercise: 'Áp dụng cách xếp khung năng lượng này vào 1 tuần có lịch họp dày hoặc lịch thi/đợt cao điểm.'
    },
    sources: [
      'Pencavel, J. (2015). The Productivity of Working Hours. The Economic Journal, 125(589), 2052–2076.',
      'May, C. P., & Hasher, L. (1998). Synchrony effects in inhibitory control over thought and action. Journal of Experimental Psychology: Human Perception and Performance, 24(2), 363–379.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: true
  },

  // 3. Cắt tải có nguyên tắc & tự trắc ẩn
  {
    id: 'tkc.k03.compassionate-release',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Xả Trọng Khinh Hành',
    title_plain: 'Cắt tải có nguyên tắc & tự trắc ẩn sau vỡ nhịp (Release)',
    tier: 'T5',
    domains: ['K03', 'K09'],
    luyen_tam_dimensions: [3, 5, 8],
    product_scroll_link: 'hoi-dau',
    target_realms: ['pham-nhan-0a', 'pham-nhan-0b', 'luyen-the-p1', 'luyen-the-p2'],
    situations: ['burnout_0a', 'overload', 'procrastination'],
    target_problem: 'Ôm quá nhiều mục tiêu song song dẫn tới tê liệt; hoặc vừa trượt nhịp 1–2 ngày liền tự trách rồi bỏ hẳn cả tuần (hiệu ứng what-the-hell).',
    who_should_use: 'Người đang gánh nhiều trách nhiệm cùng lúc, hoặc hay bỏ ngang hoàn toàn sau một lần lỡ nhịp.',
    trigger_signs: [
      'Danh sách việc cần làm dài trên 10 mục nhưng 3 ngày liền không xong mục trọng tâm nào.',
      'Tự nhủ "hỏng tuần này rồi, đợi thứ Hai tuần sau làm lại từ đầu".'
    ],
    unknown_unknown_signal: 'Tự trách gắt không tạo thêm kỷ luật mà kích hoạt né tránh cảm xúc; cắt bớt việc thừa là hành động kỷ luật bậc cao chứ không phải bỏ cuộc.',
    prerequisites: [],
    complements: ['tkc.k01.recovery-floor', 'tkc.k09.clear-request-boundary'],
    contrasts_with: ['tkc.k06.inversion-premortem'],
    fallback_when_failed: ['tkc.k01.recovery-floor'],
    co_thu: 'Người qua đèo không giữ hết hành lý vì tiếc công gói ghém; họ đặt bớt đá thừa xuống ven đường để đôi chân còn đi tới trạm sau.',
    kim_thu: 'Thí nghiệm của Breines & Chen (2012) cho thấy phản ứng tự trắc ẩn sau sai lầm làm tăng động lực tự cải thiện cao hơn hẳn tự trách hoặc tự biện hộ. Về mặt hành vi, cắt số mục tiêu song song giúp tránh hiệu ứng vỡ đê (what-the-hell effect) sau một lần trượt nhịp.',
    evidence_scope: 'Tốt trong bối cảnh phục hồi sau vấp ngã và quá tải kế hoạch cá nhân; phần thí nghiệm gốc của Breines & Chen đo ý định và nỗ lực ngắn hạn trong phòng thí nghiệm.',
    uncertainties: 'Tốc độ quay lại <= 3–5 ngày sau vỡ nhịp là [Tham số thiết kế] cần kiểm chứng trên người bận rộn ngoài đời.',
    boundary_and_counterevidence: 'Cắt tải có nguyên tắc KHÁC với trốn tránh trách nhiệm đã cam kết với người khác. Nếu đầu việc cần cắt ảnh hưởng tới đồng nghiệp/gia đình, bắt buộc phải báo trước và thương lượng phạm vi.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Viết toàn bộ việc đang treo trong đầu ra một tờ giấy; khoanh tròn tối đa 2 việc thực sự tạo ra khác biệt tuần này.',
        'Chọn ít nhất 2 việc ít giá trị để chủ động "Cất kho" (ghi rõ ngày xem lại) hoặc báo cắt/dời với người liên quan.',
        'Khi lỡ 1 buổi, viết đúng 1 câu không phán xét về nguyên nhân thực rồi làm phiên bản 10 phút trong vòng 48 giờ.'
      ],
      difficulty_ladder: [
        'Mức 1: Chủ động cất 2 việc thừa và quay lại trong <= 72 giờ sau 1 lần lỡ nhịp.',
        'Mức 2: Duy trì danh sách <= 2 việc lõi/ngày trong 2 tuần kể cả khi có sự cố bất ngờ.',
        'Mức 3: Chủ động thương lượng dời/cắt phạm vi với người khác trước khi vỡ hạn.'
      ],
      feedback_signals: ['Tỷ lệ hoàn thành việc lõi tăng rõ', 'Thời gian hồi phục sau ngày vỡ nhịp rút xuống <= 2–3 ngày'],
      adjustment_when_stuck: 'Nếu không cắt được vì mọi việc đều do người khác giao, chuyển sang Minh Ngôn Lập Giới (tkc.k09.clear-request-boundary) để đàm phán ưu tiên.',
      stop_loss_rule: 'Không biến việc cắt tải thành thói quen hủy mọi cam kết cốt lõi quá 2 tuần liên tiếp.'
    },
    application_trial: {
      tangible_output: 'Danh sách "Chủ động cất lại" (>= 2 mục) + nhật ký 1 lần quay lại thực hành sau ngày lỡ nhịp trong <= 72 giờ.',
      success_criteria: [
        'Cắt hoặc dời rõ ràng >= 2 việc không lõi trong tuần.',
        'Hoàn thành >= 1 việc lõi trong ngày quay lại thay vì chờ tuần mới.'
      ],
      transfer_exercise: 'Áp dụng nguyên tắc Cất kho trước khi bắt đầu một dự án mới để tạo khoảng trống trước khi nhận thêm tải.'
    },
    sources: [
      'Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: true
  },

  // 4. Ý định thực thi & WOOP
  {
    id: 'tkc.k03.implementation-intentions',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Nhược Tức Kính Mộng',
    title_plain: 'Chống trì hoãn mở đầu bằng If–Then, WOOP & Khởi thế 2 phút',
    tier: 'T1',
    domains: ['K03'],
    luyen_tam_dimensions: [3, 4, 9],
    product_scroll_link: 'nhuoc-tuc',
    target_realms: ['pham-nhan-0b', 'luyen-the-p1', 'luyen-the-p2'],
    situations: ['procrastination', 'big_goal_no_method', 'know_task'],
    target_problem: 'Biết rõ việc cần làm và rất muốn làm, nhưng đến giờ lại lần lữa, dọn bàn, lướt điện thoại hoặc chờ "có hứng".',
    who_should_use: 'Người thường xuyên trì hoãn lúc bắt đầu dù đã có mục tiêu rõ ràng.',
    trigger_signs: [
      'Lên kế hoạch rất kỹ nhưng trì hoãn ngay bước mở tệp/mở sách đầu tiên.',
      'Thấy việc lớn quá khó nên đổi sang làm việc vặt cho đỡ áy náy.'
    ],
    unknown_unknown_signal: 'Trì hoãn chủ yếu là cơ chế điều hòa cảm xúc ngắn hạn trước khó chịu/mơ hồ (Sirois & Pychyl, 2013), không phải bài toán thiếu thêm câu nói truyền động lực.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k03.environment-friction', 'tkc.k05.vertical-slice'],
    contrasts_with: ['tkc.k03.compassionate-release'],
    fallback_when_failed: ['tkc.k03.environment-friction'],
    co_thu: 'Đừng chờ gió thuận mới căng buồm. Gắn sẵn tay chèo vào khoảnh khắc chắc chắn sẽ đến: hễ đặt chén trà xuống, tay mở trang đầu, không hỏi lòng có muốn hay không.',
    kim_thu: 'Phân tích tổng hợp 94 nghiên cứu của Gollwitzer & Sheeran (2006) cho thấy ý định thực thi dạng "Nếu [tình huống X], thì tôi [hành động Y]" tạo tác động trung bình đến lớn (d ≈ 0.65) lên tỷ lệ đạt mục tiêu. Kết hợp đối chiếu trở ngại nội tâm (MCII / WOOP, Oettingen 2014; phân tích tổng hợp Wang et al., 2021) giúp dự liệu trước điểm cản thay vì lạc quan suông.',
    evidence_scope: 'Vững chắc cho việc khởi phát hành vi cụ thể và vượt cản trở lặp lại; tác động nhỏ đến vừa trong các mục tiêu phức tạp kéo dài nhiều tháng nếu thiếu kỹ năng chuyên môn.',
    uncertainties: 'Quy tắc khởi thế nhỏ (hành vi ~30 giây của Fogg, 2019; quy tắc 2 phút phổ biến trong thực hành của David Allen / James Clear) giàu kinh nghiệm thực tiễn nhưng bằng chứng RCT độc lập cho đúng mốc thời gian cụ thể còn hạn chế.',
    boundary_and_counterevidence: 'Nếu câu If–Then mơ hồ ("Nếu rảnh thì học") hoặc người dùng đang sợ thất bại sâu sắc/ghét chính mục tiêu đó, kỹ thuật khởi phát đơn thuần sẽ không giải quyết được gốc rễ — cần xem lại mục tiêu ở Thử Đá Dò Đường hoặc giải phẫu trở ngại.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Chọn 1 việc bạn hay trì hoãn nhất và viết 4 dòng WOOP: Điều mong · Kết quả · Trở ngại thật trong mình · Câu "Nếu [trở ngại/mốc giờ] thì tôi [bước 2 phút cực cụ thể]".',
        'Thu bước đầu xuống đúng 1 thao tác < 2 phút (ví dụ: mở đúng 1 tệp và viết 3 dòng tiêu đề, không đòi làm xong cả bài).',
        'Sau 2 phút, bạn có quyền dừng hợp pháp hoặc làm tiếp 15–20 phút nếu đã vào đà.'
      ],
      difficulty_ladder: [
        'Mức 1: Thực hiện đúng bước 2 phút theo câu If–Then trong 4/7 ngày.',
        'Mức 2: Chuyển từ bước 2 phút sang hoàn tất 1 khối sâu 25 phút trong 5/7 ngày.',
        'Mức 3: Tự viết sẵn câu If–Then phòng ngừa cho 2 tình huống xao nhãng hay phá vỡ lịch nhất.'
      ],
      feedback_signals: ['Thời gian chần chừ trước khi chạm tay vào việc giảm rõ', 'Bắt đầu được cả trong những ngày không có hứng'],
      adjustment_when_stuck: 'Nếu vẫn không làm nổi bước 2 phút sau 3 ngày, kiểm tra 2 khả năng: (a) môi trường quá nhiều nhiễu → sang Tịnh Thất Trừ Nhiễu; (b) bước đầu vẫn mơ hồ chưa biết làm gì → sang Một Lát Cắt Sống.',
      stop_loss_rule: 'Không sưu tầm thêm mẹo chống trì hoãn trong 7 ngày khi chưa thử đủ 4 lần câu If–Then đã viết.'
    },
    application_trial: {
      tangible_output: '1 thẻ WOOP + câu If–Then cụ thể kèm nhật ký thực hiện 5 ngày cho đúng việc hay trì hoãn nhất.',
      success_criteria: [
        'Kích hoạt được hành động đầu tiên trong vòng 5 phút sau mốc neo ở >= 4/7 ngày.',
        'Có ít nhất 2 ngày tiếp nối được thành khối làm việc thực sự ra đầu ra nháp.'
      ],
      transfer_exercise: 'Viết thêm 1 câu If–Then riêng cho khoảnh khắc muốn bỏ ngang giữa chừng khi gặp đoạn khó.'
    },
    sources: [
      'Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis. Advances in Experimental Social Psychology, 38, 69–119.',
      'Wang, G., Wang, Y., & Gai, X. (2021). A meta-analysis of the effects of mental contrasting with implementation intentions on goal attainment. Frontiers in Psychology, 12, 565202.',
      'Sirois, F., & Pychyl, T. (2013). Procrastination and the priority of short-term mood regulation. Social and Personality Psychology Compass, 7(2), 115–127.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 5. Thiết kế ma sát môi trường
  {
    id: 'tkc.k03.environment-friction',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Tịnh Thất Trừ Nhiễu',
    title_plain: 'Thiết kế ma sát môi trường thay cho gồng ý chí',
    tier: 'T1',
    domains: ['K03'],
    luyen_tam_dimensions: [2, 3, 16],
    product_scroll_link: 'lien-hoan',
    target_realms: ['luyen-the-p1', 'luyen-the-p2'],
    situations: ['procrastination', 'overload', 'know_task'],
    target_problem: 'Liên tục bị điện thoại, mạng xã hội và môi trường ồn kéo đứt mạch tập trung dù đã quyết tâm rất cao.',
    who_should_use: 'Người hay mất tập trung vì thông báo, mở hàng chục tab, hoặc cố dùng ý chí chống lại cám dỗ đặt ngay trước mắt.',
    trigger_signs: [
      'Cứ 5–10 phút lại vô thức cầm điện thoại kiểm tra tin nhắn.',
      'Chỉ tập trung được khi tới sát hạn chót nửa đêm.'
    ],
    unknown_unknown_signal: 'Người có tính tự chủ cao ngoài đời không phải giỏi gồng hơn — nghiên cứu cho thấy họ thiết kế môi trường ít cám dỗ hơn để ít phải dùng tới ý chí (Hofmann et al., 2012).',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k03.implementation-intentions', 'tkc.k01.energy-rhythm'],
    contrasts_with: ['tkc.k03.compassionate-release'],
    fallback_when_failed: ['tkc.k01.energy-rhythm'],
    co_thu: 'Bậc cao thủ không đứng giữa chợ ồn rồi cố bịt tai luyện kiếm. Họ khép cửa phòng, cất vật nhiễu ra ngoài hiên, để tâm tự tĩnh mà không phải đánh nhau với chính mình.',
    kim_thu: 'Nghiên cứu trải nghiệm thực địa của Hofmann et al. (2012) cho thấy người có điểm tự kiểm soát cao trải qua ÍT xung đột ham muốn hơn chứ không phải giỏi kháng cự hơn. Ward et al. (2017) cũng ghi nhận chỉ riêng sự hiện diện của điện thoại trên bàn làm việc (kể cả khi tắt chuông úp màn hình) đã làm giảm năng lực nhận thức sẵn có.',
    evidence_scope: 'Tác động nhất quán trong việc giảm đứt mạch chú ý ngắn hạn; riêng hiệu ứng "brain drain" của Ward et al. (2017) có độ lớn nhỏ đến vừa và ghi nhận kết quả tái lập không đồng nhất (mixed replications) giữa các nghiên cứu sau này.',
    uncertainties: 'Trong môi trường sống chật chội hoặc công việc buộc phải trực tin nhắn liên tục, việc cách ly hoàn toàn thiết bị không khả thi và cần điều chỉnh sang chặn theo ứng dụng/tài khoản riêng.',
    boundary_and_counterevidence: 'Tắt mọi nhiễu nhưng không rõ mình cần làm bước nào kế tiếp sẽ chỉ dẫn tới bồn chồn; phải luôn chuẩn bị sẵn 1 đầu việc cụ thể trước khi vào khối tập trung.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Tăng ma sát cho nhiễu: đặt điện thoại ở phòng khác hoặc ngoài tầm với tay trong 1 khối 25–40 phút (nếu phải trực cuộc gọi khẩn, chỉ mở duy nhất số khẩn cấp).',
        'Giảm ma sát cho việc lõi: mở sẵn đúng 1 tệp/cuốn sách/công cụ trên bàn từ tối hôm trước.',
        'Đóng toàn bộ tab không phục vụ khối hiện tại; ghi các ý chợt nảy ra vào 1 mảnh giấy nháp cạnh bàn thay vì mở Google tìm ngay.'
      ],
      difficulty_ladder: [
        'Mức 1: 1 khối 25 phút/ngày không chạm điện thoại trong 5 ngày.',
        'Mức 2: Tách 1 hồ sơ trình duyệt/góc làm việc sạch riêng cho việc học và sáng tạo.',
        'Mức 3: Thiết lập nghi thức bảo vệ không gian chung (báo khung giờ tập trung với người xung quanh).'
      ],
      feedback_signals: ['Số lần tự cắt ngang trong 30 phút giảm xuống <= 1', 'Hoàn thành trọn vẹn 1 khối sâu không mở tab ngoài'],
      adjustment_when_stuck: 'Nếu môi trường ở nhà quá ồn không sửa được, đổi địa điểm vật lý 2 buổi/tuần (thư viện công cộng, góc yên tĩnh) hoặc dùng khung giờ trước khi mọi người thức dậy.',
      stop_loss_rule: 'Không dành quá 15 phút mua sắm hay tinh chỉnh app chặn nhiễu; hành động đơn giản nhất là đặt máy ra khỏi tầm tay.'
    },
    application_trial: {
      tangible_output: 'Ghi nhận 5 khối tập trung không bị ngắt quãng bởi thiết bị + 1 thay đổi vật lý cụ thể ở góc làm việc.',
      success_criteria: [
        'Ít nhất 4/5 khối hoàn thành trọn vẹn không mở mạng xã hội hay tin nhắn không khẩn.',
        'Ghi lại được ít nhất 1 đầu ra cụ thể sau mỗi khối.'
      ],
      transfer_exercise: 'Áp dụng quy tắc "1 thay đổi tăng ma sát + 1 thay đổi giảm ma sát" sang một thói quen khác (ví dụ sức khỏe hoặc đọc sách).'
    },
    sources: [
      'Hofmann, W., Baumeister, R. F., Förster, G., & Vohs, K. D. (2012). Everyday temptations: An experience sampling study of desire, conflict, and self-control. JPSP, 102(6), 1318–1335.',
      'Ward, A. F., Duke, K., Gneezy, A., & Bos, M. W. (2017). Brain drain: The mere presence of one’s own smartphone reduces available cognitive capacity. Journal of the Association for Consumer Research, 2(2), 140–154.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 6. Truy hồi chủ động
  {
    id: 'tkc.k02.retrieval-active',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Tự Vấn Kiếm',
    title_plain: 'Truy hồi chủ động & Phá ảo giác đọc thụ động (Active Recall)',
    tier: 'T1',
    domains: ['K02', 'K04'],
    luyen_tam_dimensions: [6, 7, 11],
    product_scroll_link: 'tu-van',
    target_realms: ['luyen-the-p3', 'luyen-khi-so'],
    situations: ['big_goal_no_method', 'missing_foundations', 'know_task'],
    target_problem: 'Đọc sách, xem video và tô màu ghi chú rất nhiều nhưng khi cần dùng thật hoặc bị hỏi lại thì đầu trống rỗng.',
    who_should_use: 'Người đang học kiến thức/kỹ năng mới (ngoại ngữ, lập trình, tài chính, chuyên môn) và cảm thấy "hiểu lúc xem nhưng quên ngay hôm sau".',
    trigger_signs: [
      'Xem hết 5–10 video hướng dẫn nhưng tự tay làm lại từ màn hình trắng thì tắc ngay.',
      'Cảm giác quen mắt khi đọc lại ghi chú nhưng không tự giải thích được.'
    ],
    unknown_unknown_signal: 'Cảm giác trôi chảy khi đọc/xem tạo ảo giác hiểu biết sâu (Illusion of Explanatory Depth — Rozenblit & Keil, 2002); chỉ nỗ lực tự gọi lại không nhìn tài liệu mới tạo kết nối trí nhớ bền.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k02.spaced-interleaving', 'tkc.k02.teach-back-feynman', 'tkc.k05.vertical-slice'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k05.vertical-slice'],
    co_thu: 'Gấp cuốn kiếm phổ lại, tự ra đòn giữa sân trống. Chỗ nào tay khựng, ấy mới là chỗ mắt vừa lướt qua mà tâm chưa thấu.',
    kim_thu: 'Roediger & Karpicke (2006) và tổng hợp hơn 200 thí nghiệm của Adesope et al. (2017, g ≈ 0.50–0.70) khẳng định thực hành truy hồi chủ động không nhìn tài liệu giúp ghi nhớ dài hạn và chuyển giao kiến thức vượt trội so với đọc lại, tóm tắt chép nguyên văn hay gạch chân.',
    evidence_scope: 'Một trong những kết quả vững chắc nhất của khoa học học tập, đúng trên nhiều độ tuổi và môn học (ngôn ngữ, khoa học, kỹ thuật).',
    uncertainties: 'Tỷ lệ truy hồi lý tưởng tùy độ khó vật liệu; quá khó khi chưa có nền cơ bản có thể gây nản nếu thiếu phản hồi kịp thời.',
    boundary_and_counterevidence: 'Nếu bạn hoàn toàn chưa hiểu khái niệm gốc khiến tự nhớ thất bại 100%, đừng ép đoán mò quá lâu — hãy xem 1 ví dụ giải mẫu (worked example) rồi gấp lại làm tương tự ngay lập tức.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Học một đơn vị kiến thức gọn (1 chương nhỏ, 1 khái niệm, hoặc 1 đoạn mã/mẫu câu — tối đa 20 phút).',
        'ĐÓNG HẲN tài liệu/video. Mở tờ giấy trắng (hoặc công cụ Tự Vấn trong Thiên Mệnh) và tự viết/nói/gõ lại nguyên lý chính + 1 ví dụ tự chế trong 5 phút.',
        'Mở tài liệu đối chiếu 2 cột: chỗ nào nhớ đúng vs chỗ nào hổng hoặc hiểu sai → đánh dấu để truy hồi lại đúng chỗ hổng đó vào hôm sau.'
      ],
      difficulty_ladder: [
        'Mức 1: Truy hồi ngay sau khi đọc 15 phút (nhận diện chỗ hổng tức thì).',
        'Mức 2: Truy hồi trễ sau 24 giờ không xem lại trước khi kiểm tra.',
        'Mức 3: Tự giải 1 bài toán/tình huống mới dùng nguyên lý vừa truy hồi mà không mở gợi ý.'
      ],
      feedback_signals: ['Tự tái tạo được ý cốt lõi không cần liếc tài liệu', 'Nhận diện chính xác lỗ hổng hiểu biết của bản thân thay vì tưởng đã biết'],
      adjustment_when_stuck: 'Nếu gấp sách lại không viết nổi 1 dòng, thu nhỏ đơn vị học xuống còn 1/3 và dùng 1 ví dụ mẫu trước khi truy hồi.',
      stop_loss_rule: 'Không dừng ở việc học thuộc định nghĩa suông — phải nối ngay sang áp dụng trên sản phẩm hoặc bài toán thực (Một Lát Cắt Sống).'
    },
    application_trial: {
      tangible_output: '3 bản đối chiếu Tự Vấn (trước khi mở sách vs lỗ hổng phát hiện sau khi mở sách) gắn vào đúng môn/kỹ năng đang rèn.',
      success_criteria: [
        'Tự tái tạo không nhìn tài liệu sau độ trễ >= 24 giờ.',
        'Sửa dứt điểm ít nhất 2 lỗ hổng đã ghi nhận ở lần truy hồi trước.'
      ],
      transfer_exercise: 'Áp dụng Tự Vấn vào một nguồn hoàn toàn khác (ví dụ sau cuộc họp quan trọng hoặc sau khi đọc báo cáo chuyên môn, gấp lại ghi 3 điểm cốt lõi).'
    },
    sources: [
      'Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.',
      'Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the use of tests: A meta-analysis of practice testing. Review of Educational Research, 87(3), 659–701.',
      'Rozenblit, L., & Keil, F. (2002). The misunderstood limits of folk science: An illusion of explanatory depth. Cognitive Science, 26(5), 521–562.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 7. Ôn tập giãn cách & Luyện xen kẽ
  {
    id: 'tkc.k02.spaced-interleaving',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Ôn Cố Xen Canh',
    title_plain: 'Ôn tập giãn cách & Luyện xen kẽ biến thể (Spacing + Interleaving)',
    tier: 'T1',
    domains: ['K02'],
    luyen_tam_dimensions: [6, 7, 13],
    product_scroll_link: 'on-co',
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'luyen-khi-trung'],
    situations: ['missing_foundations', 'big_goal_no_method', 'know_task'],
    target_problem: 'Học dồn 1 ngày rồi 2 tuần sau quên sạch; hoặc làm đúng 20 bài cùng 1 dạng nhưng gặp đề trộn nhiều dạng ngoài đời lại không biết chọn cách giải nào.',
    who_should_use: 'Người cần ghi nhớ bền vững nhiều tháng (từ vựng/cấu trúc ngôn ngữ, cú pháp/thuật toán, công thức tài chính, chẩn đoán lỗi).',
    trigger_signs: [
      'Làm bài tập cuối chương rất trơn nhưng sang bài tổng hợp lại bối rối.',
      'Cứ học chủ đề mới là quên sạch chủ đề tháng trước.'
    ],
    unknown_unknown_signal: 'Luyện dồn một dạng (blocked practice) tạo cảm giác tiến bộ nhanh trong buổi học nhưng thua kém luyện xen kẽ (interleaving) khi phải phân biệt dạng bài ngoài thực tế.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k05.error-mining', 'tkc.k02.deliberate-practice'],
    contrasts_with: ['tkc.k05.vertical-slice'],
    fallback_when_failed: ['tkc.k02.retrieval-active'],
    co_thu: 'Người khắc bia không đứng một chỗ khắc đi khắc lại cho mỏi tay rồi bỏ bẵng cả năm. Họ đi qua dốc, cách quãng quay lại chạm đúng nét sắp mờ, lại trộn đủ thế tấn để ra trận khỏi cứng tay.',
    kim_thu: 'Phân tích tổng hợp 254 nghiên cứu của Cepeda et al. (2006) chứng minh hiệu ứng giãn cách giúp tăng mạnh trí nhớ dài hạn khi khoảng cách ôn tỷ lệ với thời gian cần nhớ. Brunmair & Richter (2019, tổng hợp 59 nghiên cứu) cho thấy luyện xen kẽ cải thiện rõ khả năng phân biệt và chọn đúng chiến lược (đặc biệt ở phân loại hình ảnh, toán học và giải quyết vấn đề có nhiều dạng gần giống nhau).',
    evidence_scope: 'Hiệu ứng giãn cách rất vững; hiệu ứng xen kẽ mạnh nhất khi các dạng bài dễ nhầm lẫn nhau và có thể gây cảm giác khó hơn lúc đầu (desirable difficulty).',
    uncertainties: 'Lịch giãn cách cố định 1–3–7–14 ngày là [Tham số thiết kế] tiện dụng cho bản ngoại tuyến; thực tế nên co ngắn lại với thẻ hay sai và nới dài với thẻ đã vững (như thuật toán FSRS trong Anki).',
    boundary_and_counterevidence: 'Với người mới tinh chưa phân biệt nổi khái niệm A là gì, nên luyện tập trung ngắn (blocked) cho quen mặt trước rồi mới trộn xen kẽ (interleaved) — trộn quá sớm sẽ gây quá tải nhận thức.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Rút gọn những điểm cốt lõi hay sai thành câu hỏi ngắn (không chép đoạn dài) và đặt lịch ôn lại ở mốc Ngày +1, +3, +7, +14.',
        'Trong mỗi buổi luyện 20 phút, trộn tối thiểu 2–3 dạng bài/tình huống khác nhau thay vì làm 1 dạng lặp lại.',
        'Mỗi khi ôn sai, rút ngắn khoảng cách ôn mục đó về Ngày +1 và ghi 1 dòng lý do nhầm lẫn.'
      ],
      difficulty_ladder: [
        'Mức 1: Giữ lịch ôn giãn cách 1–3–7 ngày cho 10–15 mục lõi.',
        'Mức 2: Trộn xen kẽ 3 dạng bài gần nhau để luyện khâu "nhận diện nên dùng công cụ nào".',
        'Mức 3: Tự kiểm lại kiến thức tháng trước trên 1 tình huống thực tế hoàn toàn mới.'
      ],
      feedback_signals: ['Tự chọn đúng phương pháp khi gặp tình huống trộn ngẫu nhiên', 'Không phải học lại từ đầu sau 2 tuần'],
      adjustment_when_stuck: 'Nếu bị dồn hàng trăm thẻ ôn dẫn tới ngợp, xóa bớt 50% thẻ vụn không gắn với mục tiêu hiện tại và chỉ giữ lõi đang thực dùng.',
      stop_loss_rule: 'Ôn giãn cách chỉ là phần phụ trợ <= 20–25% tổng quỹ thời gian; không để việc tạo thẻ thay thế việc thực hành ra sản phẩm thật.'
    },
    application_trial: {
      tangible_output: 'Bộ 15–20 câu hỏi/tình huống tự kiểm trộn >= 3 dạng + nhật ký tỷ lệ đúng ở mốc Ngày 1 vs Ngày 7 vs Ngày 14.',
      success_criteria: [
        'Hoàn thành đủ 3 đợt ôn giãn cách thực tế không nhìn đáp án trước.',
        'Đạt độ chính xác cải thiện rõ ở bộ câu trộn xen kẽ so với lần đầu.'
      ],
      transfer_exercise: 'Áp dụng trộn biến thể khi luyện kỹ năng thực hành (ví dụ trộn nghe tốc độ nhanh/chậm hoặc trộn các loại lỗi code khác nhau).'
    },
    sources: [
      'Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin, 132(3), 354–380.',
      'Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. Psychological Bulletin, 145(11), 1029–1052.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 8. Luyện tập có chủ đích & Phá bình cảnh
  {
    id: 'tkc.k02.deliberate-practice',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Chùy Luyện Phá Mạch',
    title_plain: 'Luyện tập có chủ đích ở rìa vùng khó & Phá Bình cảnh Tự động hóa',
    tier: 'T1',
    domains: ['K02', 'K05'],
    luyen_tam_dimensions: [6, 11, 13, 18],
    product_scroll_link: null,
    target_realms: ['luyen-khi-so', 'luyen-khi-trung', 'luyen-khi-hau'],
    situations: ['plateau_automation', 'big_goal_no_method', 'know_task'],
    target_problem: 'Làm nghề nhiều năm nhưng kỹ năng chững lại ở mức "đủ dùng quen tay"; lặp lại công việc hằng ngày hàng nghìn giờ mà không giỏi thêm.',
    who_should_use: 'Người đã qua mức nhập môn hoặc đã có chuyên môn cao nhưng thấy mình giậm chân tại chỗ.',
    trigger_signs: [
      'Mọi đầu việc gần đây đều giải quyết theo phản xạ cũ mà không thấy căng não hay học được điều mới.',
      'Tăng số giờ làm nhưng chất lượng đầu ra hoặc độ khó bài toán giải được không tăng.'
    ],
    unknown_unknown_signal: 'Số năm kinh nghiệm không tự động tạo ra tinh thông — sau khi đạt ngưỡng "tự động hóa đủ dùng", làm lặp lại trong vùng thoải mái khiến kỹ năng đóng băng (Arrested Development — Ericsson, 2008).',
    prerequisites: ['tkc.k02.retrieval-active', 'tkc.k05.error-mining'],
    complements: ['tkc.k04.first-principles-root-cause', 'tkc.k06.inversion-premortem'],
    contrasts_with: ['tkc.k01.recovery-floor'],
    fallback_when_failed: ['tkc.k08.bottleneck-leverage'],
    co_thu: 'Thợ rèn đánh ngàn nhát búa y hệt nhau vào chỗ sắt đã phẳng thì chỉ mỏi tay chứ kiếm chẳng sắc thêm. Muốn lên một tầng tay nghề, phải đặt búa vào đúng vết gờ khó nhất và nghe tiếng sắt trả lời.',
    kim_thu: 'Ericsson, Krampe & Tesch-Römer (1993) và Ericsson (2008) chỉ ra tiến bộ vượt ngưỡng tự động hóa đòi hỏi luyện tập có chủ đích: tách riêng một tiểu kỹ năng yếu nhất, luyện ở rìa vùng khó, có phản hồi chính xác tức thì và điều chỉnh lỗi ngay. Phân tích tổng hợp của Macnamara, Hambrick & Oswald (2014) hiệu chỉnh lại kỳ vọng: luyện tập có chủ đích giải thích phần đáng kể thành tích trong lĩnh vực có luật rõ (trò chơi ~26%, âm nhạc ~21%, thể thao ~18%), nhưng thấp hơn nhiều trong giáo dục (~4%) và các nghề nghiệp mở (<1%), nên ở nghề phức tạp cần ghép thêm tư duy hệ thống và cố vấn thực địa.',
    evidence_scope: 'Mạnh nhất ở kỹ năng có tiêu chuẩn đánh giá rõ và vòng phản hồi nhanh (lập trình, phát âm, viết kỹ thuật, thuyết trình, chơi nhạc); yếu hơn khi mục tiêu mơ hồ không có chuẩn phản hồi khách quan.',
    uncertainties: 'Tỷ lệ độ khó tối ưu và thời lượng 1 chu kỳ phá bình cảnh (28 ngày là [Tham số thiết kế]) phụ thuộc mạnh vào khả năng tiếp cận phản hồi chuyên gia thật.',
    boundary_and_counterevidence: 'KHÔNG dùng khi đang kiệt sức 0A! Ngoài ra, nếu bạn đã đạt trần kỹ thuật cá nhân mà nút thắt thực sự là quy trình/thị trường/ủy thác, tiếp tục luyện tay nghề cá nhân là nhầm hướng — hãy chuyển sang Tháo Nút Cổ Chai (tkc.k08.bottleneck-leverage).',
    practice_protocol: {
      duration_days: 28,
      steps: [
        'Chọn ĐÚNG 1 tiểu kỹ năng là điểm nghẽn lớn nhất hiện tại (không ghi chung chung kiểu "giỏi tiếng Anh hơn" hay "code sạch hơn").',
        'Thiết kế bài Chùy Luyện 20–30 phút ở rìa vùng khó có tiêu chí đếm lỗi khách quan (ví dụ: ghi âm 2 phút bắt lỗi nối âm / tái cấu trúc 1 module khó kèm test biên / viết 1 bản đề xuất bị phản biện giả định).',
        'Nhận phản hồi ngoại sinh (test tự động, bản ghi đối chiếu, hoặc chuyên gia/đồng nghiệp) và lặp lại đúng điểm gãy ngay buổi kế tiếp.'
      ],
      difficulty_ladder: [
        'Mức 1: Tách được 1 tiểu kỹ năng hẹp + thước đo lỗi rõ ràng và luyện 3 buổi/tuần.',
        'Mức 2: Nâng độ khó thêm 1 biến số (thời gian chặt hơn, bối cảnh lạ hơn) sau khi lỗi giảm rõ.',
        'Mức 3: Chấp nhận Pha Tụt tạm thời (Dip) khi đổi kỹ thuật nền và đo lại ở cuối chu kỳ với người thẩm định ngoài.'
      ],
      feedback_signals: ['Tỷ lệ lỗi trên tiểu kỹ năng mục tiêu giảm đo được qua từng tuần', 'Giải được ca khó biên trước đó chưa từng xử lý trơn tru'],
      adjustment_when_stuck: 'Nếu lỗi không giảm sau 2 tuần luyện đều, rất có thể bạn thiếu mô hình tinh thần đúng hoặc phản hồi sai — cần tìm 1 người giỏi hơn chỉ lỗi trực tiếp hoặc đổi sang Giải phẫu lỗi / Tháo nút cổ chai.',
      stop_loss_rule: 'Không luyện quá 2 giờ Chùy Luyện cường độ cao mỗi ngày và dừng nâng khó nếu giấc ngủ bắt đầu vỡ.'
    },
    application_trial: {
      tangible_output: '1 ca khó biên (edge case) hoàn thành trọn vẹn + bảng so sánh tỷ lệ lỗi đầu kỳ (T0) và cuối kỳ (T1) có nhân chứng ngoài.',
      success_criteria: [
        'Chỉ rõ tiểu kỹ năng hẹp đã chọn và bằng chứng đo lỗi trước–sau.',
        'Có ít nhất 1 vòng phản hồi từ đồng nghiệp/chuyên gia/bài kiểm tra chuẩn hóa.'
      ],
      transfer_exercise: 'Áp dụng chính kỹ năng vừa phá bình cảnh vào một bối cảnh dự án hoặc đối tượng khác hoàn toàn.'
    },
    sources: [
      'Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3), 363–406.',
      'Ericsson, K. A. (2008). Deliberate practice and acquisition of expert performance: A general overview. Academic Emergency Medicine, 15(11), 988–994.',
      'Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L. (2014). Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis. Psychological Science, 25(8), 1608–1618.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 9. Giảng Đạo / Tự giải thích
  {
    id: 'tkc.k02.teach-back-feynman',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Giảng Đạo Phản Chiếu',
    title_plain: 'Tự giải thích & Giảng lại cho người chưa biết để lộ lỗ hổng hiểu biết',
    tier: 'T1',
    domains: ['K02', 'K09'],
    luyen_tam_dimensions: [6, 7, 17],
    product_scroll_link: 'giang-dao',
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'luyen-khi-vien-man'],
    situations: ['big_goal_no_method', 'missing_foundations', 'plateau_automation'],
    target_problem: 'Dùng nhiều thuật ngữ chuyên ngành nhưng khi bị hỏi "vì sao nó hoạt động?" hoặc phải trình bày cho người ngoài ngành thì lập luận đứt đoạn.',
    who_should_use: 'Người đang học khái niệm khó hoặc chuyên gia muốn kiểm tra xem mình thực sự hiểu nguyên lý gốc hay chỉ thuộc mẹo.',
    trigger_signs: [
      'Hay nói "cái này hiểu ngầm vậy thôi chứ khó giải thích lắm".',
      'Khi đồng nghiệp mới hỏi lý do chọn giải pháp, bạn chỉ trả lời "xưa nay vẫn làm thế".'
    ],
    unknown_unknown_signal: 'Chuẩn bị để giảng lại và tự giải thích cơ chế nhân quả buộc não phải lấp các khoảng đứt gãy logic mà đọc thụ động hoàn toàn che giấu.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k04.first-principles-root-cause', 'tkc.k09.clear-request-boundary'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k02.retrieval-active'],
    co_thu: 'Đứng trước người chưa từng đọc sách ấy mà giảng một mạch bằng lời bình dị. Chỗ nào ngươi phải mượn chữ hoa mỹ để lấp liếm, ấy chính là chỗ ngươi chưa hiểu tới đáy.',
    kim_thu: 'Phân tích tổng hợp 64 nghiên cứu của Bisra et al. (2018) cho thấy tự giải thích (self-explanation) tạo mức tác động trung bình (g ≈ 0.55) lên khả năng hiểu sâu và chuyển giao. Nestojko et al. (2014) và nghiên cứu về hiệu ứng giảng lại (Fiorella & Mayer, 2013) cho thấy học với mục đích giảng lại — đặc biệt khi thực sự trình bày và trả lời câu hỏi chất vấn — giúp tổ chức lại tri thức chặt chẽ hơn học để thi.',
    evidence_scope: 'Mạnh cho các chủ đề có cấu trúc nhân quả rõ ràng (khoa học, kỹ thuật, kinh tế, quản trị); cần có khâu đối chiếu lại nguồn chuẩn để tránh tự củng cố hiểu lầm.',
    uncertainties: 'Nếu tự giảng một mình mà không có người hỏi lại hoặc nguồn kiểm chứng, người học vẫn có thể tự tin diễn đạt trôi chảy một mô hình sai.',
    boundary_and_counterevidence: 'KHÔNG thay thế việc thực hành tay nghề! Bạn có thể giảng rất hay về bơi lội hoặc viết code mà vẫn không tự viết nổi phần mềm sạch nếu bỏ qua thực hành trực tiếp.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Chọn 1 khái niệm hoặc quyết định quan trọng bạn đang áp dụng; giải thích nó trong <= 150 chữ bằng tiếng Việt đời thường, cấm dùng thuật ngữ chưa định nghĩa.',
        'Đặt 2 câu hỏi phản biện kiểu "người mới khó tính": (1) Nếu thiếu điều kiện X thì chuyện gì gãy trước? (2) Cho 1 ví dụ cụ thể ngoài sách.',
        'Gửi bản giải thích cho 1 đồng nghiệp/bạn học thật (hoặc đối chiếu lại tài liệu gốc) để bắt ít nhất 1 chỗ mơ hồ và viết lại.'
      ],
      difficulty_ladder: [
        'Mức 1: Viết thẻ giải thích <= 150 chữ không dùng thuật ngữ rỗng.',
        'Mức 2: Trình bày miệng 3 phút cho 1 người thật và ghi lại 2 câu họ hỏi lại mà bạn bị khựng.',
        'Mức 3: Viết hướng dẫn/tài liệu ngắn giúp 1 người khác áp dụng được ngay không cần hỏi thêm.'
      ],
      feedback_signals: ['Người nghe thật tóm tắt lại được đúng ý bạn định truyền đạt', 'Tự chỉ ra được ít nhất 1 giả định ngầm trước đó chưa từng nhận ra'],
      adjustment_when_stuck: 'Nếu bị kẹt ở một mắt xích nhân quả, dừng giảng, quay về nguồn gốc kiểm tra đúng mắt xích đó rồi giảng lại từ chỗ bị khựng.',
      stop_loss_rule: 'Không dành hàng giờ trang trí slide đẹp; ưu tiên độ sáng rõ của lập luận trong 1 trang ngắn.'
    },
    application_trial: {
      tangible_output: '1 thẻ Giảng Đạo <= 150 chữ + 2 câu hỏi phản biện đã trả lời + phản hồi từ ít nhất 1 người đọc/nghe thật.',
      success_criteria: [
        'Không dùng từ khóa chuyên môn mà không kèm ví dụ đời thường.',
        'Người nghe hoặc bản đối chiếu tài liệu xác nhận mạch nhân quả chính xác.'
      ],
      transfer_exercise: 'Dùng chính cấu trúc Giảng Đạo để trình bày một đề xuất công việc cho sếp hoặc khách hàng ngoài chuyên môn.'
    },
    sources: [
      'Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. Educational Psychology Review, 30(3), 703–725.',
      'Nestojko, J. F., Bui, D. C., Kornell, N., & Bjork, E. L. (2014). Expecting to teach enhances learning and organization of knowledge. Memory & Cognition, 42(7), 1038–1048.',
      'Fiorella, L., & Mayer, R. E. (2013). The relative benefits of learning by teaching and teaching expectancy. Contemporary Educational Psychology, 38(4), 281–288.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 10. Phân rã nguyên lý gốc
  {
    id: 'tkc.k04.first-principles-root-cause',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Truy Căn Thức',
    title_plain: 'Phân rã nguyên lý gốc & Tách nguyên nhân thật khỏi triệu chứng',
    tier: 'T2',
    domains: ['K04', 'K05'],
    luyen_tam_dimensions: [6, 12, 13],
    product_scroll_link: null,
    target_realms: ['luyen-khi-so', 'luyen-khi-trung', 'truc-co-so'],
    situations: ['plateau_automation', 'big_goal_no_method', 'know_task'],
    target_problem: 'Thấy vấn đề liền vá triệu chứng bề mặt hoặc chép nguyên công thức của người khác rồi thất bại khi bối cảnh đổi nhẹ.',
    who_should_use: 'Người đang giải bài toán phức tạp (gỡ lỗi hệ thống, doanh thu giảm, học mãi không tiến) nhưng các giải pháp mẹo vặt đều không ăn thua.',
    trigger_signs: [
      'Cùng một lỗi lặp lại 3 lần ở hình thức khác nhau dù đã "vá" mỗi lần nó xuất hiện.',
      'Đi hỏi nhiều lời khuyên trái ngược nhau mà không biết lời khuyên nào đúng với hoàn cảnh của mình.'
    ],
    unknown_unknown_signal: 'Suy luận theo tương tự (làm giống người thành công) nhanh và rẻ trong bối cảnh ổn định, nhưng gãy hoàn toàn khi một ràng buộc nền tảng đã thay đổi.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k04.steelman-falsification', 'tkc.k05.error-mining', 'tkc.k08.bottleneck-leverage'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k05.error-mining'],
    co_thu: 'Lá vàng có thể do sâu ăn, cũng có thể do úng rễ. Kẻ chỉ cắt lá thì mùa sau cây vẫn héo; kẻ bới đất xem mạch rễ mới biết nên tưới hay nên thoát nước.',
    kim_thu: 'Khoa học giải quyết vấn đề và phương pháp khoa học (Platt, 1964 — Strong Inference) nhấn mạnh việc xây dựng nhiều giả thuyết cạnh tranh và thiết kế phép thử loại trừ sắc bén để tìm cơ chế gốc thay vì bám theo một giả định duy nhất hoặc chạy theo triệu chứng.',
    evidence_scope: 'Hiệu quả cao với bài toán kỹ thuật, quy trình, sản phẩm và chiến lược; cần dữ liệu quan sát thực tế chứ không chỉ ngồi suy diễn thuần túy.',
    uncertainties: 'Phân rã quá sâu xuống nguyên lý gốc tốn thời gian; với các quyết định nhỏ có thể đảo ngược, dùng quy tắc kinh nghiệm (heuristic) lại hiệu quả hơn.',
    boundary_and_counterevidence: 'Nguy cơ "tê liệt vì phân tích" (analysis paralysis): nếu ngồi truy nguyên nhân quá 2 ngày mà chưa làm một phép thử kiểm chứng nào trên thực tế, hãy dừng phân tích và chạy thử nghiệm nhỏ ngay.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Tách 3 cột trên 1 trang: (1) Sự kiện quan sát được (không gài suy đoán) · (2) Ít nhất 3 giả thuyết nguyên nhân gốc cạnh tranh · (3) Giả định ngầm nào ta đang mặc định là hiển nhiên.',
        'Với mỗi giả thuyết, tự hỏi: "Nếu giả thuyết này đúng, dấu hiệu nào PHẢI xuất hiện và phép thử rẻ nhất để bác bỏ nó là gì?"',
        'Chạy phép thử loại trừ đầu tiên trước khi đầu tư công sức sửa lớn.'
      ],
      difficulty_ladder: [
        'Mức 1: Viết đủ 3 giả thuyết cạnh tranh cho 1 vấn đề đang gặp thay vì nhảy ngay vào giải pháp đầu tiên.',
        'Mức 2: Thiết kế và chạy 1 phép thử loại trừ nhỏ trong 48 giờ để gạch ít nhất 1 giả thuyết sai.',
        'Mức 3: Tái thiết kế giải pháp từ các ràng buộc thật còn lại sau khi loại bỏ giả định thừa.'
      ],
      feedback_signals: ['Loại trừ được ít nhất 1 hướng sửa tốn công vô ích', 'Giải quyết dứt điểm lỗi lặp thay vì vá tạm'],
      adjustment_when_stuck: 'Nếu cả 3 giả thuyết đều mơ hồ không biết kiểm tra sao, thu thập thêm 3 mẫu dữ liệu thực địa (log lỗi, cuộc trò chuyện thật, con số thực) rồi mới phân tích tiếp.',
      stop_loss_rule: 'Giới hạn khâu phân tích ban đầu <= 60 phút trước khi ra phép thử thực địa đầu tiên.'
    },
    application_trial: {
      tangible_output: '1 bảng Truy Căn (sự kiện thật · 3 giả thuyết cạnh tranh · phép thử loại trừ đã chạy · kết quả thu được).',
      success_criteria: [
        'Tách sạch sự kiện quan sát được khỏi cảm tính/kết luận sớm.',
        'Ít nhất 1 giả thuyết đã được kiểm chứng hoặc bác bỏ bằng dữ liệu thực.'
      ],
      transfer_exercise: 'Áp dụng bảng 3 giả thuyết cạnh tranh cho một vấn đề ở lĩnh vực khác (ví dụ từ gỡ lỗi kỹ thuật sang phân tích lý do khách hàng không quay lại).'
    },
    sources: [
      'Platt, J. R. (1964). Strong inference. Science, 146(3642), 347–353.',
      'Polya, G. (1945). How to Solve It. Princeton University Press.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 11. Phản biện giả định & Tìm phản chứng
  {
    id: 'tkc.k04.steelman-falsification',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Biện Đạo Phản Chứng',
    title_plain: 'Chống thiên lệch xác nhận: Dựng lập luận đối lập mạnh nhất & Tìm phản chứng',
    tier: 'T2',
    domains: ['K04', 'K06'],
    luyen_tam_dimensions: [6, 8, 14],
    product_scroll_link: null,
    target_realms: ['luyen-khi-trung', 'luyen-khi-hau', 'truc-co-so', 'truc-co-trung'],
    situations: ['plateau_automation', 'big_goal_no_method', 'know_task'],
    target_problem: 'Quá tin vào ý tưởng/phương pháp của mình, chỉ tìm thông tin ủng hộ (kể cả hỏi AI theo kiểu dẫn dắt để AI khen), đến lúc ra thực tế mới sụp đổ.',
    who_should_use: 'Người sắp đưa ra quyết định lớn (đổi nghề, đầu tư thời gian dài hạn, ra mắt sản phẩm) hoặc đang bế tắc vì bám quá chặt một niềm tin cũ.',
    trigger_signs: [
      'Khi ai đó góp ý trái chiều, phản xạ đầu tiên là giải thích bảo vệ ý kiến cũ.',
      'Đặt câu hỏi cho AI kiểu "Tại sao ý tưởng X của tôi rất tiềm năng?" thay vì hỏi điểm chết của nó.'
    ],
    unknown_unknown_signal: 'Thiên lệch xác nhận (Nickerson, 1998) không biến mất khi trí thông minh tăng — người giỏi đôi khi còn biện hộ cho niềm tin sai khéo hơn người mới.',
    prerequisites: ['tkc.k04.first-principles-root-cause'],
    complements: ['tkc.k06.inversion-premortem', 'tkc.k10.audited-ai-leverage'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k06.inversion-premortem'],
    co_thu: 'Kiếm tốt không thử bằng cách chém bùn mềm. Tự dựng lên đối thủ mạnh nhất đánh vào đúng chỗ hiểm trong kế hoạch của mình; đứng vững được qua ba hiệp ấy rồi hãy xuất sơn.',
    kim_thu: 'Nickerson (1998) tổng hợp bằng chứng rộng khắp về thiên lệch xác nhận trong phán đoán con người. Nghiên cứu về kỹ thuật "xem xét chiều ngược lại" (consider-the-opposite — Lord, Lepper & Preston, 1984) cho thấy chủ động tạo ra lý lẽ mạnh nhất phản bác kết luận của chính mình giúp giảm đáng kể sự tự tin thái quá và cố chấp.',
    evidence_scope: 'Hiệu quả cho các quyết định chiến lược, thiết kế sản phẩm, đầu tư nguồn lực và tranh luận chuyên môn.',
    uncertainties: 'Tự phản biện một mình vẫn bị giới hạn bởi chính điểm mù của bản thân; hiệu quả tăng mạnh hơn khi có ít nhất 1 người phản biện độc lập ngoài đời.',
    boundary_and_counterevidence: 'KHÔNG dùng phản biện gắt khi người học đang ở trạng thái 0A cạn sức hoặc mới chớm có 1 tia sáng đầu tiên ở 0B — lúc đó nghi ngờ quá mức sẽ giết chết hành động trước khi kịp thử.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Viết ra 1 niềm tin/giả định nền tảng mà toàn bộ kế hoạch của bạn đang dựa vào.',
        'Viết phiên bản mạnh nhất của luận điểm phản bác (Steelman — không bóp méo cho dễ cãi): "Nếu một chuyên gia sắc sảo cho rằng hướng này sẽ thất bại, 2 lý do thuyết phục nhất của họ là gì?"',
        'Xác định đúng 1 bằng chứng thực tế có thể bác bỏ giả định của bạn trong 7–14 ngày tới và đi tìm bằng chứng đó trước.'
      ],
      difficulty_ladder: [
        'Mức 1: Viết 2 phản chứng mạnh nhất cho kế hoạch hiện tại của chính mình.',
        'Mức 2: Đưa kế hoạch cho 1 người có góc nhìn đối lập đọc và chỉ ghi chép (cấm biện hộ trong 10 phút đầu).',
        'Mức 3: Sửa đổi hoặc hủy 1 phần kế hoạch ngay khi bằng chứng thực tế bác bỏ giả định lõi.'
      ],
      feedback_signals: ['Phát hiện ít nhất 1 giả định nguy hiểm trước khi mất nhiều tháng công sức', 'Biết rõ điều kiện nào xảy ra thì mình sẽ đổi hướng'],
      adjustment_when_stuck: 'Nếu không nghĩ nổi phản chứng nào, hãy hỏi 1 người từng thất bại ở chính con đường tương tự hoặc đọc kỹ các ca thất bại công khai trong ngành.',
      stop_loss_rule: 'Sau khi kiểm tra 2–3 giả định rủi ro nhất mà kế hoạch vẫn đứng vững, chuyển sang hành động ngay thay vì nghi ngờ vô tận.'
    },
    application_trial: {
      tangible_output: 'Bản tự phản biện 1 trang gồm: Giả định lõi · Luận điểm đối lập mạnh nhất (Steelman) · Phép thử bác bỏ đã thực hiện.',
      success_criteria: [
        'Nêu được điều kiện bác bỏ cụ thể, quan sát được (không nói chung chung "nếu không hợp").',
        'Có thay đổi thực tế trong kế hoạch hoặc thiết kế thử nghiệm dựa trên phản chứng.'
      ],
      transfer_exercise: 'Áp dụng câu hỏi "Bằng chứng nào sẽ khiến tôi đổi ý?" trước khi bước vào một cuộc tranh luận công việc.'
    },
    sources: [
      'Nickerson, R. S. (1998). Confirmation bias: A ubiquitous phenomenon in many guises. Review of General Psychology, 2(2), 175–220.',
      'Lord, C. G., Lepper, M. R., & Preston, E. (1984). Considering the opposite: A corrective strategy for social judgment. JPSP, 47(6), 1231–1243.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 12. Phép thử loại trừ 7 ngày
  {
    id: 'tkc.k05.micro-exclusion',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Thử Đá Dò Đường',
    title_plain: 'Phép thử loại trừ 7 ngày (cho người chưa biết phương hướng)',
    tier: 'T2',
    domains: ['K05', 'K03'],
    luyen_tam_dimensions: [4, 9, 13],
    product_scroll_link: 'vi-bo',
    target_realms: ['pham-nhan-0b', 'luyen-the-p1'],
    situations: ['lost_direction'],
    target_problem: 'Mông lung, muốn tìm hướng đi đúng cả đời nên ngồi suy nghĩ hàng tháng trời mà không bắt đầu được gì, sợ chọn sai.',
    who_should_use: 'Người mất phương hướng, thấy cái gì cũng muốn thử hoặc chẳng thấy hứng thú rõ ràng với thứ gì.',
    trigger_signs: [
      'Đọc hàng chục bài viết "tìm đam mê" nhưng càng đọc càng rối.',
      'Không dám bắt đầu vì sợ 3 năm nữa hối hận.'
    ],
    unknown_unknown_signal: 'Ngồi suy tư trong phòng kín không sinh ra dữ liệu mới về bản thân; hướng đi rõ ra nhờ loại trừ từng giả thuyết bằng hành động chi phí thấp có phản hồi.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k03.compassionate-release', 'tkc.k05.vertical-slice'],
    contrasts_with: ['tkc.k06.inversion-premortem'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Muốn biết suối nông hay sâu, đừng đứng trên bờ đoán mãi. Thả một hòn sỏi xuống chỗ cạn, nghe tiếng vang rồi bước tiếp.',
    kim_thu: 'Nghiên cứu nhật ký công việc của Amabile & Kramer (2011) cho thấy tiến bộ nhỏ có ý nghĩa là đòn bẩy mạnh nhất cho động lực nội tại hằng ngày. Phương pháp thử nghiệm nghề nghiệp chi phí thấp (prototyping life/career — Burnett & Evans, 2016) cho thấy trải nghiệm hành động trực tiếp tạo thông tin lựa chọn xác thực hơn suy luận trừu tượng kéo dài.',
    evidence_scope: 'Hiệu quả cho pha phá băng mất phương hướng (0B); tài liệu của Burnett & Evans xuất phát từ kinh nghiệm giảng dạy thiết kế nghề nghiệp tại Stanford hơn là thử nghiệm RCT đối chứng.',
    uncertainties: 'Mốc 7 ngày và 3 buổi thử 25 phút là [Tham số thiết kế]; một số lĩnh vực cần thời gian dài hơn mới thấy hết đặc trưng thực.',
    boundary_and_counterevidence: 'Phép thử 7 ngày chỉ đo được ma sát khởi đầu và độ hợp nhịp sơ bộ — KHÔNG đủ để kết luận bạn có tài năng hay triển vọng thị trường dài hạn ở ngành đó.',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Chọn 1 hướng tò mò nhất hiện tại (coi đây là "giả thuyết thử nghiệm", không phải lời thề cả đời).',
        'Làm đúng 3 buổi × 25 phút thao tác THẬT của hướng đó (viết thử, dựng bảng, phân tích, nói chuyện với 1 người trong nghề — không chỉ đọc bài giới thiệu).',
        'Sau mỗi buổi ghi 2 dòng: (1) Lúc làm thấy sáng ra hay kiệt sức? (2) Có muốn thử thêm 1 buổi không?'
      ],
      difficulty_ladder: [
        'Mức 1: Hoàn thành 1 buổi thử 25 phút đầu tiên trong 48 giờ tới.',
        'Mức 2: Đủ 3 buổi thử cho 1 hướng và ghi nhận kết luận "Đi tiếp 14 ngày" hoặc "Đưa vào Bản đồ Loại trừ".',
        'Mức 3: Chạy tối đa 2–3 vòng loại trừ rồi khóa đúng 1 mũi nhọn thử nghiệm nghiêm túc.'
      ],
      feedback_signals: ['Có bản nháp thao tác thật đầu tiên', 'Bớt sốt ruột vì đã có dữ liệu tự thân thay vì đoán mò'],
      adjustment_when_stuck: 'Nếu thậm chí không chọn nổi 1 hướng để thử, chọn 1 vấn đề phiền toái đang có thật ngay trong công việc/cuộc sống tuần này và giải thử nó trong 25 phút.',
      stop_loss_rule: 'Sau 3 vòng loại trừ (3 tuần) phải chọn 1 hướng tốt nhất hiện có để đi sâu 30 ngày, không biến thử nghiệm nhỏ thành thói quen nhảy việc vĩnh viễn.'
    },
    application_trial: {
      tangible_output: '3 bản nháp nhỏ từ 3 buổi thử + Bản đồ Loại trừ (ghi rõ 1 hướng giữ lại hoặc 1 hướng loại đi kèm lý do thực tế).',
      success_criteria: [
        'Có thao tác thật tạo ra sản phẩm nháp (không tính thời gian xem video/đọc blog).',
        'Chốt được quyết định rõ sau ngày 7: đi tiếp 14 ngày hoặc chuyển phép thử số 2.'
      ],
      transfer_exercise: 'Dùng phép thử chi phí thấp 7 ngày trước khi đăng ký một khóa học đắt tiền hoặc mua thiết bị mới.'
    },
    sources: [
      'Amabile, T., & Kramer, S. (2011). The Progress Principle. Harvard Business Review Press.',
      'Burnett, B., & Evans, D. (2016). Designing Your Life. Knopf.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 13. Một Lát Cắt Sống (Vertical Slice)
  {
    id: 'tkc.k05.vertical-slice',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Một Lát Cắt Sống',
    title_plain: 'Chuyển từ học dồn lý thuyết sang làm ra 1 lát cắt sản phẩm chạy thật',
    tier: 'T5',
    domains: ['K05', 'K02'],
    luyen_tam_dimensions: [4, 11, 17],
    product_scroll_link: null,
    target_realms: ['luyen-the-p3', 'luyen-khi-so'],
    situations: ['big_goal_no_method', 'missing_foundations', 'know_task'],
    target_problem: 'Mua nhiều khóa học, ghi chép dày đặc nhưng nhiều tháng trôi qua vẫn chưa có bất kỳ sản phẩm hay đầu ra nào dùng được ngoài đời.',
    who_should_use: 'Người có khát vọng lớn (xây sản phẩm, đổi nghề, làm dự án) nhưng kẹt mãi trong vòng lặp "học cho đủ nền rồi mới làm".',
    trigger_signs: [
      'Học hết 2–3 khóa nhập môn nhưng chưa từng tự đóng gói 1 đầu ra hoàn chỉnh từ đầu tới cuối.',
      'Thấy mục tiêu lớn quá đồ sộ nên chỉ học phần đầu lặp đi lặp lại.'
    ],
    unknown_unknown_signal: 'Tri thức chỉ thật sự kết nối khi đi qua một vòng khép kín từ đầu vào tới đầu ra va chạm thực tại; học dồn lý thuyết trước khi làm tạo ảo giác tiến bộ.',
    prerequisites: ['tkc.k01.recovery-floor'],
    complements: ['tkc.k02.retrieval-active', 'tkc.k05.error-mining'],
    contrasts_with: ['tkc.k02.spaced-interleaving'],
    fallback_when_failed: ['tkc.k02.retrieval-active'],
    co_thu: 'Chớ gom gỗ ba năm mới dựng cột đầu tiên. Hãy dựng một gian chòi nhỏ che được cơn mưa tối nay; vừa lợp vừa sửa, ngươi sẽ hiểu thấu cả nghề mộc.',
    kim_thu: 'Nghiên cứu về đặt mục tiêu gần (proximal goals — Bandura & Schunk, 1981) và học tập tích cực (Freeman et al., 2014 — giảm tương đối ~35.5% tỷ lệ trượt so với lớp giảng thụ động) cho thấy chia mục tiêu xa thành một lát cắt đầu ra hoàn chỉnh gần hạn giúp tăng cả năng lực thực lẫn tự tin có căn cứ.',
    evidence_scope: 'Mạnh trong kỹ thuật, lập trình, thiết kế, viết lách và xây dựng dịch vụ; đòi hỏi xác định rõ "lát cắt tối thiểu chạy được" thay vì làm ẩu.',
    uncertainties: 'Mốc 14 ngày ra lát cắt sống là [Tham số thiết kế]; một số kỹ năng có nền tiên quyết dài (như y khoa hay kỹ thuật kết cấu) không thể bỏ qua giai đoạn lý thuyết an toàn.',
    boundary_and_counterevidence: 'Không cắt gọn đến mức bỏ qua nguyên lý an toàn hoặc tạo sản phẩm rác; mục tiêu là 1 lát cắt NHỎ NHƯNG TRỌN VẸN từ đầu tới cuối, rồi mang ra va chạm với 1 nguồn phản hồi thật.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Tạm khóa việc mua/mở thêm khóa học mới trong 14 ngày.',
        'Định nghĩa đúng 1 lát cắt nhỏ nhất có thể chạy trọn vẹn và giải quyết 1 việc thật (không vượt quá phạm vi 14 ngày theo quỹ giờ hiện có).',
        'Chỉ tra cứu đúng phần kiến thức đang chặn tay ở bước hiện tại (Just-in-Time Learning), rồi đưa sản phẩm chạy được cho >= 1 người dùng/đồng nghiệp thật thử.'
      ],
      difficulty_ladder: [
        'Mức 1: Hoàn thiện bản chạy được đầu tiên cho chính mình dùng.',
        'Mức 2: Đưa 2–3 người thật dùng thử và sửa ít nhất 2 lỗi phát hiện từ họ.',
        'Mức 3: Tự tái lập lát cắt tương tự trên bài toán biến thể mới mà không chép lại từ mẫu cũ.'
      ],
      feedback_signals: ['Có sản phẩm/tạo tác cụ thể mở ra xem được', 'Biết chính xác mình thiếu kiến thức nào thay vì học lan man'],
      adjustment_when_stuck: 'Nếu kẹt quá 2 buổi vì thiếu hẳn kiến thức nền gốc, tách riêng 1–2 ngày học đúng nút tiên quyết bằng Tự Vấn Kiếm rồi quay lại lát cắt ngay.',
      stop_loss_rule: 'Nếu sau 7 ngày phạm vi lát cắt phình gấp đôi, cắt ngay các tính năng phụ về lại lõi duy nhất.'
    },
    application_trial: {
      tangible_output: '1 lát cắt sản phẩm/bài làm hoàn chỉnh có đường dẫn hoặc tệp thực tế + ghi nhận phản hồi từ >= 1 người thật.',
      success_criteria: [
        'Hoạt động được từ đầu tới cuối theo mục tiêu tối thiểu đã khóa trước.',
        'Ghi lại được ít nhất 2 lỗi thực tế đã phát hiện và sửa được khi đưa ra ngoài.'
      ],
      transfer_exercise: 'Áp dụng tư duy Lát Cắt Sống khi bắt đầu 1 dự án mới: giao bản nháp sống đầu tiên ở mốc 25% thời gian thay vì chờ 100%.'
    },
    sources: [
      'Bandura, A., & Schunk, D. H. (1981). Cultivating competence, self-efficacy, and intrinsic interest through proximal self-motivation. JPSP, 41(3), 586–598.',
      'Freeman, S., et al. (2014). Active learning increases student performance in science, engineering, and mathematics. PNAS, 111(23), 8410–8415.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 14. Khám Mạch Tìm Tì (Error Mining)
  {
    id: 'tkc.k05.error-mining',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Khám Mạch Tìm Tì',
    title_plain: 'Nhật ký giải phẫu lỗi có cấu trúc (tách trượt tay khỏi sai mô hình)',
    tier: 'T5',
    domains: ['K05', 'K02', 'K04'],
    luyen_tam_dimensions: [5, 6, 11, 13],
    product_scroll_link: null,
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'luyen-khi-trung'],
    situations: ['big_goal_no_method', 'plateau_automation', 'know_task'],
    target_problem: 'Mắc lỗi rồi xóa đi làm lại cho qua chuyện mà không phân loại gốc lỗi, dẫn tới 1 tháng sau lặp lại y hệt lỗi cũ.',
    who_should_use: 'Người học ngoại ngữ, lập trình, giải toán, viết lách hoặc vận hành quy trình hay lặp lại cùng một nhóm sai sót.',
    trigger_signs: [
      'Sửa xong lỗi nhưng không giải thích được vì sao lỗi xảy ra.',
      'Tốn nhiều giờ cho những lỗi quen thuộc đã từng gặp trước đó.'
    ],
    unknown_unknown_signal: 'Thất bại chỉ tạo ra học hỏi khi được giải phẫu có cấu trúc kèm phản hồi sửa sai; nếu chỉ cảm thấy khó chịu rồi lướt qua, não không cập nhật mô hình dự đoán.',
    prerequisites: ['tkc.k02.retrieval-active'],
    complements: ['tkc.k02.deliberate-practice', 'tkc.k04.first-principles-root-cause'],
    contrasts_with: ['tkc.k03.compassionate-release'],
    fallback_when_failed: ['tkc.k04.first-principles-root-cause'],
    co_thu: 'Thợ gốm giữ mảnh bình vỡ không phải để tự trách, mà để xem vết nứt chạy từ đất nhào chưa kỹ hay từ lửa nung quá gấp. Mẻ sau mới tròn.',
    kim_thu: 'Metcalfe (2017) tổng hợp các nghiên cứu học qua lỗi cho thấy việc mắc lỗi kèm phản hồi sửa sai kịp thời cải thiện trí nhớ và hiểu sâu mạnh hơn học tránh lỗi hoàn toàn. Trong kỹ thuật và hàng không, phân loại lỗi hệ thống giúp tách lỗi thao tác (slip) khỏi lỗi thiếu kiến thức/mô hình sai (mistake) để đặt biện pháp chặn tái diễn.',
    evidence_scope: 'Rất hiệu quả khi lỗi có dấu vết cụ thể (log bug, bản ghi âm phát âm, bài viết bị sửa, sổ giao dịch lỗi); kém hữu ích nếu chỉ ghi cảm xúc mơ hồ.',
    uncertainties: 'Ghi nhật ký lỗi quá rườm rà sẽ khiến người dùng bỏ dở — chỉ nên ghi 3 dòng cực gọn cho các lỗi có giá trị lặp lại cao.',
    boundary_and_counterevidence: 'Chỉ ghi lỗi mà không đưa lỗi đó vào vòng ôn giãn cách hoặc checklist phòng ngừa thì sổ lỗi sẽ thành "nghĩa địa lỗi" không tạo tiến bộ.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Mỗi khi gặp 1 lỗi quan trọng, ghi đúng 3 dòng: (1) Lỗi xảy ra ở đâu? (2) Thuộc loại nào: Trượt tay / Thiếu kiến thức / Sai giả định / Thiếu nguồn lực? (3) Một quy tắc hoặc kiểm tra nhanh để không dính lại.',
        'Cuối mỗi tuần, đọc lại 5 lỗi gần nhất và khoanh đúng 1 lỗi lặp nhiều nhất.',
        'Biến lỗi lặp nhiều nhất thành mục tiêu của buổi Chùy Luyện kế tiếp.'
      ],
      difficulty_ladder: [
        'Mức 1: Ghi đủ 5 lỗi thật trong 7 ngày với phân loại 4 gốc.',
        'Mức 2: Tạo 1 checklist phòng lỗi 3 mục và dùng trước mỗi lần giao bài/phát hành.',
        'Mức 3: Giảm lỗi lặp lại của nhóm số 1 xuống 0 trong 2 chu kỳ liên tiếp.'
      ],
      feedback_signals: ['Nhìn ra quy luật lỗi lặp của chính mình sau 1–2 tuần', 'Rút ngắn rõ thời gian gỡ lỗi cùng loại'],
      adjustment_when_stuck: 'Nếu bản thân không phát hiện được mình sai ở đâu, bắt buộc phải nhờ 1 người/công cụ kiểm thử ngoài chỉ ra 3 lỗi đầu tiên.',
      stop_loss_rule: 'Giới hạn ghi mỗi lỗi <= 2 phút; không viết luận văn dài dòng về một sai sót nhỏ.'
    },
    application_trial: {
      tangible_output: 'Sổ Khám Mạch gồm >= 5 lỗi thật đã phân loại 4 gốc + 1 biện pháp phòng ngừa đã áp dụng thành công.',
      success_criteria: [
        'Phân biệt rõ lỗi trượt tay với lỗi sai mô hình/thiếu kiến thức.',
        'Có bằng chứng tránh được lỗi lặp đó ở lần thực hành sau.'
      ],
      transfer_exercise: 'Mang cấu trúc giải phẫu 4 gốc lỗi sang đánh giá một tuần vỡ kế hoạch hoặc một cuộc trao đổi công việc không như ý.'
    },
    sources: [
      'Metcalfe, J. (2017). Learning from errors. Annual Review of Psychology, 68, 465–489.',
      'Reason, J. (1990). Human Error. Cambridge University Press.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 15. Nghịch tượng Tiền nghiệm & Dừng lỗ
  {
    id: 'tkc.k06.inversion-premortem',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Nghịch Tượng Tiền Nghiệm',
    title_plain: 'Tiền nghiệm (Pre-mortem) & Khung dừng lỗ chống nhảy phương pháp',
    tier: 'T4',
    domains: ['K06', 'K04'],
    luyen_tam_dimensions: [6, 13, 14],
    product_scroll_link: 'kinh-mong',
    target_realms: ['luyen-khi-hau', 'truc-co-so', 'truc-co-trung'],
    situations: ['plateau_automation', 'big_goal_no_method', 'overload'],
    target_problem: 'Đứng trước ngã rẽ lớn hoặc đang tụt hiệu suất tạm thời khi đổi cách làm: dễ hoặc là bỏ ngang quá sớm (method-hopping), hoặc cố đấm ăn xôi vào hướng sai.',
    who_should_use: 'Người chuẩn bị cam kết 1 dự án/lộ trình 1–6 tháng, hoặc đang ở Pha Tụt (Dip) khi tái cấu trúc kỹ năng.',
    trigger_signs: [
      'Vừa đổi phương pháp mới 5 ngày thấy chậm hơn cách cũ liền muốn quay lại lối cũ hoặc nhảy sang phương pháp thứ 3.',
      'Bắt đầu dự án lớn mà chưa từng xác định mốc nào thì nên dừng.'
    ],
    unknown_unknown_signal: 'Hầu hết kế hoạch thất bại vì lỗi dự đoán lạc quan (Planning Fallacy) và không tách trước "Pha Tụt tự nhiên khi học cách mới" khỏi "sai đường thật".',
    prerequisites: ['tkc.k04.first-principles-root-cause'],
    complements: ['tkc.k04.steelman-falsification', 'tkc.k08.bottleneck-leverage'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Trước khi nhổ neo, hãy tự hỏi: giả sử ba tháng sau thuyền đắm, ván vỡ ở chỗ nào trước? Đóng đinh gia cố chỗ ấy và định sẵn bến quay đầu ngay khi trời còn trong.',
    kim_thu: 'Klein (2007) đề xuất kỹ thuật Tiền Nghiệm (Pre-mortem) dựa trên thí nghiệm prospective hindsight (Mitchell, Russo & Pennington, 1989) cho thấy giả định thất bại đã xảy ra giúp tăng rõ khả năng nhận diện nguyên nhân rủi ro so với chỉ hỏi "điều gì có thể sai". Kết hợp quy tắc khóa trước mốc dừng lỗ giúp chống thiên lệch chi phí chìm (Arkes & Blumer, 1985) và tránh bẫy đánh đồng kết quả may rủi với chất lượng quyết định.',
    evidence_scope: 'Hiệu quả trong lập kế hoạch dự án, kinh doanh, đầu tư thời gian dài hạn và kiểm soát rủi ro; không đảm bảo dự đoán được mọi biến cố thiên nga đen.',
    uncertainties: 'Khung dừng lỗ 4 tuần khi tái cấu trúc kỹ năng là [Tham số thiết kế]; dự án kinh doanh hoặc học sâu cần điều chỉnh theo chu kỳ phản hồi thực của ngành.',
    boundary_and_counterevidence: 'Tránh biến Tiền Nghiệm thành nỗi sợ hãi khiến không dám bắt đầu: mỗi kịch bản thất bại phải đi kèm ĐÚNG 1 hành động phòng ngừa hoặc 1 ngưỡng đo dừng lỗ rõ ràng.',
    practice_protocol: {
      duration_days: 28,
      steps: [
        'Giả định thời điểm kết thúc kế hoạch đã tới và kế hoạch THẤT BẠI hoàn toàn. Viết nhanh 3 nguyên nhân thực tế nhất đã gây ra thất bại đó.',
        'Chọn 1 biện pháp phòng ngừa làm ngay trong tuần đầu cho nguyên nhân nguy hiểm nhất.',
        'Khóa trước 1 mốc dừng lỗ định lượng: "Trong X tuần, ta không đổi phương pháp; đến ngày X, nếu không đạt tín hiệu Y thì đổi hướng hoặc dừng."'
      ],
      difficulty_ladder: [
        'Mức 1: Viết 1 bản Tiền Nghiệm 10 phút + 1 mốc dừng lỗ trước khi khởi động chặng mới.',
        'Mức 2: Ghi xác suất dự đoán (ví dụ 60%/70%) cho 3 giả định chính rồi đối chiếu khi kết thúc chặng.',
        'Mức 3: Duy trì nhật ký quyết định tách biệt "Chất lượng quy trình" và "Kết quả thực tế" qua nhiều chu kỳ.'
      ],
      feedback_signals: ['Chịu qua được Pha Tụt ban đầu mà không nhảy phương pháp cảm tính', 'Cắt sớm được hướng sai dựa trên mốc đã khóa thay vì tiếc công'],
      adjustment_when_stuck: 'Nếu mốc dừng lỗ bị chạm, KHÔNG tự trách — mở sổ Khám Mạch Tìm Tì để rút nguyên lý rồi chuyển sang phương án mới.',
      stop_loss_rule: 'Không nới mốc dừng lỗ liên tiếp quá 1 lần chỉ vì tiếc công sức cũ mà không có bằng chứng mới thực sự.'
    },
    application_trial: {
      tangible_output: '1 phiếu Tiền Nghiệm khóa trước ngày bắt đầu gồm 3 kịch bản gãy, 1 biện pháp chặn sớm và 1 điều kiện dừng lỗ định lượng.',
      success_criteria: [
        'Khóa mốc dừng lỗ bằng tiêu chí quan sát được trước khi biết kết quả.',
        'Thực hiện đúng 1 biện pháp phòng ngừa ngay trong 7 ngày đầu.'
      ],
      transfer_exercise: 'Áp dụng Tiền Nghiệm 10 phút trước một quyết định tài chính, tuyển chọn cộng sự hoặc đổi hướng công việc.'
    },
    sources: [
      'Klein, G. (2007). Performing a Project Premortem. Harvard Business Review, 85(9), 18–19.',
      'Mitchell, D. J., Russo, J. E., & Pennington, N. (1989). Back to the future: Temporal perspective in the explanation of events. Journal of Behavioral Decision Making, 2(1), 25–38.',
      'Arkes, H. R., & Blumer, C. (1985). The psychology of sunk cost. Organizational Behavior and Human Decision Processes, 35(1), 124–140.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 16. Tháo Nút Cổ Chai & Đòn bẩy quy trình
  {
    id: 'tkc.k08.bottleneck-leverage',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Tháo Nút Cổ Chai',
    title_plain: 'Lý thuyết Điểm nghẽn (Theory of Constraints) & Đòn bẩy quy trình',
    tier: 'T4',
    domains: ['K08', 'K05'],
    luyen_tam_dimensions: [4, 11, 14, 17],
    product_scroll_link: null,
    target_realms: ['luyen-khi-hau', 'truc-co-so', 'truc-co-hau'],
    situations: ['plateau_automation', 'overload', 'know_task'],
    target_problem: 'Làm việc chăm chỉ, tự tay lo mọi khâu và tối ưu nhiều thứ nhỏ nhưng tổng đầu ra cả tuần/tháng vẫn tắc ở đúng một trần cứng.',
    who_should_use: 'Chuyên gia lâu năm, trưởng nhóm nhỏ hoặc người làm độc lập đang trở thành điểm nghẽn của chính hệ thống mình vận hành.',
    trigger_signs: [
      'Chỉ cần bạn nghỉ 2 ngày là cả luồng việc dừng lại.',
      'Tối ưu rất nhiều khâu phụ nhưng thời gian giao hàng/kết quả cuối không nhanh lên.'
    ],
    unknown_unknown_signal: 'Cải tiến ở bất kỳ khâu nào KHÔNG phải điểm nghẽn đều gần như không tăng thông lượng toàn hệ thống (Goldratt, 1984); muốn vượt trần cá nhân phải tháo đúng 1 nút tắc lớn nhất bằng chuẩn hóa, công cụ hoặc ủy thác.',
    prerequisites: ['tkc.k04.first-principles-root-cause', 'tkc.k06.inversion-premortem'],
    complements: ['tkc.k09.clear-request-boundary', 'tkc.k10.audited-ai-leverage'],
    contrasts_with: ['tkc.k02.deliberate-practice'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Mười khúc mương mở rộng mà cửa cống cuối vẫn hẹp một gang tay thì nước vẫn ứ. Đừng đào thêm bờ vô ích — hãy nới đúng cửa cống đang chặn dòng.',
    kim_thu: 'Lý thuyết Điểm nghẽn (Theory of Constraints — Goldratt, 1984) khẳng định thông lượng của một hệ thống phụ thuộc bị giới hạn bởi rất ít nút cổ chai. Chu trình 5 bước (Nhận diện → Khai thác tối đa → Đồng bộ các khâu khác → Nâng công suất nút tắc → Lặp lại khi nút tắc dịch chuyển) giúp dồn nguồn lực có hạn vào đúng chỗ tạo đòn bẩy thực.',
    evidence_scope: 'Rất hiệu quả cho vận hành công việc, sản xuất nội dung/phần mềm, quản trị dự án và doanh nghiệp nhỏ; dễ kiểm chứng bằng đo thời gian chu kỳ (cycle time) và đầu ra.',
    uncertainties: 'Trong tổ chức phức tạp có xung đột lợi ích hoặc chính trị nội bộ, tháo nút cổ chai không chỉ là bài toán kỹ thuật mà đòi hỏi quyền hạn và đàm phán.',
    boundary_and_counterevidence: 'Chuẩn hóa quy trình khi sản phẩm/nhu cầu còn chưa rõ (giai đoạn dò tìm 0B) sẽ gây cứng nhắc vô ích; chỉ đóng gói quy trình cho những vòng việc đã lặp lại ổn định.',
    practice_protocol: {
      duration_days: 28,
      steps: [
        'Vẽ chuỗi 4–6 bước từ đầu vào tới kết quả cuối cùng của công việc bạn đang vận hành; ghi thời gian chờ và nơi việc hay dồn ứ nhất.',
        'Khoanh ĐÚNG 1 khâu đang chặn thông lượng (thường là khâu kiểm duyệt, bàn giao, tìm khách hoặc khâu kỹ thuật lặp đi lặp lại).',
        'Đóng gói 1 chuẩn kiểm tra (checklist / mẫu chuẩn / tự động hóa nhỏ / hướng dẫn ủy thác) để giảm >= 30% thời gian kẹt ở đúng khâu đó và chạy thử 2 chu kỳ thật.'
      ],
      difficulty_ladder: [
        'Mức 1: Xác định đúng 1 nút cổ chai bằng dữ liệu thời gian thực 1 tuần.',
        'Mức 2: Viết 1 quy trình/checklist gọn để tự cắt giảm thời gian kẹt hoặc chuyển giao khâu lặp cho công cụ/người khác.',
        'Mức 3: Chạy 2 chu kỳ vận hành đo được thời gian giải phóng mà không sụt chất lượng đầu ra.'
      ],
      feedback_signals: ['Thời gian từ lúc bắt đầu tới lúc giao kết quả giảm đo được', 'Bạn có thêm ít nhất 3–5 giờ/tuần cho việc giá trị cao hơn'],
      adjustment_when_stuck: 'Nếu không thể tự động hóa hay ủy thác vì thiếu người/ngân sách, tập trung bước "Khai thác tối đa": cắt bỏ bước thừa đổ vào nút cổ chai và dùng mẫu chuẩn tái sử dụng.',
      stop_loss_rule: 'Nếu quy trình mới làm tăng thời gian hành chính mà không tăng chất lượng hay tốc độ sau 2 chu kỳ, bỏ ngay và làm gọn lại.'
    },
    application_trial: {
      tangible_output: 'Sơ đồ chuỗi 5 bước chỉ rõ 1 nút cổ chai + 1 bản chuẩn hóa/checklist/công cụ chạy thật qua >= 2 chu kỳ có số đo thời gian trước–sau.',
      success_criteria: [
        'Có số đo chu kỳ thực tế trước và sau khi tháo nút cổ chai.',
        'Người khác (hoặc chính bạn ở chu kỳ sau) chạy lại được quy trình không cần đoán lại từ đầu.'
      ],
      transfer_exercise: 'Sau khi tháo xong nút tắc số 1, đo lại toàn chuỗi để tìm nút cổ chai mới đã dịch chuyển sang đâu.'
    },
    sources: [
      'Goldratt, E. M., & Cox, J. (1984). The Goal: A Process of Ongoing Improvement. North River Press.',
      'Meadows, D. H. (2008). Thinking in Systems: A Primer. Chelsea Green Publishing.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 17. Giao tiếp rõ cấu trúc & Ranh giới
  {
    id: 'tkc.k09.clear-request-boundary',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Minh Ngôn Lập Giới',
    title_plain: 'Giao tiếp rõ cấu trúc, đàm phán ranh giới & hỏi phản hồi đúng trọng tâm',
    tier: 'T1',
    domains: ['K09', 'K08'],
    luyen_tam_dimensions: [8, 9, 17],
    product_scroll_link: null,
    target_realms: ['luyen-the-p2', 'luyen-khi-so', 'truc-co-so'],
    situations: ['overload', 'plateau_automation', 'big_goal_no_method'],
    target_problem: 'Ngại từ chối nên ôm việc tràn lịch; hoặc gửi bản nháp/câu hỏi quá chung chung ("nhờ xem giúp") khiến không nhận được phản hồi hữu ích hay sự hỗ trợ thật.',
    who_should_use: 'Người bị quá tải vì việc phát sinh từ người khác, hoặc người muốn xin phản hồi chuyên môn/cố vấn mà hay bị từ chối hoặc nhận lời khen xã giao.',
    trigger_signs: [
      'Nhận thêm việc gấp dù biết chắc không kịp, rồi thức đêm hoặc vỡ cả việc lõi.',
      'Hỏi góp ý nhưng chỉ nhận lại câu "cũng ổn đấy" không sửa được gì.'
    ],
    unknown_unknown_signal: 'Ranh giới và chất lượng phản hồi bạn nhận được phụ thuộc trực tiếp vào cách bạn đóng khung đề nghị: đề nghị mơ hồ tạo phản hồi xã giao; đề nghị rõ ràng có lựa chọn đánh đổi giúp đối phương dễ đồng thuận.',
    prerequisites: ['tkc.k03.compassionate-release'],
    complements: ['tkc.k02.teach-back-feynman', 'tkc.k08.bottleneck-leverage'],
    contrasts_with: ['tkc.k04.steelman-falsification'],
    fallback_when_failed: ['tkc.k03.compassionate-release'],
    co_thu: 'Lời không rõ ranh giới thì việc chồng lên việc; hỏi không chỉ rõ chỗ đau thì thầy thuốc chỉ đáp lời xã giao. Nói thẳng điều cần, nêu rõ điều đổi, giữ lễ mà không nhún nhường mù quáng.',
    kim_thu: 'Nghiên cứu về đàm phán dựa trên lợi ích (Fisher, Ury & Patton, 2011) và mô hình đặt câu hỏi phản hồi/truyền đạt cấu trúc (Minto Pyramid; giao tiếp không bạo lực theo dữ kiện–tác động–đề nghị) cho thấy trình bày kết luận trước, nêu rõ sự đánh đổi nguồn lực và đặt câu hỏi cụ thể vào 1 điểm giúp tăng mạnh tỷ lệ hợp tác và chất lượng phản hồi nhận được.',
    evidence_scope: 'Mạnh trong môi trường công sở, làm việc nhóm, xin cố vấn và đàm phán khách hàng; cần điều chỉnh sắc thái lễ độ theo bối cảnh văn hóa thứ bậc tại Việt Nam.',
    uncertainties: 'Trong môi trường làm việc độc hại hoặc chênh lệch quyền lực cực lớn, kỹ năng giao tiếp tốt vẫn không thể một mình thay đổi cấu trúc ép tải — khi đó cần chuẩn bị phương án dịch chuyển dài hạn.',
    boundary_and_counterevidence: 'Nói thẳng không đồng nghĩa với thô lỗ hay từ chối cứng nhắc mọi hỗ trợ; công thức hiệu quả là "Xác nhận ưu tiên chung + Nêu rõ sự đánh đổi (Làm A thì B lùi sang ngày X) + Đề xuất lựa chọn".',
    practice_protocol: {
      duration_days: 7,
      steps: [
        'Khi bị giao thêm việc vượt tải: dùng khung 3 câu — (1) Xác nhận đã hiểu việc mới, (2) Nêu 2 việc lõi đang cầm kèm hạn, (3) Hỏi rõ: "Anh/chị muốn em ưu tiên việc mới và dời việc X sang thứ Năm, hay giữ nguyên việc X?"',
        'Khi xin phản hồi chuyên môn: gửi bản nháp ngắn + hỏi đúng 1 câu cụ thể ("Đoạn nào lập luận yếu nhất?" hoặc "Bước nào gây khó hiểu nhất?"), cấm hỏi chung "có ổn không?".',
        'Ghi lại phản ứng thực tế sau 2 tình huống áp dụng để tinh chỉnh giọng điệu.'
      ],
      difficulty_ladder: [
        'Mức 1: Thực hiện 1 cuộc trao đổi hỏi phản hồi cụ thể (không hỏi xã giao).',
        'Mức 2: Thương lượng dời/cắt phạm vi thành công ít nhất 1 đầu việc phát sinh quá tải.',
        'Mức 3: Viết được thư/tin nhắn ngắn 1 trang xin phản biện từ 1 người giỏi hơn trong ngành với câu hỏi sắc bén.'
      ],
      feedback_signals: ['Nhận được ít nhất 1 góp ý chuyên môn cụ thể chỉ ra đúng lỗi cần sửa', 'Bảo vệ được ít nhất 1 khối thời gian lõi mà không làm hỏng quan hệ'],
      adjustment_when_stuck: 'Nếu ngại nói trực tiếp, soạn trước 3 dòng tin nhắn rồi gửi thử với một tình huống rủi ro thấp trước.',
      stop_loss_rule: 'Nếu đối phương liên tục phớt lờ mọi trao đổi thiện chí về giới hạn sức lực, ghi nhận đây là ràng buộc môi trường cấu trúc thay vì tự trách mình giao tiếp kém.'
    },
    application_trial: {
      tangible_output: 'Bản ghi 2 tình huống giao tiếp thật (1 xin phản hồi cụ thể + 1 đàm phán ranh giới/ưu tiên) kèm kết quả phản hồi thực tế.',
      success_criteria: [
        'Đặt được câu hỏi phản hồi cụ thể và nhận lại ít nhất 1 chỉ điểm hành động được.',
        'Nêu rõ sự đánh đổi thay vì nhận bừa hoặc từ chối cộc lốc.'
      ],
      transfer_exercise: 'Áp dụng khung "Kết luận trước + 2 lựa chọn đánh đổi" khi báo cáo tiến độ hoặc đề xuất giải pháp với khách hàng/gia đình.'
    },
    sources: [
      'Fisher, R., Ury, W., & Patton, B. (2011). Getting to Yes: Negotiating Agreement Without Giving In (3rd ed.). Penguin.',
      'Minto, B. (2009). The Pyramid Principle: Logic in Writing and Thinking. Financial Times Press.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 730,
    status: 'active',
    safe_for_0a: false
  },

  // 18. Dùng công cụ & AI có thẩm định
  {
    id: 'tkc.k10.audited-ai-leverage',
    schemaVersion: KB_SCHEMA_VERSION,
    version: '2.0.0',
    title_world: 'Mượn Khí Giữ Cốt',
    title_plain: 'Dùng công cụ & AI theo quy tắc Thử Trước, kiểm lỗi biên răng cưa và giữ năng lực gốc',
    tier: 'T6',
    domains: ['K10', 'K04', 'K02'],
    luyen_tam_dimensions: [6, 15, 16, 18],
    product_scroll_link: null,
    target_realms: ['luyen-the-p3', 'luyen-khi-so', 'luyen-khi-hau', 'truc-co-so'],
    situations: ['big_goal_no_method', 'plateau_automation', 'know_task'],
    target_problem: 'Hoặc là giao phó toàn bộ cho AI rồi mất dần khả năng tự giải/kiểm lỗi (nhận lời khuyên sai rất thuyết phục), hoặc bài trừ hoàn toàn công cụ và tụt lại về tốc độ.',
    who_should_use: 'Người đang học hoặc làm việc có dùng trợ lý AI (ChatGPT, Claude, Gemini, Copilot) hoặc công cụ tự động hóa.',
    trigger_signs: [
      'Cứ gặp bài khó là dán thẳng sang AI lấy đáp án trước khi tự nghĩ 3 phút.',
      'Tắt AI đi thì không giải thích được vì sao đoạn mã/bài viết của chính mình lại viết như vậy.'
    ],
    unknown_unknown_signal: 'AI tạo ra "biên năng lực răng cưa" (jagged frontier — Dell’Acqua et al., 2023): tăng mạnh năng suất trong biên nhưng làm giảm mạnh độ chính xác ngoài biên nếu người dùng mất cảnh giác; đồng thời dùng AI như "nạng giải hộ" trong lúc học làm suy giảm khả năng tự giải khi rút AI (Bastani et al., 2024/2025).',
    prerequisites: ['tkc.k02.retrieval-active', 'tkc.k04.steelman-falsification'],
    complements: ['tkc.k05.error-mining', 'tkc.k02.teach-back-feynman'],
    contrasts_with: ['tkc.k05.micro-exclusion'],
    fallback_when_failed: ['tkc.k02.retrieval-active'],
    co_thu: 'Thần binh trong tay kẻ có nội lực thì nhân mười uy thế; trong tay kẻ bỏ rèn thân thì thanh đao dẫn người chứ người không cầm nổi đao. Mượn khí nhưng giữ lấy cốt mình.',
    kim_thu: 'Thí nghiệm thực địa của Dell’Acqua et al. (2023, N=758 tư vấn viên BCG với GPT-4) ghi nhận năng suất và chất lượng tăng rõ trong vùng tác vụ AI mạnh, nhưng độ chính xác tụt -19 điểm phần trăm ở tác vụ ngoài biên do thiên lệch tự động hóa. Thí nghiệm giáo dục của Bastani et al. (2024/2025, gần 1.000 học sinh trung học Thổ Nhĩ Kỳ) cho thấy nhóm dùng GPT giải hộ đạt điểm cao khi có AI nhưng tụt -17% khi thi không AI so với nhóm tự học, trong khi bản gia sư có rào chắn (không đưa thẳng đáp án) không bị tụt điểm.',
    evidence_scope: 'Mạnh cho tác vụ tri thức, viết, lập trình, phân tích và học tập; con số cụ thể (-19pp, -17%) gắn với thế hệ mô hình và bối cảnh thí nghiệm gốc (2023–2024), nên dùng làm nguyên lý cảnh báo rủi ro phụ thuộc thay vì hằng số cố định.',
    uncertainties: 'Tỷ lệ phân công tối ưu giữa người và AI (Centaur/Cyborg) thay đổi rất nhanh theo từng thế hệ mô hình — nút này cần rà soát định kỳ 180 ngày.',
    boundary_and_counterevidence: 'Dùng AI KHÔNG phải là thiếu năng lực! Người biết phân tách khâu giao AI, phát hiện lỗi tinh vi của AI và kiểm chứng độc lập có đòn bẩy thực sự cao hơn người từ chối công cụ. Chỉ nguy hại khi dùng AI thay cho tư duy gốc và bỏ qua bước kiểm chứng.',
    practice_protocol: {
      duration_days: 14,
      steps: [
        'Quy tắc Thử Trước: tự viết dàn ý / giả thuyết / bản nháp thô trong 5–10 phút TRƯỚC khi mở AI.',
        'Đổi vai AI từ "người làm hộ" sang "người phản biện & tạo ca kiểm tra": yêu cầu AI chỉ ra 3 điểm yếu trong bản nháp của bạn thay vì viết lại toàn bộ.',
        'Kiểm lỗi bắt buộc: với mọi đầu ra có AI tham gia, tự kiểm chứng ít nhất 1 nguồn/chạy thử mã/tự giải thích 3 câu: (1) Phần bạn tự quyết định; (2) 1 lỗi/điểm yếu của AI bạn đã sửa; (3) Điều gì gãy nếu đổi 1 ràng buộc đầu vào.'
      ],
      difficulty_ladder: [
        'Mức 1: Giữ quy tắc Thử Trước 5 phút trong 5 phiên làm việc liên tiếp.',
        'Mức 2: Ghi nhận được ít nhất 3 lỗi thực tế (ảo giác nguồn, sai biên, logic hổng) của AI mà chính bạn phát hiện và sửa.',
        'Mức 3: Tự hoàn thành 1 bài toán biến thể cốt lõi trong 1 phiên không mở AI để xác nhận không bị phụ thuộc.'
      ],
      feedback_signals: ['Phát hiện được lỗi của AI thay vì sao chép nguyên văn', 'Giải thích trôi chảy mọi lựa chọn trong sản phẩm cuối cùng'],
      adjustment_when_stuck: 'Nếu nhận ra mình không kiểm chứng nổi đầu ra của AI vì vượt quá hiểu biết hiện tại, dừng dùng AI cho khâu đó và quay về học nền bằng Tự Vấn Kiếm hoặc hỏi người có chuyên môn.',
      stop_loss_rule: 'Tuyệt đối không dùng AI cho tư vấn y tế, pháp lý nghiêm trọng, quyết định tài chính rủi ro lớn hoặc sao chép số liệu chưa kiểm chứng nguồn gốc.'
    },
    application_trial: {
      tangible_output: '1 sản phẩm thật có sử dụng AI kèm Phiếu Thẩm Định AI 3 mục (phần tự làm trước · lỗi AI đã bắt & sửa · dự đoán thay đổi khi đổi 1 ràng buộc).',
      success_criteria: [
        'Chỉ ra được cụ thể ít nhất 1 điểm đã sửa hoặc bác bỏ từ gợi ý của AI.',
        'Giải thích mạch lạc quyết định cốt lõi mà không cần mở lại cửa sổ chat AI.'
      ],
      transfer_exercise: 'Thiết kế một danh sách 3 bài kiểm tra nhanh riêng cho ngành của bạn để luôn chạy kiểm chứng trước khi chấp nhận đầu ra từ bất kỳ công cụ AI nào.'
    },
    sources: [
      'Dell’Acqua, F., et al. (2023). Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of AI on Knowledge Worker Productivity and Quality. Harvard Business School Working Paper 24-013.',
      'Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2024/2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. PNAS / Wharton Working Paper.'
    ],
    reviewed_at: '2026-12-29',
    review_ttl_days: 180,
    status: 'active',
    safe_for_0a: false
  }
]);

export const NODE_MAP = Object.freeze(Object.fromEntries(KNOWLEDGE_NODES.map(n => [n.id, n])));

// Kiểm định toàn bộ lược đồ Tàng Kinh Các v1 (TD-INV-05 mở rộng Đợt 2: kiểm đủ 6 chiều thực dùng + DAG)
export function validateKnowledgeGraph(nodes = KNOWLEDGE_NODES) {
  const errors = [];
  const map = new Map();
  for (const n of nodes) {
    if (!n.id || map.has(n.id)) errors.push(`Trùng hoặc thiếu id: ${n.id}`);
    map.set(n.id, n);
  }
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;
  for (const n of nodes) {
    if (!n.title_world || !n.title_plain) errors.push(`${n.id}: thiếu tiêu đề Cổ/Kim`);
    if (!n.co_thu || !n.kim_thu) errors.push(`${n.id}: thiếu Cổ thư hoặc Kim thư`);
    if (!n.target_problem || !n.who_should_use) errors.push(`${n.id}: thiếu vấn đề cụ thể hoặc đối tượng phù hợp`);
    if (!Array.isArray(n.trigger_signs) || n.trigger_signs.length === 0) errors.push(`${n.id}: thiếu dấu hiệu cần sử dụng`);
    if (!n.evidence_scope || !n.uncertainties) errors.push(`${n.id}: thiếu phạm vi bằng chứng hoặc điểm chưa chắc chắn`);
    if (!n.boundary_and_counterevidence) errors.push(`${n.id}: thiếu phản chứng / giới hạn an toàn`);
    if (!Array.isArray(n.sources) || n.sources.length === 0) errors.push(`${n.id}: thiếu nguồn khoa học truy xuất được`);
    if (!Array.isArray(n.luyen_tam_dimensions) || n.luyen_tam_dimensions.length === 0) {
      errors.push(`${n.id}: thiếu ánh xạ 18 phương diện Luyện Tâm`);
    }
    if (!n.practice_protocol || !Array.isArray(n.practice_protocol.steps) || n.practice_protocol.steps.length === 0) {
      errors.push(`${n.id}: thiếu bước thực hành`);
    }
    if (!Array.isArray(n.practice_protocol?.difficulty_ladder) || n.practice_protocol.difficulty_ladder.length < 3) {
      errors.push(`${n.id}: thiếu thang nâng thử thách 3 mức`);
    }
    if (!Array.isArray(n.practice_protocol?.feedback_signals) || n.practice_protocol.feedback_signals.length === 0) {
      errors.push(`${n.id}: thiếu tín hiệu phản hồi`);
    }
    if (!n.practice_protocol?.adjustment_when_stuck || !n.practice_protocol?.stop_loss_rule) {
      errors.push(`${n.id}: thiếu cách điều chỉnh khi tắc hoặc quy tắc dừng lỗ`);
    }
    if (!n.application_trial?.tangible_output || !Array.isArray(n.application_trial?.success_criteria) || n.application_trial.success_criteria.length === 0 || !n.application_trial?.transfer_exercise) {
      errors.push(`${n.id}: thiếu bài thử áp dụng / tiêu chí / chuyển giao`);
    }
    if (typeof n.review_ttl_days !== 'number' || n.review_ttl_days <= 0) errors.push(`${n.id}: thiếu review_ttl_days hợp lệ`);
    if (!isoDate.test(String(n.reviewed_at || ''))) errors.push(`${n.id}: reviewed_at không đúng chuẩn YYYY-MM-DD`);
    if (n.tier === 'T5' && (!Array.isArray(n.fallback_when_failed) || n.fallback_when_failed.length === 0)) {
      errors.push(`${n.id}: nút T5 bắt buộc có fallback_when_failed`);
    }
    for (const rel of ['prerequisites', 'complements', 'contrasts_with', 'fallback_when_failed']) {
      for (const ref of n[rel] || []) {
        if (!map.has(ref)) errors.push(`${n.id}: liên kết ${rel} trỏ tới nút không tồn tại (${ref})`);
      }
    }
  }
  // Kiểm tra không có chu trình trong đồ thị prerequisites (DFS 3 màu)
  const color = new Map();
  const dfs = id => {
    color.set(id, 1);
    const node = map.get(id);
    for (const pre of node?.prerequisites || []) {
      if (color.get(pre) === 1) {
        errors.push(`Phát hiện chu trình tiên quyết tại: ${id} -> ${pre}`);
        return;
      }
      if (!color.get(pre)) dfs(pre);
    }
    color.set(id, 2);
  };
  for (const n of nodes) {
    if (!color.get(n.id)) dfs(n.id);
  }
  return { valid: errors.length === 0, errors };
}

// Truy xuất toàn bộ chuỗi tiên quyết theo thứ tự từ gốc đến nút đích
export function prerequisiteChain(nodeId, nodesMap = NODE_MAP) {
  const visited = new Set();
  const order = [];
  const visit = id => {
    if (visited.has(id) || !nodesMap[id]) return;
    visited.add(id);
    for (const pre of nodesMap[id].prerequisites || []) visit(pre);
    order.push(nodesMap[id]);
  };
  visit(nodeId);
  return order;
}

// Bộ máy truy xuất Tàng Kinh Các theo hoàn cảnh (tuyệt đối KHÔNG đọc diary — TD-INV-01)
export function retrieveKnowledge({
  situation = 'lost_direction',
  realm = '',
  energy0A = false,
  rejectedMethods = [],
  preferredDomains = [],
  limit = 4
} = {}) {
  const rejected = new Set(rejectedMethods || []);
  const prefDomains = new Set(preferredDomains || []);
  const candidates = KNOWLEDGE_NODES.filter(n => {
    if (n.status !== 'active') return false;
    if (rejected.has(n.id)) return false;
    if (energy0A && !n.safe_for_0a) return false;
    return true;
  });

  const scored = candidates.map(n => {
    let score = 0;
    const reasons = [];
    if (energy0A && n.safe_for_0a) {
      score += 5;
      reasons.push('An toàn cho trạng thái 0A Dưỡng Thân (ưu tiên hồi phục)');
    }
    if (n.situations.includes(situation)) {
      score += 4;
      reasons.push(`Khớp trực tiếp hoàn cảnh "${situation}"`);
    }
    if (realm && n.target_realms.includes(realm)) {
      score += 2;
      reasons.push(`Phù hợp giai đoạn ${realm}`);
    }
    if (n.domains.some(d => prefDomains.has(d))) {
      score += 2;
      reasons.push('Khớp nhóm năng lực đang ưu tiên');
    }
    if (n.tier === 'T1') score += 1;
    return { node: n, score, reasons };
  });

  scored.sort((a, b) => b.score - a.score || a.node.id.localeCompare(b.node.id));
  return scored.slice(0, limit);
}

export function fallbackFor(nodeId, { energy0A = false, rejectedMethods = [] } = {}) {
  const rejected = new Set(rejectedMethods || []);
  const node = NODE_MAP[nodeId];
  if (!node) return NODE_MAP['tkc.k01.recovery-floor'];
  for (const fbId of node.fallback_when_failed || []) {
    const fb = NODE_MAP[fbId];
    if (fb && !rejected.has(fb.id) && (!energy0A || fb.safe_for_0a)) return fb;
  }
  return NODE_MAP['tkc.k01.recovery-floor'];
}

// Lọc kho tri thức cho chế độ tra cứu trực tiếp Tàng Kinh Các v1
export function searchKnowledgeBase({ query = '', domain = '', onlySafe0A = false, dimension = 0 } = {}) {
  const norm = s =>
    String(s || '')
      .toLocaleLowerCase('vi')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  const q = norm(query).trim();
  const dimNum = Number(dimension) || 0;

  return KNOWLEDGE_NODES.filter(n => {
    if (onlySafe0A && !n.safe_for_0a) return false;
    if (domain && !n.domains.includes(domain)) return false;
    if (dimNum > 0 && !n.luyen_tam_dimensions.includes(dimNum)) return false;
    if (!q) return true;
    const hay = norm(
      [
        n.id,
        n.title_world,
        n.title_plain,
        n.target_problem,
        n.who_should_use,
        n.co_thu,
        n.kim_thu,
        ...(n.trigger_signs || []),
        ...(n.sources || [])
      ].join(' ')
    );
    return q.split(/\s+/).every(tok => hay.includes(tok));
  });
}
