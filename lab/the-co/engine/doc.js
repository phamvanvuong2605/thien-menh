// Đọc một tình thế: Thế, dư địa, Cơ của từng việc, chỗ đáng hỏi thêm, chỗ đáng mở lối.
// Mọi con số là trung bình qua đám mây cách hiểu, kèm khoảng và mức đồng thuận.
import { giai, danhGia, khongLam } from './giai.js';
import { damMay, lapHoiDong, cho1, chonDungVung } from './dam-may.js';
import { kienCo } from './kien-co.js';

const tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
export const NGUONG = { dangKe: 0.02, nho: 0.01 };

export function docTinhThe(tt, { K = 12, ngo = 0.3, sau = true } = {}) {
  const may = damMay(tt, { K, ngo }), hd = lapHoiDong(may), G = hd.G, s0 = G[0].dau();
  const Vs = G.map((g) => g.giaTri), Ws = may.map((x) => danhGia(x, khongLam));
  const V = tb(Vs), W = tb(Ws), T = G[0].m.T;
  const chon = chonDungVung(tt, { K, ngo });
  const n = tt.viec.length;
  const choMot = tb(G.map((g) => (g.gon(0, s0.slice()) >= 0 ? g.V(0, s0) : cho1(g, 0, s0))));

  // Đường cong giá trị nếu một việc chỉ được khởi từ bước d trở đi.
  const nhoCong = new Map();
  const cong = (j, d) => { const k = j * 1000 + d; if (!nhoCong.has(k)) nhoCong.set(k, tb(may.map((x) => giai(x, { capMo: { [tt.viec[j].id]: d } }).giaTri))); return nhoCong.get(k); };
  // Lần khởi muộn nhất mà phần mất chưa quá `mat`. Phần mất chỉ tăng theo d nên chia đôi được.
  const muonNhat = (j, mat) => { let a = 0, b = T + 1; if (V - cong(j, 0) > mat) return -1; while (b - a > 1) { const c = (a + b) >> 1; if (V - cong(j, c) <= mat) a = c; else b = c; } return a; };

  const viec = tt.viec.map((v, j) => {
    const quan = V - cong(j, T + 1), giaCho = V - cong(j, 1), g0 = G[0];
    const coThe = G.some((g) => g.coTheKhoi(0, s0, j, true));
    const o = { id: v.id, dk: v.dk, loai: v.loai ?? 'lam', quan, giaCho, coThe, chacQuan: tb(may.map((x, i) => +(Vs[i] - giai(x, { capMo: { [v.id]: T + 1 } }).giaTri > NGUONG.nho))) };
    if (!coThe) o.loi = 'daKhep';
    else if (quan < NGUONG.nho) o.loi = 'khongDoi';
    else {
      o.khepMem = muonNhat(j, NGUONG.nho);            // qua mốc này bắt đầu mất
      o.khepNua = muonNhat(j, Math.max(NGUONG.nho, quan / 2)); // qua mốc này đã mất một nửa
      o.loi = o.giaCho >= NGUONG.dangKe ? 'ngay' : 'conThoiGian';
    }
    return o;
  });

  // Những việc nên khởi ngay bây giờ: đi theo cách chọn đứng vững cho tới khi nó bảo chờ hoặc bận tay.
  const ngay = []; let s = s0.slice();
  for (let k = 0; k < n; k++) {
    const j = chon(0, s); if (j < 0 || s[0]) break;
    ngay.push(tt.viec[j].id); s = G[0].khoi(0, s, j)[0][1];
  }
  const { phieu } = hd.can(0, s0), jDau = ngay.length ? tt.viec.findIndex((v) => v.id === ngay[0]) : -1;
  const ra = {
    T, V, W, duDia: V - W, khoangV: [Math.min(...Vs), Math.max(...Vs)], khoangW: [Math.min(...Ws), Math.max(...Ws)],
    giaChoChung: V - choMot, ngay, dongThuan: phieu[jDau + 1], viec,
    the: V < 0.05 ? 'khep' : V - W < 0.03 ? 'tuTroi' : 'conDoi',
  };
  if (!sau) return ra;

  // Điều đáng hỏi thêm: con số nào nếu khác đi sẽ khiến nước đầu trở thành sai?
  ra.hoi = [];
  const goc = jDau, thu = (loai, id, nhan, x) => {
    const g = giai(x), s1 = g.dau(); if (g.gon(0, s1.slice()) >= 0) return;
    const theo = goc < 0 ? cho1(g, 0, s1) : g.coTheKhoi(0, s1, goc) ? g.Qkhoi(0, s1, goc) : cho1(g, 0, s1);
    const tiec = g.giaTri - theo, j = g.chon(0, s1);
    if (tiec >= NGUONG.nho) ra.hoi.push({ loai, id, nhan, tiec, thanh: j < 0 ? null : tt.viec[j].id });
  };
  const L = (p, z) => (p <= 0.001 ? (z > 0 ? 0.3 : 0) : p >= 0.999 ? (z < 0 ? 0.7 : 1) : 1 / (1 + Math.exp(-(Math.log(p / (1 - p)) + z))));
  for (const d of tt.dk) for (const [z, nhan] of [[1.4, 'cao'], [-1.4, 'thap']]) thu('p', d.id, nhan, { ...tt, dk: tt.dk.map((x) => (x.id === d.id ? { ...x, p: L(x.p ?? 0, z) } : x)) });
  for (const v of tt.viec) {
    const doi = (o) => ({ ...tt, viec: tt.viec.map((x) => (x.id === v.id ? { ...x, ...o } : x)) }), t = Array.isArray(v.tre) ? v.tre : [v.tre ?? 0, v.tre ?? 0, v.tre ?? 0];
    if (t[1] > 0) { thu('tre', v.id, 'lau', doi({ tre: t.map((x) => Math.round(x * 1.8)) })); thu('tre', v.id, 'nhanh', doi({ tre: t.map((x) => Math.round(x * 0.5)) })); }
    if (v.loai !== 'do') { thu('q', v.id, 'cao', doi({ q: L(v.q, 1.4) })); thu('q', v.id, 'thap', doi({ q: L(v.q, -1.4) })); }
  }
  ra.hoi.sort((a, b) => b.tiec - a.tiec);
  ra.mo = kienCo(tt).filter((x) => x.them >= NGUONG.nho);
  return ra;
}
