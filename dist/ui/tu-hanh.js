// Giao diện tu hành: ghi nhanh, Ngọn Đèn, Thiên Mệnh truyện, Tàng Kinh Các.
import {CONG_PHAP,CONG_PHAP_TIERS,STORY_PENDING_NOTE,STORY_TITLE,TANG_KINH_CAC_INTRO} from '../game/content.js';
import {CHAPTERS,NGAM_DEN_HOUR,echoFor,lampCount,litOn,nextChapter,nextTier,openChapters,practiceDays,spacingDue,tierOf,unreadCount} from '../game/tu-hanh.js';
import {canNgamDenNow} from '../game/nhan-tam.js';
import {today} from '../game/tasks.js';
import {inventory} from '../game/character.js';
import {button,esc} from './markup.js';
import {icon} from './art.js';

const CP=Object.fromEntries(CONG_PHAP.map(c=>[c.id,c]));
const close='<button type="button" data-action="close">Đóng</button>';

// Dải Ngọn đèn gọn ngay đầu thẻ Hôm nay: Truyện, Tàng Kinh Các, Ngắm đèn luôn trong tầm mắt.
export function lampStrip(s,plan=null,d=new Date()){
  const day=today(d),litToday=litOn(s,day),total=lampCount(s),unread=unreadCount(s);
  const actions=[];
  if(s.tuHanh?.story.open.length){
    actions.push(button(icon('book')+'<span>Truyện'+(unread?'<b class="badge" aria-label="'+unread+' chương chưa đọc">'+unread+'</b>':'')+'</span>','story','class="'+(unread?'primary glow':'')+'"'));
  }
  if(Object.keys(s.tuHanh?.cp??{}).length)actions.push(button(icon('scroll')+'<span>Tàng Kinh Các</span>','tkc'));
  if(canNgamDenNow(s,plan,d))actions.push(button(icon('lantern')+'<span>Ngắm đèn</span>','ngam-den'));
  const sword=!s.equipped.weapon&&!s.grants['battle:0']&&inventory(s).includes('sword')?
    button('Đeo Mộc Kiếm','equip-sword','class="lamp-sword-btn"'):'';
  if(!total&&!actions.length&&!sword)return '';
  const countLabel=litToday?'Hôm nay '+litToday+' · Tổng '+total:total+' đèn đã thắp';
  return '<div class="lamp-strip" aria-label="Ngọn đèn và Văn Đạo">'+
    (total?'<span class="lamp-pill" title="Ngọn đèn đã thắp">'+icon('lantern')+'<span>'+countLabel+'</span></span>':'')+
    (actions.length||sword?'<div class="lamp-strip-actions">'+actions.join('')+sword+'</div>':'')+'</div>';
}

