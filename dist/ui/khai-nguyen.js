// Giao diện việc lớn: hôm nay làm phần nào, có kịp không, và khi không kịp thì gỡ bằng cách nào.
import {daysBetween,shiftDay,today,dayDate} from '../game/tasks.js';
import {dayName,spanLabel} from '../game/doc-viec.js';
import {writeParts} from '../game/doc-viec-lon.js';
import {QUOTAS,SIZES,allFit,bigTasks,board,quotaOf,stuckOf,ways} from '../game/khai-nguyen.js';
import {button,esc} from './markup.js';
import {dayUI,undoMarkup} from './dong-ngay.js';

// Việc vừa làm xong một phần và nên hỏi lại phần còn lại. Chỉ sống trong phiên mở trang.
export const bigUI={ask:''};
const byId=(s,id)=>s.tasks.find(t=>t.id===id);
const idAttr=id=>'data-id="'+esc(id)+'"';
const quote=t=>'“'+esc(t.title)+'”';
export const shortDay=(day,now=today())=>Number(day.slice(8))+'/'+Number(day.slice(5,7))+(day.slice(0,4)!==now.slice(0,4)&&Math.abs(daysBetween(now,day))>183?'/'+day.slice(0,4):'');
export const doing=(label,ops,extra='')=>button(label,'kn-do','data-ops="'+esc(JSON.stringify([].concat(ops)))+'" '+extra);
export const form=(label,id,kind,extra='')=>button(label,'kn-form',(id?idAttr(id)+' ':'')+'data-kind="'+kind+'" '+extra);
const days=n=>n+' ngày',pastWeeks=n=>n<14?days(Math.max(1,n)):Math.round(n/7)+' tuần';

// ---- Một câu về một việc lớn ----
export function standing(s,b,r,now=b.now){
  const t=r.task,due=t.due?shortDay(t.due,now):'';
  switch(r.state){
    case 'hold': return t.lon.hold?.to?'Đang chờ tới '+shortDay(t.lon.hold.to,now)+'.':'Đang gác lại. Phần đã làm vẫn còn.';
    case 'blocked': return 'Chờ xong “'+byId(s,r.waiting).title+'”, mà việc ấy đang gác lại.';
    case 'overdue': return 'Đã qua hạn '+due+'. '+(r.finish?'Dự kiến xong '+shortDay(r.finish,now)+', mỗi ngày dành tới nửa sức để các hạn khác vẫn giữ được.':'Hãy đặt lại hạn hoặc gác lại.');
    case 'over': return 'Đã làm hết số giờ ước. Xong rồi, hay còn nữa?';
    case 'unknown': return ''+(r.spent?'Đã làm '+spanLabel(r.spent)+'. Giờ ước được phần còn lại chưa?':'Chưa rõ lớn chừng nào. Làm một buổi rồi hãy ước.')+(due?' Hạn '+due+'.':'');
    case 'late': return 'Không kịp hạn '+due+'.'+(r.earliest?' Sớm nhất là '+shortDay(r.earliest,now)+'.':'');
    case 'slow': return 'Trên giấy vẫn kịp, nhưng theo nhịp '+b.pace.days+' ngày gần đây, chừng '+spanLabel(b.pace.rate||0)+' mỗi ngày, thì tới '+due+' chưa xong'+(r.real?', khoảng '+shortDay(r.real,now)+' mới xong':'')+'.';
    case 'tight': return 'Dự kiến xong '+shortDay(r.finish,now)+(r.slack>0?', trước hạn '+days(r.slack):', đúng hạn')+'. Hơi sát: việc nặng hơn dự tính chút là trễ.';
    case 'open': return 'Không có hạn. Giữ chừng '+(t.lon.weekly??3)+' buổi mỗi tuần khi còn chỗ.'+(r.left&&r.finish?' Với nhịp này chừng '+pastWeeks(daysBetween(b.now,r.finish))+' thì xong.':'');
    default: return 'Dự kiến xong '+shortDay(r.finish,now)+(r.slack>0?', trước hạn '+days(r.slack):', đúng hạn')+'.';
  }
}
// Câu dưới tên việc ở phần Bây giờ: phần hôm nay, rồi việc lớn đang tới đâu.
export function shareLine(s,plan,job){
  const r=plan.big.byId.get(job.id),step=r.task.lon.steps?.[r.step];
  return '<b>Phần hôm nay còn '+spanLabel(job.need)+'.</b> '+(step?'Đang ở “'+esc(step.t)+'”. ':'')+esc(['unknown','over'].includes(r.state)?standing(s,plan.big,r):(r.left?'Cả việc còn chừng '+spanLabel(r.left)+'. ':'')+standing(s,plan.big,r));
}
const bad=r=>['late','slow'].includes(r.state);

