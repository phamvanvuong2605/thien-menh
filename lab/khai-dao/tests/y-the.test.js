// Mười sáu chiêu: mỗi chiêu phải làm được một VIỆC mà cùng thế ấy khi không mang ý thì không làm được.
import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu,bam,co,donToi,datY} from './dung.mjs';
import {BANG,Y,THE,chieu} from '../game/y-the.js';
const BON=['thuy','phong','son','anh'],mang=(the,y,o={})=>dung({canh:2,x:-900,ngo:BON,huyet:['huyet-am','huyet-suong'],the:y?{[the]:y}:{},...o});
const cap=(the,y,lam,o)=>[lam(mang(the,y,o)),lam(mang(the,null,o))];
const soi=(w,x)=>{Object.assign(w.thach.soi,{x,y:w.dh.san(x,900,60,4000).y,tt:'gay',gay:9,tg:0,gap:true,mau:22});return w.thach.soi;};
const RUNG={x:2500};
const TEST={
  'nhe.thuy':()=>{const [a,b]=cap('nhe','thuy',w=>{const s=soi(w,2860);w.h.mat=1;bam(w,'nhe',.9);return s.mau;},RUNG);assert.ok(a<22,'con sóng chạm tới chỗ lưỡi kiếm không tới');assert.equal(b,22);},
  'trong.thuy':()=>{const [a,b]=cap('trong','thuy',w=>{const y=w.h.y;let cao=0;bam(w,'trong');giu(w,[],1.2,()=>{cao=Math.max(cao,w.h.y-y);});return cao;});assert.ok(a>150,'nâng mình lên '+a);assert.ok(b<5);
    const w=mang('trong','thuy',RUNG),s=soi(w,2570);bam(w,'trong',.55);assert.ok(s.y>w.dh.san(s.x,900,60,4000).y+20,'hất địch lên');},
  'thu.thuy':()=>{const [a,b]=cap('thu','thuy',w=>{const s=soi(w,2590);giu(w,'thu',.05);donToi(w,{nang:true});giu(w,[],.3);s.tt='gay';s.tg=0;bam(w,'nhe',.3);return 22-s.mau;},RUNG);assert.equal(b,1);assert.equal(a,3,'lực đỡ được trả lại trong nhát kế');},
  'bo.thuy':()=>{const [a,b]=cap('bo','thuy',w=>{w.h.vx=335;bam(w,['phai','bo']);let tren=0;giu(w,'phai',.5);giu(w,'phai',.8,()=>{if(w.h.y>=-1)tren+=1;});return tren;},{x:-2700,cao:30});assert.ok(a>80,'đứng trên mặt nước '+a+' bước');assert.equal(b,0,'không có Thủy thì lội');},
  'nhe.phong':()=>{const [a,b]=cap('nhe','phong',w=>{const y=w.h.y;bam(w,'nhe');giu(w,[],.33);return y-w.h.y;},{x:-900,cao:900});assert.ok(a<b*.62,`treo giữa trời: rơi ${a|0} so với ${b|0}`);
    const [c,d]=cap('nhe','phong',w=>{const s=soi(w,2500+215);bam(w,'nhe',.3);return s.mau;},RUNG);assert.ok(c<22&&d===22,'lưỡi gió vươn xa hơn');},
  'trong.phong':()=>{const nhay=w=>{bam(w,'trong',.9);giu(w,'phai',.12);const y=w.h.y;let cao=0;giu(w,'nhay',.8,()=>{cao=Math.max(cao,w.h.y-y);});return cao;};const [a,b]=cap('trong','phong',nhay);assert.ok(a>b+60,`nhảy trong cột xoáy cao ${a|0}, ngoài ${b|0}`);
    const w=mang('trong','phong',RUNG),s=soi(w,2640);const x0=s.x;bam(w,'trong',1);assert.ok(s.x<x0+40,'hút địch lại thay vì đẩy ra');},
  'thu.phong':()=>{const [a,b]=cap('thu','phong',w=>{const y=w.h.y;giu(w,['thu','phai'],1);return [y-w.h.y,w.h.x];},{x:-900,cao:900,canh:1});assert.ok(a[0]<b[0]*.45,'trôi chậm');assert.ok(a[1]>b[1]+100,'và trôi xa');
    const w=dung({canh:1,x:615,cao:2000,ngo:BON,the:{thu:'phong'}});giu(w,'thu',1.2);assert.ok(w.h.y>2200,'cột khí nâng tà áo lên cả khi chưa Trúc Cơ');},
  'bo.phong':()=>{const len=w=>{const y=w.h.y;bam(w,['len','bo']);let cao=0;giu(w,'len',.3,()=>{cao=Math.max(cao,w.h.y-y);});return cao;};
    for(const cao of [900,null]){const [a,b]=cap('bo','phong',len,{x:-900,cao});assert.ok(a>70,'lướt thẳng lên '+(a|0)+(cao?' giữa trời':' từ mặt đất'));assert.ok(b<20);}
    const w=dung({canh:1,x:1000,cao:1500,ngo:BON,the:{bo:'phong'},khi:3});bam(w,['len','bo']);assert.ok(w.h.khi>2.9,'thuận gió không tốn hơi');},
  'nhe.son':()=>{const lam=y=>{const w=mang('nhe',y,RUNG),s=soi(w,2590);s.tt='thu-vo';s.tg=0;let t=0;giu(w,'nhe',.02);const su=giu(w,[],.3,()=>{t+=1/120;return s.mau<22;});return [t,s.tt];};const a=lam('son'),b=lam(null);assert.equal(a[1],'gay','đánh gãy cú vồ đang gồng');assert.equal(b[1],'thu-vo');assert.ok(a[0]>b[0]*1.4,'đổi lại là chậm hơn hẳn');},
  'trong.son':()=>{const [a,b]=cap('trong','son',w=>{bam(w,'trong');let t=0;giu(w,[],3,()=>{t+=1/120;return w.h.dat;});return t;},{x:-900,cao:700});assert.ok(a<b*.7,`rơi như đá ${a.toFixed(2)}s so với ${b.toFixed(2)}s`);
    const w=mang('trong','son',{x:1700,cao:2450});w.t=1;bam(w,'trong');const x=w.h.x;giu(w,'phai',.5);assert.ok(Math.abs(w.h.x-x)<4,'gió Khe Gió không xô được cú rơi, trôi '+(w.h.x-x|0));
    const v=mang('trong','son',{x:2500,cao:700}),s=soi(v,2690);s.tt='rinh';bam(v,'trong',.9);assert.equal(s.tt,'gay','chấn động lan ra quanh chỗ đáp');},
  'thu.son':()=>{const xo=w=>{w.t=.8;giu(w,'thu',.05);const x=w.h.x,m=w.h.mau,k=w.h.khi;w.t+=1;donToi(w,{nang:true,dmg:2});giu(w,'thu',.4);return [Math.abs(w.h.x-x),m-w.h.mau,k-w.h.khi];};const [a,b]=cap('thu','son',xo);assert.ok(a[0]<1&&a[1]===0,'không xê dịch');assert.ok(b[0]>25,'không có Sơn thì bị đẩy lùi '+(b[0]|0));assert.ok(a[2]<b[2]);
    const w=mang('thu','son');giu(w,['thu','phai'],.6);assert.ok(Math.abs(w.h.x+900)<1,'đổi lại không bước đi đâu cả');giu(w,'thu',30);assert.equal(w.h.vung,false,'hơi cạn thì thế vỡ, không vững mãi mãi');giu(w,[],3);giu(w,'thu',.2);assert.equal(w.h.vung,true);},
  'bo.son':()=>{const va=w=>{w.h.mat=1;let r=null;w.thach.soi.x=9000;bam(w,['phai','bo']);let hat=0;r=donToi(w,{vaVao:d=>{hat=d;}});return [r,hat];};const [a,b]=cap('bo','son',va);assert.equal(a[0],'ne');assert.ok(a[1]>0,'húc trả');assert.equal(b[1],0);},
  'nhe.anh':()=>{const dem=w=>{const s=soi(w,2590);const su=bam(w,'nhe',1.1);return su.filter(e=>e.k==='trung-dich').length;};const [a,b]=cap('nhe','anh',dem,RUNG);assert.equal(b,1);assert.equal(a,2,'bóng chém lại một nhát sau khi thân đã xong');},
  'trong.anh':()=>{const nhin=w=>{bam(w,'trong',.1);const x=w.h.x;giu(w,'trai',1.4);const m=w.mucTieu();return [Math.abs(m.x-w.h.x),Math.abs(m.x-x)];};const [a,b]=cap('trong','anh',nhin);assert.ok(a[0]>200&&a[1]<30,'địch nhìn vào cái bóng bỏ lại');assert.equal(b[0],0);
    const w=mang('trong','anh',RUNG),s=soi(w,2560);bam(w,'trong',.02);const m=s.mau;assert.ok(w.vaBong({x0:2480,x1:2520,y0:w.h.y,y1:w.h.y+90}));assert.ok(s.mau<m,'chạm vào thì bóng vỡ');},
  'thu.anh':()=>{const doi=w=>{w.h.mat=1;const x=w.h.x;giu(w,'thu',.05);donToi(w,{x:x+60});return [w.h.x-(x+60),w.h.mat];};const [a,b]=cap('thu','anh',doi);assert.ok(a[0]>60&&a[1]===-1,'đứng sau lưng địch, quay mặt lại');assert.ok(b[0]<0);},
  'bo.anh':()=>{const ve=w=>{bam(w,['phai','bo'],.3);const x=w.h.x;giu(w,'phai',.5);bam(w,'bo');return [w.h.x,x];};const [a,b]=cap('bo','anh',ve);assert.ok(Math.abs(a[0]+900)<6,'về lại chỗ cũ');assert.ok(b[0]>-700);}
};
test('bảng đủ mười sáu chiêu, chiêu nào cũng có bài kiểm',()=>{const k=Object.keys(THE).flatMap(t=>Object.keys(Y).map(y=>t+'.'+y));assert.equal(k.length,16);assert.deepEqual(Object.keys(BANG).sort(),[...k].sort());assert.deepEqual(Object.keys(TEST).sort(),[...k].sort());assert.equal(new Set(k.map(q=>BANG[q].ten)).size,16);});
for(const [k,f] of Object.entries(TEST))test(`${k} • ${BANG[k].ten}`,f);
test('Phàm nhân không dùng được ý nào; cạn khí thì chiêu trở về thế thường',()=>{
  const w=dung({canh:0,x:-900});w.y=['thuy'];w.the.trong='thuy';bam(w,'trong',.4);assert.ok(w.h.dat);assert.equal(datY(w,'nhe','thuy'),false);
  const v=mang('trong','thuy',{khi:0});v.h.khiMax=0;bam(v,'trong',.4);assert.ok(v.h.dat,'không đủ khí');
});
test('số thế được mang ý theo cảnh giới; ý chưa ngộ thì không đặt được',()=>{const w=dung({canh:1,ngo:['thuy','phong','son']});assert.ok(datY(w,'nhe','thuy'));assert.ok(datY(w,'trong','phong'));assert.equal(datY(w,'thu','son'),false);assert.equal(datY(w,'nhe','anh'),false);assert.ok(datY(w,'nhe',null));assert.ok(datY(w,'thu','son'));});
test('Trấn Sơn bị ngắt bởi Quy Ảnh hay bởi lúc đáp lưng rồng thì vẫn nhảy được sau đó',()=>{
  const w=dung({canh:2,x:-900,ngo:BON,the:{trong:'son',bo:'anh'},huyet:['huyet-am','huyet-suong']});bam(w,['phai','bo'],.35);giu(w,'nhay',.3);bam(w,'trong');assert.ok(w.h.tran);bam(w,'bo',.5);assert.ok(w.h.dat);const y=w.h.y;giu(w,'nhay',.2);assert.ok(w.h.y>y+60,'phím nhảy còn sống');
});
