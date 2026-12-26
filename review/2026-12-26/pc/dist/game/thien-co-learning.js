// Đạo Sư · bounded practice prompts, not a profile, grading or a diagnosis.
// Only the requested method and explicit reviews enter this module. TT2 task
// IDs, titles, focus notes, journals, rewards and time on site never enter it.
export const METHODS = Object.freeze([
  {id:'probe', title:'Thử một nét', need:'Làm thử một phần trước khi làm cả bộ.'},
  {id:'choose', title:'Việc nào làm trước?', need:'Xếp hai việc khi không đủ thời gian.'},
  {id:'resume', title:'Để lần sau làm tiếp', need:'Giữ lại chỗ đang làm và bước kế tiếp.'}
]);

// [question, sample action, testable expectation, case, approximate minutes]
// The samples are fictional, optional and never submitted without a choice.
const lessons = {
  probe:[
    ['Có lỗi nào dễ lặp lại nếu làm cả bộ ngay?',
      'Thu nhỏ một hình xuống cỡ biểu tượng trên điện thoại.',
      'Ở cỡ đó vẫn phân biệt được hai con chim.',
      'Mười hai tấm vẽ, mỗi tấm một đôi chim. Trên màn hình nhỏ, hai cánh có thể lẫn vào nhau.',5],
    ['Thay một điều kiện, cách cũ còn dùng được không?',
      'Mở cùng tờ hướng dẫn trên máy tính và điện thoại.',
      'Trên cả hai màn hình đều đọc được số tầng mà không phải phóng to.',
      'Khách xem sơ đồ trên máy tính khi đặt phòng, nhưng lúc tìm phòng lại cầm điện thoại.',7],
    ['Thử thế nào để phân biệt hai nguyên nhân?',
      'Giữ nguyên nét chữ màu trắng, đổi nền xám nhạt thành đen.',
      'Nếu chỉ vì nền quá nhạt, trên nền đen sẽ đọc được cả dòng.',
      'Dòng cuối khó đọc. Có thể do nền, cũng có thể vì bản in mất nét.',8],
    ['Đến lúc nào thì nên đổi hẳn cách làm?',
      'In thêm đúng một bản nháp ở khổ thật, bỏ phần viền trang trí.',
      'Nếu tên phố vẫn khó đọc, mình sẽ đổi bố cục thay vì sửa tiếp phần viền.',
      'Tên phố chen giữa những nét viền. Chỉ còn một tờ giấy nháp.',10]
  ],
  choose:[
    ['Nếu đổi thứ tự hai việc, ai sẽ phải chờ?',
      'Gửi số trang cho thợ đóng sách trước, rồi mới sửa màu bìa.',
      'Thợ kịp cắt gáy sách, còn bản bìa vẫn kịp gửi trước trưa.',
      'Thợ cần số trang để đo bề dày cuốn sách. Màu bìa chưa cần ngay.',10],
    ['Chỉ còn nửa thời gian, phần nào có thể để sau?',
      'Gửi danh sách diễn viên trước, để phần căn lề sau buổi tập.',
      'Người phụ trách vẫn kịp chia phòng, bản in ngày mai vẫn đúng hẹn.',
      'Còn năm phút là đến giờ tập. Bản dùng để dán lên bảng thì sáng mai mới cần.',5],
    ['Có đúng người kia đang đợi phần bạn sắp làm trước?',
      'Hỏi lại quầy in xem họ cần số trang hay cần bản in hoàn chỉnh.',
      'Có thể hẹn giờ giao mà chưa cần gửi bản hoàn chỉnh.',
      'Người đóng sách cần số trang, nhưng quầy in có thể cần cả bản để xếp lịch.',8],
    ['Có phương án nào khác ngoài chọn một trong hai?',
      'Hỏi xem có thể để cả việc sửa bìa lẫn soát bản in đến sáng mai không.',
      'Cả hai việc vẫn kịp hạn nếu tối nay nghỉ.',
      'Hai lời nhờ đều đến lúc sắp hết giờ. Chưa ai nói cần ngay tối nay.',10]
  ],
  resume:[
    ['Khi mở lại, bạn muốn biết ngay điều gì?',
      'Trước khi nghỉ, ghi “Trang 6, so lại tên hai bến với bản đồ”.',
      'Mở lại bản thảo, mình biết ngay dòng nào cần kiểm tra.',
      '“Đã đọc tới trang 6” cho biết chỗ dừng. Còn tên hai bến thì dễ quên.',3],
    ['Nếu lần sau không có sẵn dụng cụ cũ thì sao?',
      'Để sẵn một bản in, đánh dấu hai chỗ cần thử màu.',
      'Không có máy vẽ, mình vẫn chọn được màu trên bản in.',
      'Lần tới làm việc trên tàu, không mang theo bảng vẽ.',5],
    ['Việc định làm tiếp còn cần nữa không?',
      'Trước khi tô khung, kiểm tra xem nhà in còn nhận bản màu không.',
      'Nếu chỉ in đen trắng, mình sẽ bỏ bước tô màu.',
      'Ghi chú vẫn là “tô nốt khung”, nhưng sáng nay nhà in vừa báo đổi giấy.',6],
    ['Khi chuyển sang việc khác, bạn cần giữ lại điều gì?',
      'Trước khi tháo bộ khung, chụp lại chỗ buộc nút đầu tiên.',
      'Tới buổi tập sau, mình buộc lại được mà không cần tháo các nút còn lại.',
      'Tên nút thắt đã thuộc, chiều luồn dây lại dễ lẫn. Một bức ảnh có thể hợp hơn một dòng chữ.',8]
  ]
};