// ---- Lối gỡ ----
export function waysMarkup(s,b,d=new Date()){
  const w=ways(s,b,d);
  if(!w)return '';
  const names=w.late.slice(0,3).map(id=>quote(byId(s,id))).join(', ');
  const head=w.hard?'Không đủ ngày cho mọi hạn':'Nhịp hiện tại chưa tới kịp';
  const fact=w.hard?(w.from>b.now?'Từ '+shortDay(w.from,b.now)+' tới ':'Tới ')+shortDay(w.edge,b.now)+' cần '+spanLabel(w.worst.need)+' mà chỉ có '+spanLabel(w.worst.have)+' dành được cho việc lớn, thiếu '+spanLabel(w.worst.missing)+'. '+(w.late.length>1?'Các việc trễ: ':'Việc trễ: ')+names+'.'+(s.khaiNguyen?.quota?'':' Sổ đang tạm tính nhiều nhất '+spanLabel(w.most)+' mỗi ngày, đổi được ở cuối trang.'):
    b.pace.days+' ngày gần đây trung bình '+spanLabel(b.pace.rate)+' mỗi ngày, tính cả ngày không làm. Giữ nhịp ấy thì '+names+' trễ hạn. Vẫn kịp nếu những ngày tới làm chừng '+spanLabel(w.need)+' mỗi ngày.'+(w.list.length?' Không giữ được nhịp ấy thì có các lối sau.':'');
  return '<section class="day-relief kn-ways" data-kn-ways><h3>'+head+'</h3><p>'+fact+'</p>'+
    (w.list.length?'<ul>'+w.list.map(o=>'<li>'+button(esc(o.title),'kn-way','data-ops="'+esc(JSON.stringify(o.ops))+'"')+'<span>'+esc(o.note)+'</span></li>').join('')+'</ul><p><small>Chưa có gì thay đổi cho tới khi bạn chọn. Chọn rồi vẫn hoàn tác được.</small></p>':
      w.hard?'<p>Không có thay đổi nào sổ dám chắc là đủ. '+(w.firm?'Mọi hạn này đều cứng, nên chỉ còn thu gọn khối lượng hoặc dành thêm giờ.':'Hãy ước lại khối lượng, gác bớt việc, hoặc đổi hạn ở từng việc bên dưới.')+'</p>':'')+'</section>';
}

