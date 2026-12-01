// MD2a.2 · Bạch Cốt Hóa Hình: tranh vẽ tay của ChatGPT cho Cốt Thứ, ghép vào kết xuất động MD2a.1.
// Chỉ thay "da" của các hình thể. Quỹ đạo, va chạm, lắp ghép, tụ lực vẫn do logic và bộ vẽ MD2a.1 điều khiển.
// Ảnh do tools/md2a2-assets.py dựng: xương (đã gỡ hồn hỏa vẽ sẵn) + hồn văn tách riêng, mũi quay +x.
import {CT_ART} from './cot-thu-art-manifest.js';
import {clamp,hash} from '../../game/ma-dao/bone-rig.js';

const DIR='/assets/ma-dao/cot-thu/';
const load=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=DIR+src;});
// ảnh tro: khử bão hòa, tối đi (Cốt cắm đất sắp vỡ)
function ashOf(img){
  const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');
  x.filter='grayscale(1) brightness(0.62) contrast(0.9)';x.drawImage(img,0,0);return c;
}
async function pair(e){const [img,van]=await Promise.all([load(e.img),e.glow?load(e.glow):null]);return img?{...e,img,van,ash:ashOf(img),w:img.width,h:img.height}:null;}

export async function loadCotThuArt(){
  const A={on:true};
  const [cham,lao,menh,...rest]=await Promise.all([pair(CT_ART.cham),pair(CT_ART.lao),pair(CT_ART.menh),...CT_ART.menhPhu.map(pair),...CT_ART.an.hooks.map(pair),...CT_ART.hoa.map(pair),pair(CT_ART.hoaDa)]);
  A.spear={cham,lao,menh};
  A.phu=rest.slice(0,3);A.hooks=rest.slice(3,6);A.hoa=rest.slice(6,6+CT_ART.hoa.length);A.da=rest.at(-1);
  A.anCenter=CT_ART.an.center;
  A.ok=!!(cham&&lao&&menh)&&A.hooks.every(Boolean);
  return A;
}

// Vẽ một mũi tranh: tâm (x,y), hướng ang, dài L (đúng chiều dài thân trong logic), mũi ở +L/2.
// roll: dẹt theo trục như đang lăn; cut: phần mũi đã ngập; van: độ sáng hồn văn; clipFrom/clipTo: cửa sổ theo trục (0..1) để khóa hình.
export function paintSpear(ctx,S,x,y,ang,L,{alpha=1,roll=0,cut=1,ash=false,van=0,clipFrom=0,clipTo=1,thick=1}={}){
  if(!S||alpha<=0.01)return;
  const h=L*S.h/S.w*thick,sy=0.62+0.38*Math.abs(Math.cos(roll));
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=alpha;
  const a=-L/2+L*clipFrom,b=-L/2+L*Math.min(cut,clipTo);
  if(clipFrom>0||cut<1||clipTo<1){ctx.beginPath();ctx.rect(a,-h,b-a,h*2);ctx.clip();}
  ctx.scale(1,sy*(Math.cos(roll)<-0.2?-1:1));
  ctx.drawImage(ash?S.ash:S.img,-L/2,-h/2,L,h);
  if(van>0.01&&S.van&&!ash){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=alpha*Math.min(1,van);ctx.drawImage(S.van,-L/2,-h/2,L,h);}
  ctx.restore();
}

// ---------- Cốt Ấn: ba móc xương tranh quay quanh tâm ----------
export function paintMark(ctx,A,R,stacks,strong,warn,spin,pulse){
  const C=A.anCenter,scale=(R*1.5)/C[0];
  ctx.save();ctx.globalAlpha*=0.35*warn;ctx.fillStyle='#0c120e';ctx.beginPath();ctx.arc(0,0,R*1.35,0,7);ctx.fill();ctx.restore();
  for(let i=0;i<3;i++){const H=A.hooks[i],lit=i<stacks;
    ctx.save();ctx.rotate(spin);ctx.scale(scale,scale);
    ctx.globalAlpha*=lit?0.95*warn:0.22;
    ctx.drawImage(H.img,-C[0],-C[1]);
    if(lit&&H.van){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(strong?0.9:0.45+0.3*pulse)*warn;ctx.drawImage(H.van,-C[0],-C[1]);}
    ctx.restore();}
}

