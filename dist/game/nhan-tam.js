// Nhân Tâm: vượt ngưỡng khởi hành (Khởi thế 2 phút), trở lại không mặc cảm (Hồi đầu),
// và thấu kính nhịp ngày trung thực từ dữ kiện thật (Thiên Cơ).
// Quy tắc độc lập DOM. Không đọc nhật ký, không phán xét, không suy diễn cảm xúc (GAME_VISION §4, §7).
import {daysBetween,today} from './tasks.js';
import {NGAM_DEN_HOUR,lampCount,litOn} from './tu-hanh.js';
import {SPARK_MINUTES,estimateOf,itemOf,paceOf,plannedDay,shelves} from './dong-ngay.js';

export {SPARK_MINUTES};
export const HEAVY_MINUTES=45;
export const FRICTION_THRESHOLD=2;
export const ABSENT_DAYS=2;
export const BACKLOG_THRESHOLD=3;
export const RHYTHM_MIN=5;

export const sparkOf=(s,id)=>itemOf(s,id)?.spark??'';
export const nudgesOf=(s,id)=>itemOf(s,id)?.nudges??0;

// Phiên Khởi thế dùng đúng cấu trúc timer Pomodoro 2 phút hiện có — tương thích hai chiều với bản lưu cũ.
export const isSparkTimer=t=>Boolean(t&&t.phase==='focus'&&t.mode==='pomodoro'&&t.duration===SPARK_MINUTES&&t.linked);
export const sparkReady=t=>Boolean(isSparkTimer(t)&&t.status==='review'&&t.uncertain<60000&&t.elapsed>=SPARK_MINUTES*60000);

// Tín hiệu ma sát thuần sự kiện: số lần người chơi tự dời, số ngày nằm chờ, độ dài ước tính.
// Không bao giờ kết luận người chơi "trì hoãn" hay "lười".
export function frictionOf(s,t,d=new Date(),estMinutes){
  if(!t)return {nudges:0,staleDays:0,heavy:false,stuck:false,spark:'',recommendSpark:false,note:''};
  const day=today(d),item=itemOf(s,t.id),spark=item?.spark??'',nudges=item?.nudges??0;
  const planned=t.period==='once'?plannedDay(s,t,day):'';
  const staleDays=planned&&planned<day?daysBetween(planned,day):0;
  const minutes=estMinutes??estimateOf(s,t,d,paceOf(s)).minutes;
  const heavy=minutes>=HEAVY_MINUTES;
  const stuck=nudges>=FRICTION_THRESHOLD||staleDays>=FRICTION_THRESHOLD;
  const notes=[];
  if(nudges>=FRICTION_THRESHOLD)notes.push('Đã dời '+nudges+' lần');
  if(staleDays>=FRICTION_THRESHOLD)notes.push('chờ từ '+staleDays+' ngày trước');
  const note=notes.length?notes[0][0].toLocaleUpperCase('vi')+notes[0].slice(1)+(notes[1]?', '+notes[1]:'')+'.':'';
  return {nudges,staleDays,heavy,stuck,spark,recommendSpark:stuck||heavy||Boolean(spark),note};
}

// Ngày hoạt động gần nhất trước hôm nay (đã thắp đèn hoặc ghi phiên tập trung).
export function lastActiveDay(s,day){
  let last='';
  for(const g of Object.values(s.grants??{})){
    if(!g||!['task','milestone','focus'].includes(g.type)||!g.day||g.day>=day)continue;
    if(g.day>last)last=g.day;
  }
  for(const lit of s.tuHanh?.lit??[]){
    if(lit<day&&lit>last)last=lit;
  }
  return last||null;
}

// Bối cảnh trở lại hoặc tồn đọng từ hôm trước: đưa lối ra một chạm, tôn trọng quyền bỏ qua.
export function returnContext(s,d=new Date()){
  const day=today(d);
  const dismissed=s.dongNgay?.reentry===day;
  const last=lastActiveDay(s,day);
  const absentDays=last?daysBetween(last,day):0;
  const {left}=shelves(s,d);
  const loose=left.filter(t=>itemOf(s,t.id)?.at==null);
  const held=left.filter(t=>itemOf(s,t.id)?.at!=null);
  const litToday=litOn(s,day);
  const returning=absentDays>=ABSENT_DAYS;
  const crowded=loose.length>=BACKLOG_THRESHOLD;
  const show=!dismissed&&((returning&&(litToday===0||loose.length>0))||crowded);
  const pace=paceOf(s);
  const lightest=loose.length?[...loose].sort((a,b)=>{
    const ea=estimateOf(s,a,d,pace).minutes,eb=estimateOf(s,b,d,pace).minutes;
    return ea-eb||nudgesOf(s,a.id)-nudgesOf(s,b.id)||a.title.localeCompare(b.title,'vi');
  })[0]:null;
  return {show,dismissed,returning,crowded,absentDays,lastActive:last,loose,held,lightest};
}

// Ngắm đèn có thể mở khi tối (>=18h), khi đã tới giờ khép ngày, hoặc khi việc hôm nay đã xong trọn vẹn.
export function canNgamDenNow(s,plan,d=new Date()){
  const total=lampCount(s);
  if(!total)return false;
  if(d.getHours()>=NGAM_DEN_HOUR)return true;
  if(plan&&plan.end<=plan.start)return true;
  const day=today(d);
  const left=plan?new Set([...plan.blocks.map(b=>b.id),...plan.past.map(b=>b.id),...plan.out,...plan.impossible.map(x=>x.id)]).size:1;
  return litOn(s,day)>0&&left===0;
}

// Thấu kính nhịp ngày: phản chiếu thuần sự kiện từ giờ hoàn thành M1.5 đã lưu.
// Tôn trọng noHours, không chấm điểm, không gán nhãn tính cách người chơi.
const PHASES=[
  {id:'morning',label:'Sáng',range:'05:00–11:00',match:h=>h>=5&&h<11},
  {id:'noon',label:'Trưa',range:'11:00–14:00',match:h=>h>=11&&h<14},
  {id:'afternoon',label:'Chiều',range:'14:00–18:00',match:h=>h>=14&&h<18},
  {id:'evening',label:'Tối',range:'18:00–05:00',match:h=>h>=18||h<5}
];
export function rhythmMirror(s){
  if(s.noHours)return null;
  const hours=[];
  for(const g of Object.values(s.grants??{})){
    if(g&&['task','milestone','focus'].includes(g.type)&&Number.isInteger(g.hour)&&g.hour>=0&&g.hour<=23)hours.push(g.hour);
  }
  if(hours.length<RHYTHM_MIN)return null;
  const total=hours.length;
  const phases=PHASES.map(p=>{
    const count=hours.filter(p.match).length;
    return {id:p.id,label:p.label,range:p.range,count,share:Math.round(count/total*100)};
  });
  const peak=[...phases].sort((a,b)=>b.count-a.count)[0];
  return {total,phases,peak:peak?.count?peak:null,pace:paceOf(s)};
}
