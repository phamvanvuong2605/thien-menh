// Khóa lưu RIÊNG cho Sổ dấu tích của Tây Lĩnh (TL2).
// TUYỆT ĐỐI KHÔNG đọc hay ghi vào khóa bản lưu của game chính.
import {RELIC_IDS} from './relics.js';

export const TL2_STORAGE_KEY='thien-menh.tay-linh';
const VERSION=1;

export function decodeRelicState(raw) {
  const seen=new Set();
  if(!raw||typeof raw!=='string')return seen;
  try{
    const data=JSON.parse(raw);
    if(!data||typeof data!=='object'||!Array.isArray(data.seen))return seen;
    for(const id of data.seen){
      if(typeof id==='string'&&RELIC_IDS.has(id))seen.add(id);
    }
  }catch{
    return new Set();
  }
  return seen;
}

export function encodeRelicState(seen) {
  const list=[];
  for(const id of seen){
    if(RELIC_IDS.has(id))list.push(id);
  }
  return JSON.stringify({version:VERSION,seen:list});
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
    storage.setItem(TL2_STORAGE_KEY,encodeRelicState(seen));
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
