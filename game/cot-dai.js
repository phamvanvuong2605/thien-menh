// MD3a · Cốt Đài — nghi thức Khắc Cốt Bốc. Không phụ thuộc DOM.
//
// Ranh giới dữ liệu:
//  - Bản lưu chính chỉ được đọc ở đây. Mọi vết nứt suy ra từ khoản thưởng `focus:<id>` đã ghi một lần.
//  - Nghi thức (mệnh từ, Thời Triệu, Chướng Triệu, giờ bắt đầu phiên) nằm ở khóa riêng RITUAL_KEY.
//    Xóa khóa này thì game chính không đổi; chỉ mất Chân Văn và lỗ đã gieo.
//  - Không có bộ đếm thưởng thứ hai: Căn cốt, Hồn văn và Cốt Dư được tính lại từ hai nguồn trên mỗi lần đọc.
import {available,current,dayDate,isRest,safeId,shiftDay,smallText,today,validDay} from './tasks.js';

export const RITUAL_KEY='thien-menh.cot-dai';
export const RITUAL_VERSION=2;
export const MAX_SEEDS=3;
export const MAX_HOLES=6;
const KEEP_DAYS=120,KEEP_STARTS=400,KEEP_MARKS=3660;
// Ấn ký (v2): sổ đóng dấu chỉ thêm, giữ ngày đã khắc và Chân Văn sau khi chi tiết cũ bị cắt tỉa
// hoặc việc gốc bị xóa. 'c' = ngày đã khắc, 't' = Chân Thời, 'g' = Chân Chướng.
const MARK=/^c?t?g?$/;
// Chân Thời: bắt đầu từ 15 phút trước đến 45 phút sau giờ đã đoán.
export const TIME_EARLY=15,TIME_LATE=45;

export const OBSTACLES={
  distract:{name:'Phân tâm',hint:'Điện thoại, tin nhắn hoặc mạng xã hội kéo đi.'},
  tired:{name:'Mệt mỏi',hint:'Đầu nặng, khó giữ nhịp.'},
  interrupt:{name:'Việc chen ngang',hint:'Người hoặc việc khác cắt ngang.'},
  delay:{name:'Ngại bắt đầu',hint:'Biết việc cần làm nhưng chần chừ.'},
};
export const ANSWERS={
  pause:{name:'Nghỉ ngắn rồi tiếp tục'},
  away:{name:'Cất nguồn phân tâm ra xa'},
  five:{name:'Chỉ bắt đầu năm phút'},
  place:{name:'Đổi chỗ, đổi tư thế'},
};
export const VERDICTS={
  calm:{name:'Không đến',line:'Trở ngại không đến. Xương giữ nét lặng.'},
  met:{name:'Đến, đã đáp',line:'Trở ngại đến và đã được đáp. Chân Văn khắc thành.'},
  open:{name:'Đến, chưa đáp',line:'Trở ngại đến. Xương ghi lại để lần sau đáp sớm hơn.'},
};
// Căn cốt tăng theo số ngày đã khắc, không theo số phút, không suy giảm.
export const TIERS=[
  {days:0,name:'Phàm Cốt',line:'Xương chưa mang dấu.'},
  {days:1,name:'Khai Cốt',line:'Vết nứt đầu tiên đã mở.'},
  {days:3,name:'Ngưng Cốt',line:'Hồn văn bắt đầu tụ trong tủy.'},
  {days:7,name:'Ngọc Cốt',line:'Xương trong như ngọc, ánh lên khi thi pháp.'},
  {days:14,name:'Linh Cốt',line:'Xương có linh, tự ngân khi chủ nhân nhập định.'},
  {days:30,name:'Huyền Cốt',line:'Cốt đạo thành nền, mỗi chiêu đều mang dấu riêng.'},
];
export const COT_DU_MAX=2;
// Phiên ngắn hơn mức này chỉ để lại vết xém: không nứt, không Cốt Dư, không Chân Thời.
export const CRACK_MIN=5;

const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const timestamp=n=>int(n,1,8640000000000000);
const hourValue=h=>h===null||(typeof h==='number'&&Number.isInteger(h*4)&&h>=0&&h<24);

