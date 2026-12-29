// Lời ba người thôn. Họ chỉ nói điều mình thấy và lẽ mình tin; làm gì, lúc nào là chuyện của bạn. Mọi lời là đề xuất, chờ chủ dự án duyệt.
import { NGO } from './khuc-quanh.js';
import { tinNhat } from './the.js';
import { AI } from './nguoi.js';
const LE = {
  an: { re: ['Tôi ghi sổ nước mười năm nay. Bờ nào không có rễ cây là bờ ấy trôi.', 'Lật lại sổ rồi. Vẫn là chuyện rễ.'], rut: ['Sổ ghi rõ: con rãnh trên lấy mất nửa phần nước.', 'Tôi đứng đếm rồi. Nước rẽ vào rãnh nhiều hơn xuống đây.'], giam: ['Sáng nào ra xem cũng thấy bờ đầy dấu móng.', 'Lại dấu móng mới. Bờ nào chịu nổi.'],
    soi: ['Đêm nào chó cũng sủa về phía ấy. Có sói.', 'Đêm qua lại nghe tru. Chim chóc nào dám ngủ.'], doi: ['Hạc bay đường xa, đậu xuống mà không có gì ăn thì ở lại làm gì.', 'Bãi năm nay cũng chẳng có hạt nào rơi.'], gio: ['Chỗ ấy trống hoác, gió Đông quất thẳng mặt nước.', 'Tôi treo thử dải vải ngoài ấy. Một đêm là rách.'] },
  lam: { re: ['Đất cũng như cây, phải có rễ mới đứng được.', 'Bốc nắm đất lên là biết. Rời rạc cả.'], rut: ['Nước chưa kịp tới đã bị rãnh trên uống hết.', 'Rau cạnh rãnh thì tốt, dưới này thì khô. Bạn nhìn mà xem.'], giam: ['Hươu xuống uống, bờ mềm mấy cũng nát.', 'Sớm nay tôi gặp cả bầy ngay chỗ ấy.'],
    soi: ['Tôi gặp dấu sói ngay mép nước.', 'Hạc nhát lắm. Có mùi sói là không xuống.'], doi: ['Bãi sạch trơn thế kia, chim nào chịu đậu.', 'Chim sẻ còn phải sang bên kia đồi kiếm ăn.'], gio: ['Gió ấy tôi còn đứng không nổi, nữa là hạc.', 'Phía thượng nguồn khuất gió thì lại lắm chim.'] },
  dao: { re: ['Đắp đất không thì khác gì rèn sắt nguội. Phải có gì níu bên trong.', 'Tôi vẫn nói thế: đất phải có cốt.'], rut: ['Nồi thủng đáy thì đổ bao nhiêu cho vừa. Cái rãnh ấy đấy.', 'Còn con rãnh là còn cạn.'], giam: ['Tại lũ hươu cả thôi.', 'Người ta đắp một ngày, hươu giẫm một đêm.'],
    soi: ['Có sói quanh đấy thì đừng mong hạc.', 'Sói sợ gì thì ai cũng biết rồi.'], doi: ['Đói thì ai chẳng bay đi chỗ khác.', 'Có thực mới ở được chứ.'], gio: ['Lạnh thấu xương thế kia, tôi cũng chẳng ở.', 'Lò mà hút gió thế là tắt lửa. Hạc cũng thế.'] },
};
const YEN = { an: ['Hạc Đông về, Xuân đi. Xưa nay vẫn thế.', 'Ông tôi cũng chỉ thấy hạc vào mùa Đông.'], lam: ['Có hạc rồi, tôi chẳng mong gì hơn.', 'Bọn trẻ đang tập bắt chước tiếng hạc.'], dao: ['Tôi khắc con hạc lên cán dao rồi. Cho nhớ.', 'Thế là được rồi. Bạn ngồi uống chén trà đã.'] };
/** Mỗi người một câu. Lúc chưa có đầm thì mùa Xuân, mùa Thu bàn chuyện nước, còn lại bàn chuyện hạc; hạc từng về rồi thì ai cũng thấy đủ. */
export function loiNoi(w) {
  const lan = Math.floor(w.lan / 2) % 2;
  return AI.map((ai) => ({ ai, loi: w.daHac ? YEN[ai][w.lan % 2] : (() => { const h = !w.q.dam && w.lan % 2 === 0 ? 'dam' : 'hac'; return LE[ai][tinNhat(w.tin[ai][h])][w.q.dam ? w.lan % 2 : lan]; })() }));
}
/** Đầu tiên mỗi người nghiêng về một lẽ khác nhau, nên chỉ một người có thể đúng ở mỗi câu hỏi. */
export function tinDau(mam, so) {
  return Object.fromEntries(AI.map((a, i) => [a, Object.fromEntries(['dam', 'hac'].map((h, k) => { const g = Object.keys(NGO[h].giai), d = Math.floor(so(mam, 5, k) * 3); return [h, Object.fromEntries(g.map((x, j) => [x, [0.6, 0.25, 0.15][(j - i * (k ? 2 : 1) - d + 9) % 3]]))]; }))]));
}
