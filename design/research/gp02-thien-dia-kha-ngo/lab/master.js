// HỢP HƯỞNG MASTER LAB · lớp chơi: đầu vào, hình, tiếng, phụ đề. Luật nằm ở luat.js / the.js (thuần).
// Mỹ thuật ở đây là hình khối tạm để thử gameplay, KHÔNG phải đề xuất mỹ thuật (GR02/GP01 giữ nguyên trạng).
import {fitCanvas,loop,audioGate,captions,params,CAPTURE,REDUCED} from '../../gr02-vertical-slice/labs/shared/ui.js';
import {makeBus,echoReturn,resonance,voice as sVoice,coc,stoneSplit,drip as sDrip,chiselStrike,startWind,startRoomTone} from '../../gr02-vertical-slice/labs/shared/sound.js';
import * as L from './luat.js';
import {buildWorld,tick as worldTick,PHUONG_AN,SLOTS} from './the.js';
import {createDoiChung,dc} from './doichung.js';
import {rng} from '../../gr02-vertical-slice/labs/shared/noise.js';

const WW=1600,WH=900,GROUND=640,X0=110,DX=92;
const slotX=i=>X0+i*DX;
const NAMES={player:'lời bạn',giot:'giọt nước',LacNhi:'Lạc Nhi',ThachTam:'nhát đục',chuong:'cộc ba trăm năm'};

