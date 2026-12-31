// Sinh trưởng của Ẩn Lân, sinh linh lớn dưới vực Thanh Trúc (nguyên mẫu độc lập, tên làm việc, chưa canon).
// Mô-đun ES thuần: không DOM, không mạng, không đọc đồng hồ máy, không số ngẫu nhiên.
// Bất biến cốt lõi (kế thừa TT-LD-006, TT-SM-010): sinh linh chỉ lớn theo ngày thế giới và lịch thiên địa.
// Trạng thái người chơi được nhận vào để giữ đúng chữ ký hàm, nhưng không bao giờ đổi bậc của sinh linh.

const NGAY_MS = 86_400_000;
const NAM = 360;                       // năm của thôn: bốn mùa, mỗi mùa 90 ngày; ngày 0 là ngày một mùa Đông
const MUA = ['Đông', 'Xuân', 'Hạ', 'Thu'];
const L0 = 0.30;                       // ngày đầu đã lớn hơn mọi thứ trong lâm (kế thừa GROWTH.md Thiên Uy)
const K = 1 / 180;                     // hệ số von Bertalanffy theo "ngày sinh lý"
const C = 0.6;                         // biên độ mùa (Somers 1988); C < 1 nên tốc độ luôn dương
const NGAY_DINH = 225;                 // giữa mùa Hạ: lớn nhanh nhất; giữa mùa Đông: chậm nhất
const BIEN_DO = (C * NAM) / (2 * Math.PI);
const XUNG = Object.freeze({ 'linh-trieu': 6, 'mua-lu': 3 }); // ngày sinh lý cộng thêm, chỉ ≥ 0
const NGUONG = Object.freeze([0.33, 0.41, 0.575, 0.90]);      // tỉ lệ thân so với cỡ tối đa
const TAU_NGUONG = NGUONG.map((n) => -Math.log((1 - n) / (1 - L0)) / K);
const XA = 9, GAN = 4, SAT = 1, DU_CHAN = 2;                  // cửa sổ điềm báo, tính bằng ngày thế giới
const MS_TOI_DA = 50 * 365 * NGAY_MS;                         // vượt mức này coi là đồng hồ hỏng

const TEN = Object.freeze(['Ẩn tức', 'Động lân', 'Xuất uyên', 'Lâm chủ', 'Hóa giao']);

const DIEM = Object.freeze({
  1: ['Nước dưới cầu đục từ sáng, mà trên Tây Lĩnh không mưa.',
      'Cá ở khúc suối dưới bỏ lên chỗ nước nông.',
      'Mặt vực Thanh Trúc nổi bọt thành từng vòng, cách nhau rất đều.'],
  2: ['Ven vực có một vệt tre rạp, gốc ngả cùng một phía.',
      'Bùn trên bãi đá còn ướt từ đêm, loang rộng hơn một mái nhà.',
      'Chim không đậu ở bãi trúc phía tây nữa.'],
  3: ['Thanh Lang Tinh Anh không tuần ở mé bãi như mọi khi.',
      'Dấu chân sói dồn hết về phía bắc, xa khỏi suối.',
      'Gió từ vực thổi ngược lên sườn, mang mùi đá ướt.'],
  4: ['Nước ở máng đầu lên sát vạch cũ nhất trên phiến đá.',
      'Một mảnh vảy to bằng bàn tay mắc ở chân cầu.',
      'Cả rừng trúc im, không nghe tiếng côn trùng.'],
});

const DU_CHAN_LOI = Object.freeze({
  1: 'Nước đã trong lại, nhưng mặt suối cao hơn hôm trước một đốt tay.',
  2: 'Nó đã ra khỏi vực. Lối tre phía tây gãy một hàng; ai đi rừng thì vòng qua bãi đá.',
  3: 'Bãi trúc phía tây không còn dấu sói. Người đi lấy măng chỉ đi tới gốc tre có buộc vải đồng.',
  4: 'Vạch mới trên phiến đá cao hơn mọi vạch cũ. Người già trong thôn đứng nhìn lâu rồi mới về.',
});

const LEN_BAC_LOI = Object.freeze({
  1: 'vảy dưới vực động, nước suối đục mấy hôm',
  2: 'đêm ấy Ẩn Lân ra khỏi vực, lối tre phía tây gãy một hàng',
  3: 'bầy Thanh Lang dời lối tuần lên phía bắc, nhường bãi trúc cho nó',
  4: 'cả rừng trúc im một ngày, rồi nước máng đầu lên tới vạch cũ nhất',
});

