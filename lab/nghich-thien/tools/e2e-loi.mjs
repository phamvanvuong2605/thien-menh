// Những lỗi thao tác từng gặp, thử lại bằng sự kiện chuột và phím thật: node tools/app-shot.mjs tools/e2e-loi.mjs 640 360
export default async page=>{
  const ok=(name,v)=>{console.log(v?'đạt ':'HỎNG',name);if(!v)process.exitCode=1;},ev=s=>page.evaluate(s),nap=ms=>page.waitForTimeout(ms);
  const wait=async(expr,ms=30000)=>{const end=Date.now()+ms;while(Date.now()<end){if(await ev(expr))return true;await nap(50);}return false;};
  ok('Màn tên không có nút Tùy chỉnh lạc chỗ',await ev(`getComputedStyle(document.querySelector('#corner')).visibility==='hidden'`));
  await page.click('[data-enter=mute]');await nap(1500);
  // chuột: giữ trái rồi nhấn phải, nhả ngược thứ tự
  await page.mouse.move(320,120);await page.mouse.down();await nap(80);await page.mouse.down({button:'right'});await wait('NT.w.hero.guarding',4000);ok('Giữ chuột trái rồi nhấn phải vẫn vào thế đỡ',await ev('NT.w.hero.guarding'));
  await page.mouse.up();await nap(60);await page.mouse.up({button:'right'});await nap(500);ok('Nhả chuột xong thì thôi đỡ',!(await ev('NT.w.hero.guarding')));
  // mở và đóng Tùy chỉnh bằng chuột rồi lướt bằng phím cách
  await page.click('#open-menu');await nap(300);await page.click('.sheet .row button');await nap(300);
  await ev(`NT.w.hero.x=0;NT.w.hero.z=640`);await page.keyboard.down('KeyD');await nap(150);await page.keyboard.press('Space',{delay:60});await wait('NT.w.hero.stamina<99',3000);ok('Đóng Tùy chỉnh rồi, phím cách vẫn là lướt',await ev('NT.panel')===null&&await ev('NT.w.hero.stamina<99'));await page.keyboard.up('KeyD');
  // dồn phím cách lúc bảng khắc lời bật ra
  const fell=`{const w=NT.w,h=w.heron;w.hero.x=120;w.hero.z=150;w.hero.hp=1;h.engaged=true;h.attention=1;h.respect=1;h.next=w.t}`;await ev(fell);
  await wait('NT.w.hero.mode==="down"');await wait('NT.panel==="vow"');for(let i=0;i<4;i++){await page.keyboard.press('Space');await nap(70);}
  ok('Dồn phím cách không tự khắc lời',await ev('NT.panel')==='vow'&&await ev('NT.data.vow')===null);await nap(700);await page.keyboard.press('Escape');await nap(200);if(await ev('NT.panel'))await page.click('.sheet button:last-of-type');
  // xóa ký ức đúng lúc màn tối
  await ev(fell);await wait('NT.w.hero.mode==="down"&&NT.w.hero.until-NT.w.t<1');await page.keyboard.press('Escape');await wait('NT.panel==="menu"',4000);await ev(`[...document.querySelectorAll('.sheet button')].find(b=>b.textContent.startsWith('Xóa')).click()`);await nap(300);await ev(`[...document.querySelectorAll('.sheet button')].find(b=>b.textContent==='Xóa').click()`);
  await nap(1500);ok('Xóa ký ức lúc màn tối không kẹt màn đen',+(await ev(`getComputedStyle(document.querySelector('#veil')).opacity`))<.1);
  // xong bài rồi mở chạy mẫu, trở lại vẫn được lên trạng thái
  await ev(`NT.w.trained=[];NT.w.hero.x=-560;NT.w.hero.z=350;NT.w.hero.hp=3`);await nap(300);await page.keyboard.press('KeyE');await wait('NT.w.activity?.id==="tinh"',4000);await ev('NT.w.activity.count=3;NT.w.activity.calm=1');
  const t0=Date.now();while(Date.now()-t0<30000&&!(await ev('NT.data.lapse'))){await ev('(()=>{const a=NT.w.activity,p=a?.drop;if(p?.locked){NT.w.hero.x=p.x+70}})()');await nap(25);}
  ok('Xong bài thì ghi nợ đoạn chuyển trạng thái',await ev('NT.data.lapse')===1);await ev(`NT.startDemo(2,'plant')`);await nap(600);await page.keyboard.press('Escape');
  ok('Cắt ngang bằng chạy mẫu vẫn được sang Luyện Khí',await wait('NT.panel==="lapse"&&NT.w.state===1',9000));
};
