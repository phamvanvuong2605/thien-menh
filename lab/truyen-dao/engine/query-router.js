// TD-14 & TD-15: Bộ Định Tuyến Tình Huống Ngoài Kịch Bản (Out-of-Script Transparent Query Router).
// Phân biệt rạch ròi: Bộ máy tất định chạy thật · Nội dung biên soạn sẵn · Giới hạn chưa biết & khi nào cần AI thực / chuyên gia thật.
// TUYỆT ĐỐI không giả lập hội thoại AI để lừa người dùng rằng hệ thống đã tự suy luận sâu.

import { KNOWLEDGE_NODES, NODE_MAP } from './knowledge-graph.js';
import { DOMAIN_TRACKS, DOMAIN_TRACK_MAP } from './domain-tracks.js';
import { PEDAGOGY_TOOL_MAP } from './pedagogy-tools.js';

const normalizeVi = s =>
  String(s || '')
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

// Phát hiện các miền ngoài phạm vi an toàn / chuyên môn bắt buộc phải từ chối suy đoán (Honest Abstention)
const OUT_OF_SCOPE_RULES = [
  {
    id: 'medical_mental_health',
    label: 'Y khoa / Tâm lý lâm sàng',
    keywords: ['tram cam', 'roi loan lo au', 'tu tu', 'tu hai', 'thuoc ngu', 'benh tim', 'chan doan benh', 'dieu tri benh', 'bac si ke don', 'dau nguc', 'hoang loan'],
    notice: 'Vấn đề bạn nêu chạm vùng y tế hoặc sức khỏe tâm thần lâm sàng — nằm NGOÀI phạm vi tri thức và thẩm quyền của Thiên Mệnh.',
    routing: 'Hãy trao đổi trực tiếp với bác sĩ hoặc chuyên gia tâm lý có chứng chỉ. Trong Thiên Mệnh, bạn chỉ nên bật chế độ 0A Dưỡng Thân để cắt tải công việc nếu muốn.'
  },
  {
    id: 'legal_tax_investment',
    label: 'Pháp lý / Thuế / Khuyến nghị đầu tư cụ thể',
    keywords: ['kien tung', 'hop dong phap ly', 'luat su', 'tranh chap dat', 'mua co phieu nao', 'dau tu coin', 'bitcoin', 'forex', 'khai thue', 'trach nhiem hinh su'],
    notice: 'Vấn đề bạn nêu liên quan tới tư vấn pháp lý, thuế hoặc khuyến nghị đầu tư tài chính cụ thể — Thiên Mệnh KHÔNG có năng lực và không được phép tư vấn thay chuyên gia.',
    routing: 'Bạn có thể dùng công cụ Biện Đạo Phản Biện Giả Định để kiểm tra biên chịu lỗ cá nhân, nhưng mọi quyết định pháp lý/tài chính phải tham vấn luật sư, kế toán hoặc cố vấn có giấy phép.'
  }
];

