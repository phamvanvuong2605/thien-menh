import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as M from './khe-uoc.js';
import { taoKheUoc, yeuCauDoi, xacNhanBo, ghiTruot, xuatDuLieu, xoaDuLieu } from './khe-uoc.js';

const GIO = 3_600_000;
const NGAY = 24 * GIO;
const T0 = Date.UTC(2027, 0, 4, 14, 0, 0); // một mốc cố định, không đọc đồng hồ máy
const CAU = 'Khi vừa đóng máy tính lúc 17h30, ta sẽ mở sách và đọc đúng 5 trang.';
const doc = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');

test('mô-đun xuất đúng sáu hàm của đề bài, không hơn', () => {
  assert.deepEqual(Object.keys(M).sort(), ['ghiTruot', 'taoKheUoc', 'xacNhanBo', 'xoaDuLieu', 'xuatDuLieu', 'yeuCauDoi'].sort());
  for (const f of Object.values(M)) assert.equal(typeof f, 'function');
});

test('taoKheUoc: có id, cau, taoLuc; trạng thái đang giữ; hạn một tuần; Khoảng Lắng mặc định 6 giờ', () => {
  const ku = taoKheUoc(CAU, T0);
  assert.equal(typeof ku.id, 'string');
  assert.ok(ku.id.length > 3);
  assert.equal(ku.cau, CAU);
  assert.equal(ku.taoLuc, T0);
  assert.equal(ku.trangThai, 'dang-giu');
  assert.equal(ku.hetTuanLuc, T0 + 7 * NGAY);
  assert.equal(ku.khoangLangMs, 6 * GIO);
  assert.equal(ku.khi, 'vừa đóng máy tính lúc 17h30');
  assert.equal(ku.taSe, 'mở sách và đọc đúng 5 trang');
  assert.equal(ku.goiYCau, null, 'chữ "và" đơn lẻ không bị coi là nhồi việc');
  assert.notEqual(taoKheUoc(CAU, T0).id, ku.id, 'hai khế ước cùng lúc vẫn khác id');
});

test('taoKheUoc: chuẩn hóa khoảng trắng, nhận "thì", thiếu dấu phẩy và gõ không dấu', () => {
  assert.equal(taoKheUoc('  Khi   tan ca đêm lúc 6h30,   ta sẽ uống nước rồi chợp mắt  ', T0).cau,
    'Khi tan ca đêm lúc 6h30, ta sẽ uống nước rồi chợp mắt');
  assert.equal(taoKheUoc('Khi ăn tối xong thì ta sẽ đi bộ 10 phút', T0).khi, 'ăn tối xong');
  assert.equal(taoKheUoc('khi mở cửa phòng ta sẽ đặt điện thoại vào hộc', T0).taSe, 'đặt điện thoại vào hộc');
  assert.equal(taoKheUoc('Khi an sang xong, ta se doc 2 trang', T0).taSe, 'doc 2 trang');
  // NFD và NFC cho cùng một câu
  assert.equal(taoKheUoc(CAU.normalize('NFD'), T0).cau, CAU);
});

test('taoKheUoc: từ chối câu sai dạng, rỗng, quá dài và đầu vào sai kiểu', () => {
  assert.throws(() => taoKheUoc('', T0), /trống/);
  assert.throws(() => taoKheUoc('   ', T0), /trống/);
  assert.throws(() => taoKheUoc('Đọc sách mỗi ngày', T0), /Khi…, ta sẽ…/);
  assert.throws(() => taoKheUoc('Ta sẽ đọc sách khi rảnh', T0), /Khi…, ta sẽ…/);
  assert.throws(() => taoKheUoc('Khi ăn, ta sẽ đọc', T0), /ngắn/); // "ăn" dưới 3 ký tự
  assert.throws(() => taoKheUoc('Khi ' + 'a'.repeat(200) + ', ta sẽ đọc', T0), /dài/);
  assert.throws(() => taoKheUoc(42, T0), TypeError);
  assert.throws(() => taoKheUoc(CAU, NaN), TypeError);
  assert.throws(() => taoKheUoc(CAU, '123'), TypeError);
  assert.throws(() => taoKheUoc(CAU, T0, { khoangLangGio: 1 }), RangeError);
});

