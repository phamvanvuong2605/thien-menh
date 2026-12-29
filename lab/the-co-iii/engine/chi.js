// Thôn Chí: kể một năm ở khúc quanh. Câu nào nói "nhờ" hay "thiếu" cũng đã được thử bằng cách chạy lại cả chuyện mà bỏ đúng việc ấy.
import { NAM, mua } from './tay-linh.js';
import { NGO, xepQuanh, chayQuanh, CHOI } from './khuc-quanh.js';
import { NGUOI, AI } from './nguoi.js';
import { buocNgoat, tinNhat } from './the.js';

const THU = ['đầu', 'đầu', 'đầu', 'giữa', 'giữa', 'giữa', 'cuối', 'cuối', 'cuối'];
export const luc = (t) => `${THU[(t % NAM) % 9]} ${mua(t)}`;
export const hoa = (s) => s[0].toUpperCase() + s.slice(1);
export const noi = (ds, va = 'và') => (ds.length < 2 ? ds.join('') : `${ds.slice(0, -1).join(', ')} ${va} ${ds.at(-1)}`);
export const DA = { trong_truc: 'trồng một hàng trúc trên bờ', lap_ranh: 'lấp con rãnh trên khúc quanh', cam_rao: 'cắm rào tre quanh bờ', dap_bo: 'đắp bờ', dot_lua: 'đốt lửa canh đêm bên đầm', rai_thoc: 'rải thóc lép xuống bãi' };
export const VAT = { trong_truc: 'hàng trúc', lap_ranh: 'buổi lấp rãnh', cam_rao: 'cái rào', dap_bo: 'buổi đắp bờ', dot_lua: 'đống lửa canh', rai_thoc: 'nắm thóc rải' };
export const LUC_AY = { re: 'rễ trúc đã bám', rut: 'con rãnh không còn rút nước', giam: 'hươu không xuống bờ', soi: 'sói không lại gần', doi: 'bãi có cái ăn', gio: 'trúc đã đủ che gió' };
export const VANG = { re: 'chưa có rễ nào níu đất', rut: 'con rãnh vẫn rút nước', giam: 'hươu vẫn xuống bờ', soi: 'sói vẫn lảng vảng', doi: 'bãi chẳng có gì ăn', gio: 'bờ còn trống gió' };
export const TAI = { re: 'tại thiếu rễ níu đất', rut: 'tại con rãnh', giam: 'tại hươu', soi: 'tại sói', doi: 'tại thiếu cái ăn', gio: 'tại gió' };
export const THIEU = { trống: 'khúc quanh đến giờ vẫn trống', đầm: 'năm nay có đầm mà không có hạc', hạc: 'hạc về rồi lại đi, chẳng con nào ở lại làm tổ' };
const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
export const chuSo = (n) => { const c = Math.floor(n / 10), d = n % 10, le = d === 5 ? 'lăm' : d === 1 && c > 1 ? 'mốt' : SO[d]; return n <= 10 ? SO[n] : `${c === 1 ? 'mười' : `${SO[c]} mươi`}${d ? ` ${le}` : ''}`; };
const SO_NAM = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
export const thu = (n) => SO_NAM[n - 1] || String(n);
const khiNao = (t, nam) => { const n = nam - Math.floor(t / NAM); return luc(t) + (n === 0 ? '' : n === 1 ? ' năm ngoái' : ` ${chuSo(n)} năm trước`); };

