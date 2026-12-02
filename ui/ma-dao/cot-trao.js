// MD2b.1 · Địa Cốt Ma Trảo — kết xuất theo Silhouette First.
// MD2b dựng bàn tay giải phẫu (5 ngón × 3 đốt) và ở cỡ gameplay đọc thành các cột sống dựng đứng. Bản này chốt hình bóng trước:
// hai đại trảo cong phá đất theo đường chéo trước/sau mục tiêu, lòng cong úp vào tâm, mở rồi chụp đan mũi trên đầu sói.
// Cốt Ấn thêm hai phụ trảo ở đường chéo còn lại; Cường Ấn thêm lồng gai Phong Tỏa. Mọi trảo là cùng một cấu kiện
// (gai Cốt Hoa MD2a.2) xoay quanh gốc cố định, nên trồi, mở, chụp, siết, thả, chìm chỉ là góc nghiêng và độ ngập.
// Mỗi trảo là một diễn viên sắp theo chiều sâu: trảo sau bị sói che, trảo trước che sói.
import {K,C,clamp,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {paintHoaSpike,paintRubble} from './cot-thu-art.js';

const JADE='120,245,195',CORE='225,255,244';
const ease=u=>u*u*(3-2*u),eOut=u=>1-(1-u)**3,eIn=u=>u*u*u;
const P=(x,y,z)=>({x,y:y*K-z*C});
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
          // Phong Tỏa: năm móng nhỏ cùng cấu kiện, cắm vào khe giữa bốn trảo; phía trước thấp để không vùi mục tiêu
          if(e.strong)vis.cage=[-90,0,180,62,118].slice(0,reduced?3:5).map((d,i)=>{const a=d*Math.PI/180,front=Math.sin(a)>0.3,r=front?66:74;
            return {kind:i%2?'hoa0':'hoa1',x:e.cx+Math.cos(a)*r,y:e.cy+Math.sin(a)*r/K*0.55,H:(front?58:82)+hash(i+vis.seed)*12,lean:-Math.cos(a)*0.42,delay:0.05+i*0.04,mirror:Math.cos(a)>0.05||(d===-90)};});}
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

  // ---------- Hình thể: Silhouette First ----------
  // Bố cục trảo (tọa độ thế giới quanh tâm, dy theo trục sâu). side=-1: trảo trái (sau sói), +1: trảo phải (trước sói).
  // Gai Cốt Hoa cong có lưng lồi về một phía: trái để nguyên, phải lật gương, nên lòng cong luôn úp về mục tiêu.
  // lean: góc nghiêng trên màn hình so với phương thẳng đứng (+ là ngả về tâm). open < 0: mở ra ngoài; shut: mũi vượt qua tâm, đan nhau.
  const CLAWS=[
    {kind:'hoa1',dx:-46,dy:-22,H:146,side:-1,open:-0.12,shut:0.82,delay:0},
    {kind:'hoa1',dx:48,dy:18,H:140,side:1,open:-0.1,shut:0.78,delay:0.025},
  ];
  // Phụ trảo (Cốt Ấn): thấp, mập, ở hai đường chéo còn lại, khép chậm hơn đại trảo một nhịp.
  const MINOR=[
    {kind:'hoa0',dx:-36,dy:28,H:88,side:-1,open:-0.2,shut:0.6,delay:0.05},
    {kind:'hoa0',dx:38,dy:-28,H:96,side:1,open:-0.2,shut:0.58,delay:0.07},
  ];
  // Trả về trạng thái hình bóng theo pha logic: k (trồi), lean (0 = mở, 1 = khép), sink, fade.
  function pose(sim,t,dt){
    const tr=sim.trao;if(!tr||!vis)return null;
    vis.squeeze=Math.max(0,vis.squeeze-dt*5);
    if(tr.phase==='tremor')return null;
    let k=1,close=0,sink=0,fade=1,over=0;
    if(tr.phase==='rise'){k=clamp(tr.pt/R.rise,0,1);close=0;}
    // khép: giữ thế mở nửa đầu (đọc được hình bàn tay), rồi chụp gấp ở nửa sau — đúng lúc logic bắt
    else if(tr.phase==='close'){const u=clamp(tr.pt/R.close,0,1);close=u<0.35?-0.15*eOut(u/0.35):-0.15+1.15*eIn((u-0.35)/0.65);}
    else if(tr.phase==='hold'){close=1;over=0.06*vis.squeeze+0.02*Math.sin(t*14);}
    else if(tr.phase==='miss'){close=1;over=0.22*eOut(clamp(tr.pt/0.1,0,1));}
    else if(tr.phase==='release'){const u=clamp(tr.pt/R.release,0,1);close=1-0.55*ease(clamp(u/0.35,0,1));
      sink=eIn(clamp((u-0.18)/0.82,0,1));fade=1-clamp((u-0.75)/0.25,0,1);}
    return {k,close,over,sink,fade,phase:tr.phase};
  }
  function clawState(c,H,phaseT){
    // độ trễ riêng từng trảo: trồi và khép lệch nhịp để không cứng như máy
    const k=H.phase==='rise'?clamp((phaseT-c.delay)/Math.max(0.05,R.rise-c.delay),0,1):H.k;
    const u=H.close;
    return {k,lean:(c.open+(c.shut-c.open)*u+H.over)*-c.side};
  }
  // ---------- Diễn viên theo chiều sâu ----------
  function actors(ctx,sim,t,dt){
    const H=pose(sim,t,dt);if(!H)return [];
    const tr=sim.trao,cx=tr.x,cy=tr.y;
    const out=[{y:cy-60,draw:()=>drawPalm(ctx,cx,cy,H)}];
    const van=tr.phase==='hold'?0.22+0.4*vis.squeeze:tr.phase==='close'?0.6:0.35;
    const S=tr.strong?1.12:tr.stacks?1.05:1;
    const set=tr.stacks||tr.strong?CLAWS.concat(MINOR):CLAWS;
    for(const c of set){
      const st=clawState(c,H,tr.pt);if(st.k<=0)continue;
      const wx=cx+c.dx*S,wy=cy+c.dy*S/K;
      const p={kind:c.kind,H:c.H*S,lean:st.lean,mirror:c.side>0};
      out.push({y:wy,draw:()=>{const g=P(wx,wy,0);
        paintRubble(ctx,art,g.x,g.y+3,0.16*S,clamp(st.k*3,0,1)*H.fade);
        paintHoaSpike(ctx,art,p,g.x,g.y,st.k,H.sink,H.fade,van);}});
    }
    // lồng gai Phong Tỏa (Cường Ấn)
    if(vis?.cage&&art.hoa.length){const age=sim.t-vis.catch;
      for(const c of vis.cage){const a=age-c.delay;if(a<0)continue;
        const relAge=vis.rel?sim.t-vis.rel:0;
        const k=clamp(a/0.12,0,1),sink=ease(clamp(relAge/0.35,0,1)),fade=1-clamp((relAge-0.3)/0.15,0,1);
        out.push({y:c.y,draw:()=>{const g=P(c.x,c.y,0);paintHoaSpike(ctx,art,c,g.x,g.y,k,sink,fade,0.45+0.3*Math.sin(t*6+c.x));}});}}
    return out;
  }
  // Lòng bàn tay chìm dưới đất: hố tối nối hai gốc trảo (đọc như một bàn tay ngầm), xoáy hồn lực vẽ ở lớp cộng
  function drawPalm(ctx,cx,cy,H){
    const p=P(cx,cy,0),rx=78,ry=40;
    ctx.save();ctx.globalAlpha*=H.fade*clamp(H.k*2,0,1)*(1-H.sink*0.6);
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,rx);g.addColorStop(0,'rgba(4,8,6,.8)');g.addColorStop(0.65,'rgba(10,14,10,.5)');g.addColorStop(1,'rgba(10,14,10,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,rx,ry,-0.35,0,7);ctx.fill();
    ctx.restore();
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
    const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*2.2);g.addColorStop(0,`rgba(${CORE},${0.3*pz})`);g.addColorStop(0.3,`rgba(${JADE},${0.14*pz})`);g.addColorStop(1,`rgba(${JADE},0)`);
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,r*2.2,r*2.2*K,0,0,7);ctx.fill();
    // xoáy hồn lực
    ctx.translate(p.x,p.y);ctx.scale(1,K);ctx.rotate(t*3);
    for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.arc(0,0,r*0.7,0,1.6);ctx.strokeStyle=`rgba(${CORE},${0.5*pz})`;ctx.lineWidth=1.6;ctx.stroke();}
    ctx.restore();
  }
  return {onEvent,actors,drawGround,drawAdd,get active(){return !!vis;}};
}
