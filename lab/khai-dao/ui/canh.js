// Dựng cảnh ngọn núi từ trạng thái thế giới. Chỉ đọc; mọi luật nằm ở game/.
import {taoGL,tranh,taoNhieu,dem,boGom,taoLuot,taoLuoi,TRANG} from './ve.js';
import {KHUNG} from './khung-tranh.js';
import {bayCanh,dungLuoi,khoiVe,VACH_SAU,matDay} from './trang-tri.js';
import {tranhHat,taoHat,O} from './hat.js';
import {KE,NUOC,THAC,KHOI,GIO} from '../game/the-gioi.js';
import {matTren} from '../game/dia-hinh.js';
import {kep,muot,tron,toi} from '../game/toan.js';
import {manhRong} from '../game/thu-thach/rong.js';
import {DUONG,duong,veRong} from './rong-ve.js';
import {veNguoi,veVat} from './nguoi-ve.js';
import {veSoi,veCau,veAnh} from './sinh-linh-ve.js';
import {veLung,veRoi} from './lung-ve.js';
import {yen} from './loi-van.js';
export const TEP=['toan-canh','nguoi','soi','cau','vat','xa','go','co','dat-da','dat-reu','rong-dau','rong-can','rong-mat','rong-than','rong-bom','hac'];
export async function taiTranh(duongDan=k=>new URL(`../assets/${k}.webp`,import.meta.url).href,bao=()=>{}){let n=0;const o={};await Promise.all(TEP.map(async k=>{const i=new Image();i.src=duongDan(k);await i.decode();o[k]=i;bao(++n/TEP.length);}));return o;}
const pha=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function taoCanh(canvas,anhTai){
  const gl=taoGL(canvas);if(!gl)return null;
  const T={nh:taoNhieu(gl)};for(const [k,i] of Object.entries(anhTai))T[k]=tranh(gl,i,{lap:k.startsWith('dat')?true:['co','rong-than','rong-bom'].includes(k)?'x':false});
  T.hat=tranh(gl,tranhHat());const R={than:T['rong-than'],bom:T['rong-bom'],dau:T['rong-dau'],can:T['rong-can'],mat:T['rong-mat'],trang:T.hat};
  const b=boGom(gl),L=taoLuot(gl),chinh=dem(gl),soi=dem(gl),b1=dem(gl),b2=dem(gl),t1=dem(gl),t2=dem(gl),bay=bayCanh();
  const dat=(()=>{const q=dungLuoi(khoiVe());return taoLuoi(gl,q.v,q.ix);})(),sau=(()=>{const q=dungLuoi(VACH_SAU);return taoLuoi(gl,q.v,q.ix);})();
  const hat=taoHat(),DR=Object.fromEntries(Object.entries(DUONG).map(([k,v])=>[k,duong(v)]));
  const cam={x:0,y:200,z:1,k:1,W:1,H:1,X:x=>cam.W/2+(x-cam.x)*cam.k,Y:y=>cam.H/2-(y-cam.y)*cam.k};
  const S={gl,b,T,L,R,hat,cam,KHUNG,O,t:0,sac:{anh:[.8,.85,.9],vien:[1,1,1],suong:[.6,.7,.74],tr:0,g:0},gon:new Float32Array(32),gonT:new Float32Array(32),gonI:0,dich:{x:0,y:0},den:0,sam:0,nang:0,tia:0,rung:0,chop:0,DR,bayT:[]};
  S.themGon=(x,m=1)=>{const i=S.gonI++%8;S.gon.set([x,0,S.t,m],i*4);};
  // Sắc trời theo độ cao, theo cơn gió rồng và theo vết rách mây còn lại
  function sac(w){
    const y=w.noi==='lung-rong'?3300:cam.y,g=muot(700,1500,y),tr=muot(2550,3150,y),r=w.thach.rong,mr=manhRong(r),tan=r.gd==='tan'?Math.min(1,r.t/1.1)*(1-muot(4.2,6,r.t)):0;
    const day=w.nang?.75:0;if(w.noi!=='nui')S.nang=S.sam=0;else {const k=(S.dt||0)*60;S.nang=toi(S.nang,Math.max(day,tan)*(1-tr*.5),.03*k);S.sam=toi(S.sam,mr*(1-tr*.55),.02*k);}
    let anh=pha(pha([.74,.87,.90],[.90,.98,.98],g),[1.08,1.,.90],tr),vien=pha(pha([.42,.62,.66],[.66,.80,.78],g),[1.25,.92,.55],tr),suong=pha(pha([.44,.565,.585],[.66,.765,.775],g),[.97,.89,.82],tr);
    anh=pha(anh,[1.10,1.03,.86],S.nang*.62);vien=pha(vien,[1.35,1.05,.62],S.nang*.8);suong=pha(suong,[.80,.78,.68],S.nang*.45);
    anh=pha(anh,anh.map((v,i)=>v*[.56,.64,.74][i]),S.sam*.8);suong=pha(suong,suong.map((v,i)=>v*[.55,.62,.70][i]),S.sam*.8);vien=pha(vien,[.5,.7,.85],S.sam*.6);
    // Kính Đầm có đêm của nó: trời chỉ tối khi con hạc bước ra, và chỉ tối ở đó
    S.dem=toi(S.dem||0,w.noi==='nui'&&(w.thach['co-anh'].dau||w.thach['co-anh'].tt==='cui')?1:0,(S.dt||0)*.30);
    if(S.dem>0){const q=S.dem*S.dem*(3-2*S.dem);anh=pha(anh,anh.map((v,i)=>v*[.70,.80,.94][i]),q);suong=pha(suong,[.150,.205,.255],q);vien=pha(vien,[.62,.86,1.08],q);}
    if(w.noi==='lung-rong')suong=suong.map((v,i)=>v*[.80,.84,.88][i]); // biển mây dưới bụng rồng nằm trong bóng của nó
    S.sac={anh,vien,suong,tr,g};return S.sac;
  }
  const PW=2700,PH=1800;
  function nen(W,H){
    const vh=720/(1+(cam.z-1)*.25),vw=vh*W/H,cx=tron(660,2040,kep((cam.x+3000)/8000,-.05,1.05)),cy=kep(1430-.31*(cam.y-200),vh/2,PH-vh/2);
    L.day('nen',{tex:T['toan-canh'],nh:T.nh},{khung:[(cx-vw/2)/PW,(cy-vh/2)/PH,vw/PW,vh/PH],size:[W,H],t:S.t,am:.4,nang:S.nang,sam:S.sam,xoa:1,may:S.sac.suong.map(v=>v*(1.12-.22*S.sac.tr)),dem_:S.dem||0,am2:S.sac.tr});
  }
  const suongDai=(p,y,day,manh,m,duoi=.6,gio=0)=>L.day('suong',{nh:T.nh},{size:[cam.W,cam.H],cam:[cam.x,cam.y,cam.k],t:S.t+p*37,p,mau:m||S.sac.suong,dai:[y*p,day,manh,duoi],gio},true);
  const K=KHUNG.vat,KX=KHUNG.xa,xaDan=()=>1-muot(820,1350,cam.y);
  function lop(ds,p,co=1,mo=1){
    if(mo<=.01)return;
    const n=cam.k,half=cam.W/2/n+640;
    for(const o of ds){
      const dx=(o.x-cam.x)*p;if(Math.abs(dx)>half)continue;const k=K[o.ten]||KX[o.ten],T_=K[o.ten]?T.vat:T.xa,x=cam.W/2+dx*n,y=cam.H/2-(o.y-cam.y)*p*n,s=k[6]*o.s*n*co;if(y-k[3]*s>cam.H+80||y<-120)continue;
      const g=(o.gio||0)*(Math.sin(S.t*1.1+o.pha)*7+Math.sin(S.t*2.7+o.pha*2)*3+S.gioX*.075)*n*o.s;
      const f=o.suong||0;let hien=mo;
      if(p>1){hien=mo*.93*(.10+.90*muot(270,560,Math.abs(x-cam.X(S.nguoiX))/n));} // bụi cây tiền cảnh tan ra khi người đi tới, không che mất người
      b.khung(T_,k,x,y,s,{lat:o.lat,mau:p>1?[.34,.42,.42]:S.sac.anh,suong:p>1?.26:f,nga:g,vien:f>.3?.15:p>1?0:.5,mo:hien});
    }
  }
  function co(ds,truoc){ // cỏ mép đất, ngả theo gió
    const n=cam.k,x0=cam.x-cam.W/2/n-80,x1=cam.x+cam.W/2/n+80,D=44;
    for(const k of ds){
      const a=Math.max(x0,k.x0+4),c=Math.min(x1,k.x1-4);if(a>=c)continue;
      for(let x=Math.floor(a/D)*D;x<c;x+=D){
        const xa=Math.max(x,k.x0+4),xb=Math.min(x+D,k.x1-4),ya=k.y(xa),yb=k.y(xb);if(ya<-20&&xa<-1600||Math.abs(yb-ya)>D*1.5||ya>4600)continue;const Y0=cam.Y(ya),Y1=cam.Y(yb);if(Math.min(Y0,Y1)>cam.H+90||Math.max(Y0,Y1)<-20)continue;
        const h=(truoc?26:36)*n,ngan=u=>k.ngan?muot(-6,52,Math.min(u-k.x0,k.x1-u)):1,ha=h*ngan(xa),hb=h*ngan(xb),l=(truoc?11:4)*n,g=x=>(Math.sin(S.t*1.6+x*.011)*3.2+Math.sin(S.t*3.3+x*.031)*1.4+S.gioX*.030)*n,u=truoc?700:0,m=[S.sac.anh[0]*(truoc?.86:.68),S.sac.anh[1]*(truoc?.86:.68),S.sac.anh[2]*(truoc?.86:.68),1];
        b.tu(T.co,xa*2.6+u,72,xb*2.6+u,178,cam.X(xa)+g(xa),Y0-ha+l,cam.X(xb)+g(xb),Y1-hb+l,cam.X(xb),Y1+l,cam.X(xa),Y0+l,m,m,0,0,0,0);
      }
    }
  }
  const MAT_CO=[...KHOI,...KE.map(k=>({id:k.id,ngan:true,top:[[k.x0,k.y],[k.x1,k.y]]}))].map(k=>({id:k.id,ngan:k.ngan,x0:k.top[0][0],x1:k.top[k.top.length-1][0],y:x=>matTren(k,x)??-1e4}));
  function go(){ // gờ đá leo núi và mép các khối treo
    const n=cam.k;
    // Tranh gốc là một phiến đá soi gương, nên không bao giờ để hai nửa giống nhau cùng lộ: một mép dài, mép kia ngắn và thấp hơn
    for(const k of KHOI)if(k.id!=='thung-lung'&&k.id!=='nui'){const x0=k.top[0][0],x1=k.top[k.top.length-1][0],y0=k.top[0][1],y1=k.top[k.top.length-1][1],m=S.sac.anh.map(v=>v*1.4),hep=x1-x0<330,dao=Math.abs(Math.round(x0/10))%2;
      const mep=(x,y,d,dai_)=>{const q=(dai_?.34:.25)*(hep?.82:1)*n,ax=cam.X(x-22*d),ay=cam.Y(y)-64*q,h=427*q,u=d>0?0:1470,k1=dai_?330:120,k2=Math.min(dai_?690:360,(x1-x0+10)*n/q),r=k=>[ax+d*k*q,u+d*k],c1=[...m,1],c0=[...m,0];const [a,ua]=r(0),[e,ub]=r(Math.min(k1,k2*.5)),[f,uc]=r(k2);b.tu(T.go,ua,484,ub,907,a,ay+4*q,e,ay+4*q,e,ay+h,a,ay+h,c1,c1,0,.5*d);b.tu(T.go,ub,484,uc,907,e,ay+4*q,f,ay+4*q,f,ay+h,e,ay+h,c1,c0,0,0);};
      mep(x0,y0,1,!dao);mep(x1,y1,-1,!!dao);}
  }
  const dat_=(l,tuong)=>L.luoi(l,{da:T['dat-da'],reu:T['dat-reu'],nh:T.nh},{size:[cam.W,cam.H],cam:[cam.x,cam.y,cam.k],anh:S.sac.anh,suong:S.sac.suong,vien:S.sac.vien,tuong,t:S.t,den:[60,130]});
  function rongXa(w,lopF){
    const s=w.thach.rong;if(w.noi!=='nui')return;
    S.vongMo=toi(S.vongMo||0,S.vong==='rong'?1:0,(S.dt||0)*(s.gd==='xa'?1.6:4));if(s.gd==='xa'||S.vongMo>.3||S.vong==='rong'){if(S.vongMo>.01){const s=DR.mom.luc(6.3+Math.sin(S.t*.25)*.12),q=DR.mom.tai(s),goc={x:3420-q[0],y:2440-q[1]};S.vongDau={x:3090,y:2440}; // nhãn tên nằm trên khoảng trời trước trán, không đè lên gạc; đầu nó nằm ở khoảng trời trống phía trên lời, thân cuộn về bên phải
      veRong(b,R,cam,{duong:DR.mom,s,goc,t:S.t,anh:S.sac.anh,lop:lopF,suong:.50,mo:S.vongMo*.95});}return;}const d=DR[s.kieu]||DR.bong;if(!S.dGoc||S.dLan!==s.lan||S.dKieu!==s.kieu){S.dGoc=s.kieu==='mom'?{x:Math.max(cam.x,-200),y:w.h.y+100}:s.kieu==='dinh'?{x:0,y:3300}:{x:cam.x,y:cam.y};S.dKieu=s.kieu;}S.dLan=s.lan;
    const tq=s.gd==='bao'?s.t-s.baoDai:s.gd==='qua'?s.t*13/s.quaDai:13+s.t;
    veRong(b,R,cam,{duong:d,s:d.luc(tq),goc:S.dGoc,t:S.t,anh:S.sac.anh.map((v,i)=>v*[1.05,1.05,1.05][i]+.10),lop:lopF,suong:0});
  }
  function giot(w,dt){ // lá, cánh hoa, vệt gió theo nơi chốn
    const n=cam.k,W2=cam.W/2/n,H2=cam.H/2/n,g=S.gioX;S.no=(S.no||0)+dt;
    if(w.noi!=='nui')return;
    while(S.no>.09){S.no-=.09;const r=hat.r,x=cam.x+(r()*2-1)*W2*1.15-g*.8,y=cam.y+(r()*1.6-.5)*H2;
      if(cam.y<1300&&cam.x>700&&r()<.55)hat.them({loai:'la',x,y,co:7+r()*6,song:7,theoGio:1,g:0,vy:-30,quay:(r()-.5)*3,xoay:r()*6,pha:r()*9,mau:[.75,.85,.62],mo:.85,tan:.3,vao:1,vx:0,can:.1,lop:r()<.3?2:1});
      else if(cam.x>-1500&&cam.x<700&&cam.y<900||cam.y>2900&&cam.x<900){if(r()<.5)hat.them({loai:'hoa',x:x*.5+(cam.y>2900?-330:-500)*.5+r()*300,y:y+90,co:6+r()*4,song:8,theoGio:1,vy:-34,quay:(r()-.5)*2.4,pha:r()*9,mau:[1,.95,.94],mo:.95,tan:.3,vao:1,lop:1});}
      if(Math.abs(g)>90)for(let i=0;i<Math.min(5,Math.abs(g)/90);i++)hat.them({loai:'vet',x:cam.x+(r()*2-1)*W2*1.2,y:cam.y+(r()*2-1)*H2,co:120+r()*260,song:.55+r()*.35,vx:g*(1.7+r()),vy:(r()-.5)*40,mau:[.94,.98,1.],mo:.10+r()*.18,dan:.45,xoay:0,lop:r()<.5?2:1});
      if(cam.y<700&&r()<.4)hat.them({loai:'cham',x,y:cam.y-H2*.2+r()*H2*.6,co:2.5+r()*3,song:5,vx:8,vy:6,theoGio:.1,pha:r()*9,mau:[.95,1,.8],mo:.5,cong:1,vao:1.5,lop:2});}
    for(const f of GIO)if(f.kieu==='cot'&&Math.abs((f.x0+f.x1)/2-cam.x)<W2+100&&r2(dt*26))hat.them({loai:'vet',x:f.x0+hat.r()*(f.x1-f.x0),y:Math.max(f.y0,cam.y-H2)+hat.r()*H2*2,co:130+hat.r()*150,song:.8,vy:f.vy*1.4,xoay:-Math.PI/2,mau:[.95,1,.98],mo:.26,dan:.4,cong:.3,lop:1});
    const xt=(THAC.x0+THAC.x1)/2;if(Math.abs(xt-cam.x)<W2+200&&Math.abs(60-cam.y)<H2+200)for(S.noKhoi=(S.noKhoi||0)+dt*110;S.noKhoi>1;S.noKhoi--)hat.them({loai:'khoi',x:xt+(hat.r()-.5)*170,y:52,co:90+hat.r()*90,song:1.8,vx:(hat.r()-.5)*70,vy:46+hat.r()*40,no:.8,mau:[.86,.94,.96],mo:w.h.tt==='toa'&&Math.abs(w.h.x-xt)<160?.055:.20,vao:.4,quay:(hat.r()-.5)*.5,lop:2});
  }
  const r2=p=>hat.r()<p;
  function choi(w,phan){ // các lớp ở mặt phẳng chơi; phan=true là lượt soi bóng xuống nước
    if(!phan)b.khi(S.sac.vien,S.sac.suong);
    dat_(sau,1);
    if(!phan)L.o('thac',{nh:T.nh},{size:[cam.W,cam.H],cam:[cam.x,cam.y,cam.k],t:S.t,x0:THAC.x0-26,x1:THAC.x1+26,mat:THAC.y0,dinh:THAC.y1,mau:S.sac.suong,cho:[w.h.x,w.h.y+46,S.reNuoc=toi(S.reNuoc||0,w.h.tt==='toa'&&w.h.x>THAC.x0-20&&w.h.x<THAC.x1+20?.86:0,(S.dt||0)*.9)]},THAC.x0-26,THAC.y0-8,THAC.x1+26,THAC.y1);
    b.batDau(cam.W,cam.H);if(!phan)rongXa(w,c=>muot(.80,.94,c));lop(bay.sau,1);b.xa();
    dat_(dat,0);b.batDau(cam.W,cam.H);go();co(MAT_CO,false);
    if(!phan){veCau(S,w);veSoi(S,w);}
    veAnh(S,w,phan);veVat(S,w,false);veNguoi(S,w,phan);if(!phan)veVat(S,w,true);
    lop(bay.truoc,1);co(MAT_CO,true);if(!phan)hat.ve(b,T.hat,cam,1);b.xa();
  }
  // Vầng trăng chỉ có trong nước: vẽ vào ảnh phản chiếu, không vẽ lên trời
  function trang_(do_=1){
    const q=(S.dem||0)*do_;if(q<.02)return;const n=cam.k,x=cam.X(cam.x+250),y=cam.Y(196),r=43*n,m=[.98,1.02,.98,q];b.khung(T.hat,[...O.cham,64,64],x,y,4.8*n,{mau:[.55,.66,.74],mo:.55*q,cong:1});
    for(let i=0;i<26;i++){const a=i/26*Math.PI*2,c=(i+1)/26*Math.PI*2,m0=[...m.slice(0,3),0],e=(g,u)=>[x+Math.cos(g)*r*u,y+Math.sin(g)*r*u],[ax,ay]=e(a,.86),[cx,cy]=e(c,.86),[fx,fy]=e(c,1.10),[gx,gy]=e(a,1.10);b.tu(R.trang,60,60,68,68,x,y,ax,ay,cx,cy,x,y,m,m,0,0,0,0);b.tu4(R.trang,60,60,68,60,68,68,60,68,[ax,ay],[gx,gy],[fx,fy],[cx,cy],m,m0,0);}
    for(const [dx,dy,c,mo] of [[-.34,-.22,.95,.30],[.18,-.40,.62,.24],[-.02,.12,1.05,.26],[.38,.20,.70,.22],[-.42,.34,.5,.20],[.10,.52,.55,.20]])b.khung(T.hat,[...O.cham,64,64],x+dx*r,y+dy*r,c*n,{mau:[.42,.52,.60],mo:mo*q,cong:0});
  }
  function ve(w,dt,o={}){
    S.nguoiX=w.h.x;S.t+=dt;const dpr=o.dpr||1,W=canvas.width,H=canvas.height;cam.W=W;cam.H=H;cam.k=cam.z*H/720;
    const g=w.gioTai(w.h.x,w.h.y+50);S.gioX=tron(S.gioX||0,g.x+18,Math.min(1,dt*3));sac(w);giot(w,dt);hat.buoc(dt,w.gioTai);
    b.lenh=b.hinh=0;const x0=cam.x,y0=cam.y;
    const guong=w.noi==='nui'&&cam.x-W/2/cam.k<-1600&&cam.y-H/2/cam.k<0;
    if(guong){const k=cam.k,sw=W>>1,sh=H>>1;soi.co(sw,sh);gl.bindFramebuffer(gl.FRAMEBUFFER,soi.f);gl.viewport(0,0,sw,sh);cam.W=sw;cam.H=sh;cam.k=k/2;nen(sw,sh);b.batDau(sw,sh);trang_();lop(bay.giua,.72);b.xa();suongDai(.72,40,150,.5);b.batDau(sw,sh);trang_(.38);b.xa();b.khi(S.sac.vien.map(v=>v*(1-.85*(S.dem||0))),S.sac.suong);choi(w,true);cam.W=W;cam.H=H;cam.k=k;}
    chinh.co(W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,chinh.f);gl.viewport(0,0,W,H);
    if(w.noi==='nui'){
      nen(W,H);b.khi(S.sac.vien,S.sac.suong);b.batDau(W,H);rongXa(w,c=>1-muot(.80,.94,c));b.xa();
      if(cam.y<1500)suongDai(.35,230,190,.75);b.batDau(W,H);lop(bay.xa,.45,1,xaDan());b.xa();if(cam.y<1500)suongDai(.55,120,170,.85,null,.9);
      b.batDau(W,H);lop(bay.giua,.72,1,xaDan());b.xa();if(cam.y<1400)suongDai(.8,40,150,.62);if(cam.y>900)suongDai(.6,1150,260,.55,null,.8);
      if(cam.y>2100)suongDai(.8,2620,240,.95,S.sac.suong.map(v=>v*1.04),1);
      choi(w,false);
      if(guong){const n=NUOC[0];L.o('nuoc',{soi,nh:T.nh},{size:[W,H],cam:[cam.x,cam.y,cam.k],mat:n.y,t:S.t,x0:n.x0,x1:n.x1,mau:S.sac.suong.map((v,i)=>v*[.20,.30,.34][i]+(S.dem||0)*[.050,.085,.110][i]),sang:S.sac.vien.map(v=>v*.7),toi:w.thach['co-anh'].mo*(1-.7*(S.dem||0)),dem:S.dem||0},n.x0,-420,n.x1,n.y,S.gon);}
      {const n=NUOC[1];if(Math.abs(cam.x-4800)<W/cam.k/2+400&&cam.y<700){const sw=W>>1,sh=H>>1;soi.co(sw,sh);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,chinh.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,soi.f);gl.blitFramebuffer(0,0,W,H,0,0,sw,sh,gl.COLOR_BUFFER_BIT,gl.LINEAR);gl.bindFramebuffer(gl.FRAMEBUFFER,chinh.f);S.gonT.set([4850+30*Math.sin(S.t*3),0,S.t-(S.t*1.7%1)*.9,.9]);L.o('nuoc',{soi,nh:T.nh},{size:[W,H],cam:[cam.x,cam.y,cam.k],mat:n.y,t:S.t*2.2,x0:n.x0,x1:n.x1,mau:S.sac.suong.map((v,i)=>v*[.28,.44,.48][i]),sang:S.sac.vien.map(v=>v*.9),toi:0,dem:0},n.x0,-40,n.x1,n.y,S.gonT);dat_(dat,0,1);}}
      b.batDau(W,H);hat.ve(b,T.hat,cam,2);b.xa();
      if(cam.y<1000)suongDai(1.0,cam.x>1500&&cam.x<4000?150:30,120,cam.x>1100&&cam.x<4200?.40:.22,null,.55,S.gioX/600);
      if(cam.y>1350&&cam.y<2400)suongDai(1.0,1250,170,.7,null,1,S.gioX/600);if(cam.y>2900)suongDai(1.05,3130,130,.92,S.sac.suong.map(v=>v*.93),1);
      b.batDau(W,H);S.nhinXa=toi(S.nhinXa||0,S.dangVong?1:yen(w)?0:.72,(S.dt||0)*1.6);lop(bay.tien,1.3,1,1-S.nhinXa);b.xa(); // nhìn ra xa hay đang giao chiến thì không để cành lá trước mắt che mất
    }else if(w.noi==='lung-rong')veLung(S,w,{nen,suongDai});else veRoi(S,w,{nen,suongDai});
    if(o.them){b.batDau(W,H);o.them(S);b.xa();}
    // hậu kỳ
    const sw=Math.max(2,W>>2),sh=Math.max(2,H>>2);for(const f of [b1,b2,t1,t2])f.co(sw,sh);gl.viewport(0,0,sw,sh);
    const vao=(f,ten,tex,u)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);L.day(ten,tex,u);};
    vao(b1,'chep',{img:chinh},{nguong:.80});vao(b2,'nhoe',{img:b1},{d:[1/sw,0]});vao(b1,'nhoe',{img:b2},{d:[0,1/sh]});vao(b2,'nhoe',{img:b1},{d:[2.2/sw,0]});vao(b1,'nhoe',{img:b2},{d:[0,2.2/sh]});
    const tia=Math.max(S.nang*.75,S.sac.tr*.24);if(tia>.02){vao(t1,'chep',{img:chinh},{nguong:.66});vao(t2,'tia',{img:t1},{mt:o.mt||[.72,1.12]});}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
    const rg=o.itRung?0:S.rung;L.day('hau',{img:chinh,bl:b1,tia:t2,nh:T.nh},{size:[W,H],rung:[Math.sin(S.t*71)*rg*.004,Math.cos(S.t*63)*rg*.004],t:S.t,toi:S.sam,dau_:S.dau||0,lanh:S.lanh||0,tiaM:tia*.62,den:S.den,rach:S.chop*(o.itRung?.3:1),nhanh:S.nhanh||0,mauTia:[1.,.86,.60]});
    S.rung=Math.max(0,S.rung-dt*2.4);S.chop=Math.max(0,S.chop-dt*1.4);S.dau=Math.max(0,(S.dau||0)-dt*1.8);
  }
  S.ve=ve;S.matDay=matDay;return S;
}
