import test from 'node:test';
import assert from 'node:assert/strict';
import {soViet,loiMoiSo,thamDinhSo} from '../engine/cau-ai.js';
import {trong,ghi,dung,doc,khaiLo,xepPhep,themNgay} from '../engine/ban.js';
import {docBan,thuoc,tinhGio} from '../engine/trang-thai.js';
import {phanDinh,soi,SOI,TANG} from '../engine/phan-dinh.js';
import {ungVien,buocKe,goiDau,conChuaBiet} from '../engine/buoc.js';
import {thamDinhLo,thamDinhCach,ghepLo,loiMoiKhaiLo,guiGi} from '../engine/cau-ai.js';
import {thanhViec,choLuyenTam} from '../engine/cau-noi.js';
import {PHAN,PHEP,THU} from '../engine/khung.js';
import {taskInput} from '../../../game/tasks.js';

const N='2027-01-04';
const moi=(phan='tinh-huong',them={})=>{let b=ghi(trong(),{loai:'lap-chi',ngay:N,text:'việc lớn',phan,gio:4,...them});return ghi(b,...khaiLo(dung(b).chi,N));};
const xem=b=>{const s=dung(b);return [s,docBan(s)];};
let dem=0;
const thu=(b,dk,o={})=>{const id='t'+(++dem),ngay=o.ngay??N;
  b=ghi(b,{loai:'mo-thu',ngay,id,dk,kieu:o.kieu??'thu',viec:o.viec??'làm thử',cach:o.cach??o.viec??'làm thử',dat:'được',bac:'chưa',gio:2,han:themNgay(ngay,14)});
  return ghi(b,{loai:'dong-thu',ngay,id,lam:o.lam??'du',kq:o.kq??'dat',muc:o.muc??2,gio:o.gio??2,canTro:o.canTro,loi:o.loi??'có người đã dùng thật'});};

