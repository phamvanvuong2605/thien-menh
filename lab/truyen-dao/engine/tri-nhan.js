// Tri Nhân & Nhận thức luận 3 tầng + Kiểm toán Nguồn lực 4 câu (TD-05 & TD-07).
// Tuân thủ bất biến TD-INV-01..04 và TDD-13 (Duty of Care).

export const EPISTEMIC_LEVELS = Object.freeze({
  evidenced: {
    id: 'evidenced',
    tier: 1,
    label: 'Cấp 1 · Nhận định có căn cứ',
    rule: 'Dựa trên >=5 sự kiện thực trải qua >=14 ngày [Tham số tạm] không mâu thuẫn.'
  },
  hypothesis: {
    id: 'hypothesis',
    tier: 2,
    label: 'Cấp 2 · Giả thuyết cần kiểm tra',
    rule: 'Có tín hiệu đáng chú ý; bắt buộc kèm phép thử xác nhận/bác bỏ trong 7–28 ngày.'
  },
  unknown: {
    id: 'unknown',
    tier: 3,
    label: 'Cấp 3 · Thiếu dữ liệu / Vùng chưa biết',
    rule: 'Thiên Cơ thừa nhận chưa đủ dữ liệu và chỉ hỏi câu có giá trị thông tin cao.'
  }
});

export const SLEEP_LABELS = Object.freeze({
  ok: 'Ổn định',
  fragile: 'Mỏng / dễ mệt',
  depleted: 'Kiệt sức cấp (0A)'
});

// Kiểm định 3 tầng nhận thức luận (TD-INV-02 + C8: Cấp 1 yêu cầu >=5 sự kiện trong >=14 ngày)
export function validateStatement(item) {
  if (!item || !Object.hasOwn(EPISTEMIC_LEVELS, item.epistemicLevel)) {
    return { valid: false, reason: 'Thiếu hoặc sai nhãn epistemicLevel.' };
  }
  if (item.epistemicLevel === 'evidenced') {
    if (!Number.isInteger(item.eventCount) || item.eventCount < 5) {
      return { valid: false, reason: 'Nhận định Cấp 1 yêu cầu >= 5 sự kiện thực làm căn cứ.' };
    }
    if (!Number.isInteger(item.spanDays) || item.spanDays < 14) {
      return { valid: false, reason: 'Nhận định mô thức Cấp 1 yêu cầu chuỗi dữ kiện >= 14 ngày (theo TD-05 & TD-10).' };
    }
  }
  if (item.epistemicLevel === 'hypothesis') {
    if (!Array.isArray(item.evidenceRefs) || item.evidenceRefs.length < 1) {
      return { valid: false, reason: 'Giả thuyết Cấp 2 bắt buộc trỏ tới ít nhất 1 dữ kiện gốc.' };
    }
    if (!Number.isInteger(item.experimentDays) || item.experimentDays < 3 || item.experimentDays > 28) {
      return { valid: false, reason: 'Giả thuyết Cấp 2 bắt buộc có phép thử 3–28 ngày.' };
    }
  }
  return { valid: true };
}

