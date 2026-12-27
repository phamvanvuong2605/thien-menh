import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {character} from '../game/character.js';
import {decode} from '../game/storage.js';
import {progressOf} from '../game/tasks.js';
import {focusReward,focusThreads,timerDisplay} from '../game/focus.js';

const morning=new Date(2026,10,27,8);
const at=(seconds)=>new Date(morning.getTime()+seconds*1000);
const avatar=()=>apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},morning).state;
function run(initial=avatar()){
  let s=initial,n=0;
  return {
    get state(){return s;},
    send(type,fields={},time=0,client='tab-one'){
      s=decode(JSON.stringify(apply(s,{type,id:s.timer?.id,client,...fields},at(time),()=> 'test-'+(++n)).state));
      return s;
    }
  };
}
test('tạm dừng và tiếp tục giữ đúng thời gian, kết thúc sớm chỉ ghi sau xác nhận',()=>{
  const g=run();
  g.send('focusStart',{minutes:25});
  g.send('tick',{},10);
  g.send('focusPause',{},15);
  assert.equal(g.state.timer.elapsed,15000);
  g.send('tick',{},600);
  assert.equal(g.state.timer.elapsed,15000);
  g.send('focusResume',{},601);
  for(const now of [611,621,631,641,651])g.send('tick',{},now);
  g.send('focusEnd',{},652);
  assert.equal(g.state.timer.elapsed,66000);
  assert.equal(g.state.seconds,0);
  const id=g.state.timer.id;
  g.send('focusConfirm',{},700,'tab-two');
  g.send('focusConfirm',{id},700,'tab-one');
  assert.equal(g.state.timer,null);
  assert.equal(g.state.seconds,66);
  assert.equal(character(g.state).xp,1);
});

test('đóng/tab ngủ lâu và phiên cũ chỉ mở trạng thái chờ xem lại',()=>{
  const g=run();
  g.send('focusStart',{minutes:15});
  g.send('tick',{},10);
  g.send('tick',{},11,'tab-two');
  assert.equal(g.state.timer.elapsed,10000);
  g.send('tick',{},800,'tab-two');
  assert.equal(g.state.timer.status,'review');
  assert.equal(g.state.timer.elapsed,10000);
  assert.equal(g.state.seconds,0);
  assert.throws(()=>g.send('focusConfirm',{extra:14},801),/vượt/);
  g.send('focusConfirm',{extra:5},802);
  assert.equal(g.state.seconds,310);
  assert.equal(g.state.grants['focus:test-1'].extra,5);

  const old={...avatar(),timer:{id:'old',phase:'focus',duration:25,end:at(1500).getTime()}};
  const legacy=run(decode(JSON.stringify(old)));
  legacy.send('tick',{},2000,'restored');
  assert.equal(legacy.state.timer.status,'review');
  assert.equal(legacy.state.timer.elapsed,0);
  assert.equal(legacy.state.seconds,0);
  assert.throws(()=>legacy.send('focusConfirm',{},2001),/chưa có thời gian/);
});

test('phiên liên tục đếm lên, lịch nghỉ chỉnh được và không nhận thưởng',()=>{
  const g=run();
  g.send('focusStart',{minutes:1,mode:'continuous',rest:5});
  for(const now of [10,20,30,40,50,60,70])g.send('tick',{},now);
  assert.equal(timerDisplay(g.state.timer,at(70).getTime()),70);
  assert.equal(g.state.timer.status,'running');
  g.send('focusEnd',{},71);
  g.send('focusConfirm',{},72);
  g.send('rest',{minutes:5},75);
  g.send('focusRestAdjust',{minutes:8},80);
  assert.equal(g.state.timer.duration,8);
  assert.equal(g.state.focusPlan.rest,8);
  assert.equal(g.state.timer.end,at(555).getTime());
  g.send('focusEnd',{},85);
  assert.equal(g.state.seconds,71);
  assert.equal(Object.keys(g.state.grants).length,1);
});

test('nhiệm vụ đo phút nhận tiến độ một lần và phần thưởng chỉ chia theo phút còn lại',()=>{
  const g=run();
  g.send('add',{data:{title:'Đọc 10 phút',field:'Học tập',period:'once',mode:'minutes',target:10,priority:'Vừa',difficulty:1}});
  const task=g.state.tasks[0].id;
  g.send('focusStart',{minutes:25,task});
  g.send('tick',{},900,'restored');
  g.send('focusConfirm',{extra:15},901,'restored');
  const reward=g.state.grants['focus:test-2'];
  assert.equal(reward.applied,10);
  assert.equal(reward.freeMinutes,5);
  assert.equal(reward.xp,5);
  assert.equal(reward.linkedXp,25);
  assert.equal(progressOf(g.state,g.state.tasks[0],morning),10);
  assert.equal(character(g.state).xp,30);
  g.send('focusConfirm',{id:'test-2',extra:15},902,'tab-one');
  assert.equal(character(g.state).xp,30);
});