test('mọi loại phán quyết và mọi phép đều sinh ra đường có lý, không trùng nhau',()=>{
  for(const phan of Object.keys(PHAN)){
    let b=ghi(trong(),{loai:'lap-chi',ngay:N,text:'x',phan});
    b=ghi(b,...khaiLo(dung(b).chi,N,Object.keys(PHEP)));
    const [s,d]=xem(b);
    assert.equal(d.lo.length,8);
    for(const l of d.lo){assert.ok(l.can.length>=3&&l.can.includes('k-muon'),phan+l.ten);assert.ok(l.y&&l.doi&&l.vo);}
    assert.equal(new Set(d.lo.map(l=>[...l.can].sort().join())).size,8);
    assert.ok(buocKe(s,d));
  }
});
test('ngưỡng phải viết trước khi làm, và không sửa được sau khi mở',()=>{
  const b=moi();
  assert.throws(()=>ghi(b,{loai:'mo-thu',ngay:N,id:'a',dk:'k-loi',viec:'x',dat:'',bac:'y',han:N}),/viết trước/);
  assert.throws(()=>ghi(b,{loai:'sua-thu',ngay:N}),/không quen/);
});
test('ghi là trọn vẹn: một sự kiện sai thì cả lượt không vào, bản cũ nguyên vẹn',()=>{
  const b=moi(),n=b.su.length;
  assert.throws(()=>ghi(b,{loai:'chon-lo',ngay:N,id:'l-ban-nho'},{loai:'chon-lo',ngay:N,id:'khong-co'}));
  assert.equal(b.su.length,n);
  assert.throws(()=>ghi(b,{loai:'chon-lo',ngay:'2026-01-01',id:'l-ban-nho'}),/lùi/);
  assert.deepEqual(doc(JSON.stringify(b)),JSON.parse(JSON.stringify(b)));
  assert.throws(()=>doc('{"v":9}'));
});
test('G1: cảm giác, lời AI và việc chưa làm đủ không bao giờ làm sáng cột (chuỗi ngẫu nhiên)',()=>{
  let h=7;const r=n=>(h=(h*1103515245+12345)&0x7fffffff)%n;
  for(let v=0;v<400;v++){
    let b=moi(Object.keys(PHAN)[r(6)]);const ids=dung(b).chi&&[...dung(b).dk.keys()];const that=new Map();
    for(let i=0;i<12;i++){
      const dk=ids[r(ids.length)],lam=['du','mot-phan','chua'][r(3)],kq=['dat','lung-chung','khong'][r(3)],muc=r(5);
      if(r(4)===0){assert.throws(()=>ghi(b,{loai:'ghi-chung',ngay:N,dk,muc:4,nguon:'ai'}));continue;}
      b=thu(b,dk,{lam,kq,muc,kieu:['do','thu','trinh'][r(3)],cach:'c'+r(4)});
      if(kq==='dat'&&lam==='du')that.set(dk,Math.max(that.get(dk)??0,muc));
    }
    for(const d of xem(b)[1].dk.values())if(d.tt==='vung')assert.ok((that.get(d.id)??0)>=3);
  }
});
test('chưa làm đủ thì phương pháp không bị kết tội, dù kết quả xấu',()=>{
  let b=moi();b=thu(b,'k-loi',{lam:'mot-phan',kq:'khong',canTro:'qua-lon'});
  let [s,d]=xem(b);
  assert.equal(d.dk.get('k-loi').cachHong.length,0);
  assert.equal(phanDinh(s,d,'k-loi').tang,'thuc-hanh');
  b=thu(b,'k-loi',{lam:'chua',canTro:'bien-co'});b=thu(b,'k-loi',{lam:'chua',canTro:'bien-co'});b=thu(b,'k-loi',{lam:'chua',canTro:'qua-lon'});[s,d]=xem(b);
  let p=phanDinh(s,d,'k-loi');assert.equal(p.tang,'thuc-hanh');assert.equal(p.lien,2,'chuyện chen ngang không được tính');
  b=thu(b,'k-loi',{lam:'chua'});[s,d]=xem(b);p=phanDinh(s,d,'k-loi');assert.equal(p.tang,'thuc-hanh','lỡ hẹn nhiều lần vẫn không nghi khát vọng');assert.ok(p.doi);
  assert.ok(Object.values(p.daXet).every(x=>!x),'chưa làm gì thì chưa tầng nào được coi là đã xét');
  b=thu(b,'k-loi',{lam:'chua',canTro:'khong-muon'});b=thu(b,'k-loi',{lam:'chua',canTro:'khong-muon'});[s,d]=xem(b);
  assert.equal(phanDinh(s,d,'k-loi').tang,'khat-vong');
});
test('leo tầng đúng thứ tự: phương pháp → điều kiện → con đường',()=>{
  let b=moi();b=thu(b,'k-phan-hoi',{kq:'khong',cach:'nhóm trên mạng'});
  let [s,d]=xem(b);assert.equal(phanDinh(s,d,'k-phan-hoi').tang,'phuong-phap');
  b=thu(b,'k-phan-hoi',{kq:'khong',cach:'nhóm trên mạng'});[s,d]=xem(b);
  assert.equal(phanDinh(s,d,'k-phan-hoi').tang,'phuong-phap','lặp lại cùng một cách không tính là cách thứ hai');
  b=thu(b,'k-phan-hoi',{kq:'khong',cach:'thuê thầy'});[s,d]=xem(b);
  assert.equal(d.dk.get('k-phan-hoi').tt,'chan');assert.equal(phanDinh(s,d,'k-phan-hoi').tang,'dieu-kien');
  assert.equal(ungVien(s,d).find(u=>u.dk==='k-phan-hoi').kieu,'muon');
  b=thu(b,'k-phan-hoi',{kq:'khong',cach:'mượn',kieu:'muon'});[s,d]=xem(b);
  assert.equal(phanDinh(s,d,'k-phan-hoi').tang,'phuong-phap','không bỏ đường khi mới thử hai nguyên lý');
  b=thu(b,'k-phan-hoi',{kq:'khong',cach:'nguyên lý thứ ba'});[s,d]=xem(b);
  const p=phanDinh(s,d,'k-phan-hoi');assert.equal(p.tang,'con-duong');assert.ok(p.khac.length>=1);
});
test('một lần thành công xóa tội cho các lần hỏng trước nó; hỏng mạnh hơn đến sau thì gỡ sáng',()=>{
  let b=moi();b=thu(b,'k-loi',{kq:'khong',cach:'a'});b=thu(b,'k-loi',{kq:'dat',cach:'b',muc:3});
  assert.equal(xem(b)[1].dk.get('k-loi').tt,'vung');
  b=thu(b,'k-loi',{kq:'khong',cach:'c',muc:1});assert.equal(xem(b)[1].dk.get('k-loi').tt,'vung');
  b=thu(b,'k-loi',{kq:'khong',cach:'c',muc:4});assert.notEqual(xem(b)[1].dk.get('k-loi').tt,'vung');
});
test('thử cách thành công nghĩa là xây được, chưa phải đã có; đem ra mà trượt không kết tội cách xây',()=>{
  let b=thu(moi(),'k-loi',{kieu:'do',kq:'khong'});b=thu(b,'k-loi',{kq:'dat',muc:2,cach:'a'});let [s,d]=xem(b);
  assert.equal(d.dk.get('k-loi').tt,'thieu');assert.equal(ungVien(s,d).find(u=>u.dk==='k-loi').kieu,'luyen');
  b=thu(thu(moi(),'k-loi',{kieu:'trinh',kq:'khong',muc:3}),'k-loi',{kieu:'trinh',kq:'khong',muc:3,cach:'khác'});
  assert.equal(xem(b)[1].dk.get('k-loi').cachHong.length,0);
});
test('cách qua thử nhỏ mà hỏng khi dồn sức thì thôi được khuyên; hai cách như vậy là chặn',()=>{
  let b=thu(moi(),'k-loi',{cach:'a'});b=thu(b,'k-loi',{kieu:'luyen',cach:'a',kq:'khong'});let [s,d]=xem(b);
  assert.equal(ungVien(s,d).find(u=>u.dk==='k-loi').kieu,'thu');
  b=thu(b,'k-loi',{cach:'b'});assert.equal(ungVien(...xem(b)).find(u=>u.dk==='k-loi').kieu,'luyen');
  b=thu(b,'k-loi',{kieu:'luyen',cach:'b',kq:'khong'});assert.equal(xem(b)[1].dk.get('k-loi').tt,'chan');
});
test('lưng chừng không tính là được cũng không tính là hỏng',()=>{
  let b=moi();b=thu(b,'k-loi',{kq:'lung-chung'});const [s,d]=xem(b);
  assert.equal(phanDinh(s,d,'k-loi').tang,'chua-do');assert.equal(d.dk.get('k-loi').cachHong.length,0);
});
test('nếm hai buổi đều không muốn mới hỏi lại khát vọng; hỏi đường thấy thừa thì bỏ',()=>{
  let b=moi();b=thu(b,'k-muon',{kieu:'cham',kq:'khong'});let [s,d]=xem(b);assert.equal(phanDinh(s,d,'k-muon').tang,'chua-do');
  b=thu(b,'k-muon',{kieu:'cham',kq:'khong',muc:0});[s,d]=xem(b);assert.equal(phanDinh(s,d,'k-muon').tang,'chua-do','cảm giác không được tính là một buổi');
  b=thu(b,'k-muon',{kieu:'cham',kq:'khong'});[s,d]=xem(b);assert.equal(phanDinh(s,d,'k-muon').tang,'khat-vong');
  b=thu(moi(),'k-nen-tang',{kieu:'hoi',kq:'khong'});[s,d]=xem(b);assert.notEqual(d.dk.get('k-nen-tang').tt,'thua','một lời chưa đủ');
  assert.equal(ungVien(s,d).find(u=>u.dk==='k-nen-tang').kieu,'hoi');
  b=thu(b,'k-nen-tang',{kieu:'hoi',kq:'khong'});[s,d]=xem(b);assert.equal(d.dk.get('k-nen-tang').tt,'thua');
  assert.ok(!ungVien(s,d).some(u=>u.dk==='k-nen-tang'));
  b=thu(b,'k-nen-tang',{kieu:'trinh',kq:'khong',muc:4});assert.equal(xem(b)[1].dk.get('k-nen-tang').tt,'thieu','thực tại bác lại lời người');
});
test('soi: mọi tổ hợp trả lời đều dừng ở một tầng có thật, hỏi không quá sáu câu',()=>{
  const di=(tra,sau)=>{const r=soi(tra);if(r.tang){assert.ok(TANG[r.tang]&&r.vi);return;}assert.ok(sau<6);
    for(const [k] of SOI.find(q=>q.id===r.hoi).chon)di({...tra,[r.hoi]:k},sau+1);};di({},0);
});
test('bận mà không tiến được nhận ra; biết điều sai cũng là tiến',()=>{
  let b=moi();b=ghi(b,{loai:'ghi-cong',ngay:N,gio:20});assert.equal(thuoc(dung(b),N).ket,'ban-khong-tien');
  b=thu(b,'k-loi',{kq:'khong'});assert.equal(thuoc(dung(b),N).ket,'hieu-ra');
  b=thu(b,'k-loi',{kq:'dat',muc:3});assert.equal(thuoc(dung(b),N).ket,'tien');
});
test('đổi đường giữ nguyên công đã xây ở cột chung',()=>{
  let b=moi();b=ghi(b,{loai:'chon-lo',ngay:N,id:'l-than-hanh'});b=thu(b,'k-loi',{muc:3});
  b=ghi(b,{loai:'gac-lo',ngay:N,id:'l-than-hanh',vi:'x'},{loai:'chon-lo',ngay:N,id:'l-ban-nho'});
  const [,d]=xem(b);assert.equal(d.theo.vung,1);assert.ok(d.lo.find(l=>l.id==='l-than-hanh').gac);
});
const AI={nhanDinh:'n',dieuKien:[{ma:'a',ten:'Có người bản ngữ trò chuyện',loai:'con-nguoi',vai:'nen',vi:'v',do:'đếm số buổi trong hai tuần',gio:[20,60]},
  {ma:'b',ten:'Nghe được tốc độ thường',loai:'nang-luc',vai:'mui',vi:'v',do:'nghe một bản tin và ghi lại ý',gio:[100,300]},{ma:'c',ten:'Thiếu cách đo',do:'x'},{ma:'d',ten:'Chắc chắn thành công',do:'đếm số buổi trong hai tuần'}],
  lo:[{ten:'Một',y:'nhờ a và b',can:['a','b'],doi:'',vo:'',la:true},{ten:'Hai tên một đường',y:'nhờ b và a',can:['b','a']},{ten:'Hứa',y:'đảm bảo đạt',can:['a','b']},{ten:'<img onerror=1>',y:'y',can:['a']}]};
