// MD2b · Bạch Cốt Trảo — kết xuất (bản đối chiếu; MD2b.1 thay bằng cot-trao.js, phím Y để so).
// Bàn tay là MỘT cấu trúc khớp thật: lòng bàn tay + 4 ngón + ngón cái, mỗi ngón 3 đốt nối khớp trong không gian 3D
// (chiếu theo góc nhìn U Cốt Lâm). Phá đất, mở ngón, chụp, siết, thả, chìm đều là cùng các đốt đó đổi góc khớp.
// Da tranh lấy từ bộ MD2a.2: đốt ngón = chuỗi đốt sống của Cốt Lao, móng = đại gai cong của Cốt Hoa,
// đá vụn = lớp đá Cốt Hoa. Mỗi đốt là một diễn viên riêng, sắp theo chiều sâu với Thanh Lang nên ngón phía trước
// che sói, ngón phía sau bị sói che — bàn tay thật sự bao lấy mục tiêu.
import {K,C,clamp,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {paintHoaSpike,paintRubble} from './cot-thu-art.js';
import {longBone,palette} from './bone-paint.js';
const PAL=palette(0,0.4);

const JADE='120,245,195',CORE='225,255,244';
const ease=u=>u*u*(3-2*u),eOut=u=>1-(1-u)**3,eIn=u=>u*u*u;
const P=(x,y,z)=>({x,y:y*K-z*C});
// Ngón: góc vòng quanh lòng bàn tay (độ, 90 = phía camera), độ dài 3 đốt, độ dày
const FINGERS=[
  {a:200,L:[60,48,66],w:1},{a:243,L:[66,52,72],w:1.06},{a:294,L:[66,52,72],w:1.06},{a:338,L:[60,46,66],w:1},
  {a:108,L:[52,44,60],w:1.15,thumb:true},
];
// Góc khớp cộng dồn (độ, tính từ phương ngang hướng ra ngoài; >90 là gập vào tâm)
const POSE={bud:[94,102,112],open:[50,66,88],closed:[92,140,192],fist:[100,158,214]};
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);

