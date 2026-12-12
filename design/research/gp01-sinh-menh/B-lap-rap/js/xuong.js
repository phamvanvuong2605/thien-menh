// Xưởng bộ phận: nguồn (model sheet / ảnh bộ phận rời) → cắt → tách nền → pivot → chuẩn hóa → kiểm tra → Lab.
import {Life,solve,draw3,BUILDS} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {defaultConfig,PALETTE} from './format.js';
import {bonesFromV3,JOINTS} from './bones.js';
import {keyBackground,alphaStats,suggestJoints,checkPart} from './imgqa.js';
import {normalizePlan,proportionReport} from './normalize.js';
import * as store from './store.js';

const $=id=>document.getElementById(id);
const cfg=defaultConfig({build:'A'}),PPU=cfg.pxPerUnit;
$('part').innerHTML=cfg.parts.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');$('part').value='forearm_n';
const part=()=>cfg.parts.find(p=>p.id===$('part').value);
let src=null,srcName='',isTest=false,tool='poly',poly=[],pivot=null,child=null;const cuts=[];
const cv=$('w'),ctx=cv.getContext('2d');let W=0,H=0,DPR=1,view={k:1,x:0,y:0};
function fit(){DPR=Math.min(2,devicePixelRatio||1);const r=cv.getBoundingClientRect();cv.width=W=r.width*DPR;cv.height=H=r.height*DPR;draw();}
addEventListener('resize',fit);
const log=m=>{$('log').innerHTML=m+'<br>'+$('log').innerHTML;};

function setSource(canvas,name,test=false){src=canvas;srcName=name;isTest=test;poly=[];pivot=child=null;
  const k=Math.min(W/src.width,H/src.height)*.92;view={k,x:(W-src.width*k)/2,y:(H-src.height*k)/2};
  const st=alphaStats(src.getContext('2d',{willReadFrequently:true}).getImageData(0,0,src.width,src.height));
  $('srcInfo').textContent=`${name}: ${src.width}×${src.height}, ${st.hasAlpha&&st.borderClear>.97?'nền trong suốt':'nền chưa trong suốt → nên "Tách nền phẳng"'}`;
  $('warn').classList.toggle('on',test);draw();}
$('openSrc').onclick=()=>$('fSrc').click();
$('fSrc').onchange=async e=>{const f=e.target.files[0];if(!f)return;const b=await createImageBitmap(f);const c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);setSource(c,f.name);e.target.value='';};
$('key').onclick=()=>{if(!src)return;const x=src.getContext('2d',{willReadFrequently:true}),im=x.getImageData(0,0,src.width,src.height),r=keyBackground(im,{tol:+$('tol').value});
  x.putImageData(new ImageData(r.data,r.width,r.height),0,0);log(`Đã tách nền ${r.bg} (loang từ mép, mép mềm, khử màu nền dính vào viền).`);setSource(src,srcName,isTest);};

// Model sheet thử: khối dựng tạm V3 ở tư thế đứng đầu tiên, 4 px/đơn vị, nền xám phẳng. Biết trước vị trí khớp → tự kiểm công cụ.
export function makeTestSheet(build='A'){
  const L=new Life({build});const p=L.update(1/60,{sun:.35});const S=solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:0});
  const c=document.createElement('canvas'),k=PPU,ox=1372-90,oy=1262-200;c.width=200*k;c.height=215*k;const x=c.getContext('2d');
  x.fillStyle='#8b8f8a';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-ox*k,-oy*k);draw3(x,L,S);
  const bones=bonesFromV3(S),toSheet=(X,Y)=>[(X-ox)*k,(Y-oy)*k];
  return {canvas:c,joints:Object.fromEntries(Object.entries(bones).map(([n,b])=>[n,{from:toSheet(b.x,b.y),to:toSheet(b.x+Math.cos(b.a)*b.len,b.y+Math.sin(b.a)*b.len)}]))};
}
let testJoints=null;
$('testSheet').onclick=()=>{const t=makeTestSheet();testJoints=t.joints;setSource(t.canvas,'model-sheet-thu (khối dựng tạm V3)',true);log('Model sheet THỬ: dựng từ khối dựng tạm V3, không phải tranh chính thức. Nền xám phẳng để thử "Tách nền".');};

