// KIẾN LỘ — từ tình thế sinh các phương án thật sự khác nhau, mỗi phương án là một
// tập quyết định cụ thể (giữ / rút gọn / hoãn tới ngày nào / bỏ qua hôm nay / thêm khối
// thời gian cho mục tiêu / đàm phán hạn) kèm tải sau quyết định, thứ được bảo vệ và cái giá.
import {addDays, round5, sum} from './util.js';

export const BUFFER = 0.1;          // khoảng chừa tối thiểu; thực tế dùng ctx.buffer theo độ dao động của người chơi
const LOOKAHEAD = 7;
const W = {fits: 1000, hard: 10000, goal: 120, prio: [4, 8, 14], minimal: 3, external: 45, snow: 60, overtime: 1};

export const suppressed = (ledger, key, day) => {
  const until = ledger.suppress?.[key];
  return until === 'forever' || (typeof until === 'string' && day <= until);
};
export const isProtected = (ledger, item, day) =>
  Boolean(ledger.preferences?.protected?.[item.id]) || suppressed(ledger, 'minimal:' + item.id, day);
export const minimalOf = (ledger, item) => {
  const own = ledger.preferences?.minimal?.[item.id];
  if (own) return {minutes: own, basis: 'player'};
  return {minutes: Math.min(item.adj, round5(Math.max(5, item.adj * 0.3))), basis: 'default'};
};

// Tải đã xếp cho các ngày tới (ước lượng đã hiệu chỉnh) và sức làm từng ngày.
function futureBoard(ctx) {
  const board = {};
  for (let i = 1; i <= LOOKAHEAD; i++) {
    const d = addDays(ctx.day, i);
    const items = ctx.upcoming[d] ?? [];
    board[d] = {load: sum(items, it => it.adj), cap: ctx.capacityFor(d)};
  }
  return board;
}

function findSlot(board, item, ctx) {
  // Việc có hạn: được dời tới ngày trước hạn; dời tới đúng ngày hạn chỉ khi ngày đó còn dư gấp đôi khoảng chừa,
  // vì dời sát hạn là bỏ gần hết đường lùi.
  const last = item.due ?? addDays(ctx.day, LOOKAHEAD);
  for (const [d, b] of Object.entries(board)) {
    if (d > last) break;
    if (b.cap == null) continue;
    const margin = item.due && d === item.due ? 2 * ctx.buffer : ctx.buffer;
    if (b.load + item.adj <= b.cap * (1 - margin)) return d;
  }
  return null;
}

