// Luật trận Kính Đầm. Không phụ thuộc DOM hay đồng hồ thật, chỉ nhận (world, input, dt).
// Quy luật gốc: bóng làm trước, hình làm sau. Khi bóng chạm nước, chỗ mổ được chốt; hình tới đúng chỗ ấy sau `lead` giây.
import {STATES} from './states.js';
import {SPOTS,VILLAGE_LAMPS,confine,inWater,shoreZ} from './lake.js';

export const REACH=350;            // tầm mổ
const OUTER=660;                   // ngoài tầm này nó không còn để ý
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export const LIMITS={flick:470,line:640,sweep:325,stabHit:44,poise:100,phase:50};
// Mức lung lay mỗi việc gây ra. Phần lớn đến từ tay nghề (đỡ, né, đứng yên), phần nhỏ từ sức kiếm.
export const GAIN={deflect:3,evade:1,still:7,open:.32,shut:.03};
const WIND={fish:.42,stab:.40,sweep:.55,flick:.38,line:.50};
const COMBOS=[[.40,.80],[.40,.74,1.34],[.40,.98,1.32],[.40,.86,1.60]];
export const HUSH={still:1.0,watch:2.1};

function random(w){w.seed=(w.seed*16807)%2147483647;return w.seed/2147483647;}
export function createWorld({state=0,seed=20261226,memory=0,trained=[],faced=false}={}){
  const w={t:0,seed:(seed%2147483646)+1,state,trained:[...trained],faced,events:[],threads:[],escaped:0,lamps:VILLAGE_LAMPS,lampAt:0,
    facts:new Set(),attempts:[],attempt:null,activity:null,outcome:null,timeScale:1,fished:0,seen:0,memory:Array.isArray(memory)?[0,1,2].map(i=>clamp(memory[i]|0,0,2)):[memory,memory,memory],
    hero:{x:SPOTS.fire.x-86,z:SPOTS.fire.z-14,vx:0,vz:0,face:{x:-.2,z:-1},mode:'free',until:0,dash:null,attack:null,guardAt:-9,lastPress:-9,guarding:false,
      hp:1,stamina:100,safeUntil:0,noise:0,tremble:0,pressure:0,still:0,buffer:null,wet:0},
    heron:{side:1,sideAt:-9,attention:0,engaged:false,respect:0,handled:0,poise:0,poiseAt:-9,phase:1,act:null,next:3.2,openUntil:0,
      deflect:null,hushAt:-20,hush:null,calmBy:0,scene:null,struck:-9,awayFor:0,look:0,feet:1,flicks:0}};
  resetHero(w);
  for(let i=0;i<4;i++)spawnThread(w,true);
  return w;
}
export const stateOf=w=>STATES[w.state];
export const heroDistance=w=>Math.hypot(w.hero.x,w.hero.z);
const emit=(w,type,data={})=>w.events.push({type,at:w.t,...data});
export const learn=(w,id)=>{if(!w.facts.has(id)){w.facts.add(id);emit(w,'fact',{id});}};
function resetHero(w){const s=stateOf(w),h=w.hero;h.hp=s.hp;h.stamina=s.stamina;}
export function setState(w,state){w.state=clamp(state,0,2);resetHero(w);emit(w,'state',{state:w.state});}

