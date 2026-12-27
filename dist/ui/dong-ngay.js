// Giao diện Dòng ngày: một ô ghi, một việc nên làm bây giờ, và cả ngày tự xếp theo giờ thật.
import {current,modeOf,recurring,shiftDay,today} from '../game/tasks.js';
import {clockLabel,dayName,parseLine,parseLines,spanLabel,writeLine} from '../game/doc-viec.js';
import {REST,choose,dayEnd,estimateOf,itemOf,nextStep,paceOf,pastDue,planDay,plannedDay,preview,readDrafts,reliefs,shelves,shownStart} from '../game/dong-ngay.js';
import {SPARK_MINUTES,canNgamDenNow,frictionOf,isSparkTimer,nudgesOf,returnContext,rhythmMirror,sparkOf,sparkReady} from '../game/nhan-tam.js';
import {MAX_GAP_MS,checkedMilliseconds,timerDisplay} from '../game/focus.js';
import {icon} from './art.js';
import {button,esc} from './markup.js';

// Phần đang gõ và lời hoàn tác chỉ sống trong phiên mở trang, không vào bản lưu.
// breath: vừa làm xong một quãng dài, mời nghỉ. since: số mili giây đã đo lúc nghỉ gần nhất.
export const dayUI={text:'',alts:new Set(),undo:null,shelves:{},breath:false,since:0};
export const LONG_RUN=90*60000;
export const runLength=(s,now=Date.now())=>s.timer?.phase==='focus'&&s.timer.status==='running'?checkedMilliseconds(s.timer,now)-dayUI.since:0;
const byId=(s,id)=>s.tasks.find(t=>t.id===id);
const idAttr=id=>'data-id="'+esc(id)+'"';
const about=est=>(est.guess?'chừng ':'')+spanLabel(est.minutes);
const longClock=seconds=>{
  const h=Math.floor(seconds/3600),m=Math.floor(seconds/60)%60,x=seconds%60;
  return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0');
};
export const runningClock=(s,now=Date.now())=>longClock(Math.max(0,timerDisplay(s.timer,now)));

// ---- Đọc lại câu đang gõ ----
export const altIndexes=(text,d=new Date())=>parseLines(text,d).flatMap((x,i)=>x.alt&&dayUI.alts.has(x.source)?[i]:[]);
// Ngày xa hơn nửa năm thì nói cả năm, để "từ 20/12" không bị hiểu nhầm sang năm khác.
const farName=(day,d)=>dayName(day,d).toLocaleLowerCase('vi')+(Math.abs(new Date(day+'T12:00')-d)>183*864e5?'/'+day.slice(0,4):'');
// "Kết thúc 17:30, sau hạn 17:00 là 30 phút."
const clockOn=(minute,day,d)=>minute>1440||minute<0?clockLabel(((minute%1440)+1440)%1440)+' '+dayName(shiftDay(day,Math.floor(minute/1440)),d).toLocaleLowerCase('vi'):minute===1440?'hết ngày':clockLabel(minute);
const lateText=(late,d)=>(late.starts?'bắt đầu sau hạn '+clockOn(late.limit,late.day,d):(late.guess?'dự kiến kết thúc ':'kết thúc ')+clockOn(late.end,late.day,d)+', sau hạn '+clockOn(late.limit,late.day,d)+' là '+spanLabel(late.over));
const cap=text=>text[0].toLocaleUpperCase('vi')+text.slice(1);
function whenText(x,d){
  const parts=[];
  if(x.period==='daily')parts.push('Mỗi ngày');
  else if(x.period==='interval')parts.push('Mỗi '+x.repeatEvery+' ngày');
  else if(x.period==='weekdays')parts.push('Mỗi '+x.weekdays.map(n=>n?'T'+(n+1):'CN').join(', '));
  else parts.push(dayName(x.day,d));
  if(x.at===null&&x.part)parts[0]+=', buổi '+x.part;
  if(x.start&&x.period!=='once')parts.push('từ '+farName(x.start,d));
  if(x.at!==null)parts[0]+=' '+clockLabel(x.at);
  else if(x.from!==null)parts[0]+=', sau '+clockLabel(x.from);
  if(x.minutes)parts.push(spanLabel(x.minutes));
  if(x.due&&x.period!=='once'){
    if(x.by!==null)parts.push('hạn '+clockLabel(x.by)+' mỗi buổi');
    parts.push('đến hết '+farName(x.due,d));
  }else if(x.due)parts.push('hạn '+(x.by!==null?clockLabel(x.by)+' ':'')+(x.due===today(d)?'hôm nay':dayName(x.due,d).toLocaleLowerCase('vi')));
  if(!x.due&&x.by!=null)parts.push('hạn '+clockLabel(x.by));
  if(x.priority==='Cao')parts.push('gấp');
  return parts;
}
function lineMarkup(x,source,d){
  if(x.inputError)return '<li class="day-draft bad">'+(source?'<b>'+esc(source.length>60?source.slice(0,60)+'…':source)+'</b>':'')+'<span>'+esc(x.inputError)+'</span></li>';
  if(!x.title)return '<li class="day-draft bad"><b>'+esc(source)+'</b><span>Thiếu tên việc</span></li>';
  const late=pastDue(x);
  return '<li class="day-draft"><b>'+esc(x.title)+'</b>'+whenText(x,d).map(p=>'<span>'+esc(p)+'</span>').join('')+
    (x.alt?button(esc(x.alt.text),'day-alt','class="link" data-source="'+esc(source)+'"'):'')+
    (x.doubt?.length?'<em class="day-doubt">Chưa hiểu “'+esc(x.doubt.join('”, “'))+'”, để nguyên trong tên việc.</em>':'')+
    (late?'<em class="day-doubt">Giờ hẹn '+lateText(late,d)+'. Bạn vẫn ghi được, chỉ cần biết trước.</em>':'')+'</li>';
}
export function draftMarkup(s,text,d=new Date()){
  const lines=parseLines(text,d);
  if(!lines.length)return '';
  const invalid=lines.filter(x=>x.inputError);
  if(invalid.length)return '<ul role="alert">'+invalid.map(x=>lineMarkup(x,x.source,d)).join('')+'</ul>';
  const drafts=readDrafts(text,d,altIndexes(text,d)),result=preview(s,drafts,d),notes=[];
  const name=id=>'“'+esc(byId(result.state,id).title)+'”';
  if(result.clash.length)notes.push(name(result.clash[0])+' trùng giờ với một hẹn khác.');
  if(result.unfit.length)notes.push(name(result.unfit[0])+(result.unfit.length>1?' và '+(result.unfit.length-1)+' việc nữa':'')+' chưa có chỗ trước '+clockLabel(result.plan.end)+'.');
  if(result.pushed.length)notes.push('Nhận thêm thì '+result.pushed.slice(0,2).map(name).join(', ')+(result.pushed.length>2?' và '+(result.pushed.length-2)+' việc nữa':'')+' không còn chỗ trong hôm nay.');
  return '<ul>'+drafts.map((x,i)=>lineMarkup(x,lines[i].source,d)).join('')+'</ul>'+notes.map(n=>'<p class="day-cost">'+n+'</p>').join('');
}
export function composer(s,d=new Date(),wide=false){
  const id=wide?'day-lines':'quick-title';
  return '<form class="quick-add day-add" data-form="quick" autocomplete="off"><label class="sr-only" for="'+id+'">Ghi việc ngoài đời, mỗi dòng một việc</label>'+
    '<textarea id="'+id+'" data-day-line name="title" rows="1" required enterkeyhint="done" aria-describedby="'+id+'-preview" placeholder="'+
    (wide?'Mỗi dòng một việc. Ví dụ: Nộp báo cáo trước 17h':'Hôm nay làm gì?')+'">'+esc(dayUI.text)+'</textarea>'+
    '<button class="primary" aria-label="Ghi việc">Ghi</button></form><div class="day-preview" id="'+id+'-preview" data-day-preview aria-live="polite">'+draftMarkup(s,dayUI.text,d)+'</div>';
}
// Hoàn tác chỉ mời trong ít phút: bấm nhầm một nút cũ hai hôm sau là mất việc thật.
const UNDO_FOR=10*60000;
export function undoMarkup(){
  if(dayUI.undo&&Date.now()-dayUI.undo.at>UNDO_FOR)dayUI.undo=null;
  return dayUI.undo?'<p class="day-undo" role="status"><span>'+esc(dayUI.undo.message)+'</span>'+button('Hoàn tác','day-undo','class="link"')+'</p>':'';
}

