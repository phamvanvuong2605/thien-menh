import test from 'node:test';
import assert from 'node:assert/strict';
import {configureAudio,cue} from '../ui/audio.js';

test('âm nền đổi thời tiết tại chỗ, theo buổi, dừng khi ẩn hoặc tắt',t=>{
  const params=()=>({
    value:0,setValueAtTime(value){this.value=value;},
    setTargetAtTime(value){this.value=value;},exponentialRampToValueAtTime(value){this.value=value;}
  });
  const node=()=>({
    connect(target){this.target=target;return target;},
    disconnect(){this.target=null;},start(){},stop(){this.stopped=true;}
  });
  const loops=[],voices=[],buffers=[];
  let context,tick;
  class AudioMock {
    constructor(){context=this;this.state='suspended';this.destination=node();this.currentTime=0;}
    resume(){this.state='running';return Promise.resolve();}
    suspend(){this.state='suspended';return Promise.resolve();}
    createOscillator(){const voice={...node(),frequency:params()};voices.push(voice);return voice;}
    createGain(){return {...node(),gain:params()};}
    createBufferSource(){const loop=node();loops.push(loop);return loop;}
    createBuffer(channels,frames,rate) {
      const samples=new Float32Array(frames);
      buffers.push(samples);
      assert.equal(rate,22050);
      return {getChannelData:()=>samples};
    }
  }
  t.after(()=>{delete globalThis.AudioContext;delete globalThis.document;});
  globalThis.AudioContext=AudioMock;
  globalThis.document={hidden:false};
  t.mock.method(globalThis,'setInterval',fn=>{tick=fn;return 1;});
  t.mock.method(globalThis,'clearInterval',()=>{tick=null;});
  const settings={muted:false,ambience:'forest',volume:55,phase:'dawn',weather:'clear'};
  configureAudio(settings);
  assert.equal(context,undefined);
  configureAudio(settings,true);
  assert.equal(context.state,'running');
  assert.equal(loops.length,3);
  assert.ok(voices.some(v=>v.type==='sine'));
  const rainfall=loops[2].target.gain;
  assert.equal(rainfall.value,0);
  configureAudio({...settings,weather:'drizzle'});
  const gentle=rainfall.value;
  configureAudio({...settings,weather:'rain'});
  assert.ok(gentle>0&&rainfall.value>gentle);
  const fullWind=loops[0].target.gain.value;
  configureAudio({...settings,weather:'rain',cultivating:true,soundRain:false,soundBell:false});
  assert.equal(rainfall.value,0);
  assert.ok(loops[0].target.gain.value<fullWind);
  const withoutBell=voices.length;
  cue('focusBell');
  assert.equal(voices.length,withoutBell);
  configureAudio({...settings,weather:'rain',cultivating:true});
  cue('focusBell');
  assert.equal(voices.length,withoutBell+2);
  const before=voices.length;
  tick();
  assert.equal(voices.length,before);
  configureAudio({...settings,weather:'fog',phase:'night'});
  assert.equal(loops.length,3);
  assert.equal(rainfall.value,0);
  tick();
  assert.ok(voices.slice(before).every(v=>v.type==='triangle'));
  assert.ok(voices.length>before);
  for (const data of buffers) {
    assert.ok(data.every(value=>Number.isFinite(value)&&Math.abs(value)<1));
    assert.ok(data.some(value=>Math.abs(value)>.01));
  }
  document.hidden=true;
  configureAudio(settings);
  assert.equal(tick,null);
  assert.equal(context.state,'suspended');
  assert.ok(loops.every(loop=>loop.stopped&&!loop.target));
  document.hidden=false;
  configureAudio(settings);
  assert.equal(loops.length,6);
  assert.equal(buffers.length,3);
  configureAudio({...settings,ambience:'music'});
  assert.ok(loops.every(loop=>loop.stopped));
  configureAudio({...settings,muted:true});
  assert.equal(tick,null);
  assert.equal(context.state,'suspended');
});
