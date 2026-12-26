// Thôn Khởi Nguyên · Tân Sinh. Original synthesis; no sample library, clock,
// microphone, network, second AudioContext, gameplay or save dependencies.
// Positions are the same world coordinates as the map, not screen pixels.
import {props,streamBank,bridge,project} from './world/layout.js';
const R=22050,TAU=2*Math.PI;
const limit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const sourcePan=(listener,source)=>limit(project(source.x-listener.x,source.y-listener.y).x/195,-1,1)*.68;
const near=(d,r)=>{const f=limit(1-d/r);return f*f*(3-2*f)};
const falls=props.find(p=>p.art==='waterfall');
const shade=props.filter(p=>['hall','home','cottage','market','gate','shrine'].includes(p.art));
const canopy=props.filter(p=>['pine','bamboo','spirit-tree','ginkgo'].includes(p.art));
const wetlands=streamBank.slice(1,-1).map(([y,lo,hi])=>({y,x:hi}));
const bufferCache=new WeakMap();

export function fieldAt(listener){
  // Interpolate a point on the stream. As the player crosses mid-bridge,
  // the small eddies pass from left to right; the falls remain upstream.
  const y=limit(listener.y,streamBank[0][0],streamBank.at(-1)[0]);
  const index=Math.max(1,streamBank.findIndex(row=>row[0]>=y));
  const [l,a,b]=streamBank[index-1],[h,c,d]=streamBank[index];
  const river={x:.5*(a+b+(c+d-a-b)*(y-l)/(h-l)),y};
  let cover=0,leaf=0,bearing=0,roofPan=0;
  for(const p of shade){
    const amount=near(Math.max(0,distance(p,listener)-.8),3);
    if(amount>cover){cover=amount;roofPan=sourcePan(listener,p);}
  }
  for(const p of canopy){
    const k=near(distance(p,listener),4.6)*(p.art==='bamboo'?1:.68);
    leaf+=k;bearing+=k*sourcePan(listener,p);
  }
  return {cover,roofPan,leaf:limit(leaf),rustlePan:bearing/Math.max(.3,leaf),
    water:near(Math.max(0,distance(listener,river)-.65),8.2),
    waterPan:sourcePan(listener,river),falls:falls?near(distance(listener,falls),7.6):0,
    fallPan:falls?sourcePan(listener,falls):0,bridge:distance(listener,bridge)};
}

function seeded(seed) {
  let n=seed>>>0;
  return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
}
function level(wave,rms,cap){
  let s=0,peak=0;
  for(const v of wave){s+=v*v;peak=Math.max(peak,Math.abs(v));}
  const scale=Math.min(cap/peak,rms/Math.sqrt(s/wave.length));
  for(let i=0;i<wave.length;i++)wave[i]*=scale;
  return wave;
}
// Each layer follows an independent airflow. Gasps and lulls come from
// a changing stochastic envelope, never a beat-synced amplitude sweep.
export function weatherWave(kind){
  const rnd=seeded(({wind:1717,rain:4109,water:2741})[kind]);
  const m=Math.round(R*({wind:12.79,rain:14.43,water:10.17})[kind]);
  const lap=Math.round(R*.37),w=new Float32Array(m+lap);
  let deep=0,bass=0,lo=0,mid=0,hi=0,slow=0,gust=0,rush=0,wind=0;
  for(let j=0;j<w.length;j++){
    if(j%97===0)slow+=.012*(rnd()-.5-slow);
    const n=rnd()*2-1;
    deep+=.008*(n-deep);bass+=.039*(n-bass);lo+=.095*(n-lo);mid+=.32*(n-mid);hi+=.69*(n-hi);
    rush+=.0009*(n-rush);gust+=.00009*(n-gust);wind+=.000022*(n-wind);
    const long=limit(.8+10*slow+55*wind,.35,1.25);
    if(kind==='wind'){
      w[j]=long*(.57*deep+.40*(bass-deep)+.10*(mid-bass))+
        limit(.24+25*gust+5*rush,.03,.63)*(.22*(mid-lo)+.072*(hi-mid));
    }else if(kind==='water'){
      w[j]=(.16*long+.58+10*gust)*(.62*(lo-deep)+.44*(mid-lo))+
        limit(.34+10*gust+5*rush,.14,.62)*(.35*(hi-mid)+.105*(n-hi));
    }else{
      w[j]=(.65+.21*long+2.3*gust)*(.17*lo+.31*(hi-lo)+.094*(n-hi));
    }
  }
  if(kind==='rain') {
    // A veil of fine drops and fewer broad taps on the roof. A tap
    // has a sloped onset, a brief hollow body, then a much softer tail.
    for(let j=0;j+2100<w.length;j+=Math.round(17+430*rnd()**1.66)){
      const span=.003+rnd()**2*.016,fade=Math.exp(-1/(R*span));
      let v=.050+.54*rnd()**2,u=0,a=0,b=0;
      const f=(360+1850*rnd()**1.5)*TAU/R;
      for(let k=0;k<Math.min(2100,span*R*5);k++){
        const n=rnd()*2-1;
        u+=.63*(n-u);
        a+=.08*(n-a);b+=.31*(n-b);
        w[j+k]+=v*limit(k/18)*(.93*(u-a)+.8*(b-a)+.23*Math.sin(k*f));
        v*=fade;
      }
    }
  }
  return seal(w,m,lap,kind==='wind'?.048:.076);
}
function seal(w,m,lap,rms){
  for(let i=0;i<lap;i++){
    const t=i/(lap-1)*Math.PI*.5;
    w[i]=Math.sin(t)*w[i]+Math.cos(t)*w[i+m];
  }
  return level(w.subarray(0,m),rms,.63);
}

