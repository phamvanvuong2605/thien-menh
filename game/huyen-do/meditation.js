// Trạng thái ngồi tĩnh tọa độc lập DOM cho 2 điểm ngắm của TL2 (Thềm Quán Sương & Mũi Kênh Tây).
// Không đếm giờ, không phần thưởng, không lưu số liệu — chỉ quản lý vào/ra và độ hòa mượt.
import {meditateSpotNear} from './navigation.js';

export function createMeditationState() {
  return {active:false,blend:0,spot:null};
}

export function canMeditateAt(zoneId,point,extra=0) {
  return meditateSpotNear(zoneId,point,extra);
}

export function enterMeditation(state,zoneId,point) {
  const spot=meditateSpotNear(zoneId,point,24);
  if(!spot)return {entered:false,state};
  return {
    entered:true,
    state:{active:true,blend:state?.blend||0,spot},
    sitPos:{x:spot.x,y:spot.y},
    facing:{x:spot.facing?.x??1,y:spot.facing?.y??0}
  };
}

export function exitMeditation(state) {
  if(!state?.active)return {exited:false,state:state||createMeditationState()};
  return {
    exited:true,
    state:{active:false,blend:state.blend||0,spot:null}
  };
}

export function stepMeditationBlend(state,dt,reduced=false) {
  const target=state.active?1:0;
  if(reduced)return {...state,blend:target};
  const rate=state.active?.72:1.65;
  const next=state.blend+(target-state.blend)*Math.min(1,dt*rate);
  const clamped=Math.abs(target-next)<.004?target:next;
  return {...state,blend:clamped};
}
