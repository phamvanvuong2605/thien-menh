// Khế Ước Tuần — nguyên mẫu độc lập (ES module thuần, không DOM, không mạng).
// Mọi hàm đều thuần: không sửa đối tượng đầu vào, cùng đầu vào → cùng đầu ra.
// Thời gian luôn do bên gọi truyền vào (nowMs, mili-giây epoch).

const GIO = 3600 * 1000;
const NGAY = 24 * GIO;

const PHIEN_BAN_DU_LIEU = 1;
const KHOANG_LANG_MAC_DINH_GIO = 6;   // [Tham số tạm] D-17: 6h
const KHOANG_LANG_TOI_THIEU_GIO = 6;  // người chơi tự chọn 6–18h LÚC LẬP, không phải lúc muốn bỏ
const KHOANG_LANG_TOI_DA_GIO = 18;
const DO_DAI_TUAN_MS = 7 * NGAY;
const VANG_LAU_MS = 7 * NGAY;         // vắng ≥ 7 ngày = quay lại, không tính là trượt
const CHONG_BAM_LAP_MS = 60 * 1000;   // bấm "trượt" hai lần trong 60s chỉ tính một
const CHU_KY_GOI_Y_DOI_CACH = 3;      // lần trượt thứ 3, 6, 9… mới gợi đổi cách
const TRAN_NHAT_KY = 100;
const TRAN_MOI_VE = 160;              // khớp trần 160 ký tự/trường của validTuHanh()
const SAN_MOI_VE = 3;

const LOAI_DOI = new Set(['doi-cach', 'doi-lich', 'bo-han']);

// Lời gợi (đồng bộ với LOI.md). Không thuật ngữ tâm lý học, không lời hạ nhục.
const LOI = Object.freeze({
  dauHenMoHo: 'Chữ "lúc rảnh" dễ trôi qua lắm. Thử gắn vào một việc chắc chắn có trong ngày — vừa ăn tối xong, vừa ngồi vào bàn — dấu hẹn sẽ tự gọi ngươi.',
  truotLanDau: 'Một nhịp lỡ không làm mất con đường. Lời hẹn vẫn còn nguyên; lần tới gặp dấu hẹn, cứ nhấc tay một nhịp nhỏ là đủ.',
  truotLanBa: 'Ba lần dấu hẹn qua mà tay chưa kịp nhấc — có lẽ cách làm chưa vừa với ngươi, chứ không phải ngươi chưa đủ. Muốn thu bước đầu nhỏ lại, hay đổi sang một dấu hẹn khác? Giữ hay đổi, quyền vẫn ở ngươi.',
  quayLai: 'Bảy ngày vắng, lời hẹn vẫn nằm đây chờ, không hề hao. Coi như hôm nay là một tuần mới — giữ câu cũ, hay viết lại cho vừa với lúc này?',
});

// ——— tiện ích nội bộ ———

function kiemThoiGian(nowMs) {
  if (typeof nowMs !== 'number' || !Number.isFinite(nowMs) || nowMs < 0) {
    throw new TypeError('nowMs phải là số mili-giây hữu hạn, không âm');
  }
}

// Đồng hồ đơn điệu cục bộ: nếu đồng hồ máy lùi, dùng mốc lớn nhất đã thấy.
function thoiGianHieuDung(ku, nowMs) {
  kiemThoiGian(nowMs);
  return Math.max(nowMs, ku.mocCuoi || 0);
}

