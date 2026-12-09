import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode,read,write,SAVE_KEY} from '../game/storage.js';
import * as CD from '../game/cot-dai.js';
import {buildSample,clearSample,prefixedStorage,SAMPLE_PREFIX} from '../game/cot-dai-sample.js';

const at=(h,m=0,day=2)=>new Date(2026,11,day,h,m);
class Memory{
  constructor(){this.map=new Map();}
  get length(){return this.map.size;}
  key(i){return [...this.map.keys()][i]??null;}
  getItem(k){return this.map.has(k)?this.map.get(k):null;}
  setItem(k,v){this.map.set(k,String(v));}
  removeItem(k){this.map.delete(k);}
}
function world(){
  let n=0;
  const id=()=>'t-'+(++n);
  let s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at(7)).state;
  s=apply(s,{type:'add',data:{title:'Học 60 phút',field:'Học tập',period:'daily',priority:'Vừa',difficulty:2,mode:'minutes',target:60}},at(7),id).state;
  s=apply(s,{type:'add',data:{title:'Đọc sách',field:'Tinh thần',period:'daily',priority:'Vừa',difficulty:1,mode:'check'}},at(7),id).state;
  let r=CD.freshRitual();
  return {
    get s(){return s;},get r(){return r;},set r(v){r=v;},
    sow(input,d){r=CD.sow(r,s,input,d);},
    session(minutes,begin,hole){
      const task=hole??undefined;
      s=apply(s,{type:'focusStart',minutes:Math.max(25,minutes),client:'c',...(task?{task}:{})},begin,id).state;
      const timer=s.timer.id;
      r=CD.noteStart(r,timer,hole??null,begin);
      const end=new Date(begin.getTime()+minutes*60000);
      s=apply(s,{type:'focusEnd',id:timer,client:'c'},end,id).state;
      s=apply(s,{type:'focusConfirm',id:timer,client:'c',extra:Math.floor(s.timer.uncertain/60000)},end,id).state;
      s=decode(JSON.stringify(s));
      return 'focus:'+timer;
    },
  };
}

test('dữ liệu mẫu đi qua engine và hợp lệ với bản lưu chính',()=>{
  const {state,ritual}=buildSample(at(10));
  assert.equal(decode(JSON.stringify(state)).version,2);
  assert.ok(CD.validRitual(ritual));
  const bones=CD.recentBones(state,ritual,at(10));
  assert.equal(bones.length,7);
  assert.ok(bones.some(b=>b.rest),'có một ngày nghỉ để vẽ Vân Nghỉ');
  assert.ok(bones.some(b=>b.chanThoi)&&bones.some(b=>b.chanChuong));
});

test('kho mẫu có tiền tố riêng, không chạm khóa bản lưu thật',()=>{
  const base=new Memory();
  base.setItem(SAVE_KEY,'thật');
  const store=prefixedStorage(base);
  write(store,buildSample(at(10)).state);
  assert.equal(base.getItem(SAVE_KEY),'thật');
  assert.ok(read(store).profile);
  clearSample(base);
  assert.equal(base.length,1);
  assert.ok(!base.key(0).startsWith(SAMPLE_PREFIX));
});

test('gieo mệnh từ khoét lỗ; phiên gắn lỗ và cộng phút vào nhiệm vụ qua luồng chính',()=>{
  const w=world();
  w.sow({tasks:['t-1','t-2'],hour:19},at(8));
  let bone=CD.boneOf(w.s,w.r,'2026-12-02');
  assert.deepEqual(bone.holes.map(h=>h.task),['t-1','t-2']);
  assert.equal(bone.cracks.length,0);
  w.session(30,at(19,5),'t-1');
  bone=CD.boneOf(w.s,w.r,'2026-12-02');
  assert.equal(bone.holes[0].cracks.length,1);
  assert.equal(bone.holes[0].cracks[0].minutes,30);
  assert.equal(w.s.tasks[0].entries['2026-12-02'].value,30,'phút đi vào nhiệm vụ như Bế quan thường');
  w.session(20,at(21),null);
  bone=CD.boneOf(w.s,w.r,'2026-12-02');
  assert.equal(bone.holes.length,3);
  assert.equal(bone.holes[2].seeded,false);
});