// ---------- Cốt Hoa: đại gai phá đất theo nhịp, gốc chôn dưới đất ----------
// Bộ gai: hai đại gai tách từ tranh Cốt Hoa (trung tâm, cong; cong được lật cho phía còn lại) và đầu mũi Cốt Lao / Cốt Mệnh làm gai phụ.
export function hoaPlan(x,y,seed){
  const P=[];
  // gai trung tâm: cao nhất, gần như thẳng đứng, ngay sau mục tiêu
  P.push({kind:'hoa0',x,y:y-8/0.62,H:235,lean:0.06,delay:0.06,mirror:false});
  // hai đại gai cong ôm hai bên
  P.push({kind:'hoa1',x:x-40,y:y-3/0.62,H:185,lean:-0.36,delay:0.0,mirror:true});
  P.push({kind:'hoa1',x:x+42,y:y-5/0.62,H:175,lean:0.38,delay:0.03,mirror:false});
  // gai phụ: tỏa vòng, phía trước thấp hơn, phía sau cao hơn
  const N=8;
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2+0.35+hash(seed+i)*0.3,r=50+hash(seed*3+i)*26;
    const front=Math.sin(a)>0;
    P.push({kind:i%3===0?'menh':i%3===1?'lao':'phu',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*0.8/0.62,H:(front?62:104)+hash(i*7+seed)*36,
      lean:Math.cos(a)*(0.5+hash(i)*0.3)+(front?0:0),delay:0.08+i*0.035+hash(i*5)*0.03,mirror:Math.cos(a)>0});
  }
  return P;
}
// Vẽ một đại gai tại gốc (gx,gy) trên màn hình. k: 0..1 trồi lên; sink: 0..1 lún xuống; fade.
export function paintHoaSpike(ctx,A,p,gx,gy,k,sink,fade,van){
  if(fade<=0.01||k<=0)return;
  let S,root,tip,src;
  if(p.kind==='hoa0'||p.kind==='hoa1'){S=A.hoa[p.kind==='hoa0'?0:1];root=S.root;tip=S.tip;}
  else{S=p.kind==='menh'?A.spear.menh:p.kind==='lao'?A.spear.lao:A.phu[0];root=[S.w*0.42,S.h/2];tip=[S.w,S.h/2];}
  if(!S)return;
  const len=Math.hypot(tip[0]-root[0],tip[1]-root[1]),sc=p.H/len;
  const a0=Math.atan2(tip[1]-root[1],tip[0]-root[0]);
  // hướng mục tiêu trên màn hình: thẳng đứng lên (−π/2) cộng độ nghiêng
  const want=-Math.PI/2+p.lean;
  const rise=1-Math.pow(1-k,3);
  const shift=(1-rise)*p.H+sink*p.H*0.85;
  ctx.save();
  // cắt dưới mặt đất
  ctx.beginPath();ctx.rect(gx-p.H*1.5,gy-p.H*2.2,p.H*3,p.H*2.2+2);ctx.clip();
  ctx.translate(gx-Math.cos(want)*shift,gy-Math.sin(want)*shift);
  ctx.rotate(p.mirror?want-Math.PI+a0:want-a0);
  ctx.scale(p.mirror?-sc:sc,sc);
  ctx.globalAlpha*=fade;
  ctx.drawImage(S.img,-root[0],-root[1]);
  if(van>0.01&&S.van){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=fade*van;ctx.drawImage(S.van,-root[0],-root[1]);}
  ctx.restore();
}
export function paintRubble(ctx,A,gx,gy,s,fade){
  const D=A.da;if(!D||fade<=0.01)return;
  ctx.save();ctx.globalAlpha*=fade;ctx.translate(gx,gy);ctx.scale(s,s);ctx.drawImage(D.img,-D.center[0],-D.center[1]);ctx.restore();
}
