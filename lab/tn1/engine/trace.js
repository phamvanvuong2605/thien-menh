// DẤU VẾT (TN2) — học sức làm từ những gì người chơi thật sự đã làm, không chỉ từ lời tự báo.
//
// Mỗi ngày, "đã làm" = lịch cố định + Σ việc xong (phút Bế quan nếu có, không thì ước lượng × hệ số lệch đã học)
// + phút Bế quan của việc làm dở. Ngày mà kế hoạch còn việc chưa xong là ngày "cạn sức": số phút đã làm là một lần
// đo sức làm (cũng vậy khi còn việc sẵn sàng mà người chơi đã dừng). Ngày làm hết mọi việc sẵn có chỉ cho biết sức làm ÍT NHẤT bằng chừng đó (đo bị chặn).
// Từ đó: sức làm theo nhóm ngày và theo thứ, độ lệch của lời tự báo, và điểm thay đổi (sức tụt hoặc hồi).
import {ratioFor} from './model.js';
import {clamp, dayType, diffDays, sum, weekday} from './util.js';

const median = xs => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export function dayTraces(evidence, model, ledger) {
  const days = {};
  const at = d => days[d] ??= {day: d, worked: 0, fixed: 0, parts: 0, exhausted: null};
  const actual = new Map(evidence.filter(e => e.type === 'actual').map(e => [e.taskId + '|' + e.day, e]));
  for (const e of evidence) {
    if (ledger.reviews?.[e.day]?.unusual) continue;
    if (e.type === 'fixed') { at(e.day).fixed += e.minutes; at(e.day).worked += e.minutes; }
    if (e.type === 'completion' && e.estimate > 0) {
      const a = actual.get(e.taskId + '|' + e.day);
      // Phút thật của cả việc chỉ tính phần làm trong ngày này (việc có thể đã làm dở từ hôm trước).
      at(e.day).worked += a ? a.actual * Math.min(1, e.estimate / a.estimate) : e.estimate * ratioFor(model, e.field).ratio;
      at(e.day).parts++;
    }
    if (e.type === 'focus' && e.minutes > 0) { at(e.day).worked += e.minutes; at(e.day).parts++; }
    if (e.type === 'plan-outcome') at(e.day).exhausted = e.partial != null ? Boolean(e.partial) : e.unfinished > 0;
  }
  return Object.values(days).filter(d => d.exhausted !== null && d.parts > 0).sort((a, b) => a.day.localeCompare(b.day));
}

// Điểm thay đổi: tìm lần đổi mức rõ nhất trong chuỗi ngày cạn sức (so phần dư trước/sau điểm cắt),
// chấp nhận khi chênh lệch đủ lớn so với dao động thường; rồi tìm tiếp trong đoạn sau (sức có thể tụt rồi hồi).
function bestSplit(rs, cv) {
  let best = null;
  for (let k = 3; k <= rs.length - 3; k++) {
    const a = rs.slice(0, k), b = rs.slice(k);
    const ma = sum(a, x => x.r) / a.length, mb = sum(b, x => x.r) / b.length;
    const diff = mb - ma, se = cv * Math.sqrt(1 / a.length + 1 / b.length);
    const z = Math.abs(diff) / Math.max(se, 1e-6);
    if (Math.abs(diff) >= 0.15 && z >= 2.5 && (!best || z > best.z)) best = {k, z, diff, ma, mb};
  }
  return best;
}
function changePoint(points, base, cv) {
  if (points.length < 6) return null;
  let rs = points.map(p => ({...p, r: p.worked / base(p) - 1}));
  let found = null;
  for (let depth = 0; depth < 2; depth++) {
    const sp = bestSplit(rs, cv);
    if (!sp) break;
    const tail = rs.slice(sp.k);
    found = {since: tail[0].day, factor: (1 + sp.mb) / (1 + sp.ma) * (found?.factor ?? 1), level: 1 + sp.mb, n: tail.length, evidence: tail.slice(-8).map(t => 'trace:' + t.day)};
    rs = tail;
  }
  return found;
}