const tiny = {
  probe:['Gấp thử một tờ trước khi in cả tập.','Nếp gấp không đè lên số trang.',
    'Tờ rơi sẽ gấp làm ba. Trên màn hình không thấy nếp gấp.'],
  choose:['Gửi địa chỉ trước rồi mới viết lời giới thiệu.','Khách có địa chỉ trước khi lên xe.',
    'Xe sắp đến. Phần giới thiệu có thể gửi sau.'],
  resume:['Đánh dấu “Dòng 7, kiểm tra đơn vị”.','Mở bảng ra, mình biết ngay cần so ô nào.',
    'Bảng có ba mươi dòng. Có một dòng còn lẫn mét với xăng-ti-mét.']
};

// A surprising result can be just as informative as confirming a prediction.
// A missed opportunity is *not* a failed trial. No pressure to record a result.
const reviews = {
  probe:{
    met:['Đúng như dự kiến','Bản thử khớp điều dự kiến trong lần này, chưa chắc đúng ở chỗ khác.',
      'Thay một điều kiện và tự đoán trước điều gì sẽ khác.','probe','solo'],
    different:['Trái dự kiến','Kết quả khác điều bạn dự tính. Chưa biết vì sao.',
      'Giữ lại bản cũ để so. Lần tới, đổi đúng một yếu tố.','probe','normal'],
    unclear:['Chưa phân biệt được','Có thể cả hai cách giải thích đều phù hợp với điều vừa thấy.',
      'Nếu chữ quá nhỏ, phóng to sẽ đọc được. Nếu thiếu hẳn một chữ, phóng to cũng không giúp.','probe','normal'],
    blocked:['Dừng vì chưa đủ điều kiện','Chưa có lần thử để kết luận.',
      'Có thể dùng giấy thay cho bản thật để kiểm tra một chi tiết trước.','resume','small']
  },
  choose:{
    met:['Giữ được điều đã chọn','Bạn xác nhận giữ được điều đã định trong lần này.',
      'Ở việc khác, thử tự chọn khi chỉ còn nửa thời gian.','choose','solo'],
    different:['Khác với dự tính','Có thể một việc cần nhiều thời gian hơn dự tính.',
      'Trước khi xếp lại, thử kiểm xem việc nào thật sự đang khiến người khác phải chờ.','probe','small'],
    unclear:['Chưa biết xếp như vậy có lợi gì','Chưa rõ nếu đổi thứ tự thì phần nào sẽ mất.',
      'Chỉ so một điều: mỗi thứ tự sẽ làm việc nào phải chờ tới lúc nào?','choose','normal'],
    blocked:['Dừng vì chưa thể chọn','Nếu hai việc đều bắt buộc, đây không phải một lựa chọn tự do.',
      'Có thể để việc xếp lại lịch đến khi có một khoảng trống.','resume','small']
  },
  resume:{
    met:['Như dự tính','Bạn đã thấy điều mình muốn kiểm tra. Với việc khác, cách này có thể không hợp.',
      'Ở một việc khác, có khi một bức ảnh giúp nhớ rõ hơn một dòng ghi chú.','resume','solo'],
    different:['Khác dự tính','Có thể dòng ghi chú thiếu chi tiết, cũng có thể công việc đã đổi.',
      'Nếu nhà in đã đổi khổ giấy thì phải xem lại kích thước cũ trước khi tô tiếp.','choose','small'],
    unclear:['Chưa biết cách này có giúp ích','Biết chỗ dừng chưa hẳn đã biết cách làm tiếp.',
      'Chẳng hạn, thay “trang 4” bằng “trang 4, thêm ví dụ cho đoạn cuối”.','resume','small'],
    blocked:['Dừng vì chưa có dịp trở lại','Chưa trở lại thì chưa biết cách này có giúp ích.',
      'Khi nào cần mở lại, thử xem bạn có phải dò từ đầu không.','resume','small']
  }
};

