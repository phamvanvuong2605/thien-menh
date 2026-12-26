const cache=new Map();
const decodes=new WeakMap();
let retry=0;
export function picture(url) {
  if (!cache.has(url)) {
    const img=new Image();
    img.src=url;
    cache.set(url,img);
  }
  return cache.get(url);
}
export const ready=img=>img.complete&&img.naturalWidth>0;
export const cinematic=file=>picture('/assets/cinematic/'+file+'.webp');
export function scenery(name) {
  if(['pine-tall','pine-low','ginkgo'].includes(name))return picture('/assets/tan-sinh/vegetation/'+name+'.webp');
  if(['cottage','home','market','shrine'].includes(name))return picture('/assets/tan-sinh/architecture/'+name+'.webp');
  return ['steps','garden','waterfall','spirit-tree'].includes(name)?cinematic(name):picture('/assets/world/'+name+'.webp');
}

export function imageStatus(image){
  if(!decodes.has(image)&&typeof image.decode==='function'){
    decodes.set(image,'loading');
    image.decode().then(()=>{
      decodes.set(image,ready(image)?'ready':'failed');
    },()=>decodes.set(image,'failed'));
  }
  return decodes.get(image)??(ready(image)?'ready':image.complete?'failed':'loading');
}

export function retryPictures(pictures){
  const failed=new Set(pictures);
  if(!failed.size)return;
  retry++;
  for(const [url,image] of cache){
    if(!failed.has(image))continue;
    const next=new Image();
    next.src=url+'?retry='+retry;
    cache.set(url,next);
  }
}
