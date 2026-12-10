import test from 'node:test';
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {character} from '../game/character.js';
import {avatars} from '../game/content.js';
import {canWear,identityProgress,positionIdentity} from '../game/identity.js';
import {decode,read,restore,write} from '../game/storage.js';
import {heroSrc} from '../ui/art.js';
import {characterPanel,profileSelection} from '../ui/profile.js';

const date=new Date(2026,10,27,6);
const change=(state,action,d=date)=>apply(state,action,d,()=> 'milestone-test').state;
function start(){
  return change(fresh(),{type:'create',name:'Tuyết <Vân>',avatar:'Thanh Vân'});
}
test('bản lưu v1 cũ đọc được, đổi ngoại hình giữ vị trí, đồ và chỉ số',()=>{
  let s=decode(JSON.stringify(start()));
  s=change(s,{type:'add',data:{period:'once',title:'Đọc sách',field:'Học tập',priority:'Vừa',difficulty:3}});
  s=change(s,{type:'complete',id:s.tasks[0].id});
  s=change(s,{type:'equip',id:'sword'});
  const position=positionIdentity(s.profile);
  const after=change(s,{type:'appearance',avatar:'Kim Diệp',outfit:'traveler'});
  assert.deepEqual(character(after),character(s));
  assert.deepEqual(after.grants,s.grants);
  assert.deepEqual(after.equipped,s.equipped);
  assert.deepEqual(after.tasks,s.tasks);
  assert.equal(positionIdentity(after.profile),position);
  assert.equal(decode(JSON.stringify(after)).profile.avatar,'Kim Diệp');
  assert.equal(positionIdentity(change(after,{type:'appearance',avatar:'Mặc Vũ',outfit:'traveler'}).profile),position);
  const empty=change(after,{type:'equip',id:'sword'});
  assert.equal(character(after).attack-character(empty).attack,6);
  assert.equal(empty.equipped.weapon,undefined);
});
test('mốc 30 phút chỉ ghi một lần, ngoại hình giữ qua lưu và khôi phục',()=>{
  let s=start();
  const keep={type:'appearance',avatar:'Thanh Vân',outfit:'cultivator'};
  assert.throws(()=>change(s,keep),/chưa được mở khóa/);
  s=change(s,{type:'focusStart',minutes:30,client:'tab'});
  assert.equal(canWear(s,'cultivator'),false);
  const end=new Date(s.timer.end);
  s=change(s,{type:'tick',id:s.timer.id,client:'tab'},end);
  s=change(s,{type:'focusConfirm',id:s.timer.id,extra:30},end);
  assert.equal(canWear(s,'cultivator'),true);
  assert.equal(identityProgress(s).title,'Tĩnh Tâm Lữ Khách');
  assert.equal(change(s,{type:'focusConfirm',id:'milestone-test'},end),s);
  const result=change(s,keep);
  assert.deepEqual(character(result),character(s));
  assert.equal(change(result,keep),result);
  const records=new Map();
  const storage={getItem:k=>records.get(k)??null,setItem:(k,v)=>records.set(k,v)};
  write(storage,start());
  restore(storage,JSON.stringify(result));
  assert.equal(read(storage).profile.outfit,'cultivator');
  assert.throws(()=>decode(JSON.stringify({...start(),profile:{...start().profile,outfit:'cultivator'}})),/không hợp lệ/);
  assert.throws(()=>decode(JSON.stringify({...s,profile:{...s.profile,originAvatar:'__proto__'}})),/không hợp lệ/);
});
test('hồ sơ dựng đủ tiến trình, ô trang bị và bản xem thử ngoại hình',async()=>{
  const s=start(),p=profileSelection(s.profile);
  const overview=characterPanel(s,p);
  assert.match(overview,/Tuyết &lt;Vân&gt;/);
  assert.match(overview,/Tài phú<small>Ghi nhận/);
  assert.doesNotMatch(overview,/Trí tuệ<small>Ghi nhận/);
  assert.match(overview,/tự đọc Bia đá vô danh/);
  assert.match(overview,/Mốc 30 phút tập trung/);
  const gear=characterPanel(s,{...p,tab:'gear'});
  assert.match(gear,/Pháp bảo/);
  assert.match(gear,/Giày/);
  assert.match(gear,/Ô Pháp bảo mở khi nhập Luyện Khí/);
  assert.doesNotMatch(gear,/Chưa có cơ chế/);
  assert.equal((gear.match(/Ô trống/g)??[]).length,4);
  assert.match(gear,/Thần phẩm/);
  const preview=characterPanel(s,{...p,tab:'looks',outfit:'cultivator',avatar:'Mặc Vũ',pose:'meditate'});
  assert.match(preview,/ink-meditate.webp/);
  assert.match(preview,/data-action="profile-apply" class="primary" disabled/);
  for(const avatar of avatars){
    for(const pose of ['idle','back','meditate','portrait','walk','run','greet']){
      await access(new URL('..'+heroSrc(avatar,pose,'cultivator'),import.meta.url));
    }
  }
});

test('thông báo cấp chỉ lấy chênh lệch và tách dấu mốc khỏi cấp độ',async()=>{
  const {progressionChanges}=await import('../ui/effects.js');
  const initial=start();
  let s=change(initial,{type:'add',data:{period:'once',title:'Đọc sách',field:'Học tập',priority:'Vừa',difficulty:3}});
  const trained=change(s,{type:'complete',id:s.tasks[0].id});
  const level=progressionChanges(s,trained);
  assert.equal(level.level,2);
  assert.deepEqual(level.milestones,['first']);
  assert.ok(level.stats.some(([name,increase])=>name==='Sinh mệnh'&&increase===5));
  assert.equal(progressionChanges(trained,decode(JSON.stringify(trained))),null);
  s=change(initial,{type:'focusStart',minutes:30,client:'tab'});
  const end=new Date(s.timer.end);
  s=change(s,{type:'tick',id:s.timer.id,client:'tab'},end);
  const focused=change(s,{type:'focusConfirm',id:s.timer.id,extra:30},end);
  assert.deepEqual(progressionChanges(s,focused),{level:0,stats:[],milestones:['still']});
});