// Nút gỡ mang theo đúng đề xuất đang hiện; lúc ghi sẽ so lại với dữ liệu sống.
const proposal=o=>'data-moves="'+esc(JSON.stringify(o.moves))+'"';

// ---- Hồi đầu khi trở lại hoặc khi việc cũ dồn lại ----
export function reentryMarkup(s,d=new Date(),short=false){
  const r=returnContext(s,d);
  if(!r.show)return '';
  const eyebrow=r.returning?'Hồi đầu · Trở lại sau '+r.absentDays+' ngày':'Gấp lại hôm qua';
  const title=r.returning?'Ngọn đèn cũ vẫn ở đây':'Không cần gánh hết một lúc';
  const desc=r.returning?
    (r.loose.length?'Đã '+r.absentDays+' ngày từ ngọn đèn gần nhất. Có '+r.loose.length+' việc từ trước đang chờ — chỉ cần giữ một việc nhẹ nhất cho hôm nay, cất phần còn lại vào Để ngỏ.':'Đã '+r.absentDays+' ngày từ ngọn đèn gần nhất. Không có món nợ nào phải bù — hôm nay chỉ cần thắp lại một việc nhỏ.'):
    'Còn '+r.loose.length+' việc từ hôm trước. Chọn một việc nhẹ nhất cho hôm nay, hoặc cất hết vào Để ngỏ để bắt đầu thoáng hơn.';
  const keepLabel=r.lightest?(short?'Giữ 1 việc nhẹ nhất':'Giữ “'+esc(r.lightest.title)+'”'+(r.loose.length>1?', cất '+(r.loose.length-1)+' việc còn lại':'')):'';
  const actions=[
    r.lightest?button(keepLabel,'day-fresh-start','data-keep="'+esc(r.lightest.id)+'" class="primary"'):'',
    r.loose.length?button('Cất hết vào Để ngỏ','day-fresh-start','data-keep=""'):'',
    button(r.loose.length?'Để tôi tự chọn':'Bắt đầu hôm nay','day-dismiss-return','class="quiet"')
  ].filter(Boolean).join('');
  return '<section class="day-reentry'+(short?' compact':'')+'" aria-label="Bắt đầu lại nhẹ nhàng"><span class="eyebrow">'+eyebrow+'</span><h3>'+title+'</h3><p>'+desc+'</p><div class="row-actions">'+actions+'</div></section>';
}

// ---- Thấu kính nhịp ngày (Thiên Cơ trung thực từ M1.5) ----
export function rhythmMarkup(s,{asDetails=true}={}){
  const r=rhythmMirror(s);
  if(!r)return '';
  const rows=r.phases.map(p=>'<li class="rhythm-row"><span><b>'+p.label+'</b><small>'+p.range+'</small></span><span class="rhythm-track" aria-hidden="true"><i style="width:'+Math.max(p.count?8:0,p.share)+'%"></i></span><em>'+p.count+'</em></li>').join('');
  const peakText=r.peak?'Trong '+r.total+' lần có ghi giờ, nhiều nhất rơi vào buổi '+r.peak.label.toLocaleLowerCase('vi')+' ('+r.peak.count+' lần).':'Đã ghi '+r.total+' lần hoàn thành có giờ.';
  const paceText=r.pace?' Trung vị thời gian tập trung thật bằng '+r.pace.percent+'% ước tính ('+r.pace.count+' việc).':'';
  const body='<p class="rhythm-summary">'+peakText+paceText+'</p><ul class="rhythm-bars">'+rows+'</ul>'+
    '<p class="rhythm-note">Chỉ phản chiếu giờ bạn đã xong việc trên máy này, không chấm điểm. Có thể tạm dừng hoặc xóa trong '+button('Cài đặt','nav','data-target="settings" class="link"')+'.</p>';
  if(!asDetails)return '<section class="panel day-rhythm"><h2>Nhịp ngày của bạn</h2>'+body+'</section>';
  return '<details class="day-shelf day-rhythm" data-shelf="rhythm"'+(dayUI.shelves.rhythm?' open':'')+'><summary>Nhịp ngày của bạn <b>'+r.total+' lần</b></summary><div class="rhythm-body">'+body+'</div></details>';
}

