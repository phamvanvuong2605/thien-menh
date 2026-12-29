// Thôn Chí: kể lại một năm, và chỉ kể điều đã kiểm bằng cách rẽ nhánh. Không câu nào ở đây do AI viết lúc chạy.
import { NAM, VIEC, CAU_HOI, mua, xep } from './tay-linh.js';
import { chayNam, AI, NGUOI, luatCua } from './nguoi.js';
import { buocNgoat, doNhau } from './the.js';

const THU = ['đầu', 'đầu', 'đầu', 'giữa', 'giữa', 'giữa', 'cuối', 'cuối', 'cuối'];
export const luc = (t) => `${THU[(t % NAM) % 9]} ${mua(t)}`;
const hoa = (s) => s[0].toUpperCase() + s.slice(1);
const CUOI = {
  luong: { đói: 'thôn thiếu ăn', 'vừa đủ': 'lương vừa đủ qua Đông', dư: 'kho còn dư lương' },
  mang: { hỏng: 'máng nước hỏng', lành: 'máng nước còn lành' },
  thao: { 'gần mất giống': 'linh thảo chỉ còn vài gốc', còn: 'linh thảo vẫn còn', 'sum suê': 'linh thảo mọc kín vạt' },
  rung: { trơ: 'bờ suối trơ đất', thưa: 'trúc trên bờ còn thưa', dày: 'trúc trên bờ đã dày' },
};
// Mỗi điều nói được cả hai chiều: [hơn, kém].
const BIEN = {
  nguon: ['suối đầy hơn', 'suối cạn hơn'], truc: ['trúc trên bờ dày hơn', 'trúc trên bờ thưa hơn'], mang: ['máng chắc hơn', 'máng yếu hơn'],
  lua: ['lúa tốt hơn', 'lúa kém hơn'], luong: ['kho đầy hơn', 'kho vơi hơn'], thao: ['linh thảo nhiều hơn', 'linh thảo ít hơn'],
  hat: ['hạt giống nhiều hơn', 'hạt giống ít hơn'], huou: ['hươu đông hơn', 'hươu thưa hơn'], soi: ['sói đông hơn', 'sói ít hơn'],
  nongCu: ['nông cụ sắc hơn', 'nông cụ cùn hơn'], cui: ['củi nhiều hơn', 'củi ít hơn'],
};
const MAT = { luong: 'luong', mang: 'mang', thao: 'thao', rung: 'truc' };
export const TAY = { va_mang: 'vá lại máng nước', giu_nuoc: 'khép bớt máng, giữ nước nguồn', trong_truc: 'trồng thêm trúc lên bờ', canh_lang: 'thức canh lối sói', gieo_hat: 'gieo hạt lên vạt linh thảo', giu_hat: 'nhặt hạt linh thảo để dành', xua_huou: 'xua bầy hươu lên núi', don_cui: 'đốn trúc già làm củi', hai_thao: 'hái linh thảo đổi lương' };

/** Hai nhánh tách nhau thế nào: điều nào lệch trước, điều nào lệch sau, tới mặt cuối cùng. */
export function duongDi(a, b, tu, mat) {
  const ra = []; const cuoi = MAT[mat];
  for (const k of Object.keys(BIEN)) { const t = a.findIndex((z, i) => i >= tu && Math.abs(z.sau[k] - b[i].sau[k]) >= 6); if (t >= 0) ra.push({ k, t, hon: a[t].sau[k] > b[t].sau[k] }); }
  ra.sort((x, y) => x.t - y.t); const i = ra.findIndex((x) => x.k === cuoi);
  return i < 0 ? [] : ra.slice(0, i + 1);
}
const lechDau = (a, b, tu, d) => { for (let i = tu; i < a.length; i++) { const x = a[i].dau.includes(d), y = b[i].dau.includes(d); if (x !== y) return { t: a[i].t, that: x }; } return null; };
const noi = (ds) => (ds.length < 2 ? ds.join('') : ds.slice(0, -1).join(', ') + ' và ' + ds.at(-1));
const xaoDong = (z) => Object.keys(BIEN).reduce((s, q) => s + Math.abs(z.sau[q] - z.truoc[q]), 0);

