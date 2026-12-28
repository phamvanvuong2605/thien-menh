// Cửa duy nhất cho mọi thao tác đọc-sửa-ghi bản lưu, để hai cửa sổ không ghi đè lên nhau.
// Web Locks thôi chưa đủ: Chromium chuyển localStorage giữa các cửa sổ chậm hơn chuyển khóa, nên cửa sổ sau
// có thể nhận được khóa mà vẫn đọc phải bản cũ. Ở đây một giao dịch IndexedDB vừa xếp hàng các cửa sổ,
// vừa nhớ dấu của những lần ghi gần nhất. Bản lưu vẫn chỉ nằm trong localStorage; kho này không chứa dữ liệu người chơi.
import {SAVE_KEY,mark} from './storage.js';
const STORE='lan-ghi',KEEP=64;
const wrap=(message,cause)=>Object.assign(Error(message,{cause}),{gate:true});

export function saveGate({storage,locks=null,idb=null,patience=2000,opening=3000,now=()=>performance.now()}){
  let base=null,doubted='';
  const seen=()=>mark(storage.getItem(SAVE_KEY)??'');
  function open(){
    return base??=new Promise(done=>{
      if(!idb)return done(null);
      const late=setTimeout(()=>{base=null;done(null);},opening);
      const end=db=>{clearTimeout(late);if(!db)base=null;done(db);};
      try{
        const ask=idb.open(SAVE_KEY+'.khoa',1);
        ask.onupgradeneeded=()=>ask.result.createObjectStore(STORE);
        ask.onerror=()=>end(null);
        ask.onsuccess=()=>{
          const db=ask.result;
          db.onversionchange=()=>{db.close();base=null;};
          db.onclose=()=>{base=null;};
          end(db);
        };
      }catch{end(null);}
    });
  }
  // Mọi việc nằm trong chuỗi yêu cầu của một giao dịch ghi nên cửa sổ khác phải đợi tới khi nó khép lại.
  const through=(db,fn,settle)=>new Promise((done,fail)=>{
    const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE),start=now();
    let out,ran=false,wrong=null;
    const stop=error=>{wrong=error;try{tx.abort();}catch{fail(error);}};
    const look=()=>{const ask=store.get('dau');ask.onsuccess=()=>{try{step(Array.isArray(ask.result)?ask.result:[]);}catch(error){stop(error);}};};
    const step=past=>{
      const main=seen(),last=past.at(-1);
      // Dấu lạ là do bản cũ của trò chơi hoặc một lần tắt máy: chính bản lưu là sự thật. Dấu cũ là cửa sổ này chưa kịp thấy lần ghi sau.
      if(past.length&&main!==last&&past.includes(main)){
        if(now()-start<patience)return look();
        // Trang vừa mở, hoặc hỏi lại lần hai mà vẫn vậy: lần ghi sau đã không còn trên máy.
        const doubt=main+'>'+last;
        if(!settle&&doubted!==doubt){doubted=doubt;throw wrap('Cửa sổ khác vừa lưu và cửa sổ này chưa kịp cập nhật. Chưa có gì được ghi. Hãy thử lại.');}
      }
      ran=true;out=fn();
      const next=seen();
      if(next!==last)store.put([...past.filter(m=>m!==main&&m!==next),main,...(next===main?[]:[next])].slice(-KEEP),'dau');
    };
    // Việc đã làm xong mà không ghi nổi dấu thì vẫn là xong: lần sau gặp dấu lạ và tin vào bản lưu.
    tx.oncomplete=()=>done(out);
    tx.onabort=tx.onerror=()=>{if(wrong)fail(wrong);else if(ran)done(out);else fail(wrap('Trình duyệt chưa mở được khóa lưu. Chưa có gì được ghi. Hãy thử lại.',tx.error));};
    look();
  });
  const enter=async(fn,settle,held)=>{
    for(let turn=0;;turn++){
      const db=await open();
      if(!db)break;
      let ran=false;
      try{return await through(db,()=>{ran=true;return fn();},settle);}
      catch(error){
        // Kho bị đóng giữa chừng: mở lại một lần, miễn là chưa làm gì.
        if(ran||error.gate&&!error.cause||turn)throw error;
        base=null;
      }
    }
    // Có Web Locks mà không có kho: chỉ thu hẹp được khe đọc phải bản cũ bằng cách chờ một nhịp.
    if(held){await new Promise(done=>setTimeout(done,150));return fn();}
    throw wrap('Trình duyệt này không cho khóa bản lưu nên hai cửa sổ có thể ghi đè lên nhau. Chưa có gì được ghi. Hãy cho phép trang lưu dữ liệu, hoặc mở bằng Chrome, Edge hay Firefox.');
  };
  // settle: dùng một lần lúc mở trang, khi bản đọc được chắc chắn là bản trên máy.
  return (fn,{settle=false,ifFree=false}={})=>{
    const held=typeof locks==='function'?locks():locks;
    if(!held)return enter(fn,settle,false);
    if(ifFree)return held.request(SAVE_KEY,{ifAvailable:true},lock=>lock?enter(fn,settle,true):undefined);
    return held.request(SAVE_KEY,()=>enter(fn,settle,true));
  };
}