// ---------------- vẽ khung làm việc ----------------
function draw(){if(!W)return;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);if(!src){ctx.fillStyle='#ddd';ctx.font=`${14*DPR}px system-ui`;ctx.fillText('Nạp model sheet đã duyệt, ảnh bộ phận rời, hoặc bấm "Model sheet thử".',20*DPR,40*DPR);return;}
  ctx.setTransform(view.k,0,0,view.k,view.x,view.y);ctx.imageSmoothingEnabled=view.k<2;ctx.drawImage(src,0,0);
  const u=1/view.k*DPR;ctx.lineWidth=1.5*u;
  if(poly.length){ctx.strokeStyle='#e3c387';ctx.fillStyle='rgba(227,195,135,.12)';ctx.beginPath();poly.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();
    for(const [x,y] of poly){ctx.fillStyle='#e3c387';ctx.fillRect(x-2*u,y-2*u,4*u,4*u);}}
  const p=part(),sp=p.spec,rad=(q)=>q&&child&&pivot?.55*sp.halfW*Math.hypot(child[0]-pivot[0],child[1]-pivot[1])/((sp.child?Math.hypot(sp.child[0]-sp.pivot[0],sp.child[1]-sp.pivot[1]):sp.len*PPU)/PPU):6*u;
  const dot=(q,c)=>{if(!q)return;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(q[0],q[1],rad(q),0,7);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(q[0],q[1],3*u,0,7);ctx.fill();};
  if(pivot&&child){ctx.strokeStyle='rgba(255,255,255,.6)';ctx.setLineDash([5*u,4*u]);ctx.beginPath();ctx.moveTo(...pivot);ctx.lineTo(...child);ctx.stroke();ctx.setLineDash([]);}
  dot(pivot,'#7fe0a0');dot(child,'#ffb067');
  $('hint').textContent={poly:'Viền cắt: nhấp để thêm điểm · Backspace xóa điểm cuối',pivot:'Nhấp đặt PIVOT (khớp cha)',child:'Nhấp đặt KHỚP CON'}[tool]+` · ${part().name}`;}
const toSrc=e=>{const r=cv.getBoundingClientRect();return [+(((e.clientX-r.left)*DPR-view.x)/view.k).toFixed(1),+(((e.clientY-r.top)*DPR-view.y)/view.k).toFixed(1)];};
let pan=null;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(!src)return;if(e.button===2||e.shiftKey){pan={x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};cv.setPointerCapture(e.pointerId);return;}
  const q=toSrc(e);if(tool==='poly')poly.push(q);else if(tool==='pivot')pivot=q;else child=q;draw();});
cv.addEventListener('pointermove',e=>{if(!pan)return;view.x=pan.vx+(e.clientX-pan.x)*DPR;view.y=pan.vy+(e.clientY-pan.y)*DPR;draw();});
cv.addEventListener('pointerup',()=>pan=null);
cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*DPR,my=(e.clientY-r.top)*DPR,f=e.deltaY<0?1.15:1/1.15;
  view.x=mx-(mx-view.x)*f;view.y=my-(my-view.y)*f;view.k*=f;draw();},{passive:false});
addEventListener('keydown',e=>{if(e.key==='Backspace'&&tool==='poly'&&document.activeElement.tagName!=='INPUT'){poly.pop();draw();}});
document.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{tool=b.dataset.t;document.querySelectorAll('.tool').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();});
$('clrPoly').onclick=()=>{poly=[];draw();};
$('part').onchange=()=>{pivot=child=null;poly=[];specInfo();draw();};
function specInfo(){const s=part().spec;$('specInfo').textContent=`Khung chuẩn ${s.w}×${s.h} px, pivot (${s.pivot}), khớp con ${s.child?'('+s.child+')':'—'}, chất liệu ${s.material}.`;}
specInfo();
$('auto').onclick=()=>{if(!src)return;const c=cropped();const im=c.canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.canvas.width,c.canvas.height);
  const g=suggestJoints(im,{hint:pivot?{pivot:[pivot[0]-c.x,pivot[1]-c.y]}:null});if(!g){log('Không tìm được hình đục.');return;}
  pivot=[g.pivot[0]+c.x,g.pivot[1]+c.y];if(part().child)child=[g.child[0]+c.x,g.child[1]+c.y];log(`Gợi ý pivot theo trục hình (${g.axisDeg}°, độ thuôn ${g.elong}). Kiểm lại bằng mắt: với vai và hông, trục hình thường KHÔNG trùng khớp.`);draw();};

