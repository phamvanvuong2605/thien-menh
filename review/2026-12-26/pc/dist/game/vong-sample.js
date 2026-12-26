// A local, fictional first run. Build in memory before writing anything.
import {apply,fresh} from './engine.js';
import {avatars} from './content.js';
import {captureTask} from './tu-than-planning.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {shiftDay,today} from './tasks.js';
export function openingSample(now=new Date()){
  const day=shiftDay(today(now),1);
  let state=apply(fresh(),{type:'create',name:'Lữ khách · lịch mẫu',avatar:avatars[0]},now).state;
  state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
  const recovery=shiftDay(day,1);
  const focusDay=shiftDay(recovery,1);
  const rows=[
    ['Trả lời thư đang chờ',15,'Cao','sample-letter'],
    ['Chốt phương án cho bản trình bày',60,'Cao','sample-proposal'],
    ['Cuộc hẹn đã xác nhận',15,'Vừa','sample-appointment'],
    ['Rà bản trình bày trước khi gửi',60,'Cao','sample-recovery-review',recovery],
    ['Gọi để thống nhất nội dung',30,'Vừa','sample-recovery-call',recovery],
    ['Cuộc hẹn với nhóm',30,'Vừa','sample-recovery-appointment',recovery],
    ['Rà hồ sơ trước khi gửi',60,'Cao','sample-choice-main',focusDay,'17:00'],
    ['Soạn thư tổng hợp',30,'Vừa','sample-choice-mover',focusDay],
    ['Gọi xác nhận với nhóm',30,'Vừa','sample-choice-fixed',focusDay]
  ];
  for(const [title,minutes,priority,id,start=day,dueTime] of rows)
    state=apply(state,{type:'add',data:captureTask(title,{minutes,priority,start,...(dueTime?{due:start,dueTime}:{})},now)},now,()=>id).state;
  const commit=(a,on=day)=>{
    state=apply(state,{...a,day:on,stamp:snapshotPlan(state,on,now).stamp},now).state;
  };
  commit({type:'cm-windows',windows:[{start:480,end:555}]});
  commit({type:'cm-block',id:'sample-appointment',start:540,end:555});
  commit({type:'cm-windows',windows:[{start:660,end:675},{start:840,end:1020}]},recovery);
  commit({type:'cm-block',id:'sample-recovery-review',start:840,end:900},recovery);
  commit({type:'cm-block',id:'sample-recovery-call',start:900,end:930},recovery);
  commit({type:'cm-block',id:'sample-recovery-appointment',start:990,end:1020},recovery);
  commit({type:'cm-windows',windows:[{start:780,end:810},{start:900,end:960},{start:975,end:1005}]},focusDay);
  commit({type:'cm-block',id:'sample-choice-mover',start:930,end:960},focusDay);
  commit({type:'cm-block',id:'sample-choice-fixed',start:975,end:1005},focusDay);
  return {state,day,focusDay};
}
