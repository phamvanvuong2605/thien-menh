import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {CHAPTERS,LAMP_SLOTS,lampCount,openChapters,quickTaskData,slotOf,spacingDue,tierOf,validTuHanh} from '../game/tu-hanh.js';
import {CONG_PHAP} from '../game/content.js';

let n=0;
const nextId=()=>'id'+(++n);
const at=(day,hour=20)=>new Date(day+'T'+String(hour).padStart(2,'0')+':00:00');
const addDays=(day,k)=>{const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+k);
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].map((x,i)=>String(x).padStart(i?2:4,'0')).join('-');};
function run(s,action,day,hour){const r=apply(s,action,at(day,hour),nextId);return r;}
function player(day='2026-12-07',titles=['Đọc 20 trang sách']){
  let s=run(fresh(),{type:'create',name:'Vương',avatar:'Thanh Vân'},day).state;
  for(const title of titles)s=run(s,{type:'add',data:quickTaskData(title)},day).state;
  return s;
}
const roundTrip=s=>decode(JSON.stringify(s));

test('Ghi nhanh: một câu thành mục tiêu hằng ngày, đoán nhóm theo chữ', ()=>{
  assert.equal(quickTaskData('Đọc 20 trang sách').field,'Học tập');
  assert.equal(quickTaskData('Đi bộ 15 phút').field,'Sức khỏe');
  assert.equal(quickTaskData('Dọn bàn làm việc').field,'Công việc');
  assert.equal(quickTaskData('Không ăn vặt').field,'Sức khỏe');
  assert.equal(quickTaskData('abc').field,'Kỷ luật');
  const s=player();
  assert.equal(s.tasks.length,1);
  assert.equal(s.tasks[0].period,'daily');
  assert.equal(s.tasks[0].mode,'check');
});

test('Ngọn đèn: hoàn thành thắp đèn, hoàn tác tắt, bản lưu cũ đếm từ lịch sử', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  assert.equal(lampCount(s),0);
  const r=run(s,{type:'complete',id},'2026-12-07');
  s=r.state;
  assert.equal(lampCount(s),1);
  assert.equal(r.tuHanh.lit,1);
  assert.equal(r.tuHanh.chapter,'q1c01');
  s=run(s,{type:'undo',id},'2026-12-07').state;
  assert.equal(lampCount(s),0);
  assert.equal(openChapters(s).length,1,'chương đã mở không bị khóa lại');
  assert.equal(slotOf(1),0);assert.equal(slotOf(LAMP_SLOTS+1),0);
  roundTrip(s);
});

test('Truyện: mỗi ngày có đèn mở đúng một chương, ngày trống không mở, không dồn', ()=>{
  let s=player('2026-12-07',['Đọc sách','Đi bộ']);
  const [a,b]=s.tasks.map(t=>t.id);
  s=run(s,{type:'complete',id:a},'2026-12-07').state;
  s=run(s,{type:'complete',id:b},'2026-12-07').state;
  assert.equal(openChapters(s).length,1);
  s=run(s,{type:'complete',id:a},'2026-12-10').state; // nghỉ 2 ngày
  assert.equal(openChapters(s).length,2);
  assert.throws(()=>run(s,{type:'storyRead',id:'q1c03'},'2026-12-10'));
  s=run(s,{type:'storyRead',id:'q1c02'},'2026-12-10').state;
  assert.deepEqual(s.tuHanh.story.read,['q1c02']);
  assert.equal(run(s,{type:'storyRead',id:'q1c02'},'2026-12-10').state,s,'đọc lại không ghi thêm');
  roundTrip(s);
});

test('Kỳ ngộ: Nhược Tức chắc chắn ở ngày có đèn thứ hai, không gặp ở ngày chương một', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  let r=run(s,{type:'complete',id},'2026-12-08');s=r.state;
  assert.equal(r.tuHanh.find,null);
  r=run(s,{type:'complete',id},'2026-12-09');s=r.state;
  assert.equal(r.tuHanh.find,'nhuoc-tuc');
  assert.equal(s.tuHanh.pending,'nhuoc-tuc');
  s=run(s,{type:'cpSeen',id:'nhuoc-tuc'},'2026-12-09').state;
  assert.equal(s.tuHanh.pending,null);
  roundTrip(s);
});

