import {taskGrant,totals} from './economy.js';
import {destinyItems,encounterClues,encounterResidents,encounters,explorationPlaces} from './content.js';
import {activeWeapon,character} from './character.js';
import {destinyStock,encounterReceipt,encounterRecipe,gatherDew} from './destiny-stock.js';
import {today} from './tasks.js';
import {markMeeting,meetInVillage,returnedHermit} from './relationships.js';
import {waterEvidenceSources} from './water-evidence-sources.js';

const empty={places:{},events:{},npcs:{}};
export const chronicleOf=state=>state.chronicle??empty;
const value=(record,key)=>Object.hasOwn(record,key)?record[key]:undefined;
const placeOf=id=>value(explorationPlaces,id);
const eventOf=id=>value(encounters,id);
export const eventRecord=(state,id)=>value(chronicleOf(state).events,id);

export function eventNode(state,id){
  const event=eventOf(id);
  return event&&event.nodes[eventRecord(state,id)?.node??event.start];
}

export function availableOffer(state,id){
  const offer=eventOf(id)?.offer;
  return offer&&!eventRecord(state,id)&&meetsCondition(state,offer.when)?offer:null;
}
export function pendingWith(state,resident){
  return Object.keys(encounters).filter(id=>{
    const offer=availableOffer(state,id);
    if(offer)return offer.at===resident;
    if(!eventRecord(state,id))return false;
    const node=eventNode(state,id);
    return node.at===resident&&Object.keys(node.choices??{}).length;
  });
}
export function knownClues(state){
  const clues=new Set();
  for(const [id,record] of Object.entries(chronicleOf(state).events)){
    const event=eventOf(id);
    for(const {node,choice} of record.trail)
      for(const clue of event.nodes[node].choices[choice].clues??[])clues.add(clue);
  }
  return clues;
}

// The opening comes from two independent sources already witnessed in this save.
export function publicWaterEvidence(chronicle){
 if(!chronicle?.places?.stream||!chronicle?.places?.stele)return null;
 const e=waterEvidenceSources(chronicle.events);
 return e?[e.streamAt,e.steleAt]:null;
}
const waterWitnessTimes=state=>publicWaterEvidence(chronicleOf(state));
export const hasGrowth=state=>state.seconds>=600||state.realm?.id==='qi'||Object.values(state.grants).some(g=>taskGrant(g)&&g.xp>0);
const predicates={
  focus:(state,seconds)=>state.seconds>=seconds,
  realm:(state,id)=>state.realm?.id===id,
  wisdom:(state,rating)=>character(state).attributes['Trí tuệ']>=rating,
  milestone:state=>Object.values(state.grants).some(grant=>grant.type==='milestone'&&grant.xp>0),
  clue:(state,id)=>knownClues(state).has(id),
  clues:(state,ids)=>ids.some(id=>knownClues(state).has(id)),
  place:(state,id)=>Object.hasOwn(chronicleOf(state).places,id),
  outcome:(state,[id,node])=>eventRecord(state,id)?.node===node,
  supply:(state,id)=>destinyStock(state).stock[id]>0,
  weapon:state=>!!activeWeapon(state),
  grove:(state,id)=>Object.hasOwn(state.grants,'grove:'+id),
  growth:hasGrowth,
  waterWitness:state=>!!waterWitnessTimes(state),
  waterWitnessRoute:(state,expected)=>Boolean(eventRecord(state,'inheritance')?.waterWitnessAt)===expected
};
export function meetsCondition(state,condition){
  if(!condition)return true;
  return condition.some(clause=>Object.entries(clause).every(([key,arg])=>value(predicates,key)?.(state,arg)));
}
export function encounterReadyAt(state,id){
  const record=eventRecord(state,id),node=eventNode(state,id);
  return node?.delay?Date.parse(record.trail.at(-1)?.at)+node.delay:0;
}
export function canChooseEncounter(state,id,choice,date=new Date()){
  if(!choice||!meetsCondition(state,choice.when)||encounterReadyAt(state,id)>+date)return false;
  const recipe=encounterRecipe(choice);
  if(recipe&&totals(state).stone<recipe.stone)return false;
  const ingredients=recipe?.ingredients??choice.uses;
  if(!ingredients)return true;
  const {stock}=destinyStock(state);
  return Object.entries(ingredients).every(([item,n])=>stock[item]>=n);
}
export function encounterStatus(state,id,date=new Date()){
  const record=eventRecord(state,id),node=eventNode(state,id);
  if(!record){
    const place=Object.keys(explorationPlaces).find(key=>placeOf(key).event===id);
    return availableOffer(state,id)||place&&canDiscover(state,place)?'formed':'latent';
  }
  if(node.missed)return 'missed';
  if(node.harvest)return 'renewable';
  if(!node.choices)return 'resolved';
  if(!Object.values(node.choices).some(choice=>canChooseEncounter(state,id,choice,date)))return 'waiting';
  return record.trail.length?'pending':'discovered';
}