/** Những lời giải còn đứng được sau mọi dấu hiệu đã thấy. Bờ trôi lúc điều kiện X có đủ thì X không phải là lẽ; nước đọng lúc thiếu X cũng thế. */
export function conDung(dau) {
  const con = { dam: Object.keys(NGO.dam.giai), hac: Object.keys(NGO.hac.giai) };
  for (const d of dau) if (d.co) { const h = d.ten === 'vo' || d.ten === 'dam' ? 'dam' : 'hac', duoc = d.ten === 'dam' || d.ten === 'hac'; con[h] = con[h].filter((g) => d.co[g] === duoc); }
  return con;
}
/** Hạc làm tổ rồi thì bạn không phải lo mùa Đông nữa. Muốn so công bằng với nhánh không có tổ, nhánh ấy vẫn được lo cho hạc y như mùa Đông trước khi có tổ. */
export function kemDong(nen, viec, L, mam) {
  const to = chayQuanh(nen, viec, L, { mam, q: CHOI }).nk.find((z) => z.dau.some((d) => d.ten === 'to')); if (!to) return [];
  const dong = viec.filter((v) => ['dot_lua', 'rai_thoc'].includes(v.viec) && v.tuan < to.t && v.tuan >= to.t - NAM), het = nen.at(-1).t;
  return dong.flatMap((v) => Array.from({ length: Math.max(0, Math.floor((het - v.tuan) / NAM)) }, (_, k) => ({ viec: v.viec, tuan: v.tuan + (k + 1) * NAM })));
}
const MOC = { dam: 'nước mới đọng', hac: 'hạc mới đậu lại', to: 'mới có đôi hạc vào làm tổ' }, BO = ['trống', 'đầm', 'hạc'];
const baoLau = (n) => (n < NAM ? `phải ${chuSo(n)} tuần sau` : `phải hơn ${chuSo(Math.floor(n / NAM))} năm sau`);
const HOI = { dam: 'nước không đọng là', hac: 'hạc không đậu là' };
/** nen: chuyện của thung lũng từ năm đầu tới hết năm này [{t, s, r}]. viec: mọi việc bạn đã làm [{tuan, viec}]. L: lẽ thật. truoc, sau: điều mỗi người tin đầu năm và cuối năm. */
export function thonChi({ nen, viec, L, mam, truoc, sau }) {
  const nam = Math.floor(nen.at(-1).t / NAM), dn = nam * NAM, kem = kemDong(nen, viec, L, mam), chay = (n, ds, rung = 0) => chayQuanh(n, [...ds, ...kem], L, { mam, rung, q: CHOI }), goc = chay(nen, viec), toi = (ds) => xepQuanh(chay(nen, ds).cuoi).quanh, bac = xepQuanh(goc.cuoi).quanh;
  const dau = goc.nk.flatMap((z) => z.dau.map((d) => ({ t: z.t, ...d }))), nay = dau.filter((d) => d.t >= dn), co = (ten) => nay.find((d) => d.ten === ten), cau = [], nhanh = [], them = (loai, loi, i = []) => cau.push({ loai, loi, i });
  // Việc nào mà bỏ riêng nó đi thì kết cục khác bậc, kể cả khi mưa gió xê dịch chút ít.
  const canCua = (n, ds) => buocNgoat({ chay: (x, m, rung = 0) => chay(n, x, rung), xep: xepQuanh }, ds, mam, { vung: 20 }).co.map((x) => ({ i: x.i, ...x.viec, thieu: x.neuKhong.quanh })).sort((p, q) => p.tuan - q.tuan);
  const damT = dau.find((d) => d.ten === 'dam')?.t, vo = nay.filter((d) => d.ten === 'vo').at(-1), nan = co('nan'), lanDau = dau.filter((d) => d.ten === 'hac').length === 1;

  them('bac', bac === 'tổ' ? (co('to') ? 'Mùa Xuân, một đôi hạc không theo đàn về bắc. Chúng làm tổ trong vạt trúc. Sang Đông, cả đàn bay thẳng về khúc quanh. Người già trong thôn bảo chưa từng thấy.' : 'Hạc lại về, như về nhà. Khúc quanh này giờ tự nó giữ được hạc.')
    : bac === 'hạc' ? (lanDau ? 'Mùa Đông này hạc về đậu ở khúc quanh. Lần đầu kể từ ngày bạn ghé thung.' : 'Mùa Đông này hạc lại về.')
    : bac === 'đầm' ? (co('dam') ? `Khúc quanh đã giữ được nước từ ${luc(damT)}. Đầm có rồi, hạc thì chưa.` : 'Đầm vẫn còn đó. Hạc lượn một vòng rồi bay tiếp.')
    : vo ? `${hoa(luc(vo.t))} mưa xuống, bờ vừa đắp trôi mất. Khúc quanh lại trống.` : goc.cuoi.bo ? (goc.cuoi.day > 0 ? 'Bờ đã đắp, nước đang lấp xấp dâng, chưa thành đầm.' : 'Bờ đã đắp, nhưng từ đó chưa có trận mưa nào đủ lớn để biết bờ có giữ nổi không.') : 'Khúc quanh vẫn trống.');

  const can = bac === 'trống' ? [] : canCua(nen, viec), truocDo = nam && can.length ? canCua(nen.slice(0, -NAM), viec.filter((v) => v.tuan < dn)) : [], daKe = (x) => truocDo.some((y) => y.i === x.i && y.thieu === x.thieu), moi1 = can.filter((x) => !daKe(x)), cu1 = can.filter(daKe);
  const ten = (x) => VAT[x.viec] + (can.filter((y) => y.viec === x.viec).length > 1 ? ` ${khiNao(x.tuan, nam)}` : '');
  if (moi1.length === 1 && moi1[0].thieu === 'đầm' && truocDo.some((y) => y.viec === moi1[0].viec && y.thieu === 'đầm')) them('motTay', `Vẫn là ${VAT[moi1[0].viec]} giữ hạc lại. Thiếu ${VAT[moi1[0].viec]} thì ${THIEU.đầm}.`, [moi1[0].i]);
  else if (moi1.length) {
    // Lần đầu hai nhánh thật sự rẽ: tuần sớm nhất mà thiếu việc này thì chuyện đã khác.
    const d = moi1[0], thieuD = chay(nen, viec.filter((_, i) => i !== d.i)).nk, re = goc.nk.findIndex((z, i) => MOC[z.dau.at(-1)?.ten] && ['dam', 'hac', 'to'].some((k) => z.q[k] !== thieuD[i].q[k])), cho = re < 0 ? 0 : goc.nk[re].t - d.tuan, toiDo = viec.filter((v) => v.tuan <= d.tuan), im = d.viec !== 'dap_bo' && toi(toiDo) === toi(toiDo.filter((v) => v.tuan < d.tuan));
    const ke = moi1.map((x, k) => `${hoa(khiNao(x.tuan, nam))}, bạn ${DA[x.viec]}.${k === 0 && im && cho >= 4 ? ` Lúc ấy chẳng có gì đổi khác; ${baoLau(cho)} ${MOC[goc.nk[re].dau.at(-1).ten]}.` : ''}`);
    const thieu = BO.map((b) => [b, moi1.filter((x) => x.thieu === b)]).filter(([, ds]) => ds.length).map(([b, ds]) => `Thiếu ${noi(ds.map(ten), 'hay')} thì ${THIEU[b]}.`);
    them('kienCo', [...ke, ...thieu].join(' '), moi1.map((x) => x.i));
    if (cu1.length) them('nenCu', `Có được chuyện này cũng là nhờ ${noi(cu1.map(ten))} dạo trước.`, cu1.map((x) => x.i));
  } else if (cu1.length && nam - Math.floor(cu1.at(-1).tuan / NAM) === 1) {
    // Đồ đã mục, rãnh đã mở lại, mà điều nó làm nên vẫn còn: đáng kể một lần.
    const x = cu1.find((y) => y.thieu === 'trống' && ((y.viec === 'cam_rao' && !goc.cuoi.rao) || (y.viec === 'lap_ranh' && !goc.cuoi.khep)));
    if (x) them('conDay', x.viec === 'cam_rao' ? 'Rào đã mục, nhưng nhờ có nó dạo ấy mà nay còn đầm.' : 'Con rãnh đã mở lại, nhưng nhờ lấp nó dạo ấy mà nay còn đầm.', [x.i]);
  }
  const trung = (x, cung) => can.filter((y) => y.viec === x.viec && (!cung || Math.floor(y.tuan / NAM) === Math.floor(x.tuan / NAM))).length > 1;
  for (const x of can) nhanh.push({ nhan: `Thiếu ${VAT[x.viec]}${trung(x, true) ? ` ${khiNao(x.tuan, nam)}` : trung(x) ? ` năm thứ ${thu(Math.floor(x.tuan / NAM) + 1)}` : ''}`, bo: [x.i] });

  // Điều vừa vỡ ra: xét từng dấu hiệu theo thứ tự nó tới, loại dần trong ba lẽ người thôn đang cãi.
  const cu = conDung(dau.filter((d) => d.t < dn)), con = conDung(dau);
  for (const h of ['dam', 'hac']) {
    const ds = nay.filter((d) => d.co && (h === 'dam') === (d.ten === 'vo' || d.ten === 'dam')); let song = cu[h]; const loi = [];
    for (const d of ds) {
      const thanh = d.ten === 'dam' || d.ten === 'hac', loai = song.filter((g) => d.co[g] !== thanh); song = song.filter((g) => d.co[g] === thanh); if (!loai.length) continue;
      loi.push(`${thanh ? (h === 'dam' ? 'Nước đọng' : 'Hạc đậu lại') : h === 'dam' ? 'Bờ trôi' : 'Hạc bỏ đi'} ${thanh ? 'dù' : 'lúc'} ${noi(loai.map((g) => (thanh ? VANG : LUC_AY)[g]))}. Vậy ${loai.map((g) => `không phải ${TAI[g]}`).join(', cũng ')}.`);
    }
    if (loi.length) them('loaiDan', loi.join(' ') + (song.length === 1 ? ` Trong ba lẽ người thôn vẫn cãi, chỉ còn một lẽ đứng được: ${TAI[song[0]]}.` : ''));
    else { const d = ds.at(-1); if (d && song.length > 1 && !song.some((g) => d.co[g])) them('chuaRo', `${h === 'dam' ? 'Lúc bờ trôi' : 'Lúc hạc lượn qua'}, ${noi(song.map((g) => VANG[g]))}. Nên chưa biết lẽ nào đúng.`); }
  }
  if (nan && dau.find((d) => d.ten === 'nan') === nan) them('nan', 'Mùa Xuân có một đôi hạc nấn ná rồi mới đi. Trong thôn chưa ai để ý chuyện ấy.');
  const doi = AI.flatMap((a) => ['dam', 'hac'].map((h) => ({ a, h, tu: tinNhat(truoc[a][h]), sang: tinNhat(sau[a][h]) }))).filter((x) => x.tu !== x.sang);
  for (const sang of new Set(doi.map((x) => x.sang))) { const ds = doi.filter((x) => x.sang === sang); them('doiY', `${noi(ds.map((x) => NGUOI[x.a].ten))} đổi ý, giờ cho rằng ${HOI[ds[0].h]} ${TAI[sang]}.`); }
  return { bac, cau, nhanh, goc, thieu: (bo) => chay(nen, viec.filter((_, i) => !bo.includes(i))) };
}
