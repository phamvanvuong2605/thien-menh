// Kho giữ bản lưu: một nguồn duy nhất trong IndexedDB.
// Mỗi thao tác chạy trong một giao dịch ghi: nạp các ô vào bản nháp, áp luật của game/storage.js lên bản nháp,
// rồi ghi mọi ô đã đổi cùng số phiên bản. Giao dịch khép lại mới là xong; bị hủy thì không để lại gì, kể cả trong bộ nhớ.
// Các ô localStorage của bản trò chơi cũ chỉ được đọc, không bao giờ bị sửa hay xóa ở đây.
import {SAVE_KEY,carry,isFull,isSaveKey,keepAside,mark,sideCopies,usable} from './storage.js';
import {today} from './tasks.js';
// Số giao thức ghi. Tăng khi luật ghi đổi: trình duyệt sẽ đóng kho ở cửa sổ chạy luật cũ và không cho nó mở lại.
// 1: chưa có mã đời. 2: mọi lần thay tiến trình đều đổi mã đời.
const PROTOCOL=2;
const NAME='thien-menh.kho',DATA='o',META='phien',NOTE='thien-menh.du-phong';
// Mốc nhỏ trong localStorage: đã chuyển sang kho nào, ngày nào. Để nhận ra lúc kho bị trình duyệt xóa mất.
export const MOVED='thien-menh.da-chuyen';
const stop=(message,cause)=>Object.assign(Error(message,{cause}),{vault:true});
const NEWER='Thiên Mệnh đã được cập nhật ở một cửa sổ khác. Chưa có gì được ghi. Hãy tải lại trang này.';
const CLOSED='Trình duyệt chưa mở được kho lưu. Chưa có gì được ghi. Hãy đóng bớt cửa sổ Thiên Mệnh rồi tải lại trang.';

// Bản nháp có đúng ba hàm mà game/storage.js cần. "tight" dùng khi máy đã hết chỗ: 1 là chỉ bản chính được dài thêm,
// 2 là tổng cộng không được dài thêm. Ghi chú về chính chuyện hết chỗ thì không tính, để còn báo được cho người chơi.
export function draft(from,tight=0){
  const free=k=>k===NOTE||tight===1&&k===SAVE_KEY;
  const data=new Map(from),cost=k=>free(k)||!data.has(k)?0:k.length+data.get(k).length;
  let size=0;
  for(const k of data.keys())size+=cost(k);
  const limit=tight?size:Infinity;
  return {data,changedHands:false,
    replaced(){this.changedHands=true;},
    getItem:k=>data.get(k)??null,
    removeItem(k){size-=cost(k);data.delete(k);},
    setItem(k,v){
      v=String(v);
      const next=size-cost(k)+(free(k)?0:k.length+v.length);
      if(next>limit)throw Object.assign(Error('Bộ nhớ trình duyệt đã đầy.'),{name:'QuotaExceededError'});
      data.set(k,v);size=next;
    }};
}
const same=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);
const collect=source=>{
  const found=new Map();
  for(let i=0;i<source.length;i++){const k=source.key(i);if(isSaveKey(k))found.set(k,source.getItem(k));}
  return found;
};

