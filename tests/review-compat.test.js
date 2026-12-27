import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as review from '../game/engine.js';
import * as save from '../game/storage.js';
import {lampCount} from '../game/tu-hanh.js';
import {today} from '../game/tasks.js';
import {planDay} from '../game/dong-ngay.js';
import {dayBook} from '../ui/dong-ngay.js';

const base='8b89d6596cdd94d33f518175a865b2411b92a057';
const at=(day,minute=0)=>new Date(2026,11,28+day,9,minute);
const serial=()=>{let i=0;return ()=>'review-'+(++i);};
const create={type:'create',name:'An',avatar:'Thanh Vân'};
const habit={type:'add',data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}};
function memory(){
  const store=new Map();
  return {getItem:key=>store.get(key)??null,setItem:(key,v)=>store.set(key,v)};
}

test('Bảy ngày qua giao thừa, tải lại, hoàn tác và bấm Xong hai lần vẫn chỉ có một thưởng mỗi kỳ',()=>{
  const id=serial(),store=memory();
  let state=review.fresh();
  function send(action,d){
    const result=review.apply(state,action,d,id);
    save.write(store,result.state);
    state=save.read(store);
    return result;
  }
  send(create,at(0));
  send(habit,at(0));
  const daily=state.tasks[0].id;
  for(let i=0;i<7;i++){
    const day=today(at(i));
    const {ids:[job]}=send({type:'dayAdd',text:'Viết nhật trình 15p'},at(i));
    assert.ok(planDay(state,at(i)).jobs.has(job));
    send({type:'dayStart',id:job,client:'test'},at(i));
    for(let m=1;m<=15;m++)send({type:'tick',client:'test',id:state.timer.id},at(i,m));
    const done={type:'dayDone',id:job,client:'test'};
    assert.equal(send(done,at(i,15)).tuHanh.lit,1);
    const settled=structuredClone(state);
    assert.equal(send(done,at(i,16)).tuHanh.lit,0);
    assert.deepEqual(state,settled);
    const focus=Object.values(state.grants).filter(g=>g.type==='focus'&&g.day===day);
    assert.equal(focus.length,1);
    assert.equal(focus[0].minutes,15);
    assert.equal(state.grants[job+':all'].day,day);
    send({type:'complete',id:daily},at(i,20));
    send({type:'undo',id:daily},at(i,21));
    assert.deepEqual(state.grants,settled.grants);
    send({type:'complete',id:daily},at(i,22));
    assert.equal(state.grants[daily+':'+day].hour,9);
    assert.equal(lampCount(state),2*(i+1));
  }
});

test('Trao đổi bản lưu v2 hai chiều với mã main 8b89d65, ghi tiếp ở cả hai bản',async t=>{
  try{execFileSync('git',['cat-file','-e',base+'^{commit}'],{stdio:'ignore'});}
  catch{return t.skip('Cần Git và lịch sử main tại '+base);}
  const dir=mkdtempSync(join(tmpdir(),'tm-review-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const archive=execFileSync('git',['archive',base,'game','package.json'],{maxBuffer:16*1024*1024});
  execFileSync('tar',['-xf','-','-C',dir],{input:archive});
  const original=await import(pathToFileURL(join(dir,'game/engine.js')));
  const oldSave=await import(pathToFileURL(join(dir,'game/storage.js')));
  const id=serial(),store=memory();
  let s=original.apply(original.fresh(),create,at(0),id).state;
  s=original.apply(s,habit,at(0),id).state;
  const daily=s.tasks[0].id;
  s=original.apply(s,{type:'complete',id:daily},at(0),id).state;
  oldSave.write(store,s);
  assert.deepEqual(save.read(store),s);
  const {state,ids:[job]}=review.apply(save.read(store),{type:'dayAdd',text:'Họp nhóm 10h'},at(0),id);
  const updated=review.apply(state,{type:'dayDone',id:job},at(0,55),id).state;
  save.write(store,updated);
  assert.deepEqual(oldSave.read(store),updated);
  const back=original.apply(oldSave.read(store),{type:'complete',id:daily},at(1),id).state;
  oldSave.write(store,back);
  const restored=save.restore(memory(),store.getItem(save.SAVE_KEY));
  assert.deepEqual(restored,back);
  assert.deepEqual(restored.dongNgay,updated.dongNgay);
  assert.equal(lampCount(restored),3);
  assert.equal(restored.grants[daily+':2026-12-28'].hour,9);
  assert.deepEqual(restored.grants[job+':all'],updated.grants[job+':all']);

  const tomorrow=review.apply(restored,{type:'dayAdd',text:'Mai nộp bài 45p'},at(1),id);
  const task=tomorrow.state.tasks.find(item=>item.id===tomorrow.ids[0]);
  assert.equal(tomorrow.state.dongNgay.items[task.id].day,today(at(2)));
  const legacy=oldSave.decode(JSON.stringify(tomorrow.state));
  const edited=original.apply(legacy,{type:'edit',id:task.id,data:{...task,due:today(at(1))}},at(1),id).state;
  oldSave.write(store,edited);
  const reloaded=save.read(store);
  assert.equal(reloaded.tasks.find(item=>item.id===task.id).due,today(at(1)));
  assert.deepEqual(reloaded.grants,restored.grants);
  // V2 không lưu phiên bản cuối đã sửa việc. Tự ép ngày theo hạn có thể
  // đảo ngược một lần dời có chủ đích sau giờ khép ngày.
  assert.equal(planDay(reloaded,at(1)).jobs.has(task.id),false);
  assert.match(dayBook(reloaded,at(1)),/Ngày làm sau hạn[\s\S]*Nộp bài/);
});
