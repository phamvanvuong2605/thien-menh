// Kiến Cơ: tìm việc phải làm từ bây giờ để về sau mới có cái mà làm. Người tính chỉ biết điều mình tin, và không biết trời sắp tới.
import { NAM, troi, so } from './tay-linh.js';
import { GHE, GIUP, NGO, buocQuanh } from './khuc-quanh.js';
import { canLai } from './the.js';

const VIEC = Object.keys(GIUP);
/** Trải lòng tin thành từng cặp lời giải, mỗi cặp một sức nặng. */
const trai = (tin) => Object.entries(tin.dam).flatMap(([dam, a]) => Object.entries(tin.hac).map(([hac, b]) => ({ L: { dam, hac }, w: a * b }))).filter((x) => x.w > 0.005);
export const chacLa = (L) => ({ dam: { [L.dam]: 1 }, hac: { [L.hac]: 1 } });
/** Việc nên làm lúc này. tin: lòng tin, có thể để ngỏ nhiều lời giải cùng lúc. sau: tính tiếp bao nhiêu lần ghé nữa (0 là chỉ thấy việc trước mắt). som: ngang nhau thì làm luôn, không để tới lần sau.
 * Trả về {viec, trongMong}; viec null là nên đợi. */
export function nenLam(q, s, t, tin, { sau = 3, troiThu = 5, mam = 1, som = false } = {}) {
  const ghe = GHE.map((g) => t - (t % NAM) + g).filter((g) => g >= t), het = t - (t % NAM) + 34;
  const kieu = Array.from({ length: troiThu }, (_, k) => (u) => troi(700000 + mam * 13 + k * 7 + Math.floor(t / NAM) * 101, u));
  const canh = trai(tin).flatMap(({ L, w }) => kieu.map((r) => ({ L, w: w / troiThu, r }))), tong = canh.reduce((a, c) => a + c.w, 0);
  const di = (Q, tu, den, giup) => Q.map((x, k) => { for (let u = tu; u < den; u++) x = buocQuanh(x, u, u === tu && giup ? [giup] : [], s, canh[k].r(u), canh[k].L); return x; });
  // Hạc về là điều mong; có đầm là đi được nửa đường và còn lại cho năm sau; trúc bén rễ cũng còn lại.
  const gia = (Q) => Q.reduce((a, x, k) => a + canh[k].w * (x.hac ? 1 : x.dam ? 0.5 : 0), 0) / tong;
  const xem = (Q, i, con) => {
    const den = i + 1 < ghe.length ? ghe[i + 1] : het; let nhat = { v: -1 };
    for (const v of som ? [...VIEC, null] : [null, ...VIEC]) { if (v && !Q.some((x) => GIUP[v].duoc(x, ghe[i]))) continue; const Q2 = di(Q, ghe[i], den, v), g = (i + 1 < ghe.length ? (con > 0 ? xem(Q2, i + 1, con - 1).v : gia(di(Q2, den, het, null))) : gia(Q2)) - (v ? 0.01 : 0); if (g > nhat.v + 1e-9) nhat = { v: g, viec: v }; }
    return nhat;
  };
  if (!ghe.length) return { viec: null, trongMong: 0 };
  const n = xem(canh.map(() => q), 0, sau); return { viec: n.viec, trongMong: n.v };
}
/** Thấy một dấu hiệu thì cân lại điều mình tin. Bờ trôi lúc rào còn nguyên: lời giải "tại hươu" phải lùi. */
export function ngam(tin, d) {
  const h = d.ten === 'vo' || d.ten === 'dam' ? 'dam' : 'hac', duoc = d.ten === 'dam' || d.ten === 'hac';
  return { ...tin, [h]: canLai(tin[h], Object.fromEntries(Object.keys(NGO[h].giai).map((g) => [g, d.co[g] === duoc ? 0 : 12]))) };
}
