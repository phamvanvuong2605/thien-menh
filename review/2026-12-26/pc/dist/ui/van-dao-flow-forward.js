import {current,paused,validDay} from '../game/tasks.js';
import {formatDate} from './journey-plans.js';
import {button,esc} from './markup.js';

// Incoming relationships are rendered on the related rows already. This is
// the owner's requested outgoing view; never guess or inspect unlinked text.
export const hasForward=(state,id)=>Boolean(state.vdFlow?.some(edge=>edge.before===id));
export function forwardView(state,id){
  const source=state.tasks.find(t=>t.id===id&&t.period==='once');
  if(!source)return null;
  const ids=new Set((state.vdFlow??[]).filter(edge=>edge.before===id).map(edge=>edge.after));
  if(!ids.size)return null;
  const rows=state.tasks.filter(t=>ids.has(t.id)&&t.period==='once').map(task=>{
    const grant=current(state,task);
    return {id:task.id,title:task.title,start:validDay(task.start)?task.start:'',due:validDay(task.due)?task.due:'',
      status:grant?'done':paused(task)?'paused':'open',doneDay:validDay(grant?.day)?grant.day:''};
  });
  return {id,title:source.title,rows}; // Native task order, not a ranking or a recommendation.
}
export const forwardToken=(state,id)=>JSON.stringify(forwardView(state,id));
const date=x=>x?'<time datetime="'+esc(x)+'">'+esc(formatDate(x))+'</time>':'Chưa đặt';
const status=r=>r.status==='done'?'Đã ghi hoàn thành'+(r.doneDay?' · '+date(r.doneDay):''):r.status==='paused'?'Đang tạm dừng':'Chưa ghi hoàn thành';
export function forwardPanel(view){
  const rows=view.rows.map(r=>'<li><strong>'+esc(r.title)+'</strong><p class="vd-forward-dates"><span>Ngày làm: '+date(r.start)+'</span>'+
    '<span>Hạn: '+date(r.due)+'</span></p><p>'+status(r)+'</p>'+button('Sửa việc','vd-flow-forward-edit','data-id="'+esc(r.id)+'" aria-label="Sửa việc: '+esc(r.title)+'"')+'</li>');
  return '<article class="vd-cue vd-forward" data-vd-flow-forward="'+esc(view.id)+'">'+
    '<h2 tabindex="-1">Việc nối tiếp</h2><p class="detail">Bạn đã nối những việc này sau <b>'+esc(view.title)+'</b>.</p>'+
    '<ul role="list">'+rows.join('')+'</ul><div class="row-actions">'+button('Đóng','close')+'</div></article>';
}