// ---- Trong Hôm nay ----
export function bigBrief(s,b,d=new Date()){
  if(!b)return '';
  const today=b.rows.filter(r=>r.share>0),sum=today.reduce((n,r)=>n+Math.max(0,r.share-r.did),0),trouble=b.rows.filter(bad).sort((x,y)=>x.task.due<y.task.due?-1:1),over=b.rows.find(r=>r.state==='over'),past=b.rows.find(r=>r.state==='overdue');
  const near=b.rows.filter(r=>r.state==='tight');
  const line=trouble.length>1?trouble.length+' việc lớn khó kịp hạn, gần nhất là '+quote(trouble[0].task)+' '+shortDay(trouble[0].task.due,b.now)+'.':trouble.length?quote(trouble[0].task)+(trouble[0].state==='late'?' không kịp hạn ':' có thể trễ hạn ')+shortDay(trouble[0].task.due,b.now)+'.':
    over?quote(over.task)+' đã làm hết số giờ ước. Xong rồi, hay còn nữa?':today.length?(sum>0?'Hôm nay còn '+spanLabel(sum)+' cho '+(today.length>1?today.length+' việc lớn':quote(today[0].task)):'Phần việc lớn của hôm nay đã đủ')+'. '+(past?quote(past.task)+' đã qua hạn.':allFit(b)?near.length?'Mọi hạn còn kịp, '+quote(near[0].task)+' hơi sát.':'Mọi hạn đều kịp.':''):'Hôm nay không cần làm việc lớn nào.';
  return '<p class="kn-brief'+(trouble.length?' bad':'')+'"><span>'+line+'</span>'+button(trouble.length?'Xem lối gỡ':'Mở Việc lớn','kn-open','class="link"')+'</p>';
}
// Hỏi lại phần còn lại đúng lúc vừa làm xong một phần, là lúc người chơi biết rõ nhất.
export function askMarkup(s,b){
  const r=bigUI.ask&&b?.byId.get(bigUI.ask);
  if(!r||!r.job||r.state==='hold')return '';
  const left=r.left>=5?r.left:0,round=n=>Math.max(5,Math.round(n/(n>=300?30:5))*(n>=300?30:5)),set=(label,m)=>doing(label,{op:'left',id:r.id,m},'data-done="1"');
  return '<section class="kn-ask" role="status"><p><b>'+esc(r.task.title)+'</b>: '+(left?'còn chừng '+spanLabel(left)+', có đúng vậy không?':r.state==='over'?'đã làm đủ '+spanLabel(r.total)+' như ước. Xong rồi, hay còn nữa?':'giờ thì bạn thấy còn chừng bao nhiêu?')+'</p><div class="row-actions">'+
    (left?button('Đúng vậy','kn-ask-no')+set('Ít hơn, '+spanLabel(round(left*.7)),round(left*.7))+set('Nhiều hơn, '+spanLabel(round(left*1.4)),round(left*1.4)):
      r.state==='over'?button('Xong cả việc','dayDone',idAttr(r.id)+' class="primary"')+set('Còn một buổi',50)+set('Còn vài buổi, 3 giờ',180):SIZES.map(([m,label])=>set(label+', '+spanLabel(m),m)).join(''))+form('Nhập số giờ',r.id,'left')+(left?'':button('Chưa biết','kn-ask-no'))+'</div></section>';
}
export function stuckMarkup(s,b,d=new Date()){
  const x=stuckOf(s,b,d);
  if(!x)return '';
  const t=byId(s,x.id),calm=doing('Cứ để vậy',{op:'calm',id:t.id});
  return '<section class="kn-stuck" data-kn-stuck><p><b>'+esc(t.title)+'</b> '+(x.big?'đã '+x.days+' ngày chưa được chạm tới.':'đã được dời '+x.days+' lần.')+' Thường là vì một trong mấy lẽ này. Chọn cái gần nhất:</p><div class="row-actions">'+
    (x.big?form('Chưa biết bắt đầu từ đâu',t.id,'first')+form('Đang phải chờ',t.id,'wait')+form('Lớn hơn tôi nghĩ',t.id,'left')+doing('Chưa phải lúc, gác lại',{op:'hold',id:t.id,to:''}):
      button('Làm thử 10 phút ngay','kn-try',idAttr(t.id))+(t.minutes&&t.minutes<60?button('Đặt ngày giờ cụ thể','day-edit',idAttr(t.id)):form('Lớn hơn một buổi, chia ra',t.id,'make'))+button('Chưa phải lúc, để ngỏ','kn-later',idAttr(t.id))+button('Không cần nữa, xóa','delete',idAttr(t.id)))+calm+'</div></section>';
}