function boDau(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

function bamChuoi(s) {
  // FNV-1a 32-bit, đủ để tạo id không trùng thực tế; không phải mật mã.
  let h = 0x811c9dc5;
  for (const ch of s) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

// Dấu hẹn mơ hồ (đã bỏ dấu, bỏ chữ "khi" đầu câu). Chỉ để GỢI Ý, không chặn lập.
const CUM_MO_HO = new Set(['ranh', 'luc ranh', 'nao ranh', 'toi ranh', 'minh ranh', 'ta ranh', 'co thoi gian', 'nao co thoi gian',
  'co hung', 'nao co hung', 'luc nao tien', 'nao tien', 'co dip', 'nao co dip', 'hom nay', 'nao do', 'nao co the', 'co the', 'thich']);

// Tách câu "Khi …, ta sẽ …". Trả về { khi, taSe } hoặc ném lỗi có mã.
function tachCau(cau) {
  if (typeof cau !== 'string') throw loi('cau-khong-hop-le', 'Lời hẹn phải là một câu chữ.');
  const sach = cau.normalize('NFC').replace(/\s+/g, ' ').trim();
  const m = /^khi\s+(.+?)\s*,\s*(?:thì\s+)?ta\s+sẽ\s+(.+?)\s*[.!…]*$/iu.exec(sach);
  if (!m) throw loi('sai-khuon', 'Lời hẹn cần theo khuôn "Khi …, ta sẽ …".');
  const khi = m[1].trim();
  const taSe = m[2].trim();
  for (const [ten, ve] of [['khi', khi], ['taSe', taSe]]) {
    const dai = [...ve].length;
    if (dai < SAN_MOI_VE) throw loi('ve-qua-ngan', `Vế "${ten === 'khi' ? 'Khi' : 'ta sẽ'}" còn ngắn quá.`);
    if (dai > TRAN_MOI_VE) throw loi('ve-qua-dai', `Vế "${ten === 'khi' ? 'Khi' : 'ta sẽ'}" dài quá ${TRAN_MOI_VE} ký tự.`);
  }
  return { cau: sach, khi, taSe };
}

function loi(ma, thongDiep) {
  const e = new Error(thongDiep);
  e.ma = ma;
  return e;
}

function laMoHo(khi) {
  const k = boDau(khi).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  // Bỏ vài chữ đệm cuối ("thì", "rồi", "được") rồi so với tập mơ hồ.
  const goc = k.replace(/( (thi|roi|duoc|nhe))+$/, '');
  return CUM_MO_HO.has(goc);
}

function themNhatKy(nhatKy, suKien) {
  const moi = [...nhatKy, suKien];
  return moi.length > TRAN_NHAT_KY ? moi.slice(moi.length - TRAN_NHAT_KY) : moi;
}

function kiemKheUoc(ku) {
  if (!ku || typeof ku !== 'object' || typeof ku.id !== 'string') {
    throw new TypeError('Cần một khế ước hợp lệ (tạo bằng taoKheUoc).');
  }
}

// ——— API công khai ———

/**
 * Lập một khế ước tuần từ một câu "Khi …, ta sẽ …".
 * tuyChon.khoangLangGio (6–18): người chơi tự chọn độ dài Khoảng Lắng NGAY LÚC LẬP.
 */
export function taoKheUoc(cau, nowMs, tuyChon = {}) {
  kiemThoiGian(nowMs);
  const { cau: sach, khi, taSe } = tachCau(cau);
  let gio = Number(tuyChon.khoangLangGio ?? KHOANG_LANG_MAC_DINH_GIO);
  if (!Number.isFinite(gio)) gio = KHOANG_LANG_MAC_DINH_GIO;
  gio = Math.min(KHOANG_LANG_TOI_DA_GIO, Math.max(KHOANG_LANG_TOI_THIEU_GIO, gio));
  return {
    phienBan: PHIEN_BAN_DU_LIEU,
    id: `ku_${nowMs.toString(36)}_${bamChuoi(sach)}`,
    cau: sach,
    khi,
    taSe,
    taoLuc: nowMs,
    tuanKetThucLuc: nowMs + DO_DAI_TUAN_MS,
    khoangLangMs: gio * GIO,
    trangThai: 'hieu-luc',          // 'hieu-luc' | 'dang-lang' | 'da-bo'
    yeuCauBo: null,                  // { taoLuc, coHieuLucLuc } khi đang Khoảng Lắng
    demTruot: 0,                     // số lần trượt kể từ lần lập/đổi gần nhất
    truotCuoiLuc: null,
    mocCuoi: nowMs,                  // dấu thời gian đơn điệu cục bộ
    goiYLap: laMoHo(khi) ? LOI.dauHenMoHo : null,
    nhatKy: [{ loai: 'lap', luc: nowMs }],
  };
}

/**
 * Yêu cầu thay đổi khế ước.
 * 'doi-cach' / 'doi-lich': áp dụng NGAY (0 giờ khoá), huỷ yêu cầu bỏ đang chờ nếu có.
 * 'bo-han': khế ước tạm lặng ngay (không nhắc, không tính trượt); chỉ bỏ hẳn được sau Khoảng Lắng.
 * chiTiet.cauMoi (tuỳ chọn, cho đổi cách/đổi lịch): câu mới theo cùng khuôn.
 */
export function yeuCauDoi(ku, loai, nowMs, chiTiet = {}) {
  kiemKheUoc(ku);
  if (!LOAI_DOI.has(loai)) throw loi('loai-khong-hop-le', `Loại thay đổi không hợp lệ: ${String(loai)}`);
  const t = thoiGianHieuDung(ku, nowMs);

  if (ku.trangThai === 'da-bo') {
    // Khế ước đã khép: không có gì để chờ; trả nguyên trạng.
    return { trangThai: 'da-ap-dung', coHieuLucLuc: null, ku };
  }

  if (loai === 'bo-han') {
    if (ku.trangThai === 'dang-lang' && ku.yeuCauBo) {
      // Bấm lại không khởi động lại đồng hồ — không phạt người đã chờ.
      return { trangThai: 'cho', coHieuLucLuc: ku.yeuCauBo.coHieuLucLuc, ku: { ...ku, mocCuoi: t } };
    }
    const coHieuLucLuc = t + ku.khoangLangMs;
    const moi = {
      ...ku,
      trangThai: 'dang-lang',
      yeuCauBo: { taoLuc: t, coHieuLucLuc },
      mocCuoi: t,
      nhatKy: themNhatKy(ku.nhatKy, { loai: 'xin-bo', luc: t }),
    };
    return { trangThai: 'cho', coHieuLucLuc, ku: moi };
  }

  // doi-cach / doi-lich
  let phanCau = {};
  if (chiTiet && chiTiet.cauMoi != null) {
    const { cau, khi, taSe } = tachCau(chiTiet.cauMoi);
    phanCau = { cau, khi, taSe, goiYLap: laMoHo(khi) ? LOI.dauHenMoHo : null };
  }
  const nhatKy = ku.yeuCauBo
    ? themNhatKy(themNhatKy(ku.nhatKy, { loai: 'rut-xin-bo', luc: t }), { loai, luc: t })
    : themNhatKy(ku.nhatKy, { loai, luc: t });
  const moi = {
    ...ku,
    ...phanCau,
    trangThai: 'hieu-luc',
    yeuCauBo: null,
    demTruot: 0,          // cách mới → đếm lại từ đầu
    truotCuoiLuc: null,
    mocCuoi: t,
    nhatKy,
  };
  return { trangThai: 'da-ap-dung', coHieuLucLuc: t, ku: moi };
}

/** Xác nhận bỏ hẳn sau Khoảng Lắng. Thành quả và nhật ký cũ được giữ nguyên. */
export function xacNhanBo(ku, nowMs) {
  if (ku == null) return { ok: false, lyDo: 'khong-co-khe-uoc', ku: null };
  kiemKheUoc(ku);
  const t = thoiGianHieuDung(ku, nowMs);
  if (ku.trangThai === 'da-bo') return { ok: true, lyDo: 'da-bo-truoc-do', ku };
  if (!ku.yeuCauBo) return { ok: false, lyDo: 'chua-xin-bo', ku };
  if (t < ku.yeuCauBo.coHieuLucLuc) return { ok: false, lyDo: 'chua-het-khoang-lang', ku };
  const moi = {
    ...ku,
    trangThai: 'da-bo',
    yeuCauBo: null,
    boLuc: t,
    mocCuoi: t,
    nhatKy: themNhatKy(ku.nhatKy, { loai: 'bo-han', luc: t }),
  };
  return { ok: true, lyDo: 'da-bo', ku: moi };
}

/** Ghi một lần trượt (dấu hẹn qua mà chưa làm). Trả gợi ý khi thật sự có ích, còn lại null. */
export function ghiTruot(ku, nowMs) {
  if (ku == null) return { ku: null, goiY: null };
  kiemKheUoc(ku);
  const t = thoiGianHieuDung(ku, nowMs);

  if (ku.trangThai !== 'hieu-luc') {
    // Đang lặng hoặc đã bỏ: không đếm, không nhắc.
    return { ku, goiY: null };
  }

  if (ku.truotCuoiLuc != null && t - ku.truotCuoiLuc < CHONG_BAM_LAP_MS) {
    return { ku, goiY: null }; // bấm lặp
  }

  if (t - ku.mocCuoi >= VANG_LAU_MS) {
    // Vắng lâu: không coi là chuỗi trượt; mở trang mới.
    const moi = {
      ...ku,
      demTruot: 0,
      truotCuoiLuc: t,
      mocCuoi: t,
      nhatKy: themNhatKy(ku.nhatKy, { loai: 'quay-lai', luc: t }),
    };
    return { ku: moi, goiY: LOI.quayLai };
  }

  const dem = ku.demTruot + 1;
  const moi = {
    ...ku,
    demTruot: dem,
    truotCuoiLuc: t,
    mocCuoi: t,
    nhatKy: themNhatKy(ku.nhatKy, { loai: 'truot', luc: t }),
  };
  let goiY = null;
  if (dem === 1) goiY = LOI.truotLanDau;
  else if (dem % CHU_KY_GOI_Y_DOI_CACH === 0) goiY = LOI.truotLanBa;
  return { ku: moi, goiY };
}

/** Xuất toàn bộ dữ liệu của người chơi ở dạng JSON thuần (bản sao sâu). */
export function xuatDuLieu(ku) {
  if (ku == null) return null;
  kiemKheUoc(ku);
  return JSON.parse(JSON.stringify(ku));
}

/** Xoá dữ liệu: luôn có hiệu lực ngay, kể cả khi đang Khoảng Lắng. */
export function xoaDuLieu(_ku) {
  return null;
}
