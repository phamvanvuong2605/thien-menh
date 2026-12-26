// Thiên Cơ · bounded local choice + practice. Never mutates TT2 tasks, grants,
// activity log, diary, letters, world events, or storage. Root apply() clones.
import {today,validDay,safeId} from './tasks.js';
import {observeThienCo,tcAims,tcContexts} from './thien-co-observe.js';
import {lesson,METHODS} from './thien-co-learning.js';

export const tcActions=new Set(['tc-consult','tc-reject','tc-plan','tc-result',
  'tc-cancel','tc-remove-receipt','tc-pause','tc-resume','tc-detach','tc-forget']);
const methodIds=METHODS.map(m=>m.id);
const paces=['small','normal','solo'];
const results=['met','different','unclear','blocked','skip'];
const text=x=>typeof x==='string'&&x.length<=160&&x.trim().length>0&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(x);
const freshCourse=()=>({plan:null,history:[]});
const fresh=(s)=>({v:1,rev:s.tcEpoch??'',paused:false,permission:null,course:freshCourse()});
const random=()=>crypto.randomUUID();
const exact=(o,keys)=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&
  Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const subset=(a,choices)=>Array.isArray(a)&&a.length<=choices.length&&new Set(a).size===a.length&&a.every(x=>choices.includes(x));
const taskRef=x=>x===null||safeId(x);
const common=x=>methodIds.includes(x.method)&&paces.includes(x.pace)&&validDay(x.day)&&
  Number.isInteger(x.stage)&&x.stage>=0&&x.stage<=3;
const rowKeys=['day','method','stage','pace','result','transfer'];
function validReceipt(x){
  if(exact(x,rowKeys))return true;
  if(!exact(x,[...rowKeys,'receipt'])||x.result==='skip')return false;
  const r=x.receipt;
  return exact(r,['action','criterion','observation'])&&text(r.action)&&text(r.criterion)&&text(r.observation);
}
const validRow=x=>validReceipt(x)&&common(x)&&results.includes(x.result)&&
  (x.transfer===false||x.transfer===true&&x.pace==='solo'&&['met','different'].includes(x.result));

export function validThienCo(s){
  const t=s.tc;
  if(s.tcEpoch!==undefined&&(!s.profile||t!==undefined||!safeId(s.tcEpoch)))return false;
  if(t===undefined)return true;
  if(!s.profile||!exact(t,['v','rev','paused','permission','course'])||t.v!==1||!safeId(t.rev)||typeof t.paused!=='boolean')return false;
  const p=t.permission,c=t.course;
  if(p!==null&&(t.paused||!exact(p,['day','taskId','aim','context','veto'])||!validDay(p.day)||
    !taskRef(p.taskId)||!tcAims.includes(p.aim)||!subset(p.context,tcContexts)||!subset(p.veto,methodIds)||p.veto.length>1||
    p.veto.length&&p.taskId!==null))return false;
  if(!exact(c,['plan','history'])||!Array.isArray(c.history)||c.history.length>12||!c.history.every(validRow))return false;
  const plan=c.plan;
  // Missing task refs are treated as unavailable in the selector. Native edits
  // revoke them immediately. Old backup imports are always detached as well.
  return plan===null||exact(plan,['day','method','stage','pace','taskId','action','criterion'])&&common(plan)&&
    text(plan.action)&&text(plan.criterion)&&taskRef(plan.taskId)&&(plan.taskId===null||plan.taskId===p?.taskId);
}

export function thienCoView(s,d=new Date()){
  const t=s.tc??fresh(s);
  return {rev:t.rev,paused:t.paused,permission:t.permission,course:t.course,...observeThienCo(s,d)};
}

function change(t,id){
  const key=id();
  if(!safeId(key))throw Error('Không tạo được mã phiên Thiên Cơ.');
  t.rev=key===t.rev?random():key;
}
function detach(t){
  t.permission=null;
  if(t.course.plan)t.course.plan.taskId=null;
}
export function detachThienCo(s,taskId,id=random){
  const t=s.tc;
  if(!taskId||t?.permission?.taskId!==taskId)return false;
  detach(t);change(t,id);return true;
}
// An empty state needs an opaque generation guard too: an old blank form
// must not be able to resurrect a scope after a later forget or restore.
export function revokeImportedThienCo(s,id=random,force=false){
  if(!s.tc){
    if(!s.profile||(!force&&s.tcEpoch===undefined))return false;
    const token=fresh(s);change(token,id);s.tcEpoch=token.rev;return true;
  }
  detach(s.tc);change(s.tc,id);return true;
}

