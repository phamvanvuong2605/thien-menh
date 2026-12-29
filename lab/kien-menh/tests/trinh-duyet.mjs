// G5. Chạy trong Chromium thật: node lab/kien-menh/tests/trinh-duyet.mjs  (Playwright cài sẵn trong môi trường)
import {createRequire} from 'node:module';import assert from 'node:assert/strict';import {serve} from '../../../tools/serve.js';
const {chromium}=createRequire('/opt/')('playwright');
const may=serve({port:0});await new Promise(r=>may.listening?r():may.once('listening',r));
const U=`http://127.0.0.1:${may.address().port}/lab/kien-menh/index.html`,b=await chromium.launch(),loi=[],ra=[];
const moi=async(o={},truoc)=>{const c=await b.newContext({viewport:{width:390,height:844},...o});c.setDefaultTimeout(6000);const p=await c.newPage();p.on('pageerror',e=>loi.push(e.message));p.on('console',m=>m.type()==='error'&&loi.push(m.text()));
  const xa=[];p.on('request',r=>{if(!r.url().startsWith(U.slice(0,U.indexOf('/lab')))&&!/^(blob|data):/.test(r.url()))xa.push(r.url());});p.xa=xa;if(truoc)await p.addInitScript(truoc);await p.goto(U);return p;};
