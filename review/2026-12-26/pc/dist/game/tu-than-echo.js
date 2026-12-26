// A letter deliberately entrusted to the future. Not sourced from the private diary.
// It is never a grant, task, NPC input, or condition on cultivation.
import {shiftDay,today,validDay,safeId} from './tasks.js';
export const echoIntervals=Object.freeze([7,30,100]);
export const echoActions=new Set(['ttEchoSave','ttEchoDelete','ttEchoRead']);
const letters=s=>s.tuThanEcho??[];
export const echoDue=(s,d=new Date())=>letters(s).filter(x=>x.due<=today(d)&&!x.opened).length;
export const echoDueCount=echoDue;
export function visibleLetters(s,d=new Date()){
  const day=today(d);
  // Waiting letters may be removed but their text stays sealed until the chosen date.
  return letters(s).map(x=>({id:x.id,day:x.day,due:x.due,opened:x.opened,
    ...(x.due<=day?{text:x.text}:{}),ready:x.due<=day})).sort((a,b)=>Number(a.opened)-Number(b.opened)||a.due.localeCompare(b.due));
}
export function validEcho(s){
  if(s.tuThanEcho===undefined)return true;
  const l=s.tuThanEcho;
  return Boolean(s.profile&&Array.isArray(l)&&l.length<=100&&new Set(l.map(x=>x?.id)).size===l.length&&
    l.every(x=>x&&safeId(x.id)&&validDay(x.day)&&validDay(x.due)&&echoIntervals.some(n=>shiftDay(x.day,n)===x.due)&&
      typeof x.text==='string'&&x.text.trim()&&x.text.length<=280&&typeof x.opened==='boolean'));
}
export function applyEcho(s,a,d,id){
  const day=today(d);
  if(a.type==='ttEchoSave'){
    const text=String(a.text??'').trim(),delay=Number(a.delay);
    if(!text||text.length>280||!echoIntervals.includes(delay))throw Error('Ghi tối đa 280 ký tự và chọn thời điểm nhận lại.');
    const l=s.tuThanEcho??=[];
    if(l.length>=100)throw Error('Đã có 100 lời gửi. Hãy xóa một lời trước khi ghi thêm.');
    const key=id();
    if(l.some(x=>x.id===key)||!safeId(key))throw Error('Không thể tạo lời gửi mới. Thử lại.');
    l.push({id:key,day,due:shiftDay(day,delay),text,opened:false});
    return 'Đã cất lời gửi. Không ảnh hưởng tu vi.';
  }
  const l=s.tuThanEcho;
  const x=l?.find(x=>x.id===a.id);
  if(!x)return null;
  if(a.type==='ttEchoDelete'){s.tuThanEcho=l.filter(x=>x.id!==a.id);return 'Đã xóa lời gửi.';}
  if(a.type==='ttEchoRead'){
    if(x.due>day)throw Error('Chưa tới ngày nhận lại.');
    if(x.opened)return null;
    x.opened=true;return '';
  }
  throw Error('Thao tác không hợp lệ.');
}