test('thẩm định lời AI: loại lời hứa, đường trùng, điều không đo được, và nói rõ vì sao',()=>{
  let b=ghi(trong(),{loai:'lap-chi',ngay:N,text:'x',phan:'tinh-huong',gio:5});
  const r=thamDinhLo('lời dẫn '+JSON.stringify(AI),N);
  assert.equal(r.su.filter(e=>e.loai==='them-lo').length,1);assert.equal(r.bo.length,5);
  b=ghi(b,...r.su);const [s,d]=xem(b);
  assert.ok([...d.dk.values()].every(x=>x.nguon==='ai'&&x.tt==='mo'));
  assert.deepEqual(tinhGio(s,d,d.lo[0]).tuan,[24,72]);
  assert.throws(()=>thamDinhLo('{"lo":[]}',N),/không thay đổi/);assert.throws(()=>thamDinhLo('không phải',N));
  assert.throws(()=>thamDinhCach('{"cach":[{"ten":"a","viec":"b"}]}'));
});
test('lời AI dài thì dừng ở hết câu, không cắt giữa chừng',()=>{
  const r=thamDinhLo(JSON.stringify({...AI,loi:'Nhờ chị ấy kể một chuyện bằng tiếng mẹ đẻ. '.repeat(40)+'\n\nĐoạn hai.'}),N);assert.equal(r.loi.length,2);assert.ok(r.loi[0].length<=900&&r.loi[0].endsWith('đẻ.'));
});
test('điều người dùng thấy trước khi gửi đúng bằng điều nằm trong lời mời',()=>{
  const s=dung(moi('dong-nghe',{giu:'bữa tối với con',vi:'vì sao đó'}));const p=loiMoiKhaiLo(s);
  for(const [,v] of guiGi(s))assert.ok(p.includes(v));
});
test('bước đang mở thành việc hợp lệ của bản lưu trò chơi hiện hành',()=>{
  const b=ghi(moi(),{loai:'mo-thu',ngay:N,id:'z',dk:'k-loi',viec:'x'.repeat(200),dat:'được',bac:'chưa',gio:2,han:themNgay(N,7)});
  const v=taskInput(thanhViec(dung(b).thu.get('z'),dung(b)));assert.equal(v.minutes,120);
  assert.ok(taskInput(thanhViec(dung(b).thu.get('z'),dung(b),'muc-tieu')).goal);
});
test('nộp cho Luyện Tâm chỉ khi có mốc trước và thực tại sau; không tự xét cảnh giới',()=>{
  let b=thu(moi(),'k-loi',{kieu:'do',kq:'khong',muc:2});assert.equal(choLuyenTam(dung(b)).length,0);
  b=thu(b,'k-loi',{ngay:'2027-03-01',muc:3});assert.equal(choLuyenTam(dung(b))[0].cachNgay,56);
});
test('mỗi kiểu bước có gợi ý dấu và lời nhắc điều còn chưa biết; engine không chạm DOM, mạng, nhật ký',async()=>{
  for(const k of Object.keys(THU)){assert.equal(goiDau(k).length,2);assert.ok(conChuaBiet(k));}
  const {readdir,readFile}=await import('node:fs/promises');const u=new URL('../engine/',import.meta.url);
  for(const f of await readdir(u))assert.ok(!/\b(document|window|fetch|localStorage|diary|Date\.now|Math\.random)\b/.test(await readFile(new URL(f,u),'utf8')),f);
  assert.equal(xepPhep({phan:'tinh-huong',gio:3})[0],'ban-nho');
});
test('ghép lời mách: gác đường chung chưa ai đụng, giữ đường đang đi hoặc đã có chứng; bước đầu của AI đứng đầu',()=>{
  let b=moi();b=ghi(b,{loai:'chon-lo',ngay:N,id:'l-ban-nho'});b=ghi(b,...ghepLo(dung(b),{...thamDinhLo(JSON.stringify({...AI,anToan:'Hỏi y tá trước',buocDau:{ma:'b',viec:'Trông lớp giúp chị hàng xóm trọn một buổi chiều',vi:'v',dat:'Sáu em ngồi hết',bac:'Dưới ba em',gio:3}}),N,'z')},N));
  const [s,d]=xem(b);assert.deepEqual(d.mo.filter(l=>l.nguon==='khung').map(l=>l.id),['l-ban-nho']);
  const u=ungVien(s,{...d,theo:null})[0];assert.match(u.viec,/chị hàng xóm/);assert.equal(u.dat,'Sáu em ngồi hết');assert.match(u.anToan,/y tá/);assert.ok(ungVien(s,{...d,theo:null}).every(x=>/y tá/.test(x.anToan)),'lời an toàn đi cùng mọi bước');assert.ok(d.lo.find(l=>l.nguon==='ai').can.includes('k-muon'));
});
test('điều chỉ tìm ra được thì không bảo người ta xây; hai lần tìm không thấy thì đổi người hoặc đổi thứ làm',()=>{
  let b=thu(moi('nguoi-dung'),'k-can',{kieu:'do',kq:'khong',muc:3});let [s,d]=xem(b);
  assert.match(ungVien(s,d).find(u=>u.dk==='k-can').viec,/nhóm người khác/);
  b=thu(b,'k-can',{kieu:'do',kq:'khong',muc:3});[s,d]=xem(b);const p=phanDinh(s,d,'k-can');assert.equal(p.tang,'con-duong');assert.match(p.vi,/Đổi nhóm người/);
});
test('làm một phần không thắp sáng; mức 3 phải kể ai đã trả lời; ý muốn và nhịp phải còn đúng sau hai tuần',()=>{
  let b=thu(moi(),'k-loi',{kieu:'do',lam:'mot-phan',kq:'dat',muc:4});assert.equal(xem(b)[1].dk.get('k-loi').tt,'dau');
  assert.throws(()=>thu(moi(),'k-loi',{muc:3,loi:' '}),/ai hay điều gì/);
  b=thu(moi(),'k-muon',{kieu:'cham',muc:3});assert.equal(xem(b)[1].dk.get('k-muon').tt,'dau');
  b=thu(b,'k-muon',{kieu:'cham',muc:3,ngay:themNgay(N,15)});assert.equal(xem(b)[1].dk.get('k-muon').tt,'vung');
});
test('vừa hẹn mà chưa làm thì không đưa lại y nguyên bước ấy; cảm giác không thành mốc',()=>{
  let b=moi(),[s,d]=xem(b);const u=buocKe(s,d);b=thu(b,u.dk,{kieu:u.kieu,lam:'chua'});[s,d]=xem(b);assert.notEqual(buocKe(s,d).dk,u.dk);
  b=thu(moi(),'k-loi',{kieu:'do',kq:'khong',muc:0});[s,d]=xem(b);assert.equal(phanDinh(s,d,'k-loi').tang,'chua-do');
});
test('bỏ một điều kiện đang có bước mở: bước được hủy có ghi, khôi phục được; vốn khai ra mở đúng đường',()=>{
  let b=ghi(moi(),{loai:'mo-thu',ngay:N,id:'q',dk:'k-loi',viec:'x',dat:'a',bac:'b',han:N},{loai:'bo-dk',ngay:N,id:'k-loi'});
  let [s,d]=xem(b);assert.equal(d.dang.length,0);assert.equal(s.huy.length,1);b=ghi(b,{loai:'lai-dk',ngay:N,id:'k-loi'});assert.ok(xem(b)[1].dk.has('k-loi'));
  assert.ok(xepPhep({phan:'cong-dong',gio:8},[{text:'dạy bơi sáu năm'}]).includes('bac-cau'));
});
test('hai đường cùng điều kiện: khác lôgic thì giữ cả hai, chỉ đổi tên thì loại một',()=>{
  const dk=['a','b'].map(m=>({ma:m,ten:'Điều '+m,loai:'nang-luc',do:'đếm số lần làm được trong tuần'})),lo=y=>[{ten:'Một',y:'Chiếu bản thô cho chính người trong bản xem một tối',can:['a','b']},{ten:'Hai',y,can:['a','b']}];
  assert.equal(thamDinhLo(JSON.stringify({dieuKien:dk,lo:lo('Gửi kho tư liệu vào lưu trữ trước, phim lớn lên từ đó')}),N).bo.length,0);
  assert.equal(thamDinhLo(JSON.stringify({dieuKien:dk,lo:lo('Chiếu bản thô cho người trong bản xem vào một tối')}),N).bo.length,1);
});
test('hỏi AI kèm sổ: sổ mang dấu viết trước và kết quả thật; lời AI được giữ mà không làm sáng đèn nào',()=>{
  let b=thu(moi(),'k-loi',{cach:'học thuộc',kq:'khong',muc:2,loi:'quên giữa chừng'});b=thu(b,'k-loi',{lam:'chua',canTro:'bien-co'});let [s,d]=xem(b);
  const so=soViet(s);assert.match(so,/học thuộc/);assert.match(so,/Chưa được nếu/);assert.match(so,/quên giữa chừng/);assert.match(so,/chen ngang/);
  assert.ok(loiMoiSo(s,'em nản quá',N).includes('em nản quá'));
  const r=thamDinhSo(JSON.stringify({loi:'Đoạn một.\n\nĐoạn hai.',buocKe:{id:'[k-loi]',cach:'x',viec:'Kể lại cho một người nghe trong mười phút',dat:'kể hết',bac:'dừng hai lần'}}),s);
  assert.equal(r.loi.length,2);assert.equal(r.buoc.dk,'k-loi');assert.equal(thamDinhSo('{"loi":"a","buocKe":{"id":"khong-co","viec":"việc đủ dài để qua","dat":"a","bac":"b"}}',s).buoc,null);assert.throws(()=>thamDinhSo('{}',s));
  const truoc=[...d.dk.values()].map(x=>x.tt).join();b=ghi(b,{loai:'loi-ai',ngay:N,text:'Bạn đã làm được rồi, mọi đèn sáng.'});assert.equal([...xem(b)[1].dk.values()].map(x=>x.tt).join(),truoc);
});
