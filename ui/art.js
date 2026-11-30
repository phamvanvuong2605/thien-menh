import {phases,localPhase} from './world/climate.js';
import {appearance,outfitFits} from '../game/identity.js';

export const icon = name => '<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24"><use href="/assets/glyphs.svg#'+name+'"></use></svg>';
export const art = (name, css, dimensions = '') =>
  '<img class="'+css+'" src="/assets/art/'+name+'.webp" alt="" '+dimensions+' decoding="async">';
export function heroSrc(avatar,pose='idle',outfit='traveler'){
  if(outfit==='swordrobe'&&outfitFits(outfit,avatar))return '/assets/sword/teal-'+pose+'.webp';
  return '/assets/'+(outfit==='cultivator'?'cultivator':'cinematic')+'/'+appearance[avatar].art+'-'+pose+'.webp';
}
export const heroArt=(avatar,outfit,css)=>
  '<img class="actor '+css+'" src="'+heroSrc(avatar,'idle',outfit)+'" alt="" width="220" height="460">';
export const beast = (enemy, css='') => art(enemy.icon,'beast '+css,'width="420" height="420"');
export function environment() {
  return '<div class="world-back" aria-hidden="true"></div><div class="world-light" aria-hidden="true"></div><div class="world-mist" aria-hidden="true"></div><div class="world-veil" aria-hidden="true"></div><div class="world-leaves" aria-hidden="true">'+
    Array.from({length:12},(_,i)=>'<i style="--leaf-x:'+((i*31+7)%100)+'%;--leaf-delay:-'+(i*1.73).toFixed(1)+'s;--leaf-time:'+(11+i%5*3)+'s"></i>').join('')+'</div>';
}
export function lightOfDay(time=new Date()) {
  const id=localPhase(time);
  return [id,phases[id].label,phases[id].icon];
}
