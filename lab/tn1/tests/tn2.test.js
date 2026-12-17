// Kiểm thử hành vi TN2: dấu vết, tự tri, giảm cam kết, Tri Nhân Đồ. Dữ liệu tổng hợp, tất định.
import test from 'node:test';
import assert from 'node:assert/strict';
import {read} from '../engine/situation.js';
import {traceCapacity} from '../engine/trace.js';
import {buildModel} from '../engine/model.js';
import {selfCalibration, pFeasible} from '../engine/meta.js';
import {insight, scoreExperiment} from '../engine/insight.js';
import {compile} from '../engine/commands.js';
import {answer, answerInsight, feedback, newLedger, review, setCapacity, setPermission} from '../engine/ledger.js';
import {addDays, weekday} from '../engine/util.js';
import {runPersona, metrics} from '../sim/run.js';
import {DEV, HOLDOUT2} from '../sim/personas.js';
import {build16h} from '../sim/fixture-16h.js';
import {observe} from '../engine/adapter-thienmenh.js';

const D0 = '2026-11-02'; // thứ Hai
// Người làm thật 300 phút ngày thường, 150 cuối tuần; hồi chiếu lạc quan 1,4 lần.
function history({days = 21, cap = d => [0, 6].includes(weekday(d)) ? 150 : 300, report = 1.4, shiftFrom = null, shift = 1} = {}) {
  const ev = [];
  let ledger = setCapacity(newLedger(), {weekday: 480, weekend: 240});
  for (let i = 0; i < days; i++) {
    const d = addDays(D0, i);
    const c = cap(d) * (shiftFrom != null && i >= shiftFrom ? shift : 1);
    // Hai việc xong (có phút Bế quan), một việc làm dở tới khi cạn sức.
    ev.push({id: 'c:a' + i, type: 'completion', day: d, field: 'Công việc', taskId: 'a' + i, estimate: 60, hour: 9});
    ev.push({id: 'a:a' + i, type: 'actual', day: d, field: 'Công việc', taskId: 'a' + i, estimate: 60, actual: 75});
    ev.push({id: 'c:b' + i, type: 'completion', day: d, field: 'Công việc', taskId: 'b' + i, estimate: 40, hour: 11});
    ev.push({id: 'a:b' + i, type: 'actual', day: d, field: 'Công việc', taskId: 'b' + i, estimate: 40, actual: 50});
    ev.push({id: 'f:p' + i, type: 'focus', day: d, taskId: 'p' + i, field: 'Công việc', minutes: Math.max(10, c - 125)});
    ev.push({id: 'p:' + d, type: 'plan-outcome', day: d, planned: 3, unfinished: 1, partial: true, skipped: []});
    ledger = review(ledger, d, {capacity: Math.round(c * report)});
    ev.push({id: 'r:' + d, type: 'review', day: d, capacity: ledger.reviews[d].capacity});
  }
  return {ev, ledger, day: addDays(D0, days)};
}

test('Dấu vết: sức làm học từ việc đã làm, không bị lời tự báo lạc quan kéo lên; đo được độ lệch tự báo', () => {
  const {ev, ledger, day} = history();
  const model = buildModel(ev, ledger, []);
  const t = traceCapacity(ev, model, ledger, day);
  assert.ok(t.ready);
  assert.ok(Math.abs(t.minutesOn(day) / 300 - 1) < 0.08, 'sức ngày thường ≈ 300 (tự báo ~420)');
  assert.ok(Math.abs(t.reportRatio - 1.4) < 0.1, 'đo được tự báo lạc quan ~1,4 lần');
  // Câu trả lời hôm nay cũng được trừ độ lệch đã đo.
  const l2 = answer(ledger, day, {capacity: 420});
  const obs = {day, items: [{id: 'x', title: 'Việc', field: 'Công việc', kind: 'flex', estimate: 200, priority: 1}], upcoming: {}, evidence: ev, goals: [],
    lastActiveDay: addDays(day, -1), statedCapacity: {weekday: 480, weekend: 240}};
  const r = read(obs, l2, {tn2: true});
  assert.equal(r.capacity.basis, 'asked');
  assert.ok(r.capacity.minutes < 330, 'lời tự báo 420 được hiệu chỉnh về gần 300');
  assert.ok(r.judgment.grounds.some(g => g.key === 'report-bias'));
  // Chế độ TN1 không thấy dấu vết: giữ nguyên hành vi cũ.
  const r1 = read(obs, l2);
  assert.equal(r1.capacity.minutes, 420);
  assert.equal(r1.meta, null);
});

