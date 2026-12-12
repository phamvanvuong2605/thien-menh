// GP01 · Luồng C — Bộ đo kết xuất. Cùng nhân vật, cùng tư thế, cùng số lượng: chỉ khác cách vẽ.
// Hai cách đo: 'cost' (vẽ rồi ép GPU/raster hoàn tất bằng đọc 1 điểm ảnh → thời gian thật mỗi khung)
// và 'raf' (chạy theo requestAnimationFrame như game thật → FPS, độ ổn định, khung rớt).
// Chạy được trên điện thoại thật: mở trang, bấm "Chạy bộ đo", gửi lại JSON.
import {castShadow,draw3,GROUND} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {lightFor} from '../shared/lightmodel.js';
import {testCharacter,Actor} from '../shared/char.js';
import {CharRT,drawBitmapChar,contactAO,blobShadow} from '../shared/render2d.js';
import {GLChars} from '../shared/gl.js';
import {ORDER} from '../shared/bones.js';

const T0=performance.now();
const stage=document.getElementById('stage');
const c2=document.getElementById('c2'),cg=document.getElementById('cg');
const params=new URLSearchParams(location.search);
const DPR=Math.min(+(params.get('dpr')||2),window.devicePixelRatio||1);
function fit(){for(const c of [c2,cg]){const r=stage.getBoundingClientRect();c.width=Math.round(r.width*DPR);c.height=Math.round(r.height*DPR);}}
fit();addEventListener('resize',fit);
const TC=testCharacter();const T_FIXTURE=performance.now()-T0;
const atlasProd={canvas:TC.atlas.canvas,rects:TC.atlas.rects,W:TC.atlas.W,H:TC.atlas.H};
let glc=null;try{glc=new GLChars(cg);glc.setAtlas(TC.atlas);}catch(e){console.warn('WebGL2 không khả dụng',e);}
const x2=c2.getContext('2d');
const LT=lightFor(1025); // 17:05, trong nắng: trường hợp nặng nhất (bóng đổ đậm, viền sáng)

// ---------------- Kịch bản ----------------
// r: cách vẽ; sh: bóng; n: số nhân vật.
const R={
  'c2d-vector':{name:'Canvas 2D · proxy vector V3 (Lab 07)',gl:false},
  'c2d-sep':{name:'Canvas 2D · lớp bitmap, mỗi lớp một ảnh',gl:false},
  'c2d-atlas':{name:'Canvas 2D · lớp bitmap từ atlas',gl:false},
  'c2d-lit':{name:'Canvas 2D · atlas + RT nhân vật + chiếu sáng ảnh ghép',gl:false},
  'gl-baked':{name:'WebGL2 · atlas, 1 lần gọi vẽ, màu vẽ sẵn',gl:true},
  'gl-normal':{name:'WebGL2 · atlas + normal map, sáng từng điểm',gl:true},
  'gl-mesh':{name:'WebGL2 · normal map + lưới 6×3 mỗi lớp, skinning CPU',gl:true}
};
const SH={none:'không bóng',ao:'bóng tiếp xúc',blob:'tiếp xúc + elip',rtLow:'tiếp xúc + bóng dáng ¼',rt:'tiếp xúc + bóng dáng blur',v3:'tiếp xúc + vẽ lại nhân vật (Lab 07)',gl:'tiếp xúc + bóng lưới WebGL'};
export function scenarios({quick=false}={}){const L=[];const Ns=quick?[1,8,32]:[1,4,8,16,32];
  for(const r of Object.keys(R))for(const n of Ns)L.push({r,sh:R[r].gl?(r==='gl-baked'?'ao':'gl'):(r==='c2d-lit'?'rtLow':'ao'),n});
  for(const sh of ['none','ao','blob','rtLow','rt','v3'])for(const n of quick?[8]:[1,8])L.push({r:'c2d-atlas',sh,n});
  return L.map(s=>({...s,id:`${s.r}|${s.sh}|${s.n}`}));}

