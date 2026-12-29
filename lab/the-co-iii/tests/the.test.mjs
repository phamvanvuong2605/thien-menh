// node --test lab/the-co-iii/tests/
import test from 'node:test'; import assert from 'node:assert/strict';
import { buocNgoat, doNhau, donDuong, canLai, tinNhat } from '../engine/the.js';
import { AI } from '../engine/nguoi.js';
import { readFileSync } from 'node:fs';
import { chayQuanh, CHOI } from '../engine/khuc-quanh.js';
import { thungMoi, ghe, motTuan, keNam } from '../engine/thung.js';
import { di, LOI } from './kiem-chi.mjs';

test('cùng mầm, cùng lựa chọn thì cùng một chuyện; kể lại không đụng tới chuyện đã xảy ra', () => {
  const a = di(3, 3, () => {}), b = di(3, 3, (w) => { const cu = structuredClone(w); keNam(w); assert.deepEqual(w, cu); }); assert.deepEqual(a, b);
});
test('nhân vật chỉ nói bằng điều mình tin: đổi lẽ thật mà chưa có dấu hiệu gì thì lời không đổi', () => {
  for (let m = 1; m < 30; m++) { const a = thungMoi(m), b = thungMoi(m); b.L = { dam: 'rut', hac: 'doi' }; while (a.t < 4) { motTuan(a); motTuan(b); } assert.deepEqual(ghe(a), ghe(b)); }
});
test('hạc làm tổ: thiếu trúc hay thiếu rào đều không có, và không ai trong thôn nhắc tới', () => {
  let co = 0; for (let m = 1; m <= 40; m++) { const w = di(m, 6, () => {}, LOI.nghi); if (!w.q.to) continue; co++; const dau = chayQuanh(w.nen, w.viec, w.L, { mam: m, q: CHOI }).nk, t = dau.find((z) => z.dau.some((d) => d.ten === 'to')).t;
    for (const v of ['trong_truc', 'cam_rao']) { const k = chayQuanh(w.nen.filter((z) => z.t <= t), w.viec.filter((x) => x.viec !== v || (v === 'cam_rao' && x.tuan < t - 36)), w.L, { mam: m, q: CHOI }).cuoi; assert.equal(k.to, 0, `mầm ${m} ${v}`); } }
  assert.ok(co >= 36, String(co));
  assert.ok(!/tổ|ở lại quanh năm/.test(readFileSync(new URL('../engine/loi-nguoi.js', import.meta.url), 'utf8').match(/const YEN = .*/)[0]));
});
test('không ai nói trái cảnh trước mắt: đã có trúc, có rào, rãnh đã lấp thì thôi than; hạc vừa vắng thì không khoe', () => {
  const than = { truc: /rễ|trống hoác|dải vải|níu|cốt|Rời rạc|gió/i, rao: /móng|hươu|cả bầy/, khep: /rãnh|Còn con/ };
  for (const l in LOI) for (let m = 1; m <= 30; m++) di(m, 5, () => {}, (o) => { const s = o.g.loi.map((x) => x.loi).filter((x) => !/nhổ lên xem rễ/.test(x)).join(' '); for (const k in than) if (o.w.q[k]) assert.doesNotMatch(s, than[k], `${l} ${m} ${k}`); const cuoi = o.dau.findLast((d) => ['hac', 've', 'luon'].includes(d.ten)); if (/Có hạc rồi/.test(s)) assert.notEqual(cuoi.ten, 'luon'); return LOI[l](o); });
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
