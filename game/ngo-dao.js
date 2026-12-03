// MD3a.3 · Cốt Đài Ngộ Đạo — Đạo Trình, Lời Khấn, Chiêm từ và lời Quy Lão. Không phụ thuộc DOM, không ghi dữ liệu.
//
// Ranh giới pha A:
//  - Chỉ ĐỌC bản lưu chính và nghi thức v2 (game/cot-dai.js). Không thêm trường, không đổi schema, không cấp thưởng.
//  - Thiết lập giao diện (mức lời dẫn, âm lượng nhạc, số lần đã nghe một lời) ở khóa riêng UI_KEY.
//    Khóa này không chứa tiến trình: xóa đi chỉ đưa thiết lập về mặc định.
import {ANSWERS,OBSTACLES,VERDICTS,boneOf,hourLabel,sowable,trueTime,windowLabel,TIME_EARLY,TIME_LATE,hash} from './cot-dai.js';
import {hourOf,shichenOf} from './cot-dai-sky.js';
import {dayDate,shiftDay,today} from './tasks.js';
import {GUIDE_MODES,LINES} from './ngo-dao-content.js';

export const UI_KEY='thien-menh.cot-dai.ui';
export const UI_VERSION=1;
const SAID_MAX=99;

const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;

export const freshUi=()=>({version:UI_VERSION,guide:'full',music:60,focusMusic:'off',sfx:true,said:{}});
// Đọc thiết lập giao diện. Trường hỏng thay bằng mặc định; khóa lời lạ bị bỏ, không ném lỗi.
export function readUi(raw){
  const base=freshUi();
  let v=null;
  try{v=raw==null?null:JSON.parse(raw);}catch{v=null;}
  if(!object(v))return base;
  const said={};
  if(object(v.said))for(const [id,n] of Object.entries(v.said))if(Object.hasOwn(LINES,id)&&int(n,0,SAID_MAX))said[id]=n;
  return {version:UI_VERSION,
    guide:Object.hasOwn(GUIDE_MODES,v.guide)?v.guide:base.guide,
    music:int(v.music,0,100)?v.music:base.music,
    focusMusic:['off','soft'].includes(v.focusMusic)?v.focusMusic:base.focusMusic,
    sfx:typeof v.sfx==='boolean'?v.sfx:base.sfx,
    said};
}
export const noteSaid=(ui,id)=>Object.hasOwn(LINES,id)?{...ui,said:{...ui.said,[id]:Math.min(SAID_MAX,(ui.said[id]??0)+1)}}:ui;

const clockOf=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+'h'+String(d.getMinutes()).padStart(2,'0');};
export const dayLabel=day=>{const d=dayDate(day);return d.getDate()+'/'+(d.getMonth()+1);};

// --- Đạo Trình: bước có ích tiếp theo. Chỉ gợi ý, không khóa chức năng nào. ---
// Nghiệm được: Chướng Triệu hôm nay hoặc đúng hôm qua (giới hạn của judge v2), chưa có lời đáp.
export function owedDay(ritual,now=new Date()){
  const day=today(now),yesterday=shiftDay(day,-1);
  return [yesterday,day].find(d=>ritual.days[d]?.obstacle&&!ritual.days[d].verdict)??null;
}
export function daoState(s,ritual,now=new Date()){
  if(!s?.profile)return {id:'none',owed:null,reflectFirst:false};
  const t=s.timer,day=today(now),hour=hourOf(now);
  const owed=owedDay(ritual,now);
  if(t?.phase==='focus'&&t.status==='review')return {id:'review',owed,reflectFirst:false};
  if(t)return {id:'running',owed,reflectFirst:false};
  const bone=boneOf(s,ritual,day),seed=ritual.days[day]??null;
  let id;
  if(bone.cracks.length||bone.scorches.length)id='carved';
  else if(seed)id='seeded';
  else if(bone.rest)id='rest';
  else id='unseeded';
  // Nghiệm lên trước khi là lời dự liệu của hôm qua (hạn chót là hết hôm nay), hoặc khi hôm nay đã tối.
  // Phiên xong giữa ngày chưa phải lúc nghiệm: trở ngại vẫn có thể đến trước khi ngày khép lại.
  const reflectFirst=Boolean(owed)&&(owed!==day||hour>=18);
  return {id,owed,reflectFirst,seed,bone};
}
// Đang trong khung giờ hẹn (để gợi "nhóm lửa lúc này là vừa").
export function inWindow(hour,now=new Date()){
  if(hour==null)return false;
  const clock=now.getHours()*60+now.getMinutes();
  const diff=((clock-hour*60)%1440+2160)%1440-720;
  return diff>=-TIME_EARLY&&diff<=TIME_LATE;
}

