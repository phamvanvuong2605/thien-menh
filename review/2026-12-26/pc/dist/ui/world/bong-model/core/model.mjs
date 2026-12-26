// Fictional deterministic craft, one cloth with stable material identity.
export {Fold} from './legacy-model.mjs';
const fix={bothWays:{b:true,c:false,dew:2},bothWaysTwin:{b:false,c:true,dew:2},dry:{b:true,c:false,dew:0},oneDew:{b:true,c:false,dew:1},bare:{b:false,c:false,dew:2}};
export function createJointContinuous(fixture='bothWays'){
  if(!Object.hasOwn(fix,fixture))throw Error('unknown research fixture');
  const {b,c,dew}=fix[fixture];
  return {rev:0,scene:'prelude',phase:'show-place',visitor:true,
    cloth:[{id:'same-n0',kind:'E',grain:null},{id:'same-n1',kind:'F',grain:null}],cursor:1,dew,cue:null,
    secret:{a:true,b,c},placeOf:{a:'held',b:'tray',c:'supply'},holding:'a',
    knowledge:[],find:null,last:null,pending:null,preps:{},bResult:null,cResult:null,
    shadowPermission:null,sheltered:false};
}
const at=s=>s.cloth[s.cursor];
const proof=s=>{const f=at(s),p=s.preps[f.id];return ['prepare','joint-result'].includes(s.phase)&&p?.stage==='ready'&&p.after===f.kind&&!f.grain&&!s.knowledge.length;};
export function view(s){
  const {secret,pending,preps,...visible}=s;
  return {...structuredClone(visible),watch:null,observedMethods:proof(s)?['renew']:[]};
}
const park=(s,bin,type)=>{const grain=s.holding;s.placeOf[grain]=bin;s.holding=null;return {type,grain,bin}};
const take=(s,grain)=>{s.holding=grain;s.placeOf[grain]='held';return {type:'pick',grain}};
const put=s=>{
  const f=at(s), grain=s.holding,before=f.kind;
  if(before==='F'&&s.secret[grain])f.kind='E';
  f.grain=grain;s.placeOf[grain]=f.id;s.holding=null;
  s.pending={grain,fold:f.id,outcome:before!=='F'?'unconfirmed':f.kind==='E'?'new-mark':'no-mark-on-fresh'};
  return {type:'place',grain,fold:f.id,before,after:f.kind};
};
const lift=s=>{
  const f=at(s),grain=f.grain,o=s.pending;
  s.holding=grain;s.placeOf[grain]='held';f.grain=null;
  s.find=o?.grain===grain&&o.fold===f.id?o.outcome:'unconfirmed';s.pending=null;
  return {type:'lift',grain,fold:f.id,after:f.kind};
};
const shake=s=>{const f=at(s),before=f.kind;f.kind='D';return {type:'shake-dry',fold:f.id,before}};
const dew=s=>{const f=at(s);s.dew--;f.kind='F';return {type:'catch-dew',fold:f.id}};
const slide=(s,index)=>{s.cursor=index;return {type:'slide',fold:at(s).id}};
const bin=r=>r==='new-mark'?'seen-tray':r==='no-mark-on-fresh'?'tested-bare':'apart';
const typeFor=r=>r==='new-mark'?'set-by-fresh-mark':r==='no-mark-on-fresh'?'set-by-bare-test':'isolate';
export function lamPolicy(p){
  const f=p.cloth[p.cursor];
  switch(p.phase){
    case 'show-place':case 'show-b-put':case 'joint-put':case 'put-c':return {type:'put'};
    case 'show-lift':case 'show-b-lift':case 'joint-lift':case 'lift-c':return {type:'lift'};
    case 'show-return':return {type:'set-by-fresh-mark',grain:'a'};
    case 'show-take-b':return {type:'take',grain:'b'};
    case 'store-b':return {type:typeFor(p.bResult),grain:'b'};
    case 'take-c':return {type:'take',grain:'c'};
    case 'choose-fold':{
      const i=p.cloth.findIndex(q=>q.kind==='F');
      if(i!==-1)return i===p.cursor?{type:'put'}:{type:'slide',index:i};
      // Reuse the observed renewal practice adaptively: a dry, already
      // blank fold needs only a real droplet, never permission to erase E.
      const dry=p.cloth.findIndex(q=>q.kind==='D');
      if(p.knowledge.includes('renew')&&p.dew>0&&dry!==-1)return dry===p.cursor?{type:'dew'}:{type:'slide',index:dry,wet:true};
      const other=p.cloth.findIndex((q,j)=>j!==p.cursor&&q.kind==='E');
      if(p.knowledge.includes('renew')&&p.dew>0&&p.shadowPermission==='erase'&&other!==-1)return {type:'slide',index:other,renew:true};
      return {type:'isolate',grain:'c'};
    }
    case 'clean-c':return f.kind==='E'?{type:'shake'}:null;
    case 'wet-c':return f.kind==='D'&&p.dew>0?{type:'dew'}:null;
    case 'store-c':return {type:typeFor(p.cResult),grain:'c'};
    case 'restore-lift':return {type:'lift'};
  }
  return null;
}
function lam(s){
  const k=lamPolicy(view(s));
  if(!k)return null;
  const f=at(s);
  switch(s.phase){
    case 'show-place':s.phase='show-lift';return put(s);
    case 'show-lift':s.phase='show-return';return lift(s);
    case 'show-return':s.phase='show-take-b';return park(s,'seen-tray','set-by-fresh-mark');
    case 'show-take-b':s.phase='show-b-put';s.find=null;return take(s,'b');
    case 'show-b-put':s.phase='show-b-lift';return put(s);
    case 'show-b-lift':{const e=lift(s);s.bResult=s.find;s.scene='joint';s.phase='ask';return e;}
    case 'joint-put':s.phase='joint-lift';return put(s);
    case 'joint-lift':{
      const e=lift(s);if(s.find!=='unconfirmed'||!s.bResult)s.bResult=s.find;s.phase='joint-result';
      const p=s.preps[f.id];
      if(p?.stage==='fresh'&&s.find!=='unconfirmed')s.preps[f.id]={stage:'ready',after:f.kind};
      else if(!(p?.stage==='dry'&&f.kind==='D'&&s.find==='unconfirmed')&&!(p?.stage==='ready'&&p.after===f.kind&&s.find==='unconfirmed'))delete s.preps[f.id];
      return e;
    }
    case 'restore-lift':{const e=lift(s);if(s.find!=='unconfirmed'||!s.bResult)s.bResult=s.find;s.phase='store-b';return e;}
    case 'store-b':s.phase='take-c';return park(s,bin(s.bResult),k.type);
    case 'take-c':s.phase='choose-fold';s.find=null;return take(s,'c');
    case 'choose-fold':
      if(k.type==='put'){s.phase='lift-c';return put(s);}
      if(k.type==='slide'){s.phase=k.renew?'clean-c':k.wet?'wet-c':'put-c';return slide(s,k.index);}
      if(k.type==='dew'){s.phase='put-c';return dew(s);}
      s.phase='held';s.find='unconfirmed';s.cResult='unconfirmed';return park(s,'apart','isolate');
    case 'clean-c':s.phase='wet-c';return shake(s);
    case 'wet-c':s.phase='put-c';return dew(s);
    case 'put-c':s.phase='lift-c';return put(s);
    case 'lift-c':{const e=lift(s);s.cResult=s.find;s.phase='store-c';return e;}
    case 'store-c':s.phase='kept';return park(s,bin(s.cResult),k.type);
  }
  return null;
}
const plain=new Set(['lamStep','joinJoint','declineJoint','tryJoint','allowErase','preserveShadow','next','prev','shake','dew','standAside','leave','returnToStall','shelterCloth']);
export function act(s,a){
  const no=reason=>({state:s,changed:false,reason});
  if(!a||Object.getPrototypeOf(a)!==Object.prototype||(!plain.has(a.type)&&a.type!=='shareJoint')||
     Object.keys(a).length!==(a.type==='shareJoint'?3:2)||
     a.type==='shareJoint'&&!Object.hasOwn(a,'method'))return no('unknown-action');
  if(a.rev!==s.rev)return no('stale');
  const n=structuredClone(s),f=at(n);
  let e=null;
  const counter=()=>{n.scene='counter';n.phase='store-b';n.preps={};n.shadowPermission??='preserve';};
  if(a.type==='lamStep'&&s.visitor)e=lam(n);
  else if(a.type==='returnToStall'&&!s.visitor){n.visitor=true;e={type:'returned'};}
  else if(a.type==='leave'&&s.visitor){
    n.visitor=false;
    if(s.scene==='joint'){
      counter();
      if(s.phase==='joint-lift')n.phase='restore-lift';
    }
    e={type:'left-counter'};
  }else if(s.visitor&&s.scene==='joint'){
    if(a.type==='joinJoint'&&s.phase==='ask'){n.phase='prepare';e={type:'accepted-collaboration'};}
    else if(a.type==='declineJoint'&&s.phase==='ask'||a.type==='standAside'&&['prepare','joint-result'].includes(s.phase)){
      counter();e={type:'stood-back'};
    }else if(a.type==='preserveShadow'&&(s.phase==='joint-result'||proof(s))){
      n.shadowPermission='preserve';counter();e={type:'shadow-choice',permission:'preserve'};
    }else if(a.type==='shareJoint'&&a.method==='renew'&&proof(s)){
      n.knowledge.push('renew');n.phase='protect-choice';e={type:'accepted-practice',method:'renew',fold:f.id};
    }else if(['allowErase','preserveShadow'].includes(a.type)&&s.phase==='protect-choice'){
      n.shadowPermission=a.type==='allowErase'?'erase':'preserve';counter();
      e={type:'shadow-choice',permission:n.shadowPermission};
    }else if(['prepare','joint-result'].includes(s.phase)){
      if(a.type==='tryJoint'&&s.holding==='b'&&!f.grain){
        const p=n.preps[f.id];
        if(!(p?.stage==='fresh'&&f.kind==='F')&&!(p?.stage==='dry'&&f.kind==='D')&&!(p?.stage==='ready'&&p.after===f.kind))delete n.preps[f.id];
        n.find=null;n.phase='joint-put';e={type:'invited-joint-test'};
      }else if(a.type==='next'&&s.cursor===0||a.type==='prev'&&s.cursor===1){
        e=slide(n,1-s.cursor); // marks and observed preparation belong to each physical fold, not its screen location
      }else if(a.type==='shake'&&!f.grain&&f.kind!=='D'){
        e=shake(n);if(e.before==='E')n.preps[f.id]={stage:'dry'};else delete n.preps[f.id];
      }else if(a.type==='dew'&&!f.grain&&f.kind==='D'&&s.dew>0){
        e=dew(n);if(n.preps[f.id]?.stage==='dry')n.preps[f.id]={stage:'fresh'};else delete n.preps[f.id];
      }
      if(e&&a.type!=='tryJoint'){n.phase='prepare';n.find=null;}
    }
  }else if(a.type==='shelterCloth'&&s.visitor&&['kept','held'].includes(s.phase)&&!s.sheltered&&s.cloth.some(q=>q.kind==='E')){
    n.sheltered=true;e={type:'shelter-cloth'};
  }
  if(!e)return no(a.type==='shareJoint'?'not-witnessed':'not-available');
  n.rev++;n.last={...e,actor:a.type==='lamStep'||a.type==='shelterCloth'?'lam':'visitor'};return {state:n,changed:true,reason:''};
}