test('Kỳ ngộ Hồi Đầu khi quay lại sau từ 3 ngày vắng, Hương Trụ sau phiên tập trung', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  s=run(s,{type:'complete',id},'2026-12-01').state;
  s=run(s,{type:'complete',id},'2026-12-02').state;
  assert.ok(s.tuHanh.cp['nhuoc-tuc']);
  const r=run(s,{type:'complete',id},'2026-12-06'); // vắng 3, 4, 5
  assert.equal(r.tuHanh.find,'hoi-dau');
});

test('Tất định: cùng lịch sử thì cùng kết quả kỳ ngộ', ()=>{
  const simulate=()=>{
    let s=player('2026-11-01',['Học tiếng Anh','Chạy bộ']);
    const ids=s.tasks.map(t=>t.id);
    for(let k=0;k<30;k++){const day=addDays('2026-11-01',k);for(const id of ids)s=run(s,{type:'complete',id},day).state;}
    return JSON.stringify(s.tuHanh.cp);
  };
  assert.equal(simulate(),simulate());
});

test('Luyện công pháp: tầng 3/7/21 ngày, hoàn tác trong ngày, công cụ lưu và kiểm tra', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  s=run(s,{type:'complete',id},'2026-12-01').state;
  s=run(s,{type:'complete',id},'2026-12-02').state;
  let day='2026-12-02';
  for(let k=0;k<7;k++){s=run(s,{type:'cpPractice',id:'nhuoc-tuc'},day).state;day=addDays(day,1);}
  assert.equal(s.tuHanh.cp['nhuoc-tuc'].days.length,7);
  assert.equal(tierOf(7).name,'Tiểu Thành');
  assert.equal(tierOf(2),null);
  s=run(s,{type:'cpUnpractice',id:'nhuoc-tuc'},addDays(day,-1)).state;
  assert.equal(s.tuHanh.cp['nhuoc-tuc'].days.length,6);
  s=run(s,{type:'cpTool',id:'nhuoc-tuc',values:{when:'chén trà sáng nguội',then:'mở sách',evil:'x'}},day).state;
  assert.deepEqual(s.tuHanh.cp['nhuoc-tuc'].tool,{when:'chén trà sáng nguội',then:'mở sách'});
  assert.throws(()=>run(s,{type:'cpPractice',id:'kinh-mong'},day));
  roundTrip(s);
});

test('Ngắm đèn ghi một dòng vào nhật ký và có thể mở Tiến Tích Ký', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  s=run(s,{type:'complete',id},'2026-12-01').state;
  s=run(s,{type:'complete',id},'2026-12-02').state;
  const r=run(s,{type:'ngamDen',line:'Đọc xong chương ba.'},'2026-12-02',21);
  s=r.state;
  assert.equal(s.diary['2026-12-02'],'Đọc xong chương ba.');
  assert.ok(s.tuHanh.ngam.includes('2026-12-02'));
  // Đã gặp Nhược Tức hôm nay nên Tiến Tích chưa xuất hiện; ngày mai ngắm đèn thì gặp.
  assert.equal(r.tuHanh.find,null);
  const r2=run(s,{type:'ngamDen',line:''},'2026-12-03',21);
  assert.equal(r2.tuHanh.find,null,'cách lần gặp trước chưa đủ 3 ngày');
  const r3=run(r2.state,{type:'ngamDen',line:''},'2026-12-05',21);
  assert.equal(r3.tuHanh.find,'tien-tich');
  roundTrip(r3.state);
});

test('Ôn Cố: lịch ôn 1/3/7/14 ngày từ ngày bắt đầu', ()=>{
  const s={tuHanh:{cp:{'on-co':{tool:{topic:'Chương 3',start:'2026-12-01'}}}}};
  assert.equal(spacingDue(s,'2026-12-02').offset,1);
  assert.equal(spacingDue(s,'2026-12-04').offset,3);
  assert.equal(spacingDue(s,'2026-12-05'),null);
});

test('Bản lưu: dữ liệu tu hành sai bị từ chối, bản lưu cũ không có tu hành vẫn hợp lệ', ()=>{
  const old=player();
  delete old.tuHanh;
  assert.ok(validTuHanh(old));
  roundTrip(old);
  let s=run(old,{type:'complete',id:old.tasks[0].id},'2026-12-07').state;
  const bad=structuredClone(s);bad.tuHanh.story.open=[{id:'q1c05',day:'2026-12-07'}];
  assert.throws(()=>roundTrip(bad));
  const bad2=structuredClone(s);bad2.tuHanh.cp={'khong-co':{found:'2026-12-07',seen:false,days:[],tool:{}}};
  assert.throws(()=>roundTrip(bad2));
  const bad3=structuredClone(s);bad3.tuHanh.pending='nhuoc-tuc';
  assert.throws(()=>roundTrip(bad3));
});

