// R22-01 và các tình huống cùng nhóm: phục hồi không bao giờ được làm mất một bản còn đọc được.
import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {DAMAGED,DAY_BACKUP,SAVE_KEY,backupTrouble,copies,damaged,decode,describe,morning,previous,read,restore,retryBackup,write} from '../game/storage.js';
import {recovery,settings,welcome} from '../ui/views.js';

let serial=0;
const id=()=>'p'+(++serial),J=JSON.stringify,PAST='2025-01-01';
const add=(s,...titles)=>apply(s,{type:'dayAdd',text:titles.join('\n')},new Date(),id).state;
const born=(...titles)=>{const s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},new Date(),id).state;return titles.length?add(s,...titles):s;};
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
      store.setItem(DAY_BACKUP,PAST+J(born('m')));store.setItem(SAVE_KEY+'.previous',J(old));store.setItem(SAVE_KEY+'.previous.2',J(born('o')));return store;};
    let steps=0;
    const probe=seed();probe.fail=()=>{steps++;return false;};restore(probe,J(born('mới')));
    assert.ok(steps>=3);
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
test('Hết chỗ khi dùng hằng ngày: bản cũ hơn nhường trước, bản dự phòng đầu ngày nhường sau',()=>{
  const store=box();
  write(store,old);restore(store,J(good));write(store,add(good,'x'));restore(store,J(good));
  assert.ok(store.getItem(SAVE_KEY+'.previous.2'));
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