test('Chân Thời chỉ khi đã gieo trước lúc nung và bắt đầu trong khung giờ',()=>{
  const w=world();
  w.sow({tasks:[],hour:19},at(8));
  const early=w.session(25,at(18,44));
  const inside=w.session(25,at(19,40));
  const late=w.session(25,at(20,0));
  const crack=id=>CD.boneOf(w.s,w.r,'2026-12-02').cracks.find(c=>c.id===id);
  assert.equal(crack(early).trueTime,false);
  assert.equal(crack(inside).trueTime,true);
  assert.equal(crack(late).trueTime,false);
  // Đổi giờ đoán sau khi đã nung không viết lại vết nứt cũ.
  w.sow({tasks:[],hour:20},at(21));
  assert.equal(crack(inside).trueTime,true);
  assert.equal(crack(late).trueTime,false);
});

test('gieo sau khi đã bắt đầu, hoặc phiên mở ngoài Cốt Đài, không được xét Chân Thời',()=>{
  const w=world();
  const id=w.session(25,at(19,0));
  w.sow({tasks:[],hour:19},at(19,30));
  assert.equal(CD.boneOf(w.s,w.r,'2026-12-02').cracks.find(c=>c.id===id).trueTime,false);
  w.r={...w.r,starts:{}};
  const c=CD.boneOf(w.s,w.r,'2026-12-02').cracks[0];
  assert.equal(c.startedAt,null);
  assert.equal(c.trueTime,false);
});

test('phiên dưới năm phút chỉ để vết xém: không nứt, không Cốt Dư, không thêm ngày căn cốt',()=>{
  const w=world();
  w.sow({tasks:[],hour:19},at(8));
  w.session(3,at(19,0));
  const bone=CD.boneOf(w.s,w.r,'2026-12-02');
  assert.equal(bone.cracks.length,0);
  assert.equal(bone.scorches.length,1);
  const g=CD.growthOf(w.s,w.r,at(22));
  assert.equal(g.cotDu,0);
  assert.equal(g.canCot,0);
  assert.equal(g.honVan,0);
});

test('Căn cốt tính theo ngày, Cốt Dư tối đa hai, Hồn văn tối đa hai mỗi ngày',()=>{
  const w=world();
  w.sow({tasks:[],hour:9,obstacle:'distract',answer:'away'},at(8));
  for(const h of [9,10,11,12])w.session(60,at(h,0));
  w.r=CD.judge(w.r,'2026-12-02','met',at(22));
  const g=CD.growthOf(w.s,w.r,at(22));
  assert.equal(g.canCot,1,'bốn giờ trong một ngày vẫn là một ngày');
  assert.equal(g.cotDu,CD.COT_DU_MAX);
  assert.equal(g.honVan,2);
  assert.equal(g.tier.name,'Khai Cốt');
  assert.equal(CD.tierOf(7).name,'Ngọc Cốt');
  assert.equal(CD.tierOf(400).next,null);
});

test('mệnh từ đã Ứng tính là ngày đã khắc dù không Bế quan',()=>{
  const w=world();
  w.sow({tasks:['t-2']},at(8));
  const s=apply(w.s,{type:'complete',id:'t-2'},at(20),()=> 'x').state;
  const bone=CD.boneOf(s,w.r,'2026-12-02');
  assert.equal(bone.holes[0].fulfilled,true);
  assert.equal(bone.carved,true);
  assert.equal(CD.growthOf(s,w.r,at(21)).canCot,1);
});

