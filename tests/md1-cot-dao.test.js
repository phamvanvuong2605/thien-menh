import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {BONES,poseJoints,piecesFrom,assemblyPlan,assembledPieces,SUMMON,createRagdoll,stepRagdoll,ragdollPieces,createGait,stepGait,vec} from '../game/ma-dao/bone-rig.js';
import {createSim,step,castSummon,dismissAll,TUNING,SCALE,inside,DT} from '../game/ma-dao/md1-sim.js';

const d=(a,b)=>vec.len(vec.sub(a,b));
const pose=(extra={})=>poseJoints({x:700,y:900,theta:0.6,s:SCALE,...extra});

test('IK giữ đúng độ dài xương đùi, ống chân và cánh tay', () => {
  for(const hand of [{L:{x:-20,y:10,z:60},R:{x:22,y:-10,z:100}},{L:{x:-30,y:8,z:90},R:{x:-8,y:35,z:48}}]){
    const j=pose({hand,crouch:0.3,lean:0.4});
    assert.ok(Math.abs(d(j.hipL,j.kneeL)-BONES.thigh*SCALE)<0.05);
    assert.ok(Math.abs(d(j.kneeR,j.ankR)-BONES.shin*SCALE)<0.05);
    assert.ok(Math.abs(d(j.shR,j.elR)-BONES.upper*SCALE)<0.05);
    assert.ok(Math.abs(d(j.elL,j.wrL)-BONES.fore*SCALE)<0.05);
  }
});

test('Ngưng Cốt: mảnh xương nằm dưới đất lúc đầu và khớp đúng tư thế khi kết thúc', () => {
  const target=piecesFrom(pose());
  const plan=assemblyPlan({x:700,y:900},3);
  assert.ok(assembledPieces(target,plan,0).every(p=>p.alpha===0&&p.stage==='buried'));
  const mid=assembledPieces(target,plan,SUMMON.gather+SUMMON.erupt*0.9);
  assert.ok(mid.some(p=>p.stage==='erupt'&&p.pts[0].z>0));
  const done=assembledPieces(target,plan,SUMMON.total);
  done.forEach((p,i)=>{assert.equal(p.stage,'set');p.pts.forEach((q,k)=>assert.ok(d(q,target[i].pts[k])<0.01,p.id));});
  // sọ khớp sau cùng
  const order=plan.map(p=>p.convergeAt);assert.equal(Math.max(...order),plan.find(p=>p.id==='skull').convergeAt);
});

test('Tán Cốt: ragdoll sụp, rời khớp và nằm yên trên mặt đất', () => {
  const pieces=piecesFrom(pose());
  const rd=createRagdoll(pieces,null,DT,vec.v(40,0,20),5);
  for(let i=0;i<120*4;i++)stepRagdoll(rd,DT);
  const out=ragdollPieces(rd);
  assert.ok(out.every(p=>p.pts.every(q=>q.z>=0)));
  assert.ok(rd.settled,'năng lượng '+rd.energy);
  assert.ok(rd.links.every(l=>!l.alive));
  const top=Math.max(...out.flatMap(p=>p.pts.map(q=>q.z)));
  assert.ok(top<25,'xương đã đổ xuống: '+top);
  // mảnh cứng giữ hình
  rd.parts.forEach(pc=>pc.rigid.forEach(([a,b,rest])=>assert.ok(Math.abs(d(pc.pts[a].p,pc.pts[b].p)-rest)<0.5,pc.id)));
});

test('Bước chân chỉ nhấc một chân mỗi lần và theo kịp thân', () => {
  const g=createGait(700,900,0,SCALE);let x=700;
  for(let i=0;i<240;i++){x+=80*DT;stepGait(g,x,900,0,80,0,DT,SCALE);assert.ok(g.feet.filter(f=>f.t<1).length<=1);}
  assert.ok(g.feet.every(f=>Math.abs(f.x-x)<40));
});

test('Chu trình đầy đủ: Khởi Cốt → Ngưng Cốt → Ngự Cốt hạ Thanh Lang → Tán Cốt', () => {
  const sim=createSim(2);const seen=new Set();
  assert.ok(castSummon(sim));
  assert.equal(castSummon(sim),false,'đang thi pháp thì không chồng lệnh');
  let downAt=null;
  for(let i=0;i<120*40&&downAt===null;i++){
    step(sim,{summon:i%(120*3)===0});
    for(const e of sim.events){seen.add(e.type);if(e.type==='wolfDown')downAt=sim.t;}sim.events.length=0;
  }
  for(const t of ['cast','summon','erupt','lock','ignite','swing','hit','wolfDown'])assert.ok(seen.has(t),t);
  assert.ok(downAt<40);
  assert.ok(sim.soldiers.filter(s=>s.state!=='falling').length<=TUNING.hero.max);
  assert.ok(dismissAll(sim)>0);
  for(let i=0;i<120*5;i++){step(sim);sim.events.length=0;}
  assert.equal(sim.soldiers.length,0);
});

