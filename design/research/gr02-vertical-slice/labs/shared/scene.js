// Vách Thợ — cảnh phân lớp, vẽ thủ tục bằng Canvas 2D theo hướng "Mực Đá".
// Lớp tĩnh được vẽ MỘT lần vào canvas ẩn; lớp động (sương, cột sáng, bụi, nước, cỏ, dây) vẽ mỗi khung.
// Toàn bộ là TÀI SẢN TẠM (placeholder thủ tục). Xem ASSET_MANIFEST.md cho tài sản thật cần vẽ tay.
import {rng,fbm1,fbm2,noise1,clamp,lerp,smooth} from './noise.js';

export const WORLD={W:2400,H:1600,ground:1262};
export const PAL={
  daUot:'#1E2124',da:'#3B4A4F',reu:'#8FA39B',suong:'#D9D4C7',vanh:'#C8A24A',son:'#6E2F2A',
  dem:'#0b1217',ngoc:'#a5d4bc',vang:'#e3c387',bac:'#f5f1e6'
};
// Vị trí mọi thứ trên mặt bằng (toạ độ thế giới). Đồng bộ với WORLD_LAYER_SPEC.md.
export const PLACES={
  steps:{x:300,y:1262},
  lacNhiRock:{x:690,y:1262},
  stones:{
    VT4:{x:560,y:1262,w:34,h:46},VT5:{x:612,y:1262,w:40,h:66},
    VT1:{x:820,y:1262,w:62,h:118},VT2:{x:905,y:1262,w:48,h:84},VT3:{x:968,y:1262,w:40,h:60},
    TS:{x:1700,y:1262,w:46,h:72}
  },
  kFace:{x:1452,y:1150},          // điểm mũi đục trên mặt khối vân
  thachTam:{x:1372,y:1262},
  scaffold:{x:1380,y:1262,top:640},
  bichTu:{x:1600,y:610,w:210,h:150},
  puddle:{x:1830,y:1270},drip:{x:1838,y:780},
  caveMouth:{x:2230,y:1262}
};

const DEG=Math.PI/180;
function mk(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c;}

// ---- trợ giúp vẽ khối đá ----
function poly(ctx,pts){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();}
function edge(x0,x1,yFn,step=6){const p=[];for(let x=x0;x<=x1;x+=step)p.push([x,yFn(x)]);return p;}
function texture(ctx,bounds,{seed=1,strata=.6,tilt=-.04,dark='rgba(0,0,0,.22)',light='rgba(230,225,210,.06)',cracks=8,wet=.5,moss=0}){
  const {x0,y0,x1,y1}=bounds,r=rng(seed);
  ctx.save();
  // vân/lớp đá: những nét gần ngang, đứt quãng, dày mỏng khác nhau (nét mực khô)
  const rows=Math.floor((y1-y0)/9*strata);
  for(let i=0;i<rows;i++){
    const y=y0+r()*(y1-y0),len=40+r()*260,x=x0+r()*(x1-x0);
    ctx.strokeStyle=r()<.7?dark:light;ctx.lineWidth=.6+r()*1.8;ctx.globalAlpha=.25+r()*.6;
    ctx.beginPath();let yy=y;for(let s=0;s<=len;s+=8){yy+=(noise1((x+s)*.02,seed+i)-.5)*2.2+tilt*8;s?ctx.lineTo(x+s,yy):ctx.moveTo(x+s,yy);}ctx.stroke();
  }
  // vết nứt: nhánh rẽ, đậm ở gốc
  ctx.globalAlpha=1;
  for(let i=0;i<cracks;i++){
    let x=x0+r()*(x1-x0),y=y0+r()*(y1-y0)*.8,a=(80+r()*20)*DEG,w=1.8;
    ctx.strokeStyle='rgba(8,10,12,.55)';
    for(let s=0;s<14+r()*20;s++){const nx=x+Math.cos(a)*7,ny=y+Math.sin(a)*7;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke();x=nx;y=ny;a+=(r()-.5)*.7;w*=.93;if(r()<.06){a+=(r()<.5?-1:1)*.8;}}
  }
  // vệt ướt: dòng nước thấm chảy dọc — sáng nhẹ, mép mềm
  for(let i=0;i<Math.floor(14*wet);i++){
    const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0)*.5,h=60+r()*260,g=ctx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,'rgba(200,215,215,0)');g.addColorStop(.3,'rgba(200,215,215,.07)');g.addColorStop(1,'rgba(200,215,215,0)');
    ctx.fillStyle=g;ctx.fillRect(x,y,2+r()*5,h);
    ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x+3,y,2,h*.8);
  }
  // rêu: chấm mềm tụ ở mép trên và kẽ nứt
  for(let i=0;i<moss;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);ctx.fillStyle=`rgba(${110+r()*30|0},${140+r()*20|0},${120+r()*20|0},${.15+r()*.25})`;ctx.beginPath();ctx.ellipse(x,y,2+r()*7,1+r()*3,0,0,7);ctx.fill();}
  ctx.restore();
}
function rockFill(ctx,top,bot,c0,c1){const g=ctx.createLinearGradient(0,top,0,bot);g.addColorStop(0,c0);g.addColorStop(1,c1);return g;}

