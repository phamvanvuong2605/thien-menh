// R22-01 và các tình huống cùng nhóm: phục hồi không bao giờ được làm mất một bản còn đọc được.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {DAMAGED,DAY_BACKUP,SAVE_KEY,backupTrouble,copies,damaged,decode,describe,dropCopy,morning,previous,read,restore,retryBackup,untouched,write} from '../game/storage.js';
import {recovery,settings,welcome} from '../ui/views.js';

let serial=0;
const id=()=>'p'+(++serial),J=JSON.stringify,PAST='2025-01-01';
const start=Date.now()-3600000;
const add=(s,...titles)=>apply(s,{type:'dayAdd',text:titles.join('\n')},new Date(start+serial*7),id).state;
// Mỗi nhân vật ra đời ở một mốc riêng, như ngoài đời: cùng tên vẫn là hai hành trình khác nhau.
const born=(...titles)=>{const s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},new Date(Date.now()-86400000+serial*1000),id).state;serial++;return titles.length?add(s,...titles):s;};
function box(quota=Infinity){
  const data=new Map(),store={data,quota,fail:null,getItem:k=>data.get(k)??null,removeItem:k=>void data.delete(k),setItem(k,v){
    if(store.fail?.(k,v))throw Object.assign(Error('hỏng'),{name:'SecurityError'});
    let size=k.length+v.length;
    for(const [key,value] of data)if(key!==k)size+=key.length+value.length;
    if(size>store.quota)throw Object.assign(Error('đầy'),{name:'QuotaExceededError'});
    data.set(k,String(v));
  }};
  return store;
}
const facts=raw=>{const d=describe(raw);return d&&d.tasks;};
const kept=store=>[store.getItem(SAVE_KEY),...copies(store).map(c=>c.raw)].map(facts);

