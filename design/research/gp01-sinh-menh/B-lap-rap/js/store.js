// Tự lưu của Lab lắp ráp: IndexedDB riêng ("gp01-B-lap-rap"), KHÔNG dùng localStorage hay khoá bản lưu của game.
const DB='gp01-B-lap-rap';
function open(){return new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function tx(mode,fn){const db=await open();return new Promise((res,rej)=>{const t=db.transaction('kv',mode),s=t.objectStore('kv');const out=fn(s);t.oncomplete=()=>res(out&&out.result);t.onerror=()=>rej(t.error);});}
export const put=(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>{});
export const get=k=>tx('readonly',s=>s.get(k)).catch(()=>undefined);
export const del=k=>tx('readwrite',s=>s.delete(k)).catch(()=>{});
export const keys=()=>tx('readonly',s=>s.getAllKeys()).catch(()=>[]);
// Kênh giữa Xưởng bộ phận và Lab lắp ráp (cùng nguồn gốc).
export const channel=()=>('BroadcastChannel' in self)?new BroadcastChannel('gp01-B'):{postMessage(){},set onmessage(f){}};
