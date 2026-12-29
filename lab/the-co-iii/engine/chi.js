// Thôn Chí: kể một năm ở khúc quanh. Câu nào nói "nhờ" hay "thiếu" cũng đã được thử bằng cách chạy lại cả chuyện mà bỏ đúng việc ấy.
import { NAM, mua } from './tay-linh.js';
import { NGO, xepQuanh, chayQuanh, BAC } from './khuc-quanh.js';
import { NGUOI, AI } from './nguoi.js';
import { buocNgoat, doNhau, tinNhat } from './the.js';

const THU = ['đầu', 'đầu', 'đầu', 'giữa', 'giữa', 'giữa', 'cuối', 'cuối', 'cuối'];
export const luc = (t) => `${THU[(t % NAM) % 9]} ${mua(t)}`;
export const hoa = (s) => s[0].toUpperCase() + s.slice(1);
export const noi = (ds, va = 'và') => (ds.length < 2 ? ds.join('') : `${ds.slice(0, -1).join(', ')} ${va} ${ds.at(-1)}`);
export const DA = { trong_truc: 'trồng một hàng trúc trên bờ', lap_ranh: 'lấp con rãnh trên khúc quanh', cam_rao: 'cắm rào tre quanh bờ', dap_bo: 'đắp bờ', dot_lua: 'đốt lửa canh đêm bên đầm', rai_thoc: 'rải thóc lép xuống bãi' };
export const VAT = { trong_truc: 'hàng trúc', lap_ranh: 'buổi lấp rãnh', cam_rao: 'cái rào', dap_bo: 'buổi đắp bờ', dot_lua: 'đống lửa canh', rai_thoc: 'nắm thóc rải' };
export const LUC_AY = { re: 'rễ trúc đã bám', rut: 'con rãnh không còn rút nước', giam: 'hươu không xuống bờ', soi: 'sói không lại gần', doi: 'bãi có cái ăn', gio: 'trúc đã đủ che gió' };
export const VANG = { re: 'chưa có rễ nào níu đất', rut: 'con rãnh vẫn rút nước', giam: 'hươu vẫn xuống bờ', soi: 'sói vẫn lảng vảng', doi: 'bãi chẳng có gì ăn', gio: 'bờ còn trống gió' };
const HOP = { trong_truc: ['re', 'gio'], lap_ranh: ['rut'], cam_rao: ['giam'], dot_lua: ['soi'], rai_thoc: ['doi'] };
export const TAI = { re: 'tại thiếu rễ níu đất', rut: 'tại con rãnh', giam: 'tại hươu', soi: 'tại sói', doi: 'tại thiếu cái ăn', gio: 'tại gió' };
export const THIEU = { trống: 'khúc quanh đến giờ vẫn trống', đầm: 'có đầm mà không có hạc', hạc: 'hạc vẫn về' };
const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
const chuSo = (n) => (n <= 10 ? SO[n] : n < 20 ? `mười ${n === 15 ? 'lăm' : SO[n - 10]}` : String(n));
const khiNao = (t, nam) => { const n = nam - Math.floor(t / NAM); return luc(t) + (n === 0 ? '' : n === 1 ? ' năm ngoái' : ` ${chuSo(n)} năm trước`); };

