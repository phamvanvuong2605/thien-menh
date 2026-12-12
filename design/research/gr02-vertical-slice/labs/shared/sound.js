// Sound Bible thực thi: công thức âm thanh tổng hợp cho Vách Thợ.
// Mọi hàm nhận (ctx, out, t, opts) và chỉ lập lịch trên đồng hồ âm thanh (ctx.currentTime),
// nên chạy được cả trong AudioContext lẫn OfflineAudioContext (dùng để phân tích).
import {rng} from './noise.js';

const noiseCache=new WeakMap();
function noiseBuffer(ctx,seconds=2,seed=7){
  let per=noiseCache.get(ctx);if(!per){per=new Map();noiseCache.set(ctx,per);}
  const key=seconds+':'+seed;if(per.has(key))return per.get(key);
  const r=rng(seed),len=Math.floor(ctx.sampleRate*seconds),b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=r()*2-1;
  per.set(key,b);return b;
}
function noiseSrc(ctx,t,dur,seed=7){
  const s=ctx.createBufferSource();s.buffer=noiseBuffer(ctx,Math.max(1,Math.ceil(dur+.5)),seed);
  s.start(t,(seed%13)*.037);s.stop(t+dur+.05);return s;
}
function env(ctx,t,{a=.002,peak=1,hold=0,tau=.3,end},target){
  // gain mặc định = 1 TRƯỚC sự kiện tự động hóa đầu tiên → phải đặt 0 ngay, nếu không nguồn bật sớm sẽ lọt nguyên biên độ.
  const g=ctx.createGain();g.gain.value=0;g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(peak,t+a);
  if(hold)g.gain.setValueAtTime(peak,t+a+hold);
  g.gain.setTargetAtTime(0,t+a+hold,tau);
  if(target)g.connect(target);
  return g;
}
function panNode(ctx,pan,out){
  if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan||0));p.connect(out);return p;}
  return out;
}

// ---------- Không gian: phản xạ hang và hố sụt ----------
// IR tự sinh: nhiễu hai kênh × suy giảm mũ, phần cao tắt nhanh hơn phần thấp (vách đá ướt hút cao tần),
// cộng vài phản xạ sớm rời rạc từ vách đối diện.
export function makeSpace(ctx,{rt=1.1,early=[.031,.067,.118],earlyGain=.35,hiDamp=2.2,seed=3}={}){
  const len=Math.floor(ctx.sampleRate*(rt*1.4+.1)),buf=ctx.createBuffer(2,len,ctx.sampleRate),r=rng(seed);
  const k=6.91/rt; // biên độ giảm 60 dB sau rt giây
  for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch);let lp=0;
    for(let i=0;i<len;i++){
      const t=i/ctx.sampleRate,w=r()*2-1;
      lp+= (w-lp)*.12; // nhánh thấp
      const hi=w-lp;
      d[i]=(lp*2.2*Math.exp(-k*t)+hi*.55*Math.exp(-k*hiDamp*t))*(t<.004?t/.004:1);
    }
    early.forEach((e,j)=>{const i=Math.floor((e+(ch?.004*(j+1):0))*ctx.sampleRate);if(i<len)d[i]+=earlyGain*(j%2?-1:1)/(j+1);});
  }
  // Chuẩn hóa thủ công: tổng bình phương IR = 1 (mỗi kênh) → vang có độ lợi dự đoán được.
  // (normalize=true của trình duyệt cho độ lợi khó kiểm soát với IR có xung phản xạ sớm.)
  for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let e=0;for(let i=0;i<d.length;i++)e+=d[i]*d[i];const k2=1/Math.sqrt(e||1);for(let i=0;i<d.length;i++)d[i]*=k2;}
  const conv=ctx.createConvolver();conv.normalize=false;conv.buffer=buf;
  return conv;
}

