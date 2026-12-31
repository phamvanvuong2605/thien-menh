import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as M from './khe-uoc.js';
import { taoKheUoc, yeuCauDoi, xacNhanBo, ghiTruot, xuatDuLieu, xoaDuLieu } from './khe-uoc.js';

const GIO = 3600 * 1000;
const NGAY = 24 * GIO;
const T0 = Date.UTC(2027, 0, 4, 1, 0, 0); // 08:00 giờ VN, thứ Hai
const CAU = 'Khi vừa đóng máy tính lúc 17h30, ta sẽ mở sách và đọc đúng 5 phút.';

const sauDeep = (o) => JSON.parse(JSON.stringify(o));

test('mô-đun xuất đúng 6 hàm, không hơn', () => {
  assert.deepEqual(Object.keys(M).sort(), ['ghiTruot', 'taoKheUoc', 'xacNhanBo', 'xoaDuLieu', 'xuatDuLieu', 'yeuCauDoi']);
  for (const f of Object.values(M)) assert.equal(typeof f, 'function');
});

test('mã nguồn không dùng DOM, mạng, đồng hồ hệ thống hay ngẫu nhiên', () => {
  const src = readFileSync(new URL('./khe-uoc.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  for (const cam of ['document', 'window', 'fetch(', 'XMLHttpRequest', 'localStorage', 'Date.now', 'new Date', 'Math.random', 'import ']) {
    assert.ok(!src.includes(cam), `không được chứa ${cam}`);
  }
});

test('taoKheUoc: có id, cau, taoLuc và tách đúng hai vế', () => {
  const ku = taoKheUoc(CAU, T0);
  assert.equal(typeof ku.id, 'string');
  assert.ok(ku.id.length > 4);
  assert.equal(ku.cau, CAU);
  assert.equal(ku.taoLuc, T0);
  assert.equal(ku.khi, 'vừa đóng máy tính lúc 17h30');
  assert.equal(ku.taSe, 'mở sách và đọc đúng 5 phút');
  assert.equal(ku.trangThai, 'hieu-luc');
  assert.equal(ku.goiYLap, null, 'dấu hẹn cụ thể thì không gợi ý');
  assert.equal(ku.tuanKetThucLuc, T0 + 7 * NGAY);
});

test('taoKheUoc: xác định (cùng đầu vào → cùng id), khác câu → khác id', () => {
  assert.equal(taoKheUoc(CAU, T0).id, taoKheUoc(CAU, T0).id);
  assert.notEqual(taoKheUoc(CAU, T0).id, taoKheUoc('Khi tan ca đêm lúc 6h30, ta sẽ uống nước rồi đi ngủ.', T0).id);
});

test('taoKheUoc: chấp nhận biến thể chữ hoa, khoảng trắng thừa, "thì", Unicode tổ hợp', () => {
  const ku = taoKheUoc('  KHI   ngồi vào bàn học ,  thì ta sẽ   mở vở toán  ', T0);
  assert.equal(ku.khi, 'ngồi vào bàn học');
  assert.equal(ku.taSe, 'mở vở toán');
  const nfd = 'Khi vừa ăn tối xong, ta sẽ rửa bát ngay.'.normalize('NFD');
  assert.equal(taoKheUoc(nfd, T0).taSe, 'rửa bát ngay');
});

test('taoKheUoc: vế "Khi" có dấu phẩy bên trong vẫn tách đúng', () => {
  const ku = taoKheUoc('Khi ăn sáng xong, cất bát rồi, ta sẽ đi bộ mười phút', T0);
  assert.equal(ku.khi, 'ăn sáng xong, cất bát rồi');
  assert.equal(ku.taSe, 'đi bộ mười phút');
});

test('taoKheUoc: từ chối câu sai khuôn hoặc vế quá ngắn/dài, với mã lỗi rõ', () => {
  assert.throws(() => taoKheUoc('Ta sẽ đọc sách mỗi ngày', T0), { ma: 'sai-khuon' });
  assert.throws(() => taoKheUoc('Khi rảnh ta sẽ đọc', T0), { ma: 'sai-khuon' });
  assert.throws(() => taoKheUoc('Khi a, ta sẽ đọc sách', T0), { ma: 've-qua-ngan' });
  assert.throws(() => taoKheUoc(`Khi ${'x'.repeat(161)}, ta sẽ đọc`, T0), { ma: 've-qua-dai' });
  assert.throws(() => taoKheUoc(42, T0), { ma: 'cau-khong-hop-le' });
  assert.throws(() => taoKheUoc(CAU, NaN), TypeError);
  assert.throws(() => taoKheUoc(CAU, -1), TypeError);
});

test('taoKheUoc: đúng 160 ký tự mỗi vế vẫn hợp lệ (trần schema)', () => {
  const ku = taoKheUoc(`Khi ${'á'.repeat(160)}, ta sẽ ${'ọ'.repeat(160)}`, T0);
  assert.equal([...ku.khi].length, 160);
});

test('taoKheUoc: dấu hẹn mơ hồ vẫn lập được (tự nguyện) nhưng có gợi ý', () => {
  for (const c of ['Khi rảnh, ta sẽ đọc sách', 'Khi có thời gian, ta sẽ tập thể dục', 'khi nào rảnh thì, ta sẽ học bài', 'Khi có hứng, ta sẽ viết']) {
    const ku = taoKheUoc(c, T0);
    assert.equal(typeof ku.goiYLap, 'string', c);
  }
  assert.equal(taoKheUoc('Khi rảnh tay sau bữa trưa, ta sẽ đọc 5 trang', T0).goiYLap, null, 'có điểm neo thì không phải mơ hồ');
});

test('Khoảng Lắng: mặc định 6h; tự chọn lúc lập bị kẹp trong 6–18h', () => {
  assert.equal(taoKheUoc(CAU, T0).khoangLangMs, 6 * GIO);
  assert.equal(taoKheUoc(CAU, T0, { khoangLangGio: 12 }).khoangLangMs, 12 * GIO);
  assert.equal(taoKheUoc(CAU, T0, { khoangLangGio: 1 }).khoangLangMs, 6 * GIO);
  assert.equal(taoKheUoc(CAU, T0, { khoangLangGio: 99 }).khoangLangMs, 18 * GIO);
  assert.equal(taoKheUoc(CAU, T0, { khoangLangGio: 'abc' }).khoangLangMs, 6 * GIO);
});

test('đổi cách và đổi lịch: áp dụng NGAY, không bao giờ chờ', () => {
  const ku = taoKheUoc(CAU, T0);
  for (const loai of ['doi-cach', 'doi-lich']) {
    const r = yeuCauDoi(ku, loai, T0 + 1000);
    assert.equal(r.trangThai, 'da-ap-dung');
    assert.equal(r.coHieuLucLuc, T0 + 1000);
    assert.equal(r.ku.trangThai, 'hieu-luc');
  }
});

test('đổi cách với câu mới: thay câu, đếm trượt về 0; câu mới sai khuôn thì ném lỗi', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + GIO).ku;
  ku = ghiTruot(ku, T0 + 2 * GIO).ku;
  assert.equal(ku.demTruot, 2);
  const r = yeuCauDoi(ku, 'doi-cach', T0 + 3 * GIO, { cauMoi: 'Khi vừa đóng máy tính lúc 17h30, ta sẽ đọc đúng 1 trang' });
  assert.equal(r.ku.taSe, 'đọc đúng 1 trang');
  assert.equal(r.ku.demTruot, 0);
  assert.equal(r.ku.id, ku.id, 'vẫn là cùng một khế ước');
  assert.throws(() => yeuCauDoi(ku, 'doi-lich', T0, { cauMoi: 'mai làm' }), { ma: 'sai-khuon' });
});

