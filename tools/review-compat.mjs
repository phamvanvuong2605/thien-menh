// Bản lưu của mã đang làm phải mở được ở các bản đã giao, ghi tiếp ở đó rồi quay lại mà không mất gì.
// Chạy: node tools/review-compat.mjs [sha…]. Cần đủ lịch sử Git (git fetch --unshallow nếu là bản tải nông).
import {execFileSync} from 'node:child_process';
import {mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {report} from './trinh-duyet.mjs';

const builds=process.argv.slice(2).length?process.argv.slice(2).map(sha=>[sha,sha]):
  [['main','8b89d65'],['Hội Thẩm 02','9f16040'],['bản thử bảy ngày','49f1ba3']];
const cwd=new URL('../',import.meta.url),{ok,broken,end}=report();
let n=0;
const id=()=>'i'+(++n),at=(d,h,m,s=0)=>new Date(2026,11,d,h,m,s);
let s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at(31,23,50),id).state;
s=apply(s,{type:'dayAdd',text:'Ôn văn mỗi ngày 20p\nGọi mẹ chiều mai\nNộp bài 9h ngày kia'},at(31,23,50),id).state;
const task=s.tasks[0].id;
s=apply(s,{type:'dayRest',rest:[690,750]},at(31,23,50),id).state;
s=apply(s,{type:'dayStart',id:task,client:'a'},at(31,23,59,15),id).state;
s=apply(s,{type:'dayStop',id:task,client:'a'},new Date(2027,0,1,0,0,20),id).state;
// Việc lớn: bản cũ phải mở được, coi nó như một việc thường, và không làm rơi phần chia ngày khi ghi lại.
s=apply(s,{type:'dayAdd',text:'Viết luận văn 60 giờ trong 20 ngày'},at(31,23,50),id).state;
const lon=s.tasks.at(-1).id;
s=apply(s,{type:'knDo',ops:[{op:'log',id:lon,m:60,day:'2026-12-31'},{op:'off',day:'2027-01-03',m:0},{op:'steps',id:lon,text:'Đọc 8 giờ\nViết'}]},new Date(2027,0,1,0,1),id).state;
const work=mkdtempSync(join(tmpdir(),'thien-menh-cu-'));
for(const [name,sha] of builds){
  try{
    const root=join(work,sha),tar=join(work,sha+'.tar');
    mkdirSync(root);
    execFileSync('git',['archive','--format=tar','-o',tar,sha,'game','package.json'],{cwd,stdio:['ignore','ignore','pipe']});
    execFileSync('tar',['xf',tar,'-C',root]);
    const old=file=>import(pathToFileURL(join(root,'game',file)));
    const store=await old('storage.js'),engine=await old('engine.js');
    const back=engine.apply(store.decode(JSON.stringify(s)),{type:'complete',id:task},new Date(2027,0,1,9),id).state;
    const again=decode(JSON.stringify(back));
    ok(name+' '+sha+': mở, ghi tiếp, quay lại còn nguyên',JSON.stringify(again.dongNgay)===JSON.stringify(s.dongNgay)&&again.tasks.length===4&&Object.values(again.grants).some(g=>g.taskDay));
    const kept=t=>JSON.stringify([t.lon,t.due]),find=x=>x.tasks.find(t=>t.id===lon);
    ok(name+' '+sha+': việc lớn còn đủ phần chia ngày, ngày bận và các phần',kept(find(again))===kept(find(s))&&JSON.stringify(again.khaiNguyen)===JSON.stringify(s.khaiNguyen));
  }catch(error){broken(name+' '+sha,error);}
}
rmSync(work,{recursive:true,force:true});
process.exitCode=end();
