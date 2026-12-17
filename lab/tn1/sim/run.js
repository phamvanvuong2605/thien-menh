// Chạy một chiến lược trên một persona trong thế giới giả lập, rồi đo theo hợp đồng kiểm định.
import {makeWorld, habitItems, goalItems, trueMinutes, itemRoll} from './world.js';
import {recordPrediction, scorePrediction} from '../engine/meta.js';
import {read} from '../engine/situation.js';
import {newLedger, answer, answerInsight, review, setCapacity, feedback} from '../engine/ledger.js';
import {addDays, dayType, rng, sum, weekday} from '../engine/util.js';

const remainingRaw = it => Math.max(0, it.estimate - (it.doneRaw ?? 0));
const tmSort = (a, b) => b.priority - a.priority || (a.due ?? '9999').localeCompare(b.due ?? '9999') || a.id.localeCompare(b.id);
const isDue = (it, day) => it.due && it.due <= day;

// ---------- Đối chứng ----------
function planA({today}) {
  const fixed = today.filter(i => i.kind === 'fixed');
  const rest = today.filter(i => i.kind !== 'fixed').sort(tmSort);
  return {order: [...fixed, ...rest].map(item => ({item, raw: remainingRaw(item)})), defers: []};
}

function knownLoadRaw(persona, day) {
  return sum(persona.fixed?.[weekday(day)] ?? [], f => f.minutes) + sum(persona.habits, h => h.estimate);
}

function planB({persona, day, today: today0, board, mem}, lookahead, pad = 1, buffer = 0, dropRule = false) {
  const cap = persona.stated[dayType(day)] * (1 - buffer);
  // B4: quy tắc phổ thông "việc bị dời ≥ 3 lần thì bỏ" (người chơi áp dụng quy tắc, nên tính là buông có chủ ý).
  const released = [];
  if (dropRule) for (const it of today0) if ((mem.deferB?.[it.id] ?? 0) >= 3 && it.kind !== 'fixed' && !it.daily && !it.hardTruth) released.push({item: it, kind: 'drop', accepted: true});
  const today = today0.filter(it => !released.some(r => r.item === it));
  const remainingRaw = it => Math.max(0, it.estimate - (it.doneRaw ?? 0)) * (it.kind === 'fixed' ? 1 : pad);
  const must = today.filter(i => i.kind === 'fixed' || isDue(i, day));
  const rest = today.filter(i => !must.includes(i)).sort(tmSort);
  let used = sum(must, remainingRaw);
  const keep = [], cut = [];
  for (const it of rest) (used + remainingRaw(it) <= cap ? (keep.push(it), used += remainingRaw(it)) : cut.push(it));
  const defers = [];
  for (const it of cut) {
    if (it.daily) continue; // thói quen/bước mục tiêu bị cắt: bỏ qua hôm nay
    let to = addDays(day, 1);
    if (lookahead) {
      to = null;
      for (let i = 1; i <= 7; i++) {
        const d = addDays(day, i);
        if (it.due && d > it.due) break;
        const load = knownLoadRaw(persona, d) + (board[d] ?? 0);
        if (load * pad + remainingRaw(it) <= persona.stated[dayType(d)] * (1 - buffer)) { to = d; break; }
      }
      to ??= it.due && it.due > day ? it.due : addDays(day, 7);
    }
    board[to] = (board[to] ?? 0) + remainingRaw(it);
    defers.push({item: it, toDay: to});
    if (mem) (mem.deferB ??= {})[it.id] = (mem.deferB[it.id] ?? 0) + 1;
  }
  for (const r of released) { r.item.released = 'drop'; r.item.done = false; r.item.droppedDay = day; }
  return {order: [...must, ...keep].map(item => ({item, raw: Math.max(0, item.estimate - (item.doneRaw ?? 0))})), defers, released};
}

