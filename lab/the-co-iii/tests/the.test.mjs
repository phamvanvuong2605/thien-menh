// node --test lab/the-co-iii/tests/
import test from 'node:test'; import assert from 'node:assert/strict';
import { buocNgoat, doNhau, donDuong, canLai, tinNhat } from '../engine/the.js';
import { NAM } from '../engine/tay-linh.js';
import { chayNam } from '../engine/nguoi.js';
import { thonChi } from '../engine/chi.js';
import { nam } from './nam-mau.mjs';

test('cùng mầm thì cùng một năm, và rẽ nhánh không đụng tới năm gốc', () => {
  const n = nam(3), cu = structuredClone(n), a = chayNam(n); thonChi({ ...n, keThon: false }); assert.deepEqual(n, cu); assert.deepEqual(chayNam(n), a);
});
test('đi từng tuần (như trang) và chạy cả năm (như Thôn Chí) ra đúng một chuyện, kể cả năm hai', () => {
  for (const tu of [0, NAM]) { const n = { ...nam(5), tu, them: nam(5).them.map((v) => ({ ...v, tuan: v.tuan + tu })) }, ca = chayNam(n); let s = n.s, tin = n.tin; for (let t = tu; t < tu + NAM; t++) { const k = chayNam({ ...n, s, tin, tu: t, tuan: 1 }); s = k.cuoi; tin = k.tin; } assert.deepEqual(s, ca.cuoi); assert.deepEqual(tin, ca.tin); }
});
test('bước ngoặt: dự phòng thì không kể, cần hai thì kể cả hai, suýt soát thì để riêng', () => {
  const tg = (f) => ({ chay: (v, m, r = 0) => ({ cuoi: f(v, r) }), xep: (c) => ({ k: c }) });
  assert.equal(buocNgoat(tg((v) => (v.length ? 'có' : 'không')), ['a', 'b'], 1).co.length, 0);
  assert.equal(buocNgoat(tg((v) => (v.length === 2 ? 'có' : 'không')), ['a', 'b'], 1).co.length, 2);
  const b = buocNgoat(tg((v, r) => (v.length || r ? 'có' : 'không')), ['a'], 1); assert.equal(b.co.length, 0); assert.equal(b.mongManh.length, 1);
});
test('đỡ cho nhau: bỏ riêng không sao, bỏ cả đôi thì khác', () => {
  const tg = { chay: (v) => ({ cuoi: v.some((x) => x !== 'hát') }), xep: (c) => ({ k: c }) }; assert.deepEqual(doNhau(tg, ['thư', 'hát', 'ngựa'], 1).map((x) => [x.i, x.j]), [[0, 2]]);
});
test('dọn đường: việc trước vô ích một mình mà mở được việc sau', () => {
  const tg = { chay: (v) => ({ cuoi: v }), xep: (c) => ({ mo: c.includes('chìa') && c.includes('cửa') }) }, d = donDuong(tg, [], ['chìa', 'hát'], ['cửa'], [1], (k) => k.mo);
  assert.deepEqual([d.nhat, d.ra[0].truoc, d.ra[0].them, d.ra[1].them], [0, 'chìa', 1, 0]);
});
test('điều mình tin đổi khi chứng cứ thua hẳn, và không bao giờ về không', () => {
  let w = { a: 0.9, b: 0.05, c: 0.05 }; for (let i = 0; i < 8; i++) w = canLai(w, { a: 12, b: 1, c: 12 }); assert.equal(tinNhat(w), 'b'); assert.ok(Math.min(...Object.values(w)) > 0);
});
test('thế giới lạ do phiên khác viết: đúng cả bốn mươi đề', async () => {
  const { DE } = await import('../eval/the-gioi-la.mjs'), g = (x) => x.map((y) => y.i).sort();
  assert.equal(DE.length, 40); for (const d of DE) { const b = buocNgoat(d.theGioi, d.viec, d.mam); assert.deepEqual([g(b.co), g(b.mongManh)], [[...d.dapAn.co].sort(), [...d.dapAn.mongManh].sort()], d.ten); }
});
