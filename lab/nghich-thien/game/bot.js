// Người chơi máy cho kiểm chứng cân bằng. `eyes`: đọc 'body' (chỉ thấy thân, 0,13 giây cuối) hay 'water' (đọc bóng).
// react: độ trễ phản xạ; jitter: sai số nhịp đỡ (giây, độ lệch chuẩn). Kết quả của máy không nói gì về cảm xúc người chơi thật.
import {REACH,heroDistance,lineDistance,stateOf,threatens} from './world.js';
export function createBot({eyes='water',react=.24,jitter=.035,style='deflect',seed=5}={}){
  let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647,N=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.283*R());
  let plan=null,last=null,swingAt=0;
  return w=>{
    const h=w.hero,he=w.heron,d=heroDistance(w)||1,input={mx:0,mz:0,run:false,attack:false,dash:false,guard:false,guardHeld:false};
    const ux=h.x/d,uz=h.z/d;
    if(h.mode==='down')return input;
    const hush=he.hush&&w.t>he.hush.start+react;
    if(hush&&eyes==='water'){ // đứng yên; Phàm Nhân run người thì phải lùi ra trước
      if(h.tremble>0&&w.t<he.hush.watch-.15&&stateOf(w).steady<.5){input.mx=ux;input.mz=uz;input.run=true;}
      return input;
    }
    const hit=he.act?.kind!=='fish'&&he.act?.hits.find(x=>!x.done);
    if(hit){
      const seen=eyes==='water'?hit.ref+react*.5:hit.at-.13+react;
      if(hit!==last&&w.t>=seen){last=hit;const err=N()*jitter;plan={hit,press:hit.at-stateOf(w).guard*.5+err,mode:style==='deflect'?'guard':'step',done:false};if((hit.kind==='sweep'||hit.kind==='flick')&&style!=='deflect')plan.mode='dash';}
      if(plan?.hit===hit&&!plan.done){
        if(plan.mode==='guard'){if(w.t>=plan.press){input.guard=true;input.guardHeld=true;plan.done=true;}return input;}
        if(plan.mode==='dash'){if(w.t>=hit.at-.08){input.dash=true;input.mx=ux;input.mz=uz;plan.done=true;}return input;}
        if(hit.locked&&threatens(w,hit,16)){const side=hit.kind==='line'?(lineDistance(h,hit),1):1;input.mx=-uz*side;input.mz=ux*side;input.run=true;return input;}
        return input;
      }
    }
    if(w.t<he.openUntil){
      const tx=he.openAt.x-h.x,tz=he.openAt.z-h.z,l=Math.hypot(tx,tz);
      if(l>96){input.mx=tx/l;input.mz=tz/l;input.run=true;}else if(w.t>swingAt){input.attack=true;swingAt=w.t+.12;}
      return input;
    }
    if(!he.act){
      if(d>200){input.mx=-ux;input.mz=-uz;input.run=d>REACH;}
      else if(!he.engaged&&d<130&&w.t>swingAt){input.attack=true;swingAt=w.t+.4;}
      else if(!he.engaged){input.mx=-ux;input.mz=-uz;}
    }
    return input;
  };
}
