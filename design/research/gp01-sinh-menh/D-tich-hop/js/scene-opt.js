// GP01 · D — Bộ vẽ cảnh Vách Thợ có ba mức chất lượng, để xử lý nút thắt Luồng C đã đo (cảnh nền, không phải nhân vật).
// KHÔNG sửa gr02: mọi hàm vẽ được IMPORT từ scene.js / rig.js; thứ tự vẽ chép từ vachtho.js (S.render). Trạng thái động
// (dây, giọt nước, chim, Lạc Nhi, bụi) dùng CHUNG đối tượng V của createVachTho(), nên ba mức cùng một thế giới.
//   cao  = gọi thẳng V.render (gốc gr02, mọi thứ vẽ lại mỗi khung, cột nắng lọc blur(14px) mỗi khung)
//   vua  = lớp tĩnh (xa, sân, tiền cảnh) vẽ sẵn vào canvas cỡ màn hình; cột nắng lọc blur MỘT lần khi đổi giờ hoặc cỡ khung,
//          mỗi khung chỉ dán lại với độ "thở" như gốc. Mục tiêu: nhìn như gốc (đo bằng sceneDiff).
//   thap = như vua, thêm: lớp khí quyển (sương gần + bụi) vẽ vào canvas riêng và chỉ cập nhật 30 lần/s.
//   Đã thử và BỎ: vẽ cột nắng và khí quyển ở ½ độ phân giải. Trên Canvas 2D raster bằng CPU, bước phóng to khi dán đắt hơn phần tiết kiệm
//   (cột nắng 1,06 → 2,55 ms; bụi + sương 1,06 → 2,44 ms mỗi khung, 1366×768). Giữ hàm scaled() để đo lại trên GPU thật (HALF_RES).
import {frameCamera,applyLayer,lightAt,drawFog,drawShaft,drawDust,drawDrips,drawGrass,drawScaffold,drawStone,drawLayers,PLACES} from '../../../gr02-vertical-slice/labs/shared/scene.js';
import {poseLacNhi,drawLacNhi,stepBirds,drawBirds} from '../../../gr02-vertical-slice/labs/shared/rig.js';