const old=born('a','b'),good=born('a','b','c','d','e');
const BROKEN=['{hỏng','','null','[]',J(good).slice(0,-40),J({...good,version:9}),J({...good,grants:{x:{xp:-1}}})];
test('R22-01: bản chính hỏng, nhập tệp cũ hơn thì bản dự phòng tốt vẫn còn, cả sau những lần ghi kế tiếp',()=>{
  for(const bad of BROKEN){
    const store=box();
    store.setItem(SAVE_KEY,bad);store.setItem(DAY_BACKUP,PAST+J(good));
    restore(store,J(old));
    assert.equal(facts(store.getItem(SAVE_KEY)),2);
    assert.equal(damaged(store),bad);
    for(const c of copies(store))assert.ok(describe(c.raw));
    assert.ok(kept(store).includes(5));
    write(store,add(read(store),'mới'));write(store,add(read(store),'mới nữa'));
    assert.ok(kept(store).includes(5),'bản 5 việc phải sống qua lần giữ bản đầu ngày kế tiếp');
    assert.deepEqual(restore(store,copies(store).find(c=>c.tasks===5).raw),good);
  }
});
test('Bản chính hỏng không đè lên bản trước lần nhập còn đọc được',()=>{
  const store=box();
  write(store,good);restore(store,J(old));
  store.setItem(SAVE_KEY,'{hỏng');store.removeItem(DAY_BACKUP);
  restore(store,J(born('z')));
  assert.equal(facts(previous(store)),5);assert.equal(damaged(store),'{hỏng');
});
test('Nhập thử nhiều tệp liền nhau vẫn quay lại được đúng bản đang dùng trước đó',()=>{
  const store=box(),mine=born('1','2','3','4','5','6','7');
  write(store,good);write(store,good);write(store,mine);
  for(const file of [old,born('x'),born('y','z','t'),old])restore(store,J(file));
  assert.equal(previous(store),J(mine));
  assert.deepEqual(restore(store,previous(store)),mine);
  assert.ok(kept(store).includes(2));
});
test('Đã làm việc trên bản vừa nhập thì cả bản ấy lẫn bản trước đó đều được giữ',()=>{
  const store=box();
  write(store,good);restore(store,J(old));write(store,add(read(store),'c'));restore(store,J(born('x')));
  assert.equal(facts(previous(store)),3);assert.ok(kept(store).includes(5));
});
test('Bản chính biến mất: tạo hồ sơ mới không xóa bản dự phòng cũ',()=>{
  const store=box();
  store.setItem(DAY_BACKUP,PAST+J(good));
  assert.match(welcome(copies(store)),/Còn bản dự phòng trên trình duyệt này[\s\S]*5 việc/);
  assert.doesNotMatch(welcome(),/Còn bản dự phòng/);
  write(store,born());write(store,born('z'));write(store,born('z','t'));
  assert.ok(kept(store).includes(5));
});
test('Khôi phục là một giao dịch: lỗi ở bất kỳ lần ghi nào cũng trả mọi khóa về như cũ',()=>{
  for(const main of [J(good),'{hỏng',null]){
    const seed=()=>{const store=box();if(main!==null)store.setItem(SAVE_KEY,main);
      store.setItem(DAY_BACKUP,PAST+J(born('m')));store.setItem(SAVE_KEY+'.previous',J(add(old,'o')));store.setItem(SAVE_KEY+'.previous.2',J(old));return store;};
    let steps=0;
    const probe=seed();probe.fail=()=>{steps++;return false;};restore(probe,J(born('mới')));
    assert.ok(steps>=2);
    let thrown=0;
    for(let n=0;n<steps;n++){
      const store=seed(),before=[...store.data].sort();
      let i=0;store.fail=()=>i++===n;
      try{restore(store,J(born('mới')));}
      catch{thrown++;store.fail=null;assert.deepEqual([...store.data].sort(),before,'bước '+n);continue;}
      store.fail=null;
      assert.equal(facts(store.getItem(SAVE_KEY)),1);
      if(main!==null&&main!=='{hỏng')assert.ok(kept(store).includes(5));
    }
    assert.ok(thrown>0);
  }
});
test('Mọi mức dung lượng: hoặc khôi phục xong và bản đang dùng còn giữ, hoặc không đổi gì và nói cách làm tiếp',()=>{
  const file=J(born('f','g')),seen={done:0,refused:0};
  for(const main of [J(good),'{hỏng'+'x'.repeat(900)]){
    const seed=()=>{const store=box();store.setItem(SAVE_KEY,main);store.setItem(DAY_BACKUP,PAST+J(old));store.setItem(SAVE_KEY+'.previous',J(born('p')));return store;};
    const base=[...seed().data].reduce((n,[k,v])=>n+k.length+v.length,0);
    for(let extra=0;extra<file.length*3;extra+=97){
      const store=seed(),before=[...store.data].sort();
      store.quota=base+extra;
      try{
        restore(store,file);seen.done++;
        assert.equal(facts(store.getItem(SAVE_KEY)),2);
        if(main===J(good))assert.equal(previous(store),main);
        else{assert.equal(damaged(store),main);assert.ok(kept(store).filter(n=>n===2).length>=1);}
      }catch(error){
        seen.refused++;
        assert.equal(error.needsExport,true,String(error));
        assert.match(error.message,/Chưa có gì thay đổi/);
        assert.deepEqual([...store.data].sort(),before);
        assert.throws(()=>restore(store,file,{exported:'chuỗi khác'}),/Chưa có gì thay đổi/);
      }
    }
  }
  assert.ok(seen.done>5);assert.ok(seen.refused>5,JSON.stringify(seen));
});
test('Bộ nhớ quá chật: đã tải bản hiện tại ra tệp thì khôi phục được',()=>{
  const store=box(),main=J(good),file=J(born('f'));
  store.setItem(SAVE_KEY,main);store.quota=main.length+file.length;
  assert.throws(()=>restore(store,file),{needsExport:true});
  restore(store,file,{exported:main});
  assert.equal(store.getItem(SAVE_KEY),file);
});
test('Tệp hỏng không khởi động khôi phục; bản hỏng không bao giờ thành bản dự phòng',()=>{
  const store=box();
  write(store,good);write(store,good);
  const before=[...store.data].sort();
  for(const bad of BROKEN)assert.throws(()=>restore(store,bad));
  assert.deepEqual([...store.data].sort(),before);
  store.setItem(SAVE_KEY,'{hỏng');
  assert.equal(retryBackup(store),false);assert.equal(facts(morning(store)),5);assert.equal(backupTrouble(store),null);
});
test('Hết chỗ khi dùng hằng ngày: bản cũ hơn cùng hành trình nhường trước, bản dự phòng đầu ngày còn nguyên',()=>{
  const store=box();
  write(store,good);write(store,good);store.setItem(SAVE_KEY+'.previous',J(old));store.setItem(SAVE_KEY+'.previous.2',J(good));
  store.quota=[...store.data].reduce((n,[k,v])=>n+k.length+v.length,0)+50;
  write(store,add(read(store),'một việc nữa','hai việc nữa'));
  assert.equal(store.getItem(SAVE_KEY+'.previous.2'),null);
  assert.ok(morning(store));assert.equal(backupTrouble(store),null);
});
test('Màn cứu hộ và Cài đặt liệt kê từng bản với số việc, lần ghi cuối và nút khôi phục',()=>{
  const store=box();
  store.setItem(SAVE_KEY,'{hỏng');store.setItem(DAY_BACKUP,PAST+J(good));store.setItem(SAVE_KEY+'.previous',J(old));
  const list=copies(store),html=recovery(list);
  assert.equal(list.length,2);assert.ok(list[0].at>=list[1].at);
  assert.match(html,/Bản dự phòng ngày 1\/1\/2025/);assert.match(html,/5 việc/);assert.match(html,/data-action="recover" data-id="morning"/);
  assert.match(recovery([]),/Hãy nhập tệp bạn đã xuất/);
  assert.match(settings(good,undefined,[],{day:PAST,trouble:null,copies:list,damaged:true}),/Quay lại một bản cũ \(2\)[\s\S]*damaged-drop/);
  store.setItem(DAMAGED,PAST+'x');assert.ok(decode(list[0].raw));
});