export function createTrao({fxp,flashes,reduced,onShake,onHitstop,art}){
  const R=TUNING.tr;
  let ground=[];   // dấu thần niệm và nứt đất
  let vis=null;    // trạng thái hiển thị của lần thi triển hiện tại
  const add=p=>fxp.add(p);
  function onEvent(e,sim){
    switch(e.type){
      case 'trCast':
        vis={x:e.x,y:e.y,t0:sim.t,hx:e.hx,hy:e.hy,marked:e.marked,strong:e.strong,tremor:e.tremor,squeeze:0,seed:(e.x*7+e.y)|0,
          cracks:Array.from({length:9},(_,i)=>{const a=i/9*Math.PI*2+hash(i+e.x)*0.6;const pts=[[0,0]];let r=0,aa=a;for(let k=0;k<5;k++){aa+=(hash(i*5+k+e.y)-0.5)*0.8;r+=9+hash(i+k*3)*10;pts.push([Math.cos(aa)*r,Math.sin(aa)*r]);}return pts;})};
        break;
      case 'trSense':if(vis)vis.sensed=sim.t;break;
      case 'trErupt':{
        onShake(e.strong?3.4:2.6);onHitstop(0.03);
        for(let i=0;i<(reduced?4:14);i++){const a=hash(i+e.x)*Math.PI*2;add({kind:'dirt',x:e.x+Math.cos(a)*14,y:e.y+Math.sin(a)*14,z:2,vx:Math.cos(a)*(90+hash(i)*120),vy:Math.sin(a)*(90+hash(i)*120),vz:150+hash(i*3)*160,rot:0,vr:10,life:1.1,size:1.4+hash(i*7)*2.2});}
        for(let i=0;i<(reduced?3:9);i++){const a=i/9*Math.PI*2;add({kind:'dust',x:e.x+Math.cos(a)*30,y:e.y+Math.sin(a)*24,z:2,vx:Math.cos(a)*70,vy:Math.sin(a)*40,life:1,size:14+hash(i)*8});}
        if(vis)vis.erupt=sim.t;
        break;}
      case 'trCatch':
        onHitstop(e.strong?0.12:0.08);onShake(e.strong?3.8:2.8);
        flashes.push({x:e.cx,y:e.cy,age:0,life:0.4,ring:true,big:!!e.strong});
        for(let i=0;i<(reduced?3:12);i++){const a=hash(i*3+e.x)*Math.PI*2;add({kind:'shard',x:e.x,y:e.y,z:50,vx:Math.cos(a)*130,vy:Math.sin(a)*90,vz:60+hash(i)*90,rot:hash(i)*6,vr:20,life:0.7,size:2+hash(i*2)*2.5});}
        if(vis){vis.catch=sim.t;vis.strong=e.strong;vis.stacks=e.stacks;
          if(e.strong)vis.cage=Array.from({length:reduced?4:7},(_,i)=>{const a=i/7*Math.PI*2+0.4,r=72+hash(i+vis.seed)*10;
            return {kind:i%3===0?'hoa1':i%3===1?'lao':'menh',x:e.cx+Math.cos(a)*r,y:e.cy+Math.sin(a)*r*0.85,H:96+hash(i*5)*30,lean:-Math.cos(a)*0.45,delay:0.05+i*0.035,mirror:Math.cos(a)<0};});}
        break;
      case 'trCrush':if(vis)vis.squeeze=1;onShake(1);add({kind:'chip',x:e.x,y:e.y,z:60,vx:(hash(sim.t)-0.5)*80,vy:0,vz:60,rot:0,vr:20,life:0.5,size:1.6});break;
      case 'trMiss':if(vis)vis.missAt=sim.t;onShake(1.2);break;
      case 'trRelease':if(vis){vis.rel=sim.t;vis.why=e.why;}
        for(let i=0;i<(reduced?4:16);i++){const a=hash(i*7+e.x)*Math.PI*2,r=20+hash(i)*40;add({kind:'shard',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,z:30+hash(i*3)*60,vx:Math.cos(a)*50,vy:Math.sin(a)*30,vz:30+hash(i)*50,rot:hash(i)*6,vr:12,life:1,size:2.2+hash(i*2)*2.5});}
        for(let i=0;i<(reduced?2:8);i++)add({kind:'wisp',x:e.x+(hash(i)-0.5)*60,y:e.y+(hash(i+1)-0.5)*40,z:20+hash(i*2)*50,vx:0,vy:0,vz:40+hash(i)*40,drag:1.2,life:1,size:1.6});
        break;
      case 'trEnd':vis=null;break;
    }
  }

  // ---------- Hình thể ----------
  // Trả về {palm:{x,y,z}, fingers:[[j0,j1,j2,j3]], glow, ...} theo pha logic
  function pose(sim,t,dt){
    const tr=sim.trao;if(!tr||!vis)return null;
    const S=tr.strong?1.12:tr.stacks?1.05:1;
    let palmZ=-180,ang=POSE.bud,sink=0,fade=1;
    vis.squeeze=Math.max(0,vis.squeeze-dt*5);
    if(tr.phase==='tremor')return {palmZ:-200,S,hidden:true};
    if(tr.phase==='rise'){const u=eOut(clamp(tr.pt/R.rise,0,1));palmZ=-170+176*u;ang=POSE.bud;}
    else if(tr.phase==='close'){const u=clamp(tr.pt/R.close,0,1);palmZ=6;
      ang=u<0.36?mix(POSE.bud,POSE.open,eOut(u/0.36)):mix(POSE.open,POSE.closed,eIn((u-0.36)/0.64));}
    else if(tr.phase==='hold'){palmZ=6;const sq=vis.squeeze;ang=mix(POSE.closed,POSE.fist,0.12+0.22*sq+0.04*Math.sin(t*9));}
    else if(tr.phase==='miss'){palmZ=6;ang=mix(POSE.closed,POSE.fist,ease(clamp(tr.pt/0.12,0,1)));}
    else if(tr.phase==='release'){const u=clamp(tr.pt/R.release,0,1);const from=vis.why==='miss'?POSE.fist:POSE.closed;
      ang=mix(from,POSE.open,ease(clamp(u/0.3,0,1))*0.6);sink=eIn(clamp((u-0.2)/0.8,0,1));palmZ=6-sink*190;fade=1-clamp((u-0.7)/0.3,0,1);}
    const cx=tr.x,cy=tr.y;
    const fingers=FINGERS.map((f,i)=>{
      const a=f.a*Math.PI/180,rx=56*S,ry=46*S;
      const ca=Math.cos(a),sa=Math.sin(a);
      const j=[{x:cx+ca*rx*(f.thumb?0.85:1),y:cy+sa*ry,z:palmZ+10}];
      const wob=(hash(i+vis.seed)-0.5)*6;
      const angs=f.thumb?ang.map((v,k)=>v+(k?6:-6)):ang;
      for(let k=0;k<3;k++){const th=(angs[k]+wob*(k+1)*0.4)*Math.PI/180,l=f.L[k]*S,p=j[k];
        j.push({x:p.x+ca*Math.cos(th)*l,y:p.y+sa*Math.cos(th)*l,z:p.z+Math.sin(th)*l});}
      return {j,f,i};
    });
    return {palm:{x:cx,y:cy,z:palmZ},fingers,S,sink,fade};
  }

  // Một đốt ngón: chuỗi đốt sống (tranh Cốt Lao) kéo giữa hai khớp; đốt cuối là móng (đại gai cong Cốt Hoa)
  function drawSeg(ctx,A,B,k,fi,S,fade,van,mir){
    if(A.z<-2&&B.z<-2)return;
    // cắt phần dưới mặt đất
    if(A.z<0){const u=-A.z/(B.z-A.z);A={x:A.x+(B.x-A.x)*u,y:A.y+(B.y-A.y)*u,z:0};}
    if(B.z<0){const u=-B.z/(A.z-B.z);B={x:B.x+(A.x-B.x)*u,y:B.y+(A.y-B.y)*u,z:0};}
    const a=P(A.x,A.y,A.z),b=P(B.x,B.y,B.z),dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L<1)return;
    const ang=Math.atan2(dy,dx);
    ctx.save();ctx.globalAlpha*=fade;
    if(k<2){
      const lao=art.spear.lao;if(!lao)return ctx.restore();
      const sx=lao.w*(k===0?0.3:0.42)+((fi*37)%30),sw=lao.w*0.25,sh=lao.h*0.62,sy=lao.h*0.19;
      const th=(k===0?34:28)*S*FINGERS[fi].w;
      // lõi xương liền khối dưới chuỗi đốt (để ngón không thành xích rời)
      longBone(ctx,a,b,th*0.5,th*0.42,PAL,fi*7+k,{line:0.8});
      ctx.translate(a.x,a.y);ctx.rotate(ang);
      ctx.drawImage(lao.img,sx,sy,sw,sh,-3,-th/2,L+6,th);
      if(van>0.02&&lao.van){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=fade*van;ctx.drawImage(lao.van,sx,sy,sw,sh,-3,-th/2,L+6,th);}
      // khớp giữa: lồi cầu ngà nhỏ (khớp gốc nằm trong hố đất)
      if(k===0){ctx.restore();return;}
      ctx.globalCompositeOperation='source-over';ctx.globalAlpha=fade*0.85;
      const g=ctx.createRadialGradient(-1,-2,0,0,0,th*0.3);g.addColorStop(0,'#e6dcc0');g.addColorStop(0.6,'#a99a7a');g.addColorStop(1,'#5c5040');
      ctx.beginPath();ctx.ellipse(0,0,th*0.24,th*0.3,0,0,7);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(40,32,22,.7)';ctx.lineWidth=0.7;ctx.stroke();
    } else {
      const C2=art.hoa[1];if(!C2)return ctx.restore();
      const root=C2.root,tip=C2.tip,len=Math.hypot(tip[0]-root[0],tip[1]-root[1]),sc=L*1.08/len;
      const a0=Math.atan2(tip[1]-root[1],tip[0]-root[0]);
      ctx.translate(a.x,a.y);
      if(mir){ctx.rotate(ang+a0);ctx.scale(-sc,sc);}else{ctx.rotate(ang-a0);ctx.scale(sc,sc);}
      ctx.drawImage(C2.img,-root[0],-root[1]);
      if(van>0.02&&C2.van){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=fade*van;ctx.drawImage(C2.van,-root[0],-root[1]);}
    }
    ctx.restore();
  }
  // Lòng bàn tay: đĩa xương có hốc, khớp đốt quanh vành, xoáy hồn lực ở tâm
  // Lòng bàn tay nằm sát mặt đất: hố đất tối và vành khớp đốt; xoáy hồn lực vẽ ở lớp cộng
  function drawPalm(ctx,H,t){
    const {palm,S,fade}=H;
    const p=P(palm.x,palm.y,0),rx=64*S,ry=52*S*K,k=clamp((palm.z+170)/60,0,1);
    ctx.save();ctx.globalAlpha*=fade*k;
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,rx);g.addColorStop(0,'rgba(4,8,6,.85)');g.addColorStop(0.7,'rgba(10,14,10,.6)');g.addColorStop(1,'rgba(10,14,10,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y+2,rx,ry,0,0,7);ctx.fill();
    ctx.restore();
  }
  // ---------- Diễn viên theo chiều sâu ----------
  function actors(ctx,sim,t,dt){
    const H=pose(sim,t,dt);if(!H||H.hidden)return [];
    const out=[{y:H.palm.y-40,draw:()=>drawPalm(ctx,H,t)}];
    const van=sim.trao.phase==='hold'?0.55+0.45*vis.squeeze:sim.trao.phase==='close'?0.6:0.35;
    for(const F of H.fingers){
      const cx=sim.trao.x,mir=F.j[0].x<cx;
      for(let k=0;k<3;k++){const A=F.j[k],B=F.j[k+1];
        out.push({y:(A.y+B.y)/2+(B.z>60?0:0),draw:()=>drawSeg(ctx,A,B,k,F.i,H.S,H.fade,van,mir)});}
    }
    // lồng gai Phong Tỏa (Cường Ấn)
    if(vis?.cage&&art.hoa.length){const tr=sim.trao,age=sim.t-vis.catch;
      for(const c of vis.cage){const a=age-c.delay;if(a<0)continue;
        const relAge=vis.rel?sim.t-vis.rel:0;
        const k=clamp(a/0.12,0,1),sink=ease(clamp(relAge/0.35,0,1)),fade=1-clamp((relAge-0.3)/0.15,0,1);
        out.push({y:c.y,draw:()=>{const g=P(c.x,c.y,0);paintHoaSpike(ctx,art,c,g.x,g.y,k,sink,fade,0.45+0.3*Math.sin(t*6+c.x));}});}}
    return out;
  }
  // ---------- Mặt đất: thần niệm, địa chấn, nứt, đá vụn ----------
  function drawGround(ctx,sim,t){
    const tr=sim.trao;if(!tr||!vis)return;
    const p=P(tr.x,tr.y,0),age=sim.t-vis.t0,tre=vis.tremor;
    const pre=tr.phase==='tremor',k=pre?clamp(age/tre,0,1):1;
    const rel=vis.rel?clamp((sim.t-vis.rel)/0.5,0,1):0;
    ctx.save();
    // vết nứt: lan ra trong địa chấn, phát ngọc, khép dần khi tay chìm
    const grow=pre?eOut(k):1,f=1-rel;
    ctx.translate(p.x,p.y);ctx.scale(1,K);
    const shake=pre&&!reduced?(Math.sin(sim.t*90)*1.2*k):0;
    for(const c of vis.cracks){const n=Math.max(1,Math.ceil(c.length*grow));
      ctx.beginPath();for(let i=0;i<n;i++)i?ctx.lineTo(c[i][0]+shake,c[i][1]):ctx.moveTo(c[i][0],c[i][1]);
      ctx.strokeStyle=`rgba(12,10,6,${0.75*f})`;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.stroke();
      ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${JADE},${(pre?0.35+0.5*k:0.45)*f})`;ctx.lineWidth=0.9;ctx.stroke();ctx.globalCompositeOperation='source-over';}
    // vòng thần niệm: co dần về tâm trong địa chấn (đọc được thời điểm phá thổ)
    if(pre){const r=(R.catchR+8)*(1.9-0.9*k)*(tr.marked?1.15:1);
      ctx.globalCompositeOperation='lighter';
      ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=`rgba(${CORE},${0.25+0.45*k})`;ctx.lineWidth=1.4;ctx.stroke();
      for(let i=0;i<5;i++){const a=i/5*Math.PI*2+t*1.5;ctx.beginPath();ctx.arc(0,0,r+6,a,a+0.35);ctx.strokeStyle=`rgba(${JADE},${0.5*k})`;ctx.lineWidth=2;ctx.stroke();}
      ctx.beginPath();ctx.arc(0,0,R.catchR*(tr.marked?1.15:1),0,Math.PI*2);ctx.strokeStyle=`rgba(${JADE},${0.12+0.12*k})`;ctx.setLineDash([4,6]);ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);}
    ctx.restore();
    // đất rung: sỏi nảy, bụi rơi
    if(pre&&!reduced&&Math.random()<0.5*k)add({kind:'dirt',x:tr.x+(Math.random()-0.5)*80,y:tr.y+(Math.random()-0.5)*60,z:1,vx:0,vy:0,vz:40+Math.random()*60*k,rot:0,vr:6,life:0.5,size:0.7+Math.random()});
    // dây thần niệm từ Đạo Nhân tới điểm phá thổ (mảnh, mờ dần)
    if(age<tre+0.25){const h=sim.hero,a=P(h.x,h.y,0),u=clamp(age/0.12,0,1),fd=1-clamp((age-tre)/0.25,0,1);
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.setLineDash([3,7]);ctx.lineDashOffset=-t*60;
      ctx.strokeStyle=`rgba(${JADE},${0.4*fd})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x+(p.x-a.x)*u,a.y+(p.y-a.y)*u);ctx.stroke();ctx.restore();}
    // đá vụn tranh bật lên khi phá thổ, chìm theo tay
    if(vis.erupt){const e=sim.t-vis.erupt,kk=eOut(clamp(e/0.12,0,1));paintRubble(ctx,art,p.x,p.y+6,0.42*(vis.strong?1.2:1)*(0.8+0.2*kk),kk*(1-rel));}
  }
  // ---------- Lớp cộng: hồn lực lòng bàn tay, chớp siết ----------
  function drawAdd(ctx,sim,t){
    const tr=sim.trao;if(!tr||!vis||tr.phase==='tremor')return;
    const pz=tr.phase==='rise'?-1:tr.phase==='release'?1-clamp(tr.pt/R.release,0,1):1;
    if(pz<=0)return;
    const p=P(tr.x,tr.y,8),r=(tr.phase==='hold'?36:28)*(1+0.25*vis.squeeze);
    ctx.save();ctx.globalCompositeOperation='lighter';
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*2.2);g.addColorStop(0,`rgba(${CORE},${0.55*pz})`);g.addColorStop(0.3,`rgba(${JADE},${0.28*pz})`);g.addColorStop(1,`rgba(${JADE},0)`);
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,r*2.2,r*2.2*K,0,0,7);ctx.fill();
    // xoáy hồn lực
    ctx.translate(p.x,p.y);ctx.scale(1,K);ctx.rotate(t*3);
    for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.arc(0,0,r*0.7,0,1.6);ctx.strokeStyle=`rgba(${CORE},${0.5*pz})`;ctx.lineWidth=1.6;ctx.stroke();}
    ctx.restore();
  }
  return {onEvent,actors,drawGround,drawAdd,get active(){return !!vis;}};
}
