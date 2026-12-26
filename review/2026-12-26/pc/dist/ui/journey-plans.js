import {capacityEntry,goalOutlook} from './capacity-research.js';
import {flowView} from '../game/van-dao-flow.js';
import {nominalTaskReward} from '../game/economy.js';
import {milestoneKey,milestonesOf} from '../game/journey.js';
import {workHistory} from '../game/journey-work.js';
import {available,current,dayDate,daysBetween,modeOf,mondayOf,progressOf,shiftDay,today} from '../game/tasks.js';
import {bar,button,esc} from './markup.js';

const number=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
export const formatDate=day=>day?day.split('-').reverse().join('/'):'';
export const inHours=task=>task.displayUnit==='hours'&&modeOf(task)==='minutes';
export const units=task=>inHours(task)?'giờ':task.unit||(modeOf(task)==='steps'?'bước':'đơn vị');
export const displayNumber=(task,value)=>number.format(inHours(task)?value/60:value);
export const formNumber=(task,value)=>inHours(task)?Number((value/60).toFixed(6)):value;
export const enteredAmount=(task,value)=>inHours(task)?Math.round(Number(value)*60):Number(value);
export const isPlan=task=>task.period==='weekly'||task.period==='long';
export const weekContains=(task,week)=>task.period==='weekly'&&(task.weekStart?task.weekStart===week:
  (!task.created||task.created<=shiftDay(week,6))&&(!task.start||task.start<=shiftDay(week,6)));
