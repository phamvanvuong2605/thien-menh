// Máy trạng thái 6 bước Truyền Đạo (DOM-independent).
// Khóa tuần tự nghiêm ngặt (C2): không thể nhảy cóc sang Bước 6 khi chưa khóa T0 và chưa nhận phản hồi.

import { NODE_MAP, fallbackFor, prerequisiteChain, retrieveKnowledge } from './knowledge-graph.js';
import { evaluateResourceFeasibility, respondToPlayerDecision, validateStatement } from './tri-nhan.js';
import { SCENARIOS, createCustomScenario } from './scenarios.js';

export const STAGES = Object.freeze([
  { id: 1, key: 'diagnose', title: '1. Nhận diện vấn đề', short: 'Nhận diện' },
  { id: 2, key: 'knowledge', title: '2. Tri thức & Danh sư', short: 'Tri thức' },
  { id: 3, key: 'practice', title: '3. Hướng dẫn thực hành', short: 'Thực hành' },
  { id: 4, key: 'feedback', title: '4. Nhận phản hồi', short: 'Phản hồi' },
  { id: 5, key: 'adjust', title: '5. Điều chỉnh phương pháp', short: 'Điều chỉnh' },
  { id: 6, key: 'verify', title: '6. Kiểm chứng thành quả', short: 'Kiểm chứng' }
]);

// Kiểm soát điều kiện mở khóa từng bước (chặn nhảy cóc lấy dấu kiểm chứng giả — C2)
export function canAccessStage(session, targetStage) {
  const step = Number(targetStage);
  if (!Number.isInteger(step) || step < 1 || step > 6) {
    return { allowed: false, reason: 'Bước không hợp lệ.' };
  }
  if (step <= 3) return { allowed: true };
  if (step === 4) {
    if (!session.t0LockedAt || !session.practiceNote) {
      return { allowed: false, reason: 'Cần hoàn tất Bước 3 (khóa T0 & ghi cam kết thực hành) trước khi vào Bước 4.' };
    }
    return { allowed: true };
  }
  if (step === 5 || step === 6) {
    if (!session.t0LockedAt || !session.practiceNote) {
      return { allowed: false, reason: 'Cần hoàn tất Bước 3 (khóa mốc T0) trước.' };
    }
    if (!session.selectedFeedbackId) {
      return { allowed: false, reason: 'Cần chọn phản hồi thực tế ở Bước 4 trước khi điều chỉnh/kiểm chứng.' };
    }
    return { allowed: true };
  }
  return { allowed: false, reason: 'Chưa đủ điều kiện mở bước này.' };
}

