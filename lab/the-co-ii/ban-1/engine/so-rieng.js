// Sổ riêng của phần Thế Cơ. Không nằm trong bản lưu trò chơi: xóa nó đi thì game vẫn nguyên.
// Chỉ ghi điều hệ thống tự thấy từ thao tác sẵn có, và hai loại chạm: đáp một câu hỏi, đóng một lời nhắc.
import {docLoi,xongLaMoiGui} from './doc-loi.js';
const NGAY=/^\d{4}-\d{2}-\d{2}$/;
export const moSo=()=>({v:1,noi:[],cho:{},tra:{},doi:{},hoi:[],lan:[]});
export function hopLe(r){
  const o=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),n=x=>typeof x==='string'&&NGAY.test(x);
  return o(r)&&r.v===1&&Array.isArray(r.noi)&&r.noi.every(x=>o(x)&&n(x.day)&&typeof x.khoa==='string'&&typeof x.mat==='string')&&
    o(r.cho)&&Object.values(r.cho).every(x=>o(x)&&n(x.gui)&&typeof x.kieu==='string'&&typeof x.goi==='string')&&
    o(r.tra)&&Object.values(r.tra).every(x=>x==='co'||x==='khong')&&o(r.doi)&&Object.values(r.doi).every(Number.isInteger)&&
    Array.isArray(r.hoi)&&r.hoi.every(n)&&Array.isArray(r.lan)&&r.lan.every(x=>o(x)&&typeof x.kieu==='string'&&Number.isFinite(x.ngay));
}
export const docSo=raw=>{try{const r=typeof raw==='string'?JSON.parse(raw):raw;return hopLe(r)?structuredClone(r):moSo();}catch{return moSo();}};

const cach=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
// So bản lưu trước và sau mỗi thao tác. Nhờ vậy không phải thêm trường nào vào bản lưu để biết một việc đã bị dời mấy lần.
export function theoDoi(r0,truoc,sau,ngay,{ngayLam,doc=docLoi}){
  const r=structuredClone(r0),cu=new Map(truoc.tasks.map(t=>[t.id,t])),moi=new Set(sau.tasks.map(t=>t.id));
  for(const t of sau.tasks){
    const c=cu.get(t.id);
    if(!c||t.period!=='once')continue;
    const a=ngayLam(truoc,c,ngay),b=ngayLam(sau,t,ngay);
    if(a&&a<=ngay&&t.created!==ngay&&(b===''||b>a))r.doi[t.id]=(r.doi[t.id]??0)+1;
    const k=t.id+':all',truocXong=truoc.grants[k],xong=sau.grants[k];
    if(xong&&!truocXong){
      const loi=doc(t.title);
      if((loi.doi==='chac'||r.tra[t.id]==='co')&&xongLaMoiGui(t.title)){
        const me=sau.tasks.find(x=>x.id===t.goal);
        r.cho[t.id]={gui:ngay,kieu:loi.kieu??'duyet',goi:['nhan','duyet','tho'].includes(loi.kieu??'duyet')?loi.ai?.goi??'':'',khoa:loi.ai?.khoa??'',ten:t.title,han:t.due||me?.due||''};
      }
    }
    if(!xong&&truocXong)delete r.cho[t.id];
  }
  for(const nhom of ['doi','tra'])for(const id of Object.keys(r[nhom]))if(!moi.has(id))delete r[nhom][id];
  return r;
}
// Các chạm của người chơi.
export function cham(r0,viec,ngay){
  const r=structuredClone(r0);
  if(viec.loai==='tra'){r.tra[viec.id]=viec.la;}
  if(viec.loai==='ve'){
    const c=r.cho[viec.id];
    if(c){r.lan=[...r.lan,{khoa:c.khoa,kieu:c.kieu,ngay:Math.max(.5,cach(c.gui,ngay))}].slice(-200);delete r.cho[viec.id];}
  }
  if(viec.loai==='thoiCho')delete r.cho[viec.id];
  if(viec.loai==='ket'){const x=r.noi.findLast(x=>x.khoa===viec.khoa);if(x)x.ket=viec.la;}
  return r;
}
// Mỗi lần thật sự nói ra thì ghi lại, để không nói hai lần và để tự biết mình hay bị gạt đi.
export function ghiNoi(r0,c,ngay){
  const r=structuredClone(r0);
  if(c.hoi)r.hoi=[...r.hoi.filter(x=>cach(x,ngay)<60),ngay];
  if(!r.noi.some(x=>x.khoa===c.khoa))r.noi=[...r.noi.filter(x=>cach(x.day,ngay)<120),{day:ngay,khoa:c.khoa,mat:c.mat}];
  return r;
}
// Hệ số chờ riêng của một người, co về nhịp chung theo n/(n+1,4): mốc đo trên người học thật, xem 01_HOI_CO.md.
export function lechCua(r,khoa,kieu,m){
  const x=r.lan.filter(l=>khoa&&l.khoa===khoa&&l.kieu===kieu);
  if(!x.length)return 1;
  const tb=x.reduce((n,l)=>n+Math.log(l.ngay/m),0)/x.length;
  return Math.exp(tb*x.length/(x.length+1.4));
}
