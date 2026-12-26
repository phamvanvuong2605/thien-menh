// Conditional sensitivity: test one remaining-duration assumption, without modifying state.
import {mixedAdmissionChoices} from './thu-xa-mixed.js';
const key=bs=>bs.map(x=>x.id+':'+x.start+':'+x.end).join('|');
const ids=bs=>[...new Set(bs.map(x=>x.id))];
const elapsed=at=>at.getHours()*60+at.getMinutes();
export function durationStress(b,a){
 const opt=b.options.find(x=>key(x.blocks)===a.key);
 if(!opt||a.stamp!==b.stamp||Number(a.elapsed)!==b.p.elapsedBefore)throw Error('Giờ hoặc phương án đã đổi. Tính lại theo giờ hiện tại trước khi thử.');
 const selected=ids(opt.blocks),target=b.eligible.find(t=>t.id===a.id);
 const assume=Number(a.minutes);
 if(!target||!selected.includes(target.id)||!Number.isInteger(assume)||assume<target.remaining||assume>1440)throw Error('Nhập số phút còn cần, ít nhất bằng dự tính hiện tại.');
 const named=b.eligible.filter(t=>selected.includes(t.id));
 const unknown=reason=>({kind:'unknown',reason,target,assume,named});
 if(named.length!==selected.length||named.length>9)return unknown('Chưa đủ cơ sở để tìm ngưỡng của nhóm việc này.');
 const changed=(tasks,n)=>tasks.map(t=>t.id===target.id?{...t,remaining:n}:t);
 const namedFit=n=>{
  const r=mixedAdmissionChoices(changed(named,n),b.p);
  return r.allFit?true:r.truncated?null:false;
 };
 // Integer monotonic feasibility of the SAME named set, allowing reorder.
 let lo=target.remaining,hi=Math.min(1440,b.p.freeMinutes);
 if(namedFit(lo)!==true)return unknown('Chưa xác nhận được chính nhóm việc đang xem.');
 while(lo<hi){const mid=Math.floor((lo+hi+1)/2),res=namedFit(mid);
  if(res===null)return unknown('Tìm kiếm bị giới hạn; chưa chứng minh được điểm mất chỗ.');
  if(res)lo=mid;else hi=mid-1;
 }
 const result=mixedAdmissionChoices(changed(b.eligible,assume),b.p);
 const originalFit=assume<=lo, map=new Map(b.eligible.map(t=>[t.id,t.title]));
 const alternatives=result.sets.map(bs=>({kept:ids(bs).map(id=>({id,title:map.get(id)})),lost:selected.filter(id=>!ids(bs).includes(id)).map(id=>({id,title:map.get(id)})),blocks:bs}));
 return {kind:originalFit?'fits':'cost',target,assume,named,max:lo,slack:lo-target.remaining,firstFail:lo===1440?null:lo+1,
   free:b.p.freeMinutes,selectedMinutes:named.reduce((n,t)=>n+t.remaining,0),
   excess:Math.max(0,assume-lo),alternatives,alternativesUnknown:result.truncated,protectedId:b.protectedId};
}
