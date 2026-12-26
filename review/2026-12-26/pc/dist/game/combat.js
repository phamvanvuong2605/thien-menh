import {activePath} from './cultivation-paths.js';
import {swordMartial} from './sword-content.js';
import {enemies} from './content.js';
import {activeWeapon,character} from './character.js';
import {today} from './tasks.js';
export function encounter(s,i) {
  const enemy=enemies[i];
  if (!enemy) throw Error('Không tìm thấy đối thủ.');
  const hero=character(s);
  if(activePath(s)==='sword'&&!swordMartial.weapons.includes(activeWeapon(s)))throw Error('Kiếm đạo cần trang bị kiếm.');
  if (s.battle || (!Object.values(s.grants).some(g=>g.type==='battle') &&
      !activeWeapon(s))) throw Error('Hãy trang bị vũ khí trước.');
  if (hero.level<enemy.level || (i>0 && !s.grants['battle:'+ (i-1)])) throw Error('Vượt qua ải trước và đạt đủ cấp.');
  if (!hero.currentHp) throw Error('Hãy dưỡng thương tại Thôn Khởi Nguyên trước khi khiêu chiến.');
  if (hero.spirit<enemy.cost) throw Error('Cần thêm linh lực từ mục tiêu thực tế.');
  s.spent+=enemy.cost;
  s.battle={i,hp:hero.currentHp,enemyHp:enemy.hp,attack:hero.attack,defense:hero.defense,turn:0,message:'Hắc Vụ đang tụ lại.'};
  s.result=null;
}
export function turn(s,move,d) {
  const b=s.battle;
  if (!b || !['strike','skill','guard','retreat'].includes(move)) throw Error('Lượt đánh không hợp lệ.');
  const enemy=enemies[b.i];
  const finish=(win,message)=>{s.result={i:b.i,win,message};s.battle=null;return message;};
  if (move==='retreat') return finish(false,'Bạn đã trở về thôn.');
  if (move==='skill') {
    if (character(s).spirit<2) throw Error('Kiếm Khí cần 2 linh lực.');
    s.spent+=2;
  }
  const dealt=Math.max(1,b.attack+(move==='skill'?6:move==='guard'?-3:0)-enemy.defense);
  b.enemyHp=Math.max(0,b.enemyHp-dealt);
  b.turn++;
  if (!b.enemyHp) {
    const id='battle:'+b.i;
    if (s.grants[id]) return finish(true,'Chiến thắng trước '+enemy.name+'.');
    const {xp,stone,loot}=enemy;
    s.grants[id]={type:'battle',day:today(d),xp,stone,spirit:0,...(loot?{loot}:{})};
    return finish(true,'Đánh bại '+enemy.name+' · +'+xp+' EXP · +'+stone+' linh thạch');
  }
  const taken=Math.max(1,enemy.attack-b.defense-(move==='guard'?5:0));
  b.hp=Math.max(0,b.hp-taken);
  if (!b.hp) return finish(false,'Bạn đã rút về thôn để hồi sức.');
  b.message='Gây '+dealt+' sát thương · Nhận '+taken+' sát thương';
  return b.message;
}
