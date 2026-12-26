import {available,modeOf,safeId,shiftDay,today,validDay} from './tasks.js';

// Only one independently consented native task. No stored conclusions,
// journals, task titles, or subjective responses. Closing a review is read-only.
const kinds=new Set(['clarify','connect','practice','organize','custom']);
const token=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const object=x=>x!==null&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;
const shape=(v,keys)=>object(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
export const qmReviewActions=new Set(['qm-review-enroll','qm-review-forget']);
export function qmReviewRevision(s){
  return (s.restoreEpoch??'')+':'+(s.qmReviewEpoch??'');
}
export function withoutQmReview(s){
  if(!object(s)||!Object.hasOwn(s,'qmReview')&&!Object.hasOwn(s,'qmReviewEpoch'))return s;
  const {qmReview,qmReviewEpoch,...safe}=s;
  return safe;
}
export function validQmReview(s){
  if(s.qmReviewEpoch!==undefined&&(!s.profile||!token(s.qmReviewEpoch)||!token(s.restoreEpoch)))return false;
  const r=s.qmReview;
  if(r===undefined)return true;
  return Boolean(s.profile&&token(s.qmReviewEpoch)&&
    shape(r,['v','taskId','kind','enrolledDay','reviewDay','expiresDay'])&&r.v===1&&
    safeId(r.taskId)&&kinds.has(r.kind)&&validDay(r.enrolledDay)&&validDay(r.reviewDay)&&validDay(r.expiresDay)&&
    r.reviewDay===shiftDay(r.enrolledDay,7)&&r.expiresDay===shiftDay(r.enrolledDay,14)&&
    s.tasks.some(t=>t.id===r.taskId&&t.period==='once'&&t.created===r.enrolledDay));
}
function referencesReceipt(s,id){
  return Boolean(s.grants[id+':all']||Object.values(s.grants).some(g=>g.type==='focus'&&g.task===id));
}
function freshFence(s){
  // Must be independent of task ids and caller-provided ids. A tombstone does
  // not identify a person or task, but prevents an old blank card re-enrolling
  // after another tab has revoked its choice.
  s.qmReviewEpoch=crypto.randomUUID().replaceAll('-','');
}
// Schedule and presentation changes leave the same reviewed action intact.
export function qmReviewSubjectChanged(before,after){
  if(!before||!after)return before!==after;
  return before.title!==after.title||(before.description??'')!==(after.description??'')||
    modeOf(before)!==modeOf(after)||before.period!==after.period||before.target!==after.target||
    (before.goal??'')!==(after.goal??'')||JSON.stringify(before.steps??[])!==JSON.stringify(after.steps??[]);
}
export function detachQmReview(s,id){
  if(s.qmReview?.taskId!==id)return false;
  delete s.qmReview;
  freshFence(s);
  return true;
}
export function applyQmReview(s,a,d){
  if(!validQmReview(s)||!token(s.restoreEpoch)||a.rev!==qmReviewRevision(s))throw Error('Lựa chọn đã đổi; hãy mở lại trước khi xác nhận.');
  if(a.type==='qm-review-forget'){
    if(!s.qmReview)return null;
    detachQmReview(s,s.qmReview.taskId);
    return 'Đã bỏ lần xem lại này. Việc vẫn ở trong Sổ.';
  }
  if(s.tc?.paused)throw Error('Thiên Cơ đang tạm nghỉ. Mở lại trước khi bật xem lại.');
  if(a.type!=='qm-review-enroll'||a.consent!==true||!safeId(a.taskId)||!kinds.has(a.kind))
    throw Error('Hãy xác nhận quyền xem lại đúng bước thử này.');
  const day=today(d),reviewDay=shiftDay(day,7),expiresDay=shiftDay(day,14);
  if(!validDay(day)||!validDay(reviewDay)||!validDay(expiresDay))throw Error('Ngày xem lại không hợp lệ.');
  if(s.qmReview&&day<s.qmReview.expiresDay)throw Error('Chỉ giữ một bước thử đang theo dõi. Bạn có thể bỏ lần cũ trước.');
  // A scoped opt-in follows a still-fresh, separately saved native task,
  // never an unrelated goal, re-linked title, or pre-existing evidence.
  const task=s.tasks.find(t=>t.id===a.taskId);
  if(!task||task.period!=='once'||task.created!==day||!available(task,d,s)||referencesReceipt(s,task.id))
    throw Error('Bước vừa ghi không còn sẵn sàng để bật xem lại.');
  freshFence(s);
  s.qmReview={v:1,taskId:a.taskId,kind:a.kind,enrolledDay:day,reviewDay,expiresDay};
  return 'Đã bật xem lại sau một tuần. Không có thông báo tự động.';
}
function nativeReceipt(s,id,from,through){
  const inScope=g=>g&&validDay(g.day)&&g.day>=from&&g.day<=through;
  const mark=s.grants[id+':all'];
  const marked=mark?.type==='task'&&inScope(mark);
  // Do not total unknown legacy minutes or count a live/paused timer.
  let sessions=0,seconds=0;
  for(const g of Object.values(s.grants)){
    if(g.type!=='focus'||g.task!==id||!inScope(g))continue;
    const value=g.seconds??(Number.isSafeInteger(g.minutes)&&g.minutes>0?g.minutes*60:0);
    if(Number.isSafeInteger(value)&&value>0){sessions++;seconds+=value;}
  }
  return {marked:Boolean(marked),sessions,seconds};
}
export function qmReviewView(s,d=new Date()){
  const rev=qmReviewRevision(s),r=s.qmReview;
  if(!r)return {state:'off',rev};
  if(!validQmReview(s))return {state:'unavailable',rev};
  const day=today(d);
  if(!validDay(day)||day<r.enrolledDay)return {state:'unavailable',rev};
  if(day>=r.expiresDay)return {state:'expired',rev};
  if(day<r.reviewDay)return {state:'pending',rev,reviewDay:r.reviewDay,expiresDay:r.expiresDay};
  return {state:'due',rev,reviewDay:r.reviewDay,expiresDay:r.expiresDay,kind:r.kind,
    title:s.tasks.find(t=>t.id===r.taskId).title,receipt:nativeReceipt(s,r.taskId,r.enrolledDay,day)};
}
const small={
  clarify:['Viết lại đúng một câu ở chỗ người mới từng hỏi.','Một người mới tự làm được bước đó mà không cần bạn nhắc.'],
  connect:['Làm nháp riêng một đoạn nhỏ trong 5 phút.','Bạn tìm được một câu hỏi cụ thể khiến mình muốn quay lại.'],
  practice:['Chọn một chỗ mắc, thử một cách khác trong 5 phút rồi so với trước.','Chỗ mắc có bớt khó hay chất lượng đầu ra có tốt hơn không?'],
  organize:['Viết lại bàn giao cho đúng một bước mà người sau thường phải hỏi.','Họ biết việc tiếp theo mà không cần hỏi lại.'],
  custom:['Chọn một phần có thể thử trong 5 phút và tạo một đầu ra nhỏ.','Đầu ra trả lời được đúng câu hỏi bạn muốn kiểm tra.'],
};
const obstacles={
  time:'Dành tối đa 5 phút; nếu chưa có chỗ, để sau thay vì xếp chen.',
  support:'Nếu chưa có người hỗ trợ, ghi lại chỗ cần hỏi; không tự coi nó đã được kiểm chứng.',
  method:'Giữ nguyên mục đích, chỉ thay một cách làm để so được kết quả.',
};
export function qmReviewRecommendation(s,a,d=new Date()){
  const v=qmReviewView(s,d);
  if(v.state!=='due'||a?.rev!==v.rev)return null;
  const outcome=['helped','none','untried'].includes(a.outcome)?a.outcome:'unknown';
  const desire=['repeat','change','stop'].includes(a.desire)?a.desire:'unknown';
  // A completion or timer validates activity only; both positive and
  // negative effects belong to the player, never to a proxy score.
  if(desire==='stop')return {kind:'stop',text:outcome==='helped'?
    'Có ích không có nghĩa phải theo tiếp. Bạn đã có một kết quả và có thể dừng tại đây.':
    'Bạn có thể dừng tại đây. Lần thử này không phải phán quyết về khả năng của bạn.'};
  if(desire==='unknown')return {kind:'wait',text:'Chưa cần chọn hướng mới. Bạn có thể giữ công việc và khép lần xem lại.'};
  if(outcome==='helped'&&desire==='repeat')return {kind:'solidify',
    text:'Bạn thấy có ích và muốn tiếp tục. Giữ một mặt có kết quả, rồi thử lại trong một tình huống gần giống.',
    signal:'Kết quả có lặp lại được không, và bạn còn muốn tự quay lại không?'};
  if(desire==='change')return {kind:'change',text:outcome==='helped'?
    'Giữ điều đã giúp bạn, nhưng đổi mục đích hoặc bối cảnh theo điều bạn muốn khám phá.':
    'Bạn muốn đổi hướng. Đừng mang theo kết luận về sở trường khi chưa có kết quả đủ rõ.',
    signal:'Chọn một hướng nhỏ khác và nêu trước điều bạn muốn học từ nó.'};
  const [step,signal]=small[v.kind];
  return {kind:outcome==='none'?'adjust':'begin',
    text:outcome==='none'?'Chưa thấy kết quả khác với chưa thử. Giảm phạm vi và thay đúng một cách làm.':
      outcome==='untried'?'Bạn chưa thử nhưng vẫn muốn khám phá. Hạ ngưỡng bắt đầu; không cần bù việc cũ.':
      'Kết quả còn chưa rõ. Có thể thử một bước đủ nhỏ để xem rõ hơn.',
    step,signal,...(Object.hasOwn(obstacles,a.obstacle)?{obstacle:obstacles[a.obstacle]}:{})};
}
