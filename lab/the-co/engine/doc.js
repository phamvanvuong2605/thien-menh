// Đọc một tình thế người dùng kể: Thế, dư địa, cửa của từng việc, chỗ im lặng đáng hỏi, chỗ đáng mở lối.
// Ô nào người kể chưa biết thì để null (khep: null, tre: null, p: null, q: null, lan: null).
// Mọi con số là trung bình qua một nhóm tình thế có thể đứng sau lời kể, kèm khoảng.
//
// Chia làm ba chặng để giao diện hiện dần: nhin() rồi cua() rồi sau().
import { giai, danhGia, khongLam } from './giai.js';
import { cacThe, chonChung, oTrong } from './hoi.js';
import { kienCo } from './kien-co.js';

const tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const phanViMau = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.max(0, Math.round(p * (b.length - 1))))]; };
export const NGUONG = { dangKe: 0.02, nho: 0.01 };
const capHet = (tt, d) => Object.fromEntries(tt.viec.map((v) => [v.id, d]));

export function nhin(tt, { K = 8, ngo = 0.3 } = {}) {
  const the = cacThe(tt, { K, ngo }).map((x) => x.tt), G = the.map((x) => giai(x));
  const chon = chonChung(G), Vs = the.map((x) => danhGia(x, chon)), Ws = the.map((x) => danhGia(x, khongLam));
  const V = tb(Vs), W = tb(Ws), T = G[0].m.T;
  const ngay = []; let s = G[0].dau();
  for (let k = 0; k < tt.viec.length && !s[0]; k++) { const j = chon(0, s); if (j < 0) break; ngay.push(tt.viec[j].id); s = G[0].khoi(0, s, j)[0][1]; }
  // Việc bỏ hẳn đi cũng không mất gì đáng kể thì không được đứng làm lời khuyên.
  const V0 = tb(G.map((g) => g.giaTri)), coIch = ngay.filter((id) => V0 - tb(the.map((x) => giai(x, { capMo: { [id]: T + 1 } }).giaTri)) >= NGUONG.nho);
  // Nếu để trôi tới bước d rồi mới bắt tay, phần còn đổi được là bao nhiêu?
  const troi = Array.from({ length: T + 1 }, (_, d) => (d === 0 ? V : Math.min(V, tb(the.map((x) => giai(x, { capMo: capHet(tt, d) }).giaTri)))));
  for (let d = 1; d <= T; d++) troi[d] = Math.min(troi[d], troi[d - 1]);
  return { T, V, W, duDia: V - W, khoangV: [phanViMau(Vs, 0.1), phanViMau(Vs, 0.9)], ngay: coIch, troi,
    the: V < 0.05 ? 'khep' : V - W < 0.03 ? 'tuTroi' : 'conDoi', trong: oTrong(tt) };
}

/** Cửa của từng việc: khởi muộn tới đâu thì bắt đầu mất, tới đâu thì mất quá nửa phần việc ấy mang lại. */
export function cua(tt, { K = 8, ngo = 0.3 } = {}) {
  const the = cacThe(tt, { K, ngo }).map((x) => x.tt), V = tb(the.map((x) => giai(x).giaTri)), T = Math.round(tt.T);
  return tt.viec.map((v) => {
    const nho = new Map(), mat = (d) => { if (!nho.has(d)) nho.set(d, V - tb(the.map((x) => giai(x, { capMo: { [v.id]: d } }).giaTri))); return nho.get(d); };
    const muon = (m) => { let a = 0, b = T + 1; while (b - a > 1) { const c = (a + b) >> 1; if (mat(c) <= m) a = c; else b = c; } return a; };
    const quan = mat(T + 1), o = { id: v.id, dk: v.dk, loai: v.loai ?? 'lam', quan, giaCho: mat(1) };
    if (quan < NGUONG.nho) o.loi = the.some((x) => { const g = giai(x); return g.coTheKhoi(0, g.dau(), tt.viec.indexOf(v), true); }) ? 'khongDoi' : 'daKhep';
    else { o.khepMem = muon(NGUONG.nho); o.khepNua = muon(Math.max(NGUONG.nho, quan / 2)); o.loi = o.giaCho >= NGUONG.dangKe ? 'ngay' : 'conThoiGian'; }
    return o;
  });
}

