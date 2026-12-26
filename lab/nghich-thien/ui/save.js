// Ký ức riêng của phòng thử. Không dùng chung khóa với bản lưu Thiên Mệnh.
import {FACTS,VOWS} from '../game/states.js';
export const KEY='thien-menh.lab.nghich-thien.v1';
const int=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d;
const attempt=r=>r&&typeof r==='object'&&Number.isFinite(r.closest)&&r.closest>=0?{state:int(r.state,0,2,0),closest:r.closest,respect:int(r.respect,0,3,0),handled:int(r.handled,0,9999,0),met:!!r.met,secs:Number.isFinite(r.secs)?r.secs:0,
  end:['left','felled','planted','cung'].includes(r.end)?r.end:'left',previous:null}:null;
export const DEFAULTS=Object.freeze({volume:.8,sound:false,calm:false,cue:false,light:false});
export function clean(raw){
  const o=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{},s=o.settings&&typeof o.settings==='object'?o.settings:{};
  return {v:1,state:int(o.state,0,2,0),trained:Array.isArray(o.trained)?['tinh','dap'].filter(id=>o.trained.includes(id)):[],facts:Array.isArray(o.facts)?Object.keys(FACTS).filter(id=>o.facts.includes(id)):[],
    vow:Object.hasOwn(VOWS,o.vow)?o.vow:null,asked:!!o.asked,falls:int(o.falls,0,1e6,0),memory:[0,1,2].map(i=>int(o.memory?.[i],0,2,0)),last:attempt(o.last),first:attempt(o.first),outcomes:Array.isArray(o.outcomes)?['planted','cung'].filter(x=>o.outcomes.includes(x)):[],met:!!o.met,faced:!!o.faced,lapse:int(o.lapse,1,2,null),
    settings:{volume:Number.isFinite(s.volume)?Math.max(0,Math.min(1,s.volume)):DEFAULTS.volume,sound:!!s.sound,calm:!!s.calm,cue:!!s.cue,light:!!s.light}};
}
export function load(store){try{return clean(JSON.parse(store.getItem(KEY)));}catch{return clean(null);}}
export function save(store,data){try{store.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
export function erase(store){try{store.removeItem(KEY);}catch{}}
