// THẠCH TAM V3 — rig giải phẫu đầy đủ hơn + đời sống theo trạng thái có lý do.
// Không phụ thuộc DOM khi tính tư thế (pose3, Life); chỉ draw3 dùng Canvas.
// Toạ độ thế giới, nhân vật quay mặt sang phải về phía khối vân. Mặt đá đứng ở x = FACE_X.
import {clamp,lerp} from './noise.js';
import {ik2,spring1} from './rig.js';
// Lò xo tới hạn ỔN ĐỊNH: chia bước con để w·h ≤ 0,15. (Lò xo Euler một bước của V2 phân kỳ khi w·dt ≳ 0,8 —
// phép kiểm "giật" của Lab 07 đã bắt được: hông V3 trôi tới −10^33 sau 40 giây. V2 giữ nguyên làm đối chứng.)
function stepSpring(s,target,dt,hz){if(s.x===null||s.x===undefined||!isFinite(s.x)){s.x=target;s.v=0;return target;}
  const w=2*Math.PI*hz,n=Math.max(1,Math.ceil(w*dt/.15)),h=dt/n;for(let i=0;i<n;i++){const a=w*w*(target-s.x)-2*w*s.v;s.v+=a*h;s.x+=s.v*h;}return s.x;}

export const FACE_X=1452, GROUND=1262;
export const BEATS=[{t:0,heavy:false},{t:.5,heavy:false},{t:1,heavy:false},{t:2.5,heavy:true}]; // ba nhanh, một chậm — KHÔNG đổi theo mệt
export const SPLIT_AT=4.0, STRIKE_LEN=2.95, LEAD=.42; // LEAD: 'go' bắt đầu 0,42 s trước nhát đầu để vào nhịp từ tư thế chuẩn bị, không bị trộn ngay lúc chạm
const DEG=Math.PI/180, TAU=Math.PI*2;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const E={io:t=>t<.5?2*t*t:1-(-2*t+2)**2/2,inC:t=>t*t*t,outC:t=>1-(1-t)**3,outQ:t=>1-(1-t)**2,lin:t=>t,inQ:t=>t*t};

// ---------------- Phương án tạo hình (tỷ lệ xương + khối) ----------------
// A "Cột đá": thấp, vai rộng, cẳng tay to, bụng hơi xệ, chân vòng kiềng — đề xuất.
// B "Gân": gầy rắn, tay dài, lưng hơi gù. C "Gốc cây": nặng, cổ to, già hơn tuổi.
export const BUILDS={
  A:{name:'A · Cột đá',thigh:41,shin:40,foot:19,spine1:30,spine2:30,neck:8,head:12,upper:31,fore:28,hand:9.5,shoulderW:21,hipW:14,chestD:18,belly:4,armW:[11,10,8.5],legW:[13.5,10.5,6.5],stance:[30,-26],hipH:76},
  B:{name:'B · Gân',thigh:45,shin:44,foot:19,spine1:34,spine2:31,neck:11,head:11,upper:34,fore:31,hand:9,shoulderW:14,hipW:10,chestD:12,belly:-2,armW:[7.5,6.5,6],legW:[9.5,7.5,5.5],stance:[28,-24],hipH:84,hunch:12},
  C:{name:'C · Gốc cây',thigh:38,shin:36,foot:21,spine1:30,spine2:29,neck:6,head:13,upper:30,fore:27,hand:10,shoulderW:24,hipW:18,chestD:23,belly:13,armW:[13.5,12,9.5],legW:[16.5,12.5,7.5],stance:[32,-28],hipH:71,hunch:5}
};

// ---------------- Tham số tư thế (vector có thể trộn) ----------------
// px,py: dời hông; tilt: nghiêng chậu; s1,s2: góc hai đốt sống (độ, + là đổ về trước); shrug: nhún vai
// hx,hy,ha: đầu búa so với chuôi đục (dx,dy) và góc cán; far: 'chisel'|'touch'|'wipe'|'rest'|'trace'
// look: 'tip'|'band'|'grain'|'crack'|'player'|'away'; tiltH: nghiêng đầu (độ); heelB/heelF: nhấc gót (0..1)
// inhale: hơi thở thêm (−1..1)
const P0={px:0,py:0,tilt:0,s1:8,s2:6,shrug:0,hx:-30,hy:44,ha:95,farX:0,farY:0,farK:0,look:0,lookX:0,lookY:0,tiltH:0,heelB:0,heelF:0,inhale:0,grip:1,chisel:1,hang:1,hangX:0,hangY:0};
const KEYS=Object.keys(P0).filter(k=>typeof P0[k]==='number');
function mix(a,b,t){const o={...a};for(const k of KEYS)o[k]=lerp(a[k],b[k],t);return o;}
function keyed(K,t){ // K: [[t, {params}, ease]] — nội suy giữa các khoá
  if(t<=K[0][0])return {...P0,...K[0][1]};
  for(let i=0;i<K.length-1;i++){const [ta,pa]=K[i],[tb,pb,e]=K[i+1];if(t<tb){const u=(t-ta)/(tb-ta);return mix({...P0,...pa},{...P0,...pb},(E[e]||E.io)(u));}}
  return {...P0,...K[K.length-1][1]};
}

