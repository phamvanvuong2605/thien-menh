// Chấm G9 vòng 2.   node cham2.mjs <sự thật> <thư mục trả lời> [tệp ra]
import { writeFileSync, existsSync } from 'node:fs';
import { giai, danhGia } from '../../engine/giai.js';
import { theoLoi } from '../../engine/doi-chung.js';
import { keHoach, dangHoi, oTrong, ghi } from '../../engine/hoi.js';
import { theoKeHoach } from './ke-hoach.mjs';
import { traLoi } from '../g9.mjs';
import { doc } from './de2.mjs';
import { hat } from '../sinh.js';
const [ft, d, ra] = process.argv.slice(2), THAT = doc(ft), tep = (x) => `${d}/${x}.json`, ma = Object.keys(THAT), R = {};
const CT = existsSync(tep('cautruc')) ? doc(tep('cautruc')) : null, NH = ['tudo1', 'tudo2', 'luat1', 'luat2'].filter((x) => existsSync(tep('kh_' + x)));
const H = Object.fromEntries(NH.map((x) => [x, doc(tep('hoi_' + x))])), KH = Object.fromEntries(NH.map((x) => [x, doc(tep('kh_' + x))]));
// Câu trả lời được người ghi cấu trúc hiểu lại: ở đây dùng đúng con số thật của ô được hỏi.
const them = (tt, cs, that) => cs.slice(0, 2).reduce((t, c) => ghi(t, c, traLoi(that, c)), tt);
const theoLuat = (ds) => [...ds].sort((a, b) => ['cua', 'doi', 'san', 'lan', 'chac'].indexOf(a.ve) - ['cua', 'doi', 'san', 'lan', 'chac'].indexOf(b.ve));
let saiCauTruc = 0, tongO = 0;
for (const m of ma) {
  const { tt, loai, ke } = THAT[m], o = R[m] = { loai, 'tối ưu': giai(tt).giaTri, 'ít dư, biết hết': danhGia(tt, theoLoi('Ít thời gian dư nhất trước', tt)) };
  for (const x of NH) o[x] = danhGia(tt, theoKeHoach(tt, KH[x][m]));
  if (!CT) continue;
  const c = CT[m], tr = oTrong(c), dung = new Set(oTrong(ke).map((x) => x.ve + x.ma)), co = new Set(tr.map((x) => x.ve + x.ma));
  tongO += new Set([...dung, ...co]).size; saiCauTruc += [...dung].filter((x) => !co.has(x)).length + [...co].filter((x) => !dung.has(x)).length;
  const diem = (x) => danhGia(tt, keHoach(x));
  o['máy, không hỏi'] = diem(c); o['máy, hỏi theo luật'] = diem(them(c, theoLuat(tr), tt));
  const a = dangHoi(c)[0], t1 = a ? them(c, [a], tt) : c, b = dangHoi(t1)[0]; o['máy, tự chọn câu'] = diem(b ? them(t1, [b], tt) : t1);
  for (const x of NH) if (x.startsWith('tudo')) o['máy, câu của ' + x] = diem(them(c, H[x][m], tt));
}
const tb = (a) => a.reduce((x, y) => x + y, 0) / a.length, cot = Object.keys(R[ma[0]]).filter((c) => c !== 'loai'), bang = {};
for (const c of cot) bang[c] = Object.fromEntries([...new Set(ma.map((m) => R[m].loai)), 'Tất cả'].map((l) => [l, +(100 * tb(ma.filter((m) => l === 'Tất cả' || R[m].loai === l).map((m) => R[m][c]))).toFixed(1)]));
console.table(bang); if (CT) console.log(`ô trống ghi sai ${saiCauTruc}/${tongO}`);
const r = hat(11), sosanh = {}, cap = (ten, f, g, loc = () => true) => { const e = ma.filter((m) => loc(R[m].loai)).map((m) => f(R[m]) - g(R[m])), B = Array.from({ length: 10000 }, () => tb(e.map(() => e[Math.floor(r() * e.length)]))).sort((x, y) => x - y);
  sosanh[ten] = { tb: +(100 * tb(e)).toFixed(2), kc: [B[250], B[9749]].map((x) => +(100 * x).toFixed(2)), hon: e.filter((x) => x > 0.01).length, ngang: e.filter((x) => Math.abs(x) <= 0.01).length, thua: e.filter((x) => x < -0.01).length }; };
const td = (o) => (o.tudo1 + o.tudo2) / 2, lu = (o) => (o.luat1 + o.luat2) / 2;
if (NH.length === 4) { cap('CHÍNH: dặn một câu − tự chọn câu', lu, td); cap('  bỏ loại Cửa sổ', lu, td, (l) => l !== 'Cửa sổ'); cap('luat2 − luat1', (o) => o.luat2, (o) => o.luat1); cap('tudo2 − tudo1', (o) => o.tudo2, (o) => o.tudo1); }
if (CT && NH.length === 4) for (const c of cot.filter((x) => x.startsWith('máy'))) { cap(`${c} − tự chọn câu`, (o) => o[c], td); cap(`${c} − dặn một câu`, (o) => o[c], lu); }
console.table(Object.fromEntries(Object.entries(sosanh).map(([k, v]) => [k, { ...v, kc: v.kc.join(' … ') }])));
if (ra) writeFileSync(ra, JSON.stringify({ bang, sosanh, tungCa: R }, null, 1));
