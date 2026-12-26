import {button,esc} from './markup.js';
import {insightForPlan} from '../game/chap-menh-insight.js';
import {validDay,today} from '../game/tasks.js';

const dayVN=day=>day.split('-').reverse().join('/');
const dayAttr=day=>'data-day="'+esc(day)+'"';
const link=(a,day)=>button(esc(a.label),a.action,dayAttr(day)+
  (a.cm?' data-cm="'+esc(a.cm)+'"':'')+(a.id?' data-id="'+esc(a.id)+'"':''));
function finding(row,day,first){
  const markup='<p>'+esc(row.basis)+'</p><p>'+esc(row.advice)+'</p>'+
    '<div class="row-actions">'+row.actions.map(a=>link(a,day)).join('')+'</div>'+
    (row.evidence?'<details><summary style="padding:.55rem 0;cursor:pointer">Xem từng lượt</summary><p>'+esc(row.evidence)+'</p></details>':'');
  const kind=' data-finding="'+esc(row.kind)+'"';
  return first?'<article'+kind+'>'+markup+'</article>':
    '<details'+kind+'><summary style="padding:.55rem 0;cursor:pointer">'+esc(row.title)+'</summary>'+markup+'</details>';
}

// This entry must never run the analysis on render, including re-renders on
// timer ticks. The caller passes {granted:true} only for this one modal.
export function chapMenhInsight(state,day,now=new Date(),options={}){
  if(!validDay(day))return '';
  if(options.granted!==true){
    return '<section class="cm-insight">'+(options.compact?'':'<strong>Thiên Cơ</strong>')+
      '<p class="detail">Chỉ lần này, trên máy: xem việc ngày '+dayVN(day)+', giờ rảnh, lịch nghỉ, thứ tự việc, tiến độ mục tiêu và phiên tập trung. '+
      (day===today(now)?'Đối chiếu bước lặp với 7 ngày trước. ':'')+'Không đọc Nhật ký hay sửa lịch.</p>'+
      button('Phân tích kế hoạch','cm-analyze',dayAttr(day))+'</section>';
  }
  const result=insightForPlan(state,day,now,{granted:true});
  return '<section class="cm-insight cm-insight-result tc-card" style="overflow-wrap:anywhere"><span class="eyebrow">Thiên Cơ · '+dayVN(day)+'</span>'+
    '<h2>'+esc(result.findings[0].title)+'</h2>'+
    '<p class="detail">'+esc(result.summary)+'</p>'+
    result.findings.map((r,i)=>finding(r,day,!i)).join('')+
    '<p class="detail">Theo Sổ lúc mở. Không tự sửa lịch.</p>'+
    '<details><summary style="padding:.55rem 0;cursor:pointer">Phạm vi tính</summary><p>Thiên Cơ đối chiếu điều kiện theo quy tắc trên máy, không dùng AI tạo sinh. Giờ chót chỉ lấy từ trường giờ được đặt riêng, không suy từ tên việc. Khung giờ sau hạn không tính vào thời gian có thể làm đúng hạn. Xung đột thời hạn, giờ thiếu và việc gấp trong ngày được xét trước khoảng thiếu ở mục tiêu xa hơn.</p><p>Chỉ cộng thời gian đã xác nhận. Mỗi việc tính một lần, không cộng thêm dự án chứa việc đó. Khi xét khả năng đạt đích, chỉ tính mục tiêu dài hạn có hạn trong 366 ngày và từ 1 đến 20 bước đánh dấu góp cố định. Không dùng Nhật ký hay nội dung ghi chú.</p></details>'+
    button('Đóng','close')+'</section>';
}
