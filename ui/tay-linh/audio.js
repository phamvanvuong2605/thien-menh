// Gió núi và tiếng nước tổng hợp tại chỗ. Mặc định tắt: không tạo AudioContext cho tới khi người chơi bấm bật.
export function createAudio() {
  let ctx=null,master=null,wind=null,water=null,on=false;
  const noise=(c,seconds=3)=>{
    const buffer=c.createBuffer(1,c.sampleRate*seconds,c.sampleRate),d=buffer.getChannelData(0);
    let last=0;
    for(let i=0;i<d.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3.2;}
    const src=c.createBufferSource();src.buffer=buffer;src.loop=true;return src;
  };
  function build() {
    ctx=new AudioContext();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const w=noise(ctx),wf=ctx.createBiquadFilter();wf.type='lowpass';wf.frequency.value=420;
    wind=ctx.createGain();wind.gain.value=.5;w.connect(wf).connect(wind).connect(master);
    const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.07;lg.gain.value=180;lfo.connect(lg).connect(wf.frequency);
    const n=noise(ctx,2),nf=ctx.createBiquadFilter();nf.type='bandpass';nf.frequency.value=1800;nf.Q.value=.6;
    water=ctx.createGain();water.gain.value=.1;n.connect(nf).connect(water).connect(master);
    w.start();n.start();lfo.start();
  }
  return {
    get active(){return on;},
    async enable() {
      if(!ctx)build();
      await ctx.resume();on=true;
      master.gain.setTargetAtTime(.55,ctx.currentTime,.6);
    },
    disable() {
      on=false;
      if(!ctx)return;
      master.gain.setTargetAtTime(0,ctx.currentTime,.25);
    },
    // Gần suối và thôn nghe nước nhiều, lên cao nghe gió nhiều.
    setHeight(y) {
      if(!ctx||!on)return;
      const low=Math.min(1,Math.max(0,(y-.45)/.45));
      water.gain.setTargetAtTime(.04+.30*low,ctx.currentTime,.5);
      wind.gain.setTargetAtTime(.25+.55*(1-low),ctx.currentTime,.5);
    },
    suspend(){if(ctx&&ctx.state==='running')ctx.suspend();},
    resume(){if(ctx&&on&&ctx.state==='suspended')ctx.resume();}
  };
}