test('bỏ hẳn: vào trạng thái chờ, có hiệu lực sau đúng Khoảng Lắng', () => {
  const ku = taoKheUoc(CAU, T0);
  const r = yeuCauDoi(ku, 'bo-han', T0 + GIO);
  assert.equal(r.trangThai, 'cho');
  assert.equal(r.coHieuLucLuc, T0 + GIO + 6 * GIO);
  assert.equal(r.ku.trangThai, 'dang-lang');
  const r12 = yeuCauDoi(taoKheUoc(CAU, T0, { khoangLangGio: 12 }), 'bo-han', T0);
  assert.equal(r12.coHieuLucLuc, T0 + 12 * GIO);
});

test('xacNhanBo: từ chối trước hạn, chấp nhận đúng tại hạn, giữ lại lịch sử', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + GIO).ku;
  const { ku: cho, coHieuLucLuc } = yeuCauDoi(ku, 'bo-han', T0 + 2 * GIO);

  const som = xacNhanBo(cho, coHieuLucLuc - 1);
  assert.equal(som.ok, false);
  assert.equal(som.lyDo, 'chua-het-khoang-lang');
  assert.equal(som.ku.trangThai, 'dang-lang');

  const dung = xacNhanBo(cho, coHieuLucLuc);
  assert.equal(dung.ok, true);
  assert.equal(dung.lyDo, 'da-bo');
  assert.equal(dung.ku.trangThai, 'da-bo');
  assert.deepEqual(dung.ku.nhatKy.map((e) => e.loai), ['lap', 'truot', 'xin-bo', 'bo-han'], 'không xoá thành quả/lịch sử cũ');
  assert.equal(dung.ku.cau, CAU);

  const lai = xacNhanBo(dung.ku, coHieuLucLuc + NGAY);
  assert.equal(lai.ok, true);
  assert.equal(lai.lyDo, 'da-bo-truoc-do');
});