/** Những lời giải còn đứng được sau mọi dấu hiệu đã thấy. Bờ trôi lúc điều kiện X có đủ thì X không phải là lẽ; nước đọng lúc thiếu X cũng thế. */
export function conDung(dau) {
  const con = { dam: Object.keys(NGO.dam.giai), hac: Object.keys(NGO.hac.giai) };
  for (const d of dau) { const h = d.ten === 'vo' || d.ten === 'dam' ? 'dam' : 'hac', duoc = d.ten === 'dam' || d.ten === 'hac'; con[h] = con[h].filter((g) => d.co[g] === duoc); }
  return con;
}
/** nen: chuyện của thung lũng từ năm đầu tới hết năm này [{t, s, r}]. viec: mọi việc bạn đã làm [{tuan, viec}]. L: lẽ thật. truoc, sau: điều mỗi người tin đầu năm và cuối năm. */
export function thonChi({ nen, viec, L, mam, truoc, sau }) {
  const nam = Math.floor(nen.at(-1).t / NAM), goc = chayQuanh(nen, viec, L, { mam }), tg = { chay: (ds, m, rung = 0) => chayQuanh(nen, ds, L, { mam: m, rung }), xep: xepQuanh }, bac = xepQuanh(goc.cuoi).quanh;
  const toi = (ds) => xepQuanh(tg.chay(ds, mam).cuoi).quanh, dau = goc.nk.flatMap((z) => z.dau.map((d) => ({ t: z.t, ...d }))), nay = dau.filter((d) => d.t >= nam * NAM), co = (ten) => nay.find((d) => d.ten === ten), cau = [], nhanh = [];
  const them = (loai, loi, i = []) => cau.push({ loai, loi, i });
  const damT = dau.find((d) => d.ten === 'dam')?.t, vo = nay.filter((d) => d.ten === 'vo').at(-1), lanDau = dau.filter((d) => d.ten === 'hac').length === 1;

  them('bac', bac === 'hạc' ? (lanDau ? `Mùa Đông này hạc về đậu ở khúc quanh. Lần đầu kể từ ngày bạn ghé thung.` : 'Mùa Đông này hạc lại về.')
    : bac === 'đầm' ? (co('dam') ? `Khúc quanh đã giữ được nước từ ${luc(damT)}. Đầm có rồi, hạc thì chưa.` : co('luon') ? 'Đầm vẫn còn đó. Hạc lượn một vòng rồi bay tiếp.' : 'Đầm vẫn còn đó, mùa Đông vắng tiếng hạc.')
    : vo ? `${hoa(luc(vo.t))} mưa xuống, bờ vừa đắp trôi mất. Khúc quanh lại trống.` : goc.cuoi.bo ? (goc.cuoi.day > 0 ? 'Bờ đã đắp, nước đang lấp xấp dâng, chưa thành đầm.' : 'Bờ đã đắp, nhưng từ đó chưa có trận mưa nào đủ lớn để biết bờ có giữ nổi không.') : 'Khúc quanh vẫn trống.');

  if (bac !== 'trống') {
    const b = buocNgoat(tg, viec, mam, { vung: 20 }), can = b.co.map((x) => ({ i: x.i, ...x.viec, thieu: x.neuKhong.quanh })).sort((p, q) => p.tuan - q.tuan), du = viec.map((_, i) => i).filter((i) => !b.co.some((x) => x.i === i) && !b.mongManh.some((x) => x.i === i));
    const cap = doNhau(tg, viec, mam, { vung: 20, xet: du })[0]; const i = can.map((x) => x.i);
    // Chuyện đã kể năm trước thì không kể lại: chỉ nói phần của năm nay.
    const cu0 = nam ? BAC.indexOf(xepQuanh(chayQuanh(nen.slice(0, -NAM), viec, L, { mam }).cuoi).quanh) : 0, tung = Math.max(cu0, dau.some((d) => d.ten === 'hac' && d.t < nam * NAM) ? 2 : 0) >= BAC.indexOf(bac), kieu = tung ? can.filter((x) => x.tuan >= nam * NAM) : can;
    if (tung && !kieu.length) { if (can.length) them('conDay', `${hoa(noi(can.map((x) => VAT[x.viec])))} từ dạo trước vẫn đang làm việc của mình.`, i); }
    else if (kieu.length > 1) {
      const d = kieu[0], cho = damT - d.tuan, motMinh = d.viec !== 'dap_bo' && d.thieu === 'trống' && toi([viec[d.i]]) === 'trống';
      const ke = kieu.map((x, k) => `${hoa(khiNao(x.tuan, nam))}, bạn ${DA[x.viec]}.${k === 0 && motMinh && cho >= 4 ? ` Lúc ấy chẳng có gì đổi khác; phải ${chuSo(cho)} tuần sau nước mới đọng.` : ''}`).join(' ');
      const thieu = (bac2) => { const ds = kieu.filter((x) => x.thieu === bac2); return ds.length ? `Thiếu ${noi(ds.map((x) => VAT[x.viec]), 'hay')} thì ${THIEU[bac2]}.` : ''; };
      them('kienCo', [ke, thieu('trống'), thieu('đầm')].filter(Boolean).join(' '), i);
    } else if (kieu.length) them('motTay', `${hoa(khiNao(kieu[0].tuan, nam))}, bạn ${DA[kieu[0].viec]}. Không có buổi ấy thì ${THIEU[kieu[0].thieu]}.${!tung && toi([viec[kieu[0].i]]) === bac ? ' Phần còn lại, thung lũng đã có sẵn.' : ''}`, i);
    if (cap) { const [p, q] = [viec[cap.i], viec[cap.j]]; them('doNhau', p.viec === q.viec ? `Bạn đã ${DA[p.viec]} hai lần. Một lần cũng đủ, miễn là đừng thiếu cả hai.` : `${hoa(VAT[p.viec])} và ${VAT[q.viec]} đỡ cho nhau: thiếu một vẫn được, thiếu cả hai thì ${THIEU[cap.neuKhong.quanh]}.`, [cap.i, cap.j]); }
    for (const x of can) nhanh.push({ nhan: `Thiếu ${VAT[x.viec]}`, bo: [x.i] });
  }
  // Điều vừa vỡ ra. Suy bằng cách loại dần, chỉ trong ba lời giải người thôn đang cãi.
  const cu = conDung(dau.filter((d) => d.t < nam * NAM)), moi = conDung(dau);
  for (const h of ['dam', 'hac']) {
    const loai = cu[h].filter((g) => !moi[h].includes(g)), hong = nay.filter((d) => d.ten === (h === 'dam' ? 'vo' : 'luon')).at(-1);
    if (loai.length) {
      // Suy từ dấu hiệu cuối cùng của năm; nói rõ vì đâu mà loại.
      const thanh = nay.find((d) => d.ten === (h === 'dam' ? 'dam' : 'hac')), d = thanh || hong, ds = loai.filter((g) => d.co[g] !== !!thanh);
      const mo = thanh ? `${h === 'dam' ? 'Nước đọng' : 'Hạc đậu lại'} dù ${noi(ds.map((g) => VANG[g]))}` : `${h === 'dam' ? 'Bờ trôi' : 'Hạc bỏ đi'} lúc ${noi(ds.map((g) => LUC_AY[g]))}`;
      const thua = [...new Set(viec.map((v) => v.viec))].filter((v) => HOP[v] && HOP[v].some((g) => loai.includes(g)) && HOP[v].every((g) => !moi.dam.includes(g) && !moi.hac.includes(g)));
      them('loaiDan', `${ds.length ? `${mo}. Vậy ${ds.map((g) => `không phải ${TAI[g]}`).join(', cũng ')}.` : ''}${moi[h].length === 1 ? ` Trong ba lẽ người thôn vẫn cãi, chỉ còn một lẽ đứng được: ${NGO[h].giai[moi[h][0]]}.` : ''}${thua.length && thanh ? ` ${hoa(noi(thua.map((v) => VAT[v])))} hóa ra không dính gì tới chuyện này.` : ''}`.trim(), []);
    } else if (hong && moi[h].length > 1) them('chuaDon', h === 'dam' ? 'Trước khi đắp chưa dọn sẵn gì, nên lần trôi ấy chẳng nói được lẽ nào đúng.' : 'Lúc hạc lượn qua chưa ai dọn gì cho nó, nên cũng chưa biết nó ngại điều chi.');
  }
  const doi = AI.flatMap((a) => ['dam', 'hac'].map((h) => ({ a, h, tu: tinNhat(truoc[a][h]), sang: tinNhat(sau[a][h]) }))).filter((x) => x.tu !== x.sang);
  if (doi.length) { const x = doi.find((d) => moi[d.h].includes(d.sang)) || doi[0], ai = doi.filter((d) => d.h === x.h && d.sang === x.sang).map((d) => NGUOI[d.a].ten); them('doiY', `${noi(ai)} đổi ý. Giờ ${ai.length > 1 ? 'họ' : ai[0]} cho là ${NGO[x.h].giai[x.sang]}.`); }
  return { bac, cau, nhanh, goc };
}
