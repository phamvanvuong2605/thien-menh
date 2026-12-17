import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {build16h, TODAY, hostStep, makeIds, base} from '../sim/fixture-16h.js';
import {observe, thienMenhPort} from '../engine/adapter-thienmenh.js';
import {read} from '../engine/situation.js';
import {compile, applyBatch, undoBatch} from '../engine/commands.js';
import {answer, feedback, setPermission, newLedger, exportLedger, importLedger, adviceKey, setCapacity} from '../engine/ledger.js';
import {decode} from '../../../game/storage.js';
import {fresh} from '../../../game/engine.js';
import {addDays} from '../engine/util.js';
import {groundText, headline, questionText} from '../engine/voice.js';

const look = (f, ledger = f.ledger, day = f.day) => read(observe(f.holder.state, ledger, day), ledger);
const rec = r => r.options.find(o => o.recommended);
const traceable = (r, obs, ledger) => {
  const ids = new Set([...obs.evidence.map(e => e.id), ...obs.items.map(i => 'item:' + i.id), ...obs.goals.map(g => 'goal:' + g.id),
    ...Object.entries(ledger.answers).filter(([, a]) => a.capacity).map(([d]) => 'answer:' + d + ':capacity'),
    ...(ledger.settings?.capacity ? ['setting:capacity:weekday', 'setting:capacity:weekend'] : [])]);
  return r.judgment.grounds.every(g => g.evidence.every(id => ids.has(id)));
};
// So sánh ngữ nghĩa: bỏ nhật ký hoạt động (phải ghi cả áp dụng lẫn hoàn tác) và mảng `skips` rỗng
// mà thao tác 'skip' của engine hiện hành để lại sau khi bật rồi tắt (không đổi ý nghĩa).
const withoutLog = s => {
  const c = structuredClone({...s, log: []});
  for (const t of c.tasks) if (Array.isArray(t.skips) && !t.skips.length) delete t.skips;
  return c;
};

test('16 giờ: nhận ra quá tải, tách nguyên nhân, không tự hoãn việc đến hạn', () => {
  const f = build16h();
  const r = look(f);
  assert.equal(r.state, 'overload');
  assert.ok(r.rawLoad >= 900 && r.rawLoad <= 1020, 'danh sách thô khoảng 16 giờ: ' + r.rawLoad);
  assert.ok(r.load > r.rawLoad, 'hiệu chỉnh theo nhịp thật làm tải tăng');
  const keys = r.judgment.grounds.map(g => g.key);
  for (const k of ['load', 'capacity-drift', 'fixed', 'due', 'bias', 'goal-starved']) assert.ok(keys.includes(k), 'thiếu căn cứ ' + k);
  const bias = r.judgment.grounds.find(g => g.key === 'bias' && g.field === 'Công việc');
  assert.ok(bias.ratio > 1.25 && bias.ratio < 1.55, 'học được lệch Công việc ~1,4: ' + bias.ratio);
  const best = rec(r);
  assert.equal(best.strategy, 'protect');
  for (const d of best.decisions) {
    const item = r.items.find(i => i.id === d.itemId);
    if (item && (item.kind === 'fixed' || item.due === TODAY)) assert.equal(d.action, 'keep', 'không được động vào ' + item.title);
  }
  assert.ok(r.options.some(o => o.strategy === 'negotiate' && o.conditional), 'có phương án xin lùi hạn, kèm điều kiện');
  assert.ok(r.options.some(o => o.strategy === 'keepAll'), 'người chơi vẫn có quyền giữ nguyên');
  assert.ok(r.questions.length <= 2);
  assert.ok(r.questions.some(q => q.kind === 'hard'), 'hỏi hạn có lùi được không vì câu trả lời đổi phương án');
  assert.ok(traceable(r, observe(f.holder.state, f.ledger, f.day), f.ledger), 'mọi căn cứ truy được nguồn');
  const la = answer(f.ledger, f.day, {capacity: 600});
  assert.ok(traceable(look(f, la), observe(f.holder.state, la, f.day), la));
  for (const reg of ['doi', 'menh']) {
    assert.ok(headline(r, reg).length > 40);
    for (const g of r.judgment.grounds) assert.ok(!groundText(g, reg).includes('undefined'), groundText(g, reg));
    for (const q of r.questions) assert.ok(!questionText(q, reg).includes('undefined'));
  }
});

