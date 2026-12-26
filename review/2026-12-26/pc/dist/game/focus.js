import {canStartCommitment} from './today-work-desk.js';
import {accrueCivil,confirmedCivil,startCivil} from './focus-civil.js';
import {visitedFocusOrigin} from './focus-save.js';
import {handoffCue} from './van-dao-cue.js';
import {sessionDetails} from './tu-than-time.js';
import {totals} from './economy.js';
import {activeMethod,methodTuvi} from './dao-state.js';
import {daoMethods} from './dao-content.js';
import {advanceFocusTask} from './journey.js';
import {available,current,cycle,dayDate,modeOf,safeId,today} from './tasks.js';

export const CHECKPOINT_MS=5000;
export const MAX_GAP_MS=75000;
const MINUTE=60000;
export const focusPlan=s=>s.focusPlan??{mode:'pomodoro',rest:5};
export const focusRunning=t=>t?.status==='running';
const limit=t=>(t.phase==='focus'&&t.mode==='continuous'?120:t.duration)*MINUTE;
const modes=['pomodoro','continuous'];
const minutes=(n,max)=>Number.isInteger(n)&&n>=1&&n<=max;
export const focusActions=new Set(['focusStart','rest','tick','focusPause','focusResume','focusEnd','focusRecover','focusConfirm','focusCancel','focusRestAdjust','focusForgetNext']);

export function checkedMilliseconds(t,now){
  if(!t?.status)return 0;
  if(!focusRunning(t))return t.elapsed;
  // Rest is a wall-clock countdown, not a claim of time spent working.
  const cap=t.phase==='rest'?t.end:Math.min(t.end,t.at+MAX_GAP_MS);
  return Math.min(limit(t),t.elapsed+Math.max(0,Math.min(now,cap)-t.at));
}
export function timerDisplay(t,now){
  if(!t?.status)return 0;
  const count=checkedMilliseconds(t,now);
  return t.mode==='continuous'&&t.phase==='focus'||t.status==='review'?
    Math.floor(count/1000):Math.ceil(Math.max(0,limit(t)-count)/1000);
}
export function canLinkFocus(s,task,d){
  return Boolean(task&&available(task,d,s)&&!current(s,task,d));
}
const validateClient=client=>{if(!safeId(client))throw Error('Tab hiện tại chưa sẵn sàng. Hãy mở lại đồng hồ.');};
function resume(t,now,client){
  validateClient(client);
  t.at=now;
  t.end=now+limit(t)-t.elapsed;
  t.owner=client;
  t.status='running';
  t.uncertain=0;
}
function review(t,now,uncertain=0){
  t.status='review';
  t.uncertain=uncertain;
  t.finished=Math.max(1,now);
  t.owner='';
}
function migrateOldTimer(t,now){
  const elapsed=Math.min(t.duration*MINUTE,Math.max(0,now-t.end+t.duration*MINUTE));
  return {...t,mode:'pomodoro',status:'review',at:Math.max(1,t.end-t.duration*MINUTE),
    elapsed:0,uncertain:elapsed,owner:'',finished:now,linked:null};
}
function checkpoint(t,now){
  if(now<t.at||t.phase==='focus'&&now-t.at>MAX_GAP_MS){
    const possible=Math.max(0,Math.min(t.end,now)-t.at);
    if(t.phase==='rest'){
      t.status='paused';t.owner='';
    }else review(t,Math.min(t.end,now),possible);
    return;
  }
  const elapsed=checkedMilliseconds(t,now);
  accrueCivil(t,elapsed-t.elapsed);
  t.elapsed=elapsed;
  t.at=now;
  if(t.elapsed>=limit(t)&&t.phase==='focus')review(t,now);
}
function start(s,action,d,id,phase){
  const duration=Number(action.minutes),p=focusPlan(s),mode=phase==='rest'?'pomodoro':(action.mode??p.mode);
  const rest=Number(phase==='rest'?action.minutes:action.rest??p.rest);
  if(s.timer||!minutes(duration,phase==='rest'?30:120)||!modes.includes(mode)||!minutes(rest,30)){
    throw Error('Chọn thời lượng tập trung 1–120 phút và thời gian nghỉ 1–30 phút. Mỗi lần chỉ mở một phiên.');
  }
  validateClient(action.client);
  if(action.commitment!==undefined&&
     (phase!=='focus'||!canStartCommitment(s,action.task,action.commitment,d,
       action.fromDeskCue===true?{startedOnly:true,onceOnly:true}:{})))
    throw Error('Khung hoặc công việc không còn phù hợp. Mở lại Quỹ giờ để chọn lại.');
  let linked=null;
  if(phase==='focus'&&action.task){
    const task=s.tasks.find(row=>row.id===action.task);
    if(!canLinkFocus(s,task,d))throw Error('Nhiệm vụ đã xong hoặc ngoài lịch hôm nay.');
    linked={id:task.id,title:task.title,day:today(d),cycle:cycle(task,d),minutes:modeOf(task)==='minutes'};
  }
  const t={id:id(),phase,duration,mode,elapsed:0,linked};
  if(phase==='focus')t.workDays=startCivil();
  if(phase==='focus'&&action.origin===s.retreat?.place&&visitedFocusOrigin(s,action.origin))t.origin=action.origin;
  if(phase==='focus'&&activeMethod(s))t.method=activeMethod(s);
  resume(t,d.getTime(),action.client);
  s.timer=t;
  if(action.commitment===undefined)s.focusPlan={mode:phase==='rest'?p.mode:mode,rest};
  return phase==='focus'?'Đã bắt đầu phiên Bế quan.':'Đã bắt đầu kỳ nghỉ.';
}