export function isStageCompleted(session, stepId) {
  if (stepId === 1) return session.stage > 1 || session.statements.some(s => s.playerDecision !== null);
  if (stepId === 2) return session.stage > 2 || Boolean(session.t0LockedAt);
  if (stepId === 3) return Boolean(session.t0LockedAt && session.practiceNote);
  if (stepId === 4) return Boolean(session.selectedFeedbackId);
  if (stepId === 5) return Boolean(session.selectedFeedbackId && session.adjustedNodeId);
  if (stepId === 6) return Boolean(session.verified);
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
    practiceNote: '',
    t0LockedAt: null,
    selectedFeedbackId: null,
    feedbackCustomNote: '',
    adjustedNodeId: null,
    adjustmentNote: '',
    adjustmentVoice: '',
    witnessType: '',
    witnessPointer: '',
    aiUsed: false,
    aiDefenseMandatory: false,
    aiDefenseText: '',
    aiDefensePasteBlocked: 0,
    criteriaChecked: scenario.verification.t1Criteria.map(() => false),
    verified: false,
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

export function updateResources(session, patch) {
  const nextResources = { ...session.resources, ...patch };
  const feasibility = evaluateResourceFeasibility(nextResources);
  const directVoiceOptIn = session.directVoiceOptIn && !feasibility.energy0A;
  let selectedNodeId = session.selectedNodeId;
  if (feasibility.energy0A && !NODE_MAP[selectedNodeId]?.safe_for_0a) {
    selectedNodeId = 'tkc.k01.recovery-floor';
  }
  return {
    ...session,
    resources: nextResources,
    feasibility,
    directVoiceOptIn,
    selectedNodeId,
    auditLog: [
      ...session.auditLog,
      {
        at: `Bước ${session.stage}`,
        stage: session.stage,
        event: 'Cập nhật Bảng Kiểm Nguồn Lực 4 Câu',
        note: feasibility.energy0A
          ? 'Phát hiện 0A Dưỡng Thân → tự động khóa chế độ Trực Ngôn, ưu tiên hồi phục & hiện ranh giới Duty of Care.'
          : feasibility.antiBlameNote
      }
    ]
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
          note: 'Trạng thái 0A Dưỡng Thân đang hoạt động — hệ thống tuyệt đối không bật giọng chất vấn gay gắt.'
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

  // Tránh spam auditLog khi bấm trùng quyết định cũ (trừ edit có nội dung mới)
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
      // Cấp 1: KHÔNG ghi đè text gốc, chỉ gắn correctionNote song song!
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

  // Mọi lần bác bỏ Giả thuyết Cấp 2 đều phải khóa phương pháp liên kết 30 ngày (kể cả bác bỏ lần 2 — C3 #3)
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
      // Hết giả thuyết có sẵn → lùi về Cấp 3 mở và xoay sang nút còn lại chưa bị bác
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
    situation: session.scenario.situation,
    energy0A: session.feasibility.energy0A,
    rejectedMethods: session.rejectedMethods,
    limit: 3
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

export function recordPractice(session, note, nowIso = '2026-12-29T09:00:00.000Z') {
  const clean = String(note || '').trim();
  if (clean.length < 12) {
    throw new Error('Hãy ghi cụ thể ít nhất 12 ký tự mô tả hành động thực hành của bạn.');
  }
  return {
    ...session,
    practiceNote: clean,
    t0LockedAt: session.t0LockedAt || nowIso,
    stage: 4,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Bước 3',
        stage: 3,
        event: 'Khóa mốc T0 & ghi cam kết thực hành thật',
        note: clean
      }
    ]
  };
}

export function submitFeedback(session, feedbackId, customNote = '') {
  const access = canAccessStage(session, 4);
  if (!access.allowed) throw new Error(access.reason);

  const fb = session.scenario.feedbackOptions.find(f => f.id === feedbackId);
  if (!fb) throw new Error('Tình huống phản hồi không hợp lệ.');

  let nextFeasibility = session.feasibility;
  let nextResources = session.resources;
  let directVoiceOptIn = session.directVoiceOptIn;
  if (fb.kind === 'burnout') {
    nextResources = { ...session.resources, sleepQuality: 'depleted' };
    nextFeasibility = evaluateResourceFeasibility(nextResources);
    directVoiceOptIn = false;
  }

  const candidateAdj =
    fb.adjustmentNodeId ||
    fallbackFor(session.selectedNodeId, {
      energy0A: nextFeasibility.energy0A,
      rejectedMethods: session.rejectedMethods
    })?.id;

  // C3 #1: Đồng bộ tuyệt đối lời khuyên & giọng khi chốt an toàn 0A ép về recovery-floor
  const forcedTo0A = nextFeasibility.energy0A && !NODE_MAP[candidateAdj]?.safe_for_0a;
  const adjustedNodeId = forcedTo0A ? 'tkc.k01.recovery-floor' : candidateAdj || session.selectedNodeId;
  const adjustmentNote = forcedTo0A
    ? 'Chốt an toàn 0A Dưỡng Thân đang bật: Hệ thống tạm hoãn bước mở rộng/đối chứng áp lực cao để ưu tiên phục hồi giấc ngủ và cắt tải 7 ngày trước.'
    : fb.adjustmentNote;
  const adjustmentVoice = forcedTo0A
    ? 'Thân đang cạn lực thì không ép bước gấp. Giữ trọn giấc ngủ bảy ngày cho mạch êm lại, rồi mới mang đồ ra thử ngoài đời.'
    : fb.vanDaoLine;

  // C3 #2: Nếu phản hồi là ai_illusion → tự động bật & khóa bắt buộc Bản Tự Bảo Vệ không AI!
  const aiDefenseMandatory = session.aiDefenseMandatory || fb.kind === 'ai_illusion';
  const aiUsed = session.aiUsed || aiDefenseMandatory;
  const cleanCustom = String(customNote || '').trim().slice(0, 240);

  return {
    ...session,
    resources: nextResources,
    feasibility: nextFeasibility,
    directVoiceOptIn,
    selectedFeedbackId: fb.id,
    feedbackCustomNote: cleanCustom,
    adjustedNodeId,
    adjustmentNote,
    adjustmentVoice,
    aiUsed,
    aiDefenseMandatory,
    stage: 5,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Bước 4 → 5',
        stage: 5,
        event: `Nhận phản hồi [${fb.kind}] → Tự động điều chỉnh phương pháp`,
        note: `${fb.diagnosis} → Chuyển sang: ${NODE_MAP[adjustedNodeId]?.title_world || adjustedNodeId}${cleanCustom ? ` · Ghi chú thêm: "${cleanCustom}"` : ''}`
      }
    ]
  };
}

