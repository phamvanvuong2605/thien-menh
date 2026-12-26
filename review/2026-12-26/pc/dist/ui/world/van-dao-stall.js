import {outdoorCarryWaypoints,hallCarryWaypoints} from './lam-cargo/lift-partial.mjs';
import {createLamLiftHost} from './lam-cargo/lift-host.mjs';
import {canLatchJoinedBasket,drawJoinedBasketTag} from './joined-basket-tag.js';
import {stallScene} from '../../game/van-dao-world.js';
import {project,unproject} from './layout.js';
import {between,distance,navigationFor} from './movement.js';
import {villageNavigation as nav,stationSolids,workBay} from './forge-stage.js';
import {personalSpace,residentStop} from './tan-sinh-meeting.js';

// This scene moves the *existing* cast. No second copy of a person, new
// landmark, collision, reward source, local store, timer or journal link.
const point=(x,y)=>({x,y});
const foot=p=>project(p.x,p.y);
const post=point(8.35,15.28),desk=point(11.51,8.70);
const shop=point(8.86,14.3),porch=point(10.65,9.49),gate=point(12.94,16.36);
const bookAt=point(10.93,9.23),shelf=point(7.13,15.03);
const hallOffset=unproject(-30,4),hallBasket=point(bookAt.x+hallOffset.x,bookAt.y+hallOffset.y);
const shopFoot=foot(point(7.3,14.5));
function dot(ctx,x,y,w,h,fill){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
}
function stroke(ctx,color,width,...points){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke();
}
function basket(ctx,empty,night,attachedTag=false,qty=empty?0:12){
  dot(ctx,1,0,16,4,'#13181073');
  const b=ctx.createLinearGradient(-15,0,15,0);
  b.addColorStop(0,'#613b21');b.addColorStop(.28,night?'#b78f5b':'#ffca7b');
  b.addColorStop(.64,night?'#715235':'#b68040');b.addColorStop(1,'#543626');
  ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(-14,-16);ctx.lineTo(-12,-3);
  ctx.quadraticCurveTo(0,3,12,-3);ctx.lineTo(14,-16);ctx.fill();
  for(let i=-11;i<=11;i+=2)stroke(ctx,'#4935219c',.7,[i*1.13,-15],[i,-2]);
  for(let i=-13;i<=-5;i+=2.3)stroke(ctx,'#ffc88379',.8,[-12,i],[0,i+2],[12,i]);
  dot(ctx,0,-16,14.5,4,night?'#a57e4b':'#e4b46b');dot(ctx,0,-16,13,3.1,'#412d21');
  if(!empty)for(let i=0;i<Math.round(29*Math.max(0,Math.min(12,qty))/12);i++){
    const r=Math.sqrt(i),a=i*2.4;
    dot(ctx,Math.sin(a)*r*2,-17+r*Math.cos(a)*.6,1.55,.95,i%3?'#be8e47':'#f3d18d');
  }
  stroke(ctx,'#731c11',3.3,[-13,-12],[-2,-10],[7,-10],[13,-12]);
  stroke(ctx,'#e95839',1.8,[-13,-13],[-2,-11],[6,-11],[13,-13]);
  stroke(ctx,'#c43922',2.3,[3,0],[4,-11],[9,-3],[4,-11],[1,-13],[1,-10],[5,-11],[8,-14],[9,-11],[5,-11]);
  if(attachedTag)drawJoinedBasketTag(ctx,night);
}
export function paintRecipientBasket(ctx,qty,night){basket(ctx,qty===0,night,false,qty);}
function yoke(ctx,progress,empty,night){
  const sway=2*Math.sin(progress);
  for(const end of [-1,1]){
    ctx.save();ctx.translate(end*23,0);ctx.rotate(.04*Math.sin(progress));
    stroke(ctx,night?'#c9b17b':'#5d452b',1.3,[-9,-10],[0,-29],[9,-10]);
    ctx.translate(sway*.25,0);
    const shade=ctx.createLinearGradient(-10,0,10,0);
    shade.addColorStop(0,'#50351f');shade.addColorStop(.36,night?'#b09864':'#f0bd72');
    shade.addColorStop(.72,'#996638');shade.addColorStop(1,'#452c1a');
    if(!empty){
      for(let j=0;j<2;j++){
        ctx.save();ctx.translate(-1,-13-j*4);ctx.rotate(end*.09*(j+1));
        ctx.fillStyle=j?'#803f2f':'#325345';
        ctx.beginPath();ctx.roundRect(-7,-2.6,15,5,2);ctx.fill();
        stroke(ctx,j?'#d1915b':'#7d9480',1,[-6,-2],[6,-2]);
        dot(ctx,6,.3,1.1,1.6,j?'#ac6749':'#5e7c6b');
        stroke(ctx,'#e0c487',1,[-3,-2],[-3,2]);ctx.restore();
      }
    }
    ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(-7,-1);
    ctx.quadraticCurveTo(0,1,7,-1);ctx.lineTo(10,-10);ctx.fill();
    for(let i=-7;i<=7;i+=2)stroke(ctx,'#4b311f9a',.75,[i*1.18,-9],[i,-1]);
    for(let j=0;j<4;j++)stroke(ctx,'#f2be7288',.8,[-9+j*.52,-9+j*2],[0,-8+j*2],[9-j*.52,-9+j*2]);
    stroke(ctx,'#412e1b',1.6,[-10,-10],[0,-9],[10,-10]);
    stroke(ctx,'#ecbb70',.8,[-10,-11],[0,-10],[10,-11]);
    stroke(ctx,'#5a3922',1.25,[-3,-31],[2,-29],[-1,-27]);
    ctx.restore();
  }
  stroke(ctx,'#55311c',3,[-28,-30],[0,-27],[28,-30]);
  stroke(ctx,'#d7a75b',1.5,[-28,-30.8],[0,-27.8],[28,-30.8]);
}
function book(ctx,stone,shut,night){
  dot(ctx,0,0,21,5,'#17181170');
  for(let i of [-1,1])stroke(ctx,'#57301d',3,[i*15,-1],[i*16,-13]);
  ctx.fillStyle=night?'#6a4527':'#996135';ctx.fillRect(-19,-16,38,6);
  stroke(ctx,'#51311c',2,[-20,-11],[20,-11]);
  ctx.fillStyle='#d9c7a3';ctx.fillRect(-12,-18,shut?12:24,4);
  if(shut){ctx.fillStyle='#4e5b46';ctx.fillRect(-12,-19,13,4);}
  else{
    for(let i=0;i<2;i++)stroke(ctx,'#69472a',.6,[-10,-17+i*2],[-2,-17+i*2]);
    if(stone)dot(ctx,8,-18,4,2.7,'#48534c');
    else stroke(ctx,'#614323',2,[4,-16],[11,-25]);
  }
}
function curtain(ctx){
  const linen=ctx.createLinearGradient(0,-86,0,-22);
  linen.addColorStop(0,'#573928');linen.addColorStop(1,'#946739');
  ctx.globalAlpha=.89;ctx.fillStyle=linen;ctx.fillRect(-57,-77,76,51);
  for(let x=-55;x<19;x+=3)stroke(ctx,'#e5b57150',1,[x,-75],[x-1,-27]);
  stroke(ctx,'#efd08e',1.6,[-55,-74],[-55,-29],[16,-29],[16,-76]);
  stroke(ctx,'#3d251c',3,[-59,-26],[21,-26]);
}
function tag(ctx,time){
  ctx.rotate(.10*Math.sin(time*1.8));stroke(ctx,'#9a361a',1.8,[0,0],[0,11]);
  ctx.fillStyle='#4e351f';ctx.fillRect(-8,9,16,15);
  ctx.fillStyle='#f3cd82';ctx.fillRect(-7,9,14,14);dot(ctx,-4,16,1.4,1.4,'#5e2a1c');
  stroke(ctx,'#993927',1.2,[6,21],[0,15],[4,16],[6,21],[5,12]);
}