test('khoản thưởng Bế quan ghi một lần; xác nhận lại không thêm vết nứt',()=>{
  const w=world();
  const id=w.session(30,at(19));
  const timer=id.slice(6);
  const again=apply(w.s,{type:'focusConfirm',id:timer,client:'c'},at(20)).state;
  assert.equal(Object.keys(again.grants).filter(k=>k.startsWith('focus:')).length,1);
  assert.equal(CD.boneOf(again,w.r,'2026-12-02').cracks.length,1);
});

test('gieo giới hạn mệnh từ, chỉ nhận việc trong lịch và cần ít nhất một nội dung',()=>{
  const w=world();
  assert.throws(()=>w.sow({tasks:['khong-co']},at(8)));
  assert.throws(()=>w.sow({tasks:['t-1','t-2','t-1','t-3','t-4']},at(8)));
  assert.throws(()=>w.sow({tasks:[]},at(8)));
  assert.throws(()=>w.sow({tasks:[],hour:9.1},at(8)));
  assert.throws(()=>w.sow({tasks:[],obstacle:'ma'},at(8)));
  w.sow({tasks:['t-1','t-1']},at(8));
  assert.equal(w.r.days['2026-12-02'].seeds.length,1);
});

test('Chướng Triệu chỉ đáp cho hôm nay hoặc hôm qua và cần đã gieo trở ngại',()=>{
  const w=world();
  w.sow({tasks:['t-1']},at(8));
  assert.throws(()=>CD.judge(w.r,'2026-12-02','met',at(22)));
  w.sow({tasks:['t-1'],obstacle:'tired',answer:'pause'},at(8,5));
  const r=CD.judge(w.r,'2026-12-02','open',at(22));
  assert.equal(r.days['2026-12-02'].verdict,'open');
  assert.throws(()=>CD.judge(r,'2026-12-02','met',at(9,0,5)));
  assert.equal(CD.boneOf(w.s,r,'2026-12-02').chanChuong,false,'"chưa đáp" không làm thiệt, cũng không khắc Chân Văn');
});

test('khóa nghi thức hỏng không chặn trang và bị từ chối khi sai cấu trúc',()=>{
  assert.deepEqual(CD.readRitual(null),{ritual:CD.freshRitual(),broken:false,migrated:false});
  assert.equal(CD.readRitual('{').broken,true);
  assert.equal(CD.readRitual(JSON.stringify({version:1,days:{'2026-13-40':{at:1,seeds:[]}},starts:{}})).broken,true);
  assert.equal(CD.readRitual(JSON.stringify({version:1,days:{},starts:{'a b':{at:1,day:'2026-12-02',hole:null}}})).broken,true);
  const w=world();
  w.sow({tasks:['t-1'],hour:19.25,obstacle:'delay',answer:'five'},at(8));
  assert.equal(CD.readRitual(JSON.stringify(w.r)).broken,false);
});

test('hình vết nứt cố định theo dữ liệu, dài theo phút có trần, nhánh ngọc khi Chân Thời',()=>{
  const a=CD.crackShape({seed:42,minutes:25,trueTime:false});
  assert.deepEqual(a,CD.crackShape({seed:42,minutes:25,trueTime:false}));
  const long=CD.crackShape({seed:42,minutes:120,trueTime:true});
  const longer=CD.crackShape({seed:42,minutes:600,trueTime:true});
  assert.ok(long.length>a.length);
  assert.equal(longer.length,long.length);
  assert.equal(long.branches.filter(b=>b.jade).length,1);
  assert.equal(a.branches.some(b=>b.jade),false);
  assert.equal(CD.windowLabel(0),'23h45–00h45');
});

// --- MD3a.1 · Linh Cảnh ---
import * as SKY from '../game/cot-dai-sky.js';

test('Chân Thời khớp khung giờ qua nửa đêm giống windowLabel',()=>{
  const start=(h,m,hour)=>({at:at(h,m).getTime(),hour,seededAt:at(h,m).getTime()-1});
  assert.equal(CD.trueTime(start(0,20,23.75)),true,'23h45 đoán, bắt đầu 00h20');
  assert.equal(CD.trueTime(start(23,50,0)),true,'00h00 đoán, bắt đầu 23h50');
  assert.equal(CD.trueTime(start(1,0,23.75)),false);
  assert.equal(CD.trueTime(start(19,0,19.25)),true);
  assert.equal(CD.trueTime(start(18,59,19.25)),false);
});

