// MD3a · Dữ liệu mẫu của Cốt Đài. Dựng qua đúng engine.apply như người chơi thật,
// nên mọi khoản thưởng đều hợp lệ với decode(). Chỉ ghi vào kho có tiền tố riêng.
import {apply,fresh} from './engine.js';
import {decode} from './storage.js';
import {freshRitual,noteStart,sow} from './cot-dai.js';
import {shiftDay,today,dayDate} from './tasks.js';

export const SAMPLE_PREFIX='thien-menh.cot-dai.mau:';

// Bọc localStorage để mọi khóa (kể cả bản sao lưu của storage.write) mang tiền tố mẫu.
export function prefixedStorage(base,prefix=SAMPLE_PREFIX){
  return {
    getItem:key=>base.getItem(prefix+key),
    setItem:(key,value)=>base.setItem(prefix+key,value),
    removeItem:key=>base.removeItem(prefix+key),
  };
}
export function clearSample(base,prefix=SAMPLE_PREFIX){
  const keys=[];
  for(let i=0;i<base.length;i++){const key=base.key(i);if(key?.startsWith(prefix))keys.push(key);}
  for(const key of keys)base.removeItem(key);
}

const TASKS=[
  {title:'Học tiếng Anh 60 phút',field:'Học tập',period:'daily',priority:'Cao',difficulty:2,mode:'minutes',target:60},
  {title:'Đọc 20 trang sách',field:'Tinh thần',period:'daily',priority:'Vừa',difficulty:1,mode:'check'},
  {title:'Tập thể dục buổi sáng',field:'Sức khỏe',period:'daily',priority:'Vừa',difficulty:1,mode:'check'},
];
// [ngày lùi, giờ gieo, giờ đoán, phiên: [giờ bắt đầu, phút, lỗ]] — có ngày đúng giờ, ngày lệch, ngày nghỉ, ngày lặng.
const DAYS=[
  {back:6,sowAt:7.5,hour:19,obstacle:'distract',answer:'away',verdict:'met',sessions:[[19.1,30,0],[20,25,0]],done:[1]},
  {back:5,sowAt:8,hour:20,obstacle:'tired',answer:'pause',verdict:'open',sessions:[[21.3,40,0]],done:[2]},
  {back:4,rest:true},
  {back:3,sowAt:7,hour:6.5,sessions:[[6.6,20,1],[13,50,0]],done:[2]},
  {back:2,sessions:[[22,15,null]]},
  {back:1,sowAt:9,hour:14,obstacle:'delay',answer:'five',verdict:'calm',sessions:[[14.2,45,0],[15.2,15,0]],done:[1,2]},
];
const at=(day,hour)=>{const d=dayDate(day);d.setHours(Math.floor(hour),Math.round(hour%1*60),0,0);return d;};

export function buildSample(now=new Date()){
  let n=0;
  const id=()=>'mau-'+(++n);
  const start=shiftDay(today(now),-7);
  let s=apply(fresh(),{type:'create',name:'Đạo Nhân',avatar:'Thanh Vân'},at(start,8)).state;
  for(const data of TASKS)s=apply(s,{type:'add',data},at(start,8),id).state;
  const tasks=s.tasks.map(t=>t.id);
  let r=freshRitual();
  for(const row of DAYS){
    const day=shiftDay(today(now),-row.back);
    if(row.rest){s=apply(s,{type:'rest-plan',from:day,to:day},at(day,8),id).state;continue;}
    if(row.sowAt!==undefined)r=sow(r,s,{tasks:tasks.slice(0,2),hour:row.hour,obstacle:row.obstacle??null,answer:row.answer??null},at(day,row.sowAt));
    for(const [hour,minutes,hole] of row.sessions){
      const begin=at(day,hour),client='mau';
      const task=hole===null?undefined:tasks[hole];
      const linkable=task&&!s.grants[task+':'+day];
      s=apply(s,{type:'focusStart',minutes:Math.max(minutes,25),client,...(linkable?{task}:{})},begin,id).state;
      const timer=s.timer.id;
      r=noteStart(r,timer,task??null,begin);
      const end=new Date(begin.getTime()+minutes*60000);
      s=apply(s,{type:'focusEnd',id:timer,client},end,id).state;
      s=apply(s,{type:'focusConfirm',id:timer,client,extra:Math.floor(s.timer.uncertain/60000)},end,id).state;
    }
    for(const i of row.done??[])s=apply(s,{type:'complete',id:tasks[i]},at(day,21.5),id).state;
    if(row.verdict)r.days[day].verdict=row.verdict;
  }
  return {state:decode(JSON.stringify(s)),ritual:r};
}