// ---- LỚP 0: nền khí quyển ----
function layerBackdrop(W,H){
  const c=mk(W,H),x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#10171a');g.addColorStop(.35,'#2a3538');g.addColorStop(.75,'#7d8984');g.addColorStop(1,'#a9ada3');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  // Thiên Khẩu: miệng sáng phía trên trái, mềm
  const r=x.createRadialGradient(W*.22,-H*.05,20,W*.22,-H*.05,H*.75);
  r.addColorStop(0,'rgba(240,236,220,.85)');r.addColorStop(.25,'rgba(210,214,200,.35)');r.addColorStop(1,'rgba(200,210,200,0)');
  x.fillStyle=r;x.fillRect(0,0,W,H);
  return c;
}
// ---- LỚP 1: vách bên kia hố sụt (rất xa, sáng, ít tương phản) ----
function layerFarWall(W,H,seed){
  const c=mk(W,H),x=c.getContext('2d'),r=rng(seed);
  const top=xx=>H*.12+fbm1(xx*.002,seed,5)*H*.22;
  const pts=[[0,H],...edge(0,W,top,8),[W,H]];
  x.fillStyle=rockFill(x,0,H,'#6c7875','#a3aaa2');poly(x,pts);x.fill();
  x.save();poly(x,pts);x.clip();
  // mảng phẳng lớn của vách (đọc từ xa): vài khối sáng tối theo hướng sáng trên trái
  for(let i=0;i<26;i++){const xx=r()*W,yy=top(xx)+r()*H*.5,w=40+r()*160,h=80+r()*260;x.fillStyle=r()<.5?'rgba(40,52,52,.10)':'rgba(230,232,222,.08)';x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+w,yy+h*.1);x.lineTo(xx+w*.8,yy+h);x.lineTo(xx-w*.1,yy+h*.9);x.closePath();x.fill();}
  // vệt nước chảy dọc và thảm dây leo — chỉ ở dải trên
  for(let i=0;i<90;i++){const xx=r()*W,yy=top(xx)+r()*40,h=40+r()*220;x.strokeStyle=`rgba(70,90,80,${.12+r()*.2})`;x.lineWidth=.8+r();x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+(r()-.5)*8,yy+h/2,xx+(r()-.5)*5,yy+h);x.stroke();}
  // một thác mảnh
  x.fillStyle='rgba(230,236,232,.35)';x.fillRect(W*.34,top(W*.34)+6,2.5,H*.55);
  x.restore();
  return c;
}
// ---- LỚP 2: vách giữa có Đê Ngữ Thôn (nhà treo), toạ độ thế giới, chỉ ở nửa trái ----
function layerMidVillage(W,H,seed){
  const c=mk(W,H),x=c.getContext('2d'),r=rng(seed),k=W/WORLD.W; // vẽ theo toạ độ thế giới rồi thu nhỏ
  x.scale(k,k);
  const edgeX=yy=>520+fbm1(yy*.003,seed,4)*170+smooth(1300,600,yy)*60;
  const pts=[[0,0],...Array.from({length:70},(_,i)=>{const yy=i*1600/69;return [edgeX(yy),yy];}),[0,1600]];
  x.fillStyle=rockFill(x,0,1600,'#2e3837','#4a5551');poly(x,pts);x.fill();
  x.save();poly(x,pts);x.clip();texture(x,{x0:0,y0:0,x1:900,y1:1600},{seed:seed+1,strata:.7,cracks:7,wet:1.2,moss:0,dark:'rgba(0,0,0,.3)'});x.restore();
  // nhà treo dọc mép vách: sàn trên dầm chống, mái vỏ cây, cửa ấm
  [[.30,90],[.36,70],[.43,96],[.50,74],[.57,88]].forEach(([fy,w],i)=>{
    const yy=fy*1600,hx=edgeX(yy)-14,h=32;
    x.strokeStyle='#2a3233';x.lineWidth=4;x.beginPath();x.moveTo(hx+4,yy+h+44);x.lineTo(hx+w*.6,yy+h+2);x.stroke();
    x.fillStyle='#2b3435';x.fillRect(hx,yy,w,h);
    x.fillStyle='rgba(214,170,90,.6)';x.fillRect(hx+w*.42,yy+h*.38,w*.13,h*.4);
    x.fillStyle='#3d3f37';x.beginPath();x.moveTo(hx-14,yy+5);x.quadraticCurveTo(hx+w*.5,yy-h*.75,hx+w+14,yy+5);x.closePath();x.fill();
    x.strokeStyle='rgba(150,140,110,.3)';x.lineWidth=1;for(let q=0;q<6;q++){x.beginPath();x.moveTo(hx-8+q*4,yy+3-q*3.5);x.lineTo(hx+w+8-q*4,yy+3-q*3.5);x.stroke();}
    if(i<4){x.strokeStyle='rgba(60,60,52,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(hx+w*.8,yy+h);x.quadraticCurveTo(hx+w*.6,yy+h+70,hx+w*.3,yy+1600*.07+h);x.stroke();} // thang dây nối nhà
  });
  return c;
}
// ---- LỚP 3: sân thợ (playfield) ----
function layerQuarry(W,H,seed){
  const c=mk(W,H),x=c.getContext('2d'),r=rng(seed),G=WORLD.ground;
  // Vách thợ chỉ chiếm nửa phải: mép trái nghiêng ra (vách đổ về phía hố), trên là trần đá tối.
  const L=1080,R=W;
  const lip=yy=>L-smooth(1262,250,yy)*260+(fbm1(yy*.006,seed,5)-.5)*110+(Math.floor(yy/140)%2)*14;
  const wallPts=[[lip(G),G],...Array.from({length:50},(_,i)=>{const yy=G-i*(G-180)/49;return [lip(yy),yy];}),[R,180],[R,G]];
  x.fillStyle=rockFill(x,180,G,'#192124','#2a3538');poly(x,wallPts);x.fill();
  x.save();poly(x,wallPts);x.clip();
  // mảng lớn trước (nhìn được khi nheo mắt), chi tiết sau
  const benches=[[1120,1450,1030,G],[1450,2400,860,G],[1560,2400,640,860],[1700,2400,420,640]];
  benches.forEach(([x0,x1,y0,y1])=>{
    const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(120,140,140,.20)');g.addColorStop(.06,'rgba(60,74,76,.16)');g.addColorStop(1,'rgba(0,0,0,.10)');
    x.fillStyle=g;x.fillRect(x0,y0,x1-x0,y1-y0);
    x.fillStyle='rgba(217,212,199,.16)';x.fillRect(x0,y0,x1-x0,2.5);           // mép trên đón sáng
    x.fillStyle='rgba(0,0,0,.35)';x.fillRect(x0,y0+2.5,6,y1-y0);               // cạnh đứng tối
  });
  texture(x,{x0:900,y0:180,x1:R,y1:G},{seed:seed+2,strata:.55,cracks:10,wet:1.4,moss:0,dark:'rgba(0,0,0,.18)'});
  // rêu chỉ ở mép bậc (nơi nước đọng), không rải khắp
  benches.forEach(([x0,x1,y0])=>{for(let i=0;i<(x1-x0)/14;i++){const xx=x0+r()*(x1-x0);x.fillStyle=`rgba(${120+r()*30|0},${148+r()*20|0},${122+r()*15|0},${.18+r()*.2})`;x.beginPath();x.ellipse(xx,y0+3+r()*6,3+r()*9,1.5+r()*2,0,0,7);x.fill();}});
  // dấu đục mới chỉ quanh chỗ đang khai (đọc được đâu là việc hôm nay)
  // Mặt khai mới sáng hơn đá cũ (đá vôi mới cắt chưa kịp ố rêu) — vừa đúng vật liệu, vừa làm nền sáng cho bóng Thạch Tam.
  const freshG=x.createLinearGradient(0,1040,0,1262);freshG.addColorStop(0,'rgba(170,178,170,.55)');freshG.addColorStop(1,'rgba(120,128,122,.45)');
  x.fillStyle=freshG;x.beginPath();x.moveTo(1180,1262);x.lineTo(1200,1060);x.lineTo(1300,1036);x.lineTo(1452,1040);x.lineTo(1452,1262);x.closePath();x.fill();
  const fresh=[[1450,1120,1600,1262],[1560,880,1760,1000]];
  fresh.forEach(([x0,y0,x1,y1])=>{x.fillStyle='rgba(150,160,155,.10)';x.fillRect(x0,y0,x1-x0,y1-y0);x.strokeStyle='rgba(8,10,12,.28)';x.lineWidth=1;
    for(let yy=y0+8;yy<y1;yy+=10)for(let xx=x0+4;xx<x1-4;xx+=11+r()*5){x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+4,yy+5);x.stroke();}});
  // hàng lỗ khoan tách đá cũ
  for(let yy=660;yy<850;yy+=17){x.fillStyle='rgba(4,6,7,.7)';x.beginPath();x.ellipse(1690,yy,3,5,0,0,7);x.fill();}
  // Bích Tử: thùy đá đen bóng lồi ra khỏi vách, có eo tự nhiên, dây son cũ thắt ngang eo
  const b=PLACES.bichTu,cx0=b.x+b.w/2,cy0=b.y+b.h*.55;
  const lobe=[];for(let i=0;i<=40;i++){const a=Math.PI+i/40*Math.PI*1.02;const rr=1+(fbm1(i*.35,seed+12,3)-.5)*.34;lobe.push([cx0+Math.cos(a)*b.w/2*rr,cy0+Math.sin(a)*b.h*.8*rr]);}
  lobe.push([b.x+b.w+4,b.y+b.h],[b.x-4,b.y+b.h]);
  x.fillStyle='#111517';poly(x,lobe);x.fill();
  x.save();poly(x,lobe);x.clip();
  const sh=x.createRadialGradient(b.x+b.w*.34,b.y+b.h*.12,4,b.x+b.w*.34,b.y+b.h*.12,b.w*.5);sh.addColorStop(0,'rgba(225,228,220,.20)');sh.addColorStop(.4,'rgba(225,228,220,.04)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(b.x-20,b.y-80,b.w+40,b.h+80);
  texture(x,{x0:b.x,y0:b.y-60,x1:b.x+b.w,y1:b.y+b.h},{seed:seed+13,strata:.3,cracks:2,wet:1,moss:0,dark:'rgba(0,0,0,.4)'});
  x.restore();
  x.strokeStyle='rgba(200,205,200,.10)';x.lineWidth=1.5;poly(x,lobe);x.stroke();
  x.strokeStyle=PAL.son;x.globalAlpha=.9;x.lineWidth=3;[[.5,0],[.56,3]].forEach(([f,o])=>{x.beginPath();x.moveTo(b.x-6,b.y+b.h*f+o);x.bezierCurveTo(b.x+b.w*.3,b.y+b.h*f+16,b.x+b.w*.7,b.y+b.h*f+12,b.x+b.w+6,b.y+b.h*f-2);x.stroke();});
  x.lineWidth=1.8;x.beginPath();x.moveTo(b.x+b.w+2,b.y+b.h*.53);x.quadraticCurveTo(b.x+b.w+12,b.y+b.h*.75,b.x+b.w+4,b.y+b.h*.95);x.stroke();x.globalAlpha=1;
  x.restore();
  // Mép thềm: dải mặt sân nhìn hơi từ trên + mép trước tối rơi vào sương (ta đang ở lưng chừng hố)
  const shelf=x.createLinearGradient(0,G-6,0,G+60);shelf.addColorStop(0,'#56625f');shelf.addColorStop(.35,'#3e4948');shelf.addColorStop(1,'#151b1d');
  x.fillStyle=shelf;x.beginPath();x.moveTo(230,G-3);for(let xx=230;xx<=W;xx+=10)x.lineTo(xx,G-3+(noise1(xx*.03,seed)-.5)*3);x.lineTo(W,G+70);x.lineTo(230,G+70);x.closePath();x.fill();
  x.fillStyle='#0f1416';x.beginPath();x.moveTo(230,G+40);for(let xx=230;xx<=W;xx+=12)x.lineTo(xx,G+40+(fbm1(xx*.01,seed+9)-.5)*16);x.lineTo(W,H);x.lineTo(230,H);x.closePath();x.fill();
  for(let i=0;i<700;i++){const xx=240+r()*(W-240),yy=G+r()*36,s2=r()*3;x.fillStyle=r()<.5?'rgba(200,200,190,.16)':'rgba(10,12,12,.35)';x.fillRect(xx,yy,s2,s2*.6);}
  for(let i=0;i<260;i++){const xx=1390+(r()-.35)*150,yy=G+1+r()*12;x.fillStyle=r()<.6?'rgba(190,188,176,.35)':'rgba(30,34,35,.5)';x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+2+r()*4,yy-1-r()*3);x.lineTo(xx+4+r()*4,yy);x.fill();}
  // khối vân K: mặt khối có 4 dải vân song song (đọc được), nơi Thạch Tam đục
  const k=PLACES.kFace;
  x.fillStyle='#5d6864';x.fillRect(k.x-4,k.y-112,170,G-(k.y-112));
  ['rgba(160,180,178,.20)','rgba(130,150,148,.16)','rgba(160,180,178,.20)','rgba(130,150,148,.16)'].forEach((col,i)=>{x.fillStyle=col;x.fillRect(k.x-4,k.y-36+i*18,170,7);});
  x.fillStyle='rgba(217,212,199,.18)';x.fillRect(k.x-4,k.y-112,170,2.5);
  // vũng nước
  const p=PLACES.puddle;x.fillStyle='rgba(14,22,26,.9)';x.beginPath();x.ellipse(p.x,p.y+14,46,7,0,0,7);x.fill();
  x.fillStyle='rgba(170,190,190,.16)';x.beginPath();x.ellipse(p.x-8,p.y+12,30,2.5,0,0,7);x.fill();
  // giỏ dụng cụ, hai cán búa dựng
  x.fillStyle='#2a2620';x.beginPath();x.moveTo(1250,G+6);x.lineTo(1290,G+6);x.lineTo(1284,G-24);x.lineTo(1256,G-24);x.closePath();x.fill();
  x.strokeStyle='#4a4035';x.lineWidth=3;[[1262,-24,1256,-62],[1276,-24,1290,-58]].forEach(([a,b2,c2,d])=>{x.beginPath();x.moveTo(a,G+b2);x.lineTo(c2,G+d);x.stroke();});
  // trụ đá bên trái với bậc chuông vỡ dẫn lên Thiên Khẩu: mỗi bậc là một mảnh chuông cong, mặt trong khắc vòng
  x.fillStyle='#1a2123';x.beginPath();x.moveTo(260,G+40);x.lineTo(430,G);x.bezierCurveTo(400,1000,330,820,320,640);x.bezierCurveTo(300,420,330,240,300,0);x.lineTo(0,0);x.lineTo(0,G+80);x.closePath();x.fill();
  x.save();x.clip();texture(x,{x0:0,y0:0,x1:440,y1:G},{seed:seed+5,strata:.5,cracks:4,wet:1,moss:0});x.restore();
  const stepPts=[[420,1210],[404,1150],[386,1092],[368,1036],[352,982],[338,930],[328,880]];
  stepPts.forEach(([sx,sy],i)=>{const w=96-i*4;
    x.fillStyle='#2e3739';x.beginPath();x.moveTo(sx-30,sy);x.quadraticCurveTo(sx+w*.35,sy-13,sx+w-30,sy+3);x.lineTo(sx+w-33,sy+16);x.quadraticCurveTo(sx+w*.35,sy+6,sx-30,sy+18);x.closePath();x.fill();
    x.fillStyle='rgba(217,212,199,.24)';x.beginPath();x.moveTo(sx-30,sy);x.quadraticCurveTo(sx+w*.35,sy-13,sx+w-30,sy+3);x.quadraticCurveTo(sx+w*.35,sy-8,sx-30,sy+3);x.fill();
    x.strokeStyle='rgba(170,170,160,.25)';x.lineWidth=1;x.beginPath();x.arc(sx+w*.3,sy+50,38,-2.2,-1);x.stroke();
    if(i===2){x.fillStyle='rgba(110,47,42,.75)';x.beginPath();x.arc(sx+w*.32,sy+7,4,0,7);x.fill();}
  });
  // dây vịn: cọc gỗ ngắn ở mép bậc, dây võng giữa các cọc
  x.strokeStyle='#4a3e2e';x.lineWidth=2.5;stepPts.forEach(([sx,sy],i)=>{if(i%2)return;x.beginPath();x.moveTo(sx+56-i*4,sy+2);x.lineTo(sx+58-i*4,sy-34);x.stroke();});
  x.strokeStyle='rgba(150,130,100,.7)';x.lineWidth=1.3;x.beginPath();stepPts.forEach(([sx,sy],i)=>{if(i%2)return;const px=sx+58-i*4,py=sy-32;i?x.quadraticCurveTo(px+10,py+14,px,py):x.moveTo(px,py);});x.stroke();
  return c;
}
// ---- Phiến đá mau: vẽ riêng để có thể sáng lên khi được chọn ----
export function drawStone(x,s,{hi=0,warm=0,crack=false,seed=1}={}){
  const r=rng(seed),{x:sx,y:sy,w,h}=s;
  x.save();
  x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(sx,sy+3,w*.65,5,0,0,7);x.fill();
  const pts=[];for(let i=0;i<=16;i++){const a=Math.PI+i/16*Math.PI;const rr=1+(noise1(i*.7,seed)-.5)*.18;pts.push([sx+Math.cos(a)*w/2*rr,sy-h*.08+Math.sin(a)*h*rr*.92]);}
  pts.push([sx+w/2,sy+2],[sx-w/2,sy+2]);
  const g=x.createLinearGradient(sx-w/2,sy-h,sx+w/2,sy);g.addColorStop(0,'#4a5a5e');g.addColorStop(.5,'#2b3538');g.addColorStop(1,'#1a2022');
  x.fillStyle=g;poly(x,pts);x.fill();
  x.save();poly(x,pts);x.clip();
  // độ bóng ướt: một dải sáng nghiêng
  const sh=x.createLinearGradient(sx-w/2,sy-h,sx+w/2,sy);sh.addColorStop(.25,'rgba(230,235,230,0)');sh.addColorStop(.38,'rgba(230,235,230,.20)');sh.addColorStop(.46,'rgba(230,235,230,0)');x.fillStyle=sh;x.fillRect(sx-w,sy-h-10,w*2,h+12);
  if(warm>0){const wg=x.createRadialGradient(sx,sy-h*.45,2,sx,sy-h*.45,w*.8);wg.addColorStop(0,`rgba(200,162,74,${.45*warm})`);wg.addColorStop(1,'rgba(200,162,74,0)');x.fillStyle=wg;x.fillRect(sx-w,sy-h-10,w*2,h+12);}
  if(hi>0){x.fillStyle=`rgba(217,212,199,${.12*hi})`;x.fillRect(sx-w,sy-h-10,w*2,h+12);}
  if(crack){x.strokeStyle=PAL.son;x.lineWidth=1.6;x.beginPath();let cx=sx-w*.1,cy=sy-h*.9;x.moveTo(cx,cy);for(let i=0;i<7;i++){cx+=(r()-.45)*w*.25;cy+=h*.13;x.lineTo(cx,cy);}x.stroke();}
  x.restore();
  x.strokeStyle=hi?`rgba(227,195,135,${.5*hi})`:'rgba(200,205,195,.16)';x.lineWidth=hi?1.4:1;x.beginPath();pts.slice(0,17).forEach(([px,py],i)=>i?x.lineTo(px,py):x.moveTo(px,py));x.stroke();
  x.restore();
}
// ---- LỚP 4: tiền cảnh (gần như đen, mờ, khung hình) ----
function layerForeground(W,H,seed){
  const c=mk(W,H),x=c.getContext('2d'),r=rng(seed);
  x.fillStyle='#050708';
  // trần đá nhô ra trên phải
  x.beginPath();x.moveTo(W,0);x.lineTo(1050,0);for(let xx=1050;xx<=W;xx+=10)x.lineTo(xx,330+smooth(1050,2400,xx)*-40+(fbm1(xx*.012,seed+2)-.5)*90-smooth(1300,1050,xx)*300);x.lineTo(W,0);x.fill();
  for(let i=0;i<46;i++){const xx=1150+r()*1250,yy=250+r()*90,h=60+r()*240;x.strokeStyle='rgba(5,7,8,.95)';x.lineWidth=1+r()*3.5;x.beginPath();x.moveTo(xx,yy);x.bezierCurveTo(xx+(r()-.5)*30,yy+h*.4,xx+(r()-.5)*30,yy+h*.7,xx+(r()-.5)*20,yy+h);x.stroke();}
  // mỏm đá gần dưới trái + vài lá dương xỉ đen
  x.beginPath();x.moveTo(0,H);x.lineTo(0,1250);for(let xx=0;xx<=420;xx+=10)x.lineTo(xx,1250+smooth(0,420,xx)*120+(fbm1(xx*.03,seed)-.5)*30);x.lineTo(420,H);x.closePath();x.fill();
  for(let i=0;i<9;i++){const bx=60+r()*300,by=1270+r()*40,h=60+r()*60;x.strokeStyle='#050708';x.lineWidth=2;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+h*.3,by-h*.8,bx+h*.6,by-h*.7);x.stroke();for(let k2=1;k2<7;k2++){const f=k2/7,px=bx+h*.3*f*2-h*.05,py=by-h*.8*f+h*.1*f*f;x.beginPath();x.moveTo(px,py);x.lineTo(px+8,py-6);x.moveTo(px,py);x.lineTo(px-4,py-9);x.stroke();}}
  return c;
}

