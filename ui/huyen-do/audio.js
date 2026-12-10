// Âm thanh tổng hợp tại chỗ cho 3 chặng TL2: gió núi, suối chảy, mưa và tiếng vòng đồng khẽ ở Bậc Thạch Vệ / Đàn Nội.
// Mặc định tắt hoàn toàn cho tới khi người chơi bật.

export function createJourneyAudio() {
  let ctx=null,master=null,windGain=null,waterGain=null,rainGain=null,on=false,chimeLevel=0,chimeTimer=0;

  function makeNoise(c,seconds=3) {
    const buf=c.createBuffer(1,c.sampleRate*seconds,c.sampleRate),d=buf.getChannelData(0);
    let last=0;
    for(let i=0;i<d.length;i++){last=(last+.022*(Math.random()*2-1))/1.022;d[i]=last*3.2;}
    const src=c.createBufferSource();src.buffer=buf;src.loop=true;return src;
  }

  function build() {
    ctx=new AudioContext();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);

    const w=makeNoise(ctx,3),wf=ctx.createBiquadFilter();
    wf.type='lowpass';wf.frequency.value=380;
    windGain=ctx.createGain();windGain.gain.value=.3;
    w.connect(wf).connect(windGain).connect(master);

    const s=makeNoise(ctx,2),sf=ctx.createBiquadFilter();
    sf.type='bandpass';sf.frequency.value=1650;sf.Q.value=.7;
    waterGain=ctx.createGain();waterGain.gain.value=.1;
    s.connect(sf).connect(waterGain).connect(master);

    const r=makeNoise(ctx,2),rf=ctx.createBiquadFilter();
    rf.type='highpass';rf.frequency.value=1200;
    rainGain=ctx.createGain();rainGain.gain.value=0;
    r.connect(rf).connect(rainGain).connect(master);

    w.start();s.start();r.start();
  }

  function ringChime(strength) {
    if(!ctx||!on||ctx.state!=='running'||strength<.08)return;
    const now=ctx.currentTime;
    for(const [freq,amp] of [[276,.055],[562,.024]]){
      const osc=ctx.createOscillator(),g=ctx.createGain();
      osc.type='sine';osc.frequency.value=freq;
      g.gain.setValueAtTime(.0001,now);
      g.gain.exponentialRampToValueAtTime(amp*strength,now+.04);
      g.gain.exponentialRampToValueAtTime(.0001,now+2.4);
      osc.connect(g).connect(master);
      osc.start(now);osc.stop(now+2.5);
    }
  }

  return {
    get active(){return on;},
    async enable() {
      if(!ctx)build();
      await ctx.resume();
      on=true;
      master.gain.setTargetAtTime(.55,ctx.currentTime,.5);
    },
    disable() {
      on=false;
      if(!ctx)return;
      master.gain.setTargetAtTime(0,ctx.currentTime,.25);
    },
    update(dt,mix,weather) {
      if(!ctx||!on)return;
      const now=ctx.currentTime;
      windGain.gain.setTargetAtTime(mix.wind*.65,now,.4);
      waterGain.gain.setTargetAtTime((mix.stream||mix.canal||0)*.55,now,.4);
      const rainAmt=weather==='rain'?.34:weather==='drizzle'?.16:0;
      rainGain.gain.setTargetAtTime(rainAmt,now,.4);
      chimeLevel=mix.chime;
      if(chimeLevel>.12){
        chimeTimer+=dt;
        if(chimeTimer>6.5){chimeTimer=0;ringChime(chimeLevel);}
      }
    },
    suspend(){if(ctx&&ctx.state==='running')ctx.suspend();},
    resume(){if(ctx&&on&&ctx.state==='suspended')ctx.resume();}
  };
}
