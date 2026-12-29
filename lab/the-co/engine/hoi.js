// Lời kể nào cũng thiếu. Ô nào người kể không nói tới thì để null, và ở đây ta tìm xem
// hỏi ô nào thì đáng nhất: câu hỏi đáng giá là câu mà mỗi câu trả lời dẫn tới một nước đi khác.
import { giai, danhGia } from './giai.js';
import { hat } from './dam-may.js';

export const O = { doi: 'tre', cua: 'khep', san: 'p', chac: 'q', lan: 'lan' };
const LOGIT = (p, z) => (p <= 0 || p >= 1 ? p : 1 / (1 + Math.exp(-(Math.log(p / (1 - p)) + z))));
const rutTu = (ds, u) => { for (const [x, p] of ds) { u -= p; if (u < 0) return x; } return ds.at(-1)[0]; };

// Điều được cho là có thể khi chưa ai nói. Đây là niềm tin chung chung, viết ra để ai cũng phản bác được.
const KHONG_NOI = {
  doi: [[0, 0.4], [1 / 6, 0.2], [1 / 3, 0.25], [1 / 2, 0.15]],   // phần của cả quãng thời gian
  cua: [[null, 0.7], [0.15, 0.1], [0.35, 0.1], [0.6, 0.1]],       // lúc cửa khép
  san: [[0.05, 0.55], [0.5, 0.25], [0.75, 0.2]],
  chac: [[0.5, 0.3], [0.7, 0.35], [0.9, 0.35]],
  lan: [[1, 0.6], [2, 0.2], [3, 0.2]],
};
/** Các ô còn trống của một tình thế: [{ ve, ma }]. */
export function oTrong(tt) {
  const ds = [];
  for (const d of tt.dk) if (d.p == null) ds.push({ ve: 'san', ma: d.id });
  for (const v of tt.viec) {
    if (v.tre == null) ds.push({ ve: 'doi', ma: v.id });
    if (v.khep === null) ds.push({ ve: 'cua', ma: v.id });
    if (v.loai !== 'do') { if (v.q == null) ds.push({ ve: 'chac', ma: v.id }); if (v.lan == null) ds.push({ ve: 'lan', ma: v.id }); }
  }
  return ds;
}
/** Các tình thế có thể đứng sau một lời kể thiếu. Mỗi hạt nhớ giá trị nó đã rút cho từng ô trống. */
export function cacThe(tt, { K = 24, ngo = 0.3, hatGiong = 1 } = {}) {
  const r = hat(hatGiong), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const lop = () => { const a = Array.from({ length: K }, (_, i) => (i + r()) / K); for (let i = K - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const o = oTrong(tt).map((x) => ({ ...x, u: lop() })), T = tt.T;
  return Array.from({ length: K }, (_, k) => {
    const rut = {}; for (const x of o) rut[x.ve + x.ma] = rutTu(KHONG_NOI[x.ve], x.u[k]);
    const dk = tt.dk.map((d) => ({ ...d, p: d.p == null ? rut['san' + d.id] : LOGIT(d.p, g() * 2 * ngo) }));
    const viec = tt.viec.map((v) => {
      const e = Math.exp(g() * ngo), m = rut['doi' + v.id], y = { ...v };
      y.tre = (v.tre == null ? [m * 0.6, m, m * 1.6].map((x) => x * T) : v.tre.map((x) => x * e)).map(Math.round);
      y.q = v.loai === 'do' ? 1 : v.q == null ? rut['chac' + v.id] : LOGIT(v.q, g() * 2 * ngo);
      y.lan = v.loai === 'do' ? 1 : v.lan ?? rut['lan' + v.id];
      if (v.khep === null) { const c = rut['cua' + v.id]; if (c == null) delete y.khep; else y.khep = Math.round(c * T); }
      // Tình thế lớn: mỗi cách hiểu chỉ mang một độ trễ, còn sự bất định nằm ở chỗ các cách hiểu khác nhau.
      if (tt.nhe) { const u = r(), x = y.tre[u < 0.25 ? 0 : u < 0.75 ? 1 : 2]; y.tre = [x, x, x]; }
      return y;
    });
    return { tt: { ...tt, dk, viec }, rut };
  });
}
const kep = (g, s) => { const x = s.slice(); g.m.viec.forEach((_, j) => { const k = g.oV + 2 * j; x[k] = Math.min(x[k], g.m.viec[j].lan); x[k + 1] = Math.min(x[k + 1], g.m.nguy[j].length); }); return x; };
/** Cách chọn chung cho một nhóm tình thế có thể, không biết mình đang ở tình thế nào. */
export function chonChung(G, le = 0.004) {
  const nho = new Map(), n = G[0].m.viec.length;
  return (t, s0) => {
    const k = String.fromCharCode(t, ...s0); if (nho.has(k)) return nho.get(k);
    const tong = new Array(n + 1).fill(0), co = new Array(n).fill(false);
    for (const g of G) {
      const s = kep(g, s0), het = g.gon(t, s) >= 0;
      let c; if (het) c = g.V(t, s); else { c = 0; for (const [p, x] of g.buoc(t, s)) c += p * g.V(t + 1, x); }
      tong[0] += c;
      for (let j = 0; j < n; j++) { const duoc = !het && !s[0] && g.coTheKhoi(t, s, j); if (duoc) co[j] = true; tong[j + 1] += duoc ? g.Qkhoi(t, s, j) : c; }
    }
    let b = 0; for (let j = 0; j < n; j++) if (co[j] && (tong[j + 1] > tong[b] + 1e-9 || (b === 0 && tong[j + 1] > tong[0] - le * G.length))) b = j + 1;
    nho.set(k, b - 1); return b - 1;
  };
}
/** Lập kế hoạch từ một lời kể có thể còn thiếu. */
export const keHoach = (tt, o) => chonChung(cacThe(tt, o).map((x) => giai(x.tt)));

/** Xếp hạng các câu đáng hỏi. `loi` là phần khả năng tới đích trung bình được thêm nhờ biết câu trả lời. */
export function dangHoi(tt, o = {}) {
  const the = cacThe(tt, o), G = the.map((x) => giai(x.tt)), K = the.length;
  const trong = oTrong(tt); if (!trong.length) return [];
  const goc = chonChung(G), nen = the.map((x) => danhGia(x.tt, goc));
  return trong.map((c) => {
    const nhom = new Map(); the.forEach((x, k) => { const v = x.rut[c.ve + c.ma]; if (!nhom.has(v)) nhom.set(v, []); nhom.get(v).push(k); });
    let loi = 0; for (const ks of nhom.values()) { const ch = chonChung(ks.map((k) => G[k])); for (const k of ks) loi += danhGia(the[k].tt, ch) - nen[k]; }
    return { ...c, loi: loi / K };
  }).sort((a, b) => b.loi - a.loi);
}
/** Ghi câu trả lời vào ô trống. `gia` lấy theo đúng trường của ô; với cửa, `gia` là { mo, khep } hoặc 'khong'. */
export function ghi(tt, c, gia) {
  if (c.ve === 'san') return { ...tt, dk: tt.dk.map((d) => (d.id === c.ma ? { ...d, p: gia } : d)) };
  return { ...tt, viec: tt.viec.map((v) => {
    if (v.id !== c.ma) return v; const y = { ...v };
    if (c.ve === 'cua') { delete y.khep; delete y.mo; if (gia !== 'khong') Object.assign(y, gia); } else y[O[c.ve]] = gia;
    return y;
  }) };
}