// ---------------- Thư viện trạng thái ----------------
// Mỗi trạng thái: dur(ctx) và pose(t, ctx). ctx chứa: fatigue, bandY, power, posIndex.
// Lý do chuyển trạng thái nằm ở Life.next(), không ở đây.
const STRIKE=(c)=>{ // ba nhanh, một chậm. Nhịp tuyệt đối không đổi; LỰC thay đổi theo mệt (power).
  const pw=c.power, tired=c.fatigue;
  const K=[];
  const fast=(tb,first)=>{
    if(first)K.push([tb-.36,{hang:0,hx:-5,hy:-13,ha:-66,s1:11,s2:9,px:2}]);
    K.push([tb-.11,{hang:0,hx:-16,hy:-24*pw-3,ha:-92,s1:9,s2:7,px:0,shrug:.3}]);
    K.push([tb,{hang:0,hx:0,hy:0,ha:-60,s1:13,s2:11,px:4,py:1,heelB:.1},'inC']);
    K.push([tb+.04,{hang:0,hx:0,hy:0,ha:-60,s1:13,s2:11,px:4,py:1.2,heelB:.1},'lin']);       // giữ hình lúc chạm 40 ms
    K.push([tb+.15,{hang:0,hx:-3,hy:-9,ha:-68,s1:12,s2:10,px:3,py:.4},'outC']);              // búa vồ chết, nảy rất ít
  };
  fast(0,true);fast(.5);fast(1);
  K.push([1.40,{hang:0,hx:-6,hy:-15,ha:-70,s1:11,s2:9,px:2,inhale:.2},'outC']);
  K.push([2.30,{hang:0,hx:-96,hy:-112*pw,ha:-195,s1:4,s2:0,px:-1,py:-2.5,shrug:.9,heelF:.25,inhale:1},'outQ']);    // đỉnh: hít vào, ngả sau
  K.push([2.37+tired*.06,{hang:0,hx:-98,hy:-114*pw,ha:-198,s1:3,s2:-1,px:-1,py:-2.6,shrug:.9,heelF:.25,inhale:1},'lin']); // treo; mệt thì treo lâu hơn chút (gom sức) — vẫn kịp nhịp vì giáng nhanh hơn
  K.push([2.5,{hang:0,hx:0,hy:0,ha:-60,s1:19,s2:16,px:9,py:4,shrug:0,heelB:.55,heelF:0,inhale:-1},'inC']);            // chạm nặng: trọng tâm sang chân trước, gót sau nhấc
  K.push([2.58,{hang:0,hx:0,hy:0,ha:-60,s1:19,s2:16,px:9,py:4.3,heelB:.55,inhale:-1},'lin']);                          // giữ hình 80 ms
  K.push([2.95,{hang:0,hx:-8,hy:-9,ha:-72,s1:14,s2:11,px:5,py:1.5,heelB:.1,inhale:-.4},'outC']);
  return {dur:STRIKE_LEN,pose:t=>{const q={...keyed(K,t),look:0};
    // lấy đà là MỘT đường liền (không dừng giữa chừng): đi vòng ra sau đầu theo cung, không cắt ngang mặt
    if(t>1.40&&t<2.30){const u=(t-1.40)/.9,b=Math.sin(Math.PI*u)**2;q.hx-=38*b;q.hy+=8*b;} // sin² → vận tốc liên tục ở hai đầu
    return q;}};
};
const STATES={
  // Đọc vân: cúi gần, đầu dò dọc dải vân, tay xa lướt theo vân, búa thõng.
  quanSat:{dur:c=>3.2+c.fatigue*1.2,pose:(t,c,d)=>{const u=t/d;return {...keyed([[0,{hx:-34,hy:46,ha:100,s1:12,s2:12}],[.25*d,{hx:-34,hy:50,ha:100,s1:20,s2:18,px:5}],[.85*d,{hx:-34,hy:50,ha:100,s1:21,s2:19,px:6}],[d,{hx:-30,hy:44,ha:95,s1:12,s2:10,px:2}]],t),
    chisel:0,farK:ss(.15,.3,u)*(1-ss(.8,.95,u)),farX:FACE_X-14,farY:c.bandY-6+Math.sin(u*TAU*1.3)*14,look:1,lookX:FACE_X+4,lookY:c.bandY-6+Math.sin(u*TAU*1.3-.3)*16};}},
  // Chuẩn bị: đặt mũi đục vào dải, vặn góc, nắm lại cán búa (siết tay), dồn chân.
  chuanBi:{dur:()=>1.3,pose:(t,c,d)=>({...keyed([[0,{hang:1,hx:-30,hy:44,ha:95,s1:12,s2:10}],[.3,{hang:1,hx:-30,hy:44,ha:95,s1:12,s2:10}],[.75,{hang:0,hx:-12,hy:-4,ha:-62,s1:12,s2:10,px:2}],[1.0,{hang:0,hx:-6,hy:-14,ha:-66,s1:11,s2:9,px:2,grip:.6}],[1.3,{hang:0,hx:-5,hy:-13,ha:-66,s1:11,s2:9,px:2,grip:1}]],t),
    chisel:ss(0,.5,t),look:0})},
  go:STRIKE,
  // Lắng nghe: hạ búa, đứng yên, nín thở, nghiêng tai về khối. Đây là kinh nghiệm, không phải nghỉ.
  langNghe:{dur:c=>c.listenFor,pose:(t,c,d)=>({...keyed([[0,{hang:0,hx:-8,hy:-9,ha:-72,s1:14,s2:11,px:5}],[.55,{hang:1,hx:-42,hy:44,ha:100,s1:12,s2:10,px:3}],[d,{hang:1,hx:-43,hy:45,ha:100,s1:12,s2:10,px:3}]],t),
    look:2,tiltH:ss(.3,.9,t)*14,inhale:ss(.4,.9,t)*.5})},
  // Kiểm tra: giật mình nhẹ khi đá tách, rồi cúi xem, ngón cái miết vết tách.
  kiemTra:{dur:()=>2.4,pose:(t,c,d)=>({...keyed([[0,{hx:-43,hy:45,ha:100,s1:12,s2:10,px:3}],[.18,{hx:-48,hy:48,ha:105,s1:7,s2:5,px:-2,py:-1.2}],[.9,{hx:-30,hy:46,ha:95,s1:24,s2:20,px:7,py:1}],[2.0,{hx:-30,hy:46,ha:95,s1:24,s2:21,px:7,py:1}],[2.4,{hx:-34,hy:44,ha:98,s1:13,s2:11,px:3}]],t),
    chisel:1-ss(.3,.6,t)+ss(2.0,2.3,t),farK:ss(.4,.8,t)*(1-ss(1.9,2.3,t)),farX:FACE_X+2,farY:c.bandY+2+Math.sin(t*5)*4*ss(.9,1.2,t),look:3})},
  // Thổi bụi: cúi sát vết đục, thổi hai hơi, mạt bay ra.
  thoiBui:{dur:()=>1.6,pose:(t)=>({...keyed([[0,{hx:-34,hy:44,ha:98,s1:13,s2:11}],[.5,{hx:-34,hy:46,ha:98,s1:26,s2:26,px:8,py:1}],[1.2,{hx:-34,hy:46,ha:98,s1:26,s2:27,px:8,py:1}],[1.6,{hx:-34,hy:44,ha:98,s1:13,s2:11,px:3}]],t),
    look:3,inhale:t<.5?ss(0,.5,t):(Math.sin((t-.5)*TAU*1.8)>0?-1:.4)})},
  // Nghỉ tay: đặt búa tựa đùi, vẩy cổ tay cầm búa, thở sâu dần chậm lại.
  nghiTay:{dur:c=>2.5+c.fatigue*4,pose:(t,c,d)=>{const shake=ss(.6,.9,t)*(1-ss(1.8,2.2,t));return {...keyed([[0,{hx:-34,hy:44,ha:98,s1:12,s2:10}],[.7,{hangX:16+Math.sin(t*22)*3*shake,hangY:-6,ha:150,s1:4,s2:-2,px:-3,py:-1,shrug:-.3}],[d,{hangX:16,hangY:-6,ha:150,s1:5,s2:-1,px:-3,py:-1}]],t),
    chisel:1-ss(0,.5,t),farK:ss(.2,.6,t),farX:1372-6,farY:GROUND-70,look:4,inhale:Math.sin(t*TAU/(2.2+c.fatigue))*.9};}},
  // Lau mồ hôi: mặt trong cổ tay xa quệt trán từ trái sang phải, đầu ngửa nhẹ.
  lauMoHoi:{dur:()=>1.8,pose:(t)=>({...keyed([[0,{hx:-40,hy:48,ha:104,s1:8,s2:4}],[.5,{hx:-40,hy:48,ha:104,s1:2,s2:-6,px:-2}],[1.3,{hx:-40,hy:48,ha:104,s1:2,s2:-6,px:-2}],[1.8,{hx:-34,hy:44,ha:98,s1:12,s2:10}]],t),
    chisel:0,farK:ss(.15,.5,t)*(1-ss(1.3,1.7,t)),farX:0,farY:0,wipe:ss(.5,1.3,t),look:5})},
  // Đổi vị trí: bước sang thế thấp/cao. Bàn chân nhấc theo cung, đặt lại — bước là CỐ Ý, không phải trượt.
  doiViTri:{dur:()=>2.2,pose:(t)=>({...keyed([[0,{hx:-34,hy:44,ha:98,s1:12,s2:10}],[1.1,{hx:-34,hy:46,ha:100,s1:9,s2:8,py:-2}],[2.2,{hx:-34,hy:44,ha:98,s1:12,s2:10}]],t),chisel:0,look:1,lookX:FACE_X,lookY:GROUND-90})},
  // Phản ứng: quay đầu về nguồn tiếng lạ (người chơi khiếu vào khối), thân theo sau 80 ms, rồi nhìn lại vết.
  phanUng:{dur:()=>2.0,pose:(t)=>({...keyed([[0,{hx:-34,hy:44,ha:98,s1:12,s2:10}],[.3,{hx:-36,hy:46,ha:100,s1:6,s2:2,px:-3}],[1.5,{hx:-36,hy:46,ha:100,s1:6,s2:2,px:-3}],[2.0,{hx:-34,hy:44,ha:98,s1:12,s2:10}]],t),
    chisel:1-ss(0,.3,t)+ss(1.6,2,t),look:6})}
};