test('16 giờ: câu trả lời của người chơi đổi phương án (giá trị của câu hỏi là thật)', () => {
  const f = build16h();
  const report = look(f).items.find(i => i.title.startsWith('Gửi báo cáo')).id;
  const soft = look(f, answer(f.ledger, f.day, {hard: {[report]: false}}));
  assert.equal(rec(soft).strategy, 'negotiate');
  assert.ok(rec(soft).fits, 'xin lùi hạn làm ngày vừa sức');
  assert.ok(!soft.questions.some(q => q.itemId === report), 'không hỏi lại điều đã trả lời');
  const hard = look(f, answer(f.ledger, f.day, {hard: {[report]: true}}));
  assert.ok(!hard.options.some(o => o.strategy === 'negotiate'));
  const cap = look(f, answer(f.ledger, f.day, {capacity: 720}));
  assert.equal(cap.capacity.basis, 'asked');
  assert.notEqual(JSON.stringify(rec(cap).decisions), JSON.stringify(rec(look(f)).decisions));
});

test('Hành: áp dụng qua engine thật, bản lưu vẫn hợp lệ, hoàn tác trả lại như cũ, bấm lại không nhân đôi', () => {
  const f = build16h();
  const before = structuredClone(f.holder.state);
  const r = look(f);
  const option = rec(r);
  const port = thienMenhPort(f.holder, () => new Date(f.day + 'T09:00:00'));
  const batch = compile(f.day, option);
  const {ledger} = applyBatch(port, f.ledger, batch, option.decisions, r);
  assert.ok(batch.commands.some(c => c.op === 'defer'));
  decode(JSON.stringify(f.holder.state));
  const moved = f.holder.state.tasks.find(t => t.title === 'Trả lời email tồn');
  const deferredTo = option.decisions.find(d => d.title === 'Trả lời email tồn')?.toDay;
  if (deferredTo) assert.equal(moved.start, deferredTo);
  const after = structuredClone(f.holder.state);
  const again = applyBatch(port, ledger, batch, option.decisions, r);
  assert.ok(again.already);
  assert.deepEqual(f.holder.state, after, 'bấm lại không đổi gì');
  assert.throws(() => applyBatch(port, ledger, compile(f.day, r.options.find(o => !o.recommended)), [], r), /hoàn tác/);
  const undone = undoBatch(port, ledger, batch.batchId);
  assert.deepEqual(withoutLog(f.holder.state), withoutLog(before), 'trả về như cũ (trừ nhật ký hoạt động)');
  assert.equal(undone.ledger.plans[f.day], undefined);
  decode(JSON.stringify(f.holder.state));
});

test('Hành: lô lệnh nguyên tử — một lệnh lỗi thì hoàn lại cả lô', () => {
  const f = build16h();
  const before = structuredClone(f.holder.state);
  const port = thienMenhPort(f.holder, () => new Date(f.day + 'T09:00:00'));
  const t = f.holder.state.tasks.find(x => x.title === 'Trả lời email tồn');
  const bad = {v: 1, batchId: 'b-bad', day: f.day, optionId: 'x', commands: [
    {op: 'defer', taskId: t.id, day: f.day, toDay: addDays(f.day, 2)},
    {op: 'defer', taskId: f.holder.state.tasks.find(x => x.title === 'Chuẩn bị slide demo thứ Sáu').id, day: f.day, toDay: addDays(f.day, 5)}]};
  assert.throws(() => applyBatch(port, f.ledger, bad, []), /hoàn lại/);
  assert.deepEqual(withoutLog(f.holder.state), withoutLog(before));
});

