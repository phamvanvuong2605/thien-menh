// G1: sáu cặp tình thế. Trong mỗi cặp, mọi thứ một cuốn nhật ký ghi được đều giống hệt
// (cùng mục tiêu, cùng việc còn dở, cùng những ngày đã qua). Chỉ khác cấu trúc: chỗ đợi, cửa khép, ngả thay thế.
// Dựng sáu cặp, giữ nguyên cả hai cặp không cho nước đi trái nhau.
import { writeFileSync } from 'node:fs';
import { giai } from '../engine/giai.js';
const lam = (id, dk, o) => ({ id, dk, cong: 1, tre: [0, 0, 0], q: 0.9, lan: 1, ...o }), A = (T, dk, viec, nga) => ({ T, dk, viec, nga: nga ?? [dk.map((d) => d.id)] });
const hai = [{ id: 'x', p: 0 }, { id: 'y', p: 0 }];
const CAP = [
  { ke: 'Xin thư giới thiệu và viết bài luận, còn 10 ngày', khac: 'ai phải đợi: thầy trả lời sau 6 ngày, hay bài luận phải gửi người sửa 6 ngày',
    a: A(10, hai, [lam('thư', 'x', { cong: 2, tre: [5, 6, 7] }), lam('luận', 'y', { cong: 2 })]), b: A(10, hai, [lam('thư', 'x', { cong: 2 }), lam('luận', 'y', { cong: 2, tre: [5, 6, 7] })]) },
  { ke: 'Mẹ đau, định đưa đi khám và định dọn phòng cho mẹ, còn 8 ngày', khac: 'phòng khám chỉ nhận đăng ký 2 ngày đầu, hay lúc nào cũng nhận',
    a: A(8, hai, [lam('đăng ký khám', 'x', { khep: 1 }), lam('dọn phòng', 'y', { cong: 3 })]), b: A(8, hai, [lam('đăng ký khám', 'x', {}), lam('dọn phòng', 'y', { cong: 3, tre: [1, 3, 4] })]) },
  { ke: 'Đất thuê trồng rau và mối mua rau, còn 9 tuần', khac: 'có bán cho ai khác được không: mối mua là điều phải có, hay chỉ là một trong hai ngả',
    a: A(9, hai, [lam('gặp mối mua', 'x', { tre: [5, 6, 7], q: 0.5 }), lam('làm đất', 'y', { cong: 2, tre: [2, 3, 4] })]), b: A(9, [...hai, { id: 'z', p: 0.9 }], [lam('gặp mối mua', 'x', { tre: [5, 6, 7], q: 0.5 }), lam('làm đất', 'y', { cong: 2, tre: [5, 6, 7] })], [['x', 'y'], ['z', 'y']]) },
  { ke: 'Hội trường đã hứa miệng và tờ mời chưa in, còn 6 ngày', khac: 'gọi hỏi hội trường có trả lời được ngay không',
    a: A(6, [{ id: 'x', p: 0.5 }, { id: 'y', p: 0 }], [{ id: 'gọi hỏi', dk: 'x', loai: 'do', cong: 0, tre: [0, 0, 0] }, lam('tìm chỗ khác', 'x', { cong: 4 }), lam('in tờ mời', 'y', { cong: 2 })]),
    b: A(6, [{ id: 'x', p: 0.5, biet: 5 }, { id: 'y', p: 0 }], [{ id: 'gọi hỏi', dk: 'x', loai: 'do', cong: 0, tre: [6, 6, 6] }, lam('tìm chỗ khác', 'x', { cong: 4 }), lam('in tờ mời', 'y', { cong: 2, khep: 1 })]) },
  { ke: 'Bỏ lỡ một buổi tập đàn, tối nay có thể tập bù hoặc soạn áo diễn, còn 5 ngày', khac: 'buổi duyệt gần nhất là mai hay là ngày cuối',
    a: A(5, hai, [lam('tập bù', 'x', { khep: 0 }), lam('soạn áo diễn', 'y', { cong: 2, tre: [0, 1, 2] })]), b: A(5, hai, [lam('tập bù', 'x', { mo: 3 }), lam('soạn áo diễn', 'y', { cong: 2, tre: [0, 1, 2] })]) },
  { ke: 'Mời ba người cùng làm, đã nhắn một người, chưa ai trả lời, còn 8 tuần', khac: 'người thứ hai cần mấy tuần để quyết',
    a: A(8, hai, [lam('mời kỹ thuật', 'x', { tre: [1, 2, 3], q: 0.5, lan: 3 }), lam('mời cố vấn', 'y', { cong: 2, q: 0.9 })]), b: A(8, hai, [lam('mời kỹ thuật', 'x', { tre: [0, 0, 1], q: 0.9 }), lam('mời cố vấn', 'y', { cong: 2, tre: [4, 5, 6], q: 0.9 })]) },
];
const ra = CAP.map(({ ke, khac, a, b }) => { const f = (tt) => { const g = giai(tt), s = g.dau(), j = g.chon(0, s); return { g, s, j, ten: j < 0 ? 'chờ' : tt.viec[j].id }; }, x = f(a), y = f(b);
  const nham = (o, j) => (j >= 0 && o.g.coTheKhoi(0, o.s, j) ? o.g.Qkhoi(0, o.s, j) : o.g.buoc(0, o.s).reduce((q, [p, z]) => q + p * o.g.V(1, z), 0));
  return { ke, khac, nuocA: x.ten, nuocB: y.ten, traiNhau: x.ten !== y.ten, matNeuNhamA: +(100 * (x.g.giaTri - nham(x, y.j))).toFixed(0), matNeuNhamB: +(100 * (y.g.giaTri - nham(y, x.j))).toFixed(0) }; });
console.table(ra); if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(ra, null, 1));
