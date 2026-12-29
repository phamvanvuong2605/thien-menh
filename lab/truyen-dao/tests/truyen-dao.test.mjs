import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import {
  KNOWLEDGE_NODES,
  NODE_MAP,
  prerequisiteChain,
  retrieveKnowledge,
  validateKnowledgeGraph
} from '../engine/knowledge-graph.js';
import { evaluateResourceFeasibility, validateStatement } from '../engine/tri-nhan.js';
import { SCENARIOS } from '../engine/scenarios.js';
import {
  canAccessStage,
  completeVerification,
  decideOnStatement,
  getKnowledgeBundle,
  goToStage,
  initSession,
  recordPractice,
  setDirectVoice,
  startCustomSession,
  submitFeedback,
  updateResources
} from '../engine/pedagogy-loop.js';

const stripComments = src => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('TD-INV-05: Đồ thị Tàng Kinh Các v2 hợp lệ, có đủ phản chứng, nguồn, cạnh liên kết và không có chu trình tiên quyết', () => {
  const res = validateKnowledgeGraph(KNOWLEDGE_NODES);
  assert.equal(res.valid, true, `Lỗi đồ thị: ${res.errors.join('; ')}`);
  assert.ok(KNOWLEDGE_NODES.length >= 10);

  const chain = prerequisiteChain('tkc.k08.bottleneck-leverage');
  assert.equal(chain[0].id, 'tkc.k01.recovery-floor');
  assert.equal(chain.at(-1).id, 'tkc.k08.bottleneck-leverage');

  const cyclic = [
    { ...KNOWLEDGE_NODES[0], id: 'a', prerequisites: ['b'], complements: [], contrasts_with: [], fallback_when_failed: ['b'] },
    { ...KNOWLEDGE_NODES[0], id: 'b', prerequisites: ['a'], complements: [], contrasts_with: [], fallback_when_failed: ['a'] }
  ];
  assert.equal(validateKnowledgeGraph(cyclic).valid, false);
});

