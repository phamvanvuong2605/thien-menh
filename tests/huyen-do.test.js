import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {audioMixAt,perspectiveHeightPct,progressAt,SEGMENTS,segmentAt,STAGE1_ART_MODE,ZONE_ORDER,ZONES} from '../game/huyen-do/zones.js';
import {clearLineInZone,inLookout,pointInPolygon,portalNear,routeInZone,snapWalkable,stepInZone,surfaceAt,walkableInZone} from '../game/huyen-do/navigation.js';
import {nearestRelic,nearbyRelics,RELICS,relicRadiusFor,relicsInGroup,relicsInZone,sentenceCount} from '../game/huyen-do/relics.js';
import {decodeRelicState,encodeRelicState,markRelicSeen,readAudioMuted,readRelicState,TL2_STORAGE_KEY,writeAudioMuted,writeRelicState} from '../game/huyen-do/relic-store.js';
import {parseJourneyParams} from '../game/huyen-do/params.js';
import {canMeditateAt,createMeditationState,enterMeditation,exitMeditation,stepMeditationBlend} from '../game/huyen-do/meditation.js';
import {createAudioPolicy,onFirstAudioInteraction,toggleAudioPolicy} from '../game/huyen-do/audio-policy.js';

function walkRoute(zoneId,start,target) {
  const path=routeInZone(zoneId,start,target);
  assert.ok(path.length>0,`Không tìm được đường ở ${zoneId} tới (${target.x},${target.y})`);
  let pos={...start};
  for(const wp of path){
    for(let i=0;i<500;i++){
      const dx=wp.x-pos.x,dy=wp.y-pos.y;
      const d=Math.hypot(dx,dy);
      if(d<5)break;
      pos=stepInZone(zoneId,pos,{x:dx,y:dy},Math.min(10,d));
      assert.ok(walkableInZone(zoneId,pos),`Bước lạc khỏi vùng đi được tại ${zoneId} (${pos.x.toFixed(1)},${pos.y.toFixed(1)})`);
    }
  }
  return pos;
}

test('đủ 5 cảnh tranh vẽ và 6 địa điểm Đường Lên theo đúng thứ tự từ chân núi lên đỉnh', () => {
  assert.deepEqual(ZONE_ORDER,['c1-thon-suoi','c1-loi-nuoc','c1-thach-ve','huyen-do-dan','mui-kenh-tay']);
  assert.equal(SEGMENTS.length,6);
  assert.ok(typeof STAGE1_ART_MODE==='string'&&STAGE1_ART_MODE.length>0);

  assert.equal(segmentAt('c1-thon-suoi',1020).id,'thon-khoi-nguyen');
  assert.equal(segmentAt('c1-thon-suoi',690).id,'suoi-thanh-truc');
  assert.equal(segmentAt('c1-loi-nuoc',820).id,'loi-nuoc-cu');
  assert.equal(segmentAt('c1-loi-nuoc',370).id,'them-quan-suong');
  assert.equal(segmentAt('c1-thach-ve',860).id,'bac-thach-ve');
  assert.equal(segmentAt('c1-thach-ve',796).id,'cong-huyen-do');
  assert.equal(segmentAt('huyen-do-dan',720).id,'huyen-do-dan');
  assert.equal(segmentAt('mui-kenh-tay',660).id,'mui-kenh-tay');

  // Tiến trình tăng đơn điệu qua 5 cảnh từ Thôn Khởi Nguyên tới Mũi Kênh Tây.
  const prog=[
    progressAt('c1-thon-suoi',1060),
    progressAt('c1-loi-nuoc',900),
    progressAt('c1-thach-ve',835),
    progressAt('huyen-do-dan',780),
    progressAt('mui-kenh-tay',666)
  ];
  for(let i=1;i<prog.length;i++)assert.ok(prog[i]>prog[i-1],`Tiến trình không tăng tại bước ${i}`);

  assert.ok(audioMixAt('c1-thon-suoi',690).stream>audioMixAt('c1-thach-ve',835).stream);
  assert.ok(audioMixAt('c1-thach-ve',835).chime>audioMixAt('c1-thon-suoi',690).chime);
  assert.ok(audioMixAt('mui-kenh-tay',666).wind>audioMixAt('c1-thon-suoi',1060).wind);
  assert.ok(audioMixAt('c1-loi-nuoc',700).drip>0);
  assert.ok(audioMixAt('huyen-do-dan',700).courtyard>0);
  assert.ok(audioMixAt('mui-kenh-tay',666).canal>0);
});

