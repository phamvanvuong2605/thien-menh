import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {layNen} from '../lay-nen.mjs';
// Nền nằm ở nhánh khác. Bản tải thiếu lịch sử git thì bỏ qua có báo, không làm đỏ cả bộ kiểm thử của game.
try{layNen();}catch(e){console.log('# bỏ qua Thế Cơ II: không lấy được nền Dòng ngày ('+e.message.split('\n')[0]+')');process.exit(0);}
const {D,moSach}=await import('./dung-cu.js');
const {quan,buong,vuaGui,thay}=await import('../engine/quan.js');
const {docLoi,kipCho,xongLaMoiGui}=await import('../engine/doc-loi.js');
const {cham,docSo,ghiNoi,hopLe,lechCua,moSo}=await import('../engine/so-rieng.js');
const {nhanAI,loiMoiAI}=await import('../engine/tang-ai.js');
const cau=x=>x?.cau??null;

test('Đợi: chỉ nói khi ngày đang định làm bỏ phí phần của người khác',()=>{
  const k=moSach(D('2027-01-04'));
  const [a]=k.ghi('Xin chữ ký cô Mai hạn 15/1');
  assert.equal(quan(k.s,k.d,k.r),null,'định làm hôm nay thì im');
  k.doi(a,'2027-01-13');
  assert.equal(cau(quan(k.s,k.d,k.r)),'Xin hôm nay, cô Mai có mười một ngày. Để tới thứ Tư tuần sau thì còn hai.');
  k.doi(a,'2027-01-05');
  assert.equal(quan(k.s,k.d,k.r),null,'dời một ngày trong mười một ngày thì không đáng nói');
});
test('Gặp: nối hai dòng ghi cách nhau, không nối hai người khác nhau',()=>{
  const k=moSach(D('2027-01-04'));
  const [a]=k.ghi('Xin chữ ký cô Mai hạn 15/1');k.doi(a,'2027-01-13');
  k.d=D('2027-01-05');
  const ids=k.ghi('T5 14h gặp cô Mai');
  assert.equal(cau(quan(k.s,k.d,k.r,{luc:'ghi',ids})),'Thứ Năm bạn gặp cô Mai. “Xin chữ ký cô Mai” nói luôn hôm ấy cũng được.');
  const x=moSach(D('2027-01-04'));
  const [b]=x.ghi('Xin chữ ký thầy Mai hạn 15/1');x.doi(b,'2027-01-08');
  assert.equal(quan(x.s,x.d,x.r,{luc:'ghi',ids:x.ghi('T5 14h gặp cô Mai')}),null);
});
test('Chờ: gạch rồi vẫn nhớ, nhắc một lần, đáp thì thôi',()=>{
  const k=moSach(D('2027-01-04'));
  const [a]=k.ghi('Gửi bản nháp cho thầy Hùng hạn 15/1');k.xong(a);
  assert.match(cau(vuaGui(k.r,a,k.d)),/^Giờ việc nằm ở thầy Hùng\. Tới thứ Bảy/);
  k.d=D('2027-01-06');assert.equal(quan(k.s,k.d,k.r),null);
  k.d=D('2027-01-09');
  const c=quan(k.s,k.d,k.r);assert.equal(c.mat,'cho');
  k.r=ghiNoi(k.r,c,'2027-01-09');k.d=D('2027-01-10');assert.equal(quan(k.s,k.d,k.r),null,'không nói lần hai');
  const r=cham(k.r,{loai:'ve',id:a},'2027-01-10');
  assert.equal(Object.keys(r.cho).length,0);assert.equal(r.lan[0].ngay,6);
  assert.equal(xongLaMoiGui('Xin chữ ký cô Mai'),false,'xin chữ ký xong là đã có chữ ký');
});
test('Dồn: chỉ nói khi dời một việc lên hôm nay thật sự gỡ được ngày ấy',()=>{
  const k=moSach(D('2027-01-04'));
  for(const i of k.ghi('Làm slide 3 tiếng hạn 7/1','Viết báo cáo 4 tiếng hạn 7/1','Soạn đề 90p hạn 7/1'))k.doi(i,'2027-01-07');
  const c=quan(k.s,k.d,k.r);
  assert.equal(c.mat,'don');k.lam(c.nut[0].lenh);
  assert.equal(quan(k.s,k.d,k.r),null);
});
test('Buông: gọi đúng việc hẹp đi, còn lại nói là để được',()=>{
  const k=moSach(D('2027-01-04',20));
  k.ghi('Gửi bản nháp cho thầy Hùng hạn 7/1','Rửa xe','Giặt rèm');
  assert.equal(cau(buong(k.s,k.d,k.r)),'Để mai được, trừ “Gửi bản nháp cho thầy Hùng”. Tối nay gửi thì thầy Hùng có ba ngày, mai thì còn hai.');
  const x=moSach(D('2027-01-04',20));x.ghi('Rửa xe','Giặt rèm');assert.equal(buong(x.s,x.d,x.r).mat,'yen');
});
test('Hỏi: chỉ khi câu trả lời đổi được việc nên làm, và mười ngày mới một lần',()=>{
  const k=moSach(D('2027-01-04'));
  const [a]=k.ghi('Nộp hồ sơ học bổng hạn 20/1');
  assert.equal(quan(k.s,k.d,k.r),null);
  k.doi(a,'2027-01-19');
  const c=quan(k.s,k.d,k.r);assert.equal(c.hoi,true);
  const khong=cham(k.r,{loai:'tra',id:a,la:'khong'},'2027-01-04');assert.equal(quan(k.s,k.d,khong),null);
  const co=cham(k.r,{loai:'tra',id:a,la:'co'},'2027-01-04');assert.equal(quan(k.s,k.d,co).mat,'doi');
  assert.equal(quan(k.s,D('2027-01-05'),ghiNoi(k.r,c,'2027-01-04')),null);
});
test('Nhịp: đếm từ những lần đã ghi, thiếu lần ghi thì im',()=>{
  const k=moSach(D('2027-01-04'));const a=k.dich('Đọc Sử ký','trang',150,'2027-02-07');
  for(const i of ['05','08','11']){k.d=D('2027-01-'+i,21);k.them(a,14);}
  assert.equal(quan(k.s,D('2027-01-15'),k.r),null);
  k.d=D('2027-01-15',21);k.them(a,14);
  assert.match(cau(quan(k.s,D('2027-01-20'),k.r)),/còn 94 trang, 18 ngày\. Mỗi buổi của bạn được chừng 14 trang, vậy cần bảy buổi/);
});
test('Tự chế: mỗi ngày một câu, mỗi tuần ba câu, bị gạt ba lần thì im',()=>{
  const k=moSach(D('2027-01-04'));const [a]=k.ghi('Xin chữ ký cô Mai hạn 15/1');k.doi(a,'2027-01-13');
  const n=(l,ket)=>l.reduce((r,[day,khoa])=>{const x=ghiNoi(r,{khoa,mat:'doi'},day);return cham(x,{loai:'ket',khoa,la:ket},day);},k.r);
  assert.equal(quan(k.s,k.d,ghiNoi(k.r,{khoa:'x',mat:'don'},'2027-01-04')),null);
  assert.equal(quan(k.s,k.d,n([['2027-01-01','1'],['2027-01-02','2'],['2027-01-03','3']],'lam')),null);
  assert.notEqual(quan(k.s,k.d,n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'lam')),null);
  assert.equal(quan(k.s,k.d,n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'thoi')),null);
});
test('Không đọc nhật ký, không đọc ghi chú, không sửa đầu vào',()=>{
  const k=moSach(D('2027-01-04',20));
  for(const i of k.ghi('Xin chữ ký cô Mai hạn 15/1','Làm slide 3 tiếng hạn 9/1'))k.doi(i,'2027-01-09');
  k.ghi('Rửa xe','Giặt rèm');
  const cam=new Set(['diary','notes','description','reason']),dam=o=>o&&typeof o==='object'?new Proxy(o,{get(t,p){if(cam.has(p))throw Error('đọc '+String(p));return dam(Reflect.get(t,p));},set(){throw Error('ghi');},deleteProperty(){throw Error('xóa');}}):o;
  assert.throws(()=>dam({diary:{}}).diary);
  const nguon=readdirSync(new URL('../engine/',import.meta.url)).map(f=>readFileSync(new URL('../engine/'+f,import.meta.url),'utf8')).join('\n');
  for(const x of [/diary/,/\bfetch\(/,/XMLHttp/,/localStorage/,/document\./,/Date\.now/,/\.notes/,/\.description/])assert.doesNotMatch(nguon,x);
  const truoc=JSON.stringify([k.s,k.r]);quan(k.s,k.d,k.r);buong(k.s,k.d,k.r);assert.equal(JSON.stringify([k.s,k.r]),truoc);
});
test('Nhịp chờ riêng co về nhịp chung khi ít lần',()=>{
  const r=moSo();r.lan=[{khoa:'cô mai',kieu:'duyet',ngay:9}];
  const x=lechCua(r,'cô mai','duyet',3);assert.ok(x>1&&x<2);assert.equal(lechCua(r,'thầy hùng','duyet',3),1);
  assert.ok(kipCho('duyet',5)>kipCho('duyet',2)&&kipCho('duyet',0)===0);
});
test('Sổ riêng hỏng thì mở sổ mới, không kéo game theo',()=>{
  for(const x of ['','{','{"v":2}',null,'{"v":1,"noi":[{"day":"hôm qua"}]}'])assert.ok(hopLe(docSo(x)));
});
test('Tầng AI: chỉ được đọc chữ, không được cho số, sai khuôn thì bỏ',()=>{
  const t=['Xin chữ ký cô Mai','Đọc sách','Gui bao gia cho anh Hung'];
  assert.match(loiMoiAI(t),/Gui bao gia/);
  const doc=nhanAI(t,'[{"i":2,"doi":"chac","kieu":"duyet","ai":"anh Hùng","ngay":3},{"i":1,"doi":"xyz"},{"i":9,"doi":"chac"}]');
  assert.equal(doc('Gui bao gia cho anh Hung').doi,'chac');assert.equal(doc('Đọc sách').doi,'khong');assert.equal(doc('Xin chữ ký cô Mai').doi,'chac');
  assert.deepEqual(nhanAI(t,'hỏng')('Đọc sách'),docLoi('Đọc sách'));
});
test('2.000 sổ ngẫu nhiên: không vỡ, câu nào cũng nói về việc có thật',()=>{
  const dong=['Xin chữ ký cô Mai','Nhờ anh Tuấn sửa xe','Gửi bản nháp cho thầy Hùng','Làm hộ chiếu','Đọc sách 30p mỗi ngày','Họp nhóm 9h','Làm slide 3 tiếng','Nộp hồ sơ học bổng','Mua sữa','T5 14h gặp cô Mai','Viết báo cáo 5 tiếng','Đặt in thiệp','Tập gym T2 T4 T6'];
  let g=7;const R=n=>(g=(g*48271)%2147483647)%n;let noi=0;
  for(let v=0;v<100;v++){
    const k=moSach(D('2027-01-04',6+R(17)));const ids=[];
    for(let j=0;j<20;j++){
      const x=R(10);
      try{
        if(x<4)ids.push(...k.ghi(dong[R(dong.length)]+(R(2)?' hạn '+(5+R(20))+'/1':'')));
        else if(x<6&&ids.length)k.doi(ids[R(ids.length)],'2027-01-'+String(4+R(24)).padStart(2,'0'));
        else if(x<7&&ids.length)k.xong(ids[R(ids.length)]);
        else if(x<8&&ids.length)k.lam({type:'delete',id:ids[R(ids.length)]});
        else k.d=new Date(k.d.getTime()+R(30)*36e5);
      }catch(e){if(!(e instanceof Error)||/undefined|null|not a function/.test(e.message))throw e;}
      const c=quan(k.s,k.d,k.r),b=buong(k.s,k.d,k.r);
      assert.ok(hopLe(k.r));
      for(const y of [c,b].filter(Boolean)){noi++;assert.doesNotMatch(y.cau,/undefined|NaN|null/);if(y.id&&y.mat!=='cho')assert.ok(k.s.tasks.some(t=>t.id===y.id));}
      for(const n of c?.nut??[])if(n.lenh)structuredClone(n.lenh);
    }
  }
  assert.ok(noi>100);
});
test('200 việc dưới 30 ms',()=>{
  const k=moSach(D('2027-01-04'));
  for(let i=0;i<200;i+=20)for(const x of k.ghi(...Array.from({length:20},(_,j)=>['Xin chữ ký cô Mai','Làm slide 2 tiếng','Mua sữa','Nhờ anh Tuấn xem giúp'][j%4]+' '+(i+j)+' hạn '+(6+j%14)+'/1')))if(x.length%2)k.doi(x,'2027-01-06');
  quan(k.s,k.d,k.r);const t=performance.now();for(let i=0;i<5;i++)quan(k.s,k.d,k.r);
  const ms=(performance.now()-t)/5;assert.ok(ms<30,'mất '+ms.toFixed(1)+' ms');
});