test('TD-INV-01 & TD-INV-06: Không đọc diary và hoàn toàn cô lập khỏi Web Storage sản phẩm', async () => {
  const engineFiles = [
    '../engine/knowledge-graph.js',
    '../engine/tri-nhan.js',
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

test('TD-INV-02 & C8: Chuẩn 3 tầng nhận thức luận yêu cầu Cấp 1 có >=5 sự kiện trong >=14 ngày', () => {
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

test('C2: Chặn cứng nhảy cóc Bước 1 → Bước 6 và chặn xác minh khi chưa khóa T0 / chưa nộp phản hồi', () => {
  let s = initSession('an-lost');
  assert.equal(canAccessStage(s, 4).allowed, false);
  assert.equal(canAccessStage(s, 5).allowed, false);
  assert.equal(canAccessStage(s, 6).allowed, false);

  s = goToStage(s, 6);
  assert.equal(s.stage, 1, 'Không được cho phép nhảy cóc từ Bước 1 sang Bước 6');

  assert.throws(() =>
    completeVerification(s, {
      witnessType: 'Phát hành công khai / Commit',
      witnessPointer: 'Nhật ký giả chưa thực hành',
      criteriaChecked: [true, true, true]
    })
  );

  // Sau khi hoàn tất Bước 3 vẫn chưa được nhảy sang Bước 6 nếu chưa qua Bước 4
  s = recordPractice(s, 'Thử 25 phút sáng mai làm bảng chi tiêu.');
  assert.equal(canAccessStage(s, 4).allowed, true);
  assert.equal(canAccessStage(s, 6).allowed, false);
});

test('TD-INV-03 & C3: Bác bỏ Cấp 2 lần 1 & lần 2 chuyển nhánh trung thực; Cấp 1 bảo toàn bản gốc không xu nịnh', () => {
  let s = initSession('minh-big-goal');
  assert.equal(s.selectedNodeId, 'tkc.k05.vertical-slice');

  // Bác bỏ Dữ kiện Cấp 1 → không xu nịnh, không xóa lịch sử
  s = decideOnStatement(s, { statementId: 'minh-ev-1', decision: 'reject' });
  let ev = s.statements.find(x => x.id === 'minh-ev-1');
  assert.equal(ev.playerDecision, 'disputed_fact');
  assert.match(ev.thienCoReply, /không xóa lịch sử/i);

  // Đính chính Dữ kiện Cấp 1 → bảo toàn nguyên văn text gốc, chỉ gắn correctionNote
  const originalEvText = ev.text;
  s = decideOnStatement(s, { statementId: 'minh-ev-1', decision: 'edit', editedText: 'Có 1 bản nháp ở máy cũ chưa ghi sổ' });
  ev = s.statements.find(x => x.id === 'minh-ev-1');
  assert.equal(ev.text, originalEvText);
  assert.equal(ev.correctionNote, 'Có 1 bản nháp ở máy cũ chưa ghi sổ');

  // Bác bỏ Giả thuyết Cấp 2 lần 1 → khóa phương pháp cũ & mở nhánh thay thế
  s = decideOnStatement(s, { statementId: 'minh-hyp-main', decision: 'reject', reason: 'Thiếu nền tảng gỡ lỗi' });
  assert.equal(s.usingAltHypothesis, true);
  assert.ok(s.rejectedMethods.includes('tkc.k05.vertical-slice'));
  assert.equal(s.selectedNodeId, 'tkc.k02.retrieval-active');

  // Bác bỏ Giả thuyết Cấp 2 lần 2 → khóa tiếp nút thứ 2 và lùi trung thực về Cấp 3 mở (không hứa hão)
  s = decideOnStatement(s, { statementId: 'minh-hyp-alt', decision: 'reject' });
  assert.equal(s.allHypothesesRejected, true);
  assert.ok(s.rejectedMethods.includes('tkc.k02.retrieval-active'));
  const alt = s.statements.find(x => x.id === 'minh-hyp-alt');
  assert.match(alt.thienCoReply, /lùi về Cấp 3/i);
  const bundle = getKnowledgeBundle(s);
  assert.equal(bundle.recommendations.some(r => r.node.id === 'tkc.k05.vertical-slice'), false);
  assert.equal(bundle.recommendations.some(r => r.node.id === 'tkc.k02.retrieval-active'), false);
});

test('TD-INV-04 & C3: 0A Dưỡng Thân khóa Trực Ngôn, kích hoạt Duty of Care và đồng bộ thông điệp Bước 5', () => {
  let s = initSession('linh-plateau', { directVoiceOptIn: true });
  assert.equal(s.directVoiceOptIn, true);

  s = updateResources(s, { sleepQuality: 'depleted' });
  assert.equal(s.feasibility.energy0A, true);
  assert.equal(s.directVoiceOptIn, false);
  assert.ok(s.feasibility.dutyOfCareNotice.includes('Duty of Care'));
  assert.equal(NODE_MAP[s.selectedNodeId].safe_for_0a, true);

  s = setDirectVoice(s, true);
  assert.equal(s.directVoiceOptIn, false);

  // Ngay cả khi chọn phản hồi progress trong trạng thái 0A, Bước 5 phải đồng bộ lời khuyên 0A không rò rỉ áp lực
  s = recordPractice(s, 'Giảm tải 50% việc tuần này và giữ giấc ngủ trước 23h.');
  s = submitFeedback(s, 'linh-fb-leap');
  assert.equal(s.adjustedNodeId, 'tkc.k01.recovery-floor');
  assert.match(s.adjustmentNote, /0A Dưỡng Thân/i);
});

test('TD-07: Kiểm toán nguồn lực 4 câu không quy ràng buộc cấu trúc về thiếu ý chí', () => {
  const res = evaluateResourceFeasibility({
    weeklyHours: 3,
    sleepQuality: 'fragile',
    hasExternalWitness: false,
    structuralBarrier: 'shift_work'
  });
  assert.equal(res.feasibility, 'adapt_scope');
  assert.ok(res.constraints.length >= 4);
  assert.match(res.antiBlameNote, /không quy về sự thiếu ý chí/i);
});

test('Vòng trọn vẹn 6 bước (An · Minh · Linh) + khóa bắt buộc Bản Tự Bảo Vệ khi chọn ai_illusion', () => {
  // 1. An — mất phương hướng → phản hồi kiệt sức tự kích 0A
  let an = initSession('an-lost');
  an = recordPractice(an, 'Sáng mai 7h thử làm bảng phân tích chi tiêu 25 phút.');
  an = submitFeedback(an, 'an-fb-tired', 'Công ty đột xuất tăng ca 2 hôm.');
  assert.equal(an.feasibility.energy0A, true);
  assert.equal(an.adjustedNodeId, 'tkc.k01.recovery-floor');
  an = completeVerification(an, {
    witnessType: 'Phát hành công khai / Commit',
    witnessPointer: 'Nhật ký 7 ngày + bảng thử nghiệm Excel',
    aiUsed: false,
    criteriaChecked: [true, true, true]
  });
  assert.equal(an.verified, true);

  // 2. Minh — chọn ai_illusion phải TỰ ĐỘNG khóa bắt buộc Bản Tự Bảo Vệ ngay cả khi aiUsed truyền false
  let minh = initSession('minh-big-goal');
  minh = recordPractice(minh, 'Khóa học mới 14 ngày, làm 1 công cụ ghi chi tiêu xuất CSV.');
  minh = submitFeedback(minh, 'minh-fb-ai');
  assert.equal(minh.aiDefenseMandatory, true);
  assert.equal(minh.aiUsed, true);
  // Chuỗi lặp vô nghĩa hoặc bỏ qua aiUsed phải bị chặn
  assert.throws(() =>
    completeVerification(minh, {
      witnessType: 'Người dùng / Khách hàng thật',
      witnessPointer: '3 đồng nghiệp test',
      aiUsed: false,
      aiDefenseText: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
      criteriaChecked: [true, true, true, true]
    })
  );
  minh = completeVerification(minh, {
    witnessType: 'Người dùng / Khách hàng thật',
    witnessPointer: '3 đồng nghiệp dùng thử ngày 11 và báo 2 lỗi đã sửa',
    aiUsed: true,
    aiDefenseText: 'Tôi tự viết lại hàm lưu giao dịch và xuất CSV mà không mở AI, tự giải thích rõ luồng xử lý lỗi khi cột trống.',
    criteriaChecked: [true, true, true, true]
  });
  assert.equal(minh.verified, true);

  // 3. Linh — chuyên môn cao gặp bình cảnh → phản hồi Pha Tụt (Dip)
  let linh = initSession('linh-plateau');
  linh = recordPractice(linh, 'Viết bảng tiêu chí 5 điểm để tách khâu rà soát bản vẽ trong 28 ngày.');
  linh = submitFeedback(linh, 'linh-fb-dip');
  assert.equal(linh.adjustedNodeId, 'tkc.k08.bottleneck-leverage');
  linh = completeVerification(linh, {
    witnessType: 'Phản biện đồng nghiệp / Chuyên gia',
    witnessPointer: 'Nhóm 3 người chạy quy trình mới 2 chu kỳ, giải phóng 6h/tuần',
    aiUsed: false,
    criteriaChecked: [true, true, true, true]
  });
  assert.equal(linh.verified, true);
});

test('C7: Chế độ tự nhập hỗ trợ bỏ trống mục tiêu khi mất phương hướng và rẽ nhánh riêng cho 0A & chuyên gia RPL', () => {
  const lost = startCustomSession({ name: 'Lan', goal: '', situation: 'lost_direction', weeklyHours: 4, sleepQuality: 'ok' });
  assert.equal(lost.statements.some(s => s.epistemicLevel === 'evidenced'), false);
  assert.match(lost.scenario.name, /phép thử nhỏ 7 ngày/i);

  const depleted = startCustomSession({ name: 'Nam', goal: 'Học code', situation: 'big_goal_no_method', weeklyHours: 4, sleepQuality: 'depleted' });
  assert.equal(depleted.feasibility.energy0A, true);
  assert.equal(depleted.scenario.mentors[0].name, 'Người giữ đèn');

  const expert = startCustomSession({ name: 'Hùng', goal: 'Phá trần kiến trúc hệ thống', situation: 'plateau_automation', weeklyHours: 6, sleepQuality: 'ok' });
  assert.equal(expert.scenario.mentors[0].name, 'Tạ Vân');
  assert.match(expert.scenario.practice.title, /Kỳ Đổi Cốt 28 ngày/i);
});
