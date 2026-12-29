// G6 tính lại sau phản biện: chỉ đếm lúc RẢNH TAY và chuyện CÒN NGỎ, vì chỉ khi ấy mới có gì để chọn.
import { writeFileSync } from 'node:fs';
import { giai } from '../engine/giai.js';
import { LOAI, sinh, hat } from './sinh.js';
const n = +(process.argv[2] ?? 60), s0 = +(process.argv[3] ?? 1001), R = {}, T = { ranh: 0, co2: 0, co5: 0 };
for (const loai of LOAI) { const c = R[loai] = { ranh: 0, co2: 0, co5: 0 };
  for (let seed = s0; seed < s0 + n; seed++) { const tt = sinh(loai, seed), g = giai(tt), r = hat(seed + 5), rut = (ds) => { let u = r(); for (const [p, x] of ds) { u -= p; if (u <= 0) return x; } return ds.at(-1)[1]; };
    for (let l = 0; l < 8; l++) for (let t = 0, s = g.dau(), moi = true; t < tt.T && g.gon(t, s) < 0;) {
      if (!s[0]) { if (moi) { const m = g.V(t, s) - g.buoc(t, s).reduce((a, [p, x]) => a + p * g.V(t + 1, x), 0); c.ranh++; c.co2 += m >= 0.02; c.co5 += m >= 0.05; moi = false; } const j = g.chon(t, s); if (j >= 0) { s = rut(g.khoi(t, s, j)); continue; } }
      s = rut(g.buoc(t, s)); t++; moi = true; } }
  for (const k in T) T[k] += c[k]; }
R['Tất cả'] = T; for (const k in R) { R[k].p2 = +(100 * R[k].co2 / R[k].ranh).toFixed(1); R[k].p5 = +(100 * R[k].co5 / R[k].ranh).toFixed(1); }
console.table(R); if (process.argv[4]) writeFileSync(process.argv[4], JSON.stringify(R, null, 1));
