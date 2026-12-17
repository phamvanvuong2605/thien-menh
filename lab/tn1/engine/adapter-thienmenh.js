// CẦU NỐI — đọc bản lưu Thiên Mệnh v2 (chỉ đọc) thành "Quan sát" của TN1, và cung cấp cổng
// lệnh chạy qua engine thật của game. Đây là điểm nối có thể thay bằng API Chấp Mệnh.
// Lõi TN1 không bao giờ nhận `diary`: adapter không chép trường này vào quan sát.
import {available, current, cycle, dayDate, modeOf, recurring} from '../../../game/tasks.js';
import {priorities} from '../../../game/content.js';
import {apply as applyHost} from '../../../game/engine.js';
import {addDays} from './util.js';

const kindOf = (task, day) => {
  if (['daily', 'weekdays', 'interval'].includes(task.period)) return 'habit';
  if (task.goal) return 'goal-step';
  if (task.period === 'once') return task.due && task.due <= day ? 'deadline' : 'flex';
  return 'flex';
};
const dueOf = (task, day) => {
  if (task.period === 'weekly') return task.due || addDays(day, (7 - dayDate(day).getDay()) % 7);
  if (task.period === 'monthly') return task.due || null;
  return task.due || null;
};

export function itemFrom(task, day, ledger) {
  return {
    id: task.id, title: task.title, field: task.field, kind: kindOf(task, day), estimate: task.minutes || null,
    due: dueOf(task, day), hard: null, priority: Math.max(0, priorities.indexOf(task.priority)), goalId: task.goal || null,
    deferCount: ledger.deferCount?.[task.id] ?? 0, period: task.period,
  };
}

function goalChildren(state, goalId) {
  return new Set([goalId, ...state.tasks.filter(t => t.goal === goalId).map(t => t.id)]);
}

