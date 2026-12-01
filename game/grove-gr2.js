import {duelContact, project, rotate} from './grove-duel-geometry.js';
import {metric} from './grove-map.js';
import {contactHands} from './grove-gr2-hands.js';

export const swordPoseHeight=101;
const scale=swordPoseHeight/364;
const forms=[
  {rear:3, angles:[0,-.24,.24,-.48,.48], hold:.075, stop:.018},
  {rear:4, angles:[0,-.09,.09], hold:.067, stop:.023},
  {rear:3, angles:[.24,0,-.30,.52,-.60], hold:.092, stop:.037}
];
export const swordContactHold=action=>forms[action.index].hold;
// Directional input after the contact hold compresses the remaining recovery
// into this blend instead of cutting the pose. Cooldown keeps the full end.
export const swordRecoveryBlend=.06;

function gripFor(action){
  const form=forms[action.index],cell=action.rear?form.rear:action.index;
  const [handX,handY]=contactHands[cell];
  return {cell,x:(handX-218)*scale*(action.mirror?-1:1),y:(handY-358)*scale};
}

function bladeFor(hero,action,angle){
  const grip=gripFor(action),face=rotate(action.face,angle);
  const point={x:hero.x+grip.x,y:hero.y+action.face.y*.72*14};
  const advance=grip.x*action.face.x+14*action.face.y**2;
  // The longitudinal reach comes from the existing attack spec. The grip from
  // the actual cel sets the start of the blade in the ground plane.
  return {shape:'line',cell:grip.cell,point,face,length:Math.min(56,action.spec.reach-advance),radius:1.75,
    lift:point.y-hero.y-grip.y,grip};
}

function contactPoint(blade,disc){
  const x=disc.x-blade.point.x,y=(disc.y-blade.point.y)/.72;
  const along=x*blade.face.x+y*blade.face.y;
  const cross=x*blade.face.y-y*blade.face.x;
  const entry=along-Math.sqrt(Math.max(0,disc.radius**2-cross**2));
  return project(blade.point,blade.face,Math.max(0,Math.min(blade.length,entry)));
}

// Only the blade segment chosen for this impact may register a hit. The painter
// uses this same segment and grip. Keeping the pose's lift separate preserves
// the arena's 2.5D ground geometry while placing the sword at hand height.
export function swordMotionImpact(hero,action,foes,selected){
  const form=forms[action.index];
  const blades=form.angles.map(angle=>bladeFor(hero,action,angle));
  const ordered=[...foes].sort((left,right)=>(left.id===selected?-1:0)-(right.id===selected?-1:0)||
    metric(hero,left)-metric(hero,right));
  for(const foe of ordered){
    for(const blade of blades){
      const disc=duelContact(hero,[blade],foe);
      if(disc)return {foe,blade,point:contactPoint(blade,disc),stop:form.stop};
    }
  }
  return {foe:null,blade:blades[0]};
}

export function swordDashProgress(age,duration){
  const t=Math.max(0,Math.min(1,age/duration));
  // A continuous acceleration and brake with a short anticipation at the start.
  return t*t*(3-2*t);
}