test('taoKheUoc: góp ý câu chữ (không chặn) khi "khi" mơ hồ hoặc "ta sẽ" ôm nhiều việc', () => {
  const moHo = taoKheUoc('Khi rảnh, ta sẽ đọc 5 trang', T0);
  assert.match(moHo.goiYCau, /dễ trôi/);
  assert.match(moHo.goiYCau, /không phải đánh giá/);
  assert.match(taoKheUoc('Khi nào rảnh, ta sẽ đọc 5 trang', T0).goiYCau, /dễ trôi/);
  assert.match(taoKheUoc('Khi có hứng, ta sẽ đọc 5 trang', T0).goiYCau, /dễ trôi/);
  assert.equal(taoKheUoc('Khi tiễn khách xong, ta sẽ rửa ấm chén', T0).goiYCau, null, '"tiễn" không phải "tiện"');
  const nhoi = taoKheUoc('Khi đặt ấm nước sáng, ta sẽ học 3 chương, làm 20 bài, viết báo cáo, dọn phòng', T0);
  assert.match(nhoi.goiYCau, /nhiều việc/);
});

test('yeuCauDoi đổi cách: áp dụng ngay, thay câu, giữ câu cũ trong lịch sử', () => {
  const ku = taoKheUoc(CAU, T0);
  const r = yeuCauDoi(ku, 'doi-cach', T0 + GIO, { cau: 'Khi vừa đóng máy tính, ta sẽ đọc 1 trang' });
  assert.equal(r.trangThai, 'da-ap-dung');
  assert.equal(r.coHieuLucLuc, T0 + GIO);
  assert.equal(r.ku.cau, 'Khi vừa đóng máy tính, ta sẽ đọc 1 trang');
  assert.equal(r.ku.id, ku.id);
  const muc = r.ku.lichSu.at(-1);
  assert.equal(muc.su, 'doi-cach');
  assert.equal(muc.cauCu, CAU);
  assert.equal(ku.cau, CAU, 'không sửa đối tượng cũ');
});

test('yeuCauDoi: đổi cách/dời lịch không giới hạn số lần, không có lần nào phải chờ', () => {
  let ku = taoKheUoc(CAU, T0);
  for (let i = 0; i < 25; i++) {
    const r = yeuCauDoi(ku, i % 2 ? 'doi-lich' : 'doi-cach', T0 + i * 60_000);
    assert.equal(r.trangThai, 'da-ap-dung');
    assert.equal(r.coHieuLucLuc, T0 + i * 60_000);
    ku = r.ku;
  }
  assert.equal(ku.trangThai, 'dang-giu');
});

test('yeuCauDoi dời lịch: lùi hạn tuần theo ngày, kiểm giới hạn', () => {
  const ku = taoKheUoc(CAU, T0);
  const r = yeuCauDoi(ku, 'doi-lich', T0 + NGAY, { luiNgay: 2 });
  assert.equal(r.trangThai, 'da-ap-dung');
  assert.equal(r.ku.hetTuanLuc, T0 + 9 * NGAY);
  assert.throws(() => yeuCauDoi(ku, 'doi-lich', T0, { luiNgay: 0 }), RangeError);
  assert.throws(() => yeuCauDoi(ku, 'doi-lich', T0, { luiNgay: 30 }), RangeError);
  assert.throws(() => yeuCauDoi(ku, 'doi-cach', T0, { cau: 'đọc sách' }), /Khi…, ta sẽ…/);
});

test('yeuCauDoi: loại lạ và khế ước lạ bị từ chối', () => {
  const ku = taoKheUoc(CAU, T0);
  assert.throws(() => yeuCauDoi(ku, 'xoa', T0), RangeError);
  assert.throws(() => yeuCauDoi({}, 'doi-cach', T0), TypeError);
  assert.throws(() => yeuCauDoi(null, 'doi-cach', T0), TypeError);
});

