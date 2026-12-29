// TD-14: Năm Công Cụ Truyền Thụ Tương Tác Thật (Tự Vấn · Giảng Đạo · Chùy Luyện · Phân Tích Lỗi · Phản Biện Giả Định).
// Minh bạch tuyệt đối: chỉ chạy kiểm tra cấu trúc tất định (deterministic) — KHÔNG giả lập trí tuệ AI chấm chuyên môn.

const normalizeVi = s =>
  String(s || '')
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

function tokenizeMeaningful(text) {
  const clean = normalizeVi(text)
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim();
  if (!clean) return [];
  return clean.split(/\s+/).filter(w => w.length >= 2);
}

function uniqueWordCount(text) {
  return new Set(tokenizeMeaningful(text)).size;
}

const VAGUE_MARKERS = ['chung chung', 'nhieu thu', 'cai nay', 'co gang', 'tot hon', 'nhanh hon', 'gioi hon', 'abc', 'test', 'asdf'];
const CAUSAL_MARKERS = ['vi ', 'boi vi', 'do ', 'nen ', 'dan toi', 'khien ', 'neu ', 'thi ', 'khi ', 'nguyen nhan', 'he qua', 'bang chung', 'so lieu', 'vi du'];
const JARGON_HINTS = ['toi uu hoa', 'synergy', 'chuyen doi so', 'dot pha', 'ecosystem', 'scalable', 'framework', 'mindset', 'ai hoa', 'da chieu'];

