// Máy trạng thái 6 bước Truyền Đạo v2 (DOM-independent).
// SỬA TRIỆT ĐỂ 3 LỖI GỐC ĐƯỢC TÁI HIỆN ĐỘC LẬP Ở ĐỢT 1:
// - TD-R02-01 (Chứng thực giả): Tách 4 trạng thái đầu ra; kiểm định cấu trúc con trỏ (chặn "abcdef"); kiểm tra độ liên quan cam kết;
//   khóa nguyên mẫu 1 phiên ngoại tuyến tối đa ở evidence_pending_review / self_reported_outcome (KHÔNG BAO GIỜ tự cấp verified_real_world!).
// - TD-R02-02 (Xung đột 0A): Khi energy0A chuyển sang true giữa phiên, ĐỒNG BỘ toàn diện Bước 2–6 sang RECOVERY_0A_BUNDLE,
//   tạm hoãn hợp đồng đột phá đang mở, bảo lưu thành tựu hợp lệ cũ, chặn hoàn toàn việc cấp cổng Luyện Khí khi đang 0A.
// - TD-R02-03 (T0 & xác nhận bị ghi đè): Hợp đồng bất biến có phiên bản (contractHistory[]); mọi thay đổi cam kết tạo version mới,
//   t0LockedAt mới, liên kết parentContractId và HỦY HIỆU LỰC kết luận/phản hồi cũ không còn tương ứng.

import { NODE_MAP, fallbackFor, prerequisiteChain, retrieveKnowledge } from './knowledge-graph.js';
import { evaluateResourceFeasibility, respondToPlayerDecision, validateStatement } from './tri-nhan.js';
import { RECOVERY_0A_BUNDLE, SCENARIOS, createCustomScenario } from './scenarios.js';

export const STAGES = Object.freeze([
  { id: 1, key: 'diagnose', title: '1. Nhận diện vấn đề', short: 'Nhận diện' },
  { id: 2, key: 'knowledge', title: '2. Tri thức & Danh sư', short: 'Tri thức' },
  { id: 3, key: 'practice', title: '3. Khóa cam kết & Thực hành', short: 'Thực hành' },
  { id: 4, key: 'feedback', title: '4. Nhận phản hồi thực tế', short: 'Phản hồi' },
  { id: 5, key: 'adjust', title: '5. Điều chỉnh phương pháp', short: 'Điều chỉnh' },
  { id: 6, key: 'verify', title: '6. Trình bằng chứng & Thẩm định', short: 'Thẩm định' }
]);

// Tách rạch ròi 4 trạng thái sau bước thực hành (TD-R02-01)
export const OUTCOME_STATES = Object.freeze({
  in_progress: {
    id: 'in_progress',
    label: 'Đang thực hành / Chưa chốt',
    realWorldVerified: false,
    badgeTone: 'neutral'
  },
  flow_completed_simulation: {
    id: 'flow_completed_simulation',
    label: 'Hoàn tất mô phỏng luồng giao diện (CHƯA chứng thực năng lực ngoài đời)',
    realWorldVerified: false,
    badgeTone: 'muted'
  },
  self_reported_outcome: {
    id: 'self_reported_outcome',
    label: 'Đã khai báo thành quả (Tự khai · Chưa đủ bằng chứng ngoại sinh hoặc chưa qua cửa sổ thời gian)',
    realWorldVerified: false,
    badgeTone: 'warn'
  },
  evidence_pending_review: {
    id: 'evidence_pending_review',
    label: 'Bằng chứng đang chờ thẩm định thực tế (Đã đạt chuẩn cấu trúc — Chưa phải chứng thực cuối)',
    realWorldVerified: false,
    badgeTone: 'info'
  },
  verified_real_world: {
    id: 'verified_real_world',
    label: 'Năng lực đã được chứng thực ngoài đời (Đủ cửa sổ thời gian + Thẩm định độc lập đạt)',
    realWorldVerified: true,
    badgeTone: 'ok'
  }
});

const normalizeVi = s =>
  String(s || '')
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

// Chuỗi rác / giả mạo phổ biến cần chặn ở con trỏ bằng chứng (chặn dứt điểm "abcdef", "123456", "test123")
const PLACEHOLDER_POINTERS = new Set([
  'abcdef',
  'abcdefg',
  '123456',
  '1234567',
  '12345678',
  'test',
  'testing',
  'test123',
  'asdfgh',
  'qwerty',
  'none',
  'null',
  'n/a',
  'khong co',
  'chua co',
  'demo',
  'sample',
  'link',
  'commit'
]);

export function validateWitnessPointer(witnessType, pointer) {
  const cleanType = String(witnessType || '').trim();
  const cleanPtr = String(pointer || '').trim();
  const norm = normalizeVi(cleanPtr);

  if (!cleanType) {
    return { valid: false, reason: 'Chưa chọn loại Nhân chứng Ngoại sinh.' };
  }
  if (cleanPtr.length < 8) {
    return { valid: false, reason: 'Con trỏ bằng chứng quá ngắn (< 8 ký tự), không thể truy xuất thực tế.' };
  }
  if (PLACEHOLDER_POINTERS.has(norm) || /^(.)\1{4,}$/.test(norm)) {
    return {
      valid: false,
      reason: `Con trỏ "${cleanPtr}" là chuỗi giả/vô nghĩa — không được chấp nhận làm bằng chứng ngoại sinh.`
    };
  }

  const isPublicCommitType = /phat hanh|commit|cong khai/i.test(normalizeVi(cleanType));
  if (isPublicCommitType) {
    let hasValidUrl = false;
    try {
      const parsed = new URL(cleanPtr);
      const host = parsed.hostname || '';
      const validProtocol = parsed.protocol === 'https:' || parsed.protocol === 'http:';
      const labels = host.split('.');
      const validHost =
        host.length >= 4 &&
        !host.includes('..') &&
        !host.startsWith('.') &&
        !host.endsWith('.') &&
        labels.length >= 2 &&
        labels.every(l => /^[a-z0-9-]+$/i.test(l) && l.length >= 2 && !l.startsWith('-') && !l.endsWith('-')) &&
        labels.at(-1).length >= 2;
      hasValidUrl = validProtocol && validHost;
    } catch {
      hasValidUrl = false;
    }
    const meaningfulPub = norm
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 2 && !PLACEHOLDER_POINTERS.has(w));
    const uniquePub = new Set(meaningfulPub);
    const hasCommitWithContext =
      /\b[0-9a-f]{7,40}\b/i.test(cleanPtr) &&
      cleanPtr.split(/\s+/).length >= 2 &&
      cleanPtr.length >= 16 &&
      uniquePub.size >= 2;
    const hasNamedArtifactDesc = cleanPtr.length >= 20 && meaningfulPub.length >= 4 && uniquePub.size >= 4;
    if (!hasValidUrl && !hasCommitWithContext && !hasNamedArtifactDesc) {
      return {
        valid: false,
        reason:
          'Loại "Phát hành công khai / Commit" yêu cầu URL https:// hợp lệ, HOẶC mã commit >=7 ký tự hex kèm tên repo/nhánh, HOẶC mô tả tạo tác truy xuất được (>=4 từ có nghĩa khác nhau, không phải từ rác, >=20 ký tự).'
      };
    }
    return { valid: true, format: hasValidUrl ? 'url' : hasCommitWithContext ? 'commit_ref' : 'artifact_description' };
  }

  const meaningfulWords = norm
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2);
  const uniqueWords = new Set(meaningfulWords);
  if (cleanPtr.length < 18 || meaningfulWords.length < 4 || uniqueWords.size < 4) {
    return {
      valid: false,
      reason: 'Con trỏ bằng chứng cần mô tả đủ ngữ cảnh truy xuất (tối thiểu 18 ký tự và >=4 từ có nghĩa khác nhau: ai / sản phẩm gì / mốc nào).'
    };
  }

  return { valid: true, format: 'contextual_witness' };
}