// Submerged air pockets under the bridge: many weak, irregular, damped modes.
// A scatter uses a short low pocket, then shallower ripples, not a chime.
export function waterWave(scatter=false,variant=0) {
  const rnd=seeded(0xaca77+variant),m=Math.round((scatter?.72:11.63)*R);
  const lap=scatter?0:Math.round(R*.34),w=new Float32Array(m+lap);
  let low=0,mid=0,high=0,swirl=0;
  for(let j=0;j<w.length;j++){
    const v=rnd()*2-1;
    low+=.05*(v-low);mid+=.24*(v-mid);high+=.65*(v-high);
    swirl+=.0004*(v-swirl);
    w[j]=(.42*(mid-low)+.105*(high-mid))*limit(.7+22*swirl,.15,1.15);
  }
  for(let p=0;p<w.length;p+=Math.round(8+Math.pow(rnd(),2)*(scatter?58:133))){
    const hz=(scatter?312:455)+rnd()**1.72*2720;
    const tau=(.0016+.0065*rnd()**2)*Math.sqrt(970/hz),inc=TAU*hz/R;
    const fade=Math.exp(-1/(R*tau)),peak=(.018+rnd()**2*.142)*(scatter?1.58:1);
    const swell=.11*rnd(),end=Math.min(w.length-p,Math.ceil(tau*R*5));
    let phase=0,env=peak;
    for(let i=0;i<end;i++){
      phase+=inc*(1+swell*i/end);
      w[p+i]+=Math.min(i/14,1)*env*Math.sin(phase);env*=fade;
    }
  }
  if(scatter){
    for(let j=0;j<m;j++){
      const t=j/R;
      w[j]*=Math.min(1,t/.023,(m-1-j)/575)*(.65*Math.exp(-t*8)+.7*Math.exp(-Math.abs(t-.101)*21)+.31*Math.exp(-Math.abs(t-.196)*31));
    }
    return level(w,.018,.14);
  }
  // Equal-power splice using the continuation: a real adjacent sample across
  // the loop, not a fade into silence.
  return seal(w,m,lap,.025);
}

