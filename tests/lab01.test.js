// Lab01 · Ba mươi ngày: kiểm logic (không DOM) cho các cổng bảo toàn.
// B1 cô lập dữ liệu · B4 luật lời Quy Lão · B5 trung thực của dấu · B6 lịch can chi và tiết khí · thao tác mô hình.
// Đây là bằng chứng kỹ thuật, không thay cho nghiệm thu trải nghiệm bằng người chơi.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../game/lab01/lich.js';
import * as M from '../game/lab01/manh.js';
import * as Q from '../game/lab01/quy-lao.js';
import * as H from '../game/lab01/ha.js';
import {createKho,exportText,importText,KHO_KEY} from '../game/lab01/kho.js';
import {QUY_LOI,TRUYEN,KINH,LOI_MO} from '../game/lab01/noi-dung.js';
import {maiSvg,chiSvg} from '../ui/cot-dai/lab01/the-gioi.js';

// Bộ nhớ giả ghi lại mọi khóa được chạm.
function spyStorage(init={}){
  const data=new Map(Object.entries(init)),log=[];
  return {log,data,
    getItem(k){log.push(['get',k]);return data.has(k)?data.get(k):null;},
    setItem(k,v){log.push(['set',k]);data.set(k,String(v));},
    removeItem(k){log.push(['remove',k]);data.delete(k);},
    clear(){log.push(['clear']);data.clear();},
    key(i){log.push(['key',i]);return [...data.keys()][i]??null;},
    get length(){return data.size;}};
}
// Hạt ngẫu nhiên tất định cho phép thử mờ.
function rng(seed){let x=seed>>>0||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296;};}
const run=chon=>H.replay(chon);
const loiOf=log=>log.filter(e=>e.loi).map(e=>({...e.loi,b:e.b,events:e.events}));
const beatOf=id=>H.NHIP.find(b=>b.id===id);

// ---------------- B6 · Lịch ----------------
test('B6 · can chi theo ngày dương lịch khớp các mốc đã đối chiếu', ()=>{
  const want={'2000-01-01':'Mậu Ngọ','2026-12-04':'Nhâm Tý','2026-12-05':'Quý Sửu','2026-12-06':'Giáp Dần','2026-12-15':'Quý Hợi',
    '2026-12-25':'Quý Dậu','2027-01-04':'Quý Mùi','2027-02-04':'Giáp Dần'};
  for(const [d,ten] of Object.entries(want))assert.equal(L.canChi(d).ten,ten,d);
  assert.equal(L.canChi('2026-12-06').han,'甲寅');
  assert.ok(L.isQuy('2026-12-15')&&L.isGiap('2026-12-16'));
});
test('B6 · can chi không phụ thuộc múi giờ của máy', ()=>{
  const before=process.env.TZ;
  const out=[];
  for(const tz of ['UTC','Asia/Ho_Chi_Minh','America/Los_Angeles','Pacific/Kiritimati']){
    process.env.TZ=tz;
    out.push(['2026-12-06','2027-02-04','2026-12-22'].map(d=>L.canChi(d).ten+L.dayLabel(d)+L.weekday(d)).join('|')+L.shiftDay('2026-12-31',1)+L.daysBetween('2026-12-06','2027-02-04'));
  }
  if(before===undefined)delete process.env.TZ;else process.env.TZ=before;
  assert.equal(new Set(out).size,1,out.join('\n'));
});
test('B6 · tuần mười ngày, thời thần và tiết khí (giờ Việt Nam)', ()=>{
  const t=L.tuanOf('2026-12-15');
  assert.deepEqual([t.start,t.end,t.ten,t.days.length],['2026-12-06','2026-12-15','Giáp Dần',10]);
  assert.equal(L.tuanOf('2026-12-16').ten,'Giáp Tý');
  assert.deepEqual([18.5,23.5,0.5,1,12].map(h=>L.thoiOf(h).ten),['Dậu','Tý','Tý','Sửu','Ngọ']);
  const tiet={'2026-12-07':['Đại tuyết','09:49'],'2026-12-22':['Đông chí','03:49'],'2027-01-05':['Tiểu hàn','21:06'],'2027-02-04':['Lập xuân','08:43']};
  for(const [d,[ten,gio]] of Object.entries(tiet)){const x=L.tietOf(d,7);assert.equal(x?.ten,ten,d);assert.equal(x.at,d+'T'+gio);}
  assert.equal(L.tietOf('2026-12-08',7),null);
  // Một tiết khí rơi đúng một ngày trong năm.
  let n=0;for(let d='2026-01-01';d<='2026-12-31';d=L.shiftDay(d,1))if(L.tietOf(d,7))n++;
  assert.equal(n,24);
});

