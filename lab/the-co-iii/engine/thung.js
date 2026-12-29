// Một thung lũng sống nhiều năm: đi từng tuần, dừng ở bốn lần bạn ghé. Không biết gì về trang hay màn hình.
import { NAM, so, dauNam } from './tay-linh.js';
import { chayNam, AI } from './nguoi.js';
import { NGO, GHE, CHOI, GIUP, buocQuanh } from './khuc-quanh.js';
import { ngam } from './kien-co.js';
import { tinNhat } from './the.js';
import { loiNoi, tinDau } from './loi-nguoi.js';
import { thonChi } from './chi.js';

export function thungMoi(mam) {
  const g = (h, k) => { const x = Object.keys(NGO[h].giai); return x[Math.floor(so(mam, 3, k) * 3)]; };
  return { mam, L: { dam: g('dam', 1), hac: g('hac', 2) }, t: 0, lan: 0, s: dauNam(mam), q: CHOI, tin: tinDau(mam, so), tinDauNam: tinDau(mam, so), nen: [], viec: [], daHac: false, vuaCo: false };
}
export const lamDuoc = (w) => Object.keys(GIUP).filter((v) => GIUP[v].duoc(w.q, w.t));
/** Tuần này bạn có ghé không? Trả về null, hoặc lời ba người và những việc làm được. Hạc đã làm tổ thì không còn gì phải lo nữa. */
export function ghe(w) { if (!GHE.includes(w.t % NAM) || w.q.to) return null; const viec = lamDuoc(w); return viec.length ? { loi: loiNoi(w), viec } : null; }
/** Đi một tuần. viec: việc bạn làm tuần này, hoặc null. Trả về dấu hiệu thấy được, thứ gì vừa hết tác dụng, và ai vừa đổi ý. */
export function motTuan(w, viec = null) {
  if (GHE.includes(w.t % NAM)) w.lan++;
  const z = chayNam({ s: w.s, mam: w.mam, cach: 'quen', tu: w.t, tuan: 1 }).nk[0], dau = [], doi = [], q0 = w.q;
  if (viec && GIUP[viec].duoc(w.q, w.t)) w.viec.push({ tuan: w.t, viec });
  if (w.t % NAM === 0) w.tinDauNam = structuredClone(w.tin);
  w.q = buocQuanh(w.q, w.t, viec ? [viec] : [], w.s, z.r, w.L, dau); w.nen.push({ t: w.t, s: w.s, r: z.r });
  for (const d of dau) { if (d.ten === 'hac') w.daHac = true; for (const a of AI) { const cu = w.tin[a]; w.tin[a] = ngam(cu, d); for (const h of ['dam', 'hac']) { const x = tinNhat(cu[h]), y = tinNhat(w.tin[a][h]); if (x !== y) doi.push({ ai: a, h, tu: x, sang: y }); } } }
  if (w.t % NAM === NAM - 1) w.vuaCo = !!w.q.hac;
  w.s = z.sau; w.t++;
  return { t: w.t - 1, r: z.r, dau, doi, het: w.q.to ? [] : ['rao', 'khep'].filter((k) => q0[k] && !w.q[k]), hetNam: w.t % NAM === 0 };
}
export const keNam = (w) => thonChi({ nen: w.nen, viec: w.viec, L: w.L, mam: w.mam, truoc: w.tinDauNam, sau: w.tin });
