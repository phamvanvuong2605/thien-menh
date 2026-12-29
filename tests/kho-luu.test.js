// K-01 vòng 2 (issue 65): một nguồn chính trong IndexedDB. Kho ở đây là bản giả đủ dùng; Chromium thật nằm trong tools/review-tabs.mjs và tools/review-kho.mjs.
// Mọi khẳng định đọc thẳng ngăn của kho hoặc localStorage giả, không hỏi lại game/kho-luu.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {DAMAGED,DAY_BACKUP,SAVE_KEY,backupTrouble,copies,decode,read,restore,write} from '../game/storage.js';
import {MOVED,draft,saveVault} from '../game/kho-luu.js';
import {today} from '../game/tasks.js';
import {localBox,sharedIdb} from '../tools/kho-gia.js';

const J=JSON.stringify,PREV=SAVE_KEY+'.previous';
let serial=0;
const id=()=>'k'+(++serial),clock=()=>new Date(Date.now()-1e8+(++serial)*1000);
const add=(s,...titles)=>apply(s,{type:'dayAdd',text:titles.join('\n')},clock(),id).state;
const born=(name,...titles)=>{const s=apply(fresh(),{type:'create',name,avatar:'Thanh Vân'},clock(),id).state;return titles.length?add(s,...titles):s;};
const titles=raw=>JSON.parse(raw).tasks.map(t=>t.title).sort((a,b)=>a.localeCompare(b,'vi'));
// Trò chơi tự viết hoa chữ đầu của tên việc.
const list=(...names)=>names.map(x=>x[0].toUpperCase()+x.slice(1)).sort((a,b)=>a.localeCompare(b,'vi'));
const plan=title=>luu=>{const from=read(luu),next=add(from,title);write(luu,next,{from});return title;};
const setup=async(seed=[],extra={})=>{
  const idb=sharedIdb(setImmediate),source=localBox(seed),kho=saveVault({idb,source,...extra});
  return {idb,source,kho,good:await kho.ready()};
};
const main=idb=>idb.data.get(SAVE_KEY);

