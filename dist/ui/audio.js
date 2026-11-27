let audio, master, forest, music, score;
let settings={muted:true,volume:55,ambience:'off'};
let armed=false;
const melodies=[[220,329.63,440],[196,293.66,392],[174.61,261.63,349.23],[196,293.66,440]];

function tone(frequency, at, duration, volume, type='sine') {
  const voice=audio.createOscillator();
  const gain=audio.createGain();
  voice.type=type;
  voice.frequency.value=frequency;
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(volume,at+.045);
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  voice.connect(gain).connect(master);
  voice.start(at);
  voice.stop(at+duration+.025);
}
function startForest() {
  const duration=4;
  const buffer=audio.createBuffer(1,audio.sampleRate*duration,audio.sampleRate);
  const samples=buffer.getChannelData(0);
  let wind=0,stream=0;
  for (let i=0;i<samples.length;i++) {
    const noise=Math.random()*2-1;
    wind=.996*wind+.004*noise;
    stream=.75*stream+.25*noise;
    const phase=i/samples.length*2*Math.PI;
    const seam=Math.min(1,i/800,(samples.length-i-1)/800);
    samples[i]=seam*(wind*(.6+.35*Math.sin(phase))+.043*stream);
  }
  forest=audio.createBufferSource();
  forest.buffer=buffer;
  forest.loop=true;
  forest.connect(master);
  forest.start();
}
function playAmbience() {
  if (!audio || audio.state!=='running' || document.hidden || settings.muted) return;
  const now=audio.currentTime+.045;
  const verse=melodies[(score++)%melodies.length];
  if (['both','music'].includes(settings.ambience)) verse.forEach((note,i)=>tone(note,now+i*.62,2.2,.035));
  if (['both','forest'].includes(settings.ambience) && score%3===0) {
    tone(1260,now+2, .2, .014);
    tone(1510,now+2.23, .14, .012);
  }
}
export function configureAudio(next,gesture=false) {
  settings=next;
  if (gesture && !settings.muted) armed=true;
  if (!armed || (!audio && (settings.muted||document.hidden))) return;
  try {
    if (!audio) {
      audio=new AudioContext();
      master=audio.createGain();
      master.gain.value=0;
      master.connect(audio.destination);
    }
    master.gain.setTargetAtTime(settings.muted?0:settings.volume/100,audio.currentTime,.045);
    const active=!settings.muted&&!document.hidden;
    if (active) void audio.resume().catch(()=>{});
    else void audio.suspend().catch(()=>{});
    const nature=active&&['both','forest'].includes(settings.ambience);
    if (nature && !forest) startForest();
    if (!nature && forest) { forest.stop(); forest.disconnect(); forest=null; }
    const scoreOn=active&&settings.ambience!=='off';
    if (scoreOn && !music) {
      score=0;
      playAmbience();
      music=setInterval(playAmbience,3300);
    }
    if (!scoreOn && music) { clearInterval(music); music=null; }
  } catch { /* Sound is optional. */ }
}
export function cue(kind) {
  if (!audio || document.hidden || settings.muted) return;
  const notes={
    click:[340], reward:[440,659.25,880], level:[392,523.25,659.25,783.99],
    chest:[329.63,440,587.33,880], strike:[150,222]
  }[kind];
  if (!notes) return;
  const at=audio.currentTime+.015;
  notes.forEach((note,i)=>tone(note,at+i*.082,kind==='click'?.12:.28,kind==='click'?.045:.09,i===0&&kind==='strike'?'triangle':'sine'));
}
