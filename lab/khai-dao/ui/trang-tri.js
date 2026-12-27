// Bày cảnh: cây, đá, am, bia… đặt theo hạt giống cố định nên lần nào cũng là ngọn núi ấy.
import {taoNgauNhien} from '../game/toan.js';
import {KHOI,KE,NOI} from '../game/the-gioi.js';
import {matTren} from '../game/dia-hinh.js';
const day=KHOI[0],matDay=x=>matTren(day,x)??0,khoi=id=>KHOI.find(k=>k.id===id);
export function bayCanh(){
  const r=taoNgauNhien(41),L={xa:[],giua:[],sau:[],truoc:[],tien:[]};
  const them=(lop,ten,x,y,s=1,o={})=>L[lop].push({ten,x,y,s,lat:r()<.5,pha:r()*9,...o});
  const rai=(lop,ten,x0,x1,buoc,s0,s1,o={},yf=matDay,lech=0)=>{for(let x=x0;x<x1;x+=buoc*(.6+.8*r())){const t=Array.isArray(ten)?r.chon(ten):ten;them(lop,t,x,yf(x)+lech,s0+(s1-s0)*r(),typeof o==='function'?o(t):o);}};
  const gio=t=>t.startsWith('truc')?{gio:1}:t==='tung'||t==='mai'?{gio:.5}:{};
  // rừng sương: ba lớp trúc chồng nhau sau màn sương
  rai('xa',['truc0','truc1','truc0','tung'],-900,6300,240,1.15,1.6,t=>({...gio(t),suong:.66}),()=>-84);
  rai('giua',['truc0','truc1'],760,4500,330,1.0,1.4,t=>({...gio(t),suong:.42}),()=>38);
  rai('giua',['tung','da1','truc1'],-1300,700,520,.9,1.2,t=>({...gio(t),suong:.38}),()=>30);
  rai('giua',['tung','da0'],-3900,-1300,560,.9,1.3,t=>({...gio(t),suong:.40}),()=>34);
  rai('sau',['truc0','truc1'],1000,3950,430,.78,1.12,t=>({...gio(t),suong:.10}));
  rai('sau',['da0','da2','hoa'],760,4350,620,.7,1.0,{},matDay,-8);
  rai('sau',['da0','da2'],-1480,-800,300,.55,.8,{},matDay,-6);
  // Am Vọng Vân
  them('sau','mai',-560,matDay(-560)-6,1.12,{lat:false,gio:.35});them('sau','am',-60,matDay(-60)-2,1.0,{lat:false});them('sau','den',150,matDay(150)-2,.9,{lat:false});them('sau','den',-268,matDay(-268)-2,.9,{lat:true});
  them('sau','vuon',330,matDay(330)-6,.9,{lat:false,gio:.3});them('sau','tung',560,matDay(560)-4,.86,{lat:true,gio:.4});them('truoc','da0',-352,matDay(-352)-26,.42);them('truoc','hoa',228,matDay(228)-10,.9);
  // Kính Đầm
  them('sau','tung',-1420,matDay(-1420)-6,1.05,{lat:false,gio:.4});them('sau','da0',-1560,matDay(-1560)-10,.9);them('sau','da2',-3190,matDay(-3190)-12,1.1);them('truoc','da2',-1660,-34,.5);
  // Chân thác, mỏm, khe
  them('sau','da0',4440,matDay(4440)-16,.8);them('sau','da0',5075,matDay(5075)-10,1.1);them('truoc','da0',4560,40,.55);them('truoc','da2',4990,20,.5);
  const mom=khoi('mom-vong');them('sau','tung',2975,matTren(mom,2975)-8,1.12,{lat:true,gio:.6});them('sau','da0',3300,matTren(mom,3300)-10,.6);them('sau','da0',3650,matTren(mom,3650)-10,.5);them('sau','truc1',4290,matTren(mom,4290)-6,.5,{gio:1});
  them('sau','tung',2560,1578,.52,{lat:false,gio:.7});them('sau','da0',1520,1646,.42);
  const kieu=khoi('doan-kieu');them('sau','tung',-250,matTren(kieu,-250)-6,.95,{lat:false,gio:.6});them('sau','da2',420,matTren(kieu,420)-8,.6);them('sau','da0',-380,1796,.5);
  const dinh=khoi('van-hai');them('sau','mai',-330,matTren(dinh,-330)-6,1.0,{lat:true,gio:.5});them('sau','da0',260,matTren(dinh,260)-8,.7);them('sau','den',60,3298,.95,{lat:false});them('sau','hoa',-190,3300,.9);
  const dai=khoi('van-dai');them('sau','am',4590,matTren(dai,4590)-2,.86,{lat:true});them('sau','den',4400,matTren(dai,4400)-2,1.0,{lat:false});them('sau','tung',4310,matTren(dai,4310)-6,.8,{lat:false,gio:.6});
  for(const n of NOI)if(n.id==='loi-7')continue;else if(n.loai==='khac')them('sau','bia',n.x,n.y-6,.62,{lat:false,id:n.id});else if(n.loai==='huyet'&&n.id!=='huyet-am')them('sau','hoa',n.x+34,n.y-4,1.0,{lat:false,id:n.id});
  // tiền cảnh mờ trôi nhanh hơn người
  // hai nửa bụi trúc úp mép vào nhau nên không lộ chỗ cắt của tranh gốc
  for(const [x,t,s] of [[1420,'truc-trai',1.34],[2560,'truc-phai',1.42],[3380,'truc-trai',1.3]]){const d=(2*672-64)*.45*s/1.3*(t==='truc-trai'?-1:1);them('tien',t,x,-300,s,{lat:false,gio:.6});them('tien',t,x+d,-352,s,{lat:true,gio:.6});}
  them('tien','tung-trai',-3460,-250,.9,{lat:false,gio:.3});
  for(const k in L)L[k].sort((a,b)=>a.x-b.x);
  return L;
}
// Lưới đất: mỗi khối thành nhiều cột đỉnh; mỗi đỉnh mang độ sâu, khoảng cách tới mép bên, tới đáy
export function dungLuoi(ds){
  const v=[],ix=[];
  for(const k of ds){
    const t=k.top,x0=t[0][0],x1=t[t.length-1][0],n=Math.max(4,Math.ceil((x1-x0)/26)),hang=k.lom?Array.from({length:44},(_,i)=>i<4?[0,16,44,100][i]:100+(i-3)*66):[0,16,44,100,200,360,620,1000,1500,2600],goc=v.length/6,W=x1-x0;
    const xs=[];for(let i=0;i<=n;i++)xs.push(x0+W*i/n);
    let m=0;const cot=[];
    for(const x of xs){
      const y=matTren(k,x),u=(x-x0)/W,phinh=k.phinh??0,dy=(k.dayVe??k.day)-phinh*Math.sin(Math.PI*u**(k.lech||1))**.6*(k.lech?.80+.20*Math.sin(u*11+k.goc)+.10*Math.sin(u*23+k.goc*2):1),cao=y-dy,le=Math.min(x-x0,x1-x)+(k.leThem??0);
      const row=[];for(const h of hang){const s=Math.min(h,cao),Y=y-s,lom=k.lom?(34+30*Math.sin(Y*.0093)+20*Math.sin(Y*.031+1))*Math.max(0,1-(x-x0)/420):0;row.push(v.length/6);v.push(x-lom,Y,k.sauMax?Math.min(s,k.sauMax+60*Math.sin(Y*.006+x*.004)):s,le,cao-s,k.mo??1);if(h>=cao)break;}while(row.length<hang.length)row.push(row[row.length-1]);cot.push(row);m++;
    }
    for(let i=0;i<cot.length-1;i++)for(let j=0;j<hang.length-1;j++){const a=cot[i][j],b=cot[i+1][j],c=cot[i+1][j+1],d=cot[i][j+1];if(a!==d||b!==c)ix.push(a,b,c,a,c,d);}
  }
  return {v,ix};
}
// Bậc đá leo núi: khối đá thật cùng chất với núi, mỗi bậc một dáng theo hạt giống riêng; mặt đứng được vẫn đúng y của luật
const bacDa=(k,i)=>{const r=taoNgauNhien(900+i*37),w=k.x1-k.x0,a=()=>-2-r()*5;return {id:k.id,top:[[k.x0-16,k.y-13-r()*8],[k.x0+2,k.y-2],[k.x0+w*(.22+.12*r()),k.y+a()*.3],[k.x0+w*(.62+.14*r()),k.y+a()*.3],[k.x1-2,k.y-2],[k.x1+15,k.y-12-r()*9]],day:k.y-34-r()*10,phinh:34+w*(.17+.10*r()),lech:.62+r()*.9,goc:r()*9,mo:.35};};
export function khoiVe(){
  return [...KHOI.map(k=>{
    if(k.id==='thung-lung'){const c=k.top[k.top.length-1];return {...k,top:[...k.top,[c[0]+320,c[1]]],leThem:200};} // kéo dài vào trong vách phải để không hở khe
    if(k.id==='nui')return {...k,leThem:0,day:-900,lom:true,sauMax:300};
    if(k.chan)return {...k,dayVe:k.day-({'doan-kieu':420,'van-hai':300}[k.id]||560),phinh:k.id==='van-hai'?160:90};
    return {...k,dayVe:k.day-60,phinh:150};
  }),...KE.map(bacDa)];
}
// Vách phía sau người chơi: mặt núi tối, mép tan vào sương
export const VACH_SAU=[
  {id:'v2',day:1300,top:[[3300,1500],[3700,1640],[4000,1800],[4560,1990]],leThem:-60},
  {id:'v1',day:-300,top:[[3960,330],[4040,900],[4120,1500],[4230,1880],[4600,2020],[5260,2300]],leThem:-40},
  {id:'v3',day:1450,top:[[-560,1760],[-420,2150],[-260,2320],[-60,2250],[120,1900],[200,1770]],leThem:-40}
];
export {matDay};
