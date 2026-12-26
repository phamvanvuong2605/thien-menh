import {qmReviewCard} from './quan-menh-review.js';
import {chapMenhPage} from './chap-menh-plan.js';
import {todayPlan} from '../game/tu-than-planning.js';
import {todayPage,agendaPage,searchPage,projectRibbon,echoLink} from './tu-than-planning.js';
import {difficulties,periods,priorities} from '../game/content.js';
import {character} from '../game/character.js';
import {available,countsToday,current,entryOf,horizons,isRest,key,linkedProgress,modeOf,mondayOf,paused,progressOf,recurring,shiftDay,today} from '../game/tasks.js';
import {milestoneKey,milestonesOf} from '../game/journey.js';
import {dailySummary,goalReceipts,history,monthlySummary,weeklySummary} from '../game/journey-stats.js';
import {heroSrc,icon} from './art.js';
import {outfitOf} from '../game/identity.js';
import {bar,button,esc} from './markup.js';
import {displayNumber,formatDate,isPlan,planHint,units,weekContains,weekDate,weekLabel} from './journey-plans.js';
import {groveQuestPanel} from './grove/progression.js';

const number=new Intl.NumberFormat('vi-VN');
export const journeyTabs={today:'Hôm nay',planner:'Quỹ giờ',agenda:'7 ngày',goals:'Dài hạn',search:'Tìm',review:'Tổng kết',habits:'Thói quen',week:'Nhiệm vụ tuần',done:'Đã hoàn thành',journal:'Nhật ký hành trình',roleplay:'Nhập vai'};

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
    (isPlan(t)?planHint(s,t,d):'')+projectRibbon(s,t,d)+
    (t.notes?'<details class="journey-note"><summary>Ghi chú</summary><p>'+esc(t.notes)+'</p></details>':'')+
    '</div><div class="journey-row-actions">'+primary+
    (isPlan(t)?button('Chi tiết','task-plan',id+' data-week="'+esc(week??'')+'"'):'')+'<details class="quest-more"><summary aria-label="Thao tác với '+esc(t.title)+'">Thao tác</summary><div>'+
    (ready&&!grant?button('Bế quan cho việc này','focus-for',id):'')+button('Sửa','edit',id)+(week?button('Sao chép sang tuần sau','copyWeek',id+' data-week="'+esc(week)+'"')+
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
    const task=row.aggregate&&row.previousProgress===undefined?null:reversible.get(row.id);
    return '<li><time>'+formatDate(row.day)+'</time><div><strong>'+esc(row.title)+'</strong><p>'+esc(row.group)+
      (row.type==='milestone'?' · Mốc '+row.milestone:'')+'</p></div><span class="ledger-gain">'+
      (row.aggregate?'Đích dự án':row.goal?'Đã đóng góp':row.xp||row.stone||row.spirit?'+'+row.xp+' EXP · +'+row.stone+' linh thạch · +'+row.spirit+' linh lực':'Đã ghi nhận')+'</span>'+
      (task?button('Hoàn tác','undo','data-id="'+esc(task.id)+'"'):'')+'</li>';
  }).join('')+'</ol>':'<p class="journey-empty">Chưa có lần hoàn thành nào.</p>';
}
function durationOf(seconds){
  const min=Math.floor(seconds/60),sec=seconds%60;
  return [min||!sec?number.format(min)+' phút':'',sec?sec+' giây':''].filter(Boolean).join(' ');
}
function knownTime(seconds,unknown){
  return unknown?(seconds?'Ít nhất '+durationOf(seconds):'Chưa rõ thời lượng'):durationOf(seconds);
}
function metricDetails(s,sum){
  const receipts=goalReceipts(s,sum.start,sum.end);
  const buckets=sum.byTask.map(row=>'<li>'+esc(row.title)+' · <b>'+knownTime(row.seconds,row.unknown)+'</b></li>');
  return (sum.unknown?'<p class="detail">'+sum.unknown+' phiên cũ thiếu thời lượng, không quy đổi từ EXP.</p>':'')+
    (sum.legacyMinutes?'<p class="detail">'+sum.legacyMinutes+' phiên cũ chỉ ghi đến phút.</p>':'')+
    (sum.pairs?'<p class="journey-meta">'+sum.pairs+' phiên có dự tính: '+durationOf(sum.plannedSeconds)+' · thực tế '+durationOf(sum.pairedSeconds)+'</p>':'')+
    (sum.civilFallback?'<p class="detail">'+sum.civilFallback+' phiên chưa đủ dữ kiện tách theo ngày. Thời lượng đã biết vẫn nằm ở ngày kết thúc.</p>':'')+
    (sum.overnight?'<p class="detail">Phiên qua đêm: tách thời gian theo ngày đã làm khi đủ dữ kiện; tiến độ vẫn thuộc kỳ của việc đã chọn.</p>':'')+
    (receipts.length?'<p><strong>Đã góp vào mục tiêu dài hạn</strong></p><ul>'+receipts.map(({task,amount})=>
      '<li>'+esc(task.title)+' · <b>'+displayNumber(task,amount)+' '+esc(units(task))+'</b></li>').join('')+'</ul>'+
      (receipts.some(({task,amount})=>amount>task.target)?'<p class="journey-meta">Số góp có thể vượt đích. Tiến độ tối đa là chỉ tiêu.</p>':''):'')+
    (buckets.length?'<details><summary>Thời gian tập trung theo việc</summary><ul>'+buckets.join('')+'</ul></details>':'')+
    (sum.groups.length?'<details><summary>Số lần hoàn thành theo nhóm</summary><ul>'+sum.groups.map(([group,count])=>'<li>'+esc(group)+' · <b>'+count+'</b></li>').join('')+'</ul></details>':'')+
    (sum.arrivals.length?'<details open><summary>Đích đạt được · '+sum.arrivals.length+'</summary><ul>'+sum.arrivals.map(row=>'<li>'+esc(row.title)+'</li>').join('')+'</ul></details>':'');
}
function rangeMarkup(s,stats,weekly){
  return '<section class="journey-stats panel" data-review="'+(weekly?'week':'month')+'"><h2>'+(weekly?'Tuần này':'Tháng này')+'</h2>'+
    '<p class="journey-meta">'+(stats.start===stats.end?formatDate(stats.start):formatDate(stats.start)+' đến '+formatDate(stats.end))+'</p>'+
    '<p><b>'+stats.completed.length+'</b> lần hoàn thành · Tập trung <strong>'+knownTime(stats.focusSeconds,stats.unknown)+'</strong></p>'+
    (stats.total?'<p class="journey-meta">'+stats.done+' / '+stats.total+' kỳ lặp đã xong theo lịch hiện có (không cộng thêm vào số việc).</p>':'')+
    (weekly&&stats.days.length>1&&stats.completed.length?'<div class="journey-week-cells" aria-label="Số lần hoàn thành từng ngày">'+stats.days.map(({day,done},i)=>
      '<div title="'+formatDate(day)+'"><small>'+(i===6?'CN':'T'+(i+2))+'</small><b>'+done+'</b></div>').join('')+'</div>':'')+
    metricDetails(s,stats)+'</section>';
}
function statsMarkup(s,d){
  const week=weeklySummary(s,d),month=monthlySummary(s,d);
  const tasksById=new Map(s.tasks.map(t=>[t.id,t]));
  return rangeMarkup(s,week,true)+rangeMarkup(s,month,false)+
    (week.goals.length?'<section class="journey-stats panel"><h2>Tiến độ dài hạn hiện tại</h2><ul>'+week.goals.map(goal=>{
      const task=tasksById.get(goal.id);
      return '<li>'+esc(goal.title)+' · <b>'+displayNumber(task,goal.value)+' / '+displayNumber(task,goal.target)+' '+esc(units(task))+'</b> '+
        button('Chi tiết','task-plan','data-id="'+esc(goal.id)+'" aria-label="Chi tiết '+esc(goal.title)+'"')+'</li>';
    }).join('')+'</ul></section>':'');
}
function openToday(s,d){
  const day=today(d),{open}=todayPlan(s,d);
  const tomorrow=day<'9999-12-24'?button('Xem ngày mai','tt-date','data-day="'+shiftDay(day,1)+'"'):'';
  if(!open.length)return '<p>Không còn việc mở trong danh sách hôm nay.</p>'+tomorrow;
  const work=open.filter(countsToday),markers=open.length-work.length;
  const due=work.filter(t=>t.due&&t.due<=day).length;
  const reserved=new Set(s.chapMenh?.days[day]?.blocks.map(b=>b.id));
  const rows=open.slice(0,3).map(t=>{
    const id='data-id="'+esc(t.id)+'"',past=t.due&&t.due<day;
    const when=!t.due?'':past?' · Qua hạn '+formatDate(t.due):t.due===day?' · Hạn hôm nay':' · Hạn '+formatDate(t.due);
    let action='';
    if(isPlan(t))action=button('Chi tiết','task-plan',id);
    else if(reserved.has(t.id))action=button('Xem giờ đã giữ','cm-ui','data-cm="day" data-day="'+day+'"');
    else if(t.period==='once'&&s.timer?.linked?.id!==t.id){
      action=past||t.due===day?button('Sửa hạn','edit',id):button('Hẹn lại','tt-move',id);
    }
    return '<li>'+esc(t.title)+when+' '+action+'</li>';
  });
  return '<p><strong>'+work.length+' việc còn mở hôm nay</strong>'+(due?' · '+due+' đến hạn hoặc qua hạn':'')+
    (markers?' · '+markers+' mốc/hạn riêng':'')+'</p><ul>'+rows.join('')+'</ul>'+
    button(open.length>3?'Xem tất cả trong Hôm nay':'Về danh sách hôm nay','journey-tab','data-id="today"')+tomorrow;
}
function summaryMarkup(s,d,compact=false){
  const sum=dailySummary(s,d),c=character(s);
  const attr=Object.entries(sum.attributes).map(([field,count])=>'<li>'+esc(field)+' <b>+'+count+'</b></li>').join('');
  const growth='<p>Cấp '+c.level+' · '+c.xpInLevel+' / 75 EXP</p>'+bar(c.xpInLevel,75,'Tiến độ nhân vật')+
    '<p>+'+sum.xp+' EXP · +'+sum.stone+' linh thạch</p>'+
    (attr?'<details><summary>Thuộc tính phát triển</summary><ul>'+attr+'</ul></details>':'');
  return '<section class="'+(compact?'journey-stats':'journey-recap')+' panel" data-review="day">'+
    (compact?'':'<div class="recap-art"><img src="'+heroSrc(s.profile.avatar,'meditate',outfitOf(s.profile))+'" alt="" width="240" height="280"></div>')+
    '<div>'+(compact?'':'<p class="eyebrow">'+formatDate(sum.day)+'</p>')+'<h2>Tổng kết hôm nay</h2><div class="recap-values">'+
    '<span><b>'+sum.completed.length+'</b> lần hoàn thành</span><span><b>'+knownTime(sum.focusSeconds,sum.unknown)+'</b> tập trung</span></div>'+
    metricDetails(s,sum)+
    (sum.completed.length?'<details><summary>Những việc đã hoàn thành</summary><ul>'+sum.completed.map(row=>'<li>'+esc(row.title)+'</li>').join('')+'</ul></details>':'')+
    (sum.milestones.length?'<details open><summary>Cột mốc hôm nay</summary><ul>'+sum.milestones.map(row=>'<li>'+esc(row.title)+' · '+row.milestone+'</li>').join('')+'</ul></details>':'')+
    (compact?openToday(s,d)+'<details><summary>Hành trình tu luyện</summary>'+growth+'</details>':growth)+
    '</div></section>';
}
// Deliberately separate from journal(): review needs no diary access.
export function reviewMarkup(s,d=new Date()){
  return '<div style="overflow-wrap:anywhere">'+summaryMarkup(s,d,true)+qmReviewCard(s,d)+statsMarkup(s,d)+'</div>';
}
function journal(s,d){
  const day=today(d),oldNotes=Object.entries(s.diary).filter(([key])=>key!==day).sort(([a],[b])=>b.localeCompare(a));
  return summaryMarkup(s,d)+'<form class="panel journey-diary" data-form="diary" data-day="'+day+'"><label for="diary-notes">Ghi lại hôm nay</label>'+
    '<textarea name="text" id="diary-notes" maxlength="1400" rows="3" placeholder="Điều gì đáng nhớ hôm nay?">'+esc(s.diary[day]??'')+'</textarea>'+
    '<p data-diary-error role="alert" class="inline-error"></p>'+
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
    habits:t=>['daily','weekdays','monthly','interval'].includes(t.period),
    week:t=>weekContains(t,week),
    goals:t=>t.period==='long'&&(filter==='all'||t.horizon===filter)
  };
  const day=today(d);
  const {done,arrivals}=todayPlan(s,d);
  const motto=active==='review'?'Thời gian theo ngày thực làm khi xác định được. Tiến độ theo lần ghi còn hiệu lực.':active==='roleplay'?'Tiến độ trong thế giới Thiên Mệnh.':
    isRest(s,day)?'Hôm nay có lịch nghỉ. Thành quả đã ghi vẫn được giữ.':done.length+' việc xong hôm nay'+(arrivals.length?' · '+arrivals.length+' đích đạt được':'');
  const pages=['today','planner','goals','search','review'];
  const more=!pages.includes(active);
  return '<section class="journey-book" data-journey-tab="'+active+'"><header class="journey-header"><div>'+
    '<span class="eyebrow">'+formatDate(day)+'</span><h1>Sổ hành trình</h1><p>'+motto+'</p></div><div class="journey-header-actions">'+
    (active==='roleplay'?'':button(add,'add','class="tt-soft"')+button('Lịch nghỉ','plan-rest')+(active==='habits'?button('Thêm nhóm','new-group'):''))+'</div></header>'+
    '<nav class="journey-tabs" aria-label="Trang sổ hành trình" data-expanded="'+more+'">'+Object.entries(journeyTabs).map(([id,label])=>
      button(label,'journey-tab','data-id="'+id+'" data-more="'+!pages.includes(id)+'" aria-pressed="'+(active===id)+'"')).join('')+
      button('Khác','tt-menu','aria-expanded="'+more+'"')+'</nav>'+toolbar+
    '<div class="journey-page">'+(active==='today'||active==='habits'?restList(s,d):'')+
    (active==='today'?todayPage(s,d,planning):active==='agenda'?agendaPage(s,d,planning):active==='search'?searchPage(s,d,planning):
     active==='planner'?chapMenhPage(s,d,planning):active==='review'?reviewMarkup(s,d):active==='roleplay'?groveQuestPanel(s):active==='done'?historyList(s,d):active==='journal'?echoLink(s,d)+journal(s,d):
      (active==='goals'?'<div class="tt-tools">'+button('Tạo dự án','tt-project','class="primary"')+echoLink(s,d)+'</div>':'')+
      taskList(s,s.tasks.filter(filters[active]),active==='week'?weekDate(week,d):d,
        active==='today'?'Chưa có mục tiêu nào cần ghi hôm nay.':active==='week'||active==='goals'?
          '<p>'+(active==='week'?'Đặt một chỉ tiêu vừa sức cho tuần đã chọn. Bạn có thể góp từng ngày hoặc ghi trực tiếp.':'Chọn một mục tiêu và chia thành các mốc có thể theo dõi.')+'</p>'+
          button(add,'add','class="primary"'):'Trang sổ này đang trống.',active==='week'?week:null,d))+'</div></section>';
}
