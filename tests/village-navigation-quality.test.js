import test from 'node:test';
import assert from 'node:assert/strict';
import {SIZE,SPAWN,places,props,bridge} from '../ui/world/layout.js';
import {route,move,walkable,distance} from '../ui/world/movement.js';

function pairs(){
  let seed=28112;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const all=[];
  for(let i=0;i<1000;i++){
    const a={x:1+rand()*20,y:1+rand()*20},b={x:1+rand()*20,y:1+rand()*20};
    if(walkable(a)&&walkable(b))all.push([a,b]);
  }
  for(const a of [SPAWN,...places])for(const b of places)if(distance(a,b)>.01)all.push([a,b]);
  return all;
}
function verifySegment(a,b){
  const steps=Math.max(1,Math.ceil(distance(a,b)/.015));
  for(let i=1;i<=steps;i++)assert.ok(walkable({x:a.x+(b.x-a.x)*i/steps,y:a.y+(b.y-a.y)*i/steps}));
}
function follow(start,path){
  let p={...start};
  for(const q of path){
    verifySegment(p,q);
    const limit=Math.ceil(distance(p,q)/.05)+100;
    for(let i=0;i<limit;i++){
      const d=distance(p,q);
      if(d<.00001)break;
      const f=Math.min(1,.05/d);
      p=move(p,(q.x-p.x)*f,(q.y-p.y)*f);
      assert.ok(walkable(p));
    }
    assert.ok(distance(p,q)<.00001,'stalled at waypoint');
  }
  return p;
}
test('click navigation reaches exact walkable positions in 642 deterministic routes',()=>{
  const all=pairs();
  assert.equal(all.length,642);
  for(const [a,b] of all){
    const p=follow(a,route(a,b));
    assert.ok(distance(p,b)<.00001,JSON.stringify({a,b,p}));
  }
});
test('open ground takes direct route and near clicks do not detour to tile centres',()=>{
  const a={x:10.51,y:12.51},b={x:10.61,y:12.59};
  assert.deepEqual(route(a,b),[b]);
  assert.deepEqual(route(a,a),[]);
});
test('blocked and invalid clicks stay on legal ground, and the bridge remains usable',()=>{
  for(const b of [props[0],{x:2.7,y:12.5},{x:.5,y:10}]){
    const end=follow(SPAWN,route(SPAWN,b));
    assert.ok(walkable(end));
    assert.ok(distance(end,b)<distance(SPAWN,b));
  }
  for(const b of [null,{x:NaN,y:1},{x:SIZE,y:1},{x:-1,y:1}])assert.deepEqual(route(SPAWN,b),[]);
  const a={x:5,y:bridge.y},b={x:1.5,y:bridge.y};
  assert.ok(distance(follow(a,route(a,b)),b)<.00001);
});
