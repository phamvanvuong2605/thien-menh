import {daoMethods,masteryRanks,masterySpecs} from './dao-content.js';
import {activeMethod,learnedMethod,masteryOf,methodRequirement} from './dao-state.js';
import {groveSkills} from './content.js';

export const daoActions=new Set(['daoLearn','daoSet']);
const ledger=state=>state.dao??={learned:[],active:'',practice:{}};

export function applyDao(state,{type,id}){
  if(state.battle||state.groveBattle)throw Error('Hãy rời trận trước khi đổi công pháp.');
  if(type==='daoSet'&&id===''){
    if(!activeMethod(state))return null;
    ledger(state).active='';
    return 'Đã ngừng vận chuyển công pháp.';
  }
  if(!Object.hasOwn(daoMethods,id))throw Error('Công pháp không hợp lệ.');
  const name=daoMethods[id].name;
  if(type==='daoLearn'){
    if(learnedMethod(state,id))return null;
    const requirement=methodRequirement(state,id);
    if(requirement)throw Error(requirement);
    ledger(state).learned.push(id);
    return 'Đã lĩnh ngộ '+name+'.';
  }
  if(!learnedMethod(state,id))throw Error('Hãy lĩnh ngộ công pháp trước khi vận chuyển.');
  if(activeMethod(state)===id)return null;
  ledger(state).active=id;
  return 'Đang vận chuyển '+name+'.';
}

export function recordMastery(state,proofs,day,learned){
  if(proofs===undefined)return '';
  if(!Array.isArray(proofs)||proofs.length>Object.keys(masterySpecs).length||
    proofs.some(id=>!Object.hasOwn(masterySpecs,id)||!learned(id))||new Set(proofs).size!==proofs.length){
    throw Error('Dấu luyện võ không hợp lệ.');
  }
  const awards=[];
  for(const id of proofs){
    const before=masteryOf(state,id);
    if(before.rank===masteryRanks.length-1||before.days.at(-1)>=day)continue;
    (ledger(state).practice[id]??=[]).push(day);
    const after=masteryOf(state,id);
    awards.push(groveSkills[id].name+(after.rank>before.rank?' · '+masteryRanks[after.rank][1]:''));
  }
  return awards.length?'Đã ghi luyện võ · '+awards.join(' · ')+'.':'';
}