test('Hết âm khí thì cốt binh tự tan rã', () => {
  const sim=createSim(4);sim.wolf.x=-999;sim.wolf.state='dead';sim.wolf.st=-1e9;
  castSummon(sim);
  const types=[];
  for(let i=0;i<120*(TUNING.soldier.life+10);i++){step(sim);for(const e of sim.events)types.push(e.type+':'+(e.why??''));sim.events.length=0;}
  assert.ok(types.includes('collapse:spent'));
  assert.equal(sim.soldiers.length,0);
});

test('Diễn viên luôn ở trong vùng đi được của U Cốt Lâm', () => {
  const sim=createSim(1);
  for(let i=0;i<120*6;i++)step(sim,{x:Math.cos(i/90),y:Math.sin(i/70)});
  assert.ok(inside(sim.hero.x,sim.hero.y));
});

test('MD1 tách khỏi bản lưu và chỉ mở qua ?md=1', async () => {
  for(const f of ['../game/ma-dao/bone-rig.js','../game/ma-dao/md1-sim.js','../ui/ma-dao/md1.js','../ui/ma-dao/bone-paint.js']){
    const src=await readFile(new URL(f,import.meta.url),'utf8');
    assert.ok(!/localStorage|storage\.js|indexedDB/.test(src),f);
  }
  const boot=await readFile(new URL('../ui/boot.js',import.meta.url),'utf8');
  assert.match(boot,/get\('md'\)==='1'/);
  assert.match(boot,/import\('\.\/app\.js'\)/);
});

test('MD1a: mọi tạo hình Đạo Nhân đều có tệp ảnh và neo nằm trong ảnh', async () => {
  const {stat}=await import('node:fs/promises');
  const src=await readFile(new URL('../ui/ma-dao/md1.js',import.meta.url),'utf8');
  const entries=[...src.matchAll(/img:'(\/assets\/ma-dao\/[^']+)',ax:(\d+),ay:(\d+)/g)];
  assert.ok(entries.length>=3);
  for(const [,path,ax,ay] of entries){
    const file=new URL('..'+path,import.meta.url);
    assert.ok((await stat(file)).size>10000,path);
    const buf=await readFile(file);
    const w=buf.readUIntLE(24,3)+1,h=buf.readUIntLE(27,3)+1; // VP8X canvas
    assert.ok(+ax<w&&+ay<h,`${path} ${ax},${ay} trong ${w}×${h}`);
  }
  assert.match(src,/HEROES\[params\.get\('hero'\)\]/);
});

test('MD1b: chuỗi thi pháp liền mạch và P7 chạm đất đúng lúc xương trồi', async () => {
  const src=await readFile(new URL('../ui/ma-dao/md1.js',import.meta.url),'utf8');
  const tl=JSON.parse(src.match(/const CAST_TL=(\[.*?\]\]);/)[1].replaceAll("'",'"'));
  assert.equal(tl[0][0],0);assert.equal(tl[0][2],'P1');assert.equal(tl.at(-1)[3],'P1');
  for(let i=1;i<tl.length;i++){assert.equal(tl[i][0],tl[i-1][1]);assert.equal(tl[i][2],tl[i-1][3]);}
  assert.deepEqual(tl.map(s=>s[3]).filter((k,i,a)=>k!==a[i-1]),['P5','P6','P7','P1']);
  const strike=tl.find(s=>s[2]==='P7'&&s[3]==='P7')[0];
  assert.ok(Math.abs(strike-(TUNING.hero.castTime+SUMMON.gather))<1e-9,'P7 '+strike);
  assert.equal(Number(src.match(/const CAST_END=([\d.]+);/)[1]),tl.at(-1)[1]);
});

test('MD1d: Bạch Cốt Tướng F2 hiện thế, chém quét đánh văng Thanh Lang, không bị ngắt đòn và tan rã', async () => {
  const {aliveOf}=await import('../game/ma-dao/md1-sim.js');
  const sim=createSim(5);
  assert.ok(castSummon(sim,'f2'));
  for(let i=0;i<120;i++){step(sim);sim.events.length=0;}
  assert.equal(castSummon(sim,'f2'),false,'chỉ một Cốt Tướng');
  assert.ok(castSummon(sim),'F1 vẫn triệu hồi được song song');
  const seen=new Set();let knocked=false,f2Swing=0,interrupted=false;
  for(let i=0;i<120*30;i++){
    step(sim);
    const g=sim.soldiers.find(s=>s.kind==='f2');
    if(g?.attack)f2Swing=Math.max(f2Swing,g.attack.t);
    for(const e of sim.events){seen.add(e.type+(e.big?':big':''));if(e.type==='bite'&&e.big&&g&&g.attack===null&&f2Swing>0&&f2Swing<TUNING.f2.windup)interrupted=true;}
    if(sim.wolf.knock)knocked=true;
    sim.events.length=0;
  }
  for(const t of ['f2Ready','slam','hit:big','wolfDown','stomp'])assert.ok(seen.has(t),t);
  assert.ok(knocked,'đòn chém đánh văng sói');
  assert.equal(interrupted,false);
  assert.ok(aliveOf(sim,'f2')<=1);
  dismissAll(sim);
  for(let i=0;i<120*4;i++){step(sim);sim.events.length=0;}
  assert.equal(sim.soldiers.filter(s=>s.kind==='f2').length,0);
});

