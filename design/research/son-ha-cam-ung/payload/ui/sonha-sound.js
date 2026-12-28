/* Thiên Uy 02 — deterministic, non-musical environmental soundscape. */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const windowed=(a,b,c,d,t)=>smooth(a,b,t)*(1-smooth(c,d,t));
const round=x=>Math.round(x*1000)/1000;
export function sonHaSoundMix(state){
  // One causal clock, supplied by the scene. Muted/outside village means ordinary mix.
  const t=state&&Number.isFinite(state.t)?state.t:100;
  const hushed=windowed(12,21,55,85,t);
  const drawn=windowed(18,22,29,37,t);
  const breath=windowed(22,27,35,42,t);
  const pressure=windowed(27,32,39,48,t);
  const talus=windowed(35.8,38,43,50,t);
  const gust=windowed(31,37,42,52,t);
  return {
    wind:round(1-.70*drawn+.52*gust),
    water:round(1-.58*drawn),
    rain:round(1-.24*drawn),
    wildlife:round(1-.97*hushed),
    music:round(1-.42*windowed(17,25,48,65,t)),
    // Below a single native combat cue; room for player's existing volume/mix.
    breath:round(.29*breath+.09*drawn),
    pressure:round(.26*pressure),
    talus:round(.25*talus),
  };
}
function xorshift(seed){let s=seed>>>0;return ()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296*2-1;};}
const recipe={breath:{seconds:8.1,seed:0x734431,lo:78,hi:720},pressure:{seconds:7.3,seed:0xfc216d,lo:70,hi:384},talus:{seconds:5.6,seed:0x213a7c,lo:116,hi:1780}};
function makeBuffer(audio,kind){
  const {seconds,seed}=recipe[kind],rate=22050,frames=Math.round(seconds*rate),overlap=1400;
  const buffer=audio.createBuffer(1,frames,rate),raw=new Float32Array(frames+overlap),rng=xorshift(seed);
  let slow=0,medium=0,previous=0,grain=0,dust=0;
  // Seeded aperiodic noise, no musical tones, notes, hooks, or sampled audio.
  for(let i=0;i<raw.length;i++){
    const n=rng(); slow+=.007*(n-slow); medium+=.074*(n-medium);
    let sample;
    if(kind==='breath'){
      sample=(medium-slow)*1.1 + n*.035;
    }else if(kind==='pressure'){
      // Granitic flex: coarse mid-low noise, not a synthesized sub-bass oscillator.
      sample=slow*2.7+medium*.36+(medium-previous)*.19;
    }else{
      // Irregular small slugs and rolling chips. No regular rhythm.
      grain*=.99905; dust*=.9965;
      if(Math.abs(n)>.99972){grain+=.25+Math.abs(rng())*.70;dust=.45+Math.abs(rng())*.45;}
      sample=grain*(medium*1.65+slow*1.2)+(n-medium)*dust*.35;
    }
    raw[i]=sample/(1+Math.abs(sample)*.55);previous=medium;
  }
  const output=buffer.getChannelData(0);output.set(raw.subarray(0,frames));
  for(let i=0;i<overlap;i++){const x=i/overlap;output[i]=raw[frames+i]*(1-x)+raw[i]*x;}
  return buffer;
}
export function createSonHaSound(audio,destination){
  let voices=[];
  const start=()=>{
    for(const kind of Object.keys(recipe)){
      const source=audio.createBufferSource(),head=audio.createBiquadFilter(),tail=audio.createBiquadFilter(),bus=audio.createGain();
      source.buffer=makeBuffer(audio,kind);source.loop=true;
      head.type='highpass';head.frequency.value=recipe[kind].lo;head.Q.value=.54;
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
      if(Math.abs(goal-v.last)>.002){v.last=goal;v.bus.gain.setTargetAtTime(goal,at,.18);}
    }
  };
  const dispose=()=>{
    for(const v of voices){try{v.source.stop();}catch{}v.source.disconnect();v.head.disconnect();v.tail.disconnect();v.bus.disconnect();}
    voices=[];
  };
  return {set,dispose};
}
