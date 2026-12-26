import {project} from './layout.js';
import {distance,move,route,walkable} from './movement.js';

// Stops use the same navigable ground as the traveler, including the sheltered posts.
const stops={
  forge:{work:[15.7,11.8],bench:[15.5,12.5],lamp:[15.9,12.85]},
  market:{work:[8.65,14.5],stall:[8.75,15.9],store:[8.58,14.68]},
  elder:{work:[11.5,8.7],yard:[12.8,8.5],board:[9.5,9.95]},
  shrine:{work:[17.25,17.25],garden:[17.0,18.6],steps:[17.3,17.6],ridge:[10.05,20.75]}
};
const shifts={
  forge:{dawn:['bench','work'],day:['work','bench'],dusk:['lamp','work'],night:['bench']},
  market:{dawn:['store','stall'],day:['work','stall'],dusk:['stall','store'],night:['store']},
  elder:{dawn:['yard','work'],day:['board','yard','work'],dusk:['yard','work'],night:['work']},
  shrine:{dawn:['steps'],day:['garden','work'],dusk:['work','steps'],night:['steps','ridge']}
};
const sheltered={forge:'work',market:'store',elder:'work',shrine:'steps'};
export function newResident(place){
  return {...place,pos:{x:place.x,y:place.y},direction:{x:1,y:1},phase:place.style*.5,
    pose:'idle',shift:'',stop:0,wait:0,path:[],settled:false,
    completed:0,station:'',attention:0};
}
function walkTo(from,to){
  const steps=Math.ceil(distance(from,to)/.09);
  for(let i=1;i<=steps;i++){
    const f=i/steps;
    if(!walkable({x:from.x+(to.x-from.x)*f,y:from.y+(to.y-from.y)*f}))return route(from,to);
  }
  return [to];
}
// Schedules carry meaning: spend more time reading the roster than crossing
// the yard, keep a long breath on the steps, return less often to the same
// patch of ground. Do not desynchronise Đào's strikes from his animation.
function stay(n,label,visits){
  if(n.id==='shrine'&&n.shift==='night')return label==='ridge'?17:n.ridgeFinished?15:6;
  if(visits.length===1)return 15;
  if(n.id==='forge')return label==='work'?9:6;
  const cadence=[0,3.1,-.65,1.8,-.84,4.2,.17];
  const stopTime={board:9.4,steps:13.2,work:8.3,store:6.5,stall:4.1,yard:5.2,garden:6.8};
  return (stopTime[label]??6)+cadence[(n.completed+n.style)%cadence.length];
}
function watch(n,visitor,dt){
  if(n.id==='forge'||n.pose==='meditate'||n.pose==='walk')return;
  const close=visitor&&distance(n.pos,visitor)<1.92;
  if(close&&n.attention>=0){
    const dx=project(visitor.x-n.pos.x,visitor.y-n.pos.y).x;
    // Read the last word first; don't pivot through the object in one's hand.
    n.attention+=dt;
    if(n.attention>(n.pose==='read'?.72:.16)&&n.attention<3.2){
      n.pose='idle';
      if(Math.abs(dx)>8)n.direction={x:Math.sign(dx),y:1};
    }
    if(n.attention>=3.2)n.attention=-1;
  }
  if(!close)n.attention=0;
  if(n.attention<=0&&n.station){
    n.pose=n.stationPose;
    n.direction=n.stationDirection;
  }
}
export function cancelSeedDuty(n){
  if(!n?.seedDuty)return;
  n.seedDuty=null;
  n.wait=0;
  n.pose=n.stationPose='idle';
}
export function updateResident(n,dt,phase,weather,visitor,bystanders=[],seedEligible=false) {
  if(n.seedDuty&&(!seedEligible||n.shift!==phase||weather==='rain'))cancelSeedDuty(n);
  if(n.id==='shrine'&&phase!=='night')n.ridgeFinished=false;
  if(!Object.hasOwn(shifts,n.id)){n.phase+=dt*2;watch(n,visitor,dt);return;}
  const wet=weather==='rain',shift=wet?'shelter':phase;
  const visits=wet?[sheltered[n.id]]:shifts[n.id][phase];
  if(n.shift!==shift){n.shift=shift;n.stop=0;n.wait=0;n.path=[];n.settled=false;n.attention=0;n.station='';}
  if(n.wait>0){
    n.wait-=dt;n.phase+=dt*2;
    if(n.seedDuty){
      n.seedDuty.elapsed+=dt;
      if(n.wait<=0){cancelSeedDuty(n);n.seedFinished=(n.seedFinished||0)+1;}
      return; // the task keeps its own rhythm, not proximity or conversation
    }
    if(n.id==='shrine'&&n.station==='ridge'){
      n.ridgeFacesVisitor=n.wait<15.45&&visitor&&distance(n.pos,visitor)<1.65;
      n.direction=n.ridgeFacesVisitor
        ?{x:Math.sign(project(visitor.x-n.pos.x,visitor.y-n.pos.y).x)||1,y:1}
        :n.stationDirection;
    }else watch(n,visitor,dt);
    return;
  }
  if(!n.path.length){
    if(n.settled){
      if(n.id==='shrine'&&n.station==='ridge')n.ridgeFinished=true;
      n.stop=(n.stop+1)%visits.length;
    }
    if(n.id==='shrine'&&visits[n.stop]==='ridge'&&n.ridgeFinished)n.stop=0;
    const label=visits[n.stop],[x,y]=stops[n.id][label];
    if(distance(n.pos,{x,y})>.08){
      const dest={x,y};
      // She uses the outer lip of the paved apron, beside—not through—the
      // usual standing place of a visitor at the cọc. Same geometry returning.
      const lip={x:11.50,y:20.76};
      const skirt=n.id==='shrine'&&(label==='ridge'&&n.pos.x>11.60||label==='steps'&&n.pos.x<11.33);
      n.path=skirt?[...walkTo(n.pos,lip),...walkTo(lip,dest)]:walkTo(n.pos,dest);
      n.settled=false;
    }else{
      n.settled=true;
      n.pose=n.id==='shrine'&&label==='steps'?'meditate':
        (n.id==='forge'||n.id==='market')&&label==='work'&&phase!=='night'?'work':'idle';
      if(n.id==='elder'&&label==='board')n.pose='read';
      n.wait=stay(n,label,visits);n.completed++;
      if(n.id==='shrine'&&label==='ridge'){n.ridgeFinished=true;n.ridgeFacesVisitor=false;}
      n.station=label;n.stationPose=n.pose;
      n.direction={x:n.id==='forge'||label==='board'||label==='store'||n.id==='shrine'?-1:1,y:1};
      n.stationDirection=n.direction;
      if(n.id==='market'&&label==='work'){
        const cycle=n.seedStallArrivals=(n.seedStallArrivals||0)+1;
        if(seedEligible&&cycle%3===2){
          n.seedDuty={elapsed:0};
          n.wait=45;
          n.pose=n.stationPose='work';
          n.direction={x:-1,y:1};
        }
      }
      return;
    }
  }
  const dest=n.path[0];if(!dest)return;
  const d=distance(n.pos,dest),speed=(wet?.92:n.id==='elder'?.47:.63)*dt;
  if(d<.045){n.path.shift();return;}
  const scale=Math.min(speed,d)/d,prev=n.pos;
  const step=move(prev,(dest.x-prev.x)*scale,(dest.y-prev.y)*scale);
  // Yield the footpath without deleting the itinerary. A traveller who
  // arrives from behind must never trap a resident heading away from them.
  for(const other of [visitor,...bystanders]){
    if(!other)continue;
    const nextGap=distance(step,other);
    if(nextGap<(n.id==='shrine'?.46:.42)&&nextGap<distance(prev,other)-.000001){
      n.pose='idle';n.phase+=dt*2;
      return;
    }
  }
  n.pos=step;
  const stride=distance(prev,n.pos);
  if(stride<.0001){n.path=[];n.wait=.3;n.pose='idle';return;}
  const face=project(n.pos.x-prev.x,n.pos.y-prev.y);
  n.stepVec={x:face.x/stride,y:face.y/stride};
  n.direction={x:Math.abs(face.x)>.01?Math.sign(face.x):n.direction.x,y:Math.sign(face.y)};
  n.phase+=Math.PI*2*stride/.92;n.pose='walk';
}
const nightLines={
  forge:'Để đèn thấp thôi. Hắt ngang thế này, gợn nhỏ mấy cũng đổ bóng.',
  market:'Ta buộc hàng lại rồi. Cần xem bọc nào thì bảo, tháo một nút chứ mấy.',
  elder:'Sân đình lên đèn rồi. Dòng này để sáng mai đọc vậy. Ta chẳng muốn chép nhầm tên ai.',
  shrine:'Đêm xuống rồi. Ngồi cạnh ta một lát, nghe dòng suối qua thềm đá.'
};
const rainLines={
  forge:'Sát vào đây. Bên ấy dột. Áo hong được, đừng đứng gần lửa quá.',
  market:'Ướt vải còn phơi được. Để ta cất chỗ hạt giống này đã.',
  elder:'Sổ để trên cao rồi. Ngươi vào trú dưới mái đình với ta.',
  shrine:'Mưa gõ lên mái từng nhịp. Hãy thử thở chậm theo tiếng nước.'
};
export function residentLine(place,{phase,weather}={}) {
  if(weather==='rain')return rainLines[place.id]??place.text;
  return phase==='night'?nightLines[place.id]??place.text:place.text;
}
