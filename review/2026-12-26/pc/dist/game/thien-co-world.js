// Phiến đá hai bờ. A reversible rubbing on An's table, not a retcon of the
// inheritance quest. Nothing here reads life data, time, a diary or grants.
export const worldActions=new Set(['tcWorld']);
// Three pulses per sheet; the distant terrace receives its water one beat
// later. First two releases can arrive today; the third crosses sheets.
export const pages=[
  {name:'Vết son',field:2,by:3,boats:1,before:1,
    far:'Hai luống chờ gieo. Khi dứt tiếng mõ cuối, mỗi luống phải thấm một lượt nước.',
    near:'Thuyền giống phải qua ngay tiếng mõ đầu. Thuyền vải thì thong thả, chiều mới có người lấy.',
    weather:'Cờ chợ đã cuốn. Bóng tre vừa chạm bờ ruộng.'},
  {name:'Nắng xiên',field:1,by:2,boats:1,before:2,
    far:'Dưới kia còn đất trống. Chỉ luống trên cần nước, muộn lắm là tiếng mõ thứ hai.',
    near:'Hôm nay chợ mở muộn. Một thuyền qua kịp tiếng mõ thứ hai là được. Còn một chuyến chiều.',
    weather:'Bóng tre rút khỏi luống trên. Người cuối chợ đang gỡ mái che.'},
  {name:'Gió bấc',field:1,by:3,boats:2,before:3,
    far:'Luống trên đã đẫm mưa. Từ giờ đến tiếng mõ cuối, cho ta một lượt xuống luống dưới.',
    near:'Gió trở rồi. Cả hai thuyền phải kịp chợ, chậm nhất là tiếng mõ cuối.',
    weather:'Sợi dây neo căng lên. Cờ chợ còn bay.'},
  {name:'Buổi chợ cuối',field:2,by:2,boats:1,before:1,
    far:'Cả hai luống đều phải thấm nước trước khi dứt tiếng mõ thứ hai.',
    near:'Hết tiếng mõ đầu là tan phiên. Ta cần một thuyền kịp chợ. Chuyến kia về sau cũng được.',
    weather:'Cờ chợ đã hạ. Bên kia dốc, nắng đổ xuống cả hai luống.'}
];
const clean=()=>({v:1,session:'',n:0,page:0,last:'',trace:'',copy:'',sent:''});
const str=t=>typeof t==='string';
const full=t=>str(t)&&/^[rb][RB]g?[RB]{2}$/.test(t);
const validTrace=t=>str(t)&&/^(?:[rb](?:[RB]g?[RB]{0,2})?)?$/.test(t);
const fullSent=t=>str(t)&&(/^[012][0-3][01][rb][RB]g?[RB]{2}$/.test(t)||t==='');
export function validWorld(s){
  const w=s.thienCoWorld;
  if(w===undefined)return true;
  return !!(s.profile&&w&&Object.getPrototypeOf(w)===Object.prototype&&
    Object.keys(w).length===8&&Object.keys(clean()).every(k=>Object.hasOwn(w,k))&&
    w.v===1&&str(w.session)&&/^[a-f0-9]{32}$/.test(w.session)&&Number.isSafeInteger(w.n)&&w.n>0&&w.n<Number.MAX_SAFE_INTEGER&&
    Number.isInteger(w.page)&&!!pages[w.page]&&
    ((w.last===''&&w.page===0)||full(w.last))&&
    validTrace(w.trace)&&(w.copy===''||full(w.copy))&&fullSent(w.sent)&&
    (w.trace||w.copy||w.last)&&(!w.sent||!s.tc?.paused));
}
export function pulse(page,carry,trace){
  const spec=pages[page],paths=trace.replace(/[^RB]/g,''),beat=paths.length,hand=trace.includes('g');
  const amount=(path,n)=>[...paths.slice(0,Math.max(0,n))].filter(c=>c===path).length;
  const field=carry+amount('R',beat-1),capacity=hand?1:2;
  const sent=amount('B',beat),boat=Math.min(capacity,sent);
  const sailed=paths.endsWith('B')&&sent<=capacity;
  const sown=carry+amount('R',Math.min(beat,spec.by)-1);
  const market=Math.min(capacity,amount('B',spec.before));
  return {page,carry,trace,spec,paths,beat,hand,field,boat,sown,market,capacity,sailed,
    ready:beat===3,waiting:paths.endsWith('R'),scout:trace[0]||'',
    fieldKnown:trace[0]==='r'||beat>0,boatKnown:trace[0]==='b'||beat>0,
    bargeOk:market>=spec.boats,seedOk:sown>=spec.field,
    delivered:boat+Number(hand&&beat===3)};
}
export function worldRev(s){
  return s.thienCoWorld?s.thienCoWorld.session+':'+s.thienCoWorld.n:'0';
}
export function currentWorld(s){
  const w=s.thienCoWorld||clean(),carry=Number(!w.last||w.last.endsWith('R'));
  return {...pulse(w.page,carry,w.trace),rev:worldRev(s),n:w.n,last:w.last,
    comparison:w.copy?pulse(w.page,carry,w.copy):null,sent:w.sent};
}
export const transfers=['share','shareSignal','shareCost'];
function pack(c,i){return ''+i+c.page+c.carry+c.trace;}
function evidence(c,i){
  const title='Phiến đá hai bờ · '+c.spec.name;
  if(i===1)return {title,method:'probe',
    observed:'Nhịp đầu mở về '+(c.paths[0]==='R'?'ruộng':'bến')+', '+(c.scout==='r'?'chỉ có tin từ An. Qua một nhịp mới rõ giờ chợ.':'chỉ có tin từ Lâm. Qua một nhịp mới rõ khi nào ruộng cần nước.'),
    question:'Nếu được hỏi thêm một điều trước khi quyết định, bạn sẽ hỏi gì?',
    action:'Trước khi nhận một việc, hỏi xem phần của mình cần có mặt lúc nào.',
    criterion:'Biết giờ cần giao rồi, mình có đổi giờ bắt đầu không?'};
  if(i===2)return {title,method:'choose',
    observed:(c.hand?'Lâm đóng sạp, gánh một kiện.':'Lâm ở lại sạp.')+' Lúc chợ tan có '+c.market+' thuyền qua. Đến tối, '+c.delivered+' trong hai kiện đã sang bờ.',
    question:'Nếu có người nhận làm thay, việc của họ thì sao?',
    action:'Trước khi chia lại việc, thử đặt lịch của cả hai cạnh nhau, nếu cả hai cùng muốn.',
    criterion:'Việc nào phải lùi, và ai có thể nhận phần còn trống?'};
  return {title,method:'choose',
    observed:c.waiting?'Mõ đã dứt. Nước còn đi trên máng.':'Tiếng mõ cuối, nước về bến. Trên máng chỉ còn lá trúc.',
    question:'Một việc đã rời tay bạn. Đến lúc nào bên kia mới dùng được?',
    action:'Chọn một thứ sắp gửi. So giờ mình định gửi với giờ bên kia cần dùng.',
    criterion:'Đến giờ cần dùng, bên kia đã có thứ họ cần chưa?'};
}
export function worldEvidence(s){
  const t=s.thienCoWorld?.sent;
  return t&&fullSent(t)&&!s.tc?.paused?evidence(pulse(Number(t[1]),Number(t[2]),t.slice(3)),Number(t[0])):null;
}
export function offerWorld(s){
  const c=currentWorld(s);
  return c.ready&&!s.tc?.paused?transfers.map((pick,i)=>({pick,...evidence(c,i)})):[];
}
export function applyWorld(s,a){
  if(a.type!=='tcWorld'||!s.profile||!validWorld(s))throw Error('Phiến đá chưa sẵn sàng.');
  const c=currentWorld(s),w={...(s.thienCoWorld||clean())},p=a.pick;
  if(a.rev!==c.rev)throw Error('Phiến đá đã đổi ở cửa sổ khác. Hãy mở lại trước khi đặt tay.');
  if(p==='forget'){
    if(!s.thienCoWorld)return null;
    delete s.thienCoWorld;return '';
  }
  if(p==='withdraw'){
    if(!w.sent)return null;
    w.sent='';
  }else if(s.battle||s.groveBattle)throw Error('Hãy rời trận trước khi mở phiên nước.');
  else if(!c.trace&&(p==='r'||p==='b'))w.trace=p;
  else if(c.scout&&!c.ready&&(p==='R'||p==='B'))w.trace+=p;
  else if(c.beat===1&&!c.hand&&p==='g')w.trace+=p;
  else if(c.ready&&p==='replay'){w.copy=w.trace;w.trace='';}
  else if(c.ready&&p==='next'){
    w.last=w.trace;w.page=(w.page+1)%pages.length;w.copy='';w.trace='';
  }else if(c.ready&&transfers.includes(p)){
    if(s.tc?.paused)throw Error('Thiên Cơ đang tạm dừng. Ván đá vẫn chơi được.');
    const sent=pack(c,transfers.indexOf(p));
    if(w.sent===sent)return null;
    w.sent=sent;
  }else throw Error('Động tác này không đúng nhịp mở nước.');
  if(!w.session)w.session=crypto.randomUUID().replaceAll('-','');
  w.n++;
  if(!validWorld({thienCoWorld:w,profile:s.profile}))throw Error('Không thể đặt dấu nước.');
  s.thienCoWorld=w;
  return '';
}
