// Những lỗi mà vòng phản biện độc lập đã tái hiện được. Mỗi bài giữ một lỗi không quay lại.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {planDay} from '../game/dong-ngay.js';
import {asBig,awayUntil,parseLines,readParts} from '../game/doc-viec-lon.js';
import {allFit,board,stuckOf,ways} from '../game/khai-nguyen.js';
import {dayDate,shiftDay} from '../game/tasks.js';
import {bigBrief,bigPage} from '../ui/khai-nguyen.js';
import {dayBook,draftMarkup} from '../ui/dong-ngay.js';

let serial=0;
const id=()=>'p'+(++serial),D0='2026-12-28';
const at=(day,h=8,m=0)=>{const d=dayDate(day);d.setHours(h,m,0,0);return d;};
const act=(s,a,d=at(D0))=>{const r=apply(s,a,d,id).state;decode(JSON.stringify(r));return r;};
const born=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'});
const write=(text,d=at(D0),s=born())=>act(s,{type:'dayAdd',text},d);
const who=(s,title)=>s.tasks.find(t=>t.title===title);
const go=(s,d,...ops)=>act(s,{type:'knDo',ops},d);
const row=(s,title,d=at(D0))=>board(s,d).byId.get(who(s,title).id);
const read=text=>parseLines(text,at(D0))[0];
const looks=(s,d)=>{const html=bigPage(s,d)+dayBook(s,d);assert.doesNotMatch(html,/undefined|NaN|\bnull\b/);return html;};