let actors=[],rts=[];
function setup(n){actors=[];for(let i=0;i<n;i++){const a=new Actor({loop:i%3!==2,offset:(i*0.37)%3,x:1372});actors.push(a);}while(rts.length<n)rts.push(new CharRT());}
// đặt nhân vật trải đều trên một khung nhìn cố định (cỡ nhân vật trên màn hình không đổi theo số lượng)
function view(cv){const h=cv.height,w=cv.width,z=h/300,vw=w/z;return {z,vw,x0:1372-vw/2,y0:GROUND-240};}
function slotX(i,n,vw){return n===1?0:(-vw/2+60)+(vw-120)*(i/(n-1));}

function frame2d(s,dt){const cv=c2,x=x2,V=view(cv);x.setTransform(1,0,0,1,0,0);x.fillStyle='#5d6466';x.fillRect(0,0,cv.width,cv.height);
  x.setTransform(V.z,0,0,V.z,-V.x0*V.z,-V.y0*V.z);x.fillStyle='#3e4446';x.fillRect(V.x0,GROUND,V.vw,400);
  actors.forEach((a,i)=>{a.step(dt);const ox=slotX(i,actors.length,V.vw);x.save();x.translate(ox,0);
    const S=a.S;
    if(s.sh!=='none')contactAO(x,S,LT);
    if(s.r==='c2d-lit'){const rt=rts[i];rt.render(xx=>drawBitmapChar(xx,TC.parts,a.X,{variant:'form',atlas:atlasProd}),S,V.z);rt.light(LT);rt.cast(x,LT,{mode:'rtLow'});rt.draw(x);x.restore();return;}
    if(s.sh==='blob')blobShadow(x,S,LT);
    if(s.sh==='v3')castShadow(x,a.L,S,{strength:.28});
    if(s.sh==='rt'||s.sh==='rtLow'){const rt=rts[i];rt.render(xx=>drawBitmapChar(xx,TC.parts,a.X,{variant:'bakedRest',atlas:atlasProd}),S,V.z);rt.cast(x,LT,{mode:s.sh});rt.draw(x);x.restore();return;}
    if(s.r==='c2d-vector')draw3(x,a.L,S);else drawBitmapChar(x,TC.parts,a.X,{variant:'bakedRest',atlas:s.r==='c2d-atlas'?atlasProd:null});
    x.restore();});}
function frameGL(s,dt){const V=view(cg);glc.begin();const sv=[];
  actors.forEach((a,i)=>{a.step(dt);const ox=slotX(i,actors.length,V.vw);const X={};for(const k of ORDER){const o=a.X[k];X[k]={...o,x:o.x+ox};}sv.push({S:a.S,ox});
    glc.addChar(X,TC.parts,{variant:s.r==='gl-baked'?'bakedRest':'albedo',grid:s.r==='gl-mesh'?[6,3]:[1,1]});});
  const sh=s.sh==='gl'?{k:LT.castK,shear:Math.min(2.4,LT.castLen)*.35*LT.castDir,sq:.26,ground:GROUND}:null;
  glc.draw({x:V.x0,y:V.y0,w:V.vw,h:300},LT,{mode:s.r==='gl-baked'?'baked':'normal',shadow:sh,clear:[.365,.392,.4,1]});
  // bóng tiếp xúc vẽ ở lớp 2D phía dưới (canvas 2D nằm dưới canvas WebGL) — giống cách ghép lớp trong game
  const x=x2;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c2.width,c2.height);x.setTransform(V.z,0,0,V.z,-V.x0*V.z,-V.y0*V.z);
  if(s.sh!=='none')for(const {S,ox} of sv){x.save();x.translate(ox,0);contactAO(x,S,LT);x.restore();}}
const sync=gl=>{if(gl){const p=new Uint8Array(4);glc.gl.readPixels(0,0,1,1,glc.gl.RGBA,glc.gl.UNSIGNED_BYTE,p);}x2.getImageData(0,0,1,1);};