function spawnThread(w,spread=false){
  const a=random(w)*Math.PI*2,r=spread?80+random(w)*260:26;
  w.threads.push({x:Math.cos(a)*r,z:Math.sin(a)*r*.8,dir:a,speed:24+random(w)*16,wave:random(w)*9,born:w.t,fear:0,size:.7+random(w)*.6});
}
function stepThreads(w,dt){
  const h=w.hero,he=w.heron;
  w.spawn=(w.spawn??2)-dt;
  if(w.spawn<=0&&w.threads.length<8&&!he.scene){spawnThread(w);w.spawn=2.1+random(w)*1.8;}
  for(const s of w.threads){
    const d=Math.hypot(s.x-h.x,s.z-h.z);
    if(h.noise>.35&&d<240&&inWater(h.x,h.z)){s.fear=1.3;s.scared=true;s.dir=Math.atan2(s.z-h.z,s.x-h.x);}
    s.fear=Math.max(0,s.fear-dt);
    s.dir+=Math.sin(w.t*.9+s.wave)*.55*dt+(s.fear?0:.10*dt);
    if(!s.scared&&Math.hypot(s.x,s.z)>270){const home=Math.atan2(-s.z,-s.x),turn=Math.atan2(Math.sin(home-s.dir),Math.cos(home-s.dir));s.dir+=turn*1.6*dt;} // không ai quấy thì chưa sợi nào ra khỏi tầm mỏ nó
    const v=s.speed*(s.fear?4.2:1);
    s.x+=Math.cos(s.dir)*v*dt;s.z+=Math.sin(s.dir)*v*.85*dt;
    if(s.z>shoreZ(s.x)-26){s.z=shoreZ(s.x)-26;s.dir=Math.PI*(s.x<0?1:0);}
  }
  w.threads=w.threads.filter(s=>{
    if(s.gone)return false;
    if(Math.hypot(s.x,s.z)<700)return true;
    w.escaped++;w.lamps=Math.max(0,w.lamps-1);w.lampAt=w.t;emit(w,'escaped',{x:s.x,z:s.z});if(!w.quietEscape)learn(w,'den');return false;
  });
  if(w.lamps<VILLAGE_LAMPS&&w.t-w.lampAt>16){w.lamps++;w.lampAt=w.t;}
}

