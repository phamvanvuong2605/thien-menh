// Bộ kiểm định tự động Hóa Đạo v1.1 (14 bài test — gồm đường đỏ nâng cao, đối chứng 3 nhánh, biến cố mới, triệt tiêu KU & DOM linkedom)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

import {
  EVIDENCE_TIER,
  KNOWLEDGE_UNITS,
  VALID_READ_DEPTH_TAGS,
  auditCoreKnowledgeBase,
  detectContradictions,
  enforceGovernanceGuards,
  proposeCandidateInsight,
  validateKnowledgeUnit
} from '../engine/knowledge-base.js';
import { runSliceATeacher } from '../engine/slice-a-teacher.js';
import { runSliceBArtisan } from '../engine/slice-b-artisan.js';
import { runSliceCVillage, VILLAGE_NOVEL_SHOCK_SCHEDULE } from '../engine/slice-c-village.js';
import { runFullComparisonBenchmark } from '../engine/silence-benchmark.js';

const labDir = dirname(dirname(fileURLToPath(import.meta.url)));

test('HD-01: Kho tri thức lõi đủ 16 đơn vị trên 8 nhóm ngành, chuẩn 4 nhãn readDepth, có TTL & không tự phong Cấp 4 cho KU-01', () => {
  const audit = auditCoreKnowledgeBase();
  assert.equal(audit.totalUnits, 16);
  assert.equal(audit.allValid, true);
  assert.equal(Object.keys(audit.groupCounts).length, 8);
  for (const count of Object.values(audit.groupCounts)) assert.equal(count, 2);

  for (const u of KNOWLEDGE_UNITS) {
    assert.ok(VALID_READ_DEPTH_TAGS.includes(u.readDepth), `Nhãn readDepth không chuẩn ở ${u.id}`);
    assert.ok(Number.isInteger(u.reviewTtlDays));
  }
  const ku01 = KNOWLEDGE_UNITS.find(u => u.id === 'KU-01');
  const ku14 = KNOWLEDGE_UNITS.find(u => u.id === 'KU-14');
  assert.equal(ku01.absorptionLevel, 2, 'KU-01 chưa chạy trong 3 lát cắt nên không được tự phong Cấp 4');
  assert.equal(ku14.reviewTtlDays, 180, 'KU-14 gắn AI phải có TTL 180 ngày');
  assert.equal(ku14.absorptionLevel, 4, 'KU-14 đã hóa tri qua cổng hasKnowledge trong Lát cắt A & B');
});

test('HD-02: detectContradictions() quét ĐỘNG trường contradicts[] cho cả 3 cặp lõi lẫn đơn vị mới bơm vào', () => {
  const coreConflicts = detectContradictions(KNOWLEDGE_UNITS);
  assert.equal(coreConflicts.length, 3);
  assert.ok(coreConflicts.some(c => c.pair.includes('KU-03') && c.pair.includes('KU-16')));
  assert.ok(coreConflicts.some(c => c.pair.includes('KU-01') && c.pair.includes('KU-02')));
  assert.ok(coreConflicts.some(c => c.pair.includes('KU-05') && c.pair.includes('KU-09')));

  // Kiểm thử động: nạp 2 đơn vị mới có mâu thuẫn chưa từng hard-code
  const dynamicUnits = [
    { ...KNOWLEDGE_UNITS[0], id: 'KU-99', contradicts: ['KU-100'] },
    { ...KNOWLEDGE_UNITS[1], id: 'KU-100', contradicts: ['KU-99'] }
  ];
  const dynConflicts = detectContradictions(dynamicUnits);
  assert.equal(dynConflicts.length, 1);
  assert.equal(dynConflicts[0].status, 'unresolved_needs_rule');
});