// ---- Tạo cảnh ----
// variant 'A' = sân khấu ngang; 'B' = cùng thế giới, khung dọc (tam viễn); 'C' = khối 2.5D (chỉ bản phác giá trị)
export function buildScene({seed=7}={}){
  const {W,H}=WORLD;
  const layers=[
    {id:'L0_khiquyen',p:.05,canvas:layerBackdrop(W/2,H/2),scale:2,blur:0},
    {id:'L1_vachxa',p:.18,canvas:layerFarWall(W/2,H/2,seed+1),scale:2,blur:2,tint:'rgba(185,192,184,.30)'},
    {id:'L2_xomtreo',p:.45,canvas:layerMidVillage(W*.75,H*.75,seed+2),scale:1/.75,blur:1.1,tint:'rgba(165,174,168,.14)'},
    {id:'L3_santho',p:1,canvas:layerQuarry(W,H,seed+3),scale:1,blur:0},
    {id:'L5_tiencanh',p:1.22,canvas:layerForeground(W,H,seed+4),scale:1,blur:3,front:true}
  ];
  // áp blur và tint một lần (không blur mỗi khung)
  for(const l of layers){
    if(!l.blur&&!l.tint)continue;
    const c=mk(l.canvas.width,l.canvas.height),x=c.getContext('2d');
    x.filter=l.blur?`blur(${l.blur}px)`:'none';x.drawImage(l.canvas,0,0);x.filter='none';
    if(l.tint){x.globalCompositeOperation='source-atop';x.fillStyle=l.tint;x.fillRect(0,0,c.width,c.height);}
    l.canvas=c;
  }
  // kết cấu sương: hai dải nhiễu alpha, lặp ngang
  const fog=[0,1].map(i=>{const w=1024,h=256,c=mk(w,h),x=c.getContext('2d'),img=x.createImageData(w,h);
    for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){
      const u=xx/w,nx=Math.cos(u*2*Math.PI),ny=Math.sin(u*2*Math.PI); // lặp ngang liền mạch
      const n=fbm2(nx*1.6+i*9,ny*1.6+yy/h*3.2,11+i,5);
      const fall=Math.sin(Math.PI*yy/h);const a=clamp((n-.38)*2.4)*fall;
      const k=(yy*w+xx)*4;img.data[k]=217;img.data[k+1]=212;img.data[k+2]=199;img.data[k+3]=a*255;}
    x.putImageData(img,0,0);return c;});
  return {layers,fog,seed};
}

