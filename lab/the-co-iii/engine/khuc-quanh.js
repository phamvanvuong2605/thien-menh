// Khúc quanh: một chỗ trong thung lũng mà điều mới chỉ nảy ra khi đủ điều kiện, và điều kiện phải dọn từ trước.
// Ngày trước có đầm, mùa Đông hạc về. Giờ suối chảy tuột. Không ai chắc vì sao.
import { NAM, mua, so, troi } from './tay-linh.js';

export const NGO = {
  dam: { hoi: 'Vì sao khúc quanh không giữ được nước?', giai: { re: 'vì bờ trống, không có rễ níu đất', rut: 'vì con rãnh trên rút cạn trước', giam: 'vì hươu xuống uống giẫm nát bờ' } },
  hac: { hoi: 'Vì sao hạc không ghé nữa?', giai: { soi: 'vì đêm nào cũng có sói lảng vảng', doi: 'vì bãi không có gì ăn', gio: 'vì chỗ ấy trống gió' } },
};
export const TRONG = { truc: 0, khep: 0, rao: 0, bo: 0, day: 0, dam: 0, canh: 0, thoc: 0, hac: 0 };
/** Khúc quanh cho người chơi. Khác bản dùng để đo ở lượt sáu: điều kiện chỉ tới từ việc bạn làm, để hình và lời khớp nhau; và có thêm chuyện làm tổ. */
export const CHOI = { ...TRONG, choi: 1, doi: 0, to: 0 };
export const GHE = [4, 13, 21, 28];                    // bốn lần trong năm người thôn rảnh tay nói chuyện với lữ khách
const BEN = 7;                                          // trúc trồng bảy tuần mới bén rễ
export const GIUP = {
  trong_truc: { duoc: (q, t) => !q.truc && mua(t) !== 'Đông', lam: (q) => { q.truc = 1; } },
  lap_ranh: { duoc: (q) => !q.khep || (q.choi && q.khep <= 8), lam: (q) => { q.khep = 20; } },
  cam_rao: { duoc: (q) => !q.rao || (q.choi && q.rao <= 8), lam: (q) => { q.rao = 20; } },
  dap_bo: { duoc: (q) => !q.bo && !q.dam, lam: (q) => { q.bo = 1; } },
  dot_lua: { duoc: (q, t) => mua(t) === 'Đông' && (!q.choi || (q.dam && !q.to)), lam: (q) => { q.canh = 7; } },
  rai_thoc: { duoc: (q, t) => mua(t) === 'Đông' && (!q.choi || (q.dam && !q.to)), lam: (q) => { q.thoc = 7; } },
};
/** Điều kiện nào đang có mặt, bất kể có phải điều thật sự cần hay không. Có năm hiếm hoi thung lũng tự lo lấy. */
export const coSan = (q, s) => (q.choi ? { re: q.truc > BEN, rut: q.khep > 0, giam: q.rao > 0, soi: q.canh > 0, doi: q.thoc > 0, gio: q.truc > BEN } : { re: q.truc > BEN || s.truc > 95, rut: q.khep > 0 || s.mang < 47, giam: q.rao > 0 || s.huou < 33, soi: q.canh > 0 || s.soi < 28, doi: q.thoc > 0, gio: q.truc > BEN || s.truc > 95 });

/** Một tuần ở khúc quanh. Thuần. s: thung lũng lúc ấy, r: trời. L: điều thật (hoặc điều ai đó tin). */
export function buocQuanh(q0, t, giup, s, r, L, dau = null) {
  const q = { ...q0 }; for (const v of giup) if (GIUP[v]?.duoc(q, t)) GIUP[v].lam(q);
  const co = coSan(q, s);
  if (q.bo && !q.dam) {
    if (co[L.dam]) { q.day = Math.max(0, q.day + r.mua * 0.75 - 1.5); if (q.day >= 40) { q.dam = 1; dau?.push({ ten: 'dam', co }); } }
    else if (r.mua >= 14) { q.bo = 0; q.day = 0; dau?.push({ ten: 'vo', co }); }
  }
  const w = t % NAM;
  // Xuân sang, một đôi hạc nấn ná. Có trúc che và có rào chắn hươu thì chúng ở lại làm tổ; hạc nở ở đâu thì nhớ đường về đó.
  if (q.doi && w === 3) { const kin = q.truc > BEN, yen = q.rao > 0; q.doi = 0; if (kin && yen) q.to = 1; dau?.push({ ten: q.to ? 'to' : 'nan', kin, yen }); }
  if (q.to && !q.hac && w === 30) { q.hac = 1; dau?.push({ ten: 've' }); }
  if (q.dam && !q.hac && w >= 30 && w <= 33) { if (co[L.hac]) { q.hac = 1; dau?.push({ ten: 'hac', co }); } else if (w === 33) dau?.push({ ten: 'luon', co }); }
  if (w === 0) { if (q.choi && q.hac && !q.to) q.doi = 1; q.hac = 0; }                               // Xuân sang, hạc bay về bắc
  if (q.truc) q.truc++; for (const k of ['khep', 'rao', 'canh', 'thoc']) if (q[k]) q[k]--;
  return q;
}
/** Chạy cả quãng trên chuyện đã ghi của thung lũng. nen: [{t, s, r}]. rung: mưa ở khúc quanh xê đi chút ít. */
export function chayQuanh(nen, viec, L, { q = TRONG, mam = 0, rung = 0 } = {}) {
  const nk = []; for (const { t, s, r } of nen) { const dau = [], m = rung ? { ...r, mua: r.mua * (0.92 + 0.16 * so(mam * 31 + rung, t, 9)) } : r; q = buocQuanh(q, t, viec.filter((v) => v.tuan === t).map((v) => v.viec), s, m, L, dau); nk.push({ t, q, dau }); }
  return { cuoi: q, nk };
}
export const BAC = ['trống', 'đầm', 'hạc', 'tổ'];
export const xepQuanh = (q) => ({ quanh: q.to ? 'tổ' : q.hac ? 'hạc' : q.dam ? 'đầm' : 'trống' });