// ---- Bây giờ ----
const finish=(t,label='Xong việc')=>modeOf(t)==='check'?button(icon('check')+' '+label,'dayDone',idAttr(t.id)):
  button('Ghi tiến độ',modeOf(t)==='steps'?'day-steps':'advance',idAttr(t.id));
const sessionName=(status,running='Đang làm')=>status==='paused'?'Đang tạm dừng':status==='review'||!status?'Chờ xác nhận thời gian':running;
export function nowMarkup(s,plan,d=new Date(),short=false){
  const timer=s.timer,next=nextStep(s,plan);
  if(timer?.phase==='rest'){
    const held=timer.status==='paused';
    return '<section class="day-now resting"><span class="eyebrow">'+(held?'Quãng nghỉ đang tạm dừng':'Đang nghỉ')+'</span><p class="day-clock"><b data-day-clock>'+runningClock(s)+'</b></p><p>Rời màn hình một lát. Việc vẫn ở đây khi bạn quay lại.</p><div class="row-actions">'+(held?button('Nghỉ tiếp','focusResume',idAttr(timer.id)):'')+button('Nghỉ xong','focusEnd',idAttr(timer.id)+' class="primary"')+'</div></section>';
  }
  // Tab này không giữ phiên: không giả vờ điều khiển được, dẫn sang chỗ nhận lại phần thời gian đã lưu.
  if(timer?.phase==='focus'&&timer.status==='running'&&dayUI.client&&timer.owner!==dayUI.client){
    const alive=d.getTime()-timer.at<=MAX_GAP_MS;
    return '<section class="day-now"><span class="eyebrow">Phiên mở ở tab khác</span><h2>'+esc(timer.linked?.title??'Bế quan')+'</h2><p>'+(alive?'Đồng hồ vẫn đang chạy ở đó. Bạn có thể làm tiếp ngay tại đây, không mất phút nào.':'Tab ấy đã im một lúc. Hãy xem lại thời gian đã lưu.')+'</p><div class="row-actions">'+
      (alive?button('Làm tiếp ở tab này','focusTake',idAttr(timer.id)+' class="primary"')+(plan.running?button(icon('check')+' Xong việc','dayDone',idAttr(plan.running)):''):button('Xem lại phiên','nav','data-target="focus" class="primary"'))+'</div></section>';
  }
  if(timer?.phase==='focus'&&!plan.running){
    return '<section class="day-now"><span class="eyebrow">'+sessionName(timer.status,'Đang bế quan')+'</span><h2>'+esc(timer.linked?.title??'Phiên tự do')+'</h2><div class="row-actions">'+button('Mở phiên','nav','data-target="focus" class="primary"')+'</div></section>';
  }
  if(!next){
    const {done,left}=shelves(s,d);
    const line=done.length?'Việc hôm nay đã xong. Phần còn lại của ngày là của bạn.':left.length?'Còn việc từ hôm trước chờ bạn quyết.':'Ghi một việc bạn muốn làm ngoài đời, bằng lời của bạn.';
    const ngam=canNgamDenNow(s,plan,d)?button(icon('lantern')+' Ngắm đèn hôm nay','ngam-den'):'';
    const breathBtn=dayUI.breath&&!timer?button('Nghỉ 5 phút','day-rest'):'';
    return '<section class="day-now quiet-day"><p>'+line+'</p>'+(ngam||breathBtn?'<div class="row-actions">'+ngam+breathBtn+'</div>':'')+'</section>';
  }
  const t=byId(s,next.id),breath=dayUI.breath&&!timer?button('Nghỉ 5 phút','day-rest'):'',waiting=shelves(s,d).left.length;
  if(next.kind==='rest'){
    return '<section class="day-now resting"><span class="eyebrow">Giờ nghỉ</span><h2>Nghỉ tới '+clockLabel(plan.rest[1])+'</h2><p>Sau đó là '+esc(t.title)+'.</p><div class="row-actions">'+
      (next.block.kind==='flow'?button('Vẫn làm bây giờ','dayStart',idAttr(t.id)):'')+'</div></section>';
  }
  if(plan.session){
    const spent=next.job.spent,est=estimateOf(s,t,d,plan.pace),review=next.kind==='review';
    const spark=isSparkTimer(timer),ready=sparkReady(timer),stepNote=sparkOf(s,t.id);
    if(ready){
      return '<section class="day-now spark-done"><span class="eyebrow">Đã qua '+SPARK_MINUTES+' phút khởi thế</span><h2>'+esc(t.title)+'</h2>'+
        (stepNote?'<p class="day-spark-step">Bước mở đầu: <b>'+esc(stepNote)+'</b></p>':'')+
        '<p>Bạn đã vượt qua ngưỡng mở đầu. Đà đã lên để làm tiếp, hay dừng ở đây là đủ?</p>'+
        '<div class="row-actions">'+button('Làm tiếp','dayContinue',idAttr(t.id)+' class="primary"')+finish(t)+button('Dừng ở đây · Đủ rồi','dayStop',idAttr(t.id))+'</div></section>';
    }
    // Tạm dừng giữa giờ nghỉ là đang nghỉ thật: nói ra giờ nghỉ, việc dở đứng chờ chứ không giục.
    const hold=plan.resting?'<p class="day-hold">Đang trong giờ nghỉ, tới '+clockLabel(plan.rest[1])+'. Việc dở vẫn ở đây.</p>':'';
    const meet=plan.fixed.find(b=>b.id!==next.id&&b.start<=plan.now&&b.end>plan.now);
    const due=meet?'<p class="day-hold">Đang tới giờ hẹn: '+esc(byId(s,meet.id).title)+', tới '+clockLabel(meet.end)+'.</p>':'';
    const sparkLabel=timer.status==='paused'?'Khởi thế đang tạm dừng':'Khởi thế '+SPARK_MINUTES+' phút';
    return '<section class="day-now '+(next.kind==='running'?'running':'held'+(plan.resting?' resting':''))+(spark?' spark-run':'')+'"><span class="eyebrow">'+(spark?sparkLabel:sessionName(next.kind))+'</span><h2>'+esc(t.title)+'</h2>'+
      (stepNote?'<p class="day-spark-step">Bước mở đầu: <b>'+esc(stepNote)+'</b></p>':'')+
      (review&&timer.uncertain>=60000?'<p>Có '+spanLabel(Math.floor(timer.uncertain/60000))+' máy không chắc bạn đang làm. Ghi lại số phút thật rồi tiếp tục.</p>':
      hold+due+'<p class="day-clock"><b data-day-clock>'+runningClock(s)+'</b> <span>'+(spark?'chỉ mở đầu '+SPARK_MINUTES+' phút · hết giờ muốn dừng hay tiếp đều được':review?'đã ghi, chờ bạn xác nhận':est.guess?'':next.job.over?'đã quá ước tính '+spanLabel(est.minutes):'ước '+spanLabel(est.minutes)+(spent?', còn '+spanLabel(next.job.need):''))+'</span></p>'+(runLength(s)>=LONG_RUN?'<p>Bạn đã làm liền '+spanLabel(Math.floor(runLength(s)/60000))+'. Tạm dừng, đứng dậy vài phút rồi tiếp cũng được.</p>':''))+
      '<div class="row-actions">'+(review&&timer.uncertain>=60000?button('Xem lại phiên','nav','data-target="focus" class="primary"'):
        button(icon('check')+' Xong việc','dayDone',idAttr(t.id)+' class="primary"')+
        (spark&&!review?button('Làm tiếp luôn','dayContinue',idAttr(t.id)):'')+
        (review?'':button(timer.status==='paused'?plan.resting?'Vẫn làm bây giờ':'Làm tiếp':'Tạm dừng',timer.status==='paused'?'focusResume':'focusPause',idAttr(timer.id)))+
        button('Dừng, để dở','dayStop',idAttr(t.id)))+'</div></section>';
  }
  if(next.kind==='wait'){
    const until=next.block.start-plan.now;
    return '<section class="day-now"><span class="eyebrow">Đang trống '+spanLabel(until)+'</span><h2>'+esc(t.title)+' <small>lúc '+clockLabel(next.block.start)+'</small></h2>'+(waiting?'<p>Còn '+waiting+' việc từ hôm trước chờ bạn quyết.'+(short?' '+button('Xem','day-open','class="link"'):'')+'</p>':'')+
      (next.block.kind==='flow'||breath?'<div class="row-actions">'+(next.block.kind==='flow'?button('Bắt đầu luôn','dayStart',idAttr(t.id)+' class="primary"'):'')+breath+'</div>':'')+'</section>';
  }
  if(next.kind==='late'){
    const closing=reliefs(s,plan,d).find(o=>o.closing);
    const ngam=canNgamDenNow(s,plan,d)?button(icon('lantern')+' Ngắm đèn','ngam-den'):'';
    return '<section class="day-now resting"><span class="eyebrow">Đã quá '+clockLabel(plan.end)+'</span><h2>Khép ngày được rồi</h2><p>'+
      (closing?'Còn '+(closing.moves.length>1?closing.moves.length+' việc':esc(byId(s,closing.moves[0].id).title))+' chưa tới lượt, để mai cũng được.':esc(t.title)+' sẽ trở lại theo lịch của nó.')+'</p><div class="row-actions">'+
      (closing?button('Để sang ngày mai','day-relief',proposal(closing)+' class="primary"'):'')+ngam+button('Vẫn làm '+esc(t.title),'dayStart',idAttr(t.id))+finish(t)+'</div></section>';
  }
  const heads={fixed:'Đang tới giờ hẹn',past:'Đã qua giờ hẹn',flow:'Bây giờ'};
  const why=next.kind==='past'?clockLabel(plan.past[0].start)+' tới '+clockLabel(plan.past[0].end)+'. Việc này đã xong chưa?':
    next.why;
  const est=estimateOf(s,t,d,plan.pace);
  const f=next.kind==='flow'?frictionOf(s,t,d,est.minutes):null;
  const sparkStep=f?.spark?'<p class="day-spark-step">Bước mở đầu: <b>'+esc(f.spark)+'</b></p>':'';
  const frictionNote=f?.stuck?'<p class="day-friction"><em>'+esc(f.note)+'</em> Có thể chỉ mở đầu '+SPARK_MINUTES+' phút, đặt một bước nhỏ, hoặc gác sang Để ngỏ.</p>':'';
  const primaryActions=next.kind==='past'?finish(t)+(t.period==='once'?button('Xếp lại hôm nay','day-move',idAttr(t.id)+' data-to="today"'):button('Bỏ buổi này','skip',idAttr(t.id))):
    next.kind==='flow'&&!next.job?.spent&&f?.recommendSpark?
      button('Khởi thế '+SPARK_MINUTES+' phút','daySpark',idAttr(t.id)+' class="primary"')+button('Bắt đầu','dayStart',idAttr(t.id))+finish(t)+breath:
      button(next.job?.spent?'Làm tiếp':'Bắt đầu','dayStart',idAttr(t.id)+' class="primary"')+
        (next.kind==='flow'&&!next.job?.spent&&!short?button('Khởi thế '+SPARK_MINUTES+' phút','daySpark',idAttr(t.id)):'')+finish(t)+breath;
  const extraLinks=next.kind==='flow'&&!short?'<div class="day-now-links">'+
    button(f?.spark?'Sửa bước mở đầu':'Đặt bước mở đầu','day-spark-edit',idAttr(t.id)+' class="link"')+
    (plan.order.length>1?button('Việc khác trước','dayLater',idAttr(t.id)+' class="link"'):'')+
    (f?.stuck&&t.period==='once'&&!t.due?button('Gác vào Để ngỏ','day-move',idAttr(t.id)+' data-to="" class="link"'):'')+'</div>':'';
  return '<section class="day-now"><span class="eyebrow">'+heads[next.kind]+'</span><h2>'+esc(t.title)+'</h2>'+sparkStep+
    '<p>'+(next.kind==='flow'?'<b>'+(next.job.spent?'Còn chừng '+spanLabel(next.job.need):about(est)[0].toLocaleUpperCase('vi')+about(est).slice(1))+'.</b> ':'')+esc(why)+'</p>'+
    frictionNote+'<div class="row-actions">'+primaryActions+'</div>'+extraLinks+'</section>';
}