// --- Lời Khấn: câu do người chơi ghép bằng chạm, đọc từ hàng nghi thức v2 ---
export function vowParts(row){
  if(!row)return null;
  return {tasks:(row.seeds??[]).map(x=>x.title),hour:row.hour??null,
    obstacle:row.obstacle?OBSTACLES[row.obstacle].name:null,answer:row.answer?ANSWERS[row.answer].name:null};
}
const joinTitles=list=>list.length<=1?list.join(''):list.slice(0,-1).join(', ')+' và '+list.at(-1);
export function vowSentence(row){
  const p=vowParts(row);
  if(!p)return '';
  const out=[];
  out.push(p.tasks.length?'Hôm nay, ta muốn khắc “'+joinTitles(p.tasks)+'”.':'Hôm nay, ta chưa chọn việc.');
  if(p.hour!==null)out.push('Ta dự kiến bắt đầu lúc '+hourLabel(p.hour)+', giờ '+shichenOf(p.hour).name+'.');
  if(p.obstacle)out.push('Nếu '+p.obstacle.toLowerCase()+' đến, '+(p.answer?'ta sẽ '+lowerFirst(p.answer)+'.':'ta sẽ ghi lại.'));
  return out.join(' ');
}
const lowerFirst=t=>t.charAt(0).toLowerCase()+t.slice(1);

// Khấn như hôm qua: lấy lời khấn gần nhất trong bảy ngày, chỉ giữ việc còn trong lịch hôm nay.
// Trả về bản nháp để người chơi xem/sửa rồi tự khấn. Không sao chép verdict, giờ bắt đầu, thưởng hay dấu khắc.
export function repeatCandidate(s,ritual,now=new Date()){
  const day=today(now);
  if(!s?.profile||ritual.days[day])return null;
  const options=new Set(sowable(s,now).map(o=>o.task));
  for(let back=1;back<=7;back++){
    const from=shiftDay(day,-back),row=ritual.days[from];
    if(!row)continue;
    const tasks=row.seeds.map(x=>x.task).filter(id=>options.has(id));
    const draft={from,tasks,titles:row.seeds.filter(x=>options.has(x.task)).map(x=>x.title),
      hour:row.hour??null,obstacle:row.obstacle??null,answer:row.obstacle?row.answer??null:null};
    if(!tasks.length&&draft.hour===null&&!draft.obstacle)return null;
    return draft;
  }
  return null;
}

// --- Chiêm từ: đọc một vết nứt từ dữ liệu thật. Nói theo khoảng giờ, không khẳng định đúng từng phút. ---
export function readingOf(crack,start){
  if(!start)return {kind:'outside_ritual',text:'Phiên mở ngoài Cốt Đài, không mang lời hẹn.'};
  const at=clockOf(start.at);
  if(start.hour==null)return {kind:'nohour',at,text:'Bắt đầu '+at+'. Không hẹn giờ nên không đọc Thời Triệu.'};
  if(!start.seededAt||start.seededAt>start.at)return {kind:'late_vow',at,text:'Bắt đầu '+at+', trước lúc khấn, nên chưa tính Chân Thời.'};
  if(crack?.trueTime??trueTime(start))return {kind:'true',at,text:'Bắt đầu '+at+', trong khoảng hẹn '+windowLabel(start.hour)+'. Chân Thời.'};
  return {kind:'outside',at,text:'Bắt đầu '+at+', ngoài khoảng hẹn '+windowLabel(start.hour)+'.'};
}

