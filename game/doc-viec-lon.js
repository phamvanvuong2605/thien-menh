// Đọc câu ghi việc lớn: "Viết luận văn 60 giờ trong 20 ngày". Chỉ nhận khi câu nói rõ đây là việc nhiều ngày;
// còn ngờ thì trả câu lại cho bộ đọc thường (doc-viec.js) và mời đổi cách hiểu bằng một chạm.
import {dayDate,daysBetween,shiftDay,today} from './tasks.js';
import {parseLine as parseOne,parseLines as parseMany} from './doc-viec.js';

export const MAX_BIG=3000*60, SESSION_GUESS=50;
const WORDS={'một':1,'hai':2,'ba':3,'bốn':4,'năm':5,'sáu':6,'bảy':7,'tám':8,'chín':9,'mười':10};
const E='(?![\\p{L}\\p{N}])',S='(?<![\\p{L}\\p{N}])',N='(\\d{1,4}(?:[.,]\\d+)?|'+Object.keys(WORDS).join('|')+')';
const CUE='(?:(?:ước(?: chừng| tính)?|dự kiến|cần|mất|hết|tốn|khoảng|chừng|tầm|cỡ|độ|tổng(?: cộng)?)\\s+)';
const re=source=>new RegExp(source,'iu');
const HOURS=re(S+'('+CUE+'*)'+N+'(?:\\s*(?:-|–|đến|tới)\\s*'+N+')?\\s*(giờ|tiếng|h)(?:\\s+(?:làm|công|đồng hồ))?'+E+'(?!\\s*\\d)');
const SESSIONS=re(S+'('+CUE+'*)'+N+'\\s*buổi'+E+'(?!\\s*(?:sáng|trưa|chiều|tối|đêm))');
const SPAN=re(S+'(?:trong(?: vòng| khoảng)?|suốt)\\s+'+N+'\\s+(ngày|tuần|tháng)(?:\\s+(?:tới|này|nữa))?'+E);
const MARK=/^\s*(?:việc lớn|dự án|công trình|đại sự)\s*[:：]\s*/iu;
const AFTER=re(S+'(?:sau khi|khi nào)\\s+(?:đã\\s+)?(?:làm xong|nộp xong|hoàn thành|hoàn tất|xong)\\s+(.+?)(?=\\s*[,;]|\\s+(?:trong|hạn|trước|cần|khoảng|mất)\\s|$)');
const REPEAT=/(?<!\p{L})(?:mỗi\s|(?:hằng|hàng)\s+(?:ngày|tuần|tháng|sáng|trưa|chiều|tối|đêm|thứ))|(?:giờ|tiếng|h|buổi)\s*(?:\/|một|1)\s*(?:ngày|tuần)|nào\s+cũng/iu;
const MEET=/^\s*(?:họp|gặp|hẹn|khám|đón|đưa|bay|ăn|trực|phỏng vấn|dự|xem)(?!\p{L})/iu;
const DUE=/(?<!\p{L})(?:hạn|trước)(?!\p{L})/iu;
const SEND=/^\s*(?:nộp|gửi|trả|đóng|uống)(?!\p{L})/iu;
const num=text=>WORDS[text?.toLocaleLowerCase('vi')]??Number(String(text).replace(',','.'));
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
  let low=0,high=0;
  if(h){
    low=num(h[2])*60;high=h[3]?num(h[3])*60:low;
    // "tầm 5 giờ" thường là giờ trong ngày; "mất 5 giờ" thì không.
    const n=num(h[2]),told=/tiếng/iu.test(h[4])||/(?:ước|dự|cần|mất|hết|tốn|tổng)/iu.test(h[1])||Boolean(h[1])&&(span||DUE.test(rest));
    // "9h", "10 giờ" có thể là giờ hẹn. Chỉ coi là khối lượng khi không thể là giờ trong ngày hoặc câu đã nói rõ.
    const amount=sure||n>24||mark||told&&(n>=5||span)||span&&!MEET.test(rest)&&(n>=13||/giờ/iu.test(h[4]))||
      // "20 giờ hạn 20/1": giờ đứng trước chữ hạn mà việc không phải buổi hẹn hay lần nộp thì là khối lượng.
      n>=5&&/giờ/iu.test(h[4])&&!MEET.test(rest)&&!SEND.test(rest)&&/^\s*,?\s*(?:hạn|trước|sau khi)\s/iu.test(rest.slice(h.index+h[0].length));
    if(!amount||high<low)return null;
  }else if(count){
    low=high=num(count[2])*SESSION_GUESS;
    if(!mark&&(num(count[2])<3||MEET.test(rest)))return null;
  }else if(!mark)return null;
  const used=[h?.[0],count?.[0],span?.[0]].filter(Boolean),after=AFTER.exec(rest)?.[1]??'';
  if(after)used.push(AFTER.exec(rest)[0]);
  for(const part of used)rest=rest.replace(part,' ');
  const base=parseOne(tidy(rest)||' ',now);
  if(base.period!=='once'||base.part&&!mark||base.at!==null&&base.day<=today(now))return null;
  let due=base.due||'',by=base.by,title=base.title;
  // "mất 15 tiếng, nộp 17h ngày 10/1": khối lượng ấy không thể là một buổi hẹn, nên giờ kia là giờ hạn.
  if(base.at!==null){due=base.day;by=base.at;title=title.replace(/[\s,]+(?:nộp|gửi|trả|xong)$/iu,'');}
  if(!due&&span){
    const n=num(span[1]);
    due=/ngày/iu.test(span[2])?shiftDay(today(now),Math.round(n)):/tuần/iu.test(span[2])?shiftDay(today(now),Math.round(n*7)):monthsOn(today(now),Math.round(n));
  }
  if(!due&&!base.dayGuess&&base.day>today(now))due=base.day;
  const total=Math.round((low+high)/2/5)*5;
  // Hạn ngay hôm nay, hoặc chừng một ngày công mà không nói hạn: Dòng ngày xếp được, không cần rải.
  if(!mark&&(due?due<=today(now):total<=600&&!span))return null;
  const out={...base,title,day:'',at:null,by,from:null,minutes:0,due,start:base.start&&base.start>today(now)?base.start:'',dayGuess:false,
    big:{total,...(high>low?{high:Math.round(high)}:{}),...(count?{sessions:num(count[2])}:{}),...(after?{after:tidy(after)}:{})}};
  delete out.part;delete out.alt;
  if(total>MAX_BIG)out.inputError='Việc lớn nhất ghi được là '+MAX_BIG/60+' giờ. Hãy tách thành vài việc.';
  if(due&&daysBetween(today(now),due)>1826)out.inputError='Hạn xa nhất là năm năm kể từ hôm nay.';
  return out;
}
function withBig(x,now){
  if(!x.source||x.inputError&&!/^Tên việc dài/u.test(x.inputError))return x;
  const big=readBig(x.source,now);
  if(!big){
    // "20h hạn 20/1" có thể là giờ hẹn, có thể là khối lượng: giữ cách hiểu thường, mời cách kia.
    const maybe=!x.alt&&!x.inputError&&x.period==='once'&&num(HOURS.exec(x.source)?.[2])>=5&&x.due>today(now)?readBig(x.source,now,true):null;
    if(!maybe?.big.total||maybe.inputError)return x;
    const {alt,source,...set}=maybe;
    return {...x,big:undefined,alt:{set,text:'Đây là việc cần '+maybe.big.total/60+' giờ, chia nhiều ngày'}};
  }
  const {alt,source,...plain}=x;
  return {...big,source,alt:{set:{...plain,big:undefined,part:plain.part},text:'Ghi như một việc thường'}};
}
export const parseLine=(line,now=new Date())=>parseOne(line,now);
export const parseLines=(text,now=new Date())=>parseMany(text,now).map(x=>withBig(x,now));

// Các phần của việc lớn, mỗi dòng một phần, số giờ có thì ghi: "Đọc tài liệu 8h".
export function readParts(text){
  return String(text??'').split(/\r?\n/).map(l=>l.replace(/^\s*(?:[-*•]|\d{1,2}[.)](?=\s))\s*/u,'').trim()).filter(Boolean).map(line=>{
    const m=re('[\\s,:(–-]*'+CUE+'*'+N+'\\s*(giờ|tiếng|h|phút|p|buổi)\\)?\\s*$').exec(line);
    if(!m||!m.index)return {t:line.slice(0,100),m:0};
    const n=num(m[1]),unit=m[2].toLocaleLowerCase('vi');
    return {t:line.slice(0,m.index).trim().slice(0,100),m:Math.min(MAX_BIG,Math.max(5,Math.round(n*(unit==='buổi'?SESSION_GUESS:['phút','p'].includes(unit)?1:60)/5)*5))};
  });
}
export const writeParts=parts=>parts.map(p=>p.t+(p.m?' '+(p.m%60?p.m+' phút':p.m/60+' giờ'):'')).join('\n');