// Bảng kiểm nguồn lực 4 câu (TD-07) + Giao thức an toàn tâm lý/sức khỏe Duty of Care (TDD-13)
export function evaluateResourceFeasibility({
  weeklyHours = 5,
  sleepQuality = 'ok',
  hasExternalWitness = false,
  structuralBarrier = 'none'
} = {}) {
  const constraints = [];
  const adaptations = [];
  let energy0A = false;
  let feasibility = 'ready';
  let dutyOfCareNotice = '';

  if (sleepQuality === 'depleted') {
    energy0A = true;
    feasibility = 'pause_0a';
    constraints.push('Thiếu ngủ / cạn năng lượng cấp (ràng buộc sinh học, không phải lười biếng).');
    adaptations.push('Kích hoạt trạng thái 0A Dưỡng Thân: tự động khóa giọng chất vấn Trực Ngôn, ưu tiên hồi phục ngủ 7 ngày trước khi đặt chuẩn mới.');
    dutyOfCareNotice =
      'Ranh giới an toàn (Duty of Care): Thiên Mệnh chỉ là công cụ đồng hành rèn luyện, tuyệt đối không thay thế bác sĩ hay chuyên gia tâm lý. Nếu tình trạng mất ngủ, kiệt sức nặng hoặc khủng hoảng tinh thần kéo dài hơn 2 tuần, hãy ưu tiên tìm hỗ trợ y tế/chuyên môn ngoài đời.';
  } else if (sleepQuality === 'fragile') {
    feasibility = 'adapt_scope';
    constraints.push('Nền năng lượng mỏng, dễ vỡ nhịp khi dồn khối dài.');
    adaptations.push('Chia thành khối vi mô 15–20 phút, tuyệt đối không thúc ép làm bù ban đêm.');
  }

  if (weeklyHours < 4) {
    if (feasibility === 'ready') feasibility = 'adapt_scope';
    constraints.push(`Quỹ giờ tỉnh táo chỉ có ${weeklyHours} giờ/tuần — không thể áp lộ trình 15 giờ/tuần.`);
    adaptations.push('Thu hẹp phạm vi mục tiêu còn 1 lát cắt siêu gọn hoặc giãn chân trời thời gian; không hạ chuẩn chất lượng đầu ra.');
  }

  if (!hasExternalWitness) {
    if (feasibility === 'ready') feasibility = 'adapt_scope';
    constraints.push('Chưa có Nhân chứng Ngoại sinh (kỳ thi / người dùng thật / công khai / đồng nghiệp).');
    adaptations.push('Đặt việc tìm 1 nguồn phản hồi ngoại sinh thực tế thành bước chuẩn bị ưu tiên trước khi kiểm chứng T1.');
  }

  const barrierMap = {
    shift_work: {
      c: 'Lịch trực ca kíp biến động — chuẩn giờ hành chính không phù hợp.',
      a: 'Chuyển Đèn Tĩnh Thất sang chế độ Ca kíp (tính theo 2–3 khối sâu/tuần thay vì chuỗi mỗi ngày).'
    },
    family_care: {
      c: 'Nghĩa vụ chăm sóc gia đình thường xuyên có biến cố bất ngờ.',
      a: 'Áp nhịp tuần/tháng kèm quyền Ấn Dưỡng Thương miễn trừ đạo đức 100% khi gia đình có việc.'
    },
    finance_tight: {
      c: 'Biên an toàn tài chính hẹp — không thể mạo hiểm bỏ việc hay mua khóa học đắt tiền.',
      a: 'Chỉ dẫn nguồn tri thức mở $0 (Tàng Kinh Các lõi + MIT OCW/tài liệu mở) và ưu tiên kỹ năng tạo dòng tiền sớm.'
    },
    noisy_env: {
      c: 'Môi trường sống nhiều xao nhãng vật lý.',
      a: 'Thiết kế nghi thức bảo vệ không gian nhỏ (thư viện, góc yên tĩnh, hoặc khối 20 phút đầu ngày).'
    }
  };

  if (barrierMap[structuralBarrier]) {
    if (feasibility === 'ready') feasibility = 'adapt_scope';
    constraints.push(barrierMap[structuralBarrier].c);
    adaptations.push(barrierMap[structuralBarrier].a);
  }

  return {
    feasibility,
    energy0A,
    constraints,
    adaptations,
    dutyOfCareNotice,
    antiBlameNote:
      constraints.length > 0
        ? 'Thiên Mệnh ghi nhận đây là ràng buộc cấu trúc ngoài đời thực — không quy về sự thiếu ý chí cá nhân.'
        : 'Điều kiện nguồn lực hiện tại đủ khả thi để khóa mục tiêu thực hành.'
  };
}