export function observe(state, ledger, day) {
  const p = ledger.permissions;
  const date = dayDate(day);
  const tasks = p.tasks ? state.tasks : [];
  const grantRows = Object.entries(state.grants).map(([key, g]) => ({key, ...g}));
  const taskGrants = p.completions ? grantRows.filter(g => g.type === 'task') : [];
  const focus = p.focus ? grantRows.filter(g => g.type === 'focus') : [];
  const taskOf = key => key.split(':')[0];
  const byId = new Map(tasks.map(t => [t.id, t]));

  const fixed = (ledger.answers?.[day]?.fixed ?? []).map(f => ({id: f.id, title: f.title, field: 'Lịch cố định', kind: 'fixed',
    estimate: f.minutes, due: day, hard: true, priority: 2}));
  const items = [...fixed, ...tasks.filter(t => t.period !== 'long' && available(t, date, state) && !current(state, t, date))
    .map(t => itemFrom(t, day, ledger))];

  // Bảy ngày tới: thói quen đến lịch, việc một lần bắt đầu đúng ngày đó, và việc Thiên Cơ đã hẹn dời tới.
  const upcoming = {};
  for (let i = 1; i <= 7; i++) {
    const d = addDays(day, i), dd = dayDate(d);
    const list = tasks.filter(t => (['daily', 'weekdays', 'interval'].includes(t.period) ? available(t, dd, state) :
      t.period === 'once' && t.start === d));
    for (const plan of Object.values(ledger.plans ?? {})) {
      for (const dec of plan.decisions ?? []) {
        if (dec.action === 'defer' && dec.toDay === d && byId.get(dec.itemId) && !list.includes(byId.get(dec.itemId))) {
          const t = byId.get(dec.itemId);
          if (!current(state, t, dd) && t.period !== 'once') list.push(t);
        }
      }
    }
    upcoming[d] = list.map(t => itemFrom(t, d, ledger));
  }

  const goals = tasks.filter(t => t.period === 'long').map(g => {
    const ids = goalChildren(state, g.id);
    const days = [...taskGrants.filter(x => ids.has(taskOf(x.key))).map(x => x.day),
      ...focus.filter(x => x.task && ids.has(x.task)).map(x => x.day),
      ...(p.completions ? grantRows.filter(x => x.type === 'milestone' && x.key.split(':')[1] === g.id).map(x => x.day) : [])]
      .filter(d => d <= day);
    return {id: g.id, title: g.title, field: g.field, created: g.created, lastWorkedDay: days.sort().at(-1) ?? null};
  });

  const evidence = [];
  for (const g of taskGrants) {
    const t = byId.get(taskOf(g.key));
    const plan = ledger.plans?.[g.day];
    const planned = plan ? plan.decisions.some(d => d.itemId === taskOf(g.key) && ['keep', 'minimal'].includes(d.action)) : null;
    evidence.push({id: 'c:' + g.key, type: 'completion', day: g.day, field: t?.field ?? g.group, taskId: taskOf(g.key),
      ...(p.hours && g.hour !== undefined ? {hour: g.hour} : {}), source: 'completions',
      estimate: t?.minutes || null, due: t?.due || null, goalId: t?.goal || null, pulled: planned === false, recurring: t ? recurring(t) : false});
  }
  // TN2 — dấu vết: phút Bế quan của việc làm dở, lịch cố định đã khai, và kết quả kế hoạch từng ngày đã qua.
  const doneOn = new Set(taskGrants.map(g => taskOf(g.key) + '|' + g.day));
  if (p.focus) for (const f of focus) {
    if (!f.task || doneOn.has(f.task + '|' + f.day) || !(f.minutes > 0)) continue;
    const t = byId.get(f.task);
    evidence.push({id: 'f:' + f.task + ':' + f.day + ':' + evidence.length, type: 'focus', day: f.day, taskId: f.task, field: t?.field ?? null,
      minutes: f.minutes, goalId: t?.goal || null, source: 'focus'});
  }
  if (p.checkins) for (const [d, a] of Object.entries(ledger.answers ?? {})) {
    const m = (a.fixed ?? []).reduce((x, f) => x + f.minutes, 0);
    if (m && d < day) evidence.push({id: 'x:' + d, type: 'fixed', day: d, minutes: m, source: 'checkins'});
  }
  if (p.completions) for (const [d, plan] of Object.entries(ledger.plans ?? {})) {
    if (d >= day) continue;
    const work = (plan.decisions ?? []).filter(x => ['keep', 'minimal'].includes(x.action) && byId.has(x.itemId));
    const unfinished = work.filter(x => !doneOn.has(x.itemId + '|' + d));
    const touched = new Set(focus.filter(f => f.day === d).map(f => f.task));
    evidence.push({id: 'p:' + d, type: 'plan-outcome', day: d, planned: work.length, unfinished: unfinished.length,
      partial: p.focus ? focus.some(f => f.day === d && f.task && !doneOn.has(f.task + '|' + d)) : null,
      skipped: unfinished.filter(x => !touched.has(x.itemId)).map(x => ({id: x.itemId, goalId: byId.get(x.itemId)?.goal || null, due: byId.get(x.itemId)?.due || null})),
      source: 'completions'});
  }
  // Số phút thật: tổng phút Bế quan gắn việc trong ngày việc đó được hoàn thành.
  if (p.focus && p.completions) {
    for (const g of taskGrants) {
      const t = byId.get(taskOf(g.key));
      if (!t?.minutes || modeOf(t) !== 'check') continue;
      const actual = focus.filter(f => f.task === t.id && f.day === g.day).reduce((s, f) => s + (f.minutes ?? 0), 0);
      if (actual > 0) evidence.push({id: 'a:' + g.key, type: 'actual', day: g.day, field: t.field, taskId: t.id,
        estimate: t.minutes, actual, source: 'focus'});
    }
  }
  if (p.checkins) {
    for (const [d, r] of Object.entries(ledger.reviews ?? {})) if (r.capacity) evidence.push({id: 'r:' + d, type: 'review', day: d,
      capacity: r.capacity, fit: r.fit, source: 'checkins'});
    for (const [d, info] of Object.entries(ledger.days ?? {})) {
      if (info.state !== 'overload' || d >= day) continue;
      const goalMinutes = {};
      for (const g of goals) {
        const ids = goalChildren(state, g.id);
        const m = focus.filter(f => f.day === d && f.task && ids.has(f.task)).reduce((s, f) => s + (f.minutes ?? 0), 0) +
          taskGrants.filter(x => x.day === d && ids.has(taskOf(x.key))).length * 15;
        if (m) goalMinutes[g.id] = m;
      }
      evidence.push({id: 'o:' + d, type: 'overload-day', day: d, goalMinutes, source: 'checkins'});
    }
  }
  const permitted = [...taskGrants, ...focus, ...(p.completions ? grantRows.filter(g => g.type === 'milestone') : [])];
  const active = permitted.map(g => g.day).filter(d => d < day).sort();
  return {day, items, upcoming, goals, evidence, lastActiveDay: active.at(-1) ?? null,
    statedCapacity: ledger.settings?.capacity ?? null, permissions: {...p}};
}

