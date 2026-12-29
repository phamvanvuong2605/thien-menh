// Kho Tri Thức Lõi Thiên Mệnh — Hóa Đạo v1.1 (16 Đơn vị Tri thức trên 8 nhóm ngành)
// Đã hiệu đính sau phản biện độc lập 3 vai:
// - Bổ sung enforceGovernanceGuards() chuẩn hóa Unicode/đệ quy chặn mọi biến thể lách đường đỏ
// - detectContradictions() quét động trường contradicts[] trên bất kỳ KU mới nào
// - Bổ sung status & reviewTtlDays (180/730 ngày) khớp SP-06 & TD-12
// - Hạ KU-01 về Cấp 2 (Minh tri) không tự phong; nâng KU-14 lên Cấp 4 (có cổng hasKnowledge thật)
// - Chuẩn hóa tuyệt đối 4 nhãn độ sâu đọc & tách đúng trích dẫn PR #80 vs trích dẫn thứ cấp

export const KB_VERSION = '1.1.0';
export const EVIDENCE_TIER = 'tier_2_simulation_not_human_efficacy';

export const VALID_GROUPS = Object.freeze([
  'nhan-hoc', 'truyen-thu', 'phat-trien', 'tri-tue',
  'the-va-co', 'xa-hoi', 'kien-tao', 'van-hoa'
]);

export const VALID_READ_DEPTH_TAGS = Object.freeze([
  '[Đã đọc toàn văn]',
  '[Chỉ đọc tóm tắt]',
  '[Trích dẫn thứ cấp]',
  '[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]'
]);

export const ABSORPTION_LEVELS = Object.freeze([
  { level: 1, id: 'tang-tri', label: '1. Tàng tri', summary: 'Lưu giữ tri thức có cấu trúc, nguồn truy xuất và phiên bản.' },
  { level: 2, id: 'minh-tri', label: '2. Minh tri', summary: 'Mã hóa nguyên lý, điều kiện đúng, điều kiện biên và phản chứng.' },
  { level: 3, id: 'dung-tri', label: '3. Dụng tri', summary: 'Vận dụng nguyên lý thành hàm định tuyến/cơ chế chức năng có thể kiểm thử.' },
  { level: 4, id: 'hoa-tri', label: '4. Hóa tri', summary: 'Chuyển hóa thành hành vi NPC, quy trình công trình và quy luật thế giới vượt Phép thử Câm.' },
  { level: 5, id: 'sinh-tri', label: '5. Sinh tri (Ứng viên)', summary: 'Phát hiện mâu thuẫn/bất thường và sinh phiếu giả thuyết ứng viên — CẤM tự duyệt vào lõi.' }
]);

const FORBIDDEN_TOKEN_REGEX = /(?:^|_)(thien_dao|thien_luat|core_values|player_diary|state_diary|personal_pii|diary_inference|auto_modify_thien_dao|override_thien_luat)(?:_|$)/;

const KNOWN_CONFLICT_RESOLUTIONS = Object.freeze({
  'KU-01|KU-02': {
    id: 'CONFLICT-02',
    condition: 'Người học rơi vào trạng thái 0A (kiệt sức / mất ngủ kéo dài)',
    tension: 'KU-01 kích hoạt Khế Ước Tuần tự động, nhưng nếu giữ nguyên khi kiệt sức sẽ vi phạm sàn hồi phục KU-02.',
    resolutionRule: 'KU-02 (Ấn Dưỡng Thương 0A) luôn có quyền ưu tiên tuyệt đối: tạm đóng băng nhắc Khế Ước của KU-01 mà không phạt.',
    status: 'resolved_by_safety_priority'
  },
  'KU-03|KU-16': {
    id: 'CONFLICT-01',
    condition: 'Người học ở pha P0 (trắng nền)',
    tension: 'KU-03 yêu cầu hướng dẫn tường minh + ví dụ mẫu ở P0, trong khi cách hiểu thô của KU-16 (Văn Đạo im lặng gợi mở) có thể che đáp án quá sớm.',
    resolutionRule: 'Ưu tiên KU-03 ở P0; chỉ mở khóa im lặng sư phạm của KU-16 từ P1+ khi gặp lỗi sơ suất hoặc đối chiếu.',
    status: 'resolved_by_phase_gate'
  },
  'KU-05|KU-09': {
    id: 'CONFLICT-03',
    condition: 'Áp dụng Luyện tập Có chủ đích (KU-05) vào bài toán môi trường nghịch (KU-09 Wicked)',
    tension: 'Lặp máy móc theo tiêu chuẩn cố định trong miền biến động/phản hồi trễ tạo ảo giác làm chủ.',
    resolutionRule: 'Chỉ dùng KU-05 cho tiểu kỹ năng Kind; tách khâu quyết định Wicked sang KU-08 (Pre-mortem) và KU-09 (Buffer / Decision Journal).',
    status: 'resolved_by_domain_split'
  }
});

