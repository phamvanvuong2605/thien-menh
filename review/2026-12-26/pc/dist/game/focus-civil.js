// Civil time is reporting metadata, not a replacement grant or task occurrence.
// Only confirmed, observed timer intervals can be attributed to an exact day.
import {today,validDay} from './tasks.js';

const MAX_DAYS=32,MAX_MS=7200000;
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const zone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
const shape=(x,keys)=>object(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
const validRows=(rows,k,max,n,minCount)=>Array.isArray(rows)&&rows.length>=minCount&&rows.length<=MAX_DAYS&&
  rows.every((x,i)=>shape(x,['day',k])&&validDay(x.day)&&(!i||rows[i-1].day<x.day)&&integer(x[k],1,max))&&
  rows.reduce((sum,x)=>sum+x[k],0)===n;

export function startCivil(){return {zone:zone(),days:[]};}

export function validCivilTimer(t){
  const x=t.workDays;
  return x===undefined||t.phase==='focus'&&shape(x,['zone','days'])&&typeof x.zone==='string'&&
    /^[A-Za-z0-9_+./-]{1,100}$/.test(x.zone)&&validRows(x.days,'ms',MAX_MS,t.elapsed,0);
}

// The caller has verified this is a checkpoint we trust. Do not distribute the
// interval up to 'now' if the planned cap was hit sooner.
export function accrueCivil(t,delta){
  if(t.workDays===undefined||!delta)return;
  if(t.workDays.zone!==zone()){delete t.workDays;return;}
  const days=t.workDays.days;
  for(let at=t.at,end=at+delta;at<end;){
    const d=new Date(at),day=today(d);
    const next=new Date(at);
    next.setHours(24,0,0,0);
    const until=Math.min(end,+next);
    if(!validDay(day)||!(until>at)){delete t.workDays;return;}
    const tail=days.at(-1);
    if(tail?.day===day)tail.ms+=until-at;
    else{
      if(days.length>=MAX_DAYS||tail?.day>day){delete t.workDays;return;}
      days.push({day,ms:until-at});
    }
    at=until;
  }
}

export function confirmedCivil(t,seconds,day,{extra=0,extraSec=0,cut=0}={}){
  if(!t.workDays||t.workDays.zone!==zone()||extra||extraSec||cut||
    t.workDays.days.some(x=>x.day>day))return undefined;
  let summed=0;
  const rows=t.workDays.days.flatMap(({day,ms})=>{
    const before=Math.floor(summed/1000);
    summed+=ms;
    const s=Math.floor(summed/1000)-before;
    return s?[{day,seconds:s}]:[];
  });
  return validRows(rows,'seconds',7200,seconds,1)?rows:undefined;
}

export function validCivilGrant(g){
  return g.civil===undefined||!(g.extra||g.extraSec||g.cut)&&integer(g.seconds,1,7200)&&
    validRows(g.civil,'seconds',7200,g.seconds,1)&&
    g.civil.every(x=>x.day<=g.day);
}

export function civilFocus(g){
  return g.civil??[{day:g.day,seconds:g.seconds??(g.minutes===undefined?null:g.minutes*60)}];
}
