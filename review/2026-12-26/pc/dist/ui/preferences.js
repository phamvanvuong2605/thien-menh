import {phases,skies} from './world/climate.js';
export const PREF_KEY='thien-menh.s3-prospect-v1.visual';
const defaults={startPage:'home',combatShake:true,motion:'auto',detail:'auto',volume:55,ambience:'off',time:'local',weather:'clear',weatherFx:'full',soundWater:true,soundRain:true,soundWind:true,soundWildlife:true,soundBell:true};
export function normalizePrefs(value) {
  const p=value && typeof value==='object'?value:{};
  return {
    startPage:p.startPage==='tasks'?'tasks':'home',
    combatShake:p.combatShake!==false,
    soundWater:p.soundWater!==false,soundRain:p.soundRain!==false,soundWind:p.soundWind!==false,
    soundWildlife:p.soundWildlife!==false,soundBell:p.soundBell!==false,
    time:Object.hasOwn(phases,p.time)?p.time:'local',
    weather:Object.hasOwn(skies,p.weather)?p.weather:'clear',
    weatherFx:['full','light','off'].includes(p.weatherFx)?p.weatherFx:'full',
    motion:['auto','reduced'].includes(p.motion)?p.motion:defaults.motion,
    detail:['auto','light','full'].includes(p.detail)?p.detail:defaults.detail,
    volume:Number.isInteger(p.volume)&&p.volume>=0&&p.volume<=100?p.volume:defaults.volume,
    ambience:['off','forest','music','both'].includes(p.ambience)?p.ambience:defaults.ambience
  };
}
export function readPrefs(storage) {
  try { return normalizePrefs(JSON.parse(storage.getItem(PREF_KEY))); }
  catch { return {...defaults}; }
}
