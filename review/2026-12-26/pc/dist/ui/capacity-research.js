import {capacity,capacityRest,capacitySources,goalCapacity} from '../game/capacity-research.js';
import {available,modeOf,progressOf,today,validDay,daysBetween} from '../game/tasks.js';
import {milestonesOf} from '../game/journey.js';
import {button,esc} from './markup.js';
import {displayNumber,formatDate,units} from './journey-plans.js';
const name=t=>esc(t.title);
const reason=t=>t.flow!=='fixed'?'không góp cố định':modeOf(t)==='steps'?'phải hoàn thành cả danh sách':t.period==='weekly'?'theo tuần':'không phải việc đánh dấu';
export function excludedNotice(tasks){
 if(!tasks.length)return '';
 return '<p class="detail" data-capacity-excluded>Chưa tính phần góp sắp tới của '+tasks.map(t=>'<b>'+name(t)+'</b> ('+reason(t)+')').join('; ')+'. Phần đã ghi vẫn tính.</p>';
}
const exact=(t,x)=>modeOf(t)==='minutes'?x+' phút':displayNumber(t,x)+' '+esc(units(t));
export function goalOutlook(s,t,n){
 if(t.period!=='long'||!t.due||progressOf(s,t,n)>=t.target)return '';
 const q=goalCapacity(s,t,n);
 if(q.kind!=='capacity')return '';
 const fmt=x=>exact(t,x);
 return '<p class="journey-meta" data-goal-outlook>Đến '+formatDate(t.due)+': riêng các bước đánh dấu, tối đa <strong>'+fmt(q.possible)+'</strong> · '+
   (q.gap?'thiếu '+fmt(q.gap)+' so với đích':'đủ tới đích nếu làm hết')+(q.excluded.length?' · chưa tính '+q.excluded.length+' bước khác':'')+'</p>';
}
export function capacityEntry(s,t,n=new Date()){
 if(t.period!=='long'||progressOf(s,t,n)>=t.target)return '';
 const {sources,excluded}=capacitySources(s,t);
 if(!sources.length)return excludedNotice(excluded);
 return '<div class="capacity-entry">'+(!t.due?'<p>Chọn ngày để xem các bước có đủ tới đích.</p>':'')+excludedNotice(excluded)+button('Kiểm tra các bước đã liên kết','capacity-look','data-id="'+esc(t.id)+'"')+'</div>';
}
export function capacityPanel(s,t,cutoff,n=new Date(),options={}){
 const ds=today(n),base=progressOf(s,t,n),m=milestonesOf(t).find(x=>x>base)??t.target;
 const {sources,excluded}=capacitySources(s,t),other=excluded.length;
 const fmt=x=>exact(t,x);
 const due=t.due&&t.due>=ds&&daysBetween(ds,t.due)<=366?t.due:'';
 const cut=cutoff??due;
 const selection={goal:t.id,sourceIds:sources.map(x=>x.id),cutoff:cut,milestone:m};
 const q=cut&&sources.length?capacity(s,selection,n):null;
 const final=cut===due?q:due?goalCapacity(s,t,n):null;
 const target=(final?.kind==='capacity'&&(m!==t.target||cut!==due))?
  '<p data-full-target>Đích '+fmt(t.target)+' · hạn '+formatDate(due)+' · '+(final.possible<t.target?'còn thiếu <strong>'+fmt(t.target-final.possible)+'</strong>':'đủ nếu làm hết các lượt')+' theo lịch các bước đã tính.</p>':'';
 const result=q?.kind==='capacity'?
 '<div class="capacity-result"><span class="eyebrow">ĐẾN '+formatDate(q.cutoff)+'</span><p class="capacity-big">'+fmt(base)+' → tối đa '+fmt(q.possible)+'</p>'+
 '<p>'+(q.gap?'Riêng lịch các bước này còn thiếu <strong>'+fmt(q.gap)+'</strong> để tới mốc '+fmt(m)+'.':'Nếu mọi lượt hợp lệ đều hoàn thành, các bước này đủ tới mốc '+fmt(m)+'.')+'</p>'+target+'<ul>'+
 q.rows.map(r=>'<li>'+esc(sources.find(x=>x.id===r.id).title)+'<small>'+(!r.count?'Không còn lượt hợp lệ'+(sources.find(x=>x.id===r.id).start>q.cutoff?' · bắt đầu sau ngày chốt ('+formatDate(sources.find(x=>x.id===r.id).start)+')':''):r.firstEligibleDays.slice(0,5).map(formatDate).join(', ')+(r.count>5?'…':'')+' · +'+fmt(r.units)+' tối đa')+'</small></li>').join('')+'</ul>'+
 '<p class="detail">Giới hạn từ lịch hiện tại, không phải dự báo hoàn thành. Không tính nguồn khác.</p></div>':
 '<p class="detail">'+(cut?'Chưa đủ căn cứ để tính từ lịch đang ghi.':'Chọn ngày muốn kiểm tra, không cần sửa hạn mục tiêu.')+'</p>';
 const picker='<label>Tính đến ngày <input type="date" id="capacity-cut" min="'+ds+'" max="'+esc(t.due&&t.due>=ds?t.due:'')+'" value="'+esc(cut)+'"></label>'+
 button('Xem theo ngày này','capacity-recheck','data-id="'+esc(t.id)+'"');
 const restUI=options.restEnabled&&q?.kind==='capacity'?restPanel(s,sources,q,selection,n,options,fmt):'';
 return '<article class="capacity-panel"><header><h2>Đủ tới mốc?</h2>'+button('Đóng','close')+'</header><p><strong>'+esc(t.title)+'</strong> · mốc '+fmt(m)+'</p>'+
 result+excludedNotice(excluded)+restUI+'<details class="capacity-date" '+(q?.kind==='capacity'?'':'open')+'><summary>Đổi ngày kiểm tra</summary>'+picker+'</details>'+
 '<p class="detail">Tính '+sources.length+' bước có mức góp cố định.'+(other?' '+other+' bước khác không tính được theo phép này.':'')+' Không đổi công việc hay tiến độ.</p>'+
 '<div class="row-actions">'+button('Về chi tiết mục tiêu','task-plan','data-id="'+esc(t.id)+'"')+'</div></article>';
}

