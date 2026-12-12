// GP01 · Luồng C — Gói nhân vật thử: rig V3 (Life + solve, chỉ import) + lớp bitmap thử + atlas.
// Dùng chung cho phòng thử ánh sáng và bộ đo hiệu năng.
import {Life,solve} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {boneXforms,ORDER} from './bones.js';
import {makeTestParts,VARIANTS} from './fixture.js';
import {buildAtlas} from './atlas.js';

// Góc nghỉ của từng bộ phận = tư thế đầu tiên của Life (đứng đọc vân, búa thõng) — tương ứng model sheet.
export function restAngles(build='A'){const L=new Life({build});let X;for(let i=0;i<6;i++){const p=L.update(1/60,{sun:.4});X=boneXforms(solve(L,p,1/60,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos}));}
  return Object.fromEntries(ORDER.map(id=>[id,X[id].a]));}

let cache=null;
export function testCharacter({build='A',scale=4}={}){
  if(cache&&cache.build===build&&cache.scale===scale)return cache;
  const t0=performance.now();const rest=restAngles(build);const parts=makeTestParts({build,scale,rest});const t1=performance.now();
  const list=[];for(const id of ORDER)for(const v of [...VARIANTS,'normal'])list.push({id:id+':'+v,canvas:parts[id].canvas[v]});
  const atlas=buildAtlas(list,{maxW:2048,pad:2});
  // atlas chỉ một biến thể màu + normal (đúng cái sản xuất thật cần): để đo dung lượng thực tế
  const prod=buildAtlas(ORDER.flatMap(id=>[{id:id+':albedo',canvas:parts[id].canvas.albedo},{id:id+':normal',canvas:parts[id].canvas.normal}]),{maxW:2048,pad:2});
  const prodBaked=buildAtlas(ORDER.map(id=>({id:id+':bakedRest',canvas:parts[id].canvas.bakedRest})),{maxW:2048,pad:2});
  cache={build,scale,rest,parts,atlas,prod,prodBaked,genMs:t1-t0};return cache;
}

// Một diễn viên: Life riêng + tư thế. offset: lệch pha thời gian để nhiều nhân vật không đồng bộ.
export class Actor{
  constructor({build='A',x=1372,offset=0,loop=false}={}){this.L=new Life({build});this.x=x;this.loop=loop;if(loop){this.L.v.fatigue=0;this.L.setState('chuanBi','vòng gõ');}
    for(let t=0;t<offset;t+=1/30)this.step(1/30);}
  step(dt){const L=this.L;if(this.loop){if(!['go','langNghe','chuanBi'].includes(L.state))L.setState('chuanBi','vòng gõ');L.v.fatigue=Math.min(L.v.fatigue,.2);L.v.dust=0;L.v.sweat=0;}
    const p=L.update(dt,{sun:.4});this.S=solve(L,p,dt,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});
    if(this.x!==1372)shift(this.S,this.x-1372);this.X=boneXforms(this.S);return this;}
}
// dời toàn bộ kết quả solve theo trục x (để đặt nhiều nhân vật cạnh nhau mà không đổi rig)
function shift(S,dx){const seen=new Set();const go=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);
  if(typeof o.x==='number'&&typeof o.y==='number')o.x+=dx;if(typeof o.jx==='number')o.jx+=dx;if(typeof o.ex==='number')o.ex+=dx;
  for(const k in o){if(k==='B'||k==='p'||k==='reach'||k==='fd')continue;const v=o[k];if(v&&typeof v==='object')go(v);}};go(S);}
