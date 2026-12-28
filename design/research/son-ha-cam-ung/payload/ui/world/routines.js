import {project} from './layout.js';
import {distance,move,route,walkable,sonhaRecoveryRoute} from './movement.js';
import {updateSonhaResident} from './sonha-world.js';

// Stops use the same navigable ground as the traveler, including the sheltered posts.
const stops={
  forge:{work:[15.7,11.8],bench:[15.5,12.5],lamp:[15.9,12.85]},
  market:{work:[8.65,14.5],stall:[8.75,15.9],store:[8.58,14.68]},
  elder:{work:[11.5,8.7],yard:[12.8,8.5],board:[9.5,9.95]},
  shrine:{work:[16.1,16.2],garden:[15.7,17.7],steps:[16.25,16.55]}
};
const shifts={
  forge:{dawn:['bench','work'],day:['work','bench'],dusk:['lamp','work'],night:['bench']},
  market:{dawn:['store','stall'],day:['work','stall'],dusk:['stall','store'],night:['store']},
  elder:{dawn:['yard','work'],day:['board','yard','work'],dusk:['yard','work'],night:['work']},
  shrine:{dawn:['steps'],day:['garden','work'],dusk:['work','steps'],night:['steps']}
};
const sheltered={forge:'work',market:'store',elder:'work',shrine:'steps'};
export function newResident(place){
  return {...place,pos:{x:place.x,y:place.y},direction:{x:1,y:1},phase:place.style*.5,
    pose:'idle',shift:'',stop:0,wait:0,path:[],settled:false};
}
function walkTo(from,to){
  const steps=Math.ceil(distance(from,to)/.09);
  for(let i=1;i<=steps;i++){
    const f=i/steps;
    if(!walkable({x:from.x+(to.x-from.x)*f,y:from.y+(to.y-from.y)*f}))return route(from,to);
  }
  return [to];
}
export function updateResident(n,dt,phase,weather) {
  if(updateSonhaResident(n,dt,{distance,move,route,walkable,sonhaRecoveryRoute}))return;
  if(!Object.hasOwn(shifts,n.id)){n.phase+=dt*2;return;}
  const wet=weather==='rain',shift=wet?'shelter':phase;
  const visits=wet?[sheltered[n.id]]:shifts[n.id][phase];
  if(n.shift!==shift){n.shift=shift;n.stop=0;n.wait=0;n.path=[];n.settled=false;}
  if(n.wait>0){
    n.wait-=dt;n.phase+=dt*2;return;
  }
  if(!n.path.length){
    if(n.settled)n.stop=(n.stop+1)%visits.length;
    const label=visits[n.stop],[x,y]=stops[n.id][label];
    if(distance(n.pos,{x,y})>.08){
      n.path=walkTo(n.pos,{x,y});n.settled=false;
    }else{
      n.settled=true;
      n.pose=n.id==='shrine'&&label==='steps'?'meditate':
        (n.id==='forge'||n.id==='market')&&label==='work'&&phase!=='night'?'work':'idle';
      if(n.id==='elder'&&label==='board')n.pose='read';
      n.wait=visits.length===1?12:3+n.style*.5+(label==='work'?3:0);
      n.direction={x:n.id==='forge'?-1:1,y:1};return;
    }
  }
  const dest=n.path[0];if(!dest)return;
  const d=distance(n.pos,dest),speed=(wet?.92:n.id==='elder'?.47:.63)*dt;
  if(d<.045){n.path.shift();return;}
  const scale=Math.min(speed,d)/d,prev=n.pos;
  n.pos=move(prev,(dest.x-prev.x)*scale,(dest.y-prev.y)*scale);
  const stride=distance(prev,n.pos);
  if(stride<.0001){n.path=[];n.wait=.3;n.pose='idle';return;}
  const face=project(n.pos.x-prev.x,n.pos.y-prev.y);
  n.direction={x:Math.abs(face.x)>.01?Math.sign(face.x):n.direction.x,y:Math.sign(face.y)};
  n.phase+=Math.PI*2*stride/.92;n.pose='walk';
}
const nightLines={
  forge:'Lửa trong lò đã nhỏ. Đặt kiếm bên đèn, ta vẫn xem được từng vết mẻ.',
  market:'Ta vừa xếp xong sạp hàng. Lại đây dưới đèn, ta giúp ngươi xem túi đồ.',
  elder:'Cả sân đình đã lên đèn. Ngày mai ngươi muốn bắt đầu từ việc gì?',
  shrine:'Đêm xuống rồi. Ngồi cạnh ta một lát, nghe dòng suối qua thềm đá.'
};
const rainLines={
  forge:'Nép vào mái lò cho khô áo. Đưa kiếm đây để ta xem.',
  market:'Cất túi đồ vào dưới mái hiên kẻo ngấm mưa.',
  elder:'Đợi mưa ngớt dưới mái đình cùng ta. Ngươi đã ghi việc hôm nay chưa?',
  shrine:'Mưa gõ lên mái từng nhịp. Hãy thử thở chậm theo tiếng nước.'
};
export function residentLine(place,{phase,weather}={}) {
  if(weather==='rain')return rainLines[place.id]??place.text;
  return phase==='night'?nightLines[place.id]??place.text:place.text;
}