test('Trễ vì ngày bắt đầu, vì phải chờ hay vì thứ tự: trang Việc lớn vẫn mở, nói đúng quãng thiếu giờ',()=>{
  let s=write('Viết luận văn 20 giờ hạn 10/1');
  s=go(s,at(D0),{op:'hold',id:who(s,'Viết luận văn').id,to:'2027-01-08'});
  assert.match(looks(s,at(D0)),/Từ 8\/1 tới 10\/1 cần 20 giờ/);
  looks(write('Dự án: Khảo sát 40 giờ\nViết báo cáo 30 giờ sau khi xong khảo sát, hạn 5/1'),at(D0));
  assert.match(looks(write('Viết luận văn 22 giờ từ 2/1 hạn 5/1'),at(D0)),/Không đủ ngày cho mọi hạn/);
});
test('Hết ngày chờ thì việc tự trở lại, và những ngày chờ không bị tính là ngày bỏ bê',()=>{
  let s=write('Viết luận văn 60 giờ trong 20 ngày');
  s=go(s,at(D0),{op:'hold',id:who(s,'Viết luận văn').id,to:'2026-12-30'});
  assert.equal(row(s,'Viết luận văn',at('2026-12-29')).state,'hold');
  assert.notEqual(row(s,'Viết luận văn',at('2026-12-31')).state,'hold');
  let k=write('Viết sách 40 giờ hạn 30/1');
  k=go(k,at(D0),{op:'hold',id:who(k,'Viết sách').id,to:'2027-01-04'});
  const d=at('2027-01-04'),b=board(k,d);
  assert.equal(b.pace,null);assert.equal(stuckOf(k,b,d),null);assert.equal(ways(k,b,d),null);
  // Đang chờ qua cả ngày hạn thì ngày hạn cũng không bị xếp việc.
  let h=write('Viết báo cáo 20 giờ hạn 1/1');
  h=go(h,at(D0),{op:'hold',id:who(h,'Viết báo cáo').id,to:'2027-01-08'});
  assert.equal(planDay(h,at('2027-01-01')).blocks.length,0);
});
test('Hạn theo giờ trong hôm nay: thiếu giờ thì nói thiếu, qua giờ thì là quá hạn',()=>{
  const s=write('Dự án: Viết báo cáo 3 giờ hạn 17h hôm nay',at(D0,16)),r=row(s,'Viết báo cáo',at(D0,16));
  assert.equal(r.state,'late');
  const html=looks(s,at(D0,16));
  assert.match(html,/không kịp hạn 28\/12/);assert.doesNotMatch(html,/Mọi hạn đều kịp/);
  assert.equal(row(write('Dự án: Viết đề 3 giờ hạn 17h hôm nay',at(D0,8)),'Viết đề',at(D0,18)).state,'overdue');
});
test('Phần việc tới hạn hôm nay bị việc khác lấn chỗ thì hiện ra, không lặng lẽ biến mất',()=>{
  const d=at(D0,14);
  let s=write('Dự án: Soạn đề 4 giờ hạn hôm nay\nDọn kho 5 tiếng',d);
  s=act(s,{type:'dayFirst',id:who(s,'Dọn kho').id},d);
  const plan=planDay(s,d),need=plan.jobs.get(who(s,'Soạn đề').id)?.need??0;
  assert.ok(need>=240||plan.impossible.some(x=>x.id===who(s,'Soạn đề').id)||plan.out.length,JSON.stringify([need,plan.out,plan.impossible]));
});
test('Khoảng cách, mốc giờ và nhịp lặp không bị đọc thành khối lượng',()=>{
  for(const text of ['Trả hàng trong 48 giờ','Uống thuốc cách 8 giờ trong 5 ngày','Uống thuốc 8 giờ một lần trong 5 ngày','Gia hạn visa trong 30 ngày, nộp trước 20 giờ','Thiền 1 giờ trong 10 ngày','Mai viết đề cương 5 tiếng'])
    assert.equal(read(text).big,undefined,text);
  const x=read('Nộp hồ sơ trong 72 giờ');
  assert.deepEqual([x.title,x.due,x.by],['Nộp hồ sơ','2026-12-31',480]);
  assert.deepEqual(readParts('Họp lúc 8h\nĐọc 8h').map(p=>p.m),[0,480]);
});
test('Ngày bắt đầu, số viết bằng chữ, giờ kèm phút và quãng năm đều được giữ',()=>{
  const q=text=>{const x=read(text);return [x.title,x.start,x.due,x.big?.total];};
  assert.deepEqual(q('Làm web 40 giờ từ 5/1 hạn 30/1'),['Làm web','2027-01-05','2027-01-30',2400]);
  assert.deepEqual(q('Ngày mai làm web 40 giờ hạn 30/1'),['Làm web','2026-12-29','2027-01-30',2400]);
  assert.deepEqual(q('Thực tập 300 giờ từ 5/1 đến 30/3'),['Thực tập','2027-01-05','2027-03-30',18000]);
  assert.deepEqual(q('Làm web 40 giờ trong 2 tuần kể từ 5/1'),['Làm web','2027-01-05','2027-01-19',2400]);
  assert.deepEqual(q('Viết sách sáu mươi giờ trong hai mươi ngày'),['Viết sách','','2027-01-17',3600]);
  assert.deepEqual(q('Dựng phim 12 giờ 30 phút trong 5 ngày'),['Dựng phim','','2027-01-02',750]);
  assert.deepEqual(q('Viết luận văn 60h/20 ngày'),['Viết luận văn','','2027-01-17',3600]);
  assert.deepEqual(q('Luận án 1500 giờ trong 2 năm'),['Luận án','','2028-12-28',90000]);
  assert.match(read('Làm đồ án trong 3 tuần').alt.text,/nhiều ngày/);
});
test('“Mọi hạn đều kịp” chỉ hiện khi đúng là mọi hạn đều kịp',()=>{
  const s=write('Viết luận văn 12 giờ hạn 4/1\nLàm web 30 giờ hạn 25/1'),d=at('2027-01-05'),b=board(s,d);
  assert.equal(allFit(b),false);
  assert.match(bigBrief(s,b,d),/đã qua hạn/);
  assert.match(bigBrief(s,board(s,at(D0)),at(D0)),/Mọi hạn đều kịp/);
});
test('Việc phải xong trước mà đang gác thì việc sau đứng chờ; mở lại là chạy tiếp',()=>{
  let s=write('Viết luận văn 20 giờ hạn 20/1\nSửa bản thảo 12 giờ sau khi xong viết luận văn, hạn 30/1');
  const first=who(s,'Viết luận văn').id;
  s=go(s,at(D0),{op:'hold',id:first,to:''});
  assert.equal(row(s,'Sửa bản thảo').state,'blocked');
  assert.match(looks(s,at(D0)),/mà việc ấy đang gác lại/);
  s=go(s,at(D0),{op:'back',id:first});
  assert.notEqual(row(s,'Sửa bản thảo').state,'blocked');
  // Tạm dừng ở sổ cũng mở lại được bằng cùng một nút.
  s=act(s,{type:'pause',id:first});assert.equal(row(s,'Viết luận văn').state,'hold');
  s=go(s,at(D0),{op:'back',id:first});assert.notEqual(row(s,'Viết luận văn').state,'hold');
});
test('Không khớp được việc phải xong trước thì lời ấy ở lại trong tên và được báo ngay khi gõ',()=>{
  const text='Sửa bản thảo 12 giờ sau khi xong khảo sát, hạn 30/1';
  assert.ok(who(write(text),'Sửa bản thảo sau khi xong khảo sát'));
  assert.match(draftMarkup(born(),text,at(D0)),/Chưa có việc lớn nào khớp/);
});
test('Số buổi mỗi tuần đúng với số đã chọn; bản sao vẫn là việc lớn; việc đo bằng số lượng không vào nhầm',()=>{
  for(const n of [1,2,3,4,5,7]){
    let s=write('Học đàn 100 giờ');
    s=go(s,at(D0),{op:'weekly',id:who(s,'Học đàn').id,n});
    const days=board(s,at(D0)).plan.days.slice(0,28).filter(x=>Object.keys(x).length).length;
    assert.ok(Math.abs(days/4-n)<=.5,n+' buổi: '+days/4);
  }
  let s=write('Học đàn 100 giờ');
  s=act(s,{type:'copy',id:who(s,'Học đàn').id});
  assert.equal(who(s,'Học đàn (bản sao)').lon.total,6000);
  s=act(s,{type:'add',data:{title:'Đọc mười trang',field:'Học tập',period:'once',mode:'count',target:10,priority:'Vừa',difficulty:1,start:'',due:''}});
  assert.throws(()=>go(s,at(D0),{op:'make',id:who(s,'Đọc mười trang').id,total:600}),/đánh dấu xong/);
});
test('Đã làm hết số giờ ước: hỏi xong chưa, không coi là trễ hay bị bỏ quên',()=>{
  let s=write('Làm slide 3 giờ trong 3 ngày');
  s=go(s,at(D0),{op:'log',id:who(s,'Làm slide').id,m:180});
  for(const day of [D0,'2027-01-05']){
    const d=at(day),html=looks(s,d);
    assert.equal(row(s,'Làm slide',d).state,'over');assert.equal(stuckOf(s,board(s,d),d),null);
    assert.match(html,/Xong cả việc/);assert.doesNotMatch(html,/Đã qua hạn|Phần hôm nay còn/);
  }
});
test('Bỏ trắng mấy ngày: không phán “0 phút mỗi ngày”; nhịp chỉ được nói khi đã có đủ ngày để đo',()=>{
  const s=write('Viết báo cáo 12 giờ trong 14 ngày');
  for(let k=1;k<9;k++){const html=looks(s,at(shiftDay(D0,k)));assert.doesNotMatch(html,/0 phút mỗi ngày|Nhịp hiện tại/);}
});
test('Quá sức nặng vẫn có lối: giữ vài việc, thu gọn tất cả, kể cả khi mọi hạn đều cứng',()=>{
  let s=write('Viết A 25 giờ hạn 7/1\nViết B 50 giờ hạn 8/1\nViết C 50 giờ hạn 11/1');
  const w=ways(s,board(s,at(D0)),at(D0));
  assert.ok(w.list.length>=2&&w.list.some(o=>/^Giữ |^Gác /.test(o.title)),w.list.map(o=>o.title).join('|'));
  s=go(s,at(D0),...s.tasks.map(t=>({op:'firm',id:t.id,on:true})));
  const hard=ways(s,board(s,at(D0)),at(D0));
  assert.ok(hard.list.length>=1&&hard.list.every(o=>o.kind==='less'||o.kind==='more'),hard.list.map(o=>o.title).join('|'));
});
test('Ghi ở trang Việc lớn, câu không dấu và lời báo vắng đều được hiểu',()=>{
  assert.equal(asBig('Viết tiểu thuyết\nTập gym mỗi ngày\nHọp 9h mai',at(D0)),'Dự án: Viết tiểu thuyết\nTập gym mỗi ngày\nHọp 9h mai');
  assert.deepEqual([read('Viet luan van 60 gio trong 20 ngay').big.total,read('Viet luan van 60 gio trong 20 ngay').due],[3600,'2027-01-17']);
  assert.deepEqual(['Ốm 4 ngày','Nghỉ trưa','Bệnh án nộp trong 3 ngày','Đi công tác tới thứ 6'].map(t=>awayUntil(t,at(D0))),['2026-12-31','','','2027-01-01']);
});
test('Xem trước khi đã có việc lớn khác: nói ngay việc nào bị đẩy muộn hay vỡ hạn',()=>{
  const s=write('Viết luận văn 60 giờ trong 30 ngày\nLàm web 40 giờ hạn 25/1');
  assert.match(draftMarkup(s,asBig('Viết tiểu thuyết',at(D0)),at(D0)),/chưa rõ bao nhiêu giờ/);
  assert.match(draftMarkup(s,'Ôn thi 30 giờ hạn 10/1',at(D0)),/Nhận thêm thì/);
  assert.match(draftMarkup(s,'Ốm 4 ngày',at(D0)),/Báo vắng tới/);
});
test('Ngẫu nhiên: trang luôn mở được, và lối gỡ nào hiện ra cũng làm mọi hạn kịp thật',()=>{
  let x=7,offered=0,seen=0;const rnd=n=>(x=x*1103515245+12345&0x7fffffff)%n;
  for(let k=0;k<220;k++){
    const n=1+rnd(4),d=at(shiftDay(D0,rnd(12)),6+rnd(15));
    let s=write(Array.from({length:n},(_,i)=>'Việc '+k+'x'+i+' '+(11+rnd(60))+' giờ '+(rnd(5)?'từ '+shiftDay(D0,1+rnd(6)).slice(8)+'/'+Number(shiftDay(D0,1+rnd(6)).slice(5,7))+' ':'')+'hạn '+(8+rnd(22))+'/1').join('\n'));
    const ids=s.tasks.map(t=>t.id),pick=()=>ids[rnd(n)];
    for(const op of [{op:'hold',id:pick(),to:shiftDay(D0,1+rnd(20))},{op:'after',id:pick(),after:pick()},{op:'log',id:pick(),m:60+rnd(600)},{op:'firm',id:pick(),on:true}])if(rnd(2))try{s=go(s,at(D0),op);}catch(e){assert.doesNotMatch(e.message,/undefined|Cannot/);}
    looks(s,d);seen++;
    for(const o of ways(s,board(s,d),d)?.list??[]){
      const after=board(go(s,d,...o.ops),d);offered++;
      assert.deepEqual(after?.plan.late??[],[],o.title);
    }
  }
  assert.ok(seen===220&&offered>30,offered+' lối');
});