function restPanel(s,sources,q,selection,n,options,fmt){
 const tried=options.restDay!==undefined,raw=options.restDay;
 const x=tried?capacityRest(s,selection,raw,n):null;
 const margin=value=>value<0?'thiếu '+fmt(-value):value>0?'dư '+fmt(value):'vừa đủ';
 const summary=x?.kind==='rest-comparison'?
  '<section data-rest-answer tabindex="-1"><p><strong>Nếu không làm thêm bước nào ngày '+formatDate(x.restDay)+'</strong></p>'+
  '<p>Giữ ngày chốt '+formatDate(x.normal.cutoff)+': <strong>tối đa '+fmt(x.normal.possible)+' → '+fmt(x.after.possible)+'</strong>.</p>'+
  '<p>So với mốc: <strong>'+margin(x.marginBefore)+' → '+margin(x.marginAfter)+'</strong> theo các lượt đã tính.'+
  (x.lostUnits?' Các lượt còn lại góp ít hơn '+fmt(x.lostUnits)+'.':' Không mất lượt nào tính được.')+'</p>'+
  (x.shifted.length?'<ul>'+x.shifted.map(row=>'<li>'+esc(sources.find(t=>t.id===row.id)?.title??'Bước đã liên kết')+': '+
   (row.lost?'-'+fmt(row.lost):'vẫn còn ngày hợp lệ khác trong cùng lượt')+'</li>').join('')+'</ul>':'')+
  '<p class="detail">Việc đã xong giữ nguyên. '+(x.unknownLinked?'Không ước tính '+x.unknownLinked+' nguồn liên kết khác. ':'Chỉ tính các nguồn cố định đã chọn. ')+'Đây là giới hạn, không phải dự báo; không đổi hạn, lịch nghỉ hay công việc.</p></section>':
  tried?'<p data-rest-answer tabindex="-1">Chọn một ngày từ hôm nay đến ngày chốt '+formatDate(q.cutoff)+'. Không tính được ngày ngoài khoảng này.</p>':'';
 return '<details class="capacity-date" '+(tried?'open':'')+'><summary>Nếu nghỉ một ngày?</summary>'+
 '<p>Chỉ giả sử không làm các bước trong ngày chọn. Không đổi lịch.</p>'+
 '<label>Ngày muốn thử nghỉ <input type="date" id="capacity-rest-day" min="'+q.from+'" max="'+q.cutoff+'" value="'+esc(validDay(raw)?raw:'')+'"></label>'+
 '<p class="detail">Từ '+formatDate(q.from)+' đến '+formatDate(q.cutoff)+'. Không thêm ngày nghỉ vào Sổ.</p>'+
 button('So sánh nếu nghỉ ngày này','capacity-rest-recheck','data-id="'+esc(selection.goal)+'" data-cutoff="'+esc(q.cutoff)+'"')+summary+'</details>';
}