// Short local sounds. Noise envelopes, air, broken trills and living gaps
// replace the old periodic oscillator at the exact music interval.
export function lifeWave(kind,variant=0) {
  const rnd=seeded(920141+17*variant),w=new Float32Array(Math.round(1.87*R));
  if(kind==='eaves'){
    // Water gathering at the lip of clay tiles, then striking timber or stone.
    for(let j=400;j+3000<w.length;j+=Math.round((.073+.26*rnd())*R)){
      const freq=(360+920*rnd())*TAU/R,decay=Math.exp(-1/((.008+.015*rnd())*R));
      let body=0,air=0,env=.2+.65*rnd();
      for(let k=0;k<2800;k++){
        const n=rnd()-.5;
        body+=.16*(n-body);air+=.71*(n-air);
        w[j+k]+=Math.min(1,k/35)*env*(.72*body+.42*air+.049*Math.sin(k*freq)+.029*Math.sin(k*freq*2.62));
        env*=decay;
      }
    }
    return level(w,.009,.13);
  }
  if(kind==='leaves') {
    for(let j=0;j<170;j++){
      const start=Math.floor(rnd()*R*1.5),amp=rnd()**3*.13;
      const phr=Math.sin(Math.PI*start/(R*1.5))**2;
      let slow=0,fast=0;
      const span=Math.floor((.015+rnd()*.12)*R);
      for(let k=0;k<span;k++){
        const n=rnd()-.5;
        slow+=.22*(n-slow);fast+=.81*(n-fast);
        w[start+k]+=(fast-slow)*amp*phr*Math.sin(Math.PI*k/span);
      }
    }
    return level(w,.009,.092);
  }
  if(kind==='insects'){
    // A wing stroke excites a short narrow band of noise; several strokes
    // form one quiet phrase, with a smaller answer at a second pitch.
    let t=.012;
    const hz=3140+variant*173;
    for(let phrase=0;phrase<3;phrase++){
      const base=hz*(phrase===2?1.10:1);
      const n=phrase===2?4:6+Math.floor(4*rnd());
      const pulse=.012+.01*rnd();
      for(let j=0;j<n;j++){
        const freq=(base+98*(rnd()-.5))*TAU/R,k0=Math.floor(t*R),damp=.982-.015*rnd();
        const a=2*Math.cos(freq)*damp,b=damp*damp;
        let u=0,v=0;
        const amount=(phrase===2?.43:.88)*(.52+rnd()*.44)*Math.sin(Math.PI*(j+.5)/n);
        const frames=Math.floor(R*pulse*.93);
        for(let k=0;k<frames;k++){
          const sample=a*u-b*v+rnd()-.5;
          v=u;u=sample;
          w[k0+k]+=sample*amount*Math.sin(Math.PI*k/(frames-1));
        }
        t+=pulse;
      }
      t+=phrase===0?.095+.061*rnd():.33+.24*rnd();
    }
    return level(w,.00168,.019);
  }
  let at=.01;
  const base=1480+rnd()*420;
  const contour=[[1,1.22,1.05],[1.19,.84,.96,1.28],[.92,1.13],[1.23,1.1,1.16,.91]][variant%4];
  const count=contour.length;
  for(let i=0;i<count;i++){
    const dur=.077+rnd()*.134;
    const hz=base*contour[i];
    const bend=.06+rnd()*.19,fall=-.22+rnd()*.38;
    const start=Math.round(at*R),span=Math.floor(dur*R),vol=.46+.45*rnd();
    let phase=0,breath=0;
    for(let t=0;t<span;t++) {
      const u=t/(span-1),s=t/R;
      const pitch=hz*(1+u*fall+Math.sin(u*Math.PI)*bend+.018*Math.sin(s*TAU*20));
      phase+=TAU*pitch/R;
      breath+=.35*(rnd()-.5-breath);
      const pulse=vol*Math.sin(u*Math.PI)**1.55;
      const sample=pulse*(Math.sin(phase)+.067*Math.sin(phase*2.007)+.23*breath);
      w[start+t]+=sample;
      if(start+t+1590<w.length)w[start+t+1590]+=.124*sample;
      if(start+t+3430<w.length)w[start+t+3430]+=.052*sample;
    }
    at+=dur+.03+rnd()*.064+(i===1&&count>3?.23:0);
  }
  return level(w,.006,.036);
}

