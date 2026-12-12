// Kiểm thử thuần (node --test) cho Luồng B: định dạng cấu hình, phép đặt ảnh lên xương, khung thay thế,
// atlas, kiểm tra ảnh và chuẩn hóa. Chạy: node --test design/research/gp01-sinh-menh/B-lap-rap/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultConfig,validate,serialize,parse,matchPart,V3_BONES} from '../js/format.js';
import {bonesFromV3,JOINTS} from '../js/bones.js';
import {partMatrix,apply,resolveVariant,isShown} from '../js/runtime.js';
import {pack} from '../js/atlas.js';
import {alphaStats,haloScore,suggestJoints,keyBackground,diskCoverage,lightDirection} from '../js/imgqa.js';
import {normalizePlan,proportionReport} from '../js/normalize.js';
import {Life,solve} from '../../../gr02-vertical-slice/labs/shared/tt3.js';

const frames=(seconds,{build='A',mode='loop'}={})=>{const L=new Life({build});if(mode==='loop'){L.v.fatigue=0;L.setState('chuanBi','thử');}const out=[];
  for(let i=0;i<seconds*60;i++){if(mode==='loop'&&!['go','langNghe','chuanBi'].includes(L.state))L.setState('chuanBi','thử');const p=L.update(1/60,{sun:.35});const S=solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});out.push({L,S,state:L.state,p:S.p});}return out;};

test('Cấu hình mặc định hợp lệ, đủ 19 bộ phận, mọi xương có trong bộ chuyển V3',()=>{
  const c=defaultConfig();const r=validate(c);assert.ok(r.ok,r.errors.join('; '));assert.equal(c.parts.length,19);
  const b=bonesFromV3(frames(.1)[0].S);for(const n of V3_BONES)assert.ok(b[n],n);for(const p of c.parts)assert.ok(V3_BONES.includes(p.bone));});

test('Xuất rồi nạp lại JSON cho đúng cấu hình ban đầu',()=>{
  const c=defaultConfig({build:'B'});c.parts[3].pivot=[11.5,7];c.parts[5].z=99;c.parts[0].variant='nghe';c.parts[0].variantLock=true;
  c.images['tt_head.png']={w:230,h:120,bytes:1234,type:'image/png',src:'data:xx'};
  const r=parse(serialize(c));assert.ok(r.check.ok);delete c.images['tt_head.png'].src;assert.deepEqual(r.cfg,c);
  const r2=parse(serialize(c,{embed:true}));assert.ok(r2.check.ok);});

test('Kiểm tra cấu hình bắt lỗi: sai format, xương lạ, trùng id, pivot hỏng, phiên bản mới hơn',()=>{
  const c=defaultConfig();c.format='x';c.version=9;c.parts[1].bone='canh';c.parts[2].id=c.parts[1].id;c.parts[4].pivot=[1];
  const r=validate(c);assert.equal(r.ok,false);const t=r.errors.join('|');
  for(const k of ['format','version','canh','trùng id','pivot'])assert.ok(t.includes(k),k);});

test('Tên tệp tự gắn đúng bộ phận và khung thay thế',()=>{
  const c=defaultConfig();assert.equal(matchPart(c,'tt_forearm_n.png').part.id,'forearm_n');
  const v=matchPart(c,'tt_head@nghe.webp');assert.equal(v.part.id,'head');assert.equal(v.variant,'nghe');
  assert.equal(matchPart(c,'TT_HAMMER.WEBP').part.id,'hammer');assert.equal(matchPart(c,'anh-la.png'),null);});