// ---------------- Thao tác mô hình ----------------
const T='2026-12-06T21:00';
function chain(s,acts){
  for(const [a,at] of acts){const r=M.apply(s,a,at);assert.ok(!r.loi,JSON.stringify(a)+' → '+r.loi);s=r.state;}
  return s;
}
test('Mô hình · mỗi lời một mảnh, móc ngày tối đa ba mảnh (giới hạn thử nghiệm)', ()=>{
  let s=M.fresh();
  for(let i=0;i<3;i++)s=M.apply(s,{type:'khac',loi:'Lời '+i},T).state;
  const r=M.apply(s,{type:'khac',loi:'Lời thứ tư'},T);
  assert.ok(r.loi&&r.state===s);
  assert.equal(M.apply(s,{type:'khac',loi:'Lời mới'},'2026-12-07T08:00').state.manh.length,4);
  assert.ok(M.apply(M.fresh(),{type:'khac',loi:'   '},T).loi,'lời trống bị từ chối');
});
test('Mô hình · khắc lại chép mặt sau, giờ hốc và chung mạch; phép thử vào dòng Khi', ()=>{
  let s=chain(M.fresh(),[[{type:'khac',id:'a',loi:'Tối nay ta học bài hai.'},T],[{type:'sau',id:'a',field:'chuong',text:'Buồn ngủ.'},T],
    [{type:'khoan',id:'a',ngay:'2026-12-06',from:21.5,to:22},T],[{type:'doc',id:'a',qua:'khac',hoc:'chua'},'2026-12-06T23:00']]);
  s=M.apply(s,{type:'khac',id:'b',lai:'a'},'2026-12-07T07:00').state;
  const a=M.byId(s,'a'),b=M.byId(s,'b');
  assert.equal(b.loi,a.loi);assert.equal(b.sau.chuong,'Buồn ngủ.');
  assert.ok(a.mach&&a.mach===b.mach);
  assert.deepEqual([b.hoc.ngay,b.hoc.from,b.hoc.to],['2026-12-07',21.5,22]);
  // Thẻ Cốt Kinh hiện, người chơi Thử: dòng Khi của lời kế tiếp.
  s=M.apply(s,{type:'nung',ref:'b',from:'2026-12-07T21:30',phut:20,cach:'gio'},'2026-12-07T22:00').state;
  assert.ok(s.kinh.trieu&&s.kinh.co,'lửa chạm hốc làm hiện thẻ Triệu và Cơ');
  s=M.apply(s,{type:'kinhThu',id:'co',text:'Khi đánh răng xong, ta cất điện thoại.'},'2026-12-07T22:01').state;
  s=M.apply(s,{type:'khac',id:'c',loi:'Mai ta ngủ sớm.'},'2026-12-07T22:02').state;
  assert.equal(M.byId(s,'c').sau.khi,'Khi đánh răng xong, ta cất điện thoại.');
  assert.equal(s.thuCho,null);
});
test('Mô hình · bấm giờ lửa: đủ phút thì ghi, dưới một phút thì thôi, hủy thì không ghi', ()=>{
  let s=chain(M.fresh(),[[{type:'khac',id:'a',loi:'Viết báo cáo.'},T],[{type:'batLua',ref:'a'},'2026-12-06T21:05']]);
  assert.ok(M.apply(s,{type:'batLua',ref:'a'},'2026-12-06T21:06').loi,'một lửa một lúc');
  const ok=M.apply(s,{type:'tatLua'},'2026-12-06T21:47').state;
  assert.deepEqual(ok.manh[0].lua.map(f=>[f.from,f.phut,f.cach]),[['2026-12-06T21:05',42,'gio']]);
  assert.equal(M.apply(s,{type:'tatLua'},'2026-12-06T21:05').state.manh[0].lua.length,0);
  assert.equal(M.apply(s,{type:'tatLua',huy:true},'2026-12-06T21:40').state.manh[0].lua.length,0);
  assert.ok(M.apply(s,{type:'nung',ref:'a',from:'2026-12-06T23:00',phut:10},'2026-12-06T21:10').loi,'lửa tương lai bị từ chối');
});
test('Mô hình · mai tuần chỉ ở ngày Giáp; Bốc Tuần vào ngày Quý hoặc tuần kế, cần từ hai thứ', ()=>{
  assert.ok(M.apply(M.fresh(),{type:'maiKhac',start:'2026-12-07',loi:'x'},T).loi);
  let s=M.apply(M.fresh(),{type:'khac',id:'a',loi:'Một lời.'},T).state;
  assert.equal(M.bocOf(s,'2026-12-15'),null,'một thứ chưa đủ');
  s=M.apply(s,{type:'khac',id:'b',loi:'Hai lời.'},'2026-12-08T08:00').state;
  assert.equal(M.bocOf(s,'2026-12-14'),null,'chưa tới ngày Quý');
  assert.equal(M.bocOf(s,'2026-12-15').start,'2026-12-06');
  assert.equal(M.bocOf(s,'2026-12-20').tre,true,'trễ vẫn mở trong tuần kế');
  assert.equal(M.bocOf(s,'2026-12-26'),null,'quá tuần kế thì thôi');
  s=M.apply(s,{type:'boc',start:'2026-12-06'},'2026-12-15T12:00').state;
  assert.ok(s.kinh.tuan);assert.equal(M.bocOf(s,'2026-12-15'),null);
});
test('Mô hình · Hồi Giáp sau đúng sáu mươi ngày và vệt nước khi trở về', ()=>{
  let s=chain(M.fresh(),[[{type:'khac',id:'a',loi:'Một lời để ngỏ.'},'2026-12-06T21:00']]);
  const r=M.apply(s,{type:'mo'},'2026-12-09T10:00');
  assert.deepEqual(r.events.map(e=>e.e),['tro','vet','kinh']);
  assert.equal(r.state.vet.manh,'a');
  const g=M.apply(r.state,{type:'mo'},'2027-02-04T09:00');
  assert.ok(g.events.some(e=>e.e==='giap'&&e.id==='a'&&e.ngay===60));
  assert.ok(g.state.kinh.giap);
});

