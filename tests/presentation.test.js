import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {lightOfDay} from '../ui/art.js';
import {chestContent,rewardChanges} from '../ui/effects.js';
import {PREF_KEY, normalizePrefs, readPrefs} from '../ui/preferences.js';
import {characterPanel,shell,views,welcome} from '../ui/views.js';

const date=new Date();
const state=(s,action)=>apply(s,action,date,()=> 'first-quest').state;
const initial=()=>state(fresh(),{type:'create',name:'Lữ khách',avatar:'Mặc Vũ'});
const givesSword=s=>state(state(s,{type:'add',data:{
  title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:2
}}),{type:'complete',id:'first-quest'});
function visitAll(s) {
  return Object.values(views).map(view=>view(s)).join('')+shell(s,'home').sidebar+shell(s,'home').resources;
}
test('mọi màn hình dựng được từ bản lưu trước, các đường dẫn tài sản tồn tại',async()=>{
  const withSword=givesSword(initial());
  const equipped=state(withSword,{type:'equip',id:'sword'});
  const battle=state(equipped,{type:'encounter',i:0});
  const previous=decode(JSON.stringify(battle));
  const html=welcome()+visitAll(equipped)+visitAll(previous)+chestContent('blade',false)+chestContent('blade',true);
  assert.match(html,/href="#encounter-3"/);
  assert.match(html,/id="encounter-3"/);
  assert.match(html,/Kiếm Khí/);
  assert.match(html,/data-pref="motion"/);
  assert.match(html,/assets\/cinematic\/ink-idle.webp/);
  const css=(await Promise.all(['art','village','profile','cultivation'].map(name=>readFile(new URL('../ui/'+name+'.css',import.meta.url),'utf8')))).join('');
  const paths=new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"#]+)(?:#[^"]+)?"/g),
    ...css.matchAll(/url\((\/assets\/[^)]+)\)/g)].map(m=>m[1]));
  await Promise.all([...paths].map(path=>access(new URL('..'+path,import.meta.url))));
});
test('hiệu ứng chỉ lấy chênh lệch của giao dịch đã ghi, rương chỉ trình bày',()=>{
  const a=initial();
  const b=givesSword(a);
  assert.deepEqual(rewardChanges(a,b),{xp:50,stone:9,spirit:10,level:0,added:['sword']});
  const raw=JSON.stringify(b);
  assert.match(chestContent('sword',true),/Mộc Kiếm/);
  assert.equal(JSON.stringify(b),raw);
  assert.deepEqual(rewardChanges(b,b).added,[]);
});
test('thiết lập đồ họa đọc riêng với bản lưu cũ và xử lý dữ liệu sai',()=>{
  assert.deepEqual(normalizePrefs({volume:-1,motion:'unknown',detail:'light'}),{
    combatShake:true,soundWater:true,soundRain:true,soundWind:true,soundWildlife:true,soundBell:true,motion:'auto',detail:'light',volume:55,ambience:'off',time:'local',weather:'clear',weatherFx:'full'
  });
  assert.equal(readPrefs({getItem:key=>key===PREF_KEY?'{"volume":21,"ambience":"both"}':null}).volume,21);
  assert.equal(readPrefs({getItem:()=>'{'}).ambience,'off');
  assert.equal(decode(JSON.stringify({...initial(),version:1})).version,2);
});
test('chu kỳ ánh sáng dùng giờ địa phương',()=>{
  const phase=hour=>lightOfDay(new Date(2026,10,27,hour))[0];
  assert.deepEqual([phase(2),phase(6),phase(10),phase(18),phase(22)],['night','dawn','day','dusk','night']);
});

test('HUD hiện dữ liệu người chơi, nút thật và bản đồ xem được trước trận',()=>{
  const empty=initial();
  const starter=views.home(empty);
  assert.match(starter,/Sinh mệnh/);
  assert.match(starter,/0 \/ 75 EXP/);
  assert.match(starter,/Mở bản đồ Thôn Khởi Nguyên/);
  assert.match(starter,/data-action="character"/);
  assert.match(starter,/data-target="bag"/);
  assert.match(starter,/data-action="add"/);
  assert.doesNotMatch(starter,/Động phủ|Kỹ năng/);
  assert.match(views.map(empty),/Trang bị Mộc Kiếm để khiêu chiến/);
  assert.match(views.map(empty),/data-i="0" disabled/);
  const s=givesSword(empty);
  const played=views.home(s);
  assert.match(played,/1 \/ 1/);
  assert.match(played,/Đọc sách/);
  assert.match(played,/Mở túi đồ/);
  assert.match(characterPanel(s),/Lữ khách.*Phàm Nhân/);
});

test('chỉnh cảnh làng độc lập với giờ bản lưu và có thể tắt thời tiết',async()=>{
  const {climate}=await import('../ui/world/climate.js');
  const date=new Date(2026,10,27,6);
  assert.deepEqual(climate({},date),{phase:'dawn',weather:'clear'});
  const prefs=normalizePrefs({time:'night',weather:'rain',weatherFx:'light'});
  assert.deepEqual(climate(prefs,date),{phase:'night',weather:'rain'});
  assert.deepEqual(climate({...prefs,weatherFx:'off'},date),{phase:'night',weather:'clear'});
  assert.match(views.home(initial(),prefs),/<option value="night" selected>/);
  assert.match(views.settings(initial(),prefs),/<option value="rain" selected>/);
  assert.equal(decode(JSON.stringify({...initial(),version:1})).version,2);
});

