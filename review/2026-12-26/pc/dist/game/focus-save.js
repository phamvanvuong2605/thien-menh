import {validCivilGrant,validCivilTimer} from './focus-civil.js';
import {safeId,smallText,validDay} from './tasks.js';
import {explorationPlaces} from './encounter-data.js';
import {learnedMethod} from './dao-state.js';

// A session origin is a canonical visited place, not an address or a mutable bookmark.
export const visitedFocusOrigin=(s,id)=>typeof id==='string'&&Object.hasOwn(explorationPlaces,id)&&
  Boolean(explorationPlaces[id].event)&&Object.hasOwn(s.chronicle?.places??{},id);

const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
export function validFocusOrigin(s){
  const t=s.timer;
  return t?.origin===undefined||(t.phase==='focus'&&t.status!==undefined&&visitedFocusOrigin(s,t.origin));
}
export function recoverFocusOrigin(s){
  // Remove only the optional presentation field, never repair the timer itself.
  if(object(s.timer)&&!validFocusOrigin(s))delete s.timer.origin;
}
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const timestamp=n=>int(n,1,8640000000000000);
const mode=value=>['pomodoro','continuous'].includes(value);

export function validateFocus(s,check){
  const t=s.timer,p=s.focusPlan;
  check(p===undefined||(object(p)&&mode(p.mode)&&int(p.rest,1,30)));
  if(t===null)return;
  check(object(t)&&safeId(t.id)&&['focus','rest'].includes(t.phase)&&timestamp(t.end)&&int(t.duration,1,t.phase==='focus'?120:30));
  check(t.method===undefined||(t.phase==='focus'&&t.status!==undefined&&learnedMethod(s,t.method)));
  check(validFocusOrigin(s));
  check(validCivilTimer(t));
  if(t.status===undefined)return; // Timer saved by 0.2.7. It migrates to a review, never to a grant.
  const limit=(t.phase==='focus'&&t.mode==='continuous'?120:t.duration)*60000;
  check(mode(t.mode)&&['running','paused','review'].includes(t.status)&&timestamp(t.at)&&int(t.elapsed,0,limit)&&
    int(t.uncertain,0,limit-t.elapsed)&&
    (t.status==='running'?safeId(t.owner)&&t.end===t.at+limit-t.elapsed:t.owner==='')&&
    (t.status==='review'?t.phase==='focus'&&timestamp(t.finished):t.finished===undefined&&t.uncertain===0)&&
    (t.linked===null||t.phase==='focus'&&object(t.linked)&&safeId(t.linked.id)&&smallText(t.linked.title,100)&&
      validDay(t.linked.day)&&(t.linked.cycle==='all'||validDay(t.linked.cycle))&&typeof t.linked.minutes==='boolean'));
}
export function validFocusGrant(g){
  if(!validCivilGrant(g))return false;
  if(g.seconds===undefined)return g.linkedDay===undefined&&g.planned===undefined&&g.extraSec===undefined&&g.cut===undefined&&g.next===undefined&&(g.minutes===undefined||int(g.minutes,1,120));
  if(g.planned!==undefined&&(!int(g.planned,1,120)||g.mode==='pomodoro'&&g.seconds+(g.cut??0)*60>g.planned*60))return false;
  if(g.cut!==undefined&&(!int(g.cut,1,120)||g.seconds+g.cut*60>7200||g.planned===undefined))return false;
  if(g.extraSec!==undefined&&(!int(g.extraSec,1,59)||g.extra*60+g.extraSec>g.seconds||g.planned===undefined))return false;
  if(g.linkedDay!==undefined&&(!validDay(g.linkedDay)||!g.task||g.planned===undefined))return false;
  if(g.next!==undefined&&(!smallText(g.next,120)||!g.next.trim()||!g.task||g.planned===undefined))return false;
  return int(g.seconds,1,7200)&&g.minutes===Math.floor(g.seconds/60)&&
    int(g.freeMinutes,0,g.minutes)&&g.applied===g.minutes-g.freeMinutes&&int(g.extra,0,g.minutes)&&mode(g.mode)&&
    int(g.linkedXp,0,750)&&int(g.linkedSpirit,0,135)&&int(g.linkedStone,0,130)&&g.stone===0&&
    (g.task===undefined?g.applied===0:safeId(g.task)&&smallText(g.taskTitle,100)&&typeof g.timeTask==='boolean');
}
