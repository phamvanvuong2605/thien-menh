// THIEN UY III — a bounded, deterministic world-force field, never a person score.
// This module has no game-save, task, XP or account dependencies. Profile is a
// deliberately labelled simulation override; both profiles see the SAME field.
const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const q=clamp(n);return q*q*(3-2*q);};
const ease=(n,a,b)=>smooth((n-a)/(b-a));
export const HAO_FOOTING=Object.freeze({x:1.55,y:14.48});
export const HAO_GUARD=Object.freeze({x:2.45,y:14.30});
export const HAO_FIELD=Object.freeze({eastEdge:6.2,westCore:1.45,bridgeY:14.52});
export const HAO_PROFILES=Object.freeze({so:Object.freeze({id:'so',name:'Sơ cảnh',tolerance:.54}),cao:Object.freeze({id:'cao',name:'Cao cảnh',tolerance:1.22})});
export function readHaoProfile(search=''){return HAO_PROFILES[new URLSearchParams(search).get('hao-profile')==='cao'?'cao':'so'];}
let current={t:0};
export function setHaoPhase(p){current=p&&Number.isFinite(p.t)?p:{t:0};}
export const haoStrengthAt=t=>ease(t,24,37)*(1-ease(t,50,72));
export function shelterAt(p,phase=current){
  if(!p)return 0;
  // The sword-keeper shelters a small lee on the eastern side of the bridge.
  // It is world geometry and shared by both profiles, not an individual aid.
  const t=phase.t??0;
  const time=ease(t,33,37)*(1-ease(t,55,60));
  const length=ease(p.x,3.28,3.58)*(1-ease(p.x,4.05,4.67));
  const width=1-ease(Math.abs(p.y-14.48),.30,.68);
  return time*length*width;
}
export function rawPressureAt(p,phase=current){
  if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return 0;
  const strength=haoStrengthAt(phase.t??0);
  // Connected pressure from the western valley. Broad belt, not an invisible
  // one-tile trigger or a ring around an NPC. Bank and bridge share the field.
  const longitudinal=ease(HAO_FIELD.eastEdge-p.x,0,HAO_FIELD.eastEdge-HAO_FIELD.westCore);
  const lateral=.90+.10*Math.exp(-Math.pow((p.y-HAO_FIELD.bridgeY)/5.2,2));
  return strength*longitudinal*lateral*1.12;
}
export function pressureAt(p,phase=current){return rawPressureAt(p,phase)*(1-.72*shelterAt(p,phase));}
export function pressureBlocked(p,profile){return !!profile&&pressureAt(p)>profile.tolerance+1e-6;}
export function pressureAllows(from,to,profile){
  if(!profile)return true;
  const next=pressureAt(to), prev=pressureAt(from);
  // No ingress into untenable load, but anyone already exposed as the wave
  // rises can always reduce load, including after reload on the west shore.
  return next<=profile.tolerance+1e-6||next<=prev+1e-7;
}
export function pressureSpeed(p,profile){
  if(!profile)return 1;
  const q=pressureAt(p)/profile.tolerance;
  return 1-.48*smooth(q);
}
export function pressureDrift(p,profile){
  if(!profile)return 0;
  const excess=pressureAt(p)-profile.tolerance;
  return excess>0?Math.min(.96,excess*2.8):0;
}
export function pressureActive(){return haoStrengthAt(current.t??0)>1e-6;}

let rock=null;
export function setHaoRock(r){rock=r&&r.active&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&r.r>0?r:null;}
export function haoRockAt(){return rock;}
export function physicalBlocked(p){return !!rock&&!!p&&Math.hypot(p.x-rock.x,p.y-rock.y)<rock.r;}
export function physicalAllows(from,to){
  if(!physicalBlocked(to))return true;
  return physicalBlocked(from)&&Math.hypot(to.x-rock.x,to.y-rock.y)>Math.hypot(from.x-rock.x,from.y-rock.y)+1e-7;
}
