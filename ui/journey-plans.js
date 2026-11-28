import {nominalTaskReward} from '../game/economy.js';
import {milestoneKey,milestonesOf} from '../game/journey.js';
import {workHistory} from '../game/journey-work.js';
import {current,dayDate,daysBetween,modeOf,mondayOf,progressOf,shiftDay,today} from '../game/tasks.js';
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
  const next=milestonesOf(task).find(point=>point>progressOf(s,task,d));
  const grant=current(s,task,d);
  const awarded=grant&&(grant.xp||grant.stone||grant.spirit);
  const reward=awarded?'Đã nhận '+planReward(task,grant):grant?
    task.period==='long'?'Đã hoàn thành · xem cột mốc':'Đã ghi vào kế hoạch':
    task.flow?'Thưởng theo đích nhận đóng góp':'Ngân sách '+planReward(task,null);
  return '<p class="journey-meta">'+(next?'Mốc tiếp theo '+displayNumber(task,next)+' '+esc(units(task))+' · ':'')+reward+'</p>';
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
    markTrack(s,task,d)+'<h3>Liên kết</h3>'+
    (out?'<p>Góp vào '+esc(out.title)+'</p>':'')+
    (linked.length?'<ul>'+linked.map(item=>'<li>'+esc(item.title)+'</li>').join('')+'</ul>':'<p>Chọn đích đóng góp khi tạo hoặc sửa nhiệm vụ ở cấp dưới.</p>')+
    '<h3>Lịch sử đóng góp</h3>'+(rows.length?'<ol class="plan-history">'+rows.join('')+'</ol>':'<p>Tiến độ mới sẽ hiện ở đây. Tiến độ có từ bản cũ vẫn có trong thanh tiến độ.</p>')+
    (task.notes?'<h3>Ghi chú</h3><p class="plan-notes">'+esc(task.notes)+'</p>':'')+
    '<div class="row-actions">'+button('Sửa hoặc liên kết','edit',id)+button('Đóng','close')+'</div></section>';
}
