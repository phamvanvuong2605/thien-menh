// Chấp Mệnh · Thiên Cơ. A disposable decision aid, not a new data store.
// A ranking is a design policy, NEVER a probability or a judgement of the
// player. Ranks decide which issue is open; other evidence stays inspectable.
import {snapshotPlan} from './chap-menh-plan.js';
import {goalCapacity} from './capacity-research.js';
import {available,creditedPart,current,dayDate,modeOf,paused,progressOf,shiftDay,today,validDay} from './tasks.js';

const date=x=>x.split('-').reverse().join('/');
const quote=x=>'“'+x+'”';
const span=n=>n==null?'chưa rõ':n<60?n+' phút':Math.floor(n/60)+' giờ'+(n%60?' '+n%60+' phút':'');
const elapsedLabel=n=>n>0&&n<60?'dưới 1 phút':span(Math.floor(n/60));
const clock=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
const cm=(label,cmd,id)=>({label,action:'cm-ui',cm:cmd,id});
const open=(label,action,id)=>({label,action,id});
const planner=()=>cm('Xem lịch ngày','day');
const windows=()=>cm('Đặt giờ rảnh','windows');
const preview=()=>cm('Xem trước lịch','preview');
const edit=t=>open('Sửa việc','edit',t.id);
const editDeadline=t=>open('Xem / sửa hạn','edit',t.id);
const move=t=>open('Chọn ngày khác','tt-move',t.id);
const remaining=t=>cm('Ước tính phần còn lại','remaining',t.id);
const detail=g=>open('Mở mục tiêu','task-plan',g.id);
const level={Thấp:0,Vừa:1,Cao:2};
const deadline=t=>t.due||'9999-12-31';
const imminent=(t,day)=>Boolean(t.due&&t.due<=day);
const dateLimit=t=>date(t.due)+(t.dueTime?' lúc '+t.dueTime:' (chỉ có ngày, chưa đặt giờ)');
const nearest=(a,b)=>deadline(a).localeCompare(deadline(b))||
  (a.dueTime||'24:00').localeCompare(b.dueTime||'24:00')||level[b.priority]-level[a.priority];
const timeBound=t=>t.deadlineMinute!==null||Boolean(t.dueTime&&t.deadlinePassed);

// Counterfactual only for stand-alone, unreserved one-offs. No assumption
// about another day's availability, no changes to deadlines or dependencies.
function flexible(s,p,deficit){
  const unmet=t=>Math.max(0,deficit-t.remaining);
  const linked=new Set((s.vdFlow??[]).flatMap(e=>[e.before,e.after]));
  return p.items.filter(t=>t.period==='once'&&!t.block&&!t.goal&&!linked.has(t.id)&&
    t.remaining>0&&(!t.due||t.due>p.day)&&s.timer?.linked?.id!==t.id)
    .sort((a,b)=>level[a.priority]-level[b.priority]||deadline(b).localeCompare(deadline(a))||
      unmet(a)-unmet(b)||a.remaining-b.remaining)[0];
}

