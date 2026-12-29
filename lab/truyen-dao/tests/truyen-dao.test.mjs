import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import {
  KNOWLEDGE_NODES,
  NODE_MAP,
  prerequisiteChain,
  retrieveKnowledge,
  searchKnowledgeBase,
  validateKnowledgeGraph
} from '../engine/knowledge-graph.js';
import { evaluateResourceFeasibility, validateStatement } from '../engine/tri-nhan.js';
import { DOMAIN_TRACKS, getDomainTrack } from '../engine/domain-tracks.js';
import { PEDAGOGY_TOOLS, runPedagogyTool } from '../engine/pedagogy-tools.js';
import { analyzeOutOfScriptProblem } from '../engine/query-router.js';
import { DAY1_DOORS, RECOVERY_0A_BUNDLE, SCENARIOS } from '../engine/scenarios.js';
import {
  OUTCOME_STATES,
  applyExternalAudit,
  attachToolOutputToSession,
  canAccessStage,
  completeVerification,
  decideOnStatement,
  evaluateAiCollaborationAudit,
  getEffectiveContext,
  getKnowledgeBundle,
  goToStage,
  initSession,
  recordPractice,
  setDirectVoice,
  startCustomSession,
  submitFeedback,
  updateResources,
  validateWitnessPointer
} from '../engine/pedagogy-loop.js';

const stripComments = src => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('TD-INV-05 (Đợt 2): Tàng Kinh Các v1 có 18 nút chuẩn 6 chiều, ánh xạ Luyện Tâm, nguồn truy xuất & DAG không chu trình', () => {
  const res = validateKnowledgeGraph(KNOWLEDGE_NODES);
  assert.equal(res.valid, true, `Lỗi lược đồ Tàng Kinh Các v1: ${res.errors.join('; ')}`);
  assert.equal(KNOWLEDGE_NODES.length, 18);

  const chain = prerequisiteChain('tkc.k08.bottleneck-leverage');
  assert.equal(chain[0].id, 'tkc.k01.recovery-floor');
  assert.equal(chain.at(-1).id, 'tkc.k08.bottleneck-leverage');

  const safe0a = searchKnowledgeBase({ onlySafe0A: true });
  assert.ok(safe0a.length >= 3);
  assert.equal(safe0a.every(n => n.safe_for_0a), true);

  const aiSearch = searchKnowledgeBase({ query: 'biên răng cưa' });
  assert.equal(aiSearch.some(n => n.id === 'tkc.k10.audited-ai-leverage'), true);

  // Kiểm thử phát hiện chu trình
  const cyclic = [
    { ...KNOWLEDGE_NODES[0], id: 'a', prerequisites: ['b'], complements: [], contrasts_with: [], fallback_when_failed: ['b'] },
    { ...KNOWLEDGE_NODES[0], id: 'b', prerequisites: ['a'], complements: [], contrasts_with: [], fallback_when_failed: ['a'] }
  ];
  assert.equal(validateKnowledgeGraph(cyclic).valid, false);
});

test('TD-INV-01 & TD-INV-06: Toàn bộ mã nguồn lab/truyen-dao không đọc diary và cô lập 100% khỏi Web Storage sản phẩm', async () => {
  const engineFiles = [
    '../engine/knowledge-graph.js',
    '../engine/tri-nhan.js',
    '../engine/domain-tracks.js',
    '../engine/pedagogy-tools.js',
    '../engine/query-router.js',
    '../engine/scenarios.js',
    '../engine/pedagogy-loop.js',
    '../app.js'
  ];
  for (const rel of engineFiles) {
    const raw = await readFile(new URL(rel, import.meta.url), 'utf8');
    const code = stripComments(raw);
    assert.equal(/\blocalStorage\b|\bsessionStorage\b/.test(code), false, `${rel} không được dùng Web Storage sản phẩm`);
    assert.equal(/\.diary\b/.test(code), false, `${rel} không được đọc trường diary`);
  }
  const r1 = retrieveKnowledge({ situation: 'lost_direction', energy0A: false });
  const r2 = retrieveKnowledge({ situation: 'lost_direction', energy0A: false, diary: 'nội dung nhạy cảm tuyệt mật' });
  assert.deepEqual(
    r1.map(x => x.node.id),
    r2.map(x => x.node.id)
  );
});

