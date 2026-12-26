// Fictional material law; deterministic research fixture, no connection to S4e.
const Fold=Object.freeze({F:'F',E:'E',D:'D'});
const baseGrains={a:true,b:false};
const scene=(patterns,cursor,dew,newGrain)=>({patterns,cursor,dew,newGrain});
const fixtures={
  relocated:scene(['D','E','F','D'],1,0,true),
  relocatedTwin:scene(['D','E','F','D'],1,0,false),
  bothWays:scene(['D','E','F','D'],1,1,true),
  bothWaysTwin:scene(['D','E','F','D'],1,1,false),
  skippedClean:scene(['D','E','D','F'],1,0,true),
  freshNoLesson:scene(['E','F','D'],1,0,true),
  freshNoLessonTwin:scene(['E','F','D'],1,0,false),
  freshWithWater:scene(['E','F','D'],1,1,true),
  allUsed:scene(['D','E','E','D'],1,0,true),
  resetWet:scene(['D','E','E','D'],2,1,false),
  resetWetTwin:scene(['D','E','E','D'],2,1,true),
  resetDry:scene(['E','D','D','D'],1,1,true),
  dryNoDew:scene(['E','D','D','D'],1,0,true)
};
const typeSet={
 take:['grain'],next:[],prev:[],put:[],lift:[],aside:[],return:[],edge:[],shake:[],dew:[],
 invite:['method'],leaveWatch:[],offer:['method'],shareObserved:['method'],standAside:[],leave:[],returnToStall:[],lamStep:[],clothDelivery:[],
 joinJoint:[],declineJoint:[],tryJoint:[],shareJoint:['method']
};
const methods=['fold','renew'];
const folds=(states,lot)=>states.map((kind,i)=>({id:lot+'-n'+i,kind,grain:null}));
export function createLab(fixture='relocated'){
  if(!Object.hasOwn(fixtures,fixture))throw Error('unknown research fixture');
  return {
    rev:0,fixture,scene:'trial',visitor:true,
    cloth:folds(['E','F','D'],'first'),cursor:0,cue:null,dew:2,
    placeOf:{a:'tray',b:'tray'},secret:{...baseGrains},holding:null,
    watch:null,publicWatch:methods.map(method=>({method,natural:null})),knowledge:[],phase:null,find:null,pendingObservation:null,last:null
  };
}
// Optional first look for a renderer. Same physics as the counter. This is
// an ordinary demonstration by Lâm, NOT a witness session with the player.
export function createPrelude(fixture='relocated'){
  const s=createLab(fixture);
  s.scene='prelude';s.phase='show-place';
  s.cloth[0].kind=Fold.F;
  s.holding='a';s.placeOf.a='held';
  return s;
}
export function createJoint(fixture='bothWays'){
  const s=createPrelude(fixture);
  s.joint=true;
  return s;
}
function pos(s){return s.cloth[s.cursor]}
function no(s,reason){return {state:s,changed:false,reason}}
function result(s,type,fields={}){return {type,...fields}}
function dry(f){return f.kind===Fold.D}
function blank(f){return f.kind===Fold.F}
const gesture=(s,action)=>{
  const f=pos(s),g=s.holding;
  switch(action.type){
    case 'take':
      if(g||!Object.hasOwn(s.placeOf,action.grain)||!['tray','apart'].includes(s.placeOf[action.grain]))break;
      s.holding=action.grain;s.placeOf[s.holding]='held';return result(s,'pick',{grain:s.holding});
    case 'seen-tray':
      if(s.scene!=='counter'||s.find!=='new-mark'||g!=='new')break;
      s.placeOf[g]='seen-tray';s.holding=null;
      return result(s,'set-by-fresh-mark',{grain:g});
    case 'tested-bare':
      if(s.scene!=='counter'||s.find!=='no-mark-on-fresh'||g!=='new')break;
      s.placeOf[g]='tested-bare';s.holding=null;
      return result(s,'set-by-bare-test',{grain:g});
    case 'return':
    case 'aside':
      if(!g)break;
      s.placeOf[g]=action.type==='aside'?'apart':'tray';s.holding=null;
      return result(s,action.type==='aside'?'isolate':'tray',{grain:g});
    case 'put':{
      if(!g||f.grain)break;
      const before=f.kind;
      // Only F can draw while it has no existing trace. On E and D this
      // expression does not inspect the hidden characteristic at all.
      if(blank(f)&&s.secret[g]===true)f.kind=Fold.E;
      f.grain=g;s.placeOf[g]=f.id;s.holding=null;
      return result(s,'place',{grain:g,fold:f.id,before,after:f.kind});
    }
    case 'lift':
      if(g||!f.grain)break;
      s.holding=f.grain;s.placeOf[s.holding]='held';f.grain=null;
      return result(s,'lift',{grain:s.holding,fold:f.id,after:f.kind});
    case 'edge':
      if(f.grain||s.cue===f.id)break;
      s.cue=f.id;return result(s,'fold-edge',{fold:f.id});
    case 'next':
    case 'prev':{
      const n=s.cursor+(action.type==='next'?1:-1);
      if(n<0||n>=s.cloth.length)break;
      s.cursor=n;return result(s,'slide',{fold:pos(s).id});
    }
    case 'shake':{
      if(f.grain||dry(f))break;
      const before=f.kind;f.kind=Fold.D;return result(s,'shake-dry',{fold:f.id,before});
    }
    case 'dew':
      if(f.grain||!dry(f)||s.dew<=0)break;
      s.dew--;f.kind=Fold.F;return result(s,'catch-dew',{fold:f.id});
  }
  return null;
};
const newWatcher=(s,method)=>({method,origin:pos(s).kind===Fold.E?pos(s).id:null,
  anchor:null,correctEdge:false,wet:false,proof:null,ready:false,natural:null});