test('phần thưởng theo tổng phút ngày có trần và không tăng do chia phiên',()=>{
  const s=avatar(),day='2026-11-27';
  const one=focusReward(s,120,day);
  for(let i=0;i<12;i++){
    const reward=focusReward(s,10,day);
    s.grants['focus:part-'+i]={type:'focus',day,freeMinutes:10,...reward};
  }
  assert.equal(Object.values(s.grants).reduce((sum,g)=>sum+g.xp,0),one.xp);
  assert.equal(Object.values(s.grants).reduce((sum,g)=>sum+g.spirit,0),one.spirit);
  assert.deepEqual(focusReward(s,120,day),{xp:0,spirit:0});
});

test('tab nền còn sống có thể xác nhận mốc sau khi trình duyệt giảm tần suất',()=>{
  const g=run();
  g.send('focusStart',{minutes:15});
  g.send('tick',{},60);
  assert.equal(g.state.timer.elapsed,60000);
  assert.equal(g.state.timer.status,'running');
  g.send('tick',{},65,'another');
  assert.equal(g.state.timer.elapsed,60000);
  g.send('tick',{},121);
  assert.equal(g.state.timer.elapsed,121000);
  assert.equal(g.state.seconds,0);
});

test('danh hiệu tích lũy mở từ thời gian đã xác nhận cả ở bản lưu cũ',async()=>{
  const {identityProgress}=await import('../game/identity.js');
  const legacy={...avatar(),seconds:3600*25};
  const identity=identityProgress(decode(JSON.stringify(legacy)));
  assert.equal(identity.title,'Trúc Tâm');
  assert.deepEqual(identity.achieved.filter(id=>id.startsWith('focus-')),['focus-1','focus-5','focus-10','focus-25']);
  const g=run(legacy);
  g.send('rest',{minutes:5});
  g.send('focusEnd',{},10);
  assert.equal(identityProgress(g.state).title,'Trúc Tâm');
});

test('giao diện Bế quan có đường vào cấp 1, liên kết và xem lại thời gian ngắt',async()=>{
  const {views}=await import('../ui/views.js');
  const g=run();
  assert.match(views.home(g.state),/data-target="focus"/);
  assert.match(views.focus(g.state),/90 phút/);
  assert.match(views.focus(g.state),/Ngộ đạo/);
  g.send('focusStart',{minutes:25});
  g.send('tick',{},780,'restored');
  const screen=views.focus(g.state,{}, {client:'restored'});
  assert.match(screen,/Xác nhận thời gian/);
  assert.match(screen,/name="extra"[^>]+value="0"/);
  assert.match(screen,/Tiếp tục từ mốc đã lưu/);
});

test('bản lưu đọc lại phần thưởng 16 linh lực từ phiên Bế quan đủ 120 phút',()=>{
  const g=run();
  g.send('focusStart',{minutes:120});
  for(let sec=60;sec<=7200;sec+=60)g.send('tick',{},sec);
  g.send('focusConfirm',{},7201);
  assert.equal(character(g.state).spirit,16);
  assert.equal(g.state.seconds,7200);
});

test('việc dang dở cộng phiên theo ID, giữ giây lẻ qua tải lại, tách ngày và đóng một lần',()=>{
  const g=run();
  const data={title:'Đọc sách',field:'Học tập',period:'daily',minutes:12,priority:'Vừa',difficulty:1};
  g.send('add',{data});
  const task=g.state.tasks[0].id;
  g.send('add',{data});
  for(const start of [0,70]){
    g.send('focusStart',{minutes:25,task},start);
    g.send('focusEnd',{},start+63);
    g.send('focusConfirm',{},start+64);
  }
  const rows=focusThreads(g.state,morning);
  assert.equal(rows.length,1);
  assert.equal(rows[0].task.id,task);
  assert.equal(rows[0].count,2);
  assert.equal(rows[0].seconds,126);
  assert.equal(rows[0].minutes,10);
  assert.deepEqual(focusThreads(g.state,at(86400)),[]);
  g.send('complete',{id:task},140);
  assert.deepEqual(focusThreads(g.state,morning),[]);
  assert.equal(g.state.seconds,126);
});

test('phiên tiếp theo dựa vào tiến độ phút đã ghi và không vượt phần còn lại',()=>{
  const g=run();
  g.send('add',{data:{title:'Ôn từ',field:'Học tập',period:'once',mode:'minutes',target:2,priority:'Vừa',difficulty:1}});
  const task=g.state.tasks[0].id;
  for(const start of [0,70]){
    g.send('focusStart',{minutes:25,task},start);
    g.send('focusEnd',{},start+61);
    g.send('focusConfirm',{},start+62);
    const rows=focusThreads(g.state,morning);
    if(!start){
      assert.equal(rows[0].remaining,1);
      assert.equal(rows[0].minutes,1);
    }else assert.deepEqual(rows,[]);
  }
});
