// Ba người trong thôn. Mỗi người có thói quen, điều mình lo, và cách mình hiểu thung lũng (có thể sai).
import { VIEC, CAU_HOI, LUAT_GOC, buoc, mua, so, troi, NAM } from './tay-linh.js';
import { canLai, tinNhat } from './the.js';

const nguong = (x, a, k) => (x < a ? (a - x) * k : 0);
// Ngưỡng của thói quen đã được dò trên 60 mầm trời dựng (eval/do-quen.mjs), để thói quen là đối thủ thật chứ không phải bù nhìn.
export const Q = { mang: 50, nguon: 61, trucAn: 90, thieuLuong: 40, giuThao: 22, hatThu: 18, cui: 18, nongCu: 48, trucDao: 54 };
export const NGUOI = {
  an: { ten: 'An', viec: ['va_mang', 'giu_nuoc', 'trong_truc', 'canh_lang', 'nghi'],
    quen: (s, t) => (s.mang < Q.mang ? 'va_mang' : s.truc < Q.trucAn && VIEC.trong_truc.duoc(s, t) ? 'trong_truc' : s.nguon < Q.nguon ? 'giu_nuoc' : 'nghi'),
    lo: (s) => nguong(s.luong, 38, 1.5) + nguong(s.mang, 45, 1) + nguong(s.nguon, 30, 0.4) + nguong(s.truc, 45, 0.5) },
  lam: { ten: 'Lâm', viec: ['hai_thao', 'giu_hat', 'gieo_hat', 'xua_huou', 'nghi'],
    quen: (s, t) => (s.thao < Q.giuThao && VIEC.gieo_hat.duoc(s, t) ? 'gieo_hat' : s.luong < Q.thieuLuong && s.thao > Q.giuThao ? 'hai_thao' : mua(t) === 'Thu' && s.thao > Q.hatThu ? 'giu_hat' : 'nghi'),
    lo: (s) => nguong(s.luong, 38, 1.2) + nguong(s.thao, 30, 1.6) + nguong(s.hat, 8, 0.6) },
  dao: { ten: 'Đào', viec: ['ren', 'don_cui', 'va_mang', 'canh_lang', 'trong_truc', 'nghi'],
    quen: (s, t) => (s.cui < Q.cui && s.truc > Q.trucDao ? 'don_cui' : s.nongCu < Q.nongCu && s.cui >= 8 ? 'ren' : 'nghi'),
    lo: (s) => nguong(s.luong, 38, 1.2) + nguong(s.nongCu, 45, 0.7) + nguong(s.cui, 10, 0.8) + nguong(s.truc, 40, 0.5) },
};
export const AI = Object.keys(NGUOI);
export const deu = () => Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.fromEntries(Object.keys(c.giai).map((g) => [g, 1 / 3]))]));
export const tinVao = (L, muc = 0.9) => Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.fromEntries(Object.keys(c.giai).map((g) => [g, g === L[k] ? muc : (1 - muc) / 2]))]));
export const luatCua = (tin) => Object.fromEntries(Object.entries(tin).map(([k, w]) => [k, tinNhat(w)]));

/** Nhìn trước: rẽ nhánh trong đầu, theo luật mình tin, qua vài kiểu trời; sau việc này thì ai nấy theo thói quen.
 * Trả về việc nên làm. Trời trong đầu không phải trời thật: người trong thôn không biết trước thời tiết. */
export function nhinTruoc(ai, s, t, L, { xa = 14, troiThu = 5, mam = 1 } = {}) {
  const N = NGUOI[ai]; let nhat = null, it = Infinity;
  for (const v of N.viec) {
    if (VIEC[v].duoc && !VIEC[v].duoc(s, t)) continue;
    let gia = v === 'nghi' ? 0 : 0.35 * troiThu;                 // công sức: ngang nhau thì nghỉ
    for (let k = 0; k < troiThu; k++) {
      let x = s;
      for (let i = 0; i < xa; i++) { const u = t + i; x = buoc(x, u, AI.map((a) => (i === 0 && a === ai ? v : NGUOI[a].quen(x, u))), troi(900000 + mam * 17 + t * 101 + k, u), L); gia += N.lo(x) / xa; }
      gia += N.lo(x);
    }
    if (gia < it - 1e-9) { it = gia; nhat = v; }
  }
  return nhat;
}