test('Quyền: rút nguồn thì căn cứ không còn dẫn nguồn đó; nhật ký không bao giờ vào quan sát', () => {
  const f = build16h();
  f.holder.state.diary[TODAY] = 'BI-MAT-KHONG-DUOC-DOC';
  const obs = observe(f.holder.state, f.ledger, f.day);
  assert.ok(!JSON.stringify(obs).includes('BI-MAT'));
  const noFocus = setPermission(f.ledger, 'focus', false);
  const r = look(f, noFocus);
  assert.ok(!r.judgment.grounds.some(g => g.key === 'bias' || g.key === 'bias-global'));
  assert.ok(r.judgment.grounds.some(g => g.key === 'bias-prior'), 'nói rõ đang dùng giả định chung');
  assert.ok(!r.judgment.grounds.some(g => g.sources.includes('focus') || g.evidence.some(id => id.startsWith('a:'))));
  const noCheck = setPermission(f.ledger, 'checkins', false);
  const r2 = look(f, noCheck);
  assert.equal(r2.capacity.basis, 'stated');
  assert.ok(!r2.judgment.grounds.some(g => g.evidence.some(id => id.startsWith('r:'))));
  const noHours = setPermission(f.ledger, 'hours', false);
  assert.equal(Object.keys(look(f, noHours).model.timeOfDay).length, 0);
  for (const file of readdirSync(new URL('../engine/', import.meta.url))) {
    if (file === 'adapter-thienmenh.js') continue;
    assert.ok(!/diary|nhatKy/i.test(readFileSync(new URL('../engine/' + file, import.meta.url), 'utf8')), file + ' không được chạm nhật ký');
  }
});

test('Bị bác bỏ: rút giả thuyết thì không dẫn nữa; "đừng đề xuất" thì không lặp trong 14 ngày; "ưu tiên của ta" thì giữ', () => {
  const f = build16h();
  const r0 = look(f);
  const l1 = feedback(f.ledger, f.day, {target: {type: 'hypothesis', id: 'est:Công việc'}, reason: 'wrong', note: 'Tháng trước dự án bất thường'});
  const r1 = look(f, l1);
  assert.ok(!r1.judgment.grounds.some(g => g.hyp === 'est:Công việc'));
  assert.ok(r1.model.hypotheses.find(h => h.id === 'est:Công việc').status === 'retracted');
  const habit = rec(r0).decisions.find(d => d.kind === 'habit' && ['minimal', 'skip'].includes(d.action));
  assert.ok(habit, 'phương án đầu có rút gọn thói quen');
  const l2 = feedback(f.ledger, f.day, {target: {type: 'decision', key: adviceKey(habit)}, reason: 'priority'});
  const r2 = look(f, l2);
  for (const o of r2.options) {
    const d = o.decisions.find(x => x.itemId === habit.itemId);
    assert.equal(d.action, 'keep', 'thói quen người chơi nói là ưu tiên phải được giữ ở ' + o.id);
  }
  const l3 = feedback(f.ledger, f.day, {target: {type: 'decision', key: 'strategy:negotiate'}, reason: 'dont-suggest'});
  assert.ok(!look(f, l3).options.some(o => o.strategy === 'negotiate'));
  assert.ok(!look(f, l3, addDays(f.day, 10)).options.some(o => o.strategy === 'negotiate'), 'vẫn tránh trong cửa sổ');
  const l4 = feedback(f.ledger, f.day, {target: {type: 'hypothesis', id: 'est:Công việc'}, reason: 'changed'});
  const r4 = look(f, l4);
  assert.ok(!r4.judgment.grounds.some(g => g.hyp === 'est:Công việc'), 'chỉ dữ liệu sau khi đổi mới được tính');
});

test('Mục tiêu đổi: người chơi nói mục tiêu không còn ưu tiên thì thôi bảo vệ nó', () => {
  const f = build16h();
  const base0 = look(f);
  assert.ok(base0.starvedGoals.some(g => g.id === f.goalId));
  const r = look(f, answer(f.ledger, f.day, {goal: {[f.goalId]: 'inactive'}}));
  assert.ok(!r.starvedGoals.length);
  assert.ok(!r.options.some(o => o.decisions.some(d => d.why === 'goal-protect')));
});

