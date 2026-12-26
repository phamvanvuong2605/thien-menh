// Permission is scope-limited to the current civil day and current task.
// Changes alter proposals only; an accepted reservation isn't silently edited.
import {safeId,validDay,today} from './tasks.js';
export function splitAllowed(s,id,d){
 return s.thuXa?.split?.day===today(d)&&s.thuXa.split.ids.includes(id);
}
export function validSplit(s){
 const c=s.thuXa?.split;
 return c===undefined||Boolean(c&&typeof c==='object'&&validDay(c.day)&&Array.isArray(c.ids)&&c.ids.length<=300&&
 c.ids.every(safeId)&&new Set(c.ids).size===c.ids.length);
}
export function applySplit(s,id,allow,d){
 if(!safeId(id)||!s.tasks.some(t=>t.id===id)||typeof allow!=='boolean'||s.timer)throw Error('Hãy chọn đúng việc và xác nhận quyền chia.');
 const day=today(d),ids=s.thuXa?.split?.day===day?s.thuXa.split.ids:[];
 s.thuXa={...s.thuXa,split:{day,ids:allow?[...new Set([...ids,id])]:ids.filter(x=>x!==id)}};
}
export const samePart=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
export const splitBlocks=(blocks,id)=>blocks.filter(b=>b.id===id).length>1;
export const planParts=blocks=>blocks.filter(b=>splitBlocks(blocks,b.id)).map(b=>({...b}));
export function isOwnedPart(s,b,d){
 const r=s.thuXa?.receipt;return r?.day===today(d)&&r.epoch===(s.restoreEpoch??'')&&r.parts?.some(x=>samePart(x,b));
}
export function partMinutes(b,at){
 const seconds=at.getHours()*3600+at.getMinutes()*60+at.getSeconds()+at.getMilliseconds()/1000;
 return Math.max(0,Math.min(120,b.end-b.start,Math.floor((b.end*60-seconds)/60)));
}
// First/next part only, not entire project duration. Continuous engine counts
// to 120m irrespective of estimate, so use explicit native countdown for an
// accepted split block, and restore preexisting default focus mode.
export function startOwnedPart(s,b,d,at,a,apply,id,{sample}){
 if(!isOwnedPart(s,b,at))return null;
 const seconds=at.getHours()*3600+at.getMinutes()*60+at.getSeconds()+at.getMilliseconds()/1000;
 if(!sample&&seconds<b.start*60-60)throw Error('Chưa tới giờ của phần đã chọn.');
 const room=partMinutes(b,at);
 if(room<1||a.expectedMinutes!==undefined&&Number(a.expectedMinutes)!==room)throw Error('Thời lượng phần đã đổi. Xem lại số phút có thể bắt đầu.');
 const saved=s.focusPlan===undefined?undefined:structuredClone(s.focusPlan);
 s=apply(s,{type:'focusStart',task:b.id,mode:'pomodoro',minutes:Math.min(120,room),client:a.client,
  ...(sample?{}:{commitment:{day:today(at),start:b.start,end:b.end}})},d,id).state;
 if(saved===undefined)delete s.focusPlan;else s.focusPlan=saved;
 s.thuXa.partTimer={id:s.timer.id,day:today(at),start:b.start,end:b.end};
 return s;
}
