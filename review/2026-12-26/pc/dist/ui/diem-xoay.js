import {button,esc} from './markup.js';
import {dxView,timeText} from '../game/diem-xoay.js';
const t=timeText,n=x=>Math.ceil(x-1e-8)+' phút';
const route=x=>x?x.parts.map(g=>t(g.start)+'–'+t(g.end)).join(' + '):'chưa có đủ giờ đã khai';
// Do not ceil a fractional deficit (1 second is not 1 minute). The live
// clock may contain milliseconds; report approximately at second precision.
const exactDuration=x=>{
 if(x===0)return '0 phút';
 const sec=x*60,rounded=Math.round(sec);
 if(x>0&&rounded===0)return 'dưới 1 giây';
 const prefix=Math.abs(sec-rounded)>1e-6?'khoảng ':'';
 const mins=Math.floor(rounded/60),secs=rounded%60;
 return prefix+(mins?mins+' phút'+(secs?' '+secs+' giây':''):secs+' giây');
};
const exactClock=x=>{
 const sec=Math.round(x*60);
 const hm=String(Math.floor(sec/3600)).padStart(2,'0')+':'+String(Math.floor(sec/60)%60).padStart(2,'0');
 return sec%60||Math.abs(x-Math.round(x))>1e-8?hm+':'+String(sec%60).padStart(2,'0'):hm;
};
function missingBeforeDeadline(v){
 const q=v.shortfall;
 if(!q)return '';
 const d=exactDuration,span=q.longest;
 const held=v.held?' Nếu có quyền trả phần khung còn lại của việc đang làm:':'';
 const need=n(v.b.remaining),total=d(q.total);
 const enough=q.total+1e-8>=v.b.remaining;
 const longest=span?' '+exactClock(span.start)+'–'+exactClock(span.end)+' ('+d(q.longestMinutes)+(Math.abs(span.start*60-Math.round(span.start*60))>1e-6||Math.abs(span.end*60-Math.round(span.end*60))>1e-6?', mốc giờ xấp xỉ':'')+')':' '+d(q.longestMinutes);
 return held+(v.split?' Trước hạn chỉ còn '+total+' rảnh, cần '+need+'; thiếu '+d(q.missing)+' tổng thời lượng.':
  (enough?' Trước hạn có '+total+' rảnh, nhưng không có '+need+' liền.':' Trước hạn chỉ còn '+total+' rảnh, cần '+need+' liền.')+' Khoảng liền dài nhất:'+longest+'; thiếu '+d(q.missing)+' liên tục.')+(v.held?' Không tự trả khung.':'');
}
const arg=v=>'data-signature="'+esc(v.sig)+'"';
const sampleClock=v=>'<form data-form="dx-clock" class="dx-clock"><label>Giờ tình huống <input name="clock" type="time" value="'+t(v.now)+'" required></label><button type="submit">Đổi giờ mẫu</button></form>';
function sampleSettings(v){
 if(!v.sample)return '';
 const meeting=v.p.blocks.find(x=>x.id==='dx-meeting'),letter=v.p.items.find(x=>x.id==='dx-letter'),dossier=v.p.items.find(x=>x.id==='dx-dossier');
 if(!meeting||!letter||!dossier)return '';
 return '<details class="dx-settings"><summary>Chỉnh tình huống mẫu</summary><form data-form="dx-config">'+
 '<input type="hidden" name="clock" value="'+t(v.now)+'">'+
 '<label>Thư còn (phút)<input type="number" name="active" min="1" max="240" value="'+(v.a?.id==='dx-letter'||v.activeMinutes===0?Math.max(1,v.activeMinutes):letter.remaining??30)+'" required></label>'+
 '<label>Hồ sơ còn (phút)<input type="number" name="target" min="1" max="240" value="'+(dossier.remaining??45)+'" required></label>'+
 '<label>Hạn hồ sơ<input type="time" name="due" value="'+esc(dossier.dueTime)+'" required></label>'+
 '<label>Hẹn bắt đầu<input type="time" name="meetStart" value="'+t(meeting.start)+'" required></label>'+
 '<label>Hẹn kết thúc<input type="time" name="meetEnd" value="'+t(meeting.end)+'" required></label>'+
 '<label>Ngày còn rảnh đến<input type="time" name="end" value="'+t(v.p.windows.at(-1).end)+'" required></label>'+
 '<label class="dx-check"><input type="checkbox" name="split" value="yes" '+(v.split?'checked':'')+'> Hồ sơ có thể chia</label>'+
 '<button type="submit">Tính lại với dữ liệu mới</button></form></details>';
}
const bookedHint=v=>v.bookedPast?'<small class="dx-muted">Các việc đã có khung không nằm trong phép so này; xem lại ở '+button('Quỹ giờ','dx-planner')+'.</small>':'';
function detail(v,s,client){
 if(v.back){
  const b=v.back,task=s.tasks.find(x=>x.id===b.id),remaining=v.p.items.find(i=>i.id===b.id)?.remaining;
  return '<div class="dx-resume"><strong>Việc đang dở · '+esc(task?.title??'Việc trước')+'</strong><p>Đã ghi '+b.recorded+' giây khi chuyển việc. '+(remaining?'Còn '+n(remaining)+ ' theo Quỹ giờ. ':'Đã hết dự tính; cập nhật Quỹ giờ trước khi quay lại. ')+(b.note?'Chỗ dừng: '+esc(b.note):'Không đánh dấu việc trước là xong.')+'</p>'+
  (!remaining?button('Xem Quỹ giờ','dx-planner'):s.timer&&s.timer.linked?.id!==b.target?'<p>Kết thúc phiên khác trước khi quay lại.</p>':s.timer&&(s.timer.status==='review'||s.timer.status==='running'&&s.timer.owner!==client)?'<p>Phiên cần xem lại sau tải trang. Xác nhận giờ hoặc tiếp tục trong Bế quan rồi quay lại.</p>'+button('Mở phiên đang ghi','cm-focus-open','data-id="'+esc(s.timer.id)+'"'):button('Ghi giờ hiện tại và quay lại','dx-return','data-id="'+esc(b.id)+'" class="primary"'))+'</div>';
 }
 if(s.timer?.status==='running'&&s.timer.owner!==client)return '<p class="dx-muted">Phiên chưa nối lại ở cửa sổ này. '+button('Xem lại giờ đã đếm','focusRecover','data-id="'+esc(s.timer.id)+'"')+'</p>';
 if(v.kind==='idle')return v.sample?'<p>'+esc(v.reason||'Bắt đầu một phiên gắn với việc để xét tình thế.')+'</p>'+bookedHint(v):v.bookedPast?bookedHint(v):s.timer?.linked&&v.reason&&v.reason.includes('khung đã giữ')?'<p class="dx-muted">'+esc(v.reason)+' '+button('Xem Quỹ giờ','dx-planner')+'</p>':'';
 if(v.dismissed&&!v.dueReminder)return '<p class="dx-muted">Đã chọn giữ việc. '+button('Xem lại lựa chọn','dx-clear')+'</p>';
 if(v.kind==='quiet'&&v.releaseLater)return '<div class="dx-calm"><strong>Không cần gián đoạn.</strong> Làm xong '+esc(v.a.title)+', nếu có quyền hãy trả phần giờ chưa dùng của khung '+t(v.held.start)+'–'+t(v.held.end)+' trước khi bắt đầu '+esc(v.b.title)+'. Dự kiến '+route(v.after)+'. '+button('Xem Quỹ giờ','dx-planner')+'</div>';
 if(v.kind==='quiet')return v.sample?'<div class="dx-calm"><strong>Không cần gián đoạn.</strong> Làm tiếp '+esc(v.a.title)+', '+esc(v.b.title)+' còn khung '+route(v.after)+' trước hạn '+t(v.b.deadlineMinute)+'.</div>':v.split?'<small class="dx-muted">Không cần gián đoạn nếu '+esc(v.b.title)+' được chia. '+button('Không chia việc','dx-split','data-id="'+esc(v.b.id)+'"')+'</small>':'';
 if(v.kind==='lost')return '<div class="dx-lost"><strong>Cơ hội đã khép.</strong> '+esc(v.b.title)+' không thể xong trước '+t(v.b.deadlineMinute)+'.'+missingBeforeDeadline(v)+' '+(v.earliest?'Sớm nhất '+t(v.earliest.end)+' nếu mọi giờ khai báo vẫn rảnh; trễ ít nhất '+exactDuration(v.earliest.end-v.b.deadlineMinute)+'.':'Chưa có giờ khai báo đủ để tính khi nào xong.')+' Không tự dời hạn. <div class="dx-actions">'+button('Giữ nguyên / bỏ qua','dx-keep',arg(v))+button(v.split?'Không chia việc':'Cho phép chia việc này','dx-split','data-id="'+esc(v.b.id)+'"')+'</div>'+bookedHint(v)+'</div>';

 const latest=v.last,wait=Math.max(0,latest-v.now),after=v.after?
 'sớm nhất '+t(v.after.end)+' nếu các giờ khai báo vẫn rảnh'+(v.after.end>v.b.deadlineMinute?' (trễ '+n(v.after.end-v.b.deadlineMinute)+')':''):'không có khung đủ trong phần giờ đã khai';
 const trade=v.trade?' Phương án này có thể làm '+esc(v.a.title)+' lỡ hạn '+t(v.a.deadlineMinute)+'.':'';
 const nowTrade=v.nowTrade?' Chuyển ngay có thể làm việc hiện tại lỡ hạn.':'';
 return '<div class="dx-decision"><div class="dx-head"><div><span class="dx-eyebrow">'+(v.dueReminder?'ĐÃ ĐẾN MỐC NHẮC BẠN CHỌN':'THIÊN CƠ · ĐIỂM XOAY')+'</span><h2>'+esc(v.b.title)+' có thể lỡ hạn</h2></div><div class="dx-cutoff"><small>Bắt đầu muộn nhất</small><strong>'+t(latest)+'</strong><span>'+(wait>0?'Còn '+n(wait):'Ngay lúc này')+'</span></div></div>'+
 '<p class="dx-reason">Nếu làm tiếp '+esc(v.a.title)+' '+n(v.activeMinutes)+', '+esc(v.b.title)+' cần '+n(v.b.remaining)+' '+(v.split?'(được chia)':'liên tục')+' trước '+t(v.b.deadlineMinute)+': '+after+'. '+(v.p.blocks.some(b=>b.id!==v.held?.id)?'Khung khác giữ nguyên: '+v.p.blocks.filter(b=>b.id!==v.held?.id).map(b=>t(b.start)+'–'+t(b.end)).join(', ')+'.':'')+'</p>'+
 '<div class="dx-paths"><div><b>Chuyển ngay</b><span>'+route(v.nowPath)+'</span><small>Việc trước còn '+n(v.activeMinutes)+'; quay lại '+route(v.nowBack)+'.'+nowTrade+'</small></div>'+
 '<div><b>Giữ thêm tới '+t(latest)+'</b><span>'+route(v.preserve)+'</span><small>Việc trước còn '+n(v.left)+'; quay lại '+route(v.planBack)+'.'+trade+'</small></div></div>'+
 (v.held?'<p class="dx-muted">Phương án chuyển cần quyền trả phần khung của '+esc(v.a.title)+' '+t(v.held.start)+'–'+t(v.held.end)+' từ phút đang làm. Không đổi các hẹn khác; không xóa giờ thật.</p>':'')+
 '<div class="dx-actions">'+(v.canSwitch?button('Ghi giờ và chuyển ngay','dx-switch',arg(v)+' class="primary"'+(v.nowTrade?' data-trade="yes"':'')+(v.held?' data-release="'+esc(t(v.held.start)+'–'+t(v.held.end))+'"':'')):'')+
 (v.reminder?'<span class="dx-badge">'+(v.dueReminder?'Đến mốc nhắc ':'Hẹn nhắc lúc ')+t(v.reminder.at)+'</span>'+button('Hủy nhắc','dx-clear'):(wait>5?button('Nhắc lúc '+t(Math.max(v.now,latest-5)),'dx-remind',arg(v)):'') )+
 button('Giữ việc hiện tại','dx-keep',arg(v))+
 '</div><details class="dx-return-note"><summary>Ghi chỗ dừng (không bắt buộc)</summary><input data-dx-note maxlength="120" placeholder="Khi quay lại tôi sẽ…"></details>'+
 '<small class="dx-muted">Ước tính, không bảo đảm. Hẹn cố định giữ nguyên; không tự chuyển hoặc tự dời hạn. '+(v.split?'Được chia việc.':'Cần một khoảng liên tục.')+' '+button(v.split?'Không chia việc':'Cho phép chia việc này','dx-split','data-id="'+esc(v.b.id)+'"')+'</small>'+(v.others?.length?'<p class="dx-other">Chỉ so hai việc này, không tối ưu cả ngày. Còn việc có hạn chưa xếp: '+esc(v.others.join(', '))+'.</p>':'')+bookedHint(v)+'</div>';
}
export function dxMarkup(s,now=new Date(),client=''){
 if(!s.profile||!s.timer&&!s.diemXoay?.back&&!s.diemXoay?.sample&&!s.diemXoay?.retired)return '';
 const v=dxView(s,now),content=detail(v,s,client),retired=s.diemXoay?.retired||v.retired;
 if(!content&&!v.sample&&!retired)return '';
 return '<section class="dx-board" data-dx-content data-dx-state="'+v.kind+'">'+(s.timer?.linked?'<div class="dx-live">Phiên '+(s.timer.status==='paused'?'đã tạm dừng':s.timer.status==='review'?'chờ xác nhận':'đang chạy')+': '+esc(s.timer.linked.title)+' · <span data-dx-elapsed></span> '+(s.timer.status==='paused'?button('Tiếp tục đồng hồ','focusResume','data-id="'+esc(s.timer.id)+'"'):s.timer.status==='running'&&s.timer.owner===client?button('Tạm dừng đồng hồ','focusPause','data-id="'+esc(s.timer.id)+'"'):'')+'</div>':'')+(v.sample?'<div class="dx-simulation"><small>Mẫu giả lập · '+t(v.now)+'; đổi giờ mẫu không cộng thời gian tập trung. Bế quan chạy bằng giây thật.</small>'+sampleClock(v)+'</div>':'')+
 content+(retired?'<p class="dx-muted">Lời nhắc trước không còn phù hợp, đã ngừng. '+button('Đã hiểu','dx-clear')+'</p>':'')+(v.sample&&!v.back?sampleSettings(v):'')+'</section>';
}