// ---- Trong thôn ----
export function dayProgress(s,plan,d=new Date()){
  const done=shelves(s,d).done.length;
  const left=new Set([...plan.blocks.map(b=>b.id),...plan.past.map(b=>b.id),...plan.out,...plan.impossible.map(x=>x.id)]).size;
  return {done,total:done+left};
}
export function hudDay(s,d=new Date()){
  const plan=planDay(s,d),next=nextStep(s,plan),{done,left}=shelves(s,d);
  const seen=new Set(),rows=[];
  for(const b of plan.blocks){
    if(seen.has(b.id))continue;
    seen.add(b.id);rows.push({id:b.id,time:clockLabel(Math.max(b.start,b.kind==='fixed'?b.start:plan.now))});
  }
  for(const b of plan.past)if(!seen.has(b.id)){seen.add(b.id);rows.push({id:b.id,time:clockLabel(b.start),note:'đã qua'});}
  for(const id of [...plan.out,...plan.impossible.map(x=>x.id)])if(!seen.has(id)){seen.add(id);rows.push({id,time:'—',note:'chưa có chỗ'});}
  // Việc đang hiện ở phần Bây giờ không lặp lại trong danh sách, trừ khi nó là việc duy nhất.
  const rest=rows.length>1&&next?rows.filter(r=>r.id!==next.id):rows;
  const list=rest.slice(0,5).map(row=>{
    const t=byId(s,row.id),quick=modeOf(t)==='check';
    return '<li><button type="button" class="hud-quest-button" data-action="'+(quick?'dayDone':'nav')+'" '+(quick?idAttr(t.id):'data-target="tasks"')+
      ' aria-label="'+(quick?'Hoàn thành: ':'Ghi tiến độ: ')+esc(t.title)+', '+row.time+'"><span class="hud-check" aria-hidden="true"></span><time>'+row.time+'</time><span>'+esc(t.title)+(row.note?' <em>'+row.note+'</em>':'')+'</span></button></li>';
  }).join('');
  const finished=done.slice(-2).map(t=>'<li class="hud-quest-done"><span role="img" aria-label="Đã hoàn thành">'+icon('check')+'</span><span>'+esc(t.title)+'</span></li>').join('');
  const extra=[rest.length>5?'còn '+(rest.length-5)+' việc nữa':'',plan.fixed.some(b=>b.late)?'có giờ hẹn vượt hạn':'',plan.end<=plan.start?'đã tới giờ khép ngày':plan.out.length+plan.impossible.length?'ngày đang quá đầy':'',left.length?left.length+' việc từ hôm trước':''].filter(Boolean);
  const reentry=!s.timer?reentryMarkup(s,d,true):'';
  return {now:reentry+(next||s.timer?nowMarkup(s,plan,d,true):''),list:(list||finished?'<ul class="hud-quests">'+list+finished+'</ul>':'')+
    (rows.length||left.length||s.tasks.length?'<p class="hud-day-more">'+(extra.length?'<span>'+extra.join(' · ')+'</span>':'')+button('Mở dòng ngày','day-open','class="link"')+'</p>':''),plan};
}