export const freshRitual=()=>({version:RITUAL_VERSION,days:{},starts:{},marks:{}});

function validSeedDay(day,row){
  return validDay(day)&&object(row)&&timestamp(row.at)&&
    Array.isArray(row.seeds)&&row.seeds.length<=MAX_SEEDS&&
    row.seeds.every(seed=>object(seed)&&safeId(seed.task)&&smallText(seed.title,100))&&
    new Set(row.seeds.map(seed=>seed.task)).size===row.seeds.length&&
    hourValue(row.hour??null)&&
    (row.obstacle===undefined||row.obstacle===null||Object.hasOwn(OBSTACLES,row.obstacle))&&
    (row.answer===undefined||row.answer===null||Object.hasOwn(ANSWERS,row.answer))&&
    (row.verdict===undefined||row.verdict===null||Object.hasOwn(VERDICTS,row.verdict)&&Boolean(row.obstacle));
}
function validStart(id,row){
  return /^[A-Za-z0-9_-]{1,80}$/.test(id)&&object(row)&&timestamp(row.at)&&validDay(row.day)&&
    (row.hole===null||safeId(row.hole))&&hourValue(row.hour??null)&&
    (row.seededAt===undefined||timestamp(row.seededAt));
}
function validBody(r){
  return object(r.days)&&object(r.starts)&&
    Object.keys(r.days).length<=KEEP_DAYS+2&&Object.keys(r.starts).length<=KEEP_STARTS+2&&
    Object.entries(r.days).every(([day,row])=>validSeedDay(day,row))&&
    Object.entries(r.starts).every(([id,row])=>validStart(id,row));
}
const validMarks=m=>object(m)&&Object.keys(m).length<=KEEP_MARKS+2&&
  Object.entries(m).every(([day,v])=>validDay(day)&&typeof v==='string'&&v.length>0&&MARK.test(v));
export function validRitual(r){
  return object(r)&&r.version===RITUAL_VERSION&&validBody(r)&&validMarks(r.marks);
}
// Đọc khóa riêng. Bản v1 (MD3a) được nâng lên v2 với sổ Ấn ký rỗng; dấu sẽ được đóng lại từ dữ liệu còn giữ.
// Dữ liệu hỏng không chặn trang: trả nghi thức mới và báo `broken` để giữ bản gốc.
export function readRitual(raw){
  if(raw===null||raw===undefined)return {ritual:freshRitual(),broken:false,migrated:false};
  try{
    const r=JSON.parse(raw);
    if(validRitual(r))return {ritual:r,broken:false,migrated:false};
    if(object(r)&&r.version===1&&validBody(r)&&r.marks===undefined)
      return {ritual:{version:RITUAL_VERSION,days:r.days,starts:r.starts,marks:{}},broken:false,migrated:true};
  }catch{}
  return {ritual:freshRitual(),broken:true,migrated:false};
}
function prune(r){
  const days=Object.keys(r.days).sort();
  for(const day of days.slice(0,Math.max(0,days.length-KEEP_DAYS)))delete r.days[day];
  const starts=Object.entries(r.starts).sort((a,b)=>a[1].at-b[1].at);
  for(const [id] of starts.slice(0,Math.max(0,starts.length-KEEP_STARTS)))delete r.starts[id];
  const marks=Object.keys(r.marks??{}).sort();
  for(const day of marks.slice(0,Math.max(0,marks.length-KEEP_MARKS)))delete r.marks[day];
  return r;
}

// Việc có thể gieo hôm nay: mọi mục tiêu đang trong lịch, kể cả việc đã xong (lỗ sẽ hiện là đã Ứng).
export function sowable(s,d=new Date()){
  return (s.tasks??[]).filter(task=>available(task,d,s)).map(task=>({
    task:task.id,title:task.title,done:Boolean(current(s,task,d)),minutes:(task.mode??'')==='minutes'}));
}