const CHAM = { va_mang: 'mang', giu_nuoc: 'nguon', trong_truc: 'truc', canh_lang: 'luong', gieo_hat: 'thao', giu_hat: 'hat', xua_huou: 'huou', don_cui: 'cui', hai_thao: 'thao' };
// Dấu lan xa chỉ kể trên những điều nhìn thấy được trong cảnh; củi và nông cụ thì thôi, đúng mà vụn.
const THAY = ['nguon', 'truc', 'mang', 'lua', 'luong', 'thao', 'huou', 'hat', 'cui'];
/** Một việc để lại dấu gì, dù không đổi được năm ấy. Ưu tiên dấu lan sang điều khác; không có thì lấy dấu ngay chỗ đã chạm. */
export function dauVet(a, b, tu, viec) {
  let xa = null, gan = null;
  for (const k of THAY) for (let i = tu + (k === CHAM[viec] ? 0 : 1); i < a.length; i++) {
    const d = a[i].sau[k] - b[i].sau[k], x = { k, t: a[i].t, d };
    if (k !== CHAM[viec]) { if (k !== 'cui' && k !== 'hat' && (!xa || Math.abs(d) > Math.abs(xa.d))) xa = x; } else if (i < tu + 3 && (!gan || Math.abs(d) > Math.abs(gan.d))) gan = x;
  }
  const v = xa && Math.abs(xa.d) >= 5 ? xa : gan && Math.abs(gan.d) >= 2 ? gan : null;
  return v && { ...v, xa: v === xa, loi: BIEN[v.k][v.d > 0 ? 0 : 1] };
}

