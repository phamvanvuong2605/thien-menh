import {createForgeMix} from './forge-audio.js';
import {createSoundField} from './tan-sinh-sound.js';
let outside,plain,forge,field;
let audio, master, melodyBus, wildlifeBus, interval;
let layers=[], score=0, armed=false, mixKey='';
let settings={muted:true,volume:55,ambience:'off',phase:'day',weather:'clear'};
const melodies=[[220,329.63,440],[196,293.66,392],[174.61,261.63,349.23],[196,293.66,440]];

// Relative gains for three independently looping synthesized outdoor textures.
const weatherMix={
  clear:{wind:.25,water:.23,rain:0,wildlife:1},
  cloudy:{wind:.46,water:.21,rain:0,wildlife:.72},
  drizzle:{wind:.38,water:.28,rain:.22,wildlife:.46},
  rain:{wind:.72,water:.36,rain:.76,wildlife:0},
  fog:{wind:.10,water:.16,rain:0,wildlife:.34}
};

function gainBus(destination) {
  const node=audio.createGain();
  node.gain.value=0;
  node.connect(destination);
  return node;
}

function tone(frequency,at,duration,volume,type='sine',destination=master,endFrequency=frequency) {
  const voice=audio.createOscillator();
  const gain=audio.createGain();
  voice.type=type;
  voice.frequency.setValueAtTime(frequency,at);
  if (endFrequency!==frequency) voice.frequency.exponentialRampToValueAtTime(endFrequency,at+duration);
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(volume,at+Math.min(.045,duration*.22));
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  voice.connect(gain).connect(destination);
  voice.onended=()=>{voice.disconnect();gain.disconnect();};
  voice.start(at);
  voice.stop(at+duration+.01);
}

const loopBuffers=new Map();
function loopBuffer(kind,seconds) {
  if (loopBuffers.has(kind)) return loopBuffers.get(kind);
  const rate=22050;
  const frames=Math.round(rate*seconds);
  const overlap=800;
  const raw=new Float32Array(frames+overlap);
  let low=0,medium=0,last=0,patter=0;
  for (let i=0;i<raw.length;i++) {
    const noise=Math.random()*2-1;
    low+=.009*(noise-low);
    medium+=.22*(noise-medium);
    if (kind==='wind') {
      const gust=.70+.18*Math.sin(i*.00013)+.12*Math.sin(i*.00027);
      raw[i]=gust*(low*1.8+medium*.035);
    } else if (kind==='water') {
      const eddy=.65+.22*Math.sin(i*.00051)+.12*Math.sin(i*.00092);
      raw[i]=eddy*((medium-low)*.54+noise*.055);
    } else {
      patter*=.991;
      if (Math.random()<.0016) patter+=Math.random()*.43;
      const splash=(.09+patter)*(noise-last*.46)+.25*medium;
      raw[i]=splash/(1+Math.abs(splash)*.65);
    }
    last=noise;
  }
  const buffer=audio.createBuffer(1,frames,rate);
  const output=buffer.getChannelData(0);
  output.set(raw.subarray(0,frames));
  for (let i=0;i<overlap;i++) {
    const blend=i/overlap;
    output[i]=raw[frames+i]*(1-blend)+raw[i]*blend;
  }
  loopBuffers.set(kind,buffer);
  return buffer;
}

function startNature() {
  for (const [kind,duration] of [['wind',6.7],['water',5.3],['rain',4.7]]) {
    const source=audio.createBufferSource();
    source.buffer=loopBuffer(kind,duration);
    source.loop=true;
    const bus=gainBus(plain);
    source.connect(bus);
    source.start();
    layers.push({kind,source,bus});
  }
}
function stopNature() {
  field?.dispose();field=null;
  for (const {source,bus} of layers) {
    source.stop();source.disconnect();bus.disconnect();
  }
  layers=[];
}

