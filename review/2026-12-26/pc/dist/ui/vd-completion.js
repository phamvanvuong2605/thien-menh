import {current,today} from '../game/tasks.js';
import {identityProgress} from '../game/identity.js';
import {inventory} from '../game/character.js';
import {lampCount,litOn,NGAM_DEN_HOUR,unreadCount} from '../game/tu-hanh.js';
import {button,esc} from './markup.js';
import {icon} from './art.js';

export function completionBand(before,after,action,events,reward,d){
 if(action.type!=='complete'&&action.type!=='step')return '';
 const task=before.tasks.find(t=>t.id===action.id);
 if(!task||current(before,task,d)||!current(after,task,d))return '';
 if(reward.level)return 'level';
 return events?.lit>0&&!lampCount(before)&&!before.tuHanh?.lit.length?'first':'routine';
}
// Read an existing day's awards, not a new acknowledgement log or the
// player's titles, diary or subjective work. Counts are reversible.
export function completionReceipt(s,d=new Date()){
 const total=lampCount(s),day=today(d),lit=litOn(s,day);
 const hasStory=Boolean(s.tuHanh?.story.open.length),cp=Object.keys(s.tuHanh?.cp??{}).length;
 const unread=hasStory?unreadCount(s):0, first=identityProgress(s).achieved.includes('first');
 const sword=!s.equipped.weapon&&!s.grants['battle:0']&&inventory(s).includes('sword');
 if(!total&&!hasStory&&!cp&&!sword)return '';
 const credit=Object.values(s.grants).filter(g=>g.day===day&&!g.aggregate&&['task','milestone'].includes(g.type))
   .reduce((a,g)=>[a[0]+g.xp,a[1]+g.stone,a[2]+g.spirit],[0,0,0]);
 const earned=credit.map((n,i)=>n>0?'+'+n+' '+['EXP','linh thạch','linh lực'][i]:'').filter(Boolean).join(' · ');
 const acts=(hasStory?button('Truyện'+(unread?' · '+unread+' chưa đọc':''),'story','class="link"'):'')+
   (cp?button('Tàng Kinh Các','tkc','class="link"'):'')+
   (sword?button('Mộc Kiếm trong túi','nav','data-target="bag" class="link" aria-label="Mở túi đồ · Mộc Kiếm"'):'')+
   (d.getHours()>=NGAM_DEN_HOUR&&total?button('Ngắm đèn','ngam-den','class="link"'):'');
 return '<details class="vd-work-receipt"><summary><span>'+icon('lantern')+' Dấu trong làng</span>'+
   (total?'<small>'+total+' đèn</small>':'')+'</summary>'+
   '<div class="vd-work-lines">'+(lit?'<p>Hôm nay · '+lit+' đèn'+(earned?' · '+esc(earned):'')+'</p>':'')+
   (first?'<p>Thành tựu · Bước đầu</p>':'')+(acts?'<div class="vd-work-links">'+acts+'</div>':'')+'</div></details>';
}