const giuaP = (x, tu) => (x == null ? tu : x);
/** Bản điền giữa của một lời kể còn thiếu, dùng cho những phép so nhanh. */
export function dienGiua(tt) {
  return { ...tt, dk: tt.dk.map((d) => ({ ...d, p: giuaP(d.p, 0.3) })), viec: tt.viec.map((v) => { const y = { ...v, tre: v.tre ?? [0, Math.round(tt.T / 6), Math.round(tt.T / 3)], q: giuaP(v.q, 0.75), lan: giuaP(v.lan, 1) }; if (v.khep === null) delete y.khep; return y; }) };
}
/** Chỗ im lặng nên hỏi trước, điều đã kể mà nếu sai thì đổi nước đi, và chỗ đáng mở lối. */
export function sau(tt, nuocDau) {
  const day = dienGiua(tt), quan = Object.fromEntries(cuaNhanh(day).map((x) => [x.id, x.quan]));
  // Chỗ đợi và cửa khép hỏi trước: chúng quyết hạn thật. Chỗ đợi đứng đầu vì cả người kể lẫn người nghe đều hay quên nó (G10).
  const uu = { doi: 0, cua: 1, san: 2, lan: 3, chac: 4 }, nang = (c) => (c.ve === 'san' ? Math.max(0, ...tt.viec.filter((v) => v.dk === c.ma).map((v) => quan[v.id] ?? 0)) : quan[c.ma] ?? 0);
  const hoi = oTrong(tt).map((c) => ({ ...c, nang: nang(c) })).filter((c) => c.nang >= NGUONG.nho).sort((a, b) => uu[a.ve] - uu[b.ve] || b.nang - a.nang);
  const sai = [], j0 = nuocDau ? tt.viec.findIndex((v) => v.id === nuocDau) : -1;
  const thu = (ve, ma, nhan, x) => {
    const g = giai(x), s = g.dau(); if (g.gon(0, s.slice()) >= 0) return;
    const cho = () => g.buoc(0, s).reduce((a, [p, y]) => a + p * g.V(1, y), 0), theo = j0 >= 0 && g.coTheKhoi(0, s, j0) ? g.Qkhoi(0, s, j0) : cho(), j = g.chon(0, s);
    if (g.giaTri - theo >= NGUONG.nho && j !== j0) sai.push({ ve, ma, nhan, tiec: g.giaTri - theo, thanh: j < 0 ? null : tt.viec[j].id });
  };
  day.viec.forEach((v, i) => { const doi = (o) => ({ ...day, viec: day.viec.map((y, k) => (k === i ? { ...y, ...o } : y)) });
    if (v.tre[1] > 0) thu('doi', v.id, 'lau', doi({ tre: v.tre.map((x) => Math.round(x * 1.8)) }));
    else thu('doi', v.id, 'coDoi', doi({ tre: [1, 3, 5].map((x) => Math.round(x * tt.T / 12)) }));
    if (v.khep == null) thu('cua', v.id, 'coCua', doi({ khep: Math.max(1, Math.round(tt.T / 4)) })); });
  day.dk.forEach((d, i) => { if (d.p > 0.4 && d.p < 1) thu('san', d.id, 'khong', { ...day, dk: day.dk.map((y, k) => (k === i ? { ...y, p: 0.05 } : y)) }); });
  sai.sort((a, b) => b.tiec - a.tiec);
  return { hoi, sai, mo: kienCo(day).filter((x) => x.them >= NGUONG.dangKe) };
}
const cuaNhanh = (tt) => { const V = giai(tt).giaTri; return tt.viec.map((v) => ({ id: v.id, quan: V - giai(tt, { capMo: { [v.id]: tt.T + 1 } }).giaTri })); };

export function docTinhThe(tt, o = {}) { const a = nhin(tt, o); return { ...a, viec: cua(tt, o), ...sau(tt, a.ngay[0]) }; }
