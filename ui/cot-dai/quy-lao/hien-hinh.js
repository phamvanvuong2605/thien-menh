// ART LAB 3.1 · Quy Lão Hiện Hình (?khac=6). Nguyên mẫu hiện diện tối thiểu trên Linh Cảnh Hóa Hình MD3a.2.
// Không hội thoại, không nhiệm vụ, không phần thưởng, không bản lưu: chỉ một sinh linh có mặt trong cảnh.
//  - Ngày: Quan Sát (T03), nằm trên ghềnh đá bên trái đài, ngoảnh về Cốt Đài. Đêm: An Miên (T02), ngủ cùng chỗ.
//  - Hai dẫn xuất dùng nguyên byte của gói ART LAB 01 (04-kiem-chung-tam). Mã chỉ nhuộm theo giờ, đổ bóng tiếp xúc
//    và nhận ánh đèn đá vào ban đêm; không vẽ lại, không lật ngang (phụ kiện bất đối xứng).
//  - Neo theo hình học của đài (L.dai), không theo tọa độ ảnh chụp, để giữ cùng tỷ lệ thế giới trên mọi màn.
//  - Bàn thử: Giờ thật / Chính Ngọ / Đêm, ba tỷ lệ đối chứng 11% · 16,5% · 26,5%, ẩn Quy Lão để so với cảnh gốc.
import * as SKY from '../../../game/cot-dai-sky.js';
import {createLife,phaseAt} from './sinh-tuc.js';
const phaseName=h=>phaseAt(h).name;

