// Tu hành: Ngọn Đèn, Thiên Mệnh truyện và Tàng Kinh Các.
// Quy tắc độc lập DOM. Dữ liệu nằm trong state.tuHanh (trường tùy chọn, bản lưu cũ không có vẫn hợp lệ).
// Nguyên tắc: game chỉ ghi sự kiện (đã thắp, đã mở, đã đọc, đã luyện); không chấm điểm, không phán xét.
import {CONG_PHAP,CONG_PHAP_TIERS,STORY_BOOKS} from './content.js';
import {daysBetween,dayDate,shiftDay,today,validDay} from './tasks.js';

export const LAMP_SLOTS=12;
export const CHAPTERS=STORY_BOOKS.flatMap(book=>book.chapters.map(chapter=>({...chapter,book:book.id,bookTitle:book.title})));
const CHAPTER_IDS=new Set(CHAPTERS.map(c=>c.id));
const CP=Object.fromEntries(CONG_PHAP.map(c=>[c.id,c]));
export const NGAM_DEN_HOUR=18;
const RANDOM_CHANCE=.25, FIND_GAP=3, IN_PRACTICE_LIMIT=2;
const tuHanhActions=new Set(['storyRead','cpSeen','cpPractice','cpUnpractice','cpTool','ngamDen']);
export const isTuHanhAction=type=>tuHanhActions.has(type);

const litGrant=g=>g&&(g.type==='task'||g.type==='milestone');
export function lampCount(s){
  let n=0;
  for(const g of Object.values(s.grants??{}))if(litGrant(g))n++;
  return n;
}
export const litOn=(s,day)=>Object.values(s.grants??{}).filter(g=>litGrant(g)&&g.day===day).length;
export const lampsShown=s=>Math.min(LAMP_SLOTS,lampCount(s));
// Ngọn đèn được thắp ở lượt thứ n (1-based) nằm ở ô (n-1)%LAMP_SLOTS. Khi đủ 48 ngọn, lượt mới
// "thay bấc" cho ngọn cũ nhất: khoảnh khắc thắp vẫn diễn ra ở một ô có thật trong thôn.
export const slotOf=n=>(Math.max(1,n)-1)%LAMP_SLOTS;

function activeDays(s,before){
  const days=new Set();
  for(const g of Object.values(s.grants??{}))if(litGrant(g)&&(!before||g.day<before))days.add(g.day);
  return [...days].sort();
}

export function freshTuHanh(day){
  return {v:1,since:day,lit:[],story:{open:[],read:[]},cp:{},pending:null,lastFind:null,ngam:[],flags:{}};
}
export const tuHanhOf=s=>s.tuHanh??freshTuHanh(today());
function ensure(s,day){s.tuHanh??=freshTuHanh(day);return s.tuHanh;}

// Băm tất định: cùng ngày, cùng hạt giống thì cùng kết quả, kể cả khi tải lại.
export function hash01(text){
  let h=2166136261;
  for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}
  h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;
  return (h>>>0)/4294967296;
}

export const practiceDays=(s,id)=>s.tuHanh?.cp?.[id]?.days?.length??0;
export function tierOf(days){
  let tier=null;
  for(const t of CONG_PHAP_TIERS)if(days>=t.days)tier=t;
  return tier;
}
export function nextTier(days){return CONG_PHAP_TIERS.find(t=>days<t.days)??null;}
const inPractice=t=>Object.values(t.cp).filter(e=>(e.days?.length??0)<CONG_PHAP_TIERS[0].days).length;
const found=(t,id)=>Object.hasOwn(t.cp,id);

function eligible(s,t,day,context){
  const {kind}=context;
  const gapOK=!t.lastFind||daysBetween(t.lastFind,day)>=FIND_GAP;
  const fresh=id=>!found(t,id);
  // Ưu tiên: quay lại sau khi vắng > bảo đảm > mốc thời gian > sau tập trung/ngắm đèn > học tập > ngẫu nhiên.
  if(kind==='lit'){
    if(context.returned&&fresh('hoi-dau'))return 'hoi-dau';
    const guaranteed=CONG_PHAP.find(c=>c.trigger.type==='bao-dam'&&fresh(c.id)&&t.lit.length>=c.trigger.activeDay);
    if(guaranteed)return guaranteed.id;
    if(!found(t,'nhuoc-tuc'))return null; // công pháp đầu tiên luôn là Nhược Tức
    const d=dayDate(day);
    if((d.getDay()===1||d.getDate()===1)&&fresh('tan-nguyet')&&gapOK)return 'tan-nguyet';
    if(!gapOK||inPractice(t)>=IN_PRACTICE_LIMIT)return null;
    const study=(s.tasks??[]).some(task=>task.field==='Học tập');
    if(study){
      const next=CONG_PHAP.find(c=>c.trigger.type==='co-muc-tieu-hoc-tap'&&fresh(c.id));
      if(next&&hash01(day+':hoc')<.5)return next.id;
    }
    if(hash01(day+':ky-ngo')>=RANDOM_CHANCE)return null;
    const pool=CONG_PHAP.filter(c=>c.trigger.type==='ngau-nhien'&&fresh(c.id));
    if(!pool.length)return null;
    return pool[Math.floor(hash01(day+':chon')*pool.length)].id;
  }
  if(!found(t,'nhuoc-tuc')||!gapOK)return null;
  if(kind==='focus'&&fresh('huong-tru'))return 'huong-tru';
  if(kind==='ngam'&&fresh('tien-tich'))return 'tien-tich';
  return null;
}
function discover(t,id,day){
  t.cp[id]={found:day,seen:false,days:[],tool:{}};
  t.pending=id;t.lastFind=day;
}
const foundToday=(t,day)=>Object.values(t.cp).some(e=>e.found===day);