test('đa giác đi được từ chối điểm trên nước, mép tường, rễ cây, lan can, Giếng Trầm và ngoài khung', () => {
  assert.equal(pointInPolygon({x:5,y:5},[[0,0],[10,0],[10,10],[0,10]]),true);
  assert.equal(pointInPolygon({x:15,y:5},[[0,0],[10,0],[10,10],[0,10]]),false);

  for(const z of Object.values(ZONES)){
    assert.ok(walkableInZone(z.id,z.spawn),`Điểm bắt đầu phải đi được ở ${z.id}`);
    assert.equal(walkableInZone(z.id,{x:-10,y:500}),false);
    assert.equal(walkableInZone(z.id,{x:z.width+10,y:500}),false);
    assert.equal(walkableInZone(z.id,{x:500,y:-10}),false);
    assert.equal(walkableInZone(z.id,{x:500,y:z.height+10}),false);
    assert.equal(walkableInZone(z.id,{x:NaN,y:100}),false);
    for(const [name,pt] of Object.entries(z.navNodes)){
      assert.ok(walkableInZone(z.id,pt),`Nút ${z.id}.${name} phải nằm trong vùng đi được`);
    }
    for(const [a,b] of z.navLinks){
      assert.ok(clearLineInZone(z.id,z.navNodes[a],z.navNodes[b]),`Đoạn ${z.id}: ${a}->${b} không được cắt vùng cấm`);
    }
  }

  // Cảnh 1: dòng nước Suối Thanh Trúc và thân cọc dây phải bị từ chối.
  assert.equal(walkableInZone('c1-thon-suoi',{x:560,y:810}),false,'Lòng nước Suối Thanh Trúc phải chặn');
  assert.equal(walkableInZone('c1-thon-suoi',{x:248,y:950}),false,'Cọc gỗ buộc dây phải chặn');

  // Cảnh 2: vực mây bên phải, vách đá bên trái và chân cột đá đo gió phải bị từ chối.
  assert.equal(walkableInZone('c1-loi-nuoc',{x:700,y:600}),false,'Vực biển mây phải chặn');
  assert.equal(walkableInZone('c1-loi-nuoc',{x:530,y:364}),false,'Chân cột đá đo gió phải chặn');
  assert.equal(walkableInZone('c1-loi-nuoc',{x:150,y:680}),false,'Tấm bia và vách đá trái phải chặn');

  // Cảnh 3: hai cặp khối Thạch Vệ và vực sương hai bên phải bị từ chối.
  assert.equal(walkableInZone('c1-thach-ve',{x:240,y:760}),false,'Khối Thạch Vệ trái phải chặn');
  assert.equal(walkableInZone('c1-thach-ve',{x:640,y:760}),false,'Khối Thạch Vệ phải phải chặn');
  assert.equal(walkableInZone('c1-thach-ve',{x:100,y:500}),false,'Vực sương bên trái phải chặn');

  // Cảnh 4 (Huyền Độ Đàn): Giếng Trầm ở giữa, lan can tiền cảnh và tường mái phải bị từ chối.
  assert.equal(walkableInZone('huyen-do-dan',{x:778,y:675}),false,'Tâm Giếng Trầm phải chặn');
  assert.equal(walkableInZone('huyen-do-dan',{x:620,y:675}),false,'Thành tây Giếng Trầm phải chặn');
  assert.equal(walkableInZone('huyen-do-dan',{x:940,y:675}),false,'Thành đông Giếng Trầm phải chặn');
  assert.equal(walkableInZone('huyen-do-dan',{x:300,y:800}),false,'Lan can đá nam trái phải chặn');
  assert.equal(walkableInZone('huyen-do-dan',{x:800,y:300}),false,'Trời trên mái đền phải chặn');

  // Cảnh 5 (Mũi Kênh Tây): lòng nước kênh, mép tường kênh (700,560 & 900,600), tảng đá & rễ tùng phải bị từ chối tuyệt đối!
  assert.equal(walkableInZone('mui-kenh-tay',{x:700,y:560}),false,'Điểm (700,560) trên lòng/tường kênh phải bị từ chối');
  assert.equal(walkableInZone('mui-kenh-tay',{x:900,y:600}),false,'Điểm (900,600) trên lòng/tường kênh phải bị từ chối');
  assert.equal(walkableInZone('mui-kenh-tay',{x:840,y:558}),false,'Giữa lòng nước kênh tây phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:960,y:606}),false,'Lòng nước kênh giữa phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:946,y:648}),false,'Mép tường kênh trước phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:692,y:538}),false,'Đầu tường kênh gãy phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:1145,y:592}),false,'Tảng đá & rễ cây tùng phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:1420,y:780}),false,'Lòng rãnh nước dưới phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:540,y:620}),false,'Vực mây ngoài mũi kênh phải chặn');
  assert.equal(walkableInZone('mui-kenh-tay',{x:758,y:480}),false,'Thân Bia mặt tây phải chặn');
  // Điểm đá khô từ vòm cổng tới cạnh gốc tùng phải đi được.
  assert.equal(walkableInZone('mui-kenh-tay',{x:1304,y:666}),true,'Mặt đá khô cạnh gốc tùng phải đi được');

  // Bấm vào giữa lòng nước phải tự chiếu về mặt đá đi được gần nhất.
  const snapped=snapWalkable('mui-kenh-tay',{x:900,y:600});
  assert.ok(walkableInZone('mui-kenh-tay',snapped));
});

