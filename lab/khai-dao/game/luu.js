// Bản lưu của Khai Đạo. Tách hẳn khỏi trò chơi chính và khỏi Kính Đầm; mọi giá trị nạp vào đều được kiểm tra lại.
import {THU_THACH} from './thu-thach/index.js';
import {Y,THE} from './y-the.js';
import {NOI,MOC} from './the-gioi.js';
import {VONG} from './hanh-trinh.js';
import {taoCoi,capNhatKhi,O_Y,soY} from './loi.js';
export const PHIEN_BAN=1;
const HUYET=NOI.filter(n=>n.loai==='huyet').map(n=>n.id);
const so=(v,a,b,m=a)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):m;
const maDau=d=>[...d].join(';');
export function xuat(w){
  const v=w.noi==='nui'&&w.h.dat&&w.h.tt!=='nga'?{x:Math.round(w.h.x),y:Math.round(w.h.y)}:{...w.am};
  return {phienBan:PHIEN_BAN,canh:w.canh,huyet:[...w.huyet],y:[...w.y],the:{...w.the},viTri:v,nang:w.nang,vong:w.vong,non:w.h.non,ky:{...w.ky},moc:w.moc.slice(-200),lanDau:{...w.lanDau},caoNhat:Math.round(w.caoNhat||0),dau:maDau(w.dauChan),
    thach:Object.fromEntries(THU_THACH.map(m=>[m.id,m.luu?.(w.thach[m.id])??{}])),loi:w.loi||[],viec:w.viec||null,choi:Math.round((w.choi||0)+w.t),ngay:w.ngay||[],homNay:{...w.homNay},mocNgay:Math.max(0,w.mocNgay-Math.max(0,w.moc.length-200)),ngoaiKia:w.ngoaiKia||null};
}
export function hopLe(o){return !!o&&typeof o==='object'&&!Array.isArray(o)&&o.phienBan===PHIEN_BAN;}
export function nhap(o,{seed=7}={}){
  const w=taoCoi({seed});if(!hopLe(o))return w;
  w.canh=so(o.canh|0,0,3);
  w.huyet=Array.isArray(o.huyet)?HUYET.filter(k=>o.huyet.includes(k)):[];
  w.y=Array.isArray(o.y)?Object.keys(Y).filter(k=>o.y.includes(k)):[];if(w.canh<1)w.y=[];
  for(const k of Object.keys(THE)){const y=o.the?.[k];if(y&&w.y.includes(y)&&soY(w)<O_Y[w.canh])w.the[k]=y;}
  w.nang=!!o.nang&&w.canh>=3;w.vong=VONG.some(v=>v.id===o.vong)?o.vong:null;
  w.ky={};for(const [k,v] of Object.entries(o.ky||{}))if(/^[a-z-]{2,30}$/.test(k)&&Number.isFinite(v)&&v>=0)w.ky[k]=Math.floor(v);
  for(const [k,v] of Object.entries(o.homNay||{}))if(/^[a-z-]{2,30}$/.test(k)&&Number.isFinite(v)&&v>=0)w.homNay[k]=Math.floor(v);
  w.moc=Array.isArray(o.moc)?o.moc.filter(m=>m&&typeof m.k==='string').slice(-200).map(m=>m.id?{k:m.k.slice(0,30),id:String(m.id).slice(0,30)}:{k:m.k.slice(0,30)}):[];
  for(const k of Object.keys(o.lanDau||{}))if(/^[a-z0-9-]{2,40}$/.test(k)&&o.lanDau[k]===true)w.lanDau[k]=true;
  if(typeof o.dau==='string')for(const k of o.dau.split(';'))if(/^-?\d{1,4},-?\d{1,4}$/.test(k)&&w.dauChan.size<6000)w.dauChan.add(k);
  w.loi=Array.isArray(o.loi)?o.loi.filter(l=>l&&typeof l.chu==='string').slice(-60).map(l=>({chu:l.chu.slice(0,200),luc:so(l.luc,0,4e12,0)})):[];
  w.viec=o.viec&&typeof o.viec.chu==='string'?{id:String(o.viec.id||'tu-viet').slice(0,30),chu:o.viec.chu.slice(0,120),...(Number.isFinite(o.viec.x)&&Number.isFinite(o.viec.y)?{x:so(o.viec.x,-3500,5200),y:so(o.viec.y,-100,4500)}:{x:null,y:null})}:null;
  w.ngay=Array.isArray(o.ngay)?o.ngay.filter(n=>n&&Array.isArray(n.viec)).slice(-60).map(n=>({luc:so(n.luc,0,4e12,0),viec:n.viec.filter(v=>typeof v==='string').slice(0,9).map(v=>v.slice(0,160))})):[];
  w.mocNgay=so(o.mocNgay|0,0,w.moc.length);w.ngoaiKia=o.ngoaiKia&&typeof o.ngoaiKia.chu==='string'?{khi:String(o.ngoaiKia.khi||'').slice(0,80),chu:o.ngoaiKia.chu.slice(0,120),luc:so(o.ngoaiKia.luc,0,4e12,0)}:null;
  w.choi=so(o.choi,0,1e8,0);w.caoNhat=so(o.caoNhat,0,5000,0);
  for(const m of THU_THACH)m.nap?.(w.thach[m.id],o.thach?.[m.id]||{});
  capNhatKhi(w);w.h.non=o.non!==false&&w.canh<1;w.h.khi=w.h.khiMax;
  const v=o.viTri;let cho=MOC.am;if(v&&Number.isFinite(v.x)&&Number.isFinite(v.y)){const s=w.dh.san(v.x,v.y,40,60,false);if(s&&!w.dh.vuong(v.x,s.y+2))cho={x:v.x,y:s.y};}
  w.h.x=cho.x;w.h.y=cho.y;return w;
}
