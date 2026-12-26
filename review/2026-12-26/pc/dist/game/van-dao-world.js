// A present-day shift, unrelated to the reconstruction on the old rubbing.
// Only put down the scene when the player *changes* something. Looking,
// turning a piece over, walking away and reading a line are local to the UI.
const steps={
  rest:      {hang:'hung', watch:'atShop', carry:'atHall'},
  hung:      {take:'rest', watch:'atShop', carry:'atHall'},
  atShop:    {lift:'outShop', switch:'atHall'},
  atHall:    {lift:'outHall', switch:'atShop'},
  outShop:   {home:'homeShop'},
  outHall:   {home:'homeHall'},
  homeShop:  {next:'lateShop'},
  homeHall:  {next:'lateHall'},
  lateShop:  {lift:'endShop', switch:'lateHall'},
  lateHall:  {lift:'endHall', switch:'lateShop'},
  endShop:   {home:'quietShop'},
  endHall:   {home:'quietHall'},
  quietShop: {}, quietHall:{}
};
const rev=w=>w?w.session+':'+w.n:'0';
export const stallRev=s=>rev(s.vdStall);
export function validStall(s){
  const w=s.vdStall;
  return w===undefined||!!(s.profile&&w&&Object.getPrototypeOf(w)===Object.prototype&&
    Object.keys(w).length===4&&['v','session','n','step'].every(k=>Object.hasOwn(w,k))&&
    w.v===1&&typeof w.session==='string'&&/^[a-f0-9]{32}$/.test(w.session)&&
    Number.isSafeInteger(w.n)&&w.n>0&&w.n<Number.MAX_SAFE_INTEGER&&
    typeof w.step==='string'&&Object.hasOwn(steps,w.step));
}
export function stallScene(w){
  const step=w?.step||'rest',stage=step.replace(/Shop$|Hall$/,'');
  const hall=step.endsWith('Hall'),shop=step.endsWith('Shop');
  const home=stage==='home'||stage==='quiet', paired=shop||hall;
  const away=stage==='out'||stage==='end';
  return {step,stage,rev:rev(w),paired,home,away,shop,hall,
    second:['late','end','quiet'].includes(stage),
    active:paired&&!home,hung:step==='hung',ready:stage==='at'||stage==='late'};
}
export function applyStall(s,a){
  if(a.type!=='vdStall'||!s.profile||!validStall(s))throw Error('Chưa thể ghé sạp hàng.');
  const c=stallScene(s.vdStall);
  if(a.rev!==c.rev)throw Error('Sạp hàng đã đổi ở cửa sổ khác. Hãy ghé lại.');
  if(s.battle||s.groveBattle)throw Error('Hãy rời trận trước khi ghé sạp.');
  if(typeof a.pick!=='string'||a.pick!=='reset'&&!Object.hasOwn(steps[c.step],a.pick))
    throw Error('Sạp hàng đã khác. Hãy nhìn lại trước khi tiếp tục.');
  const step=a.pick==='reset'?'rest':steps[c.step][a.pick];
  if(step===c.step)return null;
  // Even a reset leaves a revision: a tab showing the pristine scene must
  // not be able to commit a stale action after an intervening visit/reset.
  const w={v:1,session:s.vdStall?.session??crypto.randomUUID().replaceAll('-',''),
    n:(s.vdStall?.n||0)+1,step};
  if(!validStall({profile:s.profile,vdStall:w}))throw Error('Không thể ghi lại cảnh ở sạp.');
  s.vdStall=w;
  return '';
}