// ---- Trang Việc lớn ----
const wd=day=>['CN','T2','T3','T4','T5','T6','T7'][dayDate(day).getDay()];
function strip(s,b){
  const most=Math.max(60,...b.caps.slice(0,14),...b.plan.days.slice(0,14).map(x=>Object.values(x).reduce((a,c)=>a+c,0)));
  const hue=new Map(b.rows.map((r,i)=>[r.id,i%5])),ticked=(k,sum)=>!k&&sum>0&&b.rows.every(r=>r.share-r.did<10);
  return '<div class="kn-strip" role="group" aria-label="Hai tuần tới. Chạm một ngày để báo bận">'+b.days.slice(0,14).map((day,k)=>{
    const parts=Object.entries(b.plan.days[k]),sum=parts.reduce((n,[,m])=>n+m,0),off=s.khaiNguyen?.off?.[day],due=b.rows.filter(r=>r.task.due===day);
    const label=dayName(day,dayDate(b.now))+': '+(ticked(k,sum)?'đã làm đủ, ':'')+(sum?spanLabel(sum)+', '+parts.map(([id])=>byId(s,id).title).join(', '):b.caps[k]?'không có việc lớn':'không dành giờ cho việc lớn')+(due.length?'. Hạn '+due.map(r=>r.task.title).join(', '):'');
    return '<button type="button" data-action="kn-form" data-kind="day" data-day="'+day+'" class="'+(k?'':'now ')+(off!==undefined?'off ':'')+(ticked(k,sum)?'done ':'')+(b.caps[k]?'':'none')+'" aria-label="'+esc(label)+'"><b>'+wd(day)+'</b><small>'+Number(day.slice(8))+'</small><span class="kn-bar" aria-hidden="true">'+
      parts.map(([id,m])=>'<i class="hue'+hue.get(id)+'" style="height:'+Math.max(6,Math.round(m/most*100))+'%"></i>').join('')+'</span><em>'+(ticked(k,sum)?'✓ '+hours(sum):sum?hours(sum):off===0?'bận':'·')+'</em>'+(due.length?'<u>hạn</u>':'')+'</button>';
  }).join('')+'</div>';
}
const hours=m=>m<60?m+'p':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
function parts(r){
  const steps=r.task.lon.steps;
  if(!steps?.length)return '';
  const done=steps.filter(p=>p.done).length,sum=steps.reduce((n,p)=>n+(p.done?0:p.m),0),off=r.left&&steps.every(p=>p.done||p.m)&&sum&&Math.abs(sum-r.left)>Math.max(60,r.left*.15);
  return '<details class="kn-parts" data-shelf="kn-'+esc(r.id)+'"'+(openShelf(r.id)?' open':'')+'><summary>'+done+'/'+steps.length+' phần'+(r.step>=0?'. Tiếp theo: '+esc(steps[r.step].t):'')+'</summary><ul>'+steps.map((p,i)=>'<li><label><input type="checkbox" data-kn-step="'+i+'" '+idAttr(r.id)+(p.done?' checked':'')+'><span>'+esc(p.t)+(p.m?' <small>'+spanLabel(p.m)+'</small>':'')+'</span></label></li>').join('')+'</ul>'+
    (off?'<p class="kn-note">Các phần chưa xong cộng lại '+spanLabel(sum)+', còn việc đang ghi còn '+spanLabel(r.left)+'. '+doing('Lấy theo các phần',{op:'left',id:r.id,m:sum},'class="link"')+'</p>':'')+form('Sửa các phần',r.id,'steps','class="link"')+'</details>';
}
const openShelf=id=>dayUI.shelves['kn-'+id];
function card(s,b,r,hue){
  const t=r.task,x=t.lon,running=s.timer?.linked?.id===t.id,need=Math.max(0,r.share-r.did),hold=r.state==='hold',idle=hold||r.state==='blocked';
  const bits=[r.total&&!r.spent?'Chừng '+spanLabel(r.total):r.total?'Đã làm '+spanLabel(r.spent)+' trên chừng '+spanLabel(r.total):r.spent?'Đã làm '+spanLabel(r.spent):'',t.due?'hạn '+shortDay(t.due,b.now)+(x.firm?', hạn cứng':''):'',r.waiting?'chờ xong '+byId(s,r.waiting).title:'',x.skip===b.now?'hôm nay không làm':''].filter(Boolean);
  return '<li class="kn-card '+r.state+'" data-kn="'+esc(t.id)+'"><h3><i class="hue'+hue+'" aria-hidden="true"></i>'+esc(t.title)+'</h3>'+
    (r.total?'<progress max="'+r.total+'" value="'+Math.min(r.total,r.spent)+'" aria-label="Phần đã làm của '+esc(t.title)+'"></progress>':'')+
    '<p class="kn-meta">'+esc(bits.join(' · '))+'</p><p class="kn-standing">'+esc(standing(s,b,r))+'</p>'+
    (idle||running||!need||r.state==='over'?'':'<p class="kn-today">Hôm nay '+(r.did?'còn ':'')+'<b>'+spanLabel(need)+'</b></p>')+parts(r)+
    '<div class="row-actions">'+(hold?doing('Làm tiếp việc này',{op:'back',id:t.id},'class="primary"'):
      (running?button('Đang làm, mở Hôm nay','day-open'):r.state==='over'?button('Xong cả việc','dayDone',idAttr(t.id)+' class="primary"')+button('Làm thêm một buổi','dayStart',idAttr(t.id)):r.waiting?'':button('Bắt đầu','dayStart',idAttr(t.id)+(need?' class="primary"':'')))+form('Đã làm',t.id,'log')+form(r.state==='over'?'Còn nữa, ước lại':r.total?'Ước lại':'Ước số giờ',t.id,'left'))+
      '<details class="day-more"><summary aria-label="Thao tác với '+esc(t.title)+'">Thêm</summary><div>'+
        (r.state==='over'?'':button('Xong cả việc','dayDone',idAttr(t.id)))+form(t.due?'Đổi hạn':'Đặt hạn',t.id,'due')+
        (t.due?doing(x.firm?'Hạn có thể thương lượng':'Đây là hạn cứng',{op:'firm',id:t.id,on:!x.firm}):form('Số buổi mỗi tuần',t.id,'weekly'))+
        (x.steps?.length?'':form('Chia thành phần',t.id,'steps'))+(b.rows.length>1?form('Làm sau một việc khác',t.id,'after'):'')+
        (hold?'':(x.skip===b.now?doing('Hôm nay làm lại',{op:'skip',id:t.id,on:false}):doing('Hôm nay không làm',{op:'skip',id:t.id}))+form('Đang phải chờ',t.id,'wait')+doing('Gác lại',{op:'hold',id:t.id,to:''}))+
        doing('Đưa về việc thường',{op:'plain',id:t.id})+button('Đổi tên, mở đầy đủ','edit',idAttr(t.id))+button('Xóa','delete',idAttr(t.id)+' class="quiet"')+'</div></details></div></li>';
}
const quotaPick=(name,value,label)=>'<label>'+label+' <select name="'+name+'" data-kn-quota><option value=""'+(value===null?' selected':'')+'>nửa phần giờ trống</option>'+[...new Set([0,...QUOTAS,...(value===null?[]:[value])])].sort((a,b)=>a-b).map(m=>'<option value="'+m+'"'+(m===value?' selected':'')+'>'+(m?'nhiều nhất '+spanLabel(m):'không làm')+'</option>').join('')+'</select></label>';
export function bigPage(s,d=new Date()){
  const b=board(s,d),done=bigTasks(s).filter(t=>s.grants[t.id+':all']);
  if(!b)return '<div class="day-book kn-page" data-kn-page>'+undoMarkup()+'<section class="day-now quiet-day"><p>Việc nào quá lớn cho một ngày thì ghi ở đây, bằng một câu: việc gì, chừng bao nhiêu giờ, bao giờ phải xong. Chưa biết bao nhiêu giờ cũng được. Mỗi ngày sổ sẽ chỉ ra phần của hôm đó.</p><p class="kn-eg">'+
    ['Viết luận văn 60 giờ trong 20 ngày','Dự án: làm website hạn '+shortDay(shiftDay(today(d),30))].map(x=>button(esc(x),'kn-eg','data-text="'+esc(x)+'" class="link"')).join('')+'</p></section>'+(done.length?'<p class="kn-note">Đã xong '+done.length+' việc lớn.</p>':'')+'</div>';
  const rests=r=>['hold','blocked'].includes(r.state),live=b.rows.filter(r=>!rests(r)),held=b.rows.filter(rests),hue=r=>b.rows.indexOf(r)%5;
  const rank={late:0,slow:0,overdue:1,over:2,unknown:3,tight:4,ok:4,open:6},order=[...live].sort((x,y)=>rank[x.state]-rank[y.state]||((x.task.due||'9')<(y.task.due||'9')?-1:1));
  const weekday=quotaOf(s,'2026-12-28'),weekend=quotaOf(s,'2026-12-27');
  return '<div class="day-book kn-page" data-kn-page>'+undoMarkup()+askMarkup(s,b)+waysMarkup(s,b,d)+
    (live.length?'<section><h2 class="day-sub">Hai tuần tới</h2><p class="kn-note">Phần của mỗi ngày, tính lại mỗi khi có thay đổi. Chạm một ngày để báo bận.</p>'+strip(s,b)+'</section>':'')+
    '<ul class="kn-list">'+order.map(r=>card(s,b,r,hue(r))).join('')+'</ul>'+
    (held.length?'<details class="day-shelf" data-shelf="kn-held"'+(dayUI.shelves['kn-held']??!live.length?' open':'')+'><summary>Đang gác hoặc đang chờ <b>'+held.length+'</b></summary><ul class="kn-list">'+held.map(r=>card(s,b,r,hue(r))).join('')+'</ul></details>':'')+
    '<form class="kn-quota day-foot" data-form="kn-quota">'+quotaPick('weekday',weekday,'Ngày thường')+quotaPick('weekend',weekend,'Cuối tuần')+
      '<small>'+(s.khaiNguyen?.quota?'Dành cho mọi việc lớn cộng lại, trong phần trống sau giờ hẹn và việc thường.':'Sổ đang tạm lấy nửa phần giờ trống của cả ngày cho việc lớn, nhiều nhất 4 giờ. Đổi theo sức thật của bạn thì ngày xong dự kiến mới đáng tin.')+(b.pace?' '+b.pace.days+' ngày gần đây bạn làm trung bình '+spanLabel(b.pace.rate)+' mỗi ngày.':'')+'</small></form></div>';
}

