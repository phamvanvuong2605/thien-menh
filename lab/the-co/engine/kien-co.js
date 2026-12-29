// Kiến Cơ: nếu tình thế có thêm một khả năng mới ở chỗ này thì phần đổi được tăng bao nhiêu?
// Bộ giải không biết khả năng ấy có thật hay không. Nó chỉ biết chỗ nào đáng để người trong cuộc đi tìm.
import { giai } from './giai.js';

const ba = (t) => (Array.isArray(t) ? t : [t ?? 0, t ?? 0, t ?? 0]);
export const KIEU = {
  duPhong: 'có một đường dự phòng cho điều kiện này',
  doSom: 'biết sớm điều kiện này đã ổn hay chưa',
  rutNgan: 'rút ngắn một nửa thời gian chờ',
  thuLai: 'được thử thêm một lần',
  noiCua: 'cửa mở thêm một phần tư quãng còn lại',
  tangChac: 'tăng cơ hội thành của việc này',
};
/** Mọi cách mở rộng đáng xét, mỗi cách là một tình thế mới. */
export function cacCachMo(tt) {
  const ds = [], T = tt.T, tu = Math.max(1, Math.round(T / 4));
  for (const d of tt.dk) {
    const lam = tt.viec.filter((v) => v.dk === d.id && v.loai !== 'do');
    // Đường dự phòng khiêm tốn: tốn một phần sáu quãng thời gian, chờ một phần tư, thành sáu phần mười.
    ds.push({ kieu: 'duPhong', dk: d.id, tt: { ...tt, viec: [...tt.viec, { id: '+' + d.id, dk: d.id, loai: 'lam', cong: Math.max(1, Math.round(T / 6)), tre: [0, tu, tu], q: 0.6, lan: 1 }] } });
    if ((d.p ?? 0) > 0.05 && d.p < 0.95 && lam.length && !tt.viec.some((v) => v.dk === d.id && v.loai === 'do'))
      ds.push({ kieu: 'doSom', dk: d.id, tt: { ...tt, viec: [...tt.viec, { id: '?' + d.id, dk: d.id, loai: 'do', cong: 0, tre: [0, 1, 1], q: 1, lan: 1 }] } });
  }
  tt.viec.forEach((v, j) => {
    const doi = (x) => ({ ...tt, viec: tt.viec.map((y, i) => (i === j ? { ...y, ...x } : y)) });
    if (ba(v.tre)[1] >= 2) ds.push({ kieu: 'rutNgan', dk: v.dk, viec: v.id, tt: doi({ tre: ba(v.tre).map((x) => Math.round(x / 2)) }) });
    if (v.loai === 'do') return;
    if ((v.lan ?? 1) < 3 && (v.q ?? 1) < 0.95) ds.push({ kieu: 'thuLai', dk: v.dk, viec: v.id, tt: doi({ lan: (v.lan ?? 1) + 1 }) });
    if (v.khep != null && v.khep < T) ds.push({ kieu: 'noiCua', dk: v.dk, viec: v.id, tt: doi({ khep: Math.min(T, v.khep + tu) }) });
    if ((v.q ?? 1) < 0.9) ds.push({ kieu: 'tangChac', dk: v.dk, viec: v.id, tt: doi({ q: 1 - (1 - v.q) * 0.6 }) });
  });
  return ds;
}
/** Xếp hạng các chỗ đáng mở. Trả về phần khả năng tăng thêm của từng cách. */
export function kienCo(tt, goc = giai(tt).giaTri) {
  return cacCachMo(tt).map(({ tt: x, ...r }) => ({ ...r, them: giai(x).giaTri - goc })).sort((a, b) => b.them - a.them);
}