// Cổng lệnh chạy trên engine thật. `holder.state` là bản lưu trong bộ nhớ (không phải localStorage thật).
export function thienMenhPort(holder, clock) {
  const hasRecords = (s, t) => Object.keys(s.grants).some(k => k.startsWith(t.id + ':') || k.startsWith('milestone:' + t.id + ':')) ||
    (s.journeyWork ?? []).some(r => r.links?.some(l => l.task === t.id));
  // Mỗi thao tác chạy theo NGÀY của lệnh (không theo đồng hồ lúc bấm), để hoàn tác hôm sau vẫn trả đúng ngày cũ.
  const at = (day, fallback) => day ? new Date(day + 'T09:00:00') : fallback();
  return {
    snapshot: () => holder.state,
    restore(state) { holder.state = state; },
    run(action) {
      if (action.type === 'restore-start') {
        // Hoàn tác chỉ trả lại đúng trường đã đổi, trên bản ghi HIỆN TẠI (giữ các sửa khác của người chơi).
        const t = holder.state.tasks.find(x => x.id === action.id);
        if (!t) throw Error('Việc đã bị xóa.');
        if ((t.start ?? '') !== action.expect) throw Error('Người chơi đã tự đổi ngày bắt đầu của "' + t.title + '"; Thiên Cơ không ghi đè.');
        holder.state = applyHost(holder.state, {type: 'edit', id: t.id, data: {...t, start: action.value}}, at(action.day, clock)).state;
        return;
      }
      holder.state = applyHost(holder.state, action, at(action.day, clock)).state;
    },
    translate(cmd, s) {
      const t = s.tasks.find(x => x.id === cmd.taskId);
      if (cmd.op === 'skip-today') {
        if (!t || !recurring(t)) return {planOnly: true, why: 'not-recurring'};
        if (t.skips?.includes(cmd.day)) return {planOnly: true, why: 'already-skipped'};
        return {action: {type: 'skip', id: t.id, day: cmd.day}, inverse: {type: 'skip', id: t.id, day: cmd.day}};
      }
      if (cmd.op === 'defer') {
        if (!t) return {planOnly: true, why: 'missing'};
        if (t.period !== 'once') return {planOnly: true, why: 'stays-available'};
        if ((t.progress ?? 0) > 0 || hasRecords(s, t)) return {planOnly: true, why: 'needs-plannedDay'};
        return {action: {type: 'edit', id: t.id, data: {...t, start: cmd.toDay}, day: cmd.day},
          inverse: {type: 'restore-start', id: t.id, value: t.start ?? '', expect: cmd.toDay, day: cmd.day}};
      }
      return {planOnly: true, why: cmd.external ? 'external' : 'plan'};
    },
  };
}

export {cycle};
