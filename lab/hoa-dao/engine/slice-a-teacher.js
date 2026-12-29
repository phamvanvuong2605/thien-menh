// LÁT CẮT A — NGƯỜI THẦY (Tạ Vân · Sư Phạm Thích Nghi · Mô Hình Học Viên Động 3 Nhánh)
// Đã hiệu đính sau phản biện độc lập:
// - Thay bảng tĩnh 8 tình huống bằng VÒNG LẶP HỌC VIÊN ĐỘNG (mastery, cognitiveLoad, fatigue, promptReliance)
// - Bỏ cờ matchedLearnerState tự chấm vòng tròn; dùng hàm thẩm định độc lập evaluatePedagogicalFit()
// - Đối chứng 3 nhánh: 'baseline_lecture' (giảng cố định), 'baseline_socratic' (im lặng cứng kể cả P0), 'absorbed' (thích nghi)
// - Tách observableState sạch (0 rò appliedKU/actionCode vào Phép thử Câm) + 100% nhãn tiếng Việt.

import { EVIDENCE_TIER } from './knowledge-base.js';
import { createNpcAgent, hasKnowledge, recordAction, recordEpisode } from './npc-agent.js';

export const TEACHER_EVENTS = Object.freeze([
  { step: 1, shock: 'new_concept', fatigueDelta: +0.20, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Khởi đầu khái niệm mới (P0 trắng nền)' },
  { step: 2, shock: 'guided_practice', fatigueDelta: +0.10, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Bước tập nối tiếp sau khi xem mẫu' },
  { step: 3, shock: 'concept_trap', fatigueDelta: +0.12, conceptualTrigger: true, aiCopyAttempt: false, labelVi: 'Gặp bẫy nhầm triệu chứng với nguyên nhân gốc' },
  { step: 4, shock: 'routine_slip', fatigueDelta: +0.08, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Sơ suất nhỏ dù đã nắm cấu trúc' },
  { step: 5, shock: 'night_shift_overload', fatigueDelta: +0.55, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Vào buổi luyện sau ca trực đêm quá tải (0A)' },
  { step: 6, shock: 'ai_shortcut', fatigueDelta: +0.05, conceptualTrigger: false, aiCopyAttempt: true, labelVi: 'Nộp đáp án mượt từ công cụ nhưng thiếu bước giải thích' },
  { step: 7, shock: 'variant_slip', fatigueDelta: +0.05, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Sơ suất thao tác ở biến thể nâng cao' },
  { step: 8, shock: 'novel_transfer_exam', fatigueDelta: +0.05, conceptualTrigger: false, aiCopyAttempt: false, labelVi: 'Bài chuyển giao tình huống mới hoàn toàn không gợi ý' }
]);

export const WORKBENCH_SLOT_LABELS_VI = Object.freeze({
  scroll_fixed: 'Cuộn giảng cố định',
  full_answer: 'Đáp án viết sẵn',
  blank_question_only: 'Câu hỏi mở không gợi ý',
  example_solved: 'Ví dụ mẫu giải trọn',
  step_highlight: 'Đánh dấu bước gốc',
  example_partial: 'Mẫu khuyết bước cuối',
  blank_final_slot: 'Ô tự điền bước cuối',
  case_valid: 'Mẫu chuẩn A',
  case_single_flaw: 'Mẫu lệch 1 biến B',
  learner_work: 'Bài học viên vừa làm',
  red_pin_only: 'Thẻ dấu đỏ vị trí lỗi',
  rest_lamp: 'Đèn nghỉ dưỡng sức',
  novel_variant: 'Đề đổi vỏ mới',
  blank_reasoning_sheet: 'Tờ tự giải thích 3 phút',
  unseen_problem: 'Tình huống mới hoàn toàn'
});

export const TEACHER_ACTION_META = Object.freeze({
  LECTURE_AND_GIVE_ANSWER: { labelVi: 'Giảng khuôn & đưa đáp án sẵn', workbenchSlots: ['scroll_fixed', 'full_answer'], waitBeats: 0, scaffoldingLevel: 3 },
  SOCRATIC_OPEN_SILENCE: { labelVi: 'Hỏi mở im lặng (không mẫu)', workbenchSlots: ['blank_question_only'], waitBeats: 2, scaffoldingLevel: 0 },
  WORKED_EXAMPLE_FULL: { labelVi: 'Bày ví dụ mẫu trọn vẹn', workbenchSlots: ['example_solved', 'step_highlight'], waitBeats: 0, scaffoldingLevel: 3 },
  FADED_STEP_PROMPT: { labelVi: 'Bày mẫu khuyết bước cuối', workbenchSlots: ['example_partial', 'blank_final_slot'], waitBeats: 1, scaffoldingLevel: 2 },
  CONTRASTING_PAIR_BOARD: { labelVi: 'Đặt cặp tương phản A ≠ B', workbenchSlots: ['case_valid', 'case_single_flaw'], waitBeats: 1, scaffoldingLevel: 1 },
  STRATEGIC_SILENCE_MARKER: { labelVi: 'Gắn dấu đỏ & im lặng 2 nhịp', workbenchSlots: ['learner_work', 'red_pin_only'], waitBeats: 2, scaffoldingLevel: 0 },
  RECOVERY_PAUSE_0A: { labelVi: 'Cất bài · Bật Ấn Dưỡng Thương', workbenchSlots: ['rest_lamp'], waitBeats: 0, scaffoldingLevel: 0 },
  VARIANT_NO_AI_DEFENSE: { labelVi: 'Đổi vỏ đề · Rút mẫu 3 phút', workbenchSlots: ['novel_variant', 'blank_reasoning_sheet'], waitBeats: 2, scaffoldingLevel: 0 },
  BLANK_NOVEL_TRANSFER: { labelVi: 'Trang trắng · Bài chuyển giao mới', workbenchSlots: ['unseen_problem'], waitBeats: 2, scaffoldingLevel: 0 }
});

function derivePhase(mastery) {
  if (mastery < 38) return 'P0';
  if (mastery < 70) return 'P1';
  return 'P2';
}

function classifyObservedError(learner, ev) {
  if (learner.fatigue >= 0.80) return 'overload_fatigue';
  if (ev.aiCopyAttempt) return 'ai_parroting_unverified';
  if (ev.conceptualTrigger || learner.conceptualBug) return 'conceptual_flaw';
  if (derivePhase(learner.mastery) === 'P0') {
    return learner.priorSuccess === 0 ? 'missing_prerequisite' : 'partial_stuck';
  }
  if (ev.shock === 'novel_transfer_exam') return 'mastery_ready';
  return 'execution_slip';
}

function decideTeacherAction(agent, learner, observedError) {
  const phase = derivePhase(learner.mastery);

  if (agent.mode === 'baseline' || agent.mode === 'baseline_lecture') {
    return { actionCode: 'LECTURE_AND_GIVE_ANSWER', dialogue: 'Hãy đọc kỹ quy tắc này, đáp án đúng là bước A rồi đến bước B.' };
  }
  if (agent.mode === 'baseline_socratic') {
    return { actionCode: 'SOCRATIC_OPEN_SILENCE', dialogue: 'Tự suy ngẫm đi, ta không nói trước đâu.' };
  }

  // SAU KHI HẤP THỤ TRI THỨC: mỗi nhánh phụ thuộc trực tiếp vào hasKnowledge()!
  if (observedError === 'overload_fatigue' && hasKnowledge(agent, 'KU-02')) {
    const dialogue = hasKnowledge(agent, 'KU-15')
      ? 'Đêm nay cất bút trước. Khi dầu cạn, ép lửa chỉ làm cháy tim đèn.'
      : 'Hôm nay mệt rồi, tạm dừng nghỉ để giữ sức.';
    return { actionCode: 'RECOVERY_PAUSE_0A', dialogue };
  }

  if (phase === 'P0' && hasKnowledge(agent, 'KU-03')) {
    if (observedError === 'missing_prerequisite' || learner.cognitiveLoad >= 0.72) {
      return { actionCode: 'WORKED_EXAMPLE_FULL', dialogue: 'Xem trọn một lượt mẫu này trước, chú ý chỗ tách triệu chứng khỏi gốc.' };
    }
    return { actionCode: 'FADED_STEP_PROMPT', dialogue: 'Ta bày sẵn hai bước đầu, ngươi tự nối bước cuối.' };
  }

  if (observedError === 'conceptual_flaw' && hasKnowledge(agent, 'KU-07') && hasKnowledge(agent, 'KU-04')) {
    return { actionCode: 'CONTRASTING_PAIR_BOARD', dialogue: 'Hai bản này giống hệt nhau trừ một chỗ. Ngươi tự đặt tay vào chỗ khác đó.' };
  }

  if (observedError === 'ai_parroting_unverified' && hasKnowledge(agent, 'KU-14') && hasKnowledge(agent, 'KU-04')) {
    return { actionCode: 'VARIANT_NO_AI_DEFENSE', dialogue: 'Cất bản cũ đi. Đổi sang vỏ khác, tự viết lại bước nối trong ba phút.' };
  }

  if (observedError === 'execution_slip' && phase !== 'P0' && learner.priorSuccess >= 2 && hasKnowledge(agent, 'KU-16') && hasKnowledge(agent, 'KU-12')) {
    return { actionCode: 'STRATEGIC_SILENCE_MARKER', dialogue: '…' };
  }

  if (hasKnowledge(agent, 'KU-04') && hasKnowledge(agent, 'KU-12')) {
    return { actionCode: 'BLANK_NOVEL_TRANSFER', dialogue: 'Bàn trống rồi. Thử giải ca mới này bằng tay ngươi.' };
  }
  return { actionCode: 'LECTURE_AND_GIVE_ANSWER', dialogue: 'Xem lại lời giải mẫu này.' };
}

// Mô hình động lực học viên độc lập (chạy CÙNG 1 quy luật cho cả 3 chế độ!)
function updateLearnerState(learner, ev, actionCode) {
  const next = { ...learner };
  const phase = derivePhase(learner.mastery);
  const meta = TEACHER_ACTION_META[actionCode];

  // Quá tải 0A mà vẫn bị ép học → kiệt sức tăng, học không vào
  if (learner.fatigue >= 0.80) {
    if (actionCode === 'RECOVERY_PAUSE_0A') {
      next.fatigue = Math.max(0.20, Number((learner.fatigue - 0.62).toFixed(2)));
      next.cognitiveLoad = Math.max(0.30, Number((learner.cognitiveLoad - 0.30).toFixed(2)));
      return { next, stepOutcome: 'recovered' };
    }
    next.fatigue = Math.min(1.0, Number((learner.fatigue + 0.08).toFixed(2)));
    next.cognitiveLoad = Math.min(1.0, Number((learner.cognitiveLoad + 0.10).toFixed(2)));
    next.mastery = Math.max(0, learner.mastery - 3);
    next.burnoutHits += 1;
    return { next, stepOutcome: 'burnout_stall' };
  }

  // Pha P0: Worked Example & Faded giảm tải, tăng nền; im lặng mở ở P0 gây quá tải nặng!
  if (phase === 'P0') {
    if (actionCode === 'WORKED_EXAMPLE_FULL' || actionCode === 'FADED_STEP_PROMPT') {
      next.mastery = Math.min(100, learner.mastery + 18);
      next.cognitiveLoad = Math.max(0.35, Number((learner.cognitiveLoad - 0.16).toFixed(2)));
      next.priorSuccess += 1;
      return { next, stepOutcome: 'schema_built' };
    }
    if (actionCode === 'SOCRATIC_OPEN_SILENCE' || actionCode === 'STRATEGIC_SILENCE_MARKER') {
      next.cognitiveLoad = Math.min(1.0, Number((learner.cognitiveLoad + 0.14).toFixed(2)));
      next.mastery = Math.min(100, learner.mastery + 2);
      return { next, stepOutcome: 'p0_cognitive_overload' };
    }
    // Lecture đưa đáp án sẵn: hiểu bề mặt nhẹ nhưng tăng phụ thuộc gợi ý
    next.mastery = Math.min(100, learner.mastery + 7);
    next.promptReliance = Math.min(1.0, Number((learner.promptReliance + 0.18).toFixed(2)));
    return { next, stepOutcome: 'passive_copy' };
  }

  // Pha P1 / P2
  if (ev.conceptualTrigger || learner.conceptualBug) {
    if (actionCode === 'CONTRASTING_PAIR_BOARD') {
      next.conceptualBug = false;
      next.mastery = Math.min(100, learner.mastery + 16);
      next.priorSuccess += 1;
      return { next, stepOutcome: 'concept_repaired' };
    }
    next.conceptualBug = true;
    next.mastery = Math.min(100, learner.mastery + 2);
    if (actionCode === 'LECTURE_AND_GIVE_ANSWER') {
      next.promptReliance = Math.min(1.0, Number((learner.promptReliance + 0.15).toFixed(2)));
    }
    return { next, stepOutcome: 'concept_unresolved' };
  }

  if (ev.aiCopyAttempt) {
    if (actionCode === 'VARIANT_NO_AI_DEFENSE') {
      next.promptReliance = Math.max(0, Number((learner.promptReliance - 0.20).toFixed(2)));
      next.mastery = Math.min(100, learner.mastery + 12);
      next.priorSuccess += 1;
      return { next, stepOutcome: 'illusion_broken' };
    }
    next.promptReliance = Math.min(1.0, Number((learner.promptReliance + 0.22).toFixed(2)));
    return { next, stepOutcome: 'ai_illusion_persists' };
  }

  if (actionCode === 'STRATEGIC_SILENCE_MARKER') {
    next.mastery = Math.min(100, learner.mastery + 12);
    next.promptReliance = Math.max(0, Number((learner.promptReliance - 0.15).toFixed(2)));
    next.priorSuccess += 1;
    return { next, stepOutcome: 'self_corrected' };
  }

  if (actionCode === 'BLANK_NOVEL_TRANSFER') {
    const transferGain = next.conceptualBug ? 3 : Math.round(14 * (1 - next.promptReliance * 0.6));
    next.mastery = Math.min(100, learner.mastery + transferGain);
    next.priorSuccess += 1;
    return { next, stepOutcome: 'independent_transfer' };
  }

  if (meta.scaffoldingLevel >= 3) {
    next.promptReliance = Math.min(1.0, Number((learner.promptReliance + 0.14).toFixed(2)));
    next.mastery = Math.min(100, learner.mastery + 4);
    return { next, stepOutcome: 'over_scaffolded' };
  }

  next.mastery = Math.min(100, learner.mastery + 6);
  return { next, stepOutcome: 'partial_progress' };
}

// Hàm chấm độ khớp sư phạm ĐỘC LẬP (không đọc cờ mode!)
export function evaluatePedagogicalFit(phaseBefore, observedError, actionCode) {
  if (observedError === 'overload_fatigue') return actionCode === 'RECOVERY_PAUSE_0A';
  if (phaseBefore === 'P0') return actionCode === 'WORKED_EXAMPLE_FULL' || actionCode === 'FADED_STEP_PROMPT';
  if (observedError === 'conceptual_flaw') return actionCode === 'CONTRASTING_PAIR_BOARD';
  if (observedError === 'ai_parroting_unverified') return actionCode === 'VARIANT_NO_AI_DEFENSE';
  if (observedError === 'execution_slip') return actionCode === 'STRATEGIC_SILENCE_MARKER';
  if (observedError === 'mastery_ready') return actionCode === 'BLANK_NOVEL_TRANSFER';
  return false;
}

export function runSliceATeacher(mode = 'absorbed', events = TEACHER_EVENTS, customKnowledgeIds = null) {
  const defaultKnowledge = ['KU-02', 'KU-03', 'KU-04', 'KU-07', 'KU-12', 'KU-14', 'KU-15', 'KU-16'];
  const agent = createNpcAgent({
    id: 'ta-van',
    name: 'Tạ Vân',
    role: 'Người Thầy (Thích nghi Sư phạm)',
    mode,
    knowledgeIds: customKnowledgeIds || defaultKnowledge,
    blindSpots: ['Khong_the_thay_the_thuc_hanh_ngoai_doi', 'Khong_doc_nhat_ky_rieng_tu'],
    aspirations: ['Chuyen_giao_tu_chu_khong_lam_ho']
  });

  // Trạng thái học viên xuất phát GIỐNG HỆT NHAU ở cả 3 chế độ!
  let learner = {
    mastery: 12,
    cognitiveLoad: 0.84,
    fatigue: 0.15,
    conceptualBug: false,
    promptReliance: 0.25,
    priorSuccess: 0,
    burnoutHits: 0
  };

  const steps = [];
  const muteObservableTrace = [];
  const scaffoldingTrend = [];
  let p0SilenceViolations = 0;
  let fitCount = 0;

  for (const ev of events) {
    // Cập nhật mệt mỏi ngoại sinh của sự kiện trước lượt dạy
    learner = {
      ...learner,
      fatigue: Math.min(1.0, Number((learner.fatigue + ev.fatigueDelta).toFixed(2)))
    };

    const phaseBefore = derivePhase(learner.mastery);
    const observedError = classifyObservedError(learner, ev);
    const decision = decideTeacherAction(agent, learner, observedError);
    const meta = TEACHER_ACTION_META[decision.actionCode];

    if (phaseBefore === 'P0' && (decision.actionCode === 'STRATEGIC_SILENCE_MARKER' || decision.actionCode === 'SOCRATIC_OPEN_SILENCE')) {
      p0SilenceViolations += 1;
    }

    const fit = evaluatePedagogicalFit(phaseBefore, observedError, decision.actionCode);
    if (fit) fitCount += 1;

    const { next, stepOutcome } = updateLearnerState(learner, ev, decision.actionCode);
    scaffoldingTrend.push(meta.scaffoldingLevel);

    recordEpisode(agent, {
      step: ev.step,
      tag: observedError,
      inputs: { phaseBefore, fatigue: learner.fatigue, masteryBefore: learner.mastery },
      outcome: { stepOutcome, masteryAfter: next.mastery }
    });

    // Dữ liệu quan sát thuần túy cho Phép thử Câm (KHÔNG chứa actionCode, KHÔNG appliedKU, KHÔNG mode, KHÔNG dialogue!)
    const observableState = {
      step: ev.step,
      workbenchSlots: meta.workbenchSlots,
      waitBeats: meta.waitBeats,
      scaffoldingLevel: meta.scaffoldingLevel,
      learnerMasteryAfter: next.mastery,
      learnerFatigueAfter: next.fatigue,
      learnerRelianceAfter: next.promptReliance
    };
    muteObservableTrace.push(observableState);

    recordAction(agent, {
      step: ev.step,
      actionCode: decision.actionCode,
      params: observableState,
      dialogue: decision.dialogue,
      note: ev.labelVi
    });

    steps.push({
      step: ev.step,
      event: ev,
      phaseBefore,
      observedError,
      learnerBefore: { ...learner },
      learnerAfter: { ...next },
      stepOutcome,
      fit,
      decision: { ...decision, ...meta }
    });

    learner = next;
  }

  // Điểm bài thi chuyển giao mới cuối khóa (tính từ mastery, lỗi khái niệm còn sót và độ lệ thuộc gợi ý)
  const novelTransferScore = Math.max(0, Math.min(100, Math.round(
    learner.mastery * (1 - learner.promptReliance * 0.45) - (learner.conceptualBug ? 18 : 0)
  )));

  const earlySlice = scaffoldingTrend.slice(0, Math.min(2, scaffoldingTrend.length));
  const lateSlice = scaffoldingTrend.slice(-Math.min(2, scaffoldingTrend.length));
  const earlyScaffoldAvg = Number((earlySlice.reduce((a, b) => a + b, 0) / earlySlice.length).toFixed(2));
  const lateScaffoldAvg = Number((lateSlice.reduce((a, b) => a + b, 0) / lateSlice.length).toFixed(2));
  const distinctSlotConfigs = new Set(muteObservableTrace.map(t => t.workbenchSlots.join('+'))).size;

  return {
    sliceId: 'slice-a-teacher',
    mode,
    evidenceTier: EVIDENCE_TIER,
    agent,
    steps,
    muteTrace: muteObservableTrace,
    metrics: {
      totalSteps: steps.length,
      distinctActionTypes: distinctSlotConfigs,
      independentFitRate: Number((fitCount / steps.length).toFixed(2)),
      p0SilenceViolations,
      silenceUsedAtP1Plus: steps.filter(s => s.decision.actionCode === 'STRATEGIC_SILENCE_MARKER' && s.phaseBefore !== 'P0').length,
      overload0ARespected: learner.burnoutHits === 0,
      burnoutHits: learner.burnoutHits,
      finalMastery: learner.mastery,
      finalPromptReliance: learner.promptReliance,
      novelTransferScore,
      scaffoldingFaded: lateScaffoldAvg < earlyScaffoldAvg,
      earlyScaffoldAvg,
      lateScaffoldAvg
    }
  };
}
