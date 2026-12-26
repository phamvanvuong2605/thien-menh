import {button,esc} from './markup.js';
export function publicOpportunityMarkup(card,{orient=false,taskPractice=false,staticPractice=false,comparePractice=false,home=false}={}){
 return '<article class="tp-entry" data-public="'+esc(card.key)+'"><header><div><span class="eyebrow">THIÊN CƠ · ĐIỀU ĐÁNG NHÌN</span><h2>'+esc(card.title)+'</h2></div>'+button('Khép lại','close')+'</header>'+
 '<p>'+esc(card.fact)+'</p>'+(card.detail?'<p class="tp-evidence">'+esc(card.detail)+'</p>':'')+
 (orient?'<p class="tp-orientation">Thiên Cơ dẫn tới điều có thể tự quan sát hoặc thử, không đoán thay bạn.</p>':'')+
 (card.action?button(esc(card.action[1]),'tc-public-walk','class="primary" data-target="'+esc(card.action[0])+'"'):'')+
 (orient&&staticPractice&&!card.action?'<section class="tp-alternative"><h3>Thử một cách nhìn khác</h3><p>Ở máng đá Thanh Trúc Lâm, người tay không và một đòn gánh nặng liệu có qua được cùng một lối? Có hình thử tại đó; không phải kỳ ngộ mới.</p>'+(home?button('Đi bộ tới cổng làng','tc-stone-practice-walk','class="primary"'):'<p class="detail">Trên lối dạo, tìm tấm thẻ ở máng đá.</p>')+'</section>':'')+
 (orient&&taskPractice&&home?'<section class="tp-alternative"><h3>Thử với việc ngoài đời</h3><p>Chọn một việc trong Sổ rồi mở “Tìm một cách thử” trong Thao tác. Ví dụ, việc ký họa có thể lấy một góc cảnh làm mẫu.'+(comparePractice?' Việc đối chiếu có thể so hai danh sách đã có.':'')+' Chưa có cách cho mọi việc.</p>'+button('Mở Sổ để tự chọn việc','tc-orient-journal')+'</section>':'')+
 '</article>';
}
