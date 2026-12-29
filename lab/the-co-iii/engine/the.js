// Lõi Thế Cơ. Không biết gì về thung lũng, nhân vật hay người chơi. Chỉ cần một thế giới biết tự rẽ nhánh.
//
// Thế giới: { chay(viec, mam) -> {cuoi, ...}, xep(cuoi) -> {tên: hạng} }
//   chay   chạy trọn một quãng với danh sách việc đã xảy ra; cùng đầu vào thì cùng kết quả.
//   xep    gọi tên kết cục, mỗi mặt một hạng. Hai kết cục khác nhau khi có mặt nào khác hạng.
//   khac   (tùy chọn) hai kết cục khác nhau ở mặt nào. Không cho thì lấy khác hạng. Nên cho, nếu khác hạng có thể chỉ là lệch một hai điểm qua vạch.
//
// Mọi hàm dưới đây chỉ làm một phép: rẽ thêm một nhánh rồi so.

export const khacMat = (a, b) => Object.keys(a).filter((k) => a[k] !== b[k]);
const khacCuoi = (tg) => tg.khac || ((a, b) => khacMat(tg.xep(a), tg.xep(b)));

/** Bước ngoặt đã qua: bỏ từng việc đi thì năm ấy có khác không?
 * vung: rung nhẹ mầm trời bấy nhiêu lần, xem việc ấy có còn là cớ không. Cớ chỉ đúng nhờ một sợi tóc thì không kể là cớ. */
export function buocNgoat(tg, viec, mam, { vung = 12, nguong = 0.6, xet = viec.map((_, i) => i) } = {}) {
  const khac = khacCuoi(tg), goc = tg.chay(viec, mam).cuoi, that = tg.xep(goc), ra = [], nen = [];
  const nenRung = (k) => (nen[k] ??= tg.chay(viec, mam, k).cuoi);
  for (const i of xet) {
    const con = viec.filter((_, j) => j !== i), cuoi = tg.chay(con, mam).cuoi, bo = tg.xep(cuoi), mat = khac(goc, cuoi);
    if (!mat.length) continue;
    const co = {}, dem = {};
    for (let k = 1; k <= vung; k++) {
      const n = nenRung(k), a = tg.xep(n), xem = mat.filter((m) => a[m] === that[m]);   // trời đổi làm chính kết cục đổi: không xét được
      if (!xem.length) continue;
      const c = khac(n, tg.chay(con, mam, k).cuoi);
      for (const m of xem) { dem[m] = (dem[m] || 0) + 1; co[m] = (co[m] || 0) + c.includes(m); }
    }
    const chac = Object.fromEntries(mat.map((m) => [m, dem[m] >= vung / 3 ? co[m] / dem[m] : 0])), giu = mat.filter((m) => chac[m] >= nguong);
    ra.push({ i, viec: viec[i], mat, giu, chac, neuKhong: bo });
  }
  return { that, co: ra.filter((x) => x.giu.length), mongManh: ra.filter((x) => !x.giu.length) };
}

/** Khi không việc nào một mình làm đổi: có hai việc nào cùng bỏ đi thì đổi không? */
export function cungNhau(tg, viec, mam) {
  const khac = khacCuoi(tg), goc = tg.chay(viec, mam).cuoi, ra = [];
  for (let i = 0; i < viec.length; i++) for (let j = i + 1; j < viec.length; j++) { const mat = khac(goc, tg.chay(viec.filter((_, k) => k !== i && k !== j), mam).cuoi); if (mat.length) ra.push({ i, j, mat }); }
  return ra;
}

/** Đỡ cho nhau: hai việc mà bỏ riêng việc nào cũng không sao, bỏ cả đôi thì khác. Bỏ từng việc một sẽ coi cả hai là vô can, và đó là nhầm.
 * xet: những việc đã biết là một mình không đổi được gì. */
export function doNhau(tg, viec, mam, { vung = 12, nguong = 0.6, xet = viec.map((_, i) => i) } = {}) {
  const khac = khacCuoi(tg), chay = (ds, k) => tg.chay(ds, mam, k).cuoi, nen = Array.from({ length: vung }, (_, k) => chay(viec, k)), ra = [];
  for (const i of xet) for (const j of xet) if (i < j) {
    const bo = viec.filter((_, q) => q !== i && q !== j), kia = chay(bo, 0), mat = khac(nen[0], kia); if (!mat.length) continue;
    let co = 0; for (let k = 0; k < vung; k++) co += khac(nen[k], k ? chay(bo, k) : kia).some((m) => mat.includes(m));
    if (co / vung >= nguong) ra.push({ i, j, mat, neuKhong: tg.xep(kia), chac: co / vung });
  }
  return ra;
}

/** Kiến Cơ: việc nào tự nó không đổi gì, nhưng nhờ nó mà việc sau mới đổi được điều trước đó không việc nào đổi nổi. */
export function donDuong(tg, daCo, truoc, sau, mams, muon) {
  const dat = (ds) => mams.reduce((n, m) => n + (muon(tg.xep(tg.chay([...daCo, ...ds], m).cuoi)) ? 1 : 0), 0) / mams.length;
  const nen = dat([]), mot = sau.map((v) => dat([v])), nhat = Math.max(nen, ...mot), ra = [];
  for (const u of truoc) {
    const rieng = dat([u]);
    sau.forEach((v, j) => { const ca = dat([u, v]); ra.push({ truoc: u, sau: v, rieng, saoRieng: mot[j], ca, them: ca - Math.max(nhat, rieng) }); });
  }
  return { nen, nhat, ra: ra.sort((a, b) => b.them - a.them) };
}

/** Lòng tin: mỗi câu hỏi có vài lời giải; thấy gì thì cân lại; rút lời khi lời cũ thua hẳn. */
export function canLai(tin, saiSo, { sigma = 4, san = 0.004 } = {}) {
  const w = {}; let t = 0;
  for (const k of Object.keys(tin)) t += w[k] = Math.max(san, tin[k]) * Math.exp(-0.5 * (Math.min(saiSo[k], 40) / sigma) ** 2) + 1e-12;
  for (const k of Object.keys(w)) w[k] = Math.max(san, w[k] / t);
  const u = Object.values(w).reduce((a, b) => a + b, 0); for (const k of Object.keys(w)) w[k] /= u;
  return w;
}
export const tinNhat = (w) => Object.keys(w).reduce((a, b) => (w[b] > w[a] ? b : a));
