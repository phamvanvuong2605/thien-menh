// C-01 (issue 61): các đường mất tiến trình do G-06 (issue 56) và Codex (issue 57) tìm ra, cùng các biến thể gần.
// Tự đọc thẳng các ô nhớ để chấm, không hỏi copies/untouched của game/storage.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {DAMAGED,DAY_BACKUP,SAVE_KEY,copies,decode,read,restore,write} from '../game/storage.js';

const J=JSON.stringify,PAST='2025-01-01',PREV=SAVE_KEY+'.previous';
const SLOTS=[SAVE_KEY,DAY_BACKUP,PREV,PREV+'.2',PREV+'.3',PREV+'.4'];
let serial=0;
const id=()=>'c'+(++serial),clock=()=>new Date(Date.UTC(2026,11,28)+(++serial)*1000);
const born=(name,...titles)=>{
  const s=apply(fresh(),{type:'create',name,avatar:'Thanh Vân'},clock(),id).state;
  return titles.length?add(s,...titles):s;
};
const add=(s,...titles)=>apply(s,{type:'dayAdd',text:titles.join('\n')},clock(),id).state;
const sound=s=>apply(s,{type:'sound'},clock(),id).state;
// Đi tiếp đúng quy ước của giao diện: đọc bản chính, áp thao tác, ghi kèm bản gốc.
const play=(store,change)=>{const from=read(store),next=change(from);write(store,next,{from});return next;};

function box(seed=[],quota=Infinity){
  const data=new Map(seed),store={data,quota,after:null,fail:null,
    getItem:k=>data.get(k)??null,
    removeItem(k){if(data.delete(k))store.after?.();},
    setItem(k,v){
      v=String(v);
      if(store.fail?.(k,v))throw Object.assign(Error('hỏng'),{name:'SecurityError'});
      if(store.size()-(data.has(k)?k.length+data.get(k).length:0)+k.length+v.length>store.quota)throw Object.assign(Error('đầy'),{name:'QuotaExceededError'});
      data.set(k,v);store.after?.();
    },
    size:()=>[...data].reduce((n,[k,v])=>n+k.length+v.length,0)};
  return store;
}
const raws=store=>SLOTS.map(k=>{const v=store.data.get(k);return v===undefined?null:k===DAY_BACKUP?v.slice(10):v;}).filter(Boolean);
const names=store=>raws(store).map(raw=>{try{return JSON.parse(raw).profile?.name;}catch{return null;}}).filter(Boolean);
// Lỗi khẳng định ném ngay trong thao tác bộ nhớ có thể bị phần hoàn lại nuốt mất, nên ghi sổ rồi chấm ở ngoài.
const watching=(store,keep,label)=>{
  const gone=[];
  store.after=()=>{for(const raw of keep)if(!raws(store).includes(raw))gone.push(label+' · còn '+raws(store).length+' bản, mất '+raw.slice(0,70)+' dài '+raw.length);};
  return ()=>{store.after();assert.deepEqual([...new Set(gone)].slice(0,3),[]);};
};
const same=store=>[...store.data].sort();

test('Codex #57: chọn lại một bản cũ rồi nhập tệp ngay, ở mọi mức dung lượng, bản ấy vẫn còn',()=>{
  const A=J(born('A')),E=J(born('E')),F=J(born('F')),G=J(born('G')),seen={kept:0,refused:0};
  const seed=[[SAVE_KEY,A],[DAY_BACKUP,PAST+F],[PREV,E]];
  for(let extra=0;extra<E.length*3;extra+=7){
    const store=box(seed);store.quota=store.size()+extra;
    for(const file of [copies(store).find(c=>c.name==='E').raw,G]){
      const before=same(store);
      try{restore(store,file);seen.kept++;}
      catch(error){seen.refused++;assert.equal(error.needsExport,true,String(error));assert.deepEqual(same(store),before);}
      for(const name of ['A','E','F'])assert.ok(names(store).includes(name),'dư '+extra+' mất '+name+', còn '+names(store));
    }
  }
  assert.ok(seen.kept>20&&seen.refused>20,J(seen));
});

