const cache=new Map();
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
  return ['steps','garden','waterfall','spirit-tree'].includes(name)?cinematic(name):picture('/assets/world/'+name+'.webp');
}
