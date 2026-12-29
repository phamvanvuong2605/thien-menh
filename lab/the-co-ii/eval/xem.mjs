import {docCanh,noi,nhacHan,nenBao} from './canh.mjs';
const bo=process.argv[2]??'ABCD';let im=0,co=0,noiIm=0,nh=0,nhIm=0,sotLoi=0;
for(const c of docCanh(bo)){
  const x=noi(c),h=nhacHan(x.k,c.ngay);sotLoi+=x.loi.length;
  if(c.dangNoi)co++;else im++;
  if(x.r){if(!c.dangNoi)noiIm++;}
  if(h){nh++;if(!c.dangNoi)nhIm++;}
  if(process.argv[3])console.log(c.ma,c.ngay,c.gio,'\n   NÊN: '+(c.dangNoi?.cau??'(im)'),'\n   MÁY: '+(x.r?x.r.mat+' · '+x.r.cau:'(im)'),'\n   HẠN: '+(h??'(im)'),nenBao(x.k,c.ngay).length?'\n   NỀN đã báo trùng giờ: '+nenBao(x.k,c.ngay).map(b=>b.ten).join(' × '):'',x.loi.length?'\n   lỗi: '+x.loi.join('; '):'');
}
console.log({cảnhNênNói:co,cảnhNênIm:im,máyNóiỞCảnhIm:noiIm,nhắcHạn:nh,nhắcHạnỞCảnhIm:nhIm,lỗiDựng:sotLoi});
