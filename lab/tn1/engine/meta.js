// TỰ TRI (TN2) — Thiên Cơ biết mình chắc tới đâu và khi nào cách giúp hiện tại không còn đủ.
//
// 1. Xác suất kế hoạch khả thi: tải kế hoạch và sức làm đều là ước lượng có sai số (đo được từ chính người chơi).
//    P = Φ((ln sức − ln tải) / σ). Thiên Cơ ghi lại mỗi dự đoán, rồi chấm bằng kết quả thật (kế hoạch có xong hết không),
//    và tự chỉnh độ tự tin (k, b) cho khớp với lịch sử đúng/sai của chính nó.
// 2. Chế độ: dữ liệu mỏng / sắp lại là đủ / sắp lại không đủ hôm nay / bảy ngày tới vượt sức (cần giảm cam kết).
import {addDays, clamp, sum} from './util.js';

const erf = x => { // Abramowitz–Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return Math.sign(x) * y;
};
export const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));

export function margin(load, cap, items, variability) {
  if (!cap || !load) return null;
  const capCV = variability.capCV, estSD = variability.estSD;
  const share = Math.sqrt(sum(items, i => (i.adj ?? 0) ** 2)) / load; // nhiều việc nhỏ thì sai số tổng nhỏ hơn
  return {m: Math.log(cap / load), s: Math.sqrt(capCV ** 2 + (estSD * share) ** 2)};
}

// Tự hiệu chỉnh từ lịch sử dự đoán của chính Thiên Cơ (≥ 7 lần đã chấm).
export function selfCalibration(ledger) {
  const rows = Object.values(ledger.predictions ?? {}).filter(p => typeof p.outcome === 'boolean' && p.s > 0);
  if (rows.length < 7) return {k: 1.3, b: 0, n: rows.length, brier: null, basis: 'prior'};
  let best = null;
  for (const k of [0.7, 0.85, 1, 1.2, 1.4, 1.7, 2, 2.5, 3]) for (const b of [-0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15]) {
    const ll = sum(rows, r => { const p = clamp(Phi((r.m - b) / (r.s * k)), 0.02, 0.98); return r.outcome ? Math.log(p) : Math.log(1 - p); });
    if (!best || ll > best.ll) best = {k, b, ll};
  }
  const brier = sum(rows, r => (Phi((r.m - best.b) / (r.s * best.k)) - (r.outcome ? 1 : 0)) ** 2) / rows.length;
  return {k: best.k, b: best.b, n: rows.length, brier, basis: 'own-record'};
}

export function pFeasible(mg, calib) {
  if (!mg) return null;
  return clamp(Phi((mg.m - calib.b) / (mg.s * calib.k)), 0.02, 0.98);
}

// Bảy ngày tới: tổng việc đã biết (gồm toàn bộ việc tồn đang chờ) so với tổng sức làm sau khoảng chừa.
export function horizon(ctx) {
  let load = sum(ctx.items, i => i.adj), cap = ctx.cap * (1 - ctx.buffer);
  for (let i = 1; i <= 6; i++) {
    const d = addDays(ctx.day, i);
    load += sum(ctx.upcoming[d] ?? [], it => it.adj);
    cap += (ctx.capacityFor(d) ?? 0) * (1 - ctx.buffer);
  }
  return {load: Math.round(load), cap: Math.round(cap), ratio: cap ? load / cap : null};
}

export function regime({flags, state, horizon: h, p}) {
  // Bảy ngày tới vượt sức là phép cộng trên chính số liệu của người chơi, nên vẫn nói được cả khi dữ liệu cá nhân còn mỏng.
  if (h.ratio && h.ratio > 1.1) return {id: 'over-horizon', ratio: h.ratio, thin: Boolean(flags.thin)};
  if (flags.thin) return {id: 'thin'};
  if (['overload', 'tight'].includes(state) && p != null && p < 0.5) return {id: 'rearrange-insufficient', p};
  return {id: 'ok'};
}

// Ghi dự đoán hôm nay; chấm dự đoán cũ khi đã biết kết quả (kế hoạch ngày đó có xong hết không).
export function recordPrediction(ledger, day, mg, p, optionId) {
  const l = structuredClone(ledger);
  l.predictions ??= {};
  if (mg) l.predictions[day] = {m: mg.m, s: mg.s, p, optionId, outcome: l.predictions[day]?.outcome ?? null};
  return l;
}
export function scorePrediction(ledger, day, allDone) {
  const l = structuredClone(ledger);
  if (l.predictions?.[day]) l.predictions[day].outcome = Boolean(allDone);
  return l;
}
