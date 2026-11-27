export const PREF_KEY='thien-menh.visual';
const defaults={motion:'auto',detail:'auto',volume:55,ambience:'off'};
export function normalizePrefs(value) {
  const p=value && typeof value==='object'?value:{};
  return {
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
