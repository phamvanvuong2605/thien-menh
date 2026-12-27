// Từ sự kiện của lõi sang hình: hạt, vệt, rung, khựng. Không quyết định luật nào.
import {Y} from '../game/y-the.js';
import {vetKiem} from './nguoi-ve.js';
export function taoHieuUng(S){
  const H=S.hat,r=H.r;S.khung=0;
  const bui=(x,y,n,v=1)=>H.chum(n,i=>({loai:'khoi',x:x+(r()-.5)*40,y:y+4,co:26+r()*34*v,song:.5+r()*.4,vx:(i%2?1:-1)*(40+r()*150)*v,vy:20+r()*50,can:3,no:.9,mau:S.sac.suong,mo:.42}));
  const nuoc=(x,y,n,v=1)=>H.chum(n,()=>({loai:'giot',x:x+(r()-.5)*44,y,co:4+r()*7,song:.5+r()*.4,vx:(r()-.5)*300*v,vy:140+r()*330*v,g:1100,mau:[.85,.97,1],mo:.9}));
  const lua=(x,y,n,m,mau=[1,.93,.74],v=1)=>H.chum(n,()=>{const a=(r()-.5)*1.9,q=(240+r()*520)*v;return {loai:'vet',x,y,co:34+r()*60,song:.16+r()*.22,vx:Math.cos(a)*q*m,vy:Math.sin(a)*q,xoay:-Math.atan2(Math.sin(a),Math.cos(a)*m),can:3,mau,mo:1,cong:.9,dan:.5};});
  const chop=(x,y,co,mau,mo=.9,song=.16)=>H.them({loai:'lua',x,y,co,song,mau,mo,cong:1,no:.5,vao:.01});
  const vong=(x,y,co,mau,song=.6,no=2.6,mo=.8)=>H.them({loai:'vong',x,y,co,song,mau,mo,cong:1,no,vao:.02});
  const tut=(x,y,n,mau,R=90)=>H.chum(n,()=>{const a=r()*6.28,q=R*(.5+r());return {loai:'cham',x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,co:5+r()*6,song:.9+r()*.8,vx:-Math.cos(a)*q*.9,vy:-Math.sin(a)*q*.9,mau,mo:.9,cong:1,vao:.2};});
  return (w,e)=>{
    const h=w.h,x=e.x??h.x,y=e.y??h.y;
    switch(e.k){
      case 'chem':vetKiem(S,e);break;
      case 'trung-dich':{const yy=e.yy??y,m=h.mat;lua(e.xx??x,yy,9,m,e.y&&Y[e.y]?Y[e.y].mau:undefined);chop(e.xx??x,yy,130,[1,.97,.88]);S.khung=Math.max(S.khung,e.dmg>=3?.075:.04);S.rung=Math.max(S.rung,e.dmg>=3?.55:.25);break;}
      case 'do-dung':S.doLuc=w.t;chop(x,y,150,[1,.98,.86],.8,.16);vong(x,y,60,[1,.95,.8],.35,2.2);lua(x,y,16,e.mat,[1,.9,.62],1.3);S.khung=.09;S.rung=.6;S.chop=Math.max(S.chop,.10);break;
      case 'do':chop(x,y,120,[.8,.95,1],.8);lua(x,y,6,h.mat,[.8,.92,1],.7);S.rung=Math.max(S.rung,.35);bui(h.x,h.y,4);break;
      case 'vo-the':S.rung=.7;lua(x,y+60,10,h.mat,[.7,.8,.9]);break;
      case 'trung':S.trungLuc=w.t;S.dau=1;S.rung=1;S.khung=.07;lua(x,y,12,-h.mat,[1,.5,.42]);break;
      case 'ne':H.chum(5,()=>({loai:'vet',x:x+(r()-.5)*50,y:y+20+r()*70,co:80+r()*90,song:.25,vx:h.vx*.4,mau:[.85,.97,1],mo:.4,dan:.4}));break;
      case 'lao':h.dat?bui(x,y,5,.8):vong(x,y+50,60,[.8,.95,1],.3,1.6,.4);break;
      case 'nhay':bui(x,y,3,.6);break;case 'cham-dat':if(e.roi>420){bui(x,y,e.roi>900?10:5,e.roi>900?1.3:.8);if(e.roi>900)S.rung=.4;}break;
      case 'dap-khi':vong(x,y+4,70,[.78,.97,.94],.4,1.8,.8);H.chum(8,()=>({loai:'cham',x:x+(r()-.5)*40,y:y+4,co:6+r()*5,song:.5,vx:(r()-.5)*220,vy:-60-r()*120,mau:[.8,1,.96],mo:.9,cong:1}));break;
      case 'dap-vach':bui(x-e.mat*14,y+30,6);break;
      case 'bam':bui(x,y,3,.5);break;
      case 'anh-cham-nuoc':S.themGon(e.x,1);nuoc(e.x,4,e.loai==='bo'?26:12,e.loai==='bo'?1.4:.9);if(e.loai==='bo')S.rung=.5;break;
      case 'bong-dong':S.themGon(e.x,.55);break;case 'hinh-dong':S.themGon(e.x,.35);nuoc(e.x,0,5,.6);break;
      case 'anh-truot':nuoc(x,20,14);S.themGon(x,.8);break;
      case 'soi-dap':bui(x,y,9,1.2);S.rung=Math.max(S.rung,.3);break;case 'soi-vo':case 'soi-ne':bui(x,y,6);break;case 'soi-hu':S.rung=.5;break;case 'soi-chai':for(let i=0;i<4;i++)H.them({loai:'cham',x:x+(r()-.5)*50,y:y+50+r()*30,co:4+r()*4,song:.35,vx:(r()-.5)*220,vy:60+r()*120,g:700,mau:[.62,.72,.74],mo:.8});break;case 'soi-gay':chop(x,y+50,160,[1,.95,.8]);break;
      case 'tran-son':bui(x,y,18,1.8);S.rung=1.2;S.khung=.08;lua(x,y+8,12,1,Y.son.mau);lua(x,y+8,12,-1,Y.son.mau);break;
      case 'hoan-vi':case 'quy-anh':vong(x,y+50,70,Y.anh.mau,.4,1.6);vong(e.x2,(e.y2??y)+50,70,Y.anh.mau,.4,1.6);break;case 'vo-bong':vong(x,y+50,80,Y.anh.mau,.45,2);lua(x,y+50,8,1,Y.anh.mau);lua(x,y+50,8,-1,Y.anh.mau);break;
      case 'ta-luc':vong(x,y+56,60,Y.thuy.mau,.4,-.6);break;case 'tra-luc':vong(x+e.mat*60,y+56,60,Y.thuy.mau,.4,2.2);break;
      case 'doi-hoi':if(e.hop)H.them({loai:'vong',x:h.x,y:h.y+44,co:110,song:.7,mau:[.72,1,.93],mo:.35,cong:1,no:.6});break;
      case 'mo-huyet':tut(x,y+44,40,[.75,1,.90],190);vong(x,y+44,90,[.75,1,.92],1.2,4,.9);S.chop=.25;break;
      case 'ngo':tut(h.x,h.y+50,46,Y[e.y].mau,220);vong(h.x,h.y+50,90,Y[e.y].mau,1.4,4.4,1);S.chop=.22;break;
      case 'dot-pha':tut(h.x,h.y+50,70,[1,.94,.74],280);vong(h.x,h.y+50,100,[1,.95,.78],1.6,6,1);vong(h.x,h.y+50,70,[.8,1,.96],1.1,5,.8);S.chop=.55;S.rung=1.3;if(e.canh===1)nuoc(h.x,60,50,2);break;
      case 'cau-hat':S.rung=.4;break;case 'cau-cham':chop(e.x,e.y+60,150,[1,.96,.8]);S.khung=.06;break;case 'cau-gat':lua(e.x-20*h.mat,e.y+60,5,-h.mat,[.9,.95,1],.6);break;
      case 'quy':bui(x,y,5);S.rung=.5;break;case 'mat-non':S.nonBay={x:h.x-10,y:h.y+70,vx:240,vy:260,t:0};break;
      case 'nhich-kiem':S.rung=1.1;chop(h.x+20,h.y+40,200,[1,.9,.6]);lua(h.x+20,h.y+20,14,1,[1,.85,.5]);break;case 'rut-kiem':S.rung=1.6;S.chop=.8;break;
      case 'hat-lai':S.dau=.8;break;case 'lua':S.rung=.7;break;case 'set':break;
      case 'ngu-kiem':S.chop=.9;S.rung=1.2;vong(h.x,h.y+40,120,[1,.95,.8],1.6,6,1);break;case 'len-kiem':vong(x,y+6,60,[.8,.97,1],.5,2.2,.8);break;
      case 'tinh-lai':S.den=1;break;
    }
  };
}
