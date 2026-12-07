// ART LAB 3.2 · Sinh Tức: nhịp sống của Quy Lão. Không DOM, không ghi dữ liệu; cảnh chỉ đọc trạng thái mỗi khung.
// Nguyên tắc: không có vòng lặp cố định. Mỗi hơi thở, mỗi lần chớp, mỗi lần ngoảnh đều có độ dài và biên độ riêng,
// đổi theo giờ trong ngày. Phần lớn thời gian lão gần như bất động; chuyển động hiếm nên mới đáng để ý.
//
// Đầu ra mỗi khung:
//   breath  0..~2 · độ phồng của mai (1 = một hơi thở thường)
//   head    độ    · góc cúi (+) / ngẩng (−) của đầu quanh gốc cổ
//   lid     0..1  · mí mắt (0 mở, 1 nhắm)
//   events        · các việc vừa xảy ra trong khung này: 'blink','look','doze','catch','sigh','startle'
//
// Nhịp ngày (giờ cảnh):
//   5–7   tỉnh giấc   chớp chậm, mí nặng, đôi lúc gà gật
//   7–11  tỉnh táo    nhìn quanh nhiều hơn
//   11–14 phơi nắng   mí hờ, thở chậm, ít ngoảnh
//   14–17 quan sát    tỉnh, ngẩng nhìn xa
//   17–20 chạng vạng  mí nặng dần, gà gật rồi giật mình tỉnh
//   20–5  An Miên     ngủ, thở sâu và chậm, thỉnh thoảng thở dài

export const PHASES=[
  {id:'tinh-giac',from:5,to:7,name:'tỉnh giấc',period:8.2,lid:0.32,looks:[16,40],blinks:[5,14],slowBlink:0.7,doze:[60,150],range:[-0.8,1.2]},
  {id:'tinh-tao',from:7,to:11,name:'tỉnh táo',period:6.6,lid:0,looks:[7,22],blinks:[6,18],slowBlink:0.25,doze:null,range:[-1.8,0.8]},
  {id:'phoi-nang',from:11,to:14,name:'phơi nắng',period:8.8,lid:0.42,looks:[25,60],blinks:[9,26],slowBlink:0.85,doze:null,range:[-2.2,0]},
  {id:'quan-sat',from:14,to:17,name:'quan sát',period:6.9,lid:0.05,looks:[9,26],blinks:[7,20],slowBlink:0.3,doze:null,range:[-2,0.6]},
  {id:'chang-vang',from:17,to:20,name:'chạng vạng',period:8,lid:0.3,looks:[18,45],blinks:[5,13],slowBlink:0.75,doze:[45,110],range:[-0.6,1.4]},
  {id:'an-mien',from:20,to:29,name:'ngủ',period:10.6,lid:1,looks:null,blinks:null,slowBlink:0,doze:null,range:[0,0]},
];
export function phaseAt(hour){
  const h=((hour%24)+24)%24,x=h<5?h+24:h;
  return PHASES.find(p=>x>=p.from&&x<p.to)??PHASES[PHASES.length-1];
}

// Số ngẫu nhiên có hạt giống (mulberry32): cùng ngày, cùng nhịp; khác ngày, khác nhịp.
export function rng(seed){
  let a=seed>>>0;
  return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};

// Lò xo tới hạn (không vọt quá): chuyển động đầu chậm, có quán tính, không giật.
function spring(s,target,dt,omega){
  const x=s.x-target,v=s.v,e=Math.exp(-omega*dt);
  s.x=target+(x+(v+omega*x)*dt)*e;
  s.v=(v-omega*(v+omega*x)*dt)*e;
}

// Một hơi thở: hít nhanh (≈38%), thở ra chậm (≈47%), nghỉ cuối hơi (≈15%). Trả 0..1.
export function breathShape(p){
  if(p<0.38)return smooth(p/0.38);
  if(p<0.85){const q=(p-0.38)/0.47;return 1-q*q*(3-2*q)*0.96;}
  return 0.04*(1-(p-0.85)/0.15);
}

