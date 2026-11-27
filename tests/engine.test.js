import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {character,inventory} from '../game/character.js';
import {cycle,current,dailyProgress} from '../game/tasks.js';
import {decode,previous,read,restore,SAVE_KEY,write} from '../game/storage.js';
import {enemies} from '../game/content.js';
import {views,shell,welcome} from '../ui/views.js';

const monday=new Date(2026,10,23,23,59);
const tuesday=new Date(2026,10,24,0,1);
const nextMonday=new Date(2026,10,30,0,1);
const defaults={title:'Đọc 10 trang sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1};
const simulatedStorage=()=>{
  const data=new Map();
  return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
};
const game=()=>{
  const storage=simulatedStorage();
  let number=0,now=monday;
  const send=(type,params={})=>{
    const result=apply(read(storage),{type,...params},now,()=>`id-${++number}`);
    write(storage,result.state);
    return result.state;
  };
  const snapshot=()=>read(storage);
  const add=(data={})=>send('add',{data:{...defaults,...data}}).tasks.at(-1).id;
  const create=()=>send('create',{name:'Mai',avatar:'Thanh Vân'});
  return {storage,send,snapshot,add,create,jump:d=>{now=d;}};
};

test('cấp 1 → mục tiêu → Mộc Kiếm → Vụ Hồ → đọc lại tiến trình đã lưu',()=>{
  const g=game();
  assert.match(welcome(),/Thắp ngọn đèn đầu tiên/);
  assert.equal(character(g.create()).level,1);
  const id=g.add();
  assert.match(views.tasks(g.snapshot()),/Đọc 10 trang sách/);
  assert.throws(()=>g.send('encounter',{i:0}),/trang bị/);
  g.send('complete',{id});
  assert.equal(character(g.snapshot()).xp,25);
  assert.equal(character(g.snapshot()).attributes['Trí tuệ'],2);
  assert.deepEqual(inventory(g.snapshot()),['sword']);
  assert.throws(()=>g.send('complete',{id}),/đã hoàn thành/);
  g.send('equip',{id:'sword'});
  assert.equal(character(g.snapshot()).attack,11);
  g.send('encounter',{i:0});
  g.send('turn',{move:'strike'});
  assert.equal(g.snapshot().battle.enemyHp,12);
  while (g.snapshot().battle) g.send('turn',{move:'strike'});
  const loaded=g.snapshot();
  assert.equal(loaded.result.win,true);
  assert.equal(character(loaded).xp,45);
  assert.equal(character(loaded).stone,14);
  assert.equal(character(loaded).spirit,5);
  assert.equal(loaded.equipped.weapon,'sword');
  assert.equal(dailyProgress(loaded,monday).done,1);
  assert.match(views.map(loaded),/Đánh bại Vụ Hồ/);
  assert.match(shell(loaded,'map').sidebar,/Mai/);
  g.send('encounter',{i:0});
  while(g.snapshot().battle) g.send('turn',{move:'strike'});
  assert.equal(character(g.snapshot()).xp,45);
});

test('giao ngày và đầu tuần dùng lịch địa phương, giữ thưởng kỳ trước',()=>{
  const g=game();
  g.create();
  const daily=g.add();
  const weekly=g.add({period:'weekly'});
  assert.equal(cycle(g.snapshot().tasks[1],monday),'2026-11-23');
  for (const id of [daily,weekly]) g.send('complete',{id});
  g.jump(tuesday);
  assert.equal(current(g.snapshot(),g.snapshot().tasks[0],tuesday),null);
  assert.ok(current(g.snapshot(),g.snapshot().tasks[1],tuesday));
  g.send('complete',{id:daily});
  assert.throws(()=>g.send('complete',{id:weekly}));
  g.jump(nextMonday);
  g.send('complete',{id:weekly});
  g.send('undo',{id:weekly});
  assert.equal(character(g.snapshot()).xp,75);
  assert.equal(character(g.snapshot()).level,2);
});

test('hoàn tác thu hồi thưởng gốc, xử lý vật phẩm và linh lực đã chi',()=>{
  const g=game();
  g.create();
  const id=g.add({difficulty:0});
  g.send('complete',{id});
  g.send('equip',{id:'sword'});
  g.send('encounter',{i:0});
  assert.throws(()=>g.send('undo',{id}),/kết thúc/);
  g.send('turn',{move:'skill'});
  g.send('turn',{move:'strike'});
  g.send('undo',{id});
  const s=g.snapshot();
  assert.ok(s.grants['battle:0']);
  assert.equal(s.spent,5);
  assert.equal(character(s).xp,20);
  assert.equal(character(s).spirit,0);
  assert.deepEqual(s.equipped,{});
  g.send('complete',{id});
  assert.equal(character(g.snapshot()).spirit,1);
});

test('sửa và xóa mục tiêu giữ khoản thưởng đã ghi, khống chế nhận thưởng lại',()=>{
  const g=game();
  g.create();
  const id=g.add();
  g.send('complete',{id});
  g.send('edit',{id,data:{...defaults,title:'Đọc sách',difficulty:4}});
  assert.equal(character(g.snapshot()).xp,25);
  assert.throws(()=>g.send('edit',{id,data:{...defaults,period:'weekly'}}),/cố định/);
  g.send('delete',{id});
  assert.equal(g.snapshot().tasks.length,0);
  assert.equal(character(g.snapshot()).xp,25);
  assert.deepEqual(inventory(g.snapshot()),['sword']);
});

test('tiến độ dài hạn quay về giá trị trước lần ghi cuối, ngày bắt đầu được áp dụng',()=>{
  const g=game();
  g.create();
  const id=g.add({period:'long',target:12,start:'2026-11-24',due:'2026-12-31'});
  assert.throws(()=>g.send('complete',{id,amount:4}),/chưa đến/);
  g.jump(tuesday);
  g.send('complete',{id,amount:4});
  assert.equal(character(g.snapshot()).xp,0);
  g.send('complete',{id,amount:8});
  assert.equal(g.snapshot().tasks[0].progress,12);
  assert.ok(current(g.snapshot(),g.snapshot().tasks[0],tuesday));
  g.send('undo',{id});
  assert.equal(g.snapshot().tasks[0].progress,4);
  g.send('undo',{id,amount:2});
  assert.equal(g.snapshot().tasks[0].progress,2);
});

test('áp dụng hệ số ưu tiên, thưởng giảm dần cho mục tiêu nhỏ',()=>{
  const g=game();
  g.create();
  for (let i=0;i<5;i++) g.send('complete',{id:g.add({difficulty:0,priority:'Cao'})});
  assert.equal(character(g.snapshot()).xp,53);
});

test('mở khóa và đánh bại boss theo từng ải, trang bị rơi dùng được',()=>{
  const g=game();
  g.create();
  assert.throws(()=>g.send('encounter',{i:3}));
  for(let i=0;i<3;i++) g.send('complete',{id:g.add({difficulty:3,field:'Sức khỏe'})});
  g.send('equip',{id:'sword'});
  for (const [i,e] of enemies.entries()) {
    g.send('encounter',{i});
    while (g.snapshot().battle) g.send('turn',{move:'strike'});
    assert.equal(g.snapshot().result.win,true,e.name);
    if(e.loot) g.send('equip',{id:e.loot});
  }
  assert.equal(g.snapshot().equipped.weapon,'blade');
  const attack=character(g.snapshot()).attack;
  g.send('equip',{id:'blade'});
  assert.equal(character(g.snapshot()).attack,attack-12);
});

test('Pomodoro dựa trên thời gian thực và chỉ cấp thưởng sau xác nhận',()=>{
  const g=game();
  g.create();
  const {timer}=g.send('focusStart',{minutes:25,client:'tab'});
  const start=monday.getTime();
  assert.equal(timer.end,start+25*60_000);
  for(let now=start+10000;now<=timer.end;now+=10000){
    g.jump(new Date(now));
    g.send('tick',{id:timer.id,client:'tab'});
  }
  assert.equal(g.snapshot().seconds,0);
  assert.equal(g.snapshot().timer.status,'review');
  g.send('focusConfirm',{id:timer.id});
  g.send('focusConfirm',{id:timer.id});
  assert.equal(g.snapshot().seconds,1500);
  assert.equal(character(g.snapshot()).xp,25);
  const rest=g.send('rest',{minutes:5,client:'tab'}).timer;
  g.jump(new Date(rest.end));
  g.send('focusEnd',{id:rest.id,client:'tab'});
  assert.equal(g.snapshot().timer,null);
  assert.equal(g.snapshot().seconds,1500);
});

test('bản sao sai và phiên bản lạ giữ nguyên tiến trình, nhập hợp lệ lưu bản trước',()=>{
  const g=game();
  const initial=g.create();
  g.add();
  const before=g.storage.getItem(SAVE_KEY);
  for(const raw of ['{oops',JSON.stringify({...initial,version:9}),JSON.stringify({...initial,grants:{bad:{xp:-1}}})])
    assert.throws(()=>restore(g.storage,raw));
  assert.equal(g.storage.getItem(SAVE_KEY),before);
  assert.deepEqual(restore(g.storage,JSON.stringify(initial)),initial);
  assert.equal(previous(g.storage),before);
  assert.deepEqual(decode(previous(g.storage)).tasks.length,1);
});

test('nội dung người chơi được thoát ký tự HTML khi dựng giao diện',()=>{
  const g=game();
  g.create();
  g.add({title:'<img src=x onerror=alert(1)>'});
  const html=views.tasks(g.snapshot());
  assert.match(html,/&lt;img/);
  assert.doesNotMatch(html,/<img/);
});