const DEM_GAN = 'Dưới vực có tiếng thở, chậm hơn nhịp người một chút.';
const DEM_XA = 'Về khuya, bãi trúc phía tây có tiếng tre gãy, rồi im.';
const CAM_NHAN = 'Đứng yên một lúc ở bờ suối, ngươi nghe mạch nước dưới chân dội lên theo một nhịp chậm.';

// Việc thôn tự làm trước mỗi lần lên bậc. Thôn không cần người chơi mới qua được (thế giới không bỏ rơi ai).
const VIEC_THON = Object.freeze({
  1: [[0, 'ghi-vach-nuoc', 'An']],
  2: [[3, 'ke-da-mang', 'Đào'], [2, 'doi-giong', 'Lâm'], [0, 'ghi-vach-nuoc', 'An']],
  3: [[4, 'bao-tin', 'Trưởng làng'], [3, 'ke-da-mang', 'Đào'], [1, 'dan-nguoi-ve', 'Trưởng làng'], [0, 'ghi-vach-nuoc', 'An']],
  4: [[6, 'bao-tin', 'Trưởng làng'], [4, 'doi-giong', 'Lâm'], [3, 'ke-da-mang', 'Đào'], [1, 'giu-den', 'Người giữ đèn'], [0, 'ghi-vach-nuoc', 'An']],
});

const VIEC = Object.freeze({
  'ke-da-mang': 'kê lại đá máng',
  'ghi-vach-nuoc': 'khắc vạch nước lên phiến đá gần cầu',
  'bao-tin': 'báo tin cho xóm dưới',
  'dan-nguoi-ve': 'dẫn người đi rừng về sớm',
  'doi-giong': 'dời giống lên gò',
  'giu-den': 'giữ đèn suốt đêm ở đầu cầu',
});

const CANH_GIOI = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh'];

// ---------- lõi số học ----------

function kiemNgay(ngay) {
  if (typeof ngay !== 'number' || !Number.isFinite(ngay)) throw new RangeError('ngayTheGioi phải là số hữu hạn.');
  return Math.max(0, ngay);
}

function suKien(theGioi) {
  const ds = theGioi && Array.isArray(theGioi.suKienThienDia) ? theGioi.suKienThienDia : [];
  return ds.filter((e) => e && Number.isFinite(e.ngay) && e.ngay >= 0 && XUNG[e.loai] > 0);
}

// Ngày sinh lý: tích phân tốc độ theo mùa cộng các xung thiên địa đã xảy ra (e.ngay ≤ d).
function ngaySinhLy(d, theGioi) {
  const w = (2 * Math.PI) / NAM;
  let tau = d + BIEN_DO * (Math.sin(w * (d - NGAY_DINH)) - Math.sin(w * -NGAY_DINH));
  for (const e of suKien(theGioi)) if (e.ngay <= d) tau += XUNG[e.loai];
  return tau;
}

function bacTai(d, theGioi) {
  const tau = ngaySinhLy(d, theGioi);
  let b = 0;
  for (const t of TAU_NGUONG) if (tau >= t) b++;
  return b;
}

// Ngày thế giới sớm nhất mà sinh linh đạt bậc b (1…4). Tìm nhị phân trên hàm đơn điệu.
function ngayDatBac(b, theGioi) {
  const can = TAU_NGUONG[b - 1];
  let lo = 0, hi = can + 2 * BIEN_DO + 1;
  if (ngaySinhLy(0, theGioi) >= can) return 0;
  for (let i = 0; i < 80; i++) {
    const giua = (lo + hi) / 2;
    if (ngaySinhLy(giua, theGioi) >= can) hi = giua; else lo = giua;
  }
  return hi;
}

function capCanhGioi(cg) {
  if (typeof cg === 'number' && Number.isFinite(cg)) return cg;
  if (typeof cg === 'string') return Math.max(0, CANH_GIOI.indexOf(cg));
  return 0;
}

// ---------- bốn hàm xuất ----------

export function giaiDoan(ngayTheGioi, theGioi, nguoiChoi) { // eslint-disable-line no-unused-vars
  const bac = bacTai(kiemNgay(ngayTheGioi), theGioi);
  return { bac, ten: TEN[bac] };
}

