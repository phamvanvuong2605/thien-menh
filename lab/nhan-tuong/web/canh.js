// Cảnh làng thật của game (địa hình, vật, ánh sáng, va chạm, camera) với nhân vật thế hệ mới bước vào.
import {SX,SY,places,project,props,unproject} from '../../../ui/world/layout.js';
import {distance,move,route,panCamera} from '../../../ui/world/movement.js';
import {drawBridge,drawTerrain,terrain} from '../../../ui/world/terrain.js';
import {drawActor,loadActors} from '../../../ui/world/actors.js';
import {ready,scenery} from '../../../ui/world/artwork.js';
import {canopyLight,castShadow,fixtureLight,groundLight,localLightAt,pool,propImage,shadow} from '../../../ui/world/lighting.js';
import {drawAir,fireflies,wildlife} from '../../../ui/world/air.js';
import {drawWater} from '../../../ui/world/water.js';
import {phases,skies} from '../../../ui/world/climate.js';
import {newResident,updateResident} from '../../../ui/world/routines.js';
import {HoaSi} from './hoa-si.js';
import {taiHinh} from './hinh.js';
import {BO,BO_MAC,SANG} from './mau.js';
import {NhanVat,DOC,goc,raMet,raO} from './nhan-vat.js';
import {CO,PX,HoaSiTranh,taiTranh} from './tranh.js';
import {DienVien,clipTranh,napDienVien} from './dien-vien.js';
import {picture} from '../../../ui/world/artwork.js';import {duelSword,duelDodge} from '../../../game/content.js';import {drawDuelActor,warmDuelArt} from '../../../ui/grove/duel-paint.js';import {combatEffects,effectDuration} from '../../../ui/grove/vfx.js';
import {HIEN,MoiTruong,VET,VetKiem,chieu} from './moi-truong.js';
import {TrucThu} from './truc.js';
export const CAP=['pham','khi','truc','dan'];
// Một hình tượng = tệp dữ liệu + bảng màu + ảnh mặt. Thêm nhân vật mới là thêm một dòng ở đây.
export const HINH={pham:{cap:'pham',bo:BO.pham},khi:{cap:'khi',bo:BO.khi},truc:{cap:'truc',bo:BO.truc},dan:{cap:'dan',bo:BO.dan},'mac-khi':{cap:'khi',bo:BO_MAC,mat:'mat-mac.webp'},
  // tranh gốc của game, cử động bằng bộ xương 'truc'
  thanh:{cap:'truc',bo:BO.truc,tranh:{di:'thanh',chay:'thanh-chay',the:'thanh-the'},xuong:'truc'},'thanh-tu':{cap:'truc',bo:BO.truc,tranh:{di:'thanh-tu',chay:'thanh-tu-chay',the:'thanh-tu-the'},xuong:'truc'}};
