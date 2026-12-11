import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {countCompletedRealLifeTasks,readCompletedCountFromStorage,SAVE_KEY} from '../game/tay-linh/save-reader.js';
import {generateMountainLights,visibleLightCount,lightAt,LIGHT_CAP} from '../game/tay-linh/lights.js';
import {skyPaletteAt,celestialAt,mixColor,phaseOf,normalizeHour} from '../game/tay-linh/sky.js';
import {mistStateAt,mistDensityAt,mistLevelLabel} from '../game/tay-linh/mist-model.js';
import {LANDMARKS,MAX_STORY_WORDS,wordCount} from '../game/tay-linh/landmarks.js';
import {parseLabParams,parseHour,parseDen} from '../game/tay-linh/params.js';
import {introCamera,INTRO_SECONDS,CAPTIONS} from '../game/tay-linh/camera.js';
import {TRAIL,WORLD,trailXAtY} from '../game/tay-linh/geometry.js';

const grant=(type,extra={})=>({type,day:'2026-01-01',xp:1,stone:0,spirit:0,...extra});

test('bản lưu trống hoặc thiếu khoản ghi nhận cho tổng bằng 0', () => {
  for(const raw of [null,undefined,'','{}']){
    const r=countCompletedRealLifeTasks(raw);
    assert.equal(r.count,0);
    assert.equal(r.status,'empty');
  }
});

test('bản lưu v2 chỉ đếm mục tiêu và mốc, bỏ chiến đấu, tập trung, kỳ ngộ', () => {
  const grants={
    'a:2026-01-01':grant('task'),'a:2026-01-02':grant('task'),'b:all':grant('task'),
    'milestone:c:5':grant('milestone',{milestone:5}),
    'battle:0':grant('battle'),'grove:wolf':grant('grove'),'grove-haul:1':grant('grove-haul'),
    'encounter:x':grant('encounter'),'destiny-haul:y':grant('destiny-haul'),'focus:f1':grant('focus'),
    'lạ:z':grant('khong-biet')
  };
  const raw=JSON.stringify({version:2,profile:{name:'A',avatar:'Thanh Vân'},tasks:[],grants});
  assert.deepEqual(countCompletedRealLifeTasks(raw),{count:4,status:'ok'});
});

test('bản lưu cũ v1 vẫn đếm đúng các mục tiêu', () => {
  const raw=JSON.stringify({version:1,profile:{name:'A',avatar:'Mặc Vũ'},grants:{
    't1:2025-12-01':grant('task'),'t2:2025-12-02':grant('task'),'battle:0':grant('battle'),'focus:a':grant('focus')
  },tasks:[],spent:0});
  assert.deepEqual(countCompletedRealLifeTasks(raw),{count:2,status:'ok'});
});

test('bản lưu hỏng không gây lỗi và cho tổng bằng 0', () => {
  const broken=['{bad json','[]','null','123','"chuỗi"','{"grants":null}','{"grants":[]}','{"grants":"x"}'];
  for(const raw of broken){
    let r;
    assert.doesNotThrow(()=>{r=countCompletedRealLifeTasks(raw);},raw);
    assert.equal(r.count,0,raw);
  }
  assert.equal(countCompletedRealLifeTasks('{"grants":{"a":null,"b":{"type":"task"},"c":7,"d":[1]}}').count,1);
  assert.equal(countCompletedRealLifeTasks(42).status,'corrupt');
});

test('đọc từ storage chỉ gọi getItem và không rò dữ liệu riêng tư', () => {
  const calls=[];
  const secret='Việc rất riêng tư';
  const store={
    getItem:key=>{calls.push(['get',key]);return JSON.stringify({version:2,tasks:[{id:'a',title:secret,notes:secret}],
      diary:{'2026-01-01':secret},log:[{message:secret}],grants:{'a:all':grant('task',{title:secret})}});},
    setItem:()=>calls.push(['set']),removeItem:()=>calls.push(['remove']),clear:()=>calls.push(['clear']),key:()=>calls.push(['key']),length:1
  };
  const r=readCompletedCountFromStorage(store);
  assert.deepEqual(calls,[['get',SAVE_KEY]]);
  assert.deepEqual(Object.keys(r).sort(),['count','status']);
  assert.ok(!JSON.stringify(r).includes(secret));
  assert.equal(r.count,1);
  assert.deepEqual(readCompletedCountFromStorage({getItem(){throw Error('chặn');}}),{count:0,status:'unavailable'});
});

