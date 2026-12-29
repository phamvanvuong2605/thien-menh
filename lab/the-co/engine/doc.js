// Đọc một tình thế người dùng kể: Thế, dư địa, cửa của từng việc, chỗ im lặng đáng hỏi, chỗ đáng mở lối.
// Ô nào người kể chưa biết thì để null (khep: null, tre: null, p: null, q: null, lan: null).
// Mọi con số là trung bình qua một nhóm tình thế có thể đứng sau lời kể, kèm khoảng.
//
// Chia làm ba chặng để giao diện hiện dần: nhin() rồi cua() rồi sau(). Trước đó gọi vuaSuc() để ca lớn không treo máy.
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
  // Nếu để trôi tới bước d rồi mới bắt tay, phần còn đổi được là bao nhiêu?
  const V0 = tb(G.map((g) => g.giaTri)), neu = (capMo) => tb(the.map((x) => giai(x, { capMo }).giaTri));
  const troi = [V]; for (let d = 1; d <= T; d++) troi.push(Math.min(troi[d - 1], troi[d - 1] <= W + 1e-9 ? troi[d - 1] : neu(capHet(tt, d))));
  // Lời khuyên "làm lúc này" chỉ dành cho việc mà chờ thêm thì mất. Bỏ hẳn hay hoãn cũng không mất gì thì không khuyên.
  const coIch = ngay.filter((id) => V0 - neu({ [id]: T + 1 }) >= NGUONG.nho), gap = V0 - neu(capHet(tt, 1)) >= NGUONG.nho;
  const rieng = coIch.filter((id) => V0 - neu({ [id]: 1 }) >= NGUONG.nho);
  // Khi nước đầu chỉ là một phép dò gần như không đổi gì, nêu việc nặng ký nhất trong số khởi được lúc này.
  if (!coIch.length && V - W >= 0.03) { const s0 = G[0].dau(), m = tt.viec.map((v, j) => [G.some((g) => g.coTheKhoi(0, s0, j)) ? V0 - neu({ [v.id]: T + 1 }) : 0, v.id]).sort((a, b) => b[0] - a[0])[0]; if (m && m[0] >= NGUONG.nho) coIch.push(m[1]); }
  let cho = 0; while (cho < T && V0 - neu(capHet(tt, cho + 1)) < NGUONG.nho) cho++;
  return { T, V, W, duDia: V - W, khoangV: [phanViMau(Vs, 0.1), phanViMau(Vs, 0.9)], troi, trong: oTrong(tt),
    ngay: !gap ? [] : rieng.length ? rieng : coIch.slice(0, 1), gop: gap && !rieng.length, choDuoc: cho, dauTien: coIch[0] ?? null,
    the: V < 0.05 ? 'khep' : V - W >= 0.03 ? 'conDoi' : W >= 0.8 ? 'tuTroi' : 'hetCach' };
}

/**
 * Cửa của từng việc: khởi muộn tới đâu thì bắt đầu mất, tới đâu thì mất quá nửa phần việc ấy mang lại.
 * `ngay` là các việc làm lúc này. Những việc còn lại chờ CÙNG NHAU: "chờ được" phải đúng cả khi người ta
 * để tất cả lại, nếu không thì từng câu đúng mà gộp lại thành sai. `khepRieng` là cửa khi xét một mình.
 */
export function cua(tt, { K = 8, ngo = 0.3, ngay = [] } = {}) {
  const the = cacThe(tt, { K, ngo }).map((x) => x.tt), V = tb(the.map((x) => giai(x).giaTri)), T = Math.round(tt.T);
  const ds = tt.viec.map((v) => {
    const nho = new Map(), mat = (d) => { if (!nho.has(d)) nho.set(d, V - tb(the.map((x) => giai(x, { capMo: { [v.id]: d } }).giaTri))); return nho.get(d); };
    const muon = (m) => { let a = 0, b = T + 1; while (b - a > 1) { const c = (a + b) >> 1; if (mat(c) <= m) a = c; else b = c; } return a; };
    const quan = mat(T + 1), o = { id: v.id, dk: v.dk, loai: v.loai ?? 'lam', quan, giaCho: mat(1) };
    if (quan < NGUONG.nho) o.loi = the.some((x) => { const g = giai(x); return g.coTheKhoi(0, g.dau(), tt.viec.indexOf(v), true); }) ? 'khongDoi' : 'daKhep';
    else { o.khepMem = muon(NGUONG.nho); o.khepNua = muon(Math.max(NGUONG.nho, quan / 2)); o.loi = o.giaCho >= NGUONG.dangKe ? 'ngay' : 'conThoiGian'; }
    return o;
  });
  const sauDo = ds.filter((o) => o.loi === 'conThoiGian' && !ngay.includes(o.id));
  if (sauDo.length > 1) {
    const matChung = (d) => V - tb(the.map((x) => giai(x, { capMo: Object.fromEntries(sauDo.map((o) => [o.id, d])) }).giaTri));
    let a = 0, b = Math.max(...sauDo.map((o) => o.khepMem)) + 1; while (b - a > 1) { const c = (a + b) >> 1; if (matChung(c) <= NGUONG.nho) a = c; else b = c; }
    for (const o of sauDo) { o.khepRieng = o.khepMem; o.khepMem = Math.min(o.khepMem, a); }
  }
  return ds;
}