const DIR='/assets/quy-lao/hien-hinh/';
// Số đo trên dẫn xuất 600 px (đo tay, xem PROGRESS.md · ART LAB 3.1). u theo chiều ngang, v theo chiều dọc ảnh.
//  shell: mép sau → mép trước của mai; ground: đường chạm đất của móng.
export const POSES={
  'quan-sat':{file:'quan-sat.png',w:600,h:370,shell:[0.047,0.667],ground:0.80,name:'Quan Sát',
    // Sinh Tức (px trên dẫn xuất): mai nâng trọn phía trên lift[0], chân đứng yên dưới lift[1];
    // đầu xoay quanh gốc cổ, mặt nạ mềm theo neck.x / neck.y; mí trượt xuống trong elip mắt; top: mặt trên mai.
    rig:{lift:[190,265],pivot:[425,165],neck:{x:[395,440],y:[130,192]},eye:{c:[490,44.5],r:[10.5,4]},
      top:[[111,74],[167,36],[232,16],[300,10],[352,44]]}},
  'an-mien':{file:'an-mien.png',w:600,h:263,shell:[0.117,0.883],ground:0.83,name:'An Miên',
    rig:{lift:[140,205],top:[[200,33],[250,18],[300,11],[350,15],[400,22]]}},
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
  // Sinh Tức: ?tinh=1 trả về bất động như 3.1 (đối chứng); ?nhanh=N tua lịch sinh hoạt (không tua hơi thở).
  let still=params.get('tinh')==='1';
  const speed=Math.max(1,Math.min(60,Number(params.get('nhanh'))||1));
  const today=new Date(),seed=today.getFullYear()*10000+(today.getMonth()+1)*100+today.getDate();
  const life=createLife({seed,speed});
  let changed=true;
  const forced=POSES[params.get('the')]?params.get('the'):null;
  const neo=params.get('neo')?.split(',').map(Number);const neoOk=neo?.length===2&&neo.every(Number.isFinite)?neo:null;
  const sync=()=>{
    const p=new URLSearchParams(location.search);
    hourMode==='that'?p.delete('gio'):p.set('gio',String(hourMode));
    scaleKey===DEFAULT_SCALE?p.delete('ty'):p.set('ty',scaleKey);
    visible?p.delete('quy'):p.set('quy','0');
    still?p.set('tinh','1'):p.delete('tinh');
    try{history.replaceState(null,'',location.pathname+'?'+p.toString());}catch{}  // khung sandbox có thể chặn
    changed=true;render();
  };

  const bench=document.createElement('section');
  bench.className='ql-bench';bench.setAttribute('aria-label','Bàn thử Quy Lão');
  root.append(bench);
  const style=document.createElement('link');style.rel='stylesheet';style.href='/ui/cot-dai/quy-lao/hien-hinh.css';document.head.append(style);
  const motionLab=params.get('chuyen-dong')==='1'
    ?(await import('./chuyen-dong.js')).createMotionLab(root)
    :null;
  function render(){
    const hour=api.hour(),pose=forced??poseAt(hour);
    const b=(on,attr,label)=>`<button ${attr} aria-pressed="${on}">${label}</button>`;
    const phase=pose==='an-mien'?'ngủ':phaseName(hour);
    bench.innerHTML=`<p class="ql-title" aria-live="polite"><b>Quy Lão</b><span>${visible?POSES[pose].name+' · '+phase+(still?' · bất động':''):'đang ẩn · cảnh gốc'}</span></p>
      <div class="ql-row" role="group" aria-label="Giờ trong cảnh">${b(hourMode==='that','data-gio="that"','Giờ thật')}${b(hourMode===12,'data-gio="12"','Chính Ngọ')}${b(hourMode===18.5,'data-gio="18.5"','Hoàng hôn')}${b(hourMode===22,'data-gio="22"','Đêm')}</div>
      <details class="ql-more"${matchMedia('(max-width:759px)').matches?'':' open'}><summary>Đối chứng</summary>
        <div class="ql-row" role="group" aria-label="Tỷ lệ thử">${Object.keys(SCALES).map(k=>b(k===scaleKey,`data-ty="${k}"`,k.replace('.',',')+'%')).join('')}</div>
        <div class="ql-row">${b(still,'data-tinh','Bất động · 3.1')}${b(!visible,'data-quy','Ẩn Quy Lão')}</div>
      </details>`;
  }
  bench.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.gio)hourMode=t.dataset.gio==='that'?'that':Number(t.dataset.gio);
    else if(t.dataset.ty)scaleKey=t.dataset.ty;
    else if('quy' in t.dataset)visible=!visible;
    else if('tinh' in t.dataset)still=!still;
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
  // --- Sinh Tức: dựng một khung sống từ tranh đã nhuộm (không vẽ thêm nét mới) ---
  const masks={},work={c:mk(1,1)},tmp={c:mk(1,1)};
  function neckMask(pose){
    // mặt nạ mềm của đầu: 1 ở đầu và nửa trên râu, nhạt dần qua cổ; dựng một lần theo kích thước gốc
    if(masks[pose])return masks[pose];
    const P=POSES[pose],{x:[x0,x1],y:[y0,y1]}=P.rig.neck,c=mk(P.w,P.h),x=c.getContext('2d'),d=x.createImageData(P.w,P.h);
    const sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
    for(let j=0;j<P.h;j++)for(let i=0;i<P.w;i++)d.data[(j*P.w+i)*4+3]=255*sm((i-x0)/(x1-x0))*sm((y1-j)/(y1-y0));
    x.putImageData(d,0,0);
    return masks[pose]=c;
  }
  function liveFrame(pose,src,st){
    // mí mắt rồi đầu, trên một bản sao; trả về canvas cùng cỡ src
    const P=POSES[pose],rig=P.rig,W=src.width,H=src.height,sx=W/P.w,sy=H/P.h;
    if(work.c.width!==W||work.c.height!==H){work.c.width=W;work.c.height=H;tmp.c.width=W;tmp.c.height=H;}
    const w=work.c.getContext('2d');
    w.globalCompositeOperation='source-over';w.clearRect(0,0,W,H);w.drawImage(src,0,0);
    if(rig.eye&&st.lid>0.02){
      // mí già: nếp da ngay trên mắt trượt xuống che mắt, đúng điểm ảnh của tranh
      const [ex,ey]=rig.eye.c,[rx,ry]=rig.eye.r,top=ey-ry,cover=st.lid*(2*ry+0.6);
      w.save();w.beginPath();w.ellipse(ex*sx,ey*sy,rx*1.12*sx,ry*1.25*sy,0,0,Math.PI*2);w.clip();
      w.beginPath();w.rect(0,0,W,(top+cover)*sy);w.clip();
      w.drawImage(src,0,cover*sy);w.restore();
    }
    if(rig.pivot&&Math.abs(st.head)>0.01){
      const [px,py]=rig.pivot,m=neckMask(pose),t=tmp.c.getContext('2d');
      t.globalCompositeOperation='source-over';t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);
      t.translate(px*sx,py*sy);t.rotate(st.head*Math.PI/180);t.translate(-px*sx,-py*sy);
      t.drawImage(work.c,0,0);t.setTransform(1,0,0,1,0,0);
      t.globalCompositeOperation='destination-in';t.drawImage(m,0,0,W,H);
      w.globalCompositeOperation='destination-out';w.drawImage(m,0,0,W,H);
      w.globalCompositeOperation='lighter';w.drawImage(tmp.c,0,0);
      w.globalCompositeOperation='source-over';
    }
    return work.c;
  }
  function drawBreathing(g,c,p,pose,lift){
    // mai nâng trọn phía trên lift[0]; giữa lift[0..1] giãn dần; chân dưới lift[1] đứng yên
    const P=POSES[pose],[y0,y1]=P.rig.lift,kx=c.width/p.w,ky=c.height/p.h;
    const Y0=y0/P.h*p.h,Y1=y1/P.h*p.h;
    if(Math.abs(lift)<0.02){g.drawImage(c,p.x,p.y,p.w,p.h);return;}
    g.drawImage(c,0,0,c.width,Y0*ky,p.x,p.y-lift,p.w,Y0+0.4);
    const n=Math.max(4,Math.ceil((Y1-Y0)/1.5));
    for(let i=0;i<n;i++){
      const a=Y0+(Y1-Y0)*i/n,b=Y0+(Y1-Y0)*(i+1)/n,k=1-((i+0.5)/n)**2*(3-2*(i+0.5)/n);
      g.drawImage(c,0,a*ky,c.width,(b-a)*ky,p.x,p.y+a-lift*k,p.w,b-a+0.5);
    }
    g.drawImage(c,0,Y1*ky,c.width,c.height-Y1*ky,p.x,p.y+Y1,p.w,p.h-Y1);
  }
  // Khách ghé: ban ngày một cánh lá phong đậu trên mai, ban đêm một con đom đóm. Lão trở mình thì khách rời đi.
  let guest=null,nextGuest=null;
  function guests(g,p,pose,st,ctx,lift){
    const night=ctx.T.night>0.5,clock=life.state.clock;
    if(nextGuest===null)nextGuest=clock+(night?40:60)+Math.random()*(night?120:180);
    if(!guest&&clock>=nextGuest&&!ctx.reduced){
      const top=POSES[pose].rig.top,[u,v]=top[1+Math.floor(Math.random()*(top.length-2))];
      guest={kind:night?'dom-dom':'la',u,v,t:0,stay:Math.max(8,((night?25:60)+Math.random()*(night?40:120))/speed),leave:0,dir:Math.random()<0.5?-1:1};
      nextGuest=Infinity;life.state.log?.push('guest');
    }
    if(!guest)return;
    const G=guest;G.t+=ctx.dt;
    if(!G.leave&&G.t>4&&(st.events.some(e=>e==='catch'||e==='sigh'||e==='startle')||G.t>G.stay))G.leave=0.001;
    const P=POSES[pose],bx=p.x+G.u/P.w*p.w,by=p.y+G.v/P.h*p.h-lift;
    const arrive=Math.min(1,G.t/(G.kind==='la'?3.2:2.4));
    let x,y,a=1;
    if(G.leave){
      G.leave+=ctx.dt;const k=G.leave/(G.kind==='la'?2.6:2);
      if(k>=1){guest=null;nextGuest=clock+(night?90:150)+Math.random()*(night?200:300);return;}
      if(G.kind==='la'){x=bx+G.dir*k*p.shellPx*0.5;y=by+k*k*p.shellPx*0.6;a=1-k;}
      else{x=bx+Math.sin(k*5)*p.shellPx*0.1+G.dir*k*p.shellPx*0.4;y=by-k*p.shellPx*0.5;a=1-k*0.6;}
    }else if(arrive<1){
      const q=1-arrive;
      if(G.kind==='la'){x=bx-q*p.shellPx*0.35+Math.sin(G.t*2.3)*q*p.shellPx*0.06;y=by-q*p.shellPx*0.7;}
      else{x=bx-G.dir*q*p.shellPx*0.4+Math.sin(G.t*3.1)*q*p.shellPx*0.08;y=by-q*p.shellPx*0.45;}
    }else{x=bx;y=by;}
    g.save();
    if(G.kind==='la'){
      // cùng sắc lá phong đang rơi trong cảnh MD3a.2; nằm nghiêng theo mặt mai
      const s=Math.max(2.5,p.shellPx*0.022),rot=arrive<1&&!G.leave?ctx.t*2+G.u:G.dir*0.5;
      g.translate(x,y);g.rotate(rot);g.scale(1,arrive<1&&!G.leave?1:0.55);g.globalAlpha*=a;
      g.fillStyle='rgba(214,70,48,.88)';g.beginPath();g.moveTo(0,-s);g.lineTo(s*0.75,0);g.lineTo(0,s);g.lineTo(-s*0.75,0);g.closePath();g.fill();
    }else{
      const pulse=0.45+0.55*Math.max(0,Math.sin(G.t*1.4+G.u)),r=Math.max(5,p.shellPx*0.045);
      g.globalCompositeOperation='lighter';g.globalAlpha*=a*(arrive<1||G.leave?0.8:pulse);
      const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(210,255,170,.95)');gr.addColorStop(0.25,'rgba(190,255,150,.45)');gr.addColorStop(1,'rgba(180,255,150,0)');
      g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    }
    g.restore();
  }
  // Chuông đồng trước ngực ngân rất khẽ khi lão giật mình tỉnh khỏi cơn gà gật. Theo nút Âm thanh của trang.
  let audio=null;
  addEventListener('pointerdown',()=>{try{audio??=new AudioContext();audio.resume?.();}catch{}},{once:false,passive:true});
  function bronze(){
    const on=document.querySelector('[data-act=sound]')?.getAttribute('aria-pressed')!=='false';
    if(!audio||!on)return;
    try{
      const t=audio.currentTime;
      for(const [m,v,d] of [[1,1,1.6],[2.42,0.42,0.9],[4.13,0.16,0.5],[5.9,0.06,0.3]]){
        const o=audio.createOscillator(),gn=audio.createGain();o.type='sine';o.frequency.value=311*m;
        gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(0.03*v,t+0.008);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);
        o.connect(gn).connect(audio.destination);o.start(t);o.stop(t+d+0.1);
      }
    }catch{}
  }
  const log=[];life.state.log=log;
  let lastNow=null;
  const api={
    previewing:()=>hourMode!=='that',
    hour:()=>hourMode==='that'?SKY.hourOf():hourMode,
    tick(){const c=changed;changed=false;return c;},
    paint(g,ctx0){
      // Nhịp sống đo bằng đồng hồ thật, không dùng dt của cảnh (bị kẹp 0,05 s): máy chậm vẫn thở đúng nhịp.
      const now=performance.now()/1000,dt=clamp(now-(lastNow??now),0,0.25);lastNow=now;
      const ctx={...ctx0,dt};
      const pose=forced??poseAt(ctx.hour);
      if(!img[pose])return;
      if(shown===null)shown=pose;
      // đổi tư thế: tan vào sương rồi hiện lại, không chồng hai dáng lên nhau
      if(pose!==shown){fade=ctx.reduced?0:fade-ctx.dt/0.7;if(fade<=0){shown=pose;fade=0;guest=null;}}
      else fade=Math.min(1,fade+(ctx.reduced?1:ctx.dt/1.1));
      // nhịp sống chạy cả khi ẩn, để bật lại không giật; An Miên dùng giờ ngủ dù đang xem trước ban ngày
      // giờ cho nhịp sống khớp tư thế đang hiện (khi ?the= ép tư thế khác giờ cảnh)
      const awake=poseAt(ctx.hour)==='quan-sat';
      const lifeHour=shown==='an-mien'?(awake?23:ctx.hour):(awake?ctx.hour:19.9);
      const st=life.step(ctx.dt,{hour:lifeHour,flash:ctx.flash});
      api.simTime=(api.simTime??0)+ctx.dt;
      if(api.debug)Object.assign(st,api.debug);  // kiểm chứng: ép head/lid/breath (tools/quy-lao/)
      for(const e of st.events){log.push(e);if(e==='catch')bronze();}
      if(log.length>400)log.splice(0,log.length-400);
      const alpha=visible?fade:0;
      if(alpha<=0.001)return;
      const p=placement(ctx.L,shown,scaleKey,neoOk);
      const living=!still&&!ctx.reduced;
      const trial=motionLab?.step(now,living&&shown==='quan-sat'&&fade>=1);
      const movement=trial?{...st,head:trial.pitch,lid:trial.lid,breath:trial.breath}:st;
      // hơi thở theo cỡ mai, nhưng không dưới ~1 px mỗi hơi thường để màn nhỏ vẫn cảm được
      const lift=living&&fade>=1?movement.breath*Math.max(shown==='an-mien'?1.25:1.05,p.shellPx*(shown==='an-mien'?0.0105:0.0085)):0;
      g.save();g.globalAlpha=alpha;
      shadow(g,p,ctx.T,ctx.sun,ctx.reduced);
      const base=graded(shown,p,ctx);
      if(trial){
        const began=performance.now();
        const mesh=motionLab.paint(g,p,trial,lid=>liveFrame(shown,base,{head:0,lid}),base.width,cache[shown].key);
        if(!mesh)drawBreathing(g,liveFrame(shown,base,movement),p,shown,lift);
        motionLab.record(performance.now()-began);
        motionLab.marks(g,p);
      }else{
        drawBreathing(g,living?liveFrame(shown,base,st):base,p,shown,lift);
        if(living)guests(g,p,shown,st,ctx,lift);
      }
      g.restore();
      api.last={pose:shown,scale:scaleKey,...p};
      api.life={breath:st.breath,lift,head:st.head,lid:st.lid,phase:st.phase.id,living,guest:guest?.kind??null};
    },
    log,
    get state(){return {hourMode,scaleKey,visible,forced,still,speed};},
  };
  render();
  if(motionLab)api.motion=motionLab.snapshot;
  window.__quyLao=api;
  return api;
}
