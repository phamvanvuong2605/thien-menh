// Khóa lưu RIÊNG cho Sổ dấu tích và tùy chọn âm thanh của Tây Lĩnh (TL2).
// TUYỆT ĐỐI KHÔNG đọc hay ghi vào khóa bản lưu của game chính.
import {RELIC_IDS} from './relics.js';

export const TL2_STORAGE_KEY='thien-menh.tay-linh';
const VERSION=1;

function parseRaw(raw) {
  if(!raw||typeof raw!=='string')return null;
  try{
    const data=JSON.parse(raw);
    return data&&typeof data==='object'?data:null;
  }catch{
    return null;
  }
}

export function decodeRelicState(raw) {
  const seen=new Set();
  const data=parseRaw(raw);
  if(!data||!Array.isArray(data.seen))return seen;
  for(const id of data.seen){
    if(typeof id==='string'&&RELIC_IDS.has(id))seen.add(id);
  }
  return seen;
}

export function decodeAudioMuted(raw) {
  const data=parseRaw(raw);
  if(!data||typeof data.audioMuted!=='boolean')return null;
  return data.audioMuted;
}

export function encodeRelicState(seen,audioMuted=null) {
  const list=[];
  for(const id of seen){
    if(RELIC_IDS.has(id))list.push(id);
  }
  const payload={version:VERSION,seen:list};
  if(typeof audioMuted==='boolean')payload.audioMuted=audioMuted;
  return JSON.stringify(payload);
}

export function markRelicSeen(seen,id) {
  const next=new Set(seen);
  if(RELIC_IDS.has(id))next.add(id);
  return next;
}

export function readRelicState(storage) {
  try{
    return decodeRelicState(storage.getItem(TL2_STORAGE_KEY));
  }catch{
    return new Set();
  }
}

export function writeRelicState(storage,seen) {
  try{
    const existingMuted=decodeAudioMuted(storage.getItem(TL2_STORAGE_KEY));
    storage.setItem(TL2_STORAGE_KEY,encodeRelicState(seen,existingMuted));
    return true;
  }catch{
    return false;
  }
}

export function readAudioMuted(storage) {
  try{
    return decodeAudioMuted(storage.getItem(TL2_STORAGE_KEY));
  }catch{
    return null;
  }
}

export function writeAudioMuted(storage,muted) {
  try{
    const existingSeen=decodeRelicState(storage.getItem(TL2_STORAGE_KEY));
    storage.setItem(TL2_STORAGE_KEY,encodeRelicState(existingSeen,Boolean(muted)));
    return true;
  }catch{
    return false;
  }
}

export function readBrowserRelicState() {
  if(typeof globalThis.localStorage==='undefined')return new Set();
  return readRelicState(globalThis.localStorage);
}

export function writeBrowserRelicState(seen) {
  if(typeof globalThis.localStorage==='undefined')return false;
  return writeRelicState(globalThis.localStorage,seen);
}

export function readBrowserAudioMuted() {
  if(typeof globalThis.localStorage==='undefined')return null;
  return readAudioMuted(globalThis.localStorage);
}

export function writeBrowserAudioMuted(muted) {
  if(typeof globalThis.localStorage==='undefined')return false;
  return writeAudioMuted(globalThis.localStorage,muted);
}
