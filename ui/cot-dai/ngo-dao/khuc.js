// MD3a.3 · Cốt Đài Khúc — nhạc nguyên bản sinh tại chỗ bằng Web Audio. Không tải tệp, không cần giấy phép ngoài.
//
//  - Dây gảy Karplus–Strong (gần đàn tranh/cổ cầm): mỗi nốt dựng sẵn một lần thành AudioBuffer rồi dùng lại.
//    "Nhấn" (uốn cao độ sau khi gảy) và "luyến" (nốt láy dẫn vào) tạo chất ngũ cung thay cho chuỗi nốt máy.
//  - Ngũ cung đổi điệu theo giờ thật: ngày dùng điệu Bắc (sáng), chiều tối và đêm dùng điệu Nam (trầm, hoài).
//  - Một câu nhạc mỗi lần, rồi khoảng lặng dài. Không phát chồng: mỗi câu có nút gain riêng, tắt là cắt hết.
//  - Trạng thái: vow (khấn), read (đọc dấu), growth (Long Cốt), focus (đang nung: tắt hoặc nền rất nhẹ,
//    không giai điệu), meditate (nhập định: thưa và trầm), off.
//  - Tôn trọng: bật/tắt tổng, âm lượng nhạc riêng, tab ẩn thì im và ngừng lịch, quay lại không phát bù.
const TAU=Math.PI*2;
const BASE=196; // G3
// Bậc ngũ cung (nửa cung so với chủ âm) của hai điệu.
const MODES={
  bac:[0,2,5,7,9],   // G A C D E
  nam:[0,3,5,7,10],  // G B♭ C D F
};
// Motif nguyên bản: [bậc, phách]. Bậc 0–4 là quãng tám đầu, 5–9 quãng tám sau.
const CALLS=[
  [[5,1],[7,1],[8,2],[7,.5],[5,2.5]],
  [[4,1],[5,.5],[7,1.5],[5,1],[4,3]],
  [[7,.75],[8,.75],[9,1.5],[8,1],[7,1],[5,3]],
  [[2,1],[4,1],[5,1.5],[4,.5],[2,1],[1,3]],
  [[5,1.5],[4,.5],[5,1],[7,1],[9,3]],
];
const ANSWERS=[
  [[9,1],[8,1],[7,1],[5,3]],
  [[5,.5],[4,.5],[2,1],[0,3.5]],
  [[7,1],[5,1],[4,1.5],[2,.5],[0,3]],
  [[4,1],[2,1],[1,.5],[2,.5],[0,3]],
];
const PROFILE={
  vow:{beat:0.62,gap:[6,11],level:1,drone:0.5,answer:0.75},
  read:{beat:0.56,gap:[7,12],level:0.9,drone:0.45,answer:0.85},
  growth:{beat:0.78,gap:[8,13],level:0.95,drone:0.75,answer:1,low:true,flute:0.6},
  meditate:{beat:0.95,gap:[12,20],level:0.6,drone:0.6,answer:0.5,low:true},
  focus:{beat:1,gap:[24,40],level:0,drone:0.35,bellOnly:true},
  off:{level:0,drone:0},
};