export function diemBao(ngayTheGioi, theGioi, nguoiChoi) {
  const d = kiemNgay(ngayTheGioi);
  const bac = bacTai(d, theGioi);
  const loi = [];
  let trongCua = false;
  if (bac < NGUONG.length) {
    const con = ngayDatBac(bac + 1, theGioi) - d;
    const [xa, gan, sat] = DIEM[bac + 1];
    if (con <= XA) { loi.push(xa); trongCua = true; }
    if (con <= GAN) loi.push(gan);
    if (con <= SAT) loi.push(sat);
  }
  if (bac > 0 && d - ngayDatBac(bac, theGioi) <= DU_CHAN) loi.push(DU_CHAN_LOI[bac]);
  if (theGioi && theGioi.laDem) {
    if (trongCua) loi.push(DEM_GAN);
    else if (bac >= 2) loi.push(DEM_XA);
  }
  // Cảnh giới chỉ cho thấy thêm một điều vốn có; không bớt điềm của ai, không đổi thế giới.
  if (trongCua && nguoiChoi && capCanhGioi(nguoiChoi.canhGioi) >= 1) loi.push(CAM_NHAN);
  return loi;
}

export function xuLyQuayLai(trangThai, msThatTrongLucVang) {
  const cu = trangThai && typeof trangThai === 'object' ? trangThai : {};
  const theGioi = cu.theGioi || {};
  const msCu = Number.isFinite(cu.msTheGioi) && cu.msTheGioi > 0 ? Math.floor(cu.msTheGioi) : 0;
  const lichSuCu = Array.isArray(cu.lichSu) ? cu.lichSu : [];
  const dCu = msCu / NGAY_MS;
  const giuNguyen = (them = []) => ({
    ...cu, theGioi, msTheGioi: msCu, ngayTheGioi: dCu, bac: bacTai(dCu, theGioi), lichSu: [...lichSuCu, ...them],
  });
  // Đồng hồ lùi hoặc giá trị hỏng: thế giới không đi lùi, không đổi gì.
  if (typeof msThatTrongLucVang !== 'number' || !Number.isFinite(msThatTrongLucVang) || msThatTrongLucVang <= 0) return giuNguyen();
  if (msThatTrongLucVang > MS_TOI_DA) return giuNguyen([{ ngay: dCu, loai: 'dong-ho-nghi-ngo', boi: 'he-thong' }]);

  const msMoi = msCu + Math.floor(msThatTrongLucVang);
  const dMoi = msMoi / NGAY_MS;
  const moi = [];
  for (let b = 1; b <= NGUONG.length; b++) {
    const dn = ngayDatBac(b, theGioi);
    const goc = Math.floor(dn);
    const ds = [{ ngay: goc - 8, loai: 'dau-hieu', boi: 'thon', bac: b }];
    for (const [lui, loai, boi] of VIEC_THON[b]) if (lui > 0) ds.push({ ngay: goc - lui, loai, boi });
    ds.push({ ngay: dn, loai: 'len-bac', boi: 'the-gioi', bac: b });
    for (const [lui, loai, boi] of VIEC_THON[b]) if (lui === 0) ds.push({ ngay: dn, loai, boi });
    for (const e of ds) if (e.ngay >= 0 && e.ngay > dCu && e.ngay <= dMoi) moi.push(e);
  }
  moi.sort((a, b) => a.ngay - b.ngay);
  const soNgay = Math.floor(Math.floor(msThatTrongLucVang) / NGAY_MS);
  if (soNgay >= 1) moi.push({ ngay: dMoi, loai: 'quay-lai', boi: 'nguoi-choi', soNgay });
  return { ...cu, theGioi, msTheGioi: msMoi, ngayTheGioi: dMoi, bac: bacTai(dMoi, theGioi), lichSu: [...lichSuCu, ...moi] };
}

// ---------- lời thôn kể ----------

const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

function soChu(n) {
  n = Math.floor(n);
  if (n < 10) return SO[n];
  if (n < 20) return 'mười' + (n % 10 === 0 ? '' : ' ' + (n % 10 === 5 ? 'lăm' : SO[n % 10]));
  if (n < 100) {
    const dv = n % 10;
    const duoi = dv === 0 ? '' : ' ' + (dv === 1 ? 'mốt' : dv === 4 ? 'tư' : dv === 5 ? 'lăm' : SO[dv]);
    return SO[Math.floor(n / 10)] + ' mươi' + duoi;
  }
  if (n < 1000) {
    const du = n % 100;
    const sau = du === 0 ? '' : du < 10 ? ' lẻ ' + SO[du] : ' ' + soChu(du);
    return SO[Math.floor(n / 100)] + ' trăm' + sau;
  }
  return String(n);
}