const watchList=s=>s.watch?.method==='any'?s.watch.parts:s.watch?[s.watch]:[];
const offerable=(s,w)=>w.ready&&(w.method!=='fold'||s.cue===w.anchor);
function witness(s,e,prior){if(e){
  for(const w of watchList(s))witnessPass(s,w,e);
  // At the open counter Lâm can see the visitor's public gestures. Observing
  // alters neither his knowledge nor the cloth; only a valid explicit share can.
  for(const w of s.publicWatch??[])witnessNatural(s,w,e,prior);
}}
const shares=s=>(s.publicWatch??[]).filter(w=>shareable(s,w));
function witnessNatural(s,w,e,prior){
  const f=pos(s),same=w.natural?.fold===f.id;
  if(e.type==='slide'){
    w.natural=w.method==='fold'&&s.cursor===prior.cursor+1&&pos(prior).kind===Fold.E&&f.kind===Fold.F
      ?{fold:f.id,from:pos(prior).id,step:'fresh'}:null;
    return;
  }
  if(w.method==='renew'&&e.type==='shake-dry'&&e.before===Fold.E){
    w.natural={fold:f.id,step:'dry'};return;
  }
  if(!same){w.natural=null;return;}
  const n=w.natural;
  if(n.step==='dry'&&e.type==='catch-dew'){n.step='fresh';return;}
  if(n.step==='fresh'&&e.type==='place'&&e.before===Fold.F){
    n.step='placed';n.grain=e.grain;n.after=e.after;return;
  }
  if(n.step==='placed'&&e.type==='lift'&&e.grain===n.grain&&e.after===n.after){
    n.step='ready';return;
  }
  if(n.step==='fresh'&&['pick','tray','isolate','fold-edge'].includes(e.type))return;
  if(n.step==='ready'&&['tray','isolate','fold-edge'].includes(e.type))return;
  w.natural=null;
}
function shareable(s,w){
  const n=w.natural,f=pos(s);
  return Boolean((s.scene==='trial'||s.scene==='joint'&&s.phase==='joint-result')&&s.visitor&&n?.step==='ready'&&n.fold===f.id&&
    !f.grain&&n.after===f.kind&&!s.knowledge.includes(w.method)&&
    (w.method!=='fold'||(s.cloth[s.cursor-1]?.id===n.from&&s.cloth[s.cursor-1]?.kind===Fold.E)));
}
function witnessPass(s,w,e){
  if(w.ready)return;
  // The observation can start on a different fold. Only arrival at an
  // actually marked wet fold supplies a new origin, before the edge gesture.
  if(w.method==='fold'&&e.type==='slide'&&pos(s).kind===Fold.E){
    w.origin=e.fold;w.correctEdge=false;w.proof=null;
  }
  // Physically moving the cloth leaves the trace on the material. Link
  // observed operations to material identity, never the camera coordinates.
  if(w.method==='fold'&&e.type==='fold-edge'){
    w.anchor=e.fold;w.proof=null;
    w.correctEdge=pos(s).kind===Fold.F&&s.cursor>0&&s.cloth[s.cursor-1].id===w.origin&&s.cloth[s.cursor-1].kind===Fold.E;
  }
  if(w.method==='renew'&&e.type==='shake-dry'){
    w.anchor=e.before===Fold.E?e.fold:null;w.wet=false;w.proof=null;
  }
  if(w.method==='renew'&&e.type==='catch-dew'&&e.fold===w.anchor)w.wet=true;
  if(w.proof&&e.type!=='lift')w.proof=null; // Interrupted sequence is not proof.
  if(e.type==='place'){
    w.proof=null;
    const correctMethod=w.method==='fold'?w.correctEdge&&e.fold===w.anchor&&s.cue===w.anchor&&s.cloth[s.cursor-1]?.kind===Fold.E:
      w.wet&&e.fold===w.anchor;
    if(e.before===Fold.F&&correctMethod)w.proof={grain:e.grain,fold:e.fold};
  }
  if(e.type==='lift'&&w.proof?.grain===e.grain&&w.proof?.fold===e.fold){
    w.ready=true;w.proof=null;
  }
}

