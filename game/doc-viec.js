// Đọc việc: một câu tiếng Việt thường ngày thành một việc có ngày, giờ, thời lượng, hạn và lịch lặp.
// Hàm thuần, không DOM. Hai bước tách rời:
//   1. scan: tìm MỌI cụm thời gian trong câu, chưa kết luận gì.
//   2. assemble: đặt các cụm cạnh nhau rồi mới quyết định cụm nào là ngày làm, giờ hẹn, hạn, thời lượng.
// Nhờ vậy đổi thứ tự chữ không đổi nghĩa. Cụm nào không dùng tới thì ở lại trong tên việc và báo ở `doubt`.
import {dayDate,shiftDay,today,validDay} from './tasks.js';

// Giới hạn được nói ra bằng inputError và chặn trước khi ghi; không bao giờ cắt bớt chữ người chơi đã gõ.
export const MAX_LINES=20, MAX_TITLE=100, MAX_REPEAT=365;
export const PARTS={'sáng':[null,690],'trưa':[690,810],'chiều':[780,1080],'tối':[1110,null],'đêm':[1260,null]};
const fold=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const low=value=>value?.toLocaleLowerCase('vi');
const clockOf=(h,m=0)=>h*60+m;
export const clockLabel=minute=>String(Math.floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
export function spanLabel(minutes){
  const h=Math.floor(minutes/60),m=minutes%60;
  return h?h+' giờ'+(m?' '+m+' phút':''):m+' phút';
}

// ---- Bước 1: các cụm ----
const END='(?![\\p{L}\\p{N}])',P='(sáng|trưa|chiều|tối|đêm|khuya)';
const WORDS={'một':1,'hai':2,'ba':3,'bốn':4,'năm':5,'sáu':6,'bảy':7,'tám':8,'chín':9,'mười':10};
const N='(\\d{1,3}|'+Object.keys(WORDS).join('|')+')',H='(\\d{1,2}|(?:'+Object.keys(WORDS).join('|')+')(?=\\s))';
const WEEK={'hai':1,'ba':2,'tư':3,'năm':4,'sáu':5,'bảy':6,'2':1,'3':2,'4':3,'5':4,'6':5,'7':6};
const WD='(?:thứ\\s*(?:hai|ba|tư|năm|sáu|bảy|[2-7])|t[2-7]|chủ nhật|cn)';
const TIME_AFTER='(?!\\s*(?:(?:h|g|giờ|p|ph|phút|tiếng|tháng|ngày(?!\\s*(?:mùng\\s*|mồng\\s*)?\\d))(?![\\p{L}])|[:/]|g\\d|rưỡi))';
const WDS=WD+'(?:\\s*(?:,|và|với|&|\\s|-|–|đến)\\s*(?:'+WD+'|(?:hai|ba|tư|năm|sáu|bảy|[2-7])'+END+TIME_AFTER+'))+';
const SUFFIX='(?:\\s+(tuần (?:sau|tới|này|ni)|này|ni|tới))?';
const NOUN='(?:quyển|cuốn|số|phần|trang|bài|câu|cái|lít|kg|ký|cốc|chén|ổ|quãng|đoạn|chương|sân|điểm)';
// Từ đi kèm trước một cụm thời gian; chỉ bị bỏ khỏi tên việc khi cụm ngay sau nó được dùng.
const FILL='(?:vào lúc|vào khoảng|trong vòng|trong khoảng|kéo dài|khoảng|lúc|vào|từ|trong|mất|tầm|chừng|cỡ|(?<!(?:tiến|mức|trình|tốc|chế|cường|nhiệt)\\s)độ|suốt|buổi)';
const LEX=[
  // Cụm trông giống thời gian nhưng không phải.
  ['LIT','(?:lần|bài|chương|người|tập|phần|cuốn|quyển|vòng|đợt|bản|câu|ý|điều|mục|đứa|con|hàng|hạng)\\s+thứ\\s+[\\p{L}\\d]+(?!\\s+(?:tuần|này|tới|lúc|trước|sau|\\d))',(m,c)=>/(?:nộp|gửi|trả|chấm)\s+$/iu.test(c.before)?null:{}],
  ['LIT','(?:ăn|bữa|cơm|món|đồ ăn|nấu|ngủ|nghỉ|trực)\\s+'+P+END+'(?!\\s*(?:nay|mai))'],
  ['LIT','(?:ca|lớp)\\s+'+P+END+'(?!\\s*(?:nay|mai|ngày|\\d(?!\\d?\\s*h\\s*[-–])|'+WD+'))'],
  ['LIT',N+'\\s*(?:tiếng|giờ|h|phút|p)\\s+(?:một|1|mỗi)\\s+lần'+END],
  ['LIT','(?:từ\\s+)?'+WD+'\\s+sang\\s+'+WD+END],
  ['LIT','(?:sáng (?:tác|tạo|kiến|lập|chế|suốt|sủa|mắt|bóng)|tối (?:ưu|giản|đa|thiểu|mật|tân|hậu)|chiều (?:cao|dài|rộng|sâu|chuộng|lòng|ý)|(?:hoa|cây|cành|chậu|nhánh) mai|mai (?:vàng|tứ quý|chiếu thủy)|ban mai|mai mối(?!\\s+(?:ngày|sáng|trưa|chiều|tối|đêm|tuần|tháng|\\d|thứ|t\\d))|mai táng|24/7)'+END],
  ['LIT','(?:nhắc|báo|đến|chuẩn bị)\\s+trước\\s+'+N+'\\s*(?:phút|p|ngày|tiếng|tuần)'+END],
  ['LIT','trước\\s+'+N+'\\s*(?:phút|p|ngày|tiếng|tuần)'+END],
  ['LIT','\\d+(?:\\.\\d+){2,}'],
  ['LIT',N+'\\s+ngày\\s+'+N+'\\s+đêm'+END],
  ['LIT','(?:dịp|lễ|quà|hoa|thiệp)\\s+\\d{1,2}/\\d{1,2}'+END],
  // Tên phim, tên sách viết hoa từng chữ: "phim Đêm Thứ 6".
  ['LIT','(?:phim|truyện|sách|tiểu thuyết|vở kịch|bài hát|ca khúc|album|game)\\s+((?:[\\p{L}\\d]+\\s+){0,5}(?:thứ\\s+(?:hai|ba|tư|năm|sáu|bảy|[2-7])|chủ nhật)(?:\\s+ngày\\s+\\d+)?)'+END,m=>m[1].split(/\s+/u).every(w=>/^[\p{Lu}\d]/u.test(w))?{}:null],
  // "cuốn Câu Lạc Bộ 5 Giờ Sáng": tên riêng viết hoa có số.
  ['LIT','(?:cuốn|quyển|sách|phim|truyện|quán|vở|game|kênh|show)\\s+(?:[\\p{L}\\d]+\\s*){2,9}',m=>{
    const run=/^\S+(?:\s+[\p{Lu}\d][\p{L}\d]*(?![\p{L}\d]))+/u.exec(m[0])?.[0]??'',words=run.split(/\s+/u).slice(1);
    return words.length>2&&/^\p{Lu}/u.test(words[0])&&words.some(w=>/^\d/.test(w))&&/^\p{Lu}/u.test(words.at(-1))?{length:run.length}:null;
  }],
  // Địa chỉ có số trông như ngày: giữ nguyên trong tên việc, và vẫn mời đổi thành ngày.
  ['DATE','(?:đường|phố|đại lộ|quảng trường|công viên|ngõ|ngách|hẻm|kiệt|số nhà|nhà số|nhà hát|ngã tư)\\s+(\\d{1,3})/(\\d{1,3})'+END,(m,c)=>{const found=Number(m[1])<=31&&Number(m[2])<=12?c.date(m[1],m[2]):null;return {...found,held:m[1]+'/'+m[2]};}],
  ['DATE','(?:số|nhà)\\s+(\\d{1,3})/(\\d{1,3})(?=\\s+(?:đường|phố|ngõ|ngách|hẻm|kiệt)'+END+')',(m,c)=>({...c.date(m[1],m[2]),held:m[1]+'/'+m[2]})],
  ['LIT','(?:đường|phố|quảng trường|công viên|cầu|trường)\\s+\\d{1,2}\\s+tháng\\s+\\d{1,2}'+END],
  ['LIT','(?:đề|bài)\\s+(?:kiểm tra|thi)\\s+\\d{1,3}\\s*(?:phút|p)'+END],
  ['DATE','(?:tòa(?:\\s+nhà)?|cổng|nhà ga|ga|sảnh|chung cư|block|terminal)\\s+(t[2-7])'+END+TIME_AFTER,(m,c)=>({...c.weekday(m[1]),held:m[1].toUpperCase()})],
  // Lặp lại.
  ['REP','(?:mỗi|hằng|hàng)\\s+'+P+'(?=\\s+'+WD+')',(m,c)=>({part:c.word(m[1]),glue:true})],
  ['REP','(?:mỗi|hằng|hàng)\\s+'+P+END,(m,c)=>({period:'daily',part:c.word(m[1])})],
  ['REP',P+'\\s+nào(?:\\s+cũng)?'+END,(m,c)=>({period:'daily',part:c.word(m[1])})],
  ['REP','(?:(?:mỗi|hằng|hàng)\\s+ngày|ngày nào(?:\\s+cũng)?)'+END+'(?!\\s+(?:mai|mốt|kia)'+END+')',m=>({period:'daily',fresh:/^moi/iu.test(m[0])})],
  ['REP','(?:mỗi|cứ)\\s+'+N+'\\s+ngày(?:\\s+(?:một|1)\\s+lần)?'+END,(m,c)=>c.every(c.num(m[1]))],
  ['REP',N+'\\s+ngày\\s+(?:một|1)\\s+lần'+END,(m,c)=>c.every(c.num(m[1]))],
  ['REP','cách\\s+'+N+'\\s+ngày(?:\\s+(?:một|1)\\s+lần)?'+END,(m,c)=>c.every(c.num(m[1]))],
  ['REP','[2-7](?:\\s*-\\s*[2-7]){2,}'+END,(m,c)=>({period:'weekdays',days:c.days(m[0])})],
  ['REP','('+WD+')\\s+nào(?:\\s+cũng)?'+END,(m,c)=>({period:'weekdays',days:c.days(m[1])})],
  ['REP','tuần nào(?:\\s+cũng)?'+END,()=>({period:'weekdays',days:null})],
  ['REP',N+'\\s+tuần\\s+(?:một|1)\\s+lần'+END,(m,c)=>c.every(7*c.num(m[1]))],
  ['REP','cách ngày'+END,()=>({period:'interval',every:2})],
  ['REP','(?:các\\s+)?(?:ngày thường|ngày trong tuần|ngày làm việc)'+END,()=>({period:'weekdays',days:[1,2,3,4,5]})],
  ['REP','(?:mỗi|hằng|hàng|các)\\s+cuối tuần'+END,()=>({period:'weekdays',days:[0,6]})],
  ['REP','(?:các\\s+ngày\\s+(?:từ\\s+)?|(?:mỗi|hằng|hàng|các)\\s+)?('+WDS+')(?:\\s+(?:hằng|hàng|mỗi)\\s+tuần)?'+END,(m,c)=>({period:'weekdays',days:c.days(m[1])})],
  ['REP','(?:mỗi|hằng|hàng)\\s+('+WD+')'+END+TIME_AFTER.replace('\\s*(?:','\\s*(?:'),(m,c)=>({period:'weekdays',days:c.days(m[1]),newish:/^moi/iu.test(m[0])&&m[0].length-m[1].length})],
  ['REP','('+WD+')\\s+(?:hằng|hàng|mỗi)\\s+tuần'+END,(m,c)=>({period:'weekdays',days:c.days(m[1])})],
  ['REP','(?:hằng|hàng|mỗi)\\s+tuần'+END+'(?!\\s+(?:sau|tới|này)'+END+')',m=>({period:'weekdays',days:null,fresh:/^moi/iu.test(m[0])})],
  ['MONTHLY','(?:hằng|hàng|mỗi)\\s+tháng'+END],
  // "Nấu ăn cho 3 ngày tới" nói phần việc đủ dùng bao lâu, không phải ngày làm.
  ['LIT','cho\\s+'+N+'\\s+(?:ngày|tuần)\\s+tới'+END],
  // Mốc tính từ bây giờ.
  ['REL','(?:sau\\s+)?'+N+'\\s*(phút|p|tiếng|giờ|h)\\s+nữa'+END,(m,c)=>({after:c.num(m[1])*(/^p/iu.test(m[2])?1:60)})],
  ['REL','(?:sau\\s+)?nửa\\s+(?:tiếng|giờ)\\s+nữa'+END,()=>({after:30})],
  ['REL','sau\\s+'+N+'\\s*(phút|p|tiếng)'+END,(m,c)=>({after:c.num(m[1])*(/^p/iu.test(m[2])?1:60)})],
  ['DATE',N+'\\s+(ngày|tuần)\\s+(?:nữa|tới)'+END,(m,c)=>({day:shiftDay(c.day,c.num(m[1])*(c.word(m[2])==='ngày'?1:7))})],
  ['DATE','sau\\s+'+N+'\\s+(ngày|tuần)(?:\\s+(?:nữa|tới))?'+END,(m,c)=>({day:shiftDay(c.day,c.num(m[1])*(c.word(m[2])==='ngày'?1:7))})],
  // Ngày.
  ['DATE','(\\d{4})-(\\d{2})-(\\d{2})'+END,(m,c)=>c.date(m[3],m[2],m[1])],
  ['DATE','(?:ngày\\s+)?(\\d{1,2})\\s*[/.]\\s*(\\d{1,2})[/.](\\d{4})'+END,(m,c)=>c.date(m[1],m[2],m[3])],
  ['DATE','(?:ngày\\s+)?(\\d{1,2})\\s+tháng\\s+(\\d{1,2})(?:\\s+(?:năm\\s+)?(\\d{4}))?'+END,(m,c)=>c.date(m[1],m[2],m[3])],
  ['DATE','ngày\\s+(\\d{1,2})[/-](\\d{1,2})'+END,(m,c)=>c.date(m[1],m[2])],
  ['DATE','(\\d{1,2})/(\\d{1,2})'+END+'(?!\\s*'+NOUN+END+')',(m,c)=>{const found=c.date(m[1],m[2]);return found&&{...found,fraction:/^(1\/[2345]|2\/[35]|3\/[45]|4\/5|9\/10)$/.test(m[0])};}],
  ['DATE','(?:ngày\\s+(?:mùng\\s+|mồng\\s+)?|mùng\\s+|mồng\\s+)'+N+'\\s+tháng\\s+(sau|tới|này|\\d{1,2})'+END,(m,c)=>{
    const n=c.num(m[1]),which=c.word(m[2]);
    if(/^\d/.test(which))return c.date(String(n),which);
    const day=c.monthEdge(which==='này'?0:1,1).slice(0,8)+String(n).padStart(2,'0');
    return validDay(day)?{day}:null;
  }],
  ['DATE','(?:ngày\\s+)?(?:mùng|mồng)\\s+'+N+END,(m,c)=>c.dayOfMonth(c.num(m[1]))],
  ['DATE','ngày\\s+(\\d{1,2})'+END+'(?!\\s*[/.-]\\s*\\d)',(m,c)=>c.dayOfMonth(Number(m[1]))],
  ['DATE','(?:(?:hôm|bữa)\\s+)?nay'+END,(m,c)=>/^[hb]/iu.test(m[0])||!/(?:năm|tháng|tuần|xưa|lâu|đến|tới|dạo)\s*$/iu.test(c.before)?{day:c.day}:null],
  ['DATE','(?:hôm|bữa|ngày)\\s+ni'+END,(m,c)=>({day:c.day})],
  ['DATE','ni'+END,(m,c)=>/(?:sáng|trưa|chiều|tối|đêm|khuya|sang|trua|chieu|toi|dem)\s+$/iu.test(c.before)?{day:c.day}:null],
  ['DATE','(?:hnay|h\\.nay|bnay)'+END,(m,c)=>({day:c.day})],
  ['DATE','(?:ngmai|nmai)'+END,(m,c)=>({day:shiftDay(c.day,1)})],
  ['DATE','(?:(?:ngày|hôm|bữa) (?:kia|mốt)|mốt)'+END,(m,c)=>({day:shiftDay(c.day,2)})],
  ['DATE','(?:ngày\\s+|sớm\\s+)?(?:mai|mơi)'+END,(m,c)=>{
    // "mua sua cho be mai": bé Mai, hay ngày mai. Giữ trong tên và mời đổi.
    if(c.isName(m))return c.plain&&/^mai$/u.test(m[0])?{day:shiftDay(c.day,1),held:m[0],named:true}:null;
    // Không dấu: "moi" hầu như luôn là "mới", "mỗi", "mời"; chỉ là "mơi" khi đứng sau một buổi. "mai" trơ trọi có thể là "mái".
    const alone=c.plain&&!/(?:sang|trua|chieu|toi|dem)\s+$/iu.test(c.before);
    if(alone&&/moi$/iu.test(m[0]))return null;
    return {day:shiftDay(c.day,1),weak:alone&&/^mai$/iu.test(m[0])};
  }],
  ['DATE','('+WD+')'+SUFFIX+END+TIME_AFTER,(m,c)=>c.weekday(m[1],m[2])],
  ['DATE','cuối tuần(?:\\s+(này|ni|sau|tới))?'+END,(m,c)=>{
    const next=m[1]&&!['này','ni'].includes(c.word(m[1])),base=c.now.getDay();
    return {day:next?shiftDay(c.monday,12):base===0?c.day:shiftDay(c.monday,5),vague:2,weekend:next||base!==0};
  }],
  // Thứ hai mà nói "đầu tuần" là nói chính hôm nay. Đứng sau tên việc ("họp giao ban đầu tuần") thì nó là một phần của tên.
  ['DATE','đầu tuần(?:\\s+(này|ni|sau|tới))?'+END,(m,c)=>{
    const here=c.now.getDay()===1&&!/^(?:sau|t[ớo]i)$/iu.test(m[1]??'');
    return {day:here?c.day:shiftDay(c.monday,7),vague:7,...(here&&!m[1]?{here:true}:{})};
  }],
  ['DATE','(?:ngày\\s+)?(cuối|đầu)\\s+tháng\\s+(\\d{1,2})'+END,(m,c)=>{
    const month=Number(m[2]),edge=y=>today(/^c/iu.test(m[1])?new Date(y,month,0,12):new Date(y,month-1,1,12));
    if(month<1||month>12)return null;
    const year=c.now.getFullYear(),day=edge(year);
    return {day:day<c.day?edge(year+1):day};
  }],
  ['DATE','(?:ngày\\s+)?cuối tháng(?:\\s+(này|sau|tới))?'+END,(m,c)=>({day:c.monthEdge(m[1]&&c.word(m[1])!=='này'?2:1,0)})],
  // "tới hết tháng 1", "trước khi hết tháng".
  ['DATE','hết\\s+tháng(?:\\s+(này|\\d{1,2}))?'+END,(m,c)=>{
    if(!/(?:đến|tới|khi|den|toi)\s+$/iu.test(c.before))return null;
    const now=c.now.getMonth()+1,month=/^\d/.test(m[1]??'')?Number(m[1]):now;
    return month<1||month>12?null:{day:c.monthEdge((month-now+12)%12+1,0)};
  }],
  ['DATE','đầu tháng\\s+(?:sau|tới)'+END,(m,c)=>({day:c.monthEdge(1,1)})],
  ['DATE','tuần\\s+(?:sau|tới)\\s+('+WD+')'+END+TIME_AFTER,(m,c)=>c.weekday(m[1],'tuần sau')],
  ['DATE','tuần\\s+(?:sau|tới)'+END,(m,c)=>({day:shiftDay(c.monday,7),vague:7})],
  ['WEEK','trong\\s+tuần\\s+(?:sau|tới)'+END,(m,c)=>({day:shiftDay(c.monday,13),begin:shiftDay(c.monday,7)})],
  ['WEEK','(?:(?:trong|hết)\\s+tuần(?:\\s+này)?|tuần\\s+này)'+END,(m,c)=>({day:shiftDay(c.monday,6)})],
  // Trọn một buổi, trọn một ngày là khoảng giờ đã có người giữ.
  ['SPREAD','(?:cả|nguyên)\\s+(?:buổi\\s+)?(ngày|sáng|chiều|tối)'+END,(m,c)=>({span:{'ngày':[480,1080],'sáng':[480,690],'chiều':[810,1050],'tối':[1110,1290]}[c.word(m[1])]})],
  // Thời lượng.
  ['LEN','(\\d{1,3})\\s*[-–]\\s*(\\d{1,3})\\s*(phút|p|tiếng)'+END,(m,c)=>({minutes:Number(m[2])*(/^p/iu.test(m[3])?1:60)})],
  ['HM',H+'(\\s*)(h|giờ)(\\s*)(\\d{1,2})\\s*(?:p|ph|phút)'+END,(m,c)=>({h:c.num(m[1]),m:Number(m[5]),zero:/^0/.test(m[1]),spaced:Boolean(m[4])&&/^h$/iu.test(m[3])})],
  ['LEN','(\\d{1,2})[.,](\\d)\\s*(?:tiếng|giờ|h)'+END,m=>({minutes:Math.round(Number(m[1]+'.'+m[2])*60)})],
  ['LEN',H+'\\s*tiếng\\s*(?:(rưỡi)|(\\d{1,2})(?:\\s*(?:p|ph|phút))?)?'+END,(m,c)=>({minutes:c.num(m[1])*60+(m[2]?30:Number(m[3]??0))})],
  ['LEN',H+'\\s*giờ đồng hồ(?:\\s*(rưỡi))?'+END,(m,c)=>({minutes:c.num(m[1])*60+(m[2]?30:0)})],
  ['LEN','tiếng rưỡi'+END,()=>({minutes:90})],
  ['LEN','nửa\\s+(?:tiếng|giờ)(?:\\s+đồng hồ)?'+END,()=>({minutes:30})],
  ['LEN','(\\d{4}|'+N.slice(1)+'\\s*(?:phút|ph|p)'+END,(m,c)=>({minutes:c.num(m[1])})],
  ['LEN','(\\d{1,3})\\s*[\'’′](?!\\p{L})',m=>({minutes:Number(m[1])})],
  // Việc chen ngang: "họp từ bây giờ tới 16h".
  ['HOUR','(?:(?:từ|bắt đầu|ngay|liền)\\s+)*(?:bây giờ|bi giờ|ngay lúc này|ngay lập tức)'+END,(m,c)=>c.moment()],
  ['HOUR','(?:ngay\\s+)?từ\\s+giờ(?=\\s+(?:đến|tới)\\s+\\d)',(m,c)=>c.moment()],
  ['HOUR','giờ(?=\\s+(?:ra|đi|về|qua|chạy|phải)'+END+')',(m,c)=>c.before.trim()?null:c.moment()],
  // Giờ.
  ['HOUR',H+'\\s*(?:h|giờ)\\s*kém\\s*(\\d{1,2})(?:\\s*phút)?'+END,(m,c)=>({h:(c.num(m[1])+23)%24,m:60-Number(m[2])})],
  ['HOUR',H+'(\\s*)(?:h|giờ)(?:(\\d{2})|\\s*(rưỡi)|\\s+(\\d{2})(?=\\s*(?:$|[,.;)]|'+P+END+')))?'+END,(m,c)=>({h:c.num(m[1]),m:m[4]?30:Number(m[3]??m[5]??0),zero:/^0/.test(m[1]),plain:!m[3]&&!m[4]&&!m[5],bareHalf:Boolean(m[4]||m[3])})],
  ['HOUR','(\\d{1,2})(?:h|:)(\\d{2})\\s?[\'’′](?!\\p{L})',m=>({h:Number(m[1]),m:Number(m[2]),zero:/^0/.test(m[1]),colon:true})],
  ['HOUR','(\\d{1,2}):(\\d{2})'+END,m=>({h:Number(m[1]),m:Number(m[2]),zero:/^0/.test(m[1]),colon:true})],
  ['HOUR','(\\d{1,2})\\s?g\\s*(?:(rưỡi)|kém\\s*(\\d{1,2}))'+END,m=>m[2]?{h:Number(m[1]),m:30,colon:true}:{h:(Number(m[1])+23)%24,m:60-Number(m[3])}],
  ['HOUR','(\\d{1,2})g(\\d{2})?'+END,(m,c)=>{
    // "g" là giờ ở miền Nam, cũng là gam. Đứng sau động từ cân đong hoặc trước tên một thứ để cân thì là gam.
    const n=Number(m[1]),timed=/^\s*(?:sáng|trưa|chiều|tối|đêm|sang|trua|chieu|toi|dem|ngày|ngay|mai|nay|thứ|thu)(?!\p{L})/iu.test(c.rest);
    const cue=/(?:nay|mai|mơi|mốt|sáng|trưa|chiều|tối|đêm|lúc|hồi|vào|luc|vao)\s*$/iu.test(c.before);
    if(!m[2]&&/^\s+\p{L}/u.test(c.rest)&&!timed&&(/(?:mua|cân|thêm|pha|bán|đong|lấy|uống|ăn|can|them|ban|dong|lay|uong|an)\s+$/iu.test(c.before)||!cue&&GOODS[Number(c.plain)].test(c.rest)))return null;
    if(m[2])return {h:n,m:Number(m[2]),zero:/^0/.test(m[1]),colon:true};
    return n<=23&&(n>=5||/^\s*(?:-|–|đến|tới|den|toi)\s*\d{1,2}(?:g|h|:)/iu.test(c.rest)||cue)?{h:n,m:0,zero:/^0/.test(m[1]),colon:false}:null;
  }],
  ['HOUR','(\\d{1,2})\\s+rưỡi'+END,m=>({h:Number(m[1]),m:30,colon:true})],
  ['HOUR','(\\d{1,2})(?=\\s*(?:-|–|→|đến|tới)\\s*\\d{1,2}\\s*(?:h|giờ|:|g))',m=>({h:Number(m[1]),m:0,zero:/^0/.test(m[1]),plain:true,bare:true})],
  ['PART','buổi\\s+'+P+'(?:\\s+sớm)?'+END,(m,c)=>({part:c.word(m[1]),sure:true})],
  ['PART',P+'(?:\\s+sớm)?'+END,(m,c)=>/^\p{Lu}/u.test(m[0])&&/(?:chị|anh|cô|em|bạn|bà|bé|cháu|chú|dì|bác|thầy)\s+$/iu.test(c.before)||/^\p{Lu}/u.test(m[0])&&/[\p{L},]\s+\p{Lu}\p{L}*\s+$/u.test(c.before)?null:{part:c.word(m[1])}],
  // Từ nối quyết định vai trò của cụm đứng sau.
  ['DUE','(?:(?:phải\\s+)?(?:xong|hoàn thành)\\s+)?(?:trước(?:\\s+khi(?=\\s+\\d)|\\s+khi(?=\\s+hết tháng)|\\s+khi\\s+hết(?=\\s+(?:ngày|hôm|thứ|tuần|mai|\\d)))?|trc|hết hạn|(?:cho|để)\\s+kịp|kịp(?=\\s+(?:lúc\\s+)?\\d)|(?:không|đừng|ko)\\s+(?:được\\s+)?(?:để\\s+)?(?:trễ quá|muộn quá|quá|trễ hơn|muộn hơn)|(?:cùng|chậm|muộn|trễ)\\s+lắm|hạn chót|hạn cuối(?!\\s*(?:tháng|tuần))|hạn(?:\\s+(?:nộp|gửi|trả|đóng|đăng ký|thanh toán)(?=\\s+(?:là\\s+)?(?:\\d|'+WD+'|mai|ngày|hôm|cuối|trước)))?|deadline|chậm nhất|muộn nhất|trễ nhất)(?:\\s+(?:là|lúc|vào|ngày(?!\\s*(?:mai|kia|mốt|\\d))))?\\s*:?'+'(?![\\p{L}\\p{N}])',m=>({exclusive:/trước|truoc|trc/iu.test(m[0])})],
  // "dl" còn là du lịch, đại lý: chỉ là hạn khi đứng đầu câu hoặc đứng ngay trước một mốc.
  ['DUE','(?:dl|ddl)'+END+':?',(m,c)=>/^\s*$/u.test(c.before)&&/\d/u.test(c.rest)||/^\s*(?:\d{1,2}\s*(?:h|g|:|\/|giờ)|(?:thứ|thu|t)\s*\d|cn|mai|hnay|hôm nay|hom nay|ngày|ngay)/iu.test(c.rest)?{exclusive:false,head:true}:null],
  ['DUE','(?:nội\\s+)?trong(?:\\s+vòng)?(?=\\s+(?:hôm nay|ngày mai|\\d{1,2}\\s+ngày\\s+(?:nữa|tới))'+END+')',()=>({exclusive:false})],
  ['DUE','trong(?:\\s+vòng)?(?=\\s+(?:'+N+'|nửa)\\s*(?:phút|p|tiếng|giờ|h)\\s+nữa'+END+')',()=>({exclusive:false,within:true})],
  ['DUE','còn(?=\\s+\\d{1,2}\\s+(?:ngày|tuần)\\s+nữa'+END+')',()=>({exclusive:false})],
  // "Vì 17h khóa cổng", "16h là chốt sổ": nói hậu quả thay cho chữ hạn.
  ['DUE','là\\s+(?:hết hạn|hạn chót|hạn cuối|hạn|deadline)'+END,()=>({exclusive:false,back:true})],
  ['SHUT','(?:(?:là|sẽ|thì|bị)\\s+)*(?:khóa cổng|khóa sổ|chốt sổ|chốt đơn|đóng cổng|đóng cửa|đóng sổ|đóng đơn|đóng hệ thống|khóa hệ thống|hết hạn nộp|hết giờ|hết nhận|ngừng nhận|ngưng nhận|(?:không|ko|hông|hổng)\\s+(?:còn\\s+)?nhận(?:\\s+nữa)?)(?=\\s*(?:$|[,.;!]|(?:nộp|đăng ký|nhận)'+END+'))',(m,c)=>({told:/^(?:là|la|thì|thi)\s/iu.test(m[0])})],
  ['UNTIL','(?:cho\\s+)?(?:đến|tới)(?:\\s+hết(?!\\s+tháng))?'+END],
  ['AFTER','sau'+END]
];
// Những thứ người ta cân bằng gam.
const GOODS=[false,true].map(plain=>{
  const source='(?:đường|muối|bột|men|thịt|cá|tôm|bơ|gạo|cà phê|trà|chè|vàng|bạc|sữa|phô mai|ớt|tiêu|tỏi|hành|gừng|rau|đậu|hạt|yến|nấm|mật|kem|socola|ca cao|protein|whey|thuốc|gelatin|sâm|nghệ|quế|mì|bánh|nho|chanh|dừa|đạm|chất)';
  return new RegExp('^\\s+'+(plain?fold(source):source)+END,'iu');
});
const compiled=[false,true].map(plain=>LEX.map(([type,source,make])=>[type,new RegExp(plain?fold(source):source,'iuy'),make]));
// Không dấu thì "do", "mat", "chung", "tam", "co", "buoi" thường là chữ của tên việc (đồ, mặt, chung, tắm, có, bưởi): để lại.
const STRIP=['(?:'+FILL.slice(3,-1)+'|(?<!(?:thu|phục|khứ|truy)\\s)hồi)','(?:vao luc|vao khoang|trong vong|trong khoang|keo dai|khoang|luc|vao|tu|trong|suot)'];
const FILLER=STRIP.map(source=>new RegExp('(?:^|(?<=[^\\p{L}\\p{N}]))(?:'+source+'\\s+)+$','iu'));
// Ngày nằm trong tên một sự kiện: "hội thảo 10/1", "chuyến công tác 22/12".
const EVENT=[false,true].map(plain=>{
  const source='(?:hội thảo|hội nghị|hội chợ|đại hội|triển lãm|lễ|tiệc|sự kiện|buổi|chuyến|chương trình|cuộc|đám|giải|kỳ|đợt|trận|khóa|họp báo|workshop|webinar)';
  return new RegExp('(?<![\\p{L}\\p{N}])'+(plain?fold(source):source)+'(?:\\s+\\p{L}+){0,4}\\s+$','iu');
});
// Việc mà mốc giờ thường là hạn phải xong, không phải lúc bắt đầu.
const DELIVER=[false,true].map(plain=>{
  const source='(?:nộp|gửi|thanh toán|chuyển khoản|chuyển tiền|đóng (?:tiền|phí|học phí|bảo hiểm|thuế)|trả (?:tiền|nợ|lương|sách|hàng|xe)|hoàn thành|hoàn tất|hoàn thiện|xong|chốt|bàn giao|submit)';
  return new RegExp('(?<![\\p{L}\\p{N}])'+(plain?fold(source):source)+END,'iu');
});
const MEETING=[false,true].map(plain=>{
  const source='(?:họp|gặp|hẹn|khám|đón|phỏng vấn|đưa|ăn|cà phê|cafe|bay|tàu|chuyến|giao(?!\\s+(?:diện|tiếp|thông|trình|thức))|lễ|tiệc|gọi|thi|dậy|thuyết trình|hội thảo|đám cưới|nhổ|tiêm|tái khám|livestream|check ?in)';
  return new RegExp('(?<![\\p{L}\\p{N}])'+(plain?'(?<!(?:do|du|dap|phuong|cong|bao|hoc|be|cau)\\s)'+fold(source):source)+END,'iu');
});
// "từ 1/1", "kể từ mai", "bắt đầu thứ hai": ngày đứng sau là ngày bắt đầu, dù cạnh nó có giờ hạn hay không.
const SINCE=[false,true].map(plain=>{
  const source='(?:bắt đầu(?:\\s+(?:kể\\s+|tính\\s+)?từ)?|(?:kể\\s+|tính\\s+)?từ)';
  return new RegExp('(?:^|(?<=[^\\p{L}\\p{N}]))'+(plain?fold(source):source)+'\\s+$','iu');
});
const KNOWN=[...Object.keys(PARTS),...Object.keys(WORDS),'tư','này','ngày','tuần','tới'];

function context(text,now,plain){
  const day=today(now),monday=shiftDay(day,-((now.getDay()+6)%7));
  const word=value=>{const v=low(value);if(v==='khuya')return 'đêm';return plain?KNOWN.find(w=>fold(w)===v)??v:v;};
  const num=value=>/^\d/.test(value)?Number(value):WORDS[word(value)];
  const oneDay=value=>{
    const v=low(value).replace(/\s+/gu,' ');
    if(/^(?:cn|chủ nhật|chu nhat)$/u.test(v))return 0;
    return WEEK[word(v.replace(/^(?:thứ|thu|t(?=\s*\d))\s*/u,''))];
  };
  const every=n=>n>=1&&n<=MAX_REPEAT?{period:'interval',every:n}:null;
  return {now,day,monday,word,num,every,plain,wrong:'',
    moment(){const at=Math.floor(clockOf(now.getHours(),now.getMinutes())/5)*5;return {h:Math.floor(at/60),m:at%60,zero:true,live:true};},
    date(d,m,y){
      const make=year=>String(year).padStart(4,'0')+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
      let value=make(y??now.getFullYear());
      const passed=!y&&validDay(value)&&value<day?value:'';
      if(!y&&(!validDay(value)||value<day))value=make(now.getFullYear()+1);
      if(validDay(value))return {day:value,...(passed?{passed}:{})};
      // 31/02 là gõ nhầm ngày; 24/7 hay 50/60 thì không phải ngày.
      if(y||Number(d)<=31&&Number(m)<=12)this.wrong||=Number(d)+'/'+Number(m)+(y?'/'+y:'');
      return null;
    },
    dayOfMonth(n){
      if(n<1||n>31)return null;
      for(let i=0;i<62;i++)if(Number(shiftDay(day,i).slice(8))===n)return {day:shiftDay(day,i)};
      return null;
    },
    monthEdge(months,date){return today(new Date(now.getFullYear(),now.getMonth()+months,date,12));},
    weekday(name,suffix){
      const target=oneDay(name),s=suffix&&word(low(suffix).replace(/^(?:tuần|tuan)\s+/u,'').replace(/^ni$/u,plain?'nay':'này'));
      const inWeek=shiftDay(monday,(target+6)%7),ahead=(target-now.getDay()+7)%7;
      // "Thứ 5 tuần tới" có người hiểu là thứ 5 sắp tới.
      if(suffix&&/^(?:tuần|tuan)/iu.test(suffix)&&s!=='này')return {day:shiftDay(inWeek,7),...(/^(?:tới|toi)$/u.test(s)&&inWeek>day?{sooner:inWeek}:{})};
      if(s==='này')return {day:inWeek>=day||/^(?:tuần|tuan)/iu.test(suffix)?inWeek:shiftDay(inWeek,7)};
      return {day:shiftDay(day,ahead||7),same:ahead===0,weekly:true};
    },
    days(list){
      const range=/^(.+?)\s*(?:-|–|đến|den)\s*(.+)$/iu.exec(list);
      const names=list.match(new RegExp(plain?'(?:thu\\s*)?(?:hai|ba|tu|nam|sau|bay)|t?[2-7]|chu nhat|cn':'(?:thứ\\s*)?(?:hai|ba|tư|năm|sáu|bảy)|t?[2-7]|chủ nhật|cn','giu'))??[];
      const values=names.map(oneDay).filter(v=>v!==undefined);
      if(range&&values.length===2){
        const out=[];
        for(let v=values[0];;v=(v+1)%7){out.push(v);if(v===values[1]||out.length>6)break;}
        return out.sort((a,b)=>a-b);
      }
      return [...new Set(values)].sort((a,b)=>a-b);
    },
    isName(m){
      const prev=text.slice(0,m.index);
      if(/\S\s*$/u.test(prev)&&/^(?:Ngày|Ngay)\s+Mai/u.test(m[0]))return true;
      if(/^(?:ngày|ngay|sớm|som)/iu.test(m[0]))return false;
      if(/(?:^|[^\p{L}])(?:chị|anh|cô|em|bạn|bà|bé|con|cháu|chú|dì|chi|co|ban|ba|be|chau|di)\s+$/iu.test(prev))return true;
      return m[0][0]==='M'&&/[\p{L}\p{N}]\s*$/u.test(prev)&&!/(?:sáng|trưa|chiều|tối|đêm)\s+$/iu.test(prev);
    }};
}
function scan(text,now,plain){
  const c=context(text,now,plain),tokens=[];
  for(let i=0;i<text.length;){
    const fresh=i===0||!/[\p{L}\p{N}]/u.test(text[i-1]);
    let best=null;
    if(fresh&&/[\p{L}\p{N}]/u.test(text[i]))for(const [type,re,make] of compiled[Number(plain)]){
      re.lastIndex=i;
      const m=re.exec(text);
      // Cụm dài nhất thắng; bằng nhau thì cụm khai báo trước thắng.
      if(!m||best&&m[0].length<=best.length)continue;
      c.before=text.slice(0,i);c.rest=text.slice(i+m[0].length);
      const data=make?make(m,c):{};
      if(data)best={type,start:i,length:m[0].length,...data};
    }
    if(best){tokens.push({...best,end:i+best.length});i+=best.length;}
    else i++;
  }
  return {c,tokens:tokens.filter(t=>t.type!=='LIT')};
}

// ---- Bước 2: ghép nghĩa ----
const toHour=(h,part)=>{
  if(!part||h>12)return h;
  if(part==='sáng')return h===12?0:h;
  if(part==='trưa')return h<=3?h+12:h;
  if(part==='đêm')return h===12?0:h<=4?h:h+12;
  return h<12?h+12:h;
};
const valid=t=>t.h>=0&&t.h<=24&&t.m>=0&&t.m<=59&&(t.h<24||!t.m);

const cap=text=>text?text[0].toLocaleUpperCase('vi')+text.slice(1):'';
const daysApart=(a,b)=>Math.round((dayDate(b)-dayDate(a))/864e5);
export function parseLine(source,now=new Date()){
  let text=String(source??'').normalize('NFC').replace(/[\u0000-\u0020\u007f]+/g,' ').replace(/\s+/g,' ').trim(),literal='';
  // Chữ trong ngoặc kép giữ nguyên văn, không đọc gì.
  text=text.replace(/["“”]([^"“”]+)["“”]/u,(_,inside)=>{literal=inside.trim();return '\u0001';});
  const out={title:'',day:today(now),at:null,minutes:0,from:null,part:null,due:'',by:null,period:'once',weekdays:[],repeatEvery:1,start:'',
    priority:'Vừa',alt:null,dayGuess:true,doubt:[]};
  if(/(?:^!|!{1,3}$)/u.test(text)){out.priority='Cao';text=text.replace(/^!+\s*|\s*!+$/gu,'');}
  text=text.replace(/\s*\((?:gấp|quan trọng|khẩn)\)|\s*[,.]\s*(?:gấp|quan trọng|khẩn)$|(?<=[\d\p{L}])(?<!(?:^|\s)(?:ghế|bàn|giường|nệm|đệm|xe|đạp|dao|thang|cửa|quạt|ô|dù|giấy|hình|hạc|chăn|màn|khăn|áo|quần|đồ|nếp|cách|tập|học))\s+gấp$|(?<=[\d\p{L}])(?<!(?:tình trạng|trường hợp|việc|số|phòng))\s+khẩn cấp$|\s*(?<![\p{L}])ưu tiên cao(?![\p{L}])/giu,()=>{out.priority='Cao';return '';});
  // Người gõ không dấu vẫn đọc được; câu có dấu thì đòi đúng dấu để "Mài dao" không thành "mai".
  const plain=!/[^\u0000-\u007f]/.test(text),P0=Number(plain);
  const {c,tokens}=scan(text,now,plain);
  const minuteNow=clockOf(now.getHours(),now.getMinutes()),day=c.day;
  const between=(a,b)=>text.slice(a.end,b.start);
  const filler=new RegExp('^[\\s,;()–-]*(?:'+(plain?fold(FILL):FILL)+'\\s+)*$','iu');
  const near=(a,b)=>a&&b&&filler.test(between(a,b));
  const used=new Set(),use=(...list)=>{for(const t of list)if(t)used.add(t);};
  const meeting=MEETING[P0].test(text);

  // Chữ số nằm trong địa chỉ: đứng yên trong tên, chỉ mời đổi.
  const held=tokens.find(t=>t.held);
  // Một câu có hai ngày: "cho 3 ngày tới", "cuối tuần" chỉ là bối cảnh khi ngày kia nói rõ hơn. Bối cảnh ở lại trong tên việc.
  const isContext=(t,all)=>t.type==='DATE'&&all.some(x=>x!==t&&x.type==='DATE'&&!about(x)&&(about(t)||t.vague&&!x.vague&&!bound(x,all)&&x.day>=t.day&&x.day<shiftDay(t.day,t.vague)));
  const about=t=>/(?:^|\s)(?:cho|về|của|dịp|ve|cua|dip)\s+$/iu.test(text.slice(0,t.start));
  // Ngày thuộc về một chữ hạn không làm cho ngày làm thành bối cảnh.
  const bound=(x,all)=>{for(let i=all.indexOf(x);i>0&&near(all[i-1],all[i]);i--)if(all[i-1].type==='DUE')return true;return false;};
  // 1/2 chỉ là ngày khi có dấu hiệu ngày; "mai sang nhà" không dấu không phải buổi sáng.
  let list=tokens.filter(t=>!t.held);
  // Gõ không dấu: "hop 14h toi 16h" là tới, không phải tối.
  if(plain)list=list.map((t,i)=>t.type==='PART'&&t.part==='tối'&&list[i-1]?.type==='HOUR'&&near(list[i-1],t)&&list[i+1]?.type==='HOUR'&&near(t,list[i+1])?{...t,type:'UNTIL'}:t);
  // "Đang họp tới 16h": đã bắt đầu rồi, 16:00 là lúc tan chứ không phải hạn.
  const under=!plain&&/^đang\s+(?=\p{L})/iu.exec(text),stop=list.findIndex(t=>t.type==='UNTIL');
  // "Đang chở khách, 3 rưỡi mới xong".
  const done=/^\s*(?:(?:là|thì|mới)\s+)*(?:xong|tan|về)(?!\p{L})/iu,clocks=list.filter(t=>t.type==='HOUR');
  if(under&&stop<0&&clocks.length===1&&done.test(text.slice(clocks[0].end))){
    const [t]=clocks,tail=done.exec(text.slice(t.end))[0].length;
    list.splice(list.indexOf(t),1,{type:'UNTIL',start:t.start,end:t.start,length:0},{...t,end:t.end+tail,length:t.length+tail});
    list.unshift({type:'HOUR',...c.moment(),start:0,end:under[0].length,length:under[0].length});
  }
  if(under&&stop>=0&&list[stop+1]?.type==='HOUR'&&!list.slice(0,stop).some(t=>['HOUR','REP','DATE'].includes(t.type)))
    list.unshift({type:'HOUR',...c.moment(),start:0,end:under[0].length,length:under[0].length});
  // Ngày gắn với một sự kiện nhường cho ngày đứng cùng giờ, hoặc ngày khép câu khi chính nó không có giờ.
  {
    const beside=(t,types)=>{
      const i=list.indexOf(t);
      let j=i;
      while(j>0&&near(list[j-1],list[j])&&list[j-1].type!=='DATE'){j--;if(types.includes(list[j].type))return true;}
      j=i;
      while(j<list.length-1&&near(list[j],list[j+1])&&list[j+1].type!=='DATE'){j++;if(types.includes(list[j].type))return true;}
      return false;
    };
    const clocked=t=>beside(t,['HOUR','PART','HM']);
    const yields=t=>t.type==='DATE'&&list.some(x=>x!==t&&x.type==='DATE'&&!x.weak&&(
      t.weak?clocked(x):/^\d/u.test(text.slice(t.start,t.end))&&EVENT[P0].test(text.slice(0,t.start))&&!EVENT[P0].test(text.slice(0,x.start).slice(t.end))&&
        (x.start>t.end&&clocked(x)||!clocked(t)&&(beside(x,['DUE'])||!text.slice(x.end).trim()))));
    list=list.filter(t=>!yields(t));
  }
  list=list.filter((t,i,tokens)=>!t.fraction||!text.slice(0,t.start).trim()||i>0&&near(tokens[i-1],t)&&tokens[i-1].type!=='LEN'||!text.slice(t.end).trim()||near(t,tokens[i+1])&&tokens[i+1]);
  list=list.filter((t,i)=>{
    if(t.type!=='PART'||t.sure)return true;
    const a=list[i-1],b=list[i+1],by=x=>x&&['DATE','HOUR','DUE','AFTER','REP'].includes(x.type);
    if(plain)return near(t,b)&&by(b)||near(a,t)&&a.type==='HOUR'||a&&near(a,t)&&['DUE','AFTER'].includes(a.type);
    return near(t,b)&&by(b)||near(a,t)&&by(a)||near(t,b)&&b.type==='LEN'||!text.slice(0,t.start).trim()||!text.slice(t.end).trim();
  });
  const opening=list.find(t=>t.here);
  list=list.filter((t,i,all)=>!(t.here&&t.start>0)&&!isContext(t,all));
  // Gõ không dấu, "hop dong moi t5" có thể là "mới" hoặc "mỗi". Có hạn chót đi kèm thì là "mới"; còn lại hiểu là "mỗi" và mời đổi.
  const newer=list.find(t=>t.newish&&t.start>0),asNew=t=>({...c.weekday(text.slice(t.start+t.newish,t.end)),type:'DATE',start:t.start+t.newish,end:t.end,length:t.length-t.newish});
  if(newer&&list.some(t=>t.type==='DUE'))list=list.map(t=>t===newer?asNew(t):t);
  // "9h 30p" là hẹn chín giờ, làm 30 phút; "9h30p" là 9:30; "1h30p" là 90 phút.
  list=list.flatMap((t,i)=>{
    if(t.type!=='HM')return [t];
    const cue=/(?:lúc|vào|từ|trước|sau|luc|vao|tu|truoc)\s+$/iu.test(text.slice(0,t.start)),part=list[i+1]?.type==='PART'&&near(t,list[i+1]);
    const clock=cue||part||t.h>=5||t.zero||t.spaced&&meeting;
    if(!clock||t.m>59&&!t.spaced)return [{...t,type:'LEN',minutes:t.h*60+t.m}];
    if(!t.spaced)return [{...t,type:'HOUR',colon:true}];
    return [{...t,type:'HOUR',m:0,plain:true},{type:'LEN',minutes:t.m,start:t.end,end:t.end,length:0}];
  }).filter(t=>t.type!=='HOUR'||valid(t));

  // "T5 20/5": thứ và ngày đứng cạnh nhau là một ngày; ngày tháng cụ thể thắng.
  list=list.filter((t,i)=>{
    const a=t.type==='DATE'&&list[i-1];
    if(!a||a.type!=='DATE'||a.gone||!near(a,t))return true;
    const spoken=x=>/^(?:t|cn|chủ|chu)/iu.test(text.slice(x.start,x.end));
    const written=x=>/^(?:ngày\s+)?\d/iu.test(text.slice(x.start,x.end));
    if(!(spoken(a)&&written(t)||written(a)&&spoken(t)))return true;
    const [keep,drop]=spoken(a)?[t,a]:[a,t];
    if(dayDate(keep.day).getDay()!==dayDate(drop.day).getDay())return true; // "T5 21/5" mà 21/5 là thứ sáu: để người chơi thấy, không tự chọn
    keep.start=Math.min(a.start,t.start);keep.end=Math.max(a.end,t.end);keep.length=keep.end-keep.start;keep.same=false;drop.gone=true;
    return true;
  }).filter(t=>!t.gone);

  // Buổi đứng sát giờ nào thì thuộc về giờ ấy.
  list.forEach((t,i)=>{
    if(t.type!=='PART')return;
    const a=list[i-1],b=list[i+1];
    const fits=x=>!(t.part==='tối'&&x.h<5&&!x.zero&&!x.colon); // không ai hẹn "1h30 tối"
    if(near(a,t)&&a.type==='HOUR'&&!a.part&&fits(a)){a.part=t.part;a.partToken=t;t.owner=a;}
    else if(near(t,b)&&b.type==='HOUR'&&!b.part&&fits(b)&&!(near(a,t)&&a.type==='DATE'&&b.h>12)){b.part=t.part;b.partToken=t;t.owner=b;}
  });
  const after=(t,skip=()=>false)=>{let i=list.indexOf(t)+1;while(list[i]&&skip(list[i]))i++;return list[i];};
  const owned=t=>t.type==='PART'&&t.owner;

  // Khoảng giờ: "9h-11h", "từ 14h đến 15h30".
  let range=null;
  list.forEach(a=>{
    if(range||a.type!=='HOUR')return;
    let b=after(a,owned),gap=b&&text.slice(a.partToken?.start>a.start?a.partToken.end:a.end,b.start);
    let until=null;
    if(b?.type==='UNTIL'){until=b;b=after(b,owned);gap='-';}
    if(b?.type==='HOUR'&&/^\s*(?:-|–|→)\s*$/u.test(gap)&&(!until||near(until,b)))range={a,b,until};
  });
  list=list.filter(t=>!t.bare||range?.a===t);

  // Hạn: từ nối mở ra một nhóm; trong nhóm, giờ và ngày đứng trước hay sau nhau đều được.
  let due=null,close=null;
  const opens=t=>t.type==='DUE'||t.type==='UNTIL'&&t!==range?.until;
  const since=t=>t.type==='DATE'&&SINCE[P0].test(text.slice(0,t.start));
  // Việc lặp có tới ba mốc riêng: ngày bắt đầu, ngày kết thúc và giờ hạn của mỗi buổi. Giờ hạn không bao giờ kéo theo
  // một ngày đứng cạnh nó; chỉ "đến 31/1" hoặc "hạn 31/1" mới là ngày kết thúc.
  const repeats=list.some(t=>t.type==='REP');
  if(repeats)for(const t of list){
    const next=after(t);
    if(close||!opens(t)||next?.type!=='DATE'||!near(t,next)||since(next))continue;
    close={key:t,date:next};
    const before=list[list.indexOf(t)-1];
    if(before?.type==='DUE'&&near(before,t))close.also=before;
    const hour=after(next);
    if(t.type==='DUE'&&hour?.type==='HOUR'&&near(next,hour)&&hour!==range?.a)due={key:t,hour};
  }
  for(const t of list){
    if(due||!opens(t)||[close?.key,close?.also].includes(t))continue;
    const group={key:t};
    let prev=t;
    // "5/1 là hạn cuối": mốc đứng trước chữ hạn.
    if(t.back)for(let i=list.indexOf(t)-1;i>=0&&near(list[i],prev);prev=list[i--]){
      const x=list[i];
      if(x.type==='HOUR'&&!group.hour)group.hour=x;
      else if(x.type==='DATE'&&!group.date&&!repeats)group.date=x;
      else if(x.type!=='PART')break;
      else if(!x.owner)group.part=x;
    }
    else for(let i=list.indexOf(t)+1;i<list.length;i++){
      const x=list[i];
      // "còn 3 ngày nữa là hết hạn"
      if(x.back&&near(prev,x)){group.tail=x;break;}
      if(!near(prev,x))break;
      if(x.type==='HOUR'&&!group.hour&&x!==range?.a&&x!==range?.b)group.hour=x;
      else if(x.type==='DATE'&&!group.date&&!since(x)&&(!repeats||t.type==='UNTIL'&&!close))group.date=x;
      else if(x.type==='PART'&&(x.owner===group.hour&&x.owner||!group.part&&!x.owner)){if(!x.owner)group.part=x;}
      else break;
      prev=x;
    }
    // "đến hết thứ sáu" sau chữ "hạn" vẫn là một hạn; ngày đứng sát ngay trước cũng thuộc về hạn ấy.
    const before=list[list.indexOf(t)-1];
    if(before?.type==='DUE'&&near(before,t))group.also=before;
    if(t.type==='DUE'&&group.hour&&!group.date&&!repeats&&before?.type==='DATE'&&!since(before)&&near(before,t))group.date=before;
    if(group.hour||group.date||t.type==='DUE'&&group.part)due=group;
  }
  // "Deadline báo cáo 17h thứ sáu": chữ đứng đầu câu trùm lên giờ và ngày ở cuối câu.
  const headline=!due&&!range&&list.find(t=>t.type==='DUE'&&(t.head||/^(?:deadline|hạn chót|hạn cuối|han chot|han cuoi)/iu.test(text.slice(t.start,t.end))));
  if(headline){
    const hour=list.find(t=>t.type==='HOUR'),date=repeats?undefined:list.find(t=>t.type==='DATE'&&!since(t));
    if(hour||date)due={key:headline,hour,date};
  }
  // "…, 16h đóng cửa", "vì 17h thứ 6 khóa cổng", "đến 15h thứ 5 là chốt sổ".
  const shut=list.find(t=>t.type==='SHUT');
  if(shut&&!repeats){
    const run=[];
    for(let i=list.indexOf(shut)-1,next=shut;i>=0&&near(list[i],next)&&['HOUR','DATE','PART'].includes(list[i].type);next=list[i--])run.unshift(list[i]);
    const lead=run.length?/(?:^|[\s,;])(?:vì|do|kẻo|tại|vi|keo)\s+$|[,;(–-]\s*$/iu.exec(text.slice(0,run[0].start)):null;
    if(due&&(due.hour&&run.includes(due.hour)||due.date&&run.includes(due.date)))due.shut=shut;
    else if(!due&&!range&&(lead||shut.told)&&run.some(t=>t.type!=='PART')&&(text.slice(0,run[0].start).replace(/[\s,;]/gu,'')||shut.told&&text.slice(shut.end).trim())){
      const word=lead&&/\p{L}+/u.exec(lead[0]),at=word&&lead.index+lead[0].indexOf(word[0]);
      due={key:{type:'DUE',start:word?at:run[0].start,end:word?at+word[0].length:run[0].start,length:word?word[0].length:0},shut,
        hour:run.find(t=>t.type==='HOUR'),date:run.find(t=>t.type==='DATE'),part:run.find(t=>t.type==='PART'&&!t.owner)};
    }
  }
  const week=list.find(t=>t.type==='WEEK');
  if(close&&due?.date){close=null;}
  const inDue=t=>close&&[close.key,close.also,close.date].includes(t)||due&&[due.key,due.also,due.hour,due.date,due.part,due.shut,due.tail].includes(t)||t.owner&&t.owner===due?.hour;
  const free=list.filter(t=>!inDue(t));
  const of=type=>free.filter(t=>t.type===type);

  // Lịch lặp.
  const reps=of('REP'),glue=reps.find(t=>t.glue);
  // "Mỗi ngày từ thứ hai đến thứ sáu", "mỗi sáng T2, T4": các thứ được kể tên nói rõ hơn "mỗi ngày".
  const every=reps.find(t=>t.period==='daily'),named=every&&reps.find(t=>t.period==='weekdays'&&t.days),rep=named??reps.find(t=>t.period);
  if(named)use(every);
  let part=null,partToken=null;
  const dates=of('DATE').filter(t=>!t.owner);
  if(rep){
    out.period=rep.period;use(rep);
    if(rep.period==='interval')out.repeatEvery=rep.every;
    if(rep.period==='weekdays'&&!rep.days&&(dates[0]||close)){
      // "Mỗi tuần, thứ sáu, từ 1/1": thứ nào không mang chữ "từ" là buổi trong tuần. Chỉ có "từ thứ hai" thì nó là cả hai.
      const told=dates.find(t=>!since(t))??(close?.date.weekly&&close.key.type==='DUE'?close.date:null)??dates[0];
      if(!told)out.weekdays=[now.getDay()];
      else{
        out.weekdays=[dayDate(told.day).getDay()];
        if(told===close?.date){use(close.key,close.also,told);close=null;}
        else if(!since(told)){use(told);dates.splice(dates.indexOf(told),1);}
      }
    }
    else if(rep.period==='weekdays')out.weekdays=rep.days??[now.getDay()];
    part=rep.part??(named?every.part:null)??null;
  }
  if(glue){
    part=glue.part;use(glue);
    const d=dates.find(t=>near(glue,t)&&!since(t));
    if(!rep&&d){out.period='weekdays';out.weekdays=[dayDate(d.day).getDay()];use(d);dates.splice(dates.indexOf(d),1);}
  }
  const recurs=out.period!=='once';
  const loose=of('PART').find(t=>!t.owner);
  if(loose&&!part){part=loose.part;partToken=loose;use(loose);}
  else if(!part)part=due?.part?.part??null;

  // Ngày làm.
  const said=dates.find(since)??dates[0],begun=Boolean(said&&since(said));
  // Gõ vào thứ hai "Dọn kho thứ 2 hạn thứ 6": thứ hai tới đã quá hạn, vậy là nói hôm nay.
  if(said?.same&&!recurs&&due?.date&&said.day>due.date.day&&day<=due.date.day){said.day=day;said.same=false;}
  // "Đặt bàn trước 18h thứ 4 cho buổi hẹn 31/12": ngày nằm sau hạn không thể là ngày làm, để nguyên trong tên.
  // Kể thêm sau hạn thì đó là bối cảnh; đứng chỗ khác ("Dọn kho thứ 2 hạn thứ 6") thì là hai ngày lệch nhau, phải báo.
  const beyond=said&&!recurs&&due?.date&&said.day>due.date.day&&!list.some(t=>['HOUR','PART'].includes(t.type)&&!inDue(t)&&(near(t,said)||near(said,t)));
  const aside=beyond&&said.start>due.date.end&&!near(due.date,said);
  // "Đặt vé cho thứ 7": thứ 7 vừa có thể là ngày làm, vừa là ngày dùng vé. Giữ chữ trong tên và mời đổi.
  const meant=said&&!beyond&&!recurs&&/(?:^|\s)cho\s+$/iu.test(text.slice(0,said.start));
  // "Đối chiếu hóa đơn 22/12" ghi ngày 28/12: ngày vừa qua là một phần của tên, không phải hẹn sang năm.
  const past=said&&!recurs&&said.passed&&daysApart(said.passed,day)<=62&&!list.some(t=>['HOUR','PART'].includes(t.type)&&(near(t,said)||near(said,t)));
  if(past)out.alt={set:{day:said.day},text:'Đổi thành làm ngày '+dateText(said.day)};
  else if(said&&!beyond){
    if(!meant)use(said);
    out.dayGuess=false;
    if(recurs){
      // "Từ 20/12" gõ ngày 27/12 là lịch đã chạy từ tuần trước, không phải chờ thêm một năm.
      const past=begun&&said.passed&&dayDate(said.passed)>dayDate(shiftDay(day,-183))?said.passed:'';
      out.start=past||(begun||said.day>day?said.day:'');
      if(said.same)out.alt={set:{start:day},text:'Đổi thành bắt đầu hôm nay'};
      else if(!begun&&out.start>day&&due?.hour&&(near(due.hour,said)||near(said,due.key)))out.alt={set:{start:'',due:out.start},text:'Đổi thành làm đến hết '+dayName(out.start,now).toLocaleLowerCase('vi')};
    }
    else{
      out.day=said.day;
      if(said.here)out.alt={set:{day:shiftDay(day,7)},text:'Đổi thành thứ hai tuần sau'};
      else if(said.same||meant&&said.day>day)out.alt={set:{day},text:meant?'Đổi thành làm từ hôm nay':'Đổi thành hôm nay'};
    }
  }
  // Giờ hẹn, khoảng giờ, thời lượng.
  // "trong vòng 2 tiếng nữa" là hạn, "2 tiếng nữa" là lúc bắt đầu.
  const closing=due||recurs?null:list.find((t,i)=>t.within&&list[i+1]?.type==='REL');
  const relative=of('REL')[0];
  if(relative){
    // Cộng thời gian trôi thật rồi mới đọc ngày giờ địa phương: qua nửa đêm, cuối năm hay đổi giờ mùa hè đều đúng.
    const lands=minuteNow+relative.after,target=new Date(now.getTime()+(relative.after+(5-lands%5)%5)*60000);
    const reach=clockOf(target.getHours(),target.getMinutes());use(relative);
    if(closing){out.due=today(target);out.by=reach;use(closing);}
    else out.from=reach;
    if(!closing&&!recurs&&!said&&today(target)!==day){out.day=today(target);out.dayGuess=false;}
  }
  const cued=t=>/(?:lúc|vào|hẹn|từ|luc|vao|hen|tu)\s+$/iu.test(text.slice(0,t.start));
  const within=t=>/(?:trong|suốt|mất|suot|mat|kéo dài)\s+$/iu.test(text.slice(0,t.start));
  const guessPm=t=>!t.zero&&!t.colon&&t.h>=1&&t.h<=6;
  const waking=(plain?/(?:^|\s)day(?=\s|$)/iu:/(?:^|\s)dậy(?=\s|$)/iu).test(text);
  if(range){
    const {a,b}=range;
    let pa=a.part??(b.part&&(a.h<=b.h||a.h===12)?b.part:null)??(!b.part?part:null),pb=b.part??(a.h>12||b.h===12?null:!a.part||a.part===part?part:a.part!=='sáng'?a.part:null);
    let x=toHour(a.h,pa),y=toHour(b.h,pb);
    if(!pa&&!pb&&x>=1&&x<=5&&!a.zero&&x<y&&y<=11){x+=12;y+=12;}
    if(!pb&&y<x&&y+12<=23&&y+12>x)y+=12;
    const start=clockOf(x,a.m);
    let end=clockOf(y,b.m);
    if(end<start&&x>=18&&y<=11)end+=1440; // ca đêm qua nửa đêm
    if(x<24&&end>start){out.at=start;out.minutes=end-start;use(a,b,range.until,a.partToken,b.partToken);}
  }
  const spread=of('SPREAD')[0];
  if(spread&&out.at===null&&!of('HOUR').length){[out.at,out.minutes]=[spread.span[0],spread.span[1]-spread.span[0]];use(spread);}
  const len=of('LEN')[0];
  if(len&&!out.minutes&&len.minutes>=1&&len.minutes<=1440){out.minutes=len.minutes;use(len);}
  const hours=of('HOUR').filter(t=>t!==range?.a&&t!==range?.b);
  // "sau 15h" là không sớm hơn 15:00.
  const later=of('AFTER').find(t=>{const n=after(t);return n&&near(t,n)&&(n.type==='HOUR'||n.type==='PART'&&n.owner);});
  if(later&&out.at===null){
    let h=after(later);
    if(h.type==='PART')h=h.owner;
    const spoken=h.part??part,hour=toHour(h.h,spoken)+(!spoken&&guessPm(h)?12:0);
    if(hour<24){
      out.from=clockOf(hour,h.m);use(later,h,h.partToken);hours.splice(hours.indexOf(h),1);
      // "Uống thuốc sau 2h": sau hai giờ chiều, hoặc hai tiếng nữa. Mốc trên đồng hồ đã qua thì chỉ còn nghĩa thứ hai.
      if(!spoken&&!recurs&&!said&&guessPm(h)&&h.plain){
        const target=new Date(now.getTime()+(h.h*60+(5-(minuteNow+h.h*60)%5)%5)*60000),soon={from:clockOf(target.getHours(),target.getMinutes()),day:today(target)};
        const clock={from:out.from,day:out.from>minuteNow?day:shiftDay(day,1)};
        const [first,second]=out.from>minuteNow?[clock,soon]:[soon,clock];
        const say=x=>'sau '+clockLabel(x.from)+(x.day===day?'':' '+dayName(x.day,now).toLocaleLowerCase('vi'))+(x===soon?', '+h.h+' tiếng nữa':'');
        Object.assign(out,first);out.alt={set:second,text:'Đổi thành '+say(second)};
      }
    }
  }
  // "Chiều mốt 4h": buổi, ngày rồi giờ đứng liền nhau là một giờ hẹn.
  const chained=t=>{const i=list.indexOf(t),d=list[i-1],b=list[i-2];return d?.type==='DATE'&&near(d,t)&&b?.type==='PART'&&near(b,d)&&['trưa','chiều','đêm'].includes(b.part);};
  const small=t=>t.h>=1&&t.h<=4&&!t.zero&&!t.colon&&!t.part&&!cued(t)&&!chained(t);
  const sure=hours.filter(t=>!small(t)&&!within(t));
  for(const t of hours){
    const length=t.h*60+t.m;
    const asLength=!out.minutes&&(within(t)||small(t)&&(part==='tối'||sure.length>0||out.at!==null||!meeting||due?.hour&&!meeting));
    if(asLength&&length<=1440){
      out.minutes=length;use(t,t.partToken);
      if(small(t)&&!sure.length&&out.at===null)out.alt={set:{at:clockOf(toHour(t.h,part??'chiều'),t.m),minutes:0,part:null},text:'Đổi thành lúc '+clockLabel(clockOf(toHour(t.h,part??'chiều'),t.m))};
      continue;
    }
    if(out.at!==null||out.from!==null&&!relative)continue;
    const spoken=t.part??part??(waking?'sáng':null);
    let hour=toHour(t.h,spoken);
    if(!spoken&&!t.zero&&!t.colon&&t.h>=1&&t.h<=4)hour+=12;
    if(t.part==='đêm'&&t.h===12)hour=24;
    // "Gõ 8h" lúc ba giờ chiều nghĩa là tám giờ tối; gõ "9h" lúc mười giờ đêm nghĩa là sáng mai.
    let shifted=null;
    const gone=!recurs&&!t.live&&(!said||said.here)&&hour<24?minuteNow-clockOf(hour,t.m):0;
    if(gone>0&&(gone>=60||!spoken||waking)){
      if(!spoken&&!waking&&!t.zero&&!t.colon&&hour<=11&&clockOf(hour+12,t.m)>minuteNow)shifted={at:clockOf(hour+12,t.m),day};
      else shifted={at:clockOf(hour,t.m),day:shiftDay(day,1)};
      // "Giao ban đầu tuần 7h" ghi lúc chín giờ thứ hai là chuyện của thứ hai tới.
      if(opening)shifted={at:clockOf(hour,t.m),day:shiftDay(day,7)};
    }
    // Vừa qua chưa tới một giờ thì có thể đang ghi việc đang làm: giữ giờ đã gõ, mời đổi sang lần tới.
    if(shifted&&gone<60){out.alt={set:shifted,text:'Đổi thành '+clockLabel(shifted.at)+(shifted.day===day?'':' '+dayName(shifted.day,now).toLocaleLowerCase('vi'))};out.at=clockOf(hour,t.m);}
    else if(hour===24){out.at=0;if(!recurs)out.day=shiftDay(out.day,1);}
    else if(shifted){
      const plainAt=clockOf(hour,t.m);
      out.at=shifted.at;out.day=shifted.day;
      out.alt=shifted.day===day?{set:{at:plainAt,day:shiftDay(day,1)},text:'Đổi thành '+clockLabel(plainAt)+' ngày mai'}:
        // Gõ "12h" vào buổi tối: trưa mai, hoặc nửa đêm nay.
        t.h===12&&!spoken&&minuteNow>=1080?{set:{at:0,day:shiftDay(day,1)},text:'Đổi thành 00:00 đêm nay'}:{set:{day},text:'Đổi thành hôm nay'};
    }else{
      out.at=clockOf(hour,t.m);
      if(small(t)&&t.plain&&!out.minutes)out.alt={set:{at:null,minutes:length},text:'Đổi thành làm '+spanLabel(length)};
      // "Rà soát bản vẽ 1h chiều nay": lúc một giờ chiều, hoặc làm một giờ trong buổi chiều.
      else if(t.part==='chiều'&&t.h<=3&&t.plain&&!t.zero&&!out.minutes&&!meeting&&!cued(t)&&!out.alt)out.alt={set:{at:null,minutes:length,part:t.part},text:'Đổi thành làm '+spanLabel(length)+' trong buổi '+t.part};
    }
    use(t,t.partToken);
  }
  if(out.at===null&&out.from===null&&part)out.part=part;
  // "Sáng gọi khách" ghi lúc ba giờ chiều là sáng mai.
  if(out.part&&!recurs&&!said&&!due&&PARTS[part][1]!==null&&PARTS[part][1]<=minuteNow)out.day=shiftDay(day,1);

  // Hạn dùng ngày của chính nó, không có thì dùng ngày làm trong câu, không có nữa thì là hôm nay.
  if(due){
    const own=due.date?.day??(recurs?'':said?.day),h=due.hour;
    let target=own??day;
    if(h){
      const spoken=h.part??due.part?.part??(due.date?null:part);
      let hour=toHour(h.h,spoken);
      if(!spoken&&guessPm(h))hour+=12;
      let by=clockOf(hour,h.m);
      if(h.part==='đêm'&&h.h===12||by>=1440)by=1439;
      if(!recurs&&own===undefined&&by<=minuteNow){
        if(!spoken&&hour<=11&&!h.zero&&!h.colon&&by+720>minuteNow)by+=720;
        else target=shiftDay(day,1);
      }
      out.by=by;
    }else if(due.part&&due.key.type==='DUE'){
      out.by=due.key.exclusive?due.part.part==='trưa'?720:PARTS[due.part.part][0]??420:{'sáng':690,'trưa':780,'chiều':1080}[due.part.part]??1439;
      if(!recurs&&own===undefined&&out.by<=minuteNow)target=shiftDay(day,1);
    }
    out.due=recurs?due.date?.day??'':target;
    // Hạn luôn giống nhau dù chữ đứng đâu. Ngày làm thì theo điều đã nói: ngày dính với hạn ("trước 9h thứ hai") là hạn,
    // việc làm được từ hôm nay; ngày đứng riêng ("Thứ hai gửi hồ sơ trước 9h") là ngày làm. Cả hai đều có nút đổi sang nghĩa kia.
    // Việc phải có mặt (đón, khám, họp) thì luôn làm đúng ngày ấy.
    if(!recurs&&h&&(own||meeting)&&target>day&&!(due.date&&said&&!beyond)&&!begun&&!(out.part&&!due.part)&&out.at===null){
      if(meeting)out.day=target;
      else if(!due.date)out.alt={set:{day},text:'Làm được từ hôm nay'};
      else{out.day=day;out.dayGuess=true;out.alt={set:{day:target},text:'Đợi đến '+dayName(target,now).toLocaleLowerCase('vi')+' mới làm'};}
      if(meeting)out.dayGuess=false;
    }
    if(due.key.exclusive&&out.by===null&&due.date&&target>day&&!out.alt){
      const eve=shiftDay(target,-1);
      out.alt={set:{due:eve,day:out.day>eve?eve:out.day},text:'Đổi thành xong trong '+dayName(eve,now).toLocaleLowerCase('vi')};
    }
    use(due.key,due.also,due.hour,due.date,due.part,due.shut,due.tail,due.hour?.partToken);
  }else if(week&&!recurs){out.due=week.day;if(week.begin&&!said)out.day=week.begin;use(week);}
  if(close){
    use(close.key,close.also,close.date);
    // "Từ thứ sáu đến thứ tư": thứ tư ấy là thứ tư sau ngày bắt đầu.
    out.due=close.date.weekly&&out.start>close.date.day?shiftDay(close.date.day,7):close.date.day;
  }
  if(recurs&&out.start&&out.due&&out.start>out.due)out.inputError='Ngày kết thúc '+dateText(out.due)+' đứng trước ngày bắt đầu '+dateText(out.start)+'. Sửa lại một trong hai ngày.';
  // Giờ hẹn nói rõ ngày thì đứng yên dù nằm sau hạn; mâu thuẫn được báo ra chứ không tự dời cuộc hẹn.
  if(!recurs&&out.due&&out.day>out.due&&!(said&&out.at!==null))out.day=out.due;
  if(recurs)out.day='';

  // Cụm thời gian không dùng tới: để nguyên trong tên và nói rõ là chưa hiểu.
  const meaningful=['HOUR','DATE','REP','LEN','REL','MONTHLY',...(recurs?['WEEK']:[])];
  out.doubt=list.filter(t=>!used.has(t)&&!((aside||meant||past)&&t===said)&&t.length&&meaningful.includes(t.type)&&!(t.type==='REP'&&t.glue)).map(t=>text.slice(t.start,t.end));

  // Câu có hai cách hiểu mà chưa có nút nào ở trên: mời nghĩa còn lại, nghĩa dễ gây hại hơn đứng trước.
  function otherReading(){
    const when=x=>dayName(x,now).toLocaleLowerCase('vi'),one=out.period==='once';
    const slot=hours.find(t=>used.has(t)&&out.at!==null),bareHour=slot&&!slot.part&&!part&&!slot.zero&&!slot.colon&&!waking;
    // Hạn mà ngày ấy vừa qua: sang năm, hay đã trễ thật.
    if(one&&due?.date?.passed&&daysApart(due.date.passed,day)<=183&&out.due===due.date.day)return {set:{due:due.date.passed,day},text:'Đổi thành hạn '+dateText(due.date.passed)+', đã qua'};
    // "mua do moi ngay", "kiem tra may moi tuan": mỗi, hay mới.
    if(!one&&rep?.fresh&&rep.start>0)return {set:{period:'once',weekdays:[],day,title:cap(text.replace(/\u0001/gu,literal))},text:'Đổi thành một lần, giữ nguyên câu'};
    if(one&&plain&&said?.weekly&&out.at===null&&!due&&!text.slice(said.end).trim()&&/(?:^|\s)(?:ban|bai|chuong|phan|tap|lan|cuon|quyen|mau|dot|vong)(?:\s+\p{L}+)?\s+$/iu.test(text.slice(0,said.start)))
      return {set:{day,title:out.title+' '+text.slice(said.start,said.end)},text:'Đổi thành giữ “'+text.slice(said.start,said.end)+'” trong tên, làm hôm nay'};
    if(one&&plain&&partToken&&/^sang$/iu.test(text.slice(partToken.start,partToken.end))&&partToken.start>0&&out.title&&out.part)
      return {set:{part:null,title:out.title+' sang'},text:'Đổi thành giữ chữ “sang” trong tên'};
    if(!one)return null;
    if(meeting&&out.minutes&&out.at===null&&out.from===null&&!out.part&&!said&&!due&&(plain?/dot xuat|khan cap/iu:/đột xuất|khẩn|gấp/iu).test(text)){
      const m=c.moment(),at=clockOf(m.h,m.m);
      return {set:{at},text:'Đổi thành ngay bây giờ, tới '+clockLabel(at+out.minutes)};
    }
    // Nộp, gửi, thanh toán: giờ hay ngày ấy thường là lúc phải xong.
    if(!due&&!range&&!out.minutes&&DELIVER[P0].test(text)&&(out.at!==null||out.from===null&&said&&!said.vague&&out.day>day))
      return {set:{at:null,part:null,by:out.at,due:out.day,day},text:'Đổi thành hạn '+(out.at===null?'':clockLabel(out.at)+' ')+when(out.day)};
    if(range&&out.at>=780&&range.a.h<12&&out.at===clockOf(range.a.h+12,range.a.m)&&!range.a.part&&!range.b.part&&!part){
      const at=out.at-720,to=!said&&out.day===day&&at<minuteNow?shiftDay(day,1):out.day;
      return {set:{at,day:to},text:'Đổi thành '+clockLabel(at)+(to===out.day?'':' '+when(to))};
    }
    if(said&&bareHour&&slot.h>=5&&slot.h<=11&&out.at===clockOf(slot.h,slot.m))return {set:{at:out.at+720},text:'Đổi thành '+clockLabel(out.at+720)};
    if(said?.sooner)return {set:{day:said.sooner},text:'Đổi thành '+when(said.sooner)};
    if(said?.weekend&&out.at===null)return {set:{day:shiftDay(out.day,1)},text:'Đổi thành '+when(shiftDay(out.day,1))};
    // "Lấy 10g …": chữ đứng sau không cho biết là giờ hay là gam.
    if(slot&&/^\d+g$/iu.test(text.slice(slot.start,slot.end))&&!slot.part&&!meeting&&slot.start>0&&/^\s+\p{L}/u.test(text.slice(slot.end))&&!said&&/\p{L}\s+$/u.test(text.slice(0,slot.start)))
      return {set:{at:null,day,title:cap(text)},text:'Đổi thành giữ “'+text.slice(slot.start,slot.end)+'” trong tên'};
    if(held?.day&&!said&&!due)return {set:{day:held.day,...(held.named?{title:cap(out.title.replace(/\s+mai(?!\p{L})/u,''))}:{})},text:'Đổi thành '+when(held.day)};
    return null;
  }
  let title='',at=0;
  for(const t of [...used].filter(t=>t.length).sort((a,b)=>a.start-b.start)){
    title+=text.slice(at,t.start).replace(recurs&&since(t)?SINCE[P0]:FILLER[P0],'')+' \u0002 ';at=t.end;
  }
  title+=text.slice(at);
  title=title.replace(/[\s,;:–-]*\u0002[\s,;:–-]*(?=\u0002|$)/gu,' \u0002 ').replace(/^(?:\s*\u0002[\s,;:.–-]*)+/u,'')
    .replace(/\s*\u0002\s*/gu,' ').replace(/\(\s*\)/gu,' ').replace(/\s+([,;.])/gu,'$1')
    .replace(/^[\s,;:.–-]+|[\s,;:–-]+$/gu,'').replace(/\s+/gu,' ').replace(/\s*\.$/u,'').trim();
  // Chữ đệm quanh cụm thời gian: "phải gửi…", "…nha", "cứ 3 ngày … một lần", "hạn chót … là ngày mai".
  if(used.size){
    title=title.replace(/^(?:(?:là|thì)\s+)?phải\s+(?=\p{L}+\s+\p{L})/iu,'').replace(plain?/^(?:la\s+)?phai\s+(?=\p{L}+\s+\p{L})/iu:/^$/u,'').replace(/[\s,]+(?:nha|nhá|nhé|nghen|ạ)$/iu,'').replace(/^(?:là|thì)\s+/iu,'');
    if(due)title=title.replace(plain?/\s+la$/iu:/(?:\s+là(?:\s+phải xong)?|,\s*hết)$/iu,'');
    if(out.period==='interval')title=title.replace(plain?/[\s,]+mot lan$/iu:/[\s,]+một lần$/iu,'');
    if(!plain&&out.minutes)title=title.replace(/,\s*(?:chắc|tầm|khoảng|chừng)$/iu,'');
  }
  title=title.replace(/^(?:nhớ là|nhớ|đừng quên|không quên|ko quên|k quên|nhắc tôi)\s+(?=\p{L})/iu,'');
  if(literal)title=title.replace(/\u0001/gu,()=>literal).trim();
  // Ngày vừa qua thuộc về tên việc: "15/1 gửi hồ sơ" và "gửi hồ sơ 15/1" là cùng một việc.
  const stamp=past?text.slice(said.start,said.end):'';
  if(stamp&&title.startsWith(stamp+' '))title=title.slice(stamp.length).trim()+' '+stamp;
  out.title=cap(title);
  if(!out.alt&&newer&&recurs&&reps.includes(newer)){
    const once=asNew(newer),kept=text.slice(newer.start,once.start).trim();
    if(out.title&&!text.slice(newer.end).replace(/[\d\s:hg]/giu,''))out.alt={set:{period:'once',weekdays:[],day:once.day,title:out.title+' '+kept},text:'Đổi thành một lần, '+dayName(once.day,now).toLocaleLowerCase('vi')};
  }
  if(!out.alt&&!out.inputError)out.alt=otherReading();
  if(!out.alt&&opening&&!recurs&&!said&&!due)out.alt={set:{day:shiftDay(day,7)},text:'Đổi thành thứ hai tuần sau'};
  if(c.wrong)out.inputError='Ngày không hợp lệ: '+c.wrong+'. Sửa lại, hoặc đặt phần tên trong ngoặc kép.';
  else if(out.title.length>MAX_TITLE)out.inputError='Tên việc dài '+out.title.length+' ký tự, tối đa '+MAX_TITLE+' ký tự. Rút gọn hoặc chia thành nhiều việc.';
  return out;
}

export function parseLines(source,now=new Date()){
  const lines=String(source??'').split(/\r?\n/).map(line=>line.replace(/^\s*(?:[-*•▪◦]|\[[ x]?\]|\d{1,2}[.)](?=\s))\s*/u,'').trim())
    .filter(Boolean);
  if(lines.length>MAX_LINES)return [{source:'',title:'',inputError:'Bạn đang ghi '+lines.length+' dòng, mỗi lần tối đa '+MAX_LINES+' việc. Chưa có gì được ghi, chữ của bạn vẫn còn nguyên. Tách bớt '+(lines.length-MAX_LINES)+' dòng sang lần sau.'}];
  return lines.map(line=>({source:line,...parseLine(line,now)}));
}

// Viết ngược một việc thành câu, để sửa bằng chính ngôn ngữ đã dùng khi ghi.
const weekdayName=d=>d?'T'+(d+1):'CN';
const dateText=day=>Number(day.slice(8))+'/'+Number(day.slice(5,7))+'/'+day.slice(0,4);
export function writeLine(item,now=new Date()){
  const here=today(now),minuteNow=clockOf(now.getHours(),now.getMinutes());
  const probe=parseLine(item.title,now),blank=parseLine('Việc',now);
  const clean=['at','minutes','from','part','due','by','period','priority','day'].every(k=>probe[k]===blank[k])&&probe.title===item.title;
  const quoted='"'+item.title.replace(/["“”]/gu,"'")+'"',parts=[clean?item.title:quoted];
  if(item.at!==null&&item.at!==undefined)parts.push('lúc '+clockLabel(item.at));
  else if(item.from!==null&&item.from!==undefined)parts.push('sau '+clockLabel(item.from));
  else if(item.part)parts.push('buổi '+item.part);
  if(item.minutes)parts.push(item.minutes+' phút');
  if(item.period==='daily')parts.push('mỗi ngày');
  else if(item.period==='interval')parts.push('mỗi '+item.repeatEvery+' ngày');
  else if(item.period==='weekdays')parts.push('mỗi '+item.weekdays.map(weekdayName).join(', '));
  else if(item.day&&item.day!==here)parts.push('ngày '+dateText(item.day));
  // Giờ hẹn hôm nay đã qua mà không nói rõ "hôm nay" thì lúc lưu lại sẽ bị hiểu là ngày mai.
  else if(item.day&&item.at!==null&&item.at!==undefined&&item.at<minuteNow)parts.push('hôm nay');
  if(item.period!=='once'&&item.start)parts.push('từ ngày '+dateText(item.start));
  const recurs=item.period!=='once';
  if((!item.due||recurs)&&item.by!==null&&item.by!==undefined)parts.push('hạn '+clockLabel(item.by));
  if(item.due&&recurs)parts.push('đến hết ngày '+dateText(item.due));
  else if(item.due)parts.push('hạn '+(item.by!==null&&item.by!==undefined?clockLabel(item.by)+' ':'')+(item.due!==here||item.by===null||item.by===undefined?dateText(item.due):item.by<=minuteNow||item.day&&item.day!==here?'hôm nay':''));
  let line=parts.join(' ').trim();
  if(item.priority==='Cao')line+=' !';
  // Tên việc có thể dính nghĩa với cụm đứng ngay sau nó. Đọc lại thử; lệch thì đóng ngoặc kép cho chắc.
  const back=parseLine(line,now);
  if(clean&&(back.title!==item.title||item.start&&item.period!=='once'&&back.start!==item.start||(back.due||'')!==(item.due||'')&&item.due))line=quoted+line.slice(item.title.length);
  return line;
}
export const dayName=(day,now=new Date())=>{
  const base=today(now);
  if(day===base)return 'Hôm nay';
  if(day===shiftDay(base,1))return 'Ngày mai';
  const d=dayDate(day);
  return (d.getDay()?'Thứ '+(d.getDay()+1):'Chủ nhật')+' '+Number(day.slice(8))+'/'+Number(day.slice(5,7));
};