// Đọc được về cấu trúc chưa phải là có tiến trình: trạng thái chưa có nhân vật không được đứng vào chỗ của bản nào.
const BLANK=J(fresh()),size=store=>[...store.data].reduce((n,[k,v])=>n+k.length+v.length,0);
const holds=(store,state)=>[...store.data.values()].some(v=>v.includes(J(state)));
test('Bản chính trống, bản dự phòng có nhân vật: tạo hồ sơ mới rồi ghi tiếp không làm mất bản cũ',()=>{
  for(const day of [PAST,backupDayNow()]){
    const store=box();
    store.setItem(DAY_BACKUP,day+J(good));store.setItem(SAVE_KEY,BLANK);
    assert.match(welcome(copies(store)),/5 việc/);
    let mine=born();write(store,mine);
    assert.ok(holds(store,good));
    for(const t of ['a','b','c']){store.setItem(DAY_BACKUP,PAST+(morning(store)??J(good)));mine=add(mine,t);write(store,mine);assert.ok(holds(store,good),t);}
    assert.deepEqual(restore(store,copies(store).find(c=>c.tasks===5).raw),good);
    assert.ok(![...store.data.values()].some(v=>v.includes(BLANK)));
  }
});
function backupDayNow(){const s=box();write(s,good);write(s,good);return s.getItem(DAY_BACKUP).slice(0,10);}
test('Thử giữ lại, nhập tệp và ghi thẳng đều từ chối trạng thái trống khi đang có tiến trình',()=>{
  const store=box();
  store.setItem(DAY_BACKUP,PAST+J(good));store.setItem(SAVE_KEY,BLANK);
  const before=[...store.data].sort();
  assert.equal(retryBackup(store),false);
  assert.throws(()=>restore(store,BLANK),/chưa có nhân vật/);
  assert.deepEqual([...store.data].sort(),before);
  const live=box();
  write(live,good);
  assert.throws(()=>write(live,fresh()),/Chưa có gì thay đổi/);
  assert.throws(()=>restore(live,BLANK),/chưa có nhân vật/);
  assert.equal(live.getItem(SAVE_KEY),J(good));
});
const SPARE=['','.2','.3','.4'].map(x=>SAVE_KEY+'.previous'+x);
test('Bản dự phòng thuộc nhân vật khác được cất trước khi bản đang dùng thế chỗ',()=>{
  // Bản 02.2 để lại đúng tình trạng này: bản chính mất, tạo nhân vật mới, hôm sau ghi tiếp.
  for(let used=0;used<=SPARE.length;used++){
    const store=box(),mine=born('n1');
    store.setItem(SAVE_KEY,J(mine));store.setItem(DAY_BACKUP,PAST+J(good));
    SPARE.slice(0,used).forEach((key,i)=>store.setItem(key,J(born('q'+i))));
    write(store,add(mine,'n2'));
    assert.ok(holds(store,good),used+' ô đã dùng');
    // Hết ô thì bản cũ đứng yên và người chơi được báo là hôm nay chưa giữ được bản dự phòng.
    assert.equal(morning(store),J(used<SPARE.length?mine:good));
    assert.equal(backupTrouble(store)?.reason,used<SPARE.length?undefined:'full');
  }
  // Bản đi tiếp từ chính bản dự phòng thì thay như thường, dùng bao nhiêu ngày cũng không tốn thêm ô nào.
  const store=box();
  let now=good;
  write(store,now);
  for(let day=0;day<30;day++){
    now=day%2?add(now,'việc ngày '+day):rest(now,700+day);
    write(store,now);write(store,now=add(now,'thêm '+day));
    store.setItem(DAY_BACKUP,PAST+morning(store));
  }
  assert.deepEqual(copies(store).map(c=>c.id),['morning']);
  assert.ok(store.getItem(SAVE_KEY+'.nguon').length<200);
});
test('Mọi mức dung lượng: bản cũ của hành trình khác không bao giờ biến mất lặng lẽ',()=>{
  const mine=born('n1'),next=add(mine,...Array.from({length:12},(_,i)=>'việc dài thêm '+i)),seen={ok:0,refused:0};
  for(const main of [null,BLANK,'{hỏng',J(mine)]){
    const seed=()=>{const store=box();if(main!==null)store.setItem(SAVE_KEY,main);store.setItem(DAY_BACKUP,PAST+J(good));return store;};
    for(let extra=0;extra<J(next).length*3;extra+=61){
      const store=seed();store.quota=size(store)+extra;
      try{write(store,next);seen.ok++;assert.equal(store.getItem(SAVE_KEY),J(next));write(store,add(next,'nữa'));}
      catch(error){seen.refused++;assert.equal(error.name,'QuotaExceededError',String(error));}
      assert.ok(holds(store,good),main+' '+extra);
    }
  }
  assert.ok(seen.ok>5&&seen.refused>5,J(seen));
  // Người chơi tự bỏ một bản thì có chỗ để ghi tiếp.
  const store=box();
  store.setItem(SAVE_KEY,J(mine));store.setItem(SAVE_KEY+'.previous',J(good));store.quota=size(store)+20;
  const more=add(mine,'thêm một việc');
  assert.throws(()=>write(store,more));
  dropCopy(store,'previous');write(store,more);
  assert.equal(store.getItem(SAVE_KEY),J(more));
});