test('thang phối cảnh mới: gần >= 19% (~20%), xa nhất >= 11% ở cả 5 cảnh', () => {
  for(const z of Object.values(ZONES)){
    const stops=z.perspectiveStops;
    assert.ok(stops.length>=2,`${z.id} cần ít nhất 2 mốc phối cảnh`);
    const far=perspectiveHeightPct(z.id,stops[0][0]);
    const mid=perspectiveHeightPct(z.id,(stops[0][0]+stops.at(-1)[0])/2);
    const near=perspectiveHeightPct(z.id,stops.at(-1)[0]);
    assert.ok(near>=.195&&near<=.22,`${z.id} ở gần phải ~20% (hiện ${(near*100).toFixed(1)}%)`);
    assert.ok(far>=.11,`${z.id} ở xa nhất không được dưới 11% (hiện ${(far*100).toFixed(1)}%)`);
    assert.ok(far<mid&&mid<near,`${z.id} phối cảnh phải thu nhỏ dần vào xa (${far} < ${mid} < ${near})`);
  }
  assert.ok(perspectiveHeightPct('huyen-do-dan',590)<perspectiveHeightPct('huyen-do-dan',860)*.72);
});

test('đi trọn cả 5 cảnh từ Thôn Khởi Nguyên tới Mũi Kênh Tây rồi quay về thôn', () => {
  // Chiều lên: Cảnh 1 -> Cảnh 2 -> Cảnh 3 -> Huyền Độ Đàn -> Mũi Kênh Tây (lookout)
  let zone='c1-thon-suoi',pos=ZONES[zone].spawn;
  const upGoals=[
    {next:'c1-loi-nuoc',portalId:'to-c2'},
    {next:'c1-thach-ve',portalId:'to-c3'},
    {next:'huyen-do-dan',portalId:'to-temple'},
    {next:'mui-kenh-tay',portalId:'to-behind'}
  ];
  for(const step of upGoals){
    const p=ZONES[zone].portals.find(it=>it.id===step.portalId);
    const arrived=walkRoute(zone,pos,p);
    const hit=portalNear(zone,arrived,8);
    assert.equal(hit?.targetZone,step.next,`Lối ra ${step.portalId} phải đưa sang ${step.next}`);
    zone=hit.targetZone;
    pos=hit.targetPos;
    assert.ok(walkableInZone(zone,pos),`Điểm đáp ở ${zone} phải đi được`);
  }
  const atTip=walkRoute('mui-kenh-tay',pos,ZONES['mui-kenh-tay'].lookout);
  assert.equal(inLookout('mui-kenh-tay',atTip),true);

  // Chiều về: Mũi Kênh Tây -> Huyền Độ Đàn -> Cảnh 3 -> Cảnh 2 -> Cảnh 1 -> Cổng thôn
  pos=atTip;
  const downGoals=[
    {next:'huyen-do-dan',portalId:'to-temple-back'},
    {next:'c1-thach-ve',portalId:'to-ascent'},
    {next:'c1-loi-nuoc',portalId:'to-c2-back'},
    {next:'c1-thon-suoi',portalId:'to-c1'}
  ];
  for(const step of downGoals){
    const p=ZONES[zone].portals.find(it=>it.id===step.portalId);
    const arrived=walkRoute(zone,pos,p);
    const hit=portalNear(zone,arrived,8);
    assert.equal(hit?.targetZone,step.next,`Lối về ${step.portalId} phải đưa về ${step.next}`);
    zone=hit.targetZone;
    pos=hit.targetPos;
    assert.ok(walkableInZone(zone,pos),`Điểm đáp chiều về ở ${zone} phải đi được`);
  }
  const backHome=walkRoute('c1-thon-suoi',pos,ZONES['c1-thon-suoi'].spawn);
  assert.ok(Math.hypot(backHome.x-ZONES['c1-thon-suoi'].spawn.x,backHome.y-ZONES['c1-thon-suoi'].spawn.y)<20);
});

