// GP01 · Luồng C — Đường vẽ Canvas 2D: lớp bitmap gắn xương, "render target" riêng cho nhân vật,
// chiếu sáng trên ảnh ghép, bóng tiếp xúc và bóng đổ dùng lại bóng dáng (không vẽ lại nhân vật lần hai).
import {ORDER} from './bones.js';
import {rgb,GROUND} from './lightmodel.js';
import {draw3} from '../../../gr02-vertical-slice/labs/shared/tt3.js';

const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c;};

// Vẽ nhân vật bằng lớp bitmap. src: 'sep' (mỗi lớp một canvas) | {atlas} (một ảnh + toạ độ).
export function drawBitmapChar(x,parts,X,{variant='bakedRest',atlas=null}={}){
  for(const id of ORDER){const xf=X[id],P=parts[id];if(!xf||xf.hidden||!P)continue;
    x.save();x.translate(xf.x,xf.y);x.rotate(xf.a);x.scale(1/P.scale,1/P.scale);
    if(atlas){const r=atlas.rects[id+':'+variant];x.drawImage(atlas.canvas,r.x,r.y,r.w,r.h,-P.pivot.x,-P.pivot.y,r.w,r.h);}
    else x.drawImage(P.canvas[variant],-P.pivot.x,-P.pivot.y);
    x.restore();}
}

// Vùng bao thế giới của nhân vật (đủ chứa búa khi giơ cao, chân, mạt đá gần).
export function charBounds(S){return {x:S.hip.x-120,y:GROUND-250,w:240,h:262};}

// Bộ "render target" cho một nhân vật. Tái dùng canvas giữa các khung (không cấp phát mỗi khung).
export class CharRT{
  constructor(){this.rt=mk(1,1);this.mask=mk(1,1);this.lightC=mk(1,1);this.low=mk(1,1);this.k=1;}
  ensure(w,h){for(const c of [this.rt,this.mask,this.lightC])if(c.width!==w||c.height!==h){c.width=w;c.height=h;}}
  // Vẽ nhân vật vào RT ở độ phân giải màn hình (k = điểm ảnh màn hình / đơn vị thế giới).
  render(drawFn,S,k){const b=charBounds(S);this.b=b;this.k=k;const w=Math.ceil(b.w*k),h=Math.ceil(b.h*k);this.ensure(w,h);
    const x=this.rt.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.filter='none';x.clearRect(0,0,w,h);
    x.setTransform(k,0,0,k,-b.x*k,-b.y*k);drawFn(x);x.setTransform(1,0,0,1,0,0);
    const m=this.mask.getContext('2d');m.globalCompositeOperation='copy';m.drawImage(this.rt,0,0);m.globalCompositeOperation='source-in';m.fillStyle='#000';m.fillRect(0,0,w,h);m.globalCompositeOperation='source-over';
    this.lit=false;return this;}
  // Chiếu sáng ảnh ghép theo lightFor(): nhân màu môi trường, thêm ánh nắng theo hướng, viền sáng (rim), ánh dội, sương.
  // opts: {key,rim,bounce,fog} bật/tắt từng thành phần để đối chứng.
  light(lt,{key=true,rim=true,bounce=true,fog=true}={}){
    const w=this.rt.width,h=this.rt.height,x=this.rt.getContext('2d'),k=this.k;
    // 1) môi trường: nhân (multiply) — ánh sáng trời tán xạ + một phần nắng phủ đều
    const env=lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+(key?lt.sunColor[i]*lt.sun*.28:0)));
    // Lót màu nâu trung bình dưới mép trong suốt trước khi nhân: nếu không, mép bán trong suốt nhận màu môi trường
    // thay vì màu nhân vật → viền sáng giả quanh bóng dáng (đã thấy ở lần thử đầu, ghi trong README).
    x.globalCompositeOperation='destination-over';x.fillStyle='rgb(92,72,56)';x.fillRect(0,0,w,h);
    x.globalCompositeOperation='multiply';x.fillStyle=rgb(env);x.fillRect(0,0,w,h);
    x.globalCompositeOperation='destination-in';x.drawImage(this.mask,0,0);
    // 2) lớp ánh sáng cộng (screen), cắt theo bóng dáng
    const L=this.lightC.getContext('2d');L.globalCompositeOperation='source-over';L.clearRect(0,0,w,h);
    if(key&&lt.sun>.01){const cx=w/2,cy=h*.55,R=Math.max(w,h)*.5,g=L.createLinearGradient(cx+lt.toLight.x*R,cy+lt.toLight.y*R,cx,cy);
      g.addColorStop(0,rgb(lt.sunColor,.42*lt.sun));g.addColorStop(1,rgb(lt.sunColor,0));L.fillStyle=g;L.fillRect(0,0,w,h);}
    if(bounce&&lt.bounceK>0){const g=L.createLinearGradient(w,0,w*.5,0);g.addColorStop(0,rgb(lt.bounce,lt.bounceK*.55));g.addColorStop(1,rgb(lt.bounce,0));L.fillStyle=g;L.fillRect(0,0,w,h);}
    L.globalCompositeOperation='destination-in';L.drawImage(this.mask,0,0);
    if(rim&&lt.rimK>.02){ // viền: điểm thuộc bóng dáng mà dịch về phía nguồn sáng thì ra ngoài
      const o=Math.max(1,1.1*k),R=this.low;if(R.width!==w||R.height!==h){R.width=w;R.height=h;}
      const r=R.getContext('2d');r.globalCompositeOperation='copy';r.drawImage(this.mask,0,0);r.globalCompositeOperation='source-in';r.fillStyle=rgb(lt.sunColor,1);r.fillRect(0,0,w,h);
      r.globalCompositeOperation='destination-out';r.drawImage(this.mask,-lt.toLight.x*o,-lt.toLight.y*o);r.globalCompositeOperation='source-over';
      L.globalCompositeOperation='lighter';L.globalAlpha=lt.rimK;L.drawImage(R,0,0);L.globalAlpha=1;}
    L.globalCompositeOperation='source-over';
    x.globalCompositeOperation='screen';x.drawImage(this.lightC,0,0);
    // 3) sương theo chiều sâu
    if(fog&&lt.fog.k>0){x.globalCompositeOperation='source-atop';x.fillStyle=rgb(lt.fog.color,lt.fog.k);x.fillRect(0,0,w,h);}
    x.globalCompositeOperation='source-over';this.lit=true;return this;}
  // Đặt RT lên cảnh (ctx đang ở toạ độ thế giới).
  draw(ctx){const b=this.b;ctx.drawImage(this.rt,b.x,b.y,b.w,b.h);}
  // Bóng đổ dùng lại bóng dáng của RT: ép dẹt + xiên theo hướng nắng. mode: 'rt' (lọc blur) | 'rtLow' (thu nhỏ ¼ = blur rẻ)
  cast(ctx,lt,{mode='rtLow'}={}){if(lt.castK<.01)return;const b=this.b,k=this.k;let src=this.mask,sw=src.width,sh=src.height;
    if(mode==='rtLow'){const q=Math.max(2,Math.round(lt.castSoft*k/1.5)),lw=Math.max(1,Math.ceil(sw/q)),lh=Math.max(1,Math.ceil(sh/q));const c=this.low;if(c.width!==lw||c.height!==lh){c.width=lw;c.height=lh;}
      const x=c.getContext('2d');x.globalCompositeOperation='copy';x.imageSmoothingQuality='low';x.drawImage(src,0,0,lw,lh);src=c;sw=lw;sh=lh;}
    // Điểm ở độ cao hgt trên sân → (x + dir·shear·hgt, GROUND + sq·hgt): bóng đổ về phía người xem như castShadow của V3.
    const sq=.26,sh2=Math.min(2.4,lt.castLen)*.35*lt.castDir,gy=GROUND-b.y;
    ctx.save();ctx.globalAlpha=lt.castK;ctx.imageSmoothingEnabled=true;
    if(mode==='rt')ctx.filter=`blur(${(lt.castSoft*k).toFixed(1)}px)`;
    ctx.transform(1,0,-sh2,-sq,b.x+sh2*gy,GROUND+sq*gy);ctx.drawImage(src,0,0,sw,sh,0,0,b.w,b.h);ctx.restore();}
}