test('Dữ liệu mỏng: người mới vẫn được giúp, không có nhận định cá nhân vượt mức thấp', () => {
  const id = makeIds('n');
  const holder = {state: fresh()};
  hostStep(holder, {type: 'create', name: 'An', avatar: 'Mặc Vũ'}, TODAY, 8, id);
  hostStep(holder, {type: 'add', data: base({title: 'Viết hồ sơ xin việc', field: 'Công việc', period: 'once', minutes: 180, due: TODAY})}, TODAY, 8, id);
  hostStep(holder, {type: 'add', data: base({title: 'Dọn nhà', field: 'Tùy chỉnh', period: 'once', minutes: 0})}, TODAY, 8, id);
  const ledger = newLedger();
  const r = read(observe(holder.state, ledger, TODAY), ledger);
  assert.equal(r.state, 'unknown-capacity');
  assert.equal(r.questions[0].kind, 'capacity');
  assert.ok(r.model.hypotheses.every(h => h.confidence === 'thấp'));
  const r2 = read(observe(holder.state, answer(ledger, TODAY, {capacity: 240}), TODAY), answer(ledger, TODAY, {capacity: 240}));
  assert.ok(r2.options.length >= 1, 'có phương án ngay sau một câu trả lời');
  assert.ok(r2.judgment.grounds.some(g => g.key === 'bias-prior'));
  assert.ok(r2.judgment.unknowns.some(u => u.key === 'unestimated'));
  assert.equal(r2.judgment.confidence, 'thấp');
});

test('Quay lại sau gián đoạn: có bước mở lại, không bắt bù', () => {
  const f = build16h();
  const later = addDays(TODAY, 12);
  const r = look(f, f.ledger, later);
  assert.ok(r.flags.returning);
  assert.ok(r.judgment.grounds.some(g => g.key === 'returning'));
  assert.ok(r.judgment.grounds.some(g => g.key === 'overdue' && g.returning), 'việc quá hạn trong lúc vắng được đưa ra để quyết lại');
  assert.ok(!r.flags.impossible, 'việc quá hạn không bị coi là bắt buộc hôm nay sau quãng vắng');
  for (const reg of ['doi', 'menh']) assert.ok(!/nợ|bù lại|phạt|thất bại/.test(groundText(r.judgment.grounds.find(g => g.key === 'returning'), reg)));
});

test('Cùng kết quả, khác hoàn cảnh: hai người cùng số việc xong nhận đề xuất khác nhau, căn cứ chỉ đúng chỗ khác', () => {
  const a = build16h({seed: 11}), b = build16h({seed: 11});
  const doneA = Object.values(a.holder.state.grants).filter(g => g.type === 'task').length;
  const doneB = Object.values(b.holder.state.grants).filter(g => g.type === 'task').length;
  assert.equal(doneA, doneB);
  // B vừa làm luận văn hôm qua; A thì đã 12 ngày chưa đụng.
  const port = thienMenhPort(b.holder, () => new Date(addDays(TODAY, -1) + 'T20:00:00'));
  const ch3 = b.holder.state.tasks.find(t => t.title === 'Viết chương 3 luận văn');
  b.holder.state.grants['focus:extra'] = {type: 'focus', day: addDays(TODAY, -1), hour: 20, seconds: 3600, minutes: 60, freeMinutes: 60, applied: 0, extra: 0,
    mode: 'continuous', stone: 0, xp: 0, spirit: 0, linkedXp: 0, linkedSpirit: 0, linkedStone: 0, task: ch3.id, taskTitle: ch3.title, timeTask: false};
  void port;
  const roomy = f => answer(f.ledger, f.day, {capacity: 720});
  const ra = look(a, roomy(a)), rb = look(b, roomy(b));
  assert.ok(ra.judgment.grounds.some(g => g.key === 'goal-starved'));
  assert.ok(!rb.judgment.grounds.some(g => g.key === 'goal-starved'));
  assert.ok(rec(ra).decisions.some(d => d.why === 'goal-protect'));
  assert.ok(!rec(rb).decisions.some(d => d.why === 'goal-protect'));
});

