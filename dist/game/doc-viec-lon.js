// Đọc câu ghi việc lớn: "Viết luận văn 60 giờ trong 20 ngày". Chỉ nhận khi câu nói rõ đây là việc nhiều ngày;
// còn ngờ thì trả câu lại cho bộ đọc thường (doc-viec.js) và mời đổi cách hiểu bằng một chạm.
import {dayDate,daysBetween,shiftDay,today} from './tasks.js';
import {parseLine as parseOne,parseLines as parseMany} from './doc-viec.js';

export const MAX_BIG=3000*60, SESSION_GUESS=50;
const WORDS={'một':1,'hai':2,'ba':3,'bốn':4,'năm':5,'sáu':6,'bảy':7,'tám':8,'chín':9,'mười':10};
const E='(?![\\p{L}\\p{N}])',S='(?<![\\p{L}\\p{N}])',D=Object.keys(WORDS).slice(0,9).join('|'),
  N='(\\d{1,4}(?:[.,]\\d+)?|(?:'+D+')\\s+mươi(?:\\s+(?:mốt|tư|lăm|'+D+'))?|mười\\s+(?:lăm|'+D+')|'+Object.keys(WORDS).join('|')+')';
const CUE='(?:(?:ước(?: chừng| tính)?|dự kiến|cần|mất|hết|tốn|khoảng|chừng|tầm|cỡ|độ|tổng(?: cộng)?)\\s+)';
const re=source=>new RegExp(source,'iu');
const HOURS=re(S+'('+CUE+'*)'+N+'(?:\\s*(?:-|–|đến|tới)\\s*'+N+')?\\s*(giờ|gio|tiếng|tieng|h)(?:\\s*(\\d{1,2})\\s*(?:phút|p))?(?:\\s+(?:làm việc|làm|công|đồng hồ))?'+E+'(?!\\s*\\d)');
// "trong 72 giờ", "cách 8 giờ", "trước 20 giờ": khoảng cách hay mốc giờ, không phải khối lượng.
const GAP=/(?<!\p{L})(?:trong(?: vòng| khoảng)?|cách(?: nhau)?|cứ|trước|sau|lúc|vào|đến|tới)\s+$/iu;
const WITHIN=re(S+'trong(?: vòng| khoảng)?\\s+'+N+'\\s*(?:giờ|tiếng|h)(?:\\s+(?:tới|nữa))?'+E);
const FROM=re(S+'(?:bắt đầu(?: từ)?|kể từ|từ)\\s+(?=(?:ngày |thứ |mai|mùng |mồng |tuần |tháng |đầu |\\d{1,2}[/-]))');
const SESSIONS=re(S+'('+CUE+'*)'+N+'\\s*buổi'+E+'(?!\\s*(?:sáng|trưa|chiều|tối|đêm))');
const SPAN=re('(?:'+S+'(?:trong(?: vòng| khoảng)?|suốt)\\s+|\\s*/\\s*(?=\\d))'+N+'\\s+(ngày|ngay|tuần|tuan|tháng|thang|năm|nam)(?:\\s+(?:tới|này|nữa))?'+E);
const MARK=/^\s*(?:việc lớn|dự án|công trình|đại sự)\s*[:：]\s*/iu;
const AFTER=re(S+'(?:sau khi|khi nào)\\s+(?:đã\\s+)?(?:làm xong|nộp xong|hoàn thành|hoàn tất|xong)\\s+(.+?)(?=\\s*[,;]|\\s+(?:trong|hạn|trước|cần|khoảng|mất)\\s|$)');
const REPEAT=/(?<!\p{L})(?:mỗi\s|(?:hằng|hàng)\s+(?:ngày|tuần|tháng|sáng|trưa|chiều|tối|đêm|thứ))|(?:giờ|tiếng|h|buổi)\s*(?:\/|một|1)\s*(?:ngày|tuần)|nào\s+cũng|(?:giờ|tiếng|h)\s+(?:một|1)\s+(?:lần|liều|viên)/iu;
const MEET=/^\s*(?:họp|gặp|hẹn|khám|đón|đưa|bay|ăn|trực|phỏng vấn|dự|xem)(?!\p{L})/iu;
const DUE=/(?<!\p{L})(?:hạn|trước)(?!\p{L})/iu;
const SEND=/^\s*(?:nộp|gửi|trả|đóng|uống)(?!\p{L})/iu;
const num=text=>{
  const words=String(text??'').toLocaleLowerCase('vi').split(/\s+/),one=w=>({'mốt':1,'tư':4,'lăm':5})[w]??WORDS[w];
  if(words[1]==='mươi')return WORDS[words[0]]*10+(words[2]?one(words[2]):0);
  if(words[1])return 10+one(words[1]);
  return WORDS[words[0]]??Number(words[0].replace(',','.'));
};
export function monthsOn(day,n){
  const d=dayDate(day),want=d.getDate();
  d.setDate(1);d.setMonth(d.getMonth()+n);
  d.setDate(Math.min(want,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));
  return today(d);
}
const tidy=text=>text.replace(/\s+([,.;])/gu,'$1').replace(/([,;])(?:\s*[,;])+/gu,'$1').replace(/\s{2,}/gu,' ').replace(/^[\s,;:.–-]+|[\s,;:–-]+$/gu,'');

