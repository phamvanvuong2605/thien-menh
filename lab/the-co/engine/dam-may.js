// Xét một tình thế qua nhiều cách hiểu.
//
// Người ta không biết đúng độ trễ và khả năng thành. Nếu chỉ tính trên một con số thì lời khuyên
// "chưa vội" luôn dồn tới sát mép, và sai một chút là lỡ. Vì vậy mỗi nhận định được tính trên một
// đám mây các tình thế gần giống điều người dùng kể, rồi lấy trung bình và đếm mức đồng thuận.
import { giai } from './giai.js';

export function hat(seed) { let a = seed >>> 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// Các mức lệch đều nhau theo phân vị chuẩn, tráo thứ tự cho từng con số. Ít mẫu mà phủ đều,
// và cùng một tình thế luôn cho cùng một đám mây.
function phanVi(n) {
  const nghich = (p) => { // xấp xỉ Acklam rút gọn đủ dùng cho phân vị giữa 1% và 99%
    const q = Math.sqrt(-2 * Math.log(p < 0.5 ? p : 1 - p));
    const x = q - (2.515517 + 0.802853 * q + 0.010328 * q * q) / (1 + 1.432788 * q + 0.189269 * q * q + 0.001308 * q ** 3);
    return p < 0.5 ? -x : x;
  };
  return Array.from({ length: n }, (_, i) => nghich((i + 0.5) / n));
}
const lechP = (p, z) => (p <= 0 || p >= 1 ? p : 1 / (1 + Math.exp(-(Math.log(p / (1 - p)) + z))));

/** K tình thế quanh `tt`. `ngo` là mức ngờ của từng con số: 0 là biết chắc, 0,3 là mặc định, 0,6 là rất mù mờ. */
export function damMay(tt, { K = 12, ngo = 0.3, hatGiong = 1 } = {}) {
  const r = hat(hatGiong), z = phanVi(K);
  const trao = () => { const a = z.slice(); for (let i = K - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zd = tt.dk.map(trao), zq = tt.viec.map(trao), zt = tt.viec.map(trao);
  return Array.from({ length: K }, (_, k) => ({ ...tt,
    dk: tt.dk.map((d, i) => ({ ...d, p: lechP(d.p ?? 0, zd[i][k] * 2 * (d.ngo ?? ngo)) })),
    viec: tt.viec.map((v, j) => {
      const s = v.ngo ?? ngo, t = Array.isArray(v.tre) ? v.tre : [v.tre ?? 0, v.tre ?? 0, v.tre ?? 0];
      return { ...v, q: v.loai === 'do' ? v.q : lechP(v.q ?? 1, zq[j][k] * 2 * s), tre: t.map((x) => Math.round(x * Math.exp(zt[j][k] * s))) };
    }) }));
}

/** Giá trị trung bình của từng lựa chọn tại một trạng thái, qua cả đám mây. Phần tử 0 là "chờ". `phieu` là phần cách hiểu mà lựa chọn ấy không thua quá 1 điểm. */
export function lapHoiDong(may) {
  const G = may.map((x) => giai(x));
  const kep = (g, s) => { const x = s.slice(); g.m.viec.forEach((_, j) => { const k = g.oV + 2 * j + 1; x[k] = Math.min(x[k], g.m.nguy[j].length); }); return x; };
  function can(t, s0) {
    const n = G[0].m.viec.length, tong = new Array(n + 1).fill(0), phieu = new Array(n + 1).fill(0);
    for (const g of G) {
      const s = kep(g, s0); const q = [g.gon(t, s) >= 0 ? g.V(t, s) : cho1(g, t, s)]; let b = 0;
      for (let j = 0; j < n; j++) { q.push(!s[0] && g.gon(t, s) < 0 && g.coTheKhoi(t, s, j) ? g.Qkhoi(t, s, j) : null); }
      q.forEach((v, i) => { if (v != null && v > q[b] + 1e-9) b = i; tong[i] += v ?? q[0]; });
      q.forEach((v, i) => { if (v != null && v > q[b] - 0.01) phieu[i]++; }); // không thua đáng kể
    }
    return { tb: tong.map((x) => x / G.length), phieu: phieu.map((x) => x / G.length) };
  }
  return { G, can };
}
/** Giá trị nếu để trôi đúng một bước rồi mới quyết. */
export function cho1(g, t, s) { let r = 0; for (const [p, x] of g.buoc(t, s)) r += p * g.V(t + 1, x); return r; }

/**
 * Cách chọn đứng vững: lấy việc có giá trị trung bình cao nhất qua đám mây.
 * `le` là phần chênh nhỏ mà ta chấp nhận để làm sớm thay vì chờ: nếu chờ chỉ hơn chút ít thì làm.
 */
export function chonDungVung(tt, { K = 12, ngo = 0.3, le = 0.004, hatGiong = 1 } = {}) {
  const hd = lapHoiDong(damMay(tt, { K, ngo, hatGiong })), nho = new Map();
  return (t, s) => {
    const k = String.fromCharCode(t, ...s); if (nho.has(k)) return nho.get(k);
    const { tb } = hd.can(t, s); let b = 0;
    for (let i = 1; i < tb.length; i++) if (tb[i] > tb[b] + 1e-9 || (b === 0 && tb[i] !== tb[0] && tb[i] > tb[0] - le)) b = i;
    nho.set(k, b - 1); return b - 1;
  };
}