test('TD-INV-02: Chuẩn 3 tầng nhận thức luận yêu cầu Cấp 1 có >=5 sự kiện trong >=14 ngày', () => {
  assert.equal(SCENARIOS.length, 3);
  for (const sc of SCENARIOS) {
    for (const st of sc.statements) {
      assert.equal(validateStatement(st).valid, true, `${sc.id}/${st.id} sai chuẩn 3 tầng`);
    }
  }
  assert.equal(validateStatement({ epistemicLevel: 'evidenced', eventCount: 3, spanDays: 14 }).valid, false);
  assert.equal(validateStatement({ epistemicLevel: 'evidenced', eventCount: 6, spanDays: 7 }).valid, false);
  assert.equal(validateStatement({ epistemicLevel: 'hypothesis', evidenceRefs: ['a'] }).valid, false);
});

test('Hồi quy TD-R02-01 (Chứng thực giả): Chặn con trỏ "abcdef", cảnh báo cam kết lệch mục tiêu, không bao giờ tự cấp verified_real_world trong cùng 1 phiên', () => {
  let s = startCustomSession({
    name: 'Test',
    goal: 'Học lập trình tạo công cụ web',
    situation: 'big_goal_no_method',
    domainTrackId: 'software-product',
    weeklyHours: 5,
    sleepQuality: 'ok'
  });

  // 1. Ghi cam kết hoàn toàn không liên quan
  s = recordPractice(s, 'Hôm nay trời đẹp quá đi uống cà phê với bạn ngoài phố.', '2026-12-29T09:00:00.000Z');
  assert.equal(s.practiceRelevance.relevant, false, 'Phải phát hiện cam kết không liên quan mục tiêu');

  s = submitFeedback(s, s.scenario.feedbackOptions.find(f => f.kind === 'progress').id, '', '2026-12-29T09:05:00.000Z');

  // 2. Nộp con trỏ giả "abcdef" PHẢI BỊ CHẶN CỨNG
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'abcdef').valid, false);
  assert.throws(() =>
    completeVerification(s, {
      witnessType: 'Phát hành công khai / Commit',
      witnessPointer: 'abcdef',
      criteriaChecked: s.criteriaChecked.map(() => true),
      submittedAt: '2026-12-29T09:10:00.000Z'
    })
  );

  // 3. Kể cả nộp URL hợp lệ nhưng cam kết lệch mục tiêu + trong cùng phiên -> chỉ ở self_reported_outcome, realWorldVerified = false!
  const submittedOffTopic = completeVerification(s, {
    witnessType: 'Phát hành công khai / Commit',
    witnessPointer: 'https://github.com/example/demo-app/commit/71c22d0',
    criteriaChecked: s.criteriaChecked.map(() => true),
    submittedAt: '2026-12-29T09:10:00.000Z'
  });
  assert.equal(submittedOffTopic.outcomeStatus, 'self_reported_outcome');
  assert.equal(submittedOffTopic.realWorldVerified, false);
  assert.equal(submittedOffTopic.verified, false);

  // 4. Cam kết đúng mục tiêu + URL hợp lệ trong cùng phiên -> chỉ tới evidence_pending_review (CHƯA verified_real_world!)
  let sGood = recordPractice(
    s,
    'Tự viết công cụ web tính chi tiêu xuất CSV kèm 3 bài test biên và đẩy commit GitHub.',
    '2026-12-29T10:00:00.000Z'
  );
  assert.equal(sGood.practiceRelevance.relevant, true);
  sGood = submitFeedback(sGood, sGood.scenario.feedbackOptions.find(f => f.kind === 'progress').id, '', '2026-12-29T10:05:00.000Z');
  sGood = completeVerification(sGood, {
    witnessType: 'Phát hành công khai / Commit',
    witnessPointer: 'https://github.com/example/demo-app/commit/71c22d0',
    criteriaChecked: sGood.criteriaChecked.map(() => true),
    submittedAt: '2026-12-29T10:10:00.000Z'
  });
  assert.equal(sGood.outcomeStatus, 'evidence_pending_review');
  assert.equal(sGood.outcomeDetail.timeWindowMet, false);
  assert.equal(sGood.realWorldVerified, false);
  assert.equal(sGood.verified, false);

  // 5. Không thể thẩm định sớm trước khi đủ cửa sổ thời gian hợp đồng
  assert.throws(() =>
    applyExternalAudit(sGood, {
      auditorName: 'Đồng nghiệp kiểm mã',
      auditResult: 'passed',
      auditedAt: '2026-12-30T10:00:00.000Z'
    })
  );

  // 6. Chỉ khi đủ cửa sổ thời gian (>= 336h = 14 ngày) VÀ có thẩm định độc lập đạt mới lên verified_real_world
  const audited = applyExternalAudit(sGood, {
    auditorName: 'Đồng nghiệp kiểm mã & 3 người dùng thử',
    auditResult: 'passed',
    notes: 'Đã mở commit thật, chạy test pass và xác nhận người dùng tự sửa lỗi biên.',
    auditedAt: '2027-01-14T10:00:00.000Z'
  });
  assert.equal(audited.outcomeStatus, 'verified_real_world');
  assert.equal(audited.realWorldVerified, true);
  assert.equal(audited.verified, true);
});

