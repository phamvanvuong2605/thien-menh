// Hình thế Kính Đầm. Gốc tọa độ là chân trụ của Cô Ảnh, x sang phải, z về phía người xem. 100 đơn vị bằng một thân người.
export const shoreZ=x=>590+34*Math.sin(x/190+.6)+18*Math.sin(x/77);
export const inWater=(x,z)=>z<shoreZ(x);
export const BOUNDS={cx:0,cz:110,rx:960,rz:740};
export const SPOTS=Object.freeze({
  fire:{x:60,z:735,r:78},
  stone:{x:-190,z:722,r:92},
  tinh:{x:-560,z:430,r:96},
  dap:{x:560,z:420,r:96}
});
export const SOLIDS=Object.freeze([
  {x:60,z:772,r:26},{x:-205,z:690,r:34},{x:-742,z:408,r:46},{x:668,z:404,r:30},{x:0,z:0,r:20},{x:300,z:742,r:54},{x:-420,z:736,r:44}
]);
export const VILLAGE_LAMPS=12;
export function confine(p){
  const b=BOUNDS,dx=(p.x-b.cx)/b.rx,dz=(p.z-b.cz)/b.rz,d=Math.hypot(dx,dz);
  if(d>1){p.x=b.cx+dx/d*b.rx;p.z=b.cz+dz/d*b.rz;}
  for(const s of SOLIDS){
    const ax=p.x-s.x,az=p.z-s.z,l=Math.hypot(ax,az),min=s.r+14;
    if(l<min){const k=l>1e-6?min/l:0;p.x=s.x+(l>1e-6?ax*k:min);p.z=s.z+(l>1e-6?az*k:0);}
  }
}
