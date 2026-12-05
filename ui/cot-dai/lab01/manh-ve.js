// Lab01 · Họa sư mảnh chiêm. Dùng nguyên chất liệu xương MD3a.2 (buildMaps + shader WebGL2, chỉ nhập, không sửa):
// chữ, hốc và vết nứt được khắc vào bản đồ độ cao nên bắt sáng theo mặt trời/trăng trên Thiên Bàn;
// chu sa, mực, mực lam, tro và đất son phủ lên bằng lớp màu 2D.
// Bốn lớp sự thật: Ý (chữ khắc), Chiêm (tro, mặt sau), Hành (vết 卜: sắc nếu đo giờ, mềm nếu ghi tay), Quả (chu sa/mực).
// Hốc × quả chỉ vẽ quan hệ khi người chơi đã ghi hốc đã làm / chưa làm (M.hocRel). Vệt Thế chỉ gãy khi người chơi bẻ.
import {buildMaps,MAP_W,MAP_H,UNIT} from '../linh-canh/maps.js';
import {createBoneGL} from '../linh-canh/bone-gl.js';
import {OUTLINE} from '../altar.js';
import {tone} from '../linh-canh/scene.js';
import {dialAngle} from '../../../game/cot-dai-sky.js';
import {hash,random} from '../../../game/cot-dai.js';
import * as M from '../../../game/lab01/manh.js';
import * as L from '../../../game/lab01/lich.js';
import {CHU_MO} from '../../../game/lab01/noi-dung.js';

export const FONT='"Noto Serif LC",Georgia,serif';
export const HAN='"Noto Serif TC","Noto Serif CJK TC","Songti SC","SimSun","Microsoft JhengHei",serif';
const CX=MAP_W/2,CY=MAP_H/2;
const P=(x,y)=>[CX+x*UNIT,CY+y*UNIT];
const mk=(w=MAP_W,h=MAP_H)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
export const MAU={chuSa:'#b8321f',muc:'#1e1a17',lam:'#2f5d9c',tro:'#7d7873',troNhat:'#a39d96',seo:'#f6f1e6',son:'#a65438',ngoc:'#2f9d7c',dat:'#6b5139'};

function outlinePath(x,mirror){
  const pts=OUTLINE.map(([a,b])=>P(mirror?-a:a,b)),n=pts.length;
  x.beginPath();
  for(let i=0;i<n;i++){
    const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n];
    const a=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],b=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2];
    if(!i)x.moveTo(...a);
    x.quadraticCurveTo(p1[0],p1[1],b[0],b[1]);
  }
  x.closePath();
}
// Ngắt dòng theo bề rộng; thu nhỏ chữ đến khi vừa số dòng tối đa.
export function wrap(x,text,width,size,maxLines,min=16,weight=''){
  for(let s=size;s>=min;s-=2){
    x.font=`${weight} ${s}px ${FONT}`;
    const lines=[];let cur='';
    for(const w of text.split(' ')){
      const t=cur?cur+' '+w:w;
      if(x.measureText(t).width<=width||!cur)cur=t;else{lines.push(cur);cur=w;}
    }
    if(cur)lines.push(cur);
    if(lines.length<=maxLines||s-2<min){
      if(lines.length>maxLines){lines.length=maxLines;lines[maxLines-1]=lines[maxLines-1].replace(/\s*\S*$/,'')+'…';}
      return {lines,size:s};
    }
  }
}

// Vị trí trên mặt (tọa độ chuẩn hóa; mặt trước là ảnh gương của mặt sau, nhưng chữ luôn đọc xuôi).
const HOC_SAU=[0.14,0.13],HOC_TRUOC=[-0.14,0.13];
function crackPath(seed,len,sharp){
  // vết 卜: một thân dọc và một nhánh ngang, rung theo hạt giống của lửa
  const r=random(seed),pts=[[0,0]];
  const n=sharp?9:6;
  for(let i=1;i<=n;i++)pts.push([(r()-0.5)*(sharp?0.035:0.02),-len*i/n]);
  const at=Math.floor(n*(0.35+r()*0.25)),dir=r()<0.5?-1:1,b=[pts[at]];
  for(let i=1;i<=4;i++)b.push([pts[at][0]+dir*len*0.42*i/4,pts[at][1]-len*0.08*i/4+(r()-0.5)*0.02]);
  return {trunk:pts,branch:b};
}
const lenOf=phut=>0.07+Math.min(0.2,Math.log1p(phut)/Math.log1p(180)*0.2);