// Nguồn gốc phiên bản: chỉ bản được ghi tiếp từ chính nó mới thay được nó.
function rest(s,from,to=from+60){return apply(s,{type:'dayRest',rest:[from,to]},new Date(),id).state;}
const HELD=[SAVE_KEY,DAY_BACKUP,...SPARE],bare=(store,key)=>{const raw=store.getItem(key);return key===DAY_BACKUP?raw?.slice(10)??null:raw;};
test('Hai nhánh chỉ khác giờ nghỉ, nhật ký giống hệt nhau, đều được giữ',()=>{
  const noon=rest(good,720),half=rest(good,750);
  assert.deepEqual(noon.log,half.log,'đổi giờ nghỉ không ghi nhật ký');
  // Đặt thẳng vào ô nhớ, không có phả hệ.
  const store=box();
  store.setItem(DAY_BACKUP,PAST+J(noon));store.setItem(SAVE_KEY,J(half));
  write(store,add(half,'x'));
  assert.ok(holds(store,noon));
  // Qua đúng thao tác của giao diện: lấy lại bản cũ rồi chỉnh khác đi, sau đó nhập thêm tệp.
  const real=box();
  write(real,good);write(real,noon);
  restore(real,J(good));write(real,half);
  for(const file of ['f','g','h','i'].map(t=>born(t)))restore(real,J(file));
  assert.ok(holds(real,noon));assert.ok(holds(real,half));
});
test('Hai nhân vật có cùng tên, cùng mốc và cùng câu khởi tạo vẫn là hai tiến trình',()=>{
  const at=new Date(Date.now()-5e6),twin=t=>apply(apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at,id).state,{type:'dayAdd',text:t},at,id).state;
  const a=twin('việc của A'),b=twin('việc của B'),store=box();
  assert.deepEqual(a.log.at(-1),b.log.at(-1));
  store.setItem(DAY_BACKUP,PAST+J(a));store.setItem(SAVE_KEY,J(b));
  write(store,add(b,'x'));
  assert.ok(holds(store,a));assert.equal(morning(store),J(b));
});
test('Phả hệ thiếu, hỏng hoặc bị mã cũ bỏ qua thì xem là tách riêng, không làm hỏng lần ghi',()=>{
  for(const line of [null,'{hỏng','[]','null','{"x":1}']){
    const store=box();
    write(store,old);write(store,add(old,'c'));store.setItem(DAY_BACKUP,PAST+J(old));
    if(line===null)store.removeItem(SAVE_KEY+'.nguon');else store.setItem(SAVE_KEY+'.nguon',line);
    const next=add(read(store),'d');write(store,next);
    assert.equal(store.getItem(SAVE_KEY),J(next));assert.ok(holds(store,old));
  }
});
test('Chuỗi sự cố và thao tác ngẫu nhiên: mọi phiên bản tách riêng còn đó, hoặc một bản đi tiếp từ chính nó còn đó',()=>{
  // Bài thử tự ghi phả hệ thật của từng nội dung, độc lập với cách trò chơi nhận diện. Sự cố bên ngoài không tính, chỉ xét điều trò chơi tự làm.
  let x=Number(process.env.PH_SEED)||20261228;
  const pick=n=>(x=(x*1103515245+12345)%2147483648,Math.floor(x/65536)%n);
  const parent=new Map(),from=(raw,older)=>{for(;raw;raw=parent.get(raw))if(raw===older)return true;return false;};
  // Tệp vừa nhập mà chưa dùng tới thì còn ở ngoài trò chơi, không tính là một chỗ giữ.
  const durable=store=>HELD.filter(k=>describe(bare(store,k))?.name&&!(k===SAVE_KEY&&untouched(store))).map(k=>bare(store,k));
  const seen={ran:0,refused:0};
  for(let round=0;round<(Number(process.env.PH_ROUNDS)||120);round++){
    const store=box(),done=[],files=[J(born('m')),J(born('n'))];
    for(let step=0;step<25;step++){
      const main=store.getItem(SAVE_KEY),kind=pick(11),limit=store.quota;
      store.quota=Infinity;
      if(kind===0)store.removeItem(SAVE_KEY);
      if(kind===1)store.setItem(SAVE_KEY,'{hỏng');
      if(kind===2)store.setItem(SAVE_KEY,BLANK);
      if(kind===3&&store.getItem(DAY_BACKUP))store.setItem(DAY_BACKUP,PAST+morning(store));
      store.quota=limit;
      if(kind===4)store.quota=pick(2)?Infinity:size(store)+pick(3000);
      done.push(kind);
      if(kind<5)continue;
      const before=durable(store),named=describe(main)?.name;
      try{
        if(kind===5)restore(store,files[pick(files.length)]);
        else if(kind===6)retryBackup(store);
        else if(kind===7){const c=copies(store);if(c.length)restore(store,c[pick(c.length)].raw);}
        else if(named){
          const now=read(store),next=pick(2)?rest(now,600+pick(600)):add(now,'v'+round+' '+step);
          if(!parent.has(J(next))&&J(next)!==main)parent.set(J(next),main);
          write(store,next,{from:now});
          if(!pick(4))files.push(J(next));
        }else if(main!=='{hỏng')write(store,born('mới '+round+' '+step));
        seen.ran++;
      }catch(error){seen.refused++;assert.ok(error.name==='QuotaExceededError'||error.needsExport!==undefined,String(error));}
      const after=durable(store);
      for(const raw of before)assert.ok(after.some(newer=>from(newer,raw)),'vòng '+round+' '+done.join(','));
    }
  }
  assert.ok(seen.ran>800&&seen.refused>50,J(seen));
});
