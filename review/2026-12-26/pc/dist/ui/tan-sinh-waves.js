// Same-origin one-shot worker; never connected to the audio device.
// A dropped worker leaves the spatial wind, rain, falls and forge intact.
import {waterWave,lifeWave,weatherWave} from './tan-sinh-sound.js';
import {emberWave,contactWave} from './forge-audio.js';
for(let i=-1;i<3;i++){
  const w=i===-1?emberWave():contactWave(i);
  self.postMessage({key:'forge'+i,w},[w.buffer]);
}
for(const kind of ['wind','water','rain']){
  const w=weatherWave(kind);self.postMessage({key:kind+'0',w},[w.buffer]);
}
for(const [kind,n] of [['brook',1],['scatter',3],['leaves',3],['eaves',3],['birds',4],['insects',4]]){
  for(let variant=0;variant<n;variant++){
    const w=kind==='brook'||kind==='scatter'?waterWave(kind==='scatter',variant):lifeWave(kind,variant);
    self.postMessage({key:kind+variant,w},[w.buffer]);
  }
}
self.close();