export function decide(strategy, ctx) {
  const {day, items, ledger, cap} = ctx;
  const target = cap * (1 - ctx.buffer);
  const board = futureBoard(ctx);
  const decisions = [];
  let used = 0;
  const put = (item, action, minutes, extra = {}) => {
    decisions.push({itemId: item.id, title: item.title, kind: item.kind, action, minutes, ...(item.goalId ? {goalId: item.goalId} : {}), ...extra});
    used += minutes;
  };
  const negotiated = strategy.negotiate;
  // Sau quãng vắng, việc đã quá hạn không còn là "phải làm hôm nay": nó cần được quyết lại (xem căn cứ 'overdue').
  const isMust = it => it.kind === 'fixed' || (it.due && it.due <= day && it.id !== negotiated?.id && !(ctx.flags.returning && it.due < day));
  const must = items.filter(isMust);
  for (const it of must) put(it, 'keep', it.adj, {why: it.kind === 'fixed' ? 'fixed' : it.hard === false ? 'due-soft' : 'due'});

  if (negotiated) {
    const slot = findSlot(board, {...negotiated, due: null}, ctx) ?? addDays(day, 1);
    board[slot] && (board[slot].load += negotiated.adj);
    decisions.push({itemId: negotiated.id, title: negotiated.title, kind: negotiated.kind, action: 'negotiate', minutes: 0, toDay: slot,
      external: true, conditional: negotiated.hard === null});
  }

  const rest = items.filter(it => !isMust(it) && it.id !== negotiated?.id);
  const habits = rest.filter(it => it.kind === 'habit');
  const goalSteps = rest.filter(it => it.kind === 'goal-step');
  const flex = rest.filter(it => !['habit', 'goal-step'].includes(it.kind))
    .sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999') || b.priority - a.priority || (b.deferCount ?? 0) - (a.deferCount ?? 0));

  // 1. Bảo vệ mục tiêu đang bị bỏ đói (trừ khi người chơi đã nói mục tiêu không còn ưu tiên).
  const protectGoals = strategy.minimalDay ? [] : ctx.starvedGoals.filter(g => !suppressed(ledger, 'goal-block:' + g.id, day));
  const goalPlaced = new Set();
  for (const g of protectGoals) {
    const step = goalSteps.find(it => it.goalId === g.id);
    const minutes = strategy.overtime && step ? step.adj : Math.min(step ? step.adj : 30, 30);
    if (used + minutes > target && !strategy.overtime) continue;
    if (step) put(step, step.adj > minutes ? 'minimal' : 'keep', minutes, {why: 'goal-protect', full: step.adj});
    else decisions.push({itemId: 'block:' + g.id, title: g.title, kind: 'goal-block', action: 'add-block', minutes, goalId: g.id,
      when: ctx.model.timeOfDay[g.field]?.retracted ? null : ctx.model.timeOfDay[g.field]?.part ?? null, why: 'goal-protect'}), used += minutes;
    goalPlaced.add(step?.id ?? g.id);
  }

  // 2. Thói quen: bản tối giản trước, nâng lên đủ nếu còn chỗ. Thói quen được bảo vệ giữ nguyên.
  const habitPlan = [];
  for (const h of habits) {
    if (strategy.overtime || isProtected(ledger, h, day)) { put(h, 'keep', h.adj, {why: isProtected(ledger, h, day) ? 'protected' : 'all'}); continue; }
    const min = minimalOf(ledger, h);
    if (strategy.minimalDay) { habitPlan.push({h, min, state: 'skip'}); continue; }
    habitPlan.push({h, min, state: 'pending'});
  }
  for (const p of habitPlan.filter(p => p.state === 'pending')) {
    if (used + p.min.minutes <= target) { p.state = 'min'; used += p.min.minutes; }
    else p.state = 'skip';
  }

  // 3. Việc linh hoạt và bước mục tiêu còn lại: giữ theo hạn/ưu tiên khi còn chỗ, còn lại tìm ngày trống.
  const queue = [...goalSteps.filter(it => !goalPlaced.has(it.id)), ...flex];
  if (!strategy.overtime) queue.sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999') || b.priority - a.priority);
  // Khi bảy ngày tới đã vượt sức: việc có hạn (cứng hoặc chưa rõ) trong tầm nhìn được làm trước, việc không hạn nhường chỗ.
  if (strategy.hardFirst) {
    const horizonEnd = addDays(day, LOOKAHEAD);
    const tier = it => it.due && it.due <= horizonEnd && it.hard !== false ? 0 : it.due ? 1 : 2;
    queue.sort((a, b) => tier(a) - tier(b) || (a.due ?? '9999').localeCompare(b.due ?? '9999') || b.priority - a.priority);
  }
  for (const it of queue) {
    const keepable = strategy.overtime || (!strategy.minimalDay && used + it.adj <= target) || suppressed(ledger, 'defer:' + it.id, day);
    if (keepable) { put(it, 'keep', it.adj, {why: strategy.overtime ? 'all' : suppressed(ledger, 'defer:' + it.id, day) ? 'no-defer' : 'fits'}); continue; }
    const slot = findSlot(board, it, ctx);
    if (slot) {
      board[slot].load += it.adj;
      decisions.push({itemId: it.id, title: it.title, kind: it.kind, action: 'defer', minutes: 0, toDay: slot, adj: it.adj});
    } else if (it.due && it.due <= addDays(day, 1)) {
      put(it, 'keep', it.adj, {why: 'no-slot-before-due'});
    } else {
      const to = it.due && it.due <= addDays(day, LOOKAHEAD) ? addDays(it.due, -1) : addDays(day, LOOKAHEAD);
      decisions.push({itemId: it.id, title: it.title, kind: it.kind, action: 'defer', minutes: 0, toDay: to, adj: it.adj, noSlot: true});
      board[to] && (board[to].load += it.adj);
    }
  }

  // 4. Còn chỗ thì nâng thói quen từ tối giản lên đầy đủ.
  for (const p of habitPlan) {
    if (p.state === 'min' && used - p.min.minutes + p.h.adj <= target) { used += p.h.adj - p.min.minutes; p.state = 'full'; }
  }
  for (const p of habitPlan) {
    if (p.state === 'full') decisions.push({itemId: p.h.id, title: p.h.title, kind: 'habit', action: 'keep', minutes: p.h.adj, why: 'fits'});
    if (p.state === 'min') decisions.push({itemId: p.h.id, title: p.h.title, kind: 'habit', action: 'minimal', minutes: p.min.minutes,
      full: p.h.adj, basis: p.min.basis});
    if (p.state === 'skip') decisions.push({itemId: p.h.id, title: p.h.title, kind: 'habit', action: 'skip', minutes: 0});
  }
  return {decisions, used, board};
}