// ---------------- Đời sống: máy trạng thái với lý do rõ ràng ----------------
// Biến: fatigue (mỏi, tăng theo lực nhát, giảm khi nghỉ), sweat (mồ hôi, tăng theo mỏi và nắng), dust (mạt trên vết),
// progress (số lần tách ở vị trí hiện tại), pos (0 = ngang ngực, 1 = thấp), lastSplitOk.
export class Life{
  constructor({build='A',x=1372}={}){
    this.build=BUILDS[build];this.x0=x;this.state='quanSat';this.t=0;this.dur=3.2;this.prev=null;this.blendT=1;
    this.v={fatigue:.15,sweat:.1,dust:0,progress:0,pos:0,lastSplitOk:true,sun:0};this.log=[{t:0,s:'quanSat',why:'bắt đầu: đọc vân trước khi đục'}];
    this.events=[];this.cycleStart=null;this.pending=null;this.clock=0;this.reason='';
  }
  get ctx(){const v=this.v,k=this.posK??v.pos;return {fatigue:v.fatigue,power:1-.28*v.fatigue,bandY:lerp(1162,1184,k),listenFor:SPLIT_AT-STRIKE_LEN+.35,posIndex:v.pos,posK:k};}
  setState(s,why){this.prev={state:this.state,t:this.t,dur:this.dur};this.state=s;this.t=0;this.dur=s==='go'?STRIKE_LEN+LEAD:STATES[s].dur(this.ctx);this.blendT=0;this.log.push({t:+this.clock.toFixed(2),s,why});
    if(s==='go'){this.cycleStart=this.clock+LEAD;this.events.push({type:'cycle',at:this.cycleStart});}
    if(s==='doiViTri'){this.stepFrom=this.v.pos;this.v.pos=1-this.v.pos;}}
  next(){ // LÝ DO chuyển trạng thái
    const v=this.v,s=this.state;
    if(this.pending&&!['go','chuanBi'].includes(s)){const p=this.pending;this.pending=null;return this.setState('phanUng',p);}
    if(s==='quanSat')return this.setState('chuanBi','đã đọc xong vân, đặt đục');
    if(s==='chuanBi')return this.setState('go','vào nhịp ba nhanh một chậm');
    if(s==='go')return this.setState('langNghe','nghề của họ Thạch: gõ xong thì nghe tiếng về');
    if(s==='langNghe'){if(v.lastSplitOk)return this.setState('kiemTra','đá tách đúng nhịp 4, cúi xem vết');return this.setState('quanSat','tiếng về lệch, đá không tách — đọc lại vân');}
    if(s==='kiemTra'||s==='phanUng'){
      if(v.dust>=.8)return this.setState('thoiBui','mạt đầy vết, không thấy vân');
      if(v.fatigue>=.62)return this.setState('nghiTay','mỏi: thà nghỉ còn hơn để lệch nhịp');
      if(v.sweat>=.7)return this.setState('lauMoHoi','mồ hôi chảy xuống mắt');
      if(v.progress>=3)return this.setState('doiViTri','dải này đã tách đủ, chuyển xuống thế thấp');
      return this.setState('chuanBi','tiếp lượt sau ở cùng dải');}
    if(s==='thoiBui'){if(v.fatigue>=.62)return this.setState('nghiTay','thổi xong vết thì thấy mỏi, nghỉ tay');return this.setState('chuanBi','vết đã sạch');}
    if(s==='nghiTay'){if(v.sweat>=.4)return this.setState('lauMoHoi','nghỉ xong, lau mồ hôi trước khi cầm lại búa');return this.setState('quanSat','nghỉ xong, đọc lại vân');}
    if(s==='lauMoHoi')return this.setState('quanSat','lau xong, nhìn lại vân');
    if(s==='doiViTri'){v.progress=0;return this.setState('quanSat','vào thế mới, đọc vân mới');}
    return this.setState('quanSat','mặc định');
  }
  // gọi mỗi khung. sun: 0..1 (nắng chiếu vào người). Trả về tư thế đã trộn.
  update(dt,{sun=0}={}){
    this.clock+=dt;this.t+=dt;this.blendT=Math.min(1,this.blendT+dt/.28);const v=this.v;v.sun=sun;
    // sinh lý: mỏi giảm khi không gõ (nhanh hơn khi nghỉ tay), mồ hôi theo mỏi + nắng, khô dần
    const resting=this.state==='nghiTay';
    v.fatigue=clamp(v.fatigue-dt*(resting?.06:.004));
    v.sweat=clamp(v.sweat+dt*(.011*v.fatigue+.009*sun)-dt*(resting?.006:.002)-(this.state==='lauMoHoi'&&this.t>.5&&this.t<1.3?dt*.9:0));
    if(this.state==='thoiBui'&&this.t>.5)v.dust=Math.max(0,v.dust-dt*.9);
    // sự kiện của nhát gõ (để đồng bộ âm, hạt bụi, Hợp Hưởng)
    if(this.state==='go'){for(const [i,b] of BEATS.entries()){const k='b'+i;if(this.t-LEAD>=b.t&&!(this.fired||{})[k]){(this.fired=this.fired||{})[k]=1;
      const P=this.ctx.power;v.fatigue=clamp(v.fatigue+(b.heavy?.06:.018)*(1.2-P*.2));v.dust=clamp(v.dust+(b.heavy?.12:.05));
      this.events.push({type:'impact',i,heavy:b.heavy,at:this.cycleStart+b.t,power:P});this.kick=b.heavy?1:.5;}}}
    this.kick=Math.max(0,(this.kick||0)-dt*12);
    if(this.state==='langNghe'&&this.t>=SPLIT_AT-STRIKE_LEN&&!(this.fired||{}).split){(this.fired=this.fired||{}).split=1;
      if(v.lastSplitOk){v.progress++;this.events.push({type:'split',at:this.cycleStart+SPLIT_AT});}}
    // thế đứng chuyển LIÊN TỤC trong lúc bước (không nhảy), giữ nguyên ở các trạng thái khác
    this.posK=this.state==='doiViTri'?lerp(this.stepFrom,v.pos,ss(.15,.9,this.t/this.dur)):v.pos;
    if(this.t>=this.dur){this.fired={};this.next();}
    return this.pose(dt);
  }
  react(why){this.pending=why;}
  // tư thế hiện tại, trộn với trạng thái trước trong 0,28 s đầu
  pose(){
    const c=this.ctx,st=STATES[this.state];
    let p=(this.state==='go'?STRIKE(c):st).pose(this.state==='go'?this.t-LEAD:this.t,c,this.dur);
    if(this.blendT<1&&this.prev){const ps=STATES[this.prev.state],pp=(this.prev.state==='go'?STRIKE(c):ps).pose(Math.min(this.prev.dur,this.prev.t)-(this.prev.state==='go'?LEAD:0),c,this.prev.dur);p={...mix({...P0,...pp},{...P0,...p},E.io(this.blendT)),look:p.look,lookX:p.lookX,lookY:p.lookY,wipe:p.wipe};}
    p.state=this.state;p.stateT=this.t;
    if(this.state==='doiViTri'){p.step=this.t/this.dur;p.stepFrom=this.stepFrom;}
    return {...P0,...p};
  }
}

