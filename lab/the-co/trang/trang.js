{
const $ = (i) => document.getElementById(i), h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const KHOA = 'the-co:tinh-the:1', DV = ['ngày', 'tuần', 'tháng'];
// tt: 'co' đã chắc · 'ngo' có lẽ ổn, chưa ai kiểm · 'chua' chưa có.   khep: null chưa biết · 'khong' · số.   doi: null chưa biết · số.
const V = (ten, tay, doi, khep, chac = 'cao', lai = false) => ({ ten, tay, doi, khep, chac, lai });
const MAU = [
  { nhan: 'Mở quán bún', ten: 'Mở quán bún trước rằm', so: 30, dv: 'ngày', dk: [
    { ten: 'Giấy an toàn thực phẩm', tt: 'chua', viec: V('Nộp hồ sơ xin giấy', 1, 15, 'khong') },
    { ten: 'Mặt bằng', tt: 'ngo', kiem: true, viec: V('Tìm chỗ khác', 5, null, null, 'vua') },
    { ten: 'Bếp và bàn ghế', tt: 'chua', viec: V('Lắp bếp, kê bàn ghế', 8, 0, 'khong') },
    { ten: 'Nồi nước dùng ưng ý', tt: 'chua', viec: V('Nấu thử tới khi được', 5, 0, 'khong') }] },
  { nhan: 'Lời xin lỗi', ten: 'Làm hòa trước khi bạn đi xa', so: 10, dv: 'ngày', dk: [
    { ten: 'Biết mình muốn nói gì', tt: 'chua', viec: V('Ngồi viết ra điều cần nói', 1, 0, 'khong') },
    { ten: 'Gặp được nhau', tt: 'chua', mot: true, viec: V('Nhắn hẹn gặp', 0, 4, null, 'vua', true) },
    { ten: 'Thư tới tay bạn', tt: 'chua', mot: true, viec: V('Gửi thư tay', 1, 3, 'khong', 'vua') }] },
  { nhan: 'Ruộng dưa Tết', ten: 'Có dưa bán đúng Tết', so: 12, dv: 'tuần', dk: [
    { ten: 'Dưa kịp chín', tt: 'chua', viec: V('Xuống giống', 1, 9, 'khong') },
    { ten: 'Mương đủ nước', tt: 'ngo', kiem: true, viec: V('Đặt máy bơm', 1, 2, 'khong') },
    { ten: 'Có người bao mua', tt: 'chua', viec: V('Gặp các mối quen', 1, 2, null, 'vua', true) }] },
  { nhan: 'Hoằng Thủy, 638 TCN', ten: 'Quân Sở đang qua sông', so: 8, dv: 'khắc', dk: [
    { ten: 'Quân Tống đã bày trận', tt: 'co' },
    { ten: 'Đánh lúc quân Sở còn rối', tt: 'chua', viec: V('Nổi trống cho đánh', 1, 0, 3, 'cao') }],
    ghi: 'Tống Tương Công được khuyên đánh trước khi cửa này khép. Ông từ chối, vì không muốn đánh khi địch chưa bày trận, rồi thua. Thấy cơ và chịu dùng cơ là hai chuyện khác nhau.' }];
const TRONG = () => ({ ten: '', so: 14, dv: 'ngày', dk: [{ ten: '', tt: 'chua', viec: V('', 1, null, null, null, null) }] });
let S = structuredClone(MAU[0]), chonMau = 0, KQ = null, luot = 0;

// ---- Từ lời kể sang tình thế của bộ giải ----
function sangTinhThe(s) {
  const T = Math.min(12, Math.max(4, Math.round(s.so))), k = T / s.so, b = (x) => (x > 0 ? Math.max(1, Math.round(x * k)) : 0);
  const du = [], mot = []; let motCo = false; const dk = [], viec = [];
  s.dk.forEach((d, i) => {
    if (d.tt === 'co') { if (d.mot) motCo = true; return; }
    const id = 'k' + i; (d.mot ? mot : du).push(id); dk.push({ id, p: d.tt === 'ngo' ? 0.6 : 0.03 });
    const v = d.viec; if (!v) return;
    const y = { id: 'v' + i, dk: id, loai: 'lam', cong: b(v.tay), tre: v.doi == null ? null : v.doi === 0 ? [0, 0, 0] : [0.6, 1, 1.6].map((x) => b(v.doi * x)), q: { cao: 0.88, vua: 0.65, thap: 0.35 }[v.chac] ?? null, lan: v.lai == null ? null : v.lai ? 2 : 1 };
    if (v.khep == null) y.khep = null; else if (v.khep !== 'khong') y.khep = Math.max(0, Math.round(v.khep * k));
    viec.push(y);
    if (d.tt === 'ngo' && d.kiem) viec.push({ id: 'd' + i, dk: id, loai: 'do', cong: 0, tre: [0, 1, 1], q: 1, lan: 1 });
  });
  const nga = mot.length && !motCo ? mot.map((m) => [...du, m]) : [du];
  return { T, k, tt: { T, dk, viec, nga } };
}
const ten = (id) => { const d = S.dk[+id.slice(1)], n = d.ten || 'điều này'; return id[0] === 'v' ? d.viec?.ten || 'Lo cho ' + n : id[0] === 'd' ? 'Kiểm ' + ha(n) : n; };
const ha = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const quang = (d) => { const x = Math.round(d / KQ.k); return x <= 0 ? '' : `${x} ${S.dv}`; };
const phan = (v) => (v < 0.05 ? 'gần như không' : v > 0.95 ? 'gần như chắc' : `${Math.max(1, Math.round(v * 10))} phần 10`);

// ---- Động cơ chạy ở luồng riêng; nơi nào không cho mở luồng thì chạy tại chỗ ----
const ma = $('dongco').textContent; let tho = null;
function chay(tt, cb) {
  const l = ++luot; tho?.terminate(); tho = null;
  const taiCho = () => { const E = new Function(ma + ';return{vuaSuc,nhin,cua,sau}')(); setTimeout(() => { if (l !== luot) return; const m = E.vuaSuc(tt); if (!m) { cb('loi'); return; } const a = E.nhin(m.tt, { K: m.K }); cb('nhin', a); setTimeout(() => { if (l !== luot) return; cb('cua', E.cua(m.tt, { K: m.K, ngay: a.ngay })); cb('sau', E.sau(m.tt, a.ngay[0])); }, 20); }, 20); };
  try {
    tho = new Worker(URL.createObjectURL(new Blob([ma + ';onmessage=(e)=>{try{const m=vuaSuc(e.data);if(!m){postMessage(["loi"]);return}const a=nhin(m.tt,{K:m.K});postMessage(["nhin",a]);postMessage(["cua",cua(m.tt,{K:m.K,ngay:a.ngay})]);postMessage(["sau",sau(m.tt,a.ngay[0])])}catch(x){postMessage(["loi",String(x.message)])}}'], { type: 'text/javascript' })));
    tho.onmessage = (e) => { if (l === luot) cb(...e.data); }; tho.onerror = () => { if (l === luot) taiCho(); }; tho.postMessage(tt);
  } catch { taiCho(); }
}
function doc() {
  const m = sangTinhThe(S); KQ = { k: m.k, T: m.T, tt: m.tt }; $('hinh').classList.add('cho'); document.body.dataset.xong = '';
  if (!m.tt.dk.length || (!m.tt.viec.length && m.tt.dk.every((d) => d.p < 0.1))) { veTrong(m.tt.dk.length === 0); return; }
  chay(m.tt, (loai, d) => {
    if (loai === 'loi') { document.body.dataset.xong = '1'; $('loi').textContent = 'Tình thế này nhiều nhánh quá để tính. Bớt một điều kiện rồi thử lại.'; return; }
    KQ[loai] = d; if (loai === 'nhin') { KQ.T = d.T; KQ.k = d.T / S.so; $('hinh').classList.remove('cho'); $('keo').max = KQ.T; $('keo').value = 0; veDau(); } if (loai === 'cua') veDau(); if (loai === 'sau') { veSau(); document.body.dataset.xong = '1'; }
  });
}
function veTrong(co) {
  $('loi').textContent = co ? 'Mọi điều cần có đều đã chắc.' : 'Chưa có việc nào để làm.'; $('vi').textContent = co ? 'Theo điều bạn kể thì không còn gì phải đổi.' : 'Thêm một việc bạn có thể làm cho điều còn thiếu.';
  document.body.dataset.xong = '1'; $('hinh').classList.remove('cho');
  for (const i of ['cua', 'kq', 'im', 'viec', 'mo', 'sai']) $(i).innerHTML = '';
}
function lyDo(id) {
  const v = S.dk[+id.slice(1)].viec, c = KQ.cua?.find((x) => x.id === id);
  if (id[0] === 'd') return 'Kiểm tốn ít công. Nếu hỏng thì còn kịp chữa, nếu ổn thì khỏi làm thừa.';
  if (typeof v.khep === 'number' && (!c || c.khepMem == null || c.khepMem >= v.khep * KQ.k - 1.01)) return `Cửa này chỉ mở tới ${v.khep} ${S.dv} nữa.`;
  if (v.doi > 0) return `Tay bạn chỉ bận ${v.tay ? v.tay + ' ' + S.dv : 'vài phút'}, nhưng xong rồi còn phải đợi chừng ${v.doi} ${S.dv}. Vì thế hạn thật tới sớm hơn hạn nhìn thấy.`;
  if (v.doi == null) return 'Chưa rõ làm xong có phải đợi ai không, nên bắt đầu sớm thì an toàn hơn.';
  if (KQ.tt.viec.length === 1) return `Việc này cần ${v.tay || 'ít'} ${S.dv} bận tay, gần hết quãng còn lại.`;
  return `Việc này cần ${v.tay} ${S.dv} bận tay, mà còn việc khác cũng chờ đôi tay ấy.`;
}
function veDau() {
  const a = KQ.nhin, C = KQ.cua, x = +$('keo').value, T = KQ.T;
  if (a.the === 'khep') { $('loi').textContent = 'Cửa này có vẻ đã khép.'; $('vi').textContent = 'Theo điều bạn kể, không việc nào trong danh sách còn tới kịp. Còn hai hướng: một lối chưa có trong danh sách, hoặc buông.'; }
  else if (a.the === 'tuTroi') { $('loi').textContent = 'Để yên cũng gần như tới nơi.'; $('vi').textContent = 'Làm thêm lúc này hầu như không đổi được kết quả.'; }
  else if (a.the === 'hetCach') { $('loi').textContent = 'Danh sách này không còn đổi được kết quả.'; $('vi').textContent = `Khả năng tới nơi vẫn chừng ${phan(a.W)}, dù bạn làm hay không. Muốn đổi thì cần một lối chưa có trong danh sách.`; }
  else if (a.ngay.length) { $('loi').textContent = a.ngay.length > 1 && a.ngay[0][0] === 'd' ? `${ten(a.ngay[0])}, rồi ${ha(ten(a.ngay[1]))}` : ten(a.ngay[0]); $('vi').textContent = a.gop ? 'Không việc nào gấp một mình, nhưng cộng lại thì vừa khít quãng còn lại. Bắt đầu từ việc này.' : lyDo(a.ngay[0]); }
  else { $('loi').textContent = 'Chưa có gì gấp.'; $('vi').textContent = `Để ${quang(a.choDuoc)} nữa mới bắt đầu vẫn chưa mất gì đáng kể.${a.dauTien ? ` Khi làm thì nên bắt đầu từ: ${ha(ten(a.dauTien))}.` : ''}`; }
  if (S.ghi) $('vi').textContent += ' ' + S.ghi;
  const ds = C ?? KQ.tt.viec.map((v) => ({ id: v.id }));
  const thu = [...ds].sort((p, q) => (p.khepMem ?? 99) - (q.khepMem ?? 99));
  $('cua').innerHTML = thu.map((c) => {
    const chet = c.loi === 'daKhep' || (c.khepNua != null && x > c.khepNua), chu = !C ? 'đang tính…' : c.loi === 'daKhep' ? 'đã khép' : c.loi === 'khongDoi' ? 'làm hay không cũng gần như nhau' : '';
    const phu = c.khepMem == null ? '' : c.khepMem <= 0 ? 'chờ là bắt đầu mất' : `chờ được ${quang(c.khepMem)}`;
    const co = c.khepNua != null, B = co ? Math.min(100, ((c.khepNua + 0.5) / T) * 100) : 0, A = co ? Math.max(3, Math.min(100, ((c.khepMem + 0.5) / (c.khepNua + 0.5)) * 100)) : 0;
    return `<div class="hang ${chet ? 'khep' : ''}"><b>${h(ten(c.id))}<small>${phu}</small></b><div class="ray"><i style="--a:${A}%;--b:${B}%"></i><span style="--d:${(x / T) * 100}%"></span><em>${chu}</em></div></div>`;
  }).join('');
  $('m0').textContent = 'bắt đầu ngay'; $('m1').textContent = `${S.so} ${S.dv}, ngã ngũ`;
  $('nhanKeo').textContent = x ? `Nếu tôi chờ ${quang(x)} rồi mới bắt đầu` : 'Kéo để thử chờ rồi mới bắt đầu'; $('keo').setAttribute('aria-valuetext', x ? `chờ ${quang(x)}` : 'bắt đầu ngay');
  const v = a.troi[x];
  $('kq').innerHTML = `<div>${x ? 'Khả năng tới nơi khi ấy' : 'Đi khéo từ bây giờ'}<strong>${phan(v)}</strong>${x ? '' : `dao động từ ${phan(a.khoangV[0])} tới ${phan(a.khoangV[1])}`}</div><div>Nếu không làm gì<strong>${phan(a.W)}</strong></div>`;
  $('viec').innerHTML = !C ? '' : thu.map((c) => { const n = a.ngay.includes(c.id);
    const l = c.loi === 'daKhep' ? 'Không còn kịp. Bỏ được khỏi đầu.' : c.loi === 'khongDoi' ? 'Làm hay không cũng gần như nhau. Chưa cần nghĩ tới.' : n ? 'Lúc này.' : a.the === 'hetCach' ? 'Đổi được rất ít.' : c.khepMem <= 0 ? 'Ngay sau việc đầu tiên. Để lâu là bắt đầu mất.' : `Chưa vội. Để ${quang(c.khepMem)} nữa vẫn chưa mất gì đáng kể.`;
    return `<li><b>${h(ten(c.id))}</b>${l}</li>`; }).join('') + (thu.some((c) => c.khepRieng > c.khepMem) ? '<li class="nho">Thời gian chờ được đã tính cả trường hợp bạn để các việc sau lại cùng lúc, vì chỉ có một đôi tay.</li>' : '');
}
function veSau() {
  const s = KQ.sau, chinh = s.hoi.filter((c) => ['cua', 'doi'].includes(c.ve)), hoi = [...new Set([chinh.find((c) => c.ve === 'doi'), chinh.find((c) => c.ve === 'cua'), ...chinh])].filter(Boolean).slice(0, 2);
  $('im').innerHTML = hoi.length ? hoi.map((c, i) => { const n = h(ha(ten(c.ma)));
    return `<div class="hoi"><p>${c.ve === 'cua' ? `Có lúc nào không còn bắt đầu “${n}” được nữa không?` : `“${n.charAt(0).toUpperCase() + n.slice(1)}” xong rồi còn phải đợi ai không?`}</p><div class="tra"><button type="button" data-tra="${c.ve}" data-ma="${c.ma}" data-gia="khong">Không</button><label for="tl${i}">${c.ve === 'cua' ? 'Có, sau' : 'Có, chừng'}</label><input type="number" id="tl${i}" min="1" max="${S.so}" inputmode="numeric"><span>${S.dv}</span><button type="button" data-tra="${c.ve}" data-ma="${c.ma}" data-tu="tl${i}">Ghi</button></div></div>`; }).join('') + '<p class="nho">Bạn để trống những chỗ này. Biết thêm thì lời đọc ở trên có thể đổi.</p>'
    : '<p>Bạn đã kể đủ hạn khép và chỗ phải đợi cho những việc có ảnh hưởng.</p>';
  const T10 = (x) => (x >= 0.15 ? 'Nếu có thì đổi được nhiều.' : x >= 0.06 ? 'Nếu có thì đổi được vừa phải.' : 'Nếu có thì đổi được chút ít.'), da = new Set();
  $('mo').innerHTML = s.mo.filter((m) => { const k = m.kieu; if (da.has(k) || da.size > 2) return false; da.add(k); return true; }).map((m) => { const n = h(ha(ten(m.viec ?? m.dk)));
    return `<li><b>${{ duPhong: `Còn ai, còn cách nào khác cho “${n}” không?`, doSom: `Có cách nào biết sớm “${n}” đã ổn chưa?`, rutNgan: `Có cách nào để “${n}” đợi ngắn đi một nửa không?`, thuLai: `“${n}” hỏng thì xin làm lại được không?`, noiCua: `Xin nới hạn cho “${n}” được không?`, tangChac: `Điều gì làm “${n}” chắc hơn?` }[m.kieu]}</b>${T10(m.them)}</li>`; }).join('') || '<li>Mở thêm lối lúc này không thêm được bao nhiêu.</li>';
  $('sai').innerHTML = s.sai.slice(0, 3).map((x) => { const n = h(ha(ten(x.ma)));
    return `<li><b>${{ doilau: `“${n}” phải đợi lâu hơn hẳn bạn nghĩ`, doicoDoi: `“${n}” xong rồi vẫn phải đợi ai đó`, cuacoCua: `“${n}” thật ra có hạn khép sớm`, sankhong: `“${n}” hóa ra chưa ổn` }[x.ve + x.nhan]}</b>${x.thanh ? `Khi ấy nên khởi trước: ${h(ha(ten(x.thanh)))}.` : 'Khi ấy chưa cần làm gì vội.'}</li>`; }).join('') || '<li>Thử đổi từng điều bạn kể trong mức thường gặp, việc nên làm trước vẫn vậy.</li>';
}

// ---- Biểu mẫu ----
let moO = new Set([0]);
const chon = (ten2, gia, ds) => `<span class="chon">${ds.map(([v, n], i) => `<label><input type="radio" name="${ten2}" id="${ten2}-${i}" value="${v}" ${String(gia) === String(v) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</span>`;
function veForm() {
  const dv = [...new Set([...DV, S.dv])];
  $('form').innerHTML = `<div class="o"><label for="ten">Chuyện gì sắp ngã ngũ?</label><input class="ten" id="ten" data-f="ten" maxlength="80" value="${h(S.ten)}"></div>
  <div class="o" style="margin-bottom:22px"><label for="so">Còn bao lâu nữa?</label><input type="number" id="so" data-f="so" min="2" max="400" value="${S.so}"><select id="dv" data-f="dv" aria-label="Đơn vị thời gian">${dv.map((d) => `<option ${d === S.dv ? 'selected' : ''}>${d}</option>`).join('')}</select></div>` +
  S.dk.map((d, i) => { const v = d.viec, p = `dk${i}`;
    const tom = d.tt === 'co' ? 'đã chắc' : [d.tt === 'ngo' ? 'chưa ai kiểm' : 'chưa có', v?.doi > 0 ? `đợi ${v.doi} ${S.dv}` : v?.doi == null ? 'chưa rõ phải đợi không' : '', typeof v?.khep === 'number' ? `khép sau ${v.khep} ${S.dv}` : v?.khep == null ? 'chưa rõ hạn khép' : ''].filter(Boolean).join(', ');
    return `<details data-d="${i}" ${moO.has(i) ? 'open' : ''}><summary><b>${h(d.ten || 'Điều chưa đặt tên')}</b> <span class="nho">${tom}</span></summary><fieldset><legend><span class="o"><label for="${p}ten">Điều cần có</label><input class="ten" id="${p}ten" data-i="${i}" data-f="ten" maxlength="60" value="${h(d.ten)}"><button type="button" class="bo" data-bo="${i}">Bỏ</button></span></legend>
    <div class="o"><span>Hiện thế nào?</span>${chon(p + 'tt', d.tt, [['chua', 'Chưa có'], ['ngo', 'Có lẽ ổn, chưa ai kiểm'], ['co', 'Đã chắc']])}</div>
    <div class="o"><span>Có bắt buộc không?</span>${chon(p + 'mot', !!d.mot, [['false', 'Bắt buộc'], ['true', 'Chỉ cần một trong các điều loại này']])}</div>` +
    (d.tt === 'co' ? '' : `${d.tt === 'ngo' ? `<div class="o"><span>Kiểm nhanh được không?</span>${chon(p + 'kiem', !!d.kiem, [['true', 'Được'], ['false', 'Không']])}</div>` : ''}
    <div class="o"><label for="${p}v">Việc bạn làm được cho nó</label><input class="ten" id="${p}v" data-i="${i}" data-v="ten" maxlength="60" value="${h(v?.ten)}"></div>
    <div class="o"><label for="${p}tay">Bận tay bao lâu?</label><input type="number" id="${p}tay" data-i="${i}" data-v="tay" min="0" max="400" value="${v?.tay ?? 0}"> ${S.dv} <span class="nho">(0 là vài phút)</span></div>
    <div class="im"><div class="o"><span>Sau lúc nào thì không bắt đầu được nữa?</span>${chon(p + 'kh', v?.khep == null ? 'null' : v.khep === 'khong' ? 'khong' : 'so', [['khong', 'Lúc nào cũng được'], ['so', 'Có hạn'], ['null', 'Chưa biết']])}${typeof v?.khep === 'number' ? `<input type="number" id="${p}khs" aria-label="Hạn khép" data-i="${i}" data-v="khep" min="0" max="${S.so}" value="${v.khep}"> ${S.dv} nữa` : ''}</div>
    <div class="o"><span>Xong phần mình rồi, còn phải đợi không?</span>${chon(p + 'do', v?.doi == null ? 'null' : v.doi === 0 ? '0' : 'so', [['0', 'Không'], ['so', 'Phải đợi'], ['null', 'Chưa biết']])}${v?.doi > 0 ? `<input type="number" id="${p}dos" aria-label="Thời gian đợi" data-i="${i}" data-v="doi" min="1" max="400" value="${v.doi}"> ${S.dv}` : ''}</div></div>
    <div class="o"><span>Làm thì được không?</span>${chon(p + 'ch', v?.chac ?? 'null', [['cao', 'Khá chắc'], ['vua', 'Có thể trượt'], ['thap', 'Khó'], ['null', 'Chưa biết']])}</div>
    <div class="o"><span>Hỏng thì làm lại được không?</span>${chon(p + 'la', v?.lai ?? 'null', [['true', 'Được'], ['false', 'Không'], ['null', 'Chưa biết']])}</div>`) + '</fieldset></details>'; }).join('') +
  (S.dk.length < 5 ? '<button type="button" class="nut day" id="them">Thêm một điều cần có</button>' : '<p class="nho">Tối đa năm điều. Nhiều hơn thì thường nên tách thành hai chuyện.</p>');
}
let hen = 0; const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify({ S, chonMau })); } catch {} };
function doi(veLai) { if (chonMau >= 0) { chonMau = -1; delete S.ghi; veMau(); } luu(); if (veLai) { const a = document.activeElement?.id; veForm(); if (a) $(a)?.focus(); } clearTimeout(hen); hen = setTimeout(doc, 350); }
function veMau() { $('mau').innerHTML = MAU.map((m, i) => `<button type="button" id="mau${i}" data-mau="${i}" aria-pressed="${i === chonMau}">${m.nhan}</button>`).join('') + `<button type="button" id="mau9" data-mau="-1" aria-pressed="${chonMau < 0}">Chuyện của tôi</button>`; }
$('mau').addEventListener('click', (e) => { const b = e.target.closest('[data-mau]'); if (!b) return; const i = +b.dataset.mau; if (i < 0) { if (chonMau >= 0) { S = rieng ?? TRONG(); } chonMau = -1; } else { if (chonMau < 0) rieng = S; S = structuredClone(MAU[i]); chonMau = i; } moO = new Set([0]); luu(); veMau(); veForm(); doc(); if (i < 0) $('ke').scrollIntoView({ block: 'start' }); $('mau' + (i < 0 ? 9 : i)).focus({ preventScroll: true }); });
let rieng = null;
$('keo').addEventListener('input', () => { if (KQ?.nhin) veDau(); });
$('im').addEventListener('click', (e) => { const b = e.target.closest('[data-tra]'); if (!b) return; const v = S.dk[+b.dataset.ma.slice(1)].viec, x = b.dataset.tu ? Math.round(+$(b.dataset.tu).value) : 0; if (b.dataset.tu && !(x > 0)) { $(b.dataset.tu).focus(); return; }
  if (b.dataset.tra === 'cua') v.khep = b.dataset.gia ? 'khong' : Math.min(x, S.so); else v.doi = b.dataset.gia ? 0 : x; doi(true); $('loi').scrollIntoView({ block: 'center' }); });
$('form').addEventListener('toggle', (e) => { const i = +e.target.dataset.d; if (e.target.open) moO.add(i); else moO.delete(i); }, true);
$('form').addEventListener('input', (e) => { const t = e.target, i = t.dataset.i; if (t.type === 'radio') return; let x = t.value; if (t.type === 'number') { x = Math.round(+x); if (t.value === '' || !Number.isFinite(x) || x < +t.min) return; x = Math.min(x, +t.max); }
  if (i == null) S[t.dataset.f] = x; else if (t.dataset.f) S.dk[i].ten = x; else (S.dk[i].viec ??= V('', 0, null, null, null, null))[t.dataset.v] = x; doi(t.id === 'dv'); });
$('form').addEventListener('change', (e) => { const t = e.target; if (t.type !== 'radio') return; const [, i, f] = t.name.match(/^dk(\d+)(\w+)$/), d = S.dk[i], g = { true: true, false: false, null: null }[t.value], x = g === undefined ? t.value : g;
  const v = d.viec ??= V('', 0, null, null, null, null), n = Math.max(1, Math.round(S.so / 3));
  if (f === 'tt') { d.tt = x; if (x === 'ngo') d.kiem ??= true; } else if (f === 'mot') d.mot = x; else if (f === 'kiem') d.kiem = x; else if (f === 'kh') v.khep = x === 'so' ? n : x; else if (f === 'do') v.doi = x === 'so' ? n : x === null ? null : 0; else if (f === 'ch') v.chac = x; else if (f === 'la') v.lai = x; doi(true); });
$('form').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'them') { S.dk.push({ ten: '', tt: 'chua', viec: V('', 1, null, null, null, null) }); moO.add(S.dk.length - 1); doi(true); $(`dk${S.dk.length - 1}ten`).focus(); } else if (b.dataset.bo) { S.dk.splice(+b.dataset.bo, 1); moO = new Set([0]); if (!S.dk.length) S.dk.push(TRONG().dk[0]); doi(true); } });
$('chep').addEventListener('click', async () => { const t = [...document.querySelectorAll('#nam li')].map((x, i) => `${i + 1}. ${x.textContent}`).join('\n'); let ok = true; try { await navigator.clipboard.writeText(t); } catch { ok = false; const r = document.createRange(); r.selectNodeContents($('nam')); const g = getSelection(); g.removeAllRanges(); g.addRange(r); } $('chep').textContent = ok ? 'Đã chép' : 'Đã bôi đen, hãy chép bằng tay'; setTimeout(() => { $('chep').textContent = 'Chép năm câu'; }, 2500); });
$('xoa').addEventListener('click', () => { try { localStorage.removeItem(KHOA); } catch {} rieng = null; S = structuredClone(MAU[0]); chonMau = 0; veMau(); veForm(); doc(); scrollTo(0, 0); });
const hop = (x) => x?.S && Array.isArray(x.S.dk) && x.S.dk.length > 0 && x.S.dk.length < 6 && x.S.so >= 2 && x.S.dk.every((d) => ['co', 'ngo', 'chua'].includes(d.tt));
function mo(c) { let x = c; if (!hop(x)) try { x = JSON.parse(localStorage.getItem(KHOA)); } catch {} if (hop(x)) { S = x.S; chonMau = x.chonMau ?? -1; } veMau(); veForm(); doc(); }
window.claude?.hot?.snapshot(() => ({ S, chonMau })); window.claude?.hot?.ready ? window.claude.hot.ready(mo) : mo(window.claude?.hot?.data);
}