const pct=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))];};
const heap=()=>performance.memory?performance.memory.usedJSHeapSize:null;
function canvasBytes(s){const gl=R[s.r].gl;let b=c2.width*c2.height*4+(gl?cg.width*cg.height*4*2:0);
  if(s.r==='c2d-lit'||s.sh==='rt'||s.sh==='rtLow')for(const rt of rts.slice(0,actors.length))for(const c of [rt.rt,rt.mask,rt.lightC,rt.low])b+=c.width*c.height*4;
  if(gl)b+=glc.texBytes;return b;}

// Chạy một kịch bản. mode 'cost': frames khung, mỗi khung ép hoàn tất. mode 'raf': seconds giây theo rAF.
export async function run(s,{mode='cost',frames=90,seconds=4,warm=15}={}){
  const gl=R[s.r].gl;if(gl&&!glc)return {...s,error:'không có WebGL2'};
  cg.style.display=gl?'block':'none';setup(s.n);const f=gl?frameGL:frame2d;const dt=1/60;
  if(!gl){const g=glc&&glc.gl;if(g){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);}}
  for(let i=0;i<warm;i++){f(s,dt);sync(gl);}
  const h0=heap();
  if(mode==='cost'){const t=[],anim=[];for(let i=0;i<frames;i++){const a0=performance.now();f(s,dt);sync(gl);t.push(performance.now()-a0);if(i%30===29)await new Promise(r=>setTimeout(r,0));}
    // chi phí riêng phần rig (Life + solve + xương), không vẽ
    const b0=performance.now();for(let i=0;i<30;i++)for(const a of actors)a.step(dt);const rigMs=(performance.now()-b0)/30;
    return {...s,name:R[s.r].name+' · '+SH[s.sh],mode,frames,msMed:+pct(t,.5).toFixed(2),msP95:+pct(t,.95).toFixed(2),msMax:+Math.max(...t).toFixed(2),rigMs:+rigMs.toFixed(3),
      heapDeltaKB:h0!=null?Math.round((heap()-h0)/1024):null,canvasMB:+(canvasBytes(s)/1048576).toFixed(1),drawCalls:gl?glc.drawCalls:null,verts:gl?glc.n:null};}
  return await new Promise(res=>{const iv=[];let last=null,end=performance.now()+seconds*1000,work=[];
    const tick=ts=>{if(last!==null)iv.push(ts-last);last=ts;const a0=performance.now();f(s,dt);work.push(performance.now()-a0);
      if(performance.now()<end)requestAnimationFrame(tick);else{const mean=iv.reduce((a,b)=>a+b,0)/iv.length;
        res({...s,name:R[s.r].name+' · '+SH[s.sh],mode,frames:iv.length,fps:+(1000/mean).toFixed(1),intP50:+pct(iv,.5).toFixed(2),intP95:+pct(iv,.95).toFixed(2),intP99:+pct(iv,.99).toFixed(2),
          over20Pct:+(iv.filter(v=>v>20).length/iv.length*100).toFixed(1),over33Pct:+(iv.filter(v=>v>33.4).length/iv.length*100).toFixed(1),workMed:+pct(work,.5).toFixed(2),heapMB:heap()?+(heap()/1048576).toFixed(1):null});}};
    requestAnimationFrame(tick);});
}