// Bus chuẩn: khô + vang, có bộ nén mềm ở cuối để không bao giờ vỡ tiếng.
export function makeBus(ctx,dest=ctx.destination,{rt=1.1,wet=.32,space}={}){
  const master=ctx.createGain();master.gain.value=.5; // chừa ~6 dB khoảng trống cho đỉnh
  const comp=ctx.createDynamicsCompressor();
  // Chỉ là bộ chặn an toàn: ngưỡng cao để bù gain tự động của DynamicsCompressorNode gần như bằng 0 (~+1,7 dB).
  comp.threshold.value=-3;comp.knee.value=0;comp.ratio.value=20;comp.attack.value=.002;comp.release.value=.15;
  master.connect(comp);comp.connect(dest);
  const dry=ctx.createGain();dry.connect(master);
  const send=ctx.createGain();send.gain.value=wet;
  const verb=space||makeSpace(ctx,{rt});
  const ret=ctx.createGain();ret.gain.value=1;
  send.connect(verb);verb.connect(ret);ret.connect(master);
  const cave=makeSpace(ctx,{rt:2.1,early:[.045,.09,.16,.23],earlyGain:.25,hiDamp:2.8,seed:11});
  const caveSend=ctx.createGain();caveSend.gain.value=0;caveSend.connect(cave);cave.connect(master);
  // input: nút để nối nguồn; mỗi nguồn tự chia khô/vang qua voice()
  return {master,comp,dry,send,caveSend,
    voice(pan=0,wetAmt=1,caveAmt=0){
      const g=ctx.createGain(),p=panNode(ctx,pan,g);
      g.connect(dry);
      if(wetAmt){const w=ctx.createGain();w.gain.value=wetAmt;g.connect(w);w.connect(send);}
      if(caveAmt){const c=ctx.createGain();c.gain.value=caveAmt;g.connect(c);c.connect(cave);}
      return p;
    }};
}

// ---------- Minh thạch ----------
// Tỷ lệ mode: lấy từ thanh tự do hai đầu (1 : 2,756 : 5,404) và chèn thêm hai mode "bản đá"
// (2,32 và 4,1) để đá nghe dày hơn chuông. Mode cao tắt nhanh hơn (tau ~ ratio^-1.25).
const STONE_MODES=[[1,1],[2.32,.42],[2.756,.55],[4.1,.22],[5.404,.18]];
export function stoneStrike(ctx,out,t,{f0=520,gain=.5,tau=1.1,bright=.6,seed=1}={}){
  const r=rng(seed),bus=ctx.createGain();bus.gain.value=gain;bus.connect(out);
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600+bright*3800;lp.Q.value=.5;lp.connect(bus);
  for(const [ratio,amp] of STONE_MODES){
    const f=f0*ratio*(1+(r()-.5)*.012);
    if(f>9000)continue;
    const o=ctx.createOscillator();o.frequency.value=f;
    const tt=tau*Math.pow(ratio,-1.25)*(.85+r()*.3);
    const e=env(ctx,t,{a:.0015,peak:amp*(ratio>2?bright+.2:1),tau:tt/3},lp);
    o.connect(e);o.start(t);o.stop(t+tt*2.4+.1);
  }
  // Tiếp xúc: tiếng "tách" rất ngắn của vật gõ, lọc dải.
  const n=noiseSrc(ctx,t,.06,seed+3),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2400+bright*1500;bp.Q.value=1.1;
  n.connect(bp);bp.connect(env(ctx,t,{a:.0008,peak:.35,tau:.008},bus));
  return t+tau*2.4;
}

// Tiếng về: cùng chất đá, nhưng thấp hơn ~quãng ba thứ, tối hơn, và NỞ ra chậm (bloom).
// Bloom là quy luật vật lý của minh thạch: tiếng về không bao giờ "gõ", nó dâng lên.
// Hệ quả thiết kế: hai tiếng về lệch nhau < ~0,35 nhịp chồng vào nhau thành một khối, không thành hai cú gõ.
export const BLOOM=.45;
export function echoReturn(ctx,out,t,{f0=520,gain=.42,bloom=BLOOM,sustain=1.3,seed=2,whisper=false}={}){
  const r=rng(seed),bus=ctx.createGain(),f=f0*.84;
  bus.gain.setValueAtTime(0,t);
  // đường bao nâng-cos: không có cạnh gắt
  const steps=24;for(let i=1;i<=steps;i++){const x=i/steps;bus.gain.linearRampToValueAtTime(gain*(.5-.5*Math.cos(Math.PI*x)),t+bloom*x);}
  bus.gain.setTargetAtTime(0,t+bloom+sustain*.35,sustain/2.2);
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;lp.Q.value=.3;lp.connect(bus);bus.connect(out);
  if(whisper){
    // lời khẽ về: hơi thở có hai vùng cộng hưởng, không thành chữ
    const n=noiseSrc(ctx,t,bloom+sustain*2,seed);
    [[620,.9,5],[1450,.55,7]].forEach(([fq,a,q])=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=fq*(1+(r()-.5)*.05);b.Q.value=q;const g=ctx.createGain();g.gain.value=a*1.6;n.connect(b);b.connect(g);g.connect(lp);});
  }
  for(const [ratio,amp] of STONE_MODES.slice(0,4)){
    const o=ctx.createOscillator();o.frequency.value=f*ratio*(1+(r()-.5)*.006);
    const g=ctx.createGain();g.gain.value=amp*(whisper?.35:1)*(ratio>2?.6:1);
    o.connect(g);g.connect(lp);o.start(t);o.stop(t+bloom+sustain*3);
  }
  return t+bloom+sustain*3;
}

