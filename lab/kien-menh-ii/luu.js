// Cất và lấy sổ. Không bao giờ ghi đè một cuốn sổ đọc không được: để nguyên nó, và chỉ dời đi khi người dùng bảo.
import {trong,doc,dung,ghi} from './engine/so.js';
import {docSo,nhinLai} from './engine/doc.js';
import {dan} from './engine/dan.js';
import {chuyen,laBanCu} from './engine/chuyen.js';
export const KHOA='kien-menh.ii.v1',KHOA_CU='kien-menh.lab.v1';
const T=KHOA+'.truoc',H=KHOA+'.hong',N=KHOA+'.nhap';
const kho=()=>{try{return globalThis.localStorage??null;}catch{return null;}};
// Đọc được chưa đủ: phải vẽ ra được. Sổ lạ mà làm trang chết thì coi như không đọc được.
function xemThu(so){const s=dung(so),n=so.su.at(-1)?.ngay??'2000-01-01';docSo(s,n);nhinLai(so,n);dan(so,n);return so;}
export function mo(k=kho()){
  let tho=null;try{tho=k?.getItem(KHOA);}catch{return {so:trong(),luuDuoc:false,loi:null};}
  if(!tho)return {so:trong(),luuDuoc:!!k,loi:null};
  try{return {so:xemThu(doc(tho)),luuDuoc:true,loi:null};}
  catch(e){return {so:trong(),luuDuoc:false,loi:e.message,tho};}
}
export function cat(so,k=kho()){try{k.setItem(KHOA,JSON.stringify(so));return true;}catch{return false;}}
// Ghi thêm lên cuốn đang nằm trong máy, không lên cuốn đang nhớ: một tab khác có thể vừa viết xong.
// so là cuốn đang nhớ; chuaCat là true khi lần cất trước không thành, lúc ấy cuốn đang nhớ mới là cuốn đủ.
export function them(so,su,{chuaCat=false,k=kho()}={}){
  const m=chuaCat?null:mo(k);
  if(m?.loi)return {so:ghi(so,...su),luuDuoc:false};
  const nen=m?.luuDuoc?m.so:so,moi=ghi(nen,...su);
  return {so:moi,luuDuoc:cat(moi,k)};
}
// Dời cuốn đọc không được sang một chỗ riêng rồi mới mở cuốn mới. Mỗi lần một chỗ, không cuốn nào đè cuốn nào.
export function sangBen(k=kho()){try{const x=k.getItem(KHOA);if(x){let i=1;while(k.getItem(`${H}.${i}`))i++;k.setItem(`${H}.${i}`,x);k.removeItem(KHOA);}return true;}catch{return false;}}
// Trước mỗi lần thay cả cuốn sổ, giữ lại cuốn đang có. Lùi được đúng một lần. Không cất được thì trả false và cuốn cũ còn nguyên.
export function thay(moi,cu,k=kho()){
  let truocKia=null;
  try{truocKia=k.getItem(T);if(cu.su.length)k.setItem(T,JSON.stringify(cu));}catch{return false;}
  if(cat(moi,k))return true;
  try{truocKia===null?k.removeItem(T):k.setItem(T,truocKia);}catch{}return false;
}
export function truoc(k=kho()){try{const x=k.getItem(T);return x?xemThu(doc(x)):null;}catch{return null;}}
export function banCu(k=kho()){try{const x=k.getItem(KHOA_CU),j=x&&JSON.parse(x);return laBanCu(j)&&j.su.length?j:null;}catch{return null;}}
// Nhận chữ dán vào hoặc tệp mở ra: sổ mới, sổ của bản trước, hay sổ kèm theo lời bao quanh.
export function docChu(chu){
  const t=String(chu??''),a=t.indexOf('{'),z=t.lastIndexOf('}');
  if(a<0||z<a)throw Error('Không thấy cuốn sổ nào trong phần vừa dán.');
  let j;try{j=JSON.parse(t.slice(a,z+1));}catch{throw Error('Phần vừa dán bị thiếu một đoạn. Chép lại cho đủ từ đầu tới cuối rồi dán lần nữa.');}
  try{return laBanCu(j)?{so:xemThu(chuyen(j)),cu:true}:{so:xemThu(doc(j)),cu:false};}
  catch(e){throw e.ma==='so'?e:Error('Cuốn sổ này có chỗ đọc không được, nên tôi chưa mở. Cuốn bạn đang dùng còn nguyên.');}
}
export const nhap={doc:(k=kho())=>{try{return k.getItem(N)??'';}catch{return '';}},ghi:(t,k=kho())=>{try{t?k.setItem(N,t):k.removeItem(N);}catch{}}};
// Lượt AI chưa xử lý xong thì tải lại trang vẫn còn.
export const nhoGoi={doc:(k=kho())=>{try{return JSON.parse(k.getItem(N+'.goi'))??null;}catch{return null;}},ghi:(g,k=kho())=>{try{g?k.setItem(N+'.goi',JSON.stringify(g)):k.removeItem(N+'.goi');}catch{}}};
export function xoaHet(k=kho()){try{for(let i=k.length-1;i>=0;i--){const x=k.key(i);if(x?.startsWith(KHOA))k.removeItem(x);}}catch{}}