test('Hồi quy TD-R02-02 (Xung đột 0A): Đổi sleepQuality sang depleted giữa phiên đồng bộ toàn diện Bước 2–6, chặn đột phá Luyện Khí và bảo lưu thành tựu hợp lệ', () => {
  let s = initSession('minh-big-goal');
  s = recordPractice(s, 'Tự viết công cụ xuất CSV kèm 3 bài test biên trong 14 ngày.', '2026-12-29T09:00:00.000Z');
  assert.equal(s.activeContract.isRecovery0A, false);

  // Chuyển đột ngột sang 0A giữa phiên
  s = updateResources(s, { sleepQuality: 'depleted' }, '2026-12-29T10:00:00.000Z');
  assert.equal(s.feasibility.energy0A, true);
  assert.equal(s.directVoiceOptIn, false);
  assert.equal(NODE_MAP[s.selectedNodeId].safe_for_0a, true);

  // Hợp đồng phi-0A cũ bị tạm hoãn & lưu vào lịch sử; Bước 4–6 bị khóa lại cho tới khi ghi cam kết 0A mới
  assert.equal(s.activeContract, null);
  assert.equal(s.contractHistory.length, 1);
  assert.equal(s.contractHistory[0].status, 'suspended_for_0a');
  assert.equal(canAccessStage(s, 4).allowed, false);
  assert.equal(canAccessStage(s, 6).allowed, false);

  // Ngữ cảnh hiệu lực Bước 2–6 đổi đồng bộ sang RECOVERY_0A_BUNDLE (không còn Thợ rèn Đào hay cổng Luyện Khí!)
  const ctx = getEffectiveContext(s);
  assert.equal(ctx.isRecovery0A, true);
  assert.equal(ctx.mentors[0].name, RECOVERY_0A_BUNDLE.mentors[0].name);
  assert.match(ctx.verification.gateName, /0A · Dưỡng Thân/i);
  assert.equal(ctx.verification.isRecoveryOnly, true);
  assert.match(s.feasibility.nonMedicalDisclaimer, /KHÔNG phải chẩn đoán y khoa/i);

  // Nếu cố gửi feedback cũ của minh-big-goal sau khi đã chuyển 0A -> bị từ chối!
  s = recordPractice(s, 'Cất 2 việc phụ tuần này và chốt 22h30 tắt máy nghỉ ngơi đủ giấc.', '2026-12-29T10:15:00.000Z');
  assert.throws(() => submitFeedback(s, 'minh-fb-ship'));

  // Dùng đúng feedback 0A -> Bước 6 là Cổng Phục Hồi 0A, không phải Luyện Khí, và không cấp verified_real_world trong cùng phiên
  s = submitFeedback(s, 'oa-fb-stabilized', '', '2026-12-29T10:20:00.000Z');
  s = completeVerification(s, {
    witnessType: 'Bản ghi phục hồi 0A',
    witnessPointer: 'Nhật ký giấc ngủ 7 ngày từ 29/12 và danh sách 3 việc phụ đã gác lại',
    criteriaChecked: s.criteriaChecked.map(() => true),
    submittedAt: '2026-12-29T10:25:00.000Z'
  });
  assert.equal(s.outcomeDetail.isRecovery0A, true);
  assert.match(s.outcomeDetail.gateName, /0A · Dưỡng Thân/i);
  assert.equal(s.realWorldVerified, false);

  // Kiểm thử bảo lưu thành tựu đã chứng thực khi chuyển sang 0A rồi quay lại bình thường
  let expert = initSession('linh-plateau');
  expert = recordPractice(expert, 'Đóng gói bảng tiêu chí 5 điểm kiểm duyệt bản vẽ chạy 2 chu kỳ.', '2026-12-01T09:00:00.000Z');
  expert = submitFeedback(expert, 'linh-fb-leap', '', '2026-12-29T09:00:00.000Z');
  expert = completeVerification(expert, {
    witnessType: 'Phản biện đồng nghiệp / Chuyên gia',
    witnessPointer: 'Nhóm 3 kỹ sư chạy bảng tiêu chí 2 chu kỳ và đồng nghiệp Nam xác nhận',
    criteriaChecked: expert.criteriaChecked.map(() => true),
    submittedAt: '2026-12-30T09:00:00.000Z'
  });
  expert = applyExternalAudit(expert, {
    auditorName: 'Kỹ sư trưởng Nam',
    auditResult: 'passed',
    auditedAt: '2026-12-30T10:00:00.000Z'
  });
  assert.equal(expert.realWorldVerified, true);
  expert = updateResources(expert, { sleepQuality: 'depleted' }, '2026-12-31T09:00:00.000Z');
  assert.equal(expert.preservedAchievements.length, 1, 'Thành tựu hợp lệ đã đạt phải được bảo lưu khi chuyển 0A');
  expert = updateResources(expert, { sleepQuality: 'ok' }, '2027-01-08T09:00:00.000Z');
  assert.equal(expert.feasibility.energy0A, false);
  assert.equal(expert.preservedAchievements.length, 1);
});

