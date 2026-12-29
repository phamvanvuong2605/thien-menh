// Chấm G10.   node cham3.mjs <sự thật> <tệp ra> nhóm=tệp1,tệp2 ...   (so từng cặp nhóm, trung bình theo ca)
import { writeFileSync } from 'node:fs';
import { giai, danhGia } from '../../engine/giai.js';
import { theoKeHoach } from './ke-hoach.mjs';
import { doc } from './de2.mjs';
import { hat } from '../sinh.js';
const [ft, ra, ...nh] = process.argv.slice(2), THAT = doc(ft), ma = Object.keys(THAT), tb = (a) => a.reduce((x, y) => x + y, 0) / a.length, N = {}, le = {};
const tu = tb(ma.map((m) => giai(THAT[m].tt).giaTri));
for (const x of nh) { const [ten, fs] = x.split('='), D = fs.split(',').map(doc), v = D.map((d) => ma.map((m) => danhGia(THAT[m].tt, theoKeHoach(THAT[m].tt, d[m])))); le[ten] = v.map((a) => +(100 * tb(a)).toFixed(1)); N[ten] = ma.map((_, i) => tb(v.map((a) => a[i]))); }
const loai = [...new Set(ma.map((m) => THAT[m].loai))], bang = Object.fromEntries(Object.entries(N).map(([t, a]) => [t, { ...Object.fromEntries(loai.map((l) => [l, +(100 * tb(a.filter((_, i) => THAT[ma[i]].loai === l))).toFixed(1)])), 'Tất cả': +(100 * tb(a)).toFixed(1), 'từng bản': le[t].join(' / ') }]));
console.table(bang); console.log('tối ưu', (100 * tu).toFixed(1));
const r = hat(12), T = Object.keys(N), ss = {};
for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const e = ma.map((_, k) => N[T[j]][k] - N[T[i]][k]), B = Array.from({ length: 10000 }, () => tb(e.map(() => e[Math.floor(r() * e.length)]))).sort((x, y) => x - y);
  ss[`${T[j]} − ${T[i]}`] = { tb: +(100 * tb(e)).toFixed(2), tu: +(100 * B[250]).toFixed(2), den: +(100 * B[9749]).toFixed(2), hon: e.filter((x) => x > 0.01).length, thua: e.filter((x) => x < -0.01).length }; }
console.table(ss); writeFileSync(ra, JSON.stringify({ toiUu: tu, bang, soSanh: ss }, null, 1));