// ---------------- Giải tư thế → khớp ----------------
// Trả về mọi khớp, chuôi/mũi đục, đầu búa, chân, để vẽ và để kiểm tra (trượt chân, xuyên, sai tiếp xúc).
export function solve(R,p,dt,{x0=1372,bandY=1150,pos=0,posK}={}){
  const pk=posK??R.posK??pos;
  const B=R.build;R.sp=R.sp||{head:spring1(),hipY:spring1(),hipX:spring1(),tilt:spring1()};
  // chân: hai thế đứng. pos 1 = tấn rộng và thấp hơn (đục dải thấp)
  const st=[B.stance[0]+5*pk,B.stance[1]-4*pk];
  let fF={x:x0+st[0],y:GROUND},bF={x:x0+st[1],y:GROUND};
  if(p.step!==undefined){ // bước đổi thế: chân sau rồi chân trước, mỗi chân nhấc theo cung 9 đơn vị
    const from=p.stepFrom?[B.stance[0]+5,B.stance[1]-4]:B.stance,to=p.stepFrom?B.stance:[B.stance[0]+5,B.stance[1]-4];
    const ub=ss(.1,.45,p.step),uf=ss(.5,.85,p.step);
    bF={x:x0+lerp(from[1],to[1],ub),y:GROUND-Math.sin(Math.PI*ub)*9};fF={x:x0+lerp(from[0],to[0],uf),y:GROUND-Math.sin(Math.PI*uf)*9};
  }
  const hipH=B.hipH-8*pk;
  const hipXraw=x0+p.px, hipYraw=GROUND-hipH+p.py;
  let hipX=stepSpring(R.sp.hipX,hipXraw,dt||1/60,8);const hipY=stepSpring(R.sp.hipY,hipYraw,dt||1/60,7);
  const hunch=(B.hunch||0)*DEG;
  const lean2=9*DEG*pk; // thế thấp: khom thêm
  const a1=-Math.PI/2+p.s1*DEG+hunch*.4+lean2,a2=a1+(p.s2-p.s1)*DEG+hunch*.8+lean2*.5;
  const breath=p.inhale*1.2+Math.sin((R.bclock=(R.bclock||0)+(dt||1/60))*TAU/3.6)*.8;
  const s1={x:hipX+Math.cos(a1)*B.spine1,y:hipY+Math.sin(a1)*B.spine1};
  const chest={x:s1.x+Math.cos(a2)*B.spine2,y:s1.y+Math.sin(a2)*B.spine2-breath*.5-p.shrug*2};
  const neck={x:chest.x+Math.cos(a2+.15)*B.neck,y:chest.y+Math.sin(a2+.15)*B.neck};
  const shN={x:chest.x+3,y:chest.y+3-p.shrug*3},shF={x:chest.x-5,y:chest.y+4-p.shrug*2.5};
  // đục: mũi cố định trên mặt đá, nghiêng 30° xuống (đục tách theo vân)
  const chAng=30*DEG,tip={x:FACE_X,y:bandY},butt={x:tip.x-Math.cos(chAng)*30,y:tip.y-Math.sin(chAng)*30};
  // nhìn: luôn ở mũi đục khi gõ; các trạng thái khác có mục tiêu riêng
  const LOOK=[tip,{x:p.lookX,y:p.lookY},{x:tip.x-6,y:tip.y-70},{x:tip.x+4,y:tip.y+4},{x:x0+60,y:GROUND-20},{x:x0-40,y:GROUND-220},{x:x0-260,y:GROUND-70}];
  const L=LOOK[p.look|0]||tip;let headA=Math.atan2(L.y-neck.y,L.x-neck.x)+p.tiltH*DEG;
  headA=clamp(headA,-1.4,1.1);headA=stepSpring(R.sp.head,headA,dt||1/60,3.2);
  const head={x:neck.x+Math.cos(-Math.PI/2+(a2+Math.PI/2)*.5)*B.head*.9,y:neck.y-B.head*.85};
  // búa: đầu búa = chuôi đục + (hx,hy). Cán dài 24, nắm ở 70 % (thợ đá cầm ngắn để kiểm soát).
  // (hx,hy) là vị trí MẶT BÚA so với chuôi đục. Lúc chạm = (0,0) → sai số tiếp xúc bằng 0 theo cấu tạo, và
  // pháp tuyến mặt búa (ha+90°) trùng trục đục (30°) khi ha = −60° → nhát gõ "vuông", không trượt.
  const haS=p.ha*DEG,fdS={x:Math.cos(haS+Math.PI/2),y:Math.sin(haS+Math.PI/2)};
  const faceS={x:butt.x+p.hx,y:butt.y+p.hy},hhS={x:faceS.x-fdS.x*11,y:faceS.y-fdS.y*11},nhS={x:hhS.x-Math.cos(haS)*22,y:hhS.y-Math.sin(haS)*22};
  // khi không gõ: búa thõng theo tay buông bên đùi (neo theo hông, không theo đục) — tay không bao giờ phải với
  const haH=(p.hang>0&&p.ha>60?p.ha:95)*DEG,nhH={x:hipX+13+p.hangX,y:hipY+1+p.hangY};
  const k=p.hang,nh={x:lerp(nhS.x,nhH.x,k),y:lerp(nhS.y,nhH.y,k)};
  let dA=((haH-haS+3*Math.PI)%(2*Math.PI))-Math.PI;const ha=haS+dA*k;
  const hh={x:nh.x+Math.cos(ha)*22,y:nh.y+Math.sin(ha)*22},fd={x:Math.cos(ha+Math.PI/2),y:Math.sin(ha+Math.PI/2)},face={x:hh.x+fd.x*11,y:hh.y+fd.y*11};let haF=null;
  // tay xa: giữ đục (ngón quanh thân đục, cách chuôi 9) hoặc làm việc khác
  const kick=R.kick||0; // phản lực: tay giữ đục bị đẩy lùi theo trục đục, rồi hồi
  let fh={x:butt.x+Math.cos(chAng)*9-Math.cos(chAng)*kick*2.2,y:butt.y+Math.sin(chAng)*9-Math.sin(chAng)*kick*2.2};
  if(p.farK>0){const tgt=p.wipe!==undefined&&p.look===5?{x:head.x+6-p.wipe*14,y:head.y-8}:{x:p.farX,y:p.farY};fh={x:lerp(fh.x,tgt.x,p.farK),y:lerp(fh.y,tgt.y,p.farK)};}
  if(p.look===5&&p.wipe!==undefined){fh={x:lerp(fh.x,head.x+8-p.wipe*16,p.farK),y:lerp(fh.y,head.y-9,p.farK)};}
  // RÀNG BUỘC 1 — tay giữ đục là điểm tựa: nếu thân lùi quá tầm với, thân (từ hông lên) dịch về phía đục, không để tay bị kéo rời.
  const armLen=B.upper+B.fore;
  // RÀNG BUỘC 1+2 — hai bàn tay là điểm tựa (tay xa giữ đục; tay gần khi đang gõ): nếu ngoài tầm, THÂN dịch về phía tay
  // (từ hông lên), không kéo tay rời dụng cụ. Thứ tự ưu tiên: tiếp xúc búa–đục > tư thế thân.
  // Tăng tức thì để giữ tiếp xúc, nhả mềm bằng lò xo để thân không bật về khi buông dụng cụ.
  {let wx=0,wy=0;const lim=armLen*.97;
   const need=(sh,hd,w)=>{const sx=sh.x+wx,sy=sh.y+wy,d=Math.hypot(hd.x-sx,hd.y-sy);if(d>lim&&w>0){const k2=(d-lim)/d*w;wx+=(hd.x-sx)*k2;wy+=(hd.y-sy)*k2;}};
   for(let it=0;it<3;it++){need(shF,fh,clamp((p.chisel-.3)/.4));need(shN,nh,(1-clamp(p.hang*2))*ss(34,12,Math.hypot(p.hx,p.hy)));} // tay gần chỉ kéo thân khi búa sát chuôi đục
   R.sw=R.sw||{x:{x:null,v:0},y:{x:null,v:0}};
   const rel=(sp,want)=>{const prev=sp.x??0;const sm=stepSpring(sp,want,dt||1/60,3);const use=Math.abs(want)>=Math.abs(prev)||Math.sign(want)!==Math.sign(prev)&&want!==0?want:sm;sp.x=use;return use;};
   const ux=rel(R.sw.x,wx),uy=rel(R.sw.y,wy);
   if(ux||uy){for(const o of [s1,chest,neck,shN,shF,head])o.x+=ux,o.y+=uy;hipX+=ux*.6;}}
  {const d=Math.hypot(nh.x-shN.x,nh.y-shN.y),lim=armLen*.985;if(d>lim){const k2=lim/d;nh.x=shN.x+(nh.x-shN.x)*k2;nh.y=shN.y+(nh.y-shN.y)*k2;}}
  const armN=ik2(shN.x,shN.y,nh.x,nh.y,B.upper,B.fore,-1),armF=ik2(shF.x,shF.y,fh.x,fh.y,B.upper,B.fore,-1);
  // RÀNG BUỘC 3 — cổ tay: góc cán búa so với cẳng tay ≤ 100°; quá thì cán xoay theo cẳng tay.
  {const fa=Math.atan2(nh.y-armN.jy,nh.x-armN.jx);let wr=((ha-fa+3*Math.PI)%(2*Math.PI))-Math.PI;const lim=100*DEG;
   const nearContact=Math.hypot(p.hx,p.hy)<10&&p.hang<.5; // sát lúc chạm: ưu tiên tiếp xúc vuông, không ép cổ tay
   if(Math.abs(wr)>lim&&!nearContact){haF=fa+Math.sign(wr)*lim;}}
  if(haF!==null){hh.x=nh.x+Math.cos(haF)*22;hh.y=nh.y+Math.sin(haF)*22;fd.x=Math.cos(haF+Math.PI/2);fd.y=Math.sin(haF+Math.PI/2);face.x=hh.x+fd.x*11;face.y=hh.y+fd.y*11;}
  const haOut=haF!==null?haF:ha;
  // bàn chân lăn: nhấc gót quanh mũi bàn chân (khớp ngón)
  const foot=(F,heel,dir)=>{const toe={x:F.x+dir*B.foot*.55,y:F.y},hl={x:F.x-dir*B.foot*.45,y:F.y-heel*9},ankle={x:lerp(hl.x,toe.x,.25),y:hl.y-6-heel*2};return {toe,heel:hl,ankle};};
  const fFo=foot(fF,p.heelF,1),bFo=foot(bF,p.heelB,1);
  const legF=ik2(hipX+B.hipW*.35,hipY,fFo.ankle.x,fFo.ankle.y,B.thigh,B.shin,-1),legB=ik2(hipX-B.hipW*.35,hipY,bFo.ankle.x,bFo.ankle.y,B.thigh,B.shin,1);
  const reachN=Math.hypot(nh.x-shN.x,nh.y-shN.y)/(B.upper+B.fore),reachF=Math.hypot(fh.x-shF.x,fh.y-shF.y)/(B.upper+B.fore);
  const legReach=Math.hypot(fFo.ankle.x-hipX,fFo.ankle.y-hipY)/(B.thigh+B.shin);
  return {face,fd,B,hip:{x:hipX,y:hipY},s1,chest,neck,head,headA,shN,shF,armN,armF,nh,fh,hh,ha:haOut,tip,butt,chAng,fF,bF,fFo,bFo,legF,legB,a1,a2,p,reach:{n:reachN,f:reachF,leg:legReach},chiselHeld:p.chisel>.5};
}