test('bỏ hẳn: phải chờ Khoảng Lắng 6 giờ; bấm lại không đặt lại đồng hồ', () => {
  const ku = taoKheUoc(CAU, T0);
  const r = yeuCauDoi(ku, 'bo-han', T0 + 8 * GIO);
  assert.equal(r.trangThai, 'cho');
  assert.equal(r.coHieuLucLuc, T0 + 14 * GIO);
  assert.equal(r.ku.trangThai, 'cho-bo');
  assert.equal(r.nhacLai, CAU, 'nhắc lại đúng lời người chơi đã viết');
  const lai = yeuCauDoi(r.ku, 'bo-han', T0 + 10 * GIO);
  assert.equal(lai.trangThai, 'cho');
  assert.equal(lai.coHieuLucLuc, T0 + 14 * GIO);
});

test('bỏ hẳn: Khoảng Lắng theo lựa chọn lúc lập (12 hoặc 18 giờ)', () => {
  const ku = taoKheUoc(CAU, T0, { khoangLangGio: 18 });
  assert.equal(yeuCauDoi(ku, 'bo-han', T0).coHieuLucLuc, T0 + 18 * GIO);
  assert.equal(yeuCauDoi(taoKheUoc(CAU, T0, { khoangLangGio: 12 }), 'bo-han', T0).coHieuLucLuc, T0 + 12 * GIO);
});

test('đang chờ bỏ mà đổi cách hoặc dời lịch thì lời xin bỏ được rút, ngay lập tức', () => {
  const cho = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0).ku;
  for (const loai of ['doi-cach', 'doi-lich']) {
    const r = yeuCauDoi(cho, loai, T0 + GIO);
    assert.equal(r.trangThai, 'da-ap-dung');
    assert.equal(r.ku.trangThai, 'dang-giu');
    assert.equal(r.ku.yeuCauBo, null);
    assert.equal(r.ku.lichSu.at(-1).rutXinBo, true);
    assert.equal(xacNhanBo(r.ku, T0 + 7 * GIO).lyDo, 'chua-xin-bo');
  }
});

test('xacNhanBo: chưa xin, đang lắng, đúng mốc, sau mốc, gọi lại', () => {
  const ku = taoKheUoc(CAU, T0);
  const chuaXin = xacNhanBo(ku, T0 + NGAY);
  assert.deepEqual([chuaXin.ok, chuaXin.lyDo], [false, 'chua-xin-bo']);

  const cho = yeuCauDoi(ku, 'bo-han', T0).ku;
  const som = xacNhanBo(cho, T0 + 6 * GIO - 1);
  assert.equal(som.ok, false);
  assert.equal(som.lyDo, 'dang-khoang-lang');
  assert.equal(som.conLaiMs, 1);
  assert.equal(som.ku.trangThai, 'cho-bo');

  const dung = xacNhanBo(cho, T0 + 6 * GIO);
  assert.equal(dung.ok, true);
  assert.equal(dung.lyDo, 'da-bo');
  assert.equal(dung.ku.trangThai, 'da-bo');
  assert.equal(dung.ku.daBoLuc, T0 + 6 * GIO);
  assert.equal(xacNhanBo(cho, T0 + 3 * NGAY).ok, true, 'quá mốc lâu vẫn xác nhận được, lời xin không hết hạn');

  const lai = xacNhanBo(dung.ku, T0 + 7 * GIO);
  assert.deepEqual([lai.ok, lai.lyDo], [true, 'da-bo-truoc-do']);
  assert.throws(() => yeuCauDoi(dung.ku, 'doi-cach', T0 + 7 * GIO), /đã khép/);
  assert.equal(ghiTruot(dung.ku, T0 + 7 * GIO).goiY, null);
});