// Deadline reasoning uses only stated calendar fields. For an unmet timed
// deadline, distinguish the wall-clock lower bound from *declared* available
// minutes. Each booked minute is owned by one task; no promise to displace it.
function deadlineIssues(p,d,add){
  const wallNow=d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000;
  const timed=p.items.filter(timeBound).sort(nearest);
  for(const t of timed){
    const limit=t.dueTime, known=t.remaining!==null;
    const secondsLeft=Math.max(0,60*(t.deadlineMinute??0)-(p.day===today(d)?wallNow:0));
    const clockLeft=Math.floor(secondsLeft/60);
    const base=quote(t.title)+' · hạn '+dateLimit(t)+'.';
    const facts={id:t.id,due:t.due,dueTime:limit,remaining:t.remaining,clockLeft,declared:p.declared};
    const edit=editDeadline(t), estimate=remaining(t);
    if(t.deadlinePassed){
      add('clock-passed',101,'Đã qua hạn '+limit,base+' Việc chưa hoàn thành'+
        (known?', còn ước tính '+span(t.remaining):'')+'.'+
        (t.lateReservations.length?' Khung '+clock(t.lateReservations[0].start)+'–'+clock(t.lateReservations[0].end)+' có phần nằm sau hạn.':''),
        'Xem lại hạn hoặc kế hoạch còn lại. Không xếp thêm giờ như thể vẫn kịp hạn cũ.',
        [edit,planner()],facts);
      continue;
    }
    const civilGapSeconds=known?Math.max(0,t.remaining*60-secondsLeft):null;
    const civilGap=civilGapSeconds===null?null:Math.floor(civilGapSeconds/60);
    const usable=p.declared?t.reserved+t.freeBeforeDeadline:null;
    const windowGap=known&&usable!==null?Math.max(0,t.remaining-usable):null;
    const proof=base+(known?' Cần '+span(t.remaining)+'.':' Chưa rõ thời lượng còn lại.')+
      ' Trước '+limit+' còn '+(secondsLeft>=60&&secondsLeft%60?'hơn ':'')+elapsedLabel(secondsLeft)+' theo đồng hồ.'+
      (p.declared?' Trong quỹ đã khai, dùng được '+span(usable)+
        ' ('+span(t.reserved)+' đã giữ + '+span(t.freeBeforeDeadline)+' trống).':
        ' Chưa khai giờ rảnh nên đây không phải giờ có thể làm.');
    const checked={...facts,civilGap,windowGap,usable,available:t.freeBeforeDeadline,booked:t.reserved};
    const late=t.lateReservations[0];
    const lateCopy=late?' Khung '+clock(late.start)+'–'+clock(late.end)+
      ' có phần nằm sau hạn; phần sau hạn không được tính.'+
      (t.lateReservations.length>1?' Tổng cộng '+t.lateReservations.length+' khung có phần sau hạn.':''):'';
    if(civilGapSeconds>0||windowGap>0){
      const title=civilGapSeconds?(civilGap?'Sớm nhất cũng trễ '+span(civilGap):'Sớm nhất cũng trễ dưới 1 phút'):
        'Thiếu '+span(windowGap)+' trong quỹ trước '+limit;
      add('clock-gap',civilGapSeconds?104:103,title,proof+lateCopy,
        civilGapSeconds?'Nếu dự toán đúng, không thể hoàn tất đúng hạn dù bắt đầu ngay. Xem lại dự toán hoặc hạn; các việc khác vẫn theo lịch.':
          'Xem có thể dành thêm giờ trước hạn hay cần sửa kế hoạch. Giờ rảnh sau hạn không bù được phần thiếu.',
        [civilGapSeconds?estimate:planner(),edit],checked);
    }else if(late){
      const mayAdd=Boolean(known&&t.remaining>t.reserved&&t.freeBeforeDeadline>0);
      add('clock-block',102,'Có khung giờ lấn qua hạn '+limit,proof+lateCopy,
        'Giữ giờ đã xếp cho việc khác. Xem lại riêng các khung lấn hạn.',
        [mayAdd?cm('Xem khung cho việc','block',t.id):planner(),edit],checked);
    }else if(!known){
      add('clock-unknown',97,'Chưa thể xét kịp hạn '+limit,proof,
        'Ước tính riêng phần chưa làm để biết còn đủ thời gian hay không.',[estimate,edit],checked);
    }else if(!p.declared){
      add('clock-availability',96,'Chưa biết có giờ làm trước '+limit,proof,
        'Ghi các khoảng thực sự có thể làm trước hạn, rồi phân tích lại.',[windows(),edit],checked);
    }else if(!t.blockedBy&&t.remaining>t.reserved&&t.remaining-t.reserved>t.largestBeforeDeadline){
      add('clock-split',98,'Trước '+limit+' không còn một khung đủ dài',proof,
        'Khung liền còn dài nhất '+span(t.largestBeforeDeadline)+'. Nếu có thể chia việc, chọn từng khoảng trước hạn; không tự chia.',
        [cm('Chọn giờ cho việc','block',t.id),edit],checked);
    }
  }

  // Individual availability can be sufficient for each task, but two tasks
  // cannot spend the same free minute. Count demand not yet covered by each
  // task's own usable bookings and compare cumulative timed deadlines.
  if(p.declared){
    let demand=0,count=0;
    for(const t of timed){
      if(t.deadlinePassed||t.remaining===null||t.remaining<=t.reserved)continue;
      const missing=t.remaining-t.reserved;
      demand+=missing;count++;
      if(count<2||missing>t.freeBeforeDeadline||demand<=t.freeBeforeDeadline)continue;
      add('clock-contention',99,'Nhiều việc cùng thiếu giờ trước '+t.dueTime,
        count+' việc đến hạn không muộn hơn '+t.dueTime+' còn '+span(demand)+
        ' chưa có chỗ, nhưng chỉ '+span(t.freeBeforeDeadline)+' trống trước giờ đó.',
        'Xem các việc gấp và chọn việc cần giữ giờ trước. Thiên Cơ không tự dời việc.',
        [planner(),p.proposals.length&&preview()],{id:t.id,count,gap:demand-t.freeBeforeDeadline,demand,available:t.freeBeforeDeadline});
      break;
    }
  }
}