test('MD1e: Cốt Tướng đặt chân không trượt, nhấc một chân mỗi lần, bước lao chạm đất cùng lúc kiếm chém', async () => {
  const {f2Motion}=await import('../ui/ma-dao/f2.js');
  const sim=createSim(7);sim.wolf.x=1250;sim.wolf.y=470/0.62;
  castSummon(sim,'f2');
  let prev=null,slide=0,both=0,slamAt=null,heavyAt=null,steps=0;
  for(let i=0;i<120*16;i++){
    step(sim,i>120*5&&i<120*7?{x:-1}:{});
    const g=sim.soldiers.find(s=>s.kind==='f2');
    for(const e of sim.events)if(e.type==='slam'&&slamAt===null)slamAt=sim.t;
    sim.events.length=0;
    if(!g||g.state!=='fight')continue;
    const {events,pose}=f2Motion(g,sim.t,DT);
    for(const e of events){steps++;if(e.heavy&&heavyAt===null)heavyAt=sim.t;}
    const feet=g._m.feet.map(f=>({x:f.x,y:f.y,sw:!!f.sw}));
    if(feet.every(f=>f.sw))both++;
    if(prev)feet.forEach((f,k)=>{if(!f.sw&&!prev[k].sw)slide=Math.max(slide,Math.hypot(f.x-prev[k].x,f.y-prev[k].y));});
    prev=feet;
    for(const v of Object.values(pose.rot))assert.ok(Number.isFinite(v));
  }
  assert.equal(slide,0,'bàn chân chạm đất không trượt');
  assert.equal(both,0,'không bao giờ nhấc cả hai chân');
  assert.ok(steps>=3,'có bước chân: '+steps);
  assert.ok(slamAt!==null&&heavyAt!==null,'có đòn chém và bước lao');
  assert.ok(Math.abs(slamAt-heavyAt)<=DT*2+1e-9,`bước lao ${heavyAt} trùng lúc chạm ${slamAt}`);
});

test('MD2a: Cốt Thứ — nhấn ghim 1 mũi, giữ kết 3 mũi xuyên thấu, khóa mục tiêu, hồi chiêu, F2 kích nổ mũi ghim', async () => {
  const {thuTier}=await import('../game/ma-dao/md1-sim.js');
  assert.deepEqual([0.1,0.5,0.9].map(thuTier),[1,2,3]);
  const sim=createSim(9);sim.thuMode='md2a';const w=sim.wolf;w.x=1000;w.y=580/0.62;w.state='prowl';w.appear=1;
  const run=(n,inp={})=>{const ev=[];for(let i=0;i<n;i++){step(sim,inp);ev.push(...sim.events);sim.events.length=0;}return ev;};
  // nhấn nhanh: một mũi, tự khóa sói, ghim lại, làm chậm
  let ev=run(5,{thuDown:true});ev.push(...run(120));
  const fire=ev.find(e=>e.type==='thuFire');
  assert.equal(fire.n,1);assert.ok(fire.lock,'tự khóa Thanh Lang');
  const hit=ev.find(e=>e.type==='thuHit');
  assert.ok(hit&&hit.embed,'mũi ghim vào sói');
  assert.ok(ev.findIndex(e=>e.type==='thuHit')>ev.findIndex(e=>e.type==='thuFire'),'trúng sau khi phóng');
  assert.equal(w.embedded.length,1);
  // không spam: nhấn lại ngay trong hồi chiêu thì không phóng
  sim.hero.thuCd=0.5;ev=run(30,{thuDown:true});assert.ok(!ev.some(e=>e.type==='thuFire'));
  run(120);
  // giữ đủ lâu: 3 mũi, mũi giữa xuyên thấu (không ghim)
  w.x=sim.hero.x+250;w.y=sim.hero.y;w.state='prowl';w.hp=999;w.embedded=[];
  ev=run(Math.ceil(TUNING.thu.full*120)+2,{thuDown:true});ev.push(...run(90));
  const f3=ev.find(e=>e.type==='thuFire');assert.equal(f3.n,3);
  assert.ok(ev.some(e=>e.type==='thuHit'&&e.pierce&&!e.embed),'mũi giữa xuyên thấu');
  assert.ok(sim.hero.thuCd>0||ev.length);
  // F2 chém kích nổ mũi ghim
  w.embedded=[{t:-30,id:1},{t:-30,id:2}];w.hp=999;
  castSummon(sim,'f2');ev=run(120*12);
  const burst=ev.find(e=>e.type==='thuBurst');
  assert.ok(burst&&burst.n>=1,'F2 kích nổ mũi ghim');
});

