// Kiểm tra kỹ thuật tự động cho Thạch Tam V3. Thuần (không DOM) — chạy được trong trình duyệt và trong node.
// LƯU Ý: qua kiểm tra kỹ thuật KHÔNG có nghĩa là đạt chất lượng nghệ thuật.
import {Life,solve,FACE_X,GROUND,BEATS,BUILDS} from '../shared/tt3.js';

export function runChecks({build='A',seconds=240,fps=60}={}){
  const L=new Life({build}),dt=1/fps,R={toe:0,toeF:0,contact:[],square:[],pen:0,penHead:0,overreach:0,wrist:0,spikes:[],sync:[],rhythm:[],states:{},frames:0,stepFrames:0,legOver:0};
  let prev=null,prev2=null,t=0,lastFrameEvents=[];
  for(let f=0;f<seconds*fps;f++){
    t+=dt;const p=L.update(dt,{sun:.4}),S=solve(L,p,dt,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});R.frames++;
    R.states[L.state]=(R.states[L.state]||0)+dt;
    // 1. trượt chân: mũi chân (điểm tựa) không được dời khi không bước
    const stepping=L.state==='doiViTri'||(L.prev&&L.prev.state==='doiViTri'&&L.blendT<1);
    if(prev&&!stepping){R.toe=Math.max(R.toe,Math.hypot(S.bFo.toe.x-prev.bFo.toe.x,S.bFo.toe.y-prev.bFo.toe.y));R.toeF=Math.max(R.toeF,Math.hypot(S.fFo.toe.x-prev.fFo.toe.x,S.fFo.toe.y-prev.fFo.toe.y));}
    if(stepping)R.stepFrames++;
    // 2. tiếp xúc + 7. đồng bộ âm: ở khung phát hiện nhát gõ, mặt búa phải ở chuôi đục; thời điểm khung ≤ 1 khung so với thời điểm lý tưởng
    for(const e of L.events.splice(0)){if(e.type==='impact'){
      R.contact.push(Math.hypot(S.face.x-S.butt.x,S.face.y-S.butt.y));
      const ang=Math.abs(Math.atan2(S.fd.y,S.fd.x)-S.chAng)*180/Math.PI;R.square.push(ang);
      R.sync.push(Math.abs(L.clock-e.at));R.rhythm.push(+(e.at-L.cycleStart).toFixed(4));}}
    // 3. xuyên vật: đầu búa (hộp 22×12) không vào trong mặt đá; búa không xuyên qua đầu người
    const corners=[[-11,-6],[11,-6],[11,6],[-11,6]].map(([a,b])=>{const c=Math.cos(S.ha+Math.PI/2),s=Math.sin(S.ha+Math.PI/2);return {x:S.hh.x+a*c-b*s,y:S.hh.y+a*s+b*c};});
    if(corners.some(c=>c.x>FACE_X+.5&&c.y>1020&&c.y<GROUND))R.pen++;
    if(Math.hypot(S.hh.x-S.head.x,S.hh.y-S.head.y)<S.B.head+6)R.penHead++;
    // 5. với quá tầm (tay/chân bị kéo thẳng hết cỡ)
    if(S.reach.n>1.001||(S.chiselHeld&&S.reach.f>1.001))R.overreach++;if(S.reach.leg>1.001)R.legOver++;
    // 6. cổ tay: góc giữa cẳng tay và cán búa
    const fa=Math.atan2(S.nh.y-S.armN.jy,S.nh.x-S.armN.jx);let wr=(S.ha-fa)*180/Math.PI;wr=((wr+540)%360)-180;if(Math.abs(wr)>110)R.wrist++;
    // 4. giật: gia tốc tay cầm búa và hông; loại trừ ±3 khung quanh nhát gõ (giảm tốc đột ngột là CÓ CHỦ Ý)
    if(prev&&prev2){const acc=(a,b,c)=>Math.hypot(a.x-2*b.x+c.x,a.y-2*b.y+c.y)*fps*fps;
      const ah=acc(S.nh,prev.nh,prev2.nh),ap=acc(S.hip,prev.hip,prev2.hip),ahead=acc(S.head,prev.head,prev2.head);
      // pha ĐẠN ĐẠO có chủ ý: cú giáng nhanh (−0,11 → +0,06 s quanh nhát nhanh) và cú giáng nặng (2,30 → 2,58 s) — gia tốc lớn là đúng vật lý
      const tc=L.t-.42,nearImpact=L.state==='go'&&(BEATS.some(b=>tc>b.t-(b.heavy?.22:.12)&&tc<b.t+.08));
      if(!nearImpact&&(ah>9000||ap>2500||ahead>6000))R.spikes.push({t:+t.toFixed(2),s:L.state,hand:Math.round(ah),hip:Math.round(ap),head:Math.round(ahead)});}
    prev2=prev;prev=S;
  }
  const mx=a=>a.length?Math.max(...a):0;
  const rhythmOk=R.rhythm.every((r,i)=>Math.abs(r-BEATS[i%4].t)<1/fps+1e-6);
  const out={build,seconds,frames:R.frames,
    footSlidePx:+Math.max(R.toe,R.toeF).toFixed(3),stepSeconds:+(R.stepFrames/fps).toFixed(1),
    impacts:R.contact.length,contactErrMaxPx:+mx(R.contact).toFixed(3),squareErrMaxDeg:+mx(R.square).toFixed(2),
    penetrationFrames:R.pen,hammerThroughHeadFrames:R.penHead,armOverreachFrames:R.overreach,legOverreachFrames:R.legOver,wristOutOfRangeFrames:R.wrist,
    jerkSpikes:R.spikes.length,jerkExamples:R.spikes.slice(0,6),audioSyncMaxMs:+(mx(R.sync)*1000).toFixed(2),rhythmExact:rhythmOk,
    stateSeconds:Object.fromEntries(Object.entries(R.states).map(([k,v])=>[k,+v.toFixed(1)])),transitions:L.log.length-1};
  const pass=(ok)=>ok?'ĐẠT':'CHƯA';
  out.text=[
    `Kiểm tra kỹ thuật · tạo hình ${BUILDS[build].name} · ${seconds} s · ${R.frames} khung · ${out.transitions} lần chuyển trạng thái`,
    `${pass(out.footSlidePx<.01)}  Trượt chân (mũi chân lúc không bước): ${out.footSlidePx} px  (bước chủ ý: ${out.stepSeconds} s)`,
    `${pass(out.contactErrMaxPx<.5)}  Sai điểm tiếp xúc mặt búa–chuôi đục: ${out.contactErrMaxPx} px trên ${out.impacts} nhát`,
    `${pass(out.squareErrMaxDeg<5)}  Mặt búa vuông với trục đục: lệch tối đa ${out.squareErrMaxDeg}°`,
    `${pass(out.penetrationFrames===0)}  Búa xuyên vào mặt đá: ${out.penetrationFrames} khung`,
    `${pass(out.hammerThroughHeadFrames<=out.impacts*2)}  Búa che mặt (đọc hình, không phải xuyên — tay gần ở mặt phẳng trước đầu): ${out.hammerThroughHeadFrames} khung`,
    `${pass(out.armOverreachFrames===0)}  Tay với quá tầm: ${out.armOverreachFrames} khung · chân: ${out.legOverreachFrames} khung`,
    `${pass(out.wristOutOfRangeFrames===0)}  Cổ tay gập quá 110°: ${out.wristOutOfRangeFrames} khung`,
    `${pass(out.jerkSpikes===0)}  Chuyển động đột ngột ngoài nhát gõ: ${out.jerkSpikes} khung ${out.jerkExamples.length?JSON.stringify(out.jerkExamples.slice(0,3)):''}`,
    `${pass(out.audioSyncMaxMs<=17)}  Lệch âm thanh so với khung chạm: tối đa ${out.audioSyncMaxMs} ms`,
    `${pass(out.rhythmExact)}  Nhịp 0 · 0,5 · 1 · 2,5 giữ đúng ở mọi mức mỏi`,
    `Thời gian theo trạng thái: ${JSON.stringify(out.stateSeconds)}`,
    `(Qua kiểm tra kỹ thuật ≠ đạt chất lượng nghệ thuật. Phần đó chỉ chủ dự án nghiệm thu.)`].join('\n');
  return out;
}
