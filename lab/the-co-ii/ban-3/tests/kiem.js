import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {layNen} from '../../lay-nen.mjs';
// Nền nằm ở nhánh khác. Bản tải thiếu lịch sử git thì bỏ qua có báo, không làm đỏ cả bộ kiểm thử của game.
try{layNen();}catch(e){console.log('# bỏ qua Thế Cơ II: không lấy được nền Dòng ngày ('+e.message.split('\n')[0]+')');process.exit(0);}
const {D,moSach}=await import('./dung-cu.js');
const {quan,buong,cong,vuaDoi}=await import('../engine/quan.js');
const {canNguoi}=await import('../engine/can-nguoi.js');
const {cungNguoi,docDong,docKhoang,docNguoi,giongViec,noiNhau}=await import('../engine/doc-dong.js');
const {cham,docSo,ghiNoi,hopLe,moSo}=await import('../engine/so-rieng.js');
const {soatAI,loiMoiAI}=await import('../engine/tang-ai.js');
// Mở sổ, ghi [dòng, ngày định làm] từng ngày, rồi hỏi.
const so=(luc,...ngay)=>{const k=moSach(D(ngay[0][0]));for(const [day,...l] of ngay){k.d=D(day);for(const [dong,lam] of l){const [i]=k.ghi(dong);if(lam!==undefined&&lam!==day)k.doi(i,lam);}}k.d=D(...[].concat(luc));return k;};
const noi=k=>quan(k.s,k.d,k.r);