// Câu giáp cốt của một ngày: bốn phần, phần nào chưa có dữ liệu thì để null (không bịa).
export function daySentence(s,ritual,day){
  const bone=boneOf(s,ritual,day),row=ritual.days[day]??null;
  const first=[row?.at,...bone.cracks.map(c=>c.startedAt)].filter(Boolean).sort((a,b)=>a-b)[0];
  const tien='Ngày '+dayLabel(day)+(first?', giờ '+shichenOf(hourOf(new Date(first))).name:'')+(bone.rest?', ngày nghỉ':'')+'.';
  const menh=row?vowSentence(row):null;
  const readings=bone.cracks.map(c=>({title:titleOf(bone,c),minutes:c.minutes,trueTime:c.trueTime,...readingOf(c,ritual.starts[c.timer]??null)}));
  let chiem=null;
  if(bone.cracks.length||bone.scorches.length){
    const parts=[];
    if(bone.cracks.length)parts.push(bone.cracks.length+' vết nứt, '+bone.minutes+' phút');
    if(bone.scorches.length)parts.push(bone.scorches.length+' vết xém');
    const jade=bone.cracks.filter(c=>c.trueTime).length;
    chiem=parts.join(', ')+(jade?', '+jade+' nhánh ngọc Chân Thời':'')+'.';
  }
  let nghiem=null;
  if(row?.obstacle){
    const o=OBSTACLES[row.obstacle].name;
    nghiem=row.verdict?{calm:o+' không đến.',met:o+' đã đến, ta đã đáp'+(row.answer?' bằng cách '+lowerFirst(ANSWERS[row.answer].name):'')+'.',open:o+' đã đến, lần này chưa đáp.'}[row.verdict]:null;
  }
  return {day,tien,menh,chiem,readings,nghiem,pending:Boolean(row?.obstacle&&!row.verdict),bone};
}
const titleOf=(bone,c)=>bone.holes.find(h=>h.cracks.includes(c))?.title||'Phiên tự do';

// --- Thiên Bàn học giờ: tổng hợp giờ bắt đầu thật trong N ngày, bỏ bản ghi thiếu ---
export function habitOf(ritual,now=new Date(),days=14){
  const from=shiftDay(today(now),-(days-1));
  const bins=new Map(),pairs=[];
  const firstOfDay=new Map();
  for(const start of Object.values(ritual.starts)){
    if(start.day<from||start.day>today(now))continue;
    const d=new Date(start.at),h=Math.floor((d.getHours()+d.getMinutes()/60)*2)/2;
    bins.set(h,(bins.get(h)??0)+1);
    if(start.hour!=null&&start.seededAt&&start.seededAt<=start.at){
      const old=firstOfDay.get(start.day);
      if(!old||start.at<old.at)firstOfDay.set(start.day,start);
    }
  }
  for(const start of firstOfDay.values()){
    const d=new Date(start.at),clock=d.getHours()*60+d.getMinutes();
    pairs.push({day:start.day,offset:((clock-start.hour*60)%1440+2160)%1440-720,within:trueTime(start)});
  }
  pairs.sort((a,b)=>a.day.localeCompare(b.day));
  const offsets=pairs.map(p=>p.offset).sort((a,b)=>a-b);
  const median=offsets.length?offsets[Math.floor((offsets.length-1)/2)]:null;
  return {halo:[...bins].map(([hour,n])=>({hour,n})).sort((a,b)=>a.hour-b.hour),
    pairs:pairs.length,within:pairs.filter(p=>p.within).length,median};
}
// Một câu nhận định khi đủ dữ liệu (≥3 lần hẹn có giờ thật). Không gán phẩm chất.
export function habitLine(h){
  if(!h||h.pairs<3)return null;
  let drift='';
  if(h.median!==null&&Math.abs(h.median)>=20){
    const m=Math.round(Math.abs(h.median)/5)*5;
    drift=' Thường ngươi bắt đầu '+(h.median>0?'muộn':'sớm')+' hơn giờ hẹn khoảng '+m+' phút; có thể thử hẹn '+(h.median>0?'muộn':'sớm')+' hơn một chút.';
  }
  return {N:String(h.pairs),K:String(h.within),'lệch':drift};
}