function scheduleIssues(s,p,add){
  const {day,items,minutes,unknown,totalLeft,shortage,freeMinutes,largest,declared}=p;
  const unpriced=items.filter(t=>t.remaining===null).sort(nearest);
  const extra=unknown?' Chưa tính '+unknown+' việc thiếu dự toán.':'';
  // Without declared time only civil impossibility can be established.
  // Do not assume a conventional 8h shift or that all clock time is free.
  const ceiling=1440-p.elapsedBefore;
  const deficit=declared?shortage:Math.max(0,minutes-ceiling);
  if(deficit>0){
    const movable=declared?flexible(s,p,deficit):null;
    const urgent=items.filter(t=>!t.blockedBy&&t.due&&t.due<=day).sort(nearest)[0];
    const protect=urgent?'Ưu tiên xem '+quote(urgent.title)+' (hạn '+dateLimit(urgent)+'). ':'';
    const partial=Math.max(0,deficit-(movable?.remaining??0));
    const bound=declared?'Trong lịch còn '+span(totalLeft)+(freeMinutes===totalLeft?' trống.':', trong đó '+span(freeMinutes)+' chưa giữ chỗ.'):
      'Chưa biết giờ rảnh. Kể cả dùng hết '+span(ceiling)+' trên đồng hồ đến 24:00 vẫn không đủ.';
    const booked=declared&&shortage>minutes-totalLeft?
      ' Giờ đã giữ cho một việc không tự chuyển sang việc khác.':'';
    const stale=p.staleBlocks.reduce((n,b)=>n+Math.max(0,b.end-Math.max(p.elapsedBefore,b.start)),0);
    const advice=!declared?'Nhập giờ thực sự có thể làm, trừ các cuộc hẹn và giờ nghỉ, rồi phân tích lại trước khi dời việc.':
      stale>=deficit?'Có '+span(stale)+' còn giữ cho việc không còn mở. Kiểm tra chỗ này trước khi dời việc khác.':
      movable?'Nếu dời '+quote(movable.title)+' ('+span(movable.remaining)+', ưu tiên '+movable.priority.toLowerCase()+'), '+
      (partial?'vẫn thiếu ít nhất '+span(partial)+'.':'đủ tổng phút đã tính, chưa chắc vừa từng khung.')+
      ' Kiểm tra ngày nhận trước khi lưu.':
      'Không có việc độc lập, chưa xếp giờ và còn hạn để đề nghị dời. Kiểm tra lại thời lượng và giờ đã giữ.';
    add('overload',96,'Thiếu ít nhất '+span(deficit),
      'Phần việc đã ước tính cần '+span(minutes)+'. '+bound+booked+extra,protect+advice,
      [!declared&&windows(),stale<deficit&&movable&&move(movable),declared&&planner()],
      {minutes,deficit,declared,totalLeft,freeMinutes,moveId:movable?.id,protectId:urgent?.id,partial});
  }else if(!declared&&items.length){
    const urgent=items.filter(t=>!t.blockedBy&&t.remaining&&imminent(t,day)).sort(nearest)[0];
    add('availability',urgent?85:minutes?68:60,minutes?'Cần '+span(minutes)+' · chưa biết giờ rảnh':'Chưa đặt giờ rảnh',
      (urgent?quote(urgent.title)+' đến hạn '+dateLimit(urgent)+', cần '+span(urgent.remaining)+'. ':
      minutes?'Cần '+span(minutes)+' cho '+(items.length-unknown)+' việc đã ước tính.':'Chưa có dự toán nào.')+extra,
      'Chỉ đánh dấu lúc thực sự có thể làm, trừ giờ bận và nghỉ. Thiên Cơ không mặc định một ngày làm việc dài bao nhiêu.',
      [windows()],{minutes,unknown});
  }
  if(p.staleBlocks.some(b=>b.end>p.elapsedBefore)){
    const held=p.staleBlocks.reduce((n,b)=>n+Math.max(0,b.end-Math.max(b.start,p.elapsedBefore)),0);
    add('held',90,span(held)+' vẫn đang giữ chỗ',
      'Việc không còn trong danh sách mở nhưng khoảng giờ chưa được trả lại.',
      'Kiểm tra các giờ cũ. Chỉ bỏ giờ nếu bạn không còn cần chúng.',[planner()],{held});
  }
  if(unpriced.length){
    const t=unpriced[0];
    add('unknown',t.due&&t.due<=day?84:64,unknown+' việc chưa biết còn bao lâu',
      quote(t.title)+(t.overrun?' đã dùng hết dự toán nhưng vẫn mở.':
        t.actualUnknown?' có phiên cũ không rõ thời lượng.':' chưa có số phút còn lại.'),
      'Ước tính riêng phần chưa làm. Không tính việc thiếu dữ liệu là 0 phút hoặc đã xong.',
      [remaining(t)],{id:t.id,unknown,overrun:t.overrun});
  }
  const short=items.filter(t=>!timeBound(t)&&t.block&&t.remaining>t.reserved).sort(nearest)[0];
  if(short){
    const missing=short.remaining-short.reserved,urgent=imminent(short,day);
    const due=short.due?', hạn '+date(short.due):'';
    const ready=freeMinutes>=missing;
    const basis=quote(short.title)+due+', ưu tiên '+short.priority.toLowerCase()+'. Cần '+span(short.remaining)+
      '; còn '+span(short.reserved)+' đã giữ trong '+short.blocks.length+' khung. Còn '+span(freeMinutes)+' trống.';
    add('reservation',urgent?94:79,'Chưa xếp đủ giờ · thiếu '+span(missing),
      basis,ready?'Bạn có thể xếp thêm '+span(missing)+(largest<missing?' qua nhiều khung.':' vào giờ trống.')+' Việc khác vẫn giữ nguyên.':
        'Phần giờ trống chưa đủ bù. Xem lại lịch hoặc sửa ước tính nếu công việc đã tiến thêm.',
      [ready?cm('Thêm khung cho việc','block',short.id):planner(),remaining(short)],
      {id:short.id,available:short.reserved,remaining:short.remaining,missing,due:short.due});
  }
  const fragmented=items.filter(t=>!timeBound(t)&&!t.block&&!t.blockedBy&&t.remaining>largest&&t.remaining<=freeMinutes).sort(nearest)[0];
  if(declared&&fragmented){
    add('fragmented',imminent(fragmented,day)?92:78,'Đủ tổng phút nhưng không có khoảng liền',
      quote(fragmented.title)+' cần '+span(fragmented.remaining)+'. Còn '+span(freeMinutes)+
      ' trống, dài nhất '+span(largest)+'.',
      'Nếu cần làm liền, đổi khung giờ. Nếu có thể chia nhỏ, giữ trước một phần thời gian.',
      [cm('Chọn giờ cho việc','block',fragmented.id),windows()],{id:fragmented.id,largest,freeMinutes});
  }
}

