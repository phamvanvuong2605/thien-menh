import {daoMethods,groveSkills,masteryRanks,masterySpecs} from '../game/content.js';
import {activeMethod,learnedMethod,masteryOf,methodMinutes,methodRequirement} from '../game/dao-state.js';
import {knowsMartial} from '../game/martial.js';
import {icon} from './art.js';
import {gearBattleNotice} from './equipment.js';
import {button} from './markup.js';

export function masteryLine(state,id){
  if(!Object.hasOwn(masterySpecs,id)||!knowsMartial(state,id))return '';
  const {count,rank,insight}=masteryOf(state,id),current=masteryRanks[rank][1],next=masteryRanks[rank+1];
  const step=id==='leaf'?'25 ms thu chiêu nhanh hơn':id==='ward'?'0,12 giây Hộ Thể':'0,10 giây giảm hồi Thanh Vân Bộ';
  return '<div class="dao-mastery"><strong>'+current+'</strong>'+ (next?' · '+count+' / '+next[0]+' dấu đến '+next[1]:' · Đã đạt mốc cuối')+
    '<p>'+masterySpecs[id].proof+' trong lượt thắng. Mỗi bậc thêm '+step+'.</p>'+
    (insight?'<small>Đã ghi một dấu từ '+masterySpecs[id].insight.toLocaleLowerCase('vi')+'.</small>':'')+'</div>';
}

export function daoPanel(state){
  const active=activeMethod(state),busy=Boolean(state.battle||state.groveBattle);
  const cards=Object.entries(daoMethods).map(([id,method])=>{
    const known=learnedMethod(state,id),requirement=known?'':methodRequirement(state,id);
    return '<article class="dao-method" data-method="'+id+'" data-active="'+(id===active)+'"><header>'+icon(method.icon)+'<h4>'+method.name+'</h4></header>'+
      '<p>'+method.description+'</p><small>'+method.source+(known?' · '+methodMinutes(state,id)+' phút đã xác nhận':'')+'</small>'+
      (requirement?'<p class="detail">'+requirement+'</p>':known&&active===id?'<p class="dao-active">'+icon('check')+' Đang vận chuyển</p>':
        button(known?'Vận chuyển':'Lĩnh ngộ',known?'daoSet':'daoLearn','data-id="'+id+'" '+(busy?'disabled':'class="primary"')))+'</article>';
  }).join('');
  return '<section class="profile-sheet dao-sheet"><h3>Công pháp</h3><p class="detail">Vận chuyển một công pháp ngoài trận. Bế quan ghi công pháp đã chọn lúc bắt đầu.</p>'+
    gearBattleNotice(state)+'<div class="dao-methods">'+cards+'</div>'+
    (active?button('Ngừng vận chuyển','daoSet',busy?'disabled':''):'')+
    '<h3>Dấu luyện võ</h3><p class="detail">Thắng lượt luyện hoặc thực chiến để ghi tối đa một dấu mỗi chiêu mỗi ngày.</p>'+
    Object.keys(masterySpecs).filter(id=>knowsMartial(state,id)).map(id=>'<h4>'+groveSkills[id].name+'</h4>'+masteryLine(state,id)).join('')+
    button('Mở Võ học','realm-martial')+'</section>';
}
