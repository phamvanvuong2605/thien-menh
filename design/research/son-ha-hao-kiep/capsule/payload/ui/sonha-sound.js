/* Thiên Uy 03 · Sơn Hà Hạo Kiếp
 * One environmental sound event, no music added. Time only: no profile, task,
 * player health or courage input. Native opt-in/master/forest preferences gate it.
 * Sound design: the known stream and creatures withdraw, a short near-stillness;
 * one granular pressure front takes over, persists, then unhurried ecology return.
 * No oscillator, pitch progression, drums, sub-bass or periodic impulses.
 */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const windowed=(a,b,c,d,t)=>smooth(a,b,t)*(1-smooth(c,d,t));
const round=x=>Math.round(x*1000)/1000;
export function sonHaSoundMix(state){
  const t=state&&Number.isFinite(state.t)?state.t:100;
  const hushed=windowed(12,19,67,94,t);
  const drawn=windowed(17,25,28.7,35.5,t);
  const tension=windowed(18,22,24.5,27.4,t);
  const front=windowed(29.0,33.2,36.5,42.0,t);
  const crest=windowed(33.2,37,50,72,t);
  const talus=windowed(35.8,37.2,43,65,t);
  const after=windowed(49,54,64,74,t);
  const natureSilence=windowed(25.4,27.1,29.3,32.5,t);
  const hushMusic=windowed(17,24,65,83,t);
  return {
    wind:round(1-.92*drawn+.48*front-.42*crest-.12*after),
    water:round(1-.94*drawn+.24*front-.67*crest-.16*after),
    rain:round(1-.69*drawn-.39*crest),
    wildlife:round(1-.996*hushed),
    // Do not add music. Only attenuate native music when environmental mode is active.
    music:round(1-.91*hushMusic),
    // Same three voices/API as V3. Near-stillness makes rather than imitates scale.
    breath:round((.13*tension+.41*front+.22*after)*(1-.97*natureSilence)),
    pressure:round(.84*crest+.15*front),
    talus:round(.67*talus),
  };
}
function xorshift(seed){let s=seed>>>0;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296*2-1;};}
// Pressure is audible on small speakers: mid-band turbulent texture + mineral flex.
// All new voices high-passed >= 118 Hz; no infrasonic/pitched rumbling.
const recipe={breath:{seconds:10.9,seed:0x734431,lo:155,hi:1430,rms:.046},
  pressure:{seconds:12.3,seed:0xfc216d,lo:118,hi:970,rms:.090},
  talus:{seconds:9.1,seed:0x213a7c,lo:198,hi:2560,rms:.055}};
function makeBuffer(audio,kind){
  const {seconds,seed,rms}=recipe[kind],rate=22050,frames=Math.round(seconds*rate),overlap=2400;
  const buffer=audio.createBuffer(1,frames,rate),raw=new Float32Array(frames+overlap),rng=xorshift(seed);
  let slow=0,medium=0,fast=0,grain=0,dust=0,gust=0,body=0,last=0;
  for(let i=0;i<raw.length;i++){
    const n=rng();slow+=.012*(n-slow);medium+=.087*(n-medium);fast+=.34*(n-fast);
    gust+=.00023*(n-gust); body+=.0012*(Math.abs(n)-body);
    let sample;
    if(kind==='breath'){
      // Broad air tearing over a wet surface, with turbulence but not periodic hiss.
      sample=(.76+gust*12)*(medium-slow)*1.3+(fast-medium)*.16;
    }else if(kind==='pressure'){
      // Granular structural strain: no sub-bass oscillator, tonal note, or vibration.
      // Independent short rough grains overlap; the crest is a protracted mass.
      dust*=.9982;grain*=.9994;
      if(Math.abs(n)>.9989){grain=Math.min(1.1,grain+.21+.24*Math.abs(rng()));dust=.43+.16*Math.abs(rng());}
      sample=(.75+gust*8)*(medium-.72*slow)*1.55 + grain*(medium-slow)*.94 + dust*(fast-medium)*.28;
    }else{
      // Fragments scraping on each other: small irregular slugs, no drum timing.
      grain*=.9983;dust*=.9958;
      if(Math.abs(n)>.9993){grain=Math.min(1.2,grain+.35+.46*Math.abs(rng()));dust=.45+.30*Math.abs(rng());}
      sample=grain*(medium-slow)*2.0+(.1+grain)*dust*(fast-medium)*.66+(fast-last)*dust*.11;
    }
    raw[i]=sample/(1+Math.abs(sample)*.5);last=fast;
  }
  const out=buffer.getChannelData(0);out.set(raw.subarray(0,frames));
  for(let i=0;i<overlap;i++){const f=i/overlap;out[i]=raw[frames+i]*(1-f)+raw[i]*f;}
  // Fixed rms headroom; no audio-reactive compression or sudden normalization.
  let total=0;for(let i=0;i<frames;i++)total+=out[i]*out[i];
  const scale=rms/Math.sqrt(total/frames||1);
  for(let i=0;i<frames;i++)out[i]=clamp(out[i]*scale,-.40,.40);
  return buffer;
}
export function createSonHaSound(audio,destination){
  let voices=[];
  const start=()=>{
    for(const kind of Object.keys(recipe)){
      const source=audio.createBufferSource(),head=audio.createBiquadFilter(),tail=audio.createBiquadFilter(),bus=audio.createGain();
      source.buffer=makeBuffer(audio,kind);source.loop=true;
      head.type='highpass';head.frequency.value=recipe[kind].lo;head.Q.value=.50;
      tail.type='lowpass';tail.frequency.value=recipe[kind].hi;tail.Q.value=.55;
      bus.gain.value=0;
      source.connect(head).connect(tail).connect(bus).connect(destination);
      source.start();voices.push({kind,source,head,tail,bus,last:0});
    }
  };
  const set=(mix,active)=>{
    if(active&&!voices.length)start();
    if(!voices.length)return;
    const at=audio.currentTime;
    for(const v of voices){
      const goal=active?mix[v.kind]:0;
      if(Math.abs(goal-v.last)>.001){v.last=goal;v.bus.gain.setTargetAtTime(goal,at,.20);}
    }
  };
  const dispose=()=>{
    for(const v of voices){try{v.source.stop();}catch{}v.source.disconnect();v.head.disconnect();v.tail.disconnect();v.bus.disconnect();}
    voices=[];
  };
  return {set,dispose};
}