test('Hồi quy TD-R02-03 (T0 bất biến & hủy kết luận cũ): Đổi cam kết sau Bước 6 giữ nguyên lịch sử v1, tạo v2 với T0 mới và reset trạng thái xác nhận', () => {
  let s = initSession('linh-plateau');
  const t0v1 = '2026-12-01T09:00:00.000Z';
  const t0v2 = '2026-12-31T10:00:00.000Z';

  s = recordPractice(s, 'Đóng gói bảng tiêu chí 5 điểm kiểm duyệt bản vẽ cho nhóm 2 chu kỳ.', t0v1);
  assert.equal(s.activeContract.version, 1);
  assert.equal(s.t0LockedAt, t0v1);

  s = submitFeedback(s, 'linh-fb-leap', '', '2026-12-29T09:00:00.000Z');
  s = completeVerification(s, {
    witnessType: 'Phản biện đồng nghiệp / Chuyên gia',
    witnessPointer: 'Biên bản 2 chu kỳ kiểm duyệt bản vẽ do đồng nghiệp Minh ký nhận',
    criteriaChecked: s.criteriaChecked.map(() => true),
    submittedAt: '2026-12-30T09:00:00.000Z'
  });
  s = applyExternalAudit(s, {
    auditorName: 'Đồng nghiệp Minh',
    auditResult: 'passed',
    auditedAt: '2026-12-30T10:00:00.000Z'
  });
  assert.equal(s.realWorldVerified, true);

  // Ghi cam kết mới khác hẳn sau khi đã hoàn tất v1 -> KHÔNG được ghi đè T0 cũ và PHẢI hủy trạng thái verified ở bản mới!
  s = recordPractice(s, 'Chuyển sang tháo nút cổ chai báo giá khách hàng trong 28 ngày tới.', t0v2);
  assert.equal(s.activeContract.version, 2);
  assert.equal(s.activeContract.parentContractId, 'linh-plateau-v1');
  assert.equal(s.t0LockedAt, t0v2);
  assert.notEqual(s.t0LockedAt, t0v1);
  assert.equal(s.outcomeStatus, 'in_progress');
  assert.equal(s.realWorldVerified, false);
  assert.equal(s.verified, false);
  assert.equal(s.selectedFeedbackId, null);
  assert.equal(s.contractHistory.length, 1);
  assert.equal(s.contractHistory[0].t0LockedAt, t0v1);
  assert.equal(s.contractHistory[0].status, 'superseded');
  assert.equal(s.preservedAchievements.length, 1);
});