// ————— Cô Ảnh —————
function start(w,kind,extra={}){
  const he=w.heron,winds=extra.winds??[WIND[kind]];
  const lead=extra.lead??(kind==='fish'?.70:kind==='flick'?.60:[.66,.64,.56,.50][he.respect]-(he.phase>1?.05:0));
  const aim=extra.thread??w.hero;
  he.act={kind,start:w.t,lead,thread:extra.thread??null,side:he.side,aim:{x:aim.x,z:aim.z},
    hits:winds.map(wind=>({kind:kind==='fish'?'fish':kind,wind,ref:w.t+wind,at:w.t+wind+lead,x:0,z:0,locked:false,done:false}))};
  he.act.end=he.act.hits.at(-1).at+(kind==='fish'?.55:kind==='sweep'?.62:.42);
  emit(w,'intent',{kind,lead});
}
function decide(w){
  const he=w.heron,d=heroDistance(w),r=random(w),gap=k=>{he.next=w.t+k;};
  if(!he.engaged){
    const near=w.threads.filter(s=>Math.hypot(s.x,s.z)<300&&Math.hypot(s.x,s.z)>62&&w.t-s.born>1.4);
    if(near.length){start(w,'fish',{thread:near[Math.floor(r*near.length)]});he.next=he.act.end+2.1+random(w)*2.8;}
    else gap(.5);
    return;
  }
  if(he.respect===0){ // gạt mãi không đi thì nó mổ, vẫn không buồn quay đầu
    if(he.flicks>=2&&d<REACH){he.flicks=0;start(w,'stab');he.next=he.act.end+1.15;}
    else if(d<LIMITS.flick){start(w,'flick');he.next=he.act.end+1.15;}else gap(.25);return;}
  const far=d>REACH;
  if(far){
    if(he.respect>=2&&d<LIMITS.line&&r<.75){start(w,'line');he.next=he.act.end+.8+random(w)*.5;}else gap(.45);
    return;
  }
  if(he.respect===1){start(w,'stab');he.next=he.act.end+.85+random(w)*.5;return;}
  if(he.respect===3&&w.t-he.hushAt>(he.phase>1?11:15)&&r<.45){
    he.hush={start:w.t,watch:w.t+HUSH.still,end:w.t+HUSH.still+HUSH.watch,broken:false};he.hushAt=w.t;he.next=he.hush.end+.5;emit(w,'hush');return;
  }
  const front=Math.sign(w.hero.x||1)===he.side||Math.abs(w.hero.x)<70;
  const roll=random(w);
  if(roll<.24&&front&&d<LIMITS.sweep)start(w,'sweep');
  else if(roll<(he.respect===3?.80:.56))start(w,'combo',{winds:COMBOS[Math.floor(random(w)*(he.respect===3?4:1))]});
  else start(w,'stab');
  he.next=he.act.end+(he.phase>1?.42:.62)+random(w)*.45;
}
function handled(w,how){
  const he=w.heron;he.handled++;he.attention=1; // còn trả được đòn thì nó còn để tâm
 
  if(w.attempt)w.attempt.handled++;
  const need=[1,2,3][he.respect];
  if(need&&he.handled>=need){
    he.handled=0;he.respect++;w.memory[w.state]=Math.max(w.memory[w.state],he.respect-1);
    if(w.attempt)w.attempt.respect=Math.max(w.attempt.respect,he.respect);
    emit(w,'regard',{respect:he.respect,how});learn(w,'quaydau');
  }
}
function unsettle(w,amount){
  const he=w.heron;if(he.scene||he.feet>1)return;
  he.poise=Math.min(LIMITS.poise,he.poise+amount);he.poiseAt=w.t;
  if(he.phase===1&&he.poise>=LIMITS.phase){
    he.phase=2;he.respect=3;he.poise=LIMITS.phase;he.act=null;he.openUntil=0;he.next=w.t+2.3;he.gazeAt=w.t;emit(w,'gaze');
  }else if(he.poise>=LIMITS.poise)beginPlant(w);
}
function beginPlant(w){
  const he=w.heron;he.act=null;he.hush=null;he.openUntil=0;he.engaged=false;
  he.scene={id:'plant',start:w.t,slip:w.t+.5,foot:w.t+3.4,calm:w.t+3.5,vast:w.t+9.4,end:w.t+17};
  w.hero.safeUntil=w.t+99;emit(w,'slip');
}
function stepScene(w){
  const he=w.heron,s=he.scene;if(!s)return;
  if(s.id==='plant'){
    if(!s.placed&&w.t>=s.foot){s.placed=true;he.feet=2;w.threads=[];w.outcome='planted';learn(w,'dochan');emit(w,'planted');finishAttempt(w,'planted');}
    if(w.t>s.slip&&!s.placed){const d=heroDistance(w)||1,k=90*smooth(620,40,d)/60;w.hero.x+=w.hero.x/d*k;w.hero.z+=w.hero.z/d*k;}
  }
  if(s.id==='cung'&&!s.told&&w.t>s.start+1.2){s.told=true;w.outcome??='cung';learn(w,'dungcung');emit(w,'accompany');finishAttempt(w,'cung');}
  if(!s.vastSaid&&w.t>=s.vast){s.vastSaid=true;emit(w,'vast');}
  if(w.t>=s.end){
    he.scene=null;he.attention=0;he.next=w.t+2;w.hero.safeUntil=w.t+1;
    if(s.id==='plant'){he.lift=w.t;he.feet=1;he.poise=0;he.phase=1;he.respect=0;he.handled=0;he.peace=true;}
    emit(w,'sceneEnd',{id:s.id});
  }
}
function heroHit(w,hit,strength){
  // Trả về cách người chơi xử lý đòn: evade, deflect, block, hurt
  const h=w.hero,s=stateOf(w),kind=hit.kind;
  if(h.mode==='down')return 'down';
  if(w.t<h.safeUntil)return 'evade';
  if(h.dash&&w.t-h.dash.start<=s.dash.safe)return 'evade';
  const since=w.t-h.guardAt,span=h.spam?0:s.guard;
  if(h.guarding&&since<=span){
    h.stamina=Math.min(s.stamina,h.stamina+26);h.safeUntil=w.t+.12;h.parryAt=h.pressUsed=w.t; // đỡ được một nhát, hơi thở trở lại
    emit(w,'deflect',{kind,x:h.x,z:h.z});return 'deflect';
  }
  const d=Math.hypot(h.x,h.z)||1,push=(k)=>{h.vx=h.x/d*k;h.vz=h.z/d*k;};
  if(kind==='flick'){w.heron.flicks++;h.mode='stagger';h.until=w.t+1.0;h.attack=null;h.dash=null;h.guarding=false;push(620);emit(w,'flung',{x:h.x,z:h.z});return 'hurt';}
  if(h.guarding&&s.hold&&h.stamina>18){
    h.stamina=Math.max(0,h.stamina-38);h.pressUsed=w.t;push(s.id==='khi'?430:210);h.mode='stagger';h.until=w.t+(s.id==='khi'?.36:.2);h.guarding=false;emit(w,'block',{x:h.x,z:h.z,spam:h.spam});return 'block';
  }
  if(h.guarding)emit(w,'swordFails',{x:h.x,z:h.z,spam:h.spam});
  h.hp-=strength;h.attack=null;h.dash=null;h.guarding=false;push(kind==='sweep'?680:460);
  if(h.hp<=0){h.hp=0;h.mode='down';h.until=w.t+2.6;emit(w,'felled',{kind,x:h.x,z:h.z});}
  else{h.mode='stagger';h.until=w.t+.62;h.safeUntil=w.t+1.1;emit(w,'hurt',{kind,x:h.x,z:h.z});}
  return 'hurt';
}
export function lineDistance(p,hit){ // khoảng cách tới đường nước từ chân Cô Ảnh qua điểm đã chốt
  const l=Math.hypot(hit.x,hit.z)||1,ux=hit.x/l,uz=hit.z/l,along=p.x*ux+p.z*uz;
  return along<40||along>LIMITS.line?Infinity:Math.abs(p.x*uz-p.z*ux);
}
export function threatens(w,hit,margin=0){
  const h=w.hero;
  if(hit.kind==='stab'||hit.kind==='combo')return Math.hypot(h.x-hit.x,h.z-hit.z)<LIMITS.stabHit+margin;
  if(hit.kind==='line')return lineDistance(h,hit)<30+margin;
  if(hit.kind==='flick')return heroDistance(w)<LIMITS.flick+margin;
  if(hit.kind==='sweep')return heroDistance(w)<LIMITS.sweep+margin&&(h.x*hit.side>-34-margin);
  return false;
}
function stepAct(w){
  const he=w.heron,a=he.act;if(!a)return;
  for(const hit of a.hits){
    if(!hit.locked&&w.t>=hit.ref){
      hit.locked=true;hit.side=he.side;
      const target=a.thread??w.hero;
      const d=Math.hypot(target.x,target.z)||1,k=hit.kind==='line'?1:Math.min(1,REACH/d);
      hit.x=target.x*k;hit.z=target.z*k;
      hit.near=a.kind!=='fish'&&threatens(w,hit,46);
      if(a.thread)a.thread.held=true;
      emit(w,'reflected',{kind:hit.kind,x:hit.x,z:hit.z,at:hit.at,lead:a.lead});
    }
    if(hit.locked&&!hit.done&&w.t>=hit.at){
      hit.done=true;emit(w,'contact',{kind:hit.kind,x:hit.x,z:hit.z,side:hit.side,distance:heroDistance(w)});
      if(hit.kind==='fish'){
        a.thread.gone=true;w.fished++;if(heroDistance(w)<560&&++w.seen>=3)learn(w,'vu');
        continue;
      }
      if(threatens(w,hit)){
        const how=heroHit(w,hit,1);hit.how=how;
        if(how==='deflect'){
          const last=hit===a.hits.at(-1);
          he.deflect={at:w.t,x:hit.x,z:hit.z,last};
          if(last&&hit.kind!=='flick'){he.openUntil=w.t+1.0;he.openAt={x:hit.x*.55,z:hit.z*.55};he.next=Math.max(he.next,w.t+1.35);}
          handled(w,'deflect');unsettle(w,hit.kind==='flick'?1:GAIN.deflect);if(he.act!==a)return;
        }else if(how==='evade'){dodged(w,hit);}
      }else if(hit.near&&w.hero.mode!=='down')dodged(w,hit);
    }
  }
  if(w.t>=a.end)he.act=null;
}
function dodged(w,hit){
  w.dodges=(w.dodges??0)+1;if(hit.kind==='stab'||hit.kind==='combo')w.stabsRead=(w.stabsRead??0)+1;
  w.hero.stamina=Math.min(stateOf(w).stamina,w.hero.stamina+14);
  emit(w,'evade',{kind:hit.kind,x:hit.x,z:hit.z});handled(w,'evade');if(hit.kind!=='line')unsettle(w,GAIN.evade); // chạy vòng ở xa không làm nó lung lay
 
  if(w.stabsRead>=4)learn(w,'bongtruoc');
}
function stepHeron(w,dt){
  const he=w.heron,h=w.hero,d=heroDistance(w),wet=inWater(h.x,h.z);
  stepScene(w);if(he.scene)return;
  const prox=smooth(640,140,d);
  const rise=wet&&!w.activity?1.15*h.noise*prox:0;
  he.attention=clamp(he.attention+(rise-.10)*dt,0,1);
  if(he.struck>w.t-.05)he.attention=1;
  if(!he.engaged&&he.attention>=(he.peace?.97:.70)&&d<OUTER){
    he.engaged=true;he.respect=Math.min(2,w.memory[w.state]);he.handled=0;he.awayFor=0;he.act=null;he.next=w.t+.35;he.peace=false;he.flicks=0;w.faced=true;if(w.attempt)w.attempt.respect=Math.max(w.attempt.respect,he.respect);emit(w,'engage',{respect:he.respect});learn(w,'motchan');
  }
  if(he.engaged){
    he.awayFor=d>OUTER||!wet?he.awayFor+dt:0;
    if(h.mode==='down'||he.awayFor>2.4||he.attention<=.02){
      if(h.mode!=='down'&&he.respect>0)learn(w,'khongroi');
      he.engaged=false;he.attention=0;he.respect=0;he.handled=0;he.poise=0;he.phase=1;he.hush=null;he.next=w.t+2.4;emit(w,'disengage');
    }
  }
  he.look+=((he.engaged?[0,.6,.85,1][he.respect]:he.calmBy>2.5?.5:0)-he.look)*Math.min(1,dt*4);
  const want=h.x>46?1:h.x<-46?-1:he.side;
  if(want!==he.side&&!he.act&&!he.hush&&w.t>he.openUntil&&he.engaged&&w.t-he.sideAt>.7){he.side=want;he.sideAt=w.t;}
  if(w.t-he.poiseAt>5)he.poise=Math.max(he.phase>1?LIMITS.phase*.9:0,he.poise-1.6*dt);
  const q=he.hush;
  if(q){
    if(w.t>=q.watch&&w.t<q.end&&!q.broken){
      if(d<REACH+40&&(h.mode==='free'&&h.still<=0||h.mode==='attack'||h.dash)){
        q.broken=true;he.hush=null;he.act=null;
        he.act={kind:'stab',start:w.t-WIND.stab,lead:.16,side:he.side,aim:{x:h.x,z:h.z},hits:[{kind:'stab',wind:WIND.stab,ref:w.t,at:w.t+.16,locked:false,done:false}],end:w.t+.7,sudden:true};
        he.next=w.t+1.4;emit(w,'hushBroken');
      }
    }else if(w.t>=q.end){
      he.hush=null;if(d<REACH+40){emit(w,'hushKept');learn(w,'dungyen');handled(w,'still');he.openUntil=w.t+1.0;he.openAt={x:h.x*.5,z:h.z*.5};he.next=w.t+1.4;unsettle(w,GAIN.still);}
    }
  }
  stepAct(w);
  if(!he.act&&!he.hush&&!he.scene&&w.t>=he.next&&w.t>he.openUntil)decide(w);
  // Đứng cùng: tới thật gần, thật lặng
  if(d>430)h.rushed=false;else if(!he.scene&&(h.running||h.dash||h.attack))h.rushed=true; // xông vào rồi mới đứng lại thì không tính
  if(!he.engaged&&d<165&&h.still>0&&!h.rushed&&wet&&h.mode==='free'){
    he.calmBy+=dt;
    if(he.calmBy>7&&!w.kept){w.kept=true;he.scene={id:'cung',start:w.t,vast:w.outcome==='planted'?Infinity:w.t+7,end:w.t+14};emit(w,'stood');}
  }else he.calmBy=0;
}

