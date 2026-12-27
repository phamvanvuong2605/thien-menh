// Kiểm thử trình duyệt: giao diện, phím, lưu, khép ngày, phòng thử, màn hình chạm. node tools/e2e.mjs [nhóm] [trang]
// Đồng hồ do bài thử đẩy (?tay) để kết quả không phụ thuộc tốc độ máy; nhóm "that" chạy đồng hồ thật.
import {createRequire} from 'node:module';import {chay} from './may-chu.mjs';import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright'),chon=process.argv[2]||'tat-ca';
const sv=await chay(),goc=process.argv[3]||`http://127.0.0.1:${sv.address().port}/lab/khai-dao/index.html`;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});let hong=0;
const mo=async(o={},tay=true)=>{const c=await b.newContext({viewport:{width:800,height:450},...o}),p=await c.newPage();p.loi=[];p.on('pageerror',e=>p.loi.push(e.message));p.on('console',m=>{if(m.type()==='error')p.loi.push(m.text());});p.on('request',r=>{const u=r.url();if(!u.startsWith(new URL(goc).origin)&&!/^(data|blob|file):/.test(u))p.loi.push('gọi ra ngoài: '+u);});
  await p.goto(goc+(tay?'?tay':''));await p.waitForFunction('window.ok===1',null,{timeout:40000});assert.equal(await p.evaluate('window.loiMo||null'),null);p.buoc=(n,dt=.05)=>p.evaluate(([n,dt])=>{for(let k=0;k<n;k++)khaiDao.tien(dt);},[n,dt]);p.w=f=>p.evaluate(`(w=>${f})(khaiDao.w)`);p.kieu=()=>p.evaluate('khaiDao.kieu');return p;};
