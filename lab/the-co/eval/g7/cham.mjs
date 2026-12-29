// Chấm G7 trên sự thật.   node cham.mjs <that.json> <tên=tệp.json> ...
// Kế hoạch: { "A1": [ {viec, tu, khi}, ... ] }  ·  Cấu trúc (nhánh động cơ): tệp có tên bắt đầu bằng "cautruc"
import { readFileSync, writeFileSync } from 'node:fs';
import { giai, danhGia, khongLam } from '../../engine/giai.js';
import { theoLoi } from '../../engine/doi-chung.js';
import { chonDungVung } from '../../engine/dam-may.js';
import { theoKeHoach } from './ke-hoach.mjs';
import { hat } from '../sinh.js';
const doc = (f) => { const s = readFileSync(f, 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); };
const [ft, ...nh] = process.argv.slice(2).filter((x) => !x.startsWith('--')); const THAT = doc(ft), ra = {};
for (const ma in THAT) { const tt = THAT[ma].tt; ra[ma] = { loai: THAT[ma].loai, khongLam: danhGia(tt, khongLam), toiUu: giai(tt).giaTri, itDu: danhGia(tt, theoLoi('Ít thời gian dư nhất trước', tt)) }; }
for (const x of nh) { const [ten, f] = x.split('='), d = doc(f);
  for (const ma in THAT) { if (!d[ma]) throw new Error(`${ten} thiếu ${ma}`); const tt = THAT[ma].tt;
    try { ra[ma][ten] = danhGia(tt, f.includes('cautruc') ? chonDungVung(d[ma]) : theoKeHoach(tt, d[ma])); } catch (e) { throw new Error(`${ten} ${ma}: ${e.message}`); } } }
const ma = Object.keys(ra), cot = Object.keys(ra[ma[0]]).filter((c) => c !== 'loai'), tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const bang = {}; for (const l of [...new Set(ma.map((m) => ra[m].loai)), 'Tất cả']) { const k = ma.filter((m) => l === 'Tất cả' || ra[m].loai === l); bang[l] = Object.fromEntries(cot.map((c) => [c, +(100 * tb(k.map((m) => ra[m][c]))).toFixed(1)])); }
console.table(bang);
const r = hat(9), cap = (a, b) => { const d = ma.map((m) => ra[m][a] - ra[m][b]), B = Array.from({ length: 4000 }, () => tb(d.map(() => d[Math.floor(r() * d.length)]))).sort((x, y) => x - y); return `${a} − ${b}: ${(100 * tb(d)).toFixed(1)} [${(100 * B[100]).toFixed(1)}, ${(100 * B[3899]).toFixed(1)}]  hơn ${d.filter((x) => x > 0.01).length} · ngang ${d.filter((x) => Math.abs(x) <= 0.01).length} · thua ${d.filter((x) => x < -0.01).length}`; };
const T = nh.map((x) => x.split('=')[0]); for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) console.log(cap(T[j], T[i])); for (const t of T) console.log(cap(t, 'itDu'));
const o = process.argv.find((x) => x.startsWith('--ra=')); if (o) writeFileSync(o.slice(5), JSON.stringify({ bang, tungCa: ra }, null, 1));
