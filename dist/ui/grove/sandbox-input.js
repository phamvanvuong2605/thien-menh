import {direction,metric,vector} from '../../game/grove-map.js';

const axes={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
const directions={w:'up',a:'left',s:'down',d:'right',
  arrowup:'up',arrowleft:'left',arrowdown:'down',arrowright:'right'};
const bits={up:1,left:2,down:4,right:8};
const zero={x:0,y:0,run:false};
export const sandboxDirection=key=>directions[key];
const axis=id=>axes[id];
const hasDirection=keys=>[...keys.values()].some(axis);

export function createSandboxInput(report=()=>{}){
  const keys=new Map(),pointers=new Map();
  let source='none',goal=null,progress=null;
  const state=()=>({source,keys:[...keys.keys()],pointers:[...pointers.values()],goal});
  const notify=(kind,detail)=>report(kind,detail,state());

  function take(next){
    const was=source;
    if(next!=='keyboard'){
      for(const [key,name] of keys)if(name!=='shift')keys.delete(key);
    }
    if(next!=='touch')pointers.clear();
    if(next!=='mouse')goal=progress=null;
    source=next;
    if(was!==next)notify('source-change',{was,next});
  }
  function cancel(reason,details){
    const before=state();
    keys.clear();pointers.clear();goal=progress=null;source='none';
    notify('cancel',{reason,before,...details});
  }
  function read(hero){
    if(source==='mouse'){
      const remaining=metric(hero,goal);
      return remaining>3?{...direction(hero,goal),run:false,remaining}:zero;
    }
    const values=source==='keyboard'?keys.values():source==='touch'?pointers.values():[];
    let x=0,y=0,seen=0;
    for(const name of values){
      const v=axis(name);
      const bit=bits[name];
      if(v&&!(seen&bit)){seen|=bit;x+=v[0];y+=v[1];}
    }
    let run=false;
    for(const name of keys.values())if(name==='shift'){run=true;break;}
    return {...vector(x,y),run};
  }
  return {
    state,read,cancel,get source(){return source;},
    keyDown(id,key,repeated=false){
      const name=sandboxDirection(key)??(key==='shift'?'shift':null);
      if(!name||repeated||keys.has(id))return false;
      if(name!=='shift')take('keyboard');
      keys.set(id,name);
      notify('key-down',{key:id});
      return true;
    },
    keyUp(id){
      if(!keys.delete(id))return;
      if(source==='keyboard'&&!hasDirection(keys))source='none';
      notify('key-up',{key:id});
    },
    press(id,way){
      if(!axis(way))return false;
      take('touch');
      pointers.set(id,way);
      notify('pointer-down',{id,way});
      return true;
    },
    release(id,reason='pointer-up'){
      if(!pointers.delete(id))return;
      if(source==='touch'&&!pointers.size)source='none';
      notify(reason,{id});
    },
    point(destination){
      take('mouse');
      goal={x:destination.x,y:destination.y};
      progress=null;
      notify('mouse-goal',{...goal});
    },
    auto(){
      take('auto');
      notify('auto-start',{});
    },
    manualAction(reason){
      if(source!=='mouse'&&source!=='auto')return;
      take('none');
      notify('action-override',{reason});
    },
    afterStep(hero,dt){
      if(source!=='mouse')return;
      const distance=metric(hero,goal);
      if(distance<=3){
        cancel('arrived');
        return;
      }
      if(hero.motion&&hero.motion.kind!=='locomotion'&&hero.motion.kind!=='stop')return;
      if(!progress||distance<progress.distance-.70){
        progress={distance,held:0};
        return;
      }
      progress.held+=dt;
      if(progress.held>=.23)cancel('blocked-goal');
    }
  };
}