test('Mô phỏng 30 ngày: nhịp mở chương và kỳ ngộ hợp lý', ()=>{
  const plans=[
    {name:'đều đặn, có học tập',titles:['Đọc 20 trang sách','Chạy bộ 15 phút'],skip:()=>false},
    {name:'thất thường (nghỉ ~40%)',titles:['Viết 300 chữ'],skip:k=>[2,3,6,9,10,11,15,18,19,22,25,26].includes(k)}
  ];
  for(const plan of plans){
    let s=player('2026-11-30',plan.titles);
    const ids=s.tasks.map(t=>t.id);
    const log=[];
    for(let k=0;k<30;k++){
      const day=addDays('2026-11-30',k);
      if(plan.skip(k))continue;
      let chapter=null,find=null;
      for(const id of ids){const r=run(s,{type:'complete',id},day);s=r.state;chapter??=r.tuHanh.chapter;find??=r.tuHanh.find;}
      if(s.tuHanh.pending){
        s=run(s,{type:'cpSeen',id:s.tuHanh.pending},day).state;
      }
      for(const cp of Object.keys(s.tuHanh.cp))if(k%3!==1)s=run(s,{type:'cpPractice',id:cp},day).state;
      const r=run(s,{type:'ngamDen',line:''},day,21);s=r.state;find??=r.tuHanh.find;
      log.push(day.slice(5)+' '+(chapter??'      ')+' '+(find??''));
    }
    const finds=Object.keys(s.tuHanh.cp);
    console.log('\n['+plan.name+'] chương mở: '+s.tuHanh.story.open.length+'/'+CHAPTERS.length+' · công pháp gặp: '+finds.length+'/'+CONG_PHAP.length+'\n'+log.join('\n'));
    assert.ok(finds.includes('nhuoc-tuc'));
    if(plan.name.startsWith('đều')){
      assert.equal(s.tuHanh.story.open.length,Math.min(CHAPTERS.length,30));
      assert.ok(finds.length>=5&&finds.length<=9,'gặp '+finds.length+' công pháp');
    }else{
      assert.ok(finds.includes('hoi-dau')||finds.length>=3);
    }
    roundTrip(s);
  }
});

test('Hương Trụ xuất hiện sau phiên Tập trung trọn vẹn, khi đã gặp Nhược Tức và đủ khoảng cách', ()=>{
  let s=player();
  const id=s.tasks[0].id;
  s=run(s,{type:'complete',id},'2026-12-01').state;
  s=run(s,{type:'complete',id},'2026-12-02').state;
  const base=new Date('2026-12-06T09:00:00').getTime();
  const send=(type,fields,sec)=>{const r=apply(s,{type,id:s.timer?.id,client:'tab',...fields},new Date(base+sec*1000),nextId);s=decode(JSON.stringify(r.state));return r;};
  send('focusStart',{minutes:25},0);
  for(let t=60;t<=1500;t+=60)send('tick',{},t);
  send('focusEnd',{},1501);
  const r=send('focusConfirm',{},1502);
  assert.equal(r.tuHanh.find,'huong-tru');
  assert.ok(s.tuHanh.cp['huong-tru']);
});

test('Hồi Âm: dòng nhật ký quay lại đúng 7/14/30/100/365 ngày, ưu tiên mốc xa nhất, giữ nguyên văn', async ()=>{
  const {echoFor}=await import('../game/tu-hanh.js');
  const s={diary:{'2026-12-03':'Đọc xong chương ba.','2026-11-10':'Bắt đầu chạy bộ.'}};
  assert.deepEqual(echoFor(s,'2026-12-10'),{days:30,label:'Ba mươi ngày trước',day:'2026-11-10',text:'Bắt đầu chạy bộ.'});
  assert.equal(echoFor({diary:{'2026-12-03':'Đọc xong chương ba.'}},'2026-12-10').days,7);
  assert.equal(echoFor(s,'2026-12-11'),null);
  assert.equal(echoFor({diary:{}},'2026-12-10'),null);
});