// Gieo Cốt: ghi mệnh từ và Tứ Triệu của hôm nay. Có thể gieo lại; vết nứt đã có giữ ảnh chụp lúc nung.
export function sow(ritual,s,input,d=new Date()){
  const day=today(d);
  const options=new Map(sowable(s,d).map(row=>[row.task,row]));
  const ids=[...new Set(Array.isArray(input.tasks)?input.tasks:[])];
  if(ids.length>MAX_SEEDS)throw Error('Mỗi ngày gieo tối đa '+MAX_SEEDS+' mệnh từ.');
  if(ids.some(id=>!options.has(id)))throw Error('Chỉ gieo được việc đang trong lịch hôm nay.');
  const hour=input.hour===undefined?null:input.hour;
  if(!hourValue(hour))throw Error('Chọn giờ theo nấc 15 phút.');
  const obstacle=input.obstacle||null,answer=obstacle?(input.answer||null):null;
  if(obstacle&&!Object.hasOwn(OBSTACLES,obstacle)||answer&&!Object.hasOwn(ANSWERS,answer))throw Error('Chọn trở ngại và cách đáp trong danh sách.');
  if(!ids.length&&hour===null&&!obstacle)throw Error('Gieo ít nhất một mệnh từ hoặc một triệu.');
  const r=structuredClone(ritual);
  const before=r.days[day];
  r.days[day]={at:d.getTime(),seeds:ids.map(id=>({task:id,title:options.get(id).title})),hour,obstacle,answer,
    verdict:before?.obstacle===obstacle?before?.verdict??null:null};
  return prune(r);
}

// Ghi giờ bắt đầu phiên và ảnh chụp triệu lúc nung. Gọi ngay sau focusStart thành công.
export function noteStart(ritual,timerId,hole,d=new Date()){
  if(ritual.starts[timerId])return ritual;
  const r=structuredClone(ritual),day=today(d),seed=r.days[day];
  r.starts[timerId]={at:d.getTime(),day,hole:hole??null,hour:seed?.hour??null,...(seed?{seededAt:seed.at}:{})};
  return prune(r);
}

// Chướng Triệu buổi tối: một chạm, không lựa chọn nào làm người chơi thiệt.
export function judge(ritual,day,verdict,d=new Date()){
  if(!Object.hasOwn(VERDICTS,verdict))throw Error('Chọn một trong ba lời đáp.');
  if(day!==today(d)&&day!==shiftDay(today(d),-1))throw Error('Chỉ đáp Chướng Triệu của hôm nay hoặc hôm qua.');
  const row=ritual.days[day];
  if(!row?.obstacle)throw Error('Hôm ấy chưa gieo Chướng Triệu.');
  const r=structuredClone(ritual);
  r.days[day].verdict=verdict;
  return r;
}

// Chân Thời khi phiên được nung sau lúc gieo và bắt đầu trong khung giờ đã đoán.
export function trueTime(start){
  if(!start||start.hour===null||start.hour===undefined||!start.seededAt||start.seededAt>start.at)return false;
  const at=new Date(start.at),clock=at.getHours()*60+at.getMinutes(),target=start.hour*60;
  // Khoảng cách vòng trên mặt đồng hồ 24 giờ, để khung giờ qua nửa đêm khớp với windowLabel.
  const diff=((clock-target)%1440+2160)%1440-720;
  return diff>=-TIME_EARLY&&diff<=TIME_LATE;
}
export const hourLabel=h=>String(Math.floor(h)).padStart(2,'0')+'h'+String(Math.round(h%1*60)).padStart(2,'0');
export function windowLabel(h){
  const from=(h*60-TIME_EARLY+1440)%1440,to=(h*60+TIME_LATE)%1440;
  return hourLabel(from/60)+'–'+hourLabel(to/60);
}

// --- Dựng xương từ dữ liệu ---
const focusGrants=s=>Object.entries(s.grants??{}).filter(([id,g])=>g.type==='focus'&&id.startsWith('focus:')&&(g.seconds??g.minutes*60)>0);
export function hash(text){
  let h=2166136261;
  for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}
  return h>>>0;
}
export function random(seed){
  let a=seed>>>0;
  return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
}

