import {difficulties,fields,periods,priorities} from '../game/content.js';
import {dayDate,horizons,modeOf,modes,mondayOf,shiftDay,today} from '../game/tasks.js';
import {button,esc} from './markup.js';
import {formNumber,inHours} from './journey-plans.js';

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
    '<label>Lịch<select name="period">'+opts(Object.entries(periods),period)+'</select></label>'+
    '<label>Cách hoàn thành<select name="mode">'+opts(Object.entries(modes),mode)+'</select></label>'+
    '<label>Ưu tiên<select name="priority">'+opts(named(priorities),task.priority??'Vừa')+'</select></label>'+
    '<label>Độ khó<select name="difficulty">'+opts(difficulties.map((label,i)=>[i,label]),task.difficulty??1)+'</select></label>'+
    '<label>Thời lượng dự kiến (phút)<input name="minutes" type="number" min="0" max="1440" value="'+(task.minutes||'')+'"></label>'+
    '<label>Bắt đầu<input name="start" type="date" value="'+esc(task.start)+'"></label><label>Hạn chót<input name="due" type="date" value="'+esc(task.due)+'"></label></div>'+
    '<fieldset data-task-section="weekdays"><legend>Các ngày lặp</legend><div class="weekday-options">'+weekdayLabels.map((label,i)=>
      '<label><input type="checkbox" name="weekday" value="'+i+'"'+((task.weekdays??[1,3,5]).includes(i)?' checked':'')+'>'+label+'</label>').join('')+'</div></fieldset>'+
    '<fieldset data-task-section="interval"><label>Lặp mỗi bao nhiêu ngày?<input type="number" name="repeatEvery" min="1" max="365" value="'+(task.repeatEvery??2)+'" required></label></fieldset>'+
    '<fieldset data-task-section="quantity"><div class="form-grid"><label>Chỉ tiêu<input type="number" name="target" min="1" max="600000" value="'+(task.target===undefined?20:formNumber(task,task.target))+'" required></label>'+
    '<label data-time-unit>Đơn vị thời gian<select name="displayUnit">'+opts([['minutes','Phút'],['hours','Giờ']],inHours(task)?'hours':'minutes')+'</select></label>'+
    '<label data-task-unit>Đơn vị<input name="unit" maxlength="20" value="'+esc(mode==='count'?task.unit:'')+'" placeholder="Ví dụ: trang"></label></div></fieldset>'+
    '<fieldset data-task-section="steps"><label>Các bước cần hoàn thành<textarea name="steps" rows="3" maxlength="3000" placeholder="Mỗi bước một dòng">'+esc(task.steps?.join('\n'))+'</textarea></label></fieldset>'+
    '<fieldset data-task-section="long"><div class="form-grid"><label>Khung mục tiêu<select name="horizon">'+opts(Object.entries(horizons),task.horizon||'custom')+'</select></label>'+
    '<label>Cột mốc theo chỉ tiêu<input name="milestones" value="'+esc(task.milestones?.map(value=>formNumber(task,value)).join(', '))+'" placeholder="10, 25, 50, 75"></label></div>'+
    '<label>Lý do thực hiện<textarea name="reason" rows="2" maxlength="400">'+esc(task.reason)+'</textarea></label>'+
    '<p class="detail">Để trống hạn chót để lấy theo khung đã chọn. Với mục tiêu mới, bỏ trống cột mốc để dùng mốc 25%, 50%, 75% và đích đến.</p></fieldset>'+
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
export function updateTaskForm(form,changed){
  const period=form.querySelector('[name="period"]').value;
  const mode=form.querySelector('[name="mode"]');
  mode.querySelector('option[value="check"]').disabled=period==='long';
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