/** Đổi thang thời gian của một tình thế sang T2 bước. Thô hơn nhưng nhẹ hơn nhiều. */
export function doiThang(tt, T2) {
  if (T2 >= tt.T) return tt; const k = T2 / tt.T, b = (x) => (x > 0 ? Math.max(1, Math.round(x * k)) : x);
  return { ...tt, T: T2, dk: tt.dk.map((d) => (d.biet == null ? d : { ...d, biet: b(d.biet) })), viec: tt.viec.map((v) => ({ ...v, cong: b(v.cong ?? 0), ...(Array.isArray(v.tre) ? { tre: v.tre.map(b) } : {}), ...(v.mo ? { mo: Math.floor(v.mo * k) } : {}), ...(v.khep != null ? { khep: Math.floor(v.khep * k) } : {}) })) };
}
/** Chọn độ mịn vừa sức máy: đếm số trạng thái, quá nặng thì bớt cách hiểu, rồi gộp độ trễ, sau cùng mới hạ thang thời gian. Tất định, không theo đồng hồ. */
export function vuaSuc(tt, { suc = 4e6 } = {}) {
  for (const [T2, K, nhe] of [[12, 8], [12, 5], [12, 8, true], [12, 5, true], [9, 5, true], [8, 4, true], [6, 4, true]]) {
    const x = { ...doiThang(tt, T2), ...(nhe ? { nhe } : {}) }, lan = K * (x.T + 6 * x.viec.length); let n = 0;
    try { const the = cacThe(x, { K }); for (const k of the) { n += giai(k.tt, { gioiHan: suc / lan }).soTrangThai(); } if ((n / K) * lan <= suc) return { tt: x, K }; } catch { /* quá lớn, hạ tiếp */ }
  }
  return null;
}

const giuaP = (x, tu) => (x == null ? tu : x);
/** Bản điền giữa của một lời kể còn thiếu, dùng cho những phép so nhanh. */
export function dienGiua(tt) {
  return { ...tt, dk: tt.dk.map((d) => ({ ...d, p: giuaP(d.p, 0.3) })), viec: tt.viec.map((v) => { const y = { ...v, tre: v.tre ?? [0, Math.round(tt.T / 6), Math.round(tt.T / 3)], q: giuaP(v.q, 0.75), lan: giuaP(v.lan, 1) }; if (v.khep === null) delete y.khep; if (tt.nhe) y.tre = [y.tre[1], y.tre[1], y.tre[1]]; return y; }) };
}
/** Chỗ im lặng nên hỏi trước, điều đã kể mà nếu sai thì đổi nước đi, và chỗ đáng mở lối. */
export function sau(tt, nuocDau) {
  const day = dienGiua(tt), quan = Object.fromEntries(cuaNhanh(day).map((x) => [x.id, x.quan]));
  // Cửa trước, rồi chỗ đợi: thứ tự tốt nhất khi máy là bên lập kế hoạch (G9 phần mô phỏng, 120 tình thế).
  const uu = { cua: 0, doi: 1, san: 2, lan: 3, chac: 4 }, nang = (c) => (c.ve === 'san' ? Math.max(0, ...tt.viec.filter((v) => v.dk === c.ma).map((v) => quan[v.id] ?? 0)) : quan[c.ma] ?? 0);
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

export function docTinhThe(tt0, o0 = {}) { const m = vuaSuc(tt0); if (!m) throw new Error('Tình thế quá lớn'); const tt = m.tt, o = { K: m.K, ...o0 }; const a = nhin(tt, o); return { ...a, viec: cua(tt, { ...o, ngay: a.ngay }), ...sau(tt, a.ngay[0] ?? a.dauTien) }; }
