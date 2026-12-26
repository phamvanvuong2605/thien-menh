// Optional local rules, not a personality assessment. No copy of the source,
// title, notes, timer cue, diary, story choices, or rewards enters the model.
import {daysBetween,shiftDay,today} from './tasks.js';

const aimText={
  space:'Muốn dành thời gian cho việc quan trọng',
  explore:'Muốn thử điều chưa chắc',
  continue:'Muốn làm tiếp một việc đang dở',
  unsure:'Chưa biết bắt đầu từ đâu'
};
const contextText={
  required:'Có phần tôi buộc phải làm',enjoy:'Có phần tôi thích làm',
  capable:'Tôi nghĩ mình làm được',noChance:'Tôi chưa có dịp thử',
  busy:'Tôi ít thời gian hoặc chưa đủ điều kiện'
};
export const tcAims=Object.freeze(Object.keys(aimText));
export const tcContexts=Object.freeze(Object.keys(contextText));

function receipts(s,id,day){
  const from=shiftDay(day,-6),marks=new Set();
  let sessions=0;
  // Count existing confirmations, not a double-counted total of steps and
  // grants. A project can close automatically. A focus session is neither
  // proof of progress nor necessarily the same day as a linked task cycle.
  for(const key of Object.keys(s.grants)){
    if(!key.startsWith(id+':')&&!key.startsWith('focus:'))continue;
    const g=s.grants[key];
    if(key.startsWith(id+':')&&g.type==='task'){
      if(g.day>=from&&g.day<=day)marks.add(g.day);
    }else if(key.startsWith('focus:')&&g.type==='focus'&&g.task===id&&g.day>=from&&g.day<=day){
      sessions++;
    }
  }
  for(const row of s.journeyWork??[]){
    if(row.task===id&&!row.retracted&&row.remaining>0&&row.day>=from&&row.day<=day)marks.add(row.day);
  }
  return {marks:marks.size,sessions,from};
}

const offers={
  choose:{
    hypothesis:'Có khi phần người khác đang đợi chỉ mất ít phút. Thử xếp phần ấy trước.',
    question:'Nếu để một việc đến mai, việc nào vẫn kịp hẹn?'
  },
  probe:{
    hypothesis:'Thử trên một phần dễ làm lại trước. Nếu có gì lệch, bạn vẫn kịp đổi cách.',
    question:'Thấy điều gì thì bạn sẽ dừng để sửa?'
  },
  resume:{
    hypothesis:'Thử ghi cả vị trí lẫn việc cần làm tiếp. Trong Sổ, ghi hoặc sửa lời nhắc ngay dưới tên việc.',
    question:'Khi quay lại, bạn có làm được bước tiếp mà không phải dò lại từ đầu không?'
  }
};

