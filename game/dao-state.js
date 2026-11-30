import {daoMethods,masteryRanks,masterySpecs,methodProficiencyMinutes} from './dao-content.js';
import {validDay} from './tasks.js';

export const activeMethod=state=>state.dao?.active??'';
export const learnedMethod=(state,id)=>Array.isArray(state.dao?.learned)&&state.dao.learned.includes(id);
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const proofLimit=masteryRanks.at(-1)[0];

export function methodRequirement(state,id){
  const story=state.chronicle?.events,met=state.chronicle?.npcs;
  if(id==='sword'&&!state.paths?.learned.includes('sword'))return 'Lĩnh ngộ Kiếm đạo tại vách đá Thanh Trúc Lâm.';
  if(id==='guide'&&!met?.shrine)return 'Gặp Người giữ đèn tại Khu tu luyện.';
  if(id==='verdant'){
    if(!['copied','carried'].includes(story?.oldpage?.node))return 'Tìm tàn quyển trong khe đá phía đông Thanh Trúc Lâm.';
    if(story?.stillbridge?.node!=='settled')return 'Hỏi An về tàn quyển rồi lắng nhịp nước bên ghế đá.';
  }
  if(id==='iron'){
    if(!state.grants['grove:wolf']||!state.grants['grove:wraith'])return 'Hoàn thành một lượt tuần rừng thắng Thanh Lang và Trúc Lâm Yêu.';
    if(!met?.forge)return 'Gặp Thợ rèn Đào tại Lò rèn.';
  }
  return '';
}

export function methodMinutes(state,id){
  return Object.values(state.grants).reduce((sum,g)=>sum+(g.type==='focus'&&g.method===id?g.minutes:0),0);
}
const methodRankBonus=(state,id)=>Number(methodMinutes(state,id)>=methodProficiencyMinutes);
export const methodTempo=state=>activeMethod(state)==='sword'?.40+.35*methodRankBonus(state,'sword'):0;
export const methodDefense=state=>activeMethod(state)==='iron'?1+methodRankBonus(state,'iron'):0;
export const methodHealing=state=>activeMethod(state)==='verdant'?2+methodRankBonus(state,'verdant'):0;
export function methodTuvi(state){
  const days=new Map();
  for(const grant of Object.values(state.grants)){
    if(grant.type==='focus'&&grant.method==='guide')days.set(grant.day,(days.get(grant.day)??0)+grant.minutes);
  }
  return [...days.values()].reduce((sum,minutes)=>sum+Math.min(6,Math.floor(minutes/5)),0);
}

function insightProof(state,id){
  const events=state.chronicle?.events;
  if(id==='leaf')return events?.bladecliff?.node==='understood';
  if(id==='ward')return ['steward','guardian'].includes(events?.inheritance?.node);
  return false;
}
export function masteryOf(state,id){
  const insight=insightProof(state,id);
  const days=state.dao?.practice?.[id]??[];
  const count=Math.min(proofLimit,days.length+Number(insight));
  const rank=masteryRanks.findLastIndex(([min])=>count>=min);
  return {count,rank,insight,days};
}

export function validDao(state){
  const dao=state.dao;
  if(dao===undefined)return true;
  if(!state.profile||!object(dao)||!Array.isArray(dao.learned)||new Set(dao.learned).size!==dao.learned.length||
    !dao.learned.every(id=>typeof id==='string'&&Object.hasOwn(daoMethods,id)&&!methodRequirement(state,id))||
    (dao.active!==''&&!dao.learned.includes(dao.active))||!object(dao.practice))return false;
  return Object.entries(dao.practice).every(([id,days])=>Object.hasOwn(masterySpecs,id)&&Array.isArray(days)&&
    days.length<=proofLimit&&days.every((date,index)=>validDay(date)&&(!index||days[index-1]<date)));
}
