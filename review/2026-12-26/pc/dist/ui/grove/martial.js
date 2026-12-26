import {activePath} from '../../game/cultivation-paths.js';
import {wardInheritanceBonus} from '../../game/inheritance.js';
import {character} from '../../game/character.js';
import {cultivationPaths,duelDodge,duelSword,groveSkills} from '../../game/content.js';
import {autoModes} from '../../game/grove-auto.js';
import {activeMartial,defaultGroveAuto,fixedMartialSlot,knowsActiveMartial,martialBenefits,martialUnlocks} from '../../game/martial.js';
import {masteryLine} from '../dao.js';
import {icon} from '../art.js';
import {button} from '../markup.js';

export const skillDescriptions={
  flash:'Dồn ba nhịp Kiếm Thế, đâm một đường hẹp và mạnh hơn khi đối thủ hở thế.',
  strike:'Chém mở, nối kiếm theo hướng ngắm rồi thu thế sau nhát kiếm nặng.',
  gale:'Phóng lưỡi kiếm khí bay đến đối thủ đầu tiên trên đường.',
  ward:'Giảm sát thương sau khi tính phòng ngự.',
  dash:'Lướt theo hướng di chuyển hoặc hướng nhìn, tránh đòn trong lúc lướt.',
  leaf:'Quét tất cả đối thủ trong cung rộng phía trước.',
  thunder:'Khóa khu vực và gọi sét cắt đòn, choáng 0,94 giây.',
  frost:'Băng tinh làm giảm 46% tốc độ chạy trong 3,1 giây.'
};
const seconds=value=>value.toLocaleString('vi-VN',{maximumFractionDigits:2})+' giây';
function reach(id,skill){
  if(id==='ward')return 'Bản thân';
  if(id==='dash')return 'Lướt tối đa '+duelDodge.distance;
  if(id==='strike')return duelSword.map(phase=>phase.reach).join(' / ');
  return skill.range+(skill.radius?' · Bán kính '+skill.radius:'');
}
function effect(id,skill){
  if(id==='strike')return duelSword.map(s=>'+'+s.bonus).join(' / ')+' công kích';
  if(id==='ward')return 'Sát thương × 0,42';
  if(id==='dash')return 'Né trong '+Math.round(1000*(duelDodge.iframesUntil-duelDodge.iframesFrom))+' ms';
  return 'Công kích +'+skill.bonus;
}
export function martial(s){
  const inherited=wardInheritanceBonus(s),benefits=martialBenefits(s),wardTime=groveSkills.ward.duration+character(s).wardBonus+benefits.wardDuration;
  const sword=activePath(s)==='sword';
  const {slots,auto=defaultGroveAuto}=activeMartial(s);
  const options=Object.entries(groveSkills).filter(([id])=>!['strike','dash'].includes(id)&&knowsActiveMartial(s,id));
  const controls=(sword?slots.slice(0,5):slots).map((id,index)=>{
    const key=index===3?'4 / Space':index+1;
    const picker=fixedMartialSlot(index)?'<strong>'+groveSkills[id].name+'</strong>':
      '<select data-martial-slot="'+index+'"><option value="">Ô trống</option>'+options.map(([id2,skill])=>'<option value="'+id2+'" '+(id2===id?'selected':'')+'>'+skill.name+'</option>').join('')+'</select>';
    return '<label><span>Ô '+key+'</span>'+picker+'</label>';
  }).join('');
  const cards=Object.entries(groveSkills).filter(([id])=>sword?knowsActiveMartial(s,id):id!=='flash').map(([id,skill])=>{
    const learned=knowsActiveMartial(s,id),unlock=martialUnlocks[id];
    const ready=unlock?.check(s);
    return '<article class="panel martial-card"><header>'+icon(skill.icon)+'<h2>'+skill.name+'</h2></header><p>'+skillDescriptions[id]+
      (id==='ward'?' Hiệu lực '+seconds(wardTime)+(inherited?' · Gồm '+seconds(inherited)+' từ Thủy Tức':'')+'.':'')+
      (id==='leaf'&&learned?' Thu chiêu hiện tại '+Math.round(1000*(skill.recover-benefits.leafRecovery))+' ms.':'')+'</p>'+
      '<dl><div><dt>Tầm</dt><dd>'+reach(id,skill)+'</dd></div><div><dt>Hiệu quả</dt><dd>'+effect(id,skill)+'</dd></div>'+
      '<div><dt>Linh lực</dt><dd>'+(skill.cost??0)+'</dd></div><div><dt>Hồi chiêu</dt><dd>'+(id==='strike'?'Theo nhịp chém':seconds(id==='dash'?duelDodge.cooldown-benefits.dashCooldown:skill.cooldown))+'</dd></div></dl>'+
      '<p class="detail">'+cultivationPaths[sword?'sword':skill.path]+' · '+(unlock?.text??'Võ học khởi đầu')+'</p>'+
      (learned?'<strong class="martial-learned">'+icon('check')+' Đã học</strong>':
        button(ready?'Lĩnh ngộ':'Chưa mở','martialLearn','data-id="'+id+'" '+(ready?'class="primary"':'disabled')))+
      masteryLine(s,id)+'</article>';
  }).join('');
  const permit=slots.filter(id=>id&&!['strike','dash'].includes(id)).map(id=>
    '<label class="martial-check"><input type="checkbox" name="allowed" value="'+id+'" '+(auto.allowed.includes(id)?'checked':'')+'> '+groveSkills[id].name+'</label>').join('');
  const policy='<form class="panel martial-loadout" data-form="martial-auto"><h2>Tự chiến</h2><label>Cách chiến đấu<select name="mode">'+
    Object.entries(autoModes).filter(([id])=>!sword||id!=='defense').map(([id,label])=>'<option value="'+id+'" '+(auto.mode===id?'selected':'')+'>'+label+'</option>').join('')+
    '</select></label><p>Chỉ dùng các chiêu đã cho phép. Tiết kiệm giữ lại 4 linh lực. '+
    (sword?'Kinh Hồng cần đủ Kiếm Thế. Hãy tự né để mở phản công.':'Phòng thủ chỉ dùng Hộ Thể khi sắp trúng đòn.')+'</p>'+
    '<fieldset><legend>Chiêu cho phép</legend>'+permit+'</fieldset><button class="primary">Lưu tự chiến</button></form>';
  return '<section class="martial-room"><header class="section-title"><span class="eyebrow">THIÊN MỆNH</span><h1>Võ học</h1>'+
    (sword?'<p>Thanh võ học riêng của Kiếm đạo. Đổi chủ tu để dùng lại cấu hình chung.</p>':'<p>Lĩnh ngộ bí quyết, rồi gắn các chiêu đã học vào ô chiến đấu.</p>')+button('Về bản đồ','nav','data-target="map"')+'</header>'+
    '<section class="panel martial-loadout"><h2>Thanh kỹ năng</h2><p>Kiếm kích và Thanh Vân Bộ có phím cố định. Gán một kỹ năng đã có ở ô khác sẽ hoán đổi hai ô.</p>'+
    '<div class="martial-slots">'+controls+'</div></section>'+policy+'<div class="martial-cards">'+cards+'</div></section>';
}
