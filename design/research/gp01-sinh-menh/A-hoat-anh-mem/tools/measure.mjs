// Đo toàn bộ phép thử của Luồng A (thuần node, tất định) → evidence/ket-qua.json.
// Dùng: node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/measure.mjs
import {writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {POSES,POSE_ORDER,solveStatic,skeleton,buildGeometry,STRIPS,stripById,jointCoverage,distortion,lightError,seamDeg,Life,solve} from '../lib/body.js';
import {runSecondary,COMPONENTS,ALL_ON,ALL_OFF,BLENDS} from '../lib/life2.js';
const HERE=dirname(fileURLToPath(import.meta.url));
const JOINTS=[['vai','armN',1],['khuyu','armN',2],['cotay','armN',3],['hong','legN',1],['goi','legN',2],['co','torso',3],['eo','torso',1]];
const VARIANTS={A:['A',{}],B1:['B',{patch:false}],B2:['B',{patch:true}],C_lbs:['C',{skin:'lbs',band:1}],C_rot:['C',{skin:'rot',band:1}],C_rot_hep:['C',{skin:'rot',band:.5}]};
const out={note:'Tài sản thử vẽ bằng mã; số đo là hình học, không phải đánh giá thẩm mỹ.',poses:{},bandSweep:{},light:{},cost:{},secondary:{}};
// 1. khớp × tư thế × phương pháp
for(const pk of POSE_ORDER){const sk=skeleton(solveStatic(POSES[pk].p));out.poses[pk]={};
  for(const [vn,[m,o]] of Object.entries(VARIANTS)){const g=buildGeometry(sk,m,o),row={joints:{}};
    for(const [k,s,j] of JOINTS){const r=jointCoverage(sk,g,stripById[s],j);delete r.samples;row.joints[k]={...r,seamDeg:+seamDeg(sk,m,stripById[s],j,{patch:o.patch!==false}).toFixed(1)};}
    row.distortion=distortion(g);out.poses[pk][vn]=row;}}
// 2. bề rộng dải trộn của C (trộn góc): đánh đổi khe/lồi với méo tranh
for(const band of [.3,.5,.75,1,1.5,2.5]){let gap=0,exc=0,dist=0,p95=0;
  for(const pk of POSE_ORDER){const sk=skeleton(solveStatic(POSES[pk].p)),g=buildGeometry(sk,'C',{skin:'rot',band});
    for(const [k,s,j] of JOINTS){const r=jointCoverage(sk,g,stripById[s],j);gap=Math.max(gap,r.gapPct);exc=Math.max(exc,r.excessPct);}
    const d=distortion(g);dist+=d.pctOver/POSE_ORDER.length;p95=Math.max(p95,d.p95);}
  out.bandSweep[band]={maxGapPct:+gap.toFixed(2),maxExcessPct:+exc.toFixed(2),meanDistortedPct:+dist.toFixed(2),worstP95:+p95.toFixed(3)};}
// 3. ánh sáng nướng trong 240 s đời sống V3
{const L=new Life({build:'A'}),acc={x:{},rest:{}};let frames=0;
  for(let f=0;f<240*60;f++){const p=L.update(1/60,{sun:.4});L.events.length=0;const S=solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});const sk=skeleton(S);frames++;
    for(const pol of ['x','rest']){const e=lightError(sk,pol);for(const [b,v] of Object.entries(e)){acc[pol][b]=(acc[pol][b]||0)+(v.inv?1:0);}}}
  for(const pol of ['x','rest']){const per=Object.fromEntries(Object.entries(acc[pol]).map(([b,n])=>[b,+(100*n/frames).toFixed(1)]));
    out.light[pol]={pctTimeInvertedByBone:per,meanPct:+(Object.values(per).reduce((a,b)=>a+b,0)/Object.keys(per).length).toFixed(1)};}
  out.light.live={meanPct:0,note:'chiếu sáng theo pháp tuyến lúc chạy: đúng theo cấu tạo; cần WebGL'};}
// 4. chi phí CPU dựng hình mỗi khung (node, một nhân, không vẽ)
{const sk=skeleton(solveStatic(POSES.goNang.p));for(const [vn,[m,o]] of Object.entries(VARIANTS)){buildGeometry(sk,m,o);const N=400,t0=performance.now();let tris=0;
  for(let i=0;i<N;i++){const g=buildGeometry(sk,m,o);if(!i)tris=g.reduce((a,x)=>a+x.tri.length/3,0);}out.cost[vn]={msPerFrame:+((performance.now()-t0)/N).toFixed(3),triangles:tris};}}
// 5. chuyển động thứ cấp
{const cfgs={allOn:{},allOff:{on:ALL_OFF},quaDa:{tune:'quaDa'}};for(const k of Object.keys(COMPONENTS))cfgs['off_'+k]={on:{...ALL_ON,[k]:false}};for(const k of Object.keys(BLENDS))cfgs['blend_'+k]={blend:k};
  for(const [k,c] of Object.entries(cfgs))out.secondary[k]=runSecondary({...c,seconds:240});}
await mkdir(resolve(HERE,'../evidence'),{recursive:true});
await writeFile(resolve(HERE,'../evidence/ket-qua.json'),JSON.stringify(out,null,1));
// tóm tắt ra màn hình
const f=x=>String(x).replace('.',',');
console.log('Khe·xẹp lớn nhất (% diện tích đĩa khớp) / lồi lớn nhất / méo tranh >10% — mỗi tư thế');
for(const pk of POSE_ORDER){console.log(POSES[pk].name.padEnd(26),Object.entries(out.poses[pk]).map(([vn,r])=>{const js=Object.values(r.joints);return `${vn}: ${f(Math.max(...js.map(j=>j.gapPct)))}/${f(Math.max(...js.map(j=>j.excessPct)))}/${f(r.distortion.pctOver)}`;}).join('  '));}
console.log('Dải trộn C:',JSON.stringify(out.bandSweep));console.log('Sáng:',out.light.x.meanPct,out.light.rest.meanPct);console.log('Chi phí:',JSON.stringify(out.cost));
for(const [k,v] of Object.entries(out.secondary))console.log(k.padEnd(18),JSON.stringify(v));
