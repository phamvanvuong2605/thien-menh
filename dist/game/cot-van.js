// MD3a.2 · Cốt Văn: đọc một ngày đã qua thành các lớp khắc trên Giáp Cốt. Không phụ thuộc DOM.
// Mỗi lớp là một ý nghĩa có thể đọc, không phải điểm thưởng:
//   Mệnh Ấn  — đã đặt ý định (gieo mệnh từ hoặc đoán giờ).
//   Hành Văn — đã làm thật (mỗi phiên đủ lâu để xương nứt).
//   Chân Văn — tự thấu hiểu (đoán đúng giờ mình, gặp trở ngại và đáp; gặp mà chưa đáp vẫn để lại nét mờ).
//   Linh Văn — chuyển hóa (ngày căn cốt bước sang bậc mới).
//   Vân Nghỉ — nghỉ ngơi có chủ ý (ngày nghỉ trong sổ).
// Ngày lặng không bị trừ gì: xương để trống. Hồn quang là ánh sáng của cả ngày, chỉ để nhìn.
import {allMarks,boneOf,hash,TIERS,OBSTACLES,VERDICTS,CRACK_MIN} from './cot-dai.js';

export const KINDS={
  'menh-an':{name:'Mệnh Ấn',means:'Ý định đã đặt',color:'#c99a4a'},
  'hanh-van':{name:'Hành Văn',means:'Việc đã làm thật',color:'#f0a040'},
  'chan-van':{name:'Chân Văn',means:'Hiểu mình thêm một chút',color:'#5fd8ae'},
  'linh-van':{name:'Linh Văn',means:'Căn cốt chuyển hóa',color:'#f6e7b8'},
  'van-nghi':{name:'Vân Nghỉ',means:'Nghỉ ngơi có chủ ý',color:'#9fb8d6'},
};
// Thứ tự ưu tiên khi chuông nhỏ chỉ đủ chỗ một dấu.
export const PRIORITY=['linh-van','chan-van','hanh-van','menh-an','van-nghi'];
export const NGUYEN_COT=7;

// Ngày căn cốt bước sang bậc mới: ngày khắc thứ 1, 3, 7, 14, 30.
export function tierDays(s,ritual){
  const all=allMarks(s,ritual);
  const days=Object.keys(all).filter(day=>all[day].includes('c')).sort();
  const out={};
  TIERS.forEach((t,i)=>{if(i>0&&days[t.days-1])out[days[t.days-1]]={index:i,name:t.name};});
  return {out,days};
}

// Một ngày → lớp Cốt Văn. `tiers` lấy từ tierDays() để tính một lần cho cả dải chuông.
export function cotVanOf(s,ritual,day,tiers=tierDays(s,ritual)){
  const bone=boneOf(s,ritual,day);
  const marks=[];
  const seeds=bone.seed?.seeds??[];
  const intent=seeds.length>0||bone.seed?.hour!=null;
  if(intent){
    const kept=bone.holes.filter(h=>h.seeded&&h.fulfilled).length;
    marks.push({kind:'menh-an',strength:seeds.length?0.55+0.45*kept/seeds.length:0.6,count:Math.max(1,seeds.length)});
  }
  if(bone.cracks.length)marks.push({kind:'hanh-van',strength:Math.min(1,0.45+bone.minutes/150),count:bone.cracks.length});
  const verdict=bone.seed?.verdict??null;
  const chan=(bone.chanThoi?1:0)+(bone.chanChuong?1:0);
  if(chan)marks.push({kind:'chan-van',strength:chan>1?1:0.8,count:chan});
  else if(verdict==='open')marks.push({kind:'chan-van',strength:0.35,count:1,faint:true});
  const tier=tiers.out[day]??null;
  if(tier)marks.push({kind:'linh-van',strength:0.6+tier.index*0.08,count:1,tier:tier.name});
  if(bone.rest)marks.push({kind:'van-nghi',strength:0.75,count:1});
  marks.sort((a,b)=>PRIORITY.indexOf(a.kind)-PRIORITY.indexOf(b.kind));
  const carvedBefore=tiers.days.filter(d=>d<=day).length;
  // Hồn quang: số lớp + độ dày việc làm, nhân theo căn cốt đã tích (xương cũ cũng sáng thêm khi chủ nhân lớn lên).
  const depth=marks.filter(m=>!m.faint).length+Math.min(1.5,bone.minutes/90);
  const hon=Math.min(1,depth/4)*(0.55+0.45*Math.min(1,carvedBefore/14));
  return {day,variant:1+hash('nguyen-cot:'+day)%NGUYEN_COT,marks,primary:marks[0]?.kind??null,hon:marks.length?hon:0,
    story:storyOf(bone,marks),bone};
}

// Lời kể ngắn cho Giáp Cốt xem cận: kể việc, không chấm điểm.
export function storyOf(bone,marks){
  const lines=[];
  const has=k=>marks.find(m=>m.kind===k);
  const seeds=bone.seed?.seeds??[];
  if(seeds.length){
    const kept=bone.holes.filter(h=>h.seeded&&h.fulfilled).length;
    lines.push(`Gieo ${seeds.length} mệnh từ${kept?`, ứng ${kept}`:''}.`);
  }else if(bone.seed?.hour!=null)lines.push('Đặt Triệu tinh, không gieo việc.');
  if(bone.cracks.length)lines.push(`${bone.cracks.length} phiên Bế quan · ${bone.minutes} phút, xương nứt ${bone.cracks.length} đường.`);
  else if(bone.scorches.length)lines.push(`${bone.scorches.length} phiên dưới ${CRACK_MIN} phút để lại vết xém.`);
  if(bone.chanThoi)lines.push('Bắt đầu đúng giờ đã đoán — Chân Thời.');
  const v=bone.seed?.verdict,o=bone.seed?.obstacle;
  if(o&&v)lines.push(`${OBSTACLES[o].name}: ${VERDICTS[v].name.toLowerCase()}.`);
  const tier=has('linh-van');
  if(tier)lines.push(`Căn cốt bước sang ${tier.tier}.`);
  if(bone.rest)lines.push('Ngày nghỉ. Vân Nghỉ chạy ngang xương.');
  if(!lines.length)lines.push('Ngày lặng. Xương để trống, không mất gì.');
  return lines;
}
