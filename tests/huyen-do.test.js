import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {audioMixAt,SEGMENTS,segmentAt,ZONE_ORDER,ZONES} from '../game/huyen-do/zones.js';
import {inLookout,portalNear,routeInZone,stepInZone,walkableInZone} from '../game/huyen-do/navigation.js';
import {nearestRelic,nearbyRelics,RELIC_RADIUS,RELICS,relicsInZone,sentenceCount} from '../game/huyen-do/relics.js';
import {decodeRelicState,encodeRelicState,markRelicSeen,readRelicState,TL2_STORAGE_KEY,writeRelicState} from '../game/huyen-do/relic-store.js';
import {parseJourneyParams} from '../game/huyen-do/params.js';

function walkRoute(zoneId,start,target) {
  const path=routeInZone(zoneId,start,target);
  assert.ok(path.length>0,`Không tìm được đường ở ${zoneId} tới (${target.x},${target.y})`);
  let pos={...start};
  for(const wp of path){
    for(let i=0;i<400;i++){
      const dx=wp.x-pos.x,dy=wp.y-pos.y;
      const d=Math.hypot(dx,dy);
      if(d<6)break;
      pos=stepInZone(zoneId,pos,{x:dx,y:dy},Math.min(12,d));
      assert.ok(walkableInZone(zoneId,pos),`Bước lạc khỏi vùng đi được tại ${zoneId} (${pos.x},${pos.y})`);
    }
  }
  return pos;
}

test('đủ 3 chặng và 6 địa điểm Đường Lên theo đúng thứ tự từ chân núi lên đỉnh', () => {
  assert.deepEqual(ZONE_ORDER,['duong-len','huyen-do-dan','mui-kenh-tay']);
  assert.equal(SEGMENTS.length,6);
  for(let i=1;i<SEGMENTS.length;i++)assert.ok(SEGMENTS[i].yFocus<SEGMENTS[i-1].yFocus);
  assert.equal(segmentAt('duong-len',4700).id,'thon-khoi-nguyen');
  assert.equal(segmentAt('duong-len',4100).id,'suoi-thanh-truc');
  assert.equal(segmentAt('duong-len',2850).id,'loi-nuoc-cu');
  assert.equal(segmentAt('duong-len',2170).id,'them-quan-suong');
  assert.equal(segmentAt('duong-len',1390).id,'bac-thach-ve');
  assert.equal(segmentAt('duong-len',680).id,'cong-huyen-do');
  assert.equal(segmentAt('huyen-do-dan',700).id,'huyen-do-dan');
  assert.equal(segmentAt('mui-kenh-tay',550).id,'mui-kenh-tay');
  assert.ok(audioMixAt('duong-len',4100).water>audioMixAt('duong-len',1390).water);
  assert.ok(audioMixAt('duong-len',1390).chime>audioMixAt('duong-len',4100).chime);
  assert.ok(audioMixAt('mui-kenh-tay',530).wind>audioMixAt('duong-len',4700).wind);
});

test('biên và vật cản chặn đi xuyên qua Giếng Trầm, bia đá, Thạch Vệ và ngoài bản đồ', () => {
  for(const z of Object.values(ZONES)){
    assert.ok(walkableInZone(z.id,z.spawn),`Điểm bắt đầu phải đi được ở ${z.id}`);
    assert.equal(walkableInZone(z.id,{x:-10,y:500}),false);
    assert.equal(walkableInZone(z.id,{x:z.width+10,y:500}),false);
    assert.equal(walkableInZone(z.id,{x:500,y:-10}),false);
    assert.equal(walkableInZone(z.id,{x:500,y:z.height+10}),false);
    assert.equal(walkableInZone(z.id,{x:NaN,y:100}),false);
    for(const o of z.obstacles){
      assert.equal(walkableInZone(z.id,{x:o.x,y:o.y}),false,`Vật cản ${o.kind} ở ${z.id} phải chặn`);
    }
  }
  // Giếng Trầm ở tâm Huyền Độ Đàn phải chặn hoàn toàn.
  assert.equal(walkableInZone('huyen-do-dan',{x:778,y:706}),false);
  assert.equal(walkableInZone('huyen-do-dan',{x:778,y:736}),false);
});