export const QUALITY={
  cao:{name:'Cao · gốc gr02, vẽ lại mọi thứ mỗi khung'},
  vua:{name:'Cân bằng · lớp tĩnh và cột nắng vẽ sẵn'},
  thap:{name:'Thấp · thêm bụi và sương gần cập nhật 30 lần/s'}
};
export const HALF_RES=false; // xem ghi chú ở đầu tệp
const mk=()=>document.createElement('canvas');
const fit=(c,w,h)=>{if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return c;};
export function createSceneRenderer(V){
  const C={far:mk(),near:mk(),front:mk(),shaft:mk(),atm:mk(),vig:mk()},key={static:'',shaft:'',atm:-1,vig:''};let frame=0;
  const sc=V.scene;
  function statics(cam,w,h){const k=[w,h,cam.cx,cam.cy,cam.zoom].join('|');if(k===key.static)return;key.static=k;
    for(const c of [C.far,C.near,C.front])fit(c,w,h).getContext('2d').clearRect(0,0,w,h);
    let tgt=C.far;for(const l of sc.layers){if(l.front)continue;if(l.id==='L3_santho')tgt=C.near;const x=tgt.getContext('2d');
      applyLayer(x,cam,l.p,w,h);x.drawImage(l.canvas,0,0,l.canvas.width*l.scale,l.canvas.height*l.scale);x.setTransform(1,0,0,1,0,0);}
    const f=C.front.getContext('2d');drawLayers(f,sc,cam,w,h,{front:true});f.setTransform(1,0,0,1,0,0);}
  // Cột nắng: vẽ (có blur) vào canvas trong suốt với now=0 → độ "thở" = 1; khi dán dùng 'screen' + globalAlpha như gốc.
  // Proxy thu nhỏ: mọi setTransform của hàm vẽ gốc nhân thêm s (vẽ ở ½ độ phân giải mà không sửa hàm gốc); blur đổi theo tỷ lệ.
  function scaled(x,s){const orig=x.setTransform.bind(x);return new Proxy(x,{get:(t,p)=>{if(p==='setTransform')return (a,b,c,d,e,f)=>orig(a*s,b*s,c*s,d*s,e*s,f*s);const v=t[p];return typeof v==='function'?v.bind(t):v;},
    set:(t,p,v)=>{if(p==='filter'&&s!==1&&typeof v==='string')v=v.replace(/blur\(([\d.]+)px\)/,(m,n)=>`blur(${n*s}px)`);t[p]=v;return true;}});}
  // Cột nắng: vẽ (có blur) vào canvas trong suốt với now=0 → độ "thở" = 1; khi dán dùng 'screen' + globalAlpha như gốc.
  function shaft(cam,w,h,L,minute,half){const s=half?.5:1,W=Math.ceil(w*s),H=Math.ceil(h*s),k=[W,H,cam.cx,cam.cy,cam.zoom,minute].join('|');
    if(k!==key.shaft){key.shaft=k;const x=fit(C.shaft,W,H).getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);drawShaft(scaled(x,s),cam,w,h,L,0);x.setTransform(1,0,0,1,0,0);}
    return C.shaft;}
  function atmosphere(cam,w,h,L,t,dt,half){const s=half?.5:1,W=Math.ceil(w*s),H=Math.ceil(h*s);const x=fit(C.atm,W,H).getContext('2d');
    if(key.atm===frame-1&&frame%2===1)return C.atm; // 30 lần/s: giữ khung trước
    key.atm=frame;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
    const P=scaled(x,s);
    drawDust(P,cam,w,h,L,V.dust,t,V.dustBoost||0);
    drawFog(P,sc,cam,w,h,t,{alpha:L.fogAlpha*.45,band:1300,p:1.1,speed:9,scale:1.4,layer:1});x.setTransform(1,0,0,1,0,0);return C.atm;}
  // Đo từng phần (bật bằng api.profile=true): flush bằng getImageData 1 điểm để thời gian raster rơi đúng phần.
  const api={render,caches:C,profile:false,parts:{}};
  let tp=0;const mark=(ctx,name)=>{if(!api.profile)return;ctx.getImageData(0,0,1,1);const n=performance.now();api.parts[name]=(api.parts[name]||0)+(n-tp);tp=n;};
  // drawGrade của scene.js, nhưng gradient vignette vẽ sẵn một lần cho mỗi cỡ khung (cùng công thức, chép từ scene.js).
  function grade(ctx,w,h,L){ctx.setTransform(1,0,0,1,0,0);
    if(L.grade){ctx.globalCompositeOperation='soft-light';ctx.fillStyle=L.grade;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over';}
    const k=w+'|'+h;if(k!==key.vig){key.vig=k;const x=fit(C.vig,w,h).getContext('2d');x.clearRect(0,0,w,h);
      const v=x.createRadialGradient(w/2,h*.55,Math.min(w,h)*.35,w/2,h*.55,Math.max(w,h)*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(5,8,10,.55)');x.fillStyle=v;x.fillRect(0,0,w,h);}
    ctx.drawImage(C.vig,0,0);}
  function render(ctx,w,h,t,dt,o={},q='vua'){
    if(q==='cao')return V.render(ctx,w,h,t,dt,o);
    frame++;if(api.profile){ctx.getImageData(0,0,1,1);tp=performance.now();}const S=V,min=o.minute??840,L=lightAt(min),cam=frameCamera(w,h,{focusX:o.focusX??1060,mode:o.mode||'auto'}),half=q==='thap'&&HALF_RES,slow=q==='thap';
    statics(cam,w,h);ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
    mark(ctx,'chuẩn bị + lớp tĩnh vẽ sẵn');ctx.drawImage(C.far,0,0);
    drawFog(ctx,sc,cam,w,h,t,{alpha:L.fogAlpha,band:1220,p:.5,speed:5,scale:2.2,layer:0});ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(C.near,0,0);mark(ctx,'lớp xa + sương đáy + sân');
    drawScaffold(ctx,cam,w,h,S.rope,t,dt,L.wind,S.ttKick);S.ttKick=Math.max(0,S.ttKick-dt*4);
    applyLayer(ctx,cam,1,w,h);
    for(const [id,s] of Object.entries(PLACES.stones)){const fx=S.stoneFx[id]||{};drawStone(ctx,s,{hi:fx.hi||0,warm:(fx.warm||0)+(id==='VT1'?.08+.06*Math.sin(t*.4):0),crack:S.cracks.has(id),seed:id.length*13+id.charCodeAt(2)});}
    drawDrips(ctx,cam,w,h,S.drips,t,S.hooks.drip);mark(ctx,'giàn, đá, giọt nước');
    applyLayer(ctx,cam,1,w,h);
    ctx.fillStyle='#262f31';ctx.beginPath();ctx.moveTo(650,1262);ctx.quadraticCurveTo(655,1215,700,1218);ctx.quadraticCurveTo(735,1222,738,1262);ctx.fill();
    ctx.fillStyle='rgba(217,212,199,.12)';ctx.fillRect(660,1219,70,2);
    if(o.ttDraw)o.ttDraw(ctx,L);mark(ctx,'nhân vật');
    const N=poseLacNhi(S.ln,t,dt,{wind:L.wind-.3,events:S.lnEvents||[]});S.lnEvents=[];drawLacNhi(ctx,S.ln,N);
    drawGrass(ctx,cam,w,h,S.grass,t,L.wind);mark(ctx,'Lạc Nhi, cỏ');
    // cột nắng vẽ sẵn
    const sh=shaft(cam,w,h,L,min,half),breath=1+.06*Math.sin(t*.31)+.03*Math.sin(t*1.13);
    ctx.setTransform(1,0,0,1,0,0);ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=Math.min(1,breath);ctx.drawImage(sh,0,0,w,h);ctx.restore();mark(ctx,'cột nắng');
    if(slow){S.dustBoost=Math.max(0,(S.dustBoost||0)-dt*.8);applyLayer(ctx,cam,1,w,h);stepBirds(S.birds,dt,S.attract,S.hooks.bird);drawBirds(ctx,S.birds);
      const a=atmosphere(cam,w,h,L,t,dt,half);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(a,0,0,w,h);}
    else{drawDust(ctx,cam,w,h,L,S.dust,t,S.dustBoost||0);S.dustBoost=Math.max(0,(S.dustBoost||0)-dt*.8);
      applyLayer(ctx,cam,1,w,h);stepBirds(S.birds,dt,S.attract,S.hooks.bird);drawBirds(ctx,S.birds);
      drawFog(ctx,sc,cam,w,h,t,{alpha:L.fogAlpha*.45,band:1300,p:1.1,speed:9,scale:1.4,layer:1});}
    mark(ctx,'bụi, chim, sương gần');ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(C.front,0,0);mark(ctx,'tiền cảnh');
    grade(ctx,w,h,L);mark(ctx,'chỉnh màu, vignette');S.cam=cam;S.L=L;S.vw=w;S.vh=h;return {cam,L};}
  return api;
}
