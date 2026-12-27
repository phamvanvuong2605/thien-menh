// Đọc việc: một câu tiếng Việt thường ngày thành một việc có ngày, giờ, thời lượng, hạn và lịch lặp.
// Hàm thuần, không DOM. Chỉ bóc những cụm chắc nghĩa; phần không hiểu ở lại trong tên việc.
// Chỗ mơ hồ ("họp 2h" là 14:00 hay 2 tiếng) trả về `alt` để người chơi đổi bằng một chạm.
import {dayDate,mondayOf,shiftDay,today,validDay} from './tasks.js';

export const MAX_LINES=20;
const fold=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const START='(?<![\\p{L}\\p{N}])',END='(?![\\p{L}\\p{N}])';
const clockOf=(h,m=0)=>h*60+m;
export const clockLabel=minute=>String(Math.floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
export function spanLabel(minutes){
  const h=Math.floor(minutes/60),m=minutes%60;
  return h?h+' giờ'+(m?' '+m+' phút':''):m+' phút';
}

// Một giờ trên đồng hồ: 9h, 09h, 9h30, 9:30, 9 giờ, 9 giờ rưỡi, 2h chiều.
const PART='(?:\\s*(sáng|trưa|chiều|tối|đêm)(?!\\s+(?:nào|thứ)))?';
const HOUR='(\\d{1,2})\\s*(?:(?:h|giờ|:|g(?=\\d))\\s*(\\d{2}|rưỡi)?)(?!\\s*(?:p|ph|phút|đồng hồ)(?![\\p{L}\\p{N}]))';
const NUMBER='(\\d+(?:[.,]\\d+)?)';
const LENGTHS=[
  // 1h30p, 1 giờ 30 phút, 2 tiếng rưỡi, 90 phút, nửa tiếng
  [new RegExp(START+'(\\d{1,2})\\s*(?:h|giờ|tiếng)\\s*(\\d{1,2})\\s*(?:p|ph|phút)'+END,'iu'),m=>Number(m[1])*60+Number(m[2])],
  [new RegExp(START+NUMBER+'\\s*(?:tiếng|giờ đồng hồ)(?:\\s*(rưỡi))?'+END,'iu'),m=>Math.round(Number(m[1].replace(',','.'))*60)+(m[2]?30:0)],
  [new RegExp(START+'nửa (?:tiếng|giờ)'+END,'iu'),()=>30],
  [new RegExp(START+'(\\d{1,4})\\s*(?:p|ph|phút|[\'’′])(?:'+END+'|$)','iu'),m=>Number(m[1])]
];
const LEAD='(?:(?:trong|mất|khoảng|tầm|chừng|hết)\\s+)*';
const WEEK={'hai':1,'2':1,'ba':2,'3':2,'tư':3,'4':3,'năm':4,'5':4,'sáu':5,'6':5,'bảy':6,'7':6};
const WEEKDAY='(?:thứ\\s*(hai|ba|tư|năm|sáu|bảy|[2-7])|t([2-7])|(chủ nhật|cn))';
const weekdayOf=m=>m[3]?0:WEEK[(m[1]??m[2]).toLocaleLowerCase('vi')];
// Những câu có một thời điểm gặp người khác: "họp 2h" gần với 14:00 hơn là hai tiếng.
const MEETING=new RegExp(START+'(?:họp|gặp|hẹn|khám|đón|phỏng vấn|đưa|ăn|cà phê|cafe|bay|tàu|xe|giao|lễ|tiệc|gọi|thi|dậy)'+END,'iu');
const PARTS={'sáng':[0,0],'trưa':[690,0],'chiều':[780,12],'tối':[1110,12],'đêm':[1260,12]};
const WEEKDAYS=[1,2,3,4,5];

function parsePart(hour,part){
  if(!part||hour>12)return hour;
  if(part==='sáng')return hour===12?0:hour;
  if(part==='trưa')return hour<=3?hour+12:hour;
  if(part==='đêm')return hour===12?0:hour<=4?hour:hour+12;
  return hour<12?hour+12:hour;
}

export function parseLine(source,now=new Date()){
  const raw=String(source??'').normalize('NFC').replace(/[\u0000-\u0020\u007f]+/g,' ').replace(/\s+/g,' ').trim();
  const day=today(now),minuteNow=clockOf(now.getHours(),now.getMinutes());
  // Chữ trong ngoặc kép giữ nguyên văn, không bóc gì.
  let literal='';
  let text=raw.replace(/["“”]([^"“”]+)["“”]/u,(_,inside)=>{literal=inside.trim();return '\u0001';});
  // Người gõ không dấu vẫn đọc được; câu có dấu thì đòi đúng dấu để "Mài dao" không thành "mai".
  const plain=!/[^\u0000-\u007f]/.test(text);
  const cached=new Map();
  const rx=re=>{
    if(!plain)return re;
    if(!cached.has(re))cached.set(re,new RegExp(fold(re.source),re.flags));
    return cached.get(re);
  };
  const lower=value=>value?.toLocaleLowerCase('vi');
  const word=value=>{
    const v=lower(value);
    if(!v||!plain)return v;
    return ['sáng','trưa','chiều','tối','đêm','rưỡi','hai','ba','tư','năm','sáu','bảy'].find(w=>fold(w)===v)??v;
  };
  const cut=m=>{text=text.slice(0,m.index)+' \u0002 '+text.slice(m.index+m[0].length);};
  const take=(pattern,flags='iu')=>{
    const m=rx(pattern instanceof RegExp?pattern:new RegExp(pattern,flags)).exec(text);
    if(m)cut(m);
    return m;
  };
  const out={title:'',day,at:null,minutes:0,from:null,due:'',by:null,period:'once',weekdays:[],repeatEvery:1,priority:'Vừa',alt:null};
  const says={day:false};
  const hourMinute=(h,m)=>[Number(h),m===undefined?0:word(m)==='rưỡi'?30:Number(m)];
  const okClock=(h,m)=>h<=23&&m<=59;

  // "9h 30p" là chín giờ, làm 30 phút; "9h30p" và "8 giờ 30 phút" là 9:30, 8:30; "1h30p" là 90 phút.
  text=text.replace(rx(new RegExp('(?<![\\p{L}\\p{N}])((?:lúc|vào|từ|trước|sau)\\s+)?(\\d{1,2})(\\s*(?:h|giờ))(\\s*)(\\d{1,2})\\s*(?:p|ph|phút)'+END+'(?=\\s*(sáng|trưa|chiều|tối)?)','giu')),
    (whole,cue,h,unit,gap,m,part)=>{
      const spaced=gap&&/^\s*h$/iu.test(unit);
      const clock=cue||part||Number(h)>=5||h.startsWith('0')||spaced&&MEETING_TEST(text,rx);
      if(!clock||Number(m)>59&&!spaced)return whole;
      return (cue??'')+h+'h'+(spaced?', '+m+' phút':m.padStart(2,'0'));
    });

  // "7 rưỡi tối", "lúc 7 rưỡi" là 7:30.
  text=text.replace(rx(new RegExp('(?<![\\p{L}\\p{N}.,])(\\d{1,2})\\s+rưỡi'+END,'giu')),'$1h30');

  if(/(?:^!|!{1,3}$)/u.test(text)){out.priority='Cao';text=text.replace(/^!+\s*|\s*!+$/gu,'');}
  if(take('\\((?:gấp|quan trọng)\\)|[,.]\\s*(?:gấp|quan trọng)$|'+START+'ưu tiên cao'+END))out.priority='Cao';

  // ---- Lịch lặp ----
  const everyPart=take(START+'(?:mỗi|hằng|hàng)\\s+(sáng|trưa|chiều|tối|đêm)'+END);
  let anchor=null;
  if(everyPart){out.period='daily';anchor=word(everyPart[1]);}
  else if(take(START+'(?:mỗi ngày|hằng ngày|hàng ngày|ngày nào cũng)'+END))out.period='daily';
  else{
    const gap=rx(new RegExp(START+'mỗi\\s+(\\d{1,3})\\s+ngày'+END,'iu')).exec(text);
    if(gap&&Number(gap[1])>=1&&Number(gap[1])<=365){cut(gap);out.period='interval';out.repeatEvery=Number(gap[1]);}
    else if(take(START+'cách ngày'+END)){out.period='interval';out.repeatEvery=2;}
    else if(take(START+'(?:các ngày trong tuần|ngày thường|t2\\s*[-–]\\s*t6|thứ 2\\s*(?:-|–|đến)\\s*thứ 6)'+END)){out.period='weekdays';out.weekdays=[...WEEKDAYS];}
    else{
      const list='(?:'+WEEKDAY+')(?:\\s*(?:,|và|\\s)\\s*(?:(?:thứ\\s*)?(?:hai|ba|tư|năm|sáu|bảy|[2-7])|t[2-7]|chủ nhật|cn)(?!\\s*(?:(?:h|giờ|p|ph|phút|tiếng)(?![\\p{L}])|:|/|-)))*';
      const many=take(START+'mỗi\\s+('+list+')'+END)??take(START+'('+list+')\\s+(?:hằng tuần|hàng tuần|mỗi tuần)'+END);
      if(many){
        const words=many[1].toLocaleLowerCase('vi').replace(/thứ|thu/gu,' ').replace(/t(?=[2-7])/gu,' ');
        const found=words.includes('chủ nhật')||words.includes('chu nhat')||/(^|\s|,)cn/u.test(words)?[0]:[];
        for(const token of words.split(/[\s,]+/u)){const w=WEEK[word(token)];if(w!==undefined)found.push(w);}
        out.period='weekdays';out.weekdays=[...new Set(found)].sort((a,b)=>a-b);
      }
      else if(take(START+'(?:hằng tuần|hàng tuần|mỗi tuần)'+END)){out.period='weekdays';out.weekdays=[now.getDay()];}
    }
  }
  const recurs=out.period!=='once';

  // ---- Hạn: "trước 17h", "hạn thứ 6", "chậm nhất 17h mai" ----
  const DATE='(?:(hôm nay|nay)|(ngày kia|ngày mốt|mốt)|(ngày mai|mai)|'+WEEKDAY+'(\\s+tuần (?:sau|tới)|\\s+(?:tuần )?này)?|(?:ngày\\s+)?(\\d{1,2})[/.](\\d{1,2})(?:[/.](\\d{4}))?)';
  function resolveDate(m,offset=1){
    const [today_,after,tomorrow,w1,w2,w3,next,dd,mm,yyyy]=m.slice(offset,offset+10);
    if(today_)return day;
    if(after)return shiftDay(day,2);
    if(tomorrow)return shiftDay(day,1);
    if(dd){
      const year=Number(yyyy??now.getFullYear());
      const make=y=>String(y).padStart(4,'0')+'-'+mm.padStart(2,'0')+'-'+dd.padStart(2,'0');
      let value=make(year);
      if(!validDay(value)){
        out.inputError='Ngày không hợp lệ. Kiểm tra lại '+dd+'/'+mm+'/'+year+' hoặc đặt phần tên trong ngoặc kép.';
        return null;
      }
      if(!yyyy&&value<day)value=make(year+1);
      return validDay(value)?value:null;
    }
    const target=weekdayOf([null,word(w1),w2,w3]);
    const ahead=(target-now.getDay()+7)%7||7;
    if(!next)return shiftDay(day,ahead);
    if(/tuần này|tuan nay/iu.test(next))return shiftDay(mondayOf(now),(target+6)%7);
    if(/này|nay/iu.test(next))return shiftDay(day,target===now.getDay()?0:ahead);
    const monday=shiftDay(day,(8-now.getDay())%7||7);
    return shiftDay(monday,(target+6)%7);
  }
  const DUE='(?:trước|hạn chót|hạn|deadline|chậm nhất|muộn nhất)(?:\\s+(?:là|lúc|vào|ngày))?\\s*:?\\s*';
  let implicitDue=false;
  const deadlineClock=(h,m,part)=>{
    const [hour,minute]=hourMinute(h,m);
    let value=parsePart(hour,word(part));
    if(!part&&hour>=1&&hour<=6&&!h.startsWith('0'))value+=12;
    return okClock(value,minute)?clockOf(value,minute):null;
  };
  const takeUntil=()=>{
    const m=rx(new RegExp('(?<=[\\p{L}\\u0002]\\s)(?:đến|tới)\\s+'+HOUR+PART+END,'iu')).exec(text);
    if(!m||rx(new RegExp('(?:từ|tuần|\\d(?:h|giờ)?\\d*)\\s*$','iu')).test(text.slice(0,m.index)))return false;
    const time=deadlineClock(m[1],m[2],m[3]);
    if(time===null)return false;
    implicitDue=true;out.due=day;out.by=time;cut(m);
    return true;
  };
  const dueClock=rx(new RegExp(START+DUE+HOUR+PART+'(?:\\s*,?\\s*'+DATE+')?'+END,'iu')).exec(text);
  if(dueClock){
    const time=deadlineClock(dueClock[1],dueClock[2],dueClock[3]);
    implicitDue=!dueClock.slice(4,14).some(Boolean);
    const date=implicitDue?day:resolveDate(dueClock,4);
    if(time!==null&&date){out.due=date;out.by=time;cut(dueClock);}
  }else if(out.at===null&&takeUntil()){
    // "làm báo cáo đến 5h" là phải xong trước 17:00.
  }else{
    const dueDay=rx(new RegExp(START+DUE+DATE+'(?:\\s+(?:lúc\\s+)?'+HOUR+PART+')?'+END,'iu')).exec(text);
    const value=dueDay&&resolveDate(dueDay);
    if(value){
      const time=dueDay[11]===undefined?null:deadlineClock(dueDay[11],dueDay[12],dueDay[13]);
      if(dueDay[11]===undefined||time!==null){out.due=value;out.by=time;cut(dueDay);}
    }
    else{
      const noon=take(START+'trước (trưa|tối)(?: nay)?'+END);
      if(noon){implicitDue=!/nay$/iu.test(noon[0]);out.due=day;out.by=word(noon[1])==='trưa'?720:1080;}
    }
  }

  // ---- Khoảng giờ: 9h-11h, 9-11h, từ 14h đến 15h30 ----
  const range=rx(new RegExp(START+'(?:từ\\s+|lúc\\s+)?(\\d{1,2})(?:\\s*(?:h|giờ|:)\\s*(\\d{2}|rưỡi)?)?'+PART+'\\s*(?:-|–|→|đến|tới)\\s*'+HOUR+PART+END,'iu')).exec(text);
  if(range){
    const [h1,m1]=hourMinute(range[1],range[2]),[h2,m2]=hourMinute(range[4],range[5]);
    const p2=word(range[6]),p1=word(range[3])??(h1<=h2||h1===12?p2:undefined);
    let a=parsePart(h1,p1),b=parsePart(h2,p2);
    if(!p1&&!p2&&a>=1&&a<=5&&!range[1].startsWith('0')&&a<b&&b<=11){a+=12;b+=12;}
    if(!p2&&b<a&&b+12<=23&&b+12>a)b+=12;
    const start=clockOf(a,m1);
    let end=clockOf(b,m2);
    if(end<start&&a>=18&&b<=11)end+=1440; // ca đêm qua nửa đêm
    if(okClock(a,m1)&&okClock(b,m2)&&end>start){out.at=start;out.minutes=end-start;cut(range);}
  }
  // ---- "sau 30 phút", "sau 2 tiếng": tính từ lúc ghi ----
  const later=rx(new RegExp(START+'sau\\s+(\\d{1,3})\\s*(phút|p|tiếng)(?:\\s+nữa)?'+END,'iu')).exec(text)??
    rx(new RegExp(START+'(\\d{1,3})\\s*(phút|p|tiếng)\\s+nữa'+END,'iu')).exec(text);
  if(later){
    const delta=Number(later[1])*(lower(later[2])==='tiếng'||lower(later[2])==='tieng'?60:1);
    // Cộng thời gian thực trước khi đọc ngày địa phương, kể cả khi đổi giờ mùa hè.
    const target=new Date(now.getTime()+(delta+(5-(minuteNow+delta)%5)%5)*60000);
    out.from=clockOf(target.getHours(),target.getMinutes());
    if(!recurs)out.day=today(target);
    cut(later);
  }
  // ---- Thời lượng nói rõ ----
  if(!out.minutes)for(const [pattern,read] of LENGTHS){
    const m=rx(new RegExp(START+LEAD+'(?:'+pattern.source.slice(START.length)+')','iu')).exec(text)??rx(pattern).exec(text);
    const value=m&&read(m);
    if(value>=1&&value<=1440){out.minutes=value;cut(m);break;}
  }
  // ---- Ngày làm ----
  const notName=m=>{
    // "Gặp chị Mai", "gọi Mai": tên người, không phải ngày mai.
    const at=m.index+m[0].search(/mai/iu);
    if(at<m.index||!m[3])return true;
    if(/ngày/iu.test(m[0]))return true;
    if(text[at]==='M'&&text.slice(0,at).replace(/[\u0002\s]/gu,''))return false;
    return !rx(/(?:chị|anh|cô|em|bạn|bà|bé|hoa|ban|sáng|sớm)\s*$/iu).test(text.slice(0,at))||rx(/(?:sáng|sớm)\s*$/iu).test(text.slice(0,at));
  };
  let part=anchor;
  // "tối thứ 6", "chiều 4h": buổi đi kèm ngày hoặc giờ ngay sau nó.
  const lead=take(START+'(?:buổi\\s+)?(sáng|trưa|chiều|tối|đêm)(?=\\s+(?:'+WEEKDAY+'|\\d{1,2}\\s*(?:h|giờ|:|g\\d)))');
  if(lead&&!part)part=word(lead[1]);
  const partDay=lead?null:take(START+'(sáng|trưa|chiều|tối|đêm)\\s+(nay|mai|mốt)(?!\\s+\\p{Lu})'+END,plain?'iu':'u')??
    take('^(Sáng|Trưa|Chiều|Tối|Đêm)\\s+(nay|mai|mốt)'+END,'u');
  if(partDay&&!recurs){
    part=word(partDay[1]);out.day=shiftDay(day,{nay:0,mai:1,'mốt':2,mot:2}[lower(partDay[2])]);says.day=true;
  }else if(!recurs){
    const dates=rx(new RegExp('(?:^|(?<=[\\s,;(]))(?:vào\\s+|hôm\\s+)?'+DATE+'(?=$|[\\s,;.)])','giu'));
    for(const m of text.matchAll(dates)){
      if(!notName(m)||/^\s*nay$/iu.test(m[0])&&rx(/(?:năm|tháng|tuần|xưa|lâu|đến|tới)\s*$/iu).test(text.slice(0,m.index)))continue;
      // Ngày viết bằng số phải đứng cuối câu hoặc trước một mốc giờ, để "đọc 1/2 quyển" không thành ngày 1/2.
      const after=text.slice(m.index+m[0].length).trim();
      if(m[8]&&!/ngày|hôm/iu.test(m[0])&&!m[10]&&after&&!/^[\u0002,;.\d]|^(?:lúc|vào)/iu.test(after))continue;
      const value=resolveDate(m);
      if(!value)continue;
      out.day=value;says.day=true;cut(m);
      break;
    }
    if(!says.day){
      const dated=rx(new RegExp('(?<!\\d\\s*)'+START+'(?:vào\\s+)?ngày\\s+(\\d{1,2})'+END+'(?!\\s*[/.,-]\\s*\\d)','iu')).exec(text),n=Number(dated?.[1]);
      if(n>=1&&n<=31){
        for(let i=0;i<62;i++)if(Number(shiftDay(day,i).slice(8))===n){out.day=shiftDay(day,i);says.day=true;cut(dated);break;}
      }else if(take(START+'(?:trong\\s+)?tuần (?:sau|tới)'+END)){out.day=shiftDay(day,(8-now.getDay())%7||7);says.day=true;}
    }
    if(!says.day&&take(START+'cuối tuần(?: này)?$')){out.day=shiftDay(day,(6-now.getDay()+7)%7);says.day=true;}
  }
  // ---- Giờ hẹn đứng một mình ----
  if(out.at===null){
    const after=rx(new RegExp(START+'sau\\s+'+HOUR+PART+END,'iu')).exec(text);
    if(after){
      const [h,m]=hourMinute(after[1],after[2]);
      let hour=parsePart(h,word(after[3])??part);
      if(!after[3]&&!part&&!after[1].startsWith('0')&&hour>=1&&hour<=6)hour+=12;
      if(okClock(hour,m)){out.from=clockOf(hour,m);cut(after);}
    }
  }
  if(out.at===null&&out.from===null){
    const m=rx(new RegExp('(?<![\\p{L}\\p{N}.,/])((?:lúc|vào|hẹn|từ|đến)\\s+)?((?:tầm|khoảng|trong|suốt)\\s+)?'+HOUR+PART+END,'iu')).exec(text);
    if(m){
      const cue=Boolean(m[1]),within=/trong|suốt/iu.test(m[2]??''),spoken=word(m[5]);
      const [h,minute]=hourMinute(m[3],m[4]);
      const colon=/^\D*\d{1,2}\s*:/u.test(m[0]);
      const small=h>=1&&h<=4&&!m[3].startsWith('0')&&!colon&&!spoken&&!part&&!cue&&!out.minutes;
      const length=h*60+minute;
      const asLength=within&&!out.minutes||small&&!MEETING_TEST(text,rx);
      const waking=rx(new RegExp(START+'(?:dậy|thức dậy)'+END,'iu')).test(text);
      let hour=parsePart(h,spoken??(part||(waking?'sáng':undefined)));
      if(!waking&&!spoken&&!part&&!m[3].startsWith('0')&&!colon&&hour<=4&&hour>=1)hour+=12;
      const early=clockOf(hour,minute);
      // Gõ "gọi mẹ 8h" lúc ba giờ chiều nghĩa là tám giờ tối.
      if(!waking&&!spoken&&!part&&!recurs&&!colon&&!m[3].startsWith('0')&&out.day===day&&hour>=5&&hour<=11&&early+60<minuteNow&&early+720>minuteNow)hour+=12;
      if(okClock(hour,minute)){
        const clock=clockOf(hour,minute);
        if(asLength){
          out.minutes=length;
          if(small)out.alt={at:clock,minutes:0};
        }else{
          out.at=clock;
          if(small)out.alt={at:null,minutes:length};
          else if(clock!==early)out.alt={at:early,minutes:out.minutes};
        }
        cut(m);
      }
    }
  }
  if(!part){
    const loose=take(START+'(?:buổi\\s+)(sáng|trưa|chiều|tối|đêm)'+END);
    if(loose)part=word(loose[1]);
  }
  if(part&&out.at===null&&out.from===null&&PARTS[part][0])out.from=PARTS[part][0];

  // Hạn xa mà không nói ngày làm: để hôm nay, người chơi dời khi cần. Hạn đã nói ngày làm sau hạn thì kéo về hạn.
  if(!recurs&&implicitDue&&out.due)out.due=out.day;
  if(!recurs&&out.due&&out.day>out.due)out.day=out.due;
  if(recurs){out.day='';if(out.due&&out.by!==null&&out.due===day)out.due='';}

  text=text.replace(/\s*\u0002\s*/gu,' \u0002 ')
    .replace(/(?:[\s,;:–-]|\u0002)*(?:(?<![\p{L}\p{N}])(?:lúc|vào|từ|trong|khoảng|tầm))?(?:\s*\u0002)+/giu,' ')
    .replace(/\s+([,;.])/gu,'$1').replace(/^[\s,;:.–-]+|[\s,;:–-]+$/gu,'').replace(/\s+/gu,' ')
    .replace(/\s*\.$/u,'').trim();
  text=text.replace(/\(\s*\)/gu,'').trim();
  const joined=literal?text.replace(/\u0001/gu,()=>literal).trim():text;
  if(joined.length>100)out.inputError='Tên việc quá 100 ký tự. Hãy rút gọn hoặc chia thành nhiều việc.';
  out.title=(joined?joined[0].toLocaleUpperCase('vi')+joined.slice(1):'').slice(0,100).trim();
  return out;
}
const MEETING_TEST=(text,rx)=>rx(MEETING).test(text);

export function parseLines(source,now=new Date()){
  const lines=String(source??'').split(/\r?\n/).map(line=>line.replace(/^\s*(?:[-*•▪◦]|\[[ x]?\]|\d{1,2}[.)](?=\s))\s*/u,'').trim())
    .filter(Boolean);
  if(lines.length>MAX_LINES)return [{source:'',title:'',inputError:'Mỗi lần ghi tối đa '+MAX_LINES+' việc. Hãy chia danh sách thành nhiều lần.'}];
  return lines.map(line=>({source:line,...parseLine(line,now)}));
}

// Viết ngược một việc thành câu, để sửa bằng chính ngôn ngữ đã dùng khi ghi.
const weekdayName=d=>d?'T'+(d+1):'CN';
const dateText=day=>Number(day.slice(8))+'/'+Number(day.slice(5,7))+'/'+day.slice(0,4);
export function writeLine(item,now=new Date()){
  const probe=parseLine(item.title,now),blank=parseLine('Việc',now);
  const clean=['at','minutes','from','due','by','period','priority','day'].every(k=>probe[k]===blank[k])&&probe.title===item.title;
  const parts=[clean?item.title:'"'+item.title.replace(/["“”]/gu,"'")+'"'];
  if(item.at!==null&&item.at!==undefined)parts.push('lúc '+clockLabel(item.at));
  else if(item.from!==null&&item.from!==undefined)parts.push('sau '+clockLabel(item.from));
  if(item.minutes)parts.push(item.minutes+' phút');
  if(item.period==='daily')parts.push('mỗi ngày');
  else if(item.period==='interval')parts.push('mỗi '+item.repeatEvery+' ngày');
  else if(item.period==='weekdays')parts.push('mỗi '+item.weekdays.map(weekdayName).join(', '));
  else if(item.day&&item.day!==today(now))parts.push('ngày '+dateText(item.day));
  if(!item.due&&item.by!=null)parts.push('hạn '+clockLabel(item.by));
  if(item.due)parts.push('hạn '+(item.by!==null&&item.by!==undefined?clockLabel(item.by)+' ':'')+(item.due===today(now)&&item.by!==null&&item.by!==undefined?'':dateText(item.due)));
  let line=parts.join(' ').trim();
  if(item.priority==='Cao')line+=' !';
  return line;
}
export const dayName=(day,now=new Date())=>{
  const base=today(now);
  if(day===base)return 'Hôm nay';
  if(day===shiftDay(base,1))return 'Ngày mai';
  const d=dayDate(day);
  return (d.getDay()?'Thứ '+(d.getDay()+1):'Chủ nhật')+' '+Number(day.slice(8))+'/'+Number(day.slice(5,7));
};