export function createManhVe(){
  const gl=createBoneGL();
  const maps={height:mk(),mask:mk(),emit:mk()};
  const mul=mk(),top=mk(),out=mk(),alpha=[mk(),mk()];
  [false,true].forEach((front,i)=>{const x=alpha[i].getContext('2d');x.fillStyle='#fff';outlinePath(x,front);x.fill();});
  let mapKey='',litKey='',hits=[];
  const thumbs=new Map();

  function keyOf(s,m,now){
    const c=M.chuMo(s,m);
    return JSON.stringify([m,c.sau?.id,c.khi,c.mep,now?L.daysBetween(m.ngay,now):0,M.theDots(m)]);
  }
  // Khắc vào bản đồ độ cao (rãnh = tối) và bản đồ phát sáng (ngọc cho Linh Văn).
  function carve(s,m,front,now,plan){
    const h=maps.height.getContext('2d'),e=maps.emit.getContext('2d');
    h.save();h.filter='blur(0.7px)';h.fillStyle='rgba(0,0,0,.78)';h.strokeStyle='rgba(0,0,0,.85)';h.lineCap='round';h.lineJoin='round';
    for(const t of plan.text){
      h.globalAlpha=t.depth??1;h.font=t.font;h.textAlign='center';h.textBaseline='alphabetic';
      t.lines.forEach((l,i)=>h.fillText(l,t.x,t.y+i*t.lh));
    }
    h.globalAlpha=1;
    for(const c of plan.cracks){
      const pts=c.pts;
      h.filter=c.sharp?'blur(0.5px)':'blur(2.2px)';
      h.lineWidth=c.sharp?4.2:7;h.strokeStyle=`rgba(0,0,0,${c.sharp?0.95:0.7})`;
      for(const line of [pts.trunk,pts.branch]){h.beginPath();line.forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));h.stroke();}
    }
    for(const o of plan.holes){
      h.filter='blur(2.5px)';
      h.fillStyle=`rgba(0,0,0,${o.deep?0.85:0.35})`;h.beginPath();h.ellipse(o.x,o.y,o.rx,o.ry,0,0,Math.PI*2);h.fill();
      if(o.deep){h.fillStyle='rgba(0,0,0,.6)';h.beginPath();h.ellipse(o.x+o.rx*1.6,o.y+o.ry*0.2,o.rx*0.8,o.rx*0.8,0,0,Math.PI*2);h.fill();}
    }
    for(const sc of plan.scars){h.filter='blur(1px)';h.strokeStyle='rgba(255,255,255,.4)';h.lineWidth=5;h.beginPath();sc.forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));h.stroke();}
    h.restore();
    if(plan.jade){
      e.save();e.globalCompositeOperation='lighter';e.filter='blur(1.5px)';e.fillStyle='rgb(0,220,0)';
      e.font=`700 64px ${HAN}`;e.textAlign='center';e.fillText('用',...plan.jade);e.restore();
    }
  }
  // Bố cục một mặt: trả về kế hoạch khắc, lớp màu và hộp chạm.
  function plan(s,m,front,now){
    const x=mul.getContext('2d');
    const pl={text:[],cracks:[],holes:[],scars:[],jade:null,mul:[],top:[],hits:[]};
    const hit=(loai,box,i)=>pl.hits.push({loai,i,box});
    const dau=M.chuMo(s,m);
    if(front){
      const cc=L.canChi(m.ngay),thoi=L.thoiOf(L.hourOf(m.at)).ten;
      const tien={lines:[cc.ten+' · giờ '+thoi],font:`600 17px ${FONT}`,x:CX,y:P(0,-0.395)[1],lh:20,depth:0.7};
      pl.text.push(tien);pl.mul.push({...tien,color:'rgba(90,60,35,.55)'});hit('tien',[CX-120,tien.y-18,240,24]);
      const w=wrap(x,m.loi,UNIT*0.6,m.kind==='nghi'?26:31,4,18,'600');
      const y0=P(0,-0.32)[1]+w.size*0.2,lh=w.size*1.22;
      const loi={lines:w.lines,font:`600 ${w.size}px ${FONT}`,x:CX,y:y0+w.size*0.6,lh};
      pl.text.push(loi);
      const ink=m.kind==='nghi'?'rgba(95,125,160,.75)':m.doc?.qua==='qua'?MAU.chuSa:m.doc?.qua==='khac'?MAU.muc:null;
      if(ink)pl.mul.push({...loi,color:ink});
      hit(m.kind==='nghi'?'nghi':'y',[CX-UNIT*0.31,y0-w.size*0.5,UNIT*0.62,lh*w.lines.length+8]);
      if(m.doc)hit(m.doc.qua,[CX-UNIT*0.31,y0-w.size*0.5,UNIT*0.62,lh*w.lines.length+8]);
      // Hốc nhìn từ mặt trước (bóng của hốc khoan ở mặt sau) và vết nứt.
      const rel=M.hocRel(m),c=M.chamHoc(m);
      const [hx,hy]=P(...HOC_TRUOC);
      if(m.hoc){
        const touched=c?.cham&&rel!=='lech'&&rel!=='nguyen';
        pl.holes.push({x:hx,y:hy,rx:11,ry:16,deep:false});
        pl.mul.push({ellipse:[hx,hy,15,20],color:touched?'rgba(92,52,24,.55)':'rgba(150,130,100,.28)'});
        hit('hoc',[hx-22,hy-26,44,52]);
      }
      const origin=rel==='tu-hoc'||rel==='tu-hoc-dung'?[hx,hy-14]:rel==='lech'?P(0.16,0.22):P(0.02,0.24);
      const fires=m.lua.length?m.lua:(m.doc&&m.hoc&&m.doc.hoc)?[{phut:m.doc.qua==='qua'?60:25,cach:'tay',lien:true}]:[];
      fires.forEach((f,i)=>{
        let len=lenOf(f.phut)*(rel==='tu-hoc-dung'?0.6:1);
        const shape=crackPath(hash(m.id+':'+i),len,f.cach==='gio');
        const spread=(i-(fires.length-1)/2)*0.32;
        const tf=([a,b])=>[origin[0]+(a*Math.cos(spread)-b*Math.sin(spread))*UNIT,origin[1]+(a*Math.sin(spread)+b*Math.cos(spread))*UNIT];
        const pts={trunk:shape.trunk.map(tf),branch:shape.branch.map(tf)};
        pl.cracks.push({pts,sharp:f.cach==='gio'&&!f.lien});
        pl.mul.push({crack:pts,color:f.lien?'rgba(70,45,25,.4)':'rgba(58,36,20,.55)',w:f.cach==='gio'&&!f.lien?2.4:4});
        if(rel==='tu-hoc-dung'){const tip=pts.trunk.at(-1),prev=pts.trunk.at(-2),a=Math.atan2(tip[1]-prev[1],tip[0]-prev[0])+Math.PI/2;
          pl.mul.push({line:[[tip[0]-Math.cos(a)*9,tip[1]-Math.sin(a)*9],[tip[0]+Math.cos(a)*9,tip[1]+Math.sin(a)*9]],color:'rgba(40,25,15,.7)',w:3});}
        const xs=[...pts.trunk,...pts.branch].map(p=>p[0]),ys=[...pts.trunk,...pts.branch].map(p=>p[1]);
        const box=[Math.min(...xs)-10,Math.min(...ys)-10,Math.max(...xs)-Math.min(...xs)+20,Math.max(...ys)-Math.min(...ys)+20];
        if(!f.lien)hit('hanh',box,i);
        if(m.doc?.hoc)hit('lien',box);
      });
      // Mực lam ở mép: lời đọc của người chơi.
      const lam=m.lam.filter(l=>l.cho!=='the');
      let ly=P(0,0.02)[1];
      const lx=P(0.17,0)[0];
      if(dau.mep&&!m.lam.some(l=>l.cho==='mep')){
        pl.top.push({lines:[CHU_MO.m4],font:`italic 18px ${FONT}`,x:lx,y:ly+18,lh:20,color:'rgba(47,93,156,.38)'});ly+=26;
      }
      for(const l of lam.slice(-3)){
        const w2=wrap(x,l.text,UNIT*0.3,18,3,14,'italic');
        const t={lines:w2.lines,font:`italic ${w2.size}px ${FONT}`,x:lx,y:ly+w2.size,lh:w2.size*1.2,color:MAU.lam};
        pl.top.push(t);hit('lam',[lx-UNIT*0.16,ly,UNIT*0.32,w2.lines.length*w2.size*1.2+6]);ly+=w2.lines.length*w2.size*1.2+8;
      }
      if(m.dung){pl.jade=P(0.24,-0.06);pl.top.push({lines:['用'],font:`700 46px ${HAN}`,x:pl.jade[0],y:pl.jade[1]-6,lh:48,color:'rgba(47,157,124,.85)'});hit('dung',[pl.jade[0]-30,pl.jade[1]-56,60,62]);}
      if(m.thu){pl.mul.push({son:true});hit('thu',[CX-UNIT*0.35,P(0,-0.45)[1],UNIT*0.7,UNIT*0.9]);}
      const age=now?L.daysBetween(m.ngay,now):0;
      if(age>=1){pl.mul.push({dat:Math.min(60,age),seed:hash(m.id)});hit('dat',[CX-UNIT*0.13,P(0,0.36)[1],UNIT*0.26,UNIT*0.13]);}
    }else{
      // Mặt sau: chữ mờ, Chiêm (tro), Cơ, hốc khoan.
      let y=P(0,-0.36)[1];
      if(dau.sau){
        const faint={lines:[dau.sau.text],font:`italic 21px ${FONT}`,x:CX,y,lh:24,depth:0.22};
        pl.text.push(faint);pl.top.push({...faint,color:'rgba(120,112,104,.42)'});y+=30;
      }
      const order=dau.sau?.field==='the'?['the','chuong']:['chuong','the'];
      for(const field of order){
        const v=m.sau[field];
        if(!v)continue;
        const w=wrap(x,v,UNIT*0.6,23,3,16,'600');
        const t={lines:w.lines,font:`600 ${w.size}px ${FONT}`,x:CX,y:y+w.size*0.4,lh:w.size*1.2};
        pl.text.push(t);pl.mul.push({...t,color:'rgba(80,76,72,.75)'});
        y+=w.lines.length*w.size*1.2+6;
        if(field==='the'){
          const x0=P(-0.3,0)[0],x1=P(0.3,0)[0];
          pl.top.push({ash:[x0,y+4,x1],be:Boolean(m.be),seed:hash(m.id)});
          hit(m.be?'the-be':'the',[x0,y-14,x1-x0,36]);
        }else{
          const x0=P(-0.26,0)[0],x1=P(0.05,0)[0];
          pl.top.push({chuong:[x0,y+4,x1],seo:Boolean(m.chuongQua),seed:hash(m.id)});
          if(m.chuongQua)pl.scars.push(zig(x0,y+4,x1,hash(m.id)));
          hit(m.chuongQua?'seo':'chuong',[x0-8,y-14,UNIT*0.34,40]);
        }
        y+=28;
      }
      if(dau.khi||m.sau.khi){
        const faint={lines:[CHU_MO.m3],font:`italic 20px ${FONT}`,x:CX,y:y+16,lh:22,depth:0.2};
        pl.text.push(faint);pl.top.push({...faint,color:'rgba(120,112,104,.4)'});y+=26;
        if(m.sau.khi){
          const w=wrap(x,m.sau.khi,UNIT*0.56,22,3,15,'600');
          const t={lines:w.lines,font:`600 ${w.size}px ${FONT}`,x:CX-UNIT*0.04,y:y+w.size,lh:w.size*1.2};
          pl.text.push(t);pl.mul.push({...t,color:'rgba(60,44,30,.7)'});
          hit('khi',[CX-UNIT*0.32,y,UNIT*0.56,w.lines.length*w.size*1.2+6]);
        }
      }
      for(const l of m.lam.filter(l=>l.cho==='the')){pl.top.push({lines:[l.text],font:`italic 17px ${FONT}`,x:CX,y:P(0,0.3)[1],lh:20,color:MAU.lam});hit('lam',[CX-100,P(0,0.3)[1]-18,200,24]);}
      if(m.hoc){
        const [hx,hy]=P(...HOC_SAU),c=M.chamHoc(m);
        pl.holes.push({x:hx,y:hy+20,rx:12,ry:19,deep:true});
        if(c?.cham)pl.mul.push({ellipse:[hx,hy+20,24,30],color:'rgba(70,38,16,.45)'});
        const lab={lines:[L.clock(m.hoc.from)+'–'+L.clock(m.hoc.to)],font:`15px ${FONT}`,x:hx+6,y:hy+66,lh:18};
        pl.top.push({...lab,color:'rgba(70,58,46,.7)'});
        hit('hoc',[hx-26,hy-8,60,84]);
      }
      if(m.thu)pl.mul.push({son:true});
    }
    return pl;
  }
  function zig(x0,y,x1,seed){const r=random(seed),pts=[];for(let i=0;i<=8;i++)pts.push([x0+(x1-x0)*i/8,y+(i%2?-7:7)+(r()-0.5)*6]);return pts;}
  function paint(pl,front,mirror){
    const a=mul.getContext('2d'),b=top.getContext('2d');
    for(const x of [a,b]){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,MAP_W,MAP_H);x.globalCompositeOperation='source-over';x.filter='none';x.globalAlpha=1;}
    const drawText=(x,t)=>{x.font=t.font;x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle=t.color;t.lines.forEach((l,i)=>x.fillText(l,t.x,t.y+i*t.lh));};
    for(const p of pl.mul){
      if(p.lines)drawText(a,p);
      else if(p.ellipse){a.fillStyle=p.color;a.filter='blur(3px)';a.beginPath();a.ellipse(...p.ellipse,0,0,Math.PI*2);a.fill();a.filter='none';}
      else if(p.crack){a.strokeStyle=p.color;a.lineWidth=p.w;a.lineCap='round';a.lineJoin='round';for(const line of [p.crack.trunk,p.crack.branch]){a.beginPath();line.forEach((q,i)=>i?a.lineTo(...q):a.moveTo(...q));a.stroke();}}
      else if(p.line){a.strokeStyle=p.color;a.lineWidth=p.w;a.beginPath();a.moveTo(...p.line[0]);a.lineTo(...p.line[1]);a.stroke();}
      else if(p.son){
        const r=random(77);a.save();a.globalAlpha=0.55;a.fillStyle=MAU.son;a.fillRect(0,0,MAP_W,MAP_H);a.globalAlpha=0.35;
        for(let i=0;i<70;i++){a.fillStyle=i%2?'#8c3f28':'#c26a48';a.beginPath();a.ellipse(r()*MAP_W,r()*MAP_H,20+r()*50,10+r()*26,r()*3,0,Math.PI*2);a.fill();}
        a.restore();
      }else if(p.dat){
        const r=random(p.seed);a.save();
        for(let i=0;i<p.dat*4;i++){const [x,y]=P((r()-0.5)*0.36,0.5-Math.pow(r(),1.6)*0.32);a.fillStyle=`rgba(107,81,57,${0.15+r()*0.35})`;a.beginPath();a.arc(x,y,0.8+r()*2.4,0,Math.PI*2);a.fill();}
        a.restore();
      }
    }
    for(const p of pl.top){
      if(p.lines)drawText(b,p);
      else if(p.ash){
        const [x0,y,x1]=p.ash,r=random(p.seed),gap=p.be?[(x0+x1)/2-16,(x0+x1)/2+18]:null;
        b.lineCap='round';
        const seg=(s0,s1)=>{b.strokeStyle='rgba(125,120,115,.85)';b.lineWidth=7;b.beginPath();for(let k=0;k<=12;k++){const xx=s0+(s1-s0)*k/12;const yy=y+Math.sin(k*0.9+p.seed%7)*2.2;k?b.lineTo(xx,yy):b.moveTo(xx,yy);}b.stroke();
          b.strokeStyle='rgba(170,165,158,.6)';b.lineWidth=2;b.stroke();};
        if(gap){
          seg(x0,gap[0]);seg(gap[1],x1);
          b.strokeStyle=MAU.lam;b.lineWidth=2.6;
          for(const gx of gap){b.beginPath();b.arc(gx,y,6,0,Math.PI*2);b.stroke();}
          b.fillStyle='rgba(125,120,115,.8)';for(let k=0;k<5;k++){b.beginPath();b.arc((gap[0]+gap[1])/2+(r()-0.5)*26,y+10+r()*12,1.5+r()*2,0,Math.PI*2);b.fill();}
        }else seg(x0,x1);
      }else if(p.chuong){
        const [x0,y,x1]=p.chuong,pts=zig(x0,y,x1,p.seed);
        b.lineCap='round';b.lineJoin='round';b.strokeStyle=p.seo?MAU.seo:'rgba(125,120,115,.8)';b.lineWidth=p.seo?4.5:3.4;
        if(p.seo){b.shadowColor='rgba(255,255,255,.6)';b.shadowBlur=4;}
        b.beginPath();pts.forEach((q,i)=>i?b.lineTo(...q):b.moveTo(...q));b.stroke();b.shadowBlur=0;
      }
    }
    for(const x of [a,b]){x.globalCompositeOperation='destination-in';x.drawImage(alpha[mirror?1:0],0,0);x.globalCompositeOperation='source-over';}
  }
  function blank(m){return {day:'lab01:'+m.id,holes:[],cracks:[],scorches:[],rest:m.kind==='nghi',chanThoi:false,chanChuong:false};}
  // Ánh sáng giống hệt cảnh MD3a.2: hướng từ mặt trời/trăng trên vành Thiên Bàn tới mảnh xương.
  function lightOf(hour,heat=0){
    const T=tone(hour),sa=dialAngle(hour),day=T.sun>0.3,night=T.night;
    const ang=Math.atan2(Math.sin(sa)*1.035+0.06,Math.cos(sa)*1.035),la=day?ang:ang+Math.PI,hl=heat*0.4;
    return {light:[Math.cos(la),Math.sin(la),day?1.2:1.6],lightCol:T.light.map((v,i)=>(0.4+v*0.6)*T.li*0.72+[hl,hl*0.5,0][i]),pillow:2.4,
      amb:T.amb.map((v,i)=>Math.max(v,0.3)+0.1+[0.1,0.07,0.03][i]*night+[0.12,0.07,0.02][i]*heat),tint:[1.04,1,0.93],
      rim:[1,0.72,0.32].map(v=>v*(0.16+night*0.22+heat*0.3)),glow:1};
  }
  let curPlan=null;
  function ve(s,m,{face=1,hour=12,now=null,flash=0,heat=0,t=0}={}){
    const front=face>=0.5,sx=Math.max(0.02,Math.abs(Math.cos(Math.PI*face)));
    const k=keyOf(s,m,now)+'|'+front;
    if(k!==mapKey){
      buildMaps(blank(m),{face:front?1:0,tier:0,t:0},maps);
      curPlan=plan(s,m,front,now);
      carve(s,m,front,now,curPlan);
      paint(curPlan,front,front);
      hits=curPlan.hits;
      gl?.upload(maps);
      mapKey=k;litKey='';
    }
    const lk=k+'|'+Math.round(hour*20)+'|'+sx.toFixed(3)+'|'+flash.toFixed(2)+'|'+heat.toFixed(2)+(m.kind==='nghi'?'|'+Math.round(t*2):'');
    if(lk!==litKey){
      litKey=lk;
      const o=out.getContext('2d');
      o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,MAP_W,MAP_H);
      if(gl){
        if(m.kind==='nghi'){buildMaps(blank(m),{face:front?1:0,tier:0,t},maps);carve(s,m,front,now,curPlan);gl.upload(maps,['emit','height']);}
        gl.render({scaleX:sx,front,t,...lightOf(hour,heat),glow:1+flash});
        o.drawImage(gl.canvas,0,0);
      }else{
        o.save();o.translate(CX,0);o.scale(sx,1);o.translate(-CX,0);
        const g=o.createLinearGradient(0,0,MAP_W,MAP_H);g.addColorStop(0,'#f3e8cc');g.addColorStop(1,'#cdb98f');
        o.fillStyle=g;outlinePath(o,front);o.fill();o.restore();
      }
      o.save();o.translate(CX,0);o.scale(sx,1);o.translate(-CX,0);
      o.globalCompositeOperation='multiply';o.drawImage(mul,0,0);
      o.globalCompositeOperation='source-over';o.drawImage(top,0,0);
      o.restore();
    }
    return {canvas:out,hits,front};
  }
  // Ảnh nhỏ cho Bốc Tuần, Lệ và móc: dựng một lần theo dữ liệu, không theo giờ.
  function thumb(s,m,{now=null,w=96}={}){
    const k=keyOf(s,m,now)+'|'+w;
    if(thumbs.has(k))return thumbs.get(k);
    const saved=[mapKey,litKey];
    const r=ve(s,m,{face:1,hour:11,now});
    const c=mk(w,Math.round(w*MAP_H/MAP_W));
    c.getContext('2d').drawImage(r.canvas,0,0,c.width,c.height);
    mapKey='';litKey='';void saved;
    thumbs.set(k,c);if(thumbs.size>80)thumbs.delete(thumbs.keys().next().value);
    return c;
  }
  // Hộp chạm (tọa độ bản đồ 512×640) → dấu.
  function hitAt(mx,my){
    for(const h of [...hits].reverse()){const [x,y,w,hh]=h.box;if(mx>=x&&mx<=x+w&&my>=y&&my<=y+hh)return h;}
    return null;
  }
  function setAlbedo(img){if(gl&&img)gl.setAlbedo(img);mapKey='';}
  return {ve,thumb,hitAt,setAlbedo,gl:Boolean(gl),W:MAP_W,H:MAP_H,reset(){mapKey='';litKey='';thumbs.clear();}};
}
