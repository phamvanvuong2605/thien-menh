import {difficulties,fields,periods,priorities} from '../game/content.js';
import {horizons,modeOf,modes,today} from '../game/tasks.js';
import {button,esc} from './markup.js';

const opts=(items,value)=>items.map(([id,label])=>'<option value="'+esc(id)+'"'+(String(value)===String(id)?' selected':'')+'>'+esc(label)+'</option>').join('');
const named=items=>items.map(id=>[id,id]);
const weekdayLabels=['CN','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
const cancel=()=>button('Hủy','close');
const actions=label=>'<div class="row-actions"><button type="submit" class="primary">'+label+'</button>'+cancel()+'</div>';

export function taskForm(task={},state={groups:[],tasks:[]}){
  const period=task.period??'daily',mode=modeOf(task);
  const field=task.group?'g:'+task.group:task.field||'Học tập';
  const groups=[...Object.entries(fields).map(([name,attr])=>[name,name+' · '+attr]),...state.groups.map(g=>['g:'+g.id,g.name+' · '+g.attribute])];
  const goals=state.tasks.filter(g=>g.id!==task.id&&g.period==='long'&&modeOf(g)!=='steps');
  return '<h2>'+(task.id?'Sửa mục tiêu':'Ghi mục tiêu mới')+'</h2><form class="journey-form" data-form="task" data-id="'+esc(task.id)+'">'+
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
    '<fieldset data-task-section="quantity"><div class="form-grid"><label>Chỉ tiêu<input type="number" name="target" min="1" max="600000" value="'+(task.target??20)+'" required></label>'+
    '<label data-task-unit>Đơn vị<input name="unit" maxlength="20" value="'+esc(mode==='count'?task.unit:'')+'" placeholder="Ví dụ: trang"></label></div></fieldset>'+
    '<fieldset data-task-section="steps"><label>Các bước cần hoàn thành<textarea name="steps" rows="3" maxlength="3000" placeholder="Mỗi bước một dòng">'+esc(task.steps?.join('\n'))+'</textarea></label></fieldset>'+
    '<fieldset data-task-section="long"><div class="form-grid"><label>Khung mục tiêu<select name="horizon">'+opts(Object.entries(horizons),task.horizon||'custom')+'</select></label>'+
    '<label>Cột mốc theo chỉ tiêu<input name="milestones" value="'+esc(task.milestones?.join(', '))+'" placeholder="10, 25, 50, 75"></label></div>'+
    '<p class="detail">Để trống hạn chót để dùng cuối tuần, tháng, quý hoặc năm đã chọn. Sổ tự thêm mốc cuối bằng chỉ tiêu.</p></fieldset>'+
    (goals.length?'<fieldset data-task-section="link"><div class="form-grid"><label>Đóng góp cho mục tiêu<select name="goal">'+
      opts([['','Không liên kết'],...goals.map(g=>[g.id,g.title])],task.goal??'')+'</select></label>'+
      '<label>Số đơn vị mỗi lần hoàn thành<input name="contribution" type="number" min="1" max="600000" value="'+(task.contribution||1)+'"></label></div>'+
      '<p class="detail">Khi mục tiêu còn mở, phần thưởng công việc liên kết đến từ các mốc của mục tiêu đó.</p></fieldset>':'')+
    '<details class="journey-form-details"'+(task.description||task.notes?' open':'')+'><summary>Mô tả và ghi chú</summary>'+
    '<label>Mô tả<textarea name="description" maxlength="1000" rows="2">'+esc(task.description)+'</textarea></label>'+
    '<label>Ghi chú<textarea name="notes" maxlength="1000" rows="2">'+esc(task.notes)+'</textarea></label></details>'+
    actions('Lưu mục tiêu')+'</form>';
}
export function updateTaskForm(form){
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
}
export function taskFormValues(form){
  const data=Object.fromEntries(form);
  if(data.field?.startsWith('g:')){
    data.group=data.field.slice(2);
    data.field='Tùy chỉnh';
  }
  data.weekdays=form.getAll('weekday');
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