function blockedWork(s,p,add){
  const byId=new Map(s.tasks.map(t=>[t.id,t]));
  for(const t of p.items.filter(t=>t.blockedBy).sort(nearest)){
    const prev=byId.get(t.blockedBy);
    if(!prev)continue;
    const deadlineConflict=t.due&&prev.start>t.due;
    const later=prev.start>p.day;
    const scheduled=p.items.find(i=>i.id===prev.id);
    const last=scheduled?.blocks.at(-1);
    const reverse=t.block&&last&&last.end>t.block.start;
    const title=deadlineConflict?'Ngày hẹn vướng hạn chót':reverse?'Hai bước đang xếp ngược giờ':
      later?'Việc cần làm trước lại hẹn muộn hơn':'Còn một bước trước '+quote(t.title);
    const basis=quote(t.title)+(t.due?' đến hạn '+dateLimit(t):'')+' phải đợi '+quote(prev.title)+
      (later?', đang hẹn '+date(prev.start):', chưa xong')+'.'+
      (reverse?' Việc đầu được xếp đến '+clock(last.end)+' nhưng việc sau bắt đầu lúc '+clock(t.block.start)+'.':'');
    const canMove=later&&!paused(prev)&&s.timer?.linked?.id!==prev.id;
    add('dependency',deadlineConflict?100:reverse||later||imminent(t,p.day)?95:76,title,basis,
      later?'Xem có thể đưa bước trước lên sớm hơn không. Nếu không, xem lại hạn của bước sau.':
        'Kiểm tra bước trước khi dành giờ cho bước sau. Không tự đánh dấu thay bạn.',
      [canMove?move(prev):open('Mở bước trước','edit',prev.id),reverse?planner():open('Mở bước sau','edit',t.id)],
      {before:prev.id,after:t.id,deadlineConflict:Boolean(deadlineConflict),reverse:Boolean(reverse)});
  }
}

