// Bầu trời theo giờ thật. Bảng màu theo ART_DIRECTION.md:
// bình minh và hoàng hôn hắt vàng ấm qua sương (không nâu bùn), ban ngày ngọc sáng, ban đêm lam bạc.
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
  sky:['#0b1217','#102132','#1c384f','#315870'],far:'#223f56',mid:'#162e40',near:'#0d1e29',cloud:'#82a7bf',
  wash:'#0d203a',washAlpha:.10,tint:'#102848',tintAlpha:.30,bright:.88,lampStrength:1,starAlpha:.95,
  mistCore:'#050c12',mistEdge:'#214756',glow:'#b2d8f0',warmRim:'#7da7c4',warmRimAlpha:.08
};
const KEYS=[
  [0,NIGHT],
  [4.2,{sky:['#0e1b28','#1a3248','#36556b','#65818a'],far:'#365469',mid:'#243f50',near:'#152834',cloud:'#9ab3bf',
    wash:'#142942',washAlpha:.09,tint:'#16304e',tintAlpha:.24,bright:.94,lampStrength:.85,starAlpha:.55,
    mistCore:'#071118',mistEdge:'#2d505c',glow:'#c7e0ef',warmRim:'#a8c2cf',warmRimAlpha:.10}],
  [5.5,{sky:['#1a2b42','#4d6478','#d69e6e','#ffd68a'],far:'#848d94',mid:'#5b6e76',near:'#2d444d',cloud:'#ffe4b5',
    wash:'#ffbe6b',washAlpha:.13,tint:'#ffbd6a',tintAlpha:.20,bright:1.10,lampStrength:.50,starAlpha:.14,
    mistCore:'#0c161e',mistEdge:'#617578',glow:'#ffe2a2',warmRim:'#ffc870',warmRimAlpha:.42}],
  [7.5,{sky:['#225268','#549199','#a9ccb8','#f5e6bb'],far:'#7aa4aa',mid:'#4f8085',near:'#2d565b',cloud:'#faf3e0',
    wash:'#ffe6b5',washAlpha:.05,tint:'#ffebc4',tintAlpha:.07,bright:1.14,lampStrength:.22,starAlpha:0,
    mistCore:'#0d2022',mistEdge:'#5a8482',glow:'#fff4cc',warmRim:'#ffeaad',warmRimAlpha:.16}],
  [12,{sky:['#165466','#3a8e98','#82c9be','#d9f3e7'],far:'#6daaa8',mid:'#458482',near:'#275957',cloud:'#f5fdf8',
    wash:'#dcfff4',washAlpha:.05,tint:'#baf5e5',tintAlpha:.11,bright:1.20,lampStrength:.15,starAlpha:0,
    mistCore:'#0d2222',mistEdge:'#52827f',glow:'#fff9de',warmRim:'#d8fff2',warmRimAlpha:.14}],
  [16.5,{sky:['#205368','#4a898f','#abc7a2','#f0dfa4'],far:'#7ea49a',mid:'#4f7c76',near:'#2c534e',cloud:'#faf1d7',
    wash:'#ffefc0',washAlpha:.06,tint:'#ffedb5',tintAlpha:.10,bright:1.12,lampStrength:.36,starAlpha:0,
    mistCore:'#0e201f',mistEdge:'#5e817b',glow:'#ffe9ab',warmRim:'#ffe39e',warmRimAlpha:.20}],
  [18,{sky:['#162038','#484c68','#d68a49','#ffbe5c'],far:'#8a6f6b',mid:'#544e5a',near:'#242e3c',cloud:'#ffcf82',
    wash:'#f59a42',washAlpha:.16,tint:'#ff9e44',tintAlpha:.22,bright:1.05,lampStrength:.86,starAlpha:.16,
    mistCore:'#0a1019',mistEdge:'#5d6065',glow:'#ffd174',warmRim:'#ffad4d',warmRimAlpha:.52}],
  [19.5,{sky:['#0f1b2e','#263854','#5e5363','#a87958'],far:'#454e66',mid:'#29384d',near:'#162332',cloud:'#b89896',
    wash:'#2e2e4c',washAlpha:.12,tint:'#222c50',tintAlpha:.24,bright:.92,lampStrength:.95,starAlpha:.52,
    mistCore:'#060e16',mistEdge:'#33485c',glow:'#ebb07a',warmRim:'#d49a6a',warmRimAlpha:.14}],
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

export function celestialAt(hour) {
  const sun=hour>=5.5&&hour<18.5;
  if(sun){
    const t=(hour-5.5)/13;
    return {kind:'sun',u:.18+.64*t,v:.72-.52*Math.sin(Math.PI*t),alpha:Math.min(1,Math.sin(Math.PI*t)*4)};
  }
  const night=(hour>=18.5?hour-18.5:hour+5.5)/11;
  return {kind:'moon',u:.76-.54*night,v:.68-.48*Math.sin(Math.PI*night),alpha:Math.min(1,Math.sin(Math.PI*night)*4)};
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
