import {taoCanh,CAP} from './canh.js';
const LOI={thanh:['Tranh cử động','bức tranh gốc, bước đi mới','Giữ nguyên bức tranh gốc của game. Bộ xương ẩn bên dưới lo bước chân, trọng tâm, tà áo và tóc.'],
 pham:['Phàm Nhân','lưng còng, chân trần','Áo nâu ngấn bùn gần tới lưng. Bước nặng, đầu nhấp nhô, mắt ngó quanh; ra kiếm bằng cả thân mình và mất đà. Chim sẻ bay từ xa.'],
 khi:['Luyện Khí','căng như dây đàn','Áo chàm, tay luôn để gần kiếm. Bước nhanh, xoay gắt, chiêu nối chiêu. Mực trên tà đã rút xuống gối.'],
 truc:['Trúc Cơ','một tay sau lưng','Tà dài, tay rộng, đai rủ. Người ít động, vải động thay. Lá cuốn theo gót.'],
 dan:['Kim Đan','lại chân trần, lại kiếm gỗ','Lụa mộc, gần như không còn mực. Đầu không nhấp nhô, chỉ ra một nhát. Lá tự dạt ra, chim vẫn đậu.']};
LOI['thanh-tu']=['Áo tu hành','cùng dáng vẽ, khác tranh','Đổi trang phục chỉ là đổi bức tranh: khớp, bước chân, tà áo dùng chung.'];
LOI['thanh-y']=['Thanh Y','tranh mới, bốn hướng vẽ riêng','Tranh mẫu do ChatGPT vẽ. Mỗi hướng là một bức riêng, kiếm luôn ở tay trái, không lật gương.'];
const MAC='Mặc Vũ, dựng từ cùng một xưởng: đổi công thức thân mặt và bảng màu, giữ nguyên bộ động tác Luyện Khí.';
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),canvas=$('#canh');
let canh;try{canh=await taoCanh(canvas,{cap:q.get('cap')??'thanh',phase:q.get('gio')??'day',weather:q.get('troi')??'clear',zoom:+(q.get('zoom')??1.3),cu:q.get('cu')!=='0'&&(q.has('cu')||!q.has('cap')),x:q.get('x')?+q.get('x'):undefined,y:q.get('y')?+q.get('y'):undefined,yaw:q.get('yaw')?+q.get('yaw'):undefined,dpr:q.get('dpr')?+q.get('dpr'):undefined,nhan:!q.has('khongnhan')});}
catch(e){console.error(e);$('#tai').textContent='Không mở được phòng trải nghiệm: '+e.message;throw e;}
if(q.has('bon'))await canh.datBon(true);if(q.has('trong'))document.body.classList.add('trong');
const nav=$('#cap');for(const c of CAP){const b=document.createElement('button');b.dataset.cap=c;const g={thanh:['#d9c79c','#0f4f63',20,60],pham:['#a88256','#4b3527',22,64],khi:['#8fa3ab','#26384d',36,78],truc:['#dfe3da','#22343f',58,92],dan:['#eadfc4','#4a4038',88,100]}[c];b.innerHTML=`<i style="background:linear-gradient(${g[0]} ${g[2]}%,${g[1]} ${g[3]}%)"></i>${LOI[c][0]}<small>${c==='thanh'?LOI[c][1]:LOI[c][1]}</small>`;b.onclick=()=>chon(c);nav.append(b);}
async function chon(c){await canh.datBon(false);await canh.doiCap(c);hien();}
function hien(){const s=canh.st;$('#loi').textContent=s.bon?'Cùng một người ở bốn chặng đường, làm cùng một việc. Nhìn bàn chân, cái đầu và tà áo.':s.cap==='mac-khi'?MAC:LOI[s.cap][2];$('#ten-cap').textContent=s.cap==='mac-khi'?'Mặc Vũ':LOI[s.cap][0];
  const a=(sel,f)=>document.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',f(b)));document.body.classList.toggle('tranh',!s.bon&&s.cap.startsWith('thanh'));a('[data-cap]',b=>!s.bon&&b.dataset.cap===s.cap);a('[data-xem]',b=>b.dataset.xem===(s.bon||!s.cap.startsWith('thanh')?'khoi':s.cu?'cu':'mot'));a('[data-ao]',b=>b.dataset.ao===s.cap);a('[data-zoom]',b=>+b.dataset.zoom===s.zoomDich);a('[data-gio]',b=>b.dataset.gio===s.phase);a('[data-lam=chay]',()=>chayLuon);a('[data-lam=truc]',()=>!!canh.st.truc.length);}
let chayLuon=false;const phim=new Set();
const huong=()=>{const p=(...k)=>k.some(x=>phim.has(x))?1:0;return {x:p('d','arrowright')-p('a','arrowleft'),z:p('s','arrowdown')-p('w','arrowup'),chay:phim.has('shift')||chayLuon,nhanh:1};};
const LAM={kiem:()=>canh.kiem(),ne:()=>{const h=huong();canh.ne(h.x,h.z);},ngoi:()=>canh.ngoi(),tuongtac:()=>canh.tuongTac(),trung:()=>canh.trung(),truc:()=>{canh.datTruc();hien();},chay:()=>{chayLuon=!chayLuon;hien();}};
const PHIM={j:'kiem',k:'ne',' ':'ne',m:'ngoi',e:'tuongtac',h:'trung',t:'truc'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(['1','2','3','4','5'].includes(k))return chon(['thanh',...CAP][k-1]);if(PHIM[k]&&!(['ngoi','tuongtac'].includes(PHIM[k])&&['thanh','thanh-tu'].includes(canh.st.cap)&&!canh.st.bon)){if(e.target.closest?.('button')&&k===' ')return;e.preventDefault();if(!e.repeat)LAM[PHIM[k]]();return;}phim.add(k);if(k.startsWith('arrow'))e.preventDefault();});
addEventListener('keyup',e=>phim.delete(e.key.toLowerCase()));addEventListener('blur',()=>phim.clear());
document.querySelectorAll('[data-lam]').forEach(b=>b.onclick=()=>{LAM[b.dataset.lam]();if(b.dataset.lam!=='chay')canvas.focus({preventScroll:true});});
document.querySelectorAll('[data-xem]').forEach(b=>b.onclick=async()=>{const x=b.dataset.xem;canh.st.cu=x==='cu';await canh.datBon(false);if(x==='khoi')await canh.doiCap('truc');else if(!canh.st.cap.startsWith('thanh'))await canh.doiCap('thanh');hien();});
document.querySelectorAll('[data-ao]').forEach(b=>b.onclick=async()=>{await canh.doiCap(b.dataset.ao);hien();});
document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{canh.st.zoomDich=+b.dataset.zoom;hien();});
document.querySelectorAll('[data-gio]').forEach(b=>b.onclick=()=>{canh.st.phase=b.dataset.gio;hien();});
canvas.addEventListener('pointerdown',e=>{canvas.focus();canh.toiDiem(e.clientX,e.clientY,e.detail>1||chayLuon);});canvas.addEventListener('dblclick',e=>canh.toiDiem(e.clientX,e.clientY,true));
new ResizeObserver(()=>canh.co()).observe(canvas);hien();
const cd=$('#chan-dung');let truoc=null,dem=0;globalThis.NT=canh;
if(q.has('tay')){canh.cat();canh.ve();document.title='xong';}
else{const vong=t=>{const dt=truoc===null?0:Math.min(.05,(t-truoc)/1000);truoc=t;canh.buoc(dt,huong());canh.ve(dt||1/60);if(dem++%3===0&&!canh.st.bon&&!canh.st.cap.startsWith('thanh')&&cd.offsetParent)canh.chanDung(cd);requestAnimationFrame(vong);};requestAnimationFrame(vong);}
$('#tai').classList.add('xong');
