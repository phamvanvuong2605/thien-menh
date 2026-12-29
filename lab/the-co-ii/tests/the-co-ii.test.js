import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {layNen} from '../lay-nen.mjs';
// Nền nằm ở nhánh khác. Bản tải thiếu lịch sử git thì bỏ qua có báo, không làm đỏ cả bộ kiểm thử của game.
try{layNen();}catch(e){console.log('# bỏ qua Thế Cơ II: không lấy được nền Dòng ngày ('+e.message.split('\n')[0]+')');process.exit(0);}
const {D,moSach}=await import('./dung-cu.js');
const {quan,duocNoi}=await import('../engine/quan.js');
const {docSo,ghiKet,ghiNoi,hopLe,moSo}=await import('../engine/so-rieng.js');
const {daHoi,loiMoiAI,nenHoi,soatAI,trichSo}=await import('../engine/tang-ai.js');
const noi=k=>quan(k.s,k.d,k.r);
const so=(luc,...l)=>{const k=moSach(D(l[0][0]));for(const [day,dong,lam] of l){k.d=D(day);const [i]=k.ghi(dong);if(lam!==undefined)k.doi(i,lam);}k.d=D(...[].concat(luc));return k;};
const muc=(dich,han,...ghi)=>{const k=moSach(D('2027-01-04')),a=k.dich('Chấm bài','bài',dich,han);for(const [i,n] of ghi){k.d=D('2027-01-'+i,21);k.them(a,n);}k.a=a;return k;};

