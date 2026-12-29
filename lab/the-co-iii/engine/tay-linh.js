// Thung lũng Tây Lĩnh: một thế giới nhỏ có luật, dựng trên WORLD_LORE.md. Mỗi nhịp là một tuần mười ngày, một năm 36 tuần.
// Đây là bãi thử trong lab, không phải đề nghị sửa thế giới chính.
export const NAM = 36, MUA = ['Xuân', 'Hạ', 'Thu', 'Đông'];
export const mua = (t) => MUA[Math.floor((t % NAM) / 9)];
const kep = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));

// Rút số theo (mầm, tuần, việc gì) chứ không theo thứ tự gọi: rẽ nhánh mà trời vẫn y nguyên.
export function so(mam, t, k) {
  let x = (Math.imul(mam | 0, 374761393) ^ Math.imul(t + 1, 668265263) ^ Math.imul(k + 1, 2246822519)) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 1274126177) >>> 0; x = Math.imul(x ^ (x >>> 16), 2654435761) >>> 0;
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
}
const NEN = { Xuân: 13, Hạ: 15, Thu: 11, Đông: 6 };
/** Trời tuần t. rung khác 0 thì mưa xê dịch chút ít, để thử xem một cớ có chắc không. */
export function troi(mam, t, rung = 0) {
  const m = mua(t), u = so(mam, t, 1); let ma = NEN[m] * (0.45 + 1.1 * so(mam, t, 2)), loai = 'thường';
  const han = so(mam, Math.floor(t / 4), 3) < 0.2, lon = u < { Xuân: 0.05, Hạ: 0.16, Thu: 0.15, Đông: 0.01 }[m];
  if (lon) { ma = 34 + 14 * so(mam, t, 4); loai = 'mưa lớn'; } else if (han) { ma *= 0.25; loai = 'hạn'; }
  if (rung) ma *= 0.92 + 0.16 * so(mam * 31 + rung, t, 9);
  return { mua: ma, loai };
}

// Ba điều người trong thung cãi nhau. Mỗi điều có ba lời giải; thế giới chỉ theo một.
export const CAU_HOI = {
  lo: { hoi: 'Vì sao bờ suối lở?', giai: { truc: 'vì trúc trên bờ thưa', mang: 'vì máng cũ rò, nước ngấm chân bờ', troi: 'vì mưa quá lớn, không do ai' } },
  soi: { hoi: 'Vì sao sói xuống thôn?', giai: { doi: 'vì trong rừng hết hươu', mua: 'vì mưa lạnh dồn xuống', kho: 'vì kho thóc có mùi' } },
  thao: { hoi: 'Vì sao linh thảo không mọc lại?', giai: { giong: 'vì hái cạn, không còn cây giữ giống', nuoc: 'vì đất khô', huou: 'vì hươu ăn mầm' } },
};
export const LUAT_GOC = { lo: 'truc', soi: 'doi', thao: 'giong' };
const GOC = { nguon: 50, truc: 46, mang: 56, lua: 0, luong: 44, thao: 24, hat: 4, huou: 34, soi: 34, nongCu: 46, cui: 26 };
/** Mỗi năm mở đầu một khác. */
export const dauNam = (mam) => Object.fromEntries(Object.entries(GOC).map(([k, v], i) => [k, v * (0.7 + 0.6 * so(mam, 7, 200 + i))]));

const lo = { truc: (s, r) => r.mua > 33 && s.truc < 45, mang: (s, r) => r.mua > 33 && s.mang < 45, troi: (s, r) => r.mua > 40 };
const soiXuong = { doi: (s) => s.huou < 22, mua: (s, r) => r.mua < 5 || r.mua > 33, kho: (s) => s.luong > 62 };
const thaoMoc = { giong: (s) => (s.thao < 14 ? -0.6 : 2.3), nuoc: (s) => (s.nguon < 34 ? -1.4 : 2), huou: (s) => (s.huou > 46 ? -1.4 : 2) };