test('MD2a.1: Hư Không Ngự Cốt — ba tầng hình thái, đường bay khớp va chạm, Cốt Ấn và Nổ Cốt', async () => {
  const {ctTier,boltZ}=await import('../game/ma-dao/cot-thu-sim.js');
  const C=TUNING.ct;
  assert.deepEqual([0,C.tier2-0.01,C.tier2,C.tier3].map(ctTier),[1,1,2,3]);
  const sim=createSim(11);assert.equal(sim.thuMode,'md2a1');
  const w=sim.wolf,h=sim.hero;
  const place=(dx=280)=>{w.x=h.x+dx;w.y=h.y;w.state='prowl';w.st=0;w.appear=1;w.hp=999;w.push=null;w.status={};sim.bolts.length=0;h.ctCd=0;h.ct=null;};
  const run=(n,inp={})=>{const ev=[];for(let i=0;i<n;i++){step(sim,inp);ev.push(...sim.events);sim.events.length=0;}return ev;};
  const cast=(hold,extra={})=>{let ev=run(1,{ctPress:true,ctDown:hold>0,...extra});ev.push(...run(Math.round(hold*120),{ctDown:true,...extra}));ev.push(...run(150,extra));return ev;};
  // nhấn rất nhanh (nhấn và nhả trong cùng một bước): Cốt Châm phóng ngay trong bước đó
  place();let ev=run(1,{ctPress:true,ctDown:false});
  assert.equal(ev.find(e=>e.type==='ctFire')?.tier,1,'Cốt Châm phóng tức thì');
  ev.push(...run(150));
  const hit1=ev.find(e=>e.type==='ctHit');assert.ok(hit1&&!hit1.pierce,'kim ghim lại');
  assert.equal(w.status.cotAn.stacks,1);
  // va chạm ở đầu mũi, ở độ cao thân sói, gần mặt trước của thân
  assert.ok(hit1.bz>8&&hit1.bz<C.wolfTop,'chạm ở tầm thân: '+hit1.bz);
  assert.ok(Math.hypot(hit1.bx-hit1.x,(hit1.by-hit1.y)*0.62)<=C.tiers[0].hitR+1,"điểm chạm nằm trên mặt thân");
  // Đạo Nhân không vào tư thế thi pháp: không đứng khựng, vẫn lướt khi tụ
  place();h.vx=0;const x0=h.x;run(1,{ctPress:true,ctDown:true});run(40,{ctDown:true,x:-1});
  assert.ok(h.ct&&h.ct.phase==='charge');assert.ok(x0-h.x>20,'vẫn lướt khi tụ lực');
  run(1,{});run(100);
  // Cốt Châm cắt thế vồ
  place(120);w.state='windup';w.st=0.1;h.ctCd=0;ev=run(1,{ctPress:true,ctDown:false});ev.push(...run(20));
  assert.ok(ev.some(e=>e.type==='ctHit'&&e.interrupt),'ghim cắt thế vồ');assert.equal(w.state,'hurt');
  // Cốt Lao: xuyên thấu, đẩy lùi, hai tầng ấn
  place();ev=cast(C.tier2+0.05);
  const f2=ev.find(e=>e.type==='ctFire');assert.equal(f2.tier,2);
  const hit2=ev.find(e=>e.type==='ctHit');assert.ok(hit2.pierce,'xuyên thấu');
  assert.ok(ev.findIndex(e=>e.type==='ctGround')>ev.findIndex(e=>e.type==='ctHit'),'xuyên rồi cắm đất phía sau');
  assert.equal(w.status.cotAn.stacks,2);
  // Cốt Mệnh: Cường Ấn, choáng, sát thương lớn nhất; ba tầng đều có giá trị riêng
  place();ev=cast(C.tier3+0.05);
  const hit3=ev.find(e=>e.type==='ctHit');assert.equal(hit3.tier,3);assert.ok(w.status.cotAn.strong,'Cường Ấn');
  assert.ok(C.tiers[0].cd<C.tiers[1].cd&&C.tiers[1].cd<C.tiers[2].cd,'tầng thấp hồi nhanh hơn');
  assert.ok(C.tiers[0].dmg<C.tiers[1].dmg&&C.tiers[1].dmg<C.tiers[2].dmg);
  // đường cao độ: hạ dần từ ngự vị, đúng tầm thân ở điểm ngắm
  assert.ok(Math.abs(boltZ({n:2,trav:200,aimD:200})-C.zHit)<1e-9);
  // nhấn trong lúc hồi chiêu (sớm hơn cửa sổ đệm) thì bỏ, không tự phóng về sau
  place();h.ctCd=0.6;ev=run(1,{ctPress:true,ctDown:false});ev.push(...run(150));
  assert.ok(!ev.some(e=>e.type==='ctFire'),'không phóng ngoài ý muốn');
  // nhấn trong cửa sổ đệm thì được ghi nhận
  place();h.ctCd=0.05;ev=run(1,{ctPress:true,ctDown:false});ev.push(...run(40));
  assert.ok(ev.some(e=>e.type==='ctFire'),'đệm lệnh sát cuối hồi chiêu');
  // Khởi Cốt không chồng với Cốt Thứ đang tụ
  place();run(1,{ctPress:true,ctDown:true});run(30,{ctDown:true});
  ev=run(1,{ctDown:true,summon:true});
  assert.ok(ev.some(e=>e.type==='ctCancel')&&h.cast&&!h.ct,'Khởi Cốt hủy mũi đang tụ');
  ev=run(10,{ctPress:true,ctDown:true});assert.ok(!h.ct,'không tụ khi đang Khởi Cốt');
  run(240);
  // ngắm bằng chuột: hướng người chơi được ưu tiên, sói lệch xa thì không bị tự khóa
  place();w.y=h.y+200/0.62;w.x=h.x+120;
  ev=run(1,{ctPress:true,ctDown:false,aim:{x:h.x+300,y:h.y}});
  const fa=ev.find(e=>e.type==='ctFire');assert.ok(!fa.lock&&Math.abs(fa.ang)<0.05,'bắn theo hướng chuột');
  // F1 giữ ấn, F2 kích Nổ Cốt: Cường Ấn mạnh hơn và choáng lâu hơn
  sim.soldiers.length=0;run(120);
  place(70);w.status={};
  const {addMark,f1OnMarked,f2OnMarked}=await import('../game/ma-dao/cot-thu-sim.js');
  addMark(sim,w,2);w.status.cotAn.t=1;f1OnMarked(sim,w);assert.equal(w.status.cotAn.t,w.status.cotAn.dur,'F1 làm mới ấn');
  const hp0=w.hp,b1=f2OnMarked(sim,w);assert.equal(b1.dmg,2*C.mark.burstPer);assert.equal(w.hp,hp0-b1.dmg);assert.equal(w.status.cotAn.stacks,0,'ấn bị tiêu');
  addMark(sim,w,3,true);const b2=f2OnMarked(sim,w);assert.ok(b2.strong&&b2.dmg>b1.dmg&&b2.stun>b1.stun);
  // chuỗi thật: Cốt Mệnh rồi F2 chém trúng -> ctBurst (MD2c: hành vi cũ giữ ở chế độ đối chiếu baoMode='f2')
  sim.baoMode='f2';place(90);cast(C.tier3+0.05);assert.ok(w.status.cotAn?.strong);w.hp=999;w.status.cotAn.t=99;
  castSummon(sim,'f2');ev=[];for(let i=0;i<14&&!ev.some(e=>e.type==='ctBurst');i++)ev.push(...run(120));
  assert.ok(ev.some(e=>e.type==='ctBurst'&&e.strong),'F2 kích Cốt Hoa');
  // ấn hết hạn tự tan
  sim.baoMode=undefined;sim.soldiers.length=0;place();addMark(sim,w,1);ev=run(Math.ceil(C.mark.dur*120)+2);assert.ok(ev.some(e=>e.type==='ctMarkEnd'));
});

