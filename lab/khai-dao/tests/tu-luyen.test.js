// Những điều rút ra từ vòng phản biện độc lập: dồn phím, khóa choáng, thở bừa, thử thách cắm thêm, việc để dành.
import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu,DT} from './dung.mjs';
import {taoCoi,laySu} from '../game/loi.js';import {THU_THACH} from '../game/thu-thach/index.js';import {VONG,gomVong,chan,viecToi,viecXong,vongThay,chuyenHomNay,khepNgay} from '../game/hanh-trinh.js';
import {TROI_MONG} from '../game/nhan-vat.js';import {xuat,nhap} from '../game/luu.js';import {taoNhip,buocNhip} from '../game/tinh-tam.js';import {nhoiSoi,QUET} from '../tools/do-nhoi.mjs';import {KHOI,GIO,NOI} from '../game/the-gioi.js';
test('Phàm nhân dồn phím với sói: chém, chém nặng, nhảy chém, lao chém đều không phải cách chắc ăn',()=>{for(const l of ['dồn chém','dồn chém nặng','nhảy + chém nặng','nhảy + chém','lao + chém']){const r=nhoiSoi(l,{n:12});assert.ok(r.thang<=.5,`${l}: ${r.thang}`);}});
test('đối thủ mù quét 48 chuỗi phím lặp: không chuỗi nào thắng đều được sói',()=>{const r=QUET.map(([ten,f])=>[ten,nhoiSoi(f,{n:12}).thang]);for(const [ten,t] of r)assert.ok(t<=.7,`${ten}: ${t}`);assert.ok(r.reduce((a,x)=>a+x[1],0)/r.length<.15);});
test('né dồn dập thì hụt hơi, né đúng nhịp thì lách được',()=>{const thu=(so,cach)=>{const w=dung({x:-900}),don=()=>w.danh({x0:w.h.x-20,x1:w.h.x+20,y0:w.h.y,y1:w.h.y+90,x:w.h.x+30,dmg:1,nguon:'thu'});for(let i=0;i<so;i++){giu(w,['bo'],.05);giu(w,[],i<so-1?cach-.05:.03);}return don();};assert.equal(thu(1,.5),'ne');assert.equal(thu(2,.45),'ne');assert.notEqual(thu(4,.45),'ne');assert.equal(thu(5,1),'ne');});
test('một chiêu không khóa cứng được sói: gãy một lần thì ba giây sau không gãy thêm bằng sức; đỡ đúng lúc vẫn gãy',()=>{
  const w=dung({x:2600,canh:1}),s=w.thach.soi;giu(w,[],.2);const danh=()=>{s.tt='rinh';s.tg=0;w.chem({x0:s.x-20,x1:s.x+20,y0:s.y,y1:s.y+60,x:s.x-60,dmg:.1,luc:10,gay:true,loai:'trong',y:'son'});};
  danh();assert.equal(s.tt,'gay');danh();assert.equal(s.tt,'rinh','đang xuống tấn');giu(w,[],3.2+1);s.mau=20;danh();assert.equal(s.tt,'gay','hết tấn thì gãy lại được');
});
test('Bất Động vẫn tốn hơi cho từng đòn, cạn hơi thì vỡ thế',()=>{const w=dung({x:-900,canh:1,y:['son','thuy']});w.the.thu='son';w.h.khi=1.2;giu(w,['thu'],.5);let k=0;const don=()=>w.danh({x0:w.h.x-20,x1:w.h.x+20,y0:w.h.y,y1:w.h.y+90,x:w.h.x+w.h.mat*30,dmg:1,nang:true,nguon:'thu'});w.h.mienDon=0;assert.equal(don(),'do');const m=w.h.mau;w.h.mienDon=0;don();k=m-w.h.mau;assert.ok(k>0,'đòn nặng thứ hai phải lọt');});
test('thở như gõ phím thì lạc nhịp, kể cả khi bật Nhẹ tay; thở đúng nhịp thì không',()=>{
  for(const chu of [.1,.2,.3,.4])for(const noi of [1,1.35]){const n=taoNhip('t',[1.6,1.2,1.6,1.2],{can:9,truot:true});let t=0;while(!n.xong&&!n.hong&&t<90){buocNhip(n,(t%chu)<chu/2,DT,noi);t+=DT;}assert.ok(!n.xong,`gõ ${chu}s nới ${noi}`);}
  for(const noi of [1,1.35]){const n=taoNhip('t',[1.6,1.2,1.6,1.2],{can:9,truot:true});let t=0;while(!n.xong&&t<40){buocNhip(n,n.i%2===0,DT,noi);t+=DT;}assert.ok(n.xong);}
});
test('cắm thêm một thử thách là thêm một mô-đun: khát vọng, việc, chuyện trong ngày và bản lưu tự nhận ra nó',()=>{
  const thu={id:'thu-nghiem',ten:'Chuông Đá',loai:'hiem-dia',tao:()=>({keu:0}),luu:s=>({keu:s.keu}),nap(s,o){s.keu=o.keu|0;},buoc(w,s){if(w.h.x>90&&!s.keu){s.keu=1;w.kySu('chuong-keu');}},
    khatVong:{ten:'Chuông Đá',x:200,y:200,thay:()=>true,xong:w=>w.thach['thu-nghiem'].keu>0,goi:()=>true,cau:'Có tiếng chuông.',sau:'Đã nghe.',chan:()=>({id:'chuong',x:200,y:70,chu:'Đi tới đó.',viec:'Tìm quả chuông.'})},chuyen:{'chuong-keu':'Chuông đá kêu một tiếng.'}};
  THU_THACH.push(thu);gomVong();
  try{const w=dung({x:0});assert.ok(vongThay(w).some(v=>v.id==='thu-nghiem'));w.vong='thu-nghiem';assert.equal(chan(w).id,'chuong');assert.equal(viecToi(w)[0].chu,'Tìm quả chuông.');
    giu(w,['phai'],1);assert.equal(chan(w),null);assert.ok(chuyenHomNay(w).includes('Chuông đá kêu một tiếng.'));const v=nhap(JSON.parse(JSON.stringify(xuat(w))));assert.equal(v.thach['thu-nghiem'].keu,1);
    const u=dung({x:0});u.vong='thu-nghiem';khepNgay(u,{viec:viecToi(u)[0]});const u2=nhap(JSON.parse(JSON.stringify(xuat(u))));assert.equal(viecXong(u2),false);u2.thach['thu-nghiem'].keu=1;assert.equal(viecXong(u2),true,'việc do thử thách đặt ra phải biết lúc nào xong');assert.equal(v.vong,'thu-nghiem');}
  finally{THU_THACH.pop();gomVong();}assert.ok(!VONG.some(v=>v.id==='thu-nghiem'));
});
test('mọi điều còn chắn đều kèm một việc nói được thành lời; chuyện trong ngày không có câu lạ',()=>{const w=taoCoi();for(const v of VONG){w.vong=v.id;const c=chan(w);if(c)assert.ok(c.viec?.length>8,v.id);}
  w.vong=null;for(const k of ['__proto__','constructor','toString','khong-co-that'])w.moc.push({k});assert.deepEqual(chuyenHomNay(w),[]);khepNgay(w,{});});
