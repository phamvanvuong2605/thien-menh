import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {pressureAt,rawPressureAt,shelterAt,pressureAllows,pressureBlocked,pressureSpeed,pressureDrift,HAO_PROFILES,HAO_FOOTING,HAO_GUARD,setHaoPhase,setHaoRock,physicalBlocked,physicalAllows,haoStrengthAt} from '../PLAY/dist/ui/world/hao-pressure.js';
import {setSonhaPhase,hazardAllows,hazardAt} from '../PLAY/dist/ui/world/sonha-world.js';
import {strongAt,strongRockAt} from '../PLAY/dist/ui/world/hao-strong.js';
import {walkable,move,route,distance} from '../PLAY/dist/ui/world/movement.js';
import {sonhaPhaseAt} from '../PLAY/dist/ui/world/sonha-clock.js';
const {so,cao}=HAO_PROFILES;
const from={x:6,y:14.45};
const west=HAO_FOOTING;
const phase=t=>{const p=sonhaPhaseAt(t,{test:true});setHaoPhase(p);setSonhaPhase(p);setHaoRock(strongRockAt(p));return p;};
const near=(a,b,eps=.05)=>distance(a,b)<eps;
function safePath(from,path,p){
 for(const end of path){
  const first=from,steps=Math.ceil(distance(from,end)/.012);
  for(let k=1;k<=steps;k++){
   const i=k/steps,point={x:first.x+(end.x-first.x)*i,y:first.y+(end.y-first.y)*i};
   assert(walkable(point),'solid: '+JSON.stringify(point));
   assert(hazardAllows(from,point),'hazard: '+JSON.stringify(point));
   assert(physicalAllows(from,point),'rock: '+JSON.stringify(point));
   assert(pressureAllows(from,point,p),'pressure: '+JSON.stringify(point));from=point;
  }
 }
 return from;
}
let reports=[],samples=0,maxDecisionMs=0;
for(const t of [0,5,11,24,30,37,40,48,50,55,60,65,72,85,100,115]){
 const z=phase(t),before=performance.now(),a=route(from,west,so),b=route(from,west,cao);maxDecisionMs=Math.max(maxDecisionMs,performance.now()-before);
 safePath(from,a,so);safePath(from,b,cao);
 reports.push({t,force:z.haoForce,so:a.at(-1),cao:b.at(-1),westLoad:pressureAt(west),shieldLoad:pressureAt({x:3.60,y:14.48}),shieldRaw:rawPressureAt({x:3.60,y:14.48}),stone:strongRockAt(z),strong:strongAt(z).role});
 if([37,40,48].includes(t)){
  assert(a.length&&a.at(-1).x>3.28&&a.at(-1).x<3.65);
  assert(near(b.at(-1),west));
  assert(pressureAt(west)>so.tolerance&&pressureAt(west)<cao.tolerance);
  assert(shelterAt({x:3.60,y:14.48})>.9&&pressureAt({x:3.60,y:14.48})<so.tolerance);
 }
 if([72,85,100,115].includes(t))assert(near(a.at(-1),west)&&near(b.at(-1),west));
}
// Many egress variants from west peak. No position change from profile choice.
phase(40);
for(let x=1.25;x<=3.25;x+=.25){
 for(let y=14.30;y<=14.7;y+=.1){
  const p={x,y};if(!walkable(p)||physicalBlocked(p))continue;
  const a=route(p,from,so);assert(a.length&&near(a.at(-1),from),'egress '+JSON.stringify({p,a}));safePath(p,a,so);samples++;
 }
}
assert(samples>15);
const advance=move({x:3.60,y:14.48},-2,0,so);assert(advance.x>3);
const high=move({x:3.60,y:14.48},-1.9,0,cao);assert(high.x<1.75);
const push=move(west,1,0,so);assert(push.x>west.x+.5);
assert(pressureSpeed(west,cao)<.65&&pressureDrift(west,so)>.8&&pressureDrift(west,cao)===0);
for(let t=0;t<240;t+=.1){
 const z=phase(t);assert(z.haoForce===haoStrengthAt(t)||Math.abs(z.haoForce-haoStrengthAt(t))<1e-9);
 for(const p of [from,west,HAO_GUARD]){assert.equal(pressureAt(p,z),pressureAt(p,z));}
}
console.log(JSON.stringify({result:'PASS',reports,egressSamples:samples,advance,high,push,maxDecisionMs:Math.round(maxDecisionMs*100)/100},null,2));
