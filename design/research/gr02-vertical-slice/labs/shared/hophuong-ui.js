// Lớp tương tác + phản hồi của Hợp Hưởng. Logic thuần ở hophuong.js; ở đây: đầu vào, âm thanh, hình ảnh.
// Ba phương thức điều khiển (C1 giữ-để-nói, C2 chạm-để-gõ, C3 nhịp-thở-dẫn) × ba mức phản hồi hình (F1 luôn hiện mống mắt, F2 chỉ khi Nghe, F3 không mống mắt).
import {createField,send,update,grow,LOOKAHEAD,TAU,NHIP} from './hophuong.js';
import {makeBus,voice,echoReturn,resonance,stoneSplit,coc,stoneStrike,startWind,startRoomTone} from './sound.js';

export const KHIEU_HOLD=1.2;
export function createHH({stones,positions,getAudio,captions,opts={}}){
  const H={opts:{control:'C1',feedback:'F1',muted:false,lat:0,jitter:0,assist:false,...opts},
    field:null,glow:{},scheduled:new Set(),press:null,listen:false,fx:[],measured:{},hover:null,bus:null,amb:null,clock0:0,lastNow:0,log:[]};
  H.reset=()=>{H.field=createField(stones,{tau:H.opts.assist?TAU.dauNhip:TAU.chuan,maxK:3});H.scheduled.clear();H.fx=[];};
  H.reset();
  // Đồng hồ: ưu tiên đồng hồ âm thanh; khi tắt tiếng / capture thì dùng đồng hồ khung hình.
  H.now=t=>{const a=getAudio();return (a&&!H.opts.muted)?a.currentTime:t;};
  function audio(){const a=getAudio();if(!a||H.opts.muted)return null;
    if(!H.bus){H.out=a.createDelay(1);H.out.delayTime.value=H.opts.lat;H.out.connect(a.destination);H.bus=makeBus(a,H.out,{rt:1.1,wet:.3});
      H.amb={wind:startWind(a,H.bus.voice(0,.4),{gain:.12}),room:startRoomTone(a,H.bus.voice(0,0),{gain:.05})};}
    return a;}
  const pan=id=>Math.max(-1,Math.min(1,(positions[id].x-positions.center)/positions.span));
  H.begin=(id,t)=>{const a=audio(),now=H.now(t);
    if(H.opts.control==='C2'){H.commit(id,now,false,t);return;}
    H.press={id,t0:now,ft0:t};
    if(a)H.press.v=voice(a,H.bus.voice(pan(id),.3),a.currentTime,{dur:.55,gain:.3});};
  H.end=(t)=>{if(!H.press)return;const now=H.now(t),held=now-H.press.t0,loud=held>=KHIEU_HOLD;
    if(loud){const a=audio();if(a)voice(a,H.bus.voice(pan(H.press.id),.4),a.currentTime-.05,{loud:true,dur:.5,gain:.3});}
    H.commit(H.press.id,H.press.t0,loud,H.press.ft0);H.press=null;};
  H.commit=(id,tAudio,loud,tFrame)=>{
    const j=H.opts.jitter?(Math.random()*2-1)*H.opts.jitter:0;
    const q=H.opts.control==='C3'?.5*NHIP:0;
    const r=send(H.field,id,tAudio+j,{loud,quantize:q});r.by='player';
    H.log.push({ev:'send',id,t:+r.tSend.toFixed(3),loud});
    if(H.opts.control==='C2'){const a=audio();if(a)stoneStrike(a,H.bus.voice(pan(id),.6),a.currentTime,{f0:positions[id].f0||440,gain:.25,seed:r.id});}
    return r;};
  // mỗi khung: lập lịch âm thanh cho tiếng sắp về, xử lý sự kiện, tạo hiệu ứng hình
  H.tick=(t,dt)=>{
    const now=H.now(t);H.lastNow=now;const a=audio();
    for(const r of H.field.sends){
      if(r.state==='held'&&!H.scheduled.has(r.id)&&r.tReturn-now<=LOOKAHEAD){H.scheduled.add(r.id);
        if(a){const at=a.currentTime+Math.max(0,r.tReturn-now);
          if(r.loud)coc(a,H.bus.voice(pan(r.stone),1),at,{gain:.4});
          else echoReturn(a,H.bus.voice(pan(r.stone),1.1,.2),at,{f0:positions[r.stone].f0||440,whisper:H.opts.control!=='C2',gain:.32,seed:r.id});}}
    }
    for(const ev of update(H.field,now)){
      if(ev.type==='return'){const r=ev.send;H.fx.push({kind:r.loud?'coc':'bloom',id:r.stone,t0:now});
        // đo độ trễ: lần đầu nghe trọn một tiếng về từ phiến chưa đo
        if(r.by==='player'&&!H.measured[r.stone]&&!r.loud){H.measured[r.stone]=Math.round((r.tReturn-r.tSend)/NHIP*2)/2;H.onMeasure&&H.onMeasure(r.stone,H.measured[r.stone]);}
        if(r.by==='player'||H.listen)captions&&captions.show(r.loud?'cộc':'…tiếng về',{dir:pan(r.stone),ms:1400});
        H.log.push({ev:'return',id:r.stone,t:+now.toFixed(3)});}
      if(ev.type==='converge'){
        const at=a?a.currentTime+Math.max(0,ev.t-now):0;
        if(a){if(ev.kind==='khieu'&&ev.cluster==='K')stoneSplit(a,H.bus.voice(0,1),at);resonance(a,H.bus.voice(0,1.2,.3),at,{f0:ev.cluster==='K'?131:196,k:ev.k,spread:ev.spread,tau:H.field.tau});}
        H.fx.push({kind:'converge',cluster:ev.cluster,k:ev.k,t0:ev.t,spread:ev.spread,members:ev.members,kindC:ev.kind});
        const grew=grow(H.field,ev);
        const txt=ev.cluster==='K'?'bốn nhát về cùng lúc — đá tách theo vân':ev.k>=3?'ba tiếng về cùng một lúc — đá ngân':'hai tiếng chồng lên nhau — đá ngân khẽ';
        const mine=ev.members.some(id=>H.field.sends.find(s=>s.id===id)?.by==='player');
        if(mine||(ev.cluster==='K'&&(H.kCaps=(H.kCaps||0)+1)<=2)||H.listen)captions&&setTimeout(()=>captions.show(txt,{ms:2600}),Math.max(0,(ev.t-now)*1000));
        if(mine)ev.members.forEach(id=>{const st=H.field.sends.find(s=>s.id===id)?.stone;if(st)H.glow[st]=1;});
        H.log.push({ev:'converge',k:ev.k,spread:+ev.spread.toFixed(3),kind:ev.kind,grew});H.onConverge&&H.onConverge(ev);}
      if(ev.type==='near'){
        const at=a?a.currentTime+Math.max(0,ev.t-now):0;
        if(a)resonance(a,H.bus.voice(0,1.2),at,{f0:196,k:2,spread:ev.spread,tau:H.field.tau,gain:.3});
        H.fx.push({kind:'near',t0:ev.t,members:ev.members,spread:ev.spread});
        captions&&setTimeout(()=>captions.show('…chập chờn',{ms:1600}),Math.max(0,(ev.t-now)*1000));
        H.log.push({ev:'near',spread:+ev.spread.toFixed(3)});}
    }
    // Nghe: hạ gió, nâng tiếng về
    if(H.amb&&a){const g=H.listen?.04:.12;H.amb.wind.master.gain.setTargetAtTime(g,a.currentTime,.25);}
  };
  // ---- vẽ: gọi trong toạ độ thế giới (p=1) ----
  H.draw=(ctx,t)=>{
    const now=H.lastNow,showIris=H.opts.feedback==='F1'||(H.opts.feedback==='F2'&&H.listen);
    // mống mắt: vòng co lại cùng tốc độ cho mọi phiến → vòng bằng nhau = sẽ về cùng lúc
    for(const r of H.field.sends){if(r.state!=='held')continue;const p=positions[r.stone],rem=r.tReturn-now;
      const pulse=.5+.5*Math.cos(2*Math.PI*(rem/NHIP)); // nhịp thở theo từng nhịp còn lại
      const cx=p.x,cy=p.y-p.h*.55;
      ctx.save();
      const npcA=r.by==='player'?1:.5;
      if(showIris){ctx.globalAlpha=npcA;ctx.strokeStyle=r.loud?`rgba(190,80,60,${.4+.3*pulse})`:`rgba(227,195,135,${.35+.35*pulse})`;ctx.lineWidth=1.4+pulse;
        ctx.beginPath();ctx.ellipse(cx,cy,p.w*.35+rem*16,(p.w*.35+rem*16)*.42,0,0,7);ctx.stroke();ctx.globalAlpha=1;}
      const g=ctx.createRadialGradient(cx,cy,1,cx,cy,p.w*.7);g.addColorStop(0,`rgba(200,162,74,${.18+.22*pulse})`);g.addColorStop(1,'rgba(200,162,74,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,p.w*.7,p.h*.55,0,0,7);ctx.fill();ctx.restore();}
    // đang giữ: vòng nói (khẽ → vàng, sắp thành khiếu → đỏ dần), không có chữ cảnh báo
    if(H.press){const p=positions[H.press.id],held=now-H.press.t0,k=Math.min(1,held/KHIEU_HOLD),red=Math.max(0,(k-.5)*2);
      ctx.strokeStyle=`rgba(${227-37*red|0},${195-115*red|0},${135-75*red|0},.85)`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y-p.h*.55,p.w*.6,-Math.PI/2,-Math.PI/2+k*2*Math.PI);ctx.stroke();}
    H.fx=H.fx.filter(f=>{const age=now-f.t0;if(age<-.01)return true;
      if(f.kind==='bloom'||f.kind==='coc'){if(age>1.4)return false;const p=positions[f.id],k=Math.min(1,age/.45),fade=1-Math.max(0,(age-.45)/.95);
        ctx.strokeStyle=f.kind==='coc'?`rgba(150,70,55,${.7*fade})`:`rgba(227,205,160,${.6*fade})`;ctx.lineWidth=f.kind==='coc'?3:1.5;
        ctx.beginPath();ctx.ellipse(p.x,p.y-p.h*.55,p.w*.3+k*70,(p.w*.3+k*70)*.42,0,0,7);ctx.stroke();return true;}
      if(f.kind==='near'){if(age>2)return false;const fl=.5+.5*Math.sin(age*2*Math.PI*6);
        f.members.forEach(id=>{const r=H.field.sends.find(s=>s.id===id),p=positions[r.stone];ctx.strokeStyle=`rgba(227,205,160,${.45*fl*(1-age/2)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y-p.h*.55,p.w*.5+age*30,(p.w*.5+age*30)*.42,0,0,7);ctx.stroke();});return true;}
      if(f.kind==='converge'){const life=4+f.k;if(age>life)return false;
        const pts=f.members.map(id=>{const r=H.field.sends.find(s=>s.id===id);return positions[r.stone];});
        const cx=pts.reduce((a,p)=>a+p.x,0)/pts.length,cy=pts.reduce((a,p)=>a+p.y-p.h*.5,0)/pts.length;
        const open=Math.min(1,age/.8)*(1-Math.max(0,(age-life+1.2)/1.2));
        if(f.cluster==='K'){ // đá tách: một đường vân sáng + bụi, không vòng tròn (tránh rối)
          ctx.strokeStyle=`rgba(227,195,135,${open})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-85,cy-26);for(let x=-85;x<=85;x+=8)ctx.lineTo(cx+x,cy-26+Math.sin(x*.4)*2);ctx.stroke();return true;}
        // sương mở: vùng sáng mềm, rồi những sợi khí mảnh bốc lên (Hưởng khí được nhìn thấy)
        const R=110+f.k*55;const g=ctx.createRadialGradient(cx,cy,R*.15,cx,cy,R*1.3);
        g.addColorStop(0,`rgba(240,230,200,${.34*open})`);g.addColorStop(.6,`rgba(240,230,200,${.12*open})`);g.addColorStop(1,'rgba(240,230,200,0)');
        ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,R*1.3,R*.75,0,0,7);ctx.fill();ctx.restore();
        for(let i=0;i<14;i++){const ph=(age*.22+i/14)%1,xx=cx+(i-6.5)*R*.11+Math.sin(age*1.3+i)*6,yy=cy-ph*R*1.6;
          ctx.strokeStyle=`rgba(232,212,160,${.5*open*(1-ph)*Math.sin(Math.PI*ph)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+4,yy-14,xx-2,yy-30);ctx.stroke();}
        for(let i=0;i<2;i++){const ph=((age*.3+i/2)%1);ctx.strokeStyle=`rgba(227,195,135,${.4*(1-ph)*open})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(cx,cy+10,R*ph*1.1+10,(R*ph*1.1+10)*.3,0,0,7);ctx.stroke();}
        return true;}
      return true;});
  };
  H.pick=(wx,wy)=>{for(const [id,p] of Object.entries(positions)){if(typeof p!=='object'||!stones.find(s=>s.id===id))continue;if(Math.abs(wx-p.x)<Math.max(26,p.w*.7)&&wy>p.y-p.h-20&&wy<p.y+16)return id;}return null;};
  H.stopAmbience=()=>{if(H.amb){H.amb.wind.stop();H.amb.room.stop();}};
  return H;
}