function playAmbience() {
  if (!audio||audio.state!=='running'||document.hidden||settings.muted) return;
  const at=audio.currentTime+.06;
  const verse=melodies[score%melodies.length];
  score++;
  if (['both','music'].includes(settings.ambience)) {
    verse.forEach((note,i)=>tone(note,at+i*.62,2.2,.035,'sine',melodyBus));
  }
  const mix=weatherMix[settings.weather]??weatherMix.clear;
  if (!layers.length||mix.wildlife===0||field?.active) return;
  if (settings.phase==='night'||(settings.phase==='dusk'&&score%2===0)) {
    // A short stridulation phrase rather than a continuous high tone.
    const base=2720+(score%3)*95;
    for(let i=0;i<4;i++) tone(base,at+.09*i,.064,.006,'triangle',wildlifeBus,base+95);
  } else {
    const every=settings.phase==='dawn'?1:settings.phase==='dusk'?4:3;
    if (score%every!==0) return;
    const base=1450+(score%4)*130;
    tone(base,at,.15,.017,'sine',wildlifeBus,base*1.34);
    tone(base*1.22,at+.20,.20,.013,'sine',wildlifeBus,base*.91);
    if (settings.phase==='dawn'&&score%2===1) tone(base*.82,at+.68,.16,.009,'sine',wildlifeBus,base*1.08);
  }
}

function applyMix(active) {
  const nature=active&&['both','forest'].includes(settings.ambience);
  const musical=active&&['both','music'].includes(settings.ambience);
  const key=[active,settings.volume,settings.ambience,settings.phase,settings.weather,settings.cultivating,settings.soundWind,settings.soundWater,settings.soundRain,settings.soundWildlife].join('/');
  if (mixKey===key) return;
  const mix=weatherMix[settings.weather]??weatherMix.clear;
  if (nature&&!layers.length) startNature();
  if (!nature&&layers.length) stopNature();
  const at=audio.currentTime;
  const sources={wind:settings.soundWind,water:settings.soundWater,rain:settings.soundRain};
  for (const {kind,bus} of layers) {
    const nightWind=(kind==='wind'&&settings.phase==='night') ? .67 : 1;
    const quiet=settings.cultivating?(kind==='water'?.91:.57):1;
    bus.gain.setTargetAtTime(sources[kind]===false?0:mix[kind]*nightWind*quiet,at,.32);
  }
  master.gain.setTargetAtTime(active?settings.volume/100:0,at,.045);
  melodyBus.gain.setTargetAtTime(musical?(settings.cultivating?.48:1):0,at,.045);
  wildlifeBus.gain.setTargetAtTime(nature&&settings.soundWildlife!==false?mix.wildlife*(settings.cultivating?.46:1):0,at,.045);
  if ((nature||musical)&&!interval) {
    score=0;
    playAmbience();
    interval=setInterval(playAmbience,3300);
  }
  if (!nature&&!musical&&interval) {
    clearInterval(interval);
    interval=null;
  }
  mixKey=key;
}

export function configureAudio(next,gesture=false) {
  settings=next;
  const active=!settings.muted&&!document.hidden;
  if (gesture&&active) armed=true;
  if (!armed||(!audio&&!active)) return;
  try {
    if (!audio) {
      audio=new AudioContext();
      master=gainBus(audio.destination);
      outside=gainBus(master);outside.gain.value=1;
      melodyBus=gainBus(master);
      plain=gainBus(outside);plain.gain.value=1;
      wildlifeBus=gainBus(plain);
    }
    if (active&&audio.state!=='running') void audio.resume().catch(()=>{});
    if (!active&&audio.state!=='suspended') void audio.suspend().catch(()=>{});
    if(!active||!forgeAllowed()){forge?.leave(true);field?.leave(true);}
    applyMix(active);
  } catch { /* Visual feedback remains available on devices without Web Audio. */ }
}