const NHIN = { lo: ['mang', 'lua', 'truc'], soi: ['luong'], thao: ['thao'] };
/** Sau mỗi tuần: lời giải nào đoán đúng điều vừa thấy hơn thì nặng thêm. nhieu: mắt người không phải thước. */
export function hocMotTuan(tin, truoc, t, viec, r, sau, { nhieu = 1.5, mam = 1, ma = 0 } = {}) {
  const L = luatCua(tin), moi = { ...tin }, doi = [];
  let o = 0;
  for (const h of Object.keys(CAU_HOI)) {
    const sai = {};
    for (const g of Object.keys(CAU_HOI[h].giai)) {
      const x = buoc(truoc, t, viec, r, { ...L, [h]: g }); let e = 0;
      NHIN[h].forEach((b, i) => { e += (x[b] - (sau[b] + nhieu * (so(mam + ma, t, 50 + i + o) + so(mam + ma, t, 70 + i + o) - 1))) ** 2; });
      sai[g] = Math.sqrt(e);
    }
    o += 5;
    const w = canLai(tin[h], sai, { sigma: 2.5 }), cu = tinNhat(tin[h]), m = tinNhat(w);
    if (cu !== m && w[m] > 0.6) doi.push({ tuan: t, hoi: h, tu: cu, sang: m });
    moi[h] = w;
  }
  return { tin: moi, doi };
}

/** Chạy một quãng. cach: 'quen' | 'nhin'. them: việc của lữ khách [{tuan, viec}]. cam: việc của người thôn bị bỏ đi [{tuan, ai, theoLe}]; theoLe thì làm theo lệ thường thay vì nghỉ. yen: trận trời bị bỏ đi [tuan]. */
export function chayNam({ s, mam, L = LUAT_GOC, cach = 'nhin', tin = null, hoc = false, them = [], cam = [], yen = [], rung = 0, tuan = NAM, tu = 0, ep = null }) {
  let x = { ...s }; const nk = [], boDi = (t, a) => cam.find((c) => c.tuan === t && c.ai === a); const T = tin ? structuredClone(tin) : Object.fromEntries(AI.map((a) => [a, tinVao(L, 0.99)])), doiY = [];
  for (let t = tu; t < tu + tuan; t++) {
    let r = troi(mam, t, rung); if (yen.includes(t)) r = { mua: { Xuân: 12, Hạ: 14, Thu: 10, Đông: 5 }[mua(t)], loai: 'thường' };
    const lam = AI.map((a) => (boDi(t, a) ? (boDi(t, a).theoLe ? NGUOI[a].quen(x, t) : 'nghi') : ep ? ep[t - tu][a] : cach === 'quen' ? NGUOI[a].quen(x, t) : nhinTruoc(a, x, t, luatCua(T[a]), { mam })));
    const ban = them.filter((v) => v.tuan === t).map((v) => v.viec), dau = [], het = [...lam, ...ban], sau = buoc(x, t, het, r, L, dau);
    if (hoc) AI.forEach((a, i) => { const k = hocMotTuan(T[a], x, t, het, r, sau, { mam, ma: i * 977 }); T[a] = k.tin; for (const d of k.doi) doiY.push({ ai: a, ...d }); });
    nk.push({ t, r, lam: Object.fromEntries(AI.map((a, i) => [a, lam[i]])), ban, dau, truoc: x, sau }); x = sau;
  }
  return { cuoi: x, nk, tin: T, doiY };
}
