import {button,esc} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
export function forkStressInput(o,v){
 return '<details class="gn-stress"><summary>Nếu việc chung lâu hơn?</summary><form data-form="bhn-fork-stress" data-stamp="'+esc(o.stamp)+'" data-elapsed="'+v.p.elapsedBefore+'"><label>'+esc(o.common.title)+' còn cần (phút) <input name="minutes" type="number" min="'+o.common.minutes+'" max="1440" value="'+Math.min(1440,o.common.minutes+1)+'" required></label><button type="submit" class="quiet">Xem hai ngả</button><div data-gn-stress-result aria-live="polite"></div></form></details>';
}
export function forkStressResult(v,commit){
 if(v.kind==='unknown')return '<p>Chưa đủ căn cứ xác nhận hai ngả ở giả định này.</p>';
 const names=v.branches.map(t=>'<li>'+esc(t.title)+' còn ngả nếu việc chung tối đa <b>'+t.maxCommon+' phút</b> (xong không muộn hơn '+clock(v.slot.start+t.maxCommon)+').</li>').join('');
 if(v.kind==='common-unfit')return '<p><b>'+esc(v.common.title)+' '+v.n+' phút không còn vừa '+(v.fixedNext?'trước hẹn '+clock(v.limit):v.commonDeadline?'trước hạn '+clock(v.limit):'trong khoảng hiện tại tới '+clock(v.limit))+'.</b> Tối đa '+v.maxCommon+' phút trong khung đang xét. Không suy ra hai ngả sau một khung không khả thi.</p><ul>'+names+'</ul>'+note(v);
 const count=v.branches.filter(t=>t.kept).length;
 return '<p><b>'+(count===2?'Cả hai ngả vẫn mở':count===1?'Chỉ còn một ngả':'Không ngả nào còn vừa')+'</b> nếu '+esc(v.common.title)+' xong lúc '+clock(v.slot.end)+'.</p><ul>'+v.branches.map(t=>'<li><b>'+esc(t.title)+'</b>: '+(t.kept?'còn vừa '+t.minutes+' phút':'thiếu '+t.missing+' phút liền trước hạn')+'; việc chung tối đa '+t.maxCommon+' phút (xong '+clock(v.slot.start+t.maxCommon)+').</li>').join('')+'</ul>'+splitSuggestion(v,commit)+note(v);
}
const note=v=>'<small>Trước khi xác nhận, dự tính thực vẫn '+v.common.minutes+' phút; không đổi lịch, không tạo phiên mới, các việc khác và hẹn giữ nguyên.</small>';

function splitSuggestion(v,commit){
 const q=v.splitRescue;if(!q)return '';
 const common=esc(v.common.title);
 const span=b=>clock(b.start)+'–'+clock(b.end);
 const witness=x=>{
  const [first,branch,last]=x.blocks;
  return common+' '+span(first)+' → '+esc(x.branch.title)+' '+span(branch)+' → '+common+' '+span(last);
 };
 const mins=q.minima.filter(x=>!q.both||x.deferred<q.both.deferred).map(x=>'<li>Dời <b>'+x.deferred+' phút</b>: giữ được '+esc(x.branch.title)+'. '+witness(x)+'.</li>').join('');
 const both=q.both?'<p>Dời <b>'+q.both.deferred+' phút</b>: vẫn chọn được một trong hai ngả (không phải làm cả hai).</p><ul>'+q.both.paths.map(x=>'<li>'+witness(x)+'.</li>').join('')+'</ul>':'';
 const apply=commit?'<div class="bhn-actions gn-rescue-commit"><p>Giữ riêng '+common+' ở <b>'+span(commit.blocks[0])+' và '+span(commit.blocks[1])+'</b>; hai ngả vẫn chưa xếp.</p><label><input name="confirmRescue" type="checkbox"> Tôi đổi dự tính '+common+' thành '+v.n+' phút và cho phép ngắt một lần theo đúng hai khung này.</label>'+
  button(commit.canStart?'Xác nhận & bắt đầu phần '+(commit.blocks[0].end-commit.blocks[0].start)+' phút':'Xác nhận & giữ hai đoạn','bhn-fork-rescue','data-rescue-stamp="'+esc(commit.stamp)+'" data-start-now="'+commit.canStart+'" class="primary"')+
  button('Hủy','bhn-fork-rescue-cancel','class="quiet"')+'<small>Hoàn tác chỉ gỡ khung chưa làm; dự tính đã xác nhận vẫn giữ. Không cấp quyền chia thêm cho đề xuất khác. Giờ công thực tế không đổi.</small></div>':'';
 return '<details class="gn-split-preview"><summary>Nếu có thể ngắt '+common+'?</summary><p>Chỉ nếu bạn chấp nhận làm '+common+' thành hai đoạn, phải quay lại một lần. Phần dời ít nhất để cứu ngả:</p>'+(mins?'<ul>'+mins+'</ul>':'')+both+apply+'<small>Mỗi đoạn ít nhất 1 phút theo Quỹ giờ. Chưa tính chi phí chuyển chú ý ngoài thời gian đã khai. Chỉ là giả định, chưa cấp quyền chia, chưa xếp hoặc khóa lựa chọn.</small></details>';
}