// ---------------- B5 · Trung thực của dấu ----------------
test('B5 · hành trình mặc định: đêm sốt là “Nhánh lệch”, tro Thế chỉ gãy khi người chơi bẻ', ()=>{
  const {state:s}=run({});
  const b17s=M.byId(s,'b17s');
  assert.deepEqual([b17s.doc.qua,b17s.doc.hoc,M.hocRel(b17s)],['qua','chua','lech']);
  const lien=M.dauOf(s,b17s,'2026-12-25T10:00').find(d=>d.loai==='lien');
  assert.match(lien.text,/Nhánh lệch/);
  assert.ok(M.byId(s,'b15s').be,'Hạ bẻ Thế ở N17');
  assert.equal(b17s.be,null,'mảnh khắc lại mang vệt Thế mới, nguyên');
  const {state:k}=run({'n17-be':{bo:true}});
  const t=M.byId(k,'b15s');
  assert.equal(t.be,null);
  assert.ok(M.dauOf(k,t).some(d=>d.loai==='the')&&!M.dauOf(k,t).some(d=>d.loai==='the-be'));
});
test('B5 · không có quan hệ hốc–quả khi hốc không rõ; mảnh không hốc thì riêng', ()=>{
  const {state:s}=run({'n02-doc':{act:{type:'doc',id:'b01',qua:'khac'}}});
  const b01=M.byId(s,'b01');
  assert.equal(b01.doc.hoc,null);assert.equal(M.hocRel(b01),'rieng');
  assert.ok(!M.dauOf(s,b01).some(d=>d.loai==='lien'));
  assert.ok(M.dauOf(s,b01).find(d=>d.loai==='hoc').text.includes('không rõ'));
  const b04=M.byId(s,'b04');
  assert.equal(b04.hoc,null);assert.equal(M.hocRel(b04),'rieng');
});
test('B5 · thế giới đáp theo lời người chơi, không theo kịch bản', ()=>{
  const lineAt=(log,id)=>loiOf(log).find(l=>l.id===id);
  const base=run({}).log;
  assert.equal(lineAt(base,'le').text,'Ba lần trước, lửa cháy 35, 30 và 25 phút. Hốc lần này sâu bao nhiêu?');
  // Người chơi ghi 50 phút ở N02: câu Lệ mang số của người chơi.
  const n02=beatOf('n02-nung').act;
  const p=run({'n02-nung':{act:{...n02,phut:50}}}).log;
  assert.equal(lineAt(p,'le').text,'Ba lần trước, lửa cháy 50, 30 và 25 phút. Hốc lần này sâu bao nhiêu?');
  // Người chơi khắc một lời không chung chữ với mạch SQL ở N08: không có Lệ, Quy Lão không nói câu Lệ.
  const n08=beatOf('n08-khac').act;
  const q=run({'n08-khac':{act:{...n08,loi:'Tối mai ta đi chợ mua rau.'}}});
  assert.equal(lineAt(q.log,'le'),undefined);
  assert.ok(!q.log.some(e=>e.events.some(x=>x.e==='le'&&x.id==='b08')));
  assert.equal(M.leOf(q.state,'b08').length,0);
  // Đọc Quả thay vì Khác ở N02: Quy Lão im lặng sau Quả. Câu “vết” chờ tới lần đầu điều kiện thật xảy ra (N09: Khác, lửa chạm hốc).
  const r=run({'n02-doc':{act:{type:'doc',id:'b01',qua:'qua',hoc:'da'}}}).log;
  assert.ok(!r.some(e=>e.b.id==='n02-doc'&&e.loi));
  assert.equal(lineAt(r,'vet').b.id,'n09-doc');
  assert.equal(lineAt(r,'vet').text,'Hốc giờ Dậu đã nứt. Vết dừng ở đâu?');
  // Không khoan hốc ở N01: N02 không có lời “vết”, mảnh b01 không có quan hệ hốc–quả.
  const s=run({'n01-khoan':{bo:true}});
  assert.ok(!s.log.some(e=>e.b.id==='n02-doc'&&e.loi));
  assert.notEqual(lineAt(s.log,'vet')?.b.id,'n02-doc');
  assert.equal(M.hocRel(M.byId(s.state,'b01')),'rieng');
});
test('B5 · vệt nước ở N20 đẩy mảnh còn ngỏ; mọi dấu đều có dữ kiện nguyên văn', ()=>{
  const i=H.NHIP.findIndex(b=>b.id==='n20-mo');
  const {state:s}=H.replay({},i+1);
  assert.deepEqual([s.vet.day,s.vet.manh],['2026-12-25','b17s']);
  const end=run({}).state;
  for(const m of end.manh)for(const d of M.dauOf(end,m,'2027-02-04T09:00')){
    assert.ok(typeof d.text==='string'&&d.text.length>8,m.id+' '+d.loai);
    assert.ok(!/\{\w+\}|undefined|NaN|null/.test(d.text),d.text);
  }
});

