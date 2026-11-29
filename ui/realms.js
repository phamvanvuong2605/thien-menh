import {realmInsights,realms} from '../game/content.js';
import {realmProgress,realmThresholds} from '../game/realms.js';
import {icon} from './art.js';
import {bar,button} from './markup.js';

const numeral=new Intl.NumberFormat('vi-VN');
const localDate=iso=>new Date(iso).toLocaleDateString('vi-VN',{dateStyle:'long'});
const rule=(label,amount,done)=>'<li data-met="'+done+'">'+icon(done?'check':'lock')+
  '<div><strong>'+label+'</strong><small>'+amount+'</small></div></li>';

export function realmSheet(s,actions=true){
  const p=realmProgress(s),f=p.foundation,t=realmThresholds;
  const realmLabel=p.name+(p.stage?' · '+p.stage:'');
  const header='<header class="realm-heading"><div>'+icon('crest')+'</div><span class="eyebrow">ĐƯỜNG TU HÀNH</span><h3>'+realmLabel+'</h3></header>';
  const origin='<p>Tu vi đến từ việc đã ghi nhận và phút tập trung. Cấp độ theo EXP tổng. Linh lực là tài nguyên thi triển.</p>'+
    '<p class="detail">'+numeral.format(f.goalXp)+' EXP mục tiêu · '+numeral.format(f.minutes)+' phút tập trung · +'+f.composureBonus+' từ Tâm cảnh'+
    (f.insight?' · +'+f.insight+' từ Nhịp Tĩnh Vân':'')+'</p>';
  if(p.record){
    const tuvi=Math.max(f.tuvi,p.record.foundation.tuvi);
    const next=realms.qi.stages.find(([limit])=>limit>tuvi);
    return '<section class="profile-sheet realm-sheet">'+header+
      '<p>Căn cơ hiện tại <strong>'+numeral.format(f.tuvi)+' tu vi</strong></p>'+origin+
      (next?'<p class="detail">Mốc '+next[1]+' · '+numeral.format(next[0])+' tu vi</p>':'<p class="detail">Đã đạt mốc Viên mãn của Luyện Khí.</p>')+
      '<h4>Ngộ Linh · Phàm Nhân Nhập Đạo</h4><p>'+localDate(p.record.at)+' · Cảm ngộ '+realmInsights[p.record.insight].name+
      '</p><p>+4 sinh mệnh tối đa · +1 phòng ngự</p><p>Trúc Cơ nằm trong lộ trình.</p>'+
      (actions?button(p.record.traceAt?'Xem lại Dấu mạch Bạch Hoa':'Nghe mạch linh khí','realm-visit','class="primary"'):'')+'</section>';
  }
  return '<section class="profile-sheet realm-sheet">'+header+'<p><strong>'+numeral.format(f.tuvi)+' / '+t.tuvi+
    '</strong> tu vi để bước vào Luyện Khí</p>'+bar(Math.min(f.tuvi,t.tuvi),t.tuvi,'Căn cơ nhập đạo')+origin+
    '<h4>Đạt mốc tu vi và một trong ba đường</h4><ul class="realm-rules">'+
    rule('Qua mục tiêu',f.goals+' / '+t.goals+' khoản đã ghi',f.goals>=t.goals)+
    rule('Qua tập trung',f.minutes+' / '+t.minutes+' phút đã xác nhận',f.minutes>=t.minutes)+
    rule('Kết hợp',f.goals+' / '+t.mixedGoals+' khoản · '+f.minutes+' / '+t.mixedMinutes+' phút',f.goals>=t.mixedGoals&&f.minutes>=t.mixedMinutes)+
    '</ul><p class="detail">'+(p.eligible?'Căn cơ đã đủ.':'Người giữ đèn sẽ hướng dẫn khi đủ căn cơ.')+'</p>'+
    (actions?button('Gặp Người giữ đèn','realm-visit','class="primary"'):'')+'</section>';
}

export function realmRite(s){
  const p=realmProgress(s);
  if(p.record){
    const learned=!!p.record.traceAt;
    return '<section class="realm-dialog"><span class="eyebrow">LINH THỤ BẠCH HOA</span><h2>Dấu mạch Bạch Hoa</h2>'+
      '<p>Người giữ đèn khẽ gạt cánh hoa trên bia đá. “Ngươi đã nghe được mạch khí dưới rễ. Hãy nhìn kỹ đường sương đọng.”</p>'+
      '<p>Vết sương chỉ về phía rặng trúc, nơi linh khí kết tinh vào rạng sáng. Ghi lại dấu mạch để có thể lĩnh ngộ Hàn Băng Quyết trong Võ học.</p>'+
      '<div class="row-actions">'+(learned?
        button('Tĩnh tu dẫn khí','realm-focus','class="primary"')+
        button('Mở Võ học','realm-martial'):
        button('Ghi dấu mạch','realmTrace','class="primary"'))+
      button('Rời gốc cây','close')+'</div></section>';
  }
  const begin=Object.entries(realmInsights).map(([id,choice])=>
    '<label class="realm-answer"><input type="radio" name="insight" value="'+id+'" required><span><b>'+choice.name+'</b><small>'+choice.line+'</small></span></label>').join('');
  return '<section class="realm-dialog"><span class="eyebrow">LINH THỤ BẠCH HOA</span><h2>Ngộ Linh · Phàm Nhân Nhập Đạo</h2>'+
    '<p>Người giữ đèn treo một dải lụa bên những lời hứa đã giữ. “Mỗi việc ngươi từng kiên nhẫn làm đã để lại một nhịp. Đặt bàn tay lên rễ cây và lắng nghe.”</p>'+
    (p.eligible?'<p>Mùi gỗ ẩm theo gió len qua kẽ lá. Dưới lòng bàn tay, một mạch linh khí ấm dần. Ngươi muốn mang theo điều gì trên con đường sắp tới?</p>'+
      '<form data-form="realm-breakthrough"><fieldset><legend>Lời cảm ngộ</legend>'+begin+'</fieldset>'+
      '<p class="detail">Lời cảm ngộ được ghi vào hồ sơ. Võ học và những hướng tu luyện khác vẫn mở cho bạn.</p>'+
      '<div class="row-actions"><button class="primary">Chủ động đột phá</button>'+button('Để lần sau','close')+'</div></form>':
      '<p>“Mạch khí còn rời rạc. Hãy giữ những việc vừa sức hoặc dành một khoảng tập trung, rồi trở lại khi căn cơ đã đủ.”</p>'+
      realmSheet(s,false)+button('Rời gốc cây','close'))+'</section>';
}

export function realmReel(){
  return '<section class="realm-reel" aria-label="Nghi thức đột phá"><div><span class="eyebrow">NGỘ LINH</span>'+
    '<p data-rite-caption role="status">Lắng nghe dưới tán Bạch Hoa</p></div>'+
    '<button type="button" data-action="realm-skip">Bỏ qua hoạt ảnh</button></section>';
}
