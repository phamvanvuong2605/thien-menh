// ART LAB 3.1 · Quy Lão Hiện Hình (?khac=6). Nguyên mẫu hiện diện tối thiểu trên Linh Cảnh Hóa Hình MD3a.2.
// Không hội thoại, không nhiệm vụ, không phần thưởng, không bản lưu: chỉ một sinh linh có mặt trong cảnh.
//  - Ngày: Quan Sát (T03), nằm trên ghềnh đá bên trái đài, ngoảnh về Cốt Đài. Đêm: An Miên (T02), ngủ cùng chỗ.
//  - Hai dẫn xuất dùng nguyên byte của gói ART LAB 01 (04-kiem-chung-tam). Mã chỉ nhuộm theo giờ, đổ bóng tiếp xúc
//    và nhận ánh đèn đá vào ban đêm; không vẽ lại, không lật ngang (phụ kiện bất đối xứng).
//  - Neo theo hình học của đài (L.dai), không theo tọa độ ảnh chụp, để giữ cùng tỷ lệ thế giới trên mọi màn.
//  - Bàn thử: Giờ thật / Chính Ngọ / Đêm, ba tỷ lệ đối chứng 11% · 16,5% · 26,5%, ẩn Quy Lão để so với cảnh gốc.
import * as SKY from '../../../game/cot-dai-sky.js';

const DIR='/assets/quy-lao/hien-hinh/';
// Số đo trên dẫn xuất 600 px (đo tay, xem PROGRESS.md · ART LAB 3.1). u theo chiều ngang, v theo chiều dọc ảnh.
//  shell: mép sau → mép trước của mai; ground: đường chạm đất của móng.
export const POSES={
  'quan-sat':{file:'quan-sat.png',w:600,h:370,shell:[0.047,0.667],ground:0.80,name:'Quan Sát'},
  'an-mien':{file:'an-mien.png',w:600,h:263,shell:[0.117,0.883],ground:0.83,name:'An Miên'},
};
// Tỷ lệ đối chứng của gói bàn giao: chiều ngang Quan Sát / vùng cảnh 1006 px (ảnh 1440 × 900).
// Quy đổi sang chiều ngang đài (718 px ở 1440 × 900) để mọi màn hình giữ cùng tỷ lệ với Cốt Đài.
export const SCALES={'11':0.11,'16.5':0.165,'26.5':0.265};
const SCENE_PER_DAI=1006/718;
export const DEFAULT_SCALE='26.5';
// Neo theo đài: x = đài.x + u·đài.w, y = mặt nước + v·đài.h. ?neo=u,v chỉ để thử.
export const NEO={wide:[-0.06,-0.06],narrow:[0.04,0.16]};
// Giấc ngủ: từ giờ Tuất muộn (20h) tới hết giờ Dần (5h). Ngoài khoảng này Quy Lão thức.
export const poseAt=hour=>{const h=((hour%24)+24)%24;return h>=20||h<5?'an-mien':'quan-sat';};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.max(1,Math.round(w)),height:Math.max(1,Math.round(h))});
const css=c=>'rgb('+c.map(v=>Math.round(clamp(v,0,1)*255)).join(',')+')';

// Kích thước và neo trong cảnh. Neo = tâm mai trên đường chạm đất.
export function placement(L,pose,scaleKey=DEFAULT_SCALE,neo=null){
  const P=POSES[pose],ratio=SCALES[scaleKey]??SCALES[DEFAULT_SCALE];
  const ref=POSES['quan-sat'];
  // bề ngang mai giữ bằng nhau giữa hai tư thế
  const shellPx=ratio*SCENE_PER_DAI*L.dai.w*(ref.shell[1]-ref.shell[0]);
  const w=shellPx/(P.shell[1]-P.shell[0]),h=w*P.h/P.w;
  const cu=(P.shell[0]+P.shell[1])/2;
  const D=L.dai;
  // desktop: ghềnh đá bên trái chân đài, mai gần chạm mép đài; điện thoại: tiền cảnh trái, trước chân đài
  const [nu,nv]=neo??(L.narrow?NEO.narrow:NEO.wide);
  let ax=D.x+nu*D.w,ay=L.water+nv*D.h;
  ax=Math.max(ax,cu*w-0.05*w);                 // không để mai ra khỏi khung; dây lụa được phép khuất mép
  ay=Math.min(ay,L.stage.h-h*(1-P.ground)*0.4);
  return {x:ax-cu*w,y:ay-P.ground*h,w,h,ax,ay,shellPx};
}