test('ghiTruot: lần 1 bình thường hóa, lần 2 im lặng, đúng lần 3 chẩn đoán, sau đó im lặng', () => {
  let ku = taoKheUoc(CAU, T0);
  const goiY = [];
  for (let i = 1; i <= 5; i++) {
    const r = ghiTruot(ku, T0 + i * NGAY);
    goiY.push(r.goiY);
    ku = r.ku;
  }
  assert.match(goiY[0], /không ghi lời trách/);
  assert.equal(goiY[1], null);
  assert.match(goiY[2], /Ba lần/);
  assert.match(goiY[2], /Đổi chữ «khi»/);
  assert.match(goiY[2], /khép trang này lại/, 'lần ba có lối ra, không chỉ có lối tiếp');
  assert.equal(goiY[3], null);
  assert.equal(goiY[4], null);
  assert.equal(ku.truot.tong, 5);
  assert.equal(ku.truot.lanCuoi, T0 + 5 * NGAY);
});

test('ghiTruot: sau khi đổi cách, chuỗi trượt đếm lại từ đầu', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + NGAY).ku;
  ku = ghiTruot(ku, T0 + 2 * NGAY).ku;
  ku = yeuCauDoi(ku, 'doi-cach', T0 + 2 * NGAY + GIO, { cau: 'Khi vừa đóng máy tính, ta sẽ đọc 1 trang' }).ku;
  const r = ghiTruot(ku, T0 + 3 * NGAY);
  assert.match(r.goiY, /không ghi lời trách/, 'câu mới, lần trượt đầu của câu mới');
  assert.equal(r.ku.truot.tong, 3, 'tổng vẫn giữ để người chơi tự xem lại');
  assert.equal(r.ku.truot.keTuLanDoi, 1);
});

test('ghiTruot: quay lại sau từ 7 ngày vắng là trang mới, không kể tội ngày vắng', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + NGAY).ku;
  ku = ghiTruot(ku, T0 + 2 * NGAY).ku;
  const r = ghiTruot(ku, T0 + 9 * NGAY); // đúng 7 ngày sau lần hoạt động cuối
  assert.match(r.goiY, /Ngươi về rồi/);
  assert.match(r.goiY, /không ai đếm những ngày vắng/);
  assert.equal(r.ku.truot.keTuLanDoi, 1, 'không thành "lần trượt thứ ba"');
  const gan = ghiTruot(ku, T0 + 9 * NGAY - 1); // thiếu 1 ms: chưa phải vắng lâu, là lần trượt thứ ba
  assert.match(gan.goiY, /Ba lần/);
});

test('ghiTruot: đang trong Khoảng Lắng thì không gợi ý gì', () => {
  const cho = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0).ku;
  const r = ghiTruot(cho, T0 + GIO);
  assert.equal(r.goiY, null);
  assert.equal(r.ku.truot.tong, 1);
});

test('lời gợi ý không dùng từ xấu hổ, phạt, chuỗi hay so sánh', () => {
  let ku = taoKheUoc(CAU, T0);
  const loi = [];
  for (let i = 1; i <= 3; i++) { const r = ghiTruot(ku, T0 + i * NGAY); loi.push(r.goiY); ku = r.ku; }
  loi.push(ghiTruot(ku, T0 + 20 * NGAY).goiY, taoKheUoc('Khi rảnh, ta sẽ đọc 5 trang', T0).goiYCau);
  const cam = /thất bại|lười|đáng lẽ|phải cố|phạt|chuỗi|mất điểm|người khác|kém|xấu hổ|đáng tiếc|tiếc là/i;
  for (const s of loi.filter(Boolean)) assert.doesNotMatch(s, cam, s);
});

test('không hàm nào sửa khế ước được đưa vào', () => {
  const ku = taoKheUoc(CAU, T0);
  const truoc = JSON.stringify(ku);
  yeuCauDoi(ku, 'doi-cach', T0 + 1, { cau: 'Khi tan ca, ta sẽ đi bộ 10 phút' });
  yeuCauDoi(ku, 'doi-lich', T0 + 1, { luiNgay: 3 });
  const cho = yeuCauDoi(ku, 'bo-han', T0 + 1).ku;
  ghiTruot(ku, T0 + 2);
  xuatDuLieu(ku);
  assert.equal(JSON.stringify(ku), truoc);
  const truocCho = JSON.stringify(cho);
  xacNhanBo(cho, T0 + NGAY);
  assert.equal(JSON.stringify(cho), truocCho);
});

