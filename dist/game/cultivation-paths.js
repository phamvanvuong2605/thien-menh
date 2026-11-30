import {learnedMethod} from './dao-state.js';
import {swordMartial} from './sword-content.js';
import {cultivationTracks} from './path-content.js';

export const activePath=s=>s.paths?.active??'';
export const learnedPath=(s,id)=>s.paths?.learned.includes(id)??false;
export const pathActions=new Set(['pathLearn','pathSet']);
export function pathProof(s,id){
  if(id==='sword')return s.chronicle?.events.bladecliff?.node==='understood';
  if(id==='spell')return Boolean(s.realm?.traceAt);
  if(id==='body')return learnedMethod(s,'iron');
  return false;
}
export function validPaths(s){
  const p=s.paths;
  if(p===undefined)return true;
  return Boolean(s.profile&&p&&Object.getPrototypeOf(p)===Object.prototype&&
    Object.keys(p).length===2&&Array.isArray(p.learned)&&p.learned.length>0&&
    p.learned.length<=Object.keys(cultivationTracks).length&&new Set(p.learned).size===p.learned.length&&
    p.learned.every(id=>typeof id==='string'&&Object.hasOwn(cultivationTracks,id)&&pathProof(s,id))&&
    (p.active===''||p.learned.includes(p.active)));
}
export function applyPath(s,{type,id,site}){
  if(s.battle||s.groveBattle)throw Error('Hãy kết thúc trận trước khi đổi đường tu.');
  if(type==='pathSet'&&id===''){
    if(!activePath(s))return null;
    s.paths.active='';
    return 'Đã trở về lối tu tự do.';
  }
  if(!Object.hasOwn(cultivationTracks,id))throw Error('Đường tu không hợp lệ.');
  const path=cultivationTracks[id];
  if(type==='pathLearn'){
    if(site!==path.site||!pathProof(s,id))throw Error(path.requirement);
    if(learnedPath(s,id))return null;
    (s.paths??={learned:[],active:''}).learned.push(id);
    return 'Đã lĩnh ngộ '+path.name+'. Có thể chọn vận dụng trong hồ sơ.';
  }
  if(!learnedPath(s,id))throw Error('Hãy lĩnh ngộ đường tu trước khi vận dụng.');
  if(activePath(s)===id)return null;
  s.paths.active=id;
  return 'Đang vận dụng '+path.name+'.';
}

export const trialSlots=Object.freeze(['strike','gale','ward','dash','leaf','thunder','frost']);
export const trialMartial=id=>id==='sword'?swordMartial.slots:trialSlots;
export function pathTrialStats(id){
  if(!Object.hasOwn(cultivationTracks,id))throw Error('Đường tu không hợp lệ.');
  return {path:id,groveIntegrated:true,hp:38,currentHp:38,attack:13,defense:4,speed:8,spirit:12,maxSpirit:12,weapon:'sword',skills:trialMartial(id)};
}