const TROI={day:[1,.99,.95],dawn:[1.02,.93,.86],dusk:[1.0,.86,.74],night:[.50,.60,.80]};
const nhinNguoi={pham:0,khi:1.5,truc:2.6,dan:3.6};
export async function taoCanh(canvas,o={}){
  const ctx=canvas.getContext('2d',{alpha:false}),hs=new HoaSi(),kho={},ve={};
  const anh={},tMat={},tMat2={};const layMat=async f=>{if(!anh[f]){const m=new Image();m.src=new URL('../du-lieu/'+f,import.meta.url).href;await m.decode();anh[f]=m;tMat[f]=hs.tex(m);}return f;};
  const hst=new HoaSiTranh();
  const nap=async c=>{if(kho[c])return;if(HINH[c].tranh){kho[c]=await napDienVien(HINH[c]);return;}const f=await layMat(HINH[c].mat??'mat.webp');ve[c]={...HINH[c].bo,mat:tMat[f],f};kho[c]=await taiHinh(new URL('../du-lieu/'+c,import.meta.url).href);};
  const st={cap:o.cap??'khi',phase:o.phase??'day',weather:o.weather??'clear',zoom:o.zoom??1.3,zoomDich:o.zoom??1.3,cu:!!o.cu,bon:false,truc:[],dung:0,rung:0,rungK:0,styleCu:o.styleCu??0,rong:1,cao:1,dpr:1,tg:0,ho:null};
  const di=(x,z)=>{const p=raO(nv.x,nv.z),q=raO(x,z),r=move(p,q.x-p.x,q.y-p.y);return raMet(r);};
  const diTuDo=nvat=>(x,z)=>{const p=raO(nvat.x,nvat.z),q=raO(x,z),r=move(p,q.x-p.x,q.y-p.y);return raMet(r);};
  await nap(st.cap);
  const bat=raMet({x:o.x??8.4,y:o.y??11.6});let nv,vet;const tao=(c,x,z,yaw)=>{const n=new NhanVat(HINH[c].cap,kho[c].tranh?clipTranh(kho[c],kho[c].tranh):kho[c].j.clip,{x,z,yaw,co:kho[c].tranh?CO:1});n.ma=c;if(kho[c].tranh)n.nt=new DienVien(kho[c].tranh,kho[c],n.clip.chay.moc.v*CO*n.dai('chay'));n.di=(x,z)=>{const p=diTuDo(n)(x,z),t=st.truc[0];if(t&&t.lon>.3&&Math.abs(p.z-t.z)<.3){const g=n.viec?.ten==='kiem'?.63:.34,d=(t.x-p.x)*t.huong,d0=(t.x-n.x)*t.huong;if(d<g&&d>-.3&&d<d0)p.x=Math.abs(d0)<g?n.x:t.x-t.huong*g;}return p;};n.gocZ=n.nt?.the?null:(k,t)=>kho[c].gocZ(k,t);n.vet=new VetKiem();return n;};
  nv=tao(st.cap,bat.x,bat.z,o.yaw??.6);let bon=[];
  const mt=new MoiTruong({x:bat.x,z:bat.z});
  const cu={x:0,y:0,facing:{x:1,y:1},gait:0,phase:0,mode:'idle',truoc:null,danh:{id:'hero',hp:1,radius:18,action:null,dash:null,hitUntil:0,vet:[],x:0,y:0}};await Promise.all([...warmDuelArt({wolf:false,wraith:false}),...['teal','teal-benchmark','teal-combo','teal-follow'].map(k=>picture('/assets/grove/'+k+'.webp'))].map(i=>i.decode?.().catch(()=>{})));
  const anhTruc=new Image();anhTruc.src=new URL('../tranh/truc-thu.webp',import.meta.url).href;await anhTruc.decode();
  terrain();loadActors(st.styleCu);
  const vat=props.map(v=>{const f=project(v.x,v.y);return {...v,p:{x:f.x+(v.offsetX??0),y:f.y},opacity:1};}),npcs=places.filter(p=>p.npc).map(newResident);
  let cam=project(raO(nv.x,nv.z).x,raO(nv.x,nv.z).y),duong=[];
  function co(){const b=canvas.getBoundingClientRect();if(b.width<2)return;st.rong=b.width;st.cao=b.height;st.dpr=Math.min(o.dpr??devicePixelRatio??1,2);canvas.width=Math.round(b.width*st.dpr);canvas.height=Math.round(b.height*st.dpr);}
  co();
  async function doiCap(c){if(!HINH[c])return;await nap(c);const n=tao(c,nv.x,nv.z,nv.yaw);n.v=nv.v;n.tg=nv.tg;nv=n;st.cap=c;st.loe=.7;}
  async function datBon(b){st.bon=b;if(b){await Promise.all(CAP.map(nap));bon=CAP.map((c,i)=>{const o0=raO(nv.x,nv.z),p=raMet({x:o0.x+.75+(i-1.5)*.78,y:o0.y-.95-(i-1.5)*.78});const n=tao(c,p.x,p.z,nv.yaw);n.di=(x,z)=>({x,z});return n;});}else bon=[];}
  const ds=()=>st.bon?bon:[nv];
  function buoc(dt,lenh={x:0,z:0,chay:false}){
    if(st.dung>0){st.dung-=dt;dt*=.05;} // khựng lại đúng lúc kiếm ăn vào thân trúc, cả hai người như nhau
    st.tg+=dt;st.loe=Math.max(0,(st.loe??0)-dt);st.rung=Math.max(0,st.rung-dt);for(const t of st.truc)t.buoc(dt);
    if(lenh.x||lenh.z)duong=[];
    if(!lenh.x&&!lenh.z&&duong.length){const m=raMet(duong[0]),dx=m.x-nv.x,dz=m.z-nv.z,d=Math.hypot(dx,dz);if(d<.16){duong.shift();}else lenh={x:dx/d,z:dz/d,chay:lenh.chay||duong.chay,nhanh:lenh.nhanh};}
    for(const n of ds()){
      const h=kho[n.ma];
      if(n===nv||st.bon){let gan=null,g=3.2;if(n.cap!=='truc')for(const b of mt.chim){const d=Math.hypot(b.x-n.x,b.z-n.z);if(d<g&&b.y<1.6){g=d;gan=b;}}n.nhin=n.cap==='pham'||(Math.sin(st.tg*.35+1)>.2)?gan:null;}
      for(const e of n.buoc(dt,n.nt?{...lenh,nhanh:.9}:lenh)){if(e.loai==='cham')mt.cham(n,e);else if(e.loai==='trung'){mt.chem(n);if(n.nt)chamDat(n,e.doan);if(n===nv)trungTruc(e.doan);}else if(e.loai==='ne'&&HIEN[n.cap].bui)mt.bui(n.x,n.z,HIEN[n.cap].bui,-Math.sin(n.yaw)*2,-Math.cos(n.yaw)*2,8);}
      n.h=h;
    }
    const chinh=st.bon?bon[3]:nv;mt.buoc(dt,chinh,[skies[st.weather].wind*.6,0,.05]);
    if(st.bon)for(const n of bon.slice(0,3))if(n.v>.3)for(const l of mt.la){const d=Math.hypot(l.x-n.x,l.z-n.z);if(d<.4&&l.y<.2){l.vx+=Math.sin(n.yaw)*n.v*dt*5;l.vz+=Math.cos(n.yaw)*n.v*dt*5;l.vy+=dt*7*Math.random();}}
    // nhân vật hiện tại của game đi song song, đúng tốc độ khung hình và nhịp chân mà game đang dùng
    if(st.cu){const p=raO(nv.x-lech(),nv.z+.02);if(cu.truoc){const dx=p.x-cu.truoc.x,dy=p.y-cu.truoc.y,d=Math.hypot(dx,dy);if(d>.0008){const s=project(dx,dy);cu.facing={x:Math.abs(s.x)>.08?Math.sign(s.x):cu.facing.x,y:Math.abs(s.y)>.08?Math.sign(s.y):cu.facing.y};const chay=nv.v>2.6;cu.mode=chay?'run':'walk';cu.gait=(cu.gait+d*Math.PI*2/(chay?1.62:1.2))%(Math.PI*2);}else{cu.mode=nv.ngoi?'meditate':nv.viec?.ten==='bai'?'talk':'idle';cu.phase+=dt*2;}}cu.truoc=p;cu.x=p.x;cu.y=p.y;theoDon();}
    const me=raO(nv.x,nv.z);for(const n of npcs){const r=nhinNguoi[nv.cap];if(!st.bon&&r&&distance(n.pos,me)<r){const f=project(me.x-n.pos.x,me.y-n.pos.y);n.direction={x:Math.sign(f.x)||1,y:Math.sign(f.y)||1};if(n.pose==='walk')n.pose='idle';n.phase+=dt*2;}else updateResident(n,dt,st.phase,st.weather);}
    st.zoom+=(st.zoomDich-st.zoom)*(1-Math.exp(-5*dt));const f=chieu(nv.x,0,nv.z),cao=st.zoom>2?52:46;const d=1-Math.exp(-(st.khoaCam?40:5.5)*dt);cam.x+=(f.x-cam.x)*d;cam.y+=(f.y-cao-cam.y)*d;
  }
  // Chân trước giậm xuống khi ra đòn: bụi dồn ra hai bên, nhát thứ ba nặng nhất.
  function chamDat(n,d){const g=n.nt.guong,F=n.nt.the?.F;if(!F)return;mt.bui(n.x+g*F[0]*PX/64,n.z+.06,[.35,.4,.62][d],g*2.4,0,[3,4,7][d]);if(d===2)mt.bui(n.x+g*F[0]*PX/64,n.z+.02,.5,-g*3,0,5);if(d===2&&!giam)Object.assign(st,{rung:.16,rungK:1.2});}
  // Trúc thử kiếm: đặt trước mặt, mỗi người một cây.
  function trungTruc(d){let co=false;for(const t of st.truc){const x=t.cu?t.x+lech():t.x,dx=(x-nv.x)*t.huong;if(dx>.05&&dx<1.45&&Math.abs(t.z-nv.z)<.4){if(t.cu)cu.danh.vet.push({kind:'hit',x:dx*t.huong*64,y:0,amount:'',heavy:d===2,stamp:st.tg});co=t.trung(d,t.cu?46:-(nv.nt?.the?.xuong?.G[1]??-190)*PX)||co;}}if(co){st.dung=[.05,.065,.11][d];if(!giam)Object.assign(st,{rung:.20,rungK:[.8,1.4,2.6][d]});}}
  const giam=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,lech=()=>st.truc.length?2.75:1.45;
  function datTruc(b=!st.truc.length){st.truc=[];if(b){const h=Math.sin(nv.yaw)<0?-1:1;st.truc.push(new TrucThu(nv.x+h*1.06,nv.z-.03,h));nv.yaw=h*Math.PI/2;st.truc.push(Object.assign(new TrucThu(nv.x+h*1.06-2.75,nv.z-.01,h),{cu:true}));}return b;}
  // Khi Nhân Tướng ra đòn, hình đối chứng ra cùng đòn đúng như trận đấu đang chạy của game: hình duelCel, vệt combatEffects, thế thủ giữa hai nhát, khớp thời điểm chạm.
  function theoDon(){const d=cu.danh,v=nv.viec,h=project(Math.sin(nv.yaw),Math.cos(nv.yaw)),t=st.tg;const khoa=v&&['kiem','ne','trung'].includes(v.ten)?v.ten+(v.doan??0):null;
    if(khoa&&khoa!==d.khoa){d.mirror=h.x<0;d.rear=h.y<-.05;const g=Math.hypot(h.x,h.y);d.face={x:h.x/g,y:h.y/g};
      if(v.ten==='kiem'){const i=v.doan??0,s=duelSword[i],m=nv.clip.kiem.moc.trung[i]??0,cham=t+(m-v.t),a={id:'strike',index:i,spec:s,face:d.face,start:cham-s.contact,release:cham-s.contact+s.release,impact:cham,end:cham-s.contact+s.end};if(d.action&&d.action.end>t)d.sau=a;else d.action=a;}
      else if(v.ten==='ne'){d.action=d.sau=null;d.dash={start:t,end:t+duelDodge.duration};}else{d.action=d.dash=d.sau=null;d.hitUntil=t+.26;}}d.khoa=khoa;
    if(d.sau&&t>=d.sau.start){d.action=d.sau;d.sau=null;}
    const a=d.action;if(a&&!a.resolved&&t>=a.impact){a.resolved=true;d.vet.push({kind:'slash',x:0,y:0,face:a.face,index:a.index,range:a.spec.reach,arc:Math.cos(Math.max(...a.spec.angles.map(Math.abs))),stamp:t});}
    d.vet=d.vet.filter(e=>t-e.stamp<effectDuration(e.kind));if(a&&t>=a.end)d.action=null;if(d.dash&&t>=d.dash.end)d.dash=null;d.ban=!!(d.action&&t>=d.action.start)||!!d.dash||d.hitUntil>t;if(d.ban)d.thuDen=t+1.3;if(cu.mode==='walk'||cu.mode==='run')d.thuDen=0;}
  function veCu(p){const d=cu.danh,t=st.tg;if(d.ban)drawDuelActor(ctx,d,{polish:true,hero:d,time:t},{},t,true,t,{x:0,y:0,gait:cu.gait});
    else{const i=picture('/assets/grove/teal.webp');if(d.thuDen>t&&ready(i)){shadow(ctx,27,7,.82);ctx.save();if(d.mirror)ctx.scale(-1,1);const w=280/364*106;ctx.drawImage(i,0,0,280,364,-w/2,-106+106*6/364,w,106);ctx.restore();}
      else drawActor(ctx,st.styleCu,cu.facing,cu.mode==='walk'||cu.mode==='run'?cu.gait:cu.phase,cu.mode,{phase:st.phase,weather:st.weather,outfit:'traveler',localLight:localLightAt(p,vat,st.phase)});}
    combatEffects(ctx,{hero:{x:0,y:0,status:{}},time:t,projectiles:[]},d.vet,t,{animated:true,full:true,restrained:true});}
  // Người bằng tranh: cùng cỡ, cùng sắc trời, cùng bóng với nhân vật hiện tại của game.
  function veTranh(n){
    const dt=Math.min(.05,Math.max(0,st.tg-(n.tve??st.tg)));n.tve=st.tg;const p=chieu(n.x,0,n.z),c=n.pc??p;n.pc=p;const w=skies[st.weather].wind;
    n.nt.buoc(n,dt||1/60,{gio:.25+w*.5,vt:[(p.x-c.x)/PX,(p.y-c.y)/PX]});const z=st.zoomDich,ss=z>3?1:1.5,tiLe=PX*z*st.dpr*ss,rong=Math.ceil(600*tiLe),tam=n.nt.the?.vet.length?760:620,cao=Math.ceil(tam*tiLe),san=1-124/tam,s=SANG[st.phase],bc=phases[st.phase].shadow;
    const L=localLightAt(p,vat,st.phase),m=TROI[st.phase].map((v,i)=>v+L*[.42,.26,.08][i]);
    const u=1/(z*st.dpr*ss);ctx.imageSmoothingQuality='high';n.nt.ve(ctx,hst,{rong,cao,tiLe,chan:[.5,san],bong:Math.min(.40,bc*1.05),nghieng:Math.max(-.46,s.huong[0]*.8),bet:.30,mau:m},cv=>ctx.drawImage(cv,-rong*u*.5,-cao*u*san,rong*u,cao*u));
  }
  function veNguoi(n){
    if(n.nt)return veTranh(n);
    const h=n.h??kho[n.ma],z=Math.round(st.zoomDich*20)/20,ss=z>3?1.5:z>1.7?2:3,tiLe=64*z*st.dpr*ss,rong=Math.ceil(3.9*tiLe),cao=Math.ceil(3.3*tiLe),tx=rong*.5,ty=cao*.80;
    h.rut=n.rut;h.vo=n.wNgoi*.72;h.nghieng=[n.nga,-n.do*.055*Math.min(1,n.v/3)];const dt=Math.min(.05,Math.max(0,st.tg-(n.tve??st.tg)));n.tve=st.tg;
    h.dat(n.tron(),n.yaw,q=>q.quayDau(n.nhinY));h.so=n.soi;h.vtc=n.vtc;const w=skies[st.weather].wind;h.dongSoi(dt||1/60,[n.x,n.z],[w*(.7+.5*Math.sin(st.tg*.9)),0,.1]);n.soi=h.so;n.vtc=h.vtc;
    const kx=h.j.kiem;if(kx){const k=h.ten.kiem,W=q=>{const p=h.diem(k,q);return [p[0]+n.x,p[1],p[2]+n.z];};n.vet.them(dt,W(kx.mui),W(kx.goc),n.viec?.ten==='kiem'&&n.rut>=1&&VET[n.cap].khoang.some(k=>n.viec.t>=k[0]&&n.viec.t<=k[1]));}
    const cv=hs.ve(h,{rong,cao,tiLe,doc:DOC,tam:[tx,ty],sang:SANG[st.phase],ve:ve[n.ma],bongDat:phases[st.phase].shadow*1.45,net:st.zoom<1.7?1.75:st.zoom<2.6?1.35:1,nhin:[n.nhinY*.25,0]});
    const u=1/(z*st.dpr*ss);ctx.imageSmoothingQuality='high';ctx.drawImage(cv,-tx*u,-ty*u,rong*u,cao*u);
  }
  function veVat(v,dt,feet){const img=scenery(v.art);if(!ready(img))return;const h=v.width*img.naturalHeight/img.naturalWidth,dz=v.p.y-feet.y,che=dz>0&&dz<h*.85&&Math.abs(v.p.x-feet.x)<v.width*(v.art==='spirit-tree'?.35:.42),a=che?.38:1;v.opacity=a+(v.opacity-a)*Math.exp(-dt*14);
    ctx.save();ctx.globalAlpha=v.opacity;if(['pine','bamboo','spirit-tree'].includes(v.art)){const s=(Math.sin(st.tg*1.08+v.x)+.32*Math.sin(st.tg*2.27+v.y))*skies[st.weather].wind;ctx.transform(1,0,s*(v.art==='bamboo'?.021:.010),1,0,0);}ctx.drawImage(propImage(img,st.phase),-v.width/2,-h,v.width,h);fixtureLight(ctx,v.art,v.width,h,st.phase,st.tg);ctx.restore();}
  function veCanh(dt=1/60){
    const {rong:w,cao:h,dpr,zoom,phase,weather}=st,dx=w/2-cam.x*zoom,dy=h*.52-cam.y*zoom,toi=phase==='night'?.5:1;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#1a2f2f';ctx.fillRect(0,0,w,h);if(st.rung>0){const k=st.rungK*(st.rung/.2)**2;ctx.translate(Math.sin(st.rung*150)*k*zoom*.6,Math.cos(st.rung*190)*k*zoom);}ctx.translate(dx,dy);ctx.scale(zoom,zoom);
    drawTerrain(ctx);groundLight(ctx,phase,weather,st.tg);drawWater(ctx,st.tg,phase,weather,true,false);wildlife(ctx,phase,weather,st.tg);drawBridge(ctx,phase);mt.veDat(ctx,toi);
    const feet=chieu(nv.x,0,nv.z),thay=p=>p.x*zoom+dx>-320&&p.x*zoom+dx<w+320&&p.y*zoom+dy>-100&&p.y*zoom+dy<h+345;
    for(const v of vat){if(!thay(v.p))continue;const img=scenery(v.art);if(ready(img)&&!['steps','garden'].includes(v.art)){ctx.save();ctx.translate(v.p.x,v.p.y);const hh=v.width*img.naturalHeight/img.naturalWidth;if(v.r&&v.width>150)pool(ctx,0,3,v.width*.37,v.width*.09,'#393728',.24);if(v.art==='spirit-tree')pool(ctx,0,-7,86,21,'#b7dcad',phase==='night'?.22:.10);shadow(ctx,v.width*.43,Math.min(21,v.width*.10),.53);castShadow(ctx,img,v.width,phase,weather);fixtureLight(ctx,v.art,v.width,hh,phase,st.tg,true);if(v.art==='pine')canopyLight(ctx,0,0,v.width,phase,weather,st.tg+v.y);ctx.restore();}}
    const L=[...vat.map(v=>({p:v.p,f:()=>veVat(v,dt,feet)})),...npcs.map(n=>{const p=project(n.pos.x,n.pos.y);return {p,f:()=>drawActor(ctx,n.style,n.direction,n.phase,n.pose,{phase,weather,localLight:localLightAt(p,vat,phase)})};}),...mt.chim.map(b=>({p:chieu(b.x,0,b.z),f:()=>{const p=chieu(b.x,0,b.z);ctx.translate(-p.x,-p.y);mt.veChim(ctx,b,toi);}})),
      ...ds().map(n=>{const p=chieu(n.x,0,n.z);return {p,f:()=>{pool(ctx,2,1,20,8,'#121e25',.42);veNguoi(n);ctx.translate(-p.x,-p.y);if(!n.nt)n.vet.ve(ctx,n.cap,phase==='night'?.8:1);}};})];
    for(const t of st.truc)if(!t.cu||(st.cu&&!st.bon)){const p=chieu(t.x,0,t.z);L.push({p,f:()=>{pool(ctx,3,1,9,3.4,'#121e25',.42);t.ve(ctx,propImage(anhTruc,phase),toi);}});}
    if(st.cu){const p=project(cu.x,cu.y);L.push({p,f:()=>veCu(p)});}
    L.sort((a,b)=>a.p.y-b.p.y);for(const q of L)if(thay(q.p)){ctx.save();ctx.translate(q.p.x,q.p.y);q.f();ctx.restore();}
    mt.veTren(ctx,toi);fireflies(ctx,phase,weather,st.tg);
    if(duong.length){const g=duong.at(-1),p=project(g.x,g.y);ctx.strokeStyle='#c2371f';ctx.globalAlpha=.7;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(p.x,p.y,10,5.3,0,0,6.3);ctx.stroke();ctx.globalAlpha=1;}
    ctx.setTransform(dpr,0,0,dpr,0,0);drawAir(ctx,w,h,phase,weather,st.tg,{reduced:false,light:false});
    if(o.nhan!==false&&(st.cu||st.bon)){ctx.font='600 13px "Be Vietnam Pro",system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#10201ecc';const t=(s,p,y)=>{const X=p.x*zoom+dx,Y=p.y*zoom+dy+y;ctx.strokeText(s,X,Y);ctx.fillStyle='#f4ead0';ctx.fillText(s,X,Y);};if(st.cu&&!st.bon){t('Hiện tại',project(cu.x,cu.y),26);t('Nhân Tướng',feet,26);}if(st.bon)for(const n of bon)t({pham:'Phàm Nhân',khi:'Luyện Khí',truc:'Trúc Cơ',dan:'Kim Đan'}[n.cap],chieu(n.x,0,n.z),26);}
  }
  // Chân dung: cùng tư thế, cùng ánh sáng, nhìn gần từ góc ba phần tư.
  let hs2;function chanDung(cv,yaw=.42){hs2??=new HoaSi();const f=ve[nv.ma].f;tMat2[f]??=hs2.tex(anh[f]);const h=kho[nv.ma],y=h.yaw;h.dat(nv.tron(),yaw,q=>q.quayDau(nv.nhinY*.6));const p=h.diem(h.ten.head,h.khop[h.ten.head]),w=cv.width,H=cv.height,s=H*1.55,d=.10;const im=hs2.ve(h,{rong:w,cao:H,tiLe:s,doc:d,tam:[w*.5-p[0]*s,H*.60+(p[1]*Math.cos(d)-p[2]*Math.sin(d))*s],sang:SANG[st.phase],ve:{...ve[nv.ma],mat:tMat2[f]},nhin:[nv.nhinY*.4,0]});const c=cv.getContext('2d');c.clearRect(0,0,w,H);c.drawImage(im,0,0);h.ma(y);}
  function toiDiem(cx,cy,chay=false){const x=(cx-(st.rong/2-cam.x*st.zoom))/st.zoom,y=(cy-(st.cao*.52-cam.y*st.zoom))/st.zoom;duong=route(raO(nv.x,nv.z),unproject(x,y));duong.chay=chay;}
  // Chạm vào thế giới: gần người thì thi lễ, gần cây đá thì đặt tay lên, còn lại là bái trời đất.
  function tuongTac(){const p=raO(nv.x,nv.z);if(st.bon){for(const n of bon)n.lam('bai');return 'bai';}let ten='bai',t=null,g=1.7;for(const n of npcs){const d=distance(n.pos,p);if(d<g){g=d;t=n.pos;}}if(!t){g=1.6;for(const v of vat)if(['pine','spirit-tree','rock','shrine','board'].includes(v.art)){const d=distance(v,p)-(v.r||0);if(d<Math.min(g,.75)){g=d;t=v;ten='cham';}}}
    if(t){const m=raMet(t);nv.yaw=Math.atan2(m.x-nv.x,m.z-nv.z);}nv.lam(ten);return ten;}
  const moi=(f)=>{for(const n of ds())f(n);};
  return {st,buoc,ve:veCanh,co,doiCap,datBon,chanDung,toiDiem,tuongTac,datTruc,mt,get nv(){return nv;},get bon(){return bon;},kho,nap,kiem:()=>moi(n=>n.kiem()),ne:(x,z)=>moi(n=>x||z?n.ne(x,z):n.ne()),ngoi:()=>moi(n=>n.tinhToa()),trung:()=>moi(n=>n.trung()),bai:()=>moi(n=>n.lam('bai')),cat(){const f=chieu(nv.x,0,nv.z);cam={x:f.x,y:f.y-46};}};
}