test('Lần mở đầu chép nguyên từng chữ mọi ô cũ, không đụng vào ô cũ, không chép lại lần sau',async()=>{
  const seed=[[SAVE_KEY,J(born('An','một'))],[DAY_BACKUP,'2026-12-01'+J(born('An'))],[PREV+'.3',J(born('Bình'))],[DAMAGED,'2026-01-01{cũ'],[SAVE_KEY+'.v1','{"version":1}'],
    ['thien-menh.visual','{}'],['khac','x']];
  const {idb,source,kho,good}=await setup(seed);
  assert.equal(good,true);
  assert.deepEqual([...idb.data].sort(),seed.slice(0,5).sort());
  for(const [k,v] of seed)assert.equal(source.getItem(k),v);
  assert.match(source.getItem(MOVED),new RegExp('\\|'+today()+'$'));
  await kho.write(plan('hai'));
  assert.equal(source.getItem(SAVE_KEY),seed[0][1]);
  const again=saveVault({idb,source});await again.ready();
  assert.deepEqual(titles(again.getItem(SAVE_KEY)),list('một','hai'));assert.equal(again.notice,'');
});
test('Lần chép đầu bị hủy ở bất kỳ ô nào: kho trống, ô cũ còn nguyên, lần mở sau chép đủ',async()=>{
  const seed=[[SAVE_KEY,J(born('An','một'))],[DAY_BACKUP,'2026-12-01'+J(born('An'))],[PREV,J(born('Bình'))]];
  for(let n=1;n<=4;n++){
    const idb=sharedIdb(setImmediate),source=localBox(seed);idb.cancel=i=>i===n;
    const kho=saveVault({idb,source});
    assert.equal(await kho.ready(),false);
    assert.equal(idb.data.size,0);assert.equal(idb.meta,undefined);assert.equal(kho.trouble,'closed');
    assert.deepEqual([...source.data],seed);
    // Vẫn xem được, và thao tác đầu tiên sau đó tự chép lại rồi mới ghi.
    assert.deepEqual(titles(kho.getItem(SAVE_KEY)),list('một'));
    await kho.write(plan('hai'));
    assert.deepEqual(titles(main(idb)),list('một','hai'));assert.equal(idb.data.get(PREV),seed[2][1]);assert.equal(kho.trouble,'');
  }
});
test('Hai cửa sổ, hủy giao dịch ở mọi chỗ: việc báo xong còn đúng một lần, việc báo hỏng không để lại gì',async()=>{
  const patterns=[()=>false,...Array.from({length:40},(_,n)=>i=>i===n+3),i=>i%2===0,i=>i%3===0,i=>i%7<4,i=>i>9&&i<30];
  let dropped=0;
  for(const [p,cancel] of patterns.entries()){
    const {idb,source,kho}=await setup([[SAVE_KEY,J(born('An'))]]),b=saveVault({idb,source});await b.ready();
    idb.puts=0;idb.cancel=cancel;
    const ack=[],no=[];
    await Promise.all([kho,b].map(async(k,w)=>{for(let i=0;i<8;i++){const name='Việc '+w+'-'+i;await k.write(plan(name)).then(()=>ack.push(name),e=>{assert.match(e.message,/Chưa có gì được ghi/);no.push(name);});}}));
    dropped+=no.length;
    assert.deepEqual(titles(main(idb)),list(...ack),'mẫu '+p);assert.equal(ack.length+no.length,16);
    // Thử lại việc hỏng thì có đúng một lần, không cộng đôi.
    idb.cancel=()=>false;for(const name of no)await kho.write(plan(name));
    assert.deepEqual(titles(main(idb)),list(...ack,...no));
    await b.refresh();assert.equal(b.getItem(SAVE_KEY),main(idb));
  }
  assert.ok(dropped>80,dropped);
});
test('Hủy bền bỉ hay hỏng lúc khép: từ chối, bản đang hiển thị cũng không đổi theo',async()=>{
  const {idb,kho}=await setup([[SAVE_KEY,J(born('An','một'))]]),before=main(idb);
  for(const fail of ['put','commit']){
    if(fail==='put')idb.cancel=()=>true;else{idb.cancel=()=>false;idb.fail='commit';}
    for(let i=0;i<3;i++)await assert.rejects(kho.write(plan('hai')),/Chưa có gì được ghi/);
    assert.equal(main(idb),before);assert.equal(kho.getItem(SAVE_KEY),before);
  }
  idb.fail=null;await kho.write(plan('hai'));assert.deepEqual(titles(main(idb)),list('một','hai'));
});
test('Lỗi của chính thao tác được trả nguyên, bản nháp bỏ đi, cửa sổ sau vẫn ghi được',async()=>{
  const {idb,kho}=await setup([[SAVE_KEY,J(born('An'))]]),before=main(idb);
  await assert.rejects(kho.write(luu=>{plan('bỏ')(luu);throw Error('Việc đã đổi');}),/^Error: Việc đã đổi$/);
  assert.equal(main(idb),before);assert.equal(kho.getItem(SAVE_KEY),before);
  await kho.write(plan('một'));assert.deepEqual(titles(main(idb)),list('một'));
  assert.throws(()=>write(kho,born('Khác')),/chỉ được ghi qua kho/);
});
test('Kho bị đóng giữa chừng thì mở lại rồi ghi tiếp; cửa sổ kia giữ quá lâu thì từ chối và không ghi muộn',async()=>{
  const {idb,kho}=await setup([[SAVE_KEY,J(born('An'))]],{waiting:40});
  for(const link of [...idb.links])link.shut();
  await kho.write(plan('một'));assert.deepEqual(titles(main(idb)),list('một'));
  let release;idb.gate=new Promise(r=>{release=r;});
  await assert.rejects(kho.write(plan('muộn')),/đang bận.*Chưa có gì được ghi/);
  idb.gate=null;release();await new Promise(r=>setTimeout(r,20));
  assert.deepEqual(titles(main(idb)),list('một'));
  await kho.write(plan('hai'));assert.deepEqual(titles(main(idb)),list('một','hai'));
});
test('Không mở được kho: xem và xuất được phần cũ, không ghi đi đâu khác, mở lại được thì chạy tiếp',async()=>{
  for(const moved of [false,true]){
    const seed=[[SAVE_KEY,J(born('An','một'))],...(moved?[[MOVED,'x|2026-12-20']]:[])],idb=sharedIdb(setImmediate),source=localBox(seed);idb.fail='open';
    const kho=saveVault({idb,source});
    assert.equal(await kho.ready(),false);assert.equal(kho.trouble,moved?'old':'closed');assert.equal(kho.since,moved?'2026-12-20':'');
    assert.deepEqual(titles(kho.getItem(SAVE_KEY)),list('một'));
    await assert.rejects(kho.write(plan('hai')),/Chưa có gì được ghi/);
    assert.deepEqual([...source.data],seed);
    idb.fail=null;await kho.write(plan('hai'));assert.equal(kho.trouble,'');assert.deepEqual(titles(main(idb)),list('một','hai'));
  }
  const none=saveVault({idb:undefined,source:localBox()});
  assert.equal(await none.ready(),false);await assert.rejects(none.write(()=>{}),/Chưa có gì được ghi/);
});
test('Kho bị trình duyệt xóa: dựng lại từ lúc chuyển và nói rõ, không im lặng',async()=>{
  const {idb,source,kho}=await setup([[SAVE_KEY,J(born('An','một'))]]);
  assert.equal(kho.notice,'');await kho.write(plan('hai'));
  idb.drop();
  const next=saveVault({idb,source});await next.ready();
  assert.equal(next.notice,'lost');assert.equal(next.since,today());assert.deepEqual(titles(next.getItem(SAVE_KEY)),list('một'));
});
test('Bản trò chơi cũ ghi tiếp vào localStorage: chưa dùng kho thì lấy theo, đã dùng thì cất riêng, hết chỗ thì báo',async()=>{
  const start=born('An','một'),old=J(add(start,'ghi ở bản cũ'));
  const a=await setup([[SAVE_KEY,J(start)]]);
  a.source.setItem(SAVE_KEY,old);await a.kho.check();
  assert.equal(main(a.idb),old);assert.equal(a.kho.getItem(SAVE_KEY),old);
  // Bản cũ bị hỏng thì không được đè lên bản tốt trong kho.
  a.source.setItem(SAVE_KEY,'{hỏng');await a.kho.check();assert.equal(main(a.idb),old);

  const b=await setup([[SAVE_KEY,J(start)]]);await b.kho.write(plan('ghi ở kho'));
  b.source.setItem(SAVE_KEY,old);await b.kho.check();
  assert.equal(b.kho.notice,'aside');assert.deepEqual(titles(main(b.idb)),list('một','ghi ở kho'));
  assert.ok([...b.idb.data.values()].includes(old));assert.ok(copies(b.kho).some(c=>c.raw===old));
  b.kho.notice='';await b.kho.check();assert.equal(b.kho.notice,'');

  const c=await setup([[SAVE_KEY,J(start)],...['','.2','.3','.4'].map(n=>[PREV+n,J(born('Bản'+n,'riêng'+n))])]);await c.kho.write(plan('ghi ở kho'));
  const held=[...c.idb.data].sort();
  c.source.setItem(SAVE_KEY,old);await c.kho.check();
  assert.equal(c.kho.notice,'crowded');assert.deepEqual([...c.idb.data].sort(),held);assert.equal(c.source.getItem(SAVE_KEY),old);
});
// Codex K-01 vòng 3 (issue 65): bản trò chơi cũ chỉ giữ một bản trước khi nhập, nên thứ nó còn giữ không bao trùm thứ kho đang có.
test('Kho chưa dùng mà lấy theo bản cũ: tiến trình chỉ còn trong kho được mang theo, thiếu chỗ thì kho đứng yên',async()=>{
  const [A,B,P,X]=['A1','B1','P1','X1'].map(n=>J(born('An',n))),all=idb=>[...idb.data.values()].map(v=>/^\d{4}-/.test(v)?v.slice(10):v);
  const seed=[[SAVE_KEY,A],[PREV,P],[DAY_BACKUP,today()+X]];
  const a=await setup(seed),era=a.kho.era;
  a.source.setItem(PREV,A);a.source.setItem(SAVE_KEY,B);await a.kho.check();
  assert.equal(main(a.idb),B);for(const raw of [A,B,P,X])assert.ok(all(a.idb).includes(raw));
  assert.ok(copies(a.kho).some(c=>c.raw===P));assert.equal(a.kho.notice,'followed');assert.notEqual(a.kho.era,era);
  // Lặp tới khi hết chỗ: từ đó kho không đổi nữa, và chưa từng bỏ một tiến trình nào.
  const seen=new Set([A,B,P,X]);
  for(let i=0;i<8;i++){
    const next=J(born('An','C'+i)),before=[...a.idb.data].sort();a.source.setItem(PREV,a.source.getItem(SAVE_KEY));a.source.setItem(SAVE_KEY,next);
    await a.kho.check();
    if(all(a.idb).includes(next))seen.add(next);else{assert.equal(a.kho.notice,'crowded');assert.deepEqual([...a.idb.data].sort(),before);}
    for(const raw of seen)assert.ok(all(a.idb).includes(raw),'mất ở vòng '+i);
  }
  assert.equal(a.kho.notice,'crowded');
  // Bản cất trước nâng cấp và phần hỏng chỉ còn trong kho cũng được mang theo.
  const b=await setup([[SAVE_KEY,A],[DAMAGED,'2026-12-01{hỏng'],[SAVE_KEY+'.pre-dao',X]]);
  b.source.removeItem(DAMAGED);b.source.removeItem(SAVE_KEY+'.pre-dao');b.source.setItem(SAVE_KEY,B);await b.kho.check();
  assert.equal(b.idb.data.get(DAMAGED),'2026-12-01{hỏng');assert.equal(b.idb.data.get(SAVE_KEY+'.pre-dao'),X);assert.ok(all(b.idb).includes(A));
});
test('Bản cũ chỉ đổi ở ô phụ: phần mới ở đó cũng vào kho, dù kho đã dùng hay chưa',async()=>{
  const [A,P,L]=['A1','P1','L9'].map(n=>J(born('An',n)));
  for(const used of [false,true]){
    const {idb,source,kho}=await setup([[SAVE_KEY,A],[PREV,P]]),era=kho.era;
    if(used)await kho.write(plan('ghi ở kho'));
    const now=main(idb);
    source.setItem(PREV,L);await kho.check();
    assert.equal(main(idb),now);assert.equal(kho.era,era);
    for(const raw of [P,L])assert.ok(copies(kho).some(c=>c.raw===raw));
    const rows=[...idb.data].sort();await kho.check();assert.deepEqual([...idb.data].sort(),rows);assert.equal(kho.notice,'');
  }
});
test('Đồng hồ ở cửa sổ cũ chạy thêm không ăn hết các ô giữ bản cũ',async()=>{
  const s=born('An','đọc sách 20p'),run=apply(s,{type:'dayStart',id:s.tasks[0].id,client:'cu'},clock(),id).state;
  const later=n=>J({...run,timer:{...run.timer,elapsed:run.timer.elapsed+n*1000,at:run.timer.at+n*1000}});
  for(const used of [false,true]){
    const {idb,source,kho}=await setup([[SAVE_KEY,later(0)]]);
    if(used)await kho.write(plan('ghi ở kho'));
    for(let i=1;i<9;i++){source.setItem(SAVE_KEY,later(i));await kho.check();}
    assert.equal(copies(kho).filter(c=>c.id!=='morning').length,used?1:0);assert.ok([...idb.data.values()].includes(later(8)));assert.notEqual(kho.notice,'crowded');
  }
});
test('Thao tác của tiến trình trước bị từ chối trong giao dịch khi cửa sổ khác vừa khôi phục tiến trình khác',async()=>{
  const an=born('An','A1'),binh=J(born('Bình','B1')),{idb,source,kho}=await setup([[SAVE_KEY,J(an)]]),other=saveVault({idb,source});await other.ready();
  const era=kho.era;assert.ok(era);
  await kho.write(plan('chơi tiếp'),{era});assert.equal(kho.era,era,'chơi tiếp không đổi mã đời');
  const first=other.write(luu=>restore(luu,binh)),late=kho.write(plan('riêng cho An'),{era});
  await first;const before=[...idb.data].sort();
  await assert.rejects(late,e=>e.moved===true);assert.deepEqual([...idb.data].sort(),before);
  await kho.refresh();assert.notEqual(kho.era,era);assert.equal(kho.era,other.era);
  await kho.write(plan('cho Bình'),{era:kho.era});assert.deepEqual(titles(main(idb)),list('B1','cho Bình'));
});
test('Máy hết chỗ đúng lúc cất phần của bản cũ: kho vẫn mở và ghi được',async()=>{
  const {idb,source,kho}=await setup([[SAVE_KEY,J(born('An','một','hai','ba'))]]);await kho.write(plan('ghi ở kho'));
  const used=[...idb.data].reduce((n,[k,v])=>n+k.length+v.length,0);
  source.setItem(SAVE_KEY,J(born('Bình',...Array.from({length:15},(_,i)=>'việc '+i))));idb.limit=used+200;
  const again=saveVault({idb,source});assert.equal(await again.ready(),true);
  assert.equal(again.notice,'crowded');assert.equal(again.trouble,'');assert.ok(titles(again.getItem(SAVE_KEY)).includes('Ghi ở kho'));
});
test('Luật ghi đổi thì cửa sổ chạy luật cũ bị đóng kho và không ghi được nữa; dữ liệu nâng lên còn nguyên',async()=>{
  const A=J(born('An','một')),{idb,kho}=await setup([[SAVE_KEY,A]]);
  await kho.write(plan('hai'));const now=main(idb);
  // Bản tương lai mở kho với số lớn hơn.
  await new Promise(done=>{const r=idb.open('thien-menh.kho',9);r.onsuccess=done;r.onupgradeneeded=()=>{};});
  const rows=[...idb.data].sort();
  await assert.rejects(kho.write(plan('muộn')),/đã được cập nhật/);assert.deepEqual([...idb.data].sort(),rows);
  assert.equal(kho.trouble,'newer');assert.equal(kho.getItem(SAVE_KEY),now);
  // Bản lưu của gói thử trước (giao thức 1, chưa có mã đời) nâng lên được, và cửa sổ cũ không chen vào nữa.
  const old=sharedIdb(setImmediate),link=await new Promise(done=>{const r=old.open('thien-menh.kho',1);r.onupgradeneeded=()=>{r.result.createObjectStore('o');r.result.createObjectStore('phien');};r.onsuccess=()=>done(r.result);});
  link.onversionchange=()=>link.close();
  await new Promise(done=>{const tx=link.transaction(['o','phien'],'readwrite');tx.objectStore('o').put(A,SAVE_KEY);tx.objectStore('phien').put({id:'cũ',rev:3,imported:1,origin:'x'},'nay');tx.oncomplete=done;});
  const next=saveVault({idb:old,source:localBox()});assert.equal(await next.ready(),true);assert.equal(next.getItem(SAVE_KEY),A);
  assert.throws(()=>link.transaction(['o'],'readwrite'));
  await next.write(luu=>restore(luu,J(born('Bình','B'))),{era:next.era});assert.ok(next.era);
});
test('Máy hết chỗ: bản lưu vẫn ghi được, bản đầu ngày nhường và được báo; không đủ nữa thì từ chối sạch',async()=>{
  const start=born('An',...Array.from({length:15},(_,i)=>'việc '+i)),{idb,kho}=await setup([[SAVE_KEY,J(start)]]);
  const size=()=>[...idb.data].reduce((n,[k,v])=>n+k.length+v.length,0);
  // Đủ cho một việc mới, không đủ cho thêm cả một bản đầu ngày.
  idb.limit=size()+1500;
  await kho.write(plan('việc mới'));
  assert.ok(titles(main(idb)).includes('Việc mới'));assert.equal(idb.data.has(DAY_BACKUP),false);assert.equal(backupTrouble(kho)?.reason,'full');
  // Đang có bản đầu ngày thì bản ấy nhường cho bản chính.
  idb.limit=Infinity;await kho.write(luu=>{luu.setItem(DAY_BACKUP,today()+main(idb));});idb.limit=size()+300;
  await kho.write(plan('v'.repeat(90)));assert.equal(idb.data.has(DAY_BACKUP),false);
  idb.limit=size()+60;
  const before=[...idb.data].sort();
  await assert.rejects(kho.write(plan('x'.repeat(95))),e=>e.name==='QuotaExceededError');
  assert.deepEqual([...idb.data].sort(),before);
});
test('Khôi phục khi máy hết chỗ: dừng nguyên vẹn, có tệp rồi thì nhập được',async()=>{
  const mine=J(born('An',...Array.from({length:15},(_,i)=>'việc '+i))),other=J(born('Bình','một')),{idb,kho}=await setup([[SAVE_KEY,mine]]);
  idb.limit=[...idb.data].reduce((n,[k,v])=>n+k.length+v.length,0)+80;
  const before=[...idb.data].sort();
  await assert.rejects(kho.write(luu=>restore(luu,other)),e=>e.needsExport===true&&/không đủ chỗ/.test(e.message));
  assert.deepEqual([...idb.data].sort(),before);
  await kho.write(luu=>restore(luu,other,{exported:mine}));
  assert.equal(main(idb),J(decode(other)));
});
test('G-06 khi máy đã đầy sẵn: bật tắt âm thanh về đúng từng chữ bản vừa khôi phục, rồi nhập tệp khác không làm mất việc thật',async()=>{
  const old=J(born('Mây','a','b')),other=J(born('Bình','một')),many=Array.from({length:15},(_,i)=>'việc '+i),{idb,kho}=await setup([[SAVE_KEY,J(born('An',...many))]]);
  await kho.write(luu=>restore(luu,old));
  await kho.write(plan('việc thật'));
  const work=main(idb),toggle=()=>kho.write(luu=>{const from=read(luu);write(luu,apply(from,{type:'sound'},clock(),id).state,{from});});
  idb.limit=[...idb.data].reduce((n,[k,v])=>n+k.length+v.length,0)+3;
  await toggle();assert.notEqual(main(idb),work);await toggle();assert.equal(main(idb),work);
  const kept=()=>[main(idb),...copies(kho).map(c=>c.raw)];
  assert.ok(kept().some(raw=>titles(raw).includes('Việc 14')),'bản trước lần khôi phục còn đó');
  await kho.write(luu=>restore(luu,other)).catch(error=>{assert.ok(error.needsExport||error.name==='QuotaExceededError',error.message);assert.equal(main(idb),work);});
  assert.ok(kept().some(raw=>titles(raw).includes('Việc thật')),'việc thật còn trong một bản');
  assert.ok(kept().some(raw=>titles(raw).includes('Việc 14')),'bản trước lần khôi phục vẫn còn');
});
test('Bản nháp trong khuôn cỡ hiện có: không phình thêm, ghi chú hết chỗ thì được',()=>{
  const s=draft([['a','12345']],2);
  assert.throws(()=>s.setItem('b','x'),e=>e.name==='QuotaExceededError');assert.throws(()=>s.setItem('a','123456'));
  s.setItem('thien-menh.du-phong','2026-12-29|full');s.setItem('a','1234');s.setItem('a','12345');s.removeItem('a');s.setItem('b','12345');
  assert.deepEqual([...s.data.keys()],['thien-menh.du-phong','b']);
  const m=draft([[SAVE_KEY,'1'],['a','1']],1);
  m.setItem(SAVE_KEY,'x'.repeat(99));assert.throws(()=>m.setItem('a','12'));assert.throws(()=>m.setItem('b',''));
});
test('Giao diện không còn đường ghi bản lưu nào ngoài kho',async()=>{
  const code=await readFile(new URL('../ui/app.js',import.meta.url),'utf8');
  assert.doesNotMatch(code,/navigator\.locks|\b(?:read|write|restore|dropCopy|dropDamaged|retryBackup|seenBackupTrouble)\(localStorage/);
  assert.equal(code.match(/localStorage\.setItem\(/g).length,2,'chỉ còn thiết lập hiển thị và chỗ đứng');
});