export function evaluate(option, ctx) {
  const {decisions, used, board} = option;
  const fits = used <= ctx.cap;
  const comfortable = used <= ctx.cap * (1 - ctx.buffer) + 1;
  const deferred = decisions.filter(d => d.action === 'defer');
  const snowball = deferred.filter(d => board[d.toDay] && board[d.toDay].cap != null && board[d.toDay].load > board[d.toDay].cap).length +
    deferred.filter(d => d.noSlot).length;
  const goalsProtected = decisions.filter(d => d.why === 'goal-protect').length;
  const hardDeferred = decisions.filter(d => ['defer', 'skip'].includes(d.action) && ctx.items.find(i => i.id === d.itemId)?.due <= ctx.day).length;
  const prioLoss = sum(deferred, d => W.prio[ctx.items.find(i => i.id === d.itemId)?.priority ?? 1]);
  const minimals = decisions.filter(d => d.action === 'minimal' || d.action === 'skip').length;
  const external = decisions.some(d => d.external);
  const conditional = decisions.some(d => d.conditional);
  const score = (fits ? W.fits : 0) + (comfortable ? 200 : 0) - hardDeferred * W.hard + goalsProtected * W.goal - prioLoss -
    minimals * W.minimal - (external ? W.external : 0) - (conditional ? 120 : 0) - snowball * W.snow - Math.max(0, used - ctx.cap) * W.overtime;
  return {...option, fits, comfortable, overtime: Math.max(0, used - ctx.cap), slack: ctx.cap - used, snowball, goalsProtected,
    hardDeferred, deferredCount: deferred.length, minimals, external, conditional, score};
}

export const STRATEGIES = {
  protect: {id: 'protect'},
  negotiate: {id: 'negotiate'},
  minimal: {id: 'minimal', minimalDay: true},
  keepAll: {id: 'keepAll', overtime: true},
  room: {id: 'room'},
};

export function buildOptions(ctx) {
  const {state, ledger, day, items} = ctx;
  const out = [];
  const add = (strategy, extra = {}) => {
    if (suppressed(ledger, 'strategy:' + strategy.id, day)) return;
    const raw = decide(strategy, ctx);
    out.push({id: strategy.id + (extra.suffix ?? ''), strategy: strategy.id, ...evaluate(raw, ctx), ...extra});
  };
  if (state === 'room') {
    add(STRATEGIES.room);
  } else if (state === 'tight') {
    add(STRATEGIES.protect);
    add(STRATEGIES.room);
  } else {
    add(STRATEGIES.protect);
    const candidates = items.filter(it => it.kind !== 'fixed' && it.due && it.due <= day && it.hard !== true);
    let best = null;
    for (const c of candidates) {
      const raw = evaluate(decide({id: 'negotiate', negotiate: c}, ctx), ctx);
      if (!best || raw.score > best.score) best = {c, raw};
    }
    const base = out[0];
    if (best && (!base || !base.fits || best.raw.score > base.score + 50) && !suppressed(ledger, 'strategy:negotiate', day))
      out.push({id: 'negotiate', strategy: 'negotiate', ...best.raw, negotiateItem: best.c.id});
    if (ctx.flags.heavy || ctx.flags.returning || ctx.flags.impossible) add(STRATEGIES.minimal);
    add(STRATEGIES.keepAll);
  }
  const seen = new Set();
  const unique = out.filter(o => {
    const sig = JSON.stringify(o.decisions.map(d => [d.itemId, d.action, d.minutes, d.toDay]));
    if (seen.has(sig)) return false;
    seen.add(sig);
    return true;
  });
  // Phương án phụ thuộc điều chưa biết (ví dụ hạn có lùi được không) không được đề xuất trước
  // khi người chơi trả lời; nó vẫn được trình bày kèm điều kiện.
  unique.sort((a, b) => Number(a.conditional) - Number(b.conditional) || Number(a.strategy === 'keepAll') - Number(b.strategy === 'keepAll') || b.score - a.score);
  if (unique.length) unique[0].recommended = true;
  return unique;
}