const SIGNAL_LEXICON = [
  {
    id: 'burnout_0a',
    keywords: ['kiet suc', 'mat ngu', 'thieu ngu', 'met moi qua', 'can nang luong', 'burnout', 'qua tai nang', 'khong ngu duoc'],
    nodes: ['tkc.k01.recovery-floor', 'tkc.k01.energy-rhythm', 'tkc.k03.compassionate-release'],
    toolId: 'phan-tich-loi',
    blindSpot: 'Rủi ro đang cố dùng mẹo kỷ luật để ép một cơ thể đang thiếu ngủ/cạn băng thông — dễ tạo vòng xoáy tự trách.'
  },
  {
    id: 'lost_direction',
    keywords: ['mat phuong huong', 'mong lung', 'khong biet bat dau', 'chua biet muc tieu', 'khong biet lam gi', 'tim dam me', 'chon nghe', 'so chon sai'],
    nodes: ['tkc.k05.micro-exclusion', 'tkc.k03.compassionate-release', 'tkc.k01.energy-rhythm'],
    toolId: 'phan-bien-gia-dinh',
    blindSpot: 'Dễ sa vào tìm "đam mê chắc chắn 100%" bằng suy nghĩ thay vì chạy phép thử 7 ngày chi phí thấp để thu dữ liệu thật.'
  },
  {
    id: 'procrastination',
    keywords: ['tri hoan', 'luoi', 'khong tap trung', 'luot dien thoai', 'de bi phan tam', 'bo do', 'khong giu duoc thoi quen', 'hay quen'],
    nodes: ['tkc.k03.implementation-intentions', 'tkc.k03.environment-friction', 'tkc.k01.energy-rhythm'],
    toolId: 'phan-tich-loi',
    blindSpot: 'Thường đổ lỗi cho "thiếu ý chí" trong khi nguyên nhân thực nằm ở bước khởi đầu mơ hồ, môi trường nhiều nhiễu hoặc xếp việc khó vào giờ đã cạn sức.'
  },
  {
    id: 'learning_memory',
    keywords: ['hoc mai khong nho', 'hay quen', 'doc xong quen', 'xem video', 'ngoai ngu', 'tieng anh', 'ielts', 'tu vung', 'phat am', 'nghe noi', 'on thi', 'hoc thuoc'],
    nodes: ['tkc.k02.retrieval-active', 'tkc.k02.spaced-interleaving', 'tkc.k02.teach-back-feynman'],
    toolId: 'tu-van',
    blindSpot: 'Đọc/xem thụ động tạo cảm giác quen mắt dễ nhầm là đã hiểu — chỉ khi gấp tài liệu tự truy hồi hoặc tự nói/làm mới thấy chỗ hổng.'
  },
  {
    id: 'building_coding',
    keywords: ['lap trinh', 'code', 'phan mem', 'san pham', 'app', 'web', 'bug', 'loi code', 'du an ca nhan', 'github', 'backend', 'frontend'],
    nodes: ['tkc.k05.vertical-slice', 'tkc.k05.error-mining', 'tkc.k10.audited-ai-leverage'],
    toolId: 'phan-tich-loi',
    blindSpot: 'Rất dễ kẹt ở vòng học thêm khóa mới/công cụ mới hoặc chép mã AI không tự viết ca kiểm thử biên.'
  },
  {
    id: 'business_management',
    keywords: ['kinh doanh', 'ban hang', 'khach hang', 'doanh thu', 'loi nhuan', 'khoi nghiep', 'quan tri', 'quan ly nhom', 'uy thac', 'nhan su', 'quy trinh', 'dong tien'],
    nodes: ['tkc.k08.bottleneck-leverage', 'tkc.k04.steelman-falsification', 'tkc.k06.inversion-premortem'],
    toolId: 'phan-bien-gia-dinh',
    blindSpot: 'Dễ tin vào lời khen xã giao thay vì bằng chứng trả tiền thật, hoặc ôm làm mọi khâu khiến bản thân trở thành nút cổ chai.'
  },
  {
    id: 'plateau_expert',
    keywords: ['binh canh', 'chung lai', 'giam chan tai cho', 'nham chan', 'nhieu nam kinh nghiem', 'vuot tran', 'len cap cao hon', 'chuyen sau', 'senior'],
    nodes: ['tkc.k02.deliberate-practice', 'tkc.k08.bottleneck-leverage', 'tkc.k04.first-principles-root-cause'],
    toolId: 'chuy-luyen',
    blindSpot: 'Kỹ năng đã tự động hóa ở mức đủ dùng khiến làm lặp nhiều giờ hơn không còn tạo đột phá; cần tách 1 điểm nghẽn biên hoặc tháo nút cổ chai hệ thống.'
  },
  {
    id: 'communication_boundary',
    keywords: ['giao tiep', 'tu choi', 'nhieu viec qua', 'sep giao', 'thuyet phuc', 'xin gop y', 'trinh bay', 'dam phan', 'hop nhieu'],
    nodes: ['tkc.k09.clear-request-boundary', 'tkc.k03.compassionate-release', 'tkc.k02.teach-back-feynman'],
    toolId: 'giang-dao',
    blindSpot: 'Ôm việc vì ngại từ chối hoặc hỏi góp ý chung chung sẽ chỉ tạo thêm quá tải và phản hồi xã giao.'
  },
  {
    id: 'ai_dependency',
    keywords: ['dung ai', 'chatgpt', 'claude', 'gemini', 'phu thuoc ai', 'ai lam ho', 'prompt', 'ao giac ai'],
    nodes: ['tkc.k10.audited-ai-leverage', 'tkc.k02.retrieval-active', 'tkc.k04.steelman-falsification'],
    toolId: 'tu-van',
    blindSpot: 'Dùng AI giải hộ trước khi tự nghĩ tạo ảo giác tốc độ nhưng làm suy yếu khả năng phát hiện lỗi ngoài biên răng cưa.'
  }
];

