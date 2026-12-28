// Codex K-01 (issue 65), P0.2: hai cửa sổ cùng ghi. Kho IndexedDB ở đây là bản giả tối thiểu; Chromium thật nằm trong tools/review-tabs.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {saveGate} from '../game/khoa-luu.js';
import {SAVE_KEY} from '../game/storage.js';
import {sharedIdb} from '../tools/kho-gia.js';

// Hai cửa sổ của Chromium: mỗi bên thấy ngay điều mình ghi, còn điều bên kia ghi thì tới trễ.
function windows(delay){
  const views=[new Map(),new Map()];
  return views.map((mine,i)=>({getItem:k=>mine.get(k)??null,setItem(k,v){mine.set(k,v);if(delay<Infinity)setTimeout(()=>views[1-i].set(k,v),delay);},removeItem:k=>mine.delete(k)}));
}
const list=s=>JSON.parse(s.getItem(SAVE_KEY)??'[]');
const push=(s,x)=>s.setItem(SAVE_KEY,JSON.stringify([...list(s),x]));

test('Cửa sổ nhận khóa trước khi thấy bản mới thì chờ, không ghi đè; có hay không có Web Locks',async()=>{
  for(const withLocks of [false,true])for(const delay of [0,5,40]){
    const [a,b]=windows(delay),idb=sharedIdb(setImmediate);let line=Promise.resolve();
    const locks=withLocks?{request:(_,fn)=>line=line.catch(()=>{}).then(()=>fn({}))}:null;
    const gates=[a,b].map(storage=>saveGate({storage,locks,idb}));
    await Promise.all(Array.from({length:12},(_,i)=>gates[i%2](()=>push([a,b][i%2],i))));
    await new Promise(r=>setTimeout(r,delay+5));
    assert.deepEqual(list(a).sort((x,y)=>x-y),Array.from({length:12},(_,i)=>i),'trễ '+delay);
    assert.deepEqual(list(a),list(b));
  }
});
test('Đợi mãi vẫn là bản cũ: từ chối và nói rõ; hỏi lại lần nữa thì tin vào bản trên máy',async()=>{
  const [a,b]=windows(Infinity),idb=sharedIdb(setImmediate);
  const ga=saveGate({storage:a,idb}),gb=saveGate({storage:b,idb,patience:20});
  await ga(()=>push(a,'một'));let ran=0;
  await assert.rejects(gb(()=>{ran++;push(b,'hai');}),/Chưa có gì được ghi/);
  assert.equal(ran,0);assert.deepEqual(list(b),[]);
  await gb(()=>push(b,'hai'));assert.deepEqual(list(b),['hai']);
});
test('Trang vừa mở sau mất điện: đối chiếu một lần rồi ghi được ngay',async()=>{
  const [a,b]=windows(Infinity),idb=sharedIdb(setImmediate);
  await saveGate({storage:a,idb})(()=>push(a,'một'));
  const g=saveGate({storage:b,idb,patience:20});
  await g(()=>{},{settle:true});await g(()=>push(b,'hai'));
  assert.deepEqual(list(b),['hai']);
});
test('Không có cơ chế khóa nào thì không ghi; kho hỏng lúc khép thì việc đã ghi vẫn là đã ghi',async()=>{
  const [a]=windows(0);let ran=0;
  await assert.rejects(saveGate({storage:a})(()=>{ran++;}),/Chưa có gì được ghi/);
  const shut=sharedIdb(setImmediate);shut.fail('open');
  await assert.rejects(saveGate({storage:a,idb:shut})(()=>{ran++;}),/Chưa có gì được ghi/);
  assert.equal(ran,0);
  const idb=sharedIdb(setImmediate),g=saveGate({storage:a,idb});
  idb.fail('commit');assert.equal(await g(()=>{push(a,'một');return 'xong';}),'xong');
  idb.fail(false);await g(()=>push(a,'hai'));assert.deepEqual(list(a),['một','hai']);
});
test('Lỗi của chính thao tác được trả nguyên, khóa được nhả',async()=>{
  const [a]=windows(0),g=saveGate({storage:a,idb:sharedIdb(setImmediate)});
  await assert.rejects(g(()=>{throw Error('Việc đã đổi');}),/^Error: Việc đã đổi$/);
  await g(()=>push(a,1));assert.deepEqual(list(a),[1]);
});
test('Giao diện không còn đường ghi nào đi ngoài cửa khóa',async()=>{
  const code=await readFile(new URL('../ui/app.js',import.meta.url),'utf8');
  assert.doesNotMatch(code,/navigator\.locks\.request/);
  assert.match(code,/const atomically=saveGate\(/);
});
