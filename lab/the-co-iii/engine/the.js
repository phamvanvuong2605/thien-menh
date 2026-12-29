// Lõi Thế Cơ. Không biết gì về thung lũng, nhân vật hay người chơi. Chỉ cần một thế giới biết tự rẽ nhánh.
//
// Thế giới: { chay(viec, mam) -> {cuoi, ...}, xep(cuoi) -> {tên: hạng} }
//   chay   chạy trọn một quãng với danh sách việc đã xảy ra; cùng đầu vào thì cùng kết quả.
//   xep    gọi tên kết cục, mỗi mặt một hạng. Hai kết cục khác nhau khi có mặt nào khác hạng.
//
// Mọi hàm dưới đây chỉ làm một phép: rẽ thêm một nhánh rồi so.

export const khacMat = (a, b) => Object.keys(a).filter((k) => a[k] !== b[k]);

/** Bước ngoặt đã qua: bỏ từng việc đi thì năm ấy có khác không?
 * vung: rung nhẹ mầm trời bấy nhiêu lần, xem việc ấy có còn là cớ không. Cớ chỉ đúng nhờ một sợi tóc thì không kể là cớ. */
export function buocNgoat(tg, viec, mam, { vung = 12, nguong = 0.6 } = {}) {
  const that = tg.xep(tg.chay(viec, mam).cuoi), ra = [];
  viec.forEach((v, i) => {
    const bo = tg.xep(tg.chay(viec.filter((_, j) => j !== i), mam).cuoi), mat = khacMat(that, bo);
    if (!mat.length) return;
    const chac = {};
    for (const m of mat) {
      let co = 0, dem = 0;
      for (let k = 1; k <= vung; k++) {
        const a = tg.xep(tg.chay(viec, mam, k).cuoi);
        if (a[m] !== that[m]) continue;                       // trời đổi làm chính kết cục đổi: không xét được
        dem++; co += tg.xep(tg.chay(viec.filter((_, j) => j !== i), mam, k).cuoi)[m] !== a[m];
      }
      chac[m] = dem >= vung / 3 ? co / dem : 0;
    }
    const giu = mat.filter((m) => chac[m] >= nguong);
    ra.push({ i, viec: v, mat, giu, chac, neuKhong: bo });
  });
  return { that, co: ra.filter((x) => x.giu.length), mongManh: ra.filter((x) => !x.giu.length) };
}

/** Khi không việc nào một mình làm đổi: có hai việc nào cùng bỏ đi thì đổi không? */
export function cungNhau(tg, viec, mam) {
  const that = tg.xep(tg.chay(viec, mam).cuoi), ra = [];
  for (let i = 0; i < viec.length; i++) for (let j = i + 1; j < viec.length; j++) {
    const mat = khacMat(that, tg.xep(tg.chay(viec.filter((_, k) => k !== i && k !== j), mam).cuoi));
    if (mat.length) ra.push({ i, j, mat });
  }
  return ra;
}

/** Nhìn tới: nếu chen thêm một việc thì kết cục nào còn tới được, và cửa ấy mở tới lúc nào.
 * mams: nhiều mầm trời, vì chuyện chưa tới thì chưa ai biết trời. Giá trị trả về là phần trời mà việc ấy làm đổi được. */
export function cuaCon(tg, daCo, ungVien, mams) {
  const nen = mams.map((m) => tg.xep(tg.chay(daCo, m).cuoi)), ra = [];
  for (const v of ungVien) {
    const doi = {};
    mams.forEach((m, k) => { const x = tg.xep(tg.chay([...daCo, v], m).cuoi); for (const a of khacMat(nen[k], x)) { const t = a + ':' + nen[k][a] + '>' + x[a]; doi[t] = (doi[t] || 0) + 1 / mams.length; } });
    ra.push({ viec: v, doi });
  }
  return { nen, ra };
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
