import {button,esc} from './markup.js';
import {canLinkFocus,focusPlan} from '../game/focus.js';
import {daoMethods} from '../game/dao-content.js';
import {methodMinutes} from '../game/dao-state.js';
import {focusBrief} from '../game/tu-than-time.js';
import {today,modeOf,current} from '../game/tasks.js';
import {boardOptions} from '../game/ban-hom-nay.js';

export function durationText(seconds){
  const minutes=Math.floor(seconds/60),remainder=seconds%60;
  return [minutes?minutes+' phút':'',remainder?remainder+' giây':''].filter(Boolean).join(' ')||'0 phút';
}

export function methodDetail(s,method){
  if(!method)return '<p class="detail">Có thể Bế quan ngay cả khi chưa học công pháp.</p>';
  const total=method==='guide'?Object.values(s.grants).reduce((v,g)=>v+(g.type==='focus'&&g.method===method&&g.day===today()?g.minutes:0),0):methodMinutes(s,method);
  return '<p class="detail"><strong>'+daoMethods[method].name+'</strong> · '+(method==='guide'?'Hôm nay: ':'Đã luyện: ')+total+' phút. '+daoMethods[method].description+'</p>';
}

export function focusSetup(s,ui,presets){
  const p=focusPlan(s),pending=s.tasks.filter(t=>canLinkFocus(s,t,new Date()));
  const chosen=pending.find(t=>t.id===ui.task),brief=focusBrief(s,chosen);
  const item=n=>button(String(n),'focus-preset','data-i="'+n+'" aria-label="'+n+' phút" aria-pressed="'+(n===brief.minutes)+'"');
  const options=pending.map(t=>'<option value="'+esc(t.id)+'"'+(chosen===t?' selected':'')+'>'+esc(t.title)+(modeOf(t)==='minutes'?' · cộng phút':'')+'</option>').join('');
  const form='<form class="cultivation-form" data-form="focus">'+
    '<label class="ttf-task">Việc đang làm<select name="task" aria-label="Nhiệm vụ"><option value="">Không gắn việc</option>'+options+'</select></label>'+
    '<p class="ttf-step" data-focus-step>'+esc(brief.step)+'</p>'+
    '<div class="focus-presets" aria-label="Chọn mốc phút">'+[5,...presets.filter(n=>n<60)].map(item).join('')+
    '<label class="ttf-min"><input id="focus-minutes" type="number" inputmode="numeric" aria-label="Mốc tập trung (phút)" name="minutes" min="1" max="120" value="'+brief.minutes+'" required> phút</label></div>'+
    '<button type="submit" class="primary">Bắt đầu Bế quan</button>'+
    '<p class="detail ttf-line" data-focus-preview data-task="'+esc(chosen?.id)+'">'+esc(brief.line)+'</p>'+
    '<details class="ttf-tune"><summary><span data-focus-mode>'+(p.mode==='continuous'?'Đếm lên':'Đếm ngược')+'</span> · Đổi nhịp và giờ nghỉ</summary>'+
    '<fieldset class="focus-modes"><legend>Chế độ</legend><label><input type="radio" name="mode" value="pomodoro" '+(p.mode==='pomodoro'?'checked':'')+'>Pomodoro</label>'+
    '<label><input type="radio" name="mode" value="continuous" '+(p.mode==='continuous'?'checked':'')+'>Liên tục</label></fieldset>'+
    '<p class="detail">Pomodoro dừng ở mốc đã chọn. Liên tục đếm lên cho tới khi bạn dừng, tối đa 120 phút.</p>'+
    '<div class="focus-presets">'+presets.filter(n=>n>=60).map(item).join('')+
    '<label class="ttf-rest">Nghỉ sau phiên (phút)<input type="number" name="rest" min="1" max="30" inputmode="numeric" value="'+p.rest+'" required></label></div></details></form>';
  return {form,minutes:brief.minutes};
}

export function restoreChoice(s){
  const p=focusPlan(s);
  return '<form data-form="rest" class="rest-quick"><label>Nghỉ ngay<select name="minutes">'+[...new Set([p.rest,5,10,15,20,30])].map(n=>'<option value="'+n+'"'+(n===p.rest?' selected':'')+'>'+n+' phút</option>').join('')+'</select></label>'+
    '<button type="submit">Bắt đầu nghỉ</button></form>';
}

export function refreshBrief(s,form){
  const preview=form.querySelector('[data-focus-preview]');
  const taskId=form.querySelector('[name="task"]').value;
  const mode=form.querySelector('[name="mode"]:checked')?.value;
  const label=mode==='continuous'?'Đếm lên':'Đếm ngược',note=form.querySelector('[data-focus-mode]');
  if(note&&note.textContent!==label)note.textContent=label;
  if(!preview||preview.dataset.task===taskId||!taskId&&!preview.dataset.task)return;
  const task=s.tasks.find(t=>t.id===taskId),brief=focusBrief(s,task);
  preview.dataset.task=taskId;
  preview.textContent=brief.line;
  form.querySelector('[data-focus-step]').textContent=brief.step;
  const input=form.querySelector('#focus-minutes');
  // Explicit selection takes precedence. A changed task can replace our suggestion, not a manually edited number.
  if(input.value===input.defaultValue){
    input.defaultValue=String(brief.minutes);
    input.value=String(brief.minutes);
    input.dispatchEvent(new Event('input',{bubbles:true}));
  }
}