const viec={
  async choi(){ // vào, đi, nhảy, đọc, dừng, vọng
    const p=await mo();await p.buoc(1);assert.equal(await p.textContent('#vao'),'Bước vào núi');await p.click('#vao');await p.buoc(3);assert.equal(await p.kieu(),'choi');
    const x0=await p.w('w.h.x');await p.keyboard.down('ArrowRight');await p.buoc(16);await p.keyboard.up('ArrowRight');assert.ok(await p.w('w.h.x')>x0+120,'phím phải phải đưa người đi');
    await p.keyboard.press('ArrowUp');await p.buoc(3);assert.ok(await p.w('w.h.y')>75,'nhấn nhanh vẫn phải nhảy');await p.buoc(24);
    await p.keyboard.press('KeyJ');await p.buoc(2);assert.equal(await p.w('!!w.h.don||w.h.tt==="danh"'),true,'J phải chém');await p.buoc(14);
    await p.keyboard.press('Escape');assert.equal(await p.kieu(),'tam');const t=await p.w('w.t');await p.buoc(6);assert.equal(await p.w('w.t'),t,'mở bảng thì thời gian phải dừng');
    for(let i=0;i<12;i++)await p.keyboard.press('Tab');assert.ok(await p.evaluate("document.querySelector('#tam').contains(document.activeElement)"),'tiêu điểm phải ở trong bảng');
    await p.keyboard.press('Escape');assert.equal(await p.kieu(),'choi');await p.keyboard.press('KeyV');assert.equal(await p.kieu(),'vong');assert.match(await p.textContent('#vong .loi'),/Chưa nhìn thấy gì/);await p.keyboard.press('KeyV');assert.equal(await p.kieu(),'choi');
    assert.deepEqual(p.loi,[]);await p.context().close();},
  async khep(){ // khép ngày, tải lại, đọc lại điều đã để dành; câu ngoài đời không tự hiện ra
    const p=await mo(),manh="JSON.stringify([w.canh,w.huyet,w.y,w.h.khiMax,w.h.mauMax])";await p.click('#vao');await p.buoc(2);await p.evaluate("khaiDao.w.h.x=-60");await p.buoc(2);assert.equal(await p.locator('#nhac').isHidden(),true,'chưa có chuyện thì chưa mời khép ngày');
    await p.evaluate("khaiDao.w.kySu('huyet',{id:'huyet-am'})");await p.buoc(2);assert.match(await p.textContent('#nhac'),/Khép lại hôm nay/);await p.keyboard.press('KeyE');await p.buoc(2);assert.equal(await p.kieu(),'tam');assert.match(await p.textContent('#tam'),/Thở trọn một hơi/);
    await p.fill('[aria-label^="Việc đầu tiên của lần tới, tự"]','Thử đỡ thay vì né.');await p.fill('#nk-khi','pha xong ấm trà tối');await p.fill('#nk-lam','đọc hai trang sách');assert.equal(await p.kieu(),'tam','gõ chữ không được điều khiển nhân vật');
    await p.click('text=Khép ngày, nghỉ');assert.equal(await p.kieu(),'trang');await p.reload();await p.waitForFunction('window.ok===1');assert.match(await p.textContent('#de-danh'),/Thử đỡ thay vì né/);assert.equal(await p.textContent('#vao'),'Đi tiếp');
    await p.click('#vao');await p.buoc(30);await p.waitForTimeout(1200);assert.equal(await p.kieu(),'choi','câu ngoài đời không được tự bật lên');assert.match(await p.w('w.viec.chu'),/Thử đỡ thay vì né/,'việc để dành phải còn sau khi vào núi');const truoc=await p.w(manh);
    await p.evaluate("document.querySelector('#nut-than').click()");await p.click('text=Những ngày đã khép');assert.match(await p.textContent('#tam'),/Thở trọn một hơi/);await p.click('text=Vết khắc của bạn');assert.match(await p.textContent('#tam'),/Khi pha xong ấm trà tối, tôi sẽ đọc hai trang sách/);assert.equal(await p.locator('text=Đã làm').count(),0);
    await p.click('text=Khắc thành một dòng');assert.equal(await p.w('w.ngoaiKia'),null);assert.match(await p.w('w.loi.at(-1).chu'),/đọc hai trang sách/);assert.equal(await p.w(manh),truoc,'việc ngoài đời không được đổi thành sức mạnh');
    await p.click('[aria-label^="Xóa dòng"]');assert.equal(await p.w('w.loi.length'),0,'người chơi phải xóa được');
    assert.deepEqual(p.loi,[]);await p.context().close();},
  async luu(){ // phòng thử tách khóa, xuất/nạp, mã hỏng, xóa hai bước
    const p=await mo(),khoa=()=>p.evaluate("Object.keys(localStorage).sort()");await p.click('#vao');await p.buoc(2);await p.evaluate("khaiDao.w.lanDau.dau=1");await p.click('#nut-than');await p.click('text=Lưu và về trang mở');const that=await p.evaluate("localStorage['thien-menh.lab.khai-dao.v1']");assert.ok(that);
    await p.click('#mo-thu');await p.click('[data-gd=cau]');await p.buoc(3);assert.equal(await p.w('w.canh'),2);await p.evaluate("document.querySelector('#nut-than').click()");await p.click('text=Lưu và về trang mở');assert.equal(await p.evaluate("localStorage['thien-menh.lab.khai-dao.v1']"),that,'phòng thử không được chạm vào hành trình thật');
    assert.ok((await khoa()).every(k=>k.startsWith('thien-menh.lab.khai-dao.')),'chỉ dùng khóa riêng: '+await khoa());
    await p.click('#vao');await p.buoc(2);await p.click('#nut-than');await p.click('.the-muc >> text=Thiết đặt');await p.click('text=Lấy mã');const ma=await p.inputValue('textarea');assert.ok(JSON.parse(ma));await p.fill('textarea','{"hong":1}');await p.click('text=Nạp mã');assert.match(await p.textContent('#tam'),/vẫn nguyên/);
    const m2=JSON.parse(ma);m2.canh=1;await p.fill('textarea',JSON.stringify(m2));await p.click('text=Nạp mã');assert.equal(await p.kieu(),'choi');
    await p.evaluate("document.querySelector('#nut-than').click()");await p.click('text=Lưu và về trang mở');await p.click('#mo-dat');await p.click('text=Xóa hành trình');assert.ok(await p.evaluate("!!localStorage['thien-menh.lab.khai-dao.v1']"),'một lần bấm chưa được xóa');await p.click('text=Bấm lần nữa');assert.equal(await p.textContent('#vao'),'Bước vào núi');
    assert.deepEqual(p.loi,[]);await p.context().close();},
  async y(){ // bảng ý × thế, vọng, thiết đặt, âm thanh
    const p=await mo();await p.click('#mo-thu');await p.click('[data-gd=luyen-khi-y]');await p.buoc(4);await p.keyboard.press('Tab');assert.equal(await p.locator('.bang td button').count(),16);await p.click('[data-o="thu.son"]');assert.match(await p.textContent('#ta-chieu'),/Bất Động/);
    assert.equal(await p.w('Object.values(w.the).filter(Boolean).length'),2,'Luyện Khí chỉ mang hai ý');assert.equal(await p.w('w.the.thu'),'son');await p.keyboard.press('Escape');
    await p.click('#nut-vong');await p.buoc(4);assert.ok(await p.locator('#vong .moc button').count()>=1);await p.click('#vong .chinh');assert.ok(await p.w('!!w.vong'));assert.equal(await p.kieu(),'choi');
    await p.click('#nut-than');await p.click('.the-muc >> text=Thiết đặt');await p.fill('input[type=range]','60');await p.check('text=Nhẹ tay');assert.equal(await p.w('w.nheTay'),true);await p.keyboard.press('Escape');await p.buoc(4);assert.equal(await p.evaluate('khaiDao.am.san'),true);
    await p.keyboard.press('KeyK');await p.buoc(14);assert.ok((await p.evaluate('khaiDao.am.daPhat')).length>0,'bật tiếng thì chiêu phải kêu');assert.deepEqual(p.loi,[]);await p.context().close();},
  async cham(){ // điện thoại nằm ngang và đứng
    for(const v of [{width:844,height:390},{width:390,height:844}]){const p=await mo({viewport:v,hasTouch:true,isMobile:true});await p.tap('#vao');await p.buoc(3);assert.equal(await p.evaluate('document.body.dataset.nhap'),'cham');
      const h=await p.locator('.de').boundingBox(),c=await p.context().newCDPSession(p),X=h.x+h.width/2,Y=h.y+h.height/2,x0=await p.w('w.h.x');await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:X,y:Y}]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:X+45,y:Y}]});await p.buoc(12);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.ok(await p.w('w.h.x')>x0+80,'cần trái phải đi được');
      await p.buoc(6);await p.tap('[data-p=nhay]');await p.buoc(3);assert.ok(await p.w('w.h.y')>75);assert.ok(await p.evaluate("[...document.querySelectorAll('#cham button:not([hidden]),#tren button')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.width>=40;})"),'nút phải nằm trọn trong màn');
      await p.tap('#nut-than');assert.ok(await p.evaluate("document.querySelector('.tam').getBoundingClientRect().right<=innerWidth+1"));assert.deepEqual(p.loi,[]);await p.context().close();}},
  async that(){ // đồng hồ thật, độ phân giải nhỏ
    const p=await mo({viewport:{width:480,height:270}},false);await p.click('#vao');const x0=await p.w('w.h.x');await p.keyboard.down('KeyD');await p.waitForTimeout(3500);await p.keyboard.up('KeyD');assert.ok(await p.w('w.h.x')>x0+60);assert.deepEqual(p.loi,[]);await p.context().close();}
};
const ds=chon==='tat-ca'?Object.keys(viec):chon.split(',');
await Promise.all(ds.map(async n=>{const t=Date.now();try{await viec[n]();console.log('đạt ',n,Date.now()-t+'ms');}catch(e){hong++;console.log('HỎNG',n,e.message.slice(0,700));}}));
await b.close();sv.close();process.exit(hong?1:0);
