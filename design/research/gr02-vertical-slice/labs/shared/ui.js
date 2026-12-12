// Khung chung cho các phòng thử: canvas theo DPR, vòng lặp khung hình, mở âm thanh sau chạm đầu,
// và chế độ ?capture=1 để công cụ kiểm chứng bước đồng hồ tất định (không dùng requestAnimationFrame).
export const params=new URLSearchParams(location.search);
export const CAPTURE=params.has('capture');
export const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches||params.has('reduced');

export function fitCanvas(canvas,{maxDpr=2}={}){
  const dpr=Math.min(maxDpr,window.devicePixelRatio||1);
  const r=canvas.getBoundingClientRect();
  canvas.width=Math.max(1,Math.round(r.width*dpr));canvas.height=Math.max(1,Math.round(r.height*dpr));
  return {w:canvas.width,h:canvas.height,dpr};
}

// Vòng lặp: frame(now, dt). Ở chế độ capture, window.LAB.step(dt) và window.LAB.at(t) do công cụ gọi.
export function loop(frame){
  let t=0,last=null,running=true,speed=1;
  const api={
    get t(){return t;}, set speed(v){speed=v;}, get speed(){return speed;},
    pause(){running=false;}, play(){running=true;last=null;if(!CAPTURE)requestAnimationFrame(tick);},
    get running(){return running;},
    step(dt=1/60){t+=dt;frame(t,dt);return t;},
    at(target,dt=1/60){while(t+1e-9<target)api.step(Math.min(dt,target-t));return t;}
  };
  function tick(ts){
    if(!running)return;
    if(document.hidden){last=null;requestAnimationFrame(tick);return;}
    const dt=last===null?1/60:Math.min(.05,(ts-last)/1000)*speed;last=ts;
    t+=dt;frame(t,dt);requestAnimationFrame(tick);
  }
  if(!CAPTURE)requestAnimationFrame(tick);
  window.LAB=Object.assign(window.LAB||{},{clock:api,step:api.step,at:api.at});
  return api;
}

// Âm thanh chỉ mở sau thao tác đầu tiên của người chơi (chính sách trình duyệt + quy chuẩn ART_DIRECTION).
export function audioGate(onReady){
  let ctx=null;
  const unlock=async()=>{
    if(ctx)return ctx;
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    ctx=new AC({latencyHint:'interactive'});
    if(ctx.state==='suspended')await ctx.resume();
    onReady&&onReady(ctx);return ctx;
  };
  ['pointerdown','keydown'].forEach(ev=>window.addEventListener(ev,unlock,{once:false,passive:true}));
  return {get ctx(){return ctx;},unlock};
}

// Phụ đề cho âm thanh có ý nghĩa: luôn bật được, có hướng (trái / phải / giữa) — XAG 104, GAG.
export function captions(el){
  return {
    show(text,{dir=0,ms=2200,who=''}={}){
      const d=document.createElement('div');d.className='cap';
      const arrow=dir<-.25?'◂ ':dir>.25?' ▸':'';
      d.textContent=(dir<-.25?arrow:'')+(who?who+': ':'')+text+(dir>.25?arrow:'');
      el.appendChild(d);while(el.children.length>3)el.firstChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),500);},ms);
    }
  };
}

export const CSS_BASE=`
@font-face{font-family:'Noto Serif';src:url('../shared/noto-serif-vietnamese.woff2') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:'Noto Serif';src:url('../shared/noto-serif-latin.woff2') format('woff2')}
`;