// Mỗi ngày là một mảnh xương bả vai. Lỗ khoét = mệnh từ đã gieo, sau đó là phiên tự do.
export function boneOf(s,ritual,day){
  const seedRow=ritual.days[day]??null;
  const holes=(seedRow?.seeds??[]).map(seed=>({task:seed.task,title:seed.title,seeded:true,cracks:[]}));
  const cracks=[],scorches=[];
  for(const [id,g] of focusGrants(s)){
    if(g.day!==day)continue;
    const timer=id.slice(6),start=ritual.starts[timer]??null;
    const minutes=g.minutes??Math.floor(g.seconds/60);
    (minutes<CRACK_MIN?scorches:cracks).push({id,timer,minutes,seconds:g.seconds??minutes*60,task:start?.hole??g.task??null,title:g.taskTitle??'',
      startedAt:start?.at??null,trueTime:trueTime(start),seed:hash(id),method:g.method??null});
  }
  cracks.sort((a,b)=>(a.startedAt??0)-(b.startedAt??0)||a.id.localeCompare(b.id));
  for(const crack of cracks){
    let hole=crack.task?holes.find(h=>h.task===crack.task):null;
    if(!hole&&holes.length<MAX_HOLES){
      hole={task:crack.task,title:crack.title||'Phiên tự do',seeded:false,cracks:[]};
      holes.push(hole);
    }
    (hole??holes.at(-1)).cracks.push(crack);
  }
  const date=dayDate(day);
  for(const hole of holes){
    const task=hole.task&&s.tasks?.find(t=>t.id===hole.task);
    hole.fulfilled=Boolean(task&&current(s,task,date))||hole.cracks.length>0;
  }
  const chanThoi=cracks.some(c=>c.trueTime);
  const chanChuong=seedRow?.verdict==='met';
  return {day,rest:isRest(s,day),seed:seedRow,holes,cracks,scorches,
    chanThoi,chanChuong,
    carved:cracks.length>0||holes.some(h=>h.seeded&&h.fulfilled),
    minutes:cracks.reduce((n,c)=>n+c.minutes,0)};
}

// Ngày có dấu: ngày có vết nứt hoặc có mệnh từ đã Ứng.
function carvedDays(s,ritual){
  const days=new Set(focusGrants(s).filter(([,g])=>(g.minutes??Math.floor(g.seconds/60))>=CRACK_MIN).map(([,g])=>g.day));
  for(const [day,row] of Object.entries(ritual.days)){
    if(days.has(day))continue;
    const date=dayDate(day);
    if(row.seeds.some(seed=>{const task=s.tasks?.find(t=>t.id===seed.task);return task&&current(s,task,date);}))days.add(day);
  }
  return days;
}
export function tierOf(days){
  let i=0;
  while(i+1<TIERS.length&&days>=TIERS[i+1].days)i++;
  return {index:i,...TIERS[i],next:TIERS[i+1]??null};
}
// Hoán Cốt: sức mạnh tích lũy suy ra từ dữ liệu, tính lại mỗi lần.
// Dấu quan sát được từ dữ liệu đang còn: {ngày: 'c'|'ct'|...}.
function observedMarks(s,ritual){
  const out={};
  const add=(day,flag)=>{if(!(out[day]??'').includes(flag))out[day]=order((out[day]??'')+flag);};
  const live=carvedDays(s,ritual);
  for(const day of live)add(day,'c');
  for(const day of new Set([...live,...Object.keys(ritual.days)])){
    const bone=boneOf(s,ritual,day);
    if(bone.chanThoi)add(day,'t');
    if(bone.chanChuong)add(day,'g');
  }
  return out;
}
const order=v=>['c','t','g'].filter(f=>v.includes(f)).join('');
// Đóng Ấn ký: hợp dấu đang quan sát vào sổ chỉ thêm. Trả lại chính `ritual` nếu không có dấu mới.
export function sealMarks(ritual,s){
  const seen=observedMarks(s,ritual);
  let next=null;
  for(const [day,flags] of Object.entries(seen)){
    const old=ritual.marks?.[day]??'',merged=order(old+flags);
    if(merged===old)continue;
    next??=structuredClone(ritual);
    next.marks??={};
    next.marks[day]=merged;
  }
  return next?prune(next):ritual;
}
// Sổ Ấn ký đầy đủ (đã đóng + đang quan sát): {ngày: 'c'|'ct'|...}. Dùng chung cho Hoán Cốt và Cốt Văn.
export function allMarks(s,ritual){
  const seen=observedMarks(s,ritual);
  const all={...ritual.marks};
  for(const [day,flags] of Object.entries(seen))all[day]=order((all[day]??'')+flags);
  return all;
}
export function growthOf(s,ritual,d=new Date()){
  const all=allMarks(s,ritual);
  const days=Object.keys(all).filter(day=>all[day].includes('c')).sort();
  let honVan=0;
  const lines=[];
  for(const day of Object.keys(all).sort()){
    if(all[day].includes('t')){honVan++;lines.push({day,kind:'thoi'});}
    if(all[day].includes('g')){honVan++;lines.push({day,kind:'chuong'});}
  }
  lines.sort((a,b)=>a.day.localeCompare(b.day));
  const todayBone=boneOf(s,ritual,today(d));
  return {canCot:days.length,tier:tierOf(days.length),honVan,lines,
    cotDu:Math.min(COT_DU_MAX,todayBone.cracks.length),today:todayBone};
}
export function recentBones(s,ritual,d=new Date(),count=7){
  const end=today(d);
  return Array.from({length:count},(_,i)=>boneOf(s,ritual,shiftDay(end,i-count+1)));
}

