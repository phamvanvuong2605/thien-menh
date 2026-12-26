import {forkStressInput} from './fork-stress.js';
import {keepForkOffer,completedFork} from '../game/giu-nga.js';
import {button,esc} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const who=t=>esc(t.title);
const deadlineText=t=>who(t)+' muộn nhất '+clock(t.latest);
function outcome(t){
 if(t.latest!==null)return '<b>'+who(t)+'</b> còn vừa '+t.minutes+' phút (muộn nhất '+clock(t.latest)+').';
 return '<b>'+who(t)+'</b> thiếu '+t.missing+' phút liền trước hạn '+clock(t.due)+'.';
}
export function giuNgaMarkup(s,v,d){
 const o=keepForkOffer(s,v),done=completedFork(s,v,d);
 if(!o)return done?'<div class="giu-nga"><p><b>Ngả hiện tại</b> · '+esc(done.title)+' đã đánh dấu xong. '+done.branches.map(outcome).join(' ')+'</p></div>':'';
 const [a,b]=o.branches,common=who(o.common);
 if(o.kind==='keep')return '<div class="giu-nga"><p><b>Chưa cần chọn ngả.</b> Làm '+common+' trước ('+o.common.minutes+' phút); nếu xong lúc '+clock(o.slot.end)+', bạn vẫn chọn được '+who(a)+' hoặc '+who(b)+'.</p>'+
  '<small>'+deadlineText(a)+'; '+deadlineText(b)+'. Chưa giữ giờ cho hai ngả.</small><div class="bhn-actions">'+button('Bắt đầu chỉ '+common+' · '+o.common.minutes+' phút','bhn-fork-start','data-stamp="'+esc(o.stamp)+'" class="primary"')+' '+button('Để sau','bhn-fork-dismiss','class="quiet"')+'</div>'+forkStressInput(o,v)+'</div>';
 const lost=o.branches.filter((_,i)=>!o.kept[i]),kept=o.branches.filter((_,i)=>o.kept[i]);
 const price=lost.map(t=>who(t)+(t.earliestFinish!==null?' sớm nhất xong '+clock(t.earliestFinish)+' (trễ '+(t.earliestFinish-t.due)+' phút)':' thiếu '+t.missing+' phút liền trước hạn; chưa biết mốc xong')).join('; ');
 return '<div class="giu-nga"><p><b>Giá của làm '+common+' trước:</b> nếu xong lúc '+clock(o.slot.end)+', '+price+'. '+kept.map(who).join(', ')+' vẫn còn ngả.</p><small>Không còn giữ được cả hai lựa chọn; xem các phương án dưới.</small></div>';
}