test('G-06 lỗi 1: làm việc rồi quay về đúng từng chữ của bản vừa khôi phục không biến nó thành tệp thử',()=>{
  for(const outside of [false,true])for(let extra=0;extra<2600;extra+=13){
    const store=box(),an=sound(born('An','việc thật'));
    write(store,an);
    restore(store,J(born('Bình')));
    store.data.set(DAY_BACKUP,PAST+J(an));play(store,s=>add(s,'việc của Bình'));
    if(outside)for(const key of SLOTS.slice(1))if(store.getItem(key)?.includes('"An"'))store.data.delete(key);
    restore(store,J(an));
    play(store,sound);
    store.quota=store.size();
    play(store,sound);
    assert.equal(store.getItem(SAVE_KEY),J(an));
    store.quota=store.size()+extra;
    try{restore(store,J(born('Chi')));}catch(error){assert.equal(error.needsExport,true,String(error));}
    assert.ok(names(store).includes('An'),(outside?'tệp ngoài':'bản trong máy')+', dư '+extra);
  }
});

test('Tệp ngoài chưa dùng tới vẫn được nhập thử liên tiếp mà không chiếm chỗ của bản đang dùng',()=>{
  const store=box(),mine=born('Tôi','a','b');
  write(store,mine);
  for(let i=0;i<8;i++)restore(store,J(born('Tệp '+i)));
  assert.equal(store.getItem(PREV),J(mine));
});

test('G-06 lỗi 2: khôi phục không xong thì mọi khóa y như trước, kể cả các bản giữ trước khi nâng cấp',()=>{
  const big=born('An',...Array.from({length:15},(_,i)=>'việc rất dài để chiếm chỗ '+i+'x'.repeat(50)));
  const store=box();
  write(store,big);
  restore(store,J(born('Bình')));play(store,s=>add(s,'việc riêng'));
  restore(store,J(big));
  while(read(store).tasks.length)play(store,s=>apply(s,{type:'delete',id:s.tasks.at(-1).id},clock(),id).state);
  let plan=born('Dung',...Array.from({length:18},(_,i)=>'việc của Dung '+i+'y'.repeat(60)));
  plan=apply(plan,{type:'add',data:{title:'Kế hoạch lớn',field:'Học tập',period:'long',horizon:'open',priority:'Cao',difficulty:2,mode:'count',target:10}},clock(),id).state;
  const base=[...store.data],size=store.size(),seen={done:0,refused:0};
  for(let extra=0;extra<J(plan).length*3;extra+=53){
    const s=box(base,size+extra),before=same(s);
    try{restore(s,J(plan));seen.done++;}
    catch(error){seen.refused++;assert.equal(error.needsExport,true,String(error));assert.deepEqual(same(s),before,'dư '+extra);}
  }
  assert.ok(seen.done>5&&seen.refused>5,J(seen));
});

test('Bản giữ trước khi nâng cấp không được giành chỗ của chính lần lưu',()=>{
  const plain=born('An','một việc');
  const planned=s=>apply(s,{type:'add',data:{title:'Kế hoạch lớn',field:'Học tập',period:'long',horizon:'open',priority:'Cao',difficulty:2,mode:'count',target:10}},clock(),id).state;
  const need=J(planned(plain)).length-J(plain).length;
  for(let extra=need+400;extra<J(plain).length*3;extra+=41){
    const store=box([[SAVE_KEY,J(plain)]]);store.quota=store.size()+extra;
    const next=play(store,planned);
    assert.equal(store.getItem(SAVE_KEY),J(next),'dư '+extra);
  }
});

test('G-06 lỗi 3: ghi từ một bản gốc đã cũ bị từ chối, không ghi sai nguồn gốc',()=>{
  const store=box();
  write(store,born('An'));
  const stale=read(store);
  restore(store,J(born('Bình')));
  play(store,s=>add(s,'Bình ngày một'));
  const before=same(store);
  assert.throws(()=>write(store,add(stale,'An ở cửa sổ kia'),{from:stale}),/cửa sổ khác/);
  assert.deepEqual(same(store),before);
  // Đọc lại rồi làm thì được.
  play(store,s=>add(s,'Bình ngày hai'));
  assert.ok(names(store).includes('An'));
  // Trạng thái không đến từ lần đọc nào cũng không được xem là bản gốc.
  assert.throws(()=>write(store,add(stale,'x'),{from:structuredClone(read(store))}),/cửa sổ khác/);
});

