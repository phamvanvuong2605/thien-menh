// Kiểm thao tác thật trên trang bằng trình duyệt.   node lab/the-co/tests/trang.cjs [thư mục ảnh]
const { chromium } = require('playwright'); const path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), loi = [], url = 'file://' + path.resolve(__dirname, '../cua-con-mo.html'), anh = process.argv[2];
  for (const [ten, w, h] of [['may-tinh', 1200, 900], ['dien-thoai', 390, 844]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', deviceScaleFactor: anh ? 2 : 1 })).newPage(); p.on('pageerror', (e) => loi.push(e.message));
    const cho = async () => { await p.waitForTimeout(450); await p.waitForFunction(() => document.body.dataset.xong === '1', null, { timeout: 60000 }); };
    const chu = (s) => p.locator(s).innerText();
    await p.goto(url); await cho(); if (anh) await p.screenshot({ path: `${anh}/${ten}.png`, fullPage: true });
    assert.equal(await p.locator('.hoi').count(), 2, 'mẫu đầu phải hỏi hai chỗ im lặng');
    // kéo thời gian: cửa khép dần, khả năng không tăng
    const truoc = await chu('#kq'); await p.locator('#keo').focus(); for (let i = 0; i < 8; i++) await p.keyboard.press('ArrowRight');
    assert.ok(await p.locator('.hang.khep').count() > 0); assert.notEqual(await chu('#kq'), truoc); if (anh) await p.screenshot({ path: `${anh}/${ten}-keo.png` });
    // trả lời ngay tại chỗ: phải đợi 20 ngày thì việc ấy gấp hơn
    await p.fill('#tl0', '20'); await p.locator('.hoi').first().getByText('Ghi').click(); await cho();
    assert.equal(await p.locator('.hoi').count(), 1); assert.equal(await p.locator('#mau9').getAttribute('aria-pressed'), 'true');
    // tải lại còn nguyên
    await p.reload(); await cho(); assert.equal(await p.inputValue('#dk1dos'), '20');
    // kể chuyện mới từ trắng, có ký tự lạ, rồi thêm và bỏ điều kiện
    await p.click('#xoa'); await cho(); await p.click('#mau9'); await cho();
    await p.fill('#ten', '<b>Thi</b> "lái" & xe'); await p.fill('#dk0ten', '<i>Bằng</i>'); await p.fill('#dk0v', 'Nộp đơn'); await p.click('label:has(#dk0do-1)'); await cho(); await p.fill('#dk0dos', '9'); await cho();
    assert.match(await chu('#loi'), /Nộp đơn/); assert.equal(await p.locator('#loi i, #cua i i, #viec i').count(), 0);
    await p.click('#them'); await cho(); assert.equal(await p.locator('fieldset').count(), 2); await p.click('[data-bo="1"]'); await cho(); assert.equal(await p.locator('fieldset').count(), 1);
    // chỉ một việc nhẹ, còn dài ngày: không được giục
    await p.click('label:has(#dk0do-0)'); await cho(); assert.match(await chu('#loi'), /Chưa có gì gấp/); await p.click('label:has(#dk0do-1)'); await cho();
    // không còn kịp thì nói đã khép; đã chắc hết thì nói đã chắc
    await p.fill('#dk0dos', '300'); await cho(); assert.match(await chu('#loi'), /đã khép/); await p.click('label:has(#dk0tt-2)'); await cho(); assert.match(await chu('#loi'), /đều đã chắc/);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'tràn ngang');
  }
  await b.close(); assert.deepEqual(loi, []); console.log('trang: đạt');
})().catch((e) => { console.error(e); process.exit(1); });