test('MD2a.1: mục tiêu áp sát gần hơn chiều dài mũi vẫn trúng', () => {
  const sim=createSim(5),w=sim.wolf,h=sim.hero;
  for(const [hold,dx] of [[0,26],[TUNING.ct.tier3+0.05,26],[0,60]]){
    w.x=h.x+dx;w.y=h.y;w.state='recover';w.st=0;w.appear=1;w.hp=999;w.status={};sim.bolts.length=0;h.ctCd=0;h.ct=null;
    const ev=[];const go=(n,inp)=>{for(let i=0;i<n;i++){step(sim,inp);ev.push(...sim.events);sim.events.length=0;}};
    go(1,{ctPress:true,ctDown:hold>0});go(Math.round(hold*120),{ctDown:true});go(40,{});
    assert.ok(ev.some(e=>e.type==='ctHit'),`trúng ở cự ly ${dx} (giữ ${hold})`);
  }
});

test('MD2a.2: tài sản Cốt Thứ tồn tại, manifest khớp, gai Cốt Hoa có gốc nằm trong ảnh', async () => {
  const {stat}=await import('node:fs/promises');
  const {CT_ART}=await import('../ui/ma-dao/cot-thu-art-manifest.js');
  const files=[CT_ART.cham,CT_ART.lao,CT_ART.menh,...CT_ART.menhPhu,...CT_ART.an.hooks,...CT_ART.hoa,CT_ART.hoaDa];
  for(const f of files){
    for(const n of [f.img,f.glow].filter(Boolean))assert.ok((await stat(new URL('../assets/ma-dao/cot-thu/'+n,import.meta.url))).size>500,n);
    assert.ok(f.size[0]>8&&f.size[1]>8);
  }
  for(const k of ['cham','lao','menh'])assert.ok(CT_ART[k].size[0]>CT_ART[k].size[1]*2.5,`${k} nằm ngang, mũi +x`);
  for(const g of CT_ART.hoa){assert.ok(g.root[0]>=0&&g.root[0]<=g.size[0]&&g.root[1]>=0&&g.root[1]<=g.size[1]+2);assert.ok(g.tip[1]<g.root[1],'mũi gai cao hơn gốc');}
  const {hoaPlan}=await import('../ui/ma-dao/cot-thu-art.js');
  const plan=hoaPlan(700,900,3);
  assert.equal(plan[0].kind,'hoa0');assert.ok(plan[0].H>=Math.max(...plan.slice(1).map(p=>p.H)),'gai trung tâm cao nhất');
  assert.ok(plan.some(p=>p.y<900)&&plan.some(p=>p.y>900),'có gai trước và sau mục tiêu');
});

