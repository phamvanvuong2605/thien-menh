// Kiểm mù: lõi the.js trên năm thế giới do một phiên AI khác viết, đáp án suy từ thiết kế, không biết lõi này làm gì.
// node cham-la.mjs
import { DE } from './the-gioi-la.mjs'; import { buocNgoat, doNhau } from '../engine/the.js';
const bang = {}, sai = [], T = (l) => (bang[l] ??= { de: 0, dungHet: 0, cuoi: 0, moi: 0 }), g = (x) => JSON.stringify([...x].sort((a, b) => a - b));
DE.forEach((d, n) => {
  const b = buocNgoat(d.theGioi, d.viec, d.mam), co = b.co.map((x) => x.i), mm = b.mongManh.map((x) => x.i), r = T(d.loai); r.de++;
  const dung = g(co) === g(d.dapAn.co) && g(mm) === g(d.dapAn.mongManh); r.dungHet += dung; if (!dung) sai.push([n + 1, d.ten, d.loai, co, mm, d.dapAn]);
  r.cuoi += g([d.viec.length - 1]) === g(d.dapAn.co); r.moi += g(d.viec.map((_, i) => i)) === g(d.dapAn.co);
});
console.table(bang); console.log('sai:', JSON.stringify(sai, null, 1)); console.log('đúng hết', Object.values(bang).reduce((a, x) => a + x.dungHet, 0) + '/' + DE.length);
// Bỏ từng việc coi "dự phòng" và "chen ngang" là vô can. Thử bỏ theo cặp có nhận ra không? (thăm dò, không khóa ngưỡng trước)
const doi = {};
DE.forEach((d, n) => {
  const b = buocNgoat(d.theGioi, d.viec, d.mam), dinh = new Set([...b.co, ...b.mongManh].map((x) => x.i)), ra = doNhau(d.theGioi, d.viec, d.mam, { xet: d.viec.map((_, i) => i).filter((i) => !dinh.has(i)) });
  (doi[d.loai] ??= []).push(`${n + 1}:${ra.length ? JSON.stringify(ra.map((x) => [x.i, x.j])) : '–'}`);
});
console.log('cặp đỡ nhau thấy được'); for (const k in doi) console.log(k.padEnd(12), doi[k].join('  '));