export function traceCapacity(evidence, model, ledger, day) {
  if (ledger.hypotheses?.['cap:trace']?.status === 'retracted') return null;
  const since = ledger.hypotheses?.['cap:trace']?.since;
  let pts = dayTraces(evidence, model, ledger).filter(p => p.day < day && (!since || p.day >= since));
  const exhausted0 = pts.filter(p => p.exhausted);
  if (exhausted0.length < 3) return {n: exhausted0.length, points: pts, ready: false};
  // Mức theo nhóm ngày (ngày thường / cuối tuần) và hệ số theo thứ, co về 1 khi ít mẫu.
  const level = (ps, type) => median(ps.filter(p => p.exhausted && dayType(p.day) === type).map(p => p.worked));
  const dowFactor = (ps, w, g) => {
    const xs = ps.filter(p => p.exhausted && weekday(p.day) === w).map(p => p.worked / g);
    return xs.length ? (2 + xs.length * median(xs)) / (2 + xs.length) : 1;
  };
  const build = ps => {
    const g = {weekday: level(ps, 'weekday'), weekend: level(ps, 'weekend')};
    if (!g.weekday && g.weekend) g.weekday = g.weekend * 2;
    if (!g.weekend && g.weekday) g.weekend = g.weekday * 0.5;
    const f = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(w => [w, g[[0, 6].includes(w) ? 'weekend' : 'weekday'] ? dowFactor(ps, w, g[[0, 6].includes(w) ? 'weekend' : 'weekday']) : 1]));
    return {g, f, at: d => g[dayType(d)] * f[weekday(d)]};
  };
  let fit = build(pts);
  const resid = pts.filter(p => p.exhausted).map(p => p.worked / fit.at(p.day) - 1);
  const cv = clamp(Math.sqrt(sum(resid, r => r * r) / Math.max(1, resid.length - 1)), 0.05, 0.5);
  // Thay đổi gần đây: sau điểm đổi, mức cũ nhân hệ số đổi (giữ hình dạng theo thứ), dần thay bằng dữ liệu mới.
  // Phát hiện đổi mức trên mức nhóm ngày (chưa nhân hệ số theo thứ), vì hệ số theo thứ có thể "nuốt" một lần đổi mức.
  // Đổi mức được tìm trên mức nhóm ngày; hệ số theo thứ được ước lại sau khi đã tách đoạn.
  const exAll = pts.filter(p => p.exhausted);
  const change = changePoint(exAll, p => fit.g[dayType(p.day)] * (exAll.length >= 14 ? fit.f[weekday(p.day)] : 1), Math.max(cv, 0.08));
  let shift = 1;
  if (change) {
    const after = pts.filter(p => p.exhausted && p.day >= change.since);
    if (after.length >= 6) { pts = pts.filter(p => p.day >= change.since); fit = build(pts); }
    else shift = change.level; // mức mới so với mức đối chiếu (đã tính trên toàn bộ dữ liệu)
  }
  // Ngày không cạn sức mà đã làm nhiều hơn mức ước: sức làm ít nhất là chừng đó, nâng mức lên một phần.
  const lb = pts.filter(p => !p.exhausted && p.worked > fit.at(p.day) * shift);
  const lift = lb.length ? 1 + Math.min(0.15, sum(lb, p => p.worked / (fit.at(p.day) * shift) - 1) / (pts.filter(p => p.exhausted).length + lb.length)) : 1;
  const ex = pts.filter(p => p.exhausted);
  // Độ lệch lời tự báo: so lời hồi chiếu với dấu vết của đúng ngày cạn sức đó.
  const pairs = ex.map(p => ({p, r: ledger.reviews?.[p.day]?.capacity})).filter(x => x.r > 0).map(x => x.r / x.p.worked);
  const reportRatio = pairs.length >= 3 ? median(pairs) : null;
  return {
    ready: true, n: ex.length, lowerBounds: lb.length, cv, change, shift, lift, reportRatio, reportN: pairs.length,
    minutesOn: d => Math.round(fit.at(d) * shift * lift),
    profile: {weekday: Math.round(fit.g.weekday * shift * lift), weekend: Math.round(fit.g.weekend * shift * lift),
      dow: Object.fromEntries(Object.entries(fit.f).map(([w, f]) => [w, +f.toFixed(2)]))},
    evidence: ex.slice(-12).map(p => 'trace:' + p.day),
    lastDay: ex.at(-1)?.day, age: ex.length ? diffDays(ex.at(-1).day, day) : null,
  };
}
