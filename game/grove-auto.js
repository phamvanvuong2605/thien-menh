import {inThreat} from './grove-threat.js';
import {groveSkills} from './content.js';
import {metric} from './grove-map.js';
import {statusTime} from './grove-status.js';

export const autoModes={normal:'Chỉ đánh thường',allowed:'Dùng chiêu được phép',reserve:'Tiết kiệm linh lực',defense:'Ưu tiên phòng thủ'};
export const autoLimit=24;
export const spiritReserve=4;
export function planGroveSkill(f,settings,ready){
  const {mode,allowed}=settings;
  if(!f.auto||f.outcome||mode==='normal'||f.hero.hp/f.hero.maxHp<=.23)return '';
  const h=f.hero;
  const foes=f.foes.filter(foe=>foe.hp>0);
  const target=foes.find(foe=>foe.id===f.target)??foes.toSorted((a,b)=>metric(h,a)-metric(h,b))[0];
  const danger=foes.some(foe=>foe.wind&&foe.wind.ends-f.time<.26&&inThreat(foe.wind,h));
  if(allowed.includes('ward')&&danger&&!h.dash&&!statusTime(h,'ward',f.time)&&ready('ward'))return 'ward';
  if(mode==='defense'||!target)return '';
  const nearby=foes.filter(foe=>metric(h,foe)<groveSkills.leaf.range).length;
  for(const id of ['flash','thunder','leaf','frost','gale']){
    if(!allowed.includes(id)||!ready(id))continue;
    const skill=groveSkills[id],distance=metric(h,target);
    if(distance>skill.range||mode==='reserve'&&h.spirit-skill.cost<spiritReserve)continue;
    if(id==='thunder'&&(!target.wind||target.wind.interruptible===false)||id==='leaf'&&nearby<2||id==='frost'&&(distance<115||statusTime(target,'slow',f.time)))continue;
    return id;
  }
  return '';
}