// A daily lower bound on shared capacity, not a forecast of goal completion.
// Deliberately use explicit once-only assignments with a known estimate. The
// deadline/dependency cards handle constrained steps separately.
function goalContention(s,p,d,add){
  if(!p.declared||p.freeMinutes<=0)return;
  const dateOfPlan=dayDate(p.day);
  const goals=new Map(s.tasks.filter(g=>g.period==='long'&&(!g.due||g.due>=p.day)&&
    available(g,dateOfPlan,s)&&!current(s,g,d)&&progressOf(s,g,d)<g.target).map(g=>[g.id,g]));
  const groups=new Map();
  for(const t of p.items){
    const g=goals.get(t.goal);
    if(!g||t.period!=='once'||t.start!==p.day||t.dueTime||t.deadlinePassed||t.blockedBy||!(t.remaining>0))continue;
    const missing=Math.max(0,t.remaining-t.reserved);
    if(!missing)continue;
    const row=groups.get(g.id)??{goal:g,id:g.id,minutes:0,steps:0};
    row.minutes+=missing;
    row.steps++;
    groups.set(g.id,row);
  }
  // Pick the two largest individually plausible demands; if their sum fits,
  // no pair proves this particular claim. Generic overload covers other cases.
  const pair=[...groups.values()].filter(x=>x.minutes<=p.freeMinutes)
    .sort((a,b)=>b.minutes-a.minutes||a.id.localeCompare(b.id)).slice(0,2);
  if(pair.length<2)return;
  const demand=pair.reduce((sum,x)=>sum+x.minutes,0),gap=demand-p.freeMinutes;
  if(gap<=0)return;
  const [a,b]=pair;
  add('goal-contention',97,'Hai mục tiêu tranh cùng quỹ giờ · thiếu ít nhất '+span(gap),
    'Theo dự toán còn lại, '+quote(a.goal.title)+' còn '+span(a.minutes)+' chưa có chỗ; '+quote(b.goal.title)+' còn '+span(b.minutes)+
    '. Xét riêng thì từng phần không vượt tổng giờ trống, nhưng cùng cần '+span(demand)+' trong '+span(p.freeMinutes)+' trống.',
    'Xem lịch và chọn mục tiêu cần giữ bước hôm nay; cân nhắc xếp lại bước còn lại nếu hạn cho phép. Không tự dời lịch.',
    [planner(),open('Xem mục tiêu 1','task-plan',a.id),open('Xem mục tiêu 2','task-plan',b.id)],
    {day:p.day,freeMinutes:p.freeMinutes,demand,gap,goals:pair.map(({id,minutes,steps})=>({id,minutes,steps}))},
    'Chỉ tính các bước một lần đã hẹn ngày này, có dự toán còn lại, không có hạn theo giờ hoặc bước trước chưa xong. Giờ đã giữ chỉ tính cho việc của khung đó. Đủ tổng phút không có nghĩa là vừa khung hay chắc chắn đạt đích.');
}