// Hợp Hưởng: khi k tiếng về chồng nhau, sinh "tiếng ngân" — một bội âm chung, có nhịp phách rất chậm.
// spread: độ lệch thực tế (giây). Hợp càng khít, tiếng ngân càng sạch; lệch nhiều thì phách nhanh hơn (tín hiệu "gần hợp").
export function resonance(ctx,out,t,{f0=196,k=3,spread=0,tau=.35,gain=.32}={}){
  const tight=Math.max(0,1-spread/Math.max(.05,tau)),bus=ctx.createGain();bus.connect(out);
  const dur=1.6+k*.6;
  bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(gain*(.4+.6*tight)*Math.min(1,.55+k*.15),t+.35);
  bus.gain.setTargetAtTime(0,t+.35+dur*.4,dur/2.5);
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900+k*250;lp.connect(bus);
  const beat=.6+(1-tight)*5.5; // Hz
  if(tight<.999){ // gần hợp: chập chờn (tremolo) rõ tai — "suýt", không phải lỗi
    const lfo=ctx.createOscillator();lfo.frequency.value=beat;const depth=ctx.createGain();depth.gain.value=.45*(1-tight);
    const trem=ctx.createGain();trem.gain.value=1;lfo.connect(depth);depth.connect(trem.gain);
    bus.disconnect();bus.connect(trem);trem.connect(out);lfo.start(t);lfo.stop(t+dur*2.2+.4);
  }
  [[1,1],[2,.35],[3,.12]].forEach(([h,a])=>{
    [-1,1].forEach(sgn=>{const o=ctx.createOscillator();o.frequency.value=f0*h+sgn*beat/2;const g=ctx.createGain();g.gain.value=a*.5;o.connect(g);g.connect(lp);o.start(t);o.stop(t+dur*2.2+.4);});
  });
  // nền trầm: một cái "thở ra" của núi
  const sub=ctx.createOscillator();sub.frequency.value=f0/2;const sg=env(ctx,t,{a:.4,peak:.25*tight*(k>=3?1:.4),tau:.8},lp);sub.connect(sg);sub.start(t);sub.stop(t+4);
  return t+dur*2.2;
}

// ---------- Đục đá ----------
// Ba lớp: (1) búa chạm đục: kim loại ngắn; (2) đục cắn đá: thân trầm; (3) mạt đá rơi lách tách sau đó.
export function chiselStrike(ctx,out,t,{heavy=false,gain=.6,seed=5}={}){
  const r=rng(seed),bus=ctx.createGain();bus.gain.value=gain;bus.connect(out);
  // 1. kim loại
  const mf=2150+r()*180;[[1,.5,.05],[2.76,.22,.025],[5.4,.08,.012]].forEach(([ratio,a,tt])=>{const o=ctx.createOscillator();o.frequency.value=mf*ratio;const e=env(ctx,t,{a:.0006,peak:a*(heavy?1:.75),tau:tt*(heavy?1.3:1)});const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7000;o.connect(e);e.connect(lp);lp.connect(bus);o.start(t);o.stop(t+.4);});
  // 2. thân đá
  const thud=ctx.createOscillator();thud.frequency.setValueAtTime(heavy?150:190,t);thud.frequency.exponentialRampToValueAtTime(heavy?72:110,t+.09);
  thud.connect(env(ctx,t,{a:.002,peak:heavy?.9:.45,tau:heavy?.07:.04},bus));thud.start(t);thud.stop(t+.5);
  const n=noiseSrc(ctx,t,.3,seed),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=heavy?900:1300;n.connect(lp);lp.connect(env(ctx,t,{a:.001,peak:heavy?.55:.3,tau:heavy?.05:.03},bus));
  // 3. mạt đá
  const chips=heavy?7:3;
  for(let i=0;i<chips;i++){
    const tc=t+.05+r()*(heavy?.45:.22),c=noiseSrc(ctx,tc,.03,seed+i*7),bp=ctx.createBiquadFilter();
    bp.type='bandpass';bp.frequency.value=2500+r()*3000;bp.Q.value=2.5;c.connect(bp);bp.connect(env(ctx,tc,{a:.0005,peak:.05+r()*.07,tau:.006}, bus));
  }
  // hơi thở ra bằng mũi khi đánh nặng
  if(heavy){const b=noiseSrc(ctx,t-.03,.4,seed+99),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.8;b.connect(bp);bp.connect(env(ctx,t-.03,{a:.03,peak:.06,tau:.09},bus));}
}

