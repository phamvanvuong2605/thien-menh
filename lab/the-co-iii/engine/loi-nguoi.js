// Lời ba người thôn. Việc họ nhờ do họ tự tính theo điều mình tin (kien-co.js); ở đây chỉ có cách nói. Mọi lời là đề xuất, chờ chủ dự án duyệt.
import { NGO, GIUP } from './khuc-quanh.js';
import { nenLam, chacLa } from './kien-co.js';
import { tinNhat } from './the.js';
import { AI } from './nguoi.js';
const LE = {
  an: { re: 'Tôi ghi sổ nước mười năm nay. Bờ trống là bờ trôi.', rut: 'Sổ ghi rõ: con rãnh trên lấy mất nửa phần nước.', giam: 'Sáng nào ra xem cũng thấy bờ đầy dấu móng.', soi: 'Đêm nào chó cũng sủa về phía ấy. Có sói.', doi: 'Hạc đi đường xa, đậu xuống mà không có gì ăn thì ở lại làm gì.', gio: 'Chỗ ấy trống hoác, gió Đông quất thẳng mặt nước.' },
  lam: { re: 'Đất cũng như cây, phải có rễ mới đứng được.', rut: 'Nước chưa kịp tới đã bị rãnh trên uống hết.', giam: 'Hươu xuống uống, bờ mềm mấy cũng nát.', soi: 'Tôi gặp dấu sói ngay mép nước.', doi: 'Bãi sạch trơn thế kia, chim nào chịu đậu.', gio: 'Gió ấy tôi còn đứng không nổi, nữa là hạc.' },
  dao: { re: 'Đắp đất không thì khác gì rèn sắt nguội. Phải có rễ.', rut: 'Bịt con rãnh ấy lại rồi hãy nói chuyện giữ nước.', giam: 'Tại lũ hươu cả thôi.', soi: 'Có sói quanh đấy thì đừng mong hạc.', doi: 'Đói thì ai chẳng bay đi chỗ khác.', gio: 'Che gió cho nó đã.' },
};
const NHO = { trong_truc: 'Trồng với tôi một hàng trúc.', lap_ranh: 'Lấp con rãnh ấy giúp tôi.', cam_rao: 'Cắm giúp tôi cái rào.', dap_bo: 'Đắp bờ đi, rồi đợi mưa.', dot_lua: 'Đốt lửa canh mấy đêm.', rai_thoc: 'Rải ít thóc lép xuống bãi.' };
const HOP = { re: 'trong_truc', rut: 'lap_ranh', giam: 'cam_rao', soi: 'dot_lua', doi: 'rai_thoc', gio: 'trong_truc' };
/** Lúc bạn ghé: mỗi người nhờ một việc, theo đúng điều người ấy đang tin. */
export function loiNho(q, s, t, tin, mam) {
  return AI.map((a) => {
    const L = { dam: tinNhat(tin[a].dam), hac: tinNhat(tin[a].hac) }, { viec } = nenLam(q, s, t, chacLa(L), { mam, som: true });
    if (!viec || !GIUP[viec].duoc(q, t)) return { ai: a, viec: null, loi: q.hac ? 'Đứng đây ngắm một lát đã.' : q.bo && !q.dam ? 'Bờ đắp rồi. Giờ chỉ còn đợi mưa.' : 'Lúc này chưa có gì để làm. Bạn cứ nghỉ.' };
    const h = HOP[L.dam] === viec && !q.dam ? 'dam' : HOP[L.hac] === viec ? 'hac' : null;
    return { ai: a, viec, loi: `${h ? LE[a][L[h]] + ' ' : ''}${NHO[viec]}` };
  });
}
/** Đầu tiên mỗi người nghiêng về một lẽ khác nhau, nên chỉ một người có thể đúng ở mỗi câu hỏi. */
export function tinDau(mam, so) {
  return Object.fromEntries(AI.map((a, i) => [a, Object.fromEntries(['dam', 'hac'].map((h, k) => { const g = Object.keys(NGO[h].giai), d = Math.floor(so(mam, 5, k) * 3); return [h, Object.fromEntries(g.map((x, j) => [x, [0.6, 0.25, 0.15][(j - i * (k ? 2 : 1) - d + 9) % 3]]))]; }))]));
}
