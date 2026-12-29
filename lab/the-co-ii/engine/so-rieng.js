// Sổ riêng của phần Thế Cơ. Không nằm trong bản lưu trò chơi: xóa nó đi thì game vẫn nguyên.
// Giữ dòng gốc người chơi gõ (bộ đọc của game cắt bớt chữ), và những câu đã nói để không nói lại.
const NGAY=/^\d{4}-\d{2}-\d{2}$/;
export const moSo=()=>({v:2,noi:[],dong:{},gui:{},lan:[]});
const o=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),n=x=>typeof x==='string'&&NGAY.test(x);
export const hopLe=r=>o(r)&&r.v===2&&Array.isArray(r.noi)&&r.noi.every(x=>o(x)&&n(x.day)&&typeof x.khoa==='string'&&typeof x.mat==='string')&&
  o(r.dong)&&Object.values(r.dong).every(x=>typeof x==='string')&&o(r.gui)&&Object.values(r.gui).every(x=>o(x)&&n(x.day)&&n(x.ghi)&&typeof x.dong==='string')&&
  Array.isArray(r.lan)&&r.lan.every(x=>o(x)&&typeof x.khoa==='string'&&Number.isFinite(x.ngay));
export const docSo=raw=>{try{const r=typeof raw==='string'?JSON.parse(raw):raw;return hopLe(r)?structuredClone(r):moSo();}catch{return moSo();}};
const cach=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
// So hai trạng thái quanh một thao tác. `go`: các dòng vừa gõ, khớp theo thứ tự với việc vừa thêm.
export function theoDoi(r0,truoc,sau,ngay,go=[]){
  const r=structuredClone(r0),cu=new Set(truoc.tasks.map(t=>t.id)),them=sau.tasks.filter(t=>!cu.has(t.id)),con=new Set(sau.tasks.map(t=>t.id));
  if(go.length===them.length)them.forEach((t,i)=>{r.dong[t.id]=go[i].slice(0,300);});
  for(const t of sau.tasks){
    const k=t.id+':all';
    if(sau.grants[k]&&!truoc.grants[k]&&t.period==='once')r.gui[t.id]={day:ngay,ghi:t.created||ngay,dong:r.dong[t.id]??t.title};
    if(!sau.grants[k]&&truoc.grants[k])delete r.gui[t.id];
  }
  for(const id of Object.keys(r.dong))if(!con.has(id))delete r.dong[id];
  for(const [id,x] of Object.entries(r.gui))if(!con.has(id)||cach(x.day,ngay)>90)delete r.gui[id];
  return r;
}
export function cham(r0,viec,ngay){
  const r=structuredClone(r0);
  if(viec.loai==='ve'){const g=r.gui[viec.id];if(g){if(viec.ai)r.lan=[...r.lan,{khoa:viec.ai,ngay:Math.max(1,cach(g.day,ngay))}].slice(-100);g.ve=true;}}
  if(viec.loai==='ket'){const x=r.noi.findLast(x=>x.khoa===viec.khoa);if(x)x.ket=viec.la;}
  return r;
}
export function ghiNoi(r0,c,ngay){
  const r=structuredClone(r0);
  if(!r.noi.some(x=>x.khoa===c.khoa))r.noi=[...r.noi.filter(x=>cach(x.day,ngay)<120),{day:ngay,khoa:c.khoa,mat:c.mat}];
  return r;
}