// Bóng tiếp xúc (AO) theo từng bàn chân. Đậm và gọn hơn khi đứng trong nắng; rộng và mềm hơn trong bóng vách.
export function contactAO(x,S,lt){x.save();
  for(const F of [S.fFo,S.bFo]){const cx=(F.heel.x+F.toe.x)/2,lift=GROUND-Math.min(F.heel.y,F.toe.y),kk=Math.max(.15,1-lift/10);const rw=14+6*(1-lt.sun);
    const g=x.createRadialGradient(cx,GROUND+1,1,cx,GROUND+1,rw);g.addColorStop(0,`rgba(6,7,6,${.62*kk*lt.contactK})`);g.addColorStop(1,'rgba(6,7,6,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,GROUND+1,rw,3.2+1.2*(1-lt.sun),0,0,7);x.fill();}
  const mid=(S.fF.x+S.bF.x)/2,R=44+14*(1-lt.sun),g=x.createRadialGradient(mid,GROUND+2,4,mid,GROUND+2,R);g.addColorStop(0,`rgba(6,7,6,${.3*lt.contactK})`);g.addColorStop(1,'rgba(6,7,6,0)');x.fillStyle=g;x.beginPath();x.ellipse(mid,GROUND+2,R,6.5,0,0,7);x.fill();x.restore();}
// Bóng elip đơn giản (đối chứng rẻ nhất).
export function blobShadow(x,S,lt){const cx=S.hip.x+lt.castDir*lt.castLen*14,g=x.createRadialGradient(cx,GROUND+2,2,cx,GROUND+2,60);g.addColorStop(0,`rgba(6,7,6,${.45*Math.max(.35,lt.castK*1.6)})`);g.addColorStop(1,'rgba(6,7,6,0)');
  x.save();x.fillStyle=g;x.beginPath();x.ellipse(cx,GROUND+2,60+lt.castLen*10,8,0,0,7);x.fill();x.restore();}

// Nhân vật proxy vector V3 (draw3) — để so với lớp bitmap.
export const drawVector=(R,S)=>x=>draw3(x,R,S);