function goalIssues(s,d,add){
  const now=today(d);
  for(const g of s.tasks.filter(t=>t.period==='long'&&t.due&&(!t.start||t.start<=now)&&!paused(t)).sort(nearest)){
    const base=progressOf(s,g,d);
    if(base>=g.target)continue;
    const unit=g.unit||(modeOf(g)==='steps'?'bước':'đơn vị');
    const progress=quote(g.title)+': '+base+'/'+g.target+' '+unit+', hạn '+date(g.due)+'.';
    if(g.due<now){
      add('goal-late',88,'Mục tiêu đã qua hạn, còn '+(g.target-base)+' '+unit,
        progress,'Xem lại phạm vi hoặc hạn, giữ nguyên phần đã làm.',[detail(g),open('Sửa mục tiêu','edit',g.id)],
        {id:g.id,base,target:g.target,due:g.due});
      continue;
    }
    const q=goalCapacity(s,g,d);
    if(q.kind==='capacity'&&q.gap>0){
      const count=q.excluded.length;
      const late=q.sources.filter(t=>t.period==='once'&&t.start>g.due&&!current(s,t,d)&&!paused(t))
        .sort((a,b)=>a.start.localeCompare(b.start))[0];
      const reconsider=late?'Việc '+quote(late.title)+' hẹn '+date(late.start)+', sau hạn mục tiêu. Thử đưa việc này lên sớm hơn thay vì tạo việc trùng.':
        'Đây là giới hạn của lịch các bước này, không phải dự báo. Kiểm tra nguồn góp khác trước khi thêm bước.';
      add('goal-gap',g.due===now?91:74,'Riêng các bước đã tính còn thiếu '+q.gap+' '+unit,
        progress+' Từ '+date(now)+', nếu hoàn thành mọi lượt hợp lệ của '+q.rows.length+
        ' bước góp cố định, tối đa đạt '+q.possible+'/'+g.target+'.'+(count?' Có '+count+' bước khác chưa tính.':''),
        reconsider,
        late?[s.timer?.linked?.id!==late.id&&open('Hẹn lại bước đã có','tt-move',late.id),detail(g)]:[detail(g),open('Thêm bước','tt-next',g.id)],
        {id:g.id,base,target:g.target,possible:q.possible,gap:q.gap,excluded:count,lateId:late?.id});
    }else if(!q.sources.length&&!q.excluded.length&&g.creditSteps){
      add('project-empty',62,'Dự án chưa có bước liên kết',progress,
        'Nếu muốn tiếp tục, thêm một việc cụ thể có thể đóng góp vào đích này.',
        [open('Thêm bước','tt-next',g.id),detail(g)],{id:g.id,base});
    }
  }
}

