import {clearGroveLine,metric} from './grove-map.js';
import {sweepGrove} from './grove-kinematics.js';

export const project=(point,face,length)=>({x:point.x+face.x*length,y:point.y+face.y*length*.72});
export function rotate(face,radians){
  const s=Math.sin(radians),c=Math.cos(radians);
  return {x:face.x*c-face.y*s,y:face.x*s+face.y*c};
}

// Foot discs are physical obstacles. These smaller discs are the attackable body.
export function hurtDiscs(unit){
  if(unit.id!=='wolf')return [{x:unit.x,y:unit.y,radius:unit.hurt}];
  return [-10,10].map(offset=>({...project(unit,unit.face,offset),radius:unit.hurt}));
}
function hitsDiscs(shape,disc){
  const {point,face,radius}=shape;
  if(shape.shape==='circle')return metric(point,disc)<=radius+disc.radius;
  const x=disc.x-point.x,y=(disc.y-point.y)/.72;
  const along=x*face.x+y*face.y;
  if(shape.shape==='line'){
    const nearest=Math.max(0,Math.min(shape.length,along));
    return Math.hypot(x-face.x*nearest,y-face.y*nearest)<=radius+disc.radius;
  }
  const across=-x*face.y+y*face.x;
  const angle=Math.atan2(across,along);
  const clamped=Math.max(-shape.half,Math.min(shape.half,angle));
  const edge={x:Math.cos(clamped),y:Math.sin(clamped)};
  const nearest=Math.max(0,Math.min(radius,along*edge.x+across*edge.y));
  return Math.hypot(along-edge.x*nearest,across-edge.y*nearest)<=disc.radius;
}
export function duelContact(origin,shapes,unit){
  return hurtDiscs(unit).find(disc=>shapes.some(shape=>hitsDiscs(shape,disc))&&clearGroveLine(origin,disc));
}
export function duelShapes(action,unit=action.origin){
  const {spec,face}=action;
  if(spec.shape==='blades')return spec.angles.map(angle=>({
    shape:'line',point:project(unit,face,14),face:rotate(face,angle),length:spec.reach-14,radius:spec.width
  }));
  if(spec.id==='wolfPounce')return [{
    shape:'circle',point:project(action.landing,face,36),radius:spec.reach
  }];
  const shape={shape:spec.shape,point:unit,face,radius:spec.reach,half:spec.half};
  if(shape.shape==='line'){
    shape.point=project(unit,face,21);
    shape.length=spec.reach-21;
    shape.radius=spec.width;
  }
  return [shape];
}
export function prepareDuelContact(action,foe,hero){
  const {spec,origin,face}=action;
  if(spec.travel){
    const reach=Math.min(spec.travel,Math.max(0,metric(foe,hero)-foe.radius-hero.radius-5));
    const clear=distance=>metric(sweepGrove(origin,face,distance,foe.radius),project(origin,face,distance))<.16;
    let distance=reach;
    if(!clear(reach)){
      let low=0,high=reach;
      for(let i=0;i<8;i++){
        const middle=(low+high)/2;
        if(clear(middle))low=middle;
        else high=middle;
      }
      distance=low;
    }
    action.travel=distance;
    action.landing=project(origin,face,distance);
  }
  action.shapes=duelShapes(action);
}