// Phản hồi 2 chiều khi người chơi Xác nhận / Bác bỏ / Đính chính / Chọn im lặng (TD-05 §5, TD-INV-03)
export function respondToPlayerDecision({
  statement,
  decision,
  reason = '',
  editedText = '',
  energy0A = false,
  directVoiceOptIn = false,
  hasAltAvailable = false
}) {
  if (!statement) throw new Error('Thiếu nhận định để xử lý.');

  // Cấp 1: Bảo toàn bản ghi gốc bất biến (C3 #4 + chống xu nịnh TD-05 §5)
  if (statement.epistemicLevel === 'evidenced' && decision === 'reject') {
    return {
      status: 'disputed_fact',
      suppressedDays: 0,
      pivotToAlt: false,
      thienCoReply: energy0A
        ? 'Ta ghi nhận ngươi thấy bản ghi chưa đúng với thực tế hôm nay. Bản gốc vẫn giữ nguyên dấu vết; nếu dữ liệu nhập nhầm, ngươi có thể gắn ghi chú đính chính ngay bên cạnh.'
        : 'Bản ghi sự kiện vẫn còn lưu đúng các mốc đã xảy ra — ta không xóa lịch sử để làm ngươi vui lòng. Nếu dữ liệu bị nhập sai, hãy dùng nút Ghi chú đính chính (bản gốc vẫn được bảo toàn); nếu ngươi đổi kế hoạch cho chặng tới, ta ghi nhận hướng mới của ngươi.'
    };
  }

  if (statement.epistemicLevel === 'evidenced' && decision === 'edit') {
    return {
      status: 'annotated_fact',
      suppressedDays: 0,
      pivotToAlt: false,
      correctionNote: editedText.trim() || 'Người chơi ghi chú cần đối chiếu lại bản ghi gốc.',
      thienCoReply: 'Đã gắn ghi chú đính chính song song với bản ghi gốc (không xóa lịch sử đã xảy ra).'
    };
  }

  if (decision === 'confirm') {
    return {
      status: 'confirmed',
      suppressedDays: 0,
      pivotToAlt: false,
      thienCoReply: 'Đã chốt giả thuyết để kiểm chứng ngoài đời. Không lấy lời đồng ý làm kết luận — hãy để kết quả sau phép thử trả lời.'
    };
  }

  if (decision === 'reject') {
    return {
      status: 'rejected',
      suppressedDays: 30,
      pivotToAlt: hasAltAvailable,
      rejectedReason: reason.trim() || 'Người chơi nhận thấy giả thuyết chưa khớp thực tế.',
      thienCoReply: hasAltAvailable
        ? 'Đã ghi nhận phản biện của ngươi và hạ trọng số giả thuyết này về 0 (khóa 30 ngày [Tham số tạm]). Ta chuyển sang nhánh chẩn đoán thay thế để ngươi tự đối chiếu.'
        : 'Đã ghi nhận phản biện của ngươi và hạ trọng số giả thuyết này về 0 (khóa 30 ngày [Tham số tạm]). Toàn bộ giả thuyết có sẵn đều đã bị bác — Thiên Cơ lùi về Cấp 3 (Thiếu dữ liệu) và trao lại quyền chọn trực tiếp nút tri thức phù hợp cho ngươi ở Bước 2.'
    };
  }

  if (decision === 'edit') {
    return {
      status: 'edited',
      suppressedDays: 0,
      pivotToAlt: false,
      revisedStatement: editedText.trim() || statement.text,
      thienCoReply: 'Đã cập nhật lại giả thuyết theo đúng lời điều chỉnh của ngươi. Mọi bước thực hành sau sẽ bám trên bản đã sửa này.'
    };
  }

  return {
    status: 'silenced',
    suppressedDays: 14,
    pivotToAlt: false,
    thienCoReply:
      directVoiceOptIn && !energy0A
        ? 'Ta giữ yên phần này theo quyền im lặng của ngươi. Khi nào ngươi muốn mở lại, bản ghi vẫn nằm nguyên tại đây.'
        : 'Đã gác nhận định này sang bên. Ngươi không nợ hệ thống một câu trả lời nào.'
  };
}
