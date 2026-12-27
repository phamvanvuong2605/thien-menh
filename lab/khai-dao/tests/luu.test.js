import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu} from './dung.mjs';
import {xuat,nhap,hopLe,PHIEN_BAN} from '../game/luu.js';import {O_Y,soY,taoCoi} from '../game/loi.js';import {khepNgay} from '../game/hanh-trinh.js';import {BIEN,MOC} from '../game/the-gioi.js';
import {diTron} from '../tools/hanh-trinh-may.mjs';
const qua=o=>JSON.parse(JSON.stringify(o));
const vung=w=>{assert.ok(Number.isInteger(w.canh)&&w.canh>=0&&w.canh<=3);assert.ok(soY(w)<=O_Y[w.canh]);for(const y of Object.values(w.the))assert.ok(y===null||w.y.includes(y));assert.ok([w.h.x,w.h.y,w.h.mau,w.h.khi,w.h.khiMax,w.choi??0,w.caoNhat??0].every(Number.isFinite));assert.ok(w.h.x>=BIEN.x0&&w.h.x<=BIEN.x1);assert.ok(w.mocNgay>=0&&w.mocNgay<=w.moc.length);const n=giu(w,'phai',1);assert.ok(Array.isArray(n)&&Number.isFinite(w.h.x)&&w.h.dat);xuat(w);};
test('vòng tròn: đi trọn hành trình rồi lưu, nạp, lưu lại thì không mất gì',()=>{
  const r=diTron({seed:11,het:true});assert.ok(r.ok);const w=r.m.w;w.vong='dinh';khepNgay(w,{viec:{id:'soi',chu:'Vào rừng, và không quay lưng.'},ngoaiKia:{khi:'sáng mai',chu:'mở vở ra'},luc:5});w.homNay.nga=2;w.loi=[{chu:'chân đau',luc:9}];
  const a=qua(xuat(w)),b=qua(xuat(nhap(a)));for(const k of ['huyet','y'])a[k].sort(),b[k].sort();assert.deepEqual(b,a);assert.equal(b.ngay[0].viec.length,w.ngay[0].viec.length);
  const v=nhap(a);assert.equal(v.canh,3);assert.equal(v.nang,true);assert.ok(v.thach.soi.quen&&v.thach['co-anh'].thang&&v.thach['ong-cau'].xong);assert.equal(v.h.khiMax,w.h.khiMax);vung(v);
});
test('ngày đủ chín dòng thì nạp lại vẫn đủ chín',()=>{const w=dung({x:0});w.ngay=[{luc:1,viec:Array.from({length:9},(_,i)=>'việc '+i)}];assert.equal(nhap(qua(xuat(w))).ngay[0].viec.length,9);});
test('dữ liệu rác hoặc phiên bản lạ thì mở ván mới, không ném lỗi',()=>{
  for(const o of [null,undefined,0,'',NaN,'rác',[],[1],{},{phienBan:0},{phienBan:2,canh:3},{phienBan:'1',canh:3},{phienBan:PHIEN_BAN+1,canh:2,nang:true}]){assert.equal(hopLe(o),false);const w=nhap(o);assert.equal(w.canh,0);assert.equal(w.nang,false);vung(w);}
  const rac=[null,NaN,-1,1e99,'x',[],{},[[]],{a:{}},true,()=>1];for(const r of rac){const o={phienBan:PHIEN_BAN};for(const k of ['canh','huyet','y','the','viTri','nang','vong','non','ky','moc','lanDau','caoNhat','dau','thach','loi','viec','choi','ngay','homNay','mocNgay','ngoaiKia'])o[k]=r;vung(nhap(o));for(const k in o)if(k!=='phienBan')vung(nhap({phienBan:PHIEN_BAN,canh:2,y:['phong'],[k]:r}));vung(nhap({phienBan:PHIEN_BAN,thach:{soi:r,'ong-cau':r,'co-anh':r,'lung-rong':r,rong:r,'khe-gio':r}}));vung(nhap({phienBan:PHIEN_BAN,moc:[r],ngay:[r,{viec:[r]}],loi:[r],y:[r],huyet:[r]}));}
});
test('giá trị ngoài biên được kẹp lại; quyền không vượt cảnh giới',()=>{
  const w=nhap({phienBan:1,canh:99,choi:-5,caoNhat:1e9,mocNgay:500,moc:[{k:'quy'}],nang:true});assert.equal(w.canh,3);assert.equal(w.choi,0);assert.equal(w.caoNhat,5000);assert.equal(w.mocNgay,1);
  const v=nhap({phienBan:1,canh:0,y:['thuy'],the:{nhe:'thuy'},nang:true});assert.deepEqual(v.y,[]);assert.equal(v.the.nhe,null);assert.equal(v.nang,false);
  const u=nhap({phienBan:1,canh:1,y:['thuy','phong','son'],the:{nhe:'thuy',trong:'phong',thu:'son',bo:'anh'}});assert.equal(soY(u),2);
  for(const viTri of [{x:1e9,y:0},{x:0,y:-1e9},{x:3900,y:900},{x:NaN,y:NaN},{x:'0',y:'70'}]){const w=nhap({phienBan:1,viTri});assert.equal(w.h.x,MOC.am.x);vung(w);}
});
test('khóa lạ không lọt vào trạng thái',()=>{
  const o=JSON.parse('{"phienBan":1,"canh":1,"hack":7,"__proto__":{"ban":1},"y":["phong","lửa"],"the":{"nhe":"phong","dau":"phong"},"huyet":["huyet-am","huyet-am","huyet-la"],"ky":{"nga":2,"__proto__":3,"A B":1,"x":-1},"lanDau":{"quy":true,"rong-mom":1,"<img>":true},"vong":"kho-bau","thach":{"boss-la":{"thang":true},"ong-cau":{"loai":["nhe.-.dat","nhe.-.dat","rác","toString","trong.lua.dat","bo.-.ne"]}},"dau":"1,2;x,y;<b>;99999,1"}'),w=nhap(o);
  assert.ok(!('hack' in w)&&!('ban' in w)&&!('ban' in {}));assert.deepEqual(w.y,['phong']);assert.deepEqual(Object.keys(w.the),['nhe','trong','thu','bo']);assert.deepEqual(w.huyet,['huyet-am']);assert.deepEqual({...w.ky},{nga:2});assert.deepEqual(w.lanDau,{quy:true});assert.equal(w.vong,null);assert.ok(!('boss-la' in w.thach));assert.deepEqual(w.thach['ong-cau'].loai,['nhe.-.dat','bo.-.ne']);assert.deepEqual([...w.dauChan],['1,2']);
});
test('lưu lúc chân không chạm đất: đang nhảy hay bay thì về chỗ đứng vững gần nhất, trên lưng rồng thì về Đỉnh Vân Hải, đang ngã thì về am',()=>{const w=dung({canh:2,x:500,tu:3400});w.thach['lung-rong'].vao=true;giu(w,[],1);assert.equal(w.noi,'lung-rong');const v=nhap(qua(xuat(w)));assert.equal(v.noi,'nui');assert.ok(v.h.y>3200,'phải ở trên đỉnh: '+v.h.y);
  const u=dung({canh:1,x:100,tu:3340});giu(u,[],.3);const y0=u.h.y;assert.ok(y0>3200);giu(u,['nhay'],.2);assert.equal(u.h.dat,false);assert.ok(Math.abs(nhap(qua(xuat(u))).h.y-y0)<12,'nhảy một cái rồi thoát thì không được mất chỗ đứng');
  const n=dung({x:2300});n.h.tt='nga';n.cho={loai:'day',t:0};assert.equal(xuat(n).viTri.x,n.am.x);
  const r=dung({canh:3,x:100});giu(r,[],.2);r.h.y=-5000;r.h.dat=false;giu(r,[],.3);assert.ok(r.h.y>0,'lọt khỏi thế giới thì phải được đỡ về');});