function thu(n) {
  if (n === 1) return 'thứ nhất';
  if (n === 4) return 'thứ tư';
  return 'thứ ' + soChu(n);
}

function ngayLich(d) {
  const dd = Math.floor(d);
  const nam = Math.floor(dd / NAM);
  const trongNam = dd % NAM;
  const s = `ngày ${soChu((trongNam % 90) + 1)} mùa ${MUA[Math.floor(trongNam / 90)]}`;
  return nam === 0 ? s : `${s} năm ${thu(nam + 1)}`;
}

const viHoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const viThuong = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const tenNguoi = (boi) => (boi === 'nguoi-choi' ? 'ngươi' : boi === 'thon' || !boi ? 'người trong thôn' : String(boi));
const vach = (b) => (Number.isInteger(b) && b > 0 ? `vạch ${thu(b)}` : 'thêm một vạch');

function moc(ngay, lenBac) {
  const hom = lenBac.find((l) => Math.floor(l.ngay) === Math.floor(ngay));
  if (hom) return `hôm nước lên ${vach(hom.bac)}`;
  const truoc = lenBac.find((l) => l.ngay - ngay > 0 && l.ngay - ngay <= XA);
  if (truoc) return `trước lần nước lên ${vach(truoc.bac)}`;
  const sau = [...lenBac].reverse().find((l) => ngay - l.ngay > 0 && ngay - l.ngay <= 3);
  if (sau) return `sau lần nước lên ${vach(sau.bac)}`;
  return ngayLich(ngay);
}

export function keLai(lichSu) {
  if (!Array.isArray(lichSu)) return [];
  const sk = lichSu
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => e && Number.isFinite(e.ngay) && e.ngay >= 0 && typeof e.loai === 'string')
    .sort((a, b) => a.e.ngay - b.e.ngay || a.i - b.i)
    .map(({ e }) => e);
  const lenBac = sk.filter((e) => e.loai === 'len-bac');
  const loi = [];
  const daGop = new Set();
  for (const e of sk) {
    if (e.loai === 'len-bac') {
      const mo = LEN_BAC_LOI[e.bac];
      loi.push(viHoa(`${ngayLich(e.ngay)}, nước lên ${vach(e.bac)}${mo ? ': ' + mo : ''}.`));
    } else if (e.loai === 'dau-hieu') {
      const d = DIEM[e.bac];
      if (d) loi.push(viHoa(`${moc(e.ngay, lenBac)}, ${tenNguoi(e.boi)} đã thấy điềm: ${viThuong(d[0])}`));
    } else if (e.loai === 'quay-lai') {
      const n = Math.floor(e.soNgay);
      if (!(n >= 1)) continue;
      const k = lenBac.filter((l) => l.ngay > e.ngay - n && l.ngay <= e.ngay).length;
      const sau = k === 0 ? 'nước dưới cầu vẫn ở vạch cũ' : `nước dưới cầu lên thêm ${soChu(k)} vạch`;
      loi.push(`Ngươi về sau ${soChu(n)} ngày. Trong lúc ấy, ${sau}.`);
    } else if (VIEC[e.loai]) {
      const khoa = `${Math.floor(e.ngay)}|${e.loai}`;
      if (daGop.has(khoa)) continue;
      daGop.add(khoa);
      const cung = sk.filter((x) => x.loai === e.loai && Math.floor(x.ngay) === Math.floor(e.ngay));
      const ten = [...new Set(cung.map((x) => tenNguoi(x.boi)))];
      ten.sort((a, b) => (b === 'ngươi') - (a === 'ngươi'));
      let ai;
      if (ten[0] === 'ngươi' && ten.length > 1) ai = `ngươi cùng ${ten.slice(1).join(' và ')}`;
      else ai = ten.join(' và ');
      loi.push(viHoa(`${moc(e.ngay, lenBac)}, ${ai} ${VIEC[e.loai]}.`));
    }
    // Loại sự kiện không biết: bỏ qua. Thôn không bịa điều không có trong sổ.
  }
  return loi;
}