// ---------------- B4 · Luật lời Quy Lão ----------------
test('B4 · mọi câu của Quy Lão, truyện và lời trích trong Cốt Kinh qua bộ lọc lời', ()=>{
  const vars={vet:{thoi:'Dậu'},le:{a:35,b:30,c:25}};
  for(const [id,l] of Object.entries(QUY_LOI)){
    const text=Q.render(id,vars[id]??{});
    assert.ok(text,id);assert.deepEqual(Q.lint(text,l.thi),[],id+': '+text);
  }
  for(const line of TRUYEN.dong)assert.deepEqual(Q.lint(line),[],line);
  for(const k of KINH)for(const x of [...k.than,k.van])if(/Quy Lão/.test(x.text))assert.deepEqual(Q.lint(x.text),[],x.text);
  assert.ok(Q.lint('Ngươi sẽ làm được.').length,'câu có “sẽ” bị chặn');
  assert.ok(Q.lint('Chúc mừng ngươi.').length);
  assert.equal(Q.render('vet',{}),null,'thiếu dữ liệu thì im lặng');
  assert.equal(Q.render('le',{a:35,b:30}),null);
  assert.ok(LOI_MO.every(k=>k.text.length<=120));
});
test('B4 · ngủ giờ Tý–Dần, tư thế theo giờ, Im lặng tắt lời', ()=>{
  assert.deepEqual([23,0,4.9,5,12,21.5].map(Q.ngu),[true,true,true,false,false,false]);
  assert.equal(Q.tuThe(2,{vua:'khac'}),'nuoc');
  assert.equal(Q.tuThe(12),'phoi');assert.equal(Q.tuThe(22),'lim');assert.equal(Q.tuThe(9,{vua:'qua'}),'rut');
  const {log}=H.replay({_0:{them:[{act:{type:'quyChe',mode:'im'},at:'2026-12-06T21:40'}]}});
  assert.equal(loiOf(log).length,0);
});
test('B4 · hành trình mặc định: tám câu đúng ngày, mỗi câu một lần', ()=>{
  const said=loiOf(run({}).log).map(l=>[l.id,L.dayOf(l.at)]);
  assert.deepEqual(said,[['dau','2026-12-06'],['vet','2026-12-07'],['le','2026-12-13'],['mep','2026-12-15'],['dong','2026-12-22'],
    ['cot','2027-01-01'],['manh','2027-01-04'],['giap','2027-02-04']]);
});
test('B4 · phép thử mờ: lựa chọn ngẫu nhiên không phá luật lời', ()=>{
  const words=['Tối nay ta học bài năm SQL.','Mai ta chạy bộ.','Ta sẽ ngủ sớm.','đọc sách','  ','Báo cáo thuế xong trước 11 giờ.','Ta viết.'];
  for(let seed=1;seed<=40;seed++){
    const r=rng(seed),chon={};
    for(const b of H.NHIP){
      if(b.kind!=='lam'||!b.act)continue;
      const x=r();
      if(b.tuy&&x<0.25){chon[b.id]={bo:true};continue;}
      if(x<0.55)continue;
      const a=structuredClone(b.act);
      if(a.loi!==undefined)a.loi=words[Math.floor(r()*words.length)];
      if(a.text!==undefined)a.text=words[Math.floor(r()*words.length)];
      if(a.phut!==undefined)a.phut=1+Math.floor(r()*120);
      if(a.type==='doc'){a.qua=r()<0.5?'qua':'khac';a.hoc=['da','chua',undefined][Math.floor(r()*3)];}
      chon[b.id]={act:a};
    }
    const {state,log}=H.replay(chon);
    const lines=loiOf(log),perDay={};
    for(const l of lines){
      assert.deepEqual(Q.lint(l.text,l.thi),[],l.text);
      assert.ok(!Q.ngu(L.hourOf(l.at)),'không nói khi ngủ');
      if(l.tu){perDay[L.dayOf(l.at)]=(perDay[L.dayOf(l.at)]??0)+1;}
      assert.ok(!l.events.some(e=>e.e==='doc'&&e.qua==='qua')||l.events.some(e=>e.e==='cham'),'im lặng sau Quả');
    }
    for(const [d,n] of Object.entries(perDay))assert.ok(n<=1,'seed '+seed+': '+d+' có '+n+' câu tự nói');
    assert.equal(new Set(lines.map(l=>l.id)).size,lines.length,'mỗi câu một lần trong đời');
    for(const m of state.manh){
      if(!m.be)assert.ok(!M.dauOf(state,m).some(d=>d.loai==='the-be'),'Thế không tự gãy');
      if(!m.hoc||!m.doc?.hoc)assert.ok(!M.dauOf(state,m).some(d=>d.loai==='lien'),'không nối hốc–quả khi không rõ');
    }
    assert.ok(state.manh.every(m=>m.loi.trim()),'không có mảnh lời trống');
  }
});

