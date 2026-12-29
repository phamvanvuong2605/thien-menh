// Trang trải nghiệm. Thế giới chạy từng tuần bằng đúng engine; Thôn Chí tính trong một luồng riêng để cảnh không khựng.
const $ = (i) => document.getElementById(i), G = Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.keys(c.giai)]));
const TINH = matchMedia('(prefers-reduced-motion:reduce)').matches, co = (id) => { const c = $(id).getContext('2d'); c.setTransform($(id).width / KT[0], 0, 0, $(id).width / KT[0], 0, 0); return c; };
const cv = co('canh'), ca = co('a'), cb = co('b');
let W, dang = false, nhanhTay = false, hen = 0, pha = 0, tamDung = false, ketQua = null, phien = 0, chieu = null;
function thungMoi(mam) {
  const r = (a, i) => a[Math.floor(so(mam, 9, i) * a.length)];
  W = { mam, nam: 0, s: dauNam(mam), L: Object.fromEntries(Object.keys(G).map((k, i) => [k, r(G[k], i)])), tin: Object.fromEntries(AI.map((a, i) => [a, tinVao(Object.fromEntries(Object.keys(G).map((k, j) => [k, r(G[k], 10 + i * 3 + j)])), 0.8)])) };
  moNam();
}
function moNam() { phien++; W.dau = { ...W.s }; W.tinDau = structuredClone(W.tin); W.t = W.nam * NAM; W.them = []; W.nk = []; ketQua = null; chieu = null; for (const i of ['chi', 'kia', 'tay']) $(i).hidden = true; $('nut').hidden = false; $('giup').disabled = true; dang = false; $('chay').textContent = W.nam ? `Vào năm thứ ${W.nam + 1}` : 'Bắt đầu'; $('su').textContent = ''; hien(); }
const SU = { lo: 'Bờ suối lở. Một khúc máng trôi theo.', soi: 'Đêm có sói xuống thôn, kho hụt mất một ít.' };
function mot() {                                             // đi đúng một tuần, bằng chính hàm mà Thôn Chí sẽ rẽ nhánh
  const ban = W.them.filter((v) => v.tuan === W.t), k = chayNam({ s: W.s, mam: W.mam, L: W.L, tin: W.tin, hoc: true, them: ban, tuan: 1, tu: W.t });
  const z = k.nk[0]; W.nk.push(z); W.s = z.sau; W.tin = k.tin; W.t++;
  const n = []; if (z.r.loai === 'mưa lớn') n.push('Mưa lớn suốt mấy ngày.'); if (z.r.loai === 'hạn' && W.nk.at(-2)?.r.loai !== 'hạn') n.push('Trời hanh, suối rút dần.'); z.dau.forEach((d) => n.push(SU[d]));
  for (const d of k.doiY) n.push(`${NGUOI[d.ai].ten} ngẫm lại: ${CAU_HOI[d.hoi].hoi[0].toLowerCase() + CAU_HOI[d.hoi].hoi.slice(1)} Có lẽ ${CAU_HOI[d.hoi].giai[d.sang]}.`);
  if (n.length) $('su').textContent = n.slice(0, 2).join(' ');
  hien(); if (W.t >= (W.nam + 1) * NAM) hetNam();
}
function hien() {
  const z = W.nk.at(-1), t = z ? z.t : W.t; $('luc').textContent = `Năm thứ ${W.nam + 1}, ${luc(t)}`;
  $('nguoi').textContent = z ? AI.map((a) => `${NGUOI[a].ten} ${z.lam[a] === 'nghi' ? 'nghỉ tay' : VIEC[z.lam[a]].ten}`).join(' · ') : '';
  $('dong').innerHTML = Array.from({ length: NAM }, (_, i) => { const y = W.nk[i]; return `<i class="${y ? 'qua' : ''}${y?.r.loai === 'mưa lớn' ? ' mua' : ''}${W.them.some((v) => v.tuan === W.nam * NAM + i) ? ' ban' : ''}"></i>`; }).join('');
  $('giup').textContent = `Giúp một tay (còn ${3 - W.them.length})`; $('giup').disabled = !dang || W.them.length >= 3 || W.them.some((v) => v.tuan === W.t); khung();
}
const canhCua = (z) => ({ lam: z?.lam, lo: z?.dau.includes('lo'), soi: z?.dau.includes('soi') });
function khung() { const z = W.nk.at(-1); ve(cv, W.s, z ? z.t : W.t, canhCua(z), z?.ban || [], W.mam, pha, TINH); }
function nhip(luc0) { if (!nhip.cu) nhip.cu = luc0; const d = luc0 - nhip.cu; if (d > 60) { nhip.cu = luc0; pha++; if (dang && !tamDung) { hen += d; if (hen > (nhanhTay ? 260 : 900)) { hen = 0; mot(); } } if (!TINH && dang) khung(); if (chieu) chieuTiep(d); } requestAnimationFrame(nhip); }
function moTay() {
  tamDung = true; const o = $('tay'); o.hidden = false; o.replaceChildren(...Object.keys(TAY).filter((v) => !VIEC[v].duoc || VIEC[v].duoc(W.s, W.t)).map((v) => { const b = document.createElement('button'); b.textContent = TAY[v][0].toUpperCase() + TAY[v].slice(1); b.onclick = () => { W.them.push({ tuan: W.t, viec: v }); dongTay(); $('su').textContent = `Bạn ${TAY[v]}.`; hien(); }; return b; }), Object.assign(document.createElement('button'), { textContent: 'Thôi, để yên', onclick: dongTay })); o.firstChild.focus();
}
function dongTay() { $('tay').hidden = true; tamDung = false; $('giup').focus(); }
const maLuong = () => URL.createObjectURL(new Blob([`${MA_ENGINE};onmessage=(e)=>{const x=thonChi(e.data.nam);postMessage({id:e.data.id,cau:x.cau,viec:x.viec})}`], { type: 'text/javascript' }));
function hetNam() {
  dang = false; $('nut').hidden = true; $('tay').hidden = true; $('chi').hidden = false; $('tenChi').textContent = `Thôn Chí, năm thứ ${W.nam + 1}`; $('xemKia').hidden = true; $('sau').disabled = false;
  $('loi').innerHTML = '<p style="color:var(--nhat)">Người chép sử đang lần lại từng việc…</p>';
  const id = phien, nam = { s: W.dau, mam: W.mam, L: W.L, tin: W.tinDau, hoc: true, them: W.them, tu: W.nam * NAM };
  const xong = (x) => { if (id !== phien) return; ketQua = { ...x, nam }; $('loi').replaceChildren(...x.cau.map((c) => Object.assign(document.createElement('p'), { textContent: c.loi }))); $('xemKia').hidden = !nhanhNao(x); };
  try { const w = new Worker(maLuong()); w.onmessage = (e) => { w.terminate(); xong(e.data); }; w.onerror = () => { w.terminate(); setTimeout(() => { const x = thonChi(nam); xong({ cau: x.cau, viec: x.viec }); }, 30); }; w.postMessage({ id, nam }); } catch { setTimeout(() => { const x = thonChi(nam); xong({ cau: x.cau, viec: x.viec }); }, 30); }
}
const nhanhNao = (x) => ['donDuong', 'ban', 'doNhau', 'gop', 'thon', 'troi', 'suyt', 'khongNgoat'].map((l) => x.cau.find((c) => c.loai === l && c.i.length)).find(Boolean);
function xemKia() {
  const c = nhanhNao(ketQua), bo = ketQua.viec.filter((_, i) => c.i.includes(i)), n = ketQua.nam;
  const that = chayNam(n).nk, kia = chayNam({ ...n, them: n.them.filter((v) => !bo.some((b) => b.loai === 'ban' && b.tuan === v.tuan)), yen: bo.filter((b) => b.loai === 'troi').map((b) => b.tuan), cam: bo.filter((b) => b.loai === 'thon') }).nk;
  const b = bo[0]; $('tenKia').textContent = c.loai === 'gop' ? 'Nếu cả năm bạn không ghé qua' : c.loai === 'doNhau' ? 'Nếu thiếu cả hai việc ấy' : b.loai === 'ban' ? `Nếu ${luc(b.tuan)} bạn không ${TAY[b.viec]}` : b.loai === 'troi' ? `Nếu ${luc(b.tuan)} không có trận mưa lớn` : `Nếu ${luc(b.tuan)} ${NGUOI[b.ai].ten} cứ theo lệ thường`;
  $('kia').hidden = false; chieu = { that, kia, i: Math.max(0, b.tuan - n.tu - 1), cho: 0, yen: b.loai === 'troi' }; chieuVe(); $('kia').scrollIntoView({ behavior: TINH ? 'auto' : 'smooth', block: 'nearest' });
}
const tom = (s) => { const k = xep(s); return `Lương ${k.luong}, trúc ${k.rung}, linh thảo ${k.thao}.`; };
function chieuVe() { const { that, kia, i } = chieu, x = that[i], y = kia[i]; ve(ca, x.sau, x.t, canhCua(x), x.ban, W.mam, pha, TINH); ve(cb, y.sau, y.t, canhCua(y), y.ban, W.mam, pha, TINH); $('pa').textContent = `Đã xảy ra · ${luc(x.t)}. ${tom(x.sau)}`; const kh = khacLuc(x.sau, y.sau); $('pb').textContent = `Nhánh kia · ${luc(y.t)}. ${kh.length ? kh.join(', ')[0].toUpperCase() + kh.join(', ').slice(1) : 'Chưa khác gì'}.`; }
function chieuTiep(d) { chieu.cho += d; if (chieu.cho > 420 && chieu.i < NAM - 1) { chieu.cho = 0; chieu.i++; chieuVe(); } else if (!TINH && chieu.i < NAM - 1) chieuVe(); }
$('chay').onclick = () => { dang = !dang; $('chay').textContent = dang ? 'Dừng chân' : 'Đi tiếp'; hien(); };
$('giup').onclick = moTay; $('nhanh').onclick = () => { nhanhTay = !nhanhTay; $('nhanh').setAttribute('aria-pressed', nhanhTay); $('nhanh').textContent = nhanhTay ? 'Đi chậm lại' : 'Đi nhanh'; };
$('xemKia').onclick = xemKia; $('sau').onclick = () => { W.nam++; moNam(); scrollTo({ top: 0 }); }; $('moi').onclick = () => { thungMoi(1 + Math.floor(Math.random() * 1e6)); scrollTo({ top: 0 }); };
thungMoi(+new URLSearchParams(location.search).get('mam') || 1 + Math.floor(Math.random() * 1e6)); requestAnimationFrame(nhip);
globalThis.__the = { get W() { return W; }, get ketQua() { return ketQua; }, thungMoi };