test('xuatDuLieu: JSON thuần, khứ hồi nguyên vẹn, nạp lại dùng tiếp được', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = ghiTruot(ku, T0 + NGAY).ku;
  ku = yeuCauDoi(ku, 'bo-han', T0 + NGAY).ku;
  const du = xuatDuLieu(ku);
  assert.deepEqual(JSON.parse(JSON.stringify(du)), du);
  assert.deepEqual(du, ku);
  assert.notEqual(du, ku, 'bản sao, không phải cùng tham chiếu');
  const nap = JSON.parse(JSON.stringify(du));
  assert.equal(xacNhanBo(nap, T0 + NGAY + 6 * GIO).ok, true);
  assert.equal(xuatDuLieu(null), null);
});

test('dữ liệu tối thiểu: chỉ các trường đã công bố; lịch sử chỉ có loại sự kiện, mốc giờ và câu cũ của chính người chơi', () => {
  let ku = taoKheUoc(CAU, T0);
  ku = yeuCauDoi(ku, 'doi-cach', T0 + 1, { cau: 'Khi tan ca, ta sẽ đi bộ 10 phút' }).ku;
  ku = ghiTruot(ku, T0 + 2).ku;
  assert.deepEqual(Object.keys(xuatDuLieu(ku)).sort(), ['cau', 'daBoLuc', 'goiYCau', 'hetTuanLuc', 'hoatDongCuoi', 'id', 'khi',
    'khoangLangMs', 'lichSu', 'phienBan', 'taSe', 'taoLuc', 'trangThai', 'truot', 'yeuCauBo'].sort());
  const khoaLichSu = new Set(ku.lichSu.flatMap((m) => Object.keys(m)));
  for (const k of khoaLichSu) assert.ok(['su', 'luc', 'cauCu', 'luiNgay', 'rutXinBo'].includes(k), k);
});

test('lịch sử có trần, không phình vô hạn', () => {
  let ku = taoKheUoc(CAU, T0);
  for (let i = 1; i <= 200; i++) ku = ghiTruot(ku, T0 + i * 60_000).ku;
  assert.equal(ku.lichSu.length, 60);
  assert.equal(ku.truot.tong, 200);
});

test('xoaDuLieu: trả null, làm rỗng đối tượng, không phải chờ Khoảng Lắng', () => {
  const cho = yeuCauDoi(taoKheUoc(CAU, T0), 'bo-han', T0).ku;
  assert.equal(xoaDuLieu(cho), null);
  assert.deepEqual(Object.keys(cho), []);
  assert.equal(xoaDuLieu(null), null);
  assert.equal(xoaDuLieu(undefined), null);
});

test('LOI.md: đủ sáu lời theo đúng sáu tình huống, và chứa nguyên văn các gợi ý mô-đun trả về', () => {
  const loiMd = doc('./LOI.md');
  for (const nhan of ['Lập', 'Đổi', 'Xin bỏ', 'Trượt lần đầu', 'Trượt lần ba', 'Quay lại sau một tuần vắng']) {
    assert.match(loiMd, new RegExp('^\\d\\. \\*\\*' + nhan + '\\*\\*', 'm'), nhan);
  }
  assert.equal((loiMd.match(/^\d\. \*\*/gm) || []).length, 6);
  let ku = taoKheUoc(CAU, T0);
  const goiY = [];
  for (let i = 1; i <= 3; i++) { const r = ghiTruot(ku, T0 + i * NGAY); goiY.push(r.goiY); ku = r.ku; }
  goiY.push(ghiTruot(ku, T0 + 20 * NGAY).goiY);
  for (const s of goiY.filter(Boolean)) assert.ok(loiMd.includes(s), 'LOI.md thiếu: ' + s);
});

test('DESIGN.md không quá 900 chữ', () => {
  const md = doc('./DESIGN.md');
  const chu = md.split(/\s+/).filter(Boolean).length; // như wc -w, đếm cả ký hiệu bảng
  assert.ok(chu <= 900, `DESIGN.md có ${chu} chữ`);
});
