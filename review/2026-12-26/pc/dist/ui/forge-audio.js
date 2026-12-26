// Đào's workshop: original procedural audio. No recordings, score, network,
// separate AudioContext, storage, wall-clock scheduler or gameplay dependencies.
// The visual contact frame (not a beat timer) is the only source of a strike.
const RATE=22050;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function random(seed) {
  let n=seed>>>0;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function trimPeak(wave,maximum) {
  let peak=0;
  for(const v of wave)peak=Math.max(peak,Math.abs(v));
  if(peak)for(let i=0;i<wave.length;i++)wave[i]*=maximum/peak;
  return wave;
}

// Slow draught through coals, shaded by the wood roof. Band-pass the bed,
// then add a few tiny, soft-edged ember grains instead of broadband hiss.
export function emberWave(){
  const rand=random(0xDA07),frames=Math.round(RATE*13.73),lap=Math.round(.32*RATE);
  const raw=new Float32Array(frames+lap);
  let lo=0,mid=0,hi=0,breath=0,flutter=0,tiny=0;
  for(let i=0;i<raw.length;i++) {
    if(i%128===0)breath+=.015*(rand()-.5-breath);
    const n=2*rand()-1;
    lo+=.014*(n-lo);
    mid+=.074*(n-mid);
    hi+=.47*(n-hi);
    flutter+=.0018*(n-flutter);
    tiny*=.995;
    if(rand()<.000115)tiny+=.12+.22*rand();
    raw[i]=(mid-lo)*(.88+clamp(5*breath+5*flutter,-.48,.54))+(hi-mid)*(.026+tiny);
  }
  // Irregular, dusty embers, not a periodic fire loop. Each grain eases
  // in, drops in pitch and scatters a much softer reply.
  for(let j=500;j<raw.length-1700;j+=Math.round((.12+rand()**1.62*.97)*RATE)){
    const a=.052+rand()**1.8*.22, hz=540+rand()**1.5*1980;
    const dur=.004+rand()*.011;
    for(let i=0;i<1100;i++){
      const t=i/RATE,u=t/dur;
      const pulse=a*Math.min(1,t/.0017)*Math.exp(-u)*(Math.sin(hz*t*6.283*(1-.028*u))*.70+rand()-.5);
      raw[j+i]+=pulse;raw[j+i+295]+=.23*pulse;
    }
  }
  const out=raw.subarray(0,frames);
  // Blend a continuation over the head; both ends are samples of the same
  // uninterrupted stream. Equal power keeps the join from taking a breath.
  for(let i=0;i<lap;i++) {
    const t=i/(lap-1),a=(1-t)*Math.PI/2;
    out[i]=out[i]*Math.cos(a)+raw[frames+i]*Math.sin(a);
  }
  let e=0;for(let i=0;i<frames;i++)e+=out[i]*out[i];
  const scale=.024/Math.sqrt(e/frames);
  for(let i=0;i<frames;i++)out[i]*=scale;
  return out;
}

// Short contact with a low body and weak, inharmonic metal resonances.
// A few nearby reflections suggest the eaves, not a cathedral or a bell.
export function contactWave(variant=0) {
  const w=new Float32Array(Math.round(.64*RATE)),rand=random(47632+variant);
  // Hz, time constant in seconds, relative energy of each partial.
  for(const [hz,tau,weight] of [[175,.016,.58],[297,.022,.38],[422,.033,.21],
      [735,.046,.22],[885,.062,.17],[1126,.088,.23],[1411,.081,.16],
      [1849,.084,.17],[1874,.059,.17],[2492,.052,.12],[3140,.045,.095],[4612,.016,.055]]) {
    const angle=2*Math.PI*hz*(.996+.008*rand())/RATE;
    const fade=Math.exp(-1/(RATE*tau*(.88+rand()*.24)));
    const amount=weight*(.78+.45*rand()),a=2*Math.cos(angle)*fade,b=fade*fade;
    let one=Math.sin(angle)*amount,two=0;
    for(let i=0;i<w.length;i++){
      w[i]+=one;
      const next=a*one-b*two;two=one;one=next;
    }
  }
  let lo=0,hi=0,noiseEnergy=1.95;
  const decay=Math.exp(-1/(.013*RATE));
  for(let i=0;i<w.length;i++) {
    const n=rand()*2-1;
    lo+=.037*(n-lo); hi+=.55*(n-hi);
    // The rebound is dry and contact-led. Densify the small noisy
    // onset so the upper modes no longer read as a reward chime.
    w[i]+=noiseEnergy*(hi-lo);noiseEnergy*=decay;
    w[i]*=Math.min(1,i/(RATE*.0019));
  }
  for(const [delay,gain] of [[.014,.10],[.028,-.065],[.057,.048],[.092+variant*.012,.056]]) {
    const d=Math.round(delay*RATE);
    for(let i=w.length-1;i>=d;i--)w[i]+=gain*w[i-d];
  }
  for(let i=0;i<550;i++)w[w.length-1-i]*=i/550;
  return trimPeak(w,.192);
}

function makeBuffer(ctx,wave) {
  const b=ctx.createBuffer(1,wave.length,RATE);
  b.getChannelData(0).set(wave);
  return b;
}

export function createForgeMix(ctx,master,outside,prepared) {
  const cache=new Map();
  function buffer(i) {
    if(!cache.has(i))cache.set(i,prepared?.(i)??makeBuffer(ctx,i===-1?emberWave():contactWave(i)));
    return cache.get(i);
  }
  let live=null,lastStrike=-Infinity,count=0,latched=true;
  const tails=new Set();
  let pending=false;
  // Synthesize the next contact while idle, never schedule the sound itself.
  // Missing requestIdleCallback or a busy device falls back to the actual hit.
  function prepare(g) {
    const i=count%3;
    if(pending||cache.has(i)||typeof globalThis.requestIdleCallback!=='function')return;
    pending=true;
    globalThis.requestIdleCallback(deadline=>{
      pending=false;
      if(live===g&&i===count%3&&deadline.timeRemaining()>7)buffer(i);
    });
  }
  function open() {
    const gain=ctx.createGain(),pan=ctx.createStereoPanner?.();
    gain.gain.value=0;
    if(pan)gain.connect(pan).connect(master);
    else gain.connect(master);
    const bed=ctx.createBufferSource();
    bed.buffer=buffer(-1);bed.loop=true;
    bed.connect(gain);bed.start();
    const g={gain,pan,bed,voices:new Set(),level:-1,position:2,duck:-1};
    bed.onended=()=>dispose(g);
    return g;
  }
  function dispose(g) {
    for(const v of g.voices) {try{v.stop();}catch{}v.disconnect();}
    g.voices.clear();g.bed.disconnect();g.gain.disconnect();g.pan?.disconnect();
    tails.delete(g);
  }
  function leave(immediate=false) {
    const now=ctx.currentTime;
    if(immediate) {
      for(const g of tails)dispose(g);
      outside.gain.cancelScheduledValues(now);
      outside.gain.setValueAtTime(1,now);
    }
    if(!live)return;
    const g=live;live=null;latched=true;
    if(immediate) {
      g.bed.stop();dispose(g);
    } else {
      outside.gain.setTargetAtTime(1,now,.19);
      g.gain.gain.setTargetAtTime(0,now,.052);
      tails.add(g);g.bed.stop(now+.45);
    }
  }
  function frame(info,settings) {
    const now=ctx.currentTime,d=info?.distance;
    if(!info?.active || !Number.isFinite(d) || d>=6.8) {leave();return;}
    const g=live??=open(),t=clamp((6.8-d)/5.6,0,1),near=t*t*(3-2*t);
    const level=near*(settings.phase==='night'?.58:1);
    const rain=settings.weather==='rain'&&settings.soundRain!==false;
    const duck=1-near*(rain?.79:settings.weather==='drizzle'?.71:.66);
    const position=clamp(info.pan||0,-1,1)*.54;
    // Use audio-rate transitions, not per-frame gain jumps or a distance gate.
    if(Math.abs(g.level-level)>.004) {
      g.gain.gain.setTargetAtTime(level,now,.108);g.level=level;
    }
    if(Math.abs(g.duck-duck)>.005) {
      outside.gain.setTargetAtTime(duck,now,.16);g.duck=duck;
    }
    if(g.pan&&Math.abs(position-g.position)>.012) {
      g.pan.pan.setTargetAtTime(position,now,.072);g.position=position;
    }
    if(info.working&&!info.hit)prepare(g);
    const contact=!!info.working && !!info.hit;
    if(contact&&!latched&&now-lastStrike>.28) {
      const v=ctx.createBufferSource(),touch=ctx.createGain();
      v.buffer=buffer(count%3);
      touch.gain.value=[.98,.82,.92,.86,.99,.87,.79][count%7];
      v.connect(touch).connect(g.gain);
      g.voices.add(v);
      v.onended=()=>{g.voices.delete(v);v.disconnect();touch.disconnect();};
      const onset=ctx.currentTime;
      v.start(onset+.004);lastStrike=onset;count++;
    }
    latched=contact;
  }
  return {frame,leave};
}