// ---------------- Vẽ: dựng khối bán hiện thực (TẠM) ----------------
// Mỗi chi là một trụ đổ bóng: màu nền, sáng ở mép đón nguồn sáng (trên trái), ánh dội ấm nhạt ở mép phải (mặt khai mới).
// Đây là "proxy khối" để thử ánh sáng/chuyển động; tranh chính thức thay từng lớp theo PRODUCTION_PACK.
const SKIN={base:'#8a5f45',dark:'#5a3b2b',lit:'#b88663',bounce:'#a98a72'},
  CLOTH={base:'#5b4a3a',dark:'#33281f',lit:'#7d6650',bounce:'#7a6c5c'},
  PANTS={base:'#3f3a33',dark:'#25211d',lit:'#5a534a',bounce:'#5e5a52'},
  SASH={base:'#6b2f28',dark:'#3f1b17',lit:'#8a4136'},STEEL={base:'#6f7a7c',lit:'#c3cccb',dark:'#3a4243'},WOOD={base:'#6a4a30',dark:'#3e2a1a',lit:'#8d6a48'};
function shadeLimb(x,a,b,w0,w1,M,{light=-2.4,bounce=true,lightK=1}={}){
  const ang=Math.atan2(b.y-a.y,b.x-a.x),nx=-Math.sin(ang),ny=Math.cos(ang);
  // hướng pháp tuyến nào gần nguồn sáng hơn thì mép đó sáng
  const ldx=Math.cos(light),ldy=Math.sin(light),side=(nx*ldx+ny*ldy)>0?1:-1;
  const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,wm=(w0+w1)/2;
  const g=x.createLinearGradient(mx+nx*wm*side,my+ny*wm*side,mx-nx*wm*side,my-ny*wm*side);
  g.addColorStop(0,M.lit);g.addColorStop(.35,M.base);g.addColorStop(.8,M.dark);g.addColorStop(1,bounce&&M.bounce?M.bounce:M.dark);
  x.fillStyle=g;x.beginPath();x.moveTo(a.x+nx*w0,a.y+ny*w0);x.lineTo(b.x+nx*w1,b.y+ny*w1);x.arc(b.x,b.y,w1,ang+Math.PI/2,ang-Math.PI/2,true);
  x.lineTo(a.x-nx*w0,a.y-ny*w0);x.arc(a.x,a.y,w0,ang-Math.PI/2,ang+Math.PI/2,true);x.closePath();x.fill();
}
function hand(x,at,toward,size,M,closed=1){
  const ang=Math.atan2(toward.y-at.y,toward.x-at.x);x.save();x.translate(at.x,at.y);x.rotate(ang);
  const g=x.createLinearGradient(0,-size,0,size);g.addColorStop(0,M.lit);g.addColorStop(.5,M.base);g.addColorStop(1,M.dark);x.fillStyle=g;
  x.beginPath();x.ellipse(size*.3,0,size*.95,size*(.62+.15*(1-closed)),0,0,TAU);x.fill(); // lòng bàn tay dày
  x.beginPath();x.ellipse(-size*.1,-size*.55,size*.42,size*.25,-.6,0,TAU);x.fill();       // ngón cái
  x.strokeStyle=M.dark;x.lineWidth=.8;x.globalAlpha=.6;for(let i=0;i<3;i++){x.beginPath();x.moveTo(size*(.55+i*.18),-size*.45);x.lineTo(size*(.55+i*.18),size*.4);x.stroke();}x.globalAlpha=1; // khe ngón
  x.restore();
}
export function draw3(x,R,S,{skeleton=false,anchors=false,neutral=false,ghost=false}={}){
  const B=S.B,p=S.p,J=o=>({x:o.jx,y:o.jy}),legB=J(S.legB),legF=J(S.legF),armF=J(S.armF),armN=J(S.armN);
  if(ghost){x.globalAlpha=.25;}
  // --- lớp xa ---
  shadeLimb(x,S.hip,legB,B.legW[0],B.legW[1],PANTS,{bounce:false});
  shadeLimb(x,legB,{x:S.bFo.ankle.x,y:S.bFo.ankle.y},B.legW[1]*.75,B.legW[2],SKIN,{bounce:false});
  footShape(x,S.bFo,SKIN,true);
  shadeLimb(x,S.shF,armF,B.armW[0]*.95,B.armW[1]*.9,CLOTH,{bounce:false});
  shadeLimb(x,armF,S.fh,B.armW[1]*.8,B.armW[2]*.75,SKIN,{bounce:false});
  if(p.chisel>.5){chiselShape(x,S);}
  hand(x,S.fh,S.chiselHeld?S.tip:{x:S.fh.x+10,y:S.fh.y},B.hand*.9,{lit:'#8a6048',base:'#6a4634',dark:'#3e281d'});
  // --- thân: áo cánh nâu, vạt chéo, đai son, vết mồ hôi sẫm dưới nách và lưng ---
  const {hip,s1,chest}=S,shw=B.shoulderW,hw=B.hipW,cd=B.chestD;
  const n1={x:Math.cos(S.a1+Math.PI/2),y:Math.sin(S.a1+Math.PI/2)},n2={x:Math.cos(S.a2+Math.PI/2),y:Math.sin(S.a2+Math.PI/2)};
  const back=(o,w)=>({x:o.x-n2.x*w,y:o.y-n2.y*w}),front=(o,w)=>({x:o.x+n2.x*w,y:o.y+n2.y*w});
  const bk1=back(chest,shw*.75),bk2={x:s1.x-n1.x*hw*1.05,y:s1.y-n1.y*hw*1.05},bk3={x:hip.x-n1.x*hw,y:hip.y-n1.y*hw+12};
  const fr3={x:hip.x+n1.x*(hw+B.belly*.5),y:hip.y+n1.y*(hw+B.belly*.5)+13},fr2={x:s1.x+n1.x*(cd*.8+B.belly),y:s1.y+n1.y*(cd*.8+B.belly)},fr1=front(chest,cd*.85);
  const top={x:chest.x-Math.cos(S.a2)*4,y:chest.y-Math.sin(S.a2)*4};
  const g=x.createLinearGradient(bk2.x,bk2.y,fr2.x,fr2.y);g.addColorStop(0,CLOTH.lit);g.addColorStop(.45,CLOTH.base);g.addColorStop(.85,CLOTH.dark);g.addColorStop(1,CLOTH.bounce);
  x.fillStyle=g;x.beginPath();x.moveTo(top.x,top.y);x.quadraticCurveTo(bk1.x-3,bk1.y,bk2.x,bk2.y);x.quadraticCurveTo(bk3.x-3,bk3.y-6,bk3.x,bk3.y);
  x.lineTo(fr3.x,fr3.y);x.quadraticCurveTo(fr2.x+2,fr2.y+4,fr2.x,fr2.y);x.quadraticCurveTo(fr1.x+3,fr1.y,top.x+n2.x*4,top.y+n2.y*4);x.closePath();x.fill();
  x.strokeStyle='rgba(30,22,16,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(S.neck.x+2,S.neck.y+6);x.quadraticCurveTo(chest.x+cd*.6,chest.y+12,s1.x+cd*.5,s1.y+8);x.stroke(); // vạt chéo áo cánh
  if(R.v&&R.v.sweat>.2){x.fillStyle=`rgba(30,20,12,${.25*R.v.sweat})`;x.beginPath();x.ellipse(chest.x-2,chest.y+14,6,9,S.a2,0,TAU);x.fill();x.beginPath();x.ellipse(s1.x-hw*.6,s1.y,5,11,S.a1,0,TAU);x.fill();}
  shadeLimb(x,{x:hip.x-n1.x*hw*.95,y:hip.y-n1.y*hw*.95-2},{x:hip.x+n1.x*(hw+B.belly*.5),y:hip.y+n1.y*(hw+B.belly*.5)-2},3.6,3.6,SASH,{bounce:false}); // đai vải son quấn eo
  // --- chân trước: quần xắn, bắp chân trần ---
  shadeLimb(x,S.hip,legF,B.legW[0],B.legW[1],PANTS);
  x.fillStyle=PANTS.dark;x.beginPath();x.ellipse(S.legF.jx+2,S.legF.jy+5,B.legW[1]*.95,4,0,0,TAU);x.fill(); // nếp xắn ống
  shadeLimb(x,{x:S.legF.jx,y:S.legF.jy+5},S.fFo.ankle,B.legW[1]*.72,B.legW[2],SKIN);
  footShape(x,S.fFo,SKIN,false);
  // --- cổ, đầu: mặt nghiêng, gò má, quai hàm vuông, râu lún phún, tai, khăn quấn ---
  shadeLimb(x,{x:S.neck.x-1,y:S.neck.y+8},S.neck,7.5,7,SKIN);
  drawHead(x,S,B,R);
  // --- tay gần cầm búa ---
  shadeLimb(x,S.shN,armN,B.armW[0],B.armW[1],CLOTH);
  {const g2=x.createRadialGradient(S.shN.x-3,S.shN.y-3,1,S.shN.x,S.shN.y,B.armW[0]*1.3);g2.addColorStop(0,CLOTH.lit);g2.addColorStop(1,CLOTH.base);x.fillStyle=g2;x.globalAlpha=.85;x.beginPath();x.ellipse(S.shN.x+1,S.shN.y+3,B.armW[0]*1.05,B.armW[0]*.9,S.a2,0,TAU);x.fill();x.globalAlpha=1;} // bắp vai
  x.fillStyle=CLOTH.dark;x.beginPath();x.ellipse(S.armN.jx,S.armN.jy,B.armW[1]*1.05,5,Math.atan2(S.nh.y-S.armN.jy,S.nh.x-S.armN.jx)+Math.PI/2,0,TAU);x.fill(); // tay áo xắn
  shadeLimb(x,armN,S.nh,B.armW[1]*.85,B.armW[2]*.8,SKIN);
  hammerShape(x,S);
  hand(x,S.nh,S.hh,B.hand,SKIN,p.grip);
  if(ghost)x.globalAlpha=1;
  if(skeleton)drawSkeleton(x,S);
  if(anchors)drawAnchors(x,S);
}
function footShape(x,F,M,far){
  const g=x.createLinearGradient(F.heel.x,F.ankle.y,F.toe.x,F.toe.y);g.addColorStop(0,far?M.dark:M.base);g.addColorStop(1,far?M.dark:M.dark);x.fillStyle=g;
  x.beginPath();x.moveTo(F.ankle.x-5,F.ankle.y);x.quadraticCurveTo(F.heel.x-3,F.heel.y-2,F.heel.x,F.heel.y);x.lineTo(F.toe.x+2,F.toe.y);x.quadraticCurveTo(F.toe.x,F.toe.y-6,F.ankle.x+6,F.ankle.y-1);x.closePath();x.fill();
  x.fillStyle='#3a2a20';x.fillRect(F.heel.x,F.heel.y-1.5,F.toe.x-F.heel.x,1.5); // gan bàn chân chai sẫm
}
function chiselShape(x,S){const {butt,tip}=S;x.save();
  shadeLimb(x,butt,tip,2.6,1.4,STEEL,{bounce:false});
  x.fillStyle=STEEL.dark;x.beginPath();x.ellipse(butt.x,butt.y,3.4,3.4,0,0,TAU);x.fill(); // đầu đục nở bè vì bị búa nện nhiều năm
  x.fillStyle=STEEL.lit;x.globalAlpha=.8;x.beginPath();x.arc(butt.x-.8,butt.y-.8,1.3,0,TAU);x.fill();x.globalAlpha=1;x.restore();}