test('số đốm sáng giảm dần theo căn bậc hai và có trần', () => {
  assert.equal(visibleLightCount(0),0);
  assert.equal(visibleLightCount(5),5);
  assert.equal(visibleLightCount(12),12);
  assert.equal(visibleLightCount(50),35);
  assert.equal(visibleLightCount(500),96);
  assert.equal(visibleLightCount(1e9),LIGHT_CAP);
  assert.equal(visibleLightCount(-3),0);
  assert.equal(visibleLightCount(NaN),0);
  assert.equal(visibleLightCount(5.9),5);
  let last=0;
  for(const n of [1,5,12,13,20,50,100,500,2000]){
    const c=visibleLightCount(n);
    assert.ok(c>=last);last=c;
  }
  assert.ok(visibleLightCount(500)/500<visibleLightCount(50)/50);
});

test('vị trí đốm sáng ổn định theo chỉ số và theo tổng số', () => {
  assert.deepEqual(generateMountainLights(50),generateMountainLights(50));
  assert.deepEqual(generateMountainLights(500).slice(0,35),generateMountainLights(50));
  assert.deepEqual(generateMountainLights(50).slice(0,5),generateMountainLights(5));
  assert.equal(generateMountainLights(0).length,0);
  for(const l of generateMountainLights(500)){
    assert.ok(l.x>=.03&&l.x<=.97,'x trong khung');
    assert.ok(l.y>=.2&&l.y<=.95,'y trên sườn núi, tránh vùng đỉnh đền: '+l.y);
    assert.ok([0,1,2].includes(l.tier));
    assert.ok(l.size>=1.4&&l.size<=3.2);
    assert.match(l.color,/^#[0-9a-f]{6}$/);
  }
  assert.deepEqual(lightAt(7),lightAt(7));
  const distinct=new Set(generateMountainLights(500).map(l=>l.x.toFixed(4)+l.y.toFixed(4)));
  assert.equal(distinct.size,96);
});

const lum=hexColor=>{const [r,g,b]=[1,3,5].map(i=>parseInt(hexColor.slice(i,i+2),16));return {r,g,b,y:.2126*r+.7152*g+.0722*b};};

test('bảng màu bầu trời đúng pha và đúng ART_DIRECTION tại 5, 12, 18, 22 giờ', () => {
  const [dawn,day,dusk,night]=[5,12,18,22].map(skyPaletteAt);
  assert.deepEqual([dawn,day,dusk,night].map(p=>p.phaseId),['dawn','day','dusk','night']);
  assert.deepEqual([dawn,day,dusk,night].map(p=>p.phaseLabel),['Bình minh','Ban ngày','Hoàng hôn','Đêm trăng']);
  for(const p of [dawn,dusk]){
    const h=lum(p.sky[3]);
    assert.ok(h.r>h.b,'chân trời hắt vàng ấm: '+p.phaseId);
  }
  const dayHorizon=lum(day.sky[2]);
  assert.ok(dayHorizon.g>dayHorizon.r,'ban ngày thiên ngọc');
  assert.ok(lum(day.sky[3]).y>lum(night.sky[3]).y*2,'ngày sáng hơn đêm');
  assert.equal(night.lampStrength,1);
  assert.ok(night.starAlpha>.5);
  assert.equal(day.starAlpha,0);
  assert.ok(dusk.lampStrength>day.lampStrength);
  assert.equal(night.celestial.kind,'moon');
  assert.equal(day.celestial.kind,'sun');
  assert.equal(night.sky[0],'#0b1217');
});

test('bảng màu nội suy mượt, vòng qua nửa đêm và chịu giờ sai', () => {
  const a=skyPaletteAt(23.5),b=skyPaletteAt(.5);
  assert.equal(a.phaseId,'night');assert.equal(b.phaseId,'night');
  assert.equal(skyPaletteAt(0).sky[0],skyPaletteAt(24).sky[0]);
  const dist=(p,q)=>p.sky.reduce((s,c,i)=>s+Math.abs(lum(c).y-lum(q.sky[i]).y),0);
  for(let h=0;h<24;h+=.25)assert.ok(dist(skyPaletteAt(h),skyPaletteAt(h+.25))<100,'bước nhảy giờ '+h);
  assert.equal(skyPaletteAt(36).hour,12);
  assert.ok(Number.isFinite(skyPaletteAt(NaN).hour));
  assert.equal(phaseOf(4.9),'night');assert.equal(phaseOf(5),'dawn');assert.equal(phaseOf(8),'day');assert.equal(phaseOf(17),'dusk');assert.equal(phaseOf(19),'night');
  assert.equal(normalizeHour(-1),23);
  assert.equal(mixColor('#000000','#ffffff',.5),'#808080');
  for(let h=0;h<24;h+=.5){
    const c=celestialAt(h);
    assert.ok(c.u>=0&&c.u<=1&&c.v>=0&&c.v<=1&&c.alpha>=0&&c.alpha<=1);
  }
});

test('sáu điểm theo thứ tự từ chân núi lên đỉnh, mỗi đoạn kể không quá 60 chữ', () => {
  assert.equal(LANDMARKS.length,6);
  assert.equal(new Set(LANDMARKS.map(l=>l.id)).size,6);
  for(let i=1;i<LANDMARKS.length;i++)assert.ok(LANDMARKS[i].y<LANDMARKS[i-1].y,'y giảm dần');
  assert.equal(LANDMARKS[0].name,'Thôn Khởi Nguyên');
  assert.ok(LANDMARKS.some(l=>l.name==='Suối Thanh Trúc'));
  assert.ok(LANDMARKS.some(l=>l.name.includes('Thạch Vệ')));
  assert.ok(LANDMARKS.some(l=>l.name.includes('Cổng')));
  for(const l of LANDMARKS){
    assert.ok(l.name&&l.elevation&&l.story.trim());
    const n=wordCount(l.story);
    assert.ok(n>=30&&n<=MAX_STORY_WORDS,l.name+': '+n+' chữ');
    assert.ok(l.x>0&&l.x<1&&l.y>0&&l.y<1);
    assert.ok(l.art.src.startsWith('/assets/'));
    // Đoạn kể không nói với người chơi và không gán sức mạnh cho ánh sáng.
    assert.doesNotMatch(l.story,/\b(ngươi|bạn|hãy)\b/i);
    assert.doesNotMatch(l.story,/ánh sáng|đốm sáng|xua|tan sương/i);
  }
  assert.equal(wordCount('một hai  ba\nbốn —'),4);
});

test('lối mòn đi qua đúng các điểm và đơn điệu theo độ cao', () => {
  for(let i=1;i<TRAIL.length;i++)assert.ok(TRAIL[i][1]<TRAIL[i-1][1]);
  for(const l of LANDMARKS)assert.ok(Math.abs(trailXAtY(l.y)-l.x)<.06,l.name+' nằm gần lối mòn');
  assert.ok(WORLD.height>WORLD.width);
});

test('Hắc Vụ xuống thấp về đêm, đọng ở chỗ trũng lúc gần sáng và co về đỉnh quanh trưa', () => {
  assert.ok(mistStateAt(22).descentY>mistStateAt(12).descentY);
  assert.ok(mistStateAt(1).descentY>mistStateAt(13).descentY);
  assert.ok(mistStateAt(5).lowPoolDensity>mistStateAt(12).lowPoolDensity);
  assert.ok(mistStateAt(6).lowPoolDensity>mistStateAt(18).lowPoolDensity);
  assert.ok(mistStateAt(18.5).flowSpeed>mistStateAt(12).flowSpeed,'chiều cuộn nhanh hơn trưa');
  assert.ok(mistStateAt(12).summitDensity>mistStateAt(22).summitDensity,'trưa co lại, đặc quanh đỉnh');
  for(let h=0;h<24;h+=.25){
    const s=mistStateAt(h);
    assert.ok(s.descentY>.25&&s.descentY<.95&&s.behaviorNote.length>10);
    assert.ok(Math.abs(mistStateAt(h+.25).descentY-s.descentY)<.06,'liên tục '+h);
  }
  const noon=mistStateAt(12),night=mistStateAt(22),dawn=mistStateAt(5.5);
  const village=LANDMARKS[0].y,stream=LANDMARKS[1].y,old=LANDMARKS[2].y,gate=LANDMARKS.at(-1).y;
  assert.ok(mistDensityAt(noon,old)<.08,'trưa Lối Nước Cũ không có sương');
  assert.ok(mistDensityAt(night,village)>mistDensityAt(noon,village));
  assert.ok(mistDensityAt(night,village)<.3,'thôn chỉ ở mép loãng');
  assert.ok(mistDensityAt(dawn,stream)>mistDensityAt(noon,stream)+.3,'gần sáng đọng ở suối');
  assert.ok(mistDensityAt(noon,gate)>.5,'đỉnh luôn đặc');
  assert.equal(mistLevelLabel(0),'Hắc Vụ chưa tới đây');
  assert.equal(mistLevelLabel(.9),'Hắc Vụ đặc ở đây');
});

test('tham số thử ?gio và ?den', () => {
  const now=new Date(2026,0,1,9,30,0);
  assert.equal(parseLabParams('?gio=5',now).hour,5);
  assert.equal(parseLabParams('?gio=22',now).hour,22);
  assert.equal(parseLabParams('?gio=13.5',now).hour,13.5);
  assert.equal(parseLabParams('?gio=0',now).hour,0);
  assert.equal(parseLabParams('?gio=0',now).hourOverride,0);
  for(const bad of ['?gio=99','?gio=-1','?gio=24','?gio=abc','?gio=','']){
    const p=parseLabParams(bad,now);
    assert.equal(p.hourOverride,null,bad);
    assert.equal(p.hour,9.5,bad);
  }
  assert.equal(parseLabParams('?den=0').denOverride,0);
  assert.equal(parseLabParams('?den=500').denOverride,500);
  assert.equal(parseLabParams('?den=5&gio=18',now).denOverride,5);
  for(const bad of ['?den=-5','?den=2.5','?den=abc','?den=','?den=1e3','?den=999999999','']){
    assert.equal(parseLabParams(bad).denOverride,null,bad);
  }
  assert.equal(parseHour(null),null);assert.equal(parseDen(undefined),null);
  assert.equal(parseLabParams('?nhe=1&tinh=1').light,true);
  assert.equal(parseLabParams('?nhe=1&tinh=1').reduced,true);
  assert.equal(parseLabParams('').light,false);
});

test('máy quay mở đầu dài 24 giây, đi liền mạch từ ngọn đèn lên đỉnh', () => {
  assert.ok(INTRO_SECONDS>=20&&INTRO_SECONDS<=30);
  const start=introCamera(0),end=introCamera(INTRO_SECONDS);
  assert.ok(start.y>.88&&start.zoom>1.5);
  assert.ok(end.y<.2&&end.zoom===1&&end.done);
  assert.equal(introCamera(-5).t,0);assert.equal(introCamera(999).t,INTRO_SECONDS);assert.equal(introCamera(NaN).t,0);
  let prev=introCamera(0);
  for(let t=.05;t<=INTRO_SECONDS;t+=.05){
    const c=introCamera(t);
    assert.ok(c.y<=prev.y+1e-9,'máy quay chỉ đi lên '+t);
    assert.ok(c.zoom<=prev.zoom+1e-9,'chỉ lùi ra '+t);
    assert.ok(Math.abs(c.y-prev.y)<.01&&Math.abs(c.zoom-prev.zoom)<.01,'không nhảy '+t);
    prev=c;
  }
  assert.equal(introCamera(2).captionIndex,0);assert.equal(introCamera(8).captionIndex,1);
  assert.equal(introCamera(15).captionIndex,2);assert.equal(introCamera(22).captionIndex,3);
  assert.ok(CAPTIONS.at(-1).title);
  assert.ok(CAPTIONS.every(c=>c.text.length>3));
});

// ---- Kiểm tra mã nguồn: không ghi lưu, không tải ngoài mạng, không chạm vào game chính ----
const sources=()=>{
  const files=[];
  for(const dir of ['game/tay-linh','ui/tay-linh']){
    const path=new URL('../'+dir+'/',import.meta.url);
    if(existsSync(path))for(const f of readdirSync(path))if(/\.(js|css)$/.test(f))files.push([dir+'/'+f,readFileSync(new URL(f,path),'utf8')]);
  }
  files.push(['tay-linh-lab.html',readFileSync(new URL('../tay-linh-lab.html',import.meta.url),'utf8')]);
  return files;
};

test('nguyên mẫu không ghi vào localStorage hay sessionStorage', () => {
  for(const [name,code] of sources()){
    assert.doesNotMatch(code,/\.setItem\s*\(|\.removeItem\s*\(|\.clear\s*\(\s*\)|sessionStorage|indexedDB|document\.cookie|caches\./,name);
    if(!name.endsWith('save-reader.js'))assert.doesNotMatch(code,/localStorage|\.getItem\s*\(/,name);
  }
});

test('nguyên mẫu không tải tài nguyên ngoài mạng và không nhập mã của game chính', () => {
  for(const [name,code] of sources()){
    assert.doesNotMatch(code,/https?:\/\/(?!www\.w3\.org)/,name+' có địa chỉ ngoài mạng');
    assert.doesNotMatch(code,/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|@import/,name);
    assert.doesNotMatch(code,/from\s+['"][^'"]*(storage|engine)\.js['"]/,name);
  }
});

test('trang có liên kết về Thôn Khởi Nguyên và không sửa index.html', () => {
  const html=readFileSync(new URL('../tay-linh-lab.html',import.meta.url),'utf8');
  assert.match(html,/<a[^>]+href="\/?index\.html"[^>]*>[^<]*Về Thôn Khởi Nguyên/);
  assert.match(html,/lang="vi"/);
});