test('xacNhanBo: không có yêu cầu bỏ → không bỏ; null → lý do rõ', () => {
  const ku = taoKheUoc(CAU, T0);
  assert.deepEqual(xacNhanBo(ku, T0 + 30 * NGAY), { ok: false, lyDo: 'chua-xin-bo', ku });
  assert.deepEqual(xacNhanBo(null, T0), { ok: false, lyDo: 'khong-co-khe-uoc', ku: null });
});

test('bấm "bỏ hẳn" lần nữa khi đang lặng không khởi động lại đồng hồ', () => {
  const { ku: cho, coHieuLucLuc } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0);
  const lai = yeuCauDoi(cho, 'bo-han', T0 + 5 * GIO);
  assert.equal(lai.trangThai, 'cho');
  assert.equal(lai.coHieuLucLuc, coHieuLucLuc);
});

test('đang Khoảng Lắng vẫn đổi cách/đổi lịch được ngay — và việc đó rút yêu cầu bỏ', () => {
  const { ku: cho } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0);
  const r = yeuCauDoi(cho, 'doi-lich', T0 + 10 * 60 * 1000, { cauMoi: 'Khi ăn trưa xong, ta sẽ mở sách và đọc 5 phút' });
  assert.equal(r.trangThai, 'da-ap-dung');
  assert.equal(r.ku.trangThai, 'hieu-luc');
  assert.equal(r.ku.yeuCauBo, null);
  assert.equal(xacNhanBo(r.ku, T0 + 30 * NGAY).lyDo, 'chua-xin-bo');
  assert.ok(r.ku.nhatKy.some((e) => e.loai === 'rut-xin-bo'));
});

test('đang Khoảng Lắng: trượt không bị đếm, không bị nhắc (không áp lực)', () => {
  const { ku: cho } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0);
  const r = ghiTruot(cho, T0 + GIO);
  assert.equal(r.goiY, null);
  assert.equal(r.ku.demTruot, 0);
});

test('xoá dữ liệu luôn có hiệu lực ngay, kể cả khi đang Khoảng Lắng', () => {
  const { ku: cho } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0);
  assert.equal(xoaDuLieu(cho), null);
  assert.equal(xoaDuLieu(null), null);
});

test('ghiTruot: lần 1 có lời đỡ, lần 2 im lặng, lần 3 gợi đổi cách, lần 4–5 im, lần 6 gợi lại', () => {
  let ku = taoKheUoc(CAU, T0);
  const goiY = [];
  for (let i = 1; i <= 6; i++) {
    const r = ghiTruot(ku, T0 + i * NGAY * 0.5);
    ku = r.ku;
    goiY.push(r.goiY);
  }
  assert.equal(typeof goiY[0], 'string');
  assert.equal(goiY[1], null);
  assert.equal(typeof goiY[2], 'string');
  assert.notEqual(goiY[0], goiY[2]);
  assert.equal(goiY[3], null);
  assert.equal(goiY[4], null);
  assert.equal(goiY[5], goiY[2]);
  assert.equal(ku.demTruot, 6);
  assert.ok(!/bỏ hẳn|từ bỏ/i.test(goiY[2]), 'gợi ý không bao giờ là bỏ cuộc');
});

test('ghiTruot: bấm lặp trong 60 giây chỉ tính một lần', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + GIO).ku;
  const r = ghiTruot(ku, T0 + GIO + 30 * 1000);
  assert.equal(r.ku.demTruot, 1);
  assert.equal(r.goiY, null);
});

test('ghiTruot: quay lại sau ≥ 7 ngày vắng → lời chào lại, đếm trượt mở trang mới', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + GIO).ku;
  ku = ghiTruot(ku, T0 + 2 * GIO).ku;
  const r = ghiTruot(ku, T0 + 2 * GIO + 7 * NGAY);
  assert.equal(typeof r.goiY, 'string');
  assert.match(r.goiY, /tuần mới/);
  assert.equal(r.ku.demTruot, 0);
  // lần trượt sau đó được đối xử như lần đầu, không cộng dồn thành "lần ba"
  const sau = ghiTruot(r.ku, T0 + 3 * GIO + 7 * NGAY);
  assert.equal(sau.ku.demTruot, 1);
  assert.notEqual(sau.goiY, null);
});

test('đồng hồ lùi không làm rút ngắn Khoảng Lắng và không làm hỏng mốc', () => {
  const { ku: cho, coHieuLucLuc } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0 + 3 * GIO);
  const r = xacNhanBo(cho, T0); // đồng hồ máy lùi 3h
  assert.equal(r.ok, false);
  const t = ghiTruot(taoKheUoc(CAU, T0 + NGAY), T0); // lùi trước cả lúc lập
  assert.equal(t.ku.mocCuoi, T0 + NGAY);
  assert.ok(coHieuLucLuc > T0);
});