// ————— Người chơi —————
function stepHero(w,input,dt){
  const h=w.hero,s=stateOf(w),d=heroDistance(w),he=w.heron,wet=inWater(h.x,h.z);
  h.pressure=wet&&!w.activity&&!he.peace&&!(he.scene?.id==='cung')?smooth(OUTER,110,d)*(he.engaged?1.15:1)*(he.phase>1?1.12:1):0;
  const excess=Math.max(0,h.pressure-s.steady);
  h.tremble=clamp(excess/.3,0,1);
  if(h.mode==='down'){
    slide(h,dt,3.2);
    if(w.t>=h.until){finishAttempt(w,'felled');emit(w,'wake');wakeAtFire(w);}
    h.noise=0;return;
  }
  if(h.mode==='stagger'||h.mode==='kneel'){
    slide(h,dt,4);if(w.t>=h.until)h.mode='free';
    h.noise=Math.max(.2,h.tremble*.5);h.still=0;return;
  }
  if(input.attack)h.buffer={id:'attack',t:w.t};
  if(input.dash)h.buffer={id:'dash',t:w.t};
  if(input.guard)h.buffer={id:'guard',t:w.t};
  if(h.buffer?.id==='guard'){
    if(!h.dash&&!(h.attack&&w.t<h.attack.impact)){
      // nhấn dồn thì lưỡi kiếm chưa kịp về thế; nhát vừa đỡ được không tính là nhấn dồn
      h.buffer=null;h.spam=w.t-h.lastPress<.42&&!((h.pressUsed??-9)>=h.lastPress);h.lastPress=w.t;h.attack=null;h.mode='free';h.guardAt=w.t;h.guarding=true;h.guardUntil=w.t+.24;emit(w,'guard');}
  }
  if(h.guarding&&!input.guardHeld&&w.t>h.guardUntil)h.guarding=false;
  if(h.buffer&&w.t-h.buffer.t>.28)h.buffer=null;
  let mx=input.mx||0,mz=input.mz||0;const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l;}
  if(h.dash){
    const a=h.dash,k=(w.t-a.start)/s.dash.time;
    if(k<1){const v=s.dash.far/s.dash.time*(1.5-k);h.vx=a.x*v;h.vz=a.z*v;}
    else if(w.t<a.start+s.dash.time+s.dash.rest){h.vx*=.8;h.vz*=.8;}
    else h.dash=null;
  }
  if(!h.dash&&h.buffer?.id==='dash'&&!(h.attack&&w.t<h.attack.impact)){
    h.buffer=null;
    if(h.stamina<s.dash.cost)emit(w,'breathless');
    else{h.stamina-=s.dash.cost;h.attack=null;h.guarding=false;h.mode='free';const dir=l>.1?{x:mx/Math.max(l,.01),z:mz/Math.max(l,.01)}:{x:h.face.x,z:h.face.z},n=Math.hypot(dir.x,dir.z)||1;
      h.dash={start:w.t,x:dir.x/n,z:dir.z/n};h.face={x:dir.x/n,z:dir.z/n};emit(w,'dash',{x:h.x,z:h.z});}
  }
  if(h.attack){
    const a=h.attack;
    if(!a.done&&w.t>=a.impact){a.done=true;swing(w,a);}
    if(w.t>=a.end||(a.done&&h.buffer?.id==='attack'&&w.t>a.impact+.10)){h.comboAt=w.t;h.attack=null;h.mode='free';}
  }
  if(!h.dash&&!h.attack&&!h.guarding&&h.buffer?.id==='attack'){
    h.buffer=null;const index=w.t-(h.comboAt??-9)<.35?((h.combo??-1)+1)%3:0;h.combo=index;
    if(d<240&&!w.activity){h.face={x:-h.x/(d||1),z:-h.z/(d||1)};}
    h.attack={index,start:w.t,impact:w.t+(index===2?.19:.13),end:w.t+(index===2?.52:.38),done:false};h.mode='attack';
    h.vx+=h.face.x*150;h.vz+=h.face.z*150;emit(w,'swing',{index});
  }
  if(!h.dash){
    const slow=(h.guarding?.32:1)*(h.attack?.18:1)*(1-.55*Math.min(1,excess/.45))*(h.stamina<8?.7:1);
    const v=(input.run&&h.stamina>4?s.run:s.walk)*slow,rate=1-Math.exp(-dt*(l>.05?9:h.attack?7:11));
    h.vx+=(mx*v-h.vx)*rate;h.vz+=(mz*v-h.vz)*rate;
    if(l>.1&&!h.attack){const f=1-Math.exp(-dt*14);h.face.x+=(mx/l-h.face.x)*f;h.face.z+=(mz/l-h.face.z)*f;}
  }
  h.x+=h.vx*dt;h.z+=h.vz*dt;confine(h);
  const speed=Math.hypot(h.vx,h.vz);
  h.running=!!input.run&&speed>s.walk*1.08;
  h.noise=wet?Math.max(Math.pow(clamp(speed/250,0,1.6),1.2)*s.ripple*(h.dash?.8:1),h.tremble*.42*s.ripple*s.ripple,h.attack?.5*s.ripple+.1:0):0;
  h.still=speed<9&&!h.attack&&!h.dash?h.still+dt:0;h.speed=speed;
  const regen=h.guarding?4:h.dash||h.attack?5:28;
  h.stamina=clamp(h.stamina+(excess>0?regen*.35-26*excess:regen)*dt-(h.running&&excess>0?6*dt:0),0,s.stamina);
  if(h.stamina<=0&&excess>.12){h.mode='kneel';h.until=w.t+1.5;h.guarding=false;h.attack=null;h.stamina=22;emit(w,'kneel');}
}
function slide(h,dt,drag){h.x+=h.vx*dt;h.z+=h.vz*dt;const k=Math.exp(-dt*drag);h.vx*=k;h.vz*=k;confine(h);h.guarding=false;}
function swing(w,a){
  const h=w.hero,he=w.heron,s=stateOf(w),reach=a.index===2?104:92;
  const facing=(x,z)=>{const dx=x-h.x,dz=z-h.z,l=Math.hypot(dx,dz)||1;return (dx*h.face.x+dz*h.face.z)/l;};
  let cut=0;
  for(const t of w.threads)if(!t.gone&&Math.hypot(t.x-h.x,t.z-h.z)<reach&&facing(t.x,t.z)>-.1){t.gone=true;cut++;emit(w,'cut',{x:t.x,z:t.z});}
  const open=w.t<he.openUntil,p=open?he.openAt:null;
  const body=Math.hypot(h.x,h.z)<reach+26&&facing(0,0)>.1,head=p&&Math.hypot(p.x-h.x,p.z-h.z)<reach+30;
  if((body||head)&&!w.activity&&!he.scene&&!he.peace){
    he.struck=w.t;emit(w,'strike',{open,x:body?h.x*.3:p.x,z:body?h.z*.3:p.z,power:s.sword});
    unsettle(w,s.sword*(open?GAIN.open*(a.index===2?1.5:1):GAIN.shut));
  }else if(!cut)emit(w,'whiff');
}
function wakeAtFire(w){
  const h=w.hero;h.x=SPOTS.fire.x-86;h.z=SPOTS.fire.z-14;h.vx=h.vz=0;h.face={x:0,z:-1};h.mode='free';h.dash=h.attack=null;h.guarding=false;h.buffer=null;h.safeUntil=w.t+1;resetHero(w);
}
function stepAttempt(w,dt){
  const d=heroDistance(w),wet=inWater(w.hero.x,w.hero.z);
  if(w.activity)return;
  if(!w.attempt&&wet&&d<560&&!w.heron.scene&&!w.heron.peace)w.attempt={state:w.state,closest:d,respect:0,handled:0,secs:0};
  const a=w.attempt;if(!a)return;
  a.closest=Math.min(a.closest,d);a.secs+=dt;
  if(w.heron.engaged){a.met=true;a.respect=Math.max(a.respect,w.heron.respect);}
  if(!wet&&w.hero.mode!=='down')finishAttempt(w,'left');
}
function finishAttempt(w,end){
  const a=w.attempt;if(!a)return;w.attempt=null;
  if(end==='left'&&a.secs<2)return;
  const same=w.attempts.filter(x=>x.met);
  const last=same.at(-1),record={...a,end,previous:last?{...last,previous:null}:null};w.attempts.push(record);
  if(w.attempts.length>60)w.attempts.shift();
  emit(w,'attempt',{record});
}

