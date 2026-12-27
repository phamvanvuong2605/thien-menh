import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu,bam,co,donToi,DT} from './dung.mjs';
import {taoCoi,laySu} from '../game/loi.js';import {lechCua} from '../game/thu-thach/co-anh.js';import {manhRong} from '../game/thu-thach/rong.js';import {KIEM,VUC,song} from '../game/thu-thach/lung-rong.js';import {CAN} from '../game/thu-thach/ong-cau.js';
import {doBai} from '../tools/do-thu-thach.mjs';
const MOM={x:3900,tu:1700},HAI=['huyet-am','huyet-suong'],chem=(w,x,them={})=>w.chem({loai:'nhe',y:null,dmg:1,luc:70,x:x-60,mat:1,x0:x-30,x1:x+30,y0:-900,y1:4000,...them});
// ── Rồng
test('rồng qua trên cao: Phàm nhân bị ép quỳ rồi đứng dậy được; từ Luyện Khí thì không quỳ',()=>{
  for(const canh of [0,1,2,3]){const w=dung({...MOM,canh,rong:.1}),su=giu(w,[],16);assert.equal(co(su,'quy'),canh===0,'cảnh '+canh);assert.equal(co(su,'mat-non'),canh===0);giu(w,[],12);assert.equal(w.h.tt,'dung');assert.equal(co(su,'dung-vung'),canh>0);const x=w.h.x;giu(w,'phai',.4);assert.ok(w.h.x>x+40);}
});
test('ở thung lũng thì gió ấy chỉ là gió: không ai quỳ',()=>{const w=dung({x:-900,rong:.1});assert.ok(!co(giu(w,[],24),'quy'));});
test('lần đầu đặt chân lên Mỏm Vọng thì nó tới, và chỉ một lần đầu',()=>{const w=dung(MOM);delete w.lanDau['rong-mom'];const su=giu(w,[],30);assert.equal(su.filter(e=>e.k==='rong-qua').length,1);assert.ok(w.lanDau['rong-mom']&&w.lanDau.quy);});
test('ngộ Sơn cần đứng thủ đủ lâu giữa cơn gió; chỉ đứng thì không',()=>{for(const [p,duoc] of [['thu',true],[[],false]]){const w=dung({...MOM,canh:1,rong:.1});giu(w,p,20);assert.equal(w.y.includes('son'),duoc);}});
test('thở cùng gió rồng cần hai ý; thiếu thì được báo',()=>{const w=dung({...MOM,canh:1,ngo:['phong'],rong:.1}),su=giu(w,'xuong',14);assert.ok(co(su,'rong-som'));assert.equal(w.nhip,null);assert.equal(w.canh,1);});
test('nhảy theo rồng: chỉ khi rời Đỉnh Vân Hải; người đang leo Vách Mây hay đang ngự kiếm không bị cuốn đi',()=>{
  const qua=o=>{const w=dung({huyet:HAI,rong:.1,...o});giu(w,[],8);assert.equal(w.thach.rong.gd,'qua');return w;};
  let w=qua({canh:2,x:480,tu:3400});giu(w,'phai',2.4,w=>w.noi!=='nui');assert.equal(w.noi,'lung-rong');
  w=qua({canh:1,x:480,tu:3400});giu(w,'phai',2.4);assert.equal(w.noi,'nui','chưa Trúc Cơ thì chỉ rơi');
  w=qua({canh:2,x:760,tu:2850});assert.ok(w.h.y>2700);giu(w,['phai','nhay'],1.2);assert.equal(w.noi,'nui','đang ở gờ mây');
  w=qua({canh:3,x:300,tu:3400});bam(w,'bay');giu(w,['phai'],.8);giu(w,['phai','xuong'],1.1);assert.ok(w.h.x>535&&w.h.y<3215&&w.h.y>2350,`${w.h.x|0},${w.h.y|0}`);assert.equal(w.noi,'nui','đang ngự kiếm');
});
// ── Lưng rồng
const lung=(o={})=>{const w=dung({canh:2,x:500,tu:3400,huyet:HAI,...o});w.thach['lung-rong'].vao=true;giu(w,[],1.6);assert.equal(w.noi,'lung-rong');assert.ok(w.h.dat);return w;};
test('ngã trên lưng rồng thì tỉnh lại trên Đỉnh Vân Hải, đếm đúng một lần, và nhảy lại được',()=>{
  const w=lung();w.h.mau=.5;w.h.x=VUC[0][0]+280;w.thach['lung-rong'].neo=1500;w.h.y=song(1500,w.thach['lung-rong'].t)-540;w.h.dat=false;giu(w,[],6);assert.equal(w.ky.nga,1);assert.equal(w.noi,'nui');assert.ok(w.h.y>3280&&w.h.mau===w.h.mauMax);assert.equal(w.thach['lung-rong'].gd,null);
  w.thach.rong.cho=.1;giu(w,[],9);w.h.x=500;giu(w,'phai',3,w=>w.noi!=='nui');assert.equal(w.noi,'lung-rong');
});
test('thanh kiếm chỉ nhúc nhích giữa hai cơn gió, đứng sát nó và giữ K hoặc E',()=>{
  for(const phim of ['trong','tt']){const w=lung(),s=w.thach['lung-rong'];w.h.x=KIEM-10;w.h.y=song(KIEM,s.t)+4;giu(w,[],.2);assert.equal(s.gd,'rut');
    s.lua=1;s.luaDai=1.9;s.luaManh=0;giu(w,phim,.5);assert.equal(s.keo,0,'gió đang lùa');s.lua=0;s.luaT=1e9;w.h.x=KIEM-200;w.h.y=song(w.h.x,s.t);giu(w,phim,.4);assert.equal(s.keo,0,'đứng xa');
    w.h.x=KIEM;w.h.y=song(KIEM,s.t);giu(w,[],.8);const su=giu(w,phim,1.3);assert.ok(co(su,'nhich-kiem'));}
});
test('sau khi rút kiếm: cảnh mắt rồng giữ nguyên tư thế, rồi rơi; không chạm gì cuối cùng thanh kiếm vẫn tới tay',()=>{
  const w=lung(),s=w.thach['lung-rong'];w.h.x=KIEM;w.h.y=song(KIEM,s.t);giu(w,[],.2);let su=[];for(let k=0;k<300&&!w.canhPhim;k++)su.push(...giu(w,s.lua||s.baoLua?'xuong':w.h.x<KIEM-40?'phai':'trong',s.lua||s.baoLua||w.h.x<KIEM-40?.1:.4));assert.ok(co(su,'rut-kiem'));giu(w,['phai','nhay'],1);assert.equal(w.h.tt,'giu-kiem');
  su=giu(w,[],8);assert.equal(w.noi,'roi');su=giu(w,[],24,w=>w.nang);assert.ok(co(su,'ngu-kiem',e=>e.dau));assert.equal(w.canh,3);assert.ok(w.h.ngu&&w.noi==='nui');
});
test('chém Trấn Sơn đúng lúc rời mép vẫn đáp xuống lưng rồng bình thường',()=>{const w=dung({canh:2,x:500,tu:3400,ngo:['son','phong'],the:{trong:'son'},rong:.1,huyet:HAI});giu(w,[],8);giu(w,'phai',.45);bam(w,'trong');giu(w,'phai',1.5,w=>w.noi!=='nui');assert.equal(w.noi,'lung-rong');giu(w,[],2);assert.ok(w.h.dat);const y=w.h.y;giu(w,'nhay',.25);assert.ok(w.h.y>y+60);});
// ── Sói
test('sói bị chém tới cùng thì nhường đường, không chết: còn đó, thôi rình, và chịu so tài lại khi được mời',()=>{
  const w=dung({x:2400}),s=w.thach.soi;giu(w,[],.5);let k=0;while(!s.quen&&k++<80){chem(w,s.x);giu(w,[],.05);w.h.mau=5;}assert.ok(s.quen);assert.equal(s.tt,'nhuong');assert.equal(w.moc.filter(m=>m.k==='soi-nhuong').length,1);
  let su=giu(w,[],20);assert.ok(!su.some(e=>['soi-vo','soi-ap','soi-rinh','trung'].includes(e.k)));assert.ok(Number.isFinite(s.x)&&s.x>1700&&s.x<3760);assert.ok(['ngoi','di'].includes(s.tt));assert.equal(s.dan.length,0);
  assert.ok(chem(w,s.x));assert.ok(s.dau,'mời so tài');k=0;while(s.dau&&k++<80){chem(w,s.x);giu(w,[],.05);w.h.mau=5;}assert.equal(s.tt,'nhuong');assert.equal(s.thang,2);assert.equal(w.moc.filter(m=>m.k==='soi-nhuong').length,1);
});
test('ra khỏi rừng thì sói thôi đuổi; ngã trong rừng thì nó trở về rình từ đầu',()=>{const w=dung({x:2300}),s=w.thach.soi;giu(w,[],4);assert.notEqual(s.tt,'an');w.h.x=1200;w.h.y=130;giu(w,[],1);assert.equal(s.tt,'an');giu(w,[],12);assert.equal(s.mau,22);});
// ── Ông câu
test('ông câu: lặp chiêu không tính, điều mới mới tính, đủ chín thì đứng dậy',()=>{
  const w=dung({x:3060,tu:1700,canh:1,ngo:['thuy','phong']}),s=w.thach['ong-cau'];const dua=them=>{const su=[];w.h.mienDon=9;chem(w,s.x,them);su.push(...laySu(w),...giu(w,[],1.1));return su;};
  let su=dua({});assert.ok(co(su,'cau-nhich'));assert.equal(s.nhich,1);for(let k=0;k<4;k++){su=dua({});assert.ok(co(su,'cau-lap'));}assert.equal(s.nhich,1);
  const moi=[{loai:'trong'},{khong:true},{loai:'trong',khong:true},{y:'phong'},{y:'phong',vat:'nhan'},{y:'phong',khong:true},{loai:'trong',y:'thuy'},{y:'thuy',ta:1}];assert.equal(moi.length,CAN-1);
  moi.forEach((m,i)=>{assert.ok(!s.dau&&!w.canhPhim);dua(m);assert.equal(s.nhich,i+2);});assert.ok(w.canhPhim?.ten==='cau-dung');giu(w,[],4.5);assert.ok(s.dau);
});
test('đấu với ông câu: cùng một chiêu không chạm được hai lần liền, kể cả lưỡi gió bay ra từ chính nhát ấy',()=>{
  const w=dung({x:3060,tu:1700,canh:1}),s=w.thach['ong-cau'];s.dau=true;const cham=them=>{s.tt='nghi';s.tg=0;const m=s.mau;chem(w,s.x,them);return m-s.mau;};
  assert.equal(cham({y:'phong'}),1);assert.equal(cham({y:'phong'}),0);assert.equal(cham({y:'phong',vat:'nhan'}),0);assert.equal(cham({loai:'trong'}),1);assert.equal(cham({y:'phong',vat:'nhan'}),1);assert.equal(cham({y:'phong'}),0);assert.equal(cham({loai:'trong'}),1);s.tt='di';assert.equal((()=>{const m=s.mau;chem(w,s.x,{});return m-s.mau;})(),0,'chỉ trúng lúc ông hở');
});
// ── Cô Ảnh
test('Cô Ảnh: đòn nào bóng cũng động trước, đúng loại đòn ấy, sớm hơn hình chừng nửa giây',()=>{
  for(const seed of [3,8]){const w=dung({x:-2300,seed}),s=w.thach['co-anh'];chem(w,s.x);assert.ok(s.dau);let n=0;const bong=[];
    for(const pha of [0,1,2]){s.pha=pha;s.mau=[12,8,4][pha];s.ke=[];bong.length=0;for(let k=0;k<120*14;k++){w.h.mau=5;w.h.mienDon=1;const l0=s.anh.tt;for(const e of giu(w,[],DT)){if(e.k==='bong-dong'){bong.push({...e,pha});assert.equal(s.anh.tt,e.loai);assert.notEqual(s.tt,e.loai,'hình còn chưa động');}
      if(e.k==='hinh-dong'){const b=bong.shift();assert.ok(b,'hình động mà bóng chưa động');assert.equal(b.loai,e.loai);if(b.pha===pha)assert.ok(e.t-b.t>=lechCua(s)-.02&&e.t-b.t<3,`${(e.t-b.t).toFixed(2)}s`);n++;}}}}
    assert.ok(n>15,n+' đòn');assert.ok([0,1,2].every(p=>lechCua({pha:p})>=.5));}
});
test('chém vào hình đang yên chỉ trúng nước; thắng rồi thì nó cúi đầu và còn đó',()=>{const w=dung({x:-2300,canh:1}),s=w.thach['co-anh'];chem(w,s.x);giu(w,[],1.2);const m=s.mau;s.tt='dung';s.ke=[];s.cho=9;chem(w,s.x);assert.equal(s.mau,m);let k=0;while(s.dau&&k++<40){s.tt='hoi';s.tg=0;s.nghi=1;chem(w,s.x);w.h.mau=5;}assert.ok(s.thang);assert.equal(s.tt,'cui');giu(w,[],1);assert.ok(w.y.includes('anh'));giu(w,[],10);assert.ok(['di','dung'].includes(s.tt)&&!s.dau);});
// ── Cân bằng: tám hạt giống mỗi dòng (bảng đủ ở tools/do-thu-thach.mjs)
const N={n:8};
test('chơi đủ thì thắng; chỉ khơi trận rồi đứng nhìn, hay không chém, thì không',()=>{for(const id of ['soi','ong-cau','co-anh']){const g=doBai(id,'goc',N);assert.ok(g.thang>=.75,`${id} gốc ${g.thang}`);for(const k of ['khong-chem','khong-chem-sau-giao-chien'])assert.equal(doBai(id,k,N).thang,0,`${id} ${k}`);}});
test('nhồi phím chém không phải là một cách chơi ổn định',()=>{const s=doBai('soi','nhoi-chem',{n:32});assert.ok(s.thang<=.4,'sói '+s.thang);assert.equal(doBai('co-anh','nhoi-chem',N).thang,0);assert.equal(doBai('ong-cau-dau','nhoi-chem',N).thang,0);});
test('Cô Ảnh: chỉ nhìn hình thì kém rõ so với nhìn bóng',()=>{const g=doBai('co-anh','goc',{n:16}),h=doBai('co-anh','chi-nhin-hinh',{n:16}),t=doBai('co-anh','chi-nhin-hinh-thu-san',{n:16});assert.ok(g.thang-h.thang>=.6,`${g.thang} / ${h.thang}`);assert.ok(g.thang>t.thang&&g.mat<t.mat-1,`thủ sẵn ${t.thang}, mất ${t.mat}`);});
test('gió rồng, lòng thác và lưng rồng: phải thật sự làm thì mới qua',()=>{for(const id of ['thac','rong','lung-rong']){assert.ok(doBai(id,'goc',N).thang>=.75,id);for(const k of ['khong-lam','nhoi',...(id==='lung-rong'?[]:['giu-luon','buong-luon'])])assert.equal(doBai(id,k,{n:4}).thang,0,id+' '+k);}});
