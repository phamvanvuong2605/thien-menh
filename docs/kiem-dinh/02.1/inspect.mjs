import {apply,fresh} from './game/engine.js';
import {parseLine,writeLine} from './game/doc-viec.js';
import {decode} from './game/storage.js';
import {planDay,nextStep} from './game/dong-ngay.js';
const now=new Date(2026,11,28,8),at=(h,m=0)=>new Date(2026,11,28,h,m);
const run=(s,type,data={},d=now)=>apply(s,{type,...data,client:'A'},d).state;
const init=run(fresh(),'create',{name:'An',avatar:'Thanh Vân'});
const fields=['title','day','due','at','from','part','by','start','minutes','period','weekdays','repeatEvery','priority'];
let total=0,n=0;
for (const day of ['','mai','thứ tư','mỗi ngày','mỗi thứ hai và thứ tư','mỗi 2 ngày','ngày 31/12/2026','từ ngày 30/12/2026 mỗi ngày'])for(const time of ['','buổi sáng','sau 05:00','lúc 05:15','lúc 12:30','từ 9h đến 10h','sau 30 phút'])for(const due of ['','hạn 16h','hạn mai 17h','trước 04:00','hạn 31/12/2026','trước 14h ngày 31/12/2026']){
 const line=['Đọc sách',day,time,due].join(' ');
 const x=parseLine(line,now);if(x.inputError||x.doubt?.length)continue;
 const edit=writeLine(x,now),y=parseLine(edit,now);
 total++;
 const changes=fields.filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k])).map(k=>[k,x[k],y[k]]);
 if(changes.length&&n++<6)console.log(line,edit,changes);
 try{decode(JSON.stringify(run(init,'dayAdd',{text:line})))}catch(e){console.log('error',line,e.message)}
}
console.log({total,n});
let s=run(init,'dayAdd',{text:'Viết bài 30p\nĐọc sách 20p'});
const id=s.tasks[0].id;
s=run(s,'dayStart',{id},at(11,58));s=run(s,'focusPause',{id:s.timer.id},at(11,59));
for (const t of [at(12,10),at(12,56)]) {
 const p=planDay(decode(JSON.stringify(s)),t);
 console.log('paused',t.toString(),p.rest,p.blocks.map(b=>[b.start,b.end]),nextStep(s,p)?.kind)
}
import {editForm,nowMarkup} from './ui/dong-ngay.js';
let a=run(init,'dayAdd',{text:'Đọc sách từ ngày 30/12/2026 mỗi ngày hạn 16h'});
const text=editForm(a,a.tasks[0],now).match(/<textarea[^>]*>(.*?)<\/textarea>/s)[1];
let b=decode(JSON.stringify(run(a,'dayEdit',{text,id:a.tasks[0].id})));
console.log('open/save',text);
for(const q of [a,b]){
 const p=planDay(q,new Date(2026,11,31,8));
 console.log(q.tasks[0].start,q.tasks[0].due,Array.from(p.jobs.values()).map(j=>[j.limit,j.overdue]));
}
for(const line of ['Gửi hồ sơ lúc 15h 30p hạn 14h','Họp từ 11h30 đến 12h30','Viết bài 30p trước 12h30','Mai nộp báo cáo hạn hôm nay 17h']){
 const g=run(init,'dayAdd',{text:line});
 const p=planDay(g,at(11,50));
 console.log(line,g.tasks[0].due,g.dongNgay.items[g.tasks[0].id],p.blocks.map(b=>[b.start,b.end]),p.impossible,p.rest);
}
