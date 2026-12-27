// From checkout root, TZ=Asia/Ho_Chi_Minh node docs/kiem-dinh/02.2/release.mjs
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=pathToFileURL(process.cwd()).href;
const {apply,fresh}=await import(root+'/game/engine.js');
const {read,write,SAVE_KEY,restore,previous}=await import(root+'/game/storage.js');
const {parseLine,writeLine}=await import(root+'/game/doc-viec.js');
const {planDay}=await import(root+'/game/dong-ngay.js');
const at=(i,h=9,m=0,s=0)=>new Date(2026,11,28+i,h,m,s);
const memory=()=>{
  const map=new Map();
  return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
};
let serial=0,store=memory();
const initial=apply(fresh(),{type:'create',name:'Mây',avatar:'Thanh Vân'},at(0)).state;
write(store,initial);
function act(action,when){
  const result=apply(read(store),{client:'tabA',...action},when,()=> 'id'+(++serial));
  write(store,result.state);
  assert.deepEqual(read(store),result.state);
  return result;
}
const fixed=act({type:'dayAdd',text:'Gửi hồ sơ lúc 15h 30p hạn 14h'},at(0)).ids[0];
assert.equal(planDay(read(store),at(0)).fixed.find(b=>b.id===fixed).late.over,90);
console.log('PASS appointment retained, late 90 min');
const task=act({type:'dayAdd',text:'Ôn bài mỗi ngày 20p'},at(0)).ids[0];
for(let i=0;i<7;i++){
  act({type:'dayStart',id:task},at(i));
  const id=read(store).timer.id;
  act({type:'tick',id},at(i,9,1));
  act({type:'focusTake',client:'tabB',id},at(i,9,1,15));
  act({type:'tick',id},at(i,9,1,14));
  assert.equal(read(store).timer.owner,'tabB');
  act({type:'dayDone',id:task,client:'tabB'},at(i,9,2));
  const saved=store.getItem(SAVE_KEY);
  act({type:'dayDone',id:task},at(i,9,2,1));
  assert.deepEqual(read(store),JSON.parse(saved));
  assert.throws(()=>restore(store,'{"version":2}'));
  assert.equal(store.getItem(SAVE_KEY),saved);
  const clean=memory();
  restore(clean,saved);
  assert.deepEqual(read(clean),read(store));
  store=clean;
  assert.equal(read(store).seconds,(i+1)*120);
  assert.equal(Object.values(read(store).grants).filter(g=>g.type==='focus').length,i+1);
}
const week=store.getItem(SAVE_KEY);
restore(store,JSON.stringify(initial));
assert.equal(previous(store),week);
restore(store,previous(store));
assert.equal(read(store).seconds,840);
console.log('PASS 7 daily reload/import cycles, handoff, duplicate finish, failed import, rollback: 840s');
const lines=['Tập đàn mỗi ngày từ 30/12/2026 đến 04/01/2027 lúc 09:15 trước 10:00',
  'Ôn thi mỗi thứ hai và thứ tư từ 28/12/2026 đến 11/01/2027 lúc 15:30 hạn 16:00',
  'Tưới cây mỗi ngày từ 01/01/2027 đến 31/01/2027 lúc 06:00 trước 06:30'];
const keys=['period','weekdays','start','due','at','by'];
const facts=x=>keys.map(k=>x[k]);
for(const line of lines){
  const full=parseLine(line,at(0));
  const plain=parseLine(line.normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d'),at(0));
  const edited=parseLine(writeLine(full,at(0)),at(0));
  console.log(line,JSON.stringify(facts(full)), 'plain',JSON.stringify(facts(plain)), 'edit',JSON.stringify(facts(edited)));
}
// A corrupted primary on the first day back. Recover from a valid exported file.
const broken=memory();
const morningKey='thien-menh.dau-ngay';
broken.setItem(morningKey,'2025-01-01'+week);
broken.setItem(SAVE_KEY,'{broken');
restore(broken,week);
const readable=raw=>{try{return JSON.parse(raw).version===2;}catch{return false;}};
console.log('Recovery after corrupt primary: active, morning, previous readable',
  readable(broken.getItem(SAVE_KEY)),readable(broken.getItem(morningKey)?.slice(10)),readable(previous(broken)));
assert.equal(read(broken).seconds,840);
