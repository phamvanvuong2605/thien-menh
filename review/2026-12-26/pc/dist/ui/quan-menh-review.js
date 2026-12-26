import {button,esc} from './markup.js';
import {qmReviewRevision,qmReviewView} from '../game/quan-menh-review.js';

const date=d=>typeof d==='string'?d.split('-').reverse().join('/'):'';
const dueDay=v=>date(v.reviewDay);
const close=label=>button(label,'close');
const rev=v=>'data-rev="'+esc(v.rev)+'"';
const pick=(name,items)=>'<select name="'+name+'">'+items.map(([key,label])=>
  '<option value="'+key+'">'+esc(label)+'</option>').join('')+'</select>';

export function qmReviewCard(s,d=new Date()){
  const v=qmReviewView(s,d);
  if(v.state==='off')return '';
  const lead=v.state==='due'?'Bước thử đã đến ngày xem lại.':v.state==='pending'?'Đã hẹn tự xem lại ngày '+dueDay(v)+'.':
    v.state==='expired'?'Quyền xem lại đã hết hạn. Thiên Cơ không đọc tiếp.':'Việc đã thay đổi hoặc không còn; không mở dữ liệu của việc khác.';
  return '<section class="tc-section qm-review-card"><h2>Nhìn lại một bước thử</h2><p>'+lead+'</p><div class="tc-actions">'+
    (v.state==='due'?button('Nhìn lại','qm-review-open','class="primary"'):'')+
    button('Rút quyền xem lại','qm-review-forget',rev(v))+'</div></section>';
}
export function qmReviewEnrollment(s,task,d=new Date()){
  const v=qmReviewView(s,d);
  if(s.tc?.paused)return '<h2>Thiên Cơ đang tạm nghỉ</h2><p>Không bật theo dõi khi quyền Thiên Cơ đang tạm dừng.</p>'+close('Đóng');
  if(!task||task.period!=='once'||task.unplanned)return '<h2>Chưa thể hẹn xem lại</h2><p>Chọn một việc một lần đã có ngày làm trong Sổ.</p>'+close('Đóng');
  if(v.state!=='off')return '<h2>Đang có một lần xem lại</h2>'+qmReviewCard(s,d)+close('Đóng');
  return '<section class="tc-section"><h2>Hẹn xem lại một bước thử</h2><p><strong>'+esc(task.title)+'</strong></p>'+
    '<p>Khi bạn mở Tổng kết hoặc Thiên Cơ sau 7 ngày, bạn có thể xem lại đúng việc này. Cho phép dùng dấu hoàn thành và phiên tập trung đã xác nhận của việc này, không đọc Nhật ký hay ghi chú.</p>'+
    '<p>Không nhắc tự động. Quyền tự hết hạn sau 14 ngày. Bạn có thể rút quyền bất cứ lúc nào; việc trong Sổ vẫn ở đó. Đổi nội dung chính hoặc xóa việc sẽ tắt lần xem lại này.</p>'+
    '<div class="tc-actions">'+button('Cho xem lại việc này','qm-review-enable','class="primary" data-id="'+esc(task.id)+
      '" data-rev="'+esc(qmReviewRevision(s))+'"')+close('Không bật')+'</div></section>';
}
export function qmReviewPanel(v,answer){
  if(v.state!=='due')return '<h2>Chưa có bước thử cần xem</h2>'+close('Đóng');
  const receipt=v.receipt;
  if(answer){
    const titles={stop:'Dừng ở đây cũng có giá trị',wait:'Không cần quyết ngay',solidify:'Giữ lại điều có ích',
      change:'Thử một hướng khác',adjust:'Thu nhỏ bước thử',begin:'Chọn một bước có thể bắt đầu'};
    const draft=answer.step?button('Xem bản nháp cho bước tiếp','qm-handoff','class="primary" data-target="draft" data-minutes="5" data-review-rev="'+esc(v.rev)+'" data-draft="'+
      esc(titles[answer.kind]??'Bước thử tiếp theo')+'" data-method="'+esc(answer.step+' '+(answer.obstacle??'')+' '+(answer.signal??''))+'"'):'';
    return '<section class="tc-section qm-review-answer"><h2>'+esc(titles[answer.kind]??'Nhìn lại bước thử')+'</h2>'+
      '<p>'+esc(answer.text)+'</p>'+(answer.step?'<p>'+esc(answer.step)+'</p>':'')+
      (answer.obstacle?'<p>'+esc(answer.obstacle)+'</p>':'')+
      (answer.signal?'<p><strong>Tự kiểm lại: </strong>'+esc(answer.signal)+'</p>':'')+
      '<div class="tc-actions">'+draft+button('Kết thúc lần xem lại','qm-review-forget',rev(v)+(draft?'':' class="primary"'))+
      button('Sửa câu trả lời','qm-review-open')+close('Để sau')+'</div></section>';
  }
  return '<section class="tc-section"><h2>Nhìn lại một bước thử</h2><p><strong>'+esc(v.title??'Việc bạn chọn')+'</strong></p>'+
    (receipt?.marked||receipt?.sessions
      ?'<p class="detail">Sổ ghi '+(receipt.marked?'đã đánh dấu xong':'việc chưa đánh dấu xong')+
        (receipt.sessions?' và '+receipt.sessions+' phiên tập trung':'')+'. Dấu thực hiện không thay cho kết quả bạn tự quan sát.</p>'
      :'<p class="detail">Sổ chưa có dấu thực hiện trong lần theo dõi này. Bạn có thể đã thử ngoài Sổ.</p>')+
    '<form data-form="qm-review" data-rev="'+esc(v.rev)+'"><label>Cách thử đã đem lại điều gì?'+pick('outcome',[
      ['unknown','Chưa rõ'],['helped','Có kết quả hữu ích'],['none','Đã thử nhưng chưa thấy kết quả'],['untried','Tôi chưa thử']])+'</label>'+
    '<label>Bạn có muốn tiếp tục không?'+pick('desire',[
      ['unknown','Chưa quyết'],['repeat','Muốn thử tiếp'],['change','Muốn đổi hướng'],['stop','Muốn dừng']])+'</label>'+
    '<details><summary>Điều gì làm bước thử khó hơn?</summary><label>Trở ngại (không bắt buộc)'+pick('obstacle',[
      ['','Không chọn'],['time','Thiếu thời gian'],['support','Chưa có người hoặc điều kiện hỗ trợ'],['method','Cách thử chưa phù hợp']])+'</label></details>'+
    '<p class="detail">Câu trả lời không được lưu. Bạn không phải tạo việc mới để kết thúc.</p>'+
    '<div class="tc-actions"><button class="primary" type="submit">Xem hướng tiếp theo</button>'+
    button('Rút quyền','qm-review-forget',rev(v))+close('Để sau')+'</div></form></section>';
}