test('đi trọn ba chặng từ cổng Thôn Khởi Nguyên tới Mũi Kênh Tây rồi quay về thôn', () => {
  // Chặng 1: từ cổng thôn lên Cổng Huyền Độ
  const p1=walkRoute('duong-len',ZONES['duong-len'].spawn,ZONES['duong-len'].portals[0]);
  const portal1=portalNear('duong-len',p1);
  assert.equal(portal1?.targetZone,'huyen-do-dan');

  // Chặng 2: từ cửa nam Đàn Nội vòng quanh Giếng Trầm lên khe kênh tây
  const p2=walkRoute('huyen-do-dan',portal1.targetPos,ZONES['huyen-do-dan'].portals[1]);
  const portal2=portalNear('huyen-do-dan',p2);
  assert.equal(portal2?.targetZone,'mui-kenh-tay');

  // Chặng 3: từ khe đá ra tận Mũi Đá Đầu Kênh (vùng lắng đọng)
  const p3=walkRoute('mui-kenh-tay',portal2.targetPos,ZONES['mui-kenh-tay'].lookout);
  assert.equal(inLookout('mui-kenh-tay',p3),true);

  // Quay ngược về: Mũi Kênh Tây -> Huyền Độ Đàn -> Đường Lên -> Cổng thôn
  const back3=walkRoute('mui-kenh-tay',p3,ZONES['mui-kenh-tay'].portals[0]);
  const pb3=portalNear('mui-kenh-tay',back3);
  assert.equal(pb3?.targetZone,'huyen-do-dan');

  const back2=walkRoute('huyen-do-dan',pb3.targetPos,ZONES['huyen-do-dan'].portals[0]);
  const pb2=portalNear('huyen-do-dan',back2);
  assert.equal(pb2?.targetZone,'duong-len');

  const back1=walkRoute('duong-len',pb2.targetPos,ZONES['duong-len'].spawn);
  assert.ok(Math.hypot(back1.x-ZONES['duong-len'].spawn.x,back1.y-ZONES['duong-len'].spawn.y)<20);
});

test('đủ 15 dấu tích (12-18), mỗi dấu tích 1-3 câu, tiếp cận được và không vi phạm giới hạn', () => {
  assert.ok(RELICS.length>=12&&RELICS.length<=18);
  assert.equal(new Set(RELICS.map(r=>r.id)).size,RELICS.length);
  assert.ok(relicsInZone('duong-len').length>=8);
  assert.ok(relicsInZone('huyen-do-dan').length>=2);
  assert.ok(relicsInZone('mui-kenh-tay').length>=2);

  for(const r of RELICS){
    const sc=sentenceCount(r.text);
    assert.ok(sc>=1&&sc<=3,`${r.id} có ${sc} câu`);
    assert.doesNotMatch(r.text,/người giữ đèn|bà lão|cỏ bấc|xua hắc vụ|trì hoãn|lười biếng/i,r.id);
    assert.doesNotMatch(r.title,/người giữ đèn/i,r.id);
    // Mọi dấu tích đều có thể đi tới trong tầm RELIC_RADIUS từ điểm bắt đầu của vùng.
    const arrived=walkRoute(r.zone,ZONES[r.zone].spawn,{x:r.x,y:r.y});
    const near=nearbyRelics(r.zone,arrived,RELIC_RADIUS);
    assert.ok(near.some(item=>item.relic.id===r.id),`Không thể lại gần dấu tích ${r.id}`);
  }
  assert.equal(nearestRelic('duong-len',{x:428,y:4556})?.id,'coc-day-cong');
  assert.equal(nearestRelic('duong-len',{x:100,y:100}),null);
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

  // Tuyệt đối không đụng tới thien-menh.save!
  assert.equal(bag.get('thien-menh.save'),'{"version":2,"grants":{}}');
  assert.ok(touched.every(([,k])=>k===TL2_STORAGE_KEY));

  // Dữ liệu hỏng vẫn an toàn
  assert.equal(decodeRelicState('{bad').size,0);
  assert.equal(decodeRelicState('{"seen":["bia-mat-tay","rac",123]}').size,1);
  assert.match(encodeRelicState(seen),/"version":1/);
});

test('tham số thử TL2 ?gio, ?mua, ?thoitiet, ?den, ?vung', () => {
  const now=new Date(2026,0,1,10,0,0);
  const p=parseJourneyParams('?gio=22&mua=1&den=50&vung=huyen-do-dan&nhe=1&tinh=1',now);
  assert.equal(p.hour,22);
  assert.equal(p.weather,'rain');
  assert.equal(p.denOverride,50);
  assert.equal(p.startZone,'huyen-do-dan');
  assert.equal(p.light,true);
  assert.equal(p.reduced,true);

  const def=parseJourneyParams('?vung=sai&thoitiet=bao',now);
  assert.equal(def.hour,10);
  assert.equal(def.weather,'clear');
  assert.equal(def.startZone,'duong-len');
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
