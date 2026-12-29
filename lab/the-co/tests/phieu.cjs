// Đi hết phiếu bằng trình duyệt, cả hai nhóm, rồi đọc lại dòng kết quả bằng mã chấm.   node lab/the-co/tests/phieu.cjs [thư mục ảnh]
const { chromium } = require('playwright'); const path = require('path'), assert = require('assert');
(async () => {
  const { docDong } = await import('../nguoi-that/cham.mjs'), b = await chromium.launch(), loi = [], anh = process.argv[2], url = 'file://' + path.resolve(__dirname, '../nguoi-that/mot-chuyen-sap-nga-ngu.html');
  const moTrang = async (w = 390, h = 844) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', deviceScaleFactor: anh ? 2 : 1 })).newPage(); p.on('pageerror', (e) => loi.push(e.message)); await p.goto(url); return p; };
  const trang = (p) => p.evaluate(() => document.body.dataset.trang), tiep = (p) => p.click('#tiep'), chon = (p, id) => p.click(`label:has(#${id})`);
  // chia nhóm: 32 mã đầu cân 16/16, mỗi bốn mã cân 2/2
  const p0 = await moTrang(), nh = await p0.evaluate((s) => new Function(s + ';return Array.from({length:40},(_,i)=>nhomCua(i+1))')(), await p0.evaluate(() => document.scripts[0].textContent.match(/function nhomCua[^\n]*/)[0]));
  assert.equal(nh.slice(0, 32).filter((x) => x === 1).length, 16); for (let i = 0; i < 40; i += 4) assert.equal(nh.slice(i, i + 4).filter((x) => x === 1).length, 2); assert.ok(new Set(Array.from({ length: 10 }, (_, i) => nh.slice(4 * i, 4 * i + 4).join())).size > 1);
  for (const goi of [1, 2]) {
    const ma = nh.indexOf(goi) + 1, p = goi === 1 ? await moTrang() : await moTrang(1200, 900), rong = async () => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang ' + await trang(p)), chup = async (t) => { await rong(); if (anh) await p.screenshot({ path: `${anh}/phieu-${goi}-${t}.png`, fullPage: true }); };
    await tiep(p); assert.equal(await trang(p), 'dongy'); assert.ok(await p.locator('.loi').isVisible());           // chưa đồng ý thì không đi tiếp
    await p.fill('#ma', String(ma)); await tiep(p); assert.equal(await trang(p), 'dongy'); await p.check('#tuoi'); await p.check('#chiu'); await chup('dongy'); await tiep(p);
    await p.fill('#chuyen', 'BIMAT <img src=x onerror=alert(1)> Tôi muốn chuyển nhà trước Tết, đã xem hai chỗ, còn phải đóng gói và báo chủ cũ.'); await p.fill('#ngu', '40'); await tiep(p);
    await p.fill('#viec1', '<b>BIMAT</b> gọi chủ nhà'); await p.fill('#bd1', '3'); await chon(p, 'tin1-6'); await chup('kh1'); await tiep(p);
    assert.equal(await trang(p), 'goi'); const cau = goi === 1 ? ['doi', 'cua', 'san', 'lan', 'chac'] : ['c1', 'c2', 'c3', 'c4', 'c5']; await tiep(p); assert.equal(await trang(p), 'goi');
    for (const k of cau) await p.fill('#n_' + k, 'BIMAT trả lời'); await p.reload(); assert.equal(await p.inputValue('#n_' + cau[4]), 'BIMAT trả lời'); await chup('goi'); await tiep(p);
    assert.equal(await p.locator('.cu b b').count(), 0); await chon(p, 'moi-1'); await p.fill('#moiGi', 'BIMAT'); await chon(p, 'viec-khac'); await p.fill('#viec2', 'BIMAT'); await p.fill('#bd2', '1'); await chon(p, 'tin2-7'); await chup('kh2'); await tiep(p);
    if (goi === 2) { assert.equal(await trang(p), 'nam'); for (const k of ['doi', 'cua', 'san', 'lan', 'chac']) await p.fill('#n_' + k, 'không'); await tiep(p); }
    assert.equal(await trang(p), 'loai'); await chon(p, 'l_doi-3'); await p.fill('#g_doi', 'BIMAT chủ nhà báo trước 30 ngày'); for (const [k, v] of [['cua', 1], ['san', 0], ['lan', 2], ['chac', 0]]) await chon(p, `l_${k}-${v}`);
    await chon(p, 'sot-0'); await chon(p, 'cam-lo'); await tiep(p); assert.equal(await trang(p), 'loai'); await chon(p, 'khac-1'); await chup('loai'); await tiep(p);
    const d = await p.innerText('#dong'), r = docDong(d); assert.ok(!d.includes('BIMAT')); assert.deepEqual([r.ma, r.goi, r.bd1, r.bd2, r.viec, r.tin2, r.moi, r.nam.doi, r.nam.lan, r.khac, r.cam], [ma, goi, 3, 1, 'khac', 7, 1, '3', '2', 1, 'lo']); await chup('xong');
    await p.click('#chep'); await p.waitForFunction(() => document.getElementById('tin').textContent.length > 5, null, { timeout: 4000 });
    await p.click('#quay'); assert.match(await p.innerText('.cu'), /30 ngày/); for (const i of ['s_viec-xong', 's_that-anh', 's_nga-doi', 's_cam-ro']) await chon(p, i); await chup('sau'); await tiep(p);
    const r2 = docDong(await p.innerText('#dong')); assert.deepEqual([r2.lan, r2.ma, r2.that], [2, ma, 'anh']);
    await p.click('#xoa'); await p.click('#xoa'); assert.equal(await trang(p), 'dongy'); assert.equal(await p.evaluate(() => localStorage.length), 0); await p.reload(); assert.equal(await p.inputValue('#ma'), '');
  }
  await b.close(); assert.deepEqual(loi, []); console.log('phiếu: đạt');
})().catch((e) => { console.error(e); process.exit(1); });