test('việc để dành còn đó cho tới khi làm xong; việc tự viết thì trò chơi không tự cho là xong',()=>{const w=dung({x:0});khepNgay(w,{viec:{id:'huyet-am',chu:'Ngồi thở ở gốc mai già.',x:-560,y:69}});const v=nhap(JSON.parse(JSON.stringify(xuat(w))));assert.equal(v.viec.x,-560);assert.equal(viecXong(v),false);v.huyet.push('huyet-am');assert.equal(viecXong(v),true);v.viec={id:'tu-viet',chu:'Thử đỡ.'};assert.equal(viecXong(v),false);});
test('Triều Dâng nâng người mỗi lần rời đất một lần, không leo trời bằng nó được',()=>{const w=dung({canh:2,x:100,tu:3340,y:['thuy'],the:{trong:'thuy'}}),y0=w.h.y;let cao=0;for(let k=0;k<14;k++){w.h.khi=w.h.khiMax;giu(w,['trong'],.05);for(let i=0;i<10;i++){giu(w,i%4===0?['nhay']:[],.06);cao=Math.max(cao,w.h.y-y0);if(w.h.dat)break;}if(w.h.dat&&k)break;}assert.ok(cao>250&&cao<560,'cao '+cao);});
test('Vân Đài chỉ ngự kiếm mới tới: cao hơn mọi cột khí, và mọi chỗ khác đều thấp hơn nó',()=>{const d=KHOI.find(k=>k.id==='van-dai'),y=Math.min(...d.top.map(p=>p[1]));assert.ok(GIO.filter(g=>g.kieu==='cot').every(g=>g.y1<y-300));assert.ok(KHOI.filter(k=>k!==d).every(k=>k.top.every(p=>p[1]<y-300)));assert.ok(NOI.some(n=>n.id==='loi-7'));});
test('chưa ngự kiếm thì không cách nào lên quá tầng hơi mỏng: thử mọi đà lên, mọi dáng, mọi cảnh giới',()=>{
  const d=KHOI.find(k=>k.id==='van-dai'),y=Math.min(...d.top.map(p=>p[1]));assert.ok(TROI_MONG+112<y,'mép Vân Đài phải ngoài tầm bám từ mức cao nhất');
  for(const canh of [0,1,2])for(const vy of [300,1080,2600,9000])for(const phim of [[],['nhay'],['nhay','len'],['trong'],['bo','len']])for(const x of [374,4300]){const w=dung({canh,x:374,tu:3340,y:canh?['thuy','phong']:[],the:canh?{trong:'thuy',bo:'phong'}:{}});
    Object.assign(w.h,{x,y:3700,vx:0,dat:false});let cao=0;for(let k=0;k<10;k++){w.h.vy=vy;w.h.khi=w.h.khiMax;giu(w,phim,.25);cao=Math.max(cao,w.noi==='nui'?w.h.y:0);}assert.ok(cao<=TROI_MONG,`cảnh ${canh}, đà ${vy}, phím ${phim}: lên tới ${cao}`);assert.notEqual(w.vung,'van-dai');}
});
test('trở lại Mỏm Vọng ở cảnh giới mới thì rồng tới ngay, không bắt đứng đợi',()=>{for(const canh of [1,2]){const w=taoCoi({seed:3});w.canh=canh;w.lanDau['rong-mom']=true;w.thach.rong.cho=170;w.h.x=3900;w.h.y=1523;let t=0;while(w.thach.rong.gd==='xa'&&t<10){giu(w,[],.25);t+=.25;}assert.ok(t<2,`cảnh ${canh}: ${t}s`);}});
