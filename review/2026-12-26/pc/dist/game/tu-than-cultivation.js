// Hành công: infer travel abilities from witnessed, chosen events, never from
// tasks, diary, elapsed days or a new reward. The only new save field is a
// voluntary bookmark. The task text is not duplicated into it.
import {explorationPlaces} from './content.js';
import {canDiscover} from './exploration.js';
import {safeId} from './tasks.js';
import {canLinkFocus} from './focus.js';

export const cultivationActions=new Set(['retreatSet','retreatClear']);

// Each clue is a branch of the trail, not a personality or task category.
// In particular, a voluntary refusal is as valid a field decision as accepting.
export const trailVoices=Object.freeze({
  rootblade:'iron',bladecliff:'iron',stream:'water',stele:'water',
  stillbridge:'water',sluice:'water',injured:'wood',oldpage:'wood',
  dewbank:'wood',herbs:'wood',quiet:'wood'
});
export const visited=(s,key)=>typeof key==='string'&&Object.hasOwn(explorationPlaces,key)&&
  Object.hasOwn(s.chronicle?.places??{},key);
export function fieldChoice(s,key){
  if(!visited(s,key))return false;
  const event=explorationPlaces[key].event;
  if(!event)return false;
  const trail=s.chronicle?.events?.[event]?.trail;
  // Inheritance begins with an offer in the village, not a step in the grove.
  return Array.isArray(trail)&&trail.some(step=>event!=='inheritance'||step.node!=='council');
}
export function fieldSkills(s){
  const known=Object.keys(trailVoices).filter(key=>visited(s,key));
  const lessons=known.filter(key=>fieldChoice(s,key));
  const voices=[...new Set(lessons.map(id=>trailVoices[id]))];
  return {known,lessons,voices,wind:voices.length>0,back:voices.length>=2};
}

// Only eligible authored sites. A hint is sensory rather than a quest spoiler.
// Prioritize intact paths in other branches, then lesser available discoveries.
const order=['stream','bladecliff','oldpage','stillbridge','stele','injured','dewbank','rootblade','herbs','quiet','sluice'];
export function windRoutes(s){
  const {wind,voices}=fieldSkills(s);
  if(!wind)return ['rootblade'];
  const leads=order.filter(key=>canDiscover(s,key)&&(!visited(s,key)||
    (explorationPlaces[key].event&&!fieldChoice(s,key))));
  return leads.sort((a,b)=>Number(voices.includes(trailVoices[a]))-Number(voices.includes(trailVoices[b])));
}
export function canTravel(s,place,mode){
  if(typeof place!=='string'||!Object.hasOwn(trailVoices,place)||s.groveBattle||s.battle||!canDiscover(s,place))return false;
  if(mode==='back')return Boolean(s.retreat?.place===place&&fieldSkills(s).back&&visited(s,place));
  if(mode!=='wind')return false;
  return windRoutes(s).includes(place)||(visited(s,place)&&fieldSkills(s).wind);
}
export function validCultivation(s){
  const r=s.retreat;
  if(r===undefined)return true;
  // A closed/deleted task must never invalidate a save or resurrect private
  // text. Resolve the ID against current tasks only, fall back to free focus.
  return Boolean(s.profile&&r&&Object.getPrototypeOf(r)===Object.prototype&&
    Object.keys(r).length===2&&Object.hasOwn(r,'place')&&Object.hasOwn(r,'task')&&
    typeof r.place==='string'&&fieldSkills(s).back&&visited(s,r.place)&&
    (r.task===''||safeId(r.task)));
}
export function applyCultivation(s,a,d=new Date()){
  if(a.type==='retreatClear'){
    if(!s.retreat)return null;
    delete s.retreat;
    return 'Đã tháo thẻ trúc. Đường qua rừng vẫn còn.';
  }
  if(a.type!=='retreatSet')throw Error('Thao tác Hành công không hợp lệ.');
  if(s.battle||s.groveBattle)throw Error('Hãy rời trận trước khi đặt chỗ tĩnh tu.');
  const {place,task=''}=a;
  if(typeof place!=='string'||!fieldSkills(s).back||!visited(s,place))
    throw Error('Hãy chọn nơi đã ghé sau khi học Hồi Bộ.');
  if(task!==''&&(!safeId(task)||!canLinkFocus(s,s.tasks.find(t=>t.id===task),d)))
    throw Error('Việc này đã xong hoặc ngoài lịch hôm nay. Chọn việc khác hoặc tĩnh tu tự do.');
  if(s.retreat?.place===place&&s.retreat.task===task)return null;
  s.retreat={place,task};
  return 'Hồi Bộ · Đã đặt thẻ trúc tại '+explorationPlaces[place].name+'.';
}