// Gọi sau mọi thao tác đã áp dụng. Trả về các sự kiện mới để giao diện trình bày.
export function afterAction(original,s,action,d=new Date()){
  const day=today(d);
  const events={lit:0,chapter:null,find:null};
  const before=litOn(original,day),after=litOn(s,day);
  const focusBefore=Object.values(original.grants??{}).filter(g=>g.type==='focus').length;
  const focusAfter=Object.values(s.grants??{}).filter(g=>g.type==='focus').length;
  if(after>before){
    const t=ensure(s,day);
    events.lit=after-before;
    const firstToday=!t.lit.includes(day);
    if(firstToday){
      const previous=activeDays(s,day).at(-1);
      t.lit.push(day);t.lit=t.lit.slice(-400);
      // Một chương mới cho mỗi ngày có ít nhất một ngọn đèn. Ngày trống không mở, không dồn.
      const next=CHAPTERS[t.story.open.length];
      if(next){t.story.open.push({id:next.id,day});events.chapter=next.id;}
      const returned=Boolean(previous)&&daysBetween(previous,day)>=(CP['hoi-dau'].trigger.absentDays+1);
      // Không gặp kỳ ngộ cùng ngày mở chương đầu tiên.
      if(t.story.open.length>1&&!foundToday(t,day)){
        const id=eligible(s,t,day,{kind:'lit',returned});
        if(id){discover(t,id,day);events.find=id;}
      }
    }
  }
  if(focusAfter>focusBefore&&s.profile){
    const t=ensure(s,day);
    if(!foundToday(t,day)){
      const id=eligible(s,t,day,{kind:'focus'});
      if(id){discover(t,id,day);events.find=id;}
    }
  }
  return events;
}

const text=(v,max)=>String(v??'').trim().slice(0,max);
export function applyTuHanh(s,action,d=new Date()){
  const day=today(d);
  const t=ensure(s,day);
  switch(action.type){
    case 'storyRead':{
      if(!t.story.open.some(o=>o.id===action.id))throw Error('Chương này chưa mở.');
      if(t.story.read.includes(action.id))return null;
      t.story.read.push(action.id);
      return '';
    }
    case 'cpSeen':{
      const e=t.cp[action.id];
      if(!e)throw Error('Chưa gặp công pháp này.');
      if(e.seen&&t.pending!==action.id)return null;
      e.seen=true;if(t.pending===action.id)t.pending=null;
      return '';
    }
    case 'cpPractice':
    case 'cpUnpractice':{
      const e=t.cp[action.id];
      if(!e)throw Error('Chưa gặp công pháp này.');
      e.seen=true;if(t.pending===action.id)t.pending=null;
      const had=e.days.includes(day);
      if(action.type==='cpPractice'){
        if(had)return null;
        const beforeTier=tierOf(e.days.length);
        e.days.push(day);e.days=e.days.slice(-400);
        const tier=tierOf(e.days.length);
        return tier&&tier!==beforeTier?CP[action.id].name+' · '+tier.name+'.':'Đã ghi một ngày luyện '+CP[action.id].name+'.';
      }
      if(!had)return null;
      e.days=e.days.filter(x=>x!==day);
      return 'Đã bỏ ngày luyện hôm nay.';
    }
    case 'cpTool':{
      const e=t.cp[action.id],c=CP[action.id];
      if(!e||!c)throw Error('Chưa gặp công pháp này.');
      const fields=c.tool.fields??[];
      if(!fields.length)return null;
      const next={};
      for(const f of fields){const v=text(action.values?.[f.id],160);if(v)next[f.id]=v;}
      if(c.tool.type==='spacing'&&next.topic)next.start=validDay(action.values?.start)?action.values.start:(e.tool.start??day);
      e.tool=next;
      return 'Đã ghi lại.';
    }
    case 'ngamDen':{
      if(!t.ngam.includes(day)){t.ngam.push(day);t.ngam=t.ngam.slice(-400);}
      const line=text(action.line,280);
      if(line){
        const old=s.diary[day]??'';
        const next=old?(old+'\n'+line):line;
        if(next.length<=1400)s.diary[day]=next;
      }
      let find=null;
      if(!foundToday(t,day)){
        const id=eligible(s,t,day,{kind:'ngam'});
        if(id){discover(t,id,day);find=id;}
      }
      return {message:line?'Đã ghi một dòng cho hôm nay.':'',find};
    }
  }
  throw Error('Thao tác không hợp lệ.');
}