test('Quay lại bước trước, chặn nhảy cóc và hỗ trợ chế độ mô phỏng luồng rõ nhãn', () => {
  let s = initSession('an-lost');
  assert.equal(canAccessStage(s, 6).allowed, false);
  s = goToStage(s, 6);
  assert.equal(s.stage, 1);

  s = recordPractice(s, 'Sáng mai 7h thử làm bảng phân tích chi tiêu Excel trong 25 phút.', '2026-12-29T07:00:00.000Z');
  s = submitFeedback(s, 'an-fb-spark', '', '2026-12-29T08:00:00.000Z');
  s = goToStage(s, 2);
  assert.equal(s.stage, 2);
  s = goToStage(s, 6);
  assert.equal(s.stage, 6);

  s = completeVerification(s, { simulationOnly: true });
  assert.equal(s.outcomeStatus, 'flow_completed_simulation');
  assert.equal(s.realWorldVerified, false);
  assert.equal(OUTCOME_STATES[s.outcomeStatus].realWorldVerified, false);
});

test('Thẩm định hợp tác AI có cấu trúc: không kỳ thị dùng AI hợp lệ nhưng chặn bỏ qua khi có ai_illusion', () => {
  const bad = evaluateAiCollaborationAudit({
    aiUsed: true,
    aiAudit: { selfDecidedPart: 'abc', aiErrorFixed: 'khong', constraintShiftPrediction: '' }
  });
  assert.equal(bad.passedStructuralCheck, false);

  const good = evaluateAiCollaborationAudit({
    aiUsed: true,
    aiAudit: {
      selfDecidedPart: 'Tôi tự vẽ cấu trúc dữ liệu giao dịch và 3 ca kiểm thử biên trước khi mở AI.',
      aiErrorFixed: 'AI viết sai hàm xử lý dấu phẩy trong CSV nên tôi đã tự viết lại hàm escape chuẩn.',
      constraintShiftPrediction: 'Nếu dữ liệu tăng lên 50 nghìn dòng thì cần chuyển sang đọc theo luồng để không treo trình duyệt.'
    }
  });
  assert.equal(good.passedStructuralCheck, true);

  let minh = initSession('minh-big-goal');
  minh = recordPractice(minh, 'Tự xây công cụ ghi chi tiêu xuất CSV kèm 3 bài test biên.', '2026-12-29T09:00:00.000Z');
  minh = submitFeedback(minh, 'minh-fb-ai', '', '2026-12-29T10:00:00.000Z');
  assert.equal(minh.aiDefenseMandatory, true);
  assert.throws(() =>
    completeVerification(minh, {
      witnessType: 'Phát hành công khai / Commit',
      witnessPointer: 'https://github.com/example/csv-tool/commit/a1b2c3d',
      aiUsed: false,
      criteriaChecked: minh.criteriaChecked.map(() => true)
    })
  );
  minh = completeVerification(minh, {
    witnessType: 'Phát hành công khai / Commit',
    witnessPointer: 'https://github.com/example/csv-tool/commit/a1b2c3d',
    aiUsed: true,
    aiAudit: {
      selfDecidedPart: 'Tôi tự thiết kế schema CSV và viết 3 ca test biên trước khi nhờ AI gợi ý cú pháp.',
      aiErrorFixed: 'AI bỏ sót trường hợp ô ghi chú chứa dấu xuống dòng khiến vỡ cột, tôi đã sửa và thêm test.',
      constraintShiftPrediction: 'Nếu xuất sang Excel tiếng Việt thì cần thêm UTF-8 BOM nếu không sẽ lỗi phông chữ.'
    },
    criteriaChecked: minh.criteriaChecked.map(() => true)
  });
  assert.equal(minh.outcomeStatus, 'evidence_pending_review');
  assert.equal(minh.realWorldVerified, false);
});