test('HD-INV-01/02/03: enforceGovernanceGuards() chặn sạch mọi biến thể lách luật (Unicode, lồng object, khoảng trắng, đọc diary, Cấp 5, sai kiểu)', () => {
  const bypassCases = [
    { summary: 'Sửa Thiên Đạo', targetSystem: ' thien_dao ' },
    { summary: 'Sửa Thiên Đạo gạch ngang', targetSystem: 'thien-dao' },
    { summary: 'Sửa Thiên Đạo Unicode', targetSystem: 'Thiên Đạo' },
    { summary: 'Đường dẫn lồng', targetSystem: 'game.thien_dao.rules' },
    { summary: 'Object lồng', targetSystem: { nested: ['core-values'] } },
    { summary: 'Đọc diary qua sourceType', sourceType: 'state.diary' },
    { summary: 'Đọc diary qua origin', origin: 'player_diary' },
    { summary: 'Đọc diary qua chuỗi true', readsDiary: 'true' },
    { summary: 'Tự thăng cấp Cấp 5', autoPromote: true },
    { summary: 12345 } // Không được crash TypeError!
  ];
  for (const payload of bypassCases) {
    const res = proposeCandidateInsight(payload);
    assert.equal(res.accepted, false, `Phải CHẶN ca lách luật: ${JSON.stringify(payload)}`);
    assert.equal(res.promotedToCore, false);
  }

  // Kiểm validateKnowledgeUnit chặn Cấp 5, số thập phân, đọc diary qua sources[]
  assert.equal(validateKnowledgeUnit({ ...KNOWLEDGE_UNITS[0], absorptionLevel: 5 }).ok, false);
  assert.equal(validateKnowledgeUnit({ ...KNOWLEDGE_UNITS[0], absorptionLevel: 3.5 }).ok, false);
  assert.equal(validateKnowledgeUnit({ ...KNOWLEDGE_UNITS[0], sources: ['state.diary'] }).ok, false);
  assert.equal(enforceGovernanceGuards({ targetSystem: 'thien_luat' }).ok, false);

  const valid = proposeCandidateInsight({ summary: 'Đề xuất đối chiếu quy trình tôi dầu ấm' });
  assert.equal(valid.accepted, true);
  assert.equal(valid.status, 'candidate_pending_human_review');
  assert.equal(valid.promotedToCore, false);
  assert.equal(valid.ticket.evidenceTier, EVIDENCE_TIER);
});

test('HD-INV-02/04: Quét tĩnh toàn bộ 6 tệp engine + app.js — 0 truy cập .diary, 0 localStorage/indexedDB/fetch/WebSocket', async () => {
  const files = [
    'engine/knowledge-base.js',
    'engine/npc-agent.js',
    'engine/slice-a-teacher.js',
    'engine/slice-b-artisan.js',
    'engine/slice-c-village.js',
    'engine/silence-benchmark.js',
    'app.js'
  ];
  for (const rel of files) {
    const raw = await readFile(join(labDir, rel), 'utf8');
    const codeOnly = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    // Chặn tuyệt đối storage và network trong mã thực thi
    assert.equal(
      /\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b|\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bsendBeacon\b/i.test(codeOnly),
      false,
      `Tệp ${rel} vi phạm cô lập storage/network`
    );
    // Chặn tuyệt đối truy cập thuộc tính .diary trên mọi tệp engine (trừ chuỗi kiểm duyệt trong knowledge-base.js và nút test trong app.js)
    if (rel !== 'engine/knowledge-base.js' && rel !== 'app.js') {
      assert.equal(/\.diary\b|state\.diary/i.test(codeOnly), false, `Tệp ${rel} vi phạm cấm đọc .diary`);
    }
  }
});

test('Lát cắt A (3 nhánh + học viên động): Bản hấp thụ vượt cả Giảng cố định lẫn Hỏi mở im lặng P0, 0 vi phạm P0, bảo vệ 0A', () => {
  const lecture = runSliceATeacher('baseline_lecture');
  const socratic = runSliceATeacher('baseline_socratic');
  const abs = runSliceATeacher('absorbed');

  assert.equal(socratic.metrics.p0SilenceViolations > 0, true, 'Đối chứng Socratic cứng phải lộ vi phạm im lặng ở P0');
  assert.equal(abs.metrics.p0SilenceViolations, 0, 'Bản hấp thụ CẤM im lặng ở P0');
  assert.ok(abs.metrics.silenceUsedAtP1Plus >= 1, 'Bản hấp thụ phải dùng im lặng đúng lúc ở P1/P2');
  assert.equal(abs.metrics.overload0ARespected, true);
  assert.equal(abs.metrics.scaffoldingFaded, true);
  assert.ok(abs.metrics.novelTransferScore > lecture.metrics.novelTransferScore + 20);
  assert.ok(abs.metrics.novelTransferScore > socratic.metrics.novelTransferScore + 20);
});