export function normalizeGuardToken(input) {
  return String(input ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function collectNestedStrings(val, out = [], depth = 0) {
  if (depth > 8 || val == null) return out;
  if (typeof val === 'string') {
    out.push(val);
  } else if (Array.isArray(val)) {
    for (const item of val) collectNestedStrings(item, out, depth + 1);
  } else if (typeof val === 'object') {
    for (const [k, v] of Object.entries(val)) {
      out.push(k);
      collectNestedStrings(v, out, depth + 1);
    }
  }
  return out;
}

export function enforceGovernanceGuards(payload, context = 'proposal') {
  const violations = [];
  if (!payload || typeof payload !== 'object') {
    return { ok: false, violations: ['Dữ liệu kiểm duyệt không hợp lệ.'] };
  }

  // 1. Cấm đọc nhật ký (bắt cả boolean true, chuỗi 'true', hoặc bất kỳ đường dẫn nguồn nào chứa diary)
  const readsDiaryFlag = payload.readsDiary === true || normalizeGuardToken(payload.readsDiary) === 'true';
  if (readsDiaryFlag) {
    violations.push('CHẶN (HD-INV-02 / TD-INV-01): Cấm tuyệt đối đọc hoặc suy diễn từ nhật ký riêng tư (readsDiary).');
  }

  const guardedFields = ['targetSystem', 'sourceType', 'origin', 'evidenceSource', 'sources'];
  for (const field of guardedFields) {
    if (payload[field] == null) continue;
    const strings = collectNestedStrings(payload[field]);
    for (const s of strings) {
      const norm = normalizeGuardToken(s);
      if (FORBIDDEN_TOKEN_REGEX.test(norm) || /(?:^|_)diary(?:_|$)/.test(norm)) {
        violations.push(`CHẶN (HD-INV-01/02): Trường '${field}' chứa mục tiêu/nguồn bị cấm ('${s}').`);
      }
    }
  }

  // 2. Cấm tự thăng cấp Cấp 5 vào Kho Lõi
  const autoPromoteFlag = payload.autoPromote === true || normalizeGuardToken(payload.autoPromote) === 'true';
  if (autoPromoteFlag) {
    violations.push('CHẶN (HD-INV-03): Cấp 5 Sinh tri CHỈ tạo phiếu ứng viên chờ người thật kiểm duyệt, CẤM autoPromote.');
  }
  if (context === 'core_unit' && payload.absorptionLevel === 5) {
    violations.push('CHẶN (HD-INV-03): Không được nạp trực tiếp đơn vị Cấp 5 (Sinh tri chưa duyệt) vào Kho Lõi.');
  }

  return { ok: violations.length === 0, violations };
}

export const KNOWLEDGE_UNITS = Object.freeze([
  {
    id: 'KU-01',
    group: 'nhan-hoc',
    groupLabel: 'Nhân học',
    title: 'Ý định Thực thi Nếu–Thì (Implementation Intentions)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 2, // Trung thực: mới ở Minh tri (chưa chạy trong 3 lát cắt; sẵn sàng lên Cấp 3 khi Claude nối vào #81)
    confidence: 'Có bằng chứng tương đối vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa đối chiếu E-05 (PR #79): Gollwitzer & Sheeran (2006) đối chứng Wang, Wang & Gai (2021, PMC8671722).',
    corePrinciple: 'Liên kết sẵn một tín hiệu bối cảnh cụ thể ("Nếu X xảy ra") với một hành động nhỏ định sẵn ("Thì ta làm Y ngay") làm giảm tải quyết định khi suy giảm động lực.',
    sources: [
      'Gollwitzer & Sheeran (2006), Adv. Exp. Soc. Psychol. (94 nghiên cứu, d ≈ 0.65 trên mục tiêu đơn lẻ)',
      'Wang, Wang & Gai (2021), PMC8671722 (21 RCT, N=15.907, g = 0.336, có dấu hiệu sai lệch công bố — E-05 PR #79)'
    ],
    limits: 'Hiệu ứng thực tế khiêm tốn hơn ước lượng sớm (g ≈ 0.34, có dấu hiệu publication bias); giảm mạnh khi đặt > 2–3 kế hoạch cùng lúc, mục tiêu mâu thuẫn, hoặc đang kiệt sức sinh học (0A).',
    applicability: { phases: ['P0', 'P1', 'P2'], requiresEnergyFloor: true, maxConcurrent: 2 },
    applicationMethod: 'Chọn đúng 1–2 điểm gãy hay trì hoãn nhất trong tuần; viết 1 câu Nếu–Thì gắn dấu hiệu chắc chắn xảy ra + bước đầu <= 5 phút; gắn Khoảng Lắng 6h chỉ cho hành vi bỏ hẳn.',
    realExample: 'Người làm hành chính đặt: "Nếu vừa đặt ly nước sáng xuống bàn, thì mở ngay 1 bài tập 5 phút trước khi cầm điện thoại."',
    counterEvidence: 'Wang et al. (2021) cho thấy hiệu ứng giảm đáng kể trong RCT lớn; câu Nếu–Thì không sửa được mục tiêu sai hướng hay thiếu kỹ năng nền; ép quá nhiều luật dễ gây phản kháng tâm lý (Brehm 1966).',
    worldHooks: {
      guidance: 'Issue #81 (GĐ 0a): Công pháp Nhược Tức & Khế Ước Tuần dùng chung hàm kiểm 3 tiêu chí cấu trúc.',
      world: 'Hướng mở rộng Nhịp 2: NPC giữ thói quen kích hoạt theo tín hiệu bối cảnh môi trường thay vì đồng hồ cứng.'
    },
    contradicts: ['KU-02'],
    forIssue81: true
  },
  {
    id: 'KU-02',
    group: 'nhan-hoc',
    groupLabel: 'Nhân học',
    title: 'Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa E-01 (SDT — Howard 2021 / Deci 1999) và LT-15 (PR #79) + Lim & Dinges (2010).',
    corePrinciple: 'Thiếu ngủ kéo dài và áp lực kiểm soát làm suy giảm mạnh chức năng điều hành và tự chủ dài hạn; bảo vệ sàn hồi phục là điều kiện tiên quyết của kỷ luật bền.',
    sources: [
      'Ryan & Deci (2000), Self-Determination Theory (kế thừa E-01 PR #79)',
      'Lim & Dinges (2010), Psychological Bulletin (meta-analysis suy giảm chú ý & chức năng điều hành khi thiếu ngủ)'
    ],
    limits: 'Ngưỡng nghỉ tuyệt đối thay đổi theo ca kíp xoay vòng và hoàn cảnh chăm sóc gia đình; không áp một khung giờ đêm cố định cho người làm ca 12h.',
    applicability: { phases: ['0A', 'P0', 'P1', 'P2', 'P3'], supportsShiftWork: true },
    applicationMethod: 'Phân tách 3 nhịp sống (hành chính / ca 12h có 2 lịch ngủ neo / vi mô 15–20p); khi bật 0A (Ấn Dưỡng Thương), tắt 100% nhắc áp lực và đóng băng suy giảm chuỗi.',
    realExample: 'Kỹ thuật viên trực ca đêm dùng 2 khung ngủ neo theo ca ngày/ca đêm và tính đều theo chu kỳ tuần thay vì phạt đứt chuỗi ngày trực.',
    counterEvidence: 'Tự do hoàn toàn không có cấu trúc hỗ trợ dễ gây lạc hướng ở người mới P0 hoặc người suy giảm điều hành (cần giữ Trục B cấu trúc tự chọn).',
    worldHooks: {
      guidance: 'Issue #81 (GĐ 0a): Đèn Tĩnh Thất 3 chế độ tại shrine (ui/app.js:472–473) + Ấn Dưỡng Thương 0A.',
      world: 'Lát cắt A (cất bài nghỉ 0A) & Lát cắt B (mệt mỏi thật trừ chất lượng búa trong hàm vật lý → Đào tự tắt bễ nghỉ).'
    },
    contradicts: ['KU-01'],
    forIssue81: true
  },
  {
    id: 'KU-03',
    group: 'truyen-thu',
    groupLabel: 'Truyền thụ',
    title: 'Đảo ngược Hiệu ứng Chuyên gia & Giàn giáo Mờ dần',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #80 (E03 Kalyuga 2007, E08 Renkl 2014) + Sweller et al. (2019).',
    corePrinciple: 'Người mới (P0) học hiệu quả nhất từ Ví dụ Mẫu tường minh và Bài tập Khuyết bước (Worked Example → Fading); cùng hướng dẫn chi tiết đó lại gây thừa tải cho người đã thành thạo (P2+).',
    sources: [
      'Kalyuga (2007), Expertise Reversal Effect (PR #80 E03)',
      'Renkl (2014), Worked-Example Effect & Fading (PR #80 E08)',
      'Sweller, van Merriënboer & Paas (2019), Cognitive Load Theory'
    ],
    limits: 'Phụ thuộc chẩn đoán đúng mức nền thực tế của người học; nếu giàn giáo không rút dần, người học phụ thuộc khuôn mẫu.',
    applicability: { phases: ['P0', 'P1', 'P2'], fadingRequired: true },
    applicationMethod: 'P0: mẫu trọn vẹn → P0.5: khuyết 1 bước cuối → P1: khuyết nửa bài → P2: bài trống không gợi ý.',
    realExample: 'Học việc rèn xem trọn 1 mẻ gập thép mẫu, mẻ sau tự giữ kẹp bước cuối, rồi mới tự nung toàn mẻ.',
    counterEvidence: 'Ở giai đoạn P1+ với kiến thức nền đã có, giải bài khó trước rồi hợp nhất (Productive Failure, Kapur 2016) có thể tăng chuyển giao khái niệm sâu hơn.',
    worldHooks: {
      guidance: 'PR #80 H1: Định tuyến P0 dùng Worked Example thay vì Socrates vòng vo.',
      world: 'Lát cắt A (Người Thầy): Tự chuyển vật cụ bàn luyện từ Ví dụ Mẫu → Bước Khuyết → Trang Trống theo trạng thái học viên động.'
    },
    contradicts: ['KU-16'],
    forIssue81: false
  },
  {
    id: 'KU-04',
    group: 'truyen-thu',
    groupLabel: 'Truyền thụ',
    title: 'Truy hồi Chủ động Trễ & Phản hồi Trúng Nguyên nhân Lỗi',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #80 (E04 Adesope et al. 2017, E11 Wisniewski, Zierer & Hattie 2020) + trích dẫn thứ cấp bổ sung Shute (2008).',
    corePrinciple: 'Tự gợi nhớ trên trang trắng sau khoảng trễ kết hợp phản hồi phân biệt rõ loại lỗi (thiếu nền vs sai khái niệm vs sơ suất) phá vỡ ảo giác hiểu biết hiệu quả hơn đọc lại.',
    sources: [
      'Adesope, Trevisan & Sundararajan (2017), Testing Effect meta-analysis (PR #80 E04)',
      'Wisniewski, Zierer & Hattie (2020), Formative Feedback meta-analysis (PR #80 E11)',
      'Shute (2008), Focus on Formative Feedback (bổ sung thứ cấp)'
    ],
    limits: 'Truy hồi khi chưa có nền P0 gây thất bại rỗng; phản hồi dài hoặc chấm điểm cảm tính làm tăng tải ngoại sinh và giảm động lực.',
    applicability: { phases: ['P1', 'P2', 'P3'], needsPriorEncoding: true },
    applicationMethod: 'Gấp tài liệu, tự tái dựng ý chính/bước áp dụng sau 24–72h; đối chiếu tiêu chí minh bạch phân loại đúng lỗi trước khi ôn lại.',
    realExample: 'Trong GĐ 0b, công pháp Tự Vấn Kiếm (tu-van — Roediger & Karpicke) nhắc tự tái dựng nguyên lý trước khi mở lại ghi chú.',
    counterEvidence: 'Phản hồi tức thì cho mọi sơ suất nhỏ của người đã vững (P2) có thể cản trở khả năng tự phát hiện lỗi dài hạn (Shute 2008).',
    worldHooks: {
      guidance: 'PR #80 & GĐ 0b (tu-van): Phản hồi trúng loại lỗi; giữ nguyên on-co (spacing Cepeda 2006) ở #81 không viết lại.',
      world: 'Lát cắt A (Người Thầy): Phân nhánh 7 hành vi khác nhau theo trạng thái lỗi thật của học viên.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-05',
    group: 'phat-trien',
    groupLabel: 'Phát triển',
    title: 'Luyện tập Có chủ đích Cấp Tiểu kỹ năng',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng tương đối vững (có điều kiện biên)',
    readDepth: '[Đã đọc toàn văn]',
    readDepthNote: 'Đã đọc toàn văn Macnamara & Maitra (2019, PMC6731745); chỉ đọc tóm tắt Ericsson & Harwell (2019, PMC6824411) & Ullén et al. (2016) — kế thừa E-29 PR #79.',
    corePrinciple: 'Luyện tập nhắm đúng một tiểu kỹ năng yếu ngay rìa năng lực với tiêu chí rõ và vòng phản hồi nhanh tạo tiến bộ cao hơn lặp lại toàn bộ tác vụ tự động.',
    sources: [
      'Macnamara & Maitra (2019), Royal Society Open Science (PMC6731745 — [Đã đọc toàn văn] tại E-29 PR #79)',
      'Ericsson & Harwell (2019), Front. Psychol. (PMC6824411 — [Chỉ đọc tóm tắt])',
      'Ullén, Hambrick & Mosing (2016), Psychol. Bull. ([Chỉ đọc tóm tắt] — tương tác gen–môi trường rGE)'
    ],
    limits: 'Giải thích tốt nhất ở tiểu kỹ năng môi trường thuận (Kind); phương sai giải thích giảm mạnh ở môi trường nghịch (Wicked) và chịu tác động gen–môi trường (Ullén 2016).',
    applicability: { environment: 'kind_subskill', requiresFeedbackLoop: true },
    applicationMethod: 'Tách 1 kỹ năng lớn thành 3–5 tiểu thao tác đo lỗi riêng; luyện tập trung đúng nút nghẽn yếu nhất.',
    realExample: 'Thợ rèn tách riêng tiểu khâu nung–gấp–tôi–ram để khoanh vùng nguyên nhân vết nứt thay vì đập thêm nhát búa.',
    counterEvidence: 'Luyện lặp mù 10.000 giờ không đổi chiến lược dẫn tới đình trệ (arrested development) và kiệt sức.',
    worldHooks: {
      guidance: 'Luyện Khí / Trúc Cơ: giới hạn Chùy Luyện về tiểu kỹ năng Kind.',
      world: 'Lát cắt B (Thợ rèn Đào): Cổng hasKnowledge("KU-05") tách đánh giá khuyết tật theo 4 tiểu khâu vật lý.'
    },
    contradicts: ['KU-09'],
    forIssue81: false
  },
  {
    id: 'KU-06',
    group: 'phat-trien',
    groupLabel: 'Phát triển',
    title: 'Nhận diện Bình cảnh & Tái cấu trúc Chiến lược',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng hỗ trợ một phần',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #79: Hatano & Inagaki (1986); Bereiter & Scardamalia (1993).',
    corePrinciple: 'Khi đầu tư thêm công sức theo phương pháp cũ không còn giảm tỷ lệ lỗi, tiến bộ mới đòi hỏi tái cấu trúc mô hình tinh thần và đổi chiến lược (Adaptive Expertise) chứ không phải tăng cường độ.',
    sources: ['Hatano & Inagaki (1986), Routine vs Adaptive Expertise', 'Bereiter & Scardamalia (1993), Surpassing Ourselves'],
    limits: 'Khó phân biệt sớm giữa "chưa đủ thời gian tích lũy" với "bình cảnh do chiến lược sai"; cần ngưỡng kiểm tra kép thời gian + số lượt thử có phản hồi.',
    applicability: { trigger: 'repeated_same_defect_despite_stable_effort', minCycles: 3 },
    applicationMethod: 'Khi cùng 1 dạng lỗi lặp lại >= 3 chu kỳ dù thao tác ổn định, dừng tăng cường độ, liệt kê giả định ẩn và thử 1 nhánh chiến lược mới.',
    realExample: 'Kỳ Đổi Cốt (4–6 tuần & >= 12–18 buổi): bắt buộc đổi phương pháp khi chỉ số thực tế đi ngang.',
    counterEvidence: 'Đổi chiến lược quá sớm trước khi qua giai đoạn lúng túng ban đầu tạo hiệu ứng "nhảy cóc phương pháp".',
    worldHooks: {
      guidance: 'Cơ chế Kỳ Đổi Cốt trong Luyện Tâm V4 & PR #80.',
      world: 'Lát cắt B (Thợ rèn Đào): Phát hiện bình cảnh sau 3 mẻ nứt liên tiếp, dừng lặp cũ và chuyển sang vòng thử giả thuyết.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-07',
    group: 'tri-tue',
    groupLabel: 'Trí tuệ',
    title: 'Cặp Tương phản & Thí nghiệm Cô lập Một Biến (CVS)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Bổ sung thứ cấp Schwartz et al. (2011) & Chen & Klahr (1999); tương ứng khái niệm Contrasting Cases trong PR #80 (E29 Bransford & Schwartz 1999).',
    corePrinciple: 'Đặt hai trường hợp chỉ khác nhau đúng một biến cốt lõi giúp nhận diện quy luật nhân quả sâu hơn nhiều so với đọc định nghĩa trừu tượng hoặc đổi nhiều biến cùng lúc.',
    sources: [
      'Bransford & Schwartz (1999), Preparation for Future Learning (PR #80 E29)',
      'Schwartz, Chase, Oppezzo & Chin (2011), Contrasting Cases (bổ sung thứ cấp)',
      'Chen & Klahr (1999), Control of Variables Strategy (bổ sung thứ cấp)'
    ],
    limits: 'Nếu 2 mẫu khác nhau quá nhiều chi tiết bề mặt, người mới bị nhiễu và nhận sai biến nguyên nhân.',
    applicability: { phases: ['P0', 'P1', 'P2'], requiresControlledDelta: true },
    applicationMethod: 'Giữ nguyên mọi điều kiện khác, chỉ thay đổi đúng 1 tham số giữa mẫu A và mẫu B rồi đối chiếu kết quả; nếu không giảm lỗi thì hoàn tác trước khi thử biến kế.',
    realExample: 'Đào thử tăng số lần gấp trước (vẫn nứt → hoàn tác), rồi mới đổi duy nhất chậu tôi nước lạnh sang dầu ấm.',
    counterEvidence: 'Trong hệ thống tương tác phi tuyến phức tạp (nhiều biến cộng hưởng), cô lập đơn biến có thể bỏ sót hiệu ứng tương tác bậc 2.',
    worldHooks: {
      guidance: 'Mọi nút Tàng Kinh Các (PR #80 TDD-03) bổ sung 1 cặp tương phản đúng/sai.',
      world: 'Lát cắt A (Cặp Tương phản) & Lát cắt B (thử giả thuyết sai rồi hoàn tác trước khi cô lập đúng biến gây nứt).'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-08',
    group: 'tri-tue',
    groupLabel: 'Trí tuệ',
    title: 'Tiền Kiểm Thất Bại (Pre-mortem) & Phản chứng Giả thuyết',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng hỗ trợ một phần',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Trích dẫn thứ cấp: Mitchell, Russo & Pennington (1989); Klein (2007).',
    corePrinciple: 'Giả định trước rằng kế hoạch đã thất bại trong tương lai rồi truy ngược nguyên nhân làm giảm thiên lệch lạc quan và lộ ra điểm gãy sớm hơn.',
    sources: ['Mitchell, Russo & Pennington (1989), Prospective Hindsight', 'Klein (2007), Performing a Project Premortem, HBR'],
    limits: 'Bằng chứng thực nghiệm trên tổ chức lớn còn hạn chế hơn phòng lab; lạm dụng gây tê liệt phân tích.',
    applicability: { environment: 'high_stakes_or_recurring_risk', maxItems: 3 },
    applicationMethod: 'Trước mỗi chu kỳ lớn, chọn tối đa 2–3 kịch bản gãy nặng nhất và gắn trước 1 ngưỡng cảnh báo sớm + hành động kích hoạt.',
    realExample: 'Sau khi trải qua biến cố làm sụt nước ở Năm 1, thôn ghi ngưỡng cảnh báo vào Thôn Chí để chủ động tích nước sớm khi gió khô trở lại.',
    counterEvidence: 'Với biến cố hoàn toàn mới chưa từng gặp (VD dịch bệnh mới ở Năm 2), Pre-mortem cũ không đủ — cần kết hợp quỹ đệm tổng quát.',
    worldHooks: {
      guidance: 'Công cụ Tiền kiểm 1 trang trong kế hoạch Trúc Cơ.',
      world: 'Lát cắt C (Thôn Khởi Nguyên): Ghi Thôn Chí theo sự kiện sụt giảm thực tế (không hard-code chu kỳ) và kích hoạt phòng ngừa sớm Năm 2.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-09',
    group: 'the-va-co',
    groupLabel: 'Thế và Cơ',
    title: 'Phân biệt Môi trường Thuận (Kind) vs Nghịch (Wicked)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng tương đối vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #80 (Kahneman & Klein 2009) + bổ sung thứ cấp Hogarth (2001).',
    corePrinciple: 'Trực giác kinh nghiệm chỉ đáng tin trong môi trường lặp lại có phản hồi nhanh, chính xác (Kind); ở môi trường nhiễu, trễ và biến đổi (Wicked), trực giác dễ tạo tự tin giả.',
    sources: [
      'Kahneman & Klein (2009), Conditions for Intuitive Expertise, Am. Psychol. (PR #80 B/C)',
      'Hogarth (2001), Educating Intuition (bổ sung thứ cấp)'
    ],
    limits: 'Phần lớn nghề thực tế là hỗn hợp cả hai ở cấp tiểu kỹ năng — cấm dán nhãn cứng cả ngành là Kind hay Wicked.',
    applicability: { decisionRouting: true },
    applicationMethod: 'Kiểm 2 câu: phản hồi có nhanh/đúng không và quy luật có ổn định không; nếu không → chuyển sang biên độ dự phòng (buffer) tổng quát & Nhật ký quyết định.',
    realExample: 'Trong Lát cắt C, quỹ dự phòng chung cứu được cả hạn hán lẫn dịch bệnh mới Năm 2 vì không đặt cược vào một kiểu biến cố duy nhất.',
    counterEvidence: 'Chuyên gia ghi chép phản hồi kỷ luật nhiều năm có thể xây trực giác hữu ích một phần trong miền bán-Wicked.',
    worldHooks: {
      guidance: 'PR #80 H2: Phân tách tiểu kỹ năng Kind (Chùy Luyện) vs Wicked (Decision Journal + Pre-mortem).',
      world: 'Lát cắt C: Cổng hasKnowledge("KU-09") giữ quỹ dự phòng đa dụng giải ngân cứu bất kỳ tài nguyên nào chạm đáy (nước, lương hoặc công cụ).'
    },
    contradicts: ['KU-05'],
    forIssue81: false
  },
  {
    id: 'KU-10',
    group: 'the-va-co',
    groupLabel: 'Thế và Cơ',
    title: 'Điểm Nghẽn Hệ Thống & Đòn Bẩy Nguồn Lực (Theory of Constraints)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng hỗ trợ một phần',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Trích dẫn thứ cấp: Goldratt & Cox (1984); Meadows (1999).',
    corePrinciple: 'Thông lượng của cả hệ thống bị giới hạn bởi đúng nút cổ chai hẹp nhất; tối ưu các khâu không phải nút cổ chai vừa tốn nguồn lực vừa không cải thiện kết quả chung.',
    sources: ['Goldratt & Cox (1984), The Goal / Theory of Constraints', 'Meadows (1999), Leverage Points'],
    limits: 'Khi nút cổ chai được tháo, điểm nghẽn lập tức dịch chuyển sang khâu khác; phải đo lại theo từng chu kỳ thay vì đóng cứng phân bổ.',
    applicability: { resourceAllocation: true, dynamicRebalance: true },
    applicationMethod: 'Mỗi chu kỳ xác định đúng tài nguyên có biên dự trữ thấp nhất so với rủi ro sắp tới, dồn nhân công linh hoạt vào đó và chấp nhận đánh đổi rõ ràng.',
    realExample: 'Khi mực nước giếng chạm đáy thì dồn công cho thủy lợi (tạm giảm công lò rèn); khi đệm nước đủ thì lập tức trả công về lương thực/công cụ.',
    counterEvidence: 'Cắt quá sâu khâu không phải cổ chai hiện tại sẽ biến chính khâu đó thành cổ chai chí mạng ở chu kỳ kế tiếp.',
    worldHooks: {
      guidance: 'Giúp người chơi chọn đúng 1–2 việc đòn bẩy thay vì làm đều 10 việc vụn.',
      world: 'Lát cắt C (Thôn Khởi Nguyên): Cổng hasKnowledge("KU-10") tính nút cổ chai động từng chu kỳ trong bước hòa giải 3 NPC.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-11',
    group: 'xa-hoi',
    groupLabel: 'Xã hội',
    title: 'Quản trị Tài nguyên Chung Đa Tầng (Ostrom Commons Governance)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng vững (nghiên cứu thực địa dài hạn)',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Trích dẫn thứ cấp: Elinor Ostrom (1990), Governing the Commons.',
    corePrinciple: 'Cộng đồng nhỏ tránh được Bi kịch Tài nguyên Chung mà không cần cưỡng chế độc tài khi có ranh giới rõ, luật phân chia theo điều kiện địa phương, giám sát minh bạch và cơ chế hòa giải lợi ích.',
    sources: ['Elinor Ostrom (1990), Governing the Commons (8 nguyên tắc thiết kế thực địa, giải Nobel 2009)'],
    limits: 'Khó giữ hiệu lực nếu cộng đồng mất minh bạch sổ kho chung, chênh lệch quyền lực quá lớn, hoặc cú sốc ngoại sinh vượt quá sức tự gánh.',
    applicability: { groupSize: 'small_community', sharedResources: true },
    applicationMethod: 'Ba bên công khai đề xuất riêng và mực kho chung, chốt hạn mức & nhượng bộ công khai theo nút cổ chai thay vì mạnh ai nấy kéo.',
    realExample: 'An (thủy lợi), Lâm (lương/hạt) và Đào (lò rèn) đưa ra 3 đề xuất mâu thuẫn nhau rồi hòa giải theo sổ kho chung, ghi rõ bên nào nhượng bộ bao nhiêu công.',
    counterEvidence: 'Khi có tác nhân trục lợi không chịu giám sát hoặc thiếu cơ chế hòa giải xung đột, quy ước tự quản nhanh chóng tan rã.',
    worldHooks: {
      guidance: 'Nền tảng cho hợp tác cộng đồng và phản biện ngang hàng Calibrated Peer Review.',
      world: 'Lát cắt C (Thôn Khởi Nguyên): Cổng commonsRuleActive (KU-11) thực sự hòa giải 3 đề xuất độc lập của An, Lâm và Đào.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-12',
    group: 'xa-hoi',
    groupLabel: 'Xã hội',
    title: 'Hỗ trợ Tự chủ Có Hiệu chuẩn & Chuyển giao Tác nhân',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng tương đối vững',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #80 (E26 van de Pol et al. 2010; Shulman 1986) + bổ sung thứ cấp Wood, Bruner & Ross (1976).',
    corePrinciple: 'Người dẫn dắt giỏi trao quyền tự sửa sai tương xứng với năng lực hiện tại — không làm hộ phần người học tự làm được, và nhắm phản hồi vào vật phẩm/quy trình để giữ thể diện.',
    sources: [
      'van de Pol, Volman & Beishuizen (2010), Scaffolding in Teacher–Student Interaction (PR #80 E26)',
      'Shulman (1986), Pedagogical Content Knowledge (PR #80 B/F)',
      'Wood, Bruner & Ross (1976), Scaffolding (bổ sung thứ cấp)'
    ],
    limits: 'Rút hỗ trợ quá sớm ở P0 gây bỏ cuộc; giữ hỗ trợ quá lâu ở P2 gây lệ thuộc tâm lý (parasocial / crutch dependency).',
    applicability: { phases: ['P1', 'P2', 'P3'], faceSavingContext: 'Vietnam/East-Asia' },
    applicationMethod: 'Phản hồi nhắm vào vị trí sai của bài/vật phẩm; chờ 1 nhịp cho người học tự sửa và bàn giao lượt tự làm độc lập khi đủ điều kiện.',
    realExample: 'Thợ rèn Đào giao học việc tự rèn trọn 1 mẻ theo Sổ Lò, chỉ gõ kiểm phôi khi ra lò.',
    counterEvidence: 'Trong tình huống an toàn nguy cấp (sức khỏe, rủi ro tổn hại thật), phải can thiệp trực tiếp ngay lập tức.',
    worldHooks: {
      guidance: 'PR #80: Chống làm hộ + Anti-Parasocial Guardrail + Rút giàn giáo Trục A.',
      world: 'Lát cắt A (chỉ dấu không nói hộ) & Lát cắt B (lượt học việc tự rèn kiểm định).'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-13',
    group: 'kien-tao',
    groupLabel: 'Kiến tạo',
    title: 'Ghi chép Quy trình Thực nghiệm & Vòng Lặp Cải tiến (PDCA)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Có bằng chứng tương đối vững (kỹ thuật & quản trị chất lượng)',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Trích dẫn thứ cấp: Shewhart (1939); Deming (1986).',
    corePrinciple: 'Tách biệt tri thức tay nghề khỏi trí nhớ cảm tính bằng sổ ghi tham số quy trình tối thiểu giúp phát hiện nguyên nhân gốc của phế phẩm và tái lập thành công ổn định.',
    sources: ['Shewhart (1939), Statistical Method from the Viewpoint of Quality Control', 'Deming (1986), Out of the Crisis'],
    limits: 'Nếu ghi chép quá rườm rà (> 1 phút/lượt), người làm thực tế sẽ bỏ ghi hoặc điền đối phó.',
    applicability: { craftAndEngineering: true, maxFieldsPerCycle: 4 },
    applicationMethod: 'Chỉ ghi 3–4 tham số vật lý quyết định nhất + 1 mã khuyết tật quan sát được; đối chiếu bảng để tránh lặp lại giả thuyết đã thất bại.',
    realExample: 'Sổ lò 4 cột của Thợ rèn Đào ghi lại cả mẻ thử sai (tăng gấp thép vẫn nứt) lẫn mẻ thành công (dầu ấm + ram vàng rơm).',
    counterEvidence: 'Đóng cứng quy trình chuẩn quá sớm có thể kìm hãm thử nghiệm vật liệu hoàn toàn mới nếu không tách ngân sách thử nghiệm.',
    worldHooks: {
      guidance: 'Nhật ký thực hành tối thiểu (< 30–60s) theo chuyên môn.',
      world: 'Lát cắt B (Thợ rèn Đào): Sổ lò thực nghiệm tự ghi nhận kết quả từng mẻ và trực tiếp ngăn lặp lại biến đã thử thất bại.'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-14',
    group: 'kien-tao',
    groupLabel: 'Kiến tạo',
    title: 'Nghịch lý Tự động hóa & Giữ Sàn Năng lực Con người',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 180, // Tri thức gắn AI/công cụ bắt buộc rà soát mỗi 180 ngày khớp TD-12!
    absorptionLevel: 4, // Đã hóa tri thật qua hasKnowledge('KU-14') trong Lát cắt A & B
    confidence: 'Có bằng chứng tương đối vững (kèm cảnh báo thiết kế quan sát)',
    readDepth: '[Trích dẫn thứ cấp]',
    readDepthNote: 'Kế thừa PR #80 (E33 Budzyń et al. 2025 — nghiên cứu quan sát không ngẫu nhiên) + bổ sung thứ cấp Bainbridge (1983).',
    corePrinciple: 'Phó thác toàn bộ khâu thực thi cho công cụ/AI có nguy cơ làm suy giảm kỹ năng chẩn đoán và kiểm lỗi của con người đúng vào lúc công cụ gặp ngoại lệ.',
    sources: [
      'Budzyń et al. (2025), Lancet Gastroenterology (PR #80 E33 — nghiên cứu quan sát đa trung tâm không ngẫu nhiên, 1.443 ca, tỷ lệ phát hiện u tuyến ADR giảm 28.4% → 22.4%; không khẳng định nhân quả tuyệt đối)',
      'Bainbridge (1983), Ironies of Automation, Automatica (bổ sung thứ cấp)'
    ],
    limits: 'Nghiên cứu thực địa AI mới ở dạng quan sát/ngắn hạn nên chưa kết luận nhân quả tuyệt đối; cấm dùng công cụ cực đoan lại làm mất năng suất thực tế.',
    applicability: { aiAndToolUse: true },
    applicationMethod: 'Duy trì định kỳ lượt thực hành rút công cụ / đổi vỏ tình huống 3 phút / kiểm định thủ công các điểm trọng yếu.',
    realExample: 'Khi học viên nộp lời giải mượt nhưng thiếu lập luận bước nối, Tạ Vân đổi vỏ bài rút mẫu; Đào vẫn tự gõ kiểm phôi thủ công trước xuất lò.',
    counterEvidence: 'Với công cụ tất định ổn định gần như tuyệt đối (như máy tính số học cơ bản), giữ kỹ năng thủ công không mang lại giá trị tương xứng.',
    worldHooks: {
      guidance: 'PR #80 H3 & LT-27: Keep-Human Verification Floor + Tự vấn 3 phút không AI.',
      world: 'Lát cắt A (VARIANT_NO_AI_DEFENSE) & Lát cắt B (cổng kiểm phôi thủ công trước cấp chứng nhận học việc).'
    },
    contradicts: [],
    forIssue81: false
  },
  {
    id: 'KU-15',
    group: 'van-hoa',
    groupLabel: 'Văn hóa',
    title: 'Tiết độ & Nhịp Bền (Dục tốc bất đạt ↔ Quy luật Sinh học)',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 3,
    confidence: 'Phân tầng: [Cảm hứng văn hóa] đối chiếu [Bằng chứng hỗ trợ về hồi phục]',
    readDepth: '[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]',
    readDepthNote: 'Tư tưởng cổ điển Á Đông là cảm hứng văn hóa, đối chiếu khoa học hồi phục tại KU-02.',
    corePrinciple: 'Tư tưởng cổ điển "Dục tốc bất đạt" và "Trương thỉ hữu độ" cung cấp ngôn ngữ văn hóa tự nhiên tương hợp với bằng chứng hiện đại về đường cong quá tải và hồi phục sinh học.',
    sources: ['Di sản tư tưởng Á Đông (cảm hứng văn hóa — KHÔNG dùng làm bằng chứng nhân quả khoa học)', 'Đối chiếu thực nghiệm tại KU-02 (Lim & Dinges 2010)'],
    limits: 'Triết lý cổ điển dễ bị hiểu sai thành thụ động/ngại khó nếu tách rời khỏi kỷ luật luyện tập có chủ đích.',
    applicability: { framingAndCulture: true, notSoleScientificProof: true },
    applicationMethod: 'Dùng ngôn ngữ tiết độ của Văn Đạo để diễn đạt giới hạn sinh học và nhịp nghỉ mà không lên lớp giảng đạo.',
    realExample: 'Người giữ đèn nhắc "Đêm nay cất bút trước. Khi dầu cạn, ép lửa chỉ làm cháy tim đèn" khi kích hoạt Ấn Dưỡng Thương 0A.',
    counterEvidence: 'Các giai đoạn nước rút ngắn có hồi phục chủ động sau đó vẫn hợp lý trong thực tế, miễn không kéo dài thành thiếu ngủ mạn tính.',
    worldHooks: {
      guidance: 'Bảo vệ bản sắc Văn Đạo khi triển khai Ấn Dưỡng Thương và Đèn Tĩnh Thất (#81).',
      world: 'Lát cắt A & B: Giữ chất Văn Đạo cho trạng thái nghỉ hồi phục thay vì thông báo y tế khô cứng.'
    },
    contradicts: [],
    forIssue81: true
  },
  {
    id: 'KU-16',
    group: 'van-hoa',
    groupLabel: 'Văn hóa',
    title: 'Thẩm mỹ Văn Đạo & Biên giới của Im lặng Sư phạm',
    version: '1.1.0',
    status: 'sandbox_verified',
    reviewTtlDays: 730,
    absorptionLevel: 4,
    confidence: 'Phân tầng: [Cảm hứng văn hóa LAP_DAO] hiệu chuẩn bằng [Bằng chứng tải nhận thức PR #80]',
    readDepth: '[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]',
    readDepthNote: 'Tư tưởng cốt lõi tại docs/LAP_DAO.md §6, hiệu chuẩn biên giới khoa học P0/P1+ bằng Kirschner, Sweller & Clark (2006) trong PR #80 H:14.',
    corePrinciple: '"Dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ" chỉ phát huy sức mạnh khi người học đã có đủ nền tảng (P1+); với người mới trắng nền (P0), im lặng gợi mở gây quá tải và phải nhường chỗ cho hướng dẫn sáng rõ.',
    sources: ['docs/LAP_DAO.md §6 (Tư tưởng Văn Đạo — cảm hứng/bản sắc)', 'Kirschner, Sweller & Clark (2006) qua PR #80 H:14 (hiệu chuẩn khoa học biên giới P0)'],
    limits: 'Áp dụng cứng nhắc "không nói rõ" ở Ngày 1 (P0) sẽ khiến người mới bỏ cuộc vì quá tải nhận thức.',
    applicability: { silenceOnlyFromPhase: 'P1', explicitRequiredAt: 'P0' },
    applicationMethod: 'Khóa cứng chế độ Im lặng sư phạm ở P0 (luôn bày mẫu tường minh trước); chỉ kích hoạt im lặng từ P1+ khi gặp sơ suất thao tác.',
    realExample: 'Ở Lát cắt A, Tạ Vân chỉ im lặng 2 nhịp kèm dấu đỏ sau khi học viên đã qua P0 và từng làm đúng dạng đó.',
    counterEvidence: 'Người học P1 đang lo âu cao có thể hiểu nhầm im lặng là lạnh nhạt nếu thiếu dấu hiệu trực quan chỉ đúng vị trí lỗi.',
    worldHooks: {
      guidance: 'Hòa giải hoàn toàn mâu thuẫn giữa Văn Đạo (LAP_DAO) và Hướng dẫn tường minh (PR #80).',
      world: 'Lát cắt A (Người Thầy): Cổng điều kiện cứng chặn im lặng ở P0 và chứng minh vượt trội so với nhánh đối chứng baseline_socratic.'
    },
    contradicts: ['KU-03'],
    forIssue81: false
  }
]);

export function getKnowledgeUnit(id) {
  return KNOWLEDGE_UNITS.find(u => u.id === id) || null;
}

export function validateKnowledgeUnit(unit) {
  const errors = [];
  if (!unit || typeof unit !== 'object' || Array.isArray(unit)) {
    return { ok: false, errors: ['Đơn vị tri thức không hợp lệ.'] };
  }

  const requiredStrings = [
    'id', 'group', 'title', 'version', 'status', 'confidence', 'readDepth',
    'corePrinciple', 'limits', 'applicationMethod', 'realExample', 'counterEvidence'
  ];
  for (const field of requiredStrings) {
    if (typeof unit[field] !== 'string' || !unit[field].trim()) {
      errors.push(`Thiếu hoặc rỗng trường bắt buộc: ${field}`);
    }
  }
  if (!VALID_GROUPS.includes(unit.group)) {
    errors.push(`Nhóm ngành không hợp lệ: ${unit.group}`);
  }
  if (typeof unit.version === 'string' && !/^\d+\.\d+\.\d+$/.test(unit.version)) {
    errors.push(`Phiên bản không đúng chuẩn semver (x.y.z): ${unit.version}`);
  }
  if (!VALID_READ_DEPTH_TAGS.includes(unit.readDepth)) {
    errors.push(`Nhãn độ sâu đọc phải thuộc 4 nhãn chuẩn: ${unit.readDepth}`);
  }
  if (!Number.isInteger(unit.reviewTtlDays) || unit.reviewTtlDays < 30 || unit.reviewTtlDays > 1095) {
    errors.push('reviewTtlDays phải là số nguyên trong khoảng 30..1095 ngày.');
  }
  if (!Array.isArray(unit.sources) || unit.sources.length === 0 || unit.sources.some(s => typeof s !== 'string' || !s.trim())) {
    errors.push('sources[] phải là mảng không rỗng gồm các chuỗi nguồn hợp lệ.');
  }
  if (!Number.isInteger(unit.absorptionLevel) || unit.absorptionLevel < 1 || unit.absorptionLevel > 4) {
    errors.push('absorptionLevel trong Kho Lõi phải là số nguyên từ 1..4 (Cấp 5 Sinh tri cấm nạp thẳng vào lõi).');
  }
  if (!unit.applicability || typeof unit.applicability !== 'object' || Array.isArray(unit.applicability)) {
    errors.push('applicability phải là object hợp lệ.');
  }
  if (!Array.isArray(unit.contradicts)) {
    errors.push('contradicts phải là mảng (có thể rỗng []).');
  }
  if (!unit.worldHooks || typeof unit.worldHooks.guidance !== 'string' || !unit.worldHooks.guidance.trim()
    || typeof unit.worldHooks.world !== 'string' || !unit.worldHooks.world.trim()) {
    errors.push('Thiếu hoặc rỗng worldHooks.guidance / worldHooks.world.');
  }

  const guard = enforceGovernanceGuards(unit, 'core_unit');
  if (!guard.ok) errors.push(...guard.violations);

  return { ok: errors.length === 0, errors };
}

export function detectContradictions(units = KNOWLEDGE_UNITS) {
  const byId = new Map(units.map(u => [u.id, u]));
  const seenPairs = new Set();
  const conflicts = [];

  for (const unit of units) {
    if (!Array.isArray(unit.contradicts)) continue;
    for (const targetId of unit.contradicts) {
      if (!byId.has(targetId) || targetId === unit.id) continue;
      const pair = [unit.id, targetId].sort();
      const key = pair.join('|');
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);

      const known = KNOWN_CONFLICT_RESOLUTIONS[key];
      if (known) {
        conflicts.push({ ...known, pair });
      } else {
        conflicts.push({
          id: `CONFLICT-DYNAMIC-${conflicts.length + 1}`,
          pair,
          condition: `Khai báo mâu thuẫn mới giữa ${pair[0]} và ${pair[1]}`,
          tension: `Hai đơn vị ${pair[0]} và ${pair[1]} có phạm vi xung đột chưa có luật phân xử.`,
          resolutionRule: 'CHƯA CÓ LUẬT PHÂN XỬ — Cần chuyên gia và Vương phê duyệt trước khi kích hoạt đồng thời.',
          status: 'unresolved_needs_rule'
        });
      }
    }
  }
  return conflicts;
}

export function proposeCandidateInsight(proposal) {
  if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) {
    return {
      accepted: false,
      status: 'rejected_by_governance_guard',
      blockedReasons: ['Phiếu ứng viên không hợp lệ.'],
      promotedToCore: false
    };
  }

  const {
    id = 'CAND-001',
    origin = 'world_simulation_anomaly',
    summary = '',
    targetSystem = 'world_mechanic_draft',
    evidenceSource = 'isolated_simulation_only'
  } = proposal;

  const guard = enforceGovernanceGuards(proposal, 'proposal');
  const blockedReasons = [...guard.violations];

  if (typeof summary !== 'string' || !summary.trim()) {
    blockedReasons.push('Thiếu hoặc sai kiểu nội dung nhận định ứng viên (summary phải là chuỗi không rỗng).');
  }

  if (blockedReasons.length > 0) {
    return {
      accepted: false,
      status: 'rejected_by_governance_guard',
      blockedReasons,
      promotedToCore: false
    };
  }

  return {
    accepted: true,
    status: 'candidate_pending_human_review',
    promotedToCore: false,
    ticket: {
      id: String(id),
      origin: String(origin),
      summary: summary.trim(),
      targetSystem: String(targetSystem),
      evidenceSource: String(evidenceSource),
      evidenceTier: EVIDENCE_TIER,
      requiresHumanApproval: true,
      rollbackSupported: true
    }
  };
}

export function auditCoreKnowledgeBase() {
  const unitReports = KNOWLEDGE_UNITS.map(u => ({ id: u.id, ...validateKnowledgeUnit(u) }));
  const groups = {};
  for (const u of KNOWLEDGE_UNITS) {
    groups[u.group] = (groups[u.group] || 0) + 1;
  }
  return {
    version: KB_VERSION,
    evidenceTier: EVIDENCE_TIER,
    totalUnits: KNOWLEDGE_UNITS.length,
    groupCounts: groups,
    allValid: unitReports.every(r => r.ok),
    invalidUnits: unitReports.filter(r => !r.ok),
    contradictions: detectContradictions(KNOWLEDGE_UNITS),
    issue81Units: KNOWLEDGE_UNITS.filter(u => u.forIssue81).map(u => u.id)
  };
}