function cumulative(minutes){
  const bounded=Math.min(120,minutes);
  return {
    xp:Math.floor(Math.min(25,bounded)+Math.min(35,Math.max(0,bounded-25))*.5+Math.max(0,bounded-60)*.2),
    spirit:Math.floor(Math.min(60,bounded)/5+Math.max(0,bounded-60)/15)
  };
}
export function focusReward(s,freeMinutes,day){
  const prior=Object.values(s.grants).filter(g=>g.type==='focus'&&g.day===day);
  const used=prior.reduce((sum,g)=>sum+(g.freeMinutes??g.minutes??g.xp),0);
  const before=cumulative(used),after=cumulative(used+freeMinutes);
  return {
    xp:Math.min(after.xp-before.xp,Math.max(0,54-prior.reduce((n,g)=>n+g.xp,0))),
    spirit:Math.min(after.spirit-before.spirit,Math.max(0,16-prior.reduce((n,g)=>n+g.spirit,0)))
  };
}
function confirm(s,t,action){
  if(t.phase!=='focus'||t.status!=='review')throw Error('Hãy kết thúc phiên trước khi xác nhận.');
  const extra=Number(action.extra??0);
  if(!Number.isInteger(extra)||extra<0||extra>Math.floor(t.uncertain/MINUTE))throw Error('Số phút xác nhận vượt khoảng thời gian đang chờ.');
  const detail=sessionDetails(t,action);
  const extraSec=Number(action.extraSec??0);
  if(!Number.isSafeInteger(extraSec)||extraSec<0||extraSec>59||extra*MINUTE+extraSec*1000>t.uncertain)
    throw Error('Số phút và giây bổ sung vượt thời gian gián đoạn.');
  if(extraSec)detail.extraSec=extraSec;
  const seconds=Math.floor((t.elapsed+(extra-(detail.cut??0))*MINUTE)/1000)+extraSec;
  if(!seconds)throw Error('Phiên chưa có thời gian để ghi. Bạn có thể tiếp tục hoặc bỏ phiên.');
  const id='focus:'+t.id;
  if(s.grants[id]){s.timer=null;return '';}
  const whole=Math.floor(seconds/60);
  const before=totals(s);
  let applied=0;
  if(t.linked?.minutes)applied=advanceFocusTask(s,t.linked,whole,dayDate(t.linked.day),t.id);
  const next=totals(s);
  const finished=new Date(t.finished);
  const day=today(finished);
  const civil=confirmedCivil(t,seconds,day,{extra,extraSec,cut:detail.cut});
  const freeMinutes=whole-applied;
  const reward=focusReward(s,freeMinutes,day);
  const priorTuvi=t.method==='guide'?methodTuvi(s):0;
  s.seconds+=seconds;
  s.grants[id]={type:'focus',...detail,day,...(s.noHours?{}:{hour:finished.getHours()}),seconds,minutes:whole,freeMinutes,applied,extra,
    ...(t.method?{method:t.method}:{}),...(civil?{civil}:{}),
    mode:t.mode,stone:0,...reward,linkedXp:next.xp-before.xp,linkedSpirit:next.spirit-before.spirit,linkedStone:next.stone-before.stone,
    ...(t.linked?{task:t.linked.id,linkedDay:t.linked.day,taskTitle:t.linked.title,timeTask:t.linked.minutes}:{})};
  handoffCue(s,t,detail);
  s.timer=null;
  const extraTuvi=t.method==='guide'?methodTuvi(s)-priorTuvi:0;
  return 'Đã ghi phiên Bế quan · '+(whole?whole+' phút':'')+(seconds%60?(whole?' ':'')+(seconds%60)+' giây':'')+(applied?' · +'+applied+' phút vào nhiệm vụ':'')+
    ' · +'+(reward.xp+next.xp-before.xp)+' EXP · +'+(reward.spirit+next.spirit-before.spirit)+' linh lực'+
    (extraTuvi?' · +'+extraTuvi+' tu vi từ '+daoMethods.guide.name:'')+'.';
}

