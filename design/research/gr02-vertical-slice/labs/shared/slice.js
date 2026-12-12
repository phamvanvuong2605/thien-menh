// Lát cắt "Chiều ở Vách Thợ": cảnh + nhân vật + Hợp Hưởng + âm thanh, dùng chung cho Lab 05 (có bảng biến thể) và Lab 06 (bản chơi sạch).
import {fitCanvas,loop,audioGate,captions,params,CAPTURE} from './ui.js';
import {createVachTho,PLACES} from './vachtho.js';
import {createHH} from './hophuong-ui.js';
import {VACH_THO_STONES,NHIP_HO_THACH,send as hhSend} from './hophuong.js';
import {TT_CYCLE,TT_BEATS,LN_CYCLE,LN_SENDS} from './rig.js';
import {chiselStrike,voice as sVoice,drip,swiftletClick} from './sound.js';

export function startSlice({canvas,capsEl,gateEl,opts={},onLog}){
  const ctx=canvas.getContext('2d');let size=fitCanvas(canvas);addEventListener('resize',()=>size=fitCanvas(canvas));
  const cap=captions(capsEl);
  const V=createVachTho();
  const G=PLACES.stones;
  const pos={center:1060,span:800};
  for(const s of VACH_THO_STONES){
    if(G[s.id])pos[s.id]={...G[s.id],f0:s.f0};
    else if(s.id[0]==='K'){const i=+s.id[1]-1,by=PLACES.kFace.y-33+i*18;pos[s.id]={x:1535,y:by+6,w:56,h:12,f0:s.f0};}
  }
  const gate=audioGate(()=>{});
  const muted=opts.muted||CAPTURE;
  const HH=createHH({stones:VACH_THO_STONES,positions:pos,getAudio:()=>gate.ctx,captions:cap,opts:{...opts,muted}});
  HH.onMeasure=(id,n)=>{V.stoneFx[id]={...(V.stoneFx[id]||{}),measured:n};onLog&&onLog({ev:'measured',id,n});};
  HH.onConverge=ev=>{V.dustBoost=1;if(ev.cluster==='K'){V.ttKick=1.2;}};
  V.hooks.drip=()=>{const a=gate.ctx;if(a&&HH.bus&&!muted)drip(a,HH.bus.voice(.7,1.2),a.currentTime,{seed:Math.random()*99|0});};
  V.hooks.bird=b=>{const a=gate.ctx;if(a&&HH.bus&&!muted){const p=Math.max(-1,Math.min(1,(b.x-1060)/800));swiftletClick(a,HH.bus.voice(p,1.6,.3),a.currentTime,{seed:Math.random()*99|0});}};
  let started=CAPTURE,focusX=opts.focusX||(canvas.clientHeight>canvas.clientWidth*1.05?820:1060),drag=null,camVel=0;
  if(gateEl&&!CAPTURE){gateEl.addEventListener('pointerdown',async()=>{await gate.unlock();HH.reset();started=true;t0=clock.t;gateEl.remove();},{once:true});}
  else if(gateEl)gateEl.remove();
  let t0=0;
  // ---- đầu vào ----
  const toWorld=(e)=>{const r=canvas.getBoundingClientRect(),dpr=canvas.width/r.width;return V.toWorld((e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr);};
  canvas.addEventListener('pointerdown',e=>{if(!started)return;canvas.setPointerCapture(e.pointerId);const w=toWorld(e),id=HH.pick(w.x,w.y);
    if(id)HH.begin(id,clock.t);else drag={x:e.clientX,f:focusX};});
  canvas.addEventListener('pointermove',e=>{if(drag){const r=canvas.getBoundingClientRect();focusX=Math.max(700,Math.min(1900,drag.f-(e.clientX-drag.x)*(1600/r.width)));}
    else{const w=toWorld(e),id=HH.pick(w.x,w.y);HH.hover=id;canvas.style.cursor=id?'pointer':'grab';}});
  const up=()=>{if(HH.press)HH.end(clock.t);drag=null;};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  addEventListener('keydown',e=>{if(e.code==='Space'){HH.listen=true;e.preventDefault();}if(e.code==='ArrowLeft')camVel=-1;if(e.code==='ArrowRight')camVel=1;});
  addEventListener('keyup',e=>{if(e.code==='Space')HH.listen=false;if(e.code==='ArrowLeft'||e.code==='ArrowRight')camVel=0;});
  // ---- NPC gửi tiếng vào cùng một trường: thế giới dùng chung một luật ----
  const fired=new Set(),ttStarts=[0],ttRest=i=>[3.2,0.8,5.5,2.1,4.4,1.3][i%6];
  function npc(t){
    const tt=t-t0;if(tt<0)return;
    const a=gate.ctx,live=a&&HH.bus&&!muted;
    // Thạch Tam: bốn nhát mỗi chu kỳ đi vào bốn dải vân
    // chu kỳ không đều: nghỉ thêm 0–6 s giữa các lượt (người thật không gõ như máy)
    while(ttStarts[ttStarts.length-1]+TT_CYCLE+ttRest(ttStarts.length)<=tt)ttStarts.push(ttStarts[ttStarts.length-1]+TT_CYCLE+ttRest(ttStarts.length));
    const cyc=ttStarts.length-1,tc=tt-ttStarts[cyc];V.ttT=tc;V.ttLen=TT_CYCLE+ttRest(cyc+1);
    TT_BEATS.forEach((b,i)=>{const k='tt'+cyc+':'+i;if(tc>=b.t&&tc<TT_CYCLE&&!fired.has(k)){fired.add(k);
      hhSend(HH.field,NHIP_HO_THACH[i].stone,HH.now(t)-(tc-b.t),{knock:true});V.ttKick=b.heavy?1:.3;
      if(live)chiselStrike(a,HH.bus.voice(.42,.55),a.currentTime,{heavy:b.heavy,seed:i+cyc*5,gain:.5});
      if(b.heavy&&(cyc<2||HH.listen))cap.show('cạch… cạch… cạch —— CẠCH',{dir:.4,ms:1500,who:'Thạch Tam'});}});
    // Lạc Nhi: thì thầm vào phiến nhỏ, đúng như hoạt ảnh của nó
    const lc=Math.floor(tt/LN_CYCLE),ltc=tt-lc*LN_CYCLE;
    LN_SENDS.forEach((s,i)=>{const k='ln'+lc+':'+i;if(ltc>=s.t&&!fired.has(k)){fired.add(k);
      hhSend(HH.field,s.stone,HH.now(t)-(ltc-s.t),{});if(live)sVoice(a,HH.bus.voice(-.55,.3),a.currentTime,{dur:.5,gain:.18,seed:30+i});
      if(lc<1||HH.listen)cap.show('(thì thầm vào đá)',{dir:-.6,ms:1200,who:'Lạc Nhi'});}});
    // phản ứng của Lạc Nhi theo đúng những gì vừa về
    for(const e of HH.field.events){if(e._seen)continue;e._seen=true;
      if(e.type==='return'&&e.send.cluster==='L'){const ln=V.ln;const recent=HH.field.sends.filter(s=>s.cluster==='L'&&s.state==='returned'&&Math.abs(s.tReturn-e.send.tReturn)<6);
        V.lnEvents=(V.lnEvents||[]).concat(recent.length>=2&&e.send.stone==='VT5'?['chac']:['laugh']);
        if(recent.length>=2&&e.send.stone==='VT5')cap.show('chậc.',{dir:-.6,ms:1400,who:'Lạc Nhi'});}}
    // mở đầu: bà Tịch nói vào phiến dạy học (ngoài khung, bên phải)
    if(tt>=2&&!fired.has('tich')){fired.add('tich');hhSend(HH.field,'TS',HH.now(t),{});cap.show('«Nghe chưa?» — nói vào phiến đá thấp bên phải',{dir:.8,ms:2400,who:'Giọng bà Tịch'});
      if(live)sVoice(a,HH.bus.voice(.85,.3),a.currentTime,{dur:.5,gain:.2,seed:77});}
    if(tt>=6.4&&!fired.has('tich2')){fired.add('tich2');cap.show('Đá này ba nhịp. Nói đi.',{dir:.8,ms:3200,who:'Giọng bà Tịch'});}
  }
  // ---- kịch bản kiểm thử (chỉ dùng cho công cụ kiểm chứng, ?script=...) ----
  const SCRIPTS={hop3:[[4,'VT1'],[7,'VT2'],[9,'VT3']],near:[[4,'VT2'],[6.5,'VT3']],wrong:[[4,'VT3'],[5,'VT2'],[6,'VT1']],khieu:[[4,'VT2',1]],
    listen:[[4,'VT1'],[7,'VT2'],[9,'VT3']]};
  const script=SCRIPTS[params.get('script')]||[];const done=new Set();
  function runScript(t){script.forEach(([at,id,loud],i)=>{if(t>=at&&!done.has(i)){done.add(i);HH.commit(id,HH.now(t),!!loud,t);}});
    if(params.get('script')==='listen')HH.listen=t>10&&t<12.6;}
  // ---- vòng khung ----
  const clock=loop((t,dt)=>{
    if(camVel)focusX=Math.max(700,Math.min(1900,focusX+camVel*dt*420));
    if(started){npc(t);runScript(t);HH.tick(t,dt);}
    // Hồi Điểu bị hút về phiến đang giữ tiếng gần về nhất (Luật Ấm)
    const soon=HH.field.sends.filter(r=>r.state==='held').sort((a,b)=>a.tReturn-b.tReturn)[0];
    V.attract=soon?{x:pos[soon.stone].x,y:pos[soon.stone].y-180}:{x:1000,y:760};
    for(const id of Object.keys(G)){HH.glow[id]=Math.max(0,(HH.glow[id]||0)-dt*.22);V.stoneFx[id]={...(V.stoneFx[id]||{}),hi:HH.hover===id?1:0,warm:HH.glow[id]};}
    V.cracks=HH.field.cracks;
    const {w,h}=size;
    V.render(ctx,w,h,t,dt,{minute:opts.minute??(900+(t-t0)*1.0),focusX,mode:opts.mode||'auto',live:opts.live,
      overlay:(c)=>{if(HH.listen){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(5,8,10,.5)';c.fillRect(0,0,w,h);c.restore();const cam=V.cam;c.setTransform(cam.zoom,0,0,cam.zoom,w/2-cam.zoom*cam.cx,h/2-cam.zoom*cam.cy);}HH.draw(c,t);}});
  });
  window.LAB=Object.assign(window.LAB,{HH,V,log:HH.log,send:(id,t,o)=>hhSend(HH.field,id,t,o),
    press:(id,dur)=>{HH.begin(id,clock.t);HH.press.t0=HH.now(clock.t);return new Promise(r=>r());},release:()=>HH.end(clock.t),
    setOpt:(k,v)=>{HH.opts[k]=v;if(k==='assist')HH.reset();},listen:v=>HH.listen=v});
  return {HH,V,clock};
}