test('MD2b: Bạch Cốt Trảo — địa chấn, né khi rình chậm, bắt khi sói lao tới, ấn che địa chấn và được bảo lưu, Cường Ấn nắm lâu', async () => {
  const {castTrao}=await import('../game/ma-dao/cot-trao-sim.js');
  const K=0.62;
  const make=(prep)=>{const sim=createSim(3),w=sim.wolf;sim.hero.x=900;sim.hero.y=650/K;w.x=1250;w.y=640/K;w.appear=1;prep?.(sim,w);
    for(let i=0;i<40;i++){step(sim);sim.events.length=0;}return sim;};
  const play=(sim,aim,n=420)=>{const ev=[];for(let i=0;i<n;i++){step(sim,i===0?{traoPress:true,aim}:{});ev.push(...sim.events);sim.events.length=0;}return ev.map(e=>e.type);};
  // sói đứng canh (chậm) ngay trên điểm phá thổ: cảm nhận địa chấn và né
  let sim=make();let w=sim.wolf;let ev=play(sim,{x:w.x,y:w.y+1/K*0});
  assert.ok(ev.includes('trSense')&&ev.includes('trMiss'),ev.join());
  // sói đang lao tới, con trỏ lên thân: tự đón đầu và bắt được
  sim=make((s,w)=>{w.state='prowl';});w=sim.wolf;const hp=w.hp;
  ev=play(sim,{x:w.x,y:w.y});
  assert.ok(ev.includes('trCatch')&&!ev.includes('trSense'),ev.join());
  assert.ok(w.hp<hp);
  // một lệnh = một diễn biến trọn vẹn; không chồng lệnh trong hồi chiêu
  assert.equal(castTrao(sim,null),false);
  // mang ấn: không cảm nhận được địa chấn, phá thổ sớm hơn, ấn được giữ
  sim=make();w=sim.wolf;w.status={cotAn:{stacks:2,strong:false,t:2,dur:6}};
  ev=play(sim,{x:w.x+3,y:w.y},60);
  assert.ok(ev.includes('trErupt')&&!ev.includes('trSense'));
  for(let i=0;i<200;i++){step(sim);ev.push(...sim.events.map(e=>e.type));sim.events.length=0;}
  assert.ok(ev.includes('trCatch'));assert.ok(w.status.cotAn.t>0&&w.status.cotAn.stacks===2,'ấn được bảo lưu');
  // Cường Ấn: nắm lâu hơn và siết nhiều nhịp hơn; F2 không cần có mặt
  sim=make();w=sim.wolf;w.status={cotAn:{stacks:3,strong:true,t:7,dur:7.5}};
  ev=play(sim,{x:w.x+3,y:w.y},600);
  assert.ok(sim.soldiers.length===0);
  assert.ok(ev.filter(t=>t==='trCrush').length>=5,'siết nhiều nhịp');
  // nổ ấn qua cổng chung (chuẩn bị Bạo Cốt) phá tay đang nắm
  const {detonateMark}=await import('../game/ma-dao/cot-thu-sim.js');
  sim=make();w=sim.wolf;w.status={cotAn:{stacks:1,strong:false,t:5,dur:6}};w.held={by:'trao',ox:0,oy:0};
  const b=detonateMark(sim,w,'bao-cot');assert.equal(b.source,'bao-cot');assert.equal(w.held,null);
});

