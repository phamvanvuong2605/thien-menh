// IndexedDB giả cho bài kiểm chạy bằng Node: đủ cho game/kho-luu.js, không hơn. Chromium thật nằm trong tools/review-*.mjs.
// Giao dịch xếp hàng như chuẩn quy định; hủy hay hỏng lúc khép thì mọi ngăn trở lại y như trước.
// Trình duyệt trả lời bằng tác vụ riêng (setImmediate). Bài DOM giả chỉ chờ một nhịp nên mặc định trả lời ngay sau thao tác.
import {isSaveKey} from '../game/storage.js';
const named=(name,text)=>Object.assign(Error(text),{name});
export function sharedIdb(later=queueMicrotask){
  let stores=null,line=Promise.resolve(),version=0;
  // fail: 'open' không mở được, 'commit' hỏng lúc khép. limit: số ký tự kho chứa được. cancel(n): có hủy ngay sau lần put thứ n không.
  // gate: lời hứa giữ mọi giao dịch chưa bắt đầu. waiting: số giao dịch ghi đang xếp hàng.
  const idb={fail:null,limit:Infinity,cancel:()=>false,gate:null,puts:0,commits:0,waiting:0,links:new Set(),
    get data(){return stores?.o??new Map();},get meta(){return stores?.phien?.get('nay');},
    drop(){for(const l of [...idb.links])l.shut();stores=null;version=0;}};
  const size=()=>[...stores.o].reduce((n,[k,v])=>n+k.length+v.length,0);
  const connect=()=>{
    let open=true;
    const db={createObjectStore(name){stores[name]=new Map();},close(){open=false;idb.links.delete(link);},transaction};
    const link={change(){db.onversionchange?.();},shut(){open=false;idb.links.delete(link);later(()=>db.onclose?.());}};
    idb.links.add(link);
    function transaction(names,mode='readonly'){
      if(!open)throw named('InvalidStateError','Kết nối đã đóng.');
      const tx={error:null},todo=[],writes=mode==='readwrite';let live=false,over=false,undo=null,pending=0,free=()=>{};
      if(writes)idb.waiting++;
      const back=error=>{if(over)return;over=true;for(const [n,m] of undo??[])stores[n]=m;tx.error=error;later(()=>{tx.onabort?.();free();});};
      const settle=()=>later(()=>{
        if(pending||over)return;
        if(writes&&idb.fail==='commit')return back(named('UnknownError','hỏng'));
        if(writes&&size()>idb.limit)return back(named('QuotaExceededError','đầy'));
        over=true;if(writes)idb.commits++;tx.oncomplete?.();free();
      });
      const ask=work=>{
        if(over)throw named('TransactionInactiveError','Giao dịch đã xong.');
        const r={};pending++;
        const go=()=>later(()=>{if(over)return;r.result=work();r.onsuccess?.();pending--;settle();});
        live?go():todo.push(go);
        return r;
      };
      line=line.then(()=>idb.gate).then(()=>new Promise(done=>{
        free=done;if(writes)idb.waiting--;
        if(over)return done();
        live=true;undo=Object.entries(stores).map(([n,m])=>[n,new Map(m)]);
        todo.length?todo.forEach(f=>f()):settle();
      }));
      const change=f=>{if(!writes)throw named('ReadOnlyError','Giao dịch chỉ đọc.');return ask(f);};
      tx.objectStore=n=>({get:k=>ask(()=>stores[n].get(k)),getAll:()=>ask(()=>[...stores[n].values()]),getAllKeys:()=>ask(()=>[...stores[n].keys()]),
        put(v,k){const r=change(()=>{stores[n].set(k,structuredClone(v));});if(idb.cancel(++idb.puts))tx.abort();return r;},
        delete:k=>change(()=>{stores[n].delete(k);})});
      tx.abort=()=>{if(over)throw named('InvalidStateError','Giao dịch đã xong.');back(null);};
      return tx;
    }
    return db;
  };
  idb.open=(name,wanted=version||1)=>{
    const r={};
    later(()=>{
      if(idb.fail==='open'){r.error=Error('không mở được');return r.onerror?.();}
      if(wanted<version){r.error=named('VersionError','kho mới hơn');return r.onerror?.();}
      // Nâng phiên bản: báo mọi kết nối cũ, như trình duyệt. Bài kiểm chỉ có bên cũ chịu đóng.
      if(wanted>version)for(const l of [...idb.links])l.change();
      r.result=connect();
      if(wanted>version){const oldVersion=version;version=wanted;stores??={};r.onupgradeneeded?.({oldVersion});}
      r.onsuccess?.();
    });
    return r;
  };
  return idb;
}
// localStorage giả, có hạn mức tùy chọn.
export function localBox(seed=[],quota=Infinity){
  const data=new Map(seed);
  return {data,get length(){return data.size;},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,removeItem:k=>void data.delete(k),
    setItem(k,v){v=String(v);if([...data].reduce((n,[a,b])=>n+(a===k?0:a.length+b.length),k.length+v.length)>quota)throw named('QuotaExceededError','đầy');data.set(k,v);}};
}
// Nhìn cả hai nơi như một: trước lần mở đầu là các ô localStorage cũ, sau đó là kho. Ghi vào đây là đóng vai một cửa sổ khác.
export function wholeBox(idb){
  const local=localBox(),there=k=>isSaveKey(k)&&idb.meta;
  return {local,idb,getItem:k=>there(k)?idb.data.get(k)??null:local.getItem(k),
    setItem(k,v){if(!there(k))return local.setItem(k,v);idb.data.set(k,String(v));idb.meta.rev++;},
    removeItem(k){if(!there(k))return local.removeItem(k);idb.data.delete(k);idb.meta.rev++;}};
}