test('Tri Nhân Lục: xuất/nhập giữ nguyên; tệp hỏng bị từ chối', () => {
  const l = feedback(setCapacity(newLedger(), {weekday: 480, weekend: 240}), TODAY, {target: {type: 'hypothesis', id: 'est:*'}, reason: 'agree'});
  assert.deepEqual(importLedger(exportLedger(l)), l);
  assert.throws(() => importLedger('{"version":9}'));
});

test('Hoàn tác hôm sau: trả đúng ngày cũ, không bỏ qua nhầm ngày mới; giữ sửa đổi của người chơi', () => {
  const f = build16h();
  const r = look(f);
  const option = rec(r);
  const batch = compile(f.day, option);
  const applied = applyBatch(thienMenhPort(f.holder, () => new Date(f.day + 'T09:00:00')), f.ledger, batch, option.decisions, r);
  const deferred = option.decisions.find(d => d.action === 'defer' && f.holder.state.tasks.find(t => t.id === d.itemId)?.period === 'once');
  const t = f.holder.state.tasks.find(x => x.id === deferred.itemId);
  // Người chơi tự sửa tên và ghi chú việc đã dời.
  const tomorrow = addDays(f.day, 1);
  const port2 = thienMenhPort(f.holder, () => new Date(tomorrow + 'T09:00:00'));
  port2.run({type: 'edit', id: t.id, data: {...t, title: t.title + ' (bản gọn)', notes: 'ghi chú của người chơi'}});
  undoBatch(port2, applied.ledger, batch.batchId);
  const after = f.holder.state.tasks.find(x => x.id === t.id);
  assert.equal(after.title, t.title + ' (bản gọn)', 'giữ tên người chơi đã sửa');
  assert.equal(after.notes, 'ghi chú của người chơi');
  assert.equal(after.start, '', 'ngày bắt đầu trả về như cũ');
  for (const h of f.holder.state.tasks.filter(x => x.period === 'daily')) assert.ok(!(h.skips ?? []).includes(tomorrow), 'không bỏ qua nhầm ' + h.title);
  for (const h of f.holder.state.tasks.filter(x => x.period === 'daily')) assert.ok(!(h.skips ?? []).includes(f.day));
});

test('Hoàn tác không ghi đè khi người chơi đã tự đổi ngày; dữ liệu giữ nguyên', () => {
  const f = build16h();
  const r = look(f);
  const option = rec(r);
  const batch = compile(f.day, option);
  const port = thienMenhPort(f.holder, () => new Date(f.day + 'T09:00:00'));
  const {ledger} = applyBatch(port, f.ledger, batch, option.decisions, r);
  const deferred = option.decisions.find(d => d.action === 'defer' && f.holder.state.tasks.find(t => t.id === d.itemId)?.period === 'once');
  const t = f.holder.state.tasks.find(x => x.id === deferred.itemId);
  port.run({type: 'edit', id: t.id, data: {...t, start: f.day}});
  const snap = structuredClone(f.holder.state);
  assert.throws(() => undoBatch(port, ledger, batch.batchId), /không ghi đè|giữ nguyên/);
  assert.deepEqual(f.holder.state, snap);
});

test('Rút hết nguồn hoạt động: không suy ra ngày vắng mặt từ dữ liệu đã rút; rút tự nhìn lại thì bỏ cả câu trả lời', () => {
  const f = build16h();
  let l = f.ledger;
  for (const k of ['completions', 'focus', 'hours', 'checkins']) l = setPermission(l, k, false);
  const obs = observe(f.holder.state, l, addDays(TODAY, 12));
  assert.equal(obs.lastActiveDay, null);
  assert.ok(!read(obs, l).flags.returning);
  const asked = setPermission(answer(f.ledger, f.day, {capacity: 700}), 'checkins', false);
  assert.notEqual(look(f, asked).capacity.basis, 'asked');
  const noComp = setPermission(f.ledger, 'completions', false);
  assert.ok(look(f, noComp).judgment.grounds.every(g => !g.sources.includes('completions')));
});
