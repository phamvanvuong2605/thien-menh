import test from 'node:test';
import assert from 'node:assert/strict';
import {explorationPlaces} from '../game/content.js';
import {direction,metric} from '../game/grove-map.js';
import {trailEntry,trailLinks,trailWaypoints} from '../game/trail-layout.js';
import {clearTrailLine,routeTrail,stepTrail,walkableTrail} from '../game/trail-movement.js';

test('mỗi đoạn đường vẽ nối đúng mặt đất, lòng suối chỉ qua được trên cầu',()=>{
  for(const [a,b] of trailLinks)assert.ok(clearTrailLine(trailWaypoints[a],trailWaypoints[b]),a+' → '+b);
  assert.equal(walkableTrail({x:316,y:407}),false);
  assert.equal(walkableTrail({x:319,y:478}),false);
  assert.equal(walkableTrail({x:323,y:443}),true);
  assert.equal(walkableTrail({x:754,y:300}),false);
  const start=trailWaypoints.bridge;
  const stopped=stepTrail(start,{x:0,y:1},100);
  assert.ok(stopped.y<465&&walkableTrail(stopped));
  assert.equal(walkableTrail({x:580,y:662}),false,'Không đi xuyên bụi trúc giữa gốc.');
});

test('tự tìm đường quanh vách và qua cầu, đi được theo cùng va chạm của bàn phím',()=>{
  const endpoints=[trailEntry,...Object.values(explorationPlaces)];
  for(const start of endpoints)for(const end of endpoints){
    if(start===end)continue;
    const path=routeTrail(start,end);
    assert.ok(path.length);
    assert.deepEqual(path.at(-1),end);
    let current=start,length=0;
    for(const waypoint of path){
      assert.ok(clearTrailLine(current,waypoint));
      while(metric(current,waypoint)>.02){
        const stride=Math.min(metric(current,waypoint),168/120);
        const next=stepTrail(current,direction(current,waypoint),stride);
        const moved=metric(current,next);
        assert.ok(moved>.001);
        current=next;length+=moved;
      }
    }
    if(start===trailEntry)assert.ok(length/168<7,'Từ cổng tới mỗi nơi dưới 7 giây tự đi.');
  }
  assert.equal(clearTrailLine(trailEntry,explorationPlaces.stele),false);
  assert.equal(clearTrailLine(explorationPlaces.stream,explorationPlaces.herbs),false);
  assert.deepEqual(routeTrail(trailEntry,{x:-20,y:5}),[]);
});