// --- Hình học vết nứt (tọa độ chuẩn hóa của mặt xương, gốc tại lỗ) ---
// Thân nứt dài theo căn bậc hai số phút (có trần), nhánh ngang theo mỗi 15 phút, nhánh Chân Thời mang hồn văn.
export function crackShape(crack){
  const rand=random(crack.seed);
  const minutes=Math.max(1,crack.minutes);
  const length=Math.min(1,0.25+Math.sqrt(minutes/120)*0.75);
  const segments=4+Math.round(length*6);
  const lean=(rand()-0.5)*0.9;
  const trunk=[[0,0]];
  let x=0,y=0,angle=Math.PI/2+lean*0.5;
  for(let i=1;i<=segments;i++){
    angle+=(rand()-0.5)*0.8;
    angle=Math.max(Math.PI*0.2,Math.min(Math.PI*0.8,angle));
    const step=length/segments;
    x+=Math.cos(angle)*step*0.6;y+=Math.sin(angle)*step;
    trunk.push([x,y]);
  }
  const branchCount=Math.min(4,Math.floor(minutes/15));
  const branches=[];
  for(let b=0;b<branchCount+(crack.trueTime?1:0);b++){
    const jade=crack.trueTime&&b===branchCount;
    const from=1+Math.floor(rand()*(trunk.length-2));
    const side=(b+(crack.seed&1))%2?1:-1;
    const pts=[trunk[from]];
    let [bx,by]=trunk[from],ba=side>0?-0.15+rand()*0.3:Math.PI+0.15-rand()*0.3;
    const len=(jade?0.32:0.14+rand()*0.16)*(0.6+length*0.4);
    for(let k=1;k<=3;k++){
      ba+=(rand()-0.5)*0.6;
      bx+=Math.cos(ba)*len/3;by+=Math.sin(ba)*len/3*0.7+len*0.04;
      pts.push([bx,by]);
    }
    branches.push({points:pts,jade});
  }
  return {trunk,branches,length};
}
// Chân Văn cách điệu: nét khắc theo tinh thần giáp cốt, không chép chữ cổ thật.
export function glyphStrokes(seed,kind){
  const rand=random(seed^(kind==='thoi'?0x51:0xa7));
  const strokes=[];
  strokes.push(kind==='thoi'?[[0,-1],[0,1]]:[[-0.8,0],[0.8,0]]);
  const count=2+Math.floor(rand()*3);
  for(let i=0;i<count;i++){
    const y=-0.8+rand()*1.6,x=-0.7+rand()*1.4;
    strokes.push(rand()<0.5?[[x-0.35,y],[x+0.35,y+(rand()-0.5)*0.3]]:[[x,y-0.35],[x+(rand()-0.5)*0.3,y+0.35]]);
  }
  return strokes;
}
