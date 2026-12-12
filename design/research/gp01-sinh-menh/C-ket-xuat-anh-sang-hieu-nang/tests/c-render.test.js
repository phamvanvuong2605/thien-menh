// GP01 · Luồng C — kiểm thử phần không phụ thuộc DOM: mô hình ánh sáng, xếp atlas, ánh xạ xương, sai hướng sáng vẽ sẵn.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.performance??={now:()=>0};
const {lightFor,CONDITIONS,shadeTexel}=await import('../shared/lightmodel.js');
const {packShelves}=await import('../shared/atlas.js');
const {boneXforms,ORDER}=await import('../shared/bones.js');
const {lightError}=await import('../shared/lighterr.js');
const {Life,solve}=await import('../../../gr02-vertical-slice/labs/shared/tt3.js');

test('Ánh sáng: Thạch Tam ở trong bóng vách lúc 14:00–15:00 và chạng vạng, trong nắng khoảng 17:05', ()=>{
  const s=Object.fromEntries(CONDITIONS.map(c=>[c.id,lightFor(c.minute).sun]));
  assert.ok(s['14h']<.05&&s['15h']<.05&&s['18h30']<.05,JSON.stringify(s));assert.ok(s['17h']>.9);});
test('Ánh sáng: bóng đổ chỉ đậm khi có nắng; bóng tiếp xúc luôn có', ()=>{
  const sh=lightFor(900),sun=lightFor(1025);assert.ok(sh.castK<.1&&sun.castK>.3);assert.ok(sh.contactK>.5&&sun.contactK>sh.contactK);});
test('Ánh sáng: nắng chiều thấp dần → bóng dài hơn', ()=>assert.ok(lightFor(1100).castLen>lightFor(860).castLen));
test('Ánh sáng: mặt hướng về nguồn sáng sáng hơn mặt kia (shadeTexel)', ()=>{const lt=lightFor(1025);
  const a=shadeTexel([150,120,100],{x:lt.toLight.x*.8,y:lt.toLight.y*.8},lt),b=shadeTexel([150,120,100],{x:-lt.toLight.x*.8,y:-lt.toLight.y*.8},lt);assert.ok(a[0]>b[0]+20);});
test('Atlas: không chồng lấn, có đệm, kích thước luỹ thừa 2', ()=>{
  const items=Array.from({length:60},(_,i)=>({id:'p'+i,w:20+(i*37)%180,h:10+(i*53)%120}));const P=packShelves(items,{maxW:1024,pad:2});
  const R=P.rects;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];const sep=a.x+a.w+2<=b.x||b.x+b.w+2<=a.x||a.y+a.h+2<=b.y||b.y+b.h+2<=a.y;assert.ok(sep,`${a.id}/${b.id}`);}
  assert.equal(P.W&(P.W-1),0);assert.equal(P.H&(P.H-1),0);assert.ok(P.fill>.3);});
test('Xương → lớp: đủ 19 lớp, gốc lớp con trùng khớp cuối lớp cha', ()=>{
  const L=new Life();let X,S;for(let i=0;i<200;i++){const p=L.update(1/60);S=solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});X=boneXforms(S);}
  assert.equal(ORDER.filter(k=>X[k]).length,19);
  const B=S.B,end=(k,len)=>({x:X[k].x+Math.cos(X[k].a)*len,y:X[k].y+Math.sin(X[k].a)*len});
  for(const [p,c,len] of [['thigh_n','shin_n',B.thigh],['upperArm_n','foreArm_n',B.upper],['spine1','spine2',B.spine1]]){const e=end(p,len);assert.ok(Math.hypot(e.x-X[c].x,e.y-X[c].y)<.01,p);}});
test('Sáng vẽ sẵn sai hướng khi lớp xoay: vẽ theo tư thế nghỉ ít sai hơn vẽ theo trục x, nhưng tay gần vẫn sai > 90° ở một phần khung', ()=>{
  const r=lightError({seconds:60});assert.ok(r.all.bakedRest.meanDeg<r.all.bakedX.meanDeg);
  assert.ok(r.parts.foreArm_n.bakedRest.over90Pct>1);assert.equal(r.all.normal.over90Pct,0);});