const abstain=['Đã dừng, chưa thử','Không có kết luận từ lần này.','Có thể dừng, đổi hướng hoặc trở lại khi cần.'];
const methodFor=id=>METHODS.find(x=>x.id===id);
const clearResult=r=>r==='met'||r==='different';
const transfers=a=>a?.pace==='solo'&&a.transfer===true&&clearResult(a.result);
const stages=['Thử một lần','Đổi điều kiện','Tìm ngoại lệ','Tự dẫn đường'];
const validStage=a=>Number.isInteger(a?.stage)&&a.stage>=0&&a.stage<=3?a.stage:0;

export function feedback(attempt={}){
  const method=methodFor(attempt?.method)?.id;
  if(!method)throw Error('Chọn một cách thử.');
  const r=attempt.result;
  const [label,text,next,suggest=method,pace='normal']=Object.hasOwn(reviews[method],r)?reviews[method][r]:abstain;
  if(transfers(attempt)){
    const last=validStage(attempt)===3;
    return {label,text:text+' Bạn tự xác nhận đã thử ở việc khác, không xem mẫu.',
      next:last?'Không cần thêm thử thách. Bạn có thể tự thử ngoài Sổ rồi chỉ quay lại khi cần.':
        'Lần sau, nếu muốn: '+lessons[method][validStage(attempt)+1][0],method,pace:'solo'};
  }
  return {label,text,next,method:suggest,pace};
}

// First choose the question, then adapt the move. These are examples, not
// judgments about a linked task. A learner may replace both fields or stop.
// No answer is evaluated for semantic quality. Review paths reflect a single
// explicit self-report and *not* the guide's assessment of someone's ability.
const repair = {
  probe:{
    unclear:['Có lần thử nào cho hai kết quả dễ phân biệt hơn?',
      'Phóng to dòng cuối trên tệp gốc.',
      'Nếu chỉ do chữ nhỏ, mình sẽ đọc được cả câu. Nếu thiếu chữ thì vẫn thấy khoảng trống.',
      'Chữ quá nhỏ hay tệp thiếu một chữ?'],
    different:['Nếu chỉ đổi một chi tiết thì sao?',
      'Giữ nguyên hai câu hướng dẫn, đổi thứ tự rồi đặt cạnh bản cũ.',
      'Ở bản mới, người đọc thấy giờ khởi hành trước khi chọn chuyến.',
      'Đổi cả thứ tự lẫn màu chữ sẽ khó biết thay đổi nào có ích.'],
    blocked:['Có thể dùng thứ gì sẵn có để thử trước?',
      'Vẽ khung điện thoại lên giấy, đặt ngón tay vào ô xác nhận.',
      'Khi chạm vào ô, ngón tay không che số tiền.',
      'Chưa chạy được ứng dụng, nhưng đã biết kích thước màn hình.']
  },
  choose:{
    unclear:['Nếu cùng lùi một giờ, việc nào sẽ lỡ hẹn trước?',
      'So giờ quầy in đóng cửa với hạn gửi bản sửa.',
      'Có thể sửa chữ ở nhà sau khi in, vẫn kịp gửi bản sửa.',
      'Quầy đóng cửa lúc năm giờ. Hạn gửi bản sửa là tối nay.'],
    different:['Phần nào đã mất nhiều thời gian hơn dự tính?',
      'Tính cả bốn phút mở máy vào mười phút còn lại.',
      'Sáu phút còn đủ để kiểm tra tên hai bến trước giờ hẹn.',
      'Lần trước, đến lúc mở xong tệp mới biết không còn đủ giờ soát cả bài.'],
    blocked:['Có phần nào được phép dời không?',
      'Kiểm tra lại lịch trực trước khi nhận sửa bản in.',
      'Có một khoảng trống nằm ngoài ca trực và giờ nghỉ.',
      'Nếu cả hai việc đều buộc phải làm ngay, đổi thứ tự có thể không giải quyết được gì.']
  },
  resume:{
    unclear:['Bạn nhớ chỗ dừng hay nhớ cả việc cần làm tiếp?',
      'Đổi “trang 4” thành “trang 4, thêm ví dụ cho đoạn cuối”.',
      'Mở lại bản thảo, mình viết được câu đầu mà không phải đọc lại cả bài.',
      'Lần trước, giấy đánh dấu còn nguyên nhưng lý do đặt nó ở đây thì quên mất.'],
    different:['Từ hôm ghi lại đến giờ, điều gì đã đổi?',
      'Xem lại khổ giấy mới trước khi vẽ nốt đường viền.',
      'Nếu khung cũ đã vừa trang, mình có thể dùng lại.',
      'Khổ in vừa đổi. Vẽ tiếp theo ghi chú cũ có thể phải làm lại.'],
    blocked:['Muốn thử trước khi có dịp quay lại?',
      'Đặt bút ở dòng cần so, gập sổ rồi mở thử.',
      'Khi mở ra, bút vẫn nằm đúng dòng.',
      'Thử ngay chỉ cho biết dấu có xê dịch không. Đến ngày mai mới biết mình còn nhớ lý do không.']
  }
};

