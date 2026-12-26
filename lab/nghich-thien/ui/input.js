// Bàn phím, chuột và chạm. Chỉ dịch thao tác thành ý định, không biết gì về luật trận.
export function createInput(canvas,touchRoot){
  const keys=new Set(),edge={attack:false,dash:false,guard:false,use:false},st={x:0,z:0,id:null,cx:0,cy:0};let mouseGuard=false,touchGuard=false,enabled=false,touched=false;
  const MAP={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',ShiftLeft:'run',ShiftRight:'run',KeyJ:'attack',KeyK:'guard',KeyL:'dash',Space:'dash',KeyE:'use',Enter:'use'};
  const clear=()=>{keys.clear();mouseGuard=touchGuard=false;st.id=null;st.x=st.z=0;stick.style.transform='';for(const k in edge)edge[k]=false;};
  addEventListener('keydown',e=>{const id=MAP[e.code];if(!enabled||!id||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;if(e.target.closest?.('button,input,a')&&(id==='use'||id==='dash'))return;e.preventDefault();if(e.repeat)return;keys.add(e.code);if(id in edge)edge[id]=true;});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',clear);
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('mousedown',e=>{if(!enabled||touched)return;if(e.button===0)edge.attack=true;if(e.button===2){edge.guard=true;mouseGuard=true;}});
  for(const n of ['mouseup','mousemove'])addEventListener(n,e=>{if(!(e.buttons&2))mouseGuard=false;});
  const pad=touchRoot.querySelector('.pad'),stick=touchRoot.querySelector('.stick'),R=46;
  const move=e=>{let x=e.clientX-st.cx,y=e.clientY-st.cy;const l=Math.hypot(x,y);if(l>R){x*=R/l;y*=R/l;}st.x=x/R;st.z=y/R;stick.style.transform=`translate(${x}px,${y}px)`;};
  pad.addEventListener('pointerdown',e=>{if(st.id!==null)return;e.preventDefault();st.id=e.pointerId;pad.setPointerCapture(e.pointerId);const r=pad.getBoundingClientRect();st.cx=r.left+r.width/2;st.cy=r.top+r.height/2;move(e);});
  pad.addEventListener('pointermove',e=>{if(e.pointerId===st.id)move(e);});
  for(const n of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,e=>{if(e.pointerId!==st.id)return;st.id=null;st.x=st.z=0;stick.style.transform='';});
  for(const b of touchRoot.querySelectorAll('[data-act]')){const id=b.dataset.act;
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(!enabled)return;edge[id]=true;if(id==='guard'){touchGuard=true;b.setPointerCapture(e.pointerId);}});
    for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{if(id==='guard')touchGuard=false;});}
  addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!touched){touched=true;document.body.classList.add('touch');}},true);
  const held=id=>[...keys].some(k=>MAP[k]===id);
  return {
    get touched(){return touched;},set enabled(v){if(enabled&&!v)clear();enabled=v;},get enabled(){return enabled;},clear,
    read(){let mx=(held('right')?1:0)-(held('left')?1:0),mz=(held('down')?1:0)-(held('up')?1:0),run=held('run');const l=Math.hypot(st.x,st.z);if(l>.18){mx=st.x;mz=st.z;run=l>.86;const k=run?1:Math.min(1,(l-.12)/.6);mx=mx/l*k;mz=mz/l*k;}
      return {mx,mz,run,guardHeld:held('guard')||mouseGuard||touchGuard};},
    take(){const e={...edge};for(const k in edge)edge[k]=false;return e;}
  };
}
