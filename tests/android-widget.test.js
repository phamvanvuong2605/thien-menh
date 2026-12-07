import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {ANDROID_FOCUS_CLIENT,timerDisplay} from '../game/focus.js';
import {decode} from '../game/storage.js';
import {today} from '../game/tasks.js';
import {widgetSnapshot,widgetStart} from '../game/widget-state.js';

const evening=new Date(2026,11,8,23,58,30);
const after=seconds=>new Date(evening.getTime()+1000*seconds);
const transaction=(state,action,time=evening,id='session')=>
  apply(state,{client:ANDROID_FOCUS_CLIENT,...action},time,()=>id).state;
const profile=()=>transaction(fresh(),{type:'create',name:'Lữ khách',avatar:'Thanh Vân'});
const task=(state,id,data)=>transaction(state,{type:'add',data:{
  field:'Học tập',priority:'Vừa',difficulty:1,period:'once',...data
}},evening,id);

test('widget chọn việc thật theo lịch, ưu tiên và hạn, rồi loại đề nghị cũ',()=>{
  let state=task(profile(),'later',{title:'Đọc tài liệu',priority:'Cao',due:'2026-12-10',minutes:240});
  state=task(state,'first',{title:'Viết dàn ý',priority:'Cao',due:'2026-12-08',minutes:2});
  state=task(state,'future',{title:'Việc chưa đến lịch',priority:'Cao',start:'2026-12-09'});
  const day=today(evening);
  const route={day,task:'first'};
  assert.equal(widgetSnapshot(state,evening).days[day].title,'Viết dàn ý');
  assert.equal(widgetStart(state,route,evening).minutes,2);
  assert.equal(widgetStart(state,route,after(100)),null);
  state=transaction(state,{type:'complete',id:'first'});
  const info=widgetSnapshot(state,evening).days[day];
  assert.equal(info.done,1);
  assert.equal(info.task,'later');
  assert.equal(info.minutes,120);
  assert.equal(widgetStart(state,route,evening),null);
});

test('phiên Android tính theo hạn qua ngủ nền, tải lại và 0 giờ, rồi chỉ thưởng một lần',()=>{
  let state=task(profile(),'read',{title:'Đọc sách',mode:'minutes',target:2,minutes:2});
  const date=today(evening),tomorrow=today(after(100));
  const route={day:date,task:'read'};
  state=transaction(state,widgetStart(state,route,evening));
  const started=state.timer;
  assert.equal(widgetStart(state,route,evening),null);
  assert.equal(widgetSnapshot(state,evening).timer.title,'Đọc sách');
  assert.equal(timerDisplay(started,after(100).getTime(),ANDROID_FOCUS_CLIENT),20);
  state=decode(JSON.stringify(state));
  assert.equal(state.timer.id,started.id);
  assert.equal(state.timer.end,started.end);
  state=transaction(state,{type:'tick',id:started.id},after(100));
  assert.equal(state.timer.status,'running');
  state=transaction(state,{type:'tick',id:started.id},after(600));
  assert.equal(state.timer.status,'review');
  assert.equal(state.timer.elapsed,120000);
  assert.equal(state.timer.uncertain,0);
  assert.equal(state.timer.finished,started.end);
  assert.equal(state.seconds,0);
  state=transaction(state,{type:'focusConfirm',id:started.id},after(602));
  assert.equal(transaction(state,{type:'focusConfirm',id:started.id},after(603)),state);
  assert.equal(state.grants['focus:session'].applied,2);
  assert.equal(state.grants['focus:session'].day,tomorrow);
  assert.equal(state.grants['read:all'].day,date);
  assert.equal(state.seconds,120);
  const snapshot=widgetSnapshot(state,after(603));
  assert.equal(snapshot.timer,null);
  assert.equal(snapshot.days[date].done,1);
  assert.equal(snapshot.days[tomorrow].focus,2);
  assert.equal(snapshot.days[tomorrow].task,'');
});

test('phiên Android tạm dừng sau khi khóa, bỏ qua thời gian nghỉ và giữ mốc khi tiếp tục',()=>{
  let state=transaction(profile(),{type:'focusStart',minutes:10,mode:'continuous'});
  state=transaction(state,{type:'focusPause',id:'session'},after(130));
  assert.equal(state.timer.elapsed,130000);
  assert.equal(timerDisplay(state.timer,after(300).getTime(),ANDROID_FOCUS_CLIENT),130);
  state=transaction(state,{type:'focusResume',id:'session'},after(300));
  assert.equal(timerDisplay(state.timer,after(400).getTime(),ANDROID_FOCUS_CLIENT),230);
  state=transaction(state,{type:'focusEnd',id:'session'},after(410));
  assert.equal(state.timer.elapsed,240000);
  assert.equal(state.timer.uncertain,0);
});