// Đá tách theo vân: một tiếng trầm rơi cao độ + tiếng rạn + mạt đá trượt.
export function stoneSplit(ctx,out,t,{gain=.7,seed=9}={}){
  const r=rng(seed),bus=ctx.createGain();bus.gain.value=gain;bus.connect(out);
  const o=ctx.createOscillator();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(42,t+.35);
  o.connect(env(ctx,t,{a:.004,peak:.9,tau:.16},bus));o.start(t);o.stop(t+1.2);
  for(let i=0;i<14;i++){const tc=t+i*.012+r()*.02,c=noiseSrc(ctx,tc,.02,seed+i),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900+r()*1800;bp.Q.value=1.6;c.connect(bp);bp.connect(env(ctx,tc,{a:.0005,peak:.25*(1-i/16),tau:.01},bus));}
  const slide=noiseSrc(ctx,t+.15,1.4,seed+40),lp=ctx.createBiquadFilter();lp.type='bandpass';lp.frequency.value=1800;lp.Q.value=.7;slide.connect(lp);
  const sg=ctx.createGain();sg.gain.setValueAtTime(0,t+.15);sg.gain.linearRampToValueAtTime(.08,t+.3);sg.gain.setTargetAtTime(0,t+.5,.3);lp.connect(sg);sg.connect(bus);
}

// Tiếng "cộc": tiếng hét về đã mất độ trọn.
export function coc(ctx,out,t,{gain=.6}={}){
  const bus=ctx.createGain();bus.gain.value=gain;bus.connect(out);
  const o=ctx.createOscillator();o.frequency.setValueAtTime(82,t);o.frequency.exponentialRampToValueAtTime(58,t+.12);
  o.connect(env(ctx,t,{a:.01,peak:.9,tau:.06},bus));o.start(t);o.stop(t+.6);
  const n=noiseSrc(ctx,t,.2,21),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=400;n.connect(lp);lp.connect(env(ctx,t,{a:.005,peak:.4,tau:.04},bus));
}

// Lời người chơi: khẽ (hơi có hình) hoặc khiếu (thô, to hơn nhưng vẫn lọc mềm).
export function voice(ctx,out,t,{loud=false,dur=.6,gain=.35,seed=13}={}){
  const bus=ctx.createGain();bus.connect(out);
  const n=noiseSrc(ctx,t,dur+.3,seed),r=rng(seed);
  const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain*(loud?2.4:1),t+(loud?.04:.12));g.gain.setValueAtTime(gain*(loud?2.2:.9),t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);
  const forms=loud?[[480,1.2,4],[1100,.8,5],[2400,.3,6]]:[[700,.9,6],[1500,.7,8],[2900,.25,9]];
  forms.forEach(([f,a,q])=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(f,t);b.frequency.linearRampToValueAtTime(f*(1+(r()-.5)*.25),t+dur);b.Q.value=q;const ga=ctx.createGain();ga.gain.value=a*2;n.connect(b);b.connect(ga);ga.connect(g);});
  if(loud){const o=ctx.createOscillator();o.type='triangle';o.frequency.setValueAtTime(170,t);o.frequency.linearRampToValueAtTime(150,t+dur);const og=ctx.createGain();og.gain.value=.25;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1200;o.connect(lp);lp.connect(og);og.connect(g);o.start(t);o.stop(t+dur+.1);}
  g.connect(bus);
}

