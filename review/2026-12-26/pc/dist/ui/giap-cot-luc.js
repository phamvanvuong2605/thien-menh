import {gclComparison} from '../game/gcl-compare.js';
import {boardKey} from '../game/ban-hom-nay.js';
import {gclOutcomeMarkup} from './gcl-outcome.js';
import {gclGoalChoices,gclView} from '../game/giap-cot-luc.js';
import {boardOptions} from '../game/ban-hom-nay.js';
import {esc,button} from './markup.js';
const title=(s,id)=>s.tasks.find(t=>t.id===id)?.title??'Bước đã chọn';
const consentText='Chỉ lưu dấu khi bạn thật sự chọn lịch chưa dành chỗ cho một bước của mục tiêu này, dù lịch khác có thể giữ bước đó. Lịch đã chọn giữ bước mục tiêu không tạo dấu này. Dấu gồm mã việc/khung giờ, ngày áp dụng, hạn theo ngày và ngày hoàn thành đã ghi. Không đọc nhật ký, không suy ra việc chưa làm hoặc kết luận nguyên nhân.';
function usefulChild(s,d,b){
 if(b.solution.truncated||!b.options.length||s.timer||s.tasks.some(t=>t.id===b.protectedId&&t.goal===s.giapCotLuc.goal))return null;
 const unprotected=boardOptions({...s,thuXa:{...s.thuXa,protectedId:''}},d);
 if(unprotected.solution.truncated)return null;
 const candidates=unprotected.eligible.filter(t=>t.goal===s.giapCotLuc.goal&&t.period==='once'&&t.mode==='check'&&t.due&&t.due>=b.day&&t.id!==b.protectedId&&
  unprotected.options.some(o=>o.blocks.some(x=>x.id===t.id)&&!o.omitted.some(z=>z.id===t.id))&&unprotected.options.some(o=>o.omitted.some(z=>z.id===t.id)));
 // If several steps qualify, do not pick an arbitrary one for the person.
 return candidates.length===1?candidates[0]:null;
}
// Existing consent-scoped facts only; no new records, diary, clock, or inference.
function factsAtComparison(s,d,c){
 const goal=s.giapCotLuc?.goal;if(!goal||!c?.branches||c.branches.length!==2)return null;
 const watched=c.branches.filter(({lost},i)=>{
  const t=s.tasks.find(x=>x.id===lost.id);
  return t?.goal===goal&&t.period==='once'&&t.mode==='check'&&c.branches[1-i].plan.blocks.some(b=>b.id===t.id)&&!c.branches[1-i].plan.omitted.some(o=>o.id===t.id);
 });
 if(watched.length!==1)return null;
 const branch=watched[0],v=gclView(s,d);
 // Confirm the recorded shape, not the task title, duration, or any
 // inference about the person's reasons. Only the actual omitted branch.
 const sameChoice=e=>e.goal===goal&&e.chosen.every(b=>b.id!==e.child)&&e.alternative.some(b=>b.id===e.child);
 const actual=v.observations.filter(sameChoice),earlier=actual.filter(e=>e.outcome.day<e.due),same=actual.filter(e=>e.outcome.day===e.due),later=actual.filter(e=>e.outcome.day>e.due);
 const unresolved=v.unresolved.filter(sameChoice),retired=v.retired.filter(sameChoice);
 if(!actual.length&&!unresolved.length&&!retired.length)return null;
 const undone=retired.filter(e=>e.retired==='undone').length,other=retired.length-undone;
 const counts='Có '+actual.length+' dấu có kết quả ghi nhận: '+later.length+' sau ngày hạn, '+same.length+' cùng ngày hạn, '+earlier.length+' trước ngày hạn. '+unresolved.length+' chưa rõ kết quả. '+undone+' đã hoàn tác'+(other?', '+other+' dấu hết hiệu lực khác':'')+' (không tính vào kết quả).';
 return {branch,actual,earlier,same,later,unresolved,retired,counts};
}
function comparisonFactsMarkup(s,f,b){
 if(!f)return '';
 const section=(label,observations=[],unresolved=[],retired=[])=>{
  if(!observations.length&&!unresolved.length&&!retired.length)return '';
  return '<details><summary>'+label+'</summary>'+gclOutcomeMarkup(s,{observations,unresolved,retired})+'</details>';
 };
 const reads=(f.earlier.length?'Có '+f.earlier.length+' lần nhường chỗ nhưng vẫn xong trước ngày hạn. ':'')+
  (f.later.length?'Có '+f.later.length+' lần nhường chỗ rồi ghi xong sau ngày hạn. ':'')+
  (f.same.length?'Có '+f.same.length+' lần ghi xong cùng ngày hạn; chưa biết trước giờ hạn. ':'');
 const cases=[...f.earlier,...f.later,...f.same];
 const fact=(e)=>e.outcome.day<e.due?'trước ngày hạn':e.outcome.day>e.due?'sau ngày hạn':'cùng ngày hạn';
 // The radio choice only lives in this render's DOM: no form, action,
 // state, storage, or engine stamp depends on what was selected.
 const chooser=cases.length?'<details class="gcl-read-chooser"'+(!b.thuSample&&!b.sample?' data-gcl-read-minute="'+Math.floor(+b.at/60000)+'"':'')+'><summary>Đối chiếu một dấu đã ghi</summary><fieldset class="gcl-read-list"><legend>Chọn một lần để xem, hoặc bỏ qua lịch sử</legend>'+
 '<div class="gcl-read-row"><input type="radio" name="gcl-read-local" id="gcl-read-none" value="none" checked autocomplete="off"><label for="gcl-read-none">Bỏ qua lịch sử · chỉ xét lịch hiện tại</label><div class="gcl-read-panel"><small>Không dùng dấu nào để đối chiếu. Hai phương án vẫn tính như nhau.</small></div></div>'+
 cases.map((e,i)=>{
  const key='gcl-read-case-'+i,rel=fact(e),opposite=e.outcome.day<e.due?(f.later.length?'Cũng có '+f.later.length+' lần ghi xong sau ngày hạn.':'Chưa có lần ghi xong sau ngày hạn trong các dấu này.'):e.outcome.day>e.due?(f.earlier.length?'Cũng có '+f.earlier.length+' lần ghi xong trước ngày hạn.':'Chưa có lần ghi xong trước ngày hạn trong các dấu này.'):'Các dấu trước và sau ngày hạn (nếu có) vẫn giữ nguyên; cùng ngày không biết trước giờ hạn.';
  return '<div class="gcl-read-row"><input type="radio" name="gcl-read-local" id="'+key+'" value="'+i+'" autocomplete="off"><label for="'+key+'">'+esc(title(s,e.child))+' · '+esc(e.day)+' · '+esc(rel)+'</label><div class="gcl-read-panel">'+gclOutcomeMarkup(s,{observations:[e]})+'<small>'+esc(opposite)+' Không suy nguyên nhân hay dự báo lần này; đối chiếu với quỹ giờ hiện tại ở trên.</small></div></div>';
 }).join('')+'</fieldset></details>':'';
 return '<aside class="gcl-comparison-facts" aria-label="Cái giá tích lũy"><h4>Cái giá tích lũy · '+esc(title(s,s.giapCotLuc.goal))+'</h4>'+
 (s.giapCotLuc.demo?'<p class="bhn-warning">Dấu trong hồ sơ mẫu, không phải lịch sử của bạn.</p>':'')+
 '<p>Những lần cùng mục tiêu từng chưa được dành chỗ như nhánh này:</p>'+
 '<p class="gcl-fact">'+esc(f.counts)+'</p>'+(reads?'<p>'+esc(reads)+'Đó chỉ là kết quả đã ghi, không chứng minh nguyên nhân.</p>':'')+
 '<small>Không tính lần giữ bước mục tiêu. Chưa rõ không có nghĩa là chưa làm; không suy nguyên nhân hay kết quả lần này.</small>'+chooser+
 section('Xem '+f.unresolved.length+' lần chưa rõ kết quả',[],f.unresolved)+
 section('Xem '+f.retired.length+' dấu đã bảo lưu',[],[],f.retired)+
 '</aside>';
}
const management=(s)=>'<p>'+esc(consentText)+'</p><p>Chỉ một mục tiêu; tối đa 60 dấu. Rút quyền xóa dấu, không xóa công việc, lịch và giờ công.</p>'+button('Rút quyền và xóa dấu lựa chọn','gcl-forget','class="quiet"');
export function gclMarkup(s,d,b,layout=null){
 const x=s.giapCotLuc,goals=gclGoalChoices(s,d);
 if(!x){if(!goals.length)return '';
  return '<details class="bhn-input gcl"><summary>Giáp Cốt Lục · Dấu vết lựa chọn</summary><p>'+esc(consentText)+'</p><form data-form="gcl-opt-in"><label>Một mục tiêu muốn theo dõi<select name="goal" required><option value="">Chọn mục tiêu</option>'+goals.map(g=>'<option value="'+esc(g.id)+'">'+esc(g.title)+'</option>').join('')+'</select></label><label class="gcl-consent"><input type="checkbox" name="consent" value="yes" required> Tôi cho phép ghi dấu lựa chọn và đối chiếu ngày hoàn thành của mục tiêu này.</label><button class="quiet" type="submit">Bật Dấu vết lựa chọn</button></form></details>';
 }
 const v=gclView(s,d),ledger=gclOutcomeMarkup(s,v),demo=x.demo?'<p class="bhn-warning"><b>Mẫu giả lập:</b> Các quyết định và ngày kết quả được dựng bằng thao tác native của hồ sơ mẫu, không phải lịch sử của bạn.</p>':'';
 const compare=gclComparison(s,b),neutralFacts=!compare&&factsAtComparison(s,d,layout?.neutral);
 if(neutralFacts)return '<details class="bhn-input gcl"><summary>Giáp Cốt Lục · Quyền lưu dấu đang bật</summary><p>Mục tiêu: '+esc(title(s,x.goal))+'. Căn cứ nằm ngay trong phần So lịch ngày mai.</p>'+management(s)+'</details>';
 if(!v.visible)return '<details class="bhn-input gcl"><summary>Giáp Cốt Lục · Dấu vết lựa chọn đang bật</summary>'+demo+'<p>Mục tiêu: '+esc(title(s,x.goal))+'. Chưa có đủ dấu để nêu một nhận định.</p>'+ledger+management(s)+'</details>';
 const candidate=usefulChild(s,d,b);
 const facts='Trong '+v.observations.length+' quyết định có kết quả ghi nhận, '+v.late+' bước ghi xong sau hạn ngày'+(v.same?', '+v.same+' cùng ngày':'')+(v.early?', '+v.early+' trước hạn':'')+'.'+(v.unknown?' '+v.unknown+' chưa rõ kết quả, không có nghĩa là chưa làm.':'');
 const observations=ledger;
 const context='<p>Mục tiêu: <b>'+esc(title(s,x.goal))+'</b></p><p class="gcl-fact">'+esc(facts)+'</p><p class="bhn-note">Không kết luận do quyết định. Chỉ đối chiếu hạn theo ngày, không đo giờ giao chính xác hay giá trị con người.</p>';
 // No passive advice when today's decision cannot benefit from the record.
 // The previously verified facts remain available by opening the ledger.
 if(layout){layout.contextual=Boolean(candidate||compare);layout.comparison=Boolean(compare);}
 if(!candidate&&!compare)return '<details class="bhn-input gcl"><summary>Giáp Cốt Lục · Xem dấu đã ghi và quyền</summary>'+demo+context+observations+management(s)+'</details>';
 return '<section class="bhn-input gcl" aria-label="Dấu vết lựa chọn"><h3>Giáp Cốt Lục · Dấu vết lựa chọn</h3>'+(!compare?demo+context:'')+
 (compare?compareMarkup(s,d,b,compare):candidate?'<form class="gcl-preview" data-form="bhn-protect"><input type="hidden" name="id" value="'+esc(candidate.id)+'"><button class="quiet" type="submit">Xem phương án giữ '+esc(candidate.title)+'</button><small>Chỉ xem theo cam kết, chưa đổi hoặc áp dụng lịch.</small></form>':'')+
 '<details><summary>'+(compare?'Quyền lưu dấu':'Xem dấu đã ghi và quyền')+'</summary>'+(compare?'':observations)+management(s)+'</details></section>';
}