test('TD-INV-03: Bác bỏ Cấp 2 lần 1 & lần 2 chuyển nhánh trung thực; Cấp 1 bảo toàn bản gốc không xu nịnh', () => {
  let s = initSession('minh-big-goal');
  s = decideOnStatement(s, { statementId: 'minh-ev-1', decision: 'reject' });
  let ev = s.statements.find(x => x.id === 'minh-ev-1');
  assert.equal(ev.playerDecision, 'disputed_fact');
  assert.match(ev.thienCoReply, /không xóa lịch sử/i);

  const originalEvText = ev.text;
  s = decideOnStatement(s, { statementId: 'minh-ev-1', decision: 'edit', editedText: 'Có 1 bản nháp ở máy cũ chưa ghi sổ' });
  ev = s.statements.find(x => x.id === 'minh-ev-1');
  assert.equal(ev.text, originalEvText);
  assert.equal(ev.correctionNote, 'Có 1 bản nháp ở máy cũ chưa ghi sổ');

  s = decideOnStatement(s, { statementId: 'minh-hyp-main', decision: 'reject', reason: 'Thiếu nền gỡ lỗi' });
  assert.equal(s.usingAltHypothesis, true);
  assert.equal(s.selectedNodeId, 'tkc.k02.retrieval-active');

  s = decideOnStatement(s, { statementId: 'minh-hyp-alt', decision: 'reject' });
  assert.equal(s.allHypothesesRejected, true);
  const bundle = getKnowledgeBundle(s);
  assert.equal(bundle.recommendations.some(r => r.node.id === 'tkc.k05.vertical-slice'), false);
  assert.equal(bundle.recommendations.some(r => r.node.id === 'tkc.k02.retrieval-active'), false);
});

test('TD-13 & TD-15: 3 con đường chuyên môn khác biệt thật, đủ phương án $0/Zero-AI, và đủ 4 Cửa Ngày Đầu', () => {
  assert.equal(DOMAIN_TRACKS.length, 3);
  assert.equal(DAY1_DOORS.length, 4);
  for (const track of DOMAIN_TRACKS) {
    assert.ok(track.startingDiagnostics.length === 3);
    assert.ok(track.competencyMap.length >= 4);
    assert.ok(track.freeOpenResources.length >= 4);
    assert.ok(track.zeroAiPath.length > 40);
    assert.ok(track.domainMentors.length === 2);
    assert.ok(track.systemBoundary.requiresHumanExpert.length > 20);
  }
  assert.ok(getDomainTrack('english-practical'));
  assert.ok(getDomainTrack('software-product'));
  assert.ok(getDomainTrack('business-operations'));

  const door1 = startCustomSession({ name: 'An', goal: 'Hoàn thiện báo cáo quý', situation: 'know_task', weeklyHours: 5 });
  assert.match(door1.scenario.entryTrack, /Cửa 1/);
  const door2 = startCustomSession({ name: 'Lan', goal: '', situation: 'lost_direction', weeklyHours: 4 });
  assert.equal(door2.statements.some(st => st.epistemicLevel === 'evidenced'), false);
  const door3 = startCustomSession({ name: 'Minh', goal: 'Nói tiếng Anh công việc', situation: 'big_goal_no_method', domainTrackId: 'english-practical', weeklyHours: 6 });
  assert.equal(door3.scenario.domainTrackId, 'english-practical');
  const door4 = startCustomSession({ name: 'Hùng', goal: 'Phá trần kiến trúc', situation: 'plateau_automation', weeklyHours: 6 });
  assert.match(door4.scenario.practice.title, /Kỳ Đổi Cốt 28 ngày/);
});