export function createSoundField(ctx,plain,outside,layers) {
  // The three plain weather loops are the fallback if module workers fail.
  // Staying in settings/forest or music-only does not create spatial sources.

  // First prototype cost >60 ms on the movement frame when entering the
  // stream. Synthesize on a short-lived worker, not the animation thread.
  let cache=bufferCache.get(ctx);
  if(!cache){
    cache=new Map();bufferCache.set(ctx,cache);
    try{
      const worker=new Worker(new URL('./tan-sinh-waves.js',import.meta.url),{type:'module'});
      worker.onmessage=({data:{key,w}})=>{
        const b=ctx.createBuffer(1,w.length,R);b.getChannelData(0).set(w);cache.set(key,b);
      };
      worker.onerror=e=>{e.preventDefault();worker.terminate();cache.set('fallback',true);};
    }catch{cache.set('fallback',true);}
  }
  const targetCache=new WeakMap();
  function target(param,v,tolerance=.002,tau=.17) {
    if(!param||Math.abs((targetCache.get(param)??-100000)-v)<=tolerance)return;
    param.setTargetAtTime(v,ctx.currentTime,tau);targetCache.set(param,v);
  }
  function gain(destination,level=0) {
    const node=ctx.createGain();node.gain.value=level;node.connect(destination);return node;
  }
  const bed=gain(outside),live=gain(bed,1),sends=new Map(),voices=new Set();
  function send(kind,source) {
    const v=gain(bed),pan=ctx.createStereoPanner?.(),filter=ctx.createBiquadFilter?.();
    if(filter){filter.type='lowpass';filter.Q.value=-3;filter.frequency.value=6200;}
    let chain=source;
    if(filter)chain=chain.connect(filter);
    if(pan)chain=chain.connect(pan);
    chain.connect(v);
    sends.set(kind,{source,v,pan,filter});
  }
  function openWeather(){
    if(sends.size)return true;
    if(!cache.has('rain0')&&!cache.has('fallback'))return false;
    for(const {source,kind} of layers){
      const wave=cache.get(kind+'0');
      if(wave){
        const voice=ctx.createBufferSource();voice.buffer=wave;voice.loop=true;
        send(kind,voice);voice.start(ctx.currentTime);
      }else send(kind,source);
    }
    return true;
  }
  function set(kind,vol,pos,hz){
    const s=sends.get(kind);
    if(!s)return;
    target(s.v.gain,vol,.001,.16);target(s.pan?.pan,pos,.01,.105);
    target(s.filter?.frequency,hz,24,.19);
  }
  function event(kind,pan,level,variant) {
    const buffer=cache.get(kind+variant);
    if(!buffer)return;
    const n=ctx.createBufferSource(),p=ctx.createStereoPanner?.(),g=gain(live,level);
    n.buffer=buffer;
    if(p){p.pan.value=pan;n.connect(p).connect(g);}else n.connect(g);
    const cleanup=()=>{n.disconnect();p?.disconnect();g.disconnect();voices.delete(n)};
    n.onended=cleanup;voices.add(n);n.start(ctx.currentTime+.003);
  }

  const rand=seeded(0x142fac3+Math.floor(ctx.currentTime*R));
  let active=false,listener,paused=false,last=-1,nextCall=0,nextWind=0,nextDrop=0,lastStir=-10,stirs=0;
  function leave(immediate=false) {
    if(!active&&!immediate)return;
    active=false;listener=null;
    if(immediate){
      const t=ctx.currentTime;
      plain.gain.cancelScheduledValues(t);plain.gain.setValueAtTime(1,t);
      bed.gain.cancelScheduledValues(t);bed.gain.setValueAtTime(0,t);
      targetCache.delete(plain.gain);targetCache.delete(bed.gain);
      for(const v of voices)v.stop();
    }else{
      target(plain.gain,1,0,.20);target(bed.gain,0,0,.14);
    }
  }
  function dispose(){
    leave(true);
    for(const [kind,{source,v,pan,filter}] of sends){
      if(kind==='brook'||!layers.some(layer=>layer.source===source)){source.stop();source.disconnect();}
      else {try{source.disconnect(filter??pan??v);}catch{}}
      v.disconnect();pan?.disconnect();filter?.disconnect();
    }
    bed.disconnect();live.disconnect();
  }
  function frame(info,s){
    if(!info?.listener||!Number.isFinite(info.listener.x)||!Number.isFinite(info.listener.y)){leave();return;}
    if(!openWeather())return;
    const t=ctx.currentTime;
    listener=info.listener;
    if(!active){
      active=true;last=-1;nextCall=t+3+rand()*5;nextWind=t+1+rand()*4;
      target(plain.gain,0,0,.14);
    }
    const hold=!!(info.paused||info.ritual);
    if(t-last<.047&&hold===paused)return;
    last=t;paused=hold;
    const f=fieldAt(listener);
    const {phase,weather}=s,night=phase==='night',fog=weather==='fog',rain=weather==='rain',wet=weather==='drizzle';
    const breeze=rain?.47:wet?.36:fog?.14:weather==='cloudy'?.39:.29;
    const air=s.soundWind===false?0:breeze*(night?.63:1);
    const water=s.soundWater===false?0:fog?.72:night?.86:1;
    const wildlife=s.soundWildlife===false||rain?0:wet?.38:fog?.6:1;
    target(bed.gain,hold?.56:1,.001,.18);
    target(live.gain,hold?.33:1);
    const gust=1+.092*Math.sin(t*.42)+.072*Math.sin(t*.67+1.4);
    set('wind',air*gust*(1-.44*f.cover),f.rustlePan*.35,1800+1250*f.leaf-850*f.cover);
    set('rain',s.soundRain===false?0:(rain?.262:wet?.124:0)*(1-.35*f.cover),0,4300-2150*f.cover);
    const broad=.024+.133*f.water+.194*f.falls;
    set('water',water*broad,(f.waterPan*.13*f.water+f.fallPan*.194*f.falls)/broad,960+2200*f.water+1800*f.falls);
    // The extra close-water voice is connected only after reaching the banks.
    if(!sends.has('brook')&&water&&f.water>.005&&cache.has('brook0')) {
      const source=ctx.createBufferSource();source.buffer=cache.get('brook0');
      source.loop=true;send('brook',source);source.start(t);
    }
    set('brook',water*f.water**1.7*(1-.5*f.falls),f.waterPan,1800+3700*f.water);
    if(hold)return;
    if(t>=nextDrop&&(rain||wet)&&s.soundRain!==false&&f.cover>.19){
      nextDrop=t+1.88+rand()*(wet?4.5:1.8);
      event('eaves',f.roofPan,f.cover*(wet?.36:.52),Math.floor(rand()*3));
    }
    if(t>=nextWind){
      nextWind=t+3.5+rand()*7.6;
      if(f.leaf>.12&&air>0)event('leaves',f.rustlePan,air*f.leaf*2.4,Math.floor(rand()*3));
    }
    if(t>=nextCall){
      nextCall=t+(phase==='dawn'?4:night?6:8)+rand()*(night?11:13);
      if(!wildlife||info.distance<2.5)return;
      const insects=night||(phase==='dusk'&&rand()<.64);
      const sites=insects?[...wetlands,...canopy]:canopy;
      // Pick a single stationary stand. The reply comes after a genuine gap.
      const close=sites.filter(o=>distance(o,listener)<8.6);
      if(!close.length)return;
      const point=close[Math.floor(rand()*close.length)];
      event(insects?'insects':'birds',sourcePan(listener,point),
        wildlife*(.34+.66*near(distance(point,listener),9)),Math.floor(rand()*4));
    }
  }
  function scatter(){
    if(!active||paused||ctx.currentTime-lastStir<3||distance(bridge,listener)>2.25)return;
    lastStir=ctx.currentTime;event('scatter',sourcePan(listener,bridge),.76,stirs++%3);
  }
  return {frame,leave,dispose,scatter,get active(){return active;},
    get forgeReady(){return cache.has('forge2')||cache.has('fallback');},
    forgeBuffer:i=>cache.get('forge'+i)};
}
