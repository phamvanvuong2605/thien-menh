import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {character} from '../game/character.js';
import {decode,restore,SAVE_KEY} from '../game/storage.js';
import {dayDate} from '../game/tasks.js';
import {lampCount} from '../game/tu-hanh.js';
import {views} from '../ui/views.js';

function createTraveler(at=new Date(2026,11,10,6,0)){
  let seq=0;
  const nextId=()=>'hr-'+(++seq);
  let s=apply(fresh(),{type:'create',name:'Kha',avatar:'Thanh Vân'},at,nextId).state;
  return {
    get state(){return s;},
    send(action,d=at){
      const res=apply(s,action,d,nextId);
      s=decode(JSON.stringify(res.state));
      return res;
    }
  };
}

test('hoàn thành task lúc 07:15 ghi hour === 7 và undo xoá cả grant lẫn giờ',()=>{
  const at=new Date(2026,11,10,7,15);
  const g=createTraveler(at);
  g.send({type:'add',data:{title:'Đọc 20 trang sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}},at);
  const id=g.state.tasks[0].id;
  g.send({type:'complete',id},at);
  const grant=g.state.grants[id+':2026-12-10'];
  assert.equal(grant.type,'task');
  assert.equal(grant.hour,7);
  g.send({type:'undo',id},at);
  assert.equal(g.state.grants[id+':2026-12-10'],undefined);
  assert.equal(Object.values(g.state.grants).some(item=>item.hour!==undefined),false);
});

test('hoàn thành milestone lúc 21:40 ghi hour === 21 và giữ nguyên hour khi ghi đè cùng ngày',()=>{
  const morning=new Date(2026,11,10,9,0);
  const night=new Date(2026,11,10,21,40);
  const g=createTraveler(morning);
  g.send({type:'add',data:{title:'Đọc xong bộ sách',field:'Học tập',period:'long',mode:'count',target:100,milestones:[50],horizon:'quarter',priority:'Vừa',difficulty:3}},morning);
  const id=g.state.tasks[0].id;
  g.send({type:'complete',id,amount:50},night);
  const ms=g.state.grants['milestone:'+id+':50'];
  assert.equal(ms.type,'milestone');
  assert.equal(ms.hour,21);
  // Bật noHours rồi chạm mốc sau: mốc cũ vẫn phải giữ nguyên hour === 21
  g.send({type:'hours-toggle'},night);
  g.send({type:'complete',id,amount:50},new Date(2026,11,10,22,15));
  assert.equal(g.state.grants['milestone:'+id+':50'].hour,21);
  assert.equal(g.state.grants['milestone:'+id+':100'].hour,undefined);
});

test('phiên focus kết thúc 23:50 xác nhận 00:05 hôm sau ghi hour === 23',()=>{
  const start=new Date(2026,11,10,23,25);
  const end=new Date(2026,11,10,23,50);
  const confirmAt=new Date(2026,11,11,0,5);
  const g=createTraveler(start);
  g.send({type:'focusStart',minutes:25,client:'tab1'},start);
  const timerId=g.state.timer.id;
  g.send({type:'tick',id:timerId,client:'tab1'},end);
  g.send({type:'focusConfirm',id:timerId,extra:25},confirmAt);
  const grant=g.state.grants['focus:'+timerId];
  assert.equal(grant.type,'focus');
  assert.equal(grant.day,'2026-12-10');
  assert.equal(grant.hour,23);
});

test('grant tạo với day khác hôm nay (ghi bù / settleRoutes từ ngày cũ / dayDate) không có hour',()=>{
  const day1=new Date(2026,11,8,10,0);
  const day2=new Date(2026,11,9,18,30);
  const g=createTraveler(day1);
  // Tạo mục tiêu dài hạn và 2 nhiệm vụ hằng ngày đóng góp vào nó ở ngày 1, sau đó ghi nhận và hoàn tác một dòng ở ngày 2
  g.send({type:'add',data:{title:'Luyện viết',field:'Học tập',period:'weekly',mode:'count',target:2,priority:'Vừa',difficulty:2}},day1);
  const weeklyId=g.state.tasks[0].id;
  g.send({type:'complete',id:weeklyId,amount:1},day1);
  g.send({type:'complete',id:weeklyId,amount:1},day1);
  const weeklyKey=Object.keys(g.state.grants).find(k=>k.startsWith(weeklyId+':'));
  assert.equal(g.state.grants[weeklyKey].day,'2026-12-08');
  assert.equal(g.state.grants[weeklyKey].hour,10);
  // Xoá grant tuần cũ rồi gọi undoWork trên 1 phần tử dư ở ngày hôm sau:
  // Nếu settleRoutes/settleWeek tạo lại grant với dayDate('2026-12-08') vào ngày 2026-12-09 (day !== today(d)), không được gán hour!
  const withExtra={
    ...g.state,
    tasks:g.state.tasks.map(t=>t.id===weeklyId?{...t,entries:{'2026-12-07':{value:3,steps:[]}}}:t),
    grants:{}
  };
  const workId=g.state.journeyWork.at(-1).id;
  const settled=apply(withExtra,{type:'undoWork',id:workId},day2).state;
  const recreated=settled.grants[weeklyKey];
  assert.ok(recreated,'Grant tuần được dựng lại qua settleRoutes với ngày cũ');
  assert.equal(recreated.day,'2026-12-08');
  assert.equal(recreated.hour,undefined,'Grant có day khác today(d) không được gán hour');
  // Cũng kiểm tra trường hợp phiên focus liên kết nhiệm vụ đo phút bắt đầu hôm trước, kết thúc hôm sau:
  // advanceFocusTask dùng dayDate(t.linked.day) nên grant task hôm trước không được gán hour 12!
  const lateStart=new Date(2026,11,10,23,45);
  const nextMorning=new Date(2026,11,11,0,10);
  const f=createTraveler(lateStart);
  f.send({type:'add',data:{title:'Đọc tập trung',field:'Học tập',period:'daily',mode:'minutes',target:20,priority:'Vừa',difficulty:1}},lateStart);
  const minTaskId=f.state.tasks[0].id;
  f.send({type:'focusStart',minutes:20,task:minTaskId,client:'tab2'},lateStart);
  const tid=f.state.timer.id;
  f.send({type:'tick',id:tid,client:'tab2'},nextMorning);
  f.send({type:'focusConfirm',id:tid,extra:20},nextMorning);
  assert.equal(f.state.grants[minTaskId+':2026-12-10'].hour,undefined);
  assert.equal(f.state.grants['focus:'+tid].hour,0);
  // Và nếu truyền thẳng dayDate cho ngày cũ (không có hành động mới cùng ngày), grant tạo từ ngày khác không mang hour của hôm nay:
  assert.equal(dayDate('2026-12-08').getHours(),12);
});

test('hours-toggle bật/tắt noHours đúng cho cả task và focus; hours-forget xoá sạch giờ mà giữ nguyên mọi thành quả',()=>{
  const at=new Date(2026,11,10,8,20);
  const g=createTraveler(at);
  g.send({type:'add',data:{title:'Việc 1',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}},at);
  g.send({type:'add',data:{title:'Việc 2',field:'Sức khỏe',period:'daily',priority:'Vừa',difficulty:1}},at);
  g.send({type:'add',data:{title:'Việc 3',field:'Tinh thần',period:'daily',priority:'Vừa',difficulty:1}},at);
  const [t1,t2,t3]=g.state.tasks.map(t=>t.id);

  // Mặc định đang ghi -> Việc 1 có hour === 8
  g.send({type:'complete',id:t1},at);
  assert.equal(g.state.grants[t1+':2026-12-10'].hour,8);

  // Bật noHours -> Việc 2 và focus đều không có hour
  const paused=g.send({type:'hours-toggle'},at);
  assert.equal(g.state.noHours,true);
  assert.ok(paused.message.length>0);
  g.send({type:'complete',id:t2},new Date(2026,11,10,14,10));
  assert.equal(g.state.grants[t2+':2026-12-10'].hour,undefined);

  g.send({type:'focusStart',minutes:10,client:'tab3'},new Date(2026,11,10,14,20));
  const fId=g.state.timer.id;
  g.send({type:'tick',id:fId,client:'tab3'},new Date(2026,11,10,14,30));
  g.send({type:'focusConfirm',id:fId,extra:10},new Date(2026,11,10,14,30));
  assert.equal(g.state.grants['focus:'+fId].hour,undefined);

  // Tắt noHours -> Việc 3 lại có hour === 19
  const resumed=g.send({type:'hours-toggle'},new Date(2026,11,10,19,0));
  assert.equal(g.state.noHours,false);
  assert.ok(resumed.message.length>0);
  g.send({type:'complete',id:t3},new Date(2026,11,10,19,5));
  assert.equal(g.state.grants[t3+':2026-12-10'].hour,19);

  const beforeChar=character(g.state);
  const beforeLamps=lampCount(g.state);
  const forgot=g.send({type:'hours-forget'},new Date(2026,11,10,20,0));
  assert.ok(forgot.message.length>0);
  assert.equal(Object.values(g.state.grants).some(item=>item.hour!==undefined),false);
  assert.deepEqual(character(g.state),beforeChar,'EXP, linh thạch, linh lực và thuộc tính không đổi');
  assert.equal(lampCount(g.state),beforeLamps,'Số đèn Ngọn Đèn không đổi');
});

test('bản lưu cũ không có hour/noHours vẫn tải được; bản có hour hợp lệ qua xuất → nhập; từ chối dữ liệu hour/noHours sai',()=>{
  const at=new Date(2026,11,10,7,15);
  const g=createTraveler(at);
  g.send({type:'add',data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}},at);
  const id=g.state.tasks[0].id;
  g.send({type:'complete',id},at);

  // Bản lưu cũ không có hour và không có noHours
  const legacy=structuredClone(g.state);
  delete legacy.grants[id+':2026-12-10'].hour;
  delete legacy.noHours;
  const loadedLegacy=decode(JSON.stringify(legacy));
  assert.equal(loadedLegacy.version,2);
  assert.equal(loadedLegacy.noHours,undefined);
  assert.equal(loadedLegacy.grants[id+':2026-12-10'].hour,undefined);

  // Bản có hour hợp lệ qua xuất → nhập (restore)
  const store=new Map([[SAVE_KEY,JSON.stringify(legacy)]]);
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const exported=JSON.stringify(g.state);
  const imported=restore(storage,exported);
  assert.equal(imported.version,2);
  assert.equal(imported.grants[id+':2026-12-10'].hour,7);

  // Các trường hợp bắt buộc từ chối
  const bad24=structuredClone(g.state);
  bad24.grants[id+':2026-12-10'].hour=24;
  assert.throws(()=>decode(JSON.stringify(bad24)),/không hợp lệ/);

  const badNeg=structuredClone(g.state);
  badNeg.grants[id+':2026-12-10'].hour=-1;
  assert.throws(()=>decode(JSON.stringify(badNeg)),/không hợp lệ/);

  const badFloat=structuredClone(g.state);
  badFloat.grants[id+':2026-12-10'].hour=3.5;
  assert.throws(()=>decode(JSON.stringify(badFloat)),/không hợp lệ/);

  const badBattle=structuredClone(g.state);
  badBattle.grants['battle:0']={type:'battle',day:'2026-12-10',xp:40,stone:10,spirit:0,loot:'blade',hour:12};
  assert.throws(()=>decode(JSON.stringify(badBattle)),/không hợp lệ/);

  const badNoHours=structuredClone(g.state);
  badNoHours.noHours='true';
  assert.throws(()=>decode(JSON.stringify(badNoHours)),/không hợp lệ/);
});

test('giao diện Cài đặt hiển thị đúng nguyên văn dòng Giờ hoàn thành và ẩn nút xoá khi N === 0',()=>{
  const at=new Date(2026,11,10,7,15);
  const g=createTraveler(at);
  const html0=views.settings(g.state);
  assert.ok(html0.includes('Giờ hoàn thành · Trò chơi ghi lại giờ (không ghi phút) mỗi khi bạn xong một việc, chỉ lưu trên máy này, để sau này Thiên Cơ đọc được nhịp ngày của bạn. Đã ghi 0 lần.'));
  assert.match(html0,/Tạm dừng ghi giờ/);
  assert.doesNotMatch(html0,/data-action="hours-forget"/);

  g.send({type:'add',data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}},at);
  g.send({type:'complete',id:g.state.tasks[0].id},at);
  const html1=views.settings(g.state);
  assert.ok(html1.includes('Đã ghi 1 lần.'));
  assert.match(html1,/data-action="hours-forget"[^>]*>Xoá giờ đã ghi/);

  g.send({type:'hours-toggle'},at);
  const htmlPaused=views.settings(g.state);
  assert.ok(htmlPaused.includes('Giờ hoàn thành · Đang tạm dừng ghi. Đã ghi 1 lần.'));
  assert.match(htmlPaused,/Ghi giờ trở lại/);
  assert.match(htmlPaused,/data-action="hours-forget"/);
});
