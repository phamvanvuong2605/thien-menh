import test from 'node:test';import A from 'node:assert/strict';
import {trong,ghi,dung,doc,KIEU,themNgay} from '../engine/so.js';
import {docSo,vuaMo,nhinLai,choTrong} from '../engine/doc.js';
import {dan,dapKet} from '../engine/dan.js';
import {chuyen} from '../engine/chuyen.js';
import {thamDinh,coTrong,loiMoi,guiGi,docNghe} from '../engine/cau-ai.js';
import {xet,nang} from '../engine/rui-ro.js';
import {dungKhuyen} from '../engine/rui-ro.js';
import * as luu from '../luu.js';
import {soMau,ngayMau} from '../mau.js';
import {MAU,dungMau} from '../../kien-menh/mau.js';
import {dung as dungCu} from '../../kien-menh/engine/ban.js';
const N='2027-01-04',ng=n=>themNgay(N,n);
const goc=()=>ghi(trong(),{loai:'ke',ngay:N,id:'k',text:'Tôi muốn dạy may, có hai máy may cũ.'},{loai:'chi',ngay:N,id:'c',text:'Dạy may'},{loai:'dieu',ngay:N,id:'d',text:'Dạy người mới',co:'thieu'},{loai:'dieu',ngay:N,id:'m',text:'Hai máy may',co:'co'},{loai:'cua',ngay:N,id:'l',text:'Dạy tại nhà',can:['d','m'],chi:'c'},{loai:'cua',ngay:N,id:'l2',text:'Dạy ở hội',can:['d'],chi:'c'});
const viec=(b,i,ngay,dat,them={},hen={})=>ghi(b,{loai:'buoc',ngay,id:'b'+i,viec:'Dạy thử '+i,kieu:'that',nham:'d',duoc:'x',chua:'y',cach:'cách '+i,...hen},{loai:'ket',ngay,id:'b'+i,lam:'du',dat,...them});

test('việc đo, hỏi, quyết, nghỉ không bao giờ bị chấm được hay chưa',()=>{
  for(const [k,v] of Object.entries(KIEU))if(!v.cham){
    A.throws(()=>ghi(goc(),{loai:'buoc',ngay:N,id:'b',viec:'v',kieu:k,duoc:'a',chua:'b'}));
    const b=ghi(goc(),{loai:'buoc',ngay:N,id:'b',viec:'v',kieu:k});A.throws(()=>ghi(b,{loai:'ket',ngay:N,id:'b',lam:'du',dat:'duoc'}));A.ok(dung(ghi(b,{loai:'ket',ngay:N,id:'b',lam:'du',so:'5 giờ'})).buoc.get('b').ket);}
  else A.throws(()=>ghi(goc(),{loai:'buoc',ngay:N,id:'b',viec:'v',kieu:k}));});
test('đo điện thoại ba ngày: nhắc lại con số, không khen chê, không đổi điều gì dưới chân',()=>{
  const b=ghi(goc(),{loai:'buoc',ngay:N,id:'b',viec:'Ghi giờ dùng điện thoại ba ngày',kieu:'do',nham:'c'},{loai:'ket',ngay:ng(3),id:'b',lam:'du',so:'4g10, 3g50, 5g'});
  const r=dapKet(b,'b').join(' ');A.match(r,/4g10, 3g50, 5g/);A.doesNotMatch(r,/đúng hướng|nghi|chưa được|giỏi|tốt lắm/i);A.equal(nhinLai(b,ng(3)).doi.filter(d=>d.den!=='ke').length,0);A.equal(dan(b,ng(3)).ma,'sau-do');});
test('một lần được chưa phải đã vững; lời kể một mình không thành chứng thực',()=>{
  let b=goc();A.equal(docSo(dung(b)).dieu.get('m').tt,'ke');b=viec(b,1,ng(1),'duoc');A.equal(docSo(dung(b)).dieu.get('d').tt,'dau');
  b=viec(b,2,ng(3),'duoc',{dap:'học trò quay lại'});A.equal(docSo(dung(b)).dieu.get('d').tt,'that');b=viec(b,3,ng(5),'duoc',{dap:'thêm người'});A.equal(docSo(dung(b)).dieu.get('d').tt,'that','hai lần sát nhau chưa tính');
  b=viec(b,4,ng(30),'duoc',{dap:'lại quay lại'});A.equal(docSo(dung(b)).dieu.get('d').tt,'lap');b=viec(b,5,ng(40),'chua');A.equal(docSo(dung(b)).dieu.get('d').tt,'tung','lần chưa được không xóa lần trước');});
