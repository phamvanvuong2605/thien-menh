// Cất và lấy sổ. Không bao giờ ghi đè một cuốn sổ đọc không được: cất nó sang một bên rồi báo.
import {trong,doc} from './engine/so.js';
import {chuyen,laBanCu} from './engine/chuyen.js';
export const KHOA='kien-menh.ii.v1',KHOA_CU='kien-menh.lab.v1';
const T=KHOA+'.truoc',H=KHOA+'.hong',N=KHOA+'.nhap';
const kho=()=>{try{return globalThis.localStorage??null;}catch{return null;}};
export function mo(k=kho()){
  let tho=null;try{tho=k?.getItem(KHOA);}catch{return {so:trong(),luuDuoc:false,loi:null};}
  if(!tho)return {so:trong(),luuDuoc:!!k,loi:null};
  try{return {so:doc(tho),luuDuoc:true,loi:null};}
  catch(e){try{if(!k.getItem(H))k.setItem(H,tho);}catch{}return {so:trong(),luuDuoc:false,loi:e.message,tho};}
}
export function cat(so,k=kho()){try{k.setItem(KHOA,JSON.stringify(so));return true;}catch{return false;}}
// Trước mỗi lần thay cả cuốn sổ, giữ lại cuốn đang có. Lùi được đúng một lần.
export function thay(moi,cu,k=kho()){try{if(cu.su.length)k.setItem(T,JSON.stringify(cu));}catch{return false;}return cat(moi,k);}
export function truoc(k=kho()){try{const x=k.getItem(T);return x?doc(x):null;}catch{return null;}}
export function banCu(k=kho()){try{const x=k.getItem(KHOA_CU),j=x&&JSON.parse(x);return laBanCu(j)&&j.su.length?j:null;}catch{return null;}}
// Nhận chữ dán vào hoặc tệp mở ra: sổ mới, sổ của bản trước, hay sổ kèm theo lời bao quanh.
export function docChu(chu){
  const t=String(chu??''),a=t.indexOf('{'),z=t.lastIndexOf('}');
  if(a<0||z<a)throw Error('Không thấy cuốn sổ nào trong phần vừa dán.');
  let j;try{j=JSON.parse(t.slice(a,z+1));}catch{throw Error('Phần vừa dán bị thiếu một đoạn. Chép lại cho đủ từ đầu tới cuối rồi dán lần nữa.');}
  return laBanCu(j)?{so:chuyen(j),cu:true}:{so:doc(j),cu:false};
}
export const nhap={doc:(k=kho())=>{try{return k.getItem(N)??'';}catch{return '';}},ghi:(t,k=kho())=>{try{t?k.setItem(N,t):k.removeItem(N);}catch{}}};
export function xoaHet(k=kho()){for(const x of [KHOA,T,H,N])try{k.removeItem(x);}catch{}}
