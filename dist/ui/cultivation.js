import {cultivationMethods,daoMethods,focusMilestones,focusPresets} from '../game/content.js';
import {activeMethod} from '../game/dao-state.js';
import {MAX_GAP_MS,canLinkFocus,suggestedFocus,focusThreads,checkedMilliseconds,focusPlan,focusReward,timerDisplay} from '../game/focus.js';
import {sparkReady} from '../game/nhan-tam.js';
import {outfitOf} from '../game/identity.js';
import {dailySummary} from '../game/journey-stats.js';
import {modeOf,today} from '../game/tasks.js';
import {environment,heroSrc,icon} from './art.js';
import {button,esc} from './markup.js';

export function clockText(seconds){
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function durationText(seconds){
  const minutes=Math.floor(seconds/60), remainder=seconds%60;
  return minutes+' phút'+(remainder?' '+remainder+' giây':'');
}
function preview(s,minutes=25){
  const {xp,spirit}=focusReward(s,minutes,today());
  return ['Tối đa +'+xp+' EXP','+'+spirit+' linh lực'].join(' · ');
}
const timeChoice=(n,selected)=>'<option value="'+n+'"'+(n===selected?' selected':'')+'>'+n+' phút</option>';
function plan(s,ui,minutes){
  const p=focusPlan(s),pending=s.tasks.filter(t=>canLinkFocus(s,t,new Date()));
  const taskOptions=pending.map(t=>'<option value="'+esc(t.id)+'"'+(ui.task===t.id?' selected':'')+'>'+
    esc(t.title)+(modeOf(t)==='minutes'?' · tự cộng phút':' · ghi liên kết')+'</option>').join('');
  return '<form class="cultivation-form" data-form="focus"><fieldset class="focus-modes"><legend>Chế độ</legend>'+
    '<label><input type="radio" name="mode" value="pomodoro" '+(p.mode==='pomodoro'?'checked':'')+'>Pomodoro</label>'+
    '<label><input type="radio" name="mode" value="continuous" '+(p.mode==='continuous'?'checked':'')+'>Liên tục</label></fieldset>'+
    '<div class="focus-presets" aria-label="Chọn mốc phút">'+focusPresets.map(n=>button(String(n),'focus-preset','data-i="'+n+'" aria-label="'+n+' phút" aria-pressed="'+(n===minutes)+'"')).join('')+'</div>'+
    '<div class="cultivation-fields"><label>Mốc tập trung (phút)<input id="focus-minutes" type="number" name="minutes" min="1" max="120" value="'+minutes+'" required></label>'+
    '<label>Nghỉ sau phiên (phút)<input type="number" name="rest" min="1" max="30" value="'+p.rest+'" required></label></div>'+
    '<label>Nhiệm vụ<select name="task"><option value="">Không liên kết</option>'+taskOptions+'</select></label>'+
    '<p class="detail">Pomodoro dừng ở mốc đã chọn. Liên tục đếm lên đến khi bạn kết thúc, tối đa 120 phút.</p>'+
    '<button type="submit" class="primary">Bắt đầu Bế quan</button></form>'+
    '<form data-form="rest" class="rest-quick"><label>Nghỉ ngay<select name="minutes">'+[...new Set([p.rest,5,10,15,20,30])].map(n=>timeChoice(n,p.rest)).join('')+'</select></label>'+
    '<button type="submit">Bắt đầu nghỉ</button></form>';
}
function controls(s,t,client){
  const id='data-id="'+esc(t.id)+'"';
  const linkedTask=t.phase==='focus'&&t.linked?s.tasks.find(row=>row.id===t.linked.id):null;
  const canDone=Boolean(linkedTask&&modeOf(linkedTask)==='check'&&canLinkFocus(s,linkedTask,new Date())&&(t.linked.day===today()||linkedTask.period==='once'));
  const doneBtn=canDone?button(icon('check')+' Xong việc','dayDone','data-id="'+esc(linkedTask.id)+'"'):'';
  if(!t.status)return '<p>Đang đọc phiên từ bản trước.</p>'+button('Xem lại phiên','focusRecover',id);
  if(t.status==='review'){
    const continueBtn=sparkReady(t)?button('Đà đã lên · Làm tiếp','dayContinue','data-id="'+esc(t.linked.id)+'" class="primary"'):'';
    return '<div class="focus-review"><p>Đã lưu <strong>'+durationText(Math.floor(t.elapsed/1000))+'</strong>.</p>'+
      (t.uncertain?'<p>Phiên bị gián đoạn. Nếu bạn có làm việc trong khoảng chưa ghi, hãy nhập số phút thực sự đã tập trung.</p>':'<p>Xác nhận phần thời gian vừa tập trung để ghi nhận tiến trình.</p>')+
      '<form data-form="focus-confirm" '+id+'>'+
      (t.uncertain>=60000?'<label>Số phút bổ sung<input name="extra" type="number" min="0" max="'+Math.floor(t.uncertain/60000)+'" value="0" required></label>':'')+
      '<button type="submit" class="'+(continueBtn?'':'primary')+'"'+(!t.elapsed&&t.uncertain<60000?' disabled':'')+'>Xác nhận thời gian</button></form>'+
      '<div class="focus-actions">'+continueBtn+(t.uncertain<60000?doneBtn:'')+
      button('Tiếp tục từ mốc đã lưu','focusResume',id+(t.elapsed>=(t.mode==='continuous'?120:t.duration)*60000?' disabled':''))+
      button('Bỏ phiên','focus-discard',id)+'</div></div>';
  }
  const other=t.status==='running'&&t.owner!==client,alive=Date.now()-t.at<=MAX_GAP_MS;
  return '<p class="detail">'+(other&&t.phase==='focus'?'Phiên đang chạy ở tab khác.':t.status==='paused'?'Đồng hồ đã tạm dừng.':t.phase==='rest'?'Đang tĩnh dưỡng.':'Đồng hồ có thể chạy ở tab nền khi trình duyệt vẫn hoạt động.')+'</p>'+
    '<div class="focus-actions">'+(other&&t.phase==='focus'?alive?button('Làm tiếp ở tab này','focusTake',id+' class="primary"'):button('Xem lại phiên','focusRecover',id):
      doneBtn+button(t.status==='paused'?'Tiếp tục':'Tạm dừng',t.status==='paused'?'focusResume':'focusPause',id+' class="primary"')+
      button(t.phase==='rest'?'Kết thúc nghỉ':'Kết thúc phiên','focusEnd',id))+'</div>'+
    '<details class="rest-adjust"><summary>Điều chỉnh giờ nghỉ</summary><form data-form="focus-rest-adjust" '+id+'>'+
      '<label>Số phút nghỉ<input name="minutes" type="number" min="1" max="30" value="'+focusPlan(s).rest+'" required></label><button>Lưu</button></form></details>';
}
function unfinished(s,id,rows){
  if(!rows.length)return '';
  const last=s.grants[id]?.task;
  rows.sort((a,b)=>Number(b.task.id===last)-Number(a.task.id===last));
  const cards=rows.map(({task,day,mode,seconds,count,remaining,minutes})=>{
    const attrs='data-id="'+esc(task.id)+'" data-day="'+day+'"';
    const detail=remaining!==null?'Còn '+remaining+' phút theo mục tiêu':
      task.minutes?'Dự kiến cho cả việc · '+task.minutes+' phút':'';
    return '<article class="focus-thread"><div><strong>'+esc(task.title)+'</strong>'+
      '<p>'+count+' phiên hôm nay · '+durationText(seconds)+'</p>'+
      (detail?'<p>'+detail+'</p>':'')+'</div><div class="row-actions">'+
      button('Chọn Pomodoro · '+minutes+' phút','focus-again',attrs)+
      (mode==='check'?button('Đã làm xong','focus-done',attrs+' data-title="'+esc(task.title)+'"'):'')+
      '</div></article>';
  });
  return '<section class="focus-threads"><h2>Việc còn dang dở</h2>'+cards[0]+
    (cards.length>1?'<details><summary>Còn '+(cards.length-1)+' việc đã tập trung hôm nay</summary>'+cards.slice(1).join('')+'</details>':'')+'</section>';
}
function latest(s,id){
  const row=s.grants[id];
  if(!row||row.type!=='focus')return '';
  return '<aside class="cultivation-result" role="status"><div><strong>Đã ghi phiên Bế quan</strong>'+
    '<p>'+durationText(row.seconds??row.minutes*60)+' · +'+(row.xp+(row.linkedXp??0))+' EXP · +'+(row.spirit+(row.linkedSpirit??0))+' linh lực</p>'+
    (row.taskTitle?'<p>'+(row.applied?'+'+row.applied+' phút vào ':'')+'“'+esc(row.taskTitle)+'”</p>':'')+'</div>'+button('Đóng','focus-result-close')+'</aside>';
}
function archive(s){
  const records=Object.entries(s.grants).filter(([,g])=>g.type==='focus').reverse()
    .sort(([,a],[,b])=>b.day.localeCompare(a.day));
  const rows=records.slice(0,30);
  const history=rows.map(([,g])=>'<li><time>'+g.day.split('-').reverse().join('/')+'</time><span>'+
    (g.seconds?durationText(g.seconds):g.minutes?g.minutes+' phút':'≥ '+g.xp+' phút')+
    (g.taskTitle?' · '+esc(g.taskTitle):'')+'</span><span>+'+g.xp+' EXP · +'+g.spirit+' linh lực'+
    (g.applied?' · '+g.applied+' phút vào sổ':'')+'</span></li>').join('');
  return '<div class="cultivation-extra"><details><summary>Lịch sử tập trung'+(records.length?' · '+records.length+' phiên':'')+
    '</summary>'+(history?'<ol class="focus-history">'+history+'</ol>':'<p>Chưa có phiên nào được xác nhận.</p>')+
    (records.length>30?'<p class="detail">30 phiên gần nhất. Các phiên cũ vẫn nằm trong bản sao tiến trình.</p>':'')+'</details>'+
    '<details><summary>Mốc tu luyện · '+Math.floor(s.seconds/60)+' phút</summary><ol class="focus-milestones">'+focusMilestones.map(([h,name])=>
      '<li data-earned="'+(s.seconds>=h*3600)+'">'+icon(s.seconds>=h*3600?'check':'crest')+' <b>'+h+' giờ</b> '+name+'</li>').join('')+'</ol></details>'+
    '<details><summary>Phương thức tu luyện</summary><ul class="cultivation-methods">'+cultivationMethods.map((method,i)=>
      '<li>'+icon(method.icon)+'<div><strong>'+method.name+'</strong><p>'+method.detail+'</p>'+
      (i>=1&&i<=3?button('Ghi mục tiêu','focus-practice','data-i="'+i+'"'):'')+'</div></li>').join('')+'</ul></details></div>';
}
function soundControls(s,prefs){
  const switches=[['soundWater','Tiếng suối'],['soundRain','Tiếng mưa'],['soundWind','Gió và trúc'],
    ['soundWildlife','Chim và côn trùng'],['soundBell','Chuông nhẹ']];
  return '<details class="cultivation-sound"><summary>Âm thanh</summary>'+
    button(s.muted?'Bật âm thanh':'Tắt âm thanh','sound','aria-pressed="'+!s.muted+'"')+
    '<label>Âm lượng<input data-pref="volume" type="range" min="0" max="100" value="'+(prefs?.volume??55)+'"></label>'+
    '<label>Lớp âm<select data-pref="ambience">'+[['off','Tắt nền'],['forest','Thiên nhiên'],['music','Nhạc nền'],['both','Cả hai']].map(([id,label])=>
      '<option value="'+id+'"'+((prefs?.ambience??'off')===id?' selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
    '<div class="focus-audio-switches">'+switches.map(([id,label])=>'<label><input type="checkbox" data-pref="'+id+'"'+
      (prefs?.[id]!==false?' checked':'')+'>'+label+'</label>').join('')+'</div></details>';
}
export function focus(s,prefs={},ui={}){
  const t=s.timer,daily=dailySummary(s),now=new Date();
  const rows=t?[]:focusThreads(s,now);
  const selected=s.tasks.find(task=>task.id===ui.task&&canLinkFocus(s,task,now));
  const suggested=rows.find(row=>row.task===selected)?.minutes??suggestedFocus(s,selected,now);
  const seconds=t?timerDisplay(t,Date.now()):suggested*60;
  const minutes=t?(t.status==='review'?Math.floor(checkedMilliseconds(t,Date.now())/60000):t.duration):suggested;
  const title=t?.phase==='rest'?'Tĩnh dưỡng':ui.rite&&s.realm?.traceAt?'Dẫn khí Bạch Hoa':'Bế quan';
  const source=heroSrc(s.profile.avatar,'meditate',outfitOf(s.profile));
  const quiet=Boolean(ui.quiet&&t?.status==='running');
  const method=t?t.method:activeMethod(s);
  const motes='<div class="focus-glints" aria-hidden="true">'+Array.from({length:7},(_,i)=>'<i style="--x:'+(18+i*11)+'%;--shift:'+(i%2?1:-1)+';--delay:-'+(i*1.2)+'s"></i>').join('')+'</div>';
  return '<section class="focus cultivation" data-world data-quiet="'+quiet+'" data-active="'+(t?.status==='running')+ '">'+environment()+motes+
    '<header class="cultivation-header"><div><p class="eyebrow">Thôn Khởi Nguyên</p><h1>'+title+'</h1></div>'+
    '<div class="focus-top">'+(t?.status==='running'?button(quiet?'Hiện điều khiển':'Ẩn điều khiển','focus-quiet','aria-pressed="'+quiet+'"'):'')+
    soundControls(s,prefs)+'</div></header>'+
    '<div class="cultivation-stage"><figure class="cultivation-figure"><span class="focus-circle"></span><img src="'+source+'" alt="Lữ khách đang ngồi thiền" width="330" height="405"></figure>'+
    '<div class="cultivation-clockwork"><span class="eyebrow">'+(t?.linked?'Nhiệm vụ đang liên kết':t?.mode==='continuous'?'Tập trung liên tục':'Đồng hồ tập trung')+'</span>'+
    (t?.linked?'<h2>'+esc(t.linked.title)+'</h2>':'')+
    '<div id="clock" class="clock" role="timer" aria-label="'+(t?.mode==='continuous'||t?.status==='review'?'Thời gian đã ghi':'Thời gian còn lại')+'">'+clockText(seconds)+'</div>'+
    '<p class="cultivation-today">Hôm nay · '+(daily.estimated?'≥ ':'')+durationText(daily.focusSeconds)+'</p>'+
    (method?'<p class="detail">'+(t?'Công pháp phiên này':'Công pháp phiên kế tiếp')+' · '+daoMethods[method].name+'</p>':'')+
    (t?.phase==='rest'?'':'<p class="focus-preview" data-focus-preview>'+preview(s,minutes)+
      (t?.linked?.minutes?' · Chia theo phần thời gian ghi vào nhiệm vụ':'')+'</p>')+
    '</div></div>'+
    '<div class="cultivation-controls">'+(t?controls(s,t,ui.client):latest(s,ui.result)+unfinished(s,ui.result,rows)+plan(s,ui,suggested))+button('Xem công pháp','dao-visit')+'<p class="inline-error" data-focus-error role="alert"></p></div>'+
    archive(s)+'</section>';
}
export function updateFocusPreview(s,minutes){
  const element=document.querySelector('[data-focus-preview]');
  const form=document.querySelector('[data-form="focus"]');
  if(!element||!form)return;
  const key=form.querySelector('[name="task"]').value;
  const planned=Number.isFinite(minutes)?Math.max(1,Math.min(120,minutes)):25;
  const cache=key+'/'+planned;
  if(element.dataset.preview===cache)return;
  element.dataset.preview=cache;
  const task=s.tasks.find(row=>row.id===key);
  minutes=planned;
  element.textContent=preview(s,minutes)+(task&&modeOf(task)==='minutes'?' · Chia theo phần thời gian ghi vào nhiệm vụ':'');
}
