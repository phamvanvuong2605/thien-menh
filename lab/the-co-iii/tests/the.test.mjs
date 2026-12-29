// node --test lab/the-co-iii/tests/
import test from 'node:test'; import assert from 'node:assert/strict';
import { buocNgoat, doNhau, donDuong, canLai, tinNhat } from '../engine/the.js';
import { AI } from '../engine/nguoi.js';
import { thungMoi, coNho, motTuan, keNam } from '../engine/thung.js';
import { di } from './kiem-chi.mjs';

test('cùng mầm, cùng lựa chọn thì cùng một chuyện; kể lại không đụng tới chuyện đã xảy ra', () => {
  const a = di(3, 3, () => {}), b = di(3, 3, (w) => { const cu = structuredClone(w); keNam(w); assert.deepEqual(w, cu); }); assert.deepEqual(a, b);
});
test('nhân vật chỉ nghĩ bằng điều mình tin: đổi lẽ thật mà chưa có dấu hiệu gì thì lời nhờ không đổi', () => {
  for (let m = 1; m < 30; m++) { const a = thungMoi(m), b = thungMoi(m); b.L = { dam: 'rut', hac: 'doi' }; while (a.t < 4) { motTuan(a); motTuan(b); } assert.deepEqual(coNho(a), coNho(b)); }
});
test('ba người mở đầu bằng ba lẽ khác nhau ở cả hai câu hỏi', () => {
  for (let m = 1; m < 200; m++) for (const h of ['dam', 'hac']) assert.equal(new Set(AI.map((a) => tinNhat(thungMoi(m).tin[a][h]))).size, 3);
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