// ---- Camera ----
export function frameCamera(viewW,viewH,{focusX=1060,mode='auto'}={}){
  const {W,H}=WORLD,portrait=mode==='B'||(mode==='auto'&&viewH>viewW*1.05);
  // A: cao nhìn 900 đơn vị; B: rộng nhìn 620 đơn vị, kéo cao để thấy miệng sáng phía trên (tam viễn)
  const zoom=portrait?viewW/760:viewH/900;
  const vw=viewW/zoom,vh=viewH/zoom;
  let cx=clamp(focusX,vw/2,W-vw/2),cy=portrait?clamp(WORLD.ground+70-vh/2,vh/2,H-vh/2):clamp(WORLD.ground+68-vh/2,vh/2,H-vh/2);
  return {cx,cy,zoom,vw,vh,portrait};
}
export function applyLayer(ctx,cam,p,viewW,viewH){
  const {W,H}=WORLD;
  ctx.setTransform(cam.zoom,0,0,cam.zoom,viewW/2-cam.zoom*(W/2+(cam.cx-W/2)*p),viewH/2-cam.zoom*(H/2+(cam.cy-H/2)*p));
}

// ---- Thời gian trong ngày: 14:00 → 18:30 ----
export function lightAt(min){ // min: phút trong ngày
  const t=clamp((min-840)/(1110-840)); // 0 = 14:00, 1 = 18:30
  return {
    t,
    shaftX0:lerp(420,640,t), shaftX1:lerp(760,1640,t), shaftW:lerp(260,180,t),
    shaftColor:t<.6?`rgba(238,234,214,${lerp(.22,.18,t)})`:`rgba(226,${lerp(200,170,(t-.6)/.4)|0},${lerp(150,96,(t-.6)/.4)|0},${lerp(.18,.24,(t-.6)/.4)})`,
    grade:t<.55?null:`rgba(214,140,58,${(t-.55)*.55})`,
    fogAlpha:lerp(.42,.30,t), wind:.5+.5*Math.sin(min*.07)
  };
}