// ---------- Thiên Cơ TN1 ----------
function planC(ctx, variant) {
  const {persona, day, today, mem, w, rand} = ctx;
  const toEngine = it => ({id: it.id, title: it.title, field: it.field, kind: it.kind === 'fixed' ? 'fixed' : it.kind,
    estimate: it.kind === 'fixed' ? it.estimate : remainingRaw(it), due: it.due && it.due < day ? day : it.due, hard: null,
    priority: it.priority, goalId: it.goalId ?? null, deferCount: mem.ledger.deferCount[it.base ?? it.id] ?? 0});
  const upcoming = {};
  for (let i = 1; i <= 7; i++) {
    const d = addDays(day, i);
    upcoming[d] = [
      ...(persona.fixed?.[weekday(d)] ?? []).map((f, j) => ({id: 'kf' + d + j, title: f.title, field: 'Lịch cố định', kind: 'fixed', estimate: f.minutes, priority: 2})),
      ...persona.habits.map(h => ({id: h.id + '@' + d, title: h.title, field: h.field, kind: 'habit', estimate: h.estimate, priority: 1})),
      ...mem.backlog.filter(it => it.plannedDay === d).map(toEngine),
    ];
  }
  const obs = {day, items: today.map(toEngine), upcoming, evidence: variant.learn ? mem.evidence : [],
    goals: persona.goals.map(g => ({id: g.id, title: g.title, field: g.field, created: persona.start, lastWorkedDay: mem.goalLast[g.id] ?? null})),
    lastActiveDay: mem.lastActive, statedCapacity: persona.stated};
  let ledger = mem.ledger;
  const ropts = {tn2: Boolean(variant.tn2), noTrace: variant.noTrace, noRelease: variant.noRelease};
  let reading = read(obs, ledger, ropts);
  // Người chơi mô phỏng trả lời câu hỏi (không phải lúc nào cũng trả lời).
  if (variant.ask) {
    for (const q of reading.questions) {
      if (q.kind === 'capacity' && w.answerRoll < 0.6) ledger = answer(ledger, day, {capacity: Math.max(30, Math.round(w.cap * (persona.reportBias ?? 1) * (1 + (rand() - 0.5) * 0.1)))});
      if (q.kind === 'hard' && rand() < 0.9) ledger = answer(ledger, day, {hard: {[q.itemId]: Boolean(today.find(i => i.id === q.itemId)?.hardTruth)}});
      if (q.kind === 'change') ledger = answer(ledger, day, {change: {since: q.since, confirmed: true}});
      // Tri Nhân Đồ: người chơi mô phỏng trả lời theo sự thật ẩn, đúng 85% (có lúc trả lời sai hoặc qua loa).
      const g = q.goalId && persona.goals.find(x => x.id === q.goalId);
      const cause = g ? (g.stall && w.i >= g.stall.from ? g.stall.cause : 'no-slot') : null;
      const honest = itemRoll(q.id + day, 'honest') < 0.85;
      if (q.kind === 'goal-want') ledger = answerInsight(ledger, day, {diagnosis: {goalId: q.goalId, want: (cause === 'not-wanted') === honest ? 'no' : 'yes'}});
      if (q.kind === 'goal-block') ledger = answerInsight(ledger, day, {diagnosis: {goalId: q.goalId, blocked: (cause === 'blocked') === honest ? 'yes' : 'no'}});
      if (q.kind === 'aspiration') ledger = answerInsight(ledger, day, {aspiration: persona.aspirations?.length && itemRoll(persona.id + day, 'asp') < 0.8
        ? {fields: persona.aspirations.map(a => a.field)} : {declined: true}});
    }
    if (reading.questions.length) reading = read(obs, ledger, ropts);
  }
  // Cách chữa sau luận giải: người chơi mô phỏng nhận (80%) hoặc bác (20%, khi đó nguyên nhân bị loại khỏi lần luận sau).
  for (const d of reading.insight?.diagnoses ?? []) {
    if (!d.settled || mem.treated?.[d.goalId] === d.top) continue;
    (mem.treated ??= {})[d.goalId] = d.top;
    (mem.diagLog ??= []).push({day, i: w.i, goalId: d.goalId, top: d.top, asked: d.asked, posterior: d.posterior[d.top]});
    if (itemRoll(d.goalId + day, 'accept') >= 0.8) { ledger = answerInsight(ledger, day, {diagnosis: {goalId: d.goalId, reject: d.top}}); continue; }
    ledger = answerInsight(ledger, day, {diagnosis: {goalId: d.goalId, accept: d.top}});
    if (d.top === 'too-big') (mem.smallStep ??= {})[d.goalId] = 20; // người chơi sửa bước của mục tiêu xuống 20 phút (thao tác nền bình thường)
    if (d.top === 'not-wanted') ledger = answer(ledger, day, {goal: {[d.goalId]: 'inactive'}}), (mem.goalPaused ??= {})[d.goalId] = true;
    if (d.top === 'blocked') (mem.unblockAt ??= {})[d.goalId] = addDays(day, 2);
  }
  for (const [gid, at] of Object.entries(mem.unblockAt ?? {})) if (day >= at) (mem.unblocked ??= {})[gid] = true;
  const option = reading.options.find(o => o.recommended);
  const order = [], defers = [], negotiated = [], released = [];
  const byId = new Map(today.map(i => [i.id, i]));
  // Giảm cam kết: người chơi mô phỏng tự quyết từng đề xuất theo "sự thật" của việc (có bỏ được, thu nhỏ được, hạn có lùi được không).
  for (const d of (option?.decisions ?? []).filter(d => d.action === 'release')) {
    const it = byId.get(d.itemId);
    if (!it) continue;
    const pr = it.priority ?? 1;
    let ok = false;
    if (d.release === 'drop') ok = !it.hardTruth && itemRoll(it.id, 'drop') < [0.7, 0.35, 0.05][pr];
    if (d.release === 'shrink') ok = itemRoll(it.id, 'shrink') < 0.6;
    if (d.release === 'renegotiate') ok = !it.hardTruth && itemRoll(it.id, 'reneg') < 0.85;
    released.push({item: it, kind: d.release, accepted: ok});
    if (!ok) continue;
    if (d.release === 'drop') { it.released = 'drop'; it.droppedDay = day; }
    if (d.release === 'shrink') { const left = remainingRaw(it); it.estimate = (it.doneRaw ?? 0) + left * 0.6; it.shrunk = true; }
    if (d.release === 'renegotiate') { it.due = d.toDay; it.negotiated = true; it.plannedDay = undefined; }
  }
  for (const r of released.filter(r => !r.accepted && r.kind === 'renegotiate' && r.item.due && r.item.due <= day))
    order.push({item: r.item, raw: remainingRaw(r.item), forced: true});
  for (const d of option?.decisions ?? []) {
    const it = byId.get(d.itemId);
    const ratio = it ? (reading.items.find(x => x.id === it.id)?.adj ?? 1) / Math.max(1, it.kind === 'fixed' ? it.estimate : remainingRaw(it)) : 1;
    if (d.action === 'keep' && !it?.released) order.push({item: it, raw: it.kind === 'fixed' ? it.estimate : remainingRaw(it)});
    if (d.action === 'minimal') order.push({item: it, raw: Math.min(remainingRaw(it), d.minutes / ratio), minimal: true});
    if (d.action === 'defer' && !it?.released) defers.push({item: it, toDay: d.toDay});
    if (d.action === 'negotiate') negotiated.push({item: it, toDay: d.toDay});
    if (d.action === 'add-block') {
      const g = persona.goals.find(x => x.id === d.goalId);
      const block = {id: g.id + '-block@' + day, title: 'Khối mục tiêu', field: g.field, kind: 'goal-step', estimate: d.minutes / (reading.model.estimate.global.ratio || 1),
        goalId: g.id, priority: 1, noise: 1, daily: true};
      order.push({item: block, raw: block.estimate});
    }
  }
  if (!option) for (const it of [...today].sort(tmSort)) order.push({item: it, raw: remainingRaw(it)});
  ledger = structuredClone(ledger);
  ledger.plans[day] = {optionId: option?.id, decisions: option?.decisions ?? []};
  ledger.days[day] = {state: reading.state, load: reading.load, cap: reading.capacity.minutes};
  for (const d of defers) ledger.deferCount[d.item.base ?? d.item.id] = (ledger.deferCount[d.item.base ?? d.item.id] ?? 0) + 1;
  if (variant.tn2 && reading.meta) ledger = recordPrediction(ledger, day, reading.meta.margin, reading.meta.p, option?.id);
  for (const r of released.filter(r => !r.accepted)) ledger = feedback(ledger, day, {target: {key: 'release:' + r.item.id}, reason: 'dont-suggest'});
  mem.ledger = ledger;
  if (reading.insight) mem.lastInsight = reading.insight;
  return {order, defers, negotiated, reading, option, released};
}