export function saveVault({idb,source,channel=null,waiting=8000,changed=()=>{}}){
  // view: các ô ở lần ghi gần nhất mà cửa sổ này biết. Chỉ để đọc và hiển thị; mọi thao tác ghi đều so lại số phiên bản.
  let db=null,joining=null,map=new Map(),meta=null;
  const kho={trouble:'',notice:'',since:'',
    // Mã đời của tiến trình đang giữ: đổi mỗi khi bản chính bị thay bằng một tiến trình khác, không đổi khi chơi tiếp.
    get era(){return meta?.era??'';},
    getItem:k=>map.get(k)??null,
    setItem(){throw Error('Bản lưu chỉ được ghi qua kho.');},
    removeItem(){throw Error('Bản lưu chỉ được ghi qua kho.');}};
  const adopt=(next,at)=>{if(meta&&at.id===meta.id&&at.rev<meta.rev)return;map=next;meta=at;};

  const open=()=>new Promise((done,fail)=>{
    if(!idb)return fail(stop(CLOSED));
    let over=false;
    const late=setTimeout(()=>{over=true;fail(stop(CLOSED));},waiting);
    const ask=idb.open(NAME,PROTOCOL);
    ask.onupgradeneeded=event=>{if(event.oldVersion<1){ask.result.createObjectStore(DATA);ask.result.createObjectStore(META);}};
    ask.onerror=()=>{
      clearTimeout(late);
      const newer=ask.error?.name==='VersionError';
      fail(Object.assign(stop(newer?NEWER:CLOSED,ask.error),{newer}));
    };
    ask.onsuccess=()=>{
      clearTimeout(late);
      const base=ask.result;
      if(over)return base.close();
      base.onversionchange=()=>{base.close();if(db===base)db=null;};
      base.onclose=()=>{if(db===base)db=null;};
      done(base);
    };
  });
  // Một giao dịch trên cả hai ngăn. "work" chạy khi tới lượt và đã biết phiên bản hiện hành.
  const within=(base,mode,work)=>new Promise((done,fail)=>{
    let tx,out,wrong=null,began=false;
    try{tx=base.transaction([DATA,META],mode,{durability:'strict'});}
    catch(error){return fail(Object.assign(stop(CLOSED,error),{closed:true}));}
    const cancel=error=>{wrong??=error;try{tx.abort();}catch{}};
    const safely=fn=>value=>{try{fn(value);}catch(error){cancel(error);}};
    const late=setTimeout(()=>{if(!began)cancel(stop('Kho lưu đang bận ở cửa sổ khác. Chưa có gì được ghi. Hãy thử lại.'));},waiting);
    tx.oncomplete=()=>{clearTimeout(late);done(out);};
    tx.onabort=()=>{
      clearTimeout(late);
      // Trình duyệt hủy giữa chừng thì lệnh kế tiếp ném lỗi "giao dịch đã xong": đó là hệ quả, không phải lý do để nói với người chơi.
      const own=wrong&&!['TransactionInactiveError','InvalidStateError','AbortError'].includes(wrong.name);
      fail(own?wrong:isFull(tx.error)?tx.error:stop('Trình duyệt đã hủy lần ghi này. Chưa có gì được ghi. Hãy thử lại.',tx.error??wrong));
    };
    const ask=tx.objectStore(META).get('nay');
    ask.onsuccess=safely(()=>{began=true;work(tx,ask.result??null,value=>{out=value;},safely);});
  });
  const load=(tx,safely,then)=>{
    const box=tx.objectStore(DATA),keys=box.getAllKeys();
    keys.onsuccess=()=>{const all=box.getAll();all.onsuccess=safely(()=>then(new Map(keys.result.map((k,i)=>[k,all.result[i]]))));};
  };
  const put=(tx,before,after,next)=>{
    const box=tx.objectStore(DATA);
    for(const [k,v] of after)if(before.get(k)!==v)box.put(v,k);
    for(const k of before.keys())if(!after.has(k))box.delete(k);
    tx.objectStore(META).put(next,'nay');
  };
  const tell=()=>{try{channel?.postMessage(meta.rev);}catch{}};

  // Lần đầu: chép nguyên mọi ô cũ sang rồi đọc lại đối chiếu, tất cả trong một giao dịch.
  // Những lần sau: bản trò chơi cũ mở cùng địa chỉ có thể vừa ghi tiếp vào localStorage; phần ấy không được bỏ rơi.
  async function settle(base){
    const old=collect(source),main=old.get(SAVE_KEY)??'',origin=mark(main),beside=sideCopies(draft(old)),sides=mark(beside.join('\n')),flag=source.getItem(MOVED);
    let wrote=false,notice='';
    const stay=()=>within(base,'readonly',(tx,at,finish,safely)=>load(tx,safely,held=>finish(at?[held,at]:null)));
    const found=await within(base,'readwrite',(tx,at,finish,safely)=>load(tx,safely,held=>{
      const copy=(before,next,cells=old)=>{
        wrote=true;put(tx,before,cells,next);
        load(tx,safely,now=>{if(!same(now,cells))throw stop('Kho lưu không giữ đúng dữ liệu vừa chép sang. Dữ liệu cũ còn nguyên.');finish([now,next]);});
      };
      if(!at){
        if(flag)notice='lost';
        return copy(held,{id:crypto.randomUUID(),rev:1,imported:1,origin,sides,era:crypto.randomUUID()});
      }
      const other=at.origin!==origin,turned=at.sides!==undefined&&at.sides!==sides;
      if(!main||!other&&!turned)return finish([held,at]);
      const next={...at,rev:at.rev+1,origin,sides};
      // Chưa ai ghi gì vào kho kể từ lúc chép: lấy theo bản cũ, trừ khi bản ấy hỏng. Tiến trình nào chỉ còn trong kho thì mang theo;
      // không đủ chỗ mang thì bản chính trong kho đứng yên và xử lý như đã dùng.
      if(at.rev===at.imported&&(usable(main)||!usable(held.get(SAVE_KEY)??null))){
        const s=draft(old),kept=carry(s,held);
        if(kept){
          if(kept.moved)notice='followed';
          return copy(held,{...next,imported:next.rev,era:other?crypto.randomUUID():at.era},s.data);
        }
      }
      const s=draft(held);
      if(other&&!keepAside(s,main)){notice='crowded';return finish([held,at]);}
      // Ô phụ nào không còn chỗ thì để nguyên mốc cũ, lần sau thử lại.
      const known=[held.get(SAVE_KEY),...sideCopies(s)];
      if(turned&&!beside.every(raw=>known.includes(raw)||keepAside(s,raw))){notice='crowded';next.sides=at.sides;}
      if(!same(held,s.data))notice||='aside';
      else if(!other&&next.sides===at.sides)return finish([held,at]);
      wrote=true;put(tx,held,s.data,next);finish([s.data,next]);
    })).catch(async error=>{
      // Máy hết chỗ đúng lúc cất phần của bản cũ: kho đang có vẫn dùng được, phần kia còn nguyên trong localStorage.
      const kept=isFull(error)&&await stay();
      if(!kept)throw error;
      wrote=false;notice='crowded';
      return kept;
    });
    adopt(...found);
    kho.notice=notice;kho.trouble='';kho.since=flag?.split('|')[1]??'';
    if(wrote){
      if(!flag||notice==='lost')try{source.setItem(MOVED,meta.id+'|'+today());}catch{}
      tell();
    }
  }
  // Không mở được kho thì chỉ cho xem và xuất phần còn thấy trong localStorage; không tự ghi sang nơi thứ hai.
  const join=()=>joining??=(async()=>{
    let base;
    try{base=await open();await settle(base);db=base;}
    catch(error){
      base?.close();
      if(!meta){map=collect(source);const flag=source.getItem(MOVED);kho.trouble=flag?'old':isFull(error)?'full':'closed';kho.since=flag?.split('|')[1]??'';}
      if(error.newer&&kho.trouble!=='newer'){kho.trouble='newer';if(meta)changed();}
      throw error;
    }
  })().finally(()=>{joining=null;});

  const attempt=async(fn,tight,era)=>{
    let wrote=false;
    const [out,next,at]=await within(db,'readwrite',(tx,now,finish,safely)=>{
      const go=held=>{
        const s=draft(held,tight),out=fn(s);
        if(same(held,s.data))return finish([out,held,now]);
        const next={...now,rev:now.rev+1,...(s.changedHands?{era:crypto.randomUUID()}:{})};
        wrote=true;put(tx,held,s.data,next);finish([out,s.data,next]);
      };
      if(!now)throw stop(CLOSED);
      if(era!==undefined&&(now.era??'')!==era)throw Object.assign(stop('Tiến trình đang dùng vừa được đổi ở một cửa sổ khác. Chưa có gì được ghi.'),{moved:true});
      if(meta&&now.id===meta.id&&now.rev===meta.rev)go(map);else load(tx,safely,safely(go));
    });
    adopt(next,at);
    if(wrote)tell();
    return out;
  };
  // "fn" nhận bản nháp, phải đồng bộ và không để lại tác dụng nào ngoài bản nháp: hết chỗ thì nó được chạy lại
  // trong khuôn chật dần, để các bản cũ đứng yên rồi nhường chỗ cho bản chính.
  // "era" là mã đời của tiến trình mà người chơi đang nhìn lúc thao tác. Kho đã sang tiến trình khác thì từ chối ngay trong giao dịch.
  kho.write=async(fn,{era}={})=>{
    for(let tight=0,turn=0;;){
      if(!db){const blind=!meta;await join();if(blind)changed();}
      try{return await attempt(fn,tight,era);}
      catch(error){
        if(error.closed&&!turn++){db=null;continue;}
        if(!isFull(error)||++tight>2)throw error;
      }
    }
  };
  // Cửa sổ khác vừa ghi (told), hoặc trang vừa được mở lại từ nền.
  kho.refresh=async(told=false)=>{
    const before=meta;
    if(!db)await join();
    else await within(db,'readonly',(tx,at,finish,safely)=>{
      if(at&&meta&&at.id===meta.id&&at.rev===meta.rev)return;
      load(tx,safely,held=>finish([held,at]));
    }).then(found=>found&&adopt(...found),error=>{if(error.closed)db=null;throw error;});
    if(told||meta!==before)changed();
  };
  // Bản trò chơi cũ vừa ghi vào localStorage.
  kho.check=async()=>{if(db)await settle(db);else await join();changed();};
  kho.ready=async()=>{
    const good=await join().then(()=>true,()=>false);
    if(channel)channel.onmessage=()=>void kho.refresh(true).catch(()=>{});
    return good;
  };
  return kho;
}