// ————— Hai bài luyện ở bờ —————
export const TINH={need:4,lead:1.0,fall:.72,hit:36};
export const DAP={need:5,lead:.60};
export function nearSpot(w){
  const h=w.hero;
  for(const [id,s] of Object.entries(SPOTS))if(Math.hypot(h.x-s.x,h.z-s.z)<s.r)return id;
  return null;
}
export function beginActivity(w,id){
  if(w.activity||w.heron.engaged||w.heron.scene||!['tinh','dap'].includes(id))return false;
  if(id==='dap'&&!w.trained.includes('dap')&&(!w.trained.includes('tinh')||!w.faced)){emit(w,'notYet',{id,need:w.trained.includes('tinh')?'dam':'tinh'});return false;}
  w.activity={id,start:w.t,count:0,calm:0,drop:null,next:w.t+1.6};emit(w,'activity',{id});return true;
}
export function leaveActivity(w){if(w.activity){const id=w.activity.id;w.activity=null;emit(w,'activityEnd',{id,done:false});}}
function complete(w){
  const id=w.activity.id,first=!w.trained.includes(id);w.activity=null;emit(w,'activityEnd',{id,done:true,first});
  if(id==='tinh')learn(w,'bongtruoc');
  if(first){w.trained.push(id);w.faced=false;emit(w,'trained',{id,from:w.state,to:Math.min(2,Math.max(w.state,w.trained.length))});}
}
function stepActivity(w,dt){
  const a=w.activity,h=w.hero;if(!a)return;
  const spot=SPOTS[a.id],away=Math.hypot(h.x-spot.x,h.z-spot.z);
  if(away>210){leaveActivity(w);return;}
  if(a.id==='tinh'){
    a.calm=clamp(a.calm+(h.still>.12?dt/1.5:-dt*1.3*Math.min(1,h.noise*3)),0,1);
    const p=a.drop;
    if(!p){if(a.calm>=.95&&w.t>a.next)a.drop={start:w.t,ref:w.t+TINH.fall,at:w.t+TINH.fall+TINH.lead,x:h.x,z:h.z,locked:false,from:random(w)};}
    else{
      if(!p.locked){p.x=h.x;p.z=h.z;if(w.t>=p.ref){p.locked=true;emit(w,'coneShadow',{x:p.x,z:p.z});}}
      else if(w.t>=p.at){
        const hit=Math.hypot(h.x-p.x,h.z-p.z)<TINH.hit;emit(w,'cone',{x:p.x,z:p.z,hit});
        if(hit){a.calm=0;}else{a.count++;}
        a.drop=null;a.next=w.t+.9+random(w)*1.4;if(a.count>=TINH.need)complete(w);
      }
    }
  }else{
    const p=a.drop;
    if(!p){if(w.t>a.next)a.drop={start:w.t,ref:w.t+.5,at:w.t+.5+DAP.lead,locked:false};}
    else{
      if(!p.locked&&w.t>=p.ref){p.locked=true;emit(w,'tubeShadow');}
      if(w.t>=p.at){
        const s=stateOf(w),close=away<120,ok=close&&h.guarding&&w.t-h.guardAt<=s.guard+.05&&!h.spam;
        emit(w,'tube',{ok,close});
        if(ok){a.count++;h.parryAt=h.pressUsed=w.t;}else if(close){h.vx=-240;h.mode='stagger';h.until=w.t+.3;h.guarding=false;}
        a.last=p;p.ok=ok;a.drop=null;a.next=w.t+[.5,1.1,.75,1.5][Math.floor(random(w)*4)];if(a.count>=DAP.need)complete(w);
      }
    }
  }
}
function sightScale(w){
  const s=stateOf(w),h=w.hero;if(s.sight>=1||h.mode!=='free'||h.dash)return 1;
  const hit=w.heron.act?.hits.find(x=>x.locked&&!x.done);
  const at=hit&&w.heron.act.kind!=='fish'&&threatens(w,hit,20)?hit.at:w.activity?.drop?.locked&&w.activity.id==='dap'?w.activity.drop.at:0;
  return at&&at-w.t<.24&&(h.still>.05||h.guarding)?s.sight:1;
}
export function step(w,input={},dt=1/120){
  w.t+=dt;
  stepHero(w,input,dt);stepHeron(w,dt);stepActivity(w,dt);stepThreads(w,dt);stepAttempt(w,dt);
  w.timeScale=sightScale(w);
  return w;
}
export function drain(w){const e=w.events;w.events=[];return e;}
// Chỉ dùng cho bảng kiểm chứng: dựng ngay cảnh đặt chân trong một thế giới tạm.
export function rehearsePlant(w){w.hero.x=150;w.hero.z=190;w.hero.face={x:-.6,z:-.8};w.heron.engaged=true;w.heron.respect=3;w.heron.phase=2;w.heron.poise=LIMITS.poise;w.attempt={state:w.state,closest:120,respect:3,handled:9,secs:30,met:true};beginPlant(w);}