test('MD2b.2: Linh Cốt Ma Trảo — chỉ khóa khi hai móng chạm thân, quẹt một móng thì trượt, sói sát đất, siết có phản lực, thả thì trảo đổ', async () => {
  const {castTrao,talonDist,wolfBody}=await import('../game/ma-dao/cot-trao-sim.js');
  const K=0.62,R=TUNING.tr;
  // sói đứng yên (mang ấn để không né) tại vị trí lệch so với tâm trảo
  const run=(dx,dy,stacks=1,n=420)=>{const sim=createSim(3),w=sim.wolf;sim.hero.x=900;sim.hero.y=650/K;w.x=1100;w.y=650/K;w.appear=1;
    for(let i=0;i<40;i++){step(sim);sim.events.length=0;}
    w.x=1100;w.y=650/K;w.state='guard';w.face=Math.PI;w.status=stacks?{cotAn:{stacks,strong:stacks>=3,t:1,dur:60}}:{};
    const freeze=()=>{if(!w.held&&w.state!=='dead'){w.x=1100;w.y=650/K;w.state='guard';w.face=Math.PI;}};
    assert.ok(castTrao(sim,{x:1100+dx,y:650/K+dy/K}));
    const ev=[],log={touchBeforeLock:0,lockAt:null,minZ:1e9,pressDips:0,lift:0,rag:false,underground:false,maxGap:0};
    let prevPress=0;
    for(let i=0;i<n;i++){freeze();step(sim);
      for(const e of sim.events){ev.push(e);if(e.type==='trCatch'){log.lockAt=sim.trao?.t;
        log.maxGap=Math.max(...sim.trao.claws.map(c=>talonDist(c,wolfBody(w))));}}sim.events.length=0;
      const tr=sim.trao;if(!tr)continue;
      for(const c of tr.claws){if(!c.rag&&tr.phase!=='rise'&&tr.phase!=='tremor'&&(c.tip.z<1||c.j.z<0))log.underground=true;if(c.rag)log.rag=true;}
      if(tr.phase==='hold'){if(tr.press>prevPress+0.5)log.pressDips++;}
      prevPress=tr.press;}
    return {ev:ev.map(e=>e.type),log,w,events:ev};};
  // trúng tâm: hai móng chạm thân rồi mới khóa, móng ở sát thân lúc khóa, sói trên đất, siết nhiều nhịp có ấn xuống, thả thì trảo đổ và kết thúc
  const hit=run(0,0);
  assert.ok(hit.ev.includes('trCatch'),hit.ev.join());
  assert.equal(hit.ev.filter(t=>t==='trTouch').length,2);
  assert.ok(hit.ev.indexOf('trTouch')<hit.ev.indexOf('trCatch'),'chạm trước khi khóa');
  assert.ok(hit.log.maxGap<R.bodyR+R.markGrip+0.01,'không bắt từ xa: '+hit.log.maxGap);
  assert.ok(hit.log.pressDips>=2,'siết có ấn xuống (phản lực)');
  assert.ok(!hit.log.underground,'trảo không xuyên đất khi còn sống');
  assert.ok(hit.log.rag&&hit.ev.includes('trEnd'),'thả: trảo đổ theo quán tính rồi tan');
  const cat=hit.events.find(e=>e.type==='trCatch');assert.equal(cat.contacts,2);
  // lệch xa (ngoài tầm móng): trượt, không khóa, không trúng
  const far=run(0,90);
  assert.ok(far.ev.includes('trMiss')&&!far.ev.includes('trCatch')&&!far.ev.includes('trTouch'),far.ev.join());
  // không ấn thì độ bám hẹp hơn: dọc đường chéo của trảo, có ấn bắt được ở độ lệch mà không ấn chỉ quẹt hoặc trượt
  let edge=null;for(let d=20;d<=96;d+=4){const a=run(d,d*0.4,1,120),b=run(d,d*0.4,0,120);
    if(a.ev.includes('trCatch')&&!b.ev.includes('trCatch')){edge={d,b:b.ev};break;}}
  assert.ok(edge,'Cốt Ấn nới độ bám của cùng một móng');
  // quẹt một móng: có sát thương nhẹ, không khóa
  let skim=null;for(let d=20;d<=110&&!skim;d+=3)for(const s of [0,1]){const r=run(d,d*0.4,s,120);if(r.ev.includes('trSkim')){skim=r;break;}}
  assert.ok(skim&&!skim.ev.includes('trCatch'),'có trường hợp chỉ một móng chạm');
  assert.ok(skim.w.hp<TUNING.wolf.hp&&!skim.w.held);
});