test('điều khiển quan sát có nhãn và giữ các lối vào mục tiêu',()=>{
  const html=views.home(initial());
  assert.match(html,/class="hud-portrait-frame"/);
  assert.match(html,/data-action="world-close" aria-label="Quan sát gần"[^>]*aria-pressed="false"/);
  assert.match(html,/data-action="world-scenic"[^>]*aria-pressed="false"/);
  assert.match(html,/data-action="nav"[^>]*data-target="tasks"/);
});

test('cho phép tắt riêng rung camera trong cấu hình cũ',()=>{
  assert.equal(normalizePrefs({combatShake:false}).combatShake,false);
  assert.equal(normalizePrefs({motion:'reduced'}).combatShake,true);
});

test('mọi biểu tượng võ học và trạng thái chiến đấu trỏ tới ký hiệu SVG có nét vẽ',async()=>{
  const {groveSkills,groveStatuses}=await import('../game/content.js');
  const sprite=await readFile(new URL('../assets/glyphs.svg',import.meta.url),'utf8');
  for(const {icon} of [...Object.values(groveSkills),...Object.values(groveStatuses)]){
    const markup=sprite.match(new RegExp('<symbol id="'+icon+'"[^>]*>([\\s\\S]*?)</symbol>'));
    assert.match(markup?.[1]??'',/<(?:path|circle|ellipse|rect|polygon|polyline|line)\b/,icon);
  }
});

test('Cài đặt gói toàn bộ nút sao lưu trong khung thẻ, Khám phá không lộ combat-sandbox và CSS đạt chuẩn mobile',async()=>{
  const s=initial();
  const html=views.settings(s);
  const firstCard=html.match(/<section class="panel block">[\s\S]*?<\/section>/)?.[0]??'';
  assert.match(firstCard,/class="backup-archive"/);
  for(const action of ['export','import','previous','legacy-backup','grove-backup','plans-backup','exploration-backup','combat-backup','destiny-backup','equipment-backup','dao-backup','paths-backup']){
    assert.match(firstCard,new RegExp('data-action="'+action+'"'));
  }
  assert.doesNotMatch(html.replace(firstCard,''),/data-action="[^"]*-backup"/);
  const emptySettings=views.settings(s,normalizePrefs(),[]);
  assert.doesNotMatch(emptySettings,/data-action="[^"]*-backup"/);
  assert.match(emptySettings,/Chưa có bản sao lưu phiên bản cũ nào/);
  const filteredSettings=views.settings(s,normalizePrefs(),['dao-backup','paths-backup']);
  assert.match(filteredSettings,/data-action="dao-backup"/);
  assert.match(filteredSettings,/data-action="paths-backup"/);
  assert.doesNotMatch(filteredSettings,/data-action="legacy-backup"/);
  const woundedInGrove={
    ...s,
    grants:{...s.grants,'destiny-haul:dew:2026-11-23':{type:'destiny-haul',day:'2026-11-23',xp:0,stone:0,spirit:0,find:'dewLeaf'}},
    groveProgress:{injury:4,remedies:0},
    groveBattle:{id:'in-fight'}
  };
  assert.match(views.bag(woundedInGrove),/data-action="destinyUse"[^>]*disabled/);
  assert.doesNotMatch(views.map(s),/combat-sandbox\.html/);
  const indexHtml=await readFile(new URL('../index.html',import.meta.url),'utf8');
  assert.match(indexHtml,/viewport-fit=cover/);
  const [style,village,exploration,cultivation,journey,profile,arena]=await Promise.all(
    ['style','village','exploration','cultivation','journey','profile','grove/arena']
      .map(name=>readFile(new URL('../ui/'+name+'.css',import.meta.url),'utf8'))
  );
  assert.match(style,/select::picker-icon\{display:none\}/);
  assert.match(style,/\.home-grid,\.form-grid\{grid-template-columns:1fr\}/);
  assert.match(style,/\.setting-grid label:has\(input\[type="checkbox"\]\)\{display:flex/);
  assert.match(style,/#toast:not\(:empty\)\{[^}]*pointer-events:none/);
  assert.match(village,/grid-template-columns:repeat\(7,minmax\(0,1fr\)\)/);
  assert.match(village,/\.world-actions \.world-adjust\{[^}]*width:44px/);
  assert.match(exploration,/\.walk-atlas \* \{pointer-events:none\}/);
  assert.match(exploration,/\.at-trail #toast:not\(:empty\)/);
  assert.match(cultivation,/\.focus-presets button\{[^}]*min-height:44px/);
  assert.match(journey,/\.quest-more summary,[^}]*min-height:44px/);
  assert.match(profile,/\.character-poses button\{[^}]*min-height:44px/);
  assert.match(arena,/\[data-grove-cooldown\]:not\(:empty\)\{[^}]*background:/);
});