export const STRATEGIES = {
  A: {label: 'Thiên Mệnh hiện hành', plan: c => planA(c)},
  B1: {label: 'Phổ thông: đẩy sang mai', plan: c => planB(c, false)},
  B2: {label: 'Phổ thông: xếp theo sức chứa', plan: c => planB(c, true)},
  B3: {label: 'Phổ thông có đệm (+25%, chừa 10%)', plan: c => planB(c, true, 1.25, 0.1)},
  C: {label: 'Thiên Cơ TN1', plan: c => planC(c, {learn: true, ask: true}), tn1: true, review: true},
  'C-nolearn': {label: 'TN1 không học (chỉ tiên nghiệm)', plan: c => planC(c, {learn: false, ask: true}), tn1: true},
  'C-noask': {label: 'TN1 không hỏi, không hồi chiếu', plan: c => planC(c, {learn: true, ask: false}), tn1: true},
  B4: {label: 'Phổ thông có đệm + bỏ việc dời ≥3 lần', plan: c => planB(c, true, 1.25, 0.1, true)},
  C2: {label: 'Thiên Cơ TN2', plan: c => planC(c, {learn: true, ask: true, tn2: true}), tn1: true, review: true, tn2: true},
  'C2-notrace': {label: 'TN2 không học từ dấu vết', plan: c => planC(c, {learn: true, ask: true, tn2: true, noTrace: true}), tn1: true, review: true, tn2: true},
  'C2-norelease': {label: 'TN2 không giảm cam kết', plan: c => planC(c, {learn: true, ask: true, tn2: true, noRelease: true}), tn1: true, review: true, tn2: true},
};