// ---- Vẽ lớp động ----
export function drawFog(ctx,scene,cam,viewW,viewH,now,{alpha=.4,band=1150,p=.6,speed=6,scale=1.6,layer=0}={}){
  applyLayer(ctx,cam,p,viewW,viewH);
  const f=scene.fog[layer%2],w=f.width*scale,h=f.height*scale,off=(now*speed)%w;
  ctx.globalAlpha=alpha;
  for(let k=-1;k<4;k++)ctx.drawImage(f,k*w-off,band-h/2,w,h);
  ctx.globalAlpha=1;
}
export function drawShaft(ctx,cam,viewW,viewH,L,now){
  applyLayer(ctx,cam,.85,viewW,viewH);
  ctx.save();ctx.globalCompositeOperation='screen';
  const top=-40,bot=WORLD.ground+20,breath=1+.06*Math.sin(now*.31)+.03*Math.sin(now*1.13);
  const g=ctx.createLinearGradient(L.shaftX0,top,L.shaftX1,bot);
  g.addColorStop(0,L.shaftColor);g.addColorStop(.7,L.shaftColor.replace(/[\d.]+\)$/,m=>(parseFloat(m)*.75)+')'));g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;ctx.globalAlpha=breath;
  ctx.beginPath();ctx.moveTo(L.shaftX0-L.shaftW*.35,top);ctx.lineTo(L.shaftX0+L.shaftW*.35,top);ctx.lineTo(L.shaftX1+L.shaftW*.7,bot);ctx.lineTo(L.shaftX1-L.shaftW*.7,bot);ctx.closePath();
  ctx.filter='blur(14px)';ctx.fill();ctx.filter='none';
  // vũng sáng trên sân
  const pool=ctx.createRadialGradient(L.shaftX1,bot-6,4,L.shaftX1,bot-6,L.shaftW*.9);pool.addColorStop(0,L.shaftColor);pool.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=pool;ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(L.shaftX1,bot-4,L.shaftW*.9,26,0,0,7);ctx.fill();
  ctx.restore();ctx.globalAlpha=1;
}
// Bụi chỉ hiện TRONG cột sáng (hiệu ứng Tyndall): đây là lý do để có bụi, không phải để cảnh bận rộn.
export function makeDust(n=90,seed=3){const r=rng(seed);return Array.from({length:n},()=>({u:r(),v:r(),s:.6+r()*1.6,ph:r()*6.3,sp:.2+r()*.5}));}
export function drawDust(ctx,cam,viewW,viewH,L,dust,now,extra=0){
  applyLayer(ctx,cam,.85,viewW,viewH);
  const top=-40,bot=WORLD.ground;
  ctx.save();ctx.globalCompositeOperation='screen';
  for(const d of dust){
    const v=(d.v+now*.004*d.sp)%1,y=lerp(top,bot,v),cx=lerp(L.shaftX0,L.shaftX1,v),half=lerp(L.shaftW*.35,L.shaftW*.7,v);
    const x=cx+(d.u-.5)*2*half+Math.sin(now*d.sp+d.ph)*8;
    const edgeFade=1-Math.abs(d.u-.5)*2,tw=.5+.5*Math.sin(now*1.7*d.sp+d.ph);
    ctx.fillStyle=`rgba(240,230,205,${.5*edgeFade*tw*(.6+extra)})`;ctx.fillRect(x,y,d.s,d.s);
  }
  ctx.restore();
}
// Giọt nước: rơi theo gia tốc, chạm vũng tạo gợn tròn. Nhịp bất định 2,5–7 s.
export function makeDrips(seed=5){return {r:rng(seed),next:2,drops:[],rings:[]};}
export function drawDrips(ctx,cam,viewW,viewH,D,now,onHit){
  applyLayer(ctx,cam,1,viewW,viewH);
  const p=PLACES.drip,pd=PLACES.puddle;
  if(now>=D.next){D.drops.push({t0:now});D.next=now+2.5+D.r()*4.5;}
  const fallH=pd.y+12-p.y,g=900;
  D.drops=D.drops.filter(d=>{const t=now-d.t0,y=p.y+.5*g*t*t;if(y>=p.y+fallH){D.rings.push({t0:now});onHit&&onHit();return false;}
    ctx.fillStyle='rgba(210,225,225,.7)';ctx.fillRect(p.x-1,y,2,5+Math.min(10,t*30));return true;});
  D.rings=D.rings.filter(rg=>{const t=now-rg.t0;if(t>1.6)return false;const rad=4+t*34;ctx.strokeStyle=`rgba(200,220,220,${.5*(1-t/1.6)})`;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(pd.x,pd.y+14,rad,rad*.18,0,0,7);ctx.stroke();return true;});
  // giọt đang đọng ở mép đá: phồng dần trước khi rơi
  const swell=clamp(1-(D.next-now)/2.5);ctx.fillStyle=`rgba(210,225,225,${.35+.4*swell})`;ctx.beginPath();ctx.ellipse(p.x,p.y+1+swell*2,1.5+swell*1.6,2+swell*2.4,0,0,7);ctx.fill();
}
// Cỏ và dương xỉ: lá cong theo gió, mỗi bụi lệch pha; gió có cơn.
export function makeGrass(seed=8){const r=rng(seed);const tufts=[];
  const spots=[[470,1262,14],[520,1258,9],[1060,1262,10],[1120,1265,7],[1990,1262,16],[2080,1262,12],[640,1266,8]];
  spots.forEach(([x,y,n])=>{for(let i=0;i<n;i++)tufts.push({x:x+(r()-.5)*40,y,h:14+r()*30,lean:(r()-.5)*.4,ph:r()*6.3,fern:r()<.3});});return tufts;}