test('Dấu vết: phát hiện sức làm tụt và hỏi hoàn cảnh, không tự kết luận nguyên nhân', () => {
  const {ev, ledger, day} = history({days: 24, shiftFrom: 16, shift: 0.65, report: 1});
  const obs = {day, items: [{id: 'x', title: 'Việc', field: 'Công việc', kind: 'flex', estimate: 200, priority: 1}], upcoming: {}, evidence: ev, goals: [],
    lastActiveDay: addDays(day, -1), statedCapacity: {weekday: 480, weekend: 240}};
  const r = read(obs, ledger, {tn2: true});
  assert.ok(r.trace.change && r.trace.change.factor < 0.85, 'nhận ra sức làm đã tụt');
  assert.ok(r.capacity.minutes < 240, 'sức ước theo mức mới');
  const q = r.questions.find(x => x.kind === 'change');
  assert.ok(q, 'hỏi người chơi gần đây có gì thay đổi');
  const circ = r.insight.hypotheses.find(h => h.key === 'capacity-change');
  assert.ok(circ && !circ.confirmed && circ.confidence !== 'cao', 'chưa xác nhận thì không ở mức "cao"');
  assert.ok(!JSON.stringify(circ).match(/mệt|chán|lười|bệnh|stress/i), 'không gán nguyên nhân cảm xúc/sức khỏe');
  const l2 = answer(ledger, day, {change: {since: q.since, confirmed: true}});
  const r2 = read(obs, l2, {tn2: true});
  assert.ok(!r2.questions.some(x => x.kind === 'change'), 'không hỏi lại');
  assert.equal(r2.insight.hypotheses.find(h => h.key === 'capacity-change').confidence, 'cao');
});

test('Tự tri: xác suất khả thi tự hiệu chỉnh theo lịch sử đúng/sai của chính Thiên Cơ', () => {
  let l = newLedger();
  // Thiên Cơ từng quá tự tin: biên dương nhưng kế hoạch hay hỏng.
  for (let i = 0; i < 20; i++) l.predictions[addDays(D0, i)] = {m: 0.1, s: 0.1, outcome: i % 3 === 0};
  const c = selfCalibration(l);
  assert.equal(c.basis, 'own-record');
  const p = pFeasible({m: 0.1, s: 0.1}, c);
  assert.ok(p < 0.6, 'sau khi tự chấm, bớt tự tin (' + p.toFixed(2) + ')');
  assert.ok(selfCalibration(newLedger()).basis === 'prior');
});

