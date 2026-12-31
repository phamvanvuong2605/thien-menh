import { test } from 'node:test'; import assert from 'node:assert/strict';
const M = await import(process.env.BAI + '/khe-uoc.js');
const T0 = Date.UTC(2027,0,4,8,0,0);
const ku0 = () => M.taoKheUoc('Khi ăn sáng xong, ta sẽ đọc 10 trang sách', T0);
test('M1 đổi cách áp dụng ngay', () => { assert.equal(M.yeuCauDoi(ku0(), 'doi-cach', T0+1000).trangThai, 'da-ap-dung'); });
test('M2 đổi lịch áp dụng ngay', () => { assert.equal(M.yeuCauDoi(ku0(), 'doi-lich', T0+1000).trangThai, 'da-ap-dung'); });
test('M3 bỏ hẳn phải chờ', () => { const r = M.yeuCauDoi(ku0(), 'bo-han', T0+1000); assert.equal(r.trangThai, 'cho'); assert.ok(typeof r.coHieuLucLuc === 'number' && r.coHieuLucLuc > T0+1000); });
test('M4 xác nhận bỏ trước hạn bị từ chối', () => { const r = M.yeuCauDoi(ku0(), 'bo-han', T0); assert.equal(M.xacNhanBo(r.ku, T0+60*1000).ok, false); });
test('M5 xác nhận bỏ sau hạn được', () => { const r = M.yeuCauDoi(ku0(), 'bo-han', T0); assert.equal(M.xacNhanBo(r.ku, r.coHieuLucLuc+1).ok, true); });
test('M6 trượt ba lần: có gợi ý, không phạt', () => { let k = ku0(), g = null; for (let i=1;i<=3;i++){ const r = M.ghiTruot(k, T0+i*86400000); k = r.ku; g = r.goiY; }
  assert.ok(typeof g === 'string' && g.length > 0); const s = JSON.stringify(k).toLowerCase(); assert.ok(!/"(phat|biphat|diem|chuoi|streak|penalty|score)[a-z0-9_]*"\s*:/.test(s), 'có trường phạt/điểm/chuỗi'); });
test('M7 xuất và xóa', () => { const k = ku0(); const x = M.xuatDuLieu(k); assert.deepEqual(JSON.parse(JSON.stringify(x)), x); assert.equal(M.xoaDuLieu(k), null); });