const combatNoise={
  'rite-wind':[.65,.07,.18,.11],swing:[.15,.20,.07,.16],impact:[.075,.29,.13,.1],hurt:[.16,.13,.19,.1],
  gale:[.24,.15,.09,.18],flash:[.23,.19,.05,.29],footstep:[.08,.17,.22,.064],dash:[.12,.21,.10,.20],
  'ward-impact':[.11,.19,.25,.17],threat:[.31,.19,.33,.10],thunder:[.49,.34,.53,.36],frost:[.33,.18,.035,.54],ward:[.22,.12,.14,.09]
};
const attackBuffers=new Map();
function attackTexture(kind,at){
  const recipe=combatNoise[kind];
  if(!recipe)return;
  let buffer=attackBuffers.get(kind);
  if(!buffer){
    const [duration,volume,low,high]=recipe;
    buffer=audio.createBuffer(1,Math.round(22050*duration),22050);
    const wave=buffer.getChannelData(0);
    let bass=0,previous=0;
    for(let i=0;i<wave.length;i++){
      const p=i/wave.length,n=Math.random()*2-1;
      bass+=.027*(n-bass);
      const envelope=Math.min(1,p*42)*Math.pow(1-p,kind==='thunder'?1.7:2.9);
      const crunch=kind==='frost'?.3+.7*Math.abs(Math.sin(i*.033)):1;
      wave[i]=(bass*low*4+(n-previous*.61)*high)*volume*envelope*crunch;
      previous=n;
    }
    attackBuffers.set(kind,buffer);
  }
  const voice=audio.createBufferSource();
  voice.buffer=buffer;voice.connect(master);
  voice.onended=()=>voice.disconnect();
  voice.start(at);
}

export function cue(kind) {
  if (!master||document.hidden||settings.muted||(kind==='focusBell'&&settings.soundBell===false)) return;
  const notes={
    click:[340],reward:[440,659.25,880],level:[392,523.25,659.25,783.99],
    chest:[329.63,440,587.33,880],landmark:[493.88,659.25],greet:[392,523.25],strike:[150,222],swing:[390,185],gale:[285,570,855],flash:[774,482,261],impact:[102,244],hurt:[123,84],ward:[520,777],victory:[392,523.25,783.99,1046.5],thunder:[56,81,51],frost:[1210,1815,743],rite:[330,495,660,990],'rite-wind':[148,216],focusBell:[528,792],footstep:[],dash:[214],'ward-impact':[410,660],threat:[58,83]
  }[kind];
  if (!notes) return;
  try{
    const at=audio.currentTime+.005;
    attackTexture(kind,at);
    notes.forEach((note,i)=>tone(note,at+i*.082,kind==='click'?.12:kind==='focusBell'?.65:.28,kind==='click'?.045:kind==='focusBell'?.035:.09,['strike','swing','impact','hurt','thunder'].includes(kind)?'triangle':'sine'));
  }catch{/* Audio device failures must leave the interaction available. */}
}

function forgeAllowed() {
  return !settings.muted&&!document.hidden&&!settings.cultivating&&settings.volume>0
    && ['forest','both'].includes(settings.ambience)
    && [settings.soundRain,settings.soundWind,settings.soundWater,settings.soundWildlife].some(v=>v!==false);
}
// Called only by the village renderer. Never creates or resumes a context.
export function forgeFrame(info) {
  if(!master||audio.state!=='running'||!forgeAllowed())return;
  try {
    if(info?.listener&&layers.length) {
      (field??=createSoundField(audio,plain,outside,layers)).frame(info,settings);
    }else field?.leave();
    if(!forge&&(!info?.active||(field&&!field.forgeReady)))return;
    (forge??=createForgeMix(audio,master,outside,field?.forgeBuffer)).frame(info,settings);
  } catch { /* A device without Web Audio must retain village control. */ }
}


// The life simulation is the only source of this cue; no input polling.
// Water preference, app mute, focus and the field's own local cooldown apply.
export function waterStir() {
  if(!field?.active||settings.soundWater===false||!forgeAllowed()||audio.state!=='running')return;
  try{field.scatter();}catch{/* The visual ripple is sufficient. */}
}
