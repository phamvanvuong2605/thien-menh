import {duelSword,items} from '../game/content.js';
import {character,equipmentRestriction,inventory} from '../game/character.js';
import {equipmentBusy} from '../game/equipment.js';
import {groveStrikeRecovery} from '../game/grove.js';
import {art,icon} from './art.js';
import {button} from './markup.js';

export const qualities=['Phàm phẩm','Tinh phẩm','Linh phẩm','Huyền phẩm','Địa phẩm','Thiên phẩm','Tiên phẩm','Thần phẩm'];
const slots=[
  ['weapon','Vũ khí','slot-weapon'],['armor','Y phục','slot-armor'],['boots','Giày','slot-boots'],
  ['charm','Ngọc bội','slot-charm'],['artifact','Pháp bảo','crest']
];
const number=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
export const itemQuality=item=>qualities.indexOf(item.quality);
const statLabels={attack:'Công kích',defense:'Phòng ngự',hp:'Sinh mệnh tối đa',moveBonus:'đơn vị/giây bước chân',wardBonus:'giây Hộ Thể'};
const firstRecovery=stats=>groveStrikeRecovery(duelSword[0].end-duelSword[0].contact,stats.speed,stats.strikeRecovery);
const change=(amount,label)=>(amount>0?'+':'')+number.format(amount)+' '+label;
export const itemPower=item=>'+'+number.format(item.power)+' '+
  ({'Bước chân':statLabels.moveBonus,'Thời gian Hộ Thể':statLabels.wardBonus}[item.stat]??item.stat);
function compareItem(state,id,stats){
  const item=items[id],worn=state.equipped[item.slot];
  const candidate=character({...state,equipped:{...state.equipped,[item.slot]:id}});
  const changes=Object.entries(statLabels).flatMap(([key,label])=>
    Math.abs(candidate[key]-stats[key])>1e-8?[change(candidate[key]-stats[key],label)]:[]);
  const pace=Math.round(1000*(firstRecovery(stats)-firstRecovery(candidate)));
  if(pace)changes.push(Math.abs(pace)+' ms thu kiếm '+(pace>0?'nhanh hơn':'chậm hơn')+' ở đòn đầu');
  return '<p class="item-compare">'+(worn?'So với '+items[worn].name:'So với ô trống')+' · '+
    (changes.join(' · ')||'Chỉ số giữ nguyên')+'</p>';
}
export function itemCard(state,id,compact=false){
  const item=items[id],worn=state.equipped[item.slot],equipped=worn===id;
  const stats=character(state),restriction=equipmentRestriction(state,stats.level,item),busy=equipmentBusy(state);
  const requirement=item.realm?'Yêu cầu Luyện Khí.':item.level?'Yêu cầu cấp '+item.level+'.':'Dùng được từ cấp 1.';
  return '<article class="item equipment-card'+(compact?' equipment-compact':' panel block')+'" data-tier="'+itemQuality(item)+'">'+
    '<div class="item-frame">'+art(id,'item-icon','width="220" height="220"')+'</div><div><span class="item-grade">'+item.quality+
    (equipped?(restriction?' · Chưa đủ điều kiện phát huy':' · Đang dùng'):'')+'</span><h3>'+item.name+'</h3><p class="item-power">'+itemPower(item)+'</p>'+
    '<p>'+item.description+'</p><p class="detail">Nguồn: '+item.source+'. '+requirement+' Giá trị tham chiếu '+item.value+' linh thạch.</p>'+
    (busy?'<p class="detail">Hãy rời trận trước khi đổi trang bị.</p>':'')+
    (!equipped&&!restriction?compareItem(state,id,stats):'')+
    button(equipped?'Tháo trang bị':restriction||(worn?'Thay trang bị':'Trang bị'),'equip','data-id="'+id+'" data-wear="'+!equipped+'" '+
      (equipped?'':'class="primary" ')+(busy||restriction&&!equipped?'disabled':''))+'</div></article>';
}
export const gearBattleNotice=state=>state.groveBattle?'<p class="detail gear-resume">Lượt bãi trúc còn mở. '+
  button('Kết thúc lượt bãi trúc','gear-leave-grove')+'</p>':'';
export function equipmentSlots(state){
  const owned=inventory(state);
  return gearBattleNotice(state)+'<div class="equipment-slots">'+slots.filter(([id])=>id!=='artifact'||state.realm?.id==='qi').map(([id,label,glyph])=>{
    const equippedId=state.equipped[id],equipped=items[equippedId];
    const choices=owned.filter(key=>items[key].slot===id);
    const title='<span class="equipment-slot-name">'+icon(glyph)+' '+label+'</span>';
    if(!choices.length)return '<div class="equipment-slot">'+title+'<small>Ô trống</small></div>';
    return '<details class="equipment-slot" data-slot="'+id+'"><summary>'+title+'<small>'+ (equipped?art(equippedId,'slot-preview','width="24" height="24"')+equipped.name:'Chọn vật phẩm')+'</small></summary><div class="equipment-choices">'+
      choices.map(key=>itemCard(state,key,true)).join('')+'</div></details>';
  }).join('')+'</div>'+(state.realm?.id==='qi'?'':'<p class="detail">Ô Pháp bảo mở khi nhập Luyện Khí.</p>');
}
export function qualityLegend(){
  return '<details class="quality-legend"><summary>Thang phẩm chất</summary><div>'+qualities.map((q,i)=>'<span data-tier="'+i+'" class="item-grade">'+q+'</span>').join('')+'</div></details>';
}