test('đủ 15 dấu tích (12-18), mỗi dấu tích 1-3 câu, tiếp cận được trên mặt đi được và không vi phạm giới hạn', () => {
  assert.equal(RELICS.length,15);
  assert.equal(new Set(RELICS.map(r=>r.id)).size,RELICS.length);
  assert.equal(relicsInGroup('duong-len').length,10);
  assert.equal(relicsInGroup('huyen-do-dan').length,3);
  assert.equal(relicsInGroup('mui-kenh-tay').length,2);

  for(const r of RELICS){
    const sc=sentenceCount(r.text);
    assert.ok(sc>=1&&sc<=3,`${r.id} có ${sc} câu`);
    assert.doesNotMatch(r.text,/người giữ đèn|bà lão|cỏ bấc|xua hắc vụ|trì hoãn|lười biếng/i,r.id);
    assert.doesNotMatch(r.title,/người giữ đèn/i,r.id);
    const arrived=walkRoute(r.zone,ZONES[r.zone].spawn,{x:r.x,y:r.y});
    const near=nearbyRelics(r.zone,arrived,relicRadiusFor(r.zone));
    assert.ok(near.some(item=>item.relic.id===r.id),`Không thể lại gần dấu tích ${r.id} trong tầm ${relicRadiusFor(r.zone)}`);
  }
  assert.equal(nearestRelic('c1-thon-suoi',{x:310,y:955})?.id,'coc-day-cong');
  assert.equal(nearestRelic('c1-thon-suoi',{x:435,y:1060}),null);
});

test('khóa lưu dấu tích riêng thien-menh.tay-linh hoạt động đúng và không chạm thien-menh.save', () => {
  assert.equal(TL2_STORAGE_KEY,'thien-menh.tay-linh');
  assert.notEqual(TL2_STORAGE_KEY,'thien-menh.save');

  const bag=new Map([['thien-menh.save','{"version":2,"grants":{}}']]);
  const touched=[];
  const mockStorage={
    getItem:k=>{touched.push(['get',k]);return bag.get(k)??null;},
    setItem:(k,v)=>{touched.push(['set',k]);bag.set(k,v);}
  };

  assert.equal(readRelicState(mockStorage).size,0);
  let seen=markRelicSeen(new Set(),'coc-day-cong');
  seen=markRelicSeen(seen,'bia-mat-tay');
  seen=markRelicSeen(seen,'id-khong-ton-tai');
  assert.equal(seen.size,2);

  assert.equal(writeRelicState(mockStorage,seen),true);
  const reread=readRelicState(mockStorage);
  assert.deepEqual([...reread].sort(),['bia-mat-tay','coc-day-cong']);

  assert.equal(bag.get('thien-menh.save'),'{"version":2,"grants":{}}');
  assert.ok(touched.every(([,k])=>k===TL2_STORAGE_KEY));

  assert.equal(decodeRelicState('{bad').size,0);
  assert.equal(decodeRelicState('{"seen":["bia-mat-tay","rac",123]}').size,1);
  assert.match(encodeRelicState(seen),/"version":1/);
});

