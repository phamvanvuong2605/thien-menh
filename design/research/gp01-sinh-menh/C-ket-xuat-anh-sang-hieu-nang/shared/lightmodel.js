// GP01 · Luồng C — Mô hình ánh sáng cho nhân vật trong cảnh Vách Thợ. KHÔNG phụ thuộc DOM (chạy được trong Node).
// Đọc thẳng cột sáng của cảnh hiện có (lightAt trong gr02 scene.js, chỉ import, không sửa) để nhân vật và cảnh
// dùng CÙNG một nguồn sáng. Lỗi cũ: Lab 07 luôn vẽ bóng đổ cùng độ đậm, kể cả khi Thạch Tam đứng ngoài cột nắng.
import {lightAt} from '../../../gr02-vertical-slice/labs/shared/scene.js';

const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const GROUND=1262, SHAFT_TOP=-40;
const mixRGB=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
export const rgb=(c,a=1)=>`rgba(${c.map(v=>Math.round(v)).join(',')},${a})`;

// Màu nền của hố sụt (từ PAL của scene.js: đá, rêu, sương) — ánh sáng bầu trời xanh xám tán xạ.
const AMB_DAY=[120,138,140], AMB_GOLD=[132,120,112], AMB_DUSK=[88,98,112];
const SUN_DAY=[238,234,214], SUN_GOLD=[236,176,104], SUN_DUSK=[214,132,86];
const STONE_BOUNCE=[217,205,181]; // mặt đá khai mới (sáng, ấm) bên phải nhân vật

// Một điều kiện sáng tại phút trong ngày, cho một nhân vật đứng ở x (toạ độ thế giới).
// Trả về mọi tham số mà các bộ vẽ (Canvas 2D hoặc WebGL) cần, để hai đường vẽ cho cùng kết quả.
export function lightFor(minute,{x=1372,depth=0,override=null}={}){
  const L=lightAt(minute), t=L.t;
  // hướng tia nắng = trục cột sáng (từ đỉnh xuống sân). Hướng TỚI nguồn sáng là ngược lại.
  const dx=L.shaftX1-L.shaftX0, dy=GROUND+20-SHAFT_TOP, len=Math.hypot(dx,dy);
  const toLight={x:-dx/len,y:-dy/len};
  const elevDeg=Math.atan2(dy,dx)*180/Math.PI;           // so với phương ngang
  // vị trí cột sáng tại độ cao của nhân vật (ngang hông, ~80 đơn vị trên sân)
  const shaftAt=y=>lerp(L.shaftX0,L.shaftX1,(y-SHAFT_TOP)/(GROUND+20-SHAFT_TOP));
  const half=L.shaftW*.7, pen=L.shaftW*.35;               // nửa bề rộng lõi + vùng bán dạ (blur 14px của cảnh)
  const dist=Math.abs(x-shaftAt(GROUND-80));
  let sun=1-ss(half-pen*.5,half+pen,dist);
  const warm=ss(.55,1,t), dusk=ss(.85,1,t);
  let sunColor=mixRGB(mixRGB(SUN_DAY,SUN_GOLD,warm),SUN_DUSK,dusk);
  let amb=mixRGB(mixRGB(AMB_DAY,AMB_GOLD,warm*.7),AMB_DUSK,dusk);
  const ambK=lerp(.92,.74,t);                               // bầu trời tối dần
  // mặt đá bên phải nhận nắng khi cột sáng quét qua nó → ánh dội ấm lên nhân vật mạnh hơn
  const stoneLit=1-ss(half-pen*.5,half+pen,Math.abs(1500-shaftAt(GROUND-80)));
  const bounceK=.18+.32*stoneLit;
  const o={minute,t,toLight,elevDeg,sun,sunColor,amb,ambK,bounce:STONE_BOUNCE,bounceK,bounceDir:{x:1,y:.15},
    // bóng: AO luôn có; bóng đổ chỉ đậm khi đứng trong nắng. Độ dài = 1/tan(độ cao).
    contactK:lerp(.55,.8,sun), castK:.06+.34*sun, castLen:Math.min(3.2,1/Math.tan(elevDeg*Math.PI/180)), castDir:Math.sign(dx)||1,
    castSoft:lerp(6,2.2,sun),
    rimK:.1+.4*sun, fog:{color:[217,212,199],k:clamp(depth*L.fogAlpha*1.4)}, grade:L.grade,
    // độ phơi sáng tổng của nhân vật (đã nhân cả hai nguồn) — để so với nền khi kiểm tra nheo mắt
    exposure:ambK*.78+sun*.42};
  if(override)Object.assign(o,override);
  return o;
}

// Các điều kiện chuẩn để so sánh cùng một nhân vật. Chọn theo cột sáng thật của cảnh: Thạch Tam (x=1372) ở trong
// bóng vách trước ~16:20, vào nắng khoảng 16:40–17:40, rồi lại ra bóng khi nắng tắt.
export const CONDITIONS=[
  {id:'14h',  minute:840,  name:'14:00 · bóng vách, sáng trời'},
  {id:'15h',  minute:900,  name:'15:00 · bóng vách'},
  {id:'16h30',minute:990,  name:'16:30 · mép cột nắng'},
  {id:'17h',  minute:1025, name:'17:05 · giữa cột nắng'},
  {id:'17h45',minute:1065, name:'17:45 · nắng chiều vàng'},
  {id:'18h30',minute:1110, name:'18:30 · chạng vạng'}
];

// Màu nhân vật đã chiếu sáng (để kiểm tra trong Node và để bộ vẽ WebGL/Canvas dùng chung công thức).
// albedo: [r,g,b] 0..255; n: pháp tuyến 2D trong mặt phẳng màn hình (x phải, y xuống) + nz hướng ra người xem.
export function shadeTexel(albedo,n,lt,{form=1}={}){
  const nz=Math.sqrt(Math.max(0,1-n.x*n.x-n.y*n.y));
  const lz=.55, ll=Math.hypot(lt.toLight.x,lt.toLight.y,lz), lx=lt.toLight.x/ll, ly=lt.toLight.y/ll, lzz=lz/ll;
  const ndl=Math.max(0,n.x*lx+n.y*ly+nz*lzz);
  const ndb=Math.max(0,n.x*lt.bounceDir.x+n.y*lt.bounceDir.y);
  const sky=.6+.4*Math.max(0,-n.y); // mặt hướng lên nhận nhiều trời hơn
  return albedo.map((a,i)=>{const amb=lt.amb[i]/255*lt.ambK*lerp(1,sky,form),sun=lt.sunColor[i]/255*lt.sun*ndl*1.05,b=lt.bounce[i]/255*lt.bounceK*ndb*.6;
    return clamp(a*(amb+sun+b),0,255);});
}
