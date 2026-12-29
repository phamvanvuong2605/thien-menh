import {difficulties,periods,priorities} from '../game/content.js';
import {character,inventory} from '../game/character.js';
import {available,countsToday,current,entryOf,horizons,isRest,key,linkedProgress,modeOf,mondayOf,paused,progressOf,recurring,today} from '../game/tasks.js';
import {milestoneKey,milestonesOf} from '../game/journey.js';
import {dailySummary,history,weeklySummary} from '../game/journey-stats.js';
import {heroSrc,icon} from './art.js';
import {outfitOf} from '../game/identity.js';
import {bar,button,esc} from './markup.js';
import {displayNumber,formatDate,isPlan,planHint,units,weekContains,weekDate,weekLabel} from './journey-plans.js';
import {composer,dayBook,dayUI} from './dong-ngay.js';
import {bigPage} from './khai-nguyen.js';
import {groveQuestPanel} from './grove/progression.js';

const number=new Intl.NumberFormat('vi-VN');
export const journeyTabs={today:'Hôm nay',lon:'Việc lớn',habits:'Thói quen',week:'Nhiệm vụ tuần',goals:'Dài hạn',done:'Đã hoàn thành',journal:'Nhật ký hành trình',roleplay:'Nhập vai'};

function titleOfGroup(state,task){
  return state.groups.find(group=>group.id===task.group)?.name??task.field;
}
function scheduleLabel(task){
  if(task.period==='weekdays')return task.weekdays.map(i=>i===0?'CN':'T'+(i+1)).join(' · ');
  if(task.period==='interval')return 'Mỗi '+task.repeatEvery+' ngày';
  if(task.period==='long')return 'Mục tiêu '+horizons[task.horizon??'custom'].toLocaleLowerCase('vi');
  return periods[task.period];
}
function disabledReason(state,task,d){
  const day=today(d);
  if(paused(task))return 'Đang tạm dừng';
  if(task.skips?.includes(day))return 'Đã bỏ qua hôm nay';
  if(task.start&&task.start>day)return 'Bắt đầu '+formatDate(task.start);
  return recurring(task)&&isRest(state,day)?'Ngày nghỉ':'Ngoài lịch hôm nay';
}
function stepsMarkup(task,checked,disabled){
  const id='data-id="'+esc(task.id)+'"';
  return '<ul class="quest-steps">'+task.steps.map((step,i)=>{
    const done=checked.includes(i);
    return '<li>'+button(icon(done?'check':'crest')+' '+esc(step),'step',id+' data-i="'+i+'" aria-pressed="'+done+'"'+(disabled?' disabled':''))+'</li>';
  }).join('')+'</ul>';
}
function taskRow(s,t,d,week,now){
  const past=week&&week!==mondayOf(now);
  const grant=current(s,t,d),ready=!past&&available(t,d,s);
  const id='data-id="'+esc(t.id)+'"';
  const mode=modeOf(t),value=progressOf(s,t,d),progress=entryOf(t,d);
  const linked=s.tasks.find(candidate=>candidate.id===t.goal);
  const points=milestonesOf(t);
  const due=t.due?(t.due<today(d)&&!grant?'Quá hạn ':'Hạn ')+formatDate(t.due):'';
  const label=grant?'Đã hoàn thành':past?'Ngoài tuần hiện tại':ready?'Trong lịch':disabledReason(s,t,d);
  const metadata=[scheduleLabel(t),due,t.minutes?t.minutes+' phút dự kiến':''].filter(Boolean).map(esc);
  const primary=past||grant&&t.period==='weekly'&&grant.previousProgress===undefined&&linkedProgress(s,t,d)>0?'':grant?button('Hoàn tác','undo',id):!ready||mode==='steps'?'':mode==='check'?
    button('Hoàn thành','complete',id+' class="primary"'):button('Ghi tiến độ','advance',id+' class="primary"');
  const toggleSkip=!past&&recurring(t)&&!grant&&(ready||t.skips?.includes(today(d)))?
    button(t.skips?.includes(today(d))?'Khôi phục hôm nay':'Bỏ qua hôm nay','skip',id):'';
  const reduce=!past&&mode!=='check'&&mode!=='steps'&&!grant&&progress.value>0?button('Giảm tiến độ','decrease',id):'';
  return '<article class="task journey-task'+(grant?' task-done':'')+'" data-task-row="'+esc(t.id)+'">'+
    '<div class="task-mark">'+icon(grant?'check':'crest')+'</div><div class="task-text">'+
    '<p class="journey-tags">'+esc(titleOfGroup(s,t))+' · '+esc(t.priority)+' · '+esc(difficulties[t.difficulty])+'</p><h3>'+esc(t.title)+'</h3>'+
    '<p class="journey-meta">'+metadata.join(' · ')+'</p>'+
    (t.description?'<p class="journey-description">'+esc(t.description)+'</p>':'')+
    '<p class="journey-state" data-complete="'+Boolean(grant)+'">'+label+(grant?.xp?' · +'+grant.xp+' EXP':'')+'</p>'+
    (mode!=='check'?bar(value,t.target,'Tiến độ '+esc(t.title))+'<p class="journey-meta">'+displayNumber(t,value)+' / '+displayNumber(t,t.target)+' '+esc(units(t))+'</p>':'')+
    (mode==='steps'?stepsMarkup(t,progress.steps,Boolean(grant)||!ready):'')+
    (points.length?'<ol class="quest-milestones">'+points.map(point=>'<li data-done="'+Boolean(s.grants[milestoneKey(t,point)])+'">'+
      icon(s.grants[milestoneKey(t,point)]?'check':'crest')+' '+displayNumber(t,point)+' '+esc(units(t))+'</li>').join('')+'</ol>':'')+
    (linked?'<p class="journey-meta">'+(t.flow==='actual'?'Góp theo tiến độ':'Góp '+displayNumber(linked,t.contribution)+' '+esc(units(linked))+' khi hoàn thành')+' → '+esc(linked.title)+'</p>':'')+
    (isPlan(t)?planHint(s,t,d):'')+
    (t.notes?'<details class="journey-note"><summary>Ghi chú</summary><p>'+esc(t.notes)+'</p></details>':'')+
    '</div><div class="journey-row-actions">'+primary+
    (ready&&!grant&&!s.timer?button('Bế quan','focus-for',id+' aria-label="Bế quan cho việc '+esc(t.title)+'"'):'')+
    (isPlan(t)?button('Chi tiết','task-plan',id+' data-week="'+esc(week??'')+'"'):'')+'<details class="quest-more"><summary aria-label="Thao tác với '+esc(t.title)+'">Thao tác</summary><div>'+
    button('Sửa','edit',id)+(week?button('Sao chép sang tuần sau','copyWeek',id+' data-week="'+esc(week)+'"')+
      (past&&week<mondayOf(now)&&!grant?button('Chuyển phần còn lại','carryWeek',id+' data-week="'+esc(week)+'"'):''):button('Sao chép','copy',id))+
      button(paused(t)?'Tiếp tục':'Tạm dừng','pause',id)+toggleSkip+reduce+
    button('Xóa','delete',id+' class="quiet"')+'</div></details></div></article>';
}
function taskList(s,list,d,empty,week,now=d){
  const sorted=[...list].sort((a,b)=>Number(Boolean(current(s,a,d)))-Number(Boolean(current(s,b,d)))||
    Number(!available(a,d,s))-Number(!available(b,d,s))||
    priorities.indexOf(b.priority)-priorities.indexOf(a.priority)||(a.due||'9999').localeCompare(b.due||'9999')||a.title.localeCompare(b.title,'vi'));
  return sorted.length?'<div class="journey-list">'+sorted.map(t=>taskRow(s,t,d,week,now)).join('')+'</div>':'<div class="journey-empty">'+empty+'</div>';
}
function restList(state,d){
  const ranges=state.rest.filter(r=>r.to>=today(d)).sort((a,b)=>a.from.localeCompare(b.from));
  return ranges.length?'<details class="journey-rest-list"><summary>Lịch nghỉ đã lên</summary><ul>'+ranges.map(({from,to})=>
    '<li><span>'+formatDate(from)+(from===to?'':' – '+formatDate(to))+'</span>'+button('Bỏ lịch','rest-remove','data-from="'+from+'" data-to="'+to+'"')+'</li>').join('')+'</ul></details>':'';
}
function historyList(s,d){
  const rows=history(s).filter(row=>row.type==='task'||row.type==='milestone');
  const reversible=new Map(s.tasks.filter(t=>current(s,t,d)).map(t=>[key(t,d),t]));
  return rows.length?'<ol class="journey-ledger">'+rows.map(row=>{
    const task=reversible.get(row.id);
    return '<li><time>'+formatDate(row.day)+'</time><div><strong>'+esc(row.title)+'</strong><p>'+esc(row.group)+
      (row.type==='milestone'?' · Mốc '+row.milestone:'')+'</p></div><span class="ledger-gain">'+
      (row.goal?'Đã đóng góp':row.xp||row.stone||row.spirit?'+'+row.xp+' EXP · +'+row.stone+' linh thạch · +'+row.spirit+' linh lực':'Đã ghi nhận')+'</span>'+
      (task?button('Hoàn tác','undo','data-id="'+esc(task.id)+'"'):'')+'</li>';
  }).join('')+'</ol>':'<p class="journey-empty">Chưa có lần hoàn thành nào.</p>';
}
function statsMarkup(s,d){
  const stats=weeklySummary(s,d);
  return '<section class="journey-stats panel"><h2>Tuần này</h2><p>'+stats.done+' / '+stats.total+
    ' kỳ lặp theo lịch đã hoàn thành · '+(stats.total?Math.round(stats.done/stats.total*100)+'%':'Chưa đến lịch')+'</p>'+
    '<div class="journey-week-cells">'+stats.days.map(({day,done})=>
      '<div><small>'+formatDate(day).slice(0,5)+'</small><b>'+done+'</b></div>').join('')+'</div>'+
    '<p>Tổng tập trung <strong>'+number.format(Math.floor(s.seconds/60))+' phút</strong></p>'+
    (stats.groups.length?'<h3>Lần hoàn thành theo nhóm</h3><ul>'+stats.groups.map(([group,count])=>'<li>'+esc(group)+' <b>'+count+'</b></li>').join('')+'</ul>':'')+
    (stats.goals.length?'<h3>Tiến độ dài hạn</h3><ul>'+stats.goals.map(goal=>'<li>'+esc(goal.title)+' <b>'+goal.value+' / '+goal.target+'</b></li>').join('')+'</ul>':'')+
    '</section>';
}
function summaryMarkup(s,d){
  const sum=dailySummary(s,d),c=character(s);
  const attr=Object.entries(sum.attributes).map(([field,count])=>'<li>'+esc(field)+' <b>+'+count+'</b></li>').join('');
  return '<section class="journey-recap panel"><div class="recap-art"><img src="'+heroSrc(s.profile.avatar,'meditate',outfitOf(s.profile))+'" alt="" width="240" height="280"></div>'+
    '<div><p class="eyebrow">'+formatDate(sum.day)+'</p><h2>Tổng kết hôm nay</h2><div class="recap-values">'+
    '<span><b>'+sum.completed.length+'</b> hoàn thành</span><span><b>'+(sum.estimated?'≥ ':'')+sum.focus+'</b> phút tập trung</span>'+
    '<span><b>+'+sum.xp+'</b> EXP</span><span><b>+'+sum.stone+'</b> linh thạch</span></div>'+
    '<p>Cấp '+c.level+' · '+c.xpInLevel+' / 75 EXP</p>'+bar(c.xpInLevel,75,'Tiến độ nhân vật')+
    (sum.completed.length?'<details><summary>Những việc đã hoàn thành</summary><ul>'+sum.completed.map(row=>'<li>'+esc(row.title)+'</li>').join('')+'</ul></details>':'')+
    (attr?'<details><summary>Thuộc tính phát triển</summary><ul>'+attr+'</ul></details>':'')+
    (sum.milestones.length?'<details open><summary>Cột mốc hôm nay</summary><ul>'+sum.milestones.map(row=>'<li>'+esc(row.title)+' · '+row.milestone+'</li>').join('')+'</ul></details>':'')+
    '</div></section>';
}
function journal(s,d){
  const day=today(d),oldNotes=Object.entries(s.diary).filter(([key])=>key!==day).sort(([a],[b])=>b.localeCompare(a));
  return summaryMarkup(s,d)+'<form class="panel journey-diary" data-form="diary"><label for="diary-notes">Ghi lại hôm nay</label>'+
    '<textarea name="text" id="diary-notes" maxlength="1400" rows="3" placeholder="Điều gì đáng nhớ hôm nay?">'+esc(s.diary[day]??'')+'</textarea>'+
    '<button type="submit" class="primary">Lưu nhật ký</button></form>'+
    (s.realm?'<article class="panel block"><h3>Ngộ Linh</h3><p>Đã nhập Luyện Khí với '+s.realm.foundation.tuvi+' tu vi.</p>'+
      (s.realm.traceAt?'<p>Đã ghi Dấu mạch Bạch Hoa.</p>':'')+'</article>':'')+statsMarkup(s,d)+
    (oldNotes.length?'<section class="panel journey-stats"><h2>Ghi chép trước đây</h2>'+oldNotes.map(([date,note])=>
      '<details><summary>'+formatDate(date)+'</summary><p class="diary-saved">'+esc(note)+'</p></details>').join('')+'</section>':'')+
    '<details class="panel journey-stats"><summary>Lịch sử hoạt động</summary><ul>'+s.log.slice(0,30).map(item=>
      '<li><time>'+esc(new Date(item.at).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}))+'</time> '+esc(item.message)+'</li>').join('')+'</ul></details>';
}
export function tasks(s,tab='today',d=new Date(),planning={}){
  const active=Object.hasOwn(journeyTabs,tab)?tab:'today';
  const week=planning.week??mondayOf(d),filter=planning.filter??'all';
  const add=active==='week'?'Thêm nhiệm vụ tuần':active==='goals'?'Thêm mục tiêu dài hạn':'Thêm mục tiêu';
  const toolbar=active==='week'?'<div class="plan-toolbar"><div><strong>'+weekLabel(week,d)+'</strong></div><div>'+
    button('Tuần trước','journey-week','data-i="-1"')+button('Tuần này','journey-week','data-i="0"')+
    button('Tuần sau','journey-week','data-i="1"')+'</div></div>':active==='goals'?
    '<div class="plan-toolbar"><label>Khung thời gian <select data-journey-filter>'+
    Object.entries({all:'Tất cả',...horizons}).map(([key,label])=>'<option value="'+key+'" '+(filter===key?'selected':'')+'>'+label+'</option>').join('')+
    '</select></label></div>':'';
  const filters={
    today:t=>{if(t.lon)return false;const grant=current(s,t,d);return grant?grant.day===today(d):(countsToday(t)&&(t.period==='once'||available(t,d,s)))||Boolean(t.due&&t.due<=today(d));},
    habits:t=>['daily','weekdays','monthly','interval'].includes(t.period),
    week:t=>weekContains(t,week),
    goals:t=>t.period==='long'&&(filter==='all'||t.horizon===filter)
  };
  const day=today(d);
  const doneToday=Object.values(s.grants).filter(g=>g.type==='task'&&g.day===day).length;
  const motto=active==='roleplay'?'Tiến độ trong thế giới Thiên Mệnh.':active==='lon'?'Việc kéo dài nhiều ngày, mỗi ngày một phần.':
    isRest(s,day)?'Hôm nay có lịch nghỉ. Thành quả đã ghi vẫn được giữ.':doneToday+' mục tiêu đã hoàn thành hôm nay';
  const guide=active==='today'&&!s.grants['battle:0']&&inventory(s).includes('sword')&&!s.equipped.weapon?
    '<p class="journey-guide">Mộc Kiếm đã vào túi. '+button('Mở túi đồ','nav','data-target="bag"')+'</p>':'';
  return '<section class="journey-book" data-journey-tab="'+active+'"><header class="journey-header"><div>'+
    '<span class="eyebrow">'+formatDate(day)+'</span><h1>Sổ hành trình</h1><p>'+motto+'</p></div><div class="journey-header-actions">'+
    (active==='roleplay'||active==='lon'?'':button(add,'add',active==='today'?'':'class="primary"')+button('Lịch nghỉ','plan-rest')+button('Thêm nhóm','new-group'))+'</div></header>'+
    '<nav class="journey-tabs" aria-label="Trang sổ hành trình">'+Object.entries(journeyTabs).map(([id,label])=>
      button(label,'journey-tab','data-id="'+id+'" aria-pressed="'+(active===id)+'"')).join('')+'</nav>'+toolbar+
    '<div class="journey-page">'+(active==='today'?'':guide)+(active==='today'||active==='habits'?restList(s,d):'')+
    (active==='roleplay'?groveQuestPanel(s):active==='lon'?composer(s,d,true,'Ví dụ: Viết luận văn 60 giờ trong 20 ngày',true)+bigPage(s,d):active==='today'?composer(s,d,true)+dayBook(s,d)+
      '<details class="day-shelf day-all" data-shelf="all"'+(dayUI.shelves.all?' open':'')+'><summary>Mọi mục tiêu trong lịch hôm nay</summary>'+
      taskList(s,s.tasks.filter(filters.today),d,'Chưa có mục tiêu nào cần ghi hôm nay.',null,d)+'</details>'+guide:active==='done'?historyList(s,d):active==='journal'?journal(s,d):
      taskList(s,s.tasks.filter(filters[active]),active==='week'?weekDate(week,d):d,
        active==='week'||active==='goals'?
          '<p>'+(active==='week'?'Đặt một chỉ tiêu vừa sức cho tuần đã chọn. Bạn có thể góp từng ngày hoặc ghi trực tiếp.':'Chọn một mục tiêu và chia thành các mốc có thể theo dõi.')+'</p>'+
          button(add,'add','class="primary"'):'Trang sổ này đang trống.',active==='week'?week:null,d))+'</div></section>';
}