export const weekDate=(week,d=new Date())=>week&&week!==mondayOf(d)?dayDate(week):d;
export function weekLabel(week,now){
  const end=shiftDay(week,6),left=daysBetween(today(now),end);
  const status=today(now)<week?'Sắp tới':left<0?'Đã kết thúc':left===0?'Hết hạn cuối hôm nay':'Còn '+left+' ngày sau hôm nay';
  return formatDate(week)+' – '+formatDate(end)+' · '+status;
}
export function planReward(task,grant,value){
  const reward=grant??value??nominalTaskReward(task);
  return [reward.xp+' EXP',reward.stone+' linh thạch',reward.spirit+' linh lực'].join(' · ');
}
export function planHint(s,task,d){
  if(task.creditSteps)return goalOutlook(s,task,d)+'<p class="journey-meta">Thưởng theo từng bước. Ghi trực tiếp vào tổng chỉ cập nhật tiến độ.</p>';
  const next=milestonesOf(task).find(point=>point>progressOf(s,task,d));
  const grant=current(s,task,d);
  const awarded=grant&&(grant.xp||grant.stone||grant.spirit);
  const reward=awarded?'Đã nhận '+planReward(task,grant):grant?
    task.period==='long'?'Đã hoàn thành · xem cột mốc':'Đã ghi vào kế hoạch':
    task.flow&&!s.tasks.some(t=>t.id===task.goal&&t.creditSteps)?'Thưởng theo đích nhận đóng góp':'Ngân sách '+planReward(task,null);
  return goalOutlook(s,task,d)+'<p class="journey-meta">'+(next?'Mốc tiếp theo '+displayNumber(task,next)+' '+esc(units(task))+' · ':'')+reward+'</p>';
}
function markTrack(s,task,d){
  const points=milestonesOf(task);
  if(!points.length)return '';
  const value=progressOf(s,task,d),nominal=nominalTaskReward(task);
  return '<h3>Cột mốc</h3><ol class="plan-timeline">'+points.map((point,index)=>{
    const from=points[index-1]??0;
    const actual=s.grants[milestoneKey(task,point)];
    const reward=Object.fromEntries(Object.entries(nominal).map(([kind,budget])=>[kind,Math.floor(budget*point/task.target)-Math.floor(budget*from/task.target)]));
    return '<li data-met="'+(value>=point)+'"><strong>'+displayNumber(task,point)+' '+esc(units(task))+'</strong> · '+
      (actual?'Đã nhận ':'Dự kiến ')+planReward(task,actual,reward)+
      bar(Math.max(0,Math.min(point,value)-from),point-from,'Tiến độ đến cột mốc')+'</li>';
  }).join('')+'</ol>';
}
function linkedStep(s,item,g,d){
  const id='data-id="'+esc(item.id)+'"';
  const done=Boolean(current(s,item,d)),once=item.period==='once';
  const late=!done&&g.due&&item.start>g.due;
  const prev=once&&flowView(s,item.id);
  const prior=prev&&s.tasks.find(x=>x.id===prev.id);
  const canLink=once&&(prev||s.tasks.some(t=>t.period==='once'&&t.id!==item.id));
  const actions=button('Sửa bước','edit',id)+(!done&&once?button('Hẹn lại','tt-move',id):'')+
    (canLink?button(prev?'Đổi việc trước':'Chọn việc trước','vd-flow-open',id):'');
  return '<li><strong>'+esc(item.title)+'</strong>'+
   (done?once?' · Đã xong':' · Đã ghi lượt này':item.start?' · '+formatDate(item.start):'')+
   (late?' · <strong>Sau hạn mục tiêu</strong>':'')+
   (prev?'<p>Trước đó: '+esc(prev.title)+' · '+(prev.done?'đã xong':'chưa xong')+
    (prior.goal!==g.id?' · không trực tiếp cộng tiến độ cho đích này':'')+'</p>':'')+
    (done?'<details><summary>Thao tác</summary>':'')+
    '<div class="row-actions">'+actions+'</div>'+(done?'</details>':'')+'</li>';
}
export function planDetails(s,task,week,now=new Date()){
  const d=task.period==='weekly'?weekDate(week,now):now;
  const value=progressOf(s,task,d),unit=esc(units(task));
  const linked=s.tasks.filter(item=>item.goal===task.id);
  const out=s.tasks.find(item=>item.id===task.goal);
  const entries=workHistory(s,task,d);
  const legacy=Object.values(s.grants).filter(g=>g.goal===task.id);
  const id='data-id="'+esc(task.id)+'"';
  const rows=entries.map(row=>'<li><span><time>'+formatDate(row.day)+'</time> · '+esc(row.incoming?row.title:row.source==='focus'?'Bế quan':'Ghi trực tiếp')+
    '</span><strong>'+displayNumber(task,row.value)+' / '+displayNumber(task,row.original)+' '+unit+'</strong>'+
    (row.remaining?button('Hoàn tác lần ghi','undoWork','data-id="'+esc(row.id)+'" data-target="'+esc(task.id)+'" data-week="'+esc(week??'')+'"'):'<small>Đã hoàn tác</small>')+'</li>');
  for(const old of legacy)rows.push('<li><time>'+formatDate(old.day)+'</time><span>'+esc(old.title??'Đóng góp từ bản cũ')+'</span><strong>+'+displayNumber(task,old.contribution)+' '+unit+'</strong></li>');
  return '<section class="plan-detail"><span class="eyebrow">'+(task.period==='weekly'?'NHIỆM VỤ TUẦN':'MỤC TIÊU DÀI HẠN')+'</span><h2>'+esc(task.title)+'</h2>'+
    (task.description?'<p>'+esc(task.description)+'</p>':'')+(task.reason?'<p><strong>Lý do</strong> '+esc(task.reason)+'</p>':'')+
    '<p>'+displayNumber(task,value)+' / '+displayNumber(task,task.target)+' '+unit+
    ' · '+(task.start?'Bắt đầu '+formatDate(task.start)+' · ':'')+(task.due?'Hạn '+formatDate(task.due):'Chưa đặt hạn')+'</p>'+
    bar(value,task.target,'Tiến độ mục tiêu')+planHint(s,task,d)+
    '<h3>Các bước liên kết</h3>'+
    (task.period==='long'&&available(task,d,s)&&!current(s,task,d)&&!['steps','check'].includes(modeOf(task))?
      button('+ Bước tiếp','tt-next',id):'')+
    (out?'<p>Góp vào '+esc(out.title)+'</p>':'')+
    (linked.length?'<ul>'+linked.map(item=>linkedStep(s,item,task,d)).join('')+'</ul>':'<p>Chọn đích đóng góp khi tạo hoặc sửa nhiệm vụ ở cấp dưới.</p>')+
    (linked.some(x=>x.period==='once')?'<p class="detail">Chuẩn bị mà không cộng tiến độ? Ghi nhanh một việc riêng ở Hôm nay, rồi chọn làm việc trước cho bước tương ứng. Thứ tự không khóa thao tác.</p>':'')+
    capacityEntry(s,task,now)+markTrack(s,task,d)+
    '<h3>Lịch sử đóng góp</h3>'+(rows.length?'<ol class="plan-history">'+rows.join('')+'</ol>':'<p>Tiến độ mới sẽ hiện ở đây. Tiến độ có từ bản cũ vẫn có trong thanh tiến độ.</p>')+
    (task.notes?'<h3>Ghi chú</h3><p class="plan-notes">'+esc(task.notes)+'</p>':'')+
    '<div class="row-actions">'+button('Sửa hoặc liên kết','edit',id)+button('Đóng','close')+'</div></section>';
}