export function applyFocus(s,action,d,id){
  const now=d.getTime();
  if(action.type==='focusForgetNext'){
    const g=s.grants[action.id];
    if(g?.type!=='focus'||!g.next)return null;
    delete g.next;
    return 'Đã xóa chỗ dừng, thời gian và tiến độ không đổi.';
  }
  if(action.type==='focusStart'||action.type==='rest')return start(s,action,d,id,action.type==='rest'?'rest':'focus');
  let t=s.timer;
  if(!t||action.id!==t.id)return null;
  if(!t.status){
    if(t.phase==='rest'){
      const elapsed=Math.max(0,now-t.end+t.duration*MINUTE);
      if(elapsed>=t.duration*MINUTE){s.timer=null;return 'Kỳ nghỉ đã kết thúc.';}
      s.timer={...t,status:'paused',mode:'pomodoro',elapsed,at:now,owner:'',uncertain:0,linked:null};
      return 'Đã khôi phục kỳ nghỉ đang tạm dừng.';
    }
    t=s.timer=migrateOldTimer(t,now);
    if(action.type==='tick'||action.type==='focusRecover')return 'Phiên cũ đang chờ xác nhận.';
  }
  // Any tab can close a naturally expired rest. This neither claims focus
  // time nor starts a new session; a deliberately paused rest is excluded.
  if(t.phase==='rest'&&focusRunning(t)&&now>=t.end){
    s.timer=null;
    return 'Kỳ nghỉ đã kết thúc.';
  }
  switch(action.type){
    case 'tick':{
      if(!focusRunning(t))return null;
      const gap=now-t.at;
      if(gap>=0&&gap<=MAX_GAP_MS&&(t.owner!==action.client||gap<CHECKPOINT_MS&&now<t.end))return null;
      checkpoint(t,now);
      if(!focusRunning(t))return t.phase==='rest'?'Kỳ nghỉ đã tạm dừng.':'Phiên đang chờ bạn xác nhận thời gian.';
      return '';
    }
    case 'focusRecover':
      if(!focusRunning(t)||t.owner===action.client)return null;
      if(t.phase==='rest'){
        checkpoint(t,now);
        t.owner='';t.status='paused';
        return 'Kỳ nghỉ đã tạm dừng. Có thể tiếp tục từ thời gian còn lại.';
      }
      review(t,Math.min(t.end,now),Math.max(0,Math.min(t.end,now)-t.at));
      return 'Đã mở phiên để xem lại thời gian.';
    case 'focusPause':
    case 'focusEnd':{
      if(focusRunning(t)){
        if(t.owner!==action.client)throw Error('Hãy xem lại phiên đang chạy ở tab khác trước.');
        checkpoint(t,now);
      }
      if(t.phase==='rest'&&(action.type==='focusEnd'||t.elapsed>=limit(t))){s.timer=null;return 'Đã kết thúc kỳ nghỉ.';}
      if(t.status==='review')return 'Phiên đang chờ xác nhận.';
      if(action.type==='focusPause'){t.status='paused';t.owner='';return 'Đã tạm dừng đồng hồ.';}
      review(t,now);
      return 'Xác nhận phần thời gian vừa tập trung.';
    }
    case 'focusResume':
      if(focusRunning(t))return null;
      if(t.elapsed>=limit(t))throw Error('Phiên đã tới mốc. Hãy xác nhận hoặc bỏ phiên.');
      resume(t,now,action.client);
      delete t.finished;
      return 'Tiếp tục từ thời gian đã lưu.';
    case 'focusConfirm':return confirm(s,t,action);
    case 'focusCancel':
      s.timer=null;
      return 'Đã bỏ phiên chưa ghi nhận. Thành quả trước đó vẫn được giữ.';
    case 'focusRestAdjust':{
      const rest=Number(action.minutes);
      if(!minutes(rest,30))throw Error('Chọn thời gian nghỉ 1–30 phút.');
      if(t.phase==='rest'&&focusRunning(t)){
        if(action.client!==t.owner)throw Error('Kỳ nghỉ đang chạy ở tab khác.');
        checkpoint(t,now);
      }
      s.focusPlan={...focusPlan(s),rest};
      if(t.phase==='rest'){
        t.duration=rest;
        if(t.elapsed>=limit(t)){s.timer=null;return 'Đã kết thúc kỳ nghỉ.';}
        if(focusRunning(t))resume(t,now,action.client);
      }
      return 'Đã lưu thời gian nghỉ.';
    }
  }
  return null;
}
