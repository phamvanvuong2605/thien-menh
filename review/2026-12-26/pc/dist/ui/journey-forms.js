import {compareDestination} from '../game/chap-menh-destination.js';
import {goalCapacity} from '../game/capacity-research.js';
import {difficulties,fields,periods,priorities} from '../game/content.js';
import {available,dayDate,horizonEnd,horizons,modeOf,modes,mondayOf,shiftDay,taskInput,today,validDay} from '../game/tasks.js';
import {button,esc} from './markup.js';
import {formNumber,inHours,formatDate,units,displayNumber} from './journey-plans.js';

const opts=(items,value)=>items.map(([id,label])=>'<option value="'+esc(id)+'"'+(String(value)===String(id)?' selected':'')+'>'+esc(label)+'</option>').join('');
const named=items=>items.map(id=>[id,id]);
const weekdayLabels=['CN','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
const cancel=()=>button('Hủy','close');
const actions=label=>'<div class="row-actions"><button type="submit" class="primary">'+label+'</button>'+cancel()+'</div>';

export function taskForm(task={},state={groups:[],tasks:[]}){
  const period=task.period??'daily',mode=modeOf(task);
  const field=task.group?'g:'+task.group:task.field||'Học tập';
  const groups=[...Object.entries(fields).map(([name,attr])=>[name,name+' · '+attr]),...state.groups.map(g=>['g:'+g.id,g.name+' · '+g.attribute])];
  const goals=state.tasks.filter(g=>g.id!==task.id&&['long','weekly'].includes(g.period)&&!['steps','check'].includes(modeOf(g)));
  const title=task.id?'Sửa mục tiêu':period==='weekly'?'Thêm nhiệm vụ tuần':period==='long'?'Thêm mục tiêu dài hạn':'Ghi mục tiêu mới';
  return '<h2>'+title+'</h2><form class="journey-form" data-form="task" data-id="'+esc(task.id)+'">'+
    (task.weekStart?'<input type="hidden" name="weekScope" value="fixed">':'')+
    '<label>Tên mục tiêu<input name="title" maxlength="100" required value="'+esc(task.title)+'" placeholder="Ví dụ: Đọc 20 trang sách"></label>'+
    '<div class="form-grid"><label>Nhóm<select name="field">'+opts(groups,field)+'</select></label>'+
    '<label>Lịch<select name="period">'+opts(Object.entries(periods).filter(([k])=>!task.creditSteps||k==='long'),period)+'</select></label>'+
    '<label>Cách hoàn thành<select name="mode">'+opts(Object.entries(modes).filter(([k])=>!task.creditSteps||k==='count'),mode)+'</select></label>'+
    '<label>Ưu tiên<select name="priority">'+opts(named(priorities),task.priority??'Vừa')+'</select></label>'+
    '<label>Độ khó<select name="difficulty">'+opts(difficulties.map((label,i)=>[i,label]),task.difficulty??1)+'</select></label>'+
    '<label>Thời lượng dự kiến (phút)<input name="minutes" type="number" min="0" max="1440" value="'+(task.minutes||'')+'"></label>'+
    '<label>Bắt đầu<input name="start" type="date" value="'+esc(task.start)+'"></label><label>Hạn chót<input name="due" type="date" value="'+esc(task.due)+'"></label>'+
    '<label data-due-time'+(period!=='once'||!validDay(task.due)?' hidden':'')+'>Giờ hạn (tùy chọn)<input name="dueTime" type="time" step="60" value="'+esc(task.dueTime)+'"'+
      (period!=='once'||!validDay(task.due)?' disabled':'')+'></label></div>'+
    '<fieldset data-task-section="weekdays"><legend>Các ngày lặp</legend><div class="weekday-options">'+weekdayLabels.map((label,i)=>
      '<label><input type="checkbox" name="weekday" value="'+i+'"'+((task.weekdays??[1,3,5]).includes(i)?' checked':'')+'>'+label+'</label>').join('')+'</div></fieldset>'+
    '<fieldset data-task-section="interval"><label>Lặp mỗi bao nhiêu ngày?<input type="number" name="repeatEvery" min="1" max="365" value="'+(task.repeatEvery??2)+'" required></label></fieldset>'+
    '<fieldset data-task-section="quantity"><div class="form-grid"><label>Chỉ tiêu<input type="number" name="target" min="1" max="600000" value="'+(task.target===undefined?20:formNumber(task,task.target))+'" required></label>'+
    '<label data-time-unit>Đơn vị thời gian<select name="displayUnit">'+opts([['minutes','Phút'],['hours','Giờ']],inHours(task)?'hours':'minutes')+'</select></label>'+
    '<label data-task-unit>Đơn vị<input name="unit" maxlength="20" value="'+esc(mode==='count'?task.unit:'')+'" placeholder="Ví dụ: trang"></label></div></fieldset>'+
    '<fieldset data-task-section="steps"><label>Các bước cần hoàn thành<textarea name="steps" rows="3" maxlength="3000" placeholder="Mỗi bước một dòng">'+esc(task.steps?.join('\n'))+'</textarea></label></fieldset>'+
    '<fieldset data-task-section="long"><div class="form-grid"><label>Khung mục tiêu<select name="horizon">'+opts(Object.entries(horizons),task.horizon||'custom')+'</select></label>'+
    '<label'+(task.creditSteps?' hidden':'')+'>Cột mốc theo chỉ tiêu<input name="milestones"  value="'+esc(task.milestones?.map(value=>formNumber(task,value)).join(', '))+'" placeholder="10, 25, 50, 75"></label></div>'+
    '<label>Lý do thực hiện<textarea name="reason" rows="2" maxlength="400">'+esc(task.reason)+'</textarea></label>'+
    '<p class="detail">'+(task.creditSteps?'Dự án nhận thưởng ở từng bước. Không đổi đơn vị sau khi đã ghi tiến độ.':'Để trống hạn chót để lấy theo khung đã chọn. Với mục tiêu mới, bỏ trống cột mốc để dùng mốc 25%, 50%, 75% và đích đến.')+'</p></fieldset>'+
    (goals.length?'<fieldset data-task-section="link"><div class="form-grid"><label>Đóng góp cho mục tiêu<select name="goal">'+
      '<option value="">Không liên kết</option>'+goals.map(goal=>'<option value="'+esc(goal.id)+'" data-plan-period="'+goal.period+'" '+(task.goal===goal.id?'selected':'')+'>'+esc(goal.title)+' · '+(goal.period==='weekly'?'Tuần':'Dài hạn')+'</option>').join('')+'</select></label>'+
      '<label>Cách góp<select name="flow">'+opts([['actual','Góp theo tiến độ cùng đơn vị'],['fixed','Góp khi hoàn thành'],
        ...(task.goal&&!task.flow?[['legacy','Giữ cách góp cũ']]:[])],task.flow||(task.goal?'legacy':mode==='check'||mode==='steps'?'fixed':'actual'))+'</select></label>'+
      '<label data-fixed-units>Số đơn vị lúc hoàn thành<input name="contribution" type="number" min="1" max="600000" value="'+(task.contribution||1)+'" required></label></div>'+
      '<p class="detail">Giờ và phút dùng chung kiểu đo thời gian. Khi chọn góp lúc hoàn thành, nhập đơn vị của đích và dùng phút cho thời gian.</p></fieldset>':'')+
    '<details class="journey-form-details"'+(task.description||task.notes?' open':'')+'><summary>Mô tả và ghi chú</summary>'+
    '<label>Mô tả<textarea name="description" maxlength="1000" rows="2">'+esc(task.description)+'</textarea></label>'+
    '<label>Ghi chú<textarea name="notes" maxlength="1000" rows="2">'+esc(task.notes)+'</textarea></label></details>'+
    actions('Lưu mục tiêu')+'</form>';
}
function updateDueTime(form){
  if(!form||form.dataset.form!=='task')return;
  const time=form.querySelector('[name="dueTime"]');
  if(!time)return;
  const period=form.querySelector('[name="period"]'),due=form.querySelector('[name="due"]');
  if(!period||!due)return;
  time.closest('[data-due-time]').hidden=time.disabled=period.value!=='once'||!validDay(due.value);
  if(time.disabled)time.value='';
}
export function updateTaskForm(form,changed){
  const period=form.querySelector('[name="period"]').value;
  const mode=form.querySelector('[name="mode"]');
  const markOption=mode.querySelector('option[value="check"]');
  if(markOption)markOption.disabled=period==='long';
  if(period==='long'&&mode.value==='check')mode.value='count';
  const shown={
    weekdays:period==='weekdays',interval:period==='interval',steps:mode.value==='steps',
    quantity:['count','minutes'].includes(mode.value),long:period==='long',link:period!=='long'
  };
  for(const section of form.querySelectorAll('[data-task-section]'))section.hidden=section.disabled=!shown[section.dataset.taskSection];
  const unit=form.querySelector('[data-task-unit]');
  unit.hidden=unit.querySelector('input').disabled=mode.value!=='count';
  const selector=form.querySelector('[name="displayUnit"]');
  const hours=mode.value==='minutes'&&selector.value==='hours';
  form.querySelector('[data-time-unit]').hidden=selector.disabled=mode.value!=='minutes';
  const target=form.querySelector('[name="target"]');
  if(changed==='displayUnit'&&form.dataset.timeUnit&&form.dataset.timeUnit!==selector.value){
    const factor=hours?1/60:60;
    const convert=value=>Number.isFinite(Number(value))?String(Number((Number(value)*factor).toFixed(6))):value;
    if(target.value)target.value=convert(target.value);
    const marks=form.querySelector('[name="milestones"]');
    if(period==='long'&&marks.value)marks.value=marks.value.split(/[,\s]+/).filter(Boolean).map(convert).join(', ');
  }
  form.dataset.timeUnit=selector.value??'minutes';
  target.min=hours?'0.016666':'1';target.step=hours?'any':'1';target.max=hours?'10000':'600000';
  const start=form.querySelector('[name="start"]'),due=form.querySelector('[name="due"]');
  const horizon=form.querySelector('[name="horizon"]');
  due.disabled=period==='long'&&horizon.value==='open';
  updateDueTime(form);
  if(changed==='start'&&period==='weekly'&&form.querySelector('[name="weekScope"]')&&start.value){
    const week=mondayOf(dayDate(start.value));
    if(!due.value||mondayOf(dayDate(due.value))!==week)due.value=shiftDay(week,6);
  }
  const goal=form.querySelector('[name="goal"]'),flow=form.querySelector('[name="flow"]');
  if(goal&&flow){
    for(const option of goal.querySelectorAll('[data-plan-period=weekly]'))option.disabled=period==='weekly';
    if(period==='weekly'&&goal.querySelector('option:checked')?.dataset.planPeriod==='weekly')goal.value='';
    flow.querySelector('[value=fixed]').disabled=period==='weekly';
    if(period==='weekly'&&flow.value==='fixed')flow.value='actual';
    const fixed=form.querySelector('[data-fixed-units]');
    fixed.hidden=fixed.querySelector('input').disabled=!goal.value||flow.value==='actual';
  }

}
export function taskFormValues(form,isNew=false){
  const data=Object.fromEntries(form);
  if(data.field?.startsWith('g:')){
    data.group=data.field.slice(2);
    data.field='Tùy chỉnh';
  }
  data.weekdays=form.getAll('weekday');
  if(data.period==='weekly'&&data.weekScope)data.weekStart=mondayOf(dayDate(data.start||data.due||today()));
  if(data.flow==='legacy')delete data.flow;
  if(data.mode==='minutes'&&data.displayUnit==='hours'){
    data.target=Math.round(Number(data.target)*60);
    data.milestones=String(data.milestones??'').split(/[,\s]+/).filter(Boolean).map(value=>Math.round(Number(value)*60));
  }
  if(isNew&&data.period==='long'&&!(data.milestones?.length&&String(data.milestones).trim())){
    const target=data.mode==='percent'?100:data.mode==='steps'?String(data.steps??'').split('\n').filter(line=>line.trim()).length:Number(data.target);
    data.milestones=[...new Set([.25,.5,.75,1].map(ratio=>Math.round(target*ratio)).filter(value=>value>0))];
  }
  return data;
}
export function groupForm(){
  return '<h2>Thêm nhóm mục tiêu</h2><form data-form="group"><label>Tên nhóm<input name="name" maxlength="40" required></label>'+
    '<label>Thuộc tính trong game<select name="attribute">'+opts(named([...new Set(Object.values(fields))]),'Tâm cảnh')+'</select></label>'+
    '<p class="detail">Thuộc tính dùng trong Thiên Mệnh để ghi nhận hành trình của nhân vật.</p>'+actions('Tạo nhóm')+'</form>';
}
export function restForm(){
  const day=today();
  return '<h2>Lên lịch nghỉ</h2><form data-form="rest-plan"><div class="form-grid">'+
    '<label>Từ ngày<input type="date" name="from" value="'+day+'" required></label>'+
    '<label>Đến hết ngày<input type="date" name="to" value="'+day+'" required></label></div>'+
    '<p>Các thói quen trong khoảng nghỉ được miễn khỏi lịch. Bạn vẫn có thể ghi việc một lần hoặc tiến độ dài hạn.</p>'+
    actions('Lưu lịch nghỉ')+'</form>';
}


const fmt=(g,value)=>modeOf(g)==='minutes'?value+' phút':displayNumber(g,value)+' '+esc(units(g));
function previewDraft(s,type,id,data,now){
  const original=s.tasks.find(t=>t.id===id);
  if(type==='tt-move'){
    if(!original||!validDay(data.start))return;
    const draft={...original,start:data.start};
    delete draft.unplanned; // Date assignment makes the job count on the destination day.
    return draft;
  }
  if(type==='tt-next'){
    if(!original||!validDay(data.start))return;
    data={...data,period:'once',field:original.field,priority:'Vừa',difficulty:1,mode:'check',goal:id,flow:'fixed'};
    id='';
  }
  if(!id){
    id='uncommitted';
    while(s.tasks.some(t=>t.id===id)||s.grants[id+':all'])id+='_';
  }
  // With partial input we can still show the relevant deadline but should not
  // treat an empty contribution (native default: 1) as a planned delivery.
  if(data.flow==='fixed'&&data.goal&&!Number(data.contribution))return;
  let task;
  try{task=taskInput({...data,title:data.title?.trim()||'Bước này'});}catch{return;}
  const prior=original?.id===id?original:undefined;
  const draft={...prior,...task,id,created:prior?.created||today(now)};
  if(!task.flow)delete draft.flow;
  if(!task.dueTime)delete draft.dueTime;
  if(task.period==='long'&&!task.due)draft.due=horizonEnd(task.horizon,task.start||draft.created);
  return draft;
}

export function goalPreview(s,type,id,data,now=new Date()){
  const draft=previewDraft(s,type,id,data,now);
  const owner=type==='tt-next'?id:type==='tt-move'?draft?.goal:data.goal;
  const editingGoal=type==='task'&&data.period==='long';
  const g=editingGoal?draft:s.tasks.find(t=>t.id===owner);
  const empty={html:'',late:false};
  if(!g||!g.due||!validDay(g.due)||editingGoal&&(!id||!s.tasks.some(t=>t.goal===g.id)))return empty;
  const day=data.start||today(now),cut=formatDate(g.due);
  const late=!editingGoal&&validDay(day)&&day>g.due;
  const heading=late?'<strong>'+formatDate(day)+' sau hạn '+cut+'.</strong>':
    '<strong>Hạn '+cut+'</strong>';
  const title=type==='tt-next'||editingGoal?'':' · '+esc(g.title);
  const parts=[heading+title];
  if(draft&&g.period==='long'){
    const q=goalCapacity(s,g,now,draft);
    const missed=editingGoal?q.sources.concat(q.excluded).filter(x=>x.start>g.due):[];
    if(missed.length)parts.push('Bắt đầu sau hạn mới: '+missed.map(x=>esc(x.title)).join(', ')+'.');
    if(q.kind==='capacity'){
      const before=goalCapacity(s,s.tasks.find(x=>x.id===g.id),now);
      const delta=before.kind==='capacity'&&before.possible!==q.possible?fmt(g,before.possible)+' → ':'';
      parts.push('Theo lịch các bước đánh dấu: tối đa <b>'+delta+fmt(g,q.possible)+'</b>. '+
        (q.gap?'Còn thiếu '+fmt(g,q.gap)+' để tới đích '+fmt(g,g.target)+'.':'Đủ tới đích nếu làm hết các lượt hợp lệ.'));
    }else if(q.sources.length){
      parts.push(g.due<today(now)?'Hạn đã qua.':'Chưa tính được mức góp của cả lịch.');
    }
    if(q.excluded.length)parts.push('Không ước tính: '+q.excluded.map(t=>esc(t.title)).join(', ')+'.');
  }
  if(late)parts.push('Vẫn có thể xếp sau hạn. Hạn không đổi.');
  const prior=s.vdFlow?.find(x=>x.after===id);
  const before=prior&&s.tasks.find(x=>x.id===prior.before);
  const conflict=before&&before.start>g.due&&!s.grants[before.id+':all'];
  const offer=late&&!conflict&&g.due>=today(now)&&available(g,dayDate(g.due),s)&&
    (type==='tt-next'||(draft?.period==='once'&&(!draft.due||draft.due>=g.due)));
  return {late,html:parts.join('<br>')+(offer?'<br><button type="button" data-try-cutoff="'+g.due+'">Thử ngày '+cut+'</button>':'')};
}

// The controls are the native add/edit/move forms, not a parallel planner.
// Recalculating only writes to this ephemeral readout. All writes still go
// through the original submit path, including its stale/validation guards.
export function destinationPreview(s,type,id,data,now=new Date()){
  const draft=previewDraft(s,type,id,data,now);
  return compareDestination(s,draft,type==='tt-next'?undefined:s.tasks.find(t=>t.id===id),now);
}

const minutes=n=>n>=60?Math.floor(n/60)+' giờ'+(n%60?' '+n%60+' phút':''):n+' phút';
const dates=days=>days.map(formatDate).join(', ');
function destinationHtml(q){
  const status=q.declared?q.totalLeft?
    'Còn '+minutes(q.free)+' chưa đặt chỗ; khoảng liền dài nhất '+minutes(q.largest)+'.':
    q.day===today()?'Không còn giờ rảnh đã khai cho hôm nay.':'Không có giờ rảnh đã khai.':
    'Chưa khai giờ rảnh; không thể biết ngày này có đủ chỗ.';
  const demand='Việc khác: '+minutes(q.otherDemand)+' còn lại đã biết'+
    (q.otherUnknown?' · '+q.otherUnknown+' việc chưa rõ thời lượng':'')+'.';
  const work=q.remaining===null?'Việc này chưa rõ thời lượng còn lại.':
    'Việc này cần '+minutes(q.remaining)+(q.blockMinutes?' · còn '+minutes(q.blockMinutes)+' trong chỗ đã đặt cho việc này':'')+'.';
  const shortage=q.declared&&q.shortage?' Sau khi xếp, phần lịch đã biết còn thiếu ít nhất <strong>'+minutes(q.shortage)+'</strong>.':'';
  const gap=q.totalLeft&&q.contiguousShort?
    (q.blockMinutes?' Chưa có một khoảng liền đủ dài cho phần chưa giữ chỗ.':' Không có một khoảng liền đủ dài cho cả việc.'):'';
  let deadline='';
  if(q.deadline){
    const h=q.deadline;
    deadline='<br><strong>Hạn '+esc(h.time)+' · '+formatDate(h.day)+'</strong>.';
    if(h.passed)deadline+=' Giờ hạn đã qua.';
    else if(h.day===q.day)deadline+=h.free===null?' Chưa biết quỹ giờ trước hạn.':
      h.free===0?' Không còn khoảng trống trước giờ hạn.':
      ' Trước hạn còn trống '+minutes(h.free)+' (dài nhất '+minutes(h.largest)+').';
    if(q.deadlineShort&&!h.passed)deadline+=' Chưa đủ chỗ trước hạn.';
    if(h.lateBlocks)deadline+=' '+h.lateBlocks+' khung đã đặt có phần nằm sau giờ hạn; không tự dời.';
  }
  const reserve=q.origins.length?' Giờ đã đặt ngày '+dates(q.origins)+' vẫn ở lịch cũ; không dời theo việc.':'';
  return '<strong>Ngày '+formatDate(q.day)+'</strong> · '+status+'<br>'+demand+' '+work+
    shortage+gap+deadline+(q.rest?' Ngày này đã được đánh dấu nghỉ.':'')+reserve;
}

const destinationState=new WeakMap();
const destinationError='Chọn ngày khác hoặc xác nhận vẫn muốn xếp vào ngày này.';
const destinationStale='Ngày này không còn đủ chỗ theo lịch vừa lưu. Xem lại ngày làm và xác nhận trước khi lưu.';
export function destinationAcknowledgment(form){return destinationState.get(form)??null;}

// Called under the existing save lock to catch changes between live preview
// and committing the move. This doesn't broaden the set of legal actions.
export function assertDestinationAcknowledgment(s,action,now=new Date()){
  if(!Object.hasOwn(action,'destinationAcknowledgment'))return;
  const a=action.destinationAcknowledgment;
  let type,id,data;
  if(action.type==='plan-move'){type='tt-move';id=action.id;data={start:action.start};}
  else if(['add','edit'].includes(action.type)){type='task';id=action.id;data=action.data;}
  else return;
  const q=destinationPreview(s,type,id,data,now);
  if(q?.over&&q.stamp!==a)
    throw Error(destinationStale);
}

const stopPreview=new WeakMap();
export function mountGoalPreview(dialog,getState){
  stopPreview.get(dialog)?.();
  const form=dialog.querySelector('form[data-form="task"],form[data-form="tt-next"],form[data-form="tt-move"]');
  if(!form)return;
  const {form:type,id}=form.dataset;
  const actions=form.querySelector('.row-actions');
  if(!actions)return;
  const box=form.ownerDocument.createElement('div');
  box.setAttribute('data-goal-preview','');
  box.setAttribute('role','status');
  box.setAttribute('aria-live','polite');
  box.style.cssText='line-height:1.5;overflow-wrap:anywhere;padding:.55em .8em;border-inline-start:3px solid #70bcaf;background:rgba(68,123,118,.12)';
  const capacityBox=box.cloneNode(false);
  capacityBox.style.fontSize='.91rem';
  capacityBox.removeAttribute('data-goal-preview');
  capacityBox.setAttribute('data-destination-preview','');
  const keep=form.ownerDocument.createElement('label');
  keep.style.cssText='display:flex;align-items:center;gap:.65em;padding:.4em 0 .1em';
  keep.setAttribute('data-destination-keep','');
  keep.hidden=true;
  const check=form.ownerDocument.createElement('input');
  check.type='checkbox';
  check.style.cssText='flex:0 0 44px;width:44px;min-width:44px;height:44px;min-height:44px;margin:0;cursor:pointer;accent-color:#b8bb79';
  keep.append(check,' Tôi vẫn muốn xếp vào ngày này.');
  actions.before(box,capacityBox,keep);
  let prior='',lastCapacity='',lastStamp='';
  function refresh(){
    updateDueTime(form);
    const raw=new FormData(form);
    const data=type==='task'?taskFormValues(raw,!id):Object.fromEntries(raw);
    const state=getState(),now=new Date(),q=goalPreview(state,type,id,data,now);
    box.hidden=!q.html;
    if(q.html!==prior){
      box.innerHTML=prior=q.html;
      box.style.borderInlineStartColor=q.late?'#dc9151':'#70bcaf';
    }
    const dest=destinationPreview(state,type,id,data,now);
    const html=dest?destinationHtml(dest):'';
    capacityBox.hidden=!html;
    const changed=html!==lastCapacity;
    if(changed){
      capacityBox.innerHTML=lastCapacity=html;
      capacityBox.style.borderInlineStartColor=dest?.over?'#dc9151':'#70bcaf';
    }
    const nextStamp=dest?.stamp??'';
    if(lastStamp!==nextStamp)check.checked=false;
    lastStamp=nextStamp;
    const error=dialog.querySelector('[data-error]');
    if((changed||check.checked)&&error&&[destinationError,destinationStale].includes(error.textContent))
      error.textContent='';
    keep.hidden=!dest?.over;
    keep.style.display=dest?.over?'flex':'none';
    return dest;
  }
  box.addEventListener('click',event=>{
    const day=event.target.dataset.tryCutoff;
    if(!day||!validDay(day))return;
    const field=form.querySelector('[name="start"]');
    if(!field)return;
    field.value=day;
    field.dispatchEvent(new Event('input',{bubbles:true}));
    field.dispatchEvent(new Event('change',{bubbles:true}));
    field.focus();
  });
  // Run after updateTaskForm, which toggles fieldsets on period/mode changes.
  const root=dialog.ownerDocument.defaultView;
  const sync=()=>queueMicrotask(()=>{if(form.isConnected&&dialog.open)refresh();});
  const close=()=>{if(!dialog.open||!form.isConnected)dispose();};
  function dispose(){
    root.removeEventListener('storage',sync);
    root.removeEventListener('focus',sync);
    dialog.removeEventListener('close',close);
    stopPreview.delete(dialog);
  }
  // A second tab can change the parent deadline while this draft is open.
  // Re-read current state after the application's own sync listeners.
  stopPreview.set(dialog,dispose);
  root.addEventListener('storage',sync);
  root.addEventListener('focus',sync);
  dialog.addEventListener('close',close);
  form.addEventListener('input',sync);
  form.addEventListener('change',sync);
  form.addEventListener('submit',event=>{
    const q=refresh();
    if(q?.over&&!check.checked){
      event.preventDefault();
      event.stopImmediatePropagation();
      const error=dialog.querySelector('[data-error]');
      if(error)error.textContent=destinationError;
      check.focus();
      return;
    }
    destinationState.set(form,q?.stamp??'');
  },true);
  sync();
}