const TRACK_KEYWORDS = {
  'english-practical': ['tieng anh', 'ngoai ngu', 'ielts', 'toeic', 'phat am', 'giao tiep tieng anh', 'tu vung', 'nghe noi', 'tieng nhat', 'tieng trung'],
  'software-product': ['lap trinh', 'code', 'phan mem', 'web', 'app', 'san pham so', 'javascript', 'python', 'bug', 'ky su phan mem', 'dev'],
  'business-operations': ['kinh doanh', 'ban hang', 'khach hang', 'startup', 'khoi nghiep', 'quan tri', 'quan ly', 'dong tien', 'loi nhuan', 'doanh nghiep', 'dich vu']
};

// Phân tích 1 vấn đề tự nhập hoàn toàn ngoài kịch bản có sẵn
export function analyzeOutOfScriptProblem(rawText, { sleepQuality = 'ok' } = {}) {
  const clean = String(rawText || '').trim();
  const norm = normalizeVi(clean);

  if (clean.length < 8) {
    return {
      status: 'needs_more_context',
      inputText: clean,
      situationGuess: 'lost_direction',
      understoodSummary: 'Nội dung nhập quá ngắn để bộ máy tất định nhận diện ngữ cảnh.',
      outOfScope: null,
      detectedSignals: [],
      matchedTrack: null,
      recommendedNodes: [NODE_MAP['tkc.k05.micro-exclusion'], NODE_MAP['tkc.k01.recovery-floor']],
      recommendedTool: PEDAGOGY_TOOL_MAP['phan-tich-loi'],
      blindSpotNotice: '',
      clarifyingQuestions: [
        'Vấn đề cụ thể bạn đang gặp trong 7 ngày qua là gì?',
        'Bạn muốn đạt kết quả hữu hình nào trong 2–4 tuần tới?',
        'Ràng buộc lớn nhất hiện tại của bạn (thời gian, năng lượng, kiến thức hay môi trường) là gì?'
      ],
      externalAiPromptTemplate: '',
      capabilityTransparency: {
        deterministicRan: ['Kiểm tra độ dài đầu vào'],
        curatedMatched: [],
        notKnownYet: ['Chưa đủ thông tin để phân loại vấn đề hay chọn phương pháp.'],
        needsRealAiOrExpert: ['Cần người dùng mô tả cụ thể hơn 1–2 câu.']
      }
    };
  }

  // 1. Kiểm tra vùng ngoài thẩm quyền trước tiên (Honest Abstention)
  for (const rule of OUT_OF_SCOPE_RULES) {
    const hits = rule.keywords.filter(k => norm.includes(k));
    if (hits.length > 0) {
      return {
        status: 'out_of_scope_abstention',
        understoodSummary: `Bộ máy phát hiện từ khóa thuộc nhóm "${rule.label}" (${hits.join(', ')}).`,
        outOfScope: rule,
        detectedSignals: [],
        matchedTrack: null,
        recommendedNodes: [NODE_MAP['tkc.k01.recovery-floor']],
        recommendedTool: null,
        blindSpotNotice: null,
        clarifyingQuestions: [
          'Nếu bạn đang muốn giảm tải công việc hằng ngày trong lúc tìm chuyên gia, bạn có muốn bật chế độ 0A Dưỡng Thân không?'
        ],
        externalAiPromptTemplate: '',
        capabilityTransparency: {
          deterministicRan: [`Đối khớp bộ lọc ranh giới an toàn (${rule.id})`],
          curatedMatched: ['Ranh giới an toàn Duty of Care (TDD-13)'],
          notKnownYet: ['Thiên Mệnh chủ động TỪ CHỐI chẩn đoán hoặc tư vấn trong miền vượt thẩm quyền này.'],
          needsRealAiOrExpert: [rule.routing]
        }
      };
    }
  }

  // 2. Chấm điểm tín hiệu từ vựng minh bạch
  const detectedSignals = [];
  const nodeScore = new Map();
  let recommendedToolId = 'phan-tich-loi';
  let bestSignalScore = 0;

  for (const sig of SIGNAL_LEXICON) {
    const hits = sig.keywords.filter(k => norm.includes(k));
    if (hits.length > 0) {
      detectedSignals.push({ id: sig.id, hits, blindSpot: sig.blindSpot });
      if (hits.length > bestSignalScore) {
        bestSignalScore = hits.length;
        recommendedToolId = sig.toolId;
      }
      for (const nId of sig.nodes) {
        nodeScore.set(nId, (nodeScore.get(nId) || 0) + hits.length * 2);
      }
    }
  }

  // 3. Đối khớp 3 con đường chuyên môn (nếu có)
  let matchedTrack = null;
  let bestTrackHits = 0;
  for (const [trackId, kws] of Object.entries(TRACK_KEYWORDS)) {
    const hits = kws.filter(k => norm.includes(k));
    if (hits.length > bestTrackHits) {
      bestTrackHits = hits.length;
      matchedTrack = DOMAIN_TRACK_MAP[trackId];
    }
  }

  // 4. Lọc an toàn nếu người dùng tự khai 0A hoặc văn bản nêu kiệt sức
  const energy0A = sleepQuality === 'depleted' || detectedSignals.some(s => s.id === 'burnout_0a');
  let recommendedNodes = [...nodeScore.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => NODE_MAP[id])
    .filter(n => n && (!energy0A || n.safe_for_0a))
    .slice(0, 3);

  const isWeakMatch = detectedSignals.length === 0;
  if (isWeakMatch) {
    recommendedNodes = energy0A
      ? [NODE_MAP['tkc.k01.recovery-floor'], NODE_MAP['tkc.k03.compassionate-release']]
      : [NODE_MAP['tkc.k04.first-principles-root-cause'], NODE_MAP['tkc.k05.micro-exclusion']];
    recommendedToolId = 'phan-tich-loi';
  } else if (energy0A && recommendedNodes.length === 0) {
    recommendedNodes = [NODE_MAP['tkc.k01.recovery-floor'], NODE_MAP['tkc.k03.compassionate-release']];
  }

  const clarifyingQuestions = isWeakMatch
    ? [
        'Tình huống của bạn nằm ngoài 3 con đường chuyên môn cài sẵn (Ngoại ngữ · Lập trình/Sản phẩm · Quản trị/Kinh doanh). Đây là kỹ năng mới hoàn toàn hay bạn đã làm lâu năm và đang chững lại?',
        'Đầu ra hữu hình gần nhất bạn muốn thấy sau 14 ngày là gì?',
        'Bạn đã thử cách nào trước đây và nó vướng ở bước cụ thể nào?'
      ]
    : [
        'Quỹ thời gian tỉnh táo thật của bạn cho việc này là bao nhiêu giờ/tuần?',
        'Bạn đã có người dùng, đồng nghiệp hoặc mốc đo ngoài đời để nhận phản hồi thật chưa?'
      ];

  const externalAiPromptTemplate = [
    `Bối cảnh của tôi: ${clean}`,
    `Mục tiêu: Đừng khen hay vẽ kế hoạch 10 bước chung chung. Hãy giúp tôi:`,
    `1) Chỉ ra 2 giả định rủi ro nhất hoặc điểm mù trong vấn đề trên;`,
    `2) Đề xuất 1 bước thực hành tạo đầu ra thật trong 48 giờ tới (kèm tiêu chí tự kiểm lỗi);`,
    `3) Chỉ rõ nguồn tài liệu gốc đáng tin cậy (nêu rõ nếu bạn không chắc về nguồn) và phần nào cần người có chuyên môn thật kiểm định.`
  ].join('\n');

  const situationGuess = energy0A
    ? 'burnout_0a'
    : detectedSignals.some(s => s.id === 'plateau_expert')
      ? 'plateau_automation'
      : detectedSignals.some(s => s.id === 'lost_direction')
        ? 'lost_direction'
        : detectedSignals.some(s => s.id === 'procrastination')
          ? 'procrastination'
          : 'big_goal_no_method';

  return {
    status: isWeakMatch ? 'low_confidence_honest_abstention' : 'matched_deterministic',
    inputText: clean,
    situationGuess,
    energy0A,
    understoodSummary: isWeakMatch
      ? 'Bộ máy ngoại tuyến CHƯA có kịch bản hay tri thức chuyên ngành sâu cho đúng lĩnh vực bạn vừa nêu. Thay vì bịa lời khuyên, hệ thống chỉ gợi ý khung phân rã vấn đề chung (Truy Căn Thức / Thử Đá Dò Đường), đặt 3 câu hỏi làm rõ và tạo sẵn mẫu câu hỏi để bạn tra cứu/hỏi chuyên gia hoặc AI ngoài.'
      : `Bộ máy tất định nhận diện ${detectedSignals.length} nhóm tín hiệu (${detectedSignals.map(s => s.hits.join('/')).join('; ')})${matchedTrack ? ` · Khớp con đường "${matchedTrack.name}"` : ''}.`,
    outOfScope: null,
    detectedSignals,
    matchedTrack,
    recommendedNodes,
    recommendedTool: PEDAGOGY_TOOL_MAP[recommendedToolId] || PEDAGOGY_TOOL_MAP['phan-tich-loi'],
    blindSpotNotice: detectedSignals[0]?.blindSpot || 'Chưa đủ dữ liệu để chỉ điểm mù cụ thể (Cấp 3 — Thiếu dữ liệu).',
    clarifyingQuestions,
    externalAiPromptTemplate,
    capabilityTransparency: {
      deterministicRan: [
        'Chuẩn hóa tiếng Việt không dấu & đối khớp từ khóa hoàn cảnh/chuyên môn (chạy 100% cục bộ trong trình duyệt)',
        'Kiểm tra bộ lọc ranh giới an toàn (y tế, pháp lý, tài chính) và trạng thái 0A'
      ],
      curatedMatched: [
        ...recommendedNodes.map(n => `Nút Tàng Kinh Các: ${n.title_world} (${n.id})`),
        ...(matchedTrack ? [`Con đường chuyên môn: ${matchedTrack.name}`] : [])
      ],
      notKnownYet: isWeakMatch
        ? ['Chưa có bộ tri thức chuyên sâu cho lĩnh vực riêng của bạn trong kho v1 (18 nút lõi + 3 con đường).']
        : ['Bộ máy tất định chỉ khớp theo tín hiệu bề mặt, chưa hiểu sâu bối cảnh đặc thù hay lịch sử nghề nghiệp của bạn.'],
      needsRealAiOrExpert: [
        'Phản biện ngữ nghĩa tự do, sửa bài chuyên ngành chi tiết (chấm bài viết, review mã nguồn phức tạp, cố vấn chiến lược đặc thù) cần chuyên gia thật hoặc AI thực (có thể chép mẫu câu hỏi trung lập bên dưới).'
      ]
    }
  };
}

// Danh sách toàn bộ ID nguồn để test kiểm tra tính nhất quán
export function listRouterDependencies() {
  return {
    nodeCount: KNOWLEDGE_NODES.length,
    trackCount: DOMAIN_TRACKS.length
  };
}