function nextLot(s){
  const c=fixtures[s.fixture];
  s.scene='counter';s.visitor=false;s.watch=null;s.publicWatch=null;
  s.cloth=folds(c.patterns,'second');s.cursor=c.cursor;s.dew=c.dew;s.cue=null;
  s.placeOf={new:'tray'};s.secret={new:c.newGrain};s.holding=null;
  s.phase='pick';s.find=null;
}

function decide(p){
  const f=p.cloth[p.cursor];
  switch(p.phase){
    case 'pick':return {type:'take',grain:'new',after:'inspect'};
    case 'inspect': {
      if(f.kind===Fold.F)return {type:'put',after:'test'};
      if(p.knowledge.includes('fold')&&p.cursor<p.cloth.length-1&&
         (p.cloth[p.cursor+1].kind===Fold.F||!p.knowledge.includes('renew'))){
        // Follow exactly the neighbouring material fold, not a scan for
        // a favourable outcome anywhere else on the cloth.
        return {type:'next',after:'at-next-fold'};
      }
      if(p.knowledge.includes('renew')&&p.dew>0){
        return {type:f.kind===Fold.D?'dew':'shake',after:'inspect'};
      }
      return {type:'aside',after:p.knowledge.length?'held':'old-wait'};
    }
    case 'at-next-fold':return f.kind===Fold.F
      ?{type:'edge',after:'try-clean'}:{type:'aside',after:'held'};
    case 'test':return {type:'lift',after:'carry-result'};
    case 'carry-result':return {type:p.find==='new-mark'?'seen-tray':p.find==='no-mark-on-fresh'?'tested-bare':'aside',after:'kept'};
    case 'pick-clean':return {type:'take',grain:'new',after:'try-clean'};
    case 'try-clean':return {type:'put',after:'test'};
  }
  return null;
}
// Same policy on identical public evidence. It receives no lot essence,
// no former grain name and no table coordinate from yesterday's learning.
export function lamPolicy(publicView){return decide(publicView);}
function lamStep(s){
  const cmd=lamPolicy(view(s));
  if(!cmd)return null;
  const event=gesture(s,cmd);
  if(!event)return null;
  // 'before' describes a visual state (wet with bare surface visible).
  // The result explicitly records the observation, not age, health or viability.
  if(event.type==='place'&&event.before===Fold.F){
    s.pendingObservation={grain:event.grain,fold:event.fold,outcome:event.after===Fold.E?'new-mark':'no-mark-on-fresh'};
  }
  if(event.type==='lift'){
    const o=s.pendingObservation;
    s.find=o?.grain===event.grain&&o.fold===event.fold?o.outcome:'unconfirmed';
    s.pendingObservation=null;
  }
  if(cmd.after==='held'||cmd.after==='old-wait')s.find='unconfirmed';
  s.phase=cmd.after;
  return event;
}