// Aim outranks any count. Context only narrows the offered *experiment*.
// Distinct dates may change a prompt, never confer ability, labels or XP.
function offer(p,r){
  const has=x=>p.context.includes(x);
  let method=null,why='';
  if(p.aim==='space'){
    method='choose';
    why=has('required')?'Bạn có việc bắt buộc. Việc có thể dời mới là phần cần cân nhắc.':'Bạn muốn dành giờ cho một việc. Xếp lại thứ tự có thể giúp mà không cần làm thêm giờ.';
  }else if(p.aim==='explore'){
    method='probe';
    why=has('noChance')?'Bạn muốn thử nhưng chưa có dịp. Một bản nháp đôi khi đã đủ để xem phần khó nhất có làm được không.':'Bạn muốn thử điều chưa chắc. Một lần thử có ích cả khi kết quả khác dự tính.';
  }else if(p.aim==='continue'){
    method='resume';
    why=has('busy')?'Bạn muốn làm tiếp nhưng ít thời gian hoặc chưa đủ điều kiện. Có khi chỉ kịp viết một dòng.':'Bạn muốn làm tiếp một việc. Giữ đúng vị trí vẫn có thể chưa đủ để nhớ bước sau.';
  }else if(has('noChance')){
    method='probe';
    why='Bạn chưa có dịp thử. Có phần nào làm được với những thứ sẵn có?';
  }else if(has('required')||has('busy')){
    method='choose';
    why=has('required')&&has('enjoy')?'Bạn chọn cả việc buộc phải làm và phần mình thích. Giữ nguyên phần bắt buộc trước khi xếp phần còn lại.':
      has('required')?'Có phần bạn buộc phải làm. Trước khi đổi lịch, cần biết khoảng nào còn trống.':'Bạn ít thời gian hoặc chưa đủ điều kiện. Mục đích là sắp lại những việc đã có.';
  }else if(has('enjoy')||has('capable')){
    if(has('capable')){
      method='probe';why='Bạn nghĩ mình làm được. Đổi một điều kiện là cách thử xem dự đoán còn đúng không.';
    }else{
      method='resume';why='Bạn nói có phần mình thích. Một lời nhắc có thể giúp bạn quay lại đúng phần đó.';
    }
  }else if(r&&r.sessions>=2&&r.marks===0){
    method='probe';why='Có ít nhất hai phiên đã lưu mà Sổ chưa ghi nhận tiến độ trong những ngày này. Bạn có thể đã làm được nhiều hơn những gì Sổ ghi lại.';
  }else if(r&&r.marks>=2){
    method='resume';why='Sổ ghi nhận tiến độ vào nhiều ngày. Nếu còn làm tiếp, có thể thử cách ghi lại chỗ dừng.';
  }
  const out={method,why,pace:has('busy')||has('noChance')?'small':'normal'};
  if(!method)return {...out,hypothesis:'',question:'Bạn muốn tự chọn điều để thử, hay cứ đi tiếp trong làng?'};
  Object.assign(out,offers[method]);
  if(r&&method==='resume'&&r.sessions>=2)out.question='Giữa hai phiên, dòng ghi chú nào giúp bạn đỡ mất thời gian tìm lại?';
  if(method==='probe'&&has('capable'))out.hypothesis='Có thể cách bạn định dùng chỉ hợp trong một số điều kiện.';
  if(method==='choose'&&has('required')&&has('enjoy'))out.question='Nếu giữ đủ phần bắt buộc, có cách nào giữ cả phần bạn thích mà không thêm giờ?';
  return out;
}

export function observeThienCo(s,d=new Date()){
  const t=s.tc,p=t?.permission,day=today(d);
  const result={status:'off',method:null,pace:'normal',observed:[],reported:[],source:'',why:'',hypothesis:'',question:'',unknown:''};
  if(t?.paused)return {...result,status:'paused'};
  if(!p)return result;
  if(p.veto.length)return {...result,status:'retracted',why:'Lời gợi ý đã rút. Không dùng lại nhận định này.'};
  const age=daysBetween(p.day,day);
  if(age<0||age>=7)return {...result,status:'stale',why:'Hoàn cảnh có thể đã đổi. Cần bạn chọn lại trước khi xem dấu.'};
  if(p.taskId&&!s.tasks.some(t=>t.id===p.taskId))return {...result,status:'missing',why:'Không tìm thấy việc được chọn. Chưa xem dấu.'};
  const r=p.taskId?receipts(s,p.taskId,day):null;
  return {
    ...result,status:'current',...offer(p,r),
    source:r?'Việc đã chọn · '+r.from+' đến '+day+' · theo ngày trên máy.':'Chỉ lời bạn chọn lần này. Không xem Sổ.',
    observed:r?[r.marks+' ngày có tiến độ hoặc hoàn tất, kể cả khi cộng gộp.',r.sessions+' phiên Bế quan đã lưu theo ngày kết thúc.']:[],
    reported:[aimText[p.aim],...p.context.map(x=>contextText[x])],
    unknown:r?'Sổ có thể chưa ghi đủ. Số lần không cho biết lý do hay chất lượng công việc.':'Chưa có kết quả thực tế để so sánh.'
  };
}
