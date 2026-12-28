// IndexedDB giả tối thiểu cho bài kiểm chạy bằng Node: đủ cho game/khoa-luu.js, không hơn.
// Một kho dùng chung, giao dịch ghi xếp hàng như chuẩn quy định, hủy thì trả lại như cũ.
// Trình duyệt trả lời bằng tác vụ riêng (setImmediate). Bài DOM giả chỉ chờ một nhịp nên mặc định trả lời ngay sau thao tác.
export function sharedIdb(later=queueMicrotask){
  const data=new Map();let line=Promise.resolve(),broken=false;
  const db={transaction(){
    const tx={},todo=[];let live=false,aborted=false,undo=null,pending=0,free;
    const run=fn=>live?fn():todo.push(fn);
    const ask=work=>{const r={};pending++;run(()=>later(()=>{if(aborted)return;r.result=work();r.onsuccess?.();pending--;settle();}));return r;};
    const settle=()=>{if(!pending&&!aborted){if(broken==='commit'){aborted=true;undo.forEach(([k,v])=>v===undefined?data.delete(k):data.set(k,v));tx.onabort?.();}else tx.oncomplete?.();free();}};
    line=line.then(()=>new Promise(done=>{free=done;live=true;undo=[['dau',data.get('dau')]];todo.forEach(f=>f());}));
    tx.objectStore=()=>({get:k=>ask(()=>data.get(k)),put:(v,k)=>ask(()=>{data.set(k,v);})});
    tx.abort=()=>{aborted=true;undo.forEach(([k,v])=>v===undefined?data.delete(k):data.set(k,v));later(()=>{tx.onabort?.();free();});};
    return tx;
  }};
  return {data,fail:x=>{broken=x;},open(){const r={};later(()=>{if(broken==='open')r.onerror?.();else{r.result=db;r.onsuccess?.();}});return r;}};
}
