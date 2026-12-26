// Native notice policy. No access to game root, stored text or browser.
const D=86400000;
export const noticeRoutes=Object.freeze(['bridge','water','forge']);
export const chapters=Object.freeze([
  {id:'bridge-wind',route:'bridge',depth:1,prior:'markSet',change:'returnReady',done:'returnObserved',
    title:'Tấm thẻ bên máng đá',because:'Bạn từng đóng đinh ở chỗ đầu đòn gánh hụt. Bây giờ ở bờ trên có tấm thẻ.',
    body:'Bên bờ trên có tấm thẻ để lại.'},
  {id:'water-return',route:'water',depth:1,prior:'firstSeen',change:'returnReady',done:'returnObserved',
    title:'Máng đá vừa đổi lượt',because:'Bạn đã xem một lượt ở máng đá. Lần này thế nước đã đổi.',
    body:'Lượt nước mới đã qua khúc máng. Có thể ghé bên chân cầu xem.'},
  {id:'forge-full-proof',route:'forge',depth:1,prior:'liftSeen',change:'proofReady',done:'proofOpened',
    title:'Một vệt quai mới ở lò',because:'Bạn từng ghé lúc Đào nhấc quai. Nay bên bệ có dấu của một lần thử đầy.',
    body:'Đào đã thử lại chiếc thùng với nước. Bên bệ còn vệt của lần thử đó.'}
].map(Object.freeze));
export const findChapter=id=>chapters.find(x=>x.id===id);
const keys=['v','rev','scopes','muted','choiceDay','lastOfferDay','shown','card'];
export const exact=(obj,fields)=>obj&&typeof obj==='object'&&Object.getPrototypeOf(obj)===Object.prototype&&
 Object.keys(obj).length===fields.length&&fields.every(k=>Object.hasOwn(obj,k));
export const dayNo=x=>{
 if(typeof x!=='string'||!/^[2-9]\d{3}-\d{2}-\d{2}$/.test(x))return null;
 const n=Date.parse(x+'T00:00:00.000Z');
 return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===x?n/D:null;
};
const id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
const unique=(a,allowed)=>Array.isArray(a)&&a.length<=allowed.length&&new Set(a).size===a.length&&a.every(x=>allowed.includes(x));
const ids=chapters.map(x=>x.id);
export const freshFollow=(rev='0')=>({v:2,rev,scopes:[],muted:[],choiceDay:null,lastOfferDay:null,shown:[],card:null});
export function validFollow(m){
 if(!exact(m,keys)||m.v!==2||!id(m.rev)||!unique(m.scopes,noticeRoutes)||!unique(m.muted,noticeRoutes)||
  m.scopes.some(x=>m.muted.includes(x))||!unique(m.shown,ids))return false;
 if(m.choiceDay!==null&&dayNo(m.choiceDay)===null||m.lastOfferDay!==null&&dayNo(m.lastOfferDay)===null||
  m.choiceDay===null&&Boolean(m.scopes.length||m.shown.length||m.muted.length))return false;
 if(Boolean(m.lastOfferDay)!==Boolean(m.shown.length))return false;
 if(m.card===null)return true;
 return exact(m.card,['scene','on'])&&ids.includes(m.card.scene)&&m.shown.at(-1)===m.card.scene&&
   m.card.on===m.lastOfferDay&&m.scopes.includes(findChapter(m.card.scene).route);
}
const maxDay=m=>Math.max(dayNo(m.choiceDay)??0,dayNo(m.lastOfferDay)??0);
export function dayAllowed(m,d,floor=null){
 return dayNo(d)!==null&&dayNo(d)>=maxDay(m)&&
  (floor===null||dayNo(floor)!==null&&dayNo(d)>=dayNo(floor));
}
export function noticeCandidates(m,day){
 // No reading to decide whether to enter the seven-day window.
 if(!validFollow(m)||!m.scopes.length||!dayAllowed(m,day)||m.lastOfferDay&&dayNo(day)-dayNo(m.lastOfferDay)<7)return [];
 return chapters.filter(x=>m.scopes.includes(x.route)&&!m.shown.includes(x.id))
   .sort((a,b)=>b.depth-a.depth||Number(m.shown.some(id=>findChapter(id).route===a.route))-
       Number(m.shown.some(id=>findChapter(id).route===b.route)));
}
export function observedOpportunity(m,c,w,day){
 return dayAllowed(m,day,w.dateFloor)&&w[c.prior]===true&&w[c.change]===true&&w[c.done]===false;
}
export function newFollowRevision(m,n,makeRev){
 n.rev=makeRev();
 if(m.rev===n.rev||!validFollow(n))throw Error('Chưa lưu được tin.');
 return n;
}