// Việc làm được trong một tuần. Mỗi việc nhỏ, có giá thật.
export const VIEC = {
  va_mang: { ten: 'vá máng', lam: (s) => { const x = Math.min(16, 6 + s.nongCu / 6); s.mang = kep(s.mang + x); s.nongCu = kep(s.nongCu - 2); } },
  giu_nuoc: { ten: 'khép bớt máng, giữ nước nguồn', lam: (s) => { s.khep = 1; } },
  trong_truc: { ten: 'trồng trúc lên bờ', duoc: (s, t) => mua(t) === 'Xuân' || mua(t) === 'Thu', lam: (s) => { s.truc = kep(s.truc + 5); } },
  canh_lang: { ten: 'canh lối sói', lam: (s) => { s.canh = 1; } },
  hai_thao: { ten: 'hái linh thảo đổi lương', duoc: (s) => s.thao >= 8, lam: (s) => { s.thao = kep(s.thao - 7); s.luong = kep(s.luong + 5); } },
  giu_hat: { ten: 'để dành hạt giống', duoc: (s, t) => s.thao >= 10 && ['Hạ', 'Thu'].includes(mua(t)), lam: (s) => { s.hat = kep(s.hat + 4, 0, 30); s.thao = kep(s.thao - 1); } },
  gieo_hat: { ten: 'gieo hạt vạt linh thảo', duoc: (s, t) => s.hat >= 4 && ['Xuân', 'Thu'].includes(mua(t)), lam: (s) => { s.hat -= 4; s.thao = kep(s.thao + 6); } },
  don_cui: { ten: 'đốn trúc lấy củi', duoc: (s) => s.truc >= 10, lam: (s) => { s.truc = kep(s.truc - 5); s.cui = kep(s.cui + 11); } },
  ren: { ten: 'rèn nông cụ', duoc: (s) => s.cui >= 8, lam: (s) => { s.cui -= 8; s.nongCu = kep(s.nongCu + 11); } },
  xua_huou: { ten: 'xua hươu lên núi', lam: (s) => { s.huou = kep(s.huou - 5); } },
  nghi: { ten: 'nghỉ tay', lam: () => {} },
};

/** Một tuần trôi qua. Thuần: không sửa s. dau: ghi lại điều đáng thấy. */
export function buoc(s0, t, viec, r, L = LUAT_GOC, dau = null) {
  const s = { ...s0, khep: 0, canh: 0 }, m = mua(t);
  for (const v of viec) { const V = VIEC[v]; if (V && (!V.duoc || V.duoc(s, t))) V.lam(s, t); }
  const vo = lo[L.lo](s, r);
  s.nguon = kep(s.nguon + r.mua * (0.35 + 0.55 * s.truc / 100) - 5.5 - (s.khep ? 1.5 : 4.5) * (0.4 + s.mang / 160));
  if (vo) { s.mang = kep(s.mang - 42); s.truc = kep(s.truc - 4); s.lua = kep(s.lua - 12); dau?.push('lo'); }
  s.mang = kep(s.mang - 1.3);
  s.truc = kep(s.truc + (m === 'Đông' ? 0 : 0.22) + (s.nguon > 40 ? 0.2 : -0.25) - Math.max(0, s.huou - 50) * 0.04);
  if (m === 'Xuân' || m === 'Hạ') { const nuoc = Math.min(1, s.nguon / 45) * Math.min(1, s.mang / 55) * (s.khep ? 0.7 : 1), sucLam = 0.55 + 0.45 * Math.min(1, s.nongCu / 50); s.lua = kep(s.lua + 5.4 * nuoc * sucLam - (nuoc < 0.3 ? 1.5 : 0)); }
  if (m === 'Thu' && s.lua > 0) { const g = Math.min(s.lua, 11 * (0.6 + 0.4 * Math.min(1, s.nongCu / 50))); s.lua -= g; s.luong = kep(s.luong + g * 0.8); }
  if (m === 'Đông') s.lua = kep(s.lua - 3);
  s.thao = kep(s.thao + thaoMoc[L.thao](s) * (m === 'Đông' ? 0.2 : 1) * (s.thao > 70 ? 0.3 : 1));
  s.huou = kep(s.huou + 0.07 * s.huou * (1 - s.huou / 80) + 0.4 - 0.052 * s.soi * (s.huou / 45));
  const xuong = soiXuong[L.soi](s, r) && s.soi > 10;
  s.soi = kep(s.soi + 0.045 * s.soi * (s.huou / 40 - 1) + 0.15);
  if (xuong) { const h = 0.17 * s.soi * (s.canh ? 0.2 : 1); s.luong = kep(s.luong - h); if (h > 1.5) dau?.push('soi'); }
  s.luong = kep(s.luong - 2.55); s.nongCu = kep(s.nongCu - 1.1); s.cui = kep(s.cui - (m === 'Đông' ? 3 : 1));
  return s;
}

/** Kết cục sau một năm, gọi bằng tên. */
export function xep(s) {
  return {
    luong: s.luong < 8 ? 'đói' : s.luong < 38 ? 'vừa đủ' : 'dư',
    mang: s.mang < 28 ? 'hỏng' : 'lành',
    thao: s.thao < 12 ? 'gần mất giống' : s.thao < 45 ? 'còn' : 'sum suê',
    rung: s.truc < 32 ? 'trơ' : s.truc < 58 ? 'thưa' : 'dày',
  };
}
export const THUOC = { luong: ['đói', 'vừa đủ', 'dư'], mang: ['hỏng', 'lành'], thao: ['gần mất giống', 'còn', 'sum suê'], rung: ['trơ', 'thưa', 'dày'] };