export function lampGuide(s,d=new Date(),{compact=false}={}){
  const day=today(d),litToday=litOn(s,day),total=lampCount(s),hasTasks=s.tasks.length>0;
  const unread=unreadCount(s),next=nextChapter(s);
  let line;
  if(!hasTasks)line='Ghi một việc bạn muốn làm ngoài đời. Làm xong, một ngọn đèn sẽ sáng trong thôn.';
  else if(!litToday)line=total?'Hôm nay chưa có ngọn đèn nào. Hoàn thành một việc ngoài đời để thắp.':'Hoàn thành việc đầu tiên để thắp ngọn đèn đầu tiên của bạn.';
  else line='Hôm nay bạn đã thắp '+litToday+' ngọn đèn.';
  const actions=[];
  if(!compact){
    if(s.tuHanh?.story.open.length){
      actions.push(button(icon('book')+'<span>Truyện'+(unread?'<b class="badge" aria-label="'+unread+' chương chưa đọc">'+unread+'</b>':'')+'</span>','story','class="'+(unread?'primary glow':'')+'"'));
    }
    if(Object.keys(s.tuHanh?.cp??{}).length)actions.push(button(icon('scroll')+'<span>Tàng Kinh Các</span>','tkc'));
    if(d.getHours()>=NGAM_DEN_HOUR&&total)actions.push(button(icon('lantern')+'<span>Ngắm đèn</span>','ngam-den'));
  }
  const teaser=!unread&&next&&s.tuHanh?.story.open.length?'<p class="lamp-teaser">'+icon('lock')+' Chương sau: <i>'+esc(next.title)+'</i>. Mở vào ngày bạn thắp ngọn đèn tiếp theo.</p>':'';
  const tools=s.tuHanh?.cp??{};
  const vows=[];
  if(tools['nhuoc-tuc']?.tool.when&&tools['nhuoc-tuc'].tool.then)vows.push('Nếu '+tools['nhuoc-tuc'].tool.when+', thì ta '+tools['nhuoc-tuc'].tool.then+'.');
  if(tools['lien-hoan']?.tool.anchor&&tools['lien-hoan'].tool.habit)vows.push('Sau khi '+tools['lien-hoan'].tool.anchor+', ta '+tools['lien-hoan'].tool.habit+'.');
  if(tools['vi-bo']?.tool.tiny)vows.push('Phiên bản hai phút: '+tools['vi-bo'].tool.tiny+'.');
  const vowLines=vows.map(v=>'<p class="lamp-vow">'+esc(v)+'</p>').join('');
  const sword=!s.equipped.weapon&&!s.grants['battle:0']&&inventory(s).includes('sword')?
    '<p class="lamp-teaser">Người giữ đèn gửi bạn Mộc Kiếm. '+button('Mở túi đồ','nav','data-target="bag" class="link"')+'</p>':'';
  const due=spacingDue(s,day);
  const review=due?'<p class="lamp-teaser">Ôn Cố Tri Tân · hôm nay đến lượt ôn “'+esc(due.topic)+'”.</p>':'';
  return '<div class="hud-chapter lamp-guide">'+(compact&&hasTasks&&total?'':'<h3>'+icon('lantern')+' Ngọn đèn trước sương</h3><p>'+line+'</p>')+
    (!compact&&total?'<p class="lamp-count">Đèn đã thắp · <b>'+total+'</b></p>':'')+vowLines+teaser+review+
    (actions.length?'<div class="lamp-actions">'+actions.join('')+'</div>':'')+sword+
    '<div class="lamp-links">'+(hasTasks?button('Mở bảng nhiệm vụ','nav','data-target="tasks" class="link"'):button('Thêm chi tiết','add','class="link"'))+'</div></div>';
}

const chapterNo=c=>{const list=CHAPTERS.filter(x=>x.book===c.book);return list.findIndex(x=>x.id===c.id)+1;};
export function storyIndex(s){
  const chapters=openChapters(s),next=nextChapter(s);
  const books=[...new Set(chapters.map(c=>c.book))];
  if(next&&!books.includes(next.book))books.push(next.book);
  const groups=books.map(book=>{
    const list=chapters.filter(c=>c.book===book);
    const title=CHAPTERS.find(c=>c.book===book).bookTitle;
    const items=list.map(c=>'<li>'+button('<span class="chapter-no">'+chapterNo(c)+'</span><span>'+esc(c.title)+'</span>'+(c.read?'':'<b class="badge">mới</b>'),'story-read','data-id="'+c.id+'" class="chapter-link'+(c.read?'':' unread')+'"')+'</li>').join('');
    const locked=next&&next.book===book?'<li class="chapter-locked">'+icon('lock')+'<span><span class="chapter-no">'+chapterNo(next)+'</span><i>'+esc(next.title)+'</i></span><small>Mở khi bạn thắp ngọn đèn tiếp theo ngoài đời.</small></li>':'';
    return '<h3 class="book-title">'+esc(title)+'</h3><ol class="chapter-list">'+items+locked+'</ol>';
  }).join('');
  const pending=next?'':'<p class="chapter-locked"><small>'+esc(STORY_PENDING_NOTE)+'</small></p>';
  return '<article class="story-book" aria-labelledby="story-title"><header><span class="eyebrow">'+esc(STORY_TITLE)+'</span><h2 id="story-title">Mục lục</h2></header>'+
    groups+pending+'<div class="row-actions">'+close+'</div></article>';
}