/** Kể một năm. nam: tham số đã đưa cho chayNam. Mỗi câu kèm căn cứ (i: những việc đã thử bỏ đi). */
export function thonChi(nam, { vung = 12 } = {}) {
  const goc = chayNam(nam), nk = goc.nk, them = nam.them || [], tu = nam.tu || 0;
  // Mọi điều đã xảy ra mà có thể thử bỏ đi: việc của bạn, trận trời lớn, và những tuần người trong thôn làm trái thói quen vì nhìn thấy trước.
  const viec = [...them.map((v) => ({ loai: 'ban', ...v })), ...nk.filter((z) => z.r.loai === 'mưa lớn').map((z) => ({ loai: 'troi', tuan: z.t })),
    ...nk.flatMap((z) => AI.filter((a) => z.lam[a] !== 'nghi' && z.lam[a] !== NGUOI[a].quen(z.truoc, z.t)).map((a) => ({ loai: 'thon', theoLe: true, tuan: z.t, ai: a, viec: z.lam[a] })))];
  const chay = (ds, m, rung = 0) => { const co = new Set(ds); return chayNam({ ...nam, mam: m, rung, them: ds.filter((v) => v.loai === 'ban'), yen: viec.filter((v) => v.loai === 'troi' && !co.has(v)).map((v) => v.tuan), cam: viec.filter((v) => v.loai === 'thon' && !co.has(v)) }); };
  const tg = { chay, xep }, chiSo = (l) => viec.map((v, i) => (l.includes(v.loai) ? i : -1)).filter((i) => i >= 0);
  const b = buocNgoat(tg, viec, nam.mam, { vung, xet: chiSo(['ban', 'troi']) }), K = b.that, cau = [];
  const cua = (l) => b.co.filter((x) => x.viec.loai === l), ban = cua('ban'), tr = cua('troi');
  const bo = (i) => chay(viec.filter((_, j) => j !== i), nam.mam).nk;
  const them1 = (loai, loi, i = []) => cau.push({ loai, loi, i });
  const keNhanh = (x) => {
    const n = bo(x.i), tai = x.viec.tuan - tu, m = x.giu[0], lo = lechDau(nk, n, tai, 'lo'), y = duongDi(nk, n, tai, m).filter((z) => z.k !== MAT[m] && z.k !== 'cui').slice(0, 2).map((z) => BIEN[z.k][z.hon ? 1 : 0]);
    const cuoi = noi(x.giu.map((k) => CUOI[k][x.neuKhong[k]]));
    return `${lo ? (lo.that ? `bờ suối đã không lở hồi ${luc(lo.t)}; ` : `bờ suối đã lở hồi ${luc(lo.t)}; `) : y.length ? y.join(', rồi ') + '; ' : ''}tới cuối năm, ${cuoi}`;
  };
  them1('ketCuc', `Hết năm, ${noi([CUOI.luong[K.luong], CUOI.thao[K.thao], CUOI.rung[K.rung], ...(K.mang === 'hỏng' ? [CUOI.mang.hỏng] : [])])}.`);

  // Hai việc của bạn cần nhau: thiếu việc nào cũng mất, mà một mình việc trước thì chẳng thấy gì.
  let don = null;
  for (let p = 0; p < ban.length && !don; p++) for (let q = p + 1; q < ban.length && !don; q++) {
    const m = ban[p].giu.find((k) => ban[q].giu.includes(k)); if (!m) continue;
    const khong = xep(chay(viec.filter((v) => v !== ban[p].viec && v !== ban[q].viec), nam.mam).cuoi)[m];
    if (ban[q].neuKhong[m] === khong && ban[p].neuKhong[m] === khong) don = { a: ban[p], b: ban[q], m, khong };
  }
  if (don) them1('donDuong', `${hoa(luc(don.a.viec.tuan))}, bạn ${TAY[don.a.viec.viec]}. Một mình việc ấy chưa đủ. Tới ${luc(don.b.viec.tuan)}, bạn ${TAY[don.b.viec.viec]}, và hai việc gặp nhau. Thiếu một trong hai, cuối năm ${CUOI[don.m][don.khong]}.`, [don.a.i, don.b.i]);
  for (const x of ban.filter((y) => !don || (y !== don.a && y !== don.b)).slice(0, 2)) {
    const z = nk[x.viec.tuan - tu], lang = nk.filter((w) => xaoDong(w) > xaoDong(z)).length > nk.length / 2;
    them1('ban', `${hoa(luc(x.viec.tuan))}, bạn ${TAY[x.viec.viec]}.${lang ? ' Tuần ấy trong thung lặng, trông chẳng có gì đáng nhớ.' : ''} Nếu bạn không làm: ${keNhanh(x)}.`, [x.i]);
  }
  if (!ban.length && them.length) {
    const vet = them.map((v, i) => ({ v, i, d: dauVet(nk, bo(i), v.tuan - tu, v.viec) })).filter((x) => x.d).sort((p, q) => q.d.xa - p.d.xa || Math.abs(q.d.d) - Math.abs(p.d.d))[0];
    // Từng việc không đổi được thì thử bỏ cả thảy một lượt, trước khi dám nói "có bạn hay không cũng vậy".
    const caThay = buocNgoat({ chay: (ds, m, rung) => chay(ds.length ? viec : viec.filter((v) => v.loai !== 'ban'), m, rung), xep }, [0], nam.mam, { vung });
    const gop = caThay.co[0], suyt = caThay.mongManh.length || b.mongManh.some((x) => x.viec.loai === 'ban');
    const doi = gop && them.length > 1 ? doNhau(tg, viec, nam.mam, { vung, xet: chiSo(['ban']) })[0] : null;
    if (doi) { const [p, q] = [viec[doi.i], viec[doi.j]].sort((x, y) => x.tuan - y.tuan); them1('doNhau', `${hoa(luc(p.tuan))} bạn ${TAY[p.viec]}, ${luc(q.tuan)} bạn ${TAY[q.viec]}. Hai việc đỡ cho nhau: thiếu một, việc kia vẫn lo được; thiếu cả hai, tới cuối năm ${noi(doi.mat.map((k) => CUOI[k][doi.neuKhong[k]]))}.`, [doi.i, doi.j]); }
    const loi = gop && them.length > 1 ? `Từng việc một của bạn thì không đổi được năm ấy, gộp lại thì có. Thiếu cả ${them.length === 2 ? 'hai' : 'ba'}: tới cuối năm, ${noi(gop.giu.map((k) => CUOI[k][gop.neuKhong[k]]))}.`
      : suyt ? 'Có lúc năm ấy suýt rẽ sang lối khác. Song chỉ cần mưa xê đi một chút là chuyện lại đổi, nên không dám nói là do bạn.'
      : 'Năm nay không việc nào của bạn làm đổi hướng cả thung. Thung vốn đã đi về phía này.';
    if (!doi) them1(gop && them.length > 1 ? 'gop' : suyt ? 'suyt' : 'khongNgoat', loi + (vet && !(gop && them.length > 1) ? ` Nhưng dấu tay bạn thì còn: vì ${luc(vet.v.tuan)} bạn ${TAY[vet.v.viec]} mà ${luc(vet.d.t) === luc(vet.v.tuan) ? 'ngay dạo ấy' : `tới ${luc(vet.d.t)}`} ${vet.d.loi}.` : ''), gop && them.length > 1 ? them.map((_, i) => i) : vet ? [vet.i] : []);
  }
  for (const x of tr.slice(0, 1)) them1('troi', `${ban.length ? 'Một chỗ rẽ nữa' : 'Chỗ rẽ của năm'} nằm ở trời: trận mưa lớn hồi ${luc(x.viec.tuan)}. Không có nó thì ${keNhanh(x)}.`, [x.i]);
  // Người trong thôn: chỉ tìm khi còn chỗ để kể, vì phải rẽ nhiều nhánh nhất.
  if (nam.keThon !== false && cau.filter((c) => ['ban', 'donDuong', 'gop', 'doNhau', 'troi'].includes(c.loai)).length < 2) {
    const c = buocNgoat(tg, viec, nam.mam, { vung, xet: chiSo(['thon']).slice(0, 40) }).co.sort((p, q) => Math.max(...Object.values(q.chac)) - Math.max(...Object.values(p.chac)))[0];
    if (c) {
      const ten = NGUOI[c.viec.ai].ten, z = nk[c.viec.tuan - tu], le = NGUOI[c.viec.ai].quen(z.truoc, z.t), goi = (v) => (v === 'nghi' ? 'nghỉ tay' : TAY[v] || VIEC[v].ten);
      them1('thon', `${hoa(luc(c.viec.tuan))}, theo lệ thường thì ${ten} ${goi(le)}. Tuần ấy ${ten} lại ${goi(c.viec.viec)}. Nếu cứ theo lệ: ${keNhanh(c)}.`, [c.i]);
    }
  }
  // Ai đổi ý về điều gì. Không nói ai đúng: thung lũng chưa nói.
  if (nam.hoc && nam.tin) {
    const nhom = {};
    for (const a of AI) { const d = luatCua(nam.tin[a]), s = luatCua(goc.tin[a]); for (const h of Object.keys(CAU_HOI)) if (d[h] !== s[h]) { const z = goc.doiY.filter((q) => q.ai === a && q.hoi === h).at(-1); if (z) (nhom[h + s[h]] ??= []).push({ a, h, t: z.tuan, tu: d[h], sang: s[h] }); } }
    const g = Object.values(nhom).sort((x, y) => y.length - x.length)[0];
    if (g) { const C = CAU_HOI[g[0].h], ten = g.map((d) => NGUOI[d.a].ten), ho = ten.length > 1 ? 'họ' : ten[0]; them1('doiY', `Trong thung vẫn cãi nhau: ${C.hoi[0].toLowerCase() + C.hoi.slice(1)} ${noi(ten)} từng cho là ${[...new Set(g.map((d) => C.giai[d.tu]))].join(', hoặc ')}. Từ ${luc(Math.max(...g.map((d) => d.t)))}, ${ho} nghĩ khác: ${C.giai[g[0].sang]}.`); }
  }
  return { cau, goc, viec, ngoat: b, khongBan: them.length ? chayNam({ ...nam, them: [] }) : null };
}

/** Hai nhánh lúc này khác nhau chỗ nào, nói bằng lời (nhánh kia so với chuyện đã xảy ra). */
export const khacLuc = (that, kia) => Object.keys(BIEN).map((k) => ({ k, d: kia[k] - that[k] })).filter((x) => Math.abs(x.d) >= 5 && x.k !== 'cui' && x.k !== 'nongCu').sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 3).map((x) => BIEN[x.k][x.d > 0 ? 0 : 1]);