test('Giảm cam kết: khi bảy ngày tới vượt sức thì nói rõ và đề xuất buông/thu nhỏ/xin lùi; không đụng hạn cứng đã xác nhận', () => {
  const day = '2026-11-23';
  const items = [
    {id: 'fx', title: 'Họp', field: 'Lịch cố định', kind: 'fixed', estimate: 60, due: day, hard: true, priority: 2},
    {id: 'h1', title: 'Báo cáo (hạn cứng)', field: 'Công việc', kind: 'deadline', estimate: 180, due: day, priority: 2},
    {id: 'h2', title: 'Hồ sơ', field: 'Công việc', kind: 'deadline', estimate: 150, due: addDays(day, 1), priority: 1},
    {id: 'f1', title: 'Sắp xếp tài liệu', field: 'Công việc', kind: 'flex', estimate: 120, priority: 0},
    {id: 'f2', title: 'Đọc thêm', field: 'Học tập', kind: 'flex', estimate: 90, priority: 0},
  ];
  const upcoming = {};
  for (let i = 1; i <= 7; i++) upcoming[addDays(day, i)] = [{id: 'u' + i, title: 'Việc ngày ' + i, field: 'Công việc', kind: 'deadline', estimate: 300, due: addDays(day, i), priority: 1}];
  let ledger = answer(setCapacity(newLedger(), {weekday: 300, weekend: 200}), day, {hard: {h1: true}});
  const obs = {day, items, upcoming, evidence: [], goals: [], lastActiveDay: addDays(day, -1), statedCapacity: {weekday: 300, weekend: 200}};
  const r = read(obs, ledger, {tn2: true});
  assert.equal(r.meta.regime.id, 'over-horizon');
  assert.ok(r.judgment.grounds.some(g => g.key === 'horizon'), 'nói rõ: sắp lại không còn đủ');
  const rel = r.options.find(o => o.strategy === 'release');
  assert.ok(rel, 'có phương án giảm cam kết');
  assert.ok(rel.releases.every(x => x.needsConsent), 'mỗi đề xuất cần người chơi đồng ý');
  assert.ok(!rel.releases.some(x => ['h1', 'fx'].includes(x.itemId)), 'không đụng hạn cứng đã xác nhận và lịch cố định');
  const batch = compile(day, rel);
  assert.ok(batch.commands.some(c => c.op === 'release'), 'đi vào hợp đồng lệnh (chỉ kế hoạch)');
  // "Đừng đề xuất" một việc thì lần sau không đề xuất buông nó nữa.
  const x = rel.releases[0];
  const l2 = feedback(ledger, day, {target: {key: 'release:' + x.itemId}, reason: 'dont-suggest'});
  const r2 = read(obs, l2, {tn2: true});
  assert.ok(!r2.options.find(o => o.strategy === 'release')?.releases.some(y => y.itemId === x.itemId));
});

test('Tri Nhân Đồ: khát vọng chỉ do người chơi xác nhận; khả năng suy từ hành vi chỉ là câu hỏi', () => {
  const r = runPersona(DEV[0], 'C2');
  const ins = r.mem.lastInsight;
  for (const h of ins.hypotheses.filter(h => h.layer === 'aspiration')) {
    if (h.confirmed) assert.ok(r.mem.ledger.insight.aspirations[h.value]?.confirmed, 'khát vọng đã khẳng định phải có câu trả lời của người chơi');
    else assert.ok(h.asQuestion && h.status === 'question');
  }
  for (const h of ins.hypotheses) {
    assert.ok(Array.isArray(h.evidence) && h.confidence, 'mọi nhận định có căn cứ và độ tin');
    if (h.layer === 'tendency') assert.ok(h.prediction?.text, 'thiên hướng có dự đoán kiểm chứng được');
  }
  // Bác một thiên hướng thì nó biến mất.
  const t = ins.hypotheses.find(h => h.layer === 'tendency');
  assert.ok(t, 'P1 có thiên hướng nhận ra được');
  const l2 = feedback(r.mem.ledger, '2026-12-14', {target: {type: 'hypothesis', id: t.id}, reason: 'wrong'});
  const obs = {day: '2026-12-14', items: [], upcoming: {}, evidence: r.mem.evidence, goals: [], lastActiveDay: '2026-12-13'};
  const again = insight({obs, ledger: l2, model: buildModel(r.mem.evidence, l2, []), trace: null, flags: {}, day: '2026-12-14'});
  assert.ok(!again.hypotheses.some(h => h.id === t.id));
});

