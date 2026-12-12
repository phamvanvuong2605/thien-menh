// GP01 · D — kiểm thử phần ghép (không cần trình duyệt). Chạy: node --test design/research/gp01-sinh-menh/D-tich-hop/tests/d.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneLight,shaderLight,PAINT_RULES,SEPARATION,SEP_TUNE,CONDITIONS} from '../js/light.js';
import {Life2} from '../../A-hoat-anh-mem/lib/life2.js';
import {buildGeometry,jointCoverage,STRIPS,skeleton,solveStatic,POSES} from '../../A-hoat-anh-mem/lib/body.js';
import {bonesFromV3} from '../../B-lap-rap/js/bones.js';
import {defaultConfig,validate} from '../../B-lap-rap/js/format.js';
import {partMatrix,apply} from '../../B-lap-rap/js/runtime.js';
import {normalFromAlpha,addDetail,normalFromLights,decode} from '../js/normalmap.js';
const M=id=>CONDITIONS.find(c=>c.id===id).minute;

test('quy tắc vẽ lớp: đúng ba chính sách mà Scene của Luồng A hiểu',()=>{assert.deepEqual(Object.keys(PAINT_RULES).sort(),['live','rest','x']);});
test('bóng đổ chỉ khi có nắng; bóng tiếp xúc luôn có',()=>{
  assert.equal(sceneLight(M('15h')).castOn,false);assert.equal(sceneLight(M('14h')).castOn,false);
  assert.equal(sceneLight(M('17h')).castOn,true);assert.equal(sceneLight(M('17h',),{key:false}).castOn,false);
  for(const c of CONDITIONS)assert.ok(sceneLight(c.minute).contactK>.5);});
test('phương án tách nền chỉ tác động khi có nắng, mặc định không đổi gì',()=>{
  for(const c of CONDITIONS){const g=sceneLight(c.minute);assert.equal(g.expo,1);assert.equal(g.backdrop,0);}
  const s=sceneLight(M('17h'),{sep:'phoiSang'});assert.ok(Math.abs(s.expo-(1-SEP_TUNE.expoDrop*s.sun))<1e-9&&s.expo<1);
  assert.ok(sceneLight(M('17h'),{sep:'nenToi'}).backdrop>0);assert.ok(sceneLight(M('17h'),{sep:'nenSang'}).backdrop<0);
  assert.equal(sceneLight(M('15h'),{sep:'phoiSang'}).expo,1);assert.deepEqual(Object.keys(SEPARATION),['giu','tuongPhan','phoiSang','nenToi','nenSang']);});
test('Gate 01: quy chuẩn mới là mặc định GP01, cũ còn làm đối chứng; tương phản cục bộ không tăng sáng toàn thân, không viền',()=>{
  assert.equal(Object.keys(PAINT_RULES)[0],'live');assert.ok(PAINT_RULES.x);
  const g=sceneLight(M('17h')),c=sceneLight(M('17h'),{sep:'tuongPhan'});
  assert.equal(c.expo,1);assert.equal(c.backdrop,0);assert.equal(c.rimK,0);assert.equal(g.rimK,0);
  assert.ok(c.shadowK>0&&c.ground.every(v=>v>0&&v<.4));
  const shade=sceneLight(M('15h'),{sep:'tuongPhan'});assert.ok(shade.shadowK<.05,'trong bóng vách gần như không tác động');});
test('tham số shader hữu hạn, hướng sáng đơn vị',()=>{for(const c of CONDITIONS){const u=shaderLight(sceneLight(c.minute));
  assert.ok(Math.abs(Math.hypot(...u.L)-1)<1e-9);for(const k of ['amb','sun','bounce','rim','baked'])for(const v of u[k])assert.ok(Number.isFinite(v)&&v>=0&&v<2,k+'='+v);}});
test('Life2 (A) → xương B: phép đặt ảnh của B nhận đúng đầu ra đời sống A (pivot trùng gốc xương + offset)',()=>{
  const L=new Life2();const cfg=defaultConfig();assert.equal(validate(cfg).ok,true);
  for(let f=0;f<600;f++){const o=L.step(1/60);if(f%60)continue;const B=bonesFromV3(o.S);
    for(const p of cfg.parts){const b=B[p.bone];assert.ok(b,p.bone);const w=apply(partMatrix(p,b,cfg,{...o.S.p,state:o.state}),...p.pivot);
      const o2=p.offset||{x:0,y:0},ex=b.x+Math.cos(b.a)*o2.x-Math.sin(b.a)*o2.y,ey=b.y+Math.sin(b.a)*o2.x+Math.cos(b.a)*o2.y;
      assert.ok(Math.hypot(w.x-ex,w.y-ey)<1e-6,p.id);}}});
test('lưới lai đã chọn (C, trộn góc, band 0,5) kín khớp trong 5 tư thế thử của brief',()=>{
  for(const id of Object.keys(POSES)){const sk=skeleton(solveStatic(POSES[id].p));const G=buildGeometry(sk,'C',{skin:'rot',band:.5});
    for(const st of STRIPS)for(let j=1;j<st.bones.length;j++){const c=jointCoverage(sk,G,st,j);assert.ok(c.gapPct<.5,`${id} ${st.id}#${j} khe ${c.gapPct}`);}}});

// ảnh tròn đặc giữa khung (alpha 255 bên trong)
function disc(w=64,R=24){const d=new Uint8ClampedArray(w*w*4);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4;d[j]=d[j+1]=d[j+2]=128;d[j+3]=Math.hypot(x-w/2,y-w/2)<R?255:0;}return {data:d,width:w,height:w};}
test('normal map từ bóng dáng: giữa nhìn thẳng, mép trái hướng trái, mép dưới hướng xuống',()=>{const n=normalFromAlpha(disc(),{radius:8});
  const c=decode(n,32,32),l=decode(n,10,32),b=decode(n,32,54);assert.ok(c.z>.95,'giữa '+c.z);assert.ok(l.x<-.3,'trái '+l.x);assert.ok(b.y>.3,'dưới '+b.y);
  const d=addDetail(n,disc(),{k:.2});assert.equal(d.data.length,n.data.length);});
test('normal map từ 4 ảnh chiếu sáng: sáng hơn ở ảnh "phải" → pháp tuyến hướng phải',()=>{const mk=v=>{const im=disc();for(let i=0;i<im.data.length;i+=4)im.data[i]=im.data[i+1]=im.data[i+2]=v;return im;};
  const n=normalFromLights({left:mk(60),right:mk(200),top:mk(130),bottom:mk(130)});const p=decode(n,32,32);assert.ok(p.x>.3&&Math.abs(p.y)<.05,JSON.stringify(p));});
