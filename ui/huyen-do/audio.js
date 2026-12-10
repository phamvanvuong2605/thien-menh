// Âm thanh tổng hợp tại chỗ (Web Audio) cho cả 5 cảnh TL2:
// - Cảnh 1: suối và lá trúc xào xạc; Cảnh 2: gió cao và nước nhỏ giọt;
// - Cảnh 3: gió lạnh và vòng đồng Thạch Vệ ngân thưa; Cảnh 4: gió sân kín và sương Huyền Độ Đàn;
// - Cảnh 5: gió thung lũng và nước kênh Mũi Kênh Tây.
// - Cross-fade êm khi chuyển cảnh; lắng dịu khi ngồi tĩnh tọa; tiếng bước chân đổi theo mặt đất (đá, đá ẩm, gỗ).
// - TUYỆT ĐỐI không khởi tạo hay phát âm thanh trước khi người chơi tương tác lần đầu.

const BASE_MASTER=.32;

export function createJourneyAudio() {
  let ctx=null,master=null,on=false;
  let windFilter=null,windGain=null;
  let streamGain=null,bambooGain=null,courtyardGain=null,canalGain=null,rainGain=null;
  let noiseBuf=null;
  let dripTimer=2.4,chimeTimer=4.2,lastScene='';

  function makeNoiseBuffer(c,seconds=3,brown=true) {
    const buf=c.createBuffer(1,c.sampleRate*seconds,c.sampleRate),d=buf.getChannelData(0);
    let last=0;
    for(let i=0;i<d.length;i++){
      const w=Math.random()*2-1;
      if(brown){
        last=(last+.022*w)/1.022;
        d[i]=last*3.1;
      }else{
        d[i]=w*.45;
      }
    }
    return buf;
  }

  function makeLoop(c,buf) {
    const src=c.createBufferSource();
    src.buffer=buf;
    src.loop=true;
    return src;
  }

  function build() {
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx)return false;
    ctx=new AudioCtx();
    master=ctx.createGain();
    master.gain.value=0;
    master.connect(ctx.destination);

    const brownBuf=makeNoiseBuffer(ctx,3,true);
    noiseBuf=makeNoiseBuffer(ctx,2,false);

    // 1. Gió núi (đổi tần số cắt theo độ cao từng cảnh)
    const wSrc=makeLoop(ctx,brownBuf);
    windFilter=ctx.createBiquadFilter();
    windFilter.type='lowpass';windFilter.frequency.value=340;windFilter.Q.value=.6;
    windGain=ctx.createGain();windGain.gain.value=0;
    wSrc.connect(windFilter).connect(windGain).connect(master);

    // 2. Suối Thanh Trúc (Cảnh 1)
    const sSrc=makeLoop(ctx,noiseBuf);
    const sFilt=ctx.createBiquadFilter();
    sFilt.type='bandpass';sFilt.frequency.value=1520;sFilt.Q.value=.68;
    streamGain=ctx.createGain();streamGain.gain.value=0;
    sSrc.connect(sFilt).connect(streamGain).connect(master);

    // 3. Lá trúc xào xạc có nhịp gió LFO chậm (Cảnh 1)
    const bSrc=makeLoop(ctx,noiseBuf);
    const bHigh=ctx.createBiquadFilter();
    bHigh.type='bandpass';bHigh.frequency.value=2650;bHigh.Q.value=1.5;
    const bMod=ctx.createGain();bMod.gain.value=.55;
    const lfo=ctx.createOscillator();lfo.type='sine';lfo.frequency.value=.24;
    const lfoDepth=ctx.createGain();lfoDepth.gain.value=.32;
    lfo.connect(lfoDepth).connect(bMod.gain);
    bambooGain=ctx.createGain();bambooGain.gain.value=0;
    bSrc.connect(bHigh).connect(bMod).connect(bambooGain).connect(master);

    // 4. Gió vọng sân đá & sương (Huyền Độ Đàn)
    const cSrc=makeLoop(ctx,brownBuf);
    const cFilt=ctx.createBiquadFilter();
    cFilt.type='bandpass';cFilt.frequency.value=215;cFilt.Q.value=2.0;
    courtyardGain=ctx.createGain();courtyardGain.gain.value=0;
    cSrc.connect(cFilt).connect(courtyardGain).connect(master);

    // 5. Nước kênh trầm (Mũi Kênh Tây)
    const kSrc=makeLoop(ctx,noiseBuf);
    const kFilt=ctx.createBiquadFilter();
    kFilt.type='bandpass';kFilt.frequency.value=940;kFilt.Q.value=.85;
    canalGain=ctx.createGain();canalGain.gain.value=0;
    kSrc.connect(kFilt).connect(canalGain).connect(master);

    // 6. Mưa
    const rSrc=makeLoop(ctx,noiseBuf);
    const rFilt=ctx.createBiquadFilter();
    rFilt.type='highpass';rFilt.frequency.value=1350;
    rainGain=ctx.createGain();rainGain.gain.value=0;
    rSrc.connect(rFilt).connect(rainGain).connect(master);

    wSrc.start();sSrc.start();bSrc.start();lfo.start();cSrc.start();kSrc.start();rSrc.start();
    return true;
  }

  function playDrip(strength) {
    if(!ctx||!on||ctx.state!=='running'||strength<.06)return;
    const now=ctx.currentTime;
    const base=840+Math.random()*280;
    const osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type='sine';
    osc.frequency.setValueAtTime(base,now);
    osc.frequency.exponentialRampToValueAtTime(base*1.62,now+.042);
    g.gain.setValueAtTime(.0001,now);
    g.gain.exponentialRampToValueAtTime(.055*strength,now+.008);
    g.gain.exponentialRampToValueAtTime(.0001,now+.11);
    osc.connect(g).connect(master);
    osc.start(now);osc.stop(now+.12);
  }

  function ringChime(strength) {
    if(!ctx||!on||ctx.state!=='running'||strength<.08)return;
    const now=ctx.currentTime;
    for(const [freq,amp] of [[264,.045],[542,.020]]){
      const osc=ctx.createOscillator(),g=ctx.createGain();
      osc.type='sine';osc.frequency.value=freq;
      g.gain.setValueAtTime(.0001,now);
      g.gain.exponentialRampToValueAtTime(amp*strength,now+.05);
      g.gain.exponentialRampToValueAtTime(.0001,now+2.6);
      osc.connect(g).connect(master);
      osc.start(now);osc.stop(now+2.7);
    }
  }

  function playFootstep(surface='stone') {
    if(!ctx||!on||ctx.state!=='running'||!noiseBuf)return;
    const now=ctx.currentTime;
    const jitter=.92+Math.random()*.16;

    // Nhịp va chạm lọc bandpass ngắn theo bề mặt
    const src=ctx.createBufferSource();
    src.buffer=noiseBuf;
    const filt=ctx.createBiquadFilter();
    const g=ctx.createGain();
    const isWood=surface==='wood';
    const isWet=surface==='wet-stone';

    filt.type='bandpass';
    filt.frequency.value=(isWood?340:isWet?1080:720)*jitter;
    filt.Q.value=isWood?2.1:isWet?1.2:1.6;

    g.gain.setValueAtTime(.0001,now);
    g.gain.exponentialRampToValueAtTime(isWood?.13:.11,now+.007);
    g.gain.exponentialRampToValueAtTime(.0001,now+(isWood?.075:.055));
    src.connect(filt).connect(g).connect(master);
    src.start(now,Math.random()*.8,.09);

    // Chạm trầm ấm cho đá/gỗ
    const thud=ctx.createOscillator(),tg=ctx.createGain();
    thud.type='triangle';
    thud.frequency.setValueAtTime((isWood?195:148)*jitter,now);
    thud.frequency.exponentialRampToValueAtTime(68,now+.048);
    tg.gain.setValueAtTime(.0001,now);
    tg.gain.exponentialRampToValueAtTime(isWood?.065:.042,now+.006);
    tg.gain.exponentialRampToValueAtTime(.0001,now+.052);
    thud.connect(tg).connect(master);
    thud.start(now);thud.stop(now+.058);

    // Ánh nước mảnh khi bước trên đá ẩm
    if(isWet){
      const wSrc=ctx.createBufferSource();
      wSrc.buffer=noiseBuf;
      const wf=ctx.createBiquadFilter();
      wf.type='highpass';wf.frequency.value=2500*jitter;
      const wg=ctx.createGain();
      wg.gain.setValueAtTime(.0001,now+.008);
      wg.gain.exponentialRampToValueAtTime(.048,now+.018);
      wg.gain.exponentialRampToValueAtTime(.0001,now+.062);
      wSrc.connect(wf).connect(wg).connect(master);
      wSrc.start(now+.006,Math.random()*.8,.07);
    }
  }

  return {
    get active(){return on;},
    get initialized(){return Boolean(ctx);},
    async enable() {
      if(!ctx&&!build())return false;
      await ctx.resume();
      on=true;
      master.gain.setTargetAtTime(BASE_MASTER,ctx.currentTime,.55);
      return true;
    },
    disable() {
      on=false;
      if(!ctx)return;
      master.gain.setTargetAtTime(0,ctx.currentTime,.25);
    },
    playFootstep,
    update(dt,mix,weather,meditateBlend=0) {
      if(!ctx||!on)return;
      const now=ctx.currentTime;
      const sceneChanged=mix.scene&&mix.scene!==lastScene;
      const tc=sceneChanged?.88:.42; // Nhạt chéo mượt ~0.9s khi đổi cảnh
      if(mix.scene)lastScene=mix.scene;

      const calm=Math.max(0,Math.min(1,meditateBlend));
      // Khi ngồi tĩnh tọa, âm thanh nền lắng xuống dịu êm hơn
      master.gain.setTargetAtTime(BASE_MASTER*(1-.38*calm),now,.55);

      const windFreq=(mix.scene==='c1-thach-ve'||mix.scene==='mui-kenh-tay'?490:mix.scene==='c1-loi-nuoc'?410:300)*(1-.22*calm);
      windFilter.frequency.setTargetAtTime(windFreq,now,tc);
      windGain.gain.setTargetAtTime((mix.wind||0)*.58,now,tc);
      streamGain.gain.setTargetAtTime((mix.stream||0)*.48,now,tc);
      bambooGain.gain.setTargetAtTime((mix.bamboo||0)*.34,now,tc);
      courtyardGain.gain.setTargetAtTime((mix.courtyard||0)*.50,now,tc);
      canalGain.gain.setTargetAtTime((mix.canal||0)*.46,now,tc);

      const rainAmt=weather==='rain'?.30:weather==='drizzle'?.14:0;
      rainGain.gain.setTargetAtTime(rainAmt,now,.45);

      if((mix.drip||0)>.06){
        dripTimer-=dt;
        if(dripTimer<=0){
          dripTimer=3.6+Math.random()*2.8;
          playDrip(mix.drip*(1-.25*calm));
        }
      }
      if((mix.chime||0)>.10){
        chimeTimer-=dt;
        if(chimeTimer<=0){
          chimeTimer=7.2+Math.random()*3.8;
          ringChime(mix.chime*(1-.30*calm));
        }
      }
    },
    suspend(){if(ctx&&ctx.state==='running')ctx.suspend();},
    resume(){if(ctx&&on&&ctx.state==='suspended')ctx.resume();}
  };
}