// ---------------- B1 · Cô lập dữ liệu ----------------
test('B1 · Cửa Hạ không chạm bộ nhớ nào', ()=>{
  const spy=spyStorage();
  const had=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  Object.defineProperty(globalThis,'localStorage',{value:spy,configurable:true});
  try{H.replay({});}finally{
    if(had)Object.defineProperty(globalThis,'localStorage',had);else delete globalThis.localStorage;
  }
  assert.deepEqual(spy.log,[]);
});
test('B1 · Cửa riêng chỉ đọc ghi khóa thien-menh.lab01', ()=>{
  const spy=spyStorage({'thien-menh':'{"ban":"chinh"}','thien-menh.cot-dai':'{"v":2}','thien-menh.cot-dai.ui':'{}'});
  const kho=createKho(spy);
  let {state:s,moi}=kho.read();
  assert.ok(moi);
  const acts=[[{type:'loiMo',text:'Ta khắc điều ta sẽ làm.'},'2026-12-05T20:00'],[{type:'khac',loi:'Tối nay ta viết hai câu SQL.'},'2026-12-05T20:01'],
    [{type:'khoan',id:'m1',ngay:'2026-12-05',from:21,to:22},'2026-12-05T20:02'],[{type:'batLua',ref:'m1'},'2026-12-05T21:00'],[{type:'tatLua'},'2026-12-05T21:30'],
    [{type:'doc',id:'m1',qua:'qua',hoc:'da'},'2026-12-05T22:00'],[{type:'maiKhac',start:'2026-12-06',loi:'Tuần này ta…'},'2026-12-05T22:01']];
  for(const [a,at] of acts){const r=H.step(s,a,at);assert.equal(r.err,null,JSON.stringify(a));s=r.state;assert.ok(kho.write(s));}
  assert.equal(kho.read().state.manh[0].lua[0].phut,30);
  assert.ok(kho.clear());
  assert.equal(spy.data.has(KHO_KEY),false);
  assert.deepEqual([...new Set(spy.log.map(x=>x[1]))],[KHO_KEY]);
  assert.equal(spy.data.get('thien-menh'),'{"ban":"chinh"}');
  assert.equal(spy.data.size,3);
});
test('B1 · dữ liệu hỏng không bị ghi đè; kiểm từng mảnh; xuất rồi nạp giữ nguyên', ()=>{
  const bad=spyStorage({[KHO_KEY]:'{không phải json'});
  const r=createKho(bad).read();
  assert.equal(r.state,null);assert.equal(r.hong,'{không phải json');
  assert.ok(!bad.log.some(x=>x[0]==='set'));
  assert.match(createKho(spyStorage({[KHO_KEY]:'{"v":9}'})).read().ly,/Phiên bản/);
  const raw={v:1,manh:[{id:'a',loi:'Lời tốt.',at:'2026-12-06T21:00'},{id:'b',loi:'',at:'2026-12-06T21:00'},{id:'c',loi:'Giờ hỏng.',at:'hôm qua'},
    {id:'d',loi:'Lửa hỏng bỏ, mảnh giữ.',at:'2026-12-06T22:00',lua:[{from:'x',phut:5},{from:'2026-12-06T22:10',phut:20,cach:'gio'}]}],
    boc:{'2026-12-06':'2026-12-15T12:00','x':'y'},chon:{quy:'im'}};
  const s=M.sanitize(raw);
  assert.deepEqual(s.manh.map(m=>m.id),['a','d']);
  assert.equal(s.manh[1].lua.length,1);
  assert.deepEqual(Object.keys(s.boc),['2026-12-06']);
  assert.equal(s.chon.quy,'im');
  assert.equal(M.sanitize({v:2}),null);
  const full=run({}).state;
  const back=importText(exportText(full,{at:'2027-02-04T09:00'}));
  assert.deepEqual(back,M.sanitize(full));
  assert.deepEqual(M.sanitize(JSON.parse(JSON.stringify(full))).manh.length,full.manh.length);
  assert.equal(importText('rác'),null);
});
test('B1 · mã mảnh mới không trùng khi bản nạp có seq thấp', ()=>{
  const s=M.sanitize({v:1,seq:0,manh:[{id:'m1',loi:'Cũ.',at:'2026-12-06T21:00'}]});
  const r=M.apply(s,{type:'khac',loi:'Mới.'},'2026-12-07T08:00');
  assert.ok(!r.loi);assert.equal(r.state.manh.length,2);
  assert.notEqual(r.state.manh[1].id,'m1');
});

// ---------------- Hình tạm ----------------
test('Hình tạm · mai tuần đánh dấu ô có hốc và ô đã nứt; bả cốt nối chỉ đỏ', ()=>{
  const svg=maiSvg('Giáp Tý',{0:{from:17,to:18},2:{from:17,to:18}},{0:1});
  assert.equal((svg.match(/class="o hoc nut"/g)??[]).length,1);
  assert.equal((svg.match(/class="o hoc "/g)??[]).length,1);
  assert.equal((chiSvg({noi:[{ref:'a'},{ref:'b'}]}).match(/chi-do/g)??[]).length,2);
  assert.ok(!chiSvg(null).includes('khac-chi'));
});