test('MD2c: Bạo Cốt — Dẫn Bạo, Chân Bạo theo nhịp, Khiên Cốt kéo và đứt dây, Trảo Bạo, Hấp Cốt tụ sẵn Cốt Thứ, F2 nén ấn', async () => {
  const {addMark}=await import('../game/ma-dao/cot-thu-sim.js');
  const {markResonance,f2OnMarkedBao}=await import('../game/ma-dao/bao-cot-sim.js');
  const {castTrao}=await import('../game/ma-dao/cot-trao-sim.js');
  const K=0.62,B=TUNING.bao;
  const make=()=>{const sim=createSim(3),w=sim.wolf;sim.hero.x=900;sim.hero.y=650/K;w.x=1150;w.y=650/K;w.appear=1;
    for(let i=0;i<40;i++){step(sim);sim.events.length=0;}w.x=1150;w.y=650/K;w.state='guard';w.hp=999;return sim;};
  const run=(sim,n,inp=()=>({}))=>{const ev=[];for(let i=0;i<n;i++){const w=sim.wolf;if(w.state==='guard'||w.state==='prowl'){w.x=w.x;}step(sim,inp(i));ev.push(...sim.events);sim.events.length=0;}return ev;};
  // không ấn: không nổ, có phản hồi
  let sim=make();let ev=run(sim,3,i=>i===0?{baoPress:true,baoDown:false}:{});
  assert.ok(ev.some(e=>e.type==='baoFizzle'&&e.why==='nomark'));
  // nhấn ngoài đỉnh nhịp: Dẫn Bạo thường, tiêu ấn, Cốt Dư, hồi chiêu
  sim=make();let w=sim.wolf;addMark(sim,w,2);w.status.cotAn.t-=0.5*B.period;
  ev=run(sim,30,i=>i===0?{baoPress:true,baoDown:false}:{});
  let b=ev.find(e=>e.type==='ctBurst');assert.ok(b&&b.source==='bao-cot'&&!b.chan,JSON.stringify(b));
  assert.equal(b.dmg,2*TUNING.ct.mark.burstPer);assert.ok(!w.status.cotAn.stacks,'ấn được dẫn nổ');
  assert.ok(sim.hero.cotDu?.n>=2&&sim.hero.baoCd>0);
  // Chân Bạo: kích đúng đỉnh nhịp (ấn vừa gieo) → mạnh hơn, choáng lâu hơn
  sim=make();w=sim.wolf;addMark(sim,w,2);assert.ok(markResonance(w.status.cotAn).chan);
  ev=run(sim,30,i=>i===0?{baoPress:true,baoDown:false}:{});
  const c=ev.find(e=>e.type==='ctBurst');assert.ok(c.chan&&c.dmg===Math.round(b.dmg*B.chanMult)&&c.stun>b.stun);
  // Khiên Cốt: giữ phím, kéo sói về điểm ngắm; buông thì nổ
  sim=make();w=sim.wolf;addMark(sim,w,3,true);const x0=w.x,aim={x:950,y:650/K};
  ev=run(sim,100,i=>({baoPress:i===0,baoDown:i<90,aim}));
  assert.ok(ev.some(e=>e.type==='baoDrag'));const d=ev.find(e=>e.type==='ctBurst');
  assert.ok(d&&d.dragged,'buông thì nổ');assert.ok(w.x<x0-80,'sói bị kéo về phía con trỏ: '+(x0-w.x));
  // kéo tới khi ấn cạn: đứt dây, mất ấn, không nổ
  sim=make();w=sim.wolf;addMark(sim,w,1);w.status.cotAn.t=0.6;
  ev=run(sim,200,i=>({baoPress:i===0,baoDown:true,aim}));
  assert.ok(ev.some(e=>e.type==='baoSnap'&&e.lost)&&!ev.some(e=>e.type==='ctBurst'));assert.ok(!w.drag&&w.state!=='dragged');
  // Trảo Bạo: nổ trong tay Ma Trảo → cộng lực, trảo vỡ theo vụ nổ
  sim=make();w=sim.wolf;addMark(sim,w,2);w.status.cotAn.t=50;
  assert.ok(castTrao(sim,{x:w.x,y:w.y}));const fz=()=>{if(!w.held){w.x=1150;w.y=650/K;w.state='guard';w.face=Math.PI;}};
  ev=[];for(let i=0;i<200&&!w.held;i++){fz();step(sim);ev.push(...sim.events);sim.events.length=0;}
  assert.ok(w.held,'đang bị trảo nắm');
  ev=run(sim,40,i=>i===0?{baoPress:true,baoDown:true}:{});
  const t=ev.find(e=>e.type==='ctBurst');assert.ok(t&&t.trao&&!t.dragged,'trảo giữ thì không kéo, chỉ nổ');
  assert.ok(ev.some(e=>e.type==='trRelease'&&e.why==='burst'));
  // Hấp Cốt: Cốt Dư ≥3 → lần Cốt Thứ kế tiếp phóng ngay Cốt Mệnh
  sim=make();sim.hero.cotDu={n:3,t:5};ev=run(sim,60,i=>({ctPress:i===0,ctDown:false}));
  const f=ev.find(e=>e.type==='ctFire');assert.equal(f?.tier,3);assert.ok(ev.some(e=>e.type==='baoDuUse')&&!sim.hero.cotDu);
  // F2 nén ấn thay vì nổ; chế độ đối chiếu 'f2' giữ hành vi cũ
  sim=make();w=sim.wolf;addMark(sim,w,1);sim.events.length=0;
  assert.equal(f2OnMarkedBao(sim,w),null);assert.equal(w.status.cotAn.stacks,2);assert.ok(!sim.events.some(e=>e.type==='ctBurst'));
  sim.baoMode='f2';assert.equal(f2OnMarkedBao(sim,w).source,'f2');
});
