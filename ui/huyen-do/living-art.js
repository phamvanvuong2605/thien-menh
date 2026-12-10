// Tranh "sống" nhẹ (Mục C): nước suối & thác lấp lánh đúng vùng nước, sương trôi nhiều lớp,
// đàn hạc bay ngang trời xa theo chu kỳ 1-3 phút, lá rơi ban ngày và đom đóm thưa ban đêm.
// Tắt hoàn toàn khi bật Giảm chuyển động (reduced), giảm mật độ khi bật Nhẹ (light).
import {ZONES} from '../../game/huyen-do/zones.js';
import {hash01} from '../../game/tay-linh/geometry.js';

const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

const WATER_SPARKS=Array.from({length:22},(_,i)=>({
  u:hash01(311,i,1),
  v:hash01(311,i,2),
  phase:hash01(311,i,3),
  speed:.18+hash01(311,i,4)*.16,
  len:16+hash01(311,i,5)*26,
  w:1.0+hash01(311,i,6)*0.9
}));

const LEAVES=Array.from({length:8},(_,i)=>({
  x:hash01(419,i,1),
  phase:hash01(419,i,2),
  speed:.024+hash01(419,i,3)*.018,
  sway:14+hash01(419,i,4)*24,
  freq:.7+hash01(419,i,5)*.6,
  size:3.2+hash01(419,i,6)*2.4,
  rot:hash01(419,i,7)*Math.PI
}));

const FIREFLIES=Array.from({length:10},(_,i)=>({
  x:.08+hash01(523,i,1)*.84,
  y:.28+hash01(523,i,2)*.58,
  rx:14+hash01(523,i,3)*28,
  ry:8+hash01(523,i,4)*18,
  fx:.28+hash01(523,i,5)*.32,
  fy:.22+hash01(523,i,6)*.28,
  p:hash01(523,i,7)*Math.PI*2,
  blink:.55+hash01(523,i,8)*.55
}));

// Dải tầng sương mềm đặt đúng vị trí biển mây / thung lũng của từng cảnh (không bao giờ che chữ nhật).
const MIST_BANDS={
  'c1-thon-suoi':[
    {y:.43,h:.12,speed:5.5,alpha:.085,dir:1},
    {y:.56,h:.10,speed:3.8,alpha:.065,dir:-1}
  ],
  'c1-loi-nuoc':[
    {y:.29,h:.13,speed:7.2,alpha:.105,dir:1},
    {y:.48,h:.12,speed:4.8,alpha:.090,dir:-1},
    {y:.68,h:.10,speed:3.6,alpha:.065,dir:1}
  ],
  'c1-thach-ve':[
    {y:.26,h:.13,speed:8.2,alpha:.115,dir:1},
    {y:.52,h:.12,speed:5.8,alpha:.095,dir:-1},
    {y:.74,h:.10,speed:4.4,alpha:.075,dir:1}
  ],
  'huyen-do-dan':[
    {y:.20,h:.10,speed:5.0,alpha:.070,dir:1},
    {y:.54,h:.08,speed:3.4,alpha:.050,dir:-1}
  ],
  'mui-kenh-tay':[
    {y:.46,h:.15,speed:9.0,alpha:.115,dir:1},
    {y:.62,h:.14,speed:6.2,alpha:.095,dir:1},
    {y:.30,h:.11,speed:4.6,alpha:.068,dir:-1}
  ]
};

function waterStrokeColor(phaseId,alpha) {
  if(phaseId==='night')return `rgba(182,218,242,${(alpha*.68).toFixed(3)})`;
  if(phaseId==='dusk')return `rgba(255,222,180,${(alpha*.92).toFixed(3)})`;
  if(phaseId==='dawn')return `rgba(248,238,212,${(alpha*.88).toFixed(3)})`;
  return `rgba(238,252,252,${alpha.toFixed(3)})`;
}

function mistRgb(phaseId) {
  if(phaseId==='night')return '112,148,178';
  if(phaseId==='dusk')return '238,198,166';
  if(phaseId==='dawn')return '242,226,204';
  return '222,238,236';
}

