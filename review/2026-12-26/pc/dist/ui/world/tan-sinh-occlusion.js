// Projected image alpha, sampled at torso/head, makes reveal local to a real overlap.
// No whole roof or prop fades merely because a rectangular sprite bounds intersects.
const masks=new WeakMap();
function mask(img){
  if(masks.has(img))return masks.get(img);
  const c=document.createElement('canvas');c.width=96;c.height=Math.max(1,Math.round(96*img.naturalHeight/img.naturalWidth));
  const b=c.getContext('2d',{willReadFrequently:true});b.drawImage(img,0,0,c.width,c.height);
  let a;try{a=b.getImageData(0,0,c.width,c.height)?.data}catch{};
  const m={w:c.width,h:c.height,a};masks.set(img,m);return m;
}
export function obscures(img,w,h,x,y,actorHeight=90,actorWidth=35){
  if(y>=0||y<-h+actorHeight*.04||Math.abs(x)>w/2+actorWidth||h===0)return false;
  const m=mask(img);if(!m.a)return false;let n=0,covered=0;
  for(const fx of [-.35,0,.35])for(const fy of [.28,.48,.68,.86]){
    const u=(x+actorWidth*fx+w/2)/w,v=(y-actorHeight*fy+h)/h;
    n++;if(u<0||u>=1||v<0||v>=1)continue;
    if(m.a[(Math.floor(v*m.h)*m.w+Math.floor(u*m.w))*4+3]>135)covered++;
  }
  return covered/n>=.25;
}

export function opaqueAt(img,w,h,x,y){
  if(!img||!w||!h||x<-w/2||x>w/2||y<-h||y>0)return false;
  const m=mask(img);if(!m.a)return false;
  const u=Math.max(0,Math.min(m.w-1,Math.floor((x/w+.5)*m.w))),v=Math.max(0,Math.min(m.h-1,Math.floor((y/h+1)*m.h)));
  return m.a[(v*m.w+u)*4+3]>145;
}