test('Lỡ: sát hạn và ngày tự định đã trôi qua thì nói, kèm việc nhỏ làm được ngay',()=>{
  const k=so('2027-01-08',['2027-01-04','Trả áo chật trên Shopee hạn 9/1','2027-01-06']),c=noi(k);
  assert.equal(c.cau,'“Trả áo chật trên Shopee” định làm thứ Tư vừa rồi, vẫn chưa xong. Mai là hạn rồi.');
  k.lam(c.nut[0].lenh);assert.equal(noi(k),null,'đã xếp vào hôm nay thì thôi');
  assert.match(noi(so('2027-01-09',['2027-01-04','Trả áo hạn 9/1','2027-01-08'])).cau,/hôm qua, vẫn chưa xong\. Hôm nay là hạn\./);
});
test('Lỡ: hạn thôi thì im. Đã xếp ngày, chưa định ngày, có giờ hẹn, còn xa hay đã xong đều im',()=>{
  for(const l of [['Nộp báo cáo hạn 9/1','2027-01-08'],['Nộp báo cáo hạn 9/1','2027-01-09'],['Nộp báo cáo hạn 9/1',''],['Nộp báo cáo hạn 20/1','2027-01-06'],['Rửa xe','2027-01-06']])
    assert.equal(noi(so('2027-01-08',['2027-01-04',...l])),null,l.join());
  const k=so('2027-01-08',['2027-01-04','Nộp báo cáo hạn 9/1','2027-01-06']);k.xong(k.s.tasks[0].id);assert.equal(noi(k),null);
});
test('Đà: phần còn lại vượt cả buổi nhiều nhất từng ghi',()=>{
  const k=muc(168,'2027-01-15',['05',12],['07',10],['10',14]);k.d=D('2027-01-11');
  assert.equal(noi(k).cau,'“Chấm bài” còn 132 bài trong bốn ngày, tức mỗi ngày 33 bài. Buổi nhiều nhất gần đây là 14 bài.');
});
test('Đà: cứ thế này thì tới hạn được bao nhiêu, tính theo mười ngày gần đây',()=>{
  const k=muc(100,'2027-01-31',['04',5],['06',5],['08',5],['10',5],['12',5]);k.d=D('2027-01-14');
  assert.equal(noi(k).cau,'“Chấm bài” đang được 25 trên 100 bài. Cứ đà mười ngày qua thì tới 31/1 được chừng 68. Muốn đủ thì mỗi tuần chừng 31 bài.');
});
test('Đà: không làm tròn thành việc nặng hơn thật',()=>{
  // Lỗi thật do hai giám khảo mù bắt được: tám đề trong mười sáu ngày từng bị nói là "mỗi ngày 1 đề".
  const k=muc(12,'2027-01-31',['04',2],['06',1],['09',1]);k.d=D('2027-01-16');assert.match(noi(k).cau,/mỗi tuần chừng 4 bài/);
  const h=muc(9,'2027-01-15',['04',1],['06',1],['08',1]);h.d=D('2027-01-11');assert.match(noi(h).cau,/còn 6 bài trong bốn ngày, tức mỗi ngày hơn 1 bài/);
});
test('Đà: im khi đủ đà, khi mới vài ngày, và khi mới ghi dưới ba buổi',()=>{
  const im=(k,day)=>{k.d=D(day);assert.equal(noi(k),null);};
  im(muc(60,'2027-01-31',['04',5],['06',5],['08',5],['10',5]),'2027-01-13');
  im(muc(100,'2027-01-31',['04',5],['05',5],['06',5]),'2027-01-07');im(muc(100,'2027-01-31',['04',5],['12',5]),'2027-01-14');
});
test('Đà: một mục tiêu không bị nhắc dồn, mức nặng nói rồi thì không quay lại mức nhẹ',()=>{
  const k=muc(100,'2027-01-31',['04',5],['06',5],['08',5],['10',5],['12',5]);k.d=D('2027-01-14');
  k.r=ghiNoi(k.r,noi(k),'2027-01-14');k.d=D('2027-01-17');assert.equal(noi(k),null);
  assert.equal(quan(k.s,k.d,ghiNoi(moSo(),{khoa:'nhip:'+k.a+':2',mat:'nhip'},'2027-01-05')),null);
});
test('Mỗi ngày một câu, bảy ngày ba câu, không nói lại, bị gạt ba lần thì im; AI cũng chịu đúng luật ấy',()=>{
  const k=so('2027-01-08',['2027-01-04','Trả áo hạn 9/1','2027-01-06']),c=noi(k),im=r=>quan(k.s,k.d,r)===null;
  const n=(l,ket)=>l.reduce((r,[day,khoa])=>ghiKet(ghiNoi(r,{khoa,mat:'lo'},day),khoa,ket),k.r);
  assert.ok(im(ghiNoi(k.r,c,'2026-12-20')));assert.ok(im(ghiNoi(k.r,{khoa:'x',mat:'ai'},'2027-01-08')));
  assert.ok(im(n([['2027-01-04','1'],['2027-01-05','2'],['2027-01-06','3']],'lam')));
  assert.ok(!im(n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'lam')));assert.ok(im(n([['2026-12-20','1'],['2026-12-21','2'],['2026-12-22','3']],'thoi')));
  assert.equal(duocNoi(ghiNoi(k.r,c,'2027-01-08'),{khoa:'ai:1',mat:'ai'},'2027-01-08'),false);
});
test('AI nói, máy soát: ngày sai thứ, số không có trong sổ, dòng không có thật thì bỏ',()=>{
  const dong=[{dong:'Trả sách thư viện hạn 5/2',lam:'2027-02-04',mo:true},{dong:'tàu về Đông Hà 19h30 ngày 2/2',lam:'2027-02-02',mo:true}],n='2027-02-01';
  const s=(cau,viec=[0,1])=>soatAI(JSON.stringify({cau,viec}),dong,n);
  assert.ok(s('Tàu chạy 19h30 thứ Ba 2/2, mà sách hạn 5/2 lại định trả thứ Năm. Trả trước giờ tàu thì khỏi trễ.'));
  assert.ok(s('Muộn nhất là thứ Tư 3/2 phải trả sách.'),'ngày suy ra được, kèm đúng thứ');assert.equal(s('Muộn nhất là 3/2 phải trả sách.'),null);
  assert.ok(s('Thứ Sáu 5/2 là hạn sách, sáng hôm sau là mùng 1 Tết. Trả trước đi.'));
  for(const [cau,vi] of [['Tàu chạy thứ Tư 2/2, trả sách trước nhé.','2/2 là thứ Ba'],['Thứ Sáu 12/2 thư viện nghỉ, trả sách sớm nhé.','ngoài khoảng của sổ'],['Trễ hạn sẽ bị phạt 50 nghìn, trả sớm đi.','50 không có trong sổ'],['Bạn luôn trả sách trễ, lần này trả sớm đi.','phán xét'],['x'.repeat(400),'dài']])assert.equal(s(cau),null,vi);
  assert.equal(s('Trả sách trước giờ tàu.',[0,7]),null);assert.equal(soatAI('null',dong,n),null);assert.equal(soatAI('hỏng',dong,n),null);assert.equal(soatAI(undefined,dong,n),null);
});
test('Nhờ AI đọc: chỉ khi sổ đã khác, mỗi ngày một lần; chỉ gửi dòng việc, ngày và tiến độ',()=>{
  const k=so('2027-01-08',['2027-01-04','Gọi thợ điện','2027-01-06'],['2027-01-04','Mua sữa',''],['2027-01-05','Đón mẹ 9h 10/1']);
  k.s.diary={'2027-01-05':'BÍ MẬT'};k.s.tasks[0].notes='GHI CHÚ RIÊNG';k.s.profile.name='TÊN RIÊNG';
  const l=trichSo(k.s,k.r,k.d),x=loiMoiAI(l,'2027-01-08','08:00');
  assert.match(x,/Gọi thợ điện \[ghi 4\/1; định làm 6\/1\]/);assert.doesNotMatch(x,/BÍ MẬT|GHI CHÚ|TÊN RIÊNG/);
  assert.ok(nenHoi(k.r,l,'2027-01-08'));const r=daHoi(k.r,l,'2027-01-08');assert.ok(hopLe(r));
  assert.equal(nenHoi(r,l,'2027-01-08'),false);assert.equal(nenHoi(r,l,'2027-01-09'),false,'sổ y nguyên');
  k.ghi('Trả sách');assert.ok(nenHoi(r,trichSo(k.s,k.r,k.d),'2027-01-09'));
});
test('Không đọc nhật ký, ghi chú; không gọi mạng; không sửa đầu vào',()=>{
  const ma=readdirSync(new URL('../engine/',import.meta.url)).map(f=>readFileSync(new URL('../engine/'+f,import.meta.url),'utf8')).join('\n');
  for(const x of [/diary/,/\bfetch\(/,/XMLHttp/,/localStorage/,/document\./,/Date\.now/,/\.notes/,/\.description/,/profile/])assert.doesNotMatch(ma,x);
  const k=so('2027-01-08',['2027-01-04','Trả áo hạn 9/1','2027-01-06']),dong=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.freeze(x);Object.values(x).forEach(dong);}return x;};
  dong(k.s);dong(k.r);assert.ok(noi(k));trichSo(k.s,k.r,k.d);
});
test('Sổ riêng trống, hỏng, của bản khác, hay bản lưu chưa có Dòng ngày vẫn chạy',()=>{
  const k=so('2027-01-08',['2027-01-04','Trả áo hạn 9/1','2027-01-06']),s=structuredClone(k.s);delete s.dongNgay;
  assert.ok(quan(k.s,k.d,moSo()));assert.doesNotThrow(()=>{quan(s,k.d,moSo());trichSo(s,moSo(),k.d);});
  for(const x of ['','{','{"v":2}',null,'{"v":3,"noi":[{"day":"hôm qua"}]}'])assert.ok(hopLe(docSo(x)));
});
test('2.000 trạng thái ngẫu nhiên: không vỡ, câu nào cũng nói về việc có thật',()=>{
  const dong=['Xin chữ ký cô Mai','Đọc sách 30p mỗi ngày','Họp nhóm 9h','Làm slide 7 tiếng','Mua sữa','T5 14h gặp cô Mai','Tập gym T2 T4 T6','Dựng phim 6 tiếng'];
  let g=7;const R=n=>(g=(g*48271)%2147483647)%n,thay={};
  for(let v=0;v<100;v++){
    const k=moSach(D('2027-01-04',6+R(17))),ids=[],mt=k.dich('Chạy','km',30+R(90),'2027-01-'+(15+R(16)));
    for(let j=0;j<20;j++){
      const x=R(12);
      try{
        if(x<4)ids.push(...k.ghi(dong[R(dong.length)]+(R(3)?' hạn '+(5+R(20))+'/1':'')));
        else if(x<6&&ids.length)k.doi(ids[R(ids.length)],R(4)?'2027-01-'+String(4+R(24)).padStart(2,'0'):'');
        else if(x<7&&ids.length)k.xong(ids[R(ids.length)]);else if(x<8&&ids.length)k.lam({type:'delete',id:ids[R(ids.length)]});
        else if(x<10)k.them(mt,1+R(6));else k.d=new Date(k.d.getTime()+R(60)*36e5);
      }catch(e){if(/undefined|null|not a function|not iterable/.test(e.message))throw e;}
      const y=noi(k);assert.ok(hopLe(k.r));trichSo(k.s,k.r,k.d);
      if(y){thay[y.mat]=(thay[y.mat]??0)+1;assert.doesNotMatch(y.cau,/undefined|NaN|null|Infinity/);assert.ok(k.s.tasks.some(t=>t.id===y.id));}
    }
  }
  assert.ok(thay.lo>20&&thay.nhip>20,JSON.stringify(thay));
});
test('200 việc dưới 30 ms',()=>{
  const k=moSach(D('2027-01-04'));
  for(let i=0;i<200;i+=20)for(const x of k.ghi(...Array.from({length:20},(_,j)=>['Xin chữ ký cô Mai','Làm slide 2 tiếng','Mua sữa'][j%3]+' '+(i+j)+' hạn '+(6+j%14)+'/1')))if(x.length%2)k.doi(x,'2027-01-05');
  k.d=D('2027-01-07');quan(k.s,k.d,k.r);const t=performance.now();for(let i=0;i<5;i++)quan(k.s,k.d,k.r);
  const ms=(performance.now()-t)/5;assert.ok(ms<30,'mất '+ms.toFixed(1)+' ms');
});
