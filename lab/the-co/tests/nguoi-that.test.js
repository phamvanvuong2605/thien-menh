import { test } from 'node:test';
import assert from 'node:assert/strict';
import { docDong, docTep, tong, chinh, tiLe, chenh, inRa } from '../nguoi-that/cham.mjs';
const dong = (ma, o = {}) => { const x = { goi: 1 + (ma % 2), ngu: 30, bd1: 3, bd2: 3, viec: 'cu', tin1: 6, tin2: 6, moi: 0, nam: 'doi:0,cua:1,san:2,lan:0,chac:0', khac: 0, sot: 0, cam: 'nhu', phut: 5, ...o }; return `TCN1 ma=${ma} ${Object.entries(x).map(([k, v]) => `${k}=${v}`).join(' ')}`; };
const MOI = { nam: 'doi:3,cua:1,san:2,lan:0,chac:0', khac: 1 }, nhom = (n, x) => tong(docTep(Array.from({ length: n }, (_, i) => dong(i + 1, i < x ? MOI : {})).join('\n')));
test('đọc dòng lẫn trong tin nhắn, bỏ dòng lạ, báo dòng hỏng, giữ dòng đầu khi gửi trùng', () => {
  const d = docTep(`Chào anh\n[09:14] Lan: ${dong(7)} nhé\n${dong(7, { goi: 1 })}\nTCN1 ma=8 goi=9 bd1=1\nTCN2 ma=7 viec=xong that=anh nga=doi cam=ro`);
  assert.equal(d.m1.length, 1); assert.equal(d.m1[0].goi, 2); assert.deepEqual(d.trung, ['1-7']); assert.equal(d.loi.length, 1); assert.equal(d.m2[0].that, 'anh');
  assert.equal(docDong('không phải'), null); assert.throws(() => docDong(dong(3, { nam: 'doi:9' })), /nam/);
});
test('chỉ tính là chính khi vừa chưa nghĩ tới vừa buộc làm khác', () => {
  assert.ok(chinh(docDong(dong(1, MOI)))); assert.ok(!chinh(docDong(dong(1, { ...MOI, khac: 0 })))); assert.ok(!chinh(docDong(dong(1, { khac: 1 }))));
});
test('ngưỡng đã khóa: 4 thì dừng, 5 tới 11 thì sửa, 12 thì làm bản lớn, thiếu người thì chưa phán', () => {
  assert.deepEqual([nhom(32, 4), nhom(32, 5), nhom(32, 11), nhom(32, 12), nhom(31, 20)].map((t) => t.phan), ['dừng', 'sửa rồi thử lại', 'sửa rồi thử lại', 'làm bản lớn', 'chưa đủ người']);
});
test('khoảng tin cậy khớp số đã biết', () => {
  const r = tiLe(12, 32).map((x) => +x.toFixed(2)); assert.deepEqual(r, [0.38, 0.23, 0.55]);   // Wilson, đối chiếu bản tính độc lập bằng Python
  const c = chenh(56, 70, 48, 80); assert.deepEqual(c.map((x) => +x.toFixed(4)), [0.2, 0.0524, 0.3339]);  // ví dụ trong Newcombe 1998
  assert.match(inRa(nhom(32, 12)), /LÀM BẢN LỚN/); assert.match(inRa(tong(docTep(''))), /CHƯA ĐỦ/);
});