// ---- Trong sổ ----
function menuMarkup(s,t,plan,d,{first=false}={}){
  const day=today(d),id=idAttr(t.id),one=t.period==='once',due=one&&t.due===day&&!plan.jobs.get(t.id)?.overdue&&plan.end>plan.start,flex=plan.jobs.has(t.id);
  const hasSpark=Boolean(sparkOf(s,t.id));
  return '<details class="day-more"><summary aria-label="Thao tác với '+esc(t.title)+'">Thao tác</summary><div>'+
    (flex&&plan.running!==t.id?button('Khởi thế '+SPARK_MINUTES+' phút','daySpark',id):'')+
    (flex&&plan.running&&plan.running!==t.id?button('Chuyển sang việc này','dayStart',id):'')+(flex&&!first?button('Làm việc này trước','dayFirst',id):'')+
    (flex?button('Để xuống sau','dayLater',id):'')+
    button(hasSpark?'Sửa bước mở đầu':'Đặt bước mở đầu','day-spark-edit',id)+
    (one&&!due?button('Để mai','day-move',id+' data-to="tomorrow"')+button('Để ngỏ ngày','day-move',id+' data-to=""'):'')+
    (one?'':button('Bỏ qua hôm nay','skip',id))+
    button('Sửa câu ghi','day-edit',id)+button('Mở đầy đủ','edit',id)+button('Xóa','delete',id+' class="quiet"')+'</div></details>';
}
function meta(s,t,plan,d,block){
  const day=today(d),est=estimateOf(s,t,d,plan.pace),job=plan.jobs.get(t.id),item=itemOf(s,t.id),bits=[];
  if(block?.part)bits.push('phần '+block.part[0]+'/'+block.part[1]+', '+spanLabel(block.work));
  else bits.push(about(est));
  if(block?.breaks)bits.push('có '+block.breaks+' quãng nghỉ');
  if(item?.part&&item.at==null)bits.push('buổi '+item.part);
  if(job&&item?.rank?.day===day&&item.rank.n<0)bits.push('bạn chọn làm trước');
  if(job?.spent)bits.push('đã làm '+spanLabel(job.spent));
  if(item?.spark)bits.push('mở đầu: '+esc(item.spark));
  if(nudgesOf(s,t.id)>=2)bits.push('đã dời '+nudgesOf(s,t.id)+' lần');
  if(t.due&&recurring(t)){
    if(item?.by!=null)bits.push('trước '+clockLabel(item.by));
    bits.push('đến hết '+farName(t.due,d));
  }else if(t.due)bits.push((t.due<day?'quá hạn ':'hạn ')+(item?.by!=null&&t.due===day?clockLabel(item.by):dayName(t.due,d).toLocaleLowerCase('vi')));
  else if(recurring(t)&&item?.by!=null)bits.push('trước '+clockLabel(item.by));
  if(t.priority==='Cao')bits.push('gấp');
  if(recurring(t))bits.push('lặp lại');
  if(block?.clash)bits.push('<em>trùng giờ</em>');
  if(block?.late)bits.push('<em>'+lateText(block.late,d)+'</em>');
  return bits.join(' · ');
}
function row(s,t,plan,d,{time='',end='',block=null,kind='',extra='',first=false,check=true}={}){
  return '<li class="day-row '+kind+'"><div class="day-time">'+(time?'<b>'+time+'</b>'+(end?'<small>'+end+'</small>':''):'')+'</div>'+
    (check&&modeOf(t)==='check'?button('<span class="hud-check" aria-hidden="true"></span>','dayDone',idAttr(t.id)+' class="day-check" aria-label="Hoàn thành: '+esc(t.title)+'"'):'<span class="day-dot"></span>')+
    '<div class="day-what"><strong>'+esc(t.title)+'</strong><small>'+meta(s,t,plan,d,block)+'</small>'+extra+'</div>'+menuMarkup(s,t,plan,d,{first})+'</li>';
}
function reliefMarkup(s,plan,d){
  const options=reliefs(s,plan,d),name=id=>'“'+esc(byId(s,id).title)+'”';
  const facts=plan.impossible.map(x=>'<p>'+name(x.id)+' cần '+spanLabel(x.need)+' mà trước '+clockLabel(x.limit)+' chỉ còn '+(x.have?spanLabel(x.have)+' trống':'không phút nào trống')+'.</p>').join('');
  if(options[0]?.closing)return '<section class="day-relief"><h3>Khép ngày '+clockLabel(plan.end)+'</h3><p>'+(options[0].moves.length>1?'Còn '+options[0].moves.length+' việc':'Còn '+name(options[0].moves[0].id))+' chưa tới lượt. Việc lặp lại sẽ tự trở lại theo lịch.</p><div class="row-actions">'+button('Để sang ngày mai','day-relief',proposal(options[0]))+'</div></section>';
  if(plan.end<=plan.start)return '';
  if(!plan.out.length&&!facts)return '';
  const out=plan.out.length?'<p>'+plan.out.slice(0,3).map(name).join(', ')+(plan.out.length>3?' và '+(plan.out.length-3)+' việc nữa':'')+' chưa có chỗ trước '+clockLabel(plan.end)+'.</p>':'';
  const row=o=>{
    if(o.type==='first')return '<li>'+button('Làm '+name(o.id)+' trước','dayFirst',idAttr(o.id))+'<span>Kịp hạn, nhưng xếp trước việc bạn đang đặt lên đầu.</span></li>';
    if(o.type==='rest')return '<li>'+button('Làm qua giờ nghỉ','day-no-rest')+'<span>Kịp hạn, riêng hôm nay bỏ quãng nghỉ '+clockLabel(plan.rest[0])+'.</span></li>';
    if(o.type==='late')return '<li>'+button('Khép ngày lúc '+clockLabel(o.end),'dayLate','data-end="'+o.end+'"')+'<span>Thức thêm '+spanLabel(o.extra)+', riêng hôm nay. Mọi việc đủ chỗ.</span></li>';
    const label=o.moves.length>1?'Dời '+o.moves.length+' việc':'Dời '+name(o.moves[0].id);
    const text=o.moves.map(m=>name(m.id)+' '+(m.to?'sang '+dayName(m.to,d).toLocaleLowerCase('vi'):'vào Để ngỏ')).join(', ');
    return '<li>'+button(label,'day-relief',proposal(o))+'<span>'+text+'. '+(o.left?'Vẫn còn '+o.left+' việc chưa đủ chỗ.':'Phần còn lại vừa đủ.')+'</span></li>';
  };
  // Thức muộn không phải lời khuyên: nằm sau một lần mở, chỉ dành cho người đã tự quyết.
  const choices=options.filter(o=>o.type!=='late').map(row).join(''),late=options.find(o=>o.type==='late');
  return '<section class="day-relief"><h3>Hôm nay nhiều hơn quỹ giờ</h3>'+facts+out+(choices?'<ul>'+choices+'</ul>':facts?'<p>Chưa tìm được cách xếp giữ hạn này. Bạn có thể lùi hạn, hoặc thu nhỏ phần phải làm bằng Sửa câu ghi.</p>':'')+
    (late?'<details><summary>Tôi vẫn muốn làm thêm tối nay</summary><ul>'+row(late)+'</ul></details>':'')+'</section>';
}
function budget(s,plan){
  const total=Math.max(1,plan.room),used=Math.min(total,plan.need),over=plan.need>plan.room;
  const text=plan.end<=plan.start?'Đã tới giờ khép ngày. Việc còn lại có thể chờ ngày mai.':
    'Từ giờ tới '+clockLabel(plan.end)+' còn '+spanLabel(plan.room)+' trống ngoài giờ hẹn'+(plan.rest?' và giờ nghỉ':'')+'. '+(plan.need?'Việc đang chờ cần chừng '+spanLabel(plan.need)+', tính cả quãng nghỉ.':'Chưa có việc nào cần xếp.');
  return '<div class="day-budget'+(over?' over':'')+'"><p>'+text+'</p><progress max="'+total+'" value="'+used+'" aria-label="Phần giờ trống đã có việc"></progress></div>';
}
function timeline(s,plan,d){
  const items=[],next=nextStep(s,plan);
  for(const b of plan.blocks)items.push({at:b.start,html:row(s,byId(s,b.id),plan,d,{time:clockLabel(b.start),end:'tới '+clockLabel(b.end),block:b,kind:b.kind+(b.clash||b.late?' clash':''),first:b.id===plan.order[0]?.id||b.id===next?.id,check:!b.part||b.part[0]===1})});
  for(const [a,b] of plan.gaps)if(b-a>=20)items.push({at:a,html:'<li class="day-gap"><div class="day-time"><b>'+clockLabel(a)+'</b></div><span>Trống '+spanLabel(b-a)+'</span></li>'});
  if(plan.rest&&!plan.fixed.some(b=>b.start<=plan.rest[0]&&b.end>=plan.rest[1]))items.push({at:Math.max(plan.rest[0],plan.start),html:'<li class="day-gap day-pause"><div class="day-time"><b>'+clockLabel(Math.max(plan.rest[0],plan.start))+'</b></div><span>Giờ nghỉ tới '+clockLabel(plan.rest[1])+'</span></li>'});
  items.sort((x,y)=>x.at-y.at);
  return items.length?'<ol class="day-line">'+items.map(x=>x.html).join('')+'<li class="day-gap day-close"><div class="day-time"><b>'+clockLabel(Math.max(plan.end,plan.start))+'</b></div><span>Khép ngày</span></li></ol>':'';
}
const simple=(s,t,d,buttons,note)=>'<li class="day-shelf-row"><div><strong>'+esc(t.title)+'</strong><small>'+note+'</small></div><div class="day-shelf-actions">'+buttons+'</div></li>';
function shelf(title,rows,{open=false,head=''}={}){
  return rows.length?'<details class="day-shelf" data-shelf="'+title+'"'+(dayUI.shelves[title]??open?' open':'')+'><summary>'+title+' <b>'+rows.length+'</b></summary>'+head+'<ul>'+rows.join('')+'</ul></details>':'';
}
export function dayBook(s,d=new Date()){
  const plan=planDay(s,d),day=today(d),g=shelves(s,d),pace=paceOf(s),id=t=>idAttr(t.id);
  const move=(t,to,label)=>t.due===day&&to==='tomorrow'&&!plan.jobs.get(t.id)?.overdue&&plan.end>plan.start?'':button(label,'day-move',id(t)+' data-to="'+to+'"');
  const past=plan.past.map(b=>simple(s,byId(s,b.id),d,finish(byId(s,b.id),'Đã xong')+(byId(s,b.id).period==='once'?move(byId(s,b.id),'today','Xếp lại hôm nay')+move(byId(s,b.id),'tomorrow','Để mai'):button('Bỏ buổi này','skip',id(byId(s,b.id)))),clockLabel(b.start)+' tới '+clockLabel(b.end)));
  const waiting=[...plan.impossible.map(x=>x.id).filter(x=>!plan.blocks.some(b=>b.id===x)),...plan.out].map(x=>row(s,byId(s,x),plan,d,{kind:'waiting',time:'—'}));
  // Buổi hẹn của hôm trước thường đã diễn ra: hỏi kết quả trước, không gộp vào nút đưa cả sang hôm nay.
  const held=t=>itemOf(s,t.id)?.at!=null,loose=g.left.filter(t=>!held(t));
  const left=[...loose,...g.left.filter(held)].map(t=>simple(s,t,d,(held(t)?finish(t,'Đã xong'):'')+move(t,'today','Hôm nay')+move(t,'tomorrow','Mai')+move(t,'','Để ngỏ')+(held(t)?'':finish(t,'Đã xong')),(held(t)?'Hẹn ':'Định làm ')+dayName(plannedDay(s,t,day),d).toLocaleLowerCase('vi')));
  const open=g.open.map(t=>simple(s,t,d,move(t,'today','Hôm nay')+move(t,'tomorrow','Mai')+button('Sửa','day-edit',id(t)),[t.minutes?spanLabel(t.minutes):'',t.due?'hạn '+dayName(t.due,d).toLocaleLowerCase('vi'):''].filter(Boolean).join(' · ')||'Chưa chọn ngày'));
  // Bản cũ sửa hạn mà không biết ngày đã xếp: nói ra, không tự dời.
  const warning=g.ahead.filter(({task,day:when})=>task.due&&task.due<when).map(({task:t,day:when})=>
    simple(s,t,d,move(t,'today','Hôm nay')+button('Sửa','day-edit',id(t)),'Hạn '+dayName(t.due,d)+' · Đã xếp '+dayName(when,d)));
  const ahead=g.ahead.map(({task:t,day:when})=>{
    const at=itemOf(s,t.id)?.at;
    if(recurring(t))return simple(s,t,d,button('Sửa','day-edit',id(t)),'Lặp lại, bắt đầu '+farName(when,d));
    const late=at==null?null:pastDue({day:when,at,minutes:t.minutes,due:t.due,by:itemOf(s,t.id).by,period:t.period});
    return simple(s,t,d,move(t,'today','Hôm nay')+button('Sửa','day-edit',id(t)),(late?'<em>'+cap(lateText(late,d))+'</em> · ':'')+dayName(when,d)+(at!=null?' '+clockLabel(at):'')+(t.minutes?' · '+spanLabel(t.minutes):''));
  });
  const done=g.done.map(t=>simple(s,t,d,button('Hoàn tác','undo',id(t)),current(s,t,d).hour===undefined?'Đã thắp đèn':'Xong lúc '+current(s,t,d).hour+' giờ'));
  const over=g.over.map(t=>simple(s,t,d,button('Sửa','day-edit',id(t))+button('Xóa','delete',id(t)+' class="quiet"'),'Lịch lặp đã hết ngày '+Number(t.due.slice(8))+'/'+Number(t.due.slice(5,7))+'/'+t.due.slice(0,4)));
  const lateMeets=plan.fixed.filter(b=>b.late).map(b=>'<p>“'+esc(byId(s,b.id).title)+'” '+lateText(b.late,d)+'. '+button('Sửa câu ghi','day-edit',idAttr(b.id)+' class="link"')+'</p>').join('');
  const rested=g.rested.map(t=>simple(s,t,d,t.skips?.includes(day)?button('Khôi phục','skip',id(t)):'','Nghỉ hôm nay'));
  const paceNote=pace&&(pace.on||pace.percent>=120||pace.percent<=80)?'<p class="day-pace">'+(pace.on?'Ước tính đang nhân '+pace.percent+'% theo nhịp thật của bạn. ':'Trong '+pace.count+' việc đã đo, thời gian thật bằng '+pace.percent+'% số phút bạn ước. ')+button(pace.on?'Dùng số phút tôi ghi':'Xếp ngày theo nhịp thật','dayPace','class="link" data-on="'+(pace.on?'':'1')+'"')+'</p>':'';
  const base=s.dongNgay?.end??1320,ends=[...new Set([...Array.from({length:14},(_,i)=>1020+i*30),1439,base])].sort((a,b)=>a-b);
  const rest=s.dongNgay?.rest??REST,rests=[[690,750],[690,780],[720,765],[720,780],[720,810],[750,810]];
  if(rest&&!rests.some(r=>r+''===rest+''))rests.push(rest);
  const restPick='<label class="day-end">Giờ nghỉ trưa <select data-day-rest><option value="">Không giữ</option>'+rests.map(r=>'<option value="'+r+'"'+(rest&&r+''===rest+''?' selected':'')+'>'+clockLabel(r[0])+' tới '+clockLabel(r[1])+'</option>').join('')+'</select></label>'+
    (s.dongNgay?.noRest===day?'<small>Hôm nay không giữ</small>':'');
  const settings=restPick+'<label class="day-end">Khép ngày lúc <select data-day-end>'+ends.map(m=>'<option value="'+m+'"'+(m===base?' selected':'')+'>'+clockLabel(m)+'</option>').join('')+'</select></label>'+
    (dayEnd(s,day)!==base?'<small>Riêng hôm nay '+clockLabel(dayEnd(s,day))+'</small>':'');
  const reentry=reentryMarkup(s,d);
  return '<div class="day-book" data-day-book>'+undoMarkup()+reentry+nowMarkup(s,plan,d)+
    (warning.length?shelf('Ngày làm sau hạn',warning,{open:true}):'')+
    (left.length?'<section class="day-left">'+shelf('Còn từ hôm trước',left,{open:!reentry,head:loose.length>1||g.left.filter(held).length>1?'<div class="row-actions">'+(loose.length>1?button('Đưa '+loose.length+' việc vào hôm nay','day-move-all','data-to="today"')+button('Để ngỏ tất cả','day-move-all','data-to=""'):'')+(g.left.filter(held).length>1?button('Các buổi hẹn đều đã xong','day-held-done',''):'')+'</div>':''})+'</section>':'')+
    (lateMeets?'<section class="day-relief" data-late-meets><h3>Giờ hẹn vượt quá hạn</h3>'+lateMeets+'</section>':'')+reliefMarkup(s,plan,d)+
    (past.length?shelf('Đã qua giờ hẹn, chưa ghi kết quả',past,{open:true}):'')+
    budget(s,plan)+timeline(s,plan,d)+
    (waiting.length?'<h3 class="day-sub">Chưa có chỗ</h3><ol class="day-line">'+waiting.join('')+'</ol>':'')+
    shelf('Sắp tới',ahead)+shelf('Để ngỏ',open,{open:!plan.blocks.length})+shelf('Đã xong hôm nay',done)+shelf('Nghỉ hôm nay',rested)+shelf('Lịch lặp đã kết thúc',over)+
    rhythmMarkup(s)+
    '<div class="day-foot">'+settings+paceNote+'</div></div>';
}
export function sparkForm(s,t){
  const currentSpark=sparkOf(s,t.id);
  return '<h2>Bước mở đầu '+SPARK_MINUTES+' phút</h2><p class="detail">Thu nhỏ “'+esc(t.title)+'” thành một hành động nhỏ tới mức không cần lấy đà.</p>'+
    '<form data-form="day-spark" '+idAttr(t.id)+'><label>Chỉ làm bước này trong '+SPARK_MINUTES+' phút đầu'+
    '<input name="spark" type="text" maxlength="120" value="'+esc(currentSpark)+'" placeholder="Ví dụ: mở tài liệu và viết 3 gạch đầu dòng" autocomplete="off"></label>'+
    '<div class="row-actions"><button type="submit" name="intent" value="start" class="primary">Khởi thế '+SPARK_MINUTES+' phút ngay</button>'+
    '<button type="submit" name="intent" value="save">Chỉ lưu bước này</button>'+button('Hủy','close')+'</div></form>';
}
export function editForm(s,t,d=new Date()){
  const item=itemOf(s,t.id),day=plannedDay(s,t,today(d));
  const line=writeLine({title:t.title,period:t.period,weekdays:t.weekdays??[],repeatEvery:t.repeatEvery??1,minutes:t.minutes,due:t.due??'',priority:t.priority,start:shownStart(t,today(d)),part:item?.part??null,
    at:item?.at??null,by:item?.by??null,from:item?.from??null,day},d);
  return '<h2>Sửa câu ghi</h2><form data-form="day-edit" '+idAttr(t.id)+' data-open="'+(t.period==='once'&&!day)+'"><label>Viết lại việc này bằng lời của bạn'+
    '<textarea name="text" data-day-line rows="2" required>'+esc(line)+'</textarea></label><div class="day-preview" data-day-preview>'+editPreview(line,d)+'</div>'+
    '<div class="row-actions"><button class="primary">Lưu</button>'+button('Mở đầy đủ','edit',idAttr(t.id))+button('Hủy','close')+'</div></form>';
}
export function editPreview(text,d=new Date()){
  const x=parseLine(text,d);
  return text.trim()?'<ul>'+lineMarkup(choose(x,dayUI.alts.has(text.trim())),text.trim(),d)+'</ul>':'';
}
// Lời Người giữ đèn: chỉ sự thật của ngày, không nhận xét người chơi.
export function keeperBrief(s,d=new Date()){
  const plan=planDay(s,d),next=nextStep(s,plan),{total,done}=dayProgress(s,plan,d);
  if(!next||total===done)return '';
  const t=byId(s,next.id),title='“'+esc(t.title)+'”';
  const line=next.kind==='rest'?'Giờ nghỉ của ngươi. Lửa để ta trông, tới '+clockLabel(plan.rest[1])+' hãy hay.':next.kind==='running'?'Ngươi đang làm dở '+title+'. Ta trông lửa cho.':
    plan.session?title+(next.kind==='paused'?' đang tạm dừng. ':' đang đợi ngươi xác nhận thời gian. ')+(plan.resting?'Giờ nghỉ còn tới '+clockLabel(plan.rest[1])+', cứ thong thả.':'Lúc nào sẵn sàng thì tiếp.'):
    next.kind==='wait'?'Tới '+clockLabel(next.block.start)+' mới có '+title+'. Khoảng này là của ngươi.':
    'Còn '+(total-done)+' ngọn đợi lửa hôm nay. Gần nhất là '+title+'.';
  return '<p class="keeper-brief">'+line+'</p><div class="row-actions">'+(next.kind==='flow'?button('Bắt đầu việc ấy','dayStart',idAttr(t.id)+' class="primary"'):'')+button('Xem dòng ngày','day-open')+'</div>';
}