export function drawGrass(ctx,cam,viewW,viewH,tufts,now,wind){
  applyLayer(ctx,cam,1,viewW,viewH);
  ctx.lineCap='round';
  for(const t of tufts){
    const gust=wind*(.55+.45*Math.sin(now*.9+t.x*.004))+.15*Math.sin(now*2.3+t.ph);
    const bend=t.lean+gust*.35;
    ctx.strokeStyle=t.fern?'rgba(70,95,80,.9)':'rgba(96,118,96,.85)';ctx.lineWidth=t.fern?1.6:1.2;
    ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.quadraticCurveTo(t.x+bend*t.h*.4,t.y-t.h*.6,t.x+bend*t.h,t.y-t.h*(1-Math.abs(bend)*.25));ctx.stroke();
    if(t.fern){for(let k=1;k<5;k++){const f=k/5,bx=t.x+bend*t.h*f*f,by=t.y-t.h*f;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+5+bend*3,by+3);ctx.moveTo(bx,by);ctx.lineTo(bx-5+bend*3,by+3);ctx.stroke();}}
  }
}
// Giàn tre và dây: giàn đứng yên (vật nặng), dây buộc thả đung đưa như con lắc tắt dần, kích thích bởi gió và nhát đục mạnh.
export function makeRope(){return {a:0,v:0};}
export function drawScaffold(ctx,cam,viewW,viewH,rope,now,dt,wind,kick=0){
  applyLayer(ctx,cam,1,viewW,viewH);
  const s=PLACES.scaffold,G=WORLD.ground;
  ctx.strokeStyle='#3a3226';ctx.lineCap='round';
  const poles=[[s.x-40,G,s.x-36,s.top],[s.x+60,G,s.x+66,s.top+20],[s.x+150,G-120,s.x+160,s.top-40]];
  ctx.lineWidth=7;poles.forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();});
  ctx.lineWidth=5;[[880],[1040],[760]].forEach(([yy])=>{ctx.beginPath();ctx.moveTo(s.x-50,yy);ctx.lineTo(s.x+172,yy-30);ctx.stroke();});
  ctx.strokeStyle='#6b5a43';ctx.lineWidth=2;[[s.x-38,880],[s.x+62,862],[s.x-37,1040],[s.x+63,1022],[s.x-36,760],[s.x+64,742]].forEach(([xx,yy])=>{for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(xx-6,yy-4+k*3);ctx.lineTo(xx+6,yy+4+k*3);ctx.stroke();}});
  // sàn ván
  ctx.fillStyle='#4a3e2e';ctx.fillRect(s.x-52,s.top+120,220,9);
  // dây con lắc
  const g=9.8,len=1.6;rope.v+=(-g/len*Math.sin(rope.a)-1.1*rope.v)*dt+((wind-.5)*.6+kick)*dt;rope.a+=rope.v*dt;
  const ax=s.x+110,ay=s.top+128,ex=ax+Math.sin(rope.a)*170,ey=ay+Math.cos(rope.a)*170;
  ctx.strokeStyle='#8a7656';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(ax+Math.sin(rope.a*.5)*80,ay+90,ex,ey);ctx.stroke();
  ctx.fillStyle='#5b4b38';ctx.beginPath();ctx.ellipse(ex,ey+5,6,8,0,0,7);ctx.fill();
}
// Phân loại màu theo giờ + chụp tối mép
export function drawGrade(ctx,viewW,viewH,L){
  ctx.setTransform(1,0,0,1,0,0);
  if(L.grade){ctx.globalCompositeOperation='soft-light';ctx.fillStyle=L.grade;ctx.fillRect(0,0,viewW,viewH);ctx.globalCompositeOperation='source-over';}
  const v=ctx.createRadialGradient(viewW/2,viewH*.55,Math.min(viewW,viewH)*.35,viewW/2,viewH*.55,Math.max(viewW,viewH)*.8);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(5,8,10,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,viewW,viewH);
}
export function drawLayers(ctx,scene,cam,viewW,viewH,{front=false}={}){
  for(const l of scene.layers){if(!!l.front!==front)continue;applyLayer(ctx,cam,l.p,viewW,viewH);ctx.drawImage(l.canvas,0,0,l.canvas.width*l.scale,l.canvas.height*l.scale);}
}
