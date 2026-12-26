export const phases={
  dawn:{label:'Bình minh',icon:'dawn',ambient:'#ffc688',mix:.10,light:'#fff0c3',shadow:.32,length:1.55,lamps:.23},
  day:{label:'Ban ngày',icon:'sun',ambient:'#f2fffa',mix:.025,light:'#fff3c6',shadow:.30,length:.80,lamps:.06},
  dusk:{label:'Hoàng hôn',icon:'dusk',ambient:'#cf8355',mix:.18,light:'#ffcb81',shadow:.39,length:1.90,lamps:.78},
  night:{label:'Đêm trăng',icon:'moon',ambient:'#142e46',mix:.18,light:'#c7e9ff',shadow:.22,length:1.14,lamps:1}
};
export const skies={
  clear:{label:'Trời quang',cover:0,wind:.33,rain:0,mist:.05},
  cloudy:{label:'Nhiều mây',cover:.49,wind:.74,rain:0,mist:.16},
  drizzle:{label:'Mưa nhẹ',cover:.57,wind:.68,rain:.34,mist:.28},
  rain:{label:'Mưa lớn',cover:.83,wind:1.42,rain:1,mist:.44},
  fog:{label:'Sương mù',cover:.72,wind:.16,rain:0,mist:1}
};
export function localPhase(date=new Date()) {
  const h=date.getHours();
  return h<5||h>=19?'night':h<8?'dawn':h<17?'day':'dusk';
}
export function climate(prefs={},date=new Date()) {
  const phase=Object.hasOwn(phases,prefs.time)?prefs.time:localPhase(date);
  const weather=prefs.weatherFx==='off'||!Object.hasOwn(skies,prefs.weather)?'clear':prefs.weather;
  return {phase,weather};
}
