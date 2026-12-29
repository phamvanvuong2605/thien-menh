/* THIEN UY 02 · One world-clock event. No player/task/progression/save inputs. */
import {haoStrengthAt} from "./hao-pressure.js";
export const SONHA_EPOCH=Date.UTC(2026,11,28);
export const SONHA_CYCLE=240;
const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const x=clamp(n);return x*x*(3-2*x)};
const rise=(t,a,b)=>smooth((t-a)/(b-a));
const pulse=(t,a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
const modulo=(x,n)=>((x%n)+n)%n;
export function sonhaPhaseAt(seconds,{demo=false,test=false,cycle=0}={}) {
  const t=modulo(seconds,SONHA_CYCLE);
  const phase=t<12?'ordinary':t<22?'premonition':t<28?'inhale':t<36?'opening':t<48?'impact':t<85?'aftermath':'recovery';
  const range={ordinary:[0,12],premonition:[12,22],inhale:[22,28],opening:[28,36],impact:[36,48],aftermath:[48,85],recovery:[85,240]}[phase];
  return Object.freeze({
    t,phase,progress:clamp((t-range[0])/(range[1]-range[0])),cycle,demo,test,
    pre:pulse(t,12,16,22,28),inhale:pulse(t,20,28,30,36),
    opening:pulse(t,28,32,40,46),impact:pulse(t,34,38,43,50),
    after:pulse(t,45,52,79,98),eye:pulse(t,28,33,42,50),
    force:pulse(t,28,35,38,50),haoForce:haoStrengthAt(t),
    blocked:t>=36&&t<85,trace:t>=36&&t<240
  });
}
export function sonhaAt(now=Date.now()) {
  if(!Number.isFinite(now))throw new RangeError('Invalid world timestamp');
  const s=(now-SONHA_EPOCH)/1000;
  return sonhaPhaseAt(s,{cycle:Math.floor(s/SONHA_CYCLE)});
}
let demoStart=null;
export function createSonHaClock(){
  const params=new URLSearchParams(location.search);
  const raw=params.get('hao-test');
  const fixed=raw!==null&&raw.trim()!==''&&Number.isFinite(Number(raw))&&Number(raw)>=0&&Number(raw)<240?Number(raw):null;
  const demo=params.get('hao')==='demo'&&fixed===null;
  // Demo only: first meaningful art-ready frame starts the prelude, not
  // onboarding or a slow initial decode. A native village remount keeps clock.
  return (ready=false)=>{
    if(fixed!==null)return sonhaPhaseAt(fixed,{test:true});
    if(!demo)return sonhaAt();
    if(demoStart===null&&ready)demoStart=performance.now();
    return sonhaPhaseAt(demoStart===null?0:Math.min(115,(performance.now()-demoStart)/1000),{demo:true});
  };
}