// A small, falsifiable weekly observation: compare the current allowance with
// *observed* accepted focus for equivalent completed project steps. Old goals
// have mutable units with no unit history. Only creditSteps projects lock the
// unit after progress, so do not claim that other goals are comparable.
function weeklyCalibration(s,p,d,add){
  if(p.day!==today(d)||s.timer)return;
  const byId=new Map(s.tasks.map(t=>[t.id,t]));
  const candidates=p.items.filter(i=>i.goal&&i.estimate&&!i.override&&!i.seconds&&!i.actualUnknown&&
    i.mode==='check'&&['daily','weekdays','interval'].includes(i.period));
  if(!candidates.length)return;
  const start=shiftDay(p.day,-7),inside=key=>key>=start&&key<p.day;
  const groups=new Map(candidates.map(t=>[t.id,new Map()]));
  const slot=(id,day)=>{
    const days=groups.get(id);
    if(!days.has(day))days.set(day,{seconds:0,works:[]});
    return days.get(day);
  };
  for(const r of s.journeyWork??[]){
    if(groups.has(r.task)&&inside(r.day))slot(r.task,r.day).works.push(r);
  }
  for(const f of Object.values(s.grants)){
    if(f.type!=='focus'||!groups.has(f.task)||!(inside(f.day)||inside(f.linkedDay)))continue;
    if(f.day!==f.linkedDay||f.taskTitle!==byId.get(f.task).title||!Number.isSafeInteger(f.seconds)||f.seconds<=0){
      for(const key of [f.day,f.linkedDay])if(inside(key))slot(f.task,key).invalid=true;
    }else slot(f.task,f.day).seconds+=f.seconds;
  }
  for(const i of candidates){
    const t=byId.get(i.id),g=byId.get(i.goal);
    if(t.flow!=='fixed'||!g?.creditSteps||!g.unit||!available(g,d,s)||progressOf(s,g,d)>=g.target)continue;
    const examples=[];
    for(const [day,row] of groups.get(t.id)){
      const grant=s.grants[t.id+':'+day],work=row.works[0];
      if(row.invalid||!row.seconds||row.works.length!==1||grant?.type!=='task'||grant.day!==day||
        grant.title!==t.title||!work.fixed||work.title!==t.title||work.cycle!==day||work.links.length!==1||
        work.source!=='direct'||work.amount!==1||work.remaining!==1)continue;
      const link=work.links[0];
      if(link.task!==g.id||link.title!==g.title||link.cycle!=='all'||creditedPart(work,link)!==t.contribution)continue;
      examples.push({day,seconds:row.seconds});
    }
    // No productivity score or advice to cut the budget from partial timing.
    // The ONLY positive signal is a consistent, one-sided underestimate.
    if(examples.length<2||examples.some(x=>Math.floor(x.seconds/60)<=i.estimate))continue;
    examples.sort((a,b)=>a.day.localeCompare(b.day));
    const lower=Math.floor(Math.min(...examples.map(x=>x.seconds))/60);
    const label=examples.map(x=>date(x.day).slice(0,5)+': '+Math.floor(x.seconds/60)+'′').join(' · ');
    add('calibration',71,'Dự tính '+span(i.estimate)+' hôm nay có thể hơi ít',
      'Trong 7 ngày trước, '+examples.length+' lượt '+quote(t.title)+' có đủ số liệu. Mỗi lượt góp '+
      t.contribution+' '+g.unit+' vào '+quote(g.title)+' và ghi nhận ít nhất '+span(lower)+' tập trung.',
      'Nếu phần việc hôm nay tương tự, cân nhắc chừa thêm thời gian. Số phút tập trung chưa chắc là toàn bộ công sức.',
      [remaining(i),detail(g)],{id:t.id,goal:g.id,amount:t.contribution,estimate:i.estimate,lower,examples},
      'Phút tập trung đã xác nhận (lấy phần nguyên): '+label+'. Chỉ đối chiếu những lượt hoàn thành cùng ngày với phần góp còn hiệu lực.');
    break;
  }
}