test('tham số thử TL2 ?gio, ?mua, ?thoitiet, ?den, ?vung (cả tên mới và bí danh cũ), ?nv', () => {
  const now=new Date(2026,0,1,10,0,0);
  const p=parseJourneyParams('?gio=22&mua=1&den=50&vung=huyen-do-dan&nhe=1&tinh=1&nv=ink',now);
  assert.equal(p.hour,22);
  assert.equal(p.weather,'rain');
  assert.equal(p.denOverride,50);
  assert.equal(p.startZone,'huyen-do-dan');
  assert.equal(p.light,true);
  assert.equal(p.reduced,true);
  assert.equal(p.heroOverride,'ink');

  assert.equal(parseJourneyParams('?vung=duong-len',now).startZone,'c1-thon-suoi');
  assert.equal(parseJourneyParams('?vung=c1-thach-ve',now).startZone,'c1-thach-ve');

  const def=parseJourneyParams('?vung=sai&thoitiet=bao',now);
  assert.equal(def.hour,10);
  assert.equal(def.weather,'clear');
  assert.equal(def.startZone,'c1-thon-suoi');
});

test('ngồi tĩnh tọa ở 2 điểm ngắm: vào/ra đúng, không đếm giờ hay phần thưởng', () => {
  const spots=[
    {zone:'c1-loi-nuoc',spot:ZONES['c1-loi-nuoc'].meditateSpot},
    {zone:'mui-kenh-tay',spot:ZONES['mui-kenh-tay'].meditateSpot}
  ];
  // Chỉ 2 điểm ngắm có tĩnh tọa
  assert.equal(ZONES['c1-thon-suoi'].meditateSpot,undefined);
  assert.equal(ZONES['c1-thach-ve'].meditateSpot,undefined);
  assert.equal(ZONES['huyen-do-dan'].meditateSpot,undefined);

  for(const {zone,spot} of spots){
    assert.ok(spot,`Thiếu meditateSpot ở ${zone}`);
    assert.ok(walkableInZone(zone,spot),`Điểm tĩnh tọa ${zone} phải nằm trên mặt đá đi được`);
    assert.equal(canMeditateAt(zone,spot)?.label,spot.label);
    assert.equal(canMeditateAt(zone,{x:0,y:0}),null);

    let ms=createMeditationState();
    assert.equal(ms.active,false);
    assert.equal(ms.blend,0);
    // Không chứa trường đếm giờ, điểm số hay phần thưởng
    assert.deepEqual(Object.keys(ms).sort(),['active','blend','spot']);

    // Ngoài điểm ngắm không vào được
    const fail=enterMeditation(ms,zone,{x:0,y:0});
    assert.equal(fail.entered,false);
    assert.equal(fail.state.active,false);

    // Tại điểm ngắm vào được
    const ok=enterMeditation(ms,zone,spot);
    assert.equal(ok.entered,true);
    assert.equal(ok.state.active,true);
    assert.deepEqual(ok.sitPos,{x:spot.x,y:spot.y});

    ms=stepMeditationBlend(ok.state,1.5,false);
    assert.ok(ms.blend>0.5);
    const msRed=stepMeditationBlend(ok.state,0.016,true);
    assert.equal(msRed.blend,1);

    // Thoát tĩnh tọa
    const out=exitMeditation(ms);
    assert.equal(out.exited,true);
    assert.equal(out.state.active,false);
    assert.equal(out.state.spot,null);
    assert.equal(stepMeditationBlend(out.state,0.016,true).blend,0);
  }
});

