// MD3a.1 · Linh Cảnh — Thiên Bàn và Thiên Cơ. Không phụ thuộc DOM.
//  - Thiên Bàn: một ngày 24 giờ trên vòng tròn quanh mảnh xương, chia mười hai canh giờ.
//    Nửa đêm ở đáy, chính ngọ ở đỉnh; mặt trời mọc bên trái (đông), lặn bên phải (tây).
//  - Phiên Bế quan hôm nay thành cung sáng trên vòng, theo giờ bắt đầu đã ghi ở khóa nghi thức.
//  - Thiên Cơ: một câu gợi ý bước tiếp theo, suy từ trạng thái phiên, giờ thật và nghi thức.
import {boneOf,trueTime,windowLabel,hourLabel,TIME_EARLY,TIME_LATE} from './cot-dai.js';
import {today} from './tasks.js';

// Thập nhị thời thần: canh Tý bắt đầu 23h.
export const SHICHEN=[
  ['Tý','子'],['Sửu','丑'],['Dần','寅'],['Mão','卯'],['Thìn','辰'],['Tỵ','巳'],
  ['Ngọ','午'],['Mùi','未'],['Thân','申'],['Dậu','酉'],['Tuất','戌'],['Hợi','亥'],
].map(([name,glyph],i)=>({name,glyph,from:(23+i*2)%24}));
export const TAU=Math.PI*2;
export const hourOf=(d=new Date())=>d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;
// Góc canvas (y hướng xuống): 0h ở đáy, 6h bên trái, 12h ở đỉnh, 18h bên phải.
export const dialAngle=hour=>Math.PI/2+(((hour%24)+24)%24)/24*TAU;
// Góc → giờ, làm tròn nấc 15 phút.
export function hourAt(angle){
  const h=((angle-Math.PI/2)/TAU*24%24+24)%24;
  return Math.round(h*4)/4%24;
}
export function shichenOf(hour){
  const h=((hour%24)+24)%24;
  return SHICHEN[Math.floor(((h+1)%24)/2)];
}
// Khung Chân Thời trên vòng: [từ, đến] tính bằng giờ (có thể vượt 24 để vẽ liền qua nửa đêm).
export function trueWindow(hour){
  const from=hour-TIME_EARLY/60;
  return {from,to:from+(TIME_EARLY+TIME_LATE)/60};
}

// Cung phiên trong ngày. Phiên mở ngoài Cốt Đài không có giờ bắt đầu: đếm riêng, không đoán.
export function daySessions(s,ritual,day,now=new Date()){
  const bone=boneOf(s,ritual,day);
  const arcs=[];
  let unplaced=0;
  for(const c of [...bone.cracks,...bone.scorches]){
    if(!c.startedAt){unplaced++;continue;}
    const start=new Date(c.startedAt),from=hourOf(start);
    arcs.push({id:c.id,from,to:from+c.seconds/3600,minutes:c.minutes,live:false,
      trueTime:c.trueTime,scorch:c.minutes<5});
  }
  const t=s.timer;
  if(t?.phase==='focus'&&day===today(now)){
    const start=ritual.starts[t.id];
    if(start){
      const from=hourOf(new Date(start.at));
      const ms=t.status==='running'?t.elapsed+Math.max(0,now.getTime()-t.at):t.elapsed;
      arcs.push({id:'live',from,to:from+Math.max(0,ms)/3600000,minutes:Math.floor(ms/60000),live:true,
        planned:from+t.duration/60,trueTime:trueTime(start)});
    }else unplaced++;
  }
  arcs.sort((a,b)=>a.from-b.from);
  return {arcs,unplaced};
}

// Thiên Cơ: bước nên làm tiếp và một câu dẫn. Không bao giờ trách người chơi.
export function guide(s,ritual,now=new Date()){
  const day=today(now),hour=hourOf(now);
  const t=s?.timer;
  if(!s?.profile)return {step:'gieo',line:'Chưa có lữ khách. Hãy tạo nhân vật trong làng, hoặc xem Cốt Đài bằng dữ liệu mẫu.'};
  if(t?.phase==='focus'&&t.status==='review')return {step:'khai',line:'Lỗ đã nung đủ. Khai Cốt để nghe xương nứt.'};
  if(t?.phase==='focus')return {step:'luyen',line:t.status==='running'?'Linh hỏa đang nung. Giữ tâm một chỗ, vòng sáng sẽ tự dài ra.':'Lửa đang ủ. Tiếp tục nung khi sẵn sàng.'};
  if(t?.phase==='rest')return {step:'luyen',line:'Đang nghỉ giữa phiên. Than vẫn ấm.'};
  const bone=boneOf(s,ritual,day),seed=ritual.days[day];
  const yesterday=Object.keys(ritual.days).filter(d=>d<day).sort().at(-1);
  const owed=[day,yesterday].find(d=>d&&ritual.days[d]?.obstacle&&!ritual.days[d].verdict&&(d!==day||hour>=20));
  if(bone.rest&&!bone.cracks.length)return {step:'hoan',line:'Hôm nay là ngày nghỉ. Vân Nghỉ chảy ngang xương; Căn cốt không suy giảm.'};
  if(owed)return {step:'khai',line:'Chướng Triệu '+(owed===day?'hôm nay':'hôm qua')+' còn chờ lời đáp. Một chạm là đủ.'};
  if(!seed&&!bone.cracks.length)return {step:'gieo',line:hour<11?'Sớm mai. Gieo mệnh từ và đặt Triệu tinh trên Thiên Bàn.':'Xương còn trắng. Gieo một mệnh từ, hoặc nung ngay một phiên tự do.'};
  if(seed?.hour!=null&&!bone.cracks.some(c=>c.startedAt)){
    const w=trueWindow(seed.hour),wrap=((hour-w.from)%24+24)%24;
    if(wrap<=(TIME_EARLY+TIME_LATE)/60)return {step:'luyen',line:'Triệu tinh đang sáng ('+windowLabel(seed.hour)+'). Nung bây giờ để vết nứt mang nhánh ngọc.'};
    if(wrap<24-1)return {step:'luyen',line:'Triệu tinh đã qua. Vẫn có thể nung; xương nứt bất kể giờ nào.'};
    return {step:'luyen',line:'Triệu tinh '+hourLabel(seed.hour)+' sắp đến. Chuẩn bị chỗ ngồi.'};
  }
  const open=bone.holes.find(h=>h.seeded&&!h.fulfilled);
  if(open)return {step:'luyen',line:'Lỗ “'+open.title+'” còn nguội. Nung một phiên để nó nứt.'};
  if(bone.cracks.length)return {step:'hoan',line:'Hôm nay xương đã nứt '+bone.cracks.length+' đường. Căn cốt đã ghi; có thể nghỉ ngơi.'};
  return {step:'luyen',line:'Mệnh từ đã Ứng. Một phiên nữa sẽ để lại vết nứt trên mặt trước.'};
}