// vùng cắt (theo viền nếu có) → canvas nhỏ + gốc
function cropped(){let x0=0,y0=0,x1=src.width,y1=src.height;if(poly.length>=3){x0=Math.max(0,Math.floor(Math.min(...poly.map(p=>p[0]))));y0=Math.max(0,Math.floor(Math.min(...poly.map(p=>p[1]))));
  x1=Math.min(src.width,Math.ceil(Math.max(...poly.map(p=>p[0]))));y1=Math.min(src.height,Math.ceil(Math.max(...poly.map(p=>p[1]))));}
  const c=document.createElement('canvas');c.width=x1-x0;c.height=y1-y0;const x=c.getContext('2d');
  if(poly.length>=3){x.beginPath();poly.forEach(([a,b],i)=>i?x.lineTo(a-x0,b-y0):x.moveTo(a-x0,b-y0));x.closePath();x.clip();}
  x.drawImage(src,-x0,-y0);return {canvas:c,x:x0,y:y0};}

// ---------------- cắt + chuẩn hóa ----------------
function sheetScale(){const r=proportionReport(cuts.filter(c=>c.source===srcName));return r.median;}
export function cut({id=$('part').value,conv=$('conv').value}={}){
  const p=cfg.parts.find(q=>q.id===id);if(!src)return null;if(!pivot){log('<span class="bad">Chưa đặt pivot.</span>');return null;}
  if(p.child&&!child){log('<span class="bad">Bộ phận này cần khớp con.</span>');return null;}
  const ssc=sheetScale();if(!p.child&&!ssc)log('Bộ phận không có khớp con: cần cắt trước ít nhất một chi để biết tỷ lệ của nguồn. Tạm dùng tỷ lệ 1:1.');
  const plan=normalizePlan({pivot,child:p.child?child:null,poly,srcW:src.width,srcH:src.height,spec:p.spec,ppu:PPU,conv,sheetPxPerUnit:ssc});
  const c=cropped(),o=document.createElement('canvas');o.width=plan.width;o.height=plan.height;const x=o.getContext('2d');x.imageSmoothingQuality='high';
  x.setTransform(...plan.M);x.drawImage(c.canvas,c.x,c.y);
  const im=x.getImageData(0,0,o.width,o.height);
  const qa=checkPart(im,{...p,pivot:plan.pivot,child:plan.child,axisDeg:conv==='axis'?0:plan.axisDeg},{palette:PALETTE,conv:conv==='axis'?'axis':'rest',restDeg:plan.axisDeg,ppu:PPU,
    pivotCap:JOINTS.some(j=>j[2]===p.id),childCap:JOINTS.some(j=>j[1]===p.id&&j[3]!==p.bone)&&p.id!=='chest'});
  if(plan.outsideFrac>0)qa.unshift({k:'khung',level:'warn',msg:`${(plan.outsideFrac*100).toFixed(0)} % điểm viền rơi ra ngoài khung chuẩn: phần tranh đó bị cắt.`});
  const name=`tt_${p.id}.png`,rec={part:p.id,name,canvas:o,pivot:plan.pivot,child:plan.child,axisDeg:plan.axisDeg,conv,qa,source:srcName,test:isTest,
    sheetDist:p.child?Math.hypot(child[0]-pivot[0],child[1]-pivot[1]):null,specDist:plan.specDist};
  const i=cuts.findIndex(c=>c.part===p.id);if(i>=0)cuts.splice(i,1);cuts.push(rec);
  // kiểm sai số pivot khi nguồn là model sheet thử (biết trước khớp thật)
  if(isTest&&testJoints&&testJoints[p.bone]){const t=testJoints[p.bone],e1=Math.hypot(pivot[0]-t.from[0],pivot[1]-t.from[1]),e2=p.child?Math.hypot(child[0]-t.to[0],child[1]-t.to[1]):0;
    rec.pivotErrPx=+e1.toFixed(1);rec.childErrPx=+e2.toFixed(1);}
  renderOuts();renderProp();log(`Đã cắt ${p.id} (${conv}): ${o.width}×${o.height}, tỷ lệ ×${plan.scale.toFixed(3)}.`);return rec;}