test('nghi thức v1 được nâng lên v2, Ấn ký giữ Căn cốt khi chi tiết bị cắt hoặc việc bị xóa',()=>{
  const w=world();
  w.sow({tasks:['t-1'],hour:19,obstacle:'delay',answer:'five'},at(8));
  w.session(30,at(19,5),'t-1');
  w.r=CD.judge(w.r,'2026-12-02','met',at(21));
  const v1={version:1,days:w.r.days,starts:w.r.starts};
  const up=CD.readRitual(JSON.stringify(v1));
  assert.equal(up.migrated,true);assert.equal(up.broken,false);
  assert.equal(CD.validRitual(up.ritual),true);
  const sealed=CD.sealMarks(up.ritual,w.s);
  assert.deepEqual(sealed.marks,{'2026-12-02':'ctg'});
  assert.equal(CD.sealMarks(sealed,w.s),sealed,'không có dấu mới thì giữ nguyên đối tượng');
  // Cắt toàn bộ chi tiết nghi thức và bỏ khoản thưởng: Ấn ký vẫn giữ ngày và Chân Văn.
  const bare={...sealed,days:{},starts:{}};
  const empty={...w.s,grants:{},tasks:[]};
  const g=CD.growthOf(empty,bare,at(22));
  assert.equal(g.canCot,1);assert.equal(g.honVan,2);
  assert.equal(CD.readRitual(JSON.stringify({...sealed,marks:{'2026-12-02':'x'}})).broken,true);
  assert.equal(CD.readRitual(JSON.stringify({version:1,days:{},starts:{},marks:{}})).broken,true);
});

test('Thiên Bàn: góc và canh giờ, cung phiên theo giờ bắt đầu',()=>{
  assert.equal(SKY.hourAt(SKY.dialAngle(19.25)),19.25);
  assert.equal(SKY.hourAt(SKY.dialAngle(0)),0);
  assert.ok(Math.abs(Math.sin(SKY.dialAngle(12))+1)<1e-9,'chính ngọ ở đỉnh');
  assert.equal(SKY.shichenOf(23.5).name,'Tý');assert.equal(SKY.shichenOf(0.5).name,'Tý');
  assert.equal(SKY.shichenOf(12).name,'Ngọ');assert.equal(SKY.shichenOf(18).name,'Dậu');
  const w=world();
  w.sow({tasks:['t-1'],hour:19},at(8));
  w.session(30,at(19,5),'t-1');
  const {arcs,unplaced}=SKY.daySessions(w.s,w.r,'2026-12-02',at(22));
  assert.equal(unplaced,0);assert.equal(arcs.length,1);
  assert.ok(Math.abs(arcs[0].from-(19+5/60))<1e-6);assert.ok(Math.abs(arcs[0].to-arcs[0].from-0.5)<1e-6);
  assert.equal(arcs[0].trueTime,true);
});

test('Thiên Cơ dẫn đúng bước theo trạng thái',()=>{
  const w=world();
  assert.equal(SKY.guide(w.s,w.r,at(8)).step,'gieo');
  w.sow({tasks:['t-1'],hour:19,obstacle:'tired',answer:'pause'},at(8));
  assert.equal(SKY.guide(w.s,w.r,at(10)).step,'luyen');
  assert.match(SKY.guide(w.s,w.r,at(19,10)).line,/Triệu tinh đang sáng/);
  w.session(30,at(19,10),'t-1');
  assert.equal(SKY.guide(w.s,w.r,at(20)).step,'khai','tối có Chướng Triệu chưa đáp');
  w.r=CD.judge(w.r,'2026-12-02','calm',at(20));
  assert.equal(SKY.guide(w.s,w.r,at(20)).step,'hoan');
});