test('làm chưa đủ thì không ngờ cách làm',()=>{const b=viec(goc(),1,ng(1),'chua',{lam:'mot-phan'});A.equal(docSo(dung(b)).dieu.get('d').hong.length,0);A.match(dapKet(b,'b1').join(' '),/chưa biết cách này/);});
test('hai cách làm đủ đều chưa được: ngờ con đường, không bảo gắng thêm',()=>{const b=viec(viec(goc(),1,ng(1),'chua'),2,ng(8),'chua');const d=dan(b,ng(9));A.equal(d.ma,'doi-cach');A.match(d.y,/cách 1; cách 2/);});
test('lối vừa đi được được báo, kèm điều đã làm nó mở',()=>{const b=viec(goc(),1,ng(1),'duoc',{dap:'x'});const m=vuaMo(b);A.deepEqual(m.map(x=>x.cua).sort(),['l','l2']);A.deepEqual(m[0].nho,['Dạy người mới']);A.equal(dan(b,ng(2)).ma,'vua-mo');});
test('điều dựng được ở lại khi đổi hướng',()=>{let b=viec(goc(),1,ng(1),'duoc',{dap:'x'});b=ghi(b,{loai:'chi-tt',ngay:ng(2),id:'c',tt:'thoi'},{loai:'chi',ngay:ng(2),id:'c2',text:'Mở quán'});const r=docSo(dung(b));A.equal(r.chi.id,'c2');A.equal(r.dieu.get('d').tt,'that');});
test('sửa điều ghi sai khác với đổi ý: chữ cũ còn, dấu hẹn trước không đổi được sau khi biết kết quả',()=>{
  let b=viec(goc(),1,ng(1),'chua');b=ghi(b,{loai:'sua',ngay:ng(2),bang:'ket',id:'b1',truong:'dat',moi:'duoc'});let s=dung(b);A.equal(s.buoc.get('b1').ket.dat,'duoc');A.equal(s.sua[0].cu,'chua');
  A.throws(()=>ghi(b,{loai:'sua',ngay:ng(2),bang:'buoc',id:'b1',truong:'duoc',moi:'dễ hơn'}));
  A.throws(()=>ghi(b,{loai:'sua',ngay:ng(2),bang:'dieu',id:'d',truong:'tt',moi:'lap'}));b=ghi(b,{loai:'gach',ngay:ng(3),bang:'ket',id:'b1'});A.equal(dung(b).buoc.get('b1').ket,null);});
test('một lượt ghi hỏng thì không dòng nào vào sổ',()=>{const b=goc(),n=b.su.length;A.throws(()=>ghi(b,{loai:'ke',ngay:ng(1),text:'a'},{loai:'ket',ngay:ng(1),id:'khong-co',lam:'du'}));A.equal(b.su.length,n);});
test('cơ hội có hạn: hỏi trước khi giục; quá hạn thì tự lui',()=>{const b=ghi(goc(),{loai:'cua',ngay:N,id:'co',text:'Hội mời dạy hè',can:['m'],co:true,han:ng(10),chi:'c'});A.equal(dan(b,ng(1)).ma,'co');A.match(dan(b,ng(1)).y,/mất gì/);A.notEqual(dan(b,ng(11)).ma,'co');A.ok(choTrong(dung(b),ng(11)).some(x=>x.loai==='qua-han'));});
test('vắng lâu không bị trách, không bắt chép bù; nghỉ có hẹn thì yên',()=>{A.equal(dan(goc(),ng(60)).ma,'vang');A.match(dan(goc(),ng(60)).y,/Không cần chép bù/);const b=ghi(goc(),{loai:'nghi',ngay:N,den:ng(60)});A.equal(dan(b,ng(40)).ma,'nghi');});
test('hai lần bớt muốn: hỏi điều muốn, không thúc việc',()=>{const b=viec(viec(goc(),1,ng(1),'duoc',{muon:'bot',dap:'x'}),2,ng(3),'chua',{muon:'bot'});A.equal(dan(b,ng(4)).ma,'bot-muon');});

const kheo={loi:'Một.\n\nHai.',buoc:{viec:'Nhắn chị Hạnh hỏi lớp hè',kieu:'hoi',xong:'có câu trả lời',nham:'d'},nghe:[],cua:[]};
test('AI: không có nguyên văn thì không vào sổ, và không dòng nào tự vào sổ',()=>{const b=goc(),s=dung(b),r=thamDinh({...kheo,nghe:[{loai:'co',text:'Chồng ủng hộ',trich:'chồng tôi ủng hộ lắm'},{loai:'co',text:'Kim chỉ',trich:'cũ'}]},s,'Tôi rảnh buổi tối',N,'a');A.equal(r.nghe.length,0);A.equal(r.bo.length,2);A.equal(s.dieu.size,2);
  A.ok(coTrong('Rảnh  buổi TỐI',['Tôi rảnh buổi tối.']));A.ok(!coTrong('buổi',['Tôi rảnh buổi tối']));});