const nhan=(p,t)=>p.locator(`label:has-text("${t}")`).first().click();
const tran=async p=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,'tràn ngang');
const chi=async(p,t='Đứng lớp dạy được bọn trẻ trong xóm')=>{await p.fill('#text',t);await nhan(p,'Vào việc thật');await nhan(p,'Khoảng 5');await p.click('text=Mở đường');};
const ca={
 async 'bước đầu trong tám lần chạm và hai ô gõ; tải lại còn nguyên'(){
  const p=await moi();let cham=0,go=0;const c=async f=>{cham++;await f;};
  await p.fill('#text','Đứng lớp dạy được bọn trẻ trong xóm');go++;
  await c(nhan(p,'Vào việc thật'));await c(nhan(p,'Khoảng 5'));await c(p.click('text=Mở đường'));await tran(p);
  await c(p.click('.nhay'));await p.waitForTimeout(500);await c(p.click('text=Nhận bước này'));
  await c(p.locator('.goi button').first().click());if((await p.inputValue('[name=dat]')).includes('…')){await p.fill('[name=dat]','Sáu em ngồi hết buổi');go++;}
  await c(p.click('dialog >> text=Bắt đầu'));await p.waitForSelector('text=Đang làm');
  ra.push(`tới bước đầu: ${cham} chạm, ${go} ô gõ`);assert.ok(cham<=8&&go<=2);
  await p.reload();await p.waitForSelector('text=Ghi điều đã xảy ra');assert.deepEqual(p.xa,[],'có lời gọi mạng ra ngoài');
 },
 async 'ghi cả nhánh chưa làm lẫn nhánh làm đủ mà hỏng; phân định khác nhau'(){
  const p=await moi();await chi(p);
  const mot=async(lam,kq)=>{await p.click('.den.phai >> nth=0');await p.click('text=Làm một bước ở đây');await p.fill('[name=viec]','Dạy thử một buổi');if(await p.locator('[name=cach]').count())await p.fill('[name=cach]','cách '+Math.random());
   await p.fill('[name=dat]','Sáu em ngồi hết');await p.click('dialog >> text=Bắt đầu');await p.click('text=Ghi điều đã xảy ra');await p.locator(`label:has([value="${lam}"])`).click();
   if(kq)await p.locator(`label:has([name=kq][value="${kq}"])`).click();if(lam!=='du')await nhan(p,'Bước quá lớn');if(kq)await nhan(p,'Thực tại đáp lại');await p.click('text=Ghi vào sổ');return p.locator('dialog').innerText();};
  assert.match(await mot('chua'),/Cắt tới mức/);await p.click('.dong');assert.match(await mot('du','khong'),/không muốn thêm|chưa có|còn thiếu|Một buổi không vui/);await p.click('.dong');
  await p.click('text=Sổ');assert.match(await p.locator('dialog').innerText(),/Chưa làm/);
 },
 async 'soi chỗ kẹt rồi dựng bản đồ theo tầng bị nghi'(){
  const p=await moi();await p.click('text=Tôi đã gắng sức lâu');
  for(const t of ['Vẫn muốn, kể cả','Có, nhưng sẽ không tự gánh'])await p.locator(`dialog button:has-text("${t}")`).click();
  while(await p.locator('[data-l="soi-tra"]').count())await p.locator('[data-l="soi-tra"]').first().click();
  assert.match(await p.locator('.thang .nghi').innerText(),/Điều kiện/);await p.click('text=Dựng bản đồ từ đây');await chi(p);assert.match(await p.locator('.lo').innerText(),/Đi cùng người đã có phần mình thiếu/);
 },
 async 'chưa rõ mình muốn gì: một dấu vết là đủ'(){const p=await moi();await p.click('text=Tôi chưa biết mình muốn');await p.fill('[name=b]','sửa đồ điện');await p.click('text=Dùng dấu vết này');assert.match(await p.inputValue('#text'),/sửa đồ điện/);await nhan(p,'Có người thật dùng');await p.click('text=Mở đường');assert.match(await p.locator('.lo').innerText(),/Đi sang từ điều mình đã mạnh/);},
 async 'AI mách: thấy trước điều rời máy, lời AI nằm trong sương, mã độc thành chữ'(){
  const p=await moi({},()=>{window.claude={use:async n=>n==='sample'?async t=>{window.gui=t;return {text:JSON.stringify({nhanDinh:'x',dieuKien:[{ma:'a',ten:'<img src=x onerror=alert(1)>Có lớp',loai:'moi-truong',do:'đếm số buổi trong hai tuần'},{ma:'b',ten:'Biết giữ trật tự',loai:'nang-luc',do:'đếm số lần phải dừng lớp'}],lo:[{ten:'Đường lạ',y:'nhờ vậy',can:['a','b'],la:true}]})};}:null};});
  assert.match(await p.locator('form').first().innerText(),/gửi tới Claude, chỉ một lần này/);await p.fill('#text','Đứng lớp dạy được bọn trẻ trong xóm');await nhan(p,'Vào việc thật');await nhan(p,'Khoảng 5');await p.click('text=Mở đường không cần AI');assert.equal(await p.evaluate(()=>window.gui),undefined,'chọn không cần AI thì không được gửi gì');await p.click('text=Mở thêm đường khác');const thay=await p.locator('.gui').innerText();await p.click('text=Gửi và nhờ mách');await p.waitForSelector('text=1 con đường tới đó');
  assert.match(thay,/Đứng lớp dạy được/);assert.ok((await p.evaluate(()=>window.gui)).includes('Đứng lớp dạy được'));await p.click('text=Xem trên bản đồ');assert.equal(await p.locator('main img').count(),0);assert.equal(await p.locator('.den.vung').count(),0);await tran(p);},
 async 'mở đường cùng AI ngay từ đầu: bước đầu là việc riêng cho người này, kèm dấu hiệu và lời an toàn'(){
  const p=await moi({},()=>{window.claude={use:async n=>n==='sample'?async t=>{window.gui=t;return {text:JSON.stringify({loi:'Giữ được lớp mới là chỗ khó.\n\nBọn trẻ đã quen mặt bạn.',anToan:'Báo cha mẹ các em trước',buocDau:{ma:'b',viec:'Chiều thứ bảy, mời sáu em ra sân đình, kể một truyện mười phút rồi hỏi lại từng em.',vi:'Cho biết giữ được lớp hay không.',dat:'Bốn em kể lại được',bac:'Dưới hai em',gio:2},dieuKien:[{ma:'a',ten:'Có chỗ và giờ',loai:'moi-truong',vai:'nen',do:'đếm số buổi trống trong hai tuần',dat:'2 buổi',bac:'0 buổi'},{ma:'b',ten:'Giữ được lớp',loai:'nang-luc',vai:'mui',do:'đếm số lần phải dừng lớp',dat:'ít hơn 3',bac:'từ 6'},{ma:'c',ten:'Có người dạy kèm',loai:'con-nguoi',vai:'nen',do:'hỏi cô giáo cũ một câu',dat:'nhận lời',bac:'từ chối'}],lo:[{ten:'Lớp ở sân đình',y:'nhờ vậy',can:['a','b'],doi:'x',vo:'y',la:true},{ten:'Phụ giảng trước',y:'nhờ kia',can:['a','c'],doi:'x',vo:'y'}],hoiLai:''})};}:null};});
  await p.fill('#text','Đứng lớp dạy được bọn trẻ trong xóm');await p.fill('#hoan','Tôi bán tạp hóa cạnh sân đình.');await nhan(p,'Vào việc thật');await nhan(p,'Khoảng 5');await p.click('button:has-text("Mở đường cùng AI")');await p.waitForSelector('text=2 con đường tới đó');
  assert.match(await p.evaluate(()=>window.gui),/cạnh sân đình/);await p.click('text=Xem trên bản đồ');const m=await p.locator('.buoc').innerText();assert.match(m,/mời sáu em ra sân đình/);assert.match(m,/Bốn em kể lại được/);assert.match(m,/Báo cha mẹ/);assert.equal(await p.locator('.den.vung').count(),0);
  await p.click('text=Nhận bước này');await p.click('dialog >> text=Bắt đầu');await p.waitForSelector('text=Đang làm');assert.match(await p.locator('.buoc').innerText(),/Báo cha mẹ/,'lời an toàn phải còn khi đang làm');await tran(p);},
 async 'đổi sang điều khác hẳn thì bản đồ mới; bỏ đèn đang có bước mở không vỡ trang; khôi phục được'(){
  const p=await moi();await chi(p);await p.click('text=Nhận bước này');await p.fill('[name=dat]','x');await p.click('dialog >> text=Bắt đầu');await p.waitForSelector('text=Đang làm');
  await p.click('text=Thôi bước này');await p.waitForSelector('text=Nhận bước này');await p.click('text=Khác');await p.locator('dialog [data-l="sua-chi"]').click();await p.fill('dialog [name=text]','Mở quán cà phê sách ở quê');await nhan(p,'Một điều khác hẳn');await p.locator('dialog #p-phan label').nth(1).click();await p.locator('dialog form button.chinh').click();
  await p.waitForSelector('h1:has-text("Mở quán cà phê sách"), h2:has-text("Mở quán cà phê sách"), main:has-text("Mở quán cà phê sách")');assert.equal(await p.locator('.den.vung').count(),0);await tran(p);},
 async 'quay lại hỏi AI kèm sổ: thấy trước điều rời máy, nhận được việc kế, lời AI nằm trong sổ'(){
  const p=await moi({},()=>{window.claude={use:async n=>n==='sample'?async t=>{window.gui=t;const id=/\[(k-[a-z-]+)\] Làm được/.exec(t)?.[1]??'k-loi';return {text:JSON.stringify({loi:'Sổ cho thấy bạn đã làm đủ một buổi và chưa giữ được lớp.\n\nĐổi cách, đừng gắng thêm.',buocKe:{id,cach:'có người phụ',viec:'Nhờ một chị trong xóm ngồi cuối lớp suốt buổi thứ bảy tới.',vi:'x',dat:'Bốn em ngồi hết',bac:'Dưới hai em'},hoiLai:''})};}:null};});
  await p.fill('#text','Đứng lớp dạy được bọn trẻ trong xóm');await nhan(p,'Vào việc thật');await p.click('text=Mở đường không cần AI');await p.click('text=Nhận bước này');await p.fill('[name=dat]','x');await p.click('dialog >> text=Bắt đầu');await p.click('text=Ghi điều đã xảy ra');await p.locator('label:has([value="du"])').click();await p.locator('label:has([name=kq][value="khong"])').click();await nhan(p,'So với lần trước');await p.fill('[name=loi]','ba em bỏ về giữa buổi');await p.click('text=Ghi vào sổ');
  await p.click('dialog >> text=Hỏi AI, kèm sổ');await p.fill('#hoi-nhan','Chắc em không có khiếu');await p.click('text=Những gì sẽ rời máy');assert.match(await p.locator('dialog .gui').innerText(),/ba em bỏ về/);await p.click('text=Gửi cùng cuốn sổ');await p.waitForSelector('text=Đọc sổ của bạn, AI nói');
  const g=await p.evaluate(()=>window.gui);assert.match(g,/ba em bỏ về/);assert.match(g,/không có khiếu/);await tran(p);await p.click('text=Nhận việc này');await p.click('dialog >> text=Bắt đầu');await p.waitForSelector('text=Đang làm');assert.equal(await p.locator('.den.vung').count(),0);await p.click('text=Sổ');assert.match(await p.locator('dialog').innerText(),/Đã hỏi AI: Chắc em không có khiếu/);},
 async 'gõ dở rồi tải lại vẫn còn; mở đường xong thì xóa bản nháp'(){const p=await moi();await p.fill('#text','Bơi qua sông');await p.fill('#hoan','Tôi ở ven sông Hậu');await p.reload();assert.equal(await p.inputValue('#text'),'Bơi qua sông');assert.equal(await p.inputValue('#hoan'),'Tôi ở ven sông Hậu');await chi(p);assert.equal(await p.evaluate(()=>localStorage.getItem('kien-menh.lab.v1.nhap')),null);},
 async 'sáu hành trình mẫu chạy hết tuần, không ghi đè bản đồ của người dùng'(){const p=await moi({viewport:{width:1280,height:860}});await chi(p);for(let i=0;i<6;i++){await p.click('text=Khác');await p.click('text=Xem một hành trình mẫu');await p.locator('[data-l="xem-mau"]').nth(i).click();const m=+await p.getAttribute('#tuan','max');for(let t=0;t<=m;t+=2)await p.fill('#tuan',String(t));await tran(p);await p.click('text=Về bản đồ của tôi');}assert.match(await p.locator('.dinh').innerText(),/Đứng lớp/);},
 async 'chỉ dùng bàn phím vẫn tới bước đầu; 320px không tràn'(){const p=await moi({viewport:{width:320,height:640}});await p.focus('#text');await p.keyboard.type('Bơi qua sông');await p.keyboard.press('Tab');await p.keyboard.press('Space');await p.keyboard.press('Tab');await p.keyboard.press('Space');
  await p.focus('.nut.chinh');await p.keyboard.press('Enter');await tran(p);await p.focus('[data-l="nhan"]');await p.keyboard.press('Enter');await p.fill('[name=dat]','x');await p.keyboard.press('Enter');await p.waitForSelector('text=Đang làm');await tran(p);},
 async 'bản lưu hỏng không bị ghi đè'(){const p=await moi({},()=>{if(!sessionStorage.x){localStorage.setItem('kien-menh.lab.v1','{hong');sessionStorage.x=1;}});await p.waitForSelector('text=Bản đồ cũ không đọc được');await chi(p);assert.equal(await p.evaluate(()=>localStorage.getItem('kien-menh.lab.v1')),'{hong');},
 async 'đổi đường giữ đèn chung; đặt khát vọng xuống được'(){const p=await moi();await chi(p);await p.click('text=Chọn đường này');await p.locator('[data-l="xem-lo"]').nth(1).click();await p.click('text=Đổi sang đường này');assert.match(await p.locator('.lo').innerText(),/đang đi/);}
};
const kq=await Promise.all(Object.entries(ca).map(async([t,f])=>{try{await f();return [t,true];}catch(e){return [t,false,e.message.split('\n').slice(0,4).join(' ')];}}));
for(const [t,ok,m] of kq)console.log(ok?'đạt ':'HỎNG',t,m??'');console.log(...ra,'| lỗi trang:',loi.length?loi:'không');
await b.close();may.close();process.exitCode=kq.every(x=>x[1])&&!loi.length?0:1;
