import {amount,draftDirections,transferEvidence,quanMenhWeek,quanMenhInput} from '../game/quan-menh-week.js';
import {button,esc} from './markup.js';
const label='Đường thử tuần này';
const opt=(value,text,current)=>'<option value="'+esc(value)+'"'+(current===value?' selected':'')+'>'+esc(text)+'</option>';
const options=(current,items)=>items.map(([value,text])=>opt(value,text,current)).join('');
const row=(title,markup)=>'<label>'+title+markup+'</label>';
const select=(name,items,current)=>'<select name="'+name+'">'+options(current,items)+'</select>';
const motive=[['unknown','Chưa rõ'],['own','Tôi chủ động chọn'],['duty','Tôi làm vì được giao'],['mixed','Cả hai']];
const effect=[['unknown','Chưa rõ'],['worked','Tôi thấy có kết quả'],['no','Chưa thấy kết quả']];
const picks=[['','Chưa chọn'],...Object.entries(draftDirections).map(([key,[name]])=>[key,name])];
const methods=[['','Chưa xác định'],...Object.entries(transferEvidence).map(([k,[name]])=>[k,name])];
const time=[['10','10 phút'],['15','15 phút'],['25','25 phút']];
export function readQuanMenhInput(form,submitter){
  if(submitter?.name==='qm-quick'&&['clarify','practice','connect'].includes(submitter.value))
    return quanMenhInput({direction:submitter.value,minutes:submitter.value==='clarify'?10:15});
  const get=name=>form.elements.namedItem(name)?.value;
  const input=Object.fromEntries(['source','motive','effect','evidence','direction','pursuit','minutes'].map(n=>[n,get(n)]));
  return quanMenhInput({...input,audience:submitter?.name==='qm-audience'?submitter.value:''});
}
export function quanMenhDoor(){
  return '<section class="tc-section qm-door"><span class="eyebrow">QUAN MỆNH</span><h2>'+label+'</h2>'+
    '<p>Tách việc bạn làm được khỏi việc bạn muốn theo đuổi, rồi chọn một bước thử trong tuần.</p>'+
    button('Mở Đường thử','qm-open','class="primary"')+'</section>';
}
function answer(v){
  if(!v)return '';
  if(v.state==='missing')return '<p role="alert">Việc đã chọn không còn trong Sổ. Thiên Cơ chưa xem việc nào khác.</p>';
  const f=v.facts;
  const has=f&&(f.done||f.sessions||f.unknown);
  const minutes=f?.seconds<60?f?.seconds+' giây':Math.floor((f?.seconds??0)/60)+' phút';
  const stat=f?(has?[
    f.done?amount(f.done,0):'',
    f.sessions?amount(f.sessions,1)+' ('+minutes+'; '+amount(f.days,2)+')':'',
    f.unknown?f.unknown+' phiên thiếu thời lượng, không cộng':'',
  ].filter(Boolean).join(' · '):'Chưa có dấu hoàn thành hoặc phiên tập trung trong 7 ngày.'):null;
  const base='<section class="tc-section qm-answer" aria-label="Gợi ý của Quan Mệnh"><h2>'+esc(v.priority??'Chưa nên chốt hướng')+'</h2>'+
    (f?'<p><strong>Sổ hành trình · '+esc(f.title)+'</strong><br>'+esc(stat)+'</p>':'')+
    '<p>'+esc(v.inference)+'</p>';
  if(v.state==='need-direction')return base+'<p>Hãy chọn một cách thử hoặc viết điều bạn muốn theo đuổi. Không cần lưu hồ sơ.</p></section>';
  const h=v.handoff;
  const action=h.kind==='focus'
    ?button('Mở Bế quan cho việc đã chọn','qm-handoff','class="primary" data-target="focus" data-id="'+esc(h.id)+'"')+
      '<p class="detail">Bạn sẽ tự bắt đầu phiên khi sẵn sàng.</p>'
    :button('Xem dự thảo trong Sổ','qm-handoff','class="primary" data-target="draft" data-draft="'+esc(h.title)+'" data-minutes="'+esc(h.minutes)+'" data-method="'+esc(h.method)+'"')+
      '<p class="detail">Mở việc dự thảo '+esc(h.minutes)+' phút. Bạn sửa hoặc bỏ trước khi lưu.</p>';
  // One optional decision, shown only if the evidence suggests a method
  // requiring another person. The already usable draft never depends on answering.
  const audience=v.askAudience?'<form class="qm-audience" data-form="qm-consult" aria-label="Điều kiện thử">'+
    ['source','motive','effect','evidence','direction','pursuit','minutes'].map(n=>
      '<input type="hidden" name="'+n+'" value="'+esc(v.input[n])+'">').join('')+
    '<p><strong>Có người chưa biết bản thử để xem hoặc nghe một lượt không?</strong></p><div class="tc-actions">'+
    '<button type="submit" name="qm-audience" value="partner" aria-pressed="'+(v.input.audience==='partner')+'">Có người thử</button>'+
    '<button type="submit" name="qm-audience" value="solo" aria-pressed="'+(v.input.audience==='solo')+'">Tự rà trước</button></div></form>':'';
  const track=v.input.direction?draftDirections[v.input.direction]:null;
  if(!f&&track){
    const example=track[2];
    return '<section class="tc-section qm-answer" aria-label="Gợi ý của Quan Mệnh"><h2>'+esc(v.priority)+'</h2>'+
      '<p>'+esc(example)+'</p>'+action+'<details><summary>Vì sao thử cách này?</summary><p>'+esc(v.signal)+'</p>'+
      '<p>Đây là bước tập nhỏ theo hướng bạn chọn, không phải nhận định về sở trường.</p></details></section>';
  }
  return base+audience+'<p>'+esc(v.reason)+'</p><p><strong>Lựa chọn khác:</strong> '+esc(v.alternatives)+'</p>'+
    '<p><strong>Điều cần xem lại:</strong> '+esc(v.signal)+'</p>'+action+'</section>';
}
export function quanMenhPanel(s,raw=null,d=new Date()){
  const v=raw===null?null:quanMenhWeek(s,raw,d);
  const input=v?.input??quanMenhInput();
  const sourceOptions=[['','Không xem công việc'],...s.tasks.map(t=>[t.id,t.title])];
  const quick=v?'':'<p>Hôm nay bạn muốn thử điều gì? Chọn một hướng để nhận bước thử 10–15 phút, không cần mở Sổ.</p>'+
    '<form data-form="qm-consult" class="tc-actions qm-quick">'+['clarify','practice','connect'].map(id=>
      '<button type="submit" name="qm-quick" value="'+id+'">'+esc(draftDirections[id][0])+'</button>').join('')+'</form>';
  const ownerEntry=s.tasks.length?'Luận từ một việc đã làm':'Thêm điều bạn muốn theo đuổi';
  const disclosure=v?.state==='need-direction'||v?.state==='missing'?' open':'';
  return '<div class="tc-section qm-panel"><span class="eyebrow">QUAN MỆNH</span><h2 tabindex="-1">'+label+'</h2>'+
    answer(v)+quick+'<details'+disclosure+'><summary>'+ownerEntry+'</summary>'+
    '<p class="detail">Nếu chọn một việc, Thiên Cơ chỉ đọc dấu hoàn thành và giờ tập trung đã xác nhận của việc ấy trong 7 ngày. Không đọc ghi chú, Nhật ký hay gửi dữ liệu ra ngoài.</p>'+
    '<form data-form="qm-consult">'+
    (s.tasks.length?row('Việc được phép xem',select('source',sourceOptions,input.source)):
      '<p class="detail">Sổ còn trống. Bạn vẫn có thể thử từ một hướng do mình chọn.</p>')+
    (s.tasks.length?row('Nếu chọn việc: vì sao bạn làm?',select('motive',motive,input.motive)):'')+
    row('Hướng muốn thử',select('direction',picks,input.direction))+
    '<details'+(input.pursuit||input.effect!=='unknown'||input.minutes!==15?' open':'')+'><summary>Thêm bối cảnh nếu muốn</summary>'+
    row('Điều muốn theo đuổi (không bắt buộc)','<input name="pursuit" maxlength="64" value="'+esc(input.pursuit)+'">')+
    (s.tasks.length?row('Nếu chọn việc: kết quả do bạn tự nhận xét',select('effect',effect,input.effect))+
      row('Nếu đã có kết quả: cách nào giúp bạn?',select('evidence',methods,input.evidence)):'')+
    row('Thời lượng cho một việc thử mới',select('minutes',time,String(input.minutes)))+'</details>'+
    '<div class="tc-actions"><button class="primary" type="submit">Xem hướng thử</button></div></form></details>'+
    '<div class="tc-actions">'+(raw!==null?button('Xóa lựa chọn','qm-clear'):'')+button('Đóng','close')+'</div>'+
    '<p class="detail">Gợi ý dùng quy tắc cục bộ, không phải AI hội thoại hay trắc nghiệm tính cách. Đóng hoặc xóa sẽ bỏ lời luận này.</p></div>';
}