export function insightForPlan(s,day,d=new Date(),options={}){
  // Consent check must precede *all* state access, even for empty plans.
  if(options.granted!==true||!validDay(day))return null;
  const p=snapshotPlan(s,day,d),now=today(d),findings=[];
  const add=(kind,rank,title,basis,advice,links=[],facts={},evidence)=>
    findings.push({kind,rank,title,basis,advice,actions:links.filter(Boolean),facts,evidence});
  const actual=p.actualSeconds&&p.actualSeconds<60?'dưới 1 phút':span(p.actual);
  const summary=(day<now?'Ngày đã qua':p.items.length+' việc đang mở')+
    (day>now?'':' · Tập trung đã xác nhận: '+actual+(p.actualUnknown?' (chưa tính '+p.actualUnknown+' phiên thiếu số phút)':''));
  if(day<now){
    add('history',0,'Chỉ xem lại ngày đã qua','Không suy ngược phần việc còn lại từ danh sách hiện tại.',
      'Mở lịch để đối chiếu các giờ đã giữ và thời gian tập trung đã xác nhận.',[planner()]);
  }else if(p.rest){
    add('rest',0,'Đây là ngày nghỉ','Bạn đã đặt lịch nghỉ'+(p.items.length?'; việc riêng vẫn còn trong Sổ.':'.'),
      'Không đề xuất xếp việc vào ngày này.',[planner()]);
  }else{
    deadlineIssues(p,d,add);
    scheduleIssues(s,p,add);
    blockedWork(s,p,add);
    goalIssues(s,d,add);
    goalContention(s,p,d,add);
    weeklyCalibration(s,p,d,add);
    const urgent=p.items.filter(t=>!t.blockedBy&&t.due&&t.due<=day).sort(nearest)[0];
    if(urgent&&!urgent.dueTime&&urgent.due<now){
      add('late',86,'Một việc đã qua hạn',quote(urgent.title)+' có hạn '+dateLimit(urgent)+', chưa hoàn thành.',
        'Xem lại hạn trước khi hẹn sang ngày khác.',[edit(urgent)],{id:urgent.id});
    }
    const missed=p.items.filter(t=>!t.block&&!t.blockedBy&&t.remaining>0&&!t.proposal&&t.remaining<=p.largest&&(!timeBound(t)||!t.deadlinePassed&&t.remaining<=t.largestBeforeDeadline)&&(!t.due||t.due>=day||t.period==='once'));
    if(!p.shortage&&missed.length&&p.proposals.length){
      const t=missed[0];
      add('packing',77,'Lịch thử chưa xếp hết việc',
        quote(t.title)+' cần '+span(t.remaining)+', chưa tìm được chỗ sau khi xếp các việc trước.',
        'Chưa thể kết luận không đủ giờ. Xem lịch thử hoặc chọn giờ cho việc này trước.',
        [preview(),cm('Chọn giờ cho việc','block',t.id)],{id:t.id,missed:missed.length});
    }
    const candidate=p.items.filter(t=>t.proposal).sort(nearest)[0];
    if(candidate){
      const b=candidate.proposal;
      add('preview',imminent(candidate,day)?83:40,'Có thể xếp '+p.proposals.length+' việc chưa giữ giờ',
        quote(candidate.title)+' có thể làm lúc '+clock(b.start)+'–'+clock(b.end)+
          (candidate.due?', hạn '+dateLimit(candidate):'')+', ưu tiên '+candidate.priority.toLowerCase()+'.',
        'Lịch thử chỉ dùng khoảng trống, không thay các giờ đã giữ. Bạn chọn việc muốn xếp trước khi lưu.',
        [preview()],{id:candidate.id,start:b.start,end:b.end,count:p.proposals.length});
    }
    const dateOnly=p.items.filter(t=>t.due===day&&!t.dueTime).sort(nearest)[0];
    if(dateOnly){
      add('date-only',-5,'Có việc chỉ đặt hạn theo ngày',quote(dateOnly.title)+' có hạn ngày '+date(day)+', chưa đặt giờ.',
        'Thiên Cơ không lấy giờ từ tên hay ghi chú. Nếu có giờ chót, đặt nó trong mục Hạn chót.',
        [editDeadline(dateOnly)],{id:dateOnly.id});
    }
    if(findings.every(r=>r.kind==='date-only')){
      const slot=p.blocks.find(b=>b.end>p.elapsedBefore&&p.items.some(t=>t.id===b.id&&t.remaining!==null&&!t.blockedBy));
      const booked=slot&&p.items.find(t=>t.id===slot.id);
      if(booked){
        add('booked',0,'Đã giữ giờ cho '+quote(booked.title),
          'Khung gần nhất '+clock(slot.start)+'–'+clock(slot.end)+'. Tổng thời gian còn giữ: '+span(booked.reserved)+' cho '+span(booked.remaining)+' cần làm.',
          'Giữ lịch nếu vẫn phù hợp. Thời gian đã giữ không tự tính thành tiến độ.',[planner()],{id:booked.id});
      }else if(p.items.length){
        add('manual',0,'Xem lại các giờ chưa xếp','Chưa có khung giờ đề xuất cho các việc còn lại.',
          'Mở lịch để tự chọn khoảng phù hợp.',[planner()]);
      }else{
        add('quiet',0,'Chưa có việc cần xếp trong ngày','Không có việc mở trong danh sách ngày này.',
          'Không cần thêm việc để sử dụng Thiên Cơ.',[planner()]);
      }
    }
  }
  findings.sort((a,b)=>b.rank-a.rank);
  return {day,summary,findings};
}