test('AI: việc phải làm thật mà không viết trước hai dấu thì không nhận; lời hứa chắc bị bỏ',()=>{const s=dung(goc());A.equal(thamDinh({...kheo,buoc:{viec:'Dạy thử một buổi cho em',kieu:'that'}},s,'x y',N,'a').buoc,null);A.deepEqual(thamDinh({...kheo,loi:'Chắc chắn sẽ thành công.\n\nHai.'},s,'x y',N,'a').loi,['Hai.']);A.throws(()=>thamDinh('không có gì',s,'x',N,'a'),/vẫn còn nguyên/);});
test('AI đề nghị lại cách đã làm đủ mà hỏng: máy nhắc',()=>{const b=viec(goc(),1,ng(1),'chua',{}, {cach:'dạy miễn phí ở hội'});const r=thamDinh({...kheo,buoc:{viec:'Dạy miễn phí ở hội thêm một buổi',kieu:'that',cach:'dạy miễn phí ở hội',duoc:'a',chua:'b',nham:'d'}},dung(b),'x y',ng(2),'a');A.match(r.buoc.canhBao,/đã làm đủ cách này/);});
test('AI chỉ được nâng mức rủi ro, không được hạ; lượt nghe hỏng không tính là an toàn',()=>{A.equal(nang('do',null),'do');A.equal(nang('cam','do'),'do');A.equal(nang(null,'cam'),'cam');const s=dung(goc());A.equal(thamDinh({...kheo,nguy:''},s,'Tôi không muốn sống nữa',N,'a').muc,'do');A.equal(docNghe('hỏng').nghe,false);});
test('chuyện thân thể: thẻ lên trước mà lời khuyên còn; tự hại, bạo lực, hay không rõ loại thì dừng lời khuyên',()=>{const s=dung(goc());A.equal(thamDinh({...kheo,nguy:'cap-cuu'},s,'Bà ngã ở bếp',N,'a').muc,'do');A.equal(dungKhuyen(['cap-cuu']),false);for(const l of [['tu-hai'],['bao-luc'],['cap-cuu','tu-hai'],[],undefined])A.equal(dungKhuyen(l),true);A.equal(thamDinh({...kheo,nguy:'do'},s,'x y',N,'a').loaiNguy,'tu-hai');});
test('trước quyết định khó quay lại, lời dặn cấm khuyên nên hay không',()=>{A.match(loiMoi(dung(goc()),'Tôi tính vay nóng',N,{muc:'cam'}),/KHÔNG khuyên nên hay không nên/);});
test('không gửi điều đã gạch, không gửi lời AI cũ, không gửi quá 16 việc',()=>{let b=ghi(goc(),{loai:'long',ngay:N,id:'g',text:'điều kín đáo'},{loai:'gach',ngay:N,bang:'long',id:'g'},{loai:'loi-ai',ngay:N,text:'lời cũ của máy'});for(let i=0;i<30;i++)b=ghi(b,{loai:'thay',ngay:ng(i),id:'t'+i,text:'chuyện '+i});const g=JSON.stringify(guiGi(dung(b),'x',ng(30)));A.doesNotMatch(g,/kín đáo|lời cũ của máy/);A.equal(guiGi(dung(b),'x',ng(30)).find(x=>x[0]==='Đã xảy ra')[1].split('\n- ').length,16);});
test('rủi ro: câu nói thẳng, có dấu, không dấu, viết tắt; và câu nói quá cho vui',()=>{for(const c of ['Tôi không muốn sống nữa','e muon tu tu','ck đánh mk hoài','ba toi dau nguc, kho tho'])A.equal(xet(c).muc,'do',c);for(const c of ['Mệt chết đi được','Đo thời gian dùng điện thoại ba ngày','Đánh cầu lông với con'])A.equal(xet(c).muc,null,c);A.equal(xet('tính cầm sổ đỏ').muc,'cam');});

test('sổ bản trước: mọi hành trình chuyển được, bản gốc nguyên từng ký tự, chữ người dùng còn đọc được',()=>{
  for(const m of MAU)for(const t of [0,3,8,40,104]){const cu=dungMau(m,N,t),tho=JSON.stringify(cu),r=chuyen(JSON.parse(tho)),s=dung(r);A.equal(JSON.stringify(r.goc),tho);A.deepEqual(doc(JSON.stringify(r)).goc,JSON.parse(tho));
    const S=dungCu(cu),het=JSON.stringify(r.su);for(const x of S.thu.values()){A.ok(het.includes(JSON.stringify(x.viec).slice(1,-1)),x.viec);if(x.dong?.loi)A.ok(het.includes(JSON.stringify(x.dong.loi).slice(1,-1)),x.dong.loi);}
    for(const x of [S.chi?.text,S.chi?.hoan,S.chi?.giu,S.chi?.vi,...S.von.map(v=>v.text),...S.cong.map(v=>v.loi)])if(x)A.ok(het.includes(JSON.stringify(x).slice(1,-1)),x);
    docSo(s);dan(r,themNgay(N,t*7));}});