export function chapterReader(s,id){
  const chapters=openChapters(s);
  const index=chapters.findIndex(c=>c.id===id);
  const c=chapters[index];
  if(!c)return storyIndex(s);
  const nextOpen=chapters[index+1],prevOpen=chapters[index-1],next=nextChapter(s);
  const label=x=>(x.book!==c.book?esc(x.bookTitle.split(' · ')[0])+' · ':'')+'Chương '+chapterNo(x);
  const after=nextOpen?button(label(nextOpen)+' · '+esc(nextOpen.title),'story-read','data-id="'+nextOpen.id+'" class="primary"'):
    next?'<p class="chapter-wait">'+icon('lock')+' '+label(next)+' · <i>'+esc(next.title)+'</i><br><small>Mở khi bạn thắp ngọn đèn tiếp theo ngoài đời.</small></p>':
    '<p class="chapter-wait"><small>'+esc(STORY_PENDING_NOTE)+'</small></p>';
  return '<article class="story-page" aria-labelledby="chapter-title"><header><span class="eyebrow">'+esc(c.bookTitle)+' · Chương '+chapterNo(c)+'</span>'+
    '<h2 id="chapter-title" tabindex="-1">'+esc(c.title)+'</h2></header><div class="story-text">'+c.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>'+
    '<footer class="story-foot">'+after+'<div class="row-actions">'+(prevOpen?button('Chương trước','story-read','data-id="'+prevOpen.id+'"'):'')+button('Mục lục','story-index')+close+'</div></footer></article>';
}

export function kyNgoReveal(id){
  const c=CP[id];
  return '<article class="ky-ngo" aria-labelledby="ky-ngo-title"><span class="eyebrow">Kỳ ngộ</span><div class="ky-ngo-scroll">'+icon('scroll')+'</div>'+
    '<p class="ky-ngo-scene">'+esc(c.encounter)+'</p><h2 id="ky-ngo-title" tabindex="-1">'+esc(c.name)+'</h2><p class="ky-ngo-gloss">'+esc(c.gloss)+'</p>'+
    '<div class="row-actions">'+button('Mở xem','cp-open','data-id="'+id+'" class="primary"')+button('Để sau','cp-later','data-id="'+id+'"')+'</div></article>';
}

export function tangKinhCac(s){
  const cp=s.tuHanh?.cp??{};
  const cells=CONG_PHAP.map(c=>{
    if(!cp[c.id])return '<li class="tkc-cell unknown" aria-label="Cuộn chưa gặp"><span>·</span></li>';
    const days=practiceDays(s,c.id),tier=tierOf(days);
    return '<li class="tkc-cell'+(cp[c.id].seen?'':' fresh')+'">'+button('<span class="tkc-seal">'+(tier?esc(tier.name):'Sơ kiến')+'</span><strong>'+esc(c.name)+'</strong><small>'+esc(c.gloss)+'</small><span class="tkc-days">'+days+' ngày luyện</span>','cp-open','data-id="'+c.id+'"')+'</li>';
  }).join('');
  return '<article class="tkc" aria-labelledby="tkc-title"><header><span class="eyebrow">Tàng Kinh Các</span><h2 id="tkc-title">Những cuộn đã gặp</h2><p>'+esc(TANG_KINH_CAC_INTRO)+'</p></header>'+
    '<ul class="tkc-grid">'+cells+'</ul><div class="row-actions">'+close+'</div></article>';
}

function toolMarkup(s,c){
  const e=s.tuHanh.cp[c.id],tool=c.tool;
  if(tool.type==='focus-link')return '<div class="cp-tool">'+button('Mở Tập trung','cp-focus','class="primary"')+'</div>';
  if(tool.type==='journal-link')return '<div class="cp-tool">'+button('Ngắm đèn tối nay','ngam-den')+button('Mở Nhật ký','cp-journal')+'</div>';
  if(!tool.fields?.length)return '';
  const saved=e.tool??{};
  const fields=tool.fields.map(f=>'<label><span>'+esc(f.label)+'</span><input name="'+f.id+'" maxlength="160" value="'+esc(saved[f.id]??'')+'" placeholder="'+esc(f.placeholder??'')+'"></label>').join('');
  const preview=tool.type==='if-then'&&saved.when&&saved.then?'<p class="cp-vow">Nếu '+esc(saved.when)+', thì ta '+esc(saved.then)+'.</p>':
    tool.type==='stack'&&saved.anchor&&saved.habit?'<p class="cp-vow">Sau khi '+esc(saved.anchor)+', ta '+esc(saved.habit)+'.</p>':
    tool.type==='bundle'&&saved.want&&saved.should?'<p class="cp-vow">'+esc(saved.want)+' — chỉ khi ta '+esc(saved.should)+'.</p>':'';
  const schedule=tool.type==='spacing'&&saved.start?'<p class="cp-note">Bắt đầu '+esc(saved.start)+' · ôn lại sau '+tool.intervals.join(', ')+' ngày. Ngày đến lượt sẽ hiện trên thẻ Mục tiêu hôm nay.</p>':'';
  return '<form class="cp-tool" data-form="cp-tool" data-id="'+c.id+'">'+preview+'<div class="cp-fields cp-'+tool.type+'">'+fields+'</div>'+schedule+'<button>Ghi lại</button></form>';
}

