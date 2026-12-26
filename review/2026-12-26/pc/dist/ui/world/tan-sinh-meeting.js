import {project,unproject} from './layout.js';
import {distance} from './movement.js';
// These are screen-world distances, independent of camera zoom. A close
// side-by-side conversation uses visibly different feet and faces.
export function personalSpace(a,b){const p=project(a.x-b.x,a.y-b.y);return Math.abs(p.x)>=30||Math.abs(p.y)>=60;}
export function residentStop(from,person,walkable,others=[]){
  const base=project(person.x,person.y);let best=null,cost=Infinity;
  for(const [dx,dy] of [[-43,7],[43,7],[-39,-9],[39,-9],[-31,24],[31,24],[-31,-20],[31,-20],[-48,0],[48,0]]){
    const q=unproject(base.x+dx,base.y+dy),d=distance(q,person);
    if(d>=1.19||!walkable(q)||!personalSpace(q,person)||others.some(other=>distance(q,other)<Math.min(.65,d*.7)))continue;
    const c=distance(q,from)+(dy<0?.3:0)+(Math.abs(dx)<30?.15:0);
    if(c<cost){best=q;cost=c;}
  }
  return best;
}
export function bodyHit(point,feet,pose,zoom){const h=pose==='meditate'?55:75;return Math.abs(point.x-feet.x)<Math.max(15,19/zoom)&&point.y<=feet.y+3&&point.y>=feet.y-h;}
