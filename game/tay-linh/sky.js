// Bầu trời theo giờ thật. Bảng màu theo ART_DIRECTION.md: bình minh và hoàng hôn hắt vàng ấm qua sương,
// ban ngày thiên về ngọc sáng, ban đêm lam bạc. Các pha trùng với ui/world/climate.js (localPhase).
export const PHASE_LABELS={dawn:'Bình minh',day:'Ban ngày',dusk:'Hoàng hôn',night:'Đêm trăng'};

export function phaseOf(hour) {
  return hour<5||hour>=19?'night':hour<8?'dawn':hour<17?'day':'dusk';
}
export function normalizeHour(hour,fallback=12) {
  const h=Number.isFinite(hour)?hour:fallback;
  return ((h%24)+24)%24;
}

const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const toHex=rgb=>'#'+rgb.map(v=>Math.round(Math.min(255,Math.max(0,v))).toString(16).padStart(2,'0')).join('');
export function mixColor(a,b,t) {
  const x=hex(a),y=hex(b);
  return toHex(x.map((v,i)=>v+(y[i]-v)*t));
}
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);

const NIGHT={
  sky:['#0b1217','#102030','#1b3448','#29495e'],far:'#1c3144',mid:'#122431',near:'#0a161d',cloud:'#5f7f93',
  wash:'#0a1830',washAlpha:.30,tint:'#0a1a36',tintAlpha:.55,bright:.64,lampStrength:1,starAlpha:.95,mistCore:'#04090d',mistEdge:'#1b3744',glow:'#9fc4e0'
};
const KEYS=[
  [0,NIGHT],
  [4.5,{sky:['#0e1a26','#172b3d','#2c4658','#48646e'],far:'#2a4256',mid:'#1a3040',near:'#0e1d26',cloud:'#7a95a4',
    wash:'#10223a',washAlpha:.26,tint:'#10223c',tintAlpha:.48,bright:.72,lampStrength:.85,starAlpha:.55,mistCore:'#060d12',mistEdge:'#27424f',glow:'#b3cfe0'}],
  [5.5,{sky:['#18293b','#3f5869','#9e8a75','#e8bc84'],far:'#6e7f8c',mid:'#46606c',near:'#243c46',cloud:'#f2c9a0',
    wash:'#ffc688',washAlpha:.12,tint:'#ffc58a',tintAlpha:.22,bright:.95,lampStrength:.45,starAlpha:.12,mistCore:'#0c161b',mistEdge:'#4d6068',glow:'#ffd9a0'}],
  [7.5,{sky:['#2a4f63','#5b8a93','#b0c4ae','#f1dcae'],far:'#86a3a8',mid:'#587d82',near:'#2e5256',cloud:'#f6ead0',
    wash:'#ffe0a8',washAlpha:.08,tint:'#ffe3b0',tintAlpha:.14,bright:1.05,lampStrength:.25,starAlpha:0,mistCore:'#10201f',mistEdge:'#5e7a78',glow:'#fff0c3'}],
  [12,{sky:['#1c4857','#427c85','#82b5ae','#c9e1d6'],far:'#7ca5a5',mid:'#4d7f7d',near:'#2a5251',cloud:'#f1f7f1',
    wash:'#f2fffa',washAlpha:.05,tint:'#e6fff4',tintAlpha:.12,bright:1.12,lampStrength:.14,starAlpha:0,mistCore:'#0f2220',mistEdge:'#5a7c78',glow:'#fff6d2'}],
  [16.5,{sky:['#245263','#4f878b','#a5bf9f','#e8d6a0'],far:'#84a39a',mid:'#547a74',near:'#2d504b',cloud:'#f8efd6',
    wash:'#fff0c3',washAlpha:.08,tint:'#ffe9b8',tintAlpha:.15,bright:1.06,lampStrength:.3,starAlpha:0,mistCore:'#10201e',mistEdge:'#667f78',glow:'#ffe6a8'}],
  [18,{sky:['#162236','#49485e','#a66f56','#e2a568'],far:'#7a6670',mid:'#4d4a58',near:'#252b38',cloud:'#f0b383',
    wash:'#cf8355',washAlpha:.18,tint:'#e59a62',tintAlpha:.30,bright:.88,lampStrength:.82,starAlpha:.15,mistCore:'#0c1218',mistEdge:'#5b5760',glow:'#ffc77a'}],
  [19.5,{sky:['#10192b','#2a3550','#5b4a5a','#9a6d58'],far:'#46465c',mid:'#2c3446',near:'#161f2b',cloud:'#a98a8e',
    wash:'#3a3050',washAlpha:.30,tint:'#2a2d55',tintAlpha:.42,bright:.75,lampStrength:.95,starAlpha:.5,mistCore:'#070d14',mistEdge:'#363e55',glow:'#e0a070'}],
  [22,NIGHT],
  [24,NIGHT]
];

function blend(a,b,t) {
  const out={};
  for(const key of Object.keys(a)){
    const x=a[key],y=b[key];
    if(Array.isArray(x))out[key]=x.map((c,i)=>mixColor(c,y[i],t));
    else if(typeof x==='string')out[key]=mixColor(x,y,t);
    else out[key]=lerp(x,y,t);
  }
  return out;
}

// Vị trí mặt trời hoặc trăng: u 0..1 ngang, v 0..1 dọc (0 là đỉnh trời).
export function celestialAt(hour) {
  const sun=hour>=5.5&&hour<18.5;
  if(sun){
    const t=(hour-5.5)/13;
    return {kind:'sun',u:.16+.68*t,v:.82-.64*Math.sin(Math.PI*t),alpha:Math.min(1,Math.sin(Math.PI*t)*4)};
  }
  const night=(hour>=18.5?hour-18.5:hour+5.5)/11;
  return {kind:'moon',u:.82-.62*night,v:.80-.60*Math.sin(Math.PI*night),alpha:Math.min(1,Math.sin(Math.PI*night)*4)};
}

export function skyPaletteAt(rawHour) {
  const hour=normalizeHour(rawHour,12);
  let i=0;
  while(i<KEYS.length-2&&hour>=KEYS[i+1][0])i++;
  const [h0,a]=KEYS[i],[h1,b]=KEYS[i+1];
  const palette=blend(a,b,ease((hour-h0)/(h1-h0)));
  const phaseId=phaseOf(hour);
  return {...palette,hour,phaseId,phaseLabel:PHASE_LABELS[phaseId],celestial:celestialAt(hour)};
}