const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const slots=(s,bs)=>bs?.length?bs.map(b=>esc(title(s,b.id))+' '+clock(b.start)+'–'+clock(b.end)).join('; '):'Không có việc cần xếp thêm';
function lossMarkup(s,lost,q){
 const horizon=q.cutoff<1440?' trước '+clock(q.cutoff):' trong ngày';
 const blocks=q.blockers.map(b=>esc(title(s,b.id))+' '+clock(b.start)+'–'+clock(b.end)+' ('+b.minutes+' phút trong quỹ trước hạn)').join('; ');
 const reason=q.kind==='total'?'Thiếu '+q.missing+' phút tổng.':'Thiếu '+q.missing+' phút liền.';
 return '<div class="bhn-warning"><p><b>Nếu giữ lịch này, '+esc(lost.title)+' không có khung đủ ngày mai.</b> Cần '+q.need+' phút liền; còn '+q.total+' phút tổng, dài nhất '+q.longest+' phút'+horizon+'. '+reason+'</p>'+
 (blocks?'<p>Khung đang chiếm quỹ'+horizon+': '+blocks+'. Giữ nguyên.</p>':'')+
 (q.sole&&q.blockers.length===1&&q.withoutBooked>=q.need?'<small>Nếu chưa có khung đã giữ này, việc có thể vừa trong quỹ đã khai. Chỉ đối chiếu điều kiện lịch; không đề nghị bỏ hẹn.</small>':'')+
 '</div>';
}
export function compareMarkup(s,d,b,c,neutral=false){
 const date=esc(c.day.split('-').reverse().join('/')),facts=factsAtComparison(s,d,c);
 return '<details class="'+(neutral?'bhn-nextday':'gcl-compare')+'"><summary>'+(neutral?'So lịch ngày mai trước khi chọn · Từ lịch đã khai':'Xem phương án giữ '+esc(c.candidate.title)+' · So hai lịch')+'</summary>'+(neutral?'<small>'+(facts?'Hai lịch chỉ tính từ việc, hạn và quỹ giờ hiện tại. Căn cứ lịch sử chỉ đặt ở nhánh nhường bước mục tiêu.':'Chỉ dùng việc, hạn và quỹ giờ hiện tại; không dùng dấu lịch sử.')+'</small>':'')+'<p>Nếu hoàn thành đúng phần lịch hôm nay, chỉ so trên quỹ giờ đã khai; ngày mai '+date+' là dự kiến. Không tự chuyển việc, đổi hạn hoặc khóa lịch ngày mai.</p>'+
 (c.common.length?'<p>Cả hai lịch vẫn chưa có chỗ cho '+c.common.map(t=>esc(t.title)).join('; ')+'. Không thay đổi các việc này.</p>':'')+
 c.branches.map(({plan,lost:omitted,forecast:f},i)=>{
  const first=plan.blocks[0];
  const start=b.thuSample?first.start===b.at.getHours()*60+b.at.getMinutes():b.sample||first.start-d.getHours()*60-d.getMinutes()>=0&&first.start-d.getHours()*60-d.getMinutes()<=2;
  const attrs='data-day="'+b.day+'" data-stamp="'+esc(b.stamp)+'" data-key="'+esc(boardKey(plan.blocks))+'" data-'+(neutral?'tomorrow':'gcl')+'-stamp="'+esc(c.stamp)+'"';
  const otherFixed=f.fixed?.filter(b=>!f.loss?.blockers?.some(x=>x.id===b.id&&x.start===b.start&&x.end===b.end));
  const fixed=otherFixed?.length?'<p>Khung đã giữ ngày mai: '+slots(s,otherFixed)+'. Giữ nguyên.</p>':'';
  const base=f.baseStatus==='fits'?'<p>Ngày mai, việc cũ có chỗ dự kiến: '+slots(s,f.baseBlocks)+'.</p>':'';
  const body=f.kind==='fits'?'<p><b>Vẫn còn đường cho '+esc(omitted.title)+' ngày mai:</b> '+slots(s,f.blocks)+'. Cùng vừa; chưa giữ giờ mai.</p>':
  f.kind==='trade'?'<p><b>Nếu cố giữ '+esc(omitted.title)+' ngày mai:</b> '+slots(s,f.blocks)+'. Không giữ được tất cả. Việc chưa có chỗ khi đó: '+f.misses.map(t=>esc(t.title)+' ('+t.remaining+' phút)').join('; ')+'.'+(f.shortage?' Thiếu ít nhất '+f.shortage+' phút.':' Vướng thứ tự hoặc hạn dù tổng giờ có thể đủ.')+' Đây chỉ là một khả năng, không tự bỏ việc.</p>':f.kind==='no-slot'&&f.loss?lossMarkup(s,omitted,f.loss):'<p>'+esc(f.why)+'</p>';
  const isWatched=facts?.branch===c.branches[i];
  const direct=isWatched&&f.kind==='no-slot'&&!!f.loss?'<p class="gcl-next-action">'+button('Xem phương án giữ '+esc(omitted.title)+' hôm nay','gcl-show-keep','class="quiet" data-branch="'+(1-i)+'"')+' <small>Chỉ mở phương án kia; '+esc(c.branches[1-i].lost.title)+' chưa có chỗ nếu áp dụng.</small></p>':'';
  const carryNext=isWatched&&f.kind==='fits'&&f.blocks.some(x=>x.id===omitted.id);
  return '<article class="gcl-branch bhn-choice" data-gcl-branch="'+i+'"><h4>Giữ '+esc(plan.blocks.map(x=>title(s,x.id)).filter((x,j,a)=>a.indexOf(x)===j).join(' + '))+' hôm nay</h4><p>'+slots(s,plan.blocks)+'. <b>Chưa có chỗ hôm nay:</b> '+esc(omitted.title)+' · '+omitted.uncovered+' phút.</p>'+fixed+base+body+(isWatched?comparisonFactsMarkup(s,facts,b):'')+direct+
  '<div class="bhn-actions">'+(start?button('Áp dụng lịch & bắt đầu '+esc(title(s,first.id)),'bhn-apply',attrs+' data-start-now="true" class="primary"'):'')+button(carryNext?'Chỉ áp dụng lịch hôm nay & xem Nối tiếp':'Chỉ áp dụng lịch hôm nay','bhn-apply',attrs+(carryNext?' data-gcl-next="true"':'')+' class="quiet"')+'</div>'+
  (carryNext?'<small>Nối tiếp sẽ mở khung đã xem để bạn xác nhận riêng. Chưa giữ ngày mai.</small>':'')+'</article>';

 }).join('')+'<small>Ngày mai chỉ xem giả định; có thể dùng Nối tiếp để chọn chuyển sau khi xác nhận hôm nay.</small></details>';
}