export function canDiscover(state,id){
  const place=placeOf(id);
  if(!place)return false;
  if(!Object.hasOwn(chronicleOf(state).places,id))return meetsCondition(state,place.when);
  return !place.event||encounters[place.event].revisit==='read'||!!eventNode(state,place.event).choices;
}
export const explorationActions=new Set(['exploreDiscover','encounterChoose','encounterOpen','meetResident','destinyGather','destinyUse']);

export function applyExploration(state,action,date){
  const {type,id}=action;
  if(state.battle&&type!=='meetResident')return null;
  if(type==='destinyGather')return action.site==='forest'&&id==='dewbank'?gatherDew(state,date):null;
  if(type==='destinyUse'){
    if(state.groveBattle)throw Error('Hãy rời trận trước khi dùng Lá Ngưng Lộ.');
    if(id!=='dewLeaf'||!destinyStock(state).stock.dewLeaf)return null;
    const {currentHp,hp}=character(state);
    if(!currentHp||currentHp===hp)throw Error('Lá Ngưng Lộ cần người còn sinh mệnh và đang bị thương.');
    state.groveProgress.injury=Math.max(0,state.groveProgress.injury-destinyItems.dewLeaf.heal-character(state).healingBonus);
    state.destinyUses=(state.destinyUses??0)+1;
    return 'Đã dùng một Lá Ngưng Lộ để dưỡng thương.';
  }
  const chronicle=state.chronicle??=structuredClone(empty);
  const at=date.toISOString();
  if(type==='meetResident')return meetInVillage(state,chronicle,id,at);
  if(type==='encounterOpen'){
    const offer=availableOffer(state,id);
    if(!offer||offer.at!==action.site)return null;
    const witness=id==='inheritance'&&!hasGrowth(state);
    if(witness&&waterWitnessTimes(state).some(time=>Date.parse(time)>+date))return null;
    chronicle.events[id]={node:eventOf(id).start,trail:[],...(witness?{waterWitnessAt:at}:{})};
    markMeeting(chronicle,offer.at,at);
    return 'Đã bắt đầu '+eventOf(id).name+'.';
  }
  if(type==='exploreDiscover'){
    const place=placeOf(id);
    if(!place||!canDiscover(state,id)||Object.hasOwn(chronicle.places,id))return null;
    chronicle.places[id]=at;
    if(place.event&&!eventRecord(state,place.event)){
      const {start,nodes}=encounters[place.event];
      chronicle.events[place.event]={node:start,trail:[]};
      const speaker=nodes[start].speaker;
      if(speaker)markMeeting(chronicle,speaker,at);
    }
    return 'Đã ghi '+place.name+' vào Thiên Địa Ký.';
  }
  const event=eventOf(id);
  const record=eventRecord(state,id);
  if(!event||!record||record.node!==action.node)return null;
  const node=event.nodes[record.node];
  const choice=node.choices&&value(node.choices,action.choice);
  if(!choice||record.waterWitnessAt&&Date.parse(record.waterWitnessAt)>+date||(node.at??'forest')!==action.site||event.offer&&!node.at&&!Object.hasOwn(chronicle.places,event.place)||
      !canChooseEncounter(state,id,choice,date))return null;
  record.trail.push({node:record.node,choice:action.choice,at});
  record.node=choice.next;
  if(choice.bond)markMeeting(chronicle,choice.bond[0],at,choice.bond[1]);
  const reward=encounterReceipt(choice);
  if(reward)state.grants['encounter:'+id]??={type:'encounter',day:today(date),xp:0,stone:0,spirit:0,...reward};
  return event.name+' · '+choice.world;
}