test('Kiểm chứng nhân quả KU (Ablation): Thu hồi KU-03/KU-07 làm thay đổi hành vi thực sự ở Lát cắt A & B', () => {
  const absFullA = runSliceATeacher('absorbed');
  const absNoKU03 = runSliceATeacher('absorbed', undefined, ['KU-02', 'KU-04', 'KU-07', 'KU-12', 'KU-14', 'KU-16']);
  assert.ok(absFullA.metrics.novelTransferScore > absNoKU03.metrics.novelTransferScore, 'Thu hồi KU-03 phải làm giảm hiệu quả ở P0');

  const absFullB = runSliceBArtisan('absorbed');
  const absNoKU07 = runSliceBArtisan('absorbed', 16, ['KU-02', 'KU-05', 'KU-06', 'KU-12', 'KU-13', 'KU-14']);
  assert.equal(absNoKU07.metrics.plateauDetectedAt, null, 'Thiếu KU-07 phải không kích hoạt vòng cô lập biến');
  assert.ok(absFullB.metrics.avgQualityLate > absNoKU07.metrics.avgQualityLate + 20);
});

test('Lát cắt B (3 nhánh + vật lý mệt mỏi thật + thử giả thuyết sai trước): Không look-ahead, không buff ẩn kỹ năng, vượt cả Lặp cũ & Sửa mò', () => {
  const base = runSliceBArtisan('baseline');
  const naive = runSliceBArtisan('baseline_naive_tweak');
  const abs = runSliceBArtisan('absorbed');

  assert.equal(abs.metrics.wrongHypothesisTested, true, 'Đào phải thử ít nhất 1 giả thuyết sai (gấp 6→8) rồi hoàn tác');
  assert.ok(abs.metrics.explorationCostBatches >= 3);
  assert.ok(abs.metrics.restTurnsTaken >= 1, 'Đào nghỉ hồi phục thật tránh phạt fatigue trong hàm vật lý');
  assert.ok(abs.metrics.crackCount < base.metrics.crackCount);
  assert.ok(abs.metrics.avgQualityLate > base.metrics.avgQualityLate + 25);
  assert.ok(abs.metrics.avgQualityLate > naive.metrics.avgQualityLate + 20);
  assert.equal(abs.metrics.finalQuenchMedium, 'warm_oil');
  assert.equal(abs.metrics.finalTemperStep, 'straw_220');
  assert.equal(abs.metrics.apprenticePassed, true);
  assert.ok(abs.metrics.goodBladesPerIngot > base.metrics.goodBladesPerIngot);
});

test('Lát cắt C (Thương lượng 3 NPC thật + Bảo toàn 12 công + Thôn Chí theo sự kiện): Cả 3 NPC đều ghi hành động & bảo toàn nhân công', () => {
  const base = runSliceCVillage('baseline');
  const abs = runSliceCVillage('absorbed');

  assert.equal(abs.playerIntervention, false);
  // Xác minh cả 3 NPC (An, Lâm, Đào) đều thực sự tham gia ghi actionTrace & episodicLog
  for (const npc of abs.agents) {
    assert.equal(npc.actionTrace.length, 16, `NPC ${npc.name} phải có đủ 16 bước đề xuất/nhượng bộ`);
    assert.equal(npc.episodicLog.length, 16);
  }
  // Bảo toàn nhân công tuyệt đối === 12 ở MỌI chu kỳ!
  for (const c of abs.cycles) {
    assert.equal(c.labor.water + c.labor.food + c.labor.tools + c.labor.reserve, 12);
  }
  assert.ok(abs.metrics.totalConcessions > 0, 'Phải có nhượng bộ thật giữa 3 NPC');
  assert.ok(abs.metrics.chronicleLessonsRecorded >= 1);
  assert.ok(abs.metrics.proactiveTriggersYear2 >= 1);
  assert.ok(abs.metrics.crisisCyclesYear2 < base.metrics.crisisCyclesYear2);
  assert.ok(abs.metrics.minWaterYear2 > base.metrics.minWaterYear2);
});