test('đọc khoảng thời gian người chơi tự ghi',()=>{
  const x=s=>{const k=docKhoang(s);return k&&[k.ngay,k.lamViec];};
  assert.deepEqual(x('in mất 10 ngày'),[10,false]);assert.deepEqual(x('chờ 5 ngày làm việc'),[5,true]);
  assert.deepEqual(x('cô hẹn 1 tuần'),[7,false]);assert.deepEqual(x('giao 3-5 ngày'),[5,false]);assert.deepEqual(x('chờ hai tuần'),[14,false]);
  for(const s of ['Sơn nhà chị Hà, 3 ngày','Đọc 10 trang','lấy trước 1 ngày','uống thuốc 7 ngày'])assert.equal(x(s),null,s);
  assert.equal(cong('2027-01-14',{ngay:5,lamViec:true}),'2027-01-21');
});
test('đọc người và nối hai dòng',()=>{
  assert.equal(docNguoi('xin chữ ký cô Mai').goi,'cô Mai');assert.equal(docNguoi('Đọc sách'),null);
  assert.equal(cungNguoi(docNguoi('gặp cô Mai'),docNguoi('hỏi thầy Mai')),false);
  const n=(a,b)=>noiNhau(docDong(a,'2027-01-04'),docDong(b,'2027-01-04'));
  assert.ok(n('Xịt thuốc cải ngọt','Cắt cải ngọt giao vựa'));assert.equal(n('Báo cáo tuần','Báo cáo thuế'),null);assert.equal(n('Đi chợ mua cá','Đi chợ hoa'),null);
  const g=(a,b)=>giongViec(docDong(a,'2027-01-04'),docDong(b,'2027-01-04'));
  assert.ok(g('đi khám cái cục ở ngực','nhớ đi khám ngực!!'));assert.ok(!g('Soạn bài tuần 20','Soạn bài tuần 21'));
});
test('Khoảng: nói mốc muộn nhất, và chỉ khi lịch đang đặt không vừa',()=>{
  const l='Đặt in thiệp cưới, in mất 10 ngày, hạn 25/1';
  assert.equal(noi(so('2027-01-05',['2027-01-04',[l,'2027-01-20']])).cau,'“Đặt in thiệp cưới”: mất mười ngày, phải xong trước ngày 25/1. Thứ Tư tuần sau nữa mới bắt đầu thì tới ngày 30/1 mới xong. Muộn nhất là bắt đầu thứ Sáu tuần sau.'.replace('Thứ Tư tuần sau nữa','Ngày 20/1'));
  assert.equal(noi(so('2027-01-05',['2027-01-04',[l,'2027-01-10']])),null);
  assert.match(noi(so('2027-01-18',['2027-01-04',[l,'2027-01-20']])).cau,/Bắt đầu ngay hôm nay cũng tới/);
});
test('Cửa, Sau, Bỏ, Hẹn, Viết lại, Gặp, Đè, Dồn, Sát',()=>{
  const mat=(m,k)=>assert.equal(noi(k)?.mat,m,JSON.stringify(noi(k)));
  mat('cua',so('2027-01-12',['2027-01-05',['Tiệm in ngưng nhận đơn Tết 15/1',''],['Gửi mẫu tem cho tiệm in','']]));
  mat('sau',so('2027-01-18',['2027-01-11',['20/1 9h má tái khám ở Chợ Rẫy'],['Xin giấy chuyển tuyến đi Chợ Rẫy','2027-01-21']]));
  mat('hen',so('2027-01-25',['2027-01-06',['chờ Hoa Mai báo kết quả, họ hẹn trước 20/1','']]));
  mat('vietlai',so('2027-01-20',['2027-01-02',['đi khám răng khôn','']],['2027-01-15',['nhớ khám răng khôn','']]));
  mat('gap',so('2027-01-05',['2027-01-04',['Xin chữ ký cô Mai',''],['T5 14h gặp cô Mai']]));
  mat('de',so('2027-01-18',['2027-01-10',['22/1 5h30 chở đoàn đi Huế nguyên ngày'],['22/1 8h họp phụ huynh bé Na']]));
  mat('don',so('2027-01-04',['2027-01-04',['Làm slide 5 tiếng hạn 7/1','2027-01-07'],['Viết báo cáo 4 tiếng hạn 7/1','2027-01-07'],['Soạn đề 3 tiếng hạn 7/1','2027-01-07']]));
  mat('sat',so('2027-01-05',['2027-01-04',['Xin chữ ký cô Mai hạn 15/1','2027-01-14']]));
  const k=so('2027-01-28',['2027-01-20',['Đặt tôm cho tiệc chị Quyên',''],['Chị Quyên báo hủy tiệc 30/1','']]);
  k.xong(k.s.tasks[1].id);mat('bo',k);
});
test('Im khi không có gì chưa gặp nhau',()=>{
  assert.equal(noi(so('2027-01-18',['2027-01-04',['Nộp báo cáo quý hạn 19/1','2027-01-19'],['Rửa xe',''],['Gọi cho mẹ',''],['Họp nhóm 9h 20/1'],['Đọc sách 30p mỗi ngày'],['Đổi bằng lái hạn 30/3','']])),null);
});
test('Nhịp: so với buổi nhiều nhất người chơi từng ghi',()=>{
  const k=moSach(D('2027-01-04')),a=k.dich('Chấm bài cuối kỳ','bài',168,'2027-01-15');
  for(const [i,n] of [['05',12],['07',10],['10',14]]){k.d=D('2027-01-'+i,21);k.them(a,n);}
  k.d=D('2027-01-11');
  assert.equal(noi(k).cau,'“Chấm bài cuối kỳ” còn 132 bài trong bốn ngày, tức mỗi ngày 33 bài. Buổi nhiều nhất gần đây là 14 bài.');
});
test('Buông: gọi đúng việc không để được, còn lại nói là để được',()=>{
  const t=['2027-01-04',20];
  assert.match(buong(...(k=>[k.s,k.d,k.r])(so(t,['2027-01-04',['Xin chữ ký cô Mai hạn 7/1'],['Rửa xe'],['Giặt rèm']]))).cau,/^Để mai được, trừ “Xin chữ ký cô Mai hạn 7\/1”: tối nay thì cô Mai có ba ngày, mai thì còn hai\.$/);
  assert.equal(buong(...(k=>[k.s,k.d,k.r])(so(t,['2027-01-04',['Rửa xe'],['Giặt rèm']]))).mat,'yen');
});
test('Buông: việc còn một phần ở tay người khác thì nói một lần, không bịa số',()=>{
  const k=so(['2027-01-05',20],['2027-01-04',['Gọi thợ xem bồn cầu','2027-01-05'],['Rửa xe','2027-01-05']]),b=buong(k.s,k.d,k.r);
  assert.equal(b.cau,'Để mai được cả. Riêng “Gọi thợ xem bồn cầu” còn phải chờ lịch của người ta, nhắn một câu tối nay là việc ấy đã bắt đầu chạy.');
  assert.equal(buong(k.s,k.d,ghiNoi(k.r,b,'2027-01-05')).mat,'yen');
  assert.match(buong(k.s,D('2027-01-05',22),k.r).cau,/mai nên là việc đầu tiên/);
  for(const x of ['Gọi thợ sửa máy lạnh','Xin chữ ký cô Mai','Đi khám răng'])assert.ok(canNguoi(x),x);
  for(const x of ['Đọc sách','Gọi cho mẹ','Soạn mail xin nghỉ','Xin lỗi chị Lan','Hỏi thăm bà'])assert.equal(canNguoi(x),null,x);
});
test('Dời lần thứ ba: chừa chỗ ghi thứ đang vướng, chỉ một lần, đếm theo ngày',()=>{
  const k=so('2027-01-04',['2027-01-04',['Sửa cái ghế gãy chân']]),i=k.s.tasks[0].id;
  k.doi(i,'2027-01-05');assert.deepEqual(k.r.doi,{},'đổi ý ngay trong ngày ghi thì chưa phải dời');
  for(const [d,to] of [[5,7],[7,9]]){k.d=D('2027-01-0'+d);k.doi(i,'2027-01-0'+to);assert.equal(vuaDoi(k.s,k.r,[i],k.d),null);}
  k.d=D('2027-01-09');k.doi(i,'');k.doi(i,'2027-01-09');k.doi(i,'2027-01-12');assert.equal(k.r.doi[i].n,3);
  const c=vuaDoi(k.s,k.r,[i],k.d);assert.match(c.cau,/^“Sửa cái ghế gãy chân” đã dời ba lần\./);
  assert.equal(vuaDoi(k.s,ghiNoi(k.r,c,'2027-01-09'),[i],D('2027-01-20')),null);
});
test('AI nói, máy soát: ngày sai thứ, số không có trong sổ, dòng không có thật thì bỏ',()=>{
  const dong=[{dong:'Trả sách thư viện hạn 5/2',lam:'2027-02-04',mo:true},{dong:'tàu về Đông Hà 19h30 ngày 2/2',lam:'2027-02-02',mo:true}],n='2027-02-01';
  const s=(cau,viec=[0,1])=>soatAI(JSON.stringify({cau,viec}),dong,n);
  assert.ok(s('Tàu chạy 19h30 thứ Ba 2/2, mà sách hạn 5/2 lại định trả thứ Năm. Trả trước giờ tàu thì khỏi trễ.'));
  assert.equal(s('Tàu chạy thứ Tư 2/2, trả sách trước nhé.'),null,'2/2 là thứ Ba');
  assert.equal(s('Trễ hạn sẽ bị phạt 50 nghìn, trả sớm đi.'),null,'50 không có trong sổ');
  assert.equal(s('Trả sách trước giờ tàu.',[0,7]),null);assert.equal(s('x'.repeat(400)),null);assert.equal(soatAI('null',dong,n),null);assert.equal(soatAI('hỏng',dong,n),null);
  assert.match(loiMoiAI(dong,n,'08:00'),/Trả sách/);
});
test('Tự chế: mỗi ngày một câu, mỗi tuần ba câu, bị gạt ba lần thì im, không nói lại',()=>{
  const k=so('2027-01-05',['2027-01-04',['Xin chữ ký cô Mai hạn 15/1','2027-01-14']]),c=noi(k);
  const n=(l,ket)=>l.reduce((r,[day,khoa])=>cham(ghiNoi(r,{khoa,mat:'sat'},day),{loai:'ket',khoa,la:ket},day),k.r);
  const im=r=>quan(k.s,k.d,r)===null;
  assert.ok(im(ghiNoi(k.r,c,'2026-12-20')));assert.ok(im(ghiNoi(k.r,{khoa:'x',mat:'don'},'2027-01-05')));
  assert.ok(im(n([['2027-01-01','1'],['2027-01-02','2'],['2027-01-03','3']],'lam')));
  assert.ok(!im(n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'lam')));
  assert.ok(im(n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'thoi')));
});
test('Học từ sổ: lần trước người ấy mất mấy ngày',()=>{
  const k=so('2027-01-04',['2027-01-04',['Gửi bản nháp cho cô Mai']]),i=k.s.tasks[0].id;k.xong(i);
  k.d=D('2027-01-13');k.r=cham(k.r,{loai:'ve',id:i,ai:'mai'},'2027-01-13');
  const [b]=k.ghi('Xin chữ ký cô Mai hạn 28/1');k.doi(b,'2027-01-27');
  assert.match(noi(k).cau,/Lần trước cô Mai mất chín ngày\./);
});
test('Không đọc nhật ký, ghi chú; không gọi mạng; không sửa đầu vào',()=>{
  const ma=readdirSync(new URL('../engine/',import.meta.url)).map(f=>readFileSync(new URL('../engine/'+f,import.meta.url),'utf8')).join('\n');
  for(const x of [/diary/,/\bfetch\(/,/XMLHttp/,/localStorage/,/document\./,/Date\.now/,/\.notes/,/\.description/])assert.doesNotMatch(ma,x);
  const k=so(['2027-01-05',20],['2027-01-04',['Xin chữ ký cô Mai hạn 15/1','2027-01-14'],['Rửa xe']]),dong=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.freeze(x);Object.values(x).forEach(dong);}return x;};
  dong(k.s);dong(k.r);assert.ok(quan(k.s,k.d,k.r));buong(k.s,k.d,k.r);
});
test('Bản lưu không có sổ riêng, không có Dòng ngày vẫn chạy',()=>{
  const k=so('2027-01-05',['2027-01-04',['Xin chữ ký cô Mai hạn 15/1','2027-01-14']]);
  assert.doesNotThrow(()=>quan(k.s,k.d,moSo()));
  const s=structuredClone(k.s);delete s.dongNgay;assert.doesNotThrow(()=>{quan(s,k.d,moSo());buong(s,k.d,moSo());});
  for(const x of ['','{','{"v":1}',null,'{"v":2,"noi":[{"day":"hôm qua"}]}'])assert.ok(hopLe(docSo(x)));
});
test('2.000 trạng thái ngẫu nhiên: không vỡ, câu nào cũng nói về việc có thật',()=>{
  const dong=['Xin chữ ký cô Mai','Nhờ anh Tuấn sửa xe, chờ 5 ngày','Gửi bản nháp cho thầy Hùng, thầy hẹn 1 tuần','Làm hộ chiếu mất 8 ngày làm việc','Đọc sách 30p mỗi ngày','Họp nhóm 9h','Làm slide 7 tiếng','Tiệm in nghỉ Tết từ 20/1','In thiệp ở tiệm in mất 4 ngày','Mua sữa','T5 14h gặp cô Mai','Viết báo cáo 5 tiếng','chờ Hoa Mai báo, hẹn 8/1','Hủy tiệc chị Quyên 12/1','Đặt tôm tiệc chị Quyên','Tập gym T2 T4 T6','12/1 đi Huế nguyên ngày','12/1 8h họp','Gửi mẫu tem cho tiệm in','Nhờ cô Mai đọc giúp bản thảo hạn 22/1','Xin chữ ký thầy Hùng','T6 15h gặp thầy Hùng','Dựng phim 6 tiếng hạn 12/1'];
  let g=7;const R=n=>(g=(g*48271)%2147483647)%n;let dem=0;const thay=new Set();
  for(let v=0;v<100;v++){
    const k=moSach(D('2027-01-04',6+R(17))),ids=[];
    for(let j=0;j<20;j++){
      const x=R(10);
      try{
        if(x<5)ids.push(...k.ghi(dong[R(dong.length)]+(R(3)?'':' hạn '+(5+R(20))+'/1')));
        else if(x<7&&ids.length)k.doi(ids[R(ids.length)],R(4)?'2027-01-'+String(4+R(24)).padStart(2,'0'):'');
        else if(x<8&&ids.length)k.xong(ids[R(ids.length)]);
        else if(x<9&&ids.length)k.lam({type:'delete',id:ids[R(ids.length)]});
        else k.d=new Date(k.d.getTime()+R(60)*36e5);
      }catch(e){if(/undefined|null|not a function|not iterable/.test(e.message))throw e;}
      const c=quan(k.s,k.d,k.r),b=buong(k.s,k.d,k.r);
      assert.ok(hopLe(k.r));
      for(const y of [c,b].filter(Boolean)){dem++;thay.add(y.mat);assert.doesNotMatch(y.cau,/undefined|NaN|null/);if(y.id)assert.ok(k.s.tasks.some(t=>t.id===y.id));}
    }
  }
  assert.ok(dem>300&&thay.size>=9,[...thay].join());
});
test('200 việc dưới 30 ms',()=>{
  const k=moSach(D('2027-01-04'));
  for(let i=0;i<200;i+=20)for(const x of k.ghi(...Array.from({length:20},(_,j)=>['Xin chữ ký cô Mai','Làm slide 2 tiếng','Mua sữa','In thiệp mất 4 ngày'][j%4]+' '+(i+j)+' hạn '+(6+j%14)+'/1')))if(x.length%2)k.doi(x,'2027-01-06');
  quan(k.s,k.d,k.r);const t=performance.now();for(let i=0;i<5;i++)quan(k.s,k.d,k.r);
  const ms=(performance.now()-t)/5;assert.ok(ms<30,'mất '+ms.toFixed(1)+' ms');
});