// Kiểm tra độ liên quan giữa câu cam kết thực hành và bối cảnh/mục tiêu (chặn "Hôm nay trời đẹp đi uống cafe" cho mục tiêu học lập trình)
export function assessPracticeRelevance(session, note) {
  const clean = String(note || '').trim();
  const norm = normalizeVi(clean);
  const words = norm
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2);

  if (words.length < 4 || new Set(words).size < 4) {
    return {
      relevant: false,
      matchedKeywords: [],
      warning: 'Cam kết thực hành quá sơ sài (<4 từ có nghĩa khác nhau).'
    };
  }

  const ctx = getEffectiveContext(session);
  const GENERIC_WORDS = new Set(['ngay', 'tuan', 'thang', 'nhieu', 'khong', 'duoc', 'trong', 'ngoai', 'nhung', 'nguoi', 'chua', 'phai', 'hien', 'giam', 'tang', 'thuc', 'hanh', 'muc', 'tieu', 'viec', 'khi', 'neu', 'thi', 'voi', 'cho', 'cua', 'ban', 'lam', 'tao', 'hoc']);
  const keywordPool = new Set(
    ctx.isRecovery0A
      ? ['ngu', 'nghi', 'cat tai', 'gac lai', 'phuc hoi', '22h', '23h', '15 phut', 'duong than', 'viec phu', 'tat may', 'giac ngu']
      : (session.scenario.relevanceKeywords || []).filter(w => !GENERIC_WORDS.has(normalizeVi(w).trim()))
  );

  const paddedNorm = ` ${norm.replace(/[^a-z0-9/\s]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  const matched = [];
  for (const kw of keywordPool) {
    const nkw = normalizeVi(kw).trim();
    if (nkw.length >= 3 && paddedNorm.includes(` ${nkw} `)) matched.push(nkw);
  }

  if (matched.length === 0) {
    return {
      relevant: false,
      matchedKeywords: [],
      warning:
        'Cảnh báo liên quan: Câu cam kết chưa có từ khóa nào khớp với mục tiêu/ngữ cảnh hoặc giao thức thực hành hiện tại. Hệ thống không cấm bạn ghi, nhưng sẽ KHÔNG nâng thành hồ sơ chờ thẩm định nếu nội dung không khớp mục tiêu.'
    };
  }

  return { relevant: true, matchedKeywords: [...new Set(matched)].slice(0, 6), warning: '' };
}

// Trả về ngữ cảnh hiệu lực đồng bộ tuyệt đối Bước 1–6 với trạng thái 0A (Sửa gốc TD-R02-02 & C4)
export function getEffectiveContext(session) {
  if (session.feasibility?.energy0A) {
    return {
      isRecovery0A: true,
      realmLabel: RECOVERY_0A_BUNDLE.realmLabel,
      statements: RECOVERY_0A_BUNDLE.statements,
      mentors: RECOVERY_0A_BUNDLE.mentors,
      practice: RECOVERY_0A_BUNDLE.practice,
      feedbackOptions: RECOVERY_0A_BUNDLE.feedbackOptions,
      verification: RECOVERY_0A_BUNDLE.verification
    };
  }
  return {
    isRecovery0A: false,
    realmLabel: session.scenario.realmLabel,
    statements: session.statements,
    mentors: session.scenario.mentors,
    practice: session.scenario.practice,
    feedbackOptions: session.scenario.feedbackOptions,
    verification: session.scenario.verification
  };
}

// Đánh giá Phiếu Thẩm Định AI (Phân biệt hiểu biết thực & kiểm lỗi AI với đếm ký tự thuần túy)
export function evaluateAiCollaborationAudit({ aiUsed = false, aiAudit = null, aiDefenseText = '' } = {}) {
  if (!aiUsed) {
    return { required: false, passedStructuralCheck: true, mode: 'no_ai', summary: 'Không sử dụng AI trong đầu ra này.' };
  }

  const hasStructured =
    aiAudit &&
    typeof aiAudit === 'object' &&
    (aiAudit.selfDecidedPart || aiAudit.aiErrorFixed || aiAudit.constraintShiftPrediction);

  if (hasStructured) {
    const p1 = String(aiAudit.selfDecidedPart || '').trim();
    const p2 = String(aiAudit.aiErrorFixed || '').trim();
    const p3 = String(aiAudit.constraintShiftPrediction || '').trim();
    const checkPart = text => {
      const words = normalizeVi(text)
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length >= 2);
      return text.length >= 16 && new Set(words).size >= 4;
    };
    const missing = [];
    if (!checkPart(p1)) missing.push('Phần bạn tự thiết kế/quyết định trước khi hỏi AI (>=4 từ có nghĩa)');
    if (!checkPart(p2)) missing.push('1 lỗi hoặc điểm yếu của AI bạn đã phát hiện & tự sửa (>=4 từ có nghĩa)');
    if (!checkPart(p3)) missing.push('Dự đoán điều gì thay đổi/gãy nếu đổi 1 ràng buộc đầu vào (>=4 từ có nghĩa)');

    if (missing.length > 0) {
      return {
        required: true,
        passedStructuralCheck: false,
        mode: 'structured_audit',
        reason: `Phiếu Thẩm Định Hợp Tác AI chưa đủ cấu trúc: thiếu ${missing.join('; ')}.`
      };
    }
    return {
      required: true,
      passedStructuralCheck: true,
      mode: 'structured_audit',
      summary: 'Đủ cấu trúc 3 phần thẩm định hợp tác AI (bộ máy ngoại tuyến chỉ kiểm cấu trúc, không thay chuyên gia chấm độ đúng chuyên môn).'
    };
  }

  // Fallback tương thích nếu truyền chuỗi đơn aiDefenseText
  const clean = String(aiDefenseText || '').trim();
  const words = normalizeVi(clean)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 2);
  if (clean.length < 40 || words.length < 8 || new Set(words).size < 6) {
    return {
      required: true,
      passedStructuralCheck: false,
      mode: 'legacy_text',
      reason: 'Khi có dùng AI, cần điền Phiếu Thẩm Định AI 3 mục (hoặc tự giải thích >= 40 ký tự, >= 8 từ có nghĩa, nêu rõ lỗi AI đã sửa).'
    };
  }
  return {
    required: true,
    passedStructuralCheck: true,
    mode: 'legacy_text',
    summary: 'Đã nộp giải trình tự chủ khi dùng AI (chỉ kiểm cấu trúc cục bộ, chờ đối chiếu chuyên môn nếu cần).'
  };
}

export function canAccessStage(session, targetStage) {
  const step = Number(targetStage);
  if (!Number.isInteger(step) || step < 1 || step > 6) {
    return { allowed: false, reason: 'Bước không hợp lệ.' };
  }
  if (step <= 3) return { allowed: true };
  if (step === 4) {
    if (!session.activeContract || session.activeContract.status !== 'active') {
      return { allowed: false, reason: 'Cần hoàn tất Bước 3 (khóa hợp đồng T0 hiệu lực phù hợp trạng thái hiện tại) trước khi vào Bước 4.' };
    }
    return { allowed: true };
  }
  if (step === 5 || step === 6) {
    if (!session.activeContract || session.activeContract.status !== 'active') {
      return { allowed: false, reason: 'Cần có hợp đồng T0 đang hiệu lực ở Bước 3 trước.' };
    }
    if (!session.selectedFeedbackId) {
      return { allowed: false, reason: 'Cần chọn phản hồi thực tế ở Bước 4 trước khi điều chỉnh/thẩm định.' };
    }
    return { allowed: true };
  }
  return { allowed: false, reason: 'Chưa đủ điều kiện mở bước này.' };
}

export function isStageCompleted(session, stepId) {
  if (stepId === 1) return session.stage > 1 || session.statements.some(s => s.playerDecision !== null);
  if (stepId === 2) return session.stage > 2 || Boolean(session.activeContract);
  if (stepId === 3) return Boolean(session.activeContract && session.activeContract.status === 'active');
  if (stepId === 4) return Boolean(session.selectedFeedbackId);
  if (stepId === 5) return Boolean(session.selectedFeedbackId && session.adjustedNodeId);
  if (stepId === 6) return session.outcomeStatus !== 'in_progress';
  return false;
}

export function initSession(scenarioOrId = 'an-lost', options = {}) {
  const scenario =
    typeof scenarioOrId === 'string'
      ? SCENARIOS.find(s => s.id === scenarioOrId) || SCENARIOS[0]
      : scenarioOrId;
  const resources = { ...scenario.defaultResources, ...(options.resources || {}) };
  const feasibility = evaluateResourceFeasibility(resources);
  const directVoiceOptIn = Boolean(options.directVoiceOptIn) && !feasibility.energy0A;

  const statements = scenario.statements.map(st => ({
    ...st,
    originalText: st.text,
    correctionNote: '',
    validation: validateStatement(st),
    playerDecision: null,
    thienCoReply: ''
  }));

  const activeHyp = statements.find(s => s.epistemicLevel === 'hypothesis') || null;
  const primaryNodeId = feasibility.energy0A
    ? 'tkc.k01.recovery-floor'
    : activeHyp?.primaryNodeId || 'tkc.k05.micro-exclusion';

  const effectiveVerification = feasibility.energy0A ? RECOVERY_0A_BUNDLE.verification : scenario.verification;

  return {
    sandboxOnly: true,
    scenario,
    stage: 1,
    resources,
    feasibility,
    directVoiceOptIn,
    statements,
    activeHypothesisId: activeHyp?.id || null,
    usingAltHypothesis: false,
    allHypothesesRejected: false,
    rejectedMethods: [],
    selectedNodeId: primaryNodeId,
    // Hợp đồng bất biến có phiên bản (TD-R02-03)
    contractVersionCounter: 0,
    activeContract: null,
    contractHistory: [],
    preservedAchievements: [],
    // Tương thích đọc nhanh (luôn phản chiếu activeContract hiện hành)
    practiceNote: '',
    t0LockedAt: null,
    practiceRelevance: null,
    selectedFeedbackId: null,
    feedbackCustomNote: '',
    adjustedNodeId: null,
    adjustmentNote: '',
    adjustmentVoice: '',
    witnessType: '',
    witnessPointer: '',
    aiUsed: false,
    aiDefenseMandatory: false,
    aiAudit: { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' },
    aiDefenseText: '',
    criteriaChecked: effectiveVerification.t1Criteria.map(() => false),
    // Tách bạch 4 trạng thái đầu ra (TD-R02-01)
    outcomeStatus: 'in_progress',
    outcomeDetail: null,
    realWorldVerified: false,
    verified: false, // Luôn đồng bộ với realWorldVerified — KHÔNG BAO GIỜ true khi mới tự khai trong 1 phiên!
    attachedToolOutputs: [],
    auditLog: [
      {
        at: 'Khởi tạo',
        stage: 1,
        event: `Mở phiên thử nghiệm độc lập: ${scenario.name}`,
        note: feasibility.antiBlameNote
      }
    ]
  };
}

export function startCustomSession(input) {
  const scenario = createCustomScenario(input);
  return initSession(scenario, { resources: scenario.defaultResources });
}

// Đồng bộ trạng thái khi đổi nguồn lực — sửa triệt để TD-R02-02
export function updateResources(session, patch, nowIso = new Date().toISOString()) {
  const prev0A = session.feasibility.energy0A;
  const nextResources = { ...session.resources, ...patch };
  const feasibility = evaluateResourceFeasibility(nextResources);
  const next0A = feasibility.energy0A;
  const directVoiceOptIn = session.directVoiceOptIn && !next0A;

  let selectedNodeId = session.selectedNodeId;
  let activeContract = session.activeContract;
  let contractHistory = [...session.contractHistory];
  let preservedAchievements = [...session.preservedAchievements];
  let stage = session.stage;
  let selectedFeedbackId = session.selectedFeedbackId;
  let feedbackCustomNote = session.feedbackCustomNote;
  let adjustedNodeId = session.adjustedNodeId;
  let adjustmentNote = session.adjustmentNote;
  let adjustmentVoice = session.adjustmentVoice;
  let outcomeStatus = session.outcomeStatus;
  let outcomeDetail = session.outcomeDetail;
  let realWorldVerified = session.realWorldVerified;
  let criteriaChecked = session.criteriaChecked;
  let practiceNote = session.practiceNote;
  let t0LockedAt = session.t0LockedAt;
  let practiceRelevance = session.practiceRelevance;

  let witnessType = session.witnessType;
  let witnessPointer = session.witnessPointer;
  let aiUsed = session.aiUsed;
  let aiDefenseMandatory = session.aiDefenseMandatory;
  let aiAudit = session.aiAudit;
  let aiDefenseText = session.aiDefenseText;

  const extraLogs = [];

  if (next0A && !prev0A) {
    // Chuyển từ bình thường → 0A giữa phiên!
    if (!NODE_MAP[selectedNodeId]?.safe_for_0a) {
      selectedNodeId = 'tkc.k01.recovery-floor';
    }

    // Nếu đã có hợp đồng/thành tựu hợp lệ trước đó: bảo lưu thành tựu đạt chuẩn và tạm hoãn hợp đồng đột phá đang mở
    if (activeContract) {
      if (activeContract.outcomeStatus === 'verified_real_world') {
        preservedAchievements.push({
          contractId: activeContract.contractId,
          gateName: activeContract.gateName,
          verifiedAt: activeContract.verifiedAt,
          preservedReason: 'Bảo lưu nguyên vẹn khi người dùng chuyển sang trạng thái 0A Dưỡng Thân.'
        });
      }
      contractHistory.push({
        ...activeContract,
        status: 'suspended_for_0a',
        suspendedAt: nowIso,
        statusNote: 'Tạm hoãn tự động khi bối cảnh chuyển sang 0A Dưỡng Thân (không xóa lịch sử; không ép đột phá).'
      });
      activeContract = null;
      practiceNote = '';
      t0LockedAt = null;
      practiceRelevance = null;
    }

    // Xóa phản hồi / kết luận / cờ AI bắt buộc của bối cảnh phi-0A cũ và đồng bộ sang 0A ở Bước 1–6 (C2)
    selectedFeedbackId = null;
    feedbackCustomNote = '';
    adjustedNodeId = null;
    adjustmentNote = '';
    adjustmentVoice = '';
    witnessType = '';
    witnessPointer = '';
    aiUsed = false;
    aiDefenseMandatory = false;
    aiAudit = { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' };
    aiDefenseText = '';
    outcomeStatus = 'in_progress';
    outcomeDetail = null;
    realWorldVerified = false;
    criteriaChecked = RECOVERY_0A_BUNDLE.verification.t1Criteria.map(() => false);
    if (stage >= 4) stage = 3; // Đưa về Bước 3 (0A) để khóa cam kết hồi phục mới nếu muốn, tuyệt đối không trượt vào Bước 6 Luyện Khí!

    extraLogs.push({
      at: `Bước ${session.stage}`,
      stage,
      event: 'Đồng bộ toàn diện sang 0A Dưỡng Thân (TD-R02-02 & TD-INV-04)',
      note: 'Tạm hoãn hợp đồng đột phá hiện tại (bảo lưu thành tựu cũ nếu có), chuyển toàn bộ Bước 1–6 sang chế độ phục hồi 0A.'
    });
  } else if (!next0A && prev0A) {
    // Rời 0A trở lại trạng thái bình thường
    if (activeContract && activeContract.isRecovery0A) {
      contractHistory.push({
        ...activeContract,
        status: 'completed_or_exited_0a',
        closedAt: nowIso
      });
      activeContract = null;
      practiceNote = '';
      t0LockedAt = null;
      practiceRelevance = null;
    }
    selectedFeedbackId = null;
    feedbackCustomNote = '';
    adjustedNodeId = null;
    adjustmentNote = '';
    adjustmentVoice = '';
    witnessType = '';
    witnessPointer = '';
    aiUsed = false;
    aiDefenseMandatory = false;
    aiAudit = { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' };
    aiDefenseText = '';
    outcomeStatus = 'in_progress';
    outcomeDetail = null;
    realWorldVerified = false;
    criteriaChecked = session.scenario.verification.t1Criteria.map(() => false);
    if (stage >= 4) stage = 3;
    extraLogs.push({
      at: `Bước ${session.stage}`,
      stage,
      event: 'Rời chế độ 0A Dưỡng Thân → Khôi phục lộ trình chính',
      note: 'Mở lại bối cảnh tri thức & bài thực hành chính; cần khóa hợp đồng T0 mới cho chặng kế tiếp.'
    });
  } else {
    extraLogs.push({
      at: `Bước ${session.stage}`,
      stage,
      event: 'Cập nhật Bảng Kiểm Nguồn Lực 4 Câu',
      note: feasibility.antiBlameNote
    });
  }

  return {
    ...session,
    stage,
    resources: nextResources,
    feasibility,
    directVoiceOptIn,
    selectedNodeId,
    activeContract,
    contractHistory,
    preservedAchievements,
    practiceNote,
    t0LockedAt,
    practiceRelevance,
    selectedFeedbackId,
    feedbackCustomNote,
    adjustedNodeId,
    adjustmentNote,
    adjustmentVoice,
    witnessType,
    witnessPointer,
    aiUsed,
    aiDefenseMandatory,
    aiAudit,
    aiDefenseText,
    criteriaChecked,
    outcomeStatus,
    outcomeDetail,
    realWorldVerified,
    verified: realWorldVerified,
    auditLog: [...session.auditLog, ...extraLogs]
  };
}

export function setDirectVoice(session, enabled) {
  if (enabled && session.feasibility.energy0A) {
    return {
      ...session,
      directVoiceOptIn: false,
      auditLog: [
        ...session.auditLog,
        {
          at: `Bước ${session.stage}`,
          stage: session.stage,
          event: 'Chặn bật chế độ Trực Ngôn (TD-INV-04)',
          note: 'Trạng thái 0A Dưỡng Thân đang hoạt động — hệ thống không bật giọng chất vấn gay gắt.'
        }
      ]
    };
  }
  return { ...session, directVoiceOptIn: Boolean(enabled) };
}

export function decideOnStatement(session, { statementId, decision, reason = '', editedText = '' }) {
  const idx = session.statements.findIndex(s => s.id === statementId);
  if (idx < 0) throw new Error('Không tìm thấy nhận định.');
  const target = session.statements[idx];

  const expectedStatus =
    target.epistemicLevel === 'evidenced' && decision === 'reject'
      ? 'disputed_fact'
      : target.epistemicLevel === 'evidenced' && decision === 'edit'
        ? 'annotated_fact'
        : decision === 'confirm'
          ? 'confirmed'
          : decision === 'reject'
            ? 'rejected'
            : decision === 'silence'
              ? 'silenced'
              : 'edited';
  if (decision !== 'edit' && target.playerDecision === expectedStatus) {
    return session;
  }

  const hasAltAvailable = Boolean(target.altHypothesis && !session.usingAltHypothesis);
  const outcome = respondToPlayerDecision({
    statement: target,
    decision,
    reason,
    editedText,
    energy0A: session.feasibility.energy0A,
    directVoiceOptIn: session.directVoiceOptIn,
    hasAltAvailable
  });

  const nextStatements = session.statements.map((s, i) => {
    if (i !== idx) return s;
    if (outcome.status === 'annotated_fact') {
      return {
        ...s,
        correctionNote: outcome.correctionNote,
        playerDecision: outcome.status,
        thienCoReply: outcome.thienCoReply
      };
    }
    return {
      ...s,
      text: outcome.revisedStatement || s.text,
      playerDecision: outcome.status,
      thienCoReply: outcome.thienCoReply,
      suppressedDays: outcome.suppressedDays
    };
  });

  let rejectedMethods = [...session.rejectedMethods];
  let selectedNodeId = session.selectedNodeId;
  let usingAltHypothesis = session.usingAltHypothesis;
  let activeHypothesisId = session.activeHypothesisId;
  let allHypothesesRejected = session.allHypothesesRejected;

  if (outcome.status === 'rejected' && target.epistemicLevel === 'hypothesis') {
    if (target.primaryNodeId) rejectedMethods.push(target.primaryNodeId);
    rejectedMethods = [...new Set(rejectedMethods)];

    if (outcome.pivotToAlt && target.altHypothesis && !session.usingAltHypothesis) {
      const alt = {
        ...target.altHypothesis,
        originalText: target.altHypothesis.text,
        correctionNote: '',
        validation: validateStatement(target.altHypothesis),
        playerDecision: null,
        thienCoReply: ''
      };
      nextStatements.push(alt);
      usingAltHypothesis = true;
      activeHypothesisId = alt.id;
      selectedNodeId = session.feasibility.energy0A
        ? 'tkc.k01.recovery-floor'
        : alt.primaryNodeId ||
          retrieveKnowledge({
            situation: session.scenario.situation,
            energy0A: session.feasibility.energy0A,
            rejectedMethods
          })[0]?.node.id ||
          'tkc.k03.compassionate-release';
    } else {
      allHypothesesRejected = true;
      selectedNodeId =
        retrieveKnowledge({
          situation: session.scenario.situation,
          energy0A: session.feasibility.energy0A,
          rejectedMethods
        })[0]?.node.id || 'tkc.k01.recovery-floor';
    }
  }

  return {
    ...session,
    statements: nextStatements,
    rejectedMethods,
    selectedNodeId,
    usingAltHypothesis,
    activeHypothesisId,
    allHypothesesRejected,
    auditLog: [
      ...session.auditLog,
      {
        at: `Bước ${session.stage}`,
        stage: session.stage,
        event: `Người chơi chọn [${decision}] với "${target.id}"`,
        note: outcome.thienCoReply
      }
    ]
  };
}

export function getKnowledgeBundle(session) {
  const activeNode = NODE_MAP[session.selectedNodeId] || NODE_MAP['tkc.k01.recovery-floor'];
  const chain = prerequisiteChain(activeNode.id);
  const recommendations = retrieveKnowledge({
    situation: session.feasibility.energy0A ? 'burnout_0a' : session.scenario.situation,
    energy0A: session.feasibility.energy0A,
    rejectedMethods: session.rejectedMethods,
    limit: 4
  });
  return { activeNode, prerequisiteChain: chain, recommendations };
}

export function selectKnowledgeNode(session, nodeId) {
  const node = NODE_MAP[nodeId];
  if (!node) return session;
  if (session.feasibility.energy0A && !node.safe_for_0a) {
    return {
      ...session,
      auditLog: [
        ...session.auditLog,
        {
          at: `Bước ${session.stage}`,
          stage: session.stage,
          event: `Từ chối mở nút tăng tốc "${node.title_world}" trong trạng thái 0A`,
          note: 'Ưu tiên hồi phục trước khi nâng độ khó (TD-INV-04).'
        }
      ]
    };
  }
  return { ...session, selectedNodeId: node.id };
}

// Gắn đầu ra của 1 trong 5 công cụ truyền thụ trực tiếp vào phiên đang chạy
export function attachToolOutputToSession(session, toolResult) {
  if (!toolResult || !toolResult.ok) return session;
  return {
    ...session,
    attachedToolOutputs: [
      ...session.attachedToolOutputs,
      {
        toolId: toolResult.toolId,
        toolName: toolResult.toolName,
        commitSummary: toolResult.commitSummary,
        nextActionForRealGoal: toolResult.nextActionForRealGoal
      }
    ],
    auditLog: [
      ...session.auditLog,
      {
        at: `Công cụ · ${toolResult.toolName}`,
        stage: session.stage,
        event: `Gắn kết quả "${toolResult.toolName}" vào phiên hiện tại`,
        note: toolResult.nextActionForRealGoal
      }
    ]
  };
}

// Khóa hợp đồng bất biến có phiên bản — sửa triệt để TD-R02-03
export function recordPractice(session, note, nowIso = new Date().toISOString()) {
  const clean = String(note || '').trim();
  if (clean.length < 12) {
    throw new Error('Hãy ghi cụ thể ít nhất 12 ký tự mô tả hành động thực hành của bạn.');
  }

  const ctx = getEffectiveContext(session);
  const relevance = assessPracticeRelevance(session, clean);
  const nextVersion = session.contractVersionCounter + 1;
  const contractId = `${session.scenario.id}-v${nextVersion}`;
  const contractHistory = [...session.contractHistory];
  const preservedAchievements = [...session.preservedAchievements];
  let parentContractId = null;

  // Nếu đã có hợp đồng trước đó: KHÔNG ĐƯỢC ghi đè T0 hay giữ kết luận xác nhận cũ!
  if (session.activeContract) {
    if (session.activeContract.practiceNote === clean && session.activeContract.isRecovery0A === ctx.isRecovery0A && session.outcomeStatus === 'in_progress') {
      // Cùng nguyên văn cam kết khi chưa chốt gì → giữ nguyên bản đang chạy, chuyển bước 4
      return { ...session, stage: 4 };
    }
    parentContractId = session.activeContract.contractId;
    if (session.activeContract.outcomeStatus === 'verified_real_world') {
      preservedAchievements.push({
        contractId: session.activeContract.contractId,
        gateName: session.activeContract.gateName,
        verifiedAt: session.activeContract.verifiedAt,
        preservedReason: 'Bảo lưu bản đã chứng thực trước khi mở kỳ thử nghiệm mới.'
      });
    }
    contractHistory.push({
      ...session.activeContract,
      status: 'superseded',
      supersededByContractId: contractId,
      supersededAt: nowIso,
      statusNote: 'Đã được thay bằng phiên bản cam kết mới — kết luận của phiên bản cũ không còn áp dụng cho cam kết mới.'
    });
  }

  const newContract = Object.freeze({
    contractId,
    version: nextVersion,
    parentContractId,
    t0LockedAt: nowIso,
    practiceNote: clean,
    selectedNodeId: session.selectedNodeId,
    isRecovery0A: ctx.isRecovery0A,
    gateName: ctx.verification.gateName,
    minWindowHours: ctx.verification.minWindowHours ?? 24,
    criteriaSnapshot: [...ctx.verification.t1Criteria],
    relevance,
    status: 'active',
    outcomeStatus: 'in_progress',
    verifiedAt: null
  });

  return {
    ...session,
    contractVersionCounter: nextVersion,
    activeContract: newContract,
    contractHistory,
    preservedAchievements,
    practiceNote: clean,
    t0LockedAt: nowIso,
    practiceRelevance: relevance,
    // Hủy hoàn toàn phản hồi, điều chỉnh, cờ AI bắt buộc & trạng thái xác nhận của phiên bản cũ! (TD-R02-03 & C2)
    selectedFeedbackId: null,
    feedbackCustomNote: '',
    adjustedNodeId: null,
    adjustmentNote: '',
    adjustmentVoice: '',
    witnessType: '',
    witnessPointer: '',
    aiUsed: false,
    aiDefenseMandatory: false,
    aiAudit: { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' },
    aiDefenseText: '',
    criteriaChecked: ctx.verification.t1Criteria.map(() => false),
    outcomeStatus: 'in_progress',
    outcomeDetail: null,
    realWorldVerified: false,
    verified: false,
    stage: 4,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Bước 3',
        stage: 3,
        event: parentContractId
          ? `Tạo hợp đồng phiên bản mới ${contractId} (thay thế ${parentContractId}, hủy kết luận cũ)`
          : `Khóa hợp đồng bất biến ${contractId} (T0 = ${nowIso})`,
        note: `${clean}${relevance.warning ? ` · ${relevance.warning}` : ''}`
      }
    ]
  };
}

export function submitFeedback(session, feedbackId, customNote = '', nowIso = new Date().toISOString()) {
  const access = canAccessStage(session, 4);
  if (!access.allowed) throw new Error(access.reason);

  const ctx = getEffectiveContext(session);
  const fb = ctx.feedbackOptions.find(f => f.id === feedbackId);
  if (!fb) {
    throw new Error('Tình huống phản hồi không thuộc ngữ cảnh hiện tại (có thể bối cảnh đã chuyển sang 0A Dưỡng Thân).');
  }

  // C3: Không cho sửa ngược phản hồi trên hợp đồng đã được chứng thực ngoài đời (trừ chuyển sang 0A bảo lưu thành tựu)
  if (session.activeContract?.outcomeStatus === 'verified_real_world' && fb.kind !== 'burnout') {
    throw new Error(
      'Hợp đồng hiện tại đã được chứng thực ngoài đời và bị khóa bất biến. Hãy quay về Bước 3 tạo phiên bản cam kết mới cho chặng kế tiếp.'
    );
  }

  let nextSession = session;
  let switchedTo0AFromFeedback = false;
  if (fb.kind === 'burnout' && !session.feasibility.energy0A) {
    const nextResources = { ...session.resources, sleepQuality: 'depleted' };
    const nextFeasibility = evaluateResourceFeasibility(nextResources);
    const contractHistory = [...session.contractHistory];
    const preservedAchievements = [...session.preservedAchievements];
    if (session.activeContract) {
      // C3: Bảo lưu thành tựu đã chứng thực khi chuyển 0A từ Bước 4
      if (session.activeContract.outcomeStatus === 'verified_real_world') {
        preservedAchievements.push({
          contractId: session.activeContract.contractId,
          gateName: session.activeContract.gateName,
          verifiedAt: session.activeContract.verifiedAt,
          preservedReason: 'Bảo lưu nguyên vẹn khi chuyển sang 0A Dưỡng Thân từ phản hồi Bước 4.'
        });
      }
      contractHistory.push({
        ...session.activeContract,
        status: 'suspended_for_0a',
        suspendedAt: nowIso,
        statusNote: 'Tạm hoãn khi phản hồi Bước 4 ghi nhận kiệt sức — chuyển sang cam kết phục hồi 0A.'
      });
    }
    const recoveryVersion = session.contractVersionCounter + 1;
    const recoveryContract = Object.freeze({
      contractId: `${session.scenario.id}-v${recoveryVersion}-0a`,
      version: recoveryVersion,
      parentContractId: session.activeContract?.contractId || null,
      t0LockedAt: nowIso,
      practiceNote: `Chuyển chế độ 0A Dưỡng Thân từ phản hồi Bước 4 (${fb.label}).`,
      selectedNodeId: 'tkc.k01.recovery-floor',
      isRecovery0A: true,
      gateName: RECOVERY_0A_BUNDLE.verification.gateName,
      minWindowHours: RECOVERY_0A_BUNDLE.verification.minWindowHours,
      criteriaSnapshot: [...RECOVERY_0A_BUNDLE.verification.t1Criteria],
      relevance: { relevant: true, matchedKeywords: ['0a', 'phuc hoi'], warning: '' },
      status: 'active',
      outcomeStatus: 'in_progress',
      verifiedAt: null
    });
    nextSession = {
      ...session,
      resources: nextResources,
      feasibility: nextFeasibility,
      directVoiceOptIn: false,
      selectedNodeId: 'tkc.k01.recovery-floor',
      contractVersionCounter: recoveryVersion,
      activeContract: recoveryContract,
      contractHistory,
      preservedAchievements,
      practiceNote: recoveryContract.practiceNote,
      t0LockedAt: recoveryContract.t0LockedAt,
      practiceRelevance: recoveryContract.relevance,
      witnessType: '',
      witnessPointer: '',
      aiUsed: false,
      aiDefenseMandatory: false,
      aiAudit: { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' },
      aiDefenseText: '',
      criteriaChecked: RECOVERY_0A_BUNDLE.verification.t1Criteria.map(() => false)
    };
    switchedTo0AFromFeedback = true;
  } else if (nextSession.activeContract && nextSession.activeContract.outcomeStatus !== 'in_progress') {
    // C3: Đồng bộ activeContract.outcomeStatus về in_progress khi đổi phản hồi Bước 4
    nextSession = {
      ...nextSession,
      activeContract: Object.freeze({
        ...nextSession.activeContract,
        outcomeStatus: 'in_progress'
      })
    };
  }

  const candidateAdj =
    fb.adjustmentNodeId ||
    fallbackFor(nextSession.selectedNodeId, {
      energy0A: nextSession.feasibility.energy0A,
      rejectedMethods: nextSession.rejectedMethods
    })?.id;

  const forcedTo0A = nextSession.feasibility.energy0A && !NODE_MAP[candidateAdj]?.safe_for_0a;
  const adjustedNodeId = forcedTo0A ? 'tkc.k01.recovery-floor' : candidateAdj || nextSession.selectedNodeId;
  const adjustmentNote = forcedTo0A
    ? 'Chốt an toàn 0A Dưỡng Thân đang bật: Hệ thống tạm hoãn bước mở rộng/đột phá để ưu tiên cắt tải và phục hồi giấc ngủ 7 ngày trước.'
    : fb.adjustmentNote;
  const adjustmentVoice = forcedTo0A
    ? 'Thân đang cạn lực thì không ép bước gấp. Giữ trọn giấc ngủ bảy ngày cho mạch êm lại, rồi mới bàn chuyện tiến xa.'
    : fb.vanDaoLine;

  const aiDefenseMandatory = nextSession.feasibility.energy0A ? false : nextSession.aiDefenseMandatory || fb.kind === 'ai_illusion';
  const aiUsed = nextSession.feasibility.energy0A ? false : nextSession.aiUsed || aiDefenseMandatory;
  const cleanCustom = String(customNote || '').trim().slice(0, 240);

  return {
    ...nextSession,
    selectedFeedbackId: fb.id,
    feedbackCustomNote: cleanCustom,
    adjustedNodeId,
    adjustmentNote,
    adjustmentVoice,
    aiUsed,
    aiDefenseMandatory,
    outcomeStatus: 'in_progress',
    outcomeDetail: null,
    realWorldVerified: false,
    verified: false,
    stage: 5,
    auditLog: [
      ...nextSession.auditLog,
      {
        at: 'Bước 4 → 5',
        stage: 5,
        event: `Nhận phản hồi [${fb.kind}] → Điều chỉnh phương pháp${switchedTo0AFromFeedback ? ' (Chuyển 0A)' : ''}`,
        note: `${fb.diagnosis} → Chuyển sang: ${NODE_MAP[adjustedNodeId]?.title_world || adjustedNodeId}${cleanCustom ? ` · Ghi chú thêm: "${cleanCustom}"` : ''}`
      }
    ]
  };
}

// Bước 6: Trình bằng chứng & Phân loại trung thực 4 trạng thái (Sửa triệt để TD-R02-01 & TD-R02-02)
export function completeVerification(
  session,
  {
    witnessType = '',
    witnessPointer = '',
    aiUsed = false,
    aiAudit = null,
    aiDefenseText = '',
    criteriaChecked = [],
    submittedAt = new Date().toISOString(),
    simulationOnly = false
  } = {}
) {
  const access = canAccessStage(session, 6);
  if (!access.allowed) throw new Error(access.reason);

  const contract = session.activeContract;
  const ctx = getEffectiveContext(session);

  // Chặn cứng xung đột 0A: nếu đang 0A nhưng hợp đồng không phải 0A → lỗi bất biến!
  if (session.feasibility.energy0A && !contract.isRecovery0A) {
    throw new Error('Xung đột 0A: Không thể xác nhận hợp đồng đột phá phi-0A khi người dùng đang ở trạng thái 0A Dưỡng Thân.');
  }

  const checks = contract.criteriaSnapshot.map((_, i) => Boolean(criteriaChecked[i]));

  // Nhánh 1: Người dùng chọn rõ "Hoàn tất mô phỏng luồng giao diện" (không khai báo bằng chứng thật)
  if (simulationOnly) {
    const detail = {
      status: 'flow_completed_simulation',
      label: OUTCOME_STATES.flow_completed_simulation.label,
      gateName: contract.gateName,
      contractId: contract.contractId,
      timeWindowMet: false,
      elapsedHours: 0,
      requiredWindowHours: contract.minWindowHours,
      reasons: ['Bạn đang chạy thử luồng mô phỏng trong cùng 1 phiên để trải nghiệm cơ chế — hệ thống KHÔNG cấp chứng thực năng lực ngoài đời.']
    };
    const updatedContract = Object.freeze({ ...contract, outcomeStatus: 'flow_completed_simulation' });
    return {
      ...session,
      stage: 6,
      activeContract: updatedContract,
      criteriaChecked: checks,
      outcomeStatus: 'flow_completed_simulation',
      outcomeDetail: detail,
      realWorldVerified: false,
      verified: false,
      auditLog: [
        ...session.auditLog,
        {
          at: 'Bước 6',
          stage: 6,
          event: `Chốt trạng thái [${detail.status}] cho ${contract.contractId}`,
          note: detail.reasons[0]
        }
      ]
    };
  }

  // Kiểm tra các tiêu chí nhị phân
  if (!checks.every(Boolean)) {
    throw new Error('Cần đánh dấu hoàn tất đủ các tiêu chí nhị phân đã khóa trước khi gửi hồ sơ bằng chứng (hoặc chọn nút Hoàn tất mô phỏng luồng).');
  }

  // Kiểm tra con trỏ bằng chứng theo chuẩn cấu trúc (CHẶN "abcdef" & chuỗi rác)
  const ptrCheck = validateWitnessPointer(witnessType, witnessPointer);
  if (!ptrCheck.valid) {
    throw new Error(ptrCheck.reason);
  }

  // Kiểm tra thẩm định AI (C2: không ép aiDefenseMandatory cũ sang Cổng Phục Hồi 0A)
  const effectiveAiUsed = contract.isRecovery0A ? Boolean(aiUsed) : Boolean(aiUsed || session.aiDefenseMandatory);
  const aiCheck = evaluateAiCollaborationAudit({ aiUsed: effectiveAiUsed, aiAudit, aiDefenseText });
  if (!aiCheck.passedStructuralCheck) {
    throw new Error(aiCheck.reason);
  }

  // Tính thời gian thực đã trôi qua so với mốc T0 của đúng hợp đồng đang hiệu lực
  const t0Ms = Date.parse(contract.t0LockedAt);
  const subMs = Date.parse(submittedAt);
  const elapsedHours = Number.isFinite(t0Ms) && Number.isFinite(subMs) ? Math.max(0, (subMs - t0Ms) / 3600000) : 0;
  const timeWindowMet = elapsedHours >= contract.minWindowHours;

  const reasons = [];
  let outcomeStatus = 'evidence_pending_review';

  if (!contract.relevance?.relevant) {
    outcomeStatus = 'self_reported_outcome';
    reasons.push('Cam kết thực hành ở Bước 3 bị cảnh báo thiếu liên quan với mục tiêu hiện tại → chỉ ghi nhận ở mức Khai báo tự thân, không đủ chuẩn hàng chờ thẩm định.');
  }
  if (!timeWindowMet) {
    reasons.push(
      `Chưa đủ cửa sổ thời gian của hợp đồng đã khóa (mới trôi qua ${elapsedHours.toFixed(1)} giờ / yêu cầu tối thiểu ${contract.minWindowHours} giờ [${Math.round(contract.minWindowHours / 24)} ngày — Tham số thiết kế]). Trong cùng 1 phiên, hệ thống KHÔNG cấp chứng thực năng lực ngoài đời.`
    );
  }
  if (contract.isRecovery0A) {
    reasons.push('Đây là Cổng Phục Hồi Nền 0A (Dưỡng Thân), không phải cổng đột phá cảnh giới.');
  } else {
    reasons.push('Nguyên mẫu cục bộ ngoại tuyến chỉ kiểm tra tính đầy đủ cấu trúc con trỏ và thời gian — cần thẩm định độc lập ngoài đời (kỳ thi / người dùng thật / đồng nghiệp / test tự động) để đạt mức Đã chứng thực.');
  }

  // Ngay cả khi pointer hợp lệ: trong 1 phiên chưa qua cửa sổ thời gian hoặc chưa có externalAudit → KHÔNG BAO GIỜ là verified_real_world!
  if (!timeWindowMet && outcomeStatus === 'evidence_pending_review') {
    // Vẫn ghi nhận là bằng chứng chờ thẩm định + chờ đủ cửa sổ thời gian, nhưng realWorldVerified = false
    outcomeStatus = 'evidence_pending_review';
  }

  const detail = {
    status: outcomeStatus,
    label: OUTCOME_STATES[outcomeStatus].label,
    gateName: contract.gateName,
    contractId: contract.contractId,
    isRecovery0A: contract.isRecovery0A,
    pointerFormat: ptrCheck.format,
    aiAuditSummary: aiCheck.summary,
    timeWindowMet,
    elapsedHours: Number(elapsedHours.toFixed(2)),
    requiredWindowHours: contract.minWindowHours,
    reasons,
    cannotVerifyOffline: [
      'Không truy cập Internet để mở URL hay kiểm tra nội dung thực bên trong commit/tệp.',
      'Không đánh giá được chất lượng chuyên môn thực sự của sản phẩm hay độ chính xác của câu trả lời kỹ thuật.'
    ]
  };

  const updatedContract = Object.freeze({
    ...contract,
    outcomeStatus,
    submittedAt,
    witnessType: String(witnessType).trim(),
    witnessPointer: String(witnessPointer).trim()
  });

  return {
    ...session,
    stage: 6,
    activeContract: updatedContract,
    witnessType: updatedContract.witnessType,
    witnessPointer: updatedContract.witnessPointer,
    aiUsed: effectiveAiUsed,
    aiAudit: aiAudit ? { ...aiAudit } : session.aiAudit,
    aiDefenseText: String(aiDefenseText || '').trim(),
    criteriaChecked: checks,
    outcomeStatus,
    outcomeDetail: detail,
    realWorldVerified: false,
    verified: false,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Bước 6',
        stage: 6,
        event: `Ghi nhận hồ sơ [${outcomeStatus}] cho ${contract.contractId} (realWorldVerified = false)`,
        note: `Cổng: ${contract.gateName} · Nhân chứng: ${updatedContract.witnessType} (${updatedContract.witnessPointer})`
      }
    ]
  };
}

// Đường duy nhất hợp lệ để nâng lên verified_real_world: đủ cửa sổ thời gian + có biên bản thẩm định độc lập đạt (dùng cho đối chiếu kiến trúc & kiểm định)
export function applyExternalAudit(session, { auditorName, auditResult, notes = '', auditedAt = new Date().toISOString() } = {}) {
  const contract = session.activeContract;
  if (!contract || session.outcomeStatus !== 'evidence_pending_review') {
    throw new Error('Chỉ có thể áp dụng kết quả thẩm định độc lập cho hợp đồng đang ở trạng thái evidence_pending_review.');
  }
  if (session.feasibility.energy0A && !contract.isRecovery0A) {
    throw new Error('Xung đột 0A: Không thể chứng thực đột phá phi-0A trong trạng thái 0A.');
  }
  const t0Ms = Date.parse(contract.t0LockedAt);
  const audMs = Date.parse(auditedAt);
  const elapsedHours = Number.isFinite(t0Ms) && Number.isFinite(audMs) ? (audMs - t0Ms) / 3600000 : 0;
  if (elapsedHours < contract.minWindowHours) {
    throw new Error(
      `Chưa đủ cửa sổ thời gian hợp đồng (${elapsedHours.toFixed(1)}h / ${contract.minWindowHours}h) — không thể chứng thực sớm.`
    );
  }
  if (!String(auditorName || '').trim()) {
    throw new Error('Cần ghi rõ nguồn thẩm định độc lập (đồng nghiệp, kỳ thi, bộ kiểm thử tự động hoặc chuyên gia).');
  }

  const passed = auditResult === 'passed';
  const nextStatus = passed ? 'verified_real_world' : 'self_reported_outcome';
  const updatedContract = Object.freeze({
    ...contract,
    outcomeStatus: nextStatus,
    verifiedAt: passed ? auditedAt : null,
    externalAudit: { auditorName: String(auditorName).trim(), auditResult, notes: String(notes || '').trim(), auditedAt }
  });

  return {
    ...session,
    activeContract: updatedContract,
    outcomeStatus: nextStatus,
    outcomeDetail: {
      ...(session.outcomeDetail || {}),
      status: nextStatus,
      label: OUTCOME_STATES[nextStatus].label,
      timeWindowMet: true,
      elapsedHours: Number(elapsedHours.toFixed(2)),
      externalAudit: updatedContract.externalAudit
    },
    realWorldVerified: passed,
    verified: passed,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Thẩm định độc lập',
        stage: 6,
        event: passed
          ? `Chứng thực ngoài đời ĐẠT cho ${contract.contractId} bởi ${updatedContract.externalAudit.auditorName}`
          : `Thẩm định độc lập CHƯA ĐẠT cho ${contract.contractId}`,
        note: notes || `Thời gian thực: ${elapsedHours.toFixed(1)}h >= ${contract.minWindowHours}h.`
      }
    ]
  };
}

export function goToStage(session, targetStage) {
  const access = canAccessStage(session, targetStage);
  if (!access.allowed) {
    return {
      ...session,
      auditLog: [
        ...session.auditLog,
        {
          at: `Bước ${session.stage}`,
          stage: session.stage,
          event: `Chặn nhảy cóc sang Bước ${targetStage}`,
          note: access.reason
        }
      ]
    };
  }
  return { ...session, stage: Number(targetStage) };
}