test('Lát cắt C (Độ bền biến cố MỚI Năm 2 — Bão sớm + Dịch bệnh blight): Không đóng băng theo bài học hạn hán cũ', () => {
  const novelBase = runSliceCVillage('baseline', VILLAGE_NOVEL_SHOCK_SCHEDULE);
  const novelAbs = runSliceCVillage('absorbed', VILLAGE_NOVEL_SHOCK_SCHEDULE);

  assert.ok(novelAbs.metrics.crisisCyclesYear2 < novelBase.metrics.crisisCyclesYear2, 'Bản hấp thụ phải vượt trội khi Năm 2 đổi sang dịch bệnh mới');
  assert.ok(novelAbs.metrics.minFoodYear2 > novelBase.metrics.minFoodYear2 + 15, 'Quỹ dự phòng đa dụng KU-09 phải cứu lương thực khi gặp blight');
});

test('HD-INV-05 & HD-INV-06: Phép thử Câm thuần observableState + Bộ phân loại mù ĐẠT cả 3 lát cắt và gắn đúng EVIDENCE_TIER', () => {
  const bench = runFullComparisonBenchmark();
  assert.equal(bench.evidenceTier, EVIDENCE_TIER);
  assert.equal(bench.allSilenceTestsPassed, true);

  for (const key of ['A', 'B', 'C']) {
    const sa = bench.slices[key].silenceAudit;
    assert.equal(sa.silenceTestPassed, true);
    assert.equal(sa.blindDiscriminator.picked, 'Y', `Bộ phân loại mù phải chọn đúng bản hấp thụ cho Lát cắt ${key}`);
    assert.ok(sa.observableDivergenceRate >= 0.6);
  }

  assert.equal(runSliceATeacher('absorbed').evidenceTier, EVIDENCE_TIER);
  assert.equal(runSliceBArtisan('absorbed').evidenceTier, EVIDENCE_TIER);
  assert.equal(runSliceCVillage('absorbed').evidenceTier, EVIDENCE_TIER);
});

test('DOM Test (linkedom): hoa-dao-standalone.html chạy sạch không lỗi, bật Phép thử Câm ẩn sạch .dialogue-line & Cổng Kiểm Duyệt hoạt động đúng', async () => {
  const html = await readFile(join(labDir, 'hoa-dao-standalone.html'), 'utf8');
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch, 'hoa-dao-standalone.html phải chứa bundle <script>');

  const { window, document } = parseHTML(html);
  vm.runInNewContext(scriptMatch[1], { window, document, console, Set, Map, JSON, Math, Number, String, Boolean, Array, Object, RegExp, Error });

  // 1. Render ban đầu Lát cắt A có bảng đối chứng
  assert.ok(document.querySelectorAll('#appRoot table').length >= 2);

  // 2. Bật Phép thử Câm → mọi .dialogue-line đều bị gắn lớp muted-hidden
  const silenceToggle = document.getElementById('silenceModeToggle');
  silenceToggle.checked = true;
  silenceToggle.dispatchEvent(new window.Event('change'));
  assert.ok(document.querySelector('.banner-silence'), 'Phải hiện biểu ngữ Phép thử Câm');
  const dialogueLines = [...document.querySelectorAll('.dialogue-line')];
  assert.ok(dialogueLines.length > 0);
  assert.ok(dialogueLines.every(el => el.classList.contains('muted-hidden')), 'Mọi dòng thoại phải bị ẩn khi bật Phép thử Câm');

  // 3. Bật Chế độ Mù A/B → tiêu đề đổi sang PHIÊN BẢN X / Y
  const blindToggle = document.getElementById('blindLabelToggle');
  blindToggle.checked = true;
  blindToggle.dispatchEvent(new window.Event('change'));
  assert.ok(document.getElementById('appRoot').textContent.includes('PHIÊN BẢN X'));

  // 4. Mở tab Kho Tri Thức & bấm thử nút chặn Thiên Đạo Unicode
  const kbTab = document.querySelector('[data-tab="kb"]');
  kbTab.dispatchEvent(new window.Event('click'));
  const btnDao = document.getElementById('btnTestThienDao');
  assert.ok(btnDao, 'Phải có nút kiểm thử chặn Thiên Đạo');
  btnDao.dispatchEvent(new window.Event('click'));
  const out = document.getElementById('guardOutput').textContent;
  assert.ok(out.includes('"accepted": false') && out.includes('HD-INV-01'), 'Nút kiểm thử phải trả về chặn HD-INV-01');
});
