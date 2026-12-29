import test from 'node:test'; import assert from 'node:assert/strict';
import { xep } from '../engine/tay-linh.js';
import { chayNam } from '../engine/nguoi.js';
import { thonChi } from '../engine/chi.js';
import { nam } from './nam-mau.mjs';

test('câu về người trong thôn: theo lệ thường thì năm ấy khác thật', () => {
  let da = 0; for (let m = 1; m <= 8 && da < 2; m++) { const n = nam(m), x = thonChi(n), c = x.cau.find((y) => y.loai === 'thon'); if (!c) continue; da++; const v = x.viec[c.i[0]]; assert.notDeepEqual(xep(chayNam({ ...n, cam: [v] }).cuoi), xep(x.goc.cuoi)); } assert.ok(da);
});