$('cut').onclick=()=>cut();
const lv=q=>q.some(r=>r.level==='fail')?'fail':q.some(r=>r.level==='warn')?'warn':'ok';
function renderOuts(){$('outs').innerHTML='';for(const c of cuts){const d=document.createElement('div');d.className='out';
  d.innerHTML=`<b>${c.part}</b> · ${c.canvas.width}×${c.canvas.height} · ${c.conv}${c.test?' · <span class="bad">THỬ</span>':''}${c.pivotErrPx!=null?` · sai pivot ${c.pivotErrPx}px`:''}<div class="qa">${c.qa.filter(r=>r.level!=='ok').map(r=>`<div class="${r.level}">${r.msg}</div>`).join('')||'<div class="ok">✓ đạt các kiểm tra kỹ thuật</div>'}</div>`;
  const pc=document.createElement('canvas');pc.width=c.canvas.width;pc.height=c.canvas.height;const x=pc.getContext('2d');x.drawImage(c.canvas,0,0);
  x.fillStyle='#7fe0a0';x.beginPath();x.arc(...c.pivot,4,0,7);x.fill();if(c.child){x.fillStyle='#ffb067';x.beginPath();x.arc(...c.child,4,0,7);x.fill();}d.prepend(pc);
  const r=document.createElement('div');r.className='row';const b1=document.createElement('button'),b2=document.createElement('button');b1.textContent='Tải PNG';b2.textContent='Gửi sang Lab';
  b1.onclick=()=>dl(c);b2.onclick=()=>send(c);r.append(b1,b2);d.append(r);$('outs').append(d);}}
function renderProp(){const r=proportionReport(cuts);if(!r.median||r.rows.length<2){$('prop').textContent='Cắt ít nhất hai chi có khớp con để so tỷ lệ.';return;}
  $('prop').innerHTML=`Trung vị ${r.median.toFixed(2)} px nguồn / đơn vị rig<table><tr><th>Chi</th><th>px/đv</th><th>lệch</th></tr>${r.rows.map(x=>`<tr class="${x.bad?'bad':''}"><td>${x.part}</td><td>${x.pxPerUnit.toFixed(2)}</td><td>${(x.dev*100).toFixed(1)} %</td></tr>`).join('')}</table>
   <div class="sub">Lệch &gt; 8 %: chi đó trong tranh dài/ngắn hơn rig tạo hình ${cfg.character.build}, hoặc pivot đặt sai. Sửa tranh hoặc đề xuất chỉnh rig — không kéo méo ảnh.</div>`;}
const blobOf=c=>new Promise(r=>c.toBlob(r,'image/png'));
async function dl(c){const a=document.createElement('a');a.href=URL.createObjectURL(await blobOf(c.canvas));a.download=c.name;a.click();}
const ch=store.channel();
async function send(c){ch.postMessage({type:'part',name:(c.test?'xuong-thu/':'xuong/')+c.name,blob:await blobOf(c.canvas),partId:c.part,pivot:c.pivot,child:c.child});log(`Đã gửi ${c.part} sang Lab lắp ráp (mở Lab ở tab khác cùng trình duyệt).`);}
$('sendAll').onclick=()=>cuts.forEach(send);$('dlAll').onclick=()=>cuts.forEach(dl);

window.XUONG={ready:true,makeTestSheet,cut,setMarks:(o)=>{({poly=poly,pivot=pivot,child=child}=o);if(o.part){$('part').value=o.part;}if(o.conv)$('conv').value=o.conv;draw();},
  useTestSheet:()=>$('testSheet').click(),key:()=>$('key').click(),testJoints:()=>testJoints,cuts:()=>cuts.map(({canvas,...r})=>({...r,w:canvas.width,h:canvas.height})),proportion:()=>proportionReport(cuts),
  suggest:()=>$('auto').click(),marks:()=>({pivot,child})};
fit();
