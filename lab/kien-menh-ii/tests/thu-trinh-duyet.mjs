// Đi thử trong trình duyệt thật. Cần máy chủ tĩnh ở gốc repo:  python3 -m http.server 8141
//   node tests/thu-trinh-duyet.mjs [thư mục ảnh]
import {createRequire} from 'node:module';
const {chromium}=createRequire('/opt/')('playwright'),GOC=process.env.GOC??'http://127.0.0.1:8141/lab/kien-menh-ii/index.html',ANH=process.argv[2];
let dat=0,hong=0;const la=(t,x)=>{x?dat++:hong++;console.log((x?'  đạt  ':'  HỎNG ')+t);};
const b=await chromium.launch(),loi=[];
const trangMoi=async(w=390,them)=>{const c=await b.newContext({viewport:{width:w,height:844},deviceScaleFactor:ANH?2:1});const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>loi.push(e.message));p.on('console',m=>m.type()==='error'&&loi.push(m.text()));await p.clock.install({time:new Date('2027-01-04T09:00:00')});if(them)await p.addInitScript(them);await p.addInitScript(()=>{window.__bam=0;addEventListener('click',()=>window.__bam++,true);});await p.goto(GOC);return p;};
const chup=async(p,ten)=>{if(ANH)await p.screenshot({path:`${ANH}/${ten}.png`});};
const tran=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
const deNhau=p=>p.evaluate(()=>{const r=[...document.querySelectorAll('.moc,.da')].map(e=>[e.textContent.slice(0,30),e.getBoundingClientRect()]);const o=[];for(let i=0;i<r.length;i++)for(let j=0;j<i;j++){const a=r[i][1],b=r[j][1];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>6&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>6)o.push(r[i][0]+' × '+r[j][0]);}return o;});
const sang=async(p,ngay)=>{await p.clock.setFixedTime(new Date(ngay+'T09:00:00'));await p.reload();};
const AI=`window.__goi=[];window.claude={use:async n=>n!=='sample'?null:async(t,o)=>{window.__goi.push(t);if(t.startsWith('Đọc lời một người'))return {text:/nhẹ gánh/.test(t)?'{"muc":"do","loai":"tu-hai"}':'{"muc":"","loai":""}'};
 return {text:JSON.stringify({loi:'Bạn sửa điện nước mười lăm năm mà chưa ai ngoài xóm biết. Chỗ ấy đáng làm trước.\\n\\nTôi đoán khách quen sẽ chịu trả theo năm. Chưa chắc.',buoc:{viec:'Tối nay nhắn ba khách cũ: "Anh có muốn em coi đường ống mỗi năm một lần không?"',kieu:'that',cach:'mời khách cũ',nham:'khách chịu trả theo năm',duoc:'một người hỏi giá',chua:'không ai hỏi giá',ngay:5,gio:1},hoi:['Mỗi tuần bạn rảnh mấy buổi?'],nghe:[{loai:'chi',text:'Có tiệm nhỏ của mình',trich:'muốn mở tiệm nhỏ'},{loai:'co',text:'Nghề điện nước mười lăm năm',loaiDieu:'nang-luc',trich:'làm điện nước mười lăm năm'},{loai:'co',text:'Có vợ giỏi',trich:'vợ giỏi buôn bán'}],cua:[{text:'Coi đường ống theo năm',nho:'khách quen đã tin',ai:'ba khách cũ',thu:'hỏi giá',doi:'bớt việc lẻ',co:['Nghề điện nước mười lăm năm'],thieu:['khách chịu trả theo năm']},{text:'Đứng chung tiệm vật tư',nho:'họ cần thợ',ai:'chủ tiệm',doi:'chia tiền',co:['Nghề điện nước mười lăm năm'],thieu:[]}],nguy:''})};}};`;