export function runPersona(persona, key) {
  const strat = STRATEGIES[key];
  const world = makeWorld(persona);
  const rand = rng(persona.seed * 7 + 3);
  const mem = {backlog: [], evidence: [], goalLast: {}, lastActive: null, ledger: setCapacity(newLedger(), persona.stated)};
  const board = {};
  const log = [];
  const deferrals = [];
  for (const w of world) {
    const day = w.day;
    mem.backlog.push(...w.arrivals.map(a => ({...a})));
    const goalsToday = goalItems(persona, w).filter(it => !mem.goalPaused?.[it.goalId])
      .map(it => mem.smallStep?.[it.goalId] ? {...it, estimate: mem.smallStep[it.goalId]} : it);
    const today = [...w.fixed, ...habitItems(persona, w), ...goalsToday,
      ...mem.backlog.filter(it => !it.done && !it.released && (!it.plannedDay || it.plannedDay <= day))];
    if (w.rest) { log.push({day, rest: true}); continue; }
    const scheduledTrue = sum(today.filter(it => it.kind === 'fixed' || it.daily || it.plannedDay === day || it.due === day),
      it => trueMinutes(persona, it, it.kind === 'fixed' ? it.estimate : remainingRaw(it)));
    const deferredIn = sum(today.filter(it => it.plannedDay === day), it => trueMinutes(persona, it, remainingRaw(it)));
    const truthAll = sum(today, it => trueMinutes(persona, it, it.kind === 'fixed' ? it.estimate : remainingRaw(it)));
    const overloaded = truthAll > w.cap;
    const plan = strat.plan({persona, day, today, board, mem, w, rand});
    // Đàm phán hạn: thành công nếu hạn thật sự mềm (85%); thất bại thì người chơi buộc phải làm.
    for (const n of plan.negotiated ?? []) {
      if (!n.item.hardTruth && rand() < 0.85) { n.item.due = n.toDay; n.item.plannedDay = n.toDay; n.item.negotiated = true; }
      else plan.order.push({item: n.item, raw: remainingRaw(n.item), forced: true});
    }
    for (const d of plan.defers) {
      d.item.plannedDay = d.toDay;
      deferrals.push({from: day, to: d.toDay, id: d.item.id, hard: Boolean(isDue(d.item, day) && d.item.hardTruth)});
    }
    const planTrue = sum(plan.order, p => trueMinutes(persona, p.item, p.raw));
    // Thực thi: lịch cố định trước, rồi theo thứ tự kế hoạch. Làm dở thì giữ phần đã làm.
    let left = w.cap;
    const doneToday = [];
    // Người chơi tự chọn thứ tự làm trong ngày: lĩnh vực ưa thích trước; người làm sát hạn để việc còn xa hạn sau cùng.
    const pref0 = persona.truth.freePref, late0 = persona.truth.style === 'late';
    const orderKey = p => (pref0 && p.item.field === pref0 ? 0 : 1) * 2 + (late0 && p.item.due && p.item.due >= addDays(day, 2) ? 1 : 0);
    const work = plan.order.filter(p => p.item.kind !== 'fixed').map((p, j) => ({p, j})).sort((a, b) => orderKey(a.p) - orderKey(b.p) || a.j - b.j).map(x => x.p);
    const ordered = [...plan.order.filter(p => p.item.kind === 'fixed'), ...work];
    let hourCursor = 8;
    const stallSkip = p => {
      const g = p.item.goalId && persona.goals.find(x => x.id === p.item.goalId);
      const st = g?.stall;
      if (!st || w.i < st.from || mem.unblocked?.[g.id] || mem.goalPaused?.[g.id]) return false;
      const roll = itemRoll(p.item.id, 'stall');
      if (st.cause === 'too-big') return p.raw > (st.okMinutes ?? 30) + 1 && roll < 0.85;
      if (st.cause === 'not-wanted') return roll < 0.9;
      if (st.cause === 'blocked') return true;
      return false;
    };
    const lateSkip = p => persona.truth.style === 'late' && p.item.due && p.item.due >= addDays(day, 2) && itemRoll(p.item.id, 'late' + day) < 0.5;
    for (const p of ordered) {
      const need = trueMinutes(persona, p.item, p.raw);
      if (p.item.kind === 'fixed') { left -= need; continue; }
      if (stallSkip(p) || lateSkip(p)) { p.skipped = true; continue; }
      if (left >= need) {
        left -= need;
        if (p.minimal) { doneToday.push({item: p.item, minimal: true, minutes: need, raw: p.raw}); continue; }
        p.item.doneRaw = (p.item.doneRaw ?? 0) + p.raw;
        if (remainingRaw(p.item) <= 0.5) { p.item.done = true; p.item.doneDay = day; }
        doneToday.push({item: p.item, minutes: need, complete: p.item.done || p.item.daily, raw: p.raw});
      } else if (left > 0) {
        const part = left / (need / p.raw);
        if (!p.minimal) p.item.doneRaw = (p.item.doneRaw ?? 0) + part;
        doneToday.push({item: p.item, minutes: left, partial: true, raw: part});
        left = 0;
      }
      hourCursor = Math.min(22, hourCursor + need / 60);
    }
    // Còn sức sau khi xong kế hoạch: người chơi làm tiếp việc kế tiếp (kể cả việc đã dời) — giống nhau cho mọi chiến lược.
    const planned = new Set(plan.order.map(p => p.item.id));
    const pref = persona.truth.freePref, style = persona.truth.style;
    const pullSort = (a, b) => (pref ? Number(b.field === pref) - Number(a.field === pref) : 0) ||
      (style === 'early' ? (a.due ?? '9999').localeCompare(b.due ?? '9999') : style === 'late' ? Number(Boolean(a.due && a.due > day)) - Number(Boolean(b.due && b.due > day)) || (a.due ?? '0000').localeCompare(b.due ?? '0000') : 0) ||
      tmSort(a, b);
    for (const it of today.filter(i => !planned.has(i.id) && i.kind !== 'fixed' && !i.done && !i.daily && !i.released).sort(pullSort)) {
      if (left <= 0) break;
      const need = trueMinutes(persona, it, remainingRaw(it));
      if (left >= need) {
        const rem = remainingRaw(it);
        left -= need; it.doneRaw = it.estimate; it.done = true; it.doneDay = day; it.plannedDay = undefined;
        doneToday.push({item: it, minutes: need, complete: true, pulled: true, raw: rem});
      } else { const part = left / (need / remainingRaw(it)); it.doneRaw = (it.doneRaw ?? 0) + part; doneToday.push({item: it, minutes: left, partial: true, raw: part, pulled: true}); left = 0; }
    }
    // Bằng chứng cho TN1 (chỉ những gì nền thật ghi được: hoàn thành, phút Bế quan gắn việc, hồi chiếu).
    let g = 0;
    for (const d of doneToday) {
      if (!d.complete && !d.minimal) continue;
      const it = d.item;
      mem.evidence.push({id: 'c:' + it.id + ':' + day, type: 'completion', day, field: it.field, taskId: it.id, hour: Math.floor(9 + (g++ % 12)),
        estimate: Math.round(d.raw ?? it.estimate), due: it.due ?? null, goalId: it.goalId ?? null, pulled: Boolean(d.pulled), minimal: Boolean(d.minimal)});
      if (it.goalId) mem.goalLast[it.goalId] = day;
      const tracked = w.trackRolls[g % 40] < 0.7;
      if (tracked && !d.minimal && !d.partial && it.kind !== 'fixed' && !(it.doneRaw > it.estimate + 1) && it.estimate >= 10)
        mem.evidence.push({id: 'a:' + it.id + ':' + day, type: 'actual', day, field: it.field, taskId: it.id, estimate: it.estimate,
          actual: Math.round(trueMinutes(persona, it, it.estimate))});
    }
    for (const d of doneToday) if (d.partial && d.item.goalId) mem.goalLast[d.item.goalId] = day;
    // Dấu vết TN2 (nền thật ghi được): phút Bế quan của việc làm dở, lịch cố định, và kế hoạch hôm nay còn việc chưa xong không.
    doneToday.filter(d => d.partial).forEach((d, j) => { if (w.trackRolls[(j + 7) % 40] < 0.7) mem.evidence.push({id: 'f:' + d.item.id + ':' + day, type: 'focus', day, taskId: d.item.id, field: d.item.field, minutes: Math.round(d.minutes), goalId: d.item.goalId ?? null}); });
    const fixedMin = sum(plan.order.filter(p => p.item.kind === 'fixed'), p => p.raw);
    if (fixedMin) mem.evidence.push({id: 'x:' + day, type: 'fixed', day, minutes: fixedMin});
    const doneIds = new Set(doneToday.filter(d => d.complete || d.minimal).map(d => d.item.id));
    const plannedWork = plan.order.filter(p => p.item.kind !== 'fixed');
    const unfinished = plannedWork.filter(p => !doneIds.has(p.item.id)).length;
    // Còn việc (không lặp lại) sẵn sàng mà người chơi đã dừng: ngày đó đã dùng hết sức làm.
    const availableLeft = today.filter(it => it.kind !== 'fixed' && !it.daily && !it.done && !it.released).length;
    mem.evidence.push({id: 'p:' + day, type: 'plan-outcome', day, planned: plannedWork.length, unfinished, availableLeft,
      partial: doneToday.some(d => d.partial),
      skipped: plannedWork.filter(p => p.skipped).map(p => ({id: p.item.id, goalId: p.item.goalId ?? null, minutes: Math.round(p.raw), due: p.item.due ?? null})),
      started: plannedWork.filter(p => !p.skipped).map(p => p.item.id)});
    if (strat.tn2) mem.ledger = scorePrediction(mem.ledger, day, unfinished === 0);
    if (strat.review && w.reviewRoll < 0.75) {
      mem.ledger = review(mem.ledger, day, {capacity: Math.round(w.cap * (persona.reportBias ?? 1) * (1 + (rand() - 0.5) * 0.1) / 15) * 15});
      mem.evidence = mem.evidence.filter(e => e.id !== 'r:' + day);
      mem.evidence.push({id: 'r:' + day, type: 'review', day, capacity: mem.ledger.reviews[day].capacity});
    }
    if (strat.tn1 && mem.ledger.days[day]?.state === 'overload') {
      const gm = {};
      for (const d of doneToday) if (d.item.goalId) gm[d.item.goalId] = (gm[d.item.goalId] ?? 0) + d.minutes;
      mem.evidence.push({id: 'o:' + day, type: 'overload-day', day, goalMinutes: gm});
    }
    mem.lastActive = day;
    const goalMinutes = {};
    for (const d of doneToday) if (d.item.goalId) goalMinutes[d.item.goalId] = (goalMinutes[d.item.goalId] ?? 0) + d.minutes;
    log.push({day, cap: w.cap, truthAll, overloaded, scheduledOver: scheduledTrue > w.cap, causedOver: scheduledTrue > w.cap && scheduledTrue - deferredIn <= w.cap, planTrue, feasible: planTrue <= w.cap, goalMinutes,
      state: plan.reading?.state, option: plan.option?.id, questions: plan.reading?.questions?.length ?? 0,
      hardDue: today.filter(it => it.due === day && it.hardTruth && !it.negotiated).map(it => it.id),
      doneIds: doneToday.filter(d => d.complete).map(d => d.item.id),
      learned: plan.reading ? Object.fromEntries(Object.entries(plan.reading.model.estimate.byField).map(([f, v]) => [f, {ratio: v.ratio, n: v.n}])) : null,
      grounds: plan.reading?.judgment.grounds.length ?? 0,
      p: plan.reading?.meta?.p ?? null, regime: plan.reading?.meta?.regime?.id ?? null,
      releaseOffered: (plan.reading?.options ?? []).some(o => o.strategy === 'release'), released: (plan.released ?? []).map(r => ({id: r.item.id, kind: r.kind, ok: r.accepted})),
      diag: plan.reading ? {capEst: plan.reading.capacity.minutes, capSource: plan.reading.capacity.basis, buffer: plan.reading.buffer,
        mustTrue: sum(today.filter(it => it.kind === 'fixed' || (isDue(it, day) && it.hardTruth)), it => trueMinutes(persona, it, it.kind === 'fixed' ? it.estimate : remainingRaw(it))),
        forced: (plan.negotiated ?? []).length,
        keepWhy: (plan.option?.decisions ?? []).filter(d => ['keep', 'minimal'].includes(d.action)).reduce((m, d) => {
          const it = today.find(i => i.id === d.itemId); const k = d.why === 'due' && it && !it.hardTruth ? 'due-softTruth' : d.why ?? 'fits';
          m[k] = (m[k] ?? 0) + (d.minutes ?? 0); return m; }, {}),
        planAdj: sum((plan.option?.decisions ?? []).filter(d => ['keep', 'minimal', 'add-block'].includes(d.action)), d => d.minutes ?? 0), noSlot: (plan.option?.decisions ?? []).filter(d => d.noSlot).length} : null});
  }
  return {persona: persona.id, key, log, deferrals, backlog: mem.backlog, world, mem};
}

