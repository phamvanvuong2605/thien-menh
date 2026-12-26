import {learnedPath} from './cultivation-paths.js';
import {avatars,focusMilestones} from './content.js';

export const appearance={
  'Thanh Vân':{art:'teal',style:'Áo xanh rêu, viền chỉ vàng',story:'Theo đường núi xuống Tây Lĩnh, Thanh Vân thường dừng chân ghi lại những việc nhỏ cần làm trước khi đi tiếp.'},
  'Mặc Vũ':{art:'ink',style:'Áo chàm sẫm, họa tiết bạc',story:'Mặc Vũ mang sổ tay qua những trạm đèn cũ, có thói quen lặng yên quan sát trước khi cất lời.'},
  'Kim Diệp':{art:'amber',style:'Áo nâu đồng, đai da',story:'Kim Diệp đến từ con đường buôn dưới chân đèo, góp nhặt từng kinh nghiệm để tự chọn đường đi.'}
};
export const outfits={
  traveler:{name:'Lữ phục',description:'Áo đường xa và đai vải của người mới đến Tây Lĩnh.',focusMinutes:0},
  cultivator:{name:'Lam Ngọc Pháp Y',description:'Lụa lam ngọc với nếp áo ánh bạc. Bộ pháp y giữ dáng và dấu hiệu riêng của từng lữ khách.',focusMinutes:30},
  swordrobe:{name:'Thanh Phong Kiếm Bào',description:'Kiếm bào ngà ôm gọn, choàng ngọc bất đối xứng, hộ cổ tay bạc và vỏ kiếm. Ngoại trang của Thanh Vân sau khi lĩnh ngộ Kiếm đạo.'}
};
export const outfitOf=profile=>profile.outfit??'traveler';
export const positionIdentity=profile=>encodeURIComponent(profile.name+':'+(profile.originAvatar??profile.avatar));
export const outfitFits=(id,avatar)=>id!=='swordrobe'||avatar==='Thanh Vân';
export function canWear(state,id,avatar=state.profile?.avatar){
  if(!Object.hasOwn(outfits,id)||!outfitFits(id,avatar))return false;
  return id==='swordrobe'?learnedPath(state,'sword'):state.seconds>=outfits[id].focusMinutes*60;
}

export const milestones={
  first:{name:'Bước đầu',detail:'Hoàn thành mục tiêu đầu tiên.'},
  gate:{name:'Người giữ lối',detail:'Đánh bại Vụ Hồ ở cổng làng.'},
  still:{name:'Tĩnh tâm',detail:'Tích lũy 30 phút tập trung. Mở Lam Ngọc Pháp Y.'},
  ...Object.fromEntries(focusMilestones.map(([hours,name])=>['focus-'+hours,{name,detail:'Xác nhận '+hours+' giờ tập trung tích lũy.'}]))
};
export function identityProgress(state){
  const achieved=[];
  if(Object.values(state.grants).some(g=>g.type==='task'&&!g.aggregate))achieved.push('first');
  if(state.grants['battle:0'])achieved.push('gate');
  if(canWear(state,'cultivator'))achieved.push('still');
  const ranks=focusMilestones.filter(([hours])=>state.seconds>=hours*3600);
  achieved.push(...ranks.map(([hours])=>'focus-'+hours));
  const title=ranks.at(-1)?.[1]??(achieved.includes('still')?'Tĩnh Tâm Lữ Khách':
    achieved.includes('gate')?'Người Giữ Lối':achieved.includes('first')?'Người Gieo Mầm':'Lữ Khách');
  return {title,achieved,minutes:Math.floor(state.seconds/60)};
}
export function selectAppearance(state,avatar,outfit){
  if(!avatars.includes(avatar)||!canWear(state,outfit,avatar))throw Error('Ngoại hình hoặc trang phục chưa được mở khóa.');
  if(avatar!==state.profile.avatar){
    state.profile.originAvatar??=state.profile.avatar;
    state.profile.avatar=avatar;
  }
  if(outfit==='traveler') delete state.profile.outfit;
  else state.profile.outfit=outfit;
}
