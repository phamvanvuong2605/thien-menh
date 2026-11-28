import {encounterClues,encounterResidents,encounters,explorationPlaces} from './content.js';
import {character} from './character.js';
import {today} from './tasks.js';
import {markMeeting,meetInVillage,returnedHermit} from './relationships.js';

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

export function pendingWith(state,resident){
  return Object.keys(chronicleOf(state).events).filter(id=>{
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

const predicates={
  focus:(state,seconds)=>state.seconds>=seconds,
  realm:(state,id)=>state.realm?.id===id,
  wisdom:(state,rating)=>character(state).attributes['Trí tuệ']>=rating,
  milestone:state=>Object.values(state.grants).some(grant=>grant.type==='milestone'&&grant.xp>0),
  clue:(state,id)=>knownClues(state).has(id)
};
export function meetsCondition(state,condition){
  if(!condition)return true;
  return condition.some(clause=>Object.entries(clause).every(([key,arg])=>value(predicates,key)?.(state,arg)));
}

export function canDiscover(state,id){
  const place=placeOf(id);
  if(!place)return false;
  if(!Object.hasOwn(chronicleOf(state).places,id))return meetsCondition(state,place.when);
  return !place.event||encounters[place.event].revisit==='read'||!!eventNode(state,place.event).choices;
}
export const explorationActions=new Set(['exploreDiscover','encounterChoose','meetResident']);

export function applyExploration(state,action,date){
  const {type,id}=action;
  if(state.battle&&type!=='meetResident')return null;
  const chronicle=state.chronicle??=structuredClone(empty);
  const at=date.toISOString();
  if(type==='meetResident')return meetInVillage(state,chronicle,id,at);
  if(type==='exploreDiscover'){
    const place=placeOf(id);
    if(!place||!canDiscover(state,id)||Object.hasOwn(chronicle.places,id))return null;
    chronicle.places[id]=at;
    if(place.event){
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
  if(!choice||(node.at??'forest')!==action.site||!meetsCondition(state,choice.when))return null;
  record.trail.push({node:record.node,choice:action.choice,at});
  record.node=choice.next;
  if(choice.bond)markMeeting(chronicle,choice.bond[0],at,choice.bond[1]);
  if(choice.reward)state.grants['encounter:'+id]??={type:'encounter',day:today(date),xp:0,stone:0,spirit:0,...choice.reward};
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
    if(!event||!Object.entries(places).some(([key])=>placeOf(key).event===id)||
       !recordObject(record)||!Array.isArray(record.trail)||record.trail.length>=Object.keys(event.nodes).length)return false;
    let current=event.start;
    for(const step of record.trail){
      const choices=event.nodes[current].choices;
      if(!recordObject(step)||step.node!==current||!stamp(step.at)||!choices||!Object.hasOwn(choices,step.choice))return false;
      const branch=choices[step.choice];
      current=branch.next;
      if(branch.reward)rewards['encounter:'+id]??=branch.reward;
      if(branch.bond){
        const [npc,key]=branch.bond;
        if(npcs[npc]?.moments?.[key]!==step.at)return false;
        moments.set(npc+'/'+key,step.at);
      }
      if(branch.clues?.some(clue=>!Object.hasOwn(encounterClues,clue)))return false;
    }
    if(record.node!==current||!Object.hasOwn(event.nodes,current))return false;
  }
  const visit=npcs.hermit?.moments?.['village-return'];
  if(visit!==undefined){
    if(!returnedHermit(state)||!stamp(visit))return false;
    moments.set('hermit/village-return',visit);
  }
  if(npcs.hermit?.first!==places.stream)return false;
  return Object.entries(npcs).every(([id,entry])=>Object.hasOwn(encounterResidents,id)&&recordObject(entry)&&stamp(entry.first)&&
    recordObject(entry.moments)&&Object.entries(entry.moments).every(([key,at])=>moments.get(id+'/'+key)===at))&&
    grants.length===Object.keys(rewards).length&&grants.every(([key,grant])=>Object.hasOwn(rewards,key)&&grant.loot===undefined&&
      ['xp','stone','spirit'].every(resource=>grant[resource]===(rewards[key][resource]??0)));
}