test('Mọi lần ghi của giao diện đều nêu bản gốc nó đã đọc',async()=>{
  const code=await readFile(new URL('../ui/app.js',import.meta.url),'utf8');
  const calls=code.match(/(?<![.\w])write\(localStorage[^\n]*/g);
  assert.ok(calls.length>=4);
  for(const call of calls)assert.match(call,/\{from:/,call);
});

test('Tắt máy sau bất kỳ bước ghi nào: không bản nào của người chơi biến mất, kể cả khi đang hoàn lại',()=>{
  const files={An:born('An','a','b'),Bình:born('Bình','c'),Em:born('Em','d'),Dung:born('Dung','e','f','g')};
  const seed=[[SAVE_KEY,J(files.An)],[DAY_BACKUP,PAST+J(files.Bình)],[PREV,J(files.Em)]];
  const keep=['An','Bình','Em'];
  let moments=0,rolled=0;
  const watch=(store,label)=>{
    const check=watching(store,keep.map(name=>J(files[name])),label),after=store.after;
    store.after=()=>{moments++;after();};
    return check;
  };
  for(const text of [J(files.Dung),J(files.Em),J(files.Bình)])for(let extra=0;extra<J(files.An).length*3;extra+=29){
    const store=box(seed);store.quota=store.size()+extra;const check=watch(store,'dư '+extra);
    try{restore(store,text);}catch{rolled++;}
    check();
  }
  // Lỗi ghi khác hết chỗ, rơi vào từng bước một.
  for(let n=0;n<12;n++){
    const store=box(seed);let i=0;store.fail=()=>i++===n;const check=watch(store,'bước '+n);
    try{restore(store,J(files.Dung));check();}catch{check();rolled++;assert.deepEqual(same(store),[...box(seed).data].sort());}
  }
  assert.ok(moments>200&&rolled>10,moments+' '+rolled);
});

test('Hoàn lại cũng không trọn vẹn thì phải nói thật, không báo "chưa có gì thay đổi"',()=>{
  const store=box([[SAVE_KEY,J(born('An'))],[DAY_BACKUP,PAST+J(born('Bình'))],[PREV,J(born('Em'))]]);
  // Bộ nhớ sập hẳn sau hai lần ghi đầu.
  let i=0;store.fail=()=>i++>=2;
  assert.throws(()=>restore(store,J(born('Dung'))),error=>{
    assert.doesNotMatch(error.message,/[Cc]hưa có gì thay đổi|chưa thay đổi/);assert.equal(error.needsExport,true);return true;
  });
  assert.ok(names(store).includes('An'));assert.ok(names(store).includes('Em'));
});

test('Mở lại sau khôi phục: từng tiến trình đúng danh tính và đúng từng chữ',()=>{
  const store=box(),mine=born('Tôi','a','b'),other=born('Khác','c');
  write(store,mine);restore(store,J(other));
  const later=play(store,s=>add(s,'d'));
  restore(store,copies(store).find(c=>c.name==='Tôi').raw);
  const reopened=box([...store.data]);
  assert.deepEqual(read(reopened),mine);
  assert.deepEqual(decode(copies(reopened).find(c=>c.name==='Khác').raw),later);
});

// K-01 của Codex (issue 65), P0.1: bản cũ lớn hơn bản chính, bộ nhớ vẫn chật hoặc vẫn từ chối trong lúc hoàn lại.
const wide=name=>born('Cùng tên',...Array.from({length:{A:1,B:10,C:20}[name]},(_,i)=>name+' '+i+' '+name.repeat(30)));
test('Codex K-01: hoàn lại khi hạn mức còn chật, B lớn hơn A không vắng mặt ở bước nào',()=>{
  const [A,B,C]=['A','B','C'].map(n=>J(wide(n))),seen={whole:0,broken:0};
  for(let extra=0;extra<B.length*3;extra+=37)for(const block of [false,true]){
    const store=box([[SAVE_KEY,A],[PREV,B]]);store.quota=store.size()+extra;
    // Từ chối ghi trả B vào chỗ cũ, đúng ca của Codex.
    if(block)store.fail=(k,v)=>k===PREV&&v===B&&store.data.get(PREV)!==B;
    const check=watching(store,[A,B],'dư '+extra+(block?' chặn':'')),before=same(store);
    try{restore(store,C);}
    catch(error){
      if(error.broken)seen.broken++;else{seen.whole++;assert.deepEqual(same(store),before);}
    }
    check();
  }
  assert.ok(seen.whole>5&&seen.broken>5,J(seen));
});
test('Codex K-01: từ bước n trở đi mọi lần ghi, hoặc mọi lần xóa, đều hỏng; không bản nào mất, không báo sai',()=>{
  const [A,B,C]=['A','B','C'].map(n=>J(wide(n))),D=J(born('Ngày trước','x','y'));
  let broken=0;
  for(const seed of [[[SAVE_KEY,A],[PREV,B]],[[SAVE_KEY,B],[PREV,A]],[[SAVE_KEY,A],[PREV,B],[DAY_BACKUP,PAST+D]],[[SAVE_KEY,'hỏng'],[PREV,B]]])
    for(const what of ['ghi','xóa','cả hai'])for(const name of ['QuotaExceededError','SecurityError'])for(let n=0;n<14;n++)for(const gap of [0,1,2]){
      const store=box(seed),{setItem,removeItem}=store,label=[what,name,n,gap].join(' ');let i=0;
      const trip=kind=>{if((what===kind||what==='cả hai')&&i++>=n&&!(gap&&i%(gap+1)===0))throw Object.assign(Error('hỏng'),{name});};
      store.setItem=function(k,v){trip('ghi');setItem.call(this,k,v);};
      store.removeItem=function(k){trip('xóa');removeItem.call(this,k);};
      const keep=seed.map(([k,v])=>k===DAY_BACKUP?v.slice(10):v).filter(v=>v!=='hỏng'),before=same(store);
      const check=watching(store,keep,label);
      try{restore(store,C);}
      catch(error){
        if(/Chưa có gì thay đổi/.test(error.message))assert.deepEqual(same(store),before,label);
        if(error.broken)broken++;
      }
      check();
    }
  assert.ok(broken>20,broken);
});

test('Ô nhường chỗ cho bản đầu ngày mà không trả lại được: lần nhập dừng, bản đang dùng còn nguyên',()=>{
  const A=J(wide('B')),C=J(wide('C'));let hit=0;
  for(const name of ['QuotaExceededError','SecurityError'])for(let extra=0;extra<A.length*3;extra+=61){
    const store=box([[SAVE_KEY,A]]);store.quota=store.size()+extra;
    const {removeItem}=store;let shut=false;
    // Từ lúc ô "previous" nhường chỗ, hai ô ấy từ chối mọi lần ghi.
    store.removeItem=function(k){removeItem.call(this,k);if(k===PREV)shut=true;};
    store.fail=k=>shut&&(k===PREV||k===DAY_BACKUP);
    if(name==='QuotaExceededError'){const {setItem}=store;store.setItem=function(k,v){try{setItem.call(this,k,v);}catch(e){throw Object.assign(e,{name});}};}
    const check=watching(store,[A],name+' dư '+extra);
    try{restore(store,C);}catch{}
    check();hit+=shut;
  }
  assert.ok(hit>5,hit);
});

test('Codex K-01 vòng 2: phần hỏng cất từ trước không bị phần hỏng mới thế chỗ',()=>{
  const old='2026-01-01{cũ hơn',now='{mới hỏng',C=J(wide('C'));
  const store=box([[SAVE_KEY,now],[DAMAGED,old]]),before=same(store);
  assert.throws(()=>restore(store,C),e=>e.needsExport===true&&/phần dữ liệu hỏng từ trước/.test(e.message));
  assert.deepEqual(same(store),before);
  // Tải tệp khác với bản đang hỏng thì chưa tính.
  assert.throws(()=>restore(store,C,{exported:'{khác'}));assert.deepEqual(same(store),before);
  restore(store,C,{exported:now});
  assert.equal(store.getItem(SAVE_KEY),C);assert.equal(store.getItem(DAMAGED),old);
  // Đúng phần hỏng ấy đã được cất rồi thì không cần hỏi lại.
  const again=box([[SAVE_KEY,now],[DAMAGED,'2026-01-01'+now]]);
  restore(again,C);assert.equal(again.getItem(DAMAGED),'2026-01-01'+now);
});