test('âm thanh không phát trước tương tác đầu tiên, lưu tùy chọn bằng thien-menh.tay-linh và đổi mặt bước chân', () => {
  // Chưa lưu tắt: trước tương tác KHÔNG phát, sau tương tác đầu tiên mới phát
  let pol=createAudioPolicy(null);
  assert.equal(pol.shouldPlay,false);
  assert.equal(pol.interacted,false);
  const first=onFirstAudioInteraction(pol);
  assert.equal(first.changed,true);
  assert.equal(first.policy.shouldPlay,true);

  // Tắt bằng nút -> không phát; bật lại -> phát
  pol=toggleAudioPolicy(first.policy);
  assert.equal(pol.muted,true);
  assert.equal(pol.shouldPlay,false);
  pol=toggleAudioPolicy(pol);
  assert.equal(pol.muted,false);
  assert.equal(pol.shouldPlay,true);

  // Nếu đã lưu tắt -> kể cả sau tương tác đầu tiên vẫn KHÔNG tự bật
  const mutedPol=createAudioPolicy(true);
  assert.equal(mutedPol.shouldPlay,false);
  const afterInteract=onFirstAudioInteraction(mutedPol);
  assert.equal(afterInteract.policy.shouldPlay,false);

  // Lưu tùy chọn âm thanh chung khóa thien-menh.tay-linh không làm mất dấu tích và không chạm thien-menh.save
  const bag=new Map([['thien-menh.save','{"version":2}']]);
  const storage={getItem:k=>bag.get(k)??null,setItem:(k,v)=>bag.set(k,v)};
  writeRelicState(storage,new Set(['coc-day-cong']));
  assert.equal(readAudioMuted(storage),null);
  writeAudioMuted(storage,true);
  assert.equal(readAudioMuted(storage),true);
  assert.deepEqual([...readRelicState(storage)],['coc-day-cong']);
  // Ghi thêm dấu tích không làm mất tùy chọn tắt âm thanh
  writeRelicState(storage,new Set(['coc-day-cong','bia-mat-tay']));
  assert.equal(readAudioMuted(storage),true);
  assert.equal(bag.get('thien-menh.save'),'{"version":2}');

  // Bề mặt bước chân thay đổi giữa đá khô và đá ẩm trên cầu Suối Thanh Trúc / Lối Nước Cũ / Huyền Độ Đàn
  assert.equal(surfaceAt('c1-thon-suoi',{x:430,y:1060}),'stone');
  assert.equal(surfaceAt('c1-thon-suoi',{x:525,y:686}),'wet-stone');
  assert.equal(surfaceAt('c1-loi-nuoc',{x:428,y:1065}),'wet-stone');
  assert.equal(surfaceAt('huyen-do-dan',{x:876,y:788}),'wet-stone');
  assert.equal(surfaceAt('mui-kenh-tay',{x:1304,y:666}),'stone');
});

test('kiểm tra tĩnh mã TL2 không ghi vào thien-menh.save và không tải ngoài mạng', () => {
  const files=[];
  for(const dir of ['game/huyen-do','ui/huyen-do']){
    const dirUrl=new URL('../'+dir+'/',import.meta.url);
    if(existsSync(dirUrl))for(const f of readdirSync(dirUrl))if(/\.(js|css)$/.test(f))files.push([dir+'/'+f,readFileSync(new URL(f,dirUrl),'utf8')]);
  }
  const htmlUrl=new URL('../huyen-do-dan.html',import.meta.url);
  if(existsSync(htmlUrl))files.push(['huyen-do-dan.html',readFileSync(htmlUrl,'utf8')]);
  for(const [name,code] of files){
    assert.doesNotMatch(code,/thien-menh\.save|thien-menh\.visual/,name+' không được chứa khóa lưu game chính');
    assert.doesNotMatch(code,/https?:\/\/(?!www\.w3\.org)/,name+' có URL ngoài mạng');
    assert.doesNotMatch(code,/from\s+['"][^'"]*(storage|engine)\.js['"]/,name+' không được nhập game chính');
    if(!name.endsWith('relic-store.js'))assert.doesNotMatch(code,/\.setItem\s*\(|\.removeItem\s*\(|\.clear\s*\(\s*\)/,name);
  }
});