function validAiDefenseText(text) {
  const clean = String(text || '').trim();
  if (clean.length < 40) return false;
  const words = clean.split(/\s+/).filter(w => w.length >= 2);
  const uniqueWords = new Set(words.map(w => w.toLocaleLowerCase('vi')));
  return words.length >= 8 && uniqueWords.size >= 6;
}

export function completeVerification(
  session,
  { witnessType, witnessPointer, aiUsed = false, aiDefenseText = '', criteriaChecked = [] }
) {
  // C2: Chặn cứng nhảy cóc xác minh khi chưa khóa T0 và chưa qua Bước 4
  const access = canAccessStage(session, 6);
  if (!access.allowed) throw new Error(access.reason);

  const cleanType = String(witnessType || '').trim();
  const cleanPtr = String(witnessPointer || '').trim();
  const cleanDef = String(aiDefenseText || '').trim();
  const effectiveAiUsed = Boolean(aiUsed || session.aiDefenseMandatory);
  const checks = session.scenario.verification.t1Criteria.map((_, i) => Boolean(criteriaChecked[i]));

  if (!cleanType || cleanPtr.length < 6) {
    throw new Error('Hợp đồng 3 Lớp yêu cầu chọn 1 trong 4 Loại Nhân chứng Ngoại sinh và ghi rõ con trỏ bằng chứng (>= 6 ký tự).');
  }
  if (effectiveAiUsed && !validAiDefenseText(cleanDef)) {
    throw new Error('Bản Tự Bảo Vệ không AI yêu cầu tự gõ tối thiểu 40 ký tự và ít nhất 8 từ có nghĩa (không chấp nhận lặp ký tự vô nghĩa).');
  }
  if (!checks.every(Boolean)) {
    throw new Error('Cần hoàn tất đủ các tiêu chí nhị phân đã khóa trước khi xác nhận vòng kiểm chứng.');
  }

  return {
    ...session,
    stage: 6,
    witnessType: cleanType,
    witnessPointer: cleanPtr,
    aiUsed: effectiveAiUsed,
    aiDefenseText: cleanDef,
    criteriaChecked: checks,
    verified: true,
    auditLog: [
      ...session.auditLog,
      {
        at: 'Bước 6',
        stage: 6,
        event: 'Hoàn tất kiểm chứng Hợp đồng 3 Lớp (Gương Soi Danh Dự)',
        note: `Nhân chứng: ${cleanType} (${cleanPtr})${effectiveAiUsed ? ' · Đã nộp Bản Tự Bảo Vệ không AI.' : ''}`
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