function hammerShape(x,S){const {nh,hh,ha}=S;
  shadeLimb(x,{x:nh.x-Math.cos(ha)*5,y:nh.y-Math.sin(ha)*5},hh,2.3,2.6,WOOD,{bounce:false});
  x.save();x.translate(hh.x,hh.y);x.rotate(ha+Math.PI/2);
  const g=x.createLinearGradient(-6,0,6,0);g.addColorStop(0,STEEL.lit);g.addColorStop(.4,STEEL.base);g.addColorStop(1,STEEL.dark);x.fillStyle=g;
  x.beginPath();x.roundRect?x.roundRect(-11,-6,22,12,2):x.rect(-11,-6,22,12);x.fill(); // búa tạ tay ~1,5 kg, hai mặt bằng
  x.fillStyle='rgba(20,22,22,.5)';x.fillRect(-11,-6,2.5,12);x.fillRect(8.5,-6,2.5,12);x.restore();}
function drawHead(x,S,B,R){
  const {head,headA}=S,r=B.head;x.save();x.translate(head.x,head.y);x.rotate(headA*.55+.1);
  const g=x.createRadialGradient(-r*.35,-r*.4,1,0,0,r*1.3);g.addColorStop(0,SKIN.lit);g.addColorStop(.55,SKIN.base);g.addColorStop(1,SKIN.dark);x.fillStyle=g;
  // sọ + mặt nghiêng: trán, sống mũi, môi, cằm vuông
  x.beginPath();x.moveTo(-r*.95,-r*.2);x.quadraticCurveTo(-r*.9,-r*1.05,0,-r*1.05);x.quadraticCurveTo(r*.85,-r*.95,r*.92,-r*.3);
  x.lineTo(r*1.22,r*.12);x.lineTo(r*.95,r*.3);x.quadraticCurveTo(r*1.02,r*.5,r*.92,r*.62);x.lineTo(r*.85,r*.95);x.quadraticCurveTo(r*.3,r*1.12,-r*.25,r*.88);x.quadraticCurveTo(-r*.85,r*.6,-r*.95,-r*.2);x.closePath();x.fill();
  x.fillStyle='rgba(40,28,22,.35)';x.beginPath();x.ellipse(r*.45,r*.7,r*.45,r*.28,.3,0,TAU);x.fill(); // râu lún phún vùng hàm
  x.fillStyle=SKIN.dark;x.beginPath();x.ellipse(-r*.2,r*.05,r*.22,r*.3,0,0,TAU);x.fill(); // tai
  x.strokeStyle='#2a1c14';x.lineWidth=1.6;x.beginPath();x.moveTo(r*.42,-r*.28);x.lineTo(r*.78,-r*.33);x.stroke(); // mày rậm, cau
  x.fillStyle='#1d1410';x.beginPath();x.ellipse(r*.66,-r*.12,r*.1,r*.07,0,0,TAU);x.fill(); // mắt (híp, quen nheo vì mạt đá)
  x.strokeStyle='rgba(30,20,14,.5)';x.lineWidth=.8;x.beginPath();x.moveTo(r*.78,-r*.02);x.lineTo(r*.95,r*.1);x.stroke(); // vết chân chim
  // khăn quấn đầu nâu sẫm, nút sau gáy
  const kg=x.createLinearGradient(0,-r*1.3,0,-r*.2);kg.addColorStop(0,'#5a4636');kg.addColorStop(1,'#2e231b');x.fillStyle=kg;
  x.beginPath();x.moveTo(-r*1.02,-r*.15);x.quadraticCurveTo(-r*1.05,-r*1.2,0,-r*1.18);x.quadraticCurveTo(r*.9,-r*1.1,r*.88,-r*.45);x.quadraticCurveTo(r*.2,-r*.65,-r*1.02,-r*.15);x.fill();
  x.beginPath();x.ellipse(-r*1.05,-r*.35,r*.32,r*.26,0,0,TAU);x.fill();
  x.strokeStyle='rgba(120,100,80,.35)';x.lineWidth=.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-r*.9,-r*(.4+i*.2));x.quadraticCurveTo(0,-r*(.75+i*.15),r*.8,-r*(.55+i*.12));x.stroke();}
  if(R.v&&R.v.sweat>.45){x.fillStyle=`rgba(230,225,215,${(R.v.sweat-.45)*1.4})`;x.beginPath();x.arc(r*.55,-r*.42,1.2,0,TAU);x.fill();x.beginPath();x.arc(r*.3,-r*.5,.9,0,TAU);x.fill();} // giọt mồ hôi đọng dưới mép khăn
  x.restore();
}
function drawSkeleton(x,S){
  x.save();x.strokeStyle='#7fe0ff';x.fillStyle='#7fe0ff';x.lineWidth=1.3;
  const seg=(a,b)=>{x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();};const jt=(a)=>{x.beginPath();x.arc(a.x,a.y,2.2,0,TAU);x.fill();};
  const J=o=>({x:o.jx??o.x,y:o.jy??o.y});
  [[S.hip,S.s1],[S.s1,S.chest],[S.chest,S.neck],[S.neck,S.head],[S.chest,S.shN],[S.chest,S.shF],[S.shN,J(S.armN)],[J(S.armN),S.nh],[S.shF,J(S.armF)],[J(S.armF),S.fh],
    [S.hip,J(S.legF)],[J(S.legF),S.fFo.ankle],[S.fFo.ankle,S.fFo.toe],[S.hip,J(S.legB)],[J(S.legB),S.bFo.ankle],[S.bFo.ankle,S.bFo.toe]].forEach(([a,b])=>seg(a,b));
  [S.hip,S.s1,S.chest,S.neck,S.head,S.shN,S.shF,J(S.armN),J(S.armF),S.nh,S.fh,J(S.legF),J(S.legB),S.fFo.ankle,S.bFo.ankle].forEach(jt);x.restore();
}
function drawAnchors(x,S){
  x.save();const mk=(a,c,l)=>{x.strokeStyle=c;x.lineWidth=1.4;x.beginPath();x.moveTo(a.x-5,a.y);x.lineTo(a.x+5,a.y);x.moveTo(a.x,a.y-5);x.lineTo(a.x,a.y+5);x.stroke();x.fillStyle=c;x.font='9px system-ui';x.fillText(l,a.x+6,a.y-4);};
  mk(S.fFo.toe,'#ffd166','mũi chân');mk(S.fFo.heel,'#ffd166','gót');mk(S.bFo.toe,'#ffd166','');mk(S.bFo.heel,'#ffd166','');
  mk(S.tip,'#ff6b6b','mũi đục');mk(S.butt,'#ff6b6b','chuôi');mk(S.hh,'#06d6a0','đầu búa');mk(S.nh,'#06d6a0','nắm');mk(S.fh,'#06d6a0','');mk(S.hip,'#c77dff','hông');
  x.restore();
}