// ---- Biểu mẫu nhỏ, mỗi lần một câu hỏi ----
const wrap=(kind,id,title,body,submit='Lưu',extra='')=>'<h2>'+title+'</h2><form data-form="kn" data-kind="'+kind+'" '+(id?idAttr(id):'')+' '+extra+'>'+body+'<div class="row-actions"><button class="primary">'+submit+'</button>'+button('Hủy','close')+'</div></form>';
const chips=(name,list,picked)=>'<div class="kn-chips">'+list.map(([v,label])=>'<label><input type="radio" name="'+name+'" value="'+v+'"'+(v===picked?' checked':'')+'><span>'+label+'</span></label>').join('')+'</div>';
const hourInput=(label,value='',hint='')=>'<label>'+label+'<input name="hours" inputmode="decimal" autocomplete="off" value="'+value+'" placeholder="Ví dụ: 12 hoặc 1,5"></label>'+(hint?'<small>'+hint+'</small>':'');
const OUTLINE='Tìm hiểu, gom tài liệu\nLàm bản nháp đầu tiên\nSửa phần còn yếu\nHoàn thiện và nộp';
export function bigForm(s,kind,id,day,d=new Date(),to=''){
  const t=id?byId(s,id):null,now=today(d),b=board(s,d),r=t&&b?.byId.get(id),name=t?esc(t.title):'';
  switch(kind){
    case 'left': return wrap(kind,id,r?.total?'Việc này còn chừng bao nhiêu?':'Việc này lớn chừng nào?','<p>'+name+(r?.spent?', đã làm '+spanLabel(r.spent):'')+'. Ước thô là đủ, sai thì sửa lại sau.</p>'+chips('size',SIZES.map(([m,label])=>[m,label+' <small>'+spanLabel(m)+'</small>']))+hourInput('Hoặc số giờ còn lại',r?.left?String(Math.round(r.left/6)/10).replace('.',','):''));
    case 'make': return wrap(kind,id,'Chia việc này qua nhiều ngày','<p>'+name+'. Ước thô chừng bao nhiêu?</p>'+chips('size',[...SIZES.map(([m,label])=>[m,label+' <small>'+spanLabel(m)+'</small>']),[0,'Chưa biết']],0)+hourInput('Hoặc số giờ')+'<label>Hạn, nếu có<input type="date" name="due" min="'+now+'" value="'+(t.due>=now?t.due:'')+'"></label>','Chia ra');
    case 'log': return wrap(kind,id,'Đã làm bao lâu?','<p>'+name+'. Ghi phần làm mà không bật đồng hồ, để số giờ còn lại đúng với thực tế. Phần này không tính linh lực.</p>'+chips('m',[30,60,90,120,180].map(m=>[m,spanLabel(m)]),r?.job&&r.share-r.did>0?undefined:60)+hourInput('Hoặc số giờ',r&&r.share-r.did>0?String(Math.round((r.share-r.did)/6)/10).replace('.',','):'')+'<label>Ngày<input type="date" name="day" max="'+now+'" value="'+now+'"></label>','Ghi lại');
    case 'steps': return wrap(kind,id,'Các phần của việc này','<p>Mỗi dòng một phần, theo thứ tự làm. Có số giờ thì ghi, không có cũng được.</p><label class="sr-only" for="kn-steps">Các phần</label><textarea id="kn-steps" name="text" rows="6" placeholder="Đọc tài liệu 8 giờ&#10;Viết nháp chương 1">'+esc(writeParts(t.lon.steps??[]))+'</textarea>'+(t.lon.steps?.length?'':button('Điền khung mẫu','kn-outline','class="link" data-text="'+esc(OUTLINE)+'"')));
    case 'due': return wrap(kind,id,'Hạn của việc này','<p>'+name+'. '+(r?.earliest?'Làm hết sức thì sớm nhất xong '+dayName(r.earliest,d).toLocaleLowerCase('vi')+'.':'')+'</p><label>Phải xong ngày<input type="date" name="due" value="'+t.due+'" min="'+now+'"></label><small>Để trống nghĩa là không có hạn.</small>');
    case 'wait': return wrap(kind,id,'Chờ tới khi nào?','<p>'+name+'. Trong lúc chờ, việc này không chiếm giờ của ngày nào.</p>'+chips('wait',[[shiftDay(now,2),'Hai ngày nữa'],[shiftDay(now,7),'Tuần sau'],[shiftDay(now,14),'Hai tuần nữa']])+'<label>Hoặc ngày khác<input type="date" name="to" min="'+shiftDay(now,1)+'"></label>','Để chờ');
    case 'first': return wrap(kind,id,'Việc nhỏ nhất có thể làm trong 10 phút?','<p>'+name+'. Nhỏ tới mức gần như chắc chắn làm được: mở tệp ra, viết ba gạch đầu dòng, gọi một cuộc.</p><label>Bước đầu tiên<input name="text" maxlength="100" required autocomplete="off"></label>','Bắt đầu bước này');
    case 'weekly': return wrap(kind,id,'Mỗi tuần mấy buổi?','<p>'+name+' không có hạn. Sổ sẽ giữ chỗ khi ngày còn trống, sau các việc có hạn.</p>'+chips('n',[1,2,3,4,5,7].map(n=>[n,n+' buổi']),t.lon.weekly??3));
    case 'after': return wrap(kind,id,'Làm sau việc nào?','<p>'+name+' sẽ chỉ bắt đầu khi việc kia xong.</p><label>Việc phải xong trước<select name="after"><option value="">Không chờ việc nào</option>'+b.rows.filter(x=>x.id!==id).map(x=>'<option value="'+esc(x.id)+'"'+(t.lon.after===x.id?' selected':'')+'>'+esc(x.task.title)+'</option>').join('')+'</select></label>');
    case 'day':{
      const k=daysBetween(now,day),plan=b?.plan.days[k]??{},off=s.khaiNguyen?.off?.[day],cap=b?.caps[k]??0,half=Math.max(30,Math.round((quotaOf(s,day)??cap??120)/2/30)*30);
      const list=Object.entries(plan).map(([id,m])=>'<li>'+esc(byId(s,id).title)+': '+spanLabel(m)+'</li>').join('');
      return wrap(kind,'',dayName(day,d),(list?'<ul class="kn-day">'+list+'</ul>':'<p>'+(cap?'Chưa cần làm việc lớn nào.':'Ngày này không có giờ cho việc lớn.')+'</p>')+'<p>Ngày này bạn dành được bao nhiêu cho việc lớn?</p>'+chips('m',[['','Như thường'],[half,'Chừng '+spanLabel(half)],[0,'Không làm được']],to?0:off??'')+hourInput('Hoặc số giờ',off&&off!==half?String(Math.round(off/6)/10).replace('.',','):'')+
        '<label>Kéo dài tới hết ngày<input type="date" name="to" min="'+day+'" max="'+shiftDay(day,60)+'" value="'+(to||day)+'"></label><small>Giờ hẹn và việc thường vẫn giữ nguyên. Muốn nghỉ hẳn cả ngày thì đặt ở Lịch nghỉ.</small>','Tính lại','data-day="'+day+'"');
    }
  }
  return '';
}
// Đổi biểu mẫu thành thao tác. Số giờ gõ tay thắng lựa chọn có sẵn.
export function formOps(kind,id,values,day,d=new Date()){
  const text=String(values.get('hours')??'').trim().replace(',','.'),typed=text?Number(text):null,now=today(d);
  if(typed!==null&&!(typed>=0&&typed<=3000))throw Error('Số giờ chưa đúng. Ví dụ: 12 hoặc 1,5.');
  const pick=(name,none)=>typed!==null?Math.round(typed*12)*5:values.get(name)?Number(values.get(name)):none;
  switch(kind){
    case 'left':{const m=pick('size',null);if(!m)throw Error('Chọn một cỡ hoặc ghi số giờ.');return [{op:'left',id,m,...(typed===null?{chip:true}:{})}];}
    case 'make': return [...(values.get('due')!==null?[{op:'due',id,due:values.get('due')||''}]:[]),{op:'make',id,total:pick('size',0)}];
    case 'log':{const m=pick('m',null);if(!m)throw Error('Chọn hoặc ghi số giờ đã làm.');return [{op:'log',id,m,day:values.get('day')||now}];}
    case 'steps': return [{op:'steps',id,text:values.get('text')??''}];
    case 'due': return [{op:'due',id,due:values.get('due')||''}];
    case 'wait':{const to=values.get('to')||values.get('wait');if(!to)throw Error('Chọn ngày trở lại.');return [{op:'hold',id,to}];}
    case 'first': return [{op:'first',id,text:values.get('text')},{op:'calm',id}];
    case 'weekly': return [{op:'weekly',id,n:Number(values.get('n'))}];
    case 'after': return [{op:'after',id,after:values.get('after')||''}];
    case 'day':{
      const picked=values.get('m'),m=typed!==null?Math.round(typed*12)*5:picked===''||picked===null?null:Number(picked),to=values.get('to')||day,n=daysBetween(day,to);
      if(n<0||n>60)throw Error('Khoảng báo bận dài nhất là 60 ngày.');
      return [{op:'off',day,m,...(n?{to}:{})}];
    }
  }
  throw Error('Thao tác không hợp lệ.');
}
// Có nên hỏi lại phần còn lại sau khi vừa làm thêm một phần: chưa có số, đã hết số, hoặc vừa qua một phần tư chặng.
export function shouldAsk(b,id,before){
  const r=b?.byId.get(id);
  if(!r)return false;
  if(!r.total||r.left<5)return true;
  return Math.floor(r.spent/r.total*4)>Math.floor((before??0)/r.total*4);
}
