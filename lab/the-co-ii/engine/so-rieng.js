// Sổ riêng của phần Thế Cơ. Không nằm trong bản lưu trò chơi: xóa nó đi thì game vẫn nguyên.
// Giữ dòng gốc người chơi gõ (bộ đọc của game cắt bớt chữ), những câu đã nói, và lần cuối nhờ AI đọc.
const NGAY=/^\d{4}-\d{2}-\d{2}$/;
export const moSo=()=>({v:3,noi:[],dong:{},hoi:null});
const o=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),n=x=>typeof x==='string'&&NGAY.test(x);
export const hopLe=r=>o(r)&&r.v===3&&Array.isArray(r.noi)&&r.noi.every(x=>o(x)&&n(x.day)&&typeof x.khoa==='string'&&typeof x.mat==='string')&&
  o(r.dong)&&Object.values(r.dong).every(x=>typeof x==='string')&&(r.hoi===null||o(r.hoi)&&n(r.hoi.day)&&typeof r.hoi.dau==='string');
export const docSo=raw=>{try{const r=typeof raw==='string'?JSON.parse(raw):raw;return hopLe(r)?structuredClone(r):moSo();}catch{return moSo();}};
const cach=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
// So hai trạng thái quanh một thao tác. `go`: các dòng vừa gõ, khớp theo thứ tự với việc vừa thêm.
export function theoDoi(r0,truoc,sau,go=[]){
  const r=structuredClone(r0),cu=new Set(truoc.tasks.map(t=>t.id)),them=sau.tasks.filter(t=>!cu.has(t.id)),con=new Set(sau.tasks.map(t=>t.id));
  if(go.length===them.length)them.forEach((t,i)=>{r.dong[t.id]=go[i].slice(0,300);});
  for(const id of Object.keys(r.dong))if(!con.has(id))delete r.dong[id];
  return r;
}
export function ghiNoi(r0,c,ngay){
  const r=structuredClone(r0);
  if(!r.noi.some(x=>x.khoa===c.khoa))r.noi=[...r.noi.filter(x=>cach(x.day,ngay)<120),{day:ngay,khoa:c.khoa,mat:c.mat}];
  return r;
}
// Người chơi bấm một nút của câu: 'lam' là dùng tới, 'thoi' là gạt đi.
export function ghiKet(r0,khoa,la){
  const r=structuredClone(r0),x=r.noi.findLast(x=>x.khoa===khoa);
  if(x)x.ket=la;
  return r;
}
