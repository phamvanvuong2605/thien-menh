import {canLinkFocus} from './focus.js';
import {modeOf,progressOf,safeId,shiftDay,today,validDay} from './tasks.js';

// Pick one source explicitly; naming an entry does not authorize reading
// related tasks, their descriptions, session notes, or the personal journal.
export const draftDirections=Object.freeze({
  clarify:['Giúp người khác hiểu','Viết lại một bước người mới hay hỏi','Chọn đúng câu hỏi họ thường hỏi, sửa một câu hướng dẫn, rồi nhờ người mới thử mà mình không nhắc.','Họ có tự làm được bước ấy không, và còn hỏi ở đâu?'],
  connect:['Tìm hướng mới','Thử một mẫu nhỏ ở hướng mình thích','Chọn phần nhỏ nhất đủ để tạo một mẫu. Làm nháp 10 phút, sau đó viết một điều trong bản nháp khiến bạn muốn tìm hiểu tiếp.','Bạn có một câu hỏi cụ thể muốn tự quay lại tìm hiểu, hay chỉ muốn hoàn thành bước thử?'],
  practice:['Tiến bộ ở một kỹ năng','Luyện một bước theo hai cách','Chọn một bước đang mắc. Thử mỗi cách vài phút rồi so hai kết quả theo một tiêu chí tự chọn.','Cách nào giúp bạn vượt qua chỗ mắc với chất lượng hoặc sức lực tốt hơn?'],
  organize:['Tổ chức công việc','Sắp xếp lại một phần việc nhiều bước','Chọn một phần việc đang phụ thuộc vào trí nhớ của bạn. Viết lại thứ tự và chỗ bàn giao.','Người khác có thể tiếp tục mà không cần hỏi lại không?'],
});
export const transferEvidence=Object.freeze({
  observer:['Nhìn người mới làm mà không nhắc','Dùng một lượt thử không gợi ý',
    'Tạo một đoạn hoặc mẫu ngắn, cho một người mới xem hay nghe một lần và hỏi họ mất mạch ở đâu. Chỉ đổi đúng chỗ họ chỉ ra.',
    'So hai phiên bản: người mới còn mất mạch ở điểm đó không?'],
  compare:['So hai cách trên cùng một phần việc','Chuyển phép so hai cách sang việc mới',
    'Giữ nguyên một phần nhỏ của sản phẩm, thay đúng một cách làm. Đặt cùng một tiêu chí để so hai bản.',
    'Nếu bản mới không tốt hơn theo tiêu chí đã chọn, giữ cách cũ hoặc đổi giả thuyết.'],
});
// Only tested when the chosen transfer needs a fresh participant. Unknown
// remains a useful solo action and never assumes access to another person.
const observerRoutes=Object.freeze({
  partner:{title:'Thử một lượt không gợi ý',
    method:'Chọn một đoạn 20–30 giây hoặc đúng một bước. Ghi trước một điều người thử cần nắm được. Cho người chưa biết xem hoặc nghe đúng một lượt, không giải thích trước, rồi mời họ kể lại điều họ hiểu.',
    signal:'Họ tự nêu được ý chính bạn định truyền đạt không? Ghi một điều họ hiểu, kèm mốc hoặc bước trong mẫu khiến họ hiểu như vậy. Chưa cần thử lượt thứ hai.'},
  solo:{title:'Rà một điểm dễ mất mạch',
    method:'Chọn đúng một đoạn ngắn hoặc một bước. Viết ra ý người mới cần nắm, rồi để câu đó sang bên. Rà sản phẩm một lượt và tìm manh mối giúp người xem hoặc nghe hiểu ý ấy. Nếu thấy một chỗ thiếu, đánh dấu mốc hoặc bước cụ thể rồi sửa; nếu không, chưa cần sửa.',
    signal:'Bạn đã chỉ ra được một manh mối cụ thể hay một chỗ cần kiểm tra? Đây là tự rà, chưa phải phản hồi của người mới.'},
});
const audienceOptions=new Set(['partner','solo']);
const durations=Object.freeze({10:10,15:15,25:25});
const motiveOptions=new Set(['own','duty','mixed','unknown']);
const effectOptions=new Set(['worked','no','unknown']);
const MAX_FREE=64;
const clean=s=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,MAX_FREE):'';
export function quanMenhInput(raw={}){
  const source=raw.source;
  return Object.freeze({
    source:safeId(source)?source:'',
    motive:motiveOptions.has(raw.motive)?raw.motive:'unknown',
    direction:Object.hasOwn(draftDirections,raw.direction)?raw.direction:'',
    effect:effectOptions.has(raw.effect)?raw.effect:'unknown',
    evidence:Object.hasOwn(transferEvidence,raw.evidence)?raw.evidence:'',
    audience:audienceOptions.has(raw.audience)?raw.audience:'',
    pursuit:clean(raw.pursuit),
    minutes:Object.hasOwn(durations,raw.minutes)?durations[raw.minutes]:15,
  });
}
const suffixes=['mục đã xong','phiên có thời lượng xác nhận','ngày có ghi tập trung'];
export const amount=(n,i)=>n+' '+suffixes[i];
function selectedWeek(s,task,d){
  const day=today(d),since=shiftDay(day,-6),prefix=task.id+':';
  let done=0,sessions=0,seconds=0,unknown=0;
  const days=new Set();
  for(const [key,g] of Object.entries(s.grants)){
    const completion=g.type==='task'&&key.startsWith(prefix);
    const focus=g.type==='focus'&&g.task===task.id;
    if((!completion&&!focus)||!validDay(g.day)||g.day<since||g.day>day)continue;
    if(completion)done++;
    if(focus){
      const sec=Number.isSafeInteger(g.seconds)&&g.seconds>0?g.seconds:
        Number.isSafeInteger(g.minutes)&&g.minutes>0?g.minutes*60:null;
      if(sec===null){unknown++;continue;}
      sessions++;seconds+=sec;days.add(g.day);
    }
  }
  // progressOf may aggregate linked children. Never call it in this
  // one-source scope for progress-linked goals. Do not read diary/notes.
  const mode=modeOf(task);
  const progress=task.period==='long'||task.period==='weekly'?null:progressOf(s,task,d);
  return {title:task.title,done,sessions,seconds,days:days.size,unknown,progress,
    target:progress===null?null:(mode==='check'?1:task.target),mode};
}
export function quanMenhWeek(s,raw,d=new Date()){
  const input=quanMenhInput(raw);
  const task=input.source?s.tasks.find(t=>t.id===input.source):null;
  if(input.source&&!task)return {state:'missing',input};
  const facts=task?selectedWeek(s,task,d):null;
  const repeated=Boolean(facts&&Math.max(facts.days,facts.done)>=2);
  const track=input.direction?draftDirections[input.direction]:null;
  const hasDirection=Boolean(track||input.pursuit);
  const voluntary=input.motive==='own';
  const duty=input.motive==='duty';
  const outcome=Boolean(task&&input.effect==='worked');
  const selectedMethod=outcome&&input.direction==='connect'&&input.evidence?transferEvidence[input.evidence]:null;
  const askAudience=selectedMethod&&input.evidence==='observer';
  const route=askAudience?observerRoutes[input.audience==='partner'?'partner':'solo']:null;
  let inference,priority,reason,alternatives,signal,draft;
  let method=track?track[2]+' '+track[3]:'Thử một bước nhỏ. Ghi lại kết quả có thể so sánh trước khi quyết định nên tiếp tục hay đổi cách.';
  if(!task){
    inference='Chưa có ghi nhận để luận thiên hướng. Điều bạn muốn thử là điểm xuất phát, không phải kết luận về sở trường.';
  }else if(duty){
    inference=(repeated?'Bạn đã quay lại việc này trong Sổ, nhưng bạn nói mình làm vì được giao.':'Bạn nói đây là việc được giao.')+
      (outcome?' Phần việc có ích theo lời bạn, song làm được và muốn làm tiếp là hai chuyện khác nhau.':' Chưa có căn cứ dùng việc này để chọn hướng phát triển cho bạn.');
  }else if(voluntary&&repeated){
    inference='Bạn tự chọn việc này và đã quay lại làm. Đây là dấu hiệu đáng tìm hiểu về sự hứng thú, chưa phải bằng chứng về thiên phú.'+
      (outcome?' Bạn nói có kết quả; vẫn cần biết cách làm nào tạo ra kết quả ấy.':' Chưa biết việc bạn làm đã đem lại kết quả gì.');
  }else if(voluntary){
    inference='Việc này do bạn tự chọn. Đó là một dấu hiệu về điều bạn muốn làm; Sổ chưa ghi đủ lần quay lại để biết bạn có muốn theo lâu hơn không.';
  }else if(repeated){
    inference='Sổ cho thấy bạn đã quay lại việc này. Chưa rõ bạn quay lại vì thích, vì trách nhiệm hay vì cả hai; đếm thêm phiên không tự trả lời được.';
  }else{
    inference='Chưa có đủ căn cứ phân biệt thích thú, trách nhiệm và cơ hội. Có thể hỏi lại sau một lần tự chọn.';
  }

  if(hasDirection){
    const exercise=track?track[1]:'Tạo một kết quả nhỏ bạn có thể xem lại';
    const pursuit=input.pursuit?' · '+input.pursuit:'';
    priority=(route?route.title:selectedMethod?selectedMethod[1]:exercise)+pursuit;
    if(selectedMethod){
      reason='Theo lời bạn, cách “'+selectedMethod[0].toLowerCase()+'” đã có ích ở việc cũ. '+
        (route&&input.audience!=='partner'?'Rà trước một đoạn; mình chưa coi đây là phản hồi của người mới. ':
          'Thử xem cách này có ích ở việc mới, không coi đó là sở trường sẵn có. ')+(route?.method??selectedMethod[2]);
      method=(route?.method??selectedMethod[2])+' '+(route?.signal??selectedMethod[3]);
    }else{
      reason=input.direction==='connect'&&task
        ? (outcome?'Bạn nói đã có kết quả, nhưng chưa chỉ ra phương pháp nào đáng mang theo.':'Chưa có căn cứ chọn một cách làm cũ để chuyển sang việc mới.')+
          ' Thử việc mình thích từ đầu, không mượn thành tích của việc khác.'
        :duty?'Dấu đã làm việc không đủ để suy ra bạn muốn theo việc đó. Lần này hãy thử hướng do mình chọn.'
        :'Thử nhỏ ở hướng chính bạn chọn sẽ cho bằng chứng hữu ích hơn việc gắn nhãn bản thân từ số lần hoàn thành.';
      if(track)reason+=' '+track[2];
    }
    signal=(route?route.signal:selectedMethod?selectedMethod[3]:track?track[3]:'Sau lần thử, xem kết quả làm được điều gì mà trước đó bạn chưa làm được.')+
      ' Nếu làm được nhưng không muốn lặp lại khi tự do lựa chọn, không lấy kết quả đó làm bằng chứng về hứng thú.';
    alternatives=task
      ?'Tiếp tục việc đã chọn giúp giữ tiến độ. Đổi lại, nó khó giúp phân biệt điều bạn làm tốt với điều bạn muốn làm.'
      :'Có thể chưa thêm việc vào lịch. Giữ hướng này để quay lại khi thực sự muốn thử.';
    draft=priority;
  }else if(task&&voluntary){
    priority='Thử lại theo một cách khác';
    reason='Thay đúng một bước của cách làm cũ. Cùng một việc sẽ dễ so kết quả hơn là nhảy vội sang một vai trò mới.';
    signal='Xem bước mới có cho kết quả tốt hơn không, và khi không còn phải làm, bạn có muốn tự quay lại không.';
    alternatives='Có thể chuyển sang một hướng bạn chọn. Thử ngay trong việc cũ tiết kiệm thời gian chuẩn bị nhưng chỉ cho biết khả năng ở bối cảnh này.';
    if(!canLinkFocus(s,task,d)||s.timer)draft='Thử cách khác: '+task.title;
  }else{
    return {state:'need-direction',input,facts,inference};
  }
  // Save only the method the player can edit, never their motive, inferred
  // tendencies, or prior activity. This is work description, not a portrait.
  const handoff=draft?{kind:'draft',title:draft.slice(0,80),minutes:input.minutes,method}:{kind:'focus',id:task.id};
  return {state:'ready',input,facts,inference,priority,reason,alternatives,signal,handoff,askAudience:Boolean(askAudience)};
}
