import {avatars} from '../game/content.js';

export const icon = name => '<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24"><use href="/assets/glyphs.svg#'+name+'"></use></svg>';
export const art = (name, css, dimensions = '') =>
  '<img class="'+css+'" src="/assets/art/'+name+'.webp" alt="" '+dimensions+' decoding="async">';
export const actor = (avatar, css='') =>
  art('actor-'+Math.max(0,avatars.indexOf(avatar)),'actor '+css,'width="400" height="650"');
export const beast = (enemy, css='') => art(enemy.icon,'beast '+css,'width="420" height="420"');
export function environment() {
  return '<div class="world-back" aria-hidden="true"></div><div class="world-light" aria-hidden="true"></div><div class="world-mist" aria-hidden="true"></div><div class="world-veil" aria-hidden="true"></div><div class="world-leaves" aria-hidden="true">'+
    Array.from({length:12},(_,i)=>'<i style="--leaf-x:'+((i*31+7)%100)+'%;--leaf-delay:-'+(i*1.73).toFixed(1)+'s;--leaf-time:'+(11+i%5*3)+'s"></i>').join('')+'</div>';
}
export function lightOfDay(time=new Date()) {
  const hour=time.getHours();
  if (hour<5 || hour>=19) return ['night','Đêm','moon'];
  if (hour<8) return ['dawn','Bình minh','sun'];
  if (hour<17) return ['day','Ban ngày','sun'];
  return ['dusk','Hoàng hôn','sun'];
}