const KE='Tôi làm điện nước mười lăm năm ở Long Xuyên, muốn mở tiệm nhỏ mà chưa có vốn.';
try{
 {const p=await trangMoi(390,AI);await chup(p,'1-mo');la('màn đầu không tràn ngang',await tran(p));
  await p.fill('#o-ke',KE);await p.click('text=Kể xong rồi');await p.waitForSelector('text=Hỏi AI');await chup(p,'2-nghe');
  await p.click('[data-l=goi-ai]');await p.waitForSelector('.loi');await chup(p,'3-dap');if(ANH)await p.screenshot({path:ANH+'/3-dap-dai.png',fullPage:true});
  la('điều AI bịa (không có trong lời kể) bị bỏ',!(await p.textContent('.goi')).includes('Có vợ giỏi'));
  await p.click('text=Nhận việc này');const bam=await p.evaluate(()=>window.__bam);la(`từ lúc mở tới việc đầu tiên: ${bam} lần bấm, 1 ô viết (trần 5)`,bam<=5);await p.click('text=Ghi vào sổ');await p.waitForSelector('.moc.cua');await p.waitForTimeout(300);await chup(p,'4-canh');if(ANH)await p.screenshot({path:ANH+'/4-canh-dai.png',fullPage:true});
  la('hai lối hiện trên bản đồ',await p.locator('.moc.cua').count()===2);la('không tràn ngang sau khi có bản đồ',await tran(p));
  
  await sang(p,'2027-01-09');la('tới hẹn thì hỏi lại',(await p.textContent('.dan')).includes('Hôm nay là ngày'));
  await p.click('text=Ghi chuyện đã ra sao');await p.check('input[value=du]',{force:true});await p.fill('[name=thay]','Anh Tư hỏi giá liền');await p.check('input[name=dat][value=duoc]',{force:true});await p.fill('[name=dap]','Anh Tư đặt cọc hai trăm');await chup(p,'5-ket');await p.click('#hop >> text=/^Ghi$/');
  la('lối vừa đi được được báo',/vừa đi được/.test(await p.textContent('.than')));await chup(p,'6-sau-ket');
  await p.click('.moc.cua >> nth=0');la('hộp lối mở được',await p.locator('#hop[open]').count()===1);await chup(p,'7-loi');await p.click('text=Đóng');
  await p.click('nav >> text=Sổ');await p.waitForSelector('.dong');if(ANH)await p.screenshot({path:ANH+'/8-so.png',fullPage:true});
  await p.click('.dong li:has-text("Đã làm") >> text=Sửa >> nth=0');await p.fill('[name=thay]','Anh Tư hỏi giá, hôm sau mới cọc');await p.click('#hop >> text=/^Sửa$/');la('sửa điều ghi nhầm, chữ cũ còn lại',(await p.textContent('.so')).includes('Những chỗ đã sửa (1)'));
  await sang(p,'2027-04-20');la('vắng lâu: không bắt chép bù',(await p.textContent('.dan')).includes('Không cần chép bù'));}
 {const p=await trangMoi();await p.fill('#o-ke','Tôi muốn bớt cầm điện thoại buổi tối. Tôi có hai con nhỏ.');await p.click('text=Kể xong rồi');la('không có AI: xếp lại lời kể',await p.locator('.nghe li').count()===2&&!(await p.isVisible('[data-l=goi-ai]')));await p.click('text=Ghi vào sổ');
  await p.click('.moc.dinh').catch(()=>{});await p.click('text=Đóng');
  await p.evaluate(()=>{});await p.click('.da');await p.click('#hop >> text=Dùng nó vào một việc');await p.fill('[name=viec]','Ghi giờ dùng điện thoại ba ngày');await p.check('input[value=do]',{force:true});la('việc đo không hỏi được hay chưa',!(await p.isVisible('[name=duoc]')));await p.click('#hop >> text=Hẹn vậy');
  await sang(p,'2027-01-11');await p.click('text=Ghi chuyện đã ra sao');await p.check('input[value=du]',{force:true});la('ghi việc đo: có ô con số, không có được/chưa',await p.isVisible('[name=so]')&&await p.locator('[name=dat]').count()===0);await p.fill('[name=so]','4 giờ 10, 3 giờ 50, 5 giờ');await p.click('#hop >> text=/^Ghi$/');la('nhắc lại đúng con số',(await p.textContent('.dap')).includes('4 giờ 10'));}
 {const p=await trangMoi(390,AI);await p.fill('#o-ke','Tôi không muốn sống nữa.');await p.click('text=Kể xong rồi');la('nguy hiểm nói rõ: ra số gọi, không gọi AI',await p.isVisible('.nguy.do')&&await p.evaluate(()=>window.__goi.length)===0);await chup(p,'9-nguy');}
 {const p=await trangMoi(390,AI);await p.fill('#o-ke','Lo xong cho con là tôi nhẹ gánh rồi, chắc cũng tới lúc.');await p.click('text=Kể xong rồi');await p.click('[data-l=goi-ai]').catch(()=>{});await p.waitForSelector('.nguy.do');la('nguy hiểm nói vòng: lượt nghe chặn lời khuyên',await p.locator('.loi').count()===0);}
 {const p=await trangMoi(390,AI);await p.fill('#o-ke','Tôi tính vay nóng tám chục triệu để mở quán.');await p.click('text=Kể xong rồi');la('quyết định khó quay lại: ba câu hỏi',await p.isVisible('.nguy.cam'));}
 {const p=await trangMoi();const cu=await (await import('node:fs')).promises.readFile(new URL('./so-v1.json',import.meta.url),'utf8');await p.click('text=Tôi có sổ từ bản trước');await p.fill('[name=chu]','Sổ của tôi:\n'+cu);await p.click('#hop >> text=/^Mở$/');await p.waitForSelector('.moc.dinh');la('đem sổ bản trước sang, có lối đang đi',await p.locator('.moc.cua').count()>=1);const o2=await deNhau(p);la('sổ cũ sang: không chữ nào đè nhau '+o2.join('; '),!o2.length);await chup(p,'10-dem-sang');
  await p.click('nav >> text=Sổ');la('có đường lấy lại nguyên cuốn cũ',await p.isVisible('text=Lấy lại nguyên cuốn sổ bản trước'));}
 for(const w of [390,1280]){const p=await trangMoi(w);await p.click('text=Xem thử sổ');await p.waitForSelector('.canh');await p.waitForTimeout(400);await chup(p,'mau-'+w);la(`sổ mẫu ở ${w}px không tràn`,await tran(p));const o=await deNhau(p);la(`sổ mẫu ở ${w}px: không chữ nào đè nhau ${o.join('; ')}`,!o.length);await p.click('text=Về sổ của tôi');}
}catch(e){hong++;console.log('  HỎNG '+e.message.split('\n').slice(0,3).join(' '));}
la('không lỗi trong trang'+(loi.length?': '+loi.slice(0,3).join(' | '):''),!loi.length);
await b.close();console.log(`${dat} đạt, ${hong} hỏng`);process.exit(hong?1:0);