const recordObject=obj=>obj!==null&&typeof obj==='object'&&!Array.isArray(obj);
const stamp=str=>typeof str==='string'&&str.length===24&&Number.isFinite(Date.parse(str));
export function validChronicle(state){
  const grants=Object.entries(state.grants).filter(([,grant])=>grant.type==='encounter');
  if(state.chronicle===undefined)return grants.length===0;
  const {places,events,npcs}=state.chronicle??{};
  if(!state.profile||![places,events,npcs].every(recordObject))return false;
  for(const [id,date] of Object.entries(places)){
    const place=placeOf(id);
    if(!place||!stamp(date)||(place.event&&!Object.hasOwn(events,place.event)))return false;
  }
  const rewards={},moments=new Map();
  for(const [id,record] of Object.entries(events)){
    const event=eventOf(id);
    const found=Object.keys(places).some(key=>placeOf(key).event===id);
    if(!event||!found&&!event.offer||
       !recordObject(record)||!Array.isArray(record.trail)||record.trail.length>=Object.keys(event.nodes).length)return false;
    const witness=Object.hasOwn(record,'waterWitnessAt');
    if(witness){
      if(id!=='inheritance'||!stamp(record.waterWitnessAt))return false;
      const evidence=waterWitnessTimes(state);
      if(!evidence||evidence.some(at=>!stamp(at)||Date.parse(at)>Date.parse(record.waterWitnessAt)))return false;
    }
    let current=event.start;
    for(const [index,step] of record.trail.entries()){
      const node=event.nodes[current];
      const choices=node.choices;
      if(!found&&!node.at)return false;
      if(!recordObject(step)||step.node!==current||!stamp(step.at)||!choices||!Object.hasOwn(choices,step.choice))return false;
      if(node.delay&&(!index||Date.parse(step.at)-Date.parse(record.trail[index-1].at)<node.delay))return false;
      if(id==='inheritance'){
        if(witness&&Date.parse(step.at)<Date.parse(record.waterWitnessAt))return false;
        if(step.choice==='water'&&!witness||step.choice==='release'&&witness)return false;
      }
      const branch=choices[step.choice];
      if(branch.proof&&!Object.hasOwn(state.grants,branch.proof))return false;
      current=branch.next;
      const reward=encounterReceipt(branch);
      if(reward)rewards['encounter:'+id]??=reward;
      if(branch.bond){
        const [npc,key]=branch.bond;
        if(npcs[npc]?.moments?.[key]!==step.at)return false;
        moments.set(npc+'/'+key,step.at);
      }
      if(branch.clues?.some(clue=>!Object.hasOwn(encounterClues,clue)))return false;
    }
    if(record.node!==current||!Object.hasOwn(event.nodes,current))return false;
    if(id==='inheritance'&&(!places.stream||!places.stele||!npcs.elder||found&&!record.trail.length))return false;
  }
  for(const id of Object.keys(events)){
    const event=eventOf(id);
    if(event.release&&event.offer&&!meetsCondition(state,event.offer.when))return false;
  }
  const visit=npcs.hermit?.moments?.['village-return'];
  if(visit!==undefined){
    if(!returnedHermit(state)||!stamp(visit))return false;
    moments.set('hermit/village-return',visit);
  }
  if(npcs.hermit?.first!==places.stream)return false;
  return Object.entries(npcs).every(([id,entry])=>Object.hasOwn(encounterResidents,id)&&recordObject(entry)&&stamp(entry.first)&&
    recordObject(entry.moments)&&Object.entries(entry.moments).every(([key,at])=>moments.get(id+'/'+key)===at))&&
    grants.length===Object.keys(rewards).length&&grants.every(([key,grant])=>Object.hasOwn(rewards,key)&&
      grant.loot===rewards[key].loot&&grant.find===rewards[key].find&&
      ['xp','stone','spirit'].every(resource=>grant[resource]===(rewards[key][resource]??0)));
}