// Hồi Âm: lời người chơi tự viết trong Nhật ký quay lại đúng 7, 14, 30, 100 ngày hoặc một năm sau.
// Chỉ trình bày lại nguyên văn; không bình luận, không suy diễn (GAME_VISION §5).
export const ECHO_DAYS=[365,100,30,14,7];
export const ECHO_LABELS={7:'Bảy ngày trước',14:'Mười bốn ngày trước',30:'Ba mươi ngày trước',100:'Một trăm ngày trước',365:'Một năm trước'};
export function echoFor(s,day=today()){
  for(const n of ECHO_DAYS){
    const past=shiftDay(day,-n),text=String(s.diary?.[past]??'').trim();
    if(text)return {days:n,label:ECHO_LABELS[n],day:past,text:text.length>280?text.slice(0,279).trimEnd()+'…':text};
  }
  return null;
}

// Lịch ôn cho Ôn Cố Tri Tân: những ngày ôn tính từ ngày bắt đầu.
export function spacingDue(s,day=today()){
  const e=s.tuHanh?.cp?.['on-co'];
  if(!e?.tool?.topic||!e.tool.start)return null;
  const offset=daysBetween(e.tool.start,day);
  return CP['on-co'].tool.intervals.includes(offset)?{topic:e.tool.topic,offset}:null;
}

export function openChapters(s){
  const t=s.tuHanh;
  if(!t)return [];
  const read=new Set(t.story.read);
  return t.story.open.map(o=>({...CHAPTERS.find(c=>c.id===o.id),openedOn:o.day,read:read.has(o.id)}));
}
export const nextChapter=s=>CHAPTERS[s.tuHanh?.story.open.length??0]??null;
export const unreadCount=s=>openChapters(s).filter(c=>!c.read).length;

// Dữ liệu mặc định cho ô "Hôm nay bạn muốn làm gì?".
const FIELD_HINTS=[
  ['Học tập','đọc|học|ôn|sách|bài|tiếng|từ vựng|khóa học|nghiên cứu|luyện đề'],
  ['Sức khỏe','chạy|tập|đi bộ|bơi|yoga|ngủ|uống nước|thể dục|gym|giãn cơ|ăn|không ăn'],
  ['Công việc','làm|báo cáo|dự án|họp|email|khách|viết|code|thiết kế|nộp|dọn'],
  ['Tài chính','tiết kiệm|chi tiêu|ngân sách|đầu tư|tiền|ghi chép chi'],
  ['Quan hệ xã hội','gọi|gặp|nhắn|thăm|bố|mẹ|bạn|gia đình|con'],
  ['Tinh thần','thiền|nhật ký|tĩnh|hít thở|cầu nguyện|biết ơn'],
  ['Nghỉ ngơi','nghỉ|thư giãn|dạo']
].map(([field,words])=>[field,new RegExp('(^|[\\s,.;:!?(])('+words+')(?=$|[\\s,.;:!?)])','u')]);
export function quickTaskData(title){
  const clean=String(title??'').trim().replace(/\s+/g,' ').slice(0,100);
  const lower=clean.toLocaleLowerCase('vi');
  const field=FIELD_HINTS.find(([,re])=>re.test(lower))?.[0]??'Kỷ luật';
  return {title:clean,field,period:'daily',priority:'Vừa',difficulty:1,mode:'check',target:1,minutes:0,
    notes:'',description:'',start:'',due:'',horizon:'custom'};
}

// Kiểm tra dữ liệu khi nạp bản lưu.
export function validTuHanh(s){
  const t=s.tuHanh;
  if(t===undefined)return true;
  const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const days=a=>Array.isArray(a)&&a.length<=400&&a.every(validDay);
  if(!obj(t)||t.v!==1||!validDay(t.since)||!days(t.lit)||!days(t.ngam)||!obj(t.story)||!obj(t.cp)||!obj(t.flags??{}))return false;
  if(!Array.isArray(t.story.open)||t.story.open.length>CHAPTERS.length||
    !t.story.open.every((o,i)=>obj(o)&&o.id===CHAPTERS[i].id&&validDay(o.day)))return false;
  const open=new Set(t.story.open.map(o=>o.id));
  if(!Array.isArray(t.story.read)||!t.story.read.every(id=>CHAPTER_IDS.has(id)&&open.has(id))||new Set(t.story.read).size!==t.story.read.length)return false;
  for(const [id,e] of Object.entries(t.cp)){
    if(!CP[id]||!obj(e)||!validDay(e.found)||typeof e.seen!=='boolean'||!days(e.days)||new Set(e.days).size!==e.days.length||!obj(e.tool))return false;
    for(const [k,v] of Object.entries(e.tool))if(typeof v!=='string'||v.length>160||(k==='start'&&!validDay(v)))return false;
  }
  if(t.pending!==null&&!Object.hasOwn(t.cp,t.pending))return false;
  if(t.lastFind!==null&&!validDay(t.lastFind))return false;
  return true;
}
