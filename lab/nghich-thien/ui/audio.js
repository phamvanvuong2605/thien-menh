// Âm thanh Kính Đầm, tổng hợp hoàn toàn lúc chạy. Không có nhạc. Nhạc cụ chính là sự im lặng.
// Hình tới trước, tiếng tới sau: mọi tiếng của Cô Ảnh trễ theo khoảng cách, và núi trả lại một tiếng vọng.
import {SPOTS,inWater} from '../game/lake.js';
import {heroDistance,stateOf} from '../game/world.js';
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export function createAudio(offline=null){
  let C=null,out,muffle,dry,wet,echo,bed={},white,brown,volume=.8,insects=1,nextChirp=0,nextFrog=3,nextCrackle=0,nextBeat=0,step=0,last=null,hushed=0,downAt=-9,ready=false;
  const played=[];
  const noise=(sec,kind)=>{const b=C.createBuffer(1,C.sampleRate*sec,C.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){const r=Math.random()*2-1;if(kind==='brown'){v=(v+.02*r)/1.02;d[i]=v*3.2;}else d[i]=r;}
    const n=C.sampleRate*.05|0;for(let i=0;i<n;i++){const k=i/n;d[i]=d[i]*k+d[d.length-n+i]*(1-k);}return b;};
  function valley(){ // vang của lòng chảo núi
    const len=C.sampleRate*3.4|0,b=C.createBuffer(2,len,C.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;for(let i=0;i<len;i++){const t=i/C.sampleRate,k=.10+.55*Math.exp(-t*2.4);lp+=((Math.random()*2-1)-lp)*k;d[i]=t<.035?0:lp*Math.exp(-t*2.1)*(1-Math.exp(-(t-.035)*40));}}
    return b;
  }
  const loop=(buffer,type,freq,q,gain,to)=>{const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=buffer;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.value=gain;s.connect(f).connect(g).connect(to);s.start(0,Math.random()*2);return {f,g};};
  function start(){
    if(C){C.resume();return;}
    if(offline)C=offline;else{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;C=new A();}
    out=C.createGain();out.gain.value=volume;const lim=C.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.22;
    muffle=C.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=18000;const soft=C.createWaveShaper(),curve=new Float32Array(1025);for(let i=0;i<1025;i++){const x=(i-512)/512*1.6;curve[i]=Math.tanh(x*1.05)*.93;}soft.curve=curve;const pre=C.createGain();pre.gain.value=.58;muffle.connect(lim).connect(pre).connect(soft).connect(out).connect(C.destination);
    dry=C.createGain();dry.connect(muffle);const rv=C.createConvolver();rv.buffer=valley();wet=C.createGain();wet.gain.value=.55;wet.connect(rv).connect(muffle);
    echo=C.createDelay(3);echo.delayTime.value=1.15;const ef=C.createBiquadFilter();ef.type='lowpass';ef.frequency.value=520;const eg=C.createGain();eg.gain.value=.34;echo.connect(ef).connect(eg);eg.connect(muffle);eg.connect(wet);
    white=noise(3,'white');brown=noise(5,'brown');
    bed.all=C.createGain();bed.all.gain.value=0;bed.all.connect(muffle);bed.all.gain.linearRampToValueAtTime(1,C.currentTime+4);
    bed.fall=loop(brown,'bandpass',420,.5,.16,bed.all);bed.air=loop(brown,'lowpass',210,.3,.10,bed.all);bed.lap=loop(white,'bandpass',900,1.4,.006,bed.all);bed.fire=loop(brown,'lowpass',340,.4,0,muffle);
    bed.press=loop(brown,'lowpass',72,.9,0,muffle);ready=true;
  }
  const bus=(gain,pan,rev,far)=>{const g=C.createGain(),p=C.createStereoPanner();g.gain.value=gain;p.pan.value=clamp(pan,-.85,.85);g.connect(p);p.connect(dry);const s=C.createGain();s.gain.value=rev;p.connect(s).connect(wet);if(far){const e=C.createGain();e.gain.value=far;p.connect(e).connect(echo);}return g;};
  const tone=(to,at,f0,f1,dur,gain,type='sine',atk=.004)=>{const o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f0,at);o.frequency.exponentialRampToValueAtTime(Math.max(8,f1),at+dur);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(gain,at+atk);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g).connect(to);o.start(at);o.stop(at+dur+.03);};
  const hiss=(to,at,type,f0,f1,q,dur,gain,atk=.004,buf=white)=>{const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=buf;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+dur);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(gain,at+atk);g.gain.exponentialRampToValueAtTime(.0001,at+dur);s.connect(f).connect(g).connect(to);s.start(at,Math.random()*2);s.stop(at+dur+.03);};
  const pan=(w,x)=>clamp((x-w.hero.x*.5)/800,-1,1),delay=(w,x,z)=>Math.min(.34,Math.hypot(x-w.hero.x,z-w.hero.z)*.00036);
  const note=id=>{played.push({id,at:performance.now()});if(played.length>200)played.shift();};

  function event(w,e){
    if(!ready||!offline&&C.state!=='running')return;const x=e.x??0,z=e.z??0,t=C.currentTime+delay(w,x,z)+.004,P=pan(w,x),near=clamp(1.15-Math.hypot(x-w.hero.x,z-w.hero.z)/1200,.25,1);
    if(['contact','deflect','reflected','hurt','felled','planted','slip','vast','hush','gaze','tube','cone','strike'].includes(e.type))note(e.type);
    switch(e.type){
    case 'reflected':{if(e.kind==='sweep'||e.kind==='flick'){hiss(bus(.10*near,P,.5),t,'bandpass',240,620,1.2,.4,1,.18);break;}
      tone(bus(.16*near,P,.9),t,410,196,.20,1);break;} // bóng chạm nước: một giọt ngược, rất khẽ
    case 'contact':{
      if(e.kind==='sweep'||e.kind==='flick'){const k=e.kind==='sweep'?1:.7,b=bus(.85*k*near,P,.5,.5);hiss(b,t-.0,'bandpass',900,140,.8,.62*k+.1,1.3,.05,brown);hiss(b,t,'bandpass',1500,300,.7,.36,.16,.04);tone(b,t,72,34,.5,.55);break;}
      const k=e.kind==='fish'?.42:1,b=bus(near*k,P,.45,k*.8);tone(b,t,128,36,.42,1.0);tone(b,t,1900,500,.03,.30,'triangle',.001);hiss(b,t,'bandpass',2100,420,.7,.34,.52);hiss(b,t+.07,'highpass',2600,1500,.5,.55,.07,.05);
      if(e.kind==='line')hiss(bus(.5,P,.5,.3),t,'bandpass',500,1900,.9,.5,.8,.1);break;}
    case 'deflect':{const b=bus(.55,P*.4,1.1,.55);const v=.94+Math.random()*.10;for(const [f,g,d] of [[617,.34,1.25],[1702,.18,.8],[3340,.08,.45],[5480,.04,.25]])tone(b,t,f*v,f*v*.996,d,g,'sine',.001);hiss(b,t,'highpass',3800,2600,.6,.05,.42,.001);tone(b,t,150,52,.22,.7);break;}
    case 'block':{const b=bus(.6,P*.4,.6,.2);for(const [f,g,d] of [[290,.4,.4],[771,.2,.26],[1390,.1,.16]])tone(b,t,f,f*.96,d,g,'triangle',.001);hiss(b,t,'bandpass',1300,400,.8,.2,.5);tone(b,t,96,38,.36,.9);break;}
    case 'swordFails':hiss(bus(.4,0,.5),t,'bandpass',3200,900,2,.22,.6);tone(bus(.3,0,.8),t,940,610,.5,.5,'triangle',.001);break;
    case 'hurt':{const b=bus(.9,0,.25);tone(b,t,84,30,.4,1.1);hiss(b,t,'lowpass',700,160,.6,.22,.8,.003,brown);dip(700,.05,1.1);break;}
    case 'flung':hiss(bus(.7,0,.4),t,'lowpass',900,140,.6,.45,1.2,.02,brown);tone(bus(.6,0,.3),t,70,30,.4,.8);dip(1500,.05,.8);break;
    case 'felled':{const b=bus(1,0,.5,.4);tone(b,t,70,22,1.1,1.2);hiss(b,t+.12,'lowpass',500,110,.6,.9,1.4,.05,brown);dip(230,.10,2.5);downAt=C.currentTime;break;}
    case 'wake':muffle.frequency.cancelScheduledValues(C.currentTime);muffle.frequency.setTargetAtTime(18000,C.currentTime+.3,.9);break;
    case 'swing':hiss(bus(.20,0,.2),t,'bandpass',700+e.index*160,2300,1.6,.17,.8,.05);break;
    case 'dash':hiss(bus(.22,0,.2),t,'bandpass',420,1300,1,.24,.9,.05);if(inWater(w.hero.x,w.hero.z))splash(.35*stateOf(w).ripple+.08,t+.05);break;
    case 'strike':{const b=bus(e.open?.55:.28,P,.3);hiss(b,t,'bandpass',e.open?760:420,240,1,.16,1,.003);tone(b,t,e.open?160:110,60,.16,.6);break;}
    case 'cut':hiss(bus(.26,P,.8),t,'bandpass',380,1500,3,.5,.7,.03);break;
    case 'escaped':tone(bus(.12,P,1),t,196,98,1.6,.8,'sine',.2);break;
    case 'breathless':case 'kneel':hiss(bus(.24,0,.1),t,'bandpass',620,380,1.4,.42,.8,.12);break;
    case 'gaze':insects=0;tone(bus(.42,0,.6,.5),C.currentTime+.05,48,39,2.6,1,'sine',.5);break;
    case 'hush':hushed=C.currentTime;bed.all.gain.cancelScheduledValues(C.currentTime);bed.all.gain.setTargetAtTime(.012,C.currentTime,.16);break;
    case 'hushBroken':case 'hushKept':hushed=0;bed.all.gain.cancelScheduledValues(C.currentTime);bed.all.gain.setTargetAtTime(1,C.currentTime+.1,e.type==='hushKept'?1.6:.3);break;
    case 'slip':{const b=bus(.8,0,.4,.3);hiss(b,t,'lowpass',90,420,.7,3.0,1.6,1.2,brown);tone(b,t,31,46,3,.6,'sine',1);break;}
    case 'planted':{const b=bus(1,0,.7,1);tone(b,t,92,21,2.6,1.5);tone(b,t,46,26,3.4,.9,'sine',.01);hiss(b,t,'bandpass',1500,180,.6,.9,.9);bed.all.gain.cancelScheduledValues(C.currentTime);bed.all.gain.setTargetAtTime(0,C.currentTime+.02,.10);insects=0;break;}
    case 'vast':{const b=bus(.6,0,.6,0);hiss(b,t,'lowpass',60,150,.8,7,2.2,3.2,brown);tone(b,t,29,33,7,.5,'sine',3);break;}
    case 'sceneEnd':case 'wakeBed':bed.all.gain.cancelScheduledValues(C.currentTime);bed.all.gain.setTargetAtTime(1,C.currentTime,2.8);break;
    case 'stood':bed.all.gain.setTargetAtTime(.35,C.currentTime,1.5);break;
    case 'coneShadow':tone(bus(.16,P,.8),t,410,196,.2,1);break;
    case 'cone':{const b=bus(e.hit?.5:.4,P,.5);e.hit?tone(b,t,260,140,.1,.8,'triangle',.001):(tone(b,t,330,150,.12,.8),hiss(b,t,'bandpass',1700,600,.8,.18,.35));break;}
    case 'tubeShadow':tone(bus(.12,P,.6),t,300,170,.18,1);break;
    case 'tube':{const b=bus(e.close?.62:.4,P,.9,.3);tone(b,t,523,508,.16,.8,'triangle',.001);tone(b,t,1311,1290,.07,.4,'sine',.001);if(e.ok)for(const [f,g,d] of [[617,.2,1.1],[1702,.1,.7]])tone(b,t,f,f,d,g,'sine',.001);break;}
    }
  }
  function dip(to,fall,back){const f=muffle.frequency,n=C.currentTime;f.cancelScheduledValues(n);f.setTargetAtTime(to,n,fall);f.setTargetAtTime(18000,n+fall*3+back*.35,back*.5);}
  function splash(k,t=C.currentTime){hiss(bus(k,0,.25),t,'bandpass',700+Math.random()*500,1500,1.1,.17,.8,.02);tone(bus(k*.45,0,.2),t,170+Math.random()*60,90,.12,.5);}
  function frame(w,real,stage,paused){
    if(!ready||!offline&&C.state!=='running')return;const now=C.currentTime,h=w.hero,s=stateOf(w),wetNow=inWater(h.x,h.z);
    const silent=w.heron.hush||w.heron.scene||h.pressure>.55||w.heron.phase>1||w.heron.calmBy>2;insects+=((silent?0:1-h.pressure*1.2)-insects)*Math.min(1,real*(silent?6:.35));insects=clamp(insects);
    if(hushed&&!w.heron.hush&&now-hushed>.4){hushed=0;bed.all.gain.cancelScheduledValues(now);bed.all.gain.setTargetAtTime(1,now,1.2);}
    bed.lap.f.frequency.value=780+260*Math.sin(now*.7)+120*Math.sin(now*1.9);bed.air.g.gain.value=.085+.04*Math.sin(now*.23)*Math.sin(now*.11);
    bed.press.g.gain.setTargetAtTime(clamp(h.pressure-s.steady*.5)*.36,now,.4);
    const fd=Math.hypot(h.x-SPOTS.fire.x,h.z-SPOTS.fire.z),f=clamp(1-fd/420);bed.fire.g.gain.setTargetAtTime(.10*f,now,.2);
    if(now>nextCrackle){nextCrackle=now+.04+Math.random()*Math.random()*.7;if(f>.05)hiss(bus(.10*f*(.3+Math.random()),(SPOTS.fire.x-h.x)/500,.05),now,'bandpass',1400+Math.random()*2600,900,3,.02+Math.random()*.02,1,.001);}
    if(now>nextChirp){nextChirp=now+.5+Math.random()*1.7;if(insects>.12){const p=Math.random()*1.6-.8,fr=3900+Math.random()*900,b=bus(.011*insects,p,.5),n=3+(Math.random()*4|0);for(let i=0;i<n;i++)tone(b,now+i*.052,fr,fr*.99,.036,1,'sine',.008);}}
    if(now>nextFrog){nextFrog=now+4+Math.random()*9;if(insects>.6){const b=bus(.028*insects,Math.random()*1.6-.8,1),f0=190+Math.random()*90;for(let i=0;i<2+(Math.random()*2|0);i++)tone(b,now+i*.17,f0,f0*.72,.11,1,'triangle',.02);}}
    if(h.tremble>.12&&h.mode!=='down'&&!paused&&now>nextBeat){const k=clamp(h.tremble);nextBeat=now+.86-.34*k;const b=bus(.42*k,0,0);tone(b,now,62,40,.13,1);tone(b,now+.17,54,36,.12,.7);}
    if(last&&!paused){const m=Math.hypot(h.x-last.x,h.z-last.z);if(m<60)step+=m;if(step>(h.running?52:44)&&!h.dash){step=0;wetNow?splash((h.running?.34:.17)*(s.ripple*.85+.15)):hiss(bus(.10,0,.05),now,'bandpass',420+Math.random()*200,260,1,.07,.8,.006,brown);}}
    last={x:h.x,z:h.z};
  }
  return {start,event,frame,get on(){return ready&&volume>0;},get volume(){return volume;},played,
    setVolume(v){volume=clamp(v);if(C)out.gain.setTargetAtTime(volume,C.currentTime,.05);},
    suspend(){if(C)C.suspend();},resume(){if(C)C.resume();},tick(){if(ready)tone(bus(.05,0,.4),C.currentTime,310,240,.09,1);},
    knock(){if(ready)hiss(bus(.16,0,.6),C.currentTime,'bandpass',2100,900,4,.09,1,.002);}};
}
