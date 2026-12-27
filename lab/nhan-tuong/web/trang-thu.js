// Trang thử: chạy đúng mã của game (index.html, ui/app.js) với bộ nhớ tạm, rồi thay người vẽ nhân vật chính. Bản lưu thật trong trình duyệt không bị đọc hay ghi.
const kho=new Map(),tam={getItem:k=>kho.has(String(k))?kho.get(String(k)):null,setItem(k,v){kho.set(String(k),String(v));},removeItem(k){kho.delete(String(k));},clear(){kho.clear();},key:i=>[...kho.keys()][i]??null,get length(){return kho.size;}};
Object.defineProperty(window,'localStorage',{configurable:true,get:()=>tam});
if(window.localStorage!==tam)throw Error('Trình duyệt không cho dùng bộ nhớ tạm. Dừng lại để giữ an toàn cho bản lưu.');
const tai=document.getElementById('ty-tai'),q=new URLSearchParams(location.search);
try{
  const trang=new DOMParser().parseFromString(await fetch('../../index.html').then(r=>r.text()),'text/html');
  const rieng=document.querySelector('link[rel=stylesheet]'); // giữ đúng thứ tự CSS của game
  await Promise.all([...trang.querySelectorAll('link[rel=stylesheet]')].map(l=>new Promise(xong=>{const c=document.createElement('link');c.rel='stylesheet';c.href=new URL('../../..'+l.getAttribute('href'),import.meta.url).href;c.onload=c.onerror=xong;document.head.insertBefore(c,rieng);})));
  document.body.prepend(...[...trang.body.children].filter(e=>e.tagName!=='SCRIPT'));
  const [{apply,fresh},{write},{positionIdentity},{PREF_KEY},{moThanhY}]=await Promise.all([import('../../../game/engine.js'),import('../../../game/storage.js'),import('../../../game/identity.js'),import('../../../ui/preferences.js'),import('./trong-game.js')]);
  const dau=apply(fresh(),{type:'create',name:'Thanh Y',avatar:'Thanh Vân'}).state;write(tam,dau);
  tam.setItem(PREF_KEY,JSON.stringify({time:q.get('gio')??'day',weather:q.get('troi')??'clear'}));tam.setItem('thien-menh.position.'+positionIdentity(dau.profile),JSON.stringify({x:+(q.get('x')??9.8),y:+(q.get('y')??12.4)})); // khoảng sân trống trước bảng nhiệm vụ, không khuất sau cây
  const ty=await moThanhY();let bat=q.get('nguoi')!=='cu';ty.bat(bat);
  await import('../../../ui/app.js');
  const thanh=document.createElement('section');thanh.id='ty-thanh';thanh.setAttribute('aria-label','Bản thử Thanh Y');
  thanh.innerHTML=`<button data-nguoi="moi">Thanh Y</button><button data-nguoi="cu">Nhân vật hiện tại</button><i></i><button data-le>Thi lễ</button><button data-ngoi>Tĩnh tọa</button>`;document.body.append(thanh);
  const chanDung=()=>{for(const i of document.querySelectorAll('img')){const c=i.getAttribute('src')??'';if(bat&&/\/teal-portrait\.webp$/.test(c)){i.dataset.cu=c;i.src=new URL('../tranh/thanh-y-chan-dung.webp',import.meta.url).href;}else if(!bat&&i.dataset.cu){i.src=i.dataset.cu;delete i.dataset.cu;}}};
  const hien=()=>{const a=(s,f)=>thanh.querySelectorAll(s).forEach(b=>b.setAttribute('aria-pressed',f(b)));a('[data-nguoi]',b=>(b.dataset.nguoi==='moi')===bat);for(const b of thanh.querySelectorAll('[data-le],[data-ngoi]'))b.disabled=!bat;chanDung();};
  thanh.onclick=e=>{const d=e.target.dataset;if(d.nguoi){bat=d.nguoi==='moi';ty.bat(bat);}else if('ngoi' in d)ty.ngoi();else if('le' in d)ty.le();else return;hien();document.querySelector('.village-canvas')?.focus({preventScroll:true});};
  new MutationObserver(chanDung).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  if(innerWidth<=620)document.querySelector('[data-tracker]')?.removeAttribute('open');
  hien();tai.remove();globalThis.TY=ty;
}catch(e){console.error(e);tai.textContent='Không mở được bản thử: '+e.message;}