// --- Lời Quy Lão ---
const fill=(text,vars)=>{
  let missing=false;
  const out=text.replace(/\[([^\]]+)\]/g,(_,k)=>{const v=vars?.[k];if(v===undefined||v===null||v===''&&k!=='lệch'){missing=true;return '';}return String(v);});
  return missing?null:out;
};
// Chọn câu cho một sự kiện. auto=true: tôn trọng mức lời dẫn, `once` và lặng khi đang tập trung.
// auto=false (người chơi chạm hỏi): luôn trả lời, kể cả khi Im lặng.
export function lineFor(id,{ui,vars={},auto=true,day=today()}={}){
  const L=LINES[id];
  if(!L)return null;
  const mode=ui?.guide??'full';
  if(auto){
    if(!L.modes.includes(mode))return null;
    if(L.once&&(ui?.said?.[id]??0)>0)return null;
  }
  const text=L.text[hash(day+id)%L.text.length];
  const out=fill(text,vars)??(L.fallback?fill(L.fallback,vars):null);
  return out?{id,text:out}:null;
}
// Câu theo trạng thái Đạo Trình, kèm biến đã xác thực.
export function stateLine(st,s,ritual,{ui,auto=true,now=new Date(),repeat=null}={}){
  const day=today(now),opt={ui,auto,day};
  if(st.id==='none')return lineFor('none',opt);
  if(st.id==='running')return auto?null:lineFor('running',{...opt,auto:false});
  if(st.id==='review')return lineFor('review',opt);
  if(st.reflectFirst){
    const row=ritual.days[st.owed];
    return lineFor('reflect',{...opt,vars:{'trở ngại':OBSTACLES[row.obstacle].name}});
  }
  if(st.id==='rest')return lineFor('rest',opt);
  if(st.id==='unseeded'){
    if(repeat?.titles?.length)return lineFor('repeat_offer',{...opt,vars:{'ngày cũ':dayLabel(repeat.from),'việc cũ':repeat.titles[0]}})??lineFor('unseeded',opt);
    return lineFor('unseeded',opt);
  }
  if(st.id==='seeded'){
    const h=st.seed?.hour;
    if(h==null)return lineFor('seeded_no_time',opt);
    if(inWindow(h,now))return lineFor('seeded_window',{...opt,vars:{khung:windowLabel(h)}});
    return lineFor('seeded_time',{...opt,vars:{'giờ hẹn':hourLabel(h),khung:windowLabel(h)}});
  }
  return lineFor('carved',opt);
}
// Câu sau khi xác nhận một phiên: ưu tiên dấu đáng chú ý (Chân Thời lần đầu, vết xém), rồi tới tổng kết.
export function resultLine({crack,scorch,start,title,minutes},{ui,now=new Date()}={}){
  const opt={ui,auto:true,day:today(now)};
  if(scorch)return lineFor('short_session',opt);
  if(crack?.trueTime)return lineFor('true_time',opt)??lineFor('true_time_again',opt)??lineFor('finish',{...opt,vars:{'thời lượng':minutes+' phút','việc':title}});
  const r=crack&&start?readingOf(crack,start):null;
  if(r?.kind==='outside')return lineFor('outside_time',{...opt,vars:{'giờ thật':r.at}})??lineFor('finish',{...opt,vars:{'thời lượng':minutes+' phút','việc':title}});
  return lineFor('finish',{...opt,vars:{'thời lượng':minutes?minutes+' phút':null,'việc':title||null}});
}
export {VERDICTS};