// ---------- Môi trường ----------
// Giọt nước: bong bóng cộng hưởng — sin có cao độ vút lên rất nhanh (đặc trưng "plink" của giọt rơi xuống vũng).
export function drip(ctx,out,t,{gain=.045,seed=1}={}){
  const r=rng(seed),f=900+r()*700,o=ctx.createOscillator();
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.9,t+.018+r()*.01);
  o.connect(env(ctx,t,{a:.001,peak:gain,tau:.022},out));o.start(t);o.stop(t+.25);
  const o2=ctx.createOscillator();o2.frequency.value=f*.5;o2.connect(env(ctx,t+.004,{a:.002,peak:gain*.25,tau:.03},out));o2.start(t);o2.stop(t+.25);
}

// Hồi Điểu (yến hang): tiếng click KÉP băng rộng, hai xung vài ms cách nhau ~6–20 ms; năng lượng chính 2–8 kHz.
// Giữ rất nhỏ và đẩy nhiều vào vang hang: đây là âm "định vị", không phải tiếng hót.
export function swiftletClick(ctx,out,t,{gain=.06,gap=.012,seed=1}={}){
  const r=rng(seed);
  [0,gap*(.8+r()*.5)].forEach((dt,i)=>{const n=noiseSrc(ctx,t+dt,.02,seed+i),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=3800+r()*1400;bp.Q.value=.9;n.connect(bp);bp.connect(env(ctx,t+dt,{a:.0004,peak:gain*(i?.8:1),tau:.0011},out));});
}

// Gió qua vách: nhiễu hồng gần đúng + một "lỗ sáo" cộng hưởng hẹp (tiếng sáo đất), cả hai theo cơn gió.
export function startWind(ctx,out,{gain=.16,seed=4}={}){
  const src=ctx.createBufferSource();src.buffer=noiseBuffer(ctx,8,seed);src.loop=true;
  const pinkish=ctx.createBiquadFilter();pinkish.type='lowpass';pinkish.frequency.value=700;
  const body=ctx.createBiquadFilter();body.type='bandpass';body.frequency.value=380;body.Q.value=.6;
  const flute=ctx.createBiquadFilter();flute.type='bandpass';flute.frequency.value=523;flute.Q.value=26;
  const gBody=ctx.createGain(),gFlute=ctx.createGain(),master=ctx.createGain();master.gain.value=gain;
  src.connect(pinkish);pinkish.connect(body);body.connect(gBody);src.connect(flute);flute.connect(gFlute);
  gBody.connect(master);gFlute.connect(master);master.connect(out);
  gBody.gain.value=.8;gFlute.gain.value=0;
  // cơn gió: hai LFO rất chậm cộng nhau, không tuần hoàn rõ
  [[.071,.35],[.023,.45]].forEach(([f,d])=>{const l=ctx.createOscillator();l.frequency.value=f;const lg=ctx.createGain();lg.gain.value=d;l.connect(lg);lg.connect(gBody.gain);l.start();});
  const lf=ctx.createOscillator();lf.frequency.value=.037;const lfg=ctx.createGain();lfg.gain.value=.5;lf.connect(lfg);lfg.connect(gFlute.gain);lf.start();
  const lf2=ctx.createOscillator();lf2.frequency.value=.011;const lfg2=ctx.createGain();lfg2.gain.value=40;lf2.connect(lfg2);lfg2.connect(flute.frequency);lf2.start();
  src.start();
  return {master,stop(){try{src.stop();}catch{}}};
}

// Tiếng nền hang: nhiễu nâu rất trầm, gần như dưới ngưỡng — để "khoảng lặng" không phải là im phăng phắc.
export function startRoomTone(ctx,out,{gain=.05}={}){
  const src=ctx.createBufferSource();src.buffer=noiseBuffer(ctx,8,77);src.loop=true;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=140;const g=ctx.createGain();g.gain.value=gain;
  src.connect(lp);lp.connect(g);g.connect(out);src.start();return {gain:g,stop(){try{src.stop();}catch{}}};
}

// ---------- Phương án đối chứng "thô" (để so sánh trong Lab 04, KHÔNG dùng trong sản phẩm) ----------
export function naiveBeep(ctx,out,t,{f=520,dur=.4,gain=.4,type='sine'}={}){
  const o=ctx.createOscillator();o.type=type;o.frequency.value=f;const g=ctx.createGain();
  g.gain.setValueAtTime(gain,t);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur);
}
