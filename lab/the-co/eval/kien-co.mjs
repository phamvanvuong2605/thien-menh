// So độ lớn: xếp thứ tự khéo · mở thêm một khả năng đúng chỗ · mở theo trực giác "chỗ yếu nhất" · mở bừa.
import { writeFileSync } from 'node:fs';
import { giai, danhGia } from '../engine/giai.js';
import { theoLoi } from '../engine/doi-chung.js';
import { kienCo } from '../engine/kien-co.js';
import { LOAI, sinh } from './sinh.js';
const n = +(process.argv[2] ?? 15), s0 = +(process.argv[3] ?? 1), tb = (a) => a.reduce((x, y) => x + y, 0) / a.length, bang = {};
for (const loai of LOAI) {
  const R = [];
  for (let s = s0; s < s0 + n; s++) {
    const tt = sinh(loai, s), g = giai(tt), thuong = danhGia(tt, theoLoi('Ít thời gian dư nhất trước', tt));
    const k = kienCo(tt, g.giaTri), dp = k.filter((x) => x.kieu === 'duPhong');
    // trực giác: gia cố điều kiện mà việc của nó có khả năng thành thấp nhất
    const yeu = tt.dk.map((d) => [d.id, 1 - (1 - d.p) * tt.viec.filter((v) => v.dk === d.id && v.loai === 'lam').reduce((a, v) => a * (1 - v.q) ** v.lan, 1)]).sort((a, b) => a[1] - b[1])[0][0];
    R.push({ xep: g.giaTri - thuong, mo: k[0].them, kieu: k[0].kieu, dpNhat: dp[0].them, dpYeu: dp.find((x) => x.dk === yeu).them, dpBua: tb(dp.map((x) => x.them)), bua: tb(k.map((x) => x.them)) });
  }
  bang[loai] = Object.fromEntries(['xep', 'mo', 'dpNhat', 'dpYeu', 'dpBua', 'bua'].map((c) => [c, +(100 * tb(R.map((x) => x[c]))).toFixed(2)]));
  bang[loai].kieu = R.reduce((a, x) => ({ ...a, [x.kieu]: (a[x.kieu] ?? 0) + 1 }), {});
}
console.log('điểm phần trăm: xep=xếp khéo hơn lối ít-dư · mo=mở đúng chỗ nhất · dpNhat/dpYeu/dpBua=dự phòng đúng chỗ/chỗ yếu nhất/bừa · bua=mở bừa'); console.table(bang);
if (process.argv[4]) writeFileSync(process.argv[4], JSON.stringify(bang, null, 1));