// Dung lượng và thời gian giải mã tài sản (atlas sản xuất thật cần: albedo + normal, hoặc chỉ ảnh vẽ sẵn sáng).
export async function assets(){const out={};const blob=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
  const half=c=>{const h=document.createElement('canvas');h.width=c.width/2;h.height=c.height/2;const x=h.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,h.width,h.height);return h;};
  for(const [name,A] of [['albedo+normal',TC.prod],['vẽ-sẵn-sáng',TC.prodBaked]])for(const [sc,c] of [['4x',A.canvas],['2x',half(A.canvas)]])for(const [fmt,q] of [['image/png'],['image/webp',.9]]){
    const b=await blob(c,fmt,q);if(!b||b.type!==fmt){out[`${name} ${sc} ${fmt}`]={unsupported:true};continue;}
    const dec=[];for(let i=0;i<5;i++){const t=performance.now();const bm=await createImageBitmap(b);dec.push(performance.now()-t);bm.close&&bm.close();}
    out[`${name} ${sc} ${fmt.split('/')[1]}`]={w:c.width,h:c.height,kB:Math.round(b.size/1024),decodeMsMed:+pct(dec,.5).toFixed(1),gpuMB:+(c.width*c.height*4*4/3/1048576).toFixed(1),fill:+A.fill.toFixed(2)};}
  return out;}
export function env(){const g=glc&&glc.gl;let gpu=null;if(g){const d=g.getExtension('WEBGL_debug_renderer_info');gpu=d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER);}
  return {ua:navigator.userAgent,dpr:window.devicePixelRatio,dprUsed:DPR,canvas:[c2.width,c2.height],css:[innerWidth,innerHeight],cores:navigator.hardwareConcurrency||null,mem:navigator.deviceMemory||null,gpu,
    loadMs:+(performance.now()-T0).toFixed(0),fixtureMs:+T_FIXTURE.toFixed(0),atlas:[TC.atlas.W,TC.atlas.H],atlasProd:[TC.prod.W,TC.prod.H],note:'Lớp bitmap thử sinh bằng mã lúc tải (fixtureMs). Tranh thật sẽ là giải mã ảnh: xem assets().'};}

// ---------------- Giao diện ----------------
const out=document.getElementById('out');
function table(rows){const cost=rows.filter(r=>r.mode==='cost'),raf=rows.filter(r=>r.mode==='raf');const L=[];
  if(cost.length){L.push('Chi phí mỗi khung (ms, đã ép GPU hoàn tất) — trung vị / p95 · rig ms · canvas MB');for(const r of cost)L.push(`${String(r.n).padStart(3)} × ${r.name.padEnd(78)} ${String(r.msMed).padStart(7)} / ${String(r.msP95).padStart(7)}   rig ${r.rigMs}   ${r.canvasMB} MB`);}
  if(raf.length){L.push('','Theo rAF (như game chạy thật) — FPS · khoảng khung p95 · % khung > 20 ms');for(const r of raf)L.push(`${String(r.n).padStart(3)} × ${r.name.padEnd(78)} ${String(r.fps).padStart(6)} fps  p95 ${r.intP95} ms  rớt ${r.over20Pct} %`);}
  return L.join('\n');}
async function suite({quick=true}={}){const rows=[];const sc=scenarios({quick});out.textContent='Đang đo… (đừng chuyển tab)';
  for(const s of sc){rows.push(await run(s,{mode:'cost',frames:quick?45:90}));out.textContent=table(rows);}
  for(const s of sc.filter(s=>s.n===8&&s.sh!=='none'&&(s.r!=='c2d-atlas'||s.sh==='ao')))rows.push(await run(s,{mode:'raf',seconds:3})),out.textContent=table(rows);
  const res={env:env(),assets:await assets(),rows,at:new Date().toISOString()};window.BENCH.last=res;out.textContent=table(rows)+'\n\n'+JSON.stringify(res.env)+'\n'+JSON.stringify(res.assets,null,1);return res;}
document.getElementById('go').onclick=()=>suite({quick:true});
document.getElementById('copy').onclick=()=>{const r=window.BENCH.last;if(!r)return;navigator.clipboard?.writeText(JSON.stringify(r)).then(()=>out.textContent+='\n\nĐã sao chép JSON.',()=>{});};
document.getElementById('dl').onclick=()=>{const r=window.BENCH.last;if(!r)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,1)],{type:'application/json'}));a.download='gp01-c-bench.json';a.click();};
window.BENCH={scenarios,run,assets,env,suite,ready:true};
out.textContent='Sẵn sàng. '+JSON.stringify(env());