export const PEDAGOGY_TOOLS = Object.freeze([
  {
    id: 'tu-van',
    name: 'Tự Vấn Kiếm',
    subtitle: 'Truy hồi chủ động & Tự giải thích không nhìn tài liệu',
    linkedNodeId: 'tkc.k02.retrieval-active',
    whenToUse: 'Ngay sau khi học 15–20 phút hoặc trước buổi luyện tiếp theo để lộ chỗ trống hiểu biết thật.',
    fields: [
      { id: 'topic', label: 'Chủ đề / nguyên lý bạn vừa học (gắn vào mục tiêu thật)', placeholder: 'VD: Cách tách logic ra khỏi DOM hoặc cấu trúc câu điều kiện loại 2', required: true },
      { id: 'recalledCore', label: 'Gấp tài liệu lại — tự viết nguyên lý cốt lõi bằng lời của bạn', type: 'textarea', placeholder: 'Giải thích cơ chế hoạt động vì sao nó đúng, không chép sách...', required: true },
      { id: 'selfExample', label: 'Tự đặt 1 ví dụ áp dụng vào đúng công việc/bài toán thật của bạn hôm nay', type: 'textarea', placeholder: 'VD: Áp vào hàm tính tồn kho hiện tại thì...', required: true },
      { id: 'gapFound', label: 'Sau khi mở lại tài liệu so sánh — bạn phát hiện hổng/nhầm chỗ nào?', type: 'textarea', placeholder: 'VD: Quên mất trường hợp đầu vào rỗng gây lỗi chia cho 0...', required: true }
    ]
  },
  {
    id: 'giang-dao',
    name: 'Giảng Đạo Thuật',
    subtitle: 'Giải thích bình dị (<=150 chữ) & Bắt giả định ngầm / thuật ngữ rỗng',
    linkedNodeId: 'tkc.k02.teach-back-feynman',
    whenToUse: 'Khi bạn tưởng mình đã hiểu rõ 1 khái niệm hoặc chuẩn bị trình bày/hướng dẫn lại cho người khác.',
    fields: [
      { id: 'concept', label: 'Khái niệm / quyết định bạn muốn giảng lại', placeholder: 'VD: Biên lãi đóng góp (Contribution Margin) hoặc Hiệu ứng giãn cách', required: true },
      { id: 'audience', label: 'Người nghe giả định (người mới, đồng nghiệp khác mảng, khách hàng)', placeholder: 'VD: Chủ tiệm tạp hóa chưa từng học tài chính', required: true },
      { id: 'plainExplanation', label: 'Giải thích bằng lời bình dị trong <= 150 chữ (tránh thuật ngữ chưa giải nghĩa)', type: 'textarea', placeholder: 'Viết như đang nói trực tiếp với họ, có ít nhất 1 ví dụ cụ thể...', required: true },
      { id: 'breakCondition', label: 'Nếu thiếu 1 điều kiện nào thì nguyên lý/cách làm này sẽ gãy?', type: 'textarea', placeholder: 'VD: Nếu bỏ quên chi phí hàng hỏng/hoàn trả thì con số lãi gộp sẽ ảo...', required: true }
    ]
  },
  {
    id: 'chuy-luyen',
    name: 'Xưởng Chùy Luyện',
    subtitle: 'Tách 1 tiểu kỹ năng nghẽn + thiết kế bài rèn 20 phút có thước đo lỗi',
    linkedNodeId: 'tkc.k02.deliberate-practice',
    whenToUse: 'Khi kỹ năng chững lại ở mức quen tay (bình cảnh) hoặc luyện hoài không thấy sắc hơn.',
    fields: [
      { id: 'narrowBottleneck', label: 'Đúng 1 tiểu kỹ năng hẹp là điểm nghẽn hiện tại (cấm ghi chung chung)', placeholder: 'VD: Hay nuốt âm cuối /s, t, ed/ khi nói câu nhanh; hoặc viết câu truy vấn SQL chậm ở bảng >100k dòng', required: true },
      { id: 'errorMetric', label: 'Thước đo đếm lỗi khách quan trong 20 phút luyện', placeholder: 'VD: Số lần nuốt âm trên đoạn ghi âm 90 giây; hoặc số ca test biên chạy fail', required: true },
      { id: 'drillDesign', label: 'Bài tập 20 phút ở rìa vùng khó bạn sẽ làm ngay buổi tới', type: 'textarea', placeholder: 'Mô tả thao tác cụ thể + nguồn phản hồi ngoài (test / ghi âm / đồng nghiệp)...', required: true },
      { id: 'ifPlateau', label: 'Nếu sau 3 buổi tỷ lệ lỗi không giảm, bạn sẽ đổi điều gì?', type: 'textarea', placeholder: 'VD: Hạ tốc độ xuống 75% hoặc nhờ 1 người có kinh nghiệm nghe/review trực tiếp...', required: true }
    ]
  },
  {
    id: 'phan-tich-loi',
    name: 'Khám Mạch Phân Tích Lỗi',
    subtitle: 'Giải phẫu 1 thất bại / bug / lần vỡ nhịp thành 4 gốc & 1 biện pháp chặn lặp',
    linkedNodeId: 'tkc.k05.error-mining',
    whenToUse: 'Ngay sau khi gặp bug, nói vấp, chốt trượt khách, hoặc lỡ cam kết tuần.',
    fields: [
      { id: 'incident', label: 'Sự kiện lỗi thực tế vừa xảy ra (chỉ ghi sự kiện, không tự trách)', type: 'textarea', placeholder: 'VD: Triển khai bản sửa nhưng làm hỏng màn hình di động; hoặc bỏ học 3 tối liền', required: true },
      {
        id: 'rootType',
        label: 'Phân loại gốc lỗi chính',
        type: 'select',
        options: [
          { value: 'slip', label: '1. Trượt tay / Quên bước (đã biết làm nhưng vội/xao nhãng)' },
          { value: 'knowledge_gap', label: '2. Thiếu kiến thức nền / Sai mô hình tinh thần' },
          { value: 'wrong_assumption', label: '3. Giả định sai về bối cảnh / người dùng / thời gian' },
          { value: 'resource_constraint', label: '4. Ràng buộc nguồn lực thực (thiếu ngủ, ca kíp, quá tải, thiếu công cụ)' }
        ],
        required: true
      },
      { id: 'evidenceWhy', label: 'Bằng chứng nào cho thấy đúng là gốc lỗi này (không phải đoán)?', type: 'textarea', placeholder: 'VD: Xem log thấy hàm chạy đúng khi có mạng nhưng không xử lý timeout...', required: true },
      { id: 'countermeasure', label: '1 quy tắc / checklist / thay đổi cụ thể để chặn lặp ở buổi kế tiếp', type: 'textarea', placeholder: 'VD: Thêm 1 test giả lập timeout trước khi đẩy code; hoặc dời buổi học sang 7h sáng', required: true }
    ]
  },
  {
    id: 'phan-bien-gia-dinh',
    name: 'Biện Đạo Phản Biện Giả Định',
    subtitle: 'Tiền nghiệm thất bại (Pre-mortem) & Đặt phép thử bác bỏ trước khi tốn nhiều tháng',
    linkedNodeId: 'tkc.k04.steelman-falsification',
    whenToUse: 'Trước khi cam kết 1 kế hoạch dài hạn, đổi hướng nghề, mua khóa học lớn hoặc tung sản phẩm.',
    fields: [
      { id: 'planOrBelief', label: 'Kế hoạch hoặc niềm tin cốt lõi bạn đang định dồn sức vào', type: 'textarea', placeholder: 'VD: Bỏ 3 tháng xây app quản lý chi tiêu vì tin nhiều sinh viên sẽ trả phí 50k/tháng', required: true },
      { id: 'riskiestAssumption', label: 'Giả định nào nếu SAI sẽ làm toàn bộ kế hoạch đổ vỡ ngay?', type: 'textarea', placeholder: 'VD: Sinh viên sẵn sàng trả tiền thay vì dùng app miễn phí hoặc Excel', required: true },
      { id: 'steelmanFailure', label: 'Đứng phía đối lập mạnh nhất: giả sử 3 tháng nữa thất bại, nguyên nhân số 1 là gì?', type: 'textarea', placeholder: 'Viết lý lẽ sắc bén nhất phản bác chính kế hoạch của bạn...', required: true },
      { id: 'falsificationTest', label: 'Phép thử rẻ nhất trong 7–14 ngày + điều kiện định lượng để bác bỏ/dừng lỗ', type: 'textarea', placeholder: 'VD: Hỏi 10 sinh viên xem 30 ngày qua họ có trả tiền cho app tương tự không; nếu <2 người đồng ý đặt trước thì đổi hướng', required: true }
    ]
  }
]);

