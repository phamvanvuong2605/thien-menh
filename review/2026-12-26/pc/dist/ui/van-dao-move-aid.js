import {compareMove,hasMoveRelations,moveSnapshot} from '../game/van-dao-move-evidence.js';
import {SAVE_KEY} from '../game/storage.js';
import {esc} from './markup.js';
import {formatDate} from './journey-plans.js';

export function moveAid(state,id){
  return hasMoveRelations(state,id)?'<details class="vd-move-help"><summary>Xem việc liên quan</summary><div data-move-evidence></div></details>':'';
}
const sides={before:'Việc trước',after:'Việc sau'};
const captions={
  reverse:r=>r.side==='before'?'Muộn hơn ngày đang thử.':'Sớm hơn ngày đang thử.',
  same:()=> 'Cùng ngày; Sổ không có giờ để xác định thứ tự.',
  unknown:()=> 'Chưa có ngày làm để so.',
  paused:()=> 'Đang tạm dừng.',
  confirmed:()=> 'Đã ghi hoàn thành.',
  'in-sequence':()=> 'Không đảo thứ tự.'
};
const row=r=>'<li><strong>'+sides[r.side]+': '+esc(r.title)+'</strong><p>'+
  (r.day?'<time datetime="'+esc(r.day)+'">'+esc(formatDate(r.day))+'</time> · ':'')+
  '<span>'+captions[r.kind](r)+'</span></p></li>';
export function moveEvidenceHtml(q){
  if(q.status==='stale')return '<p>Việc đã đổi. Mở lại Hẹn lại để xem đúng lịch.</p>';
  if(q.status==='invalid')return '<p>'+esc(q.reason==='due'?'Ngày này sau hạn đã ghi ('+formatDate(q.due)+').':'Chọn ngày hợp lệ từ hôm nay.')+'</p>';
  if(!q.rows.length)return '<p>Hiện không có việc nào nối trực tiếp.</p>';
  return '<p>Đang xem thử ngày <strong>'+esc(formatDate(q.day))+'</strong>. Chưa đổi lịch.</p>'+
    '<ul>'+q.rows.slice(0,3).map(row).join('')+'</ul>'+
    (q.rows.length>3?'<details data-more-relations><summary>Xem '+(q.rows.length-3)+' việc liên quan còn lại</summary><ul>'+
      q.rows.slice(3).map(row).join('')+'</ul></details>':'')+
    '<p>Đổi ngày này không đổi lịch các việc khác, không khóa việc sau.</p>';
}
const active=new WeakMap();
export function mountMoveAid(form,getState,todayNow,eventRoot=window){
  const details=form?.querySelector('.vd-move-help'),dialog=form?.closest('dialog');
  if(!details||!dialog)return;
  active.get(dialog)?.();
  const id=form.dataset.id,day=form.querySelector('input[name=start]'),box=details.querySelector('[data-move-evidence]');
  const expected=moveSnapshot(getState(),id);
  let previous='';
  function refresh(){
    if(!dialog.open||!form.isConnected){dispose();return;}
    if(!details.open)return;
    const next=moveEvidenceHtml(compareMove(getState(),id,{expected,day:day.value,today:todayNow()}));
    if(next===previous)return;
    previous=next;
    const expanded=box.querySelector('[data-more-relations]'),summary=expanded?.querySelector('summary');
    const keepFocus=summary&&summary===form.ownerDocument.activeElement;
    box.innerHTML=next;
    const updated=box.querySelector('[data-more-relations]');
    if(updated&&expanded?.open)updated.open=true;
    if(keepFocus)(updated?.querySelector('summary')??details.querySelector('summary')).focus({preventScroll:true});
  }
  function toggle(e){if(e.target!==details)return;if(details.open)refresh();else{box.innerHTML='';previous='';}}
  function storage(event){if(event.key===SAVE_KEY||event.key===null)refresh();}
  function dispose(){
    if(active.get(dialog)===dispose)active.delete(dialog);
    details.removeEventListener('toggle',toggle);
    day.removeEventListener('input',refresh);day.removeEventListener('change',refresh);
    eventRoot.removeEventListener('storage',storage);dialog.removeEventListener('close',onClose);
  }
  function onClose(){if(!dialog.open||!form.isConnected)dispose();}
  details.addEventListener('toggle',toggle);
  day.addEventListener('input',refresh);day.addEventListener('change',refresh);
  // The app installs its save-sync listener first; getState reads the current save after that listener.
  eventRoot.addEventListener('storage',storage);dialog.addEventListener('close',onClose);
  active.set(dialog,dispose);
}