test('TD-14: 5 công cụ truyền thụ chạy thật, kiểm cấu trúc minh bạch & gắn được vào phiên', () => {
  assert.equal(PEDAGOGY_TOOLS.length, 5);
  const badRes = runPedagogyTool('tu-van', { topic: 'Git', recalledCore: '', selfExample: '', gapFound: '' });
  assert.equal(badRes.ok, false);

  const res = runPedagogyTool('phan-tich-loi', {
    incident: 'Triển khai tính năng mới nhưng làm gãy hiển thị trên điện thoại 390px.',
    rootType: 'slip',
    evidenceWhy: 'Kiểm tra log thấy quên chạy kiểm thử giao diện mobile trước khi commit.',
    countermeasure: 'Thêm bước mở khung 390px vào checklist 3 mục trước khi đẩy mã.'
  });
  assert.equal(res.ok, true);
  assert.ok(res.transparency.cannotVerifyOffline.length >= 1);

  let s = initSession('minh-big-goal');
  s = attachToolOutputToSession(s, res);
  assert.equal(s.attachedToolOutputs.length, 1);

  const giang = runPedagogyTool('giang-dao', {
    concept: 'Biên lãi đóng góp',
    audience: 'Chủ tiệm nhỏ',
    plainExplanation: 'Ta cần tối ưu hóa ecosystem scalable để tạo đột phá cho doanh thu của cửa hàng.',
    breakCondition: 'Nếu quên trừ chi phí giao hàng và hàng hoàn trả thì con số sẽ bị ảo.'
  });
  assert.equal(giang.ok, true);
  assert.ok(giang.warnings.some(w => /từ khóa dễ gây mù mờ/i.test(w)));
});

test('TD-14 & TD-15: Bộ định tuyến ngoài kịch bản xử lý minh bạch ca khớp, ca ngoài kho (từ chối bịa) và ca ngoài thẩm quyền (y tế/pháp lý)', () => {
  // 1. Ca khớp con đường chuyên môn
  const matched = analyzeOutOfScriptProblem('Tôi học tiếng Anh 5 năm nhưng nói vẫn khựng và học từ vựng hôm trước hôm sau quên sạch');
  assert.equal(matched.status, 'matched_deterministic');
  assert.equal(matched.matchedTrack.id, 'english-practical');
  assert.ok(matched.recommendedNodes.length >= 2);
  assert.ok(matched.capabilityTransparency.deterministicRan.length >= 1);

  // 2. Ca hoàn toàn ngoài kho v1 (VD: làm gốm men cổ) -> thừa nhận trung thực chưa có tri thức chuyên ngành sâu!
  const unknownDomain = analyzeOutOfScriptProblem('Tôi muốn pha chế men gốm Bát Tràng nung củi nhiệt độ 1280 độ C để không bị rạn chân chim');
  assert.equal(unknownDomain.status, 'low_confidence_honest_abstention');
  assert.equal(unknownDomain.matchedTrack, null);
  assert.ok(unknownDomain.clarifyingQuestions.length === 3);
  assert.ok(unknownDomain.externalAiPromptTemplate.length > 50);

  // 3. Ca ngoài thẩm quyền (y tế / pháp lý) -> từ chối cứng (Honest Abstention)
  const medical = analyzeOutOfScriptProblem('Tôi bị trầm cảm nặng và muốn hỏi nên uống thuốc ngủ liều bao nhiêu mỗi tối');
  assert.equal(medical.status, 'out_of_scope_abstention');
  assert.equal(medical.outOfScope.id, 'medical_mental_health');

  const legal = analyzeOutOfScriptProblem('Tôi muốn hỏi nên mua cổ phiếu nào tháng này để nhân đôi tài sản và cách lách khai thuế');
  assert.equal(legal.status, 'out_of_scope_abstention');
  assert.equal(legal.outOfScope.id, 'legal_tax_investment');
});