export function startLab({canvas,capsEl,gateEl,ui}){
  const ctx=canvas.getContext('2d');let size=fitCanvas(canvas);addEventListener('resize',()=>{size=fitCanvas(canvas);});
  const cap=captions(capsEl);
  const opts={pa:params.get('pa')||'master',iris:params.get('iris')||'nghe',hoa:!params.has('nohoa'),mist:params.has('mist'),muted:params.has('muted')||CAPTURE,lat:+(params.get('lat')||0),subs:!params.has('nosubs'),tran:params.has('tran')};
  const gate=audioGate(()=>{});let started=CAPTURE,clock0=0;
  const S={W:null,eng:null,fx:[],acts:[],press:null,drag:null,carry:null,cursor:4,listen:false,focusX:WW/2,lastNow:0,first:{},measured:{},pho:[],
    scheduled:new Set(),dripSched:new Set(),capQ:[],silence:-1,lnPose:{a:'ngoi',t:0},ttPose:{a:'duc',t:0},dust:0,log:[],firstHop:false};
  // ---------- dựng thế giới cho phương án đang chọn ----------
  function reset(){
    if(opts.pa==='doichung'){S.W=createDoiChung();S.eng=dc;}
    else{S.W=buildWorld(opts.pa,{mist:opts.mist});S.W.cfg={...S.W.cfg,hoa:S.W.cfg.hoa&&opts.hoa};
      if(opts.tran)S.W.cfg={...S.W.cfg,npc:false}; // chế độ "trần": bỏ NPC và tên gọi, chỉ còn luật
      S.eng={speak:L.speak,move:L.move,hoa:(W,t)=>W.cfg.hoa?L.hoaTieng(W,t):t,tick:(W,now)=>worldTick(W,now,{onLine:()=>{}}),held:L.held};}
    S.fx=[];S.press=S.drag=S.carry=null;S.measured={};S.pho=[];S.first={};S.scheduled.clear();S.dripSched.clear();S.capQ=[];S.firstHop=false;S.log=[];
    if(canvas.clientWidth<700)S.focusX=slotX(4);
    S.shape={};const R=rng(11);for(const id of Object.keys(S.W.stones))S.shape[id]=shapeFor(id,S.W.stones[id],R);
    t0=clock.t;if(gate.ctx)clock0=gate.ctx.currentTime;ui.onReset&&ui.onReset(S);
  }
  // ---------- đồng hồ: đồng hồ âm thanh khi có tiếng; đồng hồ khung khi tắt tiếng hoặc chụp kiểm thử ----------
  let t0=0;const nowOf=t=>(gate.ctx&&!opts.muted&&!CAPTURE)?gate.ctx.currentTime-clock0:t-t0;
  // ---------- âm thanh ----------
  let bus=null,out=null,amb=null;
  function audio(){const a=gate.ctx;if(!a||opts.muted||CAPTURE)return null;
    if(!bus){out=a.createDelay(1);out.delayTime.value=opts.lat;out.connect(a.destination);bus=makeBus(a,out,{rt:1.2,wet:.32});
      amb={wind:startWind(a,bus.voice(0,.4),{gain:.1}),room:startRoomTone(a,bus.voice(0,0),{gain:.045})};}
    return a;}
  const pan=slot=>Math.max(-1,Math.min(1,(slotX(slot)-S.focusX)/700));
  const at=(a,t,now)=>a.currentTime+Math.max(0,t-now);
  // ---------- hình dạng đá (hạt giống cố định theo id) ----------
  function shapeFor(id,st,R){const w=46+R()*22+(st.block?40:0),h=st.block?120:(42+R()*30),n=9,pts=[];
    for(let i=0;i<n;i++){const a=Math.PI*(1+i/(n-1));pts.push([Math.cos(a)*(.5+R()*.08),Math.sin(a)*(.9+R()*.15)]);}
    return {w,h,pts,tilt:(R()-.5)*.08,tone:30+R()*14};}
  // ---------- camera ----------
  function view(){const r=canvas.getBoundingClientRect(),dpr=canvas.width/Math.max(1,r.width);
    let sc=Math.min(canvas.height/WH,canvas.width/WW);const minSc=0.62*dpr; // hốc rộng ≥ ~57 px CSS trên điện thoại
    if(sc<minSc)sc=Math.min(minSc,canvas.height/(WH*.78));
    const viewW=canvas.width/sc;S.focusX=viewW>=WW?WW/2:Math.max(viewW/2,Math.min(WW-viewW/2,S.focusX));
    const oy=canvas.height*(canvas.height>canvas.width?.6:.76)-GROUND*sc;return {sc,ox:canvas.width/2-S.focusX*sc,oy,dpr,viewW};}
  const toWorld=(e,v)=>{const r=canvas.getBoundingClientRect();const px=(e.clientX-r.left)*v.dpr,py=(e.clientY-r.top)*v.dpr;return {x:(px-v.ox)/v.sc,y:(py-v.oy)/v.sc};};
  function stoneAt(x,y){let best=null,bd=1e9;for(const [id,st] of Object.entries(S.W.stones)){const sh=S.shape[id],cx=slotX(st.slot),cy=GROUND-sh.h*.45;
      const dx=Math.abs(x-cx),dy=Math.abs(y-cy);if(dx<Math.max(40,sh.w*.65)&&dy<sh.h*.6+24){const d=dx+dy*.5;if(d<bd){bd=d;best=id;}}}return best;}
  const nearestFree=x=>{let best=null,bd=DX*.7;for(let i=2;i<=10;i++){if(S.W.slotOf[i]!=null)continue;const d=Math.abs(slotX(i)-x);if(d<bd){bd=d;best=i;}}return best;};
  // ---------- hành động của người chơi ----------
  function say(id,tPress,loud){const W=S.W;if(!W.cfg.voice)return;
    const tSend=S.eng.hoa(W,tPress),a=audio(),st=W.stones[id];
    if(a)sVoice(a,bus.voice(pan(st.slot),loud?.5:.3),a.currentTime-(loud?.05:0),{loud,dur:loud?.55:.5,gain:loud?.32:.22,seed:3+st.slot});
    const got=S.eng.speak(W,id,tSend,{loud});
    S.fx.push({k:'noi',id,t0:S.lastNow,loud,snapped:Math.abs(tSend-tPress)>1e-3});
    S.log.push({ev:'noi',id,t:+tSend.toFixed(3),loud,neo:+(tSend-tPress).toFixed(3)});
    if(!got.length&&opts.subs)cap.show('(sương nuốt lời)',{ms:1600});
  }
  function pickup(id){const st=S.W.stones[id];if(!st||!st.loose||!S.W.cfg.move)return false;S.carry={id,from:st.slot};return true;}
  function drop(slot){if(!S.carry)return;const id=S.carry.id;if(slot!=null&&slot!==S.W.stones[id].slot&&S.eng.move(S.W,id,slot,S.lastNow)){
      S.fx.push({k:'dat',id,t0:S.lastNow});S.log.push({ev:'doi',id,slot,t:+S.lastNow.toFixed(3)});const a=audio();if(a)stoneTap(a,S.W.stones[id]);}
    S.carry=null;}
  function stoneTap(a,st){const o=a.createOscillator(),g=a.createGain();o.frequency.value=st.f0*.5;g.gain.setValueAtTime(.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.12);o.connect(g).connect(bus.voice(pan(st.slot),.2));o.start();o.stop(a.currentTime+.15);}
  // ---------- đầu vào: chuột, cảm ứng (pointer) ----------
  canvas.addEventListener('pointerdown',e=>{if(!started)return;canvas.focus();canvas.setPointerCapture(e.pointerId);const v=view(),w=toWorld(e,v),id=stoneAt(w.x,w.y);
    if(id){S.press={id,t:S.lastNow,cx:e.clientX,cy:e.clientY,shouted:false};S.cursor=S.W.stones[id].slot;}else S.drag={x:e.clientX,f:S.focusX,sc:v.sc/v.dpr};});
  canvas.addEventListener('pointermove',e=>{
    if(S.press&&!S.carry&&!S.press.shouted&&Math.hypot(e.clientX-S.press.cx,e.clientY-S.press.cy)>10&&pickup(S.press.id)){S.press=null;}
    if(S.carry){const v=view(),w=toWorld(e,v);S.carry.x=w.x;S.carry.y=w.y;}
    else if(S.drag){S.focusX=S.drag.f-(e.clientX-S.drag.x)/S.drag.sc;}
    else{const v=view(),w=toWorld(e,v),id=stoneAt(w.x,w.y);canvas.style.cursor=id?(S.W.stones[id].loose&&S.W.cfg.move?'grab':'pointer'):'default';S.hover=id;}});
  const up=e=>{if(S.carry){drop(S.carry.x!=null?nearestFree(S.carry.x):null);}
    else if(S.press&&!S.press.shouted){const held=S.lastNow-S.press.t;say(S.press.id,S.press.t,S.W.cfg.khieu&&held>=L.KHIEU_HOLD);}
    S.press=null;S.drag=null;};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',()=>{S.press=null;S.drag=null;if(S.carry)drop(null);});
  // ---------- bàn phím ----------
  let keyPress=null;
  canvas.tabIndex=0;
  canvas.addEventListener('pointerdown',()=>{S.kbd=false;});
  addEventListener('keydown',e=>{if(/Arrow|Enter|KeyM/.test(e.code))S.kbd=true;if(!started||e.repeat){if(e.code==='Space')e.preventDefault();return;}
    if(e.code==='Space'){S.listen=true;e.preventDefault();ui.onListen&&ui.onListen(true);}
    if(e.code==='ArrowLeft'||e.code==='ArrowRight'){const d=e.code==='ArrowLeft'?-1:1;S.cursor=Math.max(0,Math.min(SLOTS-1,S.cursor+d));
      if(S.carry)S.carry.x=slotX(S.cursor),S.carry.y=GROUND-120;S.focusX=slotX(S.cursor);e.preventDefault();}
    if(e.code==='Enter'||e.code==='NumpadEnter'){const id=S.W.slotOf[S.cursor];if(S.carry){drop(S.cursor);}else if(id)keyPress={id,t:S.lastNow,shouted:false};e.preventDefault();}
    if(e.code==='KeyM'){if(S.carry)drop(S.cursor);else{const id=S.W.slotOf[S.cursor];if(id&&pickup(id)){S.carry.x=slotX(S.cursor);S.carry.y=GROUND-120;}}}
    if(e.code==='Escape'&&S.carry){S.carry=null;}
    if(e.code==='KeyP')ui.togglePho&&ui.togglePho();});
  addEventListener('keyup',e=>{if(e.code==='Space'){S.listen=false;ui.onListen&&ui.onListen(false);}
    if((e.code==='Enter'||e.code==='NumpadEnter')&&keyPress){if(!keyPress.shouted)say(keyPress.id,keyPress.t,S.W.cfg.khieu&&S.lastNow-keyPress.t>=L.KHIEU_HOLD);keyPress=null;}});
  // ---------- sự kiện → hình, tiếng, phụ đề, Vãn Phổ ----------
  const nameOf=id=>opts.tran?'phiến '+(S.W.stones[id]?.slot??'?'):(S.W.stones[id]?.name||id);
  function onceCap(key,txt,o={},n=2){S.first[key]=(S.first[key]||0)+1;if(opts.subs&&(S.first[key]<=n||S.listen))cap.show(txt,o);}
  function handle(evs,acts,now){
    const a=audio();
    for(const e of evs){
      if(e.type==='return'){const r=e.send,st=S.W.stones[e.stone];if(!st)continue;
        S.fx.push({k:r.fid==='coc'?'coc':'bloom',id:e.stone,t0:e.t,fid:r.fid,muted:e.muted});
        if(r.pp&&r.src==='player'&&r.fid==='tron'&&!S.measured[e.stone]){S.measured[e.stone]=Math.round((r.tReturn-r.tSend)*2)/2;
          S.pho.push({t:e.t,txt:nameOf(e.stone)+': '+String(S.measured[e.stone]).replace('.',',')+' nhịp'});ui.onPho&&ui.onPho(S);}
        const dir=pan(st.slot),who=r.src;
        const inHop=r.group>0&&S.W.events.some(x=>x.type==='converge'&&x.gid===r.group);
        if(who==='player'&&!inHop)cap.show(e.muted?'(tiếng về trong sương, gần như không nghe)':r.fid==='mo'?'…tiếng về, mờ':r.fid==='coc'?'cộc':'…tiếng về',{dir,ms:1300});
        else if(who==='giot')onceCap('giot-ret','…tiếng giọt về từ '+nameOf(e.stone).toLowerCase(),{dir,ms:1300});
        else if(who==='chuong')onceCap('chuong','cộc (rất cũ, rất trầm)',{dir,ms:1800},3);
        S.log.push({ev:'ve',id:e.stone,t:+e.t.toFixed(3),fid:r.fid});}
      if(e.type==='converge'){
        const pp=e.pp,c=e.stones.map(id=>slotX(S.W.stones[id]?.slot??0)).reduce((x,y)=>x+y,0)/e.stones.length;
        if(a&&!S.scheduled.has('g'+(e.gid??e.t))){S.scheduled.add('g'+(e.gid??e.t));const tt=at(a,e.t,now),f0=e.kind==='khieu'?131:e.kind==='hon'?175:196;
          resonance(a,bus.voice(pan((c-X0)/DX),1.2,.3),tt,{f0,k:e.k,spread:e.spread,tau:L.TAU,gain:e.kind==='hon'?.18:.3});}
        S.fx.push({k:'hop',t0:e.t,x:c,n:e.k,kind:e.kind,stones:e.stones,pp});
        S.log.push({ev:'hop',k:e.k,kind:e.kind,t:+e.t.toFixed(3),stones:e.stones.join('+'),pp});
        if(pp){S.dust=Math.max(S.dust,.6+e.k*.15);
          if(e.kind==='thinh'||e.kind==='hon'){const firstTime=!S.firstHop;S.firstHop=true;S.silence=e.t+(firstTime?3.2:1.2);if(firstTime)S.log.push({ev:'linhNgo',t:+e.t.toFixed(3)});}
          if(navigator.vibrate&&!CAPTURE)try{navigator.vibrate(e.k>=4?[20,40,30,40,40]:e.k>=3?[14,50,22]:[12]);}catch{}
          const txt=e.kind==='hon'?(e.k>=3?'tiếng ngân đục, rè':'hai tiếng chồng nhau, đục'):e.kind==='khieu'?(e.k>=4?'nhiều tiếng dồn làm một — đá rung':'tiếng cộc dồn làm một'):e.k>=3?'ba tiếng làm một — đá ngân dài':'hai tiếng làm một — đá ngân';
          if(opts.subs)S.capQ.push({t:e.t,txt,o:{ms:2600}});
          S.pho.push({t:e.t,txt:'nhịp '+Math.round(e.t)+' · '+e.stones.map(nameOf).join(', ')+' · '+e.k+' tiếng về cùng lúc'+(e.kind==='thinh'?'':e.kind==='hon'?' (đục)':' (cộc)')});ui.onPho&&ui.onPho(S);}
        else if(e.stones.some(id=>/^K\d/.test(id)))onceCap('tt-hop','cạch… cạch… cạch —— CẠCH · đá tách theo vân',{dir:.6,ms:1800,who:'Thạch Tam'});
      }
      if(e.type==='near'&&e.pp){S.fx.push({k:'near',t0:e.t,stones:e.stones});
        if(a)resonance(a,bus.voice(0,1.2),at(a,e.t,now),{f0:196,k:2,spread:e.spread,tau:L.TAU,gain:.22});
        if(opts.subs)S.capQ.push({t:e.t,txt:'…chập chờn',o:{ms:1500}});}
      if(e.type==='lan'){S.fx.push({k:'lan',t0:e.t,got:e.got.map(g=>g.id),from:e.gid});}
      if(e.type==='tach'){S.fx.push({k:'tach',id:e.stone,piece:e.piece,t0:e.t});if(a&&e.stone!=='KHOI'&&e.stone!=='K1')stoneSplit(a,bus.voice(0,1),at(a,e.t,now),{gain:.5});
        if(e.piece){S.shape[e.piece]={...S.shape[e.stone],w:S.shape[e.stone].w*.8,h:S.shape[e.stone].h*.8};onceCap('tach','đá tách theo vân',{ms:2200},4);S.pho.push({t:e.t,txt:nameOf(e.stone)+' tách làm hai'});}}
      if(e.type==='nut'){S.fx.push({k:'nut',id:e.stone,t0:e.t});if(e.stone!=='KHOI'){onceCap('nut-'+e.stone,'cộc — '+nameOf(e.stone).toLowerCase()+' nứt',{ms:2000},1);S.pho.push({t:e.t,txt:nameOf(e.stone)+' nứt'});}}
      if(e.type==='denTai'){S.fx.push({k:'denTai',t0:e.t,until:e.until});S.pho.push({t:e.t,txt:'nhịp '+Math.round(e.t)+' · nghe thấy cả những tiếng còn nằm trong đá'});}
      if(e.type==='sangSuong'){S.fx.push({k:'suong',t0:e.t,lo:e.lo,hi:e.hi,until:e.until});}
      if(e.type==='giot'){S.fx.push({k:'giot',slot:e.slot,t0:e.t,hit:!!e.stone});}
      if(e.type==='go'&&a)chiselStrike(a,bus.voice(.7,.55),a.currentTime,{heavy:e.stone==='K4',seed:e.stone.charCodeAt(1),gain:.4});
      if(e.type==='go')S.ttPose={a:e.stone==='K4'?'nang':'duc',t:now};
      if(e.type==='noi'&&e.by==='LacNhi'){S.lnPose={a:'thitham',t:now};if(a)sVoice(a,bus.voice(-.8,.3),a.currentTime,{dur:.45,gain:.12,seed:30});onceCap('ln','(thì thầm vào đá)',{dir:-.8,ms:1200,who:'Lạc Nhi'},1);}
    }
    for(const x of acts){if(x.who==='LacNhi')S.lnPose={a:x.act,t:x.t};if(x.who==='ThachTam')S.ttPose={a:x.act,t:x.t};S.log.push({ev:'npc',who:x.who,act:x.act,t:+x.t.toFixed(3)});}
  }
  // lập lịch tiếng về & giọt nước trước LOOKAHEAD trên đồng hồ âm thanh
  function schedule(now){const a=audio();if(!a)return;const W=S.W;
    for(const r of W.sends){if(r.state!=='held'||S.scheduled.has(r.id)||r.tReturn-now>L.LOOKAHEAD+.02)continue;S.scheduled.add(r.id);
      const st=W.stones[r.stone];if(!st)continue;const mute=L.inMist?.(W,st.slot,r.tReturn)?.15:1,tt=at(a,r.tReturn,now);
      if(r.fid==='coc')coc(a,bus.voice(pan(st.slot),1),tt,{gain:(r.old?.5:.35)*mute});
      else echoReturn(a,bus.voice(pan(st.slot),1.1,r.fid==='mo'?.6:.2),tt,{f0:st.f0||440,whisper:r.src!=='giot',gain:(r.fid==='mo'?.16:.3)*mute,seed:r.id});}
    for(const d of W.drips||[]){const k=d.id+':'+d.next.toFixed(2);if(d.next-now<=L.LOOKAHEAD+.02&&!S.dripSched.has(k)){S.dripSched.add(k);sDrip(a,bus.voice(pan(d.slot),.9),at(a,d.next,now),{gain:W.slotOf[d.slot]?.07:.05,seed:d.slot});}}
    if(amb){const g=S.listen?.035:(now<S.silence?.03:.1);amb.wind.master.gain.setTargetAtTime(g,a.currentTime,now<S.silence?.08:.4);}
  }
  // ---------- vẽ ----------
  function draw(now,dt){
    const v=view(),W=S.W;ctx.setTransform(1,0,0,1,0,0);
    const bg=ctx.createLinearGradient(0,0,0,canvas.height);bg.addColorStop(0,'#0d171c');bg.addColorStop(.7,'#132228');bg.addColorStop(1,'#0a1013');ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(v.sc,0,0,v.sc,v.ox,v.oy);
    // vách và cột nắng
    ctx.fillStyle='#16262c';ctx.fillRect(-600,-900,WW+1200,GROUND+900);
    for(let i=0;i<26;i++){const x=(i*173)%WW,y=(i*97)%GROUND;ctx.strokeStyle='rgba(120,150,150,.05)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+30,y+60);ctx.stroke();}
    const sh=ctx.createLinearGradient(520,0,760,GROUND);sh.addColorStop(0,'rgba(220,220,200,.10)');sh.addColorStop(1,'rgba(220,220,200,0)');ctx.fillStyle=sh;ctx.beginPath();ctx.moveTo(560,0);ctx.lineTo(700,0);ctx.lineTo(820,GROUND);ctx.lineTo(560,GROUND);ctx.fill();
    // bụi trong nắng (bừng lên khi hợp)
    S.dust=Math.max(0,S.dust-dt*.25);for(let i=0;i<40;i++){const ph=(i*.137+now*.02*(1+S.dust*3))%1,x=590+((i*53)%200)+Math.sin(now*.5+i)*8,y=GROUND-ph*GROUND*.9;
      ctx.fillStyle=`rgba(240,230,200,${(.15+S.dust*.5)*Math.sin(Math.PI*ph)})`;ctx.fillRect(x,y,2,2);}
    // gờ đá và hốc
    ctx.fillStyle='#0f1a1e';ctx.fillRect(-600,GROUND,WW+1200,WH+600);ctx.fillStyle='#1c2d33';ctx.fillRect(-600,GROUND-4,WW+1200,8);
    for(let i=2;i<=10;i++){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(slotX(i),GROUND+4,34,7,0,0,7);ctx.fill();}
    // giọt nước: nhũ đá + giọt rơi 0,6 s trước khi chạm
    for(const d of W.drips||[]){const x=slotX(d.slot);ctx.fillStyle='#22343a';ctx.beginPath();ctx.moveTo(x-14,-300);ctx.lineTo(x+14,-300);ctx.lineTo(x,150);ctx.fill();
      const tl=d.next-now;if(tl<.6&&tl>0){const y=150+(1-tl/.6)**2*(GROUND-210);ctx.fillStyle='rgba(190,220,225,.8)';ctx.beginPath();ctx.ellipse(x,y,3,5,0,0,7);ctx.fill();}}
    // NPC
    if(!opts.tran){drawLacNhi(now);drawThachTam(now);}
    // đá
    const showIris=opts.iris==='luon'||S.listen||W.denTai>now;
    for(const [id,st] of Object.entries(W.stones)){if(S.carry&&S.carry.id===id)continue;drawStone(id,st,slotX(st.slot),GROUND,now,showIris);}
    if(S.carry){const st=W.stones[S.carry.id],x=S.carry.x??slotX(st.slot),y=Math.min(GROUND,S.carry.y??GROUND-100);
      const f=nearestFree(x);if(f!=null){ctx.strokeStyle='rgba(227,195,135,.6)';ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(slotX(f),GROUND+4,36,8,0,0,7);ctx.stroke();ctx.setLineDash([]);}
      drawStone(S.carry.id,st,x,y+20,now,showIris,true);}
    // sương
    for(const i of W.mist){const clr=(W.mistClear[i]??-1)>now,k=clr?Math.max(0,Math.min(1,(W.mistClear[i]-now)/.8)):0;
      const g=ctx.createRadialGradient(slotX(i),GROUND-90,10,slotX(i),GROUND-90,120);g.addColorStop(0,`rgba(210,220,220,${.5*(1-k)})`);g.addColorStop(1,'rgba(210,220,220,0)');ctx.fillStyle=g;ctx.fillRect(slotX(i)-120,GROUND-240,240,280);}
    drawFx(now);
    // con trỏ bàn phím
    if(S.kbd&&document.activeElement===canvas){ctx.strokeStyle='rgba(165,212,188,.8)';ctx.lineWidth=2;ctx.strokeRect(slotX(S.cursor)-42,GROUND-170,84,190);}
    // vòng giữ (khẽ → khiếu đỏ dần, không có chữ cảnh báo)
    const pr=S.press||keyPress;if(pr&&W.cfg.voice&&W.stones[pr.id]){const st=W.stones[pr.id],held=now-pr.t,k=Math.min(1,held/L.KHIEU_HOLD),red=W.cfg.khieu?Math.max(0,(k-.5)*2):0;
      ctx.strokeStyle=`rgba(${227-37*red|0},${195-115*red|0},${135-75*red|0},.9)`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(slotX(st.slot),GROUND-S.shape[pr.id].h*.5,S.shape[pr.id].w*.75,-Math.PI/2,-Math.PI/2+k*2*Math.PI);ctx.stroke();
      if(W.cfg.khieu&&held>=L.KHIEU_HOLD&&!pr.shouted){pr.shouted=true;say(pr.id,pr.t,true);}}
  }
  function drawStone(id,st,x,ground,now,showIris,lifted){
    const sh=S.shape[id]||(S.shape[id]=shapeFor(id,st,rng(id.length*7))),held=S.eng.held(S.W,id,now),h=sh.h,w=sh.w;
    ctx.save();ctx.translate(x,ground);ctx.rotate(sh.tilt);
    if(lifted){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,0,w*.5,6,0,0,7);ctx.fill();}
    ctx.beginPath();sh.pts.forEach(([px,py],i)=>{const X=px*w,Y=py*h;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.closePath();
    const lit=st.block?.1:0;ctx.fillStyle=`hsl(190,10%,${sh.tone+lit*10}%)`;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.stroke();
    ctx.save();ctx.clip();
    // vân: số đường = D (nửa nhịp: một đường mảnh). Đọc được bằng mắt, đúng L1 "D do mật độ vân quyết định".
    const n=Math.floor(st.D),half=st.D%1>0;ctx.strokeStyle='rgba(225,230,220,.28)';
    for(let i=0;i<n+(half?1:0);i++){const y=-h*.12-(i+.5)*(h*.78/(n+(half?1:0)));ctx.lineWidth=(half&&i===n)?.8:1.6;ctx.beginPath();ctx.moveTo(-w*.6,y+4);ctx.quadraticCurveTo(0,y-5,w*.6,y+3);ctx.stroke();}
    if(st.van){ctx.strokeStyle='rgba(227,195,135,.35)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,-h*.95);ctx.lineTo(w*.06,-h*.5);ctx.lineTo(-w*.04,0);ctx.stroke();}
    if(st.cracked){ctx.strokeStyle='rgba(10,10,10,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-w*.1,-h*.9);ctx.lineTo(w*.08,-h*.6);ctx.lineTo(-w*.05,-h*.35);ctx.lineTo(w*.1,-h*.1);ctx.stroke();}
    // ấm: mỗi tiếng đang nằm trong đá làm đá ấm và đập theo từng nhịp còn lại
    for(const r of held){const p=.5+.5*Math.cos(2*Math.PI*r.remain),col=r.fid==='tron'?'227,195,135':r.fid==='mo'?'170,160,140':'170,85,60';
      const g=ctx.createRadialGradient(0,-h*.45,2,0,-h*.45,w*.8);g.addColorStop(0,`rgba(${col},${.22+.22*p})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(-w,-h*1.2,w*2,h*1.3);}
    ctx.restore();ctx.restore();
    // mống mắt: vòng co lại cùng tốc độ ở mọi phiến → vòng bằng nhau = sẽ về cùng lúc
    if(showIris)for(const r of held){if(r.remain<0)continue;const R=w*.45+r.remain*15,col=r.fid==='tron'?'227,195,135':r.fid==='mo'?'170,160,140':'190,90,65';
      ctx.strokeStyle=`rgba(${col},${r.src==='player'?.75:.4})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(x,ground-h*.45,R,R*.42,0,0,7);ctx.stroke();}
    // Đèn tai: đọc được lớp tiếng đang nằm trong đá
    if(S.W.denTai>now&&held.length){ctx.font='italic 15px "Noto Serif",Georgia,serif';ctx.textAlign='center';ctx.fillStyle='rgba(245,241,230,.9)';
      held.slice(0,2).forEach((r,i)=>{const rec=S.W.sends.find(s=>s.id===r.id),line=rec&&rec.line?' «'+rec.line+'»':'';ctx.fillText((NAMES[(r.src||'').split('+')[0]]||'tiếng chuyền')+line,x,ground-h-18-i*18);});}
    if(S.measured[id]&&S.listen){ctx.font='13px system-ui';ctx.textAlign='center';ctx.fillStyle='rgba(165,212,188,.85)';ctx.fillText(String(S.measured[id]).replace('.',','),x,ground+26);}
  }
  function drawFx(now){
    S.fx=S.fx.filter(f=>{const age=now-f.t0;if(age<-.01)return true;const W=S.W;
      if(f.k==='bloom'||f.k==='coc'){if(age>1.4)return false;const st=W.stones[f.id];if(!st)return false;const sh=S.shape[f.id],k=Math.min(1,age/.45),fade=(1-Math.max(0,(age-.45)/.95))*(f.muted?.25:1);
        ctx.strokeStyle=f.k==='coc'?`rgba(160,75,55,${.75*fade})`:f.fid==='mo'?`rgba(170,160,140,${.5*fade})`:`rgba(230,208,160,${.65*fade})`;ctx.lineWidth=f.k==='coc'?3:1.6;
        ctx.beginPath();ctx.ellipse(slotX(st.slot),GROUND-sh.h*.45,sh.w*.35+k*60,(sh.w*.35+k*60)*.42,0,0,7);ctx.stroke();return true;}
      if(f.k==='giot'){if(age>.8)return false;const x=slotX(f.slot);ctx.strokeStyle=`rgba(190,220,225,${.6*(1-age/.8)})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,f.hit?GROUND-S.shape[W.slotOf[f.slot]]?.h*.95||GROUND:GROUND,6+age*30,(6+age*30)*.3,0,0,7);ctx.stroke();return true;}
      if(f.k==='noi'){if(age>.7)return false;const st=W.stones[f.id];if(!st)return false;ctx.strokeStyle=f.loud?`rgba(190,80,60,${.8*(1-age/.7)})`:`rgba(165,212,188,${.7*(1-age/.7)})`;ctx.lineWidth=f.loud?3:1.5;
        ctx.beginPath();ctx.arc(slotX(st.slot),GROUND-S.shape[f.id].h*.5,S.shape[f.id].w*.5+(f.loud?age*160:age*20),0,7);ctx.stroke();
        if(f.snapped&&age<.4){ctx.fillStyle=`rgba(165,212,188,${.8*(1-age/.4)})`;ctx.beginPath();ctx.arc(slotX(st.slot),GROUND-S.shape[f.id].h-14,3,0,7);ctx.fill();}return true;}
      if(f.k==='near'){if(age>2)return false;const fl=.5+.5*Math.sin(age*2*Math.PI*6);
        for(const id of f.stones){const st=W.stones[id];if(!st)continue;ctx.strokeStyle=`rgba(227,205,160,${.45*fl*(1-age/2)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(slotX(st.slot),GROUND-S.shape[id].h*.45,40+age*20,(40+age*20)*.42,0,0,7);ctx.stroke();}return true;}
      if(f.k==='hop'){const life=f.kind==='hon'?2:3+f.n;if(age>life)return false;const open=Math.min(1,age/.6)*(1-Math.max(0,(age-life+1.2)/1.2)),cy=GROUND-70;
        if(!REDUCED&&f.pp&&age<.25&&f.n>=3){/* rung nhẹ cả cảnh */ctx.translate((Math.random()-.5)*2*(f.n-2),0);}
        const R=(f.pp?90:50)+f.n*(f.pp?45:20),col=f.kind==='hon'?'190,180,160':f.kind==='khieu'?'220,150,110':'240,228,195',a=(f.kind==='hon'?.14:.32)*(f.pp?1:.45);
        const g=ctx.createRadialGradient(f.x,cy,R*.1,f.x,cy,R*1.3);g.addColorStop(0,`rgba(${col},${a*open})`);g.addColorStop(1,`rgba(${col},0)`);
        ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,cy,R*1.3,R*.8,0,0,7);ctx.fill();ctx.restore();
        if(f.kind!=='hon'&&f.pp)for(let i=0;i<10+f.n*2;i++){const ph=(age*.25+i/(10+f.n*2))%1,xx=f.x+(i-6)*R*.1+Math.sin(age+i)*5,yy=cy-ph*R*1.5;
          ctx.strokeStyle=`rgba(232,212,160,${.5*open*(1-ph)*Math.sin(Math.PI*ph)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+4,yy-14,xx-2,yy-28);ctx.stroke();}
        // đá thành viên ấm lại rồi nguội dần
        for(const id of f.stones){const st=W.stones[id];if(!st)continue;const sh=S.shape[id],k=Math.max(0,1-age/4.5);const g2=ctx.createRadialGradient(slotX(st.slot),GROUND-sh.h*.45,2,slotX(st.slot),GROUND-sh.h*.45,sh.w);
          g2.addColorStop(0,`rgba(${col},${.35*k})`);g2.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g2;ctx.fillRect(slotX(st.slot)-sh.w,GROUND-sh.h*1.3,sh.w*2,sh.h*1.4);}
        return true;}
      if(f.k==='lan'){if(age>.9)return false;for(const id of f.got){const st=W.stones[id];if(!st)continue;ctx.strokeStyle=`rgba(227,195,135,${.6*(1-age/.9)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(slotX(st.slot),GROUND+2,20+age*40,(20+age*40)*.25,0,0,7);ctx.stroke();}return true;}
      if(f.k==='tach'){if(age>2.5)return false;const st=W.stones[f.id];if(!st)return false;const x=slotX(st.slot),sh=S.shape[f.id];
        ctx.strokeStyle=`rgba(227,195,135,${1-age/2.5})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,GROUND-sh.h);ctx.lineTo(x+4,GROUND-sh.h*.5);ctx.lineTo(x-3,GROUND);ctx.stroke();
        for(let i=0;i<12;i++){ctx.fillStyle=`rgba(200,200,190,${.7*(1-age/2.5)})`;ctx.fillRect(x+(i-6)*6+age*(i-6)*8,GROUND-sh.h*.5+age*age*60*(.5+i%3*.3),3,3);}return true;}
      if(f.k==='nut'){return age<2;}
      if(f.k==='denTai'){if(now>f.until)return false;const k=Math.min(1,age/.6)*Math.min(1,(f.until-now)/.8);ctx.save();ctx.setTransform(1,0,0,1,0,0);
        const g=ctx.createRadialGradient(canvas.width/2,canvas.height*.55,canvas.width*.2,canvas.width/2,canvas.height*.55,canvas.width*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.45*k})`);ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();return true;}
      if(f.k==='suong'||f.k==='dat')return age<3;
      return age<5;});
  }
  // nhân vật: hình khối tạm (GP01/GR02 giữ phần mỹ thuật). Chỉ diễn tư thế để thử phản ứng tự nhiên.
  function drawLacNhi(now){const x=slotX(0)-70,y=GROUND,p=S.lnPose,age=now-p.t;let lean=0,turn=0,bob=0;
    if(p.a==='thitham'&&age<1.2)lean=.25;if(p.a==='quayNhin'&&age<6)turn=1;if(p.a==='nghieng'&&age<3)turn=.6;if(p.a==='cuoi'&&age<1.6)bob=Math.abs(Math.sin(age*12))*5*(1-age/1.6);
    if(p.a==='nhanMat'&&age<2)lean=-.15;if(p.a==='giatMinh'&&age<.6)bob=-6*(1-age/.6);
    ctx.save();ctx.translate(x,y-bob);ctx.fillStyle='#2a3a40';ctx.beginPath();ctx.ellipse(0,-30,26,32,0,0,7);ctx.fill();
    ctx.rotate(lean);ctx.fillStyle='#3b4f55';ctx.beginPath();ctx.ellipse(0,-78,17,26,0,0,7);ctx.fill();
    ctx.fillStyle='#4a5f63';ctx.beginPath();ctx.arc(4+turn*8,-112,13,0,7);ctx.fill();ctx.fillStyle='#22302f';ctx.beginPath();ctx.arc(-6+turn*4,-118,9,0,7);ctx.fill();
    ctx.restore();}
  function drawThachTam(now){const x=slotX(15)+80,y=GROUND,p=S.ttPose,age=now-p.t;let arm=0,turn=0;
    if((p.a==='duc'||p.a==='nang')&&age<.3)arm=1-age/.3;if(p.a==='dungTay'&&age<4){arm=-.6;turn=1;}if(p.a==='liec'&&age<1.5)turn=.7;
    ctx.save();ctx.translate(x,y);ctx.fillStyle='#3a3530';ctx.fillRect(-22,-150,44,110);ctx.fillRect(-20,-40,14,40);ctx.fillRect(6,-40,14,40);
    ctx.fillStyle='#5a4c40';ctx.beginPath();ctx.arc(-turn*8,-168,17,0,7);ctx.fill();
    ctx.strokeStyle='#6a5a48';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-16,-138);ctx.lineTo(-58+arm*10,-120+arm*26-(turn?20:0));ctx.stroke();ctx.restore();}
  // ---------- vòng lặp ----------
  const clock=loop((t,dt)=>{
    if(!started){draw(0,dt);return;}
    const now=nowOf(t);const r=S.eng.tick(S.W,now);S.lastNow=now;handle(r.evs,r.acts,now);
    S.capQ=S.capQ.filter(c=>{if(c.t>now)return true;cap.show(c.txt,c.o);return false;});schedule(now);draw(now,dt);ui.onFrame&&ui.onFrame(S,now);});
  if(gateEl&&!CAPTURE)gateEl.addEventListener('pointerdown',async()=>{await gate.unlock();reset();started=true;gateEl.remove();canvas.focus();},{once:true});
  else if(gateEl)gateEl.remove();
  reset();
  const api={S,opts,reset,exportLog:()=>JSON.stringify({pa:opts.pa,opts,log:S.log,pho:S.pho},null,1),setOpt(k,v){opts[k]=v;if(k==='pa'||k==='mist'||k==='hoa')reset();if(k==='lat'&&out)out.delayTime.value=v;if(k==='muted'&&v&&amb){amb.wind.stop();amb.room.stop();amb=null;bus=null;}},
    say:(id,t,loud)=>say(id,t??S.lastNow,loud),move:(id,slot)=>{S.carry={id};drop(slot);},listen:v=>{S.listen=v;},clock,
    // dùng cho công cụ kiểm chứng: vị trí màn hình (px CSS) của một phiến
    screenOf:id=>{const v=view(),st=S.W.stones[id],sh=S.shape[id],r=canvas.getBoundingClientRect();return {x:r.left+(slotX(st.slot)*v.sc+v.ox)/v.dpr,y:r.top+((GROUND-sh.h*.45)*v.sc+v.oy)/v.dpr};},
    screenOfSlot:i=>{const v=view(),r=canvas.getBoundingClientRect();return {x:r.left+(slotX(i)*v.sc+v.ox)/v.dpr,y:r.top+((GROUND-30)*v.sc+v.oy)/v.dpr};}};
  window.LAB={at:clock.at,step:clock.step,api};
  return api;
}
