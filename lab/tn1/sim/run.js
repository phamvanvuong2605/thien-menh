// Chạy một chiến lược trên một persona trong thế giới giả lập, rồi đo theo hợp đồng kiểm định.
import {makeWorld, habitItems, goalItems, trueMinutes} from './world.js';
import {read} from '../engine/situation.js';
import {newLedger, answer, review, setCapacity} from '../engine/ledger.js';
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

function planB({persona, day, today, board}, lookahead, pad = 1, buffer = 0) {
  const cap = persona.stated[dayType(day)] * (1 - buffer);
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
  }
  return {order: [...must, ...keep].map(item => ({item, raw: Math.max(0, item.estimate - (item.doneRaw ?? 0))})), defers};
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
  let reading = read(obs, ledger);
  // Người chơi mô phỏng trả lời câu hỏi (không phải lúc nào cũng trả lời).
  if (variant.ask) {
    for (const q of reading.questions) {
      if (q.kind === 'capacity' && w.answerRoll < 0.6) ledger = answer(ledger, day, {capacity: Math.max(30, Math.round(w.cap * (persona.reportBias ?? 1) * (1 + (rand() - 0.5) * 0.1)))});
      if (q.kind === 'hard' && rand() < 0.9) ledger = answer(ledger, day, {hard: {[q.itemId]: today.find(i => i.id === q.itemId).hardTruth}});
    }
    if (reading.questions.length) reading = read(obs, ledger);
  }
  const option = reading.options.find(o => o.recommended);
  const order = [], defers = [], negotiated = [];
  const byId = new Map(today.map(i => [i.id, i]));
  for (const d of option?.decisions ?? []) {
    const it = byId.get(d.itemId);
    const ratio = it ? (reading.items.find(x => x.id === it.id)?.adj ?? 1) / Math.max(1, it.kind === 'fixed' ? it.estimate : remainingRaw(it)) : 1;
    if (d.action === 'keep') order.push({item: it, raw: it.kind === 'fixed' ? it.estimate : remainingRaw(it)});
    if (d.action === 'minimal') order.push({item: it, raw: Math.min(remainingRaw(it), d.minutes / ratio), minimal: true});
    if (d.action === 'defer') defers.push({item: it, toDay: d.toDay});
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
  mem.ledger = ledger;
  return {order, defers, negotiated, reading, option};
}

export const STRATEGIES = {
  A: {label: 'Thiên Mệnh hiện hành', plan: c => planA(c)},
  B1: {label: 'Phổ thông: đẩy sang mai', plan: c => planB(c, false)},
  B2: {label: 'Phổ thông: xếp theo sức chứa', plan: c => planB(c, true)},
  B3: {label: 'Phổ thông có đệm (+25%, chừa 10%)', plan: c => planB(c, true, 1.25, 0.1)},
  C: {label: 'Thiên Cơ TN1', plan: c => planC(c, {learn: true, ask: true}), tn1: true, review: true},
  'C-nolearn': {label: 'TN1 không học (chỉ tiên nghiệm)', plan: c => planC(c, {learn: false, ask: true}), tn1: true},
  'C-noask': {label: 'TN1 không hỏi, không hồi chiếu', plan: c => planC(c, {learn: true, ask: false}), tn1: true},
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
    const today = [...w.fixed, ...habitItems(persona, w), ...goalItems(persona, w),
      ...mem.backlog.filter(it => !it.done && (!it.plannedDay || it.plannedDay <= day))];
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
    const ordered = [...plan.order.filter(p => p.item.kind === 'fixed'), ...plan.order.filter(p => p.item.kind !== 'fixed')];
    let hourCursor = 8;
    for (const p of ordered) {
      const need = trueMinutes(persona, p.item, p.raw);
      if (p.item.kind === 'fixed') { left -= need; continue; }
      if (left >= need) {
        left -= need;
        if (p.minimal) { doneToday.push({item: p.item, minimal: true, minutes: need}); continue; }
        p.item.doneRaw = (p.item.doneRaw ?? 0) + p.raw;
        if (remainingRaw(p.item) <= 0.5) { p.item.done = true; p.item.doneDay = day; }
        doneToday.push({item: p.item, minutes: need, complete: p.item.done || p.item.daily});
      } else if (left > 0) {
        const part = left / (need / p.raw);
        if (!p.minimal) p.item.doneRaw = (p.item.doneRaw ?? 0) + part;
        doneToday.push({item: p.item, minutes: left, partial: true});
        left = 0;
      }
      hourCursor = Math.min(22, hourCursor + need / 60);
    }
    // Còn sức sau khi xong kế hoạch: người chơi làm tiếp việc kế tiếp (kể cả việc đã dời) — giống nhau cho mọi chiến lược.
    const planned = new Set(plan.order.map(p => p.item.id));
    for (const it of today.filter(i => !planned.has(i.id) && i.kind !== 'fixed' && !i.done && !i.daily).sort(tmSort)) {
      if (left <= 0) break;
      const need = trueMinutes(persona, it, remainingRaw(it));
      if (left >= need) {
        left -= need; it.doneRaw = it.estimate; it.done = true; it.doneDay = day; it.plannedDay = undefined;
        doneToday.push({item: it, minutes: need, complete: true, pulled: true});
      } else { it.doneRaw = (it.doneRaw ?? 0) + left / (need / remainingRaw(it)); doneToday.push({item: it, minutes: left, partial: true}); left = 0; }
    }
    // Bằng chứng cho TN1 (chỉ những gì nền thật ghi được: hoàn thành, phút Bế quan gắn việc, hồi chiếu).
    let g = 0;
    for (const d of doneToday) {
      if (!d.complete && !d.minimal) continue;
      const it = d.item;
      mem.evidence.push({id: 'c:' + it.id + ':' + day, type: 'completion', day, field: it.field, taskId: it.id, hour: Math.floor(9 + (g++ % 12))});
      if (it.goalId) mem.goalLast[it.goalId] = day;
      const tracked = w.trackRolls[g % 40] < 0.7;
      if (tracked && !d.minimal && !d.partial && it.kind !== 'fixed' && !(it.doneRaw > it.estimate + 1) && it.estimate >= 10)
        mem.evidence.push({id: 'a:' + it.id + ':' + day, type: 'actual', day, field: it.field, taskId: it.id, estimate: it.estimate,
          actual: Math.round(trueMinutes(persona, it, it.estimate))});
    }
    for (const d of doneToday) if (d.partial && d.item.goalId) mem.goalLast[d.item.goalId] = day;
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
      grounds: plan.reading?.judgment.grounds.length ?? 0});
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
    tasksDone: totalDone, backlogLeft: run.backlog.filter(it => !it.done).length,
  };
}
