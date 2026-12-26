import {button} from '../markup.js';

// This is the existing register on the porch. No speaker, no new visit
// record, no handoff/review. The existing task board works from here.
export const receivingDesk={id:'elder-desk',name:'Bàn chép sổ',x:10.93,y:9.23,panel:'receiving-desk'};
export const deskMarkup=showBook=>'<article class="place-dialog vd-elder-away"><div style="grid-column:1/-1"><h2>Bàn chép sổ</h2>'+
 '<p>Sổ vẫn để mở. An đang ở bờ nhận nước.</p>'+
 '<div class="row-actions">'+(showBook?button('Nhìn bản dập ở bàn','vd-read-empty-desk'):'')+
 button('Mở bảng nhiệm vụ','place-panel','data-target="tasks"')+button('Rời hiên','close')+'</div></div></article>';
