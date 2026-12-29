// Những lối nghĩ thường dùng, viết thành cách chọn việc. Tất cả đều được biết cùng thông tin
// với bộ giải: độ trễ, khả năng thành, cửa sổ, các ngả. Không lối nào bị giấu dữ kiện.
import { taoMoHinh } from './giai.js';

const lamDuoc = (h, t, s) => h.m.viec.map((_, j) => j).filter((j) => h.coTheKhoi(t, s, j));
const least = (ds, f) => ds.reduce((a, b) => (a < 0 || f(b) < f(a) - 1e-9 ? b : a), -1);
const du = (h, t, j) => { const v = h.m.viec[j]; return Math.min(v.khep, h.m.T - v.cong - v.tre[1]) - t; };

// Khả năng một điều kiện sẽ ổn nếu từ giờ chỉ trông vào những gì đã chạy, cộng thêm (tùy chọn) việc j.
function pDk(h, s, d, them = -1) {
  if (s[1 + d] === 2) return 1;
  let hong = s[1 + d] === 1 ? 1 : 1 - h.m.dk[d].p;
  h.m.viec.forEach((v, j) => { if (v.dk === d && v.loai === 'lam' && (s[h.oV + 2 * j + 1] || j === them)) hong *= 1 - v.q; });
  return 1 - hong;
}
// Khả năng tối đa của điều kiện nếu mọi việc còn làm được đều làm một lần.
function pMax(h, t, s, d) {
  if (s[1 + d] === 2) return 1;
  let hong = s[1 + d] === 1 ? 1 : 1 - h.m.dk[d].p;
  h.m.viec.forEach((v, j) => { if (v.dk === d && v.loai === 'lam' && (s[h.oV + 2 * j + 1] || h.coTheKhoi(t, s, j, true))) hong *= 1 - v.q; });
  return 1 - hong;
}
const pDich = (h, f) => 1 - h.m.nga.reduce((a, n) => a * (1 - n.reduce((b, d) => b * f(d), 1)), 1);

export const LOI_NGHI = {
  'Hạn gần nhất trước': (h) => (t, s) => least(lamDuoc(h, t, s), (j) => h.m.viec[j].khep),
  'Ít thời gian dư nhất trước': (h) => (t, s) => least(lamDuoc(h, t, s), (j) => du(h, t, j)),
  'Chỗ yếu nhất trước': (h) => (t, s) => least(lamDuoc(h, t, s).filter((j) => h.m.viec[j].loai === 'lam'), (j) => pDk(h, s, h.m.viec[j].dk) - h.m.viec[j].q * 1e-3),
  'Lợi ngay nhiều nhất': (h) => (t, s) => {
    const co = pDich(h, (d) => Math.max(1e-3, pDk(h, s, d)));
    return least(lamDuoc(h, t, s).filter((j) => h.m.viec[j].loai === 'lam'), (j) => co - pDich(h, (d) => Math.max(1e-3, pDk(h, s, d, j))));
  },
  'Việc dễ trước': (h) => (t, s) => least(lamDuoc(h, t, s), (j) => h.m.viec[j].cong),
  'Dồn cho ngả sáng nhất': (h) => (t, s) => {
    const n = h.m.nga.reduce((a, b) => (b.reduce((x, d) => x * pMax(h, t, s, d), 1) > a.reduce((x, d) => x * pMax(h, t, s, d), 1) + 1e-9 ? b : a));
    return least(lamDuoc(h, t, s).filter((j) => n.includes(h.m.viec[j].dk) && h.m.viec[j].loai === 'lam'), (j) => du(h, t, j));
  },
};

/** Biến một lối nghĩ thành cách chọn, tính trên tình thế mà người chọn TIN là đúng. */
export function theoLoi(ten, ttTin) { return LOI_NGHI[ten](taoMoHinh(ttTin)); }
