import {realmInsights,realms} from '../game/content.js';
import {realmProgress,realmThresholds} from '../game/realms.js';
import {icon} from './art.js';
import {bar,button} from './markup.js';

const numeral=new Intl.NumberFormat('vi-VN');
const localDate=iso=>new Date(iso).toLocaleDateString('vi-VN',{dateStyle:'long'});
const rule=(label,amount,done)=>'<li data-met="'+done+'">'+icon(done?'check':'lock')+
  '<div><strong>'+label+'</strong><small>'+amount+'</small></div></li>';

export function realmSheet(s){
  const p=realmProgress(s),f=p.foundation,t=realmThresholds;
  const realmLabel=p.name+(p.stage?' · '+p.stage:'');
  const header='<header class="realm-heading"><div>'+icon('crest')+'</div><span class="eyebrow">ĐƯỜNG TU HÀNH</span><h3>'+realmLabel+'</h3></header>';
  const origin='<p>Tu vi đến từ việc đã ghi nhận và phút tập trung. Cấp độ theo EXP tổng. Linh lực là tài nguyên thi triển.</p>'+
    '<p class="detail">'+numeral.format(f.goalXp)+' EXP mục tiêu · '+numeral.format(f.minutes)+' phút tập trung · +'+f.composureBonus+' từ Tâm cảnh</p>';
  if(p.record){
    const tuvi=Math.max(f.tuvi,p.record.foundation.tuvi);
    const next=realms.qi.stages.find(([limit])=>limit>tuvi);
    return '<section class="profile-sheet realm-sheet">'+header+
      '<p>Căn cơ hiện tại <strong>'+numeral.format(f.tuvi)+' tu vi</strong></p>'+origin+
      (next?'<p class="detail">Mốc '+next[1]+' · '+numeral.format(next[0])+' tu vi</p>':'<p class="detail">Đã đạt mốc Viên mãn của Luyện Khí.</p>')+
      '<h4>Ngộ Linh · Phàm Nhân Nhập Đạo</h4><p>'+localDate(p.record.at)+' · Cảm ngộ '+realmInsights[p.record.insight].name+
      '</p><p>+4 sinh mệnh tối đa · +1 phòng ngự</p><p>Trúc Cơ nằm trong lộ trình.</p></section>';
  }
  return '<section class="profile-sheet realm-sheet">'+header+'<p><strong>'+numeral.format(f.tuvi)+' / '+t.tuvi+
    '</strong> tu vi để bước vào Luyện Khí</p>'+bar(Math.min(f.tuvi,t.tuvi),t.tuvi,'Căn cơ nhập đạo')+origin+
    '<h4>Đạt mốc tu vi và một trong ba đường</h4><ul class="realm-rules">'+
    rule('Qua mục tiêu',f.goals+' / '+t.goals+' khoản đã ghi',f.goals>=t.goals)+
    rule('Qua tập trung',f.minutes+' / '+t.minutes+' phút đã xác nhận',f.minutes>=t.minutes)+
    rule('Kết hợp',f.goals+' / '+t.mixedGoals+' khoản · '+f.minutes+' / '+t.mixedMinutes+' phút',f.goals>=t.mixedGoals&&f.minutes>=t.mixedMinutes)+
    '</ul><p class="detail">'+(p.eligible?'Căn cơ đã đủ.':'Người giữ đèn sẽ hướng dẫn khi đủ căn cơ.')+'</p></section>';
}