export function createLife({seed=1,speed=1}={}){
  const r=rng(seed);
  const between=([a,b])=>a+(b-a)*r();
  const s={
    clock:0,                         // đồng hồ lịch sinh hoạt (có thể tua nhanh bằng speed)
    breath:{p:r(),period:7,amp:1,sigh:false},
    nextSigh:60+r()*120,
    head:{x:0,v:0},headTarget:0,stiff:1.1,
    nextLook:3+r()*6,holdUntil:0,
    lid:0,blink:null,nextBlink:2+r()*5,
    doze:null,nextDoze:20+r()*30,
    startle:0,
    phase:null,
  };
  function newBreath(ph){
    const sleep=ph.id==='an-mien';
    s.breath.period=ph.period*(0.86+r()*0.28);
    s.breath.amp=(sleep?1.15:1)*(0.82+r()*0.3);
    s.breath.sigh=false;
    if(s.clock>=s.nextSigh){
      s.breath.sigh=true;s.breath.amp*=sleep?1.9:1.6;s.breath.period*=1.55;
      s.nextSigh=s.clock+(sleep?70:110)+r()*(sleep?140:220);
      return 'sigh';
    }
    return null;
  }
  function step(dt,{hour,flash=0}={}){
    const ph=phaseAt(hour),events=[];
    const sdt=dt*speed;
    s.clock+=sdt;
    if(s.phase!==ph.id){
      // đổi giờ: lịch mới, không dồn sự kiện cũ
      s.phase=ph.id;s.doze=null;s.blink=null;
      s.nextLook=s.clock+2+r()*4;s.nextBlink=s.clock+1+r()*3;
      s.nextDoze=ph.doze?s.clock+between(ph.doze)*0.5:Infinity;
      s.headTarget=ph.id==='an-mien'?0:clamp(s.headTarget,...ph.range);
    }
    // --- hơi thở (luôn theo thời gian thật, không tua) ---
    s.breath.p+=dt/s.breath.period;
    if(s.breath.p>=1){s.breath.p-=1;const e=newBreath(ph);if(e)events.push(e);}
    let breath=breathShape(s.breath.p)*s.breath.amp;
    if(ph.id==='an-mien'){s.head.x=0;s.head.v=0;s.lid=1;return {breath,head:0,lid:1,events,phase:ph};}

    // --- giật mình khi xương nứt: ngẩng nhanh, giữ, rồi chậm rãi trở lại ---
    if(flash>0.9&&s.startle<=0){
      s.startle=3.2;s.doze=null;s.headTarget=ph.range[0]-0.6;s.stiff=5.5;
      s.blink={t:0,close:0.12,hold:0.05,open:0.2};events.push('startle');
    }
    if(s.startle>0){s.startle-=dt;if(s.startle<=0){s.stiff=0.9;s.holdUntil=s.clock+4*speed;}}

    // --- gà gật: đầu chìm dần, mí sụp; rồi giật mình ngẩng lên ---
    if(!s.doze&&ph.doze&&s.clock>=s.nextDoze&&s.startle<=0){
      s.doze={t:0,sink:6+r()*7,depth:2.6+r()*1.6};s.doze.end=s.doze.sink+0.5+r()*1.5;events.push('doze');
    }
    let dozeLid=0;
    if(s.doze){
      const d=s.doze;d.t+=dt;
      const k=smooth(d.t/d.sink);
      s.headTarget=ph.range[1]+d.depth*k;s.stiff=0.55;dozeLid=0.92*k;
      if(d.t>=d.end){
        s.doze=null;s.headTarget=ph.range[0]*0.6;s.stiff=6.5;
        s.blink={t:0.08,close:0.08,hold:0.04,open:0.22,twice:true};  // mắt đang nhắm → mở ra, rồi chớp thêm
        s.nextDoze=s.clock+between(ph.doze);s.holdUntil=s.clock+6*speed;
        events.push('catch');
      }
    }
    // --- ngoảnh: chọn hướng mới, chậm rãi tới, giữ lâu ---
    if(!s.doze&&s.startle<=0&&s.clock>=s.nextLook&&s.clock>=s.holdUntil){
      const [a,b]=ph.range,prev=s.headTarget;
      let t=a+(b-a)*r();
      if(Math.abs(t-prev)<0.5)t=clamp(prev+(r()<0.5?-1:1)*(0.6+r()*0.6),a,b);
      s.headTarget=t;s.stiff=0.7+r()*0.6;
      s.nextLook=s.clock+between(ph.looks);events.push('look');
    }
    if(s.stiff>1.5&&Math.abs(s.head.x-s.headTarget)<0.15&&!s.doze&&s.startle<=0)s.stiff=0.9;
    spring(s.head,s.headTarget,dt,s.stiff);
    // vi động rất nhỏ, không chu kỳ: tổng hai sóng không thông ước
    const micro=0.12*Math.sin(s.clock*0.37/speed+1.3)+0.07*Math.sin(s.clock*0.83/speed+0.4);

    // --- chớp mắt: hiếm, chậm; giờ mệt thì chớp chậm và nặng ---
    if(!s.blink&&!s.doze&&s.clock>=s.nextBlink){
      const slow=r()<ph.slowBlink;
      s.blink=slow?{t:0,close:0.32+r()*0.2,hold:0.25+r()*0.9,open:0.5+r()*0.4,twice:r()<0.12}
                  :{t:0,close:0.11,hold:0.05,open:0.17,twice:r()<0.2};
      s.nextBlink=s.clock+between(ph.blinks);events.push('blink');
    }
    let blinkLid=0;
    if(s.blink){
      const b=s.blink;b.t+=dt;
      const t=b.t;
      blinkLid=t<b.close?smooth(t/b.close):t<b.close+b.hold?1:1-smooth((t-b.close-b.hold)/b.open);
      if(t>=b.close+b.hold+b.open){s.blink=b.twice?{...b,t:-0.12,twice:false}:null;blinkLid=0;}
      if(t<0)blinkLid=0;
    }
    // mí nền theo giờ; lúc ngẩng nhìn (startle, look lên) mí mở rộng hơn
    const base=s.startle>0?0:ph.lid;
    s.lid=clamp(Math.max(base,dozeLid,blinkLid),0,1);
    return {breath,head:s.head.x+micro,lid:s.lid,events,phase:ph};
  }
  return {step,state:s};
}