test('Phép đặt: pivot trùng gốc xương, khớp con trùng đầu xương (60 s, cả ba tạo hình), tỷ lệ đều không méo',()=>{
  for(const build of ['A','B','C']){const c=defaultConfig({build:'A'});c.character.build=build; // dùng bảng bộ phận A cho rig B, C = tái dùng rig
    let errP=0,errC=0,shear=0;
    for(const f of frames(60,{build}).filter((_,i)=>i%5===0)){const bones=bonesFromV3(f.S);
      for(const p of c.parts){const b=bones[p.bone],m=partMatrix(p,b,c,f.p),o=p.offset,ca=Math.cos(b.a),sa=Math.sin(b.a);
        const q=apply(m,...p.pivot);errP=Math.max(errP,Math.hypot(q.x-(b.x+ca*o.x-sa*o.y),q.y-(b.y+sa*o.x+ca*o.y)));
        if(p.child&&p.fit==='length'){const e=apply(m,...p.child);errC=Math.max(errC,Math.hypot(e.x-(b.x+Math.cos(b.a)*b.len),e.y-(b.y+Math.sin(b.a)*b.len)));}
        shear=Math.max(shear,Math.abs(m[0]*m[2]+m[1]*m[3]),Math.abs(Math.hypot(m[0],m[1])-Math.hypot(m[2],m[3])));}}
    assert.ok(errP<1e-6,`${build} pivot ${errP}`);assert.ok(errC<1e-6,`${build} child ${errC}`);assert.ok(shear<1e-9,`${build} méo ${shear}`);}});

test('Ảnh vẽ nghiêng hoặc vẽ đứng (trục pivot → khớp con bất kỳ) vẫn gắn đúng xương',()=>{
  const c=defaultConfig(),p=c.parts.find(p=>p.id==='forearm_n'),b={x:100,y:50,a:.7,len:28};
  for(const ang of [0,90,-35,180]){const r=ang*Math.PI/180,q={...p,pivot:[50,60],child:[50+Math.cos(r)*112,60+Math.sin(r)*112]};
    const m=partMatrix(q,b,c,{}),e=apply(m,...q.child);assert.ok(Math.hypot(e.x-(100+Math.cos(.7)*28),e.y-(50+Math.sin(.7)*28))<1e-9,String(ang));}});

test('fit = stretch là phép kéo méo (chỉ để so sánh), fit = length thì không',()=>{
  const c=defaultConfig(),p={...c.parts.find(p=>p.id==='forearm_n'),fit:'stretch'},m=partMatrix(p,{x:0,y:0,a:0,len:40},c,{});
  assert.ok(Math.abs(Math.hypot(m[0],m[1])-Math.hypot(m[2],m[3]))>.01);});

test('Khung thay thế theo trạng thái và tham số tư thế; búa/đục hiện theo tư thế',()=>{
  const c=defaultConfig(),h=c.parts.find(p=>p.id==='head'),g=c.parts.find(p=>p.id==='hand_n_grip'),ch=c.parts.find(p=>p.id==='chisel');
  assert.equal(resolveVariant(h,{state:'langNghe'}).name,'nghe');assert.equal(resolveVariant(h,{state:'quanSat'}).name,'thuong');
  assert.equal(resolveVariant(g,{grip:.95}).name,'chat');assert.equal(resolveVariant(g,{grip:.6}).name,'long');
  h.variant='giat';h.variantLock=true;assert.equal(resolveVariant(h,{state:'langNghe'}).name,'giat');
  assert.equal(isShown(ch,{chisel:1}),true);assert.equal(isShown(ch,{chisel:0}),false);});

test('Atlas: không ô nào chồng nhau, mọi ô nằm trong tấm (kể cả đệm và lặp mép)',()=>{
  const c=defaultConfig(),items=c.parts.map(p=>({name:p.image,w:p.spec.w,h:p.spec.h}));
  for(const v of ['a','b','c'])items.push({name:'tt_head@'+v,w:230,h:120});
  const L=pack(items,{pad:2,extrude:1}),F=Object.values(L.frames);assert.equal(F.length,items.length);
  for(const [i,a] of F.entries()){assert.ok(a.x>=1&&a.y>=1&&a.x+a.w+1<=L.width&&a.y+a.h+1<=L.height);
    for(const b of F.slice(i+1))assert.ok(a.x+a.w+1<=b.x-1||b.x+b.w+1<=a.x-1||a.y+a.h+1<=b.y-1||b.y+b.h+1<=a.y-1,'chồng ô');}
  assert.ok(L.fill>.4,'lấp đầy '+L.fill);});

