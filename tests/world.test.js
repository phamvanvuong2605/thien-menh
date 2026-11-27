import test from 'node:test';
import assert from 'node:assert/strict';
import {bridge,places,props,project,SPAWN,unproject,waterAt} from '../ui/world/layout.js';
import {distance,keyboardVector,move,panCamera,route,walkable} from '../ui/world/movement.js';
import {readPosition} from '../ui/world/scene.js';
import {fresh,apply} from '../game/engine.js';
import {character} from '../game/character.js';
import {inWorldPanel,panelMarkup,placeMarkup} from '../ui/world/panels.js';
import {home} from '../ui/views.js';

function travel(start,end) {
  const path=route(start,end);
  let pos={...start};
  for(const point of path) for(let i=0;i<64;i++){
    const d=distance(pos,point);
    if(d<.05) break;
    const factor=Math.min(1,.056/d);
    pos=move(pos,(point.x-pos.x)*factor,(point.y-pos.y)*factor);
    assert.ok(walkable(pos));
  }
  return pos;
}
test('chiếu isometric và đảo phép chiếu, phím mũi tên di chuyển theo màn hình',()=>{
  const a=project(10.2,3.5);
  assert.ok(distance(unproject(a.x,a.y),{x:10.2,y:3.5})<1e-9);
  for(const [key,axis,dir] of [['w','y',-1],['a','x',-1],['s','y',1],['d','x',1],
    ['arrowup','y',-1],['arrowright','x',1],['arrowleft','x',-1],['arrowdown','y',1]]) {
    const p=keyboardVector(new Set([key]));
    const step=project(p.x,p.y);
    assert.equal(Math.sign(step[axis]),dir,key);
  }
});
test('vị trí trong ao hoặc công trình bị chặn, vị trí cũ hợp lệ được khôi phục',()=>{
  assert.ok(walkable(SPAWN));
  assert.equal(walkable({x:2.5,y:12.5}),false);
  assert.equal(walkable(props.find(p=>p.art==='hall')),false);
  assert.ok(walkable(move({x:4.22,y:11.2},-.2,.12)));
  const read=value=>readPosition({getItem:()=>JSON.stringify(value)},'test');
  assert.deepEqual(read({x:2.5,y:12.5}),SPAWN);
  assert.deepEqual(read({x:10.5,y:10.5}),{x:10.5,y:10.5});
});
test('đường đi đến mọi địa điểm thông qua va chạm, kể cả giữa từng cặp địa điểm',()=>{
  for(const from of [SPAWN,...places]) for(const to of places) {
    const start=distance(from,to)<.09?SPAWN:from;
    assert.ok(walkable(start),start.id);
    const pos=travel(start,to);
    assert.ok(distance(pos,to)<1.15,(start.id??'spawn')+' → '+to.id);
  }
});
test('camera theo dõi dần và giới hạn theo kích thước cảnh',()=>{
  const next=panCamera({x:0,y:300},{x:5000,y:-5000},800,600,1,.13);
  assert.ok(next.x>0&&next.x<600);
  assert.ok(next.y>118&&next.y<300);
});
test('bảng trong làng nối đến cơ chế thật và phần thưởng cũ',()=>{
  let s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'}).state;
  const follow=places.find(p=>p.id==='elder');
  assert.match(placeMarkup(follow,true),/data-target="tasks"/);
  assert.match(placeMarkup(places.find(p=>p.id==='shrine'),false),/đánh bại Vụ Hồ/);
  assert.ok(inWorldPanel('bag'));
  assert.match(home(s),/data-world-minimap/);
  assert.match(home(s),/WASD/);
  s=apply(s,{type:'add',data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:2}},new Date(),()=> 'world-task').state;
  assert.match(panelMarkup('tasks',s,{}),/Đọc sách/);
  s=apply(s,{type:'complete',id:'world-task'}).state;
  assert.equal(character(s).xp,50);
});


test('cầu đá đi được còn lòng suối liền kề vẫn chặn',()=>{
  assert.ok(waterAt(2.7,bridge.y));
  assert.ok(walkable({x:2.7,y:bridge.y}));
  assert.equal(walkable({x:2.7,y:bridge.y-1.2}),false);
  const target={x:1.45,y:bridge.y};
  const result=travel({x:4.45,y:bridge.y},target);
  assert.ok(distance(result,target)<.16);
});

test('thợ rèn đến mọi ca và chỗ trú mưa qua các bước hợp lệ',async()=>{
  const {newResident,updateResident}=await import('../ui/world/routines.js');
  const place=places.find(p=>p.id==='forge');
  const shifts=[
    ['dawn','clear',[15.5,12.5]],['day','clear',[15.7,11.8]],
    ['dusk','clear',[15.9,12.85]],['night','clear',[15.5,12.5]],
    ['night','rain',[15.7,11.8]]
  ];
  for(const [start,sky] of shifts) for(const [phase,weather,[x,y]] of shifts){
    const resident=newResident(place);
    for(let i=0;i<400;i++)updateResident(resident,.04,start,sky);
    let arrived=false;
    for(let i=0;i<400;i++){
      updateResident(resident,.04,phase,weather);
      assert.ok(walkable(resident.pos));
      if(resident.settled&&distance(resident.pos,{x,y})<.09)arrived=true;
    }
    assert.ok(arrived,start+' '+sky+' → '+phase+' '+weather);
  }
});

test('chu kỳ khung hình đi và chạy đổi đủ tám bước và lặp đúng biên',async()=>{
  const {strideFrame}=await import('../ui/world/actors.js');
  assert.deepEqual(Array.from({length:8},(_,i)=>strideFrame((i+.5)*Math.PI/4)),[0,1,2,3,4,5,6,7]);
  assert.equal(strideFrame(2*Math.PI),0);
});

test('linh thụ nằm trên lối đi và dùng các bảng đã mở trong tiến trình',()=>{
  const landmark=places.find(p=>p.id==='spirit-tree');
  assert.ok(distance(travel(SPAWN,landmark),landmark)<1.15);
  assert.match(placeMarkup(landmark,false),/data-target="tasks"/);
  assert.match(placeMarkup(landmark,true),/data-target="focus"/);
  assert.equal(walkable(props.find(p=>p.art==='spirit-tree')),false);
});