export function congPhapPage(s,id,d=new Date()){
  const c=CP[id],e=s.tuHanh?.cp?.[id];
  if(!c||!e)return tangKinhCac(s);
  const days=practiceDays(s,id),tier=tierOf(days),next=nextTier(days),doneToday=e.days.includes(today(d));
  const ladder=CONG_PHAP_TIERS.map(t=>'<li class="'+(days>=t.days?'reached':'')+'"><b>'+t.name+'</b><small>'+t.days+' ngày</small></li>').join('');
  const progress='<div class="cp-progress"><ol class="cp-ladder">'+ladder+'</ol><p>'+days+' ngày luyện'+(next?' · còn '+(next.days-days)+' ngày tới '+next.name:' · đã tới Đại Thành')+'</p></div>';
  const practice=doneToday?'<p class="cp-done">'+icon('check')+' Hôm nay đã luyện.</p>'+button('Bỏ ghi hôm nay','cp-unpractice','data-id="'+id+'" class="quiet"'):
    button('Hôm nay ta đã luyện','cp-practice','data-id="'+id+'" class="primary"');
  return '<article class="cp-page" aria-labelledby="cp-title"><header><span class="eyebrow">Tàng Kinh Các'+(tier?' · '+tier.name:'')+'</span>'+
    '<h2 id="cp-title" tabindex="-1">'+esc(c.name)+'</h2><p class="cp-gloss">'+esc(c.gloss)+'</p></header>'+
    '<p class="cp-scene">'+esc(c.encounter)+'</p>'+
    '<section><h3>Cổ thư</h3><p>'+esc(c.ancient)+'</p></section>'+
    '<section><h3>Kim thư</h3><p>'+esc(c.modern)+'</p><details class="cp-sources"><summary>Nguồn</summary><ul>'+c.sources.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details></section>'+
    '<section><h3>Cách luyện</h3><p>'+esc(c.practice)+'</p>'+toolMarkup(s,c)+'</section>'+
    '<section class="cp-practice">'+progress+'<div class="row-actions">'+practice+'</div></section>'+
    '<div class="row-actions">'+button('Tàng Kinh Các','tkc')+close+'</div></article>';
}

export function ngamDenPanel(s,d=new Date()){
  const day=today(d);
  const done=Object.values(s.grants).filter(g=>(g.type==='task'||g.type==='milestone')&&g.day===day&&g.title);
  const list=done.length?'<ul>'+done.map(g=>'<li>'+icon('lantern')+'<span>'+esc(g.title)+'</span></li>').join('')+'</ul>':'<p>Hôm nay chưa có ngọn đèn mới. Những ngọn đèn cũ vẫn sáng.</p>';
  return '<aside class="ngam-den-list" aria-label="Việc đã làm hôm nay"><span class="eyebrow">Ngắm đèn · '+esc(day.split('-').reverse().join('/'))+'</span>'+list+echoMarkup(s,day)+
    button('Dừng ngắm','ngam-skip','class="quiet"')+'</aside>';
}

function echoMarkup(s,day){
  const echo=echoFor(s,day);
  return echo?'<figure class="hoi-am"><figcaption>'+esc(echo.label)+', bạn viết:</figcaption><blockquote>'+esc(echo.text).replace(/\n/g,'<br>')+'</blockquote></figure>':'';
}
export function ngamDenClosing(s,d=new Date()){
  return '<form class="ngam-den-close" data-form="ngam" aria-labelledby="ngam-title"><span class="eyebrow">Ngắm đèn</span><h2 id="ngam-title" tabindex="-1">Một dòng cho hôm nay</h2>'+
    (s?echoMarkup(s,today(d)):'')+
    '<p>Nếu muốn, ghi lại một điều của hôm nay. Dòng này vào Nhật ký hành trình. Bỏ qua cũng được.</p>'+
    '<textarea name="line" maxlength="280" rows="3" placeholder="Một bước nhỏ hôm nay…"></textarea>'+
    '<div class="row-actions"><button class="primary">Ghi lại</button><button type="button" data-action="ngam-done">Bỏ qua</button></div></form>';
}
