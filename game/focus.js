import {totals} from './economy.js';
import {activeMethod,methodTuvi} from './dao-state.js';
import {daoMethods} from './dao-content.js';
import {advanceFocusTask} from './journey.js';
import {available,current,cycle,dayDate,modeOf,progressOf,safeId,today} from './tasks.js';

export const CHECKPOINT_MS=5000;
export const MAX_GAP_MS=75000;
const MINUTE=60000;
export const focusPlan=s=>s.focusPlan??{mode:'pomodoro',rest:5};
export const focusRunning=t=>t?.status==='running';
const limit=t=>(t.phase==='focus'&&t.mode==='continuous'?120:t.duration)*MINUTE;
const modes=['pomodoro','continuous'];
const minutes=(n,max)=>Number.isInteger(n)&&n>=1&&n<=max;
export const focusActions=new Set(['focusStart','rest','tick','focusPause','focusResume','focusContinue','focusEnd','focusRecover','focusTake','focusConfirm','focusCancel','focusRestAdjust']);

export function checkedMilliseconds(t,now){
  if(!t?.status)return 0;
  if(!focusRunning(t))return t.elapsed;
  const known=t.phase==='rest'?t.end:Math.min(t.end,t.at+MAX_GAP_MS);
  return Math.min(limit(t),t.elapsed+Math.max(0,Math.min(now,known)-t.at));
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
const anchor=(t,now)=>{t.at=now;t.end=now+limit(t)-t.elapsed;};
function checkpoint(t,now){
  // Đồng hồ máy bị chỉnh lùi: phần đã ghi vẫn đúng, chỉ neo lại mốc. Không cộng thêm phút nào nên không cần hỏi.
  if(now<t.at)return anchor(t,now);
  if(t.phase==='rest'){
    // Nghỉ là rời máy. Máy ngủ hay thẻ bị đóng thì thời gian nghỉ vẫn trôi, không có gì để xác nhận.
    t.elapsed=Math.min(limit(t),t.elapsed+now-t.at);
    return anchor(t,now);
  }
  if(now-t.at>MAX_GAP_MS)return review(t,Math.min(t.end,now),Math.max(0,Math.min(t.end,now)-t.at));
  t.elapsed=checkedMilliseconds(t,now);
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
  let linked=null;
  if(phase==='focus'&&action.task){
    const task=s.tasks.find(row=>row.id===action.task);
    if(!canLinkFocus(s,task,d))throw Error('Nhiệm vụ đã xong hoặc ngoài lịch hôm nay.');
    linked={id:task.id,title:task.title,day:today(d),cycle:cycle(task,d),minutes:modeOf(task)==='minutes'};
  }
  const t={id:id(),phase,duration,mode,elapsed:0,linked};
  if(phase==='focus'&&activeMethod(s))t.method=activeMethod(s);
  resume(t,d.getTime(),action.client);
  s.timer=t;
  s.focusPlan={mode:phase==='rest'?p.mode:mode,rest};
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
  const seconds=Math.floor((t.elapsed+extra*MINUTE)/1000);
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
  const freeMinutes=whole-applied;
  const reward=focusReward(s,freeMinutes,day);
  const priorTuvi=t.method==='guide'?methodTuvi(s):0;
  s.seconds+=seconds;
  s.grants[id]={type:'focus',day,...(s.noHours?{}:{hour:finished.getHours()}),seconds,minutes:whole,freeMinutes,applied,extra,
    ...(t.method?{method:t.method}:{}),
    mode:t.mode,stone:0,...reward,linkedXp:next.xp-before.xp,linkedSpirit:next.spirit-before.spirit,linkedStone:next.stone-before.stone,
    // Thưởng thuộc ngày khép phiên, còn phút làm thuộc về lượt việc đã bắt đầu.
    ...(t.linked&&t.linked.day!==day?{taskDay:t.linked.day}:{}),
    ...(t.linked?{task:t.linked.id,taskTitle:t.linked.title,timeTask:t.linked.minutes}:{})};
  s.timer=null;
  const extraTuvi=t.method==='guide'?methodTuvi(s)-priorTuvi:0;
  return 'Đã ghi phiên Bế quan · '+whole+' phút'+(applied?' · +'+applied+' phút vào nhiệm vụ':'')+
    ' · +'+(reward.xp+next.xp-before.xp)+' EXP · +'+(reward.spirit+next.spirit-before.spirit)+' linh lực'+
    (extraTuvi?' · +'+extraTuvi+' tu vi từ '+daoMethods.guide.name:'')+'.';
}

export function applyFocus(s,action,d,id){
  const now=d.getTime();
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
  switch(action.type){
    case 'tick':{
      if(!focusRunning(t))return null;
      const gap=now-t.at;
      const over=t.phase==='rest'&&now>=t.end;
      // Tab không giữ đồng hồ chỉ lên tiếng khi tab kia đã im quá lâu. Mốc "ở tương lai" là tab kia vừa ghi xong, không phải gián đoạn.
      if(t.owner!==action.client&&gap<=MAX_GAP_MS&&!over)return null;
      if(gap>=0&&gap<CHECKPOINT_MS&&now<t.end)return null;
      checkpoint(t,now);
      if(t.phase==='rest'&&t.elapsed>=limit(t)){s.timer=null;return 'Kỳ nghỉ đã kết thúc.';}
      if(!focusRunning(t))return 'Phiên đang chờ bạn xác nhận thời gian.';
      return '';
    }
    case 'focusRecover':
      if(!focusRunning(t)||t.owner===action.client)return null;
      if(t.phase==='rest'){t.owner='';t.status='paused';}
      else review(t,Math.min(t.end,now),Math.max(0,Math.min(t.end,now)-t.at));
      return 'Đã mở phiên để xem lại thời gian.';
    // Tab kia còn sống thì thời gian là chắc chắn: nhận luôn đồng hồ, không bắt người chơi xác nhận lại.
    case 'focusTake':
      if(!focusRunning(t)||t.owner===action.client)return null;
      validateClient(action.client);
      checkpoint(t,now);
      if(!focusRunning(t))return 'Phiên đang chờ bạn xác nhận thời gian.';
      t.owner=action.client;
      return 'Đồng hồ đã chuyển sang tab này.';
    case 'focusPause':
    case 'focusEnd':{
      if(focusRunning(t)){
        if(t.owner!==action.client&&t.phase==='focus')throw Error('Hãy xem lại phiên đang chạy ở tab khác trước.');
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
    case 'focusContinue':
      if(t.phase!=='focus')return null;
      if(focusRunning(t)&&t.owner!==action.client)throw Error('Hãy xem lại phiên đang chạy ở tab khác trước.');
      if(focusRunning(t))checkpoint(t,now);
      if(t.uncertain>=MINUTE)throw Error('Có khoảng thời gian máy không chắc bạn đang làm. Hãy xem lại phiên trước.');
      if(t.elapsed>=120*MINUTE)throw Error('Phiên đã đạt giới hạn 120 phút. Hãy xác nhận thời gian.');
      t.mode='continuous';
      t.duration=120;
      delete t.finished;
      resume(t,now,action.client);
      return 'Đã nối tiếp phiên tập trung.';
    case 'focusConfirm':return confirm(s,t,action);
    case 'focusCancel':
      s.timer=null;
      return 'Đã bỏ phiên chưa ghi nhận. Thành quả trước đó vẫn được giữ.';
    case 'focusRestAdjust':{
      const rest=Number(action.minutes);
      if(!minutes(rest,30))throw Error('Chọn thời gian nghỉ 1–30 phút.');
      if(t.phase==='rest'&&focusRunning(t)){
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

export function suggestedFocus(s,task,d,seconds=0){
  if(!task)return 25;
  if(modeOf(task)==='minutes')return Math.max(1,Math.min(25,task.target-progressOf(s,task,d)));
  const estimate=task.minutes-(task.period==='daily'?Math.floor(seconds/60):0);
  return estimate>0?Math.min(25,estimate):25;
}

// Group by stable task ID and the local finish day recorded on the grant.
// Elapsed time is evidence of effort, never proof of completion.
export function focusThreads(s,d=new Date()){
  const day=today(d), totals=new Map(), once=new Set(s.tasks.filter(t=>t.period==='once').map(t=>t.id));
  for(const g of Object.values(s.grants)){
    if(g.type!=='focus'||!g.task||(once.has(g.task)?g.day:g.taskDay??g.day)!==day)continue;
    const row=totals.get(g.task)??{seconds:0,count:0};
    row.seconds+=g.seconds??g.minutes*60;
    row.count++;
    totals.set(g.task,row);
  }
  const rows=[];
  for(const task of s.tasks){
    const effort=totals.get(task.id);
    if(!effort||!canLinkFocus(s,task,d))continue;
    const mode=modeOf(task);
    const remaining=mode==='minutes'?task.target-progressOf(s,task,d):null;
    rows.push({...effort,task,day,mode,remaining,minutes:suggestedFocus(s,task,d,effort.seconds)});
  }
  return rows;
}