export function applyThienCo(s,a,d=new Date(),id=random){
  if(!tcActions.has(a.type))return null;
  const t=s.tc??fresh(s),day=today(d),course=t.course,plan=course.plan;
  if(a.rev!==t.rev)throw Error('Dữ liệu Thiên Cơ đã đổi. Vui lòng mở lại.');
  if(a.type==='tc-forget'){
    if(!s.tc)return null;
    const token={rev:t.rev};change(token,id);s.tcEpoch=token.rev;
    delete s.tc;
    return 'Đã xóa dữ liệu Thiên Cơ trong bản đang chơi. Sổ và tu vi vẫn nguyên.';
  }
  if(t.paused&&!['tc-resume','tc-detach','tc-remove-receipt'].includes(a.type))throw Error('Thiên Cơ đang nghỉ.');
  let message='';
  switch(a.type){
    case 'tc-consult':{
      if(plan)throw Error('Hãy khép hoặc bỏ bài thử đang mở trước khi đổi bối cảnh.');
      if(a.consent!==true||!taskRef(a.taskId)||!tcAims.includes(a.aim)||!subset(a.context,tcContexts))
        throw Error('Hãy xác nhận đúng phạm vi bạn muốn cho phép.');
      if(a.taskId&&!s.tasks.some(x=>x.id===a.taskId))throw Error('Việc đã đổi. Hãy chọn lại.');
      t.permission={day,taskId:a.taskId,aim:a.aim,context:[...a.context],veto:[]};
      message='Đã ghi lựa chọn. Bạn có thể sửa hoặc rút lại.';
      break;
    }
    case 'tc-reject':{
      if(!methodIds.includes(a.method)||observeThienCo(s,d).method!==a.method)throw Error('Lời gợi ý đã đổi. Hãy xem lại.');
      // A refusal is not a new data point about the person. Do not offer a
      // backdoor substitute or secretly consult the same task again.
      t.permission.veto=[a.method];
      t.permission.taskId=null;
      if(plan)plan.taskId=null;
      message='Đã rút gợi ý và ngắt liên kết với Sổ.';
      break;
    }
    case 'tc-plan':{
      if(plan)throw Error('Bạn đã có một bài thử đang mở.');
      if(!methodIds.includes(a.method)||!paces.includes(a.pace)||!text(a.action)||!text(a.criterion))
        throw Error('Điền cả hai ô, mỗi ô tối đa 160 ký tự.');
      if(a.useTask===true&&(!t.permission?.taskId||observeThienCo(s,d).status!=='current'))
        throw Error('Chưa có quyền dùng việc này. Chọn lại hoặc thử riêng.');
      const {stage}=lesson({method:a.method,history:course.history.map(({method,day,pace,stage,result,transfer})=>({method,day,pace,stage,result,transfer})),pace:a.pace,day});
      course.plan={method:a.method,stage,pace:a.pace,day,action:a.action.trim(),criterion:a.criterion.trim(),
        taskId:a.useTask===true?t.permission.taskId:null};
      message='Đã lưu hai dòng ở Thiên Cơ.';
      break;
    }
    case 'tc-result':{
      if(!plan)throw Error('Chưa có bài thử để đối chiếu.');
      const {method,stage,pace}=plan;
      const row={method,stage,pace,day,result:a.result,transfer:a.transfer===undefined?false:a.transfer};
      if(a.keep!==undefined&&typeof a.keep!=='boolean')throw Error('Hãy xác nhận có muốn giữ chữ hay không.');
      if(a.keep===true){
        if(a.result==='skip'||!text(a.observation))throw Error('Ghi điều bạn thấy, tối đa 160 ký tự, hoặc bỏ chọn lưu cả phần chữ.');
        row.receipt={action:plan.action,criterion:plan.criterion,observation:a.observation.trim()};
      }
      if(!validRow(row))throw Error('Chỉ chọn đã tự thử ở việc khác khi kết quả rõ và bạn không xem mẫu.');
      course.history=[...course.history,row].slice(-12);
      course.plan=null;
      message=row.receipt?'Đã lưu kết quả cùng ba dòng chữ.':'Đã lưu kết quả, không giữ phần chữ.';
      break;
    }
    case 'tc-remove-receipt':{
      if(!Number.isInteger(a.index)||!course.history[a.index]?.receipt)throw Error('Không tìm thấy dấu đối chiếu này.');
      delete course.history[a.index].receipt;
      message='Đã xóa ba dòng chữ. Kết quả vẫn còn.';
      break;
    }
    case 'tc-cancel':
      if(!plan)return null;
      course.plan=null;message='Đã bỏ lần thử này. Không ghi kết quả.';break;
    case 'tc-pause':
      t.paused=true;detach(t);message='Thiên Cơ tạm nghỉ. Đã ngừng xem Sổ.';break;
    case 'tc-resume':
      if(!t.paused)return null;
      t.paused=false;message='Bạn có thể tự chọn. Chưa cho phép xem việc nào.';break;
    case 'tc-detach':
      if(!t.permission)return null;
      detach(t);message='Đã xóa lựa chọn và rút quyền xem Sổ. Các lần thử vẫn còn.';break;
  }
  change(t,id);delete s.tcEpoch;s.tc=t;
  if(!validThienCo(s))throw Error('Chưa lưu được lựa chọn Thiên Cơ.');
  return message;
}