export async function extendQuyLao({root,params}){
  const img={};
  await Promise.all(Object.entries(POSES).map(([k,p])=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>{img[k]=i;res();};i.onerror=()=>res();i.src=DIR+p.file;})));
  // trạng thái bàn thử (đồng bộ lên URL để ảnh đối chứng tái hiện được)
  const gio=params.get('gio');
  let hourMode=gio===null?'that':Number.isFinite(Number(gio))?Number(gio):'that';
  let scaleKey=SCALES[params.get('ty')]?params.get('ty'):DEFAULT_SCALE;
  let visible=params.get('quy')!=='0';
  let changed=true;
  const forced=POSES[params.get('the')]?params.get('the'):null;
  const neo=params.get('neo')?.split(',').map(Number);const neoOk=neo?.length===2&&neo.every(Number.isFinite)?neo:null;
  const sync=()=>{
    const p=new URLSearchParams(location.search);
    hourMode==='that'?p.delete('gio'):p.set('gio',String(hourMode));
    scaleKey===DEFAULT_SCALE?p.delete('ty'):p.set('ty',scaleKey);
    visible?p.delete('quy'):p.set('quy','0');
    try{history.replaceState(null,'',location.pathname+'?'+p.toString());}catch{}  // khung sandbox có thể chặn
    changed=true;render();
  };

  const bench=document.createElement('section');
  bench.className='ql-bench';bench.setAttribute('aria-label','Bàn thử Quy Lão');
  root.append(bench);
  const style=document.createElement('link');style.rel='stylesheet';style.href='/ui/cot-dai/quy-lao/hien-hinh.css';document.head.append(style);
  function render(){
    const hour=api.hour(),pose=forced??poseAt(hour);
    const b=(on,attr,label)=>`<button ${attr} aria-pressed="${on}">${label}</button>`;
    bench.innerHTML=`<p class="ql-title" aria-live="polite"><b>Quy Lão</b><span>${visible?POSES[pose].name+(pose==='an-mien'?' · ngủ':' · thức'):'đang ẩn · cảnh gốc'}</span></p>
      <div class="ql-row" role="group" aria-label="Giờ trong cảnh">${b(hourMode==='that','data-gio="that"','Giờ thật')}${b(hourMode===12,'data-gio="12"','Chính Ngọ')}${b(hourMode===22,'data-gio="22"','Đêm')}</div>
      <details class="ql-more"${matchMedia('(max-width:759px)').matches?'':' open'}><summary>Đối chứng</summary>
        <div class="ql-row" role="group" aria-label="Tỷ lệ thử">${Object.keys(SCALES).map(k=>b(k===scaleKey,`data-ty="${k}"`,k.replace('.',',')+'%')).join('')}</div>
        <div class="ql-row">${b(!visible,'data-quy','Ẩn Quy Lão')}</div>
      </details>`;
  }
  bench.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.gio)hourMode=t.dataset.gio==='that'?'that':Number(t.dataset.gio);
    else if(t.dataset.ty)scaleKey=t.dataset.ty;
    else if('quy' in t.dataset)visible=!visible;
    const open=bench.querySelector('details')?.open;
    sync();
    const d=bench.querySelector('details');if(d&&open!==undefined)d.open=open;
  });

  // --- Vẽ ---
  const cache={};
  let shown=null,fade=1;
  function graded(pose,rect,ctx){
    const {L,T,dpr,land,hour}=ctx;
    const key=[Math.round(rect.w),Math.round(rect.h),dpr,Math.round(hour*10),Math.round(L.dai.x),Math.round(L.dai.y)].join(':');
    if(cache[pose]?.key===key)return cache[pose].c;
    const im=img[pose],c=cache[pose]?.c??mk(1,1);
    c.width=Math.max(1,Math.round(rect.w*dpr));c.height=Math.max(1,Math.round(rect.h*dpr));
    const x=c.getContext('2d'),W=c.width,H=c.height;
    x.clearRect(0,0,W,H);x.drawImage(im,0,0,W,H);
    // Quan Sát vẽ sẵn nắng vàng chiều; trưa MD3a.2 trong và lạnh hơn → hạ nhẹ kênh đỏ/lục.
    // An Miên đã nhuộm sắc đêm trong dẫn xuất → chỉ nhân một phần ánh đêm để không tối hai lần.
    const tint=pose==='quan-sat'?land.map((v,i)=>v*[0.94,0.97,1][i]):land.map((v,i)=>clamp(0.66+v*0.5,0,1)*[0.98,0.98,1][i]);
    x.globalCompositeOperation='multiply';x.fillStyle=css(tint);x.fillRect(0,0,W,H);
    // ánh hai đèn đá của đài khi trời tối (ấm, chỉ chạm phía gần đèn)
    if(T.night>0.05){
      x.globalCompositeOperation='lighter';
      for(const u of [0.106,0.894]){
        const lx=(L.dai.x+u*L.dai.w-rect.x)*dpr,ly=(L.dai.y+0.195*L.dai.h-rect.y)*dpr,r=L.dai.w*0.5*dpr;
        const g=x.createRadialGradient(lx,ly,0,lx,ly,r);
        g.addColorStop(0,`rgba(255,178,98,${0.55*T.night})`);g.addColorStop(0.5,`rgba(255,150,72,${0.2*T.night})`);g.addColorStop(1,'rgba(255,140,60,0)');
        x.fillStyle=g;x.fillRect(0,0,W,H);
      }
    }
    x.globalCompositeOperation='destination-in';x.drawImage(im,0,0,W,H);
    // không khí của cảnh: phủ rất mỏng màu sương giờ này để tranh tối sắc chiều hòa vào trưa trong trẻo
    x.globalCompositeOperation='source-atop';x.globalAlpha=pose==='quan-sat'?0.10*(1-T.night)+0.04:0.03;
    x.fillStyle=T.mist;x.fillRect(0,0,W,H);x.globalAlpha=1;
    x.globalCompositeOperation='source-over';
    cache[pose]={key,c};
    return c;
  }
  function shadow(g,p,T,sun,reduced){
    // bóng tiếp xúc: lõi tối dưới bụng + quầng mềm; lệch nhẹ ngược phía mặt trời/trăng
    const dx=clamp((p.ax-sun[0])/Math.max(1,Math.abs(p.ax-sun[0])+p.shellPx*4),-1,1)*p.shellPx*0.06;
    const n=T.night;
    g.save();g.translate(p.ax+dx,p.ay);
    for(const [rx,ry,a] of [[1.05,0.13,0.26+n*0.12],[0.62,0.07,0.38+n*0.14]]){
      g.save();g.scale(1,ry/rx);
      const r=p.shellPx*rx,gr=g.createRadialGradient(0,0,0,0,0,r);
      gr.addColorStop(0,`rgba(${n>0.5?'4,8,18':'14,24,18'},${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.restore();
    }
    g.restore();
  }
  const api={
    previewing:()=>hourMode!=='that',
    hour:()=>hourMode==='that'?SKY.hourOf():hourMode,
    tick(){const c=changed;changed=false;return c;},
    paint(g,ctx){
      const pose=forced??poseAt(ctx.hour);
      if(!img[pose])return;
      if(shown===null)shown=pose;
      // đổi tư thế: tan vào sương rồi hiện lại, không chồng hai dáng lên nhau
      if(pose!==shown){fade=ctx.reduced?0:fade-ctx.dt/0.7;if(fade<=0){shown=pose;fade=0;}}
      else fade=Math.min(1,fade+(ctx.reduced?1:ctx.dt/1.1));
      const alpha=visible?fade:0;
      if(alpha<=0.001)return;
      const p=placement(ctx.L,shown,scaleKey,neoOk);
      g.save();g.globalAlpha=alpha;
      shadow(g,p,ctx.T,ctx.sun,ctx.reduced);
      g.drawImage(graded(shown,p,ctx),p.x,p.y,p.w,p.h);
      g.restore();
      api.last={pose:shown,scale:scaleKey,...p};
    },
    get state(){return {hourMode,scaleKey,visible,forced};},
  };
  render();
  window.__quyLao=api;
  return api;
}