export function createStall(npcs,getStall,player,{residentCueResearch=false,joinedTagResearch=false,pickupGeometryResearch=false,liftResearch=false,cargoResearch=false,autonomousCargoResearch=false,shopReceiptResearch=false,probePoint=()=>null}={}){
  const lam=npcs.find(n=>n.id==='market'),an=npcs.find(n=>n.id==='elder');
  if(!getStall||!lam||!an)return null;
  let raw=getStall(),c=stallScene(raw);
  let seedMoving=false,seedAtHall=c.active&&c.hall,physical=residentCueResearch;
  let hallDeposit=null,cargoStart=null,cargoStride=0,anDeskArrival=null,anShopArrival=null,joinedBasket=null,joinedCount=0,pickupStage='none',pickupArrival=null,cargoJob=null,cargoWaypoints=[],cargoReached=false,cargoBlocked=null,seedOutdoor=false,outdoorDeposit=null,autonomousOriginal=false,originalDutyDone=false,anReturn=null;
  const pickupApproach=point(7.04,15.71),pickupStand=point(7.40,15.71),outdoorBasket=point(10.35,14.10);
  const goals=new Map();
  let lamDeparture=null;
  function rest(n){
    n.path=[];n.station='';n.wait=0;n.shift='vd';n.settled=false;n.attention=0;
    n.pose=n===an&&c.hall?'read':'idle';
    n.direction={x:n===lam?(c.away?-1:c.shop?-1:1):c.shop?1:-1,y:1};
  }
  function locate(n,where,immediate){
    rest(n);
    const final=distance(where,player)<.55||!personalSpace(player,where)?
      residentStop(where,player,nav.walkable,npcs.filter(o=>o!==n).map(o=>o.pos))||where:where;
    if(immediate){n.pos=final;goals.delete(n);return;}
    goals.set(n,{dest:final,path:nav.route(n.pos,final),retry:0});
  }
  function arrange(immediate){
    goals.clear();seedMoving=false;seedAtHall=c.active&&c.hall&&!residentCueResearch;
    hallDeposit=null;cargoStart=null;cargoStride=0;anDeskArrival=null;anShopArrival=null;joinedBasket=null;pickupStage='none';pickupArrival=null;cargoJob=null;cargoWaypoints=[];cargoReached=false;cargoBlocked=null;seedOutdoor=false;outdoorDeposit=null;autonomousOriginal=false;originalDutyDone=false;anReturn=null;lamDeparture=null;
    if(!c.active){
      // Returning from a conversation at the gate can skip all walk frames:
      // reduced motion, or immediately asking to visit the reopened stall.
      // Release our two actors at their own stations; the usual schedules
      // resume unchanged on the next animated frame.
      for(const [n,site] of [[lam,shop],[an,desk]]){
        if(n.shift!=='vd')continue;
        if(physical)rest(n);else locate(n,site,true);
        n.shift='';n.pose='idle';
      }
      return;
    }
    locate(an,c.shop?post:desk,immediate);
    locate(lam,c.away?gate:shop,immediate);
    if(pickupGeometryResearch&&!immediate&&c.active&&!c.away){
      // Geometry-only comparator: the actual shelf stays full until real art
      // contact exists. No fake seedMoving, no public deposit or tag.
      pickupStage='approaching-shelf';seedAtHall=false;seedMoving=false;
      goals.set(lam,{dest:pickupApproach,path:nav.route(lam.pos,pickupApproach),retry:0,kind:'pickup-approach'});
    }else if(!immediate&&c.hall&&distance(lam.pos,porch)>(physical ? .08 : 1.2)){
      seedMoving=true;seedAtHall=false;cargoStart={...lam.pos};cargoStride=0;
      locate(lam,porch,false);
    }
  }
  arrange(!residentCueResearch);
  function sync(visitor,immediate=false,deferDeparture=false){
    if(physical)immediate=false;
    player=visitor;
    const w=getStall();
    if(raw!==w){
      raw=w;
      if(c.step===w?.step)return;
      const prev=c;c=stallScene(w);
      if(c.active&&prev.active&&c.hall===prev.hall&&c.away&&!immediate){
        if(!seedMoving&&!deferDeparture)locate(lam,gate,false);
      }else arrange(immediate);
    }
  }
  function prepare(id,visitor){
    sync(visitor,!physical);
    if(physical)return;
    // Explicit "go to" skips arrival choreography. The player walks the
    // actual path and the normal conversation/merchant actions stay intact.
    if(c.active&&goals.size&&(id==='market'||id==='elder'))arrange(true);
  }
  function advance(n,goal,dt){
    const cargoLeg=goal.kind==='cargo-way';
    const strictPickup=goal.kind?.startsWith('pickup-')||cargoLeg;
    while(goal.path.length&&distance(n.pos,goal.path[0])<(strictPickup ? .003 : .02))goal.path.shift();
    if(!goal.path.length){
      if(physical&&distance(n.pos,goal.dest)>(strictPickup ? .004 : .06)){
        // Empty nav route is not an arrival/deposit. Keep the carrying
        // actor and object at the last actual position and try again.
        n.pose='idle';goal.retry-=dt;
        if(goal.retry<=0){
          goal.retry=.58;const retry=nav.route(n.pos,goal.dest);
          if(retry.length&&distance(retry.at(-1),goal.dest)<=(strictPickup ? .004 : .06))goal.path=retry;
        }
        return;
      }
      if(cargoLeg&&n===lam){
        const next=cargoWaypoints.shift();
        if(next){goals.set(lam,{dest:next,path:nav.route(n.pos,next),retry:0,kind:'cargo-way'});return;}
        cargoReached=true;rest(n);goals.delete(n);return;
      }
      if(strictPickup&&n===lam){
        if(goal.kind==='pickup-approach'){
          pickupStage='front-right-last-step';goals.set(lam,{dest:pickupStand,path:nav.route(n.pos,pickupStand),retry:0,kind:'pickup-stand'});return;
        }
        const face=n.stepVec;
        pickupArrival={pos:{...n.pos},face:face&&{...face},originalShelf:{...shelf},observedGrip:false};
        pickupStage=face?.x>0&&face?.y>0?'at-shelf-awaiting-art':'at-shelf-wrong-facing';
        rest(n);goals.delete(n);return;
      }
      if(shopReceiptResearch&&n===an&&goal.kind==='shop-keeper'&&distance(n.pos,goal.dest)<.06)anShopArrival=Object.freeze({x:n.pos.x,y:n.pos.y});
      if(joinedTagResearch&&n===an&&distance(goal.dest,desk)<.31&&distance(n.pos,goal.dest)<.06)
        anDeskArrival=Object.freeze({x:n.pos.x,y:n.pos.y});
      rest(n);goals.delete(n);
      if(n===lam&&goal.kind==='post-receipt-gate'&&lamDeparture&&distance(n.pos,gate)<=.06)
        lamDeparture={...lamDeparture,phase:'arrived',pos:{...n.pos},remaining:[]};
      if(n===an&&goal.kind==='return-desk'&&distance(n.pos,desk)<.06){anReturn=Object.freeze({...anReturn,arrived:{...n.pos}});n.pose='read';}
      if(n===lam&&seedMoving){
        seedMoving=false;seedAtHall=true;
        if(residentCueResearch&&cargoStart&&distance(cargoStart,shop)<1.85&&cargoStride>1.2&&
          distance(n.pos,goal.dest)<.06&&distance(n.pos,hallBasket)<.83){
          hallDeposit=Object.freeze({carrier:'market',from:{...cargoStart},settledAt:{...n.pos},basket:{...hallBasket},walked:cargoStride});
        }
        locate(n,c.away?gate:shop,false);
      }
      return;
    }
    const next=goal.path[0],d=distance(n.pos,next),speed=cargoLeg ? .73 : n===an?1.12:1.64;
    const p=between(n.pos,next,Math.min(1,speed*dt/d));
    if(cargoLeg&&project(p.x-n.pos.x,p.y-n.pos.y).x<-.02){cargoBlocked='unproven-mirrored-carry';return;}
    const bystanders=[player,n===an?lam.pos:an.pos,residentCueResearch?probePoint():null].filter(Boolean);
    const obstruction=bystanders.find(other=>distance(p,other)<.48&&distance(p,other)<distance(n.pos,other)-.00001);
    goal.retry=Math.max(0,goal.retry-dt);
    if(obstruction){
      n.pose='idle';
      if(goal.retry>0)return;
      goal.retry=.58;
      const obstructions=physical
        ?bystanders.map(p=>({...p,r:.32}))
        :[{...obstruction,r:.29}];
      const avoid=navigationFor([...stationSolids,workBay,...obstructions]);
      if(avoid.walkable(n.pos)&&avoid.walkable(goal.dest)){
        const path=avoid.route(n.pos,goal.dest);
        if(path.length&&distance(path.at(-1),goal.dest)<.06)goal.path=path;
      }
      return;
    }
    const stride=distance(p,n.pos);if(!stride)return;
    if(n===lam&&seedMoving&&cargoStart)cargoStride+=stride;
    const v=project(p.x-n.pos.x,p.y-n.pos.y);
    n.stepVec={x:v.x/stride,y:v.y/stride};
    n.direction={x:Math.abs(v.x)>.01?Math.sign(v.x):n.direction.x,y:Math.sign(v.y)};
    n.phase+=Math.PI*2*stride/.92;n.pose='walk';n.pos=p;
    if(n===lam&&goal.kind==='post-receipt-gate'&&lamDeparture)
      lamDeparture={...lamDeparture,pos:{...n.pos},remaining:goal.path.map(q=>({...q})),
        walked:lamDeparture.walked+stride,moves:lamDeparture.moves+1};
    if(n===an&&goal.kind==='return-desk'&&anReturn&&!anReturn.arrived&&stride>0)
      anReturn={...anReturn,walked:anReturn.walked+stride,moves:anReturn.moves+1};
  }
  function beginOriginalCargo(exchange){
    if(!autonomousCargoResearch||c.step!=='rest'||autonomousOriginal||cargoJob||seedOutdoor||
       !exchange||exchange.speaker!==lam.id||exchange.requester!=='lower-hamlet-seed'||exchange.consent!==true||
       !exchange.recipient||distance(lam.pos,exchange.recipient)>1.9||lam.pose==='walk')return false;
    autonomousOriginal=true;pickupStage='approaching-shelf';seedAtHall=false;seedMoving=false;
    goals.set(lam,{dest:pickupApproach,path:nav.route(lam.pos,pickupApproach),retry:0,kind:'pickup-approach'});return true;
  }
  function finishShopDuty(custody,route){
    if(!shopReceiptResearch||!c.shop||!c.active||!outdoorDeposit||!joinedBasket||anReturn||
       custody?.phase!=='outside-rest'||custody.redBasket!==0||custody.clothBag!==12||!custody.bagClosed||!route?.loaded||
       !route.records?.some(r=>r.type==='crossed-gate'&&r.direction==='out')||goals.has(an)||distance(an.pos,joinedBasket.anAt)>.18)return false;
    anReturn=Object.freeze({from:{...an.pos},dest:{...desk},arrived:null,walked:0,moves:0});
    rest(an);goals.set(an,{dest:desk,path:nav.route(an.pos,desk),retry:0,kind:'return-desk'});return true;
  }
  function releaseOriginalDuty(custody){
    if(!autonomousOriginal||originalDutyDone||custody?.phase!=='outside-rest'||custody.redBasket!==0||custody.clothBag!==12||!custody.bagClosed||!outdoorDeposit||goals.has(lam))return false;
    originalDutyDone=true;lam.shift='';lam.wait=0;lam.station='';lam.settled=false;lam.path=[];lam.pose='idle';return true;
  }
  function update(n,dt,moving){
    if((!c.active&&!(autonomousOriginal&&!originalDutyDone&&n===lam))||n!==an&&n!==lam)return false;
    if(!moving){if(goals.size&&!physical)arrange(true);return true;}
    const goal=goals.get(n);
    if(n===lam&&goal?.kind==='cargo-way'&&cargoBlocked==='unproven-mirrored-carry'){
      goal.retry-=dt;
      if(goal.retry<=0){
        goal.retry=.50;
        const obstructions=[player,an.pos,probePoint()].filter(Boolean).map(p=>({...p,r:.48}));
        const solver=navigationFor([...stationSolids,workBay,...obstructions]);
        const route=solver.route(n.pos,goal.dest);let prior=n.pos;
        const supported=route.length&&distance(route.at(-1),goal.dest)<.004&&route.every(p=>{const v=project(p.x-prior.x,p.y-prior.y);prior=p;return v.x>=-.02;});
        if(supported){goal.path=route;cargoBlocked=null;}
      }
    }
    if(goal&&!(n===lam&&c.shop&&c.away&&goals.has(an))&&!(n===lam&&cargoBlocked))advance(n,goal,dt);
    else n.phase+=dt*2;
    if(liftResearch&&n===lam&&pickupStage==='at-shelf-awaiting-art'&&!cargoJob)cargoJob=createLamLiftHost({target:c.shop||autonomousOriginal?outdoorBasket:hallBasket});
    if(liftResearch&&n===lam&&cargoJob&&!cargoBlocked){
      const v=cargoJob.tick(n,dt,moving,player,probePoint(),cargoReached);
      if(v.failed>0){cargoBlocked='native-contact-rejected';return true;}
      if(cargoResearch&&v.state==='carry-ready'&&cargoJob.startCarry(n)){
        const planned=c.shop||autonomousOriginal?outdoorCarryWaypoints:hallCarryWaypoints;
        cargoWaypoints=planned.slice(1);cargoReached=false;
        const first=planned[0];goals.set(lam,{dest:first,path:nav.route(n.pos,first),retry:0,kind:'cargo-way'});
        pickupStage='actual-loaded-cargo';
      }
      if(v.custody.owner==='ground'&&!hallDeposit&&!outdoorDeposit){
        const record=Object.freeze({carrier:'market',from:{...pickupStand},settledAt:{...n.pos},basket:{...(c.shop||autonomousOriginal?outdoorBasket:hallBasket)},walked:v.walkedTiles});
        if(c.shop||autonomousOriginal){seedOutdoor=true;outdoorDeposit=record;if(c.shop&&shopReceiptResearch){const dest=point(9.95,13.80);rest(an);goals.set(an,{dest,path:nav.route(an.pos,dest),retry:0,kind:'shop-keeper'});}}
        else{seedAtHall=true;hallDeposit=record;}
        pickupStage='actual-material-placed';
      }
      if(v.state==='complete'&&pickupStage==='actual-material-placed'){
        pickupStage='cargo-cleared';
        locate(lam,c.away?gate:autonomousOriginal?point(9.95,13.80):shop,false);
      }
    }

    return true;
  }
  function layers(ctx,time,light,elderAway=false,receipt=null,drawParked=null){
    const night=light==='night',out=c.away&&!seedMoving&&!(c.shop&&goals.has(an));
    const list=[],put=(p,draw,dy=0)=>list.push({p,depth:p.y+dy,draw});
    const p=foot(bookAt);
    put(p,()=>book(ctx,elderAway||c.shop&&!anReturn?.arrived,!elderAway&&c.hall&&c.home,night));
    if(seedMoving)put(foot(lam.pos),()=>{ctx.translate(-19,-16);basket(ctx,false,night);},1);
    else if(seedAtHall&&!receipt?.replace)put(point(p.x-30,p.y+4),()=>{basket(ctx,!!receipt?.empty,night,Boolean(joinedCurrent()),receipt?.quantity??12);if(receipt?.parked||receipt?.idle&&joinedCurrent())drawParked?.(ctx);});
    else if(seedOutdoor&&!receipt?.replace)put(foot(outdoorBasket),()=>{basket(ctx,!!receipt?.empty,night,Boolean(joinedCurrent()),receipt?.quantity??12);if(receipt?.parked||receipt?.idle)drawParked?.(ctx);});
    else if(!seedAtHall&&!seedOutdoor&&!cargoJob?.ownsBasket())put(foot(shelf),()=>basket(ctx,c.home,night));
    if(c.hung)put(point(shopFoot.x-52,shopFoot.y-79),()=>tag(ctx,time),82);
    if(c.hall&&c.active&&seedAtHall)put(shopFoot,()=>curtain(ctx),1);
    if(out)put(foot(lam.pos),()=>{
      ctx.rotate(lam.direction.x>0?-.09:.09);ctx.translate(0,-24+(time&&lam.pose==='walk'?1.05*Math.sin(lam.phase*2):0));
      yoke(ctx,time&&lam.pose==='walk'?lam.phase:0,false,night);
    },-1);
    else put(point(-182,512),()=>{dot(ctx,1,1,32,5,'#231c1468');yoke(ctx,0,c.home,night);});
    return list;
  }
  function beginPhysical(visitor){physical=true;sync(visitor,false);}
  function expected(id){
    if(id!=='elder'&&id!=='market')return null;
    const n=id==='elder'?an:lam;
    if(!c.active)return {...n.pos};
    if(shopReceiptResearch&&c.shop&&id==='elder')return {...(goals.get(an)?.dest??an.pos)};
    return {...(id==='elder'?c.shop?post:desk:c.away?gate:shop)};
  }
  function physicalOwns(n){return physical&&(c.active&&(n===an||n===lam)||autonomousOriginal&&!originalDutyDone&&n===lam);}
  function debug(){return {step:c.step,physical,seedMoving:seedMoving||!!cargoJob?.ownsBasket(),seedAtHall,lamGoal:goals.get(lam)?.dest??null,anGoal:goals.get(an)?.dest??null,
    basketState:seedMoving||cargoJob?.ownsBasket()?'carried-by-lam':seedAtHall?'at-hall':seedOutdoor?'outdoor-stall':'at-stall',
    basketWorld:cargoJob?.ownsBasket()?unproject(cargoJob.view().custody.pos.x,cargoJob.view().custody.pos.y):seedMoving?lam.pos:seedAtHall?hallBasket:seedOutdoor?outdoorBasket:shelf,pickupStage,pickupArrival,cargoArt:cargoJob?.view()??null,cargoBlocked,cargoReached,outdoorDeposit,autonomousOriginal,originalDutyDone,anReturn,bookHeld:!!(c.shop&&!anReturn?.arrived)};}
  // This is observed native custody from physical work, not c.hall/c.ready.
  function publicHallDeposit(){return residentCueResearch&&seedAtHall&&!seedMoving?hallDeposit:null;}
  function returnedBearer(){
    return publicHallDeposit()&&!goals.has(lam)&&lam.pose!=='walk'&&distance(lam.pos,shop)<.70?lam:null;
  }
  function joinedCurrent(){
    return joinedTagResearch&&joinedBasket&&joinedBasket.deposit===(joinedBasket.which==='basket-at-outdoor'?outdoorDeposit:publicHallDeposit())?joinedBasket:null;
  }
  function latchCurrentTag(publicAn){
    if(!joinedTagResearch)return false;
    const shopCurrent=shopReceiptResearch&&c.shop&&seedOutdoor&&outdoorDeposit&&!autonomousOriginal;
    const dep=shopCurrent?outdoorDeposit:publicHallDeposit();
    if(joinedBasket&&joinedBasket.deposit!==dep)joinedBasket=null;
    if(joinedBasket)return false;
    const arrival=shopCurrent?anShopArrival:anDeskArrival;
    if(!canLatchJoinedBasket({deposit:dep,anArrival:arrival,anPos:an.pos,
      anPublic:publicAn===an&&!goals.has(an)&&an.pose!=='walk',
      basketOnHallGround:shopCurrent?seedOutdoor:seedAtHall&&!seedMoving}))return false;
    joinedBasket=Object.freeze({kind:'current-attached-prop',joinObserved:false,which:shopCurrent?'basket-at-outdoor':'basket-at-porch',
      anAt:{...an.pos},basket:{...(shopCurrent?outdoorBasket:hallBasket)},deposit:dep});
    joinedCount++;
    return true;
  }
  function tagDiagnostic(){
    const held=joinedCurrent();
    return {latches:joinedCount,anDeskArrival,tag:held,pegHalf:c.hung,anShopArrival};
  }
  function restoreTerminal(snapshot,deferDeparture=false){
    if(!residentCueResearch||!joinedTagResearch||!snapshot||!c.hall||!c.active)return false;
    // This is the setup of a new mounted scene, not a live route teleport.
    // Use only the independently validated recorded terminal positions.
    goals.clear();seedAtHall=true;seedMoving=false;cargoStart=null;cargoStride=0;
    rest(lam);rest(an);lam.pos={...snapshot.lam};an.pos={...snapshot.an};
    hallDeposit=Object.freeze({...snapshot.deposit,restored:true});
    anDeskArrival=Object.freeze({...snapshot.an});joinedCount=snapshot.latches;
    joinedBasket=Object.freeze({kind:'current-attached-prop',joinObserved:false,which:'basket-at-porch',anAt:{...an.pos},basket:{...hallBasket},deposit:hallDeposit,restored:true});
    if(!deferDeparture&&c.away&&snapshot.legacy.step==='atHall')locate(lam,gate,false);
    return true;
  }
  function keeperCargoCheckpoint(){
    if(!['atShop','atHall'].includes(c.step)||goals.has(an)||an.pose==='walk'||joinedBasket||outdoorDeposit||hallDeposit)return null;
    return {pos:{...an.pos},pose:an.pose,phase:an.phase,direction:{...an.direction},deskArrival:anDeskArrival?{...anDeskArrival}:null};
  }
  function restoreLift(q,keeper=null){
    const direct=!keeper;
    if(!cargoResearch||(direct?(!autonomousCargoResearch||c.step!=='rest'):
      (!c.active||!['atShop','atHall'].includes(c.step)))||seedOutdoor||cargoJob)return false;
    const candidate=createLamLiftHost({target:direct||c.shop?outdoorBasket:hallBasket,restore:q,waypoints:direct||c.shop?outdoorCarryWaypoints:hallCarryWaypoints});
    goals.clear();rest(lam);lam.pos={...q.root};autonomousOriginal=direct;
    if(keeper){
      rest(an);an.pos={...keeper.pos};an.pose=keeper.pose;an.phase=keeper.phase;an.direction={...keeper.direction};
      anDeskArrival=keeper.deskArrival?Object.freeze({...keeper.deskArrival}):null;
    }
    pickupStage=q.state==='carry'?'actual-loaded-cargo':'at-shelf-awaiting-art';cargoJob=candidate;
    if(q.state==='carry'){cargoWaypoints=structuredClone(q.waypoints);goals.set(lam,structuredClone(q.goal));}
    return true;
  }
  function restoreOutdoor(snapshot,kind,deskProof){
    if(!snapshot||!cargoResearch||kind==='shop'&&(!shopReceiptResearch||!c.shop||!c.active)||
       kind==='direct'&&(!autonomousCargoResearch||c.step!=='rest'))return false;
    goals.clear();seedOutdoor=true;seedAtHall=false;seedMoving=false;
    cargoJob=null;cargoReached=true;pickupStage='cargo-cleared';autonomousOriginal=kind==='direct';
    rest(lam);lam.pos={...snapshot.actors.lam};rest(an);an.pos={...snapshot.actors.an};
    outdoorDeposit=Object.freeze({...snapshot.deposit,restored:true});joinedCount=0;joinedBasket=null;
    if(kind==='shop'){
      anShopArrival=Object.freeze({...an.pos});joinedCount=1;
      joinedBasket=Object.freeze({kind:'current-attached-prop',joinObserved:false,which:'basket-at-outdoor',
        anAt:anShopArrival,basket:{...outdoorBasket},deposit:outdoorDeposit,restored:true});
      if(deskProof){
        an.pos={...deskProof.arrived};an.pose='read';
        anDeskArrival=Object.freeze({...an.pos});
        anReturn=Object.freeze({from:{...deskProof.from},dest:{...deskProof.dest},arrived:{...deskProof.arrived},
          walked:deskProof.walked,moves:deskProof.moves,restored:true});
      }
    }
    return true;
  }
  function resumeLamDeparture(checkpoint){
    if(!checkpoint||!c.away||!c.active||!nav.walkable(checkpoint.pos))return false;
    rest(lam);goals.delete(lam);lam.pos={...checkpoint.pos};
    if(checkpoint.phase==='arrived'){lamDeparture=structuredClone(checkpoint);return true;}
    // Replan native navigation from the last observed position; never teleport
    // along a stored route or assume its obstruction remains the same.
    const remaining=nav.route(lam.pos,gate);
    if(!remaining?.length||distance(remaining.at(-1),gate)>.025||
       remaining.some(q=>!nav.walkable(q)))return false;
    lamDeparture={...checkpoint,phase:'walking',remaining:remaining.map(q=>({...q}))};
    goals.set(lam,{dest:gate,path:remaining,retry:0,kind:'post-receipt-gate'});
    return true;
  }
  function freezeLamDeparture(){goals.delete(lam);rest(lam);}
  function departureWork(){return lamDeparture;}
  return {sync,prepare,update,layers,restoreLift,keeperCargoCheckpoint,liftCheckpoint:()=>{
   const q=cargoJob?.liftCheckpoint();
   if(q?.state==='carry')return {...q,goal:goals.get(lam),waypoints:cargoWaypoints};
   return q;
  },beginPhysical,resumeLamDeparture,departureWork,freezeLamDeparture,expected,physicalOwns,debug,publicHallDeposit,returnedBearer,latchCurrentTag,tagDiagnostic,restoreTerminal,restoreOutdoor,beginOriginalCargo,publicOutdoorDeposit:()=>outdoorDeposit,finishShopDuty,releaseOriginalDuty,cargoRender:(ctx,n,light)=>n===lam&&cargoJob?.render(ctx,light)};
}
