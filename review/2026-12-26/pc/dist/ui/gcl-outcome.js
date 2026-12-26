// A day-only ledger. No additional storage, no read of diary or timer.
import {esc} from './markup.js';
const title=(s,id)=>s.tasks.find(t=>t.id===id)?.title??'Việc không còn trong Sổ';
const hm=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const span=b=>hm(b.start)+'–'+hm(b.end);
const reason={undone:'Đã hoàn tác lịch đã chọn',revised:'Lịch hoặc việc đã thay đổi', 'completion-undone':'Ghi nhận hoàn thành đã bỏ hoặc đổi'};
export function gclOutcomeMarkup(s,v){
 const events=[...(v.observations??[]),...(v.unresolved??[]),...(v.retired??[])].sort((a,b)=>b.day.localeCompare(a.day));
 if(!events.length)return '';
 const rows=events.map(e=>{
  let text='<li style="margin-bottom:.65rem"><b>'+esc(title(s,e.child))+'</b> · '+esc(e.day);
  if(e.retired)return text+'<br>'+esc(reason[e.retired]??'Đã bảo lưu')+'; không còn dùng dấu này để đối chiếu. Giờ công đã ghi không bị xóa bởi Giáp Cốt Lục.</li>';
  const scheduled=e.alternative.filter(b=>b.id===e.child).map(span).join(', ');
  const chosen=e.chosen.map(b=>title(s,b.id)+' '+span(b)).join(' · ');
  text+='<br><b>Dự kiến khi chọn:</b> '+esc(chosen)+'. Bước mục tiêu chưa có chỗ hôm đó; phương án kia có '+esc(scheduled)+'. Hạn ngày '+esc(e.due)+'.';
  if(e.outcome){
   const actual=e.outcome.day, rel=actual>e.due?'sau ngày hạn':actual<e.due?'trước ngày hạn':'cùng ngày hạn';
   text+='<br><b>Đã ghi:</b> hoàn thành '+esc(actual)+' ('+esc(rel)+'). '+(actual===e.due?'Chưa biết có trước giờ hạn. ':'')+'Không quy kết nguyên nhân.';
  }else{
   const t=s.tasks.find(t=>t.id===e.child);
   text+='<br><b>Chưa rõ kết quả:</b> chưa có ghi nhận hoàn thành đối chiếu được; không có nghĩa là chưa làm.';
   if(t?.start){
    const blocks=(s.chapMenh?.days?.[t.start]?.blocks??[]).filter(b=>b.id===e.child);
    if(blocks.length)text+='<br><b>Đã giữ khung trong lịch:</b> '+esc(t.start)+' · '+esc(blocks.map(span).join(', '))+'. Chỉ là lịch, chưa xác nhận hoàn thành.';
    else if(t.start!==e.day)text+=' Ngày làm đang xếp '+esc(t.start)+' chỉ là kế hoạch, chưa có khung đã giữ.';
   }
  }
  return text+'</li>';
 }).join('');
 return '<ul aria-label="Dự kiến và kết quả từng lựa chọn">'+rows+'</ul>';
}