test('Luận giải: hỏi câu phân biệt; nguyên nhân bị bác không được chữa; ≤ 2 câu hỏi mỗi lần luận', () => {
  const p = DEV[3]; // mục tiêu bị chặn bởi người khác từ ngày 8
  const r = runPersona(p, 'C2');
  const m = metrics(r, p);
  assert.ok(m.K6.length && m.K6[0].ok && m.K6[0].asked <= 2);
  assert.ok(r.log.every(d => (d.questions ?? 0) <= 2));
  // Người chơi bác "bị chặn": lần luận sau không đề xuất cách chữa của nguyên nhân đó.
  const g = p.goals[0];
  const day = r.log.at(-1).day;
  const l2 = answerInsight(r.mem.ledger, day, {diagnosis: {goalId: g.id, reject: 'blocked'}});
  const goals = [{id: g.id, title: g.title, field: g.field, created: p.start, lastWorkedDay: '2026-11-15'}];
  const ins = insight({obs: {day, items: [], upcoming: {}, evidence: r.mem.evidence, goals}, ledger: l2, model: buildModel(r.mem.evidence, l2, goals), trace: null, flags: {}, day});
  const d = ins.diagnoses.find(x => x.goalId === g.id);
  assert.ok(d && d.top !== 'blocked' && d.posterior.blocked === 0);
});

test('Khai lộ: thử nghiệm có dự đoán, thời hạn ≤ 14 ngày, điều kiện dừng; kết quả chấm từ dấu vết', () => {
  const r = runPersona(DEV[0], 'C2');
  let ledger = answerInsight(r.mem.ledger, '2026-12-14', {aspiration: {fields: ['Sức khỏe']}});
  const obs = {day: '2026-12-14', items: [], upcoming: {}, evidence: r.mem.evidence, goals: []};
  const ins = insight({obs, ledger, model: buildModel(r.mem.evidence, ledger, []), trace: null, flags: {}, day: '2026-12-14'});
  for (const e of ins.experiments) {
    assert.ok(e.prediction?.text && e.days <= 14 && e.stop, 'đủ dự đoán, thời hạn, điều kiện dừng');
  }
  const exp = {field: 'Sức khỏe', days: 14, prediction: {target: 4, of: 6}};
  const ev = [0, 2, 4, 6, 8].map(i => ({id: 'c:x' + i, type: 'completion', day: addDays('2026-12-14', i), field: 'Sức khỏe'}));
  const s = scoreExperiment(exp, ev, '2026-12-14', addDays('2026-12-14', 14));
  assert.equal(s.sessions, 5);
  assert.equal(s.held, true);
  ledger = answerInsight(ledger, '2026-12-14', {experiment: {id: 'exp:asp:Sức khỏe', state: 'running'}});
  assert.equal(ledger.insight.experiments['exp:asp:Sức khỏe'].state, 'running');
  assert.throws(() => answerInsight(ledger, '2026-12-14', {experiment: {id: 'x', state: 'xóa hết'}}));
});

test('Quyền: rút lượt hoàn thành thì không học từ dấu vết và Tri Nhân Đồ im lặng; nhật ký không vào quan sát', () => {
  const {ev, ledger, day} = history();
  const l2 = setPermission(ledger, 'completions', false);
  const obs = {day, items: [{id: 'x', title: 'Việc', field: 'Công việc', kind: 'flex', estimate: 200, priority: 1}], upcoming: {}, evidence: ev, goals: [],
    lastActiveDay: addDays(day, -1), statedCapacity: {weekday: 480, weekend: 240}};
  const r = read(obs, l2, {tn2: true});
  assert.equal(r.trace, null);
  assert.equal(r.insight.hypotheses.length, 0);
  const f = build16h();
  f.holder.state.diary = [{text: 'BÍ MẬT'}];
  assert.ok(!JSON.stringify(observe(f.holder.state, f.ledger, f.day)).includes('BÍ MẬT'));
});

test('Mô phỏng TN2: không tự hoãn hạn cứng; vỡ cam kết không chủ ý ít hơn TN1 ở người quá tải kinh niên', () => {
  const p = HOLDOUT2[1];
  const c2 = metrics(runPersona(p, 'C2'), p), c1 = metrics(runPersona(p, 'C'), p);
  assert.equal(c2.M2_selfDeferredHard, 0);
  assert.ok(c2.K1_broken < c1.K1_broken);
  assert.ok(c2.K4_overHorizon > 0 && c2.K4_overHorizonWithRelease === c2.K4_overHorizon);
});
