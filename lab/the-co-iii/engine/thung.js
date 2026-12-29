// Một thung lũng sống nhiều năm: đi từng tuần, dừng khi có người nhờ. Không biết gì về trang hay màn hình.
import { NAM, so, dauNam } from './tay-linh.js';
import { chayNam, AI } from './nguoi.js';
import { NGO, GHE, TRONG, GIUP, buocQuanh } from './khuc-quanh.js';
import { ngam } from './kien-co.js';
import { loiNho, tinDau } from './loi-nguoi.js';
import { thonChi } from './chi.js';

export function thungMoi(mam) {
  const g = (h, k) => { const x = Object.keys(NGO[h].giai); return x[Math.floor(so(mam, 3, k) * 3)]; };
  return { mam, L: { dam: g('dam', 1), hac: g('hac', 2) }, t: 0, s: dauNam(mam), q: TRONG, tin: tinDau(mam, so), tinDauNam: tinDau(mam, so), nen: [], viec: [], daHac: false };
}
/** Tuần này có ai nhờ không? Trả về null, hoặc lời của ba người. Trước khi hạc về, lần nào ghé cũng dừng, để bạn còn làm theo ý mình. */
export function coNho(w) {
  if (!GHE.includes(w.t % NAM)) return null;
  const l = loiNho(w.q, w.s, w.t, w.tin, w.mam); return w.daHac && !l.some((x) => x.viec) ? null : l;
}
export const lamDuoc = (w) => Object.keys(GIUP).filter((v) => GIUP[v].duoc(w.q, w.t));
/** Đi một tuần. viec: việc bạn giúp tuần này, hoặc null. Trả về dấu hiệu thấy được, và ai vừa đổi ý. */
export function motTuan(w, viec = null) {
  const z = chayNam({ s: w.s, mam: w.mam, cach: 'quen', tu: w.t, tuan: 1 }).nk[0], dau = [], doi = [];
  if (viec && GIUP[viec].duoc(w.q, w.t)) w.viec.push({ tuan: w.t, viec });
  w.q = buocQuanh(w.q, w.t, viec ? [viec] : [], w.s, z.r, w.L, dau); w.nen.push({ t: w.t, s: w.s, r: z.r });
  if (w.t % NAM === 0) w.tinDauNam = structuredClone(w.tin);
  for (const d of dau) { if (d.ten === 'hac') w.daHac = true; for (const a of AI) { const cu = w.tin[a]; w.tin[a] = ngam(cu, d); for (const h of ['dam', 'hac']) { const x = nhat(cu[h]), y = nhat(w.tin[a][h]); if (x !== y) doi.push({ ai: a, h, tu: x, sang: y }); } } }
  w.s = z.sau; w.t++;
  return { t: w.t - 1, r: z.r, lam: z.lam, dau, doi, hetNam: w.t % NAM === 0 };
}
const nhat = (x) => Object.keys(x).reduce((a, b) => (x[b] > x[a] ? b : a));
export const keNam = (w) => thonChi({ nen: w.nen, viec: w.viec, L: w.L, mam: w.mam, truoc: w.tinDauNam, sau: w.tin });
