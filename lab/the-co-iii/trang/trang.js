// Trang trải nghiệm. Luật và lời kể nằm trọn trong engine; ở đây chỉ có nhịp đi, chỗ dừng và nét vẽ.
const $ = (i) => document.getElementById(i), TINH = matchMedia('(prefers-reduced-motion:reduce)').matches, NHIP = 430;
const cv = $('canh').getContext('2d'); cv.setTransform($('canh').width / KT[0], 0, 0, $('canh').width / KT[0], 0, 0);
const SO_NAM = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'], thu = (n) => SO_NAM[n - 1] || n;
let W, canh, cho = 0, dang = false, pha = 0;
const nut = (chu, lam, lop = '') => Object.assign(document.createElement('button'), { textContent: chu, onclick: lam, className: lop, type: 'button' });
const bay = (o) => { canh = { s: W.s, q: W.q, t: W.t, ...o }; ve(cv, canh.s, canh.q, canh.t, canh.o || {}, W.mam, pha, TINH); };
const ghiLuc = (t) => { $('luc').textContent = `Năm thứ ${thu(Math.floor(t / NAM) + 1)}, ${luc(t)}`; };
const SU = {
  vo: () => 'Mưa xuống. Bờ vừa đắp trôi tuột theo dòng.', dam: () => 'Sáng ra, nước đã đứng lại ở khúc quanh. Có đầm rồi.',
  hac: () => 'Tiếng kêu từ rất cao. Rồi từng con một, hạc đáp xuống đầm.', luon: () => 'Một đàn hạc hạ thấp, lượn một vòng quanh đầm, rồi bay tiếp.',
};
function vao(mam) { W = thungMoi(mam); dang = false; $('su').hidden = false; for (const i of ['nho', 'chi', 'nhanh']) $(i).hidden = true; ghiLuc(0); $('su').textContent = 'Người già kể ngày trước chỗ này là đầm, mùa Đông hạc về trắng bãi. Giờ suối chảy tuột qua, chẳng con nào ghé. Hỏi vì sao, thôn có ba người thì ba người nói ba lẽ.'; $('nut').replaceChildren(nut('Ở lại đây ít lâu', di, 'chinh')); bay({}); }
function di() { $('su').hidden = false; dang = true; cho = 0; $('nut').replaceChildren(); $('nhanh').hidden = $('chi').hidden = true; }
function buoc1() {
  const l = !W.daHoi && coNho(W); if (l) return hoi(l);
  const v = W.chon || null, truoc = W.q; W.chon = null; W.daHoi = false; const x = motTuan(W, v); ghiLuc(x.t);
  const loi = x.dau.map((d) => SU[d.ten]()); for (const h of ['dam', 'hac']) { const ds = x.doi.filter((d) => d.h === h); if (ds.length) loi.push(`${noi(ds.map((d) => NGUOI[d.ai].ten))} đứng nhìn hồi lâu: “Có lẽ ${NGO[h].giai[ds[0].sang]}.”`); }
  if (loi.length) { $('su').textContent = loi.join(' '); cho = -2600; } else if (x.r.loai === 'mưa lớn') { $('su').textContent = 'Mưa lớn suốt mấy ngày.'; cho = -300; }
  const co = (t) => x.dau.some((d) => d.ten === t); bay({ t: x.t, o: { ban: v || (canh.o?.ban && x.t % 2 ? canh.o.ban : null), vo: co('vo'), luon: co('luon') } });
  if (x.hetNam) hetNam();
}
function hoi(l) {
  dang = false; bay({ o: { nho: true } }); ghiLuc(W.t); const o = $('nho'), nho = l.filter((x) => x.viec), im = l.filter((x) => !x.viec); $('su').textContent = nho.length ? (nho.length > 1 ? 'Có người gọi bạn lại. Bạn chỉ kịp giúp một việc.' : 'Có người gọi bạn lại.') : 'Hôm nay không ai nhờ gì.';
  const chon = (v) => { W.chon = v; W.daHoi = true; o.hidden = true; $('su').textContent = v ? `Bạn ${DA[v]}.` : 'Bạn đi tiếp.'; dang = true; cho = v ? -900 : 0; if (v) bay({ o: { ban: v } }); $('canh').scrollIntoView({ block: 'nearest', behavior: TINH ? 'auto' : 'smooth' }); };
  o.hidden = false; o.replaceChildren(...nho.map((x) => { const b = nut('', () => chon(x.viec)), t = document.createElement('b'); t.textContent = NGUOI[x.ai].ten; b.append(t, x.loi); b.dataset.ai = x.ai; return b; }));
  if (im.length && nho.length) o.append(Object.assign(document.createElement('p'), { textContent: `${noi(im.map((x) => NGUOI[x.ai].ten))} chưa thấy có gì để làm.` }));
  const khac = lamDuoc(W).filter((v) => !nho.some((x) => x.viec === v)), hang = document.createElement('div'); hang.className = 'nut';
  if (khac.length) hang.append(nut('Làm theo ý mình', () => { hang.replaceChildren(...khac.map((v) => nut(hoa(DA[v]), () => chon(v))), nut('Để yên lần này', () => chon(null))); hang.querySelector('button').focus(); }));
  hang.append(nut('Để yên lần này', () => chon(null))); o.append(hang); o.querySelector('button').focus({ preventScroll: true });
}
function hetNam() {
  dang = false; const x = keNam(W), t = W.t - 1, cuoi = x.goc.nk.at(-3).q; $('su').hidden = true; $('luc').textContent = `Thôn Chí, năm thứ ${thu(W.t / NAM)}`;
  const xem = (bo) => { const q = bo ? chayQuanh(W.nen, W.viec.filter((_, i) => !bo.includes(i)), W.L, { mam: W.mam }).nk.at(-3).q : cuoi; canh = { s: W.nen.at(-3).s, q, t: t - 2, o: {} }; ve(cv, canh.s, q, canh.t, {}, W.mam, pha, TINH); };
  if (x.nhanh.length) { const ds = [{ nhan: 'Đã xảy ra', bo: null }, ...x.nhanh]; $('nhanh').hidden = false; $('nhanh').replaceChildren(...ds.map((n, i) => { const b = nut(n.nhan, () => { xem(n.bo); for (const y of $('nhanh').children) y.setAttribute('aria-pressed', y === b); }); b.setAttribute('aria-pressed', i === 0); return b; })); }
  xem(null); const c = $('chi'); c.hidden = false; c.replaceChildren(...x.cau.map((k) => Object.assign(document.createElement('p'), { textContent: k.loi })));
  $('nut').replaceChildren(nut('Ở lại thêm một năm', () => { $('su').textContent = W.daHac ? 'Xuân sang, hạc bay về bắc.' : W.q.dam ? 'Xuân sang. Đầm còn đó.' : W.q.truc ? 'Xuân sang. Hàng trúc còn đó, khúc quanh vẫn trống.' : 'Xuân sang. Khúc quanh vẫn trống.'; di(); bay({}); }, W.daHac ? '' : 'chinh'), ...(W.daHac || W.t >= 2 * NAM ? [nut('Sang thung khác', () => { vao(1 + Math.floor(Math.random() * 1e6)); scrollTo({ top: 0 }); }, W.daHac ? 'chinh' : '')] : []));
}
let cu = 0; function nhip(g) { const d = Math.min(120, g - cu); if (d > 55) { cu = g; pha++; if (dang) { cho += d; if (cho > NHIP) { cho = 0; buoc1(); } } if (!TINH && canh) ve(cv, canh.s, canh.q, canh.t, canh.o || {}, W.mam, pha, false); } requestAnimationFrame(nhip); }
const m0 = new URLSearchParams(location.search).get('mam'); vao(m0 !== null && Number.isInteger(+m0) ? +m0 : 1 + Math.floor(Math.random() * 1e6)); requestAnimationFrame(nhip);
globalThis.__the = { get W() { return W; }, vao };