export function createKhuc(getContext){
  let a=null,out=null,musicBus=null,dry=null,verb=null,tone=null,droneGain=null,drones=[];
  let state='off',enabled=false,volume=0.6,focusMode='off',hour=12,timer=0,hidden=document.hidden;
  const live=new Set(),cache=new Map();
  let rng=Math.random;

  function build(){
    if(a)return true;
    try{a=getContext();}catch{return false;}
    out=a.createGain();out.gain.value=0.0001;out.connect(a.destination);
    musicBus=a.createGain();musicBus.gain.value=volume;
    tone=a.createBiquadFilter();tone.type='lowpass';tone.frequency.value=4200;tone.Q.value=0.3;
    dry=a.createGain();dry.gain.value=0.8;
    verb=a.createConvolver();verb.buffer=impulse(3.4);
    const wet=a.createGain();wet.gain.value=0.42;
    musicBus.connect(tone);tone.connect(dry).connect(out);tone.connect(verb).connect(wet).connect(out);
    // Nền: chủ âm và quãng năm thấp, thở rất chậm.
    droneGain=a.createGain();droneGain.gain.value=0.0001;droneGain.connect(tone);
    drones=[BASE/2,BASE*0.75,BASE].map((f,i)=>{
      const o=a.createOscillator(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
      o.type=i===2?'triangle':'sine';o.frequency.value=f;g.gain.value=[0.02,0.012,0.004][i];
      l.frequency.value=0.05+i*0.023;lg.gain.value=[0.008,0.006,0.0025][i];l.connect(lg).connect(g.gain);
      o.connect(g).connect(droneGain);o.start();l.start();return [o,l];
    });
    return true;
  }
  function impulse(sec){
    const len=Math.floor(a.sampleRate*sec),buf=a.createBuffer(2,len,a.sampleRate);
    for(let ch=0;ch<2;ch++){
      const d=buf.getChannelData(ch);let lp=0;
      for(let i=0;i<len;i++){const k=i/len;lp=lp*0.6+(Math.random()*2-1)*0.4;d[i]=lp*Math.pow(1-k,2.6)*(i<a.sampleRate*0.012?i/(a.sampleRate*0.012):1);}
    }
    return buf;
  }
  // Karplus–Strong: vòng trễ một chu kỳ, lọc trung bình hai mẫu, suy giảm theo cao độ.
  function pluck(freq){
    const key=Math.round(freq*100);
    if(cache.has(key))return cache.get(key);
    const sr=a.sampleRate,dur=freq<160?4.2:3.4,len=Math.floor(sr*dur),N=Math.max(2,Math.round(sr/freq));
    const buf=a.createBuffer(1,len,sr),d=buf.getChannelData(0),ring=new Float32Array(N);
    let prev=0;
    for(let i=0;i<N;i++){const n=Math.random()*2-1;prev=prev*0.45+n*0.55;ring[i]=prev;} // gảy bằng móng mềm
    const decay=Math.min(0.9985,0.9935+freq/30000);
    let peak=0;
    for(let i=0;i<len;i++){
      const j=i%N,v=ring[j];
      d[i]=v;ring[j]=decay*0.5*(v+ring[(j+1)%N]);
      if(Math.abs(v)>peak)peak=Math.abs(v);
    }
    const norm=0.9/(peak||1);
    for(let i=0;i<len;i++)d[i]*=norm*(i<64?i/64:1);
    cache.set(key,buf);
    return buf;
  }
  const scale=()=>MODES[hour>=5&&hour<16.5?'bac':'nam'];
  function freqOf(deg,low=false){
    const s=scale(),oct=Math.floor(deg/5),step=s[((deg%5)+5)%5];
    return BASE*Math.pow(2,oct+(step/12))*(low?0.5:1);
  }
  // Một nốt: gảy, có thể nhấn (uốn lên rồi trả về) hoặc luyến (láy nốt dưới dẫn vào).
  function note(dest,freq,at,vel,{press=false,grace=null,pan=0}={}){
    const src=a.createBufferSource();src.buffer=pluck(freq);
    const g=a.createGain();g.gain.value=vel;
    const p=a.createStereoPanner?a.createStereoPanner():null;
    if(p){p.pan.value=pan;src.connect(g).connect(p).connect(dest);}else src.connect(g).connect(dest);
    if(press){
      src.playbackRate.setValueAtTime(1,at);
      src.playbackRate.setValueAtTime(1,at+0.18);
      src.playbackRate.linearRampToValueAtTime(1.059,at+0.42);
      src.playbackRate.linearRampToValueAtTime(1,at+0.8);
    }
    src.start(at);src.stop(at+3.6);
    if(grace){
      const gs=a.createBufferSource();gs.buffer=pluck(grace);const gg=a.createGain();gg.gain.value=vel*0.55;
      gs.connect(gg).connect(dest);gs.start(at-0.09);gs.stop(at+0.4);
    }
  }
  // Tiêu trúc: sin + tam giác, rung chậm vào muộn, hơi thở nhiễu lọc. Chỉ dùng nốt dài.
  function flute(dest,freq,at,len,vel){
    const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),vib=a.createOscillator(),vg=a.createGain();
    o.type='sine';o2.type='triangle';o.frequency.value=freq;o2.frequency.value=freq*2;
    const g2=a.createGain();g2.gain.value=0.12;
    vib.frequency.value=5.2;vg.gain.setValueAtTime(0,at);vg.gain.linearRampToValueAtTime(freq*0.006,at+len*0.6);
    vib.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
    g.gain.setValueAtTime(0.0001,at);g.gain.exponentialRampToValueAtTime(vel,at+0.35);g.gain.setValueAtTime(vel,at+len-0.6);g.gain.exponentialRampToValueAtTime(0.0001,at+len);
    o.connect(g);o2.connect(g2).connect(g);g.connect(dest);
    for(const n of [o,o2,vib]){n.start(at);n.stop(at+len+0.05);}
  }
  function bell(dest,freq,at,vel){
    for(const [m,v] of [[1,1],[2.76,0.3],[5.4,0.1]]){
      const o=a.createOscillator(),g=a.createGain();o.frequency.value=freq*m;
      g.gain.setValueAtTime(0.0001,at);g.gain.exponentialRampToValueAtTime(vel*v,at+0.01);g.gain.exponentialRampToValueAtTime(0.0001,at+2.4/m+0.4);
      o.connect(g).connect(dest);o.start(at);o.stop(at+3);
    }
  }
  // Mỗi câu nhạc đi qua một gain riêng để có thể cắt sạch, không phát chồng khi bật lại.
  function phraseBus(){
    const g=a.createGain();g.gain.value=1;g.connect(musicBus);live.add(g);
    return g;
  }
  function release(g,after){setTimeout(()=>{try{g.disconnect();}catch{}live.delete(g);},after*1000);}
  function cutAll(fade=0.12){
    if(!a)return;
    const t=a.currentTime;
    for(const g of live){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+fade);release(g,fade+0.05);}
  }
  const pick=list=>list[Math.floor(rng()*list.length)];

  function playPhrase(){
    const P=PROFILE[effective()];
    if(!P||P.level<=0)return P;
    const g=phraseBus(),beat=P.beat*(0.94+rng()*0.12);
    let t=a.currentTime+0.15;
    const call=pick(CALLS),answer=rng()<P.answer?pick(ANSWERS):null;
    const low=Boolean(P.low);
    // Nốt trầm mở câu.
    note(g,freqOf(0)/2,t,0.3*P.level,{pan:-0.2});
    const line=[...call,...(answer?[[null,1.2],...answer]:[])];
    for(const [deg,beats] of line){
      if(deg===null){t+=beats*beat;continue;}
      const f=freqOf(deg,low),long=beats>=1.5;
      note(g,f,t,(0.52+rng()*0.14)*P.level,{press:long&&rng()<0.45,grace:rng()<0.22?freqOf(deg-1,low):null,pan:(deg-4)/12});
      t+=beats*beat*(0.92+rng()*0.16);
    }
    if(P.flute&&rng()<P.flute)flute(g,freqOf(pick([7,9]),true)*2,a.currentTime+0.6,Math.min(7,t-a.currentTime),0.05*P.level);
    release(g,t-a.currentTime+4);
    return {...P,len:t-a.currentTime};
  }
  function playBell(){
    const g=phraseBus();
    bell(g,freqOf(pick([10,12,14])),a.currentTime+0.1,0.035);
    release(g,4);
  }
  const effective=()=>state==='focus'?(focusMode==='soft'?'focus':'off'):state;
  function schedule(delay){
    clearTimeout(timer);timer=0;
    if(!enabled||hidden||!a||effective()==='off')return;
    timer=setTimeout(()=>{
      timer=0;
      if(!enabled||hidden)return;
      const st=effective(),P=PROFILE[st];
      if(!P||st==='off'){return;}
      let len=0;
      if(P.bellOnly)playBell();
      else len=playPhrase()?.len??0;
      const [lo,hi]=P.gap;
      schedule(len+lo+rng()*(hi-lo));
    },delay*1000);
  }
  function mix(fade=1.6){
    if(!a)return;
    const t=a.currentTime,st=effective(),P=PROFILE[st]??PROFILE.off,on=enabled&&!hidden;
    const ramp=(param,v)=>{param.cancelScheduledValues(t);param.setValueAtTime(Math.max(0.0001,param.value),t);param.exponentialRampToValueAtTime(Math.max(0.0001,v),t+fade);};
    ramp(out.gain,on?1:0.0001);
    ramp(droneGain.gain,on?Math.max(0.0001,P.drone):0.0001);
    musicBus.gain.setTargetAtTime(volume,t,0.08);
    tone.frequency.setTargetAtTime(hour>=6&&hour<18?4200:2400,t,1);
  }

  const api={
    // Gọi trong thao tác của người chơi (để trình duyệt cho phát âm thanh).
    setEnabled(on){
      enabled=Boolean(on);
      if(enabled){if(!build())return;a.resume?.().catch(()=>{});}
      if(!a)return;
      if(!enabled){cutAll(0.08);mix(0.15);clearTimeout(timer);timer=0;return;}
      mix(1.2);if(!timer)schedule(1.2);
    },
    setState(next){
      if(!PROFILE[next]||next===state)return;
      const was=effective();state=next;
      if(!a)return;
      const now=effective();
      if(now!==was){
        if(now==='off'||now==='focus'||now==='meditate')cutAll(1.2);
        mix(now==='focus'||now==='off'?1.8:2.4);
        schedule(now==='focus'?6:2.5);
      }
    },
    setVolume(v){volume=Math.max(0,Math.min(1,v));if(a)musicBus.gain.setTargetAtTime(volume,a.currentTime,0.08);},
    setFocusMode(m){focusMode=m==='soft'?'soft':'off';if(a&&state==='focus'){cutAll(0.8);mix(1.2);schedule(3);}},
    setHour(h){hour=((h%24)+24)%24;if(a)tone.frequency.setTargetAtTime(hour>=6&&hour<18?4200:2400,a.currentTime,1);},
    // Khi tab ẩn: im, ngừng lịch. Khi hiện lại: không phát bù các câu đã lỡ.
    setHidden(h){
      hidden=Boolean(h);
      if(!a)return;
      if(hidden){cutAll(0.1);clearTimeout(timer);timer=0;mix(0.2);}
      else{mix(1.2);schedule(2);}
    },
    // Điểm nhấn một lần cho sự kiện thật (khấn xong, dấu mới, mốc mới). Không phát khi tắt hoặc ẩn.
    sting(kind){
      if(!enabled||hidden||!build())return;
      const g=phraseBus(),t=a.currentTime+0.05;
      const seq={vow:[[5,0],[7,0.22],[9,0.5]],carve:[[0,0],[2,0.11],[4,0.22],[5,0.33],[7,0.5],[9,0.75]],
        milestone:[[0,0],[4,0.3],[5,0.6],[7,0.9],[10,1.4]],answer:[[7,0],[5,0.25]]}[kind]??[];
      for(const [deg,dt] of seq)note(g,freqOf(deg),t+dt,0.45,{pan:(deg-5)/10});
      if(kind==='milestone')flute(g,freqOf(10),t+1.4,3.2,0.05);
      release(g,6);
    },
    get state(){return effective();},
    get enabled(){return enabled;},
    get running(){return Boolean(timer);},
    get voices(){return live.size;},
    seed(fn){rng=fn;},
  };
  return api;
}