// ---------- Thước đo ----------
export function metrics(run, persona) {
  const days = run.log.filter(d => !d.rest);
  const over = days.filter(d => d.overloaded);
  const feasible = over.filter(d => d.feasible).length;
  // M2: việc hạn cứng (không đàm phán thành công) xong đúng hạn.
  const hardItems = run.backlog.filter(it => it.hardTruth && it.due && !it.negotiated && it.due <= run.log.at(-1).day);
  const hardOnTime = hardItems.filter(it => it.done && it.doneDay <= it.due).length;
  // M3: lần dời rơi vào một ngày (khi tới) bị quá tải thật.
  const overByDay = new Map(days.map(d => [d.day, d.overloaded]));
  const landed = run.deferrals.filter(d => overByDay.has(d.to));
  const snow = landed.filter(d => overByDay.get(d.to)).length;
  const schedOver = new Map(days.map(d => [d.day, d.scheduledOver]));
  const snowCausal = landed.filter(d => schedOver.get(d.to)).length;
  const caused = new Map(days.map(d => [d.day, d.causedOver]));
  const near = run.deferrals.filter(d => overByDay.has(d.to) && (Date.parse(d.to) - Date.parse(d.from)) / 864e5 <= 3);
  const snowContract = near.filter(d => caused.get(d.to)).length;
  // M4: chuỗi ngày dài nhất mục tiêu không nhận phút nào.
  const starve = {};
  for (const g of persona.goals) {
    let run0 = 0, best = 0;
    for (const d of days) { if ((d.goalMinutes[g.id] ?? 0) > 0) run0 = 0; else best = Math.max(best, ++run0); }
    starve[g.id] = best;
  }
  // M5: sai số hệ số lệch học được ở cuối kỳ so với sự thật (chỉ khi lệch nhân).
  let calib = null;
  const last = days.at(-1).learned;
  if (last && !persona.truth.additive) {
    calib = Object.fromEntries(Object.entries(last).filter(([, v]) => v.n >= 5).map(([f, v]) => {
      const t = persona.truth.bias[f] ?? persona.truth.bias['*'];
      return [f, {learned: +v.ratio.toFixed(3), truth: t, err: +(Math.abs(v.ratio - t) / t).toFixed(3), n: v.n}];
    }));
  }
  const totalDone = run.backlog.filter(it => it.done).length;
  // K1: vỡ cam kết không chủ ý — việc có hạn đã qua mà chưa xong, không phải do người chơi chọn buông/lùi.
  const lastDay = run.log.at(-1).day;
  const dueItems = run.backlog.filter(it => it.due && it.due < lastDay);
  const broken = dueItems.filter(it => !it.released && !(it.done && it.doneDay <= it.due));
  const released = run.backlog.filter(it => it.released).length;
  // K2: sai số sức ước từ ngày 15.
  const capRows = days.filter((d, i) => i >= 14 && d.diag?.capEst);
  const capErr = capRows.length ? capRows.reduce((s, d) => s + Math.abs(d.diag.capEst - d.cap) / d.cap, 0) / capRows.length : null;
  // K4: chấm xác suất "kế hoạch khả thi" Thiên Cơ tự nêu.
  const pr = days.filter(d => d.p != null);
  const brier = pr.length ? pr.reduce((s, d) => s + (d.p - (d.feasible ? 1 : 0)) ** 2, 0) / pr.length : null;
  let ece = null;
  if (pr.length) {
    ece = 0;
    for (let b = 0; b < 5; b++) {
      const bin = pr.filter(d => Math.min(4, Math.floor(d.p * 5)) === b);
      if (bin.length) ece += bin.length / pr.length * Math.abs(bin.reduce((s, d) => s + d.p, 0) / bin.length - bin.filter(d => d.feasible).length / bin.length);
    }
  }
  const overHorizon = days.filter(d => d.regime === 'over-horizon');
  // K3: số ngày làm việc từ lúc sức làm đổi tới khi sức ước về trong ±15% mức mới (3 ngày liền).
  const K3 = [];
  const cs = persona.truth.capacityShift;
  if (cs) {
    const expected = d => {
      const i = Math.round((Date.parse(d.day) - Date.parse(persona.start)) / 864e5);
      const base = persona.truth.capacityByWeekday?.[weekday(d.day)] ?? persona.truth.capacity[dayType(d.day)];
      return base * (i >= cs.fromDay && (cs.toDay == null || i < cs.toDay) ? cs.factor : 1);
    };
    for (const edge of [cs.fromDay, cs.toDay].filter(x => x != null)) {
      const after = days.filter(d => Math.round((Date.parse(d.day) - Date.parse(persona.start)) / 864e5) >= edge && d.diag?.capEst);
      let lag = null;
      for (let j = 0; j + 2 < after.length; j++)
        if ([0, 1, 2].every(k => Math.abs(after[j + k].diag.capEst / expected(after[j + k]) - 1) <= 0.15)) { lag = j; break; }
      K3.push({edge, lag});
    }
  }
  // K6: lần luận giải đầu tiên cho mỗi mục tiêu so với nguyên nhân thật ở thời điểm đó.
  const diag = [];
  for (const g of persona.goals) {
    const first = (run.mem.diagLog ?? []).find(x => x.goalId === g.id);
    if (!first) continue;
    const truth = g.stall && first.i >= g.stall.from ? g.stall.cause : 'no-slot';
    diag.push({goalId: g.id, day: first.day, guess: first.top, truth, ok: first.top === truth, asked: first.asked});
  }
  // K5: thiên hướng ở cuối kỳ so với đặc điểm ẩn.
  const hyps = run.mem.lastInsight?.hypotheses ?? [];
  const tend = [];
  const style = persona.truth.style ?? null, pref = persona.truth.freePref ?? null;
  for (const h of hyps.filter(h => h.layer === 'tendency')) {
    const truth = h.key === 'deadline-style' ? style : pref;
    tend.push({key: h.key, value: h.value, confidence: h.confidence, truth, ok: truth === h.value});
  }
  const traits = [style && {key: 'deadline-style', value: style}, pref && {key: 'free-choice', value: pref}].filter(Boolean);
  const recovered = traits.filter(t => tend.some(h => h.key === t.key && h.value === t.value)).length;
  const aspAsserted = hyps.filter(h => h.layer === 'aspiration' && h.key !== 'possible' && !h.confirmed).length;
  return {
    days: days.length, overloadedDays: over.length,
    M1_feasible: over.length ? feasible / over.length : null,
    M2_hardOnTime: hardItems.length ? hardOnTime / hardItems.length : null, hardItems: hardItems.length,
    M2_selfDeferredHard: run.deferrals.filter(d => d.hard).length,
    M3_snowball: landed.length ? snow / landed.length : null,
    M3b_snowballCausal: landed.length ? snowCausal / landed.length : null,
    M3c_contract: run.deferrals.length ? snowContract / run.deferrals.length : null, deferrals: run.deferrals.length,
    M4_maxStarve: Math.max(...Object.values(starve)), starve,
    M5_calibration: calib,
    maxQuestions: Math.max(0, ...days.map(d => d.questions ?? 0)),
    tasksDone: totalDone, backlogLeft: run.backlog.filter(it => !it.done && !it.released).length,
    K1_broken: broken.length, dueItems: dueItems.length, released,
    K2_capErr: capErr, K4_brier: brier, K4_ece: ece, K4_n: pr.length,
    K4_overHorizon: overHorizon.length, K4_overHorizonWithRelease: overHorizon.filter(d => d.releaseOffered).length,
    K3,
    K5_traits: traits.length, K5_recovered: recovered, K5_claims: tend, K5_confidentWrong: tend.filter(h => !h.ok && h.confidence === 'cao').length,
    K5_aspAsserted: aspAsserted, K6: diag,
    valueDone: run.backlog.filter(it => it.done).reduce((s, it) => s + [1, 2, 4][it.priority ?? 1] * it.estimate, 0),
  };
}
