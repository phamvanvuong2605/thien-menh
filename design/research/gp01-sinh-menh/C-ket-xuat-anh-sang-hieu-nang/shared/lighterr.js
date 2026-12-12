// GP01 · Luồng C — Sai hướng sáng khi ánh sáng được VẼ SẴN trên lớp xoay theo xương. Không phụ thuộc DOM.
// Lớp xoay góc a thì hướng sáng vẽ sẵn cũng xoay theo. Sai lệch so với nguồn sáng thật của cảnh:
//   bakedX    (vẽ khi lớp duỗi theo trục x, như PRODUCTION_PACK)  → |a − 0| cộng lệch hướng nắng
//   bakedRest (vẽ đúng ở tư thế nghỉ của model sheet)               → |a − aNghỉ|
//   normal    (normal map, sáng tính lúc chạy)                     → 0 theo cấu tạo
import {Life,solve} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {boneXforms,angDiff,ORDER} from './bones.js';
import {lightFor} from './lightmodel.js';
const L35=Math.atan2(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180)); // hướng tới nguồn sáng khi vẽ (trên-trái 35°)
// Bộ phận có hướng sáng nhìn thấy được (bỏ bàn chân, đai, đục: nhỏ hoặc gần như không xoay).
export const LIMBS=['thigh_f','shin_f','upperArm_f','foreArm_f','spine1','spine2','thigh_n','shin_n','neck','head','upperArm_n','foreArm_n','hand_n','hammer'];
export function lightError({build='A',seconds=240,minute=1025,mode='life'}={}){
  const L=new Life({build});if(mode==='loop'){L.v.fatigue=0;L.setState('chuanBi','vòng gõ');}
  const lt=lightFor(minute),real=Math.atan2(lt.toLight.y,lt.toLight.x);let rest=null;const acc={};
  for(let i=0;i<seconds*60;i++){
    if(mode==='loop'&&!['go','langNghe','chuanBi'].includes(L.state))L.setState('chuanBi','vòng gõ');
    const p=L.update(1/60,{sun:.4}),X=boneXforms(solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos}));
    if(i===5)rest=Object.fromEntries(ORDER.map(k=>[k,X[k].a]));if(!rest)continue;
    for(const k of LIMBS){const a=X[k].a,o=acc[k]=acc[k]||{n:0,bakedX:[0,0,0],bakedRest:[0,0,0],rotMax:0};o.n++;o.rotMax=Math.max(o.rotMax,angDiff(a,rest[k]));
      const e={bakedX:angDiff(L35+a,real),bakedRest:angDiff(L35+a-rest[k],real)};
      for(const m of ['bakedX','bakedRest']){const d=e[m]*180/Math.PI;o[m][0]+=d;if(d>45)o[m][1]++;if(d>90)o[m][2]++;}}}
  const parts={};let tot={bakedX:[0,0,0],bakedRest:[0,0,0],n:0};
  for(const k of LIMBS){const o=acc[k];parts[k]={rotMaxDeg:+(o.rotMax*180/Math.PI).toFixed(0)};
    for(const m of ['bakedX','bakedRest']){parts[k][m]={meanDeg:+(o[m][0]/o.n).toFixed(1),over45Pct:+(o[m][1]/o.n*100).toFixed(1),over90Pct:+(o[m][2]/o.n*100).toFixed(1)};
      tot[m][0]+=o[m][0];tot[m][1]+=o[m][1];tot[m][2]+=o[m][2];}tot.n+=o.n;}
  const all=m=>({meanDeg:+(tot[m][0]/tot.n).toFixed(1),over45Pct:+(tot[m][1]/tot.n*100).toFixed(1),over90Pct:+(tot[m][2]/tot.n*100).toFixed(1)});
  return {build,seconds,minute,mode,parts,all:{bakedX:all('bakedX'),bakedRest:all('bakedRest'),normal:{meanDeg:0,over45Pct:0,over90Pct:0}}};
}
