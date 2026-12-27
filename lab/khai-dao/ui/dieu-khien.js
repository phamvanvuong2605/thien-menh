// Bàn phím, chuột, tay cầm và chạm: dịch thao tác thành phím của lõi. Không biết gì về luật.
const BAN={ArrowLeft:['trai'],KeyA:['trai'],ArrowRight:['phai'],KeyD:['phai'],ArrowUp:['nhay','len'],KeyW:['nhay','len'],Space:['nhay'],ArrowDown:['xuong'],KeyS:['xuong'],KeyJ:['nhe'],KeyX:['nhe'],KeyK:['trong'],KeyC:['trong'],KeyL:['thu'],KeyZ:['thu'],ShiftLeft:['bo'],ShiftRight:['bo'],KeyI:['bo'],KeyE:['tt'],Enter:['tt'],KeyF:['bay']};
const LENH={KeyV:'vong',Escape:'menu',KeyP:'menu',Tab:'bang',KeyB:'bang'},TAY=[['nhay'],['bo'],['nhe'],['trong'],['thu'],['tt'],['thu'],['bay']];
const PHIM=['trai','phai','len','xuong','nhay','nhe','trong','thu','bo','tt','bay'];
export function taoDieuKhien(canvas,goc,lenh){
  const giu=new Map(),chot=new Set(),can={id:null,x:0,y:0,cx:0,cy:0},cham=new Set();let bat=false,truocTay=[],tay=false,kieu='phim',cho=new Set(),truocCan=''; // cho: nút tay cầm đang giữ lúc bảng đóng lại, phải nhả ra rồi mới tính là phím chơi
  const xuong=(ma,ks)=>{giu.set(ma,ks);for(const k of ks)chot.add(k);},len=ma=>giu.delete(ma),xoa=()=>{giu.clear();chot.clear();cham.clear();can.id=null;can.x=can.y=0;nut.style.transform='';};
  const doiKieu=k=>{if(kieu===k)return;kieu=k;document.body.dataset.nhap=k;lenh('kieu-nhap');};
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;const go=e.target.closest?.('input,textarea');
    if(LENH[e.code]&&!(go&&e.code!=='Escape')){if(e.code==='Tab'&&!bat)return;e.preventDefault();if(!e.repeat)lenh(LENH[e.code]);return;}
    if(!bat||go||!BAN[e.code])return;if(e.target.closest?.('button')&&(e.code==='Enter'||e.code==='Space'))return;e.preventDefault();doiKieu('phim');if(!e.repeat)xuong(e.code,BAN[e.code]);});
  addEventListener('keyup',e=>len(e.code));addEventListener('blur',xoa);
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointerdown',e=>{if(!bat||e.pointerType==='touch')return;if(e.button===0)xuong('m0',['nhe']);if(e.button===2)xuong('m2',['thu']);});
  addEventListener('pointerup',e=>{if(e.pointerType==='touch')return;len('m0');len('m2');});
  const de=goc.querySelector('.de'),nut=goc.querySelector('.nut-can'),R=48;
  const keo=e=>{let x=e.clientX-can.cx,y=e.clientY-can.cy;const l=Math.hypot(x,y);if(l>R){x*=R/l;y*=R/l;}can.x=x/R;can.y=y/R;nut.style.transform=`translate(${x}px,${y}px)`;};
  de.addEventListener('pointerdown',e=>{if(can.id!==null)return;e.preventDefault();can.id=e.pointerId;de.setPointerCapture(e.pointerId);const r=de.getBoundingClientRect();can.cx=r.left+r.width/2;can.cy=r.top+r.height/2;keo(e);});
  de.addEventListener('pointermove',e=>{if(e.pointerId===can.id)keo(e);});
  for(const n of ['pointerup','pointercancel','lostpointercapture'])de.addEventListener(n,e=>{if(e.pointerId!==can.id)return;can.id=null;can.x=can.y=0;nut.style.transform='';});
  for(const b of goc.querySelectorAll('[data-p]')){const k=b.dataset.p;b.addEventListener('pointerdown',e=>{e.preventDefault();if(!bat)return;b.setPointerCapture(e.pointerId);cham.add(k);chot.add(k);});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>cham.delete(k));}
  addEventListener('pointerdown',e=>{if(e.pointerType==='touch')doiKieu('cham');},true);
  const docTay=o=>{const g=[...(navigator.getGamepads?.()||[])].find(Boolean);if(!g)return;const nut_=i=>!!g.buttons[i]?.pressed,vua=i=>nut_(i)&&!truocTay[i],b=i=>nut_(i)&&!cho.has(i);for(const i of cho)if(!nut_(i))cho.delete(i);
    if(!bat){const c=g.axes[1]<-.55?'len':g.axes[1]>.55?'xuong':g.axes[0]<-.55?'trai':g.axes[0]>.55?'phai':'';if(c&&c!==truocCan){tay=true;lenh(c);}truocCan=c;if(vua(14))lenh('trai');if(vua(15))lenh('phai');}
    if(g.buttons.some(q=>q.pressed)||Math.abs(g.axes[0])>.5){tay=true;doiKieu('tay');}
    if(vua(8))lenh('vong');if(vua(9))lenh('menu');if(vua(12)&&!bat)lenh('len');if(vua(13)&&!bat)lenh('xuong');if(vua(0)&&!bat)lenh('chon');if(vua(1)&&!bat)lenh('lui');
    if(bat&&tay){if(g.axes[0]<-.35||b(14))o.trai=true;if(g.axes[0]>.35||b(15))o.phai=true;if(g.axes[1]<-.5||b(12))o.len=true;if(g.axes[1]>.55||b(13))o.xuong=true;TAY.forEach((ks,i)=>{if(b(i))for(const k of ks)o[k]=true;});if(b(0))o.nhay=true;}
    truocTay=g.buttons.map(q=>q.pressed);};
  const o=Object.fromEntries(PHIM.map(k=>[k,false]));
  return {get kieu(){return kieu;},set bat(v){if(bat!==v){xoa();if(v){const g=[...(navigator.getGamepads?.()||[])].find(Boolean);cho=new Set((g?.buttons||[]).map((q,i)=>q.pressed?i:-1).filter(i=>i>=0));}}bat=v;},get bat(){return bat;},xoa,
    // gọi một lần mỗi khung hình; phím bấm rất nhanh vẫn được giữ lại cho bước đầu tiên
    doc(){for(const k of PHIM)o[k]=false;docTay(o);if(!bat)return o;for(const ks of giu.values())for(const k of ks)o[k]=true;for(const k of cham)o[k]=true;if(can.id!==null){if(can.x<-.32)o.trai=true;if(can.x>.32)o.phai=true;if(can.y>.62)o.xuong=true;if(can.y<-.6)o.len=true;}for(const k of chot)o[k]=true;return o;},
    haChot(){if(!chot.size)return;for(const k of chot)if(![...giu.values()].some(ks=>ks.includes(k))&&!cham.has(k))o[k]=false;chot.clear();}
  };
}