function starter(method,context){
  const has=x=>context.includes(x);
  if(method==='choose'&&has('required'))return [
    'Sau việc không thể dời, bạn còn được tự chọn khoảng nào?',
    'Đối chiếu giờ hết ca với giờ lớp vẽ mở cửa.',
    'Nếu kịp nghỉ và đến lớp đúng giờ, mình có thể ghé thử một buổi.',
    has('enjoy')?'Thích vẽ và phải trực có thể cùng đúng. Lịch lớp mới cho biết có kịp ghé không.':
      'Ca trực cố định. Lớp vẽ có hai khung giờ, cũng có thể chờ tuần khác.'];
  if(method==='probe'&&has('noChance'))return [
    'Chưa đủ điều kiện, bạn có thể thử phần nào trước?',
    'Chia tờ giấy thành ba ô, vẽ thử cảnh người chèo đò quay lại.',
    'Chưa tô màu vẫn nhận ra chiếc đò đã quay đầu.',
    'Muốn thử kể chuyện bằng tranh, chưa có bảng vẽ.'];
  if(method==='probe'&&has('capable'))return [
    'Thử đổi một điều kiện xem sao?',
    'Rút lời giới thiệu từ một trang xuống ba câu.',
    'Ba câu vẫn cho người đọc biết địa điểm và giờ hẹn.',
    'Đã viết xong cả trang. Tấm thiệp lại chỉ đủ chỗ cho ba câu.'];
  if(method==='resume'&&has('busy'))return [
    'Nếu chỉ kịp ghi một dòng trước khi đi?',
    'Ghi “Khung 7, thử bỏ chữ và ở dòng hai”.',
    'Lần sau mở ra mình sửa được dòng đó mà không cần đọc lại cả trang.',
    'Sắp phải ra ngoài. Ghi “sửa nốt” thì lần sau phải tìm lại.'];
  return null;
}

export function lesson({method,history=[],pace='normal',context=[]}={}){
  const spec=methodFor(method);
  if(!spec)throw Error('Chọn một cách thử.');
  if(!['normal','small','solo'].includes(pace))throw Error('Chọn nhịp thử.');
  const previous=[...history].reverse().find(x=>x?.method===method);
  const stage=Math.min(3,validStage(previous)+(transfers(previous)?1:0));
  const base=lessons[method][stage];
  const last=history[history.length-1];
  const guided=pace!=='solo';
  const same=last?.method===method;
  const correction=same&&!transfers(last)&&Object.hasOwn(repair[method],last.result)?repair[method][last.result]:null;
  const initial=stage===0?starter(method,Array.isArray(context)?context:[]):null;
  const reframe=guided&&same&&last.result==='unclear'&&method==='probe'&&
    Array.isArray(context)&&context.includes('noChance')?
    [repair.probe.unclear[0],repair.probe.unclear[1],repair.probe.unclear[2],
      'Nhìn ba ô tranh: khác nhau ở nét vẽ hay chỉ ở thứ tự? Đảo hai ô cuối, có còn kể đúng chuyện không?']:null;
  const alt=guided&&(reframe||correction||initial);
  const [prompt,action,criterion,example]=alt||base;
  const minutes=pace==='solo'?0:pace==='small'?2:base[4];
  const brief=pace==='small'&&!alt;
  const question=brief?{probe:'Có chi tiết nào bạn muốn thử trước?',choose:'Nếu một việc phải chờ, việc nào còn kịp?',resume:'Khi mở lại, bạn muốn biết ngay điều gì?'}[method]:prompt;
  const [move,test,sample]=!guided?['','','']:brief?tiny[method]:[action,criterion,example];
  const choices=[...Object.entries(reviews[method]).map(([id,[label]])=>({id,label})),{id:'skip',label:abstain[0]}];
  const why=!guided?'Chọn một tình huống khác. Tự đặt bước thử và dấu hiệu, không cần xem mẫu.':
    correction?'Đổi cách thử, không tăng số việc.':spec.need+'.';
  return {method,stage,stageTitle:stages[stage],title:spec.title,why,prompt:question,
    action:move,
    criterion:test,example:sample,minutes,choices,
    reviewTitle:'Kết quả thế nào?'};
}