export function reviewTime(s,t,id){
  const elapsed=Math.floor(t.elapsed/1000),gap=Math.floor(t.uncertain/1000);
  const wholeGap=Math.floor(gap/60),cut=Math.floor(elapsed/60);
  const linked=s.tasks.some(row=>row.id===t.linked?.id);
  const disabled=!elapsed&&!gap;
  const extra=gap?'<div class="ttf-gap"><p>Gián đoạn tối đa <strong>'+durationText(gap)+'</strong>. Chỉ thêm phần bạn đã làm. Để 0 nếu không chắc.</p><div class="ttf-amounts">'+
    (wholeGap?'<label>Phút bổ sung<input name="extra" type="number" min="0" max="'+wholeGap+'" value="0" inputmode="numeric" required></label>':'')+
    '<label>Giây bổ sung<input name="extraSec" type="number" min="0" max="'+Math.min(gap,59)+'" value="0" inputmode="numeric" required></label></div></div>':'';
  const trim=cut?'<details class="ttf-tune"><summary>Quên tạm dừng?</summary><label>Trừ số phút không làm việc<input type="number" inputmode="numeric" name="cut" min="0" max="'+cut+'" value="0" required></label></details>':'';
  return '<div class="focus-review"><p class="ttf-stat">Đồng hồ đếm <strong>'+durationText(elapsed)+'</strong> · Dự tính '+t.duration+' phút</p>'+
    (disabled?'<p>Chưa đủ một giây để ghi. Bạn có thể tiếp tục hoặc bỏ phiên.</p>':'')+
    '<form data-form="focus-confirm" '+id+'>'+extra+trim+
    (linked?'<label>Lần sau làm gì tiếp? <small>(không bắt buộc)</small><input name="next" maxlength="120" autocomplete="off" placeholder="Ví dụ: trang 7, sửa đoạn hai"></label><small>Ghi chú hiện lại ở việc này và lần Bế quan sau; lưu cùng phiên, không ghi vào Nhật ký.</small>':'')+
    '<button type="submit" class="primary"'+(disabled?' disabled':'')+'>Xác nhận thời gian</button></form>'+
    '<div class="focus-actions">'+button('Tiếp tục từ mốc đã lưu','focusResume',id+(t.elapsed>=(t.mode==='continuous'?120:t.duration)*60000?' disabled':''))+
    button('Bỏ phiên','focus-discard',id)+'</div></div>';
}

export function sessionResult(s,id){
  const g=s.grants[id];
  if(g?.type!=='focus')return '';
  const task=s.tasks.find(t=>t.id===g.task),rest=focusPlan(s).rest;
  const shown=g.seconds??(g.minutes??0)*60;
  const bound=g.taskTitle?'<h2>'+esc(g.taskTitle)+'</h2>':'';
  const xp=g.xp+(g.linkedXp??0),spirit=g.spirit+(g.linkedSpirit??0);
  const splitPart=s.thuXa?.partTimer?.id===id.slice(6)&&s.thuXa?.keepFork?.common===g.task&&
    s.thuXa?.receipt?.parts?.some(b=>b.id===g.task);
  const pending=splitPart?boardOptions(s,new Date()).p.items.find(t=>t.id===g.task):null;
  const splitSummary=pending?'<p class="detail">Đã ghi riêng phần này. '+(pending.remaining?'Dự tính còn '+pending.remaining+' phút.':'Dự tính đã hết; chỉ xác nhận nếu thực sự xong.')+' Không tự đánh dấu xong việc.</p>':'';
  const effects=g.applied?' · '+g.applied+' phút vào việc':task&&!g.timeTask?' · Chỉ ghi thời gian':'';
  return '<section class="cultivation-result" role="status"><div>'+
    '<span class="eyebrow">Đã ghi phiên Bế quan</span>'+bound+'<p><strong>'+durationText(shown)+'</strong>'+(g.planned?' / dự tính '+g.planned+' phút':'')+effects+'</p>'+
    splitSummary+(g.next?'<p class="ttf-step">Lần tới: '+esc(g.next)+'</p>':'')+
    (xp||spirit?'<p class="detail">'+[xp?'+'+xp+' EXP':'',spirit?'+'+spirit+' linh lực':''].filter(Boolean).join(' · ')+'</p>':'')+
    '<div class="focus-actions"><form data-form="rest"><input type="hidden" name="minutes" value="'+rest+'"><button type="submit" class="primary">Nghỉ '+rest+' phút</button></form>'+
    (task&&modeOf(task)==='check'&&!current(s,task,new Date())?button(splitPart?'Đã xong cả việc · về Sổ':'Đã xong việc · về Sổ','bhn-complete','data-id="'+esc(task.id)+'" class="primary"'):'')+
    button('Về sổ việc','nav','data-target="tasks"')+button('Phiên mới','focus-result-close')+'</div></div></section>';
}