// ảnh tổng hợp trong node: một chi hình viên thuốc, sáng từ trên trái
function capsule({w=192,h=80,a=[40,40],b=[152,40],r=30,bg=null,halo=false}={}){
  const d=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/(vx*vx+vy*vy)));
    const dd=Math.hypot(x-(a[0]+vx*t),y-(a[1]+vy*t)),i=(y*w+x)*4,inside=Math.max(0,Math.min(1,r+.5-dd));
    const shade=120+60*(-(x-w/2)/w-(y-h/2)/h);
    if(bg){const k=inside;d[i]=bg[0]*(1-k)+shade*k;d[i+1]=bg[1]*(1-k)+shade*.7*k;d[i+2]=bg[2]*(1-k)+shade*.5*k;d[i+3]=255;}
    else{d[i]=shade;d[i+1]=shade*.7;d[i+2]=shade*.5;d[i+3]=255*inside;if(halo&&inside>0&&inside<1){d[i]=d[i+1]=d[i+2]=250;}
      if(halo&&dd>r&&dd<r+2.5){d[i]=d[i+1]=d[i+2]=250;d[i+3]=120;}}}
  return {width:w,height:h,data:d};}

test('Tìm pivot theo trục hình: sai số ≤ 2 px, kể cả khi ảnh vẽ nghiêng',()=>{
  const g=suggestJoints(capsule());assert.ok(Math.hypot(g.pivot[0]-40,g.pivot[1]-40)<=2&&Math.hypot(g.child[0]-152,g.child[1]-40)<=2,JSON.stringify(g));
  const g2=suggestJoints(capsule({w:160,h:200,a:[50,40],b:[110,160],r:26}));
  assert.ok(Math.hypot(g2.pivot[0]-50,g2.pivot[1]-40)<=2.5&&Math.hypot(g2.child[0]-110,g2.child[1]-160)<=2.5,JSON.stringify(g2));});

test('Phát hiện nền đặc, quầng sáng; tách nền phẳng cho mép sạch',()=>{
  const opaque=capsule({bg:[139,143,138]});assert.equal(alphaStats(opaque).hasAlpha,false);
  assert.ok(haloScore(capsule({halo:true})).frac>.25);assert.ok(haloScore(capsule()).frac<.1);
  const k=keyBackground(opaque);const st=alphaStats(k);assert.ok(st.borderClear>.99);assert.ok(diskCoverage(k,[40,40],18)>.99);
  assert.ok(haloScore(k).frac<.15,'quầng sau tách nền '+haloScore(k).frac);});

test('Hướng sáng vẽ sẵn: ảnh sáng trên trái cho góc khoảng −135°',()=>{
  const L=lightDirection(capsule({r:34}));assert.ok(L&&Math.abs(L.deg+135)<25,JSON.stringify(L));});

test('Chuẩn hóa: quy ước axis đặt pivot/khớp con đúng khung chuẩn; tỷ lệ đều',()=>{
  const c=defaultConfig(),sp=c.parts.find(p=>p.id==='forearm_n').spec;
  const P=normalizePlan({pivot:[300,200],child:[300,200+56*1.5],poly:null,srcW:800,srcH:900,spec:sp,ppu:4,conv:'axis'});
  assert.deepEqual(P.pivot,sp.pivot);assert.ok(Math.hypot(P.child[0]-sp.child[0],P.child[1]-sp.child[1])<.02);assert.equal(P.width,sp.w);
  const R=normalizePlan({pivot:[300,200],child:[300,284],poly:[[260,170],[340,170],[340,320],[260,320]],srcW:800,srcH:900,spec:sp,ppu:4,conv:'rest'});
  assert.ok(Math.abs(Math.hypot(R.child[0]-R.pivot[0],R.child[1]-R.pivot[1])-112)<.05);assert.equal(R.axisDeg,90);});

test('Tỷ lệ cơ thể: chi dài hơn rig 10 % bị đánh dấu',()=>{
  const r=proportionReport([{part:'a',sheetDist:120,specDist:30},{part:'b',sheetDist:112,specDist:28},{part:'c',sheetDist:132*1.1,specDist:33}]);
  assert.deepEqual(r.rows.map(x=>x.bad),[false,false,true]);});

test('Mọi cặp khớp đo khe hở trỏ tới bộ phận có thật',()=>{const ids=new Set(defaultConfig().parts.map(p=>p.id));for(const [,a,b,bone] of JOINTS){assert.ok(ids.has(a)&&ids.has(b)&&V3_BONES.includes(bone));}});