function watchView(s){
  const readyMethods=watchList(s).filter(w=>offerable(s,w)).map(w=>w.method);
  return {method:s.watch.method,ready:readyMethods.length>0,readyMethods};
}
export function view(s){
  return {
    rev:s.rev,scene:s.scene,visitor:s.visitor,cursor:s.cursor,cue:s.cue,dew:s.dew,
    cloth:s.cloth.map(f=>({id:f.id,kind:f.kind,grain:f.grain})),
    placeOf:{...s.placeOf},holding:s.holding,phase:s.phase,
    knowledge:[...s.knowledge],find:s.find,last:s.last?{...s.last}:null,
    watch:s.watch?watchView(s):null,observedMethods:shares(s).map(w=>w.method)
  };
}

export function act(s,a){
  if(!a||Object.getPrototypeOf(a)!==Object.prototype||typeof a.type!=='string'||
    !Object.hasOwn(typeSet,a.type))return no(s,'unknown-action');
  if(a.rev!==s.rev)return no(s,'stale');
  const keys=typeSet[a.type];
  if(Object.keys(a).length!==keys.length+2||keys.some(k=>!Object.hasOwn(a,k)))
    return no(s,'unknown-action');
  const n=structuredClone(s);
  let e=null;
  if(s.scene==='prelude'){
    if(a.type==='leave'){
      nextLot(n);e=result(n,'next-lot-offstage');
    }else if(a.type==='lamStep'){
      if(s.phase==='show-place'){e=gesture(n,{type:'put'});n.phase='show-lift';}
      else if(s.phase==='show-lift'){e=gesture(n,{type:'lift'});n.phase='show-return';}
      else if(s.phase==='show-return'){
        e=gesture(n,{type:'return'});
        n.phase=s.joint?'show-take-b':null;
        if(!s.joint)n.scene='trial';
      }else if(s.joint&&s.phase==='show-take-b'){
        e=gesture(n,{type:'take',grain:'b'});
        n.scene='joint';n.phase='ask';n.publicWatch=null;
      }
    }
  }else if(s.scene==='joint'&&s.visitor){
    if(a.type==='leave'||a.type==='declineJoint'&&s.phase==='ask'||a.type==='standAside'&&['prepare','joint-result'].includes(s.phase)){
      nextLot(n);n.visitor=a.type!=='leave';
      n.pendingObservation=null;
      e=result(n,n.visitor?'next-lot-onstage':'next-lot-offstage');
    }else if(a.type==='joinJoint'&&s.phase==='ask'){
      n.phase='prepare';n.publicWatch=methods.map(method=>({method,natural:null}));
      e=result(n,'accepted-collaboration');
    }else if(a.type==='tryJoint'&&['prepare','joint-result'].includes(s.phase)&&s.holding==='b'&&!pos(s).grain){
      n.phase='joint-put';n.find=null;n.pendingObservation=null;
      e=result(n,'invited-joint-test');
    }else if(a.type==='lamStep'&&s.phase==='joint-put'){
      e=gesture(n,{type:'put'});
      if(e){
        n.pendingObservation={grain:e.grain,fold:e.fold,outcome:e.before!==Fold.F?'unconfirmed':e.after===Fold.E?'new-mark':'no-mark-on-fresh'};
        witness(n,e,s);n.phase='joint-lift';
      }
    }else if(a.type==='lamStep'&&s.phase==='joint-lift'){
      e=gesture(n,{type:'lift'});
      if(e){
        const o=s.pendingObservation;
        n.find=o?.grain===e.grain&&o.fold===e.fold?o.outcome:'unconfirmed';
        n.pendingObservation=null;witness(n,e,s);n.phase='joint-result';
      }
    }else if(a.type==='shareJoint'){
      if(!shares(s).some(w=>w.method===a.method))return no(s,'not-witnessed');
      if(a.method==='fold')n.cue=pos(n).id;
      n.knowledge.push(a.method);
      e=result(n,'accepted-practice',{method:a.method,fold:pos(n).id});
    }else if(['prepare','joint-result'].includes(s.phase)&&['next','prev','edge','shake','dew'].includes(a.type)){
      e=gesture(n,a);
      if(e){n.phase='prepare';n.find=null;witness(n,e,s);}
    }
  }else if(s.scene==='trial'&&s.visitor){

    if(a.type==='invite'){
      const candidates=(a.method==='any'?methods:methods.includes(a.method)?[a.method]:[])
        .filter(method=>!s.knowledge.includes(method));
      if(s.watch||!candidates.length)return no(s,'not-available');
      n.publicWatch??=methods.map(method=>({method,natural:null}));
      n.watch=a.method==='any'?{method:'any',parts:candidates.map(method=>newWatcher(s,method))}:newWatcher(s,a.method);
      e=result(n,'accepted-invitation');
    }else if(a.type==='offer'){
      if(!watchList(s).some(w=>w.method===a.method&&offerable(s,w)))return no(s,'not-witnessed');
      n.knowledge.push(a.method);n.watch=null;
      e=result(n,'accepted-practice',{method:a.method});
    }else if(a.type==='shareObserved'){
      if(!shares(s).some(w=>w.method===a.method))return no(s,'not-witnessed');
      if(a.method==='fold')n.cue=pos(n).id;
      n.knowledge.push(a.method);n.watch=null;
      e=result(n,'accepted-practice',{method:a.method,fold:pos(n).id});
    }else if(a.type==='leaveWatch'){
      if(!s.watch)return no(s,'not-available');
      n.watch=null;n.publicWatch=null;e=result(n,'ended-witnessing');
    }else if(a.type==='standAside'){
      nextLot(n);n.visitor=true;e=result(n,'next-lot-onstage');
    }else if(a.type==='leave'){
      nextLot(n);e=result(n,'next-lot-offstage'); // logical event, not time
    }else{
      e=gesture(n,a);witness(n,e,s);
    }
  }else if(s.scene==='counter'){
    if(a.type==='returnToStall'&&!s.visitor){
      n.visitor=true;e=result(n,'return-to-counter');
    }else if(a.type==='leave'&&s.visitor){
      n.visitor=false;e=result(n,'left-counter');
    }else if(a.type==='lamStep'){
      e=lamStep(n);
    }else if(a.type==='clothDelivery'&&['old-wait','held'].includes(s.phase)){
      // A separate object actually enters the scene. No day arithmetic, no
      // claim to have tested offstage, and all used traces are preserved.
      n.cloth.push({id:'second-delivered',kind:Fold.F,grain:null});n.cursor=n.cloth.length-1;
      n.phase='pick-clean';n.find=null;e=result(n,'clean-cloth-arrived',{fold:pos(n).id});
    }
  }
  if(!e)return no(s,'not-available');
  n.rev++;n.last={...e,actor:a.type==='lamStep'?'lam':a.type==='clothDelivery'?'delivery':'visitor'};return {state:n,changed:true,reason:''};
}
export {Fold};