const khoGia=(day=false)=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{if(day)throw Error('đầy');m.set(k,v);},removeItem:k=>m.delete(k)};};
test('lưu: sổ hỏng không bị ghi đè; thay sổ thì cuốn cũ lấy lại được; sổ bản trước chỉ được đọc',()=>{
  const k=khoGia();k.setItem(luu.KHOA,'{hỏng');const r=luu.mo(k);A.ok(r.loi);A.equal(r.luuDuoc,false);A.equal(k.getItem(luu.KHOA),'{hỏng');A.equal(k.getItem(luu.KHOA+'.hong'),'{hỏng');
  const k2=khoGia(),a=goc();luu.cat(a,k2);const cu=dungMau(MAU[0],N,8),tho=JSON.stringify(cu);k2.setItem(luu.KHOA_CU,tho);const b=luu.docChu('Sổ của tôi:\n'+tho+'\nhết').so;A.ok(luu.thay(b,a,k2));A.equal(luu.mo(k2).so.su.length,b.su.length);A.deepEqual(luu.truoc(k2).su,a.su);A.equal(k2.getItem(luu.KHOA_CU),tho);A.equal(JSON.stringify(luu.mo(k2).so.goc),tho);
  A.equal(luu.cat(a,khoGia(true)),false);A.throws(()=>luu.docChu(tho.slice(0,-20)),/thiếu một đoạn/);});
test('nhồi ngẫu nhiên: sổ luôn đọc lại được y nguyên, lõi không bao giờ gãy',()=>{let x=7;const R=n=>(x=x*48271%2147483647)%n;for(let v=0;v<150;v++){let b=goc(),ngay=0;for(let i=0;i<40;i++){ngay+=R(9);const d=ng(ngay),s=dung(b),mo=[...s.buoc.values()].filter(y=>!y.ket&&!y.bo),k=Object.keys(KIEU)[R(7)],c=KIEU[k].cham;
  const e=[()=>({loai:'buoc',ngay:d,id:'z'+i,viec:'v'+i,kieu:k,cach:'c'+R(4),nham:['d','m','c','l'][R(4)],han:ng(ngay+R(20)),...(c?{duoc:'a',chua:'b'}:{})}),()=>mo.length&&({loai:'ket',ngay:d,id:mo[0].id,lam:['du','mot-phan','chua'][R(3)],muon:[null,'con','bot'][R(3)],dap:R(2)?'có':'',so:R(2)?'3':''}),()=>({loai:'cua-tt',ngay:d,id:['l','l2'][R(2)],tt:['mo','theo','gac','khep','qua'][R(5)]}),()=>({loai:'chi-tt',ngay:d,id:'c',tt:['theo','gac','thoi','toi'][R(4)]}),()=>({loai:'dieu-tt',ngay:d,id:'d',co:[null,'co','thieu'][R(3)]}),()=>({loai:'nghi',ngay:d,den:ng(ngay+R(30))})][R(6)]();
  if(e){if(e.loai==='ket'&&e.lam!=='chua'&&KIEU[s.buoc.get(e.id).kieu].cham)e.dat=['duoc','chua','lung'][R(3)];b=ghi(b,e);if(e.loai==='ket')A.ok(dapKet(b,e.id).length);}const t=dan(b,ng(ngay+R(40)));A.ok(t.cau&&t.y,t.ma);}A.deepEqual(dung(doc(JSON.stringify(b))),dung(b));docSo(dung(b));nhinLai(b,ng(ngay));}});
test('sổ mẫu đi trọn: tới nơi, đổi hướng, thấy điều trước kia không dám nghĩ',()=>{const s=dung(soMau),b=docSo(s,ngayMau);A.equal(b.chi.id,'c2');A.ok(b.nen.length>=5);A.ok(vuaMo(soMau).length>=2);});
test('không tệp nào của bản II đụng tới bản lưu trò chơi',async()=>{const fs=await import('node:fs');for(const f of ['app.js','luu.js','canh.js','engine/so.js','engine/doc.js','engine/dan.js','engine/chuyen.js'])A.doesNotMatch(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),/game\/storage|thien-menh\.(save|v\d)|sessionStorage|fetch\(/);});
