// Chạy người chơi máy qua ba trạng thái. node lab/nghich-thien/tools/balance.mjs
import {createWorld,step,drain} from '../game/world.js';
import {createBot} from '../game/bot.js';
import {STATES} from '../game/states.js';
export function run(state,options,seed,limit=240){
  const w=createWorld({state,seed}),bot=createBot({...options,seed:seed+3});w.hero.x=0;w.hero.z=480;
  let falls=0,first=null,maxRespect=0,handled=0;
  while(w.t<limit){step(w,bot(w));maxRespect=Math.max(maxRespect,w.heron.respect);
    for(const e of drain(w)){if(e.type==='felled'){falls++;first??=w.t;return {win:false,t:w.t,maxRespect,handled};}if(e.type==='deflect'||e.type==='evade')handled++;if(e.type==='planted')return {win:true,t:w.t,maxRespect,handled};}}
  return {win:false,t:w.t,maxRespect,handled,timeout:true};
}
if(import.meta.url==='file://'+process.argv[1]){
  const kinds={'đọc bóng, mới tập':{eyes:'water',jitter:.08,react:.3},'chỉ nhìn thân':{eyes:'body',react:.24},'đọc bóng, tay thường':{eyes:'water',jitter:.045},'đọc bóng, tay vững':{eyes:'water',jitter:.028},'đọc bóng, tuyệt đỉnh':{eyes:'water',jitter:.012,react:.18},'đọc bóng, chỉ né':{eyes:'water',style:'step'}};
  const only=process.argv[2];
  for(const [name,o] of Object.entries(kinds).filter((_,i)=>only===undefined||i===+only))for(let s=0;s<3;s++){
    const N=+(process.argv[3]??24),r=Array.from({length:N},(_,i)=>run(s,o,100+i*37)),wins=r.filter(x=>x.win),med=a=>a.sort((x,y)=>x-y)[a.length>>1]?.toFixed(0)??'–';
    console.log(name.padEnd(24),STATES[s].name.padEnd(22),'tới đích',String(wins.length).padStart(2)+'/'+N,'| trung vị giây thắng',med(wins.map(x=>x.t)),'| giây trụ',med(r.map(x=>x.t)),'| bậc nhìn',(r.reduce((a,x)=>a+x.maxRespect,0)/N).toFixed(1),'| hết giờ',r.filter(x=>x.timeout).length);
  }
}
