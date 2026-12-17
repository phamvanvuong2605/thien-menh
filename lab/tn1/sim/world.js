// THẾ GIỚI GIẢ LẬP — người chơi tổng hợp có "sự thật ẩn" (lệch ước lượng, sức làm thật).
// Mọi chiến lược nhận CÙNG một thế giới (cùng việc đến, cùng nhiễu), chỉ khác cách lập kế hoạch.
// Đây là phép thử logic, KHÔNG phải bằng chứng về người thật.
import {addDays, dayType, rng, weekday, round5} from '../engine/util.js';

export function trueMinutes(persona, item, raw) {
  if (item.kind === 'fixed') return raw;
  const t = persona.truth;
  if (t.additive) return Math.max(5, raw + t.additive * (raw / item.estimate)) * item.noise;
  return raw * (t.bias[item.field] ?? t.bias['*'] ?? 1) * item.noise;
}

// Sinh trước toàn bộ thế giới (tất định theo hạt giống).
export function makeWorld(persona) {
  const r = rng(persona.seed);
  const days = [];
  let n = 0;
  for (let i = 0; i < persona.days; i++) {
    const day = addDays(persona.start, i);
    const type = dayType(day);
    const capBase = persona.truth.capacityByWeekday?.[weekday(day)] ?? persona.truth.capacity[type];
    const cs = persona.truth.capacityShift;
    const shift = cs && i >= cs.fromDay && (cs.toDay == null || i < cs.toDay) ? cs.factor : 1;
    const cap = Math.round(capBase * shift * Math.exp(r.normal() * (persona.truth.capNoise ?? 0.08)));
    const arrivals = [], fixed = [];
    for (const f of persona.fixed?.[weekday(day)] ?? []) fixed.push({id: 'f' + (++n), title: f.title, field: 'Lịch cố định', kind: 'fixed',
      estimate: f.minutes, due: day, priority: 2, noise: 1, hardTruth: true});
    const lambda = (type === 'weekday' ? persona.arrivals.weekday : persona.arrivals.weekend) * (persona.spikes?.[i]?.mult ?? 1);
    let k = 0;
    for (let x = r(); x < lambda && k < 12; x += r(), k++) {}
    for (let j = 0; j < k; j++) {
      const field = r.pick(persona.arrivals.fields);
      const estimate = r.pick(persona.arrivals.estimates);
      const off = r.pick(persona.arrivals.dueOffsets);
      const due = off === null ? null : addDays(day, off);
      arrivals.push({id: 'w' + (++n), title: (persona.arrivals.titles?.[field] ?? 'Việc') + ' #' + n, field, kind: due ? 'deadline' : 'flex',
        estimate, due, priority: r() < 0.3 ? 2 : r() < 0.6 ? 1 : 0, hardTruth: due ? r() < persona.arrivals.hardShare : false,
        noise: Math.exp(r.normal() * persona.truth.noise), arrival: day});
    }
    for (const extra of persona.spikes?.[i]?.items ?? []) arrivals.push({id: 'w' + (++n), ...extra, due: extra.dueOffset == null ? null : addDays(day, extra.dueOffset),
      kind: extra.dueOffset == null ? 'flex' : 'deadline', noise: Math.exp(r.normal() * persona.truth.noise), arrival: day});
    const habitNoise = persona.habits.map(() => Math.exp(r.normal() * persona.truth.noise));
    const goalNoise = persona.goals.map(() => Math.exp(r.normal() * persona.truth.noise));
    const rest = persona.restDays?.includes(i) ?? false;
    days.push({i, day, cap: rest ? 0 : cap, fixed, arrivals, habitNoise, goalNoise, rest, answerRoll: r(), reviewRoll: r(), trackRolls: Array.from({length: 40}, () => r())});
  }
  return days;
}

export function habitItems(persona, w) {
  if (w.rest) return [];
  return persona.habits.map((h, j) => ({id: h.id + '@' + w.day, base: h.id, title: h.title, field: h.field, kind: 'habit', estimate: h.estimate,
    due: null, priority: h.priority ?? 1, noise: w.habitNoise[j], daily: true}));
}
export function goalItems(persona, w) {
  if (w.rest) return [];
  return persona.goals.map((g, j) => ({id: g.id + '-step@' + w.day, base: g.id + '-step', title: 'Tiến tới: ' + g.title, field: g.field, kind: 'goal-step',
    estimate: g.step, due: null, priority: g.priority ?? 1, goalId: g.id, noise: w.goalNoise[j], daily: true}));
}

export {round5};

// Xúc xắc riêng cho từng việc (tất định theo id), để thêm hành vi mới mà không xáo trộn thế giới đã sinh.
export function itemRoll(id, salt) {
  let h = 2166136261;
  const str = id + '#' + salt;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
  return rng(h)();
}
