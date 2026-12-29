import test from 'node:test'; import assert from 'node:assert/strict';
import { xep } from '../engine/tay-linh.js';
import { chayNam } from '../engine/nguoi.js';
import { thonChi } from '../engine/chi.js';
import { nam } from './nam-mau.mjs';

// Lời kể phải đúng: mỗi câu được thử lại bằng cách gọi thẳng thế giới, không qua lõi Thế Cơ.
export const kiemLoi = (phan) => test(`mọi câu về bạn đều đúng với nhánh kia (phần ${phan + 1})`, () => {
  for (let m = 300 + phan * 6; m < 306 + phan * 6; m++) {
    const n = nam(m), x = thonChi({ ...n, keThon: false }), K = xep(chayNam(n).cuoi), bo = (ds) => xep(chayNam({ ...n, them: n.them.filter((_, i) => !ds.includes(i)) }).cuoi), khac = (a) => Object.keys(K).some((k) => K[k] !== a[k]);
    for (const c of x.cau) {
      if (c.loai === 'doNhau') for (const i of c.i) assert.ok(!khac(bo([i])), `mầm ${m}: ${c.loi}`);
      if (['ban', 'gop', 'doNhau'].includes(c.loai)) assert.ok(khac(bo(c.i)), `mầm ${m}: ${c.loi}`);
      if (c.loai === 'donDuong') for (const i of c.i) assert.ok(khac(bo([i])));
      if (c.loai === 'khongNgoat') { for (let i = 0; i < 3; i++) assert.ok(!khac(bo([i])), `mầm ${m}, việc ${i}`); assert.ok(!khac(bo([0, 1, 2])), `mầm ${m}: gộp lại thì khác`); }
      assert.ok(!/undefined|NaN|null/.test(c.loi), c.loi);
    }
  }
});