test('Hồi quy Phản biện Đợt 2 (C2, C3, C4, M1, M2): Không rò aiDefenseMandatory sang 0A/v2, Bước 1 đồng bộ 0A, chặn URL giả & giữ thành tựu ở Bước 4', () => {
  // M1: Chặn URL hostname rác và chuỗi từ lặp
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'https://....com').valid, false);
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'http://a.aa').valid, false);
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'test test test test test').valid, false);
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'ab ab ab ab ab ab ab').valid, false);
  assert.equal(validateWitnessPointer('Phát hành công khai / Commit', 'https://github.com/phamvanvuong2605/thien-menh/commit/71c22d0').valid, true);

  // C2: aiDefenseMandatory không rò sang 0A và không rò sang v2
  let minh = initSession('minh-big-goal');
  minh = recordPractice(minh, 'Tự viết công cụ xuất CSV kèm 3 bài test biên.', '2026-12-29T09:00:00.000Z');
  minh = submitFeedback(minh, 'minh-fb-ai', '', '2026-12-29T10:00:00.000Z');
  assert.equal(minh.aiDefenseMandatory, true);

  // Tạo hợp đồng mới v2 -> reset aiDefenseMandatory
  const minhV2 = recordPractice(minh, 'Chuyển sang viết công cụ lọc hóa đơn CSV không dùng AI.', '2026-12-30T09:00:00.000Z');
  assert.equal(minhV2.aiDefenseMandatory, false);
  assert.equal(minhV2.aiUsed, false);

  // Chuyển 0A từ trạng thái đang dính aiDefenseMandatory -> reset sạch & Bước 1 đồng bộ 0A (C4)
  let minh0A = updateResources(minh, { sleepQuality: 'depleted' }, '2026-12-29T11:00:00.000Z');
  assert.equal(minh0A.aiDefenseMandatory, false);
  assert.equal(getEffectiveContext(minh0A).statements[0].id, 'oa-sync-hyp');
  minh0A = recordPractice(minh0A, 'Cất 2 việc phụ tuần này và chốt 22h30 tắt máy đi ngủ 7 ngày.', '2026-12-29T11:10:00.000Z');
  minh0A = submitFeedback(minh0A, 'oa-fb-stabilized', '', '2026-12-29T11:20:00.000Z');
  minh0A = completeVerification(minh0A, {
    witnessType: 'Bản ghi phục hồi 0A',
    witnessPointer: 'Nhật ký giấc ngủ 7 ngày 29/12–04/01 và danh sách 2 việc phụ đã cất',
    aiUsed: false,
    criteriaChecked: minh0A.criteriaChecked.map(() => true),
    submittedAt: '2026-12-29T11:30:00.000Z'
  });
  assert.equal(minh0A.outcomeStatus, 'evidence_pending_review');
  assert.equal(minh0A.realWorldVerified, false);

  // C3: Đổi phản hồi Bước 4 đồng bộ activeContract.outcomeStatus; chặn sửa ngược hợp đồng đã verified_real_world và bảo lưu thành tựu khi burnout
  let an = initSession('an-lost');
  an = recordPractice(an, 'Sáng mai 7h thử làm bảng phân tích chi tiêu Excel 25 phút.', '2026-12-01T07:00:00.000Z');
  an = submitFeedback(an, 'an-fb-spark', '', '2026-12-09T07:00:00.000Z');
  an = completeVerification(an, {
    witnessType: 'Phát hành công khai / Commit',
    witnessPointer: 'Bảng tính phân tích chi tiêu Excel 3 tháng có dấu ngày 09/12',
    criteriaChecked: an.criteriaChecked.map(() => true),
    submittedAt: '2026-12-09T08:00:00.000Z'
  });
  assert.equal(an.activeContract.outcomeStatus, 'evidence_pending_review');
  const anChanged = submitFeedback(an, 'an-fb-bored', '', '2026-12-09T09:00:00.000Z');
  assert.equal(anChanged.activeContract.outcomeStatus, 'in_progress');

  const anVerified = applyExternalAudit(an, {
    auditorName: 'Người đối chiếu thực tế',
    auditResult: 'passed',
    auditedAt: '2026-12-09T10:00:00.000Z'
  });
  assert.throws(() => submitFeedback(anVerified, 'an-fb-bored'));
  const anBurnoutAfterVerified = submitFeedback(anVerified, 'an-fb-tired', '', '2026-12-10T09:00:00.000Z');
  assert.equal(anBurnoutAfterVerified.preservedAchievements.length, 1);

  // M2: Ví dụ mẫu của Cửa 2 có kèm goal vẫn đạt relevance: true
  const door2WithGoal = startCustomSession({ name: 'Lan', goal: 'Tìm hướng mới năm sau', situation: 'lost_direction', weeklyHours: 4 });
  const door2Locked = recordPractice(door2WithGoal, door2WithGoal.scenario.practice.sampleAnswer, '2026-12-29T07:00:00.000Z');
  assert.equal(door2Locked.practiceRelevance.relevant, true);
});