// ---------------- Bóng, ánh, hạt — hòa vào cảnh ----------------
// Bóng tiếp xúc: hai lõi dưới hai bàn chân + quầng chung. Bóng đổ: hình nhân vật chiếu xuống sân theo hướng sáng.
export function contactShadow(x,S){
  x.save();for(const F of [S.fFo,S.bFo]){const cx=(F.heel.x+F.toe.x)/2,lift=GROUND-Math.min(F.heel.y,F.toe.y),k=Math.max(.2,1-lift/12);
    const g=x.createRadialGradient(cx,GROUND+1,1,cx,GROUND+1,16);g.addColorStop(0,`rgba(8,8,6,${.55*k})`);g.addColorStop(1,'rgba(8,8,6,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,GROUND+1,16,3.5,0,0,TAU);x.fill();}
  const mid=(S.fF.x+S.bF.x)/2,g=x.createRadialGradient(mid,GROUND+2,4,mid,GROUND+2,46);g.addColorStop(0,'rgba(8,8,6,.32)');g.addColorStop(1,'rgba(8,8,6,0)');x.fillStyle=g;x.beginPath();x.ellipse(mid,GROUND+2,46,6,0,0,TAU);x.fill();x.restore();
}
// Bóng đổ: vẽ lại nhân vật vào canvas tạm (đen), rồi ép dẹt + xiên theo hướng sáng lên mặt sân.
let shadowCanvas=null;
export function castShadow(x,R,S,{lightX=-.9,strength=.32,blur=3}={}){
  if(typeof document==='undefined')return;
  const w=260,h=260;shadowCanvas=shadowCanvas||document.createElement('canvas');shadowCanvas.width=w;shadowCanvas.height=h;
  const c=shadowCanvas.getContext('2d');c.clearRect(0,0,w,h);c.save();c.translate(w/2-S.hip.x,h-6-GROUND);draw3(c,R,S);c.restore();
  c.globalCompositeOperation='source-in';c.fillStyle='#000';c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';
  x.save();x.globalAlpha=strength;x.filter=`blur(${blur}px)`;
  // gốc là chân (y = GROUND); ép chiều cao còn 0,28 và xiên theo hướng nắng (nắng từ trên trái → bóng đổ sang phải)
  x.setTransform(...matMul(x.getTransform(),[1,0,-lightX*.9,-.28,S.hip.x-w/2,GROUND+(h-6)*.28]));
  x.drawImage(shadowCanvas,0,0);x.restore();
}
function matMul(m,[a,b,c,d,e,f]){return [m.a*a+m.c*b,m.b*a+m.d*b,m.a*c+m.c*d,m.b*c+m.d*d,m.a*e+m.c*f+m.e,m.b*e+m.d*f+m.f];}

// Mạt đá và bụi: bắn ra tại mũi đục theo hướng ngược đục, rơi có trọng lực, nảy trên sân, nằm lại thành đống nhỏ.
export class Debris{
  constructor(seed=3){this.p=[];this.rest=[];this.s=seed;}
  rnd(){this.s=(this.s*1664525+1013904223)>>>0;return this.s/4294967296;}
  burst(at,{heavy=false,power=1}={}){const n=Math.round((heavy?14:5)*power);
    for(let i=0;i<n;i++){const a=Math.PI+(-.9+this.rnd()*1.2),sp=(60+this.rnd()*160)*(heavy?1.3:1)*power;this.p.push({x:at.x-1,y:at.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,r:.8+this.rnd()*2.2*(heavy?1.3:1),chip:this.rnd()<.55,rot:this.rnd()*6,vr:(this.rnd()-.5)*20,life:0});}
    for(let i=0;i<(heavy?10:4);i++)this.p.push({x:at.x-2,y:at.y,vx:-20-this.rnd()*50,vy:-10-this.rnd()*30,r:3+this.rnd()*5,dust:true,life:0});}
  blow(at){for(let i=0;i<12;i++)this.p.push({x:at.x+2,y:at.y+this.rnd()*6-3,vx:30+this.rnd()*70,vy:-10-this.rnd()*25,r:2.5+this.rnd()*4,dust:true,life:0});}
  step(dt){for(const q of this.p){q.life+=dt;if(q.dust){q.vx*=1-dt*1.6;q.vy=q.vy*(1-dt*1.6)-8*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;continue;}
      q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot+=q.vr*dt;
      if(q.y>=GROUND+2){q.y=GROUND+2;q.vy*=-.32;q.vx*=.55;q.vr*=.5;if(Math.abs(q.vy)<25){q.done=true;if(q.chip&&this.rest.length<220)this.rest.push({x:q.x,y:GROUND+1+this.rnd()*3,r:q.r,rot:q.rot});}}}
    this.p=this.p.filter(q=>!q.done&&!(q.dust&&q.life>1.6));}
  draw(x){x.save();for(const q of this.rest){x.fillStyle='rgba(178,176,164,.75)';x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}
    for(const q of this.p){if(q.dust){x.fillStyle=`rgba(205,200,185,${.35*(1-q.life/1.6)})`;x.beginPath();x.arc(q.x,q.y,q.r*(1+q.life*1.5),0,TAU);x.fill();}
      else{x.fillStyle='#c4c1b2';x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}}x.restore();}
}

// ---------------- Bảng bộ phận cho sản xuất tranh (PRODUCTION_PACK) ----------------
// Mỗi bộ phận: tên tệp, xương gắn, chiều dài khớp-khớp (đơn vị thế giới), bề rộng tối đa, điểm neo (pivot) và điểm khớp con.
export function partList(build='A',scale=4){const B=BUILDS[build];const L=(name,file,bone,len,w,pivot,child,note)=>({name,file,bone,len,w,imgW:Math.round((len+2*w)*scale),imgH:Math.round(2*w*scale),pivot:pivot.map(v=>Math.round(v*scale)),child:child?child.map(v=>Math.round(v*scale)):null,note});
  const aw=B.armW,lw=B.legW;return [
  L('Đầu (nghiêng ¾, khăn quấn)','tt_head.png','head',B.head*2.3,B.head*1.25,[B.head*1.25,B.head*2.1],null,'pivot = đốt cổ trên; mặt hướng +x'),
  L('Cổ','tt_neck.png','neck',B.neck+8,7.5,[7.5,7.5],[B.neck+15.5,7.5],''),
  L('Thân trên (áo cánh, ngực)','tt_chest.png','spine2',B.spine2,B.shoulderW,[B.shoulderW,B.shoulderW],[B.spine2+B.shoulderW,B.shoulderW],'gồm vạt chéo áo; vùng mồ hôi là lớp phụ'),
  L('Thân dưới (bụng, vạt áo)','tt_belly.png','spine1',B.spine1+14,B.hipW+B.belly,[B.hipW+B.belly,B.hipW+B.belly],[B.spine1+B.hipW+B.belly,B.hipW+B.belly],'vạt áo dài tới giữa đùi'),
  L('Đai vải son','tt_sash.png','spine1',B.hipW*2.2,4,[4,4],null,'lớp riêng để đổi màu/rách'),
  L('Bắp tay gần (tay áo xắn)','tt_upperarm_n.png','upperArm_n',B.upper,aw[0],[aw[0],aw[0]],[B.upper+aw[0],aw[0]],''),
  L('Cẳng tay gần (trần, gân)','tt_forearm_n.png','foreArm_n',B.fore,aw[1],[aw[1],aw[1]],[B.fore+aw[1],aw[1]],'ven tay nổi, sẹo nhỏ'),
  L('Bàn tay gần — nắm cán búa','tt_hand_n_grip.png','hand_n',B.hand*2,B.hand,[B.hand*.4,B.hand],null,'3 khung thay thế: nắm chặt / nắm lỏng / mở'),
  L('Bắp tay xa','tt_upperarm_f.png','upperArm_f',B.upper,aw[0],[aw[0],aw[0]],[B.upper+aw[0],aw[0]],'tối hơn một bậc'),
  L('Cẳng tay xa','tt_forearm_f.png','foreArm_f',B.fore,aw[1],[aw[1],aw[1]],[B.fore+aw[1],aw[1]],''),
  L('Bàn tay xa — giữ đục','tt_hand_f_chisel.png','hand_f',B.hand*2,B.hand,[B.hand*.4,B.hand],null,'khung thay thế: giữ đục / miết đá / lau trán / chống đùi'),
  L('Đùi gần (quần nâu sẫm)','tt_thigh_n.png','thigh_n',B.thigh,lw[0],[lw[0],lw[0]],[B.thigh+lw[0],lw[0]],''),
  L('Ống chân gần (quần xắn + bắp chân trần)','tt_shin_n.png','shin_n',B.shin,lw[1],[lw[1],lw[1]],[B.shin+lw[1],lw[1]],'nếp xắn ống là phần trên của lớp này'),
  L('Bàn chân gần (trần, chai)','tt_foot_n.png','foot_n',B.foot,6,[B.foot*.3,6],null,'pivot = mắt cá; điểm lăn = khớp ngón'),
  L('Đùi xa','tt_thigh_f.png','thigh_f',B.thigh,lw[0],[lw[0],lw[0]],[B.thigh+lw[0],lw[0]],'tối hơn một bậc'),
  L('Ống chân xa','tt_shin_f.png','shin_f',B.shin,lw[1],[lw[1],lw[1]],[B.shin+lw[1],lw[1]],''),
  L('Bàn chân xa','tt_foot_f.png','foot_f',B.foot,6,[B.foot*.3,6],null,''),
  L('Búa tay (cán gỗ + đầu thép)','tt_hammer.png','hammer',24,6,[2,6],null,'pivot = điểm nắm (70 % cán); mặt búa ở đầu xa'),
  L('Đục tách (thép, đầu nở bè)','tt_chisel.png','chisel',30,3.5,[3.5,3.5],[33.5,3.5],'pivot = chuôi; điểm con = mũi')];}