test('khế ước đã bỏ: ghi trượt không nhắc; yêu cầu đổi không hồi sinh ngầm', () => {
  const { ku: cho, coHieuLucLuc } = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0);
  const bo = xacNhanBo(cho, coHieuLucLuc).ku;
  assert.equal(ghiTruot(bo, coHieuLucLuc + GIO).goiY, null);
  const r = yeuCauDoi(bo, 'doi-cach', coHieuLucLuc + GIO);
  assert.equal(r.ku.trangThai, 'da-bo');
  assert.equal(r.coHieuLucLuc, null);
});

test('loại đổi không hợp lệ hoặc khế ước rác → ném lỗi', () => {
  const ku = taoKheUoc(CAU, T0);
  assert.throws(() => yeuCauDoi(ku, 'xoa', T0), { ma: 'loai-khong-hop-le' });
  assert.throws(() => yeuCauDoi({}, 'doi-cach', T0), TypeError);
  assert.throws(() => ghiTruot(ku, 'hôm nay'), TypeError);
});

test('mọi hàm là thuần: không sửa đối tượng đầu vào', () => {
  const ku = taoKheUoc(CAU, T0);
  const goc = sauDeep(ku);
  yeuCauDoi(ku, 'bo-han', T0 + 1);
  yeuCauDoi(ku, 'doi-cach', T0 + 1, { cauMoi: 'Khi ăn trưa xong, ta sẽ đọc 1 trang' });
  ghiTruot(ku, T0 + 1);
  xacNhanBo(ku, T0 + 1);
  xuatDuLieu(ku);
  xoaDuLieu(ku);
  assert.deepEqual(ku, goc);
});

test('xuatDuLieu: JSON thuần, bản sao sâu, khứ hồi không mất gì và dùng tiếp được', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + GIO).ku;
  ku = yeuCauDoi(ku, 'bo-han', T0 + 2 * GIO).ku;
  const xuat = xuatDuLieu(ku);
  assert.deepEqual(JSON.parse(JSON.stringify(xuat)), xuat);
  assert.deepEqual(xuat, ku);
  assert.notEqual(xuat, ku);
  assert.notEqual(xuat.nhatKy, ku.nhatKy);
  assert.equal(xuat.phienBan, 1);
  const nap = JSON.parse(JSON.stringify(xuat));
  assert.equal(xacNhanBo(nap, T0 + 8 * GIO).ok, true, 'bản đã xuất nạp lại vẫn hoạt động');
  assert.equal(xuatDuLieu(null), null);
});

test('dữ liệu tối thiểu: nhật ký chỉ có loại + thời điểm, và bị giới hạn 100 mục', () => {
  let ku = taoKheUoc(CAU, T0);
  for (let i = 1; i <= 150; i++) ku = ghiTruot(ku, T0 + i * 2 * GIO).ku;
  assert.equal(ku.nhatKy.length, 100);
  for (const e of ku.nhatKy) assert.deepEqual(Object.keys(e).sort(), ['loai', 'luc']);
});

test('ngôn từ trong mã: không có từ hạ nhục hay thuật ngữ học thuật lộ ra người chơi', () => {
  let ku = taoKheUoc('Khi rảnh, ta sẽ đọc sách', T0);
  const loi = [ku.goiYLap];
  for (let i = 1; i <= 3; i++) { const r = ghiTruot(ku, T0 + i * GIO); ku = r.ku; loi.push(r.goiY); }
  loi.push(ghiTruot(ku, T0 + 20 * NGAY).goiY);
  const cam = /lười|kém cỏi|thất bại|yếu đuối|xấu hổ|vô dụng|ý định thực thi|implementation|tâm lý học|akrasia|kỷ luật kém/i;
  for (const l of loi.filter(Boolean)) assert.ok(!cam.test(l), l);
});

test('LOI.md khớp nguyên văn các lời mà mô-đun trả về', () => {
  const src = readFileSync(new URL('./khe-uoc.js', import.meta.url), 'utf8');
  const khoi = src.slice(src.indexOf('const LOI = Object.freeze({'), src.indexOf('});', src.indexOf('const LOI')));
  const chuoi = [...khoi.matchAll(/^\s+(\w+): '([^']+)',$/gm)].map((m) => m[2]);
  assert.equal(chuoi.length, 4);
  const md = readFileSync(new URL('./LOI.md', import.meta.url), 'utf8');
  for (const c of chuoi) assert.ok(md.includes(c), `LOI.md thiếu: ${c}`);
});