export const PEDAGOGY_TOOL_MAP = Object.freeze(Object.fromEntries(PEDAGOGY_TOOLS.map(t => [t.id, t])));

// Chạy thẩm định cấu trúc tất định (minh bạch giới hạn: KHÔNG giả vờ AI đọc hiểu ngữ nghĩa chuyên sâu)
export function runPedagogyTool(toolId, input = {}) {
  const tool = PEDAGOGY_TOOL_MAP[toolId];
  if (!tool) throw new Error(`Không tìm thấy công cụ truyền thụ: ${toolId}`);

  const findings = [];
  const warnings = [];
  let readiness = 'actionable';
  let nextActionForRealGoal = '';
  let fallbackIfStuck = '';
  const normAll = normalizeVi(Object.values(input).join(' '));

  // Kiểm tra đầy đủ & chống chuỗi quá ngắn/chung chung
  for (const f of tool.fields) {
    const val = String(input[f.id] || '').trim();
    if (f.required && !val) {
      return {
        ok: false,
        error: `Vui lòng điền mục "${f.label}" trước khi chạy phân tích.`
      };
    }
    if (f.type === 'textarea' && uniqueWordCount(val) < 5) {
      warnings.push(`Mục "${f.label}" còn quá ngắn (<5 từ có nghĩa) — khó đủ cụ thể để hành động ngoài đời.`);
    }
  }

  if (VAGUE_MARKERS.some(m => normAll.includes(m))) {
    warnings.push('Phát hiện từ ngữ khá chung chung (VD: "tốt hơn", "giỏi hơn", "nhiều thứ"). Hãy thay bằng 1 hành động hoặc con số đo được.');
  }

  if (toolId === 'tu-van') {
    const hasCausal = CAUSAL_MARKERS.some(m => normalizeVi(input.recalledCore).includes(m));
    if (hasCausal) {
      findings.push('Bản tự gợi nhớ có dấu hiệu liên kết nhân quả (vì sao / nếu–thì), tốt hơn chép định nghĩa suông.');
    } else {
      warnings.push('Bản gợi nhớ chưa nêu rõ cơ chế "vì sao nó hoạt động" — hãy thêm 1 câu nhân quả để tránh học vẹt.');
    }
    findings.push(`Lỗ hổng tự nhận diện: "${String(input.gapFound).trim()}" → đưa thẳng mục này vào đầu buổi ôn sau 24 giờ.`);
    nextActionForRealGoal = `Áp dụng ngay ví dụ "${String(input.selfExample).trim().slice(0, 120)}" vào công việc thật hôm nay, rồi tự truy hồi lại chỗ hổng sau 24 giờ không nhìn sách.`;
    fallbackIfStuck = 'Nếu sau 24 giờ vẫn tắc ở đúng chỗ hổng đó, xem lại 1 ví dụ giải mẫu (worked example) rồi thu nhỏ phạm vi còn 1/3.';
  } else if (toolId === 'giang-dao') {
    const wordCount = String(input.plainExplanation || '').trim().split(/\s+/).filter(Boolean).length;
    if (wordCount > 160) {
      warnings.push(`Bản giảng đang dài ${wordCount} từ (vượt ngưỡng gọn <=150 chữ). Hãy cắt bỏ câu rào đón để lộ mạch chính.`);
    } else {
      findings.push(`Độ dài gọn (${wordCount} từ), phù hợp gửi nhanh cho người nghe thật đọc trong 1 phút.`);
    }
    const foundJargon = JARGON_HINTS.filter(j => normalizeVi(input.plainExplanation).includes(j));
    if (foundJargon.length > 0) {
      warnings.push(`Xuất hiện từ khóa dễ gây mù mờ nếu chưa giải nghĩa: [${foundJargon.join(', ')}]. Hãy đổi sang ví dụ đời thường cho "${input.audience}".`);
    }
    findings.push('Đã xác định được điều kiện gãy của nguyên lý — đây là điểm khác biệt giữa hiểu sâu và thuộc lời khuyên.');
    nextActionForRealGoal = `Gửi đúng đoạn giải thích này cho 1 người thuộc nhóm "${String(input.audience).trim()}" đọc hoặc nghe trong 2 phút và hỏi lại: "Bạn thấy chỗ nào còn khó hiểu nhất?"`;
    fallbackIfStuck = 'Nếu người nghe hiểu lệch ý bạn, quay lại nguồn gốc đọc đúng đoạn bị lệch rồi viết lại ví dụ cụ thể hơn.';
  } else if (toolId === 'chuy-luyen') {
    const hasNumberOrMetric = /\d|lan|ca |loi|phut|giay|test|diem|ty le/.test(normalizeVi(input.errorMetric));
    if (hasNumberOrMetric) {
      findings.push('Thước đo lỗi có tiêu chí đếm/quan sát rõ, giúp phân biệt tiến bộ thật với cảm giác chăm chỉ.');
    } else {
      warnings.push('Thước đo lỗi chưa thấy tiêu chí đếm cụ thể (số lỗi / số ca đạt / thời gian). Hãy bổ sung con số hoặc trạng thái Đạt/Chưa đạt.');
    }
    findings.push(`Tiểu kỹ năng mục tiêu đã thu hẹp: "${String(input.narrowBottleneck).trim()}".`);
    nextActionForRealGoal = `Chạy 1 buổi Chùy Luyện 20 phút ngay cho "${String(input.narrowBottleneck).trim()}", đếm đúng thước đo "${String(input.errorMetric).trim()}" và ghi kết quả T0.`;
    fallbackIfStuck = `Khi lỗi không giảm sau 3 buổi, kích hoạt phương án đã định sẵn: "${String(input.ifPlateau).trim()}".`;
  } else if (toolId === 'phan-tich-loi') {
    const rootAdvice = {
      slip: 'Lỗi trượt tay: KHÔNG học lại lý thuyết dài dòng — chỉ cần 1 checklist 2–3 dòng đặt đúng trước điểm hay quên.',
      knowledge_gap: 'Thiếu kiến thức / sai mô hình: Dừng vá triệu chứng; dùng Tự Vấn Kiếm học đúng nguyên lý gốc bị thiếu rồi làm lại ca lỗi.',
      wrong_assumption: 'Sai giả định bối cảnh: Chuyển sang Biện Đạo Phản Biện Giả Định để kiểm lại các điều kiện đầu vào trước khi làm tiếp.',
      resource_constraint: 'Ràng buộc nguồn lực thực: Tuyệt đối KHÔNG tự trách thiếu kỷ luật! Thu hẹp phạm vi hoặc chỉnh khung giờ theo Nhật Thời Điệu Tức / 0A.'
    };
    findings.push(rootAdvice[input.rootType] || 'Đã phân loại gốc lỗi.');
    nextActionForRealGoal = `Gắn ngay biện pháp chặn lặp "${String(input.countermeasure).trim().slice(0, 140)}" vào buổi thực hành kế tiếp và kiểm tra xem lỗi có tái diễn không.`;
    fallbackIfStuck = 'Nếu cùng lỗi lặp lại lần thứ 2 sau khi đã áp dụng biện pháp này, gốc lỗi đã phân loại ban đầu có thể chưa trúng — nhờ 1 người ngoài nhìn vào log/sản phẩm.';
  } else if (toolId === 'phan-bien-gia-dinh') {
    const hasQuantStopLoss = /\d|ngay|tuan|nguoi|khach|don|tien|ca |test/.test(normalizeVi(input.falsificationTest));
    if (hasQuantStopLoss) {
      findings.push('Phép thử bác bỏ có mốc định lượng/quan sát được — đủ điều kiện chống tự lừa mình.');
    } else {
      warnings.push('Phép thử bác bỏ chưa thấy mốc định lượng rõ (VD: bao nhiêu người / trong mấy ngày / kết quả nào thì dừng). Hãy khóa rõ con số trước khi thử.');
    }
    findings.push('Đã đặt giả định rủi ro nhất lên bàn trước khi bỏ nhiều tháng công sức.');
    nextActionForRealGoal = `Chạy phép thử bác bỏ "${String(input.falsificationTest).trim().slice(0, 140)}" TRƯỚC khi đầu tư thêm thời gian hay tiền bạc vào phần mở rộng.`;
    fallbackIfStuck = 'Nếu kết quả thực tế bác bỏ giả định lõi, coi đây là khoản tiết kiệm chi phí lớn — lưu vào sổ Quyết định và xoay sang giả thuyết tiếp theo.';
  }

  if (warnings.length >= 2) readiness = 'needs_refinement';

  const commitSummary = `[${tool.name}] ${nextActionForRealGoal}`;

  return {
    ok: true,
    toolId: tool.id,
    toolName: tool.name,
    linkedNodeId: tool.linkedNodeId,
    readiness,
    findings,
    warnings,
    nextActionForRealGoal,
    fallbackIfStuck,
    commitSummary,
    transparency: {
      deterministicChecked: [
        'Độ đầy đủ cấu trúc bắt buộc của phương pháp',
        'Tín hiệu từ ngữ chung chung / thuật ngữ chưa giải nghĩa / dấu hiệu nhân quả hoặc mốc định lượng',
        'Khớp nhánh xử lý theo loại gốc lỗi (với Khám Mạch)'
      ],
      cannotVerifyOffline: [
        'Bộ máy tất định ngoại tuyến KHÔNG thể tự kiểm tra tính đúng chuyên môn của câu trả lời (VD: công thức tài chính hay đoạn giải thích kỹ thuật của bạn có đúng khoa học 100% hay không).',
        'Để kiểm chứng độ đúng chuyên môn: đối chiếu tài liệu gốc, chạy bài kiểm thử thật, hỏi đồng nghiệp/chuyên gia, hoặc đưa bản ghi này sang AI có kiểm chứng nguồn.'
      ]
    }
  };
}