// Trả về null khi câu không phải việc lớn.
// sure: người chơi đã chọn cách hiểu này nên không xét phần còn ngờ.
export function readBig(line,now=new Date(),sure=false){
  const mark=MARK.exec(line);
  let rest=mark?line.slice(mark[0].length):line;
  if(/["“”]/u.test(rest)||REPEAT.test(rest))return null;
  const h=HOURS.exec(rest),count=h?null:SESSIONS.exec(rest),span=SPAN.exec(rest);
  if(h&&GAP.test(rest.slice(0,h.index)+h[1]))return null;
  let low=0,high=0;
  if(h){
    const odd=h[5]?Number(h[5]):0;
    low=num(h[2])*60+odd;high=h[3]?num(h[3])*60+odd:low;
    // "tầm 5 giờ" thường là giờ trong ngày; "mất 5 giờ" thì không.
    const n=num(h[2]),told=/ti[ếe]ng/iu.test(h[4])||/(?:ước|dự|cần|mất|hết|tốn|tổng)/iu.test(h[1])||Boolean(h[1])&&(span||DUE.test(rest));
    // "9h", "10 giờ" có thể là giờ hẹn. Chỉ coi là khối lượng khi không thể là giờ trong ngày hoặc câu đã nói rõ.
    const amount=sure||n>24||mark||told&&(n>=5||span)||span&&!MEET.test(rest)&&(n>=13||/gi[ờo]/iu.test(h[4]))||
      // "20 giờ hạn 20/1": giờ đứng trước chữ hạn mà việc không phải buổi hẹn hay lần nộp thì là khối lượng.
      n>=5&&/gi[ờo]/iu.test(h[4])&&!MEET.test(rest)&&!SEND.test(rest)&&/^\s*,?\s*(?:hạn|trước|từ|sau khi)\s/iu.test(rest.slice(h.index+h[0].length));
    // "Thiền 1 giờ trong 10 ngày" thường là mỗi ngày một giờ: để người chơi chọn.
    if(!amount||high<low||!sure&&!mark&&!told&&n<3)return null;
  }else if(count){
    low=high=num(count[2])*SESSION_GUESS;
    if(!mark&&(num(count[2])<3||MEET.test(rest)))return null;
  }else if(!mark&&!(sure&&span))return null;
  const used=[h?.[0],count?.[0],span?.[0]].filter(Boolean),after=AFTER.exec(rest)?.[1]??'';
  if(after)used.push(AFTER.exec(rest)[0]);
  for(const part of used)rest=rest.replace(part,' ');
  const from=FROM.test(rest);
  if(from)rest=rest.replace(FROM,'ngày ').replace(/ngày ngày /u,'ngày ').replace(/ngày (?=thứ|mai|tuần|tháng|đầu|mùng|mồng)/u,'');
  const base=parseOne(tidy(rest)||' ',now);
  if(base.period!=='once'||base.part&&!mark||base.at!==null&&base.day<=today(now))return null;
  let due=base.due||'',by=base.by,title=base.title.replace(/[\s,]+(?:còn|làm việc)$|,\s*(?:thi|nộp|xong)$/iu,'');
  const said=base.at===null&&!base.dayGuess&&base.day>today(now)?base.day:'';
  // "mất 15 tiếng, nộp 17h ngày 10/1": khối lượng ấy không thể là một buổi hẹn, nên giờ kia là giờ hạn.
  if(base.at!==null){due=base.day;by=base.at;title=title.replace(/[\s,]+(?:nộp|gửi|trả|xong)$/iu,'');}
  // Ngày nói kèm hạn hay kèm "từ" là ngày bắt đầu; nói một mình thì là ngày phải xong.
  let start=base.start&&base.start>today(now)?base.start:'';
  if(said&&(from||span||due&&said<due))start=said;
  if(!due&&span){
    const n=num(span[1]),day=start||today(now);
    due=/ng[àa]y/iu.test(span[2])?shiftDay(day,Math.round(n)):/tu[ầa]n/iu.test(span[2])?shiftDay(day,Math.round(n*7)):monthsOn(day,Math.round(n*(/n[ăa]m/iu.test(span[2])?12:1)));
  }
  if(!due&&!start&&said)due=said;
  const total=Math.round((low+high)/2/5)*5;
  // Hạn ngay hôm nay, hoặc chừng một ngày công mà không nói hạn: Dòng ngày xếp được, không cần rải.
  if(!mark&&(due?due<=today(now):total<=600&&!span))return null;
  // "Mai viết đề cương 5 tiếng" là việc của ngày mai, không phải hạn của một việc nhiều ngày.
  if(!mark&&!sure&&due===said&&!base.due&&total<=600&&daysBetween(today(now),due)<=2)return null;
  const out={...base,title,day:'',at:null,by,from:null,minutes:0,due,start,dayGuess:false,
    big:{total,...(high>low?{high:Math.round(high)}:{}),...(count?{sessions:num(count[2])}:{}),...(after?{after:tidy(after)}:{})}};
  delete out.part;delete out.alt;
  if(total>MAX_BIG)out.inputError='Việc lớn nhất ghi được là '+MAX_BIG/60+' giờ. Hãy tách thành vài việc.';
  if(due&&daysBetween(today(now),due)>1826)out.inputError='Hạn xa nhất là năm năm kể từ hôm nay.';
  return out;
}
// "Nộp hồ sơ trong 72 giờ": hạn tính từ lúc này, chỉ nhận từ một ngày trở lên.
function within(x,now){
  const m=WITHIN.exec(x.source),n=m?num(m[1]):0;
  if(n<24||n>24*60||x.due||x.at!==null||x.period!=='once'||x.inputError||REPEAT.test(x.source)||!x.title.includes(m[0].trim()))return x;
  const end=new Date(now.getTime()+n*3600000);
  return {...x,title:tidy(x.title.replace(m[0].trim(),' '))||x.title,due:today(end),by:end.getHours()*60+end.getMinutes()||null};
}
function withBig(x,now){
  if(!x.source||x.inputError&&!/^Tên việc dài/u.test(x.inputError))return x;
  const big=readBig(x.source,now);
  if(!big){
    // "20h hạn 20/1" có thể là giờ hẹn, có thể là khối lượng: giữ cách hiểu thường, mời cách kia.
    const maybe=!x.alt&&!x.inputError&&x.period==='once'&&((num(HOURS.exec(x.source)?.[2])>=5||SPAN.test(x.source))&&(x.due>today(now)||SPAN.test(x.source)))?readBig(x.source,now,true):null;
    if(!maybe||maybe.inputError)return within(x,now);
    const {alt,source,...set}=maybe;
    return {...x,big:undefined,alt:{set,text:maybe.big.total?'Đây là việc cần '+String(Math.round(maybe.big.total/6)/10).replace('.',',')+' giờ, chia nhiều ngày':'Đây là việc nhiều ngày, chưa biết bao nhiêu giờ'}};
  }
  const {alt,source,...plain}=x;
  plain.title=plain.title.replace(MARK,'')||plain.title;
  return {...big,source,alt:{set:{...plain,big:undefined,part:plain.part},text:'Ghi như một việc thường'}};
}
// Ghi ở trang Việc lớn thì mặc định là việc lớn: câu nào chưa đủ rõ để tự nhận thì thêm chữ "Dự án" vào trước.
export const asBig=(text,now=new Date())=>String(text??'').split(/\r?\n/).map(line=>{
  if(!line.trim())return line;
  const x=parseMany(line,now).map(x=>withBig(x,now))[0];
  return !x||x.big||x.period!=='once'||x.at!==null||!readBig('Dự án: '+line.trim(),now)?line:'Dự án: '+line.trim();
}).join('\n');
// "Ốm 4 ngày", "Đi công tác đến thứ 6": báo vắng chứ không phải việc phải làm. Trả về ngày cuối cùng vắng.
export function awayUntil(line,now=new Date()){
  if(!/^\s*(?:(?:bị|tôi|mình|em)\s+)*(?:ốm|bệnh(?!\s+(?:án|viện))|nghỉ(?: ốm| phép| lễ| tết| mát)?|đi vắng|đi công tác|đi chơi xa|du lịch|đi du lịch|về quê)(?!\p{L})/iu.test(line))return '';
  const n=re('(?<![\\p{L}\\p{N}])'+N+'\\s+(ngày|hôm|tuần)'+E).exec(line);
  if(n){const k=num(n[1])*(/tuần/iu.test(n[2])?7:1);return k>=2&&k<=60?shiftDay(today(now),Math.round(k)-1):'';}
  const m=/(?:đến|tới)\s+(?:hết\s+)?(.+)$/iu.exec(line),x=m&&parseOne('Việc '+m[1],now);
  return x&&x.day>today(now)&&daysBetween(today(now),x.day)<=60?x.day:'';
}
export const parseLine=(line,now=new Date())=>parseOne(line,now);
export const parseLines=(text,now=new Date())=>parseMany(text,now).map(x=>withBig(x,now));

// Các phần của việc lớn, mỗi dòng một phần, số giờ có thì ghi: "Đọc tài liệu 8h".
export function readParts(text){
  return String(text??'').split(/\r?\n/).map(l=>l.replace(/^\s*(?:[-*•]|\d{1,2}[.)](?=\s))\s*/u,'').trim()).filter(Boolean).map(line=>{
    const m=re('[\\s,:(–-]*'+CUE+'*'+N+'\\s*(giờ|tiếng|h|phút|p|buổi)\\)?\\s*$').exec(line);
    if(!m||!m.index||/(?<!\p{L})(?:lúc|vào|trước|đến|tới)$/iu.test(line.slice(0,m.index).trim()))return {t:line.slice(0,100),m:0};
    const n=num(m[1]),unit=m[2].toLocaleLowerCase('vi');
    return {t:line.slice(0,m.index).trim().slice(0,100),m:Math.min(MAX_BIG,Math.max(5,Math.round(n*(unit==='buổi'?SESSION_GUESS:['phút','p'].includes(unit)?1:60)/5)*5))};
  });
}
export const writeParts=parts=>parts.map(p=>p.t+(p.m?' '+(p.m%60?p.m+' phút':p.m/60+' giờ'):'')).join('\n');