// 1. Dải lấp lánh nước suối & thác chảy đúng hướng trong mặt nạ vùng nước của tranh.
export function drawWaterShimmer(ctx,st,zoneId,t) {
  if(st.reduced)return;
  const z=ZONES[zoneId];
  const regions=z?.waterRegions;
  if(!regions?.length)return;
  const phase=st.palette.phaseId;
  const step=st.light?2:1;

  for(const reg of regions){
    const dlen=Math.hypot(reg.dir.x,reg.dir.y)||1;
    const dx=reg.dir.x/dlen,dy=reg.dir.y/dlen;
    const px=-dy,py=dx;

    ctx.save();
    if(reg.kind==='waterfall'){
      ctx.beginPath();
      ctx.roundRect(reg.x,reg.y,reg.w,reg.h,Math.min(reg.w*.4,18));
      ctx.clip();

      ctx.lineCap='round';
      const count=st.light?7:13;
      for(let i=0;i<count;i++){
        const sp=WATER_SPARKS[i];
        const prog=(sp.phase+t*(sp.speed*1.75))%1;
        const sx=reg.x+reg.w*(.12+.76*sp.u)+Math.sin(t*1.6+i)*1.4;
        const sy=reg.y-20+prog*(reg.h+32);
        const len=sp.len*(.9+reg.h/240);
        const a=Math.sin(prog*Math.PI)*.42;
        ctx.strokeStyle=waterStrokeColor(phase,a);
        ctx.lineWidth=sp.w;
        ctx.beginPath();
        ctx.moveTo(sx,sy);
        ctx.lineTo(sx+dx*len,sy+dy*len);
        ctx.stroke();
      }
      // Chút bọt sáng cực mảnh ở chân thác
      const foamA=(.12+.06*Math.sin(t*2.4+reg.x))*.9;
      const fg=ctx.createRadialGradient(reg.x+reg.w*.5,reg.y+reg.h-6,2,reg.x+reg.w*.5,reg.y+reg.h-6,reg.w*.68);
      fg.addColorStop(0,waterStrokeColor(phase,foamA));
      fg.addColorStop(1,waterStrokeColor(phase,0));
      ctx.fillStyle=fg;
      ctx.fillRect(reg.x-reg.w*.2,reg.y+reg.h-reg.w*.6,reg.w*1.4,reg.w*.7);
      ctx.restore();
      continue;
    }

    if(reg.kind==='stream'&&reg.polygon?.length>=3){
      const poly=reg.polygon;
      let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
      ctx.beginPath();
      ctx.moveTo(poly[0][0],poly[0][1]);
      for(let i=0;i<poly.length;i++){
        const [x,y]=poly[i];
        if(i>0)ctx.lineTo(x,y);
        if(x<minX)minX=x;if(x>maxX)maxX=x;
        if(y<minY)minY=y;if(y>maxY)maxY=y;
      }
      ctx.closePath();
      ctx.clip();

      const spanW=maxX-minX,spanH=maxY-minY;
      const travel=Math.hypot(spanW,spanH)*.42;
      ctx.lineCap='round';
      for(let i=0;i<WATER_SPARKS.length;i+=step){
        const sp=WATER_SPARKS[i];
        const prog=(sp.phase+t*sp.speed)%1;
        const bx=minX+spanW*sp.u+(prog-.5)*dx*travel;
        const by=minY+spanH*sp.v+(prog-.5)*dy*travel;
        const wob=Math.sin(t*2.1+i*1.7)*2.2;
        const a=Math.sin(prog*Math.PI)*.40;
        ctx.strokeStyle=waterStrokeColor(phase,a);
        ctx.lineWidth=sp.w;
        ctx.beginPath();
        ctx.moveTo(bx-dx*sp.len*.5,by-dy*sp.len*.5);
        ctx.quadraticCurveTo(bx+px*wob,by+py*wob,bx+dx*sp.len*.5,by+dy*sp.len*.5);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}

// 2. Sương trôi chậm nhiều lớp (tăng êm khi ngồi tĩnh tọa, tuyệt đối không mảng che hay viền chữ nhật).
export function drawLayeredMist(ctx,st,zoneId,t,meditateBlend=0) {
  if(st.reduced)return;
  const z=ZONES[zoneId];
  const bands=MIST_BANDS[zoneId];
  if(!z||!bands?.length)return;
  const rgb=mistRgb(st.palette.phaseId);
  const calm=clamp(meditateBlend,0,1);
  const speedMul=1+calm*.58;
  const alphaMul=(st.light?.62:1)*(1+calm*.62)*(st.weather==='rain'?1.18:1);
  const maxBands=st.light?1:bands.length;

  ctx.save();
  for(let bi=0;bi<maxBands;bi++){
    const b=bands[bi];
    const puffs=st.light?2:3;
    const bandY=z.height*b.y;
    const bandH=z.height*b.h;
    for(let p=0;p<puffs;p++){
      const rx=z.width*(.28+hash01(601+bi,p,1)*.18);
      const ry=bandH*(.42+hash01(601+bi,p,2)*.30);
      const span=z.width+rx*2.2;
      const offset=hash01(601+bi,p,3)*span;
      const raw=(offset+t*b.speed*speedMul*b.dir)%span;
      const cx=(raw<0?raw+span:raw)-rx*1.1;
      const cy=bandY+Math.sin(t*.25+bi*1.9+p*2.3)*bandH*.16;
      const a=Math.min(.18,b.alpha*alphaMul);

      const g=ctx.createRadialGradient(cx,cy,rx*.06,cx,cy,rx);
      g.addColorStop(0,`rgba(${rgb},${a.toFixed(3)})`);
      g.addColorStop(.52,`rgba(${rgb},${(a*.44).toFixed(3)})`);
      g.addColorStop(1,`rgba(${rgb},0)`);

      ctx.save();
      ctx.translate(cx,cy);
      ctx.scale(1,ry/rx);
      ctx.fillStyle=g;
      ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

// 3. Đàn hạc / chim nhỏ bay ngang trời xa theo chu kỳ 1-3 phút (95-155 giây).
// Trả về trạng thái để kiểm chứng thời điểm/chu kỳ khi cần.
export function craneFlockProgress(t,zoneIndex=0) {
  const period=108+(zoneIndex%3)*22; // 108s, 130s, 152s (nằm trong 1-3 phút)
  const duration=17;                 // 17 giây bay ngang bầu trời xa
  const initialDelay=26+(zoneIndex%2)*14;
  if(t<initialDelay)return null;
  const elapsed=(t-initialDelay)%period;
  if(elapsed>duration)return null;
  const cycle=Math.floor((t-initialDelay)/period);
  return {u:elapsed/duration,cycle,dir:cycle%2===0?1:-1};
}

export function drawDistantCranes(ctx,st,zoneId,t) {
  if(st.reduced||st.weather==='rain'||st.palette.phaseId==='night')return;
  const z=ZONES[zoneId];
  if(!z)return;
  const flock=craneFlockProgress(t,z.stageIndex||0);
  if(!flock)return;

  const {u,cycle,dir}=flock;
  const pad=60;
  const leadX=dir>0?-pad+u*(z.width+pad*2):z.width+pad-u*(z.width+pad*2);
  const skyTop=zoneId==='huyen-do-dan'?.09:.08;
  const skySpan=zoneId==='huyen-do-dan'?.07:.15;
  const leadY=z.height*(skyTop+hash01(719,cycle,1)*skySpan);
  const count=st.light?3:5;
  const col=st.palette.phaseId==='dusk'?'rgba(66,48,54,.55)':'rgba(40,62,70,.52)';
  const fade=Math.sin(clamp(u,0,1)*Math.PI);

  ctx.save();
  ctx.strokeStyle=col;
  ctx.lineCap='round';
  ctx.globalAlpha=.85*fade;
  for(let i=0;i<count;i++){
    const rank=i===0?0:Math.ceil(i/2);
    const side=i===0?0:(i%2===1?-1:1);
    const bx=leadX-dir*(rank*15+hash01(733,i,1)*5);
    const by=leadY+side*(rank*7+2)+Math.sin(t*1.2+i)*3;
    const flap=Math.sin(t*4.6+i*1.15)*3.4;
    const wing=4.8+(i===0?1.2:0)-rank*.35;
    ctx.lineWidth=1.15;
    ctx.beginPath();
    ctx.moveTo(bx-wing,by-flap);
    ctx.quadraticCurveTo(bx-wing*.4,by-2.2-flap*.3,bx,by);
    ctx.quadraticCurveTo(bx+wing*.4,by-2.2-flap*.3,bx+wing,by-flap);
    ctx.stroke();
  }
  ctx.restore();
}

// 4. Lá rơi lác đác ở cảnh có cây ban ngày / đom đóm thưa ban đêm.
export function drawLeavesAndFireflies(ctx,st,zoneId,glow,t) {
  if(st.reduced)return;
  const z=ZONES[zoneId];
  if(!z?.hasTrees)return;
  const phase=st.palette.phaseId;
  const step=st.light?2:1;

  if(phase==='night'){
    // Ban đêm: đom đóm thưa nhấp nháy nhịp thở êm
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<FIREFLIES.length;i+=step){
      const f=FIREFLIES[i];
      const pulse=Math.pow(.5+.5*Math.sin(t*f.blink+f.p),2.4);
      if(pulse<.08)continue;
      const fx=z.width*f.x+Math.sin(t*f.fx+f.p)*f.rx;
      const fy=z.height*f.y+Math.cos(t*f.fy+f.p*.8)*f.ry;
      const r=7+pulse*7;
      ctx.globalAlpha=pulse*.68;
      ctx.drawImage(glow('#e4f299'),fx-r,fy-r,r*2,r*2);
      ctx.globalAlpha=pulse*.95;
      ctx.fillStyle='#f8ffd2';
      ctx.beginPath();ctx.arc(fx,fy,1.25,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
    return;
  }

  // Ban ngày / bình minh / hoàng hôn: lá trúc / lá tùng rơi lác đác cực chậm
  const leafFill=phase==='dusk'?'rgba(148,118,86,.58)':phase==='dawn'?'rgba(116,144,112,.54)':'rgba(92,126,98,.52)';
  ctx.save();
  ctx.fillStyle=leafFill;
  for(let i=0;i<LEAVES.length;i+=step){
    const lf=LEAVES[i];
    const prog=(lf.phase+t*lf.speed)%1;
    const lx=(z.width*lf.x+Math.sin(t*lf.freq+i*2.1)*lf.sway+prog*38)%z.width;
    const ly=z.height*(.06+prog*.88);
    const fade=Math.sin(prog*Math.PI);
    ctx.save();
    ctx.globalAlpha=fade*.82;
    ctx.translate(lx,ly);
    ctx.rotate(lf.rot+Math.sin(t*lf.freq*1.3+i)*.9);
    ctx.beginPath();
    ctx.ellipse(0,0,lf.size,lf.size*.34,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
